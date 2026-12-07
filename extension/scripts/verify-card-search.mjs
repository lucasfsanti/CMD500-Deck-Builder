// Task 7.3: search and add a card on the user's own deck page, with stubbed
// LigaMagic search and card-page responses. Type a query, add a result to
// Main Deck, check the card shows its looked-up price and the budget
// updates, then check that a stubbed challenge stops every further request.
import { readFileSync } from "node:fs";
import path from "node:path";
import { launchWithFixtures, openPage, waitForDeckbuilder, createReport, fixture, root } from "./lib/fixture-harness.mjs";

const OWN_DECK_URL = "https://www.ligamagic.com.br/?view=dks/deck&id=99002";
const BRAINSTORM_SEARCH = JSON.stringify({
  query: "tempestade",
  suggestions: ["Brainstorm"],
  data: [
    { id: 1, __key: "marketplace:cards:tcg1:4214_1", optionFormat: 1, sNomeIdiomaPrincipal: "Tempestade Cerebral", sNomeIdiomaSecundario: "Brainstorm" },
    { id: 2, __key: "marketplace:products:tcg1:1", optionFormat: 90, sNomeIdiomaPrincipal: "Playmat Brainstorm", sNomeIdiomaSecundario: "Playmat Brainstorm" },
  ],
  showAll: false,
});
// As LigaMagic's live service sends accented names: HTML entities.
const COUNTERSPELL_SEARCH = JSON.stringify({
  query: "contramágica",
  data: [{ id: 1, __key: "marketplace:cards:tcg1:4321_1", optionFormat: 1, sNomeIdiomaPrincipal: "Contram&aacute;gica", sNomeIdiomaSecundario: "Counterspell" }],
});
const PONDER_SEARCH = JSON.stringify({
  query: "ponder",
  suggestions: ["Ponder"],
  data: [{ id: 1, __key: "marketplace:cards:tcg1:9999_1", optionFormat: 1, sNomeIdiomaPrincipal: "Ponderar", sNomeIdiomaSecundario: "Ponder" }],
  showAll: false,
});
const brainstormPage = readFileSync(path.join(root, "test/fixtures/ligamagic-card/brainstorm.html"), "utf8");

const report = createReport("verify-card-search");
const { context, errors } = await launchWithFixtures({
  pages: { [OWN_DECK_URL]: fixture("ligamagic-deck-own/deck.html") },
  viewport: { width: 1600, height: 1400 },
});

// Registered after the harness's own routes, so these take precedence.
const searchRequests = [];
let challenge = false;
await context.route(/clubedaliga\.com\.br\/api\/cardsearch/, (route) => {
  const url = new URL(route.request().url());
  searchRequests.push(url.searchParams.get("query"));
  if (challenge) return route.fulfill({ status: 429, body: "Too Many Requests", headers: { "access-control-allow-origin": "*" } });
  const query = url.searchParams.get("query") ?? "";
  const body = query.startsWith("pond") ? PONDER_SEARCH : query.startsWith("contra") ? COUNTERSPELL_SEARCH : BRAINSTORM_SEARCH;
  return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body });
});
const cardPageRequests = [];
await context.route(/ligamagic\.com\.br\/\?view=cards%2Fcard/, (route) => {
  const url = new URL(route.request().url());
  cardPageRequests.push(url.searchParams.get("card"));
  return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: brainstormPage });
});

const page = await openPage(context, OWN_DECK_URL);
await waitForDeckbuilder(page, { enrichment: false });

const budget = async () => {
  const text = await page.locator(".c500-gauge__amount").first().textContent();
  return Number.parseFloat((text ?? "").replace(/[^\d,]/g, "").replace(",", "."));
};
const budgetBefore = await budget();

// --- Name language: this page shows the deck in English; the toggle still
// switches to LigaMagic's Portuguese names (data-lc-name). ---
const langButton = page.locator(".c500-toolbar button", { hasText: /^(PT|EN)$/ });
const solRingName = () => page.locator(".c500-card__name", { hasText: /^(Sol Ring|Anel Solar)$/ }).first().textContent();
const nameBefore = await solRingName();
await langButton.click();
const nameAfter = await solRingName();
report.check("the language button switches card names", nameBefore !== nameAfter && [nameBefore, nameAfter].includes("Anel Solar"), `${nameBefore} -> ${nameAfter}`);
await langButton.click();
report.check("and switches them back", (await solRingName()) === nameBefore);

// --- Search ---
const input = page.getByLabel("Procure e adicione cartas ao deck");
report.check("search field shown on the user's own deck", (await input.count()) === 1);
await input.pressSequentially("Tempestade", { delay: 40 });
await page.locator(".c500-search__result").first().waitFor({ timeout: 5000 });
const results = await page.locator(".c500-search__result .c500-search__names").allInnerTexts();
report.check("one card result, product dropped", results.length === 1 && results[0].includes("Brainstorm"), results.join(" | "));
report.check("typing sent a single search request", searchRequests.length === 1, searchRequests.join(", "));
const costIcon = page.locator(".c500-search__result .c500-mana-cost__icon").first();
await costIcon.waitFor({ timeout: 15000 }).catch(() => {});
const costAlts = await page.locator(".c500-search__result .c500-mana-cost__icon").evaluateAll((imgs) => imgs.map((img) => img.getAttribute("alt")));
report.check("the result shows its mana cost from Scryfall (Brainstorm: U)", JSON.stringify(costAlts) === JSON.stringify(["U"]), JSON.stringify(costAlts));

