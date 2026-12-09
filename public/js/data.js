// Static league config: links that don't change week to week. Team rosters,
// survivor picks, and payments live in Firestore (see firebase-init.js +
// the tab modules) since those change over the season.

// These are the FIRST-season (2026) Sleeper leagues. Don't edit them each year:
// when the commissioner renews the leagues, sleeper.js getLeagues() finds the
// new season's leagues on its own (Sleeper links each renewal back through
// previous_league_id) and the whole site follows.
//
// Live 2026 data comes from Sleeper (the league moved off ESPN). Two leagues,
// one per conference; each has two Sleeper "divisions" (1 and 2) that map onto
// the app's four-division layout. The NFC league's own division-name metadata
// is mislabeled ("AFC Division 1/2", a copy-league artifact), so we override
// the labels here rather than trusting Sleeper's.
export const SLEEPER_LEAGUES = [
  {
    leagueId: "1396935942337474560",
    name: "Alphas AFC",
    conference: "AFC",
    divisionNames: { 1: "AFC Division 1", 2: "AFC Division 2" },
    url: "https://sleeper.com/leagues/1396935942337474560",
  },
  {
    leagueId: "1397279846953959424",
    name: "Alphas NFC",
    conference: "NFC",
    divisionNames: { 1: "NFC Division 3", 2: "NFC Division 4" },
    url: "https://sleeper.com/leagues/1397279846953959424",
  },
];

// owner_id -> canonical league owner name. A Sleeper owner_id is a stable
// account id (persists across seasons), which is exactly the durable key we
// want for linking a live manager to their historical Record Book entry.
// Sleeper handles ("haroldbeany", "PistonCog") don't match owner names on
// their own, so this bridge is required. This constant is only the SEED: the
// live, commissioner-editable map lives in Firestore at publicConfig/sleeperMap
// and is merged over this at runtime (see sleeper.js -> loadOwnerMap). Seeded
// from the pre-draft members whose handle or team name unambiguously IDs them.
export const SLEEPER_OWNER_MAP_SEED = {
  "1133897487670218752": "Jacob Johnson",   // haroldbeany / "Heater Bean"
  "1396935400253042688": "Alex Burtin",     // ABurtin94 / "St. Louis Rams"
  "474968788396142592":  "Grant Earwood",   // gearwood
  "1134585015154847744": "Greg MacDonald",  // GMacDonald9
  "1258488862418685952": "Ross Wicklund",   // rwicklund
  "1388750588866498560": "Michael Coghlin", // PistonCog
  "1397284578502127616": "Ryan Stagg",      // Stagg64
  "1397293686940811264": "Jay Turnipseed",  // jtseed / "Grab tha Beaver"
  "1397309193886650376": "Alex Hines",      // arhines
  "871962072496472064":  "TJ Clark",        // "Phreedom Fighters" (exact team-name match)
  // Added 2026-08-23 as more managers joined the Sleeper leagues. Each of these
  // is a confident ID (handle, team name, or both unambiguously name the person);
  // the auto-matcher below would catch some of them on its own, but pinning the
  // owner_id here makes the link exact and immune to later team-name changes.
  "454014368707768320":  "Mason Biberstein", // MasonBiberstein / team "Mason Biberstein"
  "1133194405407543296": "Michael Albright",  // mikealbright1 / team "Michael Albright"
  "1397317953774428160": "Mike McGrath",      // MikeMcGrath23
  "1397347678555267072": "Jordan Cook",       // cookcooked / team "Jordan Cook"
  "1397360024371625985": "Nick Janusz",       // NicholasJanusz
  "997705038975823872":  "Nash O'Fallon",     // TheBigNashtys / team "NashOFallon"
  "1397366109161680896": "Donald Smith",      // d562s341 / team "DSmith"
  "740331958546157568":  "Jeremy Latronica", // jlfantasy (confirmed by Jacob)
  "1397332410026201089": "Johnny Saliba",     // ChiTony3 (confirmed by Jacob)
  // Added as more managers joined / re-teamed pre-draft:
  "1133900547272364032": "Chris Bernosky",    // cbernosky / "Bernies Bitches" (confirmed by Jacob)
  "1340391905896185856": "Gavin Rudoll",      // QuantumCock / team "Gavin Rudoll"
  "611627220070412288":  "Zach Shepherd",     // zachshep / team "Zach Shepherd"
  "1397636022359068672": "Michael Riedl",     // DirtyMikesSoupKitchn (confirmed by Jacob)
};

