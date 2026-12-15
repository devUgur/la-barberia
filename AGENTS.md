# Arbeitsregeln für la-barberia

- Dies ist eine Portfolio-Demo, kein Auftritt des Ladens: keine Kontaktdaten, keine Namen, keine Fotos von Personen, kein Versand, kein Tracking, `noindex` bleibt.
- `legacy/` enthält die Entwürfe von 2022 und wird nicht verändert.
- Fakten stehen nur in `src/content/shop.ts`; nichts erfinden (Bewertungen, Team, freie Termine).
- Alles, was von Uhrzeit oder Öffnungszeiten abhängt, gehört nach `src/lib/schedule.ts` und bekommt einen Test.
- Nur die Tokens aus `app/globals.css`; bewegt wird nur der Barber-Pole.
- Gearbeitet wird auf `dev`; vor jedem Push `pnpm check` und `pnpm build`.
- Von Hand ausliefern nur mit Profil: `pnpm exec wrangler deploy --env dev --profile uguroezdamar`. Ohne Profil landet die Seite im Standardkonto des Rechners.
- Keine Zugangsdaten im Repository.
- Einbetten dürfen die Demo nur das Portfolio und seine Vorschauen (`frame-ancestors` in `public/_headers`).
