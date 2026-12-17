/* MINDVERSE — app shell: worlds, home, map, settings, case file, boot */
import { el, t, L, S, loadState, saveState, resetState, register, go, audio, fx, svg, ICON, toast, setVh } from './core.js';
import { puzzleScreen, resultScreen } from './engine2.js';
import { P1_5 } from './content-a2.js';
import { P6_10 } from './content-b.js';

export const WORLDS = [
  {
    id: 'mystery',
    name: { ar: 'مدينة الغموض', en: 'City of Mystery' },
    desc: { ar: 'قضايا وأدلة ورسائل سرّية. تعلّم أن تنظر مرتين.', en: 'Cases, evidence and coded notes. Learn to look twice.' },
    open: true,
    color: '#7c4dff',
    icon: '<path d="M12 3l7 4v6c0 4.2-3 7.4-7 8.6C8 20.4 5 17.2 5 13V7z" fill="none" stroke="#b9a6ff" stroke-width="1.7"/><circle cx="12" cy="12" r="2.4" fill="none" stroke="#7ce7ff" stroke-width="1.7"/><path d="M12 14.4V18" stroke="#7ce7ff" stroke-width="1.7" stroke-linecap="round"/>',
    puzzles: [...P1_5, ...P6_10]
  },
  {
    id: 'logic',
    name: { ar: 'مملكة المنطق', en: 'Kingdom of Logic' },
    desc: { ar: 'تسلسلات واستنتاجات وألغاز رياضية. قريبًا.', en: 'Sequences, deduction and number puzzles. Soon.' },
    open: false,
    color: '#35e0ff',
    icon: '<path d="M5 17h14M7 17V9l5-5 5 5v8" fill="none" stroke="#8fd8ff" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="12" r="1.6" fill="#8fd8ff"/>',
    puzzles: []
  },
  {
    id: 'eyes',
    name: { ar: 'متاهة العيون', en: 'Labyrinth of Eyes' },
    desc: { ar: 'إدراك وتفاصيل لا يلاحظها الجميع. قريبًا.', en: 'Perception and the details nobody notices. Soon.' },
    open: false,
    color: '#ffc857',
    icon: '<ellipse cx="12" cy="12" rx="8" ry="5" fill="none" stroke="#ffd479" stroke-width="1.7"/><circle cx="12" cy="12" r="2.2" fill="#ffd479"/>',
    puzzles: []
  }
];

const worldById = id => WORLDS.find(w => w.id === id);

export function isSolved(id) { return !!(S.progress[id] && S.progress[id].stars); }
export function isUnlocked(world, i) { return i === 0 || isSolved(world.puzzles[i - 1].id); }
export function totalStars() {
  return Object.values(S.progress).reduce((a, p) => a + (p.stars || 0), 0);
}
export function nextPuzzle() {
  const w = WORLDS[0];
  const i = w.puzzles.findIndex(p => !isSolved(p.id));
  if (i === -1) return { world: w, index: w.puzzles.length - 1, done: true };
  return { world: w, index: i, done: false };
}

