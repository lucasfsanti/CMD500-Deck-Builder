import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { isBasicLand, isCommanderZone, type DeckCard } from "../../lib/deck/types";
import { useIsFlaggedCard } from "../format-context";

const FLAG_TITLE = "O LigaMagic não reconheceu esta linha";
import { displayName, type NameLanguage } from "../../lib/deck/display-name";
import { resolveCardArt } from "./card-art";
import { PriceCell } from "./PriceCell";
import { QuantityField } from "./QuantityField";
import { CardMenuButton, contextMenuPoint, isCardTap, type CardContextMenuHandler } from "./CardContextMenu";

interface CardVisualTileContentProps {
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

function CardVisualTileContent({
  card,
  illegal,
  overBudget,
  nameLanguage = "en",
  onQuantityChange,
  onRemove,
  onPriceChange,
  onOpenMenu,
}: CardVisualTileContentProps) {
  const { imageUrl, unresolved: artUnresolved } = resolveCardArt(card);
  const name = displayName(card, nameLanguage);
  const basicLand = isBasicLand(card.name);
  const flagged = useIsFlaggedCard(card.id);

  return (
    <>
      <div className="lmde-tile__art">
        {imageUrl ? (
          <img src={imageUrl} alt={name} className="lmde-tile__img" />
        ) : (
          <div
            className={`lmde-tile__placeholder${artUnresolved ? " lmde-tile__placeholder--unresolved" : ""}`}
          >
            {name}
          </div>
        )}
        {illegal && (
          <span className="lmde-card__badge lmde-card__badge--illegal" title="Ilegal neste formato" />
        )}
        {flagged && (
          <span className="lmde-card__flag" role="img" title={FLAG_TITLE} aria-label={FLAG_TITLE}>
            !
          </span>
        )}
        {onOpenMenu && <CardMenuButton name={name} className="lmde-tile__menu" onOpen={onOpenMenu} />}
      </div>
      <div className="lmde-tile__footer">
        <QuantityField card={card} name={name} onQuantityChange={isCommanderZone(card.zone) ? undefined : onQuantityChange} />
        {!basicLand && (
          <PriceCell
            card={card}
            name={name}
            overBudget={overBudget}
            className="lmde-tile__price"
            as="div"
            onPriceChange={onPriceChange}
          />
        )}
      </div>
    </>
  );
}

export interface CardVisualTileProps {
  card: DeckCard;
  illegal?: boolean;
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
  /** Extra class name(s), e.g. for the DragOverlay clone's "lifted" styling. */
  className?: string;
  /**
   * True when this instance is the DragOverlay's rendered clone rather than
   * the zone's own tile — skips useDraggable so the clone doesn't register a
   * second draggable under the same card id as the original tile.
   */
  dragOverlay?: boolean;
  /** The pointer entered the tile: the side column's preview shows the card. */
  onHover?: (card: DeckCard) => void;
}

/** Visual-view counterpart to CardRow: an artwork tile instead of a name-only row. */
export function CardVisualTile({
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
  dragOverlay,
  onHover,
}: CardVisualTileProps) {
  if (dragOverlay) {
    return (
      <div className={`lmde-tile${className ? ` ${className}` : ""}`}>
        <CardVisualTileContent
          card={card}
          illegal={illegal}
          overBudget={overBudget}
          nameLanguage={nameLanguage}
        />
      </div>
    );
  }

  // useSortable (rather than plain useDraggable) also registers this tile as
  // a droppable, so another card dragged onto it can resolve as a same-group
  // reorder target (custom-group-order) — not just a zone-level move.
  const { attributes, listeners, setNodeRef, isDragging, transform, transition } = useSortable({
    id: card.id,
    data: { card },
  });
  // Applies the shift dnd-kit already computes for every other tile in this
  // group while one is being dragged over a new position — the "gap opens
  // between neighbors" reorder preview (zone-header-and-reorder-preview).
  const sortableStyle = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div
      ref={setNodeRef}
      className={`lmde-tile${isDragging ? " lmde-tile--dragging" : ""}${className ? ` ${className}` : ""}`}
      style={sortableStyle}
      onPointerEnter={onHover ? () => onHover(card) : undefined}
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
    >
      <CardVisualTileContent
        card={card}
        illegal={illegal}
        overBudget={overBudget}
        nameLanguage={nameLanguage}
        onQuantityChange={onQuantityChange}
        onRemove={onRemove}
        onPriceChange={onPriceChange}
        onOpenMenu={onContextMenu ? (x, y) => onContextMenu(card, x, y) : undefined}
      />
    </div>
  );
}
