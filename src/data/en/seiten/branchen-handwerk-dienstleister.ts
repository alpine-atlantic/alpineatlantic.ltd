/** Subpage /en/industries/trades-services */
import type { SubPage } from '../../types';

const seite: SubPage = {
  path: '/en/industries/trades-services',
  title: 'Websites & Software for Skilled Trades | Alpine Atlantic',
  description: 'Websites that get found locally and software that cuts office work – for skilled trades and service businesses. Fixed price; pay for websites on completion.',
  waText: 'Hi! I’m interested in a free initial consultation.',
  breadcrumb: [
    { name: 'Industries', href: '/en#branchen' },
  ],
  breadcrumbName: 'Skilled Trades & Services',
  pathline: {
    links: [
      { label: 'Industries', href: '/en#branchen' },
    ],
    current: 'Skilled Trades & Services',
  },
  hero: {
    title: 'Websites and Software for Skilled Trades and Service Businesses',
    lead: 'You’re on the job site or with a customer, not at your desk. We make sure your business gets found in your area, inquiries reach you complete, and quotes and invoices take up less of your time.',
  },
  layoutLabel: 'Industry: skilled trades & services',
  facts: [
    { label: 'Price', value: 'Fixed price; websites can be paid for on completion' },
    { label: 'Contact', value: 'Ambrosius Schmidt' },
    { label: 'Availability', value: 'Reply within 24 hours; around the clock for downtime and maintenance clients' },
  ],
  blocks: [
    {
      id: 'leistungen',
      title: 'What businesses like yours get from us',
      content: [
        {
          type: 'checks',
          items: [
            [
              { text: 'A website that gets found locally:', strong: true },
              ' with your services, your service area and copy that answers your customers’ questions',
            ],
            [
              { text: 'Inquiries that arrive complete:', strong: true },
              ' a form that asks for the key details right away – instead of three callbacks for one inquiry',
            ],
            [
              { text: 'Less office work:', strong: true },
              ' quotes, invoices and recurring emails done faster with AI assistance',
            ],
            [
              { text: 'Customers and jobs in one place:', strong: true },
              ' a simple CRM instead of scraps of paper, Excel and WhatsApp threads',
            ],
            [
              { text: 'Tech you don’t have to worry about:', strong: true },
              ' we take care of updates, backups and security for your website and server',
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
            src: '/assets/website-mockup.webp',
            srcset: '/assets/website-mockup-800.webp 800w, /assets/website-mockup.webp 1200w',
            sizes: '(max-width: 760px) 100vw, 720px',
            alt: 'A website developed by Alpine Atlantic on a laptop',
            width: 1200,
            height: 800,
            loading: 'lazy',
            decoding: 'async',
          },
          caption: 'Fast, easy to understand and just as readable on a phone as on a big screen',
        },
      ],
    },
    {
      id: 'zahlung',
      title: 'Pay for your website on completion',
      content: [
        {
          type: 'p',
          text: 'With a new website, you don’t have to pay anything up front: you get a fixed price in advance, see the finished website, sign off on it and only then pay. We write the copy together with you – you bring the knowledge of your business, we bring the technology.',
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
            { label: 'Web Development, Shop & CRM', href: '/en/web-development' },
            { label: 'AI Automation', href: '/en/ai-automation' },
            { label: 'SEO, GEO & Backlinks', href: '/en/web-development#seo' },
            { label: 'Server Maintenance', href: '/en/server-maintenance' },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'How long does a new website take?',
      a: 'With us, a company website is typically online within one to two weeks – including copy, legal pages and basic search engine optimization. You get the schedule in advance together with the fixed price.',
    },
    {
      q: 'Do I have to pay for the website up front?',
      a: 'No. For new websites, you can pay on completion: you see the finished result, sign off on it and only then pay the agreed fixed price.',
    },
    {
      q: 'Do I need any technical knowledge?',
      a: 'No. You tell us what your business does and who it serves. We handle the technology, design and wording, and run everything by you.',
    },
  ],
  faqInToc: true,
  cta: {
    title: 'More inquiries, less paperwork?',
    text: 'Tell us briefly about your business – you’ll get an honest assessment and a fixed price.',
    mailSubject: 'Inquiry: skilled trades & services',
  },
};

export default seite;
