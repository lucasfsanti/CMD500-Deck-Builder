/**
 * CSS custom property for each color-identity group label colorGroupLabel
 * produces — the same classification deck-organizer's Color grouping and
 * deck-analytics's "Cor" chart already use, so the chart and the Color
 * grouping axis agree on one mapping.
 */
const MANA_VAR_BY_LABEL: Record<string, string> = {
  Colorless: "var(--lmde-mana-c)",
  White: "var(--lmde-mana-w)",
  Blue: "var(--lmde-mana-u)",
  Black: "var(--lmde-mana-b)",
  Red: "var(--lmde-mana-r)",
  Green: "var(--lmde-mana-g)",
  Multicolor: "var(--lmde-mana-gold)",
};

/** The neutral fallback for a label with no mana color. */
export const MANA_PENDING_VAR = "var(--lmde-line)";

export function manaVarForColorLabel(label: string): string {
  return MANA_VAR_BY_LABEL[label] ?? MANA_PENDING_VAR;
}
