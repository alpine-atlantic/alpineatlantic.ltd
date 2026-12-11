/**
 * Prüfdienst für den Sicherheitscheck auf alpineatlantic.ltd (wien01, systemd-Dienst „pruefdienst“).
 *
 * Nimmt nur POST /pruefen mit {"domain": "…"} an und nur mit dem gemeinsamen Schlüssel im Kopf
 * x-pruefdienst-schluessel – aufgerufen wird er ausschließlich von der Pages Function
 * functions/api/sicherheitscheck.js. Die Besucher-IP kommt von dort in x-besucher-ip und dient nur
 * der Begrenzung (im Arbeitsspeicher, nach zehn Minuten vergessen).
 *
 * Datenschutz: Domains und IPs werden nicht protokolliert. Ergebnisse liegen höchstens zehn Minuten
 * im Arbeitsspeicher, damit wiederholte Abrufe derselben Domain den Zielserver nicht erneut belasten.
 *
 * Umgebung (/etc/pruefdienst.env): PORT (Vorgabe 3570), PRUEFDIENST_SCHLUESSEL (Pflicht, ≥ 32 Zeichen).
 */
import http from 'node:http';
import crypto from 'node:crypto';
import { normalisieren, pruefen } from './pruefungen.mjs';

const PORT = Number(process.env.PORT ?? 3570);
const SCHLUESSEL = process.env.PRUEFDIENST_SCHLUESSEL ?? '';
if (SCHLUESSEL.length < 32) { console.error('PRUEFDIENST_SCHLUESSEL fehlt oder ist zu kurz'); process.exit(1); }

const ZEHN_MINUTEN = 10 * 60 * 1000;
const JE_IP = 8;               // Prüfungen je Besucher-IP in zehn Minuten
const JE_DOMAIN = 6;           // frische Prüfungen je Domain in zehn Minuten (über alle Besucher)
const GLEICHZEITIG = 4;        // laufende Prüfungen insgesamt
const GESAMTZEIT = 40000;      // danach bricht der Dienst eine Prüfung ab

const zwischenspeicher = new Map();   // domain → { zeit, ergebnis }
const proIp = new Map();              // ip → [zeitpunkte]
const proDomain = new Map();          // domain → [zeitpunkte]
const laufend = new Map();            // domain → Promise (gleichzeitige Anfragen teilen sich eine Prüfung)
let aktiv = 0;

const zaehlen = (karte, schluessel, grenze) => {
  const jetzt = Date.now();
  const liste = (karte.get(schluessel) ?? []).filter((t) => jetzt - t < ZEHN_MINUTEN);
  if (liste.length >= grenze) { karte.set(schluessel, liste); return false; }
  liste.push(jetzt); karte.set(schluessel, liste); return true;
};

setInterval(() => {
  const jetzt = Date.now();
  for (const [k, v] of zwischenspeicher) if (jetzt - v.zeit > ZEHN_MINUTEN) zwischenspeicher.delete(k);
  for (const karte of [proIp, proDomain]) for (const [k, v] of karte) if (!v.some((t) => jetzt - t < ZEHN_MINUTEN)) karte.delete(k);
}, 60000).unref();

const gleich = (a, b) => {
  const x = Buffer.from(String(a)); const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

const senden = (res, status, daten) => {
  const text = JSON.stringify(daten);
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'content-length': Buffer.byteLength(text) });
  res.end(text);
};

const MIT_ZEITLIMIT = (versprechen) => Promise.race([
  versprechen,
  new Promise((_, reject) => setTimeout(() => reject(Object.assign(new Error('zeit'), { code: 'zeit' })), GESAMTZEIT).unref()),
]);

const server = http.createServer(async (req, res) => {
  if (req.url === '/gesund' && req.method === 'GET') return senden(res, 200, { ok: true, aktiv });
  if (req.url !== '/pruefen') return senden(res, 404, { fehler: 'nicht-gefunden' });
  if (req.method !== 'POST') return senden(res, 405, { fehler: 'methode' });
  if (!gleich(req.headers['x-pruefdienst-schluessel'] ?? '', SCHLUESSEL)) return senden(res, 403, { fehler: 'verboten' });

  let roh = '';
  for await (const teil of req) { roh += teil; if (roh.length > 2000) return senden(res, 413, { fehler: 'zu-gross' }); }
  let eingabe;
  try { eingabe = JSON.parse(roh); } catch { return senden(res, 400, { fehler: 'ungueltig' }); }
  const domain = normalisieren(eingabe?.domain);
  if (!domain) return senden(res, 422, { fehler: 'ungueltige-domain' });

  const frisch = eingabe?.neu === true;
  const gespeichert = zwischenspeicher.get(domain);
  if (gespeichert && !frisch && Date.now() - gespeichert.zeit < ZEHN_MINUTEN) return senden(res, 200, { ...gespeichert.ergebnis, zwischengespeichert: true });

  const ip = String(req.headers['x-besucher-ip'] ?? 'unbekannt').slice(0, 64);
  if (!zaehlen(proIp, ip, JE_IP)) return senden(res, 429, { fehler: 'zu-viele' });

  if (laufend.has(domain)) {
    try { return senden(res, 200, await laufend.get(domain)); } catch (e) { return senden(res, 422, { fehler: e.code ?? 'fehler' }); }
  }
  if (!zaehlen(proDomain, domain, JE_DOMAIN)) {
    if (gespeichert) return senden(res, 200, { ...gespeichert.ergebnis, zwischengespeichert: true });
    return senden(res, 429, { fehler: 'zu-viele' });
  }
  if (aktiv >= GLEICHZEITIG) return senden(res, 503, { fehler: 'ausgelastet' });

  aktiv++;
  const arbeit = MIT_ZEITLIMIT(pruefen(domain));
  laufend.set(domain, arbeit);
  try {
    const ergebnis = await arbeit;
    zwischenspeicher.set(domain, { zeit: Date.now(), ergebnis });
    senden(res, 200, ergebnis);
  } catch (e) {
    const code = ['nicht-aufloesbar', 'gesperrt', 'nicht-erreichbar', 'zeit'].includes(e.code) ? e.code : 'fehler';
    if (code === 'fehler') console.error('Prüfung fehlgeschlagen:', e.message);   // ohne Domain
    senden(res, 422, { fehler: code });
  } finally {
    aktiv--;
    laufend.delete(domain);
  }
});

server.requestTimeout = 60000;
server.headersTimeout = 10000;
server.listen(PORT, '127.0.0.1', () => console.log(`Prüfdienst lauscht auf 127.0.0.1:${PORT}`));
