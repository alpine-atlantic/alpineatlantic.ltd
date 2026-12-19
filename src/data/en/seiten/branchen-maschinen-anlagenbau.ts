/** Subpage /en/industries/machine-building */
import type { SubPage } from '../../types';

const seite: SubPage = {
  path: '/en/industries/machine-building',
  title: 'PLC & Software for Machine Builders | Alpine Atlantic',
  description: 'Interim controls and software capacity for machine and plant builders: PLC code to your standard, commissioning, HMI and machine data into your ERP.',
  waText: 'Hi! I’m interested in a free initial consultation.',
  breadcrumb: [
    { name: 'Industries', href: '/en#branchen' },
  ],
  breadcrumbName: 'Machine & Plant Building',
  pathline: {
    links: [
      { label: 'Industries', href: '/en#branchen' },
    ],
    current: 'Machine & Plant Building',
  },
  hero: {
    title: 'Controls Engineering and Software for Machine and Plant Builders',
    lead: 'More orders than programmers, a commissioning job at your end customer’s site, machine data that needs to get into the ERP: we take on controls and software work for as long as you need us – to your standards, fully documented and at a fixed price.',
  },
  layoutLabel: 'Industry: machine & plant building',
  facts: [
    { label: 'Price', value: 'Fixed price or hourly rate' },
    { label: 'Contact', value: 'Ambrosius Schmidt' },
    { label: 'Availability', value: 'Reply within 24 hours; around the clock for downtime and maintenance clients' },
  ],
  blocks: [
    {
      id: 'aufgaben',
      title: 'Typical tasks we take on',
      content: [
        {
          type: 'checks',
          items: [
            [
              { text: 'PLC programming to your standard:', strong: true },
              ' using your libraries and naming conventions – as a new build, an extension or a modernization',
            ],
            [
              { text: 'Commissioning:', strong: true },
              ' at your facility or at your end customer’s site, with operator training if you wish',
            ],
            [
              { text: 'Visualization (HMI):', strong: true },
              ' operator interfaces and fault messages in plain language instead of error codes',
            ],
            [
              { text: 'Retroactive documentation:', strong: true },
              ' analyzing existing programs, adding comments and documenting them so they’re easy to follow',
            ],
            [
              { text: 'Putting machine data to work:', strong: true },
              ' via OPC UA into analytics, your ERP or the cloud – so KPIs no longer have to be recorded by hand',
            ],
            [
              { text: 'Test benches and test automation:', strong: true },
              ' software that automates sequences and captures results reliably',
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
            src: '/assets/sps-schaltschrank-32.webp',
            srcset: '/assets/sps-schaltschrank-32-800.webp 800w, /assets/sps-schaltschrank-32.webp 1200w',
            sizes: '(max-width: 760px) 100vw, 720px',
            alt: 'Open control cabinet with PLC CPU, I/O modules and operator panel in a production hall',
            width: 1200,
            height: 800,
            loading: 'lazy',
            decoding: 'async',
          },
          caption: 'Controller, operator panel, wiring – we work where the equipment runs',
        },
      ],
    },
    {
      id: 'zusammenarbeit',
      title: 'How we work with your team',
      content: [
        {
          type: 'p',
          text: 'We follow your programming standard, check in with you at short intervals and test before we touch a running system. Clearly defined packages – a program, an extension, a retroactive documentation job – come at a fixed price; troubleshooting and ongoing support are billed by time spent, at an hourly rate quoted up front. You receive complete project files with no protected blocks.',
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
            { label: 'PLC Programming', href: '/en/plc-programming' },
            { label: 'External PLC Programmer', href: '/en/plc-programmer' },
            { label: 'PLC Troubleshooting', href: '/en/plc-troubleshooting' },
            { label: 'Engineering & Automotive Software', href: '/en/automotive-software' },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Can you step in at short notice?',
      a: 'For troubleshooting and smaller changes, usually within a few days – via remote access, often the same day. Larger projects we plan together: tell us your deadline, and we’ll tell you honestly whether it can be met.',
    },
    {
      q: 'Do you work with our libraries and guidelines?',
      a: 'Yes. We take over existing projects, follow your programming guidelines and libraries, and document every change so your team can carry on without us later.',
    },
    {
      q: 'Who owns the source code?',
      a: 'You do. You receive the complete project with symbols, comments and documentation – with no password protection on any blocks. On request, we’ll guarantee confidentiality with a non-disclosure agreement.',
    },
  ],
  faqInToc: true,
  cta: {
    title: 'Need capacity? Let’s talk.',
    text: 'Machine, controller, task, deadline – that’s all we need to tell you within 24 hours whether we can deliver.',
    mailSubject: 'Inquiry: machine & plant building',
  },
};

export default seite;
