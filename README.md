# La Barberia: Demo-Neuaufbau

Portfolio-Demo von [Ugur Özdamar](https://uguroezdamar.com). **Kein offizieller Auftritt des Ladens.**
Die Seite ist für Suchmaschinen gesperrt, versendet nichts und nennt weder Telefon, E-Mail noch Adresse.

2022 habe ich für den Barbershop La Barberia in Dortmund drei Entwürfe einer Website mit Vue gebaut. Sie liegen
unter [`legacy/`](legacy/). 2026 habe ich die Seite auf dem Branch `dev` neu aufgebaut: gleiche Leistungen, Preise
und Öffnungszeiten, neues Konzept, neue Technik.

## Konzept

| Frage | Antwort |
| --- | --- |
| Wer sucht? | Männer in Dortmund, meist am Handy |
| Mit welchem Anliegen? | Was kostet es, ist heute offen, wann kann ich kommen |
| Was soll in zehn Sekunden passieren? | Leistung wählen und einen Termin aussuchen |
| Was ist besonders? | Nur drei Leistungen: Die ganze Preisliste passt auf den ersten Bildschirm |
| Ton | Knapp, direkt, per Du |

Daraus folgt die Gestaltung: Der erste Bildschirm ist das Ladenschild. Die Preistafel ist zugleich der erste Schritt
der Terminanfrage, daneben steht der Barber-Pole. Das Dunkelgrün kommt aus dem Entwurf von 2022, die
Schablonenschrift antwortet auf den Schriftzug des alten Logos. Rot steht nur für Aktionen, Blau nur für das
Gewählte und den heutigen Tag. Die Tokens stehen mit Begründung in [`app/globals.css`](app/globals.css).

## Was sich gegenüber 2022 geändert hat

Verglichen mit `legacy/themplate02`, dem vollständigsten der drei Entwürfe.

| Bereich | 2022 | 2026 |
| --- | --- | --- |
| Framework | Vue 3 mit Vue CLI, Vuex, jQuery, GSAP | Next.js 16 (App Router), React 19, statischer Export |
| Aufbau | Intro und mehrere Seiten | Eine Seite: Preise, Termin, Öffnungszeiten |
| Hauptaktion | Kontaktformular über einen fremden Dienst | Terminanfrage mit Leistung, Tag und Uhrzeit |
| Öffnungszeiten | Texte in einer Liste | Daten, aus denen Status, Uhrzeiten und Wochenübersicht entstehen |
| Bewegung | GSAP auf mehreren Seiten | Nur der Barber-Pole, einmal beim Laden, aus bei reduzierter Bewegung |
| Bilder | Fotos von Personen und aus Instagram | Keine Fotos; der Barber-Pole ist CSS |
| Barrierefreiheit | Kein Bild mit Alt-Text, `lang` leer | `lang="de"`, Sprunglink, sichtbarer Fokus, Bedienung per Tastatur |
| Dienste Dritter | Google Fonts, Kartendienst, Formulardienst, Instagram | Keine |
| Zugangsdaten | Instagram-Zugang im Repository | Keine; der alte Wert ist hier entfernt und muss widerrufen werden |
| Tests | Keine | Zeitlogik und Inhalte (`pnpm test`), Typprüfung |

## Aufbau

```
app/                     Startseite, Impressum, Datenschutz, 404, robots
src/content/shop.ts      Leistungen, Preise, Öffnungszeiten: die einzige Quelle
src/lib/schedule.ts      Geöffnet oder nicht, buchbare Tage und Uhrzeiten, immer in Berliner Zeit
src/components/          Booking (Preistafel und Anfrage), BarberPole, OpeningHours, Frame
tests/schedule.test.ts   Sommer- und Winterzeit, Ruhetage, letzte Uhrzeit, nichts in der Vergangenheit
legacy/                  Die drei Entwürfe von 2022
```

## Was bewusst fehlt

- Telefon, E-Mail, Adresse und Namen: Die Demo zeigt keine Kontaktdaten des Ladens.
- Versand und Kalender: Die Uhrzeiten folgen aus den Öffnungszeiten. Ob ein Termin frei ist, weiß die Demo nicht.
- Feiertage.
- Fotos. Auch in `legacy/` fehlen die JPEG-Dateien mit Personen; die Entwürfe zeigen dort leere Bilder.
- Preise und Zeiten sind von 2022 und vom Laden nicht bestätigt.

## Befehle

```bash
pnpm install
pnpm dev        # http://localhost:3210
pnpm check      # Typprüfung und Tests
pnpm build      # statischer Export nach ./out
```

Ein Push auf `dev` liefert über [`deploy.yml`](.github/workflows/deploy.yml) auf den Dev-Worker aus.
