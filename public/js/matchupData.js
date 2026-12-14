// Live matchup view for a playoff bracket game: both teams' lineups, each
// player's points and stat line, and whether their NFL game is done, on now,
// or still to come.
//
// Sources (all public, no key):
//  - Sleeper matchup rows (per league, per week): starters by slot, each
//    starter's points, every rostered player's points. Scored with the
//    league's own settings, so these are the real fantasy points.
//  - Sleeper player lookups (api.sleeper.com/players/nfl/{id}, ~1 KB each),
//    cached on the device for 12 hours. Avoids the 2.5 MB full player
//    directory, which is only fetched as a fallback if a lookup fails.
//  - Sleeper weekly stats: raw stat lines (yards, TDs, receptions).
//  - ESPN scoreboard (nfl.js): kickoff, quarter/clock, final.
//
// Bracket games pair teams the way the league's brackets do, which Sleeper's
// own playoff pairings don't (and AFC-vs-NFC games span two Sleeper leagues),
// so each side is read from its own league's matchup row.

import { BRACKET_TEMPLATE, placeLabel, placeOffset, resolveBracket } from "./bracketEngine.js";
import { autoBracket, loadBracketDoc } from "./autoBracket.js";
import { getRegularSeason, getSeasonInfo } from "./regularSeason.js";
import { getLeague, getMatchups } from "./sleeper.js";
import { getNflWeekGames } from "./nfl.js";

const PLAYER_API = "https://api.sleeper.com/players/nfl";
const PLAYER_TTL_MS = 12 * 60 * 60 * 1000;
const filled = (v) => v !== undefined && v !== null && v !== "";

// --- players --------------------------------------------------------------------

const playerMemo = new Map();

function trimPlayer(p, id) {
  if (!p) return null;
  const pos = p.position || (p.fantasy_positions || [])[0] || "";
  return {
    id,
    first: p.first_name || "",
    last: p.last_name || "",
    pos,
    team: p.team || null,
    injury: p.injury_status || null,
  };
}

function readCachedPlayer(id) {
  if (playerMemo.has(id)) return playerMemo.get(id);
  try {
    const hit = JSON.parse(localStorage.getItem(`affl:player:${id}`) || "null");
    if (hit && Date.now() - hit.t < PLAYER_TTL_MS) {
      playerMemo.set(id, hit.v);
      return hit.v;
    }
  } catch (_) {
    /* storage unavailable */
  }
  return null;
}

function storePlayer(id, v) {
  playerMemo.set(id, v);
  try {
    localStorage.setItem(`affl:player:${id}`, JSON.stringify({ t: Date.now(), v }));
  } catch (_) {
    /* over quota: memory cache still works this visit */
  }
}

let _fullDirectory = null;
function fullDirectory() {
  if (!_fullDirectory) {
    _fullDirectory = fetch("https://api.sleeper.app/v1/players/nfl")
      .then((r) => (r.ok ? r.json() : {}))
      .catch(() => ({}));
  }
  return _fullDirectory;
}

export async function getPlayers(ids) {
  const out = new Map();
  const missing = [];
  for (const id of new Set(ids)) {
    if (!id || id === "0") continue;
    const p = readCachedPlayer(id);
    if (p) out.set(id, p);
    else missing.push(id);
  }
  const failed = [];
  await Promise.all(
    missing.map(async (id) => {
      try {
        const res = await fetch(`${PLAYER_API}/${encodeURIComponent(id)}`);
        if (!res.ok) throw new Error(String(res.status));
        const p = trimPlayer(await res.json(), id);
        if (!p) throw new Error("empty");
        storePlayer(id, p);
        out.set(id, p);
      } catch (_) {
        failed.push(id);
      }
    })
  );
  if (failed.length) {
    const dir = await fullDirectory();
    for (const id of failed) {
      const p = trimPlayer(dir[id], id);
      if (p) {
        storePlayer(id, p);
        out.set(id, p);
      }
    }
  }
  return out;
}

// --- weekly stat lines ----------------------------------------------------------

