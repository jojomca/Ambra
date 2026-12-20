# Ambra

Kleine Siege an schweren Tagen. Eine Website für Menschen mit Depression: winzige Tages- und Wochenaufgaben nach dem Prinzip der Verhaltensaktivierung, Punkte und Belohnungen ohne Druck, kurze Erklärungen zur Depression und ein KI-Chat zum Reden.

- `public/` statische Seite (HTML, CSS, JS) als installierbare Web-App (Manifest und Service Worker). Alle persönlichen Daten bleiben im Browser (localStorage): Aufgaben, Punkte, Tagebuch, Verlauf. Sicherung als Datei unter „Mehr“.
- `src/index.js` Cloudflare Worker. Liefert die Seite aus und stellt `/api/share` bereit: einen Link für eine vertraute Person, gespeichert in einem Durable Object (`ShareBox`). Geteilt wird nur, was abgehakt wurde, die Wochentage mit Sieg und die Wochenziele. Der Chat über `/api/chat` ist fertig, aber in der Oberfläche abgeschaltet.
- `DESIGN.md` und `design-system/` Design-Regeln (UI UX Pro Max, Impeccable, Hallmark).
- `wrangler.jsonc` Konfiguration. Der `name` muss mit dem Worker-Namen in Cloudflare übereinstimmen.

Für den Chat braucht der Worker später das Secret `ANTHROPIC_API_KEY`.

Ambra ersetzt keine Therapie. Krisenhilfe in Deutschland: Telefonseelsorge 0800 111 0 111 oder 0800 111 0 222, Notruf 112.

## Punktesystem

Punkte nach Aufwand: kleine Aufgaben 5, mittlere 10, größere 15, große Schritte 25 bis 30, Bewegung und Kochen 20, Freude-Aufgaben nur 5. Höchstens 80 Punkte pro Tag aus Aufgaben. Wochenziele 20, alle zusammen 30. Sticker bringen keine Punkte, nur ein volles Kapitel gibt einen unangekündigten Bonus (50, 75, 100). Belohnungen kosten 50, 120, 300 und 600. Grundlage: Deci, Koestner und Ryan (1999) zu Belohnungen und innerer Motivation, Six u. a. (2021) zu Gamification in Apps gegen Depression.

Die Schriften in public/fonts stehen unter der SIL Open Font License 1.1 (Schibsted Grotesk, Atkinson Hyperlegible Next).
