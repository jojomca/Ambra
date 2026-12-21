/* Ambra. Alle persönlichen Daten bleiben auf dem Gerät (localStorage).
   Nur wer einen Freundes-Link erstellt, schickt eine kleine Zusammenfassung an /api/share. */
(() => {
  "use strict";

  // ---------- Aufgaben ----------
  // level = ab welcher Kraft die Aufgabe vorgeschlagen wird
  const POOL = [
    { id: "zaehne", name: "Zähne putzen", hint: "Zählt voll. Wirklich.", tag: "Körper", pts: 10, level: 1 },
    { id: "aufsetzen", name: "Aufsetzen, Füße auf den Boden", hint: "Nur sitzen. Aufstehen ist nicht nötig.", tag: "Morgen", pts: 10, level: 1 },
    { id: "wasser", name: "Ein Glas Wasser trinken", hint: "Stell es dir ans Bett.", tag: "Essen", pts: 10, level: 1 },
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
    { id: "essen", name: "Etwas essen", hint: "Ein Brot, eine Banane, egal was.", tag: "Essen", pts: 10, level: 2 },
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
    { id: "mahlzeit", name: "Eine richtige Mahlzeit", hint: "Gern auch bestellt.", tag: "Essen", pts: 15, level: 3 },
    { id: "schlafzeit", name: "Zur gleichen Zeit ins Bett wie gestern", hint: "Ein fester Rhythmus hilft vielen.", tag: "Abend", pts: 15, level: 3 },
    { id: "yoga", name: "Zehn Minuten Yoga oder Dehnen", hint: "Ein Video reicht.", tag: "Bewegung", pts: 20, level: 3 },
    { id: "dimmen", name: "Licht dimmen", hint: "Ein, zwei Lampen aus. Das sagt dem Körper, dass es Abend wird.", tag: "Abend", pts: 10, level: 1 },
    { id: "handy", name: "Handy außer Reichweite vom Bett legen", hint: "Am besten gleich, nachdem du das hier abgehakt hast.", tag: "Abend", pts: 10, level: 1 },
    { id: "bereitlegen", name: "Etwas für morgen bereitlegen", hint: "Kleidung oder Tasche. Das macht den Morgen leichter.", tag: "Zuhause", pts: 10, level: 2 },
    { id: "ruhig", name: "Etwas Ruhiges bei gedimmtem Licht", hint: "Wenn der Schlaf nicht kommt, hilft vielen kurz aufstehen statt wach liegen.", tag: "Abend", pts: 10, level: 1 },
  ];

  // ---------- Tageszeit ----------
  // Der Tag beginnt um 5 Uhr. Wer um 1 Uhr nachts noch wach ist, ist noch im alten Tag.
  const DAY_START = 5;
  const nowL = () => new Date(Date.now() - DAY_START * 3600 * 1000);
  const slotNow = (h = new Date().getHours()) => (h >= DAY_START && h < 11 ? "morgen" : h >= 11 && h < 17 ? "tag" : h >= 17 && h < 22 ? "abend" : "nacht");
  // Wann eine Aufgabe passt. Nicht aufgeführt: morgens, tagsüber und abends, aber nicht nachts.
  const ALL = ["morgen", "tag", "abend", "nacht"];
  const WHEN = {
    aufsetzen: ["morgen", "tag"], aufstehen: ["morgen", "tag"], licht: ["morgen", "tag"], kleidung: ["morgen", "tag"],
    anrufen: ["tag", "abend"],
    schlafzeit: ["abend", "nacht"], dimmen: ["abend", "nacht"], handy: ["abend", "nacht"], bereitlegen: ["abend"], ruhig: ["nacht"],
    zaehne: ALL, wasser: ALL, essen: ALL, strecken: ALL, eincremen: ALL, lied: ALL, podcast: ALL, fenster: ALL,
  };
  // Grundaufgaben je nach Tageszeit. Nachts nur Dinge, die beim Runterkommen helfen.
  const CORE_BY_SLOT = {
    morgen: ["aufstehen", "zaehne", "wasser", "essen"],
    tag: ["aufstehen", "zaehne", "wasser", "essen"],
    abend: ["zaehne", "wasser", "essen", "bereitlegen"],
    nacht: ["zaehne", "wasser", "dimmen", "handy"],
  };
  // Was der Mensch selbst dazugenommen hat, bleibt immer stehen.
  const isOwnChoice = (t) => !!(t.done || t.keep || t.custom || t.big || t.goalId || t.sportId || t.fromDiary || t.here);
  function fits(t, slot = slotNow()) {
    if (isOwnChoice(t)) return true;
    const w = WHEN[String(t.id).replace(/-klein$/, "")];
    return w ? w.includes(slot) : slot !== "nacht";
  }

  // Größere Schritte für bessere Tage
  const LATER = [
    { id: "l-einkauf", name: "Einkaufen gehen", tag: "Alltag", pts: 30 },
    { id: "l-waesche", name: "Eine Ladung Wäsche waschen", tag: "Zuhause", pts: 30 },
    { id: "l-bett", name: "Das Bett frisch beziehen", tag: "Zuhause", pts: 30 },
    { id: "l-kochen", name: "Etwas Einfaches kochen", tag: "Essen", pts: 30 },
    { id: "l-sport", name: "30 Minuten Bewegung, die dir gefällt", tag: "Bewegung", pts: 40, outside: true },
    { id: "l-treffen", name: "Eine Person treffen", tag: "Kontakt", pts: 40, contact: true },
    { id: "l-zimmer", name: "Ein Zimmer aufräumen", tag: "Zuhause", pts: 40 },
    { id: "l-papier", name: "15 Minuten Papierkram oder Mails", tag: "Mut", pts: 30 },
    { id: "l-ort", name: "An einen Ort gehen, der dir guttut", tag: "Freude", pts: 30, outside: true, fun: true },
    { id: "l-arzt", name: "Einen Termin bei der Hausarztpraxis machen", tag: "Hilfe", pts: 40 },
    { id: "l-therapie", name: "Bei der 116117 nach einem Therapietermin fragen", tag: "Hilfe", pts: 50 },
    { id: "l-hobby", name: "Eine Stunde für ein altes Hobby", tag: "Freude", pts: 40, fun: true },
  ];

  // Grundaufgaben kommen jeden Tag, egal bei welcher Kraft (je nach Tageszeit, siehe CORE_BY_SLOT)
  const EXTRA = { 1: 0, 2: 2, 3: 3 };
  const ENERGY_NOTE = {
    1: "Das sind deine Grundaufgaben. Heute reicht eine einzige davon.",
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
    { id: "r-snack", name: "Dein Lieblingssnack", desc: "Einfach so, weil du ihn dir verdient hast.", cost: 50, bg: "s1" },
    { id: "r-serie", name: "Eine Folge ohne schlechtes Gewissen", desc: "Deine Serie, eine Decke, keine Gedanken an To-dos.", cost: 120, bg: "s2" },
    { id: "r-kochen", name: "Jemand kocht für dich", desc: "Mach das mit deinem Menschen aus.", cost: 300, bg: "s5" },
    { id: "r-ausflug", name: "Ein kleiner Ausflug, du wählst", desc: "Café, Park, Museum. Was dir guttut.", cost: 600, bg: "s4" },
  ];

  // ---------- Sticker: drei Kapitel, eigene Illustrationen, Fortschritt bis zum nächsten ----------
  const ART = {
    first: '<circle cx="32" cy="32" r="22" class="f1"/><circle cx="32" cy="32" r="16" class="f3"/><path d="M24 32.5l5.5 5.5L41 26.5" class="w0"/><path d="M50 12l1.6 3.4L55 17l-3.4 1.6L50 22l-1.6-3.4L45 17l3.4-1.6z" class="f2"/>',
    teeth: '<path d="M14 46c6-10 30-10 36 0" class="s4"/><circle cx="22" cy="24" r="6" class="f1"/><circle cx="34" cy="18" r="8" class="f2"/><circle cx="44" cy="28" r="5" class="f1"/><path d="M30 14l1.4 3 3 1.4-3 1.4-1.4 3-1.4-3-3-1.4 3-1.4z" class="f0"/><rect x="12" y="44" width="40" height="6" rx="3" class="f3"/>',
    up: '<path d="M8 44h48" class="s4"/><path d="M18 44a14 14 0 0 1 28 0z" class="f2"/><path d="M32 14v6M14 22l4 4M50 22l-4 4M8 34h5M51 34h5" class="s3"/><path d="M12 50h40" class="s1"/>',
    diary: '<path d="M10 18c8-3 15-3 22 2v30c-7-5-14-5-22-2z" class="f1"/><path d="M54 18c-8-3-15-3-22 2v30c7-5 14-5 22-2z" class="f2"/><path d="M38 28h10M38 34h8M16 28h10M16 34h8" class="s4"/><path d="M46 8l6 6-14 14-7 1 1-7z" class="f3"/>',
    me: '<circle cx="28" cy="28" r="17" class="f1"/><circle cx="28" cy="28" r="12" class="f0"/><path d="M28 35s-7-4.3-7-9c0-2.5 2-4.3 4.2-4.3 1.3 0 2.2.6 2.8 1.5.6-.9 1.5-1.5 2.8-1.5 2.2 0 4.2 1.8 4.2 4.3 0 4.7-7 9-7 9z" class="f3"/><path d="M40 40l12 12" class="s4w"/>',
    light: '<rect x="14" y="12" width="36" height="40" rx="4" class="f1"/><path d="M32 12v40M14 32h36" class="s4"/><circle cx="40" cy="22" r="5" class="f3"/><path d="M40 12v-4M48 14l3-3M50 22h4" class="s3"/>',
    contact: '<path d="M8 16h28a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H20l-7 6v-6H8a4 4 0 0 1-4-4V20a4 4 0 0 1 4-4z" class="f2"/><path d="M56 28H34a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h12l7 5v-5h3a4 4 0 0 0 4-4V32a4 4 0 0 0-4-4z" class="f3"/><circle cx="40" cy="37" r="1.8" class="f0"/><circle cx="46" cy="37" r="1.8" class="f0"/><circle cx="52" cy="37" r="1.8" class="f0"/>',
    own: '<ellipse cx="20" cy="46" rx="5" ry="7" class="f2"/><ellipse cx="34" cy="34" rx="5" ry="7" class="f3"/><ellipse cx="46" cy="18" rx="5" ry="7" class="f4"/><circle cx="17" cy="37" r="1.6" class="f2"/><circle cx="31" cy="25" r="1.6" class="f3"/><circle cx="43" cy="9" r="1.6" class="f4"/>',
    move: '<path d="M8 40c8 0 8-8 16-8s8 8 16 8 8-8 16-8" class="s3"/><path d="M8 50c8 0 8-8 16-8s8 8 16 8 8-8 16-8" class="s1"/><circle cx="44" cy="16" r="6" class="f2"/><path d="M20 26l6-10h8" class="s4"/>',
    d3: '<path d="M14 26l2.4 5 5.6.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.6-.8z" class="f2"/><path d="M32 12l3 6.2 6.8 1-5 4.8 1.2 6.8L32 27.6l-6 3.2 1.2-6.8-5-4.8 6.8-1z" class="f3"/><path d="M50 26l2.4 5 5.6.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.6-.8z" class="f2"/><path d="M14 50h36" class="s1"/>',
    t10: '<path d="M32 54V30" class="s4"/><path d="M32 36c-10 0-14-6-14-14 10 0 14 6 14 14z" class="f2"/><path d="M32 30c0-10 6-16 16-16 0 10-6 16-16 16z" class="f3"/><path d="M20 54h24" class="s4"/>',
    goal: '<path d="M6 52l18-22 10 10 8-8 16 20z" class="f2"/><path d="M34 40V12" class="s4"/><path d="M34 12h16l-4 5 4 5H34z" class="f3"/>',
    talk: '<path d="M32 50s-18-10.6-18-22c0-6 4.7-10.5 10-10.5 3.4 0 6 1.6 8 4 2-2.4 4.6-4 8-4 5.3 0 10 4.5 10 10.5C50 39.4 32 50 32 50z" class="f2"/><path d="M26 30h12M26 36h8" class="s0"/>',
    big: '<path d="M4 54l20-30 8 10 10-16 18 36z" class="f2"/><path d="M42 18l-4 6 4 2 4-2z" class="f0"/><path d="M42 18V6" class="s4"/><path d="M42 6h10l-3 3.5 3 3.5H42z" class="f3"/>',
    d7: '<path d="M38 10a20 20 0 1 0 14 34A16 16 0 0 1 38 10z" class="f3"/><circle cx="50" cy="14" r="2" class="f2"/><circle cx="56" cy="24" r="1.6" class="f2"/><circle cx="12" cy="14" r="1.6" class="f2"/><circle cx="8" cy="30" r="1.4" class="f1"/><circle cx="20" cy="8" r="1.4" class="f1"/><circle cx="56" cy="36" r="1.4" class="f1"/><circle cx="46" cy="6" r="1.2" class="f1"/>',
    t50: '<path d="M32 24c-6-14-22-14-22 0 0 8 10 10 22 8z" class="f2"/><path d="M32 24c6-14 22-14 22 0 0 8-10 10-22 8z" class="f3"/><path d="M32 32c-5 4-16 6-16 14 0 6 10 6 16-6z" class="f1"/><path d="M32 32c5 4 16 6 16 14 0 6-10 6-16-6z" class="f2"/><path d="M32 18v30" class="s4"/>',
    d30: '<path d="M26 54l3-34h6l3 34z" class="f1"/><path d="M27.5 38h9M28.5 28h7" class="s3"/><rect x="25" y="12" width="14" height="8" rx="2" class="f3"/><path d="M32 8l-5 4h10z" class="f4"/><path d="M39 16l18-6v12zM25 16L7 10v12z" class="f2o"/><path d="M14 54h36" class="s4"/>',
  };
  const CHAPTERS = [
    { id: "c1", name: "Ankommen", line: "Die ersten Schritte. Jeder davon zählt.", bonus: 50 },
    { id: "c2", name: "Dranbleiben", line: "Kleine Dinge, die du immer wieder tust.", bonus: 75 },
    { id: "c3", name: "Aufblühen", line: "Für alles, was mit der Zeit wächst.", bonus: 100 },
  ];
  const RARITY = { 1: { name: "Häufig" }, 2: { name: "Selten" }, 3: { name: "Besonders" } };
  const flag = (k) => (s) => [s.flags[k] ? 1 : 0, 1];
  const STICKERS = [
    { id: "first", ch: "c1", r: 1, name: "Der erste Haken", line: "Hier fängt alles an.", hint: "Hak eine Aufgabe ab", prog: (s) => [Math.min(s.totalDone, 1), 1] },
    { id: "teeth", ch: "c1", r: 1, name: "Frischer Start", line: "Zähneputzen ist Selbstfürsorge. Wirklich.", hint: "Zähne putzen abhaken", prog: flag("zaehne") },
    { id: "up", ch: "c1", r: 1, name: "Sonnenaufgang", line: "Aufstehen ist an manchen Tagen der größte Schritt.", hint: "Aufstehen abhaken", prog: flag("aufstehen") },
    { id: "diary", ch: "c1", r: 1, name: "Erste Seite", line: "Gedanken aufschreiben schafft ein bisschen Abstand.", hint: "Ins Tagebuch schreiben", prog: flag("diary") },
    { id: "me", ch: "c1", r: 1, name: "Das bin ich", line: "Ambra kennt dich jetzt ein bisschen besser.", hint: "3 Fragen in Über mich", prog: flag("profile") },
    { id: "light", ch: "c2", r: 2, name: "Lichtfänger", line: "Ein bisschen Helligkeit für dich.", hint: "Eine Licht-Aufgabe", prog: flag("outside") },
    { id: "contact", ch: "c2", r: 2, name: "Nicht allein", line: "Du hast dich gemeldet. Das ist mutig.", hint: "Jemandem schreiben", prog: flag("contact") },
    { id: "own", ch: "c2", r: 2, name: "Eigener Weg", line: "Du weißt selbst, was dir guttut.", hint: "Eine eigene Aufgabe schaffen", prog: flag("own") },
    { id: "move", ch: "c2", r: 2, name: "In Bewegung", line: "Dein Körper hat mitgemacht.", hint: "Eine Bewegung der Woche", prog: flag("sport") },
    { id: "d3", ch: "c2", r: 2, name: "Drei gute Tage", line: "Drei Tage mit einem kleinen Sieg.", hint: "3 Tage mit einem Haken", prog: (s) => [Math.min(countWinDays(s), 3), 3] },
    { id: "talk", ch: "c2", r: 2, name: "Ausgesprochen", line: "Reden hilft, auch mit einer KI als Anfang.", hint: "Unter Reden den Text kopieren", prog: flag("talk") },
    { id: "t10", ch: "c3", r: 2, name: "Erster Trieb", line: "Zehn Haken. Etwas wächst.", hint: "10 Aufgaben insgesamt", prog: (s) => [Math.min(s.totalDone, 10), 10] },
    { id: "goal", ch: "c3", r: 2, name: "Gipfelfahne", line: "Ein ganzes Wochenziel geschafft.", hint: "Ein Wochenziel schaffen", prog: flag("goal") },
    { id: "big", ch: "c3", r: 3, name: "Großer Schritt", line: "Etwas Großes, in deinem Tempo.", hint: "Einen größeren Schritt schaffen", prog: flag("big") },
    { id: "d7", ch: "c3", r: 3, name: "Sieben Nächte", line: "Sieben Tage mit einem kleinen Sieg, egal wann.", hint: "7 Tage mit einem Haken", prog: (s) => [Math.min(countWinDays(s), 7), 7] },
    { id: "t50", ch: "c3", r: 3, name: "Schmetterling", line: "Fünfzig Haken. Schau, was daraus geworden ist.", hint: "50 Aufgaben insgesamt", prog: (s) => [Math.min(s.totalDone, 50), 50] },
    { id: "d30", ch: "c3", r: 3, name: "Leuchtturm", line: "Dreißig Tage. Du leuchtest auch für andere.", hint: "30 Tage mit einem Haken", prog: (s) => [Math.min(countWinDays(s), 30), 30] },
  ];
  const stickerSvg = (id, size = 64) => `<svg class="art" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">${ART[id] || ""}</svg>`;

  const PRAISE = ["Geschafft. Das zählt.", "Ein kleiner Sieg. Gut gemacht.", "Das war nicht nichts. Das war etwas.", "Schritt für Schritt. Genau so.", "Stark. Wirklich.", "Du hast etwas für dich getan."];

  // Fragen fürs Tagebuch: kurz, freundlich, ohne Druck. Bewusst gemischt aus
  // Rückblick, kleinen Lichtblicken, Gefühlen benennen, Selbstmitgefühl und einem Blick nach vorn.
  const DIARY_PROMPTS = [
    "Wie war dein Tag? Drei Wörter reichen.",
    "Was war heute ein kleines bisschen leichter als gestern?",
    "Was hat dir heute gefehlt?",
    "Was hast du heute geschafft, auch wenn es sich nicht danach anfühlt?",
    "Was geht dir gerade durch den Kopf?",
    "Was würdest du einer guten Freundin sagen, wenn es ihr heute so ginge wie dir?",
    "Gab es heute einen Moment, der okay war? Wie sah er aus?",
    "Was hat dich heute Kraft gekostet?",
    "Wofür bist du heute, trotz allem, ein kleines bisschen dankbar?",
    "Wie fühlt sich dein Körper gerade an?",
    "Welches Gefühl war heute am lautesten? Gib ihm einen Namen.",
    "Mit wem hast du heute gesprochen, und wie war das?",
    "Was hat dich heute zum Lächeln gebracht, wenn auch nur kurz?",
    "Was hast du heute für dich getan?",
    "Was möchtest du heute Abend loslassen?",
    "Worauf freust du dich, auch wenn es etwas Kleines ist?",
    "Was hättest du heute gebraucht, und wer oder was könnte es dir geben?",
    "Was hast du heute gesehen, gehört oder gerochen, das schön war?",
    "Was ist gerade schwer? Du musst es nicht lösen, nur aufschreiben.",
    "Welche kleine Sache möchtest du morgen ausprobieren?",
    "Was hat dir früher Freude gemacht, und was davon fehlt dir?",
    "Was würdest du dir selbst gern sagen, wenn du ganz freundlich mit dir wärst?",
    "Was hat heute nicht geklappt? Und was sagt das über den Tag, nicht über dich?",
    "Wenn heute eine Farbe wäre, welche, und warum?",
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
  SRC.smiles = ["Jacka u. a. (2017): SMILES-Studie zu Ernährung bei Depression, BMC Medicine", "https://pubmed.ncbi.nlm.nih.gov/28137247/"];
  SRC.einsam = ["Mann u. a. (2022): Einsamkeit und neue psychische Probleme, Meta-Analyse", "https://pubmed.ncbi.nlm.nih.gov/35583561/"];
  const WHY = {
    Licht: { t: "Warum Licht?", b: "Eine Auswertung von 11 Studien fand, dass Lichttherapie mit heller Lampe Depressionen als Ergänzung zur Behandlung lindern kann. Tageslicht am Fenster ist schwächer und so nicht untersucht, aber ein guter, kleiner Anfang.", src: "licht" },
    Bewegung: { t: "Warum Bewegung?", b: "Eine große Auswertung von 218 Studien fand, dass Bewegung Depressionen lindern kann, besonders Gehen, Joggen, Yoga und Krafttraining. Auch wenig zählt.", src: "sport" },
    Kontakt: { t: "Warum Kontakt?", b: "Studien zeigen, dass Menschen, die sich oft einsam fühlen, häufiger eine Depression entwickeln. Kontakt zu anderen schützt. Eine kurze Nachricht ist schon Kontakt.", src: "einsam" },
    Essen: { t: "Warum Essen und Trinken?", b: "Regelmäßig essen und trinken gibt dem Körper Energie und dem Tag Struktur. In einer kleinen Studie half eine Ernährung mit viel Gemüse, Obst, Vollkorn und Nüssen zusätzlich gegen depressive Beschwerden.", src: "smiles" },
    Abend: { t: "Warum ein fester Rhythmus?", b: "Die Patientenleitlinie Depression empfiehlt eine feste Tagesstruktur. Gleiche Zeiten für Schlafen und Aufstehen geben Halt, wenn sonst vieles wackelt.", src: "nvl" },
    Morgen: { t: "Warum der Start in den Tag?", b: "Aufstehen und den Tag beginnen sind kleine Aktivitäten im Sinne der Verhaltensaktivierung. Diese Methode hat in Studien ähnlich gut abgeschnitten wie kognitive Verhaltenstherapie.", src: "ba" },
    Hilfe: { t: "Warum Hilfe holen?", b: "Depressionen sind gut behandelbar. Psychotherapie, Medikamente oder beides helfen vielen. Die Hausarztpraxis und die 116117 sind gute erste Schritte.", src: "kv" },
    _: { t: "Warum das helfen kann", b: "Kleine Aktivitäten, die guttun, Sinn ergeben oder einfach erledigt werden wollen, sind der Kern der Verhaltensaktivierung. Die Methode hat in Studien ähnlich gut abgeschnitten wie kognitive Verhaltenstherapie. Ob eine einzelne Aufgabe heute hilft, kann niemand versprechen, aber jede ist ein Versuch.", src: "ba" },
  };
  function showWhy(tag) {
    const w = WHY[tag] || WHY._; const src = SRC[w.src];
    $("#why-title").textContent = w.t; $("#why-text").textContent = w.b;
    $("#why-src").innerHTML = src ? `Quelle: <a href="${src[1]}" target="_blank" rel="noopener">${esc(src[0])}</a>` : "";
    $("#why-dialog").showModal();
  }
  const xSvg = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4.5 4.5l9 9M13.5 4.5l-9 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const bulbSvg = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 18h5M10.5 21h3M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2v.5h5v-.5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"/></svg>';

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
    s.rewards.forEach((r) => { if (!/^s\d$/.test(r.bg || "")) r.bg = "s5"; const d = DEFAULT_REWARDS.find((x) => x.id === r.id); if (d) r.cost = d.cost; });
    s.customGoals ??= []; s.customDaily ??= []; s.week ??= null; s.diary ??= {}; s.share ??= null; s.ui ??= {};
    s.profile ??= {}; s.sport ??= null;
    const nd = new Date(Date.now() - 5 * 3600 * 1000); const tk = `${nd.getFullYear()}-${String(nd.getMonth() + 1).padStart(2, "0")}-${String(nd.getDate()).padStart(2, "0")}`;
    Object.keys(s.diary || {}).forEach((k) => {
      const d = s.diary[k]; d.entries ??= [];
      if (k !== tk && (d.text || "").trim()) { d.entries.push({ q: d.q || "", text: d.text, at: new Date(k + "T12:00:00").getTime() }); d.text = ""; }
    });
    s.hidden ??= []; s.again ??= { 1: [], 2: [], 3: [] }; s.seenRewards ??= []; s.dismissedSuggest ??= [];
    s.goalTemplates ??= [...DEFAULT_GOALS, ...s.customGoals].map((g) => ({ ...g }));
    return s;
  }
  function load() { let s = null; try { s = JSON.parse(localStorage.getItem(KEY)); } catch {} return normalize(s); }
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  function save() { persist(); scheduleShareSync(); }

  // ---------- Datum ----------
  const pad = (n) => String(n).padStart(2, "0");
  const dayKey = (d = nowL()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  function monday(d = nowL()) { const m = new Date(d); m.setHours(12, 0, 0, 0); m.setDate(m.getDate() - ((m.getDay() + 6) % 7)); return m; }
  function isoWeek(d = nowL()) {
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
  // Punkte nach Aufwand, nicht nach Menge. Siehe „So funktionieren Punkte“ bei Belohnungen.
  const DAILY_CAP = 80;
  function ptsFor(t) {
    if (t.here) return 5;
    if (t.big) return t.tag === "Hilfe" ? 30 : 25;
    if (t.sportId || /^r-/.test(t.id)) return 20;
    if (t.goalId) return 10;
    if (t.fun || t.tag === "Freude") return 5;
    if (t.custom) return 10;
    if (t.id === "aufstehen") return 10;
    return { 1: 5, 2: 10, 3: 15 }[t.level] || 5;
  }
  function addPoints(n) {
    S.points = Math.max(0, S.points + n);
    const pill = $(".points-pill"); pill.classList.remove("bump"); void pill.offsetWidth; pill.classList.add("bump");
  }
  const tage = (n) => `${n} ${n === 1 ? "Tag" : "Tage"}`;
  const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
  const setBar = (el, frac) => { el.style.transform = `scaleX(${Math.max(0, Math.min(1, frac))})`; };
  const checkSvg = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><polyline points="3,9.5 7.5,14 15,4.5" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const heartSvg = '<span class="heart-icon"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5c-.4 0-.8-.1-1.1-.4C7.3 17.2 3 13.6 3 9.4 3 6.6 5.1 4.5 7.7 4.5c1.7 0 3.2.9 4.3 2.3 1.1-1.4 2.6-2.3 4.3-2.3 2.6 0 4.7 2.1 4.7 4.9 0 4.2-4.3 7.8-7.9 10.7-.3.3-.7.4-1.1.4z"/><ellipse class="shine" cx="8" cy="8.6" rx="1.6" ry="1.1" transform="rotate(-30 8 8.6)"/></svg></span>';

  function showPoints() {
    $("#points").textContent = S.points;
    $("#points-pill").hidden = !(S.points > 0);
  }

  // ---------- Navigation ----------
  const TABS = ["heute", "woche", "tagebuch", "belohnungen", "verstehen", "mehr", "reden", "teilen", "ueber", "koerper", "notfall", "bericht", "rechtliches"];
  const NAV_PARENT = { reden: "mehr", teilen: "mehr", verstehen: "mehr", ueber: "mehr", koerper: "mehr", notfall: "mehr", bericht: "mehr", rechtliches: "mehr" };
  function route() {
    const h = location.hash.slice(1);
    if (h.startsWith("freund/")) return showFriend(h.split("/")[1]);
    document.body.classList.remove("friend");
    const name = TABS.includes(h) ? h : "heute";
    document.querySelectorAll(".tab").forEach((t) => (t.hidden = t.dataset.name !== name));
    document.querySelectorAll("[data-tab]").forEach((a) => {
      const inBottom = !!a.closest(".bottom-nav");
      const on = a.dataset.tab === name || (inBottom && a.dataset.tab === NAV_PARENT[name]) || (!inBottom && !["verstehen", "koerper"].includes(name) && a.dataset.tab === NAV_PARENT[name]);
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (name === "tagebuch") renderDiary();
    if (name === "teilen") renderShare();
    if (name === "mehr") renderInstall();
    if (name === "ueber") renderProfile();
    if (name === "notfall") renderKit();
    if (name === "bericht") renderReport();
    if (name === "verstehen") renderCourse();
    if (name === "woche") { renderInsights(); renderLater(); }
    if (name === "koerper") { renderSport(); renderRecipes(); }
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);

  // ---------- Heute ----------
  const today = () => S.days[dayKey()];

  function buildTasks(energy, slot = slotNow()) {
    const hidden = new Set(S.hidden);
    const coreIds = CORE_BY_SLOT[slot];
    const core = coreIds.filter((id) => !hidden.has(id)).map((id) => POOL.find((p) => p.id === id));
    const favs = (S.again[energy] || []).filter((f) => !hidden.has(f.id) && !coreIds.includes(f.id) && fits(f, slot));
    const personal = energy >= 2 ? shuffle(personalTasks().filter((t) => fits(t, slot))).slice(0, 1) : [];
    const picked = [...core];
    const extras = [];
    const maxX = slot === "nacht" ? Math.min(EXTRA[energy], 1) : EXTRA[energy];
    const pushX = (p) => { if (p && extras.length < maxX && !picked.some((x) => x.id === p.id) && !extras.some((x) => x.id === p.id)) extras.push(p); };
    favs.slice(0, 2).forEach(pushX); personal.forEach(pushX);
    const rest = shuffle(POOL.filter((p) => p.level <= energy && !hidden.has(p.id) && !coreIds.includes(p.id) && fits(p, slot)));
    for (const p of rest) { if (!extras.some((x) => x.tag === p.tag)) pushX(p); }
    rest.forEach(pushX);
    const custom = S.customDaily.filter((c) => !hidden.has(c.id)).map((c) => ({ ...c }));
    return [...picked, ...extras, ...custom].map((p) => ({ ...p, done: false }));
  }

  function setEnergy(level) {
    const d = today();
    if (d && d.tasks) {
      const kept = d.tasks.filter(isOwnChoice);
      const fresh = buildTasks(level).filter((t) => !t.custom && !kept.some((k) => k.id === t.id));
      d.tasks = [...kept, ...fresh];
      d.energy = level; d.slot = slotNow();
    } else {
      S.days[dayKey()] = { energy: level, tasks: buildTasks(level), slot: slotNow() };
    }
    save(); renderAll();
  }

  // Wechselt die Tageszeit, werden offene Aufgaben, die nicht mehr passen, still ersetzt.
  // Abends verschwindet also „Aus dem Bett aufstehen“, nachts bleibt nur Ruhiges.
  function refitToday() {
    const d = today(); if (!d || !d.tasks) return false;
    const slot = slotNow();
    if (d.slot === slot) return false;
    d.slot = slot;
    const coreIds = CORE_BY_SLOT[slot];
    const has = (id) => d.tasks.some((x) => x.id === id);
    d.tasks = d.tasks.flatMap((t) => {
      if (fits(t, slot)) return [t];
      const wasCore = Object.values(CORE_BY_SLOT).some((ids) => ids.includes(t.id));
      let next = null;
      if (wasCore) {
        const id = coreIds.find((c) => !has(c) && !S.hidden.includes(c));
        next = id && POOL.find((p) => p.id === id);
      } else if (slot !== "nacht") {
        const opts = shuffle(POOL.filter((p) => p.level <= Math.max(d.energy, 1) && !S.hidden.includes(p.id) && !has(p.id) && fits(p, slot)));
        next = opts.find((p) => p.tag === t.tag) || opts[0];
      }
      if (!next) return [];
      const n = { ...next, done: false };
      d.tasks.push(n); // vorläufig, damit has() die neue Aufgabe kennt
      return [n];
    }).filter((t, i, arr) => arr.findIndex((x) => x.id === t.id) === i);
    return true;
  }

  function toggleTask(id) {
    const d = today(); const t = d && d.tasks.find((x) => x.id === id); if (!t) return;
    t.done = !t.done;
    if (t.done) {
      const room = Math.max(0, DAILY_CAP - (d.earned || 0));
      t.earned = Math.min(ptsFor(t), room); d.earned = (d.earned || 0) + t.earned;
      if (t.earned) addPoints(t.earned); S.totalDone++;
      if (["zaehne", "aufstehen"].includes(t.id)) S.flags[t.id] = true;
      if (t.custom) S.flags.own = true;
      if (t.big) S.flags.big = true;
      if (t.outside) { S.flags.outside = true; bumpGoal("g-raus"); }
      if (t.contact) { S.flags.contact = true; bumpGoal("g-kontakt"); }
      if (t.fun) bumpGoal("g-spass");
      if (t.goalId) bumpGoal(t.goalId);
      if (t.sportId) { ensureSport(); const it = S.sport.items.find((x) => x.id === t.sportId); if (it && !it.done) { it.done = true; S.flags.sport = true; } }
      toast(t.earned ? PRAISE[Math.floor(Math.random() * PRAISE.length)] + ` +${t.earned}` : "Geschafft. Für heute sind alle Punkte gesammelt, das hier ist einfach für dich.");
    } else {
      const back = t.earned ?? ptsFor(t); addPoints(-back); d.earned = Math.max(0, (d.earned || 0) - back); t.earned = 0; S.totalDone = Math.max(0, S.totalDone - 1);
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
    const opts = shuffle(POOL.filter((p) => p.level <= Math.max(d.energy, 1) && p.id !== id && !S.hidden.includes(p.id) && !d.tasks.some((x) => x.id === p.id) && fits(p)));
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
    const options = shuffle(POOL.filter((p) => p.level <= Math.max(d.energy, 2) && !S.hidden.includes(p.id) && !d.tasks.some((t) => t.id === p.id) && fits(p)));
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

  // Ein ruhiger Satz unter der Begrüßung, jeden Tag ein anderer. Später durch echte Sätze aus dem Nutzertest ersetzen.
  const HERO_LINES = [
    "Schön, dass du reinschaust.",
    "Du darfst klein anfangen.",
    "Fang mit dem Leichtesten an.",
    "Langsam ist auch ein Tempo.",
    "Du musst heute nichts beweisen.",
    "Pausen zählen auch.",
    "Ein Glas Wasser ist schon ein Anfang.",
    "Was heute nicht geht, darf warten.",
  ];
  function renderToday() {
    $("#today-date").textContent = new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" });
    const h = new Date().getHours(); const slot = slotNow(h);
    const hello = h < 5 ? "Hallo, Nachteule." : h < 11 ? "Guten Morgen." : h < 18 ? "Hallo." : "Guten Abend.";
    const nm = (S.profile.name || "").trim();
    $("#greeting").textContent = nm ? hello.replace(".", ", " + nm + ".") : hello;
    $("#hero-line").textContent = slot === "nacht" ? "Es ist spät. Mach es dir leicht." : HERO_LINES[Math.floor(fromKey(dayKey()).getTime() / 86400000) % HERO_LINES.length];
    $("#diary-prompt-mini").textContent = promptFor(dayKey());
    renderSuggest(); renderLetter();

    const d = today();
    $("#checkin").hidden = !!d;
    $("#checkin h2").textContent = slot === "nacht" ? "Es ist spät. Wie viel Kraft hast du gerade?" : "Wie viel Kraft hast du heute?";
    document.querySelector(".tasks-card").hidden = !d;
    if (!d) return;

    $("#energy-note").textContent = slot === "nacht" ? "Es ist spät. Jetzt geht es nur noch ums Runterkommen." : ENERGY_NOTE[d.energy];
    $("#together").hidden = slot === "nacht";
    renderFeel(); renderRoutines(); loadTogether();
    const done = d.tasks.filter((t) => t.done).length;
    $("#task-count").textContent = done ? `${done} geschafft` : "";
    setBar($("#day-bar"), d.tasks.length ? done / d.tasks.length : 0);

    const again = new Set((S.again[d.energy] || []).map((f) => f.id));
    // Offene Aufgabe: Hinweis und Punkte in einer Zeile. Erledigte Aufgabe: nur die bekommenen Punkte.
    const meta = (t) => {
      if (t.done) { const e = t.earned ?? ptsFor(t); return e ? `+${e}\u00A0Punkte` : ""; }
      const p = `${ptsFor(t)}\u00A0Punkte`;
      return t.hint ? `${esc(t.hint.replace(/[.!]$/, ""))}\u00A0· ${p}` : p;
    };
    $("#low-mode").hidden = d.energy !== 1;
    // An Tagen mit fast keiner Kraft bleibt die Seite bewusst leer: nur Grundaufgaben und Hilfe.
    ["#starters", "#more-task", "#add-task"].forEach((sel) => ($(sel).hidden = d.energy === 1));
    const row = (t) => `
      <li class="task-wrap"><div class="task-row"><button class="task ${t.done ? "done" : ""}" data-task="${esc(t.id)}" aria-pressed="${t.done}">
        <span class="box">${t.done ? checkSvg : ""}</span>
        <span class="txt"><span class="name">${esc(t.name)}</span>${meta(t) ? `<span class="hint">${meta(t)}</span>` : ""}</span>
      </button><div class="side-btns">${t.here ? "" : `<button class="why-btn" data-why="${esc(t.tag)}" aria-label="Warum hilft das?">${bulbSvg}</button>`}${t.here || t.done ? "" : `<button class="why-btn nope-btn ${openNope === t.id ? "on" : ""}" data-nope="${esc(t.id)}" aria-expanded="${openNope === t.id}" aria-label="Passt gerade nicht">${xSvg}</button>`}</div></div>
      ${t.here ? "" : t.done
        ? `<div class="task-more"><button class="link-btn ${again.has(t.id) ? "on" : ""}" data-again="${esc(t.id)}" aria-pressed="${again.has(t.id)}">${again.has(t.id) ? "Kommt an ähnlichen Tagen wieder" : "Würde ich wieder machen"}</button></div>`
        : openNope === t.id
          ? `<div class="nope" role="group" aria-label="Passt gerade nicht">
              <button class="btn" data-other="${esc(t.id)}">Etwas anderes</button>
              <button class="btn" data-hide="${esc(t.id)}">Nicht mehr vorschlagen</button>
            </div>`
          : ""}
      </li>`;
    const open = d.tasks.filter((t) => !t.done), doneT = d.tasks.filter((t) => t.done);
    $("#task-list").innerHTML = open.length ? open.map(row).join("") : '<li class="muted">Alles für heute erledigt. Mehr musst du nicht tun.</li>';
    $("#done-box").hidden = !doneT.length;
    $("#done-summary").textContent = `Erledigt für heute (${doneT.length})`;
    $("#done-list").innerHTML = doneT.map(row).join("");

    renderLater();
  }
  function renderLater() {
    const d = today();
    $("#later-list").innerHTML = LATER.map((l) => {
      const taken = !!d && d.tasks.some((t) => t.id === l.id);
      return `<li class="later-item"><span>${esc(l.name)} <span class="muted small">+${ptsFor({ ...l, big: true })}</span></span>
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
    $("#week-card").hidden = wins === 0;
    $("#days-count").textContent = wins;
    $("#days-sub").textContent = wins === 1 ? "Tag mit einem kleinen Sieg" : "Tage mit einem kleinen Sieg";
    $("#week-note").textContent = "Kein Tag geht verloren. Jeder Tag mit einem Haken zählt, egal wann.";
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
    const recent = Object.keys(S.diary).sort().reverse().slice(0, 7).map(diaryTexts).join(" \n ");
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

  // ---------- Über mich ----------
  const JOYS = ["Musik", "Lesen", "Serien und Filme", "Malen oder Zeichnen", "Kochen oder Backen", "Natur", "Spiele", "Tiere", "Schreiben", "Fotografieren", "Handarbeit", "Freunde treffen"];
  const SPORTS = ["Spazieren", "Laufen", "Yoga", "Krafttraining", "Radfahren", "Schwimmen", "Tanzen", "Boxen", "Dehnen zu Hause", "Mannschaftssport"];
  const QUESTIONS = [
    { id: "name", type: "text", label: "Wie soll Ambra dich nennen?", ph: "Dein Name oder Spitzname" },
    { id: "joys", type: "multi", label: "Was hat dir früher Freude gemacht?", help: "Auch wenn es gerade keinen Spaß macht.", opts: JOYS },
    { id: "joysOther", type: "text", label: "Noch etwas anderes, das dir Freude macht?", ph: "zum Beispiel Gitarre spielen" },
    { id: "people", type: "text", label: "Wer ist dir wichtig?", help: "Namen mit Komma trennen. Ambra schlägt dann vor, ihnen zu schreiben.", ph: "zum Beispiel Mama, Lena, Tom" },
    { id: "sports", type: "multi", label: "Welche Bewegung magst du, oder könntest du dir vorstellen?", opts: SPORTS },
    { id: "diet", type: "single", label: "Wie isst du?", opts: ["Alles", "Pescetarisch", "Vegetarisch", "Vegan"] },
    { id: "foodLikes", type: "text", label: "Was isst du gern?", ph: "zum Beispiel Pasta, Suppen, Obst" },
    { id: "foodNo", type: "text", label: "Was magst du nicht oder verträgst du nicht?", help: "Rezepte mit diesen Zutaten blendet Ambra aus.", ph: "zum Beispiel Bohnen, Nüsse" },
    { id: "cookTime", type: "single", label: "Wie viel Zeit hast du meistens zum Kochen?", opts: ["Kaum, lieber ohne Kochen", "Etwa 15 Minuten", "Gern auch länger"] },
    { id: "bestTime", type: "single", label: "Wann am Tag hast du meistens am meisten Kraft?", opts: ["Morgens", "Mittags", "Abends", "Ganz unterschiedlich"] },
    { id: "helps", type: "text", label: "Was hilft dir, wenn es schwer ist?", ph: "zum Beispiel Musik, eine Dusche, mit jemandem reden" },
    { id: "drains", type: "text", label: "Was kostet dich gerade besonders viel Kraft?", ph: "zum Beispiel Uni, Aufstehen, Einkaufen" },
    { id: "rewardIdeas", type: "text", label: "Was wäre eine schöne Belohnung für dich?", help: "Ambra macht daraus Vorschläge für deine Belohnungen.", ph: "zum Beispiel ein Kinoabend, neue Socken, ein Bad" },
    { id: "about", type: "area", label: "Über mich", help: "Alles, was du Ambra sonst noch über dich erzählen möchtest.", ph: "Ich bin …" },
  ];
  const answered = () => QUESTIONS.filter((q) => { const v = S.profile[q.id]; return Array.isArray(v) ? v.length : (v || "").trim(); }).length;
  function renderProfile() {
    $("#profile-form").innerHTML = QUESTIONS.map((q) => {
      const v = S.profile[q.id];
      const help = q.help ? `<span class="help">${esc(q.help)}</span>` : "";
      if (q.type === "multi" || q.type === "single") {
        const kind = q.type === "multi" ? "checkbox" : "radio";
        return `<fieldset class="q"><legend>${esc(q.label)}</legend>${help}<div class="opt-grid">${q.opts.map((o) => {
          const on = q.type === "multi" ? (v || []).includes(o) : v === o;
          return `<label class="opt"><input type="${kind}" name="${q.id}" value="${esc(o)}" ${on ? "checked" : ""}> ${esc(o)}</label>`; }).join("")}</div></fieldset>`;
      }
      const field = q.type === "area"
        ? `<textarea id="q-${q.id}" name="${q.id}" class="field" rows="5" maxlength="2000" placeholder="${esc(q.ph || "")}">${esc(v || "")}</textarea>`
        : `<input id="q-${q.id}" name="${q.id}" class="field" maxlength="200" placeholder="${esc(q.ph || "")}" value="${esc(v || "")}">`;
      return `<div class="q"><label for="q-${q.id}">${esc(q.label)}</label>${help}${field}</div>`;
    }).join("") + '<p class="small muted">Wird automatisch gespeichert.</p>';
    renderProfileProgress();
  }
  function renderProfileProgress() {
    const n = answered();
    $("#profile-progress").textContent = `${n} von ${QUESTIONS.length} beantwortet`;
    setBar($("#profile-bar"), n / QUESTIONS.length);
  }
  function onProfileInput(e) {
    const el = e.target; const q = QUESTIONS.find((x) => x.id === el.name); if (!q) return;
    if (q.type === "multi") S.profile[q.id] = [...document.querySelectorAll(`input[name="${q.id}"]:checked`)].map((x) => x.value);
    else S.profile[q.id] = el.value;
    const first = !S.flags.profile && answered() >= 3;
    if (first) { S.flags.profile = true; checkStickers(); toast("Danke, dass du Ambra etwas über dich erzählst."); }
    persist(); renderProfileProgress();
  }
  function renderProfileNudge() {
    const last = S.ui.profileNudge ? fromKey(S.ui.profileNudge) : null;
    const days = last ? (fromKey(dayKey()) - last) / 86400000 : 99;
    $("#profile-nudge").hidden = answered() >= 8 || days < 3 || (S.ui.visits || 0) < 2;
  }
  const list = (v) => (v || "").split(/[,;\n]+/).map((x) => x.trim()).filter(Boolean);
  const JOY_TASKS = {
    "Musik": "Ein Lied hören, das du liebst", "Lesen": "Fünf Seiten lesen", "Serien und Filme": "Eine Folge deiner Lieblingsserie schauen",
    "Malen oder Zeichnen": "Zehn Minuten malen oder kritzeln", "Kochen oder Backen": "Etwas Kleines backen oder kochen", "Natur": "Fünf Minuten ins Grüne",
    "Spiele": "Eine Runde deines Lieblingsspiels", "Tiere": "Zeit mit einem Tier verbringen", "Schreiben": "Ein paar Sätze nur für dich schreiben",
    "Fotografieren": "Ein schönes Foto machen", "Handarbeit": "Zehn Minuten Handarbeit", "Freunde treffen": "Eine Freundin oder einen Freund fragen, ob ihr euch seht",
  };
  function personalTasks() {
    const P = S.profile, out = [];
    list(P.people).slice(0, 5).forEach((n) => out.push({ id: "pp-" + n.toLowerCase(), name: `${n} kurz schreiben`, hint: "Jemand, der dir wichtig ist.", tag: "Kontakt", contact: true, pts: 15, level: 1 }));
    (P.joys || []).forEach((j) => JOY_TASKS[j] && out.push({ id: "pj-" + j.toLowerCase().replace(/\W+/g, "-"), name: JOY_TASKS[j], hint: "Hat dir früher Freude gemacht.", tag: "Freude", fun: true, pts: 15, level: 1 }));
    list(P.joysOther).slice(0, 3).forEach((j) => out.push({ id: "po-" + j.toLowerCase().replace(/\W+/g, "-"), name: `Zehn Minuten: ${j}`, hint: "Von dir selbst genannt.", tag: "Freude", fun: true, pts: 15, level: 1 }));
    list(P.helps).slice(0, 3).forEach((h) => out.push({ id: "ph-" + h.toLowerCase().replace(/\W+/g, "-"), name: h.charAt(0).toUpperCase() + h.slice(1), hint: "Das hilft dir, hast du gesagt.", tag: "Für dich", pts: 15, level: 1 }));
    return out.filter((t) => !S.hidden.includes(t.id));
  }

  // ---------- Bewegung & Essen ----------
  const SPORT_PLANS = {
    "Spazieren": [["Zehn Minuten spazieren", "Fünf Minuten vor die Tür"], ["Ein Spaziergang zu einem Ort, den du magst", "Einmal um den Block"]],
    "Laufen": [["15 Minuten locker laufen", "Fünf Minuten zügig gehen"], ["Laufen und Gehen im Wechsel, 20 Minuten", "Zehn Minuten gehen"]],
    "Yoga": [["Zehn Minuten Yoga mit einem Video", "Drei Yoga-Haltungen im Bett"], ["20 Minuten sanftes Yoga", "Fünf Minuten Atmen und Dehnen"]],
    "Krafttraining": [["15 Minuten Krafttraining zu Hause", "Zehn Kniebeugen"], ["Ganzkörper-Training, 20 Minuten", "Fünf Liegestütze an der Wand"]],
    "Radfahren": [["20 Minuten Rad fahren", "Zehn Minuten Rad fahren"], ["Mit dem Rad zu einem Ziel fahren", "Das Rad aufpumpen, vielleicht fährst du morgen"]],
    "Schwimmen": [["30 Minuten schwimmen", "Die Badetasche packen"], ["Ins Schwimmbad oder an den See", "Eine warme Dusche nehmen"]],
    "Tanzen": [["Zu drei Liedern tanzen", "Zu einem Lied bewegen"], ["15 Minuten tanzen, wie du willst", "Ein Lied laut hören und mitwippen"]],
    "Boxen": [["15 Minuten Schattenboxen", "Drei Runden à eine Minute"], ["Ein Boxtraining besuchen", "Fünf Minuten Seilspringen oder Schattenboxen"]],
    "Dehnen zu Hause": [["Zehn Minuten dehnen", "Eine Minute strecken"], ["Dehnen am Abend, 15 Minuten", "Drei Dehnübungen im Bett"]],
    "Mannschaftssport": [["Bei einem Training mitmachen", "Jemanden fragen, ob ihr zusammen spielt"], ["Ein Spiel mit Freunden", "Zehn Minuten mit einem Ball draußen"]],
  };
  function ensureSport() {
    const wk = weekKey();
    const prefs = (S.profile.sports || []).filter((x) => SPORT_PLANS[x]);
    const sig = prefs.join("|");
    if (S.sport && S.sport.key === wk && (S.sport.sig === sig || S.sport.items.some((x) => x.done))) return;
    const pool = (prefs.length ? prefs : ["Spazieren", "Dehnen zu Hause", "Yoga"]);
    const items = [];
    for (let i = 0; i < 3; i++) {
      const sp = pool[i % pool.length]; const [full, short] = SPORT_PLANS[sp][Math.floor(i / pool.length) % 2];
      items.push({ id: `sp-${i}`, sport: sp, name: full, short, done: false });
    }
    S.sport = { key: wk, sig, items }; persist();
  }
  function renderSport() {
    ensureSport();
    const n = S.sport.items.filter((x) => x.done).length;
    $("#sport-count").textContent = `${n}/3`;
    $("#sport-list").innerHTML = S.sport.items.map((it) => `<li class="sport-item ${it.done ? "done" : ""}">
      <strong>${esc(it.name)}</strong><span class="small muted">Kürzere Variante: ${esc(it.short)}</span>
      <div class="row-gap">${it.done ? '<span class="small">Geschafft. Stark.</span><button class="link-btn" data-sport-undo="' + it.id + '">Zurück</button>' : `<button class="btn" data-sport-done="${it.id}">Geschafft</button><button class="btn" data-sport-today="${it.id}">Heute vornehmen</button>`}</div></li>`).join("");
    $("#body-profile-hint").innerHTML = (S.profile.sports || []).length || S.profile.diet ? "" : 'Tipp: Unter <a href="#ueber">Über mich</a> kannst du angeben, welche Bewegung du magst und was du isst. Dann passen die Vorschläge besser.';
    
  }
  function sportDone(id, val = true) {
    ensureSport(); const it = S.sport.items.find((x) => x.id === id); if (!it || it.done === val) return;
    it.done = val; addPoints(val ? 20 : -20);
    if (val) { S.flags.sport = true; checkStickers(); toast("Bewegung geschafft. +20"); }
    save(); renderAll();
  }
  function sportToToday(id) {
    ensureSport(); const it = S.sport.items.find((x) => x.id === id); if (!it) return;
    if (!today()) S.days[dayKey()] = { energy: 2, tasks: buildTasks(2) };
    const tid = "s-" + id + "-" + weekKey();
    if (today().tasks.some((t) => t.id === tid)) { toast("Steht schon bei Heute."); return; }
    today().tasks.unshift({ id: tid, name: it.name, hint: `Kürzer geht auch: ${it.short}`, tag: "Bewegung", pts: 30, level: 2, sportId: id, done: false });
    save(); renderAll(); location.hash = "#heute"; toast("Steht jetzt oben bei Heute.");
  }
  const RECIPES = [
    { n: "Haferflocken mit Obst und Nüssen", diet: "vegan", time: 0, i: ["Haferflocken", "Pflanzendrink oder Milch", "1 Banane oder Beeren", "Ein paar Nüsse"], s: ["Haferflocken mit Pflanzendrink oder Milch übergießen.", "Obst klein schneiden und darauf geben.", "Nüsse darüber streuen."] },
    { n: "Vollkornbrot mit Hummus und Gemüse", diet: "vegan", time: 0, i: ["Vollkornbrot", "Hummus", "Gurke", "Tomate"], s: ["Brot mit Hummus bestreichen.", "Gurke und Tomate in Scheiben darauf legen."] },
    { n: "Joghurt mit Beeren und Walnüssen", diet: "veg", time: 0, i: ["Naturjoghurt", "Beeren, auch tiefgekühlt", "Walnüsse", "Etwas Honig"], s: ["Joghurt in eine Schale geben.", "Beeren und Walnüsse darüber, etwas Honig dazu."] },
    { n: "Griechischer Salat mit Brot", diet: "veg", time: 15, i: ["Gurke", "Tomaten", "Rote Zwiebel", "Feta", "Oliven", "Olivenöl", "Brot"], s: ["Gemüse klein schneiden.", "Feta zerbröseln, Oliven dazu.", "Mit Olivenöl, Salz und Pfeffer anmachen, Brot dazu."] },
    { n: "Rührei mit Spinat auf Vollkorntoast", diet: "veg", time: 15, i: ["2 Eier", "Eine Handvoll Spinat", "Vollkorntoast", "Salz, Pfeffer"], s: ["Spinat in der Pfanne kurz zusammenfallen lassen.", "Eier verquirlen, dazugeben und langsam stocken lassen.", "Auf dem Toast essen."] },
    { n: "Pasta mit Tomaten, Spinat und Feta", diet: "veg", time: 15, i: ["Vollkornpasta", "Kirschtomaten", "Spinat", "Feta", "Knoblauch", "Olivenöl"], s: ["Pasta kochen.", "Tomaten und Knoblauch in Olivenöl anbraten, Spinat dazu.", "Mit der Pasta mischen und Feta darüber bröseln."] },
    { n: "Linsen-Tomaten-Suppe", diet: "vegan", time: 30, i: ["Rote Linsen", "Dose Tomaten", "Zwiebel", "Karotte", "Gemüsebrühe", "Kreuzkümmel"], s: ["Zwiebel und Karotte klein schneiden und andünsten.", "Linsen, Tomaten und Brühe dazu, 20 Minuten köcheln.", "Würzen und nach Lust pürieren."] },
    { n: "Tofu-Gemüse-Pfanne mit Reis", diet: "vegan", time: 30, i: ["Tofu", "Paprika", "Brokkoli", "Sojasoße", "Reis"], s: ["Reis kochen.", "Tofu würfeln und knusprig braten.", "Gemüse dazu, mit Sojasoße abschmecken."] },
    { n: "Ofengemüse mit Kichererbsen und Joghurt-Dip", diet: "veg", time: 30, i: ["Kartoffeln oder Süßkartoffeln", "Paprika", "Zucchini", "Kichererbsen aus der Dose", "Joghurt", "Olivenöl"], s: ["Gemüse schneiden, mit Kichererbsen und Olivenöl aufs Blech.", "Bei 200 Grad etwa 25 Minuten backen.", "Joghurt mit Salz und Zitrone als Dip."] },
    { n: "Thunfisch-Tomaten-Pasta", diet: "pesc", time: 15, i: ["Vollkornpasta", "Dose Thunfisch", "Dose Tomaten", "Knoblauch", "Oliven"], s: ["Pasta kochen.", "Tomaten mit Knoblauch kurz köcheln, Thunfisch und Oliven dazu.", "Mit der Pasta mischen."] },
    { n: "Lachs aus dem Ofen mit Kartoffeln und Brokkoli", diet: "pesc", time: 30, i: ["Lachsfilet", "Kleine Kartoffeln", "Brokkoli", "Zitrone", "Olivenöl"], s: ["Kartoffeln halbieren, mit Olivenöl 15 Minuten bei 200 Grad backen.", "Lachs und Brokkoli dazu legen, weitere 12 Minuten.", "Mit Zitrone beträufeln."] },
    { n: "Hähnchen-Gemüse-Pfanne mit Reis", diet: "meat", time: 30, i: ["Hähnchenbrust", "Paprika", "Zucchini", "Reis", "Paprikapulver"], s: ["Reis kochen.", "Hähnchen in Streifen braten.", "Gemüse dazu und würzen."] },
  ];
  const DIET_RANK = { vegan: 0, veg: 1, pesc: 2, meat: 3 };
  const USER_RANK = { "Vegan": 0, "Vegetarisch": 1, "Pescetarisch": 2, "Alles": 3 };
  function renderRecipes() {
    const P = S.profile; const maxRank = USER_RANK[P.diet] ?? 3;
    const no = list(P.foodNo).map((x) => x.toLowerCase());
    const maxTime = P.cookTime === "Kaum, lieber ohne Kochen" ? 0 : P.cookTime === "Etwa 15 Minuten" ? 15 : 99;
    const likes = list(P.foodLikes).map((x) => x.toLowerCase());
    let rs = RECIPES.filter((r) => DIET_RANK[r.diet] <= maxRank && !no.some((x) => (r.n + " " + r.i.join(" ")).toLowerCase().includes(x)));
    const fit = rs.filter((r) => r.time <= maxTime); if (fit.length >= 3) rs = fit;
    const score = (r) => likes.filter((l) => (r.n + " " + r.i.join(" ")).toLowerCase().includes(l)).length;
    rs = rs.slice().sort((a, b) => score(b) - score(a) || a.time - b.time).slice(0, 6);
    const parts = [];
    if (P.diet) parts.push(P.diet); if (no.length) parts.push(`ohne ${list(P.foodNo).join(", ")}`); if (P.cookTime) parts.push(P.cookTime);
    $("#food-filter").textContent = parts.length ? `Passend zu dir: ${parts.join(", ")}.` : "Einfache, günstige Rezepte im Stil der Mittelmeerküche.";
    $("#recipe-list").innerHTML = rs.length ? rs.map((r, i) => `<article class="recipe">
      <h3>${esc(r.n)}</h3><span class="meta">${r.time === 0 ? "Ohne Kochen, etwa 5 Minuten" : `Etwa ${r.time} Minuten`}</span>
      <details><summary>Zutaten und Schritte</summary><ul>${r.i.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><ol>${r.s.map((x) => `<li>${esc(x)}</li>`).join("")}</ol></details>
      <button class="btn" data-recipe="${esc(r.n)}">Heute vornehmen</button></article>`).join("") : '<p class="small muted">Mit deinen Angaben passt gerade kein Rezept. Ändere unter Über mich, was du nicht magst.</p>';
  }
  function recipeToToday(name) {
    if (!today()) S.days[dayKey()] = { energy: 2, tasks: buildTasks(2) };
    const tid = "r-" + name.toLowerCase().replace(/\W+/g, "-");
    if (today().tasks.some((t) => t.id === tid)) { toast("Steht schon bei Heute."); return; }
    today().tasks.unshift({ id: tid, name: `Kochen: ${name}`, hint: "Das Rezept steht unter Bewegung und Essen.", tag: "Essen", pts: 30, level: 2, done: false });
    save(); renderAll(); location.hash = "#heute"; toast("Steht jetzt oben bei Heute.");
  }
  function rewardSuggestions() {
    return list(S.profile.rewardIdeas).filter((r) => !S.rewards.some((x) => x.name.toLowerCase() === r.toLowerCase())).slice(0, 3);
  }

  // ---------- Gefühl benennen ----------
  const FEELINGS = [
    { g: "Wenig Energie, unangenehm", w: ["müde", "leer", "traurig", "erschöpft", "einsam"] },
    { g: "Viel Energie, unangenehm", w: ["unruhig", "ängstlich", "gereizt", "überfordert"] },
    { g: "Wenig Energie, angenehm", w: ["ruhig", "erleichtert", "geborgen", "zufrieden"] },
    { g: "Viel Energie, angenehm", w: ["hoffnungsvoll", "froh", "motiviert", "dankbar"] },
  ];
  function renderFeel() {
    const d = today(); if (!d) return;
    $("#feel-summary").textContent = d.feeling ? `Gefühl gerade: ${d.feeling}` : "Magst du dein Gefühl benennen?";
    $("#feel-grid").innerHTML = FEELINGS.map((f) => `<div class="feel-group"><span class="small muted">${esc(f.g)}</span><div class="chips">${f.w.map((w) => `<button type="button" class="chip-btn ${d.feeling === w ? "on" : ""}" data-feel="${w}" aria-pressed="${d.feeling === w}">${w}</button>`).join("")}</div></div>`).join("");
  }
  function setFeel(w) {
    const d = today(); if (!d) return;
    d.feeling = d.feeling === w ? null : w; save(); renderFeel();
    $("#feel").open = false;
    if (d.feeling) toast("Danke, dass du hingeschaut hast.");
  }

  // ---------- Was dir hilft (Muster) ----------
  const GROUPS = [
    { id: "out", name: "draußen oder am Licht", test: (t) => t.outside || t.tag === "Licht" },
    { id: "move", name: "in Bewegung", test: (t) => t.tag === "Bewegung" },
    { id: "contact", name: "mit jemandem in Kontakt", test: (t) => t.contact || t.tag === "Kontakt" },
    { id: "fun", name: "etwas Schönes gemacht", test: (t) => t.fun || t.tag === "Freude" },
  ];
  function nextKey(k) { const d = fromKey(k); d.setDate(d.getDate() + 1); return dayKey(d); }
  function insights() {
    const keys = Object.keys(S.days).sort().slice(-60);
    const out = [];
    for (const g of GROUPS) {
      const yes = [], no = [];
      for (const k of keys) {
        const nx = S.days[nextKey(k)]; if (!nx || !nx.energy) continue;
        const did = (S.days[k].tasks || []).some((t) => t.done && g.test(t));
        (did ? yes : no).push(nx.energy);
      }
      if (yes.length >= 3 && no.length >= 3) {
        const a = yes.reduce((x, y) => x + y, 0) / yes.length, b = no.reduce((x, y) => x + y, 0) / no.length;
        if (a - b >= 0.3) out.push({ g, a, b, n: yes.length });
      }
    }
    return out.sort((x, y) => (y.a - y.b) - (x.a - x.b)).slice(0, 3);
  }
  function topFeelings(days = 28) {
    const c = {}; const end = nowL();
    for (let i = 0; i < days; i++) { const d = new Date(end); d.setDate(end.getDate() - i); const f = S.days[dayKey(d)]?.feeling; if (f) c[f] = (c[f] || 0) + 1; }
    return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 3);
  }
  function renderInsights() {
    const ins = insights(); const feels = topFeelings();
    const withEnergy = Object.values(S.days).filter((d) => d.energy).length;
    let html = "";
    if (ins.length) {
      html += '<ul class="plain-list">' + ins.map((x) => `<li>An Tagen, an denen du ${x.g.name} warst, hattest du am nächsten Tag öfter mehr Kraft.</li>`).join("") + "</ul>";
      html += '<p class="small muted">Das ist ein Muster aus deinen eigenen Angaben, kein Beweis. Aber es kann ein Hinweis sein, was dir guttut.</p>';
    } else {
      html += `<p class="small muted">${withEnergy < 10 ? `Sobald du an etwa zwei Wochen deine Kraft angegeben hast, zeigt Ambra dir hier, was dir guttut. Bisher: ${tage(withEnergy)}.` : "Noch zeigt sich kein deutliches Muster. Das ist völlig normal und kann sich mit der Zeit ändern."}</p>`;
    }
    if (feels.length) html += `<p class="small">Deine häufigsten Gefühle in den letzten vier Wochen: ${feels.map(([f, n]) => `${f} (${n}×)`).join(", ")}.</p>`;
    $("#insights").innerHTML = html;
  }

  // ---------- Bescheid sagen ----------
  function openSupport() {
    const sent = S.signal === dayKey();
    $("#sup-signal-title").textContent = sent ? "Heute schon Bescheid gesagt" : "Sagen, dass heute ein schwerer Tag ist";
    $("#sup-signal-text").textContent = !S.share
      ? "Dafür richtest du einmal einen Link für deinen Menschen ein. Das dauert eine Minute."
      : sent ? "Tippen, um es zurückzunehmen." : "Erscheint ganz oben auf der Seite, die dein Mensch über deinen Link sieht.";
    $("#support-dialog").showModal();
  }
  function sendSignal() {
    if (!S.share) { $("#support-dialog").open && $("#support-dialog").close(); location.hash = "#teilen"; toast("Richte zuerst den Link ein. Danach geht Bescheid sagen mit einem Tipp."); return; }
    if (S.signal === dayKey()) { S.signal = null; save(); toast("Zurückgenommen."); }
    else { S.signal = dayKey(); save(); toast("Erledigt. Dein Mensch sieht es auf seiner Seite. Schreiben kannst du zusätzlich."); }
    if ($("#support-dialog").open) $("#support-dialog").close();
  }

  // ---------- Gemeinsam anfangen ----------
  let togetherLoaded = false, tdTimer = null;
  async function loadTogether() {
    if (togetherLoaded) return; togetherLoaded = true;
    try { const r = await fetch("/api/together"); const d = await r.json(); if (d.count > 0) $("#together-text").textContent = `Gerade ${d.count === 1 ? "hat ein Mensch" : "haben " + d.count + " Menschen"} gemeinsam angefangen. Mach mit, fünf Minuten.`; } catch {}
  }
  async function startTogether() {
    let count = 0;
    try { const r = await fetch("/api/together", { method: "POST" }); count = (await r.json()).count || 0; } catch {}
    $("#td-count").textContent = count > 1 ? `Du und ${count - 1} ${count - 1 === 1 ? "anderer Mensch" : "andere"} in den letzten zehn Minuten` : "Du fängst an. Andere kommen dazu.";
    const end = Date.now() + 5 * 60 * 1000;
    const tick = () => {
      const left = Math.max(0, Math.round((end - Date.now()) / 1000));
      $("#td-timer").textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
      if (left <= 0) { clearInterval(tdTimer); $("#together-dialog").close(); toast("Fünf Minuten geschafft. Egal, wie weit du gekommen bist."); }
    };
    tick(); clearInterval(tdTimer); tdTimer = setInterval(tick, 500);
    $("#together-dialog").showModal();
  }

  // ---------- Routinen ----------
  const ROUTINES = [
    { id: "morgen", name: "Sanfter Morgen", steps: ["licht", "wasser", "aufsetzen"], time: "08:30" },
    { id: "abend", name: "Kleiner Abend", steps: ["gesicht", "zaehne", "schlafzeit"], time: "21:30" },
    { id: "raus", name: "Kurz raus", steps: ["kleidung", "balkon", "wasser"], time: "14:00" },
  ];
  function routineForNow() {
    return ROUTINES.find((r) => r.id === { morgen: "morgen", tag: "raus", abend: "abend", nacht: "abend" }[slotNow()]);
  }
  function renderRoutineNow() {
    const r = routineForNow(); const d = today();
    const taken = !d || r.steps.every((sid) => d.tasks.some((t) => t.id === sid));
    $("#routine-now").hidden = taken;
    if (taken) return;
    $("#routine-now").innerHTML = `<span class="small"><strong>${esc(r.name)}</strong>, passend zur Tageszeit<br>${r.steps.map((id) => esc(POOL.find((p) => p.id === id).name)).join(", ")}</span>
      <button class="btn" data-routine="${r.id}">Übernehmen</button>`;
  }
  function renderRoutines() {
    renderRoutineNow();
    $("#routine-list").innerHTML = ROUTINES.map((r) => `<li class="later-item routine"><span><strong>${esc(r.name)}</strong><br><span class="small muted">${r.steps.map((id) => esc(POOL.find((p) => p.id === id).name)).join(", ")}</span></span>
      <span class="row-gap"><button class="btn" data-routine="${r.id}">Heute übernehmen</button><button class="link-btn" data-routine-cal="${r.id}">Tägliche Erinnerung</button></span></li>`).join("");
  }
  function takeRoutine(id) {
    const r = ROUTINES.find((x) => x.id === id); const d = today(); if (!r || !d) return;
    let added = 0;
    for (const sid of r.steps) { if (!d.tasks.some((t) => t.id === sid)) { const p = POOL.find((x) => x.id === sid); if (p) { d.tasks.push({ ...p, done: false, keep: true }); added++; } } }
    $("#routines").open = false; save(); renderToday();
    toast(added ? `„${r.name}“ steht jetzt bei Heute.` : "Die Schritte stehen schon bei Heute.");
  }
  function routineCalendar(id) {
    const r = ROUTINES.find((x) => x.id === id); if (!r) return;
    const t = new Date(); const [hh, mm] = r.time.split(":");
    const ds = `${t.getFullYear()}${pad(t.getMonth() + 1)}${pad(t.getDate())}T${hh}${mm}00`;
    const steps = r.steps.map((sid) => POOL.find((p) => p.id === sid).name).join(", ");
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ambra//DE", "BEGIN:VEVENT", `UID:ambra-${r.id}-${Date.now()}@ambra`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
      `DTSTART:${ds}`, "DURATION:PT10M", "RRULE:FREQ=DAILY", `SUMMARY:Ambra: ${r.name}`, `DESCRIPTION:${steps}. Öffne Ambra: ${location.origin}`, `URL:${location.origin}`,
      "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${r.name}`, "TRIGGER:PT0M", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = `ambra-${r.id}.ics`;
    document.body.appendChild(a); a.click(); a.remove();
    toast(`Öffne die Datei, dann steht „${r.name}“ jeden Tag um ${r.time} in deinem Kalender. Die Uhrzeit kannst du dort ändern.`);
  }

  // ---------- Mini-Kurs ----------
  const COURSE = [
    { learn: 0, act: "Lies den Text in Ruhe. Mehr ist heute nicht zu tun." },
    { learn: 1, act: "Hak heute eine einzige Grundaufgabe ab, egal welche.", link: "#heute" },
    { learn: 2, act: "Nimm dir heute eine Sache aus der Liste und fang an, bevor die Lust kommt.", link: "#heute" },
    { learn: 3, act: "Schreib ins Tagebuch, was du einer guten Freundin sagen würdest, der es so geht wie dir.", link: "#tagebuch" },
    { learn: 9, act: "Fang deinen Notfallkoffer an. Ein Feld reicht für heute.", link: "#notfall" },
  ];
  function renderCourse() {
    S.course ??= { done: [], last: null };
    const done = S.course.done.length;
    const el = $("#course");
    if (done >= COURSE.length) { el.innerHTML = `<h2 class="h-small">Kurs: Depression verstehen in 5 Tagen</h2><p class="small">Geschafft. Alle Texte findest du weiter unten jederzeit wieder.</p>`; return; }
    const lockedToday = S.course.last === dayKey();
    const step = COURSE[done]; const l = LEARN[step.learn];
    el.innerHTML = `<div class="row-between"><h2 class="h-small">Kurs: Depression verstehen in 5 Tagen</h2><span class="small muted num">Tag ${lockedToday ? done : done + 1} von 5</span></div>
      <div class="bar"><div class="bar-fill violet" style="transform:scaleX(${done / COURSE.length})"></div></div>
      ${lockedToday ? '<p class="small">Für heute erledigt. Morgen wartet der nächste Teil, jeden Tag etwa drei Minuten.</p>' : `<h3>${esc(l.t)}</h3>${l.b.map((p) => `<p>${esc(p)}</p>`).join("")}
      <p class="small"><strong>Deine Aufgabe heute:</strong> ${esc(step.act)} ${step.link ? `<a href="${step.link}">Hingehen</a>` : ""}</p>
      <button class="btn primary-btn" id="course-done">Teil ${done + 1} erledigt</button>`}`;
  }
  function courseDone() {
    S.course ??= { done: [], last: null };
    S.course.done.push(dayKey()); S.course.last = dayKey(); save(); renderCourse();
    toast(S.course.done.length >= COURSE.length ? "Kurs geschafft. Das war viel." : "Schön. Morgen geht es weiter.");
  }

  // ---------- Brief an morgen ----------
  function renderLetter() {
    const L = S.letter;
    const show = L && L.text && L.for <= dayKey() && !L.read;
    $("#letter-card").hidden = !show;
    if (show) $("#letter-text").textContent = L.text;
  }
  function saveLetter() {
    const text = $("#letter-input").value.trim(); if (!text) { toast("Schreib zuerst einen Satz."); return; }
    const t = nowL(); t.setDate(t.getDate() + 1);
    S.letter = { text, for: dayKey(t), read: false }; $("#letter-input").value = ""; save();
    toast("Hinterlegt. Morgen früh wartet er bei Heute auf dich.");
  }

  // ---------- Notfallkoffer ----------
  const KIT = [
    { id: "warn", label: "Woran merke ich, dass es kippt?", ph: "zum Beispiel: Ich ziehe mich zurück, schlafe kaum, alles fühlt sich sinnlos an" },
    { id: "self", label: "Was kann ich selbst tun, um mich etwas zu beruhigen?", ph: "zum Beispiel: kalt duschen, rausgehen, Musik, eine Decke" },
    { id: "distract", label: "Welche Menschen oder Orte lenken mich ab?", ph: "zum Beispiel: Café um die Ecke, bei Lena vorbeigehen" },
    { id: "people", label: "Wen kann ich um Hilfe bitten? Mit Telefonnummer.", ph: "zum Beispiel: Mama 0170 …, Tom 0151 …" },
    { id: "pros", label: "Welche Fachleute kann ich erreichen?", ph: "zum Beispiel: Hausarztpraxis, Therapeutin, mit Nummern" },
    { id: "safe", label: "Wie mache ich meine Umgebung sicherer?", ph: "zum Beispiel: Dinge, die mir schaden könnten, jemandem geben" },
    { id: "reasons", label: "Was ist mir wichtig? Wofür lohnt es sich?", ph: "Menschen, Tiere, Pläne, kleine Dinge" },
  ];
  function renderKit() {
    S.kit ??= {};
    const filled = KIT.filter((q) => (S.kit[q.id] || "").trim());
    $("#kit-own").hidden = !filled.length;
    $("#kit-own").innerHTML = filled.length ? `<h2 class="h-small">Was du dir aufgeschrieben hast</h2>${filled.map((q) => `<p class="small"><strong>${esc(q.label)}</strong><br>${esc(S.kit[q.id])}</p>`).join("")}` : "";
    $("#kit-form").innerHTML = KIT.map((q, i) => `<div class="q"><label for="k-${q.id}">${i + 1}. ${esc(q.label)}</label><textarea id="k-${q.id}" name="${q.id}" class="field" rows="2" maxlength="600" placeholder="${esc(q.ph)}">${esc(S.kit[q.id] || "")}</textarea></div>`).join("") + '<p class="small muted">Wird automatisch gespeichert.</p>';
  }

  // ---------- Bericht ----------
  function renderReport() {
    const end = nowL(); end.setHours(12, 0, 0, 0); const start = new Date(end); start.setDate(end.getDate() - 27);
    const keys = []; for (let i = 0; i < 28; i++) { const d = new Date(start); d.setDate(start.getDate() + i); keys.push(dayKey(d)); }
    const en = { 1: 0, 2: 0, 3: 0 }; let wins = 0; const taskCount = {};
    keys.forEach((k) => { const d = S.days[k]; if (!d) return; if (d.energy) en[d.energy]++; if (hasWin(d)) wins++; (d.tasks || []).filter((t) => t.done && !t.here).forEach((t) => (taskCount[t.name] = (taskCount[t.name] || 0) + 1)); });
    const topTasks = Object.entries(taskCount).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const strip = keys.map((k) => { const e = S.days[k]?.energy; return `<span class="rep-day ${e ? "e" + e : ""}" title="${esc(fmtDay(k))}">${fromKey(k).getDate()}</span>`; }).join("");
    const feels = $("#rep-feel").checked ? topFeelings() : [];
    const diary = $("#rep-diary").checked ? keys.slice().reverse().flatMap((k) => (S.diary[k]?.entries || []).map((e) => ({ k, ...e }))).slice(0, 12) : [];
    const ins = insights();
    $("#report").innerHTML = `
      <h2>Bericht aus Ambra</h2>
      <p class="small muted">${esc(fmtDay(keys[0], { day: "numeric", month: "long" }))} bis ${esc(fmtDay(keys[27], { day: "numeric", month: "long", year: "numeric" }))}${S.profile.name ? `, ${esc(S.profile.name)}` : ""}</p>
      <h3>Kraft im Verlauf</h3>
      <div class="rep-strip">${strip}</div>
      <p class="small">Hell: fast keine Kraft. Mittel: ein bisschen. Dunkel: geht ganz gut. Leer: keine Angabe.</p>
      <p>${tage(en[3])} „geht ganz gut“, ${tage(en[2])} „ein bisschen“, ${tage(en[1])} „fast keine Kraft“. ${tage(wins)} mit mindestens einer erledigten Aufgabe.</p>
      ${feels.length ? `<h3>Häufigste Gefühle</h3><p>${feels.map(([f, n]) => `${esc(f)} (${n}×)`).join(", ")}</p>` : ""}
      ${topTasks.length ? `<h3>Was oft geklappt hat</h3><ul class="plain-list">${topTasks.map(([n, c]) => `<li>${esc(n)} (${c}×)</li>`).join("")}</ul>` : ""}
      ${ins.length ? `<h3>Mögliche Muster</h3><ul class="plain-list">${ins.map((x) => `<li>Nach Tagen, an denen ich ${x.g.name} war, hatte ich öfter mehr Kraft.</li>`).join("")}</ul>` : ""}
      ${diary.length ? `<h3>Aus meinem Tagebuch</h3>${diary.map((e) => `<p class="small"><strong>${esc(fmtDay(e.k, { day: "numeric", month: "short" }))}:</strong> ${esc(e.text)}</p>`).join("")}` : ""}
      <h3>Was ich ansprechen möchte</h3>
      <div class="rep-lines"><span></span><span></span><span></span></div>
      <p class="small muted">Selbst erfasst mit Ambra. Keine Diagnose, sondern eigene Angaben.</p>`;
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
      g.rewarded = true; addPoints(20); S.flags.goal = true;
      toast(`Wochenziel geschafft: ${g.name}. +20`);
    }
    if (!S.week.allBonus && S.week.goals.every((x) => x.count >= x.target)) {
      S.week.allBonus = true; addPoints(30);
      setTimeout(() => toast("Alle Wochenziele geschafft. +30 Bonus"), 2700);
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
    $("#week-bonus").textContent = S.week.allBonus ? "Alle geschafft. Was für eine Woche." : "Jedes Ziel bringt 20 Punkte, alle zusammen noch 30 obendrauf.";
    renderCalendar();
  }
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
    const end = nowL(); end.setHours(12, 0, 0, 0);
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
  // Pro Tag beliebig viele Einträge. Das Feld ist ein Entwurf; „Speichern“ oder „Andere Frage“
  // legt ihn als Eintrag ab und leert das Feld.
  const diaryDay = (k) => (S.diary[k] ??= { q: "", text: "", entries: [] });
  function promptFor(k) {
    const d = S.diary[k];
    if (d && d.q) return d.q;
    const n = Math.floor(fromKey(k).getTime() / 86400000);
    return DIARY_PROMPTS[n % DIARY_PROMPTS.length];
  }
  const diaryTexts = (k) => { const d = S.diary[k]; return d ? [...(d.entries || []).map((e) => e.text), d.text || ""].join(" \n ") : ""; };
  let diaryTimer;
  function renderDiary() {
    const k = dayKey(); const d = S.diary[k];
    $("#diary-date").textContent = new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" });
    $("#diary-prompt").textContent = promptFor(k);
    const ta = $("#diary-text");
    if (document.activeElement !== ta) ta.value = (d && d.text) || "";
    $("#diary-saved").textContent = d && (d.text || "").trim() ? "Entwurf gesichert" : "";
    const days = Object.keys(S.diary).filter((x) => (S.diary[x].entries || []).length).sort().reverse();
    $("#diary-list").innerHTML = days.length ? days.map((x) => {
      const e = S.days[x] && S.days[x].energy;
      const items = S.diary[x].entries.map((en, i) => ({ en, i })).reverse();
      return `<article class="diary-day">
        <div class="d-head">${e ? `<span class="e-dot e${e}" role="img" aria-label="${ENERGY_NAME[e]}"></span>` : ""}${x === k ? "Heute" : esc(fmtDay(x))}</div>
        ${items.map(({ en, i }) => `<div class="diary-entry">
          ${en.q ? `<div class="d-q">${esc(en.q)}</div>` : ""}
          <div class="d-text">${esc(en.text)}</div>
          <div class="d-foot"><span class="small muted">${new Date(en.at).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}</span><button class="link-btn" data-diary-del="${x}|${i}">Löschen</button></div>
        </div>`).join("")}
      </article>`;
    }).join("") : '<p class="muted small">Hier erscheinen deine Einträge, sobald du einen speicherst.</p>';
  }
  function rewardDiary(k) {
    const d = diaryDay(k);
    if (!d.rewarded) {
      d.rewarded = true; addPoints(5); S.flags.diary = true; checkStickers();
      showPoints(); renderStickers(); renderRewards();
      return true;
    }
    return false;
  }
  function onDiaryInput() {
    const k = dayKey(); const d = diaryDay(k);
    d.q = promptFor(k); d.text = $("#diary-text").value;
    $("#diary-saved").textContent = "Wird gesichert …";
    clearTimeout(diaryTimer);
    diaryTimer = setTimeout(() => { persist(); $("#diary-saved").textContent = d.text.trim() ? "Entwurf gesichert" : ""; }, 600);
  }
  function commitDiary() {
    const k = dayKey(); const d = diaryDay(k);
    const text = $("#diary-text").value.trim();
    if (!text) return false;
    d.entries.push({ q: promptFor(k), text, at: Date.now() });
    d.text = ""; $("#diary-text").value = "";
    const got = rewardDiary(k);
    toast(got ? "Gespeichert. Ein paar Worte für dich. +5" : "Gespeichert.");
    return true;
  }
  function nextPrompt() {
    const k = dayKey(); const cur = promptFor(k);
    const used = new Set((S.diary[k]?.entries || []).map((e) => e.q));
    const pool = DIARY_PROMPTS.filter((p) => p !== cur && !used.has(p));
    diaryDay(k).q = shuffle(pool.length ? pool : DIARY_PROMPTS.filter((p) => p !== cur))[0];
  }
  function saveDiary() {
    if (!commitDiary()) { toast("Schreib zuerst ein paar Worte. Ein einziges reicht."); $("#diary-text").focus(); return; }
    nextPrompt(); persist(); renderDiary(); renderSuggest(); $("#diary-prompt-mini").textContent = promptFor(dayKey());
  }
  function otherPrompt() {
    commitDiary(); nextPrompt(); persist(); renderDiary(); renderSuggest(); $("#diary-prompt-mini").textContent = promptFor(dayKey());
  }
  async function deleteDiary(ref) {
    const [k, i] = ref.split("|"); const d = S.diary[k]; if (!d || !d.entries[+i]) return;
    const ok = await ask("Eintrag löschen?", [{ type: "note", label: "Der Eintrag ist danach endgültig weg." }], "Löschen");
    if (!ok) return;
    d.entries.splice(+i, 1); persist(); renderDiary();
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
  function renderRewardIdeas() {
    const ideas = rewardSuggestions();
    const box = $("#reward-ideas");
    if (!box) return;
    box.hidden = !ideas.length;
    box.innerHTML = ideas.length ? `<h2 class="h-small">Aus „Über mich“</h2><div class="row-gap">${ideas.map((r) => `<button class="btn" data-reward-idea="${esc(r)}">${esc(r)} hinzufügen</button>`).join("")}</div>` : "";
  }
  function redeem(id) {
    const r = S.rewards.find((x) => x.id === id); if (!r || S.points < r.cost) return;
    addPoints(-r.cost); save(); renderAll(); toast(`Eingelöst: ${r.name}. Genieß es.`);
  }
  let stickerQueue = [];
  function checkStickers() {
    S.stickerDates ??= {};
    for (const st of STICKERS) {
      const [c, g] = st.prog(S);
      if (!S.stickers.includes(st.id) && c >= g) {
        S.stickers.push(st.id); S.stickerDates[st.id] = dayKey();
        stickerQueue.push({ st });
      }
    }
    for (const ch of CHAPTERS) {
      S.chapters ??= [];
      const all = STICKERS.filter((x) => x.ch === ch.id);
      if (!S.chapters.includes(ch.id) && all.every((x) => S.stickers.includes(x.id))) {
        S.chapters.push(ch.id); addPoints(ch.bonus); stickerQueue.push({ chapter: ch });
      }
    }
    if (stickerQueue.length) setTimeout(showNextSticker, 700);
  }
  function showNextSticker() {
    const dlg = $("#sticker-dialog"); if (dlg.open || !stickerQueue.length) return;
    const n = stickerQueue.shift();
    if (n.chapter) {
      $("#sd-kicker").textContent = "Kapitel geschafft";
      $("#sd-art").innerHTML = `<div class="chapter-seal">${n.chapter.name}</div>`;
      $("#sd-name").textContent = `Alle Sticker aus „${n.chapter.name}“`;
      $("#sd-line").textContent = "Ein ganzes Kapitel deines Albums ist voll.";
      $("#sd-points").textContent = `Überraschung: +${n.chapter.bonus} Punkte`;
    } else {
      $("#sd-kicker").textContent = `Neuer Sticker, ${RARITY[n.st.r].name.toLowerCase()}`;
      $("#sd-art").innerHTML = `<div class="sticker-big r${n.st.r}">${stickerSvg(n.st.id, 120)}</div>`;
      $("#sd-name").textContent = n.st.name; $("#sd-line").textContent = n.st.line;
      $("#sd-points").textContent = "";
    }
    showPoints(); renderStickers();
    dlg.showModal();
  }
  function nextSticker() {
    let best = null;
    for (const st of STICKERS) {
      if (S.stickers.includes(st.id)) continue;
      const [c, g] = st.prog(S); const frac = c / g;
      if (g > 1 && c > 0 && (!best || frac > best.frac)) best = { st, c, g, frac };
    }
    return best;
  }
  function renderStickers() {
    S.stickerDates ??= {};
    $("#sticker-count").textContent = `${S.stickers.length} von ${STICKERS.length}`;
    $("#stickers").innerHTML = CHAPTERS.map((ch) => {
      const list = STICKERS.filter((x) => x.ch === ch.id);
      const have = list.filter((x) => S.stickers.includes(x.id)).length;
      return `<section class="chapter">
        <div class="row-between"><h3>${esc(ch.name)}</h3><span class="small muted num">${have}/${list.length}</span></div>
        <p class="small muted">${esc(ch.line)}</p>
        <div class="sticker-grid">${list.map((st) => {
          const got = S.stickers.includes(st.id);
          const [c, g] = st.prog(S);
          return got
            ? `<button class="stk got r${st.r}" data-sticker="${st.id}"><span class="stk-art">${stickerSvg(st.id)}</span><span class="stk-name">${esc(st.name)}</span><span class="stk-meta">${RARITY[st.r].name}</span></button>`
            : `<button class="stk locked" data-sticker="${st.id}"><span class="stk-art">${stickerSvg(st.id)}</span><span class="stk-name">${esc(st.hint)}</span>${g > 1 ? `<span class="stk-bar"><span style="transform:scaleX(${c / g})"></span></span><span class="stk-meta">${c} von ${g}</span>` : `<span class="stk-meta">${RARITY[st.r].name}</span>`}</button>`;
        }).join("")}</div></section>`;
    }).join("");
    const nx = nextSticker();
    $("#next-sticker").textContent = nx ? `Nächster Sticker: „${nx.st.name}“, noch ${nx.g - nx.c} ${nx.st.id.startsWith("t") ? (nx.g - nx.c === 1 ? "Haken" : "Haken") : (nx.g - nx.c === 1 ? "Tag" : "Tage")}.` : "";
  }
  function showStickerInfo(id) {
    const st = STICKERS.find((x) => x.id === id); if (!st) return;
    const got = S.stickers.includes(id);
    $("#sd-kicker").textContent = got ? `${RARITY[st.r].name}, gesammelt am ${fmtDay(S.stickerDates?.[id] || dayKey(), { day: "numeric", month: "long" })}` : "Noch nicht gesammelt";
    $("#sd-art").innerHTML = `<div class="sticker-big ${got ? "r" + st.r : "locked"}">${stickerSvg(id, 120)}</div>`;
    $("#sd-name").textContent = got ? st.name : "Ein Geheimnis";
    $("#sd-line").textContent = got ? st.line : `So bekommst du ihn: ${st.hint}.`;
    $("#sd-points").textContent = "";
    $("#sticker-dialog").showModal();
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
  function openCompany(text) {
    $("#company-text").value = typeof text === "string" ? text : COMPANY_TEXTS[0];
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
      signal: S.signal === dayKey(),
      goals: S.week.goals.filter((g) => g.count > 0).map((g) => ({ name: g.name, count: g.count, target: g.target })).slice(0, 8),
    };
  }
  let shareTimer;
  function scheduleShareSync() {
    if (!S.share) return;
    clearTimeout(shareTimer);
    shareTimer = setTimeout(() => {
      fetch(`/api/share/${S.share.id}`, { method: "PUT", headers: { "content-type": "application/json", "x-share-key": S.share.key }, body: JSON.stringify(shareSummary()) })
        .then((res) => { if (res.status === 404) { S.share = null; persist(); } }).catch(() => {});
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
    $("#friend-card").hidden = true; $("#friend-heart").hidden = true; $("#friend-gift").hidden = true; $("#friend-signal").hidden = true;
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
        // Der Partner sieht nur, was geschafft wurde. Keine Nullen, keine offenen Ziele.
        const todayDone = isToday ? s.today || [] : [];
        const goalsDone = (s.goals || []).filter((g) => g.count > 0);
        $("#friend-today-box").hidden = !todayDone.length;
        $("#friend-today").innerHTML = todayDone.map((t) => `<li>${esc(t)}</li>`).join("");
        $("#friend-week-box").hidden = !(s.weekWins > 0 || goalsDone.length);
        $("#friend-week").textContent = s.weekWins > 0 ? `${s.weekWins} ${s.weekWins === 1 ? "Tag" : "Tage"} mit einem kleinen Sieg.` : "";
        $("#friend-goals").innerHTML = goalsDone.map((g) => `<li>${esc(g.name)}: ${g.count >= g.target ? "geschafft" : g.count === 1 ? "schon einmal" : `schon ${g.count} Mal`}</li>`).join("");
        $("#friend-empty").hidden = !$("#friend-today-box").hidden || !$("#friend-week-box").hidden;
        $("#friend-updated").textContent = s.updatedAt ? `Zuletzt aktualisiert: ${new Date(s.updatedAt).toLocaleString("de-DE", { weekday: "long", hour: "2-digit", minute: "2-digit" })}` : "";
        $("#friend-card").hidden = false; $("#friend-heart").hidden = false;
        $("#friend-signal").hidden = !(s.signal && s.date === dayKey());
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
    const sk = e.target.closest("[data-sticker]"); if (sk) return showStickerInfo(sk.dataset.sticker);
    const dd = e.target.closest("[data-diary-del]"); if (dd) return deleteDiary(dd.dataset.diaryDel);
    const np = e.target.closest("[data-nope]"); if (np) { openNope = openNope === np.dataset.nope ? null : np.dataset.nope; return renderToday(); }
    const sm = e.target.closest("[data-smaller]"); if (sm) return onSmaller(sm.dataset.smaller);
    const ot = e.target.closest("[data-other]"); if (ot) return onOther(ot.dataset.other);
    const hd = e.target.closest("[data-hide]"); if (hd) return onHide(hd.dataset.hide);
    const ag = e.target.closest("[data-again]"); if (ag) return onAgain(ag.dataset.again);
    const sg = e.target.closest("[data-suggest]"); if (sg) return takeSuggest(sg.dataset.suggest);
    const us = e.target.closest("[data-unsuggest]"); if (us) { S.dismissedSuggest.push(us.dataset.unsuggest + dayKey()); persist(); return renderSuggest(); }
    const tg = e.target.closest("[data-today-goal]"); if (tg) return goalToToday(tg.dataset.todayGoal);
    const eg = e.target.closest("[data-edit-goal]"); if (eg) return editGoal(eg.dataset.editGoal);
    const dg = e.target.closest("[data-del-goal]"); if (dg) return deleteGoal(dg.dataset.delGoal);
    if (e.target.closest("[data-open-company]")) { if ($("#support-dialog").open) $("#support-dialog").close(); return openCompany(); }
    if (e.target.closest("[data-support]")) return openSupport();
    const fl = e.target.closest("[data-feel]"); if (fl) return setFeel(fl.dataset.feel);
    if (e.target.closest("[data-signal]")) return sendSignal();
    const ro = e.target.closest("[data-routine]"); if (ro) return takeRoutine(ro.dataset.routine);
    const rc2 = e.target.closest("[data-routine-cal]"); if (rc2) return routineCalendar(rc2.dataset.routineCal);
    if (e.target.closest("#course-done")) return courseDone();
    const wy = e.target.closest("[data-why]"); if (wy) return showWhy(wy.dataset.why);
    const sd = e.target.closest("[data-sport-done]"); if (sd) return sportDone(sd.dataset.sportDone, true);
    const su = e.target.closest("[data-sport-undo]"); if (su) return sportDone(su.dataset.sportUndo, false);
    const st = e.target.closest("[data-sport-today]"); if (st) return sportToToday(st.dataset.sportToday);
    const rc = e.target.closest("[data-recipe]"); if (rc) return recipeToToday(rc.dataset.recipe);
    const ri = e.target.closest("[data-reward-idea]"); if (ri) { S.rewards.push({ id: "pr-" + Date.now(), name: ri.dataset.rewardIdea, desc: "Deine eigene Idee.", cost: 150, bg: "s2" }); S.rewards.sort((a, b) => a.cost - b.cost); save(); renderRewards(); renderRewardIdeas(); return toast("Hinzugefügt für 150 Punkte."); }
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
  $("#diary-save").onclick = saveDiary;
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
  $("#together-btn").onclick = startTogether;
  $("#sup-signal").onclick = sendSignal;
  $("#support-close").onclick = () => $("#support-dialog").close();
  document.querySelector('#support-dialog a[href="#notfall"]').addEventListener("click", () => $("#support-dialog").close());
  $("#td-stop").onclick = () => $("#together-dialog").close();
  $("#together-dialog").addEventListener("close", () => clearInterval(tdTimer));
  $("#letter-save").onclick = saveLetter;
  $("#letter-done").onclick = () => { if (S.letter) S.letter.read = true; persist(); renderLetter(); };
  $("#help-kit").onclick = () => $("#help-dialog").close();
  $("#kit-form").addEventListener("input", (e) => { S.kit ??= {}; S.kit[e.target.name] = e.target.value; persist(); });
  $("#rep-print").onclick = () => { renderReport(); window.print(); };
  $("#rep-diary").onchange = renderReport; $("#rep-feel").onchange = renderReport;
  $("#why-close").onclick = () => $("#why-dialog").close();
  $("#sd-close").onclick = () => $("#sticker-dialog").close();
  $("#sticker-dialog").addEventListener("close", () => setTimeout(showNextSticker, 300));
  $("#profile-form").addEventListener("input", onProfileInput);
  $("#profile-form").addEventListener("change", onProfileInput);
  $("#profile-later").onclick = () => { S.ui.profileNudge = dayKey(); persist(); renderProfileNudge(); };
  document.querySelectorAll('input[name="talk-goal"]').forEach((r) => r.addEventListener("change", renderPrompt));
  $("#company-text").addEventListener("input", updateWa);
  $("#company-close").onclick = () => $("#company-dialog").close();
  $("#company-copy").onclick = async () => toast((await copyText($("#company-text").value)) ? "Kopiert. Jetzt in eine Nachricht einfügen." : "Bitte den Text markieren und kopieren.");
  $("#company-share").onclick = () => navigator.share && navigator.share({ text: $("#company-text").value }).catch(() => {});
  $("#help-close").onclick = () => $("#help-dialog").close();

  // ---------- Start ----------
  function renderAll() {
    showPoints();
    renderToday(); renderWeekCard(); renderWeek(); renderRewards(); renderRewardIdeas(); renderStickers(); renderInstall(); renderProfileNudge(); renderSport();
  }
  if (!location.hash.startsWith("#freund/") && S.ui.lastVisit !== dayKey()) {
    S.ui.visits = (S.ui.visits || 0) + 1; S.ui.lastVisit = dayKey(); persist();
  }
  // Beim ersten Öffnen eines Tages kommt immer zuerst die Frage nach der Kraft.
  const ASK_FIRST = ["", "heute", "woche", "tagebuch", "belohnungen", "mehr", "koerper", "verstehen", "ueber"];
  function askFirst() {
    if (!today() && ASK_FIRST.includes(location.hash.slice(1))) history.replaceState(null, "", "#heute");
  }
  let renderedDay = dayKey();
  function checkNewDay() {
    if (location.hash.startsWith("#freund/") || dayKey() === renderedDay) return false;
    renderedDay = dayKey(); ensureWeek(); askFirst(); renderAll(); route();
    return true;
  }
  function onReturn() {
    if (checkNewDay() || location.hash.startsWith("#freund/")) return;
    if (refitToday()) { save(); renderAll(); }
  }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") onReturn(); });
  window.addEventListener("focus", onReturn);
  setInterval(checkNewDay, 60 * 1000);

  if (refitToday()) persist();
  ensureWeek(); askFirst(); renderLearn(); renderPrompt(); renderAll(); route(); checkNewHearts();
})();