const statsMemo = new Map();

async function getWeekStats(season, week, { final }) {
  const key = `${season}:${week}`;
  const ttl = final ? 30 * 60 * 1000 : 60 * 1000;
  const hit = statsMemo.get(key);
  if (hit && Date.now() - hit.t < ttl) return hit.v;
  const res = await fetch(`https://api.sleeper.app/v1/stats/nfl/regular/${season}/${week}`);
  if (!res.ok) throw new Error(`Sleeper stats ${res.status}`);
  const v = (await res.json()) || {};
  statsMemo.set(key, { t: Date.now(), v });
  return v;
}

// --- projections --------------------------------------------------------------
// Sleeper's weekly projected stat lines (id-keyed, ~100 KB), scored with the
// league's own scoring_settings: points = sum(stat x rule). That is exactly how
// Sleeper scores real stats too - checked against all 386 rostered players'
// week-14 points with zero mismatches - so these match Sleeper's projections.

const projMemo = new Map();

async function getWeekProjections(season, week) {
  const key = `${season}:${week}`;
  const hit = projMemo.get(key);
  if (hit && Date.now() - hit.t < 10 * 60 * 1000) return hit.v;
  const res = await fetch(`https://api.sleeper.app/v1/projections/nfl/regular/${season}/${week}`);
  if (!res.ok) throw new Error(`Sleeper projections ${res.status}`);
  const v = (await res.json()) || {};
  projMemo.set(key, { t: Date.now(), v });
  return v;
}

export function scoreStats(stats, scoring) {
  if (!stats || !scoring) return null;
  let pts = 0;
  for (const [k, v] of Object.entries(stats)) if (scoring[k]) pts += Number(v || 0) * scoring[k];
  return Math.round(pts * 100) / 100;
}

// Share of an in-progress NFL game still to play, from ESPN's period + clock.
// null when the clock isn't known (schedule fallback).
function remainingShare(game) {
  if (!game || !game.period || !game.clock) return null;
  if (game.period > 4) return 0; // overtime: treat what's left as negligible
  const [m, sec] = String(game.clock).split(":").map(Number);
  if (Number.isNaN(m)) return null;
  const left = (4 - game.period) * 15 + m + (sec || 0) / 60;
  return Math.max(0, Math.min(1, left / 60));
}

// One player's contribution to the team's projected total.
function projectedContribution(p) {
  if (p.empty) return 0;
  const proj = p.proj ?? 0;
  if (p.state === "pre") return proj;
  if (p.state === "in") {
    const share = /half/i.test(p.game?.detail || "") ? 0.5 : remainingShare(p.game);
    return share == null ? Math.max(p.pts, proj) : p.pts + proj * share;
  }
  if (p.state === "unknown") return Math.max(p.pts, proj);
  return p.pts; // final, bye, free agent
}

const n = (x) => Math.round(Number(x || 0) * 10) / 10;

// A compact box-score line from Sleeper's raw stats. Only nonzero parts show.
export function statLine(pos, s) {
  if (!s) return "";
  const parts = [];
  const add = (cond, text) => cond && parts.push(text);
  if (pos === "DEF") {
    add(filled(s.pts_allow), `${n(s.pts_allow)} PA`);
    add(s.sack, `${n(s.sack)} SACK`);
    add(s.int, `${n(s.int)} INT`);
    add(s.fum_rec, `${n(s.fum_rec)} FR`);
    add(s.def_td, `${n(s.def_td)} TD`);
    add(s.safe, `${n(s.safe)} SAF`);
    return parts.join(" · ");
  }
  if (s.pass_att) {
    parts.push(`${n(s.pass_cmp)}/${n(s.pass_att)}, ${n(s.pass_yd)} YD`);
    add(s.pass_td, `${n(s.pass_td)} TD`);
    add(s.pass_int, `${n(s.pass_int)} INT`);
  }
  if (s.rush_att) {
    parts.push(`${n(s.rush_att)} CAR, ${n(s.rush_yd)} YD`);
    add(s.rush_td, `${n(s.rush_td)} RUSH TD`);
  }
  if (s.rec_tgt || s.rec) {
    parts.push(`${n(s.rec)}/${n(s.rec_tgt)} REC, ${n(s.rec_yd)} YD`);
    add(s.rec_td, `${n(s.rec_td)} REC TD`);
  }
  add(s.fum_lost, `${n(s.fum_lost)} FUM`);
  return parts.join(" · ");
}

