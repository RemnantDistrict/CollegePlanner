/* Schedio v4 — vanilla JS. State lives in one object (S) saved to localStorage. */
const $ = (s) => document.querySelector(s);
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const CATS = ['Food', 'Transport', 'Other'];
const SETTINGS = { mood: ['Tired', 'Fine', 'Hyper'], lang: ['English', 'Tagalog', 'Hiligaynon'] };
let KEY = 'schedio-v3';   // set per account after sign-in (see boot below)

/* ---------- Small helpers ---------- */
const pad = (n) => String(n).padStart(2, '0');
const iso = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; // LOCAL date, not UTC
const today = () => iso();
const daysAgo = (n) => iso(new Date(Date.now() - n * 864e5));
const inDays = (n) => iso(new Date(Date.now() + n * 864e5));
const weekStart = () => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return iso(d); }; // Monday
const weekDates = () => Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + i); return iso(d); });
const validDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(new Date(s + 'T00:00'));
const dayDiff = (d) => Math.round((new Date(d + 'T00:00') - new Date(today() + 'T00:00')) / 864e5);   // days from today
const fmtDate = (d) => new Date(d + 'T00:00').toLocaleDateString(loc(), { month: 'short', day: 'numeric' });
const fmtMin = (m) => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m} min`);
const money = (n) => (n < 0 ? '-' : '') + '₱' + Math.abs(n).toLocaleString('en-PH', { maximumFractionDigits: 2 });
const mins = (t) => +t.slice(0, 2) * 60 + +t.slice(3, 5);
const t12 = (t) => { const h = +t.slice(0, 2); return (h % 12 || 12) + t.slice(2) + (h < 12 ? ' AM' : ' PM'); };
const hhmm = (m) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;   // minutes since midnight -> '13:30'
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()));
const clean = (s, n = 80) => String(s ?? '').trim().slice(0, n);
// Every user-typed string goes through esc() before it touches innerHTML (stops XSS).
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const empty = (m) => `<p class="muted empty">${m}</p>`;
const field = (label, input) => `<label>${label}${input}</label>`;
const short = (n) => n.split(' ').slice(0, 2).join(' ');

/* ---------- State ---------- */
function seed() {
  const ex = (label, amount, cat) => ({ id: uid(), label, amount, cat, date: today() });
  const cs = uid(), deck = uid();
  const task = (text, due, exam = '') => ({ id: uid(), text, done: false, due, exam });
  return {
    name: 'Brobro', fullName: 'Paul Reignier Bediones', role: 'BSIT Student', lang: 'English', mood: '',
    dark: matchMedia('(prefers-color-scheme: dark)').matches,
    classes: [
      { id: uid(), name: 'IT 1203 Discrete Math', days: ['Mon', 'Wed', 'Fri'], start: '10:30', end: '12:00', room: '204' },
      { id: uid(), name: 'GE Art Appreciation', days: ['Tue', 'Thu'], start: '13:00', end: '14:30', room: '101' },
      { id: uid(), name: 'Chem Lab', days: ['Tue'], start: '13:00', end: '14:30', room: 'Lab 2' }
    ],
    exams: [{ id: cs, name: 'CS Midterm', date: inDays(5) }],
    tasks: [task('Review Discrete Math notes', today()), task('Practice Algorithms Problems', today(), cs), task('Read CS Ch.4 Summary', inDays(2), cs)],
    focus: {},   // minutes of focus time per day: { '2026-12-10': 50 }
    decks: [{ id: deck, name: 'Discrete Math' }], activeDeck: deck, cards: [], best: {},   // best scores: { 'quiz:<deckId>': 80, 'match:<deckId>': 0 }
    allowance: 0,
    expenses: [ex('Lunch', 80, 'Food')],
    split: { label: 'Boardinghouse', rent: 1300, people: 1 },
    habits: [{ id: uid(), name: 'Sleep 8h', done: false }],
    streak: 0, streakDay: '', habitsDay: today(),
    plans: [['Laba', 'Monday 6:00 PM'], ['Grocery', 'Saturday 9:00 AM'], ['Simba', 'Sunday 7:00 AM']].map(([text, when]) => ({ id: uid(), text, when }))
  };
}
function hydrate(d) {   // turns saved or cloud data into a complete, up-to-date state
  try {
    if (!d || typeof d !== 'object') return seed();
    const s = { ...seed(), ...d };                       // missing keys fall back to defaults
    if (!Array.isArray(d.exams)) s.exams = d.exam && d.exam.name ? [{ id: uid(), name: d.exam.name, date: d.exam.date }] : [];  // v3 had one exam
    delete s.exam;
    if (!['English', 'Tagalog', 'Hiligaynon'].includes(s.lang)) s.lang = 'English';
    if (typeof s.role !== 'string') s.role = 'BSIT Student';
    s.tasks = (Array.isArray(s.tasks) ? s.tasks : []).map((t) => ({ due: '', exam: '', ...t }));  // v3 tasks had no due date
    if (!s.focus || typeof s.focus !== 'object') s.focus = {};
    if (!Array.isArray(d.decks)) {                       // v4 and older kept one flat list of cards: move them into a first subject
      const id = uid();
      s.decks = [{ id, name: 'Discrete Math' }]; s.activeDeck = id;
      s.cards = (Array.isArray(d.cards) ? d.cards : []).map((c) => ({ deck: id, q: c.q, a: c.a }));
    }
    s.cards = (Array.isArray(s.cards) ? s.cards : []).map((c) => ({ ...c, id: c.id || uid() }));
    if (!s.decks.some((x) => x.id === s.activeDeck)) s.activeDeck = s.decks[0] ? s.decks[0].id : '';
    if (!s.best || typeof s.best !== 'object') s.best = {};
    return s;
  } catch { return seed(); }                             // corrupted data? start fresh
}
function save() {
  S._updated = Date.now();   // lets the cloud tell which copy is newest
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { console.warn('Could not save', e); }
  if (window.onSchedioSave) window.onSchedioSave(S);   // sync.js pushes it to the cloud
}
let S = null;   // filled in by boot() once you are signed in

// New day: reset habit checkmarks. Missed a day? Streak goes back to 0.
function rollover() {
  if (S.habitsDay === today()) return false;
  if (S.streakDay !== daysAgo(1)) S.streak = 0;
  S.habits.forEach((h) => (h.done = false));
  S.habitsDay = today();
  save();
  return true;
}
document.addEventListener('visibilitychange', () => { if (S && !document.hidden && rollover()) render(); }); // tab left open past midnight

/* ---------- Focus timer (lives outside S, keeps running while you browse) ---------- */
const BREAK = { 25: 5, 50: 10 };
const timer = { mode: 'focus', preset: 25, running: false, end: 0, left: 25 * 60 };
const total = () => (timer.mode === 'focus' ? timer.preset : BREAK[timer.preset]) * 60;
const clock = (s) => `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
function paintTimer() {
  const t = $('#tmr-time'); if (t) t.textContent = clock(timer.left);
  const base = document.title.replace(/^\d\d:\d\d · /, '');
  document.title = timer.running ? `${clock(timer.left)} · ${base}` : base;
}
setInterval(() => {
  if (!timer.running) return;
  timer.left = Math.max(0, Math.ceil((timer.end - Date.now()) / 1000));   // based on the clock, so it stays accurate in background tabs
  if (timer.left > 0) return paintTimer();
  timer.running = false;
  const wasFocus = timer.mode === 'focus';
  if (wasFocus) { S.focus[today()] = (S.focus[today()] || 0) + timer.preset; save(); }
  showToast(wasFocus ? `Focus session done! +${timer.preset} min. Take a ${BREAK[timer.preset]}-minute break.` : 'Break over. Ready for another round?', false, false);
  timer.mode = wasFocus ? 'break' : 'focus';
  timer.left = total();
  render();
}, 1000);

