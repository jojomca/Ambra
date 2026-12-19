# Design-Regeln für Ambra

Grundlage ist der UI/UX-Pro-Max-Skill: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
Das daraus erzeugte Designsystem liegt in `design-system/ambra/MASTER.md` (mit `tokens.css` und `tokens.json`). Bei jeder Designänderung zuerst dort nachlesen.

Kurz gefasst:
- Ruhig statt laut: Lavendel (#7C3AED, #EDE9FE) und Wellness-Grün (#047857, #D1FAE5) auf #FAF5FF, Text #2E1065.
- Schrift: Lora für Überschriften, Raleway für Text, mindestens 16px.
- Weiche Schatten, abgerundete Karten, keine grellen Neonfarben, wenig Bewegung, `prefers-reduced-motion` beachten.
- Kontrast mindestens 4.5:1, Touch-Flächen mindestens 44×44px, sichtbarer Fokus, keine Emojis als Icons.
- Nichts Rotes für Unerledigtes, keine Serien, die auf null fallen. Rot nur für den Notruf-Knopf.
