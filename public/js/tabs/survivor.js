import {
  doc,
  getDoc,
  getDocs,
  collection,
  writeBatch,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { db } from "../firebase-init.js";
import { NFL_TEAMS, DEFAULT_TEAMS, SURVIVOR_SEASON_START_SUNDAY, SURVIVOR_TOTAL_WEEKS, SURVIVOR_HISTORY } from "../data.js";
import { weekDeadlineDate } from "../timezone.js";

async function getRosterNames() {
  const snap = await getDoc(doc(db, "publicConfig", "teams"));
  const teams = (snap.exists() && snap.data().teams) || DEFAULT_TEAMS;
  return [...new Set(teams.map((t) => t.owner))];
}

function slugify(name) {
  return String(name || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// No commissioner setup required - the full week -> deadline schedule is
// just computed from a single "Week 1 Sunday" constant in data.js.
function allWeeks() {
  const weeks = [];
  for (let week = 1; week <= SURVIVOR_TOTAL_WEEKS; week++) {
    weeks.push({ week, deadline: weekDeadlineDate(SURVIVOR_SEASON_START_SUNDAY, week) });
  }
  return weeks;
}

function currentOpenWeek(weeks) {
  const now = new Date();
  const open = weeks.find((w) => now < w.deadline);
  return open ? open.week : weeks[weeks.length - 1].week;
}

async function loadBoard(weeks) {
  const now = new Date();
  const board = [];

  for (const w of weeks) {
    const revealed = now >= w.deadline;
    const entriesSnap = revealed
      ? await getDocs(collection(db, "survivorPicks", String(w.week), "entries"))
      : await getDocs(collection(db, "survivorSubmissions", String(w.week), "entries"));

    board.push({
      week: w.week,
      deadline: w.deadline,
      revealed,
      entries: entriesSnap.docs.map((d) => ({ slug: d.id, ...d.data() })),
    });
  }

  return board;
}

async function loadStatus() {
  const snap = await getDocs(collection(db, "survivorStatus"));
  return snap.docs.map((d) => ({ slug: d.id, ...d.data() }));
}

function ordinal(n) {
  const v = n % 100;
  if (v >= 11 && v <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

function survivorHistoryHtml() {
  const bubbles = SURVIVOR_HISTORY.map((h) => {
    const standingsHtml =
      h.standings && h.standings.length
        ? `
          <div class="survivor-history-standings">
            ${h.standings.map((s) => `<div><span class="place">${ordinal(s.place)}</span> ${s.name}</div>`).join("")}
          </div>
        `
        : "";
    // Only years with standings beyond the winner get the expand affordance -
    // a bare "Winner TBD" bubble has nothing to open, so it skips <details>
    // entirely rather than showing a disclosure triangle with nothing under it.
    const head = `
      <div class="survivor-history-year">${h.year}</div>
      <div class="survivor-history-winner">${h.winner}</div>
    `;
    if (!standingsHtml) {
      return `<div class="survivor-history-bubble">${head}</div>`;
    }
    return `
      <details class="survivor-history-bubble">
        <summary>${head}</summary>
        ${standingsHtml}
      </details>
    `;
  }).join("");
  return `<div class="survivor-history-row">${bubbles}</div>`;
}

export async function renderSurvivor() {
  return `
    <h1>Survivor League</h1>
    <p class="page-lede">Pick one real NFL team to win each week. Use a team once per season. Picks are hidden until 12:00pm CST Sunday &mdash; lose and you're out.</p>
    ${survivorHistoryHtml()}
    <div class="panel" id="survivor-form-panel">
      <div class="loading">Loading...</div>
    </div>
    <div id="survivor-board">
      <div class="loading">Loading picks...</div>
    </div>
  `;
}

export async function afterRenderSurvivor() {
  const weeks = allWeeks();
  const currentWeek = currentOpenWeek(weeks);
  // Only pull/display weeks that have actually started, so the grid doesn't
  // show 17 empty future columns in week 1.
  const activeWeeks = weeks.filter((w) => w.week <= currentWeek);

  const board = await loadBoard(activeWeeks);
  const status = await loadStatus();
  const rosterNames = await getRosterNames();
  renderForm(weeks, currentWeek, board, status, rosterNames);
  renderBoard(activeWeeks, board, status, rosterNames);
}

function usedTeamIds(board, participantName) {
  const slug = slugify(participantName);
  const used = new Set();
  for (const w of board) {
    if (!w.revealed) continue;
    for (const e of w.entries) {
      if (e.slug === slug && e.teamId) used.add(e.teamId);
    }
  }
  return used;
}

function isEliminated(status, participantName) {
  const slug = slugify(participantName);
  const s = status.find((s) => s.slug === slug);
  return !!(s && s.eliminated);
}

function renderForm(weeks, week, board, status, rosterNames) {
  const panel = document.getElementById("survivor-form-panel");
  const weekInfo = weeks.find((w) => w.week === week);

  const sortedTeams = [...NFL_TEAMS].sort((a, b) => a.name.localeCompare(b.name));
  const sortedRosterNames = [...(rosterNames || [])].sort((a, b) => a.localeCompare(b));

  const buildOptions = (excludeIds) =>
    sortedTeams
      .map(
        (t) =>
          `<option value="${t.id}" ${excludeIds.has(t.id) ? "disabled" : ""}>${t.name}${
            excludeIds.has(t.id) ? " — already used" : ""
          }</option>`
      )
      .join("");

  const deadlineStr = weekInfo.deadline.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });

  panel.innerHTML = `
    <h2 style="margin-top:0;color:var(--garnet);border:none;">Week ${week} Pick <span style="font-weight:400;font-size:0.75rem;color:var(--text-soft);">locks ${deadlineStr}</span></h2>
    <form class="survivor-form" id="pick-form">
      <div class="field">
        <label for="pick-name">What is your name?</label>
        <select id="pick-name" name="participantName" required>
          <option value="" disabled selected>Choose your name&hellip;</option>
          ${sortedRosterNames.map((n) => `<option value="${n}">${n}</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <label for="pick-team">Who is your pick?</label>
        <select id="pick-team" name="teamId" required>
          <option value="" disabled selected>Choose an NFL team&hellip;</option>
          ${buildOptions(new Set())}
        </select>
      </div>
      <button class="btn" type="submit">Lock In Pick</button>
    </form>
    <div class="form-msg" id="pick-msg"></div>
  `;

  document.getElementById("pick-name").addEventListener("change", (e) => {
    const name = e.target.value.trim();
    const msg = document.getElementById("pick-msg");
    const select = document.getElementById("pick-team");

    if (isEliminated(status, name)) {
      msg.textContent = "You've already been eliminated from Survivor League this season.";
      msg.className = "form-msg error";
      select.querySelectorAll("option").forEach((o) => (o.disabled = o.value !== ""));
      return;
    }
    msg.textContent = "";
    msg.className = "form-msg";
    const excluded = usedTeamIds(board, name);
    const current = select.value;
    select.innerHTML = `<option value="" disabled>Choose an NFL team&hellip;</option>${buildOptions(excluded)}`;
    if (current && !excluded.has(current)) select.value = current;
  });

  document.getElementById("pick-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = document.getElementById("pick-msg");
    msg.textContent = "Submitting...";
    msg.className = "form-msg";

    const participantName = document.getElementById("pick-name").value.trim();
    const teamId = document.getElementById("pick-team").value;
    const team = NFL_TEAMS.find((t) => t.id === teamId);
    const slug = slugify(participantName);

    if (isEliminated(status, participantName)) {
      msg.textContent = "You've already been eliminated from Survivor League this season.";
      msg.className = "form-msg error";
      return;
    }
    if (usedTeamIds(board, participantName).has(teamId)) {
      msg.textContent = `You already used the ${team.name} earlier this season. Pick a different team.`;
      msg.className = "form-msg error";
      return;
    }

    try {
      const batch = writeBatch(db);
      batch.set(
        doc(db, "survivorSubmissions", String(week), "entries", slug),
        { participantName, submittedAt: serverTimestamp() },
        { merge: true }
      );
      batch.set(
        doc(db, "survivorPicks", String(week), "entries", slug),
        { participantName, teamId, teamName: team.name, result: "pending", submittedAt: serverTimestamp() },
        { merge: true }
      );
      await batch.commit();

      msg.textContent = `Locked in the ${team.name} for Week ${week}. Good luck.`;
      msg.className = "form-msg success";

      const newBoard = await loadBoard(weeks.filter((w) => w.week <= week));
      const newStatus = await loadStatus();
      renderBoard(weeks.filter((w) => w.week <= week), newBoard, newStatus, rosterNames);
    } catch (err) {
      msg.textContent =
        err.code === "permission-denied"
          ? `Picks for Week ${week} are locked (past the Sunday noon CST deadline).`
          : err.message;
      msg.className = "form-msg error";
    }
  });
}

function renderBoard(weeks, board, status, rosterNames) {
  const el = document.getElementById("survivor-board");

  // The board always shows the full league roster (not just people who've
  // picked yet), so it never looks empty at the start of the season.
  const names = new Map(); // slug -> displayName
  for (const displayName of rosterNames || []) {
    names.set(slugify(displayName), displayName);
  }
  for (const w of board) {
    for (const e of w.entries) {
      if (!names.has(e.slug)) names.set(e.slug, e.participantName);
    }
  }
  for (const s of status) {
    if (!names.has(s.slug)) names.set(s.slug, s.displayName);
  }

  if (!names.size) {
    el.innerHTML = `<div class="panel"><p>No picks submitted yet this season. Be the first &mdash; fill out the form above.</p></div>`;
    return;
  }

  const statusBySlug = new Map(status.map((s) => [s.slug, s]));

  const sortedSlugs = [...names.keys()].sort((a, b) => {
    const eliminatedA = statusBySlug.get(a)?.eliminated ? 1 : 0;
    const eliminatedB = statusBySlug.get(b)?.eliminated ? 1 : 0;
    if (eliminatedA !== eliminatedB) return eliminatedA - eliminatedB; // survivors first
    return names.get(a).localeCompare(names.get(b));
  });

  const headerCells = weeks.map((w) => `<th>Week ${w.week}</th>`).join("");

  const rows = sortedSlugs
    .map((slug) => {
      const displayName = names.get(slug);
      const st = statusBySlug.get(slug);
      const eliminatedWeek = st && st.eliminated ? st.eliminatedWeek : null;

      const cells = weeks
        .map((w) => {
          const boardWeek = board.find((b) => b.week === w.week);
          const entry = boardWeek?.entries.find((e) => e.slug === slug);

          if (eliminatedWeek && w.week > eliminatedWeek) {
            return `<td class="pick-dnp">DNP</td>`;
          }
          if (!entry) {
            // Missed the deadline entirely - the rulebook treats a missed
            // pick as an automatic elimination for that week.
            return boardWeek?.revealed ? `<td class="pick-dnp">DNP</td>` : `<td class="pick-empty">&mdash;</td>`;
          }
          if (!boardWeek.revealed) {
            return `<td class="pick-hidden">Submitted</td>`;
          }
          const cls = eliminatedWeek === w.week ? "pick-loss" : "pick-yellow";
          return `<td class="${cls}">${entry.teamName || "&mdash;"}</td>`;
        })
        .join("");

      return `<tr class="${eliminatedWeek ? "eliminated-row" : ""}"><td class="name-cell">${displayName}${
        eliminatedWeek ? ' <span style="font-size:0.7rem;color:var(--red);">(out Wk ' + eliminatedWeek + ")</span>" : ""
      }</td>${cells}</tr>`;
    })
    .join("");

  el.innerHTML = `
    <div class="panel survivor-grid-wrap">
      <table class="survivor-grid">
        <thead><tr><th>Name</th>${headerCells}</tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <p style="font-size:0.78rem;color:var(--text-soft);">
      <span style="color:#8a6d1d;font-weight:700;">Submitted</span> = pick locked in, hidden until Sunday noon CST &middot;
      <span style="color:#8a6d1d;font-weight:700;">Yellow</span> = live pick &middot;
      <span style="color:var(--red);font-weight:700;">Red</span> = eliminated (loss or DNP)
    </p>
  `;
}
