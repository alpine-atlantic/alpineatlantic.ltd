/**
 * Content Security Policy für alle Seiten (Dezember 2026, Lücke aus dem eigenen Sicherheitscheck).
 *
 * Die Seiten enthalten kleine Inline-Skripte (Hell/Dunkel, Menü, Datenschutzauswahl, Formulare, Sicherheitscheck).
 * Statt 'unsafe-inline' erlaubt die Policy genau diese Skripte über ihren SHA-256-Fingerabdruck. Die Fingerabdrücke
 * werden nach jedem Build aus dist/ berechnet und als Kopfzeile in dist/_headers (Block "/*") eingetragen –
 * ein geändertes Skript bekommt also automatisch den neuen Fingerabdruck.
 *
 * Fremde Quellen (nur nach Einwilligung bzw. Klick):
 *   - Cloudflare Web Analytics: static.cloudflareinsights.com (Skript), cloudflareinsights.com (Messdaten)
 *   - Calendly auf /termin: assets.calendly.com (Skript), calendly.com (iframe)
 *   - Rechenzentrums-Demo auf /rechenzentrum: twin.alpineatlantic.ltd (nur Abruf der Kurzabfrage, eigener Server)
 * Kommt eine neue fremde Quelle dazu, muss sie hier eingetragen werden – sonst blockiert der Browser sie.
 * Muss in astro.config.mjs NACH saubereAusgabe stehen (die ändert Leerraum in den Skripten).
 */
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

async function htmlDateien(ordner) {
  const liste = [];
  for (const e of await readdir(ordner, { withFileTypes: true })) {
    const pfad = join(ordner, e.name);
    if (e.isDirectory()) liste.push(...(await htmlDateien(pfad)));
    else if (e.name.endsWith('.html')) liste.push(pfad);
  }
  return liste;
}

// Calendly setzt beim Einbetten Inline-Styles – nur auf den Terminseiten erlaubt (eigener Block in _headers,
// der die allgemeine Policy mit "! Content-Security-Policy" ablöst).
const TERMINSEITEN = ['/termin', '/en/book-a-call'];

export function policy(hashes, inlineStyles = false) {
  return [
    "default-src 'self'",
    `script-src 'self' ${hashes.map((h) => `'sha256-${h}'`).join(' ')} https://static.cloudflareinsights.com https://assets.calendly.com`,
    inlineStyles ? "style-src 'self' 'unsafe-inline'" : "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self' https://cloudflareinsights.com https://twin.alpineatlantic.ltd",
    'frame-src https://calendly.com',
    "form-action 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    'upgrade-insecure-requests',
  ].join('; ');
}

export default function sicherheitskopf() {
  return {
    name: 'sicherheitskopf',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const hashes = new Set();
        for (const datei of await htmlDateien(root)) {
          const html = await readFile(datei, 'utf8');
          for (const [, attr = '', inhalt] of html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi)) {
            if (/\ssrc=/i.test(attr) || /type=["']?application\/ld\+json/i.test(attr)) continue;
            // Der HTML-Parser macht aus CRLF ein LF – der Browser rechnet mit dem normalisierten Text
            const text = inhalt.replace(/\r\n?/g, '\n');
            hashes.add(createHash('sha256').update(text, 'utf8').digest('base64'));
          }
        }
        const zeile = `  Content-Security-Policy: ${policy([...hashes].sort())}`;
        if (zeile.length > 1900) throw new Error(`CSP zu lang für _headers (${zeile.length} Zeichen)`);

        const kopfPfad = join(root, '_headers');
        const kopf = await readFile(kopfPfad, 'utf8');
        const zeilen = kopf.split(/\r?\n/).filter((z) => !/^\s+Content-Security-Policy:/i.test(z));
        const block = zeilen.findIndex((z) => z.trim() === '/*');
        if (block < 0) throw new Error('_headers: Block "/*" fehlt');
        zeilen.splice(block + 1, 0, zeile);
        const termin = `  ! Content-Security-Policy\n  Content-Security-Policy: ${policy([...hashes].sort(), true)}`;
        for (const pfad of TERMINSEITEN) zeilen.push('', pfad, termin);
        await writeFile(kopfPfad, zeilen.join('\n') + '\n');
        logger.info(`CSP mit ${hashes.size} Skript-Fingerabdrücken in _headers eingetragen (${zeile.length} Zeichen)`);
      },
    },
  };
}
