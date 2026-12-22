# Zahlengrafik „Google im Widerspruch“ (KI-Übersichten und Klicks)

Seit 22.12.2026 auf /google-core-update und /en/google-core-update, Abschnitt „KI-Übersichten“.

## Aufbau

- Baustein `{ type: 'klickgrafik', daten: {...} }` in den Seitendaten, Komponente `src/components/KlickGrafik.astro`, Typ `KlickGrafikDaten` in `src/data/types.ts`.
- Reines HTML + kleines SVG pro Balken, kein Bild: Zahlen bleiben exakt, Screenreader lesen alles, Hell/Dunkel über CSS-Variablen.
- **CSP-Falle:** `style-src 'self'` verbietet `style="…"`-Attribute. Balkenbreite deshalb als SVG-Attribut (`<rect width>`), nicht als Inline-Style.
- Zweispaltig ab 620 px Breite der Grafik selbst (`@container`), nicht der Fensterbreite: Die Inhaltsspalte neben dem Inhaltsverzeichnis ist schmal.
- Bewusst kein Gemini-Bild: Bildgeneratoren verschreiben sich bei Zahlen und Umlauten; das Design der Vorlage (DomainCatcher) wurde nicht übernommen.

## Fakten und Quellen (geprüft 22.12.2026)

- Google Search Blog, Liz Reid, 06.08.2025: „total organic click volume from Google Search to websites has been relatively stable year-over-year“.
- Pew Research Center, 22.07.2025: Klick auf klassisches Ergebnis in 8 % der Besuche mit KI-Zusammenfassung, 15 % ohne; Link in der KI-Zusammenfassung 1 %. Daten März 2025, 900 US-Erwachsene, 68.879 Suchen.
- TechCrunch (Sarah Perez), 21.12.2026: Google-Cloud-Blogbeitrag (Slug „make-your-website-ai-crawler-ready-with-cloud-cdn“) sagte „far fewer people“ klicken zur Quelle; zurückgezogen, Google: „editorial lapse“. Genaues Veröffentlichungs- und Löschdatum nennt TechCrunch nicht – daher nur „Dezember 2026“.