// Per-roster owner overrides, keyed by "leagueId:rosterId" (roster_id is only
// unique WITHIN a league, so the league id is part of the key). This exists for
// the case the owner_id map can't express: one Sleeper account holding two
// different teams. Alex Burtin's account (1396935400253042688) is the primary
// on the NFC "TeamEarwood" roster, but that team is really Grant Earwood's
// (Alex co-manages; Grant's own gearwood account holds no roster). Without this,
// Alex would resolve onto both his own AFC team AND the NFC one, showing up
// twice. The override wins over the owner_id map so the NFC team shows as Grant
// Earwood and Alex only appears on his AFC team. Takes precedence over both the
// seeded map and auto-matching.
export const SLEEPER_ROSTER_OWNER_OVERRIDE = {
  "1397279846953959424:1": "Grant Earwood", // NFC "TeamEarwood" -> Grant, not Alex Burtin
  // The last NFC spot (roster 12) is unclaimed on Sleeper - nobody has joined it
  // yet - but it belongs to Matt Denning, so label it as his until he claims the
  // roster (at which point this override keeps naming him correctly regardless).
  "1397279846953959424:12": "Matt Denning",
};

// Rivalry Week (Rule Book Article 8). Week 13, the last week of the regular
// season, is always rivalry week, and each member keeps the same rival for the
// life of the league (8.2). A new member who replaces someone inherits that
// person's rival (16.2): swap the name in place, never re-pair.
//
// The list comes from the Game Log: the week-13 pairings are identical in every
// season from 2021 to 2024 (2019-20 used week 13 for playoffs). One seat changed
// hands: Jeremy Latronica's rival was Dustin Hejdak (2021), then Chance Lucas
// (2022-23), then Zach Shepherd (2024-). `node scripts/validate-rivalries.mjs`
// checks this list against that history and against the current roster.
//
// Rivals can be in different conferences, and so in different Sleeper leagues.
// Sleeper can't schedule a game across two leagues, so in Sleeper each of those
// teams plays a placeholder opponent in week 13. The site ignores that game:
// sleeper.js scores the rivalry from each team's own week-13 points and swaps
// the result into the standings (see applyRivalryResults).
export const RIVALRY_WEEK = 13;
export const RIVALRIES = [
  ["Alex Burtin", "Grant Earwood"],
  ["Mason Biberstein", "Chris Bernosky"],
  ["Alex Hines", "Matt Denning"],
  ["Donald Smith", "Jay Turnipseed"],
  ["Gavin Rudoll", "Michael Riedl"],
  ["Greg MacDonald", "Michael Coghlin"],
  ["Jacob Johnson", "TJ Clark"],
  ["Jeremy Latronica", "Zach Shepherd"],
  ["Johnny Saliba", "Nash O'Fallon"],
  ["Jordan Cook", "Mike McGrath"],
  ["Michael Albright", "Nick Janusz"],
  ["Ross Wicklund", "Ryan Stagg"],
];

export function rivalOf(owner) {
  for (const [a, b] of RIVALRIES) {
    if (a === owner) return b;
    if (b === owner) return a;
  }
  return null;
}

// Survivor League runs on a computed schedule instead of anything the
// commissioner has to set up in the app - Week 1's Sunday is the only thing
// that needs touching, once a year, right here in the code.
export const SURVIVOR_SEASON_START_SUNDAY = "2026-09-13"; // 2026 NFL Week 1 Sunday
export const SURVIVOR_TOTAL_WEEKS = 18; // full NFL regular season

// Draft date/time (America/Chicago), for the Home tab countdown. Update
// once a year alongside the Survivor season start above.
export const DRAFT_DATE = "2026-09-09";
export const DRAFT_HOUR = 20; // 8:00 PM Central
export const DRAFT_MINUTE = 0;

