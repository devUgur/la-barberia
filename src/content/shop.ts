/**
 * The single source for facts about the shop. Every page, the booking and the structured data read it.
 * Source: the 2022 site (legacy/themplate02/src/objects). Phone, e-mail, street address and people's names are left
 * out on purpose: this is a public demo, not the shop's official site.
 */
export const shop = {
  name: "La Barberia",
  kind: "Barbershop in Dortmund",
  city: "Dortmund",
  demo: {
    notice: "Demo, kein offizieller Auftritt",
    author: "Ugur Özdamar",
    authorUrl: "https://uguroezdamar.com",
    imprintUrl: "https://uguroezdamar.com/de/imprint",
    privacyUrl: "https://uguroezdamar.com/de/privacy",
  },
} as const;

export interface Service {
  id: string;
  name: string;
  /** After the 2022 price list; the wording is the demo's and not confirmed by the shop. */
  description: string;
  /** Euro, as listed on the 2022 site. */
  price: number;
}

export const services: readonly Service[] = [
  { id: "haarschnitt", name: "Haarschnitt", description: "mit Styling", price: 35 },
  { id: "bart", name: "Bartschnitt", description: "mit Rasur", price: 30 },
  { id: "globalrasur", name: "Globalrasur", description: "alles ab", price: 30 },
];

export interface DayHours {
  day: string;
  short: string;
  /** Full hours, Berlin time; null when closed. */
  open: number | null;
  close: number | null;
}

/** Monday first. */
export const week: readonly DayHours[] = [
  { day: "Montag", short: "Mo", open: null, close: null },
  { day: "Dienstag", short: "Di", open: 10, close: 19 },
  { day: "Mittwoch", short: "Mi", open: 10, close: 19 },
  { day: "Donnerstag", short: "Do", open: 10, close: 20 },
  { day: "Freitag", short: "Fr", open: 10, close: 20 },
  { day: "Samstag", short: "Sa", open: 10, close: 15 },
  { day: "Sonntag", short: "So", open: null, close: null },
];
