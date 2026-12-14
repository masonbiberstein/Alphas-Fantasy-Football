// Home - the league landing page. Draft countdown, a live standings snapshot
// and this week's scoreboard (both from Sleeper), and the Past Champions wall.
// Standings and scores used to be typed in by the commissioner; they're now
// pulled live, so this page needs no weekly upkeep during the season.

import { DRAFT_DATE, DRAFT_HOUR, DRAFT_MINUTE, PAST_CHAMPIONS, RIVALRY_WEEK } from "../data.js";
import { chicagoTimeToUTC } from "../timezone.js";
import { getWeekScores, getNflState } from "../sleeper.js";
// Standings come from the full regular-season engine so their order uses the
// same Art. 10.2 tiebreakers as the playoff seeds.
import { getStandings, getSeasonInfo } from "../regularSeason.js";
import { getPlayoffWeekGames } from "../autoBracket.js";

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
  const label =
    daysRemaining > 1
      ? "Days Until the Draft"
      : daysRemaining === 1
      ? "Day Until the Draft"
      : daysRemaining === 0
      ? "Draft Day"
      : "Draft Has Passed";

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

function recordStr(t) {
  return t.ties ? `${t.wins}-${t.losses}-${t.ties}` : `${t.wins}-${t.losses}`;
}

// Compact standings snapshot: one mini-card per division, owner + record only.
function standingsSnapshotHtml(groups) {
  const boxes = groups
    .map((g) => {
      const rows = g.teams
        .map(
          (t) => `
          <li class="${t.ownerId ? "" : "standings-open"}">
            <span class="standings-name">${t.ownerLabel}</span>
            <span class="standings-record">${recordStr(t)}</span>
          </li>`
        )
        .join("");
      return `
        <div class="division-box conf-${g.conference.toLowerCase()}">
          <h3>${g.division}</h3>
          <ul class="standings-list">${rows}</ul>
        </div>`;
    })
    .join("");
  return `<div class="season-grid">${boxes}</div>`;
}

function scoreboardHtml(games, week) {
  if (!games || !games.length) {
    return `<p class="page-lede" style="margin-top:10px;">No games this week yet &mdash; the scoreboard fills in live once the season kicks off.</p>`;
  }
  const rows = games
    .map((g) => {
      const has = g.scoreA !== null && g.scoreB !== null;
      // Playoff rows carry their own result (incl. a Sec. 10.1 tiebreak); a
      // live playoff game shows scores but no winner until the week is final.
      const decided = has && !g.live;
      const aWins = g.winner ? g.winner === "A" : decided && g.scoreA > g.scoreB;
      const bWins = g.winner ? g.winner === "B" : decided && g.scoreB > g.scoreA;
      // Playoff games open the live matchup page (lineups + points).
      const href = g.bracket && g.id ? `#matchup/${g.bracket}/${g.id}` : "";
      const cell = (inner) => (href ? `<a class="score-link" href="${href}">${inner}</a>` : inner);
      return `
        <tr>
          <td class="score-cell ${aWins ? "score-win" : decided ? "score-loss" : ""}">${cell(`
            <span class="score-owner">${g.ownerA}${g.crossLeague ? ` <span class="conf-tag">${g.conferenceA}</span>` : ""}</span>
            <span class="score-value">${has ? g.scoreA.toFixed(1) : ""}</span>`)}
          </td>
          <td class="score-cell ${bWins ? "score-win" : decided ? "score-loss" : ""}">${cell(`
            <span class="score-owner">${g.ownerB}${g.crossLeague ? ` <span class="conf-tag">${g.conferenceB}</span>` : ""}</span>
            <span class="score-value">${has ? g.scoreB.toFixed(1) : ""}</span>`)}
          </td>
        </tr>`;
    })
    .join("");
  return `
    <table class="scores-table">
      <thead><tr><th>Team</th><th>Team</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
}

// Playoff weeks: the Winner's and Loser's bracket games for this week, each
// with live Sleeper scores while games are on and the result once final.
function playoffScoreboardHtml(games) {
  const section = (id, title) => {
    const list = games.filter((g) => g.bracket === id);
    if (!list.length) return "";
    return `<p class="rivalry-note" style="margin-top:12px;"><strong>${title}</strong>${
      list.some((g) => g.live) ? ` &middot; <span class="bracket-live">Live</span>` : ""
    }</p>${scoreboardHtml(list)}`;
  };
  const body = section("winners", "Winner's Bracket") + section("losers", "Loser's Bracket");
  return `${body || `<p class="page-lede" style="margin-top:10px;">This week's playoff matchups appear once the previous round is final.</p>`}
    <p style="margin-top:8px;"><a class="sleeper-link" href="#playoffs">Full brackets &rarr;</a> <span class="page-lede" style="font-size:0.82rem;">Tap a game for both lineups.</span></p>`;
}

export async function renderHome() {
  let groups = [];
  let games = [];
  let week = 1;
  let playoffWeek = false;
  try {
    const state = await getNflState();
    const inSeason = state.season_type === "regular" || state.season_type === "post";
    // Sleeper's "week" counts preseason weeks too, so before kickoff it reads as
    // preseason Week 1-4 - meaningless for fantasy and confusing on the home page
    // (it was showing "Week 2 Scoreboard" in August). Until real games start,
    // point at the upcoming Week 1 instead of echoing a preseason number.
    week = inSeason ? state.display_week || state.week || 1 : 1;
    // No matchups exist before the regular season, so don't even ask.
    // Playoff weeks: Sleeper's own pairings aren't the league's brackets, so
    // show the real bracket games (with live scores) instead.
    const info = inSeason ? await getSeasonInfo() : null;
    playoffWeek = !!info && week >= info.playoffStart && week < info.playoffStart + 4;
    const [g, sc] = await Promise.all([
      getStandings(),
      !inSeason ? Promise.resolve([]) : playoffWeek ? getPlayoffWeekGames(week) : getWeekScores(week),
    ]);
    groups = g;
    games = sc;
  } catch (err) {
    console.error(err);
  }

  const championsHtml = PAST_CHAMPIONS.map(championCardHtml).join("");

  return `
    <h1>Alphas Fantasy Football</h1>
    <p class="page-lede">Everything for the league in one place &mdash; picks, standings, brackets, records, and dues.</p>

    ${draftCountdownHtml()}

    <div class="page-head">
      <h2 style="margin-bottom:0;">Current Season Standings</h2>
      <a class="sleeper-link" href="#season">Full standings &rarr;</a>
    </div>
    ${groups.length ? standingsSnapshotHtml(groups) : `<p class="page-lede">Standings will appear here once the leagues are live on Sleeper.</p>`}

    <h3 class="scores-heading">Week ${week} Scoreboard${week === RIVALRY_WEEK ? ` <span class="rivalry-pill">Rivalry Week</span>` : ""}${playoffWeek ? ` <span class="rivalry-pill">Playoffs</span>` : ""}</h3>
    ${week === RIVALRY_WEEK ? `<p class="rivalry-note">Every member plays their permanent rival. Cross-conference rivals can't meet inside Sleeper, so each side is scored on its own Week ${RIVALRY_WEEK} points and the result counts in the standings here.</p>` : ""}
    ${playoffWeek ? playoffScoreboardHtml(games) : scoreboardHtml(games, week)}

    <h2>Past Champions</h2>
    <div class="champions-grid">${championsHtml}</div>
  `;
}
