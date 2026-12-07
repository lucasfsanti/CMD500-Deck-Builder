import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { DndContext } from "@dnd-kit/core";
import { CardVisualTile } from "./CardVisualTile";
import type { DeckCard } from "../../lib/deck/types";

// Delegates to the real useSortable for every existing test (mockTransform/
// mockIsDragging stay null), only overriding the specific field a test
// explicitly sets — see CardRow.test.tsx's identical pattern.
const { mockTransform, mockIsDragging } = vi.hoisted(() => ({
  mockTransform: { current: null as { x: number; y: number; scaleX: number; scaleY: number } | null },
  mockIsDragging: { current: null as boolean | null },
}));
vi.mock("@dnd-kit/sortable", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@dnd-kit/sortable")>();
  return {
    ...actual,
    useSortable: (...args: Parameters<typeof actual.useSortable>) => {
      const real = actual.useSortable(...args);
      const withTransform = mockTransform.current
        ? { ...real, transform: mockTransform.current, transition: "transform 200ms ease" }
        : real;
      if (mockIsDragging.current === null) return withTransform;
      return { ...withTransform, isDragging: mockIsDragging.current };
    },
  };
});

function card(overrides: Partial<DeckCard> = {}): DeckCard {
  return {
    id: "a",
    name: "Sol Ring",
    quantity: 1,
    zone: "mainDeck",
    pageLowestPrice: 4,
    pageImageUrl: undefined,
    pageManaCostSymbols: undefined,
    pageNamePt: undefined,
    enrichment: {
      name: "Sol Ring",
      typeLine: "Artifact",
      colorIdentity: [],
      cmc: 1,
      layout: "normal",
      legalInCommander: true,
      scryfallId: "a",
      imageUrl: "https://cards.scryfall.io/normal/sol-ring.jpg",
      faceManaCosts: undefined,
    },
    enrichmentStatus: "ok",
    ...overrides,
  };
}

function renderTile(props: Partial<Parameters<typeof CardVisualTile>[0]> = {}) {
  return render(
    <DndContext>
      <CardVisualTile card={card()} {...props} />
    </DndContext>,
  );
}

describe("CardVisualTile (task 4.2)", () => {
  it("renders artwork and price, with the name available as the artwork's alt text", () => {
    renderTile();
    const img = screen.getByAltText("Sol Ring") as HTMLImageElement;
    expect(img.src).toBe("https://cards.scryfall.io/normal/sol-ring.jpg");
    expect(screen.getByText("R$4,00")).toBeTruthy();
  });

  it("shows no visible name caption at default (grid) size (task 8.2)", () => {
    const { container } = renderTile();
    expect(container.querySelector(".c500-tile__caption")).toBeNull();
  });

  it("shows the illegal marker on the artwork tile", () => {
    const { container } = renderTile({ illegal: true });
    expect(container.querySelector(".c500-card__badge--illegal")).not.toBeNull();
  });

  it("shows the over-budget marker on the price, distinct from the illegal marker", () => {
    const { container } = renderTile({ illegal: true, overBudget: true });
    expect(container.querySelector(".c500-card__badge--illegal")).not.toBeNull();
    expect(container.querySelector(".c500-card__price--over-budget")).not.toBeNull();
  });
});

describe("CardVisualTile name-language toggle (card-name-language spec)", () => {
  it("shows the English name by default", () => {
    renderTile({ card: card({ pageNamePt: "Anel Solar" }) });
    expect(screen.getByAltText("Sol Ring")).not.toBeNull();
  });

  it("shows the Portuguese name in artwork alt text and aria-labels when nameLanguage is pt", () => {
    renderTile({
      card: card({ pageNamePt: "Anel Solar" }),
      nameLanguage: "pt",
      onContextMenu: () => {},
    });
    expect(screen.getByAltText("Anel Solar")).not.toBeNull();
    expect(screen.getByLabelText("Ações para Anel Solar")).not.toBeNull();
  });

  it("falls back to the English name in Portuguese mode when pageNamePt is undefined", () => {
    renderTile({ card: card({ pageNamePt: undefined }), nameLanguage: "pt" });
    expect(screen.getByAltText("Sol Ring")).not.toBeNull();
  });
});

