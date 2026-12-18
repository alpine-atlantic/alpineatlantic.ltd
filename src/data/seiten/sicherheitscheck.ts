/**
 * Unterseite /sicherheitscheck – kostenloser automatischer Sicherheitscheck für Websites (Dezember 2026).
 * Das Werkzeug selbst (Formular und Ergebnis) steckt in components/Sicherheitscheck.astro, die Texte dazu in
 * data/sicherheitscheck.ts; geprüft wird im Prüfdienst auf wien01 (pruefdienst/ im Repo).
 * Idee nach organon-is.de/sicherheitscheck, Texte und Umsetzung eigenständig; Ergebnisse werden bewusst
 * nicht veröffentlicht (keine Rangliste, kein Siegel).
 */
import type { SubPage } from '../types';

const seite: SubPage = {
  path: '/sicherheitscheck',
  title: 'Website-Sicherheitscheck: TLS und Quantensicherheit | Alpine Atlantic',
  description: 'Kostenloser Sicherheitscheck für Ihre Website: Verschlüsselung, Zertifikat, HTTPS, Sicherheits-Header und quantensicherer Schlüsselaustausch – Ergebnis in Sekunden.',
  waText: 'Hallo! Ich habe den Sicherheitscheck für meine Website gemacht und würde das Ergebnis gerne besprechen.',
  breadcrumb: [{ name: 'Leistungen', href: '/#leistungen' }],
  breadcrumbName: 'Sicherheitscheck',
  pathline: { links: [{ label: 'Leistungen', href: '/#leistungen' }], current: 'Sicherheitscheck' },
  hero: {
    title: 'Sicherheitscheck für Websites: Verschlüsselung, Header und Quantensicherheit',
    lead: [
      'Wie gut ist Ihre Website abgesichert – und ist sie schon für die Zeit nach dem Quantencomputer gerüstet? Der Check prüft Zertifikat, TLS-Versionen, HTTPS-Pflicht, Sicherheits-Header und DNS. ',
      { text: 'Kostenlos, ohne Anmeldung, Ergebnis in wenigen Sekunden.', strong: true },
    ],
  },
  heroCta: { label: 'Website prüfen', href: '#pruefen' },
  werkzeug: 'sicherheitscheck',
  layoutLabel: 'Erklärungen zum Sicherheitscheck',
  facts: [
    { label: 'Preis', value: 'Kostenlos' },
    { label: 'Dauer', value: 'Wenige Sekunden' },
    { label: 'Umfang', value: '25 Prüfungen an der Startseite' },
    { label: 'Speicherung', value: 'Keine – höchstens zehn Minuten im Zwischenspeicher' },
  ],
  blocks: [
    {
      id: 'was-geprueft',
      title: 'Was der Check prüft',
      toc: 'Was geprüft wird',
      content: [
        { type: 'p', text: 'Der Check baut nur die Verbindungen auf, die ein Browser beim Aufruf Ihrer Startseite auch aufbaut, und wertet aus, was der Server dabei verrät. Jede Prüfung lässt sich im Ergebnis aufklappen: mit einer Erklärung, warum sie zählt, und einem Hinweis, wie Sie eine Lücke schließen.' },
        {
          type: 'checks',
          items: [
            [{ text: 'Quantensicherheit:', strong: true }, ' hybrider Schlüsselaustausch X25519MLKEM768, Vorrang vor dem klassischen Verfahren, Signaturverfahren des Zertifikats.'],
            [{ text: 'Verschlüsselung:', strong: true }, ' TLS 1.3 und 1.2, abgeschaltete Altversionen TLS 1.0 und 1.1, keine unsicheren Verfahren wie RC4 oder 3DES, Forward Secrecy.'],
            [{ text: 'Zertifikat:', strong: true }, ' Gültigkeit, passender Name, vollständige Kette, Restlaufzeit, Schlüssellänge.'],
            [{ text: 'HTTPS-Pflicht:', strong: true }, ' Umleitung von HTTP auf HTTPS und HSTS mit ausreichender Laufzeit.'],
            [{ text: 'Sicherheits-Header:', strong: true }, ' Content Security Policy, X-Content-Type-Options, Schutz vor Einbettung, Referrer-Policy, Permissions-Policy, Cookie-Kennzeichen, Versionsangaben.'],
            [{ text: 'Weiteres:', strong: true }, ' Erreichbarkeit über IPv6, DNSSEC, CAA-Eintrag und security.txt nach RFC 9116.'],
            [{ text: 'Einstufung durch Sicherheitsdienste:', strong: true }, ' Warnungen bei Google und Quad9, Domainalter und Links zu VirusTotal. Dieser Teil fließt nicht in die Punktzahl ein – die Ruf-Abfrage allein gibt es auch unter ', { text: 'Website prüfen', href: '/website-pruefen' }, '.'],
          ],
        },
        { type: 'p', text: 'Jede bewertete Prüfung zählt gleich. Ein kritischer Fehler – etwa ein ungültiges Zertifikat oder fehlende HTTPS-Umleitung – bestimmt das Urteil unabhängig von der Punktzahl.' },
      ],
    },
    {
      id: 'quantensicher',
      title: 'Warum der quantensichere Schlüsselaustausch zählt',
      toc: 'Quantensicherheit',
      content: [
        { type: 'p', text: 'Verschlüsselter Datenverkehr lässt sich heute mitschneiden und speichern. Sobald ein ausreichend großer Quantencomputer existiert, könnte ein Angreifer den klassischen Schlüsselaustausch nachträglich brechen und die gespeicherten Daten lesen. Fachleute nennen das „Harvest now, decrypt later“.' },
        { type: 'p', text: 'Der hybride Austausch X25519MLKEM768 verbindet das bewährte X25519 mit ML-KEM, das 2024 als FIPS 203 standardisiert wurde. Die Verbindung bleibt sicher, solange eines der beiden Verfahren hält. Chrome, Firefox, Edge und Safari bieten ihn bereits an – entscheidend ist, ob Ihr Server mitspielt.' },
        { type: 'p', text: 'Für die meisten Websites ist die Umstellung eine Frage der Softwareversion: nginx und Apache mit OpenSSL ab 3.5, Caddy und große CDNs beherrschen den Austausch. Oft genügt ein Update, manchmal muss eine fest eingetragene Liste von Verfahren angepasst werden.' },
      ],
    },
    {
      id: 'grenzen',
      title: 'Was der Check nicht kann',
      toc: 'Grenzen',
      content: [
        { type: 'p', text: 'Der Check bewertet die Konfiguration von Server und Startseite, nicht die Sicherheit der Anwendung dahinter. Lücken im Code, veraltete Plugins, schwache Passwörter oder falsch vergebene Rechte findet nur eine Prüfung von innen oder ein Penetrationstest.' },
        { type: 'p', text: 'Einige Ergebnisse hängen von unserem Netz ab: Geprüft wird vom Rechenzentrum in Wien aus. Für DNSSEC, CAA und IPv6 fragen wir den validierenden Resolver Quad9 (gemeinnützige Stiftung mit Sitz in der Schweiz). Stehen mehrere Server hinter einer Domain, etwa bei Lastverteilern oder CDNs, können Ergebnisse zwischen zwei Prüfungen abweichen.' },
        { type: 'p', text: 'Rechtliche Pflichtangaben wie Impressum, Datenschutzerklärung oder Cookie-Banner prüft dieser Check nicht – dafür gibt es unseren kostenlosen Website-Check.' },
        {
          type: 'related',
          links: [
            { label: 'Kostenloser Website-Check (Impressum, Cookies, Datenschutz)', href: '/website-check' },
            { label: 'Website prüfen: Warnen Google oder Virenscanner?', href: '/website-pruefen' },
            { label: 'Serverwartung: Updates, Backups, Überwachung', href: '/serverwartung' },
            { label: 'Website, Shop und App entwickeln lassen', href: '/webentwicklung' },
          ],
        },
      ],
    },
    {
      id: 'umsetzung',
      title: 'Lücken schließen lassen',
      toc: 'Umsetzung',
      content: [
        { type: 'p', text: 'Die meisten Punkte lassen sich in wenigen Stunden beheben: Sicherheits-Header ergänzen, alte TLS-Versionen abschalten, HSTS und CAA setzen, den quantensicheren Austausch aktivieren. Wir übernehmen das für nginx, Apache, RunCloud und Cloudflare – auf Ihrem Server, beim Hoster oder im CDN.' },
        {
          type: 'ablauf',
          items: [
            'Sie schicken uns das Ergebnis oder nennen die Domain.',
            'Wir ordnen die Punkte nach Dringlichkeit und nennen Ihnen vorab einen Festpreis.',
            'Wir setzen die Änderungen um, testen die Website und prüfen das Ergebnis erneut.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Was prüft der Sicherheitscheck?',
      a: '25 Punkte in sechs Bereichen: quantensicherer Schlüsselaustausch, TLS-Versionen und Verfahren, Zertifikat, HTTPS-Pflicht mit HSTS, Sicherheits-Header und Cookies sowie IPv6, DNSSEC, CAA und security.txt. Dazu kommen zwei Informationen ohne Bewertung (TLS 1.2 und Signaturverfahren).',
    },
    {
      q: 'Kann ich jede Website prüfen?',
      a: 'Der Check ruft nur ab, was jeder Browser beim Öffnen der Startseite ebenfalls abruft – ohne Portscans, Anmeldeversuche oder Angriffe. Er lässt sich deshalb für jede öffentlich erreichbare Website verwenden. Interne oder reservierte Adressen prüfen wir nicht. Ergebnisse werden nicht veröffentlicht.',
    },
    {
      q: 'Werden meine Eingaben gespeichert?',
      a: 'Nein. Die Domain wird nicht protokolliert. Das Ergebnis liegt höchstens zehn Minuten im Arbeitsspeicher des Prüfdienstes, damit eine erneute Abfrage derselben Domain den Zielserver nicht erneut belastet. Danach ist es weg.',
    },
    {
      q: 'Was bedeutet „quantensicher“ beim Schlüsselaustausch?',
      a: 'Beim Verbindungsaufbau einigen sich Browser und Server auf einen gemeinsamen Schlüssel. Beim hybriden Verfahren X25519MLKEM768 kommt zum klassischen X25519 das quantensichere ML-KEM hinzu. Selbst wer den Datenverkehr heute aufzeichnet, kann ihn später auch mit einem Quantencomputer nicht entschlüsseln.',
    },
    {
      q: 'Warum weicht das Ergebnis von anderen Tests ab?',
      a: 'Jeder Test gewichtet anders und prüft von einem anderen Ort aus. Hinter CDNs und Lastverteilern antworten zudem unterschiedliche Server. Für ein vollständiges Bild der TLS-Konfiguration eignet sich zusätzlich ein spezialisierter TLS-Test; dieser Check fasst die wichtigsten Punkte verständlich zusammen.',
    },
    {
      q: 'Was kostet es, die Lücken schließen zu lassen?',
      a: 'Das hängt von Server und Hoster ab. Nach einem Blick auf das Ergebnis nennen wir Ihnen vorab einen Festpreis – erst wenn Sie zustimmen, legen wir los.',
    },
  ],
  cta: {
    title: 'Lücken gefunden? Wir schließen sie.',
    text: 'Wir erklären Ihnen das Ergebnis, ordnen die Punkte nach Dringlichkeit und setzen sie um – vom Sicherheits-Header bis zum quantensicheren Schlüsselaustausch. Zum Festpreis, den Sie vorher kennen.',
    mailSubject: 'Anfrage: Ergebnis Sicherheitscheck',
  },
  service: {
    name: 'Sicherheitscheck für Websites',
    serviceType: 'Website-Sicherheitsprüfung',
    description: 'Kostenloser automatischer Check von TLS, Zertifikat, HTTPS-Pflicht, Sicherheits-Headern, DNS und quantensicherem Schlüsselaustausch; Umsetzung der Verbesserungen zum Festpreis.',
  },
};

export default seite;
