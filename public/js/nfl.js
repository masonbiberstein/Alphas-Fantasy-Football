// NFL results client — powers Survivor auto-grading.
//
// ESPN's scoreboard API is public (no key), same as Sleeper, so we can grade
// the Survivor pool from real game outcomes entirely client-side while the
// commissioner is signed in. No server, no Cloud Functions.

const ESPN = "https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard";

// ESPN abbreviations line up with our NFL_TEAMS ids (lowercased) except for
// Washington, which ESPN calls WSH.
const ESPN_TO_ID = { wsh: "was" };

function toId(competitor) {
  const ab = String(competitor?.team?.abbreviation || "").toLowerCase();
  return ESPN_TO_ID[ab] || ab;
}

// Returns Map(teamId -> { result:'win'|'loss'|'tie'|'pending', opponentId,
// completed, score, oppScore }). Teams on a bye simply aren't in the map.
export async function getNflWeekResults(year, week, seasonType = 2) {
  const url = `${ESPN}?dates=${year}&seasontype=${seasonType}&week=${week}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`ESPN scoreboard ${res.status}`);
  const data = await res.json();

  const results = new Map();
  for (const e of data.events || []) {
    const comp = e.competitions?.[0];
    const cs = comp?.competitors || [];
    if (cs.length !== 2) continue;
    const completed = !!comp.status?.type?.completed;
    const [a, b] = cs;
    const idA = toId(a);
    const idB = toId(b);
    const scoreA = Number(a.score);
    const scoreB = Number(b.score);

    let resA;
    let resB;
    if (!completed) {
      resA = resB = "pending";
    } else if (a.winner === true || scoreA > scoreB) {
      resA = "win";
      resB = "loss";
    } else if (b.winner === true || scoreB > scoreA) {
      resB = "win";
      resA = "loss";
    } else {
      resA = resB = "tie";
    }

    results.set(idA, { result: resA, opponentId: idB, completed, score: scoreA, oppScore: scoreB });
    results.set(idB, { result: resB, opponentId: idA, completed, score: scoreB, oppScore: scoreA });
  }
  return results;
}

// Every NFL game in a week, keyed by Sleeper team abbreviation (ESPN's WSH ->
// WAS), for the live matchup page: when each player's game kicks off, whether
// it's on now (quarter + clock), or final. Teams on a bye aren't in the map.
// Returns Map(team -> { state:'pre'|'in'|'post', kickoff: Date, detail, opp,
// home, score, oppScore }).
const ESPN_TO_SLEEPER = { WSH: "WAS" };
const sleeperAbbr = (c) => {
  const ab = String(c?.team?.abbreviation || "").toUpperCase();
  return ESPN_TO_SLEEPER[ab] || ab;
};

const _weekGamesCache = new Map();

async function espnWeekGames(year, week) {
  // ESPN's CDN occasionally serves a copy without its CORS header; a
  // cache-busted retry usually gets a good one.
  let data = null;
  for (let attempt = 0; attempt < 2 && !data; attempt++) {
    try {
      const bust = attempt ? `&_=${Date.now()}` : "";
      const res = await fetch(`${ESPN}?dates=${year}&seasontype=2&week=${week}${bust}`);
      if (res.ok) data = await res.json();
    } catch (_) {
      /* retry once */
    }
  }
  if (!data) throw new Error("ESPN scoreboard unavailable");
  const games = new Map();
  for (const e of data.events || []) {
    const comp = e.competitions?.[0];
    const cs = comp?.competitors || [];
    if (cs.length !== 2) continue;
    const st = comp.status || e.status || {};
    const state = st.type?.state || "pre";
    for (const [me, them] of [[cs[0], cs[1]], [cs[1], cs[0]]]) {
      games.set(sleeperAbbr(me), {
        state,
        kickoff: new Date(e.date),
        detail: st.type?.shortDetail || "",
        period: Number(st.period || 0),
        clock: st.displayClock || "",
        opp: sleeperAbbr(them),
        home: me.homeAway === "home",
        score: Number(me.score || 0),
        oppScore: Number(them.score || 0),
      });
    }
  }
  return games;
}

// Fallback: Sleeper's own schedule. Status and date only (no kickoff time,
// clock, or score), which is still enough to say who's done and who isn't.
const SLEEPER_STATE = { complete: "post", in_game: "in", in_progress: "in" };
async function sleeperWeekGames(year, week) {
  const res = await fetch(`https://api.sleeper.app/schedule/nfl/regular/${year}`);
  if (!res.ok) throw new Error(`Sleeper schedule ${res.status}`);
  const games = new Map();
  for (const g of (await res.json()) || []) {
    if (Number(g.week) !== Number(week)) continue;
    const state = SLEEPER_STATE[g.status] || "pre";
    const base = { state, kickoff: null, date: g.date || "", detail: "", period: 0, clock: "", score: null, oppScore: null };
    games.set(g.home, { ...base, opp: g.away, home: true });
    games.set(g.away, { ...base, opp: g.home, home: false });
  }
  return games;
}

export async function getNflWeekGames(year, week, { ttl = 60 * 1000 } = {}) {
  const key = `${year}:${week}`;
  const hit = _weekGamesCache.get(key);
  if (hit && Date.now() - hit.t < ttl) return hit.v;
  let games;
  try {
    games = await espnWeekGames(year, week);
  } catch (_) {
    games = await sleeperWeekGames(year, week);
  }
  _weekGamesCache.set(key, { t: Date.now(), v: games });
  return games;
}
