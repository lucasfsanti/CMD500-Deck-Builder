import { afterEach, describe, expect, it, vi } from "vitest";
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
  useDeck: () => ({ flaggedCardIds: new Set<string>(), ready: true, ...mockUseDeck() }),
}));

const onShowOriginal = vi.fn();
const rootProps = {
  captures: { subscribe: () => () => {}, latest: () => undefined },
  pageUrl: "https://www.ligamagic.com.br/?view=dks/deck&id=1",
  onShowOriginal,
  deckFormat: { label: "Commander 500", rules: formatById("35")! },
};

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

/** Opens the deck's validation details and lists its invalid cards, then closes them. */
function invalidCards(): string[] {
  const button = screen.getByRole("button", { name: /^Validação:/ });
  fireEvent.click(button);
  const panel = screen.getByRole("dialog", { name: "Validação do deck" });
  const section = [...panel.querySelectorAll("section")].find((el) => el.querySelector("h3")?.textContent?.startsWith("Cartas inválidas"));
  const items = [...(section?.querySelectorAll("li") ?? [])].map((li) => li.textContent ?? "");
  fireEvent.click(button);
  return items;
}

/** Picks `option` from the toolbar's "Agrupar por" or "Ordenar por" list. */
function choose(control: "Agrupar por" | "Ordenar por", option: string) {
  fireEvent.click(screen.getByRole("button", { name: new RegExp(`^${control}`) }));
  fireEvent.click(within(screen.getByRole("listbox", { name: control })).getByRole("option", { name: new RegExp(`^.?${option.replace(/[()$]/g, "\\$&")}$`) }));
}

