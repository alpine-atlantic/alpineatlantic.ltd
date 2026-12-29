# TLS-Mindestversion und Forward Secrecy (Sicherheitscheck 24/25)

Stand 29.12.2026.

## Was fehlt

Im eigenen Sicherheitscheck fehlt nur der Punkt `fs` (Schwere „hinweis“): Der Cloudflare-Rand nimmt unter TLS 1.2 auch Verfahren ohne Forward Secrecy an (z. B. `AES128-GCM-SHA256`). Normale Browser wählen sie nicht.

## Was versucht wurde

Am 29.12.2026 in Cloudflare unter SSL/TLS → Edge-Zertifikate die **TLS-Mindestversion von „TLS 1.0 (Standard)“ auf „TLS 1.3“** gestellt. Gemessen danach:

| Host | TLS 1.2 | TLS 1.3 |
|---|---|---|
| `mail.` (Proxy zum Mail-Anbieter) | abgelehnt (vorher ab 1.0 offen) | ok |
| Hauptdomain, `www.` (Cloudflare Pages) | **weiter offen** | ok |
| `twin.`, `labor.`, `pruefdienst.` (direkt auf wien01, ohne Cloudflare-Proxy) | nicht betroffen | ok |

Der Sicherheitscheck bleibt bei 24/25.

## Warum

Cloudflare Pages übernimmt die Einstellungen der Zone nicht, auch nicht für eigene Domains:

- [Minimum TLS Version](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/minimum-tls/): für Pages-Hostnamen nicht einstellbar.
- [Cipher Suites](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/cipher-suites/): für Pages-Hostnamen nicht einstellbar. Der **Advanced Certificate Manager hilft hier also nicht**. Cloudflare nennt als Weg den Umzug von Pages zu Workers mit Workers Custom Domain.

## Wege zu 25/25

Nur der Umzug Pages → Workers (Functions, Secrets, `_headers`, Deploy und Domains müssten mit). Danach gilt die Mindestversion 1.3 der Zone.

TLS-1.2-Anteil vor der Umstellung (30 Tage): 1,9 % der Anfragen, 0,9 % der Besuche, überwiegend WordPress-Scanner.

Zurückstellen, falls jemand mit altem Gerät nicht mehr ins Webmail kommt: TLS-Mindestversion auf 1.2.
