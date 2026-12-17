/* MINDVERSE — core: state, i18n, audio, dom helpers, router, fx */
export const SAVE_KEY = 'mindverse.save.v1';

const DEFAULT_STATE = {
  v: 1,
  lang: 'ar',
  sound: true,
  music: true,
  coins: 0,
  progress: {},          // puzzleId -> {stars, solvedAt, attempts}
  evidence: [],          // collected clue ids
  stats: { solved: 0, hints: 0, wrong: 0, timeMs: 0 },
  introSeen: false
};

export const S = structuredClone(DEFAULT_STATE);

export function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data && typeof data === 'object') {
      Object.assign(S, DEFAULT_STATE, data);
      S.progress = data.progress || {};
      S.evidence = Array.isArray(data.evidence) ? data.evidence : [];
      S.stats = Object.assign({}, DEFAULT_STATE.stats, data.stats || {});
    }
  } catch (e) { console.warn('save load failed', e); }
}

let saveTimer = 0;
export function saveState() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); }
    catch (e) { console.warn('save failed', e); }
  }, 120);
}

export function resetState() {
  Object.assign(S, structuredClone(DEFAULT_STATE));
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
}

/* ---------------- i18n ---------------- */
const STR = {
  appTag:      { ar: 'عالم من الألغاز', en: 'A world of puzzles' },
  tagline:     { ar: 'لا تثق بأول إجابة تخطر ببالك.', en: 'Do not trust your first answer.' },
  continue:    { ar: 'أكمل من حيث توقفت', en: 'Continue' },
  worlds:      { ar: 'العوالم', en: 'Worlds' },
  world1:      { ar: 'مدينة الغموض', en: 'City of Mystery' },
  world1desc:  { ar: 'قضايا وأدلة ورسائل سرّية. تعلّم أن تنظر مرتين.', en: 'Cases, evidence, secret notes. Learn to look twice.' },
  world2:      { ar: 'مملكة المنطق', en: 'Kingdom of Logic' },
  world2desc:  { ar: 'تسلسلات واستنتاجات. قريبًا.', en: 'Sequences and deduction. Soon.' },
  world3:      { ar: 'متاهة العيون', en: 'Labyrinth of Eyes' },
  world3desc:  { ar: 'إدراك وتفاصيل لا يلاحظها الجميع. قريبًا.', en: 'Perception and detail. Soon.' },
  soon:        { ar: 'قريبًا', en: 'Soon' },
  locked:      { ar: 'مقفل', en: 'Locked' },
  puzzles:     { ar: 'ألغاز', en: 'puzzles' },
  back:        { ar: 'رجوع', en: 'Back' },
  hint:        { ar: 'تلميح', en: 'Hint' },
  hints:       { ar: 'التلميحات', en: 'Hints' },
  hintNote:    { ar: 'التلميح يقلّل النجوم التي تحصل عليها، ولا يمنعك من الحل.', en: 'A hint lowers the stars you earn. It never blocks you.' },
  showHint:    { ar: 'اكشف التلميح', en: 'Reveal hint' },
  noMoreHints: { ar: 'لا مزيد من التلميحات', en: 'No more hints' },
  check:       { ar: 'تحقّق', en: 'Check' },
  clear:       { ar: 'مسح', en: 'Clear' },
  close:       { ar: 'إغلاق', en: 'Close' },
  solved:      { ar: 'صحيح', en: 'Solved' },
  notYet:      { ar: 'لسه', en: 'Not yet' },
  tryAgain:    { ar: 'حاول مرة أخرى', en: 'Try again' },
  next:        { ar: 'اللغز التالي', en: 'Next puzzle' },
  backToMap:   { ar: 'خريطة العالم', en: 'World map' },
  starsEarned: { ar: 'نجوم', en: 'stars' },
  coinsEarned: { ar: 'عملة', en: 'coins' },
  explanation:{ ar: 'التفسير', en: 'Explanation' },
  evidenceAdd: { ar: 'أُضيف إلى ملف القضية', en: 'Added to the case file' },
  caseFile:    { ar: 'ملف القضية', en: 'Case file' },
  caseEmpty:   { ar: 'لا أدلة بعد. حُل الألغاز لتجمعها.', en: 'No evidence yet. Solve puzzles to collect it.' },
  settings:    { ar: 'الإعدادات', en: 'Settings' },
  sound:       { ar: 'الصوت', en: 'Sound' },
  soundDesc:   { ar: 'مؤثرات اللمس والنجاح', en: 'Tap and success effects' },
  music:       { ar: 'الموسيقى الخلفية', en: 'Ambient music' },
  musicDesc:   { ar: 'نغمة هادئة مستمرة', en: 'A quiet continuous pad' },
  language:    { ar: 'اللغة', en: 'Language' },
  resetBtn:    { ar: 'مسح التقدم', en: 'Erase progress' },
  resetDesc:   { ar: 'يمسح النجوم والعملات والأدلة', en: 'Clears stars, coins and evidence' },
  resetAsk:    { ar: 'هتمسح كل تقدمك؟ مفيش رجوع.', en: 'Erase all progress? This cannot be undone.' },
  cancel:      { ar: 'إلغاء', en: 'Cancel' },
  erase:       { ar: 'امسح', en: 'Erase' },
  stats:       { ar: 'إحصائيات', en: 'Stats' },
  statSolved:  { ar: 'ألغاز محلولة', en: 'Puzzles solved' },
  statStars:   { ar: 'نجوم', en: 'Stars' },
  statHints:   { ar: 'تلميحات مستخدمة', en: 'Hints used' },
  intro:       { ar: 'وصلت رسالة مجهولة: عشرة عوالم فقدت أسرارها. ابدأ من الأرشيف، وستعرف الباقي.', en: 'An anonymous note arrived: ten worlds have lost their secrets. Start at the archive.' },
  start:       { ar: 'ابدأ التحقيق', en: 'Begin' },
  sceneOf:     { ar: 'مشهد', en: 'Scene' },
  of:          { ar: 'من', en: 'of' },
  offline:     { ar: 'اللعبة تعمل بدون إنترنت بعد أول تحميل.', en: 'Works offline after the first load.' },
  installHint: { ar: 'أضفها لشاشتك الرئيسية من قائمة المتصفح.', en: 'Add it to your home screen from the browser menu.' },
  wrongAnswer: { ar: 'الإجابة مش صح. راجع الأدلة.', en: 'Not the right answer. Re-check the clues.' },
  perfect:     { ar: 'حل كامل بدون تلميحات', en: 'Solved with no hints' },
  chapterEnd:  { ar: 'نهاية العالم الأول', en: 'End of the first world' },
  chapterBody: { ar: 'أغلقت ملف الأرشيف. لكن الورقة التي وجدتها في آخر غرفة تحمل رقمًا آخر… العالم التالي لم يُفتح بعد.', en: 'The archive case is closed. But the page in the last room carries another number. The next world is not open yet.' },
  soundOn:     { ar: 'الصوت شغال', en: 'Sound on' },
  soundOff:    { ar: 'الصوت مقفول', en: 'Sound off' },
  clueLabel:   { ar: 'الأدلة', en: 'Clues' },
  attempts:    { ar: 'محاولات', en: 'attempts' }
};

