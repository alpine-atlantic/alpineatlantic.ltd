# Mängelliste 19.12.2026 – Regeln und Fallen

## Einheitliche Formulierungen
- Erreichbarkeit (nie mehr „24/7“ pauschal):
  - Kurz: „Notfall-Hotline bei Stillstand“ / EN „Emergency hotline for downtime“
  - Lang: „Bei Anlagenstillstand und für Wartungskunden rund um die Uhr. Anfragen beantworten wir in 24 Stunden.“
  - Faktenboxen: „Antwort in 24 Stunden; bei Stillstand und für Wartungskunden rund um die Uhr“
- Arbeitsweise: remote, kein Büro und keine Mitarbeiter in AT/DE/CH. Vor-Ort-Einsätze nur „nach Vereinbarung“ / EN „on site by arrangement“ – nie „sonst kommen wir vor Ort“ oder „kommen wir zu Ihnen“. „Per Fernzugriff entfallen Anfahrt und Reisezeit“ bleibt. Kein Wohnsitzland des Geschäftsführers nennen.
- Kosten: drei Abrechnungsmodelle (Festpreis · nach Aufwand mit vorab genanntem Stundensatz · monatlicher Festpreis für Betrieb/Wartung).
- Umsatzsteuer: nur die neutrale Formel aus `faq.ts` verwenden, bis der Steuerberater freigibt (TODO STEUER).

## Leistungen überall gleich
- Quelle ist `services.ts` (Startseite, Footer, Schema). Das Menü (`site.ts` → `serviceMenu`) muss dieselben 9 Leistungen in derselben Reihenfolge führen; Unterseiten nur als eingerückte Unterpunkte (`unter: true`).
- Leistung ohne eigene Seite: `footerHref` statt `page` setzen (IT-Support → `/#kontakt`).

## Fallen
- HTML-Kommentare in `.md`-Seiten landen im öffentlichen HTML. TODOs dort nur als YAML-Kommentar im Front-Matter.
- Klickflächen-Regel (max-width 1023px in `untitledui.css`): `display: inline-flex` macht Textknoten zu schrumpfbaren Flex-Elementen → „WhatsApp“ brach mitten im Wort. Deshalb `flex-wrap: wrap; column-gap: .3em`.
- Projektliste EN wirft beim Build, wenn die Reihenfolge von der deutschen abweicht.
- Mobilprüfung: Skript `C:\tmp\aa-skripte\mobil_pruefen.js` im Browser ausführen (375 und 768 px). Das Honeypot-Feld „website“ (21 px hoch) ist absichtlich unsichtbar – nicht anfassen.
