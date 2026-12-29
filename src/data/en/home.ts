/** English versions of the smaller home page data files (branches, fit, steps, about, faq, sections, testimonials). */
import type { Image, Link } from '../types';
import type { Branch } from '../branches';
import type { FaqItem } from '../faq';
import type { SectionMeta } from '../sections';
import type { Testimonial } from '../testimonials';
import { about as deAbout } from '../about';
import { site } from './site';

export const branches: Branch[] = [
  {
    tag: 'Industry',
    title: 'Machine & plant builders',
    text: 'PLC capacity when you need it, commissioning, retrospective documentation and machine data all the way into your ERP.',
    href: '/en/industries/machine-building',
    more: 'More for machine & plant builders',
  },
  {
    tag: 'SMEs',
    title: 'Skilled trades & service firms',
    text: 'A website that gets found in your region, and less office work for quotes and invoices.',
    href: '/en/industries/trades-services',
    more: 'More for trades & service firms',
  },
  {
    tag: 'Real estate',
    title: 'Agents & property managers',
    text: 'Property website and CRM in one: listings, contacts and viewings in one place, ads published online automatically.',
    href: '/en/industries/real-estate',
    more: 'More for agents & property managers',
  },
];

export const fit = {
  yes: {
    title: 'We’re a good fit if …',
    items: [
      'you want one permanent contact instead of an agency with changing project managers',
      'reliability matters more to you than the lowest price',
      'you’re looking for technology that works day to day – on the shop floor and in the office',
      'you want to know what it costs and when it’s done before anything starts',
      'you’re willing to show us how you work, so the solution really fits',
    ],
  },
  no: {
    title: 'Probably not if …',
    items: [
      'you only want the cheapest off-the-shelf template without advice',
      'promises matter more to you than honesty – such as “#1 on Google in a week”',
      'safety-related parts of a machine are to be changed without involving the manufacturer or a qualified electrician',
      'you want a solution that only we can maintain later – we hand over code and documentation',
    ],
  },
};

export const stepLabel = 'Step';

export const steps: { title: string; text: string }[] = [
  { title: 'Free consultation', text: 'We listen: where is time being lost, what should work better? Free and without obligation.' },
  { title: 'Concept & fixed price', text: 'You get a clear proposal with scope, schedule and fixed price – no surprises.' },
  { title: 'Implementation', text: 'We start with one online session together and get every sign-up and verification done in one go. After that you see progress along the way and give feedback – until everything fits.' },
  { title: 'Operation & support', text: 'We don’t leave you alone after launch: maintenance and extensions, with an around-the-clock emergency hotline for maintenance clients.' },
];

export const about = {
  image: {
    ...deAbout.image,
    alt: `${site.founder.name}, ${site.founder.roleDe} of ${site.name}`,
  } as Image,
  caption: `${site.founder.name} — ${site.founder.roleDe}`,
  quote: 1,
  paragraphs: [
    'Alpine Atlantic LLC is an IT service provider and control engineer in one: solid engineering from machine and control system building, combined with modern software development and AI. We work specifically for small and medium-sized businesses – pragmatic, easy to understand and without IT jargon.',
    'That combination is rare. Someone who knows the shop floor builds different software from someone who only sees it from a desk: more robust, easier to use, no frills.',
    'Our aim: solutions that pay for themselves in everyday work. Not software for software’s sake, but tools that take real work off your team – at a fixed price, with a person you can call.',
  ],
  link: { label: 'LinkedIn profile', href: site.linkedin, external: true } as Link,
};

