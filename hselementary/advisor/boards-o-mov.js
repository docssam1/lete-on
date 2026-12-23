/* 원문 전용 판서(유사문제에는 붙지 않는다). 등록: window.AdvisorOriginalSpecs[유형 id] = ({ fig, svg, ans, question, prompt }) => spec | null
   담당: 4-1 4단원(도형의 이동) 심화 문항, 그것을 베낀 실력 문항, 일품의 같은 문제.

   === window.AdvisorMoveKit 사용법 (4단원의 다른 문항에서도 그대로 쓴다) ===
   const K = window.AdvisorMoveKit;
   [이동 이름표] 'id' 그대로 · 'fh' 좌우 뒤집기(왼쪽/오른쪽) · 'fv' 위아래 뒤집기 · 'r90' 시계 90° · 'r180' · 'r270' 시계 270°(=반시계 90°) · 'd1','d2' 대각선 뒤집기
   K.parseMoves(글)      지문에서 뒤집기·돌리기·밀기를 나온 차례대로 읽는다 → [{kind:'flip',code,n,word}|{kind:'turn',cw,deg,n}|{kind:'slide',dx,dy,n}]
   K.codeOf(move)        횟수까지 반영한 이동 이름표.   K.why(move)  '90° × 6 = 540° → 180° 돌리기' 같은 식
   K.compose([…])        차례로 한 이동 하나로 합치기.  K.inverse(code) 거꾸로.  K.name(code) 우리말 이름
   K.movePoint(code,[x,y],가로칸,세로칸)  점판 좌표(꼭짓점).  K.moveCell(code,[c,r],가로칸,세로칸) 색칠 칸.
   K.polyKey(pts) / K.cellKey(cells)   두 모양이 같은지 비교하는 열쇠(꼭짓점 시작점·방향 무관)
   [그림 읽기] K.lineGrids(svg 또는 DOM)  선으로 그린 모눈들(왼→오른) {x0,y0,cw,ch,cols,rows,polys:[모눈 좌표 꼭짓점]}
             K.panels(prompt)  source41-plane 격자들 {svg,kind,title,x0,y0,cw,ch,cols,rows,cells,dark,vertices,blank}
             K.answerGrids(question)  answerVisual 의 모눈(계산 결과 대조용).  K.textOf(prompt) 그림 뺀 지문
   [그리기] const on = K.targets(prompt,[svg…])  판서를 올릴 그림 지정(문서 순서). grid.on = on(svg) 를 넣어 둔다.
           K.poly(grid,pts,색,{fill,w,dash}) · K.cells(grid,cells,색,{fill}) · K.dot(grid,[x,y],색) · K.frame(grid,색)
           K.arrow(on,p,q,색) · K.label(on,[x,y],글,색,크기) · K.line(on,p,q,색,w) · K.box(on,x,y,w,h,색,{fill}) · K.xy(grid,[x,y])
           K.slots(prompt,svg,개수,가로칸,세로칸,{cell})  그림 옆 빈자리에 작은 모눈(중간 모양)  → [grid]; K.mini(grid,글) 모눈선+이름
           K.pad(prompt,w,h)  그림 둘레에 자리가 없을 때 지문 아래에 만드는 판서 전용 빈 그림판(svg)
   색은 'blue'·'green'·'rust'. 이 파일은 .geometry-diagram CSS 가 판서 색을 덮는 것을 K.targets 안에서 막는다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const { st, B, G, R } = root.AdvisorBoardKit;
  const HEX = { blue: '#2f6fb0', green: '#2f7a4d', rust: '#c0522d', ink: '#35483b', amber: '#b9770e', gray: '#a9a9a9', white: '#ffffff' };
  const hex = c => HEX[c] || c;
  const n1 = v => Math.round(v * 10) / 10;

  /* ---- 이동 ---- */
  const M = { id: [1, 0, 0, 1], fh: [-1, 0, 0, 1], fv: [1, 0, 0, -1], r90: [0, -1, 1, 0], r180: [-1, 0, 0, -1], r270: [0, 1, -1, 0], d1: [0, 1, 1, 0], d2: [0, -1, -1, 0] };
  const mul = (a, b) => [a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3], a[2] * b[0] + a[3] * b[2], a[2] * b[1] + a[3] * b[3]];
  const codeOfMatrix = m => Object.keys(M).find(k => M[k].every((v, i) => v === m[i]));
  const compose = codes => codeOfMatrix(codes.reduce((acc, c) => mul(M[c], acc), M.id));
  const inverse = c => (c === 'r90' ? 'r270' : c === 'r270' ? 'r90' : c);
  const NAME = { id: '처음 모양 그대로', fh: '좌우로 뒤집기', fv: '위아래로 뒤집기', r90: '시계 방향으로 90° 돌리기', r180: '180° 돌리기', r270: '시계 반대 방향으로 90° 돌리기', d1: '대각선으로 뒤집기', d2: '대각선으로 뒤집기' };
  const name = c => NAME[c];
  function movePoint(code, p, w, h) {
    const m = M[code], x = p[0] - w / 2, y = p[1] - h / 2, W = m[0] ? w : h, H = m[0] ? h : w;
    return [Math.round((m[0] * x + m[1] * y + W / 2) * 1000) / 1000, Math.round((m[2] * x + m[3] * y + H / 2) * 1000) / 1000];
  }
  const moveCell = (code, c, w, h) => movePoint(code, [c[0] + .5, c[1] + .5], w, h).map(v => Math.round(v - .5));
  const shapeOf = (code, pts, w, h) => pts.map(p => movePoint(code, p, w, h));
  const cellsMove = (code, cells, w, h) => cells.map(c => moveCell(code, c, w, h));
  const cellKey = cells => cells.map(c => c.join(',')).sort().join(';');
  function polyKey(pts) {
    const p = pts.map(q => q.map(v => Math.round(v * 100) / 100));
    const keep = p.filter((b, i) => { const a = p[(i + p.length - 1) % p.length], c = p[(i + 1) % p.length]; return Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) > 1e-6; });
    return keep.map((a, i) => [a.join(','), keep[(i + 1) % keep.length].join(',')].sort().join('_')).sort().join(';');
  }

  /* ---- 지문 읽기 ---- */
  function textOf(prompt) {
    const c = prompt.cloneNode(true);
    c.querySelectorAll('svg,.ad-question-marks,[hidden]').forEach(n => n.remove());
    return c.textContent.replace(/\s+/g, ' ').trim();
  }
  function parseMoves(text) {
    const out = [];
    const flip = /(오른쪽|왼쪽|위아래|위쪽|아래쪽|좌우|위|아래)(?:으로|로)?\s*(?:(\d+)\s*번\s*)?뒤집/g;
    const turn = /(시계\s*반대|반시계|시계)\s*방향(?:으로)?\s*(\d+)\s*°\s*(?:만큼|씩)?\s*(?:(\d+)\s*번\s*)?(?:씩\s*)?(?:잘못\s*)?돌/g;
    const slide = /(오른쪽|왼쪽|위쪽|아래쪽|위|아래)(?:으로|로)?\s*(\d+)\s*(?:칸|cm)/g;
    let m;
    while ((m = flip.exec(text))) out.push({ at: m.index, kind: 'flip', word: m[1], code: /오른|왼|좌우/.test(m[1]) ? 'fh' : 'fv', n: +(m[2] || 1) });
    const taken = [];
    while ((m = turn.exec(text))) { taken.push([m.index, m.index + m[0].length]); out.push({ at: m.index, kind: 'turn', cw: m[1] === '시계', deg: +m[2], n: +(m[3] || 1) }); }
    /* 방향 말이 없는 '180° 돌리기' (180°는 어느 방향이나 같다) */
    const half = /180\s*°\s*(?:만큼|씩)?\s*(?:(\d+)\s*번\s*)?돌/g;
    while ((m = half.exec(text))) if (!taken.some(([a, b]) => m.index >= a && m.index < b)) out.push({ at: m.index, kind: 'turn', cw: true, deg: 180, n: +(m[1] || 1) });
    while ((m = slide.exec(text))) out.push({ at: m.index, kind: 'slide', word: m[1], n: +m[2], dx: /오른/.test(m[1]) ? +m[2] : /왼/.test(m[1]) ? -m[2] : 0, dy: /아래/.test(m[1]) ? +m[2] : /위/.test(m[1]) ? -m[2] : 0 });
    return out.sort((a, b) => a.at - b.at);
  }
  const turnTotal = mv => ((((mv.cw ? 1 : -1) * mv.deg * mv.n) % 360) + 360) % 360;
  const codeOf = mv => (mv.kind === 'flip' ? (mv.n % 2 ? mv.code : 'id') : mv.kind === 'turn' ? { 0: 'id', 90: 'r90', 180: 'r180', 270: 'r270' }[turnTotal(mv)] : 'id');
  const dirWord = mv => (mv.cw ? '시계 방향' : '시계 반대 방향');
  function why(mv) {
    const c = codeOf(mv);
    if (mv.kind === 'flip') return mv.n === 1 ? name(c) : `같은 방향 2번 뒤집으면 처음 모양 → ${mv.n}번 = ${c === 'id' ? '처음 모양 그대로' : '1번 뒤집기'}`;
    if (mv.kind === 'turn') return mv.n === 1 ? `${dirWord(mv)}으로 ${mv.deg}°` : `${mv.deg}° × ${mv.n} = ${mv.deg * mv.n}° → ${mv.deg * mv.n >= 360 ? '360°마다 처음 모양 → ' : ''}${c === 'id' ? '처음 모양 그대로' : `${dirWord(mv)}으로 ${(mv.deg * mv.n) % 360}°`}`;
    return `${mv.word}으로 ${mv.n}칸`;
  }

  /* ---- 그림 읽기 ---- */
  const live = (rootEl, sel) => [...rootEl.querySelectorAll(sel)].filter(el => !el.closest('.ad-layer'));
  const num = (el, k) => +el.getAttribute(k) || 0;
  const svgsOf = prompt => live(prompt, 'svg').filter(s => !s.classList.contains('ad-question-marks'));
  const snap = v => (Math.abs(v - Math.round(v)) < .09 ? Math.round(v) : Math.round(v * 100) / 100);
  const pointsOf = el => { const a = String(el.getAttribute('points') || '').trim().split(/[\s,]+/).map(Number); const o = []; for (let i = 0; i + 1 < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
  const offsetOf = el => { let x = 0, y = 0; for (let n = el; n && n.tagName !== 'svg' && n.getAttribute; n = n.parentNode) { const t = (n.getAttribute('transform') || '').match(/translate\(\s*(-?[\d.]+)(?:[ ,]+(-?[\d.]+))?/); if (t) { x += +t[1]; y += +(t[2] || 0); } } return [x, y]; };
  /* 'M..H..V..' 만 쓴 path 도 모눈선으로 읽는다(일품 그림) */
  function segmentsOf(scope) {
    const out = live(scope, 'line').map(l => { const [dx, dy] = offsetOf(l); return { x1: num(l, 'x1') + dx, y1: num(l, 'y1') + dy, x2: num(l, 'x2') + dx, y2: num(l, 'y2') + dy }; });
    live(scope, 'path').forEach(p => {
      const d = String(p.getAttribute('d') || '').trim(); if (!/^M[MHVL0-9 .,-]+$/.test(d)) return;
      const [dx, dy] = offsetOf(p); let x = 0, y = 0;
      for (const m of d.matchAll(/([MHVL])\s*(-?[\d.]+)(?:[ ,]+(-?[\d.]+))?/g)) {
        const nx = m[1] === 'V' ? x : +m[2], ny = m[1] === 'V' ? +m[2] : m[1] === 'H' ? y : +m[3];
        if (m[1] !== 'M' && (Math.abs(nx - x) < .01 || Math.abs(ny - y) < .01)) out.push({ x1: x + dx, y1: y + dy, x2: nx + dx, y2: ny + dy });
        x = nx; y = ny;
      }
    });
    return out;
  }
  function lineGrids(scope) {
    const lines = segmentsOf(scope);
    const H = new Map();
    lines.filter(l => Math.abs(l.y1 - l.y2) < .01).forEach(l => { const a = Math.min(l.x1, l.x2), b = Math.max(l.x1, l.x2), k = `${n1(a)}|${n1(b)}`; if (!H.has(k)) H.set(k, { a, b, ys: [] }); if (!H.get(k).ys.some(y => Math.abs(y - l.y1) < .5)) H.get(k).ys.push(l.y1); });
    const out = [];
    H.forEach(({ a, b, ys }) => {
      if (ys.length < 2) return;
      ys.sort((p, q) => p - q);
      const top = ys[0], bot = ys[ys.length - 1], xs = [];
      lines.filter(l => Math.abs(l.x1 - l.x2) < .01 && l.x1 >= a - .6 && l.x1 <= b + .6 && Math.abs(Math.min(l.y1, l.y2) - top) < .6 && Math.abs(Math.max(l.y1, l.y2) - bot) < .6).forEach(l => { if (!xs.some(x => Math.abs(x - l.x1) < .5)) xs.push(l.x1); });
      if (xs.length < 2) return;
      const cols = xs.length - 1, rows = ys.length - 1, g = { x0: a, y0: top, cw: (b - a) / cols, ch: (bot - top) / rows, cols, rows, on: 0 };
      g.polys = shapesOf(scope).filter(p => p.length > 2 && p.every(([x, y]) => x >= a - .8 && x <= b + .8 && y >= top - .8 && y <= bot + .8)).map(p => p.map(([x, y]) => [snap((x - g.x0) / g.cw), snap((y - g.y0) / g.ch)]));
      g.svg = scope.matches && scope.matches('svg') ? scope : null;
      out.push(g);
    });
    return out.sort((p, q) => p.y0 - q.y0 || p.x0 - q.x0);
  }
  /* 닫힌 직선 path 도 도형으로 읽는다 */
  const shapesOf = scope => [...live(scope, 'polygon').map(el => [el, pointsOf(el)]), ...live(scope, 'path').filter(el => /^\s*M[L0-9 .,-]+Z\s*$/.test(el.getAttribute('d') || '')).map(el => { const a = el.getAttribute('d').match(/-?[\d.]+/g).map(Number); return [el, Array.from({ length: a.length / 2 }, (_, i) => [a[2 * i], a[2 * i + 1]])]; })].map(([el, pts]) => { const [dx, dy] = offsetOf(el); return pts.map(([x, y]) => [x + dx, y + dy]); });
  const answerGrids = question => { const t = document.createElement('template'); t.innerHTML = String(question.answerVisual || ''); return [...t.content.querySelectorAll('svg')].flatMap(s => lineGrids(s)); };
  const decode = (el, k) => { try { return JSON.parse(decodeURIComponent(el.getAttribute(k) || '%5B%5D')); } catch (e) { return []; } };
  function panels(scope) {
    return live(scope, 'g.source41-plane-panel').map(g => {
      const t = (g.getAttribute('transform') || '').match(/translate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)/), tx = t ? +t[1] : 0, ty = t ? +t[2] : 0;
      const rows = num(g, 'data-rows'), cols = num(g, 'data-cols'), left = num(g, 'data-grid-left'), top = num(g, 'data-grid-top');
      const svg = g.closest('svg'), label = g.querySelector('.source41-plane-label');
      return { el: g, svg, on: 0, kind: svg.getAttribute('data-source41-plane-kind') || '', title: label ? label.textContent.trim() : '', x0: tx + left, y0: ty + top, cw: (num(g, 'data-grid-right') - left) / cols, ch: (num(g, 'data-grid-bottom') - top) / rows, cols, rows, cells: decode(g, 'data-cells'), dark: decode(g, 'data-dark'), vertices: g.hasAttribute('data-vertices') ? decode(g, 'data-vertices') : null, blank: g.getAttribute('data-blank') === 'true' };
    });
  }

  /* ---- 판서 대상과 색 보호 ---- */
  const STYLE = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'font-size', 'font-weight'];
  function harden(svg) {
    svg.querySelectorAll('.ad-layer path, .ad-layer circle, .ad-layer text, .ad-layer line').forEach(node => {
      if (node.__moveKit) return; node.__moveKit = true;
      STYLE.forEach(k => { if (node.hasAttribute(k)) node.style.setProperty(k, node.getAttribute(k) + (k === 'font-size' ? 'px' : '')); });
      node.style.setProperty('vector-effect', 'none');
      if (node.tagName === 'text') node.style.setProperty('dominant-baseline', 'auto');
    });
  }
  function targets(prompt, list) {
    live(prompt, 'svg[data-board-target]').forEach(s => s.removeAttribute('data-board-target'));
    list.filter(Boolean).forEach(s => {
      s.setAttribute('data-board-target', '');
      s.style.overflow = 'visible';
      if (!s.__moveKitGuard) { s.__moveKitGuard = new MutationObserver(() => harden(s)); s.__moveKitGuard.observe(s, { childList: true, subtree: true }); }
    });
    const order = live(prompt, 'svg[data-board-target]');
    return svg => order.indexOf(svg);
  }

  /* ---- 그리기 ---- */
  const xy = (g, p) => [g.x0 + p[0] * g.cw, g.y0 + p[1] * g.ch];
  const dOf = (pts, closed = true) => pts.map((p, i) => `${i ? 'L' : 'M'}${n1(p[0])} ${n1(p[1])}`).join('') + (closed ? 'Z' : '');
  const path = (on, d, col, o = {}) => ({ k: 'p', on, d, col: hex(col), fill: o.fill, w: o.w, dash: o.dash });
  const poly = (g, pts, col, o = {}) => path(g.on, dOf(pts.map(p => xy(g, p))), col, { fill: o.fill ?? .16, w: o.w ?? 3.2, dash: o.dash });
  const box = (on, x, y, w, h, col, o = {}) => path(on, dOf([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]), col, o);
  const cells = (g, list, col, o = {}) => list.map(([c, r]) => { const i = o.inset ?? Math.min(g.cw, g.ch) * .14; return box(g.on, g.x0 + c * g.cw + i, g.y0 + r * g.ch + i, g.cw - 2 * i, g.ch - 2 * i, col, { fill: o.fill ?? .35, w: o.w ?? 1.8, dash: o.dash }); });
  const circle = (on, c, r, col, o = {}) => ({ k: 'c', on, c, r, col: hex(col), fill: o.fill, w: o.w });
  const dot = (g, p, col, r) => circle(g.on, xy(g, p), r || Math.max(2.8, Math.min(g.cw, g.ch) * .17), col, { fill: 1 });
  const line = (on, p, q, col, w) => ({ k: 'l', on, p, q, col: hex(col), w });
  const dashed = (on, p, q, col, w) => path(on, dOf([p, q], false), col, { w: w || 1.8, dash: '5 4' });
  const label = (on, c, s, col, size) => ({ k: 't', on, c, s, col: hex(col), size: size || 15 });
  const frame = (g, col, pad = 3) => box(g.on, g.x0 - pad, g.y0 - pad, g.cols * g.cw + 2 * pad, g.rows * g.ch + 2 * pad, col, { fill: .06, w: 3 });
  function arrow(on, p, q, col, w) {
    const a = Math.atan2(q[1] - p[1], q[0] - p[0]), h = 6.5;
    return [line(on, p, q, col, w || 2.4), path(on, dOf([q, [q[0] - h * Math.cos(a - .5), q[1] - h * Math.sin(a - .5)], [q[0] - h * Math.cos(a + .5), q[1] - h * Math.sin(a + .5)]]), col, { fill: 1, w: 1 })];
  }
  /* 그림 옆 빈자리에 작은 모눈 n개 */
  function slots(prompt, svg, count, cols, rows, o = {}) {
    const vb = (svg.getAttribute('viewBox') || '0 0 300 200').split(/[ ,]+/).map(Number);
    const sr = svg.getBoundingClientRect(), pr = prompt.getBoundingClientRect(), scale = sr.width ? Math.min(sr.width / vb[2], sr.height / vb[3]) : 1;
    const pad = sr.width ? Math.max(0, (sr.width / scale - vb[2]) / 2) : 0;
    const right = sr.width ? (pr.right - sr.right) / scale + pad : 260, left = sr.width ? (sr.left - pr.left) / scale + pad : 260;
    const gap = o.gap || 20, base = o.cell || 18;
    const fit = (room, k) => Math.min(base, Math.floor(((room - 2) / k - gap) / cols * 10) / 10);
    let nl = 0, cell = fit(right, count);
    if (cell < Math.min(base, 10)) { nl = Math.floor(count / 2); cell = Math.min(fit(right, count - nl), nl ? fit(left, nl) : base); }
    cell = Math.max(cell, o.min || 8);
    const y0 = vb[1] + (o.top ?? Math.max(2, (vb[3] - rows * cell) / 2 - 8));
    return Array.from({ length: count }, (_, i) => ({ x0: i < nl ? vb[0] - (nl - i) * (cols * cell + gap) : vb[0] + vb[2] + gap + (i - nl) * (cols * cell + gap), y0, cw: cell, ch: cell, cols, rows, on: 0, svg }));
  }
  function mini(g, title, col) {
    let d = '';
    for (let i = 0; i <= g.cols; i += 1) d += `M${n1(g.x0 + i * g.cw)} ${n1(g.y0)}V${n1(g.y0 + g.rows * g.ch)}`;
    for (let i = 0; i <= g.rows; i += 1) d += `M${n1(g.x0)} ${n1(g.y0 + i * g.ch)}H${n1(g.x0 + g.cols * g.cw)}`;
    const out = [path(g.on, d, '#b5b5b5', { w: .9, dash: '3 2' })];
    if (title) out.push(label(g.on, [g.x0 + g.cols * g.cw / 2, g.y0 + g.rows * g.ch + 12], title, col || 'ink', Math.min(15, Math.max(10.5, g.cols * g.cw / Math.max(5, title.length) * 1.25))));
    return out;
  }
  /* 글줄 안 그림처럼 둘레에 빈자리가 없을 때: 지문 아래에 판서만 그리는 빈 그림판 */
  function pad(prompt, w, h) {
    prompt.querySelectorAll('svg[data-movekit-pad]').forEach(n => n.remove());
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.setAttribute('data-movekit-pad', ''); svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = `display:block;width:min(${w}px,100%);height:auto;margin:6px auto 0;overflow:visible`;
    (prompt.querySelector('.source6-original') || prompt).appendChild(svg);
    return svg;
  }
  const spec = (ask, given, steps) => ({ ask, given, steps, answerStep: { ops: [], hl: [] } });
  const plain = s => String(s ?? '').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

  const K = root.AdvisorMoveKit = { M, compose, inverse, name, movePoint, moveCell, shapeOf, cellsMove, cellKey, polyKey, textOf, parseMoves, turnTotal, codeOf, why, lineGrids, answerGrids, panels, decode, live, svgsOf, pointsOf, offsetOf, shapesOf, targets, xy, path, poly, box, cells, circle, dot, line, dashed, label, frame, arrow, slots, mini, pad, spec, plain, hex };

  /* ============ 선 모눈에 그리는 문항 (실력·심화 원문, 일품 같은 문제) ============ */
  const gridsIn = prompt => svgsOf(prompt).flatMap(lineGrids);
  const withOn = (prompt, grids) => { const on = targets(prompt, [...new Set(grids.map(g => g.svg))]); grids.forEach(g => { g.on = on(g.svg); }); };
  const sameAsAnswer = (question, list) => {
    const a = answerGrids(question).filter(g => g.polys.length);
    if (!a.length) return !question.answerVisual;
    let i = 0;   // 답 그림에 계산한 모양이 차례대로 들어 있어야 한다(주어진 도형이 함께 있는 답 그림도 있다)
    a.forEach(g => { if (i < list.length && polyKey(g.polys[0]) === polyKey(list[i])) i += 1; });
    return i === list.length;
  };
  const dg = (g, pts, col, o) => [poly(g, pts, col, o), dot(g, pts[0], col)];
  const axisOf = (g, code, col) => (code === 'fh' ? dashed(g.on, xy(g, [g.cols / 2, -.1]), xy(g, [g.cols / 2, g.rows + .1]), col || 'amber', 2.4) : dashed(g.on, xy(g, [-.1, g.rows / 2]), xy(g, [g.cols + .1, g.rows / 2]), col || 'amber', 2.4));
  const bothWays = c => (c === 'fh' ? '왼쪽과 오른쪽이' : '위쪽과 아래쪽이');

  /* 어떤 도형을 아래로 뒤집은 도형 → 처음 도형을 돌리기 (4-1-u4-t1-6, 4-1s-u4-t6) */
  const hiddenThenTurn = ({ question, prompt }) => {
    const moves = parseMoves(textOf(prompt)); const f = moves.find(m => m.kind === 'flip'), t = moves.find(m => m.kind === 'turn'); if (!f || !t) return null;
    const grids = gridsIn(prompt), given = grids.find(g => g.polys.length), blank = grids.find(g => !g.polys.length && g.cols === (given && given.cols)); if (!given || !blank) return null;
    withOn(prompt, [given, blank]);
    const { cols: w, rows: h } = given, shown = given.polys[0], fc = codeOf(f), tc = codeOf(t);
    const first = shapeOf(inverse(fc), shown, w, h), last = shapeOf(tc, first, w, h);
    if (!sameAsAnswer(question, [last])) return null;
    const back = fc === 'fv' ? '위쪽' : '왼쪽';
    return spec('처음 도형을 돌린 모양', [`${f.word}으로 뒤집은 도형`, `${t.cw ? '시계' : '시계 반대'} 방향으로 ${t.deg}° 돌리기`], [
      st(`뒤집은 도형을 다시 ${back}으로 뒤집으면 처음 도형이 돼요. 점 하나를 정해 따라가 볼게요.`, `뒤집은 도형 → ${back}으로 뒤집기 → 처음 도형`, [dot(given, shown[0], B), axisOf(given, fc)], ['뒤집은 도형'], '뒤집기를 거꾸로 하면 처음 모양'),
      st(`${bothWays(fc)} 서로 바뀐 처음 도형을 왼쪽 그림 위에 파란 선으로 그려요.`, `${fc === 'fv' ? '처음 도형의 위쪽과 아래쪽을 서로 바꾸기' : '처음 도형의 왼쪽과 오른쪽을 서로 바꾸기'}`, dg(given, first, B, { dash: '7 4', fill: .08 }), ['처음 도형'], ''),
      st(`시계 반대 방향으로 ${t.cw ? 360 - t.deg : t.deg}° 돌리는 것은 시계 방향으로 ${t.cw ? t.deg : 360 - t.deg}° 돌리는 것과 같아요.`, t.cw ? '' : `360° − ${t.deg}° = ${360 - t.deg}°`, [dot(blank, last[0], R)], [`${t.deg}°`], '돌리기 한 바퀴는 360°'),
      st('처음 도형의 위쪽 부분이 옮겨 간 곳을 생각하며 빈 모눈에 그리면 답이에요.', `처음 도형을 시계 방향으로 ${t.cw ? t.deg : 360 - t.deg}° 돌리기`, dg(blank, last, R), [], '')
    ]);
  };
  ORIG['4-1-u4-t1-6'] = ORIG['4-1s-u4-t6'] = hiddenThenTurn;

  /* 오른쪽 뒤집기를 해야 하는데 반시계 90° (4-1s-u4-t5) */
  ORIG['4-1s-u4-t5'] = ({ question, prompt }) => {
    const moves = parseMoves(textOf(prompt)); if (moves.length < 2) return null;
    const [right, wrong] = moves, grids = gridsIn(prompt), given = grids.find(g => g.polys.length), blanks = grids.filter(g => !g.polys.length); if (!given || blanks.length !== 2) return null;
    blanks.sort((a, b) => a.x0 - b.x0); withOn(prompt, [given, ...blanks]);
    const { cols: w, rows: h } = given, shown = given.polys[0], first = shapeOf(inverse(codeOf(wrong)), shown, w, h), last = shapeOf(codeOf(right), first, w, h);
    if (!sameAsAnswer(question, [first, last])) return null;
    return spec('처음 도형과 바르게 움직인 도형', ['잘못: 시계 반대 방향으로 90° 돌리기', '바르게: 오른쪽으로 뒤집기'], [
      st('잘못 움직인 방법을 거꾸로 해요. 시계 반대 방향으로 90° 돌린 것은 시계 방향으로 90° 돌리면 되돌아가요.', '', [dot(given, shown[0], B), frame(given, B)], ['시계 반대 방향으로 90°'], '거꾸로 움직이면 처음 모양'),
      st('오른쪽 그림을 시계 방향으로 90° 돌린 모양이 처음 도형이에요. 왼쪽 모눈에 그려요.', name(inverse(codeOf(wrong))), dg(blanks[0], first, B), ['처음 도형'], ''),
      st('처음 도형을 오른쪽으로 뒤집으면 왼쪽과 오른쪽이 서로 바뀌어요.', name('fh'), [axisOf(blanks[0], 'fh'), ...dg(blanks[1], last, R)], ['오른쪽으로 뒤집어야'], '좌우로 뒤집기: 왼쪽 ↔ 오른쪽')
    ]);
  };

  /* 왼쪽 뒤집기를 해야 하는데 아래쪽으로 뒤집음 (4-1s-u4-t8, 일품 142쪽 36번) */
  const wrongFlip = ({ question, prompt }) => {
    const moves = parseMoves(textOf(prompt)).filter(m => m.kind === 'flip'); if (moves.length < 2) return null;
    const [right, wrong] = moves, grids = gridsIn(prompt), given = grids.find(g => g.polys.length), blank = grids.find(g => !g.polys.length); if (!given || !blank || codeOf(right) === codeOf(wrong)) return null;
    withOn(prompt, [given, blank]);
    const { cols: w, rows: h } = given, shown = given.polys[0], first = shapeOf(inverse(codeOf(wrong)), shown, w, h), last = shapeOf(codeOf(right), first, w, h);
    if (!sameAsAnswer(question, [last]) || polyKey(last) !== polyKey(shapeOf('r180', shown, w, h))) return null;
    return spec('바르게 움직인 도형', [`바르게: ${right.word}으로 뒤집기`, `잘못: ${wrong.word}으로 뒤집기`], [
      st('잘못 움직인 도형을 다시 위쪽으로 뒤집으면 처음 도형이 돼요. 파란 선이 처음 도형이에요.', '아래쪽 뒤집기 → 위쪽 뒤집기 → 처음 도형', [axisOf(given, codeOf(wrong)), ...dg(given, first, B, { dash: '7 4', fill: .08 })], [`${wrong.word}으로 뒤집`], '뒤집기를 거꾸로 하면 처음 모양'),
      st('파란 처음 도형을 왼쪽으로 뒤집어 오른쪽 모눈에 그려요.', name(codeOf(right)), [axisOf(given, codeOf(right), G), ...dg(blank, last, R)], [`${right.word}으로 뒤집`], ''),
      st('위아래와 좌우를 한 번씩 뒤집었으니, 잘못 움직인 도형을 180° 돌린 모양과 같아요.', '위아래 뒤집기 + 좌우 뒤집기 = 180° 돌리기', [dot(given, shown[0], R), dot(blank, movePoint('r180', shown[0], w, h), R, blank.cw * .26), circle(blank.on, xy(blank, [w / 2, h / 2]), 4, R, { fill: 1 })], [], '')
    ]);
  };
  ORIG['4-1s-u4-t8'] = ORIG['4-1i-u4-p142-practice-36'] = wrongFlip;

  /* 90° 6번 돌리고 왼쪽 11번 뒤집기 (4-1s-u4-t13) */
  ORIG['4-1s-u4-t13'] = ({ question, prompt }) => {
    const moves = parseMoves(textOf(prompt)); if (moves.length !== 2 || moves[0].kind !== 'turn' || moves[1].kind !== 'flip') return null;
    const grids = gridsIn(prompt), given = grids.find(g => g.polys.length), blank = grids.find(g => !g.polys.length); if (!given || !blank) return null;
    withOn(prompt, [given, blank]);
    const { cols: w, rows: h } = given, shown = given.polys[0], [t, f] = moves, mid = shapeOf(codeOf(t), shown, w, h), last = shapeOf(codeOf(f), mid, w, h);
    if (!sameAsAnswer(question, [last])) return null;
    return spec('움직인 뒤의 모양', [`시계 방향 90° ${t.n}번 돌리기`, `왼쪽으로 ${f.n}번 뒤집기`], [
      st(`90°씩 4번 돌리면 처음 모양이에요. 그래서 ${t.n}번 돌리기는 ${t.n % 4}번, 곧 180° 돌리기와 같아요.`, `${t.n} ÷ 4 = ${Math.floor(t.n / 4)} … ${t.n % 4}`, [dot(given, shown[0], B), circle(given.on, xy(given, [w / 2, h / 2]), 4, B, { fill: 1 })], [`${t.n}번 돌린`], '90°씩 4번 = 360°'),
      st('180° 돌린 모양을 주어진 도형 위에 파란 선으로 그려요.', name(codeOf(t)), dg(given, mid, B, { dash: '7 4', fill: .08 }), [], ''),
      st(`같은 방향으로 2번 뒤집으면 처음 모양이라 ${f.n}번 뒤집기는 1번 뒤집기와 같아요.`, `${f.n} ÷ 2 = ${Math.floor(f.n / 2)} … ${f.n % 2}`, [axisOf(given, codeOf(f))], [`${f.n}번 뒤집은`], '뒤집기는 2번마다 처음 모양'),
      st('파란 모양을 왼쪽으로 한 번 뒤집어 빈 모눈에 그려요. 처음 도형을 위아래로 뒤집은 모양이 돼요.', '처음 도형을 위아래로 뒤집은 모양', dg(blank, last, R), [], '')
    ]);
  };

  /* 왼쪽 3번 뒤집고 180° 돌린 모양 → 처음 모양 (4-1s-u4-t19) */
  ORIG['4-1s-u4-t19'] = ({ question, prompt }) => {
    const moves = parseMoves(textOf(prompt)); if (moves.length !== 2 || moves[0].kind !== 'flip' || moves[1].kind !== 'turn') return null;
    const grids = gridsIn(prompt), given = grids.find(g => g.polys.length), blank = grids.find(g => !g.polys.length); if (!given || !blank) return null;
    withOn(prompt, [given, blank]);
    const { cols: w, rows: h } = given, shown = given.polys[0], [f, t] = moves, mid = shapeOf(inverse(codeOf(t)), shown, w, h), first = shapeOf(inverse(codeOf(f)), mid, w, h);
    if (!sameAsAnswer(question, [first]) || polyKey(first) !== polyKey(shapeOf('fv', shown, w, h))) return null;
    return spec('도형의 처음 모양', [`왼쪽으로 ${f.n}번 뒤집기`, `시계 방향으로 ${t.deg}° 돌리기`, '움직인 모양'], [
      st('거꾸로 생각해요. 마지막에 한 돌리기부터 되돌려요.', '나중 움직임부터 거꾸로 적용하기', [frame(given, B), dot(given, shown[0], B)], [`${t.deg}°`], '나중에 한 것부터 거꾸로'),
      st(`주어진 모양을 시계 반대 방향으로 ${t.deg}° 돌린 모양을 파란 선으로 그려요.`, `시계 반대 방향으로 ${t.deg}° 돌리기`, dg(given, mid, B, { dash: '7 4', fill: .08 }), [], ''),
      st(`왼쪽으로 ${f.n}번 뒤집기는 1번 뒤집기와 같으니, 파란 모양을 오른쪽으로 한 번 뒤집어요.`, `${f.n} ÷ 2 = ${Math.floor(f.n / 2)} … ${f.n % 2}`, [axisOf(given, 'fh')], [`${f.n}번 뒤집은`], '뒤집기는 2번마다 처음 모양'),
      st('왼쪽 모눈에 그린 이 모양이 처음 모양이에요. 주어진 모양을 위아래로 뒤집은 것과 같아요.', '처음 모양 = 움직인 모양을 위아래로 뒤집기', dg(blank, first, R), ['처음 모양'], '')
    ]);
  };

  /* 바른 방법과 잘못한 방법 비교 (4-1s-u4-t21, 돌리기 기호는 그림) */
  ORIG['4-1s-u4-t21'] = ({ question, prompt }) => {
    const clone = prompt.cloneNode(true);
    clone.querySelectorAll('svg').forEach(s => { const a = s.getAttribute('aria-label') || ''; if (/돌리기 기호/.test(a)) s.replaceWith(a.replace(/\s*돌리기 기호/, ' ')); else s.remove(); });
    const text = clone.textContent.replace(/\s+/g, ' ');
    const flips = parseMoves(text).filter(m => m.kind === 'flip');
    const turns = [...text.matchAll(/(시계 반대|시계) 방향으로 (\d+)°\s*만큼 (\d+)번/g)].map(m => ({ kind: 'turn', cw: m[1] === '시계', deg: +m[2], n: +m[3] }));
    if (flips.length !== 2 || turns.length !== 2) return null;
    const grids = gridsIn(prompt), given = grids.find(g => g.polys.length), blank = grids.find(g => !g.polys.length); if (!given || !blank) return null;
    withOn(prompt, [given, blank]);
    const { cols: w, rows: h } = given, shown = given.polys[0];
    const rightCode = compose([codeOf(flips[0]), codeOf(turns[0])]), wrongCode = compose([codeOf(flips[1]), codeOf(turns[1])]);
    const first = shapeOf(inverse(wrongCode), shown, w, h), last = shapeOf(rightCode, first, w, h);
    if (codeOf(flips[0]) !== codeOf(flips[1]) || polyKey(last) !== polyKey(shapeOf('r180', shown, w, h)) || !sameAsAnswer(question, [last])) return null;
    return spec('바르게 움직인 도형', [`바르게: 아래쪽 ${flips[0].n}번 뒤집기, 시계 90°씩 ${turns[0].n}번`, `잘못: 위쪽 ${flips[1].n}번 뒤집기, 시계 반대 90°씩 ${turns[1].n}번`], [
      st(`바른 방법을 간단히 해요. ${flips[0].n}번 뒤집기는 위아래 1번, ${turns[0].n}번 돌리기는 시계 방향 ${turnTotal(turns[0])}° 돌리기예요.`, `90° × ${turns[0].n} = ${90 * turns[0].n}° → ${turnTotal(turns[0])}°`, [frame(blank, B)], [`${flips[0].n}번 뒤집`, `${turns[0].n}번`], '360° 돌리면 처음 모양'),
      st(`잘못한 방법은 위아래 1번, 그리고 시계 방향 ${turnTotal(turns[1])}° 돌리기와 같아요.`, `시계 반대 방향 90° × ${turns[1].n} = 270° = 시계 방향 ${turnTotal(turns[1])}°`, [frame(given, B)], [`${flips[1].n}번 뒤집`], ''),
      st('뒤집기는 같고 돌리기만 180° 차이가 나요. 잘못 움직인 도형을 180° 돌리면 돼요.', `${turnTotal(turns[0])}° − ${turnTotal(turns[1])}° = 180°`, [dot(given, shown[0], R), circle(given.on, xy(given, [w / 2, h / 2]), 4, R, { fill: 1 })], [], ''),
      st('180° 돌린 모양을 오른쪽 모눈에 그리면 답이에요.', '', dg(blank, last, R), ['바르게 움직인 도형'], '')
    ]);
  };

  /* 아래로 3번, 왼쪽으로 1번 → 한 번 움직이는 방법 (4-1s-u4-t16, 일품 60쪽 예제 4-4) */
  const twoFlips = ({ question, prompt }) => {
    const moves = parseMoves(textOf(prompt)).filter(m => m.kind === 'flip'); if (moves.length !== 2) return null;
    const given = gridsIn(prompt).find(g => g.polys.length); if (!given) return null;
    withOn(prompt, [given]);
    const { cols: w, rows: h } = given, shown = given.polys[0], [a, b] = moves, mid = shapeOf(codeOf(a), shown, w, h), last = shapeOf(codeOf(b), mid, w, h);
    if (compose([codeOf(a), codeOf(b)]) !== 'r180' || !/180°/.test(plain(question.answer))) return null;
    const c = xy(given, [w / 2, h / 2]);
    return spec('한 번 움직여 같게 만드는 방법', [`아래쪽으로 ${a.n}번 뒤집기`, '왼쪽으로 뒤집기'], [
      st(`같은 방향으로 2번 뒤집으면 처음 모양이라, 아래쪽 ${a.n}번 뒤집기는 1번과 같아요.`, `${a.n} ÷ 2 = ${Math.floor(a.n / 2)} … ${a.n % 2}`, [axisOf(given, codeOf(a)), dot(given, shown[0], B)], [`${a.n}번 뒤집`], '뒤집기는 2번마다 처음 모양'),
      st('아래쪽으로 뒤집으면 위와 아래가 바뀌어요.', '', dg(given, mid, B, { dash: '7 4', fill: .06 }), [], ''),
      st('이어서 왼쪽으로 뒤집으면 왼쪽과 오른쪽도 바뀌어요.', '', [axisOf(given, codeOf(b), G), ...dg(given, last, R, { dash: '3 3', fill: .1 })], ['왼쪽으로'], ''),
      st('위아래와 좌우가 모두 바뀌었어요. 점이 가운데를 중심으로 반 바퀴 간 것이므로 180° 돌리기와 같아요.', '시계(또는 시계 반대) 방향으로 180° 돌리기', [circle(given.on, c, 4, R, { fill: 1 }), dashed(given.on, xy(given, shown[0]), xy(given, last[0]), R), dot(given, shown[0], R), dot(given, last[0], R)], ['한 번 움직인'], '좌우 + 위아래 = 180° 돌리기')
    ]);
  };
  ORIG['4-1s-u4-t16'] = ORIG['4-1i-u4-p60-example-4-4'] = twoFlips;

  /* ============ 심화 격자 문항(source41-plane) ============ */
  const byKind = (list, kind) => list.filter(p => p.kind === kind);
  const shapeKey = p => (p.vertices ? polyKey(p.vertices) : cellKey(p.cells));
  const isVertex = p => !!p.vertices;
  const partsOf = p => (p.vertices ? p.vertices : p.cells);
  const moved = (code, data, p, vertex) => (vertex ? shapeOf(code, data, p.cols, p.rows) : cellsMove(code, data, p.cols, p.rows));
  const keyData = (data, vertex) => (vertex ? polyKey(data) : cellKey(data));
  const slideData = (data, dx, dy) => data.map(([x, y]) => [x + dx, y + dy]);
  /* 한 격자 위에 모양 그리기(칸 모양 / 꼭짓점 모양) */
  const draw = (g, data, vertex, col, o = {}) => (vertex ? [poly(g, data, col, { fill: o.fill ?? .22, w: o.w ?? 2.6, dash: o.dash }), dot(g, data[0], col)] : cells(g, data, col, { fill: o.fill ?? .38, dash: o.dash }));
  const mark = (prompt, list) => { const on = targets(prompt, [...new Set(list.map(g => g.svg))]); list.forEach(g => { g.on = on(g.svg); }); };
  /* 보기에서 정답 격자 찾기: 답의 번호와 계산한 모양이 같아야 하고, 다른 보기는 달라야 한다 */
  function choiceOf(list, question, data, vertex) {
    const label = plain(question.answer), hit = list.filter(p => shapeKey(p) === keyData(data, vertex));
    return hit.length === 1 && hit[0].title === label ? hit[0] : null;
  }
  const pickStep = (choice, data, vertex, extra) => st(`같은 모양을 보기에서 찾으면 ${choice.title}이에요.`, extra || '', [frame(choice, R, 4), ...draw(choice, data, vertex, R, { fill: .3 })], [], '');
  /* 처음 격자 옆에 중간 모양을 차례로 */
  const chain = (prompt, start, count, o) => { const g = slots(prompt, start.svg, count, start.cols, start.rows, o); mark(prompt, [start, ...g]); return g; };
  const miniShape = (g, data, vertex, title, col) => [...mini(g, title, col), ...draw(g, data, vertex, col)];
  const nextArrow = (on, from, g, col) => { const end = from.x0 + from.cols * from.cw, gap = g.x0 - end; return gap < 8 || gap > 70 ? [] : arrow(on, [Math.max(end + 2, g.x0 - 16), g.y0 + g.rows * g.ch / 2], [g.x0 - 2, g.y0 + g.rows * g.ch / 2], col); };

  /* 개념탐구 1: 두 색 무늬를 여섯 방법으로 */
  ORIG['4-1-u4-t1'] = ({ question, prompt }) => {
    const all = panels(prompt), src = byKind(all, 'six-motif-original')[0], blanks = byKind(all, 'six-motif-blanks'); if (!src || blanks.length !== 6) return null;
    const t = document.createElement('template'); t.innerHTML = String(question.solution || '');
    const done = [...t.content.querySelectorAll('g.source41-plane-panel')];
    const codes = blanks.map(b => (/좌우/.test(b.title) ? 'fh' : /위아래/.test(b.title) ? 'fv' : /90/.test(b.title) ? 'r90' : /180/.test(b.title) ? 'r180' : /270/.test(b.title) ? 'r270' : /그대로/.test(b.title) ? 'id' : null));
    if (codes.some(c => !c) || done.length !== 6) return null;
    const dark = new Set(src.dark.map(String));
    const results = codes.map(code => { const d = cellsMove(code, src.dark, src.cols, src.rows); const l = cellsMove(code, src.cells.filter(c => !dark.has(String(c))), src.cols, src.rows); return { d, l }; });
    if (results.some((r, i) => cellKey(r.d) !== cellKey(JSON.parse(decodeURIComponent(done[i].getAttribute('data-dark')))))) return null;
    mark(prompt, [src, ...blanks]);
    const fill = i => [...cells(blanks[i], results[i].l, B, { fill: .14 }), ...cells(blanks[i], results[i].d, B, { fill: .75 })];
    const tag = [0, 0];   // 처음 무늬의 왼쪽 위 칸을 따라간다
    const follow = i => [frame({ ...blanks[i], x0: blanks[i].x0 + moveCell(codes[i], tag, src.cols, src.rows)[0] * blanks[i].cw, y0: blanks[i].y0 + moveCell(codes[i], tag, src.cols, src.rows)[1] * blanks[i].ch, cols: 1, rows: 1 }, R, 0)];
    const one = (i, say) => st(say, '', [...fill(i), ...follow(i)], [], '');
    const at = c => codes.indexOf(c);
    return spec('여섯 가지로 옮긴 무늬', ['처음 두 색 무늬'], [
      st('진한 칸과 연한 칸을 한 덩어리로 보고 옮겨요. 왼쪽 위 칸(빨간 네모)을 따라가면 쉬워요. 그대로는 처음과 똑같아요.', '', [frame({ ...src, cols: 1, rows: 1 }, R, 0), ...fill(at('id')), ...follow(at('id'))], ['두 색 무늬'], ''),
      one(at('fh'), '좌우로 뒤집으면 왼쪽 칸과 오른쪽 칸의 자리가 바뀌어요.'),
      one(at('fv'), '위아래로 뒤집으면 위쪽 칸과 아래쪽 칸의 자리가 바뀌어요.'),
      one(at('r90'), '시계 방향으로 90° 돌리면 위쪽 줄이 오른쪽 줄로 가요.'),
      one(at('r180'), '180° 돌리면 위쪽 줄이 아래로 가고 순서도 거꾸로 돼요.'),
      one(at('r270'), '시계 방향으로 270° 돌리면 위쪽 줄이 왼쪽 줄로 가요.')
    ]);
  };

  /* 예제 1-1: 밀고, 위아래 뒤집고, 90° 돌리기 */
  ORIG['4-1-u4-t1-2'] = ({ question, prompt }) => {
    const all = panels(prompt), start = byKind(all, 'start-shape')[0], list = all.filter(p => p !== start);
    const moves = parseMoves(textOf(prompt)), slide = moves.find(m => m.kind === 'slide'), rest = moves.filter(m => m.kind !== 'slide'); if (!start || !slide || rest.length !== 2) return null;
    const a = slideData(start.cells, slide.dx, slide.dy), b = cellsMove(codeOf(rest[0]), a, start.cols, start.rows), c = cellsMove(codeOf(rest[1]), b, start.cols, start.rows);
    const choice = choiceOf(list, question, c, false); if (!choice) return null;
    const [m1, m2] = chain(prompt, start, 2); mark(prompt, [start, choice]);
    const on = start.on, y = start.y0 + start.rows * start.ch - start.ch * .7;
    return spec('마지막 모양', [`오른쪽으로 ${slide.n}칸 밀기`, name(codeOf(rest[0])), name(codeOf(rest[1]))], [
      st(`오른쪽으로 ${slide.n}칸 밀어요. 밀면 모양과 방향은 그대로이고 자리만 옮겨져요.`, '', [...cells(start, a, B, { fill: .3, dash: '4 3' }), ...arrow(on, [start.x0 + start.cw * .5, y], [start.x0 + start.cw * (.5 + slide.n), y], B)], [`${slide.n}칸 민`], '밀기는 모양이 바뀌지 않음'),
      st('파란 모양을 위아래로 뒤집어요. 위쪽과 아래쪽이 바뀌어요.', '', [...nextArrow(on, start, m1, G), ...miniShape(m1, b, false, '위아래 뒤집기', G)], ['위아래로 뒤집고'], ''),
      st('다시 시계 방향으로 90° 돌려요. 위쪽이 오른쪽으로 가요.', '', miniShape(m2, c, false, '90° 돌리기', R), ['90°'], ''),
      pickStep(choice, c, false)
    ]);
  };

  /* 예제 1-2, Mission 2: 90°씩 돌려 나열 */
  const rotationBlank = ({ question, prompt }) => {
    const all = panels(prompt), seq = byKind(all, 'rotation-sequence'), list = all.filter(p => !seq.includes(p)), blank = seq.findIndex(p => p.blank); if (blank < 4) return null;
    const same = seq[blank % 4], data = same.cells;
    if (cellKey(cellsMove(compose(Array(blank % 4).fill('r90')), seq[0].cells, same.cols, same.rows)) !== cellKey(data)) return null;
    const choice = choiceOf(list, question, data, false); if (!choice) return null;
    mark(prompt, [...seq, choice]);
    const tag = (p, i) => label(p.on, [p.x0 - 9, p.y0 + 9], String(i), B, 17);
    return spec('빈칸에 들어갈 도형', ['시계 방향으로 90°씩 돌려 나열'], [
      st('시계 방향으로 90°씩 돌렸어요. 1번째부터 4번째까지는 모두 다른 방향이에요.', '', seq.slice(0, 4).map((p, i) => tag(p, i + 1)), ['90°'], ''),
      st(`90°씩 4번 돌리면 360°이니까 처음 방향으로 돌아와요. 빈칸(${blank + 1}번째)은 ${blank % 4 + 1}번째와 같아요.`, `90° × 4 = 360°`, [frame(same, B, 4), frame(seq[blank], R, 4)], [], '4번마다 같은 모양'),
      st(`빈칸에 ${blank % 4 + 1}번째와 같은 모양을 그려요.`, '', draw(seq[blank], data, false, R), ['빈칸'], ''),
      pickStep(choice, data, false)
    ]);
  };
  ORIG['4-1-u4-t1-3'] = ORIG['4-1-u4-t1-7'] = rotationBlank;

  /* 예제 1-3: 차례로 밀기 */
  ORIG['4-1-u4-t1-4'] = ({ question, prompt }) => {
    const start = panels(prompt)[0], moves = parseMoves(textOf(prompt)).filter(m => m.kind === 'slide'); if (!start || moves.length !== 3) return null;
    let dx = 0, dy = 0;
    const steps = moves.map(m => { dx += m.dx; dy += m.dy; return { dx, dy, data: slideData(start.cells, dx, dy) }; });
    const words = s => [s.dx ? `${s.dx > 0 ? '오른쪽' : '왼쪽'} ${Math.abs(s.dx)}칸` : '', s.dy ? `${s.dy < 0 ? '위' : '아래'} ${Math.abs(s.dy)}칸` : ''].filter(Boolean).join(' ');
    if (steps.map(words).join(', ') !== plain(question.answer)) return null;
    mark(prompt, [start]);
    const xs = start.cells.map(c => c[0]), ys = start.cells.map(c => c[1]), x1 = Math.max(...xs) + 1, y0 = Math.min(...ys);
    const p = (s, ex, ey) => xy(start, [x1 / 2 + s.dx + (ex || 0), y0 + .5 + s.dy + (ey || 0)]);
    const zero = { dx: 0, dy: 0 };
    const badge = (s, t, col) => label(start.on, xy(start, [x1 / 2 + s.dx, y0 + s.dy + 3.7]), t, col, 17);
    const cols = [B, G, R];
    return spec('매 단계 뒤 처음 위치에서 옮겨진 방향과 칸 수', moves.map(m => `${m.word.replace('쪽', '') === '위' ? '위로' : m.word} ${m.n}칸`), [
      st(`먼저 ${moves[0].word}으로 ${moves[0].n}칸 밀어요. 처음 위치에서 ${words(steps[0])}이에요.`, '', [...cells(start, steps[0].data, B), ...arrow(start.on, p(zero), p(steps[0]), B), badge(steps[0], '①', B)], [`${moves[0].n}칸`], '밀면 모든 칸이 같이 움직임'),
      st(`그 자리에서 위로 ${moves[1].n}칸 밀어요. 처음 위치에서 ${words(steps[1])}이에요.`, '', [...cells(start, steps[1].data, G), ...arrow(start.on, p(steps[0]), p(steps[1], 0, 1.6), G), badge({ dx: steps[1].dx + 2.4, dy: steps[1].dy - 2.4 }, '②', G)], [`${moves[1].n}칸`], ''),
      st(`다시 왼쪽으로 ${moves[2].n}칸 밀어요. 오른쪽으로 간 칸 수가 줄어요.`, `${steps[1].dx} − ${moves[2].n} = ${steps[2].dx}`, [...cells(start, steps[2].data, R), ...arrow(start.on, p(steps[1]), p(steps[2], 1.8), R), badge(steps[2], '③', cols[2])], [`${moves[2].n}칸`], '반대 방향은 빼기')
    ]);
  };

  /* 예제 1-4: 반시계 90° 잘못 → 처음 도형, 좌우 뒤집기 (보기는 두 격자 한 쌍) */
  ORIG['4-1-u4-t1-5'] = ({ question, prompt }) => {
    const all = panels(prompt), wrong = byKind(all, 'wrong-turn')[0], list = byKind(all, 'recover-and-reflect-choices'); if (!wrong || list.length !== 8) return null;
    const original = cellsMove('r90', wrong.cells, wrong.cols, wrong.rows), correct = cellsMove('fh', original, wrong.cols, wrong.rows), no = plain(question.answer);
    const at = '①②③④'.indexOf(no); if (at < 0) return null;
    const [a, b] = [list[2 * at], list[2 * at + 1]];
    if (cellKey(a.cells) !== cellKey(original) || cellKey(b.cells) !== cellKey(correct)) return null;
    const [m1, m2] = chain(prompt, wrong, 2); mark(prompt, [wrong, a, b]);
    return spec('처음 도형과 바른 결과', ['잘못: 반시계 방향으로 90° 돌리기', '바르게: 좌우로 뒤집기'], [
      st('잘못 돌린 것을 거꾸로 해요. 반시계 방향 90°의 반대는 시계 방향 90°예요.', '', [frame(wrong, B)], ['반시계 방향으로 90°'], '거꾸로 움직이면 처음 모양'),
      st('잘못 돌린 결과를 시계 방향으로 90° 돌리면 처음 도형이에요.', '', [...nextArrow(wrong.on, wrong, m1, B), ...miniShape(m1, original, false, '처음 도형', B)], ['처음 도형'], ''),
      st('처음 도형을 좌우로 뒤집으면 바른 결과예요.', '', [...nextArrow(wrong.on, m1, m2, R), ...miniShape(m2, correct, false, '좌우 뒤집기', R)], ['좌우로 뒤집어야'], ''),
      st(`두 모양이 차례로 놓인 보기는 ${no}이에요.`, '', [frame(a, B, 4), ...draw(a, original, false, B, { fill: .28 }), frame(b, R, 4), ...draw(b, correct, false, R, { fill: .28 })], [], '')
    ]);
  };

  /* Mission 3: 다각형 밀기 */
  ORIG['4-1-u4-t1-8'] = ({ question, prompt }) => {
    const all = panels(prompt), start = byKind(all, 'polygon-start')[0], list = all.filter(p => p !== start);
    const moves = parseMoves(textOf(prompt)).filter(m => m.kind === 'slide'); if (!start || moves.length !== 2) return null;
    const [h, v] = moves, data = slideData(start.vertices, h.dx + v.dx, h.dy + v.dy), choice = choiceOf(list, question, data, true); if (!choice) return null;
    mark(prompt, [start, choice]);
    const p0 = start.vertices[0], p1 = [p0[0] + h.dx, p0[1]], p2 = [p1[0], p1[1] + v.dy];
    return spec('옮긴 뒤의 모양', [`오른쪽으로 ${h.n}칸`, `아래쪽으로 ${v.n}칸`], [
      st(`꼭짓점 하나를 골라 오른쪽으로 ${h.n}칸 옮겨요.`, '', [dot(start, p0, B), ...arrow(start.on, xy(start, p0), xy(start, p1), B), label(start.on, xy(start, [(p0[0] + p1[0]) / 2, p0[1] - .45]), `${h.n}칸`, B, 13)], [`${h.n}칸`], '밀면 모든 점이 같이 움직임'),
      st(`이어서 아래쪽으로 ${v.n}칸 옮겨요.`, '', [...arrow(start.on, xy(start, p1), xy(start, p2), G), label(start.on, xy(start, [p1[0] + .95, (p1[1] + p2[1]) / 2]), `${v.n}칸`, G, 13), dot(start, p2, G)], [`${v.n}칸`], ''),
      st('다른 꼭짓점도 똑같이 옮겨 이으면 모양은 그대로이고 자리만 바뀌어요.', '', [poly(start, data, R)], ['옮긴 뒤'], ''),
      pickStep(choice, data, true)
    ]);
  };

  /* Mission 6: 좌우로 잘못 뒤집음 → 위아래 뒤집기 */
  ORIG['4-1-u4-t1-11'] = ({ question, prompt }) => {
    const all = panels(prompt), wrong = byKind(all, 'wrong-left-reflection')[0], list = all.filter(p => p !== wrong); if (!wrong) return null;
    const original = shapeOf('fh', wrong.vertices, wrong.cols, wrong.rows), correct = shapeOf('fv', original, wrong.cols, wrong.rows), choice = choiceOf(list, question, correct, true); if (!choice) return null;
    const [m1, m2] = chain(prompt, wrong, 2); mark(prompt, [wrong, choice]);
    return spec('바르게 뒤집은 결과', ['잘못: 좌우로 뒤집기', '바르게: 위아래로 뒤집기'], [
      st('잘못 뒤집은 결과를 좌우로 한 번 더 뒤집으면 처음 도형이에요.', '', [...nextArrow(wrong.on, wrong, m1, B), ...miniShape(m1, original, true, '처음 도형', B)], ['좌우로 잘못'], '같은 뒤집기를 2번 하면 처음 모양'),
      st('처음 도형을 위아래로 뒤집어요.', '', [...nextArrow(wrong.on, m1, m2, R), ...miniShape(m2, correct, true, '바른 결과', R)], ['위아래로'], ''),
      st('좌우와 위아래를 한 번씩 뒤집었으니 잘못된 결과를 180° 돌린 모양과 같아요.', '좌우 뒤집기 + 위아래 뒤집기 = 180° 돌리기', [dot(wrong, wrong.vertices[0], R), dot(m2, movePoint('r180', wrong.vertices[0], wrong.cols, wrong.rows), R, 5)], [], ''),
      pickStep(choice, correct, true)
    ]);
  };

  /* 예제 2-1, Mission 1: 여러 번 돌리고 뒤집기 */
  const repeatChoose = ({ question, prompt }) => {
    const all = panels(prompt), start = all.find(p => /-start$/.test(p.kind)), list = all.filter(p => p !== start);
    const moves = parseMoves(textOf(prompt)); if (!start || moves.length !== 2) return null;
    const data = start.vertices, a = shapeOf(codeOf(moves[0]), data, start.cols, start.rows), b = shapeOf(codeOf(moves[1]), a, start.cols, start.rows);
    const choice = choiceOf(list, question, b, true); if (!choice) return null;
    const [m1, m2] = chain(prompt, start, 2); mark(prompt, [start, choice]);
    const verb = m => (m.kind === 'turn' ? '돌리기' : '뒤집기');
    const title = (m, c) => (c === 'id' ? '처음과 같음' : c === 'fv' ? '위아래 뒤집기' : c === 'fh' ? '좌우 뒤집기' : '180° 돌린 모양');
    const total = compose([codeOf(moves[0]), codeOf(moves[1])]);
    return spec('마지막 모양', moves.map(m => (m.kind === 'turn' ? `${m.cw ? '시계' : '반시계'} 방향 ${m.deg}° ${m.n}번` : `${m.word} ${m.n}번 뒤집기`)), [
      st(`먼저 ${verb(moves[0])} 횟수를 줄여요.`, why(moves[0]), [frame(start, B), dot(start, data[0], B)], [`${moves[0].n}번`], moves[0].kind === 'turn' ? '360° 돌리면 처음 모양' : '뒤집기는 2번마다 처음 모양'),
      st(codeOf(moves[0]) === 'id' ? '그래서 모양은 처음 그대로예요.' : `${name(codeOf(moves[0]))}를 한 모양이에요.`, '', [...nextArrow(start.on, start, m1, B), ...miniShape(m1, a, true, title(moves[0], codeOf(moves[0])), B)], [], ''),
      st(`${verb(moves[1])} 횟수도 줄여서 한 번 더 움직여요.`, why(moves[1]), [...nextArrow(start.on, m1, m2, R), ...miniShape(m2, b, true, title(moves[1], codeOf(moves[1])), R)], [`${moves[1].n}번`], moves[1].kind === 'turn' ? '360° 돌리면 처음 모양' : '뒤집기는 2번마다 처음 모양'),
      pickStep(choice, b, true, total === 'fv' ? '처음 도형을 위아래로 한 번 뒤집은 것과 같아요' : '')
    ]);
  };
  ORIG['4-1-u4-t2-2'] = ORIG['4-1-u4-t2-6'] = repeatChoose;

  /* Mission 3: 90°씩 돌린 도형의 30번째 */
  ORIG['4-1-u4-t2-8'] = ({ question, prompt }) => {
    const all = panels(prompt), seq = byKind(all, 'four-cycle-sequence'), list = byKind(all, 'four-cycle-choices'), n = +(textOf(prompt).match(/(\d+)번째 도형/) || [])[1]; if (seq.length !== 5 || !n) return null;
    const rest = (n - 1) % 4, same = seq[rest];
    if (polyKey(shapeOf(compose(Array(rest).fill('r90')), seq[0].vertices, same.cols, same.rows)) !== polyKey(same.vertices)) return null;
    const choice = choiceOf(list, question, same.vertices, true); if (!choice) return null;
    mark(prompt, [...seq, choice]);
    return spec(`${n}번째 도형`, ['시계 방향으로 90°씩 돌려 나열'], [
      st('90°씩 4번 돌리면 처음 모양이에요. 5번째 도형이 1번째와 같은 것을 확인해요.', '', [frame(seq[0], B), frame(seq[4], B), dot(seq[0], seq[0].vertices[0], B), dot(seq[4], seq[4].vertices[0], B)], ['90°'], '4번마다 같은 모양'),
      st(`그래서 ${n}을 4로 나눈 나머지를 봐요.`, `${n} ÷ 4 = ${Math.floor(n / 4)} … ${n % 4}`, seq.slice(0, 4).map((p, i) => label(p.on, [p.x0 + p.cols * p.cw / 2, p.y0 - 14], `${i + 1}, ${i + 5}, ${i + 9} …`, G, 12)), [`${n}번째`], ''),
      st(`${n}번째 도형은 ${rest + 1}번째 도형과 같아요.`, '', [frame(same, R, 4), ...draw(same, same.vertices, true, R, { fill: .25 })], [], ''),
      pickStep(choice, same.vertices, true)
    ]);
  };

  /* Mission 4: 네 번 움직인 마지막 도형 → 처음 도형 */
  ORIG['4-1-u4-t2-9'] = ({ question, prompt }) => {
    const all = panels(prompt), final = byKind(all, 'reverse-transform-final')[0], list = all.filter(p => p !== final);
    const moves = parseMoves(textOf(prompt)); if (!final || moves.length !== 4) return null;
    const codes = moves.map(codeOf), total = compose(codes), original = shapeOf(inverse(total), final.vertices, final.cols, final.rows);
    const choice = choiceOf(list, question, original, true); if (!choice || total !== 'r90') return null;
    const [m1, m2] = chain(prompt, final, 2); mark(prompt, [final, choice]);
    const half = shapeOf(compose([codes[0], codes[1]]), original, final.cols, final.rows);
    if (polyKey(shapeOf(compose([codes[2], codes[3]]), half, final.cols, final.rows)) !== polyKey(final.vertices)) return null;
    return spec('처음 도형', ['① 시계 90° ② 아래로 뒤집기', '③ 반시계 180° ④ 오른쪽으로 뒤집기'], [
      st('네 번의 이동을 이어 하면 어떤 한 번의 이동과 같은지 알아봐요. 한 점을 따라가거나 화살표를 그려 보면 시계 방향 90° 돌리기와 같아요.', '①→②→③→④ = 시계 방향으로 90° 돌리기', [frame(final, B), dot(final, final.vertices[0], B)], ['차례로'], '여러 번 움직여도 한 번으로 바꿔 보기'),
      st('거꾸로 마지막 도형을 반시계 방향으로 90° 돌려요.', '', [...nextArrow(final.on, final, m1, R), ...miniShape(m1, original, true, '처음 도형', R)], ['처음 도형'], '거꾸로 움직이면 처음 모양'),
      st('확인해 봐요. 처음 도형을 시계 방향으로 90° 돌리면 마지막 도형이 돼요.', '', miniShape(m2, final.vertices, true, '시계 90° 확인', G), [], ''),
      pickStep(choice, original, true)
    ]);
  };

  /* Mission 6: 순서를 바꿔 움직인 결과 → 바른 결과 */
  ORIG['4-1-u4-t2-11'] = ({ question, prompt }) => {
    const all = panels(prompt), wrong = all.find(p => p.title === '잘못된 결과') || all[0], list = all.filter(p => p !== wrong);
    const moves = parseMoves(textOf(prompt)); if (moves.length !== 4) return null;
    const right = compose([codeOf(moves[0]), codeOf(moves[1])]), bad = compose([codeOf(moves[2]), codeOf(moves[3])]);
    const original = shapeOf(inverse(bad), wrong.vertices, wrong.cols, wrong.rows), correct = shapeOf(right, original, wrong.cols, wrong.rows);
    if (polyKey(correct) !== polyKey(shapeOf('r180', wrong.vertices, wrong.cols, wrong.rows))) return null;
    const choice = choiceOf(list, question, correct, true); if (!choice) return null;
    const [m1, m2] = chain(prompt, wrong, 2); mark(prompt, [wrong, choice]);
    return spec('바른 순서의 결과', ['바르게: 위쪽 뒤집기 → 90° 3번', '잘못: 90° 3번 → 아래쪽 뒤집기'], [
      st('위쪽이든 아래쪽이든 뒤집기는 위아래가 바뀌는 같은 이동이에요. 하지만 돌리기와 순서를 바꾸면 결과가 달라져요.', '', [frame(wrong, B)], ['순서'], '순서가 다르면 결과가 다를 수 있음'),
      st('잘못된 결과에서 거꾸로 가요. 아래쪽 뒤집기를 되돌린 뒤 반시계 방향 270° 돌리면 처음 도형이에요.', '', [...nextArrow(wrong.on, wrong, m1, B), ...miniShape(m1, original, true, '처음 도형', B)], ['아래쪽으로'], '나중에 한 것부터 거꾸로'),
      st('처음 도형을 바른 순서로 움직여요. 위쪽으로 뒤집고 시계 방향으로 270° 돌려요.', '90° × 3 = 270°', [...nextArrow(wrong.on, m1, m2, R), ...miniShape(m2, correct, true, '바른 결과', R)], ['위쪽으로'], ''),
      pickStep(choice, correct, true, '잘못된 결과를 180° 돌린 모양과 같아요')
    ]);
  };

  /* Mission 5: 색칠 무늬를 뒤집고 돌려 번호의 합 */
  ORIG['4-1-u4-t2-10'] = ({ ans, prompt }) => {
    const all = panels(prompt), start = all[0], board = all[all.length - 1]; if (all.length !== 2) return null;
    const moves = parseMoves(textOf(prompt)); if (moves.length !== 2) return null;
    const a = cellsMove(codeOf(moves[0]), start.cells, 3, 3), b = cellsMove(codeOf(moves[1]), a, 3, 3);
    const numbers = new Map([...board.el.querySelectorAll('text.source41-plane-cell-number')].map(t => [`${Math.floor((+t.getAttribute('x') - (board.x0 - offsetOf(board.el)[0])) / board.cw)},${Math.floor((+t.getAttribute('y') - (board.y0 - offsetOf(board.el)[1])) / board.ch)}`, +t.textContent]));
    const values = b.map(c => numbers.get(c.join(','))).sort((x, y) => x - y), sum = values.reduce((x, y) => x + y, 0);
    if (values.some(v => !v) || sum !== ans) return null;
    const [m1, m2] = chain(prompt, start, 2, { cell: 20 }); mark(prompt, [start, board]);
    return spec('옮긴 색칠칸에 적힌 수의 합', ['오른쪽으로 뒤집기', '시계 방향으로 90° 돌리기'], [
      st('색칠 무늬를 오른쪽으로 뒤집으면 왼쪽과 오른쪽이 바뀌어요.', '', [...nextArrow(start.on, start, m1, B), ...miniShape(m1, a, false, '오른쪽 뒤집기', B)], ['오른쪽으로 뒤집고'], ''),
      st('이어서 시계 방향으로 90° 돌려요.', '', [...nextArrow(start.on, m1, m2, G), ...miniShape(m2, b, false, '90° 돌리기', G)], ['90°'], ''),
      st('번호판의 같은 자리를 색칠해요.', `적힌 수: ${values.join(', ')}`, cells(board, b, R, { fill: .28, inset: 1 }), ['번호판'], ''),
      st('색칠한 칸의 수를 모두 더해요.', `${values.join(' + ')} = ${sum}`, [label(board.on, [board.x0 + board.cols * board.cw + 28, board.y0 + board.rows * board.ch / 2], `${sum}`, R, 22)], ['합'], '')
    ]);
  };

  /* 개념탐구 2: 기호가 뜻하는 이동 찾기 */
  ORIG['4-1-u4-t2'] = ({ question, prompt }) => {
    const all = panels(prompt), clues = byKind(all, 'symbol-rule-clues'), target = byKind(all, 'symbol-chain-start')[0], list = byKind(all, 'symbol-chain-choices'); if (clues.length !== 6 || !target) return null;
    const cands = ['r90', 'r180', 'r270', 'fh', 'fv'], n = clues[0].cols;
    const ap = (codes, v) => shapeOf(compose(codes), v, n, n);
    const found = [];
    cands.forEach(a => cands.forEach(b => cands.forEach(c => {
      if (new Set([a, b, c]).size !== 3) return;
      if (polyKey(ap([a], clues[0].vertices)) === polyKey(clues[1].vertices) && polyKey(ap([b, a], clues[2].vertices)) === polyKey(clues[3].vertices) && polyKey(ap([a, c], clues[4].vertices)) === polyKey(clues[5].vertices)) found.push([a, b, c]);
    })));
    if (found.length !== 1 || found[0].join() !== 'fh,r90,r180') return null;
    const [half, diamond, square] = found[0], mid = ap([diamond], target.vertices), last = ap([square], mid), choice = choiceOf(list, question, last, true); if (!choice) return null;
    const [m1, m2] = slots(prompt, target.svg, 2, n, n); mark(prompt, [clues[0], target, m1, m2, choice]);
    const side = (row, text, col) => { const p = clues[2 * row + 1]; return label(p.on, [p.x0 + p.cols * p.cw + 70, p.y0 + p.rows * p.ch / 2], text, col, 17); };
    const track = (from, to, codes, col) => [dot(from, from.vertices[0], col), dot(to, ap(codes, from.vertices)[0], col)];
    return spec('기호의 뜻과 목표 모양', ['조건 1, 2, 3', '목표: ◈ 다음 ▣'], [
      st('조건 1에서 ◑만 했을 때 점이 왼쪽과 오른쪽으로 바뀌어요. ◑는 좌우로 뒤집기예요.', '◑ = 좌우로 뒤집기', [...track(clues[0], clues[1], [half], B), side(0, '◑ 좌우 뒤집기', B)], ['조건 1'], '한 점을 따라가 보기'),
      st('조건 2의 결과를 좌우로 다시 뒤집어 보면, 시작 도형을 시계 방향으로 90° 돌린 모양이에요.', '◈ = 시계 방향으로 90° 돌리기', [...track(clues[2], clues[3], [diamond, half], G), side(1, '◈ 시계 90°', G)], ['조건 2'], '아는 이동부터 거꾸로'),
      st('조건 3은 좌우로 뒤집은 다음 ▣을 해요. 뒤집은 모양과 결과를 견주면 180° 돌린 모양이에요.', '▣ = 180° 돌리기', [...track(clues[4], clues[5], [half, square], R), side(2, '▣ 180° 돌리기', R)], ['조건 3'], ''),
      st('목표 도형에 ◈(시계 90°)를 하고, 이어서 ▣(180°)을 해요.', '90° + 180° = 270° = 반시계 방향 90°', [...nextArrow(target.on, target, m1, G), ...miniShape(m1, mid, true, '◈ 한 모양', G), ...nextArrow(target.on, m1, m2, R), ...miniShape(m2, last, true, '▣ 한 모양', R)], ['목표'], ''),
      pickStep(choice, last, true)
    ]);
  };

  /* ============ 대칭·글자·자리·무늬·원 만들기 ============ */
  const say = (prompt, re) => { const m = textOf(prompt).match(re); return m ? [m[0]] : []; };
  const firstNum = s => +((plain(s).match(/\d+/) || [])[0]);
  const attr = (el, k) => +el.getAttribute(k) || 0;
  const onList = (prompt, svgs) => { const on = targets(prompt, svgs); return svg => on(svg); };
  const vbOf = svg => (svg.getAttribute('viewBox') || '0 0 300 200').split(/[ ,]+/).map(Number);
  /* 그림 양옆에 남은 폭(viewBox 단위) */
  const roomOf = (prompt, svg) => { const vb = vbOf(svg), sr = svg.getBoundingClientRect(), pr = prompt.getBoundingClientRect(); if (!sr.width) return 60; const k = Math.min(sr.width / vb[2], sr.height / vb[3]), pad = Math.max(0, (sr.width / k - vb[2]) / 2); return Math.min((pr.right - sr.right) / k, (sr.left - pr.left) / k) + pad; };
  const CIRC = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮';

  /* 좌우로 뒤집어도 같은 글자: 가운데 세로선 → 다른 글자 지우기 → 같은 글자 세기 */
  const LR_SAME = 'AHIMOTUVWXYㅁㅂㅅㅇㅈㅊㅍㅎ';
  const symmetricLetters = ({ question, prompt }) => {
    let items = live(prompt, 'g[data-letter]').map(g => { const [x, y] = offsetOf(g); return { ch: g.getAttribute('data-letter'), x: x + 12, y: y + 15, svg: g.closest('svg'), h: 17, r: 15, tag: y - 5 }; });
    if (!items.length) {
      const svg = svgsOf(prompt)[0]; if (!svg) return null;
      const aria = svg.getAttribute('aria-label') || '', data = svg.getAttribute('data-letters') || '';
      const texts = live(svg, 'text').filter(t => t.textContent.trim().length === 1);
      if (/알파벳/.test(aria)) { const list = aria.match(/[A-Z]/g) || []; items = list.map((ch, i) => ({ ch, x: 36 + 31 * i, y: 24, svg, h: 14, r: 13, tag: 2 })); }
      else if (texts.length >= 10) items = texts.map(t => ({ ch: t.textContent.trim(), x: attr(t, 'x'), y: attr(t, 'y'), svg, h: 15, r: 15 }));
      else { const list = (data || aria).match(/[ㄱ-ㅎ]/g) || []; if (list.length !== 14) return null; items = list.map((ch, i) => ({ ch, x: 30 + 40 * (i % 7), y: i < 7 ? 27 : 63, svg, h: 13, r: 14 })); }
    }
    if (items.length < 5) return null;
    const same = items.filter(i => LR_SAME.includes(i.ch)), other = items.filter(i => !LR_SAME.includes(i.ch));
    if (same.length !== firstNum(question.answer)) return null;
    const hangul = /[ㄱ-ㅎ]/.test(items[0].ch);
    const on = onList(prompt, [items[0].svg])(items[0].svg);
    const axis = i => dashed(on, [i.x, i.y - i.h], [i.x, i.y + i.h], B, 1.4);
    const cross = i => { const x = i.x + (i.r - 2), y = i.y - i.h + 3; return [line(on, [x - 3.5, y - 3.5], [x + 3.5, y + 3.5], '#8a8a8a', 1.8), line(on, [x - 3.5, y + 3.5], [x + 3.5, y - 3.5], '#8a8a8a', 1.8)]; };
    const ring = (i, k) => [circle(on, [i.x, i.y], i.r + (hangul ? 1 : 2), R, { fill: .07, w: 2.2 }), ...(i.tag ? [label(on, [i.x, i.tag], CIRC[k], R, 13)] : [label(on, [i.x + i.r + 2, i.y - i.r + 4], CIRC[k], R, 11)])];
    const half = Math.ceil(same.length / 2);
    const steps = [
      st('좌우로 뒤집으면 왼쪽과 오른쪽이 서로 바뀌어요. 글자마다 가운데에 세로선을 그어 봐요.', '', items.map(axis), say(prompt, /(왼쪽|오른쪽)으로 뒤집었을 때|좌우로 뒤집었을 때/), '세로선을 접는 선처럼 보기'),
      st('세로선의 양쪽이 겹치지 않는 글자는 뒤집으면 모양이 달라져요. ×표 해요.', `다른 글자: ${other.map(i => i.ch).join(', ')}`, other.flatMap(cross), say(prompt, /처음( 글자)?과 같은/), ''),
      st('양쪽이 똑같이 겹치는 글자에 동그라미를 하며 세어요.', same.slice(0, half).map(i => i.ch).join(', '), same.slice(0, half).flatMap(ring), [], '양쪽이 같으면 뒤집어도 같은 모양'),
      st('남은 글자도 이어서 세어요.', `모두 ${same.length}개`, same.slice(half).flatMap((i, k) => ring(i, half + k)), say(prompt, /모두 몇 개/), '')
    ];
    return spec('뒤집어도 처음과 같은 글자의 수', ['왼쪽과 오른쪽을 바꾸어 뒤집기'], steps);
  };
  ORIG['4-1-u4-t1-9'] = ORIG['4-1i-u4-p54-example-1-2'] = ORIG['4-1-u4-t4-5'] = ORIG['4-1s-u4-t38'] = ORIG['4-1i-u4-p55-mission-6'] = symmetricLetters;

  /* 좌우·위아래 뒤집어도 같게 색칠하기 */
  function paintBoard(prompt) {
    const p = panels(prompt)[0];
    if (p) return { x0: p.x0, y0: p.y0, cw: p.cw, ch: p.ch, cols: p.cols, rows: p.rows, svg: p.svg, filled: p.cells };
    const marked = live(prompt, 'rect[data-fill]');
    if (marked.length) {
      const svg = marked[0].closest('svg'), g = lineGrids(svg).find(g => marked.every(m => attr(m, 'x') >= g.x0 - 1 && attr(m, 'x') < g.x0 + g.cols * g.cw)); if (!g) return null;
      return { x0: g.x0, y0: g.y0, cw: g.cw, ch: g.ch, cols: g.cols, rows: g.rows, svg, filled: marked.map(m => [Math.round((attr(m, 'x') - g.x0) / g.cw), Math.round((attr(m, 'y') - g.y0) / g.ch)]) };
    }
    const svg = svgsOf(prompt)[0]; if (!svg) return null;
    const rects = live(svg, 'rect').filter(r => attr(r, 'width') === 21 && attr(r, 'x') >= 130); if (!rects.length) return null;
    const x0 = Math.min(...rects.map(r => attr(r, 'x'))), y0 = Math.min(...rects.map(r => attr(r, 'y')));
    const at = r => [Math.round((attr(r, 'x') - x0) / 21), Math.round((attr(r, 'y') - y0) / 21)];
    return { x0, y0, cw: 21, ch: 21, cols: Math.max(...rects.map(r => at(r)[0])) + 1, rows: Math.max(...rects.map(r => at(r)[1])) + 1, svg, filled: rects.filter(r => r.getAttribute('fill') === '#c4c4c4').map(at) };
  }
  const mirrorPaint = ({ question, prompt }) => {
    const g = paintBoard(prompt); if (!g || !g.filled.length) return null;
    const have = new Set(g.filled.map(String));
    const add = (list, code) => list.map(c => moveCell(code, c, g.cols, g.rows)).filter(c => { if (have.has(String(c))) return false; have.add(String(c)); return true; });
    const lr = add(g.filled, 'fh'), ud = add(g.filled, 'fv'), both = add(lr, 'fv'), added = [...lr, ...ud, ...both];
    if (added.length !== firstNum(question.answer)) return null;
    g.on = onList(prompt, [g.svg])(g.svg);
    const W = g.cols * g.cw, H = g.rows * g.ch;
    const num = (c, k) => label(g.on, [g.x0 + (c[0] + .5) * g.cw, g.y0 + (c[1] + .5) * g.ch + 4.5], String(k), 'ink', Math.min(13, g.cw * .62));
    const total = have.size, base = g.filled.length;
    return spec('가장 적게 더 칠해야 하는 칸의 수', ['위아래로 뒤집어도, 좌우로 뒤집어도 같은 모양'], [
      st('좌우로 뒤집어도 같고 위아래로 뒤집어도 같아야 해요. 모눈 가운데에 세로선과 가로선을 그어요.', '', [dashed(g.on, [g.x0 + W / 2, g.y0 - 6], [g.x0 + W / 2, g.y0 + H + 6], R, 2), dashed(g.on, [g.x0 - 6, g.y0 + H / 2], [g.x0 + W + 6, g.y0 + H / 2], R, 2)], say(prompt, /어느 방향으로 뒤집어도 모두 같은|위아래로 뒤집어도 같고 좌우로 뒤집어도 같은/), '접으면 겹치는 자리끼리 같은 색'),
      st('색칠된 칸마다 세로선 건너편의 짝 칸을 칠해요.', `새로 칠한 칸 ${lr.length}개`, cells(g, lr, B), [], '좌우 짝'),
      st('처음 색칠된 칸마다 가로선 건너편의 짝 칸을 칠해요.', `새로 칠한 칸 ${ud.length}개`, cells(g, ud, G), [], '위아래 짝'),
      st('파란 칸의 가로선 건너편 짝도 칠해야 해요.', `새로 칠한 칸 ${both.length}개`, cells(g, both, R), [], ''),
      st('새로 칠한 칸에 번호를 붙여 세어요.', `${total} − ${base} = ${added.length}(칸)`, added.map((c, i) => num(c, i + 1)), say(prompt, /몇 칸을 더 색칠해야|더 칠해야 하는 칸 수/), '')
    ]);
  };
  ORIG['4-1-u4-t1-10'] = ORIG['4-1s-u4-t11'] = ORIG['4-1i-u4-p57-mission-3'] = mirrorPaint;

  /* 글자 '물'을 규칙대로 움직여 n번째 모양 */
  const glyphCode = el => { const t = el ? (el.getAttribute('transform') || '') : ''; return /rotate\(180/.test(t) ? 'r180' : /scale\(-1[ ,]+1\)/.test(t) ? 'fh' : /scale\(1[ ,]+-1\)/.test(t) ? 'fv' : 'id'; };
  const mulGlyph = ({ question, prompt }) => {
    const svg = svgsOf(prompt)[0]; if (!svg) return null;
    const boxes = live(svg, 'rect').filter(r => attr(r, 'width') > 30); if (boxes.length !== 6) return null;
    const holders = live(svg, 'text').filter(t => t.textContent.trim() === '물').map(t => (t.parentNode.tagName === 'g' ? t.parentNode : t));
    if (holders.length !== 6) return null;
    const codes = holders.map(glyphCode), n = +(textOf(prompt).match(/(\d+)번째/) || [])[1]; if (!n || codes[4] !== codes[0] || codes[5] !== codes[1]) return null;
    const rest = (n - 1) % 4, code = codes[rest];
    const t = document.createElement('template'); t.innerHTML = String(question.answerVisual || '');
    const av = t.content.querySelector('g[transform], text[transform]');
    if (glyphCode(av) !== code || code !== 'fh') return null;
    const between = (a, b) => compose([inverse(a), b]);
    const step = [0, 1, 2, 3].map(i => between(codes[i], codes[i + 1]));
    if (step.join() !== 'r180,fv,r180,fv') return null;
    const on = onList(prompt, [svg])(svg), vb = vbOf(svg);
    const bx = i => ({ x: attr(boxes[i], 'x'), y: attr(boxes[i], 'y'), w: attr(boxes[i], 'width') });
    const frameAt = (i, col, pad = 3) => box(on, bx(i).x - pad, bx(i).y - pad, bx(i).w + 2 * pad, bx(i).w + 2 * pad, col, { fill: .08, w: 2.6 });
    const between2 = (i, text, col) => label(on, [(bx(i).x + bx(i).w + bx(i + 1).x) / 2, bx(i).y + bx(i).w + 15], text, col, 12);
    /* 답 모양 자리: 오른쪽에 폭이 있으면 옆, 없으면 아래 */
    const side = roomOf(prompt, svg) >= 54, S = 42;
    const X = side ? vb[0] + vb[2] + 8 : bx(2).x, Y = side ? bx(0).y : bx(0).y + bx(0).w + 28;
    svg.style.marginBottom = side ? '20px' : '70px';
    const p = (u, v) => [X + (1 - u) * S, Y + v * S];   // 좌우로 뒤집은 '물'
    const stroke = pts => path(on, pts.map((q, i) => `${i ? 'L' : 'M'}${p(q[0], q[1]).join(' ')}`).join(''), R, { w: 2.8 });
    const draw = [box(on, X, Y, S, S, 'ink', { w: 1.4 }), stroke([[.27, .12], [.73, .12], [.73, .34], [.27, .34], [.27, .12]]), stroke([[.14, .47], [.86, .47]]), stroke([[.5, .47], [.5, .6]]), stroke([[.26, .66], [.74, .66], [.74, .76], [.26, .76], [.26, .87], [.74, .87]])];
    return spec(`${n}번째 칸에 올 모양`, ['규칙에 따라 움직여 늘어놓은 글자'], [
      st('첫째 칸에서 둘째 칸은 180° 돌리기, 둘째 칸에서 셋째 칸은 위아래로 뒤집기예요.', '', [between2(0, '180°', B), between2(1, '위아래', G)], say(prompt, /규칙에 따라/), '이웃한 두 칸을 견주어 보기'),
      st('다음도 180° 돌리기, 위아래로 뒤집기예요. 다섯째 칸이 첫째 칸과 같으니 4칸마다 되풀이돼요.', '', [between2(2, '180°', B), between2(3, '위아래', G), frameAt(0, B), frameAt(4, B)], [], '4개마다 같은 모양'),
      st(`${n}번째는 4로 나눈 나머지를 보면 셋째 칸과 같아요.`, `${n} ÷ 4 = ${Math.floor(n / 4)} … ${n % 4}`, [frameAt(rest, R, 5), ...[0, 1, 2, 3].map(i => label(on, [bx(i).x + bx(i).w / 2, bx(i).y - 8], String(i + 1), i === rest ? R : 'ink', 12))], say(prompt, new RegExp(`${n}번째 칸`)), ''),
      st('셋째 칸 모양, 곧 물을 오른쪽으로 뒤집은 모양을 그려요.', '마지막 칸에 올 글자 모양 직접 그리기', [...draw, label(on, [X + S / 2, Y + S + 13], `${n}번째`, R, 12)], say(prompt, /모양을 그/), '')
    ]);
  };
  ORIG['4-1-u4-t2-3'] = ORIG['4-1s-u4-t14'] = mulGlyph;

  /* 여덟 자리(가~아) 위에서 ★ 따라가기 */
  const NAMES = '가나다라마바사아';
  const sectorBoard = (svg, texts, center, dy) => {
    const at = {};
    texts.forEach(t => { const s = t.textContent.trim(); if (s.length === 1 && NAMES.includes(s)) at[s] = [attr(t, 'x'), attr(t, 'y') + dy]; });
    if (Object.keys(at).length !== 8) return null;
    const vec = s => [at[s][0] - center[0], at[s][1] - center[1]];
    const nearest = v => { const u = a => { const l = Math.hypot(a[0], a[1]); return [a[0] / l, a[1] / l]; }; const w = u(v); return Object.keys(at).map(s => [s, Math.hypot(u(vec(s))[0] - w[0], u(vec(s))[1] - w[1])]).sort((a, b) => a[1] - b[1])[0][0]; };
    const go = (s, code) => { const m = K.M[code], v = vec(s); return nearest([m[0] * v[0] + m[1] * v[1], m[2] * v[0] + m[3] * v[1]]); };
    return { svg, at, nearest, go };
  };
  const hop = (on, b, from, to, col, shift = 0) => {
    if (from === to) return [circle(on, b.at[from], 13, col, { w: 1.8 })];
    const p = b.at[from], q = b.at[to], l = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = [-u[1] * shift, u[0] * shift];
    return arrow(on, [p[0] + u[0] * 12 + n[0], p[1] + u[1] * 12 + n[1]], [q[0] - u[0] * 12 + n[0], q[1] - u[1] * 12 + n[1]], col, 2.2);
  };
  const ringAt = (on, b, s, col) => circle(on, b.at[s], 11, col, { fill: .1, w: 2.4 });

  /* 순서를 바꿔 잘못 움직인 ★ 되돌리기 */
  ORIG['4-1-u4-t2-4'] = ({ question, prompt }) => {
    const svg = svgsOf(prompt)[0]; if (!svg) return null;
    const wrongAt = svg.getAttribute('data-wrong'), texts = live(svg, 'text').filter(t => attr(t, 'x') > 185);
    const b = sectorBoard(svg, texts, [250, 70], 0), moves = parseMoves(textOf(prompt)); if (!b || !wrongAt || moves.length !== 4) return null;
    const [r1, r2, w1, w2] = moves.map(codeOf);
    const mid = b.go(wrongAt, inverse(w2)), start = b.go(mid, inverse(w1)), after = b.go(start, r1), end = b.go(after, r2);
    if (end !== plain(question.answer)) return null;
    const on = onList(prompt, [svg])(svg), star = live(svg, 'text').find(t => t.textContent.trim() === '★');
    const undoName = c => (c === 'fh' ? '왼쪽으로 뒤집기' : c === 'r270' ? '시계 반대 방향으로 90° 돌리기' : name(c));
    return spec('바르게 움직였을 때 ★의 자리', ['바르게: 오른쪽 뒤집기 → 시계 90°', '잘못: 시계 90° → 오른쪽 뒤집기', `잘못 움직인 ★: ${wrongAt}`], [
      st(`잘못 움직인 ★은 ${wrongAt} 자리예요. 나중에 한 뒤집기부터 거꾸로 해요. ${undoName(inverse(w2))}를 하면 ${mid} 자리예요.`, `${wrongAt} → ${mid}`, [...(star ? [circle(on, [attr(star, 'x'), attr(star, 'y')], 11, B, { w: 2 })] : []), ringAt(on, b, wrongAt, B), ...hop(on, b, wrongAt, mid, B)], say(prompt, new RegExp(`${wrongAt} 자리`)), '나중에 한 것부터 거꾸로'),
      st(`이어서 ${undoName(inverse(w1))}를 하면 처음 자리 ${start}예요.`, `${mid} → ${start}`, [...hop(on, b, mid, start, B), ringAt(on, b, start, B)], say(prompt, /잘못하여/), ''),
      st(`처음 자리 ${start}에서 바르게 움직여요. 먼저 오른쪽으로 뒤집으면 ${after} 자리예요.`, `${start} → ${after}`, hop(on, b, start, after, G, 6), say(prompt, /\[오른쪽으로 뒤집기\]/), ''),
      st(`다음으로 시계 방향으로 90° 돌리면 ${end} 자리예요.`, `${after} → ${end}`, [...hop(on, b, after, end, R), ringAt(on, b, end, R)], say(prompt, /바르게 움직였다면/), '')
    ]);
  };

  /* 네 번 움직인 ★의 자리 */
  const trackStar = ({ question, prompt }) => {
    let b, start, moveText, svg;
    const sectors = live(prompt, 'svg[data-source41-eight-sector]')[0];
    if (sectors) {
      svg = sectors; start = svg.getAttribute('data-star-label'); moveText = textOf(prompt);
      b = sectorBoard(svg, live(svg, 'text.source41-plane-sector-label'), [70, 70], -5);
    } else {
      const all = svgsOf(prompt); if (all.length !== 2) return null;
      svg = all[1]; moveText = live(all[0], 'text').map(t => t.textContent.trim()).join(', ');
      b = sectorBoard(svg, live(svg, 'text'), [247, 69], 0); if (!b) return null;
      const star = live(svg, 'polygon').map(pointsOf).find(p => p.length === 10); if (!star) return null;
      start = b.nearest([star.reduce((a, p) => a + p[0], 0) / 10 - 69, star.reduce((a, p) => a + p[1], 0) / 10 - 69]);
    }
    const moves = parseMoves(moveText); if (!b || !start || moves.length !== 4) return null;
    const trail = [start]; moves.forEach(m => trail.push(b.go(trail[trail.length - 1], codeOf(m))));
    if (trail[4] !== plain(question.answer)) return null;
    const on = onList(prompt, [svg])(svg), used = {};
    const cols = [B, G, 'amber', R];
    const steps = moves.map((m, i) => {
      const from = trail[i], to = trail[i + 1], c = codeOf(m), key = [from, to].sort().join('');
      const shift = from === to ? 0 : [0, 8, -8, 14][(used[key] = (used[key] || 0) + 1) - 1];
      const flipWord = m.kind === 'flip' ? `${m.word}으로 ${m.n}번 뒤집기` : `${m.cw ? '시계' : '시계 반대'} 방향으로 ${m.deg}°씩 ${m.n}번 돌리기`;
      const rule = m.kind === 'flip' ? '같은 뒤집기 2번이면 처음 자리' : '360° 돌리면 처음 자리';
      const tail = c === 'id' ? `★은 ${from}에 그대로 있어요.` : `★은 ${from}에서 ${to}로 가요.`;
      return st(`${flipWord}: ${tail}`, why(m), [...(i === 0 ? [ringAt(on, b, start, 'ink')] : []), ...hop(on, b, from, to, cols[i], shift), ...(i === 3 ? [ringAt(on, b, to, R)] : [])], say(prompt, new RegExp(`${m.n}번`)), rule);
    });
    return spec('★이 있게 되는 자리', [`처음 자리: ${start}`, '네 가지 이동을 차례로'], steps);
  };
  ORIG['4-1-u4-t2-5'] = ORIG['4-1s-u4-t15'] = trackStar;

  /* 기본 모양을 돌려서 만든 묶음 세기 */
  const countTurned = ({ question, prompt }) => {
    const svg = live(prompt, 'svg[data-grid]')[0] || live(prompt, 'svg[data-rows][data-motif]')[0]; if (!svg) return null;
    const skill = !svg.hasAttribute('data-grid');
    const rows = (svg.getAttribute(skill ? 'data-rows' : 'data-grid') || '').split(skill ? ',' : '/').map(r => r.replace(/W/g, 'V'));
    if (rows.length !== 8 || rows.some(r => r.length !== 12)) return null;
    const turnSym = s => ({ U: 'R', R: 'V', V: 'L', L: 'U' }[s] || s);
    const turn = b => [b[2], b[0], b[3], b[1]].map(turnSym);
    const motif = [(svg.getAttribute('data-motif') || 'CUDD').split('')];
    for (let i = 1; i < 4; i += 1) motif.push(turn(motif[i - 1]));
    const found = [[], [], [], []];
    for (let r = 0; r < 4; r += 1) for (let c = 0; c < 6; c += 1) {
      const key = rows[2 * r].substr(2 * c, 2) + rows[2 * r + 1].substr(2 * c, 2);
      const k = motif.findIndex(m => m.join('') === key); if (k >= 0) found[k].push([c, r]);
    }
    const total = found.reduce((a, f) => a + f.length, 0); if (total !== firstNum(question.answer)) return null;
    const x0 = skill ? 4 : 6, cell = skill ? 20 : 24, vb = vbOf(svg);
    const on = onList(prompt, [svg])(svg);
    const cols = [B, G, 'amber', R], names = ['처음 모양', '90° 돌림', '180° 돌림', '270° 돌림'];
    const room = roomOf(prompt, svg), c = Math.max(12, Math.min(22, Math.floor((room - 20) / 2)));
    const place = i => [i < 2 ? vb[0] - 10 - 2 * c : vb[0] + vb[2] + 10, 14 + (i % 2) * (2 * c + 36)];
    const symbol = (s, x, y) => {
      const r = c * .32;
      if (s === 'C') return circle(on, [x, y], r, 'ink', { fill: .45, w: 1.2 });
      const pts = s === 'D' ? [[x, y - r], [x + r, y], [x, y + r], [x - r, y]] : s === 'U' ? [[x, y - r], [x + r, y + r * .8], [x - r, y + r * .8]] : s === 'V' ? [[x, y + r], [x + r, y - r * .8], [x - r, y - r * .8]] : s === 'R' ? [[x + r, y], [x - r * .8, y + r], [x - r * .8, y - r]] : [[x - r, y], [x + r * .8, y + r], [x + r * .8, y - r]];
      return path(on, pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join('') + 'Z', 'ink', { fill: 1, w: .8 });
    };
    const mini2 = i => { const [x, y] = place(i); return [box(on, x, y, 2 * c, 2 * c, cols[i], { fill: .07, w: 2.4 }), line(on, [x + c, y], [x + c, y + 2 * c], '#b5b5b5', .9), line(on, [x, y + c], [x + 2 * c, y + c], '#b5b5b5', .9), ...motif[i].map((s, j) => symbol(s, x + c * (j % 2 + .5), y + c * (Math.floor(j / 2) + .5))), label(on, [x + c, y + 2 * c + 14], names[i], cols[i], 11)]; };
    const frames = i => found[i].map(([bc, br]) => box(on, x0 + bc * 2 * cell + 2.5, x0 + br * 2 * cell + 2.5, 2 * cell - 5, 2 * cell - 5, cols[i], { fill: .13, w: 3 }));
    return spec('기본 모양을 돌려서 만든 모양의 수', ['2칸×2칸 기본 모양', '굵은 선으로 나눈 24묶음'], [
      st('기본 모양을 90°씩 돌리면 네 가지가 나와요. 돌리면 세모가 가리키는 방향도 함께 바뀌어요.', '', [0, 1, 2, 3].flatMap(mini2), say(prompt, /돌려서 만든/), '돌리기는 자리와 방향이 함께 바뀜'),
      st('처음 모양(360° 돌린 모양)과 같은 묶음을 찾아 파란 테두리를 해요.', `${found[0].length}개`, frames(0), [], '뒤집어야 나오는 모양은 세지 않기'),
      st('90° 돌린 모양과 같은 묶음은 초록 테두리예요.', `${found[1].length}개`, frames(1), [], ''),
      st('180° 돌린 모양과 같은 묶음은 노란 테두리예요.', `${found[2].length}개`, frames(2), [], ''),
      st('270° 돌린 모양과 같은 묶음은 빨간 테두리예요. 모두 더해요.', `${found.map(f => f.length).join(' + ')} = ${total}(개)`, frames(3), say(prompt, /모두 몇 개/), '')
    ]);
  };
  ORIG['4-1-u4-t2-7'] = ORIG['4-1s-u4-t18'] = countTurned;

  /* 타일을 이어 붙여 만드는 원의 가장 많은 수 */
  const maxCircles = ({ question, prompt }) => {
    const svgs = svgsOf(prompt); if (!svgs.length) return null;
    const gridSvg = live(prompt, 'svg.source41-e3-grid')[0];
    let g, tile, leaf, ratio, tileSvg;
    if (gridSvg) {
      tileSvg = live(prompt, 'svg.source41-e3-tile')[0]; if (!tileSvg) return null;
      g = { x0: 22, y0: 22, cw: 34, ch: 34, cols: +gridSvg.getAttribute('data-cols'), rows: +gridSvg.getAttribute('data-rows'), svg: gridSvg };
      leaf = tileSvg.getAttribute('data-tile-art') === 'diagonal-leaf'; ratio = leaf ? 1 : 28 / 80; tile = { x: 15, y: 15, s: 80 };
    } else {
      const svg = svgs[0]; tileSvg = svg;
      const first = live(svg, 'rect')[0]; tile = { x: attr(first, 'x'), y: attr(first, 'y'), s: attr(first, 'width') };
      leaf = !live(svg, 'path').some(p => /Z\s*$/.test(p.getAttribute('d') || '') && /A/.test(p.getAttribute('d') || ''));
      ratio = leaf ? 1 : .5;
      const found = lineGrids(svg).filter(q => q.cols >= 4).sort((a, b) => b.cols - a.cols)[0];
      if (found) g = { x0: found.x0, y0: found.y0, cw: found.cw, ch: found.ch, cols: found.cols, rows: found.rows, svg };
      else {
        const rects = live(svg, 'rect').filter(r => attr(r, 'width') === 27); if (!rects.length) return null;
        const x0 = Math.min(...rects.map(r => attr(r, 'x'))), y0 = Math.min(...rects.map(r => attr(r, 'y')));
        g = { x0, y0, cw: 27, ch: 27, cols: Math.round((Math.max(...rects.map(r => attr(r, 'x'))) - x0) / 27) + 1, rows: Math.round((Math.max(...rects.map(r => attr(r, 'y'))) - y0) / 27) + 1, svg };
      }
    }
    if (!(g.cols >= 4 && g.rows >= 3)) return null;
    const all = [], pick = [];
    for (let y = 1; y < g.rows; y += 1) for (let x = 1; x < g.cols; x += 1) { all.push([x, y]); if ((x + y) % 2 === 0) pick.push([x, y]); }
    if (pick.length !== firstNum(question.answer)) return null;
    const on = onList(prompt, [tileSvg, g.svg]);
    g.on = on(g.svg); const t = on(tileSvg), rad = ratio * g.cw, s = tile.s;
    const arcs = leaf
      ? [path(t, `M${tile.x} ${tile.y + s}A${s} ${s} 0 0 1 ${tile.x + s} ${tile.y}`, B, { w: 3 }), path(t, `M${tile.x} ${tile.y + s}A${s} ${s} 0 0 0 ${tile.x + s} ${tile.y}`, G, { w: 3 })]
      : [path(t, `M${tile.x + ratio * s} ${tile.y}A${ratio * s} ${ratio * s} 0 0 1 ${tile.x} ${tile.y + ratio * s}`, B, { w: 3 }), path(t, `M${tile.x + s - ratio * s} ${tile.y + s}A${ratio * s} ${ratio * s} 0 0 1 ${tile.x + s} ${tile.y + s - ratio * s}`, G, { w: 3 })];
    if (leaf && gridSvg) { arcs.length = 0; arcs.push(path(t, 'M15 15C54 15 95 56 95 95', B, { w: 3 }), path(t, 'M95 95C56 95 15 54 15 15', G, { w: 3 })); }
    const pt = p => xy(g, p);
    const one = (p, col, w) => circle(g.on, pt(p), rad, col, { fill: .04, w: w || 2.2 });
    const dots = (list, col, r) => list.map(p => circle(g.on, pt(p), r || 3, col, { fill: 1 }));
    const a = all[0], b = [a[0] + 1, a[1]], pa = pt(a), pb = pt(b), mx = (pa[0] + pb[0]) / 2;
    const nums = pick.map((p, i) => label(g.on, [pt(p)[0], pt(p)[1] + 4.5], String(i + 1), R, 13));
    return spec('만들 수 있는 원의 가장 많은 수', [leaf ? '뒤집어 가며 이어 붙이기' : '돌리거나 뒤집어 이어 붙이기', `가로 ${g.cols}칸, 세로 ${g.rows}칸`], [
      st('타일 한 장에는 원의 4분의 1 선이 두 개 있어요. 마주 보는 두 꼭짓점이 두 원의 중심이에요.', '', arcs, say(prompt, /주어진 모양|잎 모양 타일|원 조각이 있는 타일/), '4분의 1이 4개 모이면 원 1개'),
      st('원이 되려면 한 점 둘레의 4칸에 원 조각이 모여야 해요. 중심이 될 수 있는 점은 판 안쪽의 꼭짓점이에요.', `${g.cols - 1} × ${g.rows - 1} = ${all.length}(곳)`, [...dots(all, '#8a8a8a'), one(a, B, 2.6)], say(prompt, /원(을|은)? (가장 많아야 |최대 )?몇 개/), ''),
      st('한 칸은 마주 보는 두 꼭짓점 쪽에만 조각이 있어요. 그래서 옆으로 이웃한 두 점에는 함께 원을 만들 수 없어요.', '', [circle(g.on, pa, 5.5, R, { w: 2.2 }), circle(g.on, pb, 5.5, R, { w: 2.2 }), line(g.on, [mx - 5, pa[1] - 5], [mx + 5, pa[1] + 5], R, 2.6), line(g.on, [mx - 5, pa[1] + 5], [mx + 5, pa[1] - 5], R, 2.6)], [], ''),
      st('바둑판 무늬처럼 한 점씩 건너서 원을 만들면 가장 많아요.', '', pick.map(p => one(p, B)), [], '한 칸 건너 하나씩 고르기'),
      st('만든 원에 번호를 붙여 세어요.', `원 ${pick.length}개`, nums, [], '')
    ]);
  };
  ORIG['4-1-u4-t3'] = ORIG['4-1s-u4-t25'] = ORIG['4-1-u4-t3-6'] = ORIG['4-1s-u4-t31'] = ORIG['4-1i-u4-p63-mission-5'] = maxCircles;

  /* ============ 개념탐구 3: 규칙 있는 무늬 ============ */
  const fromHtml = html => { const t = document.createElement('template'); t.innerHTML = String(html || ''); return t.content; };
  const dPath = (on, pts, col, o = {}) => path(on, pts.map((p, i) => `${i ? 'L' : 'M'}${Math.round(p[0] * 10) / 10} ${Math.round(p[1] * 10) / 10}`).join('') + (o.open ? '' : 'Z'), col, o);

  /* 예제 3-1: 세모가 왼쪽에 있는 무늬의 수 */
  ORIG['4-1-u4-t3-2'] = ({ question, prompt }) => {
    const tiles = live(prompt, 'svg[data-triangle-position]'); if (tiles.length !== 4) return null;
    const pos = tiles.map(s => s.getAttribute('data-triangle-position')), text = textOf(prompt);
    const want = { 왼: 'left', 오: 'right', 위: 'top', 아: 'bottom' }[((text.match(/세모가 (왼|오|위|아)/) || [])[1])];
    const n = +(text.match(/(\d+)번째까지/) || [])[1], k = pos.indexOf(want) + 1; if (!want || !n || !k) return null;
    const count = Math.floor((n - k) / 4) + 1; if (count !== firstNum(question.answer)) return null;
    const on = onList(prompt, tiles);
    const where = { top: [55, 31], left: [31, 55], bottom: [55, 79], right: [79, 55] }, word = { top: '위', left: '왼쪽', bottom: '아래', right: '오른쪽' };
    const ring = (i, col) => circle(on(tiles[i]), where[pos[i]], 11, col, { fill: .08, w: 2.4 });
    const tag = i => label(on(tiles[i]), [55, 108], `${i + 1}, ${i + 5}, ${i + 9} …번째`, i === k - 1 ? R : G, 11);
    const frameTile = i => box(on(tiles[i]), 11, 11, 88, 88, R, { fill: .05, w: 3 });
    return spec(`세모가 ${word[want]}에 있는 무늬가 나오는 횟수`, ['시계 반대 방향으로 90°씩 돌아감', `${n}번째까지`], [
      st('세모의 자리만 따라가요. 위 → 왼쪽 → 아래 → 오른쪽으로 옮겨 가요.', '', tiles.map((s, i) => ring(i, B)), say(prompt, /시계 반대 방향으로 90°씩/), ''),
      st('90°씩 4번 돌면 처음 모양이에요. 그래서 4개마다 되풀이돼요.', '', tiles.map((s, i) => tag(i)), [], '4번마다 같은 모양'),
      st(`세모가 ${word[want]}에 있는 것은 ${k}번째, ${k + 4}번째, ${k + 8}번째, …예요.`, '', [frameTile(k - 1), ring(k - 1, R)], say(prompt, /세모가 (왼쪽|오른쪽|위|아래)에/), ''),
      st(`${n}번째까지 몇 번 나오는지 4개씩 묶어요.`, `${n} ÷ 4 = ${Math.floor(n / 4)} … ${n % 4}  →  ${count}번`, [label(on(tiles[k - 1]), [55, 3], `모두 ${count}번`, R, 13)], say(prompt, new RegExp(`${n}번째까지`)), n % 4 >= k ? '나머지 안에도 한 번 더 있음' : '')
    ]);
  };

  /* 예제 3-2: 띠무늬의 n번째 칸 */
  ORIG['4-1-u4-t3-3'] = ({ question, prompt }) => {
    const svg = svgsOf(prompt)[0]; if (!svg) return null;
    const rects = live(svg, 'rect'), strip = rects.filter(r => attr(r, 'width') === 46).slice(1), choices = rects.filter(r => attr(r, 'width') === 38);
    const n = +(textOf(prompt).match(/(\d+)번째 칸/) || [])[1], moves = parseMoves(textOf(prompt)); if (strip.length !== 5 || choices.length !== 4 || !n || moves.length !== 2) return null;
    const corner = { TL: [0, 0], TR: [1, 0], BR: [1, 1], BL: [0, 1] }, key = p => Object.keys(corner).find(k => String(corner[k]) === String(p));
    const seq = [svg.getAttribute('data-start')]; if (!corner[seq[0]]) return null;
    for (let i = 1; i < 5; i += 1) seq.push(key(movePoint(codeOf(moves[(i - 1) % 2]), corner[seq[i - 1]], 1, 1)));
    if (seq[4] !== seq[0]) return null;
    const rest = (n - 1) % 4, want = seq[rest], no = '①②③④'.indexOf(plain(question.answer)); if (no < 0) return null;
    const startOf = r => { const p = live(svg, 'path').map(e => (e.getAttribute('d') || '').match(/^M\s*([\d.]+)[ ,]+([\d.]+)\s*L/)).filter(Boolean).find(m => +m[1] >= attr(r, 'x') - 1 && +m[1] <= attr(r, 'x') + attr(r, 'width') + 1 && +m[2] >= attr(r, 'y') - 1 && +m[2] <= attr(r, 'y') + attr(r, 'width') + 1); return p ? key([Math.round((+p[1] - attr(r, 'x')) / attr(r, 'width')), Math.round((+p[2] - attr(r, 'y')) / attr(r, 'width'))]) : null; };
    if (startOf(choices[no]) !== want || startOf(strip[0]) !== seq[0] || startOf(strip[1]) !== seq[1]) return null;
    const on = onList(prompt, [svg])(svg);
    const sector = (r, c, col) => { const x = attr(r, 'x'), y = attr(r, 'y'), s = attr(r, 'width'), a = s * .55, [u, v] = corner[c], X = x + u * s, Y = y + v * s, dx = u ? -a : a, dy = v ? -a : a, sweep = (u + v) % 2 ? 0 : 1; return path(on, `M${X} ${Y}L${X + dx} ${Y}A${a} ${a} 0 0 ${sweep} ${X} ${Y + dy}Z`, col, { fill: .4, w: 2 }); };
    const frameAt = (r, col) => box(on, attr(r, 'x') + 2, attr(r, 'y') + 2, attr(r, 'width') - 4, attr(r, 'width') - 4, col, { fill: .04, w: 3 });
    const wordOf = { TL: '왼쪽 위', TR: '오른쪽 위', BR: '오른쪽 아래', BL: '왼쪽 아래' };
    return spec(`${n}번째 칸의 모양`, ['오른쪽 뒤집기, 아래쪽 뒤집기를 번갈아'], [
      st(`2번째 칸을 아래쪽으로 뒤집으면 3번째 칸이에요. 색칠한 부분이 ${wordOf[seq[2]]}에 가요.`, '', [sector(strip[2], seq[2], B)], say(prompt, /아래쪽으로\s*뒤집어/), ''),
      st(`이어서 오른쪽으로 뒤집으면 4번째 칸(${wordOf[seq[3]]}), 다시 아래쪽으로 뒤집으면 5번째 칸이에요.`, '', [sector(strip[3], seq[3], B), sector(strip[4], seq[4], B)], say(prompt, /번갈아 되풀이/), ''),
      st('5번째 칸이 1번째 칸과 같아요. 4칸마다 되풀이돼요.', `${n} ÷ 4 = ${Math.floor(n / 4)} … ${n % 4}`, [frameAt(strip[0], G), frameAt(strip[4], G)], say(prompt, new RegExp(`${n}번째 칸`)), '4칸마다 같은 모양'),
      st(`${n}번째 칸은 ${rest + 1}번째 칸과 같아요. 색칠한 부분이 ${wordOf[want]}인 것을 골라요.`, `${n}번째 = ${rest + 1}번째`, [frameAt(strip[rest], R), frameAt(choices[no], R), sector(choices[no], want, R)], say(prompt, /고르세요/), '')
    ]);
  };

  /* 예제 3-4: 90°씩 돌려 이어 붙인 6×6 무늬 */
  ORIG['4-1-u4-t3-5'] = ({ question, prompt }) => {
    const svg = live(prompt, 'svg[data-cells]')[0], done = fromHtml(question.solution).querySelector('svg[data-cells]'); if (!svg || !done) return null;
    const all = decode(svg, 'data-cells'), full = decode(done, 'data-cells');
    const part = (list, k) => list.filter(c => c[0] >= 6 * k && c[0] < 6 * k + 6).map(c => [c[0] - 6 * k, c[1]]);
    const base = part(all, 0), seen = part(all, 1);
    const left = list => list.filter(c => c[0] < 3);
    const code = ['r90', 'r270'].find(c => cellKey(left(cellsMove(c, base, 6, 6))) === cellKey(left(seen))); if (!code) return null;
    const second = cellsMove(code, base, 6, 6), third = cellsMove(code, second, 6, 6);
    if (cellKey(second) !== cellKey(part(full, 1)) || cellKey(third) !== cellKey(part(full, 2))) return null;
    const g = { x0: 20, y0: 20, cw: 22, ch: 22, cols: 18, rows: 6, svg }; g.on = onList(prompt, [svg])(svg);
    const shift = (list, k) => list.map(c => [c[0] + 6 * k, c[1]]);
    const area = (c, r, w, h, col) => box(g.on, g.x0 + c * 22, g.y0 + r * 22, w * 22, h * 22, col, { fill: .05, w: 3 });
    const turnWord = code === 'r90' ? '시계 방향' : '시계 반대 방향';
    const topTo = code === 'r90' ? 11 : 6;
    const rest = second.filter(c => c[0] >= 3);
    const same = cellKey(third) === cellKey(base);
    return spec('남은 칸 채우기', ['6×6 무늬를 90°씩 돌려 세 구역', '둘째 구역은 앞 3열만 보임'], [
      st(`둘째 구역의 보이는 3열과 맞추어 보면 첫 구역을 ${turnWord}으로 90° 돌린 모양이에요.`, '', [area(0, 0, 6, 6, B), area(6, 0, 3, 6, G), ...cells(g, shift(left(second), 1), G, { fill: .15 })], say(prompt, /90°씩 돌려/), '보이는 칸으로 돌린 방향 확인'),
      st(`90° 돌리면 첫 구역의 맨 윗줄이 ${code === 'r90' ? '오른쪽' : '왼쪽'} 끝 세로줄이 돼요.`, '', [area(0, 0, 6, 1, R), area(topTo, 0, 1, 6, R)], [], '한 줄씩 옮겨 보기'),
      st('나머지 줄도 같은 방법으로 옮겨 둘째 구역의 남은 3열을 채워요.', '', cells(g, shift(rest, 1), R, { fill: .6 }), say(prompt, /남은 칸/), ''),
      st(same ? '셋째 구역은 90°를 한 번 더 돌려요. 처음 무늬를 180° 돌린 것인데, 이 무늬는 180° 돌려도 같아서 첫 구역과 똑같아요.' : '셋째 구역은 둘째 구역을 90° 더 돌려 채워요.', '90° + 90° = 180°', [area(12, 0, 6, 6, B), ...cells(g, shift(third, 2), B, { fill: .6 })], say(prompt, /세 구역/), '')
    ]);
  };

  /* Mission 2: 20번째 무늬 */
  ORIG['4-1-u4-t3-7'] = ({ question, prompt }) => {
    const tiles = live(prompt, 'svg.source41-e3-tile'); if (tiles.length !== 8) return null;
    const places = tiles.slice(1).map(s => +s.getAttribute('data-position'));
    const n = +(textOf(prompt).match(/(\d+)번째 칸/) || [])[1]; if (places.join() !== '2,3,4,17,18,19,20' || n !== 20) return null;
    const codeAt = k => compose(Array((k - 1) % 4).fill('r270'));
    const sol = fromHtml(question.solution).querySelector('svg[data-rotation]');
    if (!sol || codeAt(20) !== 'r90' || sol.getAttribute('data-rotation') !== '90') return null;
    const all = [tiles[0], ...tiles.slice(1)], on = onList(prompt, tiles);
    const at = k => all[[1, 2, 3, 4, 17, 18, 19, 20].indexOf(k)];
    const P = code => p => { const q = movePoint(code, p, 1, 1); return [15 + 80 * q[0], 15 + 80 * q[1]]; };
    const shape = (k, col) => { const s = at(k), t = on(s), f = P(codeAt(k)); return [
      dPath(t, [[.5, .5], [1, 0], [1, 1], [0, 1]].map(f), col, { fill: .45, w: 2 }),
      line(t, f([0, 0]), f([.5, .5]), col, 2), line(t, f([.5, .5]), f([0, 1]), col, 2), line(t, f([.5, .5]), f([1, 0]), col, 2), line(t, f([.5, .5]), f([1, 1]), col, 2)]; };
    return spec(`${n}번째 칸의 모양`, ['시계 반대 방향으로 90°씩 돌려 이어 붙이기'], [
      st('첫 무늬를 시계 반대 방향으로 90° 돌리면 2번째 칸이에요.', '', shape(2, B), say(prompt, /시계 반대 방향으로 90°/), ''),
      st('같은 방법으로 한 번씩 더 돌려 3번째, 4번째 칸을 그려요.', '', [...shape(3, B), ...shape(4, B)], [], ''),
      st('4번 돌리면 처음 모양이니까 17번째는 1번째, 18번째는 2번째, 19번째는 3번째와 같아요.', '90° × 4 = 360°', [...shape(17, G), ...shape(18, G), ...shape(19, G)], [], '4번마다 같은 모양'),
      st('20번째는 4번째와 같아요. 처음 모양을 시계 방향으로 90° 돌린 모양이에요.', `${n} ÷ 4 = ${n / 4} (나머지 없음)`, shape(20, R), say(prompt, new RegExp(`${n}번째 칸`)), '')
    ]);
  };

  /* Mission 3: 네 번마다 되풀이되는 두 줄 무늬 */
  ORIG['4-1-u4-t3-8'] = ({ question, prompt }) => {
    const svg = live(prompt, 'svg[data-top]')[0], done = fromHtml(question.solution).querySelector('svg[data-top]'); if (!svg || !done) return null;
    const cellsOf = (root, i) => [...root.querySelectorAll(`g[data-panel-index="${i}"] rect.source41-e3-fill`)].filter(r => !r.closest('.ad-layer')).map(r => [attr(r, 'x'), attr(r, 'y')]);
    const local = (root, i) => { const row = Math.floor(i / 8), col = i % 8; return cellsOf(root, i).map(([x, y]) => [x - 9 - 62 * col, y - 10 - 62 * row]); };
    for (const row of [0, 8]) {
      if (cellKey(local(svg, row)) !== cellKey(local(svg, row + 4))) return null;
      for (const col of [5, 6, 7]) { if (cellsOf(svg, row + col).length || cellKey(local(done, row + col)) !== cellKey(local(svg, row + col - 4))) return null; }
    }
    const on = onList(prompt, [svg])(svg);
    const frameAt = (i, col) => box(on, 9 + 62 * (i % 8) + 2, 10 + 62 * Math.floor(i / 8) + 2, 58, 58, col, { fill: .04, w: 3 });
    const copy = (i, col) => local(svg, i - 4).map(([x, y]) => box(on, x + 9 + 62 * (i % 8), y + 10 + 62 * Math.floor(i / 8), 14, 14, col, { fill: .55, w: 1.5 }));
    const pairs = [B, G, 'amber'];
    const fillRow = row => [1, 2, 3].flatMap((c, k) => [frameAt(row + c, pairs[k]), ...copy(row + c + 4, pairs[k])]);
    return spec('뒤의 빈칸 세 칸씩 채우기', ['네 번마다 되풀이'], [
      st('위, 아래 줄 모두 5번째 칸이 1번째 칸과 같아요. 4칸마다 되풀이돼요.', '', [0, 4, 8, 12].map(i => frameAt(i, R)), say(prompt, /네 번마다 되풀이/), '4칸마다 같은 모양'),
      st('위 줄의 6, 7, 8번째 칸에는 2, 3, 4번째 칸과 같은 모양을 그려요. 같은 색끼리 짝이에요.', '', fillRow(0), say(prompt, /뒤의\s*빈칸 세 칸씩/), ''),
      st('아래 줄도 같은 방법으로 채워요.', '6번째 = 2번째, 7번째 = 3번째, 8번째 = 4번째', fillRow(8), [], '')
    ]);
  };

  /* Mission 4: 띠무늬의 완전한 원 */
  ORIG['4-1-u4-t3-9'] = ({ question, prompt }) => {
    const svg = svgsOf(prompt)[0]; if (!svg) return null;
    const n = +(textOf(prompt).match(/(\d+)칸인 띠무늬/) || [])[1]; if (!n || +svg.getAttribute('data-n') !== n) return null;
    const pairs = Math.floor(n / 2), total = n + pairs; if (total !== firstNum(question.answer)) return null;
    const on = onList(prompt, [svg])(svg);
    const small = [[124, 64.8], [208, 64.8], [244, 64.8]];
    const x = (cx, cy) => [line(on, [cx - 4, cy - 4], [cx + 4, cy + 4], '#8a8a8a', 2), line(on, [cx - 4, cy + 4], [cx + 4, cy - 4], '#8a8a8a', 2)];
    return spec('완전한 원의 수', ['오른쪽으로 뒤집어 이어 붙이기', `모두 ${n}칸`], [
      st('한 칸마다 안쪽에 작은 원이 1개씩 있어요.', `작은 원: ${n}개`, small.flatMap((c, i) => [circle(on, c, 11, B, { fill: .08, w: 2.4 }), label(on, [c[0], c[1] + 4.5], String(i + 1), B, 12)]), say(prompt, new RegExp(`${n}칸`)), ''),
      st('1번째 칸의 오른쪽 반원은 뒤집은 2번째 칸의 반원과 만나 원 1개가 돼요.', '', [circle(on, [166, 46.8], 15, R, { fill: .1, w: 2.8 })], say(prompt, /오른쪽으로 뒤집어/), '뒤집으면 마주 보는 변이 같아짐'),
      st('2번째와 3번째 칸 사이에는 반원이 없어요. 위쪽 반원은 만날 짝이 없어서 세지 않아요.', '', [...x(226, 46.8), ...x(143.5, 17), ...x(188.5, 17)], say(prompt, /반원은 세지 않습니다/), ''),
      st('두 칸씩 짝을 지을 때마다 원이 1개 생겨요.', `${n} ÷ 2 = ${pairs}${n % 2 ? ` … ${n % 2}` : ''}  →  ${pairs}개`, [label(on, [166, 19], '짝 1개', R, 11)], [], ''),
      st('작은 원과 두 칸이 만나 생긴 원을 더해요.', `${n} + ${pairs} = ${total}(개)`, [], say(prompt, /모두 몇 개/), '')
    ]);
  };

  /* Mission 5: 두 가지 기본 타일 */
  ORIG['4-1-u4-t3-10'] = ({ question, prompt }) => {
    const svg = live(prompt, 'svg[data-mosaic]')[0]; if (!svg) return null;
    const list = decode(svg, 'data-mosaic'), sols = [...fromHtml(question.solution).querySelectorAll('svg[data-tile-type]')];
    if (list.length !== 12 || sols.map(s => s.getAttribute('data-tile-type')).join() !== 'curve,corner' || sols.some(s => s.getAttribute('data-rotation') !== '0') || new Set(list.map(t => t.tileType)).size !== 2) return null;
    const on = onList(prompt, [svg])(svg), vb = vbOf(svg);
    const cell = i => [58 * (i % 6), 58 * Math.floor(i / 6)];
    const frames = (type, col) => list.map((t, i) => (t.tileType === type ? box(on, cell(i)[0] + 4, cell(i)[1] + 4, 50, 50, col, { fill: .05, w: 2.6 }) : null)).filter(Boolean);
    const s = Math.max(40, Math.min(58, roomOf(prompt, svg) - 12)), k = s / 58;
    const lx = vb[0] - 8 - s, rx = vb[0] + vb[2] + 8, y = 20;
    const frameT = (x, col) => box(on, x, y, s, s, col, { fill: .03, w: 2.2 });
    const q = (a, b) => `${Math.round((lx + a * k) * 10) / 10} ${Math.round((y + b * k) * 10) / 10}`;
    const curve = path(on, `M${q(0, 0)}C${q(35, 9)} ${q(35, 49)} ${q(0, 58)}C${q(19, 43)} ${q(19, 15)} ${q(0, 0)}Z`, B, { fill: .6, w: 1.6 });
    const sq = box(on, rx + 40 * k, y + 40 * k, 18 * k, 18 * k, G, { fill: .6, w: 1.6 });
    const nc = list.filter(t => t.tileType === 'curve').length;
    return spec('사용한 두 기본 타일', ['돌려서 같아지면 같은 타일'], [
      st('초승달 모양이 있는 칸을 모두 찾아요. 놓인 방향만 달라요.', `${nc}칸`, frames('curve', B), say(prompt, /돌려서 같아지는 것은 같은 타일/), '돌려도 모양과 크기는 그대로'),
      st('작은 네모 조각이 있는 칸을 모두 찾아요.', `${list.length - nc}칸`, frames('corner', G), [], ''),
      st('첫째 기본 타일은 초승달 모양 타일이에요.', '', [frameT(lx, B), curve, label(on, [lx + s / 2, y + s + 14], '타일 1', B, 12)], say(prompt, /두 기본 타일/), ''),
      st('둘째 기본 타일은 한 모서리에 작은 네모가 있는 타일이에요.', '', [frameT(rx, G), sq, label(on, [rx + s / 2, y + s + 14], '타일 2', G, 12)], say(prompt, /그리세요/), '')
    ]);
  };

  /* Mission 6: 투명 타일 두 장 */
  ORIG['4-1-u4-t3-11'] = ({ question, prompt }) => {
    const tile = live(prompt, 'svg[data-corner]')[0], pair = live(prompt, 'svg[data-empty-pair]')[0]; if (!tile || !pair) return null;
    const P = { ul: [0, 0], ur: [1, 0], lr: [1, 1], ll: [0, 1] }, key = p => Object.keys(P).find(k => String(P[k]) === String(p));
    const turn = (c, code) => key(movePoint(code, P[c], 1, 1));
    const orbit = ([a, b]) => [[a, b], [turn(b, 'r180'), turn(a, 'r180')], [turn(b, 'fh'), turn(a, 'fh')], [turn(a, 'fv'), turn(b, 'fv')]].map(String);
    const classes = new Set(), names = Object.keys(P);
    names.forEach(a => names.forEach(b => classes.add(orbit([a, b]).sort()[0])));
    const reps = [...fromHtml(question.solution).querySelectorAll('svg[data-pair]')].map(s => s.getAttribute('data-pair').split(','));
    if (classes.size !== firstNum(question.answer) || reps.length !== classes.size || new Set(reps.map(r => orbit(r).sort()[0])).size !== classes.size) return null;
    const on = onList(prompt, [tile, pair]), t = on(tile), p = on(pair);
    pair.style.marginBottom = '112px';
    const u = 32, gapX = 12, x0 = 105 - (6 * u + 2 * gapX) / 2, y0 = 126;
    const sector = (x, y, c, col) => { const [a, b] = P[c], X = x + a * u, Y = y + b * u, dx = a ? -u : u, dy = b ? -u : u, sweep = (a + b) % 2 ? 0 : 1; return path(p, `M${X} ${Y}L${X + dx} ${Y}A${u} ${u} 0 0 ${sweep} ${X} ${Y + dy}Z`, col, { fill: .4, w: 1.5 }); };
    const mini2 = (i, col) => { const x = x0 + (i % 3) * (2 * u + gapX), y = y0 + Math.floor(i / 3) * (u + 18); return [box(p, x, y, u, u, 'ink', { w: 1.2 }), box(p, x + u, y, u, u, 'ink', { w: 1.2 }), sector(x, y, reps[i][0], col), sector(x + u, y, reps[i][1], col), label(p, [x + u, y + u + 13], CIRC[i], col, 12)]; };
    return spec('서로 다른 모양의 수', ['타일 두 장을 두 칸에 붙이기', '돌리거나 뒤집어 같으면 같은 모양'], [
      st('타일 한 장은 놓는 방향이 4가지예요. 두 장이면 곱해서 16가지가 나와요.', '4 × 4 = 16(가지)', [label(t, [50, 4], '4방향', B, 12), label(p, [55, 55], '4방향', B, 15), label(p, [135, 55], '4방향', B, 15)], say(prompt, /투명 타일 두 장/), ''),
      st('완성한 모양 전체를 돌리거나 뒤집어 겹쳐지는 것은 한 가지로 묶어요. 먼저 왼쪽 타일의 모서리가 왼쪽 아래인 것부터 찾아요.', '', [0, 1, 2].flatMap(i => mini2(i, B)), say(prompt, /돌리거나 뒤집어 같으면/), '같은 모양은 한 번만'),
      st('앞의 것과 겹치지 않는 모양을 더 찾아요.', '', [3, 4, 5].flatMap(i => mini2(i, G)), [], ''),
      st('16가지를 묶으면 서로 다른 모양이 남아요.', `서로 다른 모양: ${classes.size}가지`, [], say(prompt, /모두 몇 가지/), '')
    ]);
  };

  /* ============ 개념탐구 4: 숫자·시계·카드·바둑돌 ============ */
  const TURN = { 0: 0, 1: 1, 2: 2, 5: 5, 6: 9, 8: 8, 9: 6 };
  const turnText = s => { const d = String(s).split('').reverse().map(c => TURN[c]); return d.some(v => v === undefined) ? null : d.join(''); };
  const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 5: 'acdfg', 6: 'acdefg', 8: 'abcdefg', 9: 'abcdfg' };
  const BARS = { a: [[7, 4.5], [37, 4.5]], b: [[40.5, 7], [40.5, 37]], c: [[40.5, 43], [40.5, 73]], d: [[7, 76.5], [37, 76.5]], e: [[4.5, 43], [4.5, 73]], f: [[4.5, 7], [4.5, 37]], g: [[7, 40.5], [37, 40.5]] };
  /* 일곱 조각 숫자 하나를 (x,y)에 k배로 */
  const digit = (on, d, x, y, k, col) => SEG[d].split('').map(s => line(on, [x + BARS[s][0][0] * k, y + BARS[s][0][1] * k], [x + BARS[s][1][0] * k, y + BARS[s][1][1] * k], col, Math.max(2.4, 4.6 * k)));
  const comma = v => Number(v).toLocaleString('en-US');
  /* 그림 아래로 나가는 판서의 자리, 숫자 뒤 조사 */
  const below = (svg, px) => { svg.style.marginBottom = `${px}px`; };
  const vowelEnd = n => ['2', '4', '5', '9'].includes(String(n).slice(-1)) && !/0$/.test(String(n));
  const eul = n => `${n}${vowelEnd(n) ? '를' : '을'}`, ga = n => `${n}${vowelEnd(n) ? '가' : '이'}`, wa = n => `${n}${vowelEnd(n) ? '와' : '과'}`;

  /* 개념탐구 4: 수 카드로 만든 세 자리 수와 180° 돌린 수의 가장 작은 차 */
  const smallestGap = ({ question, prompt }) => {
    const svg = svgsOf(prompt)[0]; if (!svg) return null;
    const digits = (svg.getAttribute('data-cards') || (svg.getAttribute('aria-label') || '').replace(/\D/g, '')).split('').map(Number); if (digits.length !== 5 || digits.some(d => TURN[d] === undefined)) return null;
    const boxes = live(svg, 'rect').filter(r => attr(r, 'width') >= 28); if (boxes.length !== 5) return null;
    const list = [];
    digits.forEach(a => digits.forEach(b => digits.forEach(c => {
      if (!a || new Set([a, b, c]).size !== 3) return;
      const x = a * 100 + b * 10 + c, y = TURN[c] * 100 + TURN[b] * 10 + TURN[a];
      if (x > y && TURN[c]) list.push({ x, y, d: x - y, ds: [a, b, c] });
    })));
    list.sort((p, q) => p.d - q.d);
    const best = list[0]; if (!best || list[1].d === best.d || best.d !== firstNum(question.answer)) return null;
    below(svg, 20);
    const on = onList(prompt, [svg])(svg);
    const mid = i => attr(boxes[i], 'x') + attr(boxes[i], 'width') / 2, bottom = attr(boxes[0], 'y') + attr(boxes[0], 'height');
    const turned = digits.map((d, i) => label(on, [mid(i), bottom + 15], `→ ${TURN[d]}`, d === TURN[d] ? G : R, 13));
    const at = d => digits.indexOf(d);
    const frameCard = (d, col) => box(on, attr(boxes[at(d)], 'x') - 3, attr(boxes[at(d)], 'y') - 3, attr(boxes[at(d)], 'width') + 6, attr(boxes[at(d)], 'height') + 6, col, { fill: .08, w: 2.6 });
    const others = list.slice(1, 3);
    return spec('㉠과 ㉡의 차가 가장 작을 때의 차', [`수 카드 ${digits.join(', ')}`, '㉡ = ㉠을 180° 돌린 수, ㉠ > ㉡'], [
      st('카드를 180° 돌리면 0, 5, 8은 그대로이고 6은 9로, 9는 6으로 바뀌어요.', '', turned, say(prompt, /180°만큼 돌렸을 때/), '돌리면 숫자 모양이 바뀜'),
      st('수 전체를 돌리면 숫자의 순서도 거꾸로 돼요. ㉡의 백의 자리는 ㉠의 일의 자리를 돌린 숫자예요.', '㉠ = ■▲●  →  ㉡ = ●, ▲, ■를 각각 돌린 수', [], say(prompt, /3장을 골라/), '순서도 거꾸로'),
      st('차가 작으려면 두 수의 백의 자리가 가까워야 해요. 가까운 경우들을 빼서 견주어요.', others.map(o => `${o.x} − ${o.y} = ${o.d}`).join(',  '), [], say(prompt, /차가 가장 작을 때/), '높은 자리부터 가깝게'),
      st(`가장 작은 경우는 ㉠이 ${best.x}일 때예요.`, `${best.x} − ${best.y} = ${best.d}`, [...best.ds.map((d, i) => frameCard(d, B)), ...best.ds.map((d, i) => label(on, [mid(at(d)), attr(boxes[0], 'y') - 7], ['백', '십', '일'][i], B, 12))], say(prompt, /㉠>㉡/), '')
    ]);
  };
  ORIG['4-1-u4-t4'] = ORIG['4-1s-u4-t34'] = ORIG['4-1i-u4-p58-example-3-3'] = smallestGap;

  /* 예제 4-1: 숫자 카드를 180° 돌린 수와 처음 수의 차 */
  ORIG['4-1-u4-t4-2'] = ({ question, prompt }) => {
    const svg = live(prompt, 'svg[data-seven-value]')[0]; if (!svg) return null;
    const s = svg.getAttribute('data-seven-value'), t = turnText(s); if (!t || s.length !== 3) return null;
    const a = +s, b = +t, diff = Math.abs(a - b); if (diff !== firstNum(question.answer)) return null;
    const on = onList(prompt, [svg])(svg), vb = vbOf(svg);
    const k = Math.max(.45, Math.min(1, (roomOf(prompt, svg) - 14) / 144)), X = vb[0] + vb[2] + 12, Y = 10 + 80 * (1 - k) / 2;
    below(svg, 18);
    const cols = [B, G, 'amber'];
    const src = (i, col) => box(on, 10 + 48 * i, 9, 44, 82, col, { fill: .08, w: 2.6 });
    const one = i => st(`처음 수의 ${['일', '십', '백'][i]}의 자리 ${eul(s[2 - i])} 돌리면 ${ga(t[i])} 되어 새 수의 ${['백', '십', '일'][i]}의 자리에 가요.`, `${s[2 - i]} → ${t[i]}`, [src(2 - i, cols[i]), ...digit(on, t[i], X + 48 * i * k, Y, k, cols[i])], i === 0 ? say(prompt, /180° 돌렸을 때/) : [], i === 0 ? '180° 돌리면 순서가 거꾸로' : '');
    return spec('돌려서 생기는 수와 처음 수의 차', [`처음 수 ${s}`, '180° 돌리기'], [
      one(0), one(1), one(2),
      st('큰 수에서 작은 수를 빼요.', `${Math.max(a, b)} − ${Math.min(a, b)} = ${diff}`, [label(on, [X + 72 * k, Y + 80 * k + 16], `${t}`, R, 15)], say(prompt, /차를 구하세요/), '')
    ]);
  };

  /* 예제 4-2: 카드를 돌린 수에서 잘못 뺀 계산 바로잡기 */
  const wrongSubtract = ({ question, prompt }) => {
    const card = live(prompt, 'svg[data-cards]')[0]; if (!card) return null;
    const s = card.getAttribute('data-cards'), t = turnText(s), r = +(textOf(prompt).match(/뺐더니\s*(\d+)/) || [])[1]; if (!t || !r) return null;
    const x = +t - r, right = +s - x; if (!(x > 0) || right !== firstNum(question.answer)) return null;
    const paper = pad(prompt, 320, 66), on = onList(prompt, [card, paper]), c = on(card), p = on(paper), vb = vbOf(card);
    const k = .6, X = 14;
    const cardAt = [box(p, X, 6, 3 * 48 * k + 6, 62, 'ink', { w: 1.4 }), ...t.split('').flatMap((d, i) => digit(p, d, X + 3 + 48 * i * k, 13, k, B))];
    return spec('바르게 계산한 값', [`수 카드 ${s}`, `돌린 수에서 어떤 수를 빼면 ${r}`], [
      st(`수 카드 ${s}을 180° 돌리면 순서가 거꾸로 되고 6은 9로 바뀌어 ${t}가 돼요.`, `${s} → ${t}`, [box(c, vb[0] + 2, vb[1] + 2, vb[2] - 4, vb[3] - 4, B, { fill: .1, w: 2.4 }), ...cardAt], say(prompt, /180°만큼 돌렸을 때/), '180° 돌리면 순서가 거꾸로'),
      st('잘못 계산한 식에서 어떤 수를 구해요.', `${t} − (어떤 수) = ${r}  →  ${t} − ${r} = ${x}`, [label(p, [215, 24], `어떤 수 = ${x}`, G, 17)], say(prompt, new RegExp(`${r}이`)), '덧셈·뺄셈의 관계'),
      st('바른 식은 처음 카드의 수에서 어떤 수를 빼는 거예요.', `${s} − ${x} = ${right}`, [label(p, [215, 54], `${s} − ${x} = ${right}`, R, 17)], say(prompt, /바르게 계산하면/), '')
    ]);
  };
  ORIG['4-1-u4-t4-3'] = ORIG['4-1s-u4-t36'] = wrongSubtract;

  /* 예제 4-3: 270° 돌린 시계의 처음 시각 */
  const angleOf = (x, y, cx, cy) => ((Math.atan2(x - cx, cy - y) * 180 / Math.PI) + 360) % 360;
  const timeOf = (h, m) => ({ h: Math.floor((h + .5) / 30) % 12 || 12, m: Math.round(m / 6) % 60 });
  const hhmm = t => `${t.h}시 ${String(t.m).padStart(2, '0')}분`;
  const handsOf = svg => ['hour', 'minute'].map(k => { const l = live(svg, `line[data-hand="${k}"]`)[0]; return l ? [attr(l, 'x2'), attr(l, 'y2')] : null; });
  const handAt = (on, deg, len, col, w) => { const a = deg * Math.PI / 180; return path(on, `M90 90L${(90 + len * Math.sin(a)).toFixed(1)} ${(90 - len * Math.cos(a)).toFixed(1)}`, col, { w, dash: '7 4' }); };
  const sweepArc = (on, from, by, r, col) => {
    const p = d => [90 + r * Math.sin(d * Math.PI / 180), 90 - r * Math.cos(d * Math.PI / 180)];
    const pts = Array.from({ length: 13 }, (_, i) => p(from + by * i / 12));
    return [path(on, pts.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(''), col, { w: 1.6 }), ...arrow(on, pts[11], pts[12], col, 1.6)];
  };
  ORIG['4-1-u4-t4-4'] = ({ question, prompt }) => {
    const mirror = live(prompt, 'svg[data-source41-e4-kind="e4-example-4-3-mirror"]')[0], big = live(prompt, 'svg[data-source41-e4-kind="e4-example-4-3-rotated"]')[0]; if (!mirror || !big) return null;
    const moves = parseMoves(textOf(prompt)).filter(m => m.kind === 'turn'); if (moves.length !== 1) return null;
    const undo = (360 - turnTotal(moves[0])) % 360, hands = handsOf(big); if (hands.some(h => !h)) return null;
    const [hr, mi] = hands.map(h => angleOf(h[0], h[1], 90, 90)), h0 = (hr + undo) % 360, m0 = (mi + undo) % 360, t = timeOf(h0, m0);
    if (hhmm(t) !== plain(question.answer) && `${t.h}시 ${t.m}분` !== plain(question.answer)) return null;
    const on = onList(prompt, [mirror, big]), b = on(big), s = on(mirror);
    const undoWord = undo === 90 ? '시계 방향으로 90°' : undo === 270 ? '시계 반대 방향으로 90°' : `시계 방향으로 ${undo}°`;
    return spec('처음 시각', [`큰 시계: 처음 시계를 시계 방향 ${turnTotal(moves[0])}° 돌린 모습`, '작은 시계: 큰 시계를 거울에 비춘 모습'], [
      st('거울 속 시계는 큰 시계의 왼쪽과 오른쪽이 바뀐 모양이에요. 그러니 큰 시계를 되돌리면 돼요.', '', [dashed(s, [90, 8], [90, 172], '#8a8a8a', 2), circle(b, [90, 90], 80, B, { w: 2.4 })], say(prompt, /거울에 비춘/), '거울은 좌우가 바뀜'),
      st(`돌리기 전으로 가려면 거꾸로 돌려요. 시계 반대 방향으로 ${turnTotal(moves[0])}°는 ${undoWord}와 같아요.`, `360° − ${turnTotal(moves[0])}° = ${undo}°`, [...sweepArc(b, hr, undo, 54, B), handAt(b, h0, 40, B, 5)], say(prompt, new RegExp(`${turnTotal(moves[0])}° 돌린`)), '거꾸로 돌리면 처음 모양'),
      st(`긴바늘도 같은 만큼 돌려요.`, '', [...sweepArc(b, mi, undo, 66, G), handAt(b, m0, 62, G, 3.5)], [], '두 바늘을 같은 각만큼'),
      st(t.m ? `짧은바늘이 ${wa(t.h)} ${t.h % 12 + 1} 사이, 긴바늘이 ${t.m}분을 가리켜요.` : `짧은바늘이 ${eul(t.h)}, 긴바늘이 12를 가리켜요.`, hhmm(t), [label(b, [90, 204], hhmm(t), R, 16)], say(prompt, /처음 시각/), '')
    ]);
  };

  /* 거울에 비친 시계 → 실제 시각 → 몇 분 뒤 */
  const mirrorClock = ({ question, prompt }) => {
    const svg = live(prompt, 'svg[data-source41-e4-kind="e4-mission-6-mirror"]')[0] || svgsOf(prompt)[0]; if (!svg) return null;
    let cx, cy, hands, lens;
    if (svg.hasAttribute('data-mirror')) {
      cx = cy = 90; const h = handsOf(svg); if (h.some(v => !v)) return null;
      hands = h.map(p => angleOf(p[0], p[1], 90, 90)); lens = [42, 62];   // 선 좌표는 뒤집기 전(실제) 값
    } else {
      cx = cy = 82;
      const tips = live(svg, 'polygon').map(pointsOf).filter(p => p.length === 3).map(p => p.slice().sort((a, b) => Math.hypot(b[0] - cx, b[1] - cy) - Math.hypot(a[0] - cx, a[1] - cy))[0]);
      if (tips.length !== 2) return null;
      tips.sort((a, b) => Math.hypot(a[0] - cx, a[1] - cy) - Math.hypot(b[0] - cx, b[1] - cy));
      hands = tips.map(p => angleOf(2 * cx - p[0], p[1], cx, cy)); lens = tips.map(p => Math.hypot(p[0] - cx, p[1] - cy));
    }
    const now = timeOf(hands[0], hands[1]);
    const m = textOf(prompt).match(/(?:(\d+)\s*시간\s*)?(\d+)\s*분\s*(?:뒤|후)/); if (!m) return null;
    const plus = (+m[1] || 0) * 60 + +m[2], total = (now.h % 12) * 60 + now.m + plus, later = { h: Math.floor(total / 60) % 12 || 12, m: total % 60 };
    const ans = (plain(question.answer).match(/(\d+)시\s*(\d+)분/) || []).slice(1).map(Number); if (ans[0] !== later.h || ans[1] !== later.m) return null;
    const on = onList(prompt, [svg])(svg), vb = vbOf(svg);
    const hand = (i, col) => { const a = hands[i] * Math.PI / 180, q = [cx + lens[i] * Math.sin(a), cy - lens[i] * Math.cos(a)]; return [path(on, `M${cx} ${cy}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`, col, { w: i ? 2.6 : 4, dash: '7 4' }), circle(on, q, 3.5, col, { fill: 1 })]; };
    const foot = vb[3] + (vb[3] > 180 ? -2 : 14);
    if (vb[3] <= 180) below(svg, 20);
    return spec(`${m[0].replace(/\s*(뒤|후)$/, '')} 뒤의 시각`, ['거울에 비친 시계 모양'], [
      st('거울에 비친 모양은 왼쪽과 오른쪽이 바뀌어 있어요. 가운데 세로선을 기준으로 다시 좌우로 뒤집어요.', '', [dashed(on, [cx, cy - lens[1] - 18], [cx, cy + lens[1] + 18], '#8a8a8a', 2)], say(prompt, /거울에 비친/), '거울은 좌우가 바뀜'),
      st(now.m ? `짧은바늘을 좌우로 뒤집어 그려요. ${wa(now.h)} ${now.h % 12 + 1} 사이를 가리켜요.` : `짧은바늘을 좌우로 뒤집어 그려요. ${eul(now.h)} 가리켜요.`, '', hand(0, B), [], '길이는 그대로, 방향만 좌우 반대'),
      st(`긴바늘도 좌우로 뒤집어 그려요. ${now.m}분을 가리켜요.`, `실제 시각: ${hhmm(now)}`, hand(1, G), [], ''),
      st('실제 시각에 지난 시간을 더해요.', `${hhmm(now)} + ${m[1] ? `${m[1]}시간 ` : ''}${m[2]}분 = ${hhmm(later)}`, [label(on, [cx, foot], hhmm(later), R, 15)], say(prompt, new RegExp(m[0])), '60분 = 1시간')
    ]);
  };
  ORIG['4-1-u4-t4-11'] = ORIG['4-1s-u4-t43'] = mirrorClock;

  /* Mission 1: 세 번째로 작은 여섯 자리 수 */
  ORIG['4-1-u4-t4-6'] = ({ question, prompt }) => {
    const cards = live(prompt, 'svg[data-seven-value]'); if (cards.length !== 7) return null;
    const ds = cards.map(c => c.getAttribute('data-seven-value'));
    const P = +((textOf(prompt).match(/더해\s*([\d,]+)/) || [])[1] || '').replace(/,/g, ''); if (!P) return null;
    const all = new Set();
    const walk = (rest, s) => { if (s.length === 6) { all.add(+s); return; } rest.forEach((d, i) => { if (!s && d === '0') return; walk(rest.filter((_, j) => j !== i), s + d); }); };
    walk(ds, '');
    const sorted = [...all].sort((a, b) => a - b), third = sorted[2], t = turnText(String(third)); if (!t) return null;
    const x = P - +t, result = third - x; if (!(x > 0) || result !== +plain(question.answer).replace(/\D/g, '')) return null;
    const on = onList(prompt, cards);
    const paper = pad(prompt, 420, 92), p = targets(prompt, [...cards, paper])(paper);
    const o = svg => targets(prompt, [...cards, paper])(svg);
    const order = [...ds.keys()].sort((a, b) => ds[a] - ds[b]);
    const first = order.find(i => ds[i] !== '0');
    return spec('바르게 뺀 값', [`숫자 카드 ${ds.join(', ')} 중 6장`, '세 번째로 작은 여섯 자리 수', `돌린 수 + (어떤 수) = ${comma(P)}`], [
      st(`작은 수를 만들려면 높은 자리부터 작은 숫자를 놓아요. ${ds.includes('0') ? '0은 맨 앞에 올 수 없으니 ' : '맨 앞은 '}${ds[first]}부터예요.`, `가장 작은 수 ${comma(sorted[0])}`, [circle(o(cards[first]), [33, 50], 36, B, { w: 3 }), label(p, [70, 20], `① ${comma(sorted[0])}`, B, 16)], say(prompt, /세 번째로 작은/), '높은 자리부터 작게'),
      st('뒤의 자리를 조금씩 크게 바꾸어 둘째, 셋째 수를 찾아요.', `셋째 수 ${comma(third)}`, [label(p, [210, 20], `② ${comma(sorted[1])}`, B, 16), label(p, [350, 20], `③ ${comma(third)}`, R, 16)], [], ''),
      st('셋째 수를 180° 돌려요. 순서가 거꾸로 되고 6과 9가 서로 바뀌어요.', `${comma(third)} → ${comma(+t)}`, [label(p, [210, 52], `180° 돌린 수 ${comma(+t)}`, G, 16)], say(prompt, /180° 돌려/), '180° 돌리면 순서가 거꾸로'),
      st('돌린 수에 어떤 수를 더한 식에서 어떤 수를 구해요.', `${comma(P)} − ${comma(+t)} = ${comma(x)}`, [], say(prompt, new RegExp(comma(P))), ''),
      st('어떤 수를 처음 수(셋째 수)에서 빼요.', `${comma(third)} − ${comma(x)} = ${comma(result)}`, [label(p, [210, 82], `${comma(third)} − ${comma(x)} = ${comma(result)}`, R, 16)], say(prompt, /바르게 뺀 값/), '')
    ]);
  };

  /* Mission 2: 거꾸로 본 전자시계 */
  ORIG['4-1-u4-t4-7'] = ({ question, prompt }) => {
    const svg = live(prompt, 'svg[data-seven-value]')[0]; if (!svg) return null;
    const seen = (svg.getAttribute('data-seven-value') || '').replace(':', ''), real = turnText(seen), plus = +(textOf(prompt).match(/(\d+)분 뒤/) || [])[1]; if (!real || seen.length !== 4 || !plus) return null;
    const now = { h: +real.slice(0, 2), m: +real.slice(2) }; if (now.h > 23 || now.m > 59) return null;
    const total = now.h * 60 + now.m + plus, later = { h: Math.floor(total / 60) % 24, m: total % 60 };
    const ans = (plain(question.answer).match(/(\d+)시\s*(\d+)분/) || []).slice(1).map(Number); if (ans[0] !== later.h || ans[1] !== later.m) return null;
    const paper = pad(prompt, 340, 100), on = onList(prompt, [svg, paper]), s = on(svg), p = on(paper);
    const lit = [...live(svg, 'g[data-digit-index]')].map(g => Math.min(...[...g.querySelectorAll('rect')].map(r => attr(r, 'x'))));
    const xs = [10, 58, 130, 178];
    const colon = [circle(p, [116, 33], 3.5, 'ink', { fill: 1 }), circle(p, [116, 59], 3.5, 'ink', { fill: 1 })];
    const cols = [B, G, 'amber', R];
    const frameSrc = i => box(s, xs[i] + 1, 7, 43, 86, cols[3 - i], { fill: .08, w: 2.4 });
    const put = i => digit(p, real[i], xs[i], 10, 1, cols[i]);
    return spec('내려왔을 때의 시각', [`거꾸로 보인 시계 ${seen.slice(0, 2)}:${seen.slice(2)}`, `${plus}분 뒤`], [
      st('거꾸로 매달려 보면 시계를 180° 돌려 본 것과 같아요. 오른쪽 끝 숫자부터 돌려 읽어요.', '', [box(p, 2, 2, 228, 90, 'ink', { w: 1.4 }), ...colon, frameSrc(3), ...put(0), frameSrc(2), ...put(1)], say(prompt, /거꾸로 매달린/), '180° 돌리면 순서가 거꾸로'),
      st('남은 두 숫자도 돌려 읽으면 실제 시각이에요.', `실제 시각 ${now.h}시 ${String(now.m).padStart(2, '0')}분`, [frameSrc(1), ...put(2), frameSrc(0), ...put(3)], [], ''),
      st(`내려온 때는 ${plus}분 뒤예요.`, `${now.h}시 ${now.m}분 + ${plus}분 = ${later.h}시 ${String(later.m).padStart(2, '0')}분`, [label(p, [286, 52], `${later.h}:${String(later.m).padStart(2, '0')}`, R, 24)], say(prompt, new RegExp(`${plus}분 뒤`)), '60분 = 1시간')
    ]);
  };

  /* Mission 3: 움직인 얼굴이 목표와 같은 카드 */
  ORIG['4-1-u4-t4-8'] = ({ question, prompt }) => {
    const faces = live(prompt, 'svg.source41-e4-face'), target = faces.find(f => f.getAttribute('data-card-index') === '목표'), cards = faces.filter(f => f !== target); if (!target || cards.length !== 16) return null;
    const code = f => { const s = f.getAttribute('data-face-state') || '', m = s.match(/^([rf])(\d+)$/); if (!m) return null; const turn = { 0: 'id', 90: 'r90', 180: 'r180', 270: 'r270' }[m[2]]; return turn ? compose([m[1] === 'f' ? 'fh' : 'id', turn]) : null; };
    const moves = parseMoves(textOf(prompt)); if (moves.length !== 3 || cards.some(c => !code(c))) return null;
    const codes = moves.map(codeOf), goal = code(target);
    const match = cards.filter(c => compose([code(c), ...codes]) === goal);
    if (match.length !== firstNum(question.answer)) return null;
    const needA = compose([goal, inverse(codes[2])]), needB = compose([needA, inverse(codes[1])]), need = compose([needB, inverse(codes[0])]);
    if (match.some(c => code(c) !== need)) return null;
    const on = targets(prompt, faces);
    const t = on(target);
    const face = (x, c, col, title) => {
      const m = K.M[c], f = ([px, py]) => { const u = px - 45, v = py - 45; return `${(x + 45 + m[0] * u + m[1] * v).toFixed(1)} ${(45 + m[2] * u + m[3] * v).toFixed(1)}`; };
      const eye = f([31, 37]).split(' ').map(Number);
      return [box(t, x + 5, 5, 80, 80, col, { w: 1.4 }), circle(t, [x + 45, 45], 29, col, { w: 1.8 }), circle(t, eye, 3.5, col, { fill: 1 }),
        path(t, `M${f([53, 37])}Q${f([59, 31])} ${f([65, 37])}`, col, { w: 2.6 }), path(t, `M${f([28, 58])}Q${f([36, 70])} ${f([48, 61])}`, col, { w: 2.6 }), label(t, [x + 45, 100], title, col, 11)];
    };
    const idx = c => cards.indexOf(c);
    const frameCard = c => { const o = on(c); return [box(o, 3, 3, 84, 84, R, { fill: .08, w: 3.2 }), label(o, [70, 101], CIRC[match.indexOf(c)], R, 13)]; };
    const part = (a, b) => match.filter(c => idx(c) >= a && idx(c) < b).flatMap(frameCard);
    const count = (a, b) => match.filter(c => idx(c) >= a && idx(c) < b).map(c => `${idx(c) + 1}번`).join(', ') || '없음';
    return spec('목표와 같아지는 카드의 수', ['180° 돌리기 → 오른쪽 뒤집기 → 시계 270° 돌리기'], [
      st('목표 얼굴에서 거꾸로 가요. 먼저 마지막의 270° 돌리기를 되돌리고, 그다음 뒤집기를 되돌려요.', '', [...face(100, needA, B, '270° 되돌림'), ...face(194, needB, G, '뒤집기 되돌림')], say(prompt, /다시 시계 방향으로 270° 돌립니다/), '나중에 한 것부터 거꾸로'),
      st('마지막으로 180° 돌리기를 되돌리면 처음에 있어야 하는 얼굴이에요.', '', face(288, need, R, '찾을 카드'), say(prompt, /180° 돌리고/), ''),
      st('찾을 카드와 점 눈, 윙크 눈, 입의 자리가 모두 같은 카드를 윗줄 8장에서 찾아요.', count(0, 8), part(0, 8), [], '세 곳을 모두 비교'),
      st('아랫줄 8장에서도 찾아 모두 세어요.', `${count(8, 16)}  →  모두 ${match.length}장`, part(8, 16), say(prompt, /몇\s*장/), '')
    ]);
  };

  /* Mission 4: 180° 돌려도 같은 네 자리 수 */
  ORIG['4-1-u4-t4-9'] = ({ question, prompt }) => {
    const svg = live(prompt, 'svg[data-empty-board="true"]')[0]; if (!svg) return null;
    const m = textOf(prompt).match(/([\d,]+)부터\s*([\d,]+)까지/); if (!m) return null;
    const lo = +m[1].replace(/,/g, ''), hi = +m[2].replace(/,/g, '');
    const list = []; for (let v = lo; v <= hi; v += 1) if (turnText(String(v)) === String(v)) list.push(v);
    if (!list.length || list.length !== firstNum(question.answer)) return null;
    const heads = [...new Set(list.map(v => String(v)[0]))]; if (heads.length > 5) return null;
    const rows = heads.map(h => list.filter(v => String(v)[0] === h));
    const paper = pad(prompt, 420, heads.length * 24 + 6), on = onList(prompt, [svg, paper]), s = on(svg), p = on(paper);
    below(svg, 14);
    const mid = i => 10 + 48 * i + 22.5;
    const link = (a, b, y, col) => path(s, `M${mid(a)} 8V${y}H${mid(b)}V8`, col, { w: 2.2 });
    const headMarks = heads.length === 1 ? [...digit(s, heads[0], 10, 10, 1, B), ...digit(s, String(TURN[heads[0]]), 154, 10, 1, B)] : [label(s, [mid(0), 104], heads.join(', '), B, 14), label(s, [mid(3), 104], heads.map(h => TURN[h]).join(', '), B, 14)];
    const spread = rows.map((r, i) => { const text = r.join('   '); return label(p, [210, 18 + i * 24], text, R, Math.min(15, Math.floor(400 / text.length * 1.8))); });
    return spec('180° 돌려도 같은 수의 개수', [`${m[1]}부터 ${m[2]}까지`, '일곱 조각 숫자판'], [
      st('180° 돌리면 첫째 자리와 넷째 자리, 둘째 자리와 셋째 자리가 서로 바뀌어요.', '', [link(0, 3, -6, B), link(1, 2, 2, G)], say(prompt, /180° 돌려도/), '짝이 되는 자리끼리 맞추기'),
      st(`범위 안에서 천의 자리에 올 수 있는 숫자는 ${heads.join(', ')}예요. 돌리면 숫자가 안 되는 3, 4, 7은 쓸 수 없어요. 일의 자리는 천의 자리를 돌린 숫자예요.`, heads.map(h => `${h}■▲${TURN[h]}`).join(',  '), headMarks, say(prompt, new RegExp(m[1])), ''),
      st('가운데 두 자리도 돌리면 서로 짝이 되어야 해요. 돌려도 숫자인 것은 0, 1, 2, 5, 6, 8, 9예요.', '00, 11, 22, 55, 69, 88, 96', [label(s, [mid(1) + 24, heads.length > 1 ? 50 : 104], '6↔9', G, 13)], [], '6과 9는 서로 바뀜'),
      st('가운데에 짝을 하나씩 넣어 범위에 드는 수를 모두 써 보고 세어요.', `${rows.map(r => r.length).join(' + ')}${rows.length > 1 ? ` = ${list.length}` : ''}(개)`, spread, say(prompt, /모두 몇 개/), '')
    ]);
  };

  /* 바둑돌 자석판: 돌리고 뒤집은 뒤 색칠한 곳에 남은 돌 */
  function stonesOf(prompt) {
    const sv = live(prompt, 'svg.source41-e4-stones');
    if (sv.length === 2) {
      const stones = live(sv[0], 'circle[data-stone]').map(c => ({ c: +c.getAttribute('data-col'), r: +c.getAttribute('data-row'), color: c.getAttribute('data-stone') }));
      const mask = live(sv[1], 'rect[data-mask]').map(r => r.getAttribute('data-mask').split(',').map(Number).reverse());
      return { stones, mask, from: { x0: 18, y0: 18, cw: 34, ch: 34, cols: 4, rows: 4, svg: sv[0] }, to: { x0: 18, y0: 18, cw: 34, ch: 34, cols: 4, rows: 4, svg: sv[1] } };
    }
    const svg = svgsOf(prompt)[0]; if (!svg) return null;
    const circles = live(svg, 'circle'), outer = circles.filter(c => attr(c, 'r') !== 8 || !circles.some(o => o !== c && attr(o, 'cx') === attr(c, 'cx') && attr(o, 'cy') === attr(c, 'cy') && attr(o, 'r') > 8));
    const ilpum = !!svg.querySelector('rect[fill="#c4c4c4"]');
    const from = ilpum ? { x0: 4, y0: 4, cw: 25, ch: 25 } : { x0: 6, y0: 4, cw: 36, ch: 36 };
    const to = ilpum ? { x0: 140, y0: 4, cw: 25, ch: 25 } : { x0: 204, y0: 4, cw: 36, ch: 36 };
    const at = (g, x, y) => [Math.floor((x - g.x0) / g.cw), Math.floor((y - g.y0) / g.ch)];
    const stones = outer.map(el => { const [c, r] = at(from, attr(el, 'cx'), attr(el, 'cy')); const white = ilpum ? el.getAttribute('fill') !== '#222' : circles.some(o => o !== el && attr(o, 'cx') === attr(el, 'cx') && attr(o, 'cy') === attr(el, 'cy') && attr(o, 'r') < attr(el, 'r')); return { c, r, color: white ? 'W' : 'B' }; });
    const mask = live(svg, 'rect').filter(el => attr(el, 'x') >= to.x0 && attr(el, 'width') === to.cw && (ilpum ? el.getAttribute('fill') === '#c4c4c4' : /b4b4b4/i.test(el.getAttribute('style') || ''))).map(el => at(to, attr(el, 'x') + 1, attr(el, 'y') + 1));
    return { stones, mask, from: { ...from, cols: 4, rows: 4, svg }, to: { ...to, cols: 4, rows: 4, svg } };
  }
  const magnets = ({ question, prompt }) => {
    const d = stonesOf(prompt); if (!d || d.stones.length !== 16 || d.mask.length !== 11) return null;
    const moves = parseMoves(textOf(prompt)); if (moves.length !== 2) return null;
    const code = compose(moves.map(codeOf)); if (code !== 'd2') return null;
    const kept = new Set(d.mask.map(String));
    const moved = d.stones.map(s => { const [c, r] = moveCell(code, [s.c, s.r], 4, 4); return { c, r, from: s, color: s.color }; }).filter(s => kept.has(`${s.c},${s.r}`));
    const W = moved.filter(s => s.color === 'W'), Bk = moved.filter(s => s.color === 'B'), diff = Math.abs(W.length - Bk.length);
    if (diff !== firstNum(question.answer)) return null;
    const on = targets(prompt, [...new Set([d.from.svg, d.to.svg])]);
    d.from.on = on(d.from.svg); d.to.on = on(d.to.svg);
    const g = d.to, R0 = g.cw * .28;
    const at = s => [g.x0 + (s.c + .5) * g.cw, g.y0 + (s.r + .5) * g.ch];
    const stone = s => (s.color === 'W' ? [circle(g.on, at(s), R0, 'white', { fill: 1, w: 1 }), circle(g.on, at(s), R0, B, { w: 2.2 })] : [circle(g.on, at(s), R0, 'ink', { fill: .95, w: 2 })]);
    const num = (s, i, col) => label(g.on, [g.x0 + (s.c + 1) * g.cw - 6.5, g.y0 + s.r * g.ch + 10.5], String(i + 1), col, 11);
    const f = d.from, rowBox = (r, col) => box(f.on, f.x0 + 1.5, f.y0 + r * f.ch + 1.5, 4 * f.cw - 3, f.ch - 3, col, { fill: .08, w: 2.6 });
    const colBox = (c, col) => box(g.on, g.x0 + c * g.cw + 1.5, g.y0 + 1.5, g.cw - 3, 4 * g.ch - 3, col, { fill: .05, w: 2.6 });
    const part = rows => moved.filter(s => rows.includes(s.from.r)).flatMap(stone);
    return spec('남은 흰 돌과 검은 돌 수의 차', ['시계 방향으로 270° 돌리고 오른쪽으로 뒤집기', '색칠한 칸의 돌만 남음'], [
      st('270° 돌린 뒤 오른쪽으로 뒤집으면 처음 맨 윗줄은 오른쪽 끝 세로줄이 돼요. 왼쪽 돌이 아래로 가요.', '', [rowBox(0, B), colBox(3, B), ...arrow(f.on, [f.x0 + 6, f.y0 - 5], [f.x0 + 4 * f.cw - 6, f.y0 - 5], B), ...arrow(g.on, [g.x0 + 4 * g.cw + 6, g.y0 + 4 * g.ch - 6], [g.x0 + 4 * g.cw + 6, g.y0 + 6], B)], say(prompt, /270°(만큼)? 돌리고/), '한 줄씩 어디로 가는지 보기'),
      st('윗줄과 둘째 줄의 돌을 옮겨, 색칠한 칸에 남는 것만 그려요.', '윗줄 → 넷째 세로줄,  둘째 줄 → 셋째 세로줄', [rowBox(1, G), ...part([0, 1])], say(prompt, /색칠한/), ''),
      st('셋째 줄과 넷째 줄도 같은 방법으로 옮겨요.', '셋째 줄 → 둘째 세로줄,  넷째 줄 → 첫째 세로줄', part([2, 3]), say(prompt, /오른쪽으로 뒤집었/), ''),
      st('남은 흰 돌에 번호를 붙여 세어요.', `흰 돌 ${W.length}개`, W.map((s, i) => num(s, i, B)), [], ''),
      st('검은 돌도 세어 차를 구해요.', `${Math.max(W.length, Bk.length)} − ${Math.min(W.length, Bk.length)} = ${diff}(개)`, Bk.map((s, i) => num(s, i, R)), say(prompt, /차(는|를)/), '')
    ]);
  };
  ORIG['4-1-u4-t4-10'] = ORIG['4-1s-u4-t39'] = ORIG['4-1i-u4-p64-exploration-6'] = magnets;
})(window);
