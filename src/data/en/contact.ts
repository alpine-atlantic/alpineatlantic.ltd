/** English contact section and booking page. */
import type { Link, Rich } from '../types';
import type { Field } from '../contact';
import { site } from './site';
import { termin as deTermin } from '../termin';

export const contact = {
  requiredHint: '* Required',
  gridFields: [
    { name: 'name', label: 'Name *', type: 'text', required: true, autocomplete: 'name' },
    { name: 'firma', label: 'Company', type: 'text', autocomplete: 'organization' },
    { name: 'email', label: 'Email *', type: 'email', required: true, autocomplete: 'email', inputmode: 'email' },
    { name: 'telefon', label: 'Phone', type: 'tel', autocomplete: 'tel', inputmode: 'tel' },
  ] as Field[],
  fullFields: [
    {
      name: 'nachricht',
      label: 'Message *',
      required: true,
      rows: 5,
      placeholder: 'What is it about? Machine, software, business – a few sentences are enough.',
    },
    { name: 'zeit', label: 'Best time to reach you', type: 'text', placeholder: 'e.g. weekdays 7–9 a.m. (CET)' },
  ] as Field[],
  consent: [
    'We only use your details to answer your inquiry. See our ',
    { text: 'privacy policy', href: '/en/privacy' },
    ' for details.',
  ] as Rich,
  honeypot: { name: 'website', label: 'Website' },
  submit: 'Send inquiry',

  directLabel: 'Direct contact',
  calendly: {
    tag: 'Appointment',
    label: 'Book a consultation online',
    hint: '30 minutes, free – you pick the time, we call you.',
  },
  email: { tag: 'Email', subject: 'Free initial consultation' },
  phone: { tag: 'Phone' },
  whatsapp: { tag: 'WhatsApp', hint: 'Reply within 24 hours; around the clock for downtime and maintenance clients.' },
  person: { tag: 'Your contact', name: `${site.founder.name}, ${site.founder.roleDe}` },

  messages: {
    required: [
      ['name', 'Please enter your name.'],
      ['email', 'Please enter an email address so we can reply.'],
      ['nachricht', 'Please briefly describe what you need.'],
    ],
    invalidEmail: 'This email address doesn’t look complete.',
    sending: 'Sending …',
    success: 'Thank you, your inquiry has arrived. We’ll get back to you within 24 hours.',
    error: 'Unfortunately that didn’t work. Please try again or write to',
  },
};

export const termin = {
  title: 'Book a Free Consultation | Alpine Atlantic',
  description:
    'Pick a time for a free 30-minute initial consultation with Ambrosius Schmidt – by phone or video, without obligation.',
  waText: 'Hello! I’d like to arrange an initial consultation.',
  pathline: { home: 'Home', current: 'Consultation' },
  hero: {
    title: 'Free initial consultation: pick a time',
    lead: 'You choose the day and time, we call you or meet by video. 30 minutes, free and without obligation – afterwards you’ll know whether and how we can help.',
  },
  facts: [
    '30 minutes by phone or video, your choice',
    'Free and without obligation',
    'No preparation needed – a few sentences about your machine, software or business are enough',
    'You’ll speak with Ambrosius Schmidt, Managing Director',
    'In German or English',
  ],
  alternativesTitle: 'Rather not use the calendar?',
  alternativesText: 'Call, message us on WhatsApp or use the contact form – we’ll get back to you within 24 hours.',
  formLink: { label: 'Go to the contact form', href: '/en#kontakt' } as Link,
  consent: {
    title: 'Load the booking calendar',
    text: 'The calendar is provided by Calendly (Calendly LLC, USA) and is only loaded once you agree. Your IP address is then transmitted to Calendly and Calendly sets cookies. Until then, no data is transmitted.',
    privacy: { label: 'More in our privacy policy', href: '/en/privacy#calendly' } as Link,
    button: 'Load calendar and pick a time',
    fallback: { label: 'Or open it directly on Calendly', href: site.calendly, external: true } as Link,
  },
  embedUrl: deTermin.embedUrl,
};
