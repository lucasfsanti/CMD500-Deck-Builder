# Proposal

## Why

The maintainer asked for:

- card names that follow LigaMagic's own language option instead of a second toggle;
- more actions on a card's menu;
- a Moxfield-style quantity field before every card's name, in every format, since some cards are allowed more than one copy in singleton formats;
- a commander that can be removed.

They also asked how LigaMagic and the deckbuilder treat partner commanders and Companion. Checking a live deck page (2026-12-07) showed that LigaMagic lists the partner under the same "Comandante (2)" header as the commander. The deckbuilder read both cards as the commander, so a save dropped the partner.

## What Changes

- **Names follow the page:** LigaMagic's deck menu option "Alterar idioma para …" sets a cookie and reloads the page. The deckbuilder shows names in the language the page shows them in, read from the page itself. Its own PT/EN toggle and the stored preference are removed.
- **Card menu:** the menu adds "Aumentar quantidade" and "Diminuir quantidade" (not for the commander slots), "Copiar nome", "Ver na LigaMagic" (the card's LigaMagic page) and "Ver no Scryfall" (Scryfall's exact-name search) to the moves and "Excluir".
- **Quantity field:** every card shows its quantity left of its name. It is plain text until the row is hovered or the field is focused, when it shows as a box to type in. It applies on Enter or blur and is kept between 1 and 99. This holds in every format. The +/− buttons go. The commander slots show their quantity read-only.
- **Removable commander:** the Comandante can be removed like any card. In a commander format its group stays, empty, as a drop target with a hint.
- **Partner reading:** the second card under LigaMagic's "Comandante" header is read as the partner (`comandanteParceiro`).
- **Live test findings (private test deck, 2026-12-07):**
  - The Sideboard, Maybeboard and Companion sections of a Commander deck are plain `<div>`s, not `.pdeck-block`s, so their cards were never captured and a save cleared the Sideboard and Maybeboard. Every section of the tab is now read.
  - The "Companheiro" section repeats a Sideboard card and is skipped.
  - `data-lc-name` has no accents ("Planicie"), so Portuguese names lost their accents and every Portuguese page read as English. Names are now compared without accents, and the visible text keeps them.
  - "Comandante (2)" lists the pair in name order, so the page doesn't say which one is the commander. The save keeps the editor's order when the pair is the same, and keeps each card's chosen printing when it stays in its field (the editor spells it in Portuguese).
- **Partner zone label:** the partner zone is labelled "Comandante Parceiro", as on LigaMagic. It was "Companheiro", which on LigaMagic is the Companion, a field of its own.

## Non-goals

- Checking partner pairings (Partner, "Partner with", Friends Forever, Background, Doctor's Companion) or the commanders' color identity. LigaMagic's editor doesn't check them client-side either.
- A Companion zone. LigaMagic keeps the Companion in its own editor field (`txt_deck_companion`), chosen among the sideboard cards; the save leaves that field as LigaMagic loaded it.
- Oathbreaker's second Oathbreaker and Signature Spell fields.

## Capabilities

### Modified
- `deck-organizer`: card menu items, quantity field, removable commander, partner zone label.
- `card-name-language`: names follow the page's language; no toggle.
- `deck-page-capture`: partner under the Comandante header; the page's name language.
