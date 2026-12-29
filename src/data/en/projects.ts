/** English project references. Images are shared with the German version; only texts differ. */
import type { Project, ProjektArt } from '../projects';
import { projects as de, projekteVorne as deVorne } from '../projects';

export const projectLabel = 'Project';
export const factLabels = { branche: 'Industry', leistung: 'Service', website: 'Website', eigenBranche: 'Field', eigenLeistung: 'Scope' };
export const projektArten: Record<ProjektArt, string> = { produkt: 'Our own product', projekt: 'Our own project', kunde: 'Client project' };

export const projekteVorne = deVorne;
export const projekteMehr = { zeigen: 'Show all projects', ausblenden: 'Show fewer projects' };

/** Same order as the German list – image, link and website label are taken from there. */
const texte: (Pick<Project, 'title' | 'text' | 'branche' | 'leistung' | 'verweis'> & { alt?: string })[] = [
  {
    title: 'Inventurklar',
    text: 'Our own stocktaking app for production and warehouse businesses: stick a label on the material, scan it with a phone, enter the counted quantity. The stock list shows what should be there, what was counted and where it differs. Lists come in from Excel and go back to the office as an Excel file with a log.',
    branche: 'Trades, production, warehousing',
    leistung: 'Subscription web app, label printing, Excel import and export',
    alt: 'Home page of the stocktaking app Inventurklar with an example stock list',
  },
  // TODO INHALT: anonymised industry reference – uncomment together with the German entry in src/data/projects.ts.
  // {
  //   title: 'Industry reference (anonymised)',
  //   text: 'TODO INHALT',
  //   branche: 'TODO INHALT',
  //   leistung: 'TODO INHALT',
  //   alt: 'TODO INHALT',
  // },
  {
    title: 'Prince Properties',
    text: 'Trilingual website (German, English, Thai) for a real estate agency in Pattaya: properties to buy and rent with photos, guides for buyers from abroad, and inquiries sent straight to the agency.',
    branche: 'Real estate, Thailand',
    leistung: 'Multilingual website, server & hosting',
    alt: 'Home page of Prince Properties with a night view over the bay of Pattaya',
  },
  {
    title: 'Alpine Ride',
    text: 'Website, fixed-price calculator and online booking for a Tyrolean transfer service – the case study shows the starting point and what we delivered.',
    verweis: { label: 'Read the case study', href: '#fallstudie' },
  },
  {
    title: 'VPU preparation',
    text: 'Our own online training platform for the Austrian traffic-psychology assessment (VPU): preparation for the interview and the computer-based performance tests – 100% online, with interactive exercises.',
    branche: 'Traffic psychology, e-learning',
    leistung: 'Website, online training, payment processing',
    alt: 'Home page of the VPU preparation platform with a photo of a test station and a button for the free initial call',
  },
  {
    title: 'Daniela MyVoice',
    text: 'Website for the voice-over artist Daniela Rüttinger: voice recordings for corporate films, commercials, explainer videos and audiobooks in German and English, audio samples, a separate page for live music and a form for a free demo. Rebuilt from scratch instead of a site-builder page, with inquiries collected in a dedicated admin area.',
    branche: 'Voice-over artist, voice recordings',
    leistung: 'Website, inquiry form, server & hosting',
    alt: 'Home page of Daniela MyVoice with a photo of the voice-over artist at a studio microphone and a button for a free demo',
  },
  {
    title: 'Beet & Wasser',
    text: 'Our own raised-bed magazine for balconies, terraces and small gardens: guides to planning, filling and watering, a glossary, recipes and a calculator for the amount of soil needed. Topics and structure planned from search data.',
    branche: 'Gardening, online magazine',
    leistung: 'Website, fill calculator, SEO',
    alt: 'Home page of the raised-bed magazine Beet & Wasser with an illustration of a gardener watering a raised bed',
  },
  {
    title: 'Schadensbörse',
    text: [
      'Our own consumer guide for Germany with more than 100 pages on cancellations, damage claims, housing, cars and starting a business, including a guide to how Germans can ',
      { text: 'set up a US LLC', href: 'https://schadensboerse.de/us-llc-gruenden' },
      ' (in German). Built as a static site, with instant search, templates and its own classifieds market.',
    ],
    branche: 'Consumer guide',
    leistung: 'Website, search, classifieds, SEO',
    alt: 'Home page of the consumer guide Schadensbörse with a button for writing a free cancellation letter',
  },
  {
    title: 'Mary Jane Austria',
    text: 'Journal for cannabis culture in Austria: glossary, guides, recipes with food-grade hemp and legal topics – including the archive of the initiative for fair THC limits in road traffic.',
    branche: 'Online magazine, cannabis culture',
    leistung: 'Magazine website, SEO',
    alt: 'Home page of the magazine Mary Jane Austria with entry points to glossary, guides, recipes and law',
  },
];

if (texte.length !== de.length) throw new Error('en/projects.ts: number of projects differs from the German list');

export const projects: Project[] = de.map((p, i) => {
  const { alt, ...t } = texte[i];
  if (t.title !== p.title && !(p.title === 'VPU-Vorbereitung' && t.title === 'VPU preparation')) {
    throw new Error(`en/projects.ts: order differs from the German list at position ${i + 1} (${p.title} / ${t.title})`);
  }
  return { ...p, ...t, image: p.image && { ...p.image, alt: alt ?? p.image.alt } };
});
