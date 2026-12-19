# Ambra

Kleine Siege an schweren Tagen. Eine Website für Menschen mit Depression: winzige Tages- und Wochenaufgaben nach dem Prinzip der Verhaltensaktivierung, Punkte und Belohnungen ohne Druck, kurze Erklärungen zur Depression und ein KI-Chat zum Reden.

- `public/` statische Seite (HTML, CSS, JS) als installierbare Web-App (Manifest und Service Worker). Alle persönlichen Daten bleiben im Browser (localStorage): Aufgaben, Punkte, Tagebuch, Verlauf. Sicherung als Datei unter „Mehr“.
- `src/index.js` Cloudflare Worker. Liefert die Seite aus und stellt `/api/share` bereit: einen Link für eine vertraute Person, gespeichert in einem Durable Object (`ShareBox`). Geteilt wird nur, was abgehakt wurde, die Wochentage mit Sieg und die Wochenziele. Der Chat über `/api/chat` ist fertig, aber in der Oberfläche abgeschaltet.
- `DESIGN.md` und `design-system/` Design-Regeln (UI UX Pro Max, Impeccable, Hallmark).
- `wrangler.jsonc` Konfiguration. Der `name` muss mit dem Worker-Namen in Cloudflare übereinstimmen.

Für den Chat braucht der Worker später das Secret `ANTHROPIC_API_KEY`.

Ambra ersetzt keine Therapie. Krisenhilfe in Deutschland: Telefonseelsorge 0800 111 0 111 oder 0800 111 0 222, Notruf 112.
