import type { NextConfig } from "next";
import { SECURITY_HEADERS } from "./src/lib/security-headers";

const nextConfig: NextConfig = {
  // Pages are rendered on each visit so every visit gets its own CSP nonce
  // (see src/proxy.ts). Prerendering and Cache Components are off because a
  // prebuilt page cannot carry a fresh nonce.
  poweredByHeader: false,
  images: {
    // Only the site's own photo folder can be resized, with no query strings.
    localPatterns: [{ pathname: "/images/**", search: "" }],
  },
  async headers() {
    return [{ source: "/:path*", headers: [...SECURITY_HEADERS] }];
  },
};

export default nextConfig;
