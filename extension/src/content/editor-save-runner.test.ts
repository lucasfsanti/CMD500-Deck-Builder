import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { runEditorSave, SAVE_OVERLAY_ID, SAVE_RETURN_ID, REJECTION_TIMEOUT_MS } from "./editor-save-runner";
import { pendingSaveKey, PENDING_SAVE_MAX_AGE_MS, type PendingSave } from "../lib/ligamagic/save-handoff";

const EDITOR_URL = new URL("https://www.ligamagic.com.br/?view=dks/editar&id=1");
const fixtureBody = new DOMParser().parseFromString(
  readFileSync(path.join(process.cwd(), "test/fixtures/ligamagic-editor/editar.html"), "utf8"),
  "text/html",
).body.innerHTML;

const NOW = 1_000_000;

function memoryStorage() {
  const data = new Map<string, string>();
  return { data, getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v), removeItem: (k: string) => void data.delete(k) };
}

function entry(extra: Partial<PendingSave> = {}): PendingSave {
  return {
    createdAt: NOW - 1000,
    status: "pending",
    lists: {
      commander: "Atraxa, Grand Unifier",
      partner: "",
      main: "1 Sol Ring\n1 Brainstorm\n10 Forest",
      side: "1 Ponder",
      maybe: "1 Rhystic Study",
    },
    workingCopy: [],
    manualPrices: {},
    ...extra,
  };
}

const field = (name: string) => document.querySelector<HTMLInputElement & HTMLTextAreaElement & HTMLSelectElement>(`[name="${name}"]`)!;
const form = () => document.querySelector<HTMLFormElement>("#formNewDeck")!;

/** Snapshot of every field the save must not touch. */
function unmanaged() {
  const data = new FormData(form());
  for (const managed of ["txt_deck_commander", "txt_deck_commander_edicao", "txt_deck_commanderparceiro", "txt_deck", "txt_side", "txt_maybe"]) data.delete(managed);
  return [...data.entries()].map(([k, v]) => `${k}=${String(v)}`);
}

let requestSubmit: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  document.body.innerHTML = fixtureBody;
  requestSubmit = vi.spyOn(HTMLFormElement.prototype, "requestSubmit").mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  document.body.innerHTML = "";
});

function start(storage = memoryStorage(), navigate = vi.fn()) {
  const run = runEditorSave({ url: EDITOR_URL, doc: document, storage, now: () => NOW, navigate });
  return { run, storage, navigate };
}

