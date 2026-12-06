// Task 8.5: "Salvar no LigaMagic" end to end, against fixtures. The deck
// page (with the owner's edit link), LigaMagic's editor (the sanitized 5.1
// fixture, with a stand-in for its `mydecks.saveValidation`), the form POST
// intercepted, and the redirect back to the deck page. Then a rejected save:
// LigaMagic's alert popup, "Voltar ao CMD500", and the work restored.
import { launchWithFixtures, openPage, waitForDeckbuilder, createReport, fixture, buildDeckPage, SAMPLE_DECK_SPEC } from "./lib/fixture-harness.mjs";

const DECK_URL = "https://www.ligamagic.com.br/?view=dks/deck&id=1";
const EDITOR_URL = "https://www.ligamagic.com.br/?view=dks/editar&id=1";
const EDIT_LINK = '<div id="deck-header"><div class="menu-opcoes"><a href="https://www.ligamagic.com.br/?view=dks/editar&amp;id=1">Editar Deck</a></div></div>';
const ownDeck = (spec) => buildDeckPage(spec).replace("<body>", `<body>${EDIT_LINK}`);

const spec = { ...SAMPLE_DECK_SPEC, sideboard: [["Mystic Remora", 3.0]] };
const savedSpec = { ...spec, main: [...spec.main, ["Opt", 0.5]] };

// Stand-ins for LigaMagic's own client-side validation (its scripts are not in the fixture).
const editorAccepting = fixture("ligamagic-editor/editar.html").replace(
  "</body>",
  "<script>window.mydecks = { saveValidation: function () { return true; } };</script></body>",
);
const editorRejecting = fixture("ligamagic-editor/editar.html").replace(
  "</body>",
  `<script>window.mydecks = { saveValidation: function () {
     document.getElementById("popupAlert").style.display = "block";
     document.getElementById("popupAlertMsg").textContent = "Linha inválida: Preordain";
     return false;
   } };</script></body>`,
);

const pages = { [DECK_URL]: ownDeck(spec), [EDITOR_URL]: editorAccepting };
const report = createReport("verify-save");
const { context, errors } = await launchWithFixtures({ pages, viewport: { width: 1600, height: 1400 } });

const SEARCH = {
  opt: { data: [{ id: 1, __key: "marketplace:cards:tcg1:5001_1", optionFormat: 1, sNomeIdiomaPrincipal: "Opção", sNomeIdiomaSecundario: "Opt" }] },
  preordain: { data: [{ id: 1, __key: "marketplace:cards:tcg1:5002_1", optionFormat: 1, sNomeIdiomaPrincipal: "Preordenar", sNomeIdiomaSecundario: "Preordain" }] },
};
await context.route(/clubedaliga\.com\.br\/api\/cardsearch/, (route) => {
  const query = new URL(route.request().url()).searchParams.get("query") ?? "";
  const body = query.startsWith("preor") ? SEARCH.preordain : SEARCH.opt;
  return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(body) });
});
// No price lookup is under test here: an unrecognized card page leaves the price unknown.
await context.route(/ligamagic\.com\.br\/\?view=cards%2Fcard/, (route) =>
  route.fulfill({ status: 200, contentType: "text/html", body: "<html><title>LigaMagic</title></html>" }),
);
const posts = [];
await context.route(/ligamagic\.com\.br\/\?view=dks\/editar&id=1&edt=1/, (route) => {
  posts.push(new URLSearchParams(route.request().postData() ?? ""));
  // LigaMagic saves and redirects to the deck page, which now has the new
  // list. Playwright doesn't route the request a fulfilled 302 leads to, so
  // the redirect is done by the response page, keeping it on the fixtures.
  pages[DECK_URL] = ownDeck(savedSpec);
  return route.fulfill({
    status: 200,
    contentType: "text/html; charset=utf-8",
    body: `<!doctype html><script>location.replace(${JSON.stringify(DECK_URL)});</script>`,
  });
});

const page = await openPage(context, DECK_URL);
const dialogs = [];
page.on("dialog", (dialog) => {
  dialogs.push(dialog.type());
  void dialog.accept();
});
await waitForDeckbuilder(page, { enrichment: false });

const unsaved = () => page.getByText("Alterações não salvas").count();
const saveButton = () => page.getByRole("button", { name: "Salvar" });

async function addViaSearch(text, englishName) {
  const input = page.getByLabel("Procure e adicione cartas ao deck");
  await input.fill("");
  await input.pressSequentially(text, { delay: 30 });
  await page.getByRole("button", { name: `Adicionar ${englishName}` }).click();
}

