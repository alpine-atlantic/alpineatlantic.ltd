/** Firmendaten, Kontaktwege, Navigation, Fußzeile und Meta-Standards. */
import type { Link } from './types';

export const site = {
  name: 'Alpine Atlantic LLC',
  brand: 'Alpine Atlantic',
  url: 'https://alpineatlantic.ltd',
  lang: 'de',
  locale: 'de_DE',
  /** Browserleiste: hell wie die weiße Kopfzeile, dunkel wie der Dunkelmodus (setzt das Skript im <head>). */
  themeColor: '#FFFFFF',
  themeColorDark: '#0F1C29',
  /** Bei jeder Änderung an einer CSS-Datei hochzählen – /assets und /css werden lange gecacht. */
  assetVersion: { fonts: '5', style: '62', icons: '3' },
  facebookDomainVerification: 'canmtllx26qnbbj6fpq2ttamka0brm',
  /**
   * Cloudflare Web Analytics (cookielos), Site-Token aus dem Dashboard. Geladen wird es nur nach Einwilligung
   * in der Datenschutzauswahl. Leer = keine Reichweitenmessung, dann erscheint auch keine Datenschutzauswahl.
   */
  analyticsToken: '04396602e05f416b97f172359322cb5d',
  /** Registrierung der LLC – wie im Impressum */
  registration: { state: 'New Mexico', entityId: '0008085271' },
  year: 2026,

  email: 'info@alpineatlantic.ltd',
  phone: { e164: '+43720309667', display: '+43 720 309667' },
  whatsapp: {
    number: '436508344991',
    display: '+43 650 8344991',
    defaultText: 'Hallo! Ich interessiere mich für eine kostenlose Erstberatung.',
  },
  calendly: 'https://calendly.com/ambrosiusschmidt/erstgesprach-alpine-atlantic',
  /** Eigene Buchungsseite mit eingebettetem Kalender – alle Termin-Knöpfe zeigen hierhin */
  terminPage: '/termin',
  linkedin: 'https://www.linkedin.com/in/ambrosius-schmidt-6b72b43a4/',
  /** Autorenprofil bei Amazon (Kurzadresse vom User, 10.12.2026) – Bücher unter Alpine Atlantic Publishing, Seite /buecher */
  amazonAuthor: 'https://amazon.com/author/ambrosiusschmidt',
  /** Organisation auf GitHub (Profilseite + Quellcode dieser Website) */
  github: 'https://github.com/alpine-atlantic',

  founder: { name: 'Ambrosius Schmidt', jobTitle: 'Managing Director', roleDe: 'Geschäftsführer' },
  address: {
    streetAddress: '1209 Mountain Road Pl NE, Ste N',
    addressLocality: 'Albuquerque',
    addressRegion: 'NM',
    postalCode: '87110',
    addressCountry: 'US',
  },

  /** Standardwerte für <head>, wenn eine Seite nichts Eigenes setzt. */
  meta: {
    title: 'IT-Dienstleister für SPS, Software & KI | Alpine Atlantic',
    description:
      'IT-Dienstleister für Industrie und Mittelstand in AT, DE, CH: SPS-Programmierung, Software, KI-Automatisierung, Websites und Serverwartung zum Festpreis.',
    /** Neuer Dateiname bei jeder Änderung – Facebook, LinkedIn und WhatsApp cachen Vorschaubilder lange */
    ogImage: '/assets/og-alpine-atlantic-2026-12.jpg',
    ogImageAlt:
      'Alpine Atlantic – Steuerungstechnik und Software aus einer Hand, IT-Dienstleister für Österreich, Deutschland und die Schweiz',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    /** Große Bildvorschau und vollständige Snippets erlauben (Google Discover, Bildersuche) */
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    author: 'Ambrosius Schmidt, Alpine Atlantic LLC',
    copyright: 'Alpine Atlantic LLC, Albuquerque, NM, USA',
  },

  /** Angaben, die nur ins Schema.org-Markup gehen. */
  schema: {
    logo: '/assets/logo.svg?v=3',
    /** Rastergrafik fürs Organization-Logo (Google akzeptiert dort kein SVG) */
    logoPng: '/assets/icon-512.png?v=3',
    image: '/assets/ambrosius-portrait-quadrat.jpg',
    description:
      'IT-Dienstleister für kleine und mittlere Betriebe: SPS-Programmierung, Software-Entwicklung, KI-Automatisierung, Website-, Shop- und App-Entwicklung, SEO, Engineering & Automotive-Software, Rechenzentrum & digitaler Zwilling, technischer Support mit Notfall-Hotline bei Stillstand.',
    openingHours: 'Mo-Su 00:00-24:00',
    priceRange: '$$',
    knowsLanguage: ['de', 'en'],
    areaServed: ['Österreich', 'Deutschland', 'Schweiz'],
    offerCatalogName: 'Leistungen',
  },
} as const;

