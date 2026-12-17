/* Puzzle types: cipher, pipes, memory */
import { el, L, audio } from './core.js';

/* ---------- cipher: decode a letter grid with row/col pairs ---------- */
export const cipher = {
  id: 'cipher',
  mount(root, pz, ctx) {
    const d = pz.data;
    const grid = d.grid;
    const answer = d.answer;
    let typed = '';
    const wrap = el('div', { class: 'pz' });

    if (d.legend) wrap.append(el('div', { class: 'fact', text: L(d.legend) }));

    const strip = el('div', { class: 'code-strip' }, d.code.map(c => el('div', { class: 'pair', text: c })));
    const slots = el('div', { class: 'answer-slots' });

    const renderSlots = () => {
      slots.innerHTML = '';
      for (let i = 0; i < answer.length; i++) {
        slots.append(el('div', { class: `as ${typed[i] ? 'f' : ''}`, text: typed[i] || '' }));
      }
    };

    const cgrid = el('div', { class: 'cgrid' });
    grid.forEach((letter, i) => {
      const row = Math.floor(i / 3) + 1, col = (i % 3) + 1;
      const b = el('button', { text: letter, 'data-idx': `${row}${col}` });
      b.addEventListener('click', () => {
        if (typed.length >= answer.length) return;
        audio.play('tap');
        typed += letter;
        renderSlots();
        if (typed.length === answer.length) setTimeout(() => submit(), 280);
      });
      cgrid.append(b);
    });

    const submit = () => {
      if (typed.length < answer.length) { ctx.fail(L({ ar: 'الكلمة لسه ناقصة.', en: 'The word is not complete yet.' })); return false; }
      if (typed === answer) { ctx.solve(); return true; }
      slots.classList.add('shake');
      setTimeout(() => slots.classList.remove('shake'), 420);
      ctx.fail(); typed = ''; renderSlots(); return false;
    };

    renderSlots();
    wrap.append(strip, slots, cgrid);
    root.append(wrap);
    return { submit, reset() { typed = ''; renderSlots(); } };
  }
};

/* ---------- pipes: rotate tiles until the circuit connects ---------- */
const BASE = {
  h: ['W', 'E'],
  v: ['N', 'S'],
  ne: ['N', 'E'],
  es: ['E', 'S'],
  sw: ['S', 'W'],
  wn: ['W', 'N']
};
const CW = { N: 'E', E: 'S', S: 'W', W: 'N' };

function sidesOf(tile) {
  let s = BASE[tile.t].slice();
  for (let i = 0; i < (tile.r % 4); i++) s = s.map(x => CW[x]);
  return s;
}

