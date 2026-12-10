import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { DndContext } from "@dnd-kit/core";
import type { SortableContextProps } from "@dnd-kit/sortable";
import { ZoneSection, type ViewMode } from "./ZoneSection";
import type { DeckCard } from "../../lib/deck/types";

const { sortableContextSpy } = vi.hoisted(() => ({ sortableContextSpy: vi.fn() }));
vi.mock("@dnd-kit/sortable", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@dnd-kit/sortable")>();
  return {
    ...actual,
    SortableContext: (props: SortableContextProps) => {
      sortableContextSpy(props.items);
      return <actual.SortableContext {...props} />;
    },
  };
});

function card(): DeckCard {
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
  };
}

function renderZone(viewMode?: ViewMode, onQuantityChange = vi.fn()) {
  return {
    onQuantityChange,
    ...render(
      <DndContext>
        <ZoneSection
          zone="mainDeck"
          cards={[card()]}
          viewMode={viewMode}
          onQuantityChange={onQuantityChange}
        />
      </DndContext>,
    ),
  };
}

function basicLandCard(): DeckCard {
  return { ...card(), name: "Island", enrichment: { ...card().enrichment!, name: "Island" } };
}

function coloredCard(id: string, colorIdentity: string[]): DeckCard {
  return {
    ...card(),
    id,
    name: id,
    enrichment: { ...card().enrichment!, name: id, colorIdentity },
  };
}

