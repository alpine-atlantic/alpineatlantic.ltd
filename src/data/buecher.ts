/**
 * Autorenseite /buecher – alle veröffentlichten Titel von Ambrosius Schmidt bei Alpine Atlantic Publishing.
 * Daten aus den Buchprojekten (kdp-metadaten.md/kdp-eintraege.md, ASIN-Liste), Stand 10.12.2026.
 * „Unter Wasser bleibt die Frage“ am 10.12.2026 nachgetragen (laut User live, ASINs unbekannt, Monat unbekannt).
 * „Drohnenführerschein 2027“ am 14.12.2026 nachgetragen (erschienen 13.12.2026; Kindle-ASIN noch offen).
 * Nicht aufgenommen: „Der Pflegegrad-Kompass“ (Januar 2027)
 * und Titel unter Pseudonym.
 * Kurztexte bewusst nüchtern: Bei Büchern über reale Personen keine Vorwürfe im Teaser, dafür der Hinweis zur
 * Unschuldsvermutung über der Gruppe. Cover: public/assets/buecher/<slug>-360|720.webp
 * (alpine-atlantic-seo/buecher_cover.py). Titel ohne notierte ASIN verlinken das Autorenprofil.
 */
import { site } from './site';

export interface Buch {
  slug: string;
  titel: string;
  untertitel: string;
  gattung: string;
  text: string;
  /** Erscheinungsmonat JJJJ-MM */
  erschienen: string;
  /** Coverseitenverhältnis Höhe/Breite in Pixeln der 360er-Fassung */
  hoehe: number;
  isbn?: string;
  /** amazon.de-Produktseiten; fehlt beides, führt der Knopf zum Autorenprofil */
  taschenbuch?: string;
  kindle?: string;
  /** Eine ASIN, deren Format nicht notiert ist */
  amazon?: string;
}

export interface Gruppe {
  id: string;
  titel: string;
  text?: string;
  hinweis?: string;
  buecher: Buch[];
}

export const buecherSeite = {
  path: '/buecher',
  title: 'Bücher von Ambrosius Schmidt | Alpine Atlantic Publishing',
  description:
    'Sachbücher, Fachbücher, Ratgeber und Romane von Ambrosius Schmidt bei Alpine Atlantic Publishing: 19 Titel als Taschenbuch und Kindle-E-Book bei Amazon.',
  pathline: { links: [{ label: 'Unternehmen', href: '/#ueber-uns' }], current: 'Bücher' },
  hero: {
    kicker: 'Alpine Atlantic Publishing',
    title: 'Bücher von Ambrosius Schmidt',
    lead: 'Unter dem Verlagsnamen Alpine Atlantic Publishing erscheinen seit 2026 Sachbücher, Fachbücher, Ratgeber und Romane – als Taschenbuch und als Kindle-E-Book bei Amazon.',
  },
  profil: { label: 'Autorenprofil bei Amazon', href: site.amazonAuthor },
  verlag: {
    titel: 'Über den Verlag',
    absaetze: [
      'Alpine Atlantic Publishing ist der Verlagsname der Alpine Atlantic LLC. Hier erscheinen die Bücher von Ambrosius Schmidt – vom Fachbuch über die Arbeit mit KI-Agenten bis zu Fällen aus Wirtschaft und Zeitgeschichte, Rechtsratgebern, Geschichte zum Anfassen und zwei Romanen.',
      'Die Sachbücher stützen sich auf Akten, Register, Gerichtsentscheidungen und Fachliteratur und erzählen daraus verständlich und ohne Spekulation.',
    ],
    grundsatz: 'Jede Zahl braucht eine Quelle, jede Behauptung einen Beleg – und was offen ist, wird als offen benannt.',
    fakten: [
      { label: 'Verlag', value: 'Alpine Atlantic Publishing, ein Imprint der Alpine Atlantic LLC' },
      { label: 'Sitz', value: 'Albuquerque, New Mexico, USA' },
      { label: 'Formate', value: 'Taschenbuch und Kindle-E-Book' },
      { label: 'Sprache', value: 'Deutsch' },
    ],
  },
  links: {
    taschenbuch: 'Taschenbuch',
    kindle: 'Kindle',
    amazon: 'Bei Amazon',
    profil: 'Im Autorenprofil',
    isbn: 'ISBN',
  },
  abschluss: {
    titel: 'Alle Titel auf einen Blick',
    text: 'Neue Bücher erscheinen zuerst im Autorenprofil bei Amazon. Fragen zu den Büchern beantworten wir gern per E-Mail.',
    mailSubject: 'Anfrage zu Ihren Büchern',
  },
  waText: 'Hallo! Ich habe eine Frage zu Ihren Büchern.',
};

