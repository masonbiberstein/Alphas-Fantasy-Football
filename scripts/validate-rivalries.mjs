// Checks the Rivalry Week list (RIVALRIES in public/js/data.js):
//  1. every current member has exactly one rival, and nobody is listed twice;
//  2. every pair matches the Week 13 games in the Game Log for each season it
//     was played as a regular-season rivalry week (rivals are permanent, Art. 8.2),
//     allowing for a seat changing hands (16.2: a replacement inherits the rival).
//
// Run: node scripts/validate-rivalries.mjs   (non-zero exit on failure)

import { DEFAULT_RECORD_BOOK as R } from "../public/js/recordBookDefaults.js";
import { DEFAULT_TEAMS, RIVALRIES, RIVALRY_WEEK, rivalOf } from "../public/js/data.js";

let failures = 0;
const fail = (m) => { console.log("  ❌ FAIL  " + m); failures++; };
const ok = (m) => console.log("  ✅ OK    " + m);

console.log("\n=== Roster coverage ===");
const listed = RIVALRIES.flat();
const dupes = listed.filter((n, i) => listed.indexOf(n) !== i);
if (dupes.length) fail(`listed more than once: ${[...new Set(dupes)].join(", ")}`);
else ok(`${RIVALRIES.length} pairs, ${listed.length} distinct members`);
const owners = DEFAULT_TEAMS.map((t) => t.owner);
const missing = owners.filter((o) => !rivalOf(o));
const extra = listed.filter((n) => !owners.includes(n));
if (missing.length) fail(`members with no rival: ${missing.join(", ")}`);
if (extra.length) fail(`rivals not on the current roster: ${extra.join(", ")}`);
if (!missing.length && !extra.length) ok("every current member has exactly one rival");

const confOf = new Map(DEFAULT_TEAMS.map((t) => [t.owner, t.conference]));
const cross = RIVALRIES.filter(([a, b]) => confOf.get(a) !== confOf.get(b));
ok(`cross-conference this season (${cross.length}): ${cross.map((p) => p.join(" vs ")).join("; ")}`);

console.log(`\n=== Game Log: Week ${RIVALRY_WEEK} regular-season games ===`);
const byYear = new Map();
for (const [key, games] of Object.entries(R.headToHeadGames || {})) {
  const [a, b] = key.split("|");
  for (const g of games) {
    if (g.week !== RIVALRY_WEEK || g.type !== "Regular Season") continue;
    if (!byYear.has(g.year)) byYear.set(g.year, []);
    byYear.get(g.year).push([a, b]);
  }
}
for (const year of [...byYear.keys()].sort()) {
  let bad = 0;
  for (const [a, b] of byYear.get(year)) {
    const ra = rivalOf(a), rb = rivalOf(b);
    if (ra === b) continue;
    // A seat that changed hands: the member still here keeps a rival who isn't in
    // the old game, and the departed one isn't on the list at all.
    if ((ra && !rb && !listed.includes(b)) || (rb && !ra && !listed.includes(a))) continue;
    fail(`${year}: ${a} vs ${b} doesn't match the rivalry list`);
    bad++;
  }
  if (!bad) ok(`${year}: all ${byYear.get(year).length} games match`);
}

console.log(failures ? `\n${failures} failure(s)` : "\nAll rivalry checks passed.");
process.exit(failures ? 1 : 0);
