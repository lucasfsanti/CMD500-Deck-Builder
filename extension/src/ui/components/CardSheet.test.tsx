import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import type { DeckCard } from "../../lib/deck/types";
import { CardSheet } from "./CardSheet";
import { ligaMagicCardUrl } from "./card-actions";

function card(overrides: Partial<DeckCard> = {}): DeckCard {
  return {
    id: "a",
    name: "Birds of Paradise",
    pageNamePt: "Aves do Paraíso",
    quantity: 2,
    zone: "mainDeck",
    pageLowestPrice: 9.5,
    pageImageUrl: "https://example.com/birds.jpg",
    pageManaCostSymbols: ["G"],
    enrichment: undefined,
    enrichmentStatus: "ok",
    ...overrides,
  };
}

function setup(props: Partial<React.ComponentProps<typeof CardSheet>> = {}) {
  const handlers = {
    onMove: vi.fn(),
    onRemove: vi.fn(),
    onQuantityChange: vi.fn(),
    openPage: vi.fn(),
    copyText: vi.fn(),
    onClose: vi.fn(),
  };
  const result = render(<CardSheet card={card()} {...handlers} {...props} />);
  return { ...handlers, ...result };
}

describe("CardSheet", () => {
  it("is a dialog named after the card, with its image and its other name", () => {
    setup({ nameLanguage: "pt" });
    const dialog = screen.getByRole("dialog", { name: "Aves do Paraíso" });
    expect(dialog).toBeTruthy();
    expect(screen.getByRole("img", { name: "Aves do Paraíso" }).getAttribute("src")).toBe("https://example.com/birds.jpg");
    expect(screen.getByText("Birds of Paradise")).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Fechar" }));
  });

  it("changes the quantity without closing", () => {
    const { onQuantityChange, onClose } = setup();
    fireEvent.click(screen.getByRole("button", { name: "Aumentar quantidade" }));
    expect(onQuantityChange).toHaveBeenCalledWith("a", 3);
    fireEvent.click(screen.getByRole("button", { name: "Diminuir quantidade" }));
    expect(onQuantityChange).toHaveBeenCalledWith("a", 1);
    expect(onClose).not.toHaveBeenCalled();
  });

  it("can't go below one copy", () => {
    setup({ card: card({ quantity: 1 }) });
    expect((screen.getByRole("button", { name: "Diminuir quantidade" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("offers the menu's actions, and each closes the sheet", () => {
    const { onMove, openPage, onRemove, onClose } = setup();
    const labels = screen.getAllByRole("listitem").map((el) => el.textContent);
    expect(labels).toEqual([
      "Mover para Comandante",
      "Mover para Comandante Parceiro",
      "Mover para Sideboard",
      "Mover para Maybeboard",
      "Copiar nome",
      "Ver na LigaMagic",
      "Ver no Scryfall",
      "Excluir",
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Mover para Sideboard" }));
    expect(onMove).toHaveBeenCalledWith("a", "sideboard");
    fireEvent.click(screen.getByRole("button", { name: "Ver na LigaMagic" }));
    expect(openPage).toHaveBeenCalledWith(ligaMagicCardUrl(card()));
    fireEvent.click(screen.getByRole("button", { name: "Excluir" }));
    expect(onRemove).toHaveBeenCalledWith("a");
    expect(onClose).toHaveBeenCalledTimes(3);
  });

  it("shows the commander's quantity without a stepper", () => {
    setup({ card: card({ zone: "comandante", quantity: 1 }) });
    expect(screen.queryByRole("button", { name: "Aumentar quantidade" })).toBeNull();
    expect(screen.getByText("Quantidade")).toBeTruthy();
  });

  it("closes on Escape, on the ✕ and on a tap outside, but not on a tap inside", () => {
    const { onClose, container } = setup();
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    fireEvent.click(screen.getByRole("button", { name: "Fechar" }));
    fireEvent.click(container.querySelector(".lmde-sheet-backdrop")!);
    expect(onClose).toHaveBeenCalledTimes(3);
    fireEvent.click(screen.getByRole("dialog"));
    expect(onClose).toHaveBeenCalledTimes(3);
  });

  it("keeps Tab inside the sheet", () => {
    setup();
    const close = screen.getByRole("button", { name: "Fechar" });
    const remove = screen.getByRole("button", { name: "Excluir" });
    remove.focus();
    fireEvent.keyDown(remove, { key: "Tab" });
    expect(document.activeElement).toBe(close);
    fireEvent.keyDown(close, { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(remove);
  });
});