/** Wiederkehrende Beschriftungen in Kopf, Fuß und Bedienelementen. */
export const ui = {
  wordmarkTop: 'zum Seitenanfang',
  wordmarkHome: 'zur Startseite',
  mainNav: 'Hauptnavigation',
  headerCta: { long: 'Erstgespräch buchen', short: 'Termin buchen' },
  footerNav: 'Fußzeile',
  footerBrandText:
    'Software- und Engineering-Dienstleister für kleine und mittlere Betriebe in Österreich, Deutschland und der Schweiz.',
  waFloat: 'WhatsApp',
  /** Umschalter Hell/Dunkel: sichtbar ist der Modus, zu dem gewechselt wird; aria-label nennt das Ziel ausdrücklich */
  theme: { dark: 'Dunkler Modus', light: 'Heller Modus', ariaDark: 'Zum dunklen Farbschema wechseln', ariaLight: 'Zum hellen Farbschema wechseln' },
  waAria: `Per WhatsApp schreiben: ${site.whatsapp.display}`,
  whatsappFooter: 'WhatsApp',
  /** Sprachumschalter */
  language: { label: 'English', short: 'EN', aria: 'This page in English' },
  /** Datenschutzauswahl (erscheint nur, wenn site.analyticsToken gesetzt ist) */
  consent: {
    title: 'Datenschutzauswahl',
    text: 'Wir speichern nur notwendige Einstellungen wie Ihre Wahl zwischen Hell und Dunkel. Die Reichweitenmessung mit Cloudflare Web Analytics (ohne Cookies) läuft nur mit Ihrer Einwilligung.',
    more: 'Mehr in der Datenschutzerklärung',
    moreHref: '/datenschutz#reichweitenmessung',
    necessary: 'Nur notwendig',
    allow: 'Analytics erlauben',
    settings: 'Cookie-Einstellungen',
  },
  /** Gemeinsame Beschriftungen der Leistungs- und Branchenseiten */
  sub: {
    pathAria: 'Pfad',
    heroCta: 'Kostenloses Erstgespräch buchen',
    tocTitle: 'Auf dieser Seite',
    faqTitle: 'Häufige Fragen',
    breadcrumbHome: 'Startseite',
    ctaTag: 'Kostenlose Erstberatung',
    ctaMain: 'Erstgespräch online buchen',
    ctaForm: 'Anfrage per Formular',
    ctaMail: 'E-Mail schreiben',
    ctaWhatsapp: 'WhatsApp',
    phoneShort: 'Tel.',
    serviceArea: ['AT', 'DE', 'CH'],
    legalKicker: 'Rechtliches',
  },
} as const;

/** Kopfzeile: Infoleiste (nur Desktop), Logo, Handy-Menü. */
export const header = {
  topbar: {
    available: 'Notfall-Hotline bei Stillstand',
    check: { label: 'Kostenloser Website-Check', href: '/website-check' } as Link,
  },
  menuOpen: 'Menü',
  menuGroups: { services: 'Leistungen', branches: 'Branchen', company: 'Unternehmen' },
  menuAllServices: { label: 'Alle Leistungen im Überblick', href: '#leistungen' } as Link,
  call: 'Anrufen',
};

/**
 * Ausklappmenü „Leistungen“: dieselben neun Leistungen in derselben Reihenfolge wie Startseite und Fußzeile
 * (services.ts). Einträge mit unter: true sind Unterseiten der Leistung darüber und erscheinen eingerückt.
 */
