/**
 * Sicherheitscheck für Websites – die eigentlichen Prüfungen (Dezember 2026).
 *
 * Grundsatz: Es wird nur aufgebaut, was ein Browser beim Aufruf der Startseite auch aufbaut –
 * TLS-Verbindungen zu Port 443, HTTP-Abrufe von / und /.well-known/security.txt, DNS-Abfragen.
 * Keine Portscans, keine Angriffe, keine Formulare.
 *
 * Schutz vor Missbrauch (SSRF): Jede Adresse wird vor der Verbindung aufgelöst und gegen private,
 * lokale und reservierte Netze geprüft; verbunden wird dann genau mit der geprüften Adresse.
 * Weiterleitungen laufen durch dieselbe Prüfung, Ports außer 80/443 werden nicht angesprochen.
 *
 * Ergebnis: je Prüfung eine id, ein Status (ok | fehlt | info | na), eine Schwere
 * (kritisch | mangel | hinweis) und Werte für die Anzeige. Texte stehen in der Website, nicht hier.
 */
import tls from 'node:tls';
import net from 'node:net';
import http from 'node:http';
import https from 'node:https';
import dgram from 'node:dgram';
import crypto from 'node:crypto';
import { Resolver } from 'node:dns/promises';
import dnsCb from 'node:dns';

export const UA = 'AlpineAtlantic-Sicherheitscheck/1.0 (+https://alpineatlantic.ltd/sicherheitscheck)';
const ZEIT = 6000;
/** Validierender Resolver (Quad9, gemeinnützig, Sitz in der Schweiz) für DNSSEC, CAA und AAAA. */
const QUAD9 = ['9.9.9.9', '149.112.112.112'];
const resolver = new Resolver({ timeout: 3000, tries: 2 });
resolver.setServers(QUAD9);

// ---------------------------------------------------------------- Eingabe und Adressprüfung

/** Eingabe → Hostname in Kleinbuchstaben (IDN als xn--) oder null. */
export function normalisieren(eingabe) {
  let s = String(eingabe ?? '').trim().toLowerCase();
  if (!s || s.length > 300) return null;
  if (!/^[a-z][a-z0-9+.-]*:\/\//.test(s)) s = `https://${s}`;
  let u;
  try { u = new URL(s); } catch { return null; }
  if (!['http:', 'https:'].includes(u.protocol) || u.username || u.password) return null;
  const h = u.hostname.replace(/\.$/, '');
  if (net.isIP(h) || h.startsWith('[')) return null;
  if (!/^(?=.{4,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$/.test(h)) return null;
  if (/(^|\.)(localhost|local|internal|intranet|lan|home|corp|test|invalid|example|onion|arpa)$/.test(h)) return null;
  return h;
}

const sperrliste = new net.BlockList();
for (const [a, p] of [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12],
  ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15],
  ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4],
]) sperrliste.addSubnet(a, p, 'ipv4');
for (const [a, p] of [
  ['::', 127], ['64:ff9b::', 96], ['64:ff9b:1::', 48], ['100::', 64], ['2001::', 23],
  ['2001:db8::', 32], ['2002::', 16], ['fc00::', 7], ['fe80::', 10], ['fec0::', 10], ['ff00::', 8],
]) sperrliste.addSubnet(a, p, 'ipv6');

// IPv4-gemappte IPv6-Adressen (::ffff:a.b.c.d) werden pauschal gesperrt – als Regel in der BlockList
// würden sie sonst auch jede normale IPv4-Adresse treffen (Node prüft IPv4 auch gegen ::ffff:0:0/96).
export const gesperrt = (ip) => (net.isIPv6(ip) ? /^::ffff:/i.test(ip) || sperrliste.check(ip, 'ipv6') : sperrliste.check(ip, 'ipv4'));

const fehler = (code) => Object.assign(new Error(code), { code });

/** Alle Adressen eines Hosts über den Systemresolver; wirft, wenn keine oder eine gesperrte dabei ist. */
export async function aufloesen(host) {
  let liste;
  try { liste = await dnsCb.promises.lookup(host, { all: true, verbatim: true }); } catch { throw fehler('nicht-aufloesbar'); }
  if (!liste.length) throw fehler('nicht-aufloesbar');
  if (liste.some((a) => gesperrt(a.address))) throw fehler('gesperrt');
  return liste;
}

/** lookup-Ersatz für http/https: nur geprüfte Adressen (gilt auch für jede Weiterleitung). */
function sichereSuche(host, optionen, cb) {
  if (typeof optionen === 'function') { cb = optionen; optionen = {}; }
  aufloesen(host).then((liste) => {
    const passend = (optionen.family ? liste.filter((a) => a.family === optionen.family) : liste).sort((a, b) => a.family - b.family);
    if (!passend.length) return cb(fehler('nicht-aufloesbar'));
    if (optionen.all) cb(null, passend);
    else cb(null, passend[0].address, passend[0].family);
  }, cb);
}

