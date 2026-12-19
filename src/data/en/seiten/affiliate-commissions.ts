/** Subpage /en/affiliate-commissions – English version of /affiliate-provisionen (commission reconciliation as custom development). */
import type { SubPage } from '../../types';

const seite: SubPage = {
  path: '/en/affiliate-commissions',
  title: 'Affiliate Commission Checks: Match Returns & Cancellations | Alpine Atlantic',
  description:
    'Spot commissions on returned or cancelled orders automatically: reconciliation between your store and the affiliate network, set up for your store. With calculator.',
  waText: 'Hello! I’d like to have our affiliate commissions reconciled with returns and cancellations.',
  breadcrumb: [
    { name: 'Services', href: '/en#leistungen' },
    { name: 'Web & App Development', href: '/en/web-development' },
  ],
  breadcrumbName: 'Affiliate commission checks',
  pathline: {
    links: [
      { label: 'Services', href: '/en#leistungen' },
      { label: '05 · Web Development', href: '/en/web-development' },
    ],
    current: 'Affiliate commissions',
  },
  hero: {
    title: 'Affiliate Commission Checks: Spot Returns and Cancellations Automatically',
    lead: [
      'When an order is returned or cancelled, the partner is usually not entitled to a commission. Whether the network ever hears about it is often checked by hand – or not at all. We connect your store with the affiliate network so these cases are detected and handled according to your rules. ',
      { text: 'Set up for your store, at a fixed price.', strong: true },
    ],
  },
  heroCta: { label: 'Calculate the cost', href: '#rechner', icon: 'arrow-down' },
  werkzeug: 'provision',
  layoutLabel: 'Service description',
  facts: [
    { label: 'Price', value: 'Fixed price after review' },
    { label: 'Store systems', value: 'Shopware, WooCommerce and custom stores' },
    { label: 'Contact person', value: 'Ambrosius Schmidt' },
    { label: 'Availability', value: 'Reply within 24 hours; around the clock for downtime and maintenance clients' },
  ],
  blocks: [
    {
      id: 'problem',
      title: 'Where commissions are paid out unnecessarily',
      toc: 'The problem',
      content: [
        {
          type: 'p',
          text: 'Affiliate networks pay partners for referred orders. What happens afterwards in the store – return, cancellation, unpaid invoice – only reaches the network if the merchant reports it. Without a report, the commission is approved and paid out once the validation period ends.',
        },
        {
          type: 'checks',
          items: [
            'Returns and cancellations are booked in the store but not passed on to the network',
            'Checks are done with lists and spreadsheets – time-consuming and error-prone',
            'Validation periods expire while cases are still open',
            'Partnerships with a fixed fee also receive commission on top',
          ],
        },
      ],
    },
    {
      id: 'leistung',
      title: 'What we set up for you',
      toc: 'Service',
      content: [
        {
          type: 'checks',
          items: [
            [
              { text: 'Store and network matching:', strong: true },
              ' network orders are matched to store orders, including status, payment and returns',
            ],
            [
              { text: 'Your rules:', strong: true },
              ' you decide which cases count as a cancellation – such as full returns, partial returns or orders still unpaid after a waiting period',
            ],
            [
              { text: 'Preview first, automation later:', strong: true },
              ' you first see what would be cancelled. Automation only runs once you approve it',
            ],
            [
              { text: 'Open cases and deadlines:', strong: true },
              ' unclear orders stay open for review, with an overview of what is due soon',
            ],
            [
              { text: 'Traceable:', strong: true },
              ' every decision is logged with order, reason and amount',
            ],
            [
              { text: 'Results per partner:', strong: true },
              ' revenue, returns and commissions per partner, so you can see which partnerships pay off',
            ],
          ],
        },
      ],
    },
    {
      id: 'netzwerke',
      title: 'Store systems and networks',
      toc: 'Systems',
      content: [
        {
          type: 'p',
          text: [
            'We don’t sell a fixed plugin; we set up the reconciliation for your systems: for ',
            { text: 'Shopware', href: '/en/shopware' },
            ', WooCommerce or a custom store, and for networks such as ADCELL, AWIN or Tradedoubler. Whether a network accepts cancellations through an interface or we prepare a file for upload is clarified in the review – before you receive a quote.',
          ],
        },
        {
          type: 'p',
          text: 'If your inventory management system handles returns, we connect it directly. Then its records count, not the store’s.',
        },
      ],
    },
    {
      id: 'ablauf',
      title: 'How it works',
      toc: 'Process',
      content: [
        {
          type: 'ablauf',
          items: [
            [{ text: 'Initial call.', strong: true }, ' You tell us your store system, network and how you check today. Free and without obligation.'],
            [{ text: 'Review.', strong: true }, ' We check which data the store and network provide and what can be automated.'],
            [{ text: 'Fixed-price quote.', strong: true }, ' Scope, rules and price in writing.'],
            [{ text: 'Test run with preview.', strong: true }, ' The reconciliation runs but cancels nothing yet. You check the results.'],
            [{ text: 'Approval and support.', strong: true }, ' You switch on the automation. On request, we look after it on an ongoing basis.'],
          ],
        },
        {
          type: 'related',
          links: [
            { label: 'Shopware development', href: '/en/shopware' },
            { label: 'Web development', href: '/en/web-development' },
            { label: 'Server maintenance', href: '/en/server-maintenance' },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Are commissions cancelled automatically right away?',
      a: 'No. At first the reconciliation only runs as a preview, and you see which commissions would be cancelled. Automation only starts after your approval – and only for cases that match your rules.',
    },
    {
      q: 'Will this definitely save money?',
      a: 'That depends on how many affiliate orders are returned and how you check today. The calculator above shows an example based on your figures. It is not a guarantee.',
    },
    {
      q: 'Are we allowed to cancel commissions for returns?',
      a: 'That is governed by the terms of your partner program and the network. The reconciliation only applies the rules you have agreed there. We set it up to follow those terms.',
    },
    {
      q: 'What does the setup cost?',
      a: 'That depends on your store system, network and rules. After the free initial call and the review, you receive a fixed price in writing. Ongoing support is optional.',
    },
    {
      q: 'Is customer data sent to you or to third parties?',
      a: 'The reconciliation runs on your server or in your store. Order number, status and amounts are enough for matching; customer names and addresses are not needed.',
    },
  ],
  faqInToc: true,
  cta: {
    title: 'How do you check your commissions today?',
    text: 'Tell us your store system, affiliate network and roughly how many orders come through partners – you’ll get an honest assessment of whether reconciliation pays off.',
    mailSubject: 'Inquiry affiliate commissions',
  },
  service: {
    name: 'Affiliate commission reconciliation for online stores',
    serviceType: 'Software development for online stores',
    description:
      'Automatic reconciliation between store and affiliate network: detect commissions on returns, cancellations and unpaid orders and handle them by your own rules. For Shopware, WooCommerce and custom stores.',
  },
};

export default seite;
