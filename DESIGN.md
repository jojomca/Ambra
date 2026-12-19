# Design-Regeln für Ambra

Ambra folgt dem Ambra-Farbsystem (Design-System-Artefakt https://claude.ai/artifact/VEMQzeyRXxC7y3MLxv5Sv8) und vier offenen Design-Quellen. Bei jeder Designänderung zuerst diese Datei lesen.

1. UI UX Pro Max (https://github.com/nextlevelbuilder/ui-ux-pro-max-skill): liefert das Designsystem in `design-system/ambra/MASTER.md` mit `tokens.css` und `tokens.json`.
2. Impeccable (https://github.com/pbakaus/impeccable): Anti-Muster und Handwerk. Prüfen mit `npx impeccable detect <url>`.
3. Hallmark (https://github.com/nutlope/hallmark): die feste Untergrenze („Floor“). Prüfen mit `node skills/hallmark/scripts/sloplint.mjs public/index.html public/style.css`. Ziel: 0 FAIL.
4. Superdesign (https://github.com/superdesigndev): klares 4px-Raster, gut gesetzter Weißraum, klare Hierarchie.

## Marke

- Nur eine Farbfamilie: Violett von violet-50 bis violet-950, Markenfarbe #7C3AED. Unterschiede entstehen über Helligkeit, nicht über Farbton.
- Einzige Ausnahme: Beerenrot #9F1239, nur für den Knopf „Mir geht es gerade sehr schlecht“ und echte Fehler.
- Kein Grün, Gelb, Rosa oder Grau mehr. Erfolg ist violet-800, Hilfstext ist #5B5670.
- Schrift: Schibsted Grotesk (600/700) für Überschriften und Zahlen, Atkinson Hyperlegible Next (400/600) für alles andere. Fließtext 17px, Skala 15, 17, 21, 27, 34, 42.
- Form: Karten 14px, Buttons und Eingaben 10px, Chips 6px. Keine Pillen. Karten flach mit 1px-Rand, Schatten nur für Dialoge.
- Abstände im 4px-Raster.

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
