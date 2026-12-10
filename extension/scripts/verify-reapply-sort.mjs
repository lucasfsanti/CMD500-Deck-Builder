// Reapplying the sort without a "↻" button: after a manual reorder (a drag
// within a group), "Ordenar por" shows "Ordem manual", and picking the active
// sort again from its list (with the mouse, with the keyboard, and from the
// phone's "Exibição" menu) puts the cards back in sorted order.
import { launchWithFixtures, openPage, waitForDeckbuilder, createReport, SAMPLE_DECK, DECK_URL } from "./lib/fixture-harness.mjs";

const report = createReport("verify-reapply-sort");
const { context, errors } = await launchWithFixtures({ pages: { [DECK_URL]: SAMPLE_DECK }, viewport: { width: 1600, height: 2000 } });
const page = await openPage(context, DECK_URL);
await waitForDeckbuilder(page);

const sortButton = () => page.getByRole("button", { name: /^Ordenar por/ });
const sortList = () => page.getByRole("listbox", { name: "Ordenar por" });

/** The Main Deck group with the most cards: its index and card names, in order. */
async function biggestGroup() {
  return page.evaluate(() => {
    const host = document.getElementById("commander-500-deckbuilder-root");
    const zone = [...(host?.shadowRoot?.querySelectorAll(".lmde-zone") ?? [])].find((z) => /Main Deck/.test(z.textContent ?? ""));
    const groups = [...(zone?.querySelectorAll(".lmde-zone__dropzone > div") ?? [])];
    let best = { index: -1, names: [] };
    groups.forEach((group, index) => {
      const names = [...group.querySelectorAll(".lmde-card__name")].map((n) => n.textContent?.trim() ?? "");
      if (names.length > best.names.length) best = { index, names };
    });
    return best;
  });
}

async function namesOfGroup(index) {
  return page.evaluate((i) => {
    const host = document.getElementById("commander-500-deckbuilder-root");
    const zone = [...(host?.shadowRoot?.querySelectorAll(".lmde-zone") ?? [])].find((z) => /Main Deck/.test(z.textContent ?? ""));
    const group = zone?.querySelectorAll(".lmde-zone__dropzone > div")[i];
    return [...(group?.querySelectorAll(".lmde-card__name") ?? [])].map((n) => n.textContent?.trim() ?? "");
  }, index);
}

/** Drags the group's first card onto its third, grabbed past the quantity field; once more if the first drag didn't take. */
async function reorder(index) {
  const before = (await namesOfGroup(index)).join("|");
  await dragFirstOntoThird(index);
  if ((await namesOfGroup(index)).join("|") === before) await dragFirstOntoThird(index);
}

async function dragFirstOntoThird(index) {
  const group = page.locator(".lmde-zone", { hasText: "Main Deck" }).first().locator(".lmde-zone__dropzone > div").nth(index);
  const from = await group.locator(".lmde-card").nth(0).boundingBox();
  const to = await group.locator(".lmde-card").nth(2).boundingBox();
  await page.mouse.move(from.x + 80, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(from.x + 80, from.y + 10, { steps: 5 });
  await page.mouse.move(to.x + 80, to.y + to.height / 2, { steps: 15 });
  await page.waitForTimeout(300);
  await page.mouse.up();
  await page.waitForTimeout(300);
}

const shownOption = async () => (await sortButton().locator(".lmde-choice__value").textContent())?.trim();

const { index, names: sorted } = await biggestGroup();
report.check("a Main Deck group with at least 3 cards", sorted.length >= 3, sorted.join(", "));
report.check("no ↻ button before a reorder", (await page.locator(".lmde-tab__resync-sort").count()) === 0);
report.check("'Ordenar por' shows the sort", (await shownOption()) === "Custo de Mana");

// --- 1. Mouse: pick the active sort again ---
await reorder(index);
const manual = await namesOfGroup(index);
report.check("the drag changed the group's order", manual.join("|") !== sorted.join("|"), manual.join(", "));
report.check("'Ordenar por' shows 'Ordem manual'", (await shownOption()) === "Ordem manual");
report.check("no ↻ button after the reorder", (await page.locator(".lmde-tab__resync-sort").count()) === 0 && (await page.getByText("↻").count()) === 0);
await page.locator(".lmde-toolbar").screenshot({ path: "verify-reapply-sort-manual.png" });
await sortButton().click();
report.check("the list says the order is manual", (await sortList().getAttribute("aria-describedby")) !== null && (await page.getByText(/reordenou cartas à mão/).count()) === 1);
await page.screenshot({ path: "verify-reapply-sort-open.png", clip: { ...(await page.locator(".lmde-toolbar").boundingBox()), height: 220 } });
await sortList().getByRole("option", { name: "Custo de Mana", exact: true }).click();
report.check("picking the active sort restores the sorted order", (await namesOfGroup(index)).join("|") === sorted.join("|"), (await namesOfGroup(index)).join(", "));
report.check("'Ordenar por' shows the sort again", (await shownOption()) === "Custo de Mana");

// --- 2. Keyboard: arrow opens the list on the active sort, Enter reapplies it ---
await reorder(index);
report.check("reordered again", (await shownOption()) === "Ordem manual");
await sortButton().focus();
await page.keyboard.press("ArrowDown");
const focused = await page.evaluate(() => document.getElementById("commander-500-deckbuilder-root")?.shadowRoot?.activeElement?.textContent);
report.check("the arrow opens the list with focus on the active sort", focused?.includes("Custo de Mana"), focused);
await page.keyboard.press("Enter");
await page.waitForTimeout(200);
report.check("Enter reapplies it and the order is restored", (await namesOfGroup(index)).join("|") === sorted.join("|") && (await shownOption()) === "Custo de Mana", await shownOption());

// --- 3. Phone: the "Exibição" menu ---
await reorder(index);
report.check("reordered a third time", (await shownOption()) === "Ordem manual");
await page.setViewportSize({ width: 412, height: 1600 });
await page.waitForTimeout(300);
await page.getByRole("button", { name: "Exibição" }).click();
const menuSorts = page.locator(".lmde-view-menu__panel").getByRole("listbox", { name: "Ordenar por" });
report.check("the phone menu says the order is manual", (await page.locator(".lmde-view-menu__panel").getByText(/reordenou cartas à mão/).count()) === 1);
await page.screenshot({ path: "verify-reapply-sort-phone.png", clip: { x: 0, y: 100, width: 412, height: 560 } });
await menuSorts.getByRole("option", { name: "Custo de Mana", exact: true }).click();
report.check("picking the active sort there restores the order", (await namesOfGroup(index)).join("|") === sorted.join("|"), (await namesOfGroup(index)).join(", "));

await context.close();
report.finish(errors);
