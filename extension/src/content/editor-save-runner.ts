// The editor-page side of a save (design Decision 9, steps 2 and 4). It
// acts only when this tab holds a save the user started from the
// deckbuilder for this same deck in the last 2 minutes; otherwise the
// editor page is left exactly as LigaMagic renders it. It fills LigaMagic's
// own form and submits it with LigaMagic's own button, so LigaMagic's
// validation and request run. It never retries and never bypasses anything.

import {
  deckUrl,
  deletePendingSave,
  isFresh,
  readPendingSave,
  writePendingSave,
  type PendingSave,
  type SaveStorage,
} from "../lib/ligamagic/save-handoff";

export const SAVE_OVERLAY_ID = "commander-500-save-overlay";
export const SAVE_RETURN_ID = "commander-500-save-return";
/** How long the editor may still be showing after submitting before it counts as rejected. */
export const REJECTION_TIMEOUT_MS = 8000;
/** How long to wait for LigaMagic's form to appear. */
export const FORM_TIMEOUT_MS = 10000;

export interface EditorSaveDeps {
  url: URL;
  doc: Document;
  storage: SaveStorage;
  now?: () => number;
  navigate?: (url: string) => void;
}

export interface EditorSaveRun {
  /** Resolves once the run has submitted the form or given up. */
  done: Promise<"submitted" | "rejected" | "no-form">;
  stop(): void;
}

export function runEditorSave(deps: EditorSaveDeps): EditorSaveRun | undefined {
  const { url, doc, storage } = deps;
  const now = deps.now ?? Date.now;
  const navigate = deps.navigate ?? ((target: string) => doc.defaultView?.location.assign(target));
  const deckId = url.searchParams.get("id");
  if (!deckId) return undefined;
  const entry = readPendingSave(storage, deckId);
  if (!entry || entry.status === "restore") return undefined;
  if (!isFresh(entry, now())) {
    deletePendingSave(storage, deckId);
    return undefined;
  }

  const cleanups: Array<() => void> = [];
  const stop = () => {
    while (cleanups.length) cleanups.pop()?.();
  };

  // Back on the editor after submitting: LigaMagic re-rendered it, so it
  // didn't take the save. Leave its messages visible and offer the way back.
  if (entry.status === "submitted") {
    cleanups.push(showReturnButton(doc, () => restore(entry)));
    return { done: Promise.resolve("rejected"), stop };
  }

  const removeOverlay = showOverlay(doc);
  cleanups.push(removeOverlay);

  function restore(saved: PendingSave) {
    writePendingSave(storage, deckId!, { ...saved, status: "restore" });
    navigate(deckUrl(url.origin, deckId!));
  }

  function giveUp(saved: PendingSave) {
    removeOverlay();
    cleanups.push(showReturnButton(doc, () => restore(saved)));
  }

  const done = waitForForm(doc, FORM_TIMEOUT_MS, cleanups).then((form) => {
    if (!form) {
      giveUp(entry);
      return "no-form" as const;
    }
    fillForm(form, entry);
    const submitted: PendingSave = { ...entry, status: "submitted" };
    writePendingSave(storage, deckId, submitted);

    return new Promise<"submitted" | "rejected">((resolve) => {
      let settled = false;
      const reject = () => {
        if (settled) return;
        settled = true;
        observer.disconnect();
        clearTimeout(timer);
        giveUp(submitted);
        resolve("rejected");
      };
      // LigaMagic marks rejected lines and opens its alert popup in place;
      // a save that went through navigates away before the timeout.
      const observer = new MutationObserver(() => {
        if (showsRejection(doc)) reject();
      });
      observer.observe(doc.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["style", "class"] });
      const timer = setTimeout(reject, REJECTION_TIMEOUT_MS);
      cleanups.push(() => {
        observer.disconnect();
        clearTimeout(timer);
      });

      const button = form.querySelector<HTMLElement>('[name="btCadDeck"]');
      try {
        if (typeof form.requestSubmit === "function") form.requestSubmit(button ?? undefined);
        else button?.click();
      } catch {
        reject();
        return;
      }
      if (!settled) resolve("submitted");
    });
  });

  return { done, stop };
}

