// The loading screen (DeckSkeleton) in the loaded deck's shape, at desktop,
// tablet and phone widths, on a deck with card search (the user's own) and
// one without: the toolbar's pieces, the zone headers, group labels and card
// rows take the same room before and after the cards arrive, so the page
// doesn't jump. Scryfall's answers are held back until the loading screen
// has been measured, then let through.
//
//   npm run build
//   node scripts/verify-loading-screen.mjs
//
// Phone and tablet sizes are served with LigaMagic's phone viewport
// (width=device-width), as the real site has.

// Lets the routes below see the extension's service worker's requests (its
// Scryfall calls); set before Playwright loads.
process.env.PW_EXPERIMENTAL_SERVICE_WORKER_NETWORK_EVENTS = "1";
const { launchWithFixtures, createReport, fixture, withDeckFormat, ligaMagicShell, HOST_ID, DECK_URL } = await import(
  "./lib/fixture-harness.mjs"
);

const report = createReport("verify-loading-screen");
const OWN_DECK_URL = "https://www.ligamagic.com.br/?view=dks/deck&id=99002";
const VIEWPORT_META = '<meta name="viewport" content="width=device-width, initial-scale=1">';

function withPhoneViewport(raw) {
  const html = /<body[\s>]/i.test(raw) ? raw : ligaMagicShell(raw);
  return html.replace(/<head>/i, `<head>${VIEWPORT_META}`);
}

const pages = {
  [DECK_URL]: withPhoneViewport(withDeckFormat(fixture("ligamagic-deck-full.html"))),
  [OWN_DECK_URL]: withPhoneViewport(fixture("ligamagic-deck-own/deck.html")),
};
const SIZES = [
  { name: "desktop 1600px", width: 1600, height: 1000, mobile: false },
  { name: "laptop 1100px", width: 1100, height: 800, mobile: false },
  { name: "tablet 800px", width: 800, height: 1000, mobile: true },
  { name: "phone 412px", width: 412, height: 915, mobile: true },
  { name: "phone 360px", width: 360, height: 780, mobile: true },
];
const DECKS = [
  { name: "own deck (with search)", url: OWN_DECK_URL },
  { name: "another's deck", url: DECK_URL },
];

/** Where things are, in the loading screen or in the loaded deck. */
function measure(page, scopeSelector) {
  return page.evaluate(
    ({ hostId, scopeSelector }) => {
      const scope = document.getElementById(hostId).shadowRoot.querySelector(scopeSelector);
      const box = (el) => {
        const r = el.getBoundingClientRect();
        return [r.left, r.top, r.width, r.height].map(Math.round).join(",");
      };
      const height = (selector) => {
        const el = scope.querySelector(selector);
        return el ? Math.round(el.getBoundingClientRect().height) : undefined;
      };
      const toolbar = scope.querySelector(".lmde-toolbar");
      return {
        toolbar: box(toolbar),
        toolbarPieces: [...toolbar.children].filter((el) => el.getClientRects().length).map(box),
        deckListTop: Math.round(scope.querySelector(".lmde-tab__deck-list").getBoundingClientRect().top),
        zoneHeaders: [...scope.querySelectorAll(".lmde-zone__header")].map((el) => Math.round(el.getBoundingClientRect().height)),
        groupLabel: height(".lmde-group__label"),
        row: height(".lmde-skeleton__row, .lmde-card"),
      };
    },
    { hostId: HOST_ID, scopeSelector },
  );
}

for (const size of SIZES) {
  for (const deck of DECKS) {
    const label = `${size.name}, ${deck.name}`;
    const { context, errors } = await launchWithFixtures({
      pages,
      viewport: { width: size.width, height: size.height },
      isMobile: size.mobile,
      hasTouch: size.mobile,
    });
    try {
      const held = [];
      let holding = true;
      await context.route(/^https:\/\/api\.scryfall\.com\//, (route) => (holding ? held.push(route) : route.continue()));
      const page = await context.newPage();
      await page.goto(deck.url, { waitUntil: "domcontentloaded" });

      const loadingShown = await page
        .waitForFunction(
          (id) => document.getElementById(id)?.shadowRoot?.querySelector(".lmde-tab__skeleton")?.textContent.includes("Carregando as cartas"),
          HOST_ID,
          { timeout: 15000 },
        )
        .then(() => true, () => false);
      report.check(`${label}: loading screen shown while the cards load`, loadingShown);
      if (!loadingShown) continue;
      const loading = await measure(page, ".lmde-tab__skeleton");

      holding = false;
      for (const route of held.splice(0)) await route.continue();
      await page.waitForFunction((id) => Boolean(document.getElementById(id)?.shadowRoot?.querySelector(".lmde-tab__body")), HOST_ID, {
        timeout: 20000,
      });
      await page.waitForTimeout(1500);
      const loaded = await measure(page, ".lmde-tab__body");

      report.check(
        `${label}: toolbar pieces in the same places`,
        loading.toolbar === loaded.toolbar && loading.toolbarPieces.join(" ") === loaded.toolbarPieces.join(" "),
        `loading ${loading.toolbarPieces.join(" ")} / loaded ${loaded.toolbarPieces.join(" ")}`,
      );
      report.check(
        `${label}: deck list starts where it will stay`,
        loading.deckListTop === loaded.deckListTop,
        `${loading.deckListTop} / ${loaded.deckListTop}`,
      );
      report.check(
        `${label}: zone headers, group labels and card rows as tall`,
        loading.zoneHeaders.join() === loaded.zoneHeaders.join() &&
          loading.groupLabel === loaded.groupLabel &&
          loading.row === loaded.row,
        `headers ${loading.zoneHeaders} / ${loaded.zoneHeaders}, label ${loading.groupLabel} / ${loaded.groupLabel}, row ${loading.row} / ${loaded.row}`,
      );
      if (errors.length) report.check(`${label}: no page errors`, false, errors.join(" | "));
    } finally {
      await context.close();
    }
  }
}
report.finish();
