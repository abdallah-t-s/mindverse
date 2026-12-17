/* Puzzle type: visual observation — find the one that differs */
import { el, L, t, audio, svg } from './core.js';

function windowSVG(mirror) {
  const dir = mirror ? -1 : 1;
  const shadow = `
    <g opacity="0.62" transform="translate(${30 + dir * 9},0) rotate(${dir * 9} 30 66)">
      <ellipse cx="30" cy="33" rx="5.6" ry="6.8" fill="#05070f"/>
      <path d="M24.4 40.5 q5.6 -3.2 11.2 0 l2.4 21.5 q-8 3 -16 0 z" fill="#05070f"/>
    </g>`;
  return `
  <defs>
    <linearGradient id="wg${mirror ? 'b' : 'a'}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b3f86" stop-opacity="0.85"/>
      <stop offset="1" stop-color="#0b1230" stop-opacity="0.95"/>
    </linearGradient>
  </defs>
  <rect x="3" y="3" width="54" height="74" rx="4" fill="#0b0f22" stroke="#3d4a86" stroke-width="1.6"/>
  <rect x="8" y="8" width="44" height="64" rx="2" fill="url(#wg${mirror ? 'b' : 'a'})"/>
  <circle cx="${mirror ? 17 : 43}" cy="18" r="7.5" fill="#dfe8ff" opacity="0.20"/>
  ${shadow}
  <path d="M8 8h44M8 40h44M30 8v64" stroke="#3d4a86" stroke-width="1.6" fill="none"/>
  <rect x="3" y="3" width="54" height="74" rx="4" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="0.8"/>`;
}

export const visual = {
  id: 'visual',
  auto: true,
  mount(root, pz, ctx) {
    const d = pz.data;
    const cols = d.cols || 3;
    const rows = d.rows || 3;
    const total = cols * rows;
    const wrap = el('div', { class: 'pz' });
    const grid = el('div', { class: 'wgrid', style: { gridTemplateColumns: `repeat(${cols},1fr)` } });
    const cells = [];
    for (let i = 0; i < total; i++) {
      const cell = el('button', { class: 'wcell', 'aria-label': `${i + 1}`, html: `<svg viewBox="0 0 60 80">${windowSVG(i === d.odd)}</svg>` });
      cell.addEventListener('click', () => {
        audio.play('select');
        cells.forEach(c => c.classList.remove('sel'));
        cell.classList.add('sel');
        if (i === d.odd) {
          cell.style.boxShadow = '0 0 0 2px var(--ok), 0 0 26px rgba(61,220,151,.6)';
          ctx.solve();
        } else {
          cell.classList.add('bad');
          setTimeout(() => cell.classList.remove('bad'), 700);
          ctx.fail();
        }
      });
      cells.push(cell);
      grid.append(cell);
    }
    wrap.append(grid, el('div', { class: 'pz-hint', text: L({ ar: 'اضغط على النافذة المختلفة.', en: 'Tap the window that does not match.' }) }));
    root.append(wrap);
    return { reset() { cells.forEach(c => { c.classList.remove('sel', 'bad'); c.style.boxShadow = ''; }); } };
  }
};

