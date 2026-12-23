// Consistency checks for the static site that html-validate and a link checker
// can't see. Run with `bun scripts/check-site.ts`; exits non-zero on any problem.
//
// - Every data-i18n / data-i18n-html key on the Luminous pages exists in each
//   luminous/i18n/<lang>.js, and no dictionary carries keys the markup dropped.
// - Every data-localized-src screenshot exists for all languages, with the
//   filename's exact case (GitHub Pages is case-sensitive; Windows is not).
// - Every user guide link on those pages is marked data-localized-href,
//   and its page and anchor exist for all languages, again with exact case.
// - The SoftwareApplication JSON-LD shared by both pages (same @id) agrees on
//   every field both declare, and the release version matches the subtle
//   download release note and llms.txt.
// - Each page's stylesheet link carries the current styles.css
//   version, so a cached stylesheet is never paired with a newer page.
// - Each screenshot's link carries the current version of its file (all
//   languages of it, when localized), so a deploy isn't hidden by the cache.

import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { IMAGE_PAGES, versionImages } from "./image-versions";

const root = join(import.meta.dir, "..");
const luminous = join(root, "luminous");
const problems: string[] = [];

const read = (path: string) => readFileSync(join(root, path), "utf8");
const page = read("luminous/index.html");
const homePage = read("index.html");
// Every page that shares main.js, the dictionaries and styles.css.
const pages = ["luminous/index.html", "luminous/compare/index.html"].map((path) => ({
  path,
  html: read(path),
  // The way from the page's folder back to luminous/.
  up: path === "luminous/index.html" ? "./" : "../",
}));

// Same order as SUPPORTED_LANGS in luminous/main.js; English lives in the markup.
const LANGS = ["fr", "de", "es", "it", "ru", "uk", "pt", "hi", "zh", "ar"];

// --- Translation keys ---------------------------------------------------------

const markupKeys = new Set(
  pages.flatMap(({ html }) => [...html.matchAll(/\sdata-i18n(?:-html)?="([^"]+)"/g)].map((m) => m[1])),
);

const dictionaries: Record<string, Record<string, string>> = {};
for (const lang of LANGS) {
  const dict = (await import(join(luminous, "i18n", `${lang}.js`))).default;
  dictionaries[lang] = dict;
  for (const key of markupKeys) {
    if (!(key in dict)) problems.push(`i18n/${lang}.js: missing key "${key}"`);
  }
  for (const key of Object.keys(dict)) {
    if (!markupKeys.has(key)) problems.push(`i18n/${lang}.js: key "${key}" is not used on any page`);
  }
}

// --- Localized screenshots ----------------------------------------------------

// readdirSync returns names as stored, so a Set lookup is case-exact everywhere.
const listings = new Map<string, Set<string>>();
const existsExactly = (path: string): boolean => {
  const dir = dirname(path);
  if (dir !== "." && !existsExactly(dir)) return false;
  if (!listings.has(dir)) listings.set(dir, new Set(readdirSync(join(luminous, dir))));
  return listings.get(dir)!.has(basename(path));
};

for (const [tag] of page.matchAll(/<img\b[^>]*\bdata-localized-src\b[^>]*>/g)) {
  const src = tag.match(/\ssrc="\.\/([^"?]+)/)?.[1];
  if (!src?.includes("-EN.")) {
    problems.push(`index.html: data-localized-src image has no "-EN." src: ${tag.slice(0, 80)}…`);
    continue;
  }
  for (const lang of ["en", ...LANGS]) {
    const file = src.replace("-EN.", `-${lang.toUpperCase()}.`);
    if (!existsExactly(file)) problems.push(`missing screenshot (exact case): luminous/${file}`);
  }
}

// --- User guide links ---------------------------------------------------------

