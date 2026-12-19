/** Subpage /en/ai-automation (English version of /ki-automatisierung) */
import type { SubPage } from '../../types';

const seite: SubPage = {
  path: '/en/ai-automation',
  title: 'AI Automation for Small Businesses | Alpine Atlantic',
  description: 'AI automation for SMEs: handle quotes, invoices, documents and emails automatically – with the tools you already use, at a fixed price.',
  waText: 'Hello! I’m interested in AI automation.',
  breadcrumb: [
    { name: 'Services', href: '/en#leistungen' },
  ],
  breadcrumbName: 'AI Automation',
  pathline: {
    links: [
      { label: 'Services', href: '/en#leistungen' },
    ],
    current: '02 · AI Automation',
  },
  hero: {
    title: 'AI Automation for SMEs: No More Busywork',
    lead: 'Every week, small and medium-sized businesses lose hours to tasks a computer could handle more reliably. We digitize your processes with AI – pragmatically, affordably and without turning your familiar workflows upside down.',
  },
  layoutLabel: 'Service description',
  facts: [
    { label: 'Price', value: 'Fixed price after initial consultation' },
    { label: 'Contact', value: 'Ambrosius Schmidt' },
    { label: 'Availability', value: 'Reply within 24 hours; around the clock for downtime and maintenance clients' },
  ],
  blocks: [
    {
      id: 'woran-sie-merken-dass-automatisierung-si',
      title: 'Signs that automation will pay off',
      content: [
        {
          type: 'checks',
          items: [
            'Your team copies data from one system into another – week after week',
            'Writing quotes and invoices takes longer than the actual work',
            'The same customer questions land in your inbox every day',
            'Documents, delivery notes or forms are typed up and filed by hand',
            'Important tasks get pushed aside because day-to-day business eats up all your time',
          ],
        },
      ],
    },
    {
      content: [
        {
          type: 'figure',
          image: {
            src: '/assets/ki-automatisierung.webp',
            srcset: '/assets/ki-automatisierung-800.webp 800w, /assets/ki-automatisierung.webp 1200w',
            sizes: '(max-width: 760px) 100vw, 720px',
            alt: 'Laptop showing a CRM dashboard and automated workflows in an office',
            width: 1200,
            height: 800,
            loading: 'lazy',
            decoding: 'async',
          },
          caption: 'Automation in everyday work – data flows without anyone retyping it',
        },
      ],
    },
    {
      id: 'was-wir-fuer-sie-automatisieren',
      title: 'What we automate for you',
      content: [
        {
          type: 'p',
          text: 'We analyze your workflows and build AI-powered automations that fit into the tools you already use – email, Excel, industry software, CRM or online store. Typical projects:',
        },
        {
          type: 'checks',
          items: [
            [
              { text: 'Document processing:', strong: true },
              ' Automatically read, check and file incoming invoices, delivery notes and forms',
            ],
            [
              { text: 'Quotes and invoicing:', strong: true },
              ' Turn an inquiry into a quote – in minutes instead of hours',
            ],
            [
              { text: 'Email and customer service automation:', strong: true },
              ' Answer recurring inquiries automatically and neatly pre-sort the rest',
            ],
            [
              { text: 'Data transfer between systems:', strong: true },
              ' No more copy-pasting between programs',
            ],
            [
              { text: 'Reports and analytics:', strong: true },
              ' Compile key figures automatically instead of by hand every month',
            ],
          ],
        },
      ],
    },
    {
      id: 'so-laeuft-ihr-projekt-ab',
      title: 'How your project works',
      content: [
        {
          type: 'p',
          text: 'It starts with a free consultation: we listen to where your time is being lost. Then you receive a concept with a fixed price. Once it’s built, we test it together in your real day-to-day operations – and stay by your side – with an around-the-clock emergency hotline for maintenance clients.',
        },
      ],
    },
  ],
  faq: [
    {
      q: 'How much does AI automation cost for a small business?',
      a: 'That depends on the scope. After a free initial consultation, we send you a concept with a fixed price – no hidden costs. Many automations pay for themselves within a few months through the working time they save.',
    },
    {
      q: 'Which processes can be automated with AI?',
      a: 'Typical examples: creating quotes and invoices, processing incoming emails and documents, transferring data between systems, coordinating appointments and answering recurring customer inquiries.',
    },
    {
      q: 'Do we need new software or new systems for this?',
      a: 'Usually not. We build the automation around the tools you already have – email, Excel, your industry software or your CRM. Your team keeps working as usual, just without the tedious routine steps.',
    },
  ],
  faqInToc: true,
  cta: {
    title: 'Where is your business losing time?',
    text: 'Tell us – we’ll give you an honest answer on what can be automated and what’s worth it.',
    mailSubject: 'AI automation',
  },
};

export default seite;
