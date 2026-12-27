// @vitest-environment node
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import nextConfig from "../next.config";
import { SECURITY_HEADERS } from "./lib/security-headers";
import { buildCsp, config, createNonce, proxy } from "./proxy";

/** Splits a policy into { directive: [sources] }. */
function parse(csp: string): Record<string, string[]> {
  return Object.fromEntries(
    csp.split(";").map((part) => {
      const [name, ...sources] = part.trim().split(/\s+/);
      return [name, sources];
    }),
  );
}

function policyFor(url = "https://quillbrook.test/") {
  const response = proxy(new NextRequest(url));
  return response.headers.get("Content-Security-Policy") ?? "";
}

describe("Content-Security-Policy", () => {
  it("sends a policy with a nonce on every page response", () => {
    expect(policyFor()).toMatch(/script-src 'self' 'nonce-[A-Za-z0-9+/=]{24}' 'strict-dynamic'/);
  });

  it("uses a new nonce for every visit", () => {
    const nonces = new Set(Array.from({ length: 50 }, () => createNonce()));
    expect(nonces.size).toBe(50);
    const first = policyFor().match(/nonce-([^']+)/)?.[1];
    const second = policyFor().match(/nonce-([^']+)/)?.[1];
    expect(first).not.toEqual(second);
  });

  it("allows no inline or eval scripts in production", () => {
    const script = parse(buildCsp("abc", false))["script-src"];
    expect(script).not.toContain("'unsafe-inline'");
    expect(script).not.toContain("'unsafe-eval'");
  });

  it("allows only the nonce for style tags (style attributes stay allowed for next/image)", () => {
    const policy = parse(buildCsp("abc", false));
    expect(policy["style-src"]).toEqual(["'self'", "'nonce-abc'"]);
    expect(policy["style-src-attr"]).toEqual(["'unsafe-inline'"]);
  });

  it("locks down plugins, framing, base URLs and form targets", () => {
    const policy = parse(buildCsp("abc", false));
    expect(policy["default-src"]).toEqual(["'self'"]);
    expect(policy["object-src"]).toEqual(["'none'"]);
    expect(policy["frame-ancestors"]).toEqual(["'none'"]);
    expect(policy["base-uri"]).toEqual(["'self'"]);
    expect(policy["form-action"]).toEqual(["'self'"]);
    expect(policy["font-src"]).toEqual(["'self'"]);
  });

  it("names no outside sites: no trackers, font services or CDNs", () => {
    expect(buildCsp("abc", false)).not.toMatch(/https?:|\*/);
  });

  it("passes the nonce to Next.js so it can mark its own scripts", () => {
    const response = proxy(new NextRequest("https://quillbrook.test/"));
    const forwarded = response.headers.get("x-middleware-request-content-security-policy");
    expect(forwarded).toEqual(response.headers.get("Content-Security-Policy"));
  });

  it("skips static files and prefetches, but covers the page", () => {
    const [rule] = config.matcher;
    const pattern = new RegExp(`^${rule.source}$`);
    expect(pattern.test("/")).toBe(true);
    for (const path of ["/_next/static/chunks/a.js", "/_next/image", "/images/bakery-hero.jpg", "/icon.svg"]) {
      expect(pattern.test(path), path).toBe(false);
    }
    expect(rule.missing.map((m) => m.key)).toEqual(["next-router-prefetch", "purpose"]);
  });
});

describe("security headers on every response", () => {
  const byName = Object.fromEntries(SECURITY_HEADERS.map((h) => [h.key, h.value]));

  it("switches off every browser feature the site does not use", () => {
    for (const feature of ["camera", "microphone", "geolocation", "payment", "usb"]) {
      expect(byName["Permissions-Policy"]).toContain(`${feature}=()`);
    }
    expect(byName["Permissions-Policy"]).not.toMatch(/=\((?!\))/);
    // Chrome logs a console warning for names it does not know, so these stay out.
    for (const unknown of ["browsing-topics", "bluetooth"]) {
      expect(byName["Permissions-Policy"]).not.toContain(unknown);
    }
  });

  it("sends the standard protections", () => {
    expect(byName).toMatchObject({
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "X-Frame-Options": "DENY",
      "Cross-Origin-Opener-Policy": "same-origin",
    });
    expect(byName["Strict-Transport-Security"]).toMatch(/max-age=\d{8,}/);
  });

  it("applies them to every path and hides the framework name", async () => {
    const rules = await nextConfig.headers!();
    expect(rules).toEqual([{ source: "/:path*", headers: [...SECURITY_HEADERS] }]);
    expect(nextConfig.poweredByHeader).toBe(false);
  });
});