/* ---------------- home ---------------- */
function homeScreen() {
  const screen = el('div', { class: 'screen' });
  const np = nextPuzzle();

  const mark = el('div', { class: 'brand' }, [
    el('div', { class: 'mark', html: `<svg viewBox="0 0 100 100"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a184ff"/><stop offset="1" stop-color="#35e0ff"/></linearGradient></defs><circle cx="50" cy="50" r="34" fill="none" stroke="url(#g1)" stroke-width="1.6" stroke-dasharray="4 9" opacity=".8"/><path d="M27 70 L50 24 L73 70 M38 57 L62 57" fill="none" stroke="url(#g1)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>` }),
    el('div', { class: 'word', text: 'MINDVERSE' }),
    el('div', { class: 'tag', text: t('tagline') })
  ]);

  const hud = el('div', { class: 'hud-row' }, [
    el('div', { class: 'hud-pill' }, [svg(ICON.star, { viewBox: '0 0 24 24', size: 16 }), el('span', { class: 'num', text: String(totalStars()) }), el('span', { text: t('statStars') })]),
    el('div', { class: 'hud-pill' }, [svg(ICON.coin, { viewBox: '0 0 24 24', size: 16 }), el('span', { class: 'num', text: String(S.coins) }), el('span', { text: t('coinsEarned') })])
  ]);

  const world = np.world;
  const pz = world.puzzles[np.index];
  const cont = el('button', { class: 'continue-card' }, [
    el('div', { class: 'row' }, [
      el('div', { class: 'w-orb', text: '◆' }),
      el('div', { class: 'meta' }, [
        el('b', { text: np.done ? t('chapterEnd') : L(pz.title) }),
        el('span', { text: `${L(world.name)} · ${t('sceneOf')} ${np.index + 1} ${t('of')} ${world.puzzles.length}` })
      ]),
      el('div', { class: 'go', html: `<svg class="flip" viewBox="0 0 24 24">${ICON.arrow}</svg>` })
    ])
  ]);
  cont.addEventListener('click', () => {
    audio.play('tap');
    if (np.done) { go('world', { worldId: world.id }); return; }
    go('puzzle', { worldId: world.id, index: np.index });
  });

  const list = el('div', { class: 'world-list' });
  WORLDS.forEach(w => {
    const solved = w.puzzles.filter(p => isSolved(p.id)).length;
    const pct = w.puzzles.length ? Math.round((solved / w.puzzles.length) * 100) : 0;
    const card = el('button', { class: `world-card ${w.open ? 'open' : 'locked'}` }, [
      el('div', { class: 'art', html: `<svg viewBox="0 0 24 24">${w.icon}</svg>` }),
      el('div', { class: 'body' }, [
        el('b', { text: L(w.name) }),
        el('p', { text: L(w.desc) }),
        w.open ? el('div', { class: 'prog' }, [
          el('div', { class: 'bar' }, [el('i', { style: { width: `${pct}%` } })]),
          el('span', { text: `${solved}/${w.puzzles.length}` })
        ]) : el('div', { class: 'badge-soon', text: t('soon') })
      ])
    ]);
    card.addEventListener('click', () => {
      audio.play('tap');
      if (w.open) go('world', { worldId: w.id });
      else toast(t('soon'), 1500);
    });
    list.append(card);
  });

  const footer = el('div', { class: 'hud-row', style: { marginTop: '4px' } }, [
    el('button', { class: 'hud-pill', style: { flex: '1' }, text: t('caseFile') }),
    el('button', { class: 'hud-pill', style: { flex: '1' }, text: t('settings') })
  ]);
  footer.children[0].addEventListener('click', () => { audio.play('tap'); go('case'); });
  footer.children[1].addEventListener('click', () => { audio.play('tap'); go('settings'); });

  screen.append(el('div', { class: 'scroll home-wrap' }, [mark, hud, cont, el('div', { class: 'section-title' }, [el('b', { text: t('worlds') }), el('span', { text: String(WORLDS.length) })]), list, footer]));
  return screen;
}

/* ---------------- world map ---------------- */
function worldScreen({ worldId }) {
  const world = worldById(worldId);
  const screen = el('div', { class: 'screen' });
  const back = el('button', { class: 'icon-btn', html: `<svg class="flip" viewBox="0 0 24 24">${ICON.back}</svg>` });
  back.addEventListener('click', () => { audio.play('tap'); go('home'); });

  const solved = world.puzzles.filter(p => isSolved(p.id)).length;
  const head = el('div', { class: 'topbar' }, [
    back,
    el('div', { class: 'title' }, [
      el('div', { text: L(world.name) }),
      el('div', { style: { fontSize: '11.5px', color: 'var(--muted)', fontWeight: '500' }, text: `${solved}/${world.puzzles.length}` })
    ]),
    el('div', { style: { width: '42px' } })
  ]);

  const map = el('div', { class: 'map-path' });
  world.puzzles.forEach((pz, i) => {
    const unlocked = isUnlocked(world, i);
    const done = isSolved(pz.id);
    const isNext = unlocked && !done;
    const node = el('button', { class: `node ${done ? 'done' : ''} ${isNext ? 'next' : ''} ${unlocked ? '' : 'locked'}` }, [
      el('div', { class: 'num', text: done ? '✓' : String(i + 1) }),
      el('div', { class: 'txt' }, [
        el('b', { text: L(pz.title) }),
        el('span', { text: `${t('sceneOf')} ${i + 1} · ${['', 'مبتدئ', 'سهل', 'متوسط', 'صعب', 'عبقري'][pz.difficulty] || ''}`.trim() })
      ]),
      unlocked ? starsMini(done ? S.progress[pz.id].stars : 0) : el('div', { class: 'lockicon', html: `<svg viewBox="0 0 24 24">${ICON.lock}</svg>` })
    ]);
    node.addEventListener('click', () => {
      audio.play('tap');
      if (!unlocked) { toast(t('locked'), 1400); return; }
      go('puzzle', { worldId: world.id, index: i });
    });
    map.append(node);
  });

  screen.append(head, el('div', { class: 'map-wrap' }, [map]));
  return screen;
}

