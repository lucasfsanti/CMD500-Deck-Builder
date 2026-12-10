// Browser check for the Android app's script (dist-android/lmde.js): runs it
// in Chromium the way the app's WebView does, without a phone. The script
// goes into every LigaMagic document at document start, in every frame
// (WebViewCompat.addDocumentStartJavaScript), and a stand-in for the app's
// `lmdeNative` bridge answers its requests from this process: storage kept
// here across page loads (the app's database) and Scryfall requests made from
// here (the app's ScryfallProxy). LigaMagic pages come from the fixtures, as
// in the other verify-* scripts; Scryfall is reached live.
//
//   npm install --no-save playwright
//   npm run build:android
//   node scripts/verify-android.mjs
//
// Runs headless in Playwright's Chromium; LMDE_CHANNEL picks another browser
// (msedge…) and LMDE_HEADLESS=0 shows the window.
import { chromium } from "playwright";
import path from "node:path";
import { readFileSync } from "node:fs";
import {
  root,
  HOST_ID,
  OPEN_BUTTON_ID,
  DECK_URL,
  SECOND_DECK_URL,
  SAMPLE_DECK,
  ligaMagicShell,
  createReport,
  deckbuilderShown,
} from "./lib/fixture-harness.mjs";

const bundle = readFileSync(path.join(root, "dist-android/lmde.js"), "utf8");
const report = createReport("verify-android");

// The page side of the app's bridge: what WebViewCompat.addWebMessageListener
// injects, posting to `__lmdeNativeHost` (this process) instead of the app.
const FAKE_BRIDGE = `
  (() => {
    if (!/^https:\\/\\/(www\\.)?ligamagic\\.com\\.br$/.test(location.origin)) return;
    const bridge = {
      onmessage: null,
      postMessage(text) {
        window.__lmdeNativeHost(text, window === window.top).then((reply) => {
          if (reply) bridge.onmessage?.({ data: reply });
        });
      },
    };
    window.lmdeNative = bridge;
  })();
`;

const local = new Map();
const session = new Map();
const requests = [];

async function answer(request) {
  const area = request.area === "session" ? session : local;
  switch (request.op) {
    case "storage.get":
      return Object.fromEntries(request.keys.map((key) => [key, area.get(key) ?? null]));
    case "storage.set":
      for (const [key, value] of Object.entries(request.items)) area.set(key, value);
      return null;
    case "storage.remove":
      for (const key of request.keys) area.delete(key);
      return null;
    case "fetch": {
      const url = new URL(request.url);
      if (url.protocol !== "https:" || url.hostname !== "api.scryfall.com") throw new Error(`Host not allowed: ${url.hostname}`);
      const response = await fetch(url, {
        method: request.method,
        headers: { ...request.headers, "user-agent": "LigaMagicDeckbuilderEnhancer-Android/verify", accept: "application/json" },
        body: request.body,
      });
      return {
        status: response.status,
        statusText: response.statusText,
        contentType: response.headers.get("content-type") ?? "",
        body: await response.text(),
      };
    }
    default:
      throw new Error(`Unknown request: ${request.op}`);
  }
}

const browser = await chromium.launch({
  channel: process.env.LMDE_CHANNEL,
  headless: process.env.LMDE_HEADLESS !== "0",
});
const context = await browser.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true });
const errors = [];
context.on("weberror", (webError) => errors.push(String(webError.error())));

const pages = {
  [DECK_URL]: SAMPLE_DECK,
  [SECOND_DECK_URL]: SAMPLE_DECK,
};
await context.route(/^https:\/\/(www\.)?ligamagic\.com\.br\//, (route) => {
  const raw = pages[route.request().url()];
  if (raw !== undefined && route.request().resourceType() === "document") {
    const html = /<body[\s>]/i.test(raw) ? raw : ligaMagicShell(raw);
    // LigaMagic's pages fit a phone's width (as in ligamagic-deck-mobile.html),
    // so the WebView lays them out 412px wide, not at a desktop's 980px.
    const phoneHtml = html.replace(/<head>/i, '<head><meta name="viewport" content="width=device-width, initial-scale=1">');
    return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: phoneHtml });
  }
  return route.abort();
});
await context.exposeBinding("__lmdeNativeHost", async (_source, text, isMainFrame) => {
  const request = JSON.parse(text);
  requests.push({ ...request, isMainFrame });
  // The app answers the top frame only (ExtensionBridge.onMessage).
  if (!isMainFrame) return null;
  try {
    return JSON.stringify({ id: request.id, ok: true, result: await answer(request) });
  } catch (error) {
    return JSON.stringify({ id: request.id, ok: false, error: String(error.message ?? error) });
  }
});
await context.addInitScript(FAKE_BRIDGE);
await context.addInitScript(bundle);

