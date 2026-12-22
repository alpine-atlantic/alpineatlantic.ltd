# Ausgehende Links in Inhalten

## FAQ-Antworten mit Link

`FaqItem` (src/data/faq.ts) hat ein optionales Feld `link`:

```ts
link: { vor: 'Satzanfang ', text: 'Ankertext', href: 'https://…', nach: '. Rest.', rel: 'sponsored noopener' }
```

- `FaqList.astro` hängt den Satz sichtbar an die Antwort an (Link öffnet in neuem Tab).
- Im FAQPage-Markup (JSON-LD) steht nur `a`, der Link-Satz nicht.

## rel-Regel

- Bezahlte oder vereinbarte Platzierungen immer `rel="sponsored"` (Google-Richtlinie, siehe auch Seite google-core-update).
- Rein redaktionelle Empfehlungen: `rel="noopener"`.

## Bestand

| Seite | Abschnitt | Ankertext | Ziel | rel | seit |
|---|---|---|---|---|---|
| /ki-automatisierung | Häufige Fragen → „Was bedeutet der EU AI Act für unsere Automatisierung?“ | KI-Audit | https://www.aiactaudit.de/anwendungsfaelle (bis 22.12.2026: Startseite) | sponsored noopener | 21.12.2026 |
