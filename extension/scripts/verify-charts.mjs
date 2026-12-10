// The deck's charts (deck-analytics): Curva, Cores and Tipos behind tabs in
// the side column; a tooltip with the count, the share and the cards on
// hover, touch and keyboard; a click filtering the deck by a bar's or a
// segment's cards (the deck filter's "Gráfico"); the legend hiding a series;
// and the charts below the deck list on a phone. Real Scryfall data.
import { launchWithFixtures, openPage, waitForDeckbuilder, createReport, SAMPLE_DECK, DECK_URL, HOST_ID } from "./lib/fixture-harness.mjs";

const report = createReport("verify-charts");
const { context, errors } = await launchWithFixtures({ pages: { [DECK_URL]: SAMPLE_DECK }, viewport: { width: 1440, height: 900 } });
const page = await openPage(context, DECK_URL);
await waitForDeckbuilder(page);

const charts = page.locator(".lmde-charts");
const tip = charts.getByRole("tooltip");
const column = (label) => charts.getByRole("button", { name: new RegExp(`^Custo ${label}:`) });
const deckCards = () => page.locator(".lmde-zone[data-zone='mainDeck'] .lmde-card").count();

// --- Layout ---
const layout = await page.evaluate((id) => {
  const root = document.getElementById(id).shadowRoot;
  const side = root.querySelector(".lmde-tab__side").getBoundingClientRect();
  const box = root.querySelector(".lmde-charts").getBoundingClientRect();
  return { sideWidth: Math.round(side.width), chartsWidth: Math.round(box.width), bottom: Math.round(box.bottom), viewport: window.innerHeight };
}, HOST_ID);
report.check("the charts fit the side column's width", layout.chartsWidth <= layout.sideWidth, JSON.stringify(layout));
report.check("the preview and the charts fit a 1440×900 screen", layout.bottom <= layout.viewport, JSON.stringify(layout));
const tabs = await charts.getByRole("tab").allTextContents();
report.check("three tabs, Curva first", tabs.join("|") === "Curva|Cores|Tipos", tabs.join(", "));

// --- The mana curve ---
// Spells at 1: the four elves (G) and Sol Ring (C); Explore and Brainstorm too.
const one = await column(1).getAttribute("aria-label");
report.check("a column per mana value, stacked by color", (await charts.locator(".lmde-curve__col").count()) === 8 && /Verde \d+/.test(one) && /Incolor \d+/.test(one), one);
const average = await charts.locator(".lmde-chart__summary").textContent();
report.check("the average mana value, with and without lands", /^Custo médio \d,\d\d · \d,\d\d com terrenos$/.test(average), average);

const green = column(1).locator("[data-series='G']");
await green.hover();
const tipText = await tip.textContent();
report.check("hovering a segment shows its count, share and cards", /Custo 1 · Verde/.test(tipText) && /\d+ cartas · \d+% de custo 1/.test(tipText) && tipText.includes("Llanowar Elves"), tipText);
const inside = await page.evaluate((id) => {
  const root = document.getElementById(id).shadowRoot;
  const box = root.querySelector(".lmde-charts").getBoundingClientRect();
  const t = root.querySelector(".lmde-chart-tip").getBoundingClientRect();
  return t.left >= box.left && t.right <= box.right;
}, HOST_ID);
report.check("the tooltip stays within the charts card", inside);
await page.screenshot({ path: "verify-charts-tooltip.png", clip: { x: 0, y: 0, width: 760, height: 900 } });

const before = await deckCards();
await green.click();
const after = await deckCards();
const greenCount = Number(/(\d+) cartas/.exec(tipText)[1]);
report.check("a click filters the deck by the segment's cards", after < before && after === greenCount, `${before} → ${after}, expected ${greenCount}`);
report.check("the charts say what filters the deck", (await charts.getByRole("status").textContent()).startsWith("Filtrando: Custo 1 · Verde"));
report.check("the filter button counts it", (await page.getByRole("button", { name: "Filtros (1 em uso)" }).count()) === 1);
await page.getByRole("button", { name: "Filtros (1 em uso)" }).click();
report.check("the filter menu shows it under 'Gráfico'", (await page.locator(".lmde-filter__chart").textContent()).includes("Custo 1 · Verde"));
await page.keyboard.press("Escape");
await green.click();
report.check("a second click clears it", (await deckCards()) === before && (await charts.getByRole("status").count()) === 0);

