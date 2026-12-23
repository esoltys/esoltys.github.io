# AGENTS.md

## Project overview

This repository is the static GitHub Pages site for `https://esoltys.github.io` / Eric James Soltys. It is a small hand-authored front-end project: no package manager, no build step, and no framework.

Primary files:

- `index.html` — complete page markup, metadata, Open Graph tags, Schema.org JSON-LD, content sections, and external asset links.
- `styles.css` — all visual styling, responsive layout, color tokens, animation keyframes, light/dark theme handling, and component classes.
- `script.js` — small progressive-enhancement layer for reveal animations, desktop parallax, album-art hover motion, smooth anchor scrolling, and console branding.
- `images/` — committed production images referenced by `index.html`.
- `favicon.ico` — site favicon.
- `tmp/` — local scratch/source assets; ignored locally and not part of the production site.

## Commands

There is no install or build step. `.github/workflows/checks.yml` runs on every pull request and push to `main`: html-validate (config in `.htmlvalidate.json`; `void-style` is off because the home page self-closes void tags), `scripts/check-site.ts`, and an offline lychee check of local links and assets.

Useful local commands:

- Preview the site locally:
  - `python3 -m http.server 8000`
  - Open `http://localhost:8000/`
- Check repository state before and after edits:
  - `git status --short`
- Find project references quickly:
  - `rg "search text" index.html styles.css script.js`
- HTML validation:
  - `bunx html-validate index.html luminous/index.html luminous/compare/index.html`
- Luminous consistency checks (translation keys in every language, exact-case localized screenshots and user guide links, shared `SoftwareApplication` JSON-LD and release version):
  - `bun scripts/check-site.ts`
- Local links and assets (external URLs skipped; install with `winget install lycheeverse.lychee`):
  - `lychee --offline --no-progress --root-dir "$PWD" index.html luminous/index.html luminous/compare/index.html luminous/llms.txt`
- Optional link/accessibility/browser checks should be run manually in a browser because this is a static page with external services and CDN assets.

## Deployment

This is the `esoltys.github.io` repository on the `main` branch. GitHub Pages serves the checked-in static files directly. Any committed change to production files can affect the live site after push.

## Coding style

### HTML

- Use semantic HTML sections and clear comments matching the existing structure.
- Keep indentation at 2 spaces.
- Prefer explicit accessibility attributes for icon-only or visually condensed links (`aria-label`, useful `alt` text, `rel="noopener noreferrer"` for new tabs).
- Preserve SEO/social metadata when changing identity, profile, or music content:
  - `<title>` and meta description
  - Open Graph tags
  - Schema.org JSON-LD blocks
- Image paths are relative (`./images/...`) in page content; favicon uses an absolute root path with cache-busting query.
- Add `loading="lazy"` to non-critical images.

### CSS

- The design uses a custom-property token system in `:root` for palette, typography scale, spacing, borders, and easings. Reuse existing variables before adding new constants.
- Dark mode is the default; light mode is handled with `@media (prefers-color-scheme: light)`.
- Keep component styles grouped under the existing section headers.
- Maintain responsive breakpoints at `768px` and `480px` unless there is a strong reason to add another.
- Preserve motion polish, but avoid changes that make the page distracting or inaccessible. Consider `prefers-reduced-motion` if adding larger animations.
- Current typography depends on Google Fonts (`JetBrains Mono`, `DM Serif Text`) and Tabler Icons CDN classes.

### JavaScript

- Use plain browser JavaScript only; do not introduce dependencies for simple interactions.
- Keep JS progressive: the page should remain usable if `script.js` fails or is blocked.
- Guard desktop-only effects with media queries as currently done (`min-width: 769px`).
- Use `requestAnimationFrame` for scroll-driven visual updates.
- Avoid storing user data or adding client-side tracking unless explicitly requested.

## Content model

The page is a personal landing page with these main areas:

