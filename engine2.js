/* MINDVERSE — puzzle engine: screens, hints, stars, evidence, type registry */
import { el, t, L, S, saveState, audio, toast, go, svg, ICON, fx } from './core.js';
import { visual, assign, lock } from './types-a2.js';
import { cipher, pipes, memory } from './types-b.js';
import { contradiction, order, wordhunt, finale } from './types-c.js';

export const TYPES = { visual, assign, lock, cipher, pipes, memory, contradiction, order, wordhunt, final: finale };

const stars = n => {
  const wrap = el('div', { class: 'stars' });
  for (let i = 0; i < 3; i++) {
    const s = svg(ICON.star, { viewBox: '0 0 24 24' });
    s.setAttribute('fill', i < n ? '#ffc857' : 'rgba(255,255,255,.13)');
    s.setAttribute('stroke', i < n ? 'none' : 'rgba(255,255,255,.18)');
    s.setAttribute('stroke-width', '1.4');
    wrap.append(s);
  }
  return wrap;
};

function diffDots(n) {
  const d = el('div', { class: 'diff' });
  for (let i = 0; i < 5; i++) d.append(el('i', { class: i < n ? 'on' : '' }));
  return d;
}

function topBar(pz, onBack) {
  const back = el('button', { class: 'icon-btn', 'aria-label': t('back'), html: `<svg class="flip" viewBox="0 0 24 24">${ICON.back}</svg>` });
  back.addEventListener('click', () => { audio.play('tap'); onBack(); });
  return el('div', { class: 'puzzle-top' }, [
    back,
    el('div', { class: 'mid' }, [el('b', { text: L(pz.title) }), diffDots(pz.difficulty)]),
    el('div', { style: { width: '42px' } })
  ]);
}

export function puzzleData(pz) {
  const v = pz.data && pz.data.variants;
  if (!v) return pz.data || {};
  return Object.assign({}, pz.data, v[S.lang] || v.ar || {});
}

/* ---------------- hint sheet ---------------- */
function openHints(pz, used, onChange) {
  const bg = el('div', { class: 'sheet-bg' });
  const sheet = el('div', { class: 'sheet' });
  const close = () => { bg.remove(); };
  bg.addEventListener('click', e => { if (e.target === bg) close(); });

  const list = el('div');
  const render = () => {
    list.innerHTML = '';
    pz.hints.forEach((h, i) => {
      if (i < used) list.append(el('div', { class: 'hint-item' }, [el('div', { class: 'n', text: i + 1 }), el('div', { text: L(h) })]));
      else if (i === used) {
        const b = el('button', { class: 'btn ghost', style: { minHeight: '46px', fontSize: '14px' }, text: `${t('showHint')} ${i + 1}` });
        b.addEventListener('click', () => { audio.play('hint'); onChange(used + 1); render(); });
        list.append(b);
      } else list.append(el('div', { class: 'hint-item locked' }, [el('div', { class: 'n', text: i + 1 }), el('div', { text: '••••••' })]));
    });
    if (used >= pz.hints.length) list.append(el('div', { class: 'pz-hint', text: t('noMoreHints') }));
  };
  render();

  const done = el('button', { class: 'btn', style: { marginTop: '10px' }, text: t('close') });
  done.addEventListener('click', close);

  sheet.append(el('h3', { text: t('hints') }), el('div', { class: 'sub', text: t('hintNote') }), list, done);
  bg.append(sheet);
  document.body.append(bg);
}

