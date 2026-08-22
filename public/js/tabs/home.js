import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { db } from "../firebase-init.js";
import { DRAFT_DATE, DRAFT_HOUR, DRAFT_MINUTE, PAST_CHAMPIONS, DEFAULT_TEAMS } from "../data.js";
import { chicagoTimeToUTC } from "../timezone.js";

function draftCountdownHtml() {
  const draftAt = chicagoTimeToUTC(DRAFT_DATE, DRAFT_HOUR, DRAFT_MINUTE);
  const now = new Date();
  const msRemaining = draftAt.getTime() - now.getTime();
  const daysRemaining = Math.ceil(msRemaining / (24 * 60 * 60 * 1000));

  const dateStr = draftAt.toLocaleString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });

  const big = daysRemaining > 0 ? daysRemaining : daysRemaining === 0 ? "It's" : "Drafted";
  const label = daysRemaining > 1 ? "Days Until the Draft" : daysRemaining === 1 ? "Day Until the Draft" : daysRemaining === 0 ? "Draft Day" : "Draft Has Passed";

  return `
    <div class="draft-countdown">
      <div class="draft-countdown-num">${big}</div>
      <div class="draft-countdown-label">${label}</div>
      <div class="draft-countdown-date">${dateStr}</div>
    </div>
  `;
}

function championCardHtml(c) {
  return `
    <div class="champion-card">
      <div class="champion-year">${c.year}</div>
      <div class="champion-label">Final Score</div>
      <div class="champion-matchup">
        <div class="champion-side">
          <div class="champion-team">${c.teamA}</div>
          <div class="champion-score">${c.scoreA}</div>
        </div>
        <div class="champion-dash">&ndash;</div>
        <div class="champion-side muted">
          <div class="champion-team">${c.teamB}</div>
          <div class="champion-score">${c.scoreB}</div>
        </div>
      </div>
      <div class="champion-pill">${c.teamA}</div>
    </div>
  `;
}

function winCount(record) {
  const m = /^(\d+)\s*-\s*(\d+)/.exec(String(record || "").trim());
  return m ? Number(m[1]) : -1;
}

function standingsHtml(teams) {
  const divisionsFor = (conf) =>
    [...new Set(teams.filter((t) => t.conference === conf).map((t) => t.division))].sort();
  const orderedDivisions = [...divisionsFor("AFC"), ...divisionsFor("NFC")];

  const boxesHtml = orderedDivisions
    .map((div) => {
      const conf = teams.find((t) => t.division === div)?.conference || "AFC";
      const rows = teams
        .filter((t) => t.division === div)
        .sort((a, b) => winCount(b.record) - winCount(a.record))
        .map(
          (t) => `
          <li>
            <span class="standings-name">${t.owner}</span>
            <span class="standings-record">${t.record || "&mdash;"}</span>
          </li>
        `
        )
        .join("");
      return `
        <div class="division-box conf-${conf.toLowerCase()}">
          <h3>${div}</h3>
          <ul class="standings-list">${rows}</ul>
        </div>
      `;
    })
    .join("");

  return `<div class="season-grid">${boxesHtml}</div>`;
}

function scoresTableHtml(weekScores) {
  if (!weekScores || !weekScores.games || !weekScores.games.length) {
    return `<p class="page-lede" style="margin-top:14px;">No scores posted yet this week.</p>`;
  }

  const rowsHtml = weekScores.games
    .filter((g) => g.ownerA || g.ownerB)
    .map((g) => {
      const scoreA = g.scoreA === "" || g.scoreA === undefined ? null : Number(g.scoreA);
      const scoreB = g.scoreB === "" || g.scoreB === undefined ? null : Number(g.scoreB);
      const hasScores = scoreA !== null && scoreB !== null && !Number.isNaN(scoreA) && !Number.isNaN(scoreB);
      const aWins = hasScores && scoreA > scoreB;
      const bWins = hasScores && scoreB > scoreA;
      return `
        <tr>
          <td class="score-cell ${aWins ? "score-win" : hasScores ? "score-loss" : ""}">
            <span class="score-owner">${g.ownerA || "TBD"}</span>
            <span class="score-value">${g.scoreA ?? ""}</span>
          </td>
          <td class="score-cell ${bWins ? "score-win" : hasScores ? "score-loss" : ""}">
            <span class="score-owner">${g.ownerB || "TBD"}</span>
            <span class="score-value">${g.scoreB ?? ""}</span>
          </td>
        </tr>
      `;
    })
    .join("");

  return `
    <table class="scores-table">
      <thead><tr><th>Team</th><th>Team</th></tr></thead>
      <tbody>${rowsHtml}</tbody>
    </table>
  `;
}

export async function renderHome() {
  let teams = DEFAULT_TEAMS;
  let weekScores = null;
  try {
    const teamsSnap = await getDoc(doc(db, "publicConfig", "teams"));
    if (teamsSnap.exists() && teamsSnap.data().teams && teamsSnap.data().teams.length) {
      teams = teamsSnap.data().teams;
    }
    const scoresSnap = await getDoc(doc(db, "publicConfig", "weekScores"));
    if (scoresSnap.exists()) weekScores = scoresSnap.data();
  } catch (err) {
    console.error(err);
  }

  const championsHtml = PAST_CHAMPIONS.map(championCardHtml).join("");

  return `
    <h1>Alphas Fantasy Football</h1>
    <p class="page-lede">Everything for the league in one place &mdash; picks, standings, brackets, records, and dues.</p>

    ${draftCountdownHtml()}

    <h2>Current Season Record</h2>
    ${standingsHtml(teams)}
    <h3 class="scores-heading">Week ${weekScores?.week || 1} Scores</h3>
    ${scoresTableHtml(weekScores)}

    <h2>Past Champions</h2>
    <div class="champions-grid">${championsHtml}</div>
  `;
}
