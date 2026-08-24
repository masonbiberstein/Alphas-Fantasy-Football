// Internal-consistency validator for the static Record Book history.
//
// This does NOT need the source spreadsheet: it proves the data is
// self-consistent, which is what "populating correctly" means in practice.
// The aggregate tables (All-Time Stats, Weekly Averages, H2H) are supposed to
// be derived from the same 955-game log as the per-season Team Inquiry rows,
// so if any of them disagree, something got dropped or double-counted.
//
// Run: node scripts/validate-history.mjs
// Exit code is non-zero if any hard check fails, so it can gate a deploy.

import { DEFAULT_RECORD_BOOK as R } from "../public/js/recordBookDefaults.js";
import { DEFAULT_TEAMS } from "../public/js/data.js";

let failures = 0;
let warnings = 0;
const fail = (m) => { console.log("  ❌ FAIL  " + m); failures++; };
const warn = (m) => { console.log("  ⚠️  WARN  " + m); warnings++; };
const ok = (m) => console.log("  ✅ OK    " + m);
const section = (t) => console.log("\n=== " + t + " ===");

const num = (x) => (typeof x === "number" ? x : Number(x)) || 0;
const near = (a, b, tol) => Math.abs(a - b) <= tol;

// Parse "W-L" or "W-L-T" record strings.
function parseRecord(rec) {
  const m = /^(\d+)\s*-\s*(\d+)(?:\s*-\s*(\d+))?/.exec(String(rec || "").trim());
  if (!m) return null;
  return { w: Number(m[1]), l: Number(m[2]), t: Number(m[3] || 0) };
}

const allTime = R.allTimeStats || [];
const teamInq = R.teamInquiry || [];
const weekly = R.weeklyAverages || [];
const h2hAgg = R.headToHeadInquiry || [];
const h2hGames = R.headToHeadGames || {};

const ownerSet = new Set(allTime.map((r) => r.owner));

// ---------------------------------------------------------------------------
section("1. Owner universe cross-references");
// ---------------------------------------------------------------------------
const weeklyOwners = new Set(weekly.map((r) => r.owner));
const teamInqOwners = new Set(teamInq.map((r) => r.owner));

for (const o of teamInqOwners) if (!ownerSet.has(o)) fail(`Team Inquiry owner "${o}" is missing from All-Time Stats`);
for (const o of ownerSet) if (!teamInqOwners.has(o)) warn(`All-Time Stats owner "${o}" has no Team Inquiry season rows`);
for (const o of weeklyOwners) if (!ownerSet.has(o)) fail(`Weekly Averages owner "${o}" is missing from All-Time Stats`);
for (const o of ownerSet) if (!weeklyOwners.has(o)) warn(`All-Time Stats owner "${o}" has no Weekly Averages row`);
if (failures === 0) ok(`${ownerSet.size} owners consistent across All-Time / Team Inquiry / Weekly`);

// current roster vs history (drives the member-linking work, not a data bug)
const rosterOwners = new Set(DEFAULT_TEAMS.map((t) => t.owner));
const inRosterNotHistory = [...rosterOwners].filter((o) => !ownerSet.has(o));
const inHistoryNotRoster = [...ownerSet].filter((o) => !rosterOwners.has(o));
console.log(`\n  Current roster: ${rosterOwners.size} owners | Historical universe: ${ownerSet.size} owners`);
if (inRosterNotHistory.length) console.log(`  On 2025 roster but NO history (new members): ${inRosterNotHistory.join(", ")}`);
if (inHistoryNotRoster.length) console.log(`  Have history but NOT on 2025 roster (former members): ${inHistoryNotRoster.join(", ")}`);

// ---------------------------------------------------------------------------
section("2. All-Time totals vs sum of Team Inquiry seasons");
// ---------------------------------------------------------------------------
// The strongest check: aggregate W/L/T and points must equal the sum of the
// per-season rows, since both come from the same game log.
let mismatch = 0;
for (const at of allTime) {
  const seasons = teamInq.filter((r) => r.owner === at.owner);
  if (!seasons.length) continue;
  let w = 0, l = 0, t = 0, pf = 0, pa = 0;
  for (const s of seasons) {
    const rec = parseRecord(s.record);
    if (rec) { w += rec.w; l += rec.l; t += rec.t; }
    pf += num(s.pointsFor);
    pa += num(s.pointsAgainst);
  }
  const probs = [];
  if (w !== num(at.wins)) probs.push(`wins ${w}≠${at.wins}`);
  if (l !== num(at.losses)) probs.push(`losses ${l}≠${at.losses}`);
  if (t !== num(at.ties || 0)) probs.push(`ties ${t}≠${at.ties || 0}`);
  // points get summed from 1-decimal rounded per-season numbers, so allow slack
  if (!near(pf, num(at.pointsFor), Math.max(2, seasons.length))) probs.push(`PF ${pf.toFixed(1)}≠${at.pointsFor}`);
  if (!near(pa, num(at.pointsAgainst), Math.max(2, seasons.length))) probs.push(`PA ${pa.toFixed(1)}≠${at.pointsAgainst}`);
  if (probs.length) { fail(`${at.owner}: ${probs.join(", ")}  (${seasons.length} seasons)`); mismatch++; }
}
if (mismatch === 0) ok("Every owner's All-Time totals equal the sum of their season rows");

