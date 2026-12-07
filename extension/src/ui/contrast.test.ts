import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Contrast floor (ui-visual-identity spec; ligamagic-visual-identity design
 * Decision 8): reads the real token block from panel.css and checks every
 * declared color pairing, so a future token tweak that breaks the floor
 * fails here instead of shipping.
 */

const css = readFileSync(path.join(__dirname, "panel.css"), "utf8");

/** Tokens from the stylesheet's token block (the one rule declaring --c500-bg). */
function readTokens(source: string): Map<string, string> {
  const tokens = new Map<string, string>();
  for (const block of source.split("}")) {
    const body = block.split("{")[1];
    if (!body || !/--c500-bg\s*:/.test(body)) continue;
    for (const match of body.matchAll(/(--c500-[\w-]+)\s*:\s*([^;]+);/g)) {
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

/** Resolves a token name or a literal color; translucent backgrounds sit on --c500-bg. */
function color(ref: string): Rgba {
  const raw = ref.startsWith("--") ? tokens.get(ref) : ref;
  if (!raw) throw new Error(`Missing token ${ref}`);
  const parsed = parseColor(raw);
  return parsed[3] < 1 ? over(parsed, color("--c500-bg")) : parsed;
}

const SURFACES = ["--c500-bg", "--c500-bg-raised"];

// Small text: 4.5:1.
const TEXT_PAIRS: Array<[string, string]> = [
  ...["--c500-text", "--c500-text-soft", "--c500-price", "--c500-status-good", "--c500-status-bad", "--c500-primary-strong"].flatMap(
    (fg) => SURFACES.map((bg): [string, string] => [fg, bg]),
  ),
  ["--c500-text", "--c500-status-good-soft"],
  ["--c500-text", "--c500-status-bad-soft"],
  ["--c500-status-bad", "--c500-status-bad-soft"],
  // Filled buttons and header chips carry small white labels.
  ["#ffffff", "--c500-primary-strong"],
  ["#ffffff", "--c500-primary-hover"],
  ["#ffffff", "--c500-status-good"],
  ["#ffffff", "--c500-status-bad"],
];

// Large text (the header wordmark, >=18.66px bold) and non-text marks: 3:1.
const LARGE_OR_NON_TEXT_PAIRS: Array<[string, string]> = [
  ["#ffffff", "--c500-primary"],
  ["--c500-primary", "--c500-bg"],
  ["--c500-status-good-fill", "--c500-bg"],
  ...[
    "--c500-mana-w",
    "--c500-mana-u",
    "--c500-mana-b",
    "--c500-mana-r",
    "--c500-mana-g",
    "--c500-mana-gold",
    "--c500-mana-c",
    "--c500-mana-land",
  ].flatMap((fg) => SURFACES.map((bg): [string, string] => [fg, bg])),
];

describe("panel.css contrast floor (ui-visual-identity)", () => {
  it("finds the token block", () => {
    expect(tokens.get("--c500-bg")).toBeDefined();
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
    expect(tokens.get("--c500-bg")?.toLowerCase()).toBe("#ffffff");
  });
});
