# Vorschläge und Prüfliste vom 29.12.2026

Drei Punkte aus dem Umbau vom 29.12.2026, die erst nach Entscheidung umgesetzt werden.

## 1. Startseite: Überschneidungen und Kürzungsvorschlag

**Umgesetzt am 29.12.2026:** Punkt 1 und 2 des Vorschlags. Die Karten „Warum keine Anfragen kommen“ stehen auf
`/webentwicklung#stolpersteine` (Baustein `stolpersteine`, Texte weiter in `vertrauen.ts`), die Hinweiskästen sind weg.
Startseite: 11 Abschnitte, 15.504 / 23.934 px. Weitere Abschnitte vorerst nicht kürzen.
Die Tabelle zeigt den Stand davor.

Höhen gemessen bei 1440 / 390 px Breite, nach dem Umbau (Startseite gesamt 16.806 / 26.445 px, vorher 18.679 / 29.905 px).

| Abschnitt | Höhe | Aufgabe |
|---|---|---|
| Leistungen (01) | 2.697 / 4.731 px | SPS-Schwerpunkt, 8 Zeilen, 2 Hinweiskästen |
| Was liegt bei Ihnen gerade an? (02) | 952 / 1.643 px | 8 Lagen mit Empfehlung, Abrechnung, Link |
| Warum keine Anfragen kommen (03) | 877 / 1.679 px | 6 Karten, davon 4 mit Link |

**Was doppelt ist**

- Technik-Check und Mängelliste stehen in allen drei Abschnitten: als Hinweiskästen und Zeile 08 unter „Leistungen“,
  als achte Lage im Wegweiser und auf zwei Karten der Stolpersteine.
- „Unsere Website bringt keine Anfragen“ (Wegweiser) und „Warum keine Anfragen kommen“ behandeln dieselbe Frage.
- „Um Server und Website kümmert sich niemand“ (Wegweiser) und „Veraltete Software auf dem Server“ (Stolpersteine)
  führen zum selben Thema wie die Leistungszeile Serverwartung.
- „Die Zugänge hat jemand anderes“ verweist auf „Ihre Zugänge bleiben Ihre“ im Abschnitt Preise.
- Nur in den Stolpersteinen stehen: Formular kommt nicht an, niemand misst die Herkunft der Anfragen.

**Vorschlag**

1. Abschnitt „Warum keine Anfragen kommen“ von der Startseite nehmen und auf `/webentwicklung` vor den SEO-Block setzen.
   Dort passt er zum Thema, kein Text geht verloren. Ersparnis 877 / 1.679 px, danach zählt die Startseite 11 Abschnitte.
2. Die zwei Hinweiskästen unter „Leistungen“ entfernen; der Wegweiser führt bereits zu beiden Checks.
   Ersparnis rund 320 / 750 px.
3. „Leistungen“ und Wegweiser behalten: Das eine zeigt das Angebot, das andere führt nach Lage und nennt die Abrechnung.

Zusammen wäre die Startseite rund 15.600 px (Desktop) und 24.000 px (Handy) hoch.

## 2. Aussagen, die belegbar sein sollten

Nichts davon wurde geändert. Zeilen beziehen sich auf die deutschen Dateien in `src/data/`; die englischen Fassungen
unter `src/data/en/` sagen dasselbe und müssten mitgezogen werden.

