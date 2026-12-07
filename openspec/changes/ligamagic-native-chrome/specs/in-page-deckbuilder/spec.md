# Spec Delta

## MODIFIED Requirements

### Requirement: Deckbuilder renders over a matching LigaMagic page
On a LigaMagic deck view page (`?view=dks/deck`), the extension SHALL render the deckbuilder view in place of LigaMagic's page content, below LigaMagic's own site header, with all deck management features (zones, drag-and-drop, budget, legality, visual view, analytics) available there. LigaMagic's content SHALL be hidden while the deckbuilder is shown but SHALL stay loaded, and the page SHALL scroll normally. The extension SHALL NOT render the deckbuilder on any other page, including LigaMagic's deck list (`?view=dks/decks`) and collection pages. The deckbuilder SHALL have no footer of its own.

#### Scenario: User opens a LigaMagic deck page
- **WHEN** the user navigates to a LigaMagic deck view page and the remembered view choice is the deckbuilder
- **THEN** LigaMagic's site header is shown as usual, and below it the deckbuilder shows that deck in place of LigaMagic's deck content

#### Scenario: User opens LigaMagic's deck list
- **WHEN** the user navigates to `?view=dks/decks`
- **THEN** no deckbuilder view and no extension UI appear on the page

#### Scenario: User opens an unrelated LigaMagic page
- **WHEN** the user navigates to a LigaMagic page that is not a deck view page, such as a collection page, and no save is pending for it
- **THEN** no deckbuilder view and no extension UI appear on the page

### Requirement: User can switch between the deckbuilder and the original page
The deckbuilder SHALL provide a "Ver página original" button at the right end of its fixed footer, in the bottom-right corner of the viewport, that hides the deckbuilder and shows LigaMagic's own page content again without reloading it. While the original page is shown, a floating "Deckbuilder Enhancer" button in the same bottom-right position SHALL return to the deckbuilder, so the control never moves when switching. Switching in either direction SHALL keep the deckbuilder's working copy of the deck, including unsaved edits.

#### Scenario: User switches to the original page and back
- **WHEN** the user has made an unsaved edit in the deckbuilder, clicks "Ver página original", then clicks "Deckbuilder Enhancer"
- **THEN** LigaMagic's page is shown without reloading in between, and on return the deckbuilder shows the deck including the earlier edit

#### Scenario: Both buttons sit in the same spot
- **WHEN** the deckbuilder is shown, and then the original page is shown
- **THEN** "Ver página original" and then "Deckbuilder Enhancer" appear at the same bottom-right position

### Requirement: View choice is remembered
The user's latest choice between the deckbuilder view and the original page SHALL be persisted and SHALL apply the next time any LigaMagic deck view page opens. When no choice has been stored yet, the deckbuilder view SHALL be shown.

#### Scenario: First visit with no stored choice
- **WHEN** the user opens a LigaMagic deck page and no view choice has ever been stored
- **THEN** the deckbuilder view is shown

#### Scenario: User previously chose the original page
- **WHEN** the user switched to the original page, then later opens a different LigaMagic deck page
- **THEN** the original page is shown, with the floating "Deckbuilder Enhancer" button

## ADDED Requirements

### Requirement: LigaMagic's header, deck menu and dialogs stay available
While the deckbuilder is shown, LigaMagic's site header SHALL stay visible and unchanged in behavior: its search, account, notifications, private messages, cart and main menu SHALL work as on LigaMagic's own page, and their dropdowns SHALL open over the deckbuilder. The deckbuilder SHALL offer LigaMagic's deck menu with every entry LigaMagic shows for that deck, in LigaMagic's order and with its submenus, and activating an entry SHALL perform LigaMagic's own action. Dialogs LigaMagic opens SHALL appear over the deckbuilder.

#### Scenario: User opens the account menu while in the deckbuilder
- **WHEN** the deckbuilder is shown and the user opens LigaMagic's account dropdown in the header
- **THEN** the dropdown opens over the deckbuilder and its links work as on LigaMagic

#### Scenario: User uses the deck menu
- **WHEN** the user opens the deck menu in the deckbuilder and chooses "Simular Mão"
- **THEN** LigaMagic's own hand-simulation dialog opens, over the deckbuilder

#### Scenario: Submenu entries
- **WHEN** the user opens "Exportar" in the deck menu and chooses "Arquivo de Texto"
- **THEN** LigaMagic's own text export opens, as it does from LigaMagic's menu

#### Scenario: Entries follow LigaMagic
- **WHEN** the deck belongs to the user, so LigaMagic's menu includes "Editar Deck" and "Excluir Deck"
- **THEN** the deckbuilder's deck menu includes them too, and omits them on decks where LigaMagic does
