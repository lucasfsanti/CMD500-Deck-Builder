import { useState } from "react";
import { useDndContext, useDndMonitor, useDroppable, type DragMoveEvent } from "@dnd-kit/core";
import {
  SortableContext,
  rectSortingStrategy,
  verticalListSortingStrategy,
  type SortingStrategy,
} from "@dnd-kit/sortable";
import type { DeckCard, Zone } from "../../lib/deck/types";
import {
  groupAndSortZone,
  TYPE_GROUP_LABELS,
  COLOR_GROUP_DISPLAY_LABELS,
  type GroupingAxis,
  type SortAxis,
} from "../../lib/organizer/group-sort";
import { isBudgetCounted } from "../../lib/budget/calculate-budget";
import { dropFeedback, isInsertAfter, type DropFeedback } from "../../lib/organizer/resolve-drop";
import type { CardContextMenuHandler } from "./CardContextMenu";
import type { NameLanguage } from "../../lib/deck/display-name";
import { CardRow } from "./CardRow";
import { CardVisualTile, type TileVariant } from "./CardVisualTile";

/**
 * Translates a group's English classification key (from group-sort.ts) to
 * its Portuguese display label: card types in the plural, like Moxfield's
 * group titles ("Criaturas", "Terrenos"). Mana Cost groups are numeric (or
 * "?" for unresolved) and need no translation.
 */
function groupDisplayLabel(axis: GroupingAxis, type: string): string {
  if (axis === "type") return TYPE_GROUP_LABELS[type as keyof typeof TYPE_GROUP_LABELS] ?? type;
  if (axis === "color") return COLOR_GROUP_DISPLAY_LABELS[type] ?? type;
  return type;
}

