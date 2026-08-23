// Current Season - live standings straight from Sleeper. Replaces the old
// ESPN-links + manual-division view. Each of the four app divisions is a card
// with a live standings table (rank, owner, record, points for). Everything
// degrades cleanly before the draft: unclaimed rosters show as "Open roster"
// and records are 0-0.

import { getStandings, getNflState } from "../sleeper.js";
import { SLEEPER_LEAGUES } from "../data.js";

function recordStr(t) {
  return t.ties ? `${t.wins}-${t.losses}-${t.ties}` : `${t.wins}-${t.losses}`;
}

function statusPill(state) {
  const type = state?.season_type;
  if (type === "pre") return `<span class="live-pill pre">Preseason &middot; draft pending</span>`;
  if (type === "post") return `<span class="live-pill post">Playoffs</span>`;
  if (type === "regular") return `<span class="live-pill live">Week ${state.display_week || state.week} &middot; live</span>`;
  return `<span class="live-pill">Sleeper</span>`;
}

function teamRowHtml(t, rank) {
  const label = t.ownerLabel;
  const claimed = !!t.ownerId;
  const initials = String(label)
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const avatar = t.avatarUrl
    ? `<img class="standings-avatar" src="${t.avatarUrl}" alt="" loading="lazy" />`
    : `<span class="standings-avatar standings-avatar-fallback">${initials}</span>`;
  return `
    <tr class="${claimed ? "" : "standings-open"}">
      <td class="standings-rank">${rank}</td>
      <td class="standings-team">
        ${avatar}
        <span class="standings-name">${label}</span>
      </td>
      <td class="standings-record">${recordStr(t)}</td>
      <td class="standings-pf">${t.pointsFor ? t.pointsFor.toFixed(1) : "&ndash;"}</td>
    </tr>
  `;
}

function divisionCardHtml(group) {
  const conf = group.conference.toLowerCase();
  const rows = group.teams.map((t, i) => teamRowHtml(t, i + 1)).join("");
  return `
    <div class="division-box conf-${conf}">
      <h3>${group.division}</h3>
      <table class="standings-table">
        <thead>
          <tr><th class="standings-rank">#</th><th>Team</th><th>Rec</th><th>PF</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

export async function renderSeason() {
  let groups = [];
  let state = null;
  let errored = false;
  try {
    [groups, state] = await Promise.all([getStandings(), getNflState()]);
  } catch (err) {
    console.error(err);
    errored = true;
  }

  if (errored) {
    return `
      <h1>Current Season</h1>
      <p class="page-lede">Live standings couldn't load from Sleeper right now. Try again in a moment.</p>
    `;
  }

  const cards = groups.map(divisionCardHtml).join("");
  const leagueLinks = SLEEPER_LEAGUES.map(
    (l) => `<a class="sleeper-link" href="${l.url}" target="_blank" rel="noopener">${l.name} on Sleeper &rarr;</a>`
  ).join("");

  return `
    <div class="page-head">
      <h1>Current Season</h1>
      ${statusPill(state)}
    </div>
    <p class="page-lede">Live standings for all four divisions, synced from Sleeper.</p>
    <div class="season-grid standings-grid">${cards}</div>
    <div class="sleeper-links">${leagueLinks}</div>
  `;
}