describe("CardVisualTile quantity field scoped to basic lands", () => {
  it("shows no quantity field for a non-basic card", () => {
    renderTile();
    expect(screen.queryByLabelText("quantidade de Sol Ring")).toBeNull();
  });

  it("shows an editable quantity field for a basic land", () => {
    renderTile({ card: card({ name: "Island", quantity: 20 }) });
    expect(screen.getByLabelText("quantidade de Island")).toHaveProperty("value", "20");
  });

  it("calls onQuantityChange when a basic land's quantity input changes", () => {
    let changedTo: number | undefined;
    renderTile({
      card: card({ name: "Island" }),
      onQuantityChange: (_id, qty) => (changedTo = qty),
    });
    const input = screen.getByLabelText("quantidade de Island");
    fireEvent.change(input, { target: { value: "4" } });
    expect(changedTo).toBe(4);
  });

  it("shows the quantity stepper and no price for a basic land", () => {
    const { container } = renderTile({ card: card({ name: "Island" }) });
    expect(container.querySelector(".c500-qty-stepper")).not.toBeNull();
    expect(screen.queryByText("R$4,00")).toBeNull();
  });

  it("shows the price and no quantity stepper for a non-basic card", () => {
    const { container } = renderTile();
    expect(container.querySelector(".c500-qty-stepper")).toBeNull();
    expect(screen.getByText("R$4,00")).toBeTruthy();
  });
});

describe("CardVisualTile price edit (deck-organizer manual-price-edit)", () => {
  it("commits a new price on click + Enter", () => {
    let changed: [string, number | undefined] | undefined;
    renderTile({ onPriceChange: (id, price) => (changed = [id, price]) });

    fireEvent.click(screen.getByText("R$4,00"));
    const input = screen.getByLabelText("editar preço de Sol Ring");
    fireEvent.change(input, { target: { value: "15" } });
    fireEvent.keyDown(input, { key: "Enter" });

    expect(changed).toEqual(["a", 15]);
  });

  it("does not trigger a drag when clicking into the price editor", () => {
    const ancestorPointerDown = vi.fn();
    render(
      <div onPointerDown={ancestorPointerDown}>
        <DndContext>
          <CardVisualTile card={card()} onPriceChange={() => {}} />
        </DndContext>
      </div>,
    );

    fireEvent.pointerDown(screen.getByText("R$4,00"));
    expect(ancestorPointerDown).not.toHaveBeenCalled();
  });
});

describe("CardVisualTile menu button", () => {
  it("opens the card's menu (the right-click one) for this card", () => {
    const onContextMenu = vi.fn();
    renderTile({ onContextMenu });
    fireEvent.click(screen.getByLabelText("Ações para Sol Ring"));
    expect(onContextMenu).toHaveBeenCalledWith(expect.objectContaining({ id: "a" }), expect.any(Number), expect.any(Number));
  });

  it("does not render a menu button when onContextMenu is not provided", () => {
    renderTile({ onRemove: () => {} });
    expect(screen.queryByLabelText("Ações para Sol Ring")).toBeNull();
  });

  it("stops the pointerdown from bubbling past it, so the tile's own drag-start listener never sees it", () => {
    // Same reasoning as CardRow's equivalent test: dnd-kit's drag-activation
    // listener is a React onPointerDown prop spread onto the tile, so an
    // ancestor's React onPointerDown stands in for it here.
    const ancestorPointerDown = vi.fn();
    render(
      <div onPointerDown={ancestorPointerDown}>
        <DndContext>
          <CardVisualTile card={card()} onContextMenu={() => {}} />
        </DndContext>
      </div>,
    );

    fireEvent.pointerDown(screen.getByLabelText("Ações para Sol Ring"));
    expect(ancestorPointerDown).not.toHaveBeenCalled();
  });
});