describe("ZoneSection view-mode switching (task 4.4)", () => {
  it("defaults to List view, rendering CardRow (a name/price row, no artwork)", () => {
    const { container } = renderZone();
    expect(container.querySelector(".lmde-card")).not.toBeNull();
    expect(container.querySelector(".lmde-tile")).toBeNull();
  });

  it("renders CardVisualTile artwork tiles when switched to Visual", () => {
    const { container } = renderZone("visual");
    expect(container.querySelector(".lmde-tile")).not.toBeNull();
    expect(container.querySelector(".lmde-card")).toBeNull();
    expect(screen.getByAltText("Sol Ring")).toBeTruthy();
  });

  it("passes onQuantityChange through correctly in Visual mode", () => {
    const onQuantityChange = vi.fn();
    render(
      <DndContext>
        <ZoneSection
          zone="mainDeck"
          cards={[basicLandCard()]}
          viewMode="visual"
          onQuantityChange={onQuantityChange}
        />
      </DndContext>,
    );
    const input = screen.getByLabelText("quantidade de Island");
    fireEvent.change(input, { target: { value: "3" } });
    fireEvent.blur(input);
    expect(onQuantityChange).toHaveBeenCalledWith("a", 3);
  });

  it("draws Stacks view as a column of artwork-only cards with a quantity badge", () => {
    const two = { ...card(), quantity: 2 };
    const { container } = render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[two, { ...card(), id: "b", name: "Mana Vault" }]} viewMode="stacks" />
      </DndContext>,
    );
    expect(container.querySelector(".lmde-zone__dropzone--stacks")).not.toBeNull();
    const stack = container.querySelector(".lmde-stack");
    expect(stack?.querySelectorAll(".lmde-tile--stack")).toHaveLength(2);
    // No quantity field or price: those are in the card's menu.
    expect(container.querySelector(".lmde-tile__footer")).toBeNull();
    expect(screen.getByLabelText("2 cópias").textContent).toBe("2");
    // A single copy's badge shows only on hover or in front (CSS).
    expect(screen.getByLabelText("1 cópia").classList.contains("lmde-tile__qty-badge--single")).toBe(true);
  });

  it("draws the compact grid with small artwork-only tiles", () => {
    const { container } = renderZone("compact");
    expect(container.querySelector(".lmde-tile-grid--compact .lmde-tile--compact")).not.toBeNull();
    expect(container.querySelector(".lmde-tile__footer")).toBeNull();
  });

  it("frames an illegal card in red in Stacks and compact views", () => {
    const { container } = render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} viewMode="compact" illegalCardIds={new Set(["a"])} />
      </DndContext>,
    );
    expect(container.querySelector(".lmde-tile--illegal")).not.toBeNull();
  });

  it("still marks the drop target for drag-and-drop in Visual mode", () => {
    const { container } = renderZone("visual");
    expect(container.querySelector(".lmde-zone__dropzone")).not.toBeNull();
  });

  it("passes onCardContextMenu through to the rendered card's menu button", () => {
    const onCardContextMenu = vi.fn();
    render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} onCardContextMenu={onCardContextMenu} />
      </DndContext>,
    );
    fireEvent.click(screen.getByLabelText("Ações para Sol Ring"));
    expect(onCardContextMenu).toHaveBeenCalledWith(expect.objectContaining({ id: "a" }), expect.any(Number), expect.any(Number));
  });

  it("passes onPriceChange through to the rendered card", () => {
    const onPriceChange = vi.fn();
    render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} onPriceChange={onPriceChange} />
      </DndContext>,
    );
    fireEvent.click(screen.getByText("R$4,00"));
    const input = screen.getByLabelText("editar preço de Sol Ring");
    fireEvent.change(input, { target: { value: "9" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onPriceChange).toHaveBeenCalledWith("a", 9);
  });

  it("gives each group its own SortableContext, scoped to that group's own card ids (custom-group-order)", () => {
    sortableContextSpy.mockClear();
    const cards = [
      coloredCard("Red Card", ["R"]),
      coloredCard("Blue Card", ["U"]),
      { ...coloredCard("Second Blue Card", ["U"]), id: "Second Blue Card" },
    ];
    render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={cards} groupingAxis="color" />
      </DndContext>,
    );

    const callsItems = sortableContextSpy.mock.calls.map((call) => call[0]);
    expect(callsItems).toContainEqual(["Red Card"]);
    expect(callsItems).toContainEqual(["Blue Card", "Second Blue Card"]);
    // No call mixes ids across the Red and Blue groups.
    for (const items of callsItems) {
      const hasRed = items.includes("Red Card");
      const hasBlue = items.includes("Blue Card") || items.includes("Second Blue Card");
      expect(hasRed && hasBlue).toBe(false);
    }
  });

  it("gives each group its own SortableContext in Visual mode too (custom-group-order, card-visual-view parity)", () => {
    sortableContextSpy.mockClear();
    const cards = [
      coloredCard("Red Card", ["R"]),
      coloredCard("Blue Card", ["U"]),
      { ...coloredCard("Second Blue Card", ["U"]), id: "Second Blue Card" },
    ];
    render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={cards} groupingAxis="color" viewMode="visual" />
      </DndContext>,
    );

    const callsItems = sortableContextSpy.mock.calls.map((call) => call[0]);
    expect(callsItems).toContainEqual(["Red Card"]);
    expect(callsItems).toContainEqual(["Blue Card", "Second Blue Card"]);
  });

  it("passes onPriceChange through to the rendered tile in Visual mode", () => {
    const onPriceChange = vi.fn();
    render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} viewMode="visual" onPriceChange={onPriceChange} />
      </DndContext>,
    );
    fireEvent.click(screen.getByText("R$4,00"));
    const input = screen.getByLabelText("editar preço de Sol Ring");
    fireEvent.change(input, { target: { value: "9" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onPriceChange).toHaveBeenCalledWith("a", 9);
  });
});

