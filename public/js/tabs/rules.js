import { RULES_ARTICLES } from "../rulesContent.js";

function currentArticleId() {
  const parts = (location.hash || "").replace("#", "").split("/");
  const sub = parts[1];
  return RULES_ARTICLES.some((a) => a.id === sub) ? sub : RULES_ARTICLES[0].id;
}

export function renderRules() {
  const activeId = currentArticleId();
  const active = RULES_ARTICLES.find((a) => a.id === activeId);

  const tocHtml = RULES_ARTICLES.map(
    (a) =>
      `<a href="#rules/${a.id}" class="${a.id === activeId ? "active" : ""}">${
        a.number ? `Art. ${a.number} &mdash; ` : ""
      }${a.title}</a>`
  ).join("");

  return `
    <h1>League Rules</h1>
    <p class="page-lede">The official Alphas Fantasy Football constitution.</p>
    <div class="rules-layout">
      <nav class="rules-toc">${tocHtml}</nav>
      <div class="rules-content">
        <div class="panel rules-article">
          <h2>${active.number ? `Article ${active.number}. ` : ""}${active.title}</h2>
          ${active.html}
        </div>
      </div>
    </div>
  `;
}
