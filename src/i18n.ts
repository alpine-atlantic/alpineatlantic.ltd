/**
 * Zweisprachigkeit: Deutsch unter /, Englisch unter /en/.
 * Welche Sprache gilt, ergibt sich allein aus der Adresse. Seitenpaare verbinden die deutsche und die
 * englische Fassung – daraus entstehen der Sprachumschalter in der Kopfzeile und die hreflang-Verweise.
 */
export type Lang = 'de' | 'en';

export const sprachen: Lang[] = ['de', 'en'];

/** Sprache einer Seite aus ihrer Adresse. */
export function spracheAus(url: URL | string): Lang {
  const pfad = typeof url === 'string' ? url : url.pathname;
  return pfad === '/en' || pfad === '/en.html' || pfad.startsWith('/en/') ? 'en' : 'de';
}

/** Startseite der Sprache – Ziel für Wortmarke und Anker (#…) auf Unterseiten. Ohne Schrägstrich am Ende (trailingSlash: 'never'). */
export const startseite = (lang: Lang): string => (lang === 'en' ? '/en' : '/');

/** Deutsche Adresse → englische Adresse. Neue Seiten hier eintragen. */
export const seitenPaare: [de: string, en: string][] = [
  ['/', '/en'],
  ['/sps-programmierung', '/en/plc-programming'],
  ['/sps-fehlersuche', '/en/plc-troubleshooting'],
  ['/sps-programmierer', '/en/plc-programmer'],
  ['/automotive-software', '/en/automotive-software'],
  ['/ki-automatisierung', '/en/ai-automation'],
  ['/webentwicklung', '/en/web-development'],
  ['/shopware', '/en/shopware'],
  ['/affiliate-provisionen', '/en/affiliate-commissions'],
  ['/serverwartung', '/en/server-maintenance'],
  ['/website-check', '/en/website-check'],
  ['/sicherheitscheck', '/en/security-check'],
  ['/website-pruefen', '/en/website-safety-check'],
  ['/rechenzentrum', '/en/data-center'],
  ['/branchen/maschinen-anlagenbau', '/en/industries/machine-building'],
  ['/branchen/handwerk-dienstleister', '/en/industries/trades-services'],
  ['/branchen/immobilien', '/en/industries/real-estate'],
  ['/google-core-update', '/en/google-core-update'],
  ['/php-sicherheitsupdates', '/en/php-security-updates'],
  ['/termin', '/en/book-a-call'],
  ['/impressum', '/en/imprint'],
  ['/datenschutz', '/en/privacy'],
  ['/agb', '/en/terms'],
];

/** Gegenstück einer Seite in der anderen Sprache (ohne Anker), sonst undefined. */
export function gegenstueck(pfad: string): { lang: Lang; href: string } | undefined {
  const sauber = pfad.replace(/\.html$/, '').replace(/\/index$/, '/') || '/';
  for (const [de, en] of seitenPaare) {
    if (sauber === de) return { lang: 'en', href: en };
    if (sauber === en || sauber === `${en}/`) return { lang: 'de', href: de };
  }
  return undefined;
}

/** Beide Fassungen einer Seite (für hreflang), sonst undefined. */
export function fassungen(pfad: string): { de: string; en: string } | undefined {
  const g = gegenstueck(pfad);
  if (!g) return undefined;
  return g.lang === 'en' ? { de: pfad, en: g.href } : { de: g.href, en: pfad };
}
