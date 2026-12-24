// Progressive enhancement for the Luminous landing page. The English page is
// complete without this script; it adds the language menu and the theme slideshow.

import de from "./i18n/de.js";
import es from "./i18n/es.js";
import fr from "./i18n/fr.js";
import it from "./i18n/it.js";
import ru from "./i18n/ru.js";
import uk from "./i18n/uk.js";
import pt from "./i18n/pt.js";
import hi from "./i18n/hi.js";
import zh from "./i18n/zh.js";
import ar from "./i18n/ar.js";

const STORAGE_KEY = "luminous-lang";
const THEME_CYCLE_INTERVAL_MS = 2600;

// English lives in the markup, so it is the fallback for any missing key.
const TRANSLATIONS = { fr, de, es, it, ru, uk, pt, hi, zh, ar };

// The page uses two-letter codes (they name the screenshot files and match the first two
// letters of navigator.languages); <html lang> gets the full tag where the script matters.
const HTML_LANG = { pt: "pt-BR", zh: "zh-Hans" };
const RTL_LANGS = new Set(["ar"]);
const SUPPORTED_LANGS = ["en", ...Object.keys(TRANSLATIONS)];

/**
 * Translatable elements are marked up as:
 *   data-i18n="key"                       replaces textContent
 *   data-i18n="key" data-i18n-attr="alt"  replaces the named attribute instead
 *   data-i18n-html="key"                  replaces innerHTML (trusted, author-written strings only)
 *   data-localized-src                    swaps the "-EN." suffix in src for the active language
 *                                         (e.g. home-EN.webp -> home-DE.webp)
 *   data-localized-href                   swaps the "/en/" folder in href for the active language
 *                                         (e.g. ./guide/en/lyrics/ -> ./guide/de/lyrics/)
 *
 * The English originals are read from the DOM once so switching back needs no
 * separate English dictionary.
 */
function createTranslator(root) {
  const entries = [...root.querySelectorAll("[data-i18n], [data-i18n-html], [data-localized-src], [data-localized-href]")].map((el) => {
    const attr = el.dataset.i18nAttr;
    return {
      el,
      attr,
      key: el.dataset.i18n,
      htmlKey: el.dataset.i18nHtml,
      text: attr ? el.getAttribute(attr) : el.textContent,
      html: el.innerHTML,
      src: el.hasAttribute("data-localized-src") ? el.getAttribute("src") : null,
      href: el.hasAttribute("data-localized-href") ? el.getAttribute("href") : null,
    };
  });

  return function apply(lang) {
    const strings = TRANSLATIONS[lang] ?? {};
    const lookup = (key, fallback) => {
      if (lang !== "en" && !(key in strings)) console.warn(`Missing "${lang}" translation for "${key}"`);
      return strings[key] ?? fallback;
    };

    for (const { el, attr, key, htmlKey, text, html, src, href } of entries) {
      if (key) {
        const value = lookup(key, text);
        if (attr) el.setAttribute(attr, value);
        else el.textContent = value;
      }
      if (htmlKey) el.innerHTML = lookup(htmlKey, html);
      if (src) el.setAttribute("src", src.replace("-EN.", `-${lang.toUpperCase()}.`));
      if (href) el.setAttribute("href", href.replace("/en/", `/${lang}/`));
    }
    root.documentElement.lang = HTML_LANG[lang] ?? lang;
    root.documentElement.dir = RTL_LANGS.has(lang) ? "rtl" : "ltr";
  };
}

// Storage can be unavailable (private mode, blocked site data); the choice then
// just isn't remembered.
function readSavedLang() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Not persisting is harmless.
  }
}

function initialLang() {
  const saved = readSavedLang();
  if (SUPPORTED_LANGS.includes(saved)) return saved;
  const browser = (navigator.languages ?? [navigator.language])
    .map((tag) => tag.slice(0, 2).toLowerCase())
    .find((code) => SUPPORTED_LANGS.includes(code));
  return browser ?? "en";
}

