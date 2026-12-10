import { useId } from "react";
import { isCommanderZone, type DeckCard, type Zone } from "../../lib/deck/types";
import { displayName, type NameLanguage } from "../../lib/deck/display-name";
import { resolveCardArt } from "./card-art";
import { cardActions, type CardAction } from "./card-actions";
import { ManaCostIcons } from "./ManaCostIcons";
import { MAX_QUANTITY, MIN_QUANTITY } from "./QuantityField";
import { BottomSheet } from "./BottomSheet";

export interface CardSheetProps {
  card: DeckCard;
  nameLanguage?: NameLanguage;
  onMove: (cardId: string, toZone: Zone) => void;
  onRemove: (cardId: string) => void;
  /** Omitted: the quantity shows but can't be changed. */
  onQuantityChange?: (cardId: string, quantity: number) => void;
  /** Copies text to the clipboard; defaults to the browser's clipboard. */
  copyText?: (text: string) => void;
  /** Opens a page in a new tab; defaults to window.open. */
  openPage?: (url: string) => void;
  onClose: () => void;
}

/**
 * On small screens, where the side column's card preview is hidden, a tap
 * on a card opens this sheet from the bottom of the screen: the card's image,
 * its quantity (− and + keep the sheet open) and the same actions as its
 * right-click menu (each closes the sheet).
 *
 * A modal dialog, above LigaMagic's header too: Escape, the "✕", a tap
 * outside or pulling it down closes it; Tab stays inside it; focus goes back
 * where it was.
 */
export function CardSheet({
  card,
  nameLanguage = "en",
  onMove,
  onRemove,
  onQuantityChange,
  copyText,
  openPage,
  onClose,
}: CardSheetProps) {
  const titleId = useId();
  const name = displayName(card, nameLanguage);
  const { imageUrl, unresolved } = resolveCardArt(card);
  const actions = cardActions(card, { nameLanguage, onMove, onRemove, onQuantityChange, copyText, openPage });
  const editableQuantity = onQuantityChange !== undefined && !isCommanderZone(card.zone);
  const otherName = nameLanguage === "pt" ? card.name : card.pageNamePt;

  function choose(action: CardAction) {
    action.run();
    onClose();
  }

  const listed = [actions.move, actions.links, actions.remove];

  return (
    <BottomSheet title={name} subtitle={otherName && otherName !== name ? otherName : undefined} onClose={onClose}>
      <figure className="lmde-sheet__art">
        {imageUrl ? (
          <img src={imageUrl} alt={name} className="lmde-sheet__img" />
        ) : (
          <div className={`lmde-sheet__placeholder${unresolved ? " lmde-sheet__placeholder--unresolved" : ""}`}>
            {unresolved ? "Imagem indisponível" : name}
          </div>
        )}
      </figure>

      {(card.enrichment?.typeLine || card.enrichment?.faceManaCosts || card.pageManaCostSymbols || card.enrichment?.manaCost) && (
        <div className="lmde-sheet__meta">
          {card.enrichment?.typeLine && <span className="lmde-sheet__type">{card.enrichment.typeLine}</span>}
          {card.enrichment?.faceManaCosts ? (
            <ManaCostIcons symbolGroups={card.enrichment.faceManaCosts} />
          ) : (
            <ManaCostIcons symbols={card.pageManaCostSymbols ?? card.enrichment?.manaCost} />
          )}
        </div>
      )}

      <div className="lmde-sheet__quantity">
        <span className="lmde-sheet__quantity-label" id={`${titleId}-qty`}>
          Quantidade
        </span>
        {editableQuantity ? (
          <div className="lmde-stepper" role="group" aria-labelledby={`${titleId}-qty`}>
            <button
              type="button"
              className="lmde-stepper__button"
              aria-label="Diminuir quantidade"
              disabled={card.quantity <= MIN_QUANTITY}
              onClick={() => onQuantityChange!(card.id, card.quantity - 1)}
            >
              −
            </button>
            <output className="lmde-stepper__value" aria-live="polite">
              {card.quantity}
            </output>
            <button
              type="button"
              className="lmde-stepper__button"
              aria-label="Aumentar quantidade"
              disabled={card.quantity >= MAX_QUANTITY}
              onClick={() => onQuantityChange!(card.id, card.quantity + 1)}
            >
              +
            </button>
          </div>
        ) : (
          <span className="lmde-stepper__value">{card.quantity}</span>
        )}
      </div>

      {listed.map(
        (group, i) =>
          group.length > 0 && (
            <ul key={i} className="lmde-sheet__actions">
              {group.map((action) => (
                <li key={action.label}>
                  <button
                    type="button"
                    className={`lmde-sheet__action${action.danger ? " lmde-sheet__action--danger" : ""}`}
                    disabled={action.disabled}
                    onClick={() => choose(action)}
                  >
                    {action.label}
                  </button>
                </li>
              ))}
            </ul>
          ),
      )}
    </BottomSheet>
  );
}
