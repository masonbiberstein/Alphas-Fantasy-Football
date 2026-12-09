// Regular-season engine: the league's real schedule, records, standings, and
// playoff seeds, computed from Sleeper plus the constitution.
//
// sleeper.js already patches each team's W-L for rivalry week (rivals are
// permanent, Art. 8, and Sleeper can't schedule cross-league games). Seeding
// needs more than W-L, though (head-to-head, rivalry win, division wins), so
// this module rebuilds the whole regular season game by game:
//   1. Pull every regular-season week from both leagues.
//   2. For rivalry week, ignore Sleeper's pairings and match each team with
//      its rival (RIVALRIES in data.js), using each side's real Sleeper score.
//      Same pairing rule as sleeper.js getRivalryGames, so the two agree.
//   3. Compute records, head-to-head, points, rivalry and division wins.
//   4. Rank with the Art. 10.2 tiebreakers and seed both brackets (Art. 9)
//      as soon as rivalry week is final.

import { getAllTeams, getNflState, getLeague, getLeagues, getMatchups } from "./sleeper.js";
import { rivalOf } from "./data.js";

const keyOf = (t) => `${t.leagueId}:${t.rosterId}`;

// --- season timing -----------------------------------------------------------

// Sleeper's playoff_week_start is the source of truth for where the regular
// season ends (14 in 2026 -> weeks 1-13 regular, rivalry week = 13).
export async function getSeasonInfo() {
  const [state, leagues] = await Promise.all([getNflState(), getLeagues()]);
  const league = await getLeague(leagues[0].leagueId);
  const playoffStart = Number(league?.settings?.playoff_week_start) || 14;
  const season = Number(league?.season || state.season);
  const stateSeason = Number(state.season || season);
  const type = state.season_type;
  const seasonOver = stateSeason > season || type === "post" || league?.status === "complete";
  const currentWeek = Number(state.week) || 1;
  // A week is final once Sleeper's NFL clock has moved past it.
  const isFinal = (w) => seasonOver || (type === "regular" && w < currentWeek);
  return {
    state,
    playoffStart,
    rivalryWeek: playoffStart - 1,
    // Sec. 7.2/7.3: the week before rivalry week is the cross-division
    // "same standing" game, which also counts as a division game.
    crossoverWeek: playoffStart - 2,
    currentWeek,
    seasonOver,
    isFinal,
  };
}

// --- schedule ------------------------------------------------------------------

// Pair one week's Sleeper rows into games. Rivalry week ignores Sleeper's
// matchup_id and pairs by rivalry instead; any team whose rival can't be
// resolved (unmapped roster, name missing from RIVALRIES) falls back to its
// Sleeper opponent so nothing silently disappears.
function pairWeek(week, rowsByLeague, teamsByKey, teamsByOwner, isRivalryWeek) {
  const points = new Map();
  const sleeperOpp = new Map();
  for (const { leagueId, rows } of rowsByLeague) {
    const byMatchup = new Map();
    for (const r of rows) {
      const k = `${leagueId}:${r.roster_id}`;
      points.set(k, rowPoints(r));
      if (r.matchup_id == null) continue;
      if (!byMatchup.has(r.matchup_id)) byMatchup.set(r.matchup_id, []);
      byMatchup.get(r.matchup_id).push(k);
    }
    for (const pair of byMatchup.values()) {
      if (pair.length === 2) {
        sleeperOpp.set(pair[0], pair[1]);
        sleeperOpp.set(pair[1], pair[0]);
      }
    }
  }

  const games = [];
  const paired = new Set();
  const add = (a, b, rivalry) => {
    paired.add(a);
    paired.add(b);
    games.push({ week, a, b, scoreA: points.get(a) ?? 0, scoreB: points.get(b) ?? 0, rivalry });
  };

  if (isRivalryWeek) {
    for (const [k, t] of teamsByKey) {
      if (paired.has(k) || !points.has(k)) continue;
      const rival = teamsByOwner.get(rivalOf(t.canonicalOwner));
      if (rival && !paired.has(keyOf(rival)) && points.has(keyOf(rival))) add(k, keyOf(rival), true);
    }
    const leftover = [...teamsByKey.keys()].filter((k) => !paired.has(k) && points.has(k));
    if (leftover.length) console.warn("Rivalry week: no rival resolved for", leftover.map((k) => teamsByKey.get(k).ownerLabel));
  }
  for (const [a, b] of sleeperOpp) {
    if (!paired.has(a) && !paired.has(b)) add(a, b, false);
  }
  return { games, points };
}

