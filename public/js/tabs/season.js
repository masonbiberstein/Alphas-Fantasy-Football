// Current Season - live standings straight from Sleeper. Replaces the old
// ESPN-links + manual-division view. Each of the four app divisions is a card
// with a live standings table (rank, owner, record, points for). Everything
// degrades cleanly before the draft: unclaimed rosters show as "Open roster"
// and records are 0-0.

import { getAllTeams, getNflState, getRivalryGames, getLeagues } from "../sleeper.js";
import { getStandings } from "../regularSeason.js";
import { RIVALRY_WEEK } from "../data.js";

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

// Rivalry Week card: all 12 permanent pairings, always shown so everyone knows
// who they draw in Week 13. Scores appear once Week 13 kicks off.
function rivalryHtml(games, live) {
  const rows = games
    .map((g) => {
      const has = live && g.scoreA !== null && g.scoreB !== null;
      const aWins = has && g.scoreA > g.scoreB;
      const bWins = has && g.scoreB > g.scoreA;
      const side = (name, conf, score, win) => `
        <td class="score-cell ${win ? "score-win" : has ? "score-loss" : ""}">
          <span class="score-owner">${name}${g.crossLeague && conf ? ` <span class="conf-tag">${conf}</span>` : ""}</span>
          <span class="score-value">${has ? score.toFixed(1) : ""}</span>
        </td>`;
      return `<tr>${side(g.ownerA, g.conferenceA, g.scoreA, aWins)}${side(g.ownerB, g.conferenceB, g.scoreB, bWins)}</tr>`;
    })
    .join("");
  const cross = games.filter((g) => g.crossLeague).length;
  return `
    <h3 class="scores-heading">Rivalry Week &middot; Week ${RIVALRY_WEEK} <span class="rivalry-pill">Counts as a division game</span></h3>
    <p class="rivalry-note">Rivals are permanent (Art. 8).${
      cross
        ? ` ${cross} of these are cross-conference, which Sleeper can't schedule, so those teams show a placeholder opponent in Sleeper. This site scores every rivalry from each team's own Week ${RIVALRY_WEEK} points and uses that result in the standings above.`
        : ""
    }</p>
    <table class="scores-table">
      <thead><tr><th>Rival</th><th>Rival</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
}

export async function renderSeason() {
  let groups = [];
  let state = null;
  let rivalries = {};
  let errored = false;
  try {
    let teams;
    // Standings order follows the Art. 10.2 tiebreakers, same as the seeds.
    [teams, state, groups] = await Promise.all([getAllTeams(), getNflState(), getStandings()]);
    const week = Number(state?.display_week || state?.week || 0);
    const live = state?.season_type === "post" || (state?.season_type === "regular" && week >= RIVALRY_WEEK);
    rivalries = { games: await getRivalryGames({ teams, withScores: live }), live };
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
  // Current season's leagues (follows Sleeper renewals), not the hard-coded ids.
  const leagues = await getLeagues().catch(() => []);
  const leagueLinks = leagues.map(
    (l) => `<a class="sleeper-link" href="${l.url}" target="_blank" rel="noopener">${l.name} on Sleeper &rarr;</a>`
  ).join("");

  return `
    <div class="page-head">
      <h1>Current Season</h1>
      ${statusPill(state)}
    </div>
    <p class="page-lede">Live standings for all four divisions, synced from Sleeper.</p>
    <div class="season-grid standings-grid">${cards}</div>
    ${rivalries.games ? rivalryHtml(rivalries.games, rivalries.live) : ""}
    <div class="sleeper-links">${leagueLinks}</div>
  `;
}
