import { isBasicLand, isCommanderZone, type DeckCard } from "../deck/types";
import type { FormatRules } from "../format/formats";
import type { DeckValidation } from "../format/deck-validation";
import type { IllegalReason } from "../legality/check-legality";

/**
 * The kinds of problem the deck's validation panel groups, in its order:
 * illegal cards, wrong quantities (copies, deck size), the budget, and cards
 * in the wrong zone (not a commander, outside the commander's colors).
 */
export type ProblemCategory = "cards" | "quantities" | "budget" | "zones";

export const PROBLEM_CATEGORIES: readonly ProblemCategory[] = ["cards", "quantities", "budget", "zones"];

export interface DeckProblem {
  category: ProblemCategory;
  /** The card the problem is about, shown by name and found in the deck on a click. */
  cardId?: string;
  /** What is wrong, after the card's name when there is one. */
  text: string;
}

export interface DeckCheck {
  /**
   * valid: nothing wrong, and the cards' legality was checked.
   * invalid: at least one problem.
   * unverified: nothing wrong found, but the legality could not be checked
   * (a format without data, or cards Scryfall didn't answer for).
   */
  state: "valid" | "invalid" | "unverified";
  problems: DeckProblem[];
  /** What the check could not cover, or may get wrong; not problems. */
  notices: string[];
}

/** Constructed formats (Standard, Modern…): at least 60 cards in Main Deck, at most 15 in Sideboard. */
const CONSTRUCTED_MAIN_MIN = 60;
const CONSTRUCTED_SIDEBOARD_MAX = 15;
const CONSTRUCTED_COPIES = 4;

/** LigaMagic's ids for Oathbreaker and the Brawl formats, whose commanders differ. */
const OATHBREAKER = new Set(["29"]);
const BRAWL = new Set(["6", "25", "36"]);

/** Cards whose text lifts the copy limit, for enrichments cached before `deckCopies` existed. */
const ANY_NUMBER: ReadonlyMap<string, number | "any"> = new Map<string, number | "any">([
  ["Relentless Rats", "any"],
  ["Shadowborn Apostle", "any"],
  ["Rat Colony", "any"],
  ["Persistent Petitioners", "any"],
  ["Dragon's Approach", "any"],
  ["Slime Against Humanity", "any"],
  ["Hare Apparent", "any"],
  ["Templar Knight", "any"],
  ["Tempest Hawk", "any"],
  ["Cid, Timeless Artificer", "any"],
  ["Seven Dwarves", 7],
  ["Nazgûl", 9],
]);

const COLOR_ORDER = ["W", "U", "B", "R", "G"];

function brl(amount: number): string {
  return `R$${amount.toFixed(2).replace(".", ",")}`;
}

function cards(count: number): string {
  return `${count} ${count === 1 ? "carta" : "cartas"}`;
}

function illegalText(reason: IllegalReason, format: FormatRules): string {
  switch (reason) {
    case "banned":
      return `banida em ${format.label}`;
    case "not-legal":
      return `não é legal em ${format.label}`;
    case "banned-as-commander":
      return "banida como comandante";
    case "banned-as-companion":
      return "banida como companheira";
  }
}

/** The copies a deck may hold of this card in this format. */
function copyLimit(card: DeckCard, format: FormatRules): number {
  const lifted = card.enrichment?.deckCopies ?? ANY_NUMBER.get(card.name.trim());
  if (lifted === "any") return Infinity;
  if (lifted !== undefined) return lifted;
  if (format.legality.kind === "scryfall" && card.enrichment?.legalities?.[format.legality.key] === "restricted") return 1;
  return format.singleton ? 1 : CONSTRUCTED_COPIES;
}

/** Whether the format limits copies at all: singleton formats, and constructed formats with legality data. */
function limitsCopies(format: FormatRules): boolean {
  return format.singleton || format.legality.kind === "scryfall";
}

/**
 * Whether the card may sit in this commander zone. Undefined when it can't
 * be told (an enrichment cached before `canBeCommander`, of a legendary card
 * that isn't a creature): then nothing is said.
 */
function fitsCommanderZone(card: DeckCard, format: FormatRules): boolean | undefined {
  const enrichment = card.enrichment;
  if (!enrichment) return undefined;
  const type = enrichment.typeLine;
  const id = format.ligamagicId ?? "";
  // Oathbreaker: a planeswalker, with its signature spell beside it.
  if (OATHBREAKER.has(id)) return card.zone === "comandante" ? /\bPlaneswalker\b/.test(type) : undefined;
  // A Background goes beside a commander that chooses one.
  if (card.zone === "comandanteParceiro" && /\bBackground\b/.test(type)) return true;
  if (BRAWL.has(id) && /\bLegendary\b/.test(type) && /\bPlaneswalker\b/.test(type)) return true;
  if (enrichment.canBeCommander !== undefined) return enrichment.canBeCommander;
  if (/\bLegendary\b/.test(type) && /\bCreature\b/.test(type)) return true;
  return /\bLegendary\b/.test(type) ? undefined : false;
}

function identityText(identity: ReadonlySet<string>): string {
  const colors = COLOR_ORDER.filter((c) => identity.has(c));
  return colors.length ? colors.join("") : "incolor";
}

