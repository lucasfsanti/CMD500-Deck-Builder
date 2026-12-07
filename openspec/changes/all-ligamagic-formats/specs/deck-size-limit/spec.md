# Spec Delta

## ADDED Requirements

### Requirement: Card count applies only to formats with a commander
The card-count gauge and its over-limit warning SHALL be shown only for a deck whose format is built around a commander, with that format's limit (deck size minus the primary commander): 99 for Commander, Commander 10, 250, 300 and 500, Duel Commander, Duel Commander 500, Leviathan Commander, Historic Brawl and Competitive Brawl; 59 for Brawl and Oathbreaker; 49 for Tiny Leaders. For any other format the footer SHALL show the deck's card total instead, unvalidated: the summed quantity of Comandante, Comandante Parceiro and Main Deck (Sideboard and Maybeboard excluded), with no limit and no over-limit state.

#### Scenario: Brawl deck
- **WHEN** the deck's format is Brawl and Main Deck plus Comandante Parceiro hold 62 cards
- **THEN** the card-count gauge shows 62 of 59 and the deck 3 cards over the limit

#### Scenario: Standard deck
- **WHEN** the deck's format is Standard and Main Deck holds 62 cards
- **THEN** the footer shows "62 cartas", with no limit and no over-limit state

## MODIFIED Requirements

### Requirement: Visual feedback when the 99-card cap is exceeded
The deckbuilder SHALL visually distinguish the state where the counted card total is at or under the format's limit from the state where it exceeds it, and SHALL show the exact amount by which the limit is exceeded when over, in a visual style consistent with the existing over-budget indicator.

#### Scenario: Counted card total is at or under 99
- **WHEN** the deck's format is Commander and the counted card total is 99 or fewer
- **THEN** the deckbuilder shows a normal, within-limit visual state

#### Scenario: Counted card total exceeds 99
- **WHEN** the deck's format is Commander and the counted card total is 105
- **THEN** the deckbuilder switches to an over-limit visual state and displays that the deck is 6 cards over the limit