/* ---------- Helpers that compute things ---------- */
const occ = () => S.classes.flatMap((c) => c.days.map((d) => ({ ...c, day: d })));   // one entry per class per day
const sorted = (list) => [...list].sort((a, b) => mins(a.start) - mins(b.start));
const overlap = (a, b) => mins(a.start) < mins(b.end) && mins(b.start) < mins(a.end);
const todayName = () => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date().getDay()];
const weekExpenses = () => S.expenses.filter((e) => e.date >= weekStart());           // the budget resets every Monday
const spent = () => weekExpenses().reduce((n, e) => n + +e.amount, 0);

function conflicts() {
  const o = occ(), out = [];
  o.forEach((a, i) => o.slice(i + 1).forEach((b) => { if (a.day === b.day && overlap(a, b)) out.push([a, b]); }));
  return out;
}

// Gives each class on one day a lane, so any number of overlapping classes sit side by side.
function layout(items) {
  const s = sorted(items);
  s.forEach((c, i) => {
    const used = s.slice(0, i).filter((o) => overlap(o, c)).map((o) => o.lane);
    let l = 0; while (used.includes(l)) l++;
    c.lane = l;
  });
  s.forEach((c) => { c.cols = Math.max(...s.filter((o) => o === c || overlap(o, c)).map((o) => o.lane)) + 1; });
  return s;
}

/* Time grid. The hour range grows to fit your earliest and latest class. */
function timetable() {
  const all = occ(), PX = 48, bad = conflicts().flat().map((c) => c.id + c.day);
  const H0 = Math.min(8, ...all.map((c) => Math.floor(mins(c.start) / 60)));
  const H1 = Math.max(18, ...all.map((c) => Math.ceil(mins(c.end) / 60)));
  const block = (c) => {
    const top = (mins(c.start) - H0 * 60) / 60 * PX, h = Math.max(20, (mins(c.end) - mins(c.start)) / 60 * PX - 2);
    return `<div class="cls ${bad.includes(c.id + c.day) ? 'bad' : ''}" title="${esc(c.name)}" style="top:${top}px;height:${h}px;left:${c.lane * 100 / c.cols}%;width:${100 / c.cols}%">
      <span class="s">${esc(short(c.name))}</span><span class="l">${esc(c.name)}<br>${t12(c.start)}${c.room ? ' · Rm ' + esc(c.room) : ''}</span></div>`;
  };
  const hours = Array.from({ length: H1 - H0 + 1 }, (_, i) => H0 + i);
  return `<div class="card full ttg tt-week"><div class="ttg-head"><span></span>${DAYS.map((d) => `<b>${d}</b>`).join('')}</div>
    <div class="ttg-body" style="height:${(H1 - H0) * PX}px"><div class="hrs">${hours.map((h) => `<span style="top:${(h - H0) * PX}px">${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}</span>`).join('')}</div>
    ${DAYS.map((d) => `<div class="ttg-col">${layout(all.filter((c) => c.day === d)).map(block).join('')}</div>`).join('')}</div></div>`;
}

/* ---------- Phone schedule: one day at a time, drawn to scale (1 hour = 72px) ---------- */
let selDay = DAYS.includes(todayName()) ? todayName() : 'Mon';

function dayView() {
  const PX = 72, all = occ(), bad = conflicts().flat().map((c) => c.id + c.day);
  const now = new Date(), nowMin = now.getHours() * 60 + now.getMinutes(), isToday = selDay === todayName();
  const tabs = DAYS.map((d) => `<button class="dtab ${d === selDay ? 'on' : ''}" data-act="pickDay" data-id="${d}" aria-pressed="${d === selDay}"><b>${d}</b><span>${all.filter((c) => c.day === d).length || '–'}</span>${d === todayName() ? '<i class="tdot" aria-hidden="true"></i>' : ''}</button>`).join('');
  const items = layout(all.filter((c) => c.day === selDay));
  let body;
  if (!items.length) body = empty('No classes on this day. Enjoy the free time.');
  else {
    const H0 = Math.min(8, ...items.map((c) => Math.floor(mins(c.start) / 60)));
    const H1 = Math.max(17, ...items.map((c) => Math.ceil(mins(c.end) / 60)));
    const hours = Array.from({ length: H1 - H0 + 1 }, (_, i) => H0 + i);
    const block = (c) => {
      const top = (mins(c.start) - H0 * 60) / 60 * PX, h = (mins(c.end) - mins(c.start)) / 60 * PX - 3;
      const live = isToday && nowMin >= mins(c.start) && nowMin < mins(c.end);
      return `<div class="dcls ${bad.includes(c.id + c.day) ? 'bad' : ''} ${h < 50 ? 'sm' : ''} ${c.cols > 1 ? 'narrow' : ''} ${live ? 'live' : ''}" style="top:${top}px;height:${h}px;left:calc(${c.lane * 100 / c.cols}% + 2px);width:calc(${100 / c.cols}% - 4px)">
        <b>${esc(c.name)}</b><span>${t12(c.start)} – ${t12(c.end)}</span>${c.room && h >= 50 ? `<span>${tr('Room')} ${esc(c.room)}</span>` : ''}${live ? `<em>${tr('Now')}</em>` : ''}</div>`;
    };
    const first = Math.min(...items.map((c) => mins(c.start))), last = Math.max(...items.map((c) => mins(c.end)));
    body = `<div class="row"><b>${items.length} ${items.length === 1 ? 'class' : 'classes'}</b><span class="muted">${t12(hhmm(first))} – ${t12(hhmm(last))}</span></div>
      <div class="dt-body" data-h0="${H0}" data-px="${PX}" style="height:${(H1 - H0) * PX}px"><div class="dt-hrs">${hours.map((h) => `<span style="top:${(h - H0) * PX}px">${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}</span>`).join('')}</div>
      <div class="dt-col">${items.map(block).join('')}${isToday && nowMin >= H0 * 60 && nowMin <= H1 * 60 ? `<div class="dnow" style="top:${(nowMin - H0 * 60) / 60 * PX}px"></div>` : ''}</div></div>`;
  }
  return `<div class="card full tt-day"><div class="dtabs">${tabs}</div>${body}</div>`;
}
setInterval(() => {   // keep the red "now" line moving without redrawing the page
  const b = $('.dt-body'), n = $('.dnow'); if (!b || !n) return;
  const d = new Date(); n.style.top = ((d.getHours() * 60 + d.getMinutes()) - b.dataset.h0 * 60) / 60 * b.dataset.px + 'px';
}, 30000);

