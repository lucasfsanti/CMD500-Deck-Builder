# Spec Delta

## MODIFIED Requirements

### Requirement: View-mode toggle between List and Visual
The deckbuilder view SHALL offer a single control that switches the deck view between List (the existing name/quantity/price rows) and Visual (artwork thumbnails), applying to every zone at once: Comandante, Companheiro (Comandante Parceiro), Main Deck and Maybeboard. List SHALL remain the default view mode. The commander's artwork is shown in the side preview (see "Side card preview"), so the Comandante zones no longer have a Visual form of their own.

#### Scenario: User switches to Visual view
- **WHEN** the user switches the view mode to Visual
- **THEN** every zone re-renders showing each card's artwork instead of a name-only row

#### Scenario: User switches back to List view
- **WHEN** the user switches the view mode from Visual back to List
- **THEN** every zone re-renders in the original name/quantity/price row form

### Requirement: Visual view shows artwork with identifying and pricing information
Each card in Visual view SHALL show its artwork, and — for basic lands — its editable quantity stepper in place of a price; every other card SHALL show its price (or unresolved-price indication) instead, matching the same underlying data List view shows. Tiles SHALL NOT show a visible name caption, relying on artwork alone for recognition — the name remains available as the artwork's accessible (alt) text.

#### Scenario: Card is shown in Visual view
- **WHEN** a card renders as a Visual-mode tile in any zone
- **THEN** its artwork is visible on the tile, with no visible name caption, and it shows either its price or — if it is a basic land — its editable quantity stepper, but never both

#### Scenario: Non-basic card is shown in Visual view
- **WHEN** a non-basic card renders in Visual view
- **THEN** its artwork and price are visible on the tile, with no quantity field and no name caption

## REMOVED Requirements

### Requirement: List view artwork hover preview
**Reason**: The floating preview at the pointer is replaced by a fixed side preview, after Moxfield's deck view.
**Migration**: See "Side card preview".

## ADDED Requirements

### Requirement: Side card preview
The deckbuilder SHALL show, in a side column to the left of the deck list, the artwork of the card the pointer is on, in List and Visual view and in every zone, using the same artwork resolution as Visual view (captured page artwork, falling back to Scryfall enrichment). The preview SHALL render at 251×350px, Moxfield's preview size, with a card's rounded corners. It SHALL keep showing the last card hovered after the pointer leaves it. Before any card is hovered, or when the hovered card leaves the deck, it SHALL show the Comandante (or, without one, the Companheiro, then the first Main Deck card). No floating preview SHALL appear at the pointer.

#### Scenario: Deck opens
- **WHEN** the deckbuilder shows a deck with a Comandante and no card has been hovered
- **THEN** the side preview shows the Comandante's artwork

#### Scenario: User hovers a card
- **WHEN** the pointer enters a card row or tile in any zone
- **THEN** the side preview shows that card's artwork at 251×350px, and nothing appears at the pointer

#### Scenario: User moves the pointer off the card
- **WHEN** the pointer leaves the card it was on
- **THEN** the side preview keeps showing that card

#### Scenario: Hovered card's artwork cannot be resolved
- **WHEN** the pointer is on a card whose artwork cannot be resolved from either captured page data or Scryfall enrichment
- **THEN** the side preview shows the card's name in the same placeholder treatment Visual view uses, rather than a broken image