// ---------------------------------------------------------------- HTTP

/** Ein Abruf ohne Weiterleitung. Text nur auf Wunsch und höchstens 32 KB. */
function abrufen(url, { text = false } = {}) {
  return new Promise((resolve, reject) => {
    let u;
    try { u = new URL(url); } catch { return reject(fehler('adresse')); }
    if (!['http:', 'https:'].includes(u.protocol)) return reject(fehler('protokoll'));
    if (u.port && !['80', '443'].includes(u.port)) return reject(fehler('port'));
    if (net.isIP(u.hostname.replace(/^\[|\]$/g, ''))) return reject(fehler('ip-adresse'));
    const modul = u.protocol === 'https:' ? https : http;
    const req = modul.request(u, {
      method: 'GET',
      agent: false,
      lookup: sichereSuche,
      rejectUnauthorized: false,
      timeout: ZEIT,
      headers: { 'user-agent': UA, accept: 'text/html,text/plain;q=0.9,*/*;q=0.5', 'accept-language': 'de,en;q=0.8' },
    }, (res) => {
      const ergebnis = { status: res.statusCode, kopf: res.headers, url: u.href };
      if (!text) { res.destroy(); return resolve(ergebnis); }
      const teile = []; let laenge = 0;
      res.on('data', (d) => { teile.push(d); laenge += d.length; if (laenge > 32768) res.destroy(); });
      res.on('close', () => resolve({ ...ergebnis, text: Buffer.concat(teile).subarray(0, 32768).toString('utf8') }));
      res.on('error', () => resolve({ ...ergebnis, text: Buffer.concat(teile).toString('utf8') }));
    });
    req.on('timeout', () => req.destroy(fehler('zeit')));
    req.on('error', (e) => reject(e.code ? e : fehler('verbindung')));
    req.end();
  });
}

/** Folgt Weiterleitungen (höchstens 6) und liefert Kette + letzte Antwort. */
async function folgen(start, optionen) {
  const kette = [];
  let url = start;
  for (let i = 0; i <= 6; i++) {
    const r = await abrufen(url, optionen);
    kette.push({ url, status: r.status, kopf: r.kopf });
    const ziel = r.kopf.location;
    if (r.status >= 300 && r.status < 400 && ziel) { url = new URL(ziel, url).href; continue; }
    return { kette, ende: r };
  }
  throw fehler('weiterleitungen');
}

// ---------------------------------------------------------------- TLS

/** TLS-Verbindung über Node/OpenSSL 3.5 zu einer geprüften Adresse. */
function tlsVerbinden(ip, host, optionen) {
  return new Promise((resolve) => {
    const s = tls.connect({ host: ip, port: 443, servername: host, rejectUnauthorized: false, ...optionen }, () => {
      const zert = s.getPeerCertificate(true);
      resolve({
        ok: true,
        protokoll: s.getProtocol(),
        verfahren: s.getCipher()?.name,
        schluessel: s.getEphemeralKeyInfo() ?? {},
        autorisiert: s.authorized,
        fehlerZert: s.authorizationError ? String(s.authorizationError.code ?? s.authorizationError) : null,
        zert,
      });
      s.end();
    });
    s.setTimeout(ZEIT, () => { s.destroy(); resolve({ ok: false, grund: 'zeit' }); });
    s.on('error', (e) => resolve({ ok: false, grund: e.code || 'fehler' }));
  });
}

/** Handgebautes ClientHello (TLS 1.0–1.2) – prüft, ob der Server eine bestimmte Version/Verfahrensliste annimmt. */
function clientHello(host, version, verfahren) {
  const ext = [];
  const erw = (typ, daten) => { const k = Buffer.alloc(4); k.writeUInt16BE(typ, 0); k.writeUInt16BE(daten.length, 2); ext.push(k, daten); };
  const name = Buffer.from(host, 'ascii');
  const sni = Buffer.alloc(5 + name.length); sni.writeUInt16BE(name.length + 3, 0); sni[2] = 0; sni.writeUInt16BE(name.length, 3); name.copy(sni, 5);
  erw(0x0000, sni);
  erw(0x000a, Buffer.from([0, 6, 0, 0x1d, 0, 0x17, 0, 0x18]));            // x25519, secp256r1, secp384r1
  erw(0x000b, Buffer.from([1, 0]));                                       // Punktformat unkomprimiert
  erw(0x000d, Buffer.from([0, 16, 4, 1, 5, 1, 6, 1, 2, 1, 4, 3, 5, 3, 6, 3, 2, 3])); // Signaturverfahren
  erw(0xff01, Buffer.from([0]));                                          // Renegotiation-Info
  const erweiterungen = Buffer.concat(ext);
  const liste = Buffer.alloc(2 + verfahren.length * 2);
  liste.writeUInt16BE(verfahren.length * 2, 0);
  verfahren.forEach((v, i) => liste.writeUInt16BE(v, 2 + i * 2));
  const inhalt = Buffer.concat([
    Buffer.from([version >> 8, version & 255]), crypto.randomBytes(32), Buffer.from([0]), liste, Buffer.from([1, 0]),
    Buffer.from([erweiterungen.length >> 8, erweiterungen.length & 255]), erweiterungen,
  ]);
  const hs = Buffer.concat([Buffer.from([1, 0, inhalt.length >> 8, inhalt.length & 255]), inhalt]);
  return Buffer.concat([Buffer.from([0x16, 3, 1, hs.length >> 8, hs.length & 255]), hs]);
}

