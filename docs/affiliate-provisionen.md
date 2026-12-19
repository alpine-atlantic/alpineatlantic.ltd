# Affiliate-Provisionen prüfen (/affiliate-provisionen, /en/affiliate-commissions)

Stand 19.12.2026.

- Angebot als **Auftragsentwicklung**, kein eigenes Plugin/Produkt. Ein Produkt erst bauen, wenn 2–3 echte Anfragen da sind.
- Anregung war affilometer.com (Shopware-Plugin, nur ADCELL, 29 €/Monat). Fremdes Produkt: keine Texte, Gestaltung oder Rechenlogik übernehmen, nicht verlinken, nicht nennen.
- Abgrenzung: mehrere Shopsysteme (Shopware, WooCommerce, eigene) und Netzwerke (ADCELL, AWIN, Tradedoubler als Beispiele), eigene Regeln, Warenwirtschaft.
- Keine Zusagen zu Netzwerk-Schnittstellen: ob Stornos per API oder per Datei-Upload gehen, wird je Auftrag in der Bestandsaufnahme geklärt.
- Suchnachfrage (DataForSEO, 19.12.2026, DE): „affiliate provisionen“ 110/Monat, „adcell“ 1.600; „provisionsabgleich“, „adcell storno“, „affiliate storno“, „adcell shopware“ ohne messbares Volumen.
- Rechner `src/components/ProvisionsRechner.astro`: Provision auf Retouren = Bestellungen × Anteil × Provision; Handprüfung = Bestellungen × Minuten / 60 × Stundensatz; Jahr = × 12. Nur im Browser, Ausgabe per textContent.
- Im Menü eingerückt unter „Website, Shop, CRM & App“ nach Shopware; Verweis aus der Shopware-Seite (Schnittstellen). Keine eigene Startseiten-Karte, die 9 Hauptleistungen bleiben.
- Falle: `type="number"` macht im deutschen Chrome aus „7,5“ den Wert 75. Felder deshalb `type="text"` + `inputmode="decimal"`, eigenes Parsen (Komma/Punkt), Begrenzung über `data-min`/`data-max`, Pfeiltasten über `data-schritt`.
- Rundung: Monatswert auf ganze Euro, Jahr = gerundeter Monat × 12. de-AT trennt Tausender bei Beträgen mit Punkt, bei reinen Zahlen mit Leerzeichen – Stunden übernehmen das Zeichen der Beträge.