try {
  const page = await context.newPage();
  const directScryfall = [];
  page.on("request", (request) => {
    if (request.url().startsWith("https://api.scryfall.com/")) directScryfall.push(request.url());
  });
  const pageChromeBefore = await page.evaluate(() => typeof window.chrome);
  await page.goto(DECK_URL, { waitUntil: "domcontentloaded" });

  const mounted = await page
    .waitForFunction((hostId) => Boolean(document.getElementById(hostId)?.shadowRoot?.querySelector(".lmde-tab__body")), HOST_ID, { timeout: 15000 })
    .then(() => true, () => false);
  report.check("deckbuilder mounted from the injected script, with the UI bundled in", mounted);
  await page.waitForTimeout(Number(process.env.LMDE_ENRICH_WAIT ?? 4000));

  report.check(
    "the view choice is read through the app's storage",
    requests.some((r) => r.op === "storage.get" && r.keys.includes("deckbuilderView")),
  );
  const scryfallThroughApp = requests.filter((r) => r.op === "fetch" && r.url.startsWith("https://api.scryfall.com/"));
  report.check("Scryfall is asked through the app", scryfallThroughApp.length > 0, `${scryfallThroughApp.length} request(s)`);
  report.check("the page itself never calls Scryfall", directScryfall.length === 0, directScryfall.join(", ") || undefined);
  const pageStorage = await page.evaluate(() => Object.keys(localStorage).filter((key) => key.startsWith("lmde:")));
  report.check("nothing kept in LigaMagic's own localStorage", pageStorage.length === 0, pageStorage.join(", ") || undefined);
  report.check(
    "LigaMagic's window.chrome left as it was",
    (await page.evaluate(() => typeof window.chrome)) === pageChromeBefore,
  );

  // On a phone, view, grouping and sort sit in the "Exibição" menu beside
  // "Filtros", each named, in place of the view controls in the toolbar.
  const toolbar = await page.evaluate((hostId) => {
    const root = document.getElementById(hostId).shadowRoot;
    const shown = (element) => Boolean(element && element.getClientRects().length);
    const button = [...root.querySelectorAll(".lmde-toolbar button")].find((b) => b.textContent.includes("Exibição"));
    return {
      width: window.innerWidth,
      button: shown(button),
      inlineSelects: [...root.querySelectorAll(".lmde-toolbar__view")].filter(shown).length,
    };
  }, HOST_ID);
  report.check(
    '"Exibição" in the toolbar, in place of the view, grouping and sort controls',
    toolbar.button && toolbar.inlineSelects === 0,
    `${toolbar.width}px wide, ${toolbar.inlineSelects} view control(s) in the row`,
  );
  const menu = await page.evaluate((hostId) => {
    const root = document.getElementById(hostId).shadowRoot;
    [...root.querySelectorAll(".lmde-toolbar button")].find((b) => b.textContent.includes("Exibição"))?.click();
    return new Promise((resolve) =>
      requestAnimationFrame(() => {
        const panel = root.querySelector('.lmde-toolbar [role="dialog"]');
        resolve({
          names: [...(panel?.querySelectorAll(".lmde-filter__heading") ?? [])].map((heading) => heading.textContent),
          controls: panel?.querySelectorAll('[role="radiogroup"], [role="listbox"]').length ?? 0,
          insideScreen: panel ? panel.getBoundingClientRect().right <= window.innerWidth : false,
        });
      }),
    );
  }, HOST_ID);
  report.check(
    '"Exibição" opens Visualização, Agrupar por and Ordenar por, within the screen',
    menu.names.join("|") === "Visualização|Agrupar por|Ordenar por" && menu.controls === 3 && menu.insideScreen,
    menu.names.join(", "),
  );
  await page.keyboard.press("Escape");
  const menuClosed = await page.evaluate(
    (hostId) => !document.getElementById(hostId).shadowRoot.querySelector('.lmde-toolbar [role="dialog"]'),
    HOST_ID,
  );
  report.check('"Exibição" closes on Escape', menuClosed);

  // LigaMagic's hidden editor (and any frame) stays without the deckbuilder.
  const requestsBeforeFrame = requests.length;
  await page.evaluate((url) => {
    const frame = document.createElement("iframe");
    frame.id = "verify-frame";
    frame.src = url;
    document.documentElement.append(frame);
    return new Promise((resolve) => frame.addEventListener("load", resolve, { once: true }));
  }, SECOND_DECK_URL);
  await page.waitForTimeout(1000);
  const frameHasDeckbuilder = await page.evaluate(
    (hostId) => Boolean(document.getElementById("verify-frame").contentDocument?.getElementById(hostId)),
    HOST_ID,
  );
  report.check("no deckbuilder inside a frame", !frameHasDeckbuilder);
  report.check(
    "a frame sends nothing to the app",
    requests.slice(requestsBeforeFrame).every((r) => r.isMainFrame),
  );

  // "Ver página original" is remembered across page loads, in the app's storage.
  await page.evaluate((hostId) => {
    const button = [...document.getElementById(hostId).shadowRoot.querySelectorAll("button")].find((b) =>
      b.textContent.includes("Ver página original"),
    );
    button?.click();
  }, HOST_ID);
  await page.waitForTimeout(500);
  report.check("\"Ver página original\" stored in the app", local.get("deckbuilderView") === '"original"', local.get("deckbuilderView"));
  await page.goto(SECOND_DECK_URL, { waitUntil: "domcontentloaded" });
  const openButtonShown = await page
    .waitForFunction((id) => Boolean(document.getElementById(id)), OPEN_BUTTON_ID, { timeout: 10000 })
    .then(() => true, () => false);
  report.check("the next deck page opens on LigaMagic's page, with the floating button", openButtonShown && !(await deckbuilderShown(page)));
} finally {
  await browser.close();
}
report.finish(errors);
