// Matchup - a single playoff bracket game, like the matchup screen in a
// fantasy app: both lineups slot by slot, each player's points and stat line,
// who's still to play, and the bench. Refreshes every minute while live.
// Route: #matchup/<winners|losers>/<G1..G20>

import { getPlayoffMatchup } from "../matchupData.js";

const CT = "America/Chicago";

function routeParts() {
  const [, bracketId = "", gameId = ""] = (location.hash || "").replace("#", "").split("/");
  return { bracketId, gameId: gameId.toUpperCase() };
}

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function kickoffLabel(d) {
  const day = d.toLocaleDateString("en-US", { weekday: "short", timeZone: CT });
  const time = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: CT });
  return `${day} ${time}`;
}

// "2026-12-14" (a calendar date) -> "Mon"
function dayLabel(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
}

const ordinalQ = (p) => (p > 4 ? "OT" : `Q${p}`);

// "Final · BUF 40-37" / "Q3 5:21 · @ PIT" / "Mon 7:15 PM CT · @ PIT" / "Bye"
function gameLabel(p) {
  if (p.state === "none") return "Free agent";
  if (p.state === "unknown") return "";
  if (p.state === "bye") return "Bye";
  const g = p.game;
  const vs = `${g.home ? "vs" : "@"} ${g.opp}`;
  if (p.state === "pre") {
    const when = g.kickoff ? kickoffLabel(g.kickoff) : g.date ? dayLabel(g.date) : "";
    return [when, vs].filter(Boolean).join(" · ");
  }
  if (g.score == null) return `${p.state === "post" ? "Final" : "Playing"} ${vs}`; // schedule fallback: no score
  const sc = `${g.score}-${g.oppScore}`;
  if (p.state === "post") return `Final ${g.score > g.oppScore ? "W" : g.score < g.oppScore ? "L" : "T"} ${sc} ${vs}`;
  const clock = /half/i.test(g.detail) ? "Half" : g.period ? `${ordinalQ(g.period)} ${g.clock}` : g.detail;
  return `${clock} · ${sc} ${vs}`;
}

const INJ = { Questionable: "Q", Doubtful: "D", Out: "O", IR: "IR", PUP: "PUP", Sus: "SUS" };

function playerCell(p, side) {
  if (!p) return `<div class="mu-player mu-${side} mu-blank"></div>`;
  if (p.empty) return `<div class="mu-player mu-${side} mu-empty"><span class="mu-name">Empty</span></div>`;
  const full = `${p.first} ${p.last}`.trim();
  const short = p.pos === "DEF" ? p.last || p.id : `${p.first ? p.first[0] + ". " : ""}${p.last}`;
  const inj = p.injury && INJ[p.injury] && p.state === "pre" ? ` <span class="mu-inj">${INJ[p.injury]}</span>` : "";
  return `
    <div class="mu-player mu-${side} mu-${p.state}">
      <div class="mu-name" title="${esc(full)}">${p.state === "in" ? `<span class="mu-dot" aria-hidden="true"></span>` : ""}<span class="mu-full">${esc(full)}</span><span class="mu-short">${esc(short)}</span>${inj}</div>
      <div class="mu-meta">${[`${esc(p.pos)}${p.team ? ` ${esc(p.team)}` : ""}`, esc(gameLabel(p))].filter(Boolean).join(" · ")}</div>
      ${p.line ? `<div class="mu-line">${esc(p.line)}</div>` : ""}
    </div>`;
}

// Sleeper's projection for the player, under the points.
const projLine = (p) => (p.proj == null || p.state === "bye" || p.state === "none" ? "" : `<span class="mu-proj">proj ${p.proj.toFixed(1)}</span>`);

