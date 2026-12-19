/** English version of site.ts: company data, contact channels, navigation, footer and meta defaults. */
import type { Link } from '../types';
import { site as de } from '../site';

export const site = {
  ...de,
  lang: 'en',
  locale: 'en_US',
  whatsapp: {
    ...de.whatsapp,
    defaultText: 'Hello! I’m interested in a free initial consultation.',
  },
  /** Booking page with the embedded calendar – every appointment button points here */
  terminPage: '/en/book-a-call',
  founder: { ...de.founder, roleDe: 'Managing Director' },

  meta: {
    ...de.meta,
    title: 'PLC, Software & AI Services for SMEs | Alpine Atlantic',
    description:
      'IT and engineering services for industry and SMEs in Austria, Germany and Switzerland: PLC programming, software, AI automation, websites and server maintenance at a fixed price.',
    ogImageAlt:
      'Alpine Atlantic – control engineering and software from a single source, IT services for Austria, Germany and Switzerland',
  },

  schema: {
    ...de.schema,
    description:
      'IT services for small and medium-sized businesses: PLC programming, software development, AI automation, website, shop and app development, SEO, engineering & automotive software, data center digital twin, technical support with an emergency hotline for downtime.',
    areaServed: ['Austria', 'Germany', 'Switzerland'],
    offerCatalogName: 'Services',
  },
} as const;

/** Recurring labels in header, footer and controls. */
export const ui = {
  wordmarkTop: 'back to top',
  wordmarkHome: 'to the home page',
  mainNav: 'Main navigation',
  headerCta: { long: 'Book a consultation', short: 'Book a call' },
  footerNav: 'Footer',
  footerBrandText:
    'Software and engineering services for small and medium-sized businesses in Austria, Germany and Switzerland.',
  waFloat: 'WhatsApp',
  /** Light/dark switch: the visible word is the target mode; screen readers get the fixed name “aria” plus pressed/not pressed */
  theme: { dark: 'Dark mode', light: 'Light mode', ariaDark: 'Switch to the dark color scheme', ariaLight: 'Switch to the light color scheme' },
  waAria: `Message us on WhatsApp: ${site.whatsapp.display}`,
  whatsappFooter: 'WhatsApp',
  /** Language switch */
  language: { label: 'Deutsch', short: 'DE', aria: 'Diese Seite auf Deutsch' },
  /** Privacy choice (only shown when site.analyticsToken is set) */
  consent: {
    title: 'Privacy choice',
    text: 'We only store necessary settings such as your choice between light and dark. Audience measurement with Cloudflare Web Analytics (no cookies) only runs with your consent.',
    more: 'More in the privacy policy',
    moreHref: '/en/privacy#audience-measurement',
    necessary: 'Necessary only',
    allow: 'Allow analytics',
    settings: 'Cookie settings',
  },
  /** Shared labels of the service and industry pages */
  sub: {
    pathAria: 'Path',
    heroCta: 'Book a free consultation',
    tocTitle: 'On this page',
    faqTitle: 'Frequently asked questions',
    breadcrumbHome: 'Home',
    ctaTag: 'Free initial consultation',
    ctaMain: 'Book a consultation online',
    ctaForm: 'Use the contact form',
    ctaMail: 'Send an email',
    ctaWhatsapp: 'WhatsApp',
    phoneShort: 'Tel.',
    serviceArea: ['AT', 'DE', 'CH'],
    legalKicker: 'Legal',
  },
} as const;

/** Header: info bar (desktop only), logo, mobile menu. */
export const header = {
  topbar: {
    available: 'Emergency hotline for downtime',
    check: { label: 'Free website check', href: '/en/website-check' } as Link,
  },
  menuOpen: 'Menu',
  menuGroups: { services: 'Services', branches: 'Industries', company: 'Company' },
  menuAllServices: { label: 'All services at a glance', href: '#leistungen' } as Link,
  call: 'Call',
};

/**
 * “Services” dropdown: the same nine services in the same order as the home page and footer (services.ts).
 * Entries with unter: true are subpages of the service above and appear indented.
 */
