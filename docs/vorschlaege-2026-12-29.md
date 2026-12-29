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

Auf der Website wurde nichts davon geändert. Die vorsichtige Fassung stimmt auch ohne Beleg. Bitte je Zeile entscheiden:
**belegt** (bleibt, Beleg kurz nennen), **abschwächen** (vorsichtige Fassung übernehmen) oder **streichen**.
Bei „a) … b)“ gibt es zwei Stellen mit eigenem Wortlaut. Die Spalte „Empfehlung“ ist nur ein Vorschlag.

| Nr. | Heute | Vorsichtige Fassung | Empfehlung | Entscheidung |
|---|---|---|---|---|
| 1 | Ja, das ist einer unserer häufigsten Fälle. | Ja. | abschwächen | |
| 2 | Typische Ursachen, die wir immer wieder sehen | Typische Ursachen | abschwächen | |
| 3 | per Fernzugriff meist noch am selben Tag (sinngemäß an drei Stellen) | per Fernzugriff ohne Anfahrt, wenn ein gesicherter Zugang besteht | abschwächen | |
| 4 | Kostenlos, unverbindlich, in der Regel am selben Tag. | Kostenlos und unverbindlich. | streichen | |
| 5 | sind wir in Minuten auf Ihrer Anlage | sehen wir Ihre Steuerung online, ohne Anfahrt | abschwächen | |
| 6 | Und wenn es brennt, erreichen Sie uns auch um drei Uhr früh. | Und wenn es brennt, rufen Sie uns an. | abschwächen | |
| 7 | Für Fehlersuche und kleinere Änderungen in der Regel innerhalb weniger Tage, per Fernzugriff oft am selben Tag. | Das hängt von Umfang und Auslastung ab. Den möglichen Starttermin nennen wir Ihnen auf Ihre Anfrage. | abschwächen | |
| 8 | a) deshalb ist das fast immer der günstigere Weg b) das ist fast immer günstiger | a) das spart Kosten b) das kann Entwicklungskosten sparen | abschwächen | |
| 9 | Antwort in 24 Stunden; bei Stillstand und für Wartungskunden rund um die Uhr | Wir melden uns so bald wie möglich. Feste Reaktionszeiten vereinbaren wir im Wartungsvertrag. | belegt, wenn Sie es einhalten können | |
| 10 | typischerweise in ein bis zwei Wochen online | Das hängt von Umfang und Zulieferungen ab; den Zeitplan bekommen Sie vorab mit dem Festpreis. | abschwächen | |
| 11 | Viele Automatisierungen amortisieren sich innerhalb weniger Monate durch eingesparte Arbeitszeit. | Ob sich eine Automatisierung rechnet, hängt davon ab, wie viel Arbeitszeit sie einspart. | abschwächen | |
| 12 | Aus Anfrage wird Angebot – in Minuten statt Stunden | Aus Anfrage wird Angebot – mit weniger Handarbeit | abschwächen | |
| 13 | Mit KI dort, wo sie nachweisbar Zeit spart | Mit KI dort, wo sie sinnvoll ist | abschwächen | |
| 14 | Überwachung und Support – wir sehen Probleme, bevor Ihre Kunden sie bemerken | Überwachung und Support für Server und Website | abschwächen | |
| 15 | ergänzt um die technischen Ursachen, die wir in der Praxis am häufigsten finden | ergänzt um technische Ursachen, die ebenfalls infrage kommen | abschwächen | |
| 16 | a) Aber Websites, die die folgenden Punkte erfüllen, überstehen Updates erfahrungsgemäß deutlich besser, und oft gewinnen sie sogar. b) schneiden aber erfahrungsgemäß deutlich stabiler ab | a) Die folgenden Punkte sind trotzdem eine sinnvolle Grundlage. b) Inhalte aus echter Erfahrung, saubere Technik und erkennbare Verantwortliche sind trotzdem eine sinnvolle Grundlage. | abschwächen | |
| 17 | Meistens steckt ein Google-Update dahinter. | Dahinter kann ein Google-Update stecken. | abschwächen | |
| 18 | Die häufigsten Gründe sind meist schnell behoben. | Sechs mögliche Gründe. | abschwächen | |
| 19 | Was Kunden uns vor dem ersten Gespräch fragen | Fragen vor dem ersten Gespräch | abschwächen | |
| 20 | Die meisten Punkte lassen sich in wenigen Stunden beheben: … | Typische Schritte: … | abschwächen | |
| 21 | Zwei Beispiele aus der Praxis (dazu: „So sehen typische Ergebnisse aus. Beide Betriebe sind anonymisiert.“) | Zwei Beispiele für mögliche Mängel (dazu: „So kann eine Mängelliste aussehen.“) | belegt, wenn beide Prüfungen dokumentiert sind | |
| 22 | Aus eigener Erfahrung: Anfang Dezember 2026 meldeten vier Anbieter eine neue, völlig seriöse Domain aus einem unserer Projekte. Nach sachlichen Einsprüchen mit Firmenangaben hatten drei davon ihre Warnung nach rund zwölf Stunden zurückgenommen. | Es kommt vor, dass Anbieter auch seriöse, neue Domains melden. Ein sachlicher Einspruch mit Firmenangaben kann helfen; wie lange die Prüfung dauert, hängt vom Anbieter ab. | belegt, wenn die Antworten der Anbieter vorliegen | |

