import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { db } from "../firebase-init.js";
import { resolveBracket, placeLabel, placeOffset, slotLabel, bracketEdges, BRACKET_TEMPLATE } from "../bracketEngine.js";
import { autoBracket } from "../autoBracket.js";

const TEMPLATE_BY_ID = Object.fromEntries(BRACKET_TEMPLATE.map((g) => [g.id, g]));
const EDGES = bracketEdges();

// Visual column layout for the bracket tree. This is grouped by true
// dependency depth, not by NFL week - G13/G14 (the immediate placement-path
// games) share a week with games several rounds further downstream (G19/G20),
// so laying columns out by week would make some connector lines jump
// backwards. Ordered within each column so the games that feed into each
// other end up roughly near each other (AFC games, then NFC games, then the
// 9th-12th consolation track last).
const BRACKET_COLUMNS = [
  { label: "Round 1", ids: ["G1", "G2", "G3", "G4"] },
  { label: "Round 2", ids: ["G5", "G6", "G13", "G7", "G8", "G14"] },
  { label: "Round 3", ids: ["G9", "G11", "G10", "G12", "G19", "G20"] },
  { label: "Final Round", ids: ["G15", "G16", "G17", "G18"] },
];

async function loadBracketData(id) {
  const snap = await getDoc(doc(db, "brackets", id));
  return snap.exists() ? snap.data() : { seeds: {}, games: {} };
}

export async function renderPlayoffs() {
  return `
    <h1>Playoff Brackets</h1>
    <p class="page-lede">Winner's &amp; Loser's brackets for weeks 14&ndash;17, shown live. Seeds are set automatically from the final regular-season standings, then every downstream matchup &mdash; and the final 1st&ndash;24th standings &mdash; fills in from Sleeper as each playoff week goes final. Tap any game to follow it live with both lineups.</p>
    <!-- Own class, not .tabs: the mobile layout hides .tabs (the top nav) in
         favor of the bottom bar, which also hid this switcher on phones. -->
    <div class="bracket-switch" id="bracket-tabs" role="tablist" aria-label="Choose bracket">
      <a href="#" data-bracket="winners" class="active" role="tab" aria-selected="true">Winner's Bracket</a>
      <a href="#" data-bracket="losers" role="tab" aria-selected="false">Loser's Bracket</a>
    </div>
    <div class="panel" id="bracket-view"><div class="loading">Loading bracket...</div></div>
  `;
}

// Loser's bracket games decide places 13-24, so shift by the bracket's offset.
function placesBadge(tpl, bracketId) {
  if (!tpl.places) return "";
  const off = placeOffset(bracketId);
  const [a, b] = tpl.places.map((n) => n + off);
  return `<div class="bracket-places-badge">${placeLabel(a)} &amp; ${placeLabel(b)} Place</div>`;
}

function gameBoxHtml(g, bracketId, live) {
  const tpl = TEMPLATE_BY_ID[g.id];
  const nameA = g.teamA ? g.teamA.name : slotLabel(bracketId, tpl.a);
  const nameB = g.teamB ? g.teamB.name : slotLabel(bracketId, tpl.b);
  const winA = g.winner && g.teamA && g.winner.seedKey === g.teamA.seedKey;
  const winB = g.winner && g.teamB && g.winner.seedKey === g.teamB.seedKey;
  // In-progress week: live Sleeper points, no winner styling until final.
  const scoreA = g.scoreA !== "" ? g.scoreA : live ? live.scoreA.toFixed(2) : "";
  const scoreB = g.scoreB !== "" ? g.scoreB : live ? live.scoreB.toFixed(2) : "";
  const scoreCls = live && g.scoreA === "" ? "score live" : "score";
  // Both teams known: the box opens the live matchup (lineups + points).
  const href = g.teamA && g.teamB ? `#matchup/${bracketId}/${g.id}` : "";
  const note = g.tiebreakBy
    ? ` &middot; won on ${g.tiebreakBy}`
    : live && g.scoreA === ""
    ? ` &middot; <span class="bracket-live">Live</span>`
    : "";
  return `
    <div class="bracket-node" data-game="${g.id}">
      ${placesBadge(tpl, bracketId)}
      <${href ? `a href="${href}" class="bracket-matchup bracket-link" aria-label="${g.teamA.name} vs ${g.teamB.name}, Week ${tpl.week}: open matchup"` : `div class="bracket-matchup"`}>
        <div class="bracket-team ${winA ? "winner" : ""} ${!g.teamA ? "tbd" : ""}" data-slot="a"><span>${nameA}</span>${scoreA !== "" ? `<span class="${scoreCls}">${scoreA}</span>` : ""}</div>
        <div class="bracket-team ${winB ? "winner" : ""} ${!g.teamB ? "tbd" : ""}" data-slot="b"><span>${nameB}</span>${scoreB !== "" ? `<span class="${scoreCls}">${scoreB}</span>` : ""}</div>
      </${href ? "a" : "div"}>
      <div class="bracket-node-week">Week ${tpl.week}${note}${href ? ` &middot; <a class="bracket-open" href="${href}" tabindex="-1">Matchup &rsaquo;</a>` : ""}</div>
    </div>
  `;
}

