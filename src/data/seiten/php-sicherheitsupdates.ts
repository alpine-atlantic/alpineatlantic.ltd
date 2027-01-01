/**
 * Ratgeber /php-sicherheitsupdates – PHP-Sicherheitsupdates vom 17.12.2026 und Support-Ende von PHP 8.2.
 * Keywords (DataForSEO, 18.12.2026): „php sicherheitslücke“ 27.100 DE / 590 AT, „php lücke“ 1.900, „php version“ 1.600,
 * „php cve“ 1.600, „php update“ 1.300 DE / 210 AT, „php 8.2“ 210, „php supported versions“ 140, „php end of life“ 70.
 * Fakten geprüft am 18.12.2026 an der Quelle: php.net (Meldung 17.12., Vorankündigung 16.12., ChangeLog-8 für alle
 * fünf Versionen, supported-versions.php) und die 15 Sicherheitsmeldungen in github.com/php/php-src/security/advisories
 * (Einstufung je Meldung, Bedingungen der fünf kritischen im Volltext). Keine Angaben aus Drittberichten übernommen.
 * Supportende von 8.2 und aktuelle Versionen erneut geprüft am 01.01.2027.
 */
import type { SubPage } from '../types';
import { checks } from '../checks';

const MELDUNG = 'https://www.php.net/archive/2026.php#2026-12-17-1';
const VORAB = 'https://www.php.net/archive/2026.php#2026-12-16-1';
const AENDERUNGEN = 'https://www.php.net/ChangeLog-8.php#8.2.37';
const VERSIONEN = 'https://www.php.net/supported-versions.php';
const GHSA = (id: string) => `https://github.com/php/php-src/security/advisories/GHSA-${id}`;

