import { describe, expect, it } from "vitest";
import { checkDeck } from "./check-deck";
import { validateDeck } from "../format/deck-validation";
import { formatById, type FormatRules } from "../format/formats";
import type { CardEnrichment, DeckCard, Zone } from "../deck/types";

let nextId = 0;

function card(name: string, zone: Zone, overrides: Partial<DeckCard> = {}, enrichment: Partial<CardEnrichment> = {}): DeckCard {
  nextId += 1;
  return {
    id: `${name}-${nextId}`,
    name,
    quantity: 1,
    zone,
    pageLowestPrice: 1,
    pageImageUrl: undefined,
    pageManaCostSymbols: undefined,
    pageNamePt: undefined,
    enrichment: {
      name,
      typeLine: "Creature — Elf",
      colorIdentity: ["G"],
      cmc: 1,
      layout: "normal",
      legalInCommander: true,
      legalities: { commander: "legal", modern: "legal", vintage: "legal" },
      scryfallId: name,
      imageUrl: undefined,
      faceManaCosts: undefined,
      ...enrichment,
    },
    enrichmentStatus: "ok",
    ...overrides,
  };
}

const commander = (name = "Yisan", enrichment: Partial<CardEnrichment> = {}) =>
  card(name, "comandante", { pageLowestPrice: 0 }, { typeLine: "Legendary Creature — Human", canBeCommander: true, ...enrichment });

/** A legal Commander deck: a green commander and 99 distinct green cards. */
function commanderDeck(): DeckCard[] {
  return [commander(), ...Array.from({ length: 99 }, (_, i) => card(`Card ${i}`, "mainDeck"))];
}

function check(deck: DeckCard[], format: FormatRules) {
  return checkDeck(deck, format, validateDeck(deck, format));
}

const COMMANDER = formatById("9")!;
const COMMANDER_500 = formatById("35")!;
const DUEL_500 = formatById("31")!;
const MODERN = formatById("3")!;
const VINTAGE = formatById("5")!;
const LIVRE = formatById("22")!;