let _seasonPromise = null;
let _seasonAt = 0;

// Everything the standings, scoreboard, and bracket need, computed once per
// minute. Returns { info, teams, teamsByKey, weeks: Map(week -> {games, points}), records }.
export function getRegularSeason() {
  if (_seasonPromise && Date.now() - _seasonAt < 60 * 1000) return _seasonPromise;
  _seasonAt = Date.now();
  _seasonPromise = buildSeason().catch((err) => {
    _seasonPromise = null;
    throw err;
  });
  return _seasonPromise;
}

async function buildSeason() {
  const [info, teams, leagues] = await Promise.all([getSeasonInfo(), getAllTeams(), getLeagues()]);
  const teamsByKey = new Map(teams.map((t) => [keyOf(t), t]));
  const teamsByOwner = new Map(teams.filter((t) => t.canonicalOwner).map((t) => [t.canonicalOwner, t]));

  const lastLoad = info.seasonOver ? info.rivalryWeek : Math.min(info.rivalryWeek, info.currentWeek);
  const weekNums = [];
  for (let w = 1; w <= lastLoad; w++) weekNums.push(w);

  const weeks = new Map();
  await Promise.all(
    weekNums.map(async (w) => {
      const rowsByLeague = await Promise.all(
        leagues.map(async (cfg) => ({
          leagueId: cfg.leagueId,
          rows: await getMatchups(cfg.leagueId, w, { final: info.isFinal(w) }),
        }))
      );
      weeks.set(w, pairWeek(w, rowsByLeague, teamsByKey, teamsByOwner, w === info.rivalryWeek));
    })
  );

  const records = computeRecords(teams, weeks, info);
  return { info, teams, teamsByKey, teamsByOwner, weeks, records };
}

// --- records ---------------------------------------------------------------------

function computeRecords(teams, weeks, info) {
  const rec = new Map(
    teams.map((t) => [
      keyOf(t),
      {
        key: keyOf(t),
        team: t,
        wins: 0,
        losses: 0,
        ties: 0,
        pointsFor: 0,
        pointsAgainst: 0,
        divisionWins: 0,
        rivalryWin: null,
        h2h: new Map(), // opponent key -> { w, l, t }
      },
    ])
  );
  for (const [w, { games }] of weeks) {
    if (!info.isFinal(w)) continue;
    for (const g of games) {
      for (const [me, opp, mine, theirs] of [
        [g.a, g.b, g.scoreA, g.scoreB],
        [g.b, g.a, g.scoreB, g.scoreA],
      ]) {
        const r = rec.get(me);
        const o = rec.get(opp);
        if (!r || !o) continue;
        const res = mine > theirs ? "w" : mine < theirs ? "l" : "t";
        if (res === "w") r.wins++;
        else if (res === "l") r.losses++;
        else r.ties++;
        r.pointsFor += mine;
        r.pointsAgainst += theirs;
        const isDivisionGame =
          r.team.divisionName === o.team.divisionName || w === info.rivalryWeek || w === info.crossoverWeek;
        if (isDivisionGame && res === "w") r.divisionWins++;
        if (g.rivalry) r.rivalryWin = res === "w";
        const h = r.h2h.get(opp) || { w: 0, l: 0, t: 0 };
        h[res]++;
        r.h2h.set(opp, h);
      }
    }
  }
  for (const r of rec.values()) {
    r.pointsFor = Math.round(r.pointsFor * 100) / 100;
    r.pointsAgainst = Math.round(r.pointsAgainst * 100) / 100;
  }
  return rec;
}

