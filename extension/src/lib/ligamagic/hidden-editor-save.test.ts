import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { saveInHiddenEditor, createHiddenFrame, preloadHiddenEditor, type HiddenFrame } from "./hidden-editor-save";
import { readEditorErrors } from "./editor-form";
import { buildSaveListsWithCards, type SaveLists } from "./save-handoff";
import type { DeckCard, Zone } from "../deck/types";

const FIXTURE = readFileSync(path.join(process.cwd(), "test/fixtures/ligamagic-editor/editar.html"), "utf8");
const EDITOR = "https://www.ligamagic.com.br/?view=dks/editar&id=1";
const DECK = "https://www.ligamagic.com.br/?view=dks/deck&id=1";

const LISTS: SaveLists = {
  commander: "Atraxa, Grand Unifier",
  partner: "",
  main: "1 Sol Ring\n1 Preordain\n10 Forest",
  side: "1 Ponder",
  maybe: "1 Rhystic Study",
};
const LINE_CARD_IDS = { commander: ["c1"], partner: [], main: ["m1", "m2", "m3"], side: ["s1"], maybe: ["y1"] };

function editorDoc(): Document {
  return new DOMParser().parseFromString(FIXTURE, "text/html");
}

/** What `mydecks.warning` does: `<b>title</b><hr/>html` in the popup, shown. */
function warn(doc: Document, title: string, html: string) {
  doc.getElementById("popupAlertMsg")!.innerHTML = `<b>${title}</b><hr/>${html}`;
  doc.getElementById("popupAlert")!.style.display = "block";
}

/** What `listShowErrors` does: one div per line, the invalid ones with a titled image. */
function markLines(doc: Document, markerId: string, lineCount: number, invalid: number[]) {
  const marker = doc.getElementById(markerId)!;
  marker.style.display = "";
  marker.innerHTML = Array.from({ length: lineCount }, (_, i) =>
    invalid.includes(i) ? "<div><img src='redarrow.png' title='Linha inválida.'/></div>" : "<div><img src='spacer.gif'/></div>",
  ).join("");
}

