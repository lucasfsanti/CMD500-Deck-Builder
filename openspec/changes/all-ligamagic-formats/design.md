# Design

## Context

LigaMagic's editor (`deck_formato` select, `test/fixtures/ligamagic-editor/editar.html`) lists these formats, by id: 1 Standard, 3 Modern, 4 Legacy, 5 Vintage, 6 Brawl, 7 Block, 8 Canadian Highlander, 9 Commander, 10 Duel Commander, 11 Extended, 12 Frontier, 13 Highlander, 14 Limited, 15 Pauper, 16 Peasant, 17 Silverblack, 18 THG, 19 Tiny Leaders, 20 Premodern, 21 Pioneer, 22 Livre, 23 Historic, 24 Conquest, 25 Brawl Historic, 26 Leviathan Commander, 27 Alchemy, 28 Explorer, 29 Oathbreaker, 30 Commander 250, 31 Duel Commander 500, 32 Atemporal, 33 Sacola 50, 34 Commander 300, 35 Commander 500, 36 Competitive Brawl, 37 Commander 10.

## Decisions

### 1. One rules table, `lib/format/formats.ts`

`FormatRules { key, ligamagicId, label, legality, singleton, cardCountCap?, budgetCap? }`. `legality` is `{ kind: "scryfall", key }`, `{ kind: "duel500-banlist" }` or `{ kind: "none" }`. `readDeckFormat` resolves the id (or the label) to a rule; anything else gets a rule-less entry with LigaMagic's label (`legality: none`, not singleton, no caps). The `Format` string union goes away.

| Format | Legality | Singleton | Count cap | Budget |
|---|---|---|---|---|
| Commander | scryfall `commander` | yes | 99 | — |
| Commander 10 / 250 / 300 / 500 | scryfall `commander` | yes | 99 | 10 / 250 / 300 / 500 |
| Duel Commander | scryfall `duel` | yes | 99 | — |
| Duel Commander 500 | bundled banlist | yes | 99 | 500 |
| Leviathan Commander | scryfall `commander` | yes | 99 | — |
| Brawl | scryfall `standardbrawl` | yes | 59 | — |
| Brawl Historic | scryfall `brawl` | yes | 99 | — |
| Competitive Brawl | none | yes | 99 | — |
| Oathbreaker | scryfall `oathbreaker` | yes | 59 | — |
| Tiny Leaders | none | yes | 49 | — |
| Highlander, Canadian Highlander | none | yes | — | — |
| Standard, Pioneer, Modern, Legacy, Vintage, Pauper, Premodern, Historic, Alchemy | scryfall (same name) | no | — | — |
| Atemporal | scryfall `timeless` | no | — | — |
| Everything else | none | no | — | — |

The count cap keeps today's meaning: Main Deck plus Comandante Parceiro, the primary Comandante excluded, so it is the deck size minus one. For Oathbreaker the oathbreaker sits in Comandante and the signature spell in Comandante Parceiro.

Leviathan Commander is listed with Commander's size and banlist: its published variant rules change life total and mulligan, not deck construction. Competitive Brawl (Arena) has its own banlist with no Scryfall key, so it is not checked for legality.

### 2. Legality reads Scryfall's whole `legalities` map

`CardEnrichment.legalities` holds Scryfall's map. A card is illegal when the format's value is neither `legal` nor `restricted`. The enrichment cache namespace moves to `scryfall-enrichment-v2`, so cached entries without the map are fetched again. `legalInCommander` stays for compatibility.

`LegalityResult.status` gains `"unchecked"` for `legality: none`; the footer then says legality is not checked in this format.

### 3. Budget and count take the cap

`calculateBudget(cards, cap)` and `calculateCardCount(cards, cap)` return the cap they used; the gauges read it. `validateDeck` returns them only when the format has the cap; otherwise it returns `value` (`calculateDeckValue`: every card in Comandante, Comandante Parceiro, Main Deck and Sideboard, basic lands included, as the deck's market value) and `deckCards` (`countDeckCards`: commanders plus Main Deck, the deck's own size). The footer shows those as `FooterStat`, a gauge's figure and label without dial or over state, so every format has a value and a card total but only the formats above validate them.

### 4. Singleton through a context

The format's rules reach card rows through a React context (`FormatRulesContext`, default: singleton, so components outside a provider keep today's behavior). `useDeck` takes `singleton` for capture; `addCard` takes it for duplicates.

### 5. Sideboard as a fifth zone

`ZONES` gains `sideboard`, between `mainDeck` and `maybeboard`. LigaMagic's "Sideboard" header maps to it, and its block's subheaders fall back to it the way Maybeboard's do. `fromSideboard` is removed: the save writes `txt_side` from the Sideboard zone and `txt_maybe` from Maybeboard. Budget counts Main Deck, Comandante Parceiro and Sideboard; card count stays Main Deck and Comandante Parceiro, since the sideboard is not part of the deck's size. A pending save written before this change, whose working copy has Sideboard cards in Maybeboard, would restore them there; such a save expires in two minutes.

## Risks

- Formats with less common rules (Tiny Leaders, Leviathan, Competitive Brawl) may need adjusting; the table is the only place to change.
