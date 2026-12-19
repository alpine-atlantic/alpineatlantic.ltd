/** English home page hero: header image with message and booking, then entry points A/B and promises. */
import type { Link } from '../types';
import { site } from './site';
import { hero as de } from '../hero';
import type { IconName } from '../../lib/icons';

export const hero = {
  kicker: 'IT services for industry and SMEs · Austria · Germany · Switzerland',
  title: 'More inquiries. Less downtime.',
  lead: 'Websites that bring in inquiries, and control systems that keep running: Alpine Atlantic combines software and industrial automation – with one contact who understands both, and a fixed price before any work begins.',
  cta: { label: 'Book a free consultation', href: site.terminPage } as Link,
  links: [
    { label: 'Prefer to write?', href: '#kontakt' },
    { label: 'Are we a good fit?', href: '#passt' },
  ] as Link[],
  bild: de.bild,
  bildHinweis: 'Image: AI-generated',
  entriesLabel: 'Where to start',
  entries: [
    {
      tag: 'Entry A · Industry',
      title: 'Industry & control engineering',
      text: 'The machine is down, the control system needs extending or you’re short a programmer: PLC programming, troubleshooting, engineering.',
      more: 'Control engineering',
      href: '/en/plc-programming',
    },
    {
      tag: 'Entry B · Office & sales',
      title: 'Software, AI & web',
      text: 'A website, shop or CRM that brings in inquiries, and automation that takes work off your plate – run securely on your own server.',
      more: 'Software & web',
      href: '/en/web-development',
    },
  ],
  promises: [
    { icon: 'tag', title: 'Fixed price', text: 'A quote before we start, no extras without your OK.' },
    { icon: 'user', title: 'One contact', text: 'The same person from the first call to ongoing support.' },
    { icon: 'clock', title: 'Emergency hotline for downtime', text: 'Around the clock if a machine is down and for maintenance clients. We answer inquiries within 24 hours.' },
  ] as { icon: IconName; title: string; text: string }[],
};
