# card-search Specification

## Purpose

Lets the user find a card with LigaMagic's own card search and add it to a deck zone from inside the deckbuilder, with the card's lowest LigaMagic price looked up once on add, one user-initiated request at a time.

## Requirements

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
Typing in the search field SHALL return the card matches that LigaMagic's own site-wide search bar returns for that text in its Marketplace card search, including Portuguese and English names. Products that the same search returns, such as playmats and deck boxes, SHALL NOT be shown. Each result SHALL show the card's name and any secondary name the search result itself provides.

#### Scenario: User types a Portuguese card name
- **WHEN** the user types "Anel Sol" in the search field
- **THEN** the results include the card LigaMagic's own search bar suggests for "Anel Sol", such as "Anel Solar" (Sol Ring)

#### Scenario: Search also matches products
- **WHEN** LigaMagic's search returns both cards and products for the typed text, such as "Anel Solar" and a "Sol Ring" playmat
- **THEN** only the cards are listed

#### Scenario: Search also matches Art Cards
- **WHEN** LigaMagic's search returns Art Cards for the typed text, such as "Anel Solar (Art Card)"
- **THEN** the Art Cards are not listed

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

### Requirement: Added card's price is looked up once
When a card other than a basic land is added through search, the extension SHALL look up its price with one request to the card's own LigaMagic card page and use the result as the card's page price for budget totals. Artwork, type and mana cost SHALL come from the existing card-data-service enrichment. Until the price arrives, or if it can't be found, the card's price SHALL be unknown under budget-tracking's unknown-price rule.

#### Scenario: Price found
- **WHEN** the user adds a card whose lowest valid LigaMagic price is R$6,84
- **THEN** the card shows R$6,84 and the budget total includes it

#### Scenario: Price lookup pending or failed
- **WHEN** the user adds a card and its price lookup has not finished or found no price
- **THEN** the card's price is shown as unknown and the budget total is marked incomplete, never counting the card as R$0

#### Scenario: Removing and re-adding the same card
- **WHEN** the user re-adds a card whose price was already looked up on this page
- **THEN** the earlier price is reused without a new request

#### Scenario: Basic land added
- **WHEN** the user adds a basic land, such as Island or Wastes, which budget-tracking already excludes from the total
- **THEN** no price request is sent

### Requirement: Added card's price covers every version of the card
The looked-up price SHALL be the lowest across all of the card's editions and all of its LigaMagic variants, including copies sold under another name. Art Cards and different cards that share a name SHALL NOT count.

#### Scenario: Card printed in many editions and variants
- **WHEN** the user adds Sol Ring, which LigaMagic sells under a base entry with many editions plus separately named variants such as "Sol Ring (#249)" and "Sol Ring (Lorwyn)"
- **THEN** the price shown is the lowest across the base entry and every variant

#### Scenario: Card reprinted under another name
- **WHEN** the user adds Winota, Joiner of Forces, and LigaMagic sells a cheaper copy of the same card as Bartz Klauser
- **THEN** the price shown is Bartz Klauser's price

#### Scenario: Art Card is cheaper
- **WHEN** an Art Card such as "Sol Ring (Art Card)" has a lower price than any playable version
- **THEN** the Art Card's price is ignored

#### Scenario: Different card shares the name
- **WHEN** the user adds Brainstorm, and LigaMagic also sells "Harmonized Trio // Brainstorm", a different card with a face named Brainstorm, at a lower price
- **THEN** that card's price is ignored

### Requirement: Added card's price counts only valid printings with offers
A printing SHALL count toward the price only if its edition is valid for tournament play and it currently has at least one offer on LigaMagic. Invalid editions include World Championship Decks, Collector's Edition and MTGO-only sets.

#### Scenario: Invalid edition is cheaper
- **WHEN** the user adds Force of Will, whose World Championship Decks printings (from R$89,90) are cheaper than any valid printing (R$326,60, Alliances)
- **THEN** the WCD printings' prices are ignored and the price shown is R$326,60

#### Scenario: Edition has a price but no offers
- **WHEN** LigaMagic shows a lowest price for a printing that currently has no offer, such as Brainstorm's MTGO Masters Edition II at R$2,90
- **THEN** that printing's price is ignored

#### Scenario: Card has no offers
- **WHEN** the user adds a card and none of its valid printings has an offer on LigaMagic
- **THEN** the card's price is shown as unknown, never as R$0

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
