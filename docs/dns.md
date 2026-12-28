# DNS der Zone alpineatlantic.ltd (Cloudflare)

Stand 28.12.2026. Änderungen im Dashboard: `dash.cloudflare.com/226de9607a6faa9d4006ddfcc5b484f5/alpineatlantic.ltd/dns/records`.

## Aufräumen am 28.12.2026

Anlass: Search-Console-Mail „Neuer Grund: Nicht gefunden (404)“ für `https://planraum.alpineatlantic.ltd/`.

1. **A `planraum` → 103.6.169.177 gelöscht.** Alte Kamatera-IP (PlanRaum seit 26.09.2026 stillgelegt, Server seit 30.09.2026 gekündigt); die IP antwortete inzwischen mit einer fremden 404-Seite.
2. **A `mail` → 66.223.49.89, mit Proxy, neu angelegt.** Das ist der Webmail-Server des Mail-Anbieters (Epik / Business Identity, Roundcube unter https://mail.alpineatlantic.ltd). Er lief bisher nur über den Sammel-Eintrag.
3. **A `*` → 66.223.49.89 (Sammel-Eintrag) gelöscht.** Er leitete jede beliebige Subdomain an den Mail-Anbieter weiter; außer `mail.` antwortete dort nichts (520). Fantasie-Subdomains lösen jetzt gar nicht mehr auf.

Geprüft danach: Startseite, www, twin, labor (401 = Passwortschutz), pruefdienst (404 auf / ist normal), Webmail – alles wie vorher.

## Wichtig

- **Mail-Empfang hängt nicht an diesen Einträgen:** MX zeigt auf `mailserver.businessidentity.llc`, SPF `include:spf.postal.businessidentity.llc`. `send.` (MX Amazon SES) und `resend._domainkey` gehören zum Versand über Resend.
- Neue Subdomains brauchen jetzt immer einen eigenen Eintrag – es gibt keinen Sammel-Eintrag mehr, der sie auffängt.
- 66.223.49.89 gehört dem eigenen Mail-Anbieter (Epik LLC), nicht einem Fremden.
- HSTS ohne `includeSubDomains`, weil das Webmail unter `mail.` beim Anbieter liegt.
