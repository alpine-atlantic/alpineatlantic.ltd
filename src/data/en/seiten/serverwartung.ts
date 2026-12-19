/** Subpage /en/server-maintenance (English version of /serverwartung) */
import type { SubPage } from '../../types';

const seite: SubPage = {
  path: '/en/server-maintenance',
  title: 'Server Maintenance for Websites & Shops | Alpine Atlantic',
  description: 'Server maintenance for online stores and websites: updates, backups with restore tests, security, monitoring and emergency support. Fixed monthly price.',
  waText: 'Hello! I’m interested in server maintenance.',
  breadcrumb: [
    { name: 'Services', href: '/en#leistungen' },
  ],
  breadcrumbName: 'Server Maintenance',
  pathline: {
    links: [
      { label: 'Services', href: '/en#leistungen' },
    ],
    current: '06 · Server Maintenance',
  },
  hero: {
    title: 'Server Maintenance for Online Stores and Websites',
    lead: 'A store that goes down overnight, an expired certificate, an update nobody installed: we keep your server, your online store and your website up to date, backed up and monitored – for a fixed monthly price.',
  },
  layoutLabel: 'Service description',
  facts: [
    { label: 'Price', value: 'Fixed monthly price after an initial audit' },
    { label: 'Contact', value: 'Ambrosius Schmidt' },
    { label: 'Availability', value: 'Reply within 24 hours; around the clock for downtime and maintenance clients' },
  ],
  blocks: [
    {
      id: 'wann-sich-wartung-lohnt',
      title: 'When maintenance pays off',
      content: [
        {
          type: 'checks',
          items: [
            'Your online store runs on your own or a rented server, and nobody feels responsible for updates',
            'Plugins and extensions have been showing “Update available” for months – out of fear that something will break afterwards',
            'You’re not sure whether there’s a current backup or whether it could actually be restored',
            'Your store is getting slower, especially during peak periods like Black Friday or Christmas',
            'The agency that set up the server can no longer be reached',
          ],
        },
      ],
    },
    {
      content: [
        {
          type: 'figure',
          image: {
            src: '/assets/serverwartung-rechenzentrum.webp',
            srcset: '/assets/serverwartung-rechenzentrum-800.webp 800w, /assets/serverwartung-rechenzentrum.webp 1200w',
            sizes: '(max-width: 760px) 100vw, 720px',
            alt: 'Technician with a tablet at an open server rack in a data center, with one server pulled out for maintenance',
            width: 1200,
            height: 800,
            loading: 'lazy',
            decoding: 'async',
          },
          caption: 'Server maintenance – keeping an eye on updates, hardware health and backups',
        },
      ],
    },
    {
      id: 'was-die-wartung-umfasst',
      title: 'What maintenance includes',
      content: [
        {
          type: 'checks',
          items: [
            [
              { text: 'Updates:', strong: true },
              ' operating system, web server, PHP and database, plus store software, themes and plugins – installed after testing, in a test environment first if you wish',
            ],
            [
              { text: 'Backups:', strong: true },
              ' regular backups stored at a second location, with restore tests – a backup that has never been restored is just a hope',
            ],
            [
              { text: 'Security:', strong: true },
              ' firewall, protection against login attacks, SSL certificates, cleaning up accounts and passwords, disabling unneeded services',
            ],
            [
              { text: 'Monitoring:', strong: true },
              ' uptime, load time, disk space and certificate expiry – with alerts before something fails',
            ],
            [
              { text: 'Performance:', strong: true },
              ' caching, database maintenance and image optimization, so your store stays fast even with lots of visitors',
            ],
            [
              { text: 'Emergency support:', strong: true },
              ' if your store goes down or has been attacked, we’re reachable around the clock for maintenance clients in an emergency',
            ],
            [
              { text: 'Monthly report:', strong: true },
              ' what was installed, what we noticed and what we recommend – in plain language, without jargon',
            ],
          ],
        },
        { type: 'hinweis', hinweis: 'sicherheitscheck' },
      ],
    },
    {
      content: [
        {
          type: 'figure',
          image: {
            src: '/assets/serverwartung-support.webp',
            srcset: '/assets/serverwartung-support-800.webp 800w, /assets/serverwartung-support.webp 1200w',
            sizes: '(max-width: 760px) 100vw, 720px',
            alt: 'Technician wearing a headset at a workstation with several monitors showing monitoring graphs and program code',
            width: 1200,
            height: 800,
            loading: 'lazy',
            decoding: 'async',
          },
          caption: 'Monitoring and support – we spot problems before your customers notice them',
        },
      ],
    },
    {
      id: 'welche-systeme',
      title: 'Which systems we support',
      toc: 'Which systems',
      content: [
        {
          type: 'p',
          text: [
            'Linux servers at common hosting providers – virtual servers and dedicated machines – running nginx or Apache, PHP, MySQL or MariaDB, and Node.js. On top of that, typically WooCommerce, ',
            { text: 'Shopware', href: '/en/shopware' },
            ' or WordPress, as well as custom-built applications.',
          ],
        },
        {
          type: 'p',
          text: 'If your store runs on a hosted platform like Shopify, there’s no server for you to maintain. In that case, we can look after the store itself if you wish: apps, integrations and troubleshooting.',
        },
      ],
    },
    {
      id: 'so-laeuft-es-ab',
      title: 'How it works',
      content: [
        {
          type: 'ablauf',
          items: [
            [
              { text: 'Initial consultation.', strong: true },
              ' You tell us what’s running and what worries you. Free and without obligation.',
            ],
            [
              { text: 'Audit.', strong: true },
              ' We review your server, software versions, backups and security and tell you honestly where the fires are.',
            ],
            [
              { text: 'Fixed-price quote.', strong: true },
              ' Scope of services, response time and monthly price – in writing.',
            ],
            [
              { text: 'Cleanup.', strong: true },
              ' We start by closing outstanding updates, missing backups and security gaps, so operations begin on a secure footing.',
            ],
            [
              { text: 'Ongoing maintenance.', strong: true },
              ' Updates, monitoring and a report every month – and one contact person whenever something comes up.',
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
            src: '/assets/serverwartung-dashboard.webp',
            srcset: '/assets/serverwartung-dashboard-800.webp 800w, /assets/serverwartung-dashboard.webp 1200w',
            sizes: '(max-width: 760px) 100vw, 720px',
            alt: 'Laptop on a desk showing a monitoring dashboard for an online store server: uptime, load time and resource usage',
            width: 1200,
            height: 800,
            loading: 'lazy',
            decoding: 'async',
          },
          caption: 'Monthly report – uptime, load time and resource usage at a glance',
        },
      ],
    },
    {
      id: 'was-es-kostet',
      title: 'What it costs',
      content: [
        {
          type: 'p',
          text: 'You get a fixed monthly price. It depends on the number of servers and applications, the software in use and the response time you need. Larger jobs outside of maintenance, such as a server migration or a new store module, are discussed in advance and quoted separately – no surprises on your invoice.',
        },
      ],
    },
  ],
  faq: [
    {
      q: 'My store runs on Shopify – do I need server maintenance?',
      a: 'No. With hosted store platforms like Shopify, the provider takes care of the server. If you wish, we can look after the store itself, i.e. apps, integrations and troubleshooting. Server maintenance makes sense if your store or website runs on your own or a rented server, for example with WooCommerce, Shopware or WordPress.',
    },
    {
      q: 'How much does server maintenance cost?',
      a: 'After an audit, you receive a fixed monthly price based on the number of servers, the software in use and the response time you need. The audit itself is part of the free initial consultation.',
    },
    {
      q: 'Do we have to switch hosting providers?',
      a: 'Usually not. We work with the server you already have, whether it’s with netcup, Hetzner, IONOS or another provider. Only if your current plan is too small or outdated do we suggest a migration – with a plan and without downtime for your customers.',
    },
    {
      q: 'What happens if the store goes down at night?',
      a: 'Monitoring reports the outage, and we take care of it – around the clock for maintenance clients in an emergency. The applicable response time is set out in writing in the maintenance contract.',
    },
  ],
  faqInToc: true,
  cta: {
    title: 'Who’s looking after your server?',
    text: 'Tell us your store platform and hosting provider – after a short audit, we’ll tell you where action is needed and what maintenance costs.',
    mailSubject: 'Server maintenance inquiry',
  },
  service: {
    name: 'Server maintenance for online stores and websites',
    serviceType: 'Server maintenance',
    description: 'Updates, backups, security, monitoring and emergency support for servers, online stores and websites.',
  },
};

export default seite;
