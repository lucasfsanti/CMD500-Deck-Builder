# Proposal

## Why

The extension was built for Commander 500: every deck is checked against the R$500 budget, the 99-card limit and Commander legality, and every non-basic card is forced to a single copy. LigaMagic lets users build decks in about 35 formats (Standard, Modern, Pauper, Commander, Brawl, Oathbreaker…). The maintainer wants the extension to serve all of them, with budget and card-count validation applied only where the format has them.

## What Changes

- **Format rules table:** each LigaMagic format (by its `filtro_formato` id, or by name) maps to rules: where its legality comes from, whether it is singleton, its deck size (formats with a commander only) and its budget cap (budget formats only). An unknown or missing format gets no rules.
- **Legality per format:** formats Scryfall covers (Standard, Pioneer, Modern, Legacy, Vintage, Pauper, Premodern, Historic, Alchemy, Atemporal/Timeless, Commander and its budget versions, Duel Commander, Brawl, Historic Brawl, Oathbreaker) are checked against Scryfall's legality for that format. Duel Commander 500 keeps the bundled banlist. Other formats (Livre, Sacola 50, Block, Limited, Highlander…) show that legality is not checked.
- **BREAKING: budget only for budget formats:** Commander 10 (R$10), Commander 250 (R$250), Commander 300 (R$300), Commander 500 and Duel Commander 500 (R$500), with Commander 500's counting rules. Other formats show the deck's total value in the footer, unvalidated, and no over-budget marks.
- **BREAKING: card count only for formats with a commander:** Commander, Duel Commander and the budget versions, Leviathan Commander and Competitive Brawl (100), Historic Brawl (100), Brawl and Oathbreaker (60), Tiny Leaders (50). The gauge counts Main Deck and Comandante Parceiro against the deck size minus the commander, as today. Other formats show the deck's card total in the footer, unvalidated.
- **BREAKING: singleton only for singleton formats:** in non-singleton formats a captured card keeps its quantity, adding a card already in the deck adds a copy, and every card has a quantity stepper.
- **BREAKING: Sideboard is its own zone:** cards under LigaMagic's Sideboard are no longer folded into Maybeboard. Sideboard has its own card in the deck list (between Main Deck and Maybeboard), its own move and drop target, and is saved to LigaMagic's Sideboard field. Sideboard counts toward the budget (Maybeboard still does not); it does not count toward the card-count limit.
- **No more Commander 500 fallback:** the deck bar shows the format LigaMagic shows, without "· regras do Commander 500".

## Non-goals

- Copy limits (4 copies), minimum deck size of 60-card formats, or the 15-card sideboard limit.
- Renaming the product or the repository (see `rebrand-and-launch-prep`).

## Capabilities

### Modified Capabilities
- `format-legality`: legality per LigaMagic format; Commander 500 fallback removed.
- `budget-tracking`: applies only to budget formats, with the format's cap.
- `deck-size-limit`: applies only to formats with a commander, with the format's deck size.
- `deck-organizer`: singleton rule only in singleton formats.
- `card-data-service`: enrichment carries Scryfall's legality for every format.
- `card-search`: results close on a click outside the search, show each card's mana cost (from Scryfall) and decode LigaMagic's accented names.
- `deck-page-capture`: the Portuguese name comes from the link's `data-lc-name`, so it is right when LigaMagic shows the deck in English.
- `deck-page-capture`: Sideboard captured into its own zone; the Sideboard-origin mark is removed.
- `ligamagic-deck-save`: Sideboard zone saved to LigaMagic's Sideboard list.
- `budget-tracking`: Sideboard counts toward the budget.
