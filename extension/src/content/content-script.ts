import { detectLigaMagicPage } from "./page-detection";
import { watchPage } from "../lib/capture/watch-deck-page";
import { parseDeckPage } from "../lib/capture/deck-page-parser";
import { createCaptureEmitter, type CaptureSource } from "../lib/capture/capture-emitter";
import { ChromeLocalStore, type KeyValueStore } from "../lib/scryfall/cache";
import { createDeckbuilderHost, type DeckbuilderHost } from "./deckbuilder-host";
import { createOpenButton, type OpenButton } from "./open-button";
import { getDeckbuilderView, setDeckbuilderView } from "./view-preference";
import type { DeckbuilderUiModule, MountedDeckbuilder } from "./deckbuilder-contract";
import { runEditorSave } from "./editor-save-runner";
import { readPendingSave, type SaveStorage } from "../lib/ligamagic/save-handoff";
import { extractDeckId } from "../lib/deck/deck-id";

export interface ContentScriptDeps {
  url: URL;
  doc: Document;
  /** Where the global `deckbuilderView` choice is kept (chrome.storage.local). */
  store: KeyValueStore;
  /** Loads the ui.js chunk; only called when the deckbuilder is first shown. */
  loadUi: () => Promise<DeckbuilderUiModule>;
  /** The tab's sessionStorage, which carries a save between the deck page and the editor. */
  sessionStorage?: SaveStorage;
}

export interface RunningContentScript {
  captures: CaptureSource;
  host: DeckbuilderHost;
  openButton: OpenButton;
  /** "Deckbuilder Enhancer": shows the deckbuilder, loading ui.js the first time. */
  showDeckbuilder(): Promise<void>;
  /** "Ver página original": hides the deckbuilder and shows LigaMagic's page. */
  showOriginal(): void;
  /** Resolves once the stored view choice has been applied on load. */
  ready: Promise<void>;
  stop(): void;
}

/**
 * Runs on every LigaMagic page. On anything but a deck view
 * (`?view=dks/deck`) it does nothing. On those pages it captures the page into an
 * in-memory emitter, then shows either the deckbuilder over the page or
 * LigaMagic's own page with a floating "Deckbuilder Enhancer" button, per the
 * remembered view choice (in-page-deckbuilder design Decisions 1–4).
 */
export function startContentScript(deps: ContentScriptDeps): RunningContentScript | undefined {
  const pageKind = detectLigaMagicPage(deps.url);
  if (pageKind === "none") return undefined;
  if (pageKind === "editor") {
    if (deps.sessionStorage) runEditorSave({ url: deps.url, doc: deps.doc, storage: deps.sessionStorage });
    return undefined;
  }

  const captures = createCaptureEmitter();
  const stopWatching = watchPage(deps.doc.body, parseDeckPage, captures.publish);

  const host = createDeckbuilderHost(deps.doc);
  let mounted: MountedDeckbuilder | undefined;
  let mounting: Promise<void> | undefined;

  function ensureMounted(): Promise<void> {
    mounting ??= deps.loadUi().then((ui) => {
      mounted = ui.mount({
        host,
        pageUrl: deps.url.href,
        pageDocument: deps.doc,
        captures,
        showOriginal: () => {
          showOriginal();
          void setDeckbuilderView(deps.store, "original");
        },
      });
    });
    return mounting;
  }

  function showOriginal(): void {
    host.hide();
    openButton.show();
  }

  async function showDeckbuilder(): Promise<void> {
    openButton.hide();
    host.show();
    try {
      await ensureMounted();
    } catch (error) {
      // Never leave an empty overlay over LigaMagic's page: fall back to the
      // page itself, and let a later "Deckbuilder Enhancer" click try again.
      mounting = undefined;
      showOriginal();
      console.error("LigaMagic Deckbuilder Enhancer: failed to load the deckbuilder", error);
    }
  }

  const openButton = createOpenButton(() => {
    void setDeckbuilderView(deps.store, "deckbuilder");
    void showDeckbuilder();
  }, deps.doc);

  // A save coming back from LigaMagic's editor opens the deckbuilder, to show
  // the saved deck or restore the unsaved one, whatever view was remembered.
  const deckId = extractDeckId(deps.url);
  const returningSave = deckId && deps.sessionStorage ? readPendingSave(deps.sessionStorage, deckId) : undefined;
  const ready = getDeckbuilderView(deps.store).then((view) =>
    view === "original" && returningSave?.status !== "submitted" && returningSave?.status !== "restore"
      ? showOriginal()
      : showDeckbuilder(),
  );

  return {
    captures,
    host,
    openButton,
    showDeckbuilder,
    showOriginal,
    ready,
    stop() {
      stopWatching();
      mounted?.unmount();
      host.destroy();
      openButton.destroy();
    },
  };
}

// Guarded so the module can be imported under test without an extension runtime.
if (typeof chrome !== "undefined" && chrome.runtime?.getURL) {
  startContentScript({
    url: new URL(window.location.href),
    doc: document,
    store: new ChromeLocalStore(),
    sessionStorage: window.sessionStorage,
    loadUi: () => import(/* @vite-ignore */ chrome.runtime.getURL("ui.js")) as Promise<DeckbuilderUiModule>,
  });
}
