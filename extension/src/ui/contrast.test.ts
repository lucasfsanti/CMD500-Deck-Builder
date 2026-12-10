import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Contrast floor: reads the real token block from panel.css and checks every
 * declared color pairing, so a future token tweak that breaks the floor
 * fails here instead of shipping.
 */

const css = readFileSync(path.join(__dirname, "panel.css"), "utf8");

/** Tokens from the stylesheet's token block (the one rule declaring --lmde-bg). */
function readTokens(source: string): Map<string, string> {
  const tokens = new Map<string, string>();
  for (const block of source.split("}")) {
    const body = block.split("{")[1];
    if (!body || !/--lmde-bg\s*:/.test(body)) continue;
    for (const match of body.matchAll(/(--lmde-[\w-]+)\s*:\s*([^;]+);/g)) {
      tokens.set(match[1]!, match[2]!.trim());
    }
  }
  return tokens;
}

type Rgba = [number, number, number, number];

function parseColor(value: string): Rgba {
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value);
  if (hex) {
    let digits = hex[1]!;
    if (digits.length === 3) digits = [...digits].map((d) => d + d).join("");
    return [0, 2, 4].map((i) => parseInt(digits.slice(i, i + 2), 16)).concat(1) as Rgba;
  }
  const rgba = /^rgba?\(([^)]+)\)$/i.exec(value);
  if (rgba) {
    const parts = rgba[1]!.split(/[\s,/]+/).filter(Boolean).map(Number);
    return [parts[0]!, parts[1]!, parts[2]!, parts[3] ?? 1];
  }
  throw new Error(`Unparseable color: ${value}`);
}

/** Flattens a possibly translucent color onto an opaque one. */
function over(top: Rgba, bottom: Rgba): Rgba {
  const a = top[3];
  return [0, 1, 2].map((i) => top[i]! * a + bottom[i]! * (1 - a)).concat(1) as Rgba;
}

function luminance([r, g, b]: Rgba): number {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function ratio(a: Rgba, b: Rgba): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
}

const tokens = readTokens(css);

/** Resolves a token name or a literal color; translucent backgrounds sit on --lmde-bg. */
function color(ref: string): Rgba {
  const raw = ref.startsWith("--") ? tokens.get(ref) : ref;
  if (!raw) throw new Error(`Missing token ${ref}`);
  const parsed = parseColor(raw);
  return parsed[3] < 1 ? over(parsed, color("--lmde-bg")) : parsed;
}

const SURFACES = ["--lmde-bg", "--lmde-bg-raised"];

// Small text: 4.5:1.
const TEXT_PAIRS: Array<[string, string]> = [
  ...["--lmde-text", "--lmde-text-soft", "--lmde-price", "--lmde-status-good", "--lmde-status-bad", "--lmde-primary-strong"].flatMap(
    (fg) => SURFACES.map((bg): [string, string] => [fg, bg]),
  ),
  ["--lmde-text", "--lmde-status-good-soft"],
  ["--lmde-text", "--lmde-status-bad-soft"],
  ["--lmde-status-bad", "--lmde-status-bad-soft"],
  // The deck bar's totals (DeckTotals): green within the cap, red above it.
  ["--lmde-status-good", "--lmde-status-good-soft"],
  // Filled buttons and header chips carry small white labels.
  ["#ffffff", "--lmde-primary-strong"],
  ["#ffffff", "--lmde-primary-hover"],
  ["#ffffff", "--lmde-status-good"],
  ["#ffffff", "--lmde-status-bad"],
  // Hovered buttons and options (--lmde-bg-hover): the view controls' names
  // stay soft (ChoiceControls).
  ["--lmde-text", "--lmde-bg-hover"],
  ["--lmde-text-soft", "--lmde-bg-hover"],
];

// Large text (the header wordmark, >=18.66px bold) and non-text marks: 3:1.
const LARGE_OR_NON_TEXT_PAIRS: Array<[string, string]> = [
  ["#ffffff", "--lmde-primary"],
  ["--lmde-primary", "--lmde-bg"],
  // The chosen option's ✓ in the view controls' lists, hovered or not.
  ["--lmde-primary-strong", "--lmde-bg-hover"],
  ["--lmde-status-good-fill", "--lmde-bg"],
  ...[
    "--lmde-mana-w",
    "--lmde-mana-u",
    "--lmde-mana-b",
    "--lmde-mana-r",
    "--lmde-mana-g",
    "--lmde-mana-gold",
    "--lmde-mana-c",
    "--lmde-mana-land",
    "--lmde-chart-permanent",
    "--lmde-chart-spell",
  ].flatMap((fg) => SURFACES.map((bg): [string, string] => [fg, bg])),
];

describe("panel.css contrast floor (ui-visual-identity)", () => {
  it("finds the token block", () => {
    expect(tokens.get("--lmde-bg")).toBeDefined();
  });

  it.each(TEXT_PAIRS)("%s on %s reaches 4.5:1", (fg, bg) => {
    expect(ratio(color(fg), color(bg))).toBeGreaterThanOrEqual(4.5);
  });

  it.each(LARGE_OR_NON_TEXT_PAIRS)("%s against %s reaches 3:1", (fg, bg) => {
    expect(ratio(color(fg), color(bg))).toBeGreaterThanOrEqual(3);
  });

  it("is a single light theme with no dark or OS-preference variants", () => {
    expect(css).not.toMatch(/prefers-color-scheme/);
    expect(css).not.toMatch(/data-theme/);
    expect(tokens.get("--lmde-bg")?.toLowerCase()).toBe("#ffffff");
  });
});
