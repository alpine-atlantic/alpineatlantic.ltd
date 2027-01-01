/**
 * Ratgeber /google-core-update – Google-Updates 2026/2027 und wie man seine Website schützt.
 * Keywords (DataForSEO, 09.12.2026): „google core update“ 720 DE / 50 AT, „google update 2026“ 260 DE,
 * „google core update 2026“ 170 DE, „google spam update“ 110 DE. „google update“ (9.900) meint fast immer Chrome/Android.
 * Zitate geprüft am 09.12.2026 (developers.google.com/search/docs/appearance/core-updates), Chronik am 01.01.2027
 * (status.search.google.com/incidents.json). Januar-Core-Update: am 16.12.2026 angekündigt, am 01.01.2027 noch nicht
 * gestartet – nach Start und Ende Kurzfassung, Chronik und FAQ nachtragen (auch englisch).
 */
import type { SubPage } from '../types';
import { checks } from '../checks';

const DASHBOARD = 'https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/summary';
const CORE_DOKU = 'https://developers.google.com/search/docs/appearance/core-updates?hl=de';
const HILFREICH = 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=de';
const SPAM = 'https://developers.google.com/search/docs/essentials/spam-policies?hl=de';

const seite: SubPage = {
  path: '/google-core-update',
  title: 'Google Core Update 2027: Website schützen | Alpine Atlantic',
  description:
    'Core Update im Januar 2027 angekündigt: alle Google-Updates seit 2026, woran Sie erkennen, ob Ihre Website betroffen ist, und sieben Wege zum Schutz.',
  waText: 'Hallo! Meine Website hat nach einem Google-Update Besucher verloren. Können Sie sich das ansehen?',
  breadcrumb: [{ name: 'Webentwicklung', href: '/webentwicklung' }],
  breadcrumbName: 'Google-Updates 2027',
  pathline: {
    links: [
      { label: 'Leistungen', href: '/#leistungen' },
      { label: 'SEO', href: '/webentwicklung#seo' },
    ],
    current: 'Ratgeber · Google-Updates',
  },
  hero: {
    title: 'Google Core Update 2027: Was ansteht und wie Sie Ihre Website schützen',
    lead: [
      'Gestern noch auf Seite 1, heute auf Seite 3 – und niemand hat etwas an der Website geändert. Meistens steckt ein Google-Update dahinter. Hier finden Sie das für Januar 2027 angekündigte Update, alle Updates des Jahres 2026, woran Sie erkennen, ob Sie betroffen sind, und was wirklich schützt. ',
      { text: 'Ohne Tricks, mit Googles eigenen Empfehlungen.', strong: true },
    ],
  },
  layoutLabel: 'Ratgeber Google-Updates',
  facts: [
    { label: 'Stand', value: '1. Januar 2027' },
    { label: 'Quellen', value: [{ text: 'Google Search Status Dashboard', href: DASHBOARD, external: true }, ', Google Search Central'] },
    { label: 'Lesezeit', value: 'ca. 8 Minuten' },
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
            'Google ändert seine Suche laufend. Mehrmals im Jahr kommt ein großes „Core Update“, dazu Spam-Updates und viele kleine Änderungen, die nicht angekündigt werden.',
            '2026 gab es vier Core Updates (März, Mai, November, Dezember). Das nächste hat Google für Januar 2027 angekündigt, am 1. Januar hatte es noch nicht begonnen.',
            'Core Updates bestrafen keine einzelnen Websites. Google bewertet neu, welche Seiten eine Suchanfrage am besten beantworten – wer verliert, wurde meist von anderen überholt.',
            'Schutz bieten keine Tricks, sondern Inhalte aus echter Erfahrung, saubere Technik und Kunden, die Sie auch ohne Google erreichen.',
            'Nach einem Einbruch: Ende des Updates abwarten, eine volle Woche Daten sammeln, dann gezielt prüfen. Schnellschüsse schaden mehr, als sie nützen.',
          ],
        },
        {
          type: 'figure',
          image: {
            src: '/assets/google-core-update-schutz.webp',
            srcset: '/assets/google-core-update-schutz-800.webp 800w, /assets/google-core-update-schutz.webp 1400w',
            sizes: '(max-width: 760px) 100vw, 720px',
            alt: 'Bronzefarbene Kurve auf dunkelblauem Grund, die stark einbricht und wieder steigt; vor dem Tiefpunkt steht ein Schild als Symbol für Schutz',
            width: 1400,
            height: 781,
            loading: 'lazy',
            decoding: 'async',
          },
          caption: 'Ein Einbruch nach einem Update ist kein Urteil für immer – entscheidend ist, was danach passiert.',
        },
      ],
    },
    {
      id: 'was-ist',
      title: 'Was ist ein Google Core Update?',
      content: [
        {
          type: 'p',
          text: [
            'Ein Core Update ist laut Google eine „bedeutende, umfassende Änderung“ an den Systemen, die über die Reihenfolge der Suchergebnisse entscheiden. Es zielt nicht auf bestimmte Websites, sondern soll insgesamt hilfreichere und verlässlichere Ergebnisse liefern. Google veröffentlicht solche Updates ',
            { text: 'mehrmals im Jahr', strong: true },
            ' und kündigt sie im ',
            { text: 'Search Status Dashboard', href: DASHBOARD, external: true },
            ' an. Ein Update rollt meist über zwei Wochen aus – in dieser Zeit schwanken die Positionen oft kräftig.',
          ],
        },
        {
          type: 'p',
          text: 'Wichtig für die Einordnung: Wenn Ihre Seiten nach einem Core Update fallen, heißt das nicht, dass etwas „kaputt“ ist oder Sie gegen Regeln verstoßen haben. Google gewichtet neu, welche Inhalte eine Frage am besten beantworten. Häufig sind andere Seiten einfach besser geworden – oder Google versteht die Suchabsicht jetzt anders.',
        },
        { type: 'h3', text: 'Core Update, Spam-Update, Discover-Update – die Unterschiede' },
        {
          type: 'checks',
          items: [
            [{ text: 'Core Update:', strong: true }, ' breite Neubewertung aller Inhalte, betrifft alle Sprachen und Länder. Keine Strafe, sondern eine neue Rangfolge.'],
            [
              { text: 'Spam-Update:', strong: true },
              ' verbessert die automatische Spam-Erkennung. Wer gegen Googles ',
              { text: 'Spam-Richtlinien', href: SPAM, external: true },
              ' verstößt – etwa mit gekauften Links oder massenhaft erzeugten Seiten –, kann deutlich an Sichtbarkeit verlieren.',
            ],
            [{ text: 'Discover-Update:', strong: true }, ' betrifft nur Google Discover, den Artikel-Feed auf dem Handy, nicht die normale Suche.'],
            [{ text: 'Unangekündigte Updates:', strong: true }, ' kleinere Änderungen gibt es fast täglich. Google nennt sie nicht, weil sie meist kaum spürbar sind.'],
          ],
        },
      ],
    },
    {
      id: 'chronik',
      title: 'Alle Google-Updates seit 2026 im Überblick',
      toc: 'Updates 2026 und 2027',
      content: [
        {
          type: 'p',
          text: 'Diese Updates hat Google seit Anfang 2026 im Search Status Dashboard veröffentlicht. Die Daten beziehen sich auf Beginn und Ende des Ausrollens (US-Zeit).',
        },
        {
          type: 'ablauf',
          items: [
            [{ text: 'Discover-Update Februar 2026:', strong: true }, ' 5. bis 27. Februar – nur Google Discover.'],
            [{ text: 'Spam-Update März 2026:', strong: true }, ' 24. bis 25. März, in weniger als einem Tag ausgerollt.'],
            [{ text: 'Core Update März 2026:', strong: true }, ' 27. März bis 8. April (rund 12 Tage).'],
            [{ text: 'Core Update Mai 2026:', strong: true }, ' 21. Mai bis 2. Juni (knapp 12 Tage).'],
            [{ text: 'Spam-Update Juni 2026:', strong: true }, ' 24. bis 26. Juni.'],
            [{ text: 'Spam-Update August 2026:', strong: true }, ' 18. bis 21. August.'],
            [{ text: 'Spam-Update September 2026:', strong: true }, ' 24. September bis 8. Oktober (knapp 14 Tage).'],
            [{ text: 'Core Update November 2026:', strong: true }, ' 10. bis 24. November (knapp 14 Tage).'],
            [
              { text: 'Core Update Dezember 2026:', strong: true },
              ' 2. bis 18. Dezember (rund 16 Tage), am 24. November angekündigt – zum ersten Mal vorab. Google nennt als Schwerpunkte ein besseres Verständnis längerer, komplexer Fragen und bessere personalisierte Ergebnisse.',
            ],
            [{ text: 'Spam-Update Dezember 2026:', strong: true }, ' 8. bis 9. Dezember, in gut einem Tag ausgerollt.'],
            [
              { text: 'Core Update Januar 2027:', strong: true },
              ' am 16. Dezember angekündigt, Start laut Google im Januar 2027. Schwerpunkt ist, wie Google Inhalte bewertet – auch ihre Aktualität –, vor allem bei längeren, komplexeren Fragen. Am 1. Januar war es noch nicht gestartet.',
            ],
          ],
        },
        {
          type: 'p',
          text: 'Zum Vergleich: 2025 gab es Core Updates im März, Juni und Dezember. Der Rhythmus von drei bis vier großen Updates pro Jahr ist also normal – wer langfristig plant, plant sie mit ein.',
        },
      ],
    },
    {
      id: 'betroffen',
      title: 'Bin ich von einem Update betroffen? So prüfen Sie es',
      toc: 'Bin ich betroffen?',
      content: [
        {
          type: 'p',
          text: [
            'Nicht jeder Besucherrückgang ist ein Google-Update. Gehen Sie in dieser Reihenfolge vor – sie entspricht Googles eigener ',
            { text: 'Anleitung zu Core Updates', href: CORE_DOKU, external: true },
            ', ergänzt um die technischen Ursachen, die wir in der Praxis am häufigsten finden:',
          ],
        },
        {
          type: 'ablauf',
          items: [
            [{ text: 'Zeitpunkt abgleichen:', strong: true }, ' Lief zum Zeitpunkt des Einbruchs ein Update, und ist es inzwischen abgeschlossen? Das zeigt das Search Status Dashboard.'],
            [{ text: 'Eine Woche warten:', strong: true }, ' Google empfiehlt, nach dem Ende eines Core Updates mindestens eine volle Woche abzuwarten, bevor Sie Daten auswerten. Während des Ausrollens schwanken die Positionen stark.'],
            [{ text: 'Richtig vergleichen:', strong: true }, ' In der Google Search Console die Woche nach dem Update mit der Woche vor dem Start vergleichen – getrennt nach Websuche, Bildern, Videos und News, und nach den Seiten, die am meisten verloren haben.'],
            [
              { text: 'Andere Ursachen ausschließen:', strong: true },
              ' versehentliches „noindex“, eine gesperrte robots.txt, fehlende Weiterleitungen nach einem Relaunch, Server-Ausfälle, eine plötzlich langsame Website, ein defektes Zählskript oder schlicht die Saison. Solche Fehler sehen aus wie ein Update, lassen sich aber in Stunden beheben.',
            ],
            [{ text: 'Ausmaß bewerten:', strong: true }, ' Ein paar Plätze weniger? Dann rät Google ausdrücklich zu keinen drastischen Änderungen. Ein großer, anhaltender Einbruch rechtfertigt eine gründliche Prüfung der ganzen Website.'],
          ],
        },
      ],
    },
    {
      id: 'schutz',
      title: 'Sieben Wege, Ihre Website vor Google-Updates zu schützen',
      toc: 'Sieben Schutzmaßnahmen',
      content: [
        {
          type: 'p',
          text: 'Eine Garantie gegen Ranking-Verluste gibt es nicht – auch Google gibt keine. Aber Websites, die die folgenden Punkte erfüllen, überstehen Updates erfahrungsgemäß deutlich besser, und oft gewinnen sie sogar.',
        },
        {
          type: 'checks',
          items: [
            [
              { text: 'Inhalte aus echter Erfahrung:', strong: true },
              ' Google sucht nach Inhalten mit Erfahrung, Fachwissen, Autorität und Vertrauenswürdigkeit („E-E-A-T“). Das ist laut Google kein einzelner Rankingfaktor, aber genau das, was die Systeme belohnen. Ein Handwerksbetrieb, der eigene Baustellenfotos und echte Preisbeispiele zeigt, schlägt jeden austauschbaren Ratgebertext.',
            ],
            [
              { text: 'Zeigen, wer dahintersteht:', strong: true },
              ' Ein vollständiges Impressum, eine Über-uns-Seite mit echten Namen und Gesichtern, Autorenangaben bei Fachbeiträgen. Google fragt in seinem ',
              { text: 'Leitfaden für hilfreiche Inhalte', href: HILFREICH, external: true },
              ' ausdrücklich: Wer hat das erstellt, wie, und warum?',
            ],
            [
              { text: 'Lieber weniger, dafür bessere Seiten:', strong: true },
              ' Massenhaft erzeugte Seiten, die vor allem für Suchmaschinen geschrieben sind, verstoßen gegen die Spam-Richtlinien („Missbrauch skalierter Inhalte“) – egal, ob von Menschen oder KI geschrieben. KI als Werkzeug ist erlaubt; entscheidend ist, ob der Text Lesern etwas bringt.',
            ],
            [
              { text: 'Saubere Links:', strong: true },
              ' Gekaufte Links, die das Ranking beeinflussen sollen, sind ein Verstoß gegen Googles Richtlinien. Bezahlte Erwähnungen kennzeichnen Sie mit rel="sponsored". Dauerhaft tragen Empfehlungen von Partnern, Branchenverzeichnissen, Fachbeiträgen und Presse.',
            ],
            [
              { text: 'Technik in Ordnung halten:', strong: true },
              ' schnelle Ladezeiten (Core Web Vitals), gute Darstellung auf dem Handy, HTTPS, eine aktuelle Sitemap und keine Fehlerseiten. Gute Werte garantieren kein Top-Ranking, schlechte kosten aber Besucher – und bei knappen Entscheidungen Positionen.',
            ],
            [
              { text: 'Nicht nur auf Google setzen:', strong: true },
              ' Google-Unternehmensprofil, Newsletter, LinkedIn, Empfehlungen von Stammkunden, Präsenz in KI-Assistenten wie ChatGPT. Wer mehrere Standbeine hat, übersteht auch einen schlechten Monat in der Suche.',
            ],
            [
              { text: 'Regelmäßig messen:', strong: true },
              ' Search Console mit E-Mail-Benachrichtigungen einrichten und monatlich auswerten. Wer seine Zahlen kennt, erkennt einen Einbruch am ersten Tag – und kann ihn von einem technischen Fehler unterscheiden.',
            ],
          ],
        },
      ],
    },
    {
      id: 'ki-uebersicht',
      title: 'KI-Übersichten: weniger Klicks, auch ohne Ranking-Verlust',
      toc: 'KI-Übersichten',
      content: [
        {
          type: 'p',
          text: 'Seit dem 26. März 2025 zeigt Google auch in Deutschland, Österreich und der Schweiz „Übersichten mit KI“ über den Suchergebnissen, seit dem 8. Oktober 2025 gibt es zusätzlich den KI-Modus. Beantwortet die KI-Übersicht eine Frage bereits, klicken weniger Menschen auf die Ergebnisse darunter – Ihre Position kann gleich bleiben, die Besucherzahl trotzdem sinken. In der Search Console zeigt sich das oft als stabile Impressionen bei weniger Klicks.',
        },
        {
          type: 'klickgrafik',
          daten: {
            marke: 'Zahlen und Aussagen',
            titel: 'Google im Widerspruch',
            aussagen: [
              { quelle: 'Google Search · August 2025', text: 'Das Klickvolumen auf Websites ist insgesamt relativ stabil.' },
              { quelle: 'Google Cloud · Dezember 2026', text: 'Mit KI-Antworten klicken weit weniger Menschen auf die Quelle.', zusatz: 'Beitrag inzwischen zurückgezogen' },
            ],
            balkenTitel: 'Anteil der Google-Suchen mit Klick',
            balken: [
              { label: 'auf ein Suchergebnis, ohne KI-Übersicht', wert: 15 },
              { label: 'auf ein Suchergebnis, mit KI-Übersicht', wert: 8 },
              { label: 'auf einen Link in der KI-Übersicht', wert: 1 },
            ],
            quellen: [
              'Quellen: ',
              { text: 'Google Search Blog', href: 'https://blog.google/products/search/ai-search-driving-more-queries-higher-quality-clicks/', external: true },
              ' (6. 8. 2025) · ',
              { text: 'Pew Research Center', href: 'https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/', external: true },
              ' (22. 7. 2025; 68.879 Google-Suchen von 900 Erwachsenen in den USA, März 2025) · ',
              { text: 'TechCrunch', href: 'https://techcrunch.com/2026/12/21/google-blames-editorial-lapse-for-deleted-blog-post-on-ai-search-and-traffic-declines/', external: true },
              ' (21. 12. 2026)',
            ],
          },
        },
        {
          type: 'p',
          text: [
            'Das ist kein Update im klassischen Sinn, verlangt aber dieselbe Antwort: klare, nachprüfbare Aussagen, strukturierte Daten und erkennbare Fachleute hinter den Inhalten. So wird Ihre Website eher als Quelle in der KI-Übersicht genannt – das nennt man Generative Engine Optimization, kurz ',
            { text: 'GEO', href: '/webentwicklung#seo' },
            '.',
          ],
        },
      ],
    },
    {
      id: 'nach-update',
      title: 'Ranking verloren? Was hilft – und was schadet',
      toc: 'Nach einem Ranking-Verlust',
      content: [
        {
          type: 'p',
          text: 'Laut Google können Verbesserungen schon nach wenigen Tagen wirken, oft dauert es aber mehrere Monate, bis die Systeme eine Website neu einschätzen. Manchmal zeigt sich der Erfolg erst mit dem nächsten Core Update. Geduld ist deshalb Teil der Strategie.',
        },
        { type: 'h3', text: 'Was hilft' },
        {
          type: 'checks',
          items: [
            'Die Seiten mit den größten Verlusten ehrlich mit den Seiten vergleichen, die jetzt vorne stehen: Was beantworten diese besser, vollständiger, aktueller?',
            'Inhalte überarbeiten und mit eigener Erfahrung, Beispielen, Bildern und Zahlen anreichern – statt nur Wörter zu ergänzen.',
            'Die Website von jemandem bewerten lassen, der nicht daran mitgearbeitet hat. Google empfiehlt genau das.',
            'Technische Fehler beheben, die beim Prüfen auffallen – die wirken oft am schnellsten.',
          ],
        },
        { type: 'h3', text: 'Was schadet' },
        {
          type: 'checks',
          items: [
            'Hektisch Seitenelemente entfernen oder Titel im Tagesrhythmus ändern. Google rät ausdrücklich von solchen „schnellen Lösungen“ ab.',
            'Inhalte großflächig löschen. Laut Google ist das nur der letzte Ausweg – sinnvoll vor allem bei Bereichen, die nur für Suchmaschinen existieren.',
            'Links kaufen, um verlorene Positionen zurückzuholen. Das kann im nächsten Spam-Update zusätzlich kosten.',
            'Dutzende KI-Texte auf einmal veröffentlichen, um „mehr Inhalt“ zu haben.',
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
          text: 'Wir prüfen Search-Console-Daten, Technik und Inhalte Ihrer Website und sagen Ihnen ehrlich, ob ein Google-Update hinter dem Rückgang steckt oder ein Fehler, der sich schnell beheben lässt. Danach bekommen Sie eine priorisierte Liste mit Festpreis für die Umsetzung – ohne Versprechen wie „Platz 1 in einer Woche“.',
        },
        {
          type: 'related',
          links: [
            { label: 'SEO, GEO & Backlinks', href: '/webentwicklung#seo' },
            checks.pflicht,
            { label: 'Serverwartung & Überwachung', href: '/serverwartung' },
            { label: 'Website, Shop, CRM & App', href: '/webentwicklung' },
          ],
        },
      ],
    },
  ],
  faqInToc: true,
  faq: [
    {
      q: 'Wie oft gibt es Google Core Updates?',
      a: 'Google veröffentlicht mehrmals im Jahr ein Core Update. 2025 waren es drei (März, Juni, Dezember), 2026 vier (März, Mai, November, Dezember); das nächste ist für Januar 2027 angekündigt. Dazu kommen Spam-Updates und viele kleine, nicht angekündigte Änderungen.',
    },
    {
      q: 'Woran erkenne ich, ob gerade ein Google-Update läuft?',
      a: 'Google veröffentlicht Beginn und Ende jedes größeren Updates im Search Status Dashboard (status.search.google.com). Dort steht auch, ob das Ausrollen abgeschlossen ist. Erst danach lohnt sich eine Auswertung.',
    },
    {
      q: 'Kann ich meine Website vor Core Updates komplett schützen?',
      a: 'Nein, eine Garantie gibt es nicht – Google bewertet bei jedem Update neu, welche Seiten eine Frage am besten beantworten. Websites mit Inhalten aus echter Erfahrung, sauberer Technik und erkennbaren Verantwortlichen schneiden aber erfahrungsgemäß deutlich stabiler ab.',
    },
    {
      q: 'Wie lange dauert es, sich von einem Core Update zu erholen?',
      a: 'Laut Google können Verbesserungen nach wenigen Tagen wirken, häufig dauert es aber mehrere Monate. Manchmal zeigt sich der Effekt erst beim nächsten Core Update. Wichtig ist, dass die Änderungen die Website wirklich besser machen, nicht nur anders.',
    },
    {
      q: 'Bestraft Google KI-generierte Texte?',
      a: 'Nicht grundsätzlich. Google bewertet die Qualität eines Inhalts, nicht, wie er entstanden ist. Gegen die Spam-Richtlinien verstößt aber, wer massenhaft Seiten vor allem für Suchmaschinen erzeugt – egal ob mit KI oder von Hand.',
    },
    {
      q: 'Soll ich schwache Seiten nach einem Update löschen?',
      a: 'Meist nicht. Google nennt das Löschen ausdrücklich als letzten Ausweg. Besser ist es, Seiten zu überarbeiten oder thematisch zusammenzuführen. Bereiche, die nur für Suchmaschinen gebaut wurden, können dagegen weg – das hilft laut Google oft dem Rest der Website.',
    },
  ],
  cta: {
    title: 'Ranking verloren? Wir sehen uns das an.',
    text: 'Schicken Sie uns die Adresse Ihrer Website und seit wann die Besucher fehlen – wir sagen Ihnen ehrlich, ob ein Update dahintersteckt und was hilft.',
    mailSubject: 'Google-Update: Ranking verloren',
  },
  article: {
    image: '/assets/google-core-update-schutz.webp',
    ogImage: '/assets/og-google-core-update.jpg',
    ogImageAlt: 'Google Core Update 2027: Was ansteht und wie Sie Ihre Website schützen – Ratgeber von Alpine Atlantic',
    datePublished: '2026-12-09',
    dateModified: '2027-01-01',
  },
};

export default seite;