describe("CardVisualTile: no color-identity rail", () => {
  it("draws no colored left edge", () => {
    const { container } = renderTile({ card: card({ enrichment: { ...card().enrichment!, colorIdentity: ["R", "G"] } }) });
    const el = container.querySelector(".c500-tile__art") as HTMLElement;
    expect(el.style.borderLeftColor).toBe("");
  });
});

describe("CardVisualTile hover (side preview)", () => {
  it("reports the card when the pointer enters the tile", () => {
    const onHover = vi.fn();
    const { container } = renderTile({ onHover });
    fireEvent.pointerEnter(container.querySelector(".c500-tile")!);
    expect(onHover).toHaveBeenCalledWith(expect.objectContaining({ name: "Sol Ring" }));
  });
});

describe("CardVisualTile missing-artwork fallback (task 4.3)", () => {
  it("shows a placeholder tile with the card's name when enrichment is unavailable", () => {
    renderTile({
      card: card({ enrichment: undefined, enrichmentStatus: "unavailable" }),
    });
    expect(screen.queryByRole("img")).toBeNull();
    const placeholders = screen.getAllByText("Sol Ring");
    expect(placeholders.length).toBeGreaterThan(0);
  });

  it("shows a placeholder tile with the card's name when the card was not found", () => {
    renderTile({
      card: card({ enrichment: undefined, enrichmentStatus: "not-found" }),
    });
    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getAllByText("Sol Ring").length).toBeGreaterThan(0);
  });

  it("shows a placeholder (not a broken image) while enrichment is still pending", () => {
    renderTile({
      card: card({ enrichment: undefined, enrichmentStatus: "pending" }),
    });
    expect(screen.queryByRole("img")).toBeNull();
  });
});

describe("CardVisualTile artwork source preference (task 3.2)", () => {
  it("shows the page-captured image, not a placeholder, when Scryfall enrichment failed", () => {
    renderTile({
      card: card({
        pageImageUrl: "https://repositorio.sbrauble.com/example.jpg",
        enrichment: undefined,
        enrichmentStatus: "unavailable",
      }),
    });
    const img = screen.getByAltText("Sol Ring") as HTMLImageElement;
    expect(img.src).toBe("https://repositorio.sbrauble.com/example.jpg");
  });

  it("falls back to Scryfall's image when the page didn't have one", () => {
    renderTile({
      card: card({ pageImageUrl: undefined }),
    });
    const img = screen.getByAltText("Sol Ring") as HTMLImageElement;
    expect(img.src).toBe("https://cards.scryfall.io/normal/sol-ring.jpg");
  });

  it("shows a placeholder only when neither source resolves", () => {
    renderTile({
      card: card({ pageImageUrl: undefined, enrichment: undefined, enrichmentStatus: "unavailable" }),
    });
    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.getAllByText("Sol Ring").length).toBeGreaterThan(0);
  });
});

describe("CardVisualTile reorder-preview transform (zone-header-and-reorder-preview)", () => {
  afterEach(() => {
    mockTransform.current = null;
    mockIsDragging.current = null;
  });

  it("keeps the dragging class applied while isDragging is true (now fully hidden via CSS, not just faded)", () => {
    mockIsDragging.current = true;
    const { container } = renderTile();
    expect(container.querySelector(".c500-tile--dragging")).not.toBeNull();
  });

  it("does not apply the dragging class while isDragging is false", () => {
    mockIsDragging.current = false;
    const { container } = renderTile();
    expect(container.querySelector(".c500-tile--dragging")).toBeNull();
  });

  it("applies the transform/transition useSortable reports to the tile's own style", () => {
    mockTransform.current = { x: 12, y: -8, scaleX: 1, scaleY: 1 };
    const { container } = renderTile();
    const tile = container.querySelector(".c500-tile") as HTMLElement;
    expect(tile.style.transform).toBe("translate3d(12px, -8px, 0) scaleX(1) scaleY(1)");
    expect(tile.style.transition).toBe("transform 200ms ease");
  });

  it("renders no transform when useSortable reports none (unchanged default behavior)", () => {
    const { container } = renderTile();
    const tile = container.querySelector(".c500-tile") as HTMLElement;
    expect(tile.style.transform).toBe("");
  });
});