// --- the matchup ----------------------------------------------------------------

const BRACKET_NAMES = { winners: "Winner's Bracket", losers: "Loser's Bracket" };

// Same round grouping as the bracket page's columns (round-1 losers' G13/G14
// sit in round 2 even though they're played in week 16).
const ROUND_OF = {
  G1: 1, G2: 1, G3: 1, G4: 1,
  G5: 2, G6: 2, G7: 2, G8: 2, G13: 2, G14: 2,
  G9: 3, G10: 3, G11: 3, G12: 3,
};

function gameTitle(bracketId, tpl) {
  if (bracketId === "winners" && tpl.id === "G15") return "Championship";
  if (tpl.places) {
    const off = placeOffset(bracketId);
    const [a, b] = tpl.places.map((x) => x + off);
    return `${placeLabel(a)} & ${placeLabel(b)} Place`;
  }
  return `Round ${ROUND_OF[tpl.id] || ""}`.trim();
}

function playerEntry(id, pts, slot, players, stats, games, ctx) {
  if (!id || id === "0") return { empty: true, slot };
  const p = players.get(id) || { id, first: "", last: `Player ${id}`, pos: "", team: null };
  const game = p.team ? games.get(p.team) || null : null;
  // No schedule at all (both feeds down) is "unknown", never a guessed bye.
  const state = !p.team ? "none" : !games.size ? "unknown" : !game ? "bye" : game.state;
  return {
    id,
    slot,
    first: p.first,
    last: p.last,
    pos: p.pos,
    team: p.team,
    injury: p.injury,
    pts: Number(pts || 0),
    state, // pre | in | post | bye | none
    game,
    line: state === "in" || state === "post" ? statLine(p.pos, stats[id]) : "",
    proj: ctx.projections[id] ? scoreStats(ctx.projections[id], ctx.scoring) : null,
  };
}

async function buildSide(name, week, ctx) {
  const team = ctx.teamsByOwner.get(name) || null;
  if (!team) return { owner: name, team: null, starters: [], bench: [], total: null };
  const [rows, league] = await Promise.all([
    getMatchups(team.leagueId, week, { final: ctx.final }),
    getLeague(team.leagueId),
  ]);
  const row = rows.find((r) => r.roster_id === team.rosterId) || null;
  const slots = (league?.roster_positions || []).filter((s) => s !== "BN" && s !== "IR" && s !== "TAXI");
  const rec = ctx.records.get(`${team.leagueId}:${team.rosterId}`);
  const record = rec ? (rec.ties ? `${rec.wins}-${rec.losses}-${rec.ties}` : `${rec.wins}-${rec.losses}`) : "";
  return { owner: name, team, row, slots, record, scoring: league?.scoring_settings || null };
}

