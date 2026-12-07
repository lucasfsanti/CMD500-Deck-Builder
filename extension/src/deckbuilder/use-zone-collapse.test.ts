import { describe, expect, it } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useZoneCollapse } from "./use-zone-collapse";

describe("useZoneCollapse", () => {
  it("starts with Main Deck open and Sideboard and Maybeboard collapsed", () => {
    const { result } = renderHook(() => useZoneCollapse());
    expect([...result.current.collapsedZones].sort()).toEqual(["maybeboard", "sideboard"]);
  });

  it("toggles a zone and opens the zone a moved card lands in", () => {
    const { result } = renderHook(() => useZoneCollapse());
    act(() => result.current.expandZoneOf("sideboard"));
    expect(result.current.collapsedZones.has("sideboard")).toBe(false);
    act(() => result.current.toggleZoneCollapsed("mainDeck"));
    expect(result.current.collapsedZones.has("mainDeck")).toBe(true);
    // The commander is shown inside Main Deck.
    act(() => result.current.expandZoneOf("comandante"));
    expect(result.current.collapsedZones.has("mainDeck")).toBe(false);
  });
});
