/**
 * Newsroom /presse (seit 11.12.2026): Pressemitteilungen der Alpine Atlantic LLC und ihrer Produkte.
 * Übersicht in src/pages/presse/index.astro, je Meldung eine Seite src/pages/presse/[slug].astro.
 * Nur Deutsch (wie /buecher); die englische Fußzeile verlinkt hierher.
 *
 * Regeln für neue Meldungen:
 * - Nur belegbare Fakten aus dem jeweiligen Projekt (Commits, Projektnotizen) – keine Superlative, keine Prognosen.
 * - Zitate nur mit ausdrücklichem Ja von Ambrosius Schmidt.
 * - Nicht denselben Text 1:1 auf Presseportalen (openPR, fair-news …) veröffentlichen – dort eine eigene Fassung.
 * - Neueste Meldung oben in `mitteilungen` eintragen.
 *
 * `produkte`: nur Angebote, die die Alpine Atlantic LLC selbst betreibt. Noch nicht aufgenommen, weil der
 * Betreiber im Impressum nicht geprüft ist: fischerklar.com, digitalverwalter.at, wunschfamilie.com.
 */
import type { Rich } from './types';

export interface Abschnitt {
  titel?: string;
  absaetze: Rich[];
  liste?: Rich[];
}

export interface Mitteilung {
  slug: string;
  /** JJJJ-MM-TT */
  datum: string;
  ort: string;
  /** Produkt oder Marke, um die es geht – erscheint als Überzeile */
  marke: string;
  titel: string;
  /** Kurzer Seitentitel für <title> und Suchergebnisse (mit „ | Presse“ höchstens ca. 60 Zeichen); ohne Angabe gilt titel */
  seitentitel?: string;
  /** Kurzfassung für Übersicht, Meta-Description und Vorspann */
  vorspann: string;
  abschnitte: Abschnitt[];
  /** Boilerplate „Über …“ am Ende */
  ueber: { titel: string; text: Rich };
  /** Weiterführende Links (erscheinen als Liste unter der Meldung) */
  links: { label: string; href: string }[];
}

export const presseSeite = {
  path: '/presse',
  title: 'Presse und Neuigkeiten | Alpine Atlantic LLC',
  description:
    'Pressemitteilungen der Alpine Atlantic LLC zu Inventurklar, VPU-Vorbereitung, MPU-Sicher, Drohnenklar und mehr. Mit Pressekontakt und Unternehmensfakten.',
  pathline: { links: [{ label: 'Unternehmen', href: '/#ueber-uns' }], current: 'Presse' },
  hero: {
    kicker: 'Newsroom',
    title: 'Presse und Neuigkeiten',
    lead: 'Hier veröffentlichen wir Meldungen zur Alpine Atlantic LLC und zu ihren Produkten. Für Rückfragen, Bildmaterial oder ein Gespräch erreichen Sie uns direkt.',
  },
  kontakt: {
    titel: 'Pressekontakt',
    name: 'Ambrosius Schmidt',
    funktion: 'Managing Director',
    mailSubject: 'Presseanfrage',
  },
  fakten: {
    titel: 'Unternehmen in Kürze',
    eintraege: [
      { label: 'Firma', value: 'Alpine Atlantic LLC' },
      { label: 'Gegründet', value: '2. März 2026' },
      { label: 'Sitz', value: 'Albuquerque, New Mexico, USA' },
      { label: 'Geschäftsführung', value: 'Ambrosius Schmidt' },
      { label: 'Tätigkeit', value: 'SPS-Programmierung, Software, KI-Automatisierung und Webentwicklung für Betriebe in Österreich, Deutschland und der Schweiz; eigene Online-Produkte und Verlag' },
    ],
  },
  produkte: {
    titel: 'Produkte und Marken',
    text: 'Diese Angebote betreibt die Alpine Atlantic LLC selbst.',
    eintraege: [
      { name: 'Inventurklar', text: 'Inventur-App für kleine Produktions- und Lagerbetriebe', href: 'https://inventurklar.com' },
      { name: 'VPU-Vorbereitung', text: 'Vorbereitung auf die verkehrspsychologische Untersuchung in Österreich', href: 'https://vpu-vorbereitung.com' },
      { name: 'MPU-Sicher', text: 'Vorbereitung auf die MPU in Deutschland, mit KI-Übungsgespräch', href: 'https://mpu-sicher.com' },
      { name: 'Pilotentest-Vorbereitung', text: 'Training für den DLR-Test angehender Pilotinnen und Piloten', href: 'https://pilotentest-vorbereitung.com' },
      { name: 'Drohnenklar', text: 'Lernplattform für den EU-Drohnenführerschein A1/A3 und A2', href: 'https://drohnenklar.com' },
      { name: 'Schadensbörse', text: 'Verbraucher-Ratgeber und kostenlose Vorlagen für Österreich', href: 'https://www.schadensboerse.at' },
      { name: 'Beet & Wasser', text: 'Magazin für Hochbeete und Gartenbewässerung', href: 'https://beetundwasser.de' },
      { name: 'Alpine Atlantic Publishing', text: 'Sachbücher, Fachbücher und Romane von Ambrosius Schmidt', href: '/buecher' },
    ],
  },
  liste: { titel: 'Pressemitteilungen', mehr: 'Weiterlesen' },
  material: {
    titel: 'Logo und Bildmaterial',
    text: 'Logo und Porträt dürfen für die Berichterstattung über die Alpine Atlantic LLC verwendet werden.',
    dateien: [
      { label: 'Logo (SVG)', href: '/assets/logo.svg?v=3' },
      { label: 'Logo (PNG, 512 × 512)', href: '/assets/icon-512.png?v=3' },
      { label: 'Porträt Ambrosius Schmidt (JPG)', href: '/assets/ambrosius-portrait-quadrat.jpg' },
    ],
  },
  meldung: {
    pathCurrent: 'Pressemitteilung',
    kontaktTitel: 'Pressekontakt',
    linksTitel: 'Weiterführende Links',
    zurueck: 'Alle Pressemitteilungen',
  },
  waText: 'Hallo! Ich habe eine Presseanfrage.',
};

