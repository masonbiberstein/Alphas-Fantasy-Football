import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { db } from "../firebase-init.js";
import { resolveBracket, placeLabel, placeOffset, slotLabel, bracketEdges, BRACKET_TEMPLATE } from "../bracketEngine.js";
import { autoBracket } from "../autoBracket.js";

const TEMPLATE_BY_ID = Object.fromEntries(BRACKET_TEMPLATE.map((g) => [g.id, g]));
const EDGES = bracketEdges();

// Layout, modeled on the league's bracket graphic: one clean tree of the games
// a team has to win to stay alive (Week 14 -> 15 -> 16 -> 17 -> champion), and
// separately, the placement games for everyone who lost along the way. Each
// game is [id, firstRow, rowSpan] on a grid, so every game sits level with the
// games that feed it. Top half is AFC, bottom half NFC; the top two seeds per
// conference skip Week 14 and enter in Week 15.
const MAIN_TREE = {
  // Rows size to the game boxes; row 3 is a narrow gap between the AFC and
  // NFC halves.
  rows: ["auto", "auto", "14px", "auto", "auto"],
  cols: [
    { week: 14, games: [["G1", 1, 1], ["G2", 2, 1], ["G3", 4, 1], ["G4", 5, 1]] },
    { week: 15, caption: "Top 2 seeds join", games: [["G5", 1, 1], ["G6", 2, 1], ["G7", 4, 1], ["G8", 5, 1]] },
    { week: 16, games: [["G9", 1, 2], ["G10", 4, 2]] },
    { week: 17, games: [["G15", 1, 5]] },
  ],
};

// Lose once and you're out of the title race, but still playing for a place.
// `places` are within the bracket (the Loser's bracket adds 12).
const PLACEMENT_GROUPS = [
  {
    places: [3, 4],
    from: "Week 16 losers",
    tree: { rows: ["auto"], cols: [{ week: 17, games: [["G16", 1, 1]] }] },
  },
  {
    places: [5, 8],
    from: "Week 15 losers",
    tree: {
      rows: ["auto", "auto"],
      cols: [
        { week: 16, games: [["G11", 1, 1], ["G12", 2, 1]] },
        { week: 17, games: [["G17", 1, 1], ["G18", 2, 1]] },
      ],
    },
  },
  {
    places: [9, 12],
    from: "Week 14 losers, off in Week 15",
    tree: {
      rows: ["auto", "auto"],
      cols: [
        { week: 16, games: [["G13", 1, 1], ["G14", 2, 1]] },
        { week: 17, games: [["G19", 1, 1], ["G20", 2, 1]] },
      ],
    },
  },
];

// Conference a game belongs to (both its seed slots trace back to one
// conference), or "" once AFC and NFC meet.
function gameConf(id, seen = new Set()) {
  const tpl = TEMPLATE_BY_ID[id];
  if (!tpl || seen.has(id)) return "";
  seen.add(id);
  const confs = new Set(
    ["a", "b"].map((k) => {
      const ref = tpl[k];
      if (!ref) return "";
      return ref.conf || gameConf(ref.win || ref.lose, seen);
    })
  );
  return confs.size === 1 ? [...confs][0] : "";
}

const lastName = (n) => String(n).trim().split(/\s+/).slice(-1)[0];

// What to show in a slot whose team isn't known yet. Seed slots read "AFC 4";
// downstream slots say where the team comes from ("Loser of Burtin / Hines",
// or "Loser, Wk 15 AFC" before that game is even set).
function pendingLabel(bracketId, ref, gamesById) {
  if (!ref) return "TBD";
  if (ref.conf) return slotLabel(bracketId, ref);
  const src = gamesById[ref.win || ref.lose];
  const word = ref.win ? "Winner" : "Loser";
  if (src && src.teamA && src.teamB) return `${word} of ${lastName(src.teamA.name)} / ${lastName(src.teamB.name)}`;
  const conf = gameConf(ref.win || ref.lose);
  return `${word}, Wk ${src ? src.week : ""}${conf ? ` ${conf}` : ""}`;
}

// Seed number shown beside a name ("1", or "7" in the Loser's bracket).
function seedTag(team, bracketId) {
  if (!team || !team.seedKey) return "";
  const pos = Number(team.seedKey.split("-")[1]);
  return `<span class="seed">${pos + (bracketId === "losers" ? 6 : 0)}</span>`;
}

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

