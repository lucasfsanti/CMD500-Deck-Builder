# Spec Delta

## Purpose

Lets the user find a card and add it to their LigaMagic deck from inside the deckbuilder, using LigaMagic's own editor search and add-card action on the user's behalf, one user-initiated request at a time.

## ADDED Requirements

### Requirement: Card search field is offered only on editable decks
The deckbuilder header SHALL show a card search field when the page exposes LigaMagic's deck editor for that deck. On collection pages, and on deck pages where LigaMagic offers no editor (for example, a deck owned by someone else), the search field SHALL NOT be shown.

#### Scenario: User's own deck page
- **WHEN** the deckbuilder is shown over a deck page where LigaMagic's deck editor is available
- **THEN** the card search field is visible in the deckbuilder header

#### Scenario: Collection page
- **WHEN** the deckbuilder is shown over a LigaMagic collection page
- **THEN** no card search field is shown

#### Scenario: Another user's deck
- **WHEN** the deckbuilder is shown over a deck page where LigaMagic offers no deck editor
- **THEN** no card search field is shown

### Requirement: Search returns LigaMagic's own results
Typing in the search field SHALL return the same card matches LigaMagic's own editor search returns for that text. Each result SHALL show the card's name and SHALL show artwork and price only when LigaMagic's search result itself provides them, without any extra request to obtain them.

#### Scenario: User types a card name
- **WHEN** the user types "Sol Ring" in the search field
- **THEN** the results list shows the cards LigaMagic's own editor search returns for "Sol Ring"

#### Scenario: Search result has no price
- **WHEN** a result returned by LigaMagic's search carries no price
- **THEN** the result is shown without a price and no additional price lookup is made for it

#### Scenario: No matches
- **WHEN** LigaMagic's search returns no cards for the typed text
- **THEN** the results list shows a "nenhuma carta encontrada" message

### Requirement: Searches are paced by user input
A search request SHALL be sent only in response to the user typing, only once the text has at least 3 characters, and only after the user has paused typing for at least 300 ms. At most one search request SHALL be in flight per page: a newer search SHALL cancel the previous one. The extension SHALL NOT search on its own initiative, prefetch, or look up cards in bulk.

#### Scenario: User types quickly
- **WHEN** the user types "Lightning Bolt" continuously without pausing 300 ms between keystrokes
- **THEN** only one search request is sent, after the user stops typing

#### Scenario: Text is too short
- **WHEN** the search field contains fewer than 3 characters
- **THEN** no search request is sent

#### Scenario: User keeps typing while a search is running
- **WHEN** a search is in flight and the user changes the text and pauses again
- **THEN** the in-flight search is cancelled before the new one is sent

#### Scenario: Repeating a recent search
- **WHEN** the user searches for text already searched earlier on the same page
- **THEN** the earlier results are shown without sending a new request

### Requirement: User adds a search result to a chosen zone
The user SHALL be able to add a search result to the Main Deck, Comandante, Comandante Parceiro, or Maybeboard zone. The extension SHALL add the card through LigaMagic's own editor action, so the card is saved to the user's LigaMagic deck exactly as if the user had added it in LigaMagic's editor.

#### Scenario: User adds a card to the Main Deck
- **WHEN** the user picks a search result and chooses Main Deck
- **THEN** the card is added to the user's deck on LigaMagic, and reloading LigaMagic's page shows it in the deck

#### Scenario: LigaMagic's editor has no matching zone
- **WHEN** the user chooses a zone LigaMagic's editor cannot add to directly
- **THEN** that zone is not offered as a destination for the add

### Requirement: Added card appears in the deckbuilder with page-captured data
After LigaMagic confirms an add, the card SHALL appear in the chosen zone of the deckbuilder with its price, artwork and mana cost taken from the page capture, under the same rules as any captured card. Local edits already made in the deckbuilder SHALL be preserved.

#### Scenario: Card added after local edits
- **WHEN** the user has moved cards between zones locally, then adds a card through search
- **THEN** the new card appears in the chosen zone and every earlier local move is still in place

#### Scenario: Card already in the deck
- **WHEN** the user adds a non-basic card that is already in the deck
- **THEN** the deckbuilder still shows a single copy of it, per the singleton quantity rule, and tells the user the card was already in the deck

#### Scenario: Budget updates after an add
- **WHEN** a card added to the Main Deck is captured with a lowest price
- **THEN** the budget total includes that card's price

### Requirement: Blocks and verification challenges are surfaced, never bypassed
If LigaMagic answers a search or add with an error, a rate limit, a block, or a verification challenge (such as a captcha), the extension SHALL stop sending requests and show the user a message asking them to resolve it on LigaMagic's original page. The extension SHALL NOT retry automatically, solve or evade the challenge, or alter its requests to avoid detection.

#### Scenario: LigaMagic responds with a verification challenge
- **WHEN** a search request is answered with a verification challenge instead of results
- **THEN** no further search request is sent, and the user sees a message with a control to show the original page so they can resolve it

#### Scenario: User resolves the challenge and searches again
- **WHEN** the user has resolved the challenge on the original page and types in the search field again
- **THEN** searching resumes under the normal pacing rules

#### Scenario: Add fails
- **WHEN** LigaMagic rejects or fails an add
- **THEN** the card is not shown as added in the deckbuilder, and the user sees a message saying the card could not be added

### Requirement: Search failure does not affect the rest of the deckbuilder
If LigaMagic's editor search or add can't be recognized or used (for example, after LigaMagic changes its site), the search field SHALL show a visible "busca indisponível" notice. Every other deckbuilder feature SHALL keep working.

#### Scenario: LigaMagic changed its editor
- **WHEN** the extension cannot recognize LigaMagic's editor search on a deck page that is otherwise captured correctly
- **THEN** the search field shows "busca indisponível", and the organizer, budget, legality, analytics and export keep working with the captured deck
