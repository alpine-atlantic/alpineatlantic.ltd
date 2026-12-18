/**
 * Sicherheitscheck (/sicherheitscheck, /en/security-check) und Ruf-Abfrage (/website-pruefen,
 * /en/website-safety-check, mit "art": "ruf"): reicht die eingegebene Domain an den
 * Prüfdienst auf wien01 weiter (Quelle: pruefdienst/ im Repo) und gibt dessen Ergebnis zurück.
 * Läuft als Cloudflare Pages Function, damit der Browser nur mit der eigenen Website spricht.
 *
 * Umgebungsvariablen im Pages-Projekt:
 *   PRUEFDIENST_URL        – z. B. https://pruefdienst.alpineatlantic.ltd/pruefen
 *   PRUEFDIENST_SCHLUESSEL – gemeinsamer Schlüssel (Secret), gleich wie in /etc/pruefdienst.env
 */

const antwort = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

export function onRequest(context) {
  if (context.request.method !== 'POST') {
    return new Response(JSON.stringify({ fehler: 'methode' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json', Allow: 'POST' },
    });
  }
  return context.next();
}

export async function onRequestPost({ request, env }) {
  if (!env.PRUEFDIENST_URL || !env.PRUEFDIENST_SCHLUESSEL) return antwort(503, { fehler: 'nicht-eingerichtet' });

  // Nur Aufrufe vom eigenen Formular: Browser schicken bei POST immer Origin mit. Fehlt er oder ist er
  // fremd bzw. "null" (Sandbox-iframe), wird abgelehnt. Die Rate-Limits im Prüfdienst gelten ohnehin.
  let herkunft = '';
  try { herkunft = new URL(request.headers.get('Origin') ?? '').host; } catch { /* leer oder "null" */ }
  if (!herkunft || herkunft !== new URL(request.url).host) return antwort(403, { fehler: 'verboten' });

  let daten;
  try {
    daten = await request.json();
  } catch {
    return antwort(400, { fehler: 'ungueltig' });
  }
  const domain = typeof daten?.domain === 'string' ? daten.domain.trim().slice(0, 300) : '';
  if (!domain) return antwort(422, { fehler: 'ungueltige-domain' });

  try {
    const res = await fetch(env.PRUEFDIENST_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-pruefdienst-schluessel': env.PRUEFDIENST_SCHLUESSEL,
        'x-besucher-ip': request.headers.get('CF-Connecting-IP') ?? '',
      },
      body: JSON.stringify({ domain, neu: daten?.neu === true, ...(daten?.art === 'ruf' ? { art: 'ruf' } : {}) }),
      signal: AbortSignal.timeout(50000),
    });
    const text = await res.text();
    return new Response(text, {
      status: res.status,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  } catch {
    return antwort(502, { fehler: 'pruefdienst' });
  }
}