export function t(key) {
  const row = STR[key];
  if (!row) return key;
  return row[S.lang] || row.ar;
}

export function L(obj) {
  if (obj == null) return '';
  if (typeof obj === 'string') return obj;
  return obj[S.lang] || obj.ar || obj.en || '';
}

/* ---------------- dom helpers ---------------- */
export function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k === 'text') node.textContent = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(node.style, v);
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'dataset') Object.assign(node.dataset, v);
    else node.setAttribute(k, v);
  }
  const list = Array.isArray(children) ? children : [children];
  for (const c of list) {
    if (c == null || c === false) continue;
    node.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  return node;
}

export const $ = (sel, root = document) => root.querySelector(sel);

export function svg(path, opts = {}) {
  const ns = 'http://www.w3.org/2000/svg';
  const s = document.createElementNS(ns, 'svg');
  s.setAttribute('viewBox', opts.viewBox || '0 0 24 24');
  s.setAttribute('fill', 'none');
  s.setAttribute('stroke', 'currentColor');
  s.setAttribute('stroke-width', '1.8');
  s.setAttribute('stroke-linecap', 'round');
  s.setAttribute('stroke-linejoin', 'round');
  s.innerHTML = path;
  if (opts.size) { s.setAttribute('width', opts.size); s.setAttribute('height', opts.size); }
  if (opts.class) s.setAttribute('class', opts.class);
  return s;
}

