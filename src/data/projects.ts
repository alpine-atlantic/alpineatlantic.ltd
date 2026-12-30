/** Referenzprojekte. Die Nummerierung („Projekt 01“ …) entsteht automatisch aus der Reihenfolge. */
import type { Image, Link, Rich } from './types';

export const projectLabel = 'Projekt';
/** Bei eigenen Produkten und Projekten heißt es „Bereich“ und „Umfang“ statt „Branche“ und „Leistung“ – es gibt keinen Auftraggeber. */
export const factLabels = { branche: 'Branche', leistung: 'Leistung', website: 'Website', eigenBranche: 'Bereich', eigenLeistung: 'Umfang' };

/** Kennzeichnung auf der Karte. „kunde“ nur setzen, wenn der Auftrag belegt ist; ohne Angabe erscheint keine Kennzeichnung. */
export type ProjektArt = 'produkt' | 'projekt' | 'kunde';
export const projektArten: Record<ProjektArt, string> = { produkt: 'Eigenes Produkt', projekt: 'Eigenes Projekt', kunde: 'Kundenprojekt' };

export interface Project {
  title: string;
  art?: ProjektArt;
  text: Rich;
  /** Fakten unter dem Text; entfallen bei Kurzverweisen auf die Fallstudie. */
  branche?: string;
  leistung?: string;
  website?: { label: string; href: string };
  /** Ohne Bild erscheint das Projekt als schmaler Verweis über die ganze Breite (z. B. wenn es oben schon als Fallstudie steht). */
  image?: Image;
  /** Zusätzlicher Link unter den Fakten, z. B. zur Fallstudie */
  verweis?: Link;
}

/** Projektbilder liegen als name.webp (1400 px) und name-800.webp (800 px) vor; sizes entspricht der echten Kartenbreite. */
function screenshot(name: string, alt: string): Image {
  return {
    src: `/assets/${name}.webp`,
    srcset: `/assets/${name}-800.webp 800w, /assets/${name}.webp 1400w`,
    sizes: '(min-width: 1200px) 528px, (min-width: 1000px) 44vw, 92vw', // zwei Spalten ab ~1000 px, max. 528 px breit
    alt,
    width: 1400,
    height: 875,
    loading: 'lazy',
    decoding: 'async',
  };
}

/** So viele Projekte sind sofort sichtbar – die für Industrie und Mittelstand wichtigsten zuerst. Der Rest steckt in <details>. */
export const projekteVorne = 3;
export const projekteMehr = { zeigen: 'Alle Projekte anzeigen', ausblenden: 'Weniger Projekte anzeigen' };