/* ---------------- puzzle screen ---------------- */
export function puzzleScreen(pz, { world, index, onExit }) {
  const state = { hints: 0, wrong: 0, solved: false, startedAt: Date.now() };
  const screen = el('div', { class: 'screen' });
  const data = puzzleData(pz);

  const hintBtn = el('button', { class: 'icon-btn hint-btn', 'aria-label': t('hint'), html: `<svg viewBox="0 0 24 24">${ICON.bulb}</svg>` });
  const top = topBar(pz, onExit);
  top.append(hintBtn);

  const scene = el('div', { class: 'scene' }, [
    el('div', { class: 'story', text: L(pz.story) }),
    el('div', { class: 'prompt', text: L(pz.prompt) })
  ]);

  const play = el('div', { class: 'play' });
  const actions = el('div', { class: 'actions' });

  const ctx = {
    solve: () => onSolved(),
    fail: (msg) => {
      state.wrong++;
      S.stats.wrong++;
      audio.play('bad');
      toast(msg || t('wrongAnswer'), 1800);
      const target = screen.querySelector('.scene');
      target.classList.add('shake');
      setTimeout(() => target.classList.remove('shake'), 420);
      saveState();
    },
    evidence: () => S.evidence.map(id => {
      const p = (world.puzzles || []).find(x => x.id === id);
      return p ? L(p.evidence) : null;
    }).filter(Boolean)
  };

  const mountData = { ...pz, data };
  const type = TYPES[pz.type];
  let handle = null;

  const actionsRow = () => {
    actions.innerHTML = '';
    if (!type) return;
    if (!type.auto) {
      const check = el('button', { class: 'btn', text: t('check') });
      check.addEventListener('click', () => { audio.play('tap'); handle && handle.submit && handle.submit(); });
      const reset = el('button', { class: 'btn ghost', style: { flex: '0 0 42%' }, text: t('clear') });
      reset.addEventListener('click', () => { audio.play('tap'); handle && handle.reset && handle.reset(); });
      actions.append(check, reset);
    }
  };

  if (type) {
    handle = type.mount(play, mountData, ctx);
  } else {
    play.append(el('div', { class: 'empty', text: 'Puzzle type not found: ' + pz.type }));
  }
  actionsRow();

  hintBtn.addEventListener('click', () => {
    audio.play('tap');
    openHints(pz, state.hints, n => { state.hints = n; S.stats.hints++; saveState(); });
  });

  function onSolved() {
    if (state.solved) return;
    state.solved = true;
    audio.play('ok');
    const r = screen.getBoundingClientRect();
    fx.burst(r.width / 2, r.height * 0.42, '#ffc857', 34);
    setTimeout(() => {
      const earned = state.hints > 0 || state.wrong >= 3 ? (state.hints > 1 || state.wrong >= 5 ? 1 : 2) : 3;
      const prev = S.progress[pz.id] || { stars: 0 };
      const best = Math.max(prev.stars || 0, earned);
      S.progress[pz.id] = { stars: best, solvedAt: Date.now(), attempts: state.wrong, hints: state.hints };
      if (!S.evidence.includes(pz.id)) S.evidence.push(pz.id);
      S.coins += earned * 10;
      S.stats.solved = Object.keys(S.progress).length;
      saveState();
      go('result', { pz, world, index, stars: earned, hints: state.hints, wrong: state.wrong, timeMs: Date.now() - state.startedAt });
    }, 620);
  }

  screen.append(top, scene, play, actions);
  return screen;
}

/* ---------------- result screen ---------------- */
export function resultScreen({ pz, world, index, stars: n, hints, wrong, timeMs }, { next, onMap }) {
  const screen = el('div', { class: 'screen' });
  const isLast = index >= world.puzzles.length - 1;

  const glow = el('div', { class: 'glow', html: `<svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" fill="none" stroke="#ffc857" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>` });
  const starRow = stars(n);
  starRow.className = 'stars';
  starRow.querySelectorAll('svg').forEach((s, i) => {
    s.style.animationDelay = `${i * 0.13}s`;
    s.style.opacity = '0';
    s.style.transform = 'scale(.6)';
  });

  const body = el('div', { class: 'result' }, [
    glow,
    el('h2', { text: t('solved') }),
    starRow,
    el('div', { class: 'reward' }, [
      svg(ICON.coin, { viewBox: '0 0 24 24', size: 18 }),
      `+${n * 10} ${t('coinsEarned')}`
    ]),
    el('div', { class: 'evidence-chip', text: L(pz.evidence) }),
    el('div', { class: 'explain' }, [
      el('b', { style: { display: 'block', marginBottom: '6px', fontSize: '12.5px', color: 'var(--cyan)' }, text: t('explanation') }),
      L(pz.explain)
    ])
  ]);

  const acts = el('div', { class: 'actions', style: { flexDirection: 'column' } });
  if (!isLast) {
    const nb = el('button', { class: 'btn', text: t('next') });
    nb.addEventListener('click', () => { audio.play('tap'); next(); });
    acts.append(nb);
  }
  const mb = el('button', { class: 'btn ghost', text: isLast ? t('chapterEnd') : t('backToMap') });
  mb.addEventListener('click', () => { audio.play('tap'); onMap(); });
  acts.append(mb);

  if (isLast) {
    body.append(el('div', { class: 'explain', style: { marginTop: '2px' } }, [
      el('b', { style: { display: 'block', marginBottom: '6px', fontSize: '12.5px', color: 'var(--gold)' }, text: t('chapterEnd') }),
      t('chapterBody')
    ]));
  }

  screen.append(el('div', { class: 'scroll' }, [body]), acts);
  setTimeout(() => audio.play('star'), 320);
  return screen;
}