function tileSVG(sides, live) {
  const col = live ? '#35e0ff' : '#5b6aa8';
  const glow = live ? 'filter="url(#glow)"' : '';
  const line = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="7" stroke-linecap="round" ${glow}/>`;
  let g = '';
  if (sides.includes('N')) g += line(30, 30, 30, 0);
  if (sides.includes('S')) g += line(30, 30, 30, 60);
  if (sides.includes('E')) g += line(30, 30, 60, 30);
  if (sides.includes('W')) g += line(30, 30, 0, 30);
  g += `<circle cx="30" cy="30" r="6" fill="${col}" ${glow}/>`;
  return `<defs><filter id="glow"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${g}`;
}

export const pipes = {
  id: 'pipes',
  auto: true,
  mount(root, pz, ctx) {
    const d = pz.data;
    const n = d.size;
    const tiles = d.tiles.map(t => ({ t: t.t, r: t.r || 0 }));
    const wrap = el('div', { class: 'pz' });
    const grid = el('div', {
      class: 'pipes',
      style: { gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`, width: '100%', maxWidth: '340px' }
    });
    const cells = [];
    let solved = false;

    const connected = () => {
      const key = (x, y) => `${x},${y}`;
      const startKey = key(d.start.x, d.start.y);
      const seen = new Set([startKey]);
      const stack = [[d.start.x, d.start.y]];
      const dirs = { N: [0, -1, 'S'], S: [0, 1, 'N'], E: [1, 0, 'W'], W: [-1, 0, 'E'] };
      while (stack.length) {
        const [x, y] = stack.pop();
        const s = sidesOf(tiles[y * n + x]);
        for (const side of s) {
          const [dx, dy, opp] = dirs[side];
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= n || ny >= n) continue;
          const k = key(nx, ny);
          if (seen.has(k)) continue;
          if (!sidesOf(tiles[ny * n + nx]).includes(opp)) continue;
          seen.add(k);
          stack.push([nx, ny]);
        }
      }
      const endKey = key(d.end.x, d.end.y);
      const endSides = sidesOf(tiles[d.end.y * n + d.end.x]);
      return seen.has(endKey) && endSides.includes(d.exit);
    };

    const paint = () => {
      const live = new Set();
      if (connected()) {
        // flood again to collect live cells
        const key = (x, y) => `${x},${y}`;
        const stack = [[d.start.x, d.start.y]];
        const seen = new Set([key(d.start.x, d.start.y)]);
        const dirs = { N: [0, -1, 'S'], S: [0, 1, 'N'], E: [1, 0, 'W'], W: [-1, 0, 'E'] };
        while (stack.length) {
          const [x, y] = stack.pop();
          for (const side of sidesOf(tiles[y * n + x])) {
            const [dx, dy, opp] = dirs[side];
            const nx = x + dx, ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= n || ny >= n) continue;
            const k = key(nx, ny);
            if (seen.has(k) || !sidesOf(tiles[ny * n + nx]).includes(opp)) continue;
            seen.add(k); stack.push([nx, ny]);
          }
        }
        seen.forEach(k => live.add(k));
      }
      cells.forEach((cell, i) => {
        const x = i % n, y = Math.floor(i / n);
        const isLive = live.has(`${x},${y}`);
        cell.innerHTML = `<svg viewBox="0 0 60 60">${tileSVG(sidesOf(tiles[i]), isLive)}</svg>`;
        if (cell.dataset.mark === 'bolt') cell.innerHTML += '<svg class="mark bolt" viewBox="0 0 24 24"><path d="M13 2L4 14h6l-1 8 9-12h-6z" fill="#ffc857" stroke="none"/></svg>';
        if (cell.dataset.mark === 'door') cell.innerHTML += '<svg class="mark door" viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="18" rx="1.6" fill="none" stroke="#a184ff" stroke-width="2"/><circle cx="15" cy="12" r="1.3" fill="#a184ff"/></svg>';
        cell.classList.toggle('live', isLive);
      });
    };

    for (let i = 0; i < n * n; i++) {
      const x = i % n, y = Math.floor(i / n);
      const isSrc = x === d.start.x && y === d.start.y;
      const isDst = x === d.end.x && y === d.end.y;
      const cell = el('button', { class: `tile ${isSrc ? 'src' : ''} ${isDst ? 'dst' : ''}`, style: { aspectRatio: '1' } });
      if (isSrc) cell.dataset.mark = 'bolt';
      if (isDst) cell.dataset.mark = 'door';
      cell.addEventListener('click', () => {
        if (solved) return;
        audio.play('rotate');
        tiles[i].r = (tiles[i].r + 1) % 4;
        paint();
        if (connected()) {
          solved = true;
          audio.play('unlock');
          setTimeout(() => ctx.solve(), 420);
        }
      });
      cells.push(cell);
      grid.append(cell);
    }
    paint();
    wrap.append(grid, el('div', { class: 'pz-hint', text: L({ ar: 'اضغط على القطعة لتدويرها. وصّل من المصدر الذهبي إلى الباب البنفسجي.', en: 'Tap a tile to rotate it. Connect the gold source to the violet door.' }) }));
    root.append(wrap);
    return {
      reset() {
        d.tiles.forEach((t, i) => { tiles[i].r = t.r || 0; });
        solved = false; paint();
      }
    };
  }
};

/* ---------- memory: repeat a sequence ---------- */
export const memory = {
  id: 'memory',
  auto: true,
  mount(root, pz, ctx) {
    const d = pz.data;
    const symbols = d.symbols;
    const seq = d.sequence;
    let pos = 0;
    let accepting = false;
    const wrap = el('div', { class: 'pz' });
    const status = el('div', { class: 'mem-status', text: L({ ar: 'استعد…', en: 'Get ready…' }) });
    const pad = el('div', { class: 'mem-pad' });
    const btns = [];

    const flash = (idx, ms = 380) => new Promise(res => {
      btns[idx].classList.add('lit');
      audio.play('tick');
      setTimeout(() => { btns[idx].classList.remove('lit'); setTimeout(res, 110); }, ms);
    });

    const playSequence = async () => {
      accepting = false;
      pos = 0;
      status.textContent = L({ ar: 'شاهد التسلسل…', en: 'Watch the sequence…' });
      await new Promise(r => setTimeout(r, 520));
      for (const idx of seq) await flash(idx, d.showMs ? Math.max(260, d.showMs * 0.45) : 380);
      status.textContent = L({ ar: 'كرر التسلسل', en: 'Repeat the sequence' });
      btns.forEach(b => b.classList.add('ready'));
      accepting = true;
    };

    symbols.forEach((sym, i) => {
      const b = el('button', { text: sym });
      b.addEventListener('click', async () => {
        if (!accepting) return;
        if (i === seq[pos]) {
          pos++;
          audio.play('select');
          await flash(i, 200);
          if (pos === seq.length) { accepting = false; ctx.solve(); }
        } else {
          accepting = false;
          b.classList.add('wrong');
          audio.play('bad');
          ctx.fail();
          setTimeout(() => { b.classList.remove('wrong'); btns.forEach(x => x.classList.remove('ready')); playSequence(); }, 900);
        }
      });
      btns.push(b);
      pad.append(b);
    });

    wrap.append(status, pad);
    root.append(wrap);
    const startTimer = setTimeout(playSequence, 500);
    return { reset() { clearTimeout(startTimer); accepting = false; pos = 0; btns.forEach(b => b.classList.remove('ready', 'lit', 'wrong')); playSequence(); } };
  }
};
