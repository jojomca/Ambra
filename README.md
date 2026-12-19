# Ambra

Kleine Siege an schweren Tagen. Eine Website für Menschen mit Depression: winzige Tages- und Wochenaufgaben nach dem Prinzip der Verhaltensaktivierung, Punkte und Belohnungen ohne Druck, kurze Erklärungen zur Depression und ein KI-Chat zum Reden.

- `public/` statische Seite (HTML, CSS, JS). Alle Daten bleiben im Browser (localStorage).
- `src/index.js` Cloudflare Worker. Liefert die Seite aus. Der Chat über `/api/chat` ist fertig, aber in der Oberfläche vorerst abgeschaltet. Unter "Reden" steht stattdessen ein Text, den man in Claude oder ChatGPT einfügt.
- `DESIGN.md` und `design-system/` Design-Regeln.
- `wrangler.jsonc` Konfiguration. Der `name` muss mit dem Worker-Namen in Cloudflare übereinstimmen.

Für den Chat braucht der Worker das Secret `ANTHROPIC_API_KEY` (Cloudflare, Worker, Settings, Variables and Secrets).

Ambra ersetzt keine Therapie. Krisenhilfe in Deutschland: Telefonseelsorge 0800 111 0 111 oder 0800 111 0 222, Notruf 112.