// --- Legend ---
await charts.getByRole("group", { name: "Legenda: mostrar ou ocultar" }).getByRole("button", { name: "Verde" }).click();
const withoutGreen = await column(1).getAttribute("aria-label");
report.check("the legend hides a series", !/Verde/.test(withoutGreen) && (await column(1).locator("[data-series='G']").count()) === 0, withoutGreen);
await charts.getByRole("group", { name: "Legenda: mostrar ou ocultar" }).getByRole("button", { name: "Verde" }).click();

// --- Keyboard ---
await page.mouse.move(1400, 880);
await column(0).focus();
await page.keyboard.press("ArrowRight");
await page.keyboard.press("ArrowRight");
const focused = await page.evaluate((id) => document.getElementById(id).shadowRoot.activeElement?.getAttribute("aria-label"), HOST_ID);
report.check("the arrows move between columns", focused?.startsWith("Custo 2:"), focused);
report.check("focus shows the column's tooltip", (await tip.textContent()).includes("Custo 2"));
await page.keyboard.press("Enter");
report.check("Enter filters by the whole column", (await charts.getByRole("status").textContent()).startsWith("Filtrando: Custo 2 ("));
await page.keyboard.press("Enter");

// --- Cores ---
await charts.getByRole("tab", { name: "Cores" }).click();
const balance = await charts.locator(".lmde-balance__bar").evaluateAll((bars) => bars.map((b) => b.getAttribute("aria-label")));
report.check("each color's share of the cost symbols and of the sources", balance.some((l) => /^Verde: \d+% dos símbolos de mana/.test(l)) && balance.some((l) => /^Azul: \d+% das fontes de mana \(\d+\)$/.test(l)), balance.join(" / "));
await charts.getByRole("button", { name: /^Azul: \d+% das fontes/ }).hover();
report.check("a source bar's tooltip lists its cards", (await tip.textContent()).includes("Island"), await tip.textContent());
await page.screenshot({ path: "verify-charts-colors.png", clip: { x: 0, y: 0, width: 760, height: 900 } });

// --- Tipos ---
await charts.getByRole("tab", { name: "Tipos" }).click();
const types = await charts.locator(".lmde-hbars__row").evaluateAll((rows) => rows.map((r) => r.getAttribute("aria-label")));
report.check("the types, each split by color", types.some((l) => /^Criatura: \d+ cartas \(Verde \d+\)$/.test(l)) && types.some((l) => /^Terreno: 18 cartas/.test(l)), types.join(" / "));
await page.screenshot({ path: "verify-charts-types.png", clip: { x: 0, y: 0, width: 760, height: 900 } });

// --- Phone ---
await page.setViewportSize({ width: 412, height: 860 });
await charts.getByRole("tab", { name: "Curva" }).click();
await charts.scrollIntoViewIfNeeded();
const below = await page.evaluate((id) => {
  const root = document.getElementById(id).shadowRoot;
  return root.querySelector(".lmde-charts").getBoundingClientRect().top >= root.querySelector(".lmde-tab__deck-list").getBoundingClientRect().bottom - 1;
}, HOST_ID);
report.check("on a phone the charts come after the deck list", below);
const box = await column(2).boundingBox();
await page.touchscreen?.tap?.(box.x + box.width / 2, box.y + box.height - 24).catch(() => column(2).click());
await page.waitForTimeout(200);
const phoneTip = await page.evaluate((id) => {
  const t = document.getElementById(id).shadowRoot.querySelector(".lmde-chart-tip")?.getBoundingClientRect();
  return t && { left: Math.round(t.left), right: Math.round(t.right) };
}, HOST_ID);
report.check("a tap shows the tooltip, within the screen", Boolean(phoneTip) && phoneTip.left >= 0 && phoneTip.right <= 412, JSON.stringify(phoneTip));
await page.screenshot({ path: "verify-charts-phone.png" });

await context.close();
report.finish(errors);
