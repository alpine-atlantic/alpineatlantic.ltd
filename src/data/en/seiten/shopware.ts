/** Subpage /en/shopware – Shopware services (store development, migration, plugins, integrations, support); English version of /shopware */
import type { SubPage } from '../../types';

const seite: SubPage = {
  path: '/en/shopware',
  title: 'Shopware 6 Development & Migration | Alpine Atlantic',
  description: 'Shopware 6 for SMEs: new stores, migration from Shopware 5, plugins and themes, ERP and payment integration, updates, hosting and SEO – fixed price.',
  waText: 'Hello! I’m interested in Shopware.',
  breadcrumb: [
    { name: 'Services', href: '/en#leistungen' },
    { name: 'Web & App Development', href: '/en/web-development' },
  ],
  breadcrumbName: 'Shopware',
  pathline: {
    links: [
      { label: 'Services', href: '/en#leistungen' },
      { label: '03 · Web Development', href: '/en/web-development' },
    ],
    current: 'Shopware',
  },
  hero: {
    title: 'Shopware: New Stores, Migration, Plugins and Support',
    lead: [
      'Whether you’re starting fresh with Shopware 6, need to migrate a Shopware 5 store, or want your existing store to finally talk to your inventory management system: we handle development, integration and ongoing support – ',
      { text: 'with one contact person and at a fixed price.', strong: true },
    ],
  },
  layoutLabel: 'Service description',
  facts: [
    { label: 'Price', value: 'Fixed price after initial consultation' },
    { label: 'Shopware version', value: 'Shopware 6, migration from Shopware 5' },
    { label: 'Contact', value: 'Ambrosius Schmidt' },
    { label: 'Availability', value: 'Reply within 24 hours; around the clock for downtime and maintenance clients' },
  ],
  blocks: [
    {
      id: 'leistungen',
      title: 'What we do for your Shopware store',
      toc: 'Services at a glance',
      content: [
        {
          type: 'checks',
          items: [
            [
              { text: 'New store with Shopware 6:', strong: true },
              ' setup, design that matches your brand, product data, shipping, taxes and legal texts – all the way to your first sale',
            ],
            [
              { text: 'Migration from Shopware 5:', strong: true },
              ' clean transfer of products, customers, orders and redirects, so you lose neither data nor Google rankings',
            ],
            [
              { text: 'Switching from other platforms:', strong: true },
              ' from WooCommerce, Magento, JTL-Shop, Gambio or xt:Commerce to Shopware 6',
            ],
            [
              { text: 'Plugins and apps:', strong: true },
              ' custom extensions when nothing suitable exists – plus adapting or replacing existing plugins',
            ],
            [
              { text: 'Themes and storefront:', strong: true },
              ' your own design built on the Shopware standard, fast and easy to use on mobile',
            ],
            [
              { text: 'Integrations:', strong: true },
              ' inventory management and ERP, payment providers, shipping carriers, marketplaces and accounting',
            ],
            [
              { text: 'Updates, hosting and maintenance:', strong: true },
              ' tested Shopware and plugin updates, server management, backups and monitoring',
            ],
            [
              { text: 'Shopware SEO:', strong: true },
              ' clean URLs, redirects, load time, structured data and content that gets found',
            ],
          ],
        },
      ],
    },
    {
      id: 'shopware-5',
      title: 'Migrating from Shopware 5 to Shopware 6',
      toc: 'Migration from Shopware 5',
      content: [
        {
          type: 'p',
          text: 'Shopware 5 no longer receives regular updates from the vendor. A store that keeps running on it accumulates unpatched security vulnerabilities month after month – and new payment or shipping modules are only released for Shopware 6. So migrating is usually not a question of if, but when.',
        },
        {
          type: 'p',
          text: 'Technically, Shopware 6 is a new system. Themes and plugins from Shopware 5 can’t simply be carried over; they have to be replaced or redeveloped. Your data, on the other hand, we migrate using the Shopware Migration Assistant and our own scripts, then check it piece by piece.',
        },
        {
          type: 'h3',
          text: 'How we approach the migration',
        },
        {
          type: 'checks',
          items: [
            'Audit: which plugins, customizations and integrations the old store uses – and which of them are actually still needed',
            'A decision for every plugin: built-in Shopware 6 feature, ready-made extension or custom development',
            'Data transfer into a test environment: products, variants, categories, customers, orders and media',
            'Redirects from every old URL to the new one, so search rankings and links are preserved',
            'Your sign-off in the test store, then the switchover at a quiet time – without lengthy downtime',
          ],
        },
      ],
    },
    {
      id: 'plugins',
      title: 'Plugins, apps and custom features',
      toc: 'Plugins and apps',
      content: [
        {
          type: 'p',
          text: 'The Shopware Store has a ready-made extension for many things. We first check whether an existing solution fits and is actively maintained – that’s almost always cheaper. Where it isn’t, we build the feature ourselves: as a plugin for self-hosted stores, or as an app if your store runs in the Shopware cloud.',
        },
        {
          type: 'checks',
          items: [
            'Custom product configurators, pricing logic and checkout flows',
            'B2B features such as customer-specific pricing, quick order and approvals',
            'Additional fields and reports in the Shopware Administration',
            'Fixing existing plugins that stop working after an update',
          ],
        },
      ],
    },
    {
      id: 'schnittstellen',
      title: 'Integrations: connecting your store, inventory management and accounting',
      toc: 'Integrations',
      content: [
        {
          type: 'p',
          text: 'A store where stock levels and orders are transferred by hand costs you time every day and produces errors. We connect Shopware to the systems you already use – via Shopware’s APIs, ready-made connectors or a custom integration.',
        },
        {
          type: 'checks',
          items: [
            [{ text: 'Inventory management and ERP:', strong: true }, ' sync products, stock levels, prices and orders, for example with JTL-Wawi, Xentral, weclapp or SAP Business One'],
            [{ text: 'Payment:', strong: true }, ' providers such as PayPal, Mollie, Stripe or Klarna, cleanly integrated'],
            [{ text: 'Shipping:', strong: true }, ' labels and shipment tracking with DHL, Austrian Post, DPD or GLS'],
            [{ text: 'Marketplaces:', strong: true }, ' sync products and orders with Amazon, eBay or Kaufland'],
            [{ text: 'Accounting:', strong: true }, ' invoices and payments prepared for your tax advisor and DATEV'],
          ],
        },
      ],
    },
    {
      id: 'betreuung',
      title: 'Updates, hosting and ongoing support',
      toc: 'Updates and hosting',
      content: [
        {
          type: 'p',
          text: [
            'Shopware releases new versions regularly, and not every plugin works with every update. We install updates in a test environment first, check the checkout process and integrations, and only then apply them to the live store. If you wish, we also look after the server your store runs on – learn more under ',
            { text: 'server maintenance', href: '/en/server-maintenance' },
            '.',
          ],
        },
        {
          type: 'p',
          text: 'Since June 28, 2025, many online stores selling to consumers must be accessible – in Germany under the Barrierefreiheitsstärkungsgesetz (Accessibility Strengthening Act), in Austria under the Barrierefreiheitsgesetz (Accessibility Act). Microenterprises are partly exempt. We check your store for the most common barriers, such as missing image descriptions, poor contrast or forms that can’t be operated with a keyboard, and fix them.',
        },
      ],
    },
    {
      id: 'seo',
      title: 'Shopware SEO: getting found',
      toc: 'Shopware SEO',
      content: [
        {
          type: 'p',
          text: 'Shopware provides a good foundation for search engines – but it often goes unused. We set up readable URLs for categories and products, avoid duplicate content from filters and variants, speed up load times and add structured data so that price and availability appear directly in search results. We write category texts and guides based on real search queries.',
        },
        {
          type: 'related',
          links: [
            { label: 'SEO, GEO & Backlinks', href: '/en/web-development#seo' },
            { label: 'Free website check', href: '/en/website-check' },
          ],
        },
      ],
    },
    {
      id: 'ablauf',
      title: 'How a Shopware project works',
      toc: 'Process',
      content: [
        {
          type: 'ablauf',
          items: [
            [{ text: 'Initial consultation.', strong: true }, ' You tell us what the store should do or what’s not working today. Free and without obligation.'],
            [{ text: 'Audit.', strong: true }, ' For existing stores, we review the version, plugins, integrations and server.'],
            [{ text: 'Fixed-price quote.', strong: true }, ' Scope, timeline and price in writing – no surprises later.'],
            [{ text: 'Development in a test environment.', strong: true }, ' You see the progress as it happens and give feedback.'],
            [{ text: 'Go-live and support.', strong: true }, ' Switchover at a quiet time, followed by updates and help whenever something comes up.'],
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Do I have to switch from Shopware 5 to Shopware 6?',
      a: 'If you want your store to keep running securely, yes. Shopware 5 no longer receives regular updates from the vendor, and new payment or shipping extensions are only released for Shopware 6. The longer the old store runs, the greater the security risk and the effort of migrating later.',
    },
    {
      q: 'Can I take my plugins and theme from Shopware 5 with me?',
      a: 'No, technically Shopware 6 is a new system. Many plugins have a Shopware 6 version, or the feature is already built in. We replace the rest with suitable extensions or redevelop it. Products, customers and orders, on the other hand, move over with you.',
    },
    {
      q: 'Will I lose my Google rankings during the migration?',
      a: 'Not if the migration is planned properly. We permanently redirect every old URL to the matching new one, carry over titles and descriptions, and check in Google Search Console after go-live that everything is being picked up correctly.',
    },
    {
      q: 'How much does a Shopware project cost?',
      a: 'That mainly depends on the number of products, integrations and custom features. After the free initial consultation and a short audit, you receive a written fixed price with a timeline.',
    },
    {
      q: 'Do you also support existing Shopware stores that you didn’t build?',
      a: 'Yes. We review the store first, apply outstanding updates and close security gaps, and then take over maintenance, further development and emergency help – even if the original agency is no longer reachable.',
    },
  ],
  faqInToc: true,
  cta: {
    title: 'What should your Shopware store be able to do?',
    text: 'Tell us your Shopware version, plugins and the systems you want to connect – you’ll get an honest assessment and a fixed price.',
    mailSubject: 'Shopware inquiry',
  },
  service: {
    name: 'Shopware development, migration and support',
    serviceType: 'Shopware development',
    description: 'Shopware 6 stores, migration from Shopware 5 and other platforms, plugins and themes, integrations with ERP and payment providers, updates, hosting and Shopware SEO.',
  },
};

export default seite;