Zu Nr. 9: Das ist keine Behauptung über die Vergangenheit, sondern eine Zusage. Sie kann bleiben, wenn Sie sie auch nachts,
am Wochenende und im Urlaub einhalten. Sie steht auf fast allen Seiten, beim Abschwächen ändern sich rund 35 Zeilen je Sprache.

**Englische Fassung und Fundstellen** (deutsch in `src/data/`, englisch in `src/data/en/`)

| Nr. | Cautious version | Deutsch | Englisch |
|---|---|---|---|
| 1 | Yes. | `seiten/sps-programmierung.ts:204` | `seiten/sps-programmierung.ts:204` |
| 2 | Typical causes | `seiten/sps-fehlersuche.ts:75` | `seiten/sps-fehlersuche.ts:75` |
| 3 | remotely, with no travel, if a secure connection is in place | `seiten/sps-fehlersuche.ts:23`, `wegweiser.ts:31`, `seiten/sps-programmierung.ts:208` | `seiten/sps-fehlersuche.ts:23`, `wegweiser.ts:15`, `seiten/sps-programmierung.ts:208` |
| 4 | Free and with no obligation. | `seiten/sps-programmierung.ts:138` | `seiten/sps-programmierung.ts:138` |
| 5 | we can look at your controller online, with no travel | `seiten/sps-fehlersuche.ts:145` | `seiten/sps-fehlersuche.ts:145` |
| 6 | And when things go wrong, call us. | `seiten/sps-programmierung.ts:170` | `seiten/sps-programmierung.ts:170` |
| 7 | That depends on the scope and our workload. We tell you the possible start date when you get in touch. | `seiten/sps-programmierer.ts:172`, `seiten/branchen-maschinen-anlagenbau.ts:113` | `seiten/sps-programmierer.ts:172`, `seiten/branchen-maschinen-anlagenbau.ts:113` |
| 8 | a) which saves money b) that can save development costs | `seiten/sps-fehlersuche.ts:180`, `seiten/shopware.ts:117` | `seiten/sps-fehlersuche.ts:180`, `seiten/shopware.ts:117` |
| 9 | We get back to you as soon as possible. Fixed response times are agreed in the maintenance contract. | `faq.ts:25`, `hero.ts:47`, `contact.ts:54`, `sections.ts:40` u. a. (Eckdaten aller Leistungsseiten) | `home.ts:95`, `hero.ts:38`, `contact.ts:41`, `home.ts:145` u. a. (Eckdaten aller Leistungsseiten) |
| 10 | That depends on the scope and on what you supply; you get the schedule in advance together with the fixed price. | `seiten/webentwicklung.ts:212`, `seiten/branchen-handwerk-dienstleister.ts:109` | `seiten/webentwicklung.ts:212`, `seiten/branchen-handwerk-dienstleister.ts:109` |
| 11 | Whether an automation pays off depends on how much working time it saves. | `seiten/ki-automatisierung.ts:114` | `seiten/ki-automatisierung.ts:114` |
| 12 | Turn an inquiry into a quote – with less manual work | `seiten/ki-automatisierung.ts:82` | `seiten/ki-automatisierung.ts:82` |
| 13 | AI where it makes sense | `services.ts:83` | `services.ts:52` |
| 14 | Monitoring and support for server and website | `seiten/serverwartung.ts:118` | `seiten/serverwartung.ts:118` |
| 15 | plus technical causes that are also possible | `seiten/google-core-update.ts:155` | `seiten/google-core-update.ts:154` |
| 16 | a) The following points are still a sensible foundation. b) Content based on real experience, sound technology and clearly named people are still a sensible foundation. | `seiten/google-core-update.ts:180`, `seiten/google-core-update.ts:328` | `seiten/google-core-update.ts:179`, `seiten/google-core-update.ts:327` |
| 17 | A Google update may be behind it. | `seiten/google-core-update.ts:35` | `seiten/google-core-update.ts:34` |
| 18 | Six possible causes. | `seiten/webentwicklung.ts:159` | `seiten/webentwicklung.ts:159` |
| 19 | Questions before the first call | `sections.ts:34` | `home.ts:139` |
| 20 | Typical steps: … | `seiten/sicherheitscheck.ts:91` | `seiten/security-check.ts:85` |
| 21 | Two examples of possible issues (with: “This is what an issue list can look like.”) | `seiten/website-check.ts:88` | `seiten/website-check.ts:88` |
| 22 | Vendors sometimes flag new, legitimate domains, too. A factual appeal with company details can help; how long the review takes depends on the vendor. | `seiten/website-pruefen.ts:112` | `seiten/website-safety-check.ts:100` |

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
