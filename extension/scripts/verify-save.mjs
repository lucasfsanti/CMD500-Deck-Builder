// "Salvar" end to end, against fixtures (save-without-leaving-deck). The deck
// page (with the owner's edit link) loads LigaMagic's editor (the sanitized
// fixture, with a stand-in for its `mydecks.saveValidation`) in a hidden
// frame; the form POST is intercepted and leads to the deck page, and the
// tab never shows the editor, which is loaded again for the next save. Then a rejected save: LigaMagic's message and
// flagged line in the deckbuilder, the edits kept. Then the fallback, "Abrir
// no editor do LigaMagic": the editor in the tab, "Voltar ao LigaMagic Deckbuilder Enhancer", and the
// work restored.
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
// What LigaMagic's `validateLists` + `showPopupPredefinido(1)` do for a line
// it doesn't accept: one marker row per line, the bad one with a titled
// arrow, and its "Preenchimento inválido" popup.
const editorRejecting = fixture("ligamagic-editor/editar.html").replace(
  "</body>",
  `<script>window.mydecks = { saveValidation: function () {
     var lines = document.getElementById("txt_deck").value.split("\\n");
     var marker = document.getElementById("lst-error-dk");
     marker.innerHTML = lines.map(function (line) {
       return /Preordain/.test(line) ? "<div><img src='data:,' title='Linha inválida.'/></div>" : "<div><img src='data:,'/></div>";
     }).join("");
     marker.style.display = "";
     document.getElementById("popupAlertMsg").innerHTML = "<b>Preenchimento inválido</b><hr/><div align='center'><div class='alertaErro'><b>Ops!</b> Identificamos linhas com valores inv&aacute;lidos.</div><br/><b>Corrija os valores em suas listas para continuar.</b></div><br/><br/><b>Exemplo de Formatos válidos:</b><br/>1 Optar";
     document.getElementById("popupAlert").style.display = "block";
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
  // The reloaded deck page preloads the editor for the next save: that one
  // rejects, for the rejected save below.
  pages[EDITOR_URL] = editorRejecting;
  return route.fulfill({
    status: 200,
    contentType: "text/html; charset=utf-8",
    body: `<!doctype html><script>location.replace(${JSON.stringify(DECK_URL)});</script>`,
  });
});

const page = await openPage(context, DECK_URL);
// Every URL the tab itself shows; the hidden frame's navigations don't count.
const tabUrls = [];
page.on("framenavigated", (frame) => {
  if (frame === page.mainFrame()) tabUrls.push(frame.url());
});
const dialogs = [];
page.on("dialog", (dialog) => {
  dialogs.push(dialog.type());
  void dialog.accept();
});
await waitForDeckbuilder(page, { enrichment: false });

// The deck bar no longer says "Alterações não salvas": unsaved edits show as
// the browser's leave-page prompt, which the deckbuilder asks for by
// cancelling "beforeunload". 1 when it would ask, 0 when it wouldn't.
const unsaved = () =>
  page.evaluate(() => {
    const event = new Event("beforeunload", { cancelable: true });
    window.dispatchEvent(event);
    return event.defaultPrevented ? 1 : 0;
  });
const saveButton = () => page.getByRole("button", { name: "Salvar" });

async function addViaSearch(text, englishName) {
  const input = page.getByLabel("Procure e adicione cartas ao deck");
  await input.fill("");
  await input.pressSequentially(text, { delay: 30 });
  await page.getByRole("button", { name: `Adicionar ${englishName}` }).click();
}

// --- Clean deck, then an edit ---
report.check("freshly loaded deck shows no unsaved changes", (await unsaved()) === 0);
// "Salvar" always saves, with or without changes.
report.check("save is offered, and enabled while clean", (await saveButton().count()) === 1 && (await saveButton().isEnabled()));
await addViaSearch("Opt", "Opt");
report.check("adding a card shows unsaved changes", (await unsaved()) === 1);

// --- Save ---
// Listening before the click: the save can post and reload the page quickly.
const reloaded = page.waitForEvent("load", { timeout: 20000 });
await saveButton().click();
await reloaded;
report.check("the tab never showed LigaMagic's editor", tabUrls.every((url) => url === DECK_URL), tabUrls.join(", "));
report.check("the tab reloaded the deck page once", tabUrls.filter((url) => url === DECK_URL).length === 1, tabUrls.join(", "));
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
report.check("fields LigaMagic Deckbuilder Enhancer doesn't manage keep LigaMagic's values", changed.length === 0, changed.map(([n]) => `${n}=${body.get(n)}`).join(", "));

// --- Back on the deck page ---
await waitForDeckbuilder(page, { enrichment: false });
// The confirmation is the button turning into "Salvo", and the message read
// out by screen readers.
await page.getByRole("button", { name: "Salvo" }).waitFor({ timeout: 5000 }).catch(() => {});
report.check('"Salvar" turns into "Salvo"', (await page.getByRole("button", { name: "Salvo" }).count()) === 1);
report.check('"Deck salvo no LigaMagic" is announced', (await page.getByRole("status").filter({ hasText: "Deck salvo no LigaMagic" }).count()) === 1);
report.check("the deckbuilder is clean afterwards", (await unsaved()) === 0);
const mainDeck = page.locator(".lmde-zone", { hasText: "Main Deck" }).first();
report.check("the saved card is in Main Deck, as LigaMagic now has it", (await mainDeck.locator(".lmde-card", { hasText: "Opt" }).count()) === 1);
report.check("the hand-off entry is gone", (await page.evaluate(() => sessionStorage.getItem("ligamagic-deckbuilder-enhancer:pendingSave:1"))) === null);
// The editor is loaded again in a hidden frame, ready for the next save.
const hiddenEditor = async () => {
  await page.waitForFunction((url) => [...document.querySelectorAll("html > iframe")].some((f) => f.src === url), EDITOR_URL, { timeout: 10000 }).catch(() => {});
  return page.evaluate(() => [...document.querySelectorAll("html > iframe")].map((f) => f.src));
};
const preloaded = await hiddenEditor();
report.check("one hidden frame, LigaMagic's editor for the next save", preloaded.length === 1 && preloaded[0] === EDITOR_URL, preloaded.join(", "));
await page.screenshot({ path: "verify-save-saved.png" });

// --- A rejected save keeps the work and shows LigaMagic's errors ---
tabUrls.length = 0;
await addViaSearch("Preordain", "Preordain");
// "Salvo" goes back to "Salvar" a few seconds after a save.
await saveButton().waitFor({ timeout: 10000 });
await saveButton().click();
const panel = page.getByRole("alert").filter({ hasText: "não salvou o deck" });
await panel.waitFor({ timeout: 20000 }).catch(() => {});
report.check("the error panel says LigaMagic didn't save", (await panel.count()) === 1);
const panelText = (await panel.count()) ? await panel.innerText() : "";
report.check("it shows LigaMagic's title and text", /Preenchimento inválido/.test(panelText) && /Identificamos linhas com valores inválidos\./.test(panelText), panelText);
report.check("without LigaMagic's hand-typing examples", !/Exemplo/.test(panelText), panelText);
report.check("it lists the flagged line", /Main Deck\s+1 Preordain/.test(panelText), panelText);
// The sample page shows no English names, so the added card shows in Portuguese.
const preordain = mainDeck.locator(".lmde-card", { hasText: "Preordenar" });
report.check("the flagged card is marked", (await preordain.getByRole("img", { name: "O LigaMagic não reconheceu esta linha" }).count()) === 1);
report.check("other cards are not marked", (await page.getByRole("img", { name: "O LigaMagic não reconheceu esta linha" }).count()) === 1);
report.check("the deck still shows unsaved changes", (await unsaved()) === 1);
report.check("the tab stayed on the deck page", tabUrls.length === 0 && page.url() === DECK_URL, tabUrls.join(", "));
report.check("no second POST", posts.length === 1);
const reloadedEditor = await hiddenEditor();
report.check("the used editor is replaced by a fresh one", reloadedEditor.length === 1 && reloadedEditor[0] === EDITOR_URL, reloadedEditor.join(", "));
await page.screenshot({ path: "verify-save-rejected.png" });

// --- Fallback: LigaMagic's editor in the tab, then back ---
await Promise.all([page.waitForURL(EDITOR_URL, { timeout: 10000 }), panel.getByRole("button", { name: "Abrir no editor do LigaMagic" }).click()]);
const back = page.locator("#commander-500-save-return button");
await back.waitFor({ timeout: 10000 });
report.check("on the editor, LigaMagic's own message stays visible", await page.locator("#popupAlertMsg").isVisible());
report.check("no POST from the editor either", posts.length === 1);
await Promise.all([page.waitForURL(DECK_URL, { timeout: 10000 }), back.click()]);
await waitForDeckbuilder(page, { enrichment: false });
await preordain.waitFor({ timeout: 5000 }).catch(() => {});
report.check('"Voltar ao LigaMagic Deckbuilder Enhancer" restores the unsaved card', (await preordain.count()) === 1);
report.check("and the deck still shows unsaved changes", (await unsaved()) === 1);

await context.close();
report.finish(errors);
