import { useEffect, useRef, useState, type RefObject } from "react";
import type { DeckCard, Zone } from "../lib/deck/types";
import { isDeckFilterActive, matchesDeckFilter, EMPTY_DECK_FILTER, type DeckFilter } from "../lib/organizer/deck-filter";

/** How long (ms) a shown card stays highlighted. */
export const REVEAL_HIGHLIGHT_MS = 1600;

export interface RevealCardOptions {
  /** The element holding the deck's cards. */
  rootRef: RefObject<HTMLElement | null>;
  cards: DeckCard[];
  filter: DeckFilter;
  setFilter: (filter: DeckFilter) => void;
  /** Opens the zone a card of `zone` is shown in. */
  expandZoneOf: (zone: Zone) => void;
}

/**
 * Shows a card in the deck, from the validation details: opens its zone,
 * clears a filter that hides it, then scrolls it into view, highlights it
 * for a moment and gives it focus.
 */
export function useRevealCard({ rootRef, cards, filter, setFilter, expandZoneOf }: RevealCardOptions): (cardId: string) => void {
  const [pending, setPending] = useState<{ cardId: string } | undefined>();
  const timers = useRef(new Map<Element, ReturnType<typeof setTimeout>>());

  useEffect(() => {
    if (!pending) return;
    setPending(undefined);
    const element = [...(rootRef.current?.querySelectorAll<HTMLElement>("[data-card-id]") ?? [])].find(
      (el) => el.dataset.cardId === pending.cardId,
    );
    if (!element) return;
    element.scrollIntoView?.({ block: "center", behavior: "smooth" });
    element.focus({ preventScroll: true });
    element.classList.remove("lmde-reveal");
    // Restarts the highlight when the same card is shown twice in a row.
    void element.offsetWidth;
    element.classList.add("lmde-reveal");
    clearTimeout(timers.current.get(element));
    timers.current.set(
      element,
      setTimeout(() => {
        element.classList.remove("lmde-reveal");
        timers.current.delete(element);
      }, REVEAL_HIGHLIGHT_MS),
    );
  }, [pending, rootRef]);

  useEffect(() => {
    const running = timers.current;
    return () => running.forEach((timer) => clearTimeout(timer));
  }, []);

  return (cardId: string) => {
    const card = cards.find((c) => c.id === cardId);
    if (!card) return;
    expandZoneOf(card.zone);
    if (isDeckFilterActive(filter) && !matchesDeckFilter(card, filter)) setFilter(EMPTY_DECK_FILTER);
    // Found once the zone has opened and the filter has let it through.
    setPending({ cardId });
  };
}
