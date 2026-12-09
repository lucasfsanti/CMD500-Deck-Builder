// What the Android app's bundle (dist-android/lmde.js, built from
// android-main.ts) runs. The app injects the bundle into
// every LigaMagic document at document start; this entry then does what the
// browser does for the extension: it registers the background script's
// handler and starts the content script once the document is parsed
// (document_idle in the manifest), in the top frame only (the manifest's
// content script doesn't run in frames, LigaMagic's hidden editor included).
// The deckbuilder UI is bundled in, so nothing is loaded from another origin.

import { startContentScript, type RunningContentScript } from "../content/content-script";
import { handleRequest } from "../background/service-worker";
import { ChromeLocalStore } from "../lib/scryfall/cache";
import type { DeckbuilderUiModule } from "../content/deckbuilder-contract";
import { detectLigaMagicPage } from "../content/page-detection";
import { setMessageHandler } from "./chrome-shim";

const STARTED_MARKER = "__ligamagicDeckbuilderEnhancer";

export function startInPage(win: Window): Promise<RunningContentScript | undefined> | undefined {
  let isTopFrame: boolean;
  try {
    isTopFrame = win.top === win;
  } catch {
    isTopFrame = false;
  }
  if (!isTopFrame) return undefined;
  // The app injects into LigaMagic's origins only; past that, the same
  // pages as the content script (deck pages and the editor).
  if (detectLigaMagicPage(new URL(win.location.href)) === "none") return undefined;
  const marked = win as unknown as Record<string, unknown>;
  if (marked[STARTED_MARKER]) return undefined;
  marked[STARTED_MARKER] = true;

  setMessageHandler(handleRequest);
  const doc = win.document;
  const start = () =>
    startContentScript({
      url: new URL(win.location.href),
      doc,
      store: new ChromeLocalStore(),
      sessionStorage: tabStorage(win),
      loadUi: () => import("../deckbuilder/ui-entry") as Promise<DeckbuilderUiModule>,
    });

  if (doc.readyState === "loading") {
    return new Promise((resolve) => {
      doc.addEventListener("DOMContentLoaded", () => resolve(start()), { once: true });
    });
  }
  return Promise.resolve(start());
}

/** The tab's sessionStorage, or nothing where the document may not use it. */
function tabStorage(win: Window): Storage | undefined {
  try {
    return win.sessionStorage;
  } catch {
    return undefined;
  }
}