const pct = (w, l, t) => (w + l + t ? (w + 0.5 * t) / (w + l + t) : 0.5);

// Art. 10.2 seeding order: Regular Season Record, Head to Head Record, Points
// Scored, Rivalry Win, Division Wins. Head-to-head is the record among ONLY
// the teams tied on record (Sec. 10.3: it doesn't reset between brackets).
// Each record gets `tiebreak` = the criterion that put it ahead of the next
// team in its tie, for display.
const CRITERIA = [
  ["head-to-head", (r, grp) => {
    let w = 0, l = 0, t = 0;
    for (const o of grp) {
      const h = r.h2h.get(o.key);
      if (h && o.key !== r.key) { w += h.w; l += h.l; t += h.t; }
    }
    return pct(w, l, t);
  }],
  ["points scored", (r) => r.pointsFor],
  ["rivalry win", (r) => (r.rivalryWin ? 1 : 0)],
  ["division wins", (r) => r.divisionWins],
];

export function rankRecords(list) {
  const byPct = new Map();
  for (const r of list) {
    const p = pct(r.wins, r.losses, r.ties);
    if (!byPct.has(p)) byPct.set(p, []);
    byPct.get(p).push(r);
  }
  const out = [];
  for (const p of [...byPct.keys()].sort((a, b) => b - a)) {
    const grp = byPct.get(p);
    const frozen = [...grp];
    const vals = new Map(grp.map((r) => [r.key, CRITERIA.map(([, f]) => f(r, frozen))]));
    grp.sort((a, b) => {
      const va = vals.get(a.key), vb = vals.get(b.key);
      for (let i = 0; i < va.length; i++) if (va[i] !== vb[i]) return vb[i] - va[i];
      return 0;
    });
    grp.forEach((r, i) => {
      r.tiebreak = null;
      const next = grp[i + 1];
      if (!next) return;
      const va = vals.get(r.key), vb = vals.get(next.key);
      const idx = va.findIndex((v, j) => v !== vb[j]);
      r.tiebreak = idx >= 0 ? CRITERIA[idx][0] : "unresolved";
    });
    out.push(...grp);
  }
  return out;
}

// --- standings + seeds --------------------------------------------------------

const DIVISION_ORDER = ["AFC Division 1", "AFC Division 2", "NFC Division 3", "NFC Division 4"];

// Drop-in replacement for sleeper.getStandings(): same shape, but records and
// points come from the corrected schedule and order uses the Art. 10 chain.
export async function getStandings() {
  const { records } = await getRegularSeason();
  const byDivision = new Map(DIVISION_ORDER.map((d) => [d, []]));
  for (const r of records.values()) {
    const d = r.team.divisionName;
    if (!byDivision.has(d)) byDivision.set(d, []);
    byDivision.get(d).push(r);
  }
  return [...byDivision].map(([division, list]) => ({
    division,
    conference: list[0]?.team.conference || (division.startsWith("AFC") ? "AFC" : "NFC"),
    teams: rankRecords(list).map((r) => ({
      ...r.team,
      wins: r.wins,
      losses: r.losses,
      ties: r.ties,
      pointsFor: r.pointsFor,
      pointsAgainst: r.pointsAgainst,
    })),
  }));
}

