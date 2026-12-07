import type { CaptureSource } from "../lib/capture/capture-emitter";
import type { DeckbuilderHost } from "./deckbuilder-host";

/**
 * What the content script hands to the lazily loaded UI chunk. The two are
 * separate bundles (content.js and ui.js), so they share no module state:
 * everything the UI needs from the page side comes through this object.
 */
export interface DeckbuilderMountContext {
  host: DeckbuilderHost;
  /** The LigaMagic page's own URL, for the deck id and editability. */
  pageUrl: string;
  /** The LigaMagic page's document, read for editability and save. */
  pageDocument: Document;
  captures: CaptureSource;
  /** Hides the deckbuilder and shows LigaMagic's page ("Ver página original"). */
  showOriginal(): void;
}

export interface MountedDeckbuilder {
  unmount(): void;
}

/** The shape of the ui.js module. */
export interface DeckbuilderUiModule {
  mount(context: DeckbuilderMountContext): MountedDeckbuilder;
}
