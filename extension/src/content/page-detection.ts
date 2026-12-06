export type LigaMagicPageKind = "deck" | "editor" | "none";

/**
 * Detects whether the given location is a LigaMagic deck page. The
 * extension must stay fully inactive (no UI, no scraping) anywhere else, per
 * deck-page-capture's activation requirement: the deck list
 * (`?view=dks/decks`) and collection pages included.
 *
 * URL shape confirmed against LigaMagic's live site: a deck page lives at
 * `?view=dks/deck&id=<n>`.
 */
export function detectLigaMagicPage(url: URL): LigaMagicPageKind {
  const isLigaMagicHost = /(^|\.)ligamagic\.com\.br$/.test(url.hostname);
  if (!isLigaMagicHost) return "none";

  const view = url.searchParams.get("view") ?? "";
  if (view === "dks/deck") return "deck";
  // LigaMagic's deck editor: touched only to run a save the user started.
  if (view === "dks/editar") return "editor";
  return "none";
}
