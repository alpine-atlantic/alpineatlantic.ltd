/**
 * Namen der drei kostenlosen Checks – einzige Quelle für Menü, Infoleiste, Karten, Wegweiser, Fußzeile und Verweise.
 * Jeder Eintrag ist zugleich ein Link (label + href). Englisch: src/data/en/checks.ts.
 *
 * „Pflichtangaben-Check“ ist der Name der Prüfung, „Mängelliste“ nur ihr Ergebnis. Nicht „rechtlich“ nennen: Die Seite
 * /website-check sagt selbst, dass sie eine technische Prüfung und keine Rechtsberatung ist.
 */
import type { Link } from './types';

export interface Check extends Link {
  /** Kurzzeile unter dem Namen (Menü, Verweise zwischen den Checks) */
  hint: string;
}

export type CheckId = 'technik' | 'ruf' | 'pflicht';

export const checks: Record<CheckId, Check> = {
  technik: { label: 'Eigene Website: Technik-Check', href: '/sicherheitscheck', hint: 'TLS, Header, DNS – Ergebnis sofort' },
  ruf: { label: 'Fremde Website: Ist sie seriös?', href: '/website-pruefen', hint: 'Warnungen und Alter der Domain' },
  pflicht: { label: 'Pflichtangaben-Check', href: '/website-check', hint: 'Impressum, Cookies, Datenschutz' },
};

/** Derselbe Link als Knopf oder Aufforderung */
export const pflichtAnfordern: Link = { label: 'Pflichtangaben-Check anfordern', href: checks.pflicht.href };

/** Überschrift über den Verweisen auf die beiden anderen Checks */
export const checksAndere = 'Sie suchen etwas anderes?';