// Art. 9 seeding, per conference:
//  Winner's bracket: each division winner gets a bye (seeds 1-2, ordered by
//  the tiebreak chain), then the four best remaining records (seeds 3-6).
//  Loser's bracket (Sec. 9.3 as revised 2026-12-09): the other six are seeded
//  by record across the conference, no division placement; the top two get
//  the byes (seeds 7-8), the rest are seeds 9-12.
// Returns { complete, winners: {"AFC-1": name..}, losers: {...}, detail }.
export async function getPlayoffSeeds() {
  const { info, records } = await getRegularSeason();
  const complete = info.isFinal(info.rivalryWeek);
  const winners = {};
  const losers = {};
  const detail = {};
  for (const conf of ["AFC", "NFC"]) {
    const confRecs = [...records.values()].filter((r) => r.team.conference === conf);
    const divisions = [...new Set(confRecs.map((r) => r.team.divisionName))].sort();
    const best = (pool) =>
      divisions.map((d) => rankRecords(pool.filter((r) => r.team.divisionName === d))[0]).filter(Boolean);

    const divWinners = rankRecords(best(confRecs));
    const wildcards = rankRecords(confRecs.filter((r) => !divWinners.includes(r))).slice(0, 4);
    const winnersOrder = [...divWinners, ...wildcards];
    const rest = confRecs.filter((r) => !winnersOrder.includes(r));
    const losersOrder = rankRecords(rest);

    winnersOrder.forEach((r, i) => (winners[`${conf}-${i + 1}`] = r.team.ownerLabel));
    losersOrder.forEach((r, i) => (losers[`${conf}-${i + 1}`] = r.team.ownerLabel));
    detail[conf] = {
      winners: winnersOrder.map((r, i) => seedRow(r, i + 1, i < divWinners.length ? "Division winner" : "Wild card")),
      losers: losersOrder.map((r, i) => seedRow(r, i + 7, i < 2 ? "Bye" : "")),
    };
  }
  return { complete, rivalryWeek: info.rivalryWeek, winners, losers, detail };
}

function seedRow(r, seed, how) {
  return {
    seed,
    name: r.team.ownerLabel,
    record: r.ties ? `${r.wins}-${r.losses}-${r.ties}` : `${r.wins}-${r.losses}`,
    pointsFor: r.pointsFor,
    division: r.team.divisionName,
    how,
    tiebreak: r.tiebreak,
  };
}

// A roster's score for the week. A commissioner score override in Sleeper
// lands in custom_points, which wins over the computed total.
const rowPoints = (r) => Number(r.custom_points ?? r.points ?? 0);

// Sec. 10.1 tiebreak inputs from one matchup row: starting QB points, starting
// kicker points (0 when the lineup has no K slot, as in 2026), bench points.
function tiebreakStats(r, rosterPositions) {
  const starters = r.starters || [];
  const sp = r.starters_points || [];
  const slotPoints = (slot) =>
    rosterPositions.reduce((sum, pos, i) => (pos === slot && i < sp.length ? sum + Number(sp[i] || 0) : sum), 0);
  const onField = new Set(starters);
  const bench = Object.entries(r.players_points || {}).reduce(
    (sum, [pid, pts]) => (onField.has(pid) ? sum : sum + Number(pts || 0)),
    0
  );
  return { qb: slotPoints("QB"), k: slotPoints("K"), bench };
}

// Points each owner scored in a given week (any week, incl. playoffs), keyed
// by owner label, plus their Sec. 10.1 tiebreak stats. Used to auto-score
// bracket games. Every roster in both leagues has a row every week,
// eliminated or not.
export async function getOwnerPointsForWeek(week) {
  const [{ teamsByKey }, info] = await Promise.all([getRegularSeason(), getSeasonInfo()]);
  const points = new Map();
  const tiebreak = new Map();
  await Promise.all(
    (await getLeagues()).map(async (cfg) => {
      const [rows, league] = await Promise.all([
        getMatchups(cfg.leagueId, week, { final: info.isFinal(week) }),
        getLeague(cfg.leagueId),
      ]);
      const rosterPositions = league?.roster_positions || [];
      for (const r of rows) {
        const t = teamsByKey.get(`${cfg.leagueId}:${r.roster_id}`);
        if (!t) continue;
        points.set(t.ownerLabel, rowPoints(r));
        tiebreak.set(t.ownerLabel, tiebreakStats(r, rosterPositions));
      }
    })
  );
  const final = info.isFinal(week);
  // live = the week in progress: scores are real but can still change.
  return { points, tiebreak, final, live: !final && week === info.currentWeek };
}
