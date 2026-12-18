/**
 * Unterseite /website-pruefen – Ruf-Abfrage („Ist diese Seite sicher?“) plus Ratgeber bei falschen Warnungen
 * (18.12.2026). Werkzeug: components/Sicherheitscheck.astro mit art="ruf", Prüfdienst nurRuf() auf wien01.
 *
 * Belegt am 18.12.2026 (Primärquellen):
 * - VirusTotal trifft keine eigenen Urteile und ändert keine Ergebnisse; Einspruch beim jeweiligen Anbieter,
 *   Kontaktliste docs.virustotal.com/docs/false-positive-contacts. Berichte werden mit der VirusTotal-Community
 *   geteilt (docs.virustotal.com/docs/how-it-works).
 * - Google: Search Console → Bericht „Sicherheitsprobleme“ → Überprüfung beantragen; Dauer „a few days to a few
 *   weeks“ (support.google.com/webmasters/answer/9044101).
 * - ESET: Mail an samples@eset.com, Betreff „Domain whitelist <domain>“ (support.eset.com/en/kb141).
 * - Kaspersky: OpenTIP → „Submit to reanalyze“ (support.kaspersky.com/us/common/error/other/1870).
 * - Fortinet: fortiguard.com/faq/wfratingsubmit. Quad9: quad9.net/support/contact/.
 * - Google-Web-Risk-Hinweise (Quellenvermerk, Vorbehalt) stehen im Werkzeug, siehe data/sicherheitscheck.ts.
 * Erfahrungsbericht (anonymisiert): eigenes Projekt, Anfang Dezember 2026, 4 Meldungen → 3 nach rund 12 Stunden weg.
 */
import type { SubPage } from '../types';

