# Spec Delta

## REMOVED Requirements

### Requirement: Extension activates only on LigaMagic deck/collection pages
**Reason**: The extension now runs only on deck view pages; collection pages and the deck list no longer get the deckbuilder.
**Migration**: Use LigaMagic's own collection page. Replaced by "Extension activates only on LigaMagic deck pages".

## ADDED Requirements

### Requirement: Extension activates only on LigaMagic deck pages
The extension SHALL detect whether the active tab is a LigaMagic deck view page, whose URL has `view=dks/deck` exactly, and SHALL remain inactive (no capture performed) on any other page, including the deck list (`view=dks/decks`) and collection pages. On a deck view page, the extension SHALL capture data and SHALL host the deckbuilder view on that page (see `in-page-deckbuilder`). LigaMagic's deck editor (`view=dks/editar`) is touched only to complete a save the user started (see `ligamagic-deck-save`).

#### Scenario: User opens a LigaMagic deck page
- **WHEN** the user navigates to `https://www.ligamagic.com.br/?view=dks/deck&id=<n>`
- **THEN** the extension activates, begins capturing the page's data, and hosts the deckbuilder view on the page

#### Scenario: User opens the deck list
- **WHEN** the user navigates to `https://www.ligamagic.com.br/?view=dks/decks&…`
- **THEN** the extension performs no scraping and shows no UI

#### Scenario: User opens a collection page
- **WHEN** the user navigates to a LigaMagic collection page
- **THEN** the extension performs no scraping and shows no UI

#### Scenario: User is on an unrelated page
- **WHEN** the active tab is not a LigaMagic deck view page
- **THEN** the extension performs no scraping and shows no UI
