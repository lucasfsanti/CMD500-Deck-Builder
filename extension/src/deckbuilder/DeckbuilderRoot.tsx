import { useCallback, useState } from "react";
import { DndContext, DragOverlay, pointerWithin, type DragEndEvent, type DragStartEvent } from "@dnd-kit/core";
import { RemeasureOnScroll } from "../ui/components/RemeasureOnScroll";
import type { DeckCard, Zone } from "../lib/deck/types";
import type { NameLanguage } from "../lib/deck/display-name";
import type { GroupingAxis, SortAxis } from "../lib/organizer/group-sort";
import { isInsertAfter, resolveDragOutcome } from "../lib/organizer/resolve-drop";
import { validateDeck } from "../lib/format/deck-validation";
import { unknownFormat } from "../lib/format/formats";
import { FlaggedCardsContext, SingletonFormatContext } from "../ui/format-context";
import { SaveErrorPanel } from "../ui/components/SaveErrorPanel";
import type { ViewMode } from "../ui/components/ZoneSection";
import { DeckColumns } from "../ui/components/DeckColumns";
import { DeckToolbar } from "../ui/components/DeckToolbar";
import { DeckFooter } from "../ui/components/DeckFooter";
import { DeckMenu } from "../ui/components/DeckMenu";
import type { DeckFormatInfo, DeckMenuEntry } from "../lib/ligamagic/deck-header";
import { CardSearch } from "../ui/components/CardSearch";
import { createRequestGate } from "../lib/ligamagic/request-gate";
import { createCardPriceLookup } from "../lib/ligamagic/card-price";
import { CardRow } from "../ui/components/CardRow";
import { CardVisualTile } from "../ui/components/CardVisualTile";
import { CardContextMenu } from "../ui/components/CardContextMenu";
import { extractDeckId } from "../lib/deck/deck-id";
import type { CaptureSource } from "../lib/capture/capture-emitter";
import { useDeck } from "./use-deck";
import { backgroundClient } from "../lib/messaging/client";
import { useNameLanguagePreference } from "./use-name-language-preference";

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
   * Whether LigaMagic lets the current user edit this deck (design
   * Decision 10). Card search is offered only when it does.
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
    pageStatus,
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
  } = useDeck(captures, deckId, { priceLookup: ligamagic.priceLookup, singleton: format.singleton });
  const { language: nameLanguage, setLanguage: setNameLanguage } = useNameLanguagePreference();
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [groupingAxis, setGroupingAxis] = useState<GroupingAxis>("type");
  const [sortAxis, setSortAxis] = useState<SortAxis>("cmc");
  // Snapshot of nameLanguage taken when the user (re)selects the Name sort
  // axis — deliberately not the live nameLanguage itself, so flipping the
  // display-language toggle afterward doesn't silently re-sort an
  // already-Name-sorted zone (deck-organizer spec).
  const [sortNameLanguage, setSortNameLanguage] = useState<NameLanguage>(nameLanguage);
  // The universal name filter (deck-organizer): session-only, every zone.
  const [filterText, setFilterText] = useState("");
  const [draggedCard, setDraggedCard] = useState<DeckCard | undefined>();
  // Per-zone collapse/expand (zone-collapse-toggle): session-only, like
  // viewMode/groupingAxis/sortAxis above — never persisted, always starts
  // with every zone expanded. Lifted here (rather than local to
  // ZoneSection, unlike its per-zone filter text) so handleDragEnd can
  // force a specific zone open when a card is dropped into it.
  const [collapsedZones, setCollapsedZones] = useState<ReadonlySet<Zone>>(new Set());
  // The card whose right-click menu is open, and where it opened.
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

  /**
   * Moves a card and expands the zone it lands in so the result is visible
   * (Comandante and Companheiro are shown inside Main Deck).
   */
  function moveCardToZone(cardId: string, toZone: Zone) {
    moveCard(cardId, toZone);
    const shownIn: Zone = toZone === "comandante" || toZone === "comandanteParceiro" ? "mainDeck" : toZone;
    setCollapsedZones((prev) => {
      if (!prev.has(shownIn)) return prev;
      const next = new Set(prev);
      next.delete(shownIn);
      return next;
    });
  }

  function handleDragStart(event: DragStartEvent) {
    setDraggedCard(event.active.data.current?.card as DeckCard | undefined);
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
      <div className="c500-tab">
        {/* The deck bar, in the style of LigaMagic's own deck header: its "☰"
            menu, the deck's name and saved format, card search and save.
            LigaMagic's site header stays above, untouched
            (ligamagic-native-chrome). Sticky, so it stays in reach while the
            deck list scrolls. */}
        <header className="c500-deckbar">
          <h1 className="c500-visually-hidden">Deckbuilder Enhancer</h1>
          {readDeckMenu && <DeckMenu readEntries={readDeckMenu} />}
          <div className="c500-deckbar__title">
            {deckName && <span className="c500-deckbar__name">{deckName}</span>}
            {deckFormat && <span className="c500-deckbar__format">{deckFormat.label}</span>}
          </div>
          {canEdit && (
            <CardSearch
              onShowOriginal={onShowOriginal}
              onAdd={addCard}
              gate={ligamagic.gate}
              deckCards={cards}
              lookupCards={backgroundClient.lookupCards}
            />
          )}
          {isDirty && (
            <span className="c500-tab__unsaved" role="status">
              {saving ? "Salvando no LigaMagic…" : "Alterações não salvas"}
            </span>
          )}
          {!isDirty && saveNotice && (
            <span className="c500-tab__saved" role="status">
              {saveNotice}
            </span>
          )}
          {canEdit && (
            <button
              type="button"
              className="c500-tab__save"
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

        {pageStatus === "reading" && <p className="c500-tab__status">Lendo este deck…</p>}
        {pageStatus === "unrecognized-page" && (
          <p className="c500-tab__status">
            Não foi possível ler esta página. O LigaMagic pode ter mudado o layout.
          </p>
        )}

        {pageStatus === "ok" && (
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
                // A genuine axis change is itself an explicit "sort by this"
                // signal, so it clears any manual custom order the same way
                // the resync button does (custom-group-order). Gated on
                // hasCustomOrder so an ordinary change, with nothing to clear,
                // never marks hasLocalEdits and so never disconnects the
                // deckbuilder from future re-syncs with the page.
                if (next !== sortAxis && hasCustomOrder) clearCustomOrder();
                setSortAxis(next);
                setSortNameLanguage(nameLanguage);
              }}
              showResync={(sortAxis === "name" && sortNameLanguage !== nameLanguage) || hasCustomOrder}
              onResync={() => {
                setSortNameLanguage(nameLanguage);
                // Only when there's a custom order to clear: a pure Name
                // resync would otherwise needlessly mark hasLocalEdits.
                if (hasCustomOrder) clearCustomOrder();
              }}
              nameLanguage={nameLanguage}
              onNameLanguageChange={setNameLanguage}
            />
            <DndContext
              // pointerWithin prefers the innermost match when the pointer is
              // over both a card's droppable and its enclosing zone's: it sorts
              // collisions by average distance from the pointer to each rect's
              // corners, and a small nested rect's corners are always closer.
              // A drop on a card resolves to that card (reorder); a drop on the
              // Comandante group inside Main Deck resolves to Comandante; a
              // drop in a zone's empty space falls back to the zone.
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
                    <CardVisualTile
                      card={draggedCard}
                      nameLanguage={nameLanguage}
                      dragOverlay
                      className="c500-drag-overlay"
                    />
                  ) : (
                    <CardRow
                      card={draggedCard}
                      nameLanguage={nameLanguage}
                      dragOverlay
                      className="c500-drag-overlay"
                    />
                  ))}
              </DragOverlay>
            </DndContext>
          </div>
        )}

        {contextMenu && (
          <CardContextMenu
            card={contextMenu.card}
            x={contextMenu.x}
            y={contextMenu.y}
            nameLanguage={nameLanguage}
            onMove={moveCardToZone}
            // The primary Comandante has no removal (deck-organizer "Explicit
            // card removal"); it is replaced by moving it out.
            onRemove={contextMenu.card.zone === "comandante" ? undefined : removeCard}
            onClose={closeContextMenu}
          />
        )}

        {/* Whether the deck is valid, always in view, with "Ver página
            original" at its right end, the same bottom-right spot as the
            page's "Deckbuilder Enhancer" button, so the two act as one toggle. */}
        <DeckFooter
          status={pageStatus === "ok" ? { ...validation, format } : undefined}
          action={
            <button type="button" className="c500-floating-action" onClick={onShowOriginal}>
              Ver página original
            </button>
          }
        />

      </div>
      </FlaggedCardsContext.Provider>
    </SingletonFormatContext.Provider>
  );
}
