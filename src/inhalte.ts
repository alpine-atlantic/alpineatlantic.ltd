/**
 * Alle Inhalte je Sprache. Komponenten holen ihre Texte über inhalte(Astro.url) – die Sprache folgt aus der Adresse.
 * Die englischen Dateien liegen in src/data/en/ und haben dieselben Exporte wie die deutschen.
 */
import { spracheAus, startseite, type Lang } from './i18n';

import * as deSite from './data/site';
import * as deHero from './data/hero';
import * as deServices from './data/services';
import * as deBranches from './data/branches';
import * as deFit from './data/fit';
import * as deSteps from './data/steps';
import * as deProjects from './data/projects';
import * as deAbout from './data/about';
import * as deFaq from './data/faq';
import * as deContact from './data/contact';
import * as deSections from './data/sections';
import * as deTermin from './data/termin';
import * as deTestimonials from './data/testimonials';
import * as deSicherheitscheck from './data/sicherheitscheck';
import * as deWegweiser from './data/wegweiser';
import * as deVertrauen from './data/vertrauen';
import * as deChecks from './data/checks';

import * as enSite from './data/en/site';
import * as enHero from './data/en/hero';
import * as enServices from './data/en/services';
import * as enHome from './data/en/home';
import * as enProjects from './data/en/projects';
import * as enContact from './data/en/contact';
import * as enSicherheitscheck from './data/en/sicherheitscheck';
import * as enWegweiser from './data/en/wegweiser';
import * as enVertrauen from './data/en/vertrauen';
import * as enChecks from './data/en/checks';

const de = {
  lang: 'de' as Lang,
  home: startseite('de'),
  ...deSite,
  ...deHero,
  ...deServices,
  ...deBranches,
  ...deFit,
  ...deSteps,
  ...deProjects,
  ...deAbout,
  ...deFaq,
  ...deContact,
  ...deSections,
  ...deTermin,
  ...deTestimonials,
  ...deSicherheitscheck,
  ...deWegweiser,
  ...deVertrauen,
  ...deChecks,
};

export type Inhalte = typeof de;

const en = {
  lang: 'en' as Lang,
  home: startseite('en'),
  ...enSite,
  ...enHero,
  ...enServices,
  ...enHome,
  ...enProjects,
  ...enContact,
  ...enSicherheitscheck,
  ...enWegweiser,
  ...enVertrauen,
  ...enChecks,
} as unknown as Inhalte;

// Fehlt in der englischen Fassung ein Export, bricht der Build hier ab statt still deutsche Lücken zu zeigen.
const fehlt = Object.keys(de).filter((k) => !(k in en));
if (fehlt.length) throw new Error(`src/data/en/: es fehlen Exporte ${fehlt.join(', ')}`);

const alle: Record<Lang, Inhalte> = { de, en };

/** Inhalte der Sprache, die zur Adresse gehört. */
export function inhalte(url: URL | string): Inhalte {
  return alle[spracheAus(url)];
}

export function inhalteFuer(lang: Lang): Inhalte {
  return alle[lang];
}
