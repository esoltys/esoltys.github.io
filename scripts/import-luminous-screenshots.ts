// Refreshes the Luminous page's screenshots from a luminous checkout's guide captures.
// Usage: bun scripts/import-luminous-screenshots.ts <luminous checkout>
//
// The page decides what is imported: every WebP that luminous/index.html shows from
// landing-assets/, in all languages for data-localized-src images. Nothing is written
// unless every capture exists, the English ones have the size their <img> declares, and the
// checkout is at least as new as the page. A capture made for the page that the page doesn't
// show (such as a new visualizer) is a problem too. Needs ImageMagick (`magick`) on PATH.

import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { stampImagePages } from "./image-versions";

// Language suffix on the site -> capture folder in the luminous repo.
const LOCALES: Record<string, string> = {
  EN: "en-CA", FR: "fr-CA", DE: "de", ES: "es", IT: "it", RU: "ru",
  UK: "uk", PT: "pt-BR", HI: "hi", ZH: "zh-Hans", AR: "ar",
};

// Localized images whose capture has another name. `home` is not the guide's own Home shot:
// landing-home has the info sidebar pinned open and a wider left navbar.
const RENAMED: Record<string, string> = {
  home: "landing-home",
  lyrics: "landing-lyrics",
  "lyrics-share": "landing-share-card",
};

// Slideshows: frame 01 is the first capture listed. English only.
const SLIDESHOWS: Record<string, { folder: string; captures: string[] }> = {
  visualizer: {
    folder: "dark",
    captures: ["voxel", "voxel-iso", "vectorscope", "vu-meter", "salmon-run"].map((id) => `landing-visualizer-${id}`),
  },
  "theme-dynamic": {
    folder: "dynamic",
    captures: [
      "myles-smith", "cannons", "lorna-shore", "phoebe-bridgers", "shania-twain", "the-warning", "wet-leg",
    ].map((artist) => `theme-dynamic-${artist}`),
  },
};

interface Job {
  /** What the summary groups by, e.g. "home" or "visualizer". */
  name: string;
  png: string;
  webp: string;
  english: boolean;
  width: number;
  height: number;
}

function fail(problems: string[]): never {
  console.error(problems.map((p) => `✖ ${p}`).join("\n"));
  console.error(`\n${problems.length} problem(s); nothing was changed`);
  process.exit(1);
}

const luminous = join(import.meta.dir, "..", "luminous");
const page = readFileSync(join(luminous, "index.html"), "utf8");
const checkout = process.argv[2] && resolve(process.argv[2]);
if (!checkout) fail(["usage: bun scripts/import-luminous-screenshots.ts <luminous checkout>"]);
const captures = join(checkout, "docs", "user-guide", "assets");
if (!existsSync(captures)) fail([`${captures} doesn't exist; is ${checkout} a luminous checkout?`]);

const problems: string[] = [];

// --- What the page shows --------------------------------------------------------

const jobs: Job[] = [];
for (const [tag] of page.matchAll(/<img\b[^>]*>/g)) {
  const file = tag.match(/\ssrc="\.\/landing-assets\/([^"/?]+)\.webp(?:\?v=[^"]*)?"/)?.[1];
  if (!file) continue;
  const size = {
    width: Number(tag.match(/\swidth="(\d+)"/)?.[1]),
    height: Number(tag.match(/\sheight="(\d+)"/)?.[1]),
  };
  const add = (name: string, locale: string, folder: string, capture: string, out: string) =>
    jobs.push({
      name,
      png: join(captures, locale, "screenshots", folder, `${capture}.png`),
      webp: join(luminous, "landing-assets", `${out}.webp`),
      english: locale === LOCALES.EN,
      ...size,
    });

  const localized = file.match(/^(.+?)(-light)?-EN$/);
  const frame = file.match(/^(.+)-(\d\d)$/);
  if (localized && /\sdata-localized-src\b/.test(tag)) {
    const [, name, light = ""] = localized;
    for (const [lang, locale] of Object.entries(LOCALES)) {
      add(name, locale, light ? "light" : "dark", RENAMED[name] ?? name, `${name}${light}-${lang}`);
    }
  } else if (frame && SLIDESHOWS[frame[1]]?.captures[Number(frame[2]) - 1]) {
    const { folder, captures: frames } = SLIDESHOWS[frame[1]];
    add(frame[1], LOCALES.EN, folder, frames[Number(frame[2]) - 1], file);
  } else {
    problems.push(`index.html shows ${file}.webp, but this script doesn't know its capture`);
  }
}