export const serviceMenu: { title: string; links: (Link & { hint: string; unter?: boolean })[] }[] = [
  {
    title: 'Industry & control engineering',
    links: [
      { label: 'PLC programming', href: '/en/plc-programming', hint: 'New builds, extensions, retrofits' },
      { label: 'PLC troubleshooting', href: '/en/plc-troubleshooting', hint: 'Machine down? Help around the clock', unter: true },
      { label: 'External PLC programmer', href: '/en/plc-programmer', hint: 'Extra capacity when you need it', unter: true },
      { label: 'Engineering & automotive', href: '/en/automotive-software', hint: 'From small jobs to large plants' },
      { label: 'Data center digital twin', href: '/en/data-center', hint: 'Simulation and live monitoring' },
    ],
  },
  {
    title: 'Software, AI & web',
    links: [
      { label: 'AI automation', href: '/en/ai-automation', hint: 'Quotes, invoices, documents' },
      { label: 'Website, shop, CRM & app', href: '/en/web-development', hint: 'Websites: pay on completion' },
      { label: 'Shopware', href: '/en/shopware', hint: 'Shopware 6, migration from Shopware 5, plugins', unter: true },
      { label: 'SEO, GEO & backlinks', href: '/en/web-development#seo', hint: 'Get found – in AI answers, too' },
      { label: 'Server maintenance', href: '/en/server-maintenance', hint: 'Updates, backups, monitoring' },
      { label: 'Website check', href: '/en/website-check', hint: 'Free and without obligation' },
      { label: 'Security check', href: '/en/security-check', hint: 'TLS, headers, quantum safety – instantly', unter: true },
      { label: 'Is this site safe?', href: '/en/website-safety-check', hint: 'Do Google or antivirus tools warn?', unter: true },
      { label: 'IT services & support', href: '/en#kontakt', hint: 'Emergency hotline for downtime' },
    ],
  },
];

/** Main navigation. Anchors (#…) point to sections of the home page; on subpages /en/ is prepended. */
export const nav: (Link & { dropdown?: 'branches' | 'services' })[] = [
  { label: 'Services', href: '#leistungen', dropdown: 'services' },
  { label: 'Industries', href: '#branchen', dropdown: 'branches' },
  { label: 'Process', href: '#ablauf' },
  { label: 'Projects', href: '#projekte' },
  { label: 'About', href: '#ueber-uns' },
  { label: 'FAQ', href: '#faq' },
];

/** Footer. The “Services” and “Industries” columns come from services.ts and branches.ts. */
export const footer = {
  headings: { services: 'Services', branches: 'Industries', company: 'Company', legal: 'Legal', contact: 'Contact' },
  allServices: { label: 'All services', href: '#leistungen' } as Link,
  company: [
    { label: 'Process', href: '#ablauf' },
    { label: 'Projects', href: '#projekte' },
    { label: 'About us', href: '#ueber-uns' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Guide: Google updates', href: '/en/google-core-update' },
    { label: 'Guide: PHP updates', href: '/en/php-security-updates' },
    /** Autorenseite gibt es nur auf Deutsch – alle Bücher sind deutschsprachig */
    { label: 'Books (in German)', href: '/buecher' },
    /** Newsroom nur auf Deutsch */
    { label: 'Press (in German)', href: '/presse' },
  ] as Link[],
  contactLinks: [
    { label: 'Contact form', href: '#kontakt' },
    { label: 'LinkedIn', href: site.linkedin, external: true },
    { label: 'GitHub', href: site.github, external: true },
  ] as Link[],
  calendlyLabel: 'Book a consultation',
  addressLines: ['1209 Mountain Road Pl NE, Ste N', 'Albuquerque, NM 87110, USA'],
  registration: `Registered in ${site.registration.state}, USA. Entity ID ${site.registration.entityId}`,
  area: 'For businesses in Austria, Germany and Switzerland',
  toTop: 'Back to top',
  legal: [
    { label: 'Legal notice', href: '/en/imprint' },
    { label: 'Privacy', href: '/en/privacy' },
    { label: 'Terms', href: '/en/terms' },
  ] as Link[],
};
