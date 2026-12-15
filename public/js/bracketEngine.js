// Fixed 12-team placement-bracket template, used for both the Winner's
// Bracket (seeds 1-6 per conference -> places 1-12) and the Loser's
// Bracket (seeds 7-12 per conference -> places 13-24). Reconstructed from
// the league's original spreadsheet bracket sheets: the regular season is
// weeks 1-13 and the playoffs weeks 14-17. The top 2 seeds in each conference
// get a Week 14 bye, and every game's loser drops into a parallel
// consolation ladder so all 12 teams have a final placement by the end of
// Week 17. Week numbers match the league's real 2021-2024 playoff games
// (Round-1 losers play weeks 14, 16, 17 and sit out 15).
//
// Inputs per bracket are just the seeds and each game's score. Both now fill
// in on their own (see autoBracket.js): seeds from the final regular-season
// standings, scores from Sleeper once a week is final. Anything the
// commissioner saves on the Commissioner page overrides the automatic value.
// Everything else - which two teams meet in every downstream game, who's the
// winner/loser of each, and the final standings - is computed here from that.

const TEMPLATE = [
  { id: "G1", week: 14, a: { conf: "AFC", pos: 4 }, b: { conf: "AFC", pos: 5 } },
  { id: "G2", week: 14, a: { conf: "AFC", pos: 3 }, b: { conf: "AFC", pos: 6 } },
  { id: "G3", week: 14, a: { conf: "NFC", pos: 4 }, b: { conf: "NFC", pos: 5 } },
  { id: "G4", week: 14, a: { conf: "NFC", pos: 3 }, b: { conf: "NFC", pos: 6 } },
  { id: "G5", week: 15, a: { conf: "AFC", pos: 1 }, b: { win: "G1" } },
  { id: "G6", week: 15, a: { conf: "AFC", pos: 2 }, b: { win: "G2" } },
  { id: "G7", week: 15, a: { conf: "NFC", pos: 2 }, b: { win: "G3" } },
  { id: "G8", week: 15, a: { conf: "NFC", pos: 1 }, b: { win: "G4" } },
  { id: "G9", week: 16, a: { win: "G5" }, b: { win: "G6" } },
  { id: "G10", week: 16, a: { win: "G7" }, b: { win: "G8" } },
  { id: "G11", week: 16, a: { lose: "G5" }, b: { lose: "G6" } },
  { id: "G12", week: 16, a: { lose: "G7" }, b: { lose: "G8" } },
  { id: "G13", week: 16, a: { lose: "G1" }, b: { lose: "G2" } },
  { id: "G14", week: 16, a: { lose: "G3" }, b: { lose: "G4" } },
  { id: "G15", week: 17, a: { win: "G9" }, b: { win: "G10" }, places: [1, 2] },
  { id: "G16", week: 17, a: { lose: "G9" }, b: { lose: "G10" }, places: [3, 4] },
  { id: "G17", week: 17, a: { win: "G11" }, b: { win: "G12" }, places: [5, 6] },
  { id: "G18", week: 17, a: { lose: "G11" }, b: { lose: "G12" }, places: [7, 8] },
  { id: "G19", week: 17, a: { win: "G13" }, b: { win: "G14" }, places: [9, 10] },
  { id: "G20", week: 17, a: { lose: "G13" }, b: { lose: "G14" }, places: [11, 12] },
];

export const CONFERENCES = ["AFC", "NFC"];
export const SEED_POSITIONS = [1, 2, 3, 4, 5, 6];
export const BRACKET_WEEKS = [14, 15, 16, 17];

export function placeOffset(bracketId) {
  return bracketId === "losers" ? 12 : 0;
}

// A label for an unresolved matchup slot, so the bracket has something
// meaningful to show before any seeds are entered - "AFC 4" for a direct
// seed slot, or "Winner of G1" / "Loser of G1" for a slot that depends on
// an earlier game. Used only as a fallback when the real team isn't known
// yet (see gameBoxHtml in playoffs.js).
export function slotLabel(bracketId, ref) {
  if (!ref) return "TBD";
  if (ref.conf) return seedLabel(bracketId, ref.conf, ref.pos);
  if (ref.win) return `Winner of ${ref.win}`;
  if (ref.lose) return `Loser of ${ref.lose}`;
  return "TBD";
}