// Past champions for the Home tab. 2019-2022 come from the league's Game Log;
// 2023 (Chance Lucas def. Michael Riedl), 2024 (Mason Biberstein def. Greg
// MacDonald) and 2025 (Mike McGrath def. Jay Turnipseed) were recovered from
// the spreadsheet's playoff "Final Standings" bracket tabs, with champion-game
// scores from the week-17 Game Log (see recordBookDefaults.js header).
export const PAST_CHAMPIONS = [
  { year: 2025, teamA: "Mike McGrath", scoreA: "120.3", teamB: "Jay Turnipseed", scoreB: "78.7" },
  { year: 2024, teamA: "Mason Biberstein", scoreA: "169.9", teamB: "Greg MacDonald", scoreB: "126.1" },
  { year: 2023, teamA: "Chance Lucas", scoreA: "132.6", teamB: "Michael Riedl", scoreB: "101.2" },
  { year: 2022, teamA: "Mason Biberstein", scoreA: "114.8", teamB: "Mike McGrath", scoreB: "103.1" },
  { year: 2021, teamA: "Alex Burtin", scoreA: "169.8", teamB: "Johnny Saliba", scoreB: "123.3" },
  { year: 2020, teamA: "Michael Coghlin", scoreA: "149.7", teamB: "Michael Albright", scoreB: "121.4" },
  { year: 2019, teamA: "Ross Wicklund", scoreA: "143.0", teamB: "Jacob Johnson", scoreB: "130.0" },
];

// Survivor League winners by year, shown as bubbles above the pick form on
// the Survivor League tab. Pulled directly from each year's "Survivor Pool"
// tab in the old spreadsheet (Aug 2026) - most years end in an explicit
// standings block ("First Place = 7 Points", etc.) or an inline "(1st)" /
// "(2nd)" / "(3rd)" marker next to the winning pick, which is what's
// reflected in `standings` below. 2023 is the exception: that year's sheet
// has the same standings template as the others, but it was never filled
// in (every place is blank), so there's no way to recover a winner from it -
// left as TBD until you can confirm who won. The league didn't run a
// Survivor pool at all in 2024 or 2025 (commissioner-confirmed).
export const SURVIVOR_HISTORY = [
  { year: 2025, winner: "Not run" },
  { year: 2024, winner: "Not run" },
  { year: 2023, winner: "TBD (not recorded)" },
  {
    year: 2022,
    winner: "Johnny Saliba",
    standings: [
      { place: 2, name: "Jeremy Latronica" },
      { place: 3, name: "Nick Janusz" },
      { place: 4, name: "Donald Smith" },
      { place: 5, name: "TJ Clark" },
    ],
  },
  {
    year: 2021,
    winner: "Donald Smith",
    standings: [
      { place: 2, name: "Jay Turnipseed" },
      { place: 3, name: "Matt Denning" },
    ],
  },
  {
    year: 2020,
    winner: "Donald Smith",
    standings: [
      { place: 3, name: "Nick Janusz & Matt Denning (tied)" },
      { place: 5, name: "Johnny Saliba & Mike McGrath (tied)" },
    ],
  },
  {
    year: 2019,
    winner: "Jeremy Latronica",
    standings: [
      { place: 2, name: "Donald Smith" },
      { place: 3, name: "Mason Biberstein" },
      { place: 4, name: "Greg MacDonald" },
    ],
  },
];

