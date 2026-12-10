import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DemoRoot } from "./DemoRoot";
import { searchDemoCards } from "./demo-search";
import { DEMO_SAVE_MS } from "./use-demo-deck";
import { SAVED_FLASH_MS } from "../ui/components/SaveButton";
import { SEARCH_PAUSE_MS } from "../deckbuilder/use-card-search";
import { buildMockDeck } from "./mock-deck";
import { demoCardImagePath } from "./demo-assets";

describe("the demo's offline assets", () => {
  it("names a card's image after the card", () => {
    expect(demoCardImagePath("Yeva, Nature's Herald")).toBe("cards/yeva-nature-s-herald.jpg");
    expect(demoCardImagePath("Thranduil, Sindarin Liege // Silvan Rally")).toBe("cards/thranduil-sindarin-liege-silvan-rally.jpg");
  });

  it("shows the sample deck's images from the demo's own copies", () => {
    for (const card of buildMockDeck()) {
      expect(card.pageImageUrl).toBe(demoCardImagePath(card.name));
      expect(card.enrichment?.imageUrl ?? demoCardImagePath(card.name)).toBe(demoCardImagePath(card.name));
    }
  });
});

describe("searchDemoCards", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("finds the demo's fixed cards by part of their name, offline", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const pending = searchDemoCards("BOLT", { signal: new AbortController().signal });
    await vi.runAllTimersAsync();
    expect(await pending).toEqual({ kind: "ok", results: [{ cardId: 1, namePrimary: "Lightning Bolt" }] });
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});

describe("DemoRoot: adding and saving, simulated", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("adds a searched card and simulates saving it", async () => {
    render(<DemoRoot />);
    const save = screen.getByRole("button", { name: "Salvar" }) as HTMLButtonElement;
    // Saving needs no changes.
    expect(save.disabled).toBe(false);

    fireEvent.change(screen.getByLabelText("Procure e adicione cartas ao deck"), { target: { value: "cultiv" } });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(SEARCH_PAUSE_MS + 200);
    });
    fireEvent.click(screen.getByRole("button", { name: "Adicionar Cultivate" }));
    expect(screen.queryByText("Alterações não salvas")).toBeNull();

    fireEvent.click(save);
    expect(save.getAttribute("aria-label")).toBe("Salvando…");
    expect(save.disabled).toBe(true);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(DEMO_SAVE_MS);
    });
    expect(save.getAttribute("aria-label")).toBe("Salvo");
    screen.getByText("Deck salvo (simulação)");
    await act(async () => {
      await vi.advanceTimersByTimeAsync(SAVED_FLASH_MS);
    });
    expect(save.getAttribute("aria-label")).toBe("Salvar");
  });
});
