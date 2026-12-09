import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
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

  describe("pulling it down", () => {
    function pull(el: Element, from: number, to: number, steps = 4) {
      fireEvent.touchStart(el, { touches: [{ clientX: 100, clientY: from }] });
      for (let i = 1; i <= steps; i++) {
        fireEvent.touchMove(el, { touches: [{ clientX: 100, clientY: from + ((to - from) * i) / steps }] });
      }
      fireEvent.touchEnd(el, { touches: [] });
    }

    it("closes when pulled far enough", async () => {
      const { onClose } = setup();
      const dialog = screen.getByRole("dialog");
      pull(screen.getByRole("heading"), 100, 300);
      expect(dialog.style.transform).toBe("translateY(100%)");
      await waitFor(() => expect(onClose).toHaveBeenCalledTimes(1));
    });

    it("goes back up after a short pull", async () => {
      const { onClose } = setup();
      const dialog = screen.getByRole("dialog");
      fireEvent.touchStart(dialog, { touches: [{ clientX: 100, clientY: 100 }] });
      fireEvent.touchMove(dialog, { touches: [{ clientX: 100, clientY: 140 }] });
      expect(dialog.style.transform).toBe("translateY(40px)");
      fireEvent.touchEnd(dialog, { touches: [] });
      expect(dialog.style.transform).toBe("");
      await new Promise((r) => setTimeout(r, 250));
      expect(onClose).not.toHaveBeenCalled();
    });

    it("lets the actions scroll back up before it pulls", async () => {
      const { onClose, container } = setup();
      const body = container.querySelector<HTMLElement>(".lmde-sheet__body")!;
      body.scrollTop = 120;
      pull(screen.getByRole("button", { name: "Excluir" }), 100, 300);
      expect(screen.getByRole("dialog").style.transform).toBe("");
      await new Promise((r) => setTimeout(r, 250));
      expect(onClose).not.toHaveBeenCalled();

      // At the top, the same pull on the actions closes it.
      body.scrollTop = 0;
      pull(screen.getByRole("button", { name: "Excluir" }), 100, 300);
      await waitFor(() => expect(onClose).toHaveBeenCalledTimes(1));
    });

    it("leaves a swipe up or sideways alone", () => {
      setup();
      const dialog = screen.getByRole("dialog");
      pull(dialog, 300, 100);
      expect(dialog.style.transform).toBe("");
      fireEvent.touchStart(dialog, { touches: [{ clientX: 100, clientY: 100 }] });
      fireEvent.touchMove(dialog, { touches: [{ clientX: 200, clientY: 120 }] });
      fireEvent.touchMove(dialog, { touches: [{ clientX: 260, clientY: 200 }] });
      expect(dialog.style.transform).toBe("");
    });
  });
});
