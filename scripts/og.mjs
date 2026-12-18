// Draws the link pictures (what WhatsApp, Telegram and the rest show for a link to the site): the brand's mark in the
// centre of a dark green ground and one line in lime under it (decided by Dima on 18.12.2026). The mark comes from
// src/app/icon.svg, the line from messages/<language>.json (og.title). Headless Chrome draws a page 1200×630 and saves it as assets/og/og-<language>.png, one per language
// in its own language. Run: npm run og (macOS, Chrome).
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const LOCALES = { he: { dir: "rtl", font: "Heebo" }, ru: { dir: "ltr", font: "Onest" } };
const mark = readFileSync("src/app/icon.svg", "utf8");
const work = mkdtempSync(join(tmpdir(), "og-"));

for (const [locale, { dir, font }] of Object.entries(LOCALES)) {
  const { og } = JSON.parse(readFileSync(`messages/${locale}.json`, "utf8"));
  const html = `<!doctype html><html lang="${locale}" dir="${dir}"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${font}:wght@100&display=block">
<style>
  html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
  /* The ground: ink and moss mixed, as the contact card; the mark's own moss circle stays visible on it. */
  body { background: color-mix(in srgb, #1b1a1a 55%, #3c4927); display: grid; place-content: center; justify-items: center;
         gap: 40px; font-family: "${font}", sans-serif; }
  /* Sized so a square crop of the picture (small previews) keeps the whole mark with air around it. */
  .mark { width: 300px; height: 300px; filter: drop-shadow(0 20px 48px rgb(0 0 0 / 0.3)); }
  .mark svg { width: 100%; height: 100%; display: block; }
  /* The brand's lime. */
  /* A line break in og.title starts a new line (Russian is set in two). */
  .title { color: #dfff75; font-size: 46px; font-weight: 100; line-height: 1.15; white-space: pre-line; text-align: center; }
</style></head><body>
<div class="mark">${mark}</div>
<div class="title">${og.title}</div>
</body></html>`;
  const page = join(work, `og-${locale}.html`);
  writeFileSync(page, html);
  const out = join(process.cwd(), "assets/og", `og-${locale}.png`);
  execFileSync(CHROME, [
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
    "--window-size=1200,630", "--virtual-time-budget=5000", `--screenshot=${out}`, `file://${page}`,
  ], { stdio: "ignore" });
  console.log(`assets/og/og-${locale}.png`);
}