// A menu button: the trigger shows the active code; the list holds one
// menuitemradio per language, navigable with the arrow keys.
function initLanguageSwitch() {
  const applyLang = createTranslator(document);
  const menu = document.querySelector(".lang-menu");
  const trigger = menu.querySelector(".lang-menu__button");
  const current = menu.querySelector(".lang-menu__current");
  const list = menu.querySelector(".lang-menu__list");
  const items = [...list.querySelectorAll("[data-lang]")];

  const setLang = (lang) => {
    applyLang(lang);
    current.textContent = lang.toUpperCase();
    for (const item of items) {
      item.setAttribute("aria-checked", String(item.dataset.lang === lang));
    }
    for (const badge of document.querySelectorAll("ms-store-badge")) {
      badge.setAttribute("language", lang);
    }
  };

  const isOpen = () => !list.hidden;
  const open = (focusIndex) => {
    list.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    const checked = items.findIndex((item) => item.getAttribute("aria-checked") === "true");
    items[focusIndex ?? Math.max(checked, 0)].focus();
  };
  const close = ({ restoreFocus = false } = {}) => {
    if (!isOpen()) return;
    list.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    if (restoreFocus) trigger.focus();
  };

  trigger.addEventListener("click", () => (isOpen() ? close() : open()));
  trigger.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      open(event.key === "ArrowUp" ? items.length - 1 : undefined);
    }
  });

  list.addEventListener("click", (event) => {
    const item = event.target.closest("[data-lang]");
    if (!item) return;
    saveLang(item.dataset.lang);
    setLang(item.dataset.lang);
    close({ restoreFocus: true });
  });

  list.addEventListener("keydown", (event) => {
    const index = items.indexOf(document.activeElement);
    const focusAt = (i) => items[(i + items.length) % items.length].focus();
    switch (event.key) {
      case "ArrowDown": focusAt(index + 1); break;
      case "ArrowUp": focusAt(index - 1); break;
      case "Home": focusAt(0); break;
      case "End": focusAt(items.length - 1); break;
      case "Escape": close({ restoreFocus: true }); break;
      case "Tab": close(); return;
      default: return;
    }
    event.preventDefault();
  });

  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target)) close();
  });

  const lang = initialLang();
  setLang(lang);
  menu.hidden = false;
}

// Phones: the header's icon links collapse into a labelled "More" menu. Wired up
// here because it needs JavaScript; without it the icon row stays as it was.
function initNavMore() {
  const menu = document.querySelector(".nav-more");
  if (!menu) return;
  const trigger = menu.querySelector(".nav-more__button");
  const list = menu.querySelector(".nav-more__list");
  const items = [...list.querySelectorAll("a")];

  const isOpen = () => !list.hidden;
  const open = (focusIndex = 0) => {
    list.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    items[focusIndex].focus();
  };
  const close = ({ restoreFocus = false } = {}) => {
    if (!isOpen()) return;
    list.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    if (restoreFocus) trigger.focus();
  };

  trigger.addEventListener("click", () => (isOpen() ? close() : open()));
  trigger.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      open(event.key === "ArrowUp" ? items.length - 1 : 0);
    }
  });

  list.addEventListener("keydown", (event) => {
    const index = items.indexOf(document.activeElement);
    const focusAt = (i) => items[(i + items.length) % items.length].focus();
    switch (event.key) {
      case "ArrowDown": focusAt(index + 1); break;
      case "ArrowUp": focusAt(index - 1); break;
      case "Home": focusAt(0); break;
      case "End": focusAt(items.length - 1); break;
      case "Escape": close({ restoreFocus: true }); break;
      case "Tab": close(); return;
      default: return;
    }
    event.preventDefault();
  });

  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target)) close();
  });

  // Donate jumps within the page, so the menu has to close itself.
  list.addEventListener("click", (event) => {
    if (event.target.closest("a")) close();
  });

  menu.hidden = false;
  menu.closest(".site-header").classList.add("site-header--more");
}

// Cross-fades the stacked frames. Skipped for reduced-motion users, and paused
// while the slideshow is off screen or the tab is hidden.
function initThemeCycle(container) {
  const frames = container.querySelectorAll(".theme-cycle__frame");
  if (frames.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let index = 0;
  let timer = null;

  const advance = () => {
    frames[index].classList.remove("is-active");
    index = (index + 1) % frames.length;
    frames[index].classList.add("is-active");
  };
  const start = () => {
    timer ??= setInterval(advance, THEME_CYCLE_INTERVAL_MS);
  };
  const stop = () => {
    clearInterval(timer);
    timer = null;
  };

  let onScreen = false;
  const update = () => (onScreen && !document.hidden ? start() : stop());

  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  }).observe(container);
  document.addEventListener("visibilitychange", update);
}

