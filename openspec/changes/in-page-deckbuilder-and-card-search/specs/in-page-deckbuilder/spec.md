# Spec Delta

## Purpose

Hosts the full deckbuilder directly over the LigaMagic deck or collection page at full viewport size, so the user works in a single tab whose page is always the live data source, and can switch back to LigaMagic's own page at any time.

## ADDED Requirements

### Requirement: Deckbuilder renders over a matching LigaMagic page
On a LigaMagic deck or collection page, the extension SHALL render the deckbuilder view over the page, covering the full viewport, with all deck management features (zones, drag-and-drop, budget, legality, export, visual view, analytics) available there. The extension SHALL NOT render the deckbuilder on any other page.

#### Scenario: User opens a LigaMagic deck page
- **WHEN** the user navigates to a LigaMagic deck page and the remembered view choice is the deckbuilder
- **THEN** the deckbuilder view appears over the page, covering the full viewport, showing that deck

#### Scenario: User opens an unrelated LigaMagic page
- **WHEN** the user navigates to a LigaMagic page that is neither a deck nor a collection page
- **THEN** no deckbuilder view and no extension UI appear on the page

### Requirement: LigaMagic's page keeps working underneath the deckbuilder
While the deckbuilder view is shown, LigaMagic's own page SHALL remain loaded and functional underneath it, so its content keeps being captured and its editor remains usable. Neither LigaMagic's page styles nor the deckbuilder's styles SHALL alter the other's appearance.

#### Scenario: Page data reloads while the deckbuilder is shown
- **WHEN** LigaMagic's page finishes an asynchronous reload of the deck while the deckbuilder view is shown
- **THEN** the deckbuilder reflects the new capture, per deck-page-capture's sync requirement, without the user leaving the deckbuilder

#### Scenario: LigaMagic page styles are present
- **WHEN** the deckbuilder view is shown over a LigaMagic page with its own global stylesheets loaded
- **THEN** the deckbuilder renders with its own theme, fonts and layout, identical to how it renders without LigaMagic's styles

### Requirement: User can switch between the deckbuilder and the original page
The deckbuilder header SHALL provide a "Ver página original" control that hides the deckbuilder and reveals LigaMagic's own page without reloading it. While the original page is shown, the extension SHALL offer a visible way to return to the deckbuilder. Switching in either direction SHALL keep the deckbuilder's working copy of the deck, including local edits.

#### Scenario: User switches to the original page and back
- **WHEN** the user has made a local edit in the deckbuilder, clicks "Ver página original", then returns to the deckbuilder
- **THEN** LigaMagic's page is shown without reloading in between, and on return the deckbuilder shows the deck including the earlier local edit

### Requirement: Toolbar icon toggles the deckbuilder on a matching page
Clicking the extension's toolbar icon while the active tab is a LigaMagic deck or collection page SHALL switch that tab between the deckbuilder view and the original page. On any other page, clicking the toolbar icon SHALL have no effect.

#### Scenario: User clicks the toolbar icon on a deck page showing the deckbuilder
- **WHEN** the deckbuilder view is shown and the user clicks the toolbar icon
- **THEN** the deckbuilder hides and LigaMagic's original page is shown

#### Scenario: User clicks the toolbar icon on an unrelated page
- **WHEN** the active tab is not a LigaMagic deck or collection page and the user clicks the toolbar icon
- **THEN** nothing on the page changes and no new tab opens

### Requirement: View choice is remembered
The user's latest choice between the deckbuilder view and the original page SHALL be persisted and SHALL apply the next time any LigaMagic deck or collection page opens. When no choice has been stored yet, the deckbuilder view SHALL be shown.

#### Scenario: First visit with no stored choice
- **WHEN** the user opens a LigaMagic deck page and no view choice has ever been stored
- **THEN** the deckbuilder view is shown

#### Scenario: User previously chose the original page
- **WHEN** the user switched to the original page, then later opens a different LigaMagic deck page
- **THEN** the original page is shown, with the visible control to open the deckbuilder

### Requirement: Each page's deckbuilder is scoped to that page's deck
When several LigaMagic deck pages are open in different tabs, each tab's deckbuilder SHALL show only its own page's deck, with no data shared between them other than global preferences (theme, name language, view choice).

#### Scenario: Two deck pages open at once
- **WHEN** the user has two different LigaMagic deck pages open in two tabs
- **THEN** each tab's deckbuilder shows only that tab's deck, and edits in one do not appear in the other
