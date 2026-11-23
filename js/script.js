// ===== Settings =====
const GITHUB_USER = "xcwezr";

const $ = (id) => document.getElementById(id);

// localStorage can throw in private windows or when storage is blocked,
// so every read and write goes through these helpers.
function load(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}
function save(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* the site still works, it just forgets */ }
}
function remove(key) {
  try { localStorage.removeItem(key); } catch (e) { /* nothing stored, nothing to remove */ }
}

// ===== Language (English / Arabic) =====
// The saved language is already applied to <html lang dir> by the small script in <head>,
// so the layout direction is right before anything paints.
let lang = load("lang") === "ar" ? "ar" : "en";

// t("key", { name: "Saad" }) returns the text for the current language, with any
// {placeholders} filled in. A key missing in Arabic falls back to English, and a key
// missing everywhere shows the key itself, so a gap is visible instead of blank.
function t(key, vars = {}) {
  const text = TRANSLATIONS[lang][key] ?? TRANSLATIONS.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? vars[name] : match));
}

// A project field in the current language, falling back to English.
function local(project, field) {
  return (lang === "ar" && project.ar && project.ar[field]) || project[field];
}

// Locale for dates and sorting. Arabic uses the Gregorian calendar and Western digits,
// so dates read the same as in the project years.
const locale = () => (lang === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB");

// Fills every static element marked in index.html:
// data-i18n (text), data-i18n-placeholder, data-i18n-aria (aria-label), data-i18n-alt.
function applyStaticText() {
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
  document.title = t("page.title");
  document.querySelector('meta[name="description"]').content = t("page.description");
}

const langToggle = $("langToggle");

// Switches the whole page without a reload: direction, static text, and every part
// that is built by JavaScript. Each render function reads the current language itself.
function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  // The button shows the OTHER language, written in that language, so its reader can find it
  langToggle.textContent = t("lang.switchTo");
  langToggle.lang = lang === "ar" ? "en" : "ar";
  langToggle.setAttribute("aria-label", t("lang.switchLabel"));

  applyStaticText();
  updateGreeting();
  updateThemeButton();
  renderProjects();
  renderRepos();
  refreshForm();
  updateVisitInfo();
  $("year").textContent = t("footer.copyright", { year: new Date().getFullYear() });
}

langToggle.addEventListener("click", () => {
  setLanguage(lang === "ar" ? "en" : "ar");
  save("lang", lang);
});

// ===== Greeting =====
// Time of day, plus the visitor's name if they sent a message before.
// When a name is stored, a "Forget my name" button appears so the visitor can clear it.
function updateGreeting() {
  const hour = new Date().getHours();
  let key = "greeting.evening";
  if (hour < 12) key = "greeting.morning";
  else if (hour < 17) key = "greeting.afternoon";

  const visitor = load("visitorName");
  $("greeting").textContent = visitor
    ? t("greeting.withName", { greeting: t(key), name: visitor })
    : t("greeting.plain", { greeting: t(key) });
  $("remembered").hidden = !visitor;
}

$("forgetMe").addEventListener("click", () => {
  remove("visitorName");
  updateGreeting();
});

// ===== Theme toggle =====
// The saved theme is already applied by the small script in <head>.
// If nothing is saved yet, follow the visitor's system setting.
const themeToggle = $("themeToggle");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
let theme = load("theme") || (systemDark ? "dark" : "light");

function updateThemeButton() {
  themeToggle.textContent = theme === "dark" ? t("theme.toLight") : t("theme.toDark");
}

function setTheme(next) {
  theme = next;
  document.documentElement.setAttribute("data-theme", theme);
  updateThemeButton();
}

themeToggle.addEventListener("click", () => {
  setTheme(theme === "dark" ? "light" : "dark");
  save("theme", theme);
});

// ===== Projects: filter, live search, sort, expand =====
const list = $("projectList");
const search = $("projectSearch");
const sortSelect = $("projectSort");
const chips = document.querySelectorAll(".chip");
const count = $("projectCount");
const empty = $("projectEmpty");

const FILTERS = [...chips].map((c) => c.dataset.filter); // ["all", "java", "web", "team"]
const dateValue = (p) => p.year * 12 + (p.month || 0); // months since year 0, so 2025-03 > 2025-01
const byTitle = (a, b) => local(a, "title").localeCompare(local(b, "title"), lang);
const SORTS = {
  newest: (a, b) => dateValue(b) - dateValue(a) || byTitle(a, b),
  oldest: (a, b) => dateValue(a) - dateValue(b) || byTitle(a, b),
  az: (a, b) => byTitle(a, b),
  za: (a, b) => byTitle(b, a)
};

// The chosen filter and sort are saved as one JSON object, so a returning visitor sees the
// list the way they left it. Stored values are checked against the allowed ones, because
// old or hand-edited data in localStorage must never break the page.
function loadView() {
  let saved = {};
  try { saved = JSON.parse(load("projectView")) || {}; } catch (e) { /* bad JSON, use defaults */ }
  return {
    filter: FILTERS.includes(saved.filter) ? saved.filter : "all",
    sort: Object.hasOwn(SORTS, saved.sort) ? saved.sort : "newest"
  };
}

