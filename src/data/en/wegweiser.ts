/** English version of src/data/wegweiser.ts (guide, billing models, free-tool callouts). */
import type { Anliegen, Hinweis, Preismodell } from '../wegweiser';

export const wegweiser = {
  legende: 'Your situation',
  empfehlung: 'Our recommendation',
  abrechnungLabel: 'Billing',
  termin: 'Book a consultation',
  anrufen: 'Call now',
  anliegen: [
    {
      frage: 'A machine is down and the controller shows an error',
      titel: 'Remote troubleshooting – around the clock',
      text: 'Through a secure remote access connection we usually look at your controller online the same day; otherwise we come on site. If the machine is down, we are reachable around the clock, weekends included.',
      abrechnung: 'Time and materials, hourly rate stated before we start',
      links: [{ label: 'PLC troubleshooting', href: '/en/plc-troubleshooting' }],
      telefon: true,
    },
    {
      frage: 'A machine needs a new or extended program',
      titel: 'PLC programming with a complete handover',
      text: 'New development, extending an existing plant or retrospective documentation – following your programming standard. At the end you receive complete project files without locked blocks.',
      abrechnung: 'Fixed price after analysis',
      links: [
        { label: 'PLC programming', href: '/en/plc-programming' },
        { label: 'Machine & plant building', href: '/en/industries/machine-building' },
      ],
    },
    {
      frage: 'We need a PLC programmer',
      titel: 'Controls work on a temporary basis',
      text: 'If your own programmer is fully booked or the position is vacant, we step in – at short notice, remotely or on site.',
      abrechnung: 'Fixed price for defined packages, otherwise time and materials',
      links: [{ label: 'External PLC programmer', href: '/en/plc-programmer' }],
    },
    {
      frage: 'Our website brings in no inquiries',
      titel: 'Get found – on Google and in AI answers',
      text: 'Using real search data, we check what your customers search for and why your site is missing. Then we improve technology and content where it counts – or build a new website you only pay for on completion.',
      abrechnung: 'Fixed price after the initial consultation',
      links: [
        { label: 'SEO, GEO & backlinks', href: '/en/web-development#seo' },
        { label: 'Website, shop, CRM & app', href: '/en/web-development' },
      ],
    },
    {
      frage: 'The online shop is struggling or Shopware 5 is reaching its end',
      titel: 'Shopware 6: new, migrated, connected',
      text: 'We migrate Shopware 5 shops, connect your shop to your ERP and payment providers and take care of updates and operation afterwards – with one contact.',
      abrechnung: 'Fixed price after a short review',
      links: [
        { label: 'Shopware', href: '/en/shopware' },
        { label: 'Server maintenance', href: '/en/server-maintenance' },
      ],
    },
    {
      frage: 'Too much manual work with quotes, invoices and emails',
      titel: 'Automate routine work',
      text: 'We look at where your business loses time and automate those steps with the tools you already use – with AI where it helps. Together we decide which data an AI service gets to see at all.',
      abrechnung: 'Fixed price after the initial consultation',
      links: [{ label: 'AI automation', href: '/en/ai-automation' }],
    },
    {
      frage: 'Nobody looks after our server and website',
      titel: 'Maintenance before something breaks',
      text: 'Updates, backups with restore tests, monitoring of availability and certificates, and a monthly report – easy to understand, no jargon.',
      abrechnung: 'Monthly fixed price after a review',
      links: [{ label: 'Server maintenance', href: '/en/server-maintenance' }],
    },
    {
      frage: 'We don’t know how secure our website is',
      titel: 'Check it yourself first – free, in seconds',
      text: 'Our security check shows the state of your certificate, encryption, security headers and DNS, and whether your server already connects quantum-safely. For cookie banners, legal notice and privacy policy there is our website check.',
      abrechnung: 'Both checks free, fixes at a fixed price',
      links: [
        { label: 'Security check', href: '/en/security-check' },
        { label: 'Website check', href: '/en/website-check' },
      ],
    },
  ] satisfies Anliegen[],
};

export const preismodelle = {
  modelle: [
    {
      name: 'Fixed price',
      kurz: 'The result at the agreed price',
      zeilen: [
        { label: 'Suits you if', wert: 'the goal and scope can be described up front' },
        { label: 'Agreed up front', wert: 'price, scope and schedule, in writing – no extras without your yes' },
        { label: 'For example', wert: 'website, online shop, PLC program, AI automation, retrospective documentation' },
      ],
      hinweis: 'Websites can be paid for on completion if you wish.',
    },
    {
      name: 'Time and materials',
      kurz: 'Hourly rate, stated in advance',
      zeilen: [
        { label: 'Suits you if', wert: 'it is still unclear where the fault lies or how much work it is' },
        { label: 'Agreed up front', wert: 'the hourly rate, in writing; after the first analysis we tell you how long it will probably take' },
        { label: 'For example', wert: 'PLC troubleshooting, ongoing support for your team' },
      ],
      hinweis: 'Remote access saves travel time and costs.',
    },
    {
      name: 'Monthly fixed price',
      kurz: 'Operation and maintenance',
      zeilen: [
        { label: 'Suits you if', wert: 'your server, shop or website should be maintained and monitored on an ongoing basis' },
        { label: 'Agreed up front', wert: 'scope of services, response time and monthly price, in writing' },
        { label: 'For example', wert: 'server maintenance with updates, backups, monitoring and emergency help' },
      ],
      hinweis: 'Including a monthly report on what was updated and what we noticed.',
    },
  ] satisfies Preismodell[],
  fuss: 'We work out which model fits in the free initial consultation.',
  termin: 'Book a consultation',
};

export const hinweise = {
  sicherheitscheck: {
    tag: 'Free · no sign-up',
    titel: 'How secure is your website?',
    text: 'Certificate, encryption, security headers and DNS: our security check shows the result within seconds.',
    link: { label: 'Check a website', href: '/en/security-check' },
  },
  websiteCheck: {
    tag: 'Free · no obligation',
    titel: 'Find legal pitfalls',
    text: 'Cookie banner, legal notice, privacy policy and withdrawal notice: we check your website for common errors and send you a written list of issues.',
    link: { label: 'Request the website check', href: '/en/website-check' },
  },
} satisfies Record<string, Hinweis>;
