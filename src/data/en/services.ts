/** English services: focus on PLC (no. 01) and further services (no. 02 onward). */
import type { FocusService, Service } from '../services';
import { focusService as de } from '../services';

export const focusService: FocusService = {
  tag: 'Core service',
  title: 'PLC programming and control engineering',
  schemaName: 'PLC programming & control engineering',
  page: '/en/plc-programming',
  footerLabel: 'PLC programming',
  text: 'Programming, extending or debugging complex control systems: we develop PLC applications for machines and plants and get stalled controls running again – reliably, documented, and at a fixed price after analysis.',
  bullets: [
    'New development, extension and modernization of existing plants',
    'Troubleshooting remotely or on site – around the clock',
    'Visualization (HMI), retrospective documentation, ERP and cloud integration',
    'An external PLC programmer when your team is at capacity',
  ],
  related: [
    { label: 'Machine down?', href: '/en/plc-troubleshooting' },
    { label: 'Hire a PLC programmer', href: '/en/plc-programmer' },
  ],
  more: { label: 'More on PLC programming', href: '/en/plc-programming' },
  image: {
    ...de.image,
    alt: 'Open control cabinet with PLC modules, terminal strips and an operator panel in a production hall',
  },
};

export const services: Service[] = [
  {
    title: 'AI automation',
    icon: 'cpu',
    page: '/en/ai-automation',
    footerLabel: 'AI automation',
    text: 'Let recurring work run on its own: quotes, invoices, documents, customer service. AI where it demonstrably saves time – without replacing the tools you already use.',
    cta: { label: 'Learn more', href: '/en/ai-automation', ariaLabel: 'Learn more: AI automation' },
  },
  {
    title: 'Web development: website, shop, CRM & app',
    icon: 'browser',
    page: '/en/web-development',
    footerLabel: 'Web development',
    text: [
      'Complete development from a single source – websites and online shops, custom CRM tools and mobile apps that load fast and fit the way your business works. ',
      { text: 'Websites can be paid for on completion.', strong: true },
    ],
    cta: { label: 'Learn more', href: '/en/web-development', ariaLabel: 'Learn more: web development' },
  },
  {
    title: 'SEO, GEO & backlinks',
    icon: 'search',
    page: '/en/web-development#seo',
    footerLabel: 'SEO, GEO & backlinks',
    text: 'Get found – on Google and in AI answers: search engine optimization based on real search data, generative engine optimization for ChatGPT & co., and reputable link building.',
    cta: { label: 'Learn more', href: '/en/web-development#seo', ariaLabel: 'Learn more: SEO, GEO and backlinks' },
  },
  {
    title: 'Engineering & automotive software',
    icon: 'tool',
    page: '/en/automotive-software',
    footerLabel: 'Automotive software',
    text: 'Engineering for automation projects of every size – from small jobs to large plants. Plus software for the automotive sector: designed, built and thoroughly tested.',
    cta: { label: 'Learn more', href: '/en/automotive-software', ariaLabel: 'Learn more: engineering and automotive software' },
  },
  {
    title: 'Server maintenance for online shops & websites',
    icon: 'server',
    page: '/en/server-maintenance',
    footerLabel: 'Server maintenance',
    text: 'Updates, backups, security and monitoring for your server, your shop and your website – so nothing goes down and nobody forgets the update at night.',
    cta: { label: 'Learn more', href: '/en/server-maintenance', ariaLabel: 'Learn more: server maintenance' },
  },
  {
    title: 'Free website check',
    icon: 'shield',
    page: '/en/website-check',
    footerLabel: 'Website check (free)',
    text: [
      'A cookie banner without a “Reject” button, an incomplete legal notice, an outdated link to EU dispute resolution: we check your website for common mistakes that can cost up to €50,000 and send you a clear list of issues. ',
      { text: 'Free and without obligation.', strong: true },
    ],
    cta: { label: 'Learn more', href: '/en/website-check', ariaLabel: 'Learn more: free website check' },
  },
  {
    title: 'IT services & 24/7 technical support',
    icon: 'headphones',
    text: 'When something gets stuck, we’re there – around the clock. Website, shop, automation or control system: one call, one contact, at night and on weekends too.',
    cta: { label: 'Get in touch', href: '#kontakt', ariaLabel: 'Get in touch: IT support' },
  },
];

/** All services in order – for footer and Schema.org. */
export const allServices: Pick<Service, 'title' | 'page' | 'footerLabel' | 'schemaName'>[] = [focusService, ...services];

/** Footer only (services column, after allServices): pages without their own row on the home page. */
export const footerExtra: { page: string; footerLabel: string }[] = [
  { page: '/en/data-center', footerLabel: 'Data center digital twin' },
];

/** Schema.org offer catalog only: PLC subpages without their own row on the home page. */
export const catalogExtra: { title: string; page: string }[] = [
  { title: 'PLC troubleshooting', page: '/en/plc-troubleshooting' },
  { title: 'External PLC programmer', page: '/en/plc-programmer' },
  { title: 'Shopware development and migration', page: '/en/shopware' },
];
