// Reapplying the sort without a "↻" button: after a manual reorder (a drag
// within a group), "Ordenar por" shows "Ordem manual", and picking the active
// sort again (with the mouse, with the keyboard, and from the phone's
// "Exibição" menu) puts the cards back in sorted order.
import { launchWithFixtures, openPage, waitForDeckbuilder, createReport, SAMPLE_DECK, DECK_URL } from "./lib/fixture-harness.mjs";

const report = createReport("verify-reapply-sort");
const { context, errors } = await launchWithFixtures({ pages: { [DECK_URL]: SAMPLE_DECK }, viewport: { width: 1600, height: 2000 } });
const page = await openPage(context, DECK_URL);
await waitForDeckbuilder(page);

const sortSelect = () => page.locator(".lmde-toolbar__view select").nth(2);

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

/** Drags the group's first card onto its third, grabbed past the quantity field. */
async function reorder(index) {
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

const shownOption = () => sortSelect().evaluate((s) => s.selectedOptions[0]?.textContent);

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
const listed = await sortSelect().evaluate((s) => [...s.options].filter((o) => !o.hidden && !o.disabled).map((o) => o.textContent));
report.check("'Ordem manual' isn't offered in the list", !listed.includes("Ordem manual"), listed.join(", "));
await sortSelect().selectOption("cmc");
report.check("picking the active sort restores the sorted order", (await namesOfGroup(index)).join("|") === sorted.join("|"), (await namesOfGroup(index)).join(", "));
report.check("'Ordenar por' shows the sort again", (await shownOption()) === "Custo de Mana");

// --- 2. Keyboard: from "Ordem manual", the arrow lands on the first sort ---
await reorder(index);
report.check("reordered again", (await shownOption()) === "Ordem manual");
await sortSelect().focus();
await page.keyboard.press("ArrowDown");
await page.waitForTimeout(200);
report.check("the keyboard picks a sort and the order is restored", (await namesOfGroup(index)).join("|") === sorted.join("|") && (await shownOption()) === "Custo de Mana", await shownOption());

// --- 3. Phone: the "Exibição" menu ---
await reorder(index);
await page.setViewportSize({ width: 412, height: 1600 });
await page.waitForTimeout(300);
await page.getByRole("button", { name: "Exibição" }).click();
const menuSelect = page.locator(".lmde-view-menu__panel select").nth(2);
report.check("the phone menu shows 'Ordem manual'", (await menuSelect.evaluate((s) => s.selectedOptions[0]?.textContent)) === "Ordem manual");
await page.screenshot({ path: "verify-reapply-sort-phone.png", clip: { x: 0, y: 100, width: 412, height: 420 } });
await menuSelect.selectOption("cmc");
report.check("picking the active sort there restores the order", (await namesOfGroup(index)).join("|") === sorted.join("|"), (await namesOfGroup(index)).join(", "));

await context.close();
report.finish(errors);
