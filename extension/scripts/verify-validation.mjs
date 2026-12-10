// The deck's validation beside "Salvar" (deck-validation): a button with the
// deck's state and its number of problems, details grouped by kind, a card
// named there shown in the deck on a click, the keyboard, live updates as the
// deck changes, and a bottom sheet on a phone. Real Scryfall data.
import { launchWithFixtures, openPage, waitForDeckbuilder, createReport, buildDeckPage, SAMPLE_DECK_SPEC, DECK_URL, HOST_ID } from "./lib/fixture-harness.mjs";

const EDIT_LINK = '<div id="deck-header"><div class="menu-opcoes"><a href="https://www.ligamagic.com.br/?view=dks/editar&amp;id=1">Editar Deck</a></div></div>';
// Balance is banned in Commander; it and Swords to Plowshares are white, outside Xyris's colors.
const spec = { ...SAMPLE_DECK_SPEC, main: [...SAMPLE_DECK_SPEC.main, ["Balance", 30.0], ["Swords to Plowshares", 4.0]] };

const report = createReport("verify-validation");
const { context, errors } = await launchWithFixtures({
  pages: { [DECK_URL]: buildDeckPage(spec).replace("<body>", `<body>${EDIT_LINK}`) },
});
const page = await openPage(context, DECK_URL);
await waitForDeckbuilder(page);

const button = page.locator(".lmde-validation__button");
const panel = page.getByRole("dialog", { name: "Validação do deck" });
const items = () => panel.locator("li").allTextContents();

// --- The button ---
report.check("beside Salvar, in the deck bar", await page.evaluate((id) => {
  const root = document.getElementById(id).shadowRoot;
  const validation = root.querySelector(".lmde-deckbar .lmde-validation");
  const save = root.querySelector(".lmde-deckbar .lmde-tab__save");
  return Boolean(validation && save && validation.getBoundingClientRect().right <= save.getBoundingClientRect().left);
}, HOST_ID));
report.check("says how many problems there are", (await button.textContent()) === "4 problemas", await button.textContent());
report.check("in red, with an alert icon", (await button.getAttribute("class")).includes("lmde-validation--invalid"));

// --- The details ---
await button.click();
const headings = await panel.locator("h3").allTextContents();
report.check(
  "groups the problems by kind",
  headings.join("|") === "Cartas inválidas (1)|Quantidades (1)|Comandante e zonas (2)",
  headings.join(", "),
);
const listed = await items();
report.check("the banned card, with why", listed.includes("Balance: banida em Commander 500"), listed.join(" / "));
report.check("the deck's size", listed.some((t) => /^O deck tem \d+ de 100 cartas, comandante incluído: faltam \d+ cartas$/.test(t)), listed.join(" / "));
report.check(
  "the cards outside the commander's colors",
  listed.includes("Swords to Plowshares: fora da identidade de cor do comandante (URG)") && listed.includes("Balance: fora da identidade de cor do comandante (URG)"),
  listed.join(" / "),
);
report.check("the format at the end", (await panel.textContent()).includes("Formato: Commander 500"));
await page.screenshot({ path: "verify-validation-panel.png", clip: { x: 900, y: 0, width: 700, height: 420 } });

// --- A card named there, shown in the deck ---
await button.click();
await page.locator(".lmde-zone[data-zone='mainDeck'] .lmde-zone__header--toggle").click();
report.check("Main Deck collapsed for the test", (await page.locator(".lmde-card", { hasText: "Swords to Plowshares" }).count()) === 0);
await button.click();
await panel.getByRole("button", { name: "Swords to Plowshares" }).click();
const shown = page.locator(".lmde-card", { hasText: "Swords to Plowshares" });
await shown.waitFor({ timeout: 5000 }).catch(() => {});
await page.waitForTimeout(600);
const reveal = await shown.evaluate((el) => {
  const rect = el.getBoundingClientRect();
  return {
    highlighted: el.classList.contains("lmde-reveal"),
    focused: el.getRootNode().activeElement === el,
    inView: rect.top >= 0 && rect.bottom <= window.innerHeight,
  };
}).catch(() => ({}));
report.check("the details close, Main Deck opens, the card is scrolled to, highlighted and focused",
  (await panel.count()) === 0 && reveal.highlighted && reveal.focused && reveal.inView, JSON.stringify(reveal));
await page.screenshot({ path: "verify-validation-reveal.png" });

// --- Keyboard ---
await button.focus();
await page.keyboard.press("Enter");
const focusedName = await page.evaluate((id) => document.getElementById(id).shadowRoot.activeElement?.textContent, HOST_ID);
report.check("Enter opens the details with focus on the first card", focusedName === "Balance", focusedName);
await page.keyboard.press("Escape");
const backOnButton = await page.evaluate((id) => document.getElementById(id).shadowRoot.activeElement?.classList.contains("lmde-validation__button"), HOST_ID);
report.check("Escape closes them, focus back on the button", (await panel.count()) === 0 && backOnButton);

// --- Live: removing the banned card ---
await page.locator(".lmde-card", { hasText: "Balance" }).click({ button: "right" });
await page.getByRole("menuitem", { name: "Excluir" }).click();
await page.waitForTimeout(300);
// Its two problems go: the deck's size and Swords to Plowshares are left.
report.check("removing the banned card updates the count at once", (await button.textContent()) === "2 problemas", await button.textContent());

// --- Phone: a sheet from the bottom ---
await page.setViewportSize({ width: 412, height: 860 });
await page.waitForTimeout(300);
await button.click();
const sheet = page.locator("dialog.lmde-sheet-layer");
// After its rise.
await page.waitForTimeout(400);
const sheetBox = await sheet.locator(".lmde-sheet").boundingBox().catch(() => null);
report.check("on a phone the details are a sheet at the bottom of the screen", Boolean(sheetBox) && Math.round(sheetBox.y + sheetBox.height) === 860, JSON.stringify(sheetBox));
await page.screenshot({ path: "verify-validation-phone.png" });
await sheet.getByRole("button", { name: "Fechar" }).click();
report.check("'Fechar' closes it", (await sheet.count()) === 0);
const fits = await page.evaluate((id) => {
  const bar = document.getElementById(id).shadowRoot.querySelector(".lmde-deckbar");
  return bar.scrollWidth <= bar.clientWidth;
}, HOST_ID);
report.check("the deck bar still fits one line on a phone", fits);

await context.close();
report.finish(errors);
