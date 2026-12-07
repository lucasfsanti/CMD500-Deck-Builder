import { Fragment } from "react";
import { useDndContext, useDroppable } from "@dnd-kit/core";
import { SortableContext, rectSortingStrategy, verticalListSortingStrategy } from "@dnd-kit/sortable";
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
import { CardVisualTile } from "./CardVisualTile";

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
      className={`c500-zone__chevron-icon${collapsed ? " c500-zone__chevron-icon--collapsed" : ""}`}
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

export type ViewMode = "list" | "visual";

// "Comandante", "Sideboard" and "Maybeboard" are kept exactly as LigaMagic's own page
// shows them (see zone-labels.ts); "Main Deck" and "Companheiro" are this
// app's own display labels (LigaMagic's page has no header for the former,
// and the latter is shortened from LigaMagic's "Comandante Parceiro") — the
// underlying zone id (`comandanteParceiro`) is unchanged, only its label.
export const ZONE_LABELS: Record<Zone, string> = {
  comandante: "Comandante",
  comandanteParceiro: "Companheiro",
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
  onCardHover?: (card: DeckCard) => void;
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
  /** A card from another zone is over `cardId`: open a slot before (or after) it, where the drop will put the card. */
  gap?: { cardId: string; after: boolean };
}) {
  const visual = p.viewMode === "visual";
  const slot = <div className={visual ? "c500-insert-gap c500-insert-gap--tile" : "c500-insert-gap"} aria-hidden="true" />;
  return (
    <>
      <div className="c500-group__label">
        {label}
        <span className="c500-group__count">({cards.reduce((sum, c) => sum + c.quantity, 0)})</span>
        {blocked && (
          <span className="c500-group__hint" role="status">
            não muda de grupo
          </span>
        )}
      </div>
      <SortableContext items={cards.map((c) => c.id)} strategy={visual ? rectSortingStrategy : verticalListSortingStrategy}>
        <div className={visual ? "c500-tile-grid" : "c500-group__cards"}>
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
              onHover: p.onCardHover,
            };
            const rendered = visual ? <CardVisualTile key={card.id} {...shared} /> : <CardRow key={card.id} {...shared} />;
            if (gap?.cardId !== card.id) return rendered;
            return (
              <Fragment key={card.id}>
                {!gap.after && slot}
                {rendered}
                {gap.after && slot}
              </Fragment>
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
  /** False for the primary Comandante, which has no removal control. */
  removable?: boolean;
}

/**
 * Comandante or Companheiro as the first groups inside the Main Deck card,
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
      className={`c500-group c500-group--lead${active ? " c500-group--active" : ""}`}
      data-zone={group.zone}
    >
      <CardGroup
        {...p}
        label={ZONE_LABELS[group.zone]}
        cards={group.cards}
        onRemoveCard={group.removable === false ? undefined : p.onRemoveCard}
      />
      {group.error && <div className="c500-zone__error">{group.error}</div>}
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
  /** The pointer entered a card: the side column's preview shows it. */
  onCardHover?: (card: DeckCard) => void;
  /**
   * Other zones shown as the first groups of this one (Comandante and
   * Companheiro inside Main Deck). Only groups that hold a card are shown.
   * Their cards count in their own group only, not in this zone's header.
   */
  leadGroups?: LeadGroup[];
  /**
   * Whether this zone's card list is hidden per deck-organizer's
   * zone-collapse-toggle requirement. Owned by DeckbuilderRoot, not this
   * component, since auto-expand-on-drop needs to flip a specific zone's
   * state from outside (see design.md). Defaults to expanded.
   */
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

/**
 * A zone's card: its header (title, count, collapse toggle) and its cards,
 * grouped. In List view the groups flow through as many columns as the card
 * is wide (Moxfield-style); in Visual view tiles wrap into a grid.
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
  onCardHover,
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
  const feedback = dropFeedback(
    dragActive?.data.current?.card as DeckCard | undefined,
    over?.data.current?.card as DeckCard | undefined,
    groupingAxis,
    isInsertAfter(dragActive?.rect?.current?.translated, over?.rect, viewMode === "visual"),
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
    onCardHover,
  };
  const shownLeadGroups = leadGroups.filter((g) => g.cards.length > 0);

  const title = (
    <span className="c500-zone__title">
      {ZONE_LABELS[zone]}
      <span className="c500-zone__count">({cardCount})</span>
    </span>
  );

  // A collapsed zone is only its header: the whole card is then the drop
  // target, so a card dropped on it still moves in (and the zone expands),
  // without an empty box standing in for the hidden cards.
  return (
    <section
      ref={collapsed ? setNodeRef : undefined}
      className={`c500-zone${collapsed ? " c500-zone--collapsed" : ""}${collapsed && zoneActive ? " c500-zone--drop-active" : ""}`}
      data-zone={zone}
    >
      {onToggleCollapse ? (
        // The whole header toggles the zone.
        <button
          type="button"
          className="c500-zone__header c500-zone__header--toggle"
          aria-expanded={!collapsed}
          aria-label={collapsed ? `expandir ${ZONE_LABELS[zone]}` : `recolher ${ZONE_LABELS[zone]}`}
          title={collapsed ? `Expandir ${ZONE_LABELS[zone]}` : `Recolher ${ZONE_LABELS[zone]}`}
          onClick={onToggleCollapse}
        >
          {title}
          <span className="c500-zone__toggle" aria-hidden="true">
            <span className="c500-zone__chevron">
              <ChevronIcon collapsed={collapsed} />
            </span>
          </span>
        </button>
      ) : (
        <div className="c500-zone__header">{title}</div>
      )}
      {error && <div className="c500-zone__error">{error}</div>}
      {!collapsed && (
        <div
          ref={setNodeRef}
          className={`c500-zone__dropzone${zoneActive ? " c500-zone__dropzone--active" : ""}${viewMode === "visual" ? " c500-zone__dropzone--visual" : " c500-zone__dropzone--columns"}`}
        >
          {shownLeadGroups.map((group) => (
            <LeadZoneGroup key={group.zone} group={group} feedback={feedback} {...cardProps} />
          ))}
          {groups.map((group) => {
            const blocked = feedback.kind === "blocked" && feedback.zone === zone && feedback.groupKey === group.type;
            return (
              <div key={group.type} className={`c500-group${blocked ? " c500-group--blocked" : ""}`}>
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
