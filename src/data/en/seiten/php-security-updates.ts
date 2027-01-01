/**
 * Guide /en/php-security-updates – PHP security releases of 17.12.2026 and end of support for PHP 8.2
 * (English version of /php-sicherheitsupdates). Keywords (DataForSEO, 18.12.2026): “php vulnerability” 49,500 US /
 * 6,600 GB, “php cve” 2,400 US, “php update” 1,600 US, “php security” 1,300 US, “php security update” 480 US,
 * “php 8.2 eol” 210 US, “php supported versions” 140 US. Facts checked on 18.12.2026 against php.net and the 15
 * advisories in github.com/php/php-src/security/advisories (same sources as the German page);
 * end of support for 8.2 and current versions checked again on 01.01.2027.
 */
import type { SubPage } from '../../types';
import { checks } from '../checks';

const RELEASE = 'https://www.php.net/archive/2026.php#2026-12-17-1';
const PREANNOUNCEMENT = 'https://www.php.net/archive/2026.php#2026-12-16-1';
const CHANGELOG = 'https://www.php.net/ChangeLog-8.php#8.2.37';
const VERSIONS = 'https://www.php.net/supported-versions.php';
const GHSA = (id: string) => `https://github.com/php/php-src/security/advisories/GHSA-${id}`;

