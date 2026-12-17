/* Puzzle types: contradiction, order, wordhunt, final */
import { el, L, audio } from './core.js';

/* ---------- contradiction: exactly one statement is false ---------- */
export const contradiction = {
  id: 'contradiction',
  mount(root, pz, ctx) {
    const d = pz.data;
    let picked = null;
    const wrap = el('div', { class: 'pz' });

    if (d.facts) {
      wrap.append(el('div', { class: 'fact', html: d.facts.map(f => L(f)).join('<br>') }));
    }

    const list = el('div', { class: 'pz', style: { gap: '8px' } });
    const rows = [];
    d.statements.forEach(s => {
      const row = el('button', { class: 'stmt' }, [
        el('div', { class: 'who', text: s.avatar || L(s.name).slice(0, 1) }),
        el('div', { class: 'say' }, [el('b', { text: L(s.name) }), L(s.text)])
      ]);
      row.addEventListener('click', () => {
        audio.play('select');
        picked = s.id;
        rows.forEach(r => r.classList.remove('sel'));
        row.classList.add('sel');
      });
      rows.push(row);
      list.append(row);
    });
    wrap.append(list);
    root.append(wrap);

    return {
      submit() {
        if (!picked) { ctx.fail(L({ ar: 'اختار الشخص اللي كلامه غلط.', en: 'Pick the person whose statement is false.' })); return false; }
        if (picked === d.liar) { ctx.solve(); return true; }
        ctx.fail(); return false;
      },
      reset() { picked = null; rows.forEach(r => r.classList.remove('sel')); }
    };
  }
};

/* ---------- order: arrange people in the right order ---------- */
export const order = {
  id: 'order',
  mount(root, pz, ctx) {
    const d = pz.data;
    let order = d.people.map(p => p.id);
    if (d.start) order = d.start.slice();
    const wrap = el('div', { class: 'pz' });
    const list = el('div', { class: 'order-list' });

    const nameOf = id => L(d.people.find(p => p.id === id).name);

    const render = () => {
      list.innerHTML = '';
      order.forEach((id, i) => {
        const up = el('button', { html: '<svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg>' });
        const down = el('button', { html: '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>' });
        up.addEventListener('click', () => { if (i === 0) return; audio.play('tap'); [order[i - 1], order[i]] = [order[i], order[i - 1]]; render(); });
        down.addEventListener('click', () => { if (i === order.length - 1) return; audio.play('tap'); [order[i + 1], order[i]] = [order[i], order[i + 1]]; render(); });
        list.append(el('div', { class: 'order-item' }, [
          el('div', { class: 'pos', text: i + 1 }),
          el('div', { class: 'nm', text: nameOf(id) }),
          el('div', { class: 'mv' }, [up, down])
        ]));
      });
    };

    if (d.clues && d.clues.length) {
      wrap.append(el('div', { class: 'clue-box' }, [
        el('b', { text: L({ ar: 'الأدلة', en: 'Clues' }) }),
        el('ul', {}, d.clues.map(c => el('li', { text: L(c) })))
      ]));
    }
    render();
    wrap.append(list, el('div', { class: 'pz-hint', text: L({ ar: 'رتّب من الأول (فوق) إلى الأخير (تحت).', en: 'Arrange from first (top) to last (bottom).' }) }));
    root.append(wrap);

    return {
      submit() {
        const ok = d.solution.every((id, i) => order[i] === id);
        if (ok) { ctx.solve(); return true; }
        list.classList.add('shake');
        setTimeout(() => list.classList.remove('shake'), 420);
        ctx.fail(); return false;
      },
      reset() { order = (d.start || d.people.map(p => p.id)).slice(); render(); }
    };
  }
};

