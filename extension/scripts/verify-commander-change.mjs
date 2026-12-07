// Changing the commander end to end, against fixtures: move the commander
// into Main Deck, put another card in the Comandante slot, add a partner,
// save, and check what reaches LigaMagic's editor form. Then remove the
// commander outright: its slot stays a drop target and the save sends an
// empty commander field.
import { launchWithFixtures, openPage, waitForDeckbuilder, createReport, fixture, buildDeckPage, SAMPLE_DECK_SPEC } from "./lib/fixture-harness.mjs";

const DECK_URL = "https://www.ligamagic.com.br/?view=dks/deck&id=1";
const EDITOR_URL = "https://www.ligamagic.com.br/?view=dks/editar&id=1";
const EDIT_LINK = '<div id="deck-header"><div class="menu-opcoes"><a href="https://www.ligamagic.com.br/?view=dks/editar&amp;id=1">Editar Deck</a></div></div>';
const ownDeck = (spec) => buildDeckPage(spec).replace("<body>", `<body>${EDIT_LINK}`);

const editor = fixture("ligamagic-editor/editar.html").replace(
  "</body>",
  "<script>window.mydecks = { saveValidation: function () { return true; } };</script></body>",
);
const pages = { [DECK_URL]: ownDeck(SAMPLE_DECK_SPEC), [EDITOR_URL]: editor };
const report = createReport("verify-commander-change");
const { context, errors } = await launchWithFixtures({ pages, viewport: { width: 1600, height: 1400 } });

const posts = [];
await context.route(/ligamagic\.com\.br\/\?view=dks\/editar&id=1&edt=1/, (route) => {
  posts.push(new URLSearchParams(route.request().postData() ?? ""));
  return route.fulfill({
    status: 200,
    contentType: "text/html; charset=utf-8",
    body: `<!doctype html><script>location.replace(${JSON.stringify(DECK_URL)});</script>`,
  });
});

const page = await openPage(context, DECK_URL);
page.on("dialog", (dialog) => void dialog.accept());
await waitForDeckbuilder(page, { enrichment: false });
const mainDeck = page.locator(".lmde-zone[data-zone='mainDeck']");
const commanderGroup = mainDeck.locator(".lmde-group--lead[data-zone='comandante']");

async function menu(name, item) {
  await mainDeck.locator(".lmde-card", { hasText: name }).first().click({ button: "right" });
  await page.getByRole("menuitem", { name: item, exact: true }).click();
}

async function save() {
  const before = posts.length;
  await page.getByRole("button", { name: "Salvar" }).click();
  for (let i = 0; i < 100 && posts.length === before; i++) await page.waitForTimeout(200);
  return posts[posts.length - 1];
}

// --- 1. Swap the commander: Xyris to Main Deck, Birds of Paradise in, a partner too ---
await menu("Xyris, the Writhing Storm", "Mover para Main Deck");
report.check("the old commander is now a Main Deck card", (await commanderGroup.locator(".lmde-card").count()) === 0);
await menu("Birds of Paradise", "Mover para Comandante");
report.check("the new commander fills the slot", (await commanderGroup.locator(".lmde-card", { hasText: "Birds of Paradise" }).count()) === 1);
await menu("Llanowar Elves", "Mover para Comandante Parceiro");
report.check(
  "a partner shows as its own group",
  (await mainDeck.locator(".lmde-group--lead[data-zone='comandanteParceiro'] .lmde-card", { hasText: "Llanowar Elves" }).count()) === 1,
);
const body = await save();
report.check("the save reached LigaMagic's editor", Boolean(body));
if (body) {
  report.check("txt_deck_commander is the new commander", body.get("txt_deck_commander") === "Birds of Paradise", body.get("txt_deck_commander"));
  report.check("txt_deck_commanderparceiro is the partner", body.get("txt_deck_commanderparceiro") === "Llanowar Elves", body.get("txt_deck_commanderparceiro"));
  // A textarea submits its lines with CRLF.
  const main = (body.get("txt_deck") ?? "").split(/\r?\n/);
  report.check("the old commander is in the Main Deck list", main.includes("1 Xyris, the Writhing Storm"), main.join(" | "));
  report.check("neither new commander is left in the Main Deck list", !main.some((l) => /Birds of Paradise|Llanowar Elves/.test(l)), main.join(" | "));
  report.check("the commander's printing is cleared, since it changed", body.get("txt_deck_commander_edicao") === "", body.get("txt_deck_commander_edicao"));
}

// --- 2. Remove the commander outright ---
await page.goto(DECK_URL);
await waitForDeckbuilder(page, { enrichment: false });
await menu("Xyris, the Writhing Storm", "Excluir");
report.check("the commander can be removed", (await commanderGroup.locator(".lmde-card").count()) === 0);
report.check("its slot stays, as a drop target", (await commanderGroup.count()) === 1 && /Arraste uma carta/.test(await commanderGroup.innerText()));
const emptied = await save();
report.check("the save sends an empty commander", emptied?.get("txt_deck_commander") === "", emptied?.get("txt_deck_commander"));

await context.close();
report.finish(errors);
