/** Schema.org-Knoten, erzeugt aus den Inhaltsdateien – Änderungen dort landen automatisch im Markup. */
import type { FaqItem } from '../data/faq';
import type { Inhalte } from '../inhalte';
import { absUrl } from './links';

type Node = Record<string, unknown>;

const home = absUrl('/');
export const ids = {
  organisation: `${home}#organisation`,
  founder: `${home}#gruender`,
};

export function organisation(d: Inhalte): Node {
  const { site, allServices, catalogExtra } = d;
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ids.organisation,
    name: site.name,
    legalName: site.name,
    alternateName: site.brand,
    url: home,
    logo: { '@type': 'ImageObject', url: absUrl(site.schema.logoPng), width: 512, height: 512 },
    image: absUrl(site.schema.image),
    description: site.schema.description,
    email: site.email,
    telephone: site.phone.e164,
    address: { '@type': 'PostalAddress', ...site.address },
    founder: { '@id': ids.founder },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: site.phone.e164,
      email: site.email,
      areaServed: ['AT', 'DE', 'CH'],
      availableLanguage: ['German', 'English'],
      hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' },
    },
    sameAs: [site.linkedin, site.github],
    openingHours: site.schema.openingHours,
    priceRange: site.schema.priceRange,
    knowsLanguage: [...site.schema.knowsLanguage],
    areaServed: site.schema.areaServed.map((name) => ({ '@type': 'Country', name })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: site.schema.offerCatalogName,
      itemListElement: [allServices[0], ...catalogExtra, ...allServices.slice(1)].map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: ('schemaName' in s && s.schemaName) || s.title,
          ...(s.page ? { url: absUrl(s.page) } : {}),
        },
      })),
    },
  };
}

/** Gründer als eigener Knoten – Organisation und Seiten verweisen per @id darauf. */
export function founder(d: Inhalte): Node {
  const { site } = d;
  return {
    '@type': 'Person',
    '@id': ids.founder,
    name: site.founder.name,
    jobTitle: site.founder.jobTitle,
    image: absUrl(site.schema.image),
    worksFor: { '@id': ids.organisation },
    sameAs: [site.linkedin, site.amazonAuthor],
    knowsAbout:
      d.lang === 'en'
        ? ['PLC programming', 'Control engineering', 'Software development', 'AI automation', 'Web development', 'Search engine optimization']
        : ['SPS-Programmierung', 'Steuerungstechnik', 'Softwareentwicklung', 'KI-Automatisierung', 'Webentwicklung', 'Suchmaschinenoptimierung'],
  };
}

/** WebPage-Knoten für die aktuelle Seite. */
export function webPage(d: Inhalte, url: string, name: string, description: string): Node {
  const { site } = d;
  return {
    '@type': 'WebPage',
    '@id': `${url}#seite`,
    url,
    name,
    description,
    inLanguage: site.lang,
    isPartOf: { '@id': websiteId(d) },
    about: { '@id': ids.organisation },
    publisher: { '@id': ids.organisation },
  };
}

/** Je Sprache ein WebSite-Knoten (/ und /en/). */
const websiteId = (d: Inhalte) => `${absUrl(d.home)}#website`;

export function website(d: Inhalte): Node {
  const { site } = d;
  return {
    '@type': 'WebSite',
    '@id': websiteId(d),
    url: absUrl(d.home),
    name: site.name,
    inLanguage: site.lang,
    publisher: { '@id': ids.organisation },
  };
}

/** @param pageUrl absolute Adresse der Seite, auf der die Fragen stehen */
export function faqPage(items: FaqItem[], pageUrl: string = home): Node {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** Breadcrumb einer Unterseite: Startseite › Zwischenstufen › Seite. */
export function breadcrumbList(d: Inhalte, steps: { name: string; href: string }[]): Node {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: d.ui.sub.breadcrumbHome, href: d.home }, ...steps].map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: s.name,
      item: absUrl(s.href),
    })),
  };
}

export function service(d: Inhalte, s: { name: string; serviceType: string; description: string }, path: string): Node {
  return {
    '@type': 'Service',
    name: s.name,
    serviceType: s.serviceType,
    provider: { '@id': ids.organisation },
    areaServed: [...d.ui.sub.serviceArea],
    url: absUrl(path),
    description: s.description,
  };
}

/** Ratgeber-Beitrag (Article) – Autor ist der Gründer, Herausgeber die Organisation. */
export function article(
  d: Inhalte,
  a: { headline: string; description: string; image: string; datePublished: string; dateModified: string },
  path: string,
): Node {
  const url = absUrl(path);
  return {
    '@type': 'Article',
    '@id': `${url}#artikel`,
    headline: a.headline,
    description: a.description,
    image: absUrl(a.image),
    datePublished: a.datePublished,
    dateModified: a.dateModified,
    inLanguage: d.site.lang,
    author: { '@id': ids.founder },
    publisher: { '@id': ids.organisation },
    mainEntityOfPage: { '@id': `${url}#seite` },
  };
}

/** Fügt die Knoten zu einem @graph zusammen; „<“ wird maskiert, damit kein Text das <script> beenden kann. */
export function graphJson(nodes: Node[]): string {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }, null, 2);
  return json.replace(/</g, '\\u003c');
}