/* ---------- wordhunt: tap adjacent letters to spell the hidden word ---------- */
export const wordhunt = {
  id: 'wordhunt',
  mount(root, pz, ctx) {
    const d = pz.data;
    const rows = d.rows, cols = d.cols;
    let path = [];
    const wrap = el('div', { class: 'pz' });
    const found = el('div', { class: 'found-word' });
    const grid = el('div', { class: 'wordgrid', style: { gridTemplateColumns: `repeat(${cols}, 1fr)`, width: '100%', maxWidth: `${cols * 64}px` } });
    const cells = [];

    const renderFound = () => {
      found.innerHTML = '';
      path.forEach(i => found.append(el('span', { text: d.grid[i] })));
    };

    const adjacent = (a, b) => {
      const ax = a % cols, ay = Math.floor(a / cols);
      const bx = b % cols, by = Math.floor(b / cols);
      return Math.abs(ax - bx) <= 1 && Math.abs(ay - by) <= 1 && a !== b;
    };

    const resetPath = () => { path = []; cells.forEach(c => c.classList.remove('sel', 'bad')); renderFound(); };

    const submit = () => {
      const word = path.map(i => d.grid[i]).join('');
      if (word === d.word) { ctx.solve(); return true; }
      cells.forEach(c => c.classList.add('bad'));
      setTimeout(() => { cells.forEach(c => c.classList.remove('bad')); resetPath(); }, 700);
      ctx.fail(); return false;
    };

    d.grid.forEach((ch, i) => {
      const b = el('button', { text: ch });
      b.addEventListener('click', () => {
        if (path.includes(i)) {
          if (path[path.length - 1] === i) { path.pop(); audio.play('tap'); b.classList.remove('sel'); renderFound(); }
          return;
        }
        if (path.length && !adjacent(path[path.length - 1], i)) {
          audio.play('bad');
          b.classList.add('bad');
          setTimeout(() => b.classList.remove('bad'), 320);
          return;
        }
        audio.play('select');
        path.push(i);
        b.classList.add('sel');
        renderFound();
        if (path.length === d.word.length) setTimeout(submit, 260);
      });
      cells.push(b);
      grid.append(b);
    });

    renderFound();
    wrap.append(found, grid, el('div', { class: 'pz-hint', text: L({ ar: 'الحروف لازم تكون متجاورة. اضغط على الحرف نفسه مرة أخرى لتمسحه.', en: 'Letters must touch. Tap a letter again to remove it.' }) }));
    root.append(wrap);
    return { submit, reset: resetPath };
  }
};

/* ---------- final: the last door, opened with everything you collected ---------- */
export const finale = {
  id: 'final',
  mount(root, pz, ctx) {
    const d = pz.data;
    const len = d.length || 4;
    let value = '';
    const wrap = el('div', { class: 'pz' });

    if (typeof ctx.evidence === 'function') {
      const ev = ctx.evidence();
      if (ev && ev.length) {
        const box = el('div', { class: 'clue-box' }, [
          el('b', { text: L({ ar: 'من ملف القضية', en: 'From the case file' }) }),
          el('ul', {}, ev.slice(0, 5).map(e => el('li', { text: e })).concat(ev.length > 5 ? [el('li', { text: `+${ev.length - 5}`, style: { opacity: '.6' } })] : []))
        ]);
        wrap.append(box);
      }
    }

    const display = el('div', { class: 'lock-display' });
    const renderDisplay = () => {
      display.innerHTML = '';
      for (let i = 0; i < len; i++) {
        display.append(el('div', { class: `cell ${value[i] ? 'filled' : ''} ${i === value.length ? 'cur' : ''}`, text: value[i] || '' }));
      }
    };

    const submit = () => {
      if (value.length !== len) { ctx.fail(L({ ar: 'أكمل الأرقام الأول.', en: 'Enter all digits first.' })); return false; }
      if (value === d.answer) { ctx.solve(); return true; }
      display.classList.add('shake');
      setTimeout(() => display.classList.remove('shake'), 420);
      ctx.fail(); value = ''; renderDisplay(); return false;
    };

    const keypad = el('div', { class: 'keypad' });
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].forEach(k => {
      const b = el('button', { class: k === 'C' || k === '⌫' ? 'wide' : '', text: k });
      b.addEventListener('click', () => {
        audio.play('tap');
        if (k === 'C') value = '';
        else if (k === '⌫') value = value.slice(0, -1);
        else if (value.length < len) value += k;
        renderDisplay();
        if (value.length === len) setTimeout(submit, 260);
      });
      keypad.append(b);
    });

    renderDisplay();
    wrap.append(display, keypad);
    root.append(wrap);
    return { submit, reset() { value = ''; renderDisplay(); } };
  }
};
