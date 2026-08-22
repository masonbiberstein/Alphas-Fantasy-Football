import { renderHome } from "./tabs/home.js";
import { renderSurvivor, afterRenderSurvivor } from "./tabs/survivor.js";
import { renderSeason } from "./tabs/season.js";
import { renderPlayoffs, afterRenderPlayoffs } from "./tabs/playoffs.js";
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
  recordbook: { render: renderRecordBook, after: afterRenderRecordBook },
  playerprofiles: { render: renderPlayerProfiles, after: afterRenderPlayerProfiles },
  rules: { render: renderRules },
  payments: { render: renderPayments, after: afterRenderPayments },
  admin: { render: renderAdmin, after: afterRenderAdmin },
};

const app = document.getElementById("app");
const tabLinks = document.querySelectorAll("#tabs a");

async function route() {
  const fullHash = (location.hash || "#home").replace("#", "");
  const hash = fullHash.split("/")[0];
  const entry = routes[hash] || routes.home;

  tabLinks.forEach((a) => a.classList.toggle("active", a.dataset.tab === hash));

  app.innerHTML = '<div class="loading">Loading...</div>';
  try {
    app.innerHTML = await entry.render();
    if (entry.after) await entry.after();
  } catch (err) {
    console.error(err);
    app.innerHTML = `<div class="panel"><p>Something went wrong loading this tab: ${err.message}</p></div>`;
  }
}

window.addEventListener("hashchange", route);
route();