/** true = Server antwortet mit ServerHello in genau dieser Version; false = Ablehnung; null = keine Aussage. */
function nimmtAn(ip, host, version, verfahren) {
  return new Promise((resolve) => {
    const s = net.connect({ host: ip, port: 443 });
    let puffer = Buffer.alloc(0);
    let fertig = false;
    const ende = (wert) => { if (fertig) return; fertig = true; s.destroy(); resolve(wert); };
    s.setTimeout(ZEIT, () => ende(null));
    s.on('connect', () => s.write(clientHello(host, version, verfahren)));
    s.on('data', (d) => {
      puffer = Buffer.concat([puffer, d]);
      if (puffer.length < 7) return;
      if (puffer[0] === 0x15) return ende(false);                         // Alert
      if (puffer[0] === 0x16 && puffer[5] === 0x02) {
        if (puffer.length < 11) return;
        return ende(puffer.readUInt16BE(9) === version);
      }
      ende(false);
    });
    s.on('error', () => ende(false));
    s.on('end', () => ende(false));
  });
}

/** Mit PRUEFDIENST_MESSEN=1 schreibt jede TLS-Aufgabe ihre Dauer auf stderr (nur zur Fehlersuche). */
const MESSEN = (aufgaben) => (process.env.PRUEFDIENST_MESSEN ? aufgaben.map((f, i) => async () => { const t = Date.now(); const r = await f(); console.error('aufgabe', i, Date.now() - t, 'ms'); return r; }) : aufgaben);

const NETZFEHLER = new Set(['zeit', 'ETIMEDOUT', 'ECONNRESET', 'EPIPE', 'EHOSTUNREACH', 'ENETUNREACH']);
async function tlsNochmal(ip, host, optionen) {
  const r = await tlsVerbinden(ip, host, optionen);
  return !r.ok && NETZFEHLER.has(r.grund) ? tlsVerbinden(ip, host, optionen) : r;
}

/** Führt Aufgaben mit begrenzter Gleichzeitigkeit aus, Ergebnisse in Eingabereihenfolge. */
async function nacheinander(aufgaben, gleichzeitig) {
  const ergebnisse = new Array(aufgaben.length);
  let naechste = 0;
  const arbeiter = async () => { while (naechste < aufgaben.length) { const i = naechste++; ergebnisse[i] = await aufgaben[i](); } };
  await Promise.all(Array.from({ length: gleichzeitig }, arbeiter));
  return ergebnisse;
}

const CBC = [0xc013, 0xc014, 0xc009, 0xc00a, 0x002f, 0x0035, 0x000a];
const RC4 = [0x0005, 0x0004, 0xc011, 0xc007, 0xc016, 0x0018];
const DES3 = [0x000a, 0xc012, 0xc008, 0x0016, 0x0013, 0xc017];
const OHNE_FS = [0x009c, 0x009d, 0x002f, 0x0035, 0x003c, 0x003d, 0x000a];

// ---------------------------------------------------------------- DNS

/** DNSSEC: Abfrage mit DO-Bit an Quad9; das AD-Bit der Antwort zeigt eine gültige Signaturkette. */
function dnssecAd(host) {
  const id = crypto.randomInt(65536);
  const teile = host.split('.').flatMap((l) => [Buffer.from([l.length]), Buffer.from(l, 'ascii')]);
  const frage = Buffer.concat([
    Buffer.from([id >> 8, id & 255, 0x01, 0x20, 0, 1, 0, 0, 0, 0, 0, 1]), // RD + AD, 1 Frage, 1 Zusatz
    ...teile, Buffer.from([0, 0, 1, 0, 1]),                                // Typ A, Klasse IN
    Buffer.from([0, 0, 41, 0x10, 0, 0, 0, 0x80, 0, 0, 0]),                 // OPT, 4096 Byte, DO-Bit
  ]);
  const versuch = (server) => new Promise((resolve) => {
    const sock = dgram.createSocket('udp4');
    const t = setTimeout(() => { sock.close(); resolve(null); }, 3000);
    sock.on('message', (m) => {
      if (m.readUInt16BE(0) !== id) return;
      clearTimeout(t); sock.close();
      const flags = m.readUInt16BE(2);
      resolve({ ad: Boolean(flags & 0x0020), rcode: flags & 0x0f });
    });
    sock.on('error', () => { clearTimeout(t); try { sock.close(); } catch {} resolve(null); });
    sock.send(frage, 53, server);
  });
  return versuch(QUAD9[0]).then((r) => r ?? versuch(QUAD9[1]));
}

