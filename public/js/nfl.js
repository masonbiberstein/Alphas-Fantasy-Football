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
