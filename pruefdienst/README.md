# Prüfdienst für den Sicherheitscheck

Prüft Websites für die Seite `/sicherheitscheck` bzw. `/en/security-check` (Dezember 2026).

- `pruefungen.mjs`: die Prüfungen (TLS, ML-KEM, Zertifikat, HTTPS, Header, DNS). Keine Abhängigkeiten außer Node ≥ 24 mit OpenSSL ≥ 3.5.
- `server.mjs`: kleiner HTTP-Dienst auf 127.0.0.1:3570, nur `POST /pruefen` mit Schlüssel im Kopf `x-pruefdienst-schluessel`.
- `test.mjs`: `node test.mjs beispiel.at` druckt das Ergebnis als JSON (ohne Dienst, ohne Schlüssel).
- Aufrufer ist ausschließlich die Pages Function `functions/api/sicherheitscheck.js`.

## Betrieb auf wien01

| Was | Wo |
|---|---|
| Code | `/opt/pruefdienst/` (Eigentümer root, lesbar für Benutzer `pruefdienst`) |
| Schlüssel | `/etc/pruefdienst.env` (`PORT=3570`, `PRUEFDIENST_SCHLUESSEL=…`, chmod 600) |
| Dienst | `systemctl status pruefdienst` (Vorlage `pruefdienst.service`) |
| nginx | `/etc/nginx-rc/eigene/pruefdienst.conf` (Vorlage `nginx-pruefdienst.conf`), eingebunden aus `/etc/nginx-rc/main-extra.conf` |
| Zertifikat | certbot (webroot `/var/www/letsencrypt-pruefdienst`), Verlängerung per certbot.timer, Hook lädt nginx-rc neu |
| DNS | `pruefdienst.alpineatlantic.ltd` A + AAAA auf wien01, **nur DNS (graue Wolke)** |

Gegenstück bei Cloudflare Pages (Projekt `alpine-atlantic`): Variable `PRUEFDIENST_URL=https://pruefdienst.alpineatlantic.ltd/pruefen`,
Secret `PRUEFDIENST_SCHLUESSEL` (gleicher Wert wie auf dem Server).

## Aktualisieren

```
scp pruefungen.mjs server.mjs root@152.53.32.222:/opt/pruefdienst/
ssh root@152.53.32.222 systemctl restart pruefdienst
```

## Datenschutz

Keine Protokolle mit Domain oder IP; Ergebnisse höchstens zehn Minuten im Arbeitsspeicher; Begrenzung: 8 Prüfungen je IP
und 6 frische Prüfungen je Domain in zehn Minuten, höchstens 4 gleichzeitig. DNS-Abfragen für DNSSEC/CAA/AAAA gehen an Quad9.