function gameBoxHtml(g, bracketId, live, gamesById, { showBadge = true } = {}) {
  const tpl = TEMPLATE_BY_ID[g.id];
  const nameA = g.teamA ? `${seedTag(g.teamA, bracketId)}${g.teamA.name}` : pendingLabel(bracketId, tpl.a, gamesById);
  const nameB = g.teamB ? `${seedTag(g.teamB, bracketId)}${g.teamB.name}` : pendingLabel(bracketId, tpl.b, gamesById);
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
      ${showBadge ? placesBadge(tpl, bracketId) : ""}
      <${href ? `a href="${href}" class="bracket-matchup bracket-link" aria-label="${g.teamA.name} vs ${g.teamB.name}, Week ${tpl.week}: open matchup"` : `div class="bracket-matchup"`}>
        <div class="bracket-team ${winA ? "winner" : ""} ${!g.teamA ? "tbd" : ""}" data-slot="a"><span>${nameA}</span>${scoreA !== "" ? `<span class="${scoreCls}">${scoreA}</span>` : ""}</div>
        <div class="bracket-team ${winB ? "winner" : ""} ${!g.teamB ? "tbd" : ""}" data-slot="b"><span>${nameB}</span>${scoreB !== "" ? `<span class="${scoreCls}">${scoreB}</span>` : ""}</div>
      </${href ? "a" : "div"}>
      ${note ? `<div class="bracket-node-week">${note.replace(/^ &middot; /, "")}</div>` : ""}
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
  const live = auto.liveScores || {};
  const off = placeOffset(bracketId);
  const box = (id, opts) => gameBoxHtml(gamesById[id], bracketId, live[id], gamesById, opts);

  // Main tree + the champion (13th place in the Loser's bracket).
  const final = gamesById.G15;
  const topLabel = bracketId === "losers" ? `${placeLabel(1 + off)} Place` : "Champion";
  const mainHtml = treeHtml("bracket-main", MAIN_TREE, (id) => box(id, { showBadge: false }), {
    lead: `
      <div class="bracket-conf" style="grid-row:2 / span 2">AFC</div>
      <div class="bracket-conf" style="grid-row:5 / span 2">NFC</div>`,
    tail: `
      <div class="bracket-week-head" style="grid-column:${MAIN_TREE.cols.length + 2};grid-row:1">${topLabel}</div>
      <div class="bracket-champion ${final.winner ? "" : "empty"}" data-game="CHAMP" style="grid-column:${MAIN_TREE.cols.length + 2};grid-row:2 / span ${MAIN_TREE.rows.length}">
        ${final.winner ? final.winner.name : "Week 17 winner"}
      </div>`,
  });

  const placementHtml = PLACEMENT_GROUPS.map((grp) => {
    const [lo, hi] = grp.places.map((n) => n + off);
    return `
      <div class="placement-group${grp.places[1] - grp.places[0] === 1 ? " single" : ""}">
        <div class="placement-head">
          <span class="placement-title">Playing for ${placeLabel(lo)}${hi - lo > 1 ? `&ndash;${placeLabel(hi)}` : ""}</span>
          <span class="placement-from">${grp.from}</span>
        </div>
        <div class="bracket-scroll">${treeHtml(`bracket-place-${grp.places[0]}`, grp.tree, (id) => box(id), { colMin: 122 })}</div>
      </div>`;
  }).join("");

  // Final standings, numbered like the league graphic: every place listed,
  // names filling in as the placement games finish.
  const byPlace = new Map(resolved.standings.map((s) => [s.place, s.name]));
  const standingRows = Array.from({ length: 12 }, (_, i) => i + 1 + off)
    .map((p) => `<li><span class="standing-place">${p}.</span><span class="standing-name">${byPlace.get(p) || ""}</span></li>`)
    .join("");

  return `
    ${templateNote}
    <div class="bracket-section-head">
      <h3>${bracketId === "losers" ? "Loser's Bracket" : "Winner's Bracket"}</h3>
      <span>Win and advance. Week 17's winner takes ${bracketId === "losers" ? placeLabel(1 + off) : "the title"}.</span>
    </div>
    <p class="bracket-swipe-hint">Swipe sideways for Weeks 15&ndash;17 &rarr;</p>
    <div class="bracket-scroll">${mainHtml}</div>

    <div class="bracket-section-head placement">
      <h3>Placement Games</h3>
      <span>Lose and you're out of the ${bracketId === "losers" ? `race for ${placeLabel(1 + off)}` : "title race"}, but still playing for a final spot.</span>
    </div>
    <div class="placement-grid">${placementHtml}</div>

    <div class="bracket-section-head">
      <h3>Final Standings</h3>
    </div>
    <ol class="final-standings">${standingRows}</ol>
    ${seedingHtml(auto, bracketId)}
  `;
}

