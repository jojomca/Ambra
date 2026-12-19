/* Ambra. Alle persönlichen Daten bleiben auf dem Gerät (localStorage).
   Nur wer einen Freundes-Link erstellt, schickt eine kleine Zusammenfassung an /api/share. */
(() => {
  "use strict";

  // ---------- Aufgaben ----------
  // level = ab welcher Kraft die Aufgabe vorgeschlagen wird
  const POOL = [
    { id: "zaehne", name: "Zähne putzen", hint: "Zählt voll. Wirklich.", tag: "Körper", pts: 10, level: 1 },
    { id: "aufsetzen", name: "Aufsetzen, Füße auf den Boden", hint: "Nur sitzen. Aufstehen ist nicht nötig.", tag: "Morgen", pts: 10, level: 1 },
    { id: "wasser", name: "Ein Glas Wasser trinken", hint: "Stell es dir ans Bett.", tag: "Körper", pts: 10, level: 1 },
    { id: "licht", name: "Vorhang auf, Licht rein", hint: "Helles Licht am Morgen tut vielen gut.", tag: "Licht", pts: 10, level: 1, outside: true },
    { id: "fenster", name: "Fenster auf, drei tiefe Atemzüge", hint: "Frische Luft, zehn Sekunden.", tag: "Licht", pts: 10, level: 1, outside: true },
    { id: "lied", name: "Ein Lied hören, das du magst", hint: "Etwas, das früher gutgetan hat.", tag: "Freude", pts: 10, level: 1, fun: true },
    { id: "emoji", name: "Jemandem ein Herz schicken", hint: "Kein Text nötig.", tag: "Kontakt", pts: 10, level: 1, contact: true },
    { id: "gesicht", name: "Gesicht mit kaltem Wasser waschen", hint: "Eine Minute im Bad.", tag: "Körper", pts: 10, level: 1 },
    { id: "strecken", name: "Eine Minute strecken", hint: "Im Bett geht auch.", tag: "Bewegung", pts: 10, level: 1 },
    { id: "eincremen", name: "Hände oder Gesicht eincremen", hint: "Etwas Gutes für deine Haut.", tag: "Körper", pts: 10, level: 1 },
    { id: "foto", name: "Ein Foto von etwas Schönem machen", hint: "Eine Tasse, der Himmel, egal was.", tag: "Freude", pts: 10, level: 1, fun: true },
    { id: "lieblingsgetraenk", name: "Dein Lieblingsgetränk machen", hint: "Tee, Kakao, Kaffee.", tag: "Freude", pts: 10, level: 1, fun: true },
    { id: "aufstehen", name: "Aus dem Bett aufstehen", hint: "Oft der schwerste Schritt des Tages.", tag: "Morgen", pts: 15, level: 2 },
    { id: "duschen", name: "Duschen", hint: "Oder nur Gesicht und Hände. Beides zählt.", tag: "Körper", pts: 15, level: 2 },
    { id: "kleidung", name: "Frische Kleidung anziehen", hint: "Bequem ist völlig okay.", tag: "Körper", pts: 10, level: 2 },
    { id: "essen", name: "Etwas Kleines essen", hint: "Ein Brot, eine Banane, egal was.", tag: "Körper", pts: 10, level: 2 },
    { id: "balkon", name: "Fünf Minuten ans Fenster oder raus", hint: "Einfach nur schauen.", tag: "Licht", pts: 15, level: 2, outside: true },
    { id: "nachricht", name: "Einer Person kurz schreiben", hint: "„Hey, denk an dich“ reicht.", tag: "Kontakt", pts: 15, level: 2, contact: true },
    { id: "flaeche", name: "Zwei Minuten eine Fläche aufräumen", hint: "Nur der Nachttisch. Dann Schluss.", tag: "Zuhause", pts: 10, level: 2 },
    { id: "muell", name: "Den Müll rausbringen", hint: "Ein Gang, fertig.", tag: "Zuhause", pts: 15, level: 2 },
    { id: "geschirr", name: "Fünf Minuten Geschirr", hint: "Nicht alles. Nur fünf Minuten.", tag: "Zuhause", pts: 15, level: 2 },
    { id: "pflanze", name: "Eine Pflanze gießen", hint: "Etwas anderes am Leben halten tut gut.", tag: "Zuhause", pts: 10, level: 2 },
    { id: "podcast", name: "Einen Podcast oder ein Hörbuch anmachen", hint: "Zehn Minuten zuhören.", tag: "Freude", pts: 10, level: 2, fun: true },
    { id: "spaziergang", name: "Zehn Minuten spazieren", hint: "Gehen gehört zu den am besten untersuchten Bewegungsformen gegen Depression.", tag: "Bewegung", pts: 20, level: 3, outside: true },
    { id: "spass", name: "Etwas, das dir früher Spaß gemacht hat", hint: "Fünf Minuten. Spaß muss es noch nicht machen.", tag: "Freude", pts: 20, level: 3, fun: true },
    { id: "aufschieben", name: "Fünf Minuten an einer aufgeschobenen Sache", hint: "Danach darfst du ehrlich aufhören.", tag: "Mut", pts: 20, level: 3 },
    { id: "anrufen", name: "Jemanden anrufen", hint: "Auch zwei Minuten sind ein Anruf.", tag: "Kontakt", pts: 20, level: 3, contact: true },
    { id: "mahlzeit", name: "Eine richtige Mahlzeit", hint: "Gern auch bestellt.", tag: "Körper", pts: 15, level: 3 },
    { id: "schlafzeit", name: "Zur gleichen Zeit ins Bett wie gestern", hint: "Ein fester Rhythmus hilft vielen.", tag: "Abend", pts: 15, level: 3 },
    { id: "yoga", name: "Zehn Minuten Yoga oder Dehnen", hint: "Ein Video reicht.", tag: "Bewegung", pts: 20, level: 3 },
  ];

  // Größere Schritte für bessere Tage
  const LATER = [
    { id: "l-einkauf", name: "Einkaufen gehen", tag: "Alltag", pts: 30 },
    { id: "l-waesche", name: "Eine Ladung Wäsche waschen", tag: "Zuhause", pts: 30 },
    { id: "l-bett", name: "Das Bett frisch beziehen", tag: "Zuhause", pts: 30 },
    { id: "l-kochen", name: "Etwas Einfaches kochen", tag: "Körper", pts: 30 },
    { id: "l-sport", name: "30 Minuten Bewegung, die dir gefällt", tag: "Bewegung", pts: 40, outside: true },
    { id: "l-treffen", name: "Eine Person treffen", tag: "Kontakt", pts: 40, contact: true },
    { id: "l-zimmer", name: "Ein Zimmer aufräumen", tag: "Zuhause", pts: 40 },
    { id: "l-papier", name: "15 Minuten Papierkram oder Mails", tag: "Mut", pts: 30 },
    { id: "l-ort", name: "An einen Ort gehen, der dir guttut", tag: "Freude", pts: 30, outside: true, fun: true },
    { id: "l-arzt", name: "Einen Termin bei der Hausarztpraxis machen", tag: "Hilfe", pts: 40 },
    { id: "l-therapie", name: "Bei der 116117 nach einem Therapietermin fragen", tag: "Hilfe", pts: 50 },
    { id: "l-hobby", name: "Eine Stunde für ein altes Hobby", tag: "Freude", pts: 40, fun: true },
  ];

  const START_SETS = { 1: ["zaehne"], 2: ["aufstehen", "zaehne"], 3: ["aufstehen", "zaehne", "spaziergang"] };
  const COUNT = { 1: 1, 2: 4, 3: 5 };
  const ENERGY_NOTE = {
    1: "Heute nur eine einzige, kleine Sache. Mehr musst du nicht.",
    2: "Ein paar kleine Schritte. Wenn es zu viel wird, hörst du einfach auf.",
    3: "Heute geht etwas mehr. Schön. Übertreib es trotzdem nicht.",
  };
  const ENERGY_NAME = { 1: "Fast keine Kraft", 2: "Ein bisschen Kraft", 3: "Geht ganz gut" };

  const DEFAULT_GOALS = [
    { id: "g-raus", name: "Drei Mal kurz raus oder ans Fenster", target: 3 },
    { id: "g-kontakt", name: "Zwei Mal jemandem schreiben", target: 2 },
    { id: "g-spass", name: "Einmal etwas, das früher Spaß gemacht hat", target: 1 },
  ];

  const DEFAULT_REWARDS = [
    { id: "r-snack", name: "Dein Lieblingssnack", desc: "Einfach so, weil du ihn dir verdient hast.", cost: 60, bg: "s1" },
    { id: "r-serie", name: "Eine Folge ohne schlechtes Gewissen", desc: "Deine Serie, eine Decke, keine Gedanken an To-dos.", cost: 100, bg: "s2" },
    { id: "r-kochen", name: "Jemand kocht für dich", desc: "Mach das mit deinem Menschen aus.", cost: 250, bg: "s5" },
    { id: "r-ausflug", name: "Ein kleiner Ausflug, du wählst", desc: "Café, Park, Museum. Was dir guttut.", cost: 500, bg: "s4" },
  ];

  const STICKERS = [
    { id: "first", label: "Erster<br>Haken", shape: "s-circle", bg: "s1", hint: "1 Aufgabe", test: (s) => s.totalDone >= 1 },
    { id: "teeth", label: "Zähne<br>geputzt", shape: "s-round", bg: "s2", hint: "Zähneputzen abhaken", test: (s) => s.flags.zaehne },
    { id: "up", label: "Aufge-<br>standen", shape: "s-blob", bg: "s3", hint: "Aufstehen abhaken", test: (s) => s.flags.aufstehen },
    { id: "light", label: "Licht<br>getankt", shape: "s-circle", bg: "s1", hint: "Eine Licht-Aufgabe", test: (s) => s.flags.outside },
    { id: "contact", label: "Nicht<br>allein", shape: "s-round", bg: "s4", hint: "Jemandem schreiben", test: (s) => s.flags.contact },
    { id: "diary", label: "Erste<br>Seite", shape: "s-blob", bg: "s2", hint: "Ins Tagebuch schreiben", test: (s) => s.flags.diary },
    { id: "own", label: "Eigener<br>Weg", shape: "s-circle", bg: "s3", hint: "Eigene Aufgabe schaffen", test: (s) => s.flags.own },
    { id: "d3", label: "3 Tage<br>mit Sieg", shape: "s-round", bg: "s2", hint: "3 Tage insgesamt", test: (s) => countWinDays(s) >= 3 },
    { id: "t10", label: "10<br>Haken", shape: "s-blob", bg: "s3", hint: "10 Aufgaben", test: (s) => s.totalDone >= 10 },
    { id: "big", label: "Großer<br>Schritt", shape: "s-circle", bg: "s4", hint: "Einen größeren Schritt", test: (s) => s.flags.big },
    { id: "goal", label: "Erstes<br>Wochenziel", shape: "s-round", bg: "s4", hint: "1 Wochenziel", test: (s) => s.flags.goal },
    { id: "talk", label: "Darüber<br>geredet", shape: "s-blob", bg: "s5", hint: "Text unter Reden kopieren", test: (s) => s.flags.talk },
    { id: "d7", label: "7 Tage<br>mit Sieg", shape: "s-circle", bg: "s1", hint: "7 Tage insgesamt", test: (s) => countWinDays(s) >= 7 },
    { id: "t50", label: "50<br>Haken", shape: "s-round", bg: "s2", hint: "50 Aufgaben", test: (s) => s.totalDone >= 50 },
    { id: "d30", label: "30 Tage<br>mit Sieg", shape: "s-blob", bg: "s3", hint: "30 Tage insgesamt", test: (s) => countWinDays(s) >= 30 },
  ];

  const PRAISE = ["Geschafft. Das zählt.", "Ein kleiner Sieg. Gut gemacht.", "Das war nicht nichts. Das war etwas.", "Schritt für Schritt. Genau so.", "Stark. Wirklich.", "Du hast etwas für dich getan."];

  const DIARY_PROMPTS = [
    "Wie war dein Tag, in ein paar Worten?",
    "Was war heute ein kleines bisschen leichter?",
    "Was hat dir heute gefehlt?",
    "Was hast du heute geschafft, auch wenn es klein war?",
    "Worüber denkst du gerade nach?",
    "Was würdest du einer Freundin sagen, der es so geht wie dir heute?",
    "Gab es heute einen Moment, der okay war?",
    "Was möchtest du morgen ein bisschen anders machen?",
    "Was hat dich heute Kraft gekostet?",
    "Wofür bist du heute, trotz allem, ein wenig dankbar?",
  ];

  const OWN_IDEAS = ["Haare kämmen", "Kerze anzünden", "Mama anrufen", "Mit dem Hund raus", "Ein Kapitel lesen", "Eine Rechnung bezahlen", "Bettdecke aufschütteln"];

  // ---------- Verstehen (mit Quellen) ----------
  const SRC = {
    nvl: ["Patientenleitlinie Unipolare Depression (NVL, 2024)", "https://www.nvl-programm.de/themen/depression/patientenleitlinie/depression-pll_v3_2024.pdf"],
    dda: ["Stiftung Deutsche Depressionshilfe und Suizidprävention", "https://www.deutsche-depressionshilfe.de/"],
    ba: ["Uphoff u. a. (2020): Verhaltensaktivierung bei Depression, Cochrane Review", "https://www.cochrane.org/CD013305/DEPRESSN_behavioural-activation-therapy-depression-adults"],
    sport: ["Noetel u. a. (2024): Bewegung bei Depression, BMJ", "https://www.bmj.com/content/384/bmj-2023-075847"],
    licht: ["Lichttherapie bei nicht-saisonaler Depression, Meta-Analyse, JAMA Psychiatry (2025)", "https://pubmed.ncbi.nlm.nih.gov/39356500/"],
    ts: ["Telefonseelsorge", "https://www.telefonseelsorge.de/"],
    kv: ["116117, Terminservice der Kassenärztlichen Vereinigungen", "https://www.116117.de/"],
  };
  const LEARN = [
    { t: "Was ist eine Depression?", s: "Mehr als traurig sein.", src: ["nvl", "dda"],
      b: ["Eine Depression ist eine ernsthafte Erkrankung, keine Schwäche und keine Laune. Typisch sind gedrückte Stimmung, wenig Antrieb und das Gefühl, dass kaum noch etwas Freude macht. Oft kommen Schlafprobleme, Erschöpfung und Konzentrationsprobleme dazu.",
         "Depressionen sind häufig, und sie sind behandelbar. Psychotherapie, Medikamente oder beides helfen vielen Menschen."] },
    { t: "Warum „einfach aufstehen“ nicht einfach ist", s: "Es liegt nicht an dir.", src: ["nvl"],
      b: ["Depression trifft genau das, was man zum Anfangen braucht: Antrieb und Energie. Jede Kleinigkeit fühlt sich dann wie ein Berg an, auch Zähneputzen.",
         "Das ist ein Symptom, kein Charakterfehler. Wer an einem schlechten Tag aufsteht, leistet viel."] },
    { t: "Erst machen, dann kommt die Kraft", s: "Die Idee hinter Ambra.", src: ["ba"],
      b: ["Viele warten auf Motivation, bevor sie etwas tun. Bei Depression kommt sie oft nicht. Die Verhaltensaktivierung dreht das um: Man plant kleine Aktivitäten, die guttun oder Sinn ergeben, und macht sie, auch ohne Lust. Viele erleben, dass sich dadurch mit der Zeit etwas bewegt.",
         "Ein großer Cochrane-Review von 2020 kommt zu dem Schluss, dass Verhaltensaktivierung eine wirksame Behandlung sein kann und ähnlich gut abschneidet wie kognitive Verhaltenstherapie. In den Studien lief sie meist über vier bis 16 Wochen mit therapeutischer Begleitung. Das heißt nicht, dass eine einzelne Aufgabe heute sicher hilft. Ambra übernimmt die Grundidee zum Ausprobieren und ersetzt keine Therapie."] },
    { t: "Wenn du dich wie ein Nichtsnutz fühlst", s: "Gedanken sind keine Fakten.", src: ["nvl"],
      b: ["Depression färbt die Gedanken. Sätze wie „ich bin nichts wert“ fühlen sich wahr an, sind aber oft Teil der Krankheit.",
         "Es kann helfen, sie zu bemerken, ohne ihnen sofort zu glauben: „Da ist wieder dieser Gedanke.“ Und dann zu fragen, ob du das so auch zu einer guten Freundin sagen würdest."] },
    { t: "Bewegung", s: "Was die Forschung sagt.", src: ["sport"],
      b: ["Eine große Auswertung von 218 Studien im BMJ (2024) fand, dass Bewegung Depressionen lindern kann. Gehen oder Joggen, Yoga und Krafttraining schnitten besonders gut ab, und intensivere Bewegung wirkte stärker.",
         "Das heißt nicht, dass ein Spaziergang heute alles ändert. Aber jede Bewegung ist ein Schritt in eine Richtung, die vielen hilft. Fang mit dem an, was gerade geht."] },
    { t: "Licht", s: "Warum Helligkeit am Morgen helfen kann.", src: ["licht"],
      b: ["Eine Auswertung von 11 Studien (JAMA Psychiatry, 2025) fand, dass Lichttherapie mit einer hellen Lampe als Ergänzung zur Behandlung bei Depression helfen kann, auch außerhalb der Wintermonate. Untersucht wurden Lampen mit 10.000 Lux, meist 30 Minuten am Tag.",
         "Tageslicht durchs Fenster ist schwächer und wurde so nicht untersucht. Trotzdem ist der Vorhang am Morgen ein guter, kleiner Anfang. Wenn du über eine Lichttherapie-Lampe nachdenkst, sprich vorher mit deiner Ärztin oder deinem Arzt."] },
    { t: "Warum man mit dem Handy im Bett hängen bleibt", s: "Kein Versagen, ein Muster.", src: [],
      b: ["Scrollen ist leicht und lenkt kurz von schweren Gefühlen ab. Viele kennen danach aber das Gefühl, leerer zu sein als vorher.",
         "Du musst das Handy nicht weglegen. Mach es zum Werkzeug: Öffne Ambra, hak eine Mini-Aufgabe ab, und schau, ob danach noch eine zweite geht."] },
    { t: "Ein fester Rhythmus", s: "Schlaf, Essen, Licht.", src: ["nvl"],
      b: ["Depression bringt oft den Tag durcheinander: zu viel oder zu wenig Schlaf, Essen zu unregelmäßigen Zeiten. Feste Zeiten für Aufstehen, Mahlzeiten und Schlafengehen geben Halt, auch wenn der Rest wackelt.",
         "Fang mit einem Anker an, zum Beispiel jeden Tag zur gleichen Zeit aufstehen. Das zählt mehr als ein perfekter Plan."] },
    { t: "Für Partner, Freunde und Familie", s: "Wie man gut unterstützt.", src: ["nvl", "dda"],
      b: ["Zuhören hilft mehr als Ratschläge. Sätze wie „reiß dich zusammen“ oder „anderen geht es schlechter“ verletzen. Besser ist „Ich bin da“ oder „Was würde dir jetzt helfen?“.",
         "Feiert kleine Schritte zusammen und legt gemeinsam Belohnungen fest. Ermutigt zu professioneller Hilfe. Und passt auch auf euch selbst auf, denn Unterstützung kostet Kraft."] },
    { t: "Wann professionelle Hilfe wichtig ist", s: "Und wo du sie findest.", src: ["kv", "ts"],
      b: ["Wenn es dir seit mehr als zwei Wochen fast jeden Tag schlecht geht, ist ein Gespräch mit der Hausarztpraxis ein guter erster Schritt. In Deutschland vermittelt die 116117 Termine bei Psychotherapeutinnen und Psychotherapeuten.",
         "Wenn du an Suizid denkst, ruf sofort die Telefonseelsorge an: 0800 111 0 111 oder 0800 111 0 222, kostenlos und rund um die Uhr. Bei akuter Gefahr: 112."] },
  ];

  // ---------- Zustand ----------
  const KEY = "ambra-v1";
  let S = load();

  function normalize(s) {
    s = s && typeof s === "object" ? s : {};
    s.points ??= 0; s.totalDone ??= 0; s.days ??= {}; s.flags ??= {}; s.stickers ??= [];
    s.rewards ??= DEFAULT_REWARDS.map((r) => ({ ...r }));
    s.rewards.forEach((r) => { if (!/^s\d$/.test(r.bg || "")) r.bg = "s5"; });
    s.customGoals ??= []; s.customDaily ??= []; s.week ??= null; s.diary ??= {}; s.share ??= null; s.ui ??= {};
    s.hidden ??= []; s.again ??= { 1: [], 2: [], 3: [] }; s.seenRewards ??= []; s.dismissedSuggest ??= [];
    s.goalTemplates ??= [...DEFAULT_GOALS, ...s.customGoals].map((g) => ({ ...g }));
    return s;
  }
  function load() { let s = null; try { s = JSON.parse(localStorage.getItem(KEY)); } catch {} return normalize(s); }
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  function save() { persist(); scheduleShareSync(); }

  // ---------- Datum ----------
  const pad = (n) => String(n).padStart(2, "0");
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  function monday(d = new Date()) { const m = new Date(d); m.setHours(12, 0, 0, 0); m.setDate(m.getDate() - ((m.getDay() + 6) % 7)); return m; }
  function isoWeek(d = new Date()) {
    const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const n = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - n);
    const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    return Math.ceil(((t - y) / 86400000 + 1) / 7);
  }
  const weekKey = () => dayKey(monday());
  const fromKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d, 12); };
  const fmtDay = (k, opts = { weekday: "long", day: "numeric", month: "long" }) => fromKey(k).toLocaleDateString("de-DE", opts);
  const hasWin = (day) => !!(day && day.tasks && day.tasks.some((t) => t.done));
  function countWinDays(s) { return Object.values(s.days).filter(hasWin).length; }

  // ---------- Helfer ----------
  const $ = (sel) => document.querySelector(sel);
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let toastTimer;
  function toast(msg) {
    const el = $("#toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }
  function addPoints(n) {
    S.points = Math.max(0, S.points + n);
    const pill = $(".points-pill"); pill.classList.remove("bump"); void pill.offsetWidth; pill.classList.add("bump");
  }
  const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
  const setBar = (el, frac) => { el.style.transform = `scaleX(${Math.max(0, Math.min(1, frac))})`; };
  const checkSvg = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><polyline points="3,9.5 7.5,14 15,4.5" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const heartSvg = '<span class="heart-icon"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5c-.4 0-.8-.1-1.1-.4C7.3 17.2 3 13.6 3 9.4 3 6.6 5.1 4.5 7.7 4.5c1.7 0 3.2.9 4.3 2.3 1.1-1.4 2.6-2.3 4.3-2.3 2.6 0 4.7 2.1 4.7 4.9 0 4.2-4.3 7.8-7.9 10.7-.3.3-.7.4-1.1.4z"/><ellipse class="shine" cx="8" cy="8.6" rx="1.6" ry="1.1" transform="rotate(-30 8 8.6)"/></svg></span>';

  // ---------- Navigation ----------
  const TABS = ["heute", "woche", "tagebuch", "belohnungen", "verstehen", "mehr", "reden", "teilen"];
  const NAV_PARENT = { reden: "mehr", teilen: "mehr", verstehen: "mehr" };
  function route() {
    const h = location.hash.slice(1);
    if (h.startsWith("freund/")) return showFriend(h.split("/")[1]);
    document.body.classList.remove("friend");
    const name = TABS.includes(h) ? h : "heute";
    document.querySelectorAll(".tab").forEach((t) => (t.hidden = t.dataset.name !== name));
    document.querySelectorAll("[data-tab]").forEach((a) => {
      const inBottom = !!a.closest(".bottom-nav");
      const on = a.dataset.tab === name || (inBottom && a.dataset.tab === NAV_PARENT[name]) || (!inBottom && name !== "verstehen" && a.dataset.tab === NAV_PARENT[name]);
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (name === "tagebuch") renderDiary();
    if (name === "teilen") renderShare();
    if (name === "mehr") renderInstall();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);

  // ---------- Heute ----------
  const today = () => S.days[dayKey()];

  function buildTasks(energy) {
    const hidden = new Set(S.hidden);
    const favs = (S.again[energy] || []).filter((f) => !hidden.has(f.id));
    const base = [...favs.slice(0, energy === 1 ? 1 : 2), ...START_SETS[energy].map((id) => POOL.find((p) => p.id === id))]
      .filter((p, i, a) => p && !hidden.has(p.id) && a.findIndex((x) => x.id === p.id) === i).slice(0, COUNT[energy]);
    const custom = S.customDaily.filter((c) => !base.some((b) => b.id === c.id)).map((c) => ({ ...c }));
    const rest = shuffle(POOL.filter((p) => p.level <= energy && !hidden.has(p.id) && !base.some((b) => b.id === p.id)));
    const picked = [...base];
    for (const p of rest) { if (picked.length >= COUNT[energy]) break; if (!picked.some((x) => x.tag === p.tag)) picked.push(p); }
    for (const p of rest) { if (picked.length >= COUNT[energy]) break; if (!picked.includes(p)) picked.push(p); }
    return [...picked, ...custom].map((p) => ({ ...p, done: false }));
  }

  function setEnergy(level) {
    const d = today();
    if (d && d.tasks) {
      const kept = d.tasks.filter((t) => t.done || t.custom || t.big || t.goalId || t.fromDiary);
      const fresh = buildTasks(level).filter((t) => !t.custom && !kept.some((k) => k.id === t.id));
      const wanted = Math.max(COUNT[level] - kept.filter((t) => !t.custom && !t.big && !t.goalId && !t.fromDiary).length, 1);
      d.tasks = [...kept, ...fresh.slice(0, wanted)];
      d.energy = level;
    } else {
      S.days[dayKey()] = { energy: level, tasks: buildTasks(level) };
    }
    save(); renderAll();
  }

  function toggleTask(id) {
    const d = today(); const t = d && d.tasks.find((x) => x.id === id); if (!t) return;
    t.done = !t.done;
    if (t.done) {
      addPoints(t.pts); S.totalDone++;
      if (["zaehne", "aufstehen"].includes(t.id)) S.flags[t.id] = true;
      if (t.custom) S.flags.own = true;
      if (t.big) S.flags.big = true;
      if (t.outside) { S.flags.outside = true; bumpGoal("g-raus"); }
      if (t.contact) { S.flags.contact = true; bumpGoal("g-kontakt"); }
      if (t.fun) bumpGoal("g-spass");
      if (t.goalId) bumpGoal(t.goalId);
      toast(PRAISE[Math.floor(Math.random() * PRAISE.length)] + ` +${t.pts}`);
    } else {
      addPoints(-t.pts); S.totalDone = Math.max(0, S.totalDone - 1);
      if (t.goalId) bumpGoal(t.goalId, -1);
    }
    checkStickers(); save(); renderAll();
    const el = document.querySelector(`[data-task="${CSS.escape(id)}"]`);
    if (el && t.done) el.classList.add("pop");
  }

  let openNope = null;
  function smallerOf(t) {
    const same = POOL.find((p) => p.level === 1 && p.tag === t.tag && p.id !== t.id && !S.hidden.includes(p.id) && !today().tasks.some((x) => x.id === p.id));
    if (same && !t.custom) return { ...same, done: false };
    return { ...t, id: t.id + "-klein", name: `Nur der erste Schritt: ${t.name}`, hint: "Zwei Minuten reichen. Danach darfst du aufhören.", pts: 10, done: false, big: false };
  }
  function replaceTask(id, next) {
    const d = today(); const i = d.tasks.findIndex((x) => x.id === id); if (i < 0) return;
    d.tasks[i] = next; openNope = null; save(); renderToday();
  }
  function onSmaller(id) { const t = today().tasks.find((x) => x.id === id); replaceTask(id, smallerOf(t)); toast("Kleiner ist völlig in Ordnung."); }
  function onOther(id) {
    const d = today(); const t = d.tasks.find((x) => x.id === id);
    const opts = shuffle(POOL.filter((p) => p.level <= Math.max(d.energy, 1) && p.id !== id && !S.hidden.includes(p.id) && !d.tasks.some((x) => x.id === p.id)));
    if (!opts.length) { toast("Gerade keine andere Idee. Lass die Aufgabe einfach stehen."); return; }
    replaceTask(id, { ...opts[0], done: false }); toast("Hier ist etwas anderes.");
  }
  function onHide(id) {
    const d = today(); const base = id.replace(/-klein$/, "");
    if (!S.hidden.includes(base)) S.hidden.push(base);
    S.customDaily = S.customDaily.filter((c) => c.id !== base);
    Object.keys(S.again).forEach((k) => (S.again[k] = S.again[k].filter((f) => f.id !== base)));
    d.tasks = d.tasks.filter((x) => x.id !== id); openNope = null; save(); renderToday();
    toast("Wird nicht mehr vorgeschlagen.");
  }
  function onAgain(id) {
    const d = today(); const t = d.tasks.find((x) => x.id === id); if (!t) return;
    const list = S.again[d.energy] || (S.again[d.energy] = []);
    const i = list.findIndex((f) => f.id === id);
    if (i >= 0) list.splice(i, 1);
    else { const { done, ...rest } = t; list.unshift(rest); S.again[d.energy] = list.slice(0, 6); toast("Gemerkt. An ähnlichen Tagen schlägt Ambra das wieder vor."); }
    save(); renderToday();
  }
  function justHere() {
    const d = today(); if (!d) return;
    if (!d.tasks.some((t) => t.id === "hier")) d.tasks.unshift({ id: "hier", name: "Heute kurz hier gewesen", hint: "Das zählt.", tag: "Da sein", pts: 5, level: 1, done: false, here: true });
    const t = d.tasks.find((x) => x.id === "hier");
    if (!t.done) toggleTask("hier");
    toast("Das zählt. Pass gut auf dich auf, bis morgen.");
  }

  function moreTask() {
    const d = today(); if (!d) return;
    const options = shuffle(POOL.filter((p) => p.level <= Math.max(d.energy, 2) && !S.hidden.includes(p.id) && !d.tasks.some((t) => t.id === p.id)));
    if (!options.length) { toast("Für heute ist alles da. Das reicht völlig."); return; }
    d.tasks.push({ ...options[0], done: false });
    save(); renderToday();
  }

  function takeLater(id) {
    const d = today(); if (!d) { toast("Schätz zuerst kurz deine Kraft ein."); return; }
    if (d.tasks.some((t) => t.id === id)) return;
    const l = LATER.find((x) => x.id === id); if (!l) return;
    d.tasks.push({ ...l, hint: "Ein größerer Schritt. Teil ihn dir ruhig auf.", big: true, level: 3, done: false });
    save(); renderToday(); toast("Dazugenommen. Du schaffst das in deinem Tempo.");
  }

  function renderToday() {
    const now = new Date();
    $("#today-date").textContent = now.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" });
    const h = now.getHours();
    const hello = h < 5 ? "Hallo, Nachteule." : h < 11 ? "Guten Morgen." : h < 18 ? "Hallo." : "Guten Abend.";
    $("#greeting").innerHTML = `${hello}<br>Heute zählt jeder kleine Sieg.`;
    $("#diary-prompt-mini").textContent = promptFor(dayKey());
    renderSuggest();

    const d = today();
    $("#checkin").hidden = !!d;
    document.querySelector(".tasks-card").hidden = !d;
    if (!d) return;

    $("#energy-note").textContent = ENERGY_NOTE[d.energy];
    const done = d.tasks.filter((t) => t.done).length;
    $("#task-count").textContent = `${done} geschafft`;
    setBar($("#day-bar"), d.tasks.length ? done / d.tasks.length : 0);

    const again = new Set((S.again[d.energy] || []).map((f) => f.id));
    $("#low-mode").hidden = d.energy !== 1;
    $("#task-list").innerHTML = d.tasks.map((t) => `
      <li class="task-wrap"><button class="task ${t.done ? "done" : ""}" data-task="${esc(t.id)}" aria-pressed="${t.done}">
        <span class="box">${t.done ? checkSvg : ""}</span>
        <span class="txt"><span class="name">${esc(t.name)}</span>${t.hint ? `<span class="hint">${esc(t.hint)}</span>` : ""}</span>
        <span class="tag">${esc(t.tag)}</span>
        <span class="pts">+${t.pts}</span>
      </button>
      ${t.here ? "" : t.done
        ? `<div class="task-more"><button class="link-btn ${again.has(t.id) ? "on" : ""}" data-again="${esc(t.id)}" aria-pressed="${again.has(t.id)}">${again.has(t.id) ? "Kommt an ähnlichen Tagen wieder" : "Würde ich wieder machen"}</button></div>`
        : openNope === t.id
          ? `<div class="nope" role="group" aria-label="Passt gerade nicht">
              <button class="btn" data-smaller="${esc(t.id)}">Kleiner machen</button>
              <button class="btn" data-other="${esc(t.id)}">Etwas anderes</button>
              <button class="btn ghost" data-hide="${esc(t.id)}">Nicht mehr vorschlagen</button>
            </div>`
          : `<div class="task-more"><button class="link-btn" data-nope="${esc(t.id)}">Passt gerade nicht</button></div>`}
      </li>`).join("");

    $("#later-list").innerHTML = LATER.map((l) => {
      const taken = d.tasks.some((t) => t.id === l.id);
      return `<li class="later-item"><span>${esc(l.name)} <span class="muted small">+${l.pts}</span></span>
        <button class="btn" data-later="${esc(l.id)}" ${taken ? "disabled" : ""}>${taken ? "Dabei" : "Heute dazu"}</button></li>`;
    }).join("");
  }

  function renderWeekCard() {
    const mon = monday(); const names = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
    let wins = 0;
    $("#week-dots").innerHTML = names.map((n, i) => {
      const d = new Date(mon); d.setDate(mon.getDate() + i);
      const k = dayKey(d); const on = hasWin(S.days[k]); if (on) wins++;
      return `<div class="wd ${on ? "on" : ""} ${k === dayKey() ? "today" : ""}"><span></span>${n}</div>`;
    }).join("");
    $("#days-count").textContent = wins;
    $("#week-note").textContent = wins === 0
      ? "Noch nichts diese Woche? Völlig okay. Ein einziger Haken reicht für den ersten Punkt."
      : "Kein Tag geht verloren. Jeder Tag mit einem Haken zählt, egal wann.";
  }

  // ---------- Vorschläge aus dem Tagebuch ----------
  // Einfache Stichwortsuche, nur auf dem Gerät. Keine Aussagen über die Gesundheit.
  const DIARY_RULES = [
    { re: /\b(mama|mutter|papa|vater|oma|opa|schwester|bruder|freundin|freund|partner|partnerin)\b/i, make: (w) => ({ name: `${cap(w)} kurz schreiben`, tag: "Kontakt", contact: true, pts: 15 }), why: (w) => `Du hast über ${cap(w)} geschrieben.` },
    { re: /\b(spazier\w*|draußen|park|wald|frische luft|sonne)\b/i, make: () => ({ name: "Zehn Minuten nach draußen", tag: "Licht", outside: true, pts: 20 }), why: (w) => `Du hast „${w}“ erwähnt.` },
    { re: /\b(musik|lied|song|playlist|singen)\b/i, make: () => ({ name: "Ein Lied hören, das dir guttut", tag: "Freude", fun: true, pts: 10 }), why: () => "Du hast über Musik geschrieben." },
    { re: /\b(müde|schlaf\w*|nacht|wach gelegen)\b/i, make: () => ({ name: "Heute 20 Minuten früher ins Bett", tag: "Abend", pts: 15 }), why: () => "Du hast über Schlaf geschrieben." },
    { re: /\b(allein|einsam)\b/i, make: () => ({ name: "Einem Menschen ein Herz schicken", tag: "Kontakt", contact: true, pts: 10 }), why: () => "Du hast geschrieben, dass du dich allein fühlst." },
    { re: /\b(buch|lesen|roman)\b/i, make: () => ({ name: "Fünf Seiten lesen", tag: "Freude", fun: true, pts: 10 }), why: () => "Du hast übers Lesen geschrieben." },
    { re: /\b(sport|yoga|laufen|joggen|gym|boxen|training|tanzen)\b/i, make: (w) => ({ name: `Zehn Minuten ${cap(w)}`, tag: "Bewegung", pts: 20 }), why: (w) => `Du hast „${w}“ erwähnt.` },
    { re: /\b(chaos|unordnung|aufräumen|wäsche|dreckig)\b/i, make: () => ({ name: "Zwei Minuten eine Fläche aufräumen", tag: "Zuhause", pts: 10 }), why: () => "Du hast über Unordnung geschrieben." },
    { re: /\b(uni|arbeit|prüfung|hausarbeit|mails?|termin)\b/i, make: (w) => ({ name: `Fünf Minuten an ${w === "mails" || w === "mail" ? "den Mails" : "der " + cap(w)}`, tag: "Mut", pts: 20 }), why: (w) => `Du hast „${w}“ erwähnt.` },
    { re: /\b(malen|zeichnen|gitarre|klavier|kochen|backen|fotografieren|schreiben)\b/i, make: (w) => ({ name: `Zehn Minuten ${w}`, tag: "Freude", fun: true, pts: 20 }), why: (w) => `Du hast „${w}“ erwähnt.` },
  ];
  const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
  function diarySuggestions() {
    const d = today(); if (!d) return [];
    const recent = Object.keys(S.diary).sort().reverse().slice(0, 7).map((k) => S.diary[k].text || "").join(" \n ");
    if (!recent.trim()) return [];
    const out = [];
    for (const r of DIARY_RULES) {
      const m = recent.match(r.re); if (!m) continue;
      const w = m[1] || m[0]; const t = r.make(w);
      const id = "d-" + t.name.toLowerCase().replace(/[^a-z0-9äöüß]+/g, "-");
      if (S.hidden.includes(id) || S.dismissedSuggest.includes(id + dayKey()) || d.tasks.some((x) => x.id === id)) continue;
      out.push({ ...t, id, why: r.why(w), level: 1, hint: "Idee aus deinem Tagebuch.", fromDiary: true });
      if (out.length >= 2) break;
    }
    return out;
  }
  function renderSuggest() {
    const list = diarySuggestions();
    $("#diary-suggest").hidden = !list.length;
    $("#suggest-list").innerHTML = list.map((t) => `<li class="later-item"><span>${esc(t.name)}<br><span class="muted small">${esc(t.why)}</span></span>
      <span class="row-gap"><button class="btn" data-suggest="${esc(t.id)}">Heute dazu</button><button class="link-btn" data-unsuggest="${esc(t.id)}">Nein danke</button></span></li>`).join("");
  }
  function takeSuggest(id) {
    const t = diarySuggestions().find((x) => x.id === id); if (!t || !today()) return;
    const { why, ...task } = t; today().tasks.push({ ...task, done: false });
    save(); renderToday(); renderSuggest(); toast("Dazugenommen. Eine Idee, die von dir kommt.");
  }

  // ---------- Woche und Verlauf ----------
  function ensureWeek() {
    const wk = weekKey();
    if (!S.week || S.week.key !== wk) {
      S.week = { key: wk, goals: S.goalTemplates.map((g) => ({ ...g, count: 0, rewarded: false })), allBonus: false };
      persist();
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
  }
  function renderWeek() {
    ensureWeek();
    $("#kw").textContent = "KW " + isoWeek();
    $("#week-goals").innerHTML = S.week.goals.map((g) => `
      <div class="goal">
        <div class="goal-top"><span>${esc(g.name)}</span><span class="num">${g.count}/${g.target}</span></div>
        <div class="bar"><div class="bar-fill violet" style="transform:scaleX(${g.count / g.target})"></div></div>
        <div class="goal-btns">
          <button class="btn" data-goal="${esc(g.id)}" data-d="1" ${g.count >= g.target ? "disabled" : ""}>${g.count >= g.target ? "Geschafft" : "Einmal geschafft"}</button>
          ${g.count < g.target ? `<button class="btn" data-today-goal="${esc(g.id)}">Heute vornehmen</button>` : ""}
          ${g.count > 0 ? `<button class="link-btn" data-goal="${esc(g.id)}" data-d="-1">Zurück</button>` : ""}
          <button class="link-btn" data-edit-goal="${esc(g.id)}">Ändern</button>
          <button class="link-btn" data-del-goal="${esc(g.id)}">Entfernen</button>
        </div>
      </div>`).join("");
    $("#week-bonus").textContent = S.week.allBonus ? "Alle geschafft. Was für eine Woche." : "Jedes Ziel bringt 50 Punkte, alle zusammen noch 100 obendrauf.";
    renderCalendar();
  }
  const tage = (n) => `${n} ${n === 1 ? "Tag" : "Tage"}`;
  function goalToToday(id) {
    ensureWeek(); const g = S.week.goals.find((x) => x.id === id); if (!g) return;
    if (!today()) S.days[dayKey()] = { energy: 2, tasks: buildTasks(2) };
    const tid = "w-" + id;
    if (today().tasks.some((t) => t.id === tid && !t.done)) { toast("Steht schon bei Heute."); return; }
    today().tasks.unshift({ id: tid + (today().tasks.some((t) => t.id === tid) ? "-" + Date.now() : ""), name: g.name, hint: "Dein Wochenziel für heute.", tag: "Woche", pts: 15, level: 1, goalId: id, done: false });
    save(); renderAll(); location.hash = "#heute"; toast("Steht jetzt oben bei Heute.");
  }
  async function editGoal(id) {
    const g = S.week.goals.find((x) => x.id === id); if (!g) return;
    const v = await ask("Wochenziel ändern", [
      { name: "name", label: "Ziel", required: true, value: g.name },
      { name: "target", label: "Wie oft pro Woche?", type: "number", min: 1, max: 7, value: g.target },
    ]);
    if (!v || !v.name) return;
    const target = Math.min(7, Math.max(1, +v.target || 1));
    g.name = v.name; g.target = target; g.count = Math.min(g.count, target);
    const tpl = S.goalTemplates.find((x) => x.id === id); if (tpl) { tpl.name = v.name; tpl.target = target; }
    save(); renderWeek();
  }
  async function deleteGoal(id) {
    const g = S.week.goals.find((x) => x.id === id); if (!g) return;
    const ok = await ask("Wochenziel entfernen?", [{ type: "note", label: `„${g.name}“ wird aus dieser und den nächsten Wochen entfernt.` }], "Entfernen");
    if (!ok) return;
    S.week.goals = S.week.goals.filter((x) => x.id !== id);
    S.goalTemplates = S.goalTemplates.filter((x) => x.id !== id);
    save(); renderWeek(); toast("Entfernt.");
  }
  function renderCalendar() {
    const end = new Date(); end.setHours(12, 0, 0, 0);
    const start = monday(end); start.setDate(start.getDate() - 21);
    const counts = { 1: 0, 2: 0, 3: 0 }; let wins = 0; const cells = [];
    for (let i = 0; i < 28; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      const k = dayKey(d); const day = S.days[k];
      const future = d > end; const isToday = k === dayKey();
      const e = day && day.energy; if (e) counts[e]++;
      const w = hasWin(day); if (w) wins++;
      const label = `${fmtDay(k)}: ${e ? ENERGY_NAME[e] : "keine Angabe"}${w ? ", mindestens ein Haken" : ""}`;
      cells.push(`<div class="cal-day ${e ? "e" + e : ""} ${future ? "future" : ""} ${isToday ? "today" : ""}" role="img" aria-label="${esc(label)}">${d.getDate()}${w ? '<span class="win"></span>' : ""}</div>`);
    }
    $("#cal").innerHTML = cells.join("");
    const total = counts[1] + counts[2] + counts[3];
    $("#cal-summary").textContent = total
      ? `In diesen 4 Wochen: ${tage(counts[3])} „geht ganz gut“, ${tage(counts[2])} „ein bisschen“, ${tage(counts[1])} „fast keine“. ${tage(wins)} mit mindestens einem Haken.`
      : "Sobald du deine Kraft ein paar Tage eingeschätzt hast, siehst du hier deinen Verlauf.";
  }

  // ---------- Tagebuch ----------
  function promptFor(k) {
    const entry = S.diary[k];
    if (entry && entry.q) return entry.q;
    const n = Math.floor(fromKey(k).getTime() / 86400000);
    return DIARY_PROMPTS[n % DIARY_PROMPTS.length];
  }
  let diaryTimer;
  function renderDiary() {
    const k = dayKey();
    $("#diary-date").textContent = fmtDay(k);
    $("#diary-prompt").textContent = promptFor(k);
    const ta = $("#diary-text");
    if (document.activeElement !== ta) ta.value = (S.diary[k] && S.diary[k].text) || "";
    $("#diary-saved").textContent = S.diary[k] && S.diary[k].text ? "Gespeichert" : "";
    const keys = Object.keys(S.diary).filter((x) => x !== k && S.diary[x].text).sort().reverse();
    $("#diary-list").innerHTML = keys.length ? keys.map((x) => {
      const e = S.days[x] && S.days[x].energy;
      return `<article class="diary-entry">
        <div class="d-head">${e ? `<span class="e-dot e${e}" role="img" aria-label="${ENERGY_NAME[e]}"></span>` : ""}${esc(fmtDay(x))}</div>
        <div class="d-q">${esc(S.diary[x].q || "")}</div>
        <div class="d-text">${esc(S.diary[x].text)}</div>
      </article>`;
    }).join("") : '<p class="muted small">Hier erscheinen deine früheren Einträge.</p>';
  }
  function onDiaryInput() {
    const k = dayKey(); const text = $("#diary-text").value;
    S.diary[k] = { ...(S.diary[k] || {}), q: promptFor(k), text };
    $("#diary-saved").textContent = "Speichert …";
    clearTimeout(diaryTimer);
    diaryTimer = setTimeout(() => {
      if (text.trim() && !S.diary[k].rewarded) {
        S.diary[k].rewarded = true; addPoints(10); S.flags.diary = true; checkStickers();
        toast("Ein paar Worte für dich. +10");
        $("#points").textContent = S.points; renderStickers(); renderRewards();
      }
      persist(); $("#diary-saved").textContent = "Gespeichert";
    }, 700);
  }
  function otherPrompt() {
    const k = dayKey(); const cur = promptFor(k);
    const next = shuffle(DIARY_PROMPTS.filter((p) => p !== cur))[0];
    S.diary[k] = { ...(S.diary[k] || { text: "" }), q: next };
    persist(); renderDiary(); $("#diary-prompt-mini").textContent = next;
  }

  // ---------- Belohnungen und Sticker ----------
  function renderRewards() {
    const next = S.rewards.filter((r) => r.cost > S.points).sort((a, b) => a.cost - b.cost)[0];
    $("#next-label").textContent = next ? `Noch ${next.cost - S.points} Punkte bis: ${next.name}` : "Du kannst gerade alles einlösen.";
    setBar($("#next-bar"), next ? S.points / next.cost : 1);
    $("#reward-grid").innerHTML = S.rewards.map((r) => {
      const ok = S.points >= r.cost;
      return `<article class="reward" style="background:var(--${esc(r.bg)})">
        <div class="cost"><b>${r.cost}</b><span>Punkte</span></div>
        <h3>${esc(r.name)}</h3>
        <p>${esc(r.desc || "")}</p>
        <button class="btn ${ok ? "ready" : "locked"}" data-reward="${esc(r.id)}" ${ok ? "" : "disabled"}>${ok ? "Einlösen" : `Noch ${r.cost - S.points} Punkte`}</button>
      </article>`;
    }).join("");
  }
  function redeem(id) {
    const r = S.rewards.find((x) => x.id === id); if (!r || S.points < r.cost) return;
    addPoints(-r.cost); save(); renderAll(); toast(`Eingelöst: ${r.name}. Genieß es.`);
  }
  function checkStickers() {
    for (const st of STICKERS) {
      if (!S.stickers.includes(st.id) && st.test(S)) {
        S.stickers.push(st.id);
        setTimeout(() => toast(`Neuer Sticker: ${st.label.replace("-<br>", "").replace("<br>", " ")}`), 2800);
      }
    }
  }
  function renderStickers() {
    $("#sticker-count").textContent = `${S.stickers.length} von ${STICKERS.length}`;
    $("#stickers").innerHTML = STICKERS.map((st, i) => {
      const rot = [-6, 5, -3, 7, -5, 3][i % 6];
      return S.stickers.includes(st.id)
        ? `<div class="sticker ${st.shape}" style="background:var(--${st.bg});transform:rotate(${rot}deg)">${st.label}</div>`
        : `<div class="sticker empty ${st.shape}">${esc(st.hint)}</div>`;
    }).join("");
  }

  // ---------- Verstehen ----------
  function renderLearn() {
    $("#learn-list").innerHTML = LEARN.map((l) => `
      <details class="learn">
        <summary><h3>${esc(l.t)}</h3><span>${esc(l.s)}</span></summary>
        <div class="body">${l.b.map((p) => `<p>${esc(p)}</p>`).join("")}
          ${l.src.length ? `<div class="sources">Quellen: ${l.src.map((k) => `<a href="${SRC[k][1]}" target="_blank" rel="noopener">${esc(SRC[k][0])}</a>`).join(", ")}</div>` : ""}
        </div>
      </details>`).join("");
  }

  // ---------- Reden ----------
  async function copyText(text, fallbackEl) {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
    if (fallbackEl) {
      const r = document.createRange(); r.selectNodeContents(fallbackEl);
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      try { return document.execCommand("copy"); } catch {}
    }
    return false;
  }
  const TALK_LINES = {
    erzaehlen: "Heute möchte ich vor allem erzählen. Hör mir bitte zuerst einfach zu.",
    verstehen: "Heute möchte ich etwas besser verstehen, zum Beispiel was bei mir gerade passiert oder was bei Depression hilft.",
    schritt: "Heute möchte ich einen kleinen nächsten Schritt finden, der zu meiner Kraft passt.",
  };
  const BASE_PROMPT = document.getElementById("prompt-text").textContent.trim();
  function composedPrompt() {
    const v = (document.querySelector('input[name="talk-goal"]:checked') || {}).value || "erzaehlen";
    return `${BASE_PROMPT}\n\n${TALK_LINES[v]}`;
  }
  function renderPrompt() { $("#prompt-text").textContent = composedPrompt(); }
  async function copyPrompt() {
    renderPrompt();
    const ok = await copyText($("#prompt-text").textContent, $("#prompt-text"));
    toast(ok ? "Kopiert. Jetzt in Claude oder ChatGPT einfügen." : "Bitte den Text markieren und kopieren.");
    if (!S.flags.talk) { S.flags.talk = true; checkStickers(); save(); renderStickers(); }
  }

  // ---------- Jemanden um Gesellschaft bitten ----------
  const COMPANY_TEXTS = [
    "Heute ist ein schwerer Tag. Hast du später zehn Minuten zum Telefonieren?",
    "Mir geht es heute nicht so gut. Magst du kurz vorbeikommen?",
    "Kannst du mir heute einfach ein bisschen schreiben? Ich brauche gerade etwas Gesellschaft.",
    "Hast du Lust, später mit mir einen kurzen Spaziergang zu machen?",
  ];
  function openCompany() {
    $("#company-text").value = COMPANY_TEXTS[0];
    $("#company-chips").innerHTML = COMPANY_TEXTS.map((t, i) => `<button type="button" class="chip-btn" data-company="${i}">${esc(["Telefonieren", "Vorbeikommen", "Schreiben", "Spazieren"][i])}</button>`).join("");
    $("#company-share").hidden = !navigator.share;
    updateWa(); $("#company-dialog").showModal();
  }
  function updateWa() { $("#company-wa").href = "https://wa.me/?text=" + encodeURIComponent($("#company-text").value); }

  // ---------- Teilen ----------
  const shareLink = () => S.share ? `${location.origin}/#freund/${S.share.id}` : "";
  function shareSummary() {
    const d = today();
    const mon = monday(); let wins = 0;
    for (let i = 0; i < 7; i++) { const x = new Date(mon); x.setDate(mon.getDate() + i); if (hasWin(S.days[dayKey(x)])) wins++; }
    ensureWeek();
    return {
      name: S.share ? S.share.name : "",
      date: dayKey(),
      today: d ? d.tasks.filter((t) => t.done).map((t) => t.name).slice(0, 20) : [],
      weekWins: wins,
      goals: S.week.goals.map((g) => ({ name: g.name, count: g.count, target: g.target })).slice(0, 8),
    };
  }
  let shareTimer;
  function scheduleShareSync() {
    if (!S.share) return;
    clearTimeout(shareTimer);
    shareTimer = setTimeout(() => {
      fetch(`/api/share/${S.share.id}`, { method: "PUT", headers: { "content-type": "application/json", "x-share-key": S.share.key }, body: JSON.stringify(shareSummary()) }).catch(() => {});
    }, 1200);
  }
  async function createShare() {
    const name = $("#share-name").value.trim().slice(0, 30);
    $("#share-create").disabled = true;
    try {
      const res = await fetch("/api/share", { method: "POST" });
      const data = await res.json();
      if (!res.ok || !data.id) throw new Error(data.error || "Fehler");
      S.share = { id: data.id, key: data.key, name, seenHearts: 0 };
      save(); renderShare(); toast("Dein Link ist fertig.");
    } catch {
      toast("Das hat gerade nicht geklappt. Versuch es später noch einmal.");
    }
    $("#share-create").disabled = false;
  }
  async function stopShare() {
    if (!S.share) return;
    const ok = await ask("Teilen beenden?", [{ type: "note", label: "Der Link funktioniert danach nicht mehr. Du kannst jederzeit einen neuen erstellen." }], "Beenden");
    if (!ok) return;
    try { await fetch(`/api/share/${S.share.id}`, { method: "DELETE", headers: { "x-share-key": S.share.key } }); } catch {}
    S.share = null; save(); renderShare(); toast("Teilen beendet.");
  }
  async function renderShare() {
    $("#share-off").hidden = !!S.share; $("#share-on").hidden = !S.share;
    if (!S.share) return;
    $("#share-url").textContent = shareLink();
    $("#share-send").hidden = !navigator.share;
    scheduleShareSync();
    try {
      const res = await fetch(`/api/share/${S.share.id}`); const data = await res.json();
      syncGiftedRewards(data);
      const hearts = (data.hearts || []).slice().reverse();
      $("#hearts").innerHTML = hearts.length ? hearts.map((h) => `<div class="heart">${heartSvg}<div><div class="small muted">${esc(new Date(h.at).toLocaleString("de-DE", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }))}</div>${h.msg ? `<div>${esc(h.msg)}</div>` : ""}</div></div>`).join("") : '<p class="small muted">Noch keine Herzen. Sie erscheinen hier.</p>';
      S.share.seenHearts = (data.hearts || []).length; persist();
    } catch { $("#hearts").innerHTML = '<p class="small muted">Herzen konnten gerade nicht geladen werden.</p>'; }
  }
  function syncGiftedRewards(data) {
    let added = null;
    for (const r of data.rewards || []) {
      if (S.seenRewards.includes(r.id)) continue;
      S.seenRewards.push(r.id);
      S.rewards.push({ id: r.id, name: r.name, desc: r.from ? `Ein Geschenk von ${r.from}.` : "Ein Geschenk für dich.", cost: r.cost, bg: "s3", gift: true });
      added = r;
    }
    if (added) {
      S.rewards.sort((a, b) => a.cost - b.cost); persist(); renderRewards();
      setTimeout(() => toast(`${added.from || "Jemand"} hat dir eine Belohnung geschenkt: ${added.name}`), 3500);
    }
  }
  async function checkNewHearts() {
    if (!S.share) return;
    try {
      const res = await fetch(`/api/share/${S.share.id}`); if (!res.ok) return;
      const data = await res.json(); syncGiftedRewards(data); const n = (data.hearts || []).length;
      if (n > (S.share.seenHearts || 0)) {
        const last = data.hearts[data.hearts.length - 1];
        setTimeout(() => toast(last.msg ? `Ein Herz für dich: ${last.msg}` : "Jemand hat dir ein Herz geschickt."), 900);
        S.share.seenHearts = n; persist();
      }
    } catch {}
  }

  // Ansicht für die vertraute Person
  async function showFriend(id) {
    document.body.classList.add("friend");
    document.querySelectorAll(".tab").forEach((t) => (t.hidden = t.dataset.name !== "freund"));
    $("#friend-card").hidden = true; $("#friend-heart").hidden = true; $("#friend-gift").hidden = true;
    $("#friend-lead").textContent = "Wird geladen …";
    try {
      const res = await fetch(`/api/share/${encodeURIComponent(id)}`); const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      const s = data.summary;
      if (!s) {
        $("#friend-lead").textContent = "Hier wurde noch nichts geteilt. Schau später noch einmal vorbei.";
        $("#friend-heart").hidden = false;
      } else {
        const who = s.name || "Dein Mensch";
        $("#friend-title").textContent = `Kleine Siege von ${who}`;
        $("#friend-lead").textContent = `${who} nutzt Ambra, um an schweren Tagen kleine Schritte zu schaffen. Hier steht, was ${who} mit dir teilen möchte.`;
        const isToday = s.date === dayKey();
        $("#friend-today").innerHTML = isToday && s.today.length ? s.today.map((t) => `<li>${esc(t)}</li>`).join("") : `<li class="muted">Heute noch nichts abgehakt. Das ist völlig okay.</li>`;
        $("#friend-week").textContent = `${s.weekWins} ${s.weekWins === 1 ? "Tag" : "Tage"} mit einem kleinen Sieg.`;
        $("#friend-goals").innerHTML = (s.goals || []).map((g) => `<div class="goal"><div class="goal-top"><span>${esc(g.name)}</span><span class="num">${g.count}/${g.target}</span></div></div>`).join("");
        $("#friend-updated").textContent = s.updatedAt ? `Zuletzt aktualisiert: ${new Date(s.updatedAt).toLocaleString("de-DE", { weekday: "long", hour: "2-digit", minute: "2-digit" })}` : "";
        $("#friend-card").hidden = false; $("#friend-heart").hidden = false;
      }
      $("#friend-gift").hidden = false;
      $("#gift-send").onclick = async () => {
        const name = $("#gift-name").value.trim();
        if (!name) { toast("Schreib kurz, was du schenken möchtest."); $("#gift-name").focus(); return; }
        $("#gift-send").disabled = true;
        try {
          const r = await fetch(`/api/share/${encodeURIComponent(id)}/reward`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name, cost: +$("#gift-cost").value, from: $("#gift-from").value }) });
          if (!r.ok) throw new Error();
          $("#gift-name").value = ""; toast("Geschenkt. Es erscheint bei den Belohnungen.");
        } catch { toast("Das hat gerade nicht geklappt."); }
        setTimeout(() => ($("#gift-send").disabled = false), 2000);
      };
      $("#heart-send").onclick = async () => {
        $("#heart-send").disabled = true;
        try {
          const r = await fetch(`/api/share/${encodeURIComponent(id)}/heart`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ msg: $("#heart-msg").value }) });
          if (!r.ok) throw new Error();
          $("#heart-msg").value = ""; toast("Herz geschickt. Das kommt an.");
        } catch { toast("Das hat gerade nicht geklappt."); }
        setTimeout(() => ($("#heart-send").disabled = false), 3000);
      };
    } catch {
      $("#friend-title").textContent = "Link nicht gefunden";
      $("#friend-lead").textContent = "Dieser Link funktioniert nicht mehr. Vielleicht wurde das Teilen beendet.";
    }
    window.scrollTo(0, 0);
  }

  // ---------- App-Installation ----------
  let installEvent = null;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvent = e; renderInstall(); });
  const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  function renderInstall() {
    const done = isStandalone();
    $("#install-done").hidden = !done;
    $("#install-btn").hidden = done || !installEvent;
    $("#install-ios").hidden = done || !isIOS();
    $("#install-android").hidden = done || isIOS() || !!installEvent;
    $("#install-card").hidden = done || S.ui.installDismissed || (S.ui.visits || 0) < 2;
  }
  async function installNow() {
    if (!installEvent) return;
    installEvent.prompt();
    try { await installEvent.userChoice; } catch {}
    installEvent = null; renderInstall();
  }
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => { navigator.serviceWorker.register("/sw.js").catch(() => {}); });
  }

  // ---------- Sicherung ----------
  function exportData() {
    const blob = new Blob([JSON.stringify({ app: "ambra", version: 1, exported: new Date().toISOString(), data: S }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = `ambra-sicherung-${dayKey()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  async function importData(file) {
    try {
      const parsed = JSON.parse(await file.text());
      if (!parsed || parsed.app !== "ambra" || !parsed.data) throw new Error();
      const ok = await ask("Sicherung laden?", [{ type: "note", label: `Die Sicherung vom ${new Date(parsed.exported).toLocaleDateString("de-DE")} ersetzt alles, was gerade auf diesem Gerät gespeichert ist.` }], "Laden");
      if (ok) { S = normalize(parsed.data); save(); renderAll(); toast("Sicherung geladen."); }
    } catch { toast("Diese Datei ist keine Ambra-Sicherung."); }
    $("#import-file").value = "";
  }

  // ---------- Dialog ----------
  function ask(title, fields, okLabel = "Speichern") {
    return new Promise((resolve) => {
      const dlg = $("#form-dialog");
      $("#form-title").textContent = title;
      $("#form-ok").textContent = okLabel;
      $("#form-fields").innerHTML = fields.map((f) => {
        if (f.type === "note") return `<p>${esc(f.label)}</p>`;
        if (f.type === "checkbox") return `<label style="display:flex;gap:10px;align-items:center"><input type="checkbox" name="${f.name}"> ${esc(f.label)}</label>`;
        const chips = f.chips ? `<div class="chips">${f.chips.map((c) => `<button type="button" class="chip-btn" data-fill="${esc(f.name)}" data-val="${esc(c)}">${esc(c)}</button>`).join("")}</div>` : "";
        return `<label for="f-${f.name}">${esc(f.label)}</label><input id="f-${f.name}" name="${f.name}" type="${f.type || "text"}" ${f.min ? `min="${f.min}"` : ""} ${f.max ? `max="${f.max}"` : ""} value="${esc(f.value ?? "")}" ${f.required ? "required" : ""} maxlength="80" placeholder="${esc(f.placeholder || "")}">${chips}`;
      }).join("");
      dlg.onclose = () => {
        if (dlg.returnValue !== "ok") return resolve(null);
        const out = {};
        fields.forEach((f) => {
          if (f.type === "note") return;
          const el = dlg.querySelector(`[name="${f.name}"]`);
          out[f.name] = f.type === "checkbox" ? el.checked : el.value.trim();
        });
        resolve(out);
      };
      dlg.returnValue = "";
      dlg.showModal();
    });
  }

  // ---------- Ereignisse ----------
  document.addEventListener("click", (e) => {
    const en = e.target.closest("[data-energy]"); if (en) return setEnergy(+en.dataset.energy);
    const t = e.target.closest("[data-task]"); if (t) return toggleTask(t.dataset.task);
    const l = e.target.closest("[data-later]"); if (l) return takeLater(l.dataset.later);
    const g = e.target.closest("[data-goal]"); if (g) { bumpGoal(g.dataset.goal, +g.dataset.d); checkStickers(); save(); return renderAll(); }
    const r = e.target.closest("[data-reward]"); if (r) return redeem(r.dataset.reward);
    const np = e.target.closest("[data-nope]"); if (np) { openNope = np.dataset.nope; return renderToday(); }
    const sm = e.target.closest("[data-smaller]"); if (sm) return onSmaller(sm.dataset.smaller);
    const ot = e.target.closest("[data-other]"); if (ot) return onOther(ot.dataset.other);
    const hd = e.target.closest("[data-hide]"); if (hd) return onHide(hd.dataset.hide);
    const ag = e.target.closest("[data-again]"); if (ag) return onAgain(ag.dataset.again);
    const sg = e.target.closest("[data-suggest]"); if (sg) return takeSuggest(sg.dataset.suggest);
    const us = e.target.closest("[data-unsuggest]"); if (us) { S.dismissedSuggest.push(us.dataset.unsuggest + dayKey()); persist(); return renderSuggest(); }
    const tg = e.target.closest("[data-today-goal]"); if (tg) return goalToToday(tg.dataset.todayGoal);
    const eg = e.target.closest("[data-edit-goal]"); if (eg) return editGoal(eg.dataset.editGoal);
    const dg = e.target.closest("[data-del-goal]"); if (dg) return deleteGoal(dg.dataset.delGoal);
    if (e.target.closest("[data-open-company]")) return openCompany();
    if (e.target.closest("[data-open-help]")) return $("#help-dialog").showModal();
    const cc = e.target.closest("[data-company]"); if (cc) { $("#company-text").value = COMPANY_TEXTS[+cc.dataset.company]; return updateWa(); }
    const c = e.target.closest("[data-fill]");
    if (c) { const inp = document.querySelector(`#f-${c.dataset.fill}`); inp.value = c.dataset.val; inp.focus(); }
  });

  $("#more-task").onclick = moreTask;
  $("#change-energy").onclick = () => { $("#checkin").hidden = false; $("#checkin").scrollIntoView({ behavior: "smooth", block: "center" }); };
  $("#add-task").onclick = async () => {
    const v = await ask("Eigene Aufgabe", [
      { name: "name", label: "Was möchtest du tun?", required: true, placeholder: "zum Beispiel Haare kämmen", chips: shuffle(OWN_IDEAS).slice(0, 4) },
      { name: "daily", label: "Jeden Tag anzeigen", type: "checkbox" },
    ]);
    if (!v || !v.name) return;
    const task = { id: "c-" + Date.now(), name: v.name, hint: "Deine eigene Aufgabe.", tag: "Eigene", pts: 15, level: 1, custom: true };
    if (v.daily) S.customDaily.push(task);
    if (!today()) S.days[dayKey()] = { energy: 2, tasks: buildTasks(2).filter((x) => x.id !== task.id) };
    today().tasks.push({ ...task, done: false });
    save(); renderAll(); toast("Gute Idee. Eigene Aufgaben bringen 15 Punkte.");
  };
  $("#add-goal").onclick = async () => {
    const v = await ask("Eigenes Wochenziel", [
      { name: "name", label: "Was möchtest du diese Woche schaffen?", required: true },
      { name: "target", label: "Wie oft?", type: "number", min: 1, max: 7, value: 2 },
    ]);
    if (!v || !v.name) return;
    const goal = { id: "cg-" + Date.now(), name: v.name, target: Math.min(7, Math.max(1, +v.target || 1)) };
    S.goalTemplates.push(goal); ensureWeek(); S.week.goals.push({ ...goal, count: 0, rewarded: false }); S.week.allBonus = false;
    save(); renderWeek();
  };
  $("#add-reward").onclick = async () => {
    const v = await ask("Eigene Belohnung", [
      { name: "name", label: "Belohnung", required: true },
      { name: "desc", label: "Kurze Beschreibung, wenn du magst" },
      { name: "cost", label: "Wie viele Punkte?", type: "number", min: 10, max: 5000, value: 150 },
    ]);
    if (!v || !v.name) return;
    S.rewards.push({ id: "cr-" + Date.now(), name: v.name, desc: v.desc, cost: Math.max(10, +v.cost || 100), bg: ["s1", "s2", "s5", "s4"][S.rewards.length % 4] });
    S.rewards.sort((a, b) => a.cost - b.cost); save(); renderRewards();
  };
  $("#diary-text").addEventListener("input", onDiaryInput);
  $("#diary-other").onclick = otherPrompt;
  $("#copy-prompt").onclick = copyPrompt;
  $("#share-create").onclick = createShare;
  $("#share-copy").onclick = async () => toast((await copyText(shareLink(), $("#share-url"))) ? "Link kopiert." : "Bitte den Link markieren und kopieren.");
  $("#share-send").onclick = () => navigator.share && navigator.share({ title: "Meine kleinen Siege", text: "Hier siehst du, was ich mit Ambra schaffe.", url: shareLink() }).catch(() => {});
  $("#share-stop").onclick = stopShare;
  $("#install-btn").onclick = installNow;
  $("#install-dismiss").onclick = () => { S.ui.installDismissed = true; persist(); renderInstall(); };
  $("#export-btn").onclick = exportData;
  $("#import-file").addEventListener("change", (e) => e.target.files[0] && importData(e.target.files[0]));
  $("#help-open").onclick = () => $("#help-dialog").showModal();
  $("#just-here").onclick = justHere;
  document.querySelectorAll('input[name="talk-goal"]').forEach((r) => r.addEventListener("change", renderPrompt));
  $("#company-text").addEventListener("input", updateWa);
  $("#company-close").onclick = () => $("#company-dialog").close();
  $("#company-copy").onclick = async () => toast((await copyText($("#company-text").value)) ? "Kopiert. Jetzt in eine Nachricht einfügen." : "Bitte den Text markieren und kopieren.");
  $("#company-share").onclick = () => navigator.share && navigator.share({ text: $("#company-text").value }).catch(() => {});
  $("#help-close").onclick = () => $("#help-dialog").close();

  // ---------- Start ----------
  function renderAll() {
    $("#points").textContent = S.points;
    renderToday(); renderWeekCard(); renderWeek(); renderRewards(); renderStickers(); renderInstall();
  }
  if (!location.hash.startsWith("#freund/") && S.ui.lastVisit !== dayKey()) {
    S.ui.visits = (S.ui.visits || 0) + 1; S.ui.lastVisit = dayKey(); persist();
  }
  ensureWeek(); renderLearn(); renderPrompt(); renderAll(); route(); checkNewHearts();
})();
