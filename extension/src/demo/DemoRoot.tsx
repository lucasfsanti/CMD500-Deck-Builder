import { useCallback, useState } from "react";
import { DndContext, DragOverlay, pointerWithin, type DragEndEvent, type DragStartEvent } from "@dnd-kit/core";
import { RemeasureOnScroll } from "../ui/components/RemeasureOnScroll";
import type { DeckCard, Zone } from "../lib/deck/types";
import type { NameLanguage } from "../lib/deck/display-name";
import type { GroupingAxis, SortAxis } from "../lib/organizer/group-sort";
import { isInsertAfter, resolveDragOutcome } from "../lib/organizer/resolve-drop";
import { validateDeck } from "../lib/format/deck-validation";
import { MemoryStore } from "../lib/scryfall/cache";
import type { ViewMode } from "../ui/components/ZoneSection";
import { DeckColumns } from "../ui/components/DeckColumns";
import { DeckToolbar } from "../ui/components/DeckToolbar";
import { DeckFooter } from "../ui/components/DeckFooter";
import { CardRow } from "../ui/components/CardRow";
import { CardVisualTile } from "../ui/components/CardVisualTile";
import { CardContextMenu } from "../ui/components/CardContextMenu";
import { useDemoDeck } from "./use-demo-deck";
import { useNameLanguagePreference } from "../deckbuilder/use-name-language-preference";

/**
 * Standalone, offline copy of DeckbuilderRoot (extension/src/deckbuilder/DeckbuilderRoot.tsx) for the
 * public GitHub Pages demo: same layout, same components, same
 * drag-and-drop/edit behavior, but reading from `useDemoDeck`'s static mock
 * decklist instead of a relayed LigaMagic capture + live Scryfall enrichment
 * — there is no real extension context here (no chrome.* APIs, no source
 * tab). Kept as its own file rather than adding a "demo mode" branch to
 * DeckbuilderRoot itself, so the real production component stays untouched.
 */

// Demo-only stores: real preference persistence needs chrome.storage, which
// doesn't exist on a plain static page — an in-memory store keeps the
// language toggle interactive for the length of a visit without
// throwing.
const demoNameLanguageStore = new MemoryStore();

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
  const { language: nameLanguage, setLanguage: setNameLanguage } = useNameLanguagePreference(demoNameLanguageStore);
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [groupingAxis, setGroupingAxis] = useState<GroupingAxis>("type");
  const [sortAxis, setSortAxis] = useState<SortAxis>("cmc");
  const [sortNameLanguage, setSortNameLanguage] = useState<NameLanguage>(nameLanguage);
  const [filterText, setFilterText] = useState("");
  const [draggedCard, setDraggedCard] = useState<DeckCard | undefined>();
  const [collapsedZones, setCollapsedZones] = useState<ReadonlySet<Zone>>(new Set());
  const [contextMenu, setContextMenu] = useState<{ card: DeckCard; x: number; y: number } | undefined>();
  const closeContextMenu = useCallback(() => setContextMenu(undefined), []);
  const openContextMenu = useCallback(
    (card: DeckCard, x: number, y: number) => setContextMenu({ card, x, y }),
    [],
  );

  function toggleZoneCollapsed(zone: Zone) {
    setCollapsedZones((prev) => {
      const next = new Set(prev);
      if (next.has(zone)) next.delete(zone);
      else next.add(zone);
      return next;
    });
  }

  const validation = validateDeck(cards, format);
  const { budget, legality } = validation;
  const hasCustomOrder = cards.some((c) => c.customOrder !== undefined);

  function handleDragStart(event: DragStartEvent) {
    setDraggedCard(event.active.data.current?.card as DeckCard | undefined);
  }

  function moveCardToZone(cardId: string, toZone: Zone) {
    moveCard(cardId, toZone);
    // Comandante and Companheiro are shown inside Main Deck.
    const shownIn: Zone = toZone === "comandante" || toZone === "comandanteParceiro" ? "mainDeck" : toZone;
    setCollapsedZones((prev) => {
      if (!prev.has(shownIn)) return prev;
      const next = new Set(prev);
      next.delete(shownIn);
      return next;
    });
  }

  function handleDragEnd(event: DragEndEvent) {
    setDraggedCard(undefined);
    const outcome = resolveDragOutcome(
      event,
      cards,
      groupingAxis,
      sortAxis,
      sortNameLanguage,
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
            setSortNameLanguage(nameLanguage);
          }}
          showResync={(sortAxis === "name" && sortNameLanguage !== nameLanguage) || hasCustomOrder}
          onResync={() => {
            setSortNameLanguage(nameLanguage);
            if (hasCustomOrder) clearCustomOrder();
          }}
          nameLanguage={nameLanguage}
          onNameLanguageChange={setNameLanguage}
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
            sortNameLanguage={sortNameLanguage}
            nameLanguage={nameLanguage}
            filterText={filterText}
            collapsedZones={collapsedZones}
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
          onRemove={contextMenu.card.zone === "comandante" ? undefined : removeCard}
          onClose={closeContextMenu}
        />
      )}

      <DeckFooter status={{ ...validation, format }} />

    </div>
  );
}
