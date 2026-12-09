import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("../content/content-script", () => ({
  startContentScript: vi.fn(() => undefined),
}));

import { startContentScript } from "../content/content-script";
import { chrome } from "./chrome-shim";
import { startInPage } from "./android-entry";

const DECK_URL = "https://www.ligamagic.com.br/?view=dks/deck&id=1";

function fakeWindow({ readyState = "complete", top }: { readyState?: DocumentReadyState; top?: unknown } = {}) {
  const listeners: Array<() => void> = [];
  const doc = {
    readyState,
    addEventListener: vi.fn((_type: string, listener: () => void) => listeners.push(listener)),
  };
  const win: Record<string, unknown> = {
    document: doc,
    location: { href: DECK_URL },
    sessionStorage: { marker: "tab storage" },
  };
  win.top = top ?? win;
  return { win: win as unknown as Window, doc, fireDomContentLoaded: () => listeners.forEach((l) => l()) };
}

afterEach(() => {
  vi.mocked(startContentScript).mockClear();
});

describe("Android entry", () => {
  it("starts the content script with the page's URL, document and tab storage", async () => {
    const { win, doc } = fakeWindow();
    await startInPage(win);

    expect(startContentScript).toHaveBeenCalledOnce();
    const deps = vi.mocked(startContentScript).mock.calls[0]![0];
    expect(deps.url.href).toBe(DECK_URL);
    expect(deps.doc).toBe(doc);
    expect(deps.sessionStorage).toBe(win.sessionStorage);
  });

  it("bundles the deckbuilder UI instead of loading it from a URL", async () => {
    const { win } = fakeWindow();
    await startInPage(win);
    const ui = await vi.mocked(startContentScript).mock.calls[0]![0].loadUi();
    expect(typeof ui.mount).toBe("function");
  });

  it("waits for the document to be parsed, as document_idle does", async () => {
    const { win, fireDomContentLoaded } = fakeWindow({ readyState: "loading" });
    const started = startInPage(win);
    expect(startContentScript).not.toHaveBeenCalled();
    fireDomContentLoaded();
    await started;
    expect(startContentScript).toHaveBeenCalledOnce();
  });

  it("stays out of frames, LigaMagic's hidden editor included", () => {
    const { win } = fakeWindow({ top: {} });
    expect(startInPage(win)).toBeUndefined();
    expect(startContentScript).not.toHaveBeenCalled();
  });

  it("does nothing on LigaMagic pages the extension leaves alone, or on other sites", () => {
    for (const href of ["https://www.ligamagic.com.br/?view=dks/decks", "https://example.com/?view=dks/deck&id=1"]) {
      const { win } = fakeWindow();
      (win as unknown as { location: { href: string } }).location.href = href;
      expect(startInPage(win)).toBeUndefined();
    }
    expect(startContentScript).not.toHaveBeenCalled();
  });

  it("starts without the tab's storage where the document may not use it", async () => {
    const { win } = fakeWindow();
    Object.defineProperty(win, "sessionStorage", {
      get() {
        throw new DOMException("Access is denied for this document.", "SecurityError");
      },
    });
    await startInPage(win);
    expect(vi.mocked(startContentScript).mock.calls[0]![0].sessionStorage).toBeUndefined();
  });

  it("starts once per document", async () => {
    const { win } = fakeWindow();
    await startInPage(win);
    expect(startInPage(win)).toBeUndefined();
    expect(startContentScript).toHaveBeenCalledOnce();
  });

  it("answers chrome.runtime.sendMessage with the background script's handler", async () => {
    const { win } = fakeWindow();
    await startInPage(win);
    await expect(chrome.runtime.sendMessage({ type: "lookupDuelCategory", name: "Sol Ring" })).resolves.toMatchObject({
      type: "lookupDuelCategory",
    });
  });
});
