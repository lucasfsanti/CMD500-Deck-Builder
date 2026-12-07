// Task 2.4: zone header layout, and dnd-kit's hover gap preview (same-group
// reorder, no shift across zones or columns, Visual view), inside the
// shadow root.
import { launchWithFixtures, openPage, waitForDeckbuilder, createReport, SAMPLE_DECK, DECK_URL } from "./lib/fixture-harness.mjs";

const report = createReport("verify-header-and-gap-preview");
const { context, errors } = await launchWithFixtures({ pages: { [DECK_URL]: SAMPLE_DECK }, viewport: { width: 1600, height: 3200 } });
const page = await openPage(context, DECK_URL);
await waitForDeckbuilder(page);

const near = (a, b, tolerance = 2) => Math.abs(a - b) <= tolerance;
const sameBox = (a, b) => a && b && near(a.x, b.x) && near(a.y, b.y);

// --- 1. Header layout: the toggle sits at the header's top-right content
// edge whether or not the zone has a filter (the compact zones' headers have no
// padding by design, so offsets are taken against each header's padding).
async function toggleCornerOffset(zoneLabel) {
  const header = page.locator(".c500-zone", { hasText: zoneLabel }).first().locator(".c500-zone__header").first();
  const headerBox = await header.boundingBox();
  const toggleBox = await header.locator(".c500-zone__toggle").boundingBox();
  const paddingRight = await header.evaluate((el) => parseFloat(getComputedStyle(el).paddingRight));
  return headerBox.x + headerBox.width - paddingRight - (toggleBox.x + toggleBox.width);
}
const withFilter = await toggleCornerOffset("Main Deck");
const withoutFilter = await toggleCornerOffset("Comandante");
report.check(
  "toggle at the header's right edge, with and without a filter",
  near(withFilter, 0) && near(withoutFilter, 0),
  `${withFilter} / ${withoutFilter}`,
);

const mainDeck = page.locator(".c500-zone", { hasText: "Main Deck" }).first();

// Grabbed past the quantity field at the row's left, which never starts a drag.
async function drag(fromBox, toBox, { hold } = {}) {
  await page.mouse.move(fromBox.x + 80, fromBox.y + fromBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(fromBox.x + 80, fromBox.y + 10, { steps: 5 });
  await page.mouse.move(toBox.x + 80, toBox.y + toBox.height / 2, { steps: 15 });
  await page.waitForTimeout(300);
  const result = hold ? await hold() : undefined;
  return result;
}

// --- 2. Gap preview within one group: the original hides, a neighbour shifts ---
// Groups are the dropzone's direct children; take the first with 3+ cards.
const groups = mainDeck.locator(".c500-zone__dropzone > div");
let groupIndex = 0;
while ((await groups.nth(groupIndex).locator(".c500-card").count()) < 3) groupIndex++;
const groupCards = groups.nth(groupIndex).locator(".c500-card");
const firstBox = await groupCards.nth(0).boundingBox();
const secondBefore = await groupCards.nth(1).boundingBox();
const thirdBox = await groupCards.nth(2).boundingBox();
const mid = await drag(firstBox, thirdBox, {
  hold: async () => ({
    opacity: await groupCards.nth(0).evaluate((el) => getComputedStyle(el).opacity),
    second: await groupCards.nth(1).boundingBox(),
  }),
});
await page.mouse.up();
await page.waitForTimeout(500);
report.check("dragged row hidden mid-drag", Number(mid.opacity) < 0.1, mid.opacity);
report.check("a neighbour shifts to open a gap", !sameBox(secondBefore, mid.second), `${secondBefore?.y} -> ${mid.second?.y}`);

// --- 3. Hovering a Main Deck card over Comandante shifts nothing there ---
const commanderCard = page.locator(".c500-zone", { hasText: "Comandante" }).first().locator(".c500-tile, .c500-card").first();
const commanderBefore = await commanderCard.boundingBox();
const dragBox = await mainDeck.locator(".c500-card").nth(0).boundingBox();
const commanderDuring = await drag(dragBox, commanderBefore, { hold: () => commanderCard.boundingBox() });
await page.mouse.move(dragBox.x + 80, dragBox.y + dragBox.height / 2, { steps: 15 });
await page.waitForTimeout(300);
await page.mouse.up();
await page.waitForTimeout(500);
report.check("no shift inside another zone", sameBox(commanderBefore, commanderDuring));

// --- 4. Multi-column List view: a reorder in one column doesn't move the next column ---
const columns = mainDeck.locator(".c500-zone__dropzone--columns > div");
const columnCount = await columns.count();
report.check("Main Deck lays out several type columns", columnCount > 1, columnCount);
if (columnCount > 1) {
  let source = -1;
  for (let i = 0; i < columnCount; i++) {
    if ((await columns.nth(i).locator(".c500-card").count()) >= 3) {
      source = i;
      break;
    }
  }
  const other = columns.nth(source === 0 ? 1 : 0);
  const otherBefore = await other.boundingBox();
  const cards = columns.nth(source).locator(".c500-card");
  const otherDuring = await drag(await cards.nth(0).boundingBox(), await cards.nth(2).boundingBox(), { hold: () => other.boundingBox() });
  await page.mouse.up();
  await page.waitForTimeout(500);
  report.check("same-column reorder leaves other columns in place", source >= 0 && sameBox(otherBefore, otherDuring));
}

// --- 5. Visual view: the gap preview also works for tiles ---
await page.getByRole("button", { name: "Ver em modo visual" }).click();
await page.waitForTimeout(500);
// Tiles of one Main Deck group (not the Comandante group shown first): the
// gap only opens within a group.
const tileGroup = mainDeck.locator(".c500-group:not(.c500-group--lead)").filter({ has: page.locator(".c500-tile >> nth=2") }).first();
const tiles = tileGroup.locator(".c500-tile");
const tileFirst = await tiles.nth(0).boundingBox();
const tileSecondBefore = await tiles.nth(1).boundingBox();
const tileThird = await tiles.nth(2).boundingBox();
await page.mouse.move(tileFirst.x + tileFirst.width / 2, tileFirst.y + 10);
await page.mouse.down();
await page.mouse.move(tileFirst.x + tileFirst.width / 2, tileFirst.y - 10, { steps: 5 });
await page.mouse.move(tileThird.x + tileThird.width / 2, tileThird.y + tileThird.height / 2, { steps: 15 });
await page.waitForTimeout(300);
const tileOpacity = await tiles.nth(0).evaluate((el) => getComputedStyle(el).opacity);
const tileSecondDuring = await tiles.nth(1).boundingBox();
await page.mouse.up();
await page.waitForTimeout(500);
report.check("Visual view: dragged tile hidden mid-drag", Number(tileOpacity) < 0.1, tileOpacity);
report.check("Visual view: a neighbour tile shifts", !sameBox(tileSecondBefore, tileSecondDuring));

await page.screenshot({ path: "verify-header-and-gap-preview.png" });
await context.close();
report.finish(errors);
