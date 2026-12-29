/**
 * Subpage /en/website-check – Legal Pages Check (search term kept in the copy: “free website check”).
 * Legal references checked in RIS on 02.11.2026: § 165 Abs. 3 iVm § 188 Abs. 4 Z 24 TKG 2021 (up to €50,000),
 * § 26 ECG (up to €3,000), § 27 ECG (no penalty if corrected within the deadline), § 27 MedienG (up to €20,000),
 * § 12 FAGG (withdrawal period + 12 months). Real-world examples deliberately anonymized (no names, no addresses).
 */
import type { SubPage } from '../../types';
import { pflichtAnfordern } from '../checks';

const seite: SubPage = {
  path: '/en/website-check',
  title: 'Legal Pages Check for Your Website | Alpine Atlantic',
  description: 'Free website check of your legal pages: legal notice, cookie banner, privacy policy and withdrawal notice checked for common errors – with a written issue list.',
  waText: 'Hi! I’d like the free Legal Pages Check for my website.',
  breadcrumb: [
    { name: 'Services', href: '/en#leistungen' },
  ],
  breadcrumbName: 'Legal Pages Check',
  check: 'pflicht',
  pathline: {
    links: [
      { label: 'Services', href: '/en#leistungen' },
    ],
    current: '08 · Legal Pages Check',
  },
  hero: {
    title: 'Legal Pages Check: Find Mistakes Before They Get Expensive',
    lead: [
      'A missing “Reject” button in the cookie banner, an incomplete legal notice (imprint), an outdated link: usually there’s no bad intent behind it, just carelessness – and if it comes to the worst, it can cost a lot of money. Our free website check shows what needs fixing: we take a look at your site and send you a clear, easy-to-follow list of issues. ',
      { text: 'Free and without obligation.', strong: true },
    ],
  },
  heroCta: { label: pflichtAnfordern.label, href: '/en#kontakt' },
  layoutLabel: 'Service description',
  facts: [
    { label: 'Price', value: 'Free and without obligation' },
    { label: 'Result', value: 'Written list of issues' },
    { label: 'Scope', value: 'Technical review, not legal advice' },
    { label: 'Contact', value: 'Ambrosius Schmidt' },
  ],
  blocks: [
    {
      id: 'haeufige-fehler',
      title: 'Common mistakes – and what they can cost',
      toc: 'Common mistakes',
      content: [
        {
          type: 'checks',
          items: [
            [
              { text: 'Cookie banner without a “Reject” button:', strong: true },
              ' Non-essential cookies and services may only load after active consent. Violations of § 165 para. 3 of the Telecommunications Act 2021 (TKG 2021) can cost up to €50,000 (§ 188 para. 4 TKG 2021).',
            ],
            [
              { text: 'Incomplete legal notice:', strong: true },
              ' up to €3,000 under § 26 of the E-Commerce Act (ECG), up to €20,000 under § 27 of the Media Act (MedienG).',
            ],
            [
              { text: 'Contradictory information on withdrawal:', strong: true },
              ' If your online shop lacks the correct notice of the right of withdrawal, the withdrawal period is extended by twelve months (§ 12 of the Distance and Off-Premises Contracts Act, FAGG).',
            ],
            [
              { text: 'Copied text:', strong: true },
              ' Product descriptions taken from elsewhere, complete with third-party brand names, are a risk under trademark and competition law.',
            ],
            [
              { text: 'Privacy policy based on German law:', strong: true },
              ' a reference to Germany’s BDSG instead of Austria’s DSG – or the policy is tucked away at the end of the legal notice instead of being linked separately.',
            ],
            [
              { text: 'Link to the EU dispute resolution platform:', strong: true },
              ' The ODR platform has no longer existed since July 20, 2025. Any reference to it in the legal notice or terms and conditions is out of date.',
            ],
            [
              { text: 'Customer photos with names and dates:', strong: true },
              ' Wedding or event photos showing first names, date and location are only allowed with the documented consent of the people pictured.',
            ],
          ],
        },
        {
          type: 'p',
          text: 'The good news: with an incomplete legal notice, you face no penalty if you correct the error within the deadline after the authority asks you to (§ 27 ECG). It’s cheaper not to have the error in the first place.',
        },
      ],
    },
    {
      id: 'beispiele',
      title: 'Two real-world examples',
      content: [
        {
          type: 'p',
          text: 'This is what typical results look like. Both businesses have been anonymized.',
        },
        {
          type: 'h3',
          text: 'Online shop of a retail business in Tyrol',
        },
        {
          type: 'checks',
          items: [
            'The withdrawal notice names a different company than the legal notice, and the body text names a third.',
            'The FAQ section contains copied text, complete with third-party brand names.',
            'The legal notice of the limited partnership (KG) is missing the company register number, the registry court, the trade authority and the chamber membership.',
            'The cookie banner only offers “Accept” and “Settings” – no “Reject”.',
            'The privacy policy refers to Germany’s BDSG; the shop system and the embedded Google map are not mentioned.',
            'The terms and conditions still link to the discontinued EU ODR platform.',
          ],
        },
        {
          type: 'h3',
          text: 'Website of an event service provider in Styria',
        },
        {
          type: 'checks',
          items: [
            'No cookie banner, even though Google Fonts, Font Awesome, YouTube videos and an Instagram feed are loaded.',
            'No separate link to the privacy policy – it only appears at the end of the legal notice.',
            'The legal notice is missing the trade authority and chamber membership, and still contains the outdated reference to the ODR platform.',
            'Wedding photos with first names, date and venue – only permitted with the documented consent of the couples.',
          ],
        },
      ],
    },
    {
      id: 'ablauf',
      title: 'How the free website check works',
      toc: 'Process',
      content: [
        {
          type: 'ablauf',
          items: [
            [
              { text: 'Send us your web address.', strong: true },
              ' Via the form, email or WhatsApp. We don’t need any login details or passwords.',
            ],
            [
              { text: 'Review.', strong: true },
              ' We look at your legal notice, privacy policy, cookie banner and forms – for shops, also the withdrawal notice and terms and conditions – and check which services load before consent is given.',
            ],
            [
              { text: 'List of issues.', strong: true },
              ' You get a clear list: what stands out, why it may be a problem and how it can be fixed technically.',
            ],
            [
              { text: 'Implementation – if you want it.', strong: true },
              ' The fixes can be made by you, your agency or us at a fixed price. The check puts you under no obligation.',
            ],
          ],
        },
      ],
    },
    {
      id: 'grenzen',
      title: 'What the check is – and what it isn’t',
      toc: 'What the check is',
      content: [
        {
          type: 'p',
          text: 'The Legal Pages Check is a technical review for common, well-known mistakes. It is not legal advice and is no substitute for a review by a lawyer. Where a legal assessment is needed, we’ll tell you so openly.',
        },
        {
          type: 'p',
          text: 'The examples and penalty ranges given refer to Austrian law (as of November 2026). Websites in Germany are in part subject to different rules, such as the TDDDG and DDG instead of the TKG and the E-Commerce Act.',
        },
      ],
    },
    {
      id: 'weiterfuehrend',
      title: 'Further reading',
      content: [
        { type: 'hinweis', hinweis: 'sicherheitscheck' },
        {
          type: 'related',
          links: [
            { label: 'Website, Shop, CRM & App', href: '/en/web-development' },
            { label: 'Server Maintenance for Online Shops', href: '/en/server-maintenance' },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Is the Legal Pages Check really free?',
      a: 'Yes. You get the list of issues at no cost and with no obligation. If you’d like us to fix them, you’ll receive a separate fixed-price quote.',
    },
    {
      q: 'Is the Legal Pages Check legal advice?',
      a: 'No. We check technically whether typical mandatory information and settings are in place and which services load before consent is given. For a binding legal assessment, please consult a lawyer.',
    },
    {
      q: 'What do you need from me?',
      a: 'Just your website address. We don’t need any login details or passwords for the check.',
    },
    {
      q: 'How often should I have my website checked?',
      a: 'Once a year and after every major change – such as a new shop system, newly embedded services like maps or videos, or a change in the law such as the discontinuation of the EU ODR platform in 2025.',
    },
  ],
  faqInToc: true,
  cta: {
    title: 'Get your website checked for free',
    text: 'Send us your website address – you’ll get a clear list of issues, free and without obligation.',
    mailSubject: 'Free Legal Pages Check',
  },
  service: {
    name: 'Free Legal Pages Check',
    serviceType: 'Website check',
    description: 'Free technical review of websites for common errors in the cookie banner, legal notice, privacy policy and withdrawal notice.',
  },
};

export default seite;
