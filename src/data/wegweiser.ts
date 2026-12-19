/**
 * Startseite: Wegweiser „Was liegt gerade an?“, Abrechnungsmodelle und Hinweiskästen auf die kostenlosen Werkzeuge
 * (Dezember 2026, Anregung organon-is.de, eigene Texte).
 * Alle Aussagen zu Preisen und Leistungen stammen aus den Leistungsseiten – bei Änderungen dort hier mitziehen.
 */
import type { Link } from './types';

export interface Anliegen {
  /** Auswahlknopf: die Lage aus Sicht des Besuchers */
  frage: string;
  titel: string;
  text: string;
  /** Kurzzeile zur Abrechnung, verweist auf den Abschnitt #preise */
  abrechnung: string;
  links: Link[];
  /** Bei Stillstand zusätzlich den Anrufknopf zeigen */
  telefon?: boolean;
}

export const wegweiser = {
  legende: 'Ihre Lage',
  empfehlung: 'Unsere Empfehlung',
  abrechnungLabel: 'Abrechnung',
  termin: 'Erstgespräch vereinbaren',
  anrufen: 'Sofort anrufen',
  anliegen: [
    {
      frage: 'Die Anlage steht, die Steuerung meldet einen Fehler',
      titel: 'Fehlersuche per Fernzugriff – rund um die Uhr',
      text: 'Über einen gesicherten Fernwartungszugang schauen wir meist noch am selben Tag online auf Ihre Steuerung, sonst kommen wir vor Ort. Bei Stillstand erreichbar rund um die Uhr, auch am Wochenende.',
      abrechnung: 'Nach Aufwand, Stundensatz vor dem Einsatz',
      links: [{ label: 'SPS-Fehlersuche', href: '/sps-fehlersuche' }],
      telefon: true,
    },
    {
      frage: 'Eine Maschine braucht ein neues oder erweitertes Programm',
      titel: 'SPS-Programmierung mit vollständiger Übergabe',
      text: 'Neuentwicklung, Erweiterung einer bestehenden Anlage oder Nachdokumentation – nach Ihrem Programmierstandard. Am Ende bekommen Sie vollständige Projektdateien ohne geschützte Bausteine.',
      abrechnung: 'Festpreis nach Analyse',
      links: [
        { label: 'SPS-Programmierung', href: '/sps-programmierung' },
        { label: 'Maschinen- & Anlagenbau', href: '/branchen/maschinen-anlagenbau' },
      ],
    },
    {
      frage: 'Uns fehlt ein SPS-Programmierer',
      titel: 'Steuerungsaufgaben auf Zeit',
      text: 'Ist der eigene Programmierer ausgelastet oder die Stelle unbesetzt, springen wir ein – kurzfristig, per Fernzugriff oder vor Ort.',
      abrechnung: 'Festpreis für abgegrenzte Pakete, sonst nach Aufwand',
      links: [{ label: 'Externer SPS-Programmierer', href: '/sps-programmierer' }],
    },
    {
      frage: 'Unsere Website bringt keine Anfragen',
      titel: 'Gefunden werden – bei Google und in KI-Antworten',
      text: 'Wir prüfen mit echten Suchdaten, wonach Ihre Kunden suchen und warum Ihre Seite dabei fehlt. Dann verbessern wir Technik und Inhalte gezielt – oder bauen eine neue Website, die Sie erst nach Fertigstellung bezahlen.',
      abrechnung: 'Festpreis nach Erstgespräch',
      links: [
        { label: 'SEO, GEO & Backlinks', href: '/webentwicklung#seo' },
        { label: 'Website, Shop, CRM & App', href: '/webentwicklung' },
      ],
    },
    {
      frage: 'Der Online-Shop klemmt oder Shopware 5 läuft aus',
      titel: 'Shopware 6: neu, umgezogen, angebunden',
      text: 'Wir ziehen Shopware-5-Shops um, verbinden den Shop mit Warenwirtschaft und Zahlungsanbietern und kümmern uns danach um Updates und Betrieb – mit einem Ansprechpartner.',
      abrechnung: 'Festpreis nach kurzer Bestandsaufnahme',
      links: [
        { label: 'Shopware', href: '/shopware' },
        { label: 'Serverwartung', href: '/serverwartung' },
      ],
    },
    {
      frage: 'Zu viel Handarbeit mit Angeboten, Rechnungen und E-Mails',
      titel: 'Routinearbeit automatisieren',
      text: 'Wir sehen uns an, wo in Ihrem Betrieb Zeit verloren geht, und automatisieren diese Schritte mit Ihren gewohnten Werkzeugen – mit KI, wo sie hilft. Welche Daten ein KI-Dienst überhaupt sieht, legen wir gemeinsam fest.',
      abrechnung: 'Festpreis nach Erstgespräch',
      links: [{ label: 'KI-Automatisierung', href: '/ki-automatisierung' }],
    },
    {
      frage: 'Um Server und Website kümmert sich niemand',
      titel: 'Wartung, bevor etwas ausfällt',
      text: 'Updates, Backups mit Wiederherstellungstest, Überwachung von Erreichbarkeit und Zertifikaten und ein monatlicher Bericht – verständlich, ohne Fachchinesisch.',
      abrechnung: 'Monatlicher Festpreis nach Bestandsaufnahme',
      links: [{ label: 'Serverwartung', href: '/serverwartung' }],
    },
    {
      frage: 'Wir wissen nicht, wie sicher unsere Website ist',
      titel: 'Erst selbst prüfen – kostenlos, in Sekunden',
      text: 'Unser Sicherheitscheck zeigt, wie es um Zertifikat, Verschlüsselung, Sicherheits-Header und DNS steht und ob Ihr Server schon quantensicher verbindet. Für Cookie-Banner, Impressum und Datenschutzerklärung gibt es den Website-Check.',
      abrechnung: 'Beide Checks kostenlos, Behebung zum Festpreis',
      links: [
        { label: 'Sicherheitscheck', href: '/sicherheitscheck' },
        { label: 'Website-Check', href: '/website-check' },
      ],
    },
  ] satisfies Anliegen[],
};

