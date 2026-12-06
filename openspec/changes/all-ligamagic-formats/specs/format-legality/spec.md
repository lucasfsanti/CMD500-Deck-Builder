# Spec Delta

## MODIFIED Requirements

### Requirement: Format follows the deck saved on LigaMagic
The format the open deck is checked against SHALL be the format the deck is saved with on LigaMagic, as LigaMagic's deck page shows it, for any format LigaMagic offers. The deckbuilder SHALL show that format's name and SHALL NOT offer a control to change it. A deck page that shows no format, or a format the extension does not know, SHALL get no budget, card-count or legality check.

#### Scenario: Deck saved as Duel Commander 500
- **WHEN** the user opens a deck that LigaMagic shows as Duel Commander 500
- **THEN** the deckbuilder shows "Duel Commander 500" and the legality check uses the Duel Commander banlist

#### Scenario: Deck saved as Modern
- **WHEN** the user opens a deck that LigaMagic shows as Modern
- **THEN** the deckbuilder shows "Modern", with no Commander 500 note, and checks each card's Modern legality

#### Scenario: Format changed in LigaMagic's editor
- **WHEN** the user changes the deck's format in LigaMagic's editor, saves, and returns to the deck page
- **THEN** the deckbuilder checks the deck against the new format

### Requirement: Commander 500 uses the official Commander banlist
A format Scryfall covers SHALL be checked against Scryfall's legality for that format: Commander and its budget versions (Commander 10, 250, 300, 500) and Leviathan Commander against Commander's, Duel Commander against Duel Commander's, and Standard, Pioneer, Modern, Legacy, Vintage, Pauper, Premodern, Historic, Alchemy, Atemporal, Brawl, Historic Brawl and Oathbreaker against their own. A card SHALL be flagged as illegal, in any zone, when Scryfall lists it as neither legal nor restricted in that format.

#### Scenario: Deck contains a card banned in Commander
- **WHEN** the deck's format is Commander 500 and Main Deck contains a card on the Commander Rules Committee banlist
- **THEN** that card is flagged as illegal for this deck

#### Scenario: Pauper deck contains a non-common card
- **WHEN** the deck's format is Pauper and Main Deck contains a card Scryfall lists as not legal in Pauper
- **THEN** that card is flagged as illegal

#### Scenario: Vintage deck contains a restricted card
- **WHEN** the deck's format is Vintage and the deck contains a card Scryfall lists as restricted in Vintage
- **THEN** that card is not flagged

### Requirement: Legality check degrades safely when live banlist data is unavailable
Legality of a format Scryfall covers depends on a live Scryfall lookup; Duel Commander 500 legality is checked against the bundled dataset and does not require network access. If the extension cannot reach Scryfall while checking a deck in a format Scryfall covers, it SHALL show that deck's legality status as "unknown" rather than presenting it as legal by default.

#### Scenario: Scryfall is unreachable while checking a Commander 500 deck
- **WHEN** the extension cannot reach Scryfall and the deck's format is Commander 500
- **THEN** the legality panel shows an "unable to verify legality" state instead of showing zero illegal cards

#### Scenario: Scryfall is unreachable while checking a Commander 500 Duel deck
- **WHEN** the extension cannot reach Scryfall and the deck's format is Duel Commander 500
- **THEN** the legality check still runs to completion using the bundled dataset, unaffected by Scryfall's unavailability

## ADDED Requirements

### Requirement: Formats without legality data say so
For a format with no legality source (no Scryfall legality and no bundled banlist, such as Livre, Sacola 50, Limited, Highlander or Competitive Brawl), the deckbuilder SHALL flag no card as illegal and SHALL say that legality is not checked in this format, instead of reporting that no card is illegal.

#### Scenario: Deck saved as Livre
- **WHEN** the user opens a deck that LigaMagic shows as "Livre (Sem formato definido)"
- **THEN** no card is flagged as illegal and the footer says legality is not checked in this format
