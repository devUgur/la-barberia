import "@fontsource-variable/archivo";
import "@fontsource/stardos-stencil/700.css";
import "./globals.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { DemoBanner, Footer, Header } from "@/src/components/Frame";
import { shop } from "@/src/content/shop";

export const metadata: Metadata = {
  title: { default: `${shop.name}, ${shop.kind}`, template: `%s | ${shop.name}` },
  description:
    "Haarschnitt, Bartschnitt und Globalrasur in Dortmund: Preise, Öffnungszeiten und Terminanfrage. Portfolio-Demo, kein offizieller Auftritt.",
  // A portfolio demo must not compete with the shop's own site in search results.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#12302c" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body>
        <a href="#inhalt" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-3">
          Zum Inhalt springen
        </a>
        <DemoBanner />
        <Header />
        <main id="inhalt">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