// The 32 real NFL teams, for the Survivor League pick dropdown. Survivor no
// longer has anything to do with ESPN/fantasy teams - members pick a real
// NFL team they think will win that week.
export const NFL_TEAMS = [
  { id: "ari", name: "Arizona Cardinals" },
  { id: "atl", name: "Atlanta Falcons" },
  { id: "bal", name: "Baltimore Ravens" },
  { id: "buf", name: "Buffalo Bills" },
  { id: "car", name: "Carolina Panthers" },
  { id: "chi", name: "Chicago Bears" },
  { id: "cin", name: "Cincinnati Bengals" },
  { id: "cle", name: "Cleveland Browns" },
  { id: "dal", name: "Dallas Cowboys" },
  { id: "den", name: "Denver Broncos" },
  { id: "det", name: "Detroit Lions" },
  { id: "gb", name: "Green Bay Packers" },
  { id: "hou", name: "Houston Texans" },
  { id: "ind", name: "Indianapolis Colts" },
  { id: "jax", name: "Jacksonville Jaguars" },
  { id: "kc", name: "Kansas City Chiefs" },
  { id: "lac", name: "Los Angeles Chargers" },
  { id: "lar", name: "Los Angeles Rams" },
  { id: "lv", name: "Las Vegas Raiders" },
  { id: "mia", name: "Miami Dolphins" },
  { id: "min", name: "Minnesota Vikings" },
  { id: "ne", name: "New England Patriots" },
  { id: "no", name: "New Orleans Saints" },
  { id: "nyg", name: "New York Giants" },
  { id: "nyj", name: "New York Jets" },
  { id: "phi", name: "Philadelphia Eagles" },
  { id: "pit", name: "Pittsburgh Steelers" },
  { id: "sea", name: "Seattle Seahawks" },
  { id: "sf", name: "San Francisco 49ers" },
  { id: "tb", name: "Tampa Bay Buccaneers" },
  { id: "ten", name: "Tennessee Titans" },
  { id: "was", name: "Washington Commanders" },
];

// Record Book categories. Each lives in Firestore at recordbook/{key} as
// { rows: [...] } with the columns below; the commissioner edits rows
// directly on the Record Book page (no more spreadsheet).
export const RECORD_BOOK_CATEGORIES = [
  {
    key: "weeklyAverages",
    title: "Weekly Averages",
    sub: "Per-week scoring averages",
    columns: [
      { key: "owner", label: "Owner" },
      { key: "avgFor", label: "Avg Points For" },
      { key: "avgAgainst", label: "Avg Points Against" },
    ],
  },
  {
    key: "allTimeStats",
    title: "All-Time Stats",
    sub: "Career totals across every season",
    columns: [
      { key: "owner", label: "Owner" },
      { key: "wins", label: "Wins" },
      { key: "losses", label: "Losses" },
      { key: "ties", label: "Ties" },
      { key: "pointsFor", label: "Points For" },
      { key: "pointsAgainst", label: "Points Against" },
      { key: "championships", label: "Championships" },
    ],
  },
  {
    key: "endOfYearStandings",
    title: "End of Year Standings",
    sub: "Final standings by season",
    columns: [
      { key: "year", label: "Year" },
      { key: "champion", label: "Champion" },
      { key: "runnerUp", label: "2nd Place" },
      { key: "third", label: "3rd Place" },
      { key: "last", label: "Last Place" },
    ],
  },
  {
    key: "teamInquiry",
    title: "Team Inquiry",
    sub: "Look up any team's season-by-season history",
    searchable: "owner",
    columns: [
      { key: "year", label: "Year" },
      { key: "owner", label: "Owner" },
      { key: "team", label: "Team Name" },
      { key: "record", label: "Record" },
      { key: "pointsFor", label: "Points For" },
      { key: "pointsAgainst", label: "Points Against" },
      { key: "finish", label: "Finish" },
    ],
  },
  {
    key: "headToHeadInquiry",
    title: "Head to Head Inquiry",
    sub: "Any two owners, matchup history",
    h2h: true,
    columns: [
      { key: "ownerA", label: "Owner A" },
      { key: "ownerB", label: "Owner B" },
      { key: "aWins", label: "A Wins" },
      { key: "bWins", label: "B Wins" },
      { key: "ties", label: "Ties" },
    ],
  },
  {
    key: "regularSeasonRecords",
    title: "Regular Season Records",
    sub: "Top 10 all-time, per record type",
  },
  {
    key: "playoffRecordBook",
    title: "Playoff Record Book",
    sub: "Top 10 all-time, per record type",
  },
  {
    key: "h2hMatrix",
    title: "H2H Matrix",
    sub: "Every owner vs. every owner",
    h2h: true,
    columns: [
      { key: "ownerA", label: "Owner A" },
      { key: "ownerB", label: "Owner B" },
      { key: "aWins", label: "A Wins" },
      { key: "bWins", label: "B Wins" },
      { key: "ties", label: "Ties" },
    ],
  },
  {
    key: "draftSpotStats",
    title: "Draft Spot Stats",
    sub: "How each draft slot has performed",
    columns: [
      { key: "slot", label: "Draft Slot" },
      { key: "appearances", label: "Times Drafted From" },
      { key: "avgFinish", label: "Avg Finish" },
      { key: "championships", label: "Championships" },
    ],
  },
];

