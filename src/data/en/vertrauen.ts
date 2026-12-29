/** English versions of the home page blocks “Your accounts stay yours” and the Alpine Ride case study, plus the cards “Why no inquiries come in” for /en/web-development. */
import type { Link, Rich } from '../types';
import type { Stolperstein } from '../vertrauen';
import { checks, pflichtAnfordern } from './checks';
import { fallstudie as deFallstudie } from '../vertrauen';

export const stolpersteine: Stolperstein[] = [
  {
    title: 'The form never arrives',
    text: 'The inquiry lands in spam or isn’t sent at all. Someone who was ready to buy rarely tries a second time.',
  },
  {
    title: 'The browser warns about your site',
    text: 'An expired certificate or a warning from Google or a virus scanner – and visitors leave before they see what you offer.',
    links: [checks.technik, { label: 'Check the domain for warnings', href: checks.ruf.href }],
  },
  {
    title: 'Outdated software on the server',
    text: 'PHP, the shop or plugins no longer get security updates. Nobody notices until the site is hacked or goes down.',
    links: [{ label: 'Check your PHP version', href: '/en/php-security-updates' }],
  },
  {
    title: 'Mistakes in the legal pages',
    text: 'The cookie banner, imprint or privacy policy don’t match the site. That costs trust and can lead to legal warnings.',
    links: [pflichtAnfordern],
  },
  {
    title: 'Nobody tracks where inquiries come from',
    text: 'Without numbers, no one knows whether Google, ads or referrals bring in customers – or where money is wasted.',
  },
  {
    title: 'Someone else holds the keys',
    text: 'The domain or server sits with a former web provider. Every small change then takes weeks.',
    links: [{ label: 'Your accounts stay yours', href: '/en#zugaenge' }],
  },
];

export const zugaenge = {
  title: 'Your accounts stay yours',
  items: [
    { title: 'Accounts in your name', text: 'Your Google Business Profile, ad accounts and payment accounts are in your name. We are only added as a manager.' },
    { title: 'Handover at any time', text: 'Whatever we run for you – hosting, DNS and analytics – we transfer to you in full whenever you ask.' },
    { title: 'Code and documentation', text: 'If you leave, you get the source code, access details and documentation. Nobody has to start from scratch.' },
    { title: 'Ad spend goes direct', text: 'You pay your ad budget straight to Google or Meta. It is never part of our fee.' },
    { title: 'No minimum term', text: 'Support and hosting can be cancelled with one month’s notice to the end of a month, unless the quote says otherwise.' },
  ],
  link: { label: 'Terms and conditions', href: '/en/terms' } as Link,
};

export const fallstudie = {
  ...deFallstudie,
  tag: 'Client project · transfer service · Tyrol',
  title: 'Alpine Ride: from nothing online to online booking',
  text: 'An airport and ski transfer service in Tyrol had no online presence yet. We built the website, booking and admin from scratch and have looked after them ever since.' as Rich,
  vorherTitel: 'Starting point',
  vorher: ['No website', 'No prices and no booking online', 'No way to tell where inquiries came from'],
  jetztTitel: 'Delivered',
  jetzt: [
    'Website online since October 2026, in five languages',
    'Fixed-price calculator: see the price for over 600 places instantly',
    'Online booking with online payment',
    'Admin for the owner: inquiries, calendar, prices and customers in one place, with alerts on the phone',
    'Google Business Profile maintained, tracking only with consent',
    'Google, ad and payment accounts are in the owner’s name',
  ],
  hinweis: 'We deliberately don’t quote inquiry or booking numbers yet: the first winter season with the new website is still running.',
  link: { label: 'Visit alpine-ride.at', href: 'https://alpine-ride.at', external: true } as Link,
  image: {
    ...deFallstudie.image,
    alt: 'Home page of the transfer website Alpine Ride with a booking form for Innsbruck airport transfers',
  },
};
