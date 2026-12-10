// Firefox check for the dist-firefox/ build: launches the installed Firefox
// in a temporary profile through WebDriver BiDi, installs the extension as a
// temporary add-on and opens a live, public LigaMagic deck page. It checks
// that the deckbuilder mounts (content script, dynamic import of ui.js) and
// that cards get enriched from Scryfall (background event page and
// messaging). Unlike the verify-* scripts it reaches the live LigaMagic site.
//
//   npm install --no-save puppeteer-core
//   npm run build:firefox
//   node scripts/verify-firefox.mjs [deck URL]
//
// LMDE_FIREFOX points to another firefox executable; LMDE_HEADLESS=0 shows
// the window.
import puppeteer from "puppeteer-core";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const deckUrl = process.argv[2] ?? "https://www.ligamagic.com.br/?view=dks/deck&id=10328367";
const HOST_ID = "commander-500-deckbuilder-root";

let failed = false;
const check = (ok, label, detail) => {
  if (!ok) failed = true;
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}${detail === undefined ? "" : `  (${JSON.stringify(detail)})`}`);
};

const browser = await puppeteer.launch({
  browser: "firefox",
  executablePath: process.env.LMDE_FIREFOX ?? "C:/Program Files/Mozilla Firefox/firefox.exe",
  headless: process.env.LMDE_HEADLESS !== "0",
});
try {
  const id = await browser.installExtension(path.join(root, "dist-firefox"));
  check(Boolean(id), "extension installed as a temporary add-on");

  const page = await browser.newPage();
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(deckUrl, { waitUntil: "load" });

  const mounted = await page
    .waitForFunction(
      (hostId) => document.getElementById(hostId)?.shadowRoot?.textContent?.includes("Main Deck"),
      { timeout: 30000 },
      HOST_ID,
    )
    .then(() => true, () => false);
  check(mounted, "deckbuilder mounted on the deck page (content script + ui.js import)");

  if (mounted) {
    const legality = await page
      .waitForFunction(
        (hostId) => {
          const text = document.getElementById(hostId).shadowRoot.textContent;
          const match = text.match(/Nenhuma carta ilegal|\d+ cartas? ilega(?:l|is)/);
          return match && match[0];
        },
        { timeout: 45000 },
        HOST_ID,
      )
      .then((handle) => handle.jsonValue(), () => null);
    check(Boolean(legality), "cards enriched from Scryfall through the background script", legality);

    const summary = await page.evaluate((hostId) => {
      const shadow = document.getElementById(hostId).shadowRoot;
      return {
        rows: shadow.querySelectorAll("[data-card-id], .lmde-card-row, .lmde-row").length,
        checks: shadow.querySelector(".lmde-deckbar__checks")?.textContent?.replace(/\s+/g, " ").trim().slice(0, 160),
      };
    }, HOST_ID);
    check(summary.checks !== undefined, "deck bar with the deck's value and legality", summary);
  }

  const ownErrors = errors.filter((e) => /moz-extension|lmde|deckbuilder|content\.js|ui\.js/i.test(e));
  check(ownErrors.length === 0, "no extension errors in the page console", ownErrors.slice(0, 5));
} finally {
  await browser.close();
}
console.log(failed ? "verify-firefox: FAILED" : "verify-firefox: all checks passed");
process.exit(failed ? 1 : 0);