export const ICON = {
  back: '<path d="M15 5l-7 7 7 7"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  star: '<path d="M12 3.6l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 17l-5.2 2.7 1-5.8L3.5 9.8l5.9-.9z"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.5.4.8 1 .8 1.6V16h5.4v-.5c0-.6.3-1.2.8-1.6A6 6 0 0012 3z"/>',
  coin: '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10.5h4a1.8 1.8 0 010 3.6h-4"/>',
  arrow: '<path d="M5 12h13M12 5l7 7-7 7"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  folder: '<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  chevUp: '<path d="M6 15l6-6 6 6"/>',
  chevDown: '<path d="M6 9l6 6 6-6"/>'
};

/* ---------------- audio (WebAudio synth, no files) ---------------- */
const Audio = {
  ctx: null,
  master: null,
  padGain: null,
  padNodes: [],
  ready: false,

  init() {
    if (this.ctx) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    try {
      this.ctx = new Ctx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.5;
      this.master.connect(this.ctx.destination);
      this.ready = true;
      if (S.music) this.startPad();
    } catch (e) { console.warn('audio init failed', e); }
  },

  resume() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },

  tone({ freq = 440, dur = 0.14, type = 'sine', gain = 0.22, at = 0, glide = 0 }) {
    if (!this.ready || !S.sound) return;
    const t0 = this.ctx.currentTime + at;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (glide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, glide), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(this.master);
    osc.start(t0); osc.stop(t0 + dur + 0.03);
  },

  noise({ dur = 0.18, gain = 0.1, at = 0, hp = 800 }) {
    if (!this.ready || !S.sound) return;
    const t0 = this.ctx.currentTime + at;
    const len = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = this.ctx.createBufferSource(); src.buffer = buf;
    const f = this.ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp;
    const g = this.ctx.createGain(); g.gain.value = gain;
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(t0);
  },

  play(name) {
    if (!S.sound) return;
    this.resume();
    switch (name) {
      case 'tap': this.tone({ freq: 520, dur: 0.06, type: 'triangle', gain: 0.14 }); break;
      case 'select': this.tone({ freq: 700, dur: 0.07, type: 'triangle', gain: 0.13 }); break;
      case 'ok':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone({ freq: f, dur: 0.22, type: 'sine', gain: 0.2, at: i * 0.075 }));
        break;
      case 'bad':
        this.tone({ freq: 220, dur: 0.22, type: 'sawtooth', gain: 0.12, glide: 110 });
        this.noise({ dur: 0.12, gain: 0.05, hp: 300 });
        break;
      case 'hint': this.tone({ freq: 880, dur: 0.16, type: 'sine', gain: 0.16, glide: 1320 }); break;
      case 'star': this.tone({ freq: 1174.7, dur: 0.2, type: 'triangle', gain: 0.16 }); break;
      case 'unlock':
        this.tone({ freq: 392, dur: 0.3, type: 'triangle', gain: 0.16 });
        this.tone({ freq: 587.3, dur: 0.4, type: 'sine', gain: 0.14, at: 0.1 });
        this.noise({ dur: 0.3, gain: 0.05, hp: 1500 });
        break;
      case 'tick': this.tone({ freq: 1200, dur: 0.03, type: 'square', gain: 0.05 }); break;
      case 'rotate': this.tone({ freq: 420, dur: 0.08, type: 'triangle', gain: 0.1, glide: 560 }); break;
      default: break;
    }
  },

  startPad() {
    if (!this.ready || this.padNodes.length) return;
    const ctx = this.ctx;
    this.padGain = ctx.createGain();
    this.padGain.gain.value = 0.0;
    this.padGain.connect(this.master);
    const freqs = [110, 164.81, 220, 277.18];
    freqs.forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = i % 2 ? 'sine' : 'triangle';
      o.frequency.value = f;
      const g = ctx.createGain(); g.gain.value = 0.055 / (i + 1);
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.05 + i * 0.017;
      const lg = ctx.createGain(); lg.gain.value = 0.02;
      lfo.connect(lg); lg.connect(g.gain);
      o.connect(g); g.connect(this.padGain);
      o.start(); lfo.start();
      this.padNodes.push(o, lfo);
    });
    this.padGain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 4);
  },

  stopPad() {
    if (!this.padGain) return;
    const now = this.ctx.currentTime;
    this.padGain.gain.cancelScheduledValues(now);
    this.padGain.gain.linearRampToValueAtTime(0, now + 0.6);
    const nodes = this.padNodes.slice();
    this.padNodes = [];
    const g = this.padGain; this.padGain = null;
    setTimeout(() => { nodes.forEach(n => { try { n.stop(); } catch (e) {} }); try { g.disconnect(); } catch (e) {} }, 800);
  },

  syncMusic() {
    this.init();
    if (!this.ready) return;
    if (S.music && S.sound) this.startPad(); else this.stopPad();
  }
};

