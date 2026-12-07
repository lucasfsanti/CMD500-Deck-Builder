# Spec Delta

## ADDED Requirements

### Requirement: Deck layout follows Moxfield's deck view
The deckbuilder's main area SHALL have two columns, after Moxfield's deck view: a side column holding the side card preview (see `card-visual-view`) with the Curva de Mana, Cor and Tipo charts beneath it, all three in one compact card, and the deck list. The deck list SHALL show the Main Deck card, then the Maybeboard card. Inside the Main Deck card, the Comandante and the Companheiro (Comandante Parceiro) SHALL be shown as the first card groups, each only while it holds a card, before Main Deck's own groups. Comandante and Companheiro SHALL each stay its own zone, with its own drop target and its own data, matching LigaMagic's separate fields: a card dropped on the Comandante group moves to the Comandante zone. The side column SHALL stay in view, below the deck bar, while the deck list scrolls, as long as the deck list is taller than it.

#### Scenario: User opens the deckbuilder
- **WHEN** the deckbuilder shows a deck with a commander and no partner
- **THEN** the side column shows the card preview with the three charts in one card beneath it; the Main Deck card starts with a "Comandante" group holding the commander and shows no Companheiro group; Maybeboard follows Main Deck

#### Scenario: User drags a card onto the Comandante group
- **WHEN** the user drops a Main Deck card on the Comandante group while the deck already has a commander
- **THEN** the move is refused with the Comandante zone's "already has a commander" error, as a drop on the Comandante zone would be

#### Scenario: User moves a card to an empty Companheiro
- **WHEN** the deck has no partner and the user moves a Main Deck card to Comandante Parceiro through the card's "Mover para…" menu
- **THEN** a "Companheiro" group appears in the Main Deck card with that card, and it is saved to LigaMagic's partner-commander field

#### Scenario: Narrow window
- **WHEN** the window is too narrow for two columns
- **THEN** the side column stacks above the deck list

### Requirement: Card groups fill the card's width
In List view, each zone card SHALL lay its card groups out in as many columns, each at least 300px wide so card names have room, as fit its width, so no wide strip is left empty to the right; a group longer than the rest MAY continue in the next column. Each group title SHALL be in the plural for type groups (for example "Criaturas", "Terrenos", "Mágicas Instantâneas"), SHALL show the group's card count, and SHALL have a rule below it, as on Moxfield. Card rows and tiles SHALL NOT carry a color-identity stripe.

#### Scenario: Wide window in List view
- **WHEN** Main Deck is shown in List view in a card wide enough for three 300px columns
- **THEN** its groups are spread over three columns and the rightmost column ends near the card's right edge

#### Scenario: Grouped by type
- **WHEN** the deck is grouped by type
- **THEN** the group titles read "Criaturas", "Artefatos", "Terrenos" and so on, each with a rule beneath it

### Requirement: Drag feedback over another card
While a card is dragged, the deckbuilder SHALL show what a drop at the pointer would do when the pointer is on another card, not only on a zone's empty space. On a card of another zone (Comandante and Companheiro included), that zone SHALL be highlighted as it is when the pointer is on its empty space, since the drop moves the card there. When that card is in the dragged card's own group (Main Deck or Maybeboard), a line SHALL also mark the spot before it (or after it, once the dragged card is past its middle), and the drop SHALL put the card there: the group's order becomes custom, as after a reorder. The line SHALL be drawn over the card without moving any card, so the card stays under the pointer and the mark stays steady. On a card of another group in the dragged card's own zone, that group SHALL be greyed with the note "não muda de grupo" beside its title, since a card's group comes from the card and the drop changes nothing. Within the card's own group, the existing gap preview SHALL remain the feedback. The feedback SHALL clear when the drag ends.

#### Scenario: Pointer on a Maybeboard card
- **WHEN** the user drags a Main Deck card onto a card in Maybeboard
- **THEN** Maybeboard is highlighted, and dropping moves the card into Maybeboard

#### Scenario: Pointer on a card of its own group in another zone
- **WHEN** the user drags a Maybeboard creature onto the upper part of a Main Deck creature, grouped by type
- **THEN** Main Deck is highlighted and a line marks the spot before that creature, steady while the pointer rests there; dropping moves the card into Main Deck right before it