/**
 * Everything wrong with the deck in its format, for the validation button
 * beside "Salvar": illegal cards (from the legality check), copies over the
 * format's limit and a deck of the wrong size, a total over the budget, and,
 * in a format with a commander, a missing commander, a card that can't be
 * one, and cards outside the commander's color identity.
 */
export function checkDeck(deck: DeckCard[], format: FormatRules, validation: DeckValidation): DeckCheck {
  const problems: DeckProblem[] = [];
  const notices: string[] = [];
  const { legality, budget, cardCount } = validation;
  const hasCommander = format.cardCountCap !== undefined;

  // --- Illegal cards ---
  for (const card of deck) {
    if (!legality.illegalCardIds.has(card.id)) continue;
    const reason = legality.reasons?.get(card.id) ?? "not-legal";
    problems.push({ category: "cards", cardId: card.id, text: illegalText(reason, format) });
  }

  // --- Copies: the same card counted across the deck's own zones ---
  if (limitsCopies(format)) {
    const counted = hasCommander
      ? (card: DeckCard) => card.zone !== "sideboard" && card.zone !== "maybeboard"
      : (card: DeckCard) => card.zone === "mainDeck" || card.zone === "sideboard";
    const byName = new Map<string, { first: DeckCard; copies: number }>();
    for (const card of deck) {
      if (!counted(card) || isBasicLand(card.name)) continue;
      const key = card.name.trim().toLowerCase();
      const entry = byName.get(key);
      if (entry) entry.copies += card.quantity;
      else byName.set(key, { first: card, copies: card.quantity });
    }
    for (const { first, copies } of byName.values()) {
      const limit = copyLimit(first, format);
      if (copies > limit) {
        problems.push({ category: "quantities", cardId: first.id, text: `${copies} cópias: o limite é ${limit}` });
      }
    }
  }

  // --- Deck size ---
  if (cardCount) {
    const commanders = deck.filter((c) => c.zone === "comandante").length;
    const total = cardCount.total + commanders;
    const needed = cardCount.cap + 1;
    if (total !== needed) {
      const gap = Math.abs(needed - total);
      const tail = total < needed ? `faltam ${cards(gap)}` : `${cards(gap)} a mais`;
      problems.push({ category: "quantities", text: `O deck tem ${total} de ${needed} cartas, comandante incluído: ${tail}` });
    }
  } else if (format.legality.kind === "scryfall" && !format.singleton) {
    const sum = (zone: DeckCard["zone"]) => deck.filter((c) => c.zone === zone).reduce((n, c) => n + c.quantity, 0);
    const main = sum("mainDeck");
    const side = sum("sideboard");
    if (main < CONSTRUCTED_MAIN_MIN) {
      problems.push({ category: "quantities", text: `Main Deck tem ${cards(main)}: o mínimo é ${CONSTRUCTED_MAIN_MIN}` });
    }
    if (side > CONSTRUCTED_SIDEBOARD_MAX) {
      problems.push({ category: "quantities", text: `Sideboard tem ${cards(side)}: o máximo é ${CONSTRUCTED_SIDEBOARD_MAX}` });
    }
  }

  // --- Budget ---
  if (budget?.isOverCap) {
    problems.push({
      category: "budget",
      text: `Valor de ${brl(budget.total)}, ${brl(budget.overAmount)} acima do limite de ${brl(budget.cap)}`,
    });
  }

  // --- Zones: the commander, and the colors it allows ---
  if (hasCommander) {
    const commanderCards = deck.filter((c) => isCommanderZone(c.zone));
    if (!commanderCards.some((c) => c.zone === "comandante")) {
      problems.push({ category: "zones", text: "Sem comandante: coloque um na zona Comandante" });
    }
    for (const card of commanderCards) {
      if (fitsCommanderZone(card, format) === false) {
        problems.push({ category: "zones", cardId: card.id, text: "não pode ser comandante" });
      }
    }
    // The commanders' combined color identity, once each is known.
    if (commanderCards.length > 0 && commanderCards.every((c) => c.enrichment)) {
      const identity = new Set(commanderCards.flatMap((c) => c.enrichment!.colorIdentity));
      for (const card of deck) {
        if (card.zone !== "mainDeck" || !card.enrichment) continue;
        if (card.enrichment.colorIdentity.some((color) => !identity.has(color))) {
          problems.push({
            category: "zones",
            cardId: card.id,
            text: `fora da identidade de cor do comandante (${identityText(identity)})`,
          });
        }
      }
    }
  }

  // --- What the check could not cover ---
  if (legality.status === "unchecked") {
    notices.push(`A legalidade das cartas não é verificada em ${format.label}: não há dados deste formato.`);
  } else if (legality.status === "unknown") {
    notices.push("Algumas cartas não puderam ser verificadas: o Scryfall não respondeu por elas.");
  }
  const missingPrices = budget?.cardsMissingPrice.length ?? 0;
  if (missingPrices > 0) {
    notices.push(`${cards(missingPrices)} sem preço: o valor do deck pode estar abaixo do real.`);
  }

  const state = problems.length > 0 ? "invalid" : legality.status === "ok" ? "valid" : "unverified";
  return { state, problems, notices };
}