const view = loadView();
let activeFilter = view.filter;
sortSelect.value = view.sort;
chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === activeFilter)));

function saveView() {
  save("projectView", JSON.stringify({ filter: activeFilter, sort: sortSelect.value }));
}

// Remembers which project cards are open, so switching language does not close them
const openProjects = new Set();

function projectCard(project, index) {
  const card = document.createElement("article");
  card.className = "project";
  card.style.setProperty("--i", index); // used by the CSS entrance delay

  const detailsId = `details-${PROJECTS.indexOf(project)}`;
  card.innerHTML = `
    <p class="year">${project.year}</p>
    <div>
      <h3></h3>
      <p class="summary"></p>
      <p class="meta"></p>
      <button type="button" class="more" aria-expanded="false" aria-controls="${detailsId}"></button>
      <div class="details" id="${detailsId}">
        <div class="details-inner">
          <p class="role"></p>
          <img width="640" height="360" loading="lazy" />
        </div>
      </div>
    </div>`;

  // Text goes in through textContent, never as HTML
  card.querySelector("h3").textContent = local(project, "title");
  card.querySelector(".summary").textContent = local(project, "summary");
  card.querySelector(".meta").textContent = local(project, "stack");
  card.querySelector(".role").textContent = local(project, "role");
  const img = card.querySelector("img");
  img.src = project.image;
  img.alt = local(project, "alt");

  const button = card.querySelector(".more");
  const setOpen = (open) => {
    card.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? t("project.hide") : t("project.show");
  };
  setOpen(openProjects.has(project));
  button.addEventListener("click", () => {
    const open = !card.classList.contains("open");
    if (open) openProjects.add(project); else openProjects.delete(project);
    setOpen(open);
  });

  return card;
}

// Search looks at both languages, so "hydrogen" and "هيدروجين" both find the same project
function matches(project, query) {
  const ar = project.ar || {};
  const text = [project.title, project.summary, project.stack, ar.title, ar.summary, ar.stack, project.tags.join(" ")]
    .join(" ")
    .toLowerCase();
  return text.includes(query);
}

// Builds the line above the list from the current choices,
// e.g. 'Showing 2 of 4 team projects matching "java", newest first'.
function describeView(shownCount, query) {
  const vars = {
    shown: shownCount,
    total: PROJECTS.length,
    type: t(`count.type.${activeFilter}`),
    match: query ? t("count.match", { query }) : "",
    sort: t(`count.sort.${sortSelect.value}`)
  };
  return t(activeFilter === "all" ? "count.all" : "count.filtered", vars);
}

// Three steps, always in this order: filter by type, then by search text, then sort.
// .sort() runs on the filtered copy, so the original PROJECTS order is never changed.
function renderProjects() {
  const query = search.value.trim().toLowerCase();
  const shown = PROJECTS
    .filter((p) => activeFilter === "all" || p.tags.includes(activeFilter))
    .filter((p) => matches(p, query))
    .sort(SORTS[sortSelect.value]);

  list.replaceChildren(...shown.map(projectCard));
  empty.hidden = shown.length > 0;
  count.textContent = describeView(shown.length, query);
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    activeFilter = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    saveView();
    renderProjects();
  });
});

sortSelect.addEventListener("change", () => {
  saveView();
  renderProjects();
});

search.addEventListener("input", renderProjects);

$("clearFilters").addEventListener("click", () => {
  search.value = "";
  chips[0].click(); // "All" re-renders the list
  search.focus();
});

// ===== GitHub repositories from the public API =====
// The fetched data and the current state are kept in variables, and renderRepos()
// draws from them. Switching language redraws in the new language without a new request.
const repoState = $("repoState");
const repoList = $("repoList");
let repos = [];
let repoStatus = { key: "github.loading", retry: false, loading: true };

function renderRepos() {
  repoState.replaceChildren();
  repoList.replaceChildren();

  if (repoStatus) {
    const p = document.createElement("p");
    if (repoStatus.loading) {
      p.className = "loading";
      const spinner = document.createElement("span");
      spinner.className = "spinner";
      spinner.setAttribute("aria-hidden", "true");
      p.append(spinner);
    }
    p.append(t(repoStatus.key));
    repoState.append(p);

    if (repoStatus.retry) {
      const retry = document.createElement("button");
      retry.type = "button";
      retry.textContent = t("github.retry");
      retry.addEventListener("click", loadRepos);
      repoState.append(retry);
    }
    return;
  }

  repos.forEach((repo) => {
    const li = document.createElement("li");
    li.className = "repo";

    const link = document.createElement("a");
    link.href = repo.html_url;
    link.textContent = repo.name;
    link.target = "_blank";
    link.rel = "noopener";
    link.dir = "ltr";

    const desc = document.createElement("p");
    desc.textContent = repo.description || t("github.noDescription");

    const meta = document.createElement("p");
    meta.className = "meta";
    const date = new Date(repo.updated_at).toLocaleDateString(locale(), {
      day: "numeric", month: "short", year: "numeric"
    });
    meta.textContent = t("github.meta", { language: repo.language || t("github.mixed"), date });

    li.append(link, desc, meta);
    repoList.append(li);
  });
}

