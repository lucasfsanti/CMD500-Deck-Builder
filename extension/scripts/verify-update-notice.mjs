// "Nova versão disponível" for the extension loaded unpacked (lib/updates):
// management.getSelf() says "development" without any permission, the
// background script reaches GitHub's API without a host permission, and the
// deckbuilder shows the newer release beside "Ver página original" until it's dismissed.
import {
  launchWithFixtures, openPage, waitForDeckbuilder, createReport, fixture, withDeckFormat, DECK_URL, HOST_ID,
} from "./lib/fixture-harness.mjs";

const report = createReport("verify-update-notice");
const { context, errors } = await launchWithFixtures({
  pages: { [DECK_URL]: withDeckFormat(fixture("ligamagic-deck-full.html")) },
});
const worker = context.serviceWorkers().find((w) => w.url().endsWith("background.js"));

const self = await worker.evaluate(async () => {
  const info = await chrome.management.getSelf();
  return { installType: info.installType, version: chrome.runtime.getManifest().version };
});
report.check("an unpacked install reads as \"development\", with no permission", self.installType === "development", JSON.stringify(self));

// The real API, from the background script (CORS, no host permission).
const real = await worker.evaluate(async () => {
  try {
    const response = await fetch("https://api.github.com/repos/lucasfsanti/LigaMagic-Deckbuilder-Enhancer/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
    });
    const body = await response.json();
    return { status: response.status, tag: body.tag_name, rateLimited: response.headers.get("x-ratelimit-remaining") === "0" };
  } catch (error) {
    return { error: String(error) };
  }
});
// A shared IP may have spent GitHub's 60 anonymous requests an hour: that
// answer still came from GitHub, through CORS.
report.check(
  "the background script reaches GitHub's API",
  (real.status === 200 && typeof real.tag === "string") || (real.status === 403 && real.rateLimited),
  JSON.stringify(real),
);

// A newer release than the installed one.
let apiCalls = 0;
await context.route("https://api.github.com/**", (route) => {
  apiCalls++;
  return route.fulfill({
    status: 200,
    contentType: "application/json",
    headers: { "access-control-allow-origin": "*" },
    body: JSON.stringify({
      tag_name: "v9.9.9",
      html_url: "https://github.com/lucasfsanti/LigaMagic-Deckbuilder-Enhancer/releases/tag/v9.9.9",
      draft: false,
      prerelease: false,
    }),
  });
});
await worker.evaluate(() => chrome.storage.local.remove(["updateCheck", "updateDismissed"]));

const deck = await openPage(context, DECK_URL);
await waitForDeckbuilder(deck, { enrichment: false });
const link = deck.locator(`#${HOST_ID} .lmde-update__link`);
await link.waitFor({ timeout: 10000 }).catch(() => undefined);
const shown = await link.count();
report.check("the corner shows the newer release", shown === 1 && (await link.textContent()) === "Nova versão 9.9.9");
if (shown) {
  report.check(
    "it links to the release page",
    (await link.getAttribute("href")) === "https://github.com/lucasfsanti/LigaMagic-Deckbuilder-Enhancer/releases/tag/v9.9.9",
  );
  await deck.screenshot({ path: process.env.LMDE_SHOT ?? "/tmp/update-notice.png", clip: { x: 0, y: 1080, width: 1600, height: 120 } });
  await deck.locator(`#${HOST_ID} .lmde-update__dismiss`).click();
  report.check("✕ hides it", (await link.count()) === 0);
}

await deck.reload();
await waitForDeckbuilder(deck, { enrichment: false });
await deck.waitForTimeout(1500);
report.check("a dismissed version stays hidden", (await link.count()) === 0);
report.check("GitHub was asked once a day, not on every page", apiCalls === 1, `calls: ${apiCalls}`);

report.check("no page errors", errors.length === 0, errors.join("\n"));
await context.close();
report.finish();
