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
import { unknownFormat } from "../lib/format/formats";
import { FlaggedCardsContext, SingletonFormatContext } from "../ui/format-context";
import { SaveErrorPanel } from "../ui/components/SaveErrorPanel";
import { isHorizontalView, tileVariantFor, type ViewMode } from "../ui/components/ZoneSection";
import { DeckColumns } from "../ui/components/DeckColumns";
import { DeckToolbar } from "../ui/components/DeckToolbar";
import { LegalitySummary } from "../ui/components/LegalitySummary";
import { ShowOriginalButton } from "../ui/components/ShowOriginalButton";
import { DeckSkeleton } from "../ui/components/DeckSkeleton";
import { DeckTotals } from "../ui/components/DeckTotals";
import { EMPTY_DECK_FILTER, type DeckFilter } from "../lib/organizer/deck-filter";
import { DeckMenu } from "../ui/components/DeckMenu";
import type { DeckFormatInfo, DeckMenuEntry } from "../lib/ligamagic/deck-header";
import { CardSearch } from "../ui/components/CardSearch";
import { createRequestGate } from "../lib/ligamagic/request-gate";
import { createCardPriceLookup } from "../lib/ligamagic/card-price";
import { CardRow } from "../ui/components/CardRow";
import { CardVisualTile } from "../ui/components/CardVisualTile";
import { CardContextMenu } from "../ui/components/CardContextMenu";
import { CardSheet } from "../ui/components/CardSheet";
import { useCompactLayout } from "../ui/use-compact-layout";
import { useAvailableUpdate } from "../ui/use-available-update";
import { UpdateNotice } from "../ui/components/UpdateNotice";
import { extractDeckId } from "../lib/deck/deck-id";
import type { CaptureSource } from "../lib/capture/capture-emitter";
import { useDeck } from "./use-deck";
import { useZoneCollapse } from "./use-zone-collapse";
import { backgroundClient } from "../lib/messaging/client";

/** A deck page that shows no format: nothing is checked. */
const NO_FORMAT = unknownFormat("");

export interface DeckbuilderRootProps {
  /** The page's capture emitter (see content-script.ts). */
  captures: CaptureSource;
  /** The LigaMagic page's URL, for the per-deck format key. */
  pageUrl: string;
  /** "Ver página original": hides the deckbuilder and shows LigaMagic's page. */
  onShowOriginal: () => void;
  /**
   * Whether LigaMagic lets the current user edit this deck. Card search is offered only when it does.
   */
  canEdit?: boolean;
  /** The deck's name, as LigaMagic's deck header shows it. */
  deckName?: string;
  /**
   * The format the deck is saved with on LigaMagic (ligamagic-native-chrome).
   * Its rules decide what is checked (all-ligamagic-formats): legality from
   * the format's source, budget and card count only where the format has
   * them. A page with no format gets no checks.
   */
  deckFormat?: DeckFormatInfo;
  /** Reads LigaMagic's own deck menu, for the deck bar's "☰" button. */
  readDeckMenu?: () => DeckMenuEntry[];
}

