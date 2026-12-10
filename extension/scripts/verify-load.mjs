// The extension loads, and the deckbuilder appears inside its
// shadow root on deck pages (?view=dks/deck) only, from the lazily loaded
// ui.js: never on the deck list (?view=dks/decks) or a collection page.
import {
  launchWithFixtures, openPage, deckbuilderShown, waitForDeckbuilder, createReport, fixture, withDeckFormat,
  DECK_URL, COLLECTION_URL, UNRELATED_URL, HOST_ID,
} from "./lib/fixture-harness.mjs";

const report = createReport("verify-load");
const OWN_DECK_URL = "https://www.ligamagic.com.br/?view=dks/deck&id=99002";
const DECK_LIST_URL = "https://www.ligamagic.com.br/?view=dks/decks&tipo=1";
const { context, errors } = await launchWithFixtures({
  pages: {
    [DECK_URL]: withDeckFormat(fixture("ligamagic-deck-full.html")),
    [OWN_DECK_URL]: fixture("ligamagic-deck-own/deck.html"),
    [COLLECTION_URL]: fixture("ligamagic-collection.html"),
    [DECK_LIST_URL]: fixture("ligamagic-deck-full.html"),
    [UNRELATED_URL]: "<!doctype html><html><body><p>Fórum</p></body></html>",
  },
});

report.check("extension loaded", context.extensionId, context.extensionId);

const deck = await openPage(context, DECK_URL);
await waitForDeckbuilder(deck, { enrichment: false });
report.check("deckbuilder shown on a deck page", await deckbuilderShown(deck));
// This fixture shows the deck in Portuguese, so the deckbuilder does too.
report.check(
  "deck page's cards rendered inside the shadow root, in the page's language",
  await deck.evaluate((id) => document.getElementById(id).shadowRoot.textContent.includes("Elfos de Llanowar"), HOST_ID),
);
report.check(
  "ui.js was loaded from the extension",
  deck.uiRequests.length > 0,
  deck.uiRequests.join(", "),
);
report.check("LigaMagic's page is kept underneath", await deck.evaluate(() => Boolean(document.querySelector(".pdeck-block"))));

// ligamagic-native-chrome: LigaMagic's header stays, live, above the
// deckbuilder; only its content is hidden; the page scrolls normally.
const chrome = await deck.evaluate((id) => {
  const host = document.getElementById(id);
  const header = document.getElementById("main-header");
  const main = document.querySelector("body > main");
  return {
    headerVisible: header.getBoundingClientRect().height > 0 && getComputedStyle(header).visibility === "visible",
    hostBelowHeader: Math.round(host.getBoundingClientRect().top) >= Math.round(header.getBoundingClientRect().bottom),
    mainHidden: main.getBoundingClientRect().height === 0 && getComputedStyle(main).visibility === "hidden",
    hostAfterMain: main.nextElementSibling === host,
    overflow: document.documentElement.style.overflow,
    headerText: header.textContent,
  };
}, HOST_ID);
report.check("LigaMagic's header stays visible, above the deckbuilder", chrome.headerVisible && chrome.hostBelowHeader, JSON.stringify(chrome));
report.check("LigaMagic's content is hidden in place, deckbuilder after it", chrome.mainHidden && chrome.hostAfterMain);
report.check("the page keeps scrolling", chrome.overflow === "");
report.check("nothing is added to LigaMagic's header", !chrome.headerText.includes("Deckbuilder Enhancer"));

// The header's own dropdowns open over the deckbuilder.
await deck.locator("#main-header .account").hover();
const accountOnTop = await deck.evaluate(() => {
  const menu = document.getElementById("account-menu");
  const r = menu.getBoundingClientRect();
  return document.elementFromPoint(r.left + r.width / 2, r.bottom - 5) === menu;
});
report.check("LigaMagic's account dropdown opens over the deckbuilder", accountOnTop);
await deck.mouse.move(5, 500);

