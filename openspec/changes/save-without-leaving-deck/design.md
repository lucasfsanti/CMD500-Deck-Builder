# Design

## Context

Today's save (archived in-page-deckbuilder design, Decision 9) hands the lists to LigaMagic's editor through `sessionStorage`, navigates the tab to `?view=dks/editar&id=`, fills `#formNewDeck` there and calls `requestSubmit` with `btCadDeck`. LigaMagic sends `X-Frame-Options: SAMEORIGIN`, so its editor can be framed by its own deck page, and the content script on the deck page can reach a same-origin frame's document.

How LigaMagic reports problems, read from its `decks-v75` script (maintainer-saved editor page, 2026-12-03):

- The form's `onsubmit` runs `mydecks.saveValidation('list', …)` synchronously. On failure it returns false and calls `mydecks.warning(title, html)`, which writes `<b>title</b><hr/>html` into `#popupAlertMsg` and opens `#popupAlert` as a modal. Titles seen: "Campo obrigatório", "Preenchimento inválido", "Limite de Cards", "Oathbreaker e Signature Spell".
- Invalid list lines: `listShowErrors` fills `#lst-error-dk` (main), `#lst-error-side` and `#lst-error-maybe` with one `<div>` per line of the textarea (split on `\n`), each holding an `<img>`; an invalid line's image has `title="Linha inválida."`.
- Invalid commander or partner: `#dks-commander-card-error` or `#dks-commanderparceiro-card-error` is shown.
- When validation passes, the browser posts the form. A save that LigaMagic accepts ends on the deck page; how a server-side rejection is rendered is not known, so any page other than the deck page counts as not saved.

## Decisions

### 1. Hidden same-origin frame, driven from the deck page

The deck page's content script appends an `<iframe>` to the page, off-screen and invisible (`visibility: hidden`, `aria-hidden`, out of the tab order), at a normal desktop size so LigaMagic's scripts lay out as usual. The extension's content script only runs in the top frame, so nothing of LigaMagic Deckbuilder Enhancer runs inside the frame; the deck page reads and fills the frame's document directly. Rejected alternatives: posting the form with `fetch` (skips `saveValidation`, and fields LigaMagic's scripts adjust could be sent wrong); a background tab (visible to the user, and needs the `tabs` permission).

### 2. Steps and outcomes

1. Load `editorUrl(origin, deckId)` in the frame and wait up to 15 s for `form#formNewDeck` in it. No form → `unavailable` ("Não consegui abrir o editor do LigaMagic").
2. Fill the five list fields with the existing `fillForm` and call `requestSubmit(btCadDeck)`.
3. Right after submitting, if LigaMagic's popup or a line marker is showing, its validation stopped the submit → `rejected`, with the errors read from the frame.
4. Otherwise wait up to 30 s for the frame's next load:
   - deck page (`view=dks/deck`) → `saved`;
   - the editor again → `rejected`, with whatever errors it shows (none found: "O LigaMagic não aceitou o deck e não informou o motivo");
   - anything else (verification challenge, login) → `unavailable` ("O LigaMagic pediu uma verificação…").
   No load in 30 s → `unavailable` ("O LigaMagic não respondeu…"); the deck may or may not have been saved, which the message says.

The frame is removed once there is an outcome. No step is retried.

### 3. Reading LigaMagic's errors

`readEditorErrors(doc, lists)` returns:
- `message`: the popup's title (the first `<b>` before the `<hr>`) and its text lines, with `<br>` and block ends as line breaks, only when the popup has text;
- `lines`: for each visible list marker, the indexes of child `<div>`s whose image has a title, mapped back to the submitted list line by index (the same `\n` split LigaMagic uses); commander and partner markers map to those fields.

The save lists are built together with the card id behind each line (`buildSaveLists` returns `lineCardIds`), so a flagged line points at a card in the deckbuilder.

### 4. Showing it in the deckbuilder

A save error panel under the deck bar shows the title, LigaMagic's text, and "Linhas que o LigaMagic não reconheceu: …" with the flagged lines. Flagged cards get an error mark and the title "O LigaMagic não reconheceu esta linha". The panel has "Fechar" and, for `unavailable`, "Abrir no editor do LigaMagic" (also offered for `rejected`, so the user can fix it in LigaMagic's own form). The marks clear when the user edits the deck, starts another save or closes the panel. The edits stay unsaved; nothing is restored, since the page never left.

### 5. Saved → reload with the existing return path

On `saved`, the deck page writes the hand-off entry with status `submitted` and reloads itself. The existing return path shows LigaMagic's deck as the new baseline, reapplies typed prices and shows "Deck salvo no LigaMagic". The visible editor flow stays as the fallback, unchanged.

## Risks

- [A Cloudflare challenge inside the frame can't be solved there] → `unavailable`, and the fallback opens the visible editor where the user can solve it.
- [LigaMagic changes its markers] → the popup text and "not saved" still come through; only the card marks are lost. Covered by `verify-save.mjs` against the fixture.
- [The 30 s timeout fires after the POST went through] → the message says the save may have gone through and suggests reloading the page before saving again.