| Aussage | Stelle |
|---|---|
| „Ja, das ist einer unserer häufigsten Fälle.“ | `seiten/sps-programmierung.ts:204` |
| „Typische Ursachen, die wir immer wieder sehen“ | `seiten/sps-fehlersuche.ts:75` |
| „per Fernzugriff meist noch am selben Tag“ (an den beiden weiteren Stellen sinngemäß) | `seiten/sps-fehlersuche.ts:23`, `wegweiser.ts:31`, `seiten/sps-programmierung.ts:208` |
| „in der Regel am selben Tag“ (Rückmeldung) | `seiten/sps-programmierung.ts:138` |
| „sind wir in Minuten auf Ihrer Anlage“ | `seiten/sps-fehlersuche.ts:145` |
| „erreichen Sie uns auch um drei Uhr früh“ | `seiten/sps-programmierung.ts:170` |
| „in der Regel innerhalb weniger Tage, per Fernzugriff oft am selben Tag“ | `seiten/sps-programmierer.ts:172`, `seiten/branchen-maschinen-anlagenbau.ts:113` |
| „fast immer der günstigere Weg“ / „fast immer günstiger“ | `seiten/sps-fehlersuche.ts:180`, `seiten/shopware.ts:117` |
| „Antwort in 24 Stunden“, „rund um die Uhr“ | Eckdaten aller Leistungsseiten, `faq.ts:25`, `hero.ts:47`, `contact.ts:54`, `sections.ts:40` |
| „typischerweise in ein bis zwei Wochen online“ | `seiten/webentwicklung.ts:212`, `seiten/branchen-handwerk-dienstleister.ts:109` |
| „Viele Automatisierungen amortisieren sich innerhalb weniger Monate“ | `seiten/ki-automatisierung.ts:114` |
| „in Minuten statt Stunden“ | `seiten/ki-automatisierung.ts:82` |
| „dort, wo sie nachweisbar Zeit spart“ | `services.ts:83` |
| „wir sehen Probleme, bevor Ihre Kunden sie bemerken“ | `seiten/serverwartung.ts:118` |
| „die technischen Ursachen, die wir in der Praxis am häufigsten finden“ | `seiten/google-core-update.ts:155` |
| „überstehen Updates erfahrungsgemäß deutlich besser“, „deutlich stabiler“ | `seiten/google-core-update.ts:180`, `:328` |
| „Meistens steckt ein Google-Update dahinter“ | `seiten/google-core-update.ts:35` |
| „Die häufigsten Gründe sind meist schnell behoben“ | `seiten/webentwicklung.ts:159` |
| „Was Kunden uns vor dem ersten Gespräch fragen“ | `sections.ts:34` |
| „Die meisten Punkte lassen sich in wenigen Stunden beheben“ | `seiten/sicherheitscheck.ts:91` |
| „Zwei Beispiele aus der Praxis“ (zwei anonymisierte Betriebe) | `seiten/website-check.ts:87` |
| „Aus eigener Erfahrung: Anfang Dezember 2026 meldeten vier Anbieter …“ | `seiten/website-pruefen.ts:112` |

Am ehesten angreifbar sind die konkreten Zusagen (Minuten, selber Tag, 24 Stunden, drei Uhr früh, ein bis zwei Wochen)
und die Amortisation bei der KI-Automatisierung.

## 3. Gliederung für eine eigene Seite SEO/GEO

Adresse: `/seo-geo`, englisch `/en/seo-geo`. Heute verlinkt die Leistung auf `/webentwicklung#seo`; dort bliebe ein kurzer
Absatz mit Link. Suchbegriffe und Volumen sind noch nicht geprüft und sollten vor dem Schreiben feststehen.

1. **Kopf:** „SEO und GEO: gefunden werden bei Google und in KI-Antworten“, Knopf Erstgespräch
2. **Woran es liegt, wenn keine Anfragen kommen:** Karten von `/webentwicklung#stolpersteine` hierher verschieben
3. **SEO – was wir tun:** Recherche mit echten Suchdaten, Technik, Inhalte
4. **GEO – was das ist und was nicht:** klare Antworten, belegbare Fakten, strukturierte Daten; keine Zusage, zitiert zu werden
5. **Backlinks:** Verzeichnisse, Partner, Fachbeiträge, Pressearbeit; kein gekaufter Link-Spam
6. **Ablauf:** Bestandsaufnahme, Maßnahmenliste, Umsetzung, monatlicher Bericht
7. **Was wir messen:** Search Console, Rankings, Anfragen; Messung nur nach Einwilligung
8. **Was wir nicht versprechen:** keine Platzgarantie, keine festen Fristen
9. **Abrechnung:** nach Festlegung der Modelle und Preise
10. **Häufige Fragen:** Dauer bis zur Wirkung, Unterschied SEO/GEO, Zugänge, Vertragslaufzeit
11. **Weiterführend:** Google-Core-Update-Seite, Technik-Check, Webentwicklung

Schema: `Service`, `FAQPage`, `BreadcrumbList` wie auf den anderen Leistungsseiten.