// The single light token set applies
// inside the shadow root, in a real browser, with no theme toggle left.
const look = await deck.evaluate((id) => {
  const host = document.getElementById(id);
  const root = host.shadowRoot;
  const style = (selector) => {
    const el = root.querySelector(selector);
    return el ? getComputedStyle(el) : undefined;
  };
  return {
    bg: getComputedStyle(host).getPropertyValue("--lmde-bg").trim(),
    hostTheme: host.dataset.theme,
    toggle: Boolean(root.querySelector(".lmde-tab__theme-toggle")),
    title: root.querySelector("h1")?.textContent.trim(),
    formatSelect: Boolean(root.querySelector("select.lmde-tab__format-select")),
    exportMenu: Boolean(root.querySelector(".lmde-export")),
    rowFont: style(".lmde-card")?.fontFamily,
    priceNumerals: style(".lmde-card__price")?.fontVariantNumeric,
  };
}, HOST_ID);
report.check("light tokens apply inside the shadow root", look.bg === "#ffffff", look.bg);
report.check("no theme toggle and no data-theme on the host", !look.toggle && look.hostTheme === undefined);
report.check("deckbuilder heading is Deckbuilder Enhancer", look.title === "Deckbuilder Enhancer", look.title);
report.check("no format select and no export menu", !look.formatSelect && !look.exportMenu);
report.check("card rows use Open Sans first", /^"?Open Sans"?,/.test(look.rowFont ?? ""), look.rowFont);
report.check("prices use tabular numerals", look.priceNumerals === "tabular-nums", look.priceNumerals);
report.check("LigaMagic's <html> has no data-theme", (await deck.evaluate(() => document.documentElement.dataset.theme)) === undefined);

const filter = deck.locator(".lmde-search__input, .lmde-filter__button").first();
await filter.focus();
const ring = await filter.evaluate((el) => getComputedStyle(el).boxShadow);
report.check("focused input shows the orange focus ring", ring.includes("rgba(255, 90, 0"), ring);

// "Ver página original" is a round "✕" fixed to the bottom-right, where
// "Deckbuilder Enhancer" sits on LigaMagic's page; its label shows on hover.
const floating = await deck.evaluate((id) => {
  const button = document.getElementById(id).shadowRoot.querySelector(".lmde-floating-action");
  if (!button) return undefined;
  const rect = button.getBoundingClientRect();
  return {
    name: button.getAttribute("aria-label"),
    icon: button.querySelector(".lmde-floating-action__icon")?.textContent,
    width: Math.round(rect.width),
    // From the viewport's edge, the page's scrollbar left out.
    right: Math.round(document.documentElement.clientWidth - rect.right),
    bottom: Math.round(window.innerHeight - rect.bottom),
    bg: getComputedStyle(button).backgroundColor,
  };
}, HOST_ID);
report.check(
  "'Ver página original' is a round ✕ at the bottom-right, in the dark orange",
  floating?.name === "Ver página original" && floating.icon === "✕" && floating.width === 40 && floating.right === 20 && floating.bottom === 20 && floating.bg === "rgb(199, 70, 0)",
  JSON.stringify(floating),
);

