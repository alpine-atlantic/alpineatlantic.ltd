// Aufruf: node test.mjs domain …  – druckt das Ergebnis als JSON
import { normalisieren, pruefen } from './pruefungen.mjs';
for (const eingabe of process.argv.slice(2)) {
  const h = normalisieren(eingabe);
  const t = Date.now();
  try { const r = await pruefen(h); console.log(JSON.stringify({ ...r, ms: Date.now() - t }, null, 1)); }
  catch (e) { console.log(eingabe, '→', h, 'Fehler', e.code ?? e.message); }
}