// "How the seeds were set": each conference's seeds with record, points, and
// the tiebreaker that decided any tie, so the auto-seeding is auditable.
function seedingHtml(auto, bracketId) {
  if (!auto.autoSeeded || !auto.seedDetail) return "";
  const tables = ["AFC", "NFC"]
    .map((conf) => {
      const rows = (auto.seedDetail[conf]?.[bracketId] || [])
        .map(
          (s) => `<tr>
            <td>${s.seed}</td>
            <td>${s.name}</td>
            <td>${s.record}</td>
            <td>${s.pointsFor.toFixed(1)}</td>
            <td>${[s.how, s.tiebreak ? `won tiebreak on ${s.tiebreak}` : ""].filter(Boolean).join(" &middot; ")}</td>
          </tr>`
        )
        .join("");
      return `
        <div style="overflow-x:auto;">
          <table class="simple">
            <thead><tr><th>${conf}</th><th>Owner</th><th>Rec</th><th>PF</th><th>How</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>`;
    })
    .join("");
  return `
    <h3 style="margin:18px 0 4px;color:var(--navy);font-size:1rem;">How the Seeds Were Set</h3>
    <p class="page-lede" style="margin:0 0 10px;font-size:0.85rem;">Set automatically from final regular-season standings, with Week ${auto.rivalryWeek} rivalry games matched to each owner's permanent rival (Art. 8). Ties broken by Art. 10.2: head-to-head, points scored, rivalry win, division wins.</p>
    ${
      auto.overriddenSeeds && auto.overriddenSeeds.length
        ? `<p class="page-lede" style="margin:0 0 10px;font-size:0.85rem;color:var(--garnet);">The commissioner has set ${auto.overriddenSeeds.length} seed${auto.overriddenSeeds.length === 1 ? "" : "s"} by hand; the bracket above uses those, so it differs from this table.</p>`
        : ""
    }
    ${tables}
  `;
}

function renderBracketView(resolved, seeds, bracketId, auto = {}) {
  const hasAnySeed = Object.values(seeds || {}).some(Boolean);
  const templateNote = hasAnySeed
    ? ""
    : `<div class="bracket-empty">This is the bracket format, shown with placeholder seed slots. Seeds lock in automatically the moment Week ${
        auto.rivalryWeek || 13
      } (rivalry week) goes final, and every matchup below fills in from there.</div>`;

  const gamesById = Object.fromEntries(resolved.games.map((g) => [g.id, g]));

  const columnsHtml = BRACKET_COLUMNS.map(
    (col) => `
      <div class="bracket-col">
        <div class="bracket-round-title">${col.label}</div>
        <div class="bracket-col-nodes">
          ${col.ids.map((id) => gameBoxHtml(gamesById[id], bracketId, (auto.liveScores || {})[id])).join("")}
        </div>
      </div>
    `
  ).join("");

  const standingsHtml = resolved.standings.length
    ? `
      <h3 style="margin:18px 0 8px;color:var(--navy);font-size:1rem;">Final Standings</h3>
      <table class="simple">
        <thead><tr><th>Place</th><th>Owner</th></tr></thead>
        <tbody>${resolved.standings.map((s) => `<tr><td>${placeLabel(s.place)}</td><td>${s.name}</td></tr>`).join("")}</tbody>
      </table>
    `
    : "";

  return `
    ${templateNote}
    <div class="bracket-scroll">
      <div class="bracket-tree" id="bracket-tree">
        <svg class="bracket-lines" id="bracket-lines"></svg>
        ${columnsHtml}
      </div>
    </div>
    ${standingsHtml}
    ${seedingHtml(auto, bracketId)}
  `;
}

