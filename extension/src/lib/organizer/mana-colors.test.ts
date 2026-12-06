import { describe, expect, it } from "vitest";
import { manaVarForColorLabel, MANA_PENDING_VAR } from "./mana-colors";

describe("manaVarForColorLabel", () => {
  it("maps every colorBuckets() label to its mana token", () => {
    expect(manaVarForColorLabel("Colorless")).toBe("var(--c500-mana-c)");
    expect(manaVarForColorLabel("White")).toBe("var(--c500-mana-w)");
    expect(manaVarForColorLabel("Blue")).toBe("var(--c500-mana-u)");
    expect(manaVarForColorLabel("Black")).toBe("var(--c500-mana-b)");
    expect(manaVarForColorLabel("Red")).toBe("var(--c500-mana-r)");
    expect(manaVarForColorLabel("Green")).toBe("var(--c500-mana-g)");
    expect(manaVarForColorLabel("Multicolor")).toBe("var(--c500-mana-gold)");
  });
});