/** CAA gilt auch, wenn er an einer übergeordneten Domain steht (RFC 8659). */
async function caaSuchen(host) {
  const labels = host.split('.');
  for (let i = 0; i < labels.length - 1; i++) {
    const name = labels.slice(i).join('.');
    try {
      const eintraege = await resolver.resolveCaa(name);
      if (eintraege.length) return { name, eintraege };
    } catch (e) { if (!['ENODATA', 'ENOTFOUND'].includes(e.code)) return { fehler: true }; }
  }
  return null;
}

function tcpErreichbar(ip, port = 443) {
  return new Promise((resolve) => {
    const s = net.connect({ host: ip, port });
    const ende = (w) => { s.destroy(); resolve(w); };
    s.setTimeout(4000, () => ende(false));
    s.on('connect', () => ende(true));
    s.on('error', () => ende(false));
  });
}

// ---------------------------------------------------------------- Ruf (Einstufung durch Dritte)
//
// Fließt nicht in die Bewertung ein: Eine Warnung oder eine junge Domain ist keine Frage der Serverkonfiguration.
// Zur Zielwebsite wird hier keine Verbindung aufgebaut.

/** Ungefilterter Quad9-Resolver: Vergleich mit 9.9.9.9 zeigt, ob Quad9 die Domain sperrt. */
const resolverOffen = new Resolver({ timeout: 3000, tries: 2 });
resolverOffen.setServers(['9.9.9.10', '149.112.112.10']);

/** true = Quad9 sperrt (9.9.9.9 meldet NXDOMAIN, 9.9.9.10 löst auf); false = keine Sperre; null = keine Aussage. */
async function quad9Sperre(host) {
  const frage = async (r) => {
    try { await r.resolve4(host); return 'ja'; } catch (e) {
      if (e.code === 'ENOTFOUND') return 'nx';
      if (e.code === 'ENODATA') return 'ja';            // Name existiert, nur ohne A-Eintrag
      return null;
    }
  };
  const [gefiltert, offen] = await Promise.all([frage(resolver), frage(resolverOffen)]);
  if (gefiltert === null || offen === null || offen === 'nx') return null;
  return gefiltert === 'nx';
}

/** Google Web Risk (Lookup API). undefined = nicht eingerichtet, null = keine Aussage. */
async function googleWebRisk(host) {
  const schluessel = process.env.WEBRISK_SCHLUESSEL ?? '';
  if (!schluessel) return undefined;
  const q = new URLSearchParams();
  for (const t of ['MALWARE', 'SOCIAL_ENGINEERING', 'UNWANTED_SOFTWARE']) q.append('threatTypes', t);
  q.set('uri', `https://${host}/`);
  try {
    const r = await fetch(`https://webrisk.googleapis.com/v1/uris:search?${q}`, {
      headers: { 'x-goog-api-key': schluessel }, signal: AbortSignal.timeout(5000),
    });
    if (!r.ok) { console.error('Web Risk antwortet mit', r.status); return null; }
    const d = await r.json();
    if (!d.threat) return { treffer: false };
    return { treffer: true, typen: d.threat.threatTypes ?? [], bis: d.threat.expireTime ?? null };
  } catch { return null; }
}

/** RDAP-Server je Endung laut IANA (einmal am Tag geladen). */
let rdapListe = null;
let rdapStand = 0;
async function rdapServer(tld) {
  if (!rdapListe || Date.now() - rdapStand > 86400000) {
    const r = await fetch('https://data.iana.org/rdap/dns.json', { signal: AbortSignal.timeout(5000) });
    if (!r.ok) throw fehler('rdap');
    const d = await r.json();
    const karte = new Map();
    for (const [endungen, adressen] of d.services ?? []) {
      const url = adressen.find((a) => a.startsWith('https://'));
      if (url) for (const e of endungen) karte.set(e.toLowerCase(), url.endsWith('/') ? url : `${url}/`);
    }
    rdapListe = karte; rdapStand = Date.now();
  }
  return rdapListe.get(tld) ?? null;
}