// Starting roster for publicConfig/teams, taken from your Database sheet's
// "2025 Divisions" tab (owner/division groupings) joined with each owner's
// real team name from ESPN. There's no live sync anymore (that needed Cloud
// Functions) - the commissioner edits this list straight from the Admin
// page, and it only needs touching once a year when the season resets.
export const DEFAULT_TEAMS = [
  // AFC Division 1
  { id: "6562114-1", name: "Jayden's Juggernauts", owner: "Mason Biberstein", conference: "AFC", division: "AFC Division 1" },
  { id: "6562114-10", name: "AARP All-Stars", owner: "Michael Albright", conference: "AFC", division: "AFC Division 1" },
  { id: "6562114-9", name: "St. Louis Rams", owner: "Alex Burtin", conference: "AFC", division: "AFC Division 1" },
  { id: "6562114-7", name: "Jeremy's Supreme Team", owner: "Jeremy Latronica", conference: "AFC", division: "AFC Division 1" },
  { id: "6562114-13", name: "Pack Yo' Bags", owner: "Nick Janusz", conference: "AFC", division: "AFC Division 1" },
  { id: "6562114-12", name: "Motor City Kitties", owner: "Zach Shepherd", conference: "AFC", division: "AFC Division 1" },
  // AFC Division 2
  { id: "6562114-3", name: "The Big Nashtys", owner: "Nash O'Fallon", conference: "AFC", division: "AFC Division 2" },
  { id: "6562114-2", name: "The Billable Bowers", owner: "Michael Riedl", conference: "AFC", division: "AFC Division 2" },
  { id: "6562114-5", name: "Heater Bean", owner: "Jacob Johnson", conference: "AFC", division: "AFC Division 2" },
  { id: "6562114-11", name: "Chucky McGarth", owner: "Mike McGrath", conference: "AFC", division: "AFC Division 2" },
  { id: "6562114-8", name: "Less is Moore", owner: "Johnny Saliba", conference: "AFC", division: "AFC Division 2" },
  { id: "6562114-6", name: "The Phreedom Fighters", owner: "TJ Clark", conference: "AFC", division: "AFC Division 2" },
  // NFC Division 3
  { id: "98160704-4", name: "All Mahomes Are In The Hamptons", owner: "Greg MacDonald", conference: "NFC", division: "NFC Division 3" },
  { id: "98160704-6", name: "Just hit the 2nd Bowers", owner: "Ryan Stagg", conference: "NFC", division: "NFC Division 3" },
  { id: "98160704-9", name: "Chris's Cool Team", owner: "Chris Bernosky", conference: "NFC", division: "NFC Division 3" },
  { id: "98160704-11", name: "EVIL J0RDAN", owner: "Jordan Cook", conference: "NFC", division: "NFC Division 3" },
  { id: "98160704-7", name: "ShowMe Your TDs", owner: "Alex Hines", conference: "NFC", division: "NFC Division 3" },
  { id: "98160704-5", name: "In Mahomes We Trust", owner: "Matt Denning", conference: "NFC", division: "NFC Division 3" },
  // NFC Division 4
  { id: "98160704-1", name: "Grab tha Beaver", owner: "Jay Turnipseed", conference: "NFC", division: "NFC Division 4" },
  { id: "98160704-8", name: "The Pharmer Don", owner: "Donald Smith", conference: "NFC", division: "NFC Division 4" },
  { id: "98160704-10", name: "Rudoll The Red Zone Reindeer", owner: "Gavin Rudoll", conference: "NFC", division: "NFC Division 4" },
  { id: "98160704-12", name: "My Ball Zach Ertz", owner: "Michael Coghlin", conference: "NFC", division: "NFC Division 4" },
  { id: "98160704-3", name: "Hot Goffee", owner: "Grant Earwood", conference: "NFC", division: "NFC Division 4" },
  { id: "98160704-2", name: "Big Wick Swingin", owner: "Ross Wicklund", conference: "NFC", division: "NFC Division 4" },
];