1. Header/profile and location
2. Social links: Instagram, Threads, Bluesky, Mastodon
3. Professional section: senior developer positioning, LinkedIn, GitHub, Substack
4. Music section: streaming links, featured album, album list, radio distribution note

When updating music releases, update all relevant places together:

- Visible album/link markup in `index.html`
- Album cover image in `images/`
- `MusicAlbum` JSON-LD in the second schema block
- Open Graph image if the featured/social image changes
- Any CSS only if layout assumptions change

## Luminous landing page (`luminous/`)

`https://esoltys.dev/luminous/` is a separate page for the Luminous Music Player with its own assets; it does not share `styles.css` or `script.js` with the home page.

- `luminous/index.html` — complete English content as static semantic markup (the page must work with JavaScript disabled), plus its own metadata and `SoftwareApplication` JSON-LD.
- The page runs: hero, "Why Luminous" (`#why`, four cards), "Built for your collection", reviews, "Features" (`#features`, the heading sits on the first feature block and takes its band class), the switching cards, the download section with its privacy and first-launch notes, and the free-and-tips block (Ko-fi and PayPal links, no third-party widget) above the footer. The header links to "Why Luminous" and "Features" only from 1280px, where they fit on one row in every language; the footer always has them.
- `luminous/compare/index.html` — the "How it compares" table, linked from the "Why Luminous" section on the landing page. It shares `styles.css`, `main.js` and the dictionaries, and repeats the landing page's header and footer (with `../` paths), so change those on both. Each table cell was checked on that player's own site or docs; check again, and update `compare.checked`, before changing one.
- `luminous/styles.css` — tokens in `:root` using `light-dark()`, following the system theme unless the header toggle sets `data-theme`. Russian and Ukrainian set headings in Inter, because Expose has no Cyrillic. Hindi, Chinese and Arabic use system font stacks, with no web font. Media feature rows alternate sides via `.feature-list .feature:nth-child(even)`, so add or reorder features without per-item flags.
- `luminous/main.js` — ES module: the header language menu (EN, FR, DE, ES, IT, RU, UK, PT, HI, ZH, AR; Arabic sets `dir="rtl"`), the light/dark toggle, and the dynamic-theme slideshow. Because it is a module, preview over HTTP (`python3 -m http.server 8000` → `http://localhost:8000/luminous/`); opening the file directly won't run it.
- `luminous/i18n/<lang>.js` — one dictionary per language (`fr`, `de`, `es`, `it`, `ru`, `uk`, `pt`, `hi`, `zh`, `ar`; `pt` is Brazilian Portuguese and `zh` Simplified Chinese, set as `pt-BR` / `zh-Hans` on `<html lang>`), keyed by the markup's `data-i18n` / `data-i18n-html` attributes and imported into `TRANSLATIONS` in `main.js`. English is read from the DOM, so there is no English dictionary. Feature copy follows the Microsoft Store listing translations (`luminous-store/listing.csv`); keep each file's register (DE/ES/IT informal, RU formal, UK formal capitalized "Ви").
- `luminous/landing-assets/` — WebP screenshots named `<name>-<LANG>.webp` (dark) and `<name>-light-<LANG>.webp` for each of EN, FR, DE, ES, IT, RU, UK (`UK` is Ukrainian, not the United Kingdom), PT, HI, ZH, AR (guide folders `pt-BR`, `hi`, `zh-Hans`, `ar`), the dynamic-theme frames `theme-dynamic-01..07.webp` (also used by the home page), brand SVGs, and icons in `icons/` (colour baked into each file). Screenshots come from the luminous repo's `docs/user-guide/assets/<locale>/screenshots/{dark,light,dynamic}`, with EN from `en-CA` and FR from `fr-CA`; import them with `bun scripts/import-luminous-screenshots.ts <luminous checkout>` rather than by hand, since some have another name there (`home` is the `landing-home` capture, and the slideshow frames are numbered). The script's tables are the one place that mapping is kept.
- Every screenshot `<img>` carries `?v=<hash>` so Cloudflare's cache can't show an old image after a deploy. The import script stamps it; after changing an image by hand, run `bun scripts/image-versions.ts`. `check-site.ts` fails when one is stale.
- Links into the user guide are written as `./guide/en/<section>/`, optionally with `#anchor`, and take `data-localized-href`; the script swaps `/en/` for the chosen language. A card's link reads "Learn more" and is named for screen readers by `aria-labelledby` (itself, then the card's heading). `scripts/check-site.ts` checks each page and anchor in every language.
- `luminous/llms.txt` — Markdown summary of the page, linked as `rel="alternate"` from both pages.

