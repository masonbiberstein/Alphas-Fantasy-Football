import { renderHome } from "./tabs/home.js";
import { renderSurvivor, afterRenderSurvivor } from "./tabs/survivor.js";
import { renderSeason } from "./tabs/season.js";
import { renderPlayoffs, afterRenderPlayoffs } from "./tabs/playoffs.js";
import { renderMatchup, afterRenderMatchup } from "./tabs/matchup.js";
import { renderRecordBook, afterRenderRecordBook } from "./tabs/recordbook.js";
import { renderPlayerProfiles, afterRenderPlayerProfiles } from "./tabs/playerprofiles.js";
import { renderRules } from "./tabs/rules.js";
import { renderPayments, afterRenderPayments } from "./tabs/payments.js";
import { renderAdmin, afterRenderAdmin } from "./tabs/admin.js";

const routes = {
  home: { render: renderHome },
  survivor: { render: renderSurvivor, after: afterRenderSurvivor },
  season: { render: renderSeason },
  playoffs: { render: renderPlayoffs, after: afterRenderPlayoffs },
  matchup: { render: renderMatchup, after: afterRenderMatchup },
  recordbook: { render: renderRecordBook, after: afterRenderRecordBook },
  playerprofiles: { render: renderPlayerProfiles, after: afterRenderPlayerProfiles },
  rules: { render: renderRules },
  payments: { render: renderPayments, after: afterRenderPayments },
  admin: { render: renderAdmin, after: afterRenderAdmin },
};

// Tabs that live behind the "More" button on mobile rather than the bottom bar.
const OVERFLOW_TABS = new Set(["playoffs", "playerprofiles", "rules", "payments", "admin"]);

const app = document.getElementById("app");
const navLinks = document.querySelectorAll("[data-tab]");
const moreBtn = document.getElementById("more-btn");
const moreSheet = document.getElementById("more-sheet");

function setActive(hash) {
  navLinks.forEach((a) => a.classList.toggle("active", a.dataset.tab === hash));
  // The "More" button reads as active whenever an overflow tab is showing.
  if (moreBtn) moreBtn.classList.toggle("active", OVERFLOW_TABS.has(hash));
}

async function route() {
  const fullHash = (location.hash || "#home").replace("#", "");
  const hash = fullHash.split("/")[0];
  const entry = routes[hash] || routes.home;

  // A matchup page lives under Playoff Brackets in the nav.
  setActive(hash === "matchup" ? "playoffs" : hash);
  closeMore();

  app.innerHTML = '<div class="loading">Loading...</div>';
  try {
    app.innerHTML = await entry.render();
    if (entry.after) await entry.after();
  } catch (err) {
    console.error(err);
    app.innerHTML = `<div class="panel"><p>Something went wrong loading this tab: ${err.message}</p></div>`;
  }
  // App-like: start each screen at the top.
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

// --- "More" sheet (mobile) ---------------------------------------------------

function openMore() {
  if (!moreSheet) return;
  moreSheet.hidden = false;
  // next frame so the transition runs
  requestAnimationFrame(() => moreSheet.classList.add("open"));
  moreBtn?.setAttribute("aria-expanded", "true");
}
function closeMore() {
  if (!moreSheet || moreSheet.hidden) return;
  moreSheet.classList.remove("open");
  moreBtn?.setAttribute("aria-expanded", "false");
  setTimeout(() => {
    moreSheet.hidden = true;
  }, 200);
}

if (moreBtn) {
  moreBtn.addEventListener("click", () => {
    moreSheet.hidden || !moreSheet.classList.contains("open") ? openMore() : closeMore();
  });
}
if (moreSheet) {
  moreSheet.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-more]") || e.target.closest(".more-item")) closeMore();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMore();
});

window.addEventListener("hashchange", route);
route();
