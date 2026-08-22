import { RECORD_BOOK_CATEGORIES } from "../data.js";
import { DEFAULT_RECORD_BOOK, trophyEmoji, championshipsFor, headToHeadGamesFor } from "../recordBookDefaults.js";

function ownersFromRows(rows, keys) {
  const set = new Set();
  rows.forEach((r) => keys.forEach((k) => r[k] && set.add(r[k])));
  return [...set].sort((a, b) => a.localeCompare(b));
}

function rankBadge(i) {
  return `<span class="rb-rank ${i === 0 ? "gold" : ""}">${i + 1}</span>`;
}

function fmtNum(n) {
  return typeof n === "number" ? n.toFixed(1) : n ?? "";
}

function weeklyAveragesHtml(rows) {
  if (!rows.length) return `<p class="page-lede" style="margin:0;">No data yet.</p>`;
  const sorted = [...rows].sort((a, b) => b.avgFor - a.avgFor);
  return `
    <div class="rb-ranked-list">
      ${sorted
        .map(
          (r, i) => `
        <div class="rb-ranked-row">
          ${rankBadge(i)}
          <span class="rb-ranked-name">${r.owner}</span>
          <span class="rb-ranked-value">${fmtNum(r.avgFor)}<span class="rb-ranked-sub">avg for &middot; ${fmtNum(r.avgAgainst)} avg against</span></span>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

// All-Time Stats is a real sortable table (click a header to re-sort) rather
// than a fixed ranked list, per commissioner request.
const ALL_TIME_SORT_COLUMNS = [
  { key: "owner", label: "Owner", numeric: false },
  { key: "wins", label: "Wins", numeric: true },
  { key: "losses", label: "Losses", numeric: true },
  { key: "ties", label: "Ties", numeric: true },
  { key: "pointsFor", label: "Points For", numeric: true },
  { key: "pointsAgainst", label: "Points Against", numeric: true },
  { key: "championships", label: "Championships", numeric: true },
];

let allTimeSortState = { key: "wins", dir: "desc" };

function sortAllTimeRows(rows) {
  const { key, dir } = allTimeSortState;
  const col = ALL_TIME_SORT_COLUMNS.find((c) => c.key === key);
  const sorted = [...rows].sort((a, b) => {
    let av = a[key] ?? (col.numeric ? 0 : "");
    let bv = b[key] ?? (col.numeric ? 0 : "");
    let cmp;
    if (col.numeric) {
      cmp = (av || 0) - (bv || 0);
    } else {
      cmp = String(av).localeCompare(String(bv));
    }
    if (cmp === 0) cmp = b.wins - a.wins || b.pointsFor - a.pointsFor;
    return dir === "asc" ? cmp : -cmp;
  });
  return sorted;
}

function allTimeStatsHtml(rows) {
  if (!rows.length) return `<p class="page-lede" style="margin:0;">No data yet.</p>`;

  const sorted = sortAllTimeRows(rows);
  const headerCells = ALL_TIME_SORT_COLUMNS.map((c) => {
    const active = c.key === allTimeSortState.key;
    const arrow = active ? (allTimeSortState.dir === "asc" ? " &uarr;" : " &darr;") : "";
    return `<th class="rb-sortable ${active ? "active" : ""}" data-sort-key="${c.key}">${c.label}${arrow}</th>`;
  }).join("");

  const bodyRows = sorted
    .map((r) => {
      const t = trophyEmoji(r.championships);
      return `
        <tr>
          <td class="name-cell">${r.owner}${t ? ` <span class="rb-trophies">${t}</span>` : ""}</td>
          <td>${r.wins}</td>
          <td>${r.losses}</td>
          <td>${r.ties || 0}</td>
          <td>${fmtNum(r.pointsFor)}</td>
          <td>${fmtNum(r.pointsAgainst)}</td>
          <td>${r.championships || 0}</td>
        </tr>
      `;
    })
    .join("");

  return `
    <table class="simple rb-sortable-table" id="rb-alltime-table">
      <thead><tr>${headerCells}</tr></thead>
      <tbody>${bodyRows}</tbody>
    </table>
  `;
}

function renderAllTimeStats() {
  const body = document.querySelector('[data-rb-category="allTimeStats"] .rb-category-body');
  if (!body) return;
  body.innerHTML = allTimeStatsHtml(DEFAULT_RECORD_BOOK.allTimeStats || []);
  wireAllTimeSort();
}

function wireAllTimeSort() {
  const table = document.getElementById("rb-alltime-table");
  if (!table) return;
  table.querySelectorAll("th.rb-sortable").forEach((th) => {
    th.addEventListener("click", () => {
      const key = th.dataset.sortKey;
      if (allTimeSortState.key === key) {
        allTimeSortState.dir = allTimeSortState.dir === "asc" ? "desc" : "asc";
      } else {
        allTimeSortState = { key, dir: key === "owner" ? "asc" : "desc" };
      }
      renderAllTimeStats();
    });
  });
}

function tableHtml(category, rows) {
  const headerCells = category.columns.map((c) => `<th>${c.label}</th>`).join("");

  if (!rows.length) {
    return `<table class="simple"><thead><tr>${headerCells}</tr></thead><tbody><tr><td colspan="${category.columns.length}">No data yet.</td></tr></tbody></table>`;
  }

  const searchId = `rb-search-${category.key}`;
  const searchHtml = category.searchable
    ? `<div class="search-field"><input type="text" id="${searchId}" placeholder="Search by owner name&hellip;" /></div>`
    : "";

  const bodyRows = rows
    .map((r) => {
      const searchVal = category.searchable ? (r[category.searchable] || "").toLowerCase() : "";
      const cells = category.columns
        .map((c) => {
          if (c.key === "owner" && category.key === "teamInquiry") {
            const t = trophyEmoji(championshipsFor(r.owner));
            return `<td>${r.owner}${t ? ` <span class="rb-trophies">${t}</span>` : ""}</td>`;
          }
          return `<td>${r[c.key] ?? ""}</td>`;
        })
        .join("");
      return `<tr ${category.searchable ? `data-search="${searchVal}"` : ""}>${cells}</tr>`;
    })
    .join("");

  return `
    ${searchHtml}
    <table class="simple" ${category.searchable ? `id="rb-table-${category.key}"` : ""}>
      <thead><tr>${headerCells}</tr></thead>
      <tbody>${bodyRows}</tbody>
    </table>
  `;
}

// Regular Season Records / Playoff Record Book: each record type gets its
// own top-10 ranked sub-list (holder, opponent when relevant, value, and
// when it happened).
function recordTypeGroupHtml(recordName, entries) {
  const rowsHtml = entries
    .map((e, i) => {
      const oppHtml = e.opponent ? `<span class="rb-ranked-sub">vs ${e.opponent}</span>` : "";
      return `
        <div class="rb-ranked-row">
          ${rankBadge(i)}
          <span class="rb-ranked-name">${e.holder}${oppHtml}</span>
          <span class="rb-ranked-value">${fmtNum(e.value)}<span class="rb-ranked-sub">${e.year}, Wk ${e.week}</span></span>
        </div>
      `;
    })
    .join("");

  return `
    <details class="rb-record-type">
      <summary>
        <span class="rb-record-type-title">${recordName}</span>
        <span class="rb-record-type-sub">${entries[0] ? `${fmtNum(entries[0].value)} &mdash; ${entries[0].holder}` : ""}</span>
      </summary>
      <div class="rb-ranked-list">${rowsHtml}</div>
    </details>
  `;
}

function topTenRecordsHtml(recordsByType) {
  const names = Object.keys(recordsByType || {});
  if (!names.length) return `<p class="page-lede" style="margin:0;">No data yet.</p>`;
  return `<div class="rb-record-types">${names.map((name) => recordTypeGroupHtml(name, recordsByType[name] || [])).join("")}</div>`;
}

function h2hLookupHtml(category, rows) {
  const owners = ownersFromRows(rows, ["ownerA", "ownerB"]);
  if (!owners.length) return `<p class="page-lede" style="margin:0;">No data yet.</p>`;
  const opts = owners.map((o) => `<option value="${o}">${o}</option>`).join("");
  return `
    <div class="h2h-lookup">
      <div class="field">
        <label style="font-size:0.78rem;font-weight:600;color:var(--text-soft);display:block;margin-bottom:4px;">Owner A</label>
        <select id="h2h-owner-a"><option value="">Choose&hellip;</option>${opts}</select>
      </div>
      <div class="field">
        <label style="font-size:0.78rem;font-weight:600;color:var(--text-soft);display:block;margin-bottom:4px;">Owner B</label>
        <select id="h2h-owner-b"><option value="">Choose&hellip;</option>${opts}</select>
      </div>
      <button class="btn secondary" type="button" id="h2h-lookup-btn">Look Up</button>
    </div>
    <p class="h2h-result" id="h2h-result"></p>
    <div id="h2h-games"></div>
  `;
}

function h2hGamesTableHtml(ownerA, ownerB, games) {
  if (!games.length) return "";
  const rows = games
    .map(
      (g) => `
        <tr>
          <td>${g.year}</td>
          <td>Week ${g.week}</td>
          <td>${g.type}</td>
          <td class="${g.scoreFor > g.scoreAgainst ? "pick-yellow" : g.scoreFor < g.scoreAgainst ? "pick-loss" : ""}">${fmtNum(g.scoreFor)}</td>
          <td>${fmtNum(g.scoreAgainst)}</td>
        </tr>
      `
    )
    .join("");

  return `
    <table class="simple" style="margin-top:14px;">
      <thead>
        <tr><th>Year</th><th>Week</th><th>Type</th><th>${ownerA}</th><th>${ownerB}</th></tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function matrixHtml(rows) {
  const owners = ownersFromRows(rows, ["ownerA", "ownerB"]);
  if (owners.length < 2) return `<p class="page-lede" style="margin:0;">No data yet.</p>`;

  const lookup = (a, b) => rows.find((r) => (r.ownerA === a && r.ownerB === b) || (r.ownerA === b && r.ownerB === a));

  const headerCells = owners.map((o) => `<th>${o}</th>`).join("");
  const bodyRows = owners
    .map((rowOwner) => {
      const cells = owners
        .map((colOwner) => {
          if (rowOwner === colOwner) return `<td style="background:var(--gray-bg);">&mdash;</td>`;
          const m = lookup(rowOwner, colOwner);
          if (!m) return `<td>&mdash;</td>`;
          const wins = m.ownerA === rowOwner ? m.aWins : m.bWins;
          const losses = m.ownerA === rowOwner ? m.bWins : m.aWins;
          return `<td>${wins || 0}-${losses || 0}${m.ties ? `-${m.ties}` : ""}</td>`;
        })
        .join("");
      return `<tr><td class="name-cell" style="font-weight:700;background:var(--gray-bg);">${rowOwner}</td>${cells}</tr>`;
    })
    .join("");

  return `
    <div class="survivor-grid-wrap">
      <table class="survivor-grid">
        <thead><tr><th>Owner</th>${headerCells}</tr></thead>
        <tbody>${bodyRows}</tbody>
      </table>
    </div>
  `;
}

function categoryBodyHtml(category) {
  const rows = DEFAULT_RECORD_BOOK[category.key];
  if (category.key === "weeklyAverages") return weeklyAveragesHtml(rows || []);
  if (category.key === "allTimeStats") return allTimeStatsHtml(rows || []);
  if (category.key === "headToHeadInquiry") return h2hLookupHtml(category, rows || []);
  if (category.key === "h2hMatrix") return matrixHtml(rows || []);
  if (category.key === "regularSeasonRecords" || category.key === "playoffRecordBook") return topTenRecordsHtml(rows || {});
  return tableHtml(category, rows || []);
}

export function renderRecordBook() {
  const categoriesHtml = RECORD_BOOK_CATEGORIES.map(
    (cat) => `
      <details class="rb-category" data-rb-category="${cat.key}">
        <summary>
          <span class="rb-category-title">${cat.title}</span>
          <span class="rb-category-sub">${cat.sub}</span>
        </summary>
        <div class="rb-category-body">${categoryBodyHtml(cat)}</div>
      </details>
    `
  ).join("");

  return `
    <h1>Record Book</h1>
    <div class="rb-accordion">${categoriesHtml}</div>
  `;
}

export function afterRenderRecordBook() {
  RECORD_BOOK_CATEGORIES.filter((c) => c.searchable).forEach((cat) => {
    const input = document.getElementById(`rb-search-${cat.key}`);
    const table = document.getElementById(`rb-table-${cat.key}`);
    if (!input || !table) return;
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      table.querySelectorAll("tbody tr[data-search]").forEach((tr) => {
        tr.style.display = tr.dataset.search.includes(q) ? "" : "none";
      });
    });
  });

  wireAllTimeSort();

  const btn = document.getElementById("h2h-lookup-btn");
  if (btn) {
    const rows = DEFAULT_RECORD_BOOK.headToHeadInquiry || [];
    btn.addEventListener("click", () => {
      const a = document.getElementById("h2h-owner-a").value;
      const b = document.getElementById("h2h-owner-b").value;
      const result = document.getElementById("h2h-result");
      const gamesEl = document.getElementById("h2h-games");
      const match = rows.find((r) => (r.ownerA === a && r.ownerB === b) || (r.ownerA === b && r.ownerB === a));
      if (!a || !b || a === b) {
        result.textContent = "Pick two different owners.";
        gamesEl.innerHTML = "";
      } else if (!match) {
        result.textContent = `No recorded matchups yet between ${a} and ${b}.`;
        gamesEl.innerHTML = "";
      } else {
        const aWins = match.ownerA === a ? match.aWins : match.bWins;
        const bWins = match.ownerA === a ? match.bWins : match.aWins;
        result.textContent = `${a} leads/trails ${b} ${aWins || 0}-${bWins || 0}${match.ties ? ` (${match.ties} ties)` : ""}.`;
        const games = headToHeadGamesFor(a, b);
        gamesEl.innerHTML = h2hGamesTableHtml(a, b, games);
      }
    });
  }
}