/** Registrierungsdatum über RDAP. { seit, tage } | { unbekannt } (Registry ohne RDAP oder ohne Datum) | null (Fehler). */
async function domainAlter(host) {
  const labels = host.split('.');
  let basis;
  try { basis = await rdapServer(labels.at(-1)); } catch { return null; }
  if (!basis) return { unbekannt: true };
  // Von der kürzesten möglichen Domain aufwärts (beispiel.at, dann beispiel.co.uk …), höchstens drei Versuche
  for (let i = labels.length - 2, n = 0; i >= 0 && n < 3; i--, n++) {
    const name = labels.slice(i).join('.');
    let r;
    try {
      r = await fetch(`${basis}domain/${name}`, { headers: { accept: 'application/rdap+json', 'user-agent': UA }, signal: AbortSignal.timeout(5000) });
    } catch { return null; }
    if (r.status === 404) continue;
    if (!r.ok) return null;
    const d = await r.json().catch(() => null);
    const datum = d?.events?.find((e) => e.eventAction === 'registration')?.eventDate;
    // Ohne Datum: entweder eine Registry-Zone wie co.uk (dann die nächstlängere versuchen) oder Datum nicht öffentlich
    if (!datum || Number.isNaN(Date.parse(datum))) continue;
    return { name, seit: datum.slice(0, 10), tage: Math.floor((Date.now() - Date.parse(datum)) / 86400000) };
  }
  return { unbekannt: true };
}

/** Junge Domains (unter einem halben Jahr) stufen viele Sicherheitsanbieter als „unbekannt“ ein. */
const JUNG_TAGE = 180;

/** Ruf-Bereich: Google Web Risk (wenn eingerichtet), Quad9-Sperrliste, Domainalter, Verweis auf VirusTotal. */
export async function ruf(host) {
  const [g, q, a] = await Promise.all([googleWebRisk(host), quad9Sperre(host), domainAlter(host)]);
  const pruefungen = [];
  if (g !== undefined) {
    pruefungen.push(p('ruf-google', g === null ? 'na' : g.treffer ? 'fehlt' : 'ok', 'kritisch', g?.treffer ? { typen: g.typen.join(','), bis: g.bis } : {}));
  }
  pruefungen.push(p('ruf-quad9', q === null ? 'na' : q ? 'fehlt' : 'ok', 'kritisch', {}));
  pruefungen.push(p('ruf-alter', !a || a.unbekannt ? 'na' : a.tage >= JUNG_TAGE ? 'ok' : 'fehlt', 'hinweis', a && !a.unbekannt ? { name: a.name, seit: a.seit, tage: a.tage } : { unbekannt: Boolean(a?.unbekannt) }));
  pruefungen.push(p('ruf-weitere', 'info', 'hinweis', { domain: host }));

  const warnung = (g?.treffer === true) || q === true;
  const keineAussage = (g === undefined || g === null) && q === null;
  const urteil = warnung ? 'warnung' : keineAussage ? 'unklar' : a && !a.unbekannt && a.tage < JUNG_TAGE ? 'jung' : 'unauffaellig';
  // Ein Google-Treffer darf nur angezeigt werden, solange er gilt (Web-Risk-Nutzungsregeln)
  return { id: 'ruf', zaehlt: false, urteil, gueltigBis: g?.treffer && g.bis ? g.bis : null, pruefungen };
}

/** Nur der Ruf, ohne Verbindung zur Website (Werkzeug auf /website-pruefen). */
export async function nurRuf(host) {
  await aufloesen(host);
  const b = await ruf(host);
  return { domain: host, geprueft: new Date().toISOString(), art: 'ruf', urteil: b.urteil, gueltigBis: b.gueltigBis, bereiche: [b] };
}

// ---------------------------------------------------------------- Auswertung

const p =(id, status, schwere, werte = {}) => ({ id, status, schwere, werte });
/** Handgebaute Proben: angenommen = fehlt; abgelehnt = ok; keine Antwort (Zeitüberschreitung) = keine Aussage. */
const roh = (...ergebnisse) => (ergebnisse.some((e) => e === true) ? 'fehlt' : ergebnisse.some((e) => e === null) ? 'na' : 'ok');
const kurz = (s, n = 240) => (s && s.length > n ? `${s.slice(0, n)} …` : s);
const kopfWert = (kopf, name) => { const w = kopf[name]; return Array.isArray(w) ? w.join(', ') : w; };

