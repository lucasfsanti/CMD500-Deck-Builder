import { useCallback, useState } from "react";
import { DndContext, DragOverlay, pointerWithin, type DragEndEvent, type DragStartEvent } from "@dnd-kit/core";
import { RemeasureOnScroll } from "../ui/components/RemeasureOnScroll";
import type { DeckCard, Zone } from "../lib/deck/types";
import type { NameLanguage } from "../lib/deck/display-name";
import type { GroupingAxis, SortAxis } from "../lib/organizer/group-sort";
import { isInsertAfter, resolveDragOutcome } from "../lib/organizer/resolve-drop";
import { validateDeck } from "../lib/format/deck-validation";
import type { ViewMode } from "../ui/components/ZoneSection";
import { DeckColumns } from "../ui/components/DeckColumns";
import { DeckToolbar } from "../ui/components/DeckToolbar";
import { DeckFooter } from "../ui/components/DeckFooter";
import { CardRow } from "../ui/components/CardRow";
import { CardVisualTile } from "../ui/components/CardVisualTile";
import { CardContextMenu } from "../ui/components/CardContextMenu";
import { useDemoDeck } from "./use-demo-deck";
import { useZoneCollapse } from "../deckbuilder/use-zone-collapse";

/**
 * Standalone, offline copy of DeckbuilderRoot (extension/src/deckbuilder/DeckbuilderRoot.tsx) for the
 * public GitHub Pages demo: same layout, same components, same
 * drag-and-drop/edit behavior, but reading from `useDemoDeck`'s static mock
 * decklist instead of a relayed LigaMagic capture + live Scryfall enrichment
 * — there is no real extension context here (no chrome.* APIs, no source
 * tab). Kept as its own file rather than adding a "demo mode" branch to
 * DeckbuilderRoot itself, so the real production component stays untouched.
 */

export function DemoRoot() {
  const {
    cards,
    format,
    zoneError,
    moveCard,
    setQuantity,
    setPrice,
    removeCard,
    reorderWithinGroup,
    clearCustomOrder,
  } = useDemoDeck();
  // LigaMagic sets the names' language from its deck menu; the demo shows English.
  const nameLanguage: NameLanguage = "en";
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [groupingAxis, setGroupingAxis] = useState<GroupingAxis>("type");
  const [sortAxis, setSortAxis] = useState<SortAxis>("cmc");
  const [filterText, setFilterText] = useState("");
  const [draggedCard, setDraggedCard] = useState<DeckCard | undefined>();
  const { collapsedZones, toggleZoneCollapsed, expandZoneOf } = useZoneCollapse();
  const [contextMenu, setContextMenu] = useState<{ card: DeckCard; x: number; y: number } | undefined>();
  const closeContextMenu = useCallback(() => setContextMenu(undefined), []);
  const openContextMenu = useCallback(
    (card: DeckCard, x: number, y: number) => setContextMenu({ card, x, y }),
    [],
  );

  const validation = validateDeck(cards, format);
  const { budget, legality } = validation;
  const hasCustomOrder = cards.some((c) => c.customOrder !== undefined);

  function handleDragStart(event: DragStartEvent) {
    setDraggedCard(event.active.data.current?.card as DeckCard | undefined);
  }

  function moveCardToZone(cardId: string, toZone: Zone) {
    moveCard(cardId, toZone);
    expandZoneOf(toZone);
  }

  function handleDragEnd(event: DragEndEvent) {
    setDraggedCard(undefined);
    const outcome = resolveDragOutcome(
      event,
      cards,
      groupingAxis,
      sortAxis,
      nameLanguage,
      isInsertAfter(event.active.rect?.current?.translated, event.over?.rect, viewMode === "visual"),
    );
    if (outcome.kind === "move") {
      moveCardToZone(outcome.cardId, outcome.toZone);
      // Onto a card of its own group in another zone: it lands where the gap
      // opened, as a reorder within the group would.
      if (outcome.place) reorderWithinGroup(outcome.place.groupingAxis, outcome.place.groupKey, outcome.place.orderedCardIds);
    } else if (outcome.kind === "reorder") {
      reorderWithinGroup(outcome.groupingAxis, outcome.groupKey, outcome.orderedCardIds);
    }
  }

  return (
    <div className="c500-tab">
      {/* The demo has no LigaMagic page around it: the orange header stands
          in for LigaMagic's own site header. */}
      <header className="c500-tab__header">
        <h1 className="c500-tab__wordmark">Deckbuilder Enhancer</h1>
        <span className="c500-demo__badge">Live Demo</span>
      </header>

      {/* The same deck bar as the extension's. */}
      <div className="c500-deckbar">
        <div className="c500-deckbar__title">
          <span className="c500-deckbar__name">Deck de demonstração</span>
          {/* The extension follows the format the deck is saved with on
              LigaMagic; the demo deck is a Commander 500 deck. */}
          <span className="c500-deckbar__format">{format.label}</span>
        </div>
      </div>

      <div className="c500-tab__body">
        <DeckToolbar
          filterText={filterText}
          onFilterTextChange={setFilterText}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          groupingAxis={groupingAxis}
          onGroupingAxisChange={setGroupingAxis}
          sortAxis={sortAxis}
          onSortAxisChange={(next) => {
            if (next !== sortAxis && hasCustomOrder) clearCustomOrder();
            setSortAxis(next);
          }}
          showResync={hasCustomOrder}
          onResync={() => {
            if (hasCustomOrder) clearCustomOrder();
          }}
        />
        <DndContext
          collisionDetection={pointerWithin}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragCancel={() => setDraggedCard(undefined)}
        >
          <DeckColumns
            cards={cards}
            zoneError={zoneError}
            illegalCardIds={legality.illegalCardIds}
            isDeckOverBudget={budget?.isOverCap ?? false}
            viewMode={viewMode}
            groupingAxis={groupingAxis}
            sortAxis={sortAxis}
            sortNameLanguage={nameLanguage}
            nameLanguage={nameLanguage}
            filterText={filterText}
            collapsedZones={collapsedZones}
            hasCommander={format.cardCountCap !== undefined}
            onToggleCollapse={toggleZoneCollapsed}
            onQuantityChange={setQuantity}
            onRemoveCard={removeCard}
            onPriceChange={setPrice}
            onCardContextMenu={openContextMenu}
          />
          <RemeasureOnScroll />
            <DragOverlay dropAnimation={null}>
            {draggedCard &&
              (viewMode === "visual" ? (
                <CardVisualTile card={draggedCard} nameLanguage={nameLanguage} dragOverlay className="c500-drag-overlay" />
              ) : (
                <CardRow card={draggedCard} nameLanguage={nameLanguage} dragOverlay className="c500-drag-overlay" />
              ))}
          </DragOverlay>
        </DndContext>
      </div>

      {contextMenu && (
        <CardContextMenu
          card={contextMenu.card}
          x={contextMenu.x}
          y={contextMenu.y}
          nameLanguage={nameLanguage}
          onMove={moveCardToZone}
          onRemove={removeCard}
          onQuantityChange={setQuantity}
          onClose={closeContextMenu}
        />
      )}

      <DeckFooter status={{ ...validation, format }} />

    </div>
  );
}
