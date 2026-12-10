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

/**
 * "full": the Visual view's tile, artwork with quantity and price below it.
 * "stack": a card in a Stacks column, artwork only; the cards above it cover
 * all but its name bar; its quantity sits at the name bar's left edge
 * (a single copy's only while the card is under the pointer or clicked to
 * the front). "compact": a smaller tile, artwork only, with the quantity on
 * the artwork when there is more than one copy. In both, quantity, price
 * and moving are in the card's menu.
 */
export type TileVariant = "full" | "stack" | "compact";

interface CardVisualTileContentProps {
  card: DeckCard;
  variant: TileVariant;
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
  variant,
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
        {variant === "compact" && card.quantity > 1 && (
          <span className="lmde-tile__qty-badge" aria-label={`${card.quantity} cópias`}>
            {card.quantity}x
          </span>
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
      {variant === "stack" && (
        <span
          className={`lmde-tile__qty-badge lmde-tile__qty-badge--side${card.quantity === 1 ? " lmde-tile__qty-badge--single" : ""}`}
          aria-label={`${card.quantity} ${card.quantity === 1 ? "cópia" : "cópias"}`}
        >
          {card.quantity}
        </span>
      )}
      {variant === "full" && (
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
      )}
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
  /** Which view the tile is drawn for; the Visual view's full tile by default. */
  variant?: TileVariant;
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
  /** Stacks view: this card was clicked to the front of its stack. */
  pinned?: boolean;
  /** Stacks view: a click on the card itself brings it to the front. */
  onPin?: (card: DeckCard) => void;
}

/** Visual-view counterpart to CardRow: an artwork tile instead of a name-only row. */
export function CardVisualTile({
  card,
  variant = "full",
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
  pinned,
  onPin,
}: CardVisualTileProps) {
  const variantClass = `${variant !== "full" ? ` lmde-tile--${variant}` : ""}${illegal && variant !== "full" ? " lmde-tile--illegal" : ""}`;
  if (dragOverlay) {
    return (
      <div className={`lmde-tile${variantClass}${className ? ` ${className}` : ""}`}>
        <CardVisualTileContent
          card={card}
          variant={variant}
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
      data-card-id={card.id}
      className={`lmde-tile${variantClass}${pinned ? " lmde-tile--pinned" : ""}${isDragging ? " lmde-tile--dragging" : ""}${className ? ` ${className}` : ""}`}
      style={sortableStyle}
      onPointerEnter={onHover ? () => onHover(card) : undefined}
      {...listeners}
      {...attributes}
      onClick={
        onTap || onPin
          ? (e) => {
              if (!isCardTap(e)) return;
              onTap?.(card);
              onPin?.(card);
            }
          : undefined
      }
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
        variant={variant}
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
