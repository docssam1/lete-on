/* 일품 6-2 · 3단원(공간과 입체) 본책 그림 위 판서.
   문제 그림(쌓기나무 입체·모눈)에서 좌표를 읽어 그 위에만 표시를 얹는다. 좌표는 그림(viewBox) 좌표다.
   그림에서 읽은 꼴이 저장된 답과 맞을 때만 판서를 낸다. 손글씨 줄은 「무엇 = 식 = 값」 형태. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const kit = root.AdvisorBoardKit;
  if (!kit) return;
  const { st, B, G, R } = kit;
  const AM = 'amber', PU = '#7a3fa0', INK = 'ink';
  const r1 = n => Math.round(n * 10) / 10;
  const compact = value => String(value ?? '').replace(/<[^>]*>/gu, '').normalize('NFKC').replace(/[\s,]/gu, '');
  const clean = ops => ops.flat(Infinity).filter(Boolean);
  const hand = (x, y, s, col = B, size = 9) => ({ k: 't', c: [r1(x), r1(y)], s: String(s), col, size });
  const path = (d, col = B, w = 2.2, dash = '', fill = 0) => ({ k: 'p', d, col, w, ...(dash ? { dash } : {}), ...(fill ? { fill } : {}) });
  const seg = (p, q, col = B, w = 2.4) => ({ k: 'l', p: [r1(p[0]), r1(p[1])], q: [r1(q[0]), r1(q[1])], col, w });
  const dashLine = (p, q, col = B, w = 2) => path(`M${r1(p[0])} ${r1(p[1])}L${r1(q[0])} ${r1(q[1])}`, col, w, '4 3');
  const dot = (p, col = R, r = 3) => ({ k: 'c', c: [r1(p[0]), r1(p[1])], r, fill: 1, col, w: 0 });
  const circ = (p, r, col = G, w = 2.2) => ({ k: 'c', c: [r1(p[0]), r1(p[1])], r, col, w });
  const polyD = pts => `M${pts.map(p => `${r1(p[0])} ${r1(p[1])}`).join('L')}Z`;
  const poly = (pts, col, fill = .2, w = 1.8) => path(polyD(pts), col, w, '', fill);
  const svgsOf = prompt => [...prompt.querySelectorAll('svg')];
  const answerOk = (question, text) => compact(question?.answer) === compact(text);
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const sum = a => a.reduce((s, v) => s + v, 0);
  const flat = rows => rows.flat();

  /* ---------- 모눈(위·앞·옆 모양) 읽기 ---------- */
  /* 가는 선으로 그린 모눈: 세로선 x, 가로선 y 들에서 칸 상자를 만든다 */
  const gridOf = svg => {
    const xs = new Set(), ys = new Set();
    svg.querySelectorAll('path').forEach(p => {
      const m = (p.getAttribute('d') || '').trim().match(/^M\s*(-?[\d.]+)[ ,]\s*(-?[\d.]+)\s*([VH])\s*(-?[\d.]+)$/u);
      if (m) (m[3] === 'V' ? xs : ys).add(r1(Number(m[3] === 'V' ? m[1] : m[2])));
    });
    const X = [...xs].sort((a, b) => a - b), Y = [...ys].sort((a, b) => a - b);
    if (X.length < 2 || Y.length < 2) return null;
    const box = (r, c) => (r >= 0 && c >= 0 && r < Y.length - 1 && c < X.length - 1) ? { x: X[c], y: Y[r], w: X[c + 1] - X[c], h: Y[r + 1] - Y[r], cx: (X[c] + X[c + 1]) / 2, cy: (Y[r] + Y[r + 1]) / 2 } : null;
    return { rows: Y.length - 1, cols: X.length - 1, box, X, Y };
  };
  /* 칸(rect) 읽기: 칸마다 줄·칸 번호, 칠한 칸(dark), 적힌 수(v) */
  const cellsOf = svg => {
    const rects = [...svg.querySelectorAll('rect')].map(n => ({ x: Number(n.getAttribute('x')), y: Number(n.getAttribute('y')), w: Number(n.getAttribute('width')), h: Number(n.getAttribute('height')), fill: (n.getAttribute('fill') || '').toLowerCase() })).filter(q => Number.isFinite(q.x) && q.w > 0 && q.h > 0 && q.w < 60);
    if (!rects.length) return [];
    const texts = [...svg.querySelectorAll('text')].map(n => ({ x: Number(n.getAttribute('x')), y: Number(n.getAttribute('y')), s: n.textContent.trim() }));
    const w = rects[0].w, h = rects[0].h, x0 = Math.min(...rects.map(q => q.x)), y0 = Math.min(...rects.map(q => q.y));
    return rects.map(q => {
      const t = texts.find(t0 => t0.x > q.x && t0.x < q.x + q.w && t0.y > q.y && t0.y < q.y + q.h + 3 && /^\d+$/u.test(t0.s));
      return { ...q, r: Math.round((q.y - y0) / h), c: Math.round((q.x - x0) / w), cx: q.x + q.w / 2, cy: q.y + q.h / 2, dark: !!q.fill && !/^(#fff|#ffffff|none|white)$/u.test(q.fill), v: t ? Number(t.s) : null };
    });
  };
  const cellAt = (cells, r, c) => cells.find(q => q.r === r && q.c === c);
  /* 칠한 칸들로 높이표 만들기(rows: 위쪽 줄부터, 줄마다 칸 번호 순) */
  const hatch = (box, col = R, fill = .22) => {
    const { x, y, w, h } = box, lines = [];
    for (let k = 1; k < 4; k += 1) {
      const t = k / 4;
      lines.push(`M${r1(x + 3)} ${r1(y + h * t)}L${r1(x + w * t)} ${r1(y + 3)}`, `M${r1(x + w - 3)} ${r1(y + h * t)}L${r1(x + w * t)} ${r1(y + h - 3)}`);
    }
    return [path(`M${r1(x + 1.5)} ${r1(y + 1.5)}H${r1(x + w - 1.5)}V${r1(y + h - 1.5)}H${r1(x + 1.5)}Z`, col, 2.2, '', fill), path(lines.join(''), col, 1.2)];
  };
  const boxRing = (b, col = G, pad = 3) => path(`M${r1(b.x + pad)} ${r1(b.y + pad)}H${r1(b.x + b.w - pad)}V${r1(b.y + b.h - pad)}H${r1(b.x + pad)}Z`, col, 2.3);
  const ovalAt = (b, col = G) => path(`M${r1(b.x + 3)} ${r1(b.cy)}a${r1(b.w / 2 - 3)} ${r1(b.h / 2 - 3)} 0 1 0 ${r1(b.w - 6)} 0a${r1(b.w / 2 - 3)} ${r1(b.h / 2 - 3)} 0 1 0 ${r1(-(b.w - 6))} 0`, col, 2.3);
  /* 저장된 정답 그림(answerVisual)에서 칠한 칸(rect)을 svg 순서대로 읽는다 */
  const avCells = q => {
    const t = document.createElement('template'); t.innerHTML = String((q && q.answerVisual) || '');
    return [...t.content.querySelectorAll('svg')].map(sv => [...sv.querySelectorAll('rect')].map(n => ({ x: Number(n.getAttribute('x')), y: Number(n.getAttribute('y')), w: Number(n.getAttribute('width')), h: Number(n.getAttribute('height')), fill: (n.getAttribute('fill') || '').toLowerCase() })).filter(q2 => q2.w > 0 && q2.w < 60 && q2.fill && !/^(#fff|#ffffff|none)$/u.test(q2.fill)).map(q2 => ({ ...q2, cx: q2.x + q2.w / 2, cy: q2.y + q2.h / 2 })));
  };
  const shadeAll = cells => cells.flatMap(b => hatch(b, R));
  const targets = (prompt, idx) => { const all = svgsOf(prompt); all.forEach(s => s.removeAttribute('data-board-target')); idx.forEach(i => all[i] && all[i].setAttribute('data-board-target', '')); };
  const onSvg = (ops, i) => ops.map(op => ({ ...op, on: i }));

  /* ---------- 쌓기나무 입체 그림 읽기 ---------- */
  /* rows: 위에서 본 모양의 칸마다 쌓은 개수(뒷줄부터, 왼쪽부터). 그림의 윗면과 맞춰 보고 맞을 때만 돌려준다. */
  const quadsOf = svg => [...svg.querySelectorAll('path')].map(p => {
    const d = (p.getAttribute('d') || '').trim();
    if (!/^M[^A-Za-z]+(?:L[^A-Za-z]+){3}Z$/u.test(d)) return null;
    const n = (d.match(/-?\d+(?:\.\d+)?/gu) || []).map(Number);
    if (n.length !== 8) return null;
    const pts = [[n[0], n[1]], [n[2], n[3]], [n[4], n[5]], [n[6], n[7]]], fill = p.getAttribute('fill');
    return { pts, fill: fill && fill !== 'none' ? fill : null, c: [sum(pts.map(q => q[0])) / 4, sum(pts.map(q => q[1])) / 4] };
  }).filter(Boolean);
  const axesOf = quads => {
    const filled = quads.filter(q => q.fill);
    const vert = q => q.pts.some((p, i) => Math.abs(p[0] - q.pts[(i + 1) % 4][0]) < .01);
    const top = filled.find(q => !vert(q)), side = filled.find(vert);
    if (!top || !side) return null;
    const e = i => [top.pts[(i + 1) % 4][0] - top.pts[i][0], top.pts[(i + 1) % 4][1] - top.pts[i][1]];
    const norm = v => (v[0] < 0 || (v[0] === 0 && v[1] < 0)) ? [-v[0], -v[1]] : v;
    const [e0, e1] = [norm(e(0)), norm(e(1))];
    const [u, v] = e0[1] > e1[1] ? [e0, e1] : [e1, e0];
    let H = 0;
    side.pts.forEach((p, i) => { const q = side.pts[(i + 1) % 4]; if (Math.abs(p[0] - q[0]) < .01) H = Math.max(H, Math.abs(p[1] - q[1])); });
    const inside = (p, q) => { let c = false; for (let i = 0, j = 3; i < 4; j = i++) { const a = q.pts[i], b = q.pts[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
    const covered = (q, later) => [[.45, 0], [-.45, 0], [0, .45], [0, -.45]].every(o => later.some(l => inside([q.c[0] + o[0], q.c[1] + o[1]], l)));
    const tops = filled.filter(q => !vert(q) && !covered(q, filled.slice(filled.indexOf(q) + 1)));
    return { u, v, H, tops };
  };
  const isoOne = (svg, rows, opt = {}) => {
    const quads = quadsOf(svg), ax = axesOf(quads);
    if (!ax) return null;
    const { u, v, H } = ax, nb = rows.length, na = Math.max(...rows.map(r => r.length));
    const hgt = (a, b) => (a >= 0 && b >= 0 && a < na && b < nb) ? (rows[nb - 1 - b][a] || 0) : 0;
    const occ = (a, b, z) => z >= 0 && z < hgt(a, b);
    const det = u[0] * v[1] - u[1] * v[0];
    const dir = [-v[0] * H / det, u[0] * H / det, 1];
    const hid = (p) => { for (let t = 0; t < 40; t += .04) { if (occ(Math.floor(p[0] + dir[0] * t), Math.floor(p[1] + dir[1] * t), Math.floor(p[2] + dir[2] * t))) return true; } return false; };
    let O = [0, 0];
    const P = (a, b, z) => [O[0] + a * u[0] + b * v[0], O[1] + a * u[1] + b * v[1] - z * H];
    const cubes = [];
    for (let b = 0; b < nb; b += 1) for (let a = 0; a < na; a += 1) for (let z = 0; z < hgt(a, b); z += 1) cubes.push({ a, b, z });
    const sample = [[.5, .5], [.25, .25], [.75, .25], [.25, .75], [.75, .75]];
    const facePts = { top: (c, s) => [c.a + s[0], c.b + s[1], c.z + 1.0001], left: (c, s) => [c.a + s[0], c.b - .0001, c.z + s[1]], right: (c, s) => [c.a + 1.0001, c.b + s[0], c.z + s[1]] };
    cubes.forEach(c => {
      c.vis = {}; c.full = {};
      ['top', 'left', 'right'].forEach(f => { const ps = sample.map(s => facePts[f](c, s)), p = ps.find(q => !hid(q)); c.vis[f] = p || null; c.full[f] = ps.every(q => !hid(q)); });
      c.visible = !!(c.vis.top || c.vis.left || c.vis.right);
    });
    /* 맞춰 보기: 보이는 윗면의 중심이 그림의 윗면 중심과 겹치도록 옮긴다 */
    const pred = cubes.filter(c => { const p = facePts.top(c, [.5, .5]); return !hid(p); }).map(c => [P(c.a, c.b, c.z + 1)[0] + (u[0] + v[0]) / 2, P(c.a, c.b, c.z + 1)[1] + (u[1] + v[1]) / 2]);
    const obs = ax.tops.map(q => q.c);
    const votes = new Map();
    pred.forEach(p => obs.forEach(o => { const k = `${Math.round((o[0] - p[0]) * 2) / 2},${Math.round((o[1] - p[1]) * 2) / 2}`; votes.set(k, (votes.get(k) || 0) + 1); }));
    const best = [...votes.entries()].sort((x, y) => y[1] - x[1])[0];
    if (!best) return null;
    O = best[0].split(',').map(Number);
    const near = (p, list) => list.some(o => Math.hypot(o[0] - p[0], o[1] - p[1]) < 1.2);
    const okPred = pred.map(p => [p[0] + O[0], p[1] + O[1]]);
    const fit = okPred.filter(p => near(p, obs)).length;
    if (!opt.loose && (fit !== pred.length || pred.length !== obs.length)) { if (opt.debug) dbg('fit', fit, pred.length, obs.length, 'O', O.join(), 'pred', okPred.map(p => p.map(Math.round).join(':')).join(' '), 'obs', obs.map(p => p.map(Math.round).join(':')).join(' ')); return null; }
    const cen = (a, b, z) => [(P(a, b, z)[0] + P(a + 1, b + 1, z + 1)[0]) / 2, (P(a, b, z)[1] + P(a + 1, b + 1, z + 1)[1]) / 2];
    /* 한 면이 다 보이면 그 한가운데, 일부만 보이면 보이는 부분에서 가려진 곳·테두리와 가장 먼 자리. room 은 그 자리의 여유(반지름) */
    const place = c => {
      if (c.place !== undefined) return c.place;
      const whole = ['top', 'left', 'right'].find(f => c.full[f]);
      if (whole) { const p = facePts[whole](c, [.5, .5]); return (c.place = { at: P(p[0], p[1], p[2]), room: 99 }); }
      let best = null;
      const N = 11;
      ['top', 'left', 'right'].filter(f => c.vis[f]).forEach(f => {
        const seen = [], off = [];
        for (let i = 0; i < N; i += 1) for (let k = 0; k < N; k += 1) { const q = facePts[f](c, [(i + .5) / N, (k + .5) / N]); (hid(q) ? off : seen).push(P(q[0], q[1], q[2])); }
        const quad = [[0, 0], [1, 0], [1, 1], [0, 1]].map(s => { const q = facePts[f](c, s); return P(q[0], q[1], q[2]); });
        const edge = p => Math.min(...quad.map((a, i) => { const b = quad[(i + 1) % 4]; return Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / Math.hypot(b[0] - a[0], b[1] - a[1]); }));
        seen.forEach(p => { const g = Math.min(edge(p), ...off.map(q => Math.hypot(q[0] - p[0], q[1] - p[1]) - 1)); if (!best || g > best.room + .1) best = { at: p, room: g }; });
      });
      return (c.place = best);
    };
    const spot = c => { const q = place(c); return q ? q.at : null; };
    const faceQuad = (c, f) => f === 'top' ? [P(c.a, c.b, c.z + 1), P(c.a + 1, c.b, c.z + 1), P(c.a + 1, c.b + 1, c.z + 1), P(c.a, c.b + 1, c.z + 1)]
      : f === 'left' ? [P(c.a, c.b, c.z), P(c.a + 1, c.b, c.z), P(c.a + 1, c.b, c.z + 1), P(c.a, c.b, c.z + 1)]
        : [P(c.a + 1, c.b, c.z), P(c.a + 1, c.b + 1, c.z), P(c.a + 1, c.b + 1, c.z + 1), P(c.a + 1, c.b, c.z + 1)];
    const cell = { w: Math.abs(u[0]), unit: Math.abs(u[0]) };
    return { ax, u, v, H, P, rows, na, nb, hgt, occ, cubes, cen, spot, place, faceQuad, cell, get: (a, b, z) => cubes.find(c => c.a === a && c.b === b && c.z === z), topSpot: (a, b) => { const c = cubes.find(q => q.a === a && q.b === b && q.z === hgt(a, b) - 1); return c ? P(a + .5, b + .5, hgt(a, b)) : null; } };
  };
  /* 그림과 맞는 방향(돌리거나 뒤집은 꼴)을 찾는다 */
  const isoOf = (svg, rows, opt = {}) => {
    const tr = m => m[0].map((_, c) => m.map(r => r[c]));
    const pad = m => { const w = Math.max(...m.map(r => r.length)); return m.map(r => Array.from({ length: w }, (_, i) => r[i] || 0)); };
    const base = pad(rows);
    const vs = [base, [...base].reverse(), base.map(r => [...r].reverse()), [...base].reverse().map(r => [...r].reverse())];
    const all = opt.free === false ? [base] : [...vs, ...vs.map(tr)];
    const saved = root.console.warn; root.console.warn = () => {};
    try { for (const m of all) { const r = isoOne(svg, m, { ...opt, debug: all.indexOf(m) === (opt.dbgVar ?? 3) }); if (r) { r.variant = all.indexOf(m); return r; } } } finally { root.console.warn = saved; }
    return null;
  };
  /* 맞닿지 않은(칠해지는) 면의 수 */
  const painted = (iso, c) => {
    let n = 0;
    if (!iso.occ(c.a, c.b, c.z + 1)) n += 1;
    if (!iso.occ(c.a, c.b, c.z - 1)) n += 1;
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([da, db]) => { if (!iso.occ(c.a + da, c.b + db, c.z)) n += 1; });
    return n;
  };
  const histo = (iso, f = painted) => { const h = [0, 0, 0, 0, 0, 0, 0]; iso.cubes.forEach(c => { h[f(iso, c)] += 1; }); return h; };
  const COLS = [PU, B, G, R, AM, '#1f8a8a', INK];
  const unitSize = iso => Math.max(6.2, iso.cell.unit * .54);
  const ringAt = (iso, p, col, k = .42) => circ(p, Math.max(3, iso.cell.unit * k), col, 2);
  const cubeNote = (iso, c, s, col = B, k = 1) => {
    const q = iso.place(c); if (!q) return null;
    const size = Math.min(unitSize(iso) * k, q.room / .52);   // 일부만 보이는 쌓기나무는 그 자리에 들어갈 만큼 작게 쓴다
    return size < 4.6 ? null : hand(q.at[0], q.at[1] + size * .06, s, col, r1(size));
  };
  /* 쌓기나무 하나를 점선으로 그린다(더 놓을 자리 표시) */
  const ghost = (iso, a, b, z, col = R) => {
    const q = f => iso.faceQuad({ a, b, z }, f);
    return [path(polyD(q('top')), col, 2, '3 2.5', .18), path(polyD(q('left')), col, 2, '3 2.5', .1), path(polyD(q('right')), col, 2, '3 2.5', .26)];
  };
  const ghostO = (iso, a, b, z, col = R) => {
    const q = f => iso.faceQuad({ a, b, z }, f);
    return [path(polyD(q('top')), col, 1.7, '3 2.5', 0), path(polyD(q('left')), col, 1.7, '3 2.5', 0), path(polyD(q('right')), col, 1.7, '3 2.5', 0)];
  };
  const ghostLabel = (iso, a, b, z, s, col = R) => { const c = iso.P(a + 1, b + .5, z + .5); return hand(c[0] - iso.u[0] * .12, c[1] + unitSize(iso) * .3, s, col, unitSize(iso) * 1.1); };
  /* 그림 둘레에 여백을 넓혀 표시가 그림 밖으로 나가도 잘리지 않게 한다(원래 그림은 그대로) */
  const padSvg = (svg, l, t, r, b) => {
    if (svg.getAttribute('data-padded')) return;
    const vb = (svg.getAttribute('viewBox') || '').split(/\s+/u).map(Number);
    if (vb.length !== 4 || vb.some(n => !Number.isFinite(n))) return;
    const w = Number(svg.getAttribute('width')) || vb[2], h = Number(svg.getAttribute('height')) || vb[3];
    const nw = vb[2] + l + r, nh = vb[3] + t + b;
    svg.setAttribute('viewBox', `${vb[0] - l} ${vb[1] - t} ${nw} ${nh}`);
    svg.setAttribute('width', String(Math.round(w * nw / vb[2] * 10) / 10)); svg.setAttribute('height', String(Math.round(h * nh / vb[3] * 10) / 10));
    const mw = parseFloat(svg.style.maxWidth);   // 폭 한도도 같이 넓혀 원래 그림이 작아지지 않게 한다
    if (mw && /px$/u.test(svg.style.maxWidth)) svg.style.maxWidth = `${r1(mw * nw / vb[2])}px`;
    svg.setAttribute('data-padded', '1'); svg.setAttribute('data-vb0', vb.join(' '));
  };
  const dbg = (...a) => { (root.__u3bdbg = root.__u3bdbg || []).push(a.join(' ')); };

  /* ================= 색칠된 면의 수별 쌓기나무 (입체 그림) ================= */
  const parseTable = text => { const t = [0, 0, 0, 0, 0, 0]; [...String(text).matchAll(/(\d)면\s*(\d+)개/gu)].forEach(m => { t[Number(m[1])] = Number(m[2]); }); return t; };
  /* 표의 남은 빈칸(0개)은 마지막 확인 단계에서 0을 쓴다. 빈칸이 6개인 표일 때만 표 칸에 쓴다. */
  const lastCells = (prompt, steps, h) => {
    if (root.FigureMarks.blankCells(prompt).length !== 6) { steps.forEach(s => { delete s.cells; }); dbg('표 빈칸 수', root.FigureMarks.blankCells(prompt).length); return; }
    const zero = [0, 1, 2, 3, 4, 5].filter(n => !h[n]), last = steps[steps.length - 1];
    if (!zero.length) return;
    last.cells = zero.map(n => [n, 0]);
    last.t = `${'표의 남은 칸에는 0을 써요. '}${last.t}`;
  };
  const paintBoard = (key, { rows, ans, label = '쌓기나무', noRing = false, note = '', verb = '', hiddenList = false }) => {
    ORIG[key] = ({ question, prompt }) => {
      const svg = prompt.querySelector('svg');
      if (!svg || !answerOk(question, ans)) return null;
      const table = parseTable(ans);
      const iso = isoOf(svg, rows);
      if (!iso) { dbg(key, 'iso 실패'); return null; }
      const h = histo(iso);
      if (!same(h.slice(0, 6), table)) { dbg(key, '표 불일치', h.join(), '≠', table.join()); return null; }
      const total = iso.cubes.length;
      const vis = iso.cubes.filter(c => c.visible);
      const sz = unitSize(iso);
      const labels = col => vis.map(c => { const n = painted(iso, c); return cubeNote(iso, c, n, col || COLS[n], .9); });
      const tint = (n, col) => vis.filter(c => painted(iso, c) === n).flatMap(c => ['top', 'left', 'right'].filter(f => c.full[f]).map(f => poly(iso.faceQuad(c, f), col, .34, 1.4)));
      const hidOps = [];
      if (hiddenList) {
        const hc = iso.cubes.filter(c => !c.visible);
        if (hc.length) {
          padSvg(svg, 0, 0, 56, 0);
          const vb = (svg.getAttribute('data-vb0') || svg.getAttribute('viewBox')).split(/\s+/u).map(Number), x = vb[0] + vb[2] + 18;
          hidOps.push(hand(x, vb[1] + 12, '안 보임', INK, 9));
          hc.forEach((c, k) => { const n = painted(iso, c), y = vb[1] + 32 + k * 18; hidOps.push({ k: 'c', c: [x, y], r: 7.5, fill: 1, col: 'white', w: 0 }, circ([x, y], 7.5, COLS[n], 1.6), hand(x, y + 4, n, COLS[n], 11)); });
        }
      }
      const steps = [
        st(`쌓기나무 한 개씩 칠해진 면의 수를 세어 써요. 바닥 면도 칠하고, 맞닿은 면은 칠하지 않아요.${hiddenList && hidOps.length ? ' 보이지 않는 쌓기나무는 옆에 써요.' : ''}`, `칠해진 면의 수 = 6 − 맞닿은 면의 수${note ? `\n${note}` : ''}`, clean([...labels(), ...hidOps]), [], '')
      ];
      for (let n = 0; n <= 5; n += 1) {
        if (!h[n]) continue;
        const nv = vis.filter(c => painted(iso, c) === n).length, hide = h[n] - nv;
        steps.push(st(`${n}면이 칠해진 ${label}를 같은 색으로 칠해서 세어요.`, `${n}면이 칠해진 ${label} = ${nv}개${hide ? ` + 보이지 않는 ${hide}개 = ${h[n]}개` : ''}`, clean([tint(n, COLS[n]), ...(noRing ? [] : [])]), [], ''));
        steps[steps.length - 1].cells = [[n, h[n]]];
      }
      steps.push(st('모두 더해서 쌓기나무의 수와 같은지 확인해요.', `${label} 수 = ${h.slice(0, 6).filter(v => v).join('+')} = ${total}개`, [], [], ''));
      lastCells(prompt, steps, h);
      return {
        given: [`${label} ${total}개`, '바닥 면까지 모든 겉면에 색칠'],
        ask: '색칠된 면의 수가 같은 쌓기나무의 개수',
        steps,
        answerStep: { ops: [], hl: [] },
        boardAnswer: ans
      };
    };
  };
  const rowsPyr = n => Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => n - Math.max(r, c)));
  const fill = (r, c, v) => Array.from({ length: r }, () => Array(c).fill(v));
  const P = id => `6-2i-u3-${id}`;
  paintBoard(P('p37-exploration-5'), { rows: fill(4, 4, 1), ans: '0면 0개, 1면 0개, 2면 4개, 3면 8개, 4면 4개, 5면 0개' });
  paintBoard(P('p37-example-5-1'), { rows: fill(2, 2, 2), ans: '0면 0개, 1면 0개, 2면 0개, 3면 8개, 4면 0개, 5면 0개' });
  paintBoard(P('p37-example-5-2'), { rows: fill(3, 3, 3), ans: '0면 1개, 1면 6개, 2면 12개, 3면 8개, 4면 0개, 5면 0개' });
  paintBoard(P('p37-example-5-3'), { rows: [[3, 2, 1], [2, 2, 1], [1, 1, 1]], hiddenList: true, ans: '0면 0개, 1면 1개, 2면 3개, 3면 6개, 4면 3개, 5면 1개' });
  paintBoard(P('p37-example-5-4'), { rows: [[0, 0, 1, 0, 0], [0, 1, 2, 1, 0], [1, 2, 2, 2, 1], [0, 1, 2, 1, 0], [0, 0, 1, 0, 0]], ans: '0면 0개, 1면 6개, 2면 0개, 3면 0개, 4면 8개, 5면 4개' });
  paintBoard(P('p38-mission-1'), { rows: fill(3, 4, 3), ans: '0면 2개, 1면 10개, 2면 16개, 3면 8개, 4면 0개, 5면 0개' });
  paintBoard(P('p38-mission-2'), { rows: fill(6, 6, 6), ans: '0면 64개, 1면 96개, 2면 48개, 3면 8개, 4면 0개, 5면 0개' });
  paintBoard(P('p38-mission-4'), { rows: [[3, 2, 1], [2, 0, 0], [1, 0, 0]], ans: '0면 0개, 1면 0개, 2면 1개, 3면 3개, 4면 2개, 5면 3개' });
  paintBoard(P('p38-mission-5'), { rows: [[1, 1, 1, 1, 1], [1, 2, 2, 2, 1], [1, 2, 3, 2, 1], [1, 2, 2, 2, 1], [1, 1, 1, 1, 1]], ans: '0면 1개, 1면 9개, 2면 4개, 3면 16개, 4면 4개, 5면 1개' });
  paintBoard(P('p39-example-6-2'), { rows: [[2, 3, 1], [2, 1, 0], [1, 1, 0]], ans: '0면 0개, 1면 0개, 2면 2개, 3면 4개, 4면 3개, 5면 2개' });
  paintBoard(P('p39-example-6-4'), { rows: [[4, 3, 2], [4, 2, 1], [2, 1, 0], [1, 0, 0]], ans: '0면 0개, 1면 3개, 2면 5개, 3면 4개, 4면 7개, 5면 1개' });
  paintBoard(P('p40-mission-1'), { rows: [[0, 2, 2], [2, 3, 0], [2, 0, 0]], ans: '0면 0개, 1면 0개, 2면 1개, 3면 5개, 4면 4개, 5면 1개' });
  paintBoard(P('p40-mission-4'), { rows: [[0, 0, 2, 2], [1, 3, 1, 0], [0, 1, 0, 0]], ans: '0면 0개, 1면 0개, 2면 1개, 3면 1개, 4면 5개, 5면 3개' });
  paintBoard(P('p40-mission-5'), { rows: [[3, 3, 3], [3, 1, 2], [2, 0, 0]], ans: '0면 0개, 1면 0개, 2면 6개, 3면 6개, 4면 5개, 5면 0개' });
  paintBoard(P('p40-mission-6'), { rows: [[4, 4, 4, 4], [4, 3, 3, 3], [4, 3, 2, 2], [4, 3, 2, 1]], ans: '0면 3개, 1면 16개, 2면 16개, 3면 12개, 4면 3개, 5면 0개' });

  /* ---------- 위에서 본 모양(수)에서 칠해진 면 세기 ---------- */
  const heightGrid = cells => {
    const R0 = Math.max(...cells.map(q => q.r)) + 1, C0 = Math.max(...cells.map(q => q.c)) + 1;
    const g = Array.from({ length: R0 }, () => Array(C0).fill(0));
    cells.forEach(q => { g[q.r][q.c] = q.v ?? 1; });
    return g;
  };
  const gH = (g, r, c) => (r >= 0 && c >= 0 && r < g.length && c < g[0].length) ? g[r][c] : 0;
  const paintedGrid = (g, r, c, z) => {
    let n = 0;
    if (z === gH(g, r, c) - 1) n += 1;
    if (z === 0) n += 1;
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { if (gH(g, r + dr, c + dc) <= z) n += 1; });
    return n;
  };
  const columnCounts = (g, r, c) => { const out = [0, 0, 0, 0, 0, 0, 0]; for (let z = 0; z < gH(g, r, c); z += 1) out[paintedGrid(g, r, c, z)] += 1; return out; };
  const histoGrid = g => { const h = [0, 0, 0, 0, 0, 0, 0]; g.forEach((row, r) => row.forEach((_, c) => columnCounts(g, r, c).forEach((v, k) => { h[k] += v; }))); return h; };
  const corner = (b, s, col, size = 14) => hand(b.x + b.w - 9, b.y + 13.5, s, col, size);
  const gridPaint = (key, { ans, svgIdx = 0, hasTable = true, flag = '' }) => {
    ORIG[key] = ({ question, prompt }) => {
      const svg = svgsOf(prompt)[svgIdx];
      if (!svg || !answerOk(question, ans)) return null;
      const cells = cellsOf(svg).filter(q => q.v);
      if (!cells.length) return null;
      const g = heightGrid(cells), h = histoGrid(g), table = parseTable(ans);
      if (!same(h.slice(0, 6), table)) { dbg(key, '표 불일치', h.join(), '≠', table.join()); return null; }
      const total = sum(flat(g)), at = (r, c) => cells.find(q => q.r === r && q.c === c);
      const steps = [st('칸마다 쌓인 쌓기나무를 아래층부터 세어 봐요. 바닥 면과 옆으로 드러난 면, 맨 위 면이 칠해지고 맞닿은 면은 칠하지 않아요.', `칠해진 면의 수 = 6 − 맞닿은 면의 수\n쌓기나무 수 = ${flat(g).filter(v => v).join('+')} = ${total}개`, [], [], '')];
      for (let n = 5; n >= 0; n -= 1) {
        if (!h[n]) continue;
        const parts = [];
        const ops = clean(cells.map(q => { const k = columnCounts(g, q.r, q.c)[n]; if (!k) return null; parts.push(k); return [circ([q.x + q.w - 6.5, q.y + 6.5], 5.6, COLS[n], 1.2), hand(q.x + q.w - 6.5, q.y + 9.8, k, COLS[n], 9.5)]; }).flat());
        steps.push({ ...st(`${n}면이 칠해진 쌓기나무가 칸마다 몇 개 있는지 아래층부터 살펴서 써요.`, `${n}면이 칠해진 쌓기나무 = ${parts.join('+')} = ${h[n]}개`, ops, [], ''), solo: true, cells: [[n, h[n]]] });
      }
      steps.push(st('모두 더해서 쌓기나무의 수와 같은지 확인해요.', `쌓기나무 수 = ${h.slice(0, 6).filter(v => v).join('+')} = ${total}개`, [], [], ''));
      lastCells(prompt, steps, h);
      return { given: ['위에서 본 모양의 칸마다 쌓은 쌓기나무 수', '바닥 면까지 모든 겉면에 색칠'], ask: '색칠된 면의 수가 같은 쌓기나무의 개수', steps, answerStep: { ops: [], hl: [] }, boardAnswer: ans };
    };
  };
  gridPaint(P('p39-example-6-3'), { ans: '0면 0개, 1면 3개, 2면 9개, 3면 5개, 4면 4개, 5면 4개' });
  gridPaint(P('p40-mission-3'), { ans: '3개의 면이 칠해진 쌓기나무 11개 / 0면 2개, 1면 4개, 2면 9개, 3면 11개, 4면 6개, 5면 1개' });

  /* 한 모서리 1cm 쌓기나무로 쌓은 모양의 겉넓이 */
  ORIG[P('p40-mission-2')] = ({ question, prompt }) => {
    const svg = svgsOf(prompt)[0];
    if (!svg || !answerOk(question, '72cm²')) return null;
    const cells = cellsOf(svg).filter(q => q.v), g = heightGrid(cells);
    const total = sum(flat(g));
    const pairs = [];
    cells.forEach(q => { [[0, 1], [1, 0]].forEach(([dr, dc]) => { const o = cells.find(p => p.r === q.r + dr && p.c === q.c + dc); if (o) pairs.push([q, o, Math.min(q.v, o.v)]); }); });
    const touch = sum(pairs.map(p => p[2]));
    if (cells.length !== 7 || total !== 26 || touch !== 23) { dbg('p40-m2', total, touch, cells.length); return null; }
    const mids = pairs.map(([q, o, m]) => { const x = (q.cx + o.cx) / 2, y = (q.cy + o.cy) / 2; return hand(x, y + 4.5, m, G, 13); });
    return {
      given: ['위에서 본 모양의 칸마다 쌓은 쌓기나무 수', '쌓기나무 한 면의 넓이 1cm²'],
      ask: '페인트를 칠한 면의 넓이',
      steps: [
        { ...st('위에서 보이는 면과 바닥 면은 칸마다 1개씩이에요. 7칸에 2개씩 써요.', '위·아래 면의 수 = 7×2 = 14개', cells.map(q => corner(q, 2, B, 14)), [], ''), solo: true },
        { ...st('옆면은 쌓기나무 한 개에 4개씩이에요. 쌓기나무 수는 칸의 수를 모두 더해요.', '쌓기나무 수 = 4+6+5+4+3+3+1 = 26개\n옆면 = 26×4 = 104개', [], [], ''), solo: true },
        { ...st('이웃한 두 칸이 맞닿은 면은 칠하지 않아요. 맞닿은 곳은 두 칸 중 낮은 쪽의 수예요.', `맞닿은 곳 = ${pairs.map(p => p[2]).join('+')} = ${touch}곳`, mids, [], ''), solo: true },
        st('맞닿은 곳마다 면이 2개씩 가려져요. 가려진 면을 빼요.', '가려진 면 = 23×2 = 46개\n칠한 옆면 = 104−46 = 58개', [], [], ''),
        st('위·아래 면과 옆면을 더해요.', '칠한 면 = 14+58 = 72개\n넓이 = 72×1 = 72cm²', [], [], '')
      ],
      answerStep: { ops: [], hl: [] },
      boardAnswer: '72cm²'
    };
  };

  /* 예제 6-1: 위에서 본 11칸(모두 1층)에서 맞닿은 쌓기나무 */
  ORIG[P('p39-example-6-1')] = ({ question, prompt }) => {
    const svg = svgsOf(prompt)[0];
    if (!svg || !answerOk(question, '4개 / 색칠된 면의 수(맨 윗줄부터): 5 / 5, 4 / 4, 2, 3, 3 / 4, 3, 3, 4')) return null;
    const cells = cellsOf(svg);
    if (cells.length !== 11) return null;
    const touch = q => [[0, 1], [0, -1], [1, 0], [-1, 0]].filter(([dr, dc]) => cellAt(cells, q.r + dr, q.c + dc)).length;
    const ordered = [...cells].sort((a, b) => a.r - b.r || a.c - b.c);
    const paintedAns = ordered.map(q => 6 - touch(q));
    if (paintedAns.join() !== '5,5,4,4,2,3,3,4,3,3,4') { dbg('6-1', paintedAns.join()); return null; }
    const two = cells.filter(q => touch(q) === 2);
    return {
      given: ['쌓기나무 11개를 위에서 본 그림', '모두 1층, 한 칸에 1개'],
      ask: '다른 2개와 맞닿은 쌓기나무의 수 · 칸마다 색칠된 면의 수',
      steps: [
        { ...st('칸마다 앞뒤·양옆으로 이웃한 칸의 수, 곧 맞닿은 쌓기나무의 수를 세어 써요.', '맞닿은 쌓기나무 = 이웃한 칸의 수', cells.map(q => hand(q.cx, q.cy + 6, touch(q), B, 14)), [], ''), solo: true },
        { ...st('맞닿은 쌓기나무가 2개인 칸을 ○ 해요.', `2개와 맞닿은 쌓기나무 = ${two.length}개`, [...cells.map(q => hand(q.cx, q.cy + 6, touch(q), B, 14)), ...two.map(q => circ([q.cx, q.cy], 14, G, 2.6))], [], ''), solo: true },
        { ...st('위와 바닥 면은 늘 칠해지고, 맞닿은 면은 칠하지 않아요. 칸마다 색칠된 면의 수를 써요.', '색칠된 면의 수 = 6 − 맞닿은 면의 수', cells.map(q => hand(q.cx, q.cy + 6, 6 - touch(q), R, 14)), [], ''), solo: true }
      ],
      answerStep: { ops: [], hl: [] },
      boardAnswer: '4개'
    };
  };

  /* ---------- 107개 모양: 세 면이 칠해진 쌓기나무 ---------- */
  const markCubes = (iso, list, col, s) => clean(list.map(c => {
    const faces = ['top', 'left', 'right'].filter(f => c.full[f]).map(f => poly(iso.faceQuad(c, f), col, .36, 1.5));
    return [faces, c.visible ? cubeNote(iso, c, s, col, 1) : null];
  }));
  ORIG[P('p38-mission-3')] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg');
    if (!svg || !answerOk(question, '11개')) return null;
    const rows = [[5, 5, 5, 5, 3], [5, 5, 5, 5, 3], [5, 5, 5, 5, 3], [5, 5, 5, 5, 3], [3, 3, 3, 3, 3]];
    const iso = isoOf(svg, rows);
    if (!iso) { dbg('p38-m3 iso'); return null; }
    if (histo(iso)[3] !== 11 || iso.cubes.length !== 107) { dbg('p38-m3 수', histo(iso)[3], iso.cubes.length); return null; }
    const three = iso.cubes.filter(c => painted(iso, c) === 3);
    const lowBottom = three.filter(c => c.z === 0), lowTop = three.filter(c => c.z === 2), upTop = three.filter(c => c.z === 4);
    if (lowBottom.length !== 4 || lowTop.length !== 3 || upTop.length !== 4) { dbg('p38-m3 분류', lowBottom.length, lowTop.length, upTop.length); return null; }
    const hidden = l => l.filter(c => !c.visible).length;
    const lab = (l, n) => `${l.length}개${hidden(l) ? ` (보이지 않는 ${hidden(l)}개 포함)` : ''}`;
    return {
      given: ['쌓기나무 107개', '바닥 면을 포함한 모든 겉면에 페인트'],
      ask: '세 면에 페인트가 칠해진 쌓기나무의 수',
      steps: [
        st('세 면이 칠해진 쌓기나무는 세 모서리가 만나는 꼭짓점 자리에 있어요. 먼저 아래 덩어리(가로5·세로5·높이3)의 맨 아래층 네 모퉁이예요.', `아래 덩어리 맨 아래층 모퉁이 = ${lab(lowBottom)}`, markCubes(iso, lowBottom, B, 3), [], ''),
        st('아래 덩어리의 맨 위층 네 모퉁이 중에서 위 덩어리에 덮이지 않은 곳만 세요.', `아래 덩어리 맨 위층 모퉁이 = 4−1 = ${lab(lowTop)}`, markCubes(iso, lowTop, G, 3), [], ''),
        st('위 덩어리(가로4·세로4·높이2)의 맨 위층 네 모퉁이도 세 면이 칠해져요.', `위 덩어리 맨 위층 모퉁이 = ${lab(upTop)}`, markCubes(iso, upTop, R, 3), [], ''),
        st('가운데 층의 모퉁이는 옆 두 면만 칠해져서 세지 않아요. 모두 더해요.', '세 면이 칠해진 쌓기나무 = 4+3+4 = 11개', [], ['몇 개'], '')
      ],
      answerStep: { ops: [], hl: ['몇 개'] }
    };
  };

  /* ---------- 140개 계단 모양: 겉면에 붙이는 색종이 ---------- */
  ORIG[P('p38-mission-6')] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg');
    if (!svg || !answerOk(question, '빨간 색종이 112장, 파란 색종이 98장')) return null;
    const iso = isoOf(svg, rowsPyr(7));
    if (!iso || iso.cubes.length !== 140) { dbg('p38-m6 iso', !!iso); return null; }
    const tops = iso.cubes.filter(c => c.full.top).map(c => poly(iso.faceQuad(c, 'top'), B, .34, 1.2));
    const sides = iso.cubes.flatMap(c => ['left', 'right'].filter(f => c.full[f]).map(f => poly(iso.faceQuad(c, f), R, .3, 1.2)));
    const layerTop = z => { const c = iso.cubes.find(q => q.z === z && q.full.top) || iso.cubes.find(q => q.z === z && q.visible); return c ? iso.spot(c) : null; };
    return {
      given: ['쌓기나무 140개 = 7×7, 6×6, … , 1×1', '바닥에 수직인 면 = 빨간색, 바닥과 평행한 면 = 파란색'],
      ask: '빨간 색종이와 파란 색종이의 수',
      steps: [
        st('맨 아래층부터 7×7, 6×6, … , 1×1개씩 쌓은 7층 모양이에요. 바닥과 평행한 면(위에서 보이는 면)을 파란색으로 칠해요.', '위에서 보이는 면 = 맨 아래층 7×7 = 49장', tops, [], ''),
        st('바닥 면도 바닥과 평행한 면이라 파란 색종이를 붙여요. 위에서 보이는 면과 같은 49장이에요.', '바닥 면 = 7×7 = 49장\n파란 색종이 = 49+49 = 98장', [], [], ''),
        st('바닥에 수직인 옆면은 빨간 색종이예요. 각 층의 옆면은 그 층 둘레의 칸 수와 같아요.', '7×7층 옆면 = 7×4 = 28장 · 6×6층 = 6×4 = 24장', sides, [], ''),
        st('나머지 층도 같은 방법으로 구해서 모두 더해요.', '5×5층 = 20장 · 4×4층 = 16장 · 3×3층 = 12장 · 2×2층 = 8장 · 1×1층 = 4장\n빨간 색종이 = 28+24+20+16+12+8+4 = 112장', [], [], '')
      ],
      answerStep: { ops: [], hl: [] },
      boardAnswer: '빨간 색종이 112장, 파란 색종이 98장'
    };
  };

  /* ---------- 개념탐구 6: 양면테이프 ---------- */
  ORIG[P('p39-exploration-6')] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg');
    if (!svg || !answerOk(question, '26장')) return null;
    const rows = [[3, 2, 2, 3], [2, 1, 1, 2], [0, 1, 1, 0]];
    const iso = isoOf(svg, rows);
    if (!iso || iso.cubes.length !== 18) { dbg('p39-e6 iso', !!iso); return null; }
    /* 보이는 이음선: 위아래(가로 이음선)와 옆(세로 이음선)에 점을 찍는다 */
    const up = [], side = [];
    iso.cubes.forEach(c => {
      if (c.z > 0) { const f = c.full.left ? 'left' : c.full.right ? 'right' : null; if (f) { const q = iso.faceQuad(c, f); up.push(dot([(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2], B, 3.2)); } }
      const nb = iso.get(c.a + 1, c.b, c.z);
      if (nb && c.full.left && nb.full.left) { const p = iso.P(c.a + 1, c.b, c.z + .5); side.push(dot(p, G, 3.2)); }
    });
    return {
      given: ['쌓기나무 18개', '두 면이 맞닿는 곳마다 양면테이프 1장'],
      ask: '필요한 양면테이프의 수',
      steps: [
        st('위아래로 맞닿은 곳을 찾아요. 바닥에 놓인 칸이 10칸이므로 그 위에 올린 쌓기나무마다 한 곳씩이에요.', '위아래로 맞닿은 곳 = 18−10 = 8곳', up, [], ''),
        st('옆으로 맞닿은 곳을 층마다 세요. 1층은 뒷줄 3곳, 가운데 줄 3곳, 앞줄 1곳, 줄 사이 4+2곳이에요.', '1층에서 옆으로 맞닿은 곳 = 3+3+1+4+2 = 13곳', side, [], ''),
        st('2층은 뒷줄 3곳과 뒷줄·가운데 줄 사이 2곳이에요. 3층은 두 쌓기나무가 떨어져 있어서 없어요.', '2층 = 3+2 = 5곳 · 3층 = 0곳', [], [], ''),
        st('맞닿은 곳을 모두 더해요.', '양면테이프 = 8+13+5 = 26장', [], ['몇 장'], '')
      ],
      answerStep: { ops: [], hl: ['몇 장'] }
    };
  };

  /* ================= 위에서 본 모양(수) → 앞·옆에서 본 모양 그리기 ================= */
  const maxCellIn = (cells, g, kind, k) => {
    /* kind front: k = 세로줄(열), side: k = 가로줄(행, 앞쪽부터) */
    const R0 = g.length;
    if (kind === 'front') { const m = Math.max(...g.map(row => row[k])); for (let r = 0; r < R0; r += 1) if (g[r][k] === m && m > 0) return cellAt(cells, r, k); return null; }
    const r = R0 - 1 - k, m = Math.max(...g[r]); const c = g[r].indexOf(m); return m > 0 ? cellAt(cells, r, c) : null;
  };
  const colCounts = list => { const xs = [...new Set(list.map(q => r1(q.x)))].sort((a, b) => a - b); return xs.map(x => list.filter(q => r1(q.x) === x).length); };
  const viewsFromNumbers = (key, ans, outs, extra = {}) => {
    ORIG[key] = ({ question, prompt }) => {
      const all = svgsOf(prompt);
      if (!answerOk(question, ans) || !all[0]) return null;
      const top = cellsOf(all[0]).filter(q => q.v);
      if (!top.length) return null;
      const g = heightGrid(top), av = avCells(question);
      const front = g[0].map((_, c) => Math.max(...g.map(row => row[c]))), side = g.map(row => Math.max(...row)).reverse();
      const want = { front, side };
      for (const o of outs) { const seen = o.kind === 'front' ? front : side; const got = colCounts(av[o.av] || []); if (!same(got, seen.filter(v => v > 0).length === seen.length ? seen : got)) { dbg(key, '정답 그림 불일치', got.join(), seen.join()); return null; } if (sum(got) !== sum(seen)) { dbg(key, '합 불일치', got.join(), seen.join()); return null; } }
      targets(prompt, [0, ...outs.map(o => o.idx)]);
      const steps = [];
      outs.forEach((o, k) => {
        const hs = want[o.kind], nameK = o.kind === 'front' ? '앞' : '옆';
        const marks = hs.map((v, i) => maxCellIn(top, g, o.kind, i)).filter(Boolean).map(b => ovalAt(b, o.kind === 'front' ? G : B));
        const ops = [...onSvg(marks, 0), ...onSvg(shadeAll(av[o.av]), k + 1)];
        steps.push(st(o.kind === 'front' ? '앞에서 보면 세로줄마다 가장 높은 칸만 보여요. 그 칸의 수를 찾아 앞 모눈에 그려요.' : '오른쪽 옆에서 보면 왼쪽이 앞쪽이에요. 가로줄마다 가장 높은 칸을 찾아 옆 모눈에 그려요.', `${nameK}에서 보이는 높이 = ${o.kind === 'front' ? '왼쪽' : '앞쪽 줄'}부터 ${hs.join(', ')}개`, ops, [], ''));
      });
      return { given: ['위에서 본 모양의 칸마다 쌓은 쌓기나무 수', '그릴 빈 모눈'], ask: outs.map(o => o.kind === 'front' ? '앞에서 본 모양' : '옆에서 본 모양').join('과 '), steps, answerStep: { ops: [], hl: [] }, answerInPrompt: true, boardAnswer: '빈 모눈에 직접 그리기', ...extra };
    };
  };
  viewsFromNumbers(P('p29-example-1-3'), '앞: 왼쪽부터 3칸, 3칸, 3칸, 2칸 높이 / 옆: 왼쪽부터 2칸, 3칸, 3칸 높이 (그림 참조)', [{ kind: 'front', idx: 1, av: 0 }, { kind: 'side', idx: 2, av: 1 }]);
  viewsFromNumbers(P('p30-mission-3'), '앞: 왼쪽부터 2칸, 3칸, 1칸 높이 / 옆: 왼쪽부터 2칸, 2칸, 3칸 높이 (그림 참조)', [{ kind: 'front', idx: 1, av: 0 }, { kind: 'side', idx: 2, av: 1 }]);

  /* ---------- 3. 위·옆 모양으로 앞에서 본 모양 ---------- */
  ORIG[P('p30-mission-5')] = ({ question, prompt }) => {
    const all = svgsOf(prompt);
    if (!answerOk(question, '왼쪽부터 2칸, 2칸, 3칸 높이 (그림 참조)') || all.length < 3) return null;
    const top = cellsOf(all[0]).filter(q => q.dark);
    const rowsIdx = [...new Set(top.map(q => q.r))].sort((a, b) => a - b);
    if (top.length !== 6 || rowsIdx.length !== 3) { dbg('p30-m5 top', top.length, rowsIdx.length); return null; }
    const av = avCells(question);
    const hRow = [3, 2, 1];                                    // 뒷줄, 가운데 줄, 앞줄(옆에서 본 높이)
    const cellsIn = k => top.filter(q => q.r === rowsIdx[k]);
    if (cellsIn(0).length !== 1 || cellsIn(1).length !== 3 || cellsIn(2).length !== 2) { dbg('p30-m5 줄', cellsIn(0).length, cellsIn(1).length, cellsIn(2).length); return null; }
    const val = q => { const k = rowsIdx.indexOf(q.r); return k === 0 ? 3 : k === 2 ? 1 : 2; };
    const xs = [...new Set(top.map(q => q.c))].sort((a, b) => a - b);
    const front = xs.map(c => Math.max(...top.filter(q => q.c === c).map(val)));
    if (!same(colCounts(av[0] || []), front)) { dbg('p30-m5 앞', colCounts(av[0] || []).join(), front.join()); return null; }
    const right = Math.max(...top.map(q => q.x + q.w));
    targets(prompt, [0, 1]);
    const rowNote = (k, s, col) => hand(right + 11, top.find(q => q.r === rowsIdx[k]).cy + 5, s, col, 12);
    const digits = (list, col) => list.map(q => hand(q.cx, q.cy + 5, val(q), col, 14));
    return {
      given: ['위에서 본 모양(6칸)', '옆에서 본 높이 앞쪽 줄부터 1, 2, 3개', '쌓기나무 11개'],
      ask: '앞에서 본 모양',
      steps: [
        { ...st('옆에서 본 높이가 앞쪽 줄부터 1층, 2층, 3층이에요. 줄마다 가장 높은 칸의 수를 줄 옆에 써요.', '옆에서 본 높이 = 앞쪽 줄부터 1, 2, 3개', onSvg([rowNote(2, 1, B), rowNote(1, 2, B), rowNote(0, 3, B)], 0), [], ''), solo: true },
        st('맨 앞줄 두 칸은 1개씩, 맨 뒷줄 한 칸은 3개예요.', '맨 앞줄 = 1+1 = 2개 · 맨 뒷줄 = 3개', onSvg([...digits(cellsIn(2), R), ...digits(cellsIn(0), R)], 0), [], ''),
        st('가운데 줄은 모두 11−2−3 = 6개이고, 3칸이 2개 이하이므로 세 칸 모두 2개예요.', '가운데 줄 = 11−2−3 = 6개 = 2+2+2', onSvg(digits(cellsIn(1), R), 0), [], ''),
        st('앞에서 보면 세로줄마다 가장 높은 칸이 보여요. 앞 모눈에 그려요.', `앞에서 본 높이 = 왼쪽부터 ${front.join(', ')}개`, [...onSvg(xs.map(c => { const q = top.filter(t => t.c === c).sort((a, b) => val(b) - val(a))[0]; return ovalAt(q, G); }), 0), ...onSvg(shadeAll(av[0]), 1)], [], '')
      ],
      answerStep: { ops: [], hl: [] }, answerInPrompt: true, boardAnswer: '앞에서 본 모양을 빈 모눈에 직접 그리기'
    };
  };

  /* ---------- 숫자 모눈(가·나·다) 속 수 세기 ---------- */
  const pickedGrids = (key, ans, count, min, nameOf, extraNote) => {
    ORIG[key] = ({ question, prompt }) => {
      const all = svgsOf(prompt).slice(0, count);
      if (!answerOk(question, ans) || all.length !== count) return null;
      targets(prompt, all.map((_, i) => i));
      const per = all.map(sv => cellsOf(sv).filter(q => q.v !== null));
      if (per.some(l => !l.length)) return null;
      const hit = per.map(l => l.filter(q => q.v >= min));
      const ops = [];
      all.forEach((_, i) => hit[i].forEach(q => ops.push({ ...ovalAt(q, COLS[1 + (i % 3)]), on: i })));
      const lines = hit.map((l, i) => `${nameOf[i]}의 ${min}층 = ${l.map(q => q.v).join(', ')} → ${l.length}칸`);
      return { ...extraNote(per, hit, ops, lines) };
    };
  };
  pickedGrids(P('p31-example-2-2'), '나, 다, 가', 3, 3, ['가', '나', '다'], (per, hit, ops, lines) => ({
    given: ['가, 나, 다의 칸마다 쌓은 쌓기나무 수'], ask: '3층에 있는 쌓기나무가 많은 순서',
    steps: [
      st('3층에 쌓기나무가 있는 칸은 3 이상의 수가 적힌 칸이에요. 가에서 3 이상인 칸을 ○ 해요.', lines[0], ops.filter(o => o.on === 0), [], ''),
      st('나에서도 3 이상인 칸을 ○ 해요.', lines[1], ops.filter(o => o.on === 1), [], ''),
      st('다에서도 3 이상인 칸을 ○ 해요.', lines[2], ops.filter(o => o.on === 2), [], ''),
      st('3층의 쌓기나무가 많은 순서로 써요.', `3층의 수 = 가 ${hit[0].length}개 · 나 ${hit[1].length}개 · 다 ${hit[2].length}개\n많은 순서 = 나, 다, 가`, [], ['많은 순서'], '')
    ], answerStep: { ops: [], hl: ['많은 순서'] }
  }));
  pickedGrids(P('p32-mission-2'), '9개', 2, 4, ['㉮', '㉯'], (per, hit, ops, lines) => ({
    given: ['㉮, ㉯의 칸마다 쌓은 쌓기나무 수'], ask: '4층에 쌓인 쌓기나무의 수',
    steps: [
      st('4층에 쌓기나무가 있는 칸은 4 이상의 수가 적힌 칸이에요. ㉮에서 4 이상인 칸을 ○ 해요.', lines[0], ops.filter(o => o.on === 0), [], ''),
      st('㉯에서도 4 이상인 칸을 ○ 해요.', lines[1], ops.filter(o => o.on === 1), [], ''),
      st('두 모양의 4층 쌓기나무를 더해요.', `4층의 쌓기나무 = ${hit[0].length}+${hit[1].length} = ${hit[0].length + hit[1].length}개`, [], ['몇 개'], '')
    ], answerStep: { ops: [], hl: ['몇 개'] }
  }));

  /* ================= 입체 그림 ↔ 위·앞·옆 모양 ================= */
  const isoFaces = (avSvgEl) => [...avSvgEl.querySelectorAll('path')].map(p => {
    const d = (p.getAttribute('d') || '').trim(), n = (d.match(/-?\d+(?:\.\d+)?/gu) || []).map(Number), fl = p.getAttribute('fill');
    return /^M[^A-Za-z]+(?:L[^A-Za-z]+){3}Z$/u.test(d) && n.length === 8 && fl && fl !== 'none' ? { d, fill: fl } : null;
  }).filter(Boolean);
  const avFaceOps = (question) => {
    const t = document.createElement('template'); t.innerHTML = String((question && question.answerVisual) || '');
    const sv = [...t.content.querySelectorAll('svg')].find(s => s.getAttribute('viewBox') === '0 0 332 176');
    if (!sv) return [];
    return isoFaces(sv).flatMap(f => [path(f.d, f.fill, 0, '', 1), path(f.d, R, 2.2)]);
  };
  const topBoxFn = (avTop) => {
    const w = avTop[0].w, x0 = Math.min(...avTop.map(q => q.x)), y0 = Math.min(...avTop.map(q => q.y));
    return (r, c) => ({ x: x0 + c * w, y: y0 + r * w, w, h: w, cx: x0 + c * w + w / 2, cy: y0 + r * w + w / 2 });
  };
  const heightDigits = (boxOf, rows, col = R) => rows.flatMap((row, r) => row.map((v, c) => v ? hand(boxOf(r, c).cx, boxOf(r, c).cy + 5, v, col, 14) : null)).filter(Boolean);
  const maxMarks = (boxOf, rows, kind, col) => {
    const nr = rows.length, nc = rows[0].length, out = [];
    if (kind === 'front') for (let c = 0; c < nc; c += 1) { const m = Math.max(...rows.map(r => r[c])); const r = rows.findIndex(row => row[c] === m); if (m > 0) out.push(ovalAt(boxOf(r, c), col)); }
    else for (let k = 0; k < nr; k += 1) { const r = nr - 1 - k, m = Math.max(...rows[r]); if (m > 0) out.push(ovalAt(boxOf(r, rows[r].indexOf(m)), col)); }
    return out;
  };
  const frontOf = rows => rows[0].map((_, c) => Math.max(...rows.map(r => r[c])));
  const sideOf = rows => rows.map(r => Math.max(...r)).reverse();

  /* 예제 1-1: 15개로 쌓은 입체의 위·앞·옆 모양 */
  ORIG[P('p29-example-1-1')] = ({ question, prompt }) => {
    const all = svgsOf(prompt);
    if (all.length !== 4 || !answerOk(question, '위: 뒷줄 왼쪽 끝·오른쪽 끝, 가운데 줄 4칸, 앞줄 오른쪽 2칸 / 앞: 왼쪽부터 3칸, 2칸, 1칸, 3칸 높이 / 옆: 왼쪽부터 2칸, 3칸, 3칸 높이 (그림 참조)')) return null;
    const rows = [[2, 0, 0, 3], [3, 2, 1, 1], [0, 0, 1, 2]];
    const iso = isoOf(all[0], rows);
    if (!iso || iso.cubes.length !== 15) { dbg('p29-e1-1 iso', !!iso); return null; }
    const av = avCells(question);
    if (av.length < 3 || av[0].length !== 8 || !same(colCounts(av[1]), frontOf(rows)) || !same(colCounts(av[2]), sideOf(rows))) { dbg('p29-e1-1 av', av.map(l => l.length).join()); return null; }
    targets(prompt, [0, 1, 2, 3]);
    const box = topBoxFn(av[0]);
    const hidden = iso.cubes.filter(c => !c.visible);
    const hid = hidden.flatMap(c => [onSvg(ghost(iso, c.a, c.b, c.z, R), 0), onSvg([ghostLabel(iso, c.a, c.b, c.z, '1', R)], 0)]).flat();
    return {
      given: ['쌓기나무 15개로 쌓은 모양', '위·앞·오른쪽 옆에서 본 모양을 그릴 빈 모눈'],
      ask: '위, 앞, 오른쪽 옆에서 본 모양',
      steps: [
        st('그림에서 보이는 쌓기나무를 세어 보면 14개예요. 15개이므로 보이지 않는 곳에 1개가 더 있어요. 둘러싸여 보이지 않는 칸에 점선으로 그려요.', '보이는 쌓기나무 = 2+3+3+2+1+1+2 = 14개\n보이지 않는 쌓기나무 = 15−14 = 1개', hid, [], ''),
        st('위에서 보면 쌓기나무가 있는 칸이 보여요. 칸마다 쌓은 개수를 써 가며 위 모눈에 그려요.', '위에서 본 모양 = 뒷줄 2칸 · 가운데 줄 4칸 · 앞줄 2칸', [...onSvg(shadeAll(av[0]), 1), ...onSvg(heightDigits(box, rows, R), 1)], [], ''),
        st('앞에서 보면 세로줄마다 가장 높은 칸만 보여요. 앞 모눈에 그려요.', `앞에서 본 높이 = 왼쪽부터 ${frontOf(rows).join(', ')}개`, [...onSvg(maxMarks(box, rows, 'front', G), 1), ...onSvg(shadeAll(av[1]), 2)], [], ''),
        st('오른쪽 옆에서 보면 왼쪽이 앞쪽이에요. 가로줄마다 가장 높은 칸을 옆 모눈에 그려요.', `옆에서 본 높이 = 앞쪽 줄부터 ${sideOf(rows).join(', ')}개`, [...onSvg(maxMarks(box, rows, 'side', B), 1), ...onSvg(shadeAll(av[2]), 3)], [], '')
      ],
      answerStep: { ops: [], hl: [] }, answerInPrompt: true, boardAnswer: '위·앞·옆에서 본 모양을 빈 모눈에 직접 그리기'
    };
  };

  /* 미션 6: ㉠, ㉡ 자리에 하나씩 더 쌓은 뒤 옆에서 본 모양 */
  ORIG[P('p30-mission-6')] = ({ question, prompt }) => {
    const all = svgsOf(prompt);
    if (all.length !== 2 || !answerOk(question, '왼쪽부터 2칸, 2칸, 3칸 높이 (그림 참조)')) return null;
    const iso = isoOf(all[0], [[2, 3], [1, 1], [1, 0]]);
    if (!iso || iso.cubes.length !== 8) { dbg('p30-m6 iso', !!iso); return null; }
    const marks = [...all[0].querySelectorAll('text')].filter(t => /^[㉠㉡]$/u.test(t.textContent.trim())).map(t => ({ s: t.textContent.trim(), x: Number(t.getAttribute('x')), y: Number(t.getAttribute('y')) }));
    if (marks.length !== 2) { dbg('p30-m6 ㉠㉡', marks.length); return null; }
    const cols = [];
    for (let b = 0; b < iso.nb; b += 1) for (let a = 0; a < iso.na; a += 1) if (iso.hgt(a, b)) cols.push({ a, b, p: iso.topSpot(a, b) });
    const pick = m => cols.filter(c => c.p).sort((p, q) => Math.hypot(p.p[0] - m.x, p.p[1] - m.y) - Math.hypot(q.p[0] - m.x, q.p[1] - m.y))[0];
    const spots = marks.map(pick);
    if (spots.some(s => !s)) return null;
    const av = avCells(question);
    const after = (a, b) => iso.hgt(a, b) + (spots.some(s => s.a === a && s.b === b) ? 1 : 0);
    const side = Array.from({ length: iso.nb }, (_, b) => Math.max(...Array.from({ length: iso.na }, (_, a) => after(a, b))));
    if (!same(colCounts(av[0] || []), side)) { dbg('p30-m6 옆', colCounts(av[0] || []).join(), side.join()); return null; }
    targets(prompt, [0, 1]);
    const addOps = spots.flatMap(s => [...ghost(iso, s.a, s.b, iso.hgt(s.a, s.b), R), (() => { const q = iso.P(s.a + .5, s.b, iso.hgt(s.a, s.b) + .5); return hand(q[0], q[1], '+1', R, unitSize(iso) * .7); })()]);
    const tops = [];
    for (let b = 0; b < iso.nb; b += 1) { let best = null; for (let a = 0; a < iso.na; a += 1) if (!best || after(a, b) > after(best.a, best.b)) best = { a, b }; const h = after(best.a, best.b); const p = iso.P(best.a + .5, best.b + .5, h); tops.push(hand(p[0], p[1], h, B, unitSize(iso) * .7)); }
    return {
      given: ['쌓기나무 모양', '㉠, ㉡ 자리에 1개씩 더 쌓기'],
      ask: '옆에서 본 모양',
      steps: [
        st('㉠과 ㉡ 자리에 쌓기나무를 하나씩 더 쌓아요. 점선으로 그려요.', '㉠ = 1+1 = 2개 · ㉡ = 1+1 = 2개', onSvg(addOps, 0), [], ''),
        st('오른쪽 옆에서 보면 앞줄이 왼쪽에 보여요. 앞줄부터 줄마다 가장 높게 쌓인 층을 써요.', `옆에서 본 높이 = 앞줄부터 ${side.join(', ')}개`, onSvg([...addOps, ...tops], 0), [], ''),
        st('옆 모눈에 앞줄부터 차례로 그려요.', `옆에서 본 모양 = 왼쪽부터 ${side.join(', ')}칸 높이`, onSvg(shadeAll(av[0]), 1), [], '')
      ],
      answerStep: { ops: [], hl: [] }, answerInPrompt: true, boardAnswer: '옆에서 본 모양을 빈 모눈에 직접 그리기'
    };
  };

  /* 미션 4: 위·앞·옆이 모두 같은 입체(쌓기나무 6개)의 위에서 본 모양 */
  ORIG[P('p30-mission-4')] = ({ question, prompt }) => {
    const all = svgsOf(prompt);
    if (all.length !== 1 || !answerOk(question, '한 변이 쌓기나무 2개 길이인 정사각형 모양 (그림 참조)')) return null;
    const av = avCells(question);
    if (!av[0] || av[0].length !== 4) { dbg('p30-m4 av', (av[0] || []).length); return null; }
    const box = topBoxFn(av[0]);
    const rows = [[1, 2], [2, 1]];
    return {
      given: ['쌓기나무 6개', '위·앞·오른쪽 옆에서 본 모양이 모두 같음'],
      ask: '위에서 본 모양',
      steps: [
        st('앞에서 본 모양은 쌓기나무가 바닥에서부터 쌓여 있어서 위에서 본 모양과 같아야 해요. 쌓기나무 6개로 만들 수 있는 것은 한 변이 2칸인 정사각형(4칸)이에요.', '위에서 본 모양 = 2×2칸 = 4칸', shadeAll(av[0]), [], ''),
        st('4칸에 6개를 쌓아요. 가운데 두 칸에 2개씩, 나머지 두 칸에 1개씩 쌓으면 앞·옆에서도 2×2 정사각형이 돼요.', '쌓기나무 = 2+2+1+1 = 6개', [...shadeAll(av[0]), ...heightDigits(box, rows, B)], [], '')
      ],
      answerStep: { ops: [], hl: [] }, answerInPrompt: true, boardAnswer: '위에서 본 모양을 빈 모눈에 직접 그리기'
    };
  };

  /* 위·앞·옆 모양을 보고 쌓기나무 모양(점 격자) 그리기 */
  const drawSolid = (key, ans, { heights, hl }) => {
    ORIG[key] = ({ question, prompt }) => {
      const all = svgsOf(prompt);
      if (all.length !== 4 || !answerOk(question, ans)) return null;
      const top = cellsOf(all[0]).filter(q => q.dark), front = cellsOf(all[1]).filter(q => q.dark), side = cellsOf(all[2]).filter(q => q.dark);
      const rowsIdx = [...new Set(top.map(q => q.r))].sort((a, b) => a - b);
      const rows = heights(top, rowsIdx);
      if (!rows) { dbg(key, '높이표 실패'); return null; }
      const nrow = rows.length, ncol = Math.max(...top.map(q => q.c)) - Math.min(...top.map(q => q.c)) + 1;
      if (!same(colCounts(front), frontOf(rows).filter(v => v)) && !same(colCounts(front), frontOf(rows))) { dbg(key, '앞 불일치', colCounts(front).join(), frontOf(rows).join()); return null; }
      if (!same(colCounts(side), sideOf(rows).filter(v => v)) && !same(colCounts(side), sideOf(rows))) { dbg(key, '옆 불일치', colCounts(side).join(), sideOf(rows).join()); return null; }
      const faces = avFaceOps(question);
      if (!faces.length) { dbg(key, 'AV 그림 없음'); return null; }
      targets(prompt, [0, 3]);
      const x0 = Math.min(...top.map(q => q.x)), y0 = Math.min(...top.map(q => q.y)), w = top[0].w;
      const boxOf = (r, c) => ({ x: x0 + c * w, y: y0 + r * w, w, h: w, cx: x0 + c * w + w / 2, cy: y0 + r * w + w / 2 });
      const right = x0 + ncol * w + 4, bottom = y0 + nrow * w;
      const sideN = sideOf(rows), frontN = frontOf(rows);
      const rowNotes = sideN.map((v, k) => hand(right + 8, boxOf(nrow - 1 - k, 0).cy + 5, v, B, 12));
      const colNotes = frontN.map((v, c) => hand(boxOf(0, c).cx, bottom + 14, v, G, 12));
      const total = sum(flat(rows));
      return {
        given: ['위·앞·옆에서 본 모양', '그릴 점 격자'],
        ask: '쌓은 쌓기나무의 모양',
        steps: [
          { ...st(hl[0], hl[1](rows), [...onSvg(rowNotes, 0), ...onSvg(colNotes, 0)], [], ''), solo: true },
          st(hl[2], hl[3](rows), onSvg(heightDigits(boxOf, rows, R), 0), [], ''),
          st('칸마다 쌓은 개수대로 점 격자에 쌓기나무를 그려요. 뒤쪽부터 그려요.', `쌓기나무 = ${flat(rows).filter(v => v).join('+')} = ${total}개`, onSvg(faces, 1), [], '')
        ],
        answerStep: { ops: [], hl: [] }, answerInPrompt: true, boardAnswer: '점 격자에 쌓기나무 모양을 직접 그리기'
      };
    };
  };
  drawSolid(P('p29-example-1-2'), '그림 참조 (뒤쪽 한 칸 3개, 가운데 줄 왼쪽에서부터 1개·1개·2개, 맨 앞 한 칸 1개)', {
    heights: (top, ri) => {
      const g = ri.map(r => top.filter(q => q.r === r).sort((a, b) => a.c - b.c));
      if (g.map(l => l.length).join() !== '1,3,1') return null;
      const c0 = Math.min(...top.map(q => q.c)), nc = Math.max(...top.map(q => q.c)) - c0 + 1;
      const put = (l, vals) => { const row = Array(nc).fill(0); l.forEach((q, i) => { row[q.c - c0] = vals[i]; }); return row; };
      return [put(g[0], [3]), put(g[1], [1, 1, 2]), put(g[2], [1])];
    },
    hl: ['옆에서 본 높이는 앞쪽 줄부터 1, 2, 3층이고, 앞에서 본 높이는 왼쪽부터 3, 1, 2층이에요. 위 모눈 가장자리에 써요.', rows => `옆 = 앞쪽 줄부터 ${sideOf(rows).slice().reverse().reverse().join(', ')}개 · 앞 = 왼쪽부터 ${frontOf(rows).join(', ')}개`,
      '맨 뒤 칸은 앞·옆에서 모두 3층이라 3개, 맨 앞 칸은 1개예요. 가운데 줄은 오른쪽 칸 2개, 가운데 칸 1개이고, 남은 왼쪽 칸은 8−3−1−2−1 = 1개예요.', rows => `칸마다 쌓은 수 = 뒷줄 ${rows[0].filter(v => v).join(',')} · 가운데 줄 ${rows[1].filter(v => v).join(',')} · 앞줄 ${rows[2].filter(v => v).join(',')}`]
  });
  drawSolid(P('p30-mission-1'), '그림 참조 (맨 뒤 줄은 왼쪽부터 3개·2개, 가운데 줄 왼쪽 칸 2개, 맨 앞 줄 왼쪽 칸 1개)', {
    heights: (top, ri) => {
      const g = ri.map(r => top.filter(q => q.r === r).sort((a, b) => a.c - b.c));
      if (g.map(l => l.length).join() !== '2,1,1') return null;
      const c0 = Math.min(...top.map(q => q.c)), nc = Math.max(...top.map(q => q.c)) - c0 + 1;
      const put = (l, vals) => { const row = Array(nc).fill(0); l.forEach((q, i) => { row[q.c - c0] = vals[i]; }); return row; };
      return [put(g[0], [3, 2]), put(g[1], [2]), put(g[2], [1])];
    },
    hl: ['옆에서 본 높이는 앞쪽 줄부터 1, 2, 3층이고, 앞에서 본 높이는 왼쪽부터 3, 2층이에요. 위 모눈 가장자리에 써요.', rows => `옆 = 앞쪽 줄부터 ${sideOf(rows).join(', ')}개 · 앞 = 왼쪽부터 ${frontOf(rows).join(', ')}개`,
      '맨 앞 칸은 옆에서 1층이라 1개, 가운데 칸은 2개, 맨 뒷줄 왼쪽 칸은 3개예요. 뒷줄 오른쪽 칸은 앞에서 본 오른쪽 줄이 2층이라 2개예요.', rows => `칸마다 쌓은 수 = 뒷줄 ${rows[0].filter(v => v).join(',')} · 가운데 줄 ${rows[1].filter(v => v).join(',')} · 앞줄 ${rows[2].filter(v => v).join(',')}`]
  });

  /* ================= 위·앞·옆에서 본 모양으로 쌓기나무 수 구하기 ================= */
  const darkOf = svg => cellsOf(svg).filter(q => q.dark);
  const colHeights = (svg, axis) => {
    const d = darkOf(svg);
    if (!d.length) return [];
    const k = axis === 'c' ? 'c' : 'r', lo = Math.min(...d.map(q => q[k])), hi = Math.max(...d.map(q => q[k]));
    return Array.from({ length: hi - lo + 1 }, (_, i) => d.filter(q => q[k] === lo + i).length);
  };
  const rowsFront = rows => rows[0].map((_, c) => Math.max(...rows.map(r => r[c])));
  const rowsSide = rows => rows.map(r => Math.max(...r)).reverse();
  const STAGE_COLS = [R, B, G, COLS[4], COLS[5], R];
  const BRIGHT = ['#ffe45c', '#7fe3ff', '#ffb06b', '#b9f47a', '#ff9fc0', '#ffe45c'];
  const gridLines = (x0, y0, nr, nc, w) => {
    const o = [];
    for (let i = 0; i <= nr; i += 1) o.push({ k: 'l', p: [x0, r1(y0 + i * w)], q: [r1(x0 + nc * w), r1(y0 + i * w)], col: INK, w: 1.2 });
    for (let j = 0; j <= nc; j += 1) o.push({ k: 'l', p: [r1(x0 + j * w), y0], q: [r1(x0 + j * w), r1(y0 + nr * w)], col: INK, w: 1.2 });
    return o;
  };
  /* cfg: key, ans, hasTop, configs{name: rows}, totals, stages, noteTitle */
  const viewCount = cfg => {
    ORIG[cfg.key] = ({ question, prompt }) => {
      const all = svgsOf(prompt), n = all.length;
      if (!answerOk(question, cfg.ans) || n !== (cfg.hasTop ? 3 : 2)) return null;
      const front = all[cfg.hasTop ? 1 : 0], side = all[cfg.hasTop ? 2 : 1];
      const fh = colHeights(front, 'c'), sh = colHeights(side, 'c');
      let top = null;
      if (cfg.hasTop) top = darkOf(all[0]);
      for (const [name, rows] of Object.entries(cfg.configs)) {
        if (!same(rowsFront(rows), fh) || !same(rowsSide(rows), sh)) { dbg(cfg.key, name, '앞·옆 불일치', rowsFront(rows).join(), fh.join(), rowsSide(rows).join(), sh.join()); return null; }
        if (cfg.totals && cfg.totals[name] !== sum(flat(rows))) { dbg(cfg.key, name, '합', sum(flat(rows)), cfg.totals[name]); return null; }
        if (top) {
          const r0 = Math.min(...top.map(q => q.r)), c0 = Math.min(...top.map(q => q.c));
          const bad = rows.some((row, r) => row.some((v, c) => cfg.strictTop !== false && (!!v !== top.some(q => q.r - r0 === r && q.c - c0 === c)) && !(v === 0 && cfg.zeroOk)));
          if (bad || top.length !== cfg.topCount) { dbg(cfg.key, name, '위 모양 불일치', top.length); return null; }
        }
      }
      const rows0 = Object.values(cfg.configs)[0], nr = rows0.length, nc = rows0[0].length;
      let boxOf, on, noteR, noteB, setup = [];
      if (top) {
        const w = top[0].w, x0 = Math.min(...top.map(q => q.x)), y0 = Math.min(...top.map(q => q.y));
        boxOf = (r, c) => ({ cx: x0 + c * w + w / 2, cy: y0 + r * w + w / 2, w });
        noteR = x0 + nc * w + 9; noteB = y0 + nr * w + 14; on = 0;
        targets(prompt, [0, 1, 2]);
      } else {
        const vb = (side.getAttribute('data-vb0') || side.getAttribute('viewBox') || '0 0 80 80').split(/\s+/u).map(Number), w = 28;
        const x0 = vb[0] + vb[2] + 22, y0 = vb[1] + vb[3] - nr * w - 6;
        boxOf = (r, c) => ({ cx: x0 + c * w + w / 2, cy: y0 + r * w + w / 2, w });
        noteR = x0 + nc * w + 9; noteB = y0 + nr * w + 14; on = n - 1;
        padSvg(side, 0, 0, 22 + nc * w + 24, 0);
        setup = [...gridLines(x0, y0, nr, nc, w), hand(x0 + nc * w / 2, y0 - 7, '위에서 본 모양', INK, 9)];
        targets(prompt, [0, 1]);
      }
      const digit = (r, c, v, col) => hand(boxOf(r, c).cx, boxOf(r, c).cy + (6), v, col, String(v).length > 1 ? 10 : 14);
      const fi = cfg.hasTop ? 1 : 0, si = fi + 1;
      const topOps = (svg, idx, col) => { const d = darkOf(svg), cs = [...new Set(d.map(q => q.c))].sort((a, b) => a - b); return cs.map(c => { const col0 = d.filter(q => q.c === c), q = col0.sort((a, b) => a.r - b.r)[0]; return { ...hand(q.cx, q.cy + 5, col0.length, col, 13), on: idx }; }); };
      const marginNotes = () => [...topOps(front, fi, '#7fe3ff'), ...topOps(side, si, '#b9f47a')];
      const steps = [{ ...st(cfg.intro, cfg.introEq(rowsFront(rows0), rowsSide(rows0)), [...onSvg(setup, on), ...marginNotes()], [], ''), solo: false }];
      cfg.stages.forEach((sg, k) => {
        const rows = cfg.configs[sg.cfg || Object.keys(cfg.configs)[0]];
        const pal = top ? BRIGHT : STAGE_COLS, col = (sg.cfg === 'min' && top) ? BRIGHT[(sg.ci === undefined ? 2 : sg.ci)] : pal[k % pal.length];
        const ops = [...sg.cells.map(([r, c, v]) => digit(r, c, v === undefined ? rows[r][c] : v, col)), ...(sg.extra ? sg.extra(boxOf) : [])];
        steps.push({ ...st(sg.say, sg.eq, onSvg(ops, on), sg.hl || [], ''), ...(sg.solo ? { solo: true } : {}) });
      });
      return { given: cfg.given, ask: cfg.ask, steps, answerStep: { ops: [], hl: cfg.hl || [] } };
    };
  };
  const cl = (rows, list) => list.map(([r, c]) => [r, c, rows[r][c]]);

  const R211 = [[0, 0, 1, 1], [0, 0, 3, 0], [1, 2, 4, 2], [0, 1, 0, 0]];
  viewCount({
    key: P('p31-example-2-1'), ans: '15개', hasTop: true, topCount: 8, configs: { a: R211 }, totals: { a: 15 },
    given: ['위·앞·오른쪽 옆에서 본 모양'], ask: '사용된 쌓기나무의 수', hl: ['몇 개'],
    intro: '옆에서 본 높이는 앞줄부터 1, 4, 3, 1층이고, 앞에서 본 높이는 왼쪽부터 1, 2, 4, 2층이에요. 위에서 본 모양의 가장자리에 써요.',
    introEq: (f, s) => `앞 = 왼쪽부터 ${f.join(', ')}층 · 옆 = 앞줄부터 ${s.join(', ')}층`,
    stages: [
      { say: '옆에서 본 높이가 1층인 줄은 그 줄의 칸이 모두 1개씩이에요. 맨 앞줄 1칸과 맨 뒷줄 2칸은 1개, 뒤에서 둘째 줄의 한 칸은 3개예요.', eq: '1이 되는 줄 = 1+1+1 = 3개 · 뒤에서 둘째 줄 = 3개', cells: cl(R211, [[3, 1], [0, 2], [0, 3], [1, 2]]) },
      { say: '앞에서 본 왼쪽 줄은 1층이고 둘째 줄은 2층이에요. 가운데 앞줄의 두 칸은 1개와 2개예요.', eq: '가운데 앞줄 왼쪽 두 칸 = 1개, 2개', cells: cl(R211, [[2, 0], [2, 1]]) },
      { say: '앞에서 본 셋째 줄은 4층이라 옆에서 본 4층인 줄의 그 칸이 4개이고, 넷째 줄은 2층이에요.', eq: '남은 두 칸 = 4개, 2개', cells: cl(R211, [[2, 2], [2, 3]]), hl: [] },
      { say: '칸마다 쌓은 수를 모두 더해요.', eq: '쌓기나무 = 1+1+1+3+1+2+4+2 = 15개', cells: [], hl: ['몇 개'] }
    ]
  });
  const R321 = [[2, 3, 2], [0, 1, 1]];
  viewCount({
    key: P('p32-mission-1'), ans: '9개', hasTop: true, topCount: 5, configs: { a: R321 }, totals: { a: 9 },
    given: ['위·앞·오른쪽 옆에서 본 모양'], ask: '필요한 쌓기나무의 수', hl: ['몇 개'],
    intro: '옆에서 본 높이는 앞줄부터 1, 3층이고, 앞에서 본 높이는 왼쪽부터 2, 3, 2층이에요. 위에서 본 모양의 가장자리에 써요.',
    introEq: (f, s) => `앞 = 왼쪽부터 ${f.join(', ')}층 · 옆 = 앞줄부터 ${s.join(', ')}층`,
    stages: [
      { say: '옆에서 본 앞줄이 1층이므로 앞줄 두 칸은 1개씩이에요.', eq: '앞줄 = 1+1 = 2개', cells: cl(R321, [[1, 1], [1, 2]]) },
      { say: '뒷줄은 앞줄이 1개씩이라 앞에서 본 높이가 그대로 뒷줄 칸의 개수예요.', eq: '뒷줄 = 2+3+2 = 7개', cells: cl(R321, [[0, 0], [0, 1], [0, 2]]) },
      { say: '모두 더해요.', eq: '쌓기나무 = 2+3+2+1+1 = 9개', cells: [], hl: ['몇 개'] }
    ]
  });
  const R324 = [[1, 1, 0], [1, 3, 1], [1, 2, 0]];
  viewCount({
    key: P('p32-mission-4'), ans: '3개', hasTop: true, topCount: 7, configs: { a: R324 }, totals: { a: 10 },
    given: ['위·앞·옆에서 본 모양', '쌓기나무 30개'], ask: '만들 수 있는 모양의 수', hl: ['몇 개'],
    intro: '앞에서 본 높이는 왼쪽부터 1, 3, 1층이고, 옆에서 본 높이는 앞줄부터 2, 3, 1층이에요. 가장자리에 써요.',
    introEq: (f, s) => `앞 = 왼쪽부터 ${f.join(', ')}층 · 옆 = 앞줄부터 ${s.join(', ')}층`,
    stages: [
      { say: '앞에서 본 높이가 1층인 왼쪽 줄과 오른쪽 줄은 모두 1개씩이에요.', eq: '1층인 줄의 칸 = 1+1+1+1 = 4개', cells: cl(R324, [[0, 0], [1, 0], [2, 0], [1, 2]]) },
      { say: '가운데 줄은 옆에서 본 높이를 따라 뒤에서부터 1개, 3개, 2개예요.', eq: '가운데 줄 = 1+3+2 = 6개', cells: cl(R324, [[0, 1], [1, 1], [2, 1]]) },
      { say: '한 모양에 쓰이는 개수를 구한 뒤 30개를 나눠요.', eq: '한 모양 = 4+6 = 10개\n만들 수 있는 모양 = 30÷10 = 3개', cells: [], hl: ['몇 개'] }
    ]
  });
  const R327 = [[4, 4, 4, 4, 1], [0, 4, 4, 4, 0], [4, 4, 5, 5, 0]];
  viewCount({
    key: P('p32-mission-7'), ans: '78개', hasTop: true, topCount: 12, configs: { a: R327 }, totals: { a: 47 },
    given: ['위·앞·옆에서 본 모양', '가장 작은 정육면체로 만들기'], ask: '가장 적게 더 필요한 쌓기나무의 수', hl: ['몇 개'],
    intro: '앞에서 본 높이는 왼쪽부터 4, 4, 5, 5, 1층이고, 옆에서 본 높이는 앞줄부터 5, 4, 4층이에요. 한 모서리가 5개인 정육면체 5×5×5가 되려면 모두 125개가 필요해요.',
    introEq: (f, s) => `앞 = ${f.join(', ')}층 · 옆 = 앞줄부터 ${s.join(', ')}층\n정육면체 = 5×5×5 = 125개`,
    stages: [
      { say: '적게 더 쌓으려면 처음 모양에 가장 많이 쌓여 있어야 해요. 칸마다 앞에서 본 높이와 옆에서 본 높이 중 작은 수만큼 쌓아요. 뒷줄부터 써요.', eq: '뒷줄 = 4+4+4+4+1 = 17개', cells: cl(R327, [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]]) },
      { say: '가운데 줄도 같은 방법으로 써요.', eq: '가운데 줄 = 4+4+4 = 12개', cells: cl(R327, [[1, 1], [1, 2], [1, 3]]) },
      { say: '앞줄도 써요.', eq: '앞줄 = 4+4+5+5 = 18개', cells: cl(R327, [[2, 0], [2, 1], [2, 2], [2, 3]]) },
      { say: '처음 모양의 가장 많은 개수를 구하고 125개에서 빼요.', eq: '가장 많은 쌓기나무 = 17+12+18 = 47개\n더 필요한 쌓기나무 = 125−47 = 78개', cells: [], hl: ['몇 개'] }
    ]
  });
  const R328 = [[1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [3, 2, 1, 1, 3], [1, 1, 1, 1, 1]];
  viewCount({
    key: P('p32-mission-8'), ans: '352cm²', hasTop: true, topCount: 25, configs: { a: R328 }, totals: { a: 30 },
    given: ['쌓기나무 30개', '한 모서리 2cm', '위·앞·옆에서 본 모양'], ask: '겉넓이', hl: ['겉넓이'],
    intro: '앞에서 본 높이는 왼쪽부터 3, 2, 1, 1, 3층이고, 옆에서 본 높이는 앞줄부터 1, 3, 1, 1, 1층이에요. 가장자리에 써요.',
    introEq: (f, s) => `앞 = ${f.join(', ')}층 · 옆 = 앞줄부터 ${s.join(', ')}층`,
    stages: [
      { say: '25칸에 쌓기나무가 30개이므로 5개가 더 있어요. 높이가 다른 줄은 앞에서 둘째 줄이에요.', eq: '30−25 = 5개가 더 쌓여 있어요', cells: cl(R328, [[3, 0], [3, 1], [3, 4]]) },
      { say: '나머지 칸은 모두 1개씩이에요. 위와 아래에서 보이는 면은 각각 25개예요.', eq: '위·아래 면 = 25×2 = 50개', cells: cl(R328, [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [2, 0], [2, 1], [2, 2], [2, 3], [2, 4], [3, 2], [3, 3], [4, 0], [4, 1], [4, 2], [4, 3], [4, 4]]) },
      { say: '앞과 뒤에서 보이는 면은 앞에서 본 높이의 합과 같아요.', eq: '앞·뒤 면 = (3+2+1+1+3)×2 = 20개', cells: [] },
      { say: '왼쪽과 오른쪽 면은 높이가 다른 둘째 줄에서 5개씩이고, 나머지 네 줄에서 2개씩이에요.', eq: '왼쪽·오른쪽 면 = 5+5+2×4 = 18개', cells: [] },
      { say: '면의 수를 모두 더하고 한 면의 넓이 2×2 = 4(cm²)를 곱해요.', eq: '겉넓이 = (50+20+18)×4 = 352(cm²)', cells: [], hl: ['겉넓이'] }
    ]
  });
  const R333_MAX = [[1, 0, 1, 0], [0, 0, 0, 0]];
  const R334 = { max: [[0, 0, 1, 0, 0], [0, 3, 3, 3, 0], [1, 3, 5, 3, 1], [0, 3, 4, 3, 0], [0, 0, 1, 0, 0]], min: [[0, 0, 1, 0, 0], [0, 3, 1, 1, 0], [1, 1, 5, 3, 1], [0, 1, 4, 1, 0], [0, 0, 1, 0, 0]] };
  viewCount({
    key: P('p33-example-3-4'), ans: '최대 34개, 최소 24개', hasTop: true, topCount: 13, configs: R334, totals: { max: 34, min: 24 },
    given: ['위·앞·오른쪽 옆에서 본 모양'], ask: '필요한 쌓기나무의 최대·최소 개수', hl: ['최대'],
    intro: '앞에서 본 높이는 왼쪽부터 1, 3, 5, 3, 1층이고, 옆에서 본 높이는 앞줄부터 1, 4, 5, 3, 1층이에요. 위에서 본 모양 가장자리에 써요.',
    introEq: (f, s) => `앞 = ${f.join(', ')}층 · 옆 = 앞줄부터 ${s.join(', ')}층`,
    stages: [
      { cfg: 'max', solo: true, say: '가장 많이 쌓을 때는 칸마다 앞에서 본 높이와 옆에서 본 높이 중 작은 수만큼 써요.', eq: '뒤에서부터 줄마다 = 1, 3+3+3, 1+3+5+3+1, 3+4+3, 1', cells: cl(R334.max, [[0, 2], [1, 1], [1, 2], [1, 3], [2, 0], [2, 1], [2, 2], [2, 3], [2, 4], [3, 1], [3, 2], [3, 3], [4, 2]]) },
      { cfg: 'max', solo: true, say: '줄마다 더해요.', eq: '최대 = 1+9+13+10+1 = 34개', cells: cl(R334.max, [[0, 2], [1, 1], [1, 2], [1, 3], [2, 0], [2, 1], [2, 2], [2, 3], [2, 4], [3, 1], [3, 2], [3, 3], [4, 2]]) },
      { cfg: 'min', say: '가장 적게 쌓을 때는 5층, 4층, 3층, 3층인 칸을 한 칸씩만 만들고 나머지는 1개씩 써요.', eq: '5층 = 가운데, 4층 = 그 바로 앞, 3층 = 뒤에서 둘째 줄 왼쪽·가운데 줄 오른쪽에서 둘째', cells: [[2, 2], [3, 2], [1, 1], [2, 3]].map(([r, c]) => [r, c, R334.min[r][c]]) },
      { cfg: 'min', solo: false, say: '나머지 9칸은 1개씩이에요. 모두 더해요.', eq: '최소 = 5+4+3+3+9 = 24개', cells: [[0, 2], [1, 2], [1, 3], [2, 0], [2, 1], [2, 4], [3, 1], [3, 3], [4, 2]].map(([r, c]) => [r, c, 1]), hl: ['최소'] }
    ]
  });

  /* ---------- 앞·옆(또는 위·앞·옆)에서 본 모양: 최대·최소와 방법의 수 ---------- */
  const R332 = { max: [[3, 1, 2], [2, 1, 2]], min: [[3, 1, 0], [0, 0, 2]] };
  viewCount({
    key: P('p33-example-3-2'), ans: '최대 11개, 최소 6개', hasTop: false, configs: R332, totals: { max: 11, min: 6 },
    given: ['앞·오른쪽 옆에서 본 모양'], ask: '쌓기나무의 최대·최소 개수', hl: ['최대'],
    intro: '앞에서 본 높이는 왼쪽부터 3, 1, 2층이고, 옆에서 본 높이는 앞줄부터 2, 3층이에요. 쌓는 자리는 앞줄과 뒷줄의 세 칸씩 모두 6칸이에요.',
    introEq: (f, s) => `앞 = ${f.join(', ')}층 · 옆 = 앞줄부터 ${s.join(', ')}층`,
    stages: [
      { cfg: 'max', solo: true, say: '가장 많이 쌓을 때는 칸마다 앞에서 본 높이와 옆에서 본 높이 중 작은 수만큼 써요. 뒷줄은 옆에서 3층이에요.', eq: '뒷줄 = 3+1+2 = 6개', cells: cl(R332.max, [[0, 0], [0, 1], [0, 2]]) },
      { cfg: 'max', solo: true, say: '앞줄은 옆에서 2층이에요.', eq: '앞줄 = 2+1+2 = 5개\n최대 = 6+5 = 11개', cells: cl(R332.max, [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]]) },
      { cfg: 'min', say: '가장 적게 쌓을 때는 3층, 2층, 1층인 곳을 서로 다른 칸에 한 군데씩만 만들어요. 뒷줄 왼쪽에 3개, 앞줄 오른쪽에 2개를 써요.', eq: '3층 + 2층 = 3+2 = 5개', cells: cl(R332.min, [[0, 0], [1, 2]]) },
      { cfg: 'min', say: '1층인 곳은 뒷줄 가운데 칸에 1개를 써요.', eq: '최소 = 3+2+1 = 6개', cells: cl(R332.min, [[0, 1]]), hl: ['최소'] }
    ]
  });
  const R342 = { max: [[1, 1, 1, 1], [3, 3, 3, 1], [3, 3, 3, 1], [4, 3, 3, 1]], min: [[0, 0, 0, 1], [0, 0, 3, 0], [0, 3, 0, 0], [4, 0, 0, 0]] };
  viewCount({
    key: P('p34-mission-2'), ans: '24개', hasTop: false, configs: R342, totals: { max: 35, min: 11 },
    given: ['앞·오른쪽 옆에서 본 모양'], ask: '최댓값과 최솟값의 차', hl: ['차'],
    intro: '앞에서 본 높이는 왼쪽부터 4, 3, 3, 1층이고, 옆에서 본 높이는 앞줄부터 4, 3, 3, 1층이에요. 쌓는 자리는 4×4칸이에요.',
    introEq: (f, s) => `앞 = ${f.join(', ')}층 · 옆 = 앞줄부터 ${s.join(', ')}층`,
    stages: [
      { cfg: 'max', solo: true, say: '가장 많이 쌓을 때는 칸마다 두 높이 중 작은 수만큼 써요. 앞줄부터 줄마다 더해요.', eq: '앞줄 = 4+3+3+1 = 11개 · 둘째 줄 = 3+3+3+1 = 10개', cells: cl(R342.max, [[3, 0], [3, 1], [3, 2], [3, 3], [2, 0], [2, 1], [2, 2], [2, 3]]) },
      { cfg: 'max', solo: true, say: '셋째 줄과 맨 뒷줄도 써서 모두 더해요.', eq: '셋째 줄 = 10개 · 뒷줄 = 1+1+1+1 = 4개\n최댓값 = 11+10+10+4 = 35개', cells: Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, c) => [r, c, R342.max[r][c]])).flat() },
      { cfg: 'min', say: '가장 적게 쌓을 때는 4층, 3층, 3층, 1층인 곳을 앞에서 본 줄과 옆에서 본 줄이 만나는 한 칸에만 써요.', eq: '최솟값 = 4+3+3+1 = 11개', cells: [[3, 0], [2, 1], [1, 2], [0, 3]].map(([r, c]) => [r, c, R342.min[r][c]]) },
      { cfg: 'min', say: '최댓값에서 최솟값을 빼요.', eq: '최댓값과 최솟값의 차 = 35−11 = 24개', cells: [], hl: ['차'] }
    ]
  });
  const R344 = { min: [[3, 1, 1], [1, 3, 1], [1, 1, 3]] };
  viewCount({
    key: P('p34-mission-4'), ans: '15개', hasTop: true, topCount: 9, configs: R344, totals: { min: 15 },
    given: ['위·앞·오른쪽 옆에서 본 모양 (모두 3×3)'], ask: '쌓기나무를 가장 적게 쓸 때의 개수', hl: ['몇 개'],
    intro: '앞에서 본 높이는 왼쪽부터 3, 3, 3층이고, 옆에서 본 높이는 앞줄부터 3, 3, 3층이에요. 위에서 본 9칸에 모두 쌓아야 해요.',
    introEq: (f, s) => `앞 = ${f.join(', ')}층 · 옆 = 앞줄부터 ${s.join(', ')}층`,
    stages: [
      { say: '가장 적게 쌓으려면 3층인 칸을 세로줄마다, 가로줄마다 한 칸씩만 만들어요. 앞줄은 왼쪽, 가운데 줄은 가운데, 뒷줄은 오른쪽 칸을 3개로 써요.', eq: '3개인 칸 = 3칸 → 3×3 = 9개', cells: [[0, 0], [1, 1], [2, 2]].map(([r, c]) => [r, c, 3]) },
      { say: '나머지 6칸은 1개씩 써요.', eq: '1개인 칸 = 6칸 → 1×6 = 6개', cells: [[0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1]].map(([r, c]) => [r, c, 1]) },
      { say: '모두 더해요.', eq: '쌓기나무 = 9+6 = 15개', cells: [], hl: ['몇 개'] }
    ]
  });
  const R346 = { max: [[0, 1, 0, 0], [0, 2, 0, 0], [0, 4, 2, 1], [4, 4, 2, 1]] };
  viewCount({
    key: P('p34-mission-6'), ans: '21개', hasTop: true, topCount: 9, configs: R346, totals: { max: 21 },
    given: ['위·앞·오른쪽 옆에서 본 모양'], ask: '가장 많이 쌓았을 때의 쌓기나무 수', hl: ['몇 개'],
    intro: '앞에서 본 높이는 왼쪽부터 4, 4, 2, 1층이고, 옆에서 본 높이는 앞줄부터 4, 4, 2, 1층이에요. 위에서 본 9칸에 써요.',
    introEq: (f, s) => `앞 = ${f.join(', ')}층 · 옆 = 앞줄부터 ${s.join(', ')}층`,
    stages: [
      { say: '가장 많이 쌓을 때는 칸마다 앞에서 본 높이와 옆에서 본 높이 중 작은 수만큼 써요. 맨 앞줄 4칸부터 써요.', eq: '맨 앞줄 = 4+4+2+1 = 11개', cells: cl(R346.max, [[3, 0], [3, 1], [3, 2], [3, 3]]) },
      { say: '뒤에서 둘째 줄의 3칸을 써요.', eq: '뒤에서 둘째 줄 = 4+2+1 = 7개', cells: cl(R346.max, [[2, 1], [2, 2], [2, 3]]) },
      { say: '남은 두 줄을 써요.', eq: '그 뒷줄 = 2개 · 맨 뒷줄 = 1개', cells: cl(R346.max, [[1, 1], [0, 1]]) },
      { say: '모두 더해요.', eq: '최대 쌓기나무 = 11+7+2+1 = 21개', cells: [], hl: ['몇 개'] }
    ]
  });
  const RE3 = { a: [[1, 0, 3, 0], [2, 1, 1, 1]] };
  const xMark = (b, col = R) => [seg([b.cx - 8, b.cy - 8], [b.cx + 8, b.cy + 8], col, 2), seg([b.cx - 8, b.cy + 8], [b.cx + 8, b.cy - 8], col, 2)];
  viewCount({
    key: P('p33-exploration-3'), ans: '5가지', hasTop: true, topCount: 6, configs: RE3,
    given: ['위·앞·오른쪽 옆에서 본 모양'], ask: '쌓는 서로 다른 방법의 수', hl: ['몇 가지'],
    intro: '앞에서 본 높이는 왼쪽부터 2, 1, 3, 1층이고, 옆에서 본 높이는 앞줄부터 2, 3층이에요. 위에서 본 6칸에 써요.',
    introEq: (f, s) => `앞 = ${f.join(', ')}층 · 옆 = 앞줄부터 ${s.join(', ')}층`,
    stages: [
      { say: '앞에서 본 둘째 줄과 넷째 줄은 1층이라 1개씩이에요. 3층은 뒷줄의 셋째 칸에만 있을 수 있어요(왼쪽 줄은 2층까지예요).', eq: '1개인 칸 = 앞줄 둘째·넷째 칸 · 3개인 칸 = 뒷줄 셋째 칸', cells: [[1, 1, 1], [1, 3, 1], [0, 2, 3]] },
      { solo: true, say: '남은 세 칸(뒷줄 왼쪽, 앞줄 왼쪽, 앞줄 셋째)은 각각 1개 또는 2개예요. 앞줄 왼쪽이 2개이면 나머지 두 칸은 자유로워요.', eq: '앞줄 왼쪽 2개 → 나머지 두 칸 각각 1개 또는 2개 = 2×2 = 4가지', cells: [[1, 1, 1], [1, 3, 1], [0, 2, 3], [1, 0, 2], [0, 0, '1,2'], [1, 2, '1,2']] },
      { solo: true, say: '앞줄 왼쪽이 1개이면 왼쪽 줄의 2층과 앞줄의 2층이 나머지 두 칸에서 나와야 해요.', eq: '앞줄 왼쪽 1개 → 뒷줄 왼쪽 2개, 앞줄 셋째 2개 = 1가지', cells: [[1, 1, 1], [1, 3, 1], [0, 2, 3], [1, 0, 1], [0, 0, 2], [1, 2, 2]] },
      { say: '두 경우를 더해요.', eq: '쌓는 방법 = 4+1 = 5가지', cells: [], hl: ['몇 가지'] }
    ]
  });
  const R345 = { a: [[2, 1], [1, 1], [1, 1], [1, 2]] };
  viewCount({
    key: P('p34-mission-5'), ans: '7가지', hasTop: true, topCount: 8, configs: R345,
    given: ['위·앞·오른쪽 옆에서 본 모양'], ask: '쌓는 서로 다른 방법의 수', hl: ['몇 가지'],
    intro: '옆에서 본 높이는 앞줄부터 2, 1, 1, 2층이고, 앞에서 본 높이는 왼쪽 줄, 오른쪽 줄 모두 2층이에요. 위에서 본 8칸에 써요.',
    introEq: (f, s) => `앞 = ${f.join(', ')}층 · 옆 = 앞줄부터 ${s.join(', ')}층`,
    stages: [
      { say: '옆에서 본 가운데 두 줄은 1층이라 4칸 모두 1개씩이에요.', eq: '가운데 두 줄 = 1개씩', cells: [[1, 0, 1], [1, 1, 1], [2, 0, 1], [2, 1, 1]] },
      { solo: true, say: '맨 앞줄과 맨 뒷줄은 두 칸 중 적어도 한 칸이 2개여야 해요. (2개, 1개), (1개, 2개), (2개, 2개) 중 하나예요.', eq: '한 줄에 3가지 → 두 줄이면 3×3 = 9가지', cells: [[1, 0, 1], [1, 1, 1], [2, 0, 1], [2, 1, 1], [0, 0, '1,2'], [0, 1, '1,2'], [3, 0, '1,2'], [3, 1, '1,2']] },
      { solo: true, say: '두 줄 모두 왼쪽 칸만 2개이면 오른쪽 줄에 2층이 없어서 안 돼요.', eq: '왼쪽 줄만 2개 = 1가지 (안 되는 경우)', cells: [[1, 0, 1], [1, 1, 1], [2, 0, 1], [2, 1, 1], [0, 0, 2], [0, 1, 1], [3, 0, 2], [3, 1, 1]], extra: bx => [...[0, 1, 2, 3].map(r => xMark(bx(r, 1))).flat()] },
      { solo: true, say: '두 줄 모두 오른쪽 칸만 2개이면 왼쪽 줄에 2층이 없어서 안 돼요.', eq: '오른쪽 줄만 2개 = 1가지 (안 되는 경우)', cells: [[1, 0, 1], [1, 1, 1], [2, 0, 1], [2, 1, 1], [0, 0, 1], [0, 1, 2], [3, 0, 1], [3, 1, 2]], extra: bx => [...[0, 1, 2, 3].map(r => xMark(bx(r, 0))).flat()] },
      { say: '안 되는 2가지를 빼요.', eq: '쌓는 방법 = 9−2 = 7가지', cells: [], hl: ['몇 가지'] }
    ]
  });

  /* ================= 쌓기나무 1개를 더 쌓은 서로 다른 모양 ================= */
  const canonKey = cubes => {
    let cur = cubes.map(c => [c[0], c[1], c[2]]), best = null;
    for (let t = 0; t < 4; t += 1) {
      const mx = Math.min(...cur.map(c => c[0])), my = Math.min(...cur.map(c => c[1]));
      const key = cur.map(c => `${c[0] - mx},${c[1] - my},${c[2]}`).sort().join(';');
      if (best === null || key < best) best = key;
      cur = cur.map(([x, y, z]) => [-y, x, z]);
    }
    return best;
  };
  const addCandidates = (cubes, floating) => {
    const has = (x, y, z) => cubes.some(c => c[0] === x && c[1] === y && c[2] === z);
    const seen = new Set(), out = [];
    cubes.forEach(([x, y, z]) => [[0, 0, 1], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]].forEach(([dx, dy, dz]) => {
      const p = [x + dx, y + dy, z + dz], k = p.join();
      if (seen.has(k) || has(...p) || (!floating && p[2] > 0 && !has(p[0], p[1], p[2] - 1)) || (floating && dz === 0 ? false : (p[2] > 0 && !has(p[0], p[1], p[2] - 1)))) return;
      seen.add(k); out.push(p);
    }));
    return out;
  };
  const addOneClasses = (cubes, floating) => {
    const map = new Map();
    addCandidates(cubes, floating).forEach(p => { const k = canonKey([...cubes, p]); if (!map.has(k)) map.set(k, p); });
    return [...map.values()];
  };
  const isoPick = (svg, list, count) => { for (const rows of list) { const iso = isoOf(svg, rows); if (iso && iso.cubes.length === count) return iso; } return null; };
  const addOneItem = (key, ans, list, count, total, floating) => {
    ORIG[key] = ({ question, prompt }) => {
      const svg = prompt.querySelector('svg');
      if (!svg || !answerOk(question, ans)) return null;
      const iso = isoPick(svg, list, count);
      if (!iso) { dbg(key, 'iso 실패'); return null; }
      padSvg(svg, 40, 40, 40, 40);
      const base = iso.cubes.map(c => [c.a, c.b, c.z]);
      const cls = addOneClasses(base, floating);
      if (cls.length !== total) { dbg(key, '분류 수', cls.length, total); return null; }
      const kind = p => (p[2] > 0 && base.some(c => c[0] === p[0] && c[1] === p[1] && c[2] === p[2] - 1)) ? 'top' : (p[2] === 0 ? 'ground' : 'upper');
      const groups = [['ground', '바닥 옆에 붙이는 자리', R], ['upper', '2층 이상의 옆에 붙이는 자리', B], ['top', '쌓기나무 위에 올리는 자리', G]];
      let n = 0;
      const steps = [];
      const all = [];
      groups.forEach(([g, name, col]) => {
        const list2 = cls.filter(p => kind(p) === g);
        if (!list2.length) return;
        const ops = list2.flatMap(p => { n += 1; return [...ghostO(iso, p[0], p[1], p[2], col), ghostLabel(iso, p[0], p[1], p[2], n, col)]; });
        all.push(list2.length);
        steps.push({ ...st(`${name}를 점선 쌓기나무로 그리고 번호를 써요. 돌려서 같은 모양은 한 곳만 그려요.`, `${name} = ${list2.length}가지`, ops, [], ''), solo: true });
      });
      steps.push(st('모두 더해요.', `만들 수 있는 모양 = ${all.join('+')} = ${total}가지`, [], ['몇 가지'], ''));
      return { given: [`쌓기나무 ${count}개`, '옆이나 위에 1개 더 쌓기', '돌려서 같으면 한 가지'], ask: '만들 수 있는 모양의 수', steps, answerStep: { ops: [], hl: ['몇 가지'] } };
    };
  };
  addOneItem(P('p35-example-4-2'), '6가지', [[[1, 1, 1]]], 3, 6);
  addOneItem(P('p36-mission-1'), '12가지', [[[1, 1, 1], [0, 1, 0]], [[1, 1, 1], [1, 0, 0]], [[1, 1, 1], [0, 0, 1]]], 4, 12);
  addOneItem(P('p36-mission-2'), '10가지', (() => {
    const out = [];
    for (let miss = 0; miss < 4; miss += 1) for (let hi = 0; hi < 4; hi += 1) { if (hi === miss) continue; const g = [0, 0, 0, 0]; for (let i = 0; i < 4; i += 1) if (i !== miss) g[i] = i === hi ? 2 : 1; out.push([[g[0], g[1]], [g[2], g[3]]]); }
    return out;
  })(), 4, 10);
  addOneItem(P('p35-exploration-4'), '9가지', [[[1, 2, 2, 1]], [[1, 2, 2, 1], [0, 0, 0, 0]]], 6, 9, true);

  /* ---------- 규칙: 번째 수에 따라 달라지는 모양 ---------- */
  ORIG[P('p32-mission-6')] = ({ question, prompt }) => {
    const all = svgsOf(prompt);
    if (all.length !== 3 || !answerOk(question, '47개')) return null;
    const per = all.map(sv => cellsOf(sv).filter(q => q.v !== null).sort((a, b) => a.r - b.r || a.c - b.c));
    const want = [[1, 1, 3, 2, 3, 1], [1, 2, 3, 4, 4, 1], [1, 3, 3, 6, 5, 1]];
    if (per.some((l, i) => !same(l.map(q => q.v), want[i]))) { dbg('p32-m6 값', per.map(l => l.map(q => q.v).join()).join('|')); return null; }
    targets(prompt, [0, 1, 2]);
    const ring = (i, idxs) => idxs.map(k => ({ ...ovalAt(per[i][k], idxs.indexOf(k) === 0 ? B : idxs.indexOf(k) === 1 ? G : R), on: i }));
    const sums = want.map(l => sum(l));
    const mk = (n, i) => st(`${n}번째 모양에서 오른쪽 위, 가운데 줄 오른쪽, 아랫줄 왼쪽 칸의 수가 달라져요. 그 세 칸을 ○ 하고 모두 더해요.`, `${n}번째 = ${want[i].join('+')} = ${sums[i]}개`, ring(i, [1, 3, 4]), [], '');
    return {
      given: ['번째 수에 따라 쌓는 모양이 달라져요'], ask: '10번째 모양의 쌓기나무 수',
      steps: [
        mk(1, 0), mk(2, 1), mk(3, 2),
        st('쌓기나무 수가 11, 15, 19로 번째 수가 1 늘 때마다 4개씩 늘어요. 바뀌는 세 칸은 □, □×2, □+2이므로 번째 수를 □라 하면 □×4가 늘어나요.', '□번째 = 1+□+3+□×2+(□+2)+1 = □×4+7(개)', [], [], ''),
        st('규칙에 10번째를 넣어요.', '10번째 = 10×4+7 = 47개', [], ['몇 개'], '')
      ],
      answerStep: { ops: [], hl: ['몇 개'] }
    };
  };

  /* ---------- 예제 4-1: 2×2 정육면체(8개)에 1개 더 ---------- */
  ORIG[P('p35-example-4-1')] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg');
    if (!svg || !answerOk(question, '5가지')) return null;
    const vb = (svg.getAttribute('data-vb0') || svg.getAttribute('viewBox') || '').split(/\s+/u).map(Number);
    if (vb.length !== 4 || vb[2] !== 86) return null;
    padSvg(svg, 20, 30, 110, 20);
    const sq = (x, y, s, col) => path(`M${x} ${y}H${x + s}V${y + s}H${x}Z`, col, 2, '3 2.5', 0);
    const num = (x, y, s, col) => hand(x, y, s, col, 12);
    const topOps = [sq(8, 8, 36, R), num(26, 31, 1, R)];
    const cols = [97, 137];
    const sideOps = [];
    let n = 1;
    [['1층', 0], ['2층', 1]].forEach(([lab, k]) => {
      sideOps.push(hand(cols[k] + 15, -6, lab, INK, 10));
      [8, 44].forEach(y => { n += 1; sideOps.push(sq(cols[k], y + 2, 30, B), num(cols[k] + 15, y + 22, n, B)); });
    });
    return {
      given: ['쌓기나무 8개로 쌓은 2×2×2 정육면체', '옆이나 위에 1개 더 쌓기', '돌려서 같으면 한 가지'], ask: '만들 수 있는 모양의 수',
      steps: [
        { ...st('위에 쌓는 경우는 어느 자리에 놓아도 돌리면 같아요. 한 곳만 그려요.', '위에 쌓기 = 1가지', topOps, [], ''), solo: true },
        st('옆에 쌓는 경우는 1층인지 2층인지, 옆면의 두 칸 중 어느 쪽인지에 따라 달라요. 옆면에 붙는 자리를 그려요.', '옆에 쌓기 = 2×2 = 4가지', [...topOps, ...sideOps].map(o => o), [], ''),
        st('모두 더해요.', '만들 수 있는 모양 = 1+4 = 5가지', [], ['몇 가지'], '')
      ],
      answerStep: { ops: [], hl: ['몇 가지'] }
    };
  };

  /* ---------- 위·앞·옆 모양이 변하지 않게 쌓기나무 빼기 ---------- */
  const columnTops = iso => {
    const out = [];
    for (let b = 0; b < iso.nb; b += 1) for (let a = 0; a < iso.na; a += 1) { const h = iso.hgt(a, b); if (h) out.push({ a, b, h, p: iso.P(a + .5, b + .5, h) }); }
    return out;
  };
  /* 위·앞(·옆) 모양이 그대로이도록 남기는 쌓기나무를 가장 적게 만드는 칸별 수 */
  const minKeep = (cols, F, S, useSide) => {
    const opts = cols.map(c => [...new Set([1, F[c.a], useSide ? S[c.b] : 1])].filter(v => v >= 1 && v <= Math.min(c.h, F[c.a], useSide ? S[c.b] : 99)).sort((x, y) => x - y));
    let best = null;
    const cur = Array(cols.length).fill(1);
    const rec = i => {
      if (i === cols.length) {
        for (const a of Object.keys(F)) if (Math.max(...cols.filter(c => c.a === +a).map((c, k) => cur[cols.indexOf(c)])) !== F[a]) return;
        if (useSide) for (const b of Object.keys(S)) if (Math.max(...cols.filter(c => c.b === +b).map(c => cur[cols.indexOf(c)])) !== S[b]) return;
        const t = sum(cur); if (!best || t < best.t) best = { t, v: cur.slice() };
        return;
      }
      for (const v of opts[i]) { cur[i] = v; rec(i + 1); }
    };
    rec(0);
    return best;
  };
  const removeItem = (key, ans, rowsList, total, expectRemove, useSide, texts) => {
    ORIG[key] = ({ question, prompt }) => {
      const all = svgsOf(prompt), svg = all[0];
      if (!svg || !answerOk(question, ans)) return null;
      const iso = isoPick(svg, rowsList, total);
      if (!iso) { dbg(key, 'iso 실패'); return null; }
      const cols = columnTops(iso);
      const F = {}, S = {};
      cols.forEach(c => { F[c.a] = Math.max(F[c.a] || 0, c.h); S[c.b] = Math.max(S[c.b] || 0, c.h); });
      if (!useSide && all[1]) {
        const fr = colHeights(all[1], 'c'), keys = Object.keys(F).map(Number).sort((a, b) => a - b);
        if (!same(keys.map(a => F[a]), fr) && !same(keys.map(a => F[a]).reverse(), fr)) {
          // 앞에서 본 모양이 처음과 다르므로 목표 모양으로 바꾼다
          const rev = same(keys.map(a => F[a]).reverse(), fr) ? 1 : 0;
          keys.forEach((a, i) => { F[a] = fr[i]; });
        }
      }
      const best = minKeep(cols, F, S, useSide);
      if (!best || total - best.t !== expectRemove) { dbg(key, '최대 빼기', best && total - best.t, expectRemove); return null; }
      padSvg(svg, 20, 20, 20, 20);
      const sz = unitSize(iso) * 1.2;
      const heights = cols.map(c => hand(c.p[0], c.p[1] + 4, c.h, B, sz));
      const hiOps = cols.flatMap((c, i) => best.v[i] > 1 ? [circ([c.p[0], c.p[1] + 1], sz * .8, R), hand(c.p[0] + iso.u[0] * .55, c.p[1] + iso.H * .75, best.v[i], R, sz)] : []);
      return {
        given: texts.given, ask: texts.ask,
        steps: [
          st(texts.s1, texts.e1(total, cols.length), heights, [], ''),
          st(texts.s2, texts.e2(best, cols), hiOps, [], ''),
          st(texts.s3, texts.e3(total, best.t), [], ['몇 개'], '')
        ],
        answerStep: { ops: [], hl: ['몇 개'] }
      };
    };
  };
  removeItem(P('p29-example-1-4'), '15개', [[[5, 4, 3], [4, 4, 3], [3, 3, 3], [2, 2, 0]], [[5, 4, 3], [4, 4, 3], [3, 3, 3], [2, 2, 2]], [[5, 4, 3], [4, 4, 3], [3, 3, 3], [2, 2, 0]].map(r => r.slice().reverse())], 36, 15, true, {
    given: ['쌓기나무로 쌓은 모양', '위·앞·옆에서 본 모양이 변하지 않게 빼기'], ask: '뺄 수 있는 쌓기나무의 최대 개수',
    s1: '칸마다 쌓인 쌓기나무의 수를 위에 써요. 모두 더해 처음 개수를 구해요.', e1: (t, n) => `처음 쌓기나무 = 14+13+9 = ${t}개`,
    s2: '위·앞·옆 모양이 변하지 않으려면 11칸에 1개 이상씩 남기고, 한 칸이 앞과 옆의 높이를 함께 맡게 해요. 그렇게 높게 남기는 칸을 ○ 하고 남기는 수를 써요.', e2: (b, cols) => `남기는 쌓기나무 = ${b.v.filter(v => v > 1).join('+')}+${b.v.filter(v => v === 1).length} = ${b.t}개`,
    s3: '처음 개수에서 남기는 개수를 빼요.', e3: (t, k) => `뺄 수 있는 쌓기나무 = ${t}−${k} = ${t - k}개`
  });
  const uniquePerms = arr => { const out = new Set(); const rec = (cur, rest) => { if (!rest.length) { out.add(cur.join()); return; } rest.forEach((v, i) => rec([...cur, v], [...rest.slice(0, i), ...rest.slice(i + 1)])); }; rec([], arr); return [...out].map(s => s.split(',').map(Number)); };
  const m8List = (() => {
    const out = [];
    uniquePerms([1, 2, 2]).forEach(L => uniquePerms([1, 4]).forEach(M => [[0, 1], [0, 2], [1, 2]].forEach(pos => uniquePerms([1, 1, 2]).forEach(Rr => {
      const mid = [0, 0, 0]; pos.forEach((p, k) => { mid[p] = M[k]; });
      out.push([0, 1, 2].map(r => [L[r], mid[r], Rr[r]]));
    }))));
    return out;
  })();
  removeItem(P('p30-mission-8'), '3개', m8List, 14, 3, false, {
    given: ['쌓기나무 14개로 쌓은 모양', '위에서 본 모양은 그대로, 앞에서 본 모양은 2, 3, 1층'], ask: '뺄 수 있는 쌓기나무의 최대 개수',
    s1: '칸마다 쌓인 쌓기나무의 수를 위에 써요. 모두 더해 처음 개수를 구해요.', e1: t => `처음 쌓기나무 = 5+5+4 = ${t}개`,
    s2: '위에서 본 모양이 그대로이려면 8칸에 1개 이상씩 남겨야 해요. 앞에서 본 높이 2, 3, 1층이 되게 줄마다 한 칸만 그 높이로 두고, 그렇게 높게 남기는 칸을 ○ 하고 남기는 수를 써요.', e2: b => `남기는 쌓기나무 = 2+1+1 · 3+1 · 1+1+1 = 4+4+3 = ${b.t}개`,
    s3: '처음 개수에서 남기는 개수를 빼요.', e3: (t, k) => `뺄 수 있는 쌓기나무 = ${t}−${k} = ${t - k}개`
  });

  /* ================= 뒤쪽이 보이지 않는 모양: 가려진 쌓기나무까지 채우기 ================= */
  const placeMulti = (values, nr, nc) => {
    const out = [], cells = nr * nc, groups = {};
    values.forEach(v => { groups[v] = (groups[v] || 0) + 1; });
    const vals = Object.keys(groups).map(Number).sort((a, b) => b - a);
    const grid = Array(cells).fill(0);
    const rec = (gi, from, left) => {
      if (gi === vals.length) { out.push(Array.from({ length: nr }, (_, r) => grid.slice(r * nc, r * nc + nc))); return; }
      const v = vals[gi];
      if (left === 0) { rec(gi + 1, 0, groups[vals[gi + 1]]); return; }
      for (let i = from; i < cells; i += 1) { if (grid[i]) continue; grid[i] = v; rec(gi, i + 1, left - 1); grid[i] = 0; }
    };
    rec(0, 0, groups[vals[0]]);
    return out;
  };
  const hiddenFill = (svg, iso0) => {
    const nb0 = iso0.nb, na0 = iso0.na;
    let rows = Array.from({ length: nb0 + 2 }, (_, r) => Array.from({ length: na0 + 2 }, (_, c) => (r >= 1 && r <= nb0 && c >= 1 && c <= na0) ? (iso0.rows[r - 1][c - 1] || 0) : 0));
    let iso = isoOne(svg, rows);
    if (!iso) return null;
    const visKeys = i => i.cubes.filter(c => c.visible).map(c => `${c.a},${c.b},${c.z}`).sort().join('|');
    const base = visKeys(iso), baseCount = iso.cubes.length, added = [];
    let changed = true, guard = 0;
    while (changed && guard < 60) {
      changed = false; guard += 1;
      for (let b = 0; b < iso.nb; b += 1) for (let a = 0; a < iso.na; a += 1) {
        const z = iso.hgt(a, b); if (z >= 7) continue;
        const adj = iso.occ(a + 1, b, z) || iso.occ(a - 1, b, z) || iso.occ(a, b + 1, z) || iso.occ(a, b - 1, z) || (z > 0);
        if (!adj) continue;
        const rows2 = rows.map(r => r.slice()); rows2[iso.nb - 1 - b][a] += 1;
        const t = isoOne(svg, rows2);
        if (!t || visKeys(t) !== base) continue;
        const nc = t.get(a, b, z);
        if (!nc || nc.visible) continue;
        rows = rows2; iso = t; added.push({ a, b, z }); changed = true;
      }
    }
    return { iso, added, baseCount, rows };
  };
  const hiddenItem = (key, ans, valuesOf, dims, visCount, expectMax, texts) => {
    ORIG[key] = ({ question, prompt }) => {
      const svg = prompt.querySelector('svg');
      if (!svg || !answerOk(question, ans)) return null;
      const list = placeMulti(valuesOf, dims[0], dims[1]);
      const iso0 = isoPick(svg, list, visCount);
      if (!iso0) { dbg(key, 'iso 실패', list.length); return null; }
      const hf = hiddenFill(svg, iso0);
      if (!hf) { dbg(key, '확장 실패'); return null; }
      const total = hf.baseCount + hf.added.length;
      if (total !== expectMax) { dbg(key, '최대 개수', total, expectMax, '숨은', hf.added.length); return null; }
      const iso = hf.iso;
      /* 가려진 쌓기나무의 수는 옆에 같은 방향으로 그린 「위에서 본 모양」에 쓴다 */
      const ka = Math.max(15, iso.cell.unit * .6), kb = ka * Math.abs(iso.u[1] / iso.u[0]), pw = (iso.na + iso.nb) * ka;
      padSvg(svg, 20, 28, 20 + pw + 22, 20);
      const vb = (svg.getAttribute('data-vb0') || '').split(/\s+/u).map(Number), px = vb[0] + vb[2] + 24, py = vb[1] + vb[3] / 2 + (iso.nb - iso.na) * kb / 2;
      const pq = (x, y) => [px + (x + y) * ka, py + (x - y) * kb], cellPts = (a, b) => [pq(a, b), pq(a + 1, b), pq(a + 1, b + 1), pq(a, b + 1)];
      const planOps = (list, dim) => list.flatMap(q => { const c = pq(q.a + .5, q.b + .5); return [path(polyD(cellPts(q.a, q.b)), INK, 1.3, '', dim ? .16 : 0), hand(c[0], c[1] + .8, q.s, dim ? R : B, 10)]; });
      const sz = unitSize(iso) * 1.15;
      const cols = columnTops(iso).map(c => ({ ...c, h: iso.hgt(c.a, c.b) }));
      const addedAt = {}; hf.added.forEach(c => { const k = `${c.a},${c.b}`; (addedAt[k] = addedAt[k] || []).push(c); });
      const visCols = cols.filter(c => !addedAt[`${c.a},${c.b}`] || c.h > addedAt[`${c.a},${c.b}`].length);
      const labelVis = visCols.map(c => { const n = c.h - (addedAt[`${c.a},${c.b}`] || []).length; const p = iso.P(c.a + .5, c.b + .5, n); return hand(p[0], p[1] + 4, n, B, sz); });
      const ghosts = hf.added.flatMap(c => ghostO(iso, c.a, c.b, c.z, R));
      const tag = hand(px + ka * 1.2, py - iso.nb * kb + kb * .8, '위', INK, 9.5);
      const seenPlan = [tag, ...planOps(visCols.map(c => ({ a: c.a, b: c.b, s: c.h - (addedAt[`${c.a},${c.b}`] || []).length })), false)];
      const morePlan = planOps(Object.values(addedAt).map(l => ({ a: l[0].a, b: l[0].b, s: visCols.some(c => c.a === l[0].a && c.b === l[0].b) ? `+${l.length}` : l.length })), true);
      const per = Object.values(addedAt).map(l => l.length);
      return {
        given: texts.given, ask: texts.ask,
        steps: [
          { ...st(texts.s1, texts.e1(hf.baseCount), labelVis, [], ''), solo: true },
          st(texts.s2, texts.e2(per, hf.added.length), [...ghosts, ...seenPlan, ...morePlan], [], ''),
          st(texts.s3, texts.e3(hf.baseCount, hf.added.length, total), [], ['몇 개'], '')
        ],
        answerStep: { ops: [], hl: texts.hl || ['몇 개'] }
      };
    };
  };
  hiddenItem(P('p34-mission-1'), '13개', [3, 2, 2, 1, 1], [3, 3], 9, 13, {
    given: ['쌓기나무로 만든 모양'], ask: '사용된 쌓기나무의 최대 개수',
    s1: '보이는 쌓기나무를 세요. 기둥마다 보이는 개수를 써요.', e1: n => `보이는 쌓기나무 = 3+2+1+2+1 = ${n}개`,
    s2: '가장 많이 쓰려면 앞의 쌓기나무에 완전히 가려진 뒤쪽 자리에도 쌓기나무를 놓아요. 점선으로 그리고, 옆에 위에서 본 모양을 그려 가려진 칸의 개수를 써요.', e2: (per, n) => `가려진 쌓기나무 = ${per.join('+')} = ${n}개`,
    s3: '보이는 개수와 가려진 개수를 더해요.', e3: (v, h, t) => `최대 = ${v}+${h} = ${t}개`
  });
  hiddenItem(P('p33-example-3-1'), '가장 적게: 11개, 가장 많이: 18개', [3, 2, 2, 2, 2], [3, 3], 11, 18, {
    given: ['쌓기나무로 만든 모양', '뒤쪽은 보이지 않을 수 있어요'], ask: '가장 적게, 가장 많이 사용된 쌓기나무의 수', hl: ['적게', '많이'],
    s1: '보이는 쌓기나무를 세요. 위층 쌓기나무 아래에는 반드시 쌓기나무가 있어요. 기둥마다 보이는 개수를 써요.', e1: n => `가장 적게 = 3+2+2+2+2 = ${n}개`,
    s2: '가장 많이 쓰려면 앞의 쌓기나무에 완전히 가려진 뒤쪽 자리에도 쌓기나무를 놓아요. 점선으로 그리고, 옆에 위에서 본 모양을 그려 가려진 칸의 개수를 써요.', e2: (per, n) => `가려진 쌓기나무 = ${per.join('+')} = ${n}개`,
    s3: '보이는 개수에 가려진 개수를 더해요.', e3: (v, h, t) => `가장 많이 = ${v}+${h} = ${t}개`
  });

  /* ---------- 정육면체를 평면으로 자른 층별 단면 ---------- */
  ORIG[P('p36-mission-6')] = ({ question, prompt }) => {
    const all = svgsOf(prompt);
    if (all.length !== 5 || !answerOk(question, '16개')) return null;
    const av = avCells(question);
    const counts = [7, 5, 3, 1];
    if (av.length < 4 || counts.some((n, i) => (av[i] || []).length !== n)) { dbg('p36-m6 단면', av.map(l => l.length).join()); return null; }
    targets(prompt, [1, 2, 3, 4]);
    const lay = ['4층', '3층', '2층', '1층'];
    const steps = counts.map((n, i) => st(`${lay[i]}에서 평면이 지나가는 칸을 위에서 본 모양에 칠해요. 칠한 칸을 세요.`, `${lay[i]}에서 잘린 쌓기나무 = ${n}개`, onSvg(shadeAll(av[i]), i), [], ''));
    steps.push(st('층마다 잘린 쌓기나무를 모두 더해요.', '잘린 쌓기나무 = 7+5+3+1 = 16개', [], ['몇 개'], ''));
    return { given: ['쌓기나무 64개로 만든 정육면체', '꼭짓점 ㄱ, ㄴ, ㄷ을 지나는 평면으로 자르기'], ask: '층별 단면과 잘린 쌓기나무의 개수', steps, answerStep: { ops: [], hl: ['몇 개'] }, answerInPrompt: true, boardAnswer: '층별 단면을 빈 모눈에 직접 칠하기' };
  };


  /* ---------- 색칠한 칸에서 반대편까지 뚫기 / 빼기 ---------- */
  const darkPolys = svg => [...svg.querySelectorAll('path')].filter(p => /^#(4a4a4a|4d4d4d)$/iu.test(p.getAttribute('fill') || '')).map(p => {
    const n = ((p.getAttribute('d') || '').match(/-?\d+(?:\.\d+)?/gu) || []).map(Number);
    if (n.length !== 8) return null;
    const pts = [[n[0], n[1]], [n[2], n[3]], [n[4], n[5]], [n[6], n[7]]];
    const cx = (n[0] + n[2] + n[4] + n[6]) / 4, cy = (n[1] + n[3] + n[5] + n[7]) / 4;
    const vert = [[0, 1], [1, 2], [2, 3], [3, 0]].filter(([i, j]) => Math.abs(pts[i][0] - pts[j][0]) < .01).length;
    const horiz = [[0, 1], [1, 2], [2, 3], [3, 0]].filter(([i, j]) => Math.abs(pts[i][1] - pts[j][1]) < .01).length;
    return { pts, cx, cy, vert, horiz };
  }).filter(Boolean);
  const holeItem = (key, ans, expect, labelOf, texts) => {
    ORIG[key] = ({ question, prompt }) => {
      const svg = prompt.querySelector('svg');
      if (!svg || !answerOk(question, ans)) return null;
      const ps = darkPolys(svg);
      const face = q => q.vert === 0 ? 'top' : (q.horiz === 2 ? 'front' : (q.pts[0][1] > q.pts[1][1] ? 'right' : 'left'));
      const groups = {};
      ps.forEach(q => { (groups[face(q)] = groups[face(q)] || []).push(q); });
      if (!same(Object.keys(expect).map(k => (groups[k] || []).length), Object.values(expect))) { dbg(key, '면별 칸 수', JSON.stringify(Object.fromEntries(Object.entries(groups).map(([k, l]) => [k, l.length])))); return null; }
      const lab = (q, s) => [path(`M${q.pts.map(p => p.map(r1).join(' ')).join('L')}Z`, '#ffe45c', 2.2), hand(q.cx - 3, q.cy + 5, s, '#ffe45c', 13)];
      const steps = texts.faces.map(([f, say, eq]) => st(say, eq, (groups[f] || []).flatMap(q => lab(q, labelOf[f])), [], ''));
      steps.push(st(texts.sumSay, texts.sumEq, [], ['몇 개'], ''));
      return { given: texts.given, ask: texts.ask, steps, answerStep: { ops: [], hl: ['몇 개'] } };
    };
  };
  holeItem(P('p36-mission-7'), '28개', { front: 3, top: 3, right: 3 }, { front: 4, top: 4, right: 4 }, {
    given: ['작은 정육면체 64개로 만든 4×4×4 정육면체', '색칠한 9칸에서 반대편까지 구멍 뚫기'], ask: '구멍이 뚫리는 작은 정육면체의 수',
    faces: [
      ['front', '앞면의 색칠한 3칸에서 뒤쪽 끝까지 한 줄(4개)씩 구멍이 뚫려요. 칸마다 4를 써요.', '앞면에서 뚫리는 줄 = 3줄 → 3×4 = 12개'],
      ['top', '윗면의 색칠한 3칸에서 아래쪽 끝까지 한 줄(4개)씩 뚫려요. 칸마다 4를 써요.', '윗면에서 뚫리는 줄 = 3줄 → 3×4 = 12개'],
      ['right', '오른쪽 옆면의 색칠한 3칸에서 왼쪽 끝까지 한 줄(4개)씩 뚫려요. 칸마다 4를 써요.', '옆면에서 뚫리는 줄 = 3줄 → 3×4 = 12개']
    ],
    sumSay: '줄끼리 겹치는 작은 정육면체는 한 번만 세어야 해요. 위층부터 층마다 세어 더해요.', sumEq: '층마다 = 3, 10, 6, 9개\n구멍이 뚫리는 작은 정육면체 = 3+10+6+9 = 28개'
  });
  holeItem(P('p36-mission-8'), '56개', { top: 8, left: 6, right: 6 }, { top: 4, left: 6, right: 5 }, {
    given: ['쌓기나무로 만든 직육면체 (5칸 × 6칸 × 4층)', '색칠된 부분을 반대편까지 모두 빼기'], ask: '남아 있는 쌓기나무의 수',
    faces: [
      ['top', '윗면의 색칠된 칸에서 아래까지 한 줄(4개)씩 빼요. 칸마다 4를 써요.', '윗면에서 빼는 줄 = 8줄'],
      ['left', '왼쪽 앞면의 색칠된 칸에서 반대편까지 한 줄(6개)씩 빼요. 칸마다 6을 써요.', '앞면에서 빼는 줄 = 6줄'],
      ['right', '오른쪽 옆면의 색칠된 칸에서 반대편까지 한 줄(5개)씩 빼요. 칸마다 5를 써요.', '옆면에서 빼는 줄 = 6줄']
    ],
    sumSay: '겹치는 자리는 한 번만 세요. 층마다 빼낸 쌓기나무를 세고, 처음 개수에서 빼요.', sumEq: '처음 = 5×6×4 = 120개 · 층마다 빼낸 개수 = 8, 22, 26, 8개\n남은 쌓기나무 = 120−(8+22+26+8) = 120−64 = 56개'
  });

  /* ---------- 예제 2-4: 1층부터 5층까지 규칙에 따라 쌓은 모양 ---------- */
  ORIG[P('p31-example-2-4')] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg');
    if (!svg || !answerOk(question, '5개')) return null;
    const iso = isoPick(svg, [rowsPyr(3)], 14);
    if (!iso) { dbg('p31-e2-4 iso'); return null; }
    padSvg(svg, 120, 0, 0, 0);
    const vb = (svg.getAttribute('data-vb0') || svg.getAttribute('viewBox')).split(/\s+/u).map(Number);
    const w = 18, x3 = vb[0] - 104, y3 = vb[1] + 70, x2 = vb[0] - 112, y2 = vb[1] + 150;
    const g3 = [...gridLines(x3, y3, 3, 3, w), hand(x3 + 27, y3 - 11, '3층 위에서', INK, 9)];
    const g2 = [...gridLines(x2, y2, 4, 4, w), hand(x2 + 36, y2 - 11, '2층 위에서', INK, 9)];
    const box = (x, y, r, c) => ({ x: x + c * w, y: y + r * w, w, h: w });
    const h3 = hatch(box(x3, y3, 1, 1), R);
    const h2 = [[1, 1], [1, 2], [2, 1], [2, 2]].flatMap(([r, c]) => hatch(box(x2, y2, r, c), B));
    return {
      given: ['1층부터 5층까지 한 층씩 가로·세로가 1개씩 줄어요', '아래 방향에서도 쌓기나무가 보여요'], ask: '어느 방향에서도 보이지 않는 쌓기나무의 수',
      steps: [
        st('5층은 1개, 4층은 2×2, 3층은 3×3, 2층은 4×4, 1층은 5×5개예요. 3층을 위에서 본 모양을 그려요.', '층마다 = 1×1, 2×2, 3×3, 4×4, 5×5개', g3, [], ''),
        st('3층에서는 바깥쪽이 옆에서 보이고 가운데 1칸은 위의 층에 덮여 보이지 않아요. 가운데 칸에 빗금을 쳐요.', '3층에서 보이지 않는 쌓기나무 = 1개', h3, [], ''),
        st('2층(아래쪽, 그림에는 안 보여요)은 4×4칸이고, 가운데 2×2칸이 덮여 보이지 않아요. 빗금을 쳐요. 1층은 아래에서 보이고 4층은 바깥쪽, 5층은 위에서 보여요.', '2층에서 보이지 않는 쌓기나무 = 2×2 = 4개', [...g2, ...h2], [], ''),
        st('보이지 않는 쌓기나무를 모두 더해요.', '보이지 않는 쌓기나무 = 1+4 = 5개', [], ['몇 개'], '')
      ],
      answerStep: { ops: [], hl: ['몇 개'] }
    };
  };

  /* ================= 그림에서 칸마다 개수를 직접 손으로 쓰는 문항 ================= */
  const vbOf = svg => (svg.getAttribute('data-vb0') || svg.getAttribute('viewBox')).split(/\s+/u).map(Number);
  const sidePanel = (svg, w) => { padSvg(svg, 0, 0, w, 0); const vb = vbOf(svg); return { x: vb[0] + vb[2] + 10, y: vb[1] + 20 }; };
  const dashRect = (x, y, w, h, col) => path(`M${r1(x)} ${r1(y)}h${r1(w)}v${r1(h)}h${r1(-w)}Z`, col, 1.8, '4 3');
  const digitIn = (cx, cy, v, col = B, size = 8, dx = 0) => hand(cx + dx, cy + 4, v, col, size);

  /* 바닥 칸 안에 쌓인 개수를 쓰는 문항: sets[i] = { cells: [[cx, cy, 개수, 색]] } */
  const baseCountItem = (key, cfg) => {
    ORIG[P(key)] = ({ question, prompt }) => {
      if (!answerOk(question, cfg.ans)) return null;
      const all = svgsOf(prompt);
      if (all.length < cfg.sets.length) return null;
      targets(prompt, cfg.sets.map((_, i) => i));
      const put = i => onSvg(cfg.sets[i].cells.map(([cx, cy, v, col]) => digitIn(cx, cy, v, col || B, cfg.size, cfg.dx)), i);
      return {
        given: cfg.given, ask: cfg.ask,
        steps: cfg.steps.map(s => st(s.say, s.eq, clean(s.show.map(put)), [], '')),
        answerStep: { ops: [], hl: [] }
      };
    };
  };

  baseCountItem('p31-example-2-3', {
    ans: '2개', size: 10, dx: 6, given: ['가와 나는 겉모양이 같아요', '바닥 칸 수는 가 5칸, 나 7칸'], ask: '두 모양에 쓰인 쌓기나무 수의 차',
    sets: [
      { cells: [[62.3, 57.6, 1], [41.6, 69.6, 2], [62.3, 81.6, 1], [20.8, 81.6, 2], [41.6, 93.6, 2]] },
      { cells: [[62.3, 57.6, 1, R], [83.2, 69.6, 1], [41.6, 69.6, 1, R], [62.3, 81.6, 2], [83.2, 93.6, 1], [41.6, 93.6, 2], [62.3, 105.6, 2]] }
    ],
    steps: [
      { say: '가는 바닥 칸마다 쌓인 개수를 세어 써요. 가려진 칸은 없어요.', eq: '가 = 2+2+2+1+1 = 8개', show: [0] },
      { say: '나는 바닥 칸이 2칸 더 있어요. 이 두 칸은 앞의 2층 기둥에 가려 보이지 않으니 빨간색으로 1개씩 써요.', eq: '나 = 8+2 = 10개', show: [1] },
      { say: '두 모양의 쌓기나무 수의 차를 구해요.', eq: '차이 = 10−8 = 2개', show: [] }
    ]
  });

  baseCountItem('p32-mission-5', {
    ans: '3개', size: 9, dx: 5, given: ['가와 나의 바닥 칸에 쌓인 개수를 세요'], ask: '두 모양에 쓰인 쌓기나무 수의 차',
    sets: [
      { cells: [[57.2, 48.4, 1, R], [76.3, 59.4, 1], [95.3, 70.4, 1], [38.2, 59.4, 2], [57.2, 70.4, 2], [76.3, 81.4, 1], [57.2, 92.4, 1]] },
      { cells: [[57.2, 48.4, 1, R], [95.3, 70.4, 2], [38.2, 59.4, 1, R], [57.2, 70.4, 2], [76.3, 81.4, 1], [19.1, 70.4, 2], [38.2, 81.4, 2], [57.2, 92.4, 1]] }
    ],
    steps: [
      { say: '가는 바닥이 7칸이에요. 칸마다 쌓인 개수를 써요. 빨간색 칸은 가려 보이지 않지만 1개가 있어요.', eq: '가 = 2+2+1+1+1+1+1 = 9개', show: [0] },
      { say: '나는 바닥이 8칸이에요. 빨간색 두 칸은 가려져 있지만 1개씩 있어요.', eq: '나 = 2+2+2+2+1+1+1+1 = 12개', show: [1] },
      { say: '두 모양의 쌓기나무 수의 차를 구해요.', eq: '차이 = 12−9 = 3개', show: [] }
    ]
  });

  /* 오른쪽 모양: 칸마다 쌓인 개수 */
  ORIG[P('p32-mission-3')] = ({ question, prompt }) => {
    if (!answerOk(question, '48개')) return null;
    const all = svgsOf(prompt);
    if (all.length < 2) return null;
    targets(prompt, [0, 1]);
    padSvg(all[0], 16, 0, 0, 0);
    const edge = [hand(33, 46, 4, B, 13), hand(148, 46, 4, B, 13), hand(-13, -49, 4, B, 13)];
    const cells = [[90, 31.2, 4], [112.6, 44.2, 1], [135.1, 57.2, 3], [45, 31.2, 3], [67.5, 44.2, 1], [112.6, 70.2, 1], [45, 57.2, 3]];
    return {
      given: ['4×4×4 정육면체', '빼낸 뒤 오른쪽 모양'], ask: '빼낸 쌓기나무의 수',
      steps: [
        st('정육면체는 가로, 세로, 높이에 4개씩이에요.', '정육면체 = 4×4×4 = 64개', onSvg(edge, 0), [], ''),
        st('오른쪽 모양은 바닥이 7칸이에요. 칸마다 쌓인 개수를 써요.', '남은 모양 = 3+3+1+4+1+3+1 = 16개', onSvg(cells.map(([cx, cy, v]) => digitIn(cx, cy, v, B, 11, 9)), 1), [], ''),
        st('처음 개수에서 남은 개수를 빼요.', '빼낸 개수 = 64−16 = 48개', [], [], '')
      ],
      answerStep: { ops: [], hl: [] }
    };
  };

  /* ④ 칸은 1~3개 */
  ORIG[P('p34-mission-3')] = ({ question, prompt }) => {
    if (!answerOk(question, '최댓값: 35개, 최솟값: 33개')) return null;
    const svg = prompt.querySelector('svg');
    if (!svg) return null;
    const { x, y } = sidePanel(svg, 112);
    const cnt = ['1', '2', '2', '1~3', '4', '4', '4', '3', '3', '4', '2', '3'], mark = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫';
    const line = i => hand(x + (i % 2) * 54 + 26, y + 66 + Math.floor(i / 2) * 22, `${mark[i]} ${cnt[i]}`, i === 3 ? R : B, 10);
    const known = [0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11].map(line);
    return {
      given: ['바닥 칸 번호마다 쌓인 개수를 세요'], ask: '필요한 쌓기나무 수의 최댓값과 최솟값',
      steps: [
        st('보이는 칸은 번호마다 쌓인 개수를 옆 칸에 써요.', '보이는 칸 = 1+2+2+4+4+4+4+3+3+3+2 = 32개', [hand(x + 55, y + 40, '칸마다 개수', INK, 9), ...known], [], ''),
        st('④는 앞의 4층 기둥에 가려 보이지 않아요. 1개 이상이고 4개가 되면 위가 보이니 1~3개예요.', '④ = 1개부터 3개까지', [line(3)], [], ''),
        st('④가 가장 적을 때와 가장 많을 때를 더해요.', '최솟값 = 32+1 = 33개\n최댓값 = 32+3 = 35개', [], [], '')
      ],
      answerStep: { ops: [], hl: [] }
    };
  };

  /* 바닥 3×4칸, 높이 4층 */
  ORIG[P('p31-exploration-2')] = ({ question, prompt }) => {
    if (!answerOk(question, '자영, 16개')) return null;
    const svg = prompt.querySelector('svg');
    if (!svg) return null;
    const { x, y } = sidePanel(svg, 124);
    const w = 24, y0 = y + 26;
    const grid = gridLines(x, y0, 4, 3, w);
    const fours = [];
    for (let r = 0; r < 4; r += 1) for (let c = 0; c < 3; c += 1) fours.push(digitIn(x + c * w + w / 2, y0 + r * w + w / 2 + 1, 4, B, 11));
    const extra = [dashRect(x + 3 * w, y0, w, 4 * w, R)];
    for (let r = 0; r < 4; r += 1) extra.push(digitIn(x + 3 * w + w / 2, y0 + r * w + w / 2 + 1, 4, R, 11));
    return {
      given: ['정희: 가장 작은 직육면체', '자영: 가장 작은 정육면체'], ask: '누가 몇 개 더 많이 쓰는지',
      steps: [
        st('바닥 칸은 가로 3칸, 세로 4칸이고 가장 높은 곳은 4층이에요. 위에서 본 모양에 높이 4를 써요.', '바닥 칸 = 3×4 = 12칸\n높이 = 4층', clean([grid, hand(x + 30, y0 - 7, '위에서 본 모양', INK, 9), hand(x + 30, y0 + 4 * w + 14, '가로 3칸 · 세로 4칸', INK, 8.5), fours]), [], ''),
        st('정희가 만드는 가장 작은 직육면체는 가로 3개, 세로 4개, 높이 4개예요.', '정희 = 3×4×4 = 48개', [], [], ''),
        st('자영이는 정육면체이므로 가로도 4칸으로 한 줄 늘려요. 점선 칸에도 4개씩 쌓아요.', '자영 = 4×4×4 = 64개', clean([extra]), [], ''),
        st('두 사람이 쓴 개수의 차를 구해요. 자영이가 더 많이 써요.', '차이 = 64−48 = 16개', [], [], '')
      ],
      answerStep: { ops: [], hl: [] }
    };
  };

  /* 세 점 ㄱ, ㄴ, ㄷ을 지나는 평면으로 자를 때 */
  ORIG[P('p35-example-4-4')] = ({ question, prompt }) => {
    if (!answerOk(question, '7개')) return null;
    const svg = prompt.querySelector('svg');
    if (!svg) return null;
    const { x, y } = sidePanel(svg, 112);
    const w = 20, x0 = x + 18;
    const yU = y + 22, yL = yU + 2 * w + 40;
    const box = (y0, r, c) => ({ x: x0 + c * w, y: y0 + r * w, w, h: w });
    const up = [[0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], low = [[1, 1], [1, 2]];
    return {
      given: ['쌓기나무 12개로 만든 3×2×2 직육면체', '세 점 ㄱ, ㄴ, ㄷ을 지나는 평면'], ask: '잘린 쌓기나무의 수',
      steps: [
        st('2층을 위에서 본 모양(가로 3칸, 세로 2칸)을 그려요. 위쪽 줄이 뒷줄이에요.', '2층 = 가로 3칸 × 세로 2칸', clean([gridLines(x0, yU, 2, 3, w), hand(x0 + 33, yU - 7, '2층 위에서', INK, 9), hand(x0 - 10, yU + 14, '뒤', INK, 7.5), hand(x0 - 10, yU + 36, '앞', INK, 7.5)]), [], ''),
        st('평면이 지나가는 칸에 빗금을 쳐요. 앞줄 3칸과 뒷줄의 가운데·오른쪽 2칸이에요.', '2층에서 잘린 칸 = 3+2 = 5개', clean(up.map(([r, c]) => hatch(box(yU, r, c), R))), [], ''),
        st('1층을 위에서 본 모양을 그려요. ㄱ에서 ㄷ으로 가는 선은 앞줄의 가운데·오른쪽 칸을 지나요.', '1층에서 잘린 칸 = 2개', clean([gridLines(x0, yL, 2, 3, w), hand(x0 + 33, yL - 7, '1층 위에서', INK, 9), low.map(([r, c]) => hatch(box(yL, r, c), B))]), [], ''),
        st('두 층에서 잘린 쌓기나무를 더해요.', '잘린 쌓기나무 = 5+2 = 7개', [], [], '')
      ],
      answerStep: { ops: [], hl: [] }
    };
  };
})(window);