// Moxfield-style layout: the deck bar (sticky), with the deck's value and
// legality beside "Salvar"; under it, a row that scrolls away with
// "Filtros", the view controls and card search; a side column with the card preview at Moxfield's
// size and the charts beneath it, in one card; the Main Deck card, whose
// first groups are Comandante and Comandante Parceiro (each only while filled), then
// Maybeboard; and no footer.
const layout = await deck.evaluate((id) => {
  const root = document.getElementById(id).shadowRoot;
  const rect = (el) => el?.getBoundingClientRect();
  const preview = rect(root.querySelector(".lmde-preview"));
  const charts = rect(root.querySelector(".lmde-charts"));
  const main = root.querySelector(".lmde-zone[data-zone='mainDeck']");
  const columns = main.querySelector(".lmde-zone__dropzone--columns");
  const cards = Array.from(columns.querySelectorAll(".lmde-card")).map(rect);
  const columnLefts = new Set(cards.map((r) => Math.round(r.left)));
  const rightmost = Math.max(...cards.map((r) => r.right));
  return {
    bars: root.querySelectorAll(".lmde-deckbar").length,
    barSticky: getComputedStyle(root.querySelector(".lmde-deckbar")).position,
    barHasControls: Boolean(root.querySelector(".lmde-deckbar .lmde-toolbar, .lmde-deckbar .lmde-search, .lmde-deckbar select")),
    checksInBar: Boolean(root.querySelector(".lmde-deckbar .lmde-deckbar__checks .lmde-validation")) &&
      root.querySelectorAll(".lmde-deckbar .lmde-total").length === 1,
    toolbarBelowBar: rect(root.querySelector(".lmde-toolbar")).top >= rect(root.querySelector(".lmde-deckbar")).bottom,
    toolbarSticky: getComputedStyle(root.querySelector(".lmde-toolbar")).position,
    searchInToolbar: Boolean(root.querySelector(".lmde-toolbar .lmde-search")),
    noFooter: !root.querySelector("footer"),
    preview: preview && { w: Math.round(preview.width), h: Math.round(preview.height) },
    chartsBelowPreview: Boolean(preview && charts && charts.top >= preview.bottom && Math.abs(charts.left - preview.left) < 2),
    chartCards: root.querySelectorAll(".lmde-charts").length,
    zones: Array.from(root.querySelectorAll(".lmde-tab__deck-list > .lmde-zone")).map((z) => z.dataset.zone),
    firstGroup: main.querySelector(".lmde-group")?.dataset.zone,
    // This deck has a partner: Comandante Parceiro shows as Main Deck's second group.
    groups: Array.from(main.querySelectorAll(".lmde-group--lead")).map((g) => g.dataset.zone),
    columns: columnLefts.size,
    emptyRight: Math.round(rect(columns).right - rightmost),
    railColor: getComputedStyle(columns.querySelector(".lmde-card")).borderLeftWidth,
    // Every row, the Comandante's included, shows its "⋮" menu button.
    menuButtons: columns.querySelectorAll(".lmde-card__menu").length === columns.querySelectorAll(".lmde-card").length &&
      getComputedStyle(columns.querySelector(".lmde-card__menu")).opacity === "1",
    columnWidth: Math.round(rect(columns.querySelector(".lmde-card")).width),
    groupRule: getComputedStyle(columns.querySelector(".lmde-group__label")).borderBottomStyle,
  };
}, HOST_ID);
report.check("one sticky deck bar, with no view controls or search in it", layout.bars === 1 && layout.barSticky === "sticky" && !layout.barHasControls, JSON.stringify(layout));
report.check("the deck's value and legality in the bar", layout.checksInBar);
// This deck isn't the user's: no card search (it shows on a deck the user can edit, below).
report.check("Filtros and view controls below the bar, not sticky", layout.toolbarBelowBar && layout.toolbarSticky === "static" && !layout.searchInToolbar);
report.check("no footer", layout.noFooter);
report.check("card preview at Moxfield's 251×350", layout.preview?.w === 251 && layout.preview?.h === 350, JSON.stringify(layout.preview));
report.check("charts in one card, beneath the preview", layout.chartsBelowPreview && layout.chartCards === 1);
report.check(
  "Main Deck, Sideboard, then Maybeboard; Comandante and Comandante Parceiro are Main Deck's first groups",
  layout.zones.join() === "mainDeck,sideboard,maybeboard" && layout.firstGroup === "comandante" && layout.groups.join() === "comandante,comandanteParceiro",
);
report.check("List view fills the card's width with columns", layout.columns >= 3 && layout.emptyRight < 360, `${layout.columns} columns, ${layout.emptyRight}px empty`);
report.check("a ⋮ menu button visible on every row without hovering", layout.menuButtons);
report.check("card columns at least 300px wide", layout.columnWidth >= 300, `${layout.columnWidth}px`);
report.check("no color rail on rows; group titles have a rule below", layout.railColor === "0px" && layout.groupRule === "solid", `${layout.railColor} / ${layout.groupRule}`);


