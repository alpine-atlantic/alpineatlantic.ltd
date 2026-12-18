/**
 * Texte des Sicherheitschecks (Werkzeug auf /sicherheitscheck): Formular, Ergebnisanzeige und je Prüfung
 * Titel, Ergebnistext, „Warum wichtig“ und „So beheben“. Die Prüfungen selbst laufen im Prüfdienst
 * (pruefdienst/pruefungen.mjs); er liefert je Prüfung id, status und Werte.
 *
 * Ergebnistexte: Platzhalter {name} werden mit den Werten des Prüfdienstes gefüllt. Ist ein Text ein Objekt,
 * gewinnt der erste Schlüssel (außer „standard“), dessen Wert im Ergebnis gesetzt ist; sonst „standard“.
 */

export type Variante = string | ({ standard: string } & Record<string, string>);
export interface PruefText {
  titel: string;
  ok?: Variante;
  fehlt?: Variante;
  info?: Variante;
  na?: Variante;
  warum: string;
  tipp: string;
}

export const sicherheitscheck = {
  form: {
    label: 'Welche Website möchten Sie prüfen?',
    placeholder: 'beispiel.at',
    button: 'Jetzt prüfen',
    laeuft: 'Wird geprüft …',
    laeuftText: 'Wir bauen die Verbindungen auf, die auch ein Browser aufbaut. Das dauert meist nur wenige Sekunden.',
    hinweis: 'Geprüft wird nur, was jeder Browser beim Aufruf der Startseite sieht: keine Portscans, keine Angriffe. Die Domain wird nicht protokolliert, das Ergebnis liegt höchstens zehn Minuten im Zwischenspeicher und wird nicht veröffentlicht.',
    datenschutz: { label: 'Mehr dazu in der Datenschutzerklärung', href: '/datenschutz#sicherheitscheck' },
  },
  ergebnis: {
    titel: 'Ergebnis für',
    erfuellt: '{erfuellt} von {gesamt} Prüfungen erfüllt',
    geprueft: 'Geprüft am {zeit}',
    zwischengespeichert: 'aus dem Zwischenspeicher',
    erneut: 'Erneut prüfen',
    startseite: 'Ausgewertete Startseite: {startseite} (HTTP-Status {status})',
    pqcJa: 'Quantensicher',
    pqcNein: 'Nicht quantensicher',
    warum: 'Warum das wichtig ist',
    tipp: 'So beheben Sie es',
    status: { ok: 'Erfüllt', fehlt: 'Nicht erfüllt', info: 'Information', na: 'Entfällt' },
    schwere: { kritisch: 'Kritisch', mangel: 'Mangel', hinweis: 'Empfehlung' },
    urteile: {
      gut: { titel: 'Gut abgesichert', text: 'Die wichtigen Punkte sind erfüllt. Die offenen Empfehlungen runden den Schutz ab.' },
      solide: { titel: 'Solide, mit Lücken', text: 'Die Grundlagen stimmen, einige Schutzmaßnahmen fehlen aber noch.' },
      schwach: { titel: 'Deutlicher Verbesserungsbedarf', text: 'Mehrere wichtige Schutzmaßnahmen fehlen. Die meisten lassen sich mit wenig Aufwand nachrüsten.' },
      kritisch: { titel: 'Kritischer Mangel', text: 'Mindestens ein Punkt gefährdet die Verbindung unmittelbar oder führt zu Warnungen im Browser. Er sollte zuerst behoben werden.' },
    },
    abschluss: {
      titel: 'Lücken schließen lassen',
      text: 'Wir erklären Ihnen das Ergebnis, ordnen die Punkte nach Dringlichkeit und setzen sie um – auf Ihrem Server, beim Hoster oder im CDN.',
      termin: 'Ergebnis besprechen',
    },
  },
  bereiche: {
    pqc: 'Quantensicherheit',
    tls: 'Verschlüsselung',
    zert: 'Zertifikat',
    https: 'HTTPS-Pflicht',
    kopf: 'Sicherheits-Header',
    weiteres: 'Weiteres',
    ruf: 'Einstufung durch Sicherheitsdienste',
  } as Record<string, string>,
  /** Ruf-Bereich: Hinweis über der Liste (Pflichthinweis laut Google-Web-Risk-Bedingungen) und weitere Prüfseiten */
  rufBereich: {
    hinweisCheck: 'Diese Einstufungen stammen von Dritten und fließen nicht in die Bewertung oben ein.',
    status: { ok: 'Unauffällig', fehlt: 'Auffällig', info: 'Information', na: 'Keine Aussage' },
    schwere: { kritisch: 'Warnung', mangel: 'Hinweis', hinweis: 'Hinweis' },
    hinweis: 'Keine Liste ist vollständig oder fehlerfrei: Gefährliche Seiten werden nicht immer erkannt, harmlose manchmal zu Unrecht gemeldet. Auch Google kann nicht garantieren, dass seine Angaben vollständig und fehlerfrei sind.',
    google: 'Advisory provided by Google',
    googleLink: 'https://cloud.google.com/web-risk/docs/advisory',
    mehr: 'Mehr zu dieser Art von Gefahr:',
    typen: {
      MALWARE: { name: 'Schadsoftware', link: 'https://developers.google.com/search/docs/monitor-debug/security/malware', label: 'Google Search Central: Malware' },
      SOCIAL_ENGINEERING: { name: 'Täuschung (Phishing)', link: 'https://www.antiphishing.org/', label: 'Anti-Phishing Working Group' },
      UNWANTED_SOFTWARE: { name: 'Unerwünschte Software', link: 'https://www.google.com/about/unwanted-software-policy.html', label: 'Google: Richtlinie zu unerwünschter Software' },
    } as Record<string, { name: string; link: string; label: string }>,
    weitere: [
      { name: 'VirusTotal', text: 'Ergebnisse von rund 90 Virenscannern und Sperrlisten', url: 'https://www.virustotal.com/gui/domain/{domain}' },
      { name: 'Google Transparenzbericht', text: 'Status bei Google Safe Browsing', url: 'https://transparencyreport.google.com/safe-browsing/search?url={domain}' },
      { name: 'urlscan.io', text: 'Frühere Scans der Seite mit Bildschirmfoto', url: 'https://urlscan.io/search/#page.domain:{domain}' },
    ],
    weitereHinweis: 'Die Links zeigen vorhandene Berichte, sie lösen keine neue Prüfung aus. Sie öffnen sich in einem neuen Tab.',
  },
  /** Nur-Ruf-Werkzeug auf /website-pruefen (gleiche Komponente, art="ruf") */
  ruf: {
    form: {
      label: 'Welche Website möchten Sie prüfen?',
      button: 'Website prüfen',
      laeuft: 'Wird abgefragt …',
      laeuftText: 'Wir fragen die Sperrlisten und das Registrierungsdatum ab. Das dauert meist nur ein bis zwei Sekunden.',
      hinweis: 'Abgefragt werden nur Sperrlisten und das Registrierungsdatum, die Website selbst wird nicht aufgerufen. Die Domain wird nicht protokolliert, das Ergebnis nicht veröffentlicht.',
      datenschutz: { label: 'Mehr dazu in der Datenschutzerklärung', href: '/datenschutz#sicherheitscheck' },
    },
    titel: 'Ruf von',
    urteile: {
      unauffaellig: { titel: 'Keine Warnung gefunden', text: 'Keine der abgefragten Listen führt diese Domain. Das ist ein gutes Zeichen, aber keine Garantie: Neue Betrugsseiten stehen oft noch auf keiner Liste.' },
      jung: { titel: 'Keine Warnung, aber eine junge Domain', text: 'Keine der abgefragten Listen führt diese Domain, sie ist aber erst vor wenigen Monaten registriert worden. Vor einem Kauf lohnt sich ein Blick auf Impressum, Zahlungswege und Erfahrungsberichte.' },
      warnung: { titel: 'Warnung gefunden', text: 'Mindestens eine Liste führt diese Domain als möglicherweise gefährlich. Geben Sie dort im Zweifel keine Daten ein. Ist es Ihre eigene Website, lesen Sie unten, wie Sie eine Neubewertung beantragen.' },
      unklar: { titel: 'Keine Aussage möglich', text: 'Die Sperrlisten haben gerade nicht geantwortet. Bitte versuchen Sie es in einigen Minuten noch einmal.' },
    } as Record<string, { titel: string; text: string }>,
    abschluss: {
      titel: 'Ihre eigene Website wird gemeldet?',
      text: 'Wir finden heraus, welcher Anbieter warnt und warum, prüfen die Seite auf echten Befall und beantragen die Neubewertung.',
      termin: 'Hilfe anfragen',
      check: { label: 'Vollständigen Sicherheitscheck starten', href: '/sicherheitscheck' },
    },
  },
  fehler: {
    'ungueltige-domain': 'Bitte eine Domain wie beispiel.at eingeben.',
    'nicht-aufloesbar': 'Diese Domain ist im DNS nicht zu finden. Ist sie richtig geschrieben?',
    gesperrt: 'Diese Domain zeigt auf eine interne oder reservierte Adresse und wird deshalb nicht geprüft.',
    'nicht-erreichbar': 'Die Website antwortet weder über HTTPS noch über HTTP.',
    zeit: 'Die Prüfung hat zu lange gedauert. Bitte versuchen Sie es später noch einmal.',
    'zu-viele': 'Zu viele Prüfungen in kurzer Zeit. Bitte versuchen Sie es in einigen Minuten noch einmal.',
    ausgelastet: 'Der Prüfdienst ist gerade ausgelastet. Bitte versuchen Sie es gleich noch einmal.',
    standard: 'Die Prüfung ist leider fehlgeschlagen. Bitte versuchen Sie es später noch einmal.',
  } as Record<string, string>,
  pruefungen: {
    'pqc-mlkem': {
      titel: 'Quantensicherer Schlüsselaustausch (ML-KEM)',
      ok: 'Der Server beherrscht den hybriden Austausch X25519MLKEM768.',
      fehlt: 'Der Server bietet X25519MLKEM768 nicht an.',
      warum: 'Verschlüsselter Datenverkehr lässt sich heute mitschneiden und aufbewahren. Ein künftiger Quantencomputer könnte den klassischen Schlüsselaustausch nachträglich brechen. Das hybride Verfahren verbindet X25519 mit dem 2024 standardisierten ML-KEM (FIPS 203); die Verbindung bleibt geschützt, solange eines der beiden hält. Aktuelle Browser bieten es bereits an.',
      tipp: 'Meist genügt ein Update: nginx oder Apache mit OpenSSL ab 3.5, Caddy oder ein CDN, das den Austausch unterstützt. Ist in der Serverkonfiguration eine feste Liste von Gruppen hinterlegt (bei nginx ssl_ecdh_curve), X25519MLKEM768 dort ergänzen.',
    },
    'pqc-vorrang': {
      titel: 'Vorrang für das quantensichere Verfahren',
      ok: 'Bietet der Browser beide Verfahren an, wählt der Server das quantensichere.',
      fehlt: { standard: 'Der Server beherrscht ML-KEM, wählt aber das klassische Verfahren, wenn der Browser beide anbietet.', gruppe: 'Der Server beherrscht ML-KEM, wählt aber {gruppe}, wenn der Browser beide Verfahren anbietet.' },
      na: 'Entfällt, weil der Server ML-KEM nicht anbietet.',
      warum: 'Besucher profitieren nur, wenn der Server das hybride Verfahren auch tatsächlich auswählt.',
      tipp: 'Die Reihenfolge der Gruppen in der Serverkonfiguration prüfen und X25519MLKEM768 vor X25519 stellen.',
    },
    'pqc-signatur': {
      titel: 'Signatur des Zertifikats',
      info: { standard: 'Kein Zertifikat ausgewertet.', wert: 'Signaturverfahren: {wert}. Quantensichere Zertifikate gibt es für Websites noch nicht; das ist derzeit kein Mangel.' },
      warum: 'Die Signatur belegt die Echtheit des Servers im Moment der Verbindung. Anders als der Schlüsselaustausch lässt sie sich nicht nachträglich gegen aufgezeichneten Datenverkehr ausnutzen.',
      tipp: 'Nichts zu tun. Sobald Zertifizierungsstellen und Browser quantensichere Signaturen unterstützen, genügt ein neues Zertifikat.',
    },
    tls13: {
      titel: 'TLS 1.3',
      ok: 'TLS 1.3 wird unterstützt.',
      fehlt: 'TLS 1.3 wird nicht unterstützt.',
      warum: 'TLS 1.3 baut Verbindungen schneller auf, erlaubt nur noch sichere Verfahren und ist Voraussetzung für den quantensicheren Schlüsselaustausch.',
      tipp: 'Webserver und TLS-Bibliothek aktualisieren und TLS 1.3 in der Konfiguration freigeben.',
    },
    tls12: {
      titel: 'TLS 1.2',
      info: { standard: 'TLS 1.2 ist abgeschaltet, der Server spricht nur TLS 1.3.', an: 'TLS 1.2 ist aktiv (bevorzugtes Verfahren: {verfahren}).' },
      warum: 'TLS 1.2 ist mit modernen Verfahren weiterhin sicher und hält ältere Geräte erreichbar.',
      tipp: 'Kein Handlungsbedarf, solange alte Protokolle und schwache Verfahren abgeschaltet sind.',
    },
    tls10: {
      titel: 'TLS 1.0 abgeschaltet',
      ok: 'TLS 1.0 wird abgelehnt.',
      fehlt: 'Der Server nimmt Verbindungen mit TLS 1.0 an.',
      na: 'Der Server hat auf die Anfrage nicht eindeutig geantwortet.',
      warum: 'TLS 1.0 stammt aus dem Jahr 1999, gilt seit 2021 offiziell als veraltet (RFC 8996) und wird von keinem aktuellen Browser mehr verwendet.',
      tipp: 'TLS 1.0 in der Serverkonfiguration abschalten, bei nginx etwa mit ssl_protocols TLSv1.2 TLSv1.3. Bei einem CDN die Mindestversion auf TLS 1.2 stellen.',
    },
    tls11: {
      titel: 'TLS 1.1 abgeschaltet',
      ok: 'TLS 1.1 wird abgelehnt.',
      fehlt: 'Der Server nimmt Verbindungen mit TLS 1.1 an.',
      na: 'Der Server hat auf die Anfrage nicht eindeutig geantwortet.',
      warum: 'Auch TLS 1.1 ist seit 2021 offiziell veraltet (RFC 8996). Wer es anbietet, gewinnt keine Besucher, hält aber schwache Verfahren am Leben.',
      tipp: 'Wie bei TLS 1.0: nur TLS 1.2 und 1.3 erlauben.',
    },
    schwach: {
      titel: 'Keine unsicheren Verfahren (RC4, 3DES)',
      ok: 'RC4 und 3DES werden abgelehnt.',
      fehlt: 'Der Server nimmt unsichere Verfahren an: {verfahren}.',
      na: 'Der Server hat auf die Anfrage nicht eindeutig geantwortet.',
      warum: 'RC4 gilt als gebrochen, 3DES ist durch den Sweet32-Angriff angreifbar. Beide haben in einer Verbindung nichts mehr zu suchen.',
      tipp: 'Die Liste der Verfahren (ciphers) auf moderne Verfahren wie AES-GCM und ChaCha20-Poly1305 beschränken.',
    },
    fs: {
      titel: 'Forward Secrecy',
      ok: 'Der Server verlangt Forward Secrecy.',
      fehlt: 'Unter TLS 1.2 nimmt der Server auch Verfahren ohne Forward Secrecy an (statischer RSA-Schlüsselaustausch).',
      na: 'Der Server hat auf die Anfrage nicht eindeutig geantwortet.',
      warum: 'Mit Forward Secrecy bleibt aufgezeichneter Datenverkehr geschützt, selbst wenn der private Schlüssel des Servers später in falsche Hände gerät.',
      tipp: 'Unter TLS 1.2 nur ECDHE-Verfahren zulassen. Bei einem CDN die Auswahl in dessen TLS-Einstellungen (Cipher Suites) einschränken.',
    },
    'zert-gueltig': {
      titel: 'Zertifikat gültig',
      ok: { standard: 'Das Zertifikat ist gültig.', aussteller: 'Gültiges Zertifikat von {aussteller}.' },
      fehlt: { standard: 'Das Zertifikat ist nicht gültig.', keineVerbindung: 'Es kam keine HTTPS-Verbindung zustande.', abgelaufen: 'Das Zertifikat ist abgelaufen oder noch nicht gültig.', selbst: 'Das Zertifikat ist selbst signiert; Browser zeigen eine Warnung.' },
      warum: 'Bei einem ungültigen Zertifikat zeigen Browser eine Warnseite – die meisten Besucher brechen dort ab.',
      tipp: 'Zertifikat erneuern und die automatische Verlängerung einrichten, etwa mit Let’s Encrypt.',
    },
    'zert-name': {
      titel: 'Name passt zur Domain',
      ok: 'Das Zertifikat gilt für: {namen}.',
      fehlt: { standard: 'Das Zertifikat gilt nicht für diese Domain (ausgestellt für: {namen}).', keineVerbindung: 'Es kam keine HTTPS-Verbindung zustande.' },
      warum: 'Passt der Name nicht, warnt der Browser genauso wie bei einem abgelaufenen Zertifikat.',
      tipp: 'Ein Zertifikat ausstellen lassen, das die Domain und gegebenenfalls die www-Variante enthält.',
    },
    'zert-kette': {
      titel: 'Vollständige Zertifikatskette',
      ok: 'Der Server liefert die Zwischenzertifikate mit.',
      fehlt: { standard: 'Die Kette ist unvollständig: Zwischenzertifikate fehlen.', keineVerbindung: 'Es kam keine HTTPS-Verbindung zustande.' },
      warum: 'Desktop-Browser gleichen fehlende Zwischenzertifikate oft selbst aus, Apps, Schnittstellen und manche Mobilgeräte aber nicht – dort scheitert die Verbindung.',
      tipp: 'Statt nur des Serverzertifikats die Datei mit der ganzen Kette einbinden (bei Let’s Encrypt fullchain.pem).',
    },
    'zert-laufzeit': {
      titel: 'Restlaufzeit',
      ok: 'Noch {tage} Tage gültig (bis {bis}).',
      fehlt: { standard: 'Nur noch {tage} Tage gültig (bis {bis}).', keineVerbindung: 'Es kam keine HTTPS-Verbindung zustande.', abgelaufen: 'Abgelaufen am {bis}.' },
      warum: 'Läuft ein Zertifikat ab, ist die Website von einem Moment auf den anderen nur noch mit Warnung erreichbar.',
      tipp: 'Die automatische Verlängerung prüfen. Let’s Encrypt verlängert üblicherweise 30 Tage vor Ablauf.',
    },
    'zert-schluessel': {
      titel: 'Schlüssellänge',
      ok: '{art}, {bits} Bit.',
      fehlt: { standard: '{art} mit nur {bits} Bit.', keineVerbindung: 'Es kam keine HTTPS-Verbindung zustande.' },
      warum: 'RSA-Schlüssel unter 2048 Bit gelten als zu schwach. ECDSA mit 256 Bit bietet etwa so viel Schutz wie RSA mit 3072 Bit.',
      tipp: 'Ein neues Zertifikat mit RSA 2048 oder 3072 Bit oder ECDSA P-256 erzeugen.',
    },
    'http-umleitung': {
      titel: 'Umleitung von HTTP auf HTTPS',
      ok: { standard: 'http:// leitet weiter auf {ziel}', nurHttps: 'Port 80 ist geschlossen, die Seite ist nur über HTTPS erreichbar.' },
      fehlt: { standard: 'Die Seite ist über unverschlüsseltes HTTP erreichbar, ohne auf HTTPS umzuleiten.', keineAntwort: 'Über http:// kam keine Antwort; eine Umleitung auf HTTPS ließ sich nicht feststellen.' },
      warum: 'Wer die Adresse ohne https:// eintippt oder einem alten Link folgt, landet sonst auf der unverschlüsselten Fassung.',
      tipp: 'Im Webserver eine dauerhafte Umleitung (301) von http:// auf https:// einrichten.',
    },
    hsts: {
      titel: 'HSTS (HTTPS erzwingen)',
      ok: 'Strict-Transport-Security mit {tage} Tagen Laufzeit.',
      fehlt: { standard: 'Kein Strict-Transport-Security-Header.', wert: 'HSTS ist gesetzt, die Laufzeit von {tage} Tagen ist aber zu kurz (empfohlen: mindestens 180 Tage).' },
      warum: 'Mit HSTS merkt sich der Browser, die Seite nur noch verschlüsselt aufzurufen. Das verhindert, dass ein Angreifer etwa im selben WLAN die Verbindung auf HTTP herunterstuft.',
      tipp: 'Den Header Strict-Transport-Security: max-age=31536000 setzen – zuerst mit kurzer Laufzeit testen, dann verlängern.',
    },
    csp: {
      titel: 'Content Security Policy',
      ok: 'Gesetzt: {wert}',
      fehlt: { standard: 'Keine Content Security Policy.', nurBericht: 'Die Policy läuft nur im Berichtsmodus (Report-Only) und blockiert noch nichts.' },
      warum: 'Die CSP legt fest, aus welchen Quellen Skripte, Bilder und Schriften laden dürfen. Sie ist die wirksamste Bremse gegen eingeschleusten Schadcode (Cross-Site-Scripting).',
      tipp: 'Mit einer Policy im Report-Only-Modus beginnen, die Meldungen auswerten und sie dann scharf schalten.',
    },
    xcto: {
      titel: 'X-Content-Type-Options',
      ok: 'nosniff ist gesetzt.',
      fehlt: 'X-Content-Type-Options: nosniff fehlt.',
      warum: 'Verhindert, dass der Browser Dateien anders deutet als angegeben – etwa ein hochgeladenes Bild als Skript.',
      tipp: 'Den Header X-Content-Type-Options: nosniff ergänzen.',
    },
    einbettung: {
      titel: 'Schutz vor Einbettung (Clickjacking)',
      ok: 'Einbettung eingeschränkt ({wert}).',
      fehlt: 'Weder X-Frame-Options noch frame-ancestors in der CSP sind gesetzt.',
      warum: 'Ohne diesen Schutz kann eine fremde Seite Ihre Seite unsichtbar einbetten und Besucher zu ungewollten Klicks verleiten.',
      tipp: 'X-Frame-Options: SAMEORIGIN setzen oder in der CSP frame-ancestors \'self\' angeben.',
    },
    referrer: {
      titel: 'Referrer-Policy',
      ok: 'Referrer-Policy: {wert}.',
      fehlt: { standard: 'Keine Referrer-Policy gesetzt; es gilt die Voreinstellung des Browsers.', wert: 'Die Referrer-Policy „{wert}“ gibt vollständige Adressen an fremde Seiten weiter.' },
      warum: 'Sie steuert, wie viel von der aufgerufenen Adresse beim Klick auf einen externen Link mitgeschickt wird – etwa Suchbegriffe oder Kennungen in der URL.',
      tipp: 'Referrer-Policy: strict-origin-when-cross-origin setzen.',
    },
    permissions: {
      titel: 'Permissions-Policy',
      ok: 'Gesetzt: {wert}',
      fehlt: 'Keine Permissions-Policy.',
      warum: 'Sie schaltet Browserfunktionen wie Kamera, Mikrofon oder Standort ab, die die Seite nicht braucht – auch für eingebundene Inhalte Dritter.',
      tipp: 'Zum Beispiel Permissions-Policy: camera=(), microphone=(), geolocation=() setzen.',
    },
    cookies: {
      titel: 'Cookies mit Secure-Kennzeichen',
      ok: { standard: 'Die Startseite setzt keine Cookies.', anzahl: 'Alle Cookies der Startseite ({anzahl}) tragen das Secure-Kennzeichen.' },
      fehlt: 'Ohne Secure-Kennzeichen: {ohneSecure}.',
      warum: 'Cookies ohne Secure können über eine unverschlüsselte Verbindung mitgelesen werden. Bei Sitzungs-Cookies reicht das, um ein Konto zu übernehmen.',
      tipp: 'Cookies mit Secure, mit HttpOnly (wo kein Skript sie lesen muss) und mit SameSite=Lax setzen.',
    },
    versionen: {
      titel: 'Keine Versionsangaben',
      ok: 'Der Server nennt keine Softwareversionen.',
      fehlt: 'Der Server nennt Versionen: {wert}.',
      warum: 'Versionsnummern erleichtern Angreifern die Suche nach bekannten Lücken. Updates ersetzt das Verbergen nicht, es kostet aber nichts.',
      tipp: 'Bei nginx server_tokens off, bei Apache ServerTokens Prod, bei PHP expose_php = Off.',
    },
    ipv6: {
      titel: 'Erreichbar über IPv6',
      ok: 'AAAA-Eintrag vorhanden, Port 443 über IPv6 erreichbar.',
      fehlt: { standard: 'Kein AAAA-Eintrag – die Seite ist nur über IPv4 erreichbar.', eintrag: 'Ein AAAA-Eintrag ist vorhanden, über IPv6 kam aber keine Verbindung zu Port 443 zustande.' },
      warum: 'Ein wachsender Teil des Datenverkehrs läuft über IPv6, in vielen Mobilfunknetzen bevorzugt. Ohne IPv6 müssen diese Verbindungen über Übersetzungsdienste laufen.',
      tipp: 'Beim Hoster eine IPv6-Adresse anfordern und als AAAA-Eintrag im DNS hinterlegen.',
    },
    dnssec: {
      titel: 'DNSSEC',
      ok: 'Die DNS-Antworten sind signiert und gültig.',
      fehlt: { standard: 'Die Domain ist nicht mit DNSSEC signiert.', unklar: 'Der Prüfresolver hat nicht geantwortet; DNSSEC ließ sich nicht feststellen.' },
      warum: 'DNSSEC schützt davor, dass Besucher über gefälschte DNS-Antworten auf einen fremden Server umgeleitet werden.',
      tipp: 'DNSSEC beim DNS-Anbieter einschalten und den DS-Eintrag beim Registrar hinterlegen.',
    },
    caa: {
      titel: 'CAA-Eintrag',
      ok: { standard: 'CAA-Eintrag bei {name}.', wert: 'CAA-Eintrag bei {name}: {wert}.' },
      fehlt: 'Kein CAA-Eintrag im DNS.',
      warum: 'Ein CAA-Eintrag legt fest, welche Zertifizierungsstellen Zertifikate für die Domain ausstellen dürfen.',
      tipp: 'Einen CAA-Eintrag für die tatsächlich genutzte Zertifizierungsstelle anlegen, z. B. 0 issue "letsencrypt.org". Hinter einem CDN dessen Zertifizierungsstellen mit aufnehmen.',
    },
    'ruf-google': {
      titel: 'Google Web Risk',
      ok: 'Google führt die Startseite auf keiner seiner Listen gefährlicher Seiten.',
      fehlt: 'Google stuft die Seite als möglicherweise gefährlich ein: {typen}.',
      na: 'Google hat gerade nicht geantwortet.',
      warum: 'Google führt Listen von Seiten, die Schadsoftware verbreiten oder Besucher täuschen. Web Risk ist Googles Abfragedienst für diese Listen, die Unternehmensfassung von Google Safe Browsing.',
      tipp: 'Ist es Ihre eigene Website: In der Google Search Console den Bericht „Sicherheitsprobleme“ öffnen, alle genannten Probleme beheben und dann dort eine Überprüfung beantragen. Die Prüfung dauert laut Google einige Tage bis wenige Wochen.',
    },
    'ruf-quad9': {
      titel: 'Sperrliste von Quad9',
      ok: 'Quad9 sperrt die Domain nicht.',
      fehlt: 'Quad9 sperrt die Domain. Wer Quad9 als DNS-Dienst nutzt, kann die Seite nicht aufrufen.',
      na: 'Quad9 hat gerade nicht eindeutig geantwortet.',
      warum: 'Der gemeinnützige DNS-Dienst Quad9 aus der Schweiz sperrt Domains, die in den Bedrohungsdaten seiner Partner als gefährlich gelten. Wer ihn als DNS-Dienst eingestellt hat, erreicht gesperrte Domains nicht mehr.',
      tipp: 'Ist es Ihre eigene Website: Über das Kontaktformular des Quad9-Supports eine Fehlsperre melden. Quad9 klärt den Fall mit dem Datenlieferanten.',
    },
    'ruf-alter': {
      titel: 'Alter der Domain',
      ok: 'Registriert seit {seit} ({tage} Tage).',
      fehlt: 'Erst seit {seit} registriert ({tage} Tage).',
      na: { standard: 'Das Registrierungsdatum ließ sich gerade nicht abfragen.', unbekannt: 'Für diese Endung (etwa .at, .de oder .ch) gibt es keine öffentliche Abfrage des Registrierungsdatums über RDAP.' },
      warum: 'Viele Sicherheitsanbieter werten das Domainalter als Signal: Junge Domains gelten oft als „unbekannt“ oder „neu beobachtet“, auch völlig seriöse. Ein Alter unter einem halben Jahr ist kein Mangel, erklärt aber manche Warnung.',
      tipp: 'Bei einer neuen, seriösen Seite hilft Vertrauen von Anfang an: vollständiges Impressum, nachvollziehbare Zahlungswege, eine erreichbare Kontaktadresse. Kommt trotzdem eine Warnung, die Neubewertung beim jeweiligen Anbieter beantragen.',
    },
    'ruf-weitere': {
      titel: 'Weitere Prüfseiten',
      info: 'Berichte anderer Dienste zu {domain}',
      warum: 'Jeder Anbieter führt eigene Listen. Eine Warnung bei einem Anbieter heißt nicht, dass alle anderen sie teilen, und umgekehrt.',
      tipp: '',
    },
    securitytxt: {
      titel: 'security.txt',
      ok: 'Vorhanden, gültig bis {ablauf}.',
      fehlt: { standard: 'Keine Datei /.well-known/security.txt.', abgelaufen: 'security.txt ist abgelaufen ({ablauf}).', vorhanden: 'security.txt ist vorhanden, aber ohne gültige Contact- oder Expires-Angabe.' },
      warum: 'Die Datei nach RFC 9116 sagt Sicherheitsforschern, wohin sie eine gefundene Lücke melden können.',
      tipp: 'Eine Datei mit Contact: (E-Mail-Adresse) und Expires: (Datum innerhalb eines Jahres) unter /.well-known/security.txt ablegen.',
    },
  } as Record<string, PruefText>,
};
