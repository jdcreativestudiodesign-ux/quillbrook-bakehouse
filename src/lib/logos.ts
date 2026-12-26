// The bakery's logo files: plain vector shapes with no text, scripts or
// links inside. Each file is pinned by its SHA-256 hash in the tests.

export type Logo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  sha256: string;
};

export const LOGOS = {
  icon: {
    src: "/images/brand/quillbrook-icon.svg",
    width: 400,
    height: 400,
    alt: "Quillbrook icon",
    sha256: "fd9d0f87c52b2fda2ea1715e2da307c1737bb90421552bf515ca3359f3707a0d",
  },
  wordmark: {
    src: "/images/brand/quillbrook-wordmark.svg",
    width: 190,
    height: 47,
    alt: "Quillbrook Bakehouse",
    sha256: "9ca3f0140207ab77e1839d2a5ed3400ff4bbcc818fb1e03abd8cf7d677b86629",
  },
  stampReversed: {
    src: "/images/brand/quillbrook-stamp-reversed.svg",
    width: 400,
    height: 400,
    alt: "Quillbrook Bakehouse",
    sha256: "e74233bc4d839e417863a449fc294b53a109258df1a2e3db5541db345445d0dc",
  },
} as const satisfies Record<string, Logo>;