export const serviceMenu: { title: string; links: (Link & { hint: string; unter?: boolean })[] }[] = [
  {
    title: 'Industrie & Steuerungstechnik',
    links: [
      { label: 'SPS-Programmierung', href: '/sps-programmierung', hint: 'Neu, Erweiterung, Modernisierung' },
      { label: 'SPS-Fehlersuche', href: '/sps-fehlersuche', hint: 'Anlage steht – Hilfe rund um die Uhr', unter: true },
      { label: 'Externer SPS-Programmierer', href: '/sps-programmierer', hint: 'Kapazität auf Zeit', unter: true },
      { label: 'Engineering & Automotive', href: '/automotive-software', hint: 'Vom Kleinprojekt bis zur Großanlage' },
      { label: 'Rechenzentrum & digitaler Zwilling', href: '/rechenzentrum', hint: 'Simulation und Live-Überwachung' },
    ],
  },
  {
    title: 'Software, KI & Web',
    links: [
      { label: 'KI-Automatisierung', href: '/ki-automatisierung', hint: 'Angebote, Rechnungen, Dokumente' },
      { label: 'Website, Shop, CRM & App', href: '/webentwicklung', hint: 'Websites: Zahlung nach Fertigstellung' },
      { label: 'Shopware', href: '/shopware', hint: 'Shopware 6, Umzug von Shopware 5, Plugins', unter: true },
      { label: 'Affiliate-Provisionen prüfen', href: '/affiliate-provisionen', hint: 'Abgleich mit Retouren und Stornos', unter: true },
      { label: 'SEO, GEO & Backlinks', href: '/webentwicklung#seo', hint: 'Gefunden werden – auch in KI-Antworten' },
      { label: 'Serverwartung', href: '/serverwartung', hint: 'Updates, Backups, Überwachung' },
      { label: 'Website-Check', href: '/website-check', hint: 'Kostenlos und unverbindlich' },
      { label: 'Sicherheitscheck', href: '/sicherheitscheck', hint: 'TLS, Header, Quantensicherheit – sofort', unter: true },
      { label: 'Website prüfen', href: '/website-pruefen', hint: 'Warnen Google oder Virenscanner?', unter: true },
      { label: 'IT-Dienstleister & Support', href: '/#kontakt', hint: 'Notfall-Hotline bei Stillstand' },
    ],
  },
];

/** Hauptnavigation. Anker (#…) zeigen auf Abschnitte der Startseite; auf Unterseiten wird / vorangestellt. */
export const nav: (Link & { dropdown?: 'branches' | 'services' })[] = [
  { label: 'Leistungen', href: '#leistungen', dropdown: 'services' },
  { label: 'Branchen', href: '#branchen', dropdown: 'branches' },
  { label: 'Ablauf', href: '#ablauf' },
  { label: 'Projekte', href: '#projekte' },
  { label: 'Über uns', href: '#ueber-uns' },
  { label: 'Fragen', href: '#faq' },
];

/** Fußzeile. Die Spalten „Leistungen“ und „Branchen“ entstehen aus services.ts und branches.ts. */
export const footer = {
  headings: { services: 'Leistungen', branches: 'Branchen', company: 'Unternehmen', legal: 'Rechtliches', contact: 'Kontakt' },
  /** Pillen-Knopf unter der Leistungsspalte (wie yutt.de) */
  allServices: { label: 'Alle Leistungen', href: '#leistungen' } as Link,
  company: [
    { label: 'Ablauf', href: '#ablauf' },
    { label: 'Projekte', href: '#projekte' },
    { label: 'Über uns', href: '#ueber-uns' },
    { label: 'Häufige Fragen', href: '#faq' },
    { label: 'Ratgeber: Google-Updates', href: '/google-core-update' },
    { label: 'Ratgeber: PHP-Updates', href: '/php-sicherheitsupdates' },
    { label: 'Bücher', href: '/buecher' },
    { label: 'Presse', href: '/presse' },
  ] as Link[],
  /** Spalte „Kontakt“: nach E-Mail, Telefon und WhatsApp */
  contactLinks: [
    { label: 'Kontaktformular', href: '#kontakt' },
    { label: 'LinkedIn', href: site.linkedin, external: true },
    { label: 'GitHub', href: site.github, external: true },
  ] as Link[],
  /** Knöpfe rechts neben der Marke */
  calendlyLabel: 'Erstgespräch buchen',
  /** Anschrift und Registrierung unter der Markenbeschreibung (wie foxx-ai.com) */
  addressLines: ['1209 Mountain Road Pl NE, Ste N', 'Albuquerque, NM 87110, USA'],
  registration: `Registriert in ${site.registration.state}, USA. Entity ID ${site.registration.entityId}`,
  /** Unterste Zeile */
  area: 'Für Betriebe in Österreich, Deutschland und der Schweiz',
  toTop: 'Nach oben',
  legal: [
    { label: 'Impressum', href: '/impressum' },
    { label: 'Datenschutz', href: '/datenschutz' },
    { label: 'AGB', href: '/agb' },
  ] as Link[],
};
