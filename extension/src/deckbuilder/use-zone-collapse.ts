import { useState } from "react";
import type { Zone } from "../lib/deck/types";

/** The zone a card is shown in: Comandante and Comandante Parceiro sit inside Main Deck. */
export function shownZone(zone: Zone): Zone {
  return zone === "comandante" || zone === "comandanteParceiro" ? "mainDeck" : zone;
}

/** Collapsed when the page opens: everything but Main Deck. */
export const INITIALLY_COLLAPSED: readonly Zone[] = ["sideboard", "maybeboard"];

/**
 * Per-zone collapse/expand (zone-collapse-toggle), session-only. Main Deck
 * starts open and Sideboard and Maybeboard closed; after that only the
 * user's toggles, drops and added cards change it.
 */
export function useZoneCollapse() {
  const [collapsedZones, setCollapsedZones] = useState<ReadonlySet<Zone>>(() => new Set(INITIALLY_COLLAPSED));

  function toggleZoneCollapsed(zone: Zone) {
    setCollapsedZones((prev) => {
      const next = new Set(prev);
      if (next.has(zone)) next.delete(zone);
      else next.add(zone);
      return next;
    });
  }

  /** Opens the zone a card of `zone` is shown in, so a card moved there is visible. */
  function expandZoneOf(zone: Zone) {
    const shown = shownZone(zone);
    setCollapsedZones((prev) => {
      if (!prev.has(shown)) return prev;
      const next = new Set(prev);
      next.delete(shown);
      return next;
    });
  }

  return { collapsedZones, toggleZoneCollapsed, expandZoneOf };
}