const classFields = (c = {}) => `${field('Class name', `<input name="name" maxlength="60" value="${esc(c.name || '')}" required>`)}
  <fieldset class="days"><legend class="muted">Days</legend>${DAYS.map((d) => `<label class="chk"><input type="checkbox" name="days" value="${d}" ${(c.days || []).includes(d) ? 'checked' : ''}> ${d}</label>`).join('')}</fieldset>
  ${field('Start', `<input name="start" type="time" value="${esc(c.start || '')}" required>`)}${field('End', `<input name="end" type="time" value="${esc(c.end || '')}" required>`)}
  ${field('Room', `<input name="room" maxlength="20" value="${esc(c.room || '')}">`)}`;

const classRow = (c) => edit === c.id
  ? `<form class="item" data-act="saveClass" style="margin:0">${classFields(c)}<button class="btn">Save</button><button type="button" class="btn ghost" data-act="cancelEdit">Cancel</button></form>`
  : `<div class="item"><span>${esc(c.name)}<br><span class="muted">${c.days.map((d) => tr(d)).join(' · ')} · ${t12(c.start)}–${t12(c.end)}${c.room ? ' · ' + tr('Room') + ' ' + esc(c.room) : ''}</span></span>
      <button class="chip" style="flex:none;padding:8px 12px" data-act="editClass" data-id="${c.id}" aria-label="Edit ${esc(c.name)}">Edit</button>
      <button class="x" style="margin-left:0" data-act="delClass" data-id="${c.id}" aria-label="Delete ${esc(c.name)}">×</button></div>`;

// The flashcard box is created once and kept, so React keeps its state when the page redraws.
const fcNode = Object.assign(document.createElement('div'), { id: 'fc' });
fcNode.setAttribute('data-notr', '');   // your own card text is never auto-translated
const countdown = (d) => { const n = dayDiff(d); return n < 0 ? 'Passed' : n === 0 ? 'Today!' : `${n} ${n === 1 ? 'day' : 'days'} left`; };

/* ---------- Flashcards + games (per subject) ---------- */
const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const deckCards = () => S.cards.filter((c) => c.deck === S.activeDeck);
let mode = 'flash', edit = null, quiz = null, match = null;   // edit: 'deck' or a card id

const quizOpts = (card, cards) => shuffle([card.a, ...shuffle([...new Set(cards.filter((c) => c.id !== card.id).map((c) => c.a))].filter((a) => a !== card.a)).slice(0, 3)]);

function quizHtml(cards) {
  if (cards.length < 2) return empty('Add at least 2 cards to this subject to play.');
  if (quiz && quiz.deck !== S.activeDeck) quiz = null;
  const best = S.best['quiz:' + S.activeDeck];
  if (!quiz) return `<p class="muted" style="margin-bottom:10px">Pick the right answer. ${Math.min(10, cards.length)} questions.${best !== undefined ? `<span> Best: ${best}%</span>` : ''}</p><button class="btn" data-act="quizStart">Start quiz</button>`;
  const n = quiz.order.length;
  if (quiz.i >= n) return `<p class="big">${quiz.score} / ${n}</p><p class="muted" style="margin-bottom:10px">${quiz.pct}%${quiz.newBest ? ' · New best!' : ''}</p><button class="btn" data-act="quizStart">Play again</button>`;
  const card = cards.find((c) => c.id === quiz.order[quiz.i]);
  if (!card) { quiz = null; return quizHtml(cards); }      // a card was deleted mid-game
  const done = quiz.picked !== null;
  return `<p class="muted">Question ${quiz.i + 1} of ${n} · Score ${quiz.score}</p><div class="card tint" style="margin:8px 0"><b>${esc(card.q)}</b></div>
    ${quiz.opts.map((o, k) => `<button class="opt ${done ? (o === card.a ? 'ok' : k === quiz.picked ? 'no' : '') : ''}" data-act="quizPick" data-id="${k}" ${done ? 'disabled' : ''}>${esc(o)}</button>`).join('')}
    ${done ? `<button class="btn" data-act="quizNext" style="margin-top:10px">${quiz.i + 1 === n ? 'See results' : 'Next'}</button>` : ''}`;
}

function matchHtml(cards) {
  if (cards.length < 2) return empty('Add at least 2 cards to this subject to play.');
  if (match && (match.deck !== S.activeDeck || !match.ids.every((id) => cards.some((c) => c.id === id)))) match = null;
  const best = S.best['match:' + S.activeDeck];
  if (!match) return `<p class="muted" style="margin-bottom:10px">Connect each question to its answer (${Math.min(6, cards.length)} pairs).${best !== undefined ? `<span> Best: ${best} ${best === 1 ? 'mistake' : 'mistakes'}</span>` : ''}</p><button class="btn" data-act="matchStart">Start matching</button>`;
  if (match.done.length === match.ids.length) return `<p class="big">${match.miss === 0 ? 'Perfect!' : 'Cleared!'}</p><p class="muted" style="margin-bottom:10px">${match.miss} ${match.miss === 1 ? 'mistake' : 'mistakes'}${match.newBest ? ' · New best!' : ''}</p><button class="btn" data-act="matchStart">Play again</button>`;
  const tile = (id, col) => {
    const c = cards.find((x) => x.id === id), key = col + ':' + id, isDone = match.done.includes(id);
    const cls = isDone ? 'ok' : match.bad && match.bad.includes(key) ? 'no' : match.sel && match.sel.col === col && match.sel.id === id ? 'sel' : '';
    return `<button class="opt tile ${cls}" data-act="matchPick" data-id="${id}" data-col="${col}" ${isDone || match.lock ? 'disabled' : ''} aria-pressed="${cls === 'sel'}">${esc(col === 'q' ? c.q : c.a)}</button>`;
  };
  return `<p class="muted">Matched ${match.done.length} of ${match.ids.length} · Mistakes ${match.miss}</p>
    <div class="mt"><div>${match.qs.map((id) => tile(id, 'q')).join('')}</div><div>${match.as.map((id) => tile(id, 'a')).join('')}</div></div>`;
}

