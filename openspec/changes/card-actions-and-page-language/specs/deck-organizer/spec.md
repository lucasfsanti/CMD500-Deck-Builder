# Spec Delta

## MODIFIED Requirements

### Requirement: Card context menu
Right-clicking a card row or tile in any zone SHALL open a menu at the pointer, in place of the browser's own context menu. Every card row and tile SHALL also show a "⋮" button that opens the same menu just below it without starting a drag. The menu SHALL list, in order:

- "Aumentar quantidade" and "Diminuir quantidade", except for cards in Comandante or Comandante Parceiro. Each is disabled at the 1–99 bound.
- "Mover para <zona>" for every other zone.
- "Copiar nome", which copies the name as shown.
- "Ver na LigaMagic", which opens the card's LigaMagic page in a new tab.
- "Ver no Scryfall", which opens Scryfall's exact-name search for the card in a new tab.
- "Excluir", for every card, the Comandante included.

A move SHALL behave like dropping the card on that zone. The menu SHALL open from the keyboard (Menu key or Shift+F10), move between enabled items with the arrow keys, and close on Escape, a click outside, scroll, or after an item is chosen.

#### Scenario: Menu on a Main Deck card
- **WHEN** the user right-clicks a Main Deck card with quantity 1
- **THEN** the menu lists "Aumentar quantidade", a disabled "Diminuir quantidade", the moves, "Copiar nome", "Ver na LigaMagic", "Ver no Scryfall" and "Excluir"

#### Scenario: Menu on the commander
- **WHEN** the user opens the Comandante's menu
- **THEN** it has no quantity items and does have "Excluir"

## ADDED Requirements

### Requirement: Quantity field
Every card row and tile SHALL show the card's quantity left of its name in every format. It SHALL look like plain text until the row is hovered or the field is focused, when it shows as a box to type in. A typed value SHALL apply on Enter or when the field loses focus, kept between 1 and 99. Escape, or a non-number, SHALL put the previous value back. In Comandante and Comandante Parceiro the quantity SHALL show but not be editable.

#### Scenario: Two copies in a singleton format
- **WHEN** the user types 7 into a Relentless Rats quantity in a Commander deck and presses Enter
- **THEN** the card's quantity is 7

### Requirement: Removable commander
The Comandante SHALL be removable like any card. In a format built around a commander, an empty Comandante group SHALL stay in the Main Deck card as a drop target, with a hint to drag a card in or use "Mover para Comandante".

#### Scenario: Replace the commander
- **WHEN** the user removes the commander and drags another card onto the empty Comandante group
- **THEN** that card is the commander, and a save sends it as LigaMagic's commander
