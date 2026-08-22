import { doc, getDoc, setDoc, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
import { db, auth, ADMIN_EMAIL } from "../firebase-init.js";
import { DEFAULT_TEAMS } from "../data.js";

const DUES_AMOUNT = 55;

function slugify(name) {
  return String(name || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function escapeAttr(s) {
  return String(s || "").replace(/"/g, "&quot;");
}

function rowHtml(name, p, isAdmin) {
  const slug = slugify(name);
  const paid = !!(p && p.paid);
  const notes = (p && p.notes) || "";
  const notesCell = isAdmin
    ? `<input type="text" class="notes-edit" data-slug="${slug}" value="${escapeAttr(notes)}" placeholder="Add a note&hellip;" />`
    : notes;
  return `
    <tr>
      <td>${name}</td>
      <td>$${DUES_AMOUNT.toFixed(2)}</td>
      <td><span class="status-pill ${paid ? "paid" : "unpaid"}">${paid ? "Paid" : "Not Paid"}</span></td>
      <td>${notesCell}</td>
    </tr>
  `;
}

export async function renderPayments() {
  return `
    <h1>Payment Tracker</h1>
    <p class="page-lede">Who's paid their $${DUES_AMOUNT} dues this season.</p>
    <div class="panel" id="payments-panel"><div class="loading">Loading...</div></div>
  `;
}

async function loadRows() {
  const teamsSnap = await getDoc(doc(db, "publicConfig", "teams"));
  const teams = (teamsSnap.exists() && teamsSnap.data().teams) || DEFAULT_TEAMS;
  const owners = [...new Set(teams.map((t) => t.owner))].sort((a, b) => a.localeCompare(b));

  const paymentsSnap = await getDocs(collection(db, "payments"));
  const paymentsBySlug = new Map(paymentsSnap.docs.map((d) => [d.id, d.data()]));

  return owners.map((name) => ({ name, p: paymentsBySlug.get(slugify(name)) }));
}

function draw(rows, isAdmin) {
  const panel = document.getElementById("payments-panel");
  if (!panel) return;

  const rowsHtml = rows.map(({ name, p }) => rowHtml(name, p, isAdmin)).join("");
  const noteHint = isAdmin
    ? `<p style="font-size:0.78rem;color:var(--text-soft);margin:8px 0 0;">Signed in as commissioner &mdash; click any note to edit, it saves automatically.</p>`
    : "";

  panel.innerHTML = `
    <table class="simple">
      <thead>
        <tr><th>Name</th><th>Dues Owed</th><th>Status</th><th>Notes</th></tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
    ${noteHint}
    <div class="form-msg" id="payments-notes-msg"></div>
  `;

  if (!isAdmin) return;

  panel.querySelectorAll(".notes-edit").forEach((input) => {
    let saveTimer = null;
    const save = async () => {
      const slug = input.dataset.slug;
      const row = rows.find((r) => slugify(r.name) === slug);
      const msg = document.getElementById("payments-notes-msg");
      try {
        await setDoc(doc(db, "payments", slug), { displayName: row.name, notes: input.value.trim() }, { merge: true });
        if (msg) {
          msg.textContent = "Note saved.";
          msg.className = "form-msg success";
        }
      } catch (err) {
        if (msg) {
          msg.textContent = err.message;
          msg.className = "form-msg error";
        }
      }
    };
    input.addEventListener("blur", save);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        input.blur();
      }
    });
    input.addEventListener("input", () => {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(save, 1200);
    });
  });
}

export async function afterRenderPayments() {
  const rows = await loadRows();
  onAuthStateChanged(auth, (user) => {
    const isAdmin = !!(user && user.email === ADMIN_EMAIL);
    draw(rows, isAdmin);
  });
}
