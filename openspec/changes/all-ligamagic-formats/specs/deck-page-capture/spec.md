# Spec Delta

## MODIFIED Requirements

### Requirement: Initial decklist capture from page HTML
On activation, the extension SHALL parse the page DOM to extract, for every card currently listed: the card's canonical English name, the card's Portuguese display name as shown by LigaMagic's own page text, quantity, assigned zone (Comandante, Comandante Parceiro, Main Deck, Sideboard or Maybeboard), the card's lowest LigaMagic price as shown on the page, the card's artwork image when the page itself embeds one for that card, and the card's mana cost when the page itself shows one for that card, resolved from the page's own mana-symbol icon markup, including two-color hybrid mana symbols. A card the page places under a Sideboard header, including its type subheaders, SHALL be captured into the Sideboard zone.

#### Scenario: Deck with cards in multiple zones
- **WHEN** the open LigaMagic deck contains cards in Comandante, Main Deck, and Maybeboard
- **THEN** the extension's internal state contains one entry per distinct card per zone with correct English name, Portuguese name, quantity, and lowest price

#### Scenario: Deck has cards under a Sideboard header
- **WHEN** the open LigaMagic deck page has cards listed under a Sideboard header and others under a Maybeboard header
- **THEN** the extension captures the first into the Sideboard zone and the second into the Maybeboard zone

#### Scenario: Card name appears in the page but price is not shown
- **WHEN** a card entry in the page HTML has no visible lowest-price value
- **THEN** the extension marks that card's price as unknown rather than assuming zero, and does not silently include it in budget totals as R$0

## REMOVED Requirements

### Requirement: Sideboard origin is recorded
**Reason**: Sideboard is now its own zone, so a card's zone already says where it goes on save.
**Migration**: None; cards under LigaMagic's Sideboard are captured into the Sideboard zone.
