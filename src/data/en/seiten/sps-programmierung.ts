/** Subpage /en/plc-programming (English version of /sps-programmierung) */
import type { SubPage } from '../../types';

const seite: SubPage = {
  path: '/en/plc-programming',
  title: 'PLC Programming & Control Engineering | Alpine Atlantic',
  description: 'PLC programming services: new development, extensions, troubleshooting and documentation of control systems. Fixed price after analysis, emergency hotline for downtime.',
  waText: 'Hello! I have a question about PLC programming.',
  breadcrumb: [
    { name: 'Services', href: '/en#leistungen' },
  ],
  breadcrumbName: 'PLC Programming',
  pathline: {
    links: [
      { label: 'Services', href: '/en#leistungen' },
    ],
    current: '01 · PLC Programming',
  },
  hero: {
    title: 'PLC Programming: Build, Extend and Rescue Control Systems',
    lead: 'Whether it’s new development, extending an existing machine or tracking down a fault against the clock: we program programmable logic controllers for machines and plants – cleanly documented, at a fixed price, and reachable around the clock if a machine is down.',
  },
  layoutLabel: 'Service description',
  facts: [
    { label: 'Price', value: 'Fixed price after analysis' },
    { label: 'Contact', value: 'Ambrosius Schmidt' },
    { label: 'Availability', value: 'Reply within 24 hours; around the clock for downtime and maintenance clients' },
  ],
  blocks: [
    {
      id: 'wann-sie-uns-rufen-sollten',
      title: 'When to call us',
      content: [
        {
          type: 'checks',
          items: [
            'Your machine is down and the fault can’t be found in the control program',
            'The original programmer is no longer available – and nobody understands the code',
            'Your machine needs extending, but the manufacturer is quoting sky-high prices',
            'A new plant needs a complete control solution, including HMI visualization',
            'The documentation for your control system is incomplete or missing',
            'Your in-house programmer is fully booked and a project is waiting',
          ],
        },
      ],
    },
    {
      id: 'unsere-leistungen-in-der-steuerungstechn',
      title: 'Our control engineering services',
      content: [
        {
          type: 'checks',
          items: [
            [
              { text: 'New development:', strong: true },
              ' Complete PLC programs for machines and plants – from specification to commissioning',
            ],
            [
              { text: 'Troubleshooting:', strong: true },
              ' Systematic ',
              { text: 'troubleshooting of existing control systems', href: '/en/plc-troubleshooting' },
              ', remotely as well',
            ],
            [
              { text: 'Extension & modernization:', strong: true },
              ' New functions, new sensors, integration with higher-level systems',
            ],
            [
              { text: 'Retrospective documentation:', strong: true },
              ' Analyzing existing programs, cleaning them up and documenting them so they can be followed',
            ],
            [
              { text: 'Visualization (HMI):', strong: true },
              ' Operator interfaces your staff understand – fault messages in plain language instead of error codes',
            ],
            [
              { text: 'Integration with IT systems:', strong: true },
              ' Getting machine data into your reports, your ERP or your cloud',
            ],
            [
              { text: 'External PLC programmer:', strong: true },
              ' ',
              { text: 'Temporary capacity', href: '/en/plc-programmer' },
              ' when your team is fully booked or a position stays vacant',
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
            alt: 'Open control cabinet with PLC CPU, I/O modules and operator panel',
            width: 1200,
            height: 800,
            loading: 'lazy',
            decoding: 'async',
          },
          caption: 'Controller, operator panel, wiring – we work where the machine runs',
        },
      ],
    },
    {
      id: 'sps-software-sprachen-plattformen-schnit',
      title: 'PLC software: languages, platforms, interfaces',
      content: [
        {
          type: 'p',
          text: 'A PLC is only as good as the program running on it. We program in the standardized IEC 61131-3 languages – Structured Text (ST), Function Block Diagram (FBD), Ladder Diagram (LD) and Sequential Function Chart (SFC) – and choose, for each task, the language your maintenance technician will still be able to read later. For us, readable code isn’t a matter of aesthetics; it’s what makes sure you don’t become dependent on us.',
        },
        { type: 'h3', text: 'Platforms' },
        {
          type: 'p',
          text: 'We work across manufacturers with the controllers and development environments commonly used in machine and plant building, including Siemens (TIA Portal, STEP 7), Beckhoff TwinCAT and CODESYS-based systems. We’ll establish which controller you have during the initial consultation – usually a photo of the rating plate is enough.',
        },
        { type: 'h3', text: 'Interfaces and networking' },
        {
          type: 'p',
          text: 'Fieldbuses such as PROFINET, PROFIBUS, EtherCAT and Modbus, plus OPC UA for the path upward into your control system, database or cloud. Because we develop software as well as control systems, our work doesn’t stop at the cabinet door: machine data ends up where you need it – in your reports, your ERP or on the shift supervisor’s phone.',
        },
      ],
    },
    {
      id: 'so-laeuft-ein-sps-projekt-bei-uns-ab',
      title: 'How a PLC project works with us',
      content: [
        {
          type: 'ablauf',
          items: [
            [
              { text: 'Initial consultation.', strong: true },
              ' You describe the machine and the task – by phone, via WhatsApp or using the form. Free, no obligation, usually on the same day.',
            ],
            [
              { text: 'Analysis.', strong: true },
              ' We review the program, documentation and machine – remotely or on site – and tell you honestly what is feasible.',
            ],
            [
              { text: 'Fixed-price quote.', strong: true },
              ' A clearly defined scope, a fixed price and a realistic schedule. No surprises on the invoice.',
            ],
            [
              { text: 'Implementation.', strong: true },
              ' Programming and, where possible, testing in simulation before we touch the running machine.',
            ],
            [
              { text: 'Commissioning and documentation.', strong: true },
              ' On site or remotely, with training for your staff and complete documentation at handover.',
            ],
            [
              { text: 'Support.', strong: true },
              ' After that, we’re there for you – around the clock if a machine is down, weekends included.',
            ],
          ],
        },
      ],
    },
    {
      id: 'warum-alpine-atlantic',
      title: 'Why Alpine Atlantic?',
      content: [
        {
          type: 'p',
          text: 'We bring together two worlds that rarely meet: classic control engineering and modern software development. For you, that means your PLC solution isn’t just robust – it can also be connected if you want, with clean interfaces to data analysis, remote maintenance and your business systems. And when things go wrong, you can reach us even at three in the morning.',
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
            { label: 'PLC troubleshooting: machine down', href: '/en/plc-troubleshooting' },
            { label: 'Hire an external PLC programmer', href: '/en/plc-programmer' },
            { label: 'Engineering & automotive software', href: '/en/automotive-software' },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Our machine is down – how quickly can you help?',
      a: 'Get in touch any time – at night and on weekends too. Many control problems can be analyzed and fixed via remote access. After an initial analysis, we’ll tell you honestly what is possible and how long it will take.',
    },
    {
      q: 'Which PLC systems do you work with?',
      a: 'We work across manufacturers with the industry’s common platforms and development environments, programming in the IEC 61131-3 languages. Tell us which controller you have – in the free initial consultation we’ll clarify whether and how we can help.',
    },
    {
      q: 'How much does PLC programming cost?',
      a: 'That depends on the scope – troubleshooting is a different matter from a complete new development with visualization. After a short analysis, you’ll receive a fixed-price quote from us. Emergency call-outs are billed on a time-and-materials basis, and we tell you the hourly rate up front.',
    },
    {
      q: 'Do you also take over machines whose original programmer is no longer available?',
      a: 'Yes, that’s one of our most common cases. We analyze the existing code, document it retrospectively and take over maintenance and further development – so your machine no longer depends on a single person.',
    },
    {
      q: 'Do you also work via remote maintenance?',
      a: 'Yes. If your controller can be reached through a secure remote connection, we can handle diagnostics, program changes and many fault fixes remotely – no travel required and usually on the same day. For commissioning and hardware work, we come to you.',
    },
  ],
  cta: {
    title: 'Control system problem? Let’s talk.',
    text: 'Briefly describe your machine and the problem – we’ll get back to you as soon as possible with an honest assessment.',
    mailSubject: 'PLC inquiry',
  },
  service: {
    name: 'PLC programming and control engineering',
    serviceType: 'PLC programming',
    description: 'New development, extension, troubleshooting and retrospective documentation of programmable logic controllers for machines and plants.',
  },
};

export default seite;