describe("ZoneSection lead groups (Comandante/Comandante Parceiro inside Main Deck)", () => {
  const commander = { ...card(), id: "c", name: "Voja", zone: "comandante" as const };

  it("shows a lead zone as the first group, titled with its zone's name", () => {
    const { container } = render(
      <DndContext>
        <ZoneSection
          zone="mainDeck"
          cards={[card()]}
          leadGroups={[{ zone: "comandante", cards: [commander] }]}
        />
      </DndContext>,
    );
    const labels = Array.from(container.querySelectorAll(".lmde-group__label")).map((el) => el.textContent);
    expect(labels).toEqual(["Comandante(1)", "Artefatos(1)"]);
    // Its own drop target, distinct from Main Deck's.
    expect(container.querySelector(".lmde-group--lead[data-zone='comandante']")).not.toBeNull();
    // Main Deck's header counts only its own cards.
    expect(container.querySelector(".lmde-zone__title")?.textContent).toBe("Main Deck(1)");
  });

  it("hides a lead zone that holds no card", () => {
    const { container } = render(
      <DndContext>
        <ZoneSection
          zone="mainDeck"
          cards={[card()]}
          leadGroups={[
            { zone: "comandante", cards: [commander] },
            { zone: "comandanteParceiro", cards: [] },
          ]}
        />
      </DndContext>,
    );
    expect(screen.queryByText("Comandante Parceiro")).toBeNull();
    expect(container.querySelector(".lmde-group--lead[data-zone='comandanteParceiro']")).toBeNull();
  });

  it("follows the view toggle", () => {
    const { container } = render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[]} viewMode="visual" leadGroups={[{ zone: "comandante", cards: [commander] }]} />
      </DndContext>,
    );
    expect(container.querySelector(".lmde-group--lead .lmde-tile")).not.toBeNull();
  });

  it("gives the Comandante's card a menu button too", () => {
    const onCardContextMenu = vi.fn();
    render(
      <DndContext>
        <ZoneSection
          zone="mainDeck"
          cards={[]}
          onRemoveCard={vi.fn()}
          onCardContextMenu={onCardContextMenu}
          leadGroups={[{ zone: "comandante", cards: [commander] }]}
        />
      </DndContext>,
    );
    fireEvent.click(screen.getByLabelText("Ações para Voja"));
    expect(onCardContextMenu).toHaveBeenCalledTimes(1);
  });

  it("keeps an empty Comandante slot as a drop target in commander formats", () => {
    const { container } = render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[]} leadGroups={[{ zone: "comandante", cards: [], showWhenEmpty: true }]} />
      </DndContext>,
    );
    expect(container.querySelector(".lmde-group--lead[data-zone='comandante']")).not.toBeNull();
    expect(screen.getByText(/Arraste uma carta para cá/)).toBeTruthy();
  });

  it("is hidden with the rest of the zone while it is collapsed", () => {
    render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[]} collapsed leadGroups={[{ zone: "comandante", cards: [commander] }]} />
      </DndContext>,
    );
    expect(screen.queryByText("Voja")).toBeNull();
  });

  it("reports the hovered card for the side preview", () => {
    const onCardHover = vi.fn();
    const { container } = render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[]} onCardHover={onCardHover} leadGroups={[{ zone: "comandante", cards: [commander] }]} />
      </DndContext>,
    );
    fireEvent.pointerEnter(container.querySelector(".lmde-card")!);
    expect(onCardHover).toHaveBeenCalledWith(expect.objectContaining({ name: "Voja" }));
    // The side preview replaces the floating one at the pointer.
    expect(container.querySelector(".lmde-hover-preview")).toBeNull();
  });
});

describe("ZoneSection column layout", () => {
  it("flows List view through columns", () => {
    const { container } = render(
      <DndContext>
        <ZoneSection zone="maybeboard" cards={[card()]} viewMode="list" />
      </DndContext>,
    );
    expect(container.querySelector(".lmde-zone__dropzone--columns")).not.toBeNull();
  });

  it("uses the tile grid, not columns, in Visual view", () => {
    const { container } = render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} viewMode="visual" />
      </DndContext>,
    );
    expect(container.querySelector(".lmde-zone__dropzone--columns")).toBeNull();
    expect(container.querySelector(".lmde-tile-grid")).not.toBeNull();
  });
});