function studyLab() {
  const cards = deckCards(), deck = S.decks.find((d) => d.id === S.activeDeck);
  const small = 'style="flex:none;padding:8px 12px"';
  const practice = mode === 'flash' ? (cards.length ? '<div id="fc-slot"></div>' : empty('No cards in this subject yet. Add your first one below.')) : mode === 'quiz' ? quizHtml(cards) : matchHtml(cards);
  return `<div class="card full"><h2>Flashcards &amp; games</h2>
    ${S.decks.length ? `<div class="chips">${S.decks.map((d) => `<button class="chip ${d.id === S.activeDeck ? 'on' : ''}" data-act="pickDeck" data-id="${d.id}" aria-pressed="${d.id === S.activeDeck}">${esc(d.name)}</button>`).join('')}</div>` : ''}
    <form data-act="addDeck">${field('New subject (e.g. Algorithms)', '<input name="name" maxlength="30" required>')}<button class="btn ghost">+ Add subject</button></form>
    ${deck ? `
    <div class="row" style="margin-top:16px"><b>${esc(deck.name)} · ${cards.length} ${cards.length === 1 ? 'card' : 'cards'}</b>
      <span style="display:flex;gap:6px"><button class="chip" ${small} data-act="editDeck">Rename</button><button class="chip" ${small} data-act="delDeck" aria-label="Delete subject ${esc(deck.name)}">Delete subject</button></span></div>
    ${edit === 'deck' ? `<form data-act="saveDeck">${field('Subject name', `<input name="name" maxlength="30" value="${esc(deck.name)}" required>`)}<button class="btn">Save</button><button type="button" class="btn ghost" data-act="cancelEdit">Cancel</button></form>` : ''}
    <div class="chips" style="margin-top:12px">${[['flash', 'Flashcards'], ['quiz', 'Quiz'], ['match', 'Match']].map(([k, l]) => `<button class="chip ${mode === k ? 'on' : ''}" data-act="pickMode" data-id="${k}" aria-pressed="${mode === k}">${l}</button>`).join('')}</div>
    <div style="margin-top:12px">${practice}</div>
    <h3 class="grp">Manage cards</h3>
    ${cards.map((c) => edit === c.id
      ? `<form class="item" data-act="saveCard" style="margin:0">${field('Question', `<input name="q" maxlength="120" value="${esc(c.q)}" required>`)}${field('Answer', `<input name="a" maxlength="200" value="${esc(c.a)}" required>`)}<button class="btn">Save</button><button type="button" class="btn ghost" data-act="cancelEdit">Cancel</button></form>`
      : `<div class="item"><span style="flex:1"><b>${esc(c.q)}</b><br><span class="muted">${esc(c.a)}</span></span><button class="chip" ${small} data-act="editCard" data-id="${c.id}" aria-label="Edit card ${esc(c.q)}">Edit</button><button class="x" style="margin-left:0" data-act="delCard" data-id="${c.id}" aria-label="Delete card ${esc(c.q)}">×</button></div>`).join('')}
    ${cards.length ? '' : empty('Nothing here yet.')}
    <form data-act="addCard">${field('Question', '<input name="q" maxlength="120" required>')}${field('Answer', '<input name="a" maxlength="200" required>')}<button class="btn">+ Add card</button></form>`
    : empty('Add a subject above to start building cards.')}
  </div>`;
}

