# Spec Delta

## ADDED Requirements

### Requirement: Card context menu moves or removes a card
Right-clicking a card row or tile in any zone SHALL open a menu at the pointer, in place of the browser's own context menu, listing "Mover para <zona>" for every zone other than the card's current one, followed by "Remover do deck". The primary Comandante's menu SHALL NOT include "Remover do deck", matching its missing removal control. Choosing a move SHALL behave like dropping the card on that zone, including zone-capacity errors and expanding a collapsed target zone. Choosing removal SHALL behave like the card's removal control. The menu SHALL also open from the keyboard (the Menu key or Shift+F10 on a focused card), SHALL be navigable with the arrow keys, and SHALL close on Escape, on a click outside it, on scroll, or after an item is chosen.

#### Scenario: User moves a card through its menu
- **WHEN** the user right-clicks a Main Deck card and chooses "Mover para Maybeboard"
- **THEN** the card moves to Maybeboard, the menu closes, and the budget, card count and legality panels update the same way a drag would

#### Scenario: Menu lists the other zones and removal
- **WHEN** the user right-clicks a Main Deck card
- **THEN** the menu lists "Mover para Comandante", "Mover para Companheiro", "Mover para Maybeboard" and "Remover do deck"

#### Scenario: User removes a card through its menu
- **WHEN** the user right-clicks a Maybeboard card and chooses "Remover do deck"
- **THEN** the card no longer appears in any zone

#### Scenario: Comandante's menu has no removal
- **WHEN** the user right-clicks the card in the Comandante zone
- **THEN** the menu lists moves to the other three zones and no "Remover do deck"

#### Scenario: Move into an occupied Comandante
- **WHEN** Comandante already holds a card and the user chooses "Mover para Comandante" for another card
- **THEN** the move is rejected with the same zone error a drag into the occupied zone shows

#### Scenario: Menu closes without acting
- **WHEN** the menu is open and the user presses Escape or clicks outside it
- **THEN** the menu closes and the deck is unchanged
