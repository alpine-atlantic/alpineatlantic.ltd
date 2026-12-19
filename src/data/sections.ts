/** Abschnitte der Startseite in Reihenfolge. Die Zählung „01 / 10“ entsteht aus dieser Liste. */

export interface SectionMeta {
  id: string;
  titleId: string;
  label: string;
  title: string;
  lead?: string;
  className?: string;
}

export const sections = [
  { id: 'leistungen', titleId: 'leistungen-title', label: 'Leistungen', title: 'Was wir für Ihren Betrieb tun' },
  {
    id: 'anliegen',
    titleId: 'anliegen-title',
    label: 'Wegweiser',
    title: 'Was liegt bei Ihnen gerade an?',
    lead: 'Wählen Sie Ihre Lage – Sie sehen sofort, wie wir helfen, wie abgerechnet wird und wo Sie mehr erfahren.',
  },
  {
    id: 'stolpersteine',
    titleId: 'stolpersteine-title',
    label: 'Stolpersteine',
    title: 'Warum keine Anfragen kommen',
    lead: 'Die häufigsten Gründe sind meist schnell behoben. Einige prüfen Sie mit unseren kostenlosen Werkzeugen gleich selbst.',
  },
  { id: 'branchen', titleId: 'branchen-title', label: 'Branchen', title: 'Wo wir zu Hause sind', className: 'band' },
  { id: 'passt', titleId: 'passt-title', label: 'Passen wir zusammen?', title: 'Ehrlich vorab: für wen wir arbeiten' },
  { id: 'ablauf', titleId: 'ablauf-title', label: 'Ablauf', title: 'So läuft eine Zusammenarbeit', lead: 'Wir arbeiten remote: Besprechungen per Video oder Telefon, Zugriff auf Ihre Systeme über gesicherte Verbindungen.', className: 'band band-ton' },
  {
    id: 'preise',
    titleId: 'preise-title',
    label: 'Preise',
    title: 'So rechnen wir ab',
    lead: 'Drei Modelle, je nach Aufgabe. In allen drei Fällen steht vor Beginn schriftlich fest, was gilt.',
  },
  { id: 'fallstudie', titleId: 'fallstudie-title', label: 'Fallstudie', title: 'Vorher und nachher: ein Projekt im Detail', className: 'band' },
  { id: 'projekte', titleId: 'projekte-title', label: 'Projekte', title: 'Projekte, die zeigen, wie wir arbeiten' },
  { id: 'ueber-uns', titleId: 'ueber-title', label: 'Über uns', title: 'Zwei Welten, ein Ansprechpartner' },
  { id: 'faq', titleId: 'faq-title', label: 'Häufige Fragen', title: 'Was Kunden uns vor dem ersten Gespräch fragen', className: 'band' },
  {
    id: 'kontakt',
    titleId: 'kontakt-title',
    label: 'Kontakt',
    title: 'Kostenlose Erstberatung',
    lead: 'Schildern Sie kurz Ihr Anliegen – wir melden uns innerhalb von 24 Stunden mit einer ehrlichen Einschätzung. Bei Anlagenstillstand und für Wartungskunden erreichen Sie uns im Notfall rund um die Uhr per Telefon oder WhatsApp.',
    className: 'contact',
  },
] as const satisfies readonly SectionMeta[];

export type SectionId = (typeof sections)[number]['id'];
