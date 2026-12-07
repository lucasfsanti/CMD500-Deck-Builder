# ligamagic-deck-save Specification

## Purpose

Saves the deck as organized in the deckbuilder to the user's real LigaMagic deck, through LigaMagic's own deck editor page, save button and validation, so changes made in LigaMagic Deckbuilder Enhancer don't have to be exported and pasted back by hand.

## Requirements

### Requirement: Unsaved changes are tracked and shown
The deckbuilder SHALL track whether its deck differs from the deck as last captured from LigaMagic. Adds, moves between zones, quantity changes and removals SHALL each count. Manual price edits SHALL NOT count, since LigaMagic has no field for them. While changes are unsaved, the header SHALL show an unsaved-changes indicator.

#### Scenario: User moves a card
- **WHEN** the user drags a card from Maybeboard to Main Deck
- **THEN** the header shows that there are unsaved changes

#### Scenario: Freshly loaded deck
- **WHEN** the deckbuilder has just captured the deck and the user has made no edit
- **THEN** no unsaved-changes indicator is shown

### Requirement: Manual prices survive a save
A manual price the user set on a card (see deck-organizer) SHALL still apply to that card after a successful save, matched by card name, since the save itself does not store it on LigaMagic.

#### Scenario: User saves a deck with a manually priced card
- **WHEN** the user has set a manual price on a Main Deck card and saves
- **THEN** after the deck reloads from LigaMagic, that card still shows the manual price

### Requirement: Leaving with unsaved changes asks for confirmation
While the deck has unsaved changes, navigating away from or closing the deck page SHALL trigger the browser's leave-page confirmation, except during a save the user started.

#### Scenario: User closes the tab with unsaved changes
- **WHEN** the deck has unsaved changes and the user closes the tab
- **THEN** the browser asks for confirmation before leaving

### Requirement: Save writes the deck through LigaMagic's own editor
A "Salvar no LigaMagic" control SHALL be offered whenever the card search is offered (see `card-search`). Saving SHALL open LigaMagic's own editor page for that deck in the same tab, replace its commander, partner commander, main deck, sideboard and maybeboard lists with the deckbuilder's deck, and submit with LigaMagic's own save button, so LigaMagic's own validation runs. Every other field on that page SHALL keep the value LigaMagic loaded.

#### Scenario: User saves after adding a card
- **WHEN** the user has added a card to Main Deck and clicks "Salvar no LigaMagic"
- **THEN** LigaMagic saves the deck through its editor, returns to the deck page, and the deckbuilder shows the deck as LigaMagic now has it, including the added card, with no unsaved-changes indicator

#### Scenario: Fields LigaMagic Deckbuilder Enhancer doesn't manage
- **WHEN** the deck has a name, description, format, privacy setting and cover card on LigaMagic, and the user saves from the deckbuilder
- **THEN** each of those fields is unchanged on LigaMagic after the save

#### Scenario: Save is in progress
- **WHEN** the save is running on LigaMagic's editor page
- **THEN** the page shows a LigaMagic Deckbuilder Enhancer "Salvando no LigaMagic…" notice covering the editor, so the user does not edit LigaMagic's form at the same time

### Requirement: Saved lists match LigaMagic's zones
The commander SHALL be saved in LigaMagic's commander field and the partner in its partner field. Main Deck cards SHALL go to the main list. Maybeboard cards that were captured from LigaMagic's Sideboard SHALL go back to the Sideboard list, and all other Maybeboard cards to the maybeboard list. Each line SHALL use the same `<quantity> <card name>` format as the LigaMagic-import export.

#### Scenario: Deck with Sideboard cards on LigaMagic
- **WHEN** the captured deck had cards under LigaMagic's Sideboard and the user saves without moving them
- **THEN** those cards are still in LigaMagic's Sideboard after the save, not in its maybeboard

#### Scenario: User moves a Sideboard card to the Main Deck
- **WHEN** the user moves a card captured from Sideboard into Main Deck and saves
- **THEN** LigaMagic has that card in its main list and no longer in its Sideboard

### Requirement: Rejected or interrupted saves keep the user's work
If LigaMagic's editor rejects the deck (for example, an unrecognized card name), shows an error or verification challenge, or the save doesn't finish, the extension SHALL leave LigaMagic's editor visible with LigaMagic's own messages, SHALL NOT retry or bypass anything, and SHALL offer a "Voltar ao LigaMagic Deckbuilder Enhancer" control that returns to the deck page with the deckbuilder showing the unsaved deck as it was before the save.

#### Scenario: LigaMagic rejects a card name
- **WHEN** the user saves and LigaMagic's validation flags a line in the main list
- **THEN** LigaMagic's editor stays visible with its own error marking, and "Voltar ao LigaMagic Deckbuilder Enhancer" restores the deckbuilder with the user's unsaved deck

#### Scenario: Pending save expires
- **WHEN** the user opens LigaMagic's editor page for a deck more than 2 minutes after starting a save for it that never ran
- **THEN** the extension doesn't touch the editor, and the stale save is discarded

### Requirement: The editor page is only touched for a save the user started
On LigaMagic's deck editor page, the extension SHALL act only when the user started a save for that same deck from the deckbuilder in the same tab within the last 2 minutes. Otherwise, the editor page SHALL show no extension UI and SHALL NOT be changed.

#### Scenario: User opens the editor directly
- **WHEN** the user opens LigaMagic's editor page for a deck without starting a save from the deckbuilder
- **THEN** the editor page is left exactly as LigaMagic renders it
