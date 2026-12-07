import { createRoot } from "react-dom/client";
import { DeckbuilderRoot } from "./DeckbuilderRoot";
import panelStyles from "../ui/panel.css";
import type { DeckbuilderMountContext, MountedDeckbuilder } from "../content/deckbuilder-contract";
import { extractDeckId } from "../lib/deck/deck-id";
import { isEditableDeckPage } from "../lib/ligamagic/editability";
import { ChromeLocalStore } from "../lib/scryfall/cache";
import { clearLegacyThemePreference } from "./legacy-theme-preference";
import { readDeckFormat, readDeckMenu, readDeckName } from "../lib/ligamagic/deck-header";

/**
 * The ui.js chunk's entry (in-page-deckbuilder design Decision 2): the
 * content script imports it lazily and calls `mount` once. The React tree
 * stays mounted while the deckbuilder is hidden, so switching to the
 * original page and back keeps the working copy and its unsaved edits.
 */
export function mount(context: DeckbuilderMountContext): MountedDeckbuilder {
  context.host.adoptStyles(panelStyles);
  void clearLegacyThemePreference(new ChromeLocalStore());
  // LigaMagic renders the edit link server-side, so the page as it stands
  // at mount time settles editability.
  const canEdit = isEditableDeckPage(context.pageDocument, extractDeckId(new URL(context.pageUrl)));
  const root = createRoot(context.host.mountPoint);
  root.render(
    <DeckbuilderRoot
      captures={context.captures}
      pageUrl={context.pageUrl}
      onShowOriginal={context.showOriginal}
      canEdit={canEdit}
      deckName={readDeckName(context.pageDocument)}
      deckFormat={readDeckFormat(context.pageDocument)}
      readDeckMenu={() => readDeckMenu(context.pageDocument)}
    />,
  );
  return { unmount: () => root.unmount() };
}
