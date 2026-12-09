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
  RIVALRY_WEEK,
  RIVALRIES,
  rivalOf,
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
  // One retry after a short pause: a single dropped request (network blip,
  // Sleeper hiccup) shouldn't blank the standings or stall the bracket.
  let res;
  try {
    res = await fetch(url);
    if (!res.ok && res.status >= 500) throw new Error(`Sleeper ${res.status}`);
  } catch (_) {
    await new Promise((r) => setTimeout(r, 600));
    res = await fetch(url);
  }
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

export async function getLeague(leagueId) {
  return cachedJson(`${API}/league/${leagueId}`, 10 * 60 * 1000);
}

// Raw per-roster matchup rows for one week ({ roster_id, matchup_id, points }).
// Weeks that are already final barely change (stat corrections only), so they
// can sit in the cache longer than the live week.
export async function getMatchups(leagueId, week, { final = false } = {}) {
  return (await cachedJson(`${API}/league/${leagueId}/matchups/${week}`, final ? 10 * 60 * 1000 : TTL_MS)) || [];
}

// --- current leagues: follow Sleeper renewals -------------------------------
// SLEEPER_LEAGUES (data.js) holds the leagues the site was first pointed at
// (2026). Every season the commissioner renews them, and Sleeper gives each
// renewed league a NEW league_id that records the old one as
// previous_league_id. So instead of hand-editing ids each year, walk forward:
// look up a member's leagues for the next season and take the one whose
// previous_league_id is the current league. Repeats until there's no newer
// league (up to 10 seasons). Before the renewal exists, nothing changes.

const RENEWAL_TTL_MS = 6 * 60 * 60 * 1000; // renewals happen once a year; check a few times a day

async function successorLeagueId(league) {
  const nextSeason = Number(league?.season) + 1;
  if (!nextSeason) return null;
  let users = [];
  try {
    users = (await cachedJson(`${API}/league/${league.league_id}/users`, 10 * 60 * 1000)) || [];
  } catch (_) {
    return null;
  }
  // Commissioner first (they're the one who renews), then a few other members
  // in case the commissioner changes hands with the renewal.
  const candidates = [...users.filter((u) => u.is_owner), ...users.filter((u) => !u.is_owner)].slice(0, 4);
  for (const u of candidates) {
    try {
      const theirs = await cachedJson(`${API}/user/${u.user_id}/leagues/nfl/${nextSeason}`, RENEWAL_TTL_MS);
      const hit = (theirs || []).find((l) => l.previous_league_id === league.league_id);
      if (hit) return hit.league_id;
    } catch (_) {
      /* try the next member */
    }
  }
  return null;
}

let _leaguesPromise = null;