function starsMini(n) {
  const w = el('div', { class: 'stars' });
  for (let i = 0; i < 3; i++) {
    const s = svg(ICON.star, { viewBox: '0 0 24 24' });
    s.setAttribute('fill', i < n ? '#ffc857' : 'rgba(255,255,255,.14)');
    s.setAttribute('stroke', 'none');
    w.append(s);
  }
  return w;
}

/* ---------------- settings ---------------- */
function settingsScreen() {
  const screen = el('div', { class: 'screen' });
  const back = el('button', { class: 'icon-btn', html: `<svg class="flip" viewBox="0 0 24 24">${ICON.back}</svg>` });
  back.addEventListener('click', () => { audio.play('tap'); go('home'); });
  screen.append(el('div', { class: 'topbar' }, [back, el('div', { class: 'title', text: t('settings') }), el('div', { style: { width: '42px' } })]));

  const body = el('div', { class: 'scroll' });

  const soundSwitch = el('button', { class: `switch ${S.sound ? 'on' : ''}` });
  soundSwitch.addEventListener('click', () => {
    S.sound = !S.sound;
    soundSwitch.classList.toggle('on', S.sound);
    saveState(); audio.syncMusic(); audio.play('tap');
  });
  const musicSwitch = el('button', { class: `switch ${S.music ? 'on' : ''}` });
  musicSwitch.addEventListener('click', () => {
    S.music = !S.music;
    musicSwitch.classList.toggle('on', S.music);
    saveState(); audio.syncMusic(); audio.play('tap');
  });

  const langSeg = el('div', { class: 'seg' });
  [['ar', 'العربية'], ['en', 'English']].forEach(([code, label]) => {
    const b = el('button', { class: S.lang === code ? 'on' : '', text: label });
    b.addEventListener('click', () => {
      S.lang = code; saveState(); applyDir(); audio.play('tap'); go('settings', {}, { instant: true });
    });
    langSeg.append(b);
  });

  body.append(
    el('div', { class: 'list-row' }, [el('div', { class: 'grow' }, [el('b', { text: t('sound') }), el('span', { text: t('soundDesc') })]), soundSwitch]),
    el('div', { class: 'list-row' }, [el('div', { class: 'grow' }, [el('b', { text: t('music') }), el('span', { text: t('musicDesc') })]), musicSwitch]),
    el('div', { class: 'list-row' }, [el('div', { class: 'grow' }, [el('b', { text: t('language') }), el('span', { text: 'العربية / English' })]), langSeg]),
    el('div', { class: 'list-row' }, [el('div', { class: 'grow' }, [el('b', { text: t('offline') }), el('span', { text: t('installHint') })])])
  );

  const reset = el('button', { class: 'btn ghost', style: { marginTop: '16px', color: '#ff8d9c', borderColor: 'rgba(255,93,115,.35)' }, text: t('resetBtn') });
  reset.addEventListener('click', () => {
    const bg = el('div', { class: 'sheet-bg' });
    const sheet = el('div', { class: 'sheet' }, [
      el('h3', { text: t('resetBtn') }),
      el('div', { class: 'sub', text: t('resetAsk') })
    ]);
    const row = el('div', { class: 'actions' });
    const no = el('button', { class: 'btn ghost', text: t('cancel') });
    no.addEventListener('click', () => bg.remove());
    const yes = el('button', { class: 'btn', style: { background: 'linear-gradient(180deg,#ff6b7a,#d63a52)' }, text: t('erase') });
    yes.addEventListener('click', () => {
      resetState(); saveState(); bg.remove(); audio.play('bad');
      toast(t('resetDesc'), 1600); go('home', {}, { instant: true });
    });
    row.append(yes, no);
    sheet.append(row);
    bg.append(sheet);
    document.body.append(bg);
  });
  body.append(reset);
  screen.append(body);
  return screen;
}

