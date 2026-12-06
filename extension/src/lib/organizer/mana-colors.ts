/**
 * CSS custom property for each color-identity group label colorGroupLabel
 * produces — the same classification deck-organizer's Color grouping and
 * deck-analytics's "Cor" chart already use, so the chart and the Color
 * grouping axis agree on one mapping.
 */
const MANA_VAR_BY_LABEL: Record<string, string> = {
  Colorless: "var(--c500-mana-c)",
  White: "var(--c500-mana-w)",
  Blue: "var(--c500-mana-u)",
  Black: "var(--c500-mana-b)",
  Red: "var(--c500-mana-r)",
  Green: "var(--c500-mana-g)",
  Multicolor: "var(--c500-mana-gold)",
};

/** The neutral fallback for a label with no mana color. */
export const MANA_PENDING_VAR = "var(--c500-line)";

export function manaVarForColorLabel(label: string): string {
  return MANA_VAR_BY_LABEL[label] ?? MANA_PENDING_VAR;
}
