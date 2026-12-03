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