describe("ZoneSection grouping-axis switching (task 4.2)", () => {
  const cards = [coloredCard("Red Card", ["R"]), coloredCard("Blue Card", ["U"])];

  it("groups by Type by default", () => {
    render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={cards} />
      </DndContext>,
    );
    // Type group titles are plural, as on Moxfield.
    expect(screen.getByText("Artefatos")).toBeTruthy();
  });

  it("re-renders grouped by Color when the axis switches", () => {
    render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={cards} groupingAxis="color" />
      </DndContext>,
    );
    expect(screen.getByText("Vermelho")).toBeTruthy();
    expect(screen.getByText("Azul")).toBeTruthy();
    expect(screen.queryByText("Artefatos")).toBeNull();
  });

  it("re-renders grouped by Mana Cost when the axis switches", () => {
    render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={cards} groupingAxis="cmc" />
      </DndContext>,
    );
    expect(screen.getByText("1", { selector: ".lmde-group__label" })).toBeTruthy();
    expect(screen.queryByText("Artefatos")).toBeNull();
  });
});

describe("ZoneSection group label shows a card count (task 12.5)", () => {
  it("shows the group's total card count next to its label", () => {
    const cards = [coloredCard("Red Card", ["R"]), coloredCard("Blue Card", ["U"])];
    const { container } = render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={cards} />
      </DndContext>,
    );
    const label = container.querySelector(".lmde-group__label");
    expect(label?.textContent).toBe("Artefatos(2)");
    expect(label?.querySelector(".lmde-group__count")?.textContent).toBe("(2)");
  });
});

describe("ZoneSection sort axis (task 12.3)", () => {
  it("orders cards within a group by the active sort axis", () => {
    const cards = [
      { ...card(), id: "a", name: "Zeta" },
      { ...card(), id: "b", name: "Alpha" },
    ];
    render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={cards} sortAxis="name" />
      </DndContext>,
    );
    const names = screen.getAllByText(/Zeta|Alpha/).map((el) => el.textContent);
    expect(names).toEqual(["Alpha", "Zeta"]);
  });
});

describe("ZoneSection collapse/expand toggle (zone-collapse-toggle)", () => {
  it("renders no toggle when onToggleCollapse is not provided", () => {
    render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} />
      </DndContext>,
    );
    expect(screen.queryByRole("button", { name: /recolher|expandir/i })).toBeNull();
  });

  it("shows an expanded toggle (aria-expanded=true) by default", () => {
    render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} onToggleCollapse={vi.fn()} />
      </DndContext>,
    );
    const toggle = screen.getByRole("button", { name: "recolher Main Deck" });
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
  });

  it("shows a collapsed toggle (aria-expanded=false) when collapsed", () => {
    render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} collapsed onToggleCollapse={vi.fn()} />
      </DndContext>,
    );
    const toggle = screen.getByRole("button", { name: "expandir Main Deck" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
  });

  it("calls onToggleCollapse when the toggle is clicked", () => {
    const onToggleCollapse = vi.fn();
    render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} onToggleCollapse={onToggleCollapse} />
      </DndContext>,
    );
    fireEvent.click(screen.getByRole("button", { name: "recolher Main Deck" }));
    expect(onToggleCollapse).toHaveBeenCalled();
  });

  it("hides card rows while collapsed", () => {
    render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} collapsed onToggleCollapse={vi.fn()} />
      </DndContext>,
    );
    expect(screen.queryByText("Sol Ring")).toBeNull();
    // The count stays visible even while collapsed.
    expect(screen.getByText("(1)")).toBeTruthy();
  });

  it("shows card rows while expanded", () => {
    render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} collapsed={false} onToggleCollapse={vi.fn()} />
      </DndContext>,
    );
    expect(screen.getByText("Sol Ring")).toBeTruthy();
  });

  it("shows no empty drop box while collapsed: the zone is just its header", () => {
    const { container } = render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} collapsed onToggleCollapse={vi.fn()} />
      </DndContext>,
    );
    expect(container.querySelector(".lmde-zone__dropzone")).toBeNull();
    expect(container.querySelector(".lmde-zone")?.classList.contains("lmde-zone--collapsed")).toBe(true);
  });

  it("toggles from anywhere on the header, the title included", () => {
    const onToggleCollapse = vi.fn();
    render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} onToggleCollapse={onToggleCollapse} />
      </DndContext>,
    );
    fireEvent.click(screen.getByText("Main Deck"));
    fireEvent.click(document.querySelector(".lmde-zone__count")!);
    expect(onToggleCollapse).toHaveBeenCalledTimes(2);
  });

  it("re-expands and shows cards again when collapsed flips back to false (round-trip via re-render)", () => {
    const { rerender, container } = render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} collapsed onToggleCollapse={vi.fn()} />
      </DndContext>,
    );
    expect(screen.queryByText("Sol Ring")).toBeNull();
    expect(container.querySelector(".lmde-zone--collapsed")).not.toBeNull();

    rerender(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} collapsed={false} onToggleCollapse={vi.fn()} />
      </DndContext>,
    );

    expect(screen.getByText("Sol Ring")).toBeTruthy();
    expect(container.querySelector(".lmde-zone--collapsed")).toBeNull();
    expect(container.querySelector(".lmde-zone__dropzone")).not.toBeNull();
    expect(screen.getByRole("button", { name: "recolher Main Deck" }).getAttribute("aria-expanded")).toBe(
      "true",
    );
  });
});

