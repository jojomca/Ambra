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

// ---------- Teilen mit einer vertrauten Person ----------
// Jeder geteilte Link ist ein eigenes Durable Object. Gespeichert wird nur die kleine
// Zusammenfassung, die die Person selbst schickt (was geschafft wurde), plus Herzen.

const MAX_SUMMARY = 4000;
const randomId = (len) => {
  const abc = "abcdefghijkmnpqrstuvwxyz23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(len));
  return Array.from(bytes, (b) => abc[b % abc.length]).join("");
};

const SHARE_TTL = 60 * 24 * 60 * 60 * 1000; // 60 Tage ohne Aktualisierung, dann wird alles gelöscht

export class ShareBox {
  constructor(state) { this.storage = state.storage; }

  async alarm() { await this.storage.deleteAll(); }

  async fetch(request) {
    const url = new URL(request.url);
    const op = url.searchParams.get("op");
    const data = (await this.storage.get("data")) || null;

    if (op === "create") {
      const { key } = await request.json();
      await this.storage.put("data", { key, summary: null, hearts: [], rewards: [], created: Date.now() });
      await this.storage.setAlarm(Date.now() + SHARE_TTL);
      return json({ ok: true });
    }
    if (!data) return json({ error: "Diesen Link gibt es nicht mehr." }, 404);

    if (op === "update" || op === "delete") {
      if (request.headers.get("x-share-key") !== data.key) return json({ error: "Nicht erlaubt." }, 403);
      if (op === "delete") { await this.storage.deleteAll(); return json({ ok: true }); }
      const text = await request.text();
      if (text.length > MAX_SUMMARY) return json({ error: "Zu groß." }, 413);
      let summary; try { summary = JSON.parse(text); } catch { return json({ error: "Ungültig." }, 400); }
      data.summary = { ...summary, updatedAt: Date.now() };
      await this.storage.put("data", data);
      await this.storage.setAlarm(Date.now() + SHARE_TTL);
      return json({ ok: true });
    }
    if (op === "reward") {
      let body = {}; try { body = await request.json(); } catch {}
      const name = typeof body.name === "string" ? body.name.trim().slice(0, 60) : "";
      const from = typeof body.from === "string" ? body.from.trim().slice(0, 30) : "";
      const cost = Math.round(Number(body.cost));
      if (!name || !(cost >= 10 && cost <= 5000)) return json({ error: "Bitte Name und Punkte angeben." }, 400);
      data.rewards = data.rewards || [];
      data.rewards.push({ id: "p-" + randomId(8), name, from, cost, at: Date.now() });
      data.rewards = data.rewards.slice(-30);
      await this.storage.put("data", data);
      return json({ ok: true });
    }
    if (op === "heart") {
      let body = {}; try { body = await request.json(); } catch {}
      const msg = typeof body.msg === "string" ? body.msg.trim().slice(0, 140) : "";
      data.hearts.push({ at: Date.now(), msg });
      data.hearts = data.hearts.slice(-50);
      await this.storage.put("data", data);
      return json({ ok: true });
    }
    // lesen
    return json({ summary: data.summary, hearts: data.hearts.slice(-20), rewards: (data.rewards || []).slice(-30) });
  }
}

// ---------- Gemeinsam anfangen ----------
// Zählt anonym, wie viele Menschen in den letzten 10 Minuten „Gemeinsam anfangen“ gedrückt haben.
// Gespeichert werden nur Zeitstempel, keine Kennungen.
export class Together {
  constructor(state) { this.storage = state.storage; }
  async fetch(request) {
    const now = Date.now();
    let list = ((await this.storage.get("t")) || []).filter((t) => now - t < 10 * 60 * 1000);
    if (request.method === "POST") { list.push(now); list = list.slice(-500); }
    await this.storage.put("t", list);
    return json({ count: list.length });
  }
}

async function handleTogether(request, env) {
  if (!env.TOGETHER) return json({ count: 0 });
  if (request.method === "POST" && env.SHARE_LIMITER) {
    const ip = request.headers.get("cf-connecting-ip") || "unknown";
    const { success } = await env.SHARE_LIMITER.limit({ key: ip });
    if (!success) return json({ error: "Zu viele Anfragen." }, 429);
  }
  const stub = env.TOGETHER.get(env.TOGETHER.idFromName("global"));
  return stub.fetch("https://together/", { method: request.method === "POST" ? "POST" : "GET" });
}

async function handleShare(request, env, url) {
  if (!env.SHARES) return json({ error: "Teilen ist noch nicht eingerichtet." }, 503);
  if (env.SHARE_LIMITER) {
    const ip = request.headers.get("cf-connecting-ip") || "unknown";
    const { success } = await env.SHARE_LIMITER.limit({ key: ip });
    if (!success) return json({ error: "Zu viele Anfragen. Bitte kurz warten." }, 429);
  }
  const parts = url.pathname.split("/").filter(Boolean); // api, share, id?, heart?
  const id = parts[2];
  if (!id) {
    if (request.method !== "POST") return json({ error: "Nur POST." }, 405);
    const newId = randomId(10), key = randomId(24);
    const stub = env.SHARES.get(env.SHARES.idFromName(newId));
    await stub.fetch("https://share/?op=create", { method: "POST", body: JSON.stringify({ key }) });
    return json({ id: newId, key });
  }
  if (!/^[a-z0-9]{10}$/.test(id)) return json({ error: "Ungültiger Link." }, 400);
  const stub = env.SHARES.get(env.SHARES.idFromName(id));
  const fwd = (op, init = {}) => stub.fetch(`https://share/?op=${op}`, init);
  if ((parts[3] === "heart" || parts[3] === "reward") && request.method === "POST") {
    return fwd(parts[3], { method: "POST", body: await request.text() });
  }
  if (request.method === "GET") return fwd("read");
  const key = request.headers.get("x-share-key") || "";
  if (request.method === "PUT") return fwd("update", { method: "PUT", headers: { "x-share-key": key }, body: await request.text() });
  if (request.method === "DELETE") return fwd("delete", { method: "DELETE", headers: { "x-share-key": key } });
  return json({ error: "Nicht unterstützt." }, 405);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/chat") return handleChat(request, env);
    if (url.pathname === "/api/together") return handleTogether(request, env);
    if (url.pathname === "/api/share" || url.pathname.startsWith("/api/share/")) {
      const origin = request.headers.get("origin");
      if (request.method !== "GET" && origin && new URL(origin).host !== url.host) return json({ error: "Nicht erlaubt." }, 403);
      return handleShare(request, env, url);
    }
    return env.ASSETS.fetch(request);
  },
};
