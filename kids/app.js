(function () {
  'use strict';
  const TOPICS = window.KIDS.topics, P = window.PICS;
  const ALL = []; const BYID = {};
  TOPICS.forEach(t => t.words.forEach(w => { w.topic = t.id; w.kind = t.kind; ALL.push(w); BYID[w.id] = w; }));
  const NOUNS = ALL.filter(w => w.kind === 'noun' && !w.pl);   // un/une words (plural ones skip the article game)
  const COLOURS = TOPICS.find(t => t.id === 'couleurs').words;
  const PREPS = TOPICS.find(t => t.id === 'prepositions').words;

  // ───────── saved progress (this device only) ─────────
  const KEY = 'motsMagiques.v1';
  const pad2 = n => String(n).padStart(2, '0');
  const ymd = dt => `${dt.getFullYear()}-${pad2(dt.getMonth() + 1)}-${pad2(dt.getDate())}`;
  const today = () => ymd(new Date());
  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return ymd(d); };
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  S = Object.assign({ pts: {}, stickers: [], correct: 0, days: {}, streak: 0, last: '', set: {}, srs: {}, plan: null, daysDone: 0 }, S);
  S.set = Object.assign({ hint: 'de', slow: false, sfx: true, name: '', voice: '' }, S.set);
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));
  const DAY_GOAL = 20;
  const todayCount = () => S.days[today()] || 0;

  function award(id, n) {
    S.pts[id] = Math.max(0, Math.min(12, (S.pts[id] || 0) + n));
  }
  let NOWARD = false;
  function countCorrect() {
    const d = today();
    S.days[d] = (S.days[d] || 0) + 1;
    if (S.last !== d) {
      const y = yesterday();
      S.streak = S.last === y ? S.streak + 1 : 1; S.last = d;
    }
    S.correct++;
    if (!NOWARD) wardTick();
    save();
    return S.correct % 10 === 0; // a new sticker every 10 good answers
  }
  const stars = id => { const p = S.pts[id] || 0; return p >= 9 ? 3 : p >= 5 ? 2 : p >= 2 ? 1 : 0; };
  const starHtml = n => '★'.repeat(n) + `<span class="off">${'★'.repeat(3 - n)}</span>`;
  function topicProgress(t) {
    if (t.kind === 'frame') return Math.min(1, (S.pts.raconte || 0) / 40);
    return t.words.reduce((a, w) => a + Math.min(S.pts[w.id] || 0, 9), 0) / (9 * t.words.length);
  }

  // ───────── daily plan + spaced repetition ─────────
  // Each word gets a "box". Right answer (once a day) → next box, seen again later. Wrong → back to box 1 (tomorrow).
  const CURR = ALL.filter(w => w.kind !== 'frame');           // course order = order of the school sheets
  const NEW_PER_DAY = 4, REVIEW_MAX = 8;
  const COURSE_DAYS = Math.ceil(CURR.length / NEW_PER_DAY);
  const GAP_DAYS = [0, 1, 2, 4, 7, 14, 30];
  const addDays = (d, n) => new Date(new Date(d + 'T12:00:00').getTime() + n * 864e5).toISOString().slice(0, 10);
  function srsIntroduce(w) { if (!S.srs[w.id]) S.srs[w.id] = { box: 0, due: today(), seen: '' }; }
  function srsUpdate(id, ok) {
    const c = S.srs[id]; if (!c) return;
    if (!ok) { c.box = 1; c.due = addDays(today(), 1); c.seen = today(); return; }
    if (c.seen === today() && c.box > 0) return;                // only one step up per day
    c.box = Math.min(c.box + 1, GAP_DAYS.length - 1); c.due = addDays(today(), GAP_DAYS[c.box]); c.seen = today();
  }
  function getPlan() {
    if (S.plan && S.plan.date === today()) return S.plan;
    const fresh = CURR.filter(w => !S.srs[w.id]).slice(0, NEW_PER_DAY);
    const freshIds = new Set(fresh.map(w => w.id));
    let review = CURR.filter(w => S.srs[w.id] && !freshIds.has(w.id) && S.srs[w.id].due <= today())
      .sort((a, b) => (S.srs[a.id].box - S.srs[b.id].box) || ((S.pts[a.id] || 0) - (S.pts[b.id] || 0))).slice(0, REVIEW_MAX);
    if (!fresh.length && !review.length) review = pickWeighted(CURR, REVIEW_MAX);
    const day = S.daysDone + 1;
    const steps = [];
    if (fresh.length) steps.push({ k: 'learn' });
    steps.push({ k: 'listen' }, { k: 'speak' }, { k: 'letters' }, { k: day % 2 ? 'read' : 'gap' });
    S.plan = { date: today(), day, fresh: fresh.map(w => w.id), review: review.map(w => w.id), steps, done: [], finished: false };
    save(); return S.plan;
  }
  const STEP_UI = {
    learn: ['📖', 'Nouveaux mots', 'Neue Wörter', 'Нові слова'],
    listen: ['👂', 'Écoute et touche', 'Hören und tippen', 'Слухай і торкайся'],
    read: ['👀', 'Lis et touche', 'Lesen und tippen', 'Читай і торкайся'],
    letters: ['🔤', 'Écris les mots', 'Wörter schreiben', 'Напиши слова'],
    speak: ['🎤', 'Dis les mots', 'Sag die Wörter', 'Скажи слова'],
    gap: ['🧩', 'Complète la phrase', 'Ergänze den Satz', 'Доповни речення']
  };
  const stepSub = k => S.set.hint === 'none' ? '' : S.set.hint === 'uk' ? STEP_UI[k][3] : STEP_UI[k][2];
  function stepWords(p, k) {
    const f = p.fresh.map(id => BYID[id]), r = p.review.map(id => BYID[id]);
    if (k === 'learn') return f;
    if (k === 'letters' || k === 'speak') return f.concat(shuffle(r).slice(0, f.length ? 3 : 6));
    return f.concat(r);
  }
  function runStep(i) {
    const p = getPlan(), st = p.steps[i];
    const opts = { step: i, words: stepWords(p, st.k) };
    if (st.k === 'learn') learnList(opts.words, 'Nouveaux mots', planScreen, () => markStep(i));
    else if (st.k === 'gap') startGame('gap', null, Object.assign(opts, { n: 6 }));
    else startGame(st.k, null, opts);
  }
  function markStep(i) {
    const p = getPlan();
    if (p.steps[i].k === 'learn') p.fresh.forEach(id => srsIntroduce(BYID[id]));
    if (!p.done.includes(i)) p.done.push(i);
    if (!p.finished && p.done.length >= p.steps.length) {
      p.finished = true; S.daysDone++; S.goal = S.goal || {}; S.goal[today()] = 1; unlockNext(2600);
      const st = newSticker(); save();
      return planDone(st);
    }
    save(); planScreen();
  }
  function planDone(st) {
    fanfare(); confetti(260); setTimeout(() => confetti(200), 700); setTimeout(() => confetti(160), 1400); wow('WOW !');
    render(h('div', { class: 'stage end' }, h('div', { class: 'medal' }, '🏆'),
      h('h2', null, `Jour ${getPlan().day} : fini !`),
      h('div', { class: 'q' }, 'Bravo, à demain ! 👋'), st ? h('div', null, h('div', { class: 'q' }, 'Autocollant bonus !'), h('div', { class: 'newsticker' }, st)) : null,
      h('div', { class: 'row' }, h('button', { class: 'btn or', onclick: parcours }, '🗺️ Mon parcours'), h('button', { class: 'btn', onclick: home }, '🏠 Accueil'))));
    speak('Bravo ! Tu as fini le plan du jour. À demain !');
  }

  const STICKERS = '🦄🐶🐱🦊🐼🐨🐯🦁🐸🐵🐧🐢🐙🦋🐞🐝🦖🐳🦀🐬🦜🦩🐰🐹🦔🍓🍉🍒🍩🍦🧁🌈⭐🌻🌸🚀🎈🎀👑💎🪐🎠🏰🧜‍♀️🧚'.match(/\p{Extended_Pictographic}(‍\p{Extended_Pictographic}|️)*/gu);
  function newSticker() {
    const left = STICKERS.filter(s => !S.stickers.includes(s));
    if (!left.length) return null;
    const s = left[Math.floor(Math.random() * left.length)];
    S.stickers.push(s); save(); return s;
  }

  // ───────── helpers ─────────
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  // Weaker words come up more often.
  function pickWeighted(list, n) {
    const pool = list.slice(), out = [];
    while (out.length < n && pool.length) {
      const ws = pool.map(w => 1 / (1 + (S.pts[w.id] || 0)));
      let r = Math.random() * ws.reduce((a, b) => a + b, 0), i = 0;
      while (r > ws[i]) { r -= ws[i]; i++; }
      out.push(pool.splice(Math.min(i, pool.length - 1), 1)[0]);
    }
    return out;
  }
  const indef = w => (w.pl ? 'des ' : w.g === 'f' ? 'une ' : 'un ') + w.fr;
  const def = w => w.art === "l'" ? "l'" + w.fr : w.art + ' ' + w.fr;
  const Def = w => { const s = def(w); return s[0].toUpperCase() + s.slice(1); };
  const label = w => w.kind === 'noun' ? def(w) : w.fr;
  const hintOf = o => S.set.hint === 'none' ? '' : (S.set.hint === 'uk' ? o.uk : o.de) || '';
  const UI = {
    learn: ['📖', 'Apprendre', 'Lernen', 'Вчити'],
    listen: ['👂', 'Écoute et touche', 'Hören und tippen', 'Слухай і торкайся'],
    read: ['👀', 'Lis et touche', 'Lesen und tippen', 'Читай і торкайся'],
    article: ['🤔', 'Un ou une ?', 'Ein oder eine?', 'Un чи une?'],
    letters: ['🔤', 'Les lettres', 'Buchstaben legen', 'Склади слово'],
    type: ['⌨️', 'Dictée', 'Diktat', 'Диктант'],
    trace: ['✍️', 'Écris avec le doigt', 'Mit dem Finger schreiben', 'Пиши пальчиком'],
    speak: ['🎤', 'Dis le mot', 'Sag das Wort', 'Скажи слово'],
    gap: ['🧩', 'Complète la phrase', 'Ergänze den Satz', 'Доповни речення'],
    order: ['🚂', 'Range les mots', 'Ordne die Wörter', 'Склади речення'],
    tell: ['🗣️', "Raconte l'image", 'Erzähle das Bild', 'Розкажи про картинку'],
    daily: ['⭐', 'Jeu du jour', 'Spiel des Tages', 'Гра дня']
  };
  const uiSub = k => S.set.hint === 'none' ? '' : S.set.hint === 'uk' ? UI[k][3] : UI[k][2];
  const GAMES = {
    noun: ['learn', 'listen', 'read', 'article', 'letters', 'type', 'trace', 'speak'],
    color: ['learn', 'listen', 'read', 'letters', 'type', 'trace', 'speak'],
    prep: ['learn', 'listen', 'read', 'letters', 'type', 'trace', 'speak'],
    verb: ['learn', 'listen', 'read', 'letters', 'type', 'trace', 'speak'],
    number: ['learn', 'listen', 'read', 'letters', 'type', 'trace', 'speak'],
    frame: ['learn', 'gap', 'order', 'tell']
  };

  const NUMCOL = ['#e0a800', '#2f9e44', '#e8262b', '#7cb518', '#1f46d6', '#7b4fd6', '#c0392b', '#8a5a3c', '#e8262b', '#ff8a1f', '#1f46d6', '#2f9e44'];
  function picHtml(w, colour) {
    if (!w) return '';
    if (w.kind === 'color') return P.blob(w.hex);
    if (w.kind === 'prep') return P.prep(w.id);
    if (w.kind === 'number') return `<span class="num" style="color:${NUMCOL[(w.n - 1) % NUMCOL.length]}">${w.n}</span>`;
    const p = w.pic || w.icon || '';
    if (p.startsWith('svg:')) return P.svg(p.slice(4), colour);
    return `<span>${p}</span>`;
  }

  // ───────── sound ─────────
  let voices = [];
  const loadVoices = () => { if ('speechSynthesis' in window) voices = speechSynthesis.getVoices().filter(v => /^fr/i.test(v.lang)); };
  if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  // Best French female voice first. iPad/iPhone names: Audrey, Aurélie, Marie (fr-FR), Amélie (fr-CA), Thomas (male).
  // "Premium"/"Enhanced" are the big downloaded voices and sound most natural.
  function voiceScore(v) {
    const n = v.name.toLowerCase(), lang = v.lang.replace('_', '-').toLowerCase();
    let s = lang === 'fr-fr' ? 50 : /^fr-(ca|be|ch)/.test(lang) ? 20 : 10;
    if (/premium/.test(n)) s += 40; else if (/enhanced|amélioré|natural|neural|siri/.test(n)) s += 30;
    if (/audrey|aurélie|aurelie|marie|amélie|amelie|virginie|julie|céline|celine|chantal|hortense|denise|élise|eloise|google fran/.test(n)) s += 25;
    if (/thomas|jacques|nicolas|daniel|henri|paul|rémy|remy|antoine|guillaume|jean|claude|mathieu/.test(n)) s -= 30;
    if (/eddy|flo|reed|rocko|sandy|shelley|grandma|grandpa|bells|bubbles|jester|organ|trinoids|whisper|zarvox|bad news|good news|albert|boing|cellos|wobble|superstar|ralph|fred|kathy|junior/.test(n)) s -= 40;
    if (/google/.test(n)) s += 10;
    return s;
  }
  const rankVoices = list => list.slice().sort((a, b) => voiceScore(b) - voiceScore(a));
  const isFemale = v => /audrey|aurélie|aurelie|marie|amélie|amelie|virginie|julie|céline|celine|chantal|hortense|denise|élise|eloise|google fran|flo|sandy|shelley|grandma/i.test(v.name);
  function pickVoice() {
    if (!voices.length) loadVoices();
    if (S.set.voice) { const v = voices.find(v => v.name === S.set.voice); if (v) return v; }
    return rankVoices(voices)[0] || null;
  }
  function speak(text, slow) {
    return new Promise(res => {
      if (!('speechSynthesis' in window) || !text) return res();
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/…/g, '').replace(/\(e\)|\(s\)|\(nt\)/g, '').replace(/ \/ /g, ', '));
      u.lang = 'fr-FR'; const v = pickVoice(); if (v) u.voice = v;
      u.rate = slow ? 0.6 : (S.set.slow ? 0.75 : 0.9); u.pitch = 1.08;
      u.onend = u.onerror = () => res();
      speechSynthesis.speak(u);
      setTimeout(res, 6000);
    });
  }
  let actx;
  function tone(notes) {
    if (!S.set.sfx) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      let t = actx.currentTime;
      notes.forEach(([f, d, type]) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = type || 'triangle'; o.frequency.value = f; o.connect(g); g.connect(actx.destination);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.start(t); o.stop(t + d + 0.02); t += d * 0.8;
      });
    } catch (e) { /* no sound */ }
  }
  const ding = () => tone([[784, .12], [1047, .22]]);
  const buzz = () => tone([[220, .18, 'sawtooth'], [180, .22, 'sawtooth']]);
  const fanfare = () => tone([[523, .14], [659, .14], [784, .14], [1047, .35]]);

  // ───────── confetti + WOW ─────────
  const cv = document.getElementById('confetti'), cx = cv.getContext('2d');
  let parts = [], raf = null;
  function confetti(n) {
    cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio;
    const cols = ['#ff8a1f', '#ffd21f', '#2f62c8', '#2f9e44', '#e8262b', '#f472b6', '#7b4fd6'];
    for (let i = 0; i < (n || 120); i++) parts.push({
      x: cv.width / 2 + (Math.random() - .5) * cv.width * .3, y: cv.height * .45,
      vx: (Math.random() - .5) * 26 * devicePixelRatio, vy: (-Math.random() * 22 - 8) * devicePixelRatio,
      s: (6 + Math.random() * 8) * devicePixelRatio, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: pick(cols), life: 0
    });
    if (!raf) raf = requestAnimationFrame(stepConfetti);
  }
  function stepConfetti() {
    cx.clearRect(0, 0, cv.width, cv.height);
    parts.forEach(p => {
      p.vy += .7 * devicePixelRatio; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life++;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); cx.restore();
    });
    parts = parts.filter(p => p.y < cv.height + 40 && p.life < 240);
    raf = parts.length ? requestAnimationFrame(stepConfetti) : (cx.clearRect(0, 0, cv.width, cv.height), null);
  }
  function wow(text) {
    const d = h('div', { class: 'wow' }, h('span', null, text));
    document.body.append(d); setTimeout(() => d.remove(), 1200);
  }
  const PRAISE = ['Bravo !', 'Super !', 'Génial !', 'Très bien !', 'Excellent !', 'Parfait !', 'Youpi !'];
  const WOWS = ['WOW !', 'SUPER !', 'GÉNIAL !', 'BRAVO !', 'TOP !'];

  // ───────── DOM ─────────
  const app = document.getElementById('app');
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const k in (attrs || {})) {
      const v = attrs[k];
      if (k === 'class') el.className = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'html') el.innerHTML = v;
      else if (v !== false && v != null) el.setAttribute(k, v);
    }
    kids.flat().forEach(c => { if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(c)); });
    return el;
  }
  const picEl = (w, cls, colour) => h('div', { class: 'pic ' + (cls || ''), html: picHtml(w, colour) });
  const hintEl = o => { const t = hintOf(o); return t ? h('div', { class: 'hint' + (S.set.hint === 'uk' ? ' uk' : '') }, t) : null; };
  const sayBtn = (text, slow) => h('button', { class: 'say' + (slow ? ' slow' : ''), 'aria-label': 'Écouter', onclick: () => speak(text, slow) }, slow ? '🐢' : '🔊');
  function render(...nodes) { app.replaceChildren(...nodes.filter(n => n != null && n !== false)); window.scrollTo(0, 0); }
  function topBar(title, back, extra) {
    return h('div', { class: 'top' }, h('button', { class: 'back', onclick: back, 'aria-label': 'Retour' }, '⬅️'), h('h1', null, title), extra || null);
  }

  // ───────── screens ─────────
  function home() {
    if (game) game = null;
    if (typeof arStop === 'function') { arStop(); AR = null; }
    if (RUN) runStop();
    if (typeof studioStop === 'function') studioStop();
    window.speechSynthesis && speechSynthesis.cancel();
    const plan = getPlan();
    const p = Math.round(100 * plan.done.length / plan.steps.length);
    const name = S.set.name ? ', ' + S.set.name : '';
    const streakOn = S.streak > 1 && S.last >= yesterday();
    const hint = (de, uk) => S.set.hint === 'de' ? de : S.set.hint === 'uk' ? uk : '';
    const GAMES4 = [
      ['studio', '👗', 'Le Studio', hint('Mode & Kleider', 'Мода й одяг'), studioHome],
      ['course', '🦊', 'La course', hint('Lauf & Wörter', 'Біг і слова'), runner],
      ['arene', '🏟️', "L'Arène", hint('Spiel gegen andere', 'Гра з іншими'), arenaLobby],
      ['surprise', '🎲', 'Jeu surprise', hint('Überraschung!', 'Сюрприз!'), () => startGame('daily', null)]];
    render(
      h('div', { class: 'hello' }, h('div', { class: 'logo' }, '🦊'),
        h('div', { style: 'flex:1' }, h('h1', null, 'Coucou' + name + ' !'), h('div', { class: 'sub' }, streakOn ? `🔥 ${S.streak} jours de suite` : 'On joue en français ?')),
        h('button', { class: 'gear', onclick: settings, 'aria-label': 'Réglages' }, '⚙️')),
      h('div', { class: 'top2' }, h('button', { class: 'daily', onclick: planScreen },
        h('div', { class: 'ring', style: `--p:${p}` }, h('span', null, plan.finished ? '🏆' : '⭐')),
        h('div', null, h('div', { class: 'big' }, plan.finished ? 'Plan du jour fini ! 🎉' : `Plan du jour · Jour ${plan.day}`),
          h('div', { class: 'sub' }, hint('Tagesplan · ', 'План на сьогодні · '), `${plan.done.length} / ${plan.steps.length} ✓ · ${plan.fresh.length} nouveaux mots · ${plan.review.length} à revoir`))),
      weekStrip()),
      h('h2', { class: 'sec' }, '🎮 Les jeux'),
      h('div', { class: 'games4' }, GAMES4.map(([k, e, t, sub, fn]) => h('button', { class: 'g4 ' + k, onclick: fn },
        k === 'studio' && newCount() ? h('span', { class: 'gbadge' }, '🎁 ' + newCount()) : null,
        h('span', { class: 'e' }, e), h('b', null, t), sub ? h('span', { class: 'gs' }, sub) : null))),
      h('h2', { class: 'sec' }, '📚 Mes mots'),
      h('div', { class: 'grid' + (TOPICS.length > 6 ? ' topics10' : '') }, TOPICS.map(t => h('button', { class: 'tile', onclick: () => topic(t.id) },
        h('div', { class: 'ic', html: picHtml({ pic: t.icon, kind: 'x' }) }),
        h('div', { style: 'flex:1' }, h('h3', null, t.fr), hintOf(t) ? h('div', { class: 'sub' }, hintOf(t)) : null,
          h('div', { class: 'bar' }, h('i', { style: `width:${Math.round(100 * topicProgress(t))}%` })))))),
      h('div', { class: 'row three' },
        h('button', { class: 'btn', onclick: () => calendar(0) }, '📅 Calendrier'),
        h('button', { class: 'btn', onclick: parcours }, '🗺️ Mon parcours'),
        h('button', { class: 'btn', onclick: stickers }, `🌟 Autocollants (${S.stickers.length})`))
    );
  }

  // ───────── calendar ─────────
  const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const WD = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const firstDay = () => Object.keys(S.days).filter(d => S.days[d] > 0).sort()[0] || today();
  function dayState(d) {
    const t = today();
    if (S.days[d] > 0) return (S.goal && S.goal[d]) || S.days[d] >= DAY_GOAL ? 'super' : 'star';
    if (d === t) return 'today';
    if (d > t) return 'future';
    if (d >= firstDay()) return 'rest';
    return 'before';
  }
  const DAYICON = { super: '🌟', star: '⭐', today: '🎯', rest: '☁️', future: '', before: '' };
  function bestStreak() {
    const ds = Object.keys(S.days).filter(d => S.days[d] > 0).sort();
    let best = 0, cur = 0, prev = null;
    ds.forEach(d => {
      const dt = new Date(d + 'T12:00:00'); dt.setDate(dt.getDate() - 1);
      cur = prev === ymd(dt) ? cur + 1 : 1; prev = d; best = Math.max(best, cur);
    });
    return best;
  }
  function weekStrip() {
    const now = new Date(); const cells = [];
    for (let i = 6; i >= 0; i--) {
      const dt = new Date(now); dt.setDate(now.getDate() - i); const d = ymd(dt); const st = dayState(d);
      cells.push(h('div', { class: 'wd ' + st + (d === today() ? ' now' : '') }, h('small', null, WD[(dt.getDay() + 6) % 7]), h('b', null, String(dt.getDate())), h('span', null, DAYICON[st] || '·')));
    }
    const n = cells.filter((c, i) => /star|super/.test(c.className)).length;
    return h('button', { class: 'week', onclick: () => calendar(0) },
      h('div', { class: 'wk-h' }, h('b', null, '📅 Mes 7 jours'), h('span', { class: 'sub' }, n === 1 ? '1 étoile ⭐' : `${n} étoiles ⭐`)),
      h('div', { class: 'wk' }, cells));
  }
  function calendar(off) {
    const now = new Date(); const m0 = new Date(now.getFullYear(), now.getMonth() + off, 1);
    const y = m0.getFullYear(), m = m0.getMonth(); const nDays = new Date(y, m + 1, 0).getDate();
    const lead = (m0.getDay() + 6) % 7; const cells = [];
    for (let i = 0; i < lead; i++) cells.push(h('div', { class: 'cd empty' }));
    let stars = 0, supers = 0;
    for (let k = 1; k <= nDays; k++) {
      const d = `${y}-${pad2(m + 1)}-${pad2(k)}`; const st = dayState(d);
      if (st === 'star' || st === 'super') stars++; if (st === 'super') supers++;
      cells.push(h('div', { class: 'cd ' + st + (d === today() ? ' now' : '') }, h('b', null, String(k)), h('span', null, DAYICON[st])));
    }
    const todayDone = S.days[today()] > 0;
    const hint = (de, uk) => S.set.hint === 'de' ? de : S.set.hint === 'uk' ? uk : '';
    render(topBar('Mon calendrier', home, h('div', { class: 'pill' }, `⭐ ${stars}`)),
      h('div', { class: 'cal-wrap' }, h('div', { class: 'cal' },
        h('div', { class: 'cal-h' },
          h('button', { class: 'arrow', onclick: () => calendar(off - 1), 'aria-label': 'Mois précédent' }, '◀'),
          h('h2', null, MONTHS[m] + ' ' + y),
          h('button', { class: 'arrow', onclick: () => calendar(off + 1), 'aria-label': 'Mois suivant', disabled: off >= 0 ? '' : null }, '▶')),
        h('div', { class: 'cal-g' }, WD.map(w => h('div', { class: 'cw' }, w)), cells)),
      h('div', { class: 'cal-side' }, h('div', { class: 'cal-stats' },
        h('div', { class: 'cs' }, h('b', null, String(stars)), h('span', null, 'jours avec ⭐'), hint('Tage mit Stern', 'днів із зіркою') ? h('small', null, hint('Tage mit Stern', 'днів із зіркою')) : null),
        h('div', { class: 'cs' }, h('b', null, String(supers)), h('span', null, 'super jours 🌟'), hint('Tagesplan geschafft', 'план виконано') ? h('small', null, hint('Tagesplan geschafft', 'план виконано')) : null),
        h('div', { class: 'cs' }, h('b', null, String(bestStreak())), h('span', null, 'record de suite 🔥'), hint('Tage hintereinander', 'днів поспіль') ? h('small', null, hint('Tage hintereinander', 'днів поспіль')) : null)),
      h('div', { class: 'legend' },
        h('span', null, '⭐ j’ai joué'), h('span', null, '🌟 plan du jour fini'), h('span', null, '☁️ jour de repos'), h('span', null, '🎯 aujourd’hui')),
      off === 0 ? h('div', { class: 'cal-msg' }, todayDone
        ? h('div', null, h('b', null, 'Bravo ! Ton étoile d’aujourd’hui brille ⭐'), h('div', { class: 'sub' }, hint('Super gemacht!', 'Чудова робота!')))
        : h('div', null, h('b', null, 'Ton étoile t’attend aujourd’hui ! ✨'), h('div', { class: 'sub' }, 'Un petit jeu et elle s’allume.'),
          h('button', { class: 'btn or', style: 'margin-top:12px', onclick: planScreen }, '⭐ Plan du jour'))) : null)));
  }

  function topic(id) {
    const t = TOPICS.find(x => x.id === id);
    const kids = [topBar(t.fr, home, hintOf(t) ? h('div', { class: 'pill' }, hintOf(t)) : null),
      h('div', { class: 'games' }, GAMES[t.kind].map(g => h('button', { class: 'game', onclick: () => g === 'learn' ? learn(t) : startGame(g, t) },
        h('span', { class: 'e' }, UI[g][0]), h('b', null, UI[g][1]), uiSub(g) ? h('span', { class: 'sub' }, uiSub(g)) : null)))];
    if (t.kind !== 'frame') kids.push(h('div', { class: 'words' }, t.words.map(w => h('button', { class: 'wcard', onclick: () => speak(label(w)) },
      picEl(w), h('b', null, label(w)), h('div', { class: 'stars', html: starHtml(stars(w.id)) })))));
    render(...kids);
  }

  // Flash cards / the sentence list
  function learn(t) {
    if (t.kind === 'frame') {
      render(topBar(t.fr, () => topic(t.id)),
        h('div', { class: 'frow' }, t.words.map(w => h('div', { class: 'frame' },
          h('div', { class: 't' }, h('b', null, w.fr), hintEl(w), h('div', { class: 'ex' }, '« ' + w.ex + ' »')),
          sayBtn(w.ex)))));
      return;
    }
    learnList(t.words, t.fr, () => topic(t.id), null, t);
  }
  function learnList(words, title, back, onDone, t) {
    let i = 0;
    const show = () => {
      const w = words[i];
      const lines = [h('div', { class: 'word' }, label(w), w.kind === 'noun' ? h('small', null, indef(w)) : w.kind === 'color' && w.fem !== w.fr ? h('small', null, 'une trousse ' + w.fem) : null)];
      render(topBar(title, back, h('div', { class: 'pill' }, `${i + 1} / ${words.length}`)),
        h('div', { class: 'stage learn' },
          h('button', { class: 'pic bigpic', onclick: () => speak(label(w)), html: picHtml(w) }),
          h('div', { class: 'lcol' },
          ...lines, hintEl(w),
          w.ex ? h('div', { class: 'frame' }, h('div', { class: 't' }, h('div', { class: 'ex' }, w.ex)), sayBtn(w.ex)) : null,
          h('div', { class: 'audio' }, sayBtn(label(w)), sayBtn(label(w), true), repeatMic(w)),
          h('div', { class: 'row' },
            h('button', { class: 'btn', disabled: i === 0 ? '' : null, onclick: () => { i--; show(); } }, '⬅️'),
            i < words.length - 1 ? h('button', { class: 'btn or', onclick: () => { i++; show(); } }, 'Suivant ➡️')
              : onDone ? h('button', { class: 'btn gr', onclick: onDone }, "C'est fait ! ✔️")
                : h('button', { class: 'btn gr', onclick: () => startGame('listen', t) }, 'On joue ! 🎮')))));
      speak(w.kind === 'noun' ? def(w) + ', ' + indef(w) : label(w));
    };
    show();
  }

  function planScreen() {
    if (game) game = null;
    window.speechSynthesis && speechSynthesis.cancel();
    const p = getPlan();
    const next = p.steps.findIndex((s, i) => !p.done.includes(i));
    const strip = (ids, cap) => ids.length ? h('div', null, h('div', { class: 'q', style: 'font-size:22px;margin:4px 0 8px' }, cap),
      h('div', { class: 'strip' }, ids.map(id => h('button', { class: 'mini', onclick: () => speak(label(BYID[id])) }, picEl(BYID[id]), h('span', null, label(BYID[id])))))) : null;
    render(topBar(`Jour ${p.day}`, home, h('div', { class: 'pill' }, `${p.done.length} / ${p.steps.length} ✓`)),
      h('div', { class: 'steps' }, p.steps.map((st, i) => {
        const done = p.done.includes(i), cur = i === next;
        return h('button', { class: 'step' + (done ? ' done' : '') + (cur ? ' cur' : ''), onclick: () => runStep(i) },
          h('span', { class: 'n' }, done ? '✓' : String(i + 1)), h('span', { class: 'e' }, STEP_UI[st.k][0]),
          h('span', { class: 't' }, h('b', null, STEP_UI[st.k][1]), stepSub(st.k) ? h('span', { class: 'sub' }, stepSub(st.k)) : null),
          h('span', { class: 'go' }, done ? '🔁' : cur ? '▶️' : ''));
      })),
      strip(p.fresh, '✨ Nouveaux mots'), strip(p.review, '🔁 À revoir'),
      p.finished ? h('p', { class: 'note' }, 'Le plan est fini pour aujourd’hui ! Tu peux rejouer ou revenir demain.') : null);
  }

  function parcours() {
    const cur = getPlan();
    const days = [];
    for (let d = 0; d < COURSE_DAYS; d++) days.push(CURR.slice(d * NEW_PER_DAY, (d + 1) * NEW_PER_DAY));
    const learnedAll = ws => ws.every(w => S.srs[w.id]);
    const boxTxt = ['nouveau', 'demain', '2 jours', '4 jours', '1 semaine', '2 semaines', '1 mois'];
    render(topBar('Mon parcours', home, h('div', { class: 'pill' }, S.daysDone === 1 ? '1 jour fini' : `${S.daysDone} jours finis`)),
      h('p', { class: 'note' }, S.set.hint === 'uk'
        ? `Кожного дня: ${NEW_PER_DAY} нових слова + повторення старих (≈10 хв). Слово, на яке дитина відповідає правильно, повертається пізніше (завтра → через 2 дні → 4 → тиждень → 2 тижні → місяць). Помилка — слово знову завтра.`
        : S.set.hint === 'de'
          ? `Jeden Tag: ${NEW_PER_DAY} neue Wörter + Wiederholung (≈10 Min.). Richtig beantwortete Wörter kommen später wieder (morgen → 2 Tage → 4 → 1 Woche → 2 Wochen → 1 Monat). Ein Fehler → morgen wieder.`
          : `Chaque jour : ${NEW_PER_DAY} nouveaux mots + révision (≈10 min).`),
      h('div', { class: 'path' }, days.map((ws, d) => {
        const done = learnedAll(ws) && !(cur.fresh.some(id => ws.find(w => w.id === id)) && !cur.finished);
        const isCur = !cur.finished && ws.some(w => cur.fresh.includes(w.id));
        return h('div', { class: 'pday' + (done ? ' done' : '') + (isCur ? ' cur' : '') },
          h('div', { class: 'dn' }, done ? '✓' : isCur ? '★' : String(d + 1)),
          h('div', { class: 'dw' }, ws.map(w => h('button', { class: 'mini', onclick: () => speak(label(w)) }, picEl(w), h('span', null, label(w)),
            S.srs[w.id] ? h('small', null, S.srs[w.id].due <= today() ? 'à revoir' : boxTxt[S.srs[w.id].box]) : null))));
      }), h('div', { class: 'pday' + (CURR.every(w => S.srs[w.id]) ? ' cur' : '') }, h('div', { class: 'dn' }, '∞'),
        h('div', { class: 'dw' }, h('b', null, '🔁 Révision : les mots reviennent jusqu’à ce que tu les saches par cœur !')))));
  }

  function stickers() {
    render(topBar('Mes autocollants', home, h('div', { class: 'pill' }, `${S.stickers.length} / ${STICKERS.length}`)),
      h('p', { class: 'note' }, '10 bonnes réponses = 1 autocollant ! ' + (S.set.hint === 'uk' ? '(10 правильних відповідей = 1 наліпка)' : S.set.hint === 'de' ? '(10 richtige Antworten = 1 Sticker)' : '')),
      h('div', { class: 'album' }, STICKERS.map(s => S.stickers.includes(s) ? h('div', null, s) : h('div', { class: 'lock' }, '?'))));
  }

  // Settings: microphone help + a test button that shows exactly what the iPad hears
  function micSettings() {
    const uk = S.set.hint === 'uk';
    if (!SR) return h('div', { class: 'set' }, h('h3', null, '🎤 Micro'), h('p', { class: 'note' }, 'Ce navigateur ne reconnaît pas la voix : l’enfant dit le mot à voix haute et touche « Je l’ai dit ».'));
    const out = h('div', { class: 'mictest' }, uk ? 'Натисніть і скажіть, наприклад, «bonjour».' : 'Tippen und z. B. „bonjour“ sagen.');
    const logEl = () => h('div', { class: 'miclog' }, (S.micLog || []).slice().reverse().map(x => h('div', null, `${x.t} · ${x.e === 'ok' ? '👂 « ' + x.h + ' »' : '⚠️ ' + x.e}`)));
    let logBox = logEl();
    const btn = h('button', { class: 'btn or', onclick: () => {
      out.textContent = '⏳ …';
      listen(t => { out.textContent = '« ' + t + ' »'; return false; }, st => { out.textContent = st === 'speech' ? '👂 …' : '🎤 ' + (uk ? 'Говоріть!' : 'Sprechen!'); })
        .then(alts => { out.textContent = '✅ ' + (uk ? 'iPad почув: ' : 'Das iPad hat gehört: ') + alts.slice(0, 3).map(a => '« ' + a + ' »').join(' / '); })
        .catch(e => { out.textContent = '⚠️ ' + e.message + ' · ' + micMsg(e); })
        .finally(() => { const n = logEl(); logBox.replaceWith(n); logBox = n; });
    } }, '🎤 ' + (uk ? 'Перевірити мікрофон' : 'Mikrofon testen'));
    const tips = uk ? [
      'Якщо пише «🔒 not-allowed / service-not-allowed»: Параметри → Загальні → Клавіатура → увімкнути «Диктування». Також Параметри → Safari → Мікрофон → «Дозволити», і Параметри → Екранний час → Обмеження → Дозволені програми: Siri і Диктування увімкнені.',
      'Додайте клавіатуру «Французька (Франція)»: Параметри → Загальні → Клавіатура → Клавіатури.',
      'Якщо пише «no-speech»: iPad нічого не чує. Говорити близько до верхнього краю iPad (там мікрофон), не закривати його чохлом чи пальцями. Кричати не треба, краще чітко і близько.',
      standalone() ? 'Додаток відкритий з іконки на екрані «Додому». Якщо мікрофон тут не працює, відкрийте цю ж адресу в Safari: там розпізнавання працює найкраще.' : ''
    ] : [
      'Bei „🔒 not-allowed / service-not-allowed“: Einstellungen → Allgemein → Tastatur → „Diktierfunktion“ aktivieren. Außerdem Einstellungen → Safari → Mikrofon → „Erlauben“, und bei Bildschirmzeit Siri & Diktat erlauben.',
      'Tastatur „Französisch (Frankreich)“ hinzufügen: Einstellungen → Allgemein → Tastatur → Tastaturen.',
      'Bei „no-speech“ hört das iPad nichts: nah an der Oberkante sprechen (dort ist das Mikrofon), Hülle und Finger nicht davor. Nicht schreien, lieber deutlich und nah.',
      standalone() ? 'Die App läuft vom Home-Bildschirm. Wenn das Mikrofon hier nicht geht, dieselbe Adresse in Safari öffnen: dort klappt die Erkennung am besten.' : ''
    ];
    return h('div', { class: 'set' }, h('h3', null, '🎤 Micro'), btn, out, logBox, h('ul', { class: 'note' }, tips.filter(Boolean).map(t => h('li', null, t))));
  }
  function settings() {
    loadVoices();
    const seg = (key, opts) => h('div', { class: 'seg' }, opts.map(([v, txt]) => h('button', { class: S.set[key] === v ? 'on' : '', onclick: () => { S.set[key] = v; save(); settings(); } }, txt)));
    const best = rankVoices(voices)[0];
    const vs = h('select', { onchange: e => { S.set.voice = e.target.value; save(); speak('Bonjour ! On apprend le français ensemble.'); } },
      h('option', { value: '' }, 'Automatique' + (best ? ' — ' + best.name : '')),
      rankVoices(voices).map(v => h('option', { value: v.name, selected: S.set.voice === v.name ? '' : null }, `${isFemale(v) ? '👩' : '🗣️'} ${v.name} (${v.lang})`)));
    const nm = h('input', { type: 'text', value: S.set.name, placeholder: 'Ton prénom', maxlength: 20, oninput: e => { S.set.name = e.target.value.trim(); save(); } });
    render(topBar('Réglages', home),
      h('div', { class: 'set' }, h('h3', null, 'Traduction'), seg('hint', [['de', '🇩🇪 Deutsch'], ['uk', '🇺🇦 Українська'], ['none', '🇫🇷 Rien']])),
      h('div', { class: 'set' }, h('h3', null, 'Voix'), seg('slow', [[false, '🐇 Normale'], [true, '🐢 Lente']]), h('div', { style: 'height:10px' }), vs,
        h('div', { style: 'height:10px' }), h('button', { class: 'btn', onclick: () => speak('Bonjour ! Voilà une trousse, un crayon et une gomme.') }, '▶️ Écouter la voix'),
        h('p', { class: 'note' }, S.set.hint === 'uk'
          ? 'Найкращий жіночий голос: на iPad відкрийте Параметри → Універсальний доступ → Усний контент → Голоси → Французька → «Audrey» і завантажте версію «Premium» (або «Enhanced»). Потім перезапустіть застосунок: він сам вибере цей голос.'
          : 'Die schönste Frauenstimme: am iPad Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Französisch → „Audrey“ und die Version „Premium“ (oder „Erweitert“) laden. Danach die App neu öffnen: sie wählt die Stimme automatisch.')),
      micSettings(),
      h('div', { class: 'set' }, h('h3', null, 'Sons'), seg('sfx', [[true, '🔔 Oui'], [false, '🔕 Non']])),
      h('div', { class: 'set' }, h('h3', null, 'Prénom'), nm, h('p', { class: 'note' }, 'Reste seulement sur cet iPad.')),
      h('div', { class: 'set' }, h('h3', null, 'Pour les parents'),
        h('p', { class: 'note' }, `Bonnes réponses : ${S.correct}. Aujourd'hui : ${todayCount()}. Mots avec ★★★ : ${ALL.filter(w => stars(w.id) === 3).length} / ${ALL.length - 11}.`),
        h('p', { class: 'note' }, 'À revoir : ' + (ALL.filter(w => w.kind !== 'frame' && (S.pts[w.id] || 0) < 2 && S.pts[w.id] !== undefined).map(label).join(', ') || '—')),
        h('button', { class: 'btn', onclick: () => { if (confirm('Effacer tous les progrès ?')) { const set = S.set; S = { pts: {}, stickers: [], correct: 0, days: {}, streak: 0, last: '', set }; save(); home(); } } }, '🗑️ Recommencer à zéro')));
  }

  // ───────── games ─────────
  let game = null;
  const ROUNDS = 10;
  function poolFor(t) { return t ? t.words : ALL.filter(w => w.kind !== 'frame'); }

  function makeRound(type, t) {
    if (type === 'gap' || type === 'order' || type === 'tell') return { type, s: makeSentence(type) };
    let pool = poolFor(t);
    if (type === 'article') pool = pool.filter(w => w.kind === 'noun' && !w.pl);
    const w = pickWeighted(pool, 1)[0];
    return { type, w };
  }
  function startGame(type, t, opts) {
    opts = opts || {};
    const rounds = [];
    if (opts.n) { for (let i = 0; i < opts.n; i++) rounds.push(makeRound(type, null)); }
    else if (opts.words) shuffle(opts.words).forEach(w => rounds.push({ type, w }));
    else if (type === 'daily') {
      const mix = ['listen', 'read', 'listen', 'article', 'letters', 'read', 'gap', 'letters', 'order', 'listen'];
      const pool = shuffle(pickWeighted(ALL.filter(w => w.kind !== 'frame'), 8));
      mix.forEach(m => {
        if (m === 'gap' || m === 'order') rounds.push({ type: m, s: makeSentence(m) });
        else if (m === 'article') rounds.push({ type: m, w: pickWeighted(NOUNS, 1)[0] });
        else rounds.push({ type: m, w: pool.pop() || pick(ALL.filter(w => w.kind !== 'frame')) });
      });
    } else {
      const n = (type === 'trace' || type === 'tell') ? 6 : ROUNDS;
      const seen = new Set();
      for (let i = 0; i < n; i++) {
        let r, k = 0;
        do { r = makeRound(type, t); k++; } while (r.w && seen.has(r.w.id) && k < 12);
        if (r.w) seen.add(r.w.id);
        rounds.push(r);
      }
    }
    game = { type, t, rounds, i: 0, good: 0, total: rounds.length, retried: new Set(), stickers: [], opts };
    nextRound();
  }
  function quit() { window.speechSynthesis && speechSynthesis.cancel(); const g = game; game = null; g && g.opts && g.opts.step != null ? planScreen() : g && g.t ? topic(g.t.id) : home(); }
  function gameShell(...kids) {
    const g = game;
    render(h('div', { class: 'gtop' }, h('button', { class: 'back', onclick: quit, 'aria-label': 'Quitter' }, '✖️'),
      h('div', { class: 'bar' }, h('i', { style: `width:${Math.round(100 * g.i / g.rounds.length)}%` })),
      h('div', { class: 'pill' }, `⭐ ${g.good}`)),
      h('div', { class: 'stage' }, ...kids));
  }
  function nextRound() {
    const g = game; if (!g) return;
    if (g.i >= g.rounds.length) return endGame();
    const r = g.rounds[g.i];
    ({ listen: rListen, read: rRead, article: rArticle, letters: rLetters, type: rType, trace: rTrace, speak: rSpeak, gap: rGap, order: rOrder, tell: rTell })[r.type](r);
  }
  // Called once per round. ok: true/false. pts: points for the word.
  function finish(r, ok, pts, fbEl, sayAfter) {
    const g = game; if (!g || r.done) return; r.done = true;
    const id = r.w ? r.w.id : 'raconte';
    if (r.w) srsUpdate(r.w.id, ok);
    if (ok) {
      g.good++; award(id, pts || 1); ding();
      if (countCorrect()) { const s = newSticker(); if (s) g.stickers.push(s); }
      const streakWow = g.good % 3 === 0;
      if (streakWow) { wow(pick(WOWS)); confetti(90); } else confetti(30);
      if (fbEl) { fbEl.className = 'feedback ok'; fbEl.textContent = pick(PRAISE) + ' ⭐'; }
    } else {
      award(id, -1); save(); buzz();
      if (fbEl) { fbEl.className = 'feedback no'; fbEl.textContent = 'Oups ! Regarde bien 👀'; }
      // try the word again later in this game
      if (r.w && !g.retried.has(r.w.id) && g.rounds.length < g.total + 4) { g.retried.add(r.w.id); g.rounds.push({ type: r.type, w: r.w, s: r.s }); }
    }
    const go = () => { g.i++; nextRound(); };
    const btn = h('button', { class: 'btn or next', onclick: () => { clearTimeout(timer); go(); } }, 'Suivant ➡️');
    fbEl && fbEl.after(btn);
    let timer = null;
    Promise.resolve(sayAfter ? speak(sayAfter) : null).then(() => { if (ok && r.type !== 'trace' && game === g) timer = setTimeout(() => { if (game === g && g.rounds[g.i] === r) go(); }, 900); });
  }
  function endGame() {
    const g = game; const pct = g.good / g.rounds.length;
    fanfare(); confetti(220); setTimeout(() => confetti(160), 600);
    const medal = pct >= .9 ? '🏆' : pct >= .7 ? '🥇' : pct >= .5 ? '🥈' : '🌟';
    const msg = pct >= .9 ? 'Incroyable !' : pct >= .7 ? 'Très bien !' : pct >= .5 ? 'Bien joué !' : 'Continue, tu progresses !';
    wow(pct >= .7 ? 'WOW !' : 'BRAVO !');
    render(h('div', { class: 'stage end' },
      h('div', { class: 'medal' }, medal), h('h2', null, msg),
      h('div', { class: 'q' }, `⭐ ${g.good} / ${g.rounds.length}`),
      g.stickers.length ? h('div', null, h('div', { class: 'q' }, 'Nouvel autocollant !'), h('div', { class: 'newsticker' }, g.stickers.join(' '))) : null,
      g.opts.step != null ? h('div', { class: 'row' }, h('button', { class: 'btn or', onclick: () => markStep(g.opts.step) }, 'Continuer le plan ➡️')) :
      h('div', { class: 'row' },
        h('button', { class: 'btn or', onclick: () => startGame(g.type, g.t) }, '🔁 Encore'),
        h('button', { class: 'btn', onclick: () => { game = null; g.t ? topic(g.t.id) : home(); } }, '🏠 Fini'))));
    speak(msg);
    game = null;
  }

  function distractors(w, n) {
    let pool = (TOPICS.find(t => t.id === w.topic).words).filter(x => x.id !== w.id);
    if (pool.length < n) pool = pool.concat(ALL.filter(x => x.kind !== 'frame' && x.topic !== w.topic));
    return shuffle(pool).slice(0, n);
  }
  function choiceGrid(r, items, render1, isPics, sayAfter) {
    const fb = h('div', { class: 'feedback' });
    const btns = items.map(x => h('button', { class: 'choice', onclick: () => {
      if (r.done) return;
      const ok = x.id === r.w.id;
      btns.forEach((b, i) => { if (items[i].id === r.w.id) b.classList.add('ok'); else if (b !== btns[items.indexOf(x)]) b.classList.add('dim'); });
      if (!ok) btns[items.indexOf(x)].classList.add('no');
      finish(r, ok, 1, fb, sayAfter);
    } }, render1(x)));
    return [h('div', { class: 'choices' + (isPics ? ' pics' : '') }, btns), fb];
  }
  function rListen(r) {
    const w = r.w, items = shuffle([w, ...distractors(w, 3)]);
    gameShell(h('div', { class: 'q' }, '👂 Écoute et touche la bonne image'),
      h('div', { class: 'audio' }, sayBtn(label(w)), sayBtn(label(w), true)),
      ...choiceGrid(r, items, x => picEl(x), true, label(w)));
    setTimeout(() => speak(label(w)), 250);
  }
  function rRead(r) {
    const w = r.w, items = shuffle([w, ...distractors(w, 3)]);
    gameShell(h('div', { class: 'q' }, '👀 Lis et touche la bonne image'),
      h('div', { class: 'word' }, label(w)),
      ...choiceGrid(r, items, x => picEl(x), true, label(w)));
  }
  function rArticle(r) {
    const w = r.w, fb = h('div', { class: 'feedback' });
    const opts = ['un', 'une'];
    const btns = opts.map(a => h('button', { class: 'choice', onclick: () => {
      if (r.done) return;
      const ok = (a === 'une') === (w.g === 'f');
      btns.forEach((b, i) => b.classList.add((opts[i] === 'une') === (w.g === 'f') ? 'ok' : (opts[i] === a ? 'no' : 'dim')));
      finish(r, ok, 1, fb, indef(w));
    } }, a + ' …'));
    gameShell(h('div', { class: 'q' }, '🤔 un ou une ?'), picEl(w, 'bigpic'), h('div', { class: 'word' }, '… ' + w.fr), hintEl(w),
      h('div', { class: 'choices' }, btns), fb);
  }

  // Spelling with letter tiles
  const EXTRA = 'aeiouéèrstnlc';
  function rLetters(r) {
    const w = r.w, target = w.fr.toLowerCase();
    const chars = [...target];
    const isL = c => /\p{L}/u.test(c);
    const need = chars.filter(isL);
    const extra = shuffle([...EXTRA].filter(c => !need.includes(c))).slice(0, Math.min(3, Math.max(2, 9 - need.length)));
    const tiles = shuffle([...need, ...extra]);
    let pos = 0, miss = 0, missTotal = 0;
    const fb = h('div', { class: 'feedback' });
    const slotEls = chars.map(c => h('div', { class: 'slot' + (isL(c) ? '' : ' fixed') }, isL(c) ? '' : c));
    const advance = () => { while (pos < chars.length && !isL(chars[pos])) pos++; slotEls.forEach((s, i) => s.classList.toggle('cur', i === pos)); };
    const tileEls = tiles.map(c => h('button', { class: 'ltile', onclick: e => {
      if (r.done) return;
      const el = e.currentTarget;
      if (c === chars[pos]) {
        slotEls[pos].textContent = c; el.classList.add('used'); pos++; miss = 0; tone([[660 + pos * 40, .08]]);
        tileEls.forEach(t => t.classList.remove('help'));
        advance();
        if (pos >= chars.length) finish(r, missTotal <= 1, 2, fb, label(w));
      } else {
        miss++; missTotal++; el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); buzz();
        if (miss >= 2) { const t = tileEls.find((t, i) => tiles[i] === chars[pos] && !t.classList.contains('used')); t && t.classList.add('help'); }
      }
    } }, c));
    const art = w.kind === 'noun' ? h('span', { class: 'art' }, w.art === "l'" ? "l'" : w.art) : null;
    gameShell(h('div', { class: 'q' }, '🔤 Écris le mot avec les lettres'),
      picEl(w, 'bigpic'), h('div', { class: 'audio' }, sayBtn(label(w)), sayBtn(label(w), true)), hintEl(w),
      h('div', { class: 'slots' }, art, slotEls), h('div', { class: 'tiles' }, tileEls), fb);
    advance();
    setTimeout(() => speak(label(w)), 250);
  }

  // Dictation with the keyboard
  const plain = s => s.replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[̀-ͯ]/g, '');
  function rType(r) {
    const w = r.w, fb = h('div', { class: 'feedback' });
    const inp = h('input', { class: 'typein', type: 'text', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false', lang: 'fr', enterkeyhint: 'done' });
    const check = () => {
      if (r.done) return;
      let v = inp.value.trim().toLowerCase().replace(/’/g, "'").replace(/\s+/g, ' ');
      if (w.kind === 'noun') v = v.replace(/^(le|la|les|un|une|des)\s+/, '').replace(/^l'\s*/, '');
      if (!v) return inp.focus();
      const t = w.fr.toLowerCase(); inp.blur();
      if (v === t) finish(r, true, 2, fb, label(w));
      else if (plain(v) === plain(t)) { finish(r, true, 1, fb, label(w)); fb.textContent = 'Presque parfait ! Regarde les accents : ' + w.fr; }
      else { finish(r, false, 0, fb, label(w)); fb.after(h('div', { class: 'answer' }, label(w))); }
    };
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
    const accents = h('div', { class: 'accents' }, [...'éèêàâçôîûù'].map(c => h('button', { onmousedown: e => e.preventDefault(), onclick: () => { const s = inp.selectionStart ?? inp.value.length; inp.value = inp.value.slice(0, s) + c + inp.value.slice(inp.selectionEnd ?? s); inp.focus(); inp.setSelectionRange(s + 1, s + 1); } }, c)));
    gameShell(h('div', { class: 'q' }, '⌨️ Écoute et écris le mot'),
      h('div', { class: 'audio' }, sayBtn(label(w)), sayBtn(label(w), true)), picEl(w, 'bigpic'),
      w.kind === 'noun' ? h('div', { class: 'q' }, (w.art === "l'" ? "l'" : w.art) + ' …') : null,
      inp, accents, h('button', { class: 'btn gr', onclick: check }, '✔️ Vérifier'), fb);
    setTimeout(() => speak(label(w)), 250);
  }

  // Tracing with a finger or Apple Pencil
  function rTrace(r) {
    const w = r.w, text = label(w), fb = h('div', { class: 'feedback' });
    const box = h('div', { class: 'trace' }), guide = h('canvas'), ink = h('canvas');
    box.append(guide, ink);
    gameShell(h('div', { class: 'q' }, '✍️ Repasse sur le mot'), h('div', { class: 'audio' }, picEl(w, 'small'), sayBtn(text)), box,
      h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => clear() }, '🧽 Effacer'),
        h('button', { class: 'btn gr', onclick: () => { if (!drew) return; finish(r, true, 1, fb, text); } }, "✔️ J'ai fini")), fb);
    const dpr = devicePixelRatio || 1; let drew = false;
    const W = box.clientWidth, H = box.clientHeight;
    [guide, ink].forEach(c => { c.width = W * dpr; c.height = H * dpr; c.getContext('2d').scale(dpr, dpr); });
    const g = guide.getContext('2d');
    let fs = 140; g.font = `800 ${fs}px ui-rounded, "SF Pro Rounded", system-ui, sans-serif`;
    while (g.measureText(text).width > W - 40 && fs > 40) { fs -= 6; g.font = `800 ${fs}px ui-rounded, "SF Pro Rounded", system-ui, sans-serif`; }
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#ffe9d4'; g.fillText(text, W / 2, H / 2);
    g.setLineDash([6, 8]); g.lineWidth = 2.5; g.strokeStyle = '#f0a35e'; g.strokeText(text, W / 2, H / 2);
    const c = ink.getContext('2d'); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#2f62c8';
    let down = false, last = null;
    const pt = e => { const b = ink.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top, e.pressure || .5]; };
    ink.addEventListener('pointerdown', e => { down = true; last = pt(e); ink.setPointerCapture(e.pointerId); });
    ink.addEventListener('pointermove', e => {
      if (!down) return; const p = pt(e);
      c.lineWidth = e.pointerType === 'pen' ? 4 + p[2] * 8 : 9;
      c.beginPath(); c.moveTo(last[0], last[1]); c.lineTo(p[0], p[1]); c.stroke(); last = p; drew = true;
    });
    const up = () => { down = false; }; ink.addEventListener('pointerup', up); ink.addEventListener('pointercancel', up);
    function clear() { c.clearRect(0, 0, W, H); drew = false; }
    setTimeout(() => speak(text), 250);
  }

  // Speaking (speech recognition, with a fallback)
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  // One listening session. onLive(text) gets partial text and may return true to stop early (match found).
  // iPad often never sends a "final" result, so we keep partial text, stop after a short silence, and allow tap-to-stop.
  let activeRec = null;
  // Speech recognition. iPad notes: it needs Dictation switched on and the mic allowed; it often ends at once
  // if it starts while the app is still speaking, so we wait for the voice and retry once on a quick empty end.
  let manualStop = false;
  function micLog(e, heardTxt) {
    S.micLog = (S.micLog || []).concat([{ t: new Date().toTimeString().slice(0, 5), e, h: heardTxt || '' }]).slice(-8); save();
  }
  function listen(onLive, onState) {
    return new Promise((resolve, reject) => {
      if (!SR) return reject(new Error('unsupported'));
      const tts = window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending);
      window.speechSynthesis && speechSynthesis.cancel();
      manualStop = false;
      const heard = new Set(); let latest = '', tries = 0;
      const attempt = () => {
        const rec = new SR(); activeRec = rec; tries++;
        rec.lang = 'fr-FR'; rec.interimResults = true; rec.maxAlternatives = 5; rec.continuous = false;
        let err = null, quiet = null, cap = null, gotAudio = false; const t0 = Date.now();
        const stop = () => { try { rec.stop(); } catch (e) { /* */ } };
        rec.onstart = () => { onState && onState('listening'); };
        rec.onaudiostart = () => { gotAudio = true; };
        rec.onspeechstart = () => { gotAudio = true; onState && onState('speech'); };
        rec.onresult = e => {
          let txt = '';
          for (let i = 0; i < e.results.length; i++) {
            txt += e.results[i][0].transcript + ' ';
            Array.from(e.results[i]).forEach(a => a.transcript && heard.add(a.transcript));
          }
          latest = txt.trim();
          clearTimeout(quiet); quiet = setTimeout(stop, 1600);   // children say one word: stop soon after they finish
          if (onLive && onLive(latest, [...heard])) stop();
        };
        rec.onerror = e => { err = e.error || 'error'; };
        rec.onend = () => {
          activeRec = null; clearTimeout(quiet); clearTimeout(cap);
          if (latest) heard.add(latest);
          if (heard.size) { micLog('ok', latest || [...heard][0]); return resolve([...heard]); }
          const blocked = err === 'not-allowed' || err === 'service-not-allowed';
          if (!blocked && !manualStop && tries < 2 && (Date.now() - t0 < 1500 || err === 'no-speech' || err === 'audio-capture' || err === 'aborted')) { setTimeout(attempt, 400); return; }
          const why = err || (gotAudio ? 'no-match' : 'no-speech');
          micLog(why); reject(new Error(why));
        };
        try { rec.start(); } catch (e) { activeRec = null; micLog('start:' + (e.name || e.message)); return reject(new Error('start-failed')); }
        cap = setTimeout(stop, 9000);
      };
      setTimeout(attempt, tts ? 450 : 80);
    });
  }
  const stopListening = () => { manualStop = true; if (activeRec) try { activeRec.stop(); } catch (e) { /* */ } };
  const standalone = () => window.navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  // Friendly words for the child + a hint for the parent when the iPad blocks the mic
  function micMsg(err) {
    const e = String(err && err.message || err || '');
    if (/not-allowed|service-not-allowed|start-failed/.test(e)) return '🔒 Le micro ne marche pas. ' + (S.set.hint === 'uk' ? '(Батькам: дивіться ⚙️ → 🎤 Micro)' : '(Eltern: ⚙️ → 🎤 Micro)');
    if (/no-speech/.test(e)) return 'Je n’ai rien entendu 🙉 Parle tout près du micro !';
    if (/no-match/.test(e)) return 'J’ai entendu un bruit, mais pas de mot. Encore une fois, fort et clair 🙂';
    if (/audio-capture/.test(e)) return 'Le micro est occupé. Attends un peu et réessaie 🎤';
    if (/network/.test(e)) return 'La voix a besoin d’internet 📶';
    return 'Touche 🎤, puis parle fort et clair 🙂';
  }
  const NUMW = ['zero', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze'];
  const normW = s => plain(s.toLowerCase()).replace(/\b(1[0-2]|[0-9])\b/g, d => ' ' + NUMW[+d] + ' ').replace(/[’']/g, ' ').replace(/[^a-z ]/g, ' ').split(/\s+/).filter(Boolean);
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
    return prev[n];
  }
  // Rough "how it sounds" key, so homophones match: vert = verre = vers, sous = sou, banc = ban, gris = grie…
  function sound(w) {
    let x = plain(w.toLowerCase()).replace(/[^a-z]/g, '');
    x = x.replace(/^h/, '').replace(/nc$/, 'n').replace(/ph/g, 'f').replace(/qu/g, 'k').replace(/c([eiy])/g, 's$1').replace(/c/g, 'k').replace(/g([eiy])/g, 'j$1').replace(/gu([ei])/g, 'g$1')
      .replace(/eau|au/g, 'o').replace(/ill/g, 'y').replace(/ai|ei/g, 'e').replace(/oi/g, 'wa').replace(/ou/g, 'u')
      .replace(/(an|am|en|em)(?![aeiouy])/g, 'A').replace(/(on|om)(?![aeiouy])/g, 'O').replace(/(ain|ein|in|im|un)(?![aeiouy])/g, 'I')
      .replace(/(er|ez|et)$/, 'e').replace(/([^aeiouyAOI])e$/, '$1').replace(/[stxdpz]+$/, '').replace(/e$/, '')
      .replace(/(.)\1+/g, '$1');
    return x || w;
  }
  // Did the child say this word? Looks at every alternative the recogniser heard.
  let SOUNDMAP = null;   // sound key -> words, to keep real look-alikes apart (sur / sous)
  const isRival = (sx, word) => { if (!SOUNDMAP) { SOUNDMAP = {}; ALL.filter(w => w.kind !== 'frame').forEach(w => { const k = sound(normW(w.fr).join('')); (SOUNDMAP[k] = SOUNDMAP[k] || []).push(w.fr); }); } return (SOUNDMAP[sx] || []).some(f => f !== word); };
  function heardWord(word, alts) {
    const t = normW(word).join(''), ts = sound(t);
    return alts.some(a => {
      const ws = normW(a);
      if (!ws.length) return false;
      const joined = ws.join('');
      const cand = ws.concat(ws.slice(1).map((x, i) => ws[i] + x));            // single words and pairs ("en seignant")
      return cand.some(x => {
        if (x === t || sound(x) === ts) return true;
        const L = Math.max(t.length, x.length);
        if (t.length >= 5 && lev(x, t) / L <= .34) return true;
        if (ts.length >= 4 && lev(sound(x), ts) <= (ts.length >= 6 ? 2 : 1)) return true;
        const sx = sound(x);   // short words: a child's "bon" for "banc" is fine, unless it is another word we teach
        if (ts.length <= 3 && sx.length <= 4 && sx[0] === ts[0] && lev(sx, ts) <= 1 && !isRival(sx, word)) return true;
        return false;
      }) || (ws.length <= 3 && ts.length >= 4 && lev(sound(joined), ts) <= Math.floor(ts.length / 4));
    });
  }
  function micUI(r, onHeard, fallbackLabel) {
    const fb = h('div', { class: 'feedback' }), heard = h('div', { class: 'heard' });
    const mic = h('button', { class: 'mic', 'aria-label': 'Parler' }, '🎤');
    const self = h('button', { class: 'btn', onclick: () => { stopListening(); finish(r, true, 1, fb); } }, fallbackLabel);
    if (!SR) {
      return [h('p', { class: 'note' }, 'Dis-le à voix haute, puis touche le bouton.'), self, fb];
    }
    let on = false, tries = 0, errs = 0;
    const nudgeSelf = () => self.classList.add('pulse');
    mic.onclick = () => {
      if (r.done) return;
      if (on) return stopListening();                                   // tap again = stop
      on = true; mic.classList.add('on'); mic.textContent = '⏹'; heard.textContent = '⏳ …'; fb.textContent = ''; fb.className = 'feedback';
      let early = false, last = '';
      listen((t, alts) => { last = t; heard.textContent = '« ' + t + ' »'; if (onHeard(alts.concat(t))) { early = true; return true; } return false; },
        st => { heard.textContent = st === 'speech' ? '👂 …' : '🎤 Parle maintenant !'; })
        .then(alts => {
          on = false; mic.classList.remove('on'); mic.textContent = '🎤'; tries++;
          heard.textContent = 'J’ai entendu : « ' + (last || alts[0] || '') + ' »';
          if (early || onHeard(alts)) finish(r, true, 2, fb);
          else if (tries >= 3) { finish(r, true, 1, fb); fb.textContent = 'Pas grave, bien essayé ! 👍'; }
          else { fb.className = 'feedback no'; fb.textContent = 'Presque ! Écoute 🔊 et encore une fois 🎤'; if (tries >= 2) nudgeSelf(); }
        }).catch(e => { on = false; mic.classList.remove('on'); mic.textContent = '🎤'; errs++; heard.textContent = ''; fb.className = 'feedback'; fb.textContent = micMsg(e); if (errs >= 2) nudgeSelf(); });
    };
    return [mic, heard, fb, self];
  }
  // Small "répète" mic for the learn cards
  function repeatMic(w) {
    if (!SR) return null;
    const out = h('span', { class: 'heard' });
    const b = h('button', { class: 'say mic-s', 'aria-label': 'Répète' }, '🎤');
    let on = false, tries = 0;
    b.onclick = () => {
      if (on) return stopListening();
      on = true; b.classList.add('on'); out.textContent = '⏳';
      let ok = false, last = '';
      listen((t, alts) => { last = t; out.textContent = '« ' + t + ' »'; ok = heardWord(w.fr, alts.concat(t)); return ok; },
        st => { out.textContent = st === 'speech' ? '👂 …' : '🎤 Parle !'; })
        .then(alts => {
          ok = ok || heardWord(w.fr, alts); tries++;
          const said = '« ' + (last || alts[0] || '') + ' » ';
          if (ok) { out.textContent = '✅ ' + pick(PRAISE); ding(); confetti(40); }
          else if (tries >= 3) { out.textContent = said + '👍 Bien essayé !'; }
          else out.textContent = said + '🔁 Encore !';
        })
        .catch(e => { out.textContent = micMsg(e); })
        .finally(() => { on = false; b.classList.remove('on'); });
    };
    return h('div', { class: 'audio' }, b, out);
  }
  function rSpeak(r) {
    const w = r.w;
    gameShell(h('div', { class: 'q' }, '🎤 Dis le mot en français'), picEl(w, 'bigpic'), hintEl(w),
      h('div', { class: 'audio' }, sayBtn(label(w)), sayBtn(label(w), true)),
      ...micUI(r, alts => heardWord(w.fr, alts), "✔️ Je l'ai dit"));
  }

  // ───────── sentences (« Raconte l'image ») ─────────
  const COLOURABLE = NOUNS.filter(w => P.colourable.includes((w.pic || '').replace('svg:', '')));
  const NUM = ['une', 'deux', 'trois'];
  function makeSentence(mode) {
    const kinds = mode === 'tell' ? ['lr', 'tb'] : ['voila', 'ilya', 'couleur', 'lr', 'tb', 'people', 'prep', 'couleur', 'lr'];
    const k = pick(kinds);
    const two = shuffle(NOUNS.filter(w => w.id !== 'fille' && w.id !== 'garcon')).slice(0, 3);
    if (k === 'voila') {
      const w = two[0]; const wrong = (w.g === 'f' ? 'un ' : 'une ') + w.fr;
      return { scene: { layout: 'single', items: [{ w }] }, before: 'Voilà', answer: indef(w), after: '.', options: [indef(w), wrong, indef(two[1])], w };
    }
    if (k === 'ilya') {
      return { scene: { layout: 'lr', items: [{ w: two[0] }, { w: two[1] }] }, before: 'Il y a', answer: indef(two[0]), after: "sur l'image.", options: [indef(two[0]), indef(two[2])], w: two[0], alt: [indef(two[1])] };
    }
    if (k === 'couleur') {
      const w = pick(COLOURABLE), cols = shuffle(COLOURS).slice(0, 3), c = cols[0];
      const adj = x => w.g === 'f' ? x.fem : x.fr;
      return { scene: { layout: 'single', items: [{ w, colour: c.hex }] }, before: Def(w) + ' est', answer: adj(c), after: '.', options: cols.map(adj), w };
    }
    if (k === 'lr') {
      const side = pick(['gauche', 'droite']), w = side === 'gauche' ? two[0] : two[1], other = side === 'gauche' ? two[1] : two[0];
      return { scene: { layout: 'lr', items: [{ w: two[0] }, { w: two[1] }] }, before: `À ${side} se trouve`, answer: indef(w), after: '.', options: [indef(w), indef(other), indef(two[2])], w, others: two.slice(0, 2) };
    }
    if (k === 'tb') {
      const side = pick(['haut', 'bas']), w = side === 'haut' ? two[0] : two[1], other = side === 'haut' ? two[1] : two[0];
      return { scene: { layout: 'tb', items: [{ w: two[0] }, { w: two[1] }] }, before: `En ${side} je vois`, answer: indef(w), after: '.', options: [indef(w), indef(other), indef(two[2])], w, others: two.slice(0, 2) };
    }
    if (k === 'people') {
      const n = 1 + Math.floor(Math.random() * 3);
      const ppl = shuffle([BYID.fille, BYID.garcon, BYID.enseignante, BYID.enseignant, BYID.fille, BYID.garcon]).slice(0, n);
      return { scene: { layout: 'people', items: ppl.map(w => ({ w })) }, before: 'Je vois', answer: NUM[n - 1], after: n > 1 ? "personnes sur l'image." : "personne sur l'image.", options: NUM.slice() };
    }
    const pr = pick(PREPS);
    return { scene: { layout: 'prep', items: [{ w: pr }] }, before: 'Le caméléon est', answer: pr.fr, after: 'la boîte.', options: [pr.fr, ...shuffle(PREPS.filter(x => x !== pr)).slice(0, 2).map(x => x.fr)] };
  }
  const full = s => `${s.before} ${s.answer}${s.after === '.' ? '.' : ' ' + s.after}`;
  function sceneEl(sc) {
    return h('div', { class: 'scene ' + sc.layout }, sc.items.map(it => picEl(it.w, '', it.colour)));
  }
  function rGap(r) {
    const s = r.s, fb = h('div', { class: 'feedback' });
    const gap = h('span', { class: 'gap' }, '   ');
    const opts = shuffle(s.options);
    const btns = opts.map(o => h('button', { class: 'choice', onclick: () => {
      if (r.done) return;
      const ok = o === s.answer || (s.alt || []).includes(o);
      gap.textContent = ok ? o : s.answer;
      btns.forEach((b, i) => b.classList.add(opts[i] === s.answer ? 'ok' : opts[i] === o ? 'no' : 'dim'));
      finish(r, ok, 1, fb, ok ? `${s.before} ${o}${s.after === '.' ? '.' : ' ' + s.after}` : full(s));
      if (ok) award('raconte', 1);
    } }, o));
    gameShell(h('div', { class: 'q' }, "🧩 Regarde l'image et complète"), sceneEl(s.scene),
      h('div', { class: 'sentence' }, s.before + ' ', gap, s.after === '.' ? '.' : ' ' + s.after),
      h('div', { class: 'choices' + (btns.length === 3 ? ' c3' : '') }, btns), fb);
  }
  function rOrder(r) {
    const s = r.s, text = full(s), words = text.split(' ');
    let pos = 0, miss = 0, mistakes = 0;
    const fb = h('div', { class: 'feedback' }), built = h('div', { class: 'built' });
    const order = shuffle(words.map((w, i) => ({ w, i })));
    const tiles = order.map(o => h('button', { class: 'ltile wtile', onclick: e => {
      if (r.done) return;
      const el = e.currentTarget;
      if (o.w === words[pos]) {
        built.append(h('span', null, o.w)); el.classList.add('used'); pos++; miss = 0; tone([[600 + pos * 50, .08]]);
        tiles.forEach(t => t.classList.remove('help'));
        if (pos >= words.length) { finish(r, mistakes <= 2, 1, fb, text); if (mistakes <= 2) award('raconte', 1); }
      } else {
        miss++; mistakes++; el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); buzz();
        if (miss >= 2) { const t = tiles.find((t, j) => order[j].w === words[pos] && !t.classList.contains('used')); t && t.classList.add('help'); }
      }
    } }, o.w));
    gameShell(h('div', { class: 'q' }, '🚂 Range les mots dans le bon ordre'), sceneEl(s.scene),
      h('div', { class: 'audio' }, sayBtn(text), sayBtn(text, true)), built, h('div', { class: 'tiles' }, tiles), fb);
  }
  function rTell(r) {
    const s = r.s, model = full(s);
    const [a, b] = s.scene.items.map(x => x.w);
    const frames = s.scene.layout === 'lr' ? ["Il y a … sur l'image.", 'À gauche se trouve …', 'À droite se trouve …'] : ["Sur l'image il y a …", 'En haut je vois …', 'En bas je vois …'];
    gameShell(h('div', { class: 'q' }, "🗣️ Raconte l'image !"), sceneEl(s.scene),
      h('div', { class: 'chips' }, frames.map(f => h('button', { onclick: () => speak(f) }, f))),
      h('div', { class: 'row', style: 'justify-content:center;margin:0' }, h('button', { class: 'btn bl', onclick: () => speak(model) }, '💡 Exemple')),
      ...micUI(r, alts => { const ok = heardWord(a.fr, alts) || heardWord(b.fr, alts); if (ok) award('raconte', 2); return ok; }, "✔️ J'ai raconté"));
  }

  // ───────── L'Arène : 3 quick rounds against 5 players, scores, ranking, ranks ─────────
  const RANKS = [[0, '🥉 Bronze'], [400, '🥈 Argent'], [1200, '🥇 Or'], [2500, '💠 Platine'], [4500, '💎 Diamant'], [7500, '👑 Légende']];
  const rankOf = xp => { let i = 0; RANKS.forEach((r, j) => { if (xp >= r[0]) i = j; }); return i; };
  const AVATARS = ['🦊', '🐱', '🐼', '🦄', '🐸', '🐯', '🐰', '🐨', '🐧', '🦁'];
  const BOTS = [['Léo', '🐶'], ['Emma', '🐰'], ['Noah', '🐸'], ['Chloé', '🐱'], ['Hugo', '🐻'], ['Jade', '🦋'], ['Lucas', '🐵'], ['Inès', '🦄'], ['Tom', '🐯'], ['Zoé', '🐨']];
  let AR = null;            // the running match
  function arenaState() { S.arena = Object.assign({ xp: 0, wins: 0, games: 0, best: 0, avatar: '🦊', podiums: 0 }, S.arena || {}); return S.arena; }
  function arStop() { if (AR) { clearInterval(AR.tick); clearTimeout(AR.to); } }
  function arenaLobby() {
    arStop(); AR = null; window.speechSynthesis && speechSynthesis.cancel();
    const A = arenaState(), ri = rankOf(A.xp), next = RANKS[ri + 1];
    const pct = next ? Math.round(100 * (A.xp - RANKS[ri][0]) / (next[0] - RANKS[ri][0])) : 100;
    render(topBar("L'Arène", home, h('div', { class: 'pill' }, RANKS[ri][1])),
      h('div', { class: 'stage arena-lobby' },
        h('div', { class: 'me-av' }, A.avatar), h('h2', null, (S.set.name || 'Toi') + ' · ' + RANKS[ri][1]),
        h('div', { class: 'bar xp' }, h('i', { style: `width:${pct}%` })),
        h('div', { class: 'sub' }, next ? `${A.xp} / ${next[0]} XP → ${next[1]}` : `${A.xp} XP · rang maximum !`),
        h('div', { class: 'avs' }, AVATARS.map(a => h('button', { class: a === A.avatar ? 'on' : '', onclick: () => { A.avatar = a; save(); arenaLobby(); } }, a))),
        h('div', { class: 'rounds-info' },
          h('div', null, '⚡', h('b', null, 'Éclair'), h('span', null, 'Touche la bonne image, vite !')),
          h('div', null, '👗', h('b', null, 'Défilé'), h('span', null, 'Habille la star avec les bonnes couleurs')),
          h('div', null, '🔤', h('b', null, 'Mot mystère'), h('span', null, 'Écris le mot avec les lettres'))),
        h('button', { class: 'btn or play', onclick: arenaStart }, '▶️ JOUER'),
        h('div', { class: 'sub' }, `🏆 Victoires : ${A.wins} · 🎖️ Podiums : ${A.podiums} · ⭐ Record : ${A.best}`)));
  }
  function arenaStart() {
    const A = arenaState();
    const bots = shuffle(BOTS).slice(0, 5).map(([n, e]) => ({ name: n, av: e, score: 0, skill: 0.6 + Math.random() * 0.6 + Math.min(rankOf(A.xp), 5) * 0.03 }));
    AR = { round: 0, me: { name: S.set.name || 'Toi', av: A.avatar, score: 0, me: true }, bots, tick: null, to: null };
    arenaIntro();
  }
  const ROUNDS_AR = [
    { k: 'eclair', icon: '⚡', name: 'Éclair', secs: 30 },
    { k: 'defile', icon: '👗', name: 'Défilé', secs: 45 },
    { k: 'mystere', icon: '🔤', name: 'Mot mystère', secs: 40 }
  ];
  function arenaIntro() {
    const R = ROUNDS_AR[AR.round];
    render(h('div', { class: 'stage arena-intro' }, h('div', { class: 'sub' }, `Manche ${AR.round + 1} / 3`), h('div', { class: 'medal' }, R.icon), h('h2', null, R.name),
      h('div', { class: 'count' }, '3')));
    speak(`Manche ${AR.round + 1} : ${R.name} !`);
    let n = 3; const c = app.querySelector('.count');
    AR.tick = setInterval(() => { n--; tone([[n ? 523 : 1047, .15]]); if (n > 0) c.textContent = n; else { clearInterval(AR.tick); c.textContent = 'GO !'; AR.to = setTimeout(arenaRound, 500); } }, 800);
  }
  function arenaRound() {
    const R = ROUNDS_AR[AR.round];
    AR.rs = 0; AR.combo = 0; AR.left = R.secs; AR.end = Date.now() + R.secs * 1000;
    AR.tick = setInterval(() => {
      AR.left = Math.max(0, Math.ceil((AR.end - Date.now()) / 1000));
      const t = app.querySelector('.timer'); if (t) { t.textContent = '⏱ ' + AR.left; t.classList.toggle('hurry', AR.left <= 5); }
      if (AR.left <= 0) { clearInterval(AR.tick); clearTimeout(AR.to); arenaRoundEnd(); }
    }, 250);
    ({ eclair: arEclair, defile: arDefile, mystere: arMystere })[R.k]();
  }
  function arShell(...kids) {
    const R = ROUNDS_AR[AR.round];
    render(h('div', { class: 'gtop' }, h('button', { class: 'back', onclick: arenaLobby, 'aria-label': 'Quitter' }, '✖️'),
      h('div', { class: 'pill' }, `${R.icon} ${AR.round + 1}/3`), h('div', { class: 'timer pill' }, '⏱ ' + AR.left),
      h('div', { class: 'pill score' }, `⭐ ${AR.me.score + AR.rs}`), AR.combo > 1 ? h('div', { class: 'pill combo' }, `🔥 x${Math.min(AR.combo, 5)}`) : null),
      h('div', { class: 'stage' }, ...kids));
  }
  function arGain(base, ok, w) {
    if (w) { award(w.id, ok ? 1 : -1); srsUpdate(w.id, ok); }
    if (ok) {
      AR.combo++; const pts = base * Math.min(AR.combo, 5); AR.rs += pts; ding();
      if (AR.combo % 4 === 0) { wow(pick(WOWS)); confetti(80); } else confetti(20);
      if (countCorrect()) newSticker();
      return pts;
    }
    AR.combo = 0; buzz(); save(); return 0;
  }
  const floatPts = (el, txt) => { const f = h('div', { class: 'floatpts' }, txt); el.append(f); setTimeout(() => f.remove(), 900); };
  // Round 1: listen or read, tap the picture
  function arEclair() {
    if (AR.left <= 0) return;
    const w = pickWeighted(CURR, 1)[0], items = shuffle([w, ...distractors(w, 3)]), mode = Math.random() < .5 ? 'listen' : 'read';
    let done = false;
    const btns = items.map(x => h('button', { class: 'choice', onclick: e => {
      if (done) return; done = true;
      const ok = x === w, pts = arGain(100, ok, w);
      btns[items.indexOf(w)].classList.add('ok'); if (!ok) e.currentTarget.classList.add('no');
      if (ok) floatPts(e.currentTarget, '+' + pts);
      AR.to = setTimeout(arEclair, ok ? 450 : 1100);
    } }, picEl(x)));
    arShell(h('div', { class: 'q' }, mode === 'listen' ? '👂 Écoute !' : '👀 Lis !'),
      mode === 'listen' ? h('div', { class: 'audio' }, sayBtn(label(w))) : h('div', { class: 'word' }, label(w)),
      h('div', { class: 'choices pics' }, btns));
    if (mode === 'listen') speak(label(w));
  }
  // Round 2: the fashion show
  const CLOTHES = [
    { id: 'chapeau', fr: 'Le chapeau', g: 'm', pl: false, de: 'der Hut', uk: 'капелюх' },
    { id: 'robe', fr: 'La robe', g: 'f', pl: false, de: 'das Kleid', uk: 'сукня' },
    { id: 'chaussures', fr: 'Les chaussures', g: 'f', pl: true, de: 'die Schuhe', uk: 'туфлі' }
  ];
  const colWord = (c, it) => { let x = it.g === 'f' ? c.fem : c.fr; if (it.pl && !/[sx]$/.test(x) && x !== 'orange') x += 's'; return x; };
  function doll(col) {
    const c = k => col[k] || '#eee';
    return `<svg viewBox="0 0 120 200" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="194" rx="34" ry="4" fill="rgba(0,0,0,.12)"/>
      <path d="M38 40 Q60 6 82 40 L84 70 Q60 80 36 70 Z" fill="#6b3d1f"/>
      <circle cx="60" cy="48" r="20" fill="#f6c9a5"/>
      <circle cx="53" cy="47" r="2.4" fill="#3a2a1d"/><circle cx="67" cy="47" r="2.4" fill="#3a2a1d"/>
      <path d="M53 56 Q60 62 67 56" stroke="#c0392b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <circle cx="49" cy="54" r="3" fill="#f7a6a6" opacity=".6"/><circle cx="71" cy="54" r="3" fill="#f7a6a6" opacity=".6"/>
      <ellipse cx="60" cy="31" rx="30" ry="6" fill="${c('chapeau')}" stroke="rgba(0,0,0,.2)"/>
      <path d="M44 31 Q46 10 60 10 Q74 10 76 31 Z" fill="${c('chapeau')}" stroke="rgba(0,0,0,.2)"/>
      <rect x="44" y="25" width="32" height="5" fill="rgba(0,0,0,.15)"/>
      <rect x="55" y="66" width="10" height="8" fill="#f6c9a5"/>
      <path d="M44 74 L76 74 L94 150 L26 150 Z" fill="${c('robe')}" stroke="rgba(0,0,0,.2)"/>
      <path d="M44 76 L30 112 M76 76 L90 112" stroke="#f6c9a5" stroke-width="7" stroke-linecap="round"/>
      <rect x="47" y="150" width="7" height="30" fill="#f6c9a5"/><rect x="66" y="150" width="7" height="30" fill="#f6c9a5"/>
      <path d="M40 180 h16 v8 h-20 q0-8 4-8z" fill="${c('chaussures')}" stroke="rgba(0,0,0,.25)"/>
      <path d="M64 180 h16 q4 0 4 8 h-20z" fill="${c('chaussures')}" stroke="rgba(0,0,0,.25)"/></svg>`;
  }
  function arDefile() {
    if (AR.left <= 0) return;
    const want = {}, got = {}, cols = shuffle(COLOURS).slice(0, 3);
    CLOTHES.forEach((it, i) => { want[it.id] = cols[i]; });
    let cur = 0, wrong = 0; const t0 = Date.now();
    const sentence = it => `${it.fr} ${it.pl ? 'sont' : 'est'} ${colWord(want[it.id], it)}.`;
    const lines = CLOTHES.map(it => h('div', { class: 'cline' }, h('span', null, sentence(it)), h('button', { class: 'mini-say', onclick: () => speak(sentence(it)) }, '🔊')));
    const dl = h('div', { class: 'doll', html: doll(got) });
    const sw = h('div', { class: 'swatches' }, shuffle(COLOURS).map(c => h('button', { style: `background:${c.hex}`, 'aria-label': 'couleur', onclick: e => {
      if (cur >= CLOTHES.length) return;
      const it = CLOTHES[cur];
      got[it.id] = c.hex; dl.innerHTML = doll(got);
      if (c === want[it.id]) { tone([[700 + cur * 80, .1]]); lines[cur].classList.add('ok'); }
      else { wrong++; lines[cur].classList.add('no'); buzz(); }
      cur++; lines.forEach((l, i) => l.classList.toggle('cur', i === cur));
      if (cur < CLOTHES.length) speak(sentence(CLOTHES[cur]));
      else runway();
    } })));
    lines[0].classList.add('cur');
    arShell(h('div', { class: 'q' }, '👗 Habille la star !'), h('div', { class: 'defile' }, dl, h('div', { class: 'clines' }, lines)), sw);
    speak(sentence(CLOTHES[0]));
    function runway() {
      const right = 3 - wrong, fast = (Date.now() - t0) < 12000;
      const stars = Math.max(1, Math.min(5, right + (right === 3 ? 1 : 0) + (right === 3 && fast ? 1 : 0)));
      const pts = right === 3 ? arGain(60 * stars, true) : (right ? (AR.rs += 40 * stars, AR.combo = 0, 40 * stars) : arGain(0, false));
      dl.classList.add('walk');
      const judges = h('div', { class: 'judges' }, ['🐱', '🦉', '🐶'].map((j, i) => h('div', { class: 'judge' }, h('span', null, j),
        h('b', { style: `animation-delay:${.3 + i * .35}s` }, '⭐'.repeat(Math.max(1, Math.min(5, stars + (i === 1 ? 0 : (Math.random() < .5 ? 0 : (stars < 5 ? 1 : -1))))))))));
      sw.replaceWith(h('div', null, judges, h('div', { class: 'feedback ' + (right === 3 ? 'ok' : 'no') }, right === 3 ? `Magnifique ! +${pts}` : `${right} / 3 · +${pts}`)));
      if (right === 3) { wow(stars >= 5 ? 'WOW !' : 'SUPER !'); confetti(120); speak(stars >= 5 ? 'Magnifique ! Bravo !' : 'Très joli !'); }
      AR.to = setTimeout(arDefile, 2600);
    }
  }
  // Round 3: spell the word, fast
  function arMystere() {
    if (AR.left <= 0) return;
    const w = pickWeighted(CURR.filter(x => x.fr.length <= 9), 1)[0], chars = [...w.fr];
    const isL = c => /\p{L}/u.test(c);
    const tiles = shuffle(chars.filter(isL).concat(shuffle([...'aeiourstnl'].filter(c => !chars.includes(c))).slice(0, 2)));
    let pos = 0, miss = 0;
    const slots = chars.map(c => h('div', { class: 'slot' + (isL(c) ? '' : ' fixed') }, isL(c) ? '' : c));
    const adv = () => { while (pos < chars.length && !isL(chars[pos])) pos++; slots.forEach((s, i) => s.classList.toggle('cur', i === pos)); };
    const te = tiles.map(c => h('button', { class: 'ltile', onclick: e => {
      const el = e.currentTarget;
      if (c === chars[pos]) {
        slots[pos].textContent = c; el.classList.add('used'); pos++; tone([[660 + pos * 40, .06]]); adv();
        if (pos >= chars.length) { const pts = arGain(miss ? 100 : 150, miss <= 1, w); floatPts(app.querySelector('.slots'), '+' + pts); speak(label(w)); AR.to = setTimeout(arMystere, 700); }
      } else { miss++; el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); buzz(); AR.combo = 0; }
    } }, c));
    arShell(h('div', { class: 'q' }, '🔤 Mot mystère'), picEl(w, 'bigpic'), h('div', { class: 'audio' }, sayBtn(label(w))),
      h('div', { class: 'slots' }, w.kind === 'noun' ? h('span', { class: 'art' }, w.art) : null, slots), h('div', { class: 'tiles' }, te));
    adv(); speak(label(w));
  }
  function arenaRoundEnd() {
    clearTimeout(AR.to); window.speechSynthesis && speechSynthesis.cancel();
    const myRound = AR.rs; AR.me.score += myRound;
    const ref = Math.max(250, myRound);
    AR.bots.forEach(b => { b.last = Math.round((ref * (0.45 + Math.random() * 0.75) * b.skill) / 10) * 10; b.score += b.last; });
    AR.round++;
    const all = [AR.me, ...AR.bots].sort((a, b) => b.score - a.score);
    const place = all.indexOf(AR.me) + 1;
    fanfare(); if (place <= 3) confetti(150);
    const final = AR.round >= 3;
    render(h('div', { class: 'stage' },
      h('h2', null, final ? '🏁 Classement final' : `Classement · manche ${AR.round} / 3`),
      h('div', { class: 'q' }, `Tu as gagné ⭐ ${myRound} points`),
      h('div', { class: 'board' }, all.map((p, i) => h('div', { class: 'brow' + (p.me ? ' me' : ''), style: `animation-delay:${i * .12}s` },
        h('span', { class: 'pos' }, ['🥇', '🥈', '🥉'][i] || String(i + 1)), h('span', { class: 'av' }, p.av), h('b', null, p.name), h('span', { class: 'pts' }, p.score)))),
      final ? null : h('button', { class: 'btn or', onclick: arenaIntro }, 'Manche suivante ➡️'),
      final ? h('button', { class: 'btn or', onclick: () => arenaFinal(place) }, 'Résultats 🏆') : null));
    speak(place === 1 ? 'Tu es premier ! Bravo !' : place <= 3 ? `Tu es ${['', 'premier', 'deuxième', 'troisième'][place]} !` : 'Continue !');
  }
  function arenaFinal(place) {
    const A = arenaState(), before = rankOf(A.xp);
    const gain = Math.round(AR.me.score / 10) + [0, 120, 80, 50, 25, 15, 10][place];
    A.xp += gain; A.games++; if (place === 1) A.wins++; if (place <= 3) A.podiums++; A.best = Math.max(A.best, AR.me.score);
    let st = null; if (place === 1) st = newSticker();
    save();
    const up = rankOf(A.xp) > before;
    confetti(250); setTimeout(() => confetti(200), 700);
    if (up) { wow('RANG SUPÉRIEUR !'); speak('Nouveau rang ! ' + RANKS[rankOf(A.xp)][1].split(' ')[1]); }
    else wow(place === 1 ? 'VICTOIRE !' : place <= 3 ? 'PODIUM !' : 'BRAVO !');
    render(h('div', { class: 'stage end' },
      h('div', { class: 'medal' }, ['🏆', '🥈', '🥉'][place - 1] || '🌟'), h('h2', null, place === 1 ? 'Victoire !' : place <= 3 ? `${place}e place !` : `${place}e place`),
      h('div', { class: 'q' }, `⭐ ${AR.me.score} points · +${gain} XP`),
      up ? h('div', { class: 'rankup' }, 'Nouveau rang : ' + RANKS[rankOf(A.xp)][1]) : h('div', { class: 'sub' }, RANKS[rankOf(A.xp)][1]),
      st ? h('div', null, h('div', { class: 'q' }, 'Autocollant de champion !'), h('div', { class: 'newsticker' }, st)) : null,
      h('div', { class: 'row' }, h('button', { class: 'btn or', onclick: arenaStart }, '🔁 Rejouer'), h('button', { class: 'btn', onclick: arenaLobby }, "🏟️ L'Arène"), h('button', { class: 'btn', onclick: home }, '🏠'))));
    AR = null;
  }

  // ───────── La course du renard : the fox runs, tap to jump, magic gates ask a word ─────────
  let RUN = null;
  const BIOMES = [
    { name: '🌲 La forêt', sky: ['#bfe8ff', '#eaf8ff'], hill: '#9fd48a', ground: '#6bb15a', deco: ['🌳', '🌲', '🌳'], obs: ['🪨', '🪵', '🍄'] },
    { name: "🏫 L'école", sky: ['#ffe0bd', '#fff4e6'], hill: '#ffc58f', ground: '#d9824a', deco: ['🏫', '🏠', '🌳'], obs: ['🎒', '📚', '🪑'] },
    { name: '🏖️ La plage', sky: ['#9fdcff', '#e3f6ff'], hill: '#7cc7e8', ground: '#f2d28b', deco: ['🌴', '⛱️', '⛵'], obs: ['🦀', '🪣', '🐚'] },
    { name: '🌙 La nuit', sky: ['#28215a', '#4b3d8f'], hill: '#3b3275', ground: '#5c4a9e', deco: ['🌙', '✨', '🏰'], obs: ['🦇', '🪨', '🎃'] }
  ];
  function runStop() { if (RUN) { RUN.alive = false; cancelAnimationFrame(RUN.raf); document.removeEventListener('keydown', RUN.key); } RUN = null; }
  function runner() {
    runStop(); if (game) game = null; window.speechSynthesis && speechSynthesis.cancel();
    S.runner = Object.assign({ best: 0, games: 0, gates: 0 }, S.runner || {});
    const cv = h('canvas', { class: 'rcv' }), ov = h('div', { class: 'rov hidden' });
    const hud = h('div', { class: 'rhud' });
    const wrap = h('div', { class: 'runner' }, cv, ov, h('div', { class: 'rtip' }, '👆 Touche pour sauter · 2 fois = double saut'));
    render(h('div', { class: 'gtop' }, h('button', { class: 'back', onclick: home, 'aria-label': 'Quitter' }, '✖️'), hud), wrap);
    const dpr = devicePixelRatio || 1, W = wrap.clientWidth, H = Math.round(Math.min(innerHeight * 0.74, W * 0.72, 620));
    wrap.style.height = H + 'px'; cv.width = W * dpr; cv.height = H * dpr; cv.style.height = H + 'px';
    const c = cv.getContext('2d'); c.scale(dpr, dpr); c.textAlign = 'center'; c.textBaseline = 'middle';
    const G = H * 0.8, FS = H * 0.15;                      // ground line, fox size
    const R = RUN = {
      alive: true, raf: 0, last: performance.now(), t: 0, paused: false, over: false,
      fox: { x: W * 0.2, y: G, vy: 0, jumps: 0 }, speed: W * 0.36, dist: 0, hearts: 3, stars: 0, gates: 0, score: 0,
      obs: [], items: [], deco: [], dust: [], gate: null, nextObs: 2.2, nextItem: 0.8, nextGate: 8, biome: 0, inv: 0, shake: 0, banner: { text: BIOMES[0].name, t: 2.2 }
    };
    for (let i = 0; i < 5; i++) R.deco.push({ x: Math.random() * W, e: pick(BIOMES[0].deco), s: 0.6 + Math.random() * 0.5 });
    const drawHud = () => { hud.replaceChildren(h('div', { class: 'pill' }, '❤️'.repeat(R.hearts) + '🤍'.repeat(Math.max(0, 3 - R.hearts))), h('div', { class: 'pill' }, `⭐ ${R.stars}`), h('div', { class: 'pill' }, `🚪 ${R.gates}`), h('div', { class: 'pill score' }, `${Math.floor(R.score)} pts`)); };
    drawHud();
    const jump = () => {
      if (R.paused || R.over) return;
      const f = R.fox;
      if (f.y >= G - 1) { f.vy = -H * 1.9; f.jumps = 1; tone([[520, .07], [780, .08]]); }
      else if (f.jumps < 2) { f.vy = -H * 1.6; f.jumps = 2; tone([[700, .06], [990, .08]]); }
    };
    wrap.addEventListener('pointerdown', e => { if (!ov.contains(e.target)) { e.preventDefault(); jump(); } });
    R.key = e => { if (e.code === 'Space' || e.key === 'ArrowUp') { e.preventDefault(); jump(); } };
    document.addEventListener('keydown', R.key);

    function spawnObs() { const b = BIOMES[R.biome % BIOMES.length]; R.obs.push({ x: W + 40, e: pick(b.obs), s: FS * (0.62 + Math.random() * 0.25), fly: b.obs[0] === '🦇' && Math.random() < .3 }); }
    function spawnItems() {
      const n = 3 + Math.floor(Math.random() * 3), hi = Math.random() < .5, heart = R.hearts < 3 && Math.random() < .12;
      for (let i = 0; i < n; i++) R.items.push({ x: W + 40 + i * FS * 0.8, y: G - FS * (hi ? 1.9 + Math.sin(i / (n - 1) * Math.PI) * 0.9 : 0.55), e: heart && i === n - 1 ? '❤️' : '⭐' });
    }
    function hit() {
      if (R.inv > 0) return;
      R.hearts--; R.inv = 1.8; R.shake = 0.35; buzz(); drawHud();
      if (R.hearts <= 0) gameOver();
    }
    function step(now) {
      if (!R.alive) return;
      const dt = Math.min(0.05, (now - R.last) / 1000); R.last = now;
      if (!R.paused && !R.over) update(dt);
      draw();
      R.raf = requestAnimationFrame(step);
    }
    function update(dt) {
      R.t += dt; R.dist += R.speed * dt; R.score += dt * 10; R.inv = Math.max(0, R.inv - dt); R.shake = Math.max(0, R.shake - dt);
      if (R.banner) { R.banner.t -= dt; if (R.banner.t <= 0) R.banner = null; }
      const f = R.fox; f.vy += H * 5.2 * dt; f.y += f.vy * dt; if (f.y >= G) { f.y = G; f.vy = 0; f.jumps = 0; }
      const mv = R.speed * dt;
      R.deco.forEach(d => { d.x -= mv * 0.35; if (d.x < -80) { d.x = W + 60 + Math.random() * 120; d.e = pick(BIOMES[R.biome % BIOMES.length].deco); } });
      R.obs.forEach(o => o.x -= mv); R.items.forEach(o => o.x -= mv); if (R.gate) R.gate.x -= mv;
      R.obs = R.obs.filter(o => o.x > -60); R.items = R.items.filter(o => o.x > -60 && !o.got);
      if (f.y >= G - 1 && Math.random() < .5) R.dust.push({ x: f.x - FS * 0.3, y: G - 4, life: .4 });
      R.dust.forEach(d => { d.life -= dt; d.x -= mv * .6; }); R.dust = R.dust.filter(d => d.life > 0);
      if (!R.gate) {
        R.nextObs -= dt; R.nextItem -= dt; R.nextGate -= dt;
        if (R.nextGate <= 0) { R.gate = { x: W + 80 }; R.obs = R.obs.filter(o => o.x < W * 0.7); }
        else {
          if (R.nextObs <= 0) { spawnObs(); R.nextObs = (0.9 + Math.random() * 1.3) * (W * 0.42 / R.speed); }
          if (R.nextItem <= 0) { spawnItems(); R.nextItem = 1.6 + Math.random() * 2; }
        }
      }
      // collisions
      const fx = f.x, fy = f.y - FS * 0.45, fr = FS * 0.26;
      R.obs.forEach(o => { const oy = (o.fly ? G - FS * 1.5 : G - o.s * 0.42); if (Math.abs(o.x - fx) < fr + o.s * 0.3 && Math.abs(oy - fy) < fr + o.s * 0.32) hit(); });
      R.items.forEach(o => { if (!o.got && Math.abs(o.x - fx) < fr + FS * 0.25 && Math.abs(o.y - fy) < fr + FS * 0.3) {
        o.got = true; if (o.e === '❤️') { R.hearts = Math.min(3, R.hearts + 1); tone([[880, .1], [1175, .15]]); } else { R.stars++; R.score += 10; tone([[1320 + Math.random() * 200, .05]]); } drawHud(); } });
      if (R.gate && R.gate.x <= fx + FS * 0.6) { R.paused = true; gateChallenge(); }
      R.hudT = (R.hudT || 0) + dt; if (R.hudT > 0.25) { R.hudT = 0; drawHud(); }
    }
    function draw() {
      const b = BIOMES[R.biome % BIOMES.length];
      c.save();
      if (R.shake > 0) c.translate((Math.random() - .5) * 12, (Math.random() - .5) * 8);
      const g = c.createLinearGradient(0, 0, 0, G); g.addColorStop(0, b.sky[0]); g.addColorStop(1, b.sky[1]);
      c.fillStyle = g; c.fillRect(-20, -20, W + 40, H + 40);
      c.fillStyle = b.hill; const off = (R.dist * 0.15) % 400;
      for (let x = -off - 200; x < W + 400; x += 400) { c.beginPath(); c.ellipse(x + 200, G + 10, 260, H * 0.32, 0, Math.PI, 0); c.fill(); }
      c.fillStyle = '#000'; R.deco.forEach(d => { c.globalAlpha = .45; c.font = `${FS * d.s * 0.7}px system-ui`; c.fillText(d.e, d.x, G - FS * 0.9); }); c.globalAlpha = 1;
      c.fillStyle = b.ground; c.fillRect(-20, G, W + 40, H - G + 20);
      c.fillStyle = 'rgba(255,255,255,.25)'; const go = R.dist % 60; for (let x = -go; x < W; x += 60) c.fillRect(x, G + 8, 30, 5);
      // gate
      if (R.gate) { const gx = R.gate.x; c.fillStyle = '#7b4fd6'; c.fillRect(gx - FS * 0.7, G - FS * 2.6, FS * 0.25, FS * 2.6); c.fillRect(gx + FS * 0.45, G - FS * 2.6, FS * 0.25, FS * 2.6);
        c.beginPath(); c.arc(gx, G - FS * 2.6, FS * 0.7, Math.PI, 0); c.lineWidth = FS * 0.25; c.strokeStyle = '#7b4fd6'; c.stroke();
        c.fillStyle = 'rgba(255,210,31,.55)'; c.fillRect(gx - FS * 0.45, G - FS * 2.6, FS * 0.9, FS * 2.6);
        c.fillStyle = '#fff'; c.font = `900 ${FS * 0.9}px system-ui`; c.fillText('?', gx, G - FS * 1.4); }
      // items + obstacles
      c.fillStyle = '#000'; R.items.forEach(o => { c.font = `${FS * 0.55}px system-ui`; c.fillText(o.e, o.x, o.y + Math.sin(R.t * 6 + o.x / 40) * 4); });
      R.obs.forEach(o => { const oy = o.fly ? G - FS * 1.5 + Math.sin(R.t * 8) * 6 : G - o.s * 0.42; c.fillStyle = 'rgba(232,38,43,.18)'; c.beginPath(); c.ellipse(o.x, G + 3, o.s * 0.45, 6, 0, 0, 7); c.fill(); c.fillStyle = '#000'; c.font = `${o.s}px system-ui`; c.fillText(o.e, o.x, oy); });
      R.dust.forEach(d => { c.globalAlpha = d.life * 2; c.fillStyle = '#fff'; c.beginPath(); c.arc(d.x, d.y, 5 * (1.4 - d.life), 0, 7); c.fill(); }); c.globalAlpha = 1;
      // fox
      const f = R.fox; if (!(R.inv > 0 && Math.floor(R.t * 12) % 2)) {
        const bob = f.y >= G - 1 ? Math.abs(Math.sin(R.t * 14)) * FS * 0.08 : 0, tilt = f.y < G - 1 ? -0.25 : Math.sin(R.t * 14) * 0.06;
        c.save(); c.translate(f.x, f.y - FS * 0.45 - bob); c.rotate(tilt); c.scale(-1, 1); c.fillStyle = '#000'; c.font = `${FS}px system-ui`; c.fillText('🦊', 0, 0); c.restore();
        c.fillStyle = 'rgba(0,0,0,.12)'; c.beginPath(); c.ellipse(f.x, G + 4, FS * 0.35 * (1 - (G - f.y) / (H * 1.2)), 5, 0, 0, 7); c.fill(); }
      if (R.banner) { c.globalAlpha = Math.min(1, R.banner.t * 2); c.fillStyle = 'rgba(255,255,255,.9)'; const bw = Math.min(W - 40, 420); c.fillRect(W / 2 - bw / 2, H * 0.12, bw, FS * 0.8);
        c.fillStyle = '#e86f00'; c.font = `900 ${FS * 0.45}px ui-rounded, system-ui`; c.fillText(R.banner.text, W / 2, H * 0.12 + FS * 0.4); c.globalAlpha = 1; }
      c.restore();
    }
    function gateChallenge() {
      speechSynthesis && speechSynthesis.cancel();
      const w = pickWeighted(CURR, 1)[0];
      const kinds = ['listen', 'read', 'listen'];
      if (w.kind === 'noun' && !w.pl) kinds.push('article');
      if (w.fr.length <= 7 && /^[\p{L}]+$/u.test(w.fr)) kinds.push('spell', 'spell');
      const k = pick(kinds); let tries = 0;
      const close = ok => {
        if (ok) { R.gates++; R.score += tries ? 50 : 100; confetti(90); if (R.gates % 3 === 0) wow(pick(WOWS)); }
        R.gate = null; R.nextGate = 11 + Math.random() * 4; R.speed *= 1.05; R.nextObs = 1.2;
        if (R.gates && R.gates % 2 === 0 && ok) { R.biome++; R.banner = { text: BIOMES[R.biome % BIOMES.length].name, t: 2.4 }; }
        drawHud();
        setTimeout(() => { ov.classList.add('hidden'); ov.replaceChildren(); R.paused = false; R.last = performance.now(); }, ok ? 800 : 1500);
      };
      const result = (ok, msgEl) => {
        award(w.id, ok ? 1 : -1); srsUpdate(w.id, ok);
        if (ok) { ding(); if (countCorrect()) newSticker(); msgEl.className = 'feedback ok'; msgEl.textContent = 'La porte s’ouvre ! ' + pick(PRAISE); speak(label(w)); close(true); return true; }
        buzz(); tries++; save();
        if (tries < 2) { msgEl.className = 'feedback no'; msgEl.textContent = 'Essaie encore ! 🔁'; return false; }
        msgEl.className = 'feedback no'; msgEl.textContent = 'C’était : ' + label(w); speak(label(w)); close(false); return true;
      };
      const fb = h('div', { class: 'feedback' });
      let body;
      if (k === 'listen' || k === 'read') {
        const items = shuffle([w, ...distractors(w, 3)]);
        const btns = items.map(x => h('button', { class: 'choice', onclick: e => { if (fb.dataset.done) return; const ok = x === w; if (ok) e.currentTarget.classList.add('ok'); else e.currentTarget.classList.add('no'); if (result(ok, fb)) { fb.dataset.done = 1; btns[items.indexOf(w)].classList.add('ok'); } } }, picEl(x)));
        body = [h('div', { class: 'q' }, k === 'listen' ? '👂 Écoute et touche la bonne image' : '👀 Lis et touche la bonne image'),
          k === 'listen' ? h('div', { class: 'audio' }, sayBtn(label(w)), sayBtn(label(w), true)) : h('div', { class: 'word' }, label(w)),
          h('div', { class: 'choices pics' }, btns)];
        if (k === 'listen') setTimeout(() => speak(label(w)), 200);
      } else if (k === 'article') {
        const btns = ['un', 'une'].map(a => h('button', { class: 'choice', onclick: e => { if (fb.dataset.done) return; const ok = (a === 'une') === (w.g === 'f'); e.currentTarget.classList.add(ok ? 'ok' : 'no'); if (result(ok, fb)) fb.dataset.done = 1; } }, a + ' …'));
        body = [h('div', { class: 'q' }, '🤔 un ou une ?'), picEl(w, 'bigpic'), h('div', { class: 'word' }, '… ' + w.fr), h('div', { class: 'choices' }, btns)];
      } else {
        const chars = [...w.fr]; let pos = 0, miss = 0;
        const slots = chars.map(() => h('div', { class: 'slot' }));
        const tiles = shuffle(chars.concat(shuffle([...'aeiourstnl'].filter(x => !chars.includes(x))).slice(0, 2)));
        const te = tiles.map(ch => h('button', { class: 'ltile', onclick: e => {
          if (fb.dataset.done) return; const el = e.currentTarget;
          if (ch === chars[pos]) { slots[pos].textContent = ch; el.classList.add('used'); pos++; tone([[660 + pos * 40, .06]]); slots.forEach((s, i) => s.classList.toggle('cur', i === pos));
            if (pos >= chars.length) { fb.dataset.done = 1; tries = miss > 2 ? 1 : 0; result(true, fb); } }
          else { miss++; el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); buzz(); if (miss >= 2) { const t = te.find((t, i) => tiles[i] === chars[pos] && !t.classList.contains('used')); t && t.classList.add('help'); } }
        } }, ch));
        body = [h('div', { class: 'q' }, '🔤 Écris le mot pour ouvrir la porte'), picEl(w, 'bigpic'), h('div', { class: 'audio' }, sayBtn(label(w))),
          h('div', { class: 'slots' }, w.kind === 'noun' ? h('span', { class: 'art' }, w.art) : null, slots), h('div', { class: 'tiles' }, te)];
        slots[0].classList.add('cur'); setTimeout(() => speak(label(w)), 200);
      }
      ov.replaceChildren(h('div', { class: 'rcard' }, h('div', { class: 'rtitle' }, '🚪 Porte magique !'), ...body, fb));
      ov.classList.remove('hidden');
    }
    function gameOver() {
      R.over = true; const best = Math.floor(R.score) > S.runner.best; S.runner.games++; S.runner.gates += R.gates;
      if (best) S.runner.best = Math.floor(R.score);
      save(); fanfare(); confetti(best ? 260 : 120); wow(best ? 'RECORD !' : 'BRAVO !');
      ov.replaceChildren(h('div', { class: 'rcard end' }, h('div', { class: 'medal' }, best ? '🏆' : '🦊'), h('h2', null, best ? 'Nouveau record !' : 'Bien couru !'),
        h('div', { class: 'q' }, `${Math.floor(R.score)} points · ⭐ ${R.stars} · 🚪 ${R.gates}`), h('div', { class: 'sub' }, `Record : ${S.runner.best}`),
        h('div', { class: 'row' }, h('button', { class: 'btn or', onclick: runner }, '🔁 Rejouer'), h('button', { class: 'btn', onclick: home }, '🏠 Accueil'))));
      ov.classList.remove('hidden');
      speak(best ? 'Nouveau record ! Bravo !' : 'Bien couru !');
    }
    if (location.hash === '#debug') window.__run = R;
    R.paused = true;
    ov.replaceChildren(h('div', { class: 'rcard' }, h('div', { class: 'medal big' }, '🦊'), h('h2', null, 'La course du renard'),
      h('div', { class: 'q' }, '👆 Touche l’écran pour sauter par-dessus les obstacles.'), h('div', { class: 'sub' }, '⭐ Attrape les étoiles · 🚪 Devant la porte magique, trouve le bon mot !'),
      h('button', { class: 'btn or play', onclick: () => { ov.classList.add('hidden'); R.paused = false; R.last = performance.now(); speak('Cours, petit renard !'); } }, '▶️ GO !')));
    ov.classList.remove('hidden');
    R.raf = requestAnimationFrame(step);
  }

  // ───────── Le Studio de mode : dress up, French clothes words, themes, judges, ranking ─────────
  const FA = window.FASHION;
  const FITEM = {}; FA.CLOTHES.forEach(i => { FITEM[i.id] = i; });
  const CATS = [['robe', '👗', 'Robes'], ['haut', '👕', 'Hauts'], ['bas', '🩳', 'Bas'], ['pieds', '👟', 'Chaussures'], ['tete', '👒', 'Chapeaux'], ['acc', '👓', 'Accessoires'], ['cheveux', '💇‍♀️', 'Cheveux']];

  // ───────── wardrobe rewards: good answers anywhere unlock new Studio clothes ─────────
  const WARD_EVERY = 6;
  function ward() { S.ward = Object.assign({ n: 0, got: [], seen: [] }, S.ward || {}); return S.ward; }
  const isOpen = i => !i.lock || ward().got.includes(i.id);
  const nextLocked = () => FA.UNLOCK_ORDER.find(id => !ward().got.includes(id));
  function wardTick() {
    const W = ward(); if (!nextLocked()) return;
    W.n++; if (W.n >= WARD_EVERY) { W.n = 0; unlockNext(1300); }
  }
  function unlockNext(delay) {
    const id = nextLocked(); if (!id) return null;
    const W = ward(); W.got.push(id); save();
    setTimeout(() => revealItem(FITEM[id]), delay || 0);
    return id;
  }
  function revealItem(item) {
    const close = () => d.remove();
    const d = h('div', { class: 'unlock', onclick: close },
      h('div', { class: 'ucard' },
        h('div', { class: 'ut' }, '🎁 Nouveau dans le Studio !'),
        h('div', { class: 'uth', html: FA.thumb(item) }),
        h('div', { class: 'un' }, art2(item)), hintOf(item) ? h('div', { class: 'hint' + (S.set.hint === 'uk' ? ' uk' : '') }, hintOf(item)) : null,
        h('div', { class: 'ucount' }, `👗 ${ward().got.length} / ${FA.UNLOCK_ORDER.length}`),
        h('button', { class: 'btn or' }, 'Super ! ✨')));
    document.body.append(d); confetti(140); tone([[660, .08], [880, .08], [1320, .16]]);
    setTimeout(() => speak('Nouveau ! ' + art2(item)), 250);
  }
  const newCount = () => ward().got.filter(id => !ward().seen.includes(id)).length;
  function wardBar() {
    const W = ward(); const left = nextLocked();
    if (!left) return h('div', { class: 'wardbar' }, h('b', null, '👗 Tout le Studio est débloqué ! 🎉'));
    return h('div', { class: 'wardbar' },
      h('div', { class: 'wq' }, '🎁'),
      h('div', { style: 'flex:1' }, h('b', null, 'Prochain vêtement'),
        h('div', { class: 'bar' }, h('i', { style: `width:${Math.round(100 * W.n / WARD_EVERY)}%` })),
        h('div', { class: 'sub' }, `Encore ${WARD_EVERY - W.n} bonnes réponses · ${W.got.length} / ${FA.UNLOCK_ORDER.length} débloqués`)));
  }
  const THEMES = [
    { id: 'plage', fr: 'À la plage', e: '🏖️', bg: 'linear-gradient(#9fdcff,#f2d28b)', need: [['short', 'robe', 'jupe'], ['sandales'], ['lunettes', 'chapeau', 'casquette']] },
    { id: 'ecole', fr: "À l'école", e: '🏫', bg: 'linear-gradient(#ffe0bd,#ffc58f)', need: [['tshirt', 'chemise', 'pull'], ['pantalon', 'jupe'], ['baskets'], ['sac']] },
    { id: 'neige', fr: 'Sous la neige', e: '❄️', bg: 'linear-gradient(#dbeafe,#ffffff)', need: [['pull'], ['pantalon'], ['bottes'], ['echarpe']] },
    { id: 'fete', fr: 'La fête', e: '🎉', bg: 'linear-gradient(#f9c5e8,#c9b6ff)', need: [['robe', 'robelongue'], ['sandales', 'bottes'], ['sac', 'lunettes']] },
    { id: 'sport', fr: 'Le sport', e: '⚽', bg: 'linear-gradient(#c8f2c2,#9fd48a)', need: [['tshirt'], ['short'], ['baskets'], ['casquette']] },
    { id: 'princesse', fr: 'Princesse', e: '👑', bg: 'linear-gradient(#ffe3f3,#e9d5ff)', need: [['robelongue', 'robe'], ['couronne'], ['sandales']] },
    { id: 'ville', fr: 'En ville', e: '🏙️', bg: 'linear-gradient(#e2e8f0,#cbd5e1)', need: [['chemise', 'pull', 'tshirt'], ['pantalon', 'jupe'], ['bottes', 'baskets'], ['sac'], ['lunettes']] }
  ];
  const colByHex = hex => COLOURS.find(c => c.hex === hex);
  const art2 = i => i.art === "l'" ? "l'" + i.fr : i.art + ' ' + i.fr;
  const indef2 = i => i.pl ? 'des ' + i.fr : (i.g === 'f' ? 'une ' : 'un ') + i.fr;
  const adjFor = (i, c) => { let x = i.g === 'f' ? c.fem : c.fr; if (i.pl && !/[sx]$/.test(x) && x !== 'orange') x += 's'; return x; };
  const withCol = (i, hex, def) => { const c = colByHex(hex); return (def ? art2(i) : indef2(i)) + (c ? ' ' + adjFor(i, c) : ''); };
  function newOutfit() { return { skin: FA.SKINS[0], hair: { style: 'long', c: '#6b3d1f' }, top: { id: 'tshirt', c: '#ffffff' }, bottom: { id: 'short', c: '#1f46d6' }, dress: null, shoes: { id: 'baskets', c: '#ffffff' }, hat: null, glasses: null, scarf: null, bag: null }; }
  function outfitItems(o) {
    const L = [];
    if (o.dress) L.push([FITEM[o.dress.id], o.dress.c]); else { if (o.top) L.push([FITEM[o.top.id], o.top.c]); if (o.bottom) L.push([FITEM[o.bottom.id], o.bottom.c]); }
    if (o.shoes) L.push([FITEM[o.shoes.id], o.shoes.c]);
    if (o.hat) L.push([FITEM[o.hat.id], o.hat.c]);
    ['glasses', 'scarf', 'neck', 'bag', 'back', 'hands'].forEach(k => { if (o[k]) { const it = FITEM[FA.idOf(k, o[k])]; if (it) L.push([it, o[k].c]); } });
    return L;
  }
  function describe(o) {
    const parts = outfitItems(o).map(([i, c]) => withCol(i, c));
    const last = parts.pop();
    return 'Je porte ' + (parts.length ? parts.join(', ') + ' et ' + last : last) + '.';
  }
  function randomOutfit(theme) {
    const o = newOutfit(); const rc = () => pick(COLOURS).hex;
    o.skin = pick(FA.SKINS); o.hair = { style: pick(FA.HAIR).id, c: pick(FA.HAIR_COLOURS).hex };
    const wantIds = theme ? theme.need.map(g => Math.random() < .75 ? pick(g) : null).filter(Boolean) : [];
    const has = id => wantIds.includes(id);
    if (wantIds.some(id => FITEM[id].slot === 'dress') || (!theme && Math.random() < .4)) { o.dress = { id: wantIds.find(id => FITEM[id].slot === 'dress') || pick(['robe', 'robelongue']), c: rc() }; o.top = o.bottom = null; }
    else { o.top = { id: wantIds.find(id => FITEM[id].slot === 'top') || pick(['tshirt', 'chemise', 'pull']), c: rc() }; o.bottom = { id: wantIds.find(id => FITEM[id].slot === 'bottom') || pick(['jupe', 'pantalon', 'short']), c: rc() }; }
    o.shoes = { id: wantIds.find(id => FITEM[id].slot === 'shoes') || pick(['baskets', 'bottes', 'sandales']), c: rc() };
    const hat = wantIds.find(id => FITEM[id].slot === 'hat'); if (hat || Math.random() < .3) o.hat = { id: hat || pick(['chapeau', 'casquette', 'couronne']), c: rc() };
    if (has('lunettes') || Math.random() < .2) o.glasses = { id: 'lunettes', c: rc() };
    if (has('echarpe') || Math.random() < .15) o.scarf = { id: 'echarpe', c: rc() };
    if (has('sac') || Math.random() < .25) o.bag = { id: 'sac', c: rc() };
    return o;
  }
  // Score 0..100: theme items, colour of the day, matching colours, a bit of flair.
  function scoreOutfit(o, ch) {
    const ids = outfitItems(o).map(([i]) => i.id), cols = outfitItems(o).map(([, c]) => c);
    let s = 0;
    if (ch.theme) { const met = ch.theme.need.filter(g => g.some(id => ids.includes(id))).length; s += 55 * met / ch.theme.need.length; } else s += 40;
    const colN = cols.filter(c => c === ch.colour.hex).length; s += colN ? 15 + Math.min(colN - 1, 2) * 5 : 0;
    const counts = {}; cols.forEach(c => { counts[c] = (counts[c] || 0) + 1; }); const maxSame = Math.max(...Object.values(counts));
    s += maxSame >= 2 ? 8 : 0; s += Math.min(ids.length, 6) * 1.5; s += Math.random() * 6;
    return Math.max(5, Math.min(100, Math.round(s)));
  }
  let STU = null;
  function studioStop() { if (STU) clearInterval(STU.tick); STU = null; }
  function studioHome() {
    studioStop(); runStop(); if (game) game = null; window.speechSynthesis && speechSynthesis.cancel();
    S.studio = Object.assign({ wins: 0, shows: 0, best: 0, looks: [] }, S.studio || {});
    if (!ward().got.length) unlockNext(600);
    const preview = S.studio.looks.length ? S.studio.looks[S.studio.looks.length - 1] : randomOutfit(null);
    render(topBar('Le Studio de mode', home, h('div', { class: 'pill' }, `👑 ${S.studio.wins} · ⭐ ${S.studio.best}`)),
      h('div', { class: 'stage studio-home' },
        h('div', { class: 'doll-big', html: FA.doll(preview) }),
        h('div', { class: 'studio-btns' },
          h('button', { class: 'btn or play', onclick: () => studioDress(makeChallenge()) }, '🎯 Défi de mode'),
          h('div', { class: 'sub' }, S.set.hint === 'uk' ? 'Тема, колір дня, судді й рейтинг' : 'Thema, Farbe des Tages, Jury und Rangliste'),
          h('button', { class: 'btn bl', onclick: () => studioDress(null) }, '🎨 Libre'),
          h('div', { class: 'sub' }, S.set.hint === 'uk' ? 'Просто одягайся і вчи слова' : 'Einfach anziehen und Wörter lernen'),
          wardBar(),
          S.studio.looks.length ? h('div', { class: 'looks' }, S.studio.looks.slice(-6).reverse().map(o => h('button', { class: 'look', onclick: () => speak(describe(o)), html: FA.doll(o) }))) : null)));
  }
  function makeChallenge() { const theme = pick(THEMES); return { theme, colour: pick(COLOURS.filter(c => c.id !== 'noir' || theme.id !== 'princesse')), secs: 120 }; }
  function needText(ch) { return ch.theme.need.map(g => g.map(id => indef2(FITEM[id])).join(' ou ')).join(' · '); }
  function studioDress(ch) {
    studioStop();
    const o = S.studio.looks.length && !ch ? JSON.parse(JSON.stringify(S.studio.looks[S.studio.looks.length - 1])) : newOutfit();
    STU = { ch, o, cat: ch ? 'robe' : 'haut', sel: null, left: ch ? ch.secs : 0, tick: null };
    if (ch) {
      STU.end = Date.now() + ch.secs * 1000;
      STU.tick = setInterval(() => {
        STU.left = Math.max(0, Math.ceil((STU.end - Date.now()) / 1000));
        const t = app.querySelector('.timer'); if (t) { t.textContent = '⏱ ' + STU.left; t.classList.toggle('hurry', STU.left <= 10); }
        if (STU.left <= 0) { clearInterval(STU.tick); studioShow(); }
      }, 500);
      setTimeout(() => speak(`Thème : ${ch.theme.fr}. La couleur du jour : ${ch.colour.fr}.`), 300);
    }
    studioDraw();
  }
  function slotOf(item) { return item.slot; }
  function wear(item) {
    const o = STU.o, slot = slotOf(item);
    if (slot === 'dress') { o.dress = { id: item.id, c: (o.dress && o.dress.c) || item.c }; }
    else if (slot === 'top' || slot === 'bottom') { if (o.dress) { o.dress = null; o.top = o.top || { id: 'tshirt', c: '#ffffff' }; o.bottom = o.bottom || { id: 'short', c: '#1f46d6' }; } o[slot] = { id: item.id, c: (o[slot] && o[slot].c) || item.c }; }
    else if (slot === 'shoes' || slot === 'hat') { if (o[slot] && o[slot].id === item.id) { if (slot === 'hat') { o.hat = null; STU.sel = null; return speak('Sans ' + item.fr); } } else o[slot] = { id: item.id, c: (o[slot] && o[slot].c) || item.c }; }
    else { if (o[slot] && FA.idOf(slot, o[slot]) === item.id) { o[slot] = null; STU.sel = null; return speak('Sans ' + item.fr); } o[slot] = { id: item.id, c: (o[slot] && o[slot].c) || item.c }; }
    const W = ward(); if (!W.seen.includes(item.id)) { W.seen.push(item.id); save(); }
    STU.sel = item; speak(art2(item));
  }
  function currentCol(item) { const o = STU.o, sl = slotOf(item); return o[sl] && FA.idOf(sl, o[sl]) === item.id ? o[sl].c : null; }
  function paint(hex) {
    const it = STU.sel; if (!it) return;
    const o = STU.o, sl = slotOf(it); if (!o[sl]) return;
    o[sl].c = hex; tone([[880, .06]]);
    const c = colByHex(hex); speak(art2(it) + ' ' + adjFor(it, c));
    studioDraw();
  }
  function studioDraw() {
    const { o, ch } = STU;
    const newIn = id => FA.CLOTHES.some(i => i.cat === id && i.lock && isOpen(i) && !ward().seen.includes(i.id));
    const tabs = h('div', { class: 'ftabs' }, CATS.map(([id, e, name]) => h('button', { class: (id === STU.cat ? 'on' : '') + (newIn(id) ? ' dot' : ''), onclick: () => { STU.cat = id; studioDraw(); } }, h('span', null, e), name)));
    let items;
    if (STU.cat === 'cheveux') {
      items = h('div', { class: 'fitems' },
        FA.HAIR.map(hs => h('button', { class: 'fitem' + (o.hair.style === hs.id ? ' on' : ''), onclick: () => { o.hair.style = hs.id; speak(hs.fr); studioDraw(); } }, h('div', { class: 'th', html: FA.hairThumb(hs.id, o.hair.c, o.skin) }), h('span', null, hs.fr))),
        h('div', { class: 'fsub' }, 'Couleur des cheveux'),
        h('div', { class: 'palette' }, FA.HAIR_COLOURS.map(hc => h('button', { class: o.hair.c === hc.hex ? 'on' : '', style: `background:${hc.hex}`, onclick: () => { o.hair.c = hc.hex; speak('Les cheveux ' + hc.fr); studioDraw(); } }))),
        h('div', { class: 'fsub' }, 'La peau'),
        h('div', { class: 'palette' }, FA.SKINS.map(sk => h('button', { class: o.skin === sk ? 'on' : '', style: `background:${sk}`, onclick: () => { o.skin = sk; studioDraw(); } }))));
    } else {
      const list = FA.CLOTHES.filter(i => i.cat === STU.cat);
      const sel = STU.sel && STU.sel.cat === STU.cat ? STU.sel : null;
      const W = ward();
      items = h('div', { class: 'fitems' },
        list.map(i => {
          if (!isOpen(i)) return h('button', { class: 'fitem locked', onclick: () => { tone([[300, .08]]); speak('Encore ' + (WARD_EVERY - W.n) + ' bonnes réponses !'); wow('🔒 ' + (WARD_EVERY - W.n) + ' ⭐'); } },
            h('div', { class: 'th', html: FA.thumb(i, '#cfc3b6') }), h('span', null, '🔒 ?'));
          const worn = currentCol(i); const isNew = i.lock && !W.seen.includes(i.id);
          return h('button', { class: 'fitem' + (worn ? ' on' : '') + (sel === i ? ' sel' : '') + (isNew ? ' new' : ''), onclick: () => { wear(i); studioDraw(); } },
            h('div', { class: 'th', html: FA.thumb(i, worn || i.c) }), h('span', null, art2(i)), hintOf(i) ? h('small', null, hintOf(i)) : null); }),
        sel && currentCol(sel) ? h('div', { class: 'fsub' }, '🎨 ' + art2(sel) + (colByHex(currentCol(sel)) ? ' ' + adjFor(sel, colByHex(currentCol(sel))) : '')) : h('div', { class: 'fsub' }, '👆 Choisis un vêtement, puis une couleur'),
        h('div', { class: 'palette' + (sel && currentCol(sel) ? '' : ' off') }, COLOURS.map(c => h('button', { class: sel && currentCol(sel) === c.hex ? 'on' : '', style: `background:${c.hex}`, 'aria-label': c.fr, onclick: () => paint(c.hex) }))));
    }
    const brief = ch ? h('div', { class: 'brief', style: `background:${ch.theme.bg}` },
      h('div', { class: 'bt' }, `${ch.theme.e} ${ch.theme.fr}`), h('div', { class: 'bn' }, 'Mets : ' + needText(ch)),
      h('div', { class: 'bc' }, 'Couleur du jour : ', h('i', { style: `background:${ch.colour.hex}` }), ' ' + ch.colour.fr),
      h('button', { class: 'mini-say', onclick: () => speak(`Thème : ${ch.theme.fr}. Mets ${needText(ch).replace(/ · /g, ', ')}. La couleur du jour : ${ch.colour.fr}.`) }, '🔊')) : null;
    render(h('div', { class: 'gtop' }, h('button', { class: 'back', onclick: () => { studioStop(); studioHome(); }, 'aria-label': 'Retour' }, '⬅️'),
      ch ? h('div', { class: 'timer pill' }, '⏱ ' + STU.left) : h('div', { class: 'pill' }, '🎨 Libre'),
      h('button', { class: 'btn gr', onclick: () => { if (ch) { clearInterval(STU.tick); studioShow(); } else saveLook(); } }, ch ? '✨ Au défilé !' : '📸 Photo')),
      h('div', { class: 'studio' },
        h('div', { class: 'stleft' }, brief, h('button', { class: 'doll-big', onclick: () => speak(describe(o)), html: FA.doll(o) }), h('div', { class: 'desc' }, describe(o))),
        h('div', { class: 'stright' }, tabs, items)));
  }
  function saveLook() {
    S.studio.looks.push(JSON.parse(JSON.stringify(STU.o))); S.studio.looks = S.studio.looks.slice(-12); save();
    confetti(120); wow('CLIC !'); speak('Super photo ! ' + describe(STU.o));
  }
  function studioShow() {
    const { o, ch } = STU; studioStop();
    S.studio.looks.push(JSON.parse(JSON.stringify(o))); S.studio.looks = S.studio.looks.slice(-12);
    const players = [{ name: S.set.name || 'Toi', o, me: true }].concat(shuffle(BOTS).slice(0, 4).map(([n]) => ({ name: n, o: randomOutfit(ch.theme) })));
    players.forEach(p => { p.score = scoreOutfit(p.o, ch); });
    const me = players[0];
    const ids = outfitItems(o).map(([i]) => i.id);
    const met = ch.theme.need.map(g => [g, g.some(id => ids.includes(id))]);
    const colOk = outfitItems(o).some(([, c]) => c === ch.colour.hex);
    // every theme item worn counts as a correct answer for the progress
    NOWARD = true; met.forEach(([, ok]) => { if (ok && countCorrect()) newSticker(); }); NOWARD = false;
    const stars = Math.max(1, Math.min(5, Math.round(me.score / 20)));
    // runway
    render(h('div', { class: 'stage runway', style: `background:${ch.theme.bg}` },
      h('h2', null, `${ch.theme.e} ${ch.theme.fr} · Le défilé`),
      h('div', { class: 'walker', html: FA.doll(o) }),
      h('div', { class: 'desc big' }, describe(o)),
      h('div', { class: 'checks' }, met.map(([g, ok]) => h('span', { class: ok ? 'ok' : 'no' }, (ok ? '✅ ' : '❌ ') + g.map(id => FITEM[id].fr).join(' / '))), h('span', { class: colOk ? 'ok' : 'no' }, (colOk ? '✅ ' : '❌ ') + ch.colour.fr)),
      h('div', { class: 'judges' }, ['🐱', '🦉', '🐶'].map((j, k) => h('div', { class: 'judge' }, h('span', null, j), h('b', { style: `animation-delay:${1.2 + k * .5}s` }, '⭐'.repeat(Math.max(1, Math.min(5, stars + (k === 1 ? 0 : pick([-1, 0, 0, 1]))))))))),
      h('button', { class: 'btn or', onclick: () => studioRank(players, ch) }, 'Le classement 🏆')));
    speak(describe(o));
    setTimeout(() => { fanfare(); confetti(stars >= 4 ? 220 : 90); if (stars >= 4) wow(stars === 5 ? 'WOW !' : 'MAGNIFIQUE !'); }, 2400);
  }
  function studioRank(players, ch) {
    const all = players.slice().sort((a, b) => b.score - a.score), place = all.findIndex(p => p.me) + 1;
    S.studio.shows++; S.studio.best = Math.max(S.studio.best, players[0].score); if (place === 1) { S.studio.wins++; newSticker(); }
    save(); confetti(place === 1 ? 260 : 100); wow(place === 1 ? 'VICTOIRE !' : place <= 3 ? 'PODIUM !' : 'BRAVO !');
    render(h('div', { class: 'stage' }, h('h2', null, `🏆 Classement · ${ch.theme.e} ${ch.theme.fr}`),
      h('div', { class: 'podium' }, all.slice(0, 3).map((p, i) => h('div', { class: 'pod p' + (i + 1) + (p.me ? ' me' : '') }, h('div', { class: 'pd', html: FA.doll(p.o) }), h('b', null, ['🥇', '🥈', '🥉'][i] + ' ' + p.name), h('span', null, p.score + ' pts')))),
      h('div', { class: 'board' }, all.slice(3).map((p, i) => h('div', { class: 'brow' + (p.me ? ' me' : '') }, h('span', { class: 'pos' }, String(i + 4)), h('b', null, p.name), h('span', { class: 'pts' }, p.score)))),
      h('div', { class: 'row' }, h('button', { class: 'btn or', onclick: () => studioDress(makeChallenge()) }, '🔁 Nouveau défi'), h('button', { class: 'btn', onclick: studioHome }, '👗 Studio'))));
    speak(place === 1 ? 'Tu gagnes le défilé ! Bravo !' : `Tu es à la place numéro ${place}. Bravo !`);
  }

  // ───────── start ─────────
  home();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