function zertifikat(verbindung, host) {
  const z = verbindung?.zert;
  if (!verbindung?.ok || !z || !z.raw) {
    return ['zert-gueltig', 'zert-name', 'zert-kette', 'zert-laufzeit', 'zert-schluessel']
      .map((id) => p(id, 'fehlt', id === 'zert-gueltig' || id === 'zert-name' ? 'kritisch' : 'mangel', { keineVerbindung: true }));
  }
  const x = new crypto.X509Certificate(z.raw);
  const bis = new Date(x.validTo);
  const ab = new Date(x.validFrom);
  const tage = Math.floor((bis - Date.now()) / 86400000);
  const fz = verbindung.fehlerZert;
  const abgelaufen = Date.now() > bis || Date.now() < ab;
  const selbst = ['DEPTH_ZERO_SELF_SIGNED_CERT', 'SELF_SIGNED_CERT_IN_CHAIN'].includes(fz);
  const ketteFehlt = ['UNABLE_TO_VERIFY_LEAF_SIGNATURE', 'UNABLE_TO_GET_ISSUER_CERT_LOCALLY', 'UNABLE_TO_GET_ISSUER_CERT'].includes(fz);
  const nameFehler = tls.checkServerIdentity(host, z);
  const art = x.publicKey.asymmetricKeyType;
  const det = x.publicKey.asymmetricKeyDetails ?? {};
  const bits = art === 'rsa' || art === 'rsa-pss' ? det.modulusLength : art === 'ec' ? ({ prime256v1: 256, secp384r1: 384, secp521r1: 521 })[det.namedCurve] ?? 0 : art === 'ed25519' ? 256 : art === 'ed448' ? 448 : 0;
  const stark = art === 'rsa' || art === 'rsa-pss' ? bits >= 2048 : bits >= 256;
  const aussteller = (x.issuer.match(/^O=(.*)$/m) || x.issuer.match(/^CN=(.*)$/m) || [])[1] ?? '';
  return [
    p('zert-gueltig', !abgelaufen && !selbst ? 'ok' : 'fehlt', 'kritisch', { aussteller, abgelaufen, selbst }),
    p('zert-name', nameFehler ? 'fehlt' : 'ok', 'kritisch', { namen: kurz((z.subjectaltname ?? '').replace(/DNS:/g, ''), 160) }),
    p('zert-kette', ketteFehlt ? 'fehlt' : 'ok', 'mangel', {}),
    p('zert-laufzeit', tage >= 14 ? 'ok' : 'fehlt', 'mangel', { tage, bis: bis.toISOString().slice(0, 10), abgelaufen: tage < 0 }),
    p('zert-schluessel', stark ? 'ok' : 'fehlt', 'mangel', { art: art === 'ec' ? `ECDSA ${det.namedCurve ?? ''}`.trim() : art?.toUpperCase(), bits }),
  ];
}

function sicherheitsKopf(kopf) {
  const csp = kopfWert(kopf, 'content-security-policy');
  const cspRo = kopfWert(kopf, 'content-security-policy-report-only');
  const xcto = kopfWert(kopf, 'x-content-type-options');
  const xfo = kopfWert(kopf, 'x-frame-options');
  const ref = kopfWert(kopf, 'referrer-policy');
  const perm = kopfWert(kopf, 'permissions-policy');
  const frameAncestors = csp && /frame-ancestors/i.test(csp);
  const cookies = [].concat(kopf['set-cookie'] ?? []);
  const ohneSecure = cookies.filter((c) => !/;\s*secure\b/i.test(c)).map((c) => c.split('=')[0].trim());
  const ohneSameSite = cookies.filter((c) => !/;\s*samesite=/i.test(c)).map((c) => c.split('=')[0].trim());
  const server = kopfWert(kopf, 'server');
  const powered = kopfWert(kopf, 'x-powered-by');
  const aspnet = kopfWert(kopf, 'x-aspnet-version') ?? kopfWert(kopf, 'x-aspnetmvc-version');
  const verraten = [server && /\d/.test(server) ? `Server: ${server}` : null, powered ? `X-Powered-By: ${powered}` : null, aspnet ? `X-AspNet-Version: ${aspnet}` : null].filter(Boolean);
  return [
    p('csp', csp ? 'ok' : 'fehlt', 'mangel', { wert: kurz(csp ?? cspRo), nurBericht: !csp && Boolean(cspRo) }),
    p('xcto', /nosniff/i.test(xcto ?? '') ? 'ok' : 'fehlt', 'mangel', { wert: xcto }),
    p('einbettung', frameAncestors || /^(deny|sameorigin)$/i.test((xfo ?? '').trim()) ? 'ok' : 'fehlt', 'mangel', { wert: frameAncestors ? 'CSP frame-ancestors' : xfo }),
    p('referrer', ref && !/unsafe-url/i.test(ref) ? 'ok' : 'fehlt', 'hinweis', { wert: ref }),
    p('permissions', perm ? 'ok' : 'fehlt', 'hinweis', { wert: kurz(perm, 160) }),
    p('cookies', ohneSecure.length ? 'fehlt' : 'ok', 'mangel', { anzahl: cookies.length, ohneSecure: ohneSecure.join(', '), ohneSameSite: ohneSameSite.join(', ') }),
    p('versionen', verraten.length ? 'fehlt' : 'ok', 'hinweis', { wert: kurz(verraten.join(' · '), 160) }),
  ];
}

