/**
 * Startseite: „Ihre Zugänge bleiben Ihre“ und die Fallstudie Alpine Ride. Dazu die Karten „Warum keine Anfragen kommen“ für /webentwicklung.
 * Fallstudie nur mit belegten Fakten (Projektnotizen alpine-ride, Stand 18.12.2026); Nennung mit Murat abgesprochen.
 * Keine Ergebniszahlen, solange keine ausgewertet sind. Kündigungsfrist wie in den AGB (Abschnitt Hosting und Wartung).
 */
import type { Image, Link, Rich } from './types';
import { checks, pflichtAnfordern } from './checks';

export interface Stolperstein {
  title: string;
  text: string;
  links?: Link[];
}

export const stolpersteine: Stolperstein[] = [
  {
    title: 'Das Formular kommt nicht an',
    text: 'Die Anfrage landet im Spam-Ordner oder wird gar nicht verschickt. Wer bereit war zu bestellen, versucht es selten ein zweites Mal.',
  },
  {
    title: 'Der Browser warnt vor Ihrer Seite',
    text: 'Ein abgelaufenes Zertifikat oder eine Warnung von Google oder einem Virenscanner – und Besucher brechen ab, bevor sie Ihr Angebot sehen.',
    links: [checks.technik, { label: 'Warnungen zur Domain prüfen', href: checks.ruf.href }],
  },
  {
    title: 'Veraltete Software auf dem Server',
    text: 'PHP, Shop oder Plugins bekommen keine Sicherheitsupdates mehr. Das fällt erst auf, wenn die Seite gehackt ist oder ausfällt.',
    links: [{ label: 'PHP-Version prüfen', href: '/php-sicherheitsupdates' }],
  },
  {
    title: 'Pflichtangaben mit Fehlern',
    text: 'Cookie-Banner, Impressum oder Datenschutzerklärung passen nicht zur Seite. Das kostet Vertrauen und kann Abmahnungen nach sich ziehen.',
    links: [pflichtAnfordern],
  },
  {
    title: 'Niemand misst, woher Anfragen kommen',
    text: 'Ohne Auswertung weiß keiner, ob Google, Werbung oder Empfehlungen die Kunden bringen – und wo Geld verpufft.',
  },
  {
    title: 'Die Zugänge hat jemand anderes',
    text: 'Domain oder Server liegen beim früheren Webdienstleister. Jede kleine Änderung dauert dann Wochen.',
    links: [{ label: 'Ihre Zugänge bleiben Ihre', href: '/#zugaenge' }],
  },
];

export const zugaenge = {
  title: 'Ihre Zugänge bleiben Ihre',
  items: [
    { title: 'Konten auf Ihren Namen', text: 'Google-Unternehmensprofil, Werbe- und Zahlungskonten laufen auf Sie. Wir sind dort nur als Verwalter eingetragen.' },
    { title: 'Übertragung jederzeit', text: 'Was wir für Sie betreiben – Hosting, DNS und Statistik –, übertragen wir auf Wunsch vollständig an Sie.' },
    { title: 'Code und Dokumentation', text: 'Wenn Sie gehen, bekommen Sie Quellcode, Zugänge und Dokumentation. Niemand muss bei null anfangen.' },
    { title: 'Werbebudget direkt', text: 'Ihr Werbebudget zahlen Sie direkt an Google oder Meta. Es ist nie Teil unseres Honorars.' },
    { title: 'Ohne Mindestlaufzeit', text: 'Betreuung und Hosting sind mit einem Monat Frist zum Monatsende kündbar, wenn im Angebot nichts anderes steht.' },
  ],
  link: { label: 'Allgemeine Geschäftsbedingungen', href: '/agb' } as Link,
};

export const fallstudie = {
  tag: 'Kundenprojekt · Transferdienst · Tirol',
  title: 'Alpine Ride: vom Start bei null zur Onlinebuchung',
  text: 'Ein Flughafen- und Skitransfer in Tirol hatte noch keinen Online-Auftritt. Wir haben Website, Buchung und Verwaltung von Grund auf gebaut und betreuen sie seitdem.' as Rich,
  vorherTitel: 'Ausgangslage',
  vorher: ['Keine Website', 'Keine Preise und keine Buchung im Netz', 'Keine Messung, woher Anfragen kommen'],
  jetztTitel: 'Umgesetzt',
  jetzt: [
    'Website seit Oktober 2026 online, in fünf Sprachen',
    'Fixpreis-Rechner: Preis für über 600 Orte sofort sehen',
    'Onlinebuchung mit Online-Zahlung',
    'Verwaltung für den Inhaber: Anfragen, Kalender, Preise und Kunden an einem Ort, mit Meldung aufs Handy',
    'Google-Unternehmensprofil gepflegt, Messung nur nach Einwilligung',
    'Google-, Werbe- und Zahlungskonto laufen auf den Inhaber',
  ],
  hinweis: 'Zahlen zu Anfragen und Buchungen nennen wir hier bewusst noch nicht: Die erste Wintersaison mit der neuen Website läuft gerade.',
  link: { label: 'alpine-ride.at ansehen', href: 'https://alpine-ride.at', external: true } as Link,
  image: {
    src: '/assets/projekt-alpineride-2026-12.webp',
    srcset: '/assets/projekt-alpineride-2026-12-800.webp 800w, /assets/projekt-alpineride-2026-12.webp 1400w',
    sizes: '(min-width: 1200px) 560px, (min-width: 900px) 46vw, 92vw',
    alt: 'Startseite der Transfer-Website Alpine Ride mit Buchungsformular für den Flughafentransfer Innsbruck',
    width: 1400,
    height: 875,
    loading: 'lazy',
    decoding: 'async',
  } as Image,
};
