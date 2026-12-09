import { useState } from "react";
import type { DeckCard, Zone } from "../../lib/deck/types";
import type { NameLanguage } from "../../lib/deck/display-name";
import { groupCardsByZone, type GroupingAxis, type SortAxis } from "../../lib/organizer/group-sort";
import { ZoneSection, type ViewMode } from "./ZoneSection";
import { CardPreview } from "./CardPreview";
import { DeckCharts } from "./charts/DeckCharts";
import type { CardContextMenuHandler } from "./CardContextMenu";

export interface DeckColumnsProps {
  cards: DeckCard[];
  zoneError?: { zone: Zone; message: string };
  illegalCardIds?: ReadonlySet<string>;
  isDeckOverBudget?: boolean;
  viewMode: ViewMode;
  groupingAxis: GroupingAxis;
  sortAxis: SortAxis;
  sortNameLanguage: NameLanguage;
  nameLanguage: NameLanguage;
  /**
   * The universal name filter (deck-organizer): narrows what every zone
   * shows, by English or Portuguese name. Budget, count, legality and the
   * charts always use the whole deck.
   */
  filterText?: string;
  collapsedZones: ReadonlySet<Zone>;
  onToggleCollapse: (zone: Zone) => void;
  /** A commander format: the Comandante group shows even while empty, as its drop target. */
  hasCommander?: boolean;
  onQuantityChange?: (cardId: string, quantity: number) => void;
  onRemoveCard?: (cardId: string) => void;
  onPriceChange?: (cardId: string, price: number | undefined) => void;
  onCardContextMenu?: CardContextMenuHandler;
  /** A tap on a card itself (small screens: opens its sheet). */
  onCardTap?: (card: DeckCard) => void;
}

/** Whether a card's English or Portuguese name contains the filter text. */
export function matchesNameFilter(card: DeckCard, filterText: string): boolean {
  const needle = filterText.trim().toLowerCase();
  if (!needle) return true;
  return card.name.toLowerCase().includes(needle) || (card.pageNamePt?.toLowerCase().includes(needle) ?? false);
}

/**
 * The deckbuilder's main row, after Moxfield's deck view:
 *
 * - a side column with the card under the pointer (at Moxfield's preview
 *   size) and the Curva/Cor/Tipo charts beneath it, in one card;
 * - the deck list: the Main Deck card, whose first groups are Comandante
 *   and Comandante Parceiro (when they hold a card), then Sideboard, then Maybeboard.
 *
 * Comandante and Comandante Parceiro are only shown inside Main Deck: each stays
 * its own zone (its own drop target, its own data), as LigaMagic keeps them
 * as separate fields.
 */
export function DeckColumns({
  cards,
  zoneError,
  illegalCardIds,
  isDeckOverBudget,
  viewMode,
  groupingAxis,
  sortAxis,
  sortNameLanguage,
  nameLanguage,
  filterText = "",
  collapsedZones,
  onToggleCollapse,
  hasCommander = false,
  onQuantityChange,
  onRemoveCard,
  onPriceChange,
  onCardContextMenu,
  onCardTap,
}: DeckColumnsProps) {
  const [hoveredId, setHoveredId] = useState<string | undefined>();
  const byZone = groupCardsByZone(cards);
  const shown = groupCardsByZone(cards.filter((c) => matchesNameFilter(c, filterText)));
  // The latest copy of the hovered card (prices and enrichment update in
  // place); the commander until a card is hovered, or after it leaves the deck.
  const previewCard =
    cards.find((c) => c.id === hoveredId) ?? byZone.comandante[0] ?? byZone.comandanteParceiro[0] ?? byZone.mainDeck[0];

  const errorFor = (id: Zone) => (zoneError?.zone === id ? zoneError.message : undefined);

  function zone(id: Zone, extra: Partial<React.ComponentProps<typeof ZoneSection>>) {
    return (
      <ZoneSection
        zone={id}
        cards={shown[id]}
        error={errorFor(id)}
        illegalCardIds={illegalCardIds}
        isDeckOverBudget={isDeckOverBudget}
        viewMode={viewMode}
        groupingAxis={groupingAxis}
        sortAxis={sortAxis}
        sortNameLanguage={sortNameLanguage}
        nameLanguage={nameLanguage}
        onQuantityChange={onQuantityChange}
        onRemoveCard={onRemoveCard}
        onPriceChange={onPriceChange}
        onCardContextMenu={onCardContextMenu}
        onCardTap={onCardTap}
        onCardHover={(card) => setHoveredId(card.id)}
        collapsed={collapsedZones.has(id)}
        onToggleCollapse={() => onToggleCollapse(id)}
        {...extra}
      />
    );
  }

  return (
    <div className="lmde-tab__main-row">
      <aside className="lmde-tab__side">
        <CardPreview card={previewCard} nameLanguage={nameLanguage} />
        <DeckCharts cards={cards} />
      </aside>
      <div className="lmde-tab__deck-list">
        {zone("mainDeck", {
          leadGroups: [
            { zone: "comandante", cards: shown.comandante, error: errorFor("comandante"), showWhenEmpty: hasCommander && !filterText.trim() },
            { zone: "comandanteParceiro", cards: shown.comandanteParceiro, error: errorFor("comandanteParceiro") },
          ],
        })}
        {zone("sideboard", {})}
        {zone("maybeboard", {})}
      </div>
    </div>
  );
}