/* ---------- Views: each returns { title, sub, html, after? } ---------- */
const views = {
  home() {
    const hr = new Date().getHours(), now = hr * 60 + new Date().getMinutes();
    const list = sorted(occ().filter((c) => c.day === todayName()));
    const next = list.find((c) => mins(c.start) > now);
    const left = S.tasks.filter((t) => !t.done).length;
    const remain = S.allowance - spent();
    const pct = S.allowance > 0 ? Math.min(100, Math.max(0, remain / S.allowance * 100)) : 0;
    const nextLine = !list.length ? 'No classes today' : next ? `Next: <b>${esc(next.name)}</b> · ${t12(next.start)}` : 'No more classes today';
    return {
      title: `Good ${hr < 12 ? 'Morning' : hr < 18 ? 'Afternoon' : 'Evening'}, ${S.name}`,
      sub: new Date().toLocaleDateString(loc(), { weekday: 'long', month: 'short', day: 'numeric' }),
      html: `
        <a class="card tint" href="#schedule"><p class="muted">Today’s Schedule</p>
          <p class="big">${list.length} ${list.length === 1 ? 'class' : 'classes'}</p><p class="muted">${nextLine}</p>
          ${list.map((c) => `<div class="item"><span><b>${esc(c.name)}</b><br><span class="muted">${t12(c.start)}–${t12(c.end)}${c.room ? ' · ' + tr('Room') + ' ' + esc(c.room) : ''}</span></span></div>`).join('')}</a>
        <div class="grid2">
          <a class="card" href="#study"><p class="muted">Study Plan</p><p class="big">${left} ${left === 1 ? 'task' : 'tasks'}</p></a>
          <a class="card" href="#personal"><p class="muted">Streak</p><p class="big">${S.streak} ${S.streak === 1 ? 'day' : 'days'}</p></a>
        </div>
        <a class="card" href="#budget"><p class="muted">Budget Remaining</p>
          ${S.allowance > 0
            ? `<p class="big ${remain < 0 ? 'over' : ''}">${money(remain)} <span class="muted">of ${money(S.allowance)}</span></p><div class="bar"><i style="width:${pct}%"></i></div>${remain < 0 ? '<p class="muted over">Over budget this week</p>' : ''}`
            : '<p class="big">Set your budget</p><p class="muted">Tap to add your weekly allowance</p>'}</a>
        <a class="card" href="#personal"><p class="muted">Personal Plan</p>
          <p>${S.habits.filter((h) => h.done).length}/${S.habits.length} habits done today</p></a>`
    };
  },

  schedule() {
    return {
      title: 'Schedule Maker', sub: 'Weekly Timetable',
      html: `
        ${dayView()}
        ${timetable()}
        ${conflicts().map(([a, b]) => `<div class="card warn full"><b>Conflict Warning</b><br>${tr('{a} overlaps with {b} on {d} {t}', { a: esc(a.name), b: esc(b.name), d: tr(a.day), t: t12(a.start) + '–' + t12(a.end) })}</div>`).join('')}
        <div class="card"><h2>All classes</h2>${S.classes.length ? S.classes.map(classRow).join('') : empty('No classes yet. Add your first one below.')}</div>
        <form class="card" data-act="addClass"><h2 style="width:100%">+ Add Class</h2>${classFields()}<button class="btn">Add Class</button></form>`
    };
  },

  study() {
    const open = S.tasks.filter((t) => !t.done), finished = S.tasks.filter((t) => t.done);
    const pct = S.tasks.length ? Math.round(finished.length / S.tasks.length * 100) : 0;
    const dueNow = open.filter((t) => t.due && dayDiff(t.due) <= 0).length;
    const exams = [...S.exams].sort((a, b) => a.date.localeCompare(b.date));
    const upcoming = exams.filter((e) => dayDiff(e.date) >= 0), next = upcoming[0];

    const examRow = (e) => {
      const n = dayDiff(e.date), linked = S.tasks.filter((t) => t.exam === e.id), done = linked.filter((t) => t.done).length;
      return `<div class="item" style="align-items:flex-start"><span style="flex:1"><b>${esc(e.name)}</b><br>
        <span class="muted">${fmtDate(e.date)} · ${linked.length ? `${done}/${linked.length} tasks done` : 'no linked tasks'}</span>
        ${linked.length ? `<div class="bar"><i style="width:${done / linked.length * 100}%"></i></div>` : ''}</span>
        <span class="pill ${n >= 0 && n <= 3 ? 'soon' : ''}">${n < 0 ? 'Passed' : n === 0 ? 'Today' : n + 'd'}</span>
        <button class="x" style="margin-left:0" data-act="delExam" data-id="${e.id}" aria-label="Delete exam ${esc(e.name)}">×</button></div>`;
    };
    const taskRow = (t) => {
      const ex = S.exams.find((e) => e.id === t.exam), n = t.due ? dayDiff(t.due) : null, late = !t.done && n !== null && n < 0;
      const meta = [t.due ? (late ? 'Overdue · ' : '') + fmtDate(t.due) : '', ex ? esc(ex.name) : ''].filter(Boolean).join(' · ');
      return `<div class="item"><label><input type="checkbox" data-act="toggleTask" data-id="${t.id}" ${t.done ? 'checked' : ''}>
        <span><span class="${t.done ? 'done' : ''}">${esc(t.text)}</span>${meta ? `<br><span class="muted ${late ? 'over' : ''}">${meta}</span>` : ''}</span></label>
        <button class="x" data-act="delTask" data-id="${t.id}" aria-label="Delete task ${esc(t.text)}">×</button></div>`;
    };
    const groups = [['Overdue', (t) => t.due && dayDiff(t.due) < 0], ['Today', (t) => t.due && dayDiff(t.due) === 0],
      ['Upcoming', (t) => t.due && dayDiff(t.due) > 0], ['Anytime', (t) => !t.due]];
    const taskHtml = groups.map(([label, f]) => {
      const ts = open.filter(f).sort((a, b) => (a.due || '').localeCompare(b.due || ''));
      return ts.length ? `<h3 class="grp">${label}</h3>${ts.map(taskRow).join('')}` : '';
    }).join('');

    const week = weekDates().map((d) => S.focus[d] || 0), peak = Math.max(60, ...week);
    return {
      title: 'Study Plan', sub: 'Exams, tasks, focus and flashcards',
      html: `
        <div class="card row" style="justify-content:flex-start;gap:16px"><div class="ring" style="--p:${pct}"></div><div><span class="muted">Overall Progress</span><p class="big">${pct}%</p>
          <span class="muted">${finished.length} of ${S.tasks.length} tasks done${dueNow ? ` · ${dueNow} due now` : ''}</span></div></div>

        <div class="card tint"><p class="muted">Next exam</p>${next
          ? `<b>${esc(next.name)}</b><p class="big" style="color:var(--acc)">${countdown(next.date)}</p><p class="muted">${fmtDate(next.date)}</p>`
          : '<p class="big">No exam set</p><p class="muted">Add one below to start a countdown</p>'}</div>

        <div class="card tint"><div class="row"><h2 style="margin:0">Focus timer</h2><span class="pill">${timer.mode === 'focus' ? 'Focus' : 'Break'}</span></div>
          <p class="timer" id="tmr-time">${clock(timer.left)}</p>
          <div class="row" style="justify-content:flex-start"><button class="btn" data-act="timerToggle">${timer.running ? 'Pause' : timer.left < total() ? 'Resume' : 'Start'}</button>
            <button class="btn ghost" data-act="timerReset">Reset</button></div>
          <div class="chips" style="margin-top:10px">${[25, 50].map((p) => `<button class="chip ${timer.preset === p ? 'on' : ''}" data-act="timerPreset" data-id="${p}" aria-pressed="${timer.preset === p}">${p} / ${BREAK[p]} min</button>`).join('')}</div></div>

        <div class="card"><div class="row"><h2 style="margin:0">Focus time</h2><b>${fmtMin(S.focus[today()] || 0)} ${tr('today')}</b></div>
          <div class="wk">${week.map((m, i) => `<div title="${m} min"><i style="height:${Math.max(3, m / peak * 56)}px"></i><span>${tr(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]).charAt(0)}</span></div>`).join('')}</div>
          <p class="muted">${fmtMin(week.reduce((a, b) => a + b, 0))} ${tr('this week')}</p></div>

        <div class="card"><h2>Exams</h2>${exams.map(examRow).join('')}${exams.length ? '' : empty('No exams yet. Add one below.')}
          <form data-act="addExam">${field('Exam name', '<input name="name" maxlength="40" required>')}${field('Date', `<input name="date" type="date" min="${today()}" required>`)}<button class="btn">+ Add exam</button></form></div>

        <div class="card"><h2>Tasks</h2>${taskHtml}${open.length ? '' : empty(S.tasks.length ? 'All done. Nice work!' : 'No tasks yet. Add your first one below.')}
          ${finished.length ? `<h3 class="grp">Completed</h3>${finished.map(taskRow).join('')}<button class="btn ghost" data-act="clearDone" style="margin-top:10px">Clear completed</button>` : ''}
          <form data-act="addTask">${field('New task', '<input name="text" maxlength="80" required>')}${field('Due (optional)', `<input name="due" type="date" min="${today()}">`)}
            ${field('For exam (optional)', `<select name="exam"><option value="">None</option>${upcoming.map((e) => `<option value="${e.id}">${esc(e.name)}</option>`).join('')}</select>`)}<button class="btn">Add</button></form></div>

        ${studyLab()}`,
      after: () => { const slot = $('#fc-slot'); if (slot) { slot.replaceWith(fcNode); window.mountFlashcards(fcNode, deckCards(), S.activeDeck); } }   // hand over to React
    };
  },

  budget() {
    const list = weekExpenses(), total = spent(), colors = ['#6320EE', '#1F88FF', '#E62A8A'];
    const sums = CATS.map((c) => list.filter((e) => e.cat === c).reduce((n, e) => n + +e.amount, 0));
    let from = 0;
    const stops = sums.map((v, i) => { const to = from + (total ? v / total * 100 : 0); const s = `${colors[i]} ${from}% ${to}%`; from = to; return s; });
    const remain = S.allowance - total;
    return {
      title: 'Budget Plan', sub: S.allowance > 0 ? `Weekly Allowance ${money(S.allowance)}` : 'Set your weekly allowance',
      html: `
        <div class="card row" style="gap:16px"><div class="donut" style="background:conic-gradient(${total ? stops.join(',') : 'var(--line) 0 100%'})"></div>
          <div style="flex:1"><p class="muted">Remaining this week</p><p class="big ${remain < 0 ? 'over' : ''}">${money(remain)}</p>${remain < 0 ? '<p class="muted over">Over budget</p>' : ''}
          ${CATS.map((c, i) => `<div class="row" style="font-size:13px"><span><i class="dot" style="background:${colors[i]}"></i>${c}</span><b>${total ? Math.round(sums[i] / total * 100) : 0}%</b></div>`).join('')}</div></div>
        <div class="card"><label class="muted" for="allowance">Weekly allowance (₱)</label><br><input id="allowance" type="number" min="0" step="0.01" value="${S.allowance}" data-chg="allowance"></div>
        <div class="card"><h2>Expenses this week</h2>${list.map((e) => `<div class="item"><span>${esc(e.label)}<br><span class="muted">${esc(tr(e.cat))} · ${esc(e.date)}</span></span><b style="margin-left:auto;font-size:14px">-${money(e.amount)}</b>
          <button class="x" style="margin-left:0" data-act="delExpense" data-id="${e.id}" aria-label="Delete ${esc(e.label)}">×</button></div>`).join('')}
          ${list.length ? '' : empty('No expenses yet this week. Log your first one below.')}
          <form data-act="addExpense">${field('What for?', '<input name="label" maxlength="60" required>')}${field('Amount (₱)', '<input name="amount" type="number" min="0.01" step="0.01" required>')}
          ${field('Category', `<select name="cat">${CATS.map((c) => `<option value="${c}">${c}</option>`).join('')}</select>`)}<button class="btn">+ Add Expense</button></form></div>
        <div class="card tint"><h2>Budget Splitter</h2><b>${esc(S.split.label)}</b>
          <div class="row" style="margin-top:8px;align-items:flex-end">${field('Total rent (₱)', `<input type="number" min="0" step="0.01" value="${S.split.rent}" data-chg="rent">`).replace('<label>', '<label style="flex:1;display:flex;flex-direction:column;gap:4px;font-size:12px">')}
          ${field('People', `<input type="number" min="1" step="1" value="${S.split.people}" data-chg="people">`).replace('<label>', '<label style="flex:1;display:flex;flex-direction:column;gap:4px;font-size:12px">')}</div>
          <p class="big">${money(S.split.rent / S.split.people)} <span class="muted">each (${S.split.people} ${S.split.people === 1 ? 'person' : 'people'})</span></p></div>`
    };
  },

  personal() {
    return {
      title: 'Personal Plan', sub: 'Habits and routines',
      html: `
        <div class="card"><div class="row"><h2>Habit Tracker</h2><b style="color:var(--acc)">Streak ${S.streak} ${S.streak === 1 ? 'day' : 'days'}</b></div>
          ${S.habits.map((h) => `<div class="item"><label><input type="checkbox" data-act="toggleHabit" data-id="${h.id}" ${h.done ? 'checked' : ''}> ${esc(h.name)}</label>
            <button class="x" data-act="delHabit" data-id="${h.id}" aria-label="Delete habit ${esc(h.name)}">×</button></div>`).join('')}
          ${S.habits.length ? '' : empty('No habits yet. Add one below.')}
          <form data-act="addHabit">${field('New habit', '<input name="name" maxlength="40" required>')}<button class="btn">+ Add Habit</button></form></div>
        <div class="card"><h2>Personal Schedule</h2>${S.plans.map((p) => `<div class="item"><b>${esc(p.text)}</b><span class="muted" style="margin-left:auto">${esc(p.when)}</span>
          <button class="x" style="margin-left:0" data-act="delPlan" data-id="${p.id}" aria-label="Delete ${esc(p.text)}">×</button></div>`).join('')}
          ${S.plans.length ? '' : empty('Nothing planned yet. Add laundry, groceries, anything.')}
          <form data-act="addPlan">${field('What?', '<input name="text" maxlength="40" required>')}${field('When?', '<input name="when" maxlength="40" placeholder="e.g. Friday 5 PM" required>')}<button class="btn">Add</button></form></div>`
    };
  },

  profile() {
    const chips = (key, opts) => `<div class="chips">${opts.map((o) => `<button class="chip ${S[key] === o ? 'on' : ''}" data-act="set" data-key="${key}" data-id="${o}" aria-pressed="${S[key] === o}">${o}</button>`).join('')}</div>`;
    const level = 1 + Math.floor(S.streak / 7);
    const left = S.allowance - spent();
    return {
      title: S.fullName, sub: `${S.role ? S.role + ' · ' : ''}${tr('Level')} ${level} ${tr(S.streak >= 7 ? 'Consistent' : 'Getting started')}`,
      html: `
        <div class="card"><h2>Weekly Summary</h2><div class="grid2">
          <div><p class="big">${occ().length}</p><p class="muted">Classes this week</p></div>
          <div><p class="big">${S.allowance > 0 ? money(Math.max(0, left)) : '—'}</p><p class="muted">Under budget</p></div>
          <div><p class="big">${S.tasks.filter((t) => t.done).length}</p><p class="muted">Tasks done</p></div>
          <div><p class="big">${S.streak} ${S.streak === 1 ? 'day' : 'days'}</p><p class="muted">Streak</p></div></div></div>
        <div class="card tint"><b>You’re doing great! Keep it up for finals week.</b></div>
        <div class="card"><h2>Mood Check</h2>${chips('mood', SETTINGS.mood)}</div>
        <div class="card"><h2>Language</h2>${chips('lang', SETTINGS.lang)}</div>
        <div class="card"><div class="item" style="border:0"><label><input type="checkbox" disabled> Offline Mode <span class="muted">(coming soon)</span></label></div>
          <div class="item"><label><input type="checkbox" data-act="flag" data-id="dark" ${S.dark ? 'checked' : ''}> Dark Mode</label></div></div>
        <form class="card" data-act="setProfile"><h2 style="width:100%">Your profile</h2>
          ${field('Nickname', `<input name="name" maxlength="30" value="${esc(S.name)}" required>`)}${field('Full name', `<input name="fullName" maxlength="50" value="${esc(S.fullName)}" required>`)}${field('Role (e.g. BSIT Student)', `<input name="role" maxlength="40" value="${esc(S.role || '')}">`)}
          <button class="btn ghost">Save</button></form>
        <div class="card"><h2>Account</h2><p class="muted" style="margin-bottom:10px">Signed in as ${esc((window.SchedioAuth && window.SchedioAuth.email) || '')}. Your plan syncs to your other devices.</p>
          <div class="chips"><button class="chip" data-signout>Sign out</button></div></div>
        <div class="card"><h2>Your data</h2><p class="muted" style="margin-bottom:10px">Your plan is saved on this device and synced to your account when you’re online.</p>
          <div class="chips"><button class="chip" data-act="exportData">Download backup</button><button class="chip" data-act="resetAll">Reset all data</button></div></div>`
    };
  }
};

