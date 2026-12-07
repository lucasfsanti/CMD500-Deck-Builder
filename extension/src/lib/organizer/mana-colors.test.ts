import { describe, expect, it } from "vitest";
import { manaVarForColorLabel, MANA_PENDING_VAR } from "./mana-colors";

describe("manaVarForColorLabel", () => {
  it("maps every colorBuckets() label to its mana token", () => {
    expect(manaVarForColorLabel("Colorless")).toBe("var(--lmde-mana-c)");
    expect(manaVarForColorLabel("White")).toBe("var(--lmde-mana-w)");
    expect(manaVarForColorLabel("Blue")).toBe("var(--lmde-mana-u)");
    expect(manaVarForColorLabel("Black")).toBe("var(--lmde-mana-b)");
    expect(manaVarForColorLabel("Red")).toBe("var(--lmde-mana-r)");
    expect(manaVarForColorLabel("Green")).toBe("var(--lmde-mana-g)");
    expect(manaVarForColorLabel("Multicolor")).toBe("var(--lmde-mana-gold)");
  });
});
