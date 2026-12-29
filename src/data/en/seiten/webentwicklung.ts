/** Subpage /en/web-development (English version of /webentwicklung) */
import type { SubPage } from '../../types';

const seite: SubPage = {
  path: '/en/web-development',
  title: 'Websites, Online Stores, CRM & Apps | Alpine Atlantic',
  description: 'Websites, online stores, custom CRM tools and apps for small and medium-sized businesses – fast, clean, fixed price. Websites can be paid for on completion.',
  waText: 'Hello! I’m interested in web or app development.',
  breadcrumb: [
    { name: 'Services', href: '/en#leistungen' },
  ],
  breadcrumbName: 'Web & App Development',
  pathline: {
    links: [
      { label: 'Services', href: '/en#leistungen' },
    ],
    current: '05 · Web Development',
  },
  hero: {
    title: 'Websites, Online Stores, CRM & Apps – All from One Team',
    lead: [
      'Your business doesn’t need five different providers blaming each other. We build your digital tools as one connected system: from your website and online store to a CRM that truly reflects how you work. ',
      { text: 'Websites can be paid for on completion.', strong: true },
    ],
  },
  og: { image: '/assets/og-web-development.jpg', alt: 'Web development: website, shop, CRM and app from a single source – Alpine Atlantic' },
  layoutLabel: 'Service description',
  facts: [
    { label: 'Price', value: 'Fixed price after initial consultation' },
    { label: 'Payment', value: 'For websites: on completion' },
    { label: 'Contact', value: 'Ambrosius Schmidt' },
    { label: 'Availability', value: 'Reply within 24 hours; around the clock for downtime and maintenance clients' },
  ],
  blocks: [
    {
      id: 'was-wir-entwickeln',
      title: 'What we build',
      content: [
        {
          type: 'checks',
          items: [
            [
              { text: 'Company websites:', strong: true },
              ' Modern, fast and optimized for search engines – like the page you’re reading right now',
            ],
            [
              { text: 'Online stores:', strong: true },
              ' Sell without detours – with payment integration, shipping logic and analytics. For ',
              { text: 'Shopware', href: '/en/shopware' },
              ', anything from a brand-new store to a migration from Shopware 5',
            ],
            [
              { text: 'Custom CRM systems:', strong: true },
              ' Customers, quotes and orders in one place, tailored to your workflow instead of the other way around',
            ],
            [
              { text: 'Mobile apps:', strong: true },
              ' For your field team or your customers – also available as a web app, no app store required',
            ],
            [
              { text: 'Integrations:', strong: true },
              ' Your existing systems finally talk to each other',
            ],
          ],
        },
      ],
    },
    {
      id: 'crm',
      title: 'Custom CRM tools',
      content: [
        {
          type: 'p',
          text: 'Off-the-shelf CRMs are built for everyone – which is why they rarely fit exactly. We develop CRM tools that mirror your exact workflows: the fields you actually need, in your language, with no monthly per-user license fee. The data lives on your server and belongs to you.',
        },
        {
          type: 'checks',
          items: [
            [
              { text: 'Contacts and customers:', strong: true },
              ' with types, history and links to orders, properties or projects',
            ],
            [
              { text: 'Appointments:', strong: true },
              ' a calendar linked to contacts and cases',
            ],
            [
              { text: 'Listings and properties:', strong: true },
              ' with photos, documents and status – automatically published on your website if you wish',
            ],
            [
              { text: 'Multilingual:', strong: true },
              ' interface and content in several languages, if your team or your customers need it',
            ],
            [
              { text: 'Integration:', strong: true },
              ' website inquiries go straight into the CRM, and data can be exported or connected to accounting and email',
            ],
          ],
        },
        {
          type: 'p',
          text: [
            'A real-world example: for the real estate agency ',
            { text: 'Prince Properties', href: 'https://www.prince.properties', external: true },
            ' in Pattaya, we built the website in German, English and Thai and run the server: properties for sale and rent with photos, guides for buyers from abroad, and inquiries that go straight to the agency.',
          ],
        },
      ],
    },
    {
      id: 'warum-aus-einer-hand',
      title: 'Why one team for everything?',
      content: [
        {
          type: 'p',
          text: 'When your website, online store and customer management come from different providers, gaps appear: data is maintained twice, inquiries get lost and nobody feels responsible. We build your tools to work together – an inquiry on your website automatically becomes a CRM entry, and an order triggers the right process. That saves time and prevents errors.',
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
            alt: 'The alpineatlantic.ltd homepage on a laptop',
            width: 1200,
            height: 800,
            loading: 'lazy',
          },
          caption: 'A real-world example: fast-loading, optimized for search engines and easy to use on any device.',
        },
      ],
    },
    {
      id: 'festpreis-statt-ueberraschung',
      title: 'Fixed price, no surprises',
      content: [
        {
          type: 'p',
          text: 'After the free initial consultation, you receive a concept with a clear scope, timeline and fixed price. You see progress updates throughout development – and after launch, we don’t leave you on your own: maintenance and extensions if you want them, with an around-the-clock emergency hotline for maintenance clients.',
        },
        {
          type: 'p',
          text: [
            { text: 'Payment on completion available:', strong: true },
            ' For website projects, you don’t have to pay up front. You see the finished website, approve it and only then pay the agreed fixed price.',
          ],
        },
      ],
    },
    {
      id: 'stolpersteine',
      title: 'Why no inquiries come in',
      content: [
        { type: 'p', text: 'The most common causes are usually quick to fix. You can check some of them yourself right now with our free tools.' },
        { type: 'stolpersteine' },
      ],
    },
    {
      id: 'seo',
      title: 'SEO, GEO and Backlinks: Getting Found',
      content: [
        {
          type: 'p',
          text: 'Even the most beautiful website is useless if nobody finds it. That’s why visibility is part of our web development from day one – on Google and, increasingly, in the answers of AI assistants such as ChatGPT, Perplexity or Google AI Overviews.',
        },
        {
          type: 'checks',
          items: [
            [
              { text: 'Search engine optimization (SEO):', strong: true },
              ' keyword research based on real search data, clean technical foundations (load time, structured data, sitemap) and content that answers your customers’ questions',
            ],
            [
              { text: 'GEO (generative engine optimization):', strong: true },
              ' preparing content so that AI systems cite your business as a source – clear answers, verifiable facts, structured data',
            ],
            [
              { text: 'Backlinks:', strong: true },
              ' reputable link building through industry directories, partners, expert articles and PR – no purchased link spam that harms your domain',
            ],
            [
              { text: 'Measurement:', strong: true },
              ' Search Console, rankings and inquiries tracked and reported monthly in plain language',
            ],
          ],
        },
        {
          type: 'figure',
          image: {
            src: '/assets/seo-search-console-auswertung.webp',
            srcset: '/assets/seo-search-console-auswertung-800.webp 800w, /assets/seo-search-console-auswertung.webp 1200w',
            sizes: '(max-width: 760px) 100vw, 720px',
            alt: 'Laptop showing a Google Search Console performance report: clicks, impressions, click-through rate and average position of a website',
            width: 1200,
            height: 670,
            loading: 'lazy',
          },
          caption: 'Making SEO measurable: Google Search Console shows how often your website appears in search and gets clicked.',
        },
        { type: 'hinweis', hinweis: 'sicherheitscheck' },
      ],
    },
  ],
  faq: [
    {
      q: 'How long does a new website for a small business take?',
      a: 'A professional company website is typically online within one to two weeks – including copy, legal pages and basic search engine setup. Online stores and custom systems take longer depending on scope; you receive the timeline up front along with the fixed price.',
    },
    {
      q: 'How are you different from a website builder like Wix or Jimdo?',
      a: 'Website builders are quick, but generic and often slow. We build custom: fast page loads, clean design, tailored to your workflows – and with a contact person who stays reachable after launch.',
    },
    {
      q: 'Can my website, online store and CRM be connected?',
      a: 'Yes – that’s exactly our strength. Website inquiries go straight into the CRM, store orders into your inventory management, and recurring workflows are automated. One connected system instead of isolated solutions.',
    },
    {
      q: 'Do I have to pay for the website up front?',
      a: 'No. For website projects, payment on completion is available: you see the finished result, approve it and only then pay the agreed fixed price.',
    },
  ],
  faqInToc: true,
  cta: {
    title: 'Which tool is your business missing?',
    text: 'Tell us what you need – you’ll get an honest assessment and a fixed price.',
    mailSubject: 'Web/app inquiry',
  },
};

export default seite;
