import { useEffect, useId, useRef } from "react";
import { isCommanderZone, type DeckCard, type Zone } from "../../lib/deck/types";
import { displayName, type NameLanguage } from "../../lib/deck/display-name";
import { resolveCardArt } from "./card-art";
import { cardActions, type CardAction } from "./card-actions";
import { ManaCostIcons } from "./ManaCostIcons";
import { MAX_QUANTITY, MIN_QUANTITY } from "./QuantityField";
import { useSwipeToClose } from "../use-swipe-to-close";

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

const FOCUSABLE = "button:not(:disabled), [href], input, select, textarea, [tabindex]:not([tabindex='-1'])";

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
  const layerRef = useRef<HTMLDialogElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const name = displayName(card, nameLanguage);
  const { imageUrl, unresolved } = resolveCardArt(card);
  const actions = cardActions(card, { nameLanguage, onMove, onRemove, onQuantityChange, copyText, openPage });
  const editableQuantity = onQuantityChange !== undefined && !isCommanderZone(card.zone);
  const otherName = nameLanguage === "pt" ? card.name : card.pageNamePt;

  useSwipeToClose({ sheet: sheetRef, scroller: bodyRef, backdrop: backdropRef }, onClose);

  // A modal <dialog> opens in the browser's top layer, above everything on
  // the page: the deckbuilder's host is a stacking context kept below
  // LigaMagic's header (deckbuilder-host.ts), which would otherwise cover the
  // top of the sheet. Focus goes to the sheet, and back where it was on close.
  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : undefined;
    const layer = layerRef.current;
    if (layer && typeof layer.showModal === "function") {
      if (!layer.open) layer.showModal();
    } else {
      layer?.setAttribute("open", "");
    }
    closeRef.current?.focus();
    return () => previous?.focus();
  }, []);

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = Array.from(sheetRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = (event.currentTarget.getRootNode() as Document | ShadowRoot).activeElement;
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  function choose(action: CardAction) {
    action.run();
    onClose();
  }

  const listed = [actions.move, actions.links, actions.remove];

  return (
    <dialog
      ref={layerRef}
      className="lmde-sheet-layer"
      aria-labelledby={titleId}
      onCancel={(event) => {
        // Escape: closed through React state, not by the browser.
        event.preventDefault();
        onClose();
      }}
    >
      <div
        ref={backdropRef}
        className="lmde-sheet-backdrop"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        <div ref={sheetRef} className="lmde-sheet" onKeyDown={onKeyDown}>
          <div className="lmde-sheet__handle" aria-hidden="true" />
          <div className="lmde-sheet__header">
            <div className="lmde-sheet__heading">
              <h2 id={titleId} className="lmde-sheet__title">
                {name}
              </h2>
              {otherName && otherName !== name && <p className="lmde-sheet__subtitle">{otherName}</p>}
            </div>
            <button ref={closeRef} type="button" className="lmde-sheet__close" aria-label="Fechar" title="Fechar" onClick={onClose}>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
              </svg>
            </button>
          </div>

          <div ref={bodyRef} className="lmde-sheet__body">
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
          </div>
        </div>
      </div>
    </dialog>
  );
}
