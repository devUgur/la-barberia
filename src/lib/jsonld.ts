import { services, shop, week } from "@/src/content/shop";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** The shop as structured data from the same content. No rating, address or phone: only what the demo shows. */
export function shopJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: shop.name,
    description: shop.kind,
    address: { "@type": "PostalAddress", addressLocality: shop.city, addressCountry: "DE" },
    openingHoursSpecification: week.flatMap((entry, index) =>
      entry.open === null
        ? []
        : [{ "@type": "OpeningHoursSpecification", dayOfWeek: DAYS[index], opens: `${entry.open}:00`, closes: `${entry.close}:00` }],
    ),
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      price: service.price,
      priceCurrency: "EUR",
      itemOffered: { "@type": "Service", name: `${service.name} ${service.description}` },
    })),
  };
}
