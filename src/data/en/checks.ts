/** Names of the three free checks – single source for menu, info bar, cards, guide, footer and cross-links (see src/data/checks.ts). */
import type { Link } from '../types';
import type { Check, CheckId } from '../checks';

export const checks: Record<CheckId, Check> = {
  technik: { label: 'Your own website: technical check', href: '/en/security-check', hint: 'TLS, headers, DNS – instant result' },
  ruf: { label: 'Another website: is it trustworthy?', href: '/en/website-safety-check', hint: 'Warnings and domain age' },
  pflicht: { label: 'Legal Pages Check', href: '/en/website-check', hint: 'Legal notice, cookies, privacy' },
};

/** The same link as a button or call to action. “Legal pages”, not “legal notice”: the check also covers cookies, privacy and withdrawal. */
export const pflichtAnfordern: Link = { label: 'Request the Legal Pages Check', href: checks.pflicht.href };

export const checksAndere = 'Looking for something else?';
