// Shared setup for the scripts/verify-*.mjs browser checks: loads the built
// extension from dist/ into Chromium and serves LigaMagic pages from the
// recorded fixtures in test/fixtures/, so the checks run the in-page
// deckbuilder without touching the live LigaMagic site. Scryfall is still
// reached live, for card enrichment.
import { chromium } from "playwright";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";

export const root = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
const extensionPath = path.join(root, "dist");

export const HOST_ID = "commander-500-deckbuilder-root";
export const OPEN_BUTTON_ID = "commander-500-open-button";

export const DECK_URL = "https://www.ligamagic.com.br/?view=dks/deck&id=1";
export const SECOND_DECK_URL = "https://www.ligamagic.com.br/?view=dks/deck&id=2";
export const COLLECTION_URL = "https://www.ligamagic.com.br/?view=colecao/colecao";
export const UNRELATED_URL = "https://www.ligamagic.com.br/?view=forum/mensagem&id=1";

/**
 * LigaMagic's page layout, reduced to what the deckbuilder interacts with
 * (ligamagic-native-chrome): the orange `#main-header` with its logo slot,
 * search, account and main menu; the content in `main`; the footer. The
 * page's deck-menu handlers are stubbed: the dialog ones open a fixed
 * `.jquery-modal.blocker` at z-index 9999, like LigaMagic's own dialogs.
 * Fragment fixtures (no <body>) are served inside it.
 */
