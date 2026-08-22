import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { db } from "../firebase-init.js";
import { ESPN_LEAGUES, DEFAULT_TEAMS } from "../data.js";

export async function renderSeason() {
  const snap = await getDoc(doc(db, "publicConfig", "teams"));
  const teams = (snap.exists() && snap.data().teams && snap.data().teams.length) ? snap.data().teams : DEFAULT_TEAMS;

  const divisionsFor = (conf) =>
    [...new Set(teams.filter((t) => t.conference === conf).map((t) => t.division))].sort();

  // AFC's two divisions first (left side), then NFC's two divisions (right side).
  const orderedDivisions = [...divisionsFor("AFC"), ...divisionsFor("NFC")];

  const boxesHtml = orderedDivisions
    .map((div) => {
      const conf = teams.find((t) => t.division === div)?.conference || "AFC";
      const items = teams
        .filter((t) => t.division === div)
        .map((t) => `<li>${t.owner}</li>`)
        .join("");
      return `
        <div class="division-box conf-${conf.toLowerCase()}">
          <h3>${div}</h3>
          <ul>${items}</ul>
        </div>
      `;
    })
    .join("");

  return `
    <h1>Current Season</h1>
    <p class="page-lede">Conferences &amp; divisions for the current season.</p>
    <div class="conf-labels">
      <div class="conf-label-group">
        <span class="conf-label">AFC</span>
        <a class="espn-link" href="${ESPN_LEAGUES.AFC.url}" target="_blank" rel="noopener">View on ESPN &rarr;</a>
      </div>
      <div class="conf-label-group">
        <span class="conf-label">NFC</span>
        <a class="espn-link" href="${ESPN_LEAGUES.NFC.url}" target="_blank" rel="noopener">View on ESPN &rarr;</a>
      </div>
    </div>
    <div class="season-grid">${boxesHtml}</div>
  `;
}
