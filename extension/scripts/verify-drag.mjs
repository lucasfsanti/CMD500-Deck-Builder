// Task 2.4: a real pointer drag between zones works inside the shadow root.
import { launchWithFixtures, openPage, waitForDeckbuilder, expandZone, createReport, SAMPLE_DECK, DECK_URL, HOST_ID } from "./lib/fixture-harness.mjs";

const report = createReport("verify-drag");
// Tall, so the drag source deep in Main Deck and the target zones are all on
// screen: dnd-kit drives drags with pointer events and never auto-scrolls a
// scripted mouse.move.
const { context, errors } = await launchWithFixtures({ pages: { [DECK_URL]: SAMPLE_DECK }, viewport: { width: 1600, height: 3200 } });
const page = await openPage(context, DECK_URL);
await waitForDeckbuilder(page);
// Maybeboard starts collapsed; these checks drag cards into and out of it.
await expandZone(page, "maybeboard");

// Grab the name span, not the qty input (which stops pointerdown on purpose).
async function dragTo(name, target) {
  const cardBox = await page.locator(".c500-card .c500-card__name", { hasText: name }).first().boundingBox();
  const targetBox = await target.boundingBox();
  if (!cardBox || !targetBox) return false;
  await page.mouse.move(cardBox.x + cardBox.width / 2, cardBox.y + cardBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(cardBox.x + cardBox.width / 2 + 10, cardBox.y + cardBox.height / 2 + 10, { steps: 5 });
  await page.mouse.move(targetBox.x + targetBox.width / 2, targetBox.y + targetBox.height / 2, { steps: 10 });
  await page.mouse.up();
  await page.waitForTimeout(500);
  return true;
}
const zone = (id) => page.locator(`.c500-zone[data-zone='${id}']`);

// 0. Feedback mid-drag with the pointer on another card.
{
  const from = await page.locator(".c500-card .c500-card__name", { hasText: "Llanowar Elves" }).first().boundingBox();
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(from.x + from.width / 2 + 10, from.y + from.height / 2 + 10, { steps: 5 });
  const hoverCard = async (name) => {
    const b = await page.locator(".c500-card .c500-card__name", { hasText: name }).first().boundingBox();
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 10 });
    await page.waitForTimeout(250);
  };
  // A Maybeboard card: the drop would move Llanowar there, so Maybeboard lights up.
  await hoverCard("Rhystic Study");
  report.check(
    "over a Maybeboard card, Maybeboard is highlighted",
    (await zone("maybeboard").locator(".c500-zone__dropzone--active").count()) === 1 &&
      (await zone("mainDeck").locator(".c500-zone__dropzone--active").count()) === 0,
  );
  // A card of another Main Deck group: a drop changes nothing, and that group says so.
  await hoverCard("Counterspell");
  const blocked = zone("mainDeck").locator(".c500-group--blocked");
  report.check(
    "over a card of another group in the same zone, that group is marked 'não muda de grupo'",
    (await blocked.count()) === 1 && /não muda de grupo/.test(await blocked.textContent()) &&
      (await zone("mainDeck").locator(".c500-zone__dropzone--active").count()) === 0,
  );
  await page.screenshot({ path: "verify-drag-blocked.png" });
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await page.waitForTimeout(300);
  report.check("no group stays marked after the drag", (await page.locator(".c500-group--blocked").count()) === 0);
}

// 1. Main Deck → Maybeboard.
report.check("Llanowar Elves dragged", await dragTo("Llanowar Elves", zone("maybeboard").locator(".c500-zone__dropzone")));
report.check(
  "Llanowar Elves moved into Maybeboard",
  (await zone("maybeboard").locator(".c500-card", { hasText: "Llanowar Elves" }).count()) > 0 &&
    (await zone("mainDeck").locator(".c500-group:not(.c500-group--lead) .c500-card", { hasText: "Llanowar Elves" }).count()) === 0,
);

// 2. The Comandante group inside Main Deck is the Comandante zone's own drop
// target: a drop there is a move into Comandante, refused while it is taken.
const commanderGroup = zone("mainDeck").locator(".c500-group--lead[data-zone='comandante']");
report.check("Comandante shown as a group inside Main Deck", (await commanderGroup.count()) === 1);
report.check("Llanowar Elves dragged onto the Comandante group", await dragTo("Llanowar Elves", commanderGroup));
report.check(
  "the drop resolves to Comandante (refused: it already has a commander)",
  /já tem um comandante/.test((await page.locator(".c500-zone__error").allTextContents()).join(" ")),
);

// 3. Back from Maybeboard onto a card of its own group in Main Deck: a line
// marks the spot before that card, steady while the pointer rests there
// (nothing moves under it), and the drop lands there.
{
  const from = await zone("maybeboard").locator(".c500-card .c500-card__name", { hasText: "Llanowar Elves" }).boundingBox();
  const birds = zone("mainDeck").locator(".c500-card", { hasText: "Birds of Paradise" });
  const to = await birds.boundingBox();
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(from.x + from.width / 2 + 10, from.y + from.height / 2 + 10, { steps: 5 });
  // The upper part of the row: the lifted card's middle is above Birds', so it goes before.
  await page.mouse.move(to.x + 60, to.y + 4, { steps: 12 });
  await page.waitForTimeout(250);
  // Sampled for a second: the mark must not come and go.
  const samples = [];
  for (let i = 0; i < 20; i++) {
    samples.push(
      await page.evaluate((id) => {
        const root = document.getElementById(id).shadowRoot;
        const marks = [...root.querySelectorAll(".c500-zone[data-zone='mainDeck'] .c500-insert-mark")];
        const highlighted = Boolean(root.querySelector(".c500-zone[data-zone='mainDeck'] .c500-zone__dropzone--active"));
        const ok = marks.length === 1 && marks[0].classList.contains("c500-insert-mark--before") && marks[0].textContent.includes("Birds of Paradise");
        return ok && highlighted ? "ok" : `marks=${marks.map((m) => `${m.className}:${m.textContent.slice(0, 12)}`).join("|")} highlighted=${highlighted}`;
      }, HOST_ID),
    );
    await page.waitForTimeout(50);
  }
  const bad = samples.filter((s) => s !== "ok");
  report.check("over a Main Deck creature, a line marks the spot before it, steadily, and Main Deck is highlighted", bad.length === 0, bad.slice(0, 3).join(" ; "));
  const birdsAfter = await birds.boundingBox();
  report.check("nothing moved under the pointer", birdsAfter && Math.abs(birdsAfter.y - to.y) < 1, `${to.y} → ${birdsAfter?.y}`);
  await page.screenshot({ path: "verify-drag-gap.png" });
  await page.mouse.up();
  await page.waitForTimeout(400);
  const creatures = await zone("mainDeck")
    .locator(".c500-group:not(.c500-group--lead)", { hasText: "Birds of Paradise" })
    .locator(".c500-card__name")
    .allTextContents();
  const at = creatures.indexOf("Llanowar Elves");
  report.check("the drop puts Llanowar Elves right before Birds of Paradise", at !== -1 && creatures[at + 1] === "Birds of Paradise", creatures.join(", "));
  report.check("no mark left after the drop", (await page.locator(".c500-insert-mark").count()) === 0);
}

await page.screenshot({ path: "verify-drag-result.png" });
await context.close();
report.finish(errors);
