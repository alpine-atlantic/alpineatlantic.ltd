/**
 * Guide /en/google-core-update – Google updates in 2026/2027 and how to protect your website (English version of
 * /google-core-update). Keywords (DataForSEO, 09.12.2026): “google core update” 1,300 US / 880 GB,
 * “google algorithm update” 880 US, “google core update 2026” 170 US, “google spam update” 320 US.
 * Quotes checked on 09.12.2026 (Google Search Central), timeline on 01.01.2027 (status.search.google.com/incidents.json).
 * January 2027 core update: announced 16.12.2026, not started as of 01.01.2027 – update key points, timeline and FAQ
 * once it starts and ends (German page too).
 */
import type { SubPage } from '../../types';
import { checks } from '../checks';

const DASHBOARD = 'https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/summary';
const CORE_DOCS = 'https://developers.google.com/search/docs/appearance/core-updates';
const HELPFUL = 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content';
const SPAM = 'https://developers.google.com/search/docs/essentials/spam-policies';

const seite: SubPage = {
  path: '/en/google-core-update',
  title: 'Google Core Update 2027: Protect Your Site | Alpine Atlantic',
  description:
    'Core update announced for January 2027: every Google update since 2026, how to tell whether your website was hit, and seven ways to protect it.',
  waText: 'Hello! My website lost traffic after a Google update. Could you take a look?',
  breadcrumb: [{ name: 'Web development', href: '/en/web-development' }],
  breadcrumbName: 'Google updates 2027',
  pathline: {
    links: [
      { label: 'Services', href: '/en#leistungen' },
      { label: 'SEO', href: '/en/web-development#seo' },
    ],
    current: 'Guide · Google updates',
  },
  hero: {
    title: 'Google Core Update 2027: What’s coming and how to protect your website',
    lead: [
      'On page one yesterday, page three today – and nobody touched the website. Most of the time, a Google update is behind it. Here you’ll find the update announced for January 2027, every update of 2026, how to tell whether you were affected, and what actually protects you. ',
      { text: 'No tricks – based on Google’s own guidance.', strong: true },
    ],
  },
  layoutLabel: 'Guide to Google updates',
  facts: [
    { label: 'Updated', value: 'January 1, 2027' },
    { label: 'Sources', value: [{ text: 'Google Search Status Dashboard', href: DASHBOARD, external: true }, ', Google Search Central'] },
    { label: 'Reading time', value: 'approx. 8 minutes' },
    { label: 'Author', value: 'Ambrosius Schmidt' },
  ],
  blocks: [
    {
      id: 'kurz',
      title: 'Key points at a glance',
      content: [
        {
          type: 'checks',
          items: [
            'Google changes its search constantly. Several times a year it releases a major “core update”, plus spam updates and many small changes that are never announced.',
            'There were four core updates in 2026 (March, May, November, December). Google has announced the next one for January 2027; as of January 1 it had not started yet.',
            'Core updates don’t penalize individual websites. Google reassesses which pages answer a query best – if you lose, you’ve usually been overtaken by others.',
            'What protects you isn’t tricks, but content based on real experience, sound technology and customers who can reach you without Google.',
            'After a drop: wait for the update to finish, collect a full week of data, then investigate carefully. Hasty fixes do more harm than good.',
          ],
        },
        {
          type: 'figure',
          image: {
            src: '/assets/google-core-update-schutz.webp',
            srcset: '/assets/google-core-update-schutz-800.webp 800w, /assets/google-core-update-schutz.webp 1400w',
            sizes: '(max-width: 760px) 100vw, 720px',
            alt: 'Bronze line on a dark blue background that drops sharply and rises again; a shield in front of the low point symbolizes protection',
            width: 1400,
            height: 781,
            loading: 'lazy',
            decoding: 'async',
          },
          caption: 'A drop after an update isn’t a permanent verdict – what matters is what happens next.',
        },
      ],
    },
    {
      id: 'was-ist',
      title: 'What is a Google core update?',
      content: [
        {
          type: 'p',
          text: [
            'According to Google, a core update is a “significant, broad change” to the systems that decide the order of search results. It doesn’t target specific websites; the goal is more helpful and reliable results overall. Google releases these updates ',
            { text: 'several times a year', strong: true },
            ' and announces them on the ',
            { text: 'Search Status Dashboard', href: DASHBOARD, external: true },
            '. An update usually takes about two weeks to roll out – rankings often fluctuate strongly during that time.',
          ],
        },
        {
          type: 'p',
          text: 'An important point: if your pages drop after a core update, it doesn’t mean something is “broken” or that you broke any rules. Google is re-weighing which content answers a question best. Often other pages have simply improved – or Google now understands the search intent differently.',
        },
        { type: 'h3', text: 'Core update, spam update, Discover update – the differences' },
        {
          type: 'checks',
          items: [
            [{ text: 'Core update:', strong: true }, ' a broad reassessment of all content, across all languages and countries. Not a penalty, but a new ranking order.'],
            [
              { text: 'Spam update:', strong: true },
              ' improves automated spam detection. Sites that violate Google’s ',
              { text: 'spam policies', href: SPAM, external: true },
              ' – for example with bought links or mass-produced pages – can lose a lot of visibility.',
            ],
            [{ text: 'Discover update:', strong: true }, ' affects only Google Discover, the article feed on mobile, not regular search.'],
            [{ text: 'Unannounced updates:', strong: true }, ' smaller changes happen almost daily. Google doesn’t name them because they are usually barely noticeable.'],
          ],
        },
      ],
    },
    {
      id: 'chronik',
      title: 'Every Google update since 2026 at a glance',
      toc: 'Updates in 2026 and 2027',
      content: [
        {
          type: 'p',
          text: 'These are the updates Google has published on the Search Status Dashboard since the start of 2026. Dates refer to the start and end of the rollout (US time).',
        },
        {
          type: 'ablauf',
          items: [
            [{ text: 'February 2026 Discover update:', strong: true }, ' February 5 to 27 – Google Discover only.'],
            [{ text: 'March 2026 spam update:', strong: true }, ' March 24 to 25, rolled out in less than a day.'],
            [{ text: 'March 2026 core update:', strong: true }, ' March 27 to April 8 (about 12 days).'],
            [{ text: 'May 2026 core update:', strong: true }, ' May 21 to June 2 (just under 12 days).'],
            [{ text: 'June 2026 spam update:', strong: true }, ' June 24 to 26.'],
            [{ text: 'August 2026 spam update:', strong: true }, ' August 18 to 21.'],
            [{ text: 'September 2026 spam update:', strong: true }, ' September 24 to October 8 (just under 14 days).'],
            [{ text: 'November 2026 core update:', strong: true }, ' November 10 to 24 (just under 14 days).'],
            [
              { text: 'December 2026 core update:', strong: true },
              ' December 2 to 18 (about 16 days), announced on November 24 – the first time in advance. Google names a better understanding of longer, more complex questions and improved personalized results as its focus.',
            ],
            [{ text: 'December 2026 spam update:', strong: true }, ' December 8 to 9, rolled out in just over a day.'],
            [
              { text: 'January 2027 core update:', strong: true },
              ' announced on December 16, scheduled by Google for January 2027. The focus is on how Google evaluates content, including its freshness, especially for longer, more complex questions. As of January 1 it had not started yet.',
            ],
          ],
        },
        {
          type: 'p',
          text: 'For comparison: in 2025 there were core updates in March, June and December. Three to four major updates a year is normal – anyone planning long term should plan for them.',
        },
      ],
    },
    {
      id: 'betroffen',
      title: 'Was my site hit by an update? How to check',
      toc: 'Was my site hit?',
      content: [
        {
          type: 'p',
          text: [
            'Not every traffic drop is a Google update. Work through it in this order – it follows Google’s own ',
            { text: 'guidance on core updates', href: CORE_DOCS, external: true },
            ', plus the technical causes we find most often in practice:',
          ],
        },
        {
          type: 'ablauf',
          items: [
            [{ text: 'Match the timing:', strong: true }, ' was an update rolling out when traffic dropped, and has it finished? The Search Status Dashboard tells you.'],
            [{ text: 'Wait a week:', strong: true }, ' Google recommends waiting at least a full week after a core update completes before analyzing your data. Rankings fluctuate heavily during the rollout.'],
            [{ text: 'Compare correctly:', strong: true }, ' in Google Search Console, compare the week after the update with the week before it began – split by web, image, video and news search, and by the pages that lost the most.'],
            [
              { text: 'Rule out other causes:', strong: true },
              ' an accidental “noindex”, a blocking robots.txt, missing redirects after a relaunch, server outages, a suddenly slow website, a broken tracking script or simply seasonality. These look like an update but can be fixed in hours.',
            ],
            [{ text: 'Assess the size of the drop:', strong: true }, ' lost a few positions? Then Google explicitly advises against drastic changes. A large, sustained drop justifies a thorough review of the whole website.'],
          ],
        },
      ],
    },
    {
      id: 'schutz',
      title: 'Seven ways to protect your website from Google updates',
      toc: 'Seven safeguards',
      content: [
        {
          type: 'p',
          text: 'There is no guarantee against ranking losses – Google doesn’t give one either. But in our experience, websites that meet the following points come through updates much better, and often gain.',
        },
        {
          type: 'checks',
          items: [
            [
              { text: 'Content from real experience:', strong: true },
              ' Google looks for content that shows experience, expertise, authoritativeness and trustworthiness (“E-E-A-T”). According to Google that isn’t a single ranking factor, but it is exactly what its systems reward. A contractor showing their own job-site photos and real price examples beats any interchangeable guide.',
            ],
            [
              { text: 'Show who is behind it:', strong: true },
              ' a complete legal notice, an about page with real names and faces, author details on expert articles. Google’s ',
              { text: 'guide to helpful content', href: HELPFUL, external: true },
              ' asks explicitly: who created it, how, and why?',
            ],
            [
              { text: 'Fewer but better pages:', strong: true },
              ' mass-produced pages written mainly for search engines violate the spam policies (“scaled content abuse”) – whether written by people or AI. Using AI as a tool is allowed; what matters is whether the text helps readers.',
            ],
            [
              { text: 'Clean links:', strong: true },
              ' buying links to influence rankings violates Google’s policies. Mark paid mentions with rel="sponsored". What lasts are recommendations from partners, industry directories, expert articles and press coverage.',
            ],
            [
              { text: 'Keep the technology in order:', strong: true },
              ' fast loading (Core Web Vitals), a good mobile experience, HTTPS, an up-to-date sitemap and no error pages. Good scores don’t guarantee a top ranking, but poor ones cost visitors – and positions in close calls.',
            ],
            [
              { text: 'Don’t rely on Google alone:', strong: true },
              ' Google Business Profile, newsletter, LinkedIn, referrals from regular customers, presence in AI assistants like ChatGPT. With several pillars, you’ll survive a bad month in search.',
            ],
            [
              { text: 'Measure regularly:', strong: true },
              ' set up Search Console with email alerts and review it monthly. If you know your numbers, you’ll spot a drop on day one – and can tell it apart from a technical error.',
            ],
          ],
        },
      ],
    },
    {
      id: 'ki-uebersicht',
      title: 'AI Overviews: fewer clicks, even without a ranking loss',
      toc: 'AI Overviews',
      content: [
        {
          type: 'p',
          text: 'Since March 26, 2025, Google has also shown AI Overviews above the search results in Germany, Austria and Switzerland, and since October 8, 2025 there has been AI Mode as well. When the AI Overview already answers a question, fewer people click the results below – your position may stay the same while visits still fall. In Search Console this often shows up as stable impressions with fewer clicks.',
        },
        {
          type: 'klickgrafik',
          daten: {
            marke: 'Figures and statements',
            titel: 'Google contradicts itself',
            aussagen: [
              { quelle: 'Google Search · August 2025', text: 'Total click volume to websites is relatively stable overall.' },
              { quelle: 'Google Cloud · December 2026', text: 'With AI answers, far fewer people click through to the source.', zusatz: 'Post since withdrawn' },
            ],
            balkenTitel: 'Share of Google searches with a click',
            balken: [
              { label: 'on a search result, without AI Overview', wert: 15 },
              { label: 'on a search result, with AI Overview', wert: 8 },
              { label: 'on a link inside the AI Overview', wert: 1 },
            ],
            quellen: [
              'Sources: ',
              { text: 'Google Search Blog', href: 'https://blog.google/products/search/ai-search-driving-more-queries-higher-quality-clicks/', external: true },
              ' (Aug 6, 2025) · ',
              { text: 'Pew Research Center', href: 'https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/', external: true },
              ' (Jul 22, 2025; 68,879 Google searches by 900 U.S. adults, March 2025) · ',
              { text: 'TechCrunch', href: 'https://techcrunch.com/2026/12/21/google-blames-editorial-lapse-for-deleted-blog-post-on-ai-search-and-traffic-declines/', external: true },
              ' (Dec 21, 2026)',
            ],
          },
        },
        {
          type: 'p',
          text: [
            'This isn’t an update in the classic sense, but it calls for the same response: clear, verifiable statements, structured data and recognizable experts behind the content. That makes your website more likely to be cited as a source in AI Overviews – known as generative engine optimization, or ',
            { text: 'GEO', href: '/en/web-development#seo' },
            '.',
          ],
        },
      ],
    },
    {
      id: 'nach-update',
      title: 'Lost rankings? What helps – and what hurts',
      toc: 'After a ranking drop',
      content: [
        {
          type: 'p',
          text: 'According to Google, improvements can take effect within a few days, but it often takes several months for its systems to reassess a website. Sometimes the effect only shows with the next core update. Patience is part of the strategy.',
        },
        { type: 'h3', text: 'What helps' },
        {
          type: 'checks',
          items: [
            'Honestly compare the pages that lost the most with the pages now ranking ahead: what do they answer better, more completely, more up to date?',
            'Revise content and enrich it with your own experience, examples, images and figures – instead of just adding words.',
            'Have the website assessed by someone who didn’t work on it. Google recommends exactly that.',
            'Fix technical errors you find along the way – those often take effect fastest.',
          ],
        },
        { type: 'h3', text: 'What hurts' },
        {
          type: 'checks',
          items: [
            'Frantically removing page elements or changing titles every day. Google explicitly advises against such “quick fixes”.',
            'Deleting content on a large scale. According to Google this is a last resort – mainly useful for sections that exist only for search engines.',
            'Buying links to win back lost positions. That can cost you again in the next spam update.',
            'Publishing dozens of AI texts at once to have “more content”.',
          ],
        },
      ],
    },
    {
      id: 'hilfe',
      title: 'How we can help',
      toc: 'Our help',
      content: [
        {
          type: 'p',
          text: 'We review your website’s Search Console data, technology and content and tell you honestly whether a Google update is behind the drop or an error that can be fixed quickly. You then get a prioritized list with a fixed price for the work – without promises like “#1 in a week”.',
        },
        {
          type: 'related',
          links: [
            { label: 'SEO, GEO & backlinks', href: '/en/web-development#seo' },
            checks.pflicht,
            { label: 'Server maintenance & monitoring', href: '/en/server-maintenance' },
            { label: 'Website, shop, CRM & app', href: '/en/web-development' },
          ],
        },
      ],
    },
  ],
  faqInToc: true,
  faq: [
    {
      q: 'How often are there Google core updates?',
      a: 'Google releases a core update several times a year. In 2025 there were three (March, June, December), and in 2026 four (March, May, November, December); the next one has been announced for January 2027. On top of that come spam updates and many small, unannounced changes.',
    },
    {
      q: 'How can I tell whether a Google update is rolling out?',
      a: 'Google publishes the start and end of every major update on the Search Status Dashboard (status.search.google.com), including whether the rollout is complete. Only after that is an analysis worthwhile.',
    },
    {
      q: 'Can I fully protect my website from core updates?',
      a: 'No, there is no guarantee – with every update Google reassesses which pages answer a question best. In our experience, though, websites with content from real experience, sound technology and identifiable people behind them hold up considerably better.',
    },
    {
      q: 'How long does it take to recover from a core update?',
      a: 'According to Google, improvements can take effect within a few days, but it often takes several months. Sometimes the effect only shows at the next core update. What matters is that your changes genuinely improve the website, not just change it.',
    },
    {
      q: 'Does Google penalize AI-generated content?',
      a: 'Not as such. Google judges the quality of content, not how it was produced. However, mass-producing pages mainly for search engines violates the spam policies – whether done with AI or by hand.',
    },
    {
      q: 'Should I delete weak pages after an update?',
      a: 'Usually not. Google explicitly calls deletion a last resort. It’s better to revise pages or merge them by topic. Sections built only for search engines, on the other hand, can go – according to Google that often helps the rest of the website.',
    },
  ],
  cta: {
    title: 'Lost rankings? We’ll take a look.',
    text: 'Send us your website’s address and since when traffic has been missing – we’ll tell you honestly whether an update is behind it and what will help.',
    mailSubject: 'Google update: lost rankings',
  },
  article: {
    image: '/assets/google-core-update-schutz.webp',
    ogImage: '/assets/og-google-core-update.jpg',
    ogImageAlt: 'Google Core Update 2027: what’s coming and how to protect your website – a guide by Alpine Atlantic',
    datePublished: '2026-12-09',
    dateModified: '2027-01-01',
  },
};

export default seite;
