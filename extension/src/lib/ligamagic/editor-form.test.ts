import { describe, expect, it } from "vitest";
import { fillForm, keepEditorCommanderOrder } from "./editor-form";
import type { SaveLineCardIds, SaveLists } from "./save-handoff";

// The fields as LigaMagic's editor loads them for a partner deck: names in
// Portuguese without accents, with the printing chosen for each.
function editorForm(commander: string, partner: string): HTMLFormElement {
  document.body.innerHTML = `
    <form id="formNewDeck">
      <input name="txt_deck_commander" value="${commander}">
      <select name="txt_deck_commander_edicao"><option value=""></option><option value="c20" selected>C20</option></select>
      <input name="txt_deck_commanderparceiro" value="${partner}">
      <select name="txt_deck_commanderparceiro_edicao"><option value=""></option><option value="cmr" selected>CMR</option></select>
      <textarea name="txt_deck"></textarea><textarea name="txt_side"></textarea><textarea name="txt_maybe"></textarea>
    </form>`;
  return document.querySelector("form")!;
}

const field = (name: string) => document.querySelector<HTMLInputElement>(`[name="${name}"]`)!.value;

// What the deckbuilder sends after reading "Comandante (2)" in name order:
// Tymna first, so Tymna as commander.
const lists: SaveLists = {
  commander: "Tymna the Weaver",
  partner: "Thrasios, Triton Hero",
  commanderAliases: ["Tymna the Weaver", "Timna, a Tecelã"],
  partnerAliases: ["Thrasios, Triton Hero", "Trásio, Herói Talassido"],
  main: "1 Sol Ring",
  side: "",
  maybe: "",
};
const ids: SaveLineCardIds = { commander: ["tymna"], partner: ["thrasios"], main: ["sol"], side: [], maybe: [] };

describe("keepEditorCommanderOrder", () => {
  it("keeps the editor's commander when the save holds the same pair the other way round", () => {
    const form = editorForm("Trasio, Heroi Talassido", "Timna, a Tecela");
    const kept = keepEditorCommanderOrder(form, lists, ids);
    expect([kept.lists.commander, kept.lists.partner]).toEqual(["Thrasios, Triton Hero", "Tymna the Weaver"]);
    expect([kept.lineCardIds?.commander, kept.lineCardIds?.partner]).toEqual([["thrasios"], ["tymna"]]);
  });

  it("changes nothing when the editor already has that order", () => {
    const form = editorForm("Timna, a Tecela", "Trasio, Heroi Talassido");
    expect(keepEditorCommanderOrder(form, lists, ids).lists).toBe(lists);
  });

  it("changes nothing when the pair is a new one", () => {
    const form = editorForm("Trasio, Heroi Talassido", "Kraum, Ludevic's Opus");
    expect(keepEditorCommanderOrder(form, lists, ids).lists).toBe(lists);
  });
});

describe("fillForm", () => {
  it("keeps both chosen printings when commander and partner stay, though the editor spells them in Portuguese", () => {
    const form = editorForm("Trasio, Heroi Talassido", "Timna, a Tecela");
    fillForm(form, keepEditorCommanderOrder(form, lists));
    expect(field("txt_deck_commander")).toBe("Thrasios, Triton Hero");
    expect(field("txt_deck_commander_edicao")).toBe("c20");
    expect(field("txt_deck_commanderparceiro_edicao")).toBe("cmr");
  });

  it("clears a printing whose card left its field", () => {
    const form = editorForm("Trasio, Heroi Talassido", "Kraum, Ludevic's Opus");
    fillForm(form, { lists: { ...lists, commander: "Thrasios, Triton Hero", commanderAliases: lists.partnerAliases } });
    expect(field("txt_deck_commander_edicao")).toBe("c20");
    expect(field("txt_deck_commanderparceiro_edicao")).toBe("");
  });
});