// ---------------------------------------------------------------------------
section("3. Weekly Averages vs Team Inquiry points");
// ---------------------------------------------------------------------------
let wkBad = 0;
for (const wk of weekly) {
  // Only seasons with real points feed the average; record-only years (null
  // points) contribute games but no points and would wrongly drag it down.
  const seasons = teamInq.filter((r) => r.owner === wk.owner && r.pointsFor != null);
  if (!seasons.length) continue;
  let games = 0, pf = 0, pa = 0;
  for (const s of seasons) {
    const rec = parseRecord(s.record);
    if (rec) games += rec.w + rec.l + rec.t;
    pf += num(s.pointsFor);
    pa += num(s.pointsAgainst);
  }
  if (!games) continue;
  const avgFor = pf / games, avgAgainst = pa / games;
  const probs = [];
  if (!near(avgFor, num(wk.avgFor), 0.6)) probs.push(`avgFor ~${avgFor.toFixed(1)} vs stated ${wk.avgFor}`);
  if (!near(avgAgainst, num(wk.avgAgainst), 0.6)) probs.push(`avgAgainst ~${avgAgainst.toFixed(1)} vs stated ${wk.avgAgainst}`);
  if (probs.length) { warn(`${wk.owner}: ${probs.join(", ")}`); wkBad++; }
}
if (wkBad === 0) ok("Weekly Averages reconcile with total points / total games");

// ---------------------------------------------------------------------------
section("4. Head-to-head reconciliation");
// ---------------------------------------------------------------------------
// (a) aggregate H2H wins per owner should equal that owner's total wins,
//     IF every league game is between two league members (it should be).
const h2hWinsByOwner = new Map();
const h2hLossByOwner = new Map();
const addH2H = (o, field, n) => {
  const m = field === "w" ? h2hWinsByOwner : h2hLossByOwner;
  m.set(o, (m.get(o) || 0) + n);
};
for (const row of h2hAgg) {
  addH2H(row.ownerA, "w", num(row.aWins));
  addH2H(row.ownerA, "l", num(row.bWins));
  addH2H(row.ownerB, "w", num(row.bWins));
  addH2H(row.ownerB, "l", num(row.aWins));
}
let h2hBad = 0;
for (const at of allTime) {
  const hw = h2hWinsByOwner.get(at.owner) || 0;
  const hl = h2hLossByOwner.get(at.owner) || 0;
  // Compare against the owner's record from seasons with full game data only.
  // "Record-only" seasons (points === null, e.g. a year whose weekly scores were
  // only partially entered) still count toward All-Time W/L, but have no per-game
  // H2H rows, so they're excluded from this reconciliation.
  let fw = 0, fl = 0;
  for (const s of teamInq.filter((r) => r.owner === at.owner && r.pointsFor != null)) {
    const rec = parseRecord(s.record);
    if (rec) { fw += rec.w; fl += rec.l; }
  }
  // H2H aggregate typically excludes ties; compare wins & losses only
  if (hw !== fw || hl !== fl) {
    warn(`${at.owner}: H2H aggregate ${hw}-${hl} vs full-data record ${fw}-${fl}`);
    h2hBad++;
  }
}
if (h2hBad === 0) ok("Aggregate head-to-head wins/losses match All-Time record for every owner");

// (b) headToHeadGames detail should reconcile with the aggregate H2H table
let gamesTotal = 0, detailPairs = 0, detailBad = 0;
for (const [key, games] of Object.entries(h2hGames)) {
  if (!Array.isArray(games)) continue;
  detailPairs++;
  gamesTotal += games.length;
}
const aggGamesTotal = h2hAgg.reduce((s, r) => s + num(r.aWins) + num(r.bWins) + num(r.ties || 0), 0);
console.log(`\n  Detailed H2H game entries: ${gamesTotal} across ${detailPairs} pairs`);
console.log(`  Aggregate H2H games (sum aWins+bWins+ties): ${aggGamesTotal}`);
if (gamesTotal && aggGamesTotal && gamesTotal !== aggGamesTotal) {
  warn(`H2H detail game count (${gamesTotal}) ≠ aggregate game count (${aggGamesTotal})`);
} else if (gamesTotal) {
  ok("Detailed H2H game count matches aggregate");
}

// total wins across league should equal total losses across league
const totalW = allTime.reduce((s, r) => s + num(r.wins), 0);
const totalL = allTime.reduce((s, r) => s + num(r.losses), 0);
if (totalW !== totalL) warn(`League total wins ${totalW} ≠ total losses ${totalL} (ties/byes can explain small gaps)`);
else ok(`League-wide wins (${totalW}) balance losses (${totalL})`);

// ---------------------------------------------------------------------------
section("5. Championships & standings");
// ---------------------------------------------------------------------------
const champTotal = allTime.reduce((s, r) => s + num(r.championships), 0);
console.log(`  Championships recorded in All-Time Stats: ${champTotal}`);
allTime.filter((r) => num(r.championships) > 0).forEach((r) => console.log(`    ${r.owner}: ${r.championships}`));
const eoy = R.endOfYearStandings || [];
console.log(`\n  End-of-Year Standings rows: ${eoy.length}`);
for (const row of eoy) {
  const tbd = ["champion", "runnerUp", "third", "last"].filter((k) => /tbd/i.test(String(row[k] || "")));
  const known = ["champion", "runnerUp", "third", "last"]
    .map((k) => row[k]).filter((v) => v && !/tbd/i.test(String(v)) && !ownerSet.has(v));
  if (tbd.length) warn(`${row.year}: ${tbd.length} TBD field(s)`);
  known.forEach((v) => warn(`${row.year}: standings name "${v}" not found in owner universe`));
}

// ---------------------------------------------------------------------------
console.log("\n" + "=".repeat(52));
console.log(`RESULT: ${failures} failure(s), ${warnings} warning(s)`);
console.log("=".repeat(52));
process.exit(failures ? 1 : 0);
