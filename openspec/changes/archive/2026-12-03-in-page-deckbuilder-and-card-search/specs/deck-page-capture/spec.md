# Spec Delta

## MODIFIED Requirements

### Requirement: Extension activates only on LigaMagic deck/collection pages
The extension SHALL detect whether the active tab is a LigaMagic deck editor page or a LigaMagic collection page, and SHALL remain inactive (no capture performed) on any other page. On a matching page, the extension SHALL capture data and SHALL host the deckbuilder view on that page (see `in-page-deckbuilder`).

#### Scenario: User opens a LigaMagic deck page
- **WHEN** the user navigates to a LigaMagic URL that renders a deck editor
- **THEN** the extension activates, begins capturing the page's data, and hosts the deckbuilder view on the page

#### Scenario: User opens a LigaMagic collection page
- **WHEN** the user navigates to a LigaMagic URL that renders a collection view
- **THEN** the extension activates, begins capturing the page's data, and hosts the deckbuilder view on the page

#### Scenario: User is on an unrelated page
- **WHEN** the active tab is not a LigaMagic deck or collection page
- **THEN** the extension performs no scraping and shows no UI

## ADDED Requirements

### Requirement: Sideboard origin is recorded
A card captured into the Maybeboard zone from under a LigaMagic Sideboard header SHALL be marked as coming from LigaMagic's Sideboard, so a later save can return it there (see `ligamagic-deck-save`). A card captured from LigaMagic's own maybeboard SHALL NOT carry that mark.

#### Scenario: Deck has cards under a Sideboard header and a Maybe header
- **WHEN** the open LigaMagic deck page lists one card under a Sideboard header and another under a Maybeboard header
- **THEN** both are captured into the Maybeboard zone, and only the first is marked as coming from LigaMagic's Sideboard
