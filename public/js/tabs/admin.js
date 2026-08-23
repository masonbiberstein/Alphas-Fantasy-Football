import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
import {
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { db, auth, ADMIN_EMAIL } from "../firebase-init.js";
import { DEFAULT_TEAMS } from "../data.js";
import { DEFAULT_RECORD_BOOK } from "../recordBookDefaults.js";
import { getAllSleeperUsers, loadOwnerMap, saveOwnerMap } from "../sleeper.js";
import { resolveBracket, allSeedSlots, seedLabel, placeLabel, placeOffset, BRACKET_WEEKS } from "../bracketEngine.js";

function slugify(name) {
  return String(name || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function renderAdmin() {
  return `
    <h1>Commissioner</h1>
    <p class="page-lede">Sign in to edit the team roster, record Survivor results, manage dues, and build out the playoff brackets.</p>
    <div id="admin-root"><div class="loading">Checking sign-in...</div></div>
  `;
}

export function afterRenderAdmin() {
  onAuthStateChanged(auth, (user) => {
    if (user && user.email === ADMIN_EMAIL) {
      renderAdminPanel(user);
    } else {
      renderSignIn();
    }
  });
}

function renderSignIn() {
  const root = document.getElementById("admin-root");
  root.innerHTML = `
    <div class="panel">
      <p>Sign in with the commissioner account (Firebase console &rarr; Authentication &rarr; add this as an Email/Password user first, one time).</p>
      <form class="survivor-form" id="signin-form">
        <div class="field"><label>Email</label><input id="signin-email" type="email" value="${ADMIN_EMAIL}" required /></div>
        <div class="field"><label>Password</label><input id="signin-password" type="password" required /></div>
        <button class="btn" type="submit">Sign In</button>
      </form>
      <div class="form-msg" id="signin-msg"></div>
    </div>
  `;

  document.getElementById("signin-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = document.getElementById("signin-msg");
    msg.textContent = "Signing in...";
    msg.className = "form-msg";
    try {
      await signInWithEmailAndPassword(
        auth,
        document.getElementById("signin-email").value.trim(),
        document.getElementById("signin-password").value
      );
    } catch (err) {
      msg.textContent = err.message;
      msg.className = "form-msg error";
    }
  });
}

async function renderAdminPanel(user) {
  const root = document.getElementById("admin-root");
  const teamsSnap = await getDoc(doc(db, "publicConfig", "teams"));
  const teams = (teamsSnap.exists() && teamsSnap.data().teams) || DEFAULT_TEAMS;

  root.innerHTML = `
    <div class="panel">
      Signed in as <strong>${user.email}</strong>
      &nbsp;<button class="btn secondary" id="btn-signout" style="padding:4px 12px;">Sign Out</button>
    </div>

    <div class="panel admin-section">
      <h2 style="margin-top:0;border:none;color:var(--garnet);">1. Team Roster</h2>
      <p>One row per fantasy team. Edit names/owners/divisions as needed (e.g. at the start of a new season), then save.</p>
      <div id="team-rows"></div>
      <p><button class="btn secondary" id="btn-add-team" type="button">+ Add Team</button>
      <button class="btn" id="btn-save-teams">Save Roster</button></p>
      <div class="form-msg" id="msg-teams"></div>
    </div>

    <div class="panel admin-section">
      <h2 style="margin-top:0;border:none;color:var(--garnet);">2. Sleeper Member Mapping</h2>
      <p>Links each Sleeper account to the real league member so their live team ties back to their Record Book history. Seeded automatically where the handle or team name was an obvious match &mdash; confirm or correct the rest as people join. Pick an existing name or type a new one.</p>
      <div id="sleeper-map-editor"><div class="loading">Loading Sleeper members...</div></div>
    </div>

    <div class="panel admin-section">
      <h2 style="margin-top:0;border:none;color:var(--garnet);">3. Record a Survivor Result</h2>
      <p>After games finish, mark each pick win/loss. A loss eliminates that person for the season.</p>
      <div class="admin-grid">
        <label>Week <input id="res-week" type="number" min="1" /></label>
        <label>Participant name <input id="res-name" placeholder="as entered when they picked" /></label>
        <label>Result
          <select id="res-result">
            <option value="win">Win</option>
            <option value="loss">Loss</option>
            <option value="tie">Tie</option>
            <option value="pending">Pending</option>
          </select>
        </label>
      </div>
      <p><button class="btn" id="btn-save-result">Save Result</button></p>
      <div class="form-msg" id="msg-result"></div>
    </div>

    <div class="panel admin-section">
      <h2 style="margin-top:0;border:none;color:var(--garnet);">4. Payment Tracker</h2>
      <p>One row per person on the roster. $55 dues, mark paid/not paid, add a note if needed.</p>
      <div id="payment-editor"></div>
    </div>

    <div class="panel admin-section">
      <h2 style="margin-top:0;border:none;color:var(--garnet);">5. Playoff Brackets &mdash; Winner's Bracket</h2>
      <p>Assign who holds each seed (AFC/NFC 1-6), then enter each game's score as it's played. The rest of the bracket &mdash; and the final 1st-12th standings &mdash; fills in on its own. This is what shows up live on the public Playoff Brackets tab.</p>
      <div id="bracket-editor-winners"></div>
    </div>

    <div class="panel admin-section">
      <h2 style="margin-top:0;border:none;color:var(--garnet);">6. Playoff Brackets &mdash; Loser's Bracket</h2>
      <p>Same idea, for seeds AFC/NFC 7-12 &mdash; determines final places 13th-24th.</p>
      <div id="bracket-editor-losers"></div>
    </div>
  `;

  document.getElementById("btn-signout").addEventListener("click", () => signOut(auth));

  const owners = [...new Set(teams.map((t) => t.owner))].sort((a, b) => a.localeCompare(b));
  mountBracketEditor("bracket-editor-winners", "winners", owners);
  mountBracketEditor("bracket-editor-losers", "losers", owners);

  renderTeamRows(teams);
  document.getElementById("btn-add-team").addEventListener("click", () => {
    addTeamRow({ id: "", name: "", owner: "", conference: "AFC", division: "AFC Division 1" });
  });

  document.getElementById("btn-save-teams").addEventListener("click", async () => {
    const msg = document.getElementById("msg-teams");
    try {
      const rows = [...document.querySelectorAll(".team-row")];
      const newTeams = rows.map((row) => ({
        id: row.querySelector(".t-id").value.trim() || slugify(row.querySelector(".t-name").value) + "-" + Math.random().toString(36).slice(2, 6),
        name: row.querySelector(".t-name").value.trim(),
        owner: row.querySelector(".t-owner").value.trim(),
        conference: row.querySelector(".t-conf").value,
        division: row.querySelector(".t-div").value.trim(),
      }));
      if (newTeams.some((t) => !t.name || !t.owner || !t.division)) {
        throw new Error("Every team needs a name, owner, and division.");
      }
      await setDoc(doc(db, "publicConfig", "teams"), { teams: newTeams });
      msg.textContent = `Saved ${newTeams.length} teams.`;
      msg.className = "form-msg success";
    } catch (err) {
      msg.textContent = err.message;
      msg.className = "form-msg error";
    }
  });

  document.getElementById("btn-save-result").addEventListener("click", async () => {
    const msg = document.getElementById("msg-result");
    try {
      const week = Number(document.getElementById("res-week").value);
      const result = document.getElementById("res-result").value;
      const name = document.getElementById("res-name").value.trim();
      if (!week || !name) throw new Error("Enter a week and participant name.");
      const slug = slugify(name);

      await setDoc(doc(db, "survivorPicks", String(week), "entries", slug), { result }, { merge: true });

      if (result === "loss") {
        await setDoc(doc(db, "survivorStatus", slug), { displayName: name, eliminated: true, eliminatedWeek: week }, { merge: true });
      } else {
        await setDoc(doc(db, "survivorStatus", slug), { displayName: name, eliminated: false, eliminatedWeek: null }, { merge: true });
      }

      msg.textContent = "Result saved.";
      msg.className = "form-msg success";
    } catch (err) {
      msg.textContent = err.message;
      msg.className = "form-msg error";
    }
  });

  mountPaymentEditor(teams);
  mountSleeperMapEditor();
}

// Union of everyone who could be a canonical owner: the current roster plus
// every name that appears anywhere in the historical Record Book. Powers the
// mapping picker so a Sleeper account can be tied to a returning member, a
// former member, or a brand-new name typed in fresh.
function canonicalOwnerNames() {
  const names = new Set();
  DEFAULT_TEAMS.forEach((t) => t.owner && names.add(t.owner));
  (DEFAULT_RECORD_BOOK.allTimeStats || []).forEach((r) => r.owner && names.add(r.owner));
  return [...names].sort((a, b) => a.localeCompare(b));
}

async function mountSleeperMapEditor() {
  const container = document.getElementById("sleeper-map-editor");
  let users = [];
  let map = {};
  try {
    [users, map] = await Promise.all([getAllSleeperUsers(), loadOwnerMap({ force: true })]);
  } catch (err) {
    container.innerHTML = `<p class="form-msg error">Couldn't reach Sleeper: ${err.message}</p>`;
    return;
  }

  if (!users.length) {
    container.innerHTML = `<p class="page-lede" style="margin:0;">No one has joined the Sleeper leagues yet. Members will show up here as they claim their teams.</p>`;
    return;
  }

  const options = canonicalOwnerNames()
    .map((n) => `<option value="${n.replace(/"/g, "&quot;")}"></option>`)
    .join("");

  const rows = users
    .map((u) => {
      const teamsList = u.leagues
        .map((l) => `${l.teamName || "(no team name)"} <span class="map-league">${l.conference}</span>`)
        .join(", ");
      const initials = String(u.displayName || "?")
        .split(/\s+/)
        .map((w) => w[0])
        .filter(Boolean)
        .slice(0, 2)
        .join("")
        .toUpperCase();
      const avatar = u.avatarUrl
        ? `<img class="map-avatar" src="${u.avatarUrl}" alt="" />`
        : `<span class="map-avatar map-avatar-fallback">${initials}</span>`;
      const current = map[u.ownerId] || "";
      return `
        <tr data-owner-id="${u.ownerId}">
          <td class="map-account">
            ${avatar}
            <span class="map-handle">
              <strong>${u.displayName || "(unknown)"}</strong>
              <span class="map-teams">${teamsList}</span>
            </span>
          </td>
          <td class="map-arrow">&rarr;</td>
          <td>
            <input class="map-name" list="canonical-owner-list"
              value="${String(current).replace(/"/g, "&quot;")}"
              placeholder="League member name" />
          </td>
        </tr>`;
    })
    .join("");

  const mappedCount = users.filter((u) => map[u.ownerId]).length;

  container.innerHTML = `
    <datalist id="canonical-owner-list">${options}</datalist>
    <p class="map-summary">${mappedCount} of ${users.length} Sleeper accounts linked.</p>
    <table class="simple map-table">
      <thead><tr><th>Sleeper account</th><th></th><th>League member</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p style="margin-top:14px;"><button class="btn" id="btn-save-map">Save Mapping</button></p>
    <div class="form-msg" id="msg-map"></div>
  `;

  document.getElementById("btn-save-map").addEventListener("click", async () => {
    const msg = document.getElementById("msg-map");
    msg.textContent = "Saving...";
    msg.className = "form-msg";
    try {
      const newMap = {};
      container.querySelectorAll("tbody tr").forEach((row) => {
        const name = row.querySelector(".map-name").value.trim();
        if (name) newMap[row.dataset.ownerId] = name;
      });
      await saveOwnerMap(newMap);
      msg.textContent = `Saved ${Object.keys(newMap).length} mappings. Live pages update on next load.`;
      msg.className = "form-msg success";
    } catch (err) {
      msg.textContent = err.message;
      msg.className = "form-msg error";
    }
  });
}

async function mountPaymentEditor(teams) {
  const container = document.getElementById("payment-editor");
  const owners = [...new Set(teams.map((t) => t.owner))].sort((a, b) => a.localeCompare(b));

  const paymentsSnap = await getDocs(collection(db, "payments"));
  const paymentsBySlug = new Map(paymentsSnap.docs.map((d) => [d.id, d.data()]));

  const rowsHtml = owners
    .map((name) => {
      const slug = slugify(name);
      const p = paymentsBySlug.get(slug) || {};
      return `
        <tr data-slug="${slug}" data-name="${name}">
          <td>${name}</td>
          <td>$55.00</td>
          <td>
            <select class="pay-status">
              <option value="false" ${!p.paid ? "selected" : ""}>Not Paid</option>
              <option value="true" ${p.paid ? "selected" : ""}>Paid</option>
            </select>
          </td>
          <td><input class="pay-notes" value="${(p.notes || "").replace(/"/g, "&quot;")}" placeholder="optional" /></td>
        </tr>
      `;
    })
    .join("");

  container.innerHTML = `
    <table class="simple">
      <thead><tr><th>Name</th><th>Dues Owed</th><th>Status</th><th>Notes</th></tr></thead>
      <tbody>${rowsHtml}</tbody>
    </table>
    <p style="margin-top:14px;"><button class="btn" id="btn-save-payments">Save All</button></p>
    <div class="form-msg" id="msg-payments"></div>
  `;

  document.getElementById("btn-save-payments").addEventListener("click", async () => {
    const msg = document.getElementById("msg-payments");
    msg.textContent = "Saving...";
    msg.className = "form-msg";
    try {
      const rows = [...container.querySelectorAll("tbody tr")];
      await Promise.all(
        rows.map((row) =>
          setDoc(doc(db, "payments", row.dataset.slug), {
            displayName: row.dataset.name,
            paid: row.querySelector(".pay-status").value === "true",
            notes: row.querySelector(".pay-notes").value.trim(),
          })
        )
      );
      msg.textContent = "Saved.";
      msg.className = "form-msg success";
    } catch (err) {
      msg.textContent = err.message;
      msg.className = "form-msg error";
    }
  });
}

function renderTeamRows(teams) {
  const container = document.getElementById("team-rows");
  container.innerHTML = "";
  teams.forEach(addTeamRow);
}

function addTeamRow(team) {
  const container = document.getElementById("team-rows");
  const row = document.createElement("div");
  row.className = "admin-grid team-row";
  row.style.marginBottom = "8px";
  row.style.paddingBottom = "8px";
  row.style.borderBottom = "1px solid #e5ddc8";
  row.innerHTML = `
    <input class="t-id" type="hidden" value="${team.id || ""}" />
    <label>Team name <input class="t-name" value="${team.name || ""}" /></label>
    <label>Owner <input class="t-owner" value="${team.owner || ""}" /></label>
    <label>Conference
      <select class="t-conf">
        <option value="AFC" ${team.conference === "AFC" ? "selected" : ""}>AFC</option>
        <option value="NFC" ${team.conference === "NFC" ? "selected" : ""}>NFC</option>
      </select>
    </label>
    <label>Division <input class="t-div" value="${team.division || ""}" /></label>
    <label>&nbsp;<button type="button" class="btn secondary remove-team" style="padding:6px 10px;">Remove</button></label>
  `;
  row.querySelector(".remove-team").addEventListener("click", () => row.remove());
  container.appendChild(row);
}

async function mountBracketEditor(containerId, bracketId, owners) {
  const container = document.getElementById(containerId);
  const snap = await getDoc(doc(db, "brackets", bracketId));
  const saved = snap.exists() ? snap.data() : {};
  const state = {
    seeds: { ...(saved.seeds || {}) },
    games: JSON.parse(JSON.stringify(saved.games || {})),
  };

  function gameBoxHtml(g) {
    const nameA = g.teamA ? g.teamA.name : "TBD";
    const nameB = g.teamB ? g.teamB.name : "TBD";
    const enabled = !!(g.teamA && g.teamB);
    const winA = g.winner && g.teamA && g.winner.seedKey === g.teamA.seedKey;
    const winB = g.winner && g.teamB && g.winner.seedKey === g.teamB.seedKey;
    const placeStr = g.places
      ? ` <span class="bracket-game-place">(${placeLabel(g.places[0] + placeOffset(bracketId))}/${placeLabel(
          g.places[1] + placeOffset(bracketId)
        )})</span>`
      : "";
    return `
      <div class="bracket-game-box ${enabled ? "" : "pending"}">
        <div class="bracket-game-id">${g.id}${placeStr}</div>
        <div class="bracket-game-team ${winA ? "winner" : ""}">
          <span>${nameA}</span>
          <input type="text" inputmode="decimal" data-game="${g.id}" data-side="A" value="${g.scoreA}" placeholder="score" ${enabled ? "" : "disabled"} />
        </div>
        <div class="bracket-game-team ${winB ? "winner" : ""}">
          <span>${nameB}</span>
          <input type="text" inputmode="decimal" data-game="${g.id}" data-side="B" value="${g.scoreB}" placeholder="score" ${enabled ? "" : "disabled"} />
        </div>
      </div>
    `;
  }

  function draw() {
    const resolved = resolveBracket(state.seeds, state.games, bracketId);

    const seedRowsHtml = allSeedSlots()
      .map(
        ({ conf, pos, key }) => `
        <label class="bracket-seed-field">
          ${seedLabel(bracketId, conf, pos)}
          <select data-seed="${key}">
            <option value="">&mdash;</option>
            ${owners.map((o) => `<option value="${o}" ${state.seeds[key] === o ? "selected" : ""}>${o}</option>`).join("")}
          </select>
        </label>
      `
      )
      .join("");

    const weekColsHtml = BRACKET_WEEKS.map(
      (wk) => `
        <div class="bracket-week-col">
          <div class="bracket-round-title">Week ${wk}</div>
          ${resolved.games
            .filter((g) => g.week === wk)
            .map(gameBoxHtml)
            .join("")}
        </div>
      `
    ).join("");

    const standingsHtml = resolved.standings.length
      ? `<table class="simple"><thead><tr><th>Place</th><th>Owner</th></tr></thead><tbody>${resolved.standings
          .map((s) => `<tr><td>${placeLabel(s.place)}</td><td>${s.name}</td></tr>`)
          .join("")}</tbody></table>`
      : `<p class="page-lede" style="margin:0;">Standings fill in here once games are scored.</p>`;

    container.innerHTML = `
      <p style="font-size:0.82rem;font-weight:700;color:var(--text-soft);text-transform:uppercase;letter-spacing:0.04em;margin-bottom:8px;">Starting Position (Seeds)</p>
      <div class="bracket-seed-grid">${seedRowsHtml}</div>
      <div class="bracket-editor-scroll"><div class="bracket-week-grid">${weekColsHtml}</div></div>
      <h3 style="margin:18px 0 8px;color:var(--navy);font-size:0.95rem;">Final Standings</h3>
      ${standingsHtml}
      <p style="margin-top:14px;"><button type="button" class="btn" id="${containerId}-save">Save Bracket</button></p>
      <div class="form-msg" id="${containerId}-msg"></div>
    `;

    container.querySelectorAll("select[data-seed]").forEach((sel) => {
      sel.addEventListener("change", () => {
        state.seeds[sel.dataset.seed] = sel.value;
        draw();
      });
    });
    container.querySelectorAll("input[data-game]").forEach((input) => {
      input.addEventListener("change", () => {
        const gid = input.dataset.game;
        const field = input.dataset.side === "A" ? "scoreA" : "scoreB";
        state.games[gid] = state.games[gid] || {};
        state.games[gid][field] = input.value;
        draw();
      });
    });
    document.getElementById(`${containerId}-save`).addEventListener("click", async () => {
      const msg = document.getElementById(`${containerId}-msg`);
      msg.textContent = "Saving...";
      msg.className = "form-msg";
      try {
        await setDoc(doc(db, "brackets", bracketId), { seeds: state.seeds, games: state.games });
        msg.textContent = "Bracket saved.";
        msg.className = "form-msg success";
      } catch (err) {
        msg.textContent = err.message;
        msg.className = "form-msg error";
      }
    });
  }

  draw();
}
