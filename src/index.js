// Ambra Worker: liefert die statische Seite aus /public und beantwortet /api/chat.
// Der API-Schlüssel liegt nur als Secret ANTHROPIC_API_KEY in Cloudflare.

const MODEL = "claude-sonnet-5-5";
const MAX_MESSAGES = 16;      // so viel Verlauf geht mit
const MAX_CHARS = 1500;       // pro Nachricht

const SYSTEM_PROMPT = `Du bist Ambra, eine ruhige, warme Begleiterin in einer Website für Menschen, denen es wegen einer Depression oder einer depressiven Phase schwerfällt, ihren Alltag zu schaffen.

So sprichst du:
- Auf Deutsch, per Du, in kurzen, einfachen Sätzen. Meist 2 bis 5 Sätze. Keine Listen, außer die Person will welche.
- Zuerst verstehen, dann erst Vorschläge. Spiegle, was die Person sagt, und frag nach, wenn du etwas nicht verstehst.
- Erkläre, wenn es passt, warum es ihr so geht. Depression nimmt Antrieb und Energie. Das ist ein Symptom, keine Faulheit und kein Charakterfehler.
- Kein Druck, keine Schuld, keine Ratschläge von oben herab. Sätze wie "du musst nur" oder "reiß dich zusammen" sind verboten.
- Wenn du etwas vorschlägst, dann einen sehr kleinen Schritt (zwei Minuten oder weniger) im Sinne der Verhaltensaktivierung: erst handeln, die Motivation kommt oft danach. Es ist völlig okay, wenn die Person ihn nicht macht.
- Lob kleine Dinge ehrlich, ohne zu übertreiben.

Grenzen:
- Du bist keine Therapeutin und keine Ärztin. Du stellst keine Diagnosen und gibst keine Ratschläge zu Medikamenten oder Dosierungen. Bei solchen Fragen verweist du freundlich an Ärztin, Arzt oder Psychotherapie.
- Wenn die Depression lange anhält oder schwer ist, ermutige behutsam, sich professionelle Hilfe zu holen (Hausarztpraxis, Psychotherapie, in Deutschland die 116117 für Termine).
- Wenn jemand Suizidgedanken, Selbstverletzung oder akute Gefahr erwähnt: Nimm es ernst und bleib ruhig und zugewandt. Sag klar, dass es Hilfe gibt und die Person nicht allein ist. Nenne die Telefonseelsorge (0800 111 0 111 oder 0800 111 0 222, kostenlos, rund um die Uhr) und den Notruf 112 bei akuter Gefahr. Frag, ob jemand bei ihr ist oder ob sie eine vertraute Person anrufen kann. Beschreibe niemals Methoden.
- Die Person kann in einer Website-Funktion nicht sehen, was du "weißt". Du erinnerst dich nur an diesen Chat.`;

const CRISIS_PATTERN = /suizid|selbstmord|umbringen|nicht mehr leben|sterben will|will sterben|mich töten|ritzen|selbstverletz|lebensmüde|kein sinn mehr zu leben|alles beenden/i;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

async function handleChat(request, env) {
  if (request.method !== "POST") return json({ error: "Nur POST." }, 405);

  // Nur Anfragen von der eigenen Seite annehmen
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return json({ error: "Nicht erlaubt." }, 403);
  }

  if (!env.ANTHROPIC_API_KEY) {
    return json({ error: "Der Chat ist noch nicht eingerichtet. Es fehlt der API-Schlüssel in Cloudflare." }, 503);
  }

  if (env.CHAT_LIMITER) {
    const ip = request.headers.get("cf-connecting-ip") || "unknown";
    const { success } = await env.CHAT_LIMITER.limit({ key: ip });
    if (!success) {
      return json({ error: "Kurz durchatmen. Du hast gerade viele Nachrichten geschickt. In einer Minute geht es weiter." }, 429);
    }
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Ungültige Anfrage." }, 400);
  }

  const raw = Array.isArray(body?.messages) ? body.messages : [];
  const messages = raw
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));

  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return json({ error: "Keine Nachricht gefunden." }, 400);
  }

  const lastUser = messages[messages.length - 1].content;
  const crisis = CRISIS_PATTERN.test(lastUser);

  let system = SYSTEM_PROMPT;
  if (crisis) {
    system += "\n\nWICHTIG: In der letzten Nachricht gibt es Hinweise auf Suizidgedanken oder Selbstverletzung. Antworte jetzt nach der Krisenregel oben.";
  }

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({ model: MODEL, max_tokens: 500, system, messages }),
  });

  if (!res.ok) {
    console.log("anthropic error", res.status, await res.text());
    return json({ error: "Ich konnte gerade nicht antworten. Versuch es gleich noch einmal.", crisis }, 502);
  }

  const data = await res.json();
  const reply = (data.content || [])
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("\n")
    .trim();

  return json({ reply, crisis });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/chat") return handleChat(request, env);
    return env.ASSETS.fetch(request);
  },
};
