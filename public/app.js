/* Ambra – alles bleibt auf dem Gerät (localStorage). Nur der Chat geht über /api/chat. */
(() => {
  "use strict";

  // ---------- Daten ----------
  const POOL = [
    // level = ab welcher Kraft die Aufgabe vorgeschlagen wird
    { id: "zaehne", name: "Zähne putzen", hint: "Zählt voll. Wirklich.", tag: "KÖRPER", pts: 10, level: 1 },
    { id: "aufsetzen", name: "Aufsetzen, Füße auf den Boden", hint: "Nur sitzen. Aufstehen ist nicht nötig.", tag: "MORGEN", pts: 10, level: 1 },
    { id: "wasser", name: "Ein Glas Wasser trinken", hint: "Stell es dir ans Bett.", tag: "KÖRPER", pts: 10, level: 1 },
    { id: "licht", name: "Vorhang auf, Licht rein", hint: "Tageslicht hilft dem inneren Takt.", tag: "LICHT", pts: 10, level: 1, outside: true },
    { id: "fenster", name: "Fenster auf, drei tiefe Atemzüge", hint: "Frische Luft, zehn Sekunden.", tag: "LICHT", pts: 10, level: 1, outside: true },
    { id: "lied", name: "Ein Lied hören, das du magst", hint: "Etwas, das früher gutgetan hat.", tag: "FREUDE", pts: 10, level: 1 },
    { id: "emoji", name: "Jemandem ein Emoji schicken", hint: "Kein Text nötig. Ein Herz reicht.", tag: "KONTAKT", pts: 10, level: 1, contact: true },
    { id: "gesicht", name: "Gesicht mit kaltem Wasser waschen", hint: "Eine Minute im Bad.", tag: "KÖRPER", pts: 10, level: 1 },
    { id: "aufstehen", name: "Aus dem Bett aufstehen", hint: "Der schwerste Schritt des Tages. Wenn er klappt, feier ihn.", tag: "MORGEN", pts: 15, level: 2 },
    { id: "duschen", name: "Duschen", hint: "Oder nur Gesicht und Hände. Beides zählt.", tag: "KÖRPER", pts: 15, level: 2 },
    { id: "kleidung", name: "Frische Kleidung anziehen", hint: "Bequem ist völlig okay.", tag: "KÖRPER", pts: 10, level: 2 },
    { id: "essen", name: "Etwas Kleines essen", hint: "Ein Brot, eine Banane, egal was.", tag: "KÖRPER", pts: 10, level: 2 },
    { id: "balkon", name: "Fünf Minuten ans Fenster oder raus", hint: "Einfach nur schauen.", tag: "LICHT", pts: 15, level: 2, outside: true },
    { id: "nachricht", name: "Einer Person kurz schreiben", hint: "\"Hey, denk an dich\" reicht.", tag: "KONTAKT", pts: 15, level: 2, contact: true },
    { id: "flaeche", name: "Zwei Minuten eine Fläche aufräumen", hint: "Nur der Nachttisch. Dann Schluss.", tag: "ZUHAUSE", pts: 10, level: 2 },
    { id: "spaziergang", name: "Zehn Minuten spazieren", hint: "Bewegung an der Luft hat gute Belege gegen Depression.", tag: "BEWEGUNG", pts: 20, level: 3, outside: true },
    { id: "spass", name: "Etwas, das dir früher Spaß gemacht hat", hint: "Fünf Minuten. Spaß muss es noch nicht machen.", tag: "FREUDE", pts: 20, level: 3, fun: true },
    { id: "aufschieben", name: "Fünf Minuten an einer aufgeschobenen Sache", hint: "Danach darfst du ehrlich aufhören.", tag: "MUT", pts: 20, level: 3 },
    { id: "anrufen", name: "Jemanden anrufen", hint: "Auch zwei Minuten sind ein Anruf.", tag: "KONTAKT", pts: 20, level: 3, contact: true },
    { id: "mahlzeit", name: "Eine richtige Mahlzeit", hint: "Gern auch bestellt.", tag: "KÖRPER", pts: 15, level: 3 },
    { id: "schlafzeit", name: "Heute zur gleichen Zeit ins Bett wie gestern", hint: "Ein fester Rhythmus stabilisiert die Stimmung.", tag: "ABEND", pts: 15, level: 3 },
  ];

  const START_SETS = {
    1: ["zaehne"],
    2: ["aufstehen", "zaehne"],
    3: ["aufstehen", "zaehne", "spaziergang"],
  };
  const COUNT = { 1: 2, 2: 4, 3: 5 };
  const ENERGY_NOTE = {
    1: "Heute nur das Allerkleinste. Eine Sache geschafft ist ein ganzer Sieg.",
    2: "Ein paar kleine Schritte. Wenn es zu viel wird, hörst du einfach auf.",
    3: "Heute geht etwas mehr. Schön. Übertreib es trotzdem nicht.",
  };

  const DEFAULT_GOALS = [
    { id: "g-raus", name: "Drei Mal kurz raus oder ans Fenster", target: 3 },
    { id: "g-kontakt", name: "Zwei Mal jemandem schreiben", target: 2 },
    { id: "g-spass", name: "Einmal etwas, das früher Spaß gemacht hat", target: 1 },
  ];

  const DEFAULT_REWARDS = [
    { id: "r-snack", name: "Dein Lieblingssnack", desc: "Einfach so, weil du ihn dir verdient hast.", cost: 60, bg: "#FFD23F" },
    { id: "r-serie", name: "Eine Folge ohne schlechtes Gewissen", desc: "Deine Serie, eine Decke, keine Gedanken an To-dos.", cost: 100, bg: "#8FD9B6" },
    { id: "r-kochen", name: "Jemand kocht für dich", desc: "Mach das mit deinem Menschen aus.", cost: 250, bg: "#FFFFFF" },
    { id: "r-ausflug", name: "Ein kleiner Ausflug, du wählst", desc: "Café, Park, Museum. Was dir guttut.", cost: 500, bg: "#C9B8FF" },
  ];

  const STICKERS = [
    { id: "first", label: "Erster<br>Haken", shape: "s-circle", bg: "#FFD23F", hint: "1 Aufgabe", test: (s) => s.totalDone >= 1 },
    { id: "teeth", label: "Zähne<br>geputzt", shape: "s-round", bg: "#8FD9B6", hint: "Zähneputzen abhaken", test: (s) => s.flags.zaehne },
    { id: "up", label: "Aufge-<br>standen", shape: "s-blob", bg: "#F0502F", hint: "Aufstehen abhaken", test: (s) => s.flags.aufstehen },
    { id: "light", label: "Licht<br>getankt", shape: "s-circle", bg: "#FFD23F", hint: "Eine Licht-Aufgabe", test: (s) => s.flags.outside },
    { id: "contact", label: "Nicht<br>allein", shape: "s-round", bg: "#C9B8FF", hint: "Jemandem schreiben", test: (s) => s.flags.contact },
    { id: "d3", label: "3 Tage<br>mit Sieg", shape: "s-blob", bg: "#8FD9B6", hint: "3 Tage insgesamt", test: (s) => countWinDays(s) >= 3 },
    { id: "t10", label: "10<br>Haken", shape: "s-circle", bg: "#F0502F", hint: "10 Aufgaben", test: (s) => s.totalDone >= 10 },
    { id: "talk", label: "Darüber<br>geredet", shape: "s-round", bg: "#FFFFFF", hint: "Im Chat schreiben", test: (s) => s.flags.talk },
    { id: "goal", label: "Erstes<br>Wochenziel", shape: "s-blob", bg: "#C9B8FF", hint: "1 Wochenziel", test: (s) => s.flags.goal },
    { id: "d7", label: "7 Tage<br>mit Sieg", shape: "s-circle", bg: "#FFD23F", hint: "7 Tage insgesamt", test: (s) => countWinDays(s) >= 7 },
    { id: "t50", label: "50<br>Haken", shape: "s-round", bg: "#8FD9B6", hint: "50 Aufgaben", test: (s) => s.totalDone >= 50 },
    { id: "d30", label: "30 Tage<br>mit Sieg", shape: "s-blob", bg: "#F0502F", hint: "30 Tage insgesamt", test: (s) => countWinDays(s) >= 30 },
  ];

  const PRAISE = [
    "Geschafft. Das zählt.",
    "Ein kleiner Sieg. Gut gemacht.",
    "Das war nicht nichts. Das war etwas.",
    "Schritt für Schritt. Genau so.",
    "Stark. Wirklich.",
    "Du hast etwas für dich getan.",
  ];

  // ---------- Zustand ----------
  const KEY = "ambra-v1";
  let S = load();

  function load() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch {}
    s = s || {};
    s.points ??= 0;
    s.totalDone ??= 0;
    s.days ??= {};
    s.flags ??= {};
    s.stickers ??= [];
    s.rewards ??= DEFAULT_REWARDS.map((r) => ({ ...r }));
    s.customGoals ??= [];
    s.customDaily ??= [];
    s.week ??= null;
    return s;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
  }

  // ---------- Datum ----------
  const pad = (n) => String(n).padStart(2, "0");
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  function monday(d = new Date()) {
    const m = new Date(d); m.setHours(12, 0, 0, 0);
    m.setDate(m.getDate() - ((m.getDay() + 6) % 7));
    return m;
  }
  function isoWeek(d = new Date()) {
    const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const n = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - n);
    const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    return Math.ceil(((t - y) / 86400000 + 1) / 7);
  }
  const weekKey = () => dayKey(monday());
  function countWinDays(s) {
    return Object.values(s.days).filter((d) => d.tasks && d.tasks.some((t) => t.done)).length;
  }

  // ---------- Helfer ----------
  const $ = (sel) => document.querySelector(sel);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }
  function addPoints(n) {
    S.points = Math.max(0, S.points + n);
    const pill = $(".points-pill");
    pill.classList.remove("bump"); void pill.offsetWidth; pill.classList.add("bump");
  }
  function shuffle(a) { return a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]); }

  // ---------- Navigation ----------
  const TABS = ["heute", "woche", "belohnungen", "verstehen", "reden"];
  function showTab() {
    const name = TABS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "heute";
    document.querySelectorAll(".tab").forEach((t) => (t.hidden = t.dataset.name !== name));
    document.querySelectorAll("[data-tab]").forEach((a) => {
      const on = a.dataset.tab === name;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", showTab);

  // ---------- Heute ----------
  function today() { return S.days[dayKey()]; }

  function buildTasks(energy) {
    const base = START_SETS[energy].map((id) => POOL.find((p) => p.id === id));
    const custom = S.customDaily.map((c) => ({ ...c }));
    const rest = shuffle(POOL.filter((p) => p.level <= energy && !base.includes(p)));
    // eine Aufgabe aus jedem Bereich bevorzugen
    const picked = [...base];
    for (const p of rest) {
      if (picked.length >= COUNT[energy]) break;
      if (!picked.some((x) => x.tag === p.tag)) picked.push(p);
    }
    for (const p of rest) {
      if (picked.length >= COUNT[energy]) break;
      if (!picked.includes(p)) picked.push(p);
    }
    return [...picked, ...custom].map((p) => ({ ...p, done: false }));
  }

  function setEnergy(level) {
    const d = today();
    if (d && d.tasks) {
      // erledigte Aufgaben bleiben, offene werden neu gewählt
      const kept = d.tasks.filter((t) => t.done);
      const fresh = buildTasks(level).filter((t) => !kept.some((k) => k.id === t.id));
      const wanted = Math.max(COUNT[level] - kept.length, level === 1 ? 1 : 2);
      d.tasks = [...kept, ...fresh.slice(0, wanted)];
      d.energy = level;
    } else {
      S.days[dayKey()] = { energy: level, tasks: buildTasks(level) };
    }
    save(); renderToday();
  }

  function toggleTask(id) {
    const d = today(); const t = d.tasks.find((x) => x.id === id);
    t.done = !t.done;
    if (t.done) {
      addPoints(t.pts); S.totalDone++;
      if (["zaehne", "aufstehen"].includes(t.id)) S.flags[t.id] = true;
      if (t.outside) { S.flags.outside = true; bumpGoal("g-raus"); }
      if (t.contact) { S.flags.contact = true; bumpGoal("g-kontakt"); }
      if (t.fun) bumpGoal("g-spass");
      toast(PRAISE[Math.floor(Math.random() * PRAISE.length)] + ` +${t.pts}`);
    } else {
      addPoints(-t.pts); S.totalDone = Math.max(0, S.totalDone - 1);
    }
    save(); checkStickers(); renderAll();
    const el = document.querySelector(`[data-task="${id}"]`);
    if (el && t.done) { el.classList.add("pop"); }
  }

  function moreTask() {
    const d = today(); if (!d) return;
    const options = shuffle(POOL.filter((p) => p.level <= Math.max(d.energy, 2) && !d.tasks.some((t) => t.id === p.id)));
    if (!options.length) { toast("Für heute ist alles da. Das reicht völlig."); return; }
    d.tasks.push({ ...options[0], done: false });
    save(); renderToday();
  }

  function renderToday() {
    const now = new Date();
    $("#today-date").textContent = now.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" });
    const h = now.getHours();
    const hello = h < 5 ? "Hallo, Nachteule." : h < 11 ? "Guten Morgen." : h < 18 ? "Hallo." : "Guten Abend.";
    $("#greeting").innerHTML = `${hello}<br>Heute zählt jeder <mark>kleine Sieg.</mark>`;

    const d = today();
    $("#checkin").hidden = !!d;
    document.querySelector(".tasks-card").hidden = !d;
    if (!d) return;

    $("#energy-note").textContent = ENERGY_NOTE[d.energy];
    const done = d.tasks.filter((t) => t.done).length;
    $("#task-count").textContent = `${done} geschafft`;
    $("#day-bar").style.width = d.tasks.length ? Math.round((done / d.tasks.length) * 100) + "%" : "0%";

    $("#task-list").innerHTML = d.tasks.map((t) => `
      <li><button class="task ${t.done ? "done" : ""}" data-task="${esc(t.id)}" aria-pressed="${t.done}">
        <span class="box">${t.done ? '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><polyline points="3,9.5 7.5,14 15,4.5" fill="none" stroke="#FFD23F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ""}</span>
        <span class="txt"><span class="name">${esc(t.name)}</span>${t.hint ? `<span class="hint">${esc(t.hint)}</span>` : ""}</span>
        <span class="tag">${esc(t.tag)}</span>
        <span class="pts">+${t.pts}</span>
      </button></li>`).join("");
  }

  function renderWeekCard() {
    const mon = monday(); const names = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
    let wins = 0;
    $("#week-dots").innerHTML = names.map((n, i) => {
      const d = new Date(mon); d.setDate(mon.getDate() + i);
      const k = dayKey(d); const day = S.days[k];
      const on = day && day.tasks && day.tasks.some((t) => t.done);
      if (on) wins++;
      const isToday = k === dayKey();
      return `<div class="wd ${on ? "on" : ""} ${isToday ? "today" : ""}"><span></span>${n}</div>`;
    }).join("");
    $("#days-count").textContent = wins;
    $("#week-note").textContent = wins === 0
      ? "Noch nichts diese Woche? Völlig okay. Ein einziger Haken reicht für den ersten Punkt."
      : "Kein Tag geht verloren. Jeder Tag mit einem Haken zählt, egal wann.";
  }

  // ---------- Woche ----------
  function ensureWeek() {
    const wk = weekKey();
    if (!S.week || S.week.key !== wk) {
      const goals = [...DEFAULT_GOALS, ...S.customGoals].map((g) => ({ ...g, count: 0, rewarded: false }));
      S.week = { key: wk, goals, allBonus: false };
      save();
    }
  }
  function bumpGoal(id, delta = 1) {
    ensureWeek();
    const g = S.week.goals.find((x) => x.id === id); if (!g) return;
    const before = g.count;
    g.count = Math.max(0, Math.min(g.target, g.count + delta));
    if (g.count === g.target && before < g.target && !g.rewarded) {
      g.rewarded = true; addPoints(50); S.flags.goal = true;
      toast(`Wochenziel geschafft: ${g.name}. +50`);
    }
    if (!S.week.allBonus && S.week.goals.every((x) => x.count >= x.target)) {
      S.week.allBonus = true; addPoints(100);
      setTimeout(() => toast("Alle Wochenziele geschafft. +100 Bonus"), 2700);
    }
    save();
  }
  function renderWeek() {
    ensureWeek();
    $("#kw").textContent = "KW " + isoWeek();
    $("#week-goals").innerHTML = S.week.goals.map((g) => `
      <div class="goal">
        <div class="goal-top"><span>${esc(g.name)}</span><span class="mono">${g.count}/${g.target}</span></div>
        <div class="bar"><div class="bar-fill" style="width:${Math.round((g.count / g.target) * 100)}%"></div></div>
        <div class="goal-btns">
          <button class="btn" data-goal="${esc(g.id)}" data-d="1" ${g.count >= g.target ? "disabled" : ""}>${g.count >= g.target ? "Geschafft" : "+1 geschafft"}</button>
          ${g.count > 0 ? `<button class="btn ghost" data-goal="${esc(g.id)}" data-d="-1">zurück</button>` : ""}
        </div>
      </div>`).join("");
    $("#week-bonus").textContent = S.week.allBonus
      ? "Alle geschafft. Was für eine Woche."
      : "Jedes Ziel bringt +50, alle zusammen noch +100 obendrauf.";
  }

  // ---------- Belohnungen ----------
  function renderRewards() {
    const next = S.rewards.filter((r) => r.cost > S.points).sort((a, b) => a.cost - b.cost)[0];
    $("#next-label").textContent = next ? `Noch ${next.cost - S.points} Punkte bis: ${next.name}` : "Du kannst gerade alles einlösen.";
    $("#next-bar").style.width = next ? Math.min(100, Math.round((S.points / next.cost) * 100)) + "%" : "100%";
    $("#reward-grid").innerHTML = S.rewards.map((r) => {
      const ok = S.points >= r.cost;
      return `<article class="reward" style="background:${esc(r.bg || "#fff")}">
        <div class="cost"><b>${r.cost}</b><span style="font-size:12px;letter-spacing:.12em">PUNKTE</span></div>
        <h3>${esc(r.name)}</h3>
        <p>${esc(r.desc || "")}</p>
        <button class="btn ${ok ? "ready" : "locked"}" data-reward="${esc(r.id)}" ${ok ? "" : "disabled"}>${ok ? "Einlösen" : `Noch ${r.cost - S.points} Punkte`}</button>
      </article>`;
    }).join("");
  }
  function redeem(id) {
    const r = S.rewards.find((x) => x.id === id);
    if (!r || S.points < r.cost) return;
    addPoints(-r.cost); save(); renderAll();
    toast(`Eingelöst: ${r.name}. Genieß es.`);
  }

  // ---------- Sticker ----------
  function checkStickers() {
    for (const st of STICKERS) {
      if (!S.stickers.includes(st.id) && st.test(S)) {
        S.stickers.push(st.id);
        setTimeout(() => toast(`Neuer Sticker: ${st.label.replace("-<br>", "").replace("<br>", " ")}`), 2800);
      }
    }
    save();
  }
  function renderStickers() {
    $("#sticker-count").textContent = `${S.stickers.length} von ${STICKERS.length}`;
    $("#stickers").innerHTML = STICKERS.map((st, i) => {
      const has = S.stickers.includes(st.id);
      const rot = [-8, 6, -4, 9, -6, 4][i % 6];
      return has
        ? `<div class="sticker ${st.shape}" style="background:${st.bg};transform:rotate(${rot}deg)">${st.label}</div>`
        : `<div class="sticker empty ${st.shape}">${esc(st.hint)}</div>`;
    }).join("");
  }

  // ---------- Verstehen ----------
  const LEARN = [
    { t: "Was ist eine Depression?", s: "Mehr als traurig sein.",
      b: ["Eine Depression ist eine Erkrankung, keine Schwäche und keine Laune. Typisch sind gedrückte Stimmung, wenig Antrieb und das Gefühl, dass nichts mehr Freude macht. Dazu kommen oft Schlafprobleme, Erschöpfung und Konzentrationsprobleme.",
         "Sie betrifft sehr viele Menschen, und sie ist gut behandelbar. Gespräche, Psychotherapie und manchmal Medikamente helfen den meisten Betroffenen."] },
    { t: "Warum \"einfach aufstehen\" nicht einfach ist", s: "Es liegt nicht an dir.",
      b: ["Depression greift genau das an, was man zum Anfangen braucht: Antrieb und Energie. Das Gehirn meldet bei jeder Kleinigkeit, dass sie zu anstrengend ist. Darum fühlt sich Zähneputzen manchmal an wie ein Berg.",
         "Das ist ein Symptom, kein Charakterfehler. Wer an einem schlechten Tag aufsteht, leistet mehr als jemand ohne Depression an einem guten."] },
    { t: "Erst machen, dann kommt die Kraft", s: "Die Idee hinter Ambra.",
      b: ["Die meisten warten auf Motivation, bevor sie etwas tun. Bei Depression kommt diese Motivation oft nicht. Die Verhaltensaktivierung, eine der am besten untersuchten Methoden gegen Depression, dreht das um: Man macht etwas sehr Kleines, und das gute Gefühl kommt danach.",
         "Deshalb sind die Aufgaben hier winzig. Jede erledigte Sache ist ein Beweis gegen den Gedanken \"ich schaffe nichts\"."] },
    { t: "Wenn du dich wie ein Nichtsnutz fühlst", s: "Gedanken sind keine Fakten.",
      b: ["Depression färbt die Gedanken. Sie flüstert Sätze wie \"ich bin nichts wert\" oder \"ich kriege nie etwas hin\". Diese Sätze fühlen sich wahr an, sind aber ein Teil der Krankheit.",
         "Hilfreich ist, sie zu bemerken, ohne ihnen zu glauben: \"Ah, da ist wieder der Depressions-Gedanke.\" Und dann zu fragen: Würde ich das so auch zu einer guten Freundin sagen?"] },
    { t: "Was nachweislich hilft", s: "Kleine Dinge mit großer Wirkung.",
      b: ["Tageslicht am Morgen, auch durchs Fenster, unterstützt den inneren Takt. Bewegung hat in vielen Studien eine spürbare Wirkung auf die Stimmung, schon ein kurzer Spaziergang zählt.",
         "Ein fester Rhythmus beim Aufstehen und Schlafengehen stabilisiert. Kontakt zu Menschen hilft, auch wenn man sich eigentlich zurückziehen möchte. Eine kurze Nachricht ist schon Kontakt."] },
    { t: "Warum man mit dem Handy im Bett hängen bleibt", s: "Kein Versagen, ein Muster.",
      b: ["Scrollen ist leicht und lenkt kurz von schweren Gefühlen ab. Darum greift man in schlechten Phasen besonders oft danach. Danach fühlt man sich aber meist leerer als vorher.",
         "Du musst das Handy nicht weglegen. Mach es zum Werkzeug: Öffne Ambra, hak eine Mini-Aufgabe ab, und schau, ob danach noch eine zweite geht."] },
    { t: "Für Partner, Freunde und Familie", s: "Wie man gut unterstützt.",
      b: ["Zuhören hilft mehr als Ratschläge. Sätze wie \"reiß dich zusammen\" oder \"anderen geht es schlechter\" verletzen. Besser: \"Ich bin da\" und \"Was würde dir jetzt helfen?\".",
         "Feiert kleine Schritte zusammen. Legt gemeinsam Belohnungen fest. Und passt auch auf euch selbst auf, Unterstützung kostet Kraft."] },
    { t: "Wann professionelle Hilfe wichtig ist", s: "Und wo du sie findest.",
      b: ["Wenn es dir seit mehr als zwei Wochen fast jeden Tag schlecht geht, ist ein Gespräch mit der Hausarztpraxis ein guter erster Schritt. In Deutschland vermittelt die 116117 Termine bei Psychotherapeutinnen und Psychotherapeuten.",
         "Wenn du an Suizid denkst, ruf sofort die Telefonseelsorge an: 0800 111 0 111 oder 0800 111 0 222, kostenlos und rund um die Uhr. Bei akuter Gefahr: 112."] },
  ];
  function renderLearn() {
    $("#learn-list").innerHTML = LEARN.map((l) => `
      <details class="learn">
        <summary><h3>${esc(l.t)}</h3><span>${esc(l.s)}</span></summary>
        <div class="body">${l.b.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
      </details>`).join("");
  }

  // ---------- Chat ----------
  const CRISIS = /suizid|selbstmord|umbringen|nicht mehr leben|sterben will|will sterben|mich töten|ritzen|selbstverletz|lebensmüde|alles beenden/i;
  const chat = []; // nur im Speicher, wird nicht gespeichert
  let sending = false;

  function addMsg(role, text, extra = "") {
    const el = document.createElement("div");
    el.className = `msg ${role === "user" ? "user" : "bot"} ${extra}`;
    el.textContent = text;
    $("#chat-log").appendChild(el);
    $("#chat-log").scrollTop = $("#chat-log").scrollHeight;
    return el;
  }
  function crisisCard() {
    const el = document.createElement("div");
    el.className = "msg bot crisis";
    el.innerHTML = `Ich bin froh, dass du es aufschreibst. Bitte sprich jetzt auch mit einem Menschen. Die Telefonseelsorge ist kostenlos und rund um die Uhr da: <a href="tel:08001110111">0800 111 0 111</a> oder <a href="tel:08001110222">0800 111 0 222</a>. Bei akuter Gefahr ruf die <a href="tel:112">112</a>.`;
    $("#chat-log").appendChild(el);
    $("#chat-log").scrollTop = $("#chat-log").scrollHeight;
  }
  function chatLimitOk() {
    const k = "ambra-chat-" + dayKey();
    let n = 0; try { n = +localStorage.getItem(k) || 0; } catch {}
    if (n >= 60) return false;
    try { localStorage.setItem(k, n + 1); } catch {}
    return true;
  }
  async function sendChat(e) {
    e.preventDefault();
    if (sending) return;
    const input = $("#chat-input");
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    addMsg("user", text);
    chat.push({ role: "user", content: text });
    if (!S.flags.talk) { S.flags.talk = true; save(); checkStickers(); renderStickers(); }
    if (CRISIS.test(text)) crisisCard();
    if (!chatLimitOk()) { addMsg("bot", "Für heute haben wir viel geredet. Morgen bin ich wieder da. Wenn es dringend ist, ruf die Telefonseelsorge an: 0800 111 0 111."); return; }

    sending = true; $("#chat-send").disabled = true;
    const typing = addMsg("bot", "Ambra schreibt …", "typing");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: chat.slice(-16) }),
      });
      const data = await res.json().catch(() => ({}));
      typing.remove();
      if (!res.ok || !data.reply) {
        addMsg("bot", data.error || "Ich konnte gerade nicht antworten. Versuch es gleich noch einmal.");
        chat.pop();
      } else {
        addMsg("bot", data.reply);
        chat.push({ role: "assistant", content: data.reply });
      }
    } catch {
      typing.remove();
      addMsg("bot", "Keine Verbindung gerade. Versuch es gleich noch einmal.");
      chat.pop();
    }
    sending = false; $("#chat-send").disabled = false;
  }

  // ---------- Formular-Dialog ----------
  function ask(title, fields) {
    return new Promise((resolve) => {
      const dlg = $("#form-dialog");
      $("#form-title").textContent = title;
      $("#form-fields").innerHTML = fields.map((f) => f.type === "checkbox"
        ? `<label style="display:flex;gap:10px;align-items:center"><input type="checkbox" name="${f.name}" style="width:auto"> ${esc(f.label)}</label>`
        : `<label for="f-${f.name}">${esc(f.label)}</label><input id="f-${f.name}" name="${f.name}" type="${f.type || "text"}" ${f.min ? `min="${f.min}"` : ""} ${f.max ? `max="${f.max}"` : ""} value="${esc(f.value ?? "")}" ${f.required ? "required" : ""} maxlength="80">`).join("");
      dlg.onclose = () => {
        if (dlg.returnValue !== "ok") return resolve(null);
        const out = {};
        fields.forEach((f) => {
          const el = dlg.querySelector(`[name="${f.name}"]`);
          out[f.name] = f.type === "checkbox" ? el.checked : el.value.trim();
        });
        resolve(out);
      };
      dlg.returnValue = "";
      dlg.showModal();
    });
  }

  // ---------- Events ----------
  document.addEventListener("click", async (e) => {
    const en = e.target.closest("[data-energy]");
    if (en) return setEnergy(+en.dataset.energy);
    const t = e.target.closest("[data-task]");
    if (t) return toggleTask(t.dataset.task);
    const g = e.target.closest("[data-goal]");
    if (g) { bumpGoal(g.dataset.goal, +g.dataset.d); checkStickers(); return renderAll(); }
    const r = e.target.closest("[data-reward]");
    if (r) return redeem(r.dataset.reward);
  });

  $("#more-task").onclick = moreTask;
  $("#change-energy").onclick = () => { $("#checkin").hidden = false; $("#checkin").scrollIntoView({ behavior: "smooth", block: "center" }); };

  $("#add-task").onclick = async () => {
    const v = await ask("Eigene Aufgabe", [
      { name: "name", label: "Was möchtest du tun?", required: true },
      { name: "daily", label: "Jeden Tag anzeigen", type: "checkbox" },
    ]);
    if (!v || !v.name) return;
    const task = { id: "c-" + Date.now(), name: v.name, hint: "", tag: "EIGENE", pts: 10, level: 1 };
    if (v.daily) S.customDaily.push(task);
    today().tasks.push({ ...task, done: false });
    save(); renderToday();
  };

  $("#add-goal").onclick = async () => {
    const v = await ask("Eigenes Wochenziel", [
      { name: "name", label: "Was möchtest du diese Woche schaffen?", required: true },
      { name: "target", label: "Wie oft?", type: "number", min: 1, max: 7, value: 2 },
    ]);
    if (!v || !v.name) return;
    const goal = { id: "cg-" + Date.now(), name: v.name, target: Math.min(7, Math.max(1, +v.target || 1)) };
    S.customGoals.push(goal);
    ensureWeek(); S.week.goals.push({ ...goal, count: 0, rewarded: false }); S.week.allBonus = false;
    save(); renderWeek();
  };

  $("#add-reward").onclick = async () => {
    const v = await ask("Eigene Belohnung", [
      { name: "name", label: "Belohnung", required: true },
      { name: "desc", label: "Kurze Beschreibung (optional)" },
      { name: "cost", label: "Wie viele Punkte?", type: "number", min: 10, max: 5000, value: 150 },
    ]);
    if (!v || !v.name) return;
    const colors = ["#FFD23F", "#8FD9B6", "#FFFFFF", "#C9B8FF"];
    S.rewards.push({ id: "cr-" + Date.now(), name: v.name, desc: v.desc, cost: Math.max(10, +v.cost || 100), bg: colors[S.rewards.length % 4] });
    S.rewards.sort((a, b) => a.cost - b.cost);
    save(); renderRewards();
  };

  $("#chat-form").addEventListener("submit", sendChat);
  $("#chat-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && window.matchMedia("(min-width: 860px)").matches) { e.preventDefault(); $("#chat-form").requestSubmit(); }
  });

  $("#help-open").onclick = () => $("#help-dialog").showModal();
  $("#help-close").onclick = () => $("#help-dialog").close();

  // ---------- Start ----------
  function renderAll() {
    $("#points").textContent = S.points;
    renderToday(); renderWeekCard(); renderWeek(); renderRewards(); renderStickers();
  }

  addMsg("bot", "Hallo. Ich bin Ambra. Wie geht es dir gerade, ganz ehrlich? Du kannst auch einfach nur ein Wort schreiben.");
  ensureWeek();
  renderLearn();
  renderAll();
  showTab();
})();
