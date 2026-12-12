/* Petit à petit — a 10-minute-a-day French course (A1 → B1).
   Vanilla JS, no build step. Progress is stored in localStorage on the device. */
(function () {
  'use strict';

  const COURSE = window.COURSE;
  const LESSON_NAMES = ['Words', 'Conversation', 'Read & speak'];
  const LESSON_ICONS = ['📇', '💬', '📖'];
  const STORE_KEY = 'pap-progress-v1';
  const BOX_DAYS = [0, 1, 2, 4, 8, 16, 32]; // Leitner intervals

  // ───────────── storage ─────────────
  const defaults = () => ({
    done: {},            // "unitId:lessonIndex" -> ISO date
    srs: {},             // cardId -> { box, due }
    days: {},            // "YYYY-MM-DD" -> minutes
    settings: { rate: 0.9, voice: '', showEn: true, goal: 10 },
  });
  let S = load();
  function load() {
    try { return Object.assign(defaults(), JSON.parse(localStorage.getItem(STORE_KEY)) || {}); }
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

  function allCards() {
    const cards = {};
    COURSE.forEach(u => {
      u.words.forEach((w, i) => cards[u.id + ':w' + i] = { id: u.id + ':w' + i, fr: w[0], en: w[1], emoji: w[2], unit: u });
      u.phrases.forEach((p, i) => cards[u.id + ':p' + i] = { id: u.id + ':p' + i, fr: p[0], en: p[1], emoji: '💬', unit: u });
    });
    return cards;
  }
  const CARDS = allCards();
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
  function pickVoice() {
    if (S.settings.voice) { const v = voices.find(v => v.name === S.settings.voice); if (v) return v; }
    return voices.find(v => v.lang === 'fr-FR' && /premium|enhanced|amélie|thomas|audrey/i.test(v.name))
      || voices.find(v => v.lang === 'fr-FR') || voices[0] || null;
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
    document.body.classList.remove('in-lesson');
    document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('active', b.dataset.tab === t));
    ({ today: renderToday, course: renderCourse, words: renderWords, settings: renderSettings })[t]();
    refreshStreak(); window.scrollTo(0, 0);
  }
  document.getElementById('tabbar').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(b.dataset.tab); });

  function renderToday() {
    app.innerHTML = '';
    const nl = nextLesson();
    const mins = Math.round(S.days[today()] || 0);
    const goal = S.settings.goal;
    const due = dueCards(99).length;
    const doneCount = allLessons.filter(l => isDone(l.key)).length;

    const hero = h('div', { class: 'card hero' },
      h('div', { class: 'muted small' }, mins >= goal ? 'Goal reached today — bravo ! 🎉' : 'Today\'s 10 minutes'),
      nl ? [
        h('h1', null, LESSON_ICONS[nl.li] + ' ' + nl.u.title),
        h('div', { class: 'muted' }, nl.u.level + ' · Unit ' + (nl.ui + 1) + ' · ' + LESSON_NAMES[nl.li] + ' · ' + nl.u.en),
      ] : h('h1', null, 'Course complete! 🏆'),
      h('div', { style: 'margin:14px 0 6px' }, h('div', { class: 'progress' }, h('i', { style: 'width:' + Math.min(100, mins / goal * 100) + '%' }))),
      h('div', { class: 'muted small' }, mins + ' / ' + goal + ' min today'),
      h('div', { style: 'margin-top:14px' },
        nl ? h('button', { class: 'btn block', onclick: () => startLesson(nl) }, mins >= goal ? 'Keep going ▶' : 'Start ▶')
          : h('button', { class: 'btn block', onclick: () => startReview() }, 'Review words ▶')));
    app.append(hero);

    if (due > 0) app.append(h('div', { class: 'card' },
      h('b', null, '📇 ' + due + ' word' + (due > 1 ? 's' : '') + ' to review'),
      h('div', { class: 'muted small' }, 'Reviews are added to the start of each lesson automatically. You can also do them now.'),
      h('div', { style: 'margin-top:10px' }, h('button', { class: 'btn ghost block', onclick: () => startReview() }, 'Review now'))));

    const week = h('div', { class: 'week' });
    const labels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    for (let i = 6; i >= 0; i--) {
      const d = addDays(new Date(), -i);
      week.append(h('div', null, labels[d.getDay()], h('i', { class: S.days[dayKey(d)] ? 'on' : '' }, S.days[dayKey(d)] ? '✓' : '')));
    }
    app.append(h('div', { class: 'stats' },
      h('div', { class: 'stat' }, h('b', null, '🔥 ' + streak()), h('span', null, 'day streak')),
      h('div', { class: 'stat' }, h('b', null, Object.keys(S.srs).length), h('span', null, 'words & phrases')),
      h('div', { class: 'stat' }, h('b', null, doneCount + '/' + allLessons.length), h('span', null, 'lessons'))));
    app.append(h('div', { class: 'card' }, h('b', null, 'This week'), week));
    app.append(h('div', { class: 'card' },
      h('b', null, 'How a day works'),
      h('div', { class: 'muted small', style: 'margin-top:6px' },
        '1. Quick review of words due today. 2. One lesson (about 8 minutes): words, a conversation, or reading + speaking. Each unit has all three. Speak out loud every time you see the 🎤 — that\'s where the progress happens.')));
  }

  function renderCourse() {
    app.innerHTML = '';
    app.append(h('h1', null, 'Your path'), h('p', { class: 'muted' }, 'A1 → A2 → B1. Each unit has three 10‑minute lessons. Tap any lesson to do or redo it.'));
    const nl = nextLesson();
    let level = '';
    COURSE.forEach((u, ui) => {
      if (u.level !== level) {
        level = u.level;
        const desc = { A1: 'Beginner — survive everyday situations', A2: 'Elementary — talk about past & plans', B1: 'Intermediate — opinions, stories, feelings' }[level];
        app.append(h('div', { class: 'level-head' }, h('span', { class: 'badge' }, level), h('span', { class: 'muted small' }, desc)));
      }
      const unitDone = [0, 1, 2].every(li => isDone(u.id + ':' + li));
      app.append(h('div', { class: 'card' },
        h('div', { class: 'unit' + (unitDone ? ' done' : '') },
          h('div', { class: 'num' }, unitDone ? '✓' : ui + 1),
          h('div', { class: 'info' }, h('b', null, u.title), h('span', { class: 'muted small' }, u.en))),
        h('div', { class: 'lessons' }, [0, 1, 2].map(li => {
          const key = u.id + ':' + li;
          const cls = (isDone(key) ? 'done' : '') + (nl && nl.key === key ? ' next' : '');
          return h('button', { class: cls, onclick: () => startLesson({ u, ui, li, key }) }, LESSON_ICONS[li] + ' ' + LESSON_NAMES[li]);
        }))));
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
      voices.map(v => h('option', { value: v.name, selected: v.name === S.settings.voice ? 'selected' : false }, v.name + ' (' + v.lang + ')')));
    app.append(h('h1', null, 'Settings'),
      h('div', { class: 'card' },
        h('div', { class: 'setting' }, h('b', null, 'French voice'), voiceSel),
        h('div', { class: 'muted small' }, voices.length ? 'Tip: on iPhone, add a better voice in Settings → Accessibility → Spoken Content → Voices → French (e.g. "Amélie" or "Thomas", Enhanced).' : 'No French voice found yet. On iPhone: Settings → Accessibility → Spoken Content → Voices → French.'),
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
    const u = l.u, steps = [];
    const reviews = dueCards(8).filter(c => c.unit !== u);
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
    if (!list.length) { alert('No words yet — do your first lesson!'); return; }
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
  const continueBtn = (label) => h('button', { class: 'btn block', onclick: next }, label || 'Continue');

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
      h('button', { class: 'btn red', onclick: () => { gradeCard(c.id, false); L.total++; next(); } }, 'Again'),
      h('button', { class: 'btn green', onclick: () => { gradeCard(c.id, true); L.total++; L.correct++; next(); } }, 'I knew it ✓'));
    const show = h('button', { class: 'btn block', onclick: () => { back.style.display = ''; grade.style.display = ''; show.style.display = 'none'; speak(c.fr); } }, 'Show answer');
    shell(h('div', { class: 'card center' }, h('div', { class: 'kicker' }, 'Review — say it in French'),
      h('div', { class: 'big-emoji' }, c.emoji), h('div', { class: 'en', style: 'font-size:20px;color:var(--ink)' }, c.en), back),
      h('div', null, show, grade));
  }
  function stepMcq(s) {
    let answered = false;
    const fb = h('div');
    const cont = h('button', { class: 'btn block', disabled: 'disabled', onclick: next }, 'Continue');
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
          const level = score >= 80 ? ['ok', 'Parfait ! 🎉'] : score >= 55 ? ['ok', 'Très bien ! 👍'] : score >= 30 ? ['info', 'Pas mal — almost there'] : ['no', 'Not quite — listen and try again'];
          out.innerHTML = '';
          out.append(h('div', { class: 'heard' }, 'I heard: « ' + best.a + ' »'), wordsView,
            h('div', { class: 'feedback ' + level[0] }, level[1] + ' (' + score + '%)'),
            score < 55 ? h('div', { class: 'row', style: 'margin-top:8px' },
              h('button', { class: 'btn ghost', onclick: () => speak(target, { slow: true }) }, '🐢 Listen slowly'),
              tries >= 2 ? h('button', { class: 'btn ghost', onclick: () => { out.innerHTML = ''; out.append(h('div', { class: 'feedback ok' }, 'OK — counted as practised ✓')); } }, 'I said it right') : null) : '');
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
      box.append(h('button', { class: 'btn ghost', onclick: () => { showMe(); speak(target); } }, '🗣️ I said it — check'));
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
        controls.append(h('div', { class: 'card' }, h('div', { class: 'kicker' }, 'Your turn (' + who + ')'),
          h('div', { class: 'fr left' }, fr), S.settings.showEn ? h('div', { class: 'muted small' }, en) : null,
          h('div', { class: 'row', style: 'margin-top:10px' }, h('button', { class: 'btn ghost', onclick: () => speak(fr) }, '🔊 Hear it'), h('button', { class: 'btn ghost', onclick: () => speak(fr, { slow: true }) }, '🐢 Slow')),
          speakBox(fr),
          h('div', { style: 'margin-top:10px' }, h('button', { class: 'btn block', onclick: () => {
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
      h('div', { class: 'card' }, h('div', { class: 'kicker' }, 'Read aloud — first sentence'), speakBox(sentences[0].trim()))),
      continueBtn());
  }
  function stepAnswer(s) {
    const [qfr, qen, model] = s;
    const modelBox = h('div', { style: 'display:none', class: 'card' }, h('div', { class: 'kicker' }, 'Example answer'),
      h('div', { class: 'fr left' }, model), h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'btn ghost', onclick: () => speak(model) }, '🔊 Listen'), h('button', { class: 'btn ghost', onclick: () => speak(model, { slow: true }) }, '🐢 Slow')),
      h('p', { class: 'muted small' }, 'Now say the example answer — or your own version — once more:'), speakBox(model));
    shell(h('div', null,
      h('div', { class: 'card' }, h('div', { class: 'kicker' }, 'Speak — answer out loud'),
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
        nl && mins < S.settings.goal ? h('button', { class: 'btn block', style: 'margin-bottom:10px', onclick: () => startLesson(nl) }, 'Next: ' + LESSON_NAMES[nl.li] + ' ▶') : null,
        h('button', { class: 'btn ghost block', onclick: () => { L = null; go('today'); } }, 'Done for today')));
    refreshStreak();
  }

  // ───────────── boot ─────────────
  go('today');
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
