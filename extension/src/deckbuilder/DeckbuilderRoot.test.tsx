import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, act, within } from "@testing-library/react";
import type { DragEndEvent } from "@dnd-kit/core";
import type { DeckCard } from "../lib/deck/types";
import type { NameLanguage } from "../lib/deck/display-name";
import { formatById, unknownFormat } from "../lib/format/formats";

// Captures the real DndContext's onDragEnd handler so tests can simulate a
// drop directly (dnd-kit has no sensor-driven drag simulation helper, and
// this codebase's convention is to test the pure decision logic instead —
// but the collapsed-zone auto-expand behavior lives in DeckbuilderRoot's own
// handleDragEnd, which isn't exported, so this is the most direct route).
let capturedOnDragEnd: ((event: DragEndEvent) => void) | undefined;
vi.mock("@dnd-kit/core", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@dnd-kit/core")>();
  return {
    ...actual,
    DndContext: (props: Parameters<typeof actual.DndContext>[0]) => {
      capturedOnDragEnd = props.onDragEnd;
      return <actual.DndContext {...props} />;
    },
  };
});

const mockUseDeck = vi.fn();
// The real hook always returns the flagged cards; most tests below leave them out.
vi.mock("./use-deck", () => ({
  useDeck: () => ({ flaggedCardIds: new Set<string>(), ...mockUseDeck() }),
}));

const onShowOriginal = vi.fn();
const rootProps = {
  captures: { subscribe: () => () => {}, latest: () => undefined },
  pageUrl: "https://www.ligamagic.com.br/?view=dks/deck&id=1",
  onShowOriginal,
  deckFormat: { label: "Commander 500", rules: formatById("35")! },
};

const mockUseNameLanguagePreference = vi.fn<
  () => { language: NameLanguage; setLanguage: (language: NameLanguage) => void }
>(() => ({ language: "en", setLanguage: vi.fn() }));
vi.mock("./use-name-language-preference", () => ({
  useNameLanguagePreference: () => mockUseNameLanguagePreference(),
}));

function card(id: string, name: string, zone: DeckCard["zone"]): DeckCard {
  return {
    id,
    name,
    quantity: 1,
    zone,
    pageLowestPrice: 4,
    // LigaMagic's captured page always embeds artwork for a real card (see
    // card-art.ts) — this fixture matches that invariant, so the side
    // preview renders an <img> rather than a name placeholder.
    pageImageUrl: `https://example.com/${id}.jpg`,
    pageManaCostSymbols: undefined,
    pageNamePt: undefined,
    enrichment: {
      name,
      typeLine: "Artifact",
      colorIdentity: [],
      cmc: 1,
      layout: "normal",
      legalInCommander: true,
      scryfallId: id,
      imageUrl: undefined,
      faceManaCosts: undefined,
    },
    enrichmentStatus: "ok",
  };
}

