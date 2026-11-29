// Renders scripts/luminous-social/luminous-social.html to luminous/luminous-social.png (1280×640)
// with headless Chrome or Edge (set LUMINOUS_CHROME to override the path).
// Usage: bun scripts/render-luminous-social.ts
import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const page = path.join(root, "scripts", "luminous-social", "luminous-social.html");
const out = path.join(root, "luminous", "luminous-social.png");

const browser = [
  process.env.LUMINOUS_CHROME,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((p): p is string => !!p && fs.existsSync(p));
if (!browser) {
  console.error("No Chrome/Edge/Chromium found; set LUMINOUS_CHROME to its path.");
  process.exit(1);
}

const result = spawnSync(
  browser,
  [
    "--headless=new",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    // The page loads the mark and screenshot from sibling folders over file://.
    "--allow-file-access-from-files",
    // Wait for the web fonts before capturing.
    "--virtual-time-budget=8000",
    "--window-size=1280,640",
    `--screenshot=${out}`,
    pathToFileURL(page).href,
  ],
  { stdio: ["ignore", "ignore", "inherit"] },
);
if (result.status !== 0) {
  console.error(`Render failed (${result.error?.message ?? `exit ${result.status}`}).`);
  process.exit(1);
}
console.log(`Wrote ${path.relative(root, out)}.`);
