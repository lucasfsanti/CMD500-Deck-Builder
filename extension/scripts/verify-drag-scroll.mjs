// Dragging a card while the page scrolls (mouse wheel during the drag): the
// lifted card stays under the pointer and the drop lands where the pointer is.
import { launchWithFixtures, openPage, waitForDeckbuilder, expandZone, createReport, SAMPLE_DECK, DECK_URL, HOST_ID } from "./lib/fixture-harness.mjs";

const report = createReport("verify-drag-scroll");
const { context, errors } = await launchWithFixtures({ pages: { [DECK_URL]: SAMPLE_DECK }, viewport: { width: 1280, height: 700 } });
const page = await openPage(context, DECK_URL);
await waitForDeckbuilder(page);
// Maybeboard starts collapsed; these checks drag cards into and out of it.
await expandZone(page, "maybeboard");

const source = page.locator(".lmde-card .lmde-card__name", { hasText: "Llanowar Elves" }).first();
await source.scrollIntoViewIfNeeded();
const box = await source.boundingBox();
const start = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
await page.mouse.move(start.x, start.y);
await page.mouse.down();
await page.mouse.move(start.x + 10, start.y + 10, { steps: 5 });
await page.mouse.move(start.x + 20, start.y + 20, { steps: 5 });

const overlayOffset = () =>
  page.evaluate(([id, p]) => {
    const o = document.getElementById(id).shadowRoot.querySelector(".lmde-drag-overlay");
    if (!o) return null;
    const r = o.getBoundingClientRect();
    return { dx: Math.round(p.x - r.left), dy: Math.round(p.y - r.top), h: Math.round(r.height) };
  }, [HOST_ID, { x: start.x + 20, y: start.y + 20 }]);
const before = await overlayOffset();

await page.mouse.wheel(0, 400);
await page.waitForTimeout(400);
// A small move after the scroll, as a real hand would make.
await page.mouse.move(start.x + 21, start.y + 20, { steps: 2 });
await page.mouse.move(start.x + 20, start.y + 20, { steps: 2 });
await page.waitForTimeout(200);
const after = await overlayOffset();
const scrolled = await page.evaluate(() => window.scrollY);
await page.screenshot({ path: "verify-drag-scroll.png" });

report.check("page scrolled during the drag", scrolled > 0, String(scrolled));
report.check(
  "lifted card stays under the pointer after scrolling",
  before && after && Math.abs(before.dx - after.dx) <= 2 && Math.abs(before.dy - after.dy) <= 2,
  JSON.stringify({ before, after }),
);

// Move onto Maybeboard, now on screen after the scroll, and drop.
const maybe = page.locator(".lmde-zone[data-zone='maybeboard'] .lmde-zone__dropzone");
const mb = await maybe.boundingBox();
await page.mouse.move(mb.x + mb.width / 2, mb.y + Math.min(20, mb.height / 2), { steps: 10 });
await page.waitForTimeout(200);
report.check(
  "the zone under the pointer is highlighted after scrolling",
  (await maybe.evaluate((el) => el.className)).includes("--active") &&
    (await page.locator(".lmde-zone[data-zone='mainDeck'] .lmde-zone__dropzone--active").count()) === 0,
);
await page.mouse.up();
await page.waitForTimeout(400);
report.check(
  "drop after scrolling lands where the pointer is",
  (await page.locator(".lmde-zone[data-zone='maybeboard'] .lmde-card", { hasText: "Llanowar Elves" }).count()) > 0,
);
await context.close();
report.finish(errors);