describe("DeckbuilderRoot (task 3.1)", () => {
  it("renders the full-width layout with all four zones, budget and legality, against a captured-deck fixture", async () => {
    mockUseDeck.mockReturnValue({
      cards: [
        card("a", "Xyris, the Writhing Storm", "comandante"),
        card("b", "Sol Ring", "mainDeck"),
        card("c", "Chalice of the Void", "maybeboard"),
      ],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    expect(screen.getByRole("heading", { name: "Deckbuilder Enhancer" })).toBeTruthy();
    expect(screen.getByText("Xyris, the Writhing Storm")).toBeTruthy();
    expect(screen.getByText("Sol Ring")).toBeTruthy();
    expect(screen.getByText("Chalice of the Void")).toBeTruthy();
    // Main Deck and Maybeboard are cards; Comandante is a group inside Main
    // Deck; Companheiro, holding no card, is not shown.
    for (const label of ["Comandante", "Main Deck", "Maybeboard"]) {
      expect(screen.getByText(label)).toBeTruthy();
    }
    expect(screen.queryByText("Companheiro")).toBeNull();
  });

  it("filters every zone by name from one filter, leaving budget, card count and legality unaffected", async () => {
    const illegalCard: DeckCard = {
      ...card("b", "Sol Ring", "mainDeck"),
      enrichment: { ...card("b", "Sol Ring", "mainDeck").enrichment!, legalInCommander: false },
    };
    mockUseDeck.mockReturnValue({
      cards: [
        card("a", "Xyris, the Writhing Storm", "comandante"),
        card("z", "Llanowar Elves", "mainDeck"),
        illegalCard,
      ],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { container } = render(<DeckbuilderRoot {...rootProps} />);

    const budgetBefore = container.querySelector(".c500-gauge__amount")?.textContent;
    const cardCountBefore = container.querySelectorAll(".c500-gauge__amount")[1]?.textContent;
    const legalityBefore = container.querySelector(".c500-legality")?.textContent;

    fireEvent.change(screen.getByLabelText("Filtrar cartas do deck por nome"), {
      target: { value: "Llanowar" },
    });

    expect(screen.getByText("Llanowar Elves")).toBeTruthy();
    expect(screen.queryByText("Sol Ring")).toBeNull();
    // The commander is filtered out too: the filter covers every zone.
    expect(container.querySelector(".c500-tab__deck-list")?.textContent).not.toContain("Xyris");
    expect(container.querySelector(".c500-gauge__amount")?.textContent).toBe(budgetBefore);
    expect(container.querySelectorAll(".c500-gauge__amount")[1]?.textContent).toBe(cardCountBefore);
    expect(container.querySelector(".c500-legality")?.textContent).toBe(legalityBefore);
  });

  it("exposes the view-mode toggle as icon buttons with accessible names (task 7.2)", async () => {
    mockUseDeck.mockReturnValue({
      cards: [card("a", "Sol Ring", "mainDeck")],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    const listButton = screen.getByRole("button", { name: "Ver em lista" });
    const visualButton = screen.getByRole("button", { name: "Ver em modo visual" });
    expect(listButton.getAttribute("aria-pressed")).toBe("true");
    expect(visualButton.getAttribute("aria-pressed")).toBe("false");
    // No leftover "Lista"/"Visual" visible text now that these are icons.
    expect(screen.queryByText("Lista")).toBeNull();
    expect(screen.queryByText("Visual")).toBeNull();
  });

  it("lays out a side column (preview, then charts) beside the deck list (Comandante, Companheiro, Main Deck, Maybeboard)", async () => {
    mockUseDeck.mockReturnValue({
      cards: [
        card("a", "Xyris, the Writhing Storm", "comandante"),
        card("b", "Sol Ring", "mainDeck"),
        card("c", "Chalice of the Void", "maybeboard"),
      ],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { container } = render(<DeckbuilderRoot {...rootProps} />);

    const mainRow = container.querySelector(".c500-tab__main-row")!;
    const side = container.querySelector(".c500-tab__side")!;
    const deckList = container.querySelector(".c500-tab__deck-list")!;
    expect(side.parentElement).toBe(mainRow);
    expect(deckList.parentElement).toBe(mainRow);
    // The preview comes first, the charts beneath it.
    expect(Array.from(side.children).map((el) => el.className)).toEqual(["c500-preview", "c500-charts"]);
    // Three zone cards down the deck list: Main Deck, Sideboard, Maybeboard.
    const titles = Array.from(deckList.querySelectorAll(".c500-zone__title")).map((el) => el.firstChild?.textContent);
    expect(titles).toEqual(["Main Deck", "Sideboard", "Maybeboard"]);
    // The Comandante is Main Deck's first group, as its own drop target.
    const mainDeck = deckList.querySelector(".c500-zone[data-zone='mainDeck']")!;
    const firstGroup = mainDeck.querySelector(".c500-group")!;
    expect(firstGroup.getAttribute("data-zone")).toBe("comandante");
    expect(firstGroup.textContent).toContain("Xyris");
    expect(mainDeck.querySelector("[data-zone='comandanteParceiro']")).toBeNull();
  });

  it("previews the commander, then the card under the pointer, and keeps it after the pointer leaves", async () => {
    mockUseDeck.mockReturnValue({
      cards: [card("a", "Xyris, the Writhing Storm", "comandante"), card("b", "Sol Ring", "mainDeck")],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { container } = render(<DeckbuilderRoot {...rootProps} />);
    const preview = () => container.querySelector<HTMLImageElement>(".c500-preview img");

    expect(preview()?.alt).toBe("Xyris, the Writhing Storm");
    const solRing = Array.from(container.querySelectorAll(".c500-card")).find((el) => el.textContent?.includes("Sol Ring"))!;
    fireEvent.pointerEnter(solRing);
    expect(preview()?.alt).toBe("Sol Ring");
    expect(preview()?.src).toBe("https://example.com/b.jpg");
    fireEvent.pointerLeave(solRing);
    expect(preview()?.alt).toBe("Sol Ring");
    // No floating preview at the pointer any more.
    expect(container.querySelector(".c500-hover-preview")).toBeNull();
  });

  it("wires price edits on the Comandante's own card through to setPrice (editable-card-price)", async () => {
    const setPrice = vi.fn();
    mockUseDeck.mockReturnValue({
      cards: [
        card("a", "Xyris, the Writhing Storm", "comandante"),
        { ...card("b", "Sol Ring", "mainDeck"), pageLowestPrice: 7 },
      ],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
      setPrice,
      removeCard: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    fireEvent.click(screen.getByText("R$4,00"));
    const input = screen.getByLabelText("editar preço de Xyris, the Writhing Storm");
    fireEvent.change(input, { target: { value: "20" } });
    fireEvent.keyDown(input, { key: "Enter" });

    expect(setPrice).toHaveBeenCalledWith("a", 20);
  });

  it("routes a basic land's decrement-to-zero through the existing removeCard path (revamp-quantity-price-fields)", async () => {
    const removeCard = vi.fn();
    mockUseDeck.mockReturnValue({
      cards: [
        card("a", "Xyris, the Writhing Storm", "comandante"),
        { ...card("b", "Island", "mainDeck"), quantity: 1 },
      ],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
      removeCard,
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    fireEvent.click(screen.getByLabelText("diminuir quantidade de Island"));

    expect(removeCard).toHaveBeenCalledWith("b");
  });

  it("gives every card a ⋮ button opening its menu; only the Comandante's menu has no Excluir (task 8.8)", async () => {
    mockUseDeck.mockReturnValue({
      cards: [
        card("a", "Xyris, the Writhing Storm", "comandante"),
        card("b", "Vial Smasher the Fierce", "comandanteParceiro"),
        card("c", "Sol Ring", "mainDeck"),
      ],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
      removeCard: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    fireEvent.click(screen.getByLabelText("Ações para Xyris, the Writhing Storm"));
    expect(screen.getByRole("menu")).toBeTruthy();
    expect(screen.queryByRole("menuitem", { name: "Excluir" })).toBeNull();
    fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });

    fireEvent.click(screen.getByLabelText("Ações para Sol Ring"));
    expect(screen.getByRole("menuitem", { name: "Excluir" })).toBeTruthy();
    expect(screen.getByRole("menuitem", { name: "Mover para Maybeboard" })).toBeTruthy();
  });

  it("re-orders Main Deck cards when the sort axis switches to Price (task 12.3)", async () => {
    mockUseDeck.mockReturnValue({
      cards: [
        { ...card("a", "Alpha", "mainDeck"), pageLowestPrice: 1 },
        { ...card("b", "Zeta", "mainDeck"), pageLowestPrice: 100 },
      ],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
      clearCustomOrder: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    // Default sort axis (Mana Value) ties on CMC, falling back to name: Alpha before Zeta.
    let names = screen.getAllByText(/^(Alpha|Zeta)$/).map((el) => el.textContent);
    expect(names).toEqual(["Alpha", "Zeta"]);

    fireEvent.change(screen.getByLabelText("Ordenar por"), { target: { value: "price" } });

    // Price sort is descending (highest first): Zeta (R$100) before Alpha (R$1).
    names = screen.getAllByText(/^(Alpha|Zeta)$/).map((el) => el.textContent);
    expect(names).toEqual(["Zeta", "Alpha"]);
  });

  it("calls onShowOriginal from the floating \"Ver página original\" button (in-page-deckbuilder)", async () => {
    mockUseDeck.mockReturnValue({
      cards: [card("a", "Sol Ring", "mainDeck")],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });
    onShowOriginal.mockClear();

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    const button = screen.getByRole("button", { name: "Ver página original" });
    // Floating bottom-right like the page's "Deckbuilder Enhancer", not in the header.
    expect(button.classList.contains("c500-floating-action")).toBe(true);
    expect(button.closest("header")).toBeNull();
    fireEvent.click(button);
    expect(onShowOriginal).toHaveBeenCalledTimes(1);
  });

  it.each([
    [true, 1],
    [false, 0],
  ])("shows the header's card search only when canEdit is %s (card-search spec)", async (canEdit, expected) => {
    mockUseDeck.mockReturnValue({
      cards: [card("a", "Sol Ring", "mainDeck")],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} canEdit={canEdit} />);

    expect(screen.queryAllByLabelText("Procure e adicione cartas ao deck")).toHaveLength(expected);
  });

  it("shows a reading state before the first capture resolves", async () => {
    mockUseDeck.mockReturnValue({
      cards: [],
      pageStatus: "reading",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    expect(screen.getByText("Lendo este deck…")).toBeTruthy();
  });

  describe("deck bar (ligamagic-native-chrome)", () => {
    function setup() {
      mockUseDeck.mockReturnValue({
        cards: [card("a", "Sol Ring", "mainDeck")],
        pageStatus: "ok",
        zoneError: undefined,
        moveCard: vi.fn(),
        setQuantity: vi.fn(),
      });
    }

    it("has an accessible-only heading and the deck's name and saved format, with no logo, format select or export", async () => {
      setup();
      const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
      const { container } = render(
        <DeckbuilderRoot
          {...rootProps}
          deckName="[500] Deck de Exemplo"
          deckFormat={{ label: "Commander 500", rules: formatById("35")! }}
        />,
      );

      const heading = screen.getByRole("heading", { level: 1 });
      expect(heading.textContent).toBe("Deckbuilder Enhancer");
      expect(heading.classList.contains("c500-visually-hidden")).toBe(true);
      expect(screen.getByText("[500] Deck de Exemplo")).toBeTruthy();
      expect(container.querySelector(".c500-deckbar__format")?.textContent).toBe("Commander 500");
      // No logo: the bar's only images are its gauges and button icons.
      expect(container.querySelector("header img, .c500-deckbar__title svg")).toBeNull();
      expect(container.querySelector("select.c500-tab__format-select")).toBeNull();
      expect(screen.queryByRole("button", { name: /copiar|baixar/i })).toBeNull();
      expect(container.querySelector(".c500-export")).toBeNull();
    });

    it("checks legality against the deck's saved format", async () => {
      // Sol Ring is legal in Commander 500 but banned in Commander 500 Duel.
      setup();
      const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
      const { unmount } = render(
        <DeckbuilderRoot {...rootProps} deckFormat={{ label: "Commander 500", rules: formatById("35")! }} />,
      );
      expect(screen.queryByText("Nenhuma carta ilegal")).toBeTruthy();
      unmount();

      render(<DeckbuilderRoot {...rootProps} deckFormat={{ label: "Duel Commander 500", rules: formatById("31")! }} />);
      expect(screen.queryByText("Nenhuma carta ilegal")).toBeNull();
    });

    it("shows the saved format's name with no Commander 500 note, every total, and validates only what the format checks", async () => {
      setup();
      const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
      // Gauges validate against a cap; plain stats only show a total (all-ligamagic-formats).
      const gauges = (root: HTMLElement) => root.querySelectorAll(".c500-footer .c500-gauge:not(.c500-stat)").length;
      const stats = (root: HTMLElement) => Array.from(root.querySelectorAll(".c500-footer .c500-stat")).map((el) => el.textContent);

      const modern = render(<DeckbuilderRoot {...rootProps} deckFormat={{ label: "Modern", rules: formatById("3")! }} />);
      expect(modern.container.querySelector(".c500-deckbar__format")?.textContent).toBe("Modern");
      // Modern: legality checked; value and card total shown, neither validated.
      expect(screen.queryByText("Nenhuma carta ilegal")).toBeTruthy();
      expect(gauges(modern.container)).toBe(0);
      expect(stats(modern.container)).toHaveLength(2);
      expect(stats(modern.container)[0]).toContain("valor total");
      expect(stats(modern.container)[1]).toMatch(/cartas?$/);
      modern.unmount();

      const commander = render(<DeckbuilderRoot {...rootProps} deckFormat={{ label: "Commander", rules: formatById("9")! }} />);
      // Commander: card count validated, value only shown.
      expect(gauges(commander.container)).toBe(1);
      expect(commander.container.querySelector(".c500-footer")?.textContent).toContain("de 99 cartas");
      expect(stats(commander.container)).toHaveLength(1);
      expect(stats(commander.container)[0]).toContain("valor total");
      commander.unmount();

      const c250 = render(<DeckbuilderRoot {...rootProps} deckFormat={{ label: "Commander 250", rules: formatById("30")! }} />);
      expect(gauges(c250.container)).toBe(2);
      expect(stats(c250.container)).toHaveLength(0);
      c250.unmount();

      const unknown = render(
        <DeckbuilderRoot {...rootProps} deckFormat={{ label: "Mystery", rules: unknownFormat("Mystery") }} />,
      );
      expect(screen.getByText("Legalidade não verificada neste formato")).toBeTruthy();
      expect(gauges(unknown.container)).toBe(0);
      expect(stats(unknown.container)).toHaveLength(2);
    });

    it("lists LigaMagic's deck menu and activates the page's own element", async () => {
      setup();
      const buy = document.createElement("div");
      const onBuy = vi.fn();
      buy.addEventListener("click", onBuy);
      const txt = document.createElement("a");
      const onTxt = vi.fn((e: Event) => e.preventDefault());
      txt.addEventListener("click", onTxt);
      const readDeckMenu = vi.fn(() => [
        { label: "Comprar Deck", element: buy },
        { label: "Exportar", children: [{ label: "Arquivo de Texto", element: txt }] },
      ]);
      const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
      render(<DeckbuilderRoot {...rootProps} readDeckMenu={readDeckMenu} />);

      fireEvent.click(screen.getByRole("button", { name: "Menu do deck" }));
      expect(readDeckMenu).toHaveBeenCalledTimes(1);
      fireEvent.click(screen.getByRole("menuitem", { name: "Comprar Deck" }));
      expect(onBuy).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole("menu")).toBeNull();

      fireEvent.click(screen.getByRole("button", { name: "Menu do deck" }));
      fireEvent.click(screen.getByRole("menuitem", { name: /Exportar/ }));
      fireEvent.click(screen.getByRole("menuitem", { name: "Arquivo de Texto" }));
      expect(onTxt).toHaveBeenCalledTimes(1);
    });
  });

  describe("card right-click menu", () => {
    function setup(cards: DeckCard[]) {
      const moveCard = vi.fn();
      const removeCard = vi.fn();
      mockUseDeck.mockReturnValue({
        cards,
        pageStatus: "ok",
        zoneError: undefined,
        moveCard,
        removeCard,
        setQuantity: vi.fn(),
      });
      return { moveCard, removeCard };
    }

    function cardElement(name: string): HTMLElement {
      const el = screen.getAllByText(name)[0]?.closest<HTMLElement>(".c500-card, .c500-tile");
      if (!el) throw new Error(`no card element for ${name}`);
      return el;
    }

    it("offers a move to every other zone plus removal, and moves the card", async () => {
      const { moveCard } = setup([card("a", "Sol Ring", "mainDeck")]);
      const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
      render(<DeckbuilderRoot {...rootProps} />);

      fireEvent.contextMenu(cardElement("Sol Ring"), { clientX: 100, clientY: 120 });

      const items = screen.getAllByRole("menuitem").map((el) => el.textContent);
      expect(items).toEqual([
        "Mover para Comandante",
        "Mover para Companheiro",
        "Mover para Sideboard",
        "Mover para Maybeboard",
        "Excluir",
      ]);
      fireEvent.click(screen.getByRole("menuitem", { name: "Mover para Maybeboard" }));
      expect(moveCard).toHaveBeenCalledWith("a", "maybeboard");
      expect(screen.queryByRole("menu")).toBeNull();
    });

    it("removes the card from its menu", async () => {
      const { removeCard } = setup([card("a", "Sol Ring", "mainDeck")]);
      const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
      render(<DeckbuilderRoot {...rootProps} />);

      fireEvent.contextMenu(cardElement("Sol Ring"), { clientX: 100, clientY: 120 });
      fireEvent.click(screen.getByRole("menuitem", { name: "Excluir" }));
      expect(removeCard).toHaveBeenCalledWith("a");
    });

    it("has no removal for the primary Comandante (deck-organizer)", async () => {
      setup([card("c", "Xyris, the Writhing Storm", "comandante")]);
      const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
      render(<DeckbuilderRoot {...rootProps} />);

      fireEvent.contextMenu(cardElement("Xyris, the Writhing Storm"), { clientX: 100, clientY: 120 });
      const items = screen.getAllByRole("menuitem").map((el) => el.textContent);
      expect(items).toEqual(["Mover para Companheiro", "Mover para Main Deck", "Mover para Sideboard", "Mover para Maybeboard"]);
    });

    it("closes on Escape and on a click outside", async () => {
      setup([card("a", "Sol Ring", "mainDeck")]);
      const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
      render(<DeckbuilderRoot {...rootProps} />);

      fireEvent.contextMenu(cardElement("Sol Ring"), { clientX: 100, clientY: 120 });
      expect(document.activeElement?.textContent).toBe("Mover para Comandante");
      fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });
      expect(screen.queryByRole("menu")).toBeNull();

      fireEvent.contextMenu(cardElement("Sol Ring"), { clientX: 100, clientY: 120 });
      fireEvent.pointerDown(document.body);
      expect(screen.queryByRole("menu")).toBeNull();
    });
  });

  it("shows the deck's validity in a footer, with 'Ver página original', and no credit link", async () => {
    mockUseDeck.mockReturnValue({
      cards: [card("a", "Sol Ring", "mainDeck")],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { container } = render(<DeckbuilderRoot {...rootProps} />);

    const footer = container.querySelector("footer.c500-footer")!;
    expect(footer.querySelectorAll(".c500-gauge")).toHaveLength(2);
    expect(footer.querySelector(".c500-legality")).not.toBeNull();
    fireEvent.click(within(footer as HTMLElement).getByRole("button", { name: "Ver página original" }));
    expect(onShowOriginal).toHaveBeenCalled();
    expect(screen.queryByRole("link", { name: "Feito por Lucas Santiago" })).toBeNull();
  });

  it("keeps 'Ver página original' in the footer while the deck is being read, without numbers", async () => {
    mockUseDeck.mockReturnValue({ cards: [], pageStatus: "reading", zoneError: undefined, moveCard: vi.fn(), setQuantity: vi.fn() });
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { container } = render(<DeckbuilderRoot {...rootProps} />);
    const footer = container.querySelector("footer.c500-footer")!;
    expect(footer.querySelector(".c500-gauge")).toBeNull();
    expect(within(footer as HTMLElement).getByRole("button", { name: "Ver página original" })).toBeTruthy();
  });

  it("keeps the deck bar to the deck (menu, name, search, save), with the filter and view controls below it", async () => {
    mockUseDeck.mockReturnValue({
      cards: [card("a", "Sol Ring", "mainDeck")],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { container } = render(<DeckbuilderRoot {...rootProps} canEdit deckName="[500] Deck de Exemplo" />);

    const bar = container.querySelector(".c500-deckbar")!;
    expect(bar.textContent).toContain("[500] Deck de Exemplo");
    expect(within(bar as HTMLElement).getByLabelText("Procure e adicione cartas ao deck")).toBeTruthy();
    expect(within(bar as HTMLElement).getByRole("button", { name: "Salvar" })).toBeTruthy();
    expect(bar.querySelector(".c500-gauge, .c500-legality, select")).toBeNull();

    const toolbar = container.querySelector(".c500-toolbar")!;
    expect(toolbar.previousElementSibling).toBeNull(); // first thing in the body, under the bar
    expect(within(toolbar as HTMLElement).getByLabelText("Filtrar cartas do deck por nome")).toBeTruthy();
    expect(within(toolbar as HTMLElement).getByRole("group", { name: "Modo de visualização" })).toBeTruthy();
    expect(toolbar.textContent).toContain("Agrupar por");
    expect(toolbar.textContent).toContain("Ordenar por");
    expect(within(toolbar as HTMLElement).getByRole("button", { name: "Mudar nomes das cartas para português" })).toBeTruthy();
    // No per-zone filters any more.
    expect(container.querySelector(".c500-zone input")).toBeNull();
  });

  it("has a single light theme: no theme toggle in the header (ligamagic-visual-identity)", async () => {
    mockUseDeck.mockReturnValue({
      cards: [card("a", "Sol Ring", "mainDeck")],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { container } = render(<DeckbuilderRoot {...rootProps} />);

    expect(screen.queryByRole("button", { name: /tema (claro|escuro)/ })).toBeNull();
    expect(container.querySelector("[data-theme]")).toBeNull();
  });
});

describe("DeckbuilderRoot name-language toggle (card-name-language spec)", () => {
  it("shows a toggle offering to switch to Portuguese by default, and calls setLanguage on click", async () => {
    const setLanguage = vi.fn();
    mockUseNameLanguagePreference.mockReturnValue({ language: "en", setLanguage });
    mockUseDeck.mockReturnValue({
      cards: [card("a", "Sol Ring", "mainDeck")],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    const toggle = screen.getByRole("button", { name: "Mudar nomes das cartas para português" });
    expect(toggle.textContent).toBe("PT");
    fireEvent.click(toggle);

    expect(setLanguage).toHaveBeenCalledWith("pt");
  });

  it("shows a toggle offering to switch to English while Portuguese is active, and displays Portuguese names", async () => {
    const setLanguage = vi.fn();
    mockUseNameLanguagePreference.mockReturnValue({ language: "pt", setLanguage });
    mockUseDeck.mockReturnValue({
      cards: [{ ...card("a", "Sol Ring", "mainDeck"), pageNamePt: "Anel Solar" }],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    expect(screen.getByText("Anel Solar")).toBeTruthy();
    expect(screen.queryByText("Sol Ring")).toBeNull();

    const toggle = screen.getByRole("button", { name: "Mudar nomes das cartas para inglês" });
    expect(toggle.textContent).toBe("EN");
    fireEvent.click(toggle);

    expect(setLanguage).toHaveBeenCalledWith("en");
  });
});

describe("DeckbuilderRoot Name-axis sort snapshot and resync hint (deck-organizer spec)", () => {
  function setup(cards: DeckCard[]) {
    let language: NameLanguage = "en";
    const setLanguage = vi.fn((next: NameLanguage) => {
      language = next;
    });
    mockUseNameLanguagePreference.mockImplementation(() => ({ language, setLanguage }));
    mockUseDeck.mockReturnValue({
      cards,
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
      clearCustomOrder: vi.fn(),
    });
  }

  function mainDeckNames(container: HTMLElement): (string | null)[] {
    return [...container.querySelectorAll(".c500-card__name")].map((el) => el.textContent);
  }

  it("sorts by the language active at selection time, ignores a later toggle until resync, then resyncs on click", async () => {
    setup([
      { ...card("a", "Zebra", "mainDeck"), pageNamePt: "Anel Solar" },
      { ...card("b", "Aardvark", "mainDeck"), pageNamePt: "Zoológico" },
    ]);

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { container, rerender } = render(<DeckbuilderRoot {...rootProps} />);

    // Select the Name sort axis while English is active.
    fireEvent.change(screen.getByLabelText("Ordenar por"), { target: { value: "name" } });
    expect(mainDeckNames(container)).toEqual(["Aardvark", "Zebra"]);
    expect(screen.queryByRole("button", { name: "Redefinir ordenação para o eixo ativo" })).toBeNull();

    // Toggle to Portuguese: names redisplay in Portuguese, but the ORDER
    // stays the English-selected one (Aardvark's pt name first, even though
    // it isn't alphabetically first in Portuguese) — proving no auto re-sort.
    fireEvent.click(screen.getByRole("button", { name: "Mudar nomes das cartas para português" }));
    rerender(<DeckbuilderRoot {...rootProps} />);
    expect(mainDeckNames(container)).toEqual(["Zoológico", "Anel Solar"]);
    expect(screen.getByRole("button", { name: "Redefinir ordenação para o eixo ativo" })).toBeTruthy();

    // Clicking the resync hint re-sorts using the now-active Portuguese names.
    fireEvent.click(screen.getByRole("button", { name: "Redefinir ordenação para o eixo ativo" }));
    expect(mainDeckNames(container)).toEqual(["Anel Solar", "Zoológico"]);
    expect(screen.queryByRole("button", { name: "Redefinir ordenação para o eixo ativo" })).toBeNull();
  });

  it("re-snapshots to the current language when Name is re-selected, even though it was already selected", async () => {
    setup([
      { ...card("a", "Zebra", "mainDeck"), pageNamePt: "Anel Solar" },
      { ...card("b", "Aardvark", "mainDeck"), pageNamePt: "Zoológico" },
    ]);

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { container, rerender } = render(<DeckbuilderRoot {...rootProps} />);
    const sortSelect = screen.getByLabelText("Ordenar por");

    fireEvent.change(sortSelect, { target: { value: "name" } });
    fireEvent.click(screen.getByRole("button", { name: "Mudar nomes das cartas para português" }));
    rerender(<DeckbuilderRoot {...rootProps} />);
    expect(screen.getByRole("button", { name: "Redefinir ordenação para o eixo ativo" })).toBeTruthy();

    // Re-selecting "name" while it's already the active axis is itself a
    // sort-axis interaction, so it re-snapshots without needing the hint.
    fireEvent.change(sortSelect, { target: { value: "name" } });
    expect(mainDeckNames(container)).toEqual(["Anel Solar", "Zoológico"]);
    expect(screen.queryByRole("button", { name: "Redefinir ordenação para o eixo ativo" })).toBeNull();
  });

  it("shows no resync hint when sorted by a non-name axis, even after toggling language", async () => {
    setup([{ ...card("a", "Zebra", "mainDeck"), pageNamePt: "Anel Solar" }]);

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { rerender } = render(<DeckbuilderRoot {...rootProps} />);

    fireEvent.click(screen.getByRole("button", { name: "Mudar nomes das cartas para português" }));
    rerender(<DeckbuilderRoot {...rootProps} />);

    expect(screen.queryByRole("button", { name: "Redefinir ordenação para o eixo ativo" })).toBeNull();
  });
});

describe("DeckbuilderRoot custom-group-order resync (custom-group-order spec)", () => {
  it("shows the generalized resync button whenever any card has a custom order, even on a non-Name axis", async () => {
    mockUseDeck.mockReturnValue({
      cards: [
        { ...card("a", "Sol Ring", "mainDeck"), customOrder: { axis: "type", groupKey: "Artifact", rank: 0 } },
      ],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
      clearCustomOrder: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    expect(screen.getByRole("button", { name: "Redefinir ordenação para o eixo ativo" })).toBeTruthy();
  });

  it("calls clearCustomOrder when the resync button is clicked", async () => {
    const clearCustomOrder = vi.fn();
    mockUseDeck.mockReturnValue({
      cards: [
        { ...card("a", "Sol Ring", "mainDeck"), customOrder: { axis: "type", groupKey: "Artifact", rank: 0 } },
      ],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
      clearCustomOrder,
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    fireEvent.click(screen.getByRole("button", { name: "Redefinir ordenação para o eixo ativo" }));
    expect(clearCustomOrder).toHaveBeenCalled();
  });

  it("calls clearCustomOrder when a genuinely different sort axis is selected and a custom order exists", async () => {
    const clearCustomOrder = vi.fn();
    mockUseDeck.mockReturnValue({
      cards: [
        { ...card("a", "Sol Ring", "mainDeck"), customOrder: { axis: "type", groupKey: "Artifact", rank: 0 } },
      ],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
      clearCustomOrder,
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    fireEvent.change(screen.getByLabelText("Ordenar por"), { target: { value: "price" } });
    expect(clearCustomOrder).toHaveBeenCalled();
  });

  it("does NOT call clearCustomOrder when changing the sort axis while no card has a custom order (regression: this used to disconnect the tab from re-sync on every ordinary sort change)", async () => {
    const clearCustomOrder = vi.fn();
    mockUseDeck.mockReturnValue({
      cards: [card("a", "Sol Ring", "mainDeck")],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
      clearCustomOrder,
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    fireEvent.change(screen.getByLabelText("Ordenar por"), { target: { value: "price" } });
    expect(clearCustomOrder).not.toHaveBeenCalled();
  });

  it("does NOT call clearCustomOrder from a pure Name-axis language resync click when no card has a custom order", async () => {
    const clearCustomOrder = vi.fn();
    let language: NameLanguage = "en";
    const setLanguage = vi.fn((next: NameLanguage) => {
      language = next;
    });
    mockUseNameLanguagePreference.mockImplementation(() => ({ language, setLanguage }));
    mockUseDeck.mockReturnValue({
      cards: [{ ...card("a", "Zebra", "mainDeck"), pageNamePt: "Anel Solar" }],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
      clearCustomOrder,
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { rerender } = render(<DeckbuilderRoot {...rootProps} />);

    fireEvent.change(screen.getByLabelText("Ordenar por"), { target: { value: "name" } });
    fireEvent.click(screen.getByRole("button", { name: "Mudar nomes das cartas para português" }));
    rerender(<DeckbuilderRoot {...rootProps} />);

    const resyncButton = screen.getByRole("button", { name: "Redefinir ordenação para o eixo ativo" });
    fireEvent.click(resyncButton);

    expect(clearCustomOrder).not.toHaveBeenCalled();
  });
});

describe("DeckbuilderRoot zone collapse/expand toggle (zone-collapse-toggle)", () => {
  function setup() {
    mockUseDeck.mockReturnValue({
      cards: [
        card("a", "Xyris, the Writhing Storm", "comandante"),
        card("b", "Sol Ring", "mainDeck"),
        card("c", "Chalice of the Void", "maybeboard"),
      ],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });
  }

  it("starts every zone expanded on a fresh load", async () => {
    setup();
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    for (const label of ["Main Deck", "Maybeboard"]) {
      const toggle = screen.getByRole("button", { name: `recolher ${label}` });
      expect(toggle.getAttribute("aria-expanded")).toBe("true");
    }
    expect(screen.getByText("Sol Ring")).toBeTruthy();
  });

  it("collapsing one zone leaves the others expanded", async () => {
    setup();
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    fireEvent.click(screen.getByRole("button", { name: "recolher Main Deck" }));

    expect(screen.queryByText("Sol Ring")).toBeNull();
    // The Comandante is shown inside Main Deck, so it collapses with it.
    expect(screen.queryByText("Xyris, the Writhing Storm")).toBeNull();
    expect(screen.getByText("Chalice of the Void")).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "recolher Maybeboard" }).getAttribute("aria-expanded"),
    ).toBe("true");
  });

  it("expands a collapsed Main Deck when a card moves into Companheiro, which is shown inside it", async () => {
    setup();
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    fireEvent.click(screen.getByRole("button", { name: "recolher Main Deck" }));
    act(() => {
      capturedOnDragEnd?.({ active: { id: "c" }, over: { id: "comandanteParceiro" } } as unknown as DragEndEvent);
    });

    expect(screen.getByRole("button", { name: "recolher Main Deck" })).toBeTruthy();
  });

  it("auto-expands a collapsed zone when a drop resolves to a move into it", async () => {
    setup();
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    fireEvent.click(screen.getByRole("button", { name: "recolher Maybeboard" }));
    expect(screen.queryByText("Chalice of the Void")).toBeNull();
    expect(screen.getByRole("button", { name: "expandir Maybeboard" })).toBeTruthy();

    act(() => {
      capturedOnDragEnd?.({
        active: { id: "b" },
        over: { id: "maybeboard" },
      } as unknown as DragEndEvent);
    });

    expect(screen.getByRole("button", { name: "recolher Maybeboard" })).toBeTruthy();
    expect(screen.getByText("Chalice of the Void")).toBeTruthy();
  });
});

describe("DeckbuilderRoot save controls (ligamagic-deck-save)", () => {
  function deckState(extra: Record<string, unknown> = {}) {
    return {
      cards: [card("a", "Sol Ring", "mainDeck")],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
      isDirty: false,
      saving: false,
      saveNotice: undefined,
      saveError: undefined,
      flaggedCardIds: new Set<string>(),
      dismissSaveError: vi.fn(),
      startSave: vi.fn(() => true),
      openEditorSave: vi.fn(() => true),
      ...extra,
    };
  }

  it("shows no unsaved-changes indicator on a freshly loaded deck", async () => {
    mockUseDeck.mockReturnValue(deckState());
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} canEdit />);
    expect(screen.queryByText("Alterações não salvas")).toBeNull();
    expect((screen.getByRole("button", { name: "Salvar" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("shows the indicator once there are unsaved changes, and saves on click", async () => {
    const state = deckState({ isDirty: true });
    mockUseDeck.mockReturnValue(state);
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} canEdit />);
    expect(screen.getByText("Alterações não salvas")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Salvar" }));
    expect(state.startSave).toHaveBeenCalledTimes(1);
  });

  it("offers no save control where search isn't offered, but still shows the indicator", async () => {
    mockUseDeck.mockReturnValue(deckState({ isDirty: true }));
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} canEdit={false} />);
    expect(screen.queryByRole("button", { name: /Salvar/ })).toBeNull();
    expect(screen.getByText("Alterações não salvas")).toBeTruthy();
  });

  it('shows "Deck salvo no LigaMagic" after a save comes back', async () => {
    mockUseDeck.mockReturnValue(deckState({ saveNotice: "Deck salvo no LigaMagic" }));
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} canEdit />);
    expect(screen.getByText("Deck salvo no LigaMagic")).toBeTruthy();
  });

  it('shows "Salvando no LigaMagic…" while the save runs', async () => {
    mockUseDeck.mockReturnValue(deckState({ isDirty: true, saving: true }));
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} canEdit />);
    expect(screen.getByText("Salvando no LigaMagic…")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Salvando…" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("shows LigaMagic's message and flagged lines, marks the flagged card, and offers its editor", async () => {
    const state = deckState({
      isDirty: true,
      cards: [card("a", "Sol Ring", "mainDeck"), card("b", "Preordain", "mainDeck")],
      saveError: {
        kind: "rejected",
        errors: {
          message: { title: "Preenchimento inválido", lines: ["Identificamos linhas com valores inválidos."] },
          lines: [{ list: "main", index: 1, text: "1 Preordain", cardId: "b" }],
        },
      },
      flaggedCardIds: new Set(["b"]),
    });
    mockUseDeck.mockReturnValue(state);
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} canEdit />);
    const panel = screen.getByRole("alert");
    expect(within(panel).getByText("O LigaMagic não salvou o deck")).toBeTruthy();
    expect(within(panel).getByText(/Preenchimento inválido/)).toBeTruthy();
    expect(within(panel).getByText("Identificamos linhas com valores inválidos.")).toBeTruthy();
    expect(within(panel).getByText(/1 Preordain/)).toBeTruthy();
    expect(screen.getAllByRole("img", { name: "O LigaMagic não reconheceu esta linha" })).toHaveLength(1);
    fireEvent.click(within(panel).getByRole("button", { name: "Abrir no editor do LigaMagic" }));
    expect(state.openEditorSave).toHaveBeenCalledTimes(1);
    fireEvent.click(within(panel).getByRole("button", { name: "Fechar" }));
    expect(state.dismissSaveError).toHaveBeenCalledTimes(1);
  });

  it("says why when the save couldn't run in the background", async () => {
    mockUseDeck.mockReturnValue(deckState({ isDirty: true, saveError: { kind: "unavailable", reason: "no-answer" } }));
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} canEdit />);
    const panel = screen.getByRole("alert");
    expect(within(panel).getByText("O deck não foi salvo")).toBeTruthy();
    expect(within(panel).getByText(/não respondeu a tempo/)).toBeTruthy();
  });
});