function securityTxt(r) {
  if (!r || r.status !== 200 || !/text\/plain/i.test(r.kopf['content-type'] ?? '')) return p('securitytxt', 'fehlt', 'hinweis', { vorhanden: false });
  const text = r.text ?? '';
  const kontakt = /^contact:\s*\S+/im.test(text);
  const ablauf = text.match(/^expires:\s*(\S+)/im);
  const gueltig = ablauf && !Number.isNaN(Date.parse(ablauf[1])) && Date.parse(ablauf[1]) > Date.now();
  return p('securitytxt', kontakt && gueltig ? 'ok' : 'fehlt', 'hinweis', { vorhanden: true, kontakt, ablauf: ablauf ? ablauf[1].slice(0, 10) : null, abgelaufen: Boolean(ablauf && !gueltig) });
}

/** Gesamtprüfung. Wirft mit code nicht-aufloesbar | gesperrt | nicht-erreichbar. */
export async function pruefen(host) {
  const adressen = await aufloesen(host);
  const v4 = adressen.find((a) => a.family === 4)?.address;
  const ip = v4 ?? adressen[0].address;

  // Höchstens drei Verbindungen gleichzeitig – manche Server verwerfen sonst parallele Handshakes.
  // Netzfehler (nicht: Ablehnung durch den Server) werden einmal wiederholt.
  const [t13, t12, mlkem, wieBrowser, tls10, tls11, rc4, des3, ohneFs] = await nacheinander(MESSEN([
    () => tlsNochmal(ip, host, { minVersion: 'TLSv1.3' }),
    () => tlsNochmal(ip, host, { minVersion: 'TLSv1.2', maxVersion: 'TLSv1.2' }),
    () => tlsNochmal(ip, host, { minVersion: 'TLSv1.3', ecdhCurve: 'X25519MLKEM768' }),
    // Wie Chrome/Firefox: hybrides Verfahren zuerst, X25519 als Ausweich, Schlüsselanteile für beide
    () => tlsNochmal(ip, host, { minVersion: 'TLSv1.3', ecdhCurve: '*X25519MLKEM768/*X25519:secp256r1:secp384r1' }),
    () => nimmtAn(ip, host, 0x0301, CBC),
    () => nimmtAn(ip, host, 0x0302, CBC),
    () => nimmtAn(ip, host, 0x0303, RC4),
    () => nimmtAn(ip, host, 0x0303, DES3),
    () => nimmtAn(ip, host, 0x0303, OHNE_FS),
  ]), 3);

  const https443 = t13.ok || t12.ok;
  const [httpWeg, httpsWeg, sectxt, ad, caa, aaaa, rufBereich] = await Promise.all([
    folgen(`http://${host}/`).catch((e) => ({ fehler: e.code })),
    https443 ? folgen(`https://${host}/`).catch((e) => ({ fehler: e.code })) : { fehler: 'keine-verbindung' },
    https443 ? abrufen(`https://${host}/.well-known/security.txt`, { text: true }).catch(() => null) : null,
    dnssecAd(host),
    caaSuchen(host),
    resolver.resolve6(host).catch(() => []),
    ruf(host).catch(() => null),
  ]);
  if (!https443 && httpWeg.fehler) throw fehler('nicht-erreichbar');
  const v6 = aaaa.find((a) => !gesperrt(a));
  const v6erreichbar = v6 ? await tcpErreichbar(v6) : false;

  const bereiche = [];

  // Quantensicherheit
  // Ältere Node-Fassungen melden bei hybriden Gruppen keinen Namen, neuere „X25519MLKEM768“
  const gruppe = wieBrowser.schluessel?.name;
  const browserHybrid = wieBrowser.ok && wieBrowser.protokoll === 'TLSv1.3' && (!gruppe || /mlkem/i.test(gruppe));
  const sigAlg = (t13.ok ? t13 : t12).zert?.raw ? new crypto.X509Certificate((t13.ok ? t13 : t12).zert.raw) : null;
  bereiche.push({ id: 'pqc', pruefungen: [
    p('pqc-mlkem', mlkem.ok ? 'ok' : 'fehlt', 'mangel', {}),
    p('pqc-vorrang', mlkem.ok ? (browserHybrid ? 'ok' : 'fehlt') : 'na', 'hinweis', { gruppe: gruppe ?? null }),
    p('pqc-signatur', 'info', 'hinweis', { wert: sigSchreiben(sigAlg) }),
  ] });

  // Verschlüsselung
  bereiche.push({ id: 'tls', pruefungen: [
    p('tls13', t13.ok ? 'ok' : 'fehlt', 'mangel', {}),
    p('tls12', 'info', 'hinweis', { an: t12.ok, verfahren: t12.ok ? t12.verfahren : null }),
    p('tls10', roh(tls10), 'mangel', {}),
    p('tls11', roh(tls11), 'mangel', {}),
    p('schwach', roh(rc4, des3), 'kritisch', { verfahren: [rc4 === true && 'RC4', des3 === true && '3DES'].filter(Boolean).join(', ') }),
    p('fs', roh(ohneFs), 'hinweis', {}),
  ] });

  // Zertifikat
  bereiche.push({ id: 'zert', pruefungen: zertifikat(t13.ok ? t13 : t12, host) });

  // HTTPS-Pflicht
  const httpEnde = httpWeg.ende?.url ?? (httpWeg.kette ? httpWeg.kette.at(-1).url : null);
  const leitetUm = Boolean(httpWeg.kette && httpWeg.kette.length > 1 && httpEnde?.startsWith('https://'));
  // HSTS gehört auf die erste HTTPS-Antwort der eingegebenen Domain (auch wenn sie weiterleitet)
  const hsts = httpsWeg.kette ? kopfWert(httpsWeg.kette[0].kopf, 'strict-transport-security') : null;
  const maxAge = Number((hsts ?? '').match(/max-age=["']?(\d+)/i)?.[1] ?? 0);
  bereiche.push({ id: 'https', pruefungen: [
    // Port 80 gar nicht offen (Verbindung abgelehnt) ist ebenso in Ordnung wie eine Umleitung auf HTTPS
    p('http-umleitung', leitetUm || (httpWeg.fehler === 'ECONNREFUSED' && https443) ? 'ok' : 'fehlt', 'kritisch', { ziel: leitetUm ? kurz(httpEnde, 120) : null, nurHttps: httpWeg.fehler === 'ECONNREFUSED', keineAntwort: Boolean(httpWeg.fehler && httpWeg.fehler !== 'ECONNREFUSED') }),
    p('hsts', maxAge >= 15552000 ? 'ok' : 'fehlt', 'mangel', { wert: kurz(hsts, 160), tage: Math.floor(maxAge / 86400) }),
  ] });

  // Sicherheits-Header (Antwort der Startseite nach allen Weiterleitungen)
  bereiche.push({ id: 'kopf', pruefungen: httpsWeg.ende ? sicherheitsKopf(httpsWeg.ende.kopf) : sicherheitsKopf({}) , startseite: httpsWeg.ende ? kurz(httpsWeg.ende.url, 120) : null, status: httpsWeg.ende?.status ?? null });

  // Weiteres
  bereiche.push({ id: 'weiteres', pruefungen: [
    p('ipv6', v6 && v6erreichbar ? 'ok' : 'fehlt', 'hinweis', { eintrag: Boolean(v6), erreichbar: v6erreichbar }),
    p('dnssec', ad?.ad ? 'ok' : 'fehlt', 'hinweis', { unklar: ad === null }),
    p('caa', caa && !caa.fehler ? 'ok' : 'fehlt', 'hinweis', caa && !caa.fehler ? { name: caa.name, wert: kurz(caa.eintraege.map((e) => e.issue ?? e.issuewild ?? e.iodef ?? '').filter(Boolean).join(', '), 120) } : {}),
    securityTxt(sectxt),
  ] });

  // Ruf (Einstufung durch Dritte) – wird angezeigt, zählt aber nicht zur Bewertung
  if (rufBereich) bereiche.push(rufBereich);

  // Bewertung: jede bewertete Prüfung zählt gleich; ein kritischer Fehler bestimmt das Urteil
  const alle = bereiche.filter((b) => b.zaehlt !== false).flatMap((b) => b.pruefungen);
  const bewertet = alle.filter((x) => x.status === 'ok' || x.status === 'fehlt');
  const erfuellt = bewertet.filter((x) => x.status === 'ok').length;
  const kritisch = bewertet.some((x) => x.status === 'fehlt' && x.schwere === 'kritisch');
  const anteil = erfuellt / bewertet.length;
  const urteil = kritisch ? 'kritisch' : anteil >= 0.85 ? 'gut' : anteil >= 0.65 ? 'solide' : 'schwach';

  return { domain: host, geprueft: new Date().toISOString(), urteil, erfuellt, gesamt: bewertet.length, pqc: mlkem.ok, gueltigBis: rufBereich?.gueltigBis ?? null, bereiche };
}

function sigSchreiben(x) {
  if (!x) return null;
  const s = String(x.signatureAlgorithm ?? '');
  if (/ecdsa/i.test(s)) return `ECDSA (${s.replace(/^ecdsa-with-/i, '')})`;
  if (/rsassa-pss|pss/i.test(s)) return 'RSA-PSS';
  if (/rsa/i.test(s)) return `RSA (${s.replace(/withRSAEncryption/i, '').toUpperCase()})`;
  if (/ed25519|ed448/i.test(s)) return s.toUpperCase();
  return s || null;
}
