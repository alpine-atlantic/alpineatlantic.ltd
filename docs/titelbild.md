# Titelbild der Startseite

Stand 19.12.2026.

## Herkunft

- Erzeugt mit der Gemini-API am 18.12.2026, Modell `gemini-3.1-flash-image`.
- Anfrage: `POST https://generativelanguage.googleapis.com/v1beta/interactions`, Header `Api-Revision: 2026-05-20`.
- Format: `response_format: {type: "image", aspect_ratio: "16:9", image_size: "2K"}`. Das Ergebnis ist 2752 × 1536 px groß.
- Alle Gemini-Bilder tragen ein unsichtbares SynthID-Wasserzeichen. Auf der Seite steht deshalb unten rechts im Bild „Bild: KI-generiert“.
- Von drei Varianten war eine unbrauchbar: Gemini hatte trotz „no text“ Fantasietext ins Bild geschrieben. Erzeugte Bilder also immer ansehen, bevor sie eingebaut werden.

Prompt (gekürzt): fotorealistische Landschaft, schneebedeckte Alpengipfel direkt am Meer, klarer Himmel. Das untere Drittel ist dunkle, ruhige Wasserfläche für weiße Schrift. Keine Menschen, keine Boote, keine Gebäude, kein Text.

## Dateien

`public/assets/titelbild-alpen-meer.webp` (2400 px), `-1600.webp` und `-960.webp`. Alle mit Pillow erzeugt, WebP mit Qualität 74.

## Einbau

- Daten: `src/data/hero.ts` → `bild`, `bildHinweis`.
- Darstellung: `.hero-buehne` in `public/css/style.css`.
- Das Bild ist dekorativ, der Alt-Text ist deshalb leer.
- Lesbarkeit: Ein Verlauf dunkelt die untere Bildhälfte ab, auf schmalen Bildschirmen schon ab etwa einem Viertel der Höhe.
- Die Überzeile hat im Bild einen dunklen, halbtransparenten Hintergrund.
- Bei einem neuen Bild muss unten links wieder ruhige, dunkle Fläche sein, sonst reicht der Verlauf nicht.
