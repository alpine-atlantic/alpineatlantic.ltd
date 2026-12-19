/** Kopfbereich der Startseite: Titelbild mit Botschaft und Terminbuchung, darunter Einstiege A/B und Versprechen. */
import type { Image, Link } from './types';
import { site } from './site';
import type { IconName } from '../lib/icons';

export const hero = {
  kicker: 'IT-Dienstleister für Industrie und Mittelstand · Österreich · Deutschland · Schweiz',
  title: 'Mehr Anfragen. Weniger Stillstand.',
  lead: 'Websites, die Anfragen bringen, und Steuerungen, die laufen: Alpine Atlantic verbindet Software und Industrietechnik – mit einem Ansprechpartner, der beides versteht, und einem Festpreis, bevor die Arbeit beginnt.',
  cta: { label: 'Kostenloses Erstgespräch buchen', href: site.terminPage } as Link,
  links: [
    { label: 'Lieber schreiben', href: '#kontakt' },
    { label: 'Passen wir zusammen?', href: '#passt' },
  ] as Link[],
  /** Titelbild (dekorativ, daher leerer Alt-Text). KI-generiert mit Gemini am 18.12.2026; Original liegt außerhalb des Repos. */
  bild: {
    src: '/assets/titelbild-alpen-meer-1600.webp',
    srcset: '/assets/titelbild-alpen-meer-960.webp 960w, /assets/titelbild-alpen-meer-1600.webp 1600w, /assets/titelbild-alpen-meer.webp 2400w',
    sizes: '100vw',
    alt: '',
    width: 1600,
    height: 893,
    fetchpriority: 'high',
    decoding: 'async',
  } as Image,
  bildHinweis: 'Bild: KI-generiert',
  entriesLabel: 'Ihr Einstieg',
  entries: [
    {
      tag: 'Einstieg A · Industrie',
      title: 'Industrie & Steuerungstechnik',
      text: 'Die Anlage steht, die Steuerung soll erweitert werden oder der Programmierer fehlt: SPS-Programmierung, Fehlersuche, Engineering.',
      more: 'Zur Steuerungstechnik',
      href: '/sps-programmierung',
    },
    {
      tag: 'Einstieg B · Büro & Vertrieb',
      title: 'Software, KI & Web',
      text: 'Website, Shop oder CRM, das Anfragen bringt, und Automatisierung, die im Alltag Arbeit abnimmt – sicher betrieben auf Ihrem Server.',
      more: 'Zu Software & Web',
      href: '/webentwicklung',
    },
  ],
  promises: [
    { icon: 'tag', title: 'Festpreis', text: 'Angebot vor Beginn, keine Nachträge ohne Ihr Ja.' },
    { icon: 'user', title: 'Ein Ansprechpartner', text: 'Vom Erstgespräch bis zur Betreuung dieselbe Person.' },
    { icon: 'clock', title: 'Notfall-Hotline bei Stillstand', text: 'Bei Anlagenstillstand und für Wartungskunden rund um die Uhr. Anfragen beantworten wir in 24 Stunden.' },
  ] as { icon: IconName; title: string; text: string }[],
};
