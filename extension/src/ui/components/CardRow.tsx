import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { isBasicLand, isCommanderZone, type DeckCard } from "../../lib/deck/types";
import { useIsFlaggedCard } from "../format-context";

const FLAG_TITLE = "O LigaMagic não reconheceu esta linha";
import { displayName, type NameLanguage } from "../../lib/deck/display-name";
import { resolveCardArt } from "./card-art";
import { ManaCostIcons } from "./ManaCostIcons";
import { PriceCell } from "./PriceCell";
import { QuantityField } from "./QuantityField";
import { CardMenuButton, contextMenuPoint, isCardTap, type CardContextMenuHandler } from "./CardContextMenu";

interface CardRowContentProps {
  card: DeckCard;
  illegal?: boolean;
  overBudget?: boolean;
  nameLanguage?: NameLanguage;
  onQuantityChange?: (cardId: string, quantity: number) => void;
  onRemove?: (cardId: string) => void;
  onPriceChange?: (cardId: string, price: number | undefined) => void;
  /** Opens the card's menu (the same as a right-click) at a viewport point. */
  onOpenMenu?: (x: number, y: number) => void;
}

function CardRowContent({
  card,
  illegal,
  overBudget,
  nameLanguage = "en",
  onQuantityChange,
  onRemove,
  onPriceChange,
  onOpenMenu,
}: CardRowContentProps) {
  const name = displayName(card, nameLanguage);
  const basicLand = isBasicLand(card.name);
  const flagged = useIsFlaggedCard(card.id);
  return (
    <>
      <QuantityField card={card} name={name} onQuantityChange={isCommanderZone(card.zone) ? undefined : onQuantityChange} />
      {illegal && <span className="lmde-card__badge lmde-card__badge--illegal" title="Ilegal neste formato" />}
      {flagged && (
        <span className="lmde-card__flag" role="img" title={FLAG_TITLE} aria-label={FLAG_TITLE}>
          !
        </span>
      )}
      <span className="lmde-card__name" title={name}>
        {name}
      </span>
      {card.enrichment?.faceManaCosts ? (
        <ManaCostIcons symbolGroups={card.enrichment.faceManaCosts} />
      ) : (
        <ManaCostIcons symbols={card.pageManaCostSymbols ?? card.enrichment?.manaCost} />
      )}
      {!basicLand && (
        <PriceCell
          card={card}
          name={name}
          overBudget={overBudget}
          className="lmde-card__price"
          title={overBudget ? "Conta para o deck estar acima do limite de orçamento" : undefined}
          onPriceChange={onPriceChange}
        />
      )}
      {onOpenMenu && <CardMenuButton name={name} className="lmde-card__menu" onOpen={onOpenMenu} />}
    </>
  );
}

interface CardHoverPreviewProps {
  card: DeckCard;
  x: number;
  y: number;
  nameLanguage?: NameLanguage;
}

/** card-visual-view's List-mode hover preview: a floating artwork preview near the pointer. */
function CardHoverPreview({ card, x, y, nameLanguage = "en" }: CardHoverPreviewProps) {
  const { imageUrl, unresolved } = resolveCardArt(card);
  const name = displayName(card, nameLanguage);
  return (
    <div className="lmde-hover-preview" style={{ left: x, top: y }}>
      {imageUrl ? (
        <img src={imageUrl} alt={name} className="lmde-tile__img" />
      ) : (
        <div className={`lmde-tile__placeholder${unresolved ? " lmde-tile__placeholder--unresolved" : ""}`}>
          {name}
        </div>
      )}
    </div>
  );
}

export interface CardRowProps {
  card: DeckCard;
  illegal?: boolean;
  /** True when this card counts toward budget and the deck is currently over the R$500 cap. */
  overBudget?: boolean;
  /** Active card-name display language, per card-name-language's spec. Defaults to English. */
  nameLanguage?: NameLanguage;
  onQuantityChange?: (cardId: string, quantity: number) => void;
  onRemove?: (cardId: string) => void;
  onPriceChange?: (cardId: string, price: number | undefined) => void;
  /** Right-click (or the keyboard's Menu key): opens the card's move/remove menu. */
  onContextMenu?: CardContextMenuHandler;
  /**
   * A tap or click on the card itself, not on its quantity, price or "⋮"
   * (small screens: opens the card's sheet).
   */
  onTap?: (card: DeckCard) => void;
  /**
   * The pointer entered the row. When given, the card shows in the side
   * column's preview (Moxfield-style) instead of a floating preview at the
   * pointer.
   */
  onHover?: (card: DeckCard) => void;
  /** Extra class name(s), e.g. for the DragOverlay clone's "lifted" styling. */
  className?: string;
  /**
   * True when this instance is the DragOverlay's rendered clone rather than
   * the zone's own row — skips useDraggable so the clone doesn't register a
   * second draggable under the same card id as the original row.
   */
  dragOverlay?: boolean;
}

export function CardRow({
  card,
  illegal,
  overBudget,
  nameLanguage = "en",
  onQuantityChange,
  onRemove,
  onPriceChange,
  className,
  onContextMenu,
  onTap,
  onHover,
  dragOverlay,
}: CardRowProps) {
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number } | null>(null);

  if (dragOverlay) {
    return (
      <div className={`lmde-card${className ? ` ${className}` : ""}`}>
        <CardRowContent card={card} illegal={illegal} overBudget={overBudget} nameLanguage={nameLanguage} />
      </div>
    );
  }

  // useSortable (rather than plain useDraggable) also registers this row as
  // a droppable, so another card dragged onto it can resolve as a same-group
  // reorder target (custom-group-order) — not just a zone-level move.
  const { attributes, listeners, setNodeRef, isDragging, transform, transition } = useSortable({
    id: card.id,
    data: { card },
  });
  // Applies the shift dnd-kit already computes for every other card in this
  // group while one is being dragged over a new position — the "gap opens
  // between neighbors" reorder preview (zone-header-and-reorder-preview).
  // The dragged row itself gets a transform too (dnd-kit doesn't special-case
  // the active item), which is harmless since it's fully hidden while dragging.
  const sortableStyle = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div
      ref={setNodeRef}
      data-card-id={card.id}
      className={`lmde-card${isDragging ? " lmde-card--dragging" : ""}${className ? ` ${className}` : ""}`}
      style={sortableStyle}
      {...listeners}
      {...attributes}
      onClick={onTap ? (e) => isCardTap(e) && onTap(card) : undefined}
      onContextMenu={
        onContextMenu
          ? (e) => {
              e.preventDefault();
              const { x, y } = contextMenuPoint(e);
              onContextMenu(card, x, y);
            }
          : undefined
      }
      onPointerEnter={(e) => (onHover ? onHover(card) : setHoverPos({ x: e.clientX, y: e.clientY }))}
      onPointerMove={onHover ? undefined : (e) => setHoverPos({ x: e.clientX, y: e.clientY })}
      onPointerLeave={onHover ? undefined : () => setHoverPos(null)}
    >
      <CardRowContent
        card={card}
        illegal={illegal}
        overBudget={overBudget}
        nameLanguage={nameLanguage}
        onQuantityChange={onQuantityChange}
        onRemove={onRemove}
        onPriceChange={onPriceChange}
        onOpenMenu={onContextMenu ? (x, y) => onContextMenu(card, x, y) : undefined}
      />
      {hoverPos && !isDragging && (
        <CardHoverPreview card={card} x={hoverPos.x} y={hoverPos.y} nameLanguage={nameLanguage} />
      )}
    </div>
  );
}
