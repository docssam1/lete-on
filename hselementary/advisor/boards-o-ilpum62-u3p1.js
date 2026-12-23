/* 일품 6-2 · 3단원(공간과 입체) 확인학습 1(PDF 117~123쪽) 그림 위 판서.
   쌓은 개수를 쓴 칸 그림·쌓기나무 입체 그림·위/앞/옆에서 본 모양의 좌표를 읽어 그 위에만 표시를 얹고,
   「그려 보세요」 문항은 마지막에 문제의 빈 모눈에 저장된 정답 그림과 같은 칸을 채운다.
   저장된 정답·그림 크기가 맞을 때만 판서를 낸다. 손글씨 줄은 「무엇 = 식 = 값」 형태. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const kit = root.AdvisorBoardKit;
  if (!kit) return;
  const { st, B, G, R } = kit;
  const compact = value => String(value ?? '').replace(/<[^>]*>/gu, '').normalize('NFKC').replace(/[\s,]/gu, '');
  const num = (node, key) => Number(node.getAttribute(key));
  const r1 = n => Math.round(n * 10) / 10;
  const uniq = list => [...new Set(list)];
  const sum = list => list.reduce((a, b) => a + b, 0);
  const hand = (x, y, s, col = B, size = 9, on = 0) => ({ k: 't', c: [r1(x), r1(y)], s: String(s), col, size, on });
  const path = (d, col = B, w = 2.2, on = 0, extra = {}) => ({ k: 'p', d, col, w, on, ...extra });
  const circ = (c, r, col = G, on = 0, w = 2.3) => ({ k: 'c', c: [r1(c[0]), r1(c[1])], r, col, w, on });
  const sqRing = (box, col = G, on = 0, pad = 3) => path(`M${r1(box.x + pad)} ${r1(box.y + pad)}H${r1(box.x + box.w - pad)}V${r1(box.y + box.h - pad)}H${r1(box.x + pad)}Z`, col, 2.3, on);
  /* 빗금 칠한 칸(손으로 색칠한 느낌) */
  const shade = (box, col = R, on = 0) => {
    const { x, y, w, h } = box, lines = [];
    for (let k = 1; k < 4; k += 1) {
      const t = k / 4;
      lines.push(`M${r1(x + 3)} ${r1(y + h * t)}L${r1(x + w * t)} ${r1(y + 3)}`, `M${r1(x + w - 3)} ${r1(y + h * t)}L${r1(x + w * t)} ${r1(y + h - 3)}`);
    }
    return [path(`M${r1(x + 1.5)} ${r1(y + 1.5)}H${r1(x + w - 1.5)}V${r1(y + h - 1.5)}H${r1(x + 1.5)}Z`, col, 2.2, on, { fill: .22 }), path(lines.join(''), col, 1.2, on)];
  };
  const cross = (box, col = R, on = 0, pad = 6) => path(`M${r1(box.x + pad)} ${r1(box.y + pad)}L${r1(box.x + box.w - pad)} ${r1(box.y + box.h - pad)}M${r1(box.x + box.w - pad)} ${r1(box.y + pad)}L${r1(box.x + pad)} ${r1(box.y + box.h - pad)}`, col, 2.4, on);
  const clean = ops => ops.flat(Infinity).filter(Boolean);

  /* ---------- 그림 읽기 ---------- */
  const styleOf = (node, prop) => ((node.getAttribute('style') || '').match(new RegExp(`${prop}:\\s*([^;]+)`)) || [])[1] || '';
  const boxOf = (x, y, w, h) => ({ x, y, w, h, cx: x + w / 2, cy: y + h / 2 });
  /* 쌓은 개수를 쓴 칸 그림(네모 안에 수): 위쪽이 뒷줄, 오른쪽 옆에서 볼 때 왼쪽이 앞쪽 */
  const readCount = svg => {
    const rects = [...svg.querySelectorAll('rect')].map(n => ({ x: num(n, 'x'), y: num(n, 'y'), w: num(n, 'width'), h: num(n, 'height'), fill: styleOf(n, 'fill') }));
    const texts = [...svg.querySelectorAll('text')].map(n => ({ x: num(n, 'x'), y: num(n, 'y'), s: n.textContent.trim() }));
    if (!rects.length) return null;
    const w = rects[0].w, x0 = Math.min(...rects.map(r => r.x)), y0 = Math.min(...rects.map(r => r.y));
    const cells = rects.map(rc => {
      const t = texts.find(tx => tx.x > rc.x && tx.x < rc.x + rc.w && tx.y > rc.y && tx.y < rc.y + rc.h);
      if (!t) return null;
      return { r: Math.round((rc.y - y0) / w), c: Math.round((rc.x - x0) / w), v: /^\d+$/u.test(t.s) ? Number(t.s) : null, s: t.s, fill: rc.fill, box: boxOf(rc.x, rc.y, rc.w, rc.h) };
    }).filter(Boolean);
    return { cells, nr: Math.max(...cells.map(c => c.r)) + 1, nc: Math.max(...cells.map(c => c.c)) + 1 };
  };
  /* 위·앞·옆에서 본 모양(색칠된 칸) */
  const readShape = svg => {
    const rects = [...svg.querySelectorAll('rect')].map(n => ({ x: num(n, 'x'), y: num(n, 'y'), w: num(n, 'width'), h: num(n, 'height') }));
    if (!rects.length) return null;
    const w = rects[0].w, x0 = 3, y0 = 3;
    const cells = rects.map(rc => ({ r: Math.round((rc.y - y0) / w), c: Math.round((rc.x - x0) / w), box: boxOf(rc.x, rc.y, rc.w, rc.h) }));
    return { cells, w, nr: Math.max(...cells.map(c => c.r)) + 1, nc: Math.max(...cells.map(c => c.c)) + 1 };
  };
  /* 빈 모눈(점선) */
  const readDraw = svg => {
    const ls = [...svg.querySelectorAll('line')].map(n => ({ x1: num(n, 'x1'), y1: num(n, 'y1'), x2: num(n, 'x2'), y2: num(n, 'y2') }));
    const xs = uniq(ls.filter(l => l.x1 === l.x2).map(l => l.x1)).sort((a, b) => a - b), ys = uniq(ls.filter(l => l.y1 === l.y2).map(l => l.y1)).sort((a, b) => a - b);
    if (xs.length < 3 || ys.length < 3) return null;
    const p = xs[1] - xs[0];
    return { xs, ys, p, nc: xs.length - 1, nr: ys.length - 1, box: (c, r) => boxOf(xs[c], ys[r], p, p) };
  };
  /* 저장된 정답 그림에서 i번째 모눈의 칠한 칸 */
  const answerCells = (question, i, draw) => {
    const t = document.createElement('template');
    t.innerHTML = String((question && question.answerVisual) || '');
    const sv = t.content.querySelectorAll('svg')[i];
    if (!sv || !draw) return null;
    return [...sv.querySelectorAll('rect')].map(n => ({ c: Math.round((num(n, 'x') - draw.xs[0]) / draw.p), r: Math.round((num(n, 'y') - draw.ys[0]) / draw.p) }));
  };
  const cellKey = cells => cells.map(c => `${c.r},${c.c}`).sort().join('|');

  /* ---------- 쌓기나무 입체 그림 ---------- */
  /* 윗면(밝은 마름모)의 가운데를 읽고, 칸마다 쌓인 수(heights: 위쪽이 뒷줄)와 맞는 자리(O)를 찾는다 */
  const cubeFig = svg => {
    const polys = [...svg.querySelectorAll('polygon')].filter(po => styleOf(po, 'fill') === '#e4e4e4').map(po => po.getAttribute('points').trim().split(/\s+/u).map(s => s.split(',').map(Number)));
    if (!polys.length) return null;
    const A = (polys[0][1][0] - polys[0][3][0]) / 2, Bh = (polys[0][2][1] - polys[0][0][1]) / 2, H = 2 * Bh;
    const tops = polys.map(n => [(n[0][0] + n[2][0]) / 2, (n[0][1] + n[2][1]) / 2]);
    const key = q => `${Math.round(q[0] * 2)},${Math.round(q[1] * 2)}`;
    const printed = [...svg.querySelectorAll('circle')].map(n => [num(n, 'cx'), num(n, 'cy'), num(n, 'r') + 1]);
    const fit = heights => {
      const nr = heights.length, cubes = [];
      heights.forEach((row, r) => row.forEach((h, c) => { for (let z = 1; z <= h; z += 1) cubes.push({ c, d: nr - 1 - r, z }); }));
      if (!cubes.length) return null;
      const at = (o, cu) => [o[0] + (cu.c + cu.d) * A, o[1] + (cu.c - cu.d) * Bh - H * cu.z];
      const cand = {};
      cubes.forEach(cu => tops.forEach(t => { const o = [t[0] - (cu.c + cu.d) * A, t[1] - (cu.c - cu.d) * Bh + H * cu.z]; cand[key(o)] = o; }));
      let best = null, bestN = -1;
      Object.values(cand).forEach(o => {
        const pool = cubes.map(cu => at(o, cu));
        let n = 0;
        tops.forEach(t => { const i = pool.findIndex(q => Math.abs(q[0] - t[0]) < 1.2 && Math.abs(q[1] - t[1]) < 1.2); if (i >= 0) { pool.splice(i, 1); n += 1; } });
        if (n > bestN) { bestN = n; best = o; }
      });
      if (bestN !== tops.length || (cubes.length !== tops.length && !fit.loose)) return null;
      /* 숫자·동그라미 자리: 그 쌓기나무에서 앞의 쌓기나무나 인쇄된 기호에 가려지지 않고 가장 넓게 보이는 곳(윗면이 넉넉하면 윗면 가운데) */
      const tall = (c, d) => (heights[nr - 1 - d] || [])[c] || 0;
      const scr = (x, y, z) => [best[0] + (x + y - .5) * A - A / 2, best[1] + (x - y) * Bh - H * z];
      const hid = (x, y, z) => { for (let t = .02; t < 9; t += .04) { const cx = Math.floor(x + t), cy = Math.floor(y - t); if (cx >= 0 && cy >= 0 && z + t < tall(cx, cy)) return true; } return false; };
      const mark = (r, c, h, avoid = []) => {
        const d = nr - 1 - r, stop = [...printed, ...avoid], N = 13;
        const faces = [(a, b) => [c + a, d + b, h + .001], (a, b) => [c + a, d - .001, h - b], (a, b) => [c + 1.001, d + a, h - b]];
        let win = null;
        for (const [i, f] of faces.entries()) {
          const seen = [], off = [], quad = [[0, 0], [1, 0], [1, 1], [0, 1]].map(q => scr(...f(...q)));
          for (let a = 0; a < N; a += 1) for (let b = 0; b < N; b += 1) { const q = f((a + .5) / N, (b + .5) / N); (hid(...q) ? off : seen).push(scr(...q)); }
          const edge = q => Math.min(...quad.map((m, k) => { const n = quad[(k + 1) % 4]; return Math.abs((n[0] - m[0]) * (q[1] - m[1]) - (n[1] - m[1]) * (q[0] - m[0])) / Math.hypot(n[0] - m[0], n[1] - m[1]); }));
          let here = null;
          seen.forEach(q => { const room = Math.min(edge(q), ...off.map(o => Math.hypot(o[0] - q[0], o[1] - q[1]) - 1), ...stop.map(o => Math.hypot(o[0] - q[0], o[1] - q[1]) - o[2])); if (!here || room > here.room + .05) here = { p: [r1(q[0]), r1(q[1])], room }; });
          if (here && (!win || here.room > win.room + 1)) win = here;
          if (i === 0 && win && win.room >= 7) break;
        }
        if (win && win.room > 2) return win;
        const back = at(best, { c, d, z: h });
        return { p: [r1(back[0] - A - 13), r1(back[1] - H)], room: 0, back: true };
      };
      return { o: best, A, Bh, H, mark, pos: (r, c, h) => { const p = at(best, { c, d: nr - 1 - r, z: h }); return [r1(p[0]), r1(p[1])]; } };
    };
    return { fit, tops, A, Bh, H };
  };

  /* 보이는 자리의 넓이에 맞춘 숫자와 동그라미 */
  const markNum = (m, v, col, on) => m.back ? hand(...m.p, `뒤 ${v}`, col, 8, on) : hand(...m.p, v, col, m.room >= 6 ? 9 : 7.5, on);
  const markRing = (m, col, on, w = 2.4) => circ(m.p, m.back ? 14 : Math.max(7, Math.min(11, r1(m.room + 1))), col, on, w);

  /* ---------- 여러 문항에 같은 풀이 틀 ---------- */
  const rows2d = text => text.split('/').map(row => row.trim().split(/\s+/u).map(ch => (ch === '.' ? 0 : Number(ch))));
  const heightsOfCount = cnt => {
    const h = Array.from({ length: cnt.nr }, () => Array(cnt.nc).fill(0));
    cnt.cells.forEach(cell => { if (cell.v != null) h[cell.r][cell.c] = cell.v; });
    return h;
  };
  const colMax = h => h[0].map((_, c) => Math.max(...h.map(row => row[c])));
  const rowMaxFront = h => h.map(row => Math.max(...row)).reverse();   // 옆에서 볼 때 왼쪽(앞쪽 줄)부터
  const bars = (heights, draw, c0, onIdx, base, col = R) => heights.flatMap((v, i) => Array.from({ length: v }, (_, k) => shade(draw.box(c0 + i, base - k), col, onIdx)));
  const barCells = (heights, base, c0) => heights.flatMap((v, i) => Array.from({ length: v }, (_, k) => ({ r: base - k, c: c0 + i })));
  const list = a => a.join(', ');
  const trimmed = a => { const f = a.findIndex(v => v > 0), l = a.length - 1 - [...a].reverse().findIndex(v => v > 0); return a.slice(f, l + 1); };

  /* 등록: 그림 개수(viewBox 목록)와 저장된 정답이 맞을 때만 판서를 낸다.
     build 의 판서는 문제 그림 번호(on = svg 순서)로 적고, 여기서 실제 판서 대상 번호로 바꾼다. */
  const has = (question, ...needles) => needles.every(n => compact(question && question.answer).includes(compact(n)));
  const reg = (id, needle, vbs, build) => {
    ORIG[`6-2i-u3-${id}`] = ({ question, prompt }) => {
      if (!prompt || (needle && !has(question, ...[].concat(needle)))) return null;
      const svgs = [...prompt.querySelectorAll('svg')];
      if (vbs && svgs.map(s => s.getAttribute('viewBox')).join('|') !== vbs) return null;
      const out = build({ question, prompt, svgs });
      if (!out) return null;
      const used = uniq([...out.steps, out.answerStep || { ops: [] }].flatMap(s => (s.ops || []).map(o => o.on || 0))).sort((a, b) => a - b);
      if (used.some(i => !svgs[i])) return null;
      const remap = ops => (ops || []).map(o => ({ ...o, on: used.indexOf(o.on || 0) }));
      svgs.forEach(s => s.removeAttribute('data-board-target'));
      used.forEach(i => svgs[i].setAttribute('data-board-target', ''));
      return { answerStep: { ops: [], hl: [] }, ...out, steps: out.steps.map(s => ({ ...s, ops: remap(s.ops) })), ...(out.answerStep ? { answerStep: { ...out.answerStep, ops: remap(out.answerStep.ops) } } : {}) };
    };
  };
  /* 단계: 문장, 식 줄(여러 줄은 \n), 표시 */
  const S = (say, eq, ops, hl) => st(say, eq, clean([ops || []]), hl || [], '');

  /* 칸마다 쌓인 수 → 위·앞·옆에서 본 모양을 그리는 문항의 공통 풀이
     o: { H: 칸마다 쌓인 수(위쪽이 뒷줄), src: 표시를 얹을 그림 번호, label: 입체 그림이면 {fig,pos}, draws: {top,front,side}: 빈 모눈 그림 번호,
          srcBoxes(r,c): 칸 상자(개수 그림일 때) } */
  const viewSteps = (svgs, question, o) => {
    const { H, draws } = o, nr = H.length, nc = H[0].length;
    const steps = [], final = [];
    const spotOf = (r, c) => o.label.mark(r, c, H[r][c], o.avoid || []);
    /* 높이가 같은 칸이 여럿이면 그림에서 잘 보이는 칸에 표시한다 */
    const clearest = same => (o.label ? same.reduce((a, b) => (spotOf(...b).room > spotOf(...a).room + 1 ? b : a)) : same[0]);
    const markCell = (r, c, col) => (o.label ? markRing(spotOf(r, c), col, o.src) : sqRing(o.cnt.box(r, c), col, o.src));
    const filled = [];
    H.forEach((row, r) => row.forEach((v, c) => { if (v > 0) filled.push([r, c]); }));
    if (o.pre) steps.push(...o.pre);
    if (o.label && !o.skipLabel) {
      const labels = filled.map(([r, c]) => markNum(spotOf(r, c), H[r][c], B, o.src));
      const total = sum(H.flat());
      steps.push(S('칸마다 맨 위 쌓기나무에 쌓인 개수를 써요.', `쌓인 수의 합 = ${total}개`, labels));
    }
    if (draws.top != null) {
      const draw = readDraw(svgs[draws.top]), ans = answerCells(question, o.ansIndex.top, draw);
      if (!draw || !ans) return null;
      const dr = Math.min(...ans.map(a => a.r)) - Math.min(...filled.map(f => f[0])), dc = Math.min(...ans.map(a => a.c)) - Math.min(...filled.map(f => f[1]));
      const cells = filled.map(([r, c]) => ({ r: r + dr, c: c + dc }));
      if (cellKey(cells) !== cellKey(ans) || !has(question, `놓인${filled.length}칸`)) return null;
      const sh = cells.flatMap(cell => shade(draw.box(cell.c, cell.r), R, draws.top));
      if (!o.label) steps.push(S('쌓기나무가 놓인 칸을 모두 찾아요.', `놓인 칸 = ${filled.length}칸`, filled.map(([r, c]) => markCell(r, c, G))));
      steps.push(S('위에서 보면 쌓기나무가 놓인 칸이 그대로 보여요. 빈 위 모눈에 그 칸을 칠해요.', `위에서 본 모양 = ${filled.length}칸`, sh));
      final.push(sh);
    }
    if (draws.front != null) {
      const draw = readDraw(svgs[draws.front]), ans = answerCells(question, o.ansIndex.front, draw);
      if (!draw || !ans) return null;
      const hs = colMax(H), first = hs.findIndex(v => v > 0);
      const c0 = Math.min(...ans.map(a => a.c)) - first;
      if (cellKey(barCells(hs, Math.max(...ans.map(a => a.r)), c0)) !== cellKey(ans) || !has(question, `왼쪽부터${trimmed(hs).map(v => `${v}개`).join('')}`)) return null;
      const rings = hs.map((v, c) => { if (!v) return null; const same = []; for (let r = nr - 1; r >= 0; r -= 1) if (H[r][c] === v) same.push([r, c]); return markCell(...clearest(same), G); });
      const sh = bars(hs, draw, c0, draws.front, Math.max(...ans.map(a => a.r)));
      steps.push(S('앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보여요. 세로줄마다 가장 높은 칸에 동그라미해요.', `앞에서 보이는 높이 = 왼쪽부터 ${list(trimmed(hs))}개`, rings));
      steps.push(S('빈 앞 모눈에 높이만큼 칸을 칠해요.', `앞에서 본 모양 = 왼쪽부터 ${list(trimmed(hs))}칸 높이`, sh));
      final.push(sh);
    }
    if (draws.side != null) {
      const draw = readDraw(svgs[draws.side]), ans = answerCells(question, o.ansIndex.side, draw);
      if (!draw || !ans) return null;
      const hs = rowMaxFront(H), first = hs.findIndex(v => v > 0);
      const c0 = Math.min(...ans.map(a => a.c)) - first;
      if (cellKey(barCells(hs, Math.max(...ans.map(a => a.r)), c0)) !== cellKey(ans) || !has(question, o.sideNeedle || `왼쪽부터${trimmed(hs).map(v => `${v}개`).join('')}`)) return null;
      const rings = hs.map((v, i) => { const r = nr - 1 - i; if (!v) return null; const same = H[r].map((w, c) => (w === v ? [r, c] : null)).filter(Boolean); return markCell(...clearest(same), B); });
      const sh = bars(hs, draw, c0, draws.side, Math.max(...ans.map(a => a.r)));
      steps.push(S('오른쪽 옆에서 보면 왼쪽이 앞쪽이에요. 가로줄마다 가장 높은 칸에 동그라미해요.', `옆에서 보이는 높이 = 앞쪽부터 ${list(trimmed(hs))}개`, rings));
      steps.push(S('빈 옆 모눈에 높이만큼 칸을 칠해요.', `옆에서 본 모양 = 왼쪽부터 ${list(trimmed(hs))}칸 높이`, sh));
      final.push(sh);
    }
    return { steps, final: clean(final) };
  };
  /* 개수 그림이 문제에 있는 문항: 문제 그림의 수를 읽어 viewSteps 로 */
  const countDraw = (id, vbs, countIdx, draws, ansIndex, given, ask, boardAnswer) => reg(id, null, vbs, ({ question, svgs }) => {
    const cnt = readCount(svgs[countIdx]);
    if (!cnt) return null;
    const out = viewSteps(svgs, question, { H: heightsOfCount(cnt), src: countIdx, cnt: { box: (r, c) => cnt.cells.find(x => x.r === r && x.c === c).box }, draws, ansIndex });
    if (!out) return null;
    return { given, ask, steps: out.steps, answerStep: { ops: out.final, hl: [] }, answerInPrompt: true, boardAnswer };
  });
  /* 입체 그림이 문제에 있는 문항: 칸마다 쌓인 수(저장된 풀이의 칸 그림)를 맞춰 보고 viewSteps 로 */
  const cubeDraw = (id, vbs, figIdx, rows, draws, ansIndex, given, ask, boardAnswer, extra = {}) => reg(id, null, vbs, ({ question, svgs }) => {
    const cf = cubeFig(svgs[figIdx]), H = rows2d(extra.after || rows);
    if (!cf) return null;
    cf.fit.loose = !!extra.loose;
    const label = cf.fit(rows2d(rows));
    if (!label) return null;
    const pre = extra.pre ? extra.pre({ svgs, label, H0: rows2d(rows), H, cf, question }) : null;
    if (extra.pre && !pre) return null;
    const out = viewSteps(svgs, question, { H, src: figIdx, label, draws, ansIndex, avoid: label.crossed, pre, skipLabel: !!extra.pre });
    if (!out) return null;
    return { given, ask, steps: out.steps, answerStep: { ops: out.final, hl: [] }, answerInPrompt: true, boardAnswer };
  });

  /* ================= 칸의 수가 문제에 있는 그리기 문항 ================= */
  countDraw('p117-practice-2', '0 0 154 154|0 0 136 136|0 0 136 136', 0, { front: 1, side: 2 }, { front: 0, side: 1 },
    ['칸마다 쌓은 개수(위에서 본 모양)', '앞·옆에서 본 모양을 그릴 빈 모눈'], '앞에서 본 모양과 옆에서 본 모양', '앞·옆 모양 그리기');

  const GV_FS = ['칸마다 쌓은 개수', '앞·옆에서 본 모양을 그릴 빈 모눈'], GV_TFS = ['칸마다 쌓은 개수', '위·앞·옆에서 본 모양을 그릴 빈 모눈'];
  countDraw('p118-practice-12', '0 0 154 184|0 0 126 126|0 0 126 126|0 0 126 126', 0, { top: 1, front: 2, side: 3 }, { top: 0, front: 1, side: 2 }, GV_TFS, '위, 앞, 옆에서 본 모양', '위·앞·옆 모양 그리기');
  countDraw('p118-practice-13', '0 0 154 154|0 0 136 136|0 0 136 136', 0, { front: 1, side: 2 }, { front: 0, side: 1 }, GV_FS, '앞에서 본 모양과 옆에서 본 모양', '앞·옆 모양 그리기');
  countDraw('p119-practice-17', '0 0 154 154|0 0 136 136|0 0 136 136', 0, { front: 1, side: 2 }, { front: 0, side: 1 }, GV_FS, '앞에서 본 모양과 옆에서 본 모양', '앞·옆 모양 그리기');
  countDraw('p120-practice-24', '0 0 184 154|0 0 110 110|0 0 110 110', 0, { front: 1, side: 2 }, { front: 0, side: 1 }, GV_FS, '앞에서 본 모양과 옆에서 본 모양', '앞·옆 모양 그리기');

  /* ================= 입체 그림이 있는 그리기 문항(칸마다 쌓인 수는 저장된 풀이의 칸 그림) ================= */
  const CUBE_G = ['쌓기나무로 쌓은 모양'];
  cubeDraw('p118-practice-8', '0 0 219.1 283.2|0 0 150 150|0 0 150 150', 0, '4 1 2 / 1 1 . / . 1 . / . 3 .', { front: 1, side: 2 }, { front: 0, side: 1 }, CUBE_G, '앞에서 본 모양과 옆에서 본 모양', '앞·옆 모양 그리기');
  cubeDraw('p118-practice-11', '0 0 213.9 271|0 0 116 116|0 0 116 116|0 0 116 116', 0, '2 1 / 3 2 / 1 .', { top: 1, front: 2, side: 3 }, { top: 0, front: 1, side: 2 }, CUBE_G, '위, 앞, 옆에서 본 모양', '위·앞·옆 모양 그리기');
  cubeDraw('p119-practice-14', '0 0 239.9 241|0 0 116 116|0 0 116 116|0 0 116 116', 0, '. 1 . / 2 1 1 / 4 2 . / 1 . .', { top: 1, front: 2, side: 3 }, { top: 0, front: 1, side: 2 }, ['쌓기나무 12개'], '위, 앞, 옆에서 본 모양', '위·앞·옆 모양 그리기');
  cubeDraw('p119-practice-16', '0 0 239.9 256|0 0 116 116|0 0 116 116|0 0 116 116', 0, '3 2 2 / . 2 2 / 1 2 1', { top: 1, front: 2, side: 3 }, { top: 0, front: 1, side: 2 }, ['쌓기나무 15개'], '위, 앞, 옆에서 본 모양', '위·앞·옆 모양 그리기');
  cubeDraw('p120-practice-21', '0 0 213.9 271|0 0 116 116|0 0 116 116|0 0 116 116', 0, '2 1 / . 1 / 3 1', { top: 1, front: 2, side: 3 }, { top: 0, front: 1, side: 2 }, CUBE_G, '위, 앞, 옆에서 본 모양', '위·앞·옆 모양 그리기');

  cubeDraw('p117-practice-1', '0 0 253.7 230|0 0 136 136', 0, '. . 1 / 3 . 2 / 1 1 1 / 1 . .', { top: 1 }, { top: 0 }, ['쌓기나무 10개로 만든 모양', '위에서 본 모양을 그릴 빈 모눈'], '위에서 본 모양', '위에서 본 모양 그리기');
  cubeDraw('p117-practice-3', '0 0 253.7 216|0 0 150 150|0 0 150 150|0 0 150 150', 0, '. 1 1 / . 1 3 / . 1 1 / 1 1 2', { front: 2, side: 3 }, { front: 0, side: 1 }, ['쌓기나무 12개로 만든 모양', '앞·옆에서 본 모양을 그릴 빈 모눈'], '앞에서 본 모양과 옆에서 본 모양', '앞·옆 모양 그리기');

  /* ---------- 쌓기나무를 빼거나 더한 뒤 모양 ---------- */
  const diffCells = (H0, H) => H.flatMap((row, r) => row.map((v, c) => (v !== (H0[r][c] || 0) ? [r, c, H0[r][c] || 0, v] : null)).filter(Boolean));
  /* crossAt(label, H0, svgs) → 빼는 쌓기나무 자리 목록 */
  const removePre = (src, crossAt, sayCross, eqCross, extra) => ({ svgs, label, H0, H }) => {
    const old = H0.flatMap((row, r) => row.map((v, c) => (v ? markNum(label.mark(r, c, v), v, B, src) : null)));
    const crossed = crossAt({ svgs, label, H0 });
    label.crossed = crossed.map(p => [p[0], p[1], 8]);
    const crosses = crossed.map(p => path(`M${r1(p[0] - 7)} ${r1(p[1] - 7)}L${r1(p[0] + 7)} ${r1(p[1] + 7)}M${r1(p[0] + 7)} ${r1(p[1] - 7)}L${r1(p[0] - 7)} ${r1(p[1] + 7)}`, R, 3, src));
    const news = diffCells(H0, H).filter(d => d[3] > 0).map(d => { const m = label.mark(d[0], d[1], d[3], label.crossed); return hand(...m.p, d[3], R, m.back || m.room >= 6 ? 9 : 7.5, src); });
    return [S('칸마다 맨 위 쌓기나무에 쌓인 개수를 써요.', `처음 쌓인 수의 합 = ${sum(H0.flat())}개`, old), S(sayCross, eqCross, [...crosses, ...news, ...(extra ? extra({ label }) : [])])];
  };
  const centerOf = (label, r, c, z) => { const p = label.pos(r, c, z); return [p[0], p[1] + label.Bh]; };
  const leftFaceOf = (label, r, c, z) => { const p = label.pos(r, c, z); return [p[0] - label.A / 2, p[1] + label.Bh / 2 + label.H / 2]; };
  cubeDraw('p118-practice-9', '0 0 265.9 256|0 0 150 150|0 0 150 150', 0, '. 3 2 2 . / . 2 . 1 1 / 1 1 . 2 .', { top: 1, side: 2 }, { top: 0, side: 1 }, ['쌓기나무 15개', '①, ②, ③을 빼낸다'], '빼낸 뒤 위에서 본 모양과 옆에서 본 모양', '위·옆 모양 그리기',
    { loose: true, after: '. 2 2 1 / . 2 . 1 / 1 1 . 2', pre: removePre(0, ({ svgs }) => [...svgs[0].querySelectorAll('circle')].filter(n => num(n, 'r') === 9).map(n => [num(n, 'cx'), num(n, 'cy')]), '①, ②, ③을 빼내요. 빼낸 칸의 수를 새로 써요.', '빼낸 뒤 쌓인 수의 합 = 15 − 3 = 12개') });
  cubeDraw('p120-practice-22', '0 0 239.9 211|0 0 116 116|0 0 116 116|0 0 116 116', 0, '. 1 1 / 1 1 1 / . 3 1 / . 1 .', { top: 1, front: 2, side: 3 }, { top: 0, front: 1, side: 2 }, ['쌓기나무 10개', '빗금 친 쌓기나무 2개를 뺀다'], '뺀 뒤 위, 앞, 옆에서 본 모양', '위·앞·옆 모양 그리기',
    { after: '. 1 1 / 1 1 1 / . 3 . / . . .', pre: removePre(0, ({ label }) => [centerOf(label, 3, 1, 1), centerOf(label, 2, 2, 1)], '빗금 친 쌓기나무 2개를 빼요. 그 칸은 비게 돼요.', '빼고 남은 쌓기나무 = 10 − 2 = 8개') });
  cubeDraw('p119-practice-19', '0 0 237.7 282|0 0 40 30|0 0 136 136', 0, '4 2 1 3 2 / 2 3 1 . .', { side: 2 }, { side: 0 }, ['3층 쌓기나무를 모두 뺀다', '옆에서 본 모양을 그릴 빈 모눈'], '3층을 뺀 뒤 옆에서 본 모양', '옆 모양 그리기',
    { after: '3 2 1 2 2 / 2 2 1 . .', pre: removePre(0, ({ label, H0 }) => H0.flatMap((row, r) => row.map((v, c) => (v >= 3 ? leftFaceOf(label, r, c, 3) : null)).filter(Boolean)), '3개 이상 쌓인 곳에서 3층 쌓기나무를 1개씩 빼요. 위의 쌓기나무는 내려와요.', '3층에 있던 쌓기나무 = 3곳 · 3개') });

  cubeDraw('p120-practice-23', '0 0 213.9 211|0 0 126 126', 0, '2 2 1 / 1 2 . / . 1 .', { front: 1 }, { front: 0 }, ['쌓기나무 9개', '㉠ 자리에 3개 더 쌓기'], '㉠에 3개를 더 쌓은 뒤 앞에서 본 모양', '앞 모양 그리기',
    { after: '2 2 1 / 1 2 3 / . 1 .', pre: removePre(0, () => [], '㉠ 자리에는 쌓기나무가 없었어요. 3개를 쌓으면 그 자리의 수가 3이 돼요.', '더한 뒤 쌓기나무 = 9 + 3 = 12개', ({ label }) => { const a = label.pos(1, 2, 0), b = label.pos(1, 2, 3); return [path(`M${a[0]} ${a[1]}L${b[0]} ${b[1] + 14}`, R, 2, 0, { dash: '4 4' })]; }) });

  /* ---------- 위·앞에서 본 모양이 주어진 문항: 칸마다 앞에서 본 높이를 써 넣고 옆 모양을 그린다 ---------- */
  const givenViewDraw = (id, vbs, idx, total, say1, eq1, ansIndex, given, sideNeedle) => reg(id, null, vbs, ({ question, svgs }) => {
    const top = readShape(svgs[idx.top]), fr = readShape(svgs[idx.front]);
    if (!top || !fr) return null;
    const minR = Math.min(...top.cells.map(c => c.r)), minC = Math.min(...top.cells.map(c => c.c));
    const nr = Math.max(...top.cells.map(c => c.r)) - minR + 1, nc = Math.max(...top.cells.map(c => c.c)) - minC + 1;
    const fh = {};
    fr.cells.forEach(c => { fh[c.c] = (fh[c.c] || 0) + 1; });
    const H = Array.from({ length: nr }, () => Array(nc).fill(0));
    top.cells.forEach(c => { H[c.r - minR][c.c - minC] = fh[c.c] || 0; });
    const box = (r, c) => top.cells.find(x => x.r === r + minR && x.c === c + minC).box;
    const colCount = c => top.cells.filter(x => x.c === c + minC).length;
    const write = pick => top.cells.filter(c => pick(colCount(c.c - minC))).map(c => hand(c.box.cx, c.box.cy + 4, H[c.r - minR][c.c - minC], pick(1) ? B : G, 15, idx.top));
    const pre = [S(say1[0], eq1[0], write(n => n === 1)), S(say1[1], eq1[1], write(n => n > 1))];
    const out = viewSteps(svgs, question, { H, src: idx.top, cnt: { box }, draws: { side: idx.draw }, ansIndex, pre, sideNeedle });
    return { given, ask: '옆에서 본 모양', steps: out.steps, answerStep: { ops: out.final, hl: [] }, answerInPrompt: true, boardAnswer: '옆 모양 그리기' };
  });
  givenViewDraw('p120-practice-25', '0 0 110 110|0 0 110 110|0 0 110 110', { top: 0, front: 1, draw: 2 }, 12,
    ['놓인 칸이 하나뿐인 줄은 앞에서 본 높이가 그 칸의 수예요. 왼쪽 줄은 1, 오른쪽 줄은 3이에요.', '둘째 줄은 칸이 4개예요. 12 − 1 − 3 = 8개이고, 가장 높은 곳이 2개이므로 4칸 모두 2개씩이에요.'],
    ['한 칸뿐인 줄 = 1개, 3개', '둘째 줄 = 12 − 1 − 3 = 8개 = 2개×4칸'], { side: 0 }, ['위에서 본 모양', '앞에서 본 모양(1칸, 2칸, 3칸 높이)', '쌓기나무 12개']);
  givenViewDraw('p120-practice-27', '0 0 126 126|0 0 126 126|0 0 126 126', { top: 0, front: 1, draw: 2 }, 8,
    ['놓인 칸이 하나뿐인 첫째·둘째 줄은 앞에서 본 높이가 그 칸의 수예요. 3개, 2개예요.', '셋째 줄은 칸이 3개이고 가장 높은 곳이 1개이므로 3칸 모두 1개씩이에요.'],
    ['한 칸뿐인 줄 = 3개, 2개', '셋째 줄 = 1개×3칸 = 3개 → 3+2+3 = 8개'], { side: 0 }, ['위에서 본 모양', '앞에서 본 모양(3칸, 2칸, 1칸 높이)', '쌓기나무 8개'], '둘째칸부터1칸3칸1칸');

  /* ---------- 색칠한 자리에서 2개씩 빼고 앞·옆 모양 그리기 ---------- */
  reg('p119-practice-20', null, '0 0 154 154|0 0 110 110|0 0 110 110', ({ question, svgs }) => {
    const cnt = readCount(svgs[0]);
    if (!cnt) return null;
    const H0 = heightsOfCount(cnt), H = H0.map(row => row.slice());
    const colored = cnt.cells.filter(c => c.fill && c.fill !== '#fff');
    colored.forEach(c => { H[c.r][c.c] -= 2; });
    if (colored.length !== 3 || H.map(row => row.join('')).join('/') !== '132/210/200') return null;
    const boxAt = (r, c) => cnt.cells.find(x => x.r === r && x.c === c).box;
    const ops = colored.flatMap(c => [sqRing(c.box, R, 0), hand(c.box.x + c.box.w - 7, c.box.y + c.box.h - 1, H[c.r][c.c], R, 12)]);
    const pre = [S('색칠한 자리마다 쌓기나무를 2개씩 빼요. 3은 1, 5는 3, 4는 2가 돼요.', '색칠한 자리 = 3−2, 5−2, 4−2 = 1, 3, 2', ops)];
    const out = viewSteps(svgs, question, { H, src: 0, cnt: { box: boxAt }, draws: { front: 1, side: 2 }, ansIndex: { front: 0, side: 1 }, pre });
    if (!out) return null;
    return { given: ['칸마다 쌓은 개수', '색칠한 자리에서 2개씩 빼기'], ask: '뺀 뒤 앞·옆에서 본 모양', steps: out.steps, answerStep: { ops: out.final, hl: [] }, answerInPrompt: true, boardAnswer: '앞·옆 모양 그리기' };
  });

  /* ---------- 칸의 수를 보고 개수를 구하는 문항 ---------- */
  const countOnly = (id, vbs, idx, build) => reg(id, null, vbs, ({ question, svgs }) => {
    const grids = idx.map(i => readCount(svgs[i]));
    if (grids.some(g => !g)) return null;
    return build({ question, svgs, grids, H: grids.map(heightsOfCount) });
  });
  const boxIn = (g, r, c) => (g.cells.find(x => x.r === r && x.c === c) || {}).box;
  const spec = (given, ask, steps) => ({ given, ask, steps });
  const plus = a => a.join(' + ');
  /* 줄마다 가장 높은 칸 찾기: byCol=true 면 세로줄(앞에서 본다), 아니면 가로줄(옆에서 본다) */
  const peaks = (H, byCol) => {
    const out = [];
    const lines = byCol ? H[0].map((_, c) => H.map(row => row[c])) : H;
    lines.forEach((line, k) => {
      const mx = Math.max(...line); if (!mx) return;
      const i = line.indexOf(mx);
      out.push({ v: mx, r: byCol ? i : k, c: byCol ? k : i });
    });
    return out;
  };
  countOnly('p121-practice-29', '0 0 154 184', [0], ({ grids: [g], H: [H] }) => {
    const all = g.cells.filter(c => c.v), pk = peaks(H, false), keep = new Set(pk.map(p => `${p.r},${p.c}`));
    const hidden = all.filter(c => !keep.has(`${c.r},${c.c}`));
    if (sum(all.map(c => c.v)) !== 26 || sum(pk.map(p => p.v)) !== 14) return null;
    return spec(['칸마다 쌓을 쌓기나무의 개수'], '옆에서 볼 때 보이지 않는 쌓기나무의 수', [
      S('쌓기나무가 모두 몇 개인지 세요.', `전체 = ${plus(all.map(c => c.v))} = 26개`, all.map(c => sqRing(c.box, G, 0))),
      S('옆에서 보면 가로줄마다 가장 높은 쌓기나무만 보여요. 가로줄마다 가장 높은 칸에 동그라미해요.', `보이는 수 = ${plus(pk.map(p => p.v))} = 14개`, pk.map(p => sqRing(boxIn(g, p.r, p.c), B, 0))),
      S('동그라미하지 않은 칸의 쌓기나무는 보이지 않아요.', '보이지 않는 수 = 26 − 14 = 12개', hidden.map(c => cross(c.box, R, 0)))
    ]);
  });
  countOnly('p122-practice-39', '0 0 154 184', [0], ({ question, grids: [g], H: [H] }) => {
    const f = peaks(H, true), sd = peaks(H, false);
    if (sum(f.map(p => p.v)) !== 7 || sum(sd.map(p => p.v)) !== 9) return null;
    return spec(['칸마다 쌓은 개수'], '앞에서 보이는 수와 옆에서 보이는 수', [
      S('앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보여요. 세로줄마다 가장 높은 칸에 동그라미해요.', `앞에서 보이는 수 = ${plus(f.map(p => p.v))} = 7개`, f.map(p => sqRing(boxIn(g, p.r, p.c), G, 0))),
      S('오른쪽 옆에서 보면 가로줄마다 가장 높은 쌓기나무만 보여요. 가로줄마다 가장 높은 칸에 동그라미해요.', `옆에서 보이는 수 = ${plus(sd.map(p => p.v))} = 9개`, sd.map(p => sqRing(boxIn(g, p.r, p.c), B, 0)))
    ]);
  });
  countOnly('p123-practice-47', '0 0 184 184', [0], ({ grids: [g], H: [H] }) => {
    const f = peaks(H, true);
    if (sum(f.map(p => p.v)) !== 11) return null;
    return spec(['칸마다 쌓은 개수'], '앞에서 볼 때 보이는 쌓기나무의 수', [
      S('앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보여요. 세로줄마다 가장 높은 칸에 동그라미해요.', `보이는 높이 = 왼쪽부터 ${list(f.map(p => p.v))}개`, f.map(p => sqRing(boxIn(g, p.r, p.c), G, 0))),
      S('동그라미한 수를 모두 더해요.', `보이는 수 = ${plus(f.map(p => p.v))} = 11개`, [])
    ]);
  });
  /* 가와 나의 n층 쌓기나무 수: n개 이상 쌓인 자리마다 1개씩 */
  const layerCmp = (id, vbs, n, mode, res, answerNote) => countOnly(id, vbs, [0, 1], ({ grids: [a, b] }) => {
    const pick = g => g.cells.filter(c => c.v >= n);
    const pa = pick(a), pb = pick(b);
    if (mode === 'sum' ? pa.length + pb.length !== res : Math.abs(pa.length - pb.length) !== res) return null;
    const op = mode === 'sum' ? '+' : '−';
    return spec(['가와 나의 칸마다 쌓은 개수'], `가와 나의 ${n}층 쌓기나무 수의 ${mode === 'sum' ? '합' : '차'}`, [
      S(`${n}층에 쌓기나무가 있는 곳은 ${n}개 이상 쌓인 자리예요. 가에서 ${n} 이상인 칸에 동그라미해요.`, `가의 ${n}층 = ${pa.length}개`, pa.map(c => sqRing(c.box, G, 0))),
      S(`나에서도 ${n} 이상인 칸에 동그라미해요.`, `나의 ${n}층 = ${pb.length}개`, pb.map(c => sqRing(c.box, B, 1))),
      S(`두 수를 ${mode === 'sum' ? '더해요' : '빼요'}.`, `${n}층의 ${mode === 'sum' ? '합' : '차'} = ${pa.length} ${op} ${pb.length} = ${res}개`, [])
    ]);
  });
  layerCmp('p122-practice-41', '0 0 184 184|0 0 184 184', 3, 'diff', 2);
  layerCmp('p122-practice-43', '0 0 184 154|0 0 184 154', 2, 'sum', 9);
  countOnly('p123-practice-44', '0 0 184 124', [0], ({ grids: [g] }) => {
    const all = g.cells.filter(c => c.v), two = all.filter(c => c.v >= 2), up = all.filter(c => c.v >= 3);
    if (sum(all.map(c => c.v)) !== 14 || all.length !== 6 || two.length !== 4) return null;
    return spec(['칸마다 쌓은 개수'], '1층과 2층을 뺀 쌓기나무의 수', [
      S('1층에는 쌓기나무가 놓인 자리마다 1개씩 있어요. 놓인 자리에 동그라미해요.', '1층 = 6곳 = 6개', all.map(c => sqRing(c.box, G, 0))),
      S('2층에는 2개 이상 쌓인 자리마다 1개씩 있어요. 그런 자리에 한 번 더 동그라미해요.', '2층 = 4곳 = 4개', two.map(c => sqRing(c.box, B, 0, 6))),
      S('3층 이상에 남는 쌓기나무를 칸마다 적어요.', `남는 수 = ${plus(up.map(c => c.v - 2))} = 4개`, up.map(c => hand(c.box.x + c.box.w - 7, c.box.y + c.box.h - 1, c.v - 2, R, 12)))
    ]);
  });

  /* ---------- 위·앞·옆에서 본 모양으로 쌓기나무 수 구하기(칸마다 앞·옆 높이 중 작은 쪽까지) ---------- */
  const colHeights = shape => { const h = {}; shape.cells.forEach(c => { h[c.c] = (h[c.c] || 0) + 1; }); return h; };
  const rowNames = ['앞쪽 줄', '가운데 줄', '뒤쪽 줄'];
  const minRule = (id, vbs, idx, total, extraSay) => reg(id, null, vbs, ({ svgs }) => {
    const top = readShape(svgs[idx.top]), fr = readShape(svgs[idx.front]), sd = readShape(svgs[idx.side]);
    if (!top || !fr || !sd) return null;
    const fh = colHeights(fr), sh = colHeights(sd);
    const rows = uniq(top.cells.map(c => c.r)).sort((a, b) => b - a), minSideC = Math.min(...sd.cells.map(c => c.c));
    if (top.cells.some(c => !fh[c.c])) return null;
    const sideOf = r => sh[minSideC + (rows[0] - r)];
    const H = {};
    top.cells.forEach(c => { H[`${c.r},${c.c}`] = Math.min(fh[c.c], sideOf(c.r)); });
    if (sum(Object.values(H)) !== total) return null;
    const cols = [B, G, R];
    const steps = rows.map((r, k) => {
      const cells = top.cells.filter(c => c.r === r).sort((a, b) => a.c - b.c), vals = cells.map(c => H[`${r},${c.c}`]);
      return S(`${rowNames[Math.min(k, 2)]}은 앞에서 본 높이와 옆에서 본 높이 중 작은 쪽까지 쌓여 있어요. 칸에 수를 써요.`,
        `${rowNames[Math.min(k, 2)]} = ${plus(vals)} = ${sum(vals)}개`, cells.map(c => hand(c.box.cx, c.box.cy + 4, H[`${r},${c.c}`], cols[k % 3], 15, idx.top)));
    });
    steps.push(S('칸마다 쓴 수를 모두 더해요.', `모두 = ${total}개`, []));
    return spec(['위·앞·옆에서 본 모양'], '사용된 쌓기나무의 수', steps);
  });
  minRule('p121-practice-30', '0 0 78 78|0 0 78 78|0 0 78 78', { top: 0, front: 1, side: 2 }, 9);
  minRule('p121-practice-32', '0 0 78 78|0 0 78 78|0 0 78 78', { top: 0, front: 1, side: 2 }, 8);
  minRule('p121-practice-34', '0 0 126 126|0 0 126 126|0 0 126 126', { top: 0, front: 1, side: 2 }, 10);
  minRule('p123-practice-48', '0 0 96 96', { top: 0, front: 0, side: 0 }, 7);
  minRule('p123-practice-51', '0 0 96 96|0 0 96 96|0 0 96 96', { top: 0, front: 1, side: 2 }, 13);

  /* 앞에서 본 모양에서 보이는 수와 보이지 않는 수 */
  reg('p121-practice-33', null, '0 0 102 102|0 0 102 102|0 0 102 102', ({ svgs }) => {
    const fr = readShape(svgs[1]);
    if (!fr) return null;
    const colTop = {};
    fr.cells.forEach(c => { if (!colTop[c.c] || c.r < colTop[c.c].r) colTop[c.c] = c; });
    const hs = colHeights(fr), cols = Object.keys(hs).map(Number).sort((a, b) => a - b), vals = cols.map(c => hs[c]);
    if (sum(vals) !== 10) return null;
    return spec(['쌓기나무 15개', '위, 앞, 옆에서 본 모양'], '앞에서 볼 때 보이지 않는 쌓기나무의 수', [
      S('앞에서 본 모양의 세로줄마다 칸의 수가 보이는 쌓기나무의 수예요. 맨 위 칸에 그 수를 써요.', `앞에서 보이는 수 = ${plus(vals)} = 10개`, cols.map(c => hand(colTop[c].box.cx, colTop[c].box.cy + 4, hs[c], B, 8, 1))),
      S('보이는 칸을 모두 동그라미해요. 나머지가 앞에서 보이지 않는 쌓기나무예요.', '보이지 않는 수 = 15 − 10 = 5개', fr.cells.map(c => sqRing(c.box, G, 1, 4)))
    ]);
  });
  /* 위·앞·오른쪽 옆에서 본 모양에서 ★ 자리의 수 */
  reg('p121-practice-35', null, '0 0 118 118|0 0 118 118|0 0 118 118', ({ svgs }) => {
    const top = readShape(svgs[0]), fr = readShape(svgs[1]), sd = readShape(svgs[2]);
    if (!top || !fr || !sd) return null;
    const star = [...svgs[0].querySelectorAll('text')].find(t => t.textContent.trim() === '★');
    if (!star) return null;
    const at = (r, c) => top.cells.find(x => x.r === r && x.c === c);
    const sc = at(1, 2);
    if (!sc || Math.abs(sc.box.cx - num(star, 'x')) > 6) return null;
    const fh = colHeights(fr), sh = colHeights(sd);
    if (fh[1] !== 1 || fh[2] !== 3 || fh[3] !== 2 || sh[0] !== 2 || sh[1] !== 3) return null;
    const w = (cell, v, col) => hand(cell.box.cx, cell.box.cy + 7, v, col, 15, 0);
    return spec(['위·앞·오른쪽 옆에서 본 모양', '★ 자리'], '★표한 자리의 쌓기나무 수', [
      S('왼쪽 세로줄은 앞에서 본 높이가 1개이고, 오른쪽 세로줄은 칸이 하나뿐이라 2개예요.', '왼쪽 줄 = 1개씩 · 오른쪽 줄 = 2개', [w(at(1, 1), 1, B), w(at(2, 1), 1, B), w(at(1, 3), 2, B)]),
      S('앞쪽 가로줄은 옆에서 본 높이가 2개예요. 왼쪽 칸이 1개이므로 가운데 칸이 2개예요.', '앞쪽 줄 가운데 = 2개', [w(at(2, 2), 2, G)]),
      S('뒤쪽 가로줄은 옆에서 본 높이가 3개예요. 1개, 2개가 아니므로 ★ 자리가 3개예요.', '★ 자리 = 3개', [circ([sc.box.cx, sc.box.cy], 11, R, 0), hand(sc.box.cx, sc.box.cy - 30, 3, R, 14, 0)])
    ]);
  });
  /* 위와 옆에서 본 모양으로 쌓기나무의 최대·최소 */
  reg('p123-practice-49', ['가장많게10개', '가장적게9개'], '0 0 96 96|0 0 96 96', ({ svgs }) => {
    const top = readShape(svgs[0]), sd = readShape(svgs[1]);
    if (!top || !sd) return null;
    const at = (r, c) => top.cells.find(x => x.r === r && x.c === c);
    const sh = colHeights(sd);
    if (sh[0] !== 3 || sh[1] !== 2 || sh[2] !== 1) return null;
    const w = (cell, v, col, size = 15) => hand(cell.box.cx, cell.box.cy + 7, v, col, size, 0);
    const L = at(1, 0), M = at(1, 1);
    return spec(['위에서 본 모양', '옆에서 본 모양(앞쪽부터 3개, 2개, 1개)'], '쌓기나무가 가장 많은 개수와 가장 적은 개수', [
      S('앞쪽 줄은 칸이 하나라 3개이고, 뒤쪽 줄은 높이가 1개라 세 칸 모두 1개예요.', '앞쪽 줄 = 3개 · 뒤쪽 줄 = 1+1+1 = 3개', [w(at(2, 1), 3, B), w(at(0, 0), 1, B), w(at(0, 1), 1, B), w(at(0, 2), 1, B)]),
      S('가운데 줄은 높이가 2개이므로 두 칸 중 적어도 한 칸이 2개예요. 가장 많을 때는 두 칸 모두 2개예요.', '가장 많을 때 = 3 + 2 + 2 + 1 + 1 + 1 = 10개', [w(L, 2, G), w(M, 2, G)]),
      S('가장 적을 때는 한 칸만 2개이고 다른 칸은 1개예요.', '가장 적을 때 = 3 + 2 + 1 + 1 + 1 + 1 = 9개', [hand(L.box.x + L.box.w - 6, L.box.y + L.box.h - 3, 1, R, 18, 0)])
    ]);
  });
  /* 앞에서 본 높이로 ①에 알맞은 수 */
  reg('p117-practice-7', null, '0 0 136 136|0 0 204 176', ({ svgs }) => {
    const fr = readShape(svgs[0]), cnt = readCount(svgs[1]);
    if (!fr || !cnt) return null;
    const fh = colHeights(fr), q = cnt.cells.find(c => c.s === '①');
    if (!q || q.c !== 1 || [0, 1, 2, 3, 4].map(c => fh[c]).join() !== '2,4,5,2,3') return null;
    const colCells = c => cnt.cells.filter(x => x.c === c);
    const topY = Math.min(...cnt.cells.map(x => x.box.y));
    const heads = [0, 1, 2, 3, 4].map(c => hand(colCells(c)[0].box.cx, topY - 8, fh[c], B, 8, 1));
    const three = colCells(1).find(x => x.v === 3);
    return spec(['앞에서 본 모양(2, 4, 5, 2, 3개)', '위에서 본 모양의 수'], '① 자리에 알맞은 수', [
      S('앞에서 본 모양에서 세로줄마다 높이를 읽어 위에서 본 모양의 줄 위에 써요.', `앞에서 본 높이 = 왼쪽부터 ${list([2, 4, 5, 2, 3])}개`, heads),
      S('둘째 줄에는 ①과 3이 있어요. 이 줄의 가장 높은 곳은 4개여야 해요.', '둘째 줄에서 가장 높은 곳 = 4개', [sqRing(q.box, R, 1), sqRing(three.box, B, 1)]),
      S('3은 4보다 작으므로 ① 자리가 4개예요.', '① = 4', [hand(q.box.cx, Math.max(...cnt.cells.map(x => x.box.y + x.box.h)) + 18, '① = 4', R, 10, 1), circ([q.box.cx, q.box.cy], 14, R, 1)])
    ]);
  });

  /* ---------- 입체 그림을 보고 개수를 구하는 문항 ---------- */
  const cubeOnly = (id, vbs, figs, build) => reg(id, null, vbs, ({ question, svgs }) => {
    const labels = figs.map(f => { const cf = cubeFig(svgs[f.idx]); if (!cf) return null; cf.fit.loose = !!f.loose; const lab = cf.fit(rows2d(f.rows)); return lab && { ...lab, H: rows2d(f.rows), idx: f.idx }; });
    if (labels.some(l => !l)) return null;
    return build({ question, svgs, labels });
  });
  const tag = (lab, H, filter) => H.flatMap((row, r) => row.map((v, c) => (v && (!filter || filter(r, c, v)) ? markNum(lab.mark(r, c, v), v, B, lab.idx) : null)));
  const ringLab = (lab, r, c, col) => markRing(lab.mark(r, c, lab.H[r][c]), col, lab.idx);
  const total = H => sum(H.flat());
  cubeOnly('p121-practice-28', '0 0 119.9 184|0 0 140.7 184|0 0 119.9 172', [{ idx: 0, rows: '3 2 1 / 2 . .' }, { idx: 1, rows: '. . 1 / 3 2 1 / 2 . .' }, { idx: 2, rows: '2 2 / 3 2 / 2 .' }], ({ labels: [a, b, c] }) => {
    if ([a, b, c].map(l => total(l.H)).join() !== '8,9,11') return null;
    const f = (l, n) => S(`${n}의 칸마다 맨 위 쌓기나무에 쌓인 개수를 써요.`, `${n} = ${plus(l.H.flat().filter(Boolean))} = ${total(l.H)}개`, tag(l, l.H));
    return spec(['쌓기나무로 쌓은 모양 가, 나, 다'], '가장 많은 것과 가장 적은 것의 차', [
      f(a, '가'), f(b, '나'), f(c, '다'),
      S('가장 많은 것은 다, 가장 적은 것은 가예요. 그림 위에 써요.', '다 − 가 = 11 − 8 = 3개', [hand(60, 6, '가장 많음', G, 7, 2), hand(60, 6, '가장 적음', R, 7, 0)])
    ]);
  });
  cubeOnly('p121-practice-31', '0 0 151.1 237', [{ idx: 0, rows: '4 2 3 / . 1 . / 3 1 .' }], ({ labels: [l] }) => {
    if (total(l.H) !== 14) return null;
    return spec(['쌓기나무 18개', '현주가 만든 모양'], '사용하고 남은 쌓기나무의 수', [
      S('칸마다 맨 위 쌓기나무에 쌓인 개수를 써요.', `사용한 수 = ${plus(l.H.flat().filter(Boolean))} = 14개`, tag(l, l.H)),
      S('가지고 있던 쌓기나무에서 사용한 수를 빼요.', '남은 수 = 18 − 14 = 4개', [])
    ]);
  });
  cubeOnly('p122-practice-37', '0 0 140.7 220', [{ idx: 0, rows: '3 3 2 . / 4 3 2 1 / 2 2 2 . / . 1 . .' }], ({ labels: [l] }) => {
    if (total(l.H) !== 25) return null;
    return spec(['쌓기나무로 쌓은 모양'], '가장 작은 정육면체를 만들 때 더 필요한 쌓기나무의 수', [
      S('칸마다 맨 위 쌓기나무에 쌓인 개수를 써요.', `쌓은 수 = ${plus(l.H.flat().filter(Boolean))} = 25개`, tag(l, l.H)),
      S('가장 높은 곳이 4개이고 위에서 본 모양이 4칸×4칸이므로 한 모서리가 4개인 정육면체예요.', '한 모서리 = 4개', [ringLab(l, 1, 0, R)]),
      S('정육면체에 쓰이는 쌓기나무를 구해서 쌓은 수를 빼요.', '더 필요한 수 = 4×4×4 − 25 = 64 − 25 = 39개', [])
    ]);
  });
  cubeOnly('p122-practice-40', '0 0 128.6 242.2', [{ idx: 0, rows: '2 3 . / 3 2 1 / 2 1 1' }], ({ svgs, labels: [l] }) => {
    const star = [...svgs[0].querySelectorAll('text')].find(t => t.textContent.trim() === '★');
    if (!star || total(l.H) !== 15) return null;
    const sx = num(star, 'x'), sy = num(star, 'y') - 4;
    return spec(['쌓기나무 15개', '★표한 자리'], '★표한 자리에 쌓인 쌓기나무의 수', [
      S('★ 자리를 뺀 나머지 칸의 윗면에 쌓인 개수를 써요.', `나머지 = ${plus(l.H.flat().filter(Boolean).slice(1))} = 13개`, tag(l, l.H, (r, c) => !(r === 0 && c === 0))),
      S('전체 15개에서 나머지 13개를 빼요. ★ 자리가 2개예요.', '★ 자리 = 15 − 13 = 2개', [circ([sx, sy], 11, R, 0, 2.4), hand(sx + 34, 234, '★ = 2', R, 10, 0)])
    ]);
  });
  cubeOnly('p122-practice-42', '0 0 151.1 224|0 0 151.1 198', [{ idx: 0, rows: '3 3 3 / . 1 . / 3 2 1' }, { idx: 1, rows: '. 3 2 / 3 2 1 / 2 1 .' }], ({ labels: [a, b] }) => {
    const two = l => l.H.flatMap((row, r) => row.map((v, c) => (v >= 2 ? [r, c] : null)).filter(Boolean));
    if (two(a).length + two(b).length !== 10) return null;
    return spec(['쌓기나무로 쌓은 모양 가, 나'], '가와 나의 2층에 있는 쌓기나무 개수의 합', [
      S('가와 나에서 칸마다 맨 위 쌓기나무에 쌓인 개수를 써요.', '칸마다 쌓인 수 쓰기', [...tag(a, a.H), ...tag(b, b.H)]),
      S('2층에는 2개 이상 쌓인 자리마다 1개씩 있어요. 가에서 2 이상인 칸에 동그라미해요.', `가의 2층 = ${two(a).length}곳 = ${two(a).length}개`, two(a).map(([r, c]) => ringLab(a, r, c, G))),
      S('나에서도 2 이상인 칸에 동그라미해요.', `나의 2층 = ${two(b).length}곳 = ${two(b).length}개`, two(b).map(([r, c]) => ringLab(b, r, c, B))),
      S('두 수를 더해요.', `2층의 합 = ${two(a).length} + ${two(b).length} = 10개`, [])
    ]);
  });
  cubeOnly('p123-practice-46', '0 0 154.6 176|0 0 36 20|0 0 137.2 186', [{ idx: 2, rows: '4 3 2 / 4 2 1 / 2 1 . / 1 . .', loose: true }], ({ labels: [l] }) => {
    if (total(l.H) !== 20) return null;
    return spec(['한 모서리가 4개인 정육면체', '빼낸 뒤의 모양'], '빼낸 쌓기나무의 수', [
      S('처음 정육면체는 한 모서리에 쌓기나무가 4개씩이에요.', '처음 = 4×4×4 = 64개', [hand(77, 88, '4×4×4', R, 10, 0)]),
      S('남은 모양에서 칸마다 맨 위 쌓기나무에 쌓인 개수를 써요.', `남은 수 = ${plus(l.H.flat().filter(Boolean))} = 20개`, tag(l, l.H)),
      S('처음 수에서 남은 수를 빼요.', '빼낸 수 = 64 − 20 = 44개', [])
    ]);
  });
  cubeOnly('p120-practice-26', '0 0 278 254', [{ idx: 0, rows: '3 2 1 1 / 3 2 1 . / 2 1 . . / 1 . . .' }], ({ svgs, labels: [l] }) => {
    const H = l.H, marks = {};
    [...svgs[0].querySelectorAll('circle')].forEach(n => {
      if (num(n, 'r') > 9) return;
      const t = n.nextElementSibling; if (!t || !/^[㉠-㉣]$/u.test(t.textContent.trim())) return;
      const x = num(n, 'cx'), y = num(n, 'cy');
      let best = null;
      H.forEach((row, r) => row.forEach((v, c) => { if (!v) return; const p = l.pos(r, c, v), d = Math.hypot(p[0] - x, p[1] - y); if (!best || d < best.d) best = { r, c, d, x, y }; }));
      marks[t.textContent.trim()] = best;
    });
    if (Object.keys(marks).length !== 4) return null;
    const front = h => h[0].map((_, c) => Math.max(...h.map(row => row[c]))).join(), side = h => h.map(row => Math.max(...row)).join();
    const same = k => { const m = marks[k], g = H.map(row => row.slice()); g[m.r][m.c] -= 1; return front(g) === front(H) && side(g) === side(H); };
    if (['㉠', '㉡', '㉢', '㉣'].map(same).join() !== 'false,false,true,false') return null;
    const f = peaks(H, true), sd = peaks(H, false);
    const xs = ['㉠', '㉡', '㉣'].map(k => { const m = marks[k]; return path(`M${r1(m.x - 8)} ${r1(m.y - 8)}L${r1(m.x + 8)} ${r1(m.y + 8)}M${r1(m.x + 8)} ${r1(m.y - 8)}L${r1(m.x - 8)} ${r1(m.y + 8)}`, R, 3, 0); });
    const m3 = marks['㉢'];
    return spec(['쌓기나무로 쌓은 모양', '㉠~㉣ 중 하나를 빼기'], '빼도 앞과 옆에서 본 모양이 변하지 않는 쌓기나무', [
      S('칸마다 맨 위 쌓기나무에 쌓인 개수를 써요.', `쌓은 수의 합 = ${total(H)}개`, tag(l, H)),
      S('앞에서 보면 세로줄마다 가장 높은 쌓기나무가 보여요. 가장 높은 칸에 동그라미해요.', `앞에서 본 높이 = 왼쪽부터 ${list(f.map(p => p.v))}개`, f.map(p => ringLab(l, p.r, p.c, G))),
      S('오른쪽 옆에서 보면 가로줄마다 가장 높은 쌓기나무가 보여요. 가장 높은 칸에 동그라미해요.', `옆에서 본 높이 = 앞쪽부터 ${list(sd.reverse().map(p => p.v))}개`, peaks(H, false).map(p => ringLab(l, p.r, p.c, B))),
      S('㉠, ㉡, ㉣은 빼면 앞이나 옆에서 본 높이가 줄어들어요. ×를 해요.', '㉠, ㉡, ㉣ = 빼면 모양이 변함', xs),
      S('㉢은 빼도 같은 줄에 높이가 같은 쌓기나무가 있어서 모양이 변하지 않아요. ○를 해요.', '빼도 변하지 않는 것 = ㉢', [circ([m3.x, m3.y], 13, G, 0, 3)])
    ]);
  });

  /* ---------- 보이는 수와 실제 수가 다를 수 있는 모양 ---------- */
  reg('p123-practice-50', null, '0 0 400 150', ({ svgs }) => {
    const labels = [...svgs[0].querySelectorAll('text')].map(t => t.textContent.trim());
    if (labels.join('') !== '㉠㉡㉢') return null;
    const nine = [[63, 87], [203, 87], [333, 87]].map(p => hand(p[0], p[1], 9, B, 13, 0));
    return spec(['앞면이 3칸×3칸인 모양 ㉠, ㉡, ㉢'], '보이는 수와 실제 수가 다를 수 있는 것', [
      S('세 모양 모두 앞에서 보이는 쌓기나무는 3칸×3칸이에요.', '보이는 수 = 3×3 = 9개', nine),
      S('㉠은 뒤쪽과 왼쪽이 벽이에요. 뒤에 쌓기나무를 더 놓을 자리가 없어요.', '㉠ = 실제 9개 · 같음', [hand(30, 72, '벽', G, 9, 0), hand(70, 124, '바닥', G, 8, 0)]),
      S('㉢은 모양과 같은 크기의 받침 위에 있어요. 뒤에 더 놓을 자리가 없어요.', '㉢ = 실제 9개 · 같음', [hand(333, 147, '받침', G, 8, 0), circ([290, 14], 14, G, 0, 2.4)]),
      S('㉡은 바닥에 그냥 놓여 있어요. 앞의 쌓기나무에 가려진 쌓기나무가 더 있을 수 있어요.', '㉡ = 보이는 수와 실제 수가 다를 수 있음', [hand(203, 140, '가려진 것이 있을 수 있음', R, 8, 0), circ([160, 14], 14, R, 0, 3)])
    ]);
  });
  /* ---------- 십자 모양으로 늘어나는 쌓기나무 ---------- */
  const crossLevels = (svg, n) => {
    const polys = [...svg.querySelectorAll('polygon')].filter(po => styleOf(po, 'fill') === '#e4e4e4').map(po => po.getAttribute('points').trim().split(/\s+/u).map(q => q.split(',').map(Number)));
    if (!polys.length) return null;
    const A = (polys[0][1][0] - polys[0][3][0]) / 2, Bh = (polys[0][2][1] - polys[0][0][1]) / 2, H = 2 * Bh;
    const tops = polys.map(q => [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2]);
    const cubes = [];
    for (let L = 1; L <= n; L += 1) {
      const z = n - L + 1, arm = L - 1, seen = new Set();
      for (let k = -arm; k <= arm; k += 1) [[k, 0], [0, k]].forEach(([x, y]) => { const key = `${x},${y}`; if (!seen.has(key)) { seen.add(key); cubes.push({ x, y, z, L }); } });
    }
    if (cubes.length !== tops.length) return null;
    const pos = (o, cu) => [o[0] + (cu.x + cu.y) * A, o[1] + (cu.x - cu.y) * Bh - H * cu.z];
    for (const cu of cubes) for (const t of tops) {
      const o = [t[0] - (cu.x + cu.y) * A, t[1] - (cu.x - cu.y) * Bh + H * cu.z];
      const pool = tops.slice(), out = [];
      let ok = true;
      for (const c2 of cubes) {
        const q = pos(o, c2), i = pool.findIndex(tt => Math.abs(tt[0] - q[0]) < 1.2 && Math.abs(tt[1] - q[1]) < 1.2);
        if (i < 0) { ok = false; break; }
        out.push({ L: c2.L, p: [r1(pool[i][0]), r1(pool[i][1])] }); pool.splice(i, 1);
      }
      if (ok) return out;
    }
    return null;
  };
  reg('p122-practice-38', null, '0 0 45.4 50|0 0 74.9 75.5|0 0 104.3 101', ({ svgs }) => {
    const lv = [1, 2, 3].map((n, i) => crossLevels(svgs[i], n));
    if (lv.some(x => !x)) return null;
    const cols = [R, G, B];
    /* 조금이라도 보이는 쌓기나무마다 보이는 자리에 표시한다(가운데 기둥 속은 보이지 않는다) */
    const labs = [1, 2, 3].map((n, i) => cubeFig(svgs[i]).fit(Array.from({ length: 2 * n - 1 }, (_, r) => Array.from({ length: 2 * n - 1 }, (_, c) => (r === n - 1 || c === n - 1 ? n - Math.abs(r - n + 1) - Math.abs(c - n + 1) : 0)))));
    if (labs.some(l => !l)) return null;
    const mark = (i, n) => {
      const ops = [];
      for (let L = 1; L <= n; L += 1) for (let k = 1 - L; k < L; k += 1) (k ? [[k, 0], [0, k]] : [[0, 0]]).forEach(([x, y]) => {
        const m = labs[i].mark(n - 1 + y, n - 1 + x, n - L + 1);
        if (!m.back) ops.push(circ(m.p, Math.max(3, Math.min(5.5, r1(m.room))), cols[L - 1], i, 2));
      });
      return ops;
    };
    return spec(['규칙에 따라 쌓은 첫째, 둘째, 셋째 모양'], '여덟째 모양에 필요한 쌓기나무의 수', [
      S('첫째 모양은 쌓기나무 1개예요.', '첫째 = 1개', mark(0, 1)),
      S('둘째 모양은 맨 위 1개(빨강)와 그 아래 십자 모양 5개(초록)예요.', '둘째 = 1 + 5 = 6개', mark(1, 2)),
      S('셋째 모양은 위에서부터 1개(빨강), 5개(초록), 9개(파랑)를 쌓아요.', '셋째 = 1 + 5 + 9 = 15개', mark(2, 3)),
      S('층이 하나 늘 때마다 그 층의 쌓기나무는 4개씩 늘어요.', '층마다 = 1, 5, 9, 13, 17, …', []),
      S('여덟째 모양은 8층이에요. 층마다 1개부터 4개씩 늘려 모두 더해요.', '여덟째 = 1+5+9+13+17+21+25+29 = 120개', [])
    ]);
  });
  /* ---------- 칸의 수와 입체 그림을 보고 보는 방향 찾기 ---------- */
  reg('p119-practice-18', '㉣', '0 0 236 200|0 0 140.7 172', ({ svgs }) => {
    const cnt = readCount(svgs[0]), cf = cubeFig(svgs[1]);
    if (!cnt || !cf) return null;
    const H = Array.from({ length: cnt.nr }, () => Array(cnt.nc).fill(0));
    cnt.cells.forEach(c => { H[c.r][c.c] = c.v; });
    const rot = H.map(row => row.slice().reverse()).reverse();
    const lab = cf.fit(rot);
    if (!lab) return null;
    const dirs = {};
    [...svgs[0].querySelectorAll('circle')].forEach(n => { const t = n.nextElementSibling; if (t && /^[㉠-㉣]$/u.test(t.textContent.trim())) dirs[t.textContent.trim()] = [num(n, 'cx'), num(n, 'cy')]; });
    if (Object.keys(dirs).length !== 4) return null;
    const two = cnt.cells.filter(c => c.v === 2).sort((a, b) => b.r - a.r)[0], nr = cnt.nr, nc = cnt.nc;
    const lowPos = lab.mark(nr - 1 - two.r, nc - 1 - two.c, 2).p;
    const tags = rot.flatMap((row, r) => row.map((v, c) => (v ? markNum(lab.mark(r, c, v), v, B, 1) : null)));
    const xmark = k => path(`M${dirs[k][0] - 9} ${dirs[k][1] - 9}L${dirs[k][0] + 9} ${dirs[k][1] + 9}M${dirs[k][0] + 9} ${dirs[k][1] - 9}L${dirs[k][0] - 9} ${dirs[k][1] + 9}`, R, 3, 0);
    return spec(['쌓은 개수를 쓴 칸 그림', '쌓기나무 입체 그림'], '입체 그림은 ㉠~㉣ 중 어느 방향에서 본 모양인가', [
      S('입체 그림에서 칸마다 쌓인 개수를 윗면에 써요.', `쌓인 수의 합 = ${sum(cnt.cells.map(c => c.v))}개`, tags),
      S('가장 낮은 칸은 2가 적힌 한 곳이에요. 그림에서는 오른쪽 맨 앞에 낮게 보여요.', '낮은 칸 = 2층 한 곳', [sqRing(two.box, R, 0), circ(lowPos, 12, R, 1, 3)]),
      S('㉠에서 보면 2층짜리가 가장 가까운 모서리에 와서 그림과 달라요. ×를 해요.', '㉠ = 아님', [xmark('㉠')]),
      S('㉡, ㉢에서 보면 2층짜리가 왼쪽 뒤에 가려져서 그림과 달라요. ×를 해요.', '㉡, ㉢ = 아님', [xmark('㉡'), xmark('㉢')]),
      S('㉣에서 보면 4, 4 줄이 왼쪽 끝에 높게 보이고 2층짜리가 오른쪽 맨 앞에 보여요. ○를 해요.', '그림과 같은 방향 = ㉣', [circ(dirs['㉣'], 16, G, 0, 3)])
    ]);
  });
})(window);
