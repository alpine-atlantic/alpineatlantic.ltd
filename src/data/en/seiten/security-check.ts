/** English version of /sicherheitscheck (see src/data/seiten/sicherheitscheck.ts). */
import type { SubPage } from '../../types';

const seite: SubPage = {
  path: '/en/security-check',
  title: 'Website Security Check: TLS, Headers, Quantum Safety | Alpine Atlantic',
  description: 'Free security check for your website: encryption, certificate, HTTPS, security headers and quantum-safe key exchange – results in seconds.',
  waText: 'Hello! I ran the security check for my website and would like to discuss the result.',
  breadcrumb: [{ name: 'Services', href: '/en#leistungen' }],
  breadcrumbName: 'Security check',
  pathline: { links: [{ label: 'Services', href: '/en#leistungen' }], current: 'Security check' },
  hero: {
    title: 'Website security check: encryption, headers and quantum safety',
    lead: [
      'How well is your website protected – and is it ready for the time after the quantum computer? The check covers certificate, TLS versions, HTTPS enforcement, security headers and DNS. ',
      { text: 'Free, no sign-up, results in a few seconds.', strong: true },
    ],
  },
  heroCta: { label: 'Check a website', href: '#pruefen' },
  werkzeug: 'sicherheitscheck',
  layoutLabel: 'About the security check',
  facts: [
    { label: 'Price', value: 'Free' },
    { label: 'Duration', value: 'A few seconds' },
    { label: 'Scope', value: '25 checks on the home page' },
    { label: 'Storage', value: 'None – at most ten minutes in a cache' },
  ],
  blocks: [
    {
      id: 'was-geprueft',
      title: 'What the check covers',
      toc: 'What is checked',
      content: [
        { type: 'p', text: 'The check only opens the connections a browser opens when it loads your home page and evaluates what the server reveals. Every item in the result can be expanded, with an explanation of why it matters and a hint on how to close the gap.' },
        {
          type: 'checks',
          items: [
            [{ text: 'Quantum safety:', strong: true }, ' hybrid key exchange X25519MLKEM768, preference over the classic method, certificate signature algorithm.'],
            [{ text: 'Encryption:', strong: true }, ' TLS 1.3 and 1.2, legacy versions TLS 1.0 and 1.1 switched off, no insecure ciphers such as RC4 or 3DES, forward secrecy.'],
            [{ text: 'Certificate:', strong: true }, ' validity, matching name, complete chain, remaining validity, key length.'],
            [{ text: 'HTTPS enforcement:', strong: true }, ' redirect from HTTP to HTTPS and HSTS with a sufficient lifetime.'],
            [{ text: 'Security headers:', strong: true }, ' Content Security Policy, X-Content-Type-Options, framing protection, Referrer-Policy, Permissions-Policy, cookie flags, version information.'],
            [{ text: 'Other:', strong: true }, ' reachability via IPv6, DNSSEC, CAA record and security.txt according to RFC 9116.'],
            [{ text: 'Rating by security services:', strong: true }, ' warnings from Google and Quad9, domain age and links to VirusTotal. This part does not count towards the score – the reputation lookup on its own is available as the ', { text: 'website safety check', href: '/en/website-safety-check' }, '.'],
          ],
        },
        { type: 'p', text: 'Every rated check counts equally. A critical failure – such as an invalid certificate or a missing HTTPS redirect – determines the verdict regardless of the score.' },
      ],
    },
    {
      id: 'quantensicher',
      title: 'Why the quantum-safe key exchange matters',
      toc: 'Quantum safety',
      content: [
        { type: 'p', text: 'Encrypted traffic can be recorded and stored today. Once a sufficiently large quantum computer exists, an attacker could break the classic key exchange after the fact and read the stored data. Experts call this “harvest now, decrypt later”.' },
        { type: 'p', text: 'The hybrid exchange X25519MLKEM768 combines the proven X25519 with ML-KEM, standardised in 2024 as FIPS 203. The connection stays secure as long as either method holds. Chrome, Firefox, Edge and Safari already offer it – what matters is whether your server takes part.' },
        { type: 'p', text: 'For most websites the switch is a matter of software versions: nginx and Apache with OpenSSL 3.5 or later, Caddy and large CDNs support the exchange. An update is often enough; sometimes a hard-coded list of methods needs adjusting.' },
      ],
    },
    {
      id: 'grenzen',
      title: 'What the check cannot do',
      toc: 'Limits',
      content: [
        { type: 'p', text: 'The check evaluates the configuration of server and home page, not the security of the application behind it. Flaws in the code, outdated plugins, weak passwords or wrong permissions can only be found by an inside review or a penetration test.' },
        { type: 'p', text: 'Some results depend on our network: checks run from our data centre in Vienna. For DNSSEC, CAA and IPv6 we query the validating resolver Quad9 (a non-profit foundation based in Switzerland). If several servers sit behind one domain, for example with load balancers or CDNs, results can differ between two checks.' },
        { type: 'p', text: 'This check does not cover legal requirements such as legal notice, privacy policy or cookie banner – that is what our free website check is for.' },
        {
          type: 'related',
          links: [
            { label: 'Free website check (legal notice, cookies, privacy)', href: '/en/website-check' },
            { label: 'Website safety check: do Google or antivirus tools warn?', href: '/en/website-safety-check' },
            { label: 'Server maintenance: updates, backups, monitoring', href: '/en/server-maintenance' },
            { label: 'Website, shop and app development', href: '/en/web-development' },
          ],
        },
      ],
    },
    {
      id: 'umsetzung',
      title: 'Have the gaps closed',
      toc: 'Implementation',
      content: [
        { type: 'p', text: 'Most points can be fixed within a few hours: add security headers, switch off old TLS versions, set HSTS and CAA, enable the quantum-safe exchange. We do this for nginx, Apache, RunCloud and Cloudflare – on your server, with your host or in your CDN.' },
        {
          type: 'ablauf',
          items: [
            'You send us the result or tell us the domain.',
            'We rank the points by urgency and quote a fixed price in advance.',
            'We implement the changes, test the website and run the check again.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'What does the security check cover?',
      a: '25 points in six areas: quantum-safe key exchange, TLS versions and ciphers, certificate, HTTPS enforcement with HSTS, security headers and cookies, plus IPv6, DNSSEC, CAA and security.txt. Two further items are shown for information without a rating (TLS 1.2 and signature algorithm).',
    },
    {
      q: 'Can I check any website?',
      a: 'The check only requests what any browser requests when opening the home page – no port scans, login attempts or attacks. It can therefore be used for any publicly reachable website. Internal or reserved addresses are not checked. Results are not published.',
    },
    {
      q: 'Are my entries stored?',
      a: 'No. The domain is not logged. The result stays in the memory of the checking service for at most ten minutes so that checking the same domain again does not put extra load on the target server. After that it is gone.',
    },
    {
      q: 'What does “quantum-safe” mean for the key exchange?',
      a: 'When a connection is set up, browser and server agree on a shared key. The hybrid method X25519MLKEM768 adds the quantum-safe ML-KEM to the classic X25519. Even someone who records the traffic today cannot decrypt it later, not even with a quantum computer.',
    },
    {
      q: 'Why does the result differ from other tests?',
      a: 'Each test weighs things differently and checks from a different location. Behind CDNs and load balancers, different servers may answer as well. For a complete picture of the TLS configuration, a specialised TLS test is a useful addition; this check sums up the key points in plain language.',
    },
    {
      q: 'What does it cost to have the gaps closed?',
      a: 'That depends on the server and host. After looking at the result, we quote a fixed price in advance – we only start once you agree.',
    },
  ],
  cta: {
    title: 'Found gaps? We close them.',
    text: 'We explain the result, rank the points by urgency and implement them – from security headers to the quantum-safe key exchange. At a fixed price you know in advance.',
    mailSubject: 'Enquiry: security check result',
  },
  service: {
    name: 'Website security check',
    serviceType: 'Website security assessment',
    description: 'Free automated check of TLS, certificate, HTTPS enforcement, security headers, DNS and quantum-safe key exchange; implementation of improvements at a fixed price.',
  },
};

export default seite;