// --- Clean deck, then an edit ---
report.check("freshly loaded deck shows no unsaved changes", (await unsaved()) === 0);
report.check("save is offered, disabled while clean", (await saveButton().count()) === 1 && (await saveButton().isDisabled()));
await addViaSearch("Opt", "Opt");
report.check("adding a card shows unsaved changes", (await unsaved()) === 1);

// --- Save ---
await Promise.all([page.waitForURL((url) => url.href === DECK_URL && posts.length === 1, { timeout: 20000 }), saveButton().click()]);
report.check("no leave-page prompt during the save", !dialogs.includes("beforeunload"), dialogs.join(", "));
report.check("LigaMagic's form was posted once", posts.length === 1);
// Browsers submit textarea values with CRLF line breaks.
const body = new URLSearchParams([...(posts[0] ?? new URLSearchParams())].map(([k, v]) => [k, v.replace(/\r\n/g, "\n")]));
report.check("commander field", body.get("txt_deck_commander") === "Xyris, the Writhing Storm", body.get("txt_deck_commander"));
report.check("main list has the added card and basic land quantities", /^1 Opt$/m.test(body.get("txt_deck") ?? "") && /^10 Forest$/m.test(body.get("txt_deck") ?? ""));
report.check("Sideboard card goes back to the Sideboard list", body.get("txt_side") === "1 Mystic Remora", body.get("txt_side"));
report.check("other Maybeboard cards go to the maybeboard list", body.get("txt_maybe") === "1 Rhystic Study\n1 Ponder", JSON.stringify(body.get("txt_maybe")));
const untouched = {
  VALID_SEC_UNIQUE_TOKEN: "0123456789abcdef0123456789abcdef",
  iddeck: "1",
  deck_nome: "Sample Deck",
  deck_formato: "35",
  deck_privacidade: "2",
  txt_descricao: "",
  txt_deck_commander_edicao: "",
  txt_capa_deck: "2",
  txt_card_capa: "Xyris, the Writhing Storm",
};
const changed = Object.entries(untouched).filter(([name, value]) => body.get(name) !== value);
report.check("fields CMD500 doesn't manage keep LigaMagic's values", changed.length === 0, changed.map(([n]) => `${n}=${body.get(n)}`).join(", "));

// --- Back on the deck page ---
await waitForDeckbuilder(page, { enrichment: false });
await page.getByText("Deck salvo no LigaMagic").waitFor({ timeout: 5000 }).catch(() => {});
report.check('"Deck salvo no LigaMagic" is shown', (await page.getByText("Deck salvo no LigaMagic").count()) === 1);
report.check("the deckbuilder is clean afterwards", (await unsaved()) === 0);
const mainDeck = page.locator(".c500-zone", { hasText: "Main Deck" }).first();
report.check("the saved card is in Main Deck, as LigaMagic now has it", (await mainDeck.locator(".c500-card", { hasText: "Opt" }).count()) === 1);
report.check("the hand-off entry is gone", (await page.evaluate(() => sessionStorage.getItem("cmd500:pendingSave:1"))) === null);
await page.screenshot({ path: "verify-save-saved.png" });

// --- A rejected save keeps the work ---
pages[EDITOR_URL] = editorRejecting;
await addViaSearch("Preordain", "Preordain");
await Promise.all([page.waitForURL(EDITOR_URL, { timeout: 10000 }), saveButton().click()]);
const back = page.locator("#commander-500-save-return button");
await back.waitFor({ timeout: 10000 });
report.check("LigaMagic's own message stays visible", await page.locator("#popupAlertMsg").isVisible());
report.check("the saving overlay is gone", (await page.locator("#commander-500-save-overlay").count()) === 0);
report.check("no second POST", posts.length === 1);
await page.screenshot({ path: "verify-save-rejected.png" });
await Promise.all([page.waitForURL(DECK_URL, { timeout: 10000 }), back.click()]);
await waitForDeckbuilder(page, { enrichment: false });
await mainDeck.locator(".c500-card", { hasText: "Preordain" }).waitFor({ timeout: 5000 }).catch(() => {});
report.check('"Voltar ao CMD500" restores the unsaved card', (await mainDeck.locator(".c500-card", { hasText: "Preordain" }).count()) === 1);
report.check("and the deck still shows unsaved changes", (await unsaved()) === 1);

await context.close();
report.finish(errors);