// The other way round: landing-* and dynamic captures exist only for this page.
const shown = new Set(jobs.map((job) => basename(job.png)));
for (const folder of ["dark", "dynamic"]) {
  const dir = join(captures, LOCALES.EN, "screenshots", folder);
  for (const file of existsSync(dir) ? readdirSync(dir) : []) {
    if (/^(landing|theme-dynamic)-.+\.png$/.test(file) && !shown.has(file)) {
      problems.push(`${file} was captured for the page, but index.html doesn't show it`);
    }
  }
}

// --- Are the captures usable? ---------------------------------------------------

const captured: string = JSON.parse(readFileSync(join(checkout, "package.json"), "utf8")).version;
const published = page.match(/"softwareVersion": "([^"]+)"/)?.[1];
if (!published) {
  problems.push("index.html has no softwareVersion");
} else if (Bun.semver.order(captured, published) < 0) {
  problems.push(`${checkout} is at ${captured}, older than the page (${published})`);
}

for (const { png, english, width, height } of jobs) {
  if (!existsSync(png)) {
    problems.push(`missing capture: ${png}`);
    continue;
  }
  // Cropped captures vary a little with each language's text; the markup gives the English size.
  if (!english) continue;
  const header = readFileSync(png).subarray(16, 24);
  const actual = `${header.readUInt32BE(0)}x${header.readUInt32BE(4)}`;
  if (actual !== `${width}x${height}`) problems.push(`${png} is ${actual}, but its <img> says ${width}x${height}`);
}
if (!Bun.which("magick")) problems.push("ImageMagick (`magick`) is not on PATH");
if (problems.length) fail(problems);

// --- Encode ---------------------------------------------------------------------

// The same settings as luminous's scripts/guide-assets.ts, so an unchanged capture
// encodes to the file already here and stays out of the diff.
async function encode(png: string): Promise<Buffer> {
  const magick = Bun.spawn(["magick", png, "-quality", "80", "-define", "webp:method=6", "webp:-"], {
    stderr: "inherit",
  });
  const webp = Buffer.from(await new Response(magick.stdout).arrayBuffer());
  if ((await magick.exited) !== 0) throw new Error(`magick could not encode ${png}`);
  return webp;
}

// Encode everything before writing anything, so a failure can't leave a half-updated page.
const encoded: Buffer[] = new Array(jobs.length);
let next = 0;
await Promise.all(
  Array.from({ length: Math.min(8, navigator.hardwareConcurrency) }, async () => {
    while (next < jobs.length) {
      const i = next++;
      encoded[i] = await encode(jobs[i].png);
    }
  }),
);

const changed = new Map<string, number>(jobs.map((job) => [job.name, 0]));
jobs.forEach(({ name, webp }, i) => {
  if (existsSync(webp) && readFileSync(webp).equals(encoded[i])) return;
  writeFileSync(webp, encoded[i]);
  changed.set(name, changed.get(name)! + 1);
});

// New bytes need a new URL, or visitors keep the cached image.
stampImagePages(join(import.meta.dir, ".."));

for (const [name, count] of changed) {
  const total = jobs.filter((job) => job.name === name).length;
  console.log(`${count ? "✔" : "·"} ${name}: ${count} of ${total} changed`);
}
if (changed.get("home")) {
  console.log("\nThe social preview image shows Home: run `bun scripts/render-luminous-social.ts` too.");
}
const same = [...changed].filter(([, count]) => count === 0).map(([name]) => name);
if (same.length) console.log(`\nUnchanged: ${same.join(", ")}. After a release, check these were captured again.`);
