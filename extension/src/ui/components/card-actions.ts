import { ZONES, isCommanderZone, type DeckCard, type Zone } from "../../lib/deck/types";
import { displayName, type NameLanguage } from "../../lib/deck/display-name";
import { ZONE_LABELS } from "./ZoneSection";
import { MAX_QUANTITY, MIN_QUANTITY } from "./QuantityField";

/** The card's own page on LigaMagic, as the deck page links it. */
export function ligaMagicCardUrl(card: Pick<DeckCard, "name">): string {
  return `https://www.ligamagic.com.br/?view=cards/card&card=${encodeURIComponent(card.name).replace(/%20/g, "+")}`;
}

/** Scryfall's exact-name search, which lands on the card's page. */
export function scryfallCardUrl(card: Pick<DeckCard, "name">): string {
  return `https://scryfall.com/search?q=${encodeURIComponent(`!"${card.name}"`)}`;
}

export function defaultCopyText(text: string) {
  void navigator.clipboard?.writeText(text);
}

/**
 * Opens a page in a new tab. In the Android app a new window from a
 * LigaMagic page opens on a screen of its own over the deck (LigaMagic's
 * pages) or in the phone's browser (anything else), so the deck and its
 * unsaved edits stay as they are.
 */
export function defaultOpenPage(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

export interface CardActionHandlers {
  nameLanguage?: NameLanguage;
  onMove: (cardId: string, toZone: Zone) => void;
  onRemove: (cardId: string) => void;
  /** Omitted: no quantity actions. */
  onQuantityChange?: (cardId: string, quantity: number) => void;
  /** Copies text to the clipboard; defaults to the browser's clipboard. */
  copyText?: (text: string) => void;
  /** Opens a page in a new tab; defaults to window.open. */
  openPage?: (url: string) => void;
}

export interface CardAction {
  label: string;
  run: () => void;
  disabled?: boolean;
  danger?: boolean;
}

/** A card's actions, in groups (a menu draws a separator between them). */
export interface CardActions {
  /** Aumentar/Diminuir quantidade: empty for the commander slots, which hold one card. */
  quantity: CardAction[];
  /** "Mover para <zona>", for every other zone. */
  move: CardAction[];
  /** Copy the name, open the card on LigaMagic or Scryfall. */
  links: CardAction[];
  /** Excluir. */
  remove: CardAction[];
}

/**
 * What can be done to a card, for its right-click menu (CardContextMenu)
 * and, on small screens, the card's sheet (CardSheet).
 */
export function cardActions(card: DeckCard, handlers: CardActionHandlers): CardActions {
  const {
    nameLanguage = "en",
    onMove,
    onRemove,
    onQuantityChange,
    copyText = defaultCopyText,
    openPage = defaultOpenPage,
  } = handlers;
  const name = displayName(card, nameLanguage);
  const quantity: CardAction[] =
    onQuantityChange !== undefined && !isCommanderZone(card.zone)
      ? [
          {
            label: "Aumentar quantidade",
            run: () => onQuantityChange(card.id, card.quantity + 1),
            disabled: card.quantity >= MAX_QUANTITY,
          },
          {
            label: "Diminuir quantidade",
            run: () => onQuantityChange(card.id, card.quantity - 1),
            disabled: card.quantity <= MIN_QUANTITY,
          },
        ]
      : [];
  return {
    quantity,
    move: ZONES.filter((zone) => zone !== card.zone).map((zone) => ({
      label: `Mover para ${ZONE_LABELS[zone]}`,
      run: () => onMove(card.id, zone),
    })),
    links: [
      { label: "Copiar nome", run: () => copyText(name) },
      { label: "Ver na LigaMagic", run: () => openPage(ligaMagicCardUrl(card)) },
      { label: "Ver no Scryfall", run: () => openPage(scryfallCardUrl(card)) },
    ],
    remove: [{ label: "Excluir", run: () => onRemove(card.id), danger: true }],
  };
}
