// Auto-populates a playoff bracket from Sleeper, so the commissioner doesn't
// have to type anything in once the regular season ends.
//
//  - Seeds: the moment rivalry week (the last regular-season week) is final,
//    seeds come from the corrected standings (regularSeason.js, Art. 9/10).
//  - Scores: once a playoff week is final, every game whose two teams are
//    known gets each side's real Sleeper score for that week. Filling one
//    round reveals the next round's matchups, so this repeats until stable.
//
// Commissioner-saved values (Firestore brackets/{id}) always win, key by key:
// a saved seed or a saved score replaces the automatic one, so a manual fix
// (e.g. a Sec. 10.1 tiebreak on a tied playoff game) is never overwritten.

import { resolveBracket, BRACKET_TEMPLATE, BRACKET_WEEKS } from "./bracketEngine.js";
import { getPlayoffSeeds, getOwnerPointsForWeek } from "./regularSeason.js";

const filled = (v) => v !== undefined && v !== null && v !== "";

export async function autoBracket(bracketId, saved = {}) {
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

  if (Object.values(seeds).some(filled)) {
    const weekPoints = new Map();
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
        games[g.id] = {
          scoreA: filled(cur.scoreA) ? cur.scoreA : a.toFixed(2),
          scoreB: filled(cur.scoreB) ? cur.scoreB : b.toFixed(2),
        };
        autoScored.add(g.id);
        changed = true;
      }
      if (!changed) break;
    }
  }

  return {
    seeds,
    games,
    autoSeeded: Object.keys(autoSeeds).length > 0,
    seedsComplete: !!(seedInfo && seedInfo.complete),
    rivalryWeek: seedInfo?.rivalryWeek,
    seedDetail: seedInfo?.detail || null,
    autoScored,
  };
}