export function seedKey(conf, pos) {
  return `${conf}-${pos}`;
}

// Winners bracket shows seeds 1-6 as-is; Losers bracket shows the same
// template positions as seeds 7-12.
export function seedLabel(bracketId, conf, pos) {
  const base = bracketId === "losers" ? 6 : 0;
  return `${conf} ${pos + base}`;
}

// Every "this game feeds into that game" edge in the template - used to
// draw the connector lines on the Playoff Brackets page. `slot` is which
// side of the target game the source's winner/loser lands in ('a' or 'b').
// Derived straight from TEMPLATE so the lines can never drift out of sync
// with the actual bracket logic above.
export function bracketEdges() {
  const edges = [];
  TEMPLATE.forEach((g) => {
    ["a", "b"].forEach((slot) => {
      const ref = g[slot];
      if (ref && (ref.win || ref.lose)) edges.push({ from: ref.win || ref.lose, to: g.id, slot, kind: ref.win ? "win" : "lose" });
    });
  });
  return edges;
}

export function allSeedSlots() {
  const slots = [];
  for (const conf of CONFERENCES) {
    for (const pos of SEED_POSITIONS) slots.push({ conf, pos, key: seedKey(conf, pos) });
  }
  return slots;
}

function ordinal(n) {
  const suffixes = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return `${n}${suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0]}`;
}

export function placeLabel(n) {
  return ordinal(n);
}

// Resolve every game in the template against saved seeds + scores.
// Returns { games: [{ id, week, places, teamA, teamB, scoreA, scoreB, winner, loser }], standings: [{ place, name }] }
export function resolveBracket(seeds, games, bracketId) {
  const savedSeeds = seeds || {};
  const savedGames = games || {};
  const byId = Object.fromEntries(TEMPLATE.map((g) => [g.id, g]));
  const cache = {};

  function teamFor(ref) {
    if (!ref) return null;
    if (ref.conf) {
      const key = seedKey(ref.conf, ref.pos);
      const name = savedSeeds[key];
      return name ? { name, seedKey: key } : null;
    }
    const gid = ref.win || ref.lose;
    const resolved = resolveGame(gid);
    if (!resolved) return null;
    return ref.win ? resolved.winner : resolved.loser;
  }

  function resolveGame(id) {
    if (cache[id]) return cache[id];
    const tpl = byId[id];
    const teamA = teamFor(tpl.a);
    const teamB = teamFor(tpl.b);
    const raw = savedGames[id] || {};
    let winner = null;
    let loser = null;
    if (
      teamA &&
      teamB &&
      raw.scoreA !== undefined &&
      raw.scoreA !== "" &&
      raw.scoreB !== undefined &&
      raw.scoreB !== ""
    ) {
      const sA = Number(raw.scoreA);
      const sB = Number(raw.scoreB);
      if (!Number.isNaN(sA) && !Number.isNaN(sB) && sA !== sB) {
        winner = sA > sB ? teamA : teamB;
        loser = sA > sB ? teamB : teamA;
      } else if (sA === sB && (raw.tiebreak === "A" || raw.tiebreak === "B")) {
        // Tied score settled by Sec. 10.1 (see autoBracket.js breakTie).
        winner = raw.tiebreak === "A" ? teamA : teamB;
        loser = raw.tiebreak === "A" ? teamB : teamA;
      }
    }
    const result = {
      id: tpl.id,
      week: tpl.week,
      places: tpl.places,
      teamA,
      teamB,
      scoreA: raw.scoreA ?? "",
      scoreB: raw.scoreB ?? "",
      tiebreakBy: winner && raw.tiebreak ? raw.tiebreakBy || "tiebreaker" : null,
      winner,
      loser,
    };
    cache[id] = result;
    return result;
  }

  const resolvedGames = TEMPLATE.map((tpl) => resolveGame(tpl.id));

  const offset = placeOffset(bracketId);
  const standings = [];
  for (const g of resolvedGames) {
    if (!g.places) continue;
    const [betterPlace, worsePlace] = g.places;
    if (g.winner) standings.push({ place: betterPlace + offset, name: g.winner.name });
    if (g.loser) standings.push({ place: worsePlace + offset, name: g.loser.name });
  }
  standings.sort((a, b) => a.place - b.place);

  return { games: resolvedGames, standings };
}

export const BRACKET_TEMPLATE = TEMPLATE;