export const audio = Audio;

/* ---------------- ambient fx canvas ---------------- */
export const fx = {
  canvas: null, ctx: null, parts: [], raf: 0, w: 0, h: 0, dpr: 1,
  init() {
    this.canvas = document.getElementById('fx');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
    for (let i = 0; i < 46; i++) this.parts.push(this.spawn(true));
    this.loop();
  },
  resize() {
    if (!this.canvas) return;
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.w = this.canvas.clientWidth; this.h = this.canvas.clientHeight;
    this.canvas.width = Math.floor(this.w * this.dpr);
    this.canvas.height = Math.floor(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  },
  spawn(initial = false) {
    return {
      x: Math.random() * this.w,
      y: initial ? Math.random() * this.h : this.h + 10,
      r: Math.random() * 1.9 + 0.5,
      vy: -(Math.random() * 0.22 + 0.06),
      vx: (Math.random() - 0.5) * 0.12,
      a: Math.random() * 0.5 + 0.12,
      hue: Math.random() < 0.7 ? 258 : 190
    };
  },
  loop() {
    const c = this.ctx;
    if (!c) return;
    c.clearRect(0, 0, this.w, this.h);
    for (const p of this.parts) {
      p.x += p.vx; p.y += p.vy;
      if (p.y < -12) Object.assign(p, this.spawn());
      c.beginPath();
      c.fillStyle = `hsla(${p.hue}, 90%, 72%, ${p.a})`;
      c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      c.fill();
    }
    this.raf = requestAnimationFrame(() => this.loop());
  },
  burst(x, y, color = '#ffc857', count = 26) {
    const c = this.ctx; if (!c) return;
    const ps = [];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const sp = Math.random() * 3.4 + 1.4;
      ps.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 0.6, life: 1, color });
    }
    const step = () => {
      let alive = false;
      for (const p of ps) {
        if (p.life <= 0) continue;
        alive = true;
        p.x += p.vx; p.y += p.vy; p.vy += 0.07; p.vx *= 0.985; p.life -= 0.022;
        c.beginPath();
        c.globalAlpha = Math.max(0, p.life);
        c.fillStyle = p.color;
        c.arc(p.x, p.y, 2.4 * p.life + 0.6, 0, Math.PI * 2);
        c.fill();
        c.globalAlpha = 1;
      }
      if (alive) requestAnimationFrame(step);
    };
    step();
  }
};

/* ---------------- toast ---------------- */
let toastTimer = 0;
export function toast(msg, ms = 2400) {
  let node = document.querySelector('.toast');
  if (!node) { node = el('div', { class: 'toast' }); document.body.append(node); }
  node.textContent = msg;
  requestAnimationFrame(() => node.classList.add('show'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove('show'), ms);
}

/* ---------------- router ---------------- */
const routes = new Map();
let current = null;
let currentName = null;
let busy = false;

export function register(name, fn) { routes.set(name, fn); }

export function go(name, params = {}, opts = {}) {
  if (busy || !routes.has(name)) return;
  busy = true;
  const app = document.getElementById('app');
  const old = app.querySelector('.stage .screen');
  const build = () => {
    app.innerHTML = '';
    const stage = el('div', { class: 'stage' });
    const node = routes.get(name)(params) || el('div');
    node.classList.add('screen');
    stage.append(node);
    app.append(stage);
    current = node; currentName = name;
    if (typeof opts.after === 'function') opts.after(node);
    setTimeout(() => { busy = false; }, 60);
  };
  if (old && !opts.instant) {
    old.classList.add('out');
    setTimeout(build, 130);
  } else build();
}

export function currentRoute() { return currentName; }

/* keep viewport height stable on mobile browsers */
export function setVh() {
  const vh = window.innerHeight;
  document.documentElement.style.setProperty('--vh', `${vh}px`);
}
window.addEventListener('resize', setVh);
window.addEventListener('orientationchange', () => setTimeout(setVh, 120));
