# Spec Delta

## MODIFIED Requirements

### Requirement: View-mode toggle between List and Visual
The deckbuilder view SHALL offer a single control that switches the deck view between List (the existing name/quantity/price rows) and Visual (artwork thumbnails), applying to Deck Principal and Maybeboard at once. List SHALL remain the default view mode for those zones. The Comandante and Comandante Parceiro zones SHALL always render in Visual form (the Commander hero block), independent of this control, since the commander's artwork is the format-defining identity of a Commander deck.

#### Scenario: User switches to Visual view
- **WHEN** the user switches the view mode to Visual
- **THEN** Deck Principal and Maybeboard re-render showing each card's artwork instead of a name-only row

#### Scenario: User switches back to List view
- **WHEN** the user switches the view mode from Visual back to List
- **THEN** Deck Principal and Maybeboard re-render in the original name/quantity/price row form

#### Scenario: Comandante and Comandante Parceiro are unaffected by the view-mode toggle
- **WHEN** the user switches the view mode between List and Visual
- **THEN** the Comandante and Comandante Parceiro zones continue rendering in Visual form (artwork, or the same placeholder Visual view uses when artwork can't be resolved), unchanged by the toggle