function setField(form: HTMLFormElement, name: string, value: string): void {
  const field = form.querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(`[name="${name}"]`);
  if (!field) return;
  field.value = value;
  field.dispatchEvent(new Event("input", { bubbles: true }));
  field.dispatchEvent(new Event("change", { bubbles: true }));
}

/** Writes the five list fields; every other field keeps what LigaMagic loaded. */
export function fillForm(form: HTMLFormElement, entry: PendingSave): void {
  const commander = form.querySelector<HTMLInputElement>('[name="txt_deck_commander"]');
  const commanderChanged = (commander?.value ?? "").trim().toLowerCase() !== entry.lists.commander.trim().toLowerCase();
  setField(form, "txt_deck_commander", entry.lists.commander);
  // The chosen printing belongs to the old commander.
  if (commanderChanged) setField(form, "txt_deck_commander_edicao", "");
  setField(form, "txt_deck_commanderparceiro", entry.lists.partner);
  setField(form, "txt_deck", entry.lists.main);
  setField(form, "txt_side", entry.lists.side);
  setField(form, "txt_maybe", entry.lists.maybe);
}

/** LigaMagic's own rejection signs: its alert popup, or a marked list line. */
export function showsRejection(doc: Document): boolean {
  const visible = (el: Element | null): boolean => {
    if (!(el instanceof HTMLElement)) return false;
    for (let node: HTMLElement | null = el; node; node = node.parentElement) {
      if (node.style.display === "none" || node.hidden) return false;
    }
    return true;
  };
  const popup = doc.getElementById("popupAlertMsg");
  if (popup && visible(popup) && (popup.textContent ?? "").trim()) return true;
  return [...doc.querySelectorAll("#formNewDeck .dks-lst-error")].some((el) => visible(el) && el.childElementCount + (el.textContent ?? "").trim().length > 0);
}

function waitForForm(doc: Document, timeoutMs: number, cleanups: Array<() => void>): Promise<HTMLFormElement | undefined> {
  const find = () => doc.querySelector<HTMLFormElement>("form#formNewDeck") ?? undefined;
  const found = find();
  if (found) return Promise.resolve(found);
  return new Promise((resolve) => {
    const observer = new MutationObserver(() => {
      const form = find();
      if (form) finish(form);
    });
    const timer = setTimeout(() => finish(undefined), timeoutMs);
    function finish(form: HTMLFormElement | undefined) {
      observer.disconnect();
      clearTimeout(timer);
      resolve(form);
    }
    observer.observe(doc.documentElement, { childList: true, subtree: true });
    cleanups.push(() => finish(undefined));
  });
}

function shadowHost(doc: Document, id: string, css: string): { host: HTMLElement; root: ShadowRoot } {
  doc.getElementById(id)?.remove();
  const host = doc.createElement("div");
  host.id = id;
  const root = host.attachShadow({ mode: "open" });
  const style = doc.createElement("style");
  style.textContent = css;
  root.append(style);
  doc.body.append(host);
  return { host, root };
}

function showOverlay(doc: Document): () => void {
  const { host, root } = shadowHost(
    doc,
    SAVE_OVERLAY_ID,
    `:host { all: initial; position: fixed; inset: 0; z-index: 2147483647; display: flex; align-items: center; justify-content: center;
       background: rgba(23, 23, 27, 0.82); font-family: -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
     p { margin: 0; padding: 16px 24px; border-radius: 8px; background: #1f1f24; color: #e8e6e3; font-size: 16px; }`,
  );
  const message = doc.createElement("p");
  message.setAttribute("role", "status");
  message.textContent = "Salvando no LigaMagic…";
  root.append(message);
  return () => host.remove();
}

function showReturnButton(doc: Document, onClick: () => void): () => void {
  const { host, root } = shadowHost(
    doc,
    SAVE_RETURN_ID,
    `:host { all: initial; position: fixed; right: 20px; bottom: 20px; z-index: 2147483647; }
     button { font: 600 14px -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; padding: 10px 16px; border: 0;
       border-radius: 999px; background: #c9a463; color: #17171b; cursor: pointer; box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3); }`,
  );
  const button = doc.createElement("button");
  button.type = "button";
  button.textContent = "Voltar ao CMD500";
  button.title = "Voltar ao deckbuilder com as alterações não salvas";
  button.addEventListener("click", onClick);
  root.append(button);
  return () => host.remove();
}