#### Scenario: Pointer on a card of another group
- **WHEN** the user drags a Main Deck creature onto a Main Deck instant, grouped by type
- **THEN** the "Mágicas Instantâneas" group is greyed with "não muda de grupo", no zone is highlighted, and dropping leaves the deck unchanged

### Requirement: Universal name filter
The deckbuilder SHALL offer one text filter, in the toolbar below the deck bar, that applies to every zone. While it holds text, every zone SHALL show only cards whose canonical English name or Portuguese display name contains the text (case-insensitive), regardless of which name language is displayed, and SHALL hide any group left with no matching cards. Clearing it SHALL restore every card. A card being hidden by the filter SHALL NOT change the budget total, card count, legality check or charts, all of which SHALL keep reflecting the full deck.

#### Scenario: User filters the deck by name
- **WHEN** the user types "Llanowar" into the filter
- **THEN** Main Deck, Maybeboard, Comandante and Companheiro show only cards whose name contains "Llanowar", and groups with no match are hidden

#### Scenario: Filtered-out cards still count
- **WHEN** the filter hides cards
- **THEN** the budget total, card count, legality and charts still reflect the whole deck

#### Scenario: User clears the filter
- **WHEN** the user clears the filter text
- **THEN** every zone shows all of its cards again, grouped and sorted as usual

### Requirement: Toolbar below the deck bar
The filter and the view controls (view mode, grouping, sort, name language, and resync when offered) SHALL sit in a toolbar between the deck bar and the deck, and SHALL scroll away with the page: unlike the deck bar, the toolbar is not kept at the top of the viewport.

#### Scenario: User scrolls the deck
- **WHEN** the user scrolls down the deck list
- **THEN** the deck bar stays at the top of the viewport and the toolbar scrolls out of view

### Requirement: Deck validity in a fixed footer
The budget, card count and legality summary SHALL be shown in a footer fixed to the bottom of the viewport, always visible while the deckbuilder is shown, together with the "Ver página original" button at its right end. The footer SHALL show the button before the deck has been read.

#### Scenario: User scrolls a long deck
- **WHEN** the user scrolls anywhere in the deck list
- **THEN** the footer stays at the bottom of the viewport showing budget, card count, legality and "Ver página original"

## REMOVED Requirements

### Requirement: Per-zone name filter in Main Deck and Maybeboard
**Reason**: Replaced by one filter for the whole deck, in the toolbar below the deck bar.
**Migration**: Use the toolbar's "Filtrar cartas por nome…" filter; it applies to every zone.

## MODIFIED Requirements

### Requirement: Explicit card removal
The user SHALL be able to remove any card from the deck entirely through the card's menu (its "Excluir" item, see "Card context menu moves or removes a card"), distinct from moving it between zones, EXCEPT the primary Comandante, whose menu SHALL NOT offer removal — the format's defining card is corrected by moving it out to another zone and moving the intended commander into the now-empty Comandante, not by deleting it outright. Removal SHALL take effect immediately, updating dependent totals (budget, card count, legality) the same way a zone move does.

#### Scenario: User removes a card from a zone
- **WHEN** the user opens the menu of a card in any zone other than Comandante and chooses "Excluir"
- **THEN** the card no longer appears in any zone, and the budget, card count, and legality panels update to reflect its absence

#### Scenario: Comandante cannot be removed
- **WHEN** the user opens the Comandante's card menu
- **THEN** it offers moves to the other zones and no "Excluir"

### Requirement: Card context menu moves or removes a card
Right-clicking a card row or tile in any zone SHALL open a menu at the pointer, in place of the browser's own context menu; every card row and tile SHALL also show, at all times, a "⋮" button that opens the same menu just below the button without starting a drag. The menu SHALL list "Mover para <zona>" for every zone other than the card's current one, followed by "Excluir". The primary Comandante's menu SHALL NOT include "Excluir", matching its missing removal control. Choosing a move SHALL behave like dropping the card on that zone, including zone-capacity errors and expanding a collapsed target zone. Choosing removal SHALL behave like the card's removal control. The menu SHALL also open from the keyboard (the Menu key or Shift+F10 on a focused card), SHALL be navigable with the arrow keys, and SHALL close on Escape, on a click outside it, on scroll, or after an item is chosen.