export function ligaMagicShell(content) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  body { margin: 0; font: 12px arial, helvetica, sans-serif; color: #4a4a4a; }
  #main-header { background: #ff5a00; z-index: 2; }
  #main-header .navbar { position: relative; height: 62px; }
  #main-header .col { position: relative; width: 760px; margin: 0 auto; height: 62px; }
  #main-header .l-header-logo { position: absolute; left: 0; top: 11px; width: 100px; height: 36px; }
  #main-header .l-header-logo .logo { display: block; width: 88px; height: 36px; background: #fff; border-radius: 4px; }
  #main-header form { position: absolute; left: 190px; top: 14px; }
  #main-header form input { width: 260px; height: 28px; }
  #main-header .account { position: absolute; right: 0; top: 20px; color: #fff; }
  #main-header .account-menu { display: none; position: absolute; right: 0; top: 24px; width: 180px; height: 120px; background: #fff; border: 1px solid #ccc; }
  #main-header .account:hover .account-menu, #main-header .account.open .account-menu { display: block; }
  #main-header .main-menu { height: 41px; display: flex; justify-content: center; gap: 24px; align-items: center; }
  #main-header .main-menu a { font: 500 13px "Open Sans", sans-serif; color: #fff; text-decoration: none; }
  .jquery-modal.blocker { position: fixed; inset: 0; z-index: 9999; background: rgba(0,0,0,.75); display: flex; align-items: center; justify-content: center; }
  .jquery-modal .modal { width: 400px; height: 200px; background: #fff; }
  </style></head><body>
  <header id="main-header" class="l-header">
    <nav class="navbar"><div class="col">
      <div class="l-header-logo"><a href="https://www.ligamagic.com.br/"><span class="logo" role="img" aria-label="LigaMagic"></span></a></div>
      <form action="https://www.ligamagic.com.br/"><input type="text" name="card" placeholder="Busca"></form>
      <div class="account"><a href="https://www.ligamagic.com.br/?view=mp/showcase/home">Minha Conta</a>
        <div class="account-menu" id="account-menu">Meus pedidos</div></div>
    </div></nav>
    <div class="main-menu"><div class="menu-option"><a href="https://www.ligamagic.com.br/?view=artigos/home">Artigos</a></div>
      <div class="menu-option"><a href="https://www.ligamagic.com.br/?view=dks/decks">Decks</a></div></div>
  </header>
  <div id="header-filters"></div>
  <main class="main container">${content}</main>
  <footer class="main-footer" style="position: relative; height: 400px; background: #222; color: #fff">LigaMagic</footer>
  <script>
    window.__dialogs = [];
    function openDialog(name) {
      window.__dialogs.push(name);
      const blocker = document.createElement("div");
      blocker.className = "jquery-modal blocker current";
      blocker.innerHTML = '<div class="modal" data-dialog="' + name + '">' + name + '</div>';
      blocker.addEventListener("click", (e) => { if (e.target === blocker) blocker.remove(); });
      document.body.appendChild(blocker);
    }
    window.viewdeck = {
      buy: () => openDialog("buy"), share: () => openDialog("share"), export: () => openDialog("export"),
      language: () => window.__dialogs.push("language"), delete: () => window.__dialogs.push("delete"),
      menuShow: () => {}, menuMouseup: () => {},
    };
    window.simulation = { openModal: () => openDialog("simulation") };
  </script>
  </body></html>`;
}

export function fixture(name) {
  return readFileSync(path.join(root, "test/fixtures", name), "utf8");
}

/**
 * Launches Microsoft Edge (Chromium) in a throwaway profile with the unpacked
 * extension. Branded Chrome ignores `--load-extension`, and Playwright's own
 * Chromium build fails to start on the maintainer's machine (a Windows
 * side-by-side error); Edge loads it. Override with LMDE_CHANNEL.
 * `pages` maps a LigaMagic URL to the HTML served for it; any other LigaMagic
 * request (images, scripts) is aborted. Headed by default; set
 * LMDE_HEADLESS=1 for headless mode, which also runs extensions.
 */
export async function launchWithFixtures({ pages, viewport, ...options } = {}) {
  const userDataDir = mkdtempSync(path.join(tmpdir(), "lmde-ext-"));
  const context = await chromium.launchPersistentContext(userDataDir, {
    channel: process.env.LMDE_CHANNEL ?? "msedge",
    headless: process.env.LMDE_HEADLESS === "1",
    viewport: viewport ?? { width: 1600, height: 1200 },
    args: [`--disable-extensions-except=${extensionPath}`, `--load-extension=${extensionPath}`],
    ...options,
  });
  let worker = context.serviceWorkers().find((w) => w.url().endsWith("background.js"));
  worker ??= await context.waitForEvent("serviceworker", { timeout: 10000 }).catch(() => undefined);
  context.extensionId = worker?.url().split("/")[2];

  const errors = [];
  context.on("weberror", (webError) => errors.push(String(webError.error())));

  await context.route(/^https:\/\/(www\.)?ligamagic\.com\.br\//, (route) => {
    const raw = pages?.[route.request().url()];
    const html = raw !== undefined && !/<body[\s>]/i.test(raw) ? ligaMagicShell(raw) : raw;
    if (html !== undefined && route.request().resourceType() === "document") {
      return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: html });
    }
    return route.abort();
  });

  return { context, errors };
}

/** Opens `url` in a new page and returns it once the DOM has loaded. */
export async function openPage(context, url) {
  const page = await context.newPage();
  page.uiRequests = [];
  page.on("request", (request) => {
    if (/^chrome-extension:\/\/[^/]+\/ui\.js/.test(request.url())) page.uiRequests.push(request.url());
  });
  page.on("console", (msg) => {
    // LigaMagic's own images and scripts are aborted on purpose; skip those.
    if (msg.type() === "error" && !msg.text().includes("net::ERR_FAILED")) console.log(`[page error] ${msg.text()}`);
  });
  await page.goto(url, { waitUntil: "domcontentloaded" });
  return page;
}

/** Whether the deckbuilder is rendered inside the host's shadow root and visible. */
export function deckbuilderShown(page) {
  return page.evaluate((hostId) => {
    const host = document.getElementById(hostId);
    if (!host?.shadowRoot || host.style.display === "none") return false;
    return host.shadowRoot.textContent.includes("Commander 500");
  }, HOST_ID);
}

/** Waits until the deckbuilder shows and Scryfall enrichment has settled. */
export async function waitForDeckbuilder(page, { enrichment = true } = {}) {
  await page.waitForFunction((hostId) => {
    const root = document.getElementById(hostId)?.shadowRoot;
    return Boolean(root?.querySelector(".lmde-tab__body"));
  }, HOST_ID, { timeout: 15000 });
  if (enrichment) {
    // Cards regroup as Scryfall enrichment resolves (one batched request for
    // a fixture deck); give it time to settle before any pointer work.
    await page.waitForTimeout(Number(process.env.LMDE_ENRICH_WAIT ?? 6000));
  }
}

/** Collects named boolean checks and exits non-zero if any failed. */
/**
 * Opens a zone that starts collapsed (Sideboard and Maybeboard do), for
 * checks that need its cards or its drop area.
 */
export async function expandZone(page, zone) {
  const toggle = page.locator(`.lmde-zone[data-zone='${zone}'] .lmde-zone__header--toggle`);
  if ((await toggle.getAttribute("aria-expanded")) === "false") await toggle.click();
  await page.locator(`.lmde-zone[data-zone='${zone}'] .lmde-zone__dropzone`).waitFor();
}

export function createReport(name) {
  const results = [];
  return {
    check(label, ok, detail) {
      results.push({ label, ok: Boolean(ok) });
      console.log(`${ok ? "PASS" : "FAIL"}  ${label}${detail !== undefined ? `  (${detail})` : ""}`);
    },
    finish(errors = []) {
      if (errors.length) console.log("Page errors:", errors);
      const failed = results.filter((r) => !r.ok).length + errors.length;
      console.log(`${name}: ${failed === 0 ? "all checks passed" : `${failed} problem(s)`}`);
      process.exitCode = failed === 0 ? 0 : 1;
    },
  };
}

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// A tiny inline image, so card art "loads" while LigaMagic's CDN is blocked.
const ART = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="146" height="204"><rect width="146" height="204" fill="#5a6b7a"/></svg>');
let artId = 0;

function cardLine([name, price, quantity = 1, manaSlugs]) {
  const lcId = `lc${++artId}`;
  const manaHtml = manaSlugs
    ? `<div class="deck-cmc"><span class="txt-mana">${manaSlugs.map((slug) => `<abbr class="mtg-symbol mtg-symbol-${slug}"></abbr>`).join("")}</span></div>`
    : "";
  const priceHtml = price === undefined ? "" : `<font class="pdeck_preco_2">${price.toFixed(2).replace(".", ",")}</font>`;
  return `<div class="deck-line"><div class="deck-box-left"><div class="deck-qty">${quantity}&nbsp;&nbsp;</div>` +
    `<div class="deck-card"><a data-lc-id="${lcId}" href="/?view=cards/card&card=${encodeURIComponent(name).replace(/%20/g, "+")}">${escapeHtml(name)}</a></div>` +
    `<div id="sticky_${lcId}_" style="display:none"><img src="${ART}"></div></div>` +
    `<div class="deck-box-right">${manaHtml}<div class="deck-price">${priceHtml}</div></div></div>`;
}

function headerLine(label, count, first = false) {
  return `<div class="deck-line"><div class="deck-type${first ? " deck-type-first" : ""}">${label} <i>(${count})</i></div></div>`;
}

/**
 * Builds a deck view page in LigaMagic's markup (the "Padrão" tab container,
 * zone headers and card lines that deck-page-parser.ts reads) from card
 * lists of `[englishName, price, quantity?, manaSymbolSlugs?]` (LigaMagic's
 * `mtg-symbol-<slug>` classes, e.g. "g", "dois").
 */
/**
 * LigaMagic's deck header with only the saved format, which decides what the
 * deckbuilder checks (all-ligamagic-formats). LigaMagic's ids: 35 Commander
 * 500, 31 Duel Commander 500, 3 Modern…
 */
export function deckFormatHeader(id, label) {
  return (
    `<div id="deck-header"><div class="leftblock"><div class="title"><span>Deck</span></div>` +
    `<div class="format"><a href="https://www.ligamagic.com.br/?view=dks/decks&amp;filtro_formato=${id}">${label}</a></div></div></div>`
  );
}

/** A deck page with a format header added at the top of its body. */
export function withDeckFormat(html, id = 35, label = "Commander 500") {
  const header = deckFormatHeader(id, label);
  // A fragment fixture (no <body>) is wrapped in ligaMagicShell later.
  return /<body[^>]*>/i.test(html) ? html.replace(/<body[^>]*>/i, (body) => body + header) : header + html;
}

export function buildDeckPage({ commander, partner, main, maybe = [], sideboard = [], format = [35, "Commander 500"] }) {
  const lines = [headerLine("Comandante", 1, true), cardLine(commander)];
  if (partner) lines.push(headerLine("Comandante Parceiro", 1), cardLine(partner));
  lines.push(headerLine("Cartas", main.length), ...main.map(cardLine));
  const blocks = [`<div class="pdeck-block">${lines.join("")}</div>`];
  if (sideboard.length) blocks.push(`<hr class="pdeck-maybe"><div class="pdeck-block">${headerLine("Sideboard", sideboard.length, true)}${sideboard.map(cardLine).join("")}</div>`);
  if (maybe.length) blocks.push(`<hr class="pdeck-maybe"><div class="pdeck-block">${headerLine("Maybeboard", maybe.length, true)}${maybe.map(cardLine).join("")}</div>`);
  const header = format ? deckFormatHeader(...format) : "";
  return `<!doctype html><html lang="pt-br"><head><meta charset="utf-8"><title>Deck | LigaMagic</title></head><body>${header}<div id="dk-val-1-1">${blocks.join("")}</div></body></html>`;
}

/**
 * A Xyris deck with several real cards per type, so Scryfall groups Main
 * Deck into multiple columns with three or more cards each. No partner, so
 * Comandante Parceiro is free as a drop target.
 */
export const SAMPLE_DECK_SPEC = {
  commander: ["Xyris, the Writhing Storm", 2.34],
  main: [
    ["Llanowar Elves", 0.96, 1, ["g"]], ["Birds of Paradise", 9.5, 1, ["g"]], ["Elvish Mystic", 0.8], ["Fyndhorn Elves", 1.2], ["Sakura-Tribe Elder", 1.5],
    ["Cultivate", 0.9], ["Kodama's Reach", 1.1], ["Rampant Growth", 0.7], ["Explore", 0.5],
    ["Counterspell", 2.0], ["Brainstorm", 7.54], ["Lightning Bolt", 8.0],
    ["Sol Ring", 6.84], ["Arcane Signet", 3.2], ["Mind Stone", 1.0],
    ["Forest", 0.05, 10], ["Island", 0.05, 8],
  ],
  maybe: [["Rhystic Study", 45.0], ["Ponder", 1.5]],
};
export const SAMPLE_DECK = buildDeckPage(SAMPLE_DECK_SPEC);
