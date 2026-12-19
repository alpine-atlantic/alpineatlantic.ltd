/** Subpage /en/automotive-software (English version of /automotive-software) */
import type { SubPage } from '../../types';

const seite: SubPage = {
  path: '/en/automotive-software',
  title: 'Engineering & Automotive Software | Alpine Atlantic',
  description: 'Engineering for automation projects of any size and software for the automotive sector: test benches, test automation, data analysis.',
  waText: 'Hello! I have an engineering/automotive project.',
  breadcrumb: [
    { name: 'Services', href: '/en#leistungen' },
  ],
  breadcrumbName: 'Engineering & Automotive Software',
  pathline: {
    links: [
      { label: 'Services', href: '/en#leistungen' },
    ],
    current: '05 · Automotive Software',
  },
  hero: {
    title: 'Engineering & Automotive Software: Technology You Can Rely On',
    lead: 'Automation projects rarely fail because of the idea – they fail in the execution. We handle engineering from concept to commissioning, for projects of any size, and develop software for the automotive sector.',
  },
  layoutLabel: 'Service description',
  facts: [
    { label: 'Price', value: 'Fixed price based on specification' },
    { label: 'Contact', value: 'Ambrosius Schmidt' },
    { label: 'Availability', value: 'Reply within 24 hours; around the clock for downtime and maintenance clients' },
  ],
  blocks: [
    {
      id: 'engineering-fuer-automatisierungsprojekt',
      title: 'Engineering for automation projects',
      content: [
        {
          type: 'p',
          text: 'Whether you want to automate a single station or an entire line: we support your project through every phase – and remain available afterwards.',
        },
        {
          type: 'checks',
          items: [
            [
              { text: 'Concept & specification:', strong: true },
              ' Your requirements become a feasible concept with predictable costs',
            ],
            [
              { text: 'Implementation:', strong: true },
              ' Controls, software and interfaces – cleanly developed and documented',
            ],
            [
              { text: 'Commissioning & testing:', strong: true },
              ' Thoroughly tested before going into production',
            ],
            [
              { text: 'Small projects welcome:', strong: true },
              ' Including compact tasks that large engineering firms don’t have time for',
            ],
          ],
        },
      ],
    },
    {
      id: 'software-fuer-den-automotive-bereich',
      title: 'Software for the automotive sector',
      content: [
        {
          type: 'checks',
          items: [
            [
              { text: 'Test and test bench software:', strong: true },
              ' Automating sequences, capturing results reliably',
            ],
            [
              { text: 'Test automation:', strong: true },
              ' Repeatable tests instead of manual testing marathons',
            ],
            [
              { text: 'Data analysis:', strong: true },
              ' Measurement and production data presented in a way that makes sense',
            ],
            [
              { text: 'Custom development tools:', strong: true },
              ' Software that makes your engineers faster',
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
            src: '/assets/automotive-entwicklung.webp',
            srcset: '/assets/automotive-entwicklung-800.webp 800w, /assets/automotive-entwicklung.webp 1200w',
            sizes: '(max-width: 760px) 100vw, 720px',
            alt: 'Tablet showing a 3D vehicle model in a development hall with a test bench and robotic arm',
            width: 1200,
            height: 800,
            loading: 'lazy',
            decoding: 'async',
          },
          caption: 'Development and testing – software for vehicles and manufacturing',
        },
      ],
    },
    {
      id: 'ein-partner-fuer-beide-welten',
      title: 'One partner for both worlds',
      content: [
        {
          type: 'p',
          text: 'Our background combines control engineering with modern software development. That’s why we can take on projects that fall between disciplines – where the machine builder points to IT and IT points back to the machine builder. You get a single-source solution, with one point of contact and an emergency hotline for downtime.',
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Do you also take on small engineering projects?',
      a: 'Absolutely. From compact small-scale automation projects to large plants – we price every project individually and tell you honestly whether the effort is worthwhile for you.',
    },
    {
      q: 'What do you mean by automotive software?',
      a: 'Software development for vehicles and manufacturing: control and test software, test automation, data analysis, and tools that make development and production processes in the automotive environment faster and more reliable.',
    },
    {
      q: 'How do you ensure quality?',
      a: 'Through a structured approach: a clear specification before implementation, clean documentation and thorough testing before handover. You get software that the next person can still understand and maintain.',
    },
  ],
  faqInToc: true,
  cta: {
    title: 'Got a project in mind? Let’s talk.',
    text: 'Large or small – describe your plans and you’ll get an honest technical assessment.',
    mailSubject: 'Engineering inquiry',
  },
};

export default seite;