async function loadRepos() {
  repoStatus = { key: "github.loading", retry: false, loading: true };
  renderRepos();

  // Give up after 8 seconds rather than leaving the visitor waiting
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(GITHUB_USER)}/repos?sort=updated&per_page=6`,
      { signal: controller.signal }
    );

    // Errors carry a translation key, so the message can be shown in either language
    if (response.status === 404) throw new Error("github.notFound");
    if (response.status === 403) throw new Error("github.rateLimit");
    if (!response.ok) throw new Error("github.badResponse");

    repos = (await response.json()).filter((r) => !r.fork);
    repoStatus = repos.length === 0 ? { key: "github.empty", retry: false } : null;
  } catch (error) {
    let key = "github.badResponse";
    if (error.name === "AbortError") key = "github.timeout";
    // A network failure is a TypeError in every browser, but each words the message
    // differently ("Failed to fetch", "NetworkError…", "Load failed"), so check the type
    else if (error instanceof TypeError) key = "github.offline";
    else if (error.message.startsWith("github.")) key = error.message;
    repoStatus = { key, retry: true };
  } finally {
    clearTimeout(timer);
  }
  renderRepos();
}

// ===== Contact form =====
// Each rule returns a translation key for the error, or "" when the value is fine.
const form = $("contactForm");
const status = $("formStatus");
const message = $("message");
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const rules = {
  name: (v) => (v ? "" : "error.nameEmpty"),
  email: (v) => (!v ? "error.emailEmpty" : EMAIL_PATTERN.test(v) ? "" : "error.emailInvalid"),
  message: (v) => (!v ? "error.messageEmpty" : v.length < 10 ? "error.messageShort" : "")
};

function checkField(id) {
  const input = $(id);
  const errorKey = rules[id](input.value.trim());
  $(`${id}-error`).textContent = errorKey ? t(errorKey) : "";
  input.setAttribute("aria-invalid", errorKey ? "true" : "false");
  return !errorKey;
}

// Re-check a field as the visitor fixes it, but only once it has been flagged
Object.keys(rules).forEach((id) => {
  $(id).addEventListener("input", () => {
    if ($(id).getAttribute("aria-invalid") === "true") checkField(id);
  });
});

message.addEventListener("input", () => {
  $("messageCount").textContent = `${message.value.length} / 500`;
});

// The last status is kept so it can be re-shown in the other language
let lastStatus = null;

function showStatus(key, vars, kind) {
  lastStatus = { key, vars, kind };
  status.textContent = t(key, vars);
  status.className = `status ${kind}`;
  // Restart the animation even if the same message appears twice
  void status.offsetWidth;
  status.classList.add("show");
}

// After a language switch: translate any visible errors and the status message
function refreshForm() {
  Object.keys(rules).forEach((id) => {
    if ($(id).getAttribute("aria-invalid") === "true") checkField(id);
  });
  if (lastStatus) status.textContent = t(lastStatus.key, lastStatus.vars);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const results = Object.keys(rules).map(checkField);
  if (results.includes(false)) {
    showStatus("status.fix", {}, "bad");
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  const name = $("name").value.trim();
  save("visitorName", name.split(" ")[0]);
  updateGreeting();

  showStatus("status.thanks", { name }, "good");
  form.reset();
  $("messageCount").textContent = "0 / 500";
  Object.keys(rules).forEach((id) => $(id).removeAttribute("aria-invalid"));
});

// ===== Fade sections in as they scroll into view =====
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("visible"));
}

// ===== Visit counter and time on page =====
// The counter goes up once per page load and is stored, so it survives reloads.
// The timer only counts while the tab is visible: switching tabs pauses it,
// coming back resumes it, so it measures time actually spent on the page.
const visitInfo = $("visitInfo");
const visits = (parseInt(load("visitCount"), 10) || 0) + 1;
save("visitCount", String(visits));

let activeMs = 0;                                       // time counted in earlier visible stretches
let visibleSince = document.hidden ? null : Date.now(); // start of the current visible stretch, or null while hidden

function formatDuration(ms) {
  const total = Math.floor(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) return `${h}${t("time.h")} ${m}${t("time.m")}`;
  if (m > 0) return `${m}${t("time.m")} ${String(s).padStart(2, "0")}${t("time.s")}`;
  return `${s}${t("time.s")}`;
}

function updateVisitInfo() {
  const now = visibleSince === null ? activeMs : activeMs + (Date.now() - visibleSince);
  const visit = visits === 1 ? t("visit.first") : t("visit.nth", { n: visits });
  visitInfo.textContent = t("visit.text", { visit, time: formatDuration(now) });
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    activeMs += Date.now() - visibleSince;
    visibleSince = null;
  } else {
    visibleSince = Date.now();
    updateVisitInfo();
  }
});

setInterval(() => {
  if (visibleSince !== null) updateVisitInfo(); // no work while the tab is hidden
}, 1000);

// ===== Start =====
// setLanguage() draws every translated part once, in the saved language
setTheme(theme);
setLanguage(lang);
loadRepos();