#### Scenario: User opens the menu from the ⋮ button
- **WHEN** the user clicks a card's "⋮" button
- **THEN** the same menu opens just below the button, and the card does not move

#### Scenario: User moves a card through its menu
- **WHEN** the user right-clicks a Main Deck card and chooses "Mover para Maybeboard"
- **THEN** the card moves to Maybeboard, the menu closes, and the budget, card count and legality panels update the same way a drag would

#### Scenario: Menu lists the other zones and removal
- **WHEN** the user right-clicks a Main Deck card
- **THEN** the menu lists "Mover para Comandante", "Mover para Companheiro", "Mover para Maybeboard" and "Excluir"

#### Scenario: User removes a card through its menu
- **WHEN** the user right-clicks a Maybeboard card and chooses "Excluir"
- **THEN** the card no longer appears in any zone

#### Scenario: Comandante's menu has no removal
- **WHEN** the user right-clicks the card in the Comandante zone
- **THEN** the menu lists moves to the other three zones and no "Excluir"

#### Scenario: Move into an occupied Comandante
- **WHEN** Comandante already holds a card and the user chooses "Mover para Comandante" for another card
- **THEN** the move is rejected with the same zone error a drag into the occupied zone shows

#### Scenario: Menu closes without acting
- **WHEN** the menu is open and the user presses Escape or clicks outside it
- **THEN** the menu closes and the deck is unchanged

### Requirement: Per-zone collapse/expand toggle
Each zone card (Main Deck and Maybeboard) SHALL offer its own independent control, on its header, to collapse or expand it. Collapsing a zone card SHALL hide its card list, including, for Main Deck, its Comandante and Companheiro groups, while keeping the card's header, card count, and any zone-level error message visible. A collapsed zone card SHALL stay a drop target and SHALL expand when a card is dropped on it; moving a card to Comandante or Companheiro SHALL expand Main Deck. Each zone card's collapsed/expanded state SHALL be independent of the other's. Adding a card to a zone from card search SHALL also expand that zone. This state SHALL be session-only: whenever the deck view is freshly loaded, Main Deck SHALL start expanded and Sideboard and Maybeboard SHALL start collapsed, whether or not they hold cards, not restored from a prior session. An expanded zone card that holds no card SHALL say so inside its card list, with a centered message, instead of showing an empty strip.

#### Scenario: User collapses Main Deck
- **WHEN** the user activates the collapse control on the Main Deck card
- **THEN** Main Deck's cards, the commander's included, are hidden, while its header and card count remain visible

#### Scenario: User expands a collapsed zone
- **WHEN** the user activates the expand control on a collapsed zone card
- **THEN** that zone's cards become visible again

#### Scenario: Collapsing one zone leaves the other unaffected
- **WHEN** the user collapses Maybeboard
- **THEN** Main Deck remains in whatever state it was already in

#### Scenario: Main Deck open, Sideboard and Maybeboard collapsed on a fresh load
- **WHEN** the deck view loads for the first time in a new tab session
- **THEN** Main Deck renders expanded and Sideboard and Maybeboard render collapsed, showing their card counts, regardless of how they were left in a previous session

#### Scenario: An open empty zone says it has no cards
- **WHEN** the user expands a zone card that holds no card
- **THEN** its card list shows "Nenhuma carta nesta zona." centered, with a hint to drag cards in or add them from search, and the message is part of the zone's drop area

#### Scenario: Drop on a collapsed zone
- **WHEN** the user drops a Main Deck card on the collapsed Maybeboard
- **THEN** the card moves to Maybeboard and Maybeboard expands

### Requirement: Zone header control layout
Every zone card's header SHALL show the zone name and card count on the left and the collapse/expand toggle anchored to the top-right corner. Zone headers SHALL hold no filter.

#### Scenario: Zone header
- **WHEN** Main Deck or Maybeboard renders its header
- **THEN** the name and count appear on the left and the collapse toggle in the top-right corner, with no filter in between
