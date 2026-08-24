// Sleeper API client.
//
// The league moved to Sleeper for 2026. Sleeper's read API is public (no key,
// no auth), so the whole live side of the site is just client-side fetches
// against api.sleeper.app. This module is the single place that talks to it:
// everything else asks for already-merged "team snapshots" and never touches
// raw endpoints.
//
// Design notes:
//  - Responses are cached in sessionStorage with a short TTL so flipping
//    between tabs doesn't refetch, and so we stay polite to Sleeper.
//  - Everything degrades gracefully: pre-draft rosters have owner_id === null,
//    and pre-season weeks return empty matchups. Nothing here throws on that.
//  - The owner_id -> canonical-owner bridge (see data.js) is what links a live
//    Sleeper team to its historical Record Book identity. The live version of
//    that map lives in Firestore and is merged over the seed here.

import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { db } from "./firebase-init.js";
import {
  SLEEPER_LEAGUES,
  SLEEPER_OWNER_MAP_SEED,
  SLEEPER_ROSTER_OWNER_OVERRIDE,
  DEFAULT_TEAMS,
} from "./data.js";

const API = "https://api.sleeper.app/v1";
const CDN_AVATAR = "https://sleepercdn.com/avatars/thumbs";
const TTL_MS = 60 * 1000; // 60s: fresh enough for a live scoreboard, easy on the API

// --- auto-mapping: infer the real member from a Sleeper account ---------------
// Sleeper handles are cryptic, but a manager's TEAM name usually matches the
// team name we already have for them on the roster. That gives us a
// high-confidence auto-link the moment someone joins, with no commissioner
// action. The persisted Firestore map always overrides these guesses.

const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const stripThe = (n) => n.replace(/^the/, ""); // "The Big Nashtys" ~ "Big Nashtys"
const ROSTER_EXACT = new Map(DEFAULT_TEAMS.filter((t) => t.name).map((t) => [norm(t.name), t.owner]));
const ROSTER_STRIPPED = new Map(
  DEFAULT_TEAMS.filter((t) => t.name).map((t) => [stripThe(norm(t.name)), t.owner])
);
// Many managers just set their Sleeper team name (or handle) to their real name -
// "Michael Albright", "Jordan Cook", "NashOFallon" - so an exact match against the
// known owner names is as reliable a link as a team-name match.
const OWNER_EXACT = new Map(DEFAULT_TEAMS.map((t) => [norm(t.owner), t.owner]));

// High confidence: a string (a Sleeper team name, a handle that IS the team name
// like "TheBigNashtys", or the manager's real name) matches a known roster team
// or owner, exactly or ignoring a leading "The". Safe to apply live — the fixed
// 24-person roster makes collisions vanishingly unlikely. Called on both a
// team name and a display name (see getAllTeams) so a new joiner links to their
// history the moment they join, with no commissioner action.
export function autoMatchOwnerByTeamName(str) {
  const n = norm(str);
  if (!n) return null;
  if (ROSTER_EXACT.has(n)) return ROSTER_EXACT.get(n);
  if (OWNER_EXACT.has(n)) return OWNER_EXACT.get(n);
  const s = stripThe(n);
  if (s.length >= 5 && ROSTER_STRIPPED.has(s)) return ROSTER_STRIPPED.get(s);
  return null;
}

// Broader guess for the commissioner editor: try the team-name match on both the
// team name(s) AND the handle, then fall back to a last-name token match against
// the candidate owners. Returns { name, confidence } or null. Medium-confidence
// guesses are only ever SUGGESTED in the editor, never auto-applied to public pages.
export function suggestOwner({ displayName = "", teamNames = [] } = {}, candidateNames = []) {
  for (const str of [...teamNames, displayName]) {
    const hit = autoMatchOwnerByTeamName(str);
    if (hit) return { name: hit, confidence: "high" };
  }
  const hay = norm(displayName) + " " + teamNames.map(norm).join(" ");
  for (const name of candidateNames) {
    const parts = String(name).toLowerCase().trim().split(/\s+/);
    const last = norm(parts[parts.length - 1]);
    if (last.length >= 4 && hay.includes(last)) return { name, confidence: "medium" };
  }
  return null;
}

// --- tiny cached fetch --------------------------------------------------------