describe("runEditorSave (ligamagic-deck-save, design Decision 9)", () => {
  it("fills the five list fields and submits with LigaMagic's own button", async () => {
    const storage = memoryStorage();
    storage.setItem(pendingSaveKey("1"), JSON.stringify(entry()));
    const before = unmanaged();

    const { run } = start(storage);
    expect(document.getElementById(SAVE_OVERLAY_ID)?.shadowRoot?.textContent).toContain("Salvando no LigaMagic…");
    expect(await run?.done).toBe("submitted");

    expect(field("txt_deck_commander").value).toBe("Atraxa, Grand Unifier");
    expect(field("txt_deck_commanderparceiro").value).toBe("");
    expect(field("txt_deck").value).toBe("1 Sol Ring\n1 Brainstorm\n10 Forest");
    expect(field("txt_side").value).toBe("1 Ponder");
    expect(field("txt_maybe").value).toBe("1 Rhystic Study");
    expect(unmanaged()).toEqual(before);
    expect(unmanaged().some((pair) => pair.startsWith("VALID_SEC_UNIQUE_TOKEN="))).toBe(true);

    expect(requestSubmit).toHaveBeenCalledTimes(1);
    expect(requestSubmit.mock.calls[0]?.[0]).toBe(document.querySelector('[name="btCadDeck"]'));
    expect(JSON.parse(storage.data.get(pendingSaveKey("1")) ?? "null")?.status).toBe("submitted");
    run?.stop();
  });

  it("fires input and change on each list field", async () => {
    const storage = memoryStorage();
    storage.setItem(pendingSaveKey("1"), JSON.stringify(entry()));
    const events: string[] = [];
    form().addEventListener("input", (e) => events.push(`input:${(e.target as HTMLInputElement).name}`));
    form().addEventListener("change", (e) => events.push(`change:${(e.target as HTMLInputElement).name}`));
    const { run } = start(storage);
    await run?.done;
    expect(events).toContain("input:txt_deck");
    expect(events).toContain("change:txt_maybe");
    run?.stop();
  });

  it("clears the commander's edition only when the commander changes", async () => {
    field("txt_deck_commander_edicao").value = "c20";
    const changed = memoryStorage();
    changed.setItem(pendingSaveKey("1"), JSON.stringify(entry()));
    const first = start(changed);
    await first.run?.done;
    expect(field("txt_deck_commander_edicao").value).toBe("");
    first.run?.stop();

    document.body.innerHTML = fixtureBody;
    field("txt_deck_commander_edicao").value = "c20";
    const same = memoryStorage();
    same.setItem(pendingSaveKey("1"), JSON.stringify(entry({ lists: { ...entry().lists, commander: "xyris, the writhing storm" } })));
    const second = start(same);
    await second.run?.done;
    expect(field("txt_deck_commander_edicao").value).toBe("c20");
    second.run?.stop();
  });

  it.each([
    ["no entry", () => memoryStorage()],
    [
      "an entry for another deck",
      () => {
        const s = memoryStorage();
        s.setItem(pendingSaveKey("2"), JSON.stringify(entry()));
        return s;
      },
    ],
  ])("leaves the editor untouched with %s", (_label, makeStorage) => {
    const html = document.body.innerHTML;
    expect(start(makeStorage()).run).toBeUndefined();
    expect(document.body.innerHTML).toBe(html);
    expect(requestSubmit).not.toHaveBeenCalled();
  });

  it("discards a stale entry without touching the editor", () => {
    const storage = memoryStorage();
    storage.setItem(pendingSaveKey("1"), JSON.stringify(entry({ createdAt: NOW - PENDING_SAVE_MAX_AGE_MS - 1 })));
    const html = document.body.innerHTML;
    expect(start(storage).run).toBeUndefined();
    expect(document.body.innerHTML).toBe(html);
    expect(storage.data.size).toBe(0);
    expect(requestSubmit).not.toHaveBeenCalled();
  });

  it("on LigaMagic's alert popup, uncovers the editor and offers to return with the work restored", async () => {
    const storage = memoryStorage();
    storage.setItem(pendingSaveKey("1"), JSON.stringify(entry()));
    const { run, navigate } = start(storage);
    await run?.done;

    const popup = document.getElementById("popupAlert")!;
    popup.style.display = "block";
    document.getElementById("popupAlertMsg")!.textContent = "Linha inválida: Brainstrom";
    await vi.waitFor(() => expect(document.getElementById(SAVE_RETURN_ID)).not.toBeNull());
    expect(document.getElementById(SAVE_OVERLAY_ID)).toBeNull();

    const button = document.getElementById(SAVE_RETURN_ID)!.shadowRoot!.querySelector("button")!;
    expect(button.textContent).toBe("Voltar ao LigaMagic Deckbuilder Enhancer");
    button.click();
    expect(JSON.parse(storage.data.get(pendingSaveKey("1")) ?? "null")?.status).toBe("restore");
    expect(navigate).toHaveBeenCalledWith("https://www.ligamagic.com.br/?view=dks/deck&id=1");
    run?.stop();
  });

  it("on a marked list line, treats the save as rejected", async () => {
    const storage = memoryStorage();
    storage.setItem(pendingSaveKey("1"), JSON.stringify(entry()));
    const { run } = start(storage);
    await run?.done;
    const marker = document.getElementById("lst-error-dk")!;
    marker.innerHTML = "<div>Linha 2</div>";
    marker.style.display = "block";
    await vi.waitFor(() => expect(document.getElementById(SAVE_RETURN_ID)).not.toBeNull());
    run?.stop();
  });

  it("treats an editor still showing 8 s after submitting as rejected", async () => {
    vi.useFakeTimers();
    const storage = memoryStorage();
    storage.setItem(pendingSaveKey("1"), JSON.stringify(entry()));
    const { run } = start(storage);
    await run?.done;
    expect(document.getElementById(SAVE_RETURN_ID)).toBeNull();
    vi.advanceTimersByTime(REJECTION_TIMEOUT_MS);
    expect(document.getElementById(SAVE_RETURN_ID)).not.toBeNull();
    expect(document.getElementById(SAVE_OVERLAY_ID)).toBeNull();
    run?.stop();
  });

  it("back on the editor after submitting, only offers to return", async () => {
    const storage = memoryStorage();
    storage.setItem(pendingSaveKey("1"), JSON.stringify(entry({ status: "submitted" })));
    const deckBefore = field("txt_deck").value;
    const { run } = start(storage);
    expect(await run?.done).toBe("rejected");
    expect(field("txt_deck").value).toBe(deckBefore);
    expect(requestSubmit).not.toHaveBeenCalled();
    expect(document.getElementById(SAVE_OVERLAY_ID)).toBeNull();
    expect(document.getElementById(SAVE_RETURN_ID)).not.toBeNull();
    run?.stop();
  });
});