describe("ZoneSection header layout (zone-header-and-reorder-preview)", () => {
  it("has the title and count in their own element, and the toggle apart, with no per-zone filter", () => {
    const { container } = render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} onToggleCollapse={vi.fn()} />
      </DndContext>,
    );
    const header = container.querySelector(".lmde-zone__header")!;
    const title = header.querySelector(".lmde-zone__title")!;
    expect(title.textContent).toBe("Main Deck(1)");
    expect(title.querySelector(".lmde-zone__toggle")).toBeNull();
    expect(header.querySelector(".lmde-zone__toggle")).not.toBeNull();
    // The name filter is universal now (DeckToolbar), not per zone.
    expect(container.querySelector("input")).toBeNull();
  });
});

describe("ZoneSection empty state", () => {
  it("says the zone has no cards when it is open and empty", () => {
    render(
      <DndContext>
        <ZoneSection zone="sideboard" cards={[]} onToggleCollapse={vi.fn()} />
      </DndContext>,
    );
    expect(screen.getByText("Nenhuma carta nesta zona.")).toBeTruthy();
  });

  it("shows no empty message while collapsed or when cards are present", () => {
    const { rerender } = render(
      <DndContext>
        <ZoneSection zone="sideboard" cards={[]} collapsed onToggleCollapse={vi.fn()} />
      </DndContext>,
    );
    expect(screen.queryByText("Nenhuma carta nesta zona.")).toBeNull();
    rerender(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} />
      </DndContext>,
    );
    expect(screen.queryByText("Nenhuma carta nesta zona.")).toBeNull();
  });

  it("does not show the empty message when only a lead group has cards", () => {
    render(
      <DndContext>
        <ZoneSection
          zone="mainDeck"
          cards={[]}
          leadGroups={[{ zone: "comandante", cards: [{ ...card(), zone: "comandante" }] }]}
        />
      </DndContext>,
    );
    expect(screen.queryByText("Nenhuma carta nesta zona.")).toBeNull();
  });
});

describe("ZoneSection Stacks view: a click brings a card to the front", () => {
  it("pins the clicked card and marks the pinned one", () => {
    const onCardPin = vi.fn();
    const { container, rerender } = render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} viewMode="stacks" onCardPin={onCardPin} />
      </DndContext>,
    );
    fireEvent.click(container.querySelector(".lmde-tile--stack")!);
    expect(onCardPin).toHaveBeenCalledWith(expect.objectContaining({ id: "a" }));
    rerender(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} viewMode="stacks" pinnedCardId="a" onCardPin={onCardPin} />
      </DndContext>,
    );
    expect(container.querySelector(".lmde-tile--pinned")).not.toBeNull();
  });

  it("pins nothing in the other views", () => {
    const { container } = render(
      <DndContext>
        <ZoneSection zone="mainDeck" cards={[card()]} viewMode="visual" pinnedCardId="a" />
      </DndContext>,
    );
    expect(container.querySelector(".lmde-tile--pinned")).toBeNull();
  });
});