function ptsCell(p, other, side) {
  if (!p || p.empty) return `<div class="mu-pts mu-${side}"></div>`;
  if (p.state === "pre") return `<div class="mu-pts mu-${side} mu-pts-pending">&ndash;${projLine(p)}</div>`;
  if (p.state === "bye" || p.state === "none") return `<div class="mu-pts mu-${side} mu-pts-pending">0.00</div>`;
  const better = other && !other.empty && p.pts > other.pts;
  return `<div class="mu-pts mu-${side}${better ? " mu-better" : ""}">${p.pts.toFixed(2)}${projLine(p)}</div>`;
}

function rowHtml(a, b, slot) {
  return `
    <div class="mu-row">
      ${playerCell(a, "a")}
      ${ptsCell(a, b, "a")}
      <div class="mu-slot">${esc(slot === "SUPER_FLEX" ? "SF" : slot === "FLEX" ? "FLX" : slot)}</div>
      ${ptsCell(b, a, "b")}
      ${playerCell(b, "b")}
    </div>`;
}

function countsHtml(c) {
  const bits = [];
  if (c.playing) bits.push(`<strong>${c.playing}</strong> playing`);
  if (c.toPlay) bits.push(`<strong>${c.toPlay}</strong> yet to play`);
  if (!bits.length) bits.push(c.unknown ? "Game times unavailable" : "All done");
  return bits.join(" · ");
}

function sideHead(s, side, won, status) {
  const t = s.team;
  const avatar = t?.avatarUrl
    ? `<img class="mu-avatar" src="${esc(t.avatarUrl)}" alt="" loading="lazy" />`
    : `<span class="mu-avatar mu-avatar-blank" aria-hidden="true">${esc((s.owner || "?")[0])}</span>`;
  return `
    <div class="mu-side mu-side-${side}${won ? " mu-won" : ""}">
      ${avatar}
      <div class="mu-owner">${esc(s.owner)}</div>
      ${t && t.teamName && t.teamName !== s.owner ? `<div class="mu-sub">${esc(t.teamName)}</div>` : ""}
      <div class="mu-sub">${[t?.conference, s.record].filter(Boolean).map(esc).join(" · ")}</div>
      <div class="mu-total">${s.total == null ? "&ndash;" : s.total.toFixed(2)}</div>
      ${status !== "final" && s.projTotal != null ? `<div class="mu-proj-total">Proj ${s.projTotal.toFixed(1)}</div>` : ""}
      ${status === "final" ? "" : `<div class="mu-counts">${s.counts ? countsHtml(s.counts) : ""}</div>`}
      ${won ? `<div class="mu-won-tag">Winner</div>` : ""}
    </div>`;
}

function statusPill(m) {
  if (m.status === "live") return `<span class="bracket-live">Live</span>`;
  if (m.status === "final") return `<span class="mu-pill mu-pill-final">Final</span>`;
  return `<span class="mu-pill">Upcoming</span>`;
}

// Garnet = left team's share, gold = right team's. Until the game is final
// the split follows the projected totals (the same "Proj" numbers shown
// under each score); once final it's the actual score.
function barHtml(a, b, status) {
  const useProj = status !== "final" && a.projTotal != null && b.projTotal != null;
  const ta = Math.max(0, (useProj ? a.projTotal : a.total) || 0);
  const tb = Math.max(0, (useProj ? b.projTotal : b.total) || 0);
  if (!ta && !tb) return "";
  const pa = Math.round((ta / (ta + tb)) * 1000) / 10;
  return `<div class="mu-bar" aria-hidden="true"><span style="width:${pa}%"></span></div>
    <div class="mu-bar-label">${useProj ? `Projected: ${ta.toFixed(1)} &ndash; ${tb.toFixed(1)}` : `Final: ${ta.toFixed(2)} &ndash; ${tb.toFixed(2)}`}</div>`;
}