export const faq: FaqItem[] = [
  {
    q: 'What does working with Alpine Atlantic cost?',
    a: 'The initial consultation is free and without obligation. After that, billing depends on the task: a fixed price, time and materials at an hourly rate stated in advance (for example for PLC troubleshooting), or a monthly fixed price for operation and maintenance. In every case, what applies is set out in writing before we start.',
  },
  {
    q: 'Do you work with small businesses?',
    a: 'Yes, small and medium-sized businesses are exactly who we work for. We also take on compact projects that larger providers have no time for.',
  },
  {
    q: 'Which countries do you work in?',
    a: 'We serve clients across the German-speaking region – Austria, Germany and Switzerland. Collaboration runs remotely, in German or English, with one permanent contact.',
  },
  {
    q: 'How quickly will I get a reply?',
    a: 'We answer inquiries via the form, email or WhatsApp within 24 hours. If a machine or plant is down, and for maintenance clients, we are reachable around the clock in an emergency.',
  },
  {
    q: 'Alpine Atlantic is a US LLC – which law governs the contract?',
    a: 'Austrian law, with Innsbruck as the place of jurisdiction, as set out in our terms. You receive a written quote with fixed price, scope and schedule; the contract is concluded when you accept it, with no US formalities at all. Your contact at every stage is Ambrosius Schmidt.',
  },
  {
    q: 'How does invoicing work?',
    // TODO STEUER: endgültige Formulierung nach Rücksprache mit dem Steuerberater (Betriebsstätte/Ort der Geschäftsleitung in AT? Reverse-Charge AT/DE, Bezugsteuer CH)
    a: 'You receive an invoice from Alpine Atlantic LLC in euros, payable by bank transfer. How VAT is treated depends on where you are based and whether you act as a business; the exact details are shown on every invoice. Websites can be paid for on completion if you wish.',
  },
  {
    q: 'How do you comply with the GDPR – including for AI automation?',
    a: 'We have appointed a representative in the EU under Art. 27 GDPR and will sign a data processing agreement with you on request. For AI automation we agree together which data an AI service gets to see at all; wherever possible, personal data stays in your own systems, and we only use providers with a data processing agreement. Details are in our privacy policy.',
  },
];

export const faqHint = {
  title: 'Your question isn’t listed?',
  text: 'Ask us directly. We reply within 24 hours – and around the clock in an emergency if a machine is down or you are a maintenance client.',
};

export const sections = [
  { id: 'leistungen', titleId: 'leistungen-title', label: 'Services', title: 'What we do for your business' },
  {
    id: 'anliegen',
    titleId: 'anliegen-title',
    label: 'Guide',
    title: 'What’s on your plate right now?',
    lead: 'Pick your situation – you’ll see right away how we help, how billing works and where to read more.',
  },
  {
    id: 'stolpersteine',
    titleId: 'stolpersteine-title',
    label: 'Common pitfalls',
    title: 'Why no inquiries come in',
    lead: 'The most common causes are usually quick to fix. You can check some of them yourself right now with our free tools.',
  },
  { id: 'branchen', titleId: 'branchen-title', label: 'Industries', title: 'Where we feel at home', className: 'band' },
  { id: 'passt', titleId: 'passt-title', label: 'Are we a good fit?', title: 'Honest up front: who we work for' },
  { id: 'ablauf', titleId: 'ablauf-title', label: 'Process', title: 'How working with us goes', lead: 'We work remotely: meetings by video or phone, access to your systems via secure connections.', className: 'band band-ton' },
  {
    id: 'preise',
    titleId: 'preise-title',
    label: 'Pricing',
    title: 'How we bill',
    lead: 'Three models, depending on the task. In all three cases, what applies is set out in writing before we start.',
  },
  { id: 'fallstudie', titleId: 'fallstudie-title', label: 'Case study', title: 'Before and after: one project in detail', className: 'band' },
  { id: 'projekte', titleId: 'projekte-title', label: 'Projects', title: 'Projects that show how we work' },
  { id: 'ueber-uns', titleId: 'ueber-title', label: 'About us', title: 'Two worlds, one contact' },
  { id: 'faq', titleId: 'faq-title', label: 'FAQ', title: 'What clients ask us before the first call', className: 'band' },
  {
    id: 'kontakt',
    titleId: 'kontakt-title',
    label: 'Contact',
    title: 'Free initial consultation',
    lead: 'Briefly describe what you need – we’ll get back to you within 24 hours with an honest assessment. If a machine or plant is down, or you are a maintenance client, you can reach us around the clock by phone or WhatsApp in an emergency.',
    className: 'contact',
  },
] as const satisfies readonly SectionMeta[];

export const testimonials: Testimonial[] = [];
