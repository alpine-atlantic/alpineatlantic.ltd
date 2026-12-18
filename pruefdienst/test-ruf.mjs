// Aufruf: node test-ruf.mjs domain …  – druckt nur die Ruf-Abfrage als JSON (ohne Dienst)
import { normalisieren, nurRuf } from './pruefungen.mjs';
for (const eingabe of process.argv.slice(2)) {
  const h = normalisieren(eingabe);
  const t = Date.now();
  try { const r = await nurRuf(h); console.log(JSON.stringify({ ...r, ms: Date.now() - t })); }
  catch (e) { console.log(eingabe, '→', h, 'Fehler', e.code ?? e.message); }
}
