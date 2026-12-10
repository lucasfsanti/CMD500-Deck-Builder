// LigaMagic's mana-cost icons in List view, and the universal name
// filter, inside the shadow root. Mana symbols come from LigaMagic's own
// page markup; the sample deck gives Llanowar Elves its {G}.
import { launchWithFixtures, openPage, waitForDeckbuilder, createReport, SAMPLE_DECK, DECK_URL } from "./lib/fixture-harness.mjs";

const report = createReport("verify-mana-cost-and-filter");
const { context, errors } = await launchWithFixtures({ pages: { [DECK_URL]: SAMPLE_DECK } });
const page = await openPage(context, DECK_URL);
await waitForDeckbuilder(page);

// --- Mana cost icons ---
const elves = page.locator(".lmde-card", { hasText: "Llanowar Elves" }).first();
const icons = await elves.locator(".lmde-mana-cost__icon").evaluateAll((els) => els.map((el) => el.getAttribute("src")));
report.check("Llanowar Elves shows one mana icon, for {G}", icons.length === 1 && Boolean(icons[0]), icons.join(", "));
const forest = page.locator(".lmde-card", { hasText: "Forest" }).first();
report.check("Forest (a land) shows no mana cost", (await forest.locator(".lmde-mana-cost").count()) === 0);
await page.screenshot({ path: "verify-mana-cost.png" });

// --- Universal filter ---
await page.getByRole("button", { name: "Filtros" }).click();
const filter = page.getByLabel("Filtrar cartas do deck por nome");
report.check("one filter for the whole deck, none per zone", (await filter.count()) === 1 && (await page.locator(".lmde-zone__filter").count()) === 0);

const snapshot = async () => ({
  budget: await page.locator(".lmde-total__amount").first().textContent(),
  count: await page.locator(".lmde-total__amount").nth(1).textContent(),
  legality: await page.locator(".lmde-legality").textContent(),
});
const before = await snapshot();

await filter.fill("Llanowar");
await page.waitForTimeout(300);
const visible = await page.locator(".lmde-tab__deck-list .lmde-card .lmde-card__name").allTextContents();
report.check("every zone shows only matching cards", visible.length > 0 && visible.every((n) => n.includes("Llanowar")), visible.join(", "));

const after = await snapshot();
report.check("budget unaffected by the filter", before.budget === after.budget, `${before.budget} -> ${after.budget}`);
report.check("card count unaffected by the filter", before.count === after.count, `${before.count} -> ${after.count}`);
report.check("legality unaffected by the filter", before.legality === after.legality);

await filter.fill("");
await page.waitForTimeout(300);
report.check("clearing the filter brings every card back", (await page.locator(".lmde-tab__deck-list .lmde-card").count()) > visible.length);
await page.screenshot({ path: "verify-filter.png" });
await context.close();
report.finish(errors);