describe("DeckbuilderRoot (task 3.1)", () => {
  it("shows a loading state, not the deck, until the cards have their Scryfall data", async () => {
    mockUseDeck.mockReturnValue({
      cards: [{ ...card("b", "Sol Ring", "mainDeck"), enrichment: undefined, enrichmentStatus: "pending" }],
      pageStatus: "ok",
      ready: false,
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { container } = render(<DeckbuilderRoot {...rootProps} />);

    expect(screen.getByRole("status").textContent).toContain("Carregando as cartas…");
    expect(screen.queryByText("Sol Ring")).toBeNull();
    expect(screen.queryByText("Outros")).toBeNull();
    expect(container.querySelector(".lmde-tab__body")).toBeNull();
    // The footer's totals and legality wait too.
    expect(screen.queryByText(/de 99/)).toBeNull();
    expect(screen.getByRole("button", { name: "Ver página original" })).toBeTruthy();
  });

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
    // Maybeboard starts collapsed; its count still shows the card.
    expect(screen.queryByText("Chalice of the Void")).toBeNull();
    // Main Deck and Maybeboard are cards; Comandante is a group inside Main
    // Deck; Comandante Parceiro, holding no card, is not shown.
    for (const label of ["Comandante", "Main Deck", "Maybeboard"]) {
      expect(screen.getByText(label)).toBeTruthy();
    }
    expect(screen.queryByText("Comandante Parceiro")).toBeNull();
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

    const totalsBefore = container.querySelector(".lmde-totals")?.textContent;
    const validationBefore = container.querySelector(".lmde-validation")?.textContent;

    fireEvent.click(screen.getByRole("button", { name: "Filtros" }));
    fireEvent.change(screen.getByLabelText("Filtrar cartas do deck por nome"), {
      target: { value: "Llanowar" },
    });

    expect(screen.getByText("Llanowar Elves")).toBeTruthy();
    expect(screen.queryByText("Sol Ring")).toBeNull();
    // The commander is filtered out too: the filter covers every zone.
    expect(container.querySelector(".lmde-tab__deck-list")?.textContent).not.toContain("Xyris");
    expect(container.querySelector(".lmde-totals")?.textContent).toBe(totalsBefore);
    expect(container.querySelector(".lmde-validation")?.textContent).toBe(validationBefore);
    // The button says a filter is in use.
    expect(screen.getByRole("button", { name: "Filtros (1 em uso)" })).toBeTruthy();
  });

  it("picks the view from a selector naming each view (issue #28)", async () => {
    mockUseDeck.mockReturnValue({
      cards: [card("a", "Sol Ring", "mainDeck")],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    const views = within(screen.getByRole("radiogroup", { name: "Visualização" }));
    expect(views.getAllByRole("radio").map((r) => r.getAttribute("aria-label"))).toEqual(["Texto", "Pilhas", "Grade", "Grade Compacta"]);
    expect(views.getByRole("radio", { name: "Texto" }).getAttribute("aria-checked")).toBe("true");
    fireEvent.click(views.getByRole("radio", { name: "Pilhas" }));
    expect(document.querySelector(".lmde-zone__dropzone--stacks")).not.toBeNull();
    fireEvent.click(views.getByRole("radio", { name: "Grade Compacta" }));
    expect(document.querySelector(".lmde-tile-grid--compact")).not.toBeNull();
    fireEvent.click(views.getByRole("radio", { name: "Grade" }));
    expect(document.querySelector(".lmde-tile__footer")).not.toBeNull();
  });

  it("Stacks view: a click brings a card to the front; a press elsewhere or Esc sends it back", async () => {
    mockUseDeck.mockReturnValue({
      cards: [card("a", "Sol Ring", "mainDeck"), card("b", "Mana Vault", "mainDeck")],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);
    fireEvent.click(screen.getByRole("radio", { name: "Pilhas" }));

    const pinned = () => [...document.querySelectorAll(".lmde-tile--pinned .lmde-tile__img")].map((img) => img.getAttribute("alt"));
    const tileOf = (name: string) => document.querySelector(`.lmde-tile__img[alt="${name}"]`)!.closest(".lmde-tile") as HTMLElement;

    fireEvent.click(tileOf("Sol Ring"));
    expect(pinned()).toEqual(["Sol Ring"]);
    // A press on the card in front keeps it there.
    fireEvent.pointerDown(tileOf("Sol Ring"));
    expect(pinned()).toEqual(["Sol Ring"]);
    // Another card takes its place.
    fireEvent.pointerDown(tileOf("Mana Vault"));
    fireEvent.click(tileOf("Mana Vault"));
    expect(pinned()).toEqual(["Mana Vault"]);
    // A press anywhere else sends it back.
    fireEvent.pointerDown(document.body);
    expect(pinned()).toEqual([]);
    fireEvent.click(tileOf("Sol Ring"));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(pinned()).toEqual([]);
  });

  it("lays out a side column (preview, then charts) beside the deck list (Comandante, Comandante Parceiro, Main Deck, Maybeboard)", async () => {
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

    const mainRow = container.querySelector(".lmde-tab__main-row")!;
    const side = container.querySelector(".lmde-tab__side")!;
    const deckList = container.querySelector(".lmde-tab__deck-list")!;
    expect(side.parentElement).toBe(mainRow);
    expect(deckList.parentElement).toBe(mainRow);
    // The preview comes first, the charts beneath it.
    expect(Array.from(side.children).map((el) => el.className)).toEqual(["lmde-preview", "lmde-charts"]);
    // Three zone cards down the deck list: Main Deck, Sideboard, Maybeboard.
    const titles = Array.from(deckList.querySelectorAll(".lmde-zone__title")).map((el) => el.firstChild?.textContent);
    expect(titles).toEqual(["Main Deck", "Sideboard", "Maybeboard"]);
    // The Comandante is Main Deck's first group, as its own drop target.
    const mainDeck = deckList.querySelector(".lmde-zone[data-zone='mainDeck']")!;
    const firstGroup = mainDeck.querySelector(".lmde-group")!;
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
    const preview = () => container.querySelector<HTMLImageElement>(".lmde-preview img");

    expect(preview()?.alt).toBe("Xyris, the Writhing Storm");
    const solRing = Array.from(container.querySelectorAll(".lmde-card")).find((el) => el.textContent?.includes("Sol Ring"))!;
    fireEvent.pointerEnter(solRing);
    expect(preview()?.alt).toBe("Sol Ring");
    expect(preview()?.src).toBe("https://example.com/b.jpg");
    fireEvent.pointerLeave(solRing);
    expect(preview()?.alt).toBe("Sol Ring");
    // No floating preview at the pointer any more.
    expect(container.querySelector(".lmde-hover-preview")).toBeNull();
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

  it("changes a card's quantity from its menu", async () => {
    const setQuantity = vi.fn();
    mockUseDeck.mockReturnValue({
      cards: [card("a", "Xyris, the Writhing Storm", "comandante"), { ...card("b", "Island", "mainDeck"), quantity: 3 }],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity,
      removeCard: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    fireEvent.click(screen.getByLabelText("Ações para Island"));
    fireEvent.click(screen.getByRole("menuitem", { name: "Aumentar quantidade" }));
    expect(setQuantity).toHaveBeenLastCalledWith("b", 4);
    fireEvent.click(screen.getByLabelText("Ações para Island"));
    fireEvent.click(screen.getByRole("menuitem", { name: "Diminuir quantidade" }));
    expect(setQuantity).toHaveBeenLastCalledWith("b", 2);
  });

  it("gives every card a ⋮ button opening its menu, the Comandante's included, which can be removed", async () => {
    const removeCard = vi.fn();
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
      removeCard,
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    fireEvent.click(screen.getByLabelText("Ações para Xyris, the Writhing Storm"));
    expect(screen.getByRole("menu")).toBeTruthy();
    // One card per commander slot: no quantity items.
    expect(screen.queryByRole("menuitem", { name: "Aumentar quantidade" })).toBeNull();
    fireEvent.click(screen.getByRole("menuitem", { name: "Excluir" }));
    expect(removeCard).toHaveBeenCalledWith("a");

    fireEvent.click(screen.getByLabelText("Ações para Sol Ring"));
    expect(screen.getByRole("menuitem", { name: "Excluir" })).toBeTruthy();
    expect(screen.getByRole("menuitem", { name: "Mover para Maybeboard" })).toBeTruthy();
    expect(screen.getByRole("menuitem", { name: "Aumentar quantidade" })).toBeTruthy();
    expect((screen.getByRole("menuitem", { name: "Diminuir quantidade" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByRole("menuitem", { name: "Copiar nome" })).toBeTruthy();
    expect(screen.getByRole("menuitem", { name: "Ver na LigaMagic" })).toBeTruthy();
    expect(screen.getByRole("menuitem", { name: "Ver no Scryfall" })).toBeTruthy();
  });

  it("keeps the Comandante slot as a drop target once the commander is removed", async () => {
    mockUseDeck.mockReturnValue({
      cards: [card("c", "Sol Ring", "mainDeck")],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { container } = render(<DeckbuilderRoot {...rootProps} />);
    expect(container.querySelector(".lmde-group--lead[data-zone='comandante']")).not.toBeNull();
    // Comandante Parceiro stays hidden while empty.
    expect(container.querySelector(".lmde-group--lead[data-zone='comandanteParceiro']")).toBeNull();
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

    choose("Ordenar por", "Valor (R$)");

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
    expect(button.classList.contains("lmde-floating-action")).toBe(true);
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
      expect(heading.classList.contains("lmde-visually-hidden")).toBe(true);
      expect(screen.getByText("[500] Deck de Exemplo")).toBeTruthy();
      expect(container.querySelector(".lmde-deckbar__format")?.textContent).toBe("Commander 500");
      // No logo: the bar's only images are its button icons.
      expect(container.querySelector("header img, .lmde-deckbar__title svg")).toBeNull();
      expect(container.querySelector("select.lmde-tab__format-select")).toBeNull();
      expect(screen.queryByRole("button", { name: /copiar|baixar/i })).toBeNull();
      expect(container.querySelector(".lmde-export")).toBeNull();
    });

    it("checks legality against the deck's saved format", async () => {
      // Sol Ring is legal in Commander 500 but banned in Commander 500 Duel.
      setup();
      const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
      const { unmount } = render(
        <DeckbuilderRoot {...rootProps} deckFormat={{ label: "Commander 500", rules: formatById("35")! }} />,
      );
      expect(invalidCards()).toEqual([]);
      unmount();

      render(<DeckbuilderRoot {...rootProps} deckFormat={{ label: "Duel Commander 500", rules: formatById("31")! }} />);
      expect(invalidCards()).toEqual(["Sol Ring: banida em Duel Commander 500"]);
    });

    it("shows the saved format's name with no Commander 500 note, the deck's value, and validates only what the format checks", async () => {
      setup();
      const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
      // A value checked against a budget is green or red; a plain value is neutral (all-ligamagic-formats).
      const totals = (root: HTMLElement) =>
        Array.from(root.querySelectorAll(".lmde-deckbar .lmde-total")).map((el) => ({
          checked: !el.classList.contains("lmde-total--neutral"),
          label: el.getAttribute("aria-label"),
        }));

      const modern = render(<DeckbuilderRoot {...rootProps} deckFormat={{ label: "Modern", rules: formatById("3")! }} />);
      expect(modern.container.querySelector(".lmde-deckbar__format")?.textContent).toBe("Modern");
      // Modern: legality checked; the value shown, not validated.
      expect(modern.container.querySelector(".lmde-validation")?.getAttribute("data-legality")).toBe("ok");
      expect(invalidCards()).toEqual([]);
      expect(totals(modern.container)).toEqual([{ checked: false, label: expect.stringContaining("Valor total") }]);
      modern.unmount();

      // Commander: no budget, and no card total any more.
      const commander = render(<DeckbuilderRoot {...rootProps} deckFormat={{ label: "Commander", rules: formatById("9")! }} />);
      expect(totals(commander.container)).toEqual([{ checked: false, label: expect.stringContaining("Valor total") }]);
      expect(commander.container.textContent).not.toMatch(/de 99 cartas/);
      commander.unmount();

      const c250 = render(<DeckbuilderRoot {...rootProps} deckFormat={{ label: "Commander 250", rules: formatById("30")! }} />);
      expect(totals(c250.container)).toEqual([{ checked: true, label: expect.stringContaining("de R$250,00") }]);
      c250.unmount();

      const unknown = render(
        <DeckbuilderRoot {...rootProps} deckFormat={{ label: "Mystery", rules: unknownFormat("Mystery") }} />,
      );
      expect(unknown.container.querySelector(".lmde-validation")?.getAttribute("data-legality")).toBe("unchecked");
      expect(totals(unknown.container)).toHaveLength(1);
      expect(totals(unknown.container)[0]?.checked).toBe(false);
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
      const el = screen.getAllByText(name)[0]?.closest<HTMLElement>(".lmde-card, .lmde-tile");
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
        "Aumentar quantidade",
        "Diminuir quantidade",
        "Mover para Comandante",
        "Mover para Comandante Parceiro",
        "Mover para Sideboard",
        "Mover para Maybeboard",
        "Copiar nome",
        "Ver na LigaMagic",
        "Ver no Scryfall",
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

    it("lets the primary Comandante be removed, with no quantity items", async () => {
      setup([card("c", "Xyris, the Writhing Storm", "comandante")]);
      const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
      render(<DeckbuilderRoot {...rootProps} />);

      fireEvent.contextMenu(cardElement("Xyris, the Writhing Storm"), { clientX: 100, clientY: 120 });
      const items = screen.getAllByRole("menuitem").map((el) => el.textContent);
      expect(items).toEqual([
        "Mover para Comandante Parceiro",
        "Mover para Main Deck",
        "Mover para Sideboard",
        "Mover para Maybeboard",
        "Copiar nome",
        "Ver na LigaMagic",
        "Ver no Scryfall",
        "Excluir",
      ]);
    });

    it("closes on Escape and on a click outside", async () => {
      setup([card("a", "Sol Ring", "mainDeck")]);
      const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
      render(<DeckbuilderRoot {...rootProps} />);

      fireEvent.contextMenu(cardElement("Sol Ring"), { clientX: 100, clientY: 120 });
      // Focus starts on the first enabled item ("Diminuir" is disabled at 1).
      expect(document.activeElement?.textContent).toBe("Aumentar quantidade");
      fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });
      expect(screen.queryByRole("menu")).toBeNull();

      fireEvent.contextMenu(cardElement("Sol Ring"), { clientX: 100, clientY: 120 });
      fireEvent.pointerDown(document.body);
      expect(screen.queryByRole("menu")).toBeNull();
    });
  });

  describe("card sheet on small screens", () => {
    function setup(cards: DeckCard[], compact: boolean) {
      vi.stubGlobal(
        "matchMedia",
        (query: string) =>
          ({
            matches: compact,
            media: query,
            addEventListener: () => {},
            removeEventListener: () => {},
          }) as unknown as MediaQueryList,
      );
      const setQuantity = vi.fn();
      const moveCard = vi.fn();
      mockUseDeck.mockReturnValue({ cards, pageStatus: "ok", zoneError: undefined, moveCard, removeCard: vi.fn(), setQuantity });
      return { setQuantity, moveCard };
    }

    function cardElement(name: string): HTMLElement {
      return screen.getAllByText(name)[0]!.closest<HTMLElement>(".lmde-card, .lmde-tile")!;
    }

    afterEach(() => {
      vi.unstubAllGlobals();
    });

    it("opens the card's sheet on a tap, and keeps it on the card as it changes", async () => {
      const { setQuantity } = setup([card("a", "Sol Ring", "mainDeck")], true);
      const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
      const { rerender } = render(<DeckbuilderRoot {...rootProps} />);

      fireEvent.click(cardElement("Sol Ring").querySelector(".lmde-card__name")!);
      const dialog = screen.getByRole("dialog", { name: "Sol Ring" });
      fireEvent.click(within(dialog).getByRole("button", { name: "Aumentar quantidade" }));
      expect(setQuantity).toHaveBeenCalledWith("a", 2);

      mockUseDeck.mockReturnValue({
        ...mockUseDeck(),
        cards: [{ ...card("a", "Sol Ring", "mainDeck"), quantity: 2 }],
      });
      rerender(<DeckbuilderRoot {...rootProps} />);
      expect(within(screen.getByRole("dialog")).getByText("2")).toBeTruthy();
    });

    it("leaves a tap on the card's own controls to them", async () => {
      setup([card("a", "Sol Ring", "mainDeck")], true);
      const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
      render(<DeckbuilderRoot {...rootProps} />);

      fireEvent.click(within(cardElement("Sol Ring")).getByRole("button", { name: "Ações para Sol Ring" }));
      // The "⋮" opens the sheet too, not the small menu.
      expect(screen.getByRole("dialog", { name: "Sol Ring" })).toBeTruthy();
      expect(screen.queryByRole("menu")).toBeNull();
      fireEvent.click(screen.getByRole("button", { name: "Fechar" }));

      const input = cardElement("Sol Ring").querySelector("input");
      if (input) fireEvent.click(input);
      expect(screen.queryByRole("dialog")).toBeNull();
    });

    it("closes when its card leaves the deck", async () => {
      setup([card("a", "Sol Ring", "mainDeck")], true);
      const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
      const { rerender } = render(<DeckbuilderRoot {...rootProps} />);
      fireEvent.click(cardElement("Sol Ring"));
      expect(screen.getByRole("dialog")).toBeTruthy();

      mockUseDeck.mockReturnValue({ ...mockUseDeck(), cards: [] });
      rerender(<DeckbuilderRoot {...rootProps} />);
      expect(screen.queryByRole("dialog")).toBeNull();
    });

    it("keeps the menu, and no sheet, on wide screens", async () => {
      setup([card("a", "Sol Ring", "mainDeck")], false);
      const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
      render(<DeckbuilderRoot {...rootProps} />);

      fireEvent.click(cardElement("Sol Ring"));
      expect(screen.queryByRole("dialog")).toBeNull();
      fireEvent.contextMenu(cardElement("Sol Ring"), { clientX: 100, clientY: 120 });
      expect(screen.getByRole("menu")).toBeTruthy();
    });
  });

  it("shows the value and legality beside 'Salvar', with no footer and no card total", async () => {
    mockUseDeck.mockReturnValue({
      cards: [card("a", "Sol Ring", "mainDeck")],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { container } = render(<DeckbuilderRoot {...rootProps} canEdit />);

    expect(container.querySelector("footer")).toBeNull();
    const checks = container.querySelector(".lmde-deckbar .lmde-deckbar__checks")!;
    expect(checks.querySelectorAll(".lmde-total")).toHaveLength(1);
    expect(checks.querySelector(".lmde-validation")).not.toBeNull();
    // The checks come right before the save state and "Salvar".
    const save = within(container.querySelector(".lmde-deckbar") as HTMLElement).getByRole("button", { name: "Salvar" });
    expect(checks.compareDocumentPosition(save) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Feito por Lucas Santiago" })).toBeNull();
  });

  it("shows 'Ver página original' as a corner button while the deck is being read, without the checks", async () => {
    mockUseDeck.mockReturnValue({ cards: [], pageStatus: "reading", zoneError: undefined, moveCard: vi.fn(), setQuantity: vi.fn() });
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { container } = render(<DeckbuilderRoot {...rootProps} />);
    expect(container.querySelector(".lmde-deckbar__checks")).toBeNull();
    const corner = container.querySelector(".lmde-corner")!;
    const button = within(corner as HTMLElement).getByRole("button", { name: "Ver página original" });
    // A "✕" whose label shows on hover.
    expect(button.querySelector(".lmde-floating-action__icon")?.textContent).toBe("✕");
    fireEvent.click(button);
    expect(onShowOriginal).toHaveBeenCalled();
  });

  it("puts the filters, view controls and card search in a row of their own under the deck bar", async () => {
    mockUseDeck.mockReturnValue({
      cards: [card("a", "Sol Ring", "mainDeck")],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });

    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { container } = render(<DeckbuilderRoot {...rootProps} canEdit deckName="[500] Deck de Exemplo" />);

    const bar = container.querySelector(".lmde-deckbar")!;
    expect(bar.textContent).toContain("[500] Deck de Exemplo");
    expect(within(bar as HTMLElement).getByRole("button", { name: "Salvar" })).toBeTruthy();
    expect(bar.querySelector(".lmde-toolbar, .lmde-search, select")).toBeNull();

    const toolbar = container.querySelector(".lmde-toolbar")!;
    expect(toolbar.parentElement?.classList.contains("lmde-tab__body")).toBe(true);
    expect(toolbar.previousElementSibling).toBeNull(); // first thing in the body, under the bar
    expect(within(toolbar as HTMLElement).getByRole("button", { name: "Filtros" })).toBeTruthy();
    // Card search at the row's right end, after the view controls.
    const end = toolbar.querySelector(".lmde-toolbar__end")!;
    expect(end).toBe(toolbar.lastElementChild);
    expect(within(end as HTMLElement).getByLabelText("Procure e adicione cartas ao deck")).toBeTruthy();
    expect(within(toolbar as HTMLElement).getByRole("radiogroup", { name: "Visualização" })).toBeTruthy();
    expect(toolbar.textContent).toContain("Agrupar por");
    expect(toolbar.textContent).toContain("Ordenar por");
    // Card names follow LigaMagic's own deck-menu language option: no toggle here.
    expect(within(toolbar as HTMLElement).queryByRole("button", { name: /Mudar nomes das cartas/ })).toBeNull();
    // No per-zone filters any more (only the cards' quantity fields).
    expect(container.querySelector(".lmde-zone input:not(.lmde-qty)")).toBeNull();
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

describe("DeckbuilderRoot card names follow the page's language", () => {
  function setup(nameLanguage: NameLanguage, cards: DeckCard[]) {
    mockUseDeck.mockReturnValue({
      cards,
      nameLanguage,
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
      clearCustomOrder: vi.fn(),
    });
  }

  function names(container: HTMLElement): (string | null)[] {
    return [...container.querySelectorAll(".lmde-card__name")].map((el) => el.textContent);
  }

  it("shows Portuguese names when LigaMagic shows the deck in Portuguese, and sorts by them", async () => {
    setup("pt", [
      { ...card("a", "Zebra", "mainDeck"), pageNamePt: "Anel Solar" },
      { ...card("b", "Aardvark", "mainDeck"), pageNamePt: "Zoológico" },
    ]);
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { container } = render(<DeckbuilderRoot {...rootProps} />);
    choose("Ordenar por", "Nome");
    expect(names(container)).toEqual(["Anel Solar", "Zoológico"]);
  });

  it("shows English names when LigaMagic shows the deck in English, and sorts by them", async () => {
    setup("en", [
      { ...card("a", "Zebra", "mainDeck"), pageNamePt: "Anel Solar" },
      { ...card("b", "Aardvark", "mainDeck"), pageNamePt: "Zoológico" },
    ]);
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { container } = render(<DeckbuilderRoot {...rootProps} />);
    choose("Ordenar por", "Nome");
    expect(names(container)).toEqual(["Aardvark", "Zebra"]);
    expect(screen.queryByRole("button", { name: /Mudar nomes das cartas/ })).toBeNull();
  });
});

describe("DeckbuilderRoot custom-group-order resync (custom-group-order spec)", () => {
  function withCustomOrder(clearCustomOrder = vi.fn()) {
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
    return clearCustomOrder;
  }

  it("has no resync button: 'Ordenar por' shows 'Ordem manual' while any card has a custom order", async () => {
    withCustomOrder();
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    expect(screen.queryByRole("button", { name: /Redefinir ordenação/ })).toBeNull();
    expect(screen.queryByText("↻")).toBeNull();
    expect(screen.getByRole("button", { name: /^Ordenar por/ }).textContent).toBe("Ordenar porOrdem manual");
  });

  it("reapplies the active sort when it is picked again, clearing the manual order", async () => {
    const clearCustomOrder = withCustomOrder();
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    // "cmc" is the default, active sort.
    choose("Ordenar por", "Custo de Mana");
    expect(clearCustomOrder).toHaveBeenCalledTimes(1);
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

    choose("Ordenar por", "Valor (R$)");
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

    choose("Ordenar por", "Valor (R$)");
    expect(clearCustomOrder).not.toHaveBeenCalled();
  });
});

describe("DeckbuilderRoot deck validation (validation beside Salvar)", () => {
  it("shows a card named in the details: opens its zone, clears a filter hiding it, scrolls to it and highlights it", async () => {
    // Sol Ring is banned in Duel Commander 500; here it sits in the closed Sideboard.
    mockUseDeck.mockReturnValue({
      cards: [card("a", "Xyris, the Writhing Storm", "comandante"), card("b", "Sol Ring", "sideboard")],
      pageStatus: "ok",
      zoneError: undefined,
      moveCard: vi.fn(),
      setQuantity: vi.fn(),
    });
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    const { container } = render(<DeckbuilderRoot {...rootProps} deckFormat={{ label: "Duel Commander 500", rules: formatById("31")! }} />);

    fireEvent.click(screen.getByRole("button", { name: "Filtros" }));
    fireEvent.change(screen.getByLabelText("Filtrar cartas do deck por nome"), { target: { value: "Xyris" } });
    fireEvent.keyDown(screen.getByLabelText("Filtrar cartas do deck por nome"), { key: "Escape" });
    expect(screen.queryByText("Sol Ring")).toBeNull();

    const validation = screen.getByRole("button", { name: /^Validação:/ });
    expect(validation.classList.contains("lmde-validation--invalid")).toBe(true);
    fireEvent.click(validation);
    fireEvent.click(within(screen.getByRole("dialog", { name: "Validação do deck" })).getByRole("button", { name: "Sol Ring" }));

    expect(screen.queryByRole("dialog", { name: "Validação do deck" })).toBeNull();
    expect(screen.getByRole("button", { name: "recolher Sideboard" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Filtros" })).toBeTruthy();
    const row = container.querySelector<HTMLElement>('[data-card-id="b"]');
    expect(row?.classList.contains("lmde-reveal")).toBe(true);
    expect(document.activeElement).toBe(row);
    expect(scrollIntoView).toHaveBeenCalledWith({ block: "center", behavior: "smooth" });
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

  it("starts with Main Deck expanded and Sideboard and Maybeboard collapsed", async () => {
    setup();
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    expect(screen.getByRole("button", { name: "recolher Main Deck" }).getAttribute("aria-expanded")).toBe("true");
    for (const label of ["Sideboard", "Maybeboard"]) {
      expect(screen.getByRole("button", { name: `expandir ${label}` }).getAttribute("aria-expanded")).toBe("false");
    }
    expect(screen.getByText("Sol Ring")).toBeTruthy();
    expect(screen.queryByText("Chalice of the Void")).toBeNull();
  });

  it("collapsing one zone leaves the others expanded", async () => {
    setup();
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} />);

    fireEvent.click(screen.getByRole("button", { name: "expandir Maybeboard" }));
    fireEvent.click(screen.getByRole("button", { name: "recolher Main Deck" }));

    expect(screen.queryByText("Sol Ring")).toBeNull();
    // The Comandante is shown inside Main Deck, so it collapses with it.
    expect(screen.queryByText("Xyris, the Writhing Storm")).toBeNull();
    expect(screen.getByText("Chalice of the Void")).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "recolher Maybeboard" }).getAttribute("aria-expanded"),
    ).toBe("true");
  });

  it("expands a collapsed Main Deck when a card moves into Comandante Parceiro, which is shown inside it", async () => {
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

    // Maybeboard starts collapsed.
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

  it("saves on click even with no changes, with no unsaved-changes indicator", async () => {
    const state = deckState();
    mockUseDeck.mockReturnValue(state);
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} canEdit />);
    expect(screen.queryByText("Alterações não salvas")).toBeNull();
    const save = screen.getByRole("button", { name: "Salvar" }) as HTMLButtonElement;
    expect(save.disabled).toBe(false);
    fireEvent.click(save);
    expect(state.startSave).toHaveBeenCalledTimes(1);
  });

  it("shows no unsaved-changes indicator with unsaved changes either", async () => {
    mockUseDeck.mockReturnValue(deckState({ isDirty: true }));
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} canEdit />);
    expect(screen.queryByText("Alterações não salvas")).toBeNull();
  });

  it("offers no save control where search isn't offered", async () => {
    mockUseDeck.mockReturnValue(deckState({ isDirty: true }));
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} canEdit={false} />);
    expect(screen.queryByRole("button", { name: /Salv/ })).toBeNull();
  });

  it("turns the button into a green check after a save comes back, and announces it", async () => {
    mockUseDeck.mockReturnValue(deckState({ saveNotice: "Deck salvo no LigaMagic" }));
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} canEdit />);
    expect(screen.getByRole("button", { name: "Salvo" }).className).toContain("lmde-tab__save--saved");
    expect(screen.getByText("Deck salvo no LigaMagic")).toBeTruthy();
  });

  it("waits while the save runs", async () => {
    mockUseDeck.mockReturnValue(deckState({ isDirty: true, saving: true }));
    const { DeckbuilderRoot } = await import("./DeckbuilderRoot");
    render(<DeckbuilderRoot {...rootProps} canEdit />);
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
