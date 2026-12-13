/* Petit à petit — a 10-minute-a-day French course (A1 → B1).
   Vanilla JS, no build step. Progress is stored in localStorage on the device. */
(function () {
  'use strict';

  const COURSE = window.COURSE;
  const LESSON_NAMES = ['Words', 'Conversation', 'Read & speak'];
  const LESSON_ICONS = ['📇', '💬', '📖'];
  const LESSON_SHORT = ['Words', 'Talk', 'Read'];
  const STORE_KEY = 'pap-progress-v1';
  const BOX_DAYS = [0, 1, 2, 4, 8, 16, 32]; // Leitner intervals

  // ───────────── storage ─────────────
  const defaults = () => ({
    done: {},            // "unitId:lessonIndex" -> ISO date
    srs: {},             // cardId -> { box, due }
    days: {},            // "YYYY-MM-DD" -> minutes
    settings: { rate: 0.9, voice: '', showEn: true, goal: 10, name: '' },
  });
  let S = load();
  function load() {
    try { const d = defaults(), x = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; const r = Object.assign(d, x); r.settings = Object.assign(defaults().settings, x.settings || {}); return r; }
    catch (e) { return defaults(); }
  }
  function save() { localStorage.setItem(STORE_KEY, JSON.stringify(S)); }

  const today = () => dayKey(new Date());
  function dayKey(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }

  function streak() {
    let n = 0, d = new Date();
    if (!S.days[dayKey(d)]) d = addDays(d, -1); // today not done yet: count from yesterday
    while (S.days[dayKey(d)]) { n++; d = addDays(d, -1); }
    return n;
  }

  // ───────────── course helpers ─────────────
  const allLessons = [];
  COURSE.forEach((u, ui) => [0, 1, 2].forEach(li => allLessons.push({ u, ui, li, key: u.id + ':' + li })));
  const isDone = key => !!S.done[key];
  const nextLesson = () => allLessons.find(l => !isDone(l.key)) || null;

  function fill(t) { if (t.indexOf('{') < 0) return t; try { const v = profileValues(); return t.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m)); } catch (e) { return t; } }
  function allCards() {
    const cards = {};
    COURSE.forEach(u => {
      u.words.forEach((w, i) => cards[u.id + ':w' + i] = { id: u.id + ':w' + i, fr: w[0], en: w[1], emoji: w[2], unit: u });
      u.phrases.forEach((p, i) => cards[u.id + ':p' + i] = { id: u.id + ':p' + i, fr: fill(p[0]), en: fill(p[1]), emoji: '💬', unit: u });
    });
    return cards;
  }
  let CARDS = allCards();
  function dueCards(limit) {
    const t = today();
    return Object.entries(S.srs).filter(([, v]) => v.due <= t).sort((a, b) => a[1].due < b[1].due ? -1 : 1)
      .slice(0, limit).map(([id]) => CARDS[id]).filter(Boolean);
  }
  function addCard(id) { if (!S.srs[id]) S.srs[id] = { box: 1, due: dayKey(addDays(new Date(), 1)) }; }
  function gradeCard(id, good) {
    const c = S.srs[id] || { box: 1 };
    c.box = good ? Math.min(c.box + 1, BOX_DAYS.length - 1) : 1;
    c.due = dayKey(addDays(new Date(), good ? BOX_DAYS[c.box] : 0));
    S.srs[id] = c; save();
  }

  // ───────────── speech: listening (TTS) ─────────────
  let voices = [];
  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    voices = speechSynthesis.getVoices().filter(v => /^fr/i.test(v.lang));
  }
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
    if (S.settings.voice) { const v = voices.find(v => v.name === S.settings.voice); if (v) return v; }
    return rankVoices(voices)[0] || null;
  }
  function speak(text, opts) {
    opts = opts || {};
    return new Promise(resolve => {
      if (!('speechSynthesis' in window)) return resolve();
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/…/g, '').replace(/\(e\)|\(s\)/g, ''));
      u.lang = 'fr-FR';
      const v = pickVoice(); if (v) u.voice = v;
      u.rate = (opts.slow ? 0.65 : 1) * S.settings.rate;
      u.onend = u.onerror = () => resolve();
      speechSynthesis.speak(u);
    });
  }

  // ───────────── speech: speaking (recognition) ─────────────
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let activeRec = null;
  // Starts listening. onLive(text) gets partial text. Resolves with all transcripts heard.
  // iPhone often never sends a "final" result, so we keep the latest partial text too.
  function listen(onLive) {
    return new Promise((resolve, reject) => {
      if (!SR) return reject(new Error('unsupported'));
      const r = new SR();
      activeRec = r;
      r.lang = 'fr-FR'; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
      const heard = new Set(); let latest = '';
      let errored = null;
      r.onresult = e => {
        let txt = '';
        for (let i = 0; i < e.results.length; i++) {
          txt += e.results[i][0].transcript + ' ';
          if (e.results[i].isFinal) Array.from(e.results[i]).forEach(a => heard.add(a.transcript));
        }
        latest = txt.trim();
        if (onLive) onLive(latest);
      };
      r.onerror = e => { errored = e.error || 'error'; };
      r.onend = () => {
        activeRec = null;
        if (latest) heard.add(latest);
        if (heard.size) resolve(Array.from(heard));
        else reject(new Error(errored || 'no-speech'));
      };
      try { r.start(); } catch (e) { activeRec = null; reject(e); }
      setTimeout(() => { try { r.stop(); } catch (e) { /* ignore */ } }, 12000);
    });
  }
  function stopListening() { if (activeRec) try { activeRec.stop(); } catch (e) { /* ignore */ } }

  // Numbers: the recogniser often writes "15" instead of "quinze".
  const UNITS = ['zero','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix sept','dix huit','dix neuf'];
  const TENS = { 20: 'vingt', 30: 'trente', 40: 'quarante', 50: 'cinquante', 60: 'soixante' };
  function numFr(n) {
    if (n < 20) return UNITS[n];
    if (n === 100) return 'cent';
    if (n > 100) return String(n);
    if (n < 70) { const t = Math.floor(n / 10) * 10, u = n % 10; return TENS[t] + (u === 0 ? '' : u === 1 ? ' et un' : ' ' + UNITS[u]); }
    if (n < 80) return 'soixante ' + (n === 71 ? 'et onze' : UNITS[n - 60]);
    return 'quatre vingt' + (n === 80 ? 's' : ' ' + UNITS[n - 80]);
  }
  function norm(s) {
    return s.toLowerCase()
      .replace(/(\d+)\s*h\s*(\d+)/g, '$1 heures $2').replace(/(\d+)\s*h\b/g, '$1 heures')
      .replace(/(\d+)\s*(€|euros?)/g, '$1 euros').replace(/%/g, ' pour cent')
      .replace(/\d+/g, d => ' ' + numFr(+d) + ' ')
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/œ/g, 'oe').replace(/\(e\)|\(s\)/g, '')
      .replace(/[-’']/g, ' ').replace(/[^a-z0-9 ]+/g, ' ')
      .split(/\s+/).filter(Boolean);
  }
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  // Two words "match" if they're the same or close (sounds-alike spellings, small slips).
  function close(a, b) {
    if (a === b) return 1;
    const strip = w => w.replace(/(e|es|s|x|t|ent|ez|er|ai|ais|ait)$/, '');
    if (strip(a) && strip(a) === strip(b)) return 0.9; // parle/parlez/parler, fatigue/fatiguee
    const d = lev(a, b), L = Math.max(a.length, b.length);
    if (L <= 3) return d === 0 ? 1 : 0;
    return d / L <= 0.34 ? 0.75 : 0;
  }
  // Returns { score 0-100, marks: [true/false per target word], words }
  function compare(target, heard) {
    const t = norm(target), h = norm(heard);
    const used = new Array(h.length).fill(false);
    let pts = 0; const marks = [];
    t.forEach(w => {
      let best = 0, bi = -1;
      h.forEach((x, i) => { if (!used[i]) { const c = close(w, x); if (c > best) { best = c; bi = i; } } });
      if (best > 0) { used[bi] = true; pts += best; marks.push(true); } else marks.push(false);
    });
    let score = t.length ? Math.round(100 * pts / t.length) : 0;
    // Also compare without spaces, so "jai" = "j'ai", "sil" = "s'il", "bon jour" = "bonjour".
    const tj = t.join(''), hj = h.join('');
    const charScore = tj.length ? Math.round(100 * (1 - lev(tj, hj) / Math.max(tj.length, hj.length))) - 10 : 0;
    if (charScore > score) { score = charScore; if (charScore >= 80) marks.fill(true); }
    return { score: Math.max(0, score), marks, words: t };
  }
  function bestMatch(target, alts) {
    return alts.map(a => Object.assign(compare(target, a), { a })).sort((x, y) => y.score - x.score)[0];
  }

  // ───────────── DOM helpers ─────────────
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
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (arr, n, not) => shuffle(arr.filter(x => x !== not)).slice(0, n);
  function audioBtn(text, slow) {
    return h('button', { class: 'audio-btn', 'aria-label': slow ? 'Play slowly' : 'Play', onclick: () => speak(text, { slow }) }, slow ? '🐢' : '🔊');
  }
  function refreshStreak() { document.getElementById('streak').textContent = '🔥 ' + streak(); }

  // ───────────── screens ─────────────
  let tab = 'today';
  function go(t) {
    tab = t;
    CARDS = allCards();
    document.body.classList.remove('in-lesson');
    document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('active', b.dataset.tab === t));
    ({ today: renderToday, course: renderCourse, words: renderWords, settings: renderSettings })[t]();
    refreshStreak(); window.scrollTo(0, 0);
  }
  document.getElementById('tabbar').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(b.dataset.tab); });

  function plaque(u, ui, small) {
    return h('div', { class: 'plaque lvl-' + u.level.toLowerCase() + (small ? ' small' : '') },
      h('div', { class: 'plaque-in' },
        h('div', { class: 'plaque-top' }, u.level + ', unité ' + (ui + 1)),
        h('div', { class: 'plaque-title' }, u.title.replace(/ (\d)/g, '\u00a0$1').replace(/–/g, '\u2011')),
        h('div', { class: 'plaque-sub' }, u.en)));
  }
  function ring(mins, goal) {
    const r = 34, c = 2 * Math.PI * r, p = Math.min(1, mins / goal);
    const svg = '<svg viewBox="0 0 80 80" width="84" height="84" aria-hidden="true">' +
      '<circle cx="40" cy="40" r="' + r + '" fill="none" stroke="var(--ring-bg)" stroke-width="8"/>' +
      '<circle cx="40" cy="40" r="' + r + '" fill="none" stroke="var(--orange)" stroke-width="8" stroke-linecap="round" ' +
      'stroke-dasharray="' + c + '" stroke-dashoffset="' + (c * (1 - p)) + '" transform="rotate(-90 40 40)" class="ring-fill"/></svg>';
    return h('div', { class: 'ring' }, h('div', { html: svg }), h('div', { class: 'ring-txt' }, h('b', null, mins), h('span', null, 'of ' + goal + ' min')));
  }
  function renderToday() {
    app.innerHTML = '';
    const nl = nextLesson();
    const mins = Math.round(S.days[today()] || 0);
    const goal = S.settings.goal;
    const due = dueCards(99).length;
    const doneCount = allLessons.filter(l => isDone(l.key)).length;
    const hour = new Date().getHours();
    const hello = hour < 12 ? 'Bonjour' : hour < 18 ? 'Bon après-midi' : 'Bonsoir';

    const nm = (S.profile && S.profile.name) || S.settings.name;
    app.append(h('h1', { class: 'greet' }, hello + (nm ? ', ' + nm : '') + ' !'));
    app.append(h('p', { class: 'muted greet-sub' }, mins >= goal ? 'Today\'s goal is done. Bravo !' : nl ? 'Your next stop is ready.' : 'You reached the last stop.'));

    if (!hasProfile()) app.append(h('button', { class: 'review-strip profile-strip', onclick: renderProfile },
      h('span', { class: 'review-count' }, '👤'), h('span', null, h('b', null, 'Make the lessons about you'), h('br'), h('span', { class: 'muted small' }, 'Your name, city, job and hobbies. 1 minute.')), h('span', { class: 'chev' }, '›')));
    if (nl) {
      app.append(h('button', { class: 'plaque-btn', onclick: () => startLesson(nl), 'aria-label': 'Start ' + nl.u.title }, plaque(nl.u, nl.ui)));
      app.append(h('div', { class: 'today-panel' },
        ring(mins, goal),
        h('div', { class: 'today-info' },
          h('div', { class: 'lesson-kind' }, LESSON_ICONS[nl.li] + ' ' + LESSON_NAMES[nl.li]),
          h('div', { class: 'muted small' }, ['Learn and say 10 new words', 'Hear a real conversation, then play a part', 'Read a short text and answer out loud'][nl.li]),
          h('button', { class: 'btn orange block', onclick: () => startLesson(nl) }, mins >= goal ? 'Keep going' : mins > 0 ? 'Continue' : 'Start lesson'))));
    } else {
      app.append(h('div', { class: 'today-panel' }, ring(mins, goal), h('div', { class: 'today-info' }, h('div', { class: 'lesson-kind' }, 'All ' + allLessons.length + ' lessons done 🏆'), h('button', { class: 'btn orange block', onclick: () => startReview() }, 'Review words'))));
    }

    if (due > 0) app.append(h('button', { class: 'review-strip', onclick: () => startReview() },
      h('span', { class: 'review-count' }, due), h('span', null, h('b', null, due > 1 ? 'words want a review' : 'word wants a review'), h('br'), h('span', { class: 'muted small' }, 'About ' + Math.max(1, Math.round(due / 6)) + ' min')), h('span', { class: 'chev' }, '›')));

    const week = h('div', { class: 'week' });
    const labels = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
    for (let i = 6; i >= 0; i--) {
      const d = addDays(new Date(), -i), on = !!S.days[dayKey(d)];
      week.append(h('div', { class: (on ? 'on' : '') + (i === 0 ? ' today' : '') }, h('i'), h('span', null, labels[d.getDay()])));
    }
    app.append(h('section', { class: 'block' },
      h('div', { class: 'block-head' }, h('h2', null, 'Cette semaine'), h('span', { class: 'streak-big' }, '🔥 ' + streak() + (streak() === 1 ? ' day' : ' days'))),
      week));
    app.append(h('section', { class: 'block nums' },
      h('div', null, h('b', null, Object.keys(S.srs).length), h('span', null, 'words and phrases')),
      h('div', null, h('b', null, doneCount), h('span', null, 'of ' + allLessons.length + ' lessons')),
      h('div', null, h('b', null, (nl ? nl.u.level : 'B1')), h('span', null, 'current level'))));
  }

  function renderCourse() {
    app.innerHTML = '';
    app.append(h('h1', { class: 'greet' }, 'Your line'), h('p', { class: 'muted greet-sub' }, 'Every unit is a stop with three short lessons. Tap any lesson to do it or do it again.'));
    const nl = nextLesson();
    const levels = { A1: 'Beginner: everyday survival', A2: 'Elementary: past and plans', Pro: 'Work: French for your job', B1: 'Intermediate: opinions and stories' };
    let level = '', line = null;
    COURSE.forEach((u, ui) => {
      if (u.level !== level) {
        level = u.level;
        app.append(h('div', { class: 'line-head lvl-' + level.toLowerCase() }, h('span', { class: 'line-badge' }, level), h('span', null, levels[level])));
        line = h('ol', { class: 'metro lvl-' + level.toLowerCase() });
        app.append(line);
      }
      const doneN = [0, 1, 2].filter(li => isDone(u.id + ':' + li)).length;
      const here = nl && nl.u === u;
      line.append(h('li', { class: 'stop' + (doneN === 3 ? ' done' : '') + (here ? ' here' : '') },
        h('span', { class: 'dot', 'aria-hidden': 'true' }),
        h('div', { class: 'stop-body' },
          h('div', { class: 'stop-title' }, u.title, here ? h('span', { class: 'here-tag' }, 'You are here') : null),
          h('div', { class: 'muted small' }, u.en),
          h('div', { class: 'lessons' }, [0, 1, 2].map(li => {
            const key = u.id + ':' + li;
            const cls = (isDone(key) ? 'done' : '') + (nl && nl.key === key ? ' next' : '');
            return h('button', { class: cls, onclick: () => startLesson({ u, ui, li, key }) }, (isDone(key) ? '✓ ' : LESSON_ICONS[li] + ' ') + LESSON_SHORT[li]);
          })))));
    });
  }

  function renderWords() {
    app.innerHTML = '';
    const ids = Object.keys(S.srs);
    app.append(h('h1', null, 'My words'), h('p', { class: 'muted' }, ids.length ? ids.length + ' words and phrases you\'ve met. Tap 🔊 to hear them.' : 'Words appear here after your first lesson.'));
    if (ids.length) app.append(h('button', { class: 'btn ghost block', onclick: () => startReview(20) }, 'Practise 20 words'));
    let lastUnit = null, list = null;
    ids.map(id => CARDS[id]).filter(Boolean).forEach(c => {
      if (c.unit !== lastUnit) {
        lastUnit = c.unit;
        app.append(h('h2', null, c.unit.title));
        list = h('div', { class: 'card word-list' }); app.append(list);
      }
      const box = S.srs[c.id].box;
      list.append(h('div', { class: 'w' }, h('div', { class: 'e' }, c.emoji),
        h('div', { class: 'tx' }, h('b', null, c.fr), h('div', { class: 'muted small' }, c.en),
          h('div', { class: 'box-dots' }, '●'.repeat(box) + '○'.repeat(BOX_DAYS.length - 1 - box))),
        h('button', { onclick: () => speak(c.fr), 'aria-label': 'Play' }, '🔊')));
    });
  }

  function renderSettings() {
    app.innerHTML = '';
    loadVoices();
    const rateLabel = h('span', null, S.settings.rate.toFixed(2) + '×');
    const voiceSel = h('select', { onchange: e => { S.settings.voice = e.target.value; save(); speak('Bonjour ! Je suis votre voix française.'); } },
      h('option', { value: '' }, 'Automatic'),
      rankVoices(voices).map(v => h('option', { value: v.name, selected: v.name === S.settings.voice ? 'selected' : false }, (isFemale(v) ? '👩 ' : '') + v.name + ' (' + v.lang + ')')));
    app.append(h('h1', null, 'Settings'),
      h('button', { class: 'review-strip profile-strip', onclick: renderProfile }, h('span', { class: 'review-count' }, '👤'), h('span', null, h('b', null, 'Mon profil'), h('br'), h('span', { class: 'muted small' }, hasProfile() ? introText().slice(0, 60) + '…' : 'Add your details to personalise lessons')), h('span', { class: 'chev' }, '›')),
      h('div', { class: 'card' },
        h('div', { class: 'setting' }, h('b', null, 'French voice'), voiceSel),
        h('div', { class: 'muted small' }, voices.length ? 'Best female voice: on iPhone open Settings → Accessibility → Spoken Content → Voices → French → "Audrey" and download "Premium" (or "Enhanced"). Reopen the app and it picks that voice automatically.' : 'No French voice found yet. On iPhone: Settings → Accessibility → Spoken Content → Voices → French.'),
        h('div', { class: 'setting' }, h('b', null, 'Speaking speed'), rateLabel),
        h('input', { type: 'range', min: '0.6', max: '1.2', step: '0.05', value: S.settings.rate,
          oninput: e => { S.settings.rate = +e.target.value; rateLabel.textContent = S.settings.rate.toFixed(2) + '×'; save(); },
          onchange: () => speak('Il fait beau aujourd\'hui.') }),
        h('div', { class: 'setting' }, h('b', null, 'Daily goal'),
          h('select', { onchange: e => { S.settings.goal = +e.target.value; save(); } },
            [5, 10, 15, 20].map(m => h('option', { value: m, selected: S.settings.goal === m ? 'selected' : false }, m + ' min')))),
        h('div', { class: 'setting' }, h('b', null, 'Show English translations'),
          h('input', { type: 'checkbox', checked: S.settings.showEn ? 'checked' : false, onchange: e => { S.settings.showEn = e.target.checked; save(); } }))),
      h('div', { class: 'card' },
        h('b', null, 'Speaking practice'),
        h('div', { class: 'muted small', style: 'margin-top:6px' }, SR
          ? 'Speech recognition is available ✓. For best results on iPhone: 1) Settings → General → Keyboard → Enable Dictation. 2) Settings → General → Keyboard → Keyboards → Add New Keyboard → French (France) — this gives iPhone the French dictation model. 3) Speak a little slower than normal, in a quiet place, and tap ⏹ when you finish. Numbers can be said or will be matched as digits.'
          : 'Speech recognition isn\'t available in this browser. You can still speak along and check yourself.')),
      h('div', { class: 'card' },
        h('b', null, 'Install on iPhone'),
        h('div', { class: 'muted small', style: 'margin-top:6px' }, 'Open this page in Safari → tap Share (□↑) → "Add to Home Screen" → Add. It then opens full-screen like an app and works offline.')),
      h('div', { class: 'card' },
        h('b', null, 'Backup'),
        h('div', { class: 'muted small', style: 'margin:6px 0 10px' }, 'Your progress is saved on this phone. Copy a backup code to keep it safe or move it to another device.'),
        h('div', { class: 'row' },
          h('button', { class: 'btn ghost', onclick: exportProgress }, 'Copy backup'),
          h('button', { class: 'btn ghost', onclick: importProgress }, 'Restore')),
        h('div', { style: 'margin-top:10px' }, h('button', { class: 'btn red block', onclick: () => {
          if (confirm('Erase all progress on this device?')) { S = defaults(); save(); go('today'); }
        } }, 'Reset progress'))));
  }
  function exportProgress() {
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
    if (navigator.clipboard) navigator.clipboard.writeText(code).then(() => alert('Backup copied. Paste it into Notes to keep it.'), () => prompt('Copy this backup code:', code));
    else prompt('Copy this backup code:', code);
  }
  function importProgress() {
    const code = prompt('Paste your backup code:');
    if (!code) return;
    try { S = Object.assign(defaults(), JSON.parse(decodeURIComponent(escape(atob(code.trim()))))); save(); alert('Progress restored.'); go('today'); }
    catch (e) { alert('That code didn\'t work.'); }
  }

  // ───────────── lesson builder ─────────────
  function buildSteps(l) {
    const u = personalize(l.u), steps = [];
    const reviews = dueCards(8).filter(c => c.unit !== l.u);
    if (reviews.length) {
      steps.push({ type: 'intro', title: 'Quick review', text: reviews.length + ' words from earlier lessons. Say each one out loud before you flip it.' });
      reviews.forEach(c => steps.push({ type: 'flip', card: c }));
    }
    const allWords = COURSE.flatMap(x => x.words);
    if (l.li === 0) {
      steps.push({ type: 'intro', title: u.title, text: 'New words: ' + u.en + '. Listen, then repeat out loud.' });
      u.words.forEach(w => steps.push({ type: 'word', w }));
      shuffle(u.words).slice(0, 5).forEach(w => steps.push({ type: 'mcq', kicker: 'Listen & choose', audio: w[0], prompt: '🔊', options: shuffle([w[1], ...sample(u.words.map(x => x[1]), 3, w[1])]), answer: w[1] }));
      shuffle(u.words).slice(0, 3).forEach(w => steps.push({ type: 'mcq', kicker: 'How do you say…', prompt: w[1], options: shuffle([w[0], ...sample(u.words.map(x => x[0]), 3, w[0])]), answer: w[0], speakAnswer: true }));
      shuffle(u.words).slice(0, 3).forEach(w => steps.push({ type: 'say', kicker: 'Say it', fr: w[0], en: w[1], emoji: w[2] }));
      steps.push({ type: 'tip', text: u.tip });
    } else if (l.li === 1) {
      steps.push({ type: 'intro', title: u.title, text: 'Useful phrases and a real conversation.' });
      u.phrases.forEach(p => steps.push({ type: 'word', w: [p[0], p[1], '💬'] }));
      steps.push({ type: 'dialogue', d: u.dialogue });
      u.phrases.slice(0, 3).forEach(p => steps.push({ type: 'mcq', kicker: 'What does it mean?', audio: p[0], prompt: p[0], options: shuffle([p[1], ...sample(COURSE.flatMap(x => x.phrases).map(x => x[1]), 3, p[1])]), answer: p[1] }));
      const speakers = [...new Set(u.dialogue.map(x => x[0]))];
      steps.push({ type: 'roleplay', d: u.dialogue, me: speakers[1] || speakers[0] });
    } else {
      steps.push({ type: 'reading', r: u.reading });
      u.reading.q.forEach(q => steps.push({ type: 'mcq', kicker: 'Reading check', prompt: q[0], audio: q[0], options: q[1], answer: q[1][q[2]] }));
      u.speak.forEach(s => steps.push({ type: 'answer', s }));
      steps.push({ type: 'mcq', kicker: 'Word check', ...(() => { const w = shuffle(u.words)[0]; return { audio: w[0], prompt: w[0], options: shuffle([w[1], ...sample(allWords.map(x => x[1]), 3, w[1])]), answer: w[1] }; })() });
    }
    return steps;
  }

  // ───────────── lesson player ─────────────
  let L = null;
  function startLesson(l) { L = { l, steps: buildSteps(l), i: 0, start: Date.now(), correct: 0, total: 0, review: false }; renderStep(); }
  function startReview(limit) {
    const cards = dueCards(limit || 20);
    const list = cards.length ? cards : shuffle(Object.values(CARDS).filter(c => S.srs[c.id])).slice(0, limit || 10);
    if (!list.length) { alert('No words yet. Do your first lesson to collect some.'); return; }
    L = { l: null, steps: list.map(c => ({ type: 'flip', card: c })), i: 0, start: Date.now(), correct: 0, total: 0, review: true };
    renderStep();
  }
  function quit() { speechSynthesis && speechSynthesis.cancel(); logTime(); L = null; go(tab); }
  function logTime() {
    if (!L) return;
    const m = (Date.now() - L.start) / 60000;
    S.days[today()] = (S.days[today()] || 0) + Math.min(m, 30);
    L.start = Date.now(); save();
  }
  function next() { L.i++; if (L.i >= L.steps.length) finish(); else renderStep(); }

  function shell(content, action) {
    document.body.classList.add('in-lesson');
    app.innerHTML = '';
    app.append(h('div', { class: 'lesson-top' },
      h('button', { class: 'x', onclick: quit, 'aria-label': 'Close lesson' }, '✕'),
      h('div', { class: 'progress' }, h('i', { style: 'width:' + (L.i / L.steps.length * 100) + '%' }))));
    app.append(content);
    if (action) app.append(h('div', { class: 'footer-actions' }, action));
    window.scrollTo(0, 0);
  }
  const continueBtn = (label) => h('button', { class: 'btn orange block', onclick: next }, label || 'Continue');

  function renderStep() {
    const s = L.steps[L.i];
    ({ intro: stepIntro, tip: stepTip, word: stepWord, flip: stepFlip, mcq: stepMcq, say: stepSay,
       dialogue: stepDialogue, roleplay: stepRoleplay, reading: stepReading, answer: stepAnswer })[s.type](s);
  }

  function stepIntro(s) {
    shell(h('div', { class: 'card center' }, h('div', { class: 'big-emoji' }, '🇫🇷'), h('h1', null, s.title), h('p', { class: 'muted' }, s.text)), continueBtn('Let\'s go'));
  }
  function stepTip(s) {
    shell(h('div', null, h('div', { class: 'kicker' }, 'Grammar tip'), h('div', { class: 'tip', style: 'margin-top:10px' }, '💡 ' + s.text)), continueBtn());
  }
  function stepWord(s) {
    const [fr, en, emoji] = s.w;
    const mic = speakBox(fr);
    shell(h('div', { class: 'card' },
      h('div', { class: 'kicker' }, 'New'),
      h('div', { class: 'big-emoji' }, emoji), h('div', { class: 'fr' }, fr), S.settings.showEn ? h('div', { class: 'en' }, en) : null,
      h('div', { class: 'audio-row' }, audioBtn(fr), audioBtn(fr, true)), mic), continueBtn());
    speak(fr);
  }
  function stepFlip(s) {
    const c = s.card;
    const back = h('div', { style: 'display:none' }, h('div', { class: 'fr' }, c.fr), h('div', { class: 'audio-row' }, audioBtn(c.fr), audioBtn(c.fr, true)));
    const grade = h('div', { class: 'row', style: 'display:none' },
      h('button', { class: 'btn ghost', onclick: () => { gradeCard(c.id, false); L.total++; next(); } }, 'Again'),
      h('button', { class: 'btn blue', onclick: () => { gradeCard(c.id, true); L.total++; L.correct++; next(); } }, 'I knew it ✓'));
    const show = h('button', { class: 'btn orange block', onclick: () => { back.style.display = ''; grade.style.display = ''; show.style.display = 'none'; speak(c.fr); } }, 'Show answer');
    shell(h('div', { class: 'card center' }, h('div', { class: 'kicker' }, 'Review: say it in French'),
      h('div', { class: 'big-emoji' }, c.emoji), h('div', { class: 'en', style: 'font-size:20px;color:var(--ink)' }, c.en), back),
      h('div', null, show, grade));
  }
  function stepMcq(s) {
    let answered = false;
    const fb = h('div');
    const cont = h('button', { class: 'btn orange block', disabled: 'disabled', onclick: next }, 'Continue');
    const opts = h('div', { class: 'options' }, s.options.map(o => h('button', { class: 'option', onclick: e => {
      if (answered) return; answered = true; L.total++;
      const ok = o === s.answer;
      if (ok) L.correct++;
      e.currentTarget.classList.add(ok ? 'correct' : 'wrong');
      opts.querySelectorAll('.option').forEach(b => { if (b.textContent === s.answer) b.classList.add('correct'); });
      fb.replaceWith(h('div', { class: 'feedback ' + (ok ? 'ok' : 'no') }, ok ? 'Très bien ! ✓' : 'Answer: ' + s.answer));
      if (s.speakAnswer) speak(s.answer); else if (s.audio && s.prompt === '🔊') speak(s.audio);
      cont.disabled = false;
    } }, o)));
    const promptEl = s.prompt === '🔊'
      ? h('div', { class: 'audio-row' }, audioBtn(s.audio), audioBtn(s.audio, true))
      : h('div', { class: 'fr', style: 'font-size:24px' }, s.prompt, s.audio ? h('div', { class: 'audio-row' }, audioBtn(s.audio)) : null);
    shell(h('div', { class: 'card' }, h('div', { class: 'kicker' }, s.kicker), promptEl, opts, fb), cont);
    if (s.audio && s.prompt === '🔊') speak(s.audio);
  }
  function stepSay(s) {
    shell(h('div', { class: 'card center' }, h('div', { class: 'kicker' }, s.kicker), h('div', { class: 'big-emoji' }, s.emoji),
      h('div', { class: 'en', style: 'font-size:20px;color:var(--ink)' }, s.en),
      h('p', { class: 'muted small' }, 'Say it in French, then check.'),
      speakBox(s.fr, { hidden: true })), continueBtn());
  }

  // Mic widget: speak a target sentence, get a score. Falls back to self-check.
  function speakBox(target, opts) {
    opts = opts || {};
    const out = h('div');
    const reveal = h('div', { style: opts.hidden ? 'display:none' : '' });
    if (opts.hidden) reveal.append(h('div', { class: 'fr' }, target), h('div', { class: 'audio-row' }, audioBtn(target)));
    const box = h('div', { class: 'center', style: 'margin-top:8px' });
    const showMe = () => { reveal.style.display = ''; };
    if (SR) {
      let tries = 0, listening = false;
      const label = h('div', { class: 'muted small', style: 'margin-top:6px' }, 'Tap, speak, tap again to stop');
      const mic = h('button', { class: 'mic-btn', 'aria-label': 'Speak', onclick: async () => {
        if (listening) { stopListening(); return; }
        speechSynthesis.cancel();
        listening = true; mic.classList.add('listening'); mic.textContent = '⏹'; label.textContent = 'Listening… tap ⏹ when you finish';
        const live = h('div', { class: 'heard' }, '…');
        out.innerHTML = ''; out.append(live);
        try {
          const alts = await listen(t => { live.textContent = '« ' + t + ' »'; });
          tries++;
          const best = bestMatch(target, alts);
          const score = Math.min(100, best.score);
          const wordsView = h('div', { class: 'heard-words' }, best.words.map((w, i) => h('span', { class: best.marks[i] ? 'hit' : 'miss' }, w)));
          const level = score >= 80 ? ['ok', 'Parfait ! 🎉'] : score >= 55 ? ['ok', 'Très bien ! 👍'] : score >= 30 ? ['info', 'Pas mal, almost there'] : ['no', 'Not quite. Listen and try again'];
          out.innerHTML = '';
          out.append(h('div', { class: 'heard' }, 'I heard: « ' + best.a + ' »'), wordsView,
            h('div', { class: 'feedback ' + level[0] }, level[1] + ' (' + score + '%)'),
            score < 55 ? h('div', { class: 'row', style: 'margin-top:8px' },
              h('button', { class: 'btn ghost', onclick: () => speak(target, { slow: true }) }, '🐢 Listen slowly'),
              tries >= 2 ? h('button', { class: 'btn ghost', onclick: () => { out.innerHTML = ''; out.append(h('div', { class: 'feedback ok' }, 'Counted as practised ✓')); } }, 'I said it right') : null) : '');
          showMe();
        } catch (err) {
          out.innerHTML = '';
          const blocked = err.message === 'not-allowed' || err.message === 'service-not-allowed';
          out.append(h('div', { class: 'feedback info' }, blocked
            ? 'Microphone or speech recognition is blocked. See Settings → Speaking practice. You can still say it aloud.'
            : 'I didn\'t catch that. Tap 🎤, speak a little slower, then tap ⏹.'));
          showMe();
        } finally {
          listening = false; mic.classList.remove('listening'); mic.textContent = '🎤'; label.textContent = 'Tap, speak, tap again to stop';
        }
      } }, '🎤');
      box.append(mic, label);
    } else {
      box.append(h('button', { class: 'btn ghost', onclick: () => { showMe(); speak(target); } }, '🗣️ I said it, show me'));
    }
    return h('div', null, box, out, reveal);
  }

  function dialogueView(d, me, showEn) {
    const wrap = h('div', { class: 'dialogue' + (showEn ? '' : ' hide-en') });
    d.forEach(([who, fr, en]) => wrap.append(h('div', { class: 'line' + (who === me ? ' me' : '') },
      h('div', { class: 'bubble', onclick: e => speak(fr) }, h('div', { class: 'who' }, who), h('div', null, fr), h('div', { class: 't' }, en)))));
    return wrap;
  }
  async function playAll(d, wrap) {
    const bubbles = wrap.querySelectorAll('.bubble');
    for (let i = 0; i < d.length; i++) {
      if (!L) return;
      bubbles.forEach(b => b.classList.remove('playing'));
      bubbles[i].classList.add('playing');
      await speak(d[i][1]);
      await new Promise(r => setTimeout(r, 350));
    }
    bubbles.forEach(b => b.classList.remove('playing'));
  }
  function stepDialogue(s) {
    let showEn = false;
    const view = dialogueView(s.d, null, showEn);
    const toggle = h('button', { class: 'btn ghost', onclick: () => { showEn = !showEn; view.classList.toggle('hide-en', !showEn); toggle.textContent = showEn ? 'Hide English' : 'Show English'; } }, 'Show English');
    shell(h('div', null, h('div', { class: 'kicker' }, 'Listen to the conversation'),
      h('p', { class: 'muted small' }, 'Listen first without English. Tap any line to hear it again.'),
      h('div', { class: 'row' }, h('button', { class: 'btn ghost', onclick: () => playAll(s.d, view) }, '▶ Play all'), toggle), view), continueBtn());
    setTimeout(() => playAll(s.d, view), 400);
  }
  function stepRoleplay(s) {
    let idx = 0;
    const area = h('div', { class: 'dialogue' });
    const controls = h('div');
    const cont = continueBtn();
    cont.style.display = 'none';
    async function step() {
      controls.innerHTML = '';
      if (idx >= s.d.length) { controls.append(h('div', { class: 'feedback ok' }, 'Bravo ! You did the whole conversation. 👏')); cont.style.display = ''; return; }
      const [who, fr, en] = s.d[idx];
      if (who !== s.me) {
        area.append(h('div', { class: 'line' }, h('div', { class: 'bubble', onclick: () => speak(fr) }, h('div', { class: 'who' }, who), h('div', null, fr), S.settings.showEn ? h('div', { class: 't' }, en) : null)));
        await speak(fr); idx++; step();
      } else {
        controls.append(h('div', { class: 'card' }, h('div', { class: 'kicker' }, 'Your turn: you are ' + who),
          h('div', { class: 'fr left' }, fr), S.settings.showEn ? h('div', { class: 'muted small' }, en) : null,
          h('div', { class: 'row', style: 'margin-top:10px' }, h('button', { class: 'btn ghost', onclick: () => speak(fr) }, '🔊 Hear it'), h('button', { class: 'btn ghost', onclick: () => speak(fr, { slow: true }) }, '🐢 Slow')),
          speakBox(fr),
          h('div', { style: 'margin-top:10px' }, h('button', { class: 'btn orange block', onclick: () => {
            area.append(h('div', { class: 'line me' }, h('div', { class: 'bubble' }, h('div', { class: 'who' }, who + ' (you)'), h('div', null, fr))));
            idx++; step();
          } }, 'Next line →'))));
      }
    }
    shell(h('div', null, h('div', { class: 'kicker' }, 'Role-play'), h('p', { class: 'muted small' }, 'You are ' + s.me + '. Say your lines out loud.'), area, controls), cont);
    step();
  }
  function stepReading(s) {
    const r = s.r;
    const sentences = r.text.match(/[^.!?]+[.!?»]*\s*/g) || [r.text];
    const textEl = h('div', { class: 'reading' }, sentences.map(t => h('span', { onclick: e => { speak(t); } }, t)));
    const en = h('div', { class: 'reading-en', style: 'display:none' }, r.en);
    async function playAllText() {
      const spans = textEl.querySelectorAll('span');
      for (let i = 0; i < spans.length; i++) { if (!L) return; spans.forEach(x => x.classList.remove('playing')); spans[i].classList.add('playing'); await speak(sentences[i]); }
      spans.forEach(x => x.classList.remove('playing'));
    }
    shell(h('div', null, h('div', { class: 'kicker' }, 'Read'), h('h1', null, r.title),
      h('p', { class: 'muted small' }, 'Read it yourself first. Then listen. Tap a sentence to hear it.'),
      h('div', { class: 'card' }, textEl, en),
      h('div', { class: 'row' }, h('button', { class: 'btn ghost', onclick: playAllText }, '▶ Listen'),
        h('button', { class: 'btn ghost', onclick: e => { const on = en.style.display === 'none'; en.style.display = on ? '' : 'none'; e.currentTarget.textContent = on ? 'Hide English' : 'English'; } }, 'English')),
      h('div', { class: 'card' }, h('div', { class: 'kicker' }, 'Read the first sentence aloud'), speakBox(sentences[0].trim()))),
      continueBtn());
  }
  function stepAnswer(s) {
    const [qfr, qen, model] = s;
    const modelBox = h('div', { style: 'display:none', class: 'card' }, h('div', { class: 'kicker' }, 'Example answer'),
      h('div', { class: 'fr left' }, model), h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'btn ghost', onclick: () => speak(model) }, '🔊 Listen'), h('button', { class: 'btn ghost', onclick: () => speak(model, { slow: true }) }, '🐢 Slow')),
      h('p', { class: 'muted small' }, 'Now say the example answer — or your own version — once more:'), speakBox(model));
    shell(h('div', null,
      h('div', { class: 'card' }, h('div', { class: 'kicker' }, 'Answer out loud'),
        h('div', { class: 'fr left' }, qfr), S.settings.showEn ? h('div', { class: 'muted small' }, qen) : null,
        h('div', { class: 'row', style: 'margin-top:10px' }, h('button', { class: 'btn ghost', onclick: () => speak(qfr) }, '🔊 Question'))),
      h('p', { class: 'muted small center' }, 'Answer in French out loud (about your real life). No pressure — short is fine.'),
      h('button', { class: 'btn ghost block', onclick: e => { modelBox.style.display = ''; e.currentTarget.style.display = 'none'; speak(model); } }, 'I answered — show an example'),
      modelBox), continueBtn());
    speak(qfr);
  }

  function finish() {
    logTime();
    let title = 'Session done!';
    if (L.l) {
      S.done[L.l.key] = new Date().toISOString();
      if (L.l.li === 0) L.l.u.words.forEach((_, i) => addCard(L.l.u.id + ':w' + i));
      if (L.l.li === 1) L.l.u.phrases.forEach((_, i) => addCard(L.l.u.id + ':p' + i));
      title = LESSON_NAMES[L.l.li] + ' — ' + L.l.u.title + ' ✓';
    }
    save();
    const pct = L.total ? Math.round(100 * L.correct / L.total) : 100;
    const mins = Math.round(S.days[today()] || 0);
    const nl = nextLesson();
    shell(h('div', { class: 'center' },
      h('div', { class: 'confetti' }, '🎉'), h('h1', null, 'Bravo !'), h('p', null, title),
      h('div', { class: 'stats', style: 'margin:16px 0' },
        h('div', { class: 'stat' }, h('b', null, pct + '%'), h('span', null, 'correct')),
        h('div', { class: 'stat' }, h('b', null, mins), h('span', null, 'min today')),
        h('div', { class: 'stat' }, h('b', null, '🔥 ' + streak()), h('span', null, 'streak')))),
      h('div', null,
        nl && mins < S.settings.goal ? h('button', { class: 'btn orange block', style: 'margin-bottom:10px', onclick: () => startLesson(nl) }, 'Next: ' + LESSON_NAMES[nl.li] + ' ▶') : null,
        h('button', { class: 'btn ghost block', onclick: () => { L = null; go('today'); } }, 'Done for today')));
    refreshStreak();
  }

  // ───────────── profile (stored only on this phone) ─────────────
  const COUNTRIES = {
    ua: ['Ukraine', 'd\'Ukraine', 'en Ukraine', 'ukrainien', 'ukrainienne', 'Ukraine'],
    pl: ['Pologne', 'de Pologne', 'en Pologne', 'polonais', 'polonaise', 'Poland'],
    ro: ['Roumanie', 'de Roumanie', 'en Roumanie', 'roumain', 'roumaine', 'Romania'],
    md: ['Moldavie', 'de Moldavie', 'en Moldavie', 'moldave', 'moldave', 'Moldova'],
    ge: ['Géorgie', 'de Géorgie', 'en Géorgie', 'géorgien', 'géorgienne', 'Georgia'],
    by: ['Biélorussie', 'de Biélorussie', 'en Biélorussie', 'biélorusse', 'biélorusse', 'Belarus'],
    ru: ['Russie', 'de Russie', 'en Russie', 'russe', 'russe', 'Russia'],
    tr: ['Turquie', 'de Turquie', 'en Turquie', 'turc', 'turque', 'Turkey'],
    de: ['Allemagne', 'd\'Allemagne', 'en Allemagne', 'allemand', 'allemande', 'Germany'],
    it: ['Italie', 'd\'Italie', 'en Italie', 'italien', 'italienne', 'Italy'],
    es: ['Espagne', 'd\'Espagne', 'en Espagne', 'espagnol', 'espagnole', 'Spain'],
    pt: ['Portugal', 'du Portugal', 'au Portugal', 'portugais', 'portugaise', 'Portugal'],
    fr: ['France', 'de France', 'en France', 'français', 'française', 'France'],
    be: ['Belgique', 'de Belgique', 'en Belgique', 'belge', 'belge', 'Belgium'],
    lu: ['Luxembourg', 'du Luxembourg', 'au Luxembourg', 'luxembourgeois', 'luxembourgeoise', 'Luxembourg'],
    gb: ['Royaume-Uni', 'du Royaume-Uni', 'au Royaume-Uni', 'britannique', 'britannique', 'the UK'],
    us: ['États-Unis', 'des États-Unis', 'aux États-Unis', 'américain', 'américaine', 'the USA'],
  };
  const JOBS = {
    crm: ['spécialiste CRM', 'spécialiste CRM', 'a CRM specialist'], po: ['Product Owner', 'Product Owner', 'a Product Owner'],
    dev: ['développeur', 'développeuse', 'a software developer'], eng: ['ingénieur', 'ingénieure', 'an engineer'],
    cons: ['consultant', 'consultante', 'a consultant'], pm: ['chef de projet', 'cheffe de projet', 'a project manager'],
    anal: ['analyste', 'analyste', 'an analyst'], design: ['designer', 'designer', 'a designer'],
    sales: ['commercial', 'commerciale', 'a salesperson'], mark: ['responsable marketing', 'responsable marketing', 'a marketing manager'],
    acc: ['comptable', 'comptable', 'an accountant'], fin: ['banquier', 'banquière', 'a banker'],
    teach: ['professeur', 'professeure', 'a teacher'], nurse: ['infirmier', 'infirmière', 'a nurse'],
    doc: ['médecin', 'médecin', 'a doctor'], shop: ['vendeur', 'vendeuse', 'a shop assistant'],
    stud: ['étudiant', 'étudiante', 'a student'], free: ['freelance', 'freelance', 'a freelancer'],
    look: ['en recherche d\'emploi', 'en recherche d\'emploi', 'looking for a job'],
  };
  const HOBBIES = {
    lire: ['lire', 'reading'], cuisiner: ['cuisiner', 'cooking'], voyager: ['voyager', 'travelling'],
    sport: ['faire du sport', 'sport'], yoga: ['faire du yoga', 'yoga'], courir: ['courir', 'running'],
    nager: ['nager', 'swimming'], promener: ['me promener', 'walks'], velo: ['faire du vélo', 'cycling'],
    rando: ['faire de la randonnée', 'hiking'], danser: ['danser', 'dancing'], dessiner: ['dessiner', 'drawing'],
    photo: ['faire de la photo', 'photography'], jardiner: ['jardiner', 'gardening'],
    series: ['regarder des séries', 'TV series'], musique: ['écouter de la musique', 'music'],
    jeux: ['jouer aux jeux vidéo', 'video games'], amis: ['voir mes amis', 'seeing friends'],
  };
  const LANGS = { uk: 'ukrainien', en: 'anglais', ru: 'russe', fr: 'français', de: 'allemand', lb: 'luxembourgeois', pl: 'polonais', es: 'espagnol', it: 'italien', pt: 'portugais', ro: 'roumain' };
  const LANGS_EN = { uk: 'Ukrainian', en: 'English', ru: 'Russian', fr: 'French', de: 'German', lb: 'Luxembourgish', pl: 'Polish', es: 'Spanish', it: 'Italian', pt: 'Portuguese', ro: 'Romanian' };
  const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const words = n => numFr(n).split(' ').join('-').replace(/-et-/g, ' et ');
  function profileDefaults() {
    return { name: S.settings.name || '', gender: 'f', age: '', bday: '', bmonth: '', country: '', hometown: '', city: '',
      home: 'apt', job: '', jobCustom: '', company: '', langs: [], hobbies: [], brothers: 0, sisters: 0, kids: 0 };
  }
  function P() { return Object.assign(profileDefaults(), S.profile || {}); }
  const hasProfile = () => !!(S.profile && S.profile.name);
  function profileValues() {
    const p = P(), f = p.gender === 'f', c = COUNTRIES[p.country] || null;
    const job = p.jobCustom ? [p.jobCustom, p.jobCustom, p.jobCustom] : (JOBS[p.job] || null);
    const hob = p.hobbies.map(k => HOBBIES[k]).filter(Boolean);
    const count = (n, one, many) => n === 1 ? (one) : words(n) + ' ' + many;
    let siblings;
    if (!p.brothers && !p.sisters) siblings = 'Non, je suis ' + (f ? 'fille' : 'fils') + ' unique.';
    else siblings = 'Oui, j\'ai ' + [p.brothers ? count(+p.brothers, 'un frère', 'frères') : '', p.sisters ? count(+p.sisters, 'une sœur', 'sœurs') : ''].filter(Boolean).join(' et ') + '.';
    const kids = !+p.kids ? 'Non, je n\'ai pas d\'enfants.' : 'Oui, j\'ai ' + count(+p.kids, 'un enfant', 'enfants') + '.';
    return {
      name: p.name || 'Alex', e: f ? 'e' : '',
      city: p.city || 'Paris',
      hometown: p.hometown || (c ? c[0] : 'Kyiv'),
      from: c ? c[1] : 'd\'Ukraine', inCountry: c ? c[2] : 'en Ukraine', countryEn: c ? c[5] : 'Ukraine',
      nat: c ? c[f ? 4 : 3] : (f ? 'ukrainienne' : 'ukrainien'),
      job: job ? job[f ? 1 : 0] : 'développeu' + (f ? 'se' : 'r'), jobEn: job ? job[2] : 'a developer',
      hobby1: hob[0] ? hob[0][0] : 'lire', hobby2: hob[1] ? hob[1][0] : 'voyager',
      age: p.age ? 'J\'ai ' + words(+p.age) + ' ans.' : 'J\'ai trente ans.',
      birthday: p.bday && p.bmonth !== '' ? 'C\'est le ' + (+p.bday === 1 ? 'premier' : words(+p.bday)) + ' ' + MONTHS[+p.bmonth] + '.' : 'C\'est le douze mai.',
      home: p.home === 'house' ? 'une maison' : 'un appartement',
      company: p.company || 'mon entreprise',
      grewUp: p.hometown ? 'à ' + p.hometown + ', ' + (c ? c[2] : '') : (c ? c[2] : 'en Ukraine'),
      langs: (() => { const l = (p.langs.length ? p.langs : ['uk', 'en', 'fr']).map(k => LANGS[k]).filter(Boolean); return l.length > 1 ? l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1] : l[0]; })(),
      siblings, kids,
    };
  }
  function personalize(u) {
    const v = profileValues();
    return JSON.parse(JSON.stringify(u).replace(/\{(\w+)\}/g, (m, k) => (k in v ? JSON.stringify(v[k]).slice(1, -1) : m)));
  }
  function introText() {
    const v = profileValues(), p = P();
    const parts = ['Bonjour ! Je m\'appelle ' + v.name + '.', p.age ? v.age : '', 'Je viens ' + v.from + ' et j\'habite à ' + v.city + '.',
      'Je suis ' + v.job + (p.company ? ' chez ' + p.company : '') + '.', p.langs.length ? 'Je parle ' + v.langs + '.' : '', p.hobbies.length ? 'J\'aime ' + p.hobbies.map(k => HOBBIES[k][0]).slice(0, 3).join(', ').replace(/, ([^,]*)$/, ' et $1') + '.' : '',
      'J\'apprends le français tous les jours !'];
    return parts.filter(Boolean).join(' ');
  }

  function renderProfile() {
    tab = 'settings';
    document.body.classList.remove('in-lesson');
    document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('active', b.dataset.tab === 'settings'));
    app.innerHTML = ''; window.scrollTo(0, 0);
    const p = P();
    const set = (k, v) => { p[k] = v; S.profile = p; if (k === 'name') S.settings.name = v; save(); preview(); };
    const field = (label, control, hint) => h('label', { class: 'pfield' }, h('span', null, label), control, hint ? h('small', { class: 'muted' }, hint) : null);
    const input = (k, attrs) => h('input', Object.assign({ class: 'pinput', value: p[k] || '', oninput: e => set(k, e.target.value.trim()) }, attrs || {}));
    const select = (k, opts, ph) => h('select', { class: 'pinput', onchange: e => set(k, e.target.value) },
      ph ? h('option', { value: '' }, ph) : null,
      opts.map(([v, t]) => h('option', { value: v, selected: String(p[k]) === String(v) ? 'selected' : false }, t)));
    const seg = (k, opts) => h('div', { class: 'seg' }, opts.map(([v, t]) => h('button', { type: 'button', class: String(p[k]) === String(v) ? 'on' : '',
      onclick: e => { set(k, v); e.currentTarget.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === e.currentTarget)); } }, t)));
    const nums = (k, max) => select(k, Array.from({ length: max + 1 }, (_, i) => [i, String(i)]));
    const chips = h('div', { class: 'chips' }, Object.entries(HOBBIES).map(([k, [fr, en]]) => h('button', { type: 'button', class: p.hobbies.includes(k) ? 'on' : '',
      onclick: e => { const i = p.hobbies.indexOf(k); if (i >= 0) p.hobbies.splice(i, 1); else p.hobbies.push(k); e.currentTarget.classList.toggle('on'); set('hobbies', p.hobbies); } }, fr, h('small', null, en))));
    const langChips = h('div', { class: 'chips' }, Object.entries(LANGS).map(([k, fr]) => h('button', { type: 'button', class: p.langs.includes(k) ? 'on' : '',
      onclick: e => { const i = p.langs.indexOf(k); if (i >= 0) p.langs.splice(i, 1); else p.langs.push(k); e.currentTarget.classList.toggle('on'); set('langs', p.langs); } }, fr, h('small', null, LANGS_EN[k]))));
    const introBox = h('div', { class: 'intro' });
    function preview() {
      const t = introText();
      introBox.innerHTML = '';
      introBox.append(h('div', { class: 'intro-fr' }, t), h('div', { class: 'row', style: 'margin-top:10px' },
        h('button', { class: 'btn ghost', type: 'button', onclick: () => speak(t) }, '🔊 Listen'), h('button', { class: 'btn ghost', type: 'button', onclick: () => speak(t, { slow: true }) }, '🐢 Slow')));
    }
    app.append(
      h('h1', { class: 'greet' }, 'Mon profil'),
      h('p', { class: 'muted greet-sub' }, 'Lessons use these details, so the dialogues and example answers are about you. Saved only on this phone.'),
      h('section', { class: 'block pform' },
        field('Your name', input('name', { placeholder: 'e.g. Marie', autocomplete: 'given-name' })),
        field('I am', seg('gender', [['f', 'une femme'], ['m', 'un homme']]), 'Needed for French endings: enchantée, ukrainienne…'),
        field('Age', input('age', { type: 'number', inputmode: 'numeric', min: 10, max: 99, placeholder: '—' })),
        field('Birthday', h('div', { class: 'two tight' }, select('bday', Array.from({ length: 31 }, (_, i) => [i + 1, String(i + 1)]), 'Day'), select('bmonth', MONTHS_EN.map((m, i) => [i, m]), 'Month'))),
        field('I come from', select('country', Object.entries(COUNTRIES).map(([k, c]) => [k, c[5] === 'the UK' ? 'United Kingdom' : c[5] === 'the USA' ? 'United States' : c[5]]), 'Choose a country')),
        field('City where I grew up', input('hometown', { placeholder: 'e.g. Kyiv' })),
        field('City where I live now', input('city', { placeholder: 'e.g. Luxembourg' })),
        field('I live in', seg('home', [['apt', 'un appartement'], ['house', 'une maison']])),
        field('My job', select('job', Object.entries(JOBS).map(([k, j]) => [k, j[2].replace(/^an? /, '')]), 'Choose a job')),
        field('Or type it in French', input('jobCustom', { placeholder: 'e.g. architecte' }), 'Leave empty to use the list.'),
        field('Company', input('company', { placeholder: 'Where you work' })),
        field('Languages I speak', langChips),
        field('What I like doing', chips, 'Tap a few. The first two appear in your answers.'),
        h('div', { class: 'two' }, field('Brothers', nums('brothers', 6)), field('Sisters', nums('sisters', 6))),
        field('Children', nums('kids', 6))),
      h('section', { class: 'block' }, h('h2', null, 'Your introduction in French'), h('p', { class: 'muted small' }, 'Practise saying this out loud. It updates as you fill the form.'), introBox),
      h('button', { class: 'btn orange block', onclick: () => go('today') }, 'Save and go to today'));
    preview();
  }

  // ───────────── boot ─────────────
  // A personal setup link (#setup=...) fills the profile on this phone. The data stays in the link fragment, which is never sent to the server.
  function importSetup() {
    if (!location.hash.startsWith('#setup=')) return;
    try {
      const data = JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(7).replace(/-/g, '+').replace(/_/g, '/')))));
      if (confirm('Fill "Mon profil" with the details from this link?')) { S.profile = Object.assign(P(), data); if (data.name) S.settings.name = data.name; save(); }
    } catch (e) { /* ignore bad link */ }
    history.replaceState(null, '', location.pathname);
    go('today');
  }
  window.addEventListener('hashchange', importSetup);
  go('today');
  importSetup();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
