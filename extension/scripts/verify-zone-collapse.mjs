// Task 2.4: zone collapse/expand from anywhere on the zone's header, and a
// collapsed zone (just its header, no empty drop box) staying a valid drop
// target that expands on drop, inside the shadow root.
import { launchWithFixtures, openPage, waitForDeckbuilder, createReport, SAMPLE_DECK, DECK_URL } from "./lib/fixture-harness.mjs";

const report = createReport("verify-zone-collapse");
const { context, errors } = await launchWithFixtures({ pages: { [DECK_URL]: SAMPLE_DECK }, viewport: { width: 1600, height: 3200 } });
const page = await openPage(context, DECK_URL);
await waitForDeckbuilder(page);

// 1. Main Deck starts expanded, Sideboard and Maybeboard collapsed. Three
// zone cards: Main Deck (with Comandante and Comandante Parceiro as its first
// groups), Sideboard (empty in the sample deck) and Maybeboard.
const toggles = await page.locator(".lmde-zone__header--toggle").evaluateAll((els) => els.map((el) => el.getAttribute("aria-expanded")));
report.check("three zone toggles: only Main Deck expanded", toggles.join(",") === "true,false,false", toggles.join(","));

// 1b. Opening the empty Sideboard says it holds no cards.
const sideboard = page.locator(".lmde-zone[data-zone='sideboard']");
await sideboard.locator(".lmde-zone__header--toggle").click();
await page.waitForTimeout(300);
report.check("opened empty Sideboard shows the empty message", (await sideboard.locator(".lmde-zone__empty").count()) === 1);

// 2. Collapsing Main Deck hides its cards (the Comandante's too), keeps header and count.
const mainDeck = page.locator(".lmde-zone[data-zone='mainDeck']");
const countBefore = await mainDeck.locator(".lmde-zone__count").textContent();
// A click on the title, not the chevron: the whole header toggles.
await mainDeck.locator(".lmde-zone__title").click();
await page.waitForTimeout(300);
report.check("collapsed Main Deck shows no cards", (await mainDeck.locator(".lmde-card, .lmde-tile").count()) === 0);
report.check("collapsed Main Deck keeps its count", (await mainDeck.locator(".lmde-zone__count").textContent()) === countBefore, countBefore);
report.check("collapsed Main Deck has no empty drop box", (await mainDeck.locator(".lmde-zone__dropzone").count()) === 0);
const header = mainDeck.locator(".lmde-zone__header");
const sectionBox = await mainDeck.boundingBox();
const headerBox = await header.boundingBox();
report.check("collapsed Main Deck is just its header", sectionBox && headerBox && Math.abs(sectionBox.height - headerBox.height) <= 3, `${sectionBox?.height} vs ${headerBox?.height}`);
report.check("the header shows a pointer", (await header.evaluate((el) => getComputedStyle(el).cursor)) === "pointer");
await page.screenshot({ path: "verify-zone-collapse-maindeck-collapsed.png" });

// 3. Expanding brings them back.
await mainDeck.locator(".lmde-zone__toggle").click();
await page.waitForTimeout(300);
report.check("re-expanded Main Deck shows its cards", (await mainDeck.locator(".lmde-card, .lmde-tile").count()) > 0);

// 4. Drag a Main Deck card onto the still-collapsed Maybeboard: the card
// moves and the zone expands.
const parceiro = page.locator(".lmde-zone[data-zone='maybeboard']");
const targetBox = await parceiro.boundingBox();
const cardBox = await page.locator(".lmde-card .lmde-card__name", { hasText: "Llanowar Elves" }).first().boundingBox();
report.check("collapsed Maybeboard dropzone and source card found", targetBox && cardBox);

if (cardBox && targetBox) {
  await page.mouse.move(cardBox.x + cardBox.width / 2, cardBox.y + cardBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(cardBox.x + cardBox.width / 2 + 10, cardBox.y + cardBox.height / 2 + 10, { steps: 5 });
  await page.mouse.move(targetBox.x + targetBox.width / 2, targetBox.y + targetBox.height / 2, { steps: 10 });
  await page.waitForTimeout(200);
  const midDrag = await parceiro.evaluate((el) => el.className);
  report.check("collapsed zone highlights mid-drag", midDrag.includes("lmde-zone--drop-active"), midDrag);
  await page.screenshot({ path: "verify-zone-collapse-drag-over-collapsed.png" });
  await page.mouse.up();
  await page.waitForTimeout(500);

  const afterDrop = await parceiro.evaluate((el) => el.className);
  report.check("Maybeboard expanded after the drop", !afterDrop.includes("--collapsed"), afterDrop);
  report.check("Llanowar Elves now in Maybeboard", (await parceiro.locator(".lmde-card, .lmde-tile", { hasText: "Llanowar Elves" }).count()) > 0);
}

await page.screenshot({ path: "verify-zone-collapse-after-drop.png" });
await context.close();
report.finish(errors);