export interface Preismodell {
  name: string;
  kurz: string;
  zeilen: { label: string; wert: string }[];
  hinweis: string;
}

export const preismodelle = {
  modelle: [
    {
      name: 'Festpreis',
      kurz: 'Ergebnis zum vereinbarten Preis',
      zeilen: [
        { label: 'Passt, wenn', wert: 'Ziel und Umfang sich vorab beschreiben lassen' },
        { label: 'Vorab vereinbart', wert: 'Preis, Umfang und Zeitplan, schriftlich – keine Nachträge ohne Ihr Ja' },
        { label: 'Zum Beispiel', wert: 'Website, Online-Shop, SPS-Programm, KI-Automatisierung, Nachdokumentation' },
      ],
      hinweis: 'Websites bezahlen Sie auf Wunsch erst nach Fertigstellung.',
    },
    {
      name: 'Nach Aufwand',
      kurz: 'Stundensatz, vorab genannt',
      zeilen: [
        { label: 'Passt, wenn', wert: 'noch offen ist, wo der Fehler steckt oder wie viel zu tun ist' },
        { label: 'Vorab vereinbart', wert: 'der Stundensatz, schriftlich; nach der ersten Analyse sagen wir, wie lange es voraussichtlich dauert' },
        { label: 'Zum Beispiel', wert: 'SPS-Fehlersuche, laufende Unterstützung Ihres Teams' },
      ],
      hinweis: 'Per Fernzugriff entfallen Anfahrt und Reisezeit.',
    },
    {
      name: 'Monatlicher Festpreis',
      kurz: 'Betrieb und Wartung',
      zeilen: [
        { label: 'Passt, wenn', wert: 'Server, Shop oder Website dauerhaft gepflegt und überwacht werden sollen' },
        { label: 'Vorab vereinbart', wert: 'Leistungsumfang, Reaktionszeit und Monatspreis, schriftlich' },
        { label: 'Zum Beispiel', wert: 'Serverwartung mit Updates, Backups, Überwachung und Notfallhilfe' },
      ],
      hinweis: 'Mit monatlichem Bericht, was eingespielt wurde und was aufgefallen ist.',
    },
  ] satisfies Preismodell[],
  fuss: 'Welches Modell passt, klären wir im kostenlosen Erstgespräch.',
  termin: 'Erstgespräch vereinbaren',
};

export interface Hinweis {
  tag: string;
  titel: string;
  text: string;
  link: Link;
}

/** Hinweiskästen auf die kostenlosen Werkzeuge (Startseite unter den Leistungen, Unterseiten per Baustein „hinweis“). */
export const hinweise = {
  sicherheitscheck: {
    tag: 'Kostenlos · ohne Anmeldung',
    titel: 'Wie sicher ist Ihre Website?',
    text: 'Zertifikat, Verschlüsselung, Sicherheits-Header und DNS: Unser Sicherheitscheck zeigt das Ergebnis in wenigen Sekunden.',
    link: { label: 'Website prüfen', href: '/sicherheitscheck' },
  },
  websiteCheck: {
    tag: 'Kostenlos · unverbindlich',
    titel: 'Rechtliche Stolperfallen finden',
    text: 'Cookie-Banner, Impressum, Datenschutzerklärung und Widerrufsbelehrung: Wir prüfen Ihre Website auf typische Fehler und schicken Ihnen eine verständliche Mängelliste.',
    link: { label: 'Website-Check anfordern', href: '/website-check' },
  },
} satisfies Record<string, Hinweis>;

export type HinweisId = keyof typeof hinweise;