/* ---------- Actions: what happens on click / submit / change.
   Return a string to show an error and cancel the change. ---------- */
const actions = {
  addClass(d) {
    const name = clean(d.name, 60), picked = d.days || [], days = DAYS.filter((x) => picked.includes(x));
    if (!name) return 'Give the class a name';
    if (!days.length) return 'Pick at least one day';
    if (!d.start || !d.end || mins(d.end) <= mins(d.start)) return 'End time must be after the start time';
    S.classes.push({ id: uid(), name, days, start: d.start, end: d.end, room: clean(d.room, 20) });
  },
  delClass: (id) => { S.classes = S.classes.filter((c) => c.id !== id); if (edit === id) edit = null; },
  pickDay(id) { if (DAYS.includes(id)) selDay = id; },
  editClass(id) { edit = id; },
  saveClass(d) {
    const c = S.classes.find((x) => x.id === edit), name = clean(d.name, 60), picked = d.days || [], days = DAYS.filter((x) => picked.includes(x));
    if (!c) { edit = null; return; }
    if (!name) return 'Give the class a name';
    if (!days.length) return 'Pick at least one day';
    if (!d.start || !d.end || mins(d.end) <= mins(d.start)) return 'End time must be after the start time';
    Object.assign(c, { name, days, start: d.start, end: d.end, room: clean(d.room, 20) }); edit = null;
  },

  addExam(d) {
    const name = clean(d.name, 40);
    if (!name) return 'Name the exam';
    if (!validDate(d.date)) return 'Pick the exam date';
    if (dayDiff(d.date) < 0) return 'That date has already passed';
    S.exams.push({ id: uid(), name, date: d.date });
  },
  delExam(id) {
    S.exams = S.exams.filter((e) => e.id !== id);
    S.tasks.forEach((t) => { if (t.exam === id) t.exam = ''; });   // tasks stay, just unlinked
  },
  addTask(d) {
    const text = clean(d.text); if (!text) return 'Type a task first';
    S.tasks.push({ id: uid(), text, done: false, due: validDate(d.due) ? d.due : '', exam: S.exams.some((e) => e.id === d.exam) ? d.exam : '' });
  },
  toggleTask(id) { const t = S.tasks.find((t) => t.id === id); if (t) t.done = !t.done; },
  delTask: (id) => { S.tasks = S.tasks.filter((t) => t.id !== id); },
  clearDone: () => { S.tasks = S.tasks.filter((t) => !t.done); },
  /* subjects (decks) */
  addDeck(d) {
    const name = clean(d.name, 30); if (!name) return 'Name the subject';
    if (S.decks.some((x) => x.name.toLowerCase() === name.toLowerCase())) return 'You already have that subject';
    const id = uid(); S.decks.push({ id, name }); S.activeDeck = id; edit = quiz = match = null;
  },
  pickDeck(id) { if (S.decks.some((x) => x.id === id)) { S.activeDeck = id; edit = quiz = match = null; } },
  pickMode(id) { if (['flash', 'quiz', 'match'].includes(id)) mode = id; },
  editDeck() { edit = 'deck'; },
  saveDeck(d) {
    const name = clean(d.name, 30), deck = S.decks.find((x) => x.id === S.activeDeck);
    if (!name || !deck) return 'Name the subject';
    if (S.decks.some((x) => x.id !== deck.id && x.name.toLowerCase() === name.toLowerCase())) return 'You already have that subject';
    deck.name = name; edit = null;
  },
  delDeck() {   // removes the subject and its cards (Undo brings them back)
    const id = S.activeDeck;
    S.decks = S.decks.filter((x) => x.id !== id); S.cards = S.cards.filter((c) => c.deck !== id);
    S.activeDeck = S.decks[0] ? S.decks[0].id : ''; edit = quiz = match = null;
  },
  /* cards: always belong to the selected subject */
  addCard(d) {
    const q = clean(d.q, 120), a = clean(d.a, 200);
    if (!S.activeDeck) return 'Add a subject first';
    if (!q || !a) return 'Fill in both sides of the card';
    S.cards.push({ id: uid(), deck: S.activeDeck, q, a });
  },
  editCard(id) { edit = id; },
  cancelEdit() { edit = null; },
  saveCard(d) {
    const c = S.cards.find((x) => x.id === edit), q = clean(d.q, 120), a = clean(d.a, 200);
    if (!c) { edit = null; return; }
    if (!q || !a) return 'Fill in both sides of the card';
    c.q = q; c.a = a; edit = null;
  },
  delCard(id) { S.cards = S.cards.filter((c) => c.id !== id); if (edit === id) edit = null; },

  /* quiz game */
  quizStart() {
    const cards = deckCards(); if (cards.length < 2) return 'Add at least 2 cards first';
    const order = shuffle(cards.map((c) => c.id)).slice(0, 10);
    quiz = { deck: S.activeDeck, order, i: 0, score: 0, picked: null, opts: quizOpts(cards.find((c) => c.id === order[0]), cards) };
  },
  quizPick(id) {
    if (!quiz || quiz.picked !== null) return;
    const card = deckCards().find((c) => c.id === quiz.order[quiz.i]);
    quiz.picked = +id;
    if (card && quiz.opts[quiz.picked] === card.a) quiz.score++;
  },
  quizNext() {
    if (!quiz) return;
    const cards = deckCards(), n = quiz.order.length;
    quiz.i++; quiz.picked = null;
    if (quiz.i < n) { const c = cards.find((x) => x.id === quiz.order[quiz.i]); quiz.opts = c ? quizOpts(c, cards) : []; return; }
    const k = 'quiz:' + S.activeDeck;
    quiz.pct = Math.round(quiz.score / n * 100);
    quiz.newBest = S.best[k] !== undefined && quiz.pct > S.best[k];
    S.best[k] = Math.max(S.best[k] ?? 0, quiz.pct);
  },

  /* matching game */
  matchStart() {
    const cards = deckCards(); if (cards.length < 2) return 'Add at least 2 cards first';
    const ids = shuffle(cards.map((c) => c.id)).slice(0, 6);
    match = { deck: S.activeDeck, ids, qs: shuffle(ids), as: shuffle(ids), done: [], sel: null, bad: null, lock: false, miss: 0 };
  },
  matchPick(id, el) {
    const col = el.dataset.col;
    if (!match || match.lock || match.done.includes(id)) return;
    if (!match.sel || match.sel.col === col) { match.sel = { col, id }; return; }   // first pick, or change your pick in the same column
    const other = match.sel; match.sel = null;
    if (other.id === id) {                                                          // a pair!
      match.done.push(id);
      if (match.done.length === match.ids.length) {
        const k = 'match:' + S.activeDeck;
        match.newBest = S.best[k] !== undefined && match.miss < S.best[k];
        S.best[k] = Math.min(S.best[k] ?? match.miss, match.miss);
      }
    } else {                                                                        // wrong: flash red, then reset
      match.miss++; match.bad = [col + ':' + id, other.col + ':' + other.id]; match.lock = true;
      setTimeout(() => { if (match) { match.bad = null; match.lock = false; } render(); }, 800);
    }
  },

  timerToggle() {
    if (timer.running) { timer.left = Math.max(0, Math.ceil((timer.end - Date.now()) / 1000)); timer.running = false; }
    else { timer.end = Date.now() + timer.left * 1000; timer.running = true; }
  },
  timerReset() { timer.running = false; timer.left = total(); },
  timerPreset(id) {
    if (timer.running) return 'Pause the timer to change its length';
    timer.preset = +id === 50 ? 50 : 25; timer.mode = 'focus'; timer.left = total();
  },

  addExpense(d) {
    const label = clean(d.label, 60), amount = Math.round(+d.amount * 100) / 100;
    if (!label) return 'What was it for?';
    if (!(amount > 0) || !isFinite(amount)) return 'Enter an amount above ₱0';
    S.expenses.push({ id: uid(), label, amount, cat: CATS.includes(d.cat) ? d.cat : 'Other', date: today() });
  },
  delExpense: (id) => { S.expenses = S.expenses.filter((e) => e.id !== id); },
  toggleHabit(id) {
    const h = S.habits.find((h) => h.id === id); if (!h) return;
    h.done = !h.done;
    const all = S.habits.every((h) => h.done);
    if (all && S.streakDay !== today()) { S.streak++; S.streakDay = today(); }                       // finished today
    if (!all && S.streakDay === today()) { S.streak = Math.max(0, S.streak - 1); S.streakDay = ''; } // undone
  },
  addHabit(d) {
    const name = clean(d.name, 40); if (!name) return 'Name your habit';
    S.habits.push({ id: uid(), name, done: false });
  },
  delHabit: (id) => { S.habits = S.habits.filter((h) => h.id !== id); },
  addPlan(d) {
    const text = clean(d.text, 40), when = clean(d.when, 40); if (!text || !when) return 'Fill in what and when';
    S.plans.push({ id: uid(), text, when });
  },
  delPlan: (id) => { S.plans = S.plans.filter((p) => p.id !== id); },
  setProfile(d) {
    const name = clean(d.name, 30), fullName = clean(d.fullName, 50); if (!name || !fullName) return 'Enter both names';
    S.name = name; S.fullName = fullName; S.role = clean(d.role, 40);
  },
  set(id, el) { const k = el.dataset.key; if (Object.hasOwn(SETTINGS, k) && SETTINGS[k].includes(id)) S[k] = id; }, // whitelist
  flag(id) { if (id === 'dark') S.dark = !S.dark; },
  exportData() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }));
    a.download = 'schedio-backup.json'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  resetAll() { if (confirm('Delete all your Schedio data and start over?')) { S = seed(); edit = quiz = match = null; } }
};
const changes = {   // inputs that save as soon as you edit them
  allowance: (v) => { S.allowance = Math.max(0, +v || 0); },
  rent: (v) => { S.split.rent = Math.max(0, +v || 0); },
  people: (v) => { S.split.people = Math.max(1, Math.floor(+v) || 1); }
};
const MSG = { addClass: 'Class added', saveClass: 'Class updated', delClass: 'Class deleted', addExam: 'Exam added', delExam: 'Exam deleted', addTask: 'Task added', delTask: 'Task deleted',
  clearDone: 'Completed tasks cleared', addDeck: 'Subject added', saveDeck: 'Subject renamed', delDeck: 'Subject deleted', addCard: 'Card added', saveCard: 'Card updated', delCard: 'Card deleted', addExpense: 'Expense added', delExpense: 'Expense deleted', addHabit: 'Habit added',
  delHabit: 'Habit deleted', addPlan: 'Plan added', delPlan: 'Plan deleted', setProfile: 'Profile saved', resetAll: 'Data reset' };