// The current season's leagues, in SLEEPER_LEAGUES order, as config objects:
// { ...config, leagueId (current), baseLeagueId (configured), season, url }.
// Use this everywhere instead of SLEEPER_LEAGUES directly.
export function getLeagues() {
  if (_leaguesPromise) return _leaguesPromise;
  _leaguesPromise = Promise.all(
    SLEEPER_LEAGUES.map(async (cfg) => {
      let id = cfg.leagueId;
      let league = null;
      for (let hop = 0; hop < 10; hop++) {
        try {
          league = await getLeague(id);
        } catch (_) {
          break; // keep the last league we could reach
        }
        const next = await successorLeagueId(league);
        if (!next) break;
        id = next;
      }
      return {
        ...cfg,
        leagueId: id,
        baseLeagueId: cfg.leagueId,
        season: String(league?.season || ""),
        url: `https://sleeper.com/leagues/${id}`,
      };
    })
  );
  return _leaguesPromise;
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
      // Configured (first-season) league id: per-roster overrides are keyed by
      // it so they carry over when the league renews (roster ids persist).
      baseLeagueId: cfg.baseLeagueId || cfg.leagueId,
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
// null for a roster nobody has claimed or mapped yet. Records already have the
// rivalry-week correction applied (see applyRivalryResults).
export async function getAllTeams() {
  const { teams, leagues } = await resolveTeams();
  try {
    await applyRivalryResults(teams, leagues);
  } catch (err) {
    // Never let the correction take the standings down; Sleeper's raw record is
    // still a sane fallback.
    console.error("Rivalry-week correction skipped:", err);
  }
  return teams;
}

async function resolveTeams() {
  const leagues = await getLeagues();
  const [ownerMap, ...snaps] = await Promise.all([loadOwnerMap(), ...leagues.map(leagueSnapshot)]);
  const teams = snaps.flatMap((s) => s.teams);
  for (const t of teams) {
    // A per-roster override (keyed by leagueId:rosterId) wins over everything -
    // it exists for co-managed teams where one Sleeper account holds two rosters
    // and the owner_id map alone would put the same person on both (Grant
    // Earwood's NFC team, primaried by Alex Burtin's account).
    const override = SLEEPER_ROSTER_OWNER_OVERRIDE[`${t.baseLeagueId}:${t.rosterId}`] || null;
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
    t.rivalry = null;
  }
  return { teams, leagues: snaps.map((s) => s.league) };
}

const DIVISION_ORDER = ["AFC Division 1", "AFC Division 2", "NFC Division 3", "NFC Division 4"];

// Standings grouped by the four app divisions, each sorted by wins then points.
export async function getStandings() {
  return getStandingsFrom(await getAllTeams());
}

export function getStandingsFrom(teams) {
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

// --- weekly matchups ----------------------------------------------------------

const teamKey = (leagueId, rosterId) => `${leagueId}:${rosterId}`;
const cents = (x) => Math.round(Number(x || 0) * 100);
// 1 = a beat b, -1 = a lost, 0 = tie (compared in hundredths, Sleeper's precision).
const outcome = (a, b) => Math.sign(cents(a) - cents(b));

// Every roster's points for a week across both leagues, plus the opponent
// Sleeper paired it with (by matchup_id). Keyed "leagueId:rosterId".
async function weekIndex(week) {
  const perLeague = await Promise.all(
    (await getLeagues()).map(async (cfg) => {
      const m = await cachedJson(`${API}/league/${cfg.leagueId}/matchups/${week}`);
      return (m || []).map((x) => ({ ...x, leagueId: cfg.leagueId }));
    })
  );
  const idx = new Map();
  const pairs = new Map();
  for (const m of perLeague.flat()) {
    const k = teamKey(m.leagueId, m.roster_id);
    idx.set(k, { points: Number(m.points || 0), sleeperOpponent: null });
    if (m.matchup_id == null) continue; // bye / no game
    const g = `${m.leagueId}:${m.matchup_id}`;
    if (!pairs.has(g)) pairs.set(g, []);
    pairs.get(g).push(k);
  }
  for (const ks of pairs.values()) {
    if (ks.length !== 2) continue;
    idx.get(ks[0]).sleeperOpponent = ks[1];
    idx.get(ks[1]).sleeperOpponent = ks[0];
  }
  return idx;
}

// Rivalry week games, built from RIVALRIES rather than Sleeper's schedule, so
// cross-conference rivals (who are in different Sleeper leagues) still meet.
// Each side's score is that team's own week-13 points in its own league.
export async function getRivalryGames({ teams = null, withScores = true } = {}) {
  const all = teams || (await getAllTeams());
  const byOwner = new Map(all.filter((t) => t.canonicalOwner).map((t) => [t.canonicalOwner, t]));
  let idx = new Map();
  if (withScores) {
    try {
      idx = await weekIndex(RIVALRY_WEEK);
    } catch (err) {
      console.error(err);
    }
  }
  return RIVALRIES.map(([a, b]) => {
    const ta = byOwner.get(a) || null;
    const tb = byOwner.get(b) || null;
    const pa = ta ? idx.get(teamKey(ta.leagueId, ta.rosterId)) : null;
    const pb = tb ? idx.get(teamKey(tb.leagueId, tb.rosterId)) : null;
    const crossLeague = !!(ta && tb && ta.leagueId !== tb.leagueId);
    return {
      rivalry: true,
      crossLeague,
      conference: crossLeague ? "Cross-conference" : ta?.conference || tb?.conference || null,
      conferenceA: ta?.conference || null,
      conferenceB: tb?.conference || null,
      ownerA: a,
      ownerB: b,
      canonicalA: a,
      canonicalB: b,
      scoreA: pa ? pa.points : null,
      scoreB: pb ? pb.points : null,
    };
  });
}

// Sleeper's roster W-L/PA count whatever week-13 game Sleeper scheduled, which
// for cross-league rivals is a placeholder. Once a league has banked week 13,
// swap that game out for the real rivalry result, per team:
//   undo Sleeper's week-13 result + points against, apply the rivalry's.
// If Sleeper already paired the two rivals (same league), the swap nets to zero.
// Points For never changes: it's the same week-13 score either way.
async function applyRivalryResults(teams, leagues) {
  const banked = new Set();
  (await getLeagues()).forEach((cfg, i) => {
    const s = leagues[i]?.settings || {};
    const playoffStart = Number(s.playoff_week_start || 0);
    // Only correct when week 13 is a regular-season week in Sleeper's eyes,
    // i.e. it lands in the roster record at all.
    if (playoffStart && RIVALRY_WEEK >= playoffStart) return;
    const gamesPerWeek = Number(s.league_average_match || 0) ? 2 : 1;
    const played = Math.max(
      0,
      ...teams.filter((t) => t.leagueId === cfg.leagueId).map((t) => t.wins + t.losses + t.ties)
    );
    if (played >= RIVALRY_WEEK * gamesPerWeek) banked.add(cfg.leagueId);
  });
  if (!banked.size) return;

  const idx = await weekIndex(RIVALRY_WEEK);
  const byOwner = new Map(teams.filter((t) => t.canonicalOwner).map((t) => [t.canonicalOwner, t]));
  const bump = (t, result, by) => {
    if (result > 0) t.wins += by;
    else if (result < 0) t.losses += by;
    else t.ties += by;
  };

  for (const t of teams) {
    if (!banked.has(t.leagueId) || !t.canonicalOwner) continue;
    const rivalTeam = byOwner.get(rivalOf(t.canonicalOwner));
    if (!rivalTeam) continue;
    const myKey = teamKey(t.leagueId, t.rosterId);
    const rivalKey = teamKey(rivalTeam.leagueId, rivalTeam.rosterId);
    const me = idx.get(myKey);
    const them = idx.get(rivalKey);
    if (!me || !them) continue;

    const result = outcome(me.points, them.points);
    t.rivalry = {
      rival: rivalTeam.canonicalOwner,
      result: result > 0 ? "W" : result < 0 ? "L" : "T",
      scoreFor: me.points,
      scoreAgainst: them.points,
    };
    if (me.sleeperOpponent === rivalKey) continue; // Sleeper already counted the right game

    const placeholder = me.sleeperOpponent ? idx.get(me.sleeperOpponent) : null;
    if (placeholder) {
      bump(t, outcome(me.points, placeholder.points), -1);
      t.pointsAgainst -= placeholder.points;
    }
    bump(t, result, +1);
    t.pointsAgainst = Math.round((t.pointsAgainst + them.points) * 100) / 100;
  }
}

// Week scoreboard across both leagues. Resolves Sleeper's matchup_id pairing
// into owner-vs-owner games. Returns [] cleanly before any games are played.
// Rivalry week is built from the rivalry list instead (see getRivalryGames).
export async function getWeekScores(week) {
  if (Number(week) === RIVALRY_WEEK) return getRivalryGames();

  const [teams, idx] = await Promise.all([resolveTeams().then((r) => r.teams), weekIndex(week)]);
  const byKey = new Map(teams.map((t) => [teamKey(t.leagueId, t.rosterId), t]));
  const label = (t, k) => t?.ownerLabel || `Roster ${k.split(":")[1]}`;
  const games = [];
  const seen = new Set();
  for (const [k, side] of idx) {
    if (seen.has(k)) continue;
    seen.add(k);
    const ta = byKey.get(k);
    const oppKey = side.sleeperOpponent;
    if (oppKey) seen.add(oppKey);
    const tb = oppKey ? byKey.get(oppKey) : null;
    games.push({
      conference: ta?.conference || null,
      ownerA: label(ta, k),
      ownerB: oppKey ? label(tb, oppKey) : "BYE",
      canonicalA: ta?.canonicalOwner || null,
      canonicalB: tb?.canonicalOwner || null,
      scoreA: side.points,
      scoreB: oppKey ? idx.get(oppKey).points : null,
    });
  }
  return games;
}

// For the commissioner mapping editor: every human Sleeper account across both
// leagues (deduped by owner_id), with enough context to identify who they are.
export async function getAllSleeperUsers() {
  const leagues = await getLeagues();
  const snaps = await Promise.all(leagues.map(leagueSnapshot));
  const byOwner = new Map();
  snaps.forEach((snap, i) => {
    const cfg = leagues[i];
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