const seite: SubPage = {
  path: '/website-pruefen',
  title: 'Website prüfen: Ist diese Seite sicher? | Alpine Atlantic',
  description: 'Kostenlos prüfen, ob Google oder Quad9 vor einer Website warnen und wie alt die Domain ist – plus Anleitung, was Betreiber bei einer falschen Warnung tun.',
  waText: 'Hallo! Vor meiner Website wird gewarnt, ich hätte gerne Hilfe bei der Neubewertung.',
  breadcrumb: [{ name: 'Leistungen', href: '/#leistungen' }],
  breadcrumbName: 'Website prüfen',
  pathline: { links: [{ label: 'Leistungen', href: '/#leistungen' }], current: 'Website prüfen' },
  hero: {
    title: 'Website prüfen: Warnt jemand vor dieser Seite?',
    lead: [
      'Bevor Sie in einem unbekannten Shop bestellen oder sich irgendwo anmelden: Der Check fragt in Sekunden ab, ob Google oder Quad9 die Domain als gefährlich führen und wie lange es sie schon gibt. ',
      { text: 'Kostenlos, ohne Anmeldung – die Seite selbst wird dabei nicht aufgerufen.', strong: true },
    ],
  },
  heroCta: { label: 'Website prüfen', href: '#pruefen', icon: 'arrow-down' },
  werkzeug: 'ruf',
  layoutLabel: 'Erklärungen zur Website-Prüfung',
  facts: [
    { label: 'Preis', value: 'Kostenlos' },
    { label: 'Dauer', value: 'Ein bis zwei Sekunden' },
    { label: 'Quellen', value: 'Google Web Risk, Quad9, RDAP' },
    { label: 'Stand', value: '18. Dezember 2026' },
    { label: 'Autor', value: 'Ambrosius Schmidt' },
  ],
  blocks: [
    {
      id: 'was-geprueft',
      title: 'Was der Check abfragt',
      toc: 'Was abgefragt wird',
      content: [
        {
          type: 'checks',
          items: [
            [{ text: 'Google Web Risk:', strong: true }, ' Steht die Startseite auf einer von Googles Listen für Schadsoftware, Täuschung (Phishing) oder unerwünschte Software?'],
            [{ text: 'Quad9:', strong: true }, ' Sperrt der gemeinnützige DNS-Dienst aus der Schweiz die Domain? Er bündelt Bedrohungsdaten aus zahlreichen öffentlichen und privaten Quellen.'],
            [{ text: 'Domainalter:', strong: true }, ' Seit wann ist die Domain registriert? Abgefragt über RDAP, den offiziellen Auskunftsdienst der Registries. Für .at, .de und .ch gibt es diese Abfrage nicht.'],
            [{ text: 'Weitere Prüfseiten:', strong: true }, ' Direkte Links zu den vorhandenen Berichten bei VirusTotal, im Google Transparenzbericht und bei urlscan.io.'],
          ],
        },
        { type: 'p', text: 'Die Website selbst rufen wir nicht auf, und wir reichen sie nirgends zur Analyse ein. Wie gut eine Seite technisch abgesichert ist – Zertifikat, Verschlüsselung, Sicherheits-Header –, zeigt unser ausführlicher Sicherheitscheck; die Ruf-Abfrage ist dort ebenfalls enthalten.' },
        { type: 'hinweis', hinweis: 'sicherheitscheck' },
      ],
    },
    {
      id: 'ergebnis',
      title: 'Was das Ergebnis bedeutet',
      toc: 'Ergebnis lesen',
      content: [
        { type: 'p', text: 'Keine Warnung heißt nicht, dass eine Seite sicher ist. Neue Betrugsseiten stehen in den ersten Tagen oft noch auf keiner Liste. Umgekehrt ist nicht jede Warnung berechtigt: Sicherheitsanbieter melden immer wieder harmlose Seiten, besonders junge Domains.' },
        { type: 'p', text: 'Vor einer Bestellung bei einem unbekannten Shop lohnt deshalb ein zweiter Blick:' },
        {
          type: 'checks',
          items: [
            'Ein Impressum mit Firmenname, Anschrift und Registernummer, das zu einem echten Unternehmen passt.',
            'Bezahlwege mit Käuferschutz, etwa Kreditkarte oder Kauf auf Rechnung – nicht nur Vorkasse per Überweisung.',
            'Preise, die nicht weit unter dem üblichen Marktpreis liegen.',
            'Erfahrungsberichte auf unabhängigen Seiten, nicht nur auf der Seite selbst.',
          ],
        },
      ],
    },
    {
      id: 'falsche-warnung',
      title: 'Ihre eigene Website wird als gefährlich gemeldet? So gehen Sie vor',
      toc: 'Falsche Warnung',
      content: [
        { type: 'p', text: 'Eine Warnung vor der eigenen Website kostet Besucher und Umsatz, und sie verschwindet selten von allein. Wichtig ist die Reihenfolge:' },
        {
          type: 'ablauf',
          items: [
            [{ text: 'Feststellen, wer warnt. ', strong: true }, 'Der Bericht bei VirusTotal zeigt, welche Anbieter die Domain melden und mit welcher Einstufung. VirusTotal selbst trifft keine Urteile und kann deshalb auch nichts ändern.'],
            [{ text: 'Echten Befall ausschließen. ', strong: true }, 'In der Google Search Console den Bericht „Sicherheitsprobleme“ ansehen, den Server auf fremde Dateien und unbekannte Weiterleitungen prüfen, alle Updates einspielen. Erst wenn die Seite nachweislich sauber ist, lohnt der Einspruch.'],
            [{ text: 'Jeden Anbieter einzeln anschreiben. ', strong: true }, 'Eine Freigabe bei einem Anbieter gilt nicht für die anderen. Die Kontaktwege stehen in der ', { text: 'offiziellen Liste von VirusTotal', href: 'https://docs.virustotal.com/docs/false-positive-contacts', external: true }, '. Den Link zum VirusTotal-Bericht mitschicken.'],
            [{ text: 'Bei Google die Überprüfung beantragen. ', strong: true }, 'In der Search Console im Bericht „Sicherheitsprobleme“ die Überprüfung anfordern und kurz beschreiben, was die Ursache war und wie sie behoben wurde. Laut Google dauert das einige Tage bis wenige Wochen; vorher nicht erneut einreichen.'],
            [{ text: 'Nach ein paar Tagen nachsehen. ', strong: true }, 'Anbieter antworten unterschiedlich schnell, manche gar nicht und ändern nur die Einstufung. Der Check auf dieser Seite und der VirusTotal-Bericht zeigen, ob die Warnung verschwunden ist.'],
          ],
        },
        { type: 'h3', text: 'Einspruchswege einiger Anbieter' },
        {
          type: 'checks',
          items: [
            [{ text: 'ESET:', strong: true }, ' Mail an samples@eset.com mit dem Betreff „Domain whitelist“ und der Domain, im Text Adresse und Begründung (', { text: 'ESET-Hilfeseite', href: 'https://support.eset.com/en/kb141', external: true }, ').'],
            [{ text: 'Kaspersky:', strong: true }, ' Die Seite im Kaspersky Threat Intelligence Portal (OpenTIP, kostenloses Konto nötig) aufrufen und „Submit to reanalyze“ wählen (', { text: 'Kaspersky-Hilfeseite', href: 'https://support.kaspersky.com/us/common/error/other/1870', external: true }, ').'],
            [{ text: 'Fortinet:', strong: true }, ' Antrag auf Neubewertung über das ', { text: 'FortiGuard-Formular', href: 'https://www.fortiguard.com/faq/wfratingsubmit', external: true }, '.'],
            [{ text: 'Quad9:', strong: true }, ' Fehlsperre über den ', { text: 'Quad9-Support', href: 'https://quad9.net/support/contact/', external: true }, ' melden; Quad9 klärt den Fall mit dem Datenlieferanten.'],
            [{ text: 'Alle übrigen:', strong: true }, ' rund hundert Anbieter mit Formular oder Mailadresse in der Liste von VirusTotal.'],
          ],
        },
        { type: 'h3', text: 'Was im Einspruch stehen sollte' },
        { type: 'p', text: 'Kurz und belegbar: wer die Seite betreibt (Firmenname, Rechtsform, Registernummer), wozu sie dient, wie bezahlt wird, und dass die Seite geprüft und sauber ist. Keine Fristen, keine Drohungen – auf der anderen Seite sitzt meist ein Analyst mit vielen offenen Fällen.' },
        { type: 'p', text: 'Aus eigener Erfahrung: Anfang Dezember 2026 meldeten vier Anbieter eine neue, völlig seriöse Domain aus einem unserer Projekte. Nach sachlichen Einsprüchen mit Firmenangaben hatten drei davon ihre Warnung nach rund zwölf Stunden zurückgenommen.' },
      ],
    },
    {
      id: 'vorbeugen',
      title: 'Vorbeugen: Was neue Websites vertrauenswürdig macht',
      toc: 'Vorbeugen',
      content: [
        { type: 'p', text: 'Sicherheitsanbieter bewerten Signale, keine Absichten. Eine neue Domain mit wenig Vorgeschichte fällt deshalb schneller auf, wenn weitere typische Merkmale von Betrugsseiten hinzukommen. Diese Punkte helfen von Anfang an:' },
        {
          type: 'checks',
          items: [
            'Vollständiges Impressum, Firmenname auch in der Fußzeile.',
            'Bezahlung über bekannte Zahlungsdienste statt über Zahlungslinks von Überweisungsdiensten.',
            'Eine erreichbare Mailadresse und Telefonnummer, nicht nur ein Messenger als Kontaktweg.',
            'Die Domain früh in der Google Search Console anmelden: Google meldet Sicherheitsprobleme dann direkt.',
            'Eine security.txt, damit Sicherheitsforscher wissen, wohin sie Funde melden.',
          ],
        },
      ],
    },
    {
      id: 'hilfe',
      title: 'Wir helfen bei falschen Warnungen',
      toc: 'Hilfe',
      content: [
        { type: 'p', text: 'Wir finden heraus, welcher Anbieter warnt und warum, prüfen Ihre Website auf echten Befall, schreiben die Einsprüche und bleiben dran, bis die Warnungen verschwunden sind.' },
        {
          type: 'related',
          links: [
            { label: 'Kostenloser Sicherheitscheck (TLS, Header, Quantensicherheit)', href: '/sicherheitscheck' },
            { label: 'Kostenloser Website-Check (Impressum, Cookies, Datenschutz)', href: '/website-check' },
            { label: 'Serverwartung: Updates, Backups, Überwachung', href: '/serverwartung' },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: 'Ist eine Website sicher, wenn der Check keine Warnung findet?', a: 'Nicht unbedingt. Keine Liste ist vollständig, und neue Betrugsseiten stehen in den ersten Tagen oft noch auf keiner. Achten Sie zusätzlich auf Impressum, Bezahlwege und unabhängige Erfahrungsberichte.' },
    { q: 'Warum warnt mein Virenscanner, obwohl der Check nichts findet?', a: 'Jeder Anbieter führt eigene Listen. Ob Ihr Virenscanner warnt, zeigt am ehesten der Bericht bei VirusTotal, der die Ergebnisse von rund 90 Anbietern zusammenfasst.' },
    { q: 'Kann VirusTotal eine falsche Warnung entfernen?', a: 'Nein. VirusTotal zeigt nur die Ergebnisse der einzelnen Anbieter und trifft keine eigenen Urteile. Den Einspruch richten Sie an jeden meldenden Anbieter einzeln; die Kontaktwege stehen in der Liste von VirusTotal.' },
    { q: 'Löst der Check eine Meldung bei VirusTotal aus?', a: 'Nein. Wir fragen VirusTotal nicht ab, und die Links führen nur zu vorhandenen Berichten. Wer eine Adresse selbst bei VirusTotal einreicht, sollte wissen: Die Berichte werden mit der VirusTotal-Community geteilt.' },
    { q: 'Warum fehlt das Domainalter bei .at- oder .de-Domains?', a: 'Wir fragen das Registrierungsdatum über RDAP ab, den offiziellen Auskunftsdienst der Registries. Für .at, .de und .ch gibt es im Verzeichnis der IANA keinen solchen Dienst, deshalb bleibt das Feld dort leer.' },
    { q: 'Speichern Sie die geprüften Domains?', a: 'Nein. Die Domain wird nicht protokolliert, das Ergebnis liegt höchstens zehn Minuten im Zwischenspeicher und wird nicht veröffentlicht.' },
  ],
  cta: {
    title: 'Falsche Warnung vor Ihrer Website?',
    text: 'Schreiben Sie uns, welcher Anbieter warnt. Wir sagen Ihnen, wie wir vorgehen würden und was es kostet – bevor Sie sich entscheiden.',
    mailSubject: 'Warnung vor meiner Website',
  },
};

export default seite;
