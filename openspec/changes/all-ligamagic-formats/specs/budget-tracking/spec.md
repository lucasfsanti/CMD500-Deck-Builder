# Spec Delta

## ADDED Requirements

### Requirement: Budget applies only to budget formats
The budget gauge and the over-budget card marks SHALL be shown only for a deck whose format has a budget cap: Commander 10 (R$10), Commander 250 (R$250), Commander 300 (R$300), Commander 500 (R$500) and Duel Commander 500 (R$500). Every budget format SHALL use the counting rules of this capability against its own cap. For any other format the footer SHALL show the deck's total value instead, unvalidated: the sum of the lowest LigaMagic price of every card in Comandante, Comandante Parceiro, Main Deck and Sideboard, basic lands included and Maybeboard excluded, with no cap, no over-budget state and no over-budget marks, and with the count of cards missing a price when there are any.

#### Scenario: Commander 250 deck
- **WHEN** the deck's format is Commander 250 and its counted total is R$260,00
- **THEN** the budget gauge shows the deck R$10,00 over its R$250 cap

#### Scenario: Modern deck
- **WHEN** the deck's format is Modern
- **THEN** the footer shows the deck's total value labeled "valor total", with no cap and no over-budget state, and no card is marked as over budget

## MODIFIED Requirements

### Requirement: Only Main Deck and Comandante Parceiro count toward budget
The total budget calculation SHALL count only cards in the Main Deck, Comandante Parceiro (partner commander) and Sideboard zones. The primary Comandante zone SHALL remain exempt, and Maybeboard SHALL NOT contribute to the total, since it is not part of the submitted decklist. Basic lands (Plains, Island, Swamp, Mountain, Forest, and Wastes, including their alternate-art printings) SHALL be excluded from every zone counted toward budget.

#### Scenario: Deck includes a commander and several basic lands in Main Deck
- **WHEN** the budget is computed for a deck with a priced commander and 20 basic lands in Main Deck
- **THEN** neither the commander's price nor the basic lands' prices contribute to the displayed total

#### Scenario: Deck has priced cards in Sideboard and Maybeboard
- **WHEN** the budget is computed for a deck with priced cards in Sideboard and in Maybeboard, in addition to Main Deck
- **THEN** the Sideboard cards' prices contribute to the displayed total and the Maybeboard cards' prices do not

#### Scenario: Deck has a partner commander in Comandante Parceiro
- **WHEN** the budget is computed for a deck with a priced card in the Comandante Parceiro zone
- **THEN** that card's price contributes to the displayed total, unlike the primary Comandante

### Requirement: Visual feedback when the R$500 cap is exceeded
The budget panel SHALL visually distinguish the state where the total is within the format's cap from the state where it exceeds the cap, and SHALL show the exact amount by which the cap is exceeded when over budget.

#### Scenario: Deck total is under R$500
- **WHEN** the deck's format is Commander 500 and the computed budget total is R$480.00
- **THEN** the budget panel shows a normal/in-budget visual state

#### Scenario: Deck total exceeds R$500
- **WHEN** the deck's format is Commander 500 and the computed budget total is R$540.00
- **THEN** the budget panel switches to an over-budget visual state and displays that the deck is R$40.00 over the cap
