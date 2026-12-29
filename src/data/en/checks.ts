/** Names of the three free checks – single source for menu, info bar, cards, guide, footer and cross-links (see src/data/checks.ts). */
import type { Check, CheckId } from '../checks';

export const checks: Record<CheckId, Check> = {
  technik: { label: 'Your own website: technical check', href: '/en/security-check', hint: 'TLS, headers, DNS – instant result' },
  ruf: { label: 'Another website: is it trustworthy?', href: '/en/website-safety-check', hint: 'Warnings and domain age' },
  pflicht: { label: 'Request an issue list for your legal pages', href: '/en/website-check', hint: 'Legal notice, cookies, privacy' },
};

export const checksAndere = 'Looking for something else?';
