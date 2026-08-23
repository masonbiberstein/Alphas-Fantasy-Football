import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { db } from "../firebase-init.js";
import { DEFAULT_TEAMS } from "../data.js";
import { DEFAULT_RECORD_BOOK, trophyEmoji, championshipsFor } from "../recordBookDefaults.js";
import { getAllTeams } from "../sleeper.js";

// Hand-curated, tongue-in-cheek honors the history tables can't know about.
// Keyed by canonical owner. Each badge shows its emoji inline next to the name
// and gets a full "Claim to Fame" row in the profile body.
const OWNER_BADGES = {
  "Jacob Johnson": [
    {
      emoji: "🍺",
      label: "Beer Mile Champion",
      blurb: "The only Alpha ever to complete a beer mile.",
    },
  ],
};

function initials(name) {
  const parts = String(name || "").trim().split(/\s+/);
  return parts
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function careerRow(owner) {
  return (DEFAULT_RECORD_BOOK.allTimeStats || []).find((r) => r.owner === owner);
}

function seasonsFor(owner) {
  return (DEFAULT_RECORD_BOOK.teamInquiry || []).filter((r) => r.owner === owner).sort((a, b) => a.year - b.year);
}

function fmtNum(n) {
  return typeof n === "number" ? n.toFixed(1) : n ?? "";
}

function seasonLogHtml(seasons, liveRow = "") {
  if (!seasons.length && !liveRow) return `<p class="page-lede" style="margin:0;">No season history recorded yet.</p>`;
  const rows = seasons
    .map(
      (s) => `
        <tr>
          <td>${s.year}</td>
          <td>${s.record || ""}</td>
          <td>${fmtNum(s.pointsFor)}</td>
          <td>${fmtNum(s.pointsAgainst)}</td>
          <td>${s.finish ? `${s.finish}${ordinalSuffix(s.finish)}` : ""}</td>
        </tr>
      `
    )
    .join("");
  return `
    <div class="pp-table-scroll">
      <table class="simple">
        <thead><tr><th>Year</th><th>Record</th><th>Points For</th><th>Points Against</th><th>Finish</th></tr></thead>
        <tbody>${liveRow}${rows}</tbody>
      </table>
    </div>
  `;
}

function ordinalSuffix(n) {
  const v = n % 100;
  if (v >= 11 && v <= 13) return "th";
  switch (n % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

function liveSeasonHtml(live) {
  if (!live) return "";
  const rec = live.ties ? `${live.wins}-${live.losses}-${live.ties}` : `${live.wins}-${live.losses}`;
  return `
    <tr class="pp-live-row">
      <td>2026 <span class="pp-live-tag">live</span></td>
      <td>${rec}</td>
      <td>${live.pointsFor ? live.pointsFor.toFixed(1) : "&ndash;"}</td>
      <td>${live.pointsAgainst ? live.pointsAgainst.toFixed(1) : "&ndash;"}</td>
      <td>&ndash;</td>
    </tr>`;
}

function profileCardHtml(team, live) {
  const owner = team.owner;
  const career = careerRow(owner);
  const seasons = seasonsFor(owner);
  const champs = championshipsFor(owner);
  const trophy = trophyEmoji(champs);
  const badges = OWNER_BADGES[owner] || [];

  const record = career ? `${career.wins}-${career.losses}${career.ties ? `-${career.ties}` : ""}` : "&mdash;";

  const badgeEmojis = badges
    .map((b) => `<span class="pp-badge-emoji" title="${b.label} — ${b.blurb}">${b.emoji}</span>`)
    .join("");

  const badgesSection = badges.length
    ? `
        <div class="pp-section">
          <div class="pp-section-title">Claim to Fame</div>
          <div class="pp-badges">
            ${badges
              .map(
                (b) => `
              <div class="pp-badge">
                <span class="pp-badge-icon">${b.emoji}</span>
                <span class="pp-badge-text">
                  <span class="pp-badge-label">${b.label}</span>
                  <span class="pp-badge-blurb">${b.blurb}</span>
                </span>
              </div>`
              )
              .join("")}
          </div>
        </div>`
    : "";

  return `
    <details class="pp-card" data-pp-owner="${owner}">
      <summary>
        <span class="pp-avatar">${initials(owner)}</span>
        <span class="pp-name-wrap">
          <span class="pp-name">${owner}${trophy ? ` <span class="pp-trophy">${trophy}</span>` : ""}${badgeEmojis}</span>
          <span class="pp-team">${team.team || ""}</span>
        </span>
        <span class="pp-record">${record}</span>
      </summary>
      <div class="pp-body">
        <div class="pp-pill">${seasons.length} Season${seasons.length === 1 ? "" : "s"} Played</div>
        ${badgesSection}

        <div class="pp-section">
          <div class="pp-section-title">Career Totals</div>
          <div class="pp-table-scroll">
            <table class="simple">
              <thead><tr><th>Record</th><th>Points For</th><th>Points Against</th><th>Championships</th></tr></thead>
              <tbody>
                <tr>
                  <td>${record}</td>
                  <td>${career ? fmtNum(career.pointsFor) : "&mdash;"}</td>
                  <td>${career ? fmtNum(career.pointsAgainst) : "&mdash;"}</td>
                  <td>${champs}${trophy ? ` ${trophy}` : ""}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="pp-section">
          <div class="pp-section-title">Season Log</div>
          ${seasonLogHtml(seasons, liveSeasonHtml(live))}
        </div>
      </div>
    </details>
  `;
}

export async function renderPlayerProfiles() {
  return `
    <h1>Player Profiles</h1>
    <p class="page-lede">Every owner in the league &mdash; career record, championships, and season-by-season history.</p>
    <div id="pp-root"><div class="loading">Loading...</div></div>
  `;
}

export async function afterRenderPlayerProfiles() {
  const root = document.getElementById("pp-root");

  // Roster of members (drives which cards exist) + live Sleeper teams (drives
  // the "2026 live" line). Live is best-effort: if Sleeper is down, profiles
  // still render from history alone.
  const teamsSnap = await getDoc(doc(db, "publicConfig", "teams")).catch(() => null);
  const teams = (teamsSnap && teamsSnap.exists() && teamsSnap.data().teams) || DEFAULT_TEAMS;

  let liveByOwner = new Map();
  try {
    const liveTeams = await getAllTeams();
    liveTeams.forEach((lt) => {
      if (lt.canonicalOwner && !liveByOwner.has(lt.canonicalOwner)) liveByOwner.set(lt.canonicalOwner, lt);
    });
  } catch (err) {
    console.error(err);
  }

  // One card per owner (an owner could technically have more than one team
  // doc across a re-draft, but the roster is always one team per owner).
  const byOwner = new Map();
  teams.forEach((t) => {
    if (!byOwner.has(t.owner)) byOwner.set(t.owner, t);
  });
  const sortedOwners = [...byOwner.values()].sort((a, b) => a.owner.localeCompare(b.owner));

  root.innerHTML = `<div class="pp-accordion">${sortedOwners
    .map((t) => profileCardHtml(t, liveByOwner.get(t.owner)))
    .join("")}</div>`;
}