/* ---------- Wiring ---------- */
let current = 'home', undoSnap, toastTimer;

// Redraws the page. Text you were typing in other forms is kept; the form you just submitted is cleared.
function render(submitted) {
  if (S.lang !== getLang()) setLang(S.lang);   // the language lives in your account
  const skip = [].concat(submitted || []);   // forms whose typed text should NOT be carried over
  const drafts = {};
  document.querySelectorAll('#view form[data-act] [name]').forEach((el) => {
    if (el.type !== 'checkbox' && el.value && !skip.includes(el.form.dataset.act)) drafts[el.form.dataset.act + '.' + el.name] = el.value;
  });
  const v = views[current]();
  $('#title').textContent = v.title;
  $('#sub').textContent = v.sub;
  $('#view').innerHTML = v.html;
  document.querySelectorAll('#view form[data-act] [name]').forEach((el) => {
    const d = drafts[el.form.dataset.act + '.' + el.name];
    if (d !== undefined && el.type !== 'checkbox') el.value = d;
  });
  document.title = `${tr(v.title)} — Schedio`;
  document.documentElement.dataset.theme = S.dark ? 'dark' : 'light';
  document.querySelectorAll('.nav a').forEach((a) => {
    const on = a.dataset.view === current || (current === 'personal' && a.dataset.view === 'home' && !matchMedia('(min-width:900px)').matches);
    a.classList.toggle('on', on);
    on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  });
  if (v.after) v.after();
  translateDom(document.body);
  paintTimer();
}