/** A frame the test drives: it "loads" a document at a URL. */
function fakeFrame() {
  let doc: Document | undefined;
  let href: string | undefined;
  const listeners = new Set<() => void>();
  const frame: HiddenFrame & { load(url: string, next: Document): void; removed: boolean } = {
    removed: false,
    get document() {
      return doc;
    },
    get href() {
      return href;
    },
    onLoad(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    remove() {
      frame.removed = true;
    },
    load(url, next) {
      href = url;
      doc = next;
      listeners.forEach((l) => l());
    },
  };
  return frame;
}

let submits: HTMLFormElement[];
let onSubmit: (form: HTMLFormElement) => void;

beforeEach(() => {
  submits = [];
  onSubmit = () => {};
  vi.spyOn(HTMLFormElement.prototype, "requestSubmit").mockImplementation(function (this: HTMLFormElement) {
    submits.push(this);
    onSubmit(this);
  });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("readEditorErrors", () => {
  it("reads nothing from an untouched editor", () => {
    expect(readEditorErrors(editorDoc(), LISTS, LINE_CARD_IDS)).toEqual({ message: undefined, lines: [] });
  });

  it("reads LigaMagic's popup title and text, without the 'Ops!' and its entities decoded", () => {
    const doc = editorDoc();
    warn(
      doc,
      "Limite de Cards",
      "<div align='center'><div class='alertaErro'><b>Ops!</b> O seu deck deve possuir no mínimo <b>100 cards</b> no formato <b>Commander 500</b>.</div></div>",
    );
    expect(readEditorErrors(doc, LISTS).message).toEqual({
      title: "Limite de Cards",
      lines: ["O seu deck deve possuir no mínimo 100 cards no formato Commander 500."],
    });
  });

  it("drops the hand-typing examples after 'Preenchimento inválido'", () => {
    const doc = editorDoc();
    warn(
      doc,
      "Preenchimento inválido",
      "<div align='center'><div class='alertaErro'><b>Ops!</b> Identificamos linhas com valores inv&aacute;lidos.</div><br/><b>Corrija os valores em suas listas para continuar.</b></div><br/><br/><b>Exemplo de Formatos válidos:</b><br/><br/><div style='margin-left:15px;'>1 Optar<br/>2 Optar (DOM) 60</div>",
    );
    expect(readEditorErrors(doc, LISTS).message).toEqual({
      title: "Preenchimento inválido",
      lines: ["Identificamos linhas com valores inválidos.", "Corrija os valores em suas listas para continuar."],
    });
  });

  it("maps each flagged line to the submitted line and its card", () => {
    const doc = editorDoc();
    markLines(doc, "lst-error-dk", 3, [1]);
    markLines(doc, "lst-error-side", 1, [0]);
    expect(readEditorErrors(doc, LISTS, LINE_CARD_IDS).lines).toEqual([
      { list: "main", index: 1, text: "1 Preordain", cardId: "m2" },
      { list: "side", index: 0, text: "1 Ponder", cardId: "s1" },
    ]);
  });

  it("flags the commander when its marker shows", () => {
    const doc = editorDoc();
    doc.getElementById("dks-commander-card-error")!.style.display = "";
    expect(readEditorErrors(doc, LISTS, LINE_CARD_IDS).lines).toEqual([
      { list: "commander", index: 0, text: "Atraxa, Grand Unifier", cardId: "c1" },
    ]);
  });

  it("ignores a hidden marker", () => {
    const doc = editorDoc();
    markLines(doc, "lst-error-dk", 3, [1]);
    doc.getElementById("lst-error-dk")!.style.display = "none";
    expect(readEditorErrors(doc, LISTS).lines).toEqual([]);
  });
});

describe("saveInHiddenEditor", () => {
  it("fills LigaMagic's form, submits with its button, and is saved when the frame reaches the deck page", async () => {
    const frame = fakeFrame();
    const doc = editorDoc();
    const done = saveInHiddenEditor({ frame, lists: LISTS });
    frame.load(EDITOR, doc);
    expect(submits).toHaveLength(1);
    const form = submits[0]!;
    expect((form.querySelector('[name="txt_deck"]') as HTMLTextAreaElement).value).toBe(LISTS.main);
    expect((form.querySelector('[name="txt_side"]') as HTMLTextAreaElement).value).toBe(LISTS.side);
    expect((form.querySelector('[name="txt_deck_commander"]') as HTMLInputElement).value).toBe(LISTS.commander);
    frame.load(DECK, new DOMParser().parseFromString("<html></html>", "text/html"));
    await expect(done).resolves.toEqual({ kind: "saved" });
    expect(frame.removed).toBe(true);
  });

  it("is rejected with LigaMagic's message when its validation stops the submit", async () => {
    onSubmit = (form) => warn(form.ownerDocument, "Limite de Cards", "<div class='alertaErro'><b>Ops!</b> O seu deck deve possuir no mínimo <b>100 cards</b>.</div>");
    const frame = fakeFrame();
    const done = saveInHiddenEditor({ frame, lists: LISTS, lineCardIds: LINE_CARD_IDS });
    frame.load(EDITOR, editorDoc());
    await expect(done).resolves.toEqual({
      kind: "rejected",
      errors: { message: { title: "Limite de Cards", lines: ["O seu deck deve possuir no mínimo 100 cards."] }, lines: [] },
    });
    expect(frame.removed).toBe(true);
  });

  it("is rejected with the flagged cards when LigaMagic marks lines", async () => {
    onSubmit = (form) => {
      markLines(form.ownerDocument, "lst-error-dk", 3, [1]);
      warn(form.ownerDocument, "Preenchimento inválido", "Identificamos linhas com valores inválidos.");
    };
    const frame = fakeFrame();
    const done = saveInHiddenEditor({ frame, lists: LISTS, lineCardIds: LINE_CARD_IDS });
    frame.load(EDITOR, editorDoc());
    const outcome = await done;
    expect(outcome.kind === "rejected" && outcome.errors.lines).toEqual([{ list: "main", index: 1, text: "1 Preordain", cardId: "m2" }]);
  });

  it("is rejected when LigaMagic answers with its editor again", async () => {
    const frame = fakeFrame();
    const done = saveInHiddenEditor({ frame, lists: LISTS });
    frame.load(EDITOR, editorDoc());
    frame.load(`${EDITOR}&edt=1`, editorDoc());
    await expect(done).resolves.toEqual({ kind: "rejected", errors: { message: undefined, lines: [] } });
  });

  it("waits past an editor-URL page without the form (a redirect by script) for where it leads", async () => {
    const frame = fakeFrame();
    const done = saveInHiddenEditor({ frame, lists: LISTS });
    frame.load(EDITOR, editorDoc());
    frame.load(`${EDITOR}&edt=1`, new DOMParser().parseFromString("<html><script>location.replace('…')</script></html>", "text/html"));
    frame.load(DECK, new DOMParser().parseFromString("<html></html>", "text/html"));
    await expect(done).resolves.toEqual({ kind: "saved" });
  });

  it("is unavailable, with nothing submitted, when the frame shows another page first", async () => {
    const frame = fakeFrame();
    const done = saveInHiddenEditor({ frame, lists: LISTS });
    frame.load("https://www.ligamagic.com.br/?view=login", new DOMParser().parseFromString("<html></html>", "text/html"));
    await expect(done).resolves.toEqual({ kind: "unavailable", reason: "unexpected-page" });
    expect(submits).toHaveLength(0);
  });

  it("is unavailable when the submitted form leads to another page", async () => {
    const frame = fakeFrame();
    const done = saveInHiddenEditor({ frame, lists: LISTS });
    frame.load(EDITOR, editorDoc());
    frame.load("https://www.ligamagic.com.br/cdn-cgi/challenge-platform", new DOMParser().parseFromString("<html></html>", "text/html"));
    await expect(done).resolves.toEqual({ kind: "unavailable", reason: "unexpected-page" });
  });

  it("is unavailable, with nothing submitted, when the form never appears", async () => {
    vi.useFakeTimers();
    const frame = fakeFrame();
    const done = saveInHiddenEditor({ frame, lists: LISTS, formTimeoutMs: 1000 });
    frame.load(EDITOR, new DOMParser().parseFromString("<html><body>Verificando…</body></html>", "text/html"));
    await vi.advanceTimersByTimeAsync(1000);
    await expect(done).resolves.toEqual({ kind: "unavailable", reason: "no-editor" });
    expect(submits).toHaveLength(0);
  });

  it("waits for the editor page to finish loading before sending the form (its scripts check it)", async () => {
    vi.useFakeTimers();
    const frame = fakeFrame();
    const doc = editorDoc();
    let readyState: DocumentReadyState = "loading";
    Object.defineProperty(doc, "readyState", { get: () => readyState });
    const done = saveInHiddenEditor({ frame, lists: LISTS, pollMs: 100 });
    frame.load(EDITOR, doc);
    await vi.advanceTimersByTimeAsync(1000);
    // The form is there, LigaMagic's scripts aren't yet: nothing sent.
    expect(submits).toHaveLength(0);
    readyState = "complete";
    await vi.advanceTimersByTimeAsync(100);
    expect(submits).toHaveLength(1);
    frame.load(DECK, doc);
    await expect(done).resolves.toEqual({ kind: "saved" });
  });

  it("sends a form that is there when the time is up, even if the page is still loading", async () => {
    vi.useFakeTimers();
    const frame = fakeFrame();
    const doc = editorDoc();
    Object.defineProperty(doc, "readyState", { get: () => "interactive" });
    const done = saveInHiddenEditor({ frame, lists: LISTS, pollMs: 100, formTimeoutMs: 1000 });
    frame.load(EDITOR, doc);
    await vi.advanceTimersByTimeAsync(900);
    expect(submits).toHaveLength(0);
    await vi.advanceTimersByTimeAsync(100);
    expect(submits).toHaveLength(1);
    frame.load(DECK, doc);
    await expect(done).resolves.toEqual({ kind: "saved" });
  });

  it("finds a form that appears after the frame loaded", async () => {
    vi.useFakeTimers();
    const frame = fakeFrame();
    const doc = new DOMParser().parseFromString("<html><body></body></html>", "text/html");
    const done = saveInHiddenEditor({ frame, lists: LISTS, pollMs: 100 });
    frame.load(EDITOR, doc);
    expect(submits).toHaveLength(0);
    doc.body.innerHTML = editorDoc().body.innerHTML;
    await vi.advanceTimersByTimeAsync(100);
    expect(submits).toHaveLength(1);
    frame.load(DECK, doc);
    await expect(done).resolves.toEqual({ kind: "saved" });
  });

  it("is unavailable when LigaMagic doesn't answer the submitted form", async () => {
    vi.useFakeTimers();
    const frame = fakeFrame();
    const done = saveInHiddenEditor({ frame, lists: LISTS, answerTimeoutMs: 5000 });
    frame.load(EDITOR, editorDoc());
    await vi.advanceTimersByTimeAsync(5000);
    await expect(done).resolves.toEqual({ kind: "unavailable", reason: "no-answer" });
    expect(submits).toHaveLength(1);
  });
});

describe("createHiddenFrame", () => {
  it("adds an invisible, unfocusable frame outside <body> and removes it", () => {
    const frame = createHiddenFrame(document, "about:blank");
    const iframe = document.documentElement.querySelector(":scope > iframe") as HTMLIFrameElement;
    expect(iframe).toBeTruthy();
    expect(document.body.contains(iframe)).toBe(false);
    expect(iframe.getAttribute("aria-hidden")).toBe("true");
    expect(iframe.tabIndex).toBe(-1);
    expect(iframe.style.visibility).toBe("hidden");
    frame.remove();
    expect(document.documentElement.querySelector(":scope > iframe")).toBeNull();
  });
});

describe("buildSaveListsWithCards", () => {
  const card = (id: string, name: string, zone: Zone, quantity = 1): DeckCard =>
    ({ id, name, zone, quantity, enrichmentStatus: "ok" }) as DeckCard;

  it("keeps the card behind each line, in line order", () => {
    const { lists, lineCardIds } = buildSaveListsWithCards([
      card("a", "Atraxa, Grand Unifier", "comandante"),
      card("b", "Sol Ring", "mainDeck"),
      card("c", "Forest", "mainDeck", 10),
      card("d", "Ponder", "sideboard"),
    ]);
    const mainLines = lists.main.split("\n");
    expect(lineCardIds.main).toHaveLength(mainLines.length);
    expect(mainLines[lineCardIds.main.indexOf("c")]).toBe("10 Forest");
    expect(mainLines[lineCardIds.main.indexOf("b")]).toBe("1 Sol Ring");
    expect(lineCardIds.commander).toEqual(["a"]);
    expect(lineCardIds.side).toEqual(["d"]);
    expect(lineCardIds.partner).toEqual([]);
  });
});

describe("preloadHiddenEditor", () => {
  it("loads the editor right away, and a save only fills and sends its form", async () => {
    const frames: ReturnType<typeof fakeFrame>[] = [];
    const editor = preloadHiddenEditor(() => {
      const f = fakeFrame();
      frames.push(f);
      return f;
    });
    expect(frames).toHaveLength(1);
    frames[0]!.load(EDITOR, editorDoc());
    expect(submits).toHaveLength(0);

    const done = editor.save({ lists: LISTS });
    // The form was ready: sent at once, in the preloaded frame.
    expect(submits).toHaveLength(1);
    expect(frames).toHaveLength(1);
    frames[0]!.load(DECK, editorDoc());
    await expect(done).resolves.toEqual({ kind: "saved" });
    expect(frames).toHaveLength(1);
  });

  it("waits for a preloaded editor still loading when the user saves", async () => {
    const frames: ReturnType<typeof fakeFrame>[] = [];
    const editor = preloadHiddenEditor(() => {
      const f = fakeFrame();
      frames.push(f);
      return f;
    });
    const done = editor.save({ lists: LISTS });
    expect(submits).toHaveLength(0);
    frames[0]!.load(EDITOR, editorDoc());
    expect(submits).toHaveLength(1);
    frames[0]!.load(DECK, editorDoc());
    await expect(done).resolves.toEqual({ kind: "saved" });
  });

  it("loads a fresh editor for the next try after a save that didn't go through", async () => {
    const frames: ReturnType<typeof fakeFrame>[] = [];
    const editor = preloadHiddenEditor(() => {
      const f = fakeFrame();
      frames.push(f);
      return f;
    });
    const doc = editorDoc();
    onSubmit = () => warn(doc, "Limite de Cards", "Poucas cartas.");
    frames[0]!.load(EDITOR, doc);
    const outcome = await editor.save({ lists: LISTS });
    expect(outcome.kind).toBe("rejected");
    expect(frames[0]!.removed).toBe(true);
    expect(frames).toHaveLength(2);
    expect(frames[1]!.removed).toBe(false);
  });

  it("is unavailable at once when the preloaded frame ended on another page", async () => {
    const frames: ReturnType<typeof fakeFrame>[] = [];
    const editor = preloadHiddenEditor(() => {
      const f = fakeFrame();
      frames.push(f);
      return f;
    });
    frames[0]!.load("https://www.ligamagic.com.br/?view=login", new DOMParser().parseFromString("<html></html>", "text/html"));
    await expect(editor.save({ lists: LISTS })).resolves.toEqual({ kind: "unavailable", reason: "unexpected-page" });
    expect(submits).toHaveLength(0);
  });

  it("loads the editor again when the preloaded one is too old", () => {
    let time = 0;
    const frames: ReturnType<typeof fakeFrame>[] = [];
    const editor = preloadHiddenEditor(
      () => {
        const f = fakeFrame();
        frames.push(f);
        return f;
      },
      { now: () => time, maxAgeMs: 1000 },
    );
    frames[0]!.load(EDITOR, editorDoc());
    time = 1001;
    void editor.save({ lists: LISTS });
    expect(frames[0]!.removed).toBe(true);
    expect(frames).toHaveLength(2);
    expect(submits).toHaveLength(0);
  });

  it("removes the frame when disposed, and loads no other", () => {
    const frames: ReturnType<typeof fakeFrame>[] = [];
    const editor = preloadHiddenEditor(() => {
      const f = fakeFrame();
      frames.push(f);
      return f;
    });
    editor.dispose();
    expect(frames[0]!.removed).toBe(true);
    expect(frames).toHaveLength(1);
  });
});