When changing Luminous copy:

- Every translatable element needs a key: `data-i18n="key"` (text), plus `data-i18n-attr="alt"` to target an attribute, or `data-i18n-html="key"` for trusted markup such as `<code>`. Add the string under the same key in every `i18n/<lang>.js`; a missing key falls back to English and logs a console warning.
- Localized screenshots take `data-localized-src`; the script swaps `-EN.` for `-<LANG>.` in `src`, so all eleven files must exist with matching names. Each screenshot is a `shot-dark` / `shot-light` pair; a missing light file falls back to its dark twin.
- Keep `luminous/llms.txt` and the `SoftwareApplication` JSON-LD (in both `luminous/index.html` and the home page, which share `@id` `https://esoltys.dev/luminous/#app`) in step with release notes.
- When adding a screenshot, add the `<img>` first, then run the import script; it imports whatever the page shows.
- Run `bunx html-validate index.html luminous/index.html luminous/compare/index.html` and `bun scripts/check-site.ts`.

## Luminous user guide (`luminous/guide/`)

`luminous/guide/` is generated. Never edit it here: every publish replaces the whole folder. Its source is the `esoltys/luminous` repository (`docs/user-guide/`), and its generator and checks are `bun run guide:web` there.

The `Publish user guide` workflow in `esoltys/luminous` (`.github/workflows/guide-publish.yml`) builds, checks and pushes it straight to `main` when a Luminous release is published, or when started by hand. Those pushes skip this repository's pull request checks, so the HTML, link, anchor and image checks run over there before anything is pushed.

The guide has its own sitemap (`luminous/guide/sitemap.xml`), listed in `robots.txt`, so publishing never edits files this repository owns. It reads the landing page's `luminous-lang` and `luminous-theme` localStorage keys; keep their names and values.

## External dependencies and services

- Tabler Icons webfont via jsDelivr CDN.
- Google Fonts for typography.
- External profile/music links to LinkedIn, GitHub, Substack, Instagram, Threads, Bluesky, Mastodon, YouTube Music, Spotify, Apple Music, Bandcamp, Unstream, and !earshot.

Be careful when editing external URLs: preserve exact playlist/profile IDs and use HTTPS where available.

## Gotchas

- There is no bundler to catch broken paths, missing classes, invalid HTML, or JavaScript syntax errors. Manually preview after changes.
- GitHub Pages is case-sensitive for asset paths; match filenames exactly.
- The site relies on external CDNs, so local preview may look different if offline or blocked.
- `tmp/` contains scratch/source assets and should not be referenced from production HTML or committed unless intentionally promoting an asset into `images/`.
- Keep production images reasonably small; this is a single static page and image weight directly affects load time.
- The repository may contain local/editor-specific state. Always inspect `git status --short` and do not overwrite or revert unrelated user changes.

## Suggested change workflow for agents

1. Read `index.html`, `styles.css`, and `script.js` before broad changes.
2. Make the smallest coherent edit.
3. Run `git status --short`.
4. Preview locally with `python3 -m http.server 8000` for layout/content changes.
5. Check desktop and mobile widths, and both light/dark color schemes when CSS is touched.
6. For content/link changes, verify links and update structured metadata consistently.