export const mitteilungen: Mitteilung[] = [
  {
    // Text vom User am 11.12.2026 geliefert (inkl. Zitat), nur in Abschnitte gegliedert und verlinkt.
    slug: 'vpu-vorbereitung-uebungen-tuerkisch-bks-englisch',
    datum: '2026-12-11',
    ort: 'Albuquerque',
    marke: 'VPU-Vorbereitung Österreich',
    titel: 'VPU-Vorbereitung Österreich: Übungen für die Computertests jetzt auch auf Türkisch, Bosnisch/Kroatisch/Serbisch und Englisch',
    seitentitel: 'VPU-Übungen jetzt auf Türkisch, BKS und Englisch',
    vorspann:
      'VPU-Vorbereitung Österreich hat den Übungsbereich seines Online-Trainings für die verkehrspsychologische Untersuchung (VPU) erweitert: Seit 9. Dezember 2026 lässt sich die Oberfläche von Deutsch auf Türkisch, Bosnisch/Kroatisch/Serbisch und Englisch umschalten.',
    abschnitte: [
      {
        titel: 'Was die VPU ist',
        absaetze: [
          'Die VPU ordnet in Österreich die Führerscheinbehörde an, häufig nach einem Entzug wegen Alkohol oder Drogen am Steuer. Sie besteht aus Leistungstests am Computer und einem Gespräch mit einer Verkehrspsychologin oder einem Verkehrspsychologen. Mit der deutschen MPU ist sie nicht gleichzusetzen.',
        ],
      },
      {
        titel: 'Was übersetzt ist',
        absaetze: [
          'Übersetzt sind die Anleitungen, Rückmeldungen und Auswertungen der elf Übungen zu den Aufgabenarten der Computertests. „Die Aufgaben selbst kommen fast ohne Sprache aus. Aber wer die Anleitung nicht sicher versteht, verliert beim Üben Zeit, die er für Reaktion und Konzentration braucht“, sagt Gründer Ambrosius Schmidt.',
          'Nicht alles ist übersetzt: Website, Bestellformular und E-Mails bleiben deutsch. Auch das Gesprächstraining mit der KI-Gutachterin läuft auf Deutsch; im Fragen-Trainer steht die deutsche Frage, die Übersetzung daneben in Klammern.',
        ],
      },
      {
        titel: 'Preis und Zugang',
        absaetze: [
          [
            'Der Zugang zum Übungsbereich kostet 69 € für sieben Tage oder 180 € für sechs Monate. Einstiegsseiten in den drei Sprachen sind über ',
            { text: 'vpu-vorbereitung.com', href: 'https://vpu-vorbereitung.com', external: true },
            ' erreichbar.',
          ],
        ],
      },
    ],
    ueber: {
      titel: 'Über VPU-Vorbereitung Österreich',
      text: [
        { text: 'VPU-Vorbereitung Österreich', href: 'https://vpu-vorbereitung.com', external: true },
        ' ist ein Angebot der Alpine Atlantic LLC und keine ermächtigte verkehrspsychologische Untersuchungsstelle. Die Übungen sind eigene Nachbildungen der Aufgabenarten; ein Untersuchungsergebnis wird nicht zugesagt.',
      ],
    },
    links: [
      { label: 'VPU-Vorbereitung Österreich', href: 'https://vpu-vorbereitung.com' },
      { label: 'Türkçe: VPU hazırlığı', href: 'https://vpu-vorbereitung.com/tr/' },
      { label: 'Bosanski/Hrvatski/Srpski: priprema za VPU', href: 'https://vpu-vorbereitung.com/bks/' },
      { label: 'English: VPU preparation', href: 'https://vpu-vorbereitung.com/en/' },
    ],
  },
  {
    slug: 'inventurklar-gratis-rechner-lager-inventur',
    datum: '2026-12-11',
    ort: 'Albuquerque',
    marke: 'Inventurklar',
    titel: 'Inventurklar stellt kostenlose Rechner für Lager und Inventur online',
    seitentitel: 'Inventurklar: Gratis-Rechner für Lager und Inventur',
    vorspann:
      'Die Inventur-App Inventurklar bietet seit dem 10. Dezember 2026 vier kostenlose Lagerrechner und einen Generator für QR-Code-Etiketten an. Alles läuft im Browser, ohne Anmeldung. Die Eingaben werden weder gesendet noch gespeichert.',
    abschnitte: [
      {
        absaetze: [
          [
            'Wer zum Jahresende Inventur macht oder seinen Einkauf plant, rechnet mit wenigen, immer gleichen Kennzahlen. Inventurklar hat dafür vier Rechner unter ',
            { text: 'inventurklar.com/rechner', href: 'https://inventurklar.com/rechner', external: true },
            ' veröffentlicht. Jeder Rechner zeigt neben dem Ergebnis auch den Rechenweg, damit sich das Ergebnis nachvollziehen und in eigene Unterlagen übernehmen lässt.',
          ],
        ],
      },
      {
        titel: 'Die vier Rechner',
        absaetze: [],
        liste: [
          [{ text: 'Meldebestand:' }, ' aus Tagesverbrauch, Lieferzeit und einem Puffer, wahlweise als Sicherheitszeit oder Sicherheitsbestand.'],
          [{ text: 'Lagerkennzahlen:' }, ' Umschlagshäufigkeit, durchschnittliche Lagerdauer, Lagerzinssatz und Lagerzinsen aus Anfangs- und Endbestand, Wareneinsatz und Jahreszinssatz, mit 360 oder 365 Tagen.'],
          [{ text: 'Durchschnittlicher Lagerbestand:' }, ' aus zwei Werten, aus Quartals- oder Monatswerten oder als Planwert.'],
          [{ text: 'Optimale Bestellmenge:' }, ' aus Jahresbedarf, Kosten pro Bestellung, Einstandspreis und Lagerhaltungskostensatz.'],
        ],
      },
      {
        titel: 'QR-Code-Etiketten ohne eigene Software',
        absaetze: [
          [
            'Der Etiketten-Generator unter ',
            { text: 'inventurklar.com/qr-code-etiketten', href: 'https://inventurklar.com/qr-code-etiketten', external: true },
            ' macht aus einer Liste druckfertige Etiketten. Eine Zeile ergibt ein Etikett. Die Spalten lassen sich direkt aus Excel einfügen. Die erste Spalte landet im QR-Code und steht groß darüber. Zur Wahl stehen drei Papiere: ein A4-Bogen mit 24 Etiketten, eine Rolle mit 62 × 40 mm und eine Rolle mit 100 × 60 mm. Auf einem angebrochenen A4-Bogen lassen sich bereits benutzte Plätze überspringen.',
          ],
        ],
      },
      {
        titel: 'Inventurliste als Excel-Vorlage',
        absaetze: [
          [
            'Dazu gibt es weiterhin eine kostenlose Inventurliste als Excel-Datei mit Spalten für Artikel, Lagerort, Soll, Ist und Differenz. Sie steht im ',
            { text: 'Ratgeber zur Inventurliste', href: 'https://inventurklar.com/ratgeber/inventurliste-vorlage', external: true },
            '.',
          ],
        ],
      },
      {
        titel: 'Die App dahinter',
        absaetze: [
          'Die Rechner gehören zu Inventurklar, einer Inventur-App im Browser für kleine Produktions- und Lagerbetriebe. Betriebe laden dort ihre Excel-Liste hoch, kleben QR-Etiketten auf Material oder Regal und zählen mit der Handykamera. Liste und Protokoll gehen am Ende als Excel-Datei zurück ins Büro. Der Test läuft 14 Tage ohne Zahlungsdaten. Danach kostet das Abo 29 Euro im Monat oder 290 Euro im Jahr für den ganzen Betrieb.',
        ],
      },
    ],
    ueber: {
      titel: 'Über Inventurklar',
      text: [
        'Inventurklar ist eine Inventur-App für kleine Produktions- und Lagerbetriebe im deutschsprachigen Raum und seit November 2026 erhältlich. Betreiber ist die Alpine Atlantic LLC mit Sitz in Albuquerque, New Mexico (USA). Weitere Informationen: ',
        { text: 'inventurklar.com', href: 'https://inventurklar.com', external: true },
      ],
    },
    links: [
      { label: 'Übersicht der Gratis-Tools', href: 'https://inventurklar.com/rechner' },
      { label: 'Meldebestand-Rechner', href: 'https://inventurklar.com/rechner/meldebestand' },
      { label: 'Lagerkennzahlen-Rechner', href: 'https://inventurklar.com/rechner/lagerkennzahlen' },
      { label: 'Optimale Bestellmenge', href: 'https://inventurklar.com/rechner/optimale-bestellmenge' },
      { label: 'QR-Code-Etiketten', href: 'https://inventurklar.com/qr-code-etiketten' },
    ],
  },
];

/** „11. Dezember 2026“ */
export function datumLang(iso: string): string {
  const monate = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  const [j, m, t] = iso.split('-').map(Number);
  return `${t}. ${monate[m - 1]} ${j}`;
}
