import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { DeckValidationButton } from "./DeckValidationButton";
import { formatById } from "../../lib/format/formats";
import type { DeckCheck } from "../../lib/validation/check-deck";
import type { LegalityResult } from "../../lib/legality/check-legality";
import type { DeckCard } from "../../lib/deck/types";

const COMMANDER_500 = formatById("35")!;
const DUEL_500 = formatById("31")!;
const OK: LegalityResult = { status: "ok", illegalCardIds: new Set() };

function card(id: string, name: string, pageNamePt?: string): DeckCard {
  return {
    id,
    name,
    quantity: 1,
    zone: "mainDeck",
    pageLowestPrice: 1,
    pageImageUrl: undefined,
    pageManaCostSymbols: undefined,
    pageNamePt,
    enrichment: undefined,
    enrichmentStatus: "ok",
  };
}

const CARDS = [card("a", "Balance", "Equilíbrio"), card("b", "Counterspell", "Anular Feitiço")];

const INVALID: DeckCheck = {
  state: "invalid",
  problems: [
    { category: "zones", cardId: "b", text: "fora da identidade de cor do comandante (G)" },
    { category: "cards", cardId: "a", text: "banida em Commander 500" },
    { category: "quantities", text: "O deck tem 88 de 100 cartas, comandante incluído: faltam 12 cartas" },
    { category: "budget", text: "Valor de R$548,00, R$48,00 acima do limite de R$500,00" },
  ],
  notices: ["1 carta sem preço: o valor do deck pode estar abaixo do real."],
};

function renderButton(check: DeckCheck, extra: Partial<Parameters<typeof DeckValidationButton>[0]> = {}) {
  const onShowCard = vi.fn();
  render(
    <DeckValidationButton
      check={check}
      legality={OK}
      format={COMMANDER_500}
      cards={CARDS}
      nameLanguage="en"
      onShowCard={onShowCard}
      {...extra}
    />,
  );
  return { onShowCard, button: screen.getByRole("button", { name: /^Validação:/ }) };
}

afterEach(() => vi.unstubAllGlobals());

describe("DeckValidationButton", () => {
  it("says the deck is valid, with a check", () => {
    const { button } = renderButton({ state: "valid", problems: [], notices: [] });
    expect(button.textContent).toBe("Válido");
    expect(button.getAttribute("aria-label")).toBe("Validação: Deck válido em Commander 500");
    expect(button.classList.contains("lmde-validation--valid")).toBe(true);
  });

  it("counts the problems of an invalid deck", () => {
    const { button } = renderButton(INVALID);
    expect(button.textContent).toBe("4 problemas");
    expect(button.getAttribute("aria-label")).toBe("Validação: 4 problemas em Commander 500");
    expect(button.classList.contains("lmde-validation--invalid")).toBe(true);
  });

  it("is neutral, not valid, when the legality couldn't be checked", () => {
    const { button } = renderButton({ state: "unverified", problems: [], notices: ["x"] });
    expect(button.textContent).toBe("Não verificado");
    expect(button.classList.contains("lmde-validation--unverified")).toBe(true);
  });

  it("opens the problems grouped by kind, in a fixed order, with the notices and the format", () => {
    const { button } = renderButton(INVALID);
    expect(button.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    const panel = screen.getByRole("dialog", { name: "Validação do deck" });
    expect([...panel.querySelectorAll("h3")].map((h) => h.textContent)).toEqual([
      "Cartas inválidas (1)",
      "Quantidades (1)",
      "Orçamento (1)",
      "Comandante e zonas (1)",
      "Avisos",
    ]);
    expect([...panel.querySelectorAll("li")].map((li) => li.textContent)).toEqual([
      "Balance: banida em Commander 500",
      "O deck tem 88 de 100 cartas, comandante incluído: faltam 12 cartas",
      "Valor de R$548,00, R$48,00 acima do limite de R$500,00",
      "Counterspell: fora da identidade de cor do comandante (G)",
      "1 carta sem preço: o valor do deck pode estar abaixo do real.",
    ]);
    expect(panel.textContent).toContain("Formato: Commander 500");
    // Focus goes to the first card.
    expect(document.activeElement).toBe(within(panel).getByRole("button", { name: "Balance" }));
  });

  it("names the cards in the deck's language", () => {
    const { button } = renderButton(INVALID, { nameLanguage: "pt" });
    fireEvent.click(button);
    expect(screen.getByRole("button", { name: "Equilíbrio" })).toBeTruthy();
  });

  it("shows a card in the deck on a click, and closes", () => {
    const { button, onShowCard } = renderButton(INVALID);
    fireEvent.click(button);
    fireEvent.click(screen.getByRole("button", { name: "Counterspell" }));
    expect(onShowCard).toHaveBeenCalledWith("b");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("closes on Escape, giving focus back to the button, and on a click outside", () => {
    const { button } = renderButton(INVALID);
    fireEvent.click(button);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(button);
    fireEvent.click(button);
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("keeps the Duel banlist's date in the details", () => {
    const { button } = renderButton({ state: "valid", problems: [], notices: [] }, { format: DUEL_500 });
    fireEvent.click(button);
    expect(screen.getByRole("dialog").textContent).toMatch(/Lista de banidos do Duel atualizada em/);
  });

  it("on a small screen, opens the details as a sheet from the bottom", () => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn((query: string) => ({ matches: query === "(max-width: 900px)", addEventListener() {}, removeEventListener() {} })),
    );
    const { button } = renderButton(INVALID);
    fireEvent.click(button);
    const sheet = screen.getByRole("dialog", { name: "Validação do deck" });
    expect(sheet.tagName).toBe("DIALOG");
    expect(sheet.querySelector(".lmde-sheet.lmde-validation__sheet")).not.toBeNull();
    expect(within(sheet).getByText("Balance")).toBeTruthy();
    fireEvent.click(within(sheet).getByRole("button", { name: "Fechar" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

describe("DeckValidationButton's label on a phone", () => {
  it("keeps the number apart from the words, which a phone leaves out", () => {
    render(
      <DeckValidationButton check={INVALID} legality={OK} format={COMMANDER_500} cards={CARDS} nameLanguage="en" />,
    );
    const button = screen.getByRole("button", { name: /^Validação:/ });
    expect(button.querySelector(".lmde-validation__number")?.textContent).toBe("4");
    expect(button.querySelector(".lmde-validation__words")?.textContent).toBe(" problemas");
  });
});
