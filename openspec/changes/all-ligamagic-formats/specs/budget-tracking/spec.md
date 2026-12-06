# Spec Delta

## ADDED Requirements

### Requirement: Budget applies only to budget formats
The budget total, its gauge and the over-budget card marks SHALL be shown only for a deck whose format has a budget cap: Commander 10 (R$10), Commander 250 (R$250), Commander 300 (R$300), Commander 500 (R$500) and Duel Commander 500 (R$500). Every budget format SHALL use the counting rules of this capability (Main Deck and Comandante Parceiro, basic lands excluded) against its own cap. Any other format SHALL show no budget gauge and no over-budget marks.

#### Scenario: Commander 250 deck
- **WHEN** the deck's format is Commander 250 and its counted total is R$260,00
- **THEN** the budget gauge shows the deck R$10,00 over its R$250 cap

#### Scenario: Modern deck
- **WHEN** the deck's format is Modern
- **THEN** no budget gauge is shown and no card is marked as over budget

## MODIFIED Requirements

### Requirement: Visual feedback when the R$500 cap is exceeded
The budget panel SHALL visually distinguish the state where the total is within the format's cap from the state where it exceeds the cap, and SHALL show the exact amount by which the cap is exceeded when over budget.

#### Scenario: Deck total is under R$500
- **WHEN** the deck's format is Commander 500 and the computed budget total is R$480.00
- **THEN** the budget panel shows a normal/in-budget visual state

#### Scenario: Deck total exceeds R$500
- **WHEN** the deck's format is Commander 500 and the computed budget total is R$540.00
- **THEN** the budget panel switches to an over-budget visual state and displays that the deck is R$40.00 over the cap
