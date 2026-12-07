// Task 2.4 / ligamagic-native-chrome / all-ligamagic-formats: what the
// deckbuilder checks follows the format the deck is saved with on LigaMagic
// (its deck header), inside the shadow root.
import {
  launchWithFixtures, openPage, waitForDeckbuilder, createReport, buildDeckPage, SAMPLE_DECK_SPEC, DECK_URL, SECOND_DECK_URL,
} from "./lib/fixture-harness.mjs";

const MODERN_URL = "https://www.ligamagic.com.br/?view=dks/deck&id=99101";
const C10_URL = "https://www.ligamagic.com.br/?view=dks/deck&id=99102";

const report = createReport("verify-legality");
const { context, errors } = await launchWithFixtures({
  pages: {
    [DECK_URL]: buildDeckPage({ ...SAMPLE_DECK_SPEC, format: [35, "Commander 500"] }),
    [SECOND_DECK_URL]: buildDeckPage({ ...SAMPLE_DECK_SPEC, format: [31, "Duel Commander 500"] }),
    [MODERN_URL]: buildDeckPage({ ...SAMPLE_DECK_SPEC, format: [3, "Modern"] }),
    [C10_URL]: buildDeckPage({ ...SAMPLE_DECK_SPEC, format: [37, "Commander 10"] }),
  },
});

// Gauges validate against a cap; .c500-stat totals are shown unvalidated.
const footerGauges = (page) => page.locator("footer.c500-footer .c500-gauge:not(.c500-stat)").count();
const footerStats = (page) => page.locator("footer.c500-footer .c500-stat").allTextContents();
const gaugeCaps = (page) => page.locator("footer.c500-footer .c500-gauge__cap").allTextContents();

const c500Page = await openPage(context, DECK_URL);
await waitForDeckbuilder(c500Page);
const c500 = (await c500Page.locator(".c500-legality").textContent())?.trim();
report.check("legality known for a deck saved as Commander 500", (await c500Page.locator(".c500-legality--unknown").count()) === 0, c500);
report.check("deck bar shows Commander 500", (await c500Page.locator(".c500-deckbar__format").textContent()) === "Commander 500");
report.check("no Duel as-of date on Commander 500", (await c500Page.locator(".c500-legality__as-of").count()) === 0);
report.check("Commander 500 shows budget and card count", (await footerGauges(c500Page)) === 2);

const duelPage = await openPage(context, SECOND_DECK_URL);
await waitForDeckbuilder(duelPage);
const duel = (await duelPage.locator(".c500-legality").textContent())?.trim();
report.check("deck bar shows Duel Commander 500", (await duelPage.locator(".c500-deckbar__format").textContent()) === "Duel Commander 500");
report.check("Duel legality shows its as-of date", (await duelPage.locator(".c500-legality__as-of").count()) > 0, duel);
report.check("no format select to override it", (await duelPage.locator(".c500-tab__format-select").count()) === 0);

const modernPage = await openPage(context, MODERN_URL);
await waitForDeckbuilder(modernPage);
const modern = (await modernPage.locator(".c500-legality").textContent())?.trim();
report.check("deck bar shows Modern, with no Commander 500 note", (await modernPage.locator(".c500-deckbar__format").textContent()) === "Modern");
const modernStats = await footerStats(modernPage);
report.check("Modern validates neither budget nor card count", (await footerGauges(modernPage)) === 0);
report.check("Modern still shows its total value and card total", modernStats.length === 2 && modernStats[0].includes("valor total") && /cartas$/.test(modernStats[1]), JSON.stringify(modernStats));
report.check("Modern legality is checked", (await modernPage.locator(".c500-legality--unknown, .c500-legality--unchecked").count()) === 0, modern);
report.check("Modern cards have a quantity control", (await modernPage.locator(".c500-zone[data-zone='mainDeck'] .c500-card .c500-qty-stepper").count()) > 1);

const c10Page = await openPage(context, C10_URL);
await waitForDeckbuilder(c10Page);
const caps = await gaugeCaps(c10Page);
report.check("Commander 10 checks budget and card count", (await footerGauges(c10Page)) === 2, JSON.stringify(caps));
const budgetFill = await c10Page.locator("footer.c500-footer .c500-gauge").first().getAttribute("class");
report.check("Commander 10 budget uses its own R$10 cap (the sample deck costs ~R$47)", budgetFill?.includes("c500-gauge--over") ?? false, budgetFill);

await modernPage.screenshot({ path: "verify-legality-modern.png" });
await context.close();
report.finish(errors);
