/** Gemeinsame Typen für alle Inhaltsdateien. */
import type { IconName } from '../lib/icons';
import type { FaqItem } from './faq';
import type { CheckId } from './checks';

export interface Image {
  src: string;
  srcset?: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
  loading?: 'lazy' | 'eager';
  fetchpriority?: 'high' | 'low' | 'auto';
  decoding?: 'async' | 'sync' | 'auto';
}

export interface Link {
  label: string;
  href: string;
  /** Öffnet in neuem Tab (target="_blank" rel="noopener"). */
  external?: boolean;
  ariaLabel?: string;
}

/** Fließtext mit wenigen Auszeichnungen: reiner Text, Links oder Hervorhebungen. */
export type RichPart = string | { text: string; href?: string; external?: boolean; strong?: boolean };
export type Rich = string | RichPart[];

/** Zahlengrafik zu KI-Übersichten und Klicks (components/KlickGrafik.astro). */
export interface KlickGrafikDaten {
  marke: string;
  titel: string;
  /** Aussagen mit Quelle; zusatz markiert z. B. einen zurückgezogenen Beitrag. */
  aussagen: { quelle: string; text: string; zusatz?: string }[];
  balkenTitel: string;
  /** Werte in Prozent; der größte Wert füllt die Spur ganz. */
  balken: { label: string; wert: number }[];
  quellen: Rich;
}

/** SPS-Referenz (components/SpsReferenz.astro). Nur echte, freigegebene Projekte; anonymisiert ohne `kunde`. */
export interface SpsReferenzDaten {
  /** Überzeile, z. B. Branche und Region */
  tag: string;
  titel: string;
  kunde?: string;
  /** Hersteller, Typ und Entwicklungsumgebung */
  steuerung: string;
  ausgangslage: string[];
  loesung: string[];
  ergebnis: string[];
  bild?: Image;
  anonym?: boolean;
}

/** Eintrag der Preisorientierung (components/Preisorientierung.astro). */
export interface PreisAb {
  leistung: string;
  /** Betrag in Euro */
  ab: number;
  /** Zusatz nach dem Betrag, z. B. „pro Monat“ */
  einheit?: string;
  /** Was für diesen Preis enthalten ist */
  umfang: string;
}

/** Bausteine im Inhaltsbereich einer Unterseite. */
export type ContentNode =
  | { type: 'p'; text: Rich }
  | { type: 'h3'; text: string }
  /** Liste mit Häkchen */
  | { type: 'checks'; items: Rich[] }
  /** Nummerierte Schrittfolge */
  | { type: 'ablauf'; items: Rich[] }
  /** Weiterführende Links */
  | { type: 'related'; links: Link[] }
  | { type: 'figure'; image: Image; caption: string }
  /** Hinweiskasten auf ein kostenloses Werkzeug (Texte in wegweiser.ts → hinweise) */
  | { type: 'hinweis'; hinweis: 'sicherheitscheck' }
  /** Karten „Warum keine Anfragen kommen“ (Texte in vertrauen.ts → stolpersteine) */
  | { type: 'stolpersteine' }
  | { type: 'klickgrafik'; daten: KlickGrafikDaten };

export interface Block {
  /** Sprungmarke; Blöcke mit id und title erscheinen im Inhaltsverzeichnis links. */
  id?: string;
  title?: string;
  /** false: nicht im Inhaltsverzeichnis; Text: abweichende Beschriftung dort. */
  toc?: false | string;
  content: ContentNode[];
}

/** Leistungs- oder Branchenseite (Vorlage SubPage.astro). */
export interface SubPage {
  path: string;
  title: string;
  description: string;
  /** Vorbelegter WhatsApp-Text (schwebender Knopf und Abschlusskasten). */
  waText: string;
  /** Abweichende Beschriftung des schwebenden WhatsApp-Knopfs (Standard „WhatsApp“). */
  waLabel?: string;
  /** Zwischenstufen der Breadcrumb im Schema.org-Markup (ohne Startseite und ohne die Seite selbst). */
  breadcrumb?: { name: string; href: string }[];
  /** Name der Seite in der Breadcrumb. */
  breadcrumbName: string;
  /** Sichtbare Pfadzeile über der Überschrift. */
  pathline: { links: { label: string; href: string }[]; current: string };
  hero: { title: string; lead: Rich };
  /** Abweichender Knopf im Kopfbereich (Standard: Erstgespräch über Calendly); Symbol ohne Angabe: edit. */
  heroCta?: { label: string; href: string; icon?: IconName };
  /** Notfallseite: Kopf und Abschluss zeigen Anrufen → WhatsApp → Termin (Textlink). Beschriftungen in ui.sub.notfall. */
  notfall?: boolean;
  /** Eine der drei Check-Seiten: zeigt unter dem Kopf die Verweise auf die beiden anderen (data/checks.ts). */
  check?: CheckId;
  /** Eigenes Vorschaubild (1200 × 630) für Facebook, LinkedIn und WhatsApp; ohne Angabe gilt das Bild der Startseite. */
  og?: { image: string; alt: string };
  /** aria-label des Inhaltsbereichs */
  layoutLabel: string;
  /** Eckdaten unter dem Inhaltsverzeichnis */
  facts: { label: string; value: Rich }[];
  blocks: Block[];
  faq: FaqItem[];
  /** „Häufige Fragen“ im Inhaltsverzeichnis aufführen */
  faqInToc?: boolean;
  cta: { title: string; text: Rich; mailSubject: string };
  /** Ratgeber-Beitrag: Article-Markup, eigenes Vorschaubild und Datum (ISO, z. B. '2026-12-09') */
  article?: { image: string; ogImage: string; ogImageAlt: string; datePublished: string; dateModified: string };
  /** Eingebautes Werkzeug zwischen Kopf und Inhalt (z. B. das Prüfformular auf /sicherheitscheck) */
  werkzeug?: 'sicherheitscheck' | 'ruf' | 'twin' | 'php' | 'provision';
  /** Service-Markup (Schema.org) für die Seite */
  service?: { name: string; serviceType: string; description: string };
}