const seite: SubPage = {
  path: '/en/php-security-updates',
  title: 'PHP Vulnerabilities: December 17, 2026 Update | Alpine Atlantic',
  description:
    'PHP 8.2.37 to 8.6.1 fix 15 vulnerabilities, five of them critical. Who is affected, what to check now and why PHP 8.2 no longer receives updates.',
  waText: 'Hello! I would like to have the PHP security update installed on our server. Can you take care of it?',
  breadcrumb: [{ name: 'Server maintenance', href: '/en/server-maintenance' }],
  breadcrumbName: 'PHP security updates',
  pathline: {
    links: [
      { label: 'Services', href: '/en#leistungen' },
      { label: 'Server maintenance', href: '/en/server-maintenance' },
    ],
    current: 'Guide · PHP updates',
  },
  hero: {
    title: 'PHP security updates of December 17, 2026: What to check now',
    lead: [
      'In December, the PHP project fixed 15 vulnerabilities in all versions supported at the time and rates five of them as critical. This guide explains when those flaws apply, how to check your server and what it means that support for PHP 8.2 ended on December 31. ',
      { text: 'Everything taken directly from the PHP project’s own advisories.', strong: true },
    ],
  },
  heroCta: { label: 'Check your PHP version', href: '#php-pruefen', icon: 'arrow-down' },
  werkzeug: 'php',
  layoutLabel: 'Guide to PHP security updates',
  facts: [
    { label: 'Updated', value: 'January 1, 2027' },
    {
      label: 'Sources',
      value: [
        { text: 'php.net', href: RELEASE, external: true },
        ', ',
        { text: 'security advisories on GitHub', href: 'https://github.com/php/php-src/security/advisories', external: true },
      ],
    },
    { label: 'Reading time', value: 'approx. 7 minutes' },
    { label: 'Author', value: 'Ambrosius Schmidt' },
  ],
  blocks: [
    {
      id: 'kurz',
      title: 'Key points',
      content: [
        {
          type: 'checks',
          items: [
            'PHP 8.2.37, 8.3.38, 8.4.29, 8.5.14 and 8.6.1 were released on December 17, 2026. Each of them fixes the same 15 vulnerabilities.',
            'Five are rated critical, three high and seven moderate. According to PHP, the critical ones only apply with non-default configuration or uncommon setups.',
            'Install the update anyway: it is rarely certain whether one of the conditions applies, and the other ten flaws have far looser requirements.',
            'PHP 8.2 has received no security updates since December 31, 2026. If you still run 8.2, upgrade now.',
            'Restart PHP-FPM or Apache after updating – until then, the old version keeps running in memory.',
          ],
        },
        {
          type: 'figure',
          image: {
            src: '/assets/php-sicherheitsupdates.webp',
            srcset: '/assets/php-sicherheitsupdates-800.webp 800w, /assets/php-sicherheitsupdates.webp 1400w',
            sizes: '(max-width: 760px) 100vw, 720px',
            alt: 'Stylised server on a dark blue background with a bronze shield in front of it showing a circular arrow, a symbol for a security update',
            width: 1400,
            height: 781,
            loading: 'lazy',
            decoding: 'async',
          },
          caption: 'A security update only takes effect once it is installed and the PHP service has been restarted.',
        },
      ],
    },
    {
      id: 'erschienen',
      title: 'What was released on December 17',
      toc: 'New versions',
      content: [
        {
          type: 'p',
          text: [
            'PHP’s security team ',
            { text: 'announced', href: PREANNOUNCEMENT, external: true },
            ' the releases on December 16 for Thursday, December 17, between 14:00 and 14:30 UTC, as part of the regular four-week release cycle. The ',
            { text: 'release', href: RELEASE, external: true },
            ' followed the same day, encouraging all users to upgrade. Details are in the ',
            { text: 'changelogs', href: CHANGELOG, external: true },
            ' and in 15 security advisories on GitHub.',
          ],
        },
        { type: 'h3', text: 'New versions and end of support' },
        {
          type: 'checks',
          items: [
            [{ text: 'PHP 8.2 → 8.2.37:', strong: true }, ' final version, support ended on December 31, 2026.'],
            [{ text: 'PHP 8.3 → 8.3.38:', strong: true }, ' security updates until December 31, 2027.'],
            [{ text: 'PHP 8.4 → 8.4.29:', strong: true }, ' security updates until December 31, 2028.'],
            [{ text: 'PHP 8.5 → 8.5.14:', strong: true }, ' security updates until December 31, 2029.'],
            [{ text: 'PHP 8.6 → 8.6.1:', strong: true }, ' released November 19, 2026, security updates until December 31, 2030.'],
          ],
        },
        {
          type: 'p',
          text: [
            'The dates come from the list of ',
            { text: 'supported versions', href: VERSIONS, external: true },
            ' on php.net. PHP 8.2 and older are no longer listed – the PHP project does not fix anything in them anymore.',
          ],
        },
      ],
    },
    {
      id: 'kritisch',
      title: 'The five critical vulnerabilities and when they apply',
      toc: 'Critical vulnerabilities',
      content: [
        {
          type: 'p',
          text: 'Critical here means: if the condition is met, an attacker may in the worst case run commands on the server or alter database queries without logging in. The conditions are narrow, though. The PHP project describes these five cases:',
        },
        {
          type: 'checks',
          items: [
            [
              { text: 'PHP as an Apache module, internal redirects', strong: true },
              ' (',
              { text: 'GHSA-6mvj-rw88-vq2q', href: GHSA('6mvj-rw88-vq2q'), external: true },
              '): Only affects PHP running inside Apache (mod_php). The demonstrated attack uses a malformed request when Apache serves its error pages through a PHP script. PHP-FPM and PHP-CGI are not affected.',
            ],
            [
              { text: 'PHP as an Apache module, included scripts', strong: true },
              ' (',
              { text: 'GHSA-q3c8-9r63-7m6r', href: GHSA('q3c8-9r63-7m6r'), external: true },
              '): Also mod_php only, and only if an application includes other PHP scripts via virtual() or server-side includes. If such a script is aborted, memory can be corrupted. PHP-FPM and PHP-CGI are not affected.',
            ],
            [
              { text: 'MySQL connections using the gb18030 character set', strong: true },
              ' (',
              { text: 'GHSA-2pc2-jj6q-5rph', href: GHSA('2pc2-jj6q-5rph'), external: true },
              '): Input escaping can fail and allow SQL injection – affecting mysqli_real_escape_string(), PDO::quote() and PDO with emulated prepared statements, which is the default for PDO_MySQL. This only applies if the connection uses this Chinese character set. Real server-side prepared statements are not affected.',
            ],
            [
              { text: 'Shell commands with legacy multibyte character sets', strong: true },
              ' (',
              { text: 'GHSA-8w5p-3fr7-83xp', href: GHSA('8w5p-3fr7-83xp'), external: true },
              '): With the fifth parameter of mail() and with escapeshellcmd(), escaping can fail when PHP or the shell uses character sets such as GBK, GB18030, Big5 or Shift_JIS. On Windows, code page conversion can have the same effect. On Linux, with a C or UTF-8 locale on both sides, the described path does not exist.',
            ],
            [
              { text: 'The OPcache JIT compiler', strong: true },
              ' (',
              { text: 'GHSA-72xx-jh52-448m', href: GHSA('72xx-jh52-448m'), external: true },
              '): It is off by default. If it is enabled and a PHP process is terminated in the middle of a compilation, invalid data stays in shared memory, causing repeated crashes until PHP is restarted. According to PHP, an attacker cannot trigger this directly.',
            ],
          ],
        },
        { type: 'h3', text: 'The other ten advisories' },
        {
          type: 'p',
          text: 'PHP rates three of them as high: temporary files of aborted requests that can fill the disk, an unbounded loop in time zone lookups (DateTimeZone::getTransitions()) and requests that hang while escaping shell commands on thread-safe builds. The seven moderate ones cover crashes caused by crafted SOAP service descriptions, over-reads in the MySQL driver and in OPcache, the Firebird driver, the session file handler and an XSS flaw in the sample status page of PHP-FPM.',
        },
      ],
    },
    {
      id: 'pruefen',
      title: 'How to check your server',
      toc: 'Check your server',
      content: [
        {
          type: 'p',
          text: 'If you run your own server, you can clarify the key points in about fifteen minutes. With hosting packages, the provider takes care of it – a written confirmation is often enough.',
        },
        {
          type: 'ablauf',
          items: [
            [
              { text: 'Find the website’s version:', strong: true },
              ' The command line (php -v) can use a different version than the website. What counts is the PHP service that delivers the pages – shown in your hosting control panel or, in WordPress, under Tools › Site Health › Info › Server.',
            ],
            [
              { text: 'Mind distribution packages:', strong: true },
              ' Debian, Ubuntu and other distributions often backport fixes into their own packages without raising the version to 8.x.y. In that case, check whether the package changelog lists the fixes of December 17.',
            ],
            [
              { text: 'Check how PHP runs:', strong: true },
              ' As an Apache module (mod_php) or as PHP-FPM? The first two critical flaws only apply to the Apache module. You do not need a public phpinfo() page for this – if you create one, delete it right away.',
            ],
            [
              { text: 'Check the database character set:', strong: true },
              ' The application’s connection settings usually say utf8mb4. If nothing is set, the driver adopts the database server’s default – which should not be gb18030 either.',
            ],
            [
              { text: 'Look at JIT and the status page:', strong: true },
              ' Has the JIT compiler been enabled in the OPcache configuration? Is the PHP-FPM status page reachable from the internet? Both can be checked in the configuration files; the status page belongs behind access control.',
            ],
            [
              { text: 'Install and restart:', strong: true },
              ' After the package update, restart PHP-FPM or Apache and confirm with a quick check that the new version is running. Without a restart, the old one stays in memory.',
            ],
          ],
        },
      ],
    },
    {
      id: 'php-82',
      title: 'PHP 8.2: no more security updates since December 31',
      toc: 'End of PHP 8.2',
      content: [
        {
          type: 'p',
          text: 'According to php.net, support for PHP 8.2 ended on December 31, 2026. A website keeps running, but the PHP project no longer fixes new vulnerabilities. Some Linux distributions and vendors ship their own fixes for older versions – whether and for how long depends on the vendor.',
        },
        {
          type: 'p',
          text: [
            'The support periods matter when choosing the target: PHP 8.3 only receives security updates until the end of 2027, 8.4 until the end of 2028 and 8.5 until the end of 2029. ',
            { text: 'If you switch now, switch to 8.4 or 8.5', strong: true },
            ' – provided your website, shop and extensions support it.',
          ],
        },
        {
          type: 'ablauf',
          items: [
            'Back up files and database and make sure the backup can be restored.',
            'Update core software, themes, plugins and libraries and check which PHP versions the vendors support.',
            'Switch a staging environment to the new version first, not the live website.',
            'Run through the key workflows (see below) and watch the error log.',
            'Only then switch the live website – on a date when someone is available.',
          ],
        },
      ],
    },
    {
      id: 'testen',
      title: 'After the update: what to test',
      toc: 'Test after updating',
      content: [
        {
          type: 'checks',
          items: [
            [{ text: 'Login:', strong: true }, ' sign in to the website’s admin area.'],
            [{ text: 'Forms:', strong: true }, ' submit the contact form and check that the email arrives.'],
            [{ text: 'Uploads:', strong: true }, ' upload an image or document.'],
            [{ text: 'Shop and booking:', strong: true }, ' go through the cart or a reservation up to the payment step.'],
            [{ text: 'Integrations:', strong: true }, ' trigger a sync with your ERP, payment provider or SOAP services.'],
            [{ text: 'Scheduled tasks:', strong: true }, ' check the next day that cron jobs, newsletters and backups ran – they often use the command-line PHP.'],
            [{ text: 'Error log:', strong: true }, ' look for new warnings and errors.'],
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
          text: 'We install the update on your server, check the points above and confirm in writing which version is running. If PHP 8.2 is in use, we plan the upgrade with a staging environment and a fixed date – for WordPress, Shopware and custom-built applications. You get the effort as a fixed price up front.',
        },
        {
          type: 'related',
          links: [
            { label: 'Server maintenance & monitoring', href: '/en/server-maintenance' },
            { label: 'Shopware development and migration', href: '/en/shopware' },
            { label: 'Websites, shops, CRM & apps', href: '/en/web-development' },
            checks.technik,
          ],
        },
      ],
    },
  ],
  faqInToc: true,
  faq: [
    {
      q: 'Do I need to install the PHP update of December 17, 2026 right away?',
      a: 'Yes, promptly. The five critical flaws only apply under narrow conditions, but whether one of them applies to your server is rarely certain without checking. The other ten, such as disks filling up from aborted requests, have far looser requirements. The PHP project encourages all users of versions 8.2 to 8.6 to upgrade.',
    },
    {
      q: 'Is my WordPress or Shopware website affected?',
      a: 'The vulnerabilities are in PHP itself, not in WordPress or Shopware. Every website on PHP 8.2 to 8.6 should therefore get the new version. Whether one of the critical flaws can actually be exploited depends on the server: Apache module or PHP-FPM, database character set, JIT compiler enabled or not.',
    },
    {
      q: 'How can I tell whether my host has installed the update?',
      a: 'Version 8.2.37, 8.3.38, 8.4.29, 8.5.14 or 8.6.1 is a clear sign. Many Linux distributions keep their own version numbers and only backport the fixes, though. If in doubt, ask your host to confirm in writing that the fixes of December 17, 2026 are installed.',
    },
    {
      q: 'Is PHP 8.2 still supported?',
      a: 'No, support ended on December 31, 2026. Your website keeps running, but the PHP project no longer releases security updates for 8.2. New vulnerabilities stay open unless your Linux distribution or vendor ships its own fixes. Plan the upgrade now.',
    },
    {
      q: 'Which PHP version should I upgrade to?',
      a: 'If your software allows it, PHP 8.4 (security updates until the end of 2028) or 8.5 (until the end of 2029). PHP 8.3 is only supported until the end of 2027, so the next upgrade would be due soon. What matters is which versions the vendors of your CMS, shop and extensions support.',
    },
    {
      q: 'How do I find out which PHP version my website uses?',
      a: 'In your hosting control panel, usually under the domain. In WordPress, go to Tools › Site Health › Info › Server. On your own servers, php -v only shows the command-line version – the website may use a different one.',
    },
  ],
  cta: {
    title: 'Need the PHP update installed?',
    text: 'Tell us which server or hosting provider your website runs on – we will check its status and tell you what needs to be done.',
    mailSubject: 'PHP security update December 2026',
  },
  article: {
    image: '/assets/php-sicherheitsupdates.webp',
    ogImage: '/assets/og-php-sicherheitsupdates.jpg',
    ogImageAlt: 'PHP security updates of December 17, 2026: What to check now – guide by Alpine Atlantic',
    datePublished: '2026-12-18',
    dateModified: '2027-01-01',
  },
};

export default seite;
