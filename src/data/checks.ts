/**
 * Namen der drei kostenlosen Checks – einzige Quelle für Menü, Infoleiste, Karten, Wegweiser, Fußzeile und Verweise.
 * Jeder Eintrag ist zugleich ein Link (label + href). Englisch: src/data/en/checks.ts.
 *
 * „Mängelliste zu Pflichtangaben“ statt „Rechtliche Mängelliste“: Die Seite /website-check sagt selbst, dass sie
 * eine technische Prüfung und keine Rechtsberatung ist – der Name soll nichts anderes versprechen.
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
  pflicht: { label: 'Mängelliste zu Pflichtangaben anfordern', href: '/website-check', hint: 'Impressum, Cookies, Datenschutz' },
};

/** Überschrift über den Verweisen auf die beiden anderen Checks */
export const checksAndere = 'Sie suchen etwas anderes?';