// Without a saved choice the page follows the system theme; the toggle then
// pins the opposite one. Needs JavaScript, so the button starts hidden.
function initThemeToggle() {
  const THEME_KEY = "luminous-theme";
  const root = document.documentElement;
  const button = document.querySelector(".theme-toggle");
  const systemLight = matchMedia("(prefers-color-scheme: light)");

  const applied = () => root.dataset.theme ?? (systemLight.matches ? "light" : "dark");
  const sync = () => {
    const currentTheme = applied();
    root.dataset.themeApplied = currentTheme;
    button.setAttribute("aria-pressed", String(currentTheme === "light"));
    const isDark = currentTheme === "dark";
    for (const badge of document.querySelectorAll("ms-store-badge")) {
      badge.setAttribute("theme", root.dataset.theme ? (isDark ? "light" : "dark") : "auto");
    }
  };

  button.addEventListener("click", () => {
    const next = applied() === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Not persisting is harmless.
    }
    sync();
  });
  systemLight.addEventListener("change", sync);

  button.hidden = false;
  sync();
}

// Hydrates any `[data-github-stars="owner/repo"]` elements with the
// repository's current GitHub star count. Silently leaves the count hidden
// when offline, rate-limited, or when the count is unavailable/zero.
async function initGitHubStars() {
  const links = document.querySelectorAll("[data-github-stars]");
  if (!links.length) return;

  const compactNumber = new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  });

  const fetchStarCount = async (repo) => {
    const cacheKey = `github-stars:${repo}`;
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached !== null) {
        const parsed = Number(cached);
        if (Number.isInteger(parsed) && parsed >= 0) return parsed;
      }
    } catch {
      // Storage can be unavailable in private mode.
    }

    try {
      const response = await fetch(`https://api.github.com/repos/${repo}`, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!response.ok) return null;
      const repoPayload = await response.json();
      const count = repoPayload?.stargazers_count;
      if (!Number.isInteger(count) || count < 0) return null;
      try {
        sessionStorage.setItem(cacheKey, String(count));
      } catch {
        // Not caching is harmless.
      }
      return count;
    } catch {
      return null;
    }
  };

  await Promise.all([...links].map(async (link) => {
    const repo = link.dataset.githubStars;
    const countEl = link.querySelector(".star-count");
    if (!repo || !countEl) return;

    const count = await fetchStarCount(repo);
    if (!count) return;

    countEl.textContent = count >= 1000 ? compactNumber.format(count) : String(count);
    countEl.hidden = false;
    link.setAttribute("aria-label", `Star ${repo} on GitHub (${count} stars)`);
  }));
}

// A missing light screenshot just falls back to its dark twin.
document.querySelectorAll(".shot-light").forEach((img) => {
  img.addEventListener("error", () => img.remove());
});

// A campaign id in the page address (esoltys.dev/luminous/?cid=threads) goes on the Store buttons,
// so Partner Center's Custom campaign performance report shows which link an install came from.
// Without a valid cid the buttons keep their own ids (website_cta_psi, website_cta_download).
function initCampaignId() {
  const cid = new URLSearchParams(location.search).get("cid");
  if (!cid || !/^[A-Za-z0-9_.-]{1,64}$/.test(cid)) return;
  for (const badge of document.querySelectorAll("ms-store-badge")) {
    badge.setAttribute("cid", cid);
    // The fallback link inside the badge, shown until (or if) the badge script loads.
    const link = badge.querySelector("a[href]");
    if (link) {
      const url = new URL(link.href);
      url.searchParams.set("cid", cid);
      link.href = url.href;
    }
  }
}

initCampaignId();
initLanguageSwitch();
initNavMore();
initThemeToggle();
initGitHubStars();
document.querySelectorAll("[data-theme-cycle]").forEach(initThemeCycle);
