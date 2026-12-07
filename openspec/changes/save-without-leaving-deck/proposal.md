# Proposal

## Why

"Salvar no LigaMagic" opens LigaMagic's editor page in the tab, fills it and submits it there. The user watches the page change twice, and when LigaMagic rejects the deck they land on LigaMagic's editor and have to find the error in its form, then click "Voltar ao LigaMagic Deckbuilder Enhancer". The maintainer wants the save to happen without leaving the deck page, with LigaMagic's errors shown in the deckbuilder, next to the cards they are about.

## What Changes

- **Save from the deck page:** "Salvar" loads LigaMagic's editor for the deck in a hidden frame on the deck page, fills the same five list fields and submits with LigaMagic's own button, so LigaMagic's validation and request run as before. The user stays on the deck page; the deck bar shows "Salvando no LigaMagic…".
- **Saved:** when the frame reaches the deck page, the deck page reloads and the deckbuilder shows the deck as LigaMagic now has it, with "Deck salvo no LigaMagic", as today.
- **LigaMagic's errors in the deckbuilder:** when LigaMagic rejects the deck, the deckbuilder shows an error panel with LigaMagic's own message (for example "Limite de Cards: O seu deck deve possuir no mínimo 100 cards…"), and marks the cards whose lines LigaMagic flagged as invalid. The edits stay, still unsaved.
- **Fallback to the editor page:** when the hidden editor can't be used (no form, a verification challenge, a login page, no answer), the panel says so and offers "Abrir no editor do LigaMagic", which runs today's save through the visible editor. Nothing is retried or bypassed automatically.

## Non-goals

- Posting LigaMagic's form directly, without its page (skips its client-side validation).
- Reading the saved deck from the frame instead of reloading the deck page.
- Fixing the flagged lines automatically.

## Capabilities

### Modified
- `ligamagic-deck-save`: the save runs in a hidden frame on the deck page; rejections are shown in the deckbuilder; the visible editor becomes the fallback.
