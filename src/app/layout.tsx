import type { Metadata } from "next";
import { connection } from "next/server";
import "@fontsource-variable/inter";
import "@fontsource/zilla-slab/latin-700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quillbrook Bakehouse | Portfolio sample",
  description:
    "A demo landing page for an invented bakery: today's bakes, prices and order-ahead requests. Built by jdcreative.studiodesign.",
  // An invented business, so keep it out of search results.
  robots: { index: false, follow: false },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Render on each visit, so the page carries this visit's CSP nonce.
  await connection();
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
