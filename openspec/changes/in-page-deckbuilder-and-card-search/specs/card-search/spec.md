# Spec Delta

## Purpose

Lets the user find a card with LigaMagic's own card search and add it to a deck zone from inside the deckbuilder, with the card's lowest LigaMagic price looked up once on add, one user-initiated request at a time.

## ADDED Requirements

### Requirement: Card search field is offered only on the user's own deck
The deckbuilder header SHALL show a card search field on a deck view page that LigaMagic lets the current user edit. On collection pages, and on deck pages LigaMagic doesn't let the current user edit (for example, a deck owned by someone else), the search field SHALL NOT be shown.

#### Scenario: User's own deck page
- **WHEN** the deckbuilder is shown over a deck page LigaMagic lets the current user edit
- **THEN** the card search field is visible in the deckbuilder header

#### Scenario: Collection page
- **WHEN** the deckbuilder is shown over a LigaMagic collection page
- **THEN** no card search field is shown

#### Scenario: Another user's deck
- **WHEN** the deckbuilder is shown over a deck page LigaMagic doesn't let the current user edit
- **THEN** no card search field is shown

### Requirement: Search returns LigaMagic's own card results
Typing in the search field SHALL return the card matches that LigaMagic's own site-wide search bar returns for that text in its Marketplace card search, including Portuguese and English names. Each result SHALL show the card's name and any edition or secondary name the search result itself provides.

#### Scenario: User types a Portuguese card name
- **WHEN** the user types "Anel Sol" in the search field
- **THEN** the results include the card LigaMagic's own search bar suggests for "Anel Sol", such as "Anel Solar" (Sol Ring)

#### Scenario: No matches
- **WHEN** LigaMagic's search returns no cards for the typed text
- **THEN** the results list shows a "nenhuma carta encontrada" message

### Requirement: Searches are paced by user input
A search request SHALL be sent only in response to the user typing, only once the text has at least 3 characters, and only after the user has paused typing for at least 250 ms. At most one search request SHALL be in flight per page: a newer search SHALL cancel the previous one. The extension SHALL NOT search on its own initiative, prefetch, or look up cards in bulk.

#### Scenario: User types quickly
- **WHEN** the user types "Lightning Bolt" continuously without pausing 250 ms between keystrokes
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
The user SHALL be able to add a search result to the Comandante, Comandante Parceiro, Main Deck, or Maybeboard zone. The card SHALL appear in that zone immediately, subject to the organizer's existing zone rules (commander cardinality, singleton quantity), and SHALL count as an unsaved change (see `ligamagic-deck-save`).

#### Scenario: User adds a card to the Main Deck
- **WHEN** the user picks a search result and chooses Main Deck
- **THEN** the card appears in the Main Deck zone at once and the deck shows unsaved changes

#### Scenario: Card already in the deck
- **WHEN** the user adds a non-basic card that is already in the deck
- **THEN** the deckbuilder keeps a single copy of it and tells the user the card was already in the deck

#### Scenario: Comandante zone already full
- **WHEN** the user adds a card to Comandante while that zone already holds its maximum
- **THEN** the card is not added and the organizer's existing zone-capacity message is shown

### Requirement: Added card's lowest price is looked up once
When a card is added through search, the extension SHALL look up that card's lowest LigaMagic price with one request to LigaMagic's own page for that card, and SHALL use it as the card's page price for budget totals. Artwork, type and mana cost SHALL come from the existing card-data-service enrichment. Until the price arrives, or if it can't be found, the card's price SHALL be unknown under budget-tracking's unknown-price rule.

#### Scenario: Price found
- **WHEN** the user adds a card whose LigaMagic page shows a lowest price of R$12,50
- **THEN** the card shows R$12,50 and the budget total includes it

#### Scenario: Price lookup pending or failed
- **WHEN** the user adds a card and its price lookup has not finished or found no price
- **THEN** the card's price is shown as unknown and the budget total is marked incomplete, never counting the card as R$0

#### Scenario: Removing and re-adding the same card
- **WHEN** the user re-adds a card whose price was already looked up on this page
- **THEN** the earlier price is reused without a new request

### Requirement: Blocks and verification challenges are surfaced, never bypassed
If LigaMagic answers a search or price lookup with an error, a rate limit, a block, or a verification challenge (such as a captcha), the extension SHALL stop sending requests and show a message asking the user to resolve it on LigaMagic's original page. The extension SHALL NOT retry automatically, solve or evade the challenge, or alter its requests to avoid detection.

#### Scenario: LigaMagic responds with a verification challenge
- **WHEN** a search request is answered with a verification challenge instead of results
- **THEN** no further request is sent, and the user sees a message with a control to show the original page so they can resolve it

#### Scenario: User resolves the challenge and searches again
- **WHEN** the user has resolved the challenge on the original page and types in the search field again
- **THEN** searching resumes under the normal pacing rules

### Requirement: Search failure does not affect the rest of the deckbuilder
If LigaMagic's search can't be recognized or used (for example, after LigaMagic changes its site), the search field SHALL show a visible "busca indisponível" notice. Every other deckbuilder feature, saving included, SHALL keep working.

#### Scenario: LigaMagic changed its search
- **WHEN** the extension cannot recognize the response of LigaMagic's search on a deck page that is otherwise captured correctly
- **THEN** the search field shows "busca indisponível", and the organizer, budget, legality, analytics, export and save keep working