// One bracket tree on a CSS grid. Row 1 holds the week headings; each game
// sits at its [firstRow, rowSpan] one row down, centered on that span so it
// lines up with the games feeding it. Connector lines are drawn afterwards.
function treeHtml(id, tree, renderBox, { lead = "", tail = "", colMin = 164 } = {}) {
  const hasLead = !!lead;
  const colOffset = hasLead ? 1 : 0;
  const nCols = tree.cols.length + colOffset + (tail ? 1 : 0);
  const cols = tree.cols
    .map((col, ci) => {
      const c = ci + 1 + colOffset;
      const head = `<div class="bracket-week-head" style="grid-column:${c};grid-row:1">Week ${col.week}${
        col.caption ? `<small>${col.caption}</small>` : ""
      }</div>`;
      const games = col.games
        .map(([gid, row, span]) => `<div class="bracket-cell" style="grid-column:${c};grid-row:${row + 1} / span ${span}">${renderBox(gid)}</div>`)
        .join("");
      return head + games;
    })
    .join("");
  const template = [hasLead ? "28px" : "", ...Array(tree.cols.length).fill(`minmax(${colMin}px, 1fr)`), tail ? "minmax(104px, 0.45fr)" : ""]
    .filter(Boolean)
    .join(" ");
  return `
    <div class="bracket-tree" id="${id}" style="grid-template-columns:${template};grid-template-rows:auto ${tree.rows.join(" ")};--cols:${nCols}">
      <svg class="bracket-lines"></svg>
      ${lead}${cols}${tail}
    </div>`;
}

// Draws the gold connector lines between a game box and whatever game(s) it
// feeds into, using measured DOM positions rather than fixed CSS math - the
// bracket isn't a clean power-of-two tree (byes, a 3-way placement split),
// so pixel-measuring after layout is far more robust than trying to hand-
// tune flexbox spacing to line up every parent/child pair.
function drawBracketLines() {
  document.querySelectorAll(".bracket-tree").forEach(drawTreeLines);
}

// Winner paths are solid; loser paths (into a placement game) are dashed.
function drawTreeLines(container) {
  const svg = container.querySelector(".bracket-lines");
  if (!svg) return;
  const containerRect = container.getBoundingClientRect();
  // Size from the visible box, not scrollWidth: scrollWidth includes this
  // svg itself, so a once-too-wide svg would keep the tree too wide forever.
  svg.setAttribute("width", container.clientWidth);
  svg.setAttribute("height", container.clientHeight);
  svg.innerHTML = "";

  const edges = [...EDGES, { from: "G15", to: "CHAMP", slot: null, kind: "win" }];
  edges.forEach((edge) => {
    const fromEl = container.querySelector(`[data-game="${edge.from}"] .bracket-matchup`);
    const toEl = container.querySelector(
      edge.slot ? `[data-game="${edge.to}"] [data-slot="${edge.slot}"]` : `[data-game="${edge.to}"]`
    );
    if (!fromEl || !toEl) return;

    const fromRect = fromEl.getBoundingClientRect();
    const toRect = toEl.getBoundingClientRect();
    const startX = fromRect.right - containerRect.left;
    const startY = fromRect.top + fromRect.height / 2 - containerRect.top;
    const endX = toRect.left - containerRect.left;
    const endY = toRect.top + toRect.height / 2 - containerRect.top;
    // Loser paths turn later than winner paths so the two never overlap.
    const midX = startX + (endX - startX) * (edge.kind === "lose" ? 0.7 : 0.4);

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", `M ${startX},${startY} H ${midX} V ${endY} H ${endX}`);
    path.setAttribute("class", `bracket-line${edge.kind === "lose" ? " lose" : ""}`);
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
