// Cache busting for the Luminous screenshots. Cloudflare keeps an image for hours after a
// deploy, so every <img> of a landing-assets WebP carries ?v=<hash of its bytes>. A localized
// image's hash covers all its languages: main.js swaps "-EN." and keeps the query.
//
// Run `bun scripts/image-versions.ts` after changing a screenshot by hand.

import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The pages that show screenshots, relative to the repository root.
export const IMAGE_PAGES = ["index.html", "luminous/index.html", "luminous/compare/index.html"];

const LANGS = ["EN", "FR", "DE", "ES", "IT", "RU", "UK", "PT", "HI", "ZH", "AR"];

/** The page's markup with every screenshot's version brought up to date. */
export function versionImages(root: string, page: string, html: string): string {
  return html.replace(/<img\b[^>]*>/g, (tag) =>
    tag.replace(/(\ssrc=")([^"?]*landing-assets\/[^"?]+\.webp)(?:\?v=[^"]*)?"/, (whole, start, src) => {
      const variants = /\sdata-localized-src\b/.test(tag)
        ? LANGS.map((lang) => src.replace("-EN.", `-${lang}.`))
        : [src];
      const hash = createHash("sha256");
      for (const variant of variants) {
        const path = join(root, dirname(page), variant);
        // A missing file is check-site's to report.
        if (!existsSync(path)) return whole;
        hash.update(readFileSync(path));
      }
      return `${start}${src}?v=${hash.digest("hex").slice(0, 8)}"`;
    }),
  );
}

/** Stamps the current versions into every page. */
export function stampImagePages(root: string): void {
  for (const page of IMAGE_PAGES) {
    const file = join(root, page);
    const html = readFileSync(file, "utf8");
    const versioned = versionImages(root, page, html);
    if (versioned !== html) writeFileSync(file, versioned);
  }
}

if (import.meta.main) stampImagePages(join(import.meta.dir, ".."));
