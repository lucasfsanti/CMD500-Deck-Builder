import type { DeckCard } from "../../lib/deck/types";
import { displayName, type NameLanguage } from "../../lib/deck/display-name";
import { resolveCardArt } from "./card-art";

export interface CardPreviewProps {
  /** The card to show: the one under the pointer, or a default (the commander). */
  card?: DeckCard;
  nameLanguage?: NameLanguage;
}

/**
 * The side column's card image, Moxfield-style: the card the pointer is on,
 * at Moxfield's preview size (251×350, a card's own proportions). It stays
 * on the last card hovered, so it can be read after the pointer leaves.
 */
export function CardPreview({ card, nameLanguage = "en" }: CardPreviewProps) {
  if (!card) {
    return (
      <figure className="c500-preview" aria-label="Pré-visualização da carta">
        <div className="c500-preview__placeholder">Passe o mouse sobre uma carta para vê-la aqui.</div>
      </figure>
    );
  }
  const { imageUrl, unresolved } = resolveCardArt(card);
  const name = displayName(card, nameLanguage);
  return (
    <figure className="c500-preview" aria-label="Pré-visualização da carta" data-card-id={card.id}>
      {imageUrl ? (
        <img src={imageUrl} alt={name} className="c500-preview__img" />
      ) : (
        <div className={`c500-preview__placeholder${unresolved ? " c500-preview__placeholder--unresolved" : ""}`}>
          {name}
        </div>
      )}
    </figure>
  );
}