/* Puzzle type: assignment — match people to slots */
export const assign = {
  id: 'assign',
  mount(root, pz, ctx) {
    const d = pz.data;
    const state = {};                       // personId -> slotId
    const wrap = el('div', { class: 'pz' });
    const rows = [];

    const render = () => {
      rows.length = 0;
      const list = el('div', { class: 'pz', style: { gap: '8px' } });
      d.people.forEach(person => {
        const slotRow = el('div', { class: 'slots' });
        d.slots.forEach(slot => {
          const taken = Object.entries(state).some(([pid, sid]) => sid === slot.id && pid !== person.id);
          const chip = el('button', {
            class: `slot ${slot.color || ''} ${state[person.id] === slot.id ? 'on' : ''} ${taken ? 'taken' : ''}`,
            text: L(slot.label || slot.name)
          });
          chip.addEventListener('click', () => {
            if (state[person.id] === slot.id) { delete state[person.id]; audio.play('tap'); render(); return; }
            state[person.id] = slot.id;
            audio.play('select');
            render();
          });
          slotRow.append(chip);
        });
        list.append(el('div', { class: 'assign-row' }, [
          el('div', { class: 'who' }, [
            el('div', { class: 'av', text: person.avatar || L(person.name).slice(0, 1) }),
            el('b', { text: L(person.name) })
          ]),
          slotRow
        ]));
      });
      wrap.querySelectorAll('.assign-list').forEach(n => n.remove());
      const box = el('div', { class: 'assign-list pz', style: { gap: '8px' } }, [list]);
      wrap.insertBefore(box, wrap.firstChild);
    };

    if (d.clues && d.clues.length) {
      const clues = el('div', { class: 'clue-box' }, [
        el('b', { text: L({ ar: 'الأدلة', en: 'Clues' }) }),
        el('ul', {}, d.clues.map(c => el('li', { text: L(c) })))
      ]);
      wrap.append(clues);
    }
    wrap.append(el('div', { class: 'assign-list pz', style: { gap: '8px' } }));
    root.append(wrap);
    render();

    return {
      submit() {
        const ids = Object.keys(state);
        if (ids.length !== d.people.length) { ctx.fail(L({ ar: 'كل شخص لازم ياخد خانة.', en: 'Assign everyone first.' })); return false; }
        const ok = d.people.every(p => state[p.id] === d.solution[p.id]);
        if (ok) { ctx.solve(); return true; }
        ctx.fail(); return false;
      },
      reset() { Object.keys(state).forEach(k => delete state[k]); render(); }
    };
  }
};

/* Puzzle type: numeric lock / code entry */
export const lock = {
  id: 'lock',
  mount(root, pz, ctx) {
    const d = pz.data;
    const len = d.length || 3;
    let value = '';
    const wrap = el('div', { class: 'pz' });

    if (d.clues && d.clues.length) {
      const clues = el('div', { class: 'pz', style: { gap: '7px' } });
      d.clues.forEach(c => {
        const dots = [];
        for (let i = 0; i < c.exact; i++) dots.push(el('i', { class: 'exact' }));
        for (let i = 0; i < c.wrongPlace; i++) dots.push(el('i', { class: 'near' }));
        for (let i = 0; i < len - c.exact - c.wrongPlace; i++) dots.push(el('i', { class: 'none' }));
        clues.append(el('div', { class: 'mm-clue' }, [
          el('div', { class: 'digits' }, c.digits.split('').map(x => el('span', { text: x }))),
          el('div', { class: 'dots' }, dots),
          el('div', { class: 'lbl', text: c.note ? L(c.note) : L({ ar: `${c.exact} في مكانه · ${c.wrongPlace} في المكان الخطأ`, en: `${c.exact} right place · ${c.wrongPlace} wrong place` }) })
        ]));
      });
      wrap.append(clues);
    }

    const display = el('div', { class: 'lock-display' });
    const renderDisplay = () => {
      display.innerHTML = '';
      for (let i = 0; i < len; i++) {
        const ch = value[i] || '';
        const cls = `cell ${ch ? 'filled' : ''} ${i === value.length ? 'cur' : ''}`;
        display.append(el('div', { class: cls, text: ch }));
      }
    };
    renderDisplay();

    const submit = () => {
      if (value.length !== len) { ctx.fail(L({ ar: 'أكمل الأرقام الأول.', en: 'Enter all digits first.' })); return false; }
      if (value === d.answer) { ctx.solve(); return true; }
      display.classList.add('shake');
      setTimeout(() => display.classList.remove('shake'), 420);
      ctx.fail(); value = ''; renderDisplay(); return false;
    };

    const keypad = el('div', { class: 'keypad' });
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'];
    keys.forEach(k => {
      const b = el('button', { class: k === 'C' || k === '⌫' ? 'wide' : '', text: k });
      b.addEventListener('click', () => {
        audio.play('tap');
        if (k === 'C') value = '';
        else if (k === '⌫') value = value.slice(0, -1);
        else if (value.length < len) value += k;
        renderDisplay();
        if (value.length === len && d.autoCheck !== false) setTimeout(submit, 260);
      });
      keypad.append(b);
    });

    wrap.append(display, keypad);
    root.append(wrap);

    return { submit, reset() { value = ''; renderDisplay(); } };
  }
};
