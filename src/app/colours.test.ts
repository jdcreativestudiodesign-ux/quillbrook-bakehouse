import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Reads the colour variables straight from the stylesheet, so a changed
// colour is checked against every place it is used as text.
const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");
const root = css.match(/:root\s*\{([^}]*)\}/)?.[1] ?? "";
const colours: Record<string, string> = Object.fromEntries(
  [...root.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map(([, name, hex]) => [name, hex]),
);

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// [text, background] pairs used on the page. 4.5:1 is WCAG AA for body text.
const TEXT_PAIRS: [string, string][] = [
  ["ink", "oat"],
  ["ink", "paper"],
  ["ink", "rye-soft"],
  ["muted", "oat"],
  ["muted", "paper"],
  ["plum", "oat"],
  ["plum", "paper"],
  ["plum", "rye-soft"],
  ["oat", "plum"],
  ["oat", "plum-deep"],
  ["on-plum", "plum"],
  ["rye", "plum"],
  ["line", "plum"],
  ["error", "paper"],
  ["error", "error-bg"],
];

// Borders and focus rings need 3:1 against what they sit on.
const EDGE_PAIRS: [string, string][] = [
  ["field-border", "paper"],
  ["plum", "oat"],
  ["rye", "plum"],
];

describe("colour contrast", () => {
  it("finds the brand colours in the stylesheet", () => {
    for (const name of ["plum", "oat", "paper", "rye", "rye-soft", "ink", "muted"]) {
      expect(colours[name], name).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });

  it.each(TEXT_PAIRS)("%s text on %s passes WCAG AA (4.5:1)", (text, background) => {
    expect(contrast(colours[text], colours[background])).toBeGreaterThanOrEqual(4.5);
  });

  it.each(EDGE_PAIRS)("%s edges on %s reach 3:1", (edge, background) => {
    expect(contrast(colours[edge], colours[background])).toBeGreaterThanOrEqual(3);
  });

  it("the contrast check itself fails a pale pair (rye on oat)", () => {
    expect(contrast(colours.rye, colours.oat)).toBeLessThan(3);
  });
});
