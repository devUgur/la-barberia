import { Booking } from "@/src/components/Booking";
import { OpeningHours } from "@/src/components/OpeningHours";
import { shopJsonLd } from "@/src/lib/jsonld";

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(shopJsonLd()) }} />
      <Booking />
      <section id="zeiten" className="bg-foam">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 className="font-display text-4xl sm:text-5xl">Donnerstag und Freitag bis 20 Uhr</h2>
          <OpeningHours />
          <p className="mt-8 max-w-2xl text-muted">
            Zeiten und Preise sind von der Website von 2022 und können überholt sein. Adresse und Telefonnummer des Ladens stehen hier bewusst
            nicht.
          </p>
        </div>
      </section>
    </>
  );
}