// --- Add to Main Deck ---
await page.getByRole("button", { name: "Adicionar Brainstorm" }).click();
const mainDeck = page.locator(".c500-zone", { hasText: "Main Deck" }).first();
const added = mainDeck.locator(".c500-card", { hasText: /Brainstorm|Tempestade Cerebral/ }).first();
await added.waitFor({ timeout: 5000 });
report.check("the card appears in Main Deck", (await added.count()) === 1);
report.check("feedback names the zone", (await page.locator(".c500-search__feedback").textContent())?.includes("Main Deck"));
await page.waitForFunction(
  () => {
    const host = document.getElementById("commander-500-deckbuilder-root");
    const cards = [...(host?.shadowRoot?.querySelectorAll(".c500-card") ?? [])];
    return cards.some((c) => /Brainstorm|Tempestade/.test(c.textContent ?? "") && /7,54/.test(c.textContent ?? ""));
  },
  undefined,
  { timeout: 5000 },
).catch(() => {});
const addedText = await added.textContent();
report.check("the added card shows its looked-up price, R$ 7,54", /7,54/.test(addedText ?? ""), addedText?.replace(/\s+/g, " ").trim());
report.check("one card-page request, by English name", cardPageRequests.length === 1 && cardPageRequests[0] === "Brainstorm", cardPageRequests.join(", "));
const budgetAfter = await budget();
report.check("the budget includes the price", Math.abs(budgetAfter - budgetBefore - 7.54) < 0.01, `${budgetBefore} -> ${budgetAfter}`);

// --- Scryfall enrichment by English name places it under its real type ---
const groupOfAdded = () =>
  page.evaluate(() => {
    const host = document.getElementById("commander-500-deckbuilder-root");
    for (const group of host?.shadowRoot?.querySelectorAll(".c500-zone__dropzone > div") ?? []) {
      if ([...group.querySelectorAll(".c500-card")].some((c) => /Brainstorm|Tempestade/.test(c.textContent ?? ""))) {
        return group.querySelector(".c500-group__label")?.textContent?.trim();
      }
    }
    return undefined;
  });
let group = await groupOfAdded();
for (let waited = 0; waited < 15000 && /outro/i.test(group ?? "outro"); waited += 500) {
  await page.waitForTimeout(500);
  group = await groupOfAdded();
}
report.check("Scryfall enrichment groups it by its real type", Boolean(group) && !/outro/i.test(group ?? ""), group);

// --- Adding it again keeps one copy and sends nothing ---
await page.getByRole("button", { name: "Adicionar Brainstorm" }).click();
report.check("adding it again says it's already in the deck", (await page.locator(".c500-search__feedback").textContent())?.includes("já está no deck"));
report.check("no second card-page request", cardPageRequests.length === 1);
await page.screenshot({ path: "verify-card-search-added.png" });

// --- Accented names show decoded ---
await input.fill("");
await input.pressSequentially("contramágica", { delay: 40 });
await page.locator(".c500-search__result", { hasText: "Counterspell" }).waitFor({ timeout: 5000 });
const accented = await page.locator(".c500-search__result .c500-search__name").first().textContent();
report.check("accented names show decoded, not as HTML entities", accented === "Contramágica", accented);
await input.fill("");
await input.pressSequentially("Tempestade", { delay: 40 });
await page.locator(".c500-search__result", { hasText: "Brainstorm" }).waitFor({ timeout: 5000 });

// --- A click outside the search closes the results; the field reopens them ---
const panel = page.locator(".c500-search__panel");
await page.locator(".c500-zone__title", { hasText: "Maybeboard" }).click();
report.check("a click outside the search closes the results", (await panel.count()) === 0);
report.check("the query is kept", (await input.inputValue()) === "Tempestade");
await input.click();
report.check("a click on the field reopens them", (await panel.count()) === 1 && (await page.locator(".c500-search__result").count()) === 1);

// --- A challenge stops every further request ---
challenge = true;
await input.fill("");
await input.pressSequentially("ponder", { delay: 40 });
await page.getByText(/pediu uma verificação/).waitFor({ timeout: 5000 });
report.check("the challenge message is shown", true);
report.check("its control shows the original page", (await page.locator(".c500-search__show-original").count()) === 1);
const requestsAtChallenge = searchRequests.length;
await input.fill("");
await input.pressSequentially("ponderar", { delay: 40 });
await page.waitForTimeout(1500);
report.check("no search request after the challenge", searchRequests.length === requestsAtChallenge, `${requestsAtChallenge} -> ${searchRequests.length}`);
await page.screenshot({ path: "verify-card-search-challenge.png" });

await context.close();
report.finish(errors);