/* ---------------- case file ---------------- */
function caseScreen() {
  const screen = el('div', { class: 'screen' });
  const back = el('button', { class: 'icon-btn', html: `<svg class="flip" viewBox="0 0 24 24">${ICON.back}</svg>` });
  back.addEventListener('click', () => { audio.play('tap'); go('home'); });
  screen.append(el('div', { class: 'topbar' }, [back, el('div', { class: 'title', text: t('caseFile') }), el('div', { style: { width: '42px' } })]));

  const body = el('div', { class: 'scroll' });
  const world = WORLDS[0];
  const items = S.evidence.map(id => world.puzzles.find(p => p.id === id)).filter(Boolean);

  body.append(el('div', { class: 'hud-row', style: { marginBottom: '14px' } }, [
    el('div', { class: 'hud-pill' }, [el('span', { class: 'num', text: String(S.stats.solved) }), el('span', { text: t('statSolved') })]),
    el('div', { class: 'hud-pill' }, [el('span', { class: 'num', text: String(totalStars()) }), el('span', { text: t('statStars') })]),
    el('div', { class: 'hud-pill' }, [el('span', { class: 'num', text: String(S.stats.hints) }), el('span', { text: t('statHints') })])
  ]));

  if (!items.length) body.append(el('div', { class: 'empty', text: t('caseEmpty') }));
  items.forEach((p, i) => {
    body.append(el('div', { class: 'case-item' }, [
      el('b', { text: `${t('sceneOf')} ${world.puzzles.indexOf(p) + 1} · ${L(p.title)}` }),
      el('p', { text: L(p.evidence) })
    ]));
  });
  screen.append(body);
  return screen;
}

/* ---------------- boot ---------------- */
function applyDir() {
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
}

function boot() {
  loadState();
  applyDir();
  setVh();
  fx.init();
  document.body.addEventListener('pointerdown', () => audio.resume(), { once: true });

  register('home', homeScreen);
  register('world', worldScreen);
  register('settings', settingsScreen);
  register('case', caseScreen);
  register('puzzle', ({ worldId, index }) => {
    const world = worldById(worldId);
    const pz = world.puzzles[index];
    return puzzleScreen(pz, {
      world,
      index,
      onExit: () => go('world', { worldId })
    });
  });
  register('result', (params) => resultScreen(params, {
    next: () => go('puzzle', { worldId: params.world.id, index: params.index + 1 }),
    onMap: () => go('world', { worldId: params.world.id })
  }));

  go('home', {}, { instant: true });
  if (!S.introSeen) setTimeout(showBriefing, 1200);
  const bootEl = document.getElementById('boot');
  setTimeout(() => { bootEl && bootEl.classList.add('gone'); setTimeout(() => bootEl && bootEl.remove(), 600); }, 900);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw2.js',{scope:'play.html',updateViaCache:'none'}).catch(() => {}));
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) saveState(); });
}

boot();

function showBriefing() {
  const bg = el('div', { class: 'sheet-bg' });
  const sheet = el('div', { class: 'sheet' });
  const start = el('button', { class: 'btn gold', text: t('start') });
  start.addEventListener('click', () => {
    S.introSeen = true; saveState(); audio.play('unlock'); bg.remove();
  });
  sheet.append(
    el('h3', { text: L({ ar: 'الملف رقم ٠١', en: 'Case file 01' }) }),
    el('div', { class: 'sub', text: L({ ar: 'مدينة الغموض', en: 'City of Mystery' }) }),
    el('p', { style: { fontSize: '14px', lineHeight: '1.85', marginBottom: '16px', color: '#dbe3ff' }, text: t('intro') }),
    el('p', { style: { fontSize: '12.5px', lineHeight: '1.7', marginBottom: '16px', color: 'var(--muted)' }, text: L({ ar: 'عشر ألغاز في العالم الأول. كل لغز له حل واحد بس، وثلاث تلميحات لو وقفت.', en: 'Ten puzzles in the first world. Each has exactly one answer, and three hints if you get stuck.' }) }),
    start
  );
  bg.append(sheet);
  document.body.append(bg);
}