// Pages live in the URL (#home, #budget…), so Back, Forward and refresh all work.
function route() {
  if (!S) return;   // not signed in yet
  const v = location.hash.slice(1);
  current = Object.hasOwn(views, v) ? v : 'home';
  render();
  window.scrollTo(0, 0);
  const el = $('#view'); el.classList.remove('in'); void el.offsetWidth; el.classList.add('in');
}
window.addEventListener('hashchange', route);

const hideToast = () => $('#toast').classList.remove('show');
function showToast(msg, undo, err = !undo) {
  const t = $('#toast');
  t.className = 'toast show' + (err ? ' err' : '');
  t.innerHTML = `${esc(tr(msg))}${undo ? ` <button data-undo>${esc(tr('Undo'))}</button>` : ''}`;
  clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, 5000);
}

const SKIP = { editCard: ['saveCard'], editDeck: ['saveDeck'], editClass: ['saveClass'], cancelEdit: ['saveCard', 'saveDeck', 'saveClass'], pickDeck: ['addCard', 'saveCard', 'saveDeck'] };
function run(fn, name) {
  const before = JSON.stringify(S);
  const err = fn();
  if (typeof err === 'string') { S = JSON.parse(before); return showToast(err, false); }   // invalid: keep the form as typed
  save(); render(SKIP[name] || name);
  if (MSG[name]) { undoSnap = before; showToast(MSG[name], true); }                         // valid changes can be undone
}
const formData = (f) => {
  const fd = new FormData(f), o = {};
  for (const k of new Set(fd.keys())) o[k] = k === 'days' ? fd.getAll(k) : fd.get(k);
  return o;
};

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-signout]')) return window.SchedioAuth && window.SchedioAuth.signOut();
  if (e.target.closest('[data-undo]')) { S = JSON.parse(undoSnap); edit = quiz = match = null; save(); render(); return hideToast(); }
  if (e.target.closest('#themeBtn')) return run(() => actions.flag('dark'));
  const act = e.target.closest('button[data-act]');
  if (act && Object.hasOwn(actions, act.dataset.act)) run(() => actions[act.dataset.act](act.dataset.id, act), act.dataset.act);
});
document.addEventListener('change', (e) => {
  const el = e.target, name = el.dataset.act;
  if (el.type === 'checkbox' && name && Object.hasOwn(actions, name)) run(() => actions[name](el.dataset.id, el), name);
  if (el.dataset.chg && Object.hasOwn(changes, el.dataset.chg)) run(() => changes[el.dataset.chg](el.value));
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = e.target.dataset.act;
  if (!Object.hasOwn(actions, name)) return;
  run(() => actions[name](formData(e.target)), name);
  document.querySelector(`form[data-act="${name}"] input:not([type=checkbox])`)?.focus();   // ready for the next entry
});

/* ---------- Start: sync.js calls these after sign-in ---------- */
window.Schedio = {
  boot(userKey, data) { KEY = userKey; S = hydrate(data); rollover(); route(); },                          // show the app for this account
  apply(data) { S = hydrate(data); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} render(); }, // newer data arrived from another device
  stop() { S = null; },                                                                                     // signed out
  get state() { return S; }
};
