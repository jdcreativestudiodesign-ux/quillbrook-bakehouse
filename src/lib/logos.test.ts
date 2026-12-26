import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { LOGOS } from "./logos";

const PUBLIC = join(process.cwd(), "public");

// Only these drawing elements may appear in a logo file. Anything else
// (scripts, embedded images, text, links, foreign HTML, metadata) is refused.
const ALLOWED_ELEMENTS = new Set(["svg", "g", "path", "rect", "circle", "ellipse", "line", "polygon", "polyline", "defs", "clipPath", "mask"]);

/** Lists every problem that makes an SVG unsafe or not self-contained. */
function svgProblems(svg: string): string[] {
  const problems: string[] = [];
  for (const [, name] of svg.matchAll(/<([A-Za-z][\w:.-]*)/g)) {
    if (!ALLOWED_ELEMENTS.has(name)) problems.push(`element <${name}>`);
  }
  if (/\son[a-z]+\s*=/i.test(svg)) problems.push("event handler attribute");
  if (/(?:href|src)\s*=\s*["'](?!#)/i.test(svg)) problems.push("link to another file");
  if (/url\(\s*["']?(?!#)/i.test(svg)) problems.push("url() to another file");
  if (/<!--|<\?|<!DOCTYPE|<!ENTITY/i.test(svg)) problems.push("comment, processing instruction or entity");
  return problems;
}

describe.each(Object.entries(LOGOS))("logo %s", (_name, logo) => {
  const bytes = readFileSync(join(PUBLIC, logo.src));

  it("is exactly the approved file (SHA-256)", () => {
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(logo.sha256);
  });

  it("holds only plain vector shapes: no scripts, text, links or metadata", () => {
    expect(svgProblems(bytes.toString("utf8"))).toEqual([]);
  });

  it("has a name for screen readers", () => {
    expect(logo.alt.length).toBeGreaterThan(5);
  });
});

describe("the logo check itself", () => {
  const clean = readFileSync(join(PUBLIC, LOGOS.icon.src), "utf8");

  it.each([
    ["a script", "<script>alert(1)</script>", "element <script>"],
    ["an event handler", '<rect onload="x()"/>', "event handler attribute"],
    ["a link to another file", '<image href="https://example.com/a.png"/>', "link to another file"],
    ["metadata", "<metadata>made with a tool</metadata>", "element <metadata>"],
  ])("spots %s added to a clean file", (_what, extra, problem) => {
    const tainted = clean.replace("</svg>", `${extra}</svg>`);
    expect(svgProblems(tainted)).toContain(problem);
  });
});