// The guide is generated and published separately, so a renamed page or heading
// there would otherwise leave these links dead.
for (const { path, html, up } of pages) {
  for (const [tag, href] of html.matchAll(/<a\b[^>]*?\shref="(\.\.?\/guide\/[^"]*)"[^>]*>/g)) {
    const [, section, anchor] = href.startsWith(`${up}guide/en/`)
      ? (href.slice(`${up}guide/en/`.length).match(/^((?:[^/#]+\/)*)(?:#(.+))?$/) ?? [])
      : [];
    if (section === undefined || !/\sdata-localized-href\b/.test(tag)) {
      problems.push(`${path}: guide link "${href}" must be "${up}guide/en/<section>/" and have data-localized-href`);
      continue;
    }
    for (const lang of ["en", ...LANGS]) {
      const file = `guide/${lang}/${section}index.html`;
      if (!existsExactly(file)) {
        problems.push(`missing guide page (exact case): luminous/${file}`);
      } else if (anchor && !read(`luminous/${file}`).includes(` id="${anchor}"`)) {
        problems.push(`missing guide anchor: luminous/${file}#${anchor}`);
      }
    }
  }
}

// --- SoftwareApplication metadata ---------------------------------------------

const APP_ID = "https://esoltys.dev/luminous/#app";

function findApp(html: string, label: string): Record<string, unknown> | undefined {
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data: unknown;
    try {
      data = JSON.parse(json);
    } catch (error) {
      problems.push(`${label}: JSON-LD does not parse (${(error as Error).message})`);
      continue;
    }
    const nodes = (data as { "@graph"?: unknown[] })["@graph"] ?? [data];
    const app = nodes.find((node) => (node as { "@id"?: string })["@id"] === APP_ID);
    if (app) return app as Record<string, unknown>;
  }
  problems.push(`${label}: no JSON-LD node with @id ${APP_ID}`);
}

const app = findApp(page, "luminous/index.html");
const homeApp = findApp(homePage, "index.html");

if (app && homeApp) {
  for (const field of Object.keys(homeApp)) {
    if (field in app && JSON.stringify(app[field]) !== JSON.stringify(homeApp[field])) {
      problems.push(`SoftwareApplication "${field}" differs: index.html has ${JSON.stringify(homeApp[field])}, luminous/index.html has ${JSON.stringify(app[field])}`);
    }
  }
}

const version = app?.softwareVersion as string | undefined;
if (version) {
  const release = page.match(/data-i18n="download\.release">([^<]*)</)?.[1] ?? "";
  if (!release.includes(version)) problems.push(`download release note "${release}" does not mention softwareVersion ${version}`);
  for (const lang of LANGS) {
    const localized = dictionaries[lang]["download.release"] ?? "";
    if (!localized.includes(version)) problems.push(`i18n/${lang}.js: download.release "${localized}" does not mention ${version}`);
  }
  if (!read("luminous/llms.txt").includes(version)) {
    problems.push(`luminous/llms.txt does not mention ${version}`);
  }
} else if (app) {
  problems.push("luminous/index.html: SoftwareApplication has no softwareVersion");
}

// --- Stylesheet version -------------------------------------------------------

// Line endings are normalized so Windows checkouts and CI agree.
const styles = read("luminous/styles.css").replaceAll("\r\n", "\n");
const stylesVersion = createHash("sha256").update(styles).digest("hex").slice(0, 8);
for (const { path, html, up } of pages) {
  const stylesHref = `${up}styles.css?v=${stylesVersion}`;
  if (!html.includes(`<link rel="stylesheet" href="${stylesHref}">`)) {
    problems.push(`${path}: styles.css changed, set its link to href="${stylesHref}"`);
  }
}

// --- Screenshot versions -------------------------------------------------------

for (const path of IMAGE_PAGES) {
  const html = read(path);
  if (versionImages(root, path, html) !== html) {
    problems.push(`${path}: screenshot versions are stale, run \`bun scripts/image-versions.ts\``);
  }
}

// --- Report -------------------------------------------------------------------

if (problems.length) {
  console.error(problems.map((p) => `✖ ${p}`).join("\n"));
  console.error(`\n${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`✔ ${markupKeys.size} translation keys × ${LANGS.length} languages, screenshots, guide links, and app metadata are consistent`);
