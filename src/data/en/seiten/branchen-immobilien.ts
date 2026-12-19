/** Subpage /en/industries/real-estate */
import type { SubPage } from '../../types';

const seite: SubPage = {
  path: '/en/industries/real-estate',
  title: 'Website & CRM for Agents & Property Managers | Alpine Atlantic',
  description: 'Website and CRM in one for real estate agents and property managers: listings, contacts and viewings in one place, auto-published ads, multilingual.',
  waText: 'Hi! I’m interested in a free initial consultation.',
  breadcrumb: [
    { name: 'Industries', href: '/en#branchen' },
  ],
  breadcrumbName: 'Real Estate Agents & Property Management',
  pathline: {
    links: [
      { label: 'Industries', href: '/en#branchen' },
    ],
    current: 'Real Estate Agents & Property Management',
  },
  hero: {
    title: 'Websites and CRM for Real Estate Agents and Property Managers',
    lead: 'Properties, prospects, owners and viewing appointments in one place – and whatever you approve appears on your website automatically. We build your website and CRM as one integrated system, multilingual if you need it.',
  },
  layoutLabel: 'Industry: real estate agents & property management',
  facts: [
    { label: 'Price', value: 'Fixed price after the initial consultation' },
    { label: 'Contact', value: 'Ambrosius Schmidt' },
    { label: 'Availability', value: 'Reply within 24 hours; around the clock for downtime and maintenance clients' },
  ],
  blocks: [
    {
      id: 'makler',
      title: 'For real estate agents',
      content: [
        {
          type: 'checks',
          items: [
            [
              { text: 'Properties with photos and brochure:', strong: true },
              ' maintained in the CRM and published as a listing on your website at the push of a button',
            ],
            [
              { text: 'Contacts:', strong: true },
              ' buyers, tenants and owners, linked to the matching properties',
            ],
            [
              { text: 'Viewing appointments:', strong: true },
              ' a calendar that links each appointment to a contact and a property',
            ],
            [
              { text: 'Multilingual:', strong: true },
              ' website and listings in several languages if your clients come from abroad',
            ],
          ],
        },
      ],
    },
    {
      content: [
        {
          type: 'figure',
          image: {
            src: '/assets/projekt-prince-properties-2026.webp',
            srcset: '/assets/projekt-prince-properties-2026-800.webp 800w, /assets/projekt-prince-properties-2026.webp 1400w',
            sizes: '(max-width: 760px) 100vw, 720px',
            alt: 'Homepage of the real estate agency Prince Properties with a view of Pattaya Bay',
            width: 1400,
            height: 875,
            loading: 'lazy',
            decoding: 'async',
          },
          caption: 'From our work: the trilingual website of Prince Properties in Pattaya',
        },
      ],
    },
    {
      id: 'hausverwaltungen',
      title: 'For property management companies',
      content: [
        {
          type: 'checks',
          items: [
            [
              { text: 'A website that builds trust:', strong: true },
              ' encrypted, readable on mobile, with contact persons and emergency numbers at a glance',
            ],
            [
              { text: 'Report damage and requests online:', strong: true },
              ' a form tenants and owners use to submit reports with all the necessary details',
            ],
            [
              { text: 'Contact management:', strong: true },
              ' owners, tenants and contractors neatly organized in the CRM instead of scattered across inboxes',
            ],
          ],
        },
      ],
    },
    {
      id: 'praxis',
      title: 'A real-world example',
      content: [
        {
          type: 'p',
          text: [
            'For the real estate agency ',
            { text: 'Prince Properties', href: 'https://www.prince.properties', external: true },
            ' in Pattaya, we built the website: trilingual in German, English and Thai, with properties for sale and for rent, photos, and inquiries that go straight to the agency.',
          ],
        },
      ],
    },
    {
      id: 'passende-leistungen',
      title: 'Related services',
      toc: false,
      content: [
        {
          type: 'related',
          links: [
            { label: 'Custom CRM Tools', href: '/en/web-development#crm' },
            { label: 'Web Development', href: '/en/web-development' },
            { label: 'Server Maintenance', href: '/en/server-maintenance' },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Will I still need a CRM subscription?',
      a: 'No. The CRM runs on your server, there are no per-user license fees, and the data belongs to you.',
    },
    {
      q: 'Can existing data be migrated?',
      a: 'Yes, as long as it can be exported, for example as an Excel or CSV file from the software you use now. How much work the migration involves is something we clarify in the initial consultation.',
    },
    {
      q: 'Does it work in multiple languages?',
      a: 'Yes. The website, the listings and, if you wish, the CRM interface can be set up in several languages – the Prince Properties website runs in three.',
    },
  ],
  faqInToc: true,
  cta: {
    title: 'Properties, contacts, website – all in one?',
    text: 'Show us how you work today. We’ll tell you honestly what a CRM of your own would do for you and what it costs.',
    mailSubject: 'Inquiry: real estate',
  },
};

export default seite;