// At the bottom of the page, "Ver página original" stays above LigaMagic's
// own footer (positioned, after the host), not behind it.
await deck.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
await deck.waitForTimeout(300);
const footerOnTop = await deck.evaluate((id) => {
  const f = document.getElementById(id).shadowRoot.querySelector(".lmde-floating-action").getBoundingClientRect();
  const hit = document.elementFromPoint(f.left + f.width / 2, f.top + f.height / 2);
  return hit?.id === id;
}, HOST_ID);
report.check("'Ver página original' stays above LigaMagic's footer at the bottom of the page", footerOnTop);
await deck.evaluate(() => window.scrollTo(0, 0));


// Right-click a Main Deck card: one move per other zone, plus removal.
// After enrichment, which re-sorts (and so re-mounts) the rows.
await waitForDeckbuilder(deck);
// The page scrolls normally now, and the menu closes on scroll: bring the
// row into view first, so the scroll doesn't land after the menu opens.
const mainDeckRow = deck.locator(".lmde-zone[data-zone='mainDeck'] .lmde-group:not(.lmde-group--lead) .lmde-card").first();
await mainDeckRow.scrollIntoViewIfNeeded();
await deck.waitForTimeout(300);
await mainDeckRow.click({ button: "right" });
const menuItems = await deck.getByRole("menuitem").allTextContents();
report.check(
  "right-click opens the card menu: quantity, moves, name, links and removal",
  JSON.stringify(menuItems) ===
    JSON.stringify([
      "Aumentar quantidade",
      "Diminuir quantidade",
      "Mover para Comandante",
      "Mover para Comandante Parceiro",
      "Mover para Sideboard",
      "Mover para Maybeboard",
      "Copiar nome",
      "Ver na LigaMagic",
      "Ver no Scryfall",
      "Excluir",
    ]),
  JSON.stringify(menuItems),
);
await deck.keyboard.press("Escape");
report.check("Escape closes the card menu", (await deck.getByRole("menu").count()) === 0);

// The row's "⋮" button opens the same menu, just below the button.
const menuButton = mainDeckRow.locator(".lmde-card__menu");
await menuButton.click();
const buttonBox = await menuButton.boundingBox();
const menuBox = await deck.getByRole("menu").boundingBox();
const buttonItems = await deck.getByRole("menuitem").allTextContents();
report.check(
  "the ⋮ button opens the same menu below it",
  JSON.stringify(buttonItems) === JSON.stringify(menuItems) && menuBox && buttonBox && menuBox.y >= buttonBox.y + buttonBox.height - 1,
  JSON.stringify({ buttonItems, buttonBox, menuBox }),
);
await deck.keyboard.press("Escape");

await waitForDeckbuilder(deck);
report.check(
  "cards enriched from Scryfall (legality known)",
  (await deck.locator(".lmde-validation[data-legality='unknown']").count()) === 0,
  (await deck.locator(".lmde-validation").textContent())?.trim(),
);
// After enrichment, so the rows no longer re-render under the pointer.
const hovered = deck.locator(".lmde-zone[data-zone='mainDeck'] .lmde-group:not(.lmde-group--lead) .lmde-card").first();
await hovered.scrollIntoViewIfNeeded();
await deck.waitForTimeout(300);
await hovered.hover();
await deck.waitForTimeout(300);
// The preview follows the pointer: compare with the row under it now (a
// scroll can move another row under a still pointer, as on Moxfield).
const box = await hovered.boundingBox();
const hover = await deck.evaluate(
  ({ id, x, y }) => {
    const root = document.getElementById(id).shadowRoot;
    const preview = root.querySelector(".lmde-preview");
    return {
      // A card without artwork shows its name in the preview instead.
      shown: preview.querySelector("img")?.alt ?? preview.textContent.trim(),
      under: root.elementFromPoint(x, y)?.closest(".lmde-card")?.querySelector(".lmde-card__name")?.textContent.trim(),
    };
  },
  { id: HOST_ID, x: box.x + box.width / 2, y: box.y + box.height / 2 },
);
report.check("hovering a card shows it in the side preview", Boolean(hover.under) && hover.shown === hover.under, JSON.stringify(hover));
await deck.mouse.move(5, 500);
await deck.screenshot({ path: "verify-load-deck.png" });