function bodyHtml(m, benchOpen) {
  const { a, b } = m;
  const rows = Math.max(a.starters.length, b.starters.length);
  let lineup = "";
  for (let i = 0; i < rows; i++) {
    lineup += rowHtml(a.starters[i], b.starters[i], (a.starters[i] || b.starters[i]).slot);
  }
  const benchRows = Math.max(a.bench.length, b.bench.length);
  let bench = "";
  for (let i = 0; i < benchRows; i++) bench += rowHtml(a.bench[i], b.bench[i], "BN");

  return `
    <section class="mu-head panel">
      <div class="mu-kicker">${esc(m.bracketName)} &middot; ${esc(m.title)} &middot; Week ${m.week} ${statusPill(m)}</div>
      <div class="mu-score">
        ${sideHead(a, "a", m.winner === "A", m.status)}
        <div class="mu-vs">vs</div>
        ${sideHead(b, "b", m.winner === "B", m.status)}
      </div>
      ${barHtml(a, b, m.status)}
      ${m.tiebreakBy ? `<p class="mu-note">Tied score; decided on ${esc(m.tiebreakBy)} (Sec. 10.1).</p>` : ""}
    </section>

    <section class="mu-lineup panel" aria-label="Starting lineups">
      <div class="mu-row mu-row-head">
        <div class="mu-player mu-a">${esc(a.owner)}</div><div class="mu-pts mu-a">Pts</div>
        <div class="mu-slot"></div>
        <div class="mu-pts mu-b">Pts</div><div class="mu-player mu-b">${esc(b.owner)}</div>
      </div>
      ${lineup || `<p class="mu-note">Lineups aren't available from Sleeper yet.</p>`}
      ${
        m.status !== "final" && a.projTotal != null
          ? `<p class="mu-note mu-proj-note">Projections are Sleeper's, scored with league rules. Projected total = points already scored, plus the projection for players yet to play and for the time left in games underway.</p>`
          : ""
      }
    </section>

    ${
      benchRows
        ? `<details class="mu-bench panel" id="mu-bench"${benchOpen ? " open" : ""}>
            <summary>Bench <span class="mu-bench-totals">${a.benchTotal.toFixed(2)} &ndash; ${b.benchTotal.toFixed(2)}</span></summary>
            ${bench}
          </details>`
        : ""
    }
  `;
}

export async function renderMatchup() {
  const { bracketId } = routeParts();
  return `
    <a class="mu-back sleeper-link" href="#playoffs/${esc(bracketId || "winners")}">&larr; Playoff Brackets</a>
    <div id="mu-body"><div class="loading">Loading matchup...</div></div>
    <p class="mu-updated" id="mu-updated" role="status" aria-atomic="true"></p>
  `;
}

let refreshTimer = null;

export async function afterRenderMatchup() {
  clearTimeout(refreshTimer);
  const { bracketId, gameId } = routeParts();
  const body = document.getElementById("mu-body");
  const updated = document.getElementById("mu-updated");
  const route = location.hash;

  async function load() {
    let m;
    try {
      m = await getPlayoffMatchup(bracketId, gameId);
    } catch (err) {
      console.error(err);
      m = { error: "Couldn't reach Sleeper just now. Try again in a minute." };
    }
    if (!document.body.contains(body) || location.hash !== route) return; // navigated away
    if (m.error) {
      body.innerHTML = `<div class="panel"><p>${esc(m.error)}</p></div>`;
      return;
    }
    if (m.pending) {
      body.innerHTML = `<div class="panel"><p>${esc(m.bracketName)} &middot; ${esc(m.title)} &middot; Week ${m.week}</p><p class="page-lede">Both teams in this game aren't set yet. It fills in once the earlier round is final.</p></div>`;
      return;
    }
    const benchOpen = document.getElementById("mu-bench")?.open || false;
    body.innerHTML = bodyHtml(m, benchOpen);
    const time = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: CT });
    updated.textContent =
      m.status === "live"
        ? `Live from Sleeper, updated ${time} CT. Refreshes every minute.`
        : m.status === "final"
        ? "Final. Points from Sleeper with the league's scoring."
        : "Lineups as currently set in Sleeper. Scores go live at kickoff.";
    if (m.status === "live") refreshTimer = setTimeout(load, 60 * 1000);
  }

  await load();
}
