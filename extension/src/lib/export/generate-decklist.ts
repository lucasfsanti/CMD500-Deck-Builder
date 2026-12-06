import type { DeckCard } from "../deck/types";

/** One `<quantity> <name>` line, as LigaMagic's importer and editor expect. */
export function formatLine(card: DeckCard): string {
  return `${card.quantity} ${card.name}`;
}
