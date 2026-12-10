import { useCallback, useRef, useState } from "react";
import { DndContext, DragOverlay, type DragEndEvent, type DragStartEvent } from "@dnd-kit/core";
import { innermostUnderPointer } from "../lib/organizer/collision";
import { RemeasureOnScroll } from "../ui/components/RemeasureOnScroll";
import { useDeckSensors } from "../ui/dnd-sensors";
import type { DeckCard, Zone } from "../lib/deck/types";
import type { NameLanguage } from "../lib/deck/display-name";
import type { GroupingAxis, SortAxis } from "../lib/organizer/group-sort";
import { isInsertAfter, resolveDragOutcome } from "../lib/organizer/resolve-drop";
import { validateDeck } from "../lib/format/deck-validation";
import { isHorizontalView, tileVariantFor, type ViewMode } from "../ui/components/ZoneSection";
import { DeckColumns } from "../ui/components/DeckColumns";
import { DeckToolbar } from "../ui/components/DeckToolbar";
import { DeckValidationButton } from "../ui/components/DeckValidationButton";
import { checkDeck } from "../lib/validation/check-deck";
import { useRevealCard } from "../deckbuilder/use-reveal-card";
import { DeckTotals } from "../ui/components/DeckTotals";
import { SaveButton } from "../ui/components/SaveButton";
import { EMPTY_DECK_FILTER, type DeckFilter } from "../lib/organizer/deck-filter";
import { CardRow } from "../ui/components/CardRow";
import { CardVisualTile } from "../ui/components/CardVisualTile";
import { CardContextMenu } from "../ui/components/CardContextMenu";
import { CardSearch } from "../ui/components/CardSearch";
import { useDemoDeck } from "./use-demo-deck";
import { lookupDemoCards, searchDemoCards } from "./demo-search";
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
    addCard,
    saving,
    saveNotice,
    save,
  } = useDemoDeck();
  // LigaMagic sets the names' language from its deck menu; the demo shows English.
  const nameLanguage: NameLanguage = "en";
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [groupingAxis, setGroupingAxis] = useState<GroupingAxis>("type");
  const [sortAxis, setSortAxis] = useState<SortAxis>("cmc");
  const [filter, setFilter] = useState<DeckFilter>(EMPTY_DECK_FILTER);
  const [draggedCard, setDraggedCard] = useState<DeckCard | undefined>();
  const { collapsedZones, toggleZoneCollapsed, expandZoneOf } = useZoneCollapse();
  const [contextMenu, setContextMenu] = useState<{ card: DeckCard; x: number; y: number } | undefined>();
  const closeContextMenu = useCallback(() => setContextMenu(undefined), []);
  // Drag sensors for mouse, touch and keyboard (a finger lifts a card on a
  // long press, so a swipe scrolls the deck).
  const sensors = useDeckSensors();
  // A long press on a phone both lifts the card and, a moment later, fires
  // the browser's contextmenu: mid-drag, the card's menu stays shut.
  const draggingRef = useRef(false);
  const openContextMenu = useCallback((card: DeckCard, x: number, y: number) => {
    if (!draggingRef.current) setContextMenu({ card, x, y });
  }, []);

  const validation = validateDeck(cards, format);
  const deckCheck = checkDeck(cards, format, validation);
  // The validation details name cards: a click shows the card in the deck.
  const tabRef = useRef<HTMLDivElement>(null);
  const revealCard = useRevealCard({ rootRef: tabRef, cards, filter, setFilter, expandZoneOf });
  const { budget, legality } = validation;
  const hasCustomOrder = cards.some((c) => c.customOrder !== undefined);

  function handleDragStart(event: DragStartEvent) {
    draggingRef.current = true;
    setDraggedCard(event.active.data.current?.card as DeckCard | undefined);
  }

  function moveCardToZone(cardId: string, toZone: Zone) {
    moveCard(cardId, toZone);
    expandZoneOf(toZone);
  }

  function handleDragEnd(event: DragEndEvent) {
    draggingRef.current = false;
    setDraggedCard(undefined);
    const outcome = resolveDragOutcome(
      event,
      cards,
      groupingAxis,
      sortAxis,
      nameLanguage,
      isInsertAfter(event.active.rect?.current?.translated, event.over?.rect, isHorizontalView(viewMode)),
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
    <div className="lmde-tab" ref={tabRef}>
      {/* The demo has no LigaMagic page around it: the orange header stands
          in for LigaMagic's own site header. */}
      <header className="lmde-tab__header">
        <h1 className="lmde-tab__wordmark">Deckbuilder Enhancer</h1>
        <span className="lmde-demo__badge">Live Demo</span>
      </header>

      {/* The same deck bar as the extension's; "Salvar" is simulated, as the
          demo has no LigaMagic to save to. */}
      <div className="lmde-deckbar">
        <div className="lmde-deckbar__title">
          <span className="lmde-deckbar__name">Deck de demonstração</span>
          {/* The extension follows the format the deck is saved with on
              LigaMagic; the demo deck is a Commander 500 deck. */}
          <span className="lmde-deckbar__format">{format.label}</span>
        </div>
        <div className="lmde-deckbar__checks">
          <DeckTotals budget={validation.budget} value={validation.value} />
          <DeckValidationButton
                check={deckCheck}
                legality={legality}
                format={format}
                cards={cards}
                nameLanguage={nameLanguage}
                onShowCard={revealCard}
              />
        </div>
        <SaveButton
          saving={saving}
          savedMessage={saveNotice}
          title="Simula salvar este deck (a demonstração não grava nada)"
          onSave={save}
        />
      </div>

      <div className="lmde-tab__body">
          <DeckToolbar
            filter={filter}
            onFilterChange={setFilter}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            groupingAxis={groupingAxis}
            onGroupingAxisChange={setGroupingAxis}
            sortAxis={sortAxis}
            onSortAxisChange={(next) => {
              if (hasCustomOrder) clearCustomOrder();
              setSortAxis(next);
            }}
            customOrder={hasCustomOrder}
            search={
              // Simulated: the demo has no LigaMagic, so it searches a short list of cards.
              <CardSearch
                onAdd={(result, zone) => {
                  const kind = addCard(result, zone);
                  if (kind === "added") expandZoneOf(zone);
                  return kind;
                }}
                search={searchDemoCards}
                deckCards={cards}
                lookupCards={lookupDemoCards}
              />
            }
          />
        <DndContext
          sensors={sensors}
          collisionDetection={innermostUnderPointer}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragCancel={() => {
                draggingRef.current = false;
                setDraggedCard(undefined);
              }}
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
            filter={filter}
            onFilterChange={setFilter}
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
              (viewMode !== "list" ? (
                <CardVisualTile
                  card={draggedCard}
                  nameLanguage={nameLanguage}
                  variant={tileVariantFor(viewMode)}
                  dragOverlay
                  className="lmde-drag-overlay"
                />
              ) : (
                <CardRow card={draggedCard} nameLanguage={nameLanguage} dragOverlay className="lmde-drag-overlay" />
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


    </div>
  );
}