export const projects: Project[] = [
  {
    title: 'Inventurklar',
    art: 'produkt',
    text: 'Unsere eigene Inventur-App für Produktions- und Lagerbetriebe: Etikett aufs Material kleben, mit dem Handy scannen, gezählte Menge eintragen. Die Bestandsliste zeigt, was da sein soll, was gezählt wurde und wo es abweicht. Listen kommen aus Excel und gehen als Excel-Datei mit Protokoll zurück ins Büro.',
    branche: 'Handwerk, Produktion, Lager',
    leistung: 'Web-App im Abo, Etikettendruck, Excel-Import und -Export',
    website: { label: 'inventurklar.com', href: 'https://inventurklar.com' },
    image: screenshot('projekt-inventurklar-2026-12', 'Startseite der Inventur-App Inventurklar mit Beispiel einer Bestandsliste'),
  },
  // TODO INHALT: anonymisierte Industrie-Referenz (SPS/Steuerungstechnik) – Karte einkommentieren, sobald Text und Bild freigegeben sind.
  // Die englische Fassung (src/data/en/projects.ts) braucht dann an derselben Stelle einen Eintrag.
  // {
  //   title: 'Industrie-Referenz (anonymisiert)',
  //   text: 'TODO INHALT: Anlage, Aufgabe, Ergebnis in zwei bis drei Sätzen.',
  //   branche: 'TODO INHALT: z. B. Maschinenbau',
  //   leistung: 'TODO INHALT: z. B. SPS-Programmierung, Inbetriebnahme',
  //   website: { label: 'TODO INHALT', href: '#' },
  //   image: screenshot('projekt-industrie-referenz', 'TODO INHALT: Bildbeschreibung'),
  // },
  {
    title: 'Prince Properties',
    art: 'kunde', // vom Geschäftsführer bestätigt am 29.12.2026
    text: 'Dreisprachige Website (Deutsch, Englisch, Thai) für eine Immobilienagentur in Pattaya: Objekte zum Kaufen und Mieten mit Fotos, Ratgeber für Käufer aus dem Ausland und Anfragen direkt an die Agentur.',
    branche: 'Immobilien, Thailand',
    leistung: 'Mehrsprachige Website, Server & Hosting',
    website: { label: 'prince.properties', href: 'https://www.prince.properties' },
    image: screenshot('projekt-prince-properties-2026', 'Startseite von Prince Properties mit nächtlichem Blick auf die Bucht von Pattaya'),
  },
  {
    title: 'Alpine Ride',
    art: 'kunde', // Fallstudie in vertrauen.ts, Nennung mit dem Inhaber abgesprochen
    text: 'Website, Fixpreis-Rechner und Onlinebuchung für einen Tiroler Transferdienst – Ausgangslage und Umsetzung stehen in der Fallstudie.',
    verweis: { label: 'Zur Fallstudie', href: '#fallstudie' },
  },
  {
    title: 'VPU-Vorbereitung',
    art: 'produkt',
    text: 'Unsere eigene Online-Trainingsplattform für die verkehrspsychologische Untersuchung in Österreich: Vorbereitung auf Gespräch und Computer-Leistungstests – 100 % online, mit interaktiven Übungen.',
    branche: 'Verkehrspsychologie, E-Learning',
    leistung: 'Website, Online-Training, Bezahlabwicklung',
    website: { label: 'vpu-vorbereitung.com', href: 'https://vpu-vorbereitung.com' },
    image: screenshot('projekt-vpu-2026-12', 'Startseite der Online-Plattform VPU-Vorbereitung mit Foto eines Testplatzes und Knopf für das kostenlose Erstgespräch'),
  },
  {
    title: 'Daniela MyVoice',
    art: 'kunde', // vom Geschäftsführer bestätigt am 29.12.2026
    text: 'Website für die Sprecherin Daniela Rüttinger: Sprachaufnahmen für Imagefilm, Werbespot, Erklärvideo und Hörbuch auf Deutsch und Englisch, Hörproben, eine eigene Seite für Live-Musik und ein Formular für ein kostenloses Demo. Neu gebaut statt Baukasten-Seite, Anfragen landen in einem eigenen Verwaltungsbereich.',
    branche: 'Sprecherin, Sprachaufnahmen',
    leistung: 'Website, Anfrageformular, Server & Hosting',
    website: { label: 'daniela-myvoice.com', href: 'https://daniela-myvoice.com/' },
    image: screenshot('projekt-daniela-myvoice-2026-12', 'Startseite von Daniela MyVoice mit Foto der Sprecherin am Studiomikrofon und Knopf für ein kostenloses Demo'),
  },
  {
    title: 'Beet & Wasser',
    art: 'projekt',
    text: 'Unser eigenes Hochbeet-Magazin für Balkon, Terrasse und kleine Gärten: Ratgeber zu Planen, Befüllen und Bewässern, Lexikon, Rezepte und ein Rechner für die nötige Füllmenge. Themen und Aufbau nach Suchdaten geplant.',
    branche: 'Garten, Online-Magazin',
    leistung: 'Website, Füllmengen-Rechner, SEO',
    website: { label: 'beetundwasser.de', href: 'https://beetundwasser.de' },
    image: screenshot('projekt-beetundwasser-2026-12', 'Startseite des Hochbeet-Magazins Beet & Wasser mit Illustration eines Gärtners, der ein Hochbeet gießt'),
  },
  {
    title: 'Schadensbörse',
    art: 'projekt',
    text: [
      'Unser eigener Verbraucher-Ratgeber für Deutschland mit über 100 Seiten zu Kündigungen, Schäden, Wohnen, Auto und Firmengründung, darunter eine Anleitung, wie man als Deutscher ',
      { text: 'eine US-LLC gründet', href: 'https://schadensboerse.de/us-llc-gruenden' },
      '. Statisch gebaut, mit Sofortsuche, Vorlagen und eigenem Kleinanzeigenmarkt.',
    ],
    branche: 'Verbraucher-Ratgeber',
    leistung: 'Website, Suchfunktion, Kleinanzeigen, SEO',
    website: { label: 'schadensboerse.de', href: 'https://schadensboerse.de/' },
    image: screenshot('projekt-schadensboerse-2026-12', 'Startseite des Verbraucher-Ratgebers Schadensbörse mit Knopf zum kostenlosen Kündigungsschreiben'),
  },
  {
    title: 'Mary Jane Austria',
    art: 'projekt', // vom Geschäftsführer bestätigt am 30.12.2026
    text: 'Journal für Cannabiskultur in Österreich: Lexikon, Ratgeber, Rezepte mit Speisehanf und rechtliche Themen – mit dem Archiv der Initiative für faire THC-Grenzwerte im Straßenverkehr.',
    branche: 'Online-Magazin, Cannabiskultur',
    leistung: 'Magazin-Website, SEO',
    website: { label: 'maryjaneaustria.at', href: 'https://maryjaneaustria.at' },
    image: screenshot('projekt-maryjane-2026-12', 'Startseite des Magazins Mary Jane Austria mit Zugängen zu Lexikon, Ratgebern, Rezepten und Recht'),
  },
];
