# Spec Delta

## ADDED Requirements

### Requirement: Singleton only in singleton formats
The singleton rule (one copy of each non-basic card) SHALL apply only to singleton formats: those with a commander, Highlander and Canadian Highlander. In any other format, a captured card SHALL keep the quantity LigaMagic shows, every card SHALL have a quantity control, and adding a card already in the deck SHALL add one copy of it in that zone instead of being refused.

#### Scenario: Modern deck with four copies
- **WHEN** the user opens a Modern deck that LigaMagic shows with 4 Lightning Bolt
- **THEN** the deckbuilder shows 4 Lightning Bolt with a quantity control, and a save keeps 4

#### Scenario: Adding a card already in a Pauper deck
- **WHEN** the deck's format is Pauper and the user adds a card already in Main Deck to Main Deck from card search
- **THEN** that card's quantity in Main Deck goes up by one

#### Scenario: Adding a card already in a Commander deck
- **WHEN** the deck's format is Commander and the user adds a non-basic card already in the deck
- **THEN** the deck keeps its single copy and the user is told the card is already in the deck
