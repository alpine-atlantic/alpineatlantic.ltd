# Prüfdienst für den Sicherheitscheck

Prüft Websites für die Seite `/sicherheitscheck` bzw. `/en/security-check` (Dezember 2026).

- `pruefungen.mjs`: die Prüfungen (TLS, ML-KEM, Zertifikat, HTTPS, Header, DNS). Keine Abhängigkeiten außer Node ≥ 24 mit OpenSSL ≥ 3.5.
- `server.mjs`: kleiner HTTP-Dienst auf 127.0.0.1:3570, nur `POST /pruefen` mit Schlüssel im Kopf `x-pruefdienst-schluessel`.
- `test.mjs`: `node test.mjs beispiel.at` druckt das Ergebnis als JSON (ohne Dienst, ohne Schlüssel).
- `test-ruf.mjs`: `node test-ruf.mjs beispiel.at` druckt nur die Ruf-Abfrage (Google Web Risk, Quad9-Sperrliste, Domainalter per RDAP).
- Ruf-Abfrage allein (Seite `/website-pruefen`): `POST /pruefen` mit `{"domain": "…", "art": "ruf"}` – keine Verbindung zur Website, eigenes Limit (20 je IP in zehn Minuten).
- Aufrufer ist ausschließlich die Pages Function `functions/api/sicherheitscheck.js`.

## Betrieb auf wien01

| Was | Wo |
|---|---|
| Code | `/opt/pruefdienst/` (Eigentümer root, lesbar für Benutzer `pruefdienst`) |
| Schlüssel | `/etc/pruefdienst.env` (`PORT=3570`, `PRUEFDIENST_SCHLUESSEL=…`, optional `WEBRISK_SCHLUESSEL=…`, chmod 600) |
| Dienst | `systemctl status pruefdienst` (Vorlage `pruefdienst.service`) |
| nginx | `/etc/nginx-rc/eigene/pruefdienst.conf` (Vorlage `nginx-pruefdienst.conf`), eingebunden aus `/etc/nginx-rc/main-extra.conf` |
| Zertifikat | certbot (webroot `/var/www/letsencrypt-pruefdienst`), Verlängerung per certbot.timer, Hook lädt nginx-rc neu |
| DNS | `pruefdienst.alpineatlantic.ltd` A + AAAA auf wien01, **nur DNS (graue Wolke)** |

Gegenstück bei Cloudflare Pages (Projekt `alpine-atlantic`): Variable `PRUEFDIENST_URL=https://pruefdienst.alpineatlantic.ltd/pruefen`,
Secret `PRUEFDIENST_SCHLUESSEL` (gleicher Wert wie auf dem Server).

## Aktualisieren

```
scp pruefungen.mjs server.mjs test-ruf.mjs root@152.53.32.222:/opt/pruefdienst/
ssh root@152.53.32.222 systemctl restart pruefdienst
```

## Google Web Risk

Ohne `WEBRISK_SCHLUESSEL` entfällt der Punkt „Google Web Risk“ einfach. Schlüssel: Google-Cloud-Projekt mit aktivierter
Web Risk API, API-Schlüssel auf diese API beschränkt (bis 100.000 Abfragen im Monat kostenlos). Nutzungsregeln von Google:
Warnungen nur vorsichtig formuliert, mit „Advisory provided by Google“ samt Link und Hinweis auf mögliche Fehler – steht
in `src/data/sicherheitscheck.ts` (rufBereich) und darf nicht entfernt werden. Ein Treffer darf nur bis zu seinem
`expireTime` angezeigt werden; der Zwischenspeicher im Dienst beachtet das (`gueltigBis`).

## Datenschutz

Keine Protokolle mit Domain oder IP; Ergebnisse höchstens zehn Minuten im Arbeitsspeicher; Begrenzung: 8 Prüfungen je IP
und 6 frische Prüfungen je Domain in zehn Minuten, höchstens 4 gleichzeitig. DNS-Abfragen für DNSSEC/CAA/AAAA und die
Sperrlisten-Abfrage gehen an Quad9 (9.9.9.9 gefiltert, 9.9.9.10 ungefiltert), die Startseiten-Adresse an Google Web Risk,
die Domain an den RDAP-Dienst der Registry (Liste von data.iana.org).