const seite: SubPage = {
  path: '/php-sicherheitsupdates',
  title: 'PHP-Sicherheitslücken: Update vom 17.12.2026 | Alpine Atlantic',
  description:
    'PHP 8.2.37 bis 8.6.1 schließen 15 Lücken, fünf davon kritisch. Wer betroffen ist, was Sie prüfen und warum PHP 8.2 keine Updates mehr bekommt.',
  waText: 'Hallo! Ich möchte das PHP-Sicherheitsupdate auf unserem Server einspielen lassen. Können Sie das übernehmen?',
  breadcrumb: [{ name: 'Serverwartung', href: '/serverwartung' }],
  breadcrumbName: 'PHP-Sicherheitsupdates',
  pathline: {
    links: [
      { label: 'Leistungen', href: '/#leistungen' },
      { label: 'Serverwartung', href: '/serverwartung' },
    ],
    current: 'Ratgeber · PHP-Updates',
  },
  hero: {
    title: 'PHP-Sicherheitsupdates vom 17. Dezember 2026: Was Sie jetzt prüfen sollten',
    lead: [
      'Das PHP-Projekt hat im Dezember für alle damals unterstützten Versionen 15 Sicherheitslücken geschlossen, fünf davon stuft es als kritisch ein. Hier steht, unter welchen Bedingungen die Lücken greifen, wie Sie Ihren Server prüfen und was es bedeutet, dass die Unterstützung für PHP 8.2 am 31. Dezember geendet hat. ',
      { text: 'Alle Angaben direkt aus den Meldungen des PHP-Projekts.', strong: true },
    ],
  },
  heroCta: { label: 'PHP-Version prüfen', href: '#php-pruefen', icon: 'arrow-down' },
  werkzeug: 'php',
  layoutLabel: 'Ratgeber PHP-Sicherheitsupdates',
  facts: [
    { label: 'Stand', value: '1. Januar 2027' },
    {
      label: 'Quellen',
      value: [
        { text: 'php.net', href: MELDUNG, external: true },
        ', ',
        { text: 'Sicherheitsmeldungen auf GitHub', href: 'https://github.com/php/php-src/security/advisories', external: true },
      ],
    },
    { label: 'Lesezeit', value: 'ca. 7 Minuten' },
    { label: 'Autor', value: 'Ambrosius Schmidt' },
  ],
  blocks: [
    {
      id: 'kurz',
      title: 'Das Wichtigste in Kürze',
      content: [
        {
          type: 'checks',
          items: [
            'Am 17. Dezember 2026 sind PHP 8.2.37, 8.3.38, 8.4.29, 8.5.14 und 8.6.1 erschienen. Jede dieser Versionen schließt dieselben 15 Sicherheitslücken.',
            'Fünf Lücken sind als kritisch eingestuft, drei als hoch, sieben als mittel. Die kritischen greifen laut PHP nur bei Einstellungen, die nicht voreingestellt sind, oder bei ungewöhnlichem Aufbau.',
            'Das Update sollte trotzdem auf jeden Server: Ob eine der Bedingungen zutrifft, weiß oft niemand genau, und die übrigen zehn Lücken haben keine so engen Voraussetzungen.',
            'PHP 8.2 bekommt seit dem 31. Dezember 2026 keine Sicherheitsupdates mehr. Wer 8.2 noch einsetzt, sollte jetzt umsteigen.',
            'Nach dem Einspielen PHP-FPM oder Apache neu starten – vorher läuft im Speicher weiter die alte Version.',
          ],
        },
        {
          type: 'figure',
          image: {
            src: '/assets/php-sicherheitsupdates.webp',
            srcset: '/assets/php-sicherheitsupdates-800.webp 800w, /assets/php-sicherheitsupdates.webp 1400w',
            sizes: '(max-width: 760px) 100vw, 720px',
            alt: 'Stilisierter Server auf dunkelblauem Grund, davor ein bronzefarbenes Schild mit einem Kreispfeil als Symbol für ein Sicherheitsupdate',
            width: 1400,
            height: 781,
            loading: 'lazy',
            decoding: 'async',
          },
          caption: 'Ein Sicherheitsupdate wirkt erst, wenn es eingespielt und der PHP-Dienst neu gestartet ist.',
        },
      ],
    },
    {
      id: 'erschienen',
      title: 'Was am 17. Dezember erschienen ist',
      toc: 'Neue Versionen',
      content: [
        {
          type: 'p',
          text: [
            'Das Sicherheitsteam von PHP hatte die Updates am 16. Dezember ',
            { text: 'angekündigt', href: VORAB, external: true },
            ': für Donnerstag, 17. Dezember, zwischen 14:00 und 14:30 Uhr UTC (15:00 bis 15:30 Uhr in Österreich und Deutschland), als Teil des regulären Vier-Wochen-Rhythmus. Am selben Tag folgte die ',
            { text: 'Veröffentlichung', href: MELDUNG, external: true },
            ' mit der Empfehlung an alle Nutzer, auf die neuen Versionen umzusteigen. Die Einzelheiten stehen in den ',
            { text: 'Änderungsprotokollen', href: AENDERUNGEN, external: true },
            ' und in 15 Sicherheitsmeldungen auf GitHub.',
          ],
        },
        { type: 'h3', text: 'Neue Versionen und Supportende' },
        {
          type: 'checks',
          items: [
            [{ text: 'PHP 8.2 → 8.2.37:', strong: true }, ' letzte Version, Unterstützung am 31. Dezember 2026 beendet.'],
            [{ text: 'PHP 8.3 → 8.3.38:', strong: true }, ' Sicherheitsupdates bis 31. Dezember 2027.'],
            [{ text: 'PHP 8.4 → 8.4.29:', strong: true }, ' Sicherheitsupdates bis 31. Dezember 2028.'],
            [{ text: 'PHP 8.5 → 8.5.14:', strong: true }, ' Sicherheitsupdates bis 31. Dezember 2029.'],
            [{ text: 'PHP 8.6 → 8.6.1:', strong: true }, ' erschienen am 19. November 2026, Sicherheitsupdates bis 31. Dezember 2030.'],
          ],
        },
        {
          type: 'p',
          text: [
            'Die Daten stammen aus der Übersicht der ',
            { text: 'unterstützten Versionen', href: VERSIONEN, external: true },
            ' auf php.net. PHP 8.2 und ältere Versionen stehen dort nicht mehr – sie bekommen vom PHP-Projekt überhaupt keine Korrekturen mehr.',
          ],
        },
      ],
    },
    {
      id: 'kritisch',
      title: 'Die fünf kritischen Lücken und wann sie greifen',
      toc: 'Kritische Lücken',
      content: [
        {
          type: 'p',
          text: 'Kritisch heißt hier: Trifft die Bedingung zu, kann ein Angreifer im schlimmsten Fall ohne Anmeldung Befehle auf dem Server ausführen oder Datenbankabfragen verändern. Die Bedingungen sind aber eng. Diese fünf Fälle beschreibt das PHP-Projekt:',
        },
        {
          type: 'checks',
          items: [
            [
              { text: 'PHP als Apache-Modul, interne Weiterleitungen', strong: true },
              ' (',
              { text: 'GHSA-6mvj-rw88-vq2q', href: GHSA('6mvj-rw88-vq2q'), external: true },
              '): Betrifft nur PHP, das direkt im Apache läuft (mod_php). Gezeigt wurde der Angriff über eine manipulierte Anfrage, wenn Apache seine Fehlerseiten über ein PHP-Skript ausliefert. PHP-FPM und PHP-CGI sind nicht betroffen.',
            ],
            [
              { text: 'PHP als Apache-Modul, eingebundene Skripte', strong: true },
              ' (',
              { text: 'GHSA-q3c8-9r63-7m6r', href: GHSA('q3c8-9r63-7m6r'), external: true },
              '): Ebenfalls nur mod_php, und nur wenn eine Anwendung andere PHP-Skripte über virtual() oder Server Side Includes einbindet. Bricht so ein Skript ab, kann der Speicher beschädigt werden. PHP-FPM und PHP-CGI sind nicht betroffen.',
            ],
            [
              { text: 'MySQL-Verbindungen mit dem Zeichensatz gb18030', strong: true },
              ' (',
              { text: 'GHSA-2pc2-jj6q-5rph', href: GHSA('2pc2-jj6q-5rph'), external: true },
              '): Das Maskieren von Eingaben kann versagen und SQL-Injection ermöglichen – betroffen sind mysqli_real_escape_string(), PDO::quote() und PDO mit nachgebildeten Prepared Statements, was bei PDO_MySQL die Voreinstellung ist. Das gilt aber nur, wenn die Verbindung diesen chinesischen Zeichensatz verwendet. Echte, am Server vorbereitete Statements sind nicht betroffen.',
            ],
            [
              { text: 'Shell-Befehle mit alten Mehrbyte-Zeichensätzen', strong: true },
              ' (',
              { text: 'GHSA-8w5p-3fr7-83xp', href: GHSA('8w5p-3fr7-83xp'), external: true },
              '): Bei mail() mit dem fünften Parameter und bei escapeshellcmd() kann das Maskieren versagen, wenn PHP oder die Shell mit Zeichensätzen wie GBK, GB18030, Big5 oder Shift_JIS arbeitet. Unter Windows können auch Codepage-Umwandlungen dazu führen. Mit C- oder UTF-8-Einstellung auf beiden Seiten gibt es unter Linux den beschriebenen Weg nicht.',
            ],
            [
              { text: 'Der JIT-Compiler von OPcache', strong: true },
              ' (',
              { text: 'GHSA-72xx-jh52-448m', href: GHSA('72xx-jh52-448m'), external: true },
              '): Er ist standardmäßig aus. Ist er eingeschaltet und wird ein PHP-Prozess mitten im Übersetzen beendet, bleiben ungültige Daten im gemeinsamen Speicher; die Folge sind wiederholte Abstürze bis zum Neustart. Gezielt auslösen kann ein Angreifer das laut PHP nicht direkt.',
            ],
          ],
        },
        { type: 'h3', text: 'Die übrigen zehn Meldungen' },
        {
          type: 'p',
          text: 'Drei davon stuft PHP als hoch ein: temporäre Dateien abgebrochener Anfragen, die den Speicherplatz füllen können, eine Endlosschleife bei Zeitzonenabfragen (DateTimeZone::getTransitions()) und hängende Anfragen beim Maskieren von Shell-Befehlen in thread-sicheren Builds. Die sieben mittleren betreffen Abstürze durch präparierte SOAP-Schnittstellenbeschreibungen, Lesefehler im MySQL-Treiber und im OPcache, den Firebird-Treiber, die Session-Dateiablage und eine XSS-Lücke in der Beispiel-Statusseite von PHP-FPM.',
        },
      ],
    },
    {
      id: 'pruefen',
      title: 'So prüfen Sie Ihren Server',
      toc: 'Server prüfen',
      content: [
        {
          type: 'p',
          text: 'Wer selbst einen Server betreut, kann die wichtigsten Punkte in einer Viertelstunde klären. Bei Hosting-Paketen übernimmt das der Anbieter – dort reicht oft eine schriftliche Bestätigung.',
        },
        {
          type: 'ablauf',
          items: [
            [
              { text: 'Version der Website feststellen:', strong: true },
              ' Die Kommandozeile (php -v) kann eine andere Version verwenden als die Website. Maßgeblich ist der PHP-Dienst, der die Seiten ausliefert – zu sehen in der Hosting-Verwaltung, in WordPress unter Werkzeuge › Website-Zustand › Bericht › Server.',
            ],
            [
              { text: 'Pakete der Distribution beachten:', strong: true },
              ' Debian, Ubuntu und andere Distributionen bauen Korrekturen oft in eigene Pakete ein, ohne die Versionsnummer auf 8.x.y anzuheben. Dann zählt, ob das Änderungsprotokoll des Pakets die Korrekturen vom 17. Dezember nennt.',
            ],
            [
              { text: 'Betriebsart klären:', strong: true },
              ' Läuft PHP als Apache-Modul (mod_php) oder als PHP-FPM? Nur beim Apache-Modul greifen die ersten beiden kritischen Lücken. Eine öffentliche phpinfo()-Seite braucht es dafür nicht – wenn Sie eine anlegen, löschen Sie sie gleich wieder.',
            ],
            [
              { text: 'Zeichensatz der Datenbank prüfen:', strong: true },
              ' In den Zugangsdaten der Anwendung steht meist utf8mb4. Ist dort nichts angegeben, übernimmt der Treiber die Voreinstellung des Datenbankservers – auch die sollte nicht gb18030 sein.',
            ],
            [
              { text: 'JIT und Statusseite ansehen:', strong: true },
              ' Wurde der JIT-Compiler in der OPcache-Konfiguration eingeschaltet? Ist die Statusseite von PHP-FPM aus dem Internet erreichbar? Beides lässt sich in den Konfigurationsdateien nachsehen; die Statusseite gehört hinter einen Zugriffsschutz.',
            ],
            [
              { text: 'Update einspielen und neu starten:', strong: true },
              ' Nach dem Paket-Update PHP-FPM bzw. Apache neu starten und mit einer kurzen Abfrage bestätigen, dass die neue Version läuft. Ohne Neustart bleibt die alte im Speicher.',
            ],
          ],
        },
      ],
    },
    {
      id: 'php-82',
      title: 'PHP 8.2: seit Jahresende keine Sicherheitsupdates mehr',
      toc: 'Ende von PHP 8.2',
      content: [
        {
          type: 'p',
          text: 'Die Unterstützung für PHP 8.2 endete laut php.net am 31. Dezember 2026. Eine Website läuft damit zwar weiter, neue Lücken schließt das PHP-Projekt aber nicht mehr. Manche Linux-Distributionen und Anbieter liefern für ältere Versionen eigene Korrekturen – ob und wie lange, hängt vom jeweiligen Anbieter ab.',
        },
        {
          type: 'p',
          text: [
            'Für den Umstieg lohnt der Blick auf die Supportzeiten: PHP 8.3 bekommt nur noch bis Ende 2027 Sicherheitsupdates, 8.4 bis Ende 2028 und 8.5 bis Ende 2029. ',
            { text: 'Wer jetzt wechselt, wechselt am besten auf 8.4 oder 8.5', strong: true },
            ' – sofern Website, Shop und Erweiterungen dafür freigegeben sind.',
          ],
        },
        {
          type: 'ablauf',
          items: [
            'Sicherung von Dateien und Datenbank anlegen und prüfen, ob sie sich zurückspielen lässt.',
            'Kernsoftware, Themes, Plugins und Bibliotheken auf den neuesten Stand bringen und nachsehen, welche PHP-Versionen der Hersteller freigibt.',
            'Die neue Version zuerst auf einer Testumgebung einstellen, nicht direkt auf der Live-Website.',
            'Die wichtigsten Abläufe durchspielen (siehe unten) und das Fehlerprotokoll beobachten.',
            'Erst dann die Live-Website umstellen – mit einem Termin, an dem jemand erreichbar ist.',
          ],
        },
      ],
    },
    {
      id: 'testen',
      title: 'Nach dem Update: Das sollten Sie testen',
      toc: 'Nach dem Update testen',
      content: [
        {
          type: 'checks',
          items: [
            [{ text: 'Anmeldung:', strong: true }, ' im Verwaltungsbereich der Website einloggen.'],
            [{ text: 'Formulare:', strong: true }, ' Kontaktformular abschicken und prüfen, ob die E-Mail ankommt.'],
            [{ text: 'Uploads:', strong: true }, ' ein Bild oder Dokument hochladen.'],
            [{ text: 'Shop und Buchung:', strong: true }, ' Warenkorb oder Reservierung bis vor die Zahlung durchspielen.'],
            [{ text: 'Schnittstellen:', strong: true }, ' Abgleich mit Warenwirtschaft, Zahlungsanbieter oder SOAP-Diensten anstoßen.'],
            [{ text: 'Geplante Aufgaben:', strong: true }, ' am nächsten Tag kontrollieren, ob Cronjobs, Newsletter und Sicherungen gelaufen sind – sie nutzen oft das PHP der Kommandozeile.'],
            [{ text: 'Fehlerprotokoll:', strong: true }, ' nach neuen Warnungen und Fehlern sehen.'],
          ],
        },
      ],
    },
    {
      id: 'hilfe',
      title: 'So unterstützen wir Sie',
      toc: 'Unsere Hilfe',
      content: [
        {
          type: 'p',
          text: 'Wir spielen das Update auf Ihrem Server ein, prüfen die Punkte oben und bestätigen Ihnen schriftlich, welche Version läuft. Wenn PHP 8.2 im Einsatz ist, planen wir den Umstieg mit Testumgebung und festem Termin – für WordPress, Shopware und selbst entwickelte Anwendungen. Den Aufwand nennen wir vorher als Festpreis.',
        },
        {
          type: 'related',
          links: [
            { label: 'Serverwartung & Überwachung', href: '/serverwartung' },
            { label: 'Shopware-Entwicklung und Migration', href: '/shopware' },
            { label: 'Website, Shop, CRM & App', href: '/webentwicklung' },
            checks.technik,
          ],
        },
      ],
    },
  ],
  faqInToc: true,
  faq: [
    {
      q: 'Muss ich das PHP-Update vom 17. Dezember 2026 sofort einspielen?',
      a: 'Ja, zeitnah. Die fünf kritischen Lücken greifen zwar nur unter engen Bedingungen, aber ob eine davon auf Ihren Server zutrifft, lässt sich ohne Prüfung selten sicher sagen. Die übrigen zehn Lücken, etwa volllaufende Festplatten durch abgebrochene Anfragen, haben keine so engen Voraussetzungen. Das PHP-Projekt empfiehlt allen Nutzern der Versionen 8.2 bis 8.6 das Update.',
    },
    {
      q: 'Ist meine WordPress- oder Shopware-Website betroffen?',
      a: 'Betroffen ist PHP selbst, nicht WordPress oder Shopware. Jede Website auf PHP 8.2 bis 8.6 sollte deshalb die neue Version bekommen. Ob eine der kritischen Lücken konkret ausnutzbar ist, hängt vom Server ab: Apache-Modul oder PHP-FPM, Zeichensatz der Datenbank, eingeschalteter JIT-Compiler.',
    },
    {
      q: 'Woran erkenne ich, dass mein Hoster das Update eingespielt hat?',
      a: 'Die Versionsnummer 8.2.37, 8.3.38, 8.4.29, 8.5.14 oder 8.6.1 ist ein klares Zeichen. Viele Linux-Distributionen behalten aber ihre eigene Nummer und bauen nur die Korrekturen ein. Lassen Sie sich im Zweifel schriftlich bestätigen, dass die Korrekturen vom 17. Dezember 2026 eingespielt sind.',
    },
    {
      q: 'Wird PHP 8.2 noch unterstützt?',
      a: 'Nein, die Unterstützung endete am 31. Dezember 2026. Ihre Website läuft weiter, das PHP-Projekt veröffentlicht für 8.2 aber keine Sicherheitsupdates mehr. Neue Lücken bleiben damit offen, sofern nicht Ihre Linux-Distribution oder Ihr Anbieter eigene Korrekturen liefert. Planen Sie den Umstieg deshalb jetzt.',
    },
    {
      q: 'Auf welche PHP-Version soll ich umsteigen?',
      a: 'Wenn Ihre Software es zulässt, auf PHP 8.4 (Sicherheitsupdates bis Ende 2028) oder 8.5 (bis Ende 2029). PHP 8.3 ist nur noch bis Ende 2027 versorgt, der nächste Umstieg stünde dann schon wieder an. Entscheidend ist, welche Versionen Hersteller von CMS, Shop und Erweiterungen freigeben.',
    },
    {
      q: 'Wie finde ich heraus, welche PHP-Version meine Website nutzt?',
      a: 'In der Verwaltung Ihres Hosting-Pakets, meist bei der jeweiligen Domain. In WordPress steht sie unter Werkzeuge › Website-Zustand › Bericht › Server. Auf eigenen Servern zeigt php -v nur die Version der Kommandozeile – die Website kann eine andere verwenden.',
    },
  ],
  cta: {
    title: 'PHP-Update einspielen lassen?',
    text: 'Schreiben Sie uns, auf welchem Server oder bei welchem Hoster Ihre Website läuft – wir prüfen den Stand und sagen Ihnen, was zu tun ist.',
    mailSubject: 'PHP-Sicherheitsupdate Dezember 2026',
  },
  article: {
    image: '/assets/php-sicherheitsupdates.webp',
    ogImage: '/assets/og-php-sicherheitsupdates.jpg',
    ogImageAlt: 'PHP-Sicherheitsupdates vom 17. Dezember 2026: Was Sie jetzt prüfen sollten – Ratgeber von Alpine Atlantic',
    datePublished: '2026-12-18',
    dateModified: '2027-01-01',
  },
};

export default seite;