describe("checkDeck", () => {
  it("finds nothing wrong in a legal deck, and calls it valid", () => {
    expect(check(commanderDeck(), COMMANDER)).toEqual({ state: "valid", problems: [], notices: [] });
  });

  it("lists illegal cards with why: banned, or not legal in the format", () => {
    const deck = commanderDeck();
    deck[1] = card("Balance", "mainDeck", {}, { legalities: { commander: "banned" } });
    deck[2] = card("Black Lotus", "mainDeck", {}, { legalities: { commander: "not_legal" } });
    const result = check(deck, COMMANDER);
    expect(result.state).toBe("invalid");
    expect(result.problems).toEqual([
      { category: "cards", cardId: deck[1]!.id, text: "banida em Commander" },
      { category: "cards", cardId: deck[2]!.id, text: "não é legal em Commander" },
    ]);
  });

  it("in Duel Commander 500, tells a card banned only as a commander from one banned outright", () => {
    const deck = commanderDeck();
    deck[0] = commander("Arahbo, Roar of the World");
    deck[1] = card("Ancient Tomb", "mainDeck", {}, { colorIdentity: [] });
    deck[2] = card("Arahbo, Roar of the World", "sideboard");
    const result = check(deck, DUEL_500);
    expect(result.problems.filter((p) => p.category === "cards")).toEqual([
      { category: "cards", cardId: deck[0]!.id, text: "banida como comandante" },
      { category: "cards", cardId: deck[1]!.id, text: "banida em Duel Commander 500" },
    ]);
  });

  it("counts copies of a card across the commander zones and Main Deck, basics aside", () => {
    const deck = commanderDeck();
    deck[1] = card("Sol Ring", "mainDeck", { quantity: 2 });
    deck[2] = card("Forest", "mainDeck", { quantity: 20 });
    deck.splice(3, 20);
    const result = check(deck, COMMANDER);
    expect(result.problems).toContainEqual({ category: "quantities", cardId: deck[1]!.id, text: "2 cópias: o limite é 1" });
    expect(result.problems.some((p) => p.cardId === deck[2]!.id)).toBe(false);
  });

  it("lets a card's own text lift the limit, and holds a restricted card to one", () => {
    const deck = [
      card("Relentless Rats", "mainDeck", { quantity: 30 }, { deckCopies: "any" }),
      card("Seven Dwarves", "mainDeck", { quantity: 8 }, { deckCopies: 7 }),
      card("Shadowborn Apostle", "mainDeck", { quantity: 12 }),
      card("Lightning Bolt", "mainDeck", { quantity: 4 }),
      card("Ponder", "mainDeck", { quantity: 2 }, { legalities: { vintage: "restricted" } }),
      card("Island", "mainDeck", { quantity: 6 }),
    ];
    const result = check(deck, VINTAGE);
    expect(result.problems.filter((p) => p.category === "quantities" && p.cardId)).toEqual([
      { category: "quantities", cardId: deck[1]!.id, text: "8 cópias: o limite é 7" },
      { category: "quantities", cardId: deck[4]!.id, text: "2 cópias: o limite é 1" },
    ]);
  });

  it("in a constructed format, allows four copies across Main Deck and Sideboard", () => {
    const deck = [
      card("Lightning Bolt", "mainDeck", { quantity: 3 }),
      card("Lightning Bolt", "sideboard", { quantity: 2 }),
      card("Mountain", "mainDeck", { quantity: 57 }),
    ];
    expect(check(deck, MODERN).problems).toEqual([
      { category: "quantities", cardId: deck[0]!.id, text: "5 cópias: o limite é 4" },
    ]);
  });

  it("says how many cards a Commander deck lacks or has too many, commander included", () => {
    expect(check(commanderDeck().slice(0, 88), COMMANDER).problems).toEqual([
      { category: "quantities", text: "O deck tem 88 de 100 cartas, comandante incluído: faltam 12 cartas" },
    ]);
    expect(check([...commanderDeck(), card("Extra", "mainDeck")], COMMANDER).problems).toEqual([
      { category: "quantities", text: "O deck tem 101 de 100 cartas, comandante incluído: 1 carta a mais" },
    ]);
  });

  it("holds a constructed deck to 60 cards in Main Deck and 15 in Sideboard", () => {
    const deck = [card("Mountain", "mainDeck", { quantity: 40 }), card("Island", "sideboard", { quantity: 16 })];
    expect(check(deck, MODERN).problems).toEqual([
      { category: "quantities", text: "Main Deck tem 40 cartas: o mínimo é 60" },
      { category: "quantities", text: "Sideboard tem 16 cartas: o máximo é 15" },
    ]);
  });

  it("says by how much the deck goes over a budget format's limit", () => {
    const deck = commanderDeck();
    deck[1] = card("Expensive", "mainDeck", { pageLowestPrice: 450 });
    const result = check(deck, COMMANDER_500);
    expect(result.problems).toEqual([
      { category: "budget", text: "Valor de R$548,00, R$48,00 acima do limite de R$500,00" },
    ]);
  });

  it("asks for a commander, and flags a card that can't be one", () => {
    const deck = commanderDeck().slice(1);
    deck.push(card("Sol Ring", "comandanteParceiro", {}, { typeLine: "Artifact", canBeCommander: false }));
    const result = check(deck, COMMANDER);
    expect(result.problems.filter((p) => p.category === "zones")).toEqual([
      { category: "zones", text: "Sem comandante: coloque um na zona Comandante" },
      { category: "zones", cardId: deck[99]!.id, text: "não pode ser comandante" },
    ]);
  });

  it("accepts a planeswalker that says it can be a commander, and a Background beside one", () => {
    const deck = commanderDeck();
    deck[0] = commander("Teferi", { typeLine: "Legendary Planeswalker — Teferi", canBeCommander: true });
    deck[1] = card("Raised by Giants", "comandanteParceiro", {}, { typeLine: "Legendary Enchantment — Background", canBeCommander: false });
    expect(check(deck, COMMANDER).problems.filter((p) => p.category === "zones")).toEqual([]);
  });

  it("without the newer commander data, reads the type line and says nothing when unsure", () => {
    const deck = commanderDeck();
    deck[0] = commander("Old Elf", { canBeCommander: undefined });
    deck[1] = card("Legendary Thing", "comandanteParceiro", {}, { typeLine: "Legendary Artifact" });
    deck[2] = card("Plain Elf", "comandanteParceiro", {}, { typeLine: "Creature — Elf" });
    expect(check(deck, COMMANDER).problems.filter((p) => p.category === "zones")).toEqual([
      { category: "zones", cardId: deck[2]!.id, text: "não pode ser comandante" },
    ]);
  });

  it("flags Main Deck cards outside the commanders' combined color identity", () => {
    const deck = commanderDeck();
    deck[1] = card("Counterspell", "mainDeck", {}, { colorIdentity: ["U"] });
    deck[2] = card("Sol Ring", "mainDeck", {}, { colorIdentity: [] });
    const result = check(deck, COMMANDER);
    expect(result.problems).toEqual([
      { category: "zones", cardId: deck[1]!.id, text: "fora da identidade de cor do comandante (G)" },
    ]);
    deck.push(card("Partner", "comandanteParceiro", {}, { typeLine: "Legendary Creature — Merfolk", canBeCommander: true, colorIdentity: ["U"] }));
    deck.splice(3, 1);
    expect(check(deck, COMMANDER).problems).toEqual([]);
  });

  it("is unverified, not valid, when the format has no legality data or cards weren't checked", () => {
    expect(check([card("Mountain", "mainDeck")], LIVRE)).toEqual({
      state: "unverified",
      problems: [],
      notices: ["A legalidade das cartas não é verificada em Livre (Sem formato definido): não há dados deste formato."],
    });
    const deck = commanderDeck();
    deck[1] = card("Unknown", "mainDeck", { enrichment: undefined, enrichmentStatus: "unavailable" });
    const result = check(deck, COMMANDER);
    expect(result.state).toBe("unverified");
    expect(result.notices).toEqual(["Algumas cartas não puderam ser verificadas: o Scryfall não respondeu por elas."]);
  });

  it("notes cards without a price in a budget format", () => {
    const deck = commanderDeck();
    deck[1] = card("No Price", "mainDeck", { pageLowestPrice: undefined });
    expect(check(deck, COMMANDER_500).notices).toEqual(["1 carta sem preço: o valor do deck pode estar abaixo do real."]);
  });
});
