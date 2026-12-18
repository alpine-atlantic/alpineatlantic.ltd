/**
 * English version of /website-pruefen: reputation lookup ("Is this site safe?") plus a guide for false warnings
 * (18 December 2026). Sources: see src/data/seiten/website-pruefen.ts.
 */
import type { SubPage } from '../../types';

const seite: SubPage = {
  path: '/en/website-safety-check',
  title: 'Website Safety Check: Is This Site Safe? | Alpine Atlantic',
  description: 'Check for free whether Google or Quad9 warn about a website and how old the domain is – plus a guide for site owners facing a false warning.',
  waText: 'Hello! My website is being flagged as dangerous and I would like help getting it reviewed.',
  breadcrumb: [{ name: 'Services', href: '/en#leistungen' }],
  breadcrumbName: 'Website safety check',
  pathline: { links: [{ label: 'Services', href: '/en#leistungen' }], current: 'Website safety check' },
  hero: {
    title: 'Website safety check: is anyone warning about this site?',
    lead: [
      'Before you order from an unfamiliar shop or sign up somewhere: in seconds, the check looks up whether Google or Quad9 list the domain as dangerous and how long it has existed. ',
      { text: 'Free, no sign-up – the site itself is not visited.', strong: true },
    ],
  },
  heroCta: { label: 'Check a website', href: '#pruefen', icon: 'arrow-down' },
  werkzeug: 'ruf',
  layoutLabel: 'About the website safety check',
  facts: [
    { label: 'Price', value: 'Free' },
    { label: 'Duration', value: 'One to two seconds' },
    { label: 'Sources', value: 'Google Web Risk, Quad9, RDAP' },
    { label: 'Updated', value: '18 December 2026' },
    { label: 'Author', value: 'Ambrosius Schmidt' },
  ],
  blocks: [
    {
      id: 'was-geprueft',
      title: 'What the check looks up',
      toc: 'What is checked',
      content: [
        {
          type: 'checks',
          items: [
            [{ text: 'Google Web Risk:', strong: true }, ' is the home page on one of Google’s lists for malware, deception (phishing) or unwanted software?'],
            [{ text: 'Quad9:', strong: true }, ' does the non-profit Swiss DNS service block the domain? It aggregates threat data from many public and private sources.'],
            [{ text: 'Domain age:', strong: true }, ' when was the domain registered? Looked up via RDAP, the registries’ official lookup service. There is no such lookup for .at, .de and .ch.'],
            [{ text: 'Other checking sites:', strong: true }, ' direct links to the existing reports on VirusTotal, in the Google Transparency Report and on urlscan.io.'],
          ],
        },
        { type: 'p', text: 'We do not visit the website itself, and we do not submit it anywhere for analysis. How well a site is secured technically – certificate, encryption, security headers – is shown by our full security check, which includes this reputation lookup as well.' },
        { type: 'hinweis', hinweis: 'sicherheitscheck' },
      ],
    },
    {
      id: 'ergebnis',
      title: 'What the result means',
      toc: 'Reading the result',
      content: [
        { type: 'p', text: 'No warning does not mean a site is safe. New scam sites are often not on any list during their first days. Conversely, not every warning is justified: security vendors regularly flag harmless sites, especially young domains.' },
        { type: 'p', text: 'Before ordering from an unfamiliar shop, take a second look:' },
        {
          type: 'checks',
          items: [
            'A legal notice with company name, address and registration number that matches a real business.',
            'Payment methods with buyer protection, such as credit card or pay-on-invoice – not just advance bank transfer.',
            'Prices that are not far below the usual market price.',
            'Reviews on independent sites, not just on the site itself.',
          ],
        },
      ],
    },
    {
      id: 'falsche-warnung',
      title: 'Your own website is flagged as dangerous? Here is what to do',
      toc: 'False warning',
      content: [
        { type: 'p', text: 'A warning about your own website costs visitors and revenue, and it rarely disappears on its own. The order matters:' },
        {
          type: 'ablauf',
          items: [
            [{ text: 'Find out who is warning. ', strong: true }, 'The VirusTotal report shows which vendors flag the domain and how. VirusTotal itself produces no verdicts and therefore cannot change anything.'],
            [{ text: 'Rule out an actual compromise. ', strong: true }, 'Check the “Security issues” report in Google Search Console, look for unfamiliar files and unknown redirects on the server, install all updates. Only once the site is demonstrably clean is an appeal worthwhile.'],
            [{ text: 'Contact each vendor separately. ', strong: true }, 'Clearance by one vendor does not apply to the others. The contacts are listed in ', { text: 'VirusTotal’s official list', href: 'https://docs.virustotal.com/docs/false-positive-contacts', external: true }, '. Include the link to the VirusTotal report.'],
            [{ text: 'Request a review from Google. ', strong: true }, 'In Search Console, request a review in the “Security issues” report and briefly describe the cause and how it was fixed. According to Google this takes a few days to a few weeks; do not resubmit before then.'],
            [{ text: 'Check again after a few days. ', strong: true }, 'Vendors respond at different speeds; some never reply and simply change the rating. The check on this page and the VirusTotal report show whether the warning is gone.'],
          ],
        },
        { type: 'h3', text: 'How to appeal with some vendors' },
        {
          type: 'checks',
          items: [
            [{ text: 'ESET:', strong: true }, ' email samples@eset.com with the subject “Domain whitelist” plus the domain, and the URL and your reasoning in the body (', { text: 'ESET help page', href: 'https://support.eset.com/en/kb141', external: true }, ').'],
            [{ text: 'Kaspersky:', strong: true }, ' open the site in the Kaspersky Threat Intelligence Portal (OpenTIP, free account required) and choose “Submit to reanalyze” (', { text: 'Kaspersky help page', href: 'https://support.kaspersky.com/us/common/error/other/1870', external: true }, ').'],
            [{ text: 'Fortinet:', strong: true }, ' request a re-rating via the ', { text: 'FortiGuard form', href: 'https://www.fortiguard.com/faq/wfratingsubmit', external: true }, '.'],
            [{ text: 'Quad9:', strong: true }, ' report a false block to ', { text: 'Quad9 support', href: 'https://quad9.net/support/contact/', external: true }, '; Quad9 clarifies the case with the data provider.'],
            [{ text: 'All others:', strong: true }, ' around a hundred vendors with a form or email address in VirusTotal’s list.'],
          ],
        },
        { type: 'h3', text: 'What your appeal should contain' },
        { type: 'p', text: 'Short and verifiable: who runs the site (company name, legal form, registration number), what it is for, how payments are handled, and that the site has been checked and is clean. No deadlines, no threats – on the other side there is usually an analyst with many open cases.' },
        { type: 'p', text: 'From our own experience: in early December 2026, four vendors flagged a new, entirely legitimate domain from one of our projects. After factual appeals with company details, three of them had withdrawn their warning within about twelve hours.' },
      ],
    },
    {
      id: 'vorbeugen',
      title: 'Prevention: what makes a new website trustworthy',
      toc: 'Prevention',
      content: [
        { type: 'p', text: 'Security vendors evaluate signals, not intentions. A new domain with little history therefore stands out faster when other typical traits of scam sites are added. These points help from day one:' },
        {
          type: 'checks',
          items: [
            'A complete legal notice, with the company name in the footer as well.',
            'Payment through well-known payment providers rather than payment links from money transfer services.',
            'A reachable email address and phone number, not just a messenger as the only contact.',
            'Register the domain in Google Search Console early: Google then reports security issues to you directly.',
            'A security.txt, so security researchers know where to report findings.',
          ],
        },
      ],
    },
    {
      id: 'hilfe',
      title: 'We help with false warnings',
      toc: 'Help',
      content: [
        { type: 'p', text: 'We find out which vendor warns and why, check your website for an actual compromise, write the appeals and follow up until the warnings are gone.' },
        {
          type: 'related',
          links: [
            { label: 'Free security check (TLS, headers, quantum safety)', href: '/en/security-check' },
            { label: 'Free website check (legal notice, cookies, privacy)', href: '/en/website-check' },
            { label: 'Server maintenance: updates, backups, monitoring', href: '/en/server-maintenance' },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: 'Is a website safe if the check finds no warning?', a: 'Not necessarily. No list is complete, and new scam sites are often not on any list during their first days. Also look at the legal notice, payment methods and independent reviews.' },
    { q: 'Why does my antivirus warn even though the check finds nothing?', a: 'Every vendor keeps its own lists. Whether your antivirus warns is best shown by the VirusTotal report, which combines the results of around 90 vendors.' },
    { q: 'Can VirusTotal remove a false warning?', a: 'No. VirusTotal only shows the results of the individual vendors and produces no verdicts of its own. You appeal to each flagging vendor separately; the contacts are in VirusTotal’s list.' },
    { q: 'Does the check submit anything to VirusTotal?', a: 'No. We do not query VirusTotal, and the links only lead to existing reports. If you submit an address to VirusTotal yourself, be aware that the reports are shared with the VirusTotal community.' },
    { q: 'Why is the domain age missing for .at or .de domains?', a: 'We look up the registration date via RDAP, the registries’ official lookup service. IANA’s directory lists no such service for .at, .de and .ch, so the field stays empty there.' },
    { q: 'Do you store the domains you check?', a: 'No. The domain is not logged, the result stays in a cache for at most ten minutes and is never published.' },
  ],
  cta: {
    title: 'False warning about your website?',
    text: 'Tell us which vendor is warning. We will explain how we would proceed and what it costs – before you decide.',
    mailSubject: 'Warning about my website',
  },
};

export default seite;
