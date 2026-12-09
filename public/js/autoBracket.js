// Auto-populates a playoff bracket from Sleeper, so the commissioner doesn't
// have to type anything in once the regular season ends.
//
//  - Seeds: the moment rivalry week (the last regular-season week) is final,
//    seeds come from the corrected standings (regularSeason.js, Art. 9/10).
//  - Scores: once a playoff week is final, every game whose two teams are
//    known gets each side's real Sleeper score for that week. Filling one
//    round reveals the next round's matchups, so this repeats until stable.
//  - Live: during the week in progress, games get live Sleeper scores for
//    display only (liveScores); nobody advances until the week is final.
//
// Commissioner-saved values (Firestore brackets/{id}) always win, key by key:
// a saved seed or a saved score replaces the automatic one, so a manual fix
// (e.g. a Sec. 10.1 tiebreak on a tied playoff game) is never overwritten.

import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { db } from "./firebase-init.js";
import { resolveBracket, BRACKET_TEMPLATE, BRACKET_WEEKS } from "./bracketEngine.js";
import { getPlayoffSeeds, getOwnerPointsForWeek } from "./regularSeason.js";
import { getLeagues } from "./sleeper.js";

// Bracket docs saved before they carried a season (the 2026 seeds) belong to 2026.
const UNTAGGED_BRACKET_SEASON = "2026";

const filled = (v) => v !== undefined && v !== null && v !== "";

// Sec. 10.1: a tied game goes to most points by the starting QB, then the
// starting kicker, then the whole bench. Returns { tiebreak: "A"|"B", tiebreakBy }
// or null if every step is also tied (left for the commissioner).
const TIEBREAK_STEPS = [
  ["qb", "QB points"],
  ["k", "kicker points"],
  ["bench", "bench points"],
];
function breakTie(a, b) {
  if (!a || !b) return null;
  for (const [key, label] of TIEBREAK_STEPS) {
    const da = Math.round(a[key] * 100);
    const db = Math.round(b[key] * 100);
    if (da !== db) return { tiebreak: da > db ? "A" : "B", tiebreakBy: label };
  }
  return null;
}

export async function autoBracket(bracketId, savedDoc = {}) {
  // A saved bracket only applies to its own season: once the leagues renew,
  // last year's seeds and scores are ignored and the new season starts clean.
  let season = "";
  try {
    season = (await getLeagues())[0]?.season || "";
  } catch (_) {
    /* fall through: treat the saved doc as current */
  }
  const savedSeason = String((savedDoc && savedDoc.season) || UNTAGGED_BRACKET_SEASON);
  const saved = season && savedSeason !== season ? {} : savedDoc || {};
  const savedSeeds = saved.seeds || {};
  const savedGames = saved.games || {};

  let seedInfo = null;
  try {
    seedInfo = await getPlayoffSeeds();
  } catch (err) {
    console.error("Auto-seeding unavailable:", err);
  }

  const autoSeeds = seedInfo && seedInfo.complete ? seedInfo[bracketId] || {} : {};
  const seeds = { ...autoSeeds };
  for (const [k, v] of Object.entries(savedSeeds)) if (filled(v)) seeds[k] = v;

  const games = JSON.parse(JSON.stringify(savedGames));
  const autoScored = new Set();
  const weekPoints = new Map();

  if (Object.values(seeds).some(filled)) {
    await Promise.all(
      BRACKET_WEEKS.map(async (w) => {
        try {
          weekPoints.set(w, await getOwnerPointsForWeek(w));
        } catch (_) {
          /* that week isn't available yet */
        }
      })
    );

    for (let pass = 0; pass < BRACKET_TEMPLATE.length; pass++) {
      const resolved = resolveBracket(seeds, games, bracketId);
      let changed = false;
      for (const g of resolved.games) {
        const wp = weekPoints.get(g.week);
        if (!wp || !wp.final || !g.teamA || !g.teamB) continue;
        const cur = games[g.id] || {};
        if (filled(cur.scoreA) && filled(cur.scoreB)) continue;
        const a = wp.points.get(g.teamA.name);
        const b = wp.points.get(g.teamB.name);
        if (a === undefined || b === undefined) continue;
        const next = {
          scoreA: filled(cur.scoreA) ? cur.scoreA : a.toFixed(2),
          scoreB: filled(cur.scoreB) ? cur.scoreB : b.toFixed(2),
        };
        // Dead heat: settle it with Sec. 10.1 so the bracket still advances.
        if (Number(next.scoreA) === Number(next.scoreB)) {
          const tb = breakTie(wp.tiebreak.get(g.teamA.name), wp.tiebreak.get(g.teamB.name));
          if (tb) Object.assign(next, tb);
        }
        games[g.id] = next;
        autoScored.add(g.id);
        changed = true;
      }
      if (!changed) break;
    }
  }

  // Live scores for the week in progress: shown on the bracket but never used
  // to advance anyone (that waits for the week to go final, above).
  const liveScores = {};
  for (const g of resolveBracket(seeds, games, bracketId).games) {
    const wp = weekPoints.get(g.week);
    if (!wp || !wp.live || !g.teamA || !g.teamB) continue;
    const cur = games[g.id] || {};
    if (filled(cur.scoreA) || filled(cur.scoreB)) continue;
    const a = wp.points.get(g.teamA.name);
    const b = wp.points.get(g.teamB.name);
    if (a === undefined || b === undefined || (a === 0 && b === 0)) continue; // not kicked off yet
    liveScores[g.id] = { scoreA: a, scoreB: b };
  }

  // Saved seeds that differ from the computed ones (a commissioner override).
  const overriddenSeeds = Object.keys(autoSeeds).filter(
    (k) => filled(savedSeeds[k]) && savedSeeds[k] !== autoSeeds[k]
  );

  return {
    season,
    seeds,
    games,
    overriddenSeeds,
    autoSeeded: Object.keys(autoSeeds).length > 0,
    seedsComplete: !!(seedInfo && seedInfo.complete),
    rivalryWeek: seedInfo?.rivalryWeek,
    seedDetail: seedInfo?.detail || null,
    autoScored,
    liveScores,
  };
}

// Saved bracket doc (seeds + any commissioner-entered scores).
export async function loadBracketDoc(id) {
  const snap = await getDoc(doc(db, "brackets", id));
  return snap.exists() ? snap.data() : { seeds: {}, games: {} };
}

// Every playoff game in a given week across both brackets, for the Home
// scoreboard: { bracket, id, ownerA, ownerB, scoreA, scoreB, final, live }.
// Sleeper's own playoff-week pairings don't match the league's brackets, so
// the scoreboard uses these instead during weeks 14-17.
export async function getPlayoffWeekGames(week) {
  const out = [];
  for (const id of ["winners", "losers"]) {
    const auto = await autoBracket(id, await loadBracketDoc(id));
    for (const g of resolveBracket(auto.seeds, auto.games, id).games) {
      if (g.week !== week || !g.teamA || !g.teamB) continue;
      const finalScore = filled(g.scoreA) && filled(g.scoreB);
      const live = auto.liveScores[g.id];
      out.push({
        bracket: id,
        id: g.id,
        ownerA: g.teamA.name,
        ownerB: g.teamB.name,
        scoreA: finalScore ? Number(g.scoreA) : live ? live.scoreA : null,
        scoreB: finalScore ? Number(g.scoreB) : live ? live.scoreB : null,
        final: finalScore,
        live: !finalScore && !!live,
        tiebreakBy: g.tiebreakBy,
        winner: g.winner ? (g.winner === g.teamA ? "A" : "B") : null,
      });
    }
  }
  return out;
}
