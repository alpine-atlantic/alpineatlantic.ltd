/** Subpage /en/plc-programmer (English version of /sps-programmierer) */
import type { SubPage } from '../../types';

const seite: SubPage = {
  path: '/en/plc-programmer',
  title: 'Need an External PLC Programmer? | Alpine Atlantic',
  description: 'Contract PLC programmers for machine builders, maintenance teams and operators: at short notice, remote or on site. Source code and docs are yours.',
  waText: 'Hello! We’re looking for an external PLC programmer.',
  breadcrumb: [
    { name: 'PLC Programming', href: '/en/plc-programming' },
  ],
  breadcrumbName: 'External PLC Programmer',
  pathline: {
    links: [
      { label: 'Services', href: '/en#leistungen' },
      { label: 'PLC Programming', href: '/en/plc-programming' },
    ],
    current: 'External programmer',
  },
  hero: {
    title: 'External PLC Programmer: Capacity When You Need It',
    lead: 'The project is waiting, your in-house programmer is fully booked, the position remains unfilled: we take on control engineering tasks on a temporary basis – at short notice, remotely or on site, at a fixed price or on a time-and-materials basis.',
  },
  layoutLabel: 'Service description',
  facts: [
    { label: 'Price', value: 'Fixed price or hourly rate' },
    { label: 'Contact', value: 'Ambrosius Schmidt' },
    { label: 'Availability', value: 'Reply within 24 hours; around the clock for downtime and maintenance clients' },
  ],
  blocks: [
    {
      id: 'fuer-wen-wir-arbeiten',
      title: 'Who we work for',
      content: [
        {
          type: 'checks',
          items: [
            [
              { text: 'Machine and plant builders', strong: true },
              ' who currently have more orders than programmers – design, programming, commissioning at the end customer’s site',
            ],
            [
              { text: 'Plant operators and maintenance teams', strong: true },
              ' who need changes to their machines but have no PLC programmer of their own',
            ],
            [
              { text: 'System integrators and control panel builders', strong: true },
              ' who buy in additional programming capacity for a project',
            ],
            [
              { text: 'Companies with a knowledge gap', strong: true },
              ': the long-serving controls technician is retiring and nobody knows their programs',
            ],
          ],
        },
      ],
    },
    {
      id: 'was-sie-von-uns-bekommen',
      title: 'What you get from us',
      content: [
        {
          type: 'checks',
          items: [
            [
              { text: 'Programming to your specifications:', strong: true },
              ' your libraries, your naming conventions, your programming standard – or, if there isn’t one, a clean proposal',
            ],
            [
              { text: 'New development and extension', strong: true },
              ' of PLC programs, including visualization and interfaces to higher-level systems',
            ],
            [
              { text: 'Commissioning', strong: true },
              ' at your site or your end customer’s, with operator training on request',
            ],
            [
              { text: 'Documentation', strong: true },
              ' worthy of the name: functional description, block overview, interface list, change log',
            ],
            [
              { text: 'Handover without lock-in:', strong: true },
              ' source code, project files and documentation belong to you – no protected blocks, no licensing traps',
            ],
          ],
        },
      ],
    },
    {
      id: 'extern-freelancer-oder-hersteller',
      title: 'External provider, freelancer or manufacturer?',
      content: [
        {
          type: 'p',
          text: 'If you need control engineering capacity at short notice, you essentially have three options. Each has its place – and we’ll tell you honestly when we’re the right choice and when we’re not.',
        },
        { type: 'h3', text: 'The machine manufacturer' },
        {
          type: 'p',
          text: 'Knows their machine best, but is often expensive, slow to schedule and bound by their own priorities. For warranty cases and safety-related changes, however, there’s no way around them – and we’ll tell you so.',
        },
        { type: 'h3', text: 'The individual freelancer' },
        {
          type: 'p',
          text: 'Flexible and inexpensive, but a single person: illness, vacation or the next big contract can leave you without cover again. And documentation is up for negotiation.',
        },
        { type: 'h3', text: 'An external service provider like us' },
        {
          type: 'p',
          text: 'Reliable, with a fixed-price quote and availability outside office hours. Alongside control engineering, we bring software expertise for everything that goes beyond the PLC: data integration, remote maintenance, reporting. And we document our work so that next time, you won’t need us.',
        },
      ],
    },
    {
      id: 'so-beginnt-die-zusammenarbeit',
      title: 'How we get started',
      content: [
        {
          type: 'ablauf',
          items: [
            [
              { text: 'Inquiry.', strong: true },
              ' A brief description: machine, controller type, task, preferred date. Two sentences are enough to start.',
            ],
            [
              { text: 'Initial consultation.', strong: true },
              ' We get back to you within 24 hours, clarify any questions and tell you whether and by when we can deliver.',
            ],
            [
              { text: 'Quote.', strong: true },
              ' A fixed price for well-defined projects, an hourly rate for troubleshooting and ongoing support – either way in writing and without small print.',
            ],
            [
              { text: 'Access.', strong: true },
              ' Remote access to the controller, project files, wiring diagrams, your programming standard. A non-disclosure agreement beforehand on request.',
            ],
            [
              { text: 'Implementation and handover.', strong: true },
              ' Regular short check-ins, testing before any intervention in the running machine, handover with documentation and training.',
            ],
          ],
        },
      ],
    },
    {
      id: 'fernzugriff-oder-vor-ort',
      title: 'Remote or on site?',
      content: [
        {
          type: 'p',
          text: 'We handle most of the programming via remote access – that saves you travel costs and saves us time we can put into your project. Commissioning, work involving the mechanics and anything where you need to see and hear the machine, we do on site. We work in Austria, Germany and Switzerland.',
        },
      ],
    },
    {
      id: 'weiterfuehrend',
      title: 'Further reading',
      content: [
        {
          type: 'related',
          links: [
            { label: 'PLC programming at a glance', href: '/en/plc-programming' },
            { label: 'PLC troubleshooting: machine down', href: '/en/plc-troubleshooting' },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'How quickly are you available?',
      a: 'For troubleshooting and smaller changes, usually within a few days – via remote access, often the same day. Larger projects we plan together with you: tell us your deadline, and we’ll tell you honestly whether it can be met.',
    },
    {
      q: 'Hourly rate or fixed price?',
      a: 'Both, depending on the task. Clearly defined projects – a new program, an extension, retrospective documentation – we do at a fixed price. Troubleshooting and ongoing support are billed on a time-and-materials basis, and you know the hourly rate in advance.',
    },
    {
      q: 'Who owns the source code?',
      a: 'You do. You receive the complete project with symbols, comments and documentation – no password protection on blocks, no dependence on us. On request, we guarantee confidentiality with a non-disclosure agreement.',
    },
    {
      q: 'Do you also work in existing code written by other programmers?',
      a: 'Yes, that’s the norm. We take over existing projects, follow your programming guidelines and libraries, and document every change – so your team can carry on later without having to ask us.',
    },
  ],
  cta: {
    title: 'Need capacity? Let’s talk.',
    text: 'Machine, controller, task, deadline – that’s all we need to tell you within 24 hours whether we can deliver.',
    mailSubject: 'PLC programmer inquiry',
  },
};

export default seite;
