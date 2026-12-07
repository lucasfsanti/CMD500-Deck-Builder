// Task 3.3 and in-page-deckbuilder's view requirements, in a real browser:
// - two deck pages in two tabs each show only their own cards;
// - "Ver página original" reveals LigaMagic's page without reloading it, and
//   "Deckbuilder Enhancer" returns with an unsaved edit intact;
// - the choice is remembered by the next deck page.
import {
  launchWithFixtures, openPage, deckbuilderShown, waitForDeckbuilder, createReport, fixture,
  DECK_URL, SECOND_DECK_URL, HOST_ID, OPEN_BUTTON_ID,
} from "./lib/fixture-harness.mjs";

const report = createReport("verify-in-page-lifecycle");
const firstDeck = fixture("ligamagic-deck-full.html");
// The second deck swaps Llanowar Elves for Birds of Paradise.
const secondDeck = firstDeck
  .replaceAll("Llanowar+Elves", "Birds+of+Paradise")
  .replaceAll("Elfos de Llanowar", "Aves do Paraíso");
const THIRD_DECK_URL = "https://www.ligamagic.com.br/?view=dks/deck&id=3";

const { context, errors } = await launchWithFixtures({
  pages: { [DECK_URL]: firstDeck, [SECOND_DECK_URL]: secondDeck, [THIRD_DECK_URL]: firstDeck },
});

const shadowText = (page) => page.evaluate((id) => document.getElementById(id)?.shadowRoot?.textContent ?? "", HOST_ID);

const one = await openPage(context, DECK_URL);
const two = await openPage(context, SECOND_DECK_URL);
await waitForDeckbuilder(one, { enrichment: false });
await waitForDeckbuilder(two, { enrichment: false });

const oneText = await shadowText(one);
const twoText = await shadowText(two);
// The fixture shows names in Portuguese, and so does the deckbuilder.
report.check("tab 1 shows its own deck", oneText.includes("Elfos de Llanowar") && !oneText.includes("Aves do Paraíso"));
report.check("tab 2 shows its own deck", twoText.includes("Aves do Paraíso") && !twoText.includes("Elfos de Llanowar"));

// An unsaved edit in tab 1 doesn't reach tab 2.
const forestQty = (page) => page.getByLabel("quantidade de Floresta", { exact: true }).inputValue();
// Typed into the quantity field, applied on Enter.
await one.getByLabel("quantidade de Floresta", { exact: true }).fill("10");
await one.getByLabel("quantidade de Floresta", { exact: true }).press("Enter");
report.check("edit applied in tab 1", (await forestQty(one)) === "10", await forestQty(one));
report.check("tab 2 unaffected by tab 1's edit", (await forestQty(two)) === "9", await forestQty(two));

// Switch tab 1 to LigaMagic's page and back.
await one.evaluate(() => {
  window.__lmdeNoReload = true;
});
await one.getByRole("button", { name: "Ver página original" }).click();
report.check("deckbuilder hidden", !(await deckbuilderShown(one)));
report.check(
  "LigaMagic's content is shown again",
  await one.evaluate(() => !document.querySelector("body > main").hasAttribute("data-lmde-hidden")),
);
report.check(
  "floating 'Deckbuilder Enhancer' button shown",
  await one.evaluate((id) => document.getElementById(id)?.style.display === "block", OPEN_BUTTON_ID),
);
await one.screenshot({ path: "verify-in-page-original.png" });

await one.locator(`#${OPEN_BUTTON_ID} button`).click();
await one.waitForFunction((id) => document.getElementById(id)?.style.display === "block", HOST_ID);
report.check("deckbuilder shown again", await deckbuilderShown(one));
report.check("page was not reloaded in between", await one.evaluate(() => window.__lmdeNoReload === true));
report.check("unsaved edit kept across the switch", (await forestQty(one)) === "10", await forestQty(one));

// Remembered choice: pick the original page, then open another deck page.
await one.getByRole("button", { name: "Ver página original" }).click();
await one.waitForTimeout(300);
const three = await openPage(context, THIRD_DECK_URL);
await three.waitForFunction((id) => document.getElementById(id)?.style.display === "block", OPEN_BUTTON_ID, { timeout: 10000 }).catch(() => {});
report.check("next deck page opens on the original page", !(await deckbuilderShown(three)));
report.check(
  "with the floating button",
  await three.evaluate((id) => document.getElementById(id)?.style.display === "block", OPEN_BUTTON_ID),
);
report.check("and without loading ui.js", three.uiRequests.length === 0);

await context.close();
report.finish(errors);