function finishSide(side, ctx) {
  if (!side.row) return { ...side, starters: [], bench: [], total: null, counts: { toPlay: 0, playing: 0, done: 0 } };
  const { row, slots } = side;
  ctx = { ...ctx, scoring: side.scoring };
  const starters = (row.starters || []).map((id, i) =>
    playerEntry(id, (row.starters_points || [])[i], slots[i] || "FLEX", ctx.players, ctx.stats, ctx.games, ctx)
  );
  const onField = new Set(row.starters || []);
  const posOrder = { QB: 0, RB: 1, WR: 2, TE: 3, K: 4, DEF: 5 };
  const bench = (row.players || [])
    .filter((id) => !onField.has(id))
    .map((id) => playerEntry(id, (row.players_points || {})[id], "BN", ctx.players, ctx.stats, ctx.games, ctx))
    .sort((a, b) => (posOrder[a.pos] ?? 9) - (posOrder[b.pos] ?? 9) || b.pts - a.pts);
  const counts = { toPlay: 0, playing: 0, done: 0, unknown: starters.some((s) => s.state === "unknown") };
  for (const s of starters) {
    if (s.empty) continue;
    if (s.state === "pre") counts.toPlay++;
    else if (s.state === "in") counts.playing++;
    else if (s.state !== "unknown") counts.done++;
  }
  return {
    ...side,
    starters,
    bench,
    total: Number(row.custom_points ?? row.points ?? 0),
    // Final points for finished players, Sleeper's projection for players yet
    // to play, and for games in progress current points plus the projection
    // for the time left. Null when Sleeper has no projections this week.
    projTotal: Object.keys(ctx.projections).length
      ? Math.round(starters.reduce((sum, p) => sum + projectedContribution(p), 0) * 100) / 100
      : null,
    benchTotal: bench.reduce((sum, b) => sum + (b.empty ? 0 : b.pts), 0),
    counts,
  };
}

// Everything the matchup page needs for one bracket game, or { error }.
export async function getPlayoffMatchup(bracketId, gameId) {
  if (!BRACKET_NAMES[bracketId]) return { error: "That bracket doesn't exist." };
  const tpl = BRACKET_TEMPLATE.find((g) => g.id === gameId);
  if (!tpl) return { error: "That playoff game doesn't exist." };

  const [auto, info, season] = await Promise.all([
    loadBracketDoc(bracketId).then((d) => autoBracket(bracketId, d)),
    getSeasonInfo(),
    getRegularSeason(),
  ]);
  const g = resolveBracket(auto.seeds, auto.games, bracketId).games.find((x) => x.id === gameId);
  const base = {
    bracketId,
    bracketName: BRACKET_NAMES[bracketId],
    gameId,
    week: tpl.week,
    title: gameTitle(bracketId, tpl),
  };
  if (!g || !g.teamA || !g.teamB) {
    return { ...base, pending: true };
  }

  const week = tpl.week;
  const final = filled(g.scoreA) && filled(g.scoreB);
  const status = final ? "final" : week < info.currentWeek || info.seasonOver ? "final" : week === info.currentWeek ? "live" : "upcoming";
  const teamsByOwner = new Map([...season.teamsByKey.values()].map((t) => [t.ownerLabel, t]));
  const ctx = { teamsByOwner, records: season.records, final: info.isFinal(week) };

  const [sideA, sideB] = await Promise.all([buildSide(g.teamA.name, week, ctx), buildSide(g.teamB.name, week, ctx)]);

  const ids = [sideA, sideB].flatMap((s) => (s.row ? s.row.players || [] : []));
  const leagueSeason = auto.season || String(info.state?.season || new Date().getFullYear());
  const [players, stats, games, projections] = await Promise.all([
    getPlayers(ids),
    status === "upcoming" ? Promise.resolve({}) : getWeekStats(leagueSeason, week, { final: ctx.final }).catch(() => ({})),
    getNflWeekGames(leagueSeason, week, { ttl: ctx.final ? 30 * 60 * 1000 : 60 * 1000 }).catch(() => new Map()),
    getWeekProjections(leagueSeason, week).catch(() => ({})),
  ]);
  Object.assign(ctx, { players, stats, games, projections });

  const a = finishSide(sideA, ctx);
  const b = finishSide(sideB, ctx);
  // The bracket's banked score wins (it may be a commissioner-set value); the
  // lineup's live total is used until then.
  if (final) {
    a.total = Number(g.scoreA);
    b.total = Number(g.scoreB);
  }
  const winner = g.winner ? (g.winner === g.teamA ? "A" : "B") : null;

  return {
    ...base,
    status,
    a,
    b,
    winner,
    tiebreakBy: g.tiebreakBy || null,
    seedA: g.teamA.seedKey || null,
    seedB: g.teamB.seedKey || null,
  };
}
