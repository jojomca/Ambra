# Design-Regeln für Ambra

Ambra folgt drei offenen Design-Skills. Bei jeder Designänderung zuerst diese Datei lesen.

1. UI UX Pro Max (https://github.com/nextlevelbuilder/ui-ux-pro-max-skill): liefert das Designsystem in `design-system/ambra/MASTER.md` mit `tokens.css` und `tokens.json`.
2. Impeccable (https://github.com/pbakaus/impeccable): Anti-Muster und Handwerk. Prüfen mit `npx impeccable detect <url>`.
3. Hallmark (https://github.com/nutlope/hallmark): die feste Untergrenze („Floor“). Prüfen mit `node skills/hallmark/scripts/sloplint.mjs public/index.html public/style.css`. Ziel: 0 FAIL.

## Marke

- Markenfarbe ist bewusst ein ruhiges Violett (#7C3AED, #EDE9FE, Text #2E1065). Das ist eine Entscheidung des Projekts, kein Zufall. Nie als Verlauf, nie mit Neon oder Cyan kombinieren.
- Erfolg ist Wellness-Grün (#047857, #D1FAE5). Rot nur für den Notruf-Knopf und Herzen.
- Hintergrund #FAF5FF, Karten fast weiß (#FFFEFF), kein reines Weiß.
- Schrift: Lora für Überschriften, Raleway für Text, mindestens 16px. Vom Projekt so festgelegt.

## Harte Regeln

- Jede Farbe und Schrift läuft über ein Token in `:root`. Keine Farbwerte im HTML oder JavaScript, dort nur `var(--…)`.
- Keine Eyebrows und keine gesperrten Großbuchstaben für Labels, Tags oder Navigation. Labels in normaler Schreibweise, eine Stufe kleiner.
- Keine Verläufe, keine Glows, keine Karte in der Karte, keine Emojis als Icons, nur eigene SVGs.
- Kontrast mindestens 4.5:1 für Text. Touch-Flächen mindestens 44×44px. Sichtbarer Fokus, sofort.
- `transition` nennt Eigenschaften, nie `all`. Nur `transform` und `opacity` animieren. Immer `prefers-reduced-motion` beachten.
- `overflow-x: clip` auf `html` und `body`. Kein horizontales Scrollen von 320 bis 1920px.
- Deaktivierte Knöpfe ändern Fläche, Schrift und Cursor, nicht nur die Deckkraft.
- Typografische Anführungszeichen („ “), keine Gedankenstriche als Satzzeichen.
- Nie erfundene Zahlen, Studien oder Erfahrungsberichte. Jede Aussage zur Wirkung bekommt eine Quelle bei „Verstehen“.

## Ton und Inhalt

- Nichts Rotes für Unerledigtes, keine Serien, die auf null fallen, kein Druck.
- Kleine Aufgaben zählen voll. Eigene Aufgaben werden ermutigt.
- Bewegung sparsam: ein kleiner Moment beim Abhaken, sonst Ruhe.

## Vor jeder Veröffentlichung

- Screenshots bei 390×844 (Handy) und 1280×800 (Desktop) für Heute, Woche, Tagebuch, Punkte, Teilen und die Freundes-Ansicht.
- Hallmark-Lint ohne FAIL.
