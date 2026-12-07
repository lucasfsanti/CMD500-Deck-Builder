/**
 * Design Decision 10: a deck view page is editable when it carries
 * LigaMagic's own "Editar Deck" link for that deck. The selector must name
 * `view=dks/editar`, because the same menu also links the copy page
 * (`dks/novo&copy=<deckId>`), which any visitor sees.
 */
export function isEditableDeckPage(doc: Document, deckId: string | undefined): boolean {
  if (!deckId || !/^\d+$/.test(deckId)) return false;
  const links = doc.querySelectorAll<HTMLAnchorElement>('#deck-header a[href*="view=dks/editar"]');
  for (const link of links) {
    try {
      const url = new URL(link.getAttribute("href") ?? "", "https://www.ligamagic.com.br/");
      if (url.searchParams.get("view") === "dks/editar" && url.searchParams.get("id") === deckId) return true;
    } catch {
      // An unparsable href isn't the edit link.
    }
  }
  return false;
}