// The deck's saved format and LigaMagic's own deck menu.
const own = await openPage(context, OWN_DECK_URL);
await waitForDeckbuilder(own, { enrichment: false });
report.check(
  "deck bar shows the deck's name and LigaMagic's saved format",
  (await own.locator(".lmde-deckbar__name").textContent()) === "[500] Deck de Exemplo" &&
    (await own.locator(".lmde-deckbar__format").textContent()) === "Commander 500",
);
report.check("on the user's own deck, card search in that row", (await own.locator(".lmde-toolbar .lmde-search").count()) === 1);
// Every deck bar and toolbar control has the same height.
const heights = await own.evaluate((id) => {
  const root = document.getElementById(id).shadowRoot;
  const sel = [".lmde-search__input", ".lmde-tab__save", ".lmde-validation__button", ".lmde-filter__button", ".lmde-choice__button", ".lmde-toolbar .lmde-segmented"];
  return Object.fromEntries(sel.map((s) => [s, root.querySelector(s) && Math.round(root.querySelector(s).getBoundingClientRect().height)]));
}, HOST_ID);
const present = Object.values(heights).filter((h) => h != null);
report.check("search, filter, view controls, validation and Salvar share one height", present.length === 6 && new Set(present).size === 1, JSON.stringify(heights));

await own.getByRole("button", { name: "Menu do deck" }).click();
const deckMenu = await own.getByRole("menuitem").allTextContents();
report.check(
  "deck menu mirrors LigaMagic's entries",
  JSON.stringify(deckMenu.map((t) => t.replace(/[›▾]/g, "").trim())) ===
    JSON.stringify(["Comprar Deck", "Editar Deck", "Copiar Deck", "Compartilhar Deck", "Simular Mão", "Comparar Deck", "Exportar", "Alterar idioma para Português", "Excluir Deck"]),
  JSON.stringify(deckMenu),
);
await own.getByRole("menuitem", { name: "Simular Mão" }).click();
await own.waitForTimeout(200);
const dialog = await own.evaluate(() => {
  const modal = document.querySelector(".jquery-modal .modal");
  if (!modal) return { opened: window.__dialogs };
  const r = modal.getBoundingClientRect();
  return { opened: window.__dialogs, onTop: document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === modal };
});
report.check(
  "a deck-menu entry runs LigaMagic's own action, and its dialog shows over the deckbuilder",
  dialog.opened?.includes("simulation") && dialog.onTop === true,
  JSON.stringify(dialog),
);

// Only ?view=dks/deck: the deck list (even with deck-like markup), a
// collection page and any other page get nothing.
for (const [label, url] of [["the deck list (dks/decks)", DECK_LIST_URL], ["a collection page", COLLECTION_URL], ["an unrelated LigaMagic page", UNRELATED_URL]]) {
  const other = await openPage(context, url);
  await other.waitForTimeout(1000);
  report.check(
    `nothing injected on ${label}`,
    await other.evaluate(() => !document.getElementById("commander-500-deckbuilder-root") && !document.getElementById("commander-500-open-button")),
  );
  report.check(`ui.js not loaded on ${label}`, other.uiRequests.length === 0);
}

await context.close();
report.finish(errors);