const dp = (asin: string) => `https://www.amazon.de/dp/${asin}`;

export const buchGruppen: Gruppe[] = [
  {
    id: 'fachbuecher',
    titel: 'Fachbücher und Ratgeber',
    text: 'Praxiswissen für konkrete Aufgaben – von der Softwareentwicklung mit KI über den Drohnenführerschein bis zum Nachlass.',
    buecher: [
      {
        slug: 'claude-code-ernstfall',
        titel: 'Claude Code im Ernstfall',
        untertitel: 'Mit Claude Code und Claude Design vom ersten Prompt zum fertigen Produkt',
        gattung: 'Fachbuch',
        text: 'Ein vollständiges Softwarevorhaben, Schritt für Schritt mit KI-Agenten umgesetzt – für Entwicklerinnen und Entwickler, die mehr wollen als Einsteigertipps.',
        erschienen: '2026-10',
        hoehe: 514,
        isbn: '9798166086129',
        taschenbuch: dp('B0HPMG7MQ4'),
        kindle: dp('B0H6YDJJLL'),
      },
      {
        slug: 'null-prozent-steuern',
        titel: 'Null Prozent Steuern?',
        untertitel: 'Zypern Ltd und US-LLC für Gründer aus Deutschland und Österreich',
        gattung: 'Ratgeber',
        text: 'Was mit einer Firma im Ausland legal funktioniert, wo die Fallen liegen und was der Wegzug kostet – am Gesetz geprüft. Keine Steuer- oder Rechtsberatung im Einzelfall.',
        erschienen: '2026-12',
        hoehe: 576,
        isbn: '9798148879558',
        amazon: dp('B0HV1Z3QS6'),
      },
      {
        slug: 'drohnenfuehrerschein-2027',
        titel: 'Drohnenführerschein 2027',
        untertitel: 'A1/A3 und A2 beim ersten Versuch bestehen: Regeln, Lufträume und 150 Prüfungsfragen mit Erklärungen',
        gattung: 'Ratgeber',
        text: 'Registrierung, Lufträume und Prüfungsstoff für den Kompetenznachweis A1/A3 und das Fernpiloten-Zeugnis A2 – jede Regel mit Fundstelle, dazu ein Kapitel zu Österreich und der Schweiz.',
        erschienen: '2026-12',
        hoehe: 576,
        isbn: '9798151900232',
        taschenbuch: dp('B0HVY24SHB'),
      },
      {
        slug: 'vpu-oesterreich',
        titel: 'Die VPU in Österreich bestehen',
        untertitel: 'Verkehrspsychologische Untersuchung nach dem Führerscheinentzug',
        gattung: 'Ratgeber',
        text: 'Ablauf, Tests und Gespräch der verkehrspsychologischen Untersuchung – und wie man sich ehrlich darauf vorbereitet.',
        erschienen: '2026-11',
        hoehe: 576,
        isbn: '9798141521713',
        amazon: dp('B0HR6759F7'),
      },
      {
        slug: 'digitaler-nachlass',
        titel: 'Digitaler Nachlass für Angehörige',
        untertitel: 'Konten entsperren, Daten sichern, Fristen einhalten – das Handbuch für den Ernstfall',
        gattung: 'Ratgeber',
        text: 'Was Angehörige mit Handyvertrag, E-Mail, Cloud und Onlinekonten tun sollten – und in welcher Reihenfolge. Keine Rechtsberatung im Einzelfall.',
        erschienen: '2026-10',
        hoehe: 576,
        isbn: '9798163449361',
        taschenbuch: dp('B0HNHK587C'),
        kindle: dp('B0HNHF8MCJ'),
      },
    ],
  },
  {
    id: 'wirtschaft-zeitgeschichte',
    titel: 'Wirtschaft und Zeitgeschichte',
    text: 'Große Fälle, aus öffentlichen Quellen nachgezeichnet.',
    hinweis: 'Für alle Personen, die nicht rechtskräftig verurteilt sind, gilt die Unschuldsvermutung. Keines dieser Bücher ist eine Anlageberatung.',
    buecher: [
      {
        slug: 'wirecard-luege',
        titel: 'Die Wirecard-Lüge',
        untertitel: 'Aufstieg und Fall des größten Finanzbetrugs der deutschen Geschichte',
        gattung: 'Sachbuch',
        text: 'Wie ein Zahlungsdienstleister aus Aschheim in den DAX aufstieg und im Juni 2020 zusammenbrach – und warum es so lange niemand aufhielt.',
        erschienen: '2026-09',
        hoehe: 576,
        taschenbuch: dp('B0H5VP72H8'),
        kindle: dp('B0H5KDLZR1'),
      },
      {
        slug: 'akte-marsalek',
        titel: 'Die Akte Marsalek',
        untertitel: 'Wirecard, Moskau und ein Spionagenetz mitten in Europa',
        gattung: 'Sachbuch',
        text: 'Der frühere Wirecard-Vorstand Jan Marsalek und das Netzwerk, das nach seinem Verschwinden im Juni 2020 sichtbar wurde.',
        erschienen: '2026-11',
        hoehe: 576,
        isbn: '9798166797049',
      },
      {
        slug: 'vermoegen-niemandem',
        titel: 'Ein Vermögen, das niemandem gehört',
        untertitel: 'Österreichische Privatstiftungen, ihre Gläubiger und der Fall Signa',
        gattung: 'Sachbuch',
        text: 'Wie österreichische Privatstiftungen gebaut sind und was das für Gläubiger bedeutet – erklärt am Fall Signa.',
        erschienen: '2026-10',
        hoehe: 576,
        isbn: '9798162449362',
        taschenbuch: dp('B0HN2D5YYK'),
        kindle: dp('B0HN2LSRTD'),
      },
      {
        slug: 'akte-blackrock',
        titel: 'Die Akte BlackRock',
        untertitel: 'Larry Fink, Friedrich Merz und die Macht über unser Geld',
        gattung: 'Sachbuch',
        text: 'Kein Unternehmen verwaltet mehr fremdes Geld als BlackRock. Das Buch zeigt, wie der Vermögensverwalter arbeitet und wo er die Politik berührt.',
        erschienen: '2026-11',
        hoehe: 576,
        isbn: '9798145592047',
      },
      {
        slug: 'epstein-files',
        titel: 'Die deutschen Spuren in den Epstein-Files',
        untertitel: 'Der Fall Michele, die Rekrutierer und das Schweigen der Behörden',
        gattung: 'Sachbuch',
        text: 'Was die im Januar 2026 veröffentlichten Ermittlungsakten zu Jeffrey Epstein über Bezüge nach Deutschland enthalten – und was sie nicht belegen.',
        erschienen: '2026-09',
        hoehe: 576,
        isbn: '9798171539573',
        taschenbuch: dp('B0HHN2DGC4'),
        kindle: dp('B0HJCYJXPL'),
      },
    ],
  },
  {
    id: 'geschichte-wissen',
    titel: 'Geschichte, Recht und Wissen',
    text: 'Sachbücher über Dinge, bei denen sich ein zweiter Blick lohnt.',
    buecher: [
      {
        slug: 'ein-tag-fuenf-leben',
        titel: 'Ein Tag, fünf Leben',
        untertitel: 'Alltag im Mittelalter: Nürnberg an einem Samstag im Oktober 1493',
        gattung: 'Sachbuch',
        text: 'Ein Lohntag in Nürnberg, erzählt aus der Sicht von fünf Menschen aus verschiedenen Schichten – mit Quellenkästen, die zeigen, woher das Wissen stammt.',
        erschienen: '2026-10',
        hoehe: 576,
        taschenbuch: dp('B0HKGG6NB2'),
        kindle: dp('B0HLLD8RBN'),
      },
      {
        slug: 'unter-wasser-frage',
        titel: 'Unter Wasser bleibt die Frage',
        untertitel: 'Rungholt, Vineta, Vasa und andere versunkene Orte – was die Unterwasserarchäologie wirklich weiß',
        gattung: 'Sachbuch',
        text: 'Neun Fälle der Unterwasserarchäologie, von Uluburun bis Doggerland – und bei jedem die Frage, wie aus einem Fund eine Aussage wird.',
        erschienen: '2026',
        hoehe: 576,
      },
      {
        slug: 'muenze-geschichte-geld',
        titel: 'Was eine Münze erzählen kann',
        untertitel: 'Zwölf Gegenstände aus der Geschichte des Geldes',
        gattung: 'Sachbuch',
        text: 'Vom Schuldschein aus Ton bis zur Inflation von 1923: zwölf Gegenstände erzählen die Geschichte des Geldes, getrennt nach Belegtem und Erzähltem.',
        erschienen: '2026-10',
        hoehe: 576,
        isbn: '9798160048598',
        taschenbuch: dp('B0HLYG96SJ'),
        kindle: dp('B0HLYDQZR2'),
      },
      {
        slug: 'botschaften-doppelter-boden',
        titel: 'Botschaften mit doppeltem Boden',
        untertitel: 'Die Geschichte geheimer Zeichen zum Mitentschlüsseln',
        gattung: 'Sachbuch',
        text: 'Die Geschichte der Verschlüsselung von Caesar bis zur Enigma – mit 39 Rätseln zum Selberlösen.',
        erschienen: '2026-10',
        hoehe: 576,
        isbn: '9798178155264',
        taschenbuch: dp('B0HLMHSZX3'),
        kindle: dp('B0HLMJ5347'),
      },
      {
        slug: 'ueber-uns-wird-es-eng',
        titel: 'Über uns wird es eng',
        untertitel: 'Satelliten, Weltraumschrott und der Streit um die Umlaufbahn',
        gattung: 'Sachbuch',
        text: 'Wie es im Orbit eng wurde – erzählt an zwölf realen Ereignissen von 1957 bis heute.',
        erschienen: '2026-10',
        hoehe: 576,
        isbn: '9798160042138',
        taschenbuch: dp('B0HLYL89G3'),
        kindle: dp('B0HLYJ3ZZ9'),
      },
      {
        slug: 'pilz-und-gesetz',
        titel: 'Der Pilz und das Gesetz',
        untertitel: 'Naturgeschichte, Kultur und Recht der Psilocybin-Pilze',
        gattung: 'Sachbuch',
        text: 'Ein Pilz zwischen Weide, Strafrecht und Therapieforschung. Keine Anleitung, keine Verharmlosung.',
        erschienen: '2026-09',
        hoehe: 540,
      },
      {
        slug: 'aszendent-berechnen',
        titel: 'Den Aszendenten berechnen',
        untertitel: 'Wie ein Geburtshoroskop wirklich entsteht – und was die Tradition daraus liest',
        gattung: 'Sachbuch',
        text: 'Ein Rechenbuch, kein Deutungsbuch: wie man den Aszendenten mit wenigen Zahlen selbst berechnet.',
        erschienen: '2026-10',
        hoehe: 576,
        isbn: '9798164881481',
        taschenbuch: dp('B0HP7MN4PM'),
        kindle: dp('B0HP7GZGBQ'),
      },
    ],
  },
  {
    id: 'romane',
    titel: 'Romane',
    buecher: [
      {
        slug: 'schwarzstart',
        titel: 'Schwarzstart',
        untertitel: 'Wenn Europa der Strom ausgeht',
        gattung: 'Thriller',
        text: '49,971 Hertz – eine Zahl, die niemand beachtet. Eine Wiener Netzleitwarte kämpft sechs Tage gegen einen Blackout in Österreich und Süddeutschland.',
        erschienen: '2026-10',
        hoehe: 576,
        isbn: '9798161491768',
        taschenbuch: dp('B0HMN7DJ4Q'),
        kindle: dp('B0HMMSZTLG'),
      },
      {
        slug: 'parzelle-17-schweigt',
        titel: 'Parzelle 17 schweigt',
        untertitel: 'Ein Kleingarten-Krimi',
        gattung: 'Krimi',
        text: 'Eine frisch pensionierte Straßenbahnfahrerin übernimmt in Leipzig die Parzelle eines Toten – und liest aus seinen Saatkalendern mehr heraus, als manchen lieb ist.',
        erschienen: '2026-10',
        hoehe: 576,
        isbn: '9798178068373',
        taschenbuch: dp('B0HLLHPF4F'),
        kindle: dp('B0HLL6Q4HB'),
      },
    ],
  },
];

export const alleBuecher = buchGruppen.flatMap((g) => g.buecher);
