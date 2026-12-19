/** Subpage /en/plc-troubleshooting (English version of /sps-fehlersuche) */
import type { SubPage } from '../../types';

const seite: SubPage = {
  path: '/en/plc-troubleshooting',
  title: 'PLC Troubleshooting: Machine Down? | Alpine Atlantic',
  description: 'Controller showing faults, machine down? Systematic PLC troubleshooting remotely or on site, available around the clock. Common causes and our approach.',
  waText: 'Hello! Our machine is down – I need help with PLC troubleshooting.',
  waLabel: 'Report a fault',
  breadcrumb: [
    { name: 'PLC Programming', href: '/en/plc-programming' },
  ],
  breadcrumbName: 'PLC Troubleshooting',
  pathline: {
    links: [
      { label: 'Services', href: '/en#leistungen' },
      { label: 'PLC Programming', href: '/en/plc-programming' },
    ],
    current: 'Troubleshooting',
  },
  hero: {
    title: 'PLC Troubleshooting: When Your Machine Is Down',
    lead: 'Every hour of downtime costs money. We track down faults in control systems systematically – usually the same day via remote access, otherwise on site. Available around the clock, weekends included.',
  },
  layoutLabel: 'Service description',
  facts: [
    { label: 'Price', value: 'Time and materials, hourly rate quoted up front' },
    { label: 'Contact', value: 'Ambrosius Schmidt' },
    { label: 'Availability', value: 'Reply within 24 hours; around the clock for downtime and maintenance clients' },
  ],
  blocks: [
    {
      id: 'bevor-sie-anrufen-fuenf-dinge-die-uns-sc',
      title: 'Before you call: five things that help us work faster',
      content: [
        {
          type: 'p',
          text: 'You don’t need to fix anything – but a little information often saves hours of troubleshooting. If you have the following to hand, we can get started right away.',
        },
        {
          type: 'ablauf',
          items: [
            [
              { text: 'Capture the error message.', strong: true },
              ' Take a photo of the operator panel or the controller LEDs before anyone acknowledges the fault. The exact wording is worth its weight in gold.',
            ],
            [
              { text: 'What changed recently?', strong: true },
              ' A program change, a new sensor, a power failure, maintenance work, a new product on the line – faults rarely come out of nowhere.',
            ],
            [
              { text: 'When does it occur?', strong: true },
              ' Always at the same point in the sequence, only in one operating mode, only after power-up, or sporadically?',
            ],
            [
              { text: 'Controller type and access.', strong: true },
              ' Take a photo of the CPU rating plate. Is there a remote maintenance connection or a programming device on site?',
            ],
            [
              { text: 'Program and documentation.', strong: true },
              ' Is the project available (as a file, on a programming device, with the manufacturer)? Are there wiring diagrams? Even “no” is a useful answer.',
            ],
          ],
        },
        {
          type: 'p',
          text: 'Work on the electrical installation itself – fuses, terminals, power supplies – belongs in the hands of your qualified electrician. We take care of what happens in the program and in communication, working closely with your maintenance team.',
        },
      ],
    },
    {
      id: 'typische-ursachen-die-wir-immer-wieder-s',
      title: 'Typical causes we see again and again',
      content: [
        {
          type: 'checks',
          items: [
            [
              { text: 'Sensor or actuator:', strong: true },
              ' A dirty proximity switch, a broken cable, a valve that no longer switches – the controller waits forever for a signal that never arrives',
            ],
            [
              { text: 'Communication:', strong: true },
              ' A PROFINET, PROFIBUS or EtherCAT node drops out, bus faults after a device replacement, a wrong address or device name',
            ],
            [
              { text: 'Logic errors after a change:', strong: true },
              ' A “small tweak” has bypassed an interlock or blocked a step sequence',
            ],
            [
              { text: 'Timeouts:', strong: true },
              ' The mechanics slow down, monitoring times no longer fit – the machine reports faults even though nothing is broken',
            ],
            [
              { text: 'Data loss:', strong: true },
              ' A flat backup battery, lost recipe data or actual values after a power failure',
            ],
            [
              { text: 'Hidden states:', strong: true },
              ' A flag that isn’t reset after an emergency stop and leaves the machine hanging on restart',
            ],
          ],
        },
      ],
    },
    {
      id: 'wie-wir-vorgehen',
      title: 'How we work',
      content: [
        {
          type: 'ablauf',
          items: [
            [
              { text: 'First contact and assessment.', strong: true },
              ' You describe the problem, we ask targeted questions and tell you whether remote access will do or an on-site visit is needed.',
            ],
            [
              { text: 'Online diagnostics.', strong: true },
              ' We go online to the controller with the programming device, read out the diagnostic buffer and module states, and watch the sequence live.',
            ],
            [
              { text: 'Narrow it down instead of guessing.', strong: true },
              ' From symptom to cause: which condition is missing, which block is stuck, which signal never arrives? For sporadic faults, we record data using diagnostic blocks.',
            ],
            [
              { text: 'Fix and safeguard.', strong: true },
              ' A program correction, a parameter adjustment or clear instructions for your qualified electrician. Afterwards we test that the fault is really gone – not just the message.',
            ],
            [
              { text: 'Short report.', strong: true },
              ' What caused it, what was changed, what you should keep an eye on. That way your colleagues can follow the case too.',
            ],
          ],
        },
      ],
    },
    {
      id: 'fernwartung-schneller-guenstiger-ohne-an',
      title: 'Remote maintenance: faster, cheaper, no travel',
      content: [
        {
          type: 'p',
          text: 'Much of the troubleshooting doesn’t need a technician in the control cabinet – it needs someone looking at the controller online. With a secure remote maintenance connection – a VPN router or remote maintenance device in the cabinet – we can be on your machine within minutes. You stay in control: access is only enabled when you want it. If you don’t have such a connection, we can set one up after the call-out on request, so the next fault doesn’t cost you half a day again.',
        },
      ],
    },
    {
      id: 'nach-der-reparatur-damit-es-nicht-wieder',
      title: 'After the repair: making sure it doesn’t happen again',
      content: [
        {
          type: 'p',
          text: [
            'The acute fault is often just a symptom: uncommented code, missing wiring diagrams, changes nobody documented. If you like, we can then bring some order to it – with ',
            { text: 'retrospective documentation of your control system', href: '/en/plc-programming' },
            ', clear fault messages on the panel and a program backup that still works after a CPU replacement.',
          ],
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
            { label: 'Hire an external PLC programmer', href: '/en/plc-programmer' },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'How much does a troubleshooting call-out cost?',
      a: 'Troubleshooting is billed on a time-and-materials basis; we tell you the hourly rate before we start. With remote access there’s no travel cost or travel time, so it’s almost always the cheaper option. After the initial analysis, we’ll tell you roughly how long we expect it to take.',
    },
    {
      q: 'Do you need the controller’s original program?',
      a: 'It helps, but it isn’t essential. With many controllers, the running program can be read out of the CPU. If symbols and comments are missing, the analysis takes longer – in that case retrospective documentation afterwards is worthwhile, so you don’t have to start from scratch next time.',
    },
    {
      q: 'What if the machine has no remote access?',
      a: 'Then we come to you. For the future, we can set up a secure remote maintenance connection on request, so later faults can be fixed faster and without travel.',
    },
    {
      q: 'Can you also find faults that only occur sporadically?',
      a: 'Yes – that’s the classic ultimate challenge. We add diagnostic blocks that record states and signal histories at the moment the fault occurs. That way, even a fault that only shows up every few days can be pinned down – without anyone having to stand next to the machine.',
    },
  ],
  cta: {
    title: 'Machine down? Get in touch now.',
    text: 'Send us a photo of the error message and two sentences about the situation – we’ll reply as soon as possible, at night and on weekends too.',
    mailSubject: 'PLC troubleshooting',
  },
};

export default seite;
