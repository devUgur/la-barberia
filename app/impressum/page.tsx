import type { Metadata } from "next";

import { shop } from "@/src/content/shop";

export const metadata: Metadata = { title: "Impressum" };

export default function ImprintPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 text-lg sm:px-8 sm:py-20 [&>p]:max-w-2xl">
      <h1 className="font-display text-4xl sm:text-5xl">Impressum</h1>
      <p className="mt-6">
        Diese Seite ist eine Demo aus dem Portfolio von {shop.demo.author} und kein offizieller Auftritt von{" "}
        {shop.name}. Verantwortlich für die Demo ist ihr Entwickler; die Angaben des Ladens sind hier bewusst nicht wiedergegeben.
      </p>
      <p className="mt-4">
        <a className="font-semibold text-pole-blue underline underline-offset-4" href={shop.demo.imprintUrl}>
          Impressum des Entwicklers
        </a>
      </p>
    </div>
  );
}