/** Points down when expanded, right when collapsed — per zone-collapse-toggle. */
function ChevronIcon({ collapsed }: { collapsed: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 10 10"
      aria-hidden="true"
      className={`lmde-zone__chevron-icon${collapsed ? " lmde-zone__chevron-icon--collapsed" : ""}`}
    >
      <path
        d="M1 3 L5 7 L9 3"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * How a zone's cards are shown (Moxfield's views): "list", name-only rows in
 * columns; "visual", artwork tiles with quantity and price; "stacks", each
 * group a column of overlapping cards, only their name bars showing; and
 * "compact", smaller artwork tiles without the quantity and price footer.
 */
export type ViewMode = "list" | "visual" | "stacks" | "compact";

/** Whether the view lays a group's cards out side by side (a drop lands left or right of a card). */
export function isHorizontalView(mode: ViewMode): boolean {
  return mode === "visual" || mode === "compact";
}

/** The tile variant each artwork view draws its cards with. */
export function tileVariantFor(mode: ViewMode): TileVariant {
  return mode === "stacks" ? "stack" : mode === "compact" ? "compact" : "full";
}

/**
 * Stacks: the other cards stay put while one is dragged. The list strategy
 * would move them by a whole card's height, though a stacked card only
 * shows its name bar, so the card under the pointer would keep changing;
 * left in place, the card under the pointer (framed, as on hover) is where
 * the drop puts the dragged card.
 */
const stackSortingStrategy: SortingStrategy = () => null;

const SORTING_STRATEGY: Record<ViewMode, SortingStrategy> = {
  list: verticalListSortingStrategy,
  visual: rectSortingStrategy,
  stacks: stackSortingStrategy,
  compact: rectSortingStrategy,
};

const CARDS_CLASS: Record<ViewMode, string> = {
  list: "lmde-group__cards",
  visual: "lmde-tile-grid",
  stacks: "lmde-stack",
  compact: "lmde-tile-grid lmde-tile-grid--compact",
};

const DROPZONE_CLASS: Record<ViewMode, string> = {
  list: "lmde-zone__dropzone--columns",
  visual: "lmde-zone__dropzone--visual",
  stacks: "lmde-zone__dropzone--stacks",
  compact: "lmde-zone__dropzone--visual",
};

// "Comandante", "Comandante Parceiro", "Sideboard" and "Maybeboard" are kept
// exactly as LigaMagic's own page shows them (see zone-labels.ts); "Main Deck"
// is this app's own label (LigaMagic's page has no header for it). Not
// "Companheiro": on LigaMagic that is the Companion, a field of its own.
export const ZONE_LABELS: Record<Zone, string> = {
  comandante: "Comandante",
  comandanteParceiro: "Comandante Parceiro",
  mainDeck: "Main Deck",
  sideboard: "Sideboard",
  maybeboard: "Maybeboard",
};

/** What every card in a zone is rendered with. */
interface CardProps {
  illegalCardIds?: ReadonlySet<string>;
  isDeckOverBudget?: boolean;
  viewMode: ViewMode;
  nameLanguage: NameLanguage;
  onQuantityChange?: (cardId: string, quantity: number) => void;
  onRemoveCard?: (cardId: string) => void;
  onPriceChange?: (cardId: string, price: number | undefined) => void;
  onCardContextMenu?: CardContextMenuHandler;
  onCardTap?: (card: DeckCard) => void;
  onCardHover?: (card: DeckCard) => void;
  /** Stacks view: the card clicked to the front of its stack. */
  pinnedCardId?: string;
  /** Stacks view: a click on a card brings it to the front. */
  onCardPin?: (card: DeckCard) => void;
}

/**
 * One titled group of cards: the title (with its count, and a rule below it,
 * as on Moxfield) and the cards, in one SortableContext. One SortableContext
 * per group (not per zone): a drag can only ever reorder within the group it
 * started in — group membership is intrinsic to a card (type/color/cmc), so
 * cards from different groups are never part of the same sortable list
 * (custom-group-order).
 */
function CardGroup({
  label,
  cards,
  blocked,
  gap,
  ...p
}: CardProps & {
  label: string;
  cards: DeckCard[];
  blocked?: boolean;
  /**
   * A card from another zone is over `cardId`: a line marks where the drop
   * will put the card, before (or after) it. A line, not an open slot: a
   * slot would push the card out from under the pointer, which closes the
   * slot again, and the list would flicker.
   */
  gap?: { cardId: string; after: boolean };
}) {
  const tiles = p.viewMode !== "list";
  const stacks = p.viewMode === "stacks";
  return (
    <>
      <div className="lmde-group__label">
        {label}
        <span className="lmde-group__count">({cards.reduce((sum, c) => sum + c.quantity, 0)})</span>
        {blocked && (
          <span className="lmde-group__hint" role="status">
            não muda de grupo
          </span>
        )}
      </div>
      <SortableContext
        items={cards.map((c) => c.id)}
        strategy={SORTING_STRATEGY[p.viewMode]}
      >
        <div className={CARDS_CLASS[p.viewMode]}>
          {cards.map((card) => {
            const shared = {
              card,
              illegal: p.illegalCardIds?.has(card.id),
              overBudget: Boolean(p.isDeckOverBudget) && isBudgetCounted(card),
              nameLanguage: p.nameLanguage,
              onQuantityChange: p.onQuantityChange,
              onRemove: p.onRemoveCard,
              onPriceChange: p.onPriceChange,
              onContextMenu: p.onCardContextMenu,
              onTap: p.onCardTap,
              onHover: p.onCardHover,
            };
            const mark = gap?.cardId === card.id ? `lmde-insert-mark lmde-insert-mark--${gap.after ? "after" : "before"}` : undefined;
            return tiles ? (
              <CardVisualTile
                key={card.id}
                {...shared}
                variant={tileVariantFor(p.viewMode)}
                pinned={stacks && p.pinnedCardId === card.id}
                onPin={stacks ? p.onCardPin : undefined}
                className={mark}
              />
            ) : (
              <CardRow key={card.id} {...shared} className={mark} />
            );
          })}
        </div>
      </SortableContext>
    </>
  );
}

/** A zone shown as a group inside another zone's card (see `leadGroups`). */
export interface LeadGroup {
  zone: Zone;
  cards: DeckCard[];
  error?: string;
  /**
   * Shown even with no card, as a drop target with a hint: the Comandante
   * slot of a commander format, so a removed commander can be replaced by
   * dragging a card in.
   */
  showWhenEmpty?: boolean;
}

/**
 * Comandante or Comandante Parceiro as the first groups inside the Main Deck card,
 * like Moxfield's "Commander" group. Only the display moves: it is still
 * its own zone, with its own drop target and data (LigaMagic keeps them as
 * separate fields), so a drop on it moves the card into that zone.
 */
function LeadZoneGroup({ group, feedback, ...p }: CardProps & { group: LeadGroup; feedback: DropFeedback }) {
  const { setNodeRef, isOver } = useDroppable({ id: group.zone });
  const active = isOver || (feedback.kind === "move" && feedback.toZone === group.zone);
  return (
    <div
      ref={setNodeRef}
      className={`lmde-group lmde-group--lead${active ? " lmde-group--active" : ""}`}
      data-zone={group.zone}
    >
      <CardGroup {...p} label={ZONE_LABELS[group.zone]} cards={group.cards} />
      {group.cards.length === 0 && (
        <p className="lmde-group__empty">Arraste uma carta para cá ou use "Mover para {ZONE_LABELS[group.zone]}".</p>
      )}
      {group.error && <div className="lmde-zone__error">{group.error}</div>}
    </div>
  );
}

export interface ZoneSectionProps {
  zone: Zone;
  cards: DeckCard[];
  error?: string;
  illegalCardIds?: ReadonlySet<string>;
  isDeckOverBudget?: boolean;
  viewMode?: ViewMode;
  groupingAxis?: GroupingAxis;
  sortAxis?: SortAxis;
  /** Active card-name display language, per card-name-language's spec. Defaults to English. */
  nameLanguage?: NameLanguage;
  /**
   * The name-language snapshot to sort by when `sortAxis` is "name" —
   * distinct from `nameLanguage` (which only affects display): per
   * deck-organizer's spec, the Name axis's order is frozen to whatever
   * language was active when the user (re)selected it, not the live
   * toggle. The caller (DeckbuilderRoot) owns taking that snapshot. Defaults to
   * English.
   */
  sortNameLanguage?: NameLanguage;
  onQuantityChange?: (cardId: string, quantity: number) => void;
  onRemoveCard?: (cardId: string) => void;
  onPriceChange?: (cardId: string, price: number | undefined) => void;
  /** Opens a card's right-click move/remove menu (owned by DeckbuilderRoot). */
  onCardContextMenu?: CardContextMenuHandler;
  /** A tap on a card itself (small screens: opens its sheet). */
  onCardTap?: (card: DeckCard) => void;
  /** The pointer entered a card: the side column's preview shows it. */
  onCardHover?: (card: DeckCard) => void;
  /** Stacks view: the card clicked to the front of its stack (owned by DeckColumns). */
  pinnedCardId?: string;
  /** Stacks view: a click on a card brings it to the front. */
  onCardPin?: (card: DeckCard) => void;
  /**
   * Other zones shown as the first groups of this one (Comandante and
   * Comandante Parceiro inside Main Deck). Only groups that hold a card are shown.
   * Their cards count in their own group only, not in this zone's header.
   */
  leadGroups?: LeadGroup[];
  /**
   * Whether this zone's card list is hidden. Owned by DeckbuilderRoot, not this
   * component, since auto-expand-on-drop needs to flip a specific zone's
   * state from outside. Defaults to expanded.
   */
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

/**
 * A zone's card: its header (title, count, collapse toggle) and its cards,
 * grouped. In List view the groups flow through as many columns as the card
 * is wide (Moxfield-style); in Visual and compact view tiles wrap into a
 * grid; in Stacks view each group is a column of overlapping cards.
 */
export function ZoneSection({
  zone,
  cards,
  error,
  illegalCardIds,
  isDeckOverBudget,
  viewMode = "list",
  groupingAxis = "type",
  sortAxis = "cmc",
  nameLanguage = "en",
  sortNameLanguage = "en",
  onQuantityChange,
  onRemoveCard,
  onPriceChange,
  onCardContextMenu,
  onCardTap,
  onCardHover,
  pinnedCardId,
  onCardPin,
  leadGroups = [],
  collapsed = false,
  onToggleCollapse,
}: ZoneSectionProps) {
  const { setNodeRef, isOver } = useDroppable({ id: zone });
  // Mid-drag feedback with the pointer on a card (not the zone's own empty
  // space): a card of another zone lights up that zone, as a drop there
  // moves the card in; a card of another group in the same zone marks that
  // group, as a drop there changes nothing.
  const { active: dragActive, over } = useDndContext();
  const horizontal = isHorizontalView(viewMode);
  // dnd-kit re-renders this only when the card under the pointer changes, so
  // the side of the line would stick to wherever the pointer entered that
  // card. Following the side here re-renders it when the pointer crosses the
  // card's middle (the state is only a trigger: the side is read below).
  const [, setPointerSide] = useState(false);
  const followSide = (event: DragMoveEvent) =>
    setPointerSide(isInsertAfter(event.active.rect.current.translated, event.over?.rect, horizontal));
  useDndMonitor({ onDragMove: followSide, onDragOver: followSide });
  const feedback = dropFeedback(
    dragActive?.data.current?.card as DeckCard | undefined,
    over?.data.current?.card as DeckCard | undefined,
    groupingAxis,
    isInsertAfter(dragActive?.rect?.current?.translated, over?.rect, horizontal),
  );
  const gap = feedback.kind === "move" && feedback.toZone === zone ? feedback.gap : undefined;
  const zoneActive = isOver || (feedback.kind === "move" && feedback.toZone === zone);
  const groups = groupAndSortZone(cards, groupingAxis, sortAxis, sortNameLanguage);
  const cardCount = cards.reduce((sum, c) => sum + c.quantity, 0);
  const cardProps: CardProps = {
    illegalCardIds,
    isDeckOverBudget,
    viewMode,
    nameLanguage,
    onQuantityChange,
    onRemoveCard,
    onPriceChange,
    onCardContextMenu,
    onCardTap,
    onCardHover,
    pinnedCardId,
    onCardPin,
  };
  const shownLeadGroups = leadGroups.filter((g) => g.cards.length > 0 || g.showWhenEmpty);

  const title = (
    <span className="lmde-zone__title">
      {ZONE_LABELS[zone]}
      <span className="lmde-zone__count">({cardCount})</span>
    </span>
  );

  // A collapsed zone is only its header: the whole card is then the drop
  // target, so a card dropped on it still moves in (and the zone expands),
  // without an empty box standing in for the hidden cards.
  return (
    <section
      ref={collapsed ? setNodeRef : undefined}
      className={`lmde-zone${collapsed ? " lmde-zone--collapsed" : ""}${collapsed && zoneActive ? " lmde-zone--drop-active" : ""}`}
      data-zone={zone}
    >
      {onToggleCollapse ? (
        // The whole header toggles the zone.
        <button
          type="button"
          className="lmde-zone__header lmde-zone__header--toggle"
          aria-expanded={!collapsed}
          aria-label={collapsed ? `expandir ${ZONE_LABELS[zone]}` : `recolher ${ZONE_LABELS[zone]}`}
          title={collapsed ? `Expandir ${ZONE_LABELS[zone]}` : `Recolher ${ZONE_LABELS[zone]}`}
          onClick={onToggleCollapse}
        >
          {title}
          <span className="lmde-zone__toggle" aria-hidden="true">
            <span className="lmde-zone__chevron">
              <ChevronIcon collapsed={collapsed} />
            </span>
          </span>
        </button>
      ) : (
        <div className="lmde-zone__header">{title}</div>
      )}
      {error && <div className="lmde-zone__error">{error}</div>}
      {!collapsed && (
        <div
          ref={setNodeRef}
          className={`lmde-zone__dropzone${zoneActive ? " lmde-zone__dropzone--active" : ""} ${DROPZONE_CLASS[viewMode]}`}
        >
          {groups.length === 0 && shownLeadGroups.length === 0 && (
            // An open zone with no cards says so, instead of a blank strip.
            <p className="lmde-zone__empty">
              Nenhuma carta nesta zona.
              <span className="lmde-zone__empty-hint">Arraste cartas para cá ou adicione pela busca.</span>
            </p>
          )}
          {shownLeadGroups.map((group) => (
            <LeadZoneGroup key={group.zone} group={group} feedback={feedback} {...cardProps} />
          ))}
          {groups.map((group) => {
            const blocked = feedback.kind === "blocked" && feedback.zone === zone && feedback.groupKey === group.type;
            return (
              <div key={group.type} className={`lmde-group${blocked ? " lmde-group--blocked" : ""}`}>
                <CardGroup
                  {...cardProps}
                  label={groupDisplayLabel(groupingAxis, group.type)}
                  cards={group.cards}
                  blocked={blocked}
                  gap={gap && group.cards.some((c) => c.id === gap.cardId) ? gap : undefined}
                />
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
