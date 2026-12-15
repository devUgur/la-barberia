import type { Metadata } from "next";

import { shop } from "@/src/content/shop";

export const metadata: Metadata = { title: "Datenschutz" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 text-lg sm:px-8 sm:py-20 [&>p]:max-w-2xl">
      <h1 className="font-display text-4xl sm:text-5xl">Datenschutz</h1>
      <p className="mt-6">
        Diese Seite ist eine Demo aus dem Portfolio von {shop.demo.author} und kein offizieller Auftritt von{" "}
        {shop.name}. Die Demo setzt keine Cookies, lädt keine Dienste Dritter und speichert keine Eingaben; das Formular versendet nichts.
      </p>
      <p className="mt-4">
        <a className="font-semibold text-pole-blue underline underline-offset-4" href={shop.demo.privacyUrl}>
          Datenschutzerklärung des Entwicklers
        </a>
      </p>
    </div>
  );
}
