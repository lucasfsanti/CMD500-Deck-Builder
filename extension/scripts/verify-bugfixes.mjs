// Regression checks from earlier fixes, on the in-page build: bounded
// Scryfall request volume, legality resolving, budget scope (Main Deck and
// Comandante Parceiro only, basic lands excluded), the three grouping axes,
// and artwork in Visual view.
import {
  launchWithFixtures, openPage, waitForDeckbuilder, createReport, SAMPLE_DECK, SAMPLE_DECK_SPEC, DECK_URL,
} from "./lib/fixture-harness.mjs";

const report = createReport("verify-bugfixes");
const { context, errors } = await launchWithFixtures({ pages: { [DECK_URL]: SAMPLE_DECK }, viewport: { width: 1600, height: 3200 } });

// Scryfall is called from the service worker; its requests show up on the context.
const scryfallRequests = [];
context.on("request", (request) => {
  if (request.url().includes("api.scryfall.com")) scryfallRequests.push(request.url());
});

const page = await openPage(context, DECK_URL);
await waitForDeckbuilder(page);

// --- Scryfall request volume: a handful of batched calls, not one per card ---
const collectionCalls = scryfallRequests.filter((u) => u.includes("/cards/collection")).length;
report.check(
  "bounded Scryfall request volume",
  scryfallRequests.length < 20,
  `${scryfallRequests.length} requests, ${collectionCalls} batched`,
);

// --- Legality resolves ---
report.check("legality resolved", (await page.locator(".lmde-validation[data-legality='unknown']").count()) === 0, (await page.locator(".lmde-validation").textContent())?.trim());

// --- Budget scope ---
const BASIC_LANDS = new Set(["Plains", "Island", "Swamp", "Mountain", "Forest", "Wastes"]);
const expected = [...SAMPLE_DECK_SPEC.main, ...(SAMPLE_DECK_SPEC.partner ? [SAMPLE_DECK_SPEC.partner] : [])]
  .filter(([name]) => !BASIC_LANDS.has(name))
  .reduce((sum, [, price, quantity = 1]) => sum + (price ?? 0) * quantity, 0);
const budgetText = await page.locator(".lmde-total__amount").first().textContent();
const displayed = Number.parseFloat((budgetText ?? "").replace(/[^\d,]/g, "").replace(",", "."));
report.check(
  "budget counts Main Deck and partner only, without basic lands",
  Math.abs(displayed - expected) < 0.01,
  `${budgetText} vs expected ${expected.toFixed(2)}`,
);

// --- Grouping axes ---
const groupLabels = () => page.locator(".lmde-zone", { hasText: "Main Deck" }).first().locator(".lmde-group__label").allTextContents();
const byType = await groupLabels();
report.check("Type axis spans several real types", byType.length >= 4, byType.join(" | "));
const groupBy = async (option) => {
  await page.getByRole("button", { name: /^Agrupar por/ }).click();
  await page.getByRole("listbox", { name: "Agrupar por" }).getByRole("option", { name: option, exact: true }).click();
};
await groupBy("Cor");
await page.waitForTimeout(500);
const byColor = await groupLabels();
report.check("Color axis groups by color", byColor.length >= 2 && byColor.join() !== byType.join(), byColor.join(" | "));
await groupBy("Custo de Mana");
await page.waitForTimeout(500);
const byCmc = await groupLabels();
report.check("Mana Cost axis groups by cost", byCmc.length >= 2, byCmc.join(" | "));

// --- Artwork in Visual view ---
await page.getByRole("radio", { name: "Grade", exact: true }).click();
await page.waitForTimeout(1000);
const imgCount = await page.locator(".lmde-tile__img").count();
const placeholderCount = await page.locator(".lmde-tile__placeholder").count();
report.check("Visual view shows the page's artwork", imgCount > 0 && placeholderCount === 0, `${imgCount} images, ${placeholderCount} placeholders`);
const allLoaded = await page.locator(".lmde-tile__img").evaluateAll((imgs) => imgs.every((img) => img.complete && img.naturalWidth > 0));
report.check("artwork images load", allLoaded);

await page.screenshot({ path: "verify-bugfixes-full.png" });
await context.close();
report.finish(errors);