export function DeckbuilderRoot({
  captures,
  pageUrl,
  onShowOriginal,
  canEdit = false,
  deckName,
  deckFormat,
  readDeckMenu,
}: DeckbuilderRootProps) {
  const deckId = extractDeckId(new URL(pageUrl));
  const format = deckFormat?.rules ?? NO_FORMAT;
  // One per page: search and price lookups share the blocked state.
  const [ligamagic] = useState(() => {
    const gate = createRequestGate();
    return { gate, priceLookup: createCardPriceLookup({ gate }) };
  });

  const {
    cards,
    nameLanguage,
    pageStatus,
    ready,
    zoneError,
    moveCard,
    setQuantity,
    setPrice,
    removeCard,
    reorderWithinGroup,
    clearCustomOrder,
    addCard,
    isDirty,
    saving,
    saveNotice,
    saveError,
    flaggedCardIds,
    dismissSaveError,
    startSave,
    openEditorSave,
  } = useDeck(captures, deckId, {
    priceLookup: ligamagic.priceLookup,
    singleton: format.singleton,
    canSave: canEdit,
  });
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [groupingAxis, setGroupingAxis] = useState<GroupingAxis>("type");
  const [sortAxis, setSortAxis] = useState<SortAxis>("cmc");
  // The deck filter (deck-organizer): session-only, every zone.
  const [filter, setFilter] = useState<DeckFilter>(EMPTY_DECK_FILTER);
  const [draggedCard, setDraggedCard] = useState<DeckCard | undefined>();
  // Per-zone collapse/expand (zone-collapse-toggle): session-only; Main Deck
  // starts open, Sideboard and Maybeboard closed. Lifted here so a drop or
  // an added card can open the zone it lands in.
  const { collapsedZones, toggleZoneCollapsed, expandZoneOf } = useZoneCollapse();
  // The card whose right-click menu is open, and where it opened.
  const [contextMenu, setContextMenu] = useState<{ card: DeckCard; x: number; y: number } | undefined>();
  const closeContextMenu = useCallback(() => setContextMenu(undefined), []);
  // Drag sensors for mouse, touch and keyboard (a finger lifts a card on a
  // long press, so a swipe scrolls the deck).
  const sensors = useDeckSensors();
  // A long press on a phone both lifts the card and, a moment later, fires
  // the browser's contextmenu: mid-drag, the card's menu stays shut.
  const draggingRef = useRef(false);
  // Small screens (one column, no side preview): a tap on a card, its "⋮"
  // or a right-click opens the card's sheet, with its image and actions,
  // instead of the menu.
  const compact = useCompactLayout();
  const { update, dismiss: dismissUpdate } = useAvailableUpdate();
  const [sheetCardId, setSheetCardId] = useState<string | undefined>();
  const closeSheet = useCallback(() => setSheetCardId(undefined), []);
  const openContextMenu = useCallback(
    (card: DeckCard, x: number, y: number) => {
      if (draggingRef.current) return;
      if (compact) setSheetCardId(card.id);
      else setContextMenu({ card, x, y });
    },
    [compact],
  );
  const openSheet = useCallback((card: DeckCard) => {
    if (draggingRef.current) return;
    setSheetCardId(card.id);
  }, []);

  // The sheet follows its card as it changes (quantity, zone) and closes if
  // the card leaves the deck.
  const sheetCard = sheetCardId === undefined ? undefined : cards.find((c) => c.id === sheetCardId);

  const validation = validateDeck(cards, format);
  const { budget, legality } = validation;
  const hasCustomOrder = cards.some((c) => c.customOrder !== undefined);

  /**
   * Moves a card and expands the zone it lands in so the result is visible
   * (Comandante and Comandante Parceiro are shown inside Main Deck).
   */
  function moveCardToZone(cardId: string, toZone: Zone) {
    moveCard(cardId, toZone);
    expandZoneOf(toZone);
  }

  /** Adds a searched card and opens the zone it went into. */
  function addCardToZone(...args: Parameters<typeof addCard>) {
    const outcome = addCard(...args);
    if (outcome === "added") expandZoneOf(args[1]);
    return outcome;
  }

  function handleDragStart(event: DragStartEvent) {
    draggingRef.current = true;
    setDraggedCard(event.active.data.current?.card as DeckCard | undefined);
  }

  // dnd-kit swallows the click that follows a drop, so a drag never opens a card's sheet.
  function endDrag() {
    draggingRef.current = false;
    setDraggedCard(undefined);
  }

  function handleDragEnd(event: DragEndEvent) {
    endDrag();
    const outcome = resolveDragOutcome(
      event,
      cards,
      groupingAxis,
      sortAxis,
      nameLanguage,
      isInsertAfter(event.active.rect?.current?.translated, event.over?.rect, isHorizontalView(viewMode)),
    );
    if (outcome.kind === "move") {
      // A drop into a collapsed zone still moves the card there and
      // expands it (zone-collapse-toggle).
      moveCardToZone(outcome.cardId, outcome.toZone);
      // Onto a card of its own group in another zone: it lands where the gap
      // opened, as a reorder within the group would.
      if (outcome.place) reorderWithinGroup(outcome.place.groupingAxis, outcome.place.groupKey, outcome.place.orderedCardIds);
    } else if (outcome.kind === "reorder") {
      reorderWithinGroup(outcome.groupingAxis, outcome.groupKey, outcome.orderedCardIds);
    }
  }

  return (
    <SingletonFormatContext.Provider value={format.singleton}>
      <FlaggedCardsContext.Provider value={flaggedCardIds}>
      <div className="lmde-tab">
        {/* The deck bar, in the style of LigaMagic's own deck header: its "☰"
            menu, the deck's name and saved format, the deck's value and
            legality, and save.
            LigaMagic's site header stays above, untouched
            (ligamagic-native-chrome). Sticky, so it stays in reach while the
            deck list scrolls. */}
        <header className="lmde-deckbar">
          <h1 className="lmde-visually-hidden">Deckbuilder Enhancer</h1>
          {readDeckMenu && <DeckMenu readEntries={readDeckMenu} />}
          <div className="lmde-deckbar__title">
            {deckName && <span className="lmde-deckbar__name">{deckName}</span>}
            {deckFormat && <span className="lmde-deckbar__format">{deckFormat.label}</span>}
          </div>
          {/* The deck's checks, beside "Salvar": its value (against the
              budget, in a budget format) and its legality. */}
          {pageStatus === "ok" && ready && (
            <div className="lmde-deckbar__checks">
              <DeckTotals budget={validation.budget} value={validation.value} />
              <LegalitySummary legality={legality} format={format} />
            </div>
          )}
          {isDirty && (
            <span className="lmde-tab__unsaved" role="status">
              {saving ? "Salvando no LigaMagic…" : "Alterações não salvas"}
            </span>
          )}
          {!isDirty && saveNotice && (
            <span className="lmde-tab__saved" role="status">
              {saveNotice}
            </span>
          )}
          {canEdit && (
            <button
              type="button"
              className="lmde-tab__save"
              disabled={!isDirty || saving}
              title={isDirty ? "Salvar este deck no LigaMagic, sem sair desta página" : "Nenhuma alteração para salvar"}
              onClick={() => startSave()}
            >
              {saving ? "Salvando…" : "Salvar"}
            </button>
          )}
        </header>

        {saveError && !saving && (
          <SaveErrorPanel error={saveError} onOpenEditor={() => openEditorSave()} onDismiss={dismissSaveError} />
        )}

        {(pageStatus === "reading" || (pageStatus === "ok" && !ready)) && (
          // Placeholders in the deck's shape: until the cards have their
          // Scryfall data, the deck would show every card under "Outros" and
          // regroup a moment later.
          <DeckSkeleton
            cards={pageStatus === "ok" ? cards : []}
            message={pageStatus === "reading" ? "Lendo este deck…" : "Carregando as cartas…"}
          />
        )}
        {pageStatus === "unrecognized-page" && (
          <p className="lmde-tab__status">
            Não foi possível ler esta página. O LigaMagic pode ter mudado o layout.
          </p>
        )}
        {pageStatus === "deck-unavailable" && (
          <p className="lmde-tab__status">
            Este deck não existe, foi excluído ou você não tem acesso a ele.
          </p>
        )}

        {pageStatus === "ok" && ready && (
          <div className="lmde-tab__body">
            {/* Filters and view controls on the left, card search at the
                right end: a row of its own under the deck bar, scrolling
                away with the page. */}
            <DeckToolbar
              filter={filter}
              onFilterChange={setFilter}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              groupingAxis={groupingAxis}
              onGroupingAxisChange={setGroupingAxis}
              sortAxis={sortAxis}
              onSortAxisChange={(next) => {
                // A genuine axis change is itself an explicit "sort by this"
                // signal, so it clears any manual custom order the same way
                // the resync button does (custom-group-order). Gated on
                // hasCustomOrder so an ordinary change, with nothing to clear,
                // never marks hasLocalEdits and so never disconnects the
                // deckbuilder from future re-syncs with the page.
                if (next !== sortAxis && hasCustomOrder) clearCustomOrder();
                setSortAxis(next);
              }}
              showResync={hasCustomOrder}
              onResync={() => {
                // Only when there's a custom order to clear: a pure Name
                // resync would otherwise needlessly mark hasLocalEdits.
                if (hasCustomOrder) clearCustomOrder();
              }}
              search={
                canEdit && (
                  <CardSearch
                    onShowOriginal={onShowOriginal}
                    onAdd={addCardToZone}
                    gate={ligamagic.gate}
                    deckCards={cards}
                    lookupCards={backgroundClient.lookupCards}
                  />
                )
              }
            />
            <DndContext
              // innermostUnderPointer picks the smallest droppable under the
              // pointer: a drop on a card resolves to that card (reorder); a
              // drop on the Comandante group inside Main Deck resolves to
              // Comandante; a drop in a zone's empty space falls back to the
              // zone. Between stacked cards (Stacks view), the one on top.
              sensors={sensors}
              collisionDetection={innermostUnderPointer}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              onDragCancel={endDrag}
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
                collapsedZones={collapsedZones}
                hasCommander={format.cardCountCap !== undefined}
                onToggleCollapse={toggleZoneCollapsed}
                onQuantityChange={setQuantity}
                onRemoveCard={removeCard}
                onPriceChange={setPrice}
                onCardContextMenu={openContextMenu}
                onCardTap={compact ? openSheet : undefined}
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
                    <CardRow
                      card={draggedCard}
                      nameLanguage={nameLanguage}
                      dragOverlay
                      className="lmde-drag-overlay"
                    />
                  ))}
              </DragOverlay>
            </DndContext>
          </div>
        )}

        {sheetCard && (
          <CardSheet
            card={sheetCard}
            nameLanguage={nameLanguage}
            onMove={moveCardToZone}
            onRemove={removeCard}
            onQuantityChange={setQuantity}
            onClose={closeSheet}
          />
        )}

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

        {/* "Ver página original" in the viewport's bottom-right corner, the
            same spot as the page's "Deckbuilder Enhancer" button, so the two
            act as one toggle. Before it, "Nova versão" when an install from
            GitHub is behind. */}
        <div className="lmde-corner">
          {update && <UpdateNotice update={update} onDismiss={dismissUpdate} />}
          <ShowOriginalButton onClick={onShowOriginal} />
        </div>

      </div>
      </FlaggedCardsContext.Provider>
    </SingletonFormatContext.Provider>
  );
}