// Draws the gold connector lines between a game box and whatever game(s) it
// feeds into, using measured DOM positions rather than fixed CSS math - the
// bracket isn't a clean power-of-two tree (byes, a 3-way placement split),
// so pixel-measuring after layout is far more robust than trying to hand-
// tune flexbox spacing to line up every parent/child pair.
function drawBracketLines() {
  const container = document.getElementById("bracket-tree");
  const svg = document.getElementById("bracket-lines");
  if (!container || !svg) return;

  const containerRect = container.getBoundingClientRect();
  svg.setAttribute("width", container.scrollWidth);
  svg.setAttribute("height", container.scrollHeight);
  svg.innerHTML = "";

  EDGES.forEach((edge) => {
    const fromEl = container.querySelector(`[data-game="${edge.from}"]`);
    const toEl = container.querySelector(`[data-game="${edge.to}"] [data-slot="${edge.slot}"]`);
    if (!fromEl || !toEl) return;

    const fromRect = fromEl.getBoundingClientRect();
    const toRect = toEl.getBoundingClientRect();

    const startX = fromRect.right - containerRect.left + container.scrollLeft;
    const startY = fromRect.top + fromRect.height / 2 - containerRect.top + container.scrollTop;
    const endX = toRect.left - containerRect.left + container.scrollLeft;
    const endY = toRect.top + toRect.height / 2 - containerRect.top + container.scrollTop;
    const midX = startX + (endX - startX) / 2;

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", `M ${startX},${startY} H ${midX} V ${endY} H ${endX}`);
    path.setAttribute("class", "bracket-line");
    svg.appendChild(path);
  });
}

let resizeHandler = null;
let liveTimer = null;

export async function afterRenderPlayoffs() {
  const tabs = document.querySelectorAll("#bracket-tabs a");
  const view = document.getElementById("bracket-view");

  // #playoffs/losers opens straight to the Loser's bracket (the matchup
  // page's back link uses it).
  const fromHash = (location.hash.split("/")[1] || "").toLowerCase();
  let current = fromHash === "losers" ? "losers" : "winners";

  async function show(id, { quiet = false } = {}) {
    clearTimeout(liveTimer);
    current = id;
    if (!quiet) view.innerHTML = `<div class="loading">Loading bracket...</div>`;
    const data = await loadBracketData(id);
    const auto = await autoBracket(id, data);
    if (!document.body.contains(view) || current !== id) return; // navigated away / switched
    const resolved = resolveBracket(auto.seeds, auto.games, id);
    view.innerHTML = renderBracketView(resolved, auto.seeds, id, auto);
    // Wait a frame so the browser has actually laid out the new nodes
    // before we measure them.
    requestAnimationFrame(() => requestAnimationFrame(drawBracketLines));
    // Games in progress: refresh in place every minute while this page is open.
    if (Object.keys(auto.liveScores || {}).length) {
      liveTimer = setTimeout(() => {
        if (document.body.contains(view)) show(current, { quiet: true });
      }, 60 * 1000);
    }
  }

  tabs.forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      a.classList.add("active");
      a.setAttribute("aria-selected", "true");
      history.replaceState(null, "", `#playoffs/${a.dataset.bracket}`);
      show(a.dataset.bracket);
    });
  });

  if (resizeHandler) window.removeEventListener("resize", resizeHandler);
  let resizeTimer = null;
  resizeHandler = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawBracketLines, 150);
  };
  window.addEventListener("resize", resizeHandler);

  tabs.forEach((t) => {
    const on = t.dataset.bracket === current;
    t.classList.toggle("active", on);
    t.setAttribute("aria-selected", on ? "true" : "false");
  });
  await show(current);
}