async function cachedJson(url, ttl = TTL_MS) {
  const key = "sleeper:" + url;
  try {
    const hit = sessionStorage.getItem(key);
    if (hit) {
      const { t, v } = JSON.parse(hit);
      if (Date.now() - t < ttl) return v;
    }
  } catch (_) {
    /* sessionStorage disabled or full - just refetch */
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Sleeper ${res.status} for ${url}`);
  const v = await res.json();
  try {
    sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), v }));
  } catch (_) {
    /* over quota - fine, cache is best-effort */
  }
  return v;
}

function avatarUrl(user) {
  const metaAvatar = user?.metadata?.avatar;
  if (metaAvatar && /^https?:\/\//.test(metaAvatar)) return metaAvatar;
  if (user?.avatar) return `${CDN_AVATAR}/${user.avatar}`;
  return null;
}

function pointsFromSettings(s) {
  if (!s) return 0;
  return Number(s.fpts || 0) + Number(s.fpts_decimal || 0) / 100;
}

// --- raw-ish endpoints --------------------------------------------------------

export async function getNflState() {
  try {
    // The NFL state moves week to week; cache it a bit longer.
    return await cachedJson(`${API}/state/nfl`, 10 * 60 * 1000);
  } catch (_) {
    return { week: 1, season_type: "pre", display_week: 1, season: "2026" };
  }
}

// --- owner map (seed + Firestore override) -----------------------------------

let _ownerMapCache = null;

export async function loadOwnerMap({ force = false } = {}) {
  if (_ownerMapCache && !force) return _ownerMapCache;
  let live = {};
  try {
    const snap = await getDoc(doc(db, "publicConfig", "sleeperMap"));
    if (snap.exists() && snap.data().map) live = snap.data().map;
  } catch (_) {
    /* offline / rules - fall back to seed only */
  }
  _ownerMapCache = { ...SLEEPER_OWNER_MAP_SEED, ...live };
  return _ownerMapCache;
}

export async function saveOwnerMap(map) {
  await setDoc(doc(db, "publicConfig", "sleeperMap"), { map });
  _ownerMapCache = { ...SLEEPER_OWNER_MAP_SEED, ...map };
}

// --- league snapshot: users + rosters merged into team objects ---------------

async function leagueSnapshot(cfg) {
  const [league, users, rosters] = await Promise.all([
    cachedJson(`${API}/league/${cfg.leagueId}`),
    cachedJson(`${API}/league/${cfg.leagueId}/users`),
    cachedJson(`${API}/league/${cfg.leagueId}/rosters`),
  ]);
  const usersById = new Map((users || []).map((u) => [u.user_id, u]));

  const teams = (rosters || []).map((r) => {
    const u = usersById.get(r.owner_id) || null;
    const s = r.settings || {};
    return {
      leagueId: cfg.leagueId,
      conference: cfg.conference,
      divisionName: cfg.divisionNames[s.division] || `${cfg.conference} Division`,
      rosterId: r.roster_id,
      ownerId: r.owner_id || null, // null = unclaimed roster (pre-draft)
      displayName: u ? u.display_name : null,
      teamName: (u && u.metadata && u.metadata.team_name) || (u ? u.display_name : null),
      avatarUrl: u ? avatarUrl(u) : null,
      isCommissioner: !!(u && u.is_owner),
      wins: Number(s.wins || 0),
      losses: Number(s.losses || 0),
      ties: Number(s.ties || 0),
      pointsFor: pointsFromSettings(s),
      pointsAgainst:
        Number(s.fpts_against || 0) + Number(s.fpts_against_decimal || 0) / 100,
    };
  });

  return { league, users: users || [], teams };
}

// All teams across both leagues, each tagged with its canonical owner (via the
// owner map) so the rest of the app can join to history. `canonicalOwner` is
// null for a roster nobody has claimed or mapped yet.
export async function getAllTeams() {
  const [ownerMap, ...snaps] = await Promise.all([
    loadOwnerMap(),
    ...SLEEPER_LEAGUES.map(leagueSnapshot),
  ]);
  const teams = snaps.flatMap((s) => s.teams);
  for (const t of teams) {
    // A per-roster override (keyed by leagueId:rosterId) wins over everything -
    // it exists for co-managed teams where one Sleeper account holds two rosters
    // and the owner_id map alone would put the same person on both (Grant
    // Earwood's NFC team, primaried by Alex Burtin's account).
    const override = SLEEPER_ROSTER_OWNER_OVERRIDE[`${t.leagueId}:${t.rosterId}`] || null;
    const mapped = t.ownerId ? ownerMap[t.ownerId] || null : null;
    // Fall back to a high-confidence auto-match so a new joiner links to their
    // history immediately, before the commissioner touches anything. Try both the
    // team name and the display name/handle - some managers keep a cryptic handle
    // but a recognizable team name, and vice versa (e.g. handle "TheBigNashtys"
    // with team name "NashOFallon" - either one resolves to Nash O'Fallon).
    const auto =
      !override && !mapped && t.ownerId
        ? autoMatchOwnerByTeamName(t.teamName) || autoMatchOwnerByTeamName(t.displayName)
        : null;
    t.canonicalOwner = override || mapped || auto || null;
    t.autoMapped = !override && !mapped && !!auto; // true = inferred, not commissioner-confirmed
    // What we actually show as the "owner" label: the mapped/auto real name if
    // we have it, else the Sleeper team name, else a placeholder.
    t.ownerLabel = t.canonicalOwner || t.teamName || "Open roster";
  }
  return teams;
}

const DIVISION_ORDER = ["AFC Division 1", "AFC Division 2", "NFC Division 3", "NFC Division 4"];

// Standings grouped by the four app divisions, each sorted by wins then points.
export async function getStandings() {
  const teams = await getAllTeams();
  const byDivision = new Map(DIVISION_ORDER.map((d) => [d, []]));
  for (const t of teams) {
    if (!byDivision.has(t.divisionName)) byDivision.set(t.divisionName, []);
    byDivision.get(t.divisionName).push(t);
  }
  const groups = [];
  for (const [division, list] of byDivision) {
    list.sort(
      (a, b) => b.wins - a.wins || b.pointsFor - a.pointsFor || a.losses - b.losses
    );
    groups.push({
      division,
      conference: list[0]?.conference || (division.startsWith("AFC") ? "AFC" : "NFC"),
      teams: list,
    });
  }
  return groups;
}

// Week scoreboard across both leagues. Resolves Sleeper's matchup_id pairing
// into owner-vs-owner games. Returns [] cleanly before any games are played.
export async function getWeekScores(week) {
  const ownerMap = await loadOwnerMap();
  const games = [];

  await Promise.all(
    SLEEPER_LEAGUES.map(async (cfg) => {
      const [users, rosters, matchups] = await Promise.all([
        cachedJson(`${API}/league/${cfg.leagueId}/users`),
        cachedJson(`${API}/league/${cfg.leagueId}/rosters`),
        cachedJson(`${API}/league/${cfg.leagueId}/matchups/${week}`),
      ]);
      if (!matchups || !matchups.length) return;

      const usersById = new Map((users || []).map((u) => [u.user_id, u]));
      const rosterMeta = new Map(
        (rosters || []).map((r) => {
          const u = usersById.get(r.owner_id);
          const override = SLEEPER_ROSTER_OWNER_OVERRIDE[`${cfg.leagueId}:${r.roster_id}`] || null;
          const canonical = override || (r.owner_id ? ownerMap[r.owner_id] : null);
          return [
            r.roster_id,
            {
              label:
                canonical ||
                (u && u.metadata && u.metadata.team_name) ||
                (u && u.display_name) ||
                `Roster ${r.roster_id}`,
              canonical,
            },
          ];
        })
      );

      const byMatchup = new Map();
      for (const m of matchups) {
        if (!byMatchup.has(m.matchup_id)) byMatchup.set(m.matchup_id, []);
        byMatchup.get(m.matchup_id).push(m);
      }

      for (const [, sides] of byMatchup) {
        const [a, b] = sides;
        const ma = rosterMeta.get(a?.roster_id) || {};
        const mb = rosterMeta.get(b?.roster_id) || {};
        games.push({
          conference: cfg.conference,
          ownerA: ma.label || "TBD",
          ownerB: mb.label || "BYE",
          canonicalA: ma.canonical || null,
          canonicalB: mb.canonical || null,
          scoreA: a ? Number(a.points || 0) : null,
          scoreB: b ? Number(b.points || 0) : null,
        });
      }
    })
  );

  return games;
}

// For the commissioner mapping editor: every human Sleeper account across both
// leagues (deduped by owner_id), with enough context to identify who they are.
export async function getAllSleeperUsers() {
  const snaps = await Promise.all(SLEEPER_LEAGUES.map(leagueSnapshot));
  const byOwner = new Map();
  snaps.forEach((snap, i) => {
    const cfg = SLEEPER_LEAGUES[i];
    for (const t of snap.teams) {
      if (!t.ownerId) continue; // skip unclaimed rosters
      if (!byOwner.has(t.ownerId)) {
        byOwner.set(t.ownerId, {
          ownerId: t.ownerId,
          displayName: t.displayName,
          avatarUrl: t.avatarUrl,
          leagues: [],
        });
      }
      byOwner.get(t.ownerId).leagues.push({
        leagueName: cfg.name,
        conference: cfg.conference,
        teamName: t.teamName,
        rosterId: t.rosterId,
        division: t.divisionName,
      });
    }
  });
  return [...byOwner.values()];
}
