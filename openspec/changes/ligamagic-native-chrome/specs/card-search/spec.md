# Spec Delta

## ADDED Requirements

### Requirement: Search field shows what the deck already holds
The card search field in the deck bar SHALL read "Procure e adicione cartas ao deck" and SHALL be the widest control in the deck bar. Each search result SHALL show, for every zone already holding that card (by English or Portuguese name), how many copies that zone holds, for example "1× no Main Deck" and "2× no Maybeboard". A result the deck doesn't hold SHALL show no such note.

#### Scenario: Result already in the deck
- **WHEN** the user searches for a card the deck holds once in Main Deck and twice in Maybeboard
- **THEN** that result shows "1× no Main Deck" and "2× no Maybeboard"

#### Scenario: Result not in the deck
- **WHEN** a search result is a card the deck doesn't hold
- **THEN** the result shows only its name, details and the add controls

## MODIFIED Requirements

### Requirement: Card search field is offered only on the user's own deck
The deck bar SHALL show a card search field on a deck view page that LigaMagic lets the current user edit. On deck pages LigaMagic doesn't let the current user edit (for example, a deck owned by someone else), the search field SHALL NOT be shown.

#### Scenario: User's own deck page
- **WHEN** the deckbuilder is shown on a deck page LigaMagic lets the current user edit
- **THEN** the card search field is visible in the deck bar

#### Scenario: Another user's deck
- **WHEN** the deckbuilder is shown on a deck page LigaMagic doesn't let the current user edit
- **THEN** no card search field is shown

### Requirement: Search failure does not affect the rest of the deckbuilder
If LigaMagic's search can't be recognized or used (for example, after LigaMagic changes its site), the search field SHALL show a visible "busca indisponível" notice. Every other deckbuilder feature, saving included, SHALL keep working.

#### Scenario: LigaMagic changed its search
- **WHEN** the extension cannot recognize the response of LigaMagic's search on a deck page that is otherwise captured correctly
- **THEN** the search field shows "busca indisponível", and the organizer, budget, legality, analytics and save keep working
