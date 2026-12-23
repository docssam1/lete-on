/* 일품 6-2 · 3단원(공간과 입체) 확인학습 124~131쪽 그림 위 판서.
   문제 그림(svg) 위에 칸마다 쌓인 수·색칠된 면의 수·보조 표시를 풀이 순서대로 얹고, 손글씨 줄에는 「무엇 = 식」으로 이름을 붙인다.
   저장된 정답과 그림(칸 수·쌓기나무 수)이 맞을 때만 판서를 만든다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const kit = root.AdvisorBoardKit;
  if (!kit) return;
  const { st, B, G, R } = kit;
  const INK = 'ink';
  const PRE = '6-2i-u3-';
  const strip = v => String(v ?? '').replace(/<[^>]*>/gu, '');
  const compact = v => strip(v).normalize('NFKC').replace(/[\s,]/gu, '');
  const answerIs = (question, expected) => compact(question?.answer) === compact(expected);
  const num = (node, key) => Number(node.getAttribute(key));
  const r1 = n => Math.round(n * 10) / 10;
  const sum = list => list.reduce((a, b) => a + b, 0);
  const hand = (x, y, s, col = B, size = 9, on) => ({ k: 't', c: [r1(x), r1(y)], s: String(s), col, size, ...(on ? { on } : {}) });
  const path = (d, col = B, w = 2.2, o = {}) => ({ k: 'p', d, col, w, ...(o.dash ? { dash: o.dash } : {}), ...(o.fill ? { fill: o.fill } : {}), ...(o.on ? { on: o.on } : {}) });
  const poly = (pts, col = B, w = 2.2, o = {}) => path(`M${pts.map(p => `${r1(p[0])} ${r1(p[1])}`).join('L')}Z`, col, w, o);
  const line = (p, q, col = B, w = 2.2, o = {}) => path(`M${r1(p[0])} ${r1(p[1])}L${r1(q[0])} ${r1(q[1])}`, col, w, o);
  const clean = ops => ops.flat(3).filter(Boolean);
  /* 단계 만들기: 줄 사이는 \n 으로 잇는다. solo 단계는 다음 표시 단계가 나오면 지워진다. */
  const S = (say, lines, ops, solo) => {
    const step = st(say, [].concat(lines || []).join('\n'), clean(ops || []), [], '');
    if (solo) step.solo = true;
    return step;
  };
  const nope = why => { (root.__u3p2 = root.__u3p2 || []).push(why); return null; };
  const targets = (prompt, list) => { list.forEach(svg => svg.setAttribute('data-board-target', '1')); return list; };

  /* ---------- 평면(칸 그림) 읽기 ---------- */
  /* 판서가 viewBox 를 넓혀도 처음 크기를 기준으로 삼는다(판서를 여러 번 만들어도 같은 결과) */
  const vb0 = svg => {
    if (!svg.__vb0) { const v = svg.viewBox.baseVal; svg.__vb0 = { x: v.x, y: v.y, width: v.width, height: v.height, mw: parseFloat(svg.style.maxWidth) }; }
    return svg.__vb0;
  };
  const flatGrid = svg => {
    const rects = [...svg.querySelectorAll('rect')].map(r => ({ x: num(r, 'x'), y: num(r, 'y'), w: num(r, 'width') }));
    if (!rects.length) return null;
    const w = rects[0].w, ox = rects[0].x % w, oy = rects[0].y % w, vb = vb0(svg);
    const cells = rects.map(q => ({ r: Math.round((q.y - oy) / w), c: Math.round((q.x - ox) / w) }));
    const pos = (r, c) => ({ x: ox + c * w, y: oy + r * w, w, cx: ox + c * w + w / 2, cy: oy + r * w + w / 2 });
    return { w, ox, oy, cells, pos, nc: Math.round((vb.width - 2 * ox) / w), nr: Math.round((vb.height - 2 * oy) / w), has: (r, c) => cells.some(q => q.r === r && q.c === c) };
  };
  const colHeights = g => { const h = Array.from({ length: g.nc }, (_, c) => g.cells.filter(q => q.c === c).length); while (h.length && !h[h.length - 1]) h.pop(); let lead = 0; while (h.length && !h[0]) { h.shift(); lead += 1; } h.lead = lead; return h; };
  const rowSet = g => g.cells.map(q => [q.r, q.c]);
  const box = (b, col = G, pad = 3) => path(`M${b.x + pad} ${b.y + pad}H${b.x + b.w - pad}V${b.y + b.w - pad}H${b.x + pad}Z`, col, 2.3);
  const writeCell = (g, r, c, s, col, size = 12, on, dx = 0, dy = 0) => { const p = g.pos(r, c); return hand(p.cx + dx, p.cy + dy, s, col, size, on); };
  /* 높이 수를 각 세로줄의 맨 위 칸에 쓴다 */
  const heightOps = (g, heights, col, size, on) => heights.map((h, c) => h > 0 ? writeCell(g, g.nr - h, c + (heights.lead || 0), h, col, size, on) : null);

  /* 앞·옆에서 본 높이에 맞는 모든 쌓기 방법을 센다(칸마다 1개 이상). cells: [[r, c]] (r 0 = 뒤쪽 줄) */
  const solveViews = (cells, front, side, sideRight = true, optional = false) => {
    const nr = Math.max(...cells.map(q => q[0])) + 1;
    const sideOf = r => (sideRight ? nr - 1 - r : r);
    const maxv = cells.map(([r, c]) => Math.min(front[c] ?? 0, side ? side[sideOf(r)] ?? 0 : 99));
    let best = { min: 1e9, max: -1, minCfg: null, count: 0 };
    const cur = Array(cells.length).fill(optional ? 0 : 1);
    
    const dfs = i => {
      if (i === cells.length) {
        const colMax = front.map(() => 0), rowMax = (side || []).map(() => 0);
        cells.forEach(([r, c], k) => { colMax[c] = Math.max(colMax[c], cur[k]); if (side) rowMax[sideOf(r)] = Math.max(rowMax[sideOf(r)], cur[k]); });
        if (colMax.every((v, c) => v === front[c]) && rowMax.every((v, k) => v === side[k])) {
          if (optional && !cur.some(v => v > 0)) return;
          const total = sum(cur); best.count += 1; best.max = Math.max(best.max, total);
          if (total < best.min) { best.min = total; best.minCfg = cur.slice(); }
        }
        return;
      }
      for (let v = optional ? 0 : 1; v <= maxv[i]; v += 1) { cur[i] = v; dfs(i + 1); }
      cur[i] = optional ? 0 : 1;
    };
    dfs(0);
    return { ...best, maxv };
  };
  const sumText = (cells, values) => {
    const rows = [...new Set(cells.map(q => q[0]))].sort((a, b) => a - b);
    return rows.map(r => `(${cells.map((q, k) => q[0] === r ? values[k] : null).filter(v => v !== null).join('+')})`).join('+');
  };
  /* 작은 위에서 본 모양을 빈 곳에 그린다 */
  const miniTop = (x0, y0, cell, cells, values, col, on, tag) => {
    const nr = Math.max(...cells.map(q => q[0])) + 1, nc = Math.max(...cells.map(q => q[1])) + 1, ops = [];
    cells.forEach(([r, c], k) => {
      const x = x0 + c * cell, y = y0 + r * cell;
      ops.push(path(`M${x} ${y}H${x + cell}V${y + cell}H${x}Z`, INK, 1.5, { on }));
      if (values) ops.push(hand(x + cell / 2, y + cell / 2, values[k], col, Math.min(13, Math.max(7.5, cell / 2.2)), on));
    });
    if (tag) ops.push(hand(x0 + (nc * cell) / 2, y0 - 11, tag, INK, 13, on));
    return ops;
  };

  /* ================= 앞·옆(·위)에서 본 모양 ================= */
  /* roles: svg 순서 → 'top' | 'front' | 'side'. 위에서 본 모양이 없으면 빈 곳에 작게 그려 쓴다. */
  const viewItem = (num_, roles, o) => {
    ORIG[`${PRE}p${o.page}-practice-${num_}`] = ({ question, prompt }) => {
      const svgs = [...prompt.querySelectorAll('svg')];
      if (svgs.length !== roles.length || !answerIs(question, o.answer)) return nope(`svg ${svgs.length} ans ${compact(question?.answer)}`);
      const g = {}, svgOf = {};
      roles.forEach((role, i) => { g[role] = flatGrid(svgs[i]); svgOf[role] = i; });
      if (roles.some((role, i) => !g[role])) return nope('grid');
      const front = g.front ? colHeights(g.front) : o.front, side = g.side ? colHeights(g.side) : (o.side || null);
      let cells = g.top ? rowSet(g.top) : o.cells, ro = 0, co = 0;
      if (!cells) return nope('cells');
      if (g.top) { ro = Math.min(...cells.map(q => q[0])); co = Math.min(...cells.map(q => q[1])); cells = cells.map(q => [q[0] - ro, q[1] - co]); }
      if (o.front && front.join() !== o.front.join()) return nope(`front ${front}`);
      if (o.side && side.join() !== o.side.join()) return nope(`side ${side}`);
      const res = solveViews(cells, front, side, o.right !== false, !!o.optional);
      if (o.check && !o.check(res, cells, front, side)) return nope(`check ${res.min} ${res.max} ${res.count}`);
      targets(prompt, svgs);
      return o.build({ g, svgOf, front, side, cells, ro, co, res, svgs, miniTop, writeCell, heightOps, hand, path, line, box });
    };
  };

  /* 최대·최소 문항 공통 판서. o.mini = { role, x, y, cell }: 위에서 본 모양이 없을 때 빈 곳에 작게 그린다. */
  const maxMin = (num_, o) => viewItem(num_, o.roles, {
    page: o.page, answer: o.answer, front: o.front, side: o.side, cells: o.cells, right: o.right, optional: o.optional,
    check: res => res.max === o.max && (o.min === undefined || res.min === o.min) && (o.count === undefined || res.count === o.count),
    build(ctx) {
      const { g, svgOf, front, side, cells, res, ro, co } = ctx;
      const nrAll = Math.max(...cells.map(q => q[0])) + 1;
      let mini = null;
      if (o.mini) {
        const ri = svgOf[o.mini.role], msvg = ctx.svgs[ri], gm = g[o.mini.role], vb = vb0(msvg), cell = gm.w, ncAll = Math.max(...cells.map(q => q[1])) + 1;
        const x0 = gm.ox, y0 = vb.y + vb.height + 24;
        fitView(msvg, [[x0, y0 - 18], [x0 + ncAll * cell, y0 + nrAll * cell + 4]], 4);
        mini = { role: o.mini.role, x: x0, y: y0, cell };
      }
      const put = (vals, col, ring) => {
        if (g.top) return cells.map(([r, c], k) => (vals[k] > 0 ? writeCell(g.top, r + ro, c + co, vals[k], col, 12, svgOf.top) : null));
        return miniTop(mini.x, mini.y, mini.cell, cells.filter((q, k) => vals[k] > 0), vals.filter(v => v > 0), col, svgOf[mini.role], '위');
      };
      const rings = vals => g.top ? cells.map(([r, c], k) => ((vals[k] === front[c] || (side && vals[k] === side[o.right === false ? r : nrAll - 1 - r])) && vals[k] > 1 ? { ...box(g.top.pos(r + ro, c + co), R, 2.5), ...(svgOf.top ? { on: svgOf.top } : {}) } : null)) : [];
      const reads = [];
      reads.push(heightOps(g.front, front, B, 11, svgOf.front));
      if (g.side) reads.push(heightOps(g.side, side, G, 11, svgOf.side));
      const readLines = [`앞에서 본 높이 = ${front.join(', ')}개`];
      if (side) readLines.push(o.right === false ? `옆(왼쪽)에서 본 높이 = ${side.join(', ')}개` : `옆에서 본 높이 = 앞쪽부터 ${side.join(', ')}개`);
      const steps = [S(o.readSay || '앞과 옆에서 본 높이를 읽어요.', readLines, reads)];
      const maxv = res.maxv;
      const maxLines = [`가장 많이 = ${sumText(cells, maxv)} = ${res.max}개`];
      steps.push(S(o.maxSay || '칸마다 앞과 옆의 높이 중 작은 수까지 쌓을 수 있어요. 모두 쌓으면 가장 많아요.', maxLines, [put(maxv, G)], true));
      if (o.min !== undefined) {
        const minv = res.minCfg;
        steps.push(S(o.minSay || '가장 적게 쌓으려면 높이가 정해진 칸만 높게 쌓고 나머지 칸은 1개씩 쌓아요.', [`가장 적게 = ${o.optional ? minv.filter(v => v > 0).join('+') : sumText(cells, minv)} = ${res.min}개`], [put(minv, R), rings(minv)], true));
      }
      if (o.diff) steps.push(S('가장 많은 경우에서 가장 적은 경우를 빼요.', [`차 = ${res.max} − ${res.min} = ${res.max - res.min}개`], []));
      return { given: o.given, ask: o.ask, steps, answerStep: { ops: [], hl: [] } };
    }
  });
  maxMin(52, { page: 124, roles: ['top', 'front', 'side'], answer: '최소 12개, 최대 14개', front: [1, 3, 2, 1], side: [1, 2, 3], max: 14, min: 12, given: ['위·앞·옆에서 본 모양'], ask: '최소', readSay: '앞에서 본 높이와 옆(오른쪽)에서 본 높이를 읽어요. 옆에서는 왼쪽이 앞쪽 줄이에요.' });
  maxMin(54, { page: 124, roles: ['top', 'front', 'side'], answer: '21개', front: [3, 3, 2, 1], side: [2, 2, 3], max: 21, given: ['위·앞·옆에서 본 모양'], ask: '최대', readSay: '앞에서 본 높이와 옆에서 본 높이를 읽어요. 옆에서는 왼쪽이 앞쪽 줄이에요.' });
  maxMin(58, { page: 124, roles: ['top', 'front', 'side'], answer: '2개', front: [1, 3, 3], side: [3, 3, 1], max: 13, min: 11, diff: true, given: ['위·앞·옆에서 본 모양'], ask: '차', readSay: '앞에서 본 높이와 옆에서 본 높이를 읽어요. 옆에서는 왼쪽이 앞쪽 줄이에요.' });
  maxMin(61, { page: 125, roles: ['top', 'front', 'side'], answer: '가장 많을 때 11개, 가장 적을 때 10개', front: [2, 3, 2, 1], side: [1, 3, 2], max: 11, min: 10, given: ['위·앞·옆에서 본 모양'], ask: '가장 많을 때', readSay: '앞에서 본 높이와 옆에서 본 높이를 읽어요. 옆에서는 왼쪽이 앞쪽 줄이에요.' });
  maxMin(63, { page: 125, roles: ['top', 'front'], answer: '4개', front: [3, 2, 2], max: 14, min: 10, diff: true, given: ['위·앞에서 본 모양'], ask: '차', readSay: '앞에서 본 높이를 읽어요. 왼쪽 첫째 줄은 비어 있어요.',
    maxSay: '세로줄마다 모든 칸을 그 줄의 높이까지 쌓으면 가장 많아요.', minSay: '세로줄마다 한 칸만 그 줄의 높이로 쌓고 나머지 칸은 1개씩 쌓으면 가장 적어요.' });
  const rect = (nr, nc) => Array.from({ length: nr * nc }, (_, k) => [Math.floor(k / nc), k % nc]);
  maxMin(59, { page: 124, roles: ['front', 'side'], answer: '최대 13개, 최소 7개', front: [1, 1, 2, 3], side: [2, 3], cells: rect(2, 4), optional: true, max: 13, min: 7, mini: { role: 'front' }, given: ['앞·옆(오른쪽)에서 본 모양'], ask: '최대', readSay: '앞에서 본 높이와 옆에서 본 높이를 읽어요. 옆에서는 왼쪽이 앞쪽 줄이에요. 빈 곳에 위에서 본 칸을 그려 써요.' });
  maxMin(60, { page: 125, roles: ['front', 'side'], answer: '12개', front: [1, 2, 3], side: [1, 2, 3], cells: rect(3, 3), max: 14, min: 12, mini: { role: 'front' }, given: ['앞·옆에서 본 모양', '위에서 본 모양은 정사각형'], ask: '최소', readSay: '앞과 옆에서 본 높이를 읽어요. 가로·세로 3칸이므로 위에서 본 모양은 3×3칸이에요. 빈 곳에 그려 써요.', maxSay: '(참고) 칸마다 앞·옆 중 작은 수까지 쌓을 수 있어요.', minSay: '9칸 모두 1개 이상이어야 해요. 줄마다 가장 높은 칸만 그 높이로 쌓으면 가장 적어요.' });

  /* 56: 옆에서 본 모양이 오른쪽일 때와 왼쪽일 때 */
  viewItem(56, ['top', 'front', 'side'], {
    page: 124, answer: '왼쪽: 21개, 오른쪽: 20개', front: [2, 3, 2, 4], side: [3, 4, 2],
    check: res => res.max > 0,
    build({ g, svgOf, front, side, cells, ro, co, res }) {
      const right = solveViews(cells, front, side, true), left = solveViews(cells, front, side, false);
      if (right.max !== 20 || left.max !== 21) return null;
      const put = (vals, col) => cells.map(([r, c], k) => writeCell(g.top, r + ro, c + co, vals[k], col, 12, svgOf.top));
      return {
        given: ['위·앞·옆에서 본 모양'], ask: '최대',
        steps: [
          S('앞에서 본 높이와 옆에서 본 높이를 읽어요.', ['앞에서 본 높이 = 2, 3, 2, 4개', '옆에서 본 높이 = 3, 4, 2개'], [heightOps(g.front, front, B, 11, svgOf.front), heightOps(g.side, side, G, 11, svgOf.side)]),
          S('오른쪽에서 본 것이면 왼쪽이 앞이에요. 앞쪽 줄부터 3, 4, 2개이고, 칸마다 앞·옆 중 작은 수까지 쌓아요.', ['오른쪽일 때 = ' + sumText(cells, right.maxv) + ' = 20개'], [put(right.maxv, B)], true),
          S('왼쪽에서 본 것이면 왼쪽이 뒤예요. 앞쪽 줄부터 2, 4, 3개이고, 칸마다 앞·옆 중 작은 수까지 쌓아요.', ['왼쪽일 때 = ' + sumText(cells, left.maxv) + ' = 21개'], [put(left.maxv, R)], true)
        ],
        answerStep: { ops: [], hl: [] }
      };
    }
  });

  /* 64: 위·앞·옆에서 본 모양이 같도록 쌓는 방법의 가짓수 */
  viewItem(64, ['top', 'front', 'side'], {
    page: 125, answer: '109가지', front: [3, 3, 3], side: [3, 3, 1],
    check: res => res.count === 109,
    build({ g, svgOf, front, side, cells, ro, co }) {
      const at = (r, c, s_, col, size = 12, dy = 0) => writeCell(g.top, r + ro, c + co, s_, col, size, svgOf.top, 0, dy);
      const row = (r, s_, col, size) => [0, 1, 2].map(c => at(r, c, s_, col, size));
      const col3 = (rs, a, b2) => [0, 1, 2].flatMap(c => [at(rs[0], c, a, G, 12), at(rs[1], c, b2, R, 8.5)]);
      return {
        given: ['위·앞·옆에서 본 모양'], ask: '몇 가지',
        steps: [
          S('옆에서 본 높이가 뒤쪽 줄은 1개예요. 뒤쪽 줄 3칸은 모두 1개로 정해져요.', ['뒤쪽 줄 = 1, 1, 1개', '남은 칸 = 앞쪽 두 줄 6칸'], [row(0, 1, B), heightOps(g.front, front, B, 11, svgOf.front), heightOps(g.side, side, G, 11, svgOf.side)]),
          S('세로줄 하나에서 앞쪽 줄 칸만 3개이고 가운데 줄 칸은 1개 또는 2개예요.', ['앞줄만 3개 = 2가지'], [col3([2, 1], 3, '1·2')], true),
          S('가운데 줄 칸만 3개이고 앞쪽 줄 칸은 1개 또는 2개예요.', ['가운데줄만 3개 = 2가지'], [col3([1, 2], 3, '1·2')], true),
          S('두 칸 모두 3개인 경우는 1가지예요.', ['둘 다 3개 = 1가지', '세로줄 하나 = 2+2+1 = 5가지'], [[0, 1, 2].flatMap(c => [at(1, c, 3, G, 12), at(2, c, 3, G, 12)])], true),
          S('세로줄이 3개이므로 모두 곱해요. 이 중에는 줄에 3개가 없는 경우도 들어 있어요.', ['전체 = 5×5×5 = 125가지'], [[0, 1, 2].flatMap(c => [1, 2].map(r => ({ ...box(g.top.pos(r + ro, c + co), B, 2.5), ...(svgOf.top ? { on: svgOf.top } : {}) })))]),
          S('앞쪽 줄에 3개인 칸이 하나도 없으면 앞쪽 줄은 칸마다 1개 또는 2개예요.', ['앞쪽 줄 3 없음 = 2×2×2 = 8가지'], [[0, 1, 2].flatMap(c => [at(2, c, '1·2', R, 8.5), at(1, c, 3, G, 12)])], true),
          S('가운데 줄에 3개인 칸이 하나도 없는 경우도 같아요. 이 두 경우를 빼요.', ['가운데줄 3 없음 = 2×2×2 = 8가지', '125 − 8 − 8 = 109가지'], [[0, 1, 2].flatMap(c => [at(1, c, '1·2', R, 8.5), at(2, c, 3, G, 12)])], true)
        ],
        answerStep: { ops: [], hl: [] }
      };
    }
  });

  /* 53·57: 칸에 쌓는 수를 달리해 모양을 모두 찾기 */
  const cases = (num_, page, answer, spec) => { ORIG[`${PRE}p${page}-practice-${num_}`] = ({ question, prompt }) => {
    const svgs = [...prompt.querySelectorAll('svg')], grid = svgs[0] && flatGrid(svgs[0]);
    if (svgs.length !== 1 || !grid || grid.cells.length !== 4 || !answerIs(question, answer)) return nope(`cases ${num_}`);
    targets(prompt, svgs);
    const cellsList = [...grid.cells].sort((a, b) => a.r - b.r || a.c - b.c);
    return spec(grid, cellsList, vals => cellsList.map((q, k) => writeCell(grid, q.r, q.c, vals[k], vals[k] === 3 ? R : vals[k] === 2 ? G : B, grid.w > 20 ? 14 : 8)));
  }; };
  cases(53, 124, '3가지', (grid, cl, put) => ({
    given: ['쌓기나무 7개, 3층', '위에서 본 모양 2×2칸'], ask: '몇 가지',
    steps: [
      S('위에서 본 모양이 2×2칸이므로 쌓기나무가 놓인 자리는 4칸이에요.', ['놓인 칸 = 2×2 = 4칸'], []),
      S('칸마다 1개 이상이고 가장 높은 곳은 3개예요. 합이 7이 되는 수는 3, 2, 1, 1이에요.', ['3+2+1+1 = 7개'], []),
      S('3개와 2개가 이웃하고 시계 방향으로 3, 2, 1, 1이에요.', ['이웃 ① = (3, 2, 1, 1)'], [put([3, 2, 1, 1])], true),
      S('3개와 2개가 이웃하고 시계 방향으로 3, 1, 1, 2예요.', ['이웃 ② = (3, 1, 1, 2)'], [put([3, 1, 2, 1])], true),
      S('3개와 2개가 마주 보면 시계 방향으로 3, 1, 2, 1이에요.', ['마주 봄 = (3, 1, 2, 1)'], [put([3, 1, 1, 2])], true),
      S('돌려서 같은 모양은 한 가지로 세요.', ['2+1 = 3가지'], [])
    ],
    answerStep: { ops: [], hl: [] }
  }));
  cases(57, 124, '4가지', (grid, cl, put) => ({
    given: ['빈칸 4개', '쌓기나무 5개', '칸마다 1개 이상'], ask: '몇 가지',
    steps: [
      S('4칸에 적어도 1개씩 쌓으면 쌓기나무를 4개 써요.', ['쓴 쌓기나무 = 1×4 = 4개'], [put([1, 1, 1, 1])]),
      S('남은 쌓기나무는 한 개예요. 이 한 개를 어느 칸에 더 쌓을지 골라요.', ['남은 쌓기나무 = 5 − 4 = 1개'], []),
      S('왼쪽 위 칸에 더 쌓은 경우예요.', ['첫째 칸 = 2개'], [put([2, 1, 1, 1])], true),
      S('가운데 위 칸에 더 쌓은 경우예요.', ['둘째 칸 = 2개'], [put([1, 2, 1, 1])], true),
      S('오른쪽 위 칸에 더 쌓은 경우예요.', ['셋째 칸 = 2개'], [put([1, 1, 2, 1])], true),
      S('아래 칸에 더 쌓은 경우예요.', ['넷째 칸 = 2개'], [put([1, 1, 1, 2])], true),
      S('2개가 쌓이는 칸을 고르는 방법을 세요.', ['고르는 방법 = 4가지'], [])
    ],
    answerStep: { ops: [], hl: [] }
  }));

  /* ================= 쌓기나무 입체 그림(등각 투영) ================= */
  const inPoly = (pts, x, y) => {
    let sign = 0;
    for (let i = 0; i < pts.length; i += 1) {
      const p = pts[i], q = pts[(i + 1) % pts.length], cr = (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]);
      if (Math.abs(cr) < 1e-9) continue;
      if (!sign) sign = Math.sign(cr); else if (sign !== Math.sign(cr)) return false;
    }
    return true;
  };
  const FILL = { '#e4e4e4': 'top', '#b4b4b4': 'left', '#8a8a8a': 'right', '#ffffff': 'top', '#f1f1f1': 'left', '#d9d9d9': 'right' };
  /* 그림의 쌓기나무(윗면·왼쪽면·오른쪽면 세 다각형)를 읽는다. 앞에 놓인 것일수록 나중에 그려진다. */
  const SEEN = 5;   // 숫자 동그라미가 들어갈 만큼 보이는 쌓기나무만 그림 위에 쓴다. 나머지는 옆의 층별 그림에 쓴다.
  const isoParse = svg => {
    const all = [...svg.querySelectorAll('polygon')].map((el, i) => ({ i, fill: ((/fill:\s*(#[0-9a-f]{3,6})/i.exec(el.getAttribute('style') || '') || [])[1] || '').toLowerCase(), pts: el.getAttribute('points').trim().split(/\s+/u).map(t => t.split(',').map(Number)) }));
    const cubes = [];
    for (let i = 0; i + 2 < all.length; i += 1) {
      if (FILL[all[i].fill] === 'top' && FILL[all[i + 1].fill] === 'left' && FILL[all[i + 2].fill] === 'right') {
        const t = all[i].pts, l = all[i + 1].pts;
        cubes.push({ id: cubes.length, polys: { top: all[i], left: all[i + 1], right: all[i + 2] }, T: [t[0][0], t[1][1]], a: t[1][0] - t[0][0], b: (t[2][1] - t[0][1]) / 2, H: l[3][1] - l[0][1] });
        i += 2;
      }
    }
    if (!cubes.length) return null;
    const winner = (x, y) => { for (let k = all.length - 1; k >= 0; k -= 1) if (inPoly(all[k].pts, x, y)) return all[k]; return null; };
    cubes.forEach(cb => {
      cb.vis = {};
      ['left', 'right', 'top'].forEach(face => {
        const poly = cb.polys[face], pts = poly.pts, c = [sum(pts.map(p => p[0])) / 4, sum(pts.map(p => p[1])) / 4];
        /* 보이는 부분에서 테두리·가려진 곳과 가장 멀리 떨어진 자리(at)와 그 거리(gap)를 찾는다 */
        const lerp = (u, v) => [0, 1].map(k => (pts[0][k] * (1 - u) + pts[1][k] * u) * (1 - v) + (pts[3][k] * (1 - u) + pts[2][k] * u) * v);
        const N = 11, seen = [], unseen = [];
        for (let i = 0; i < N; i += 1) for (let k = 0; k < N; k += 1) { const sp = lerp((i + .5) / N, (k + .5) / N); (winner(sp[0], sp[1]) === poly ? seen : unseen).push(sp); }
        const edge = sp => Math.min(...pts.map((p, i) => { const q = pts[(i + 1) % 4], L = Math.hypot(q[0] - p[0], q[1] - p[1]); return Math.abs((q[0] - p[0]) * (sp[1] - p[1]) - (q[1] - p[1]) * (sp[0] - p[0])) / L; }));
        let at = c, gap = 0;
        seen.forEach(sp => {
          const g = Math.min(8.4, edge(sp), ...unseen.map(q => Math.hypot(q[0] - sp[0], q[1] - sp[1]) - .8));
          if (g > gap + .05 || (g > gap - .05 && Math.hypot(sp[0] - c[0], sp[1] - c[1]) < Math.hypot(at[0] - c[0], at[1] - c[1]))) { at = sp; gap = Math.max(gap, g); }
        });
        cb.vis[face] = { n: gap >= SEEN ? seen.length : 0, at, gap };
      });
      const best = ['left', 'right', 'top'].reduce((m, f) => (cb.vis[f].gap > cb.vis[m].gap + .3 ? f : m), 'left');
      cb.anchor = cb.vis[best].gap >= SEEN ? cb.vis[best].at : null; cb.gap = cb.vis[best].gap;
      cb.center = [cb.T[0], cb.T[1] + cb.H / 2];
    });
    return { cubes, a: cubes[0].a, b: cubes[0].b, H: cubes[0].H };
  };
  /* 칸마다 쌓인 수(heights[줄][칸], 줄 0 = 뒤쪽)를 그림과 맞춰 본다. 맞으면 쌓기나무마다 그림 속 자리를 돌려준다. */
  const isoLayout = (iso, heights) => {
    const { a, b, H } = iso, n = heights.length, hgt = (i, j) => (i < 0 || j < 0 || j >= n || i >= heights[0].length ? 0 : heights[n - 1 - j][i]);
    const grid = [];
    heights.forEach((row, r) => row.forEach((h, i) => { for (let L = 1; L <= h; L += 1) grid.push({ i, j: n - 1 - r, L, r, key: i - (n - 1 - r) + L, rel: [(i + (n - 1 - r) + 1) * a, (i - (n - 1 - r)) * b - L * H] }); }));
    if (grid.length !== iso.cubes.length) return null;
    const tol = Math.max(1.5, a * .08);
    for (const seed of iso.cubes) {
      const O = [seed.T[0] - grid[0].rel[0], seed.T[1] - grid[0].rel[1]], pool = iso.cubes.map(c => c), match = new Map();
      const byKey = grid.slice().sort((p, q) => p.key - q.key);
      let ok = true;
      for (const g of byKey) {
        const T = [O[0] + g.rel[0], O[1] + g.rel[1]];
        const cand = pool.filter(c => Math.hypot(c.T[0] - T[0], c.T[1] - T[1]) < tol).sort((p, q) => p.id - q.id);
        if (!cand.length) { ok = false; break; }
        const used = cand[0]; pool.splice(pool.indexOf(used), 1); match.set(g, used);
      }
      if (!ok || pool.length) continue;
      grid.forEach(g => { g.d = match.get(g); g.T = [O[0] + g.rel[0], O[1] + g.rel[1]]; g.h = hgt(g.i, g.j); });
      const painted = g => (g.L === 1 ? 1 : 0) + (g.L === g.h ? 1 : 0) + [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([di, dj]) => hgt(g.i + di, g.j + dj) < g.L).length;
      grid.forEach(g => { g.faces = painted(g); });
      const cp = (x, y, z) => [r1(O[0] + (x + y) * a), r1(O[1] + (x - y) * b - z * H)];
      const tc = (i, j, L) => [r1(O[0] + (i + j + 1) * a), r1(O[1] + (i - j) * b - L * H)];
      return { iso, grid, cp, tc, a, b, H, n, hgt, O, topOf: (i, j) => grid.find(g => g.i === i && g.j === j && g.L === g.h) };
    }
    return null;
  };
  const circle = (c, r, col, w = 2, dash) => path(`M${r1(c[0] - r)} ${r1(c[1])}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`, col, w, dash ? { dash } : {});
  /* 쌓기나무 한 개에 수를 적는다. 보이지 않는 쌓기나무는 점선 테두리 안에 적는다(ghost 가 false 면 건너뛴다). */
  const disc = (c, r) => ({ ...circle(c, r, '#fffdf6', 0), fill: 1 });
  const hexOf = (T, a, b, H) => [[T[0], T[1] - b], [T[0] + a, T[1]], [T[0] + a, T[1] + H], [T[0], T[1] + b + H], [T[0] - a, T[1] + H], [T[0] - a, T[1]]];
  const cubeNote = (g, text, col = R, size = 9.5, ghost = true) => {
    const d = g.d, lay = g.lay;
    if (d && d.anchor) { const q = Math.min(1, d.gap / 8.4); return [circle(d.anchor, r1(8.4 * q), col, 1.8), hand(d.anchor[0], d.anchor[1], text, col, r1(size * q))]; }
    if (!ghost) return [];
    const c = [g.T[0], g.T[1] + lay.H / 2];
    return [poly(hexOf(g.T, lay.a, lay.b, lay.H), col, 1.5, { dash: '3 2.5' }), disc(c, 8.8), circle(c, 8.8, col, 1.6, '3 2'), hand(c[0], c[1] + 1, text, col, size)];
  };
  /* 세로줄 맨 위 쌓기나무의 윗면에 그 칸의 쌓인 수를 쓴다 */
  const topNote = (lay, g, col = B, size = 9.5) => {
    const top = g.d.vis.top;
    if (!top.n) return [];   // 윗면이 안 보이는 칸은 옆의 「위에서 본 모양」에 쓴다
    const q = Math.min(1, top.gap / 8.4);
    return [circle(top.at, r1(8.4 * q), col, 1.6), hand(top.at[0], top.at[1], g.h, col, r1(size * q))];
  };
  /* 그림 옆에 같은 방향으로 놓은 바닥 그림을 위에서부터 차례로 그린다(위에서 본 모양·층별 모양). 가려진 쌓기나무의 수를 여기에 쓴다. */
  const sidePlans = (lay, svg, names) => {
    const vb = vb0(svg), nx = Math.max(...lay.grid.map(g => g.i)) + 1, ny = lay.n, k = Math.max(.62, 15 / lay.a), ka = lay.a * k, kb = lay.b * k;
    const w = (nx + ny) * ka, h = (nx + ny) * kb, gap = 15, all = names.length * h + (names.length - 1) * gap;
    const x0 = vb.x + vb.width + 14, y0 = Math.max(vb.y + 6, vb.y + (vb.height - all) / 2);
    fitView(svg, [[x0, y0], [x0 + w, y0 + all]], 5);
    return names.map((name, m) => {
      const oy = y0 + m * (h + gap) + ny * kb, P = (x, y) => [x0 + (x + y) * ka, oy + (x - y) * kb];
      const rh = (i, j) => [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)];
      return {
        at: (i, j) => P(i + .5, j + .5),
        frame: (cells, dim = () => false) => [cells.map(q => poly(rh(q.i, q.j), INK, 1.3, dim(q) ? { fill: .16 } : {})), hand(x0 + 10, y0 + m * (h + gap) + 7, name, INK, 9.5)]
      };
    });
  };
  const tops = lay => lay.grid.filter(g => g.L === g.h);
  const topPlan = (lay, svg) => {
    const pl = sidePlans(lay, svg, ['위'])[0];
    return [pl.frame(tops(lay), g => !g.d.vis.top.n), tops(lay).map(g => { const [x, y] = pl.at(g.i, g.j); return hand(x, y + .8, g.h, B, 10); })];
  };
  /* 표시가 그림 밖으로 나가면 그림 틀(viewBox)만 넓힌다. 그림의 크기와 모양은 그대로다. */
  const fitView = (svg, pts, pad = 6) => {
    const vb = vb0(svg), x0 = Math.min(vb.x, ...pts.map(p => p[0] - pad)), y0 = Math.min(vb.y, ...pts.map(p => p[1] - pad));
    const x1 = Math.max(vb.x + vb.width, ...pts.map(p => p[0] + pad)), y1 = Math.max(vb.y + vb.height, ...pts.map(p => p[1] + pad));
    if (x0 === vb.x && y0 === vb.y && x1 === vb.x + vb.width && y1 === vb.y + vb.height) return;
    if (vb.mw) svg.style.maxWidth = `${r1(vb.mw * (x1 - x0) / vb.width)}px`;
    svg.setAttribute('viewBox', `${r1(x0)} ${r1(y0)} ${r1(x1 - x0)} ${r1(y1 - y0)}`);
  };
  const rowsText = h => h.map(row => `(${row.join(', ')})`).join(' ');
  const faceFreq = lay => { const f = Array(6).fill(0); lay.grid.forEach(g => { f[g.faces] += 1; }); return f; };
  const COLN = { 5: R, 4: 'amber', 3: G, 2: B, 1: R, 0: INK };

  /* 쌓기나무 입체 문항 등록: heights 가 그림과 맞고 o.check 가 맞을 때만 판서를 만든다 */
  const isoItem = (num_, page, o) => {
    ORIG[`${PRE}p${page}-practice-${num_}`] = ({ question, prompt }) => {
      const svgs = [...prompt.querySelectorAll('svg')], svg = svgs[o.svg || 0];
      if (!svg || !answerIs(question, o.answer)) return nope(`iso ${num_} ans`);
      const iso = isoParse(svg);
      if (!iso) return nope(`iso ${num_} parse`);
      const lay = isoLayout(iso, o.heights);
      if (!lay) return nope(`iso ${num_} layout`);
      lay.grid.forEach(g => { g.lay = lay; });
      const f = faceFreq(lay);
      if (o.freq && f.join() !== o.freq.join()) return nope(`iso ${num_} freq ${f}`);
      targets(prompt, [svg]);
      return o.build(lay, f, { svg, prompt });
    };
  };
  const byFaces = (lay, n) => lay.grid.filter(g => g.faces === n);
  const colNotes = lay => lay.grid.filter(g => g.L === g.h).map(g => topNote(lay, g));
  const heightStep = (lay, h, total, extra, svg) => tops(lay).some(g => !g.d.vis.top.n)
    ? S('위에서 보아 칸마다 쌓인 수를 써요. 가려진 칸은 옆에 그린 위에서 본 모양에 색칠했어요.', [`줄마다 수 = ${rowsText(h)}`, `전체 = ${total}개`].concat(extra || []), [colNotes(lay), topPlan(lay, svg)], true)
    : S('위에서 보아 칸마다 쌓인 수를 그림 위에 써요.', [`줄마다 수 = ${rowsText(h)}`, `전체 = ${total}개`].concat(extra || []), colNotes(lay), true);
  /* 색칠된 면의 수별로 쌓기나무를 찾는 공통 판서. groups: 단계마다 묶을 면의 수 */
  const faceGroupSteps = (lay, f, groups, o = {}) => {
    const want = groups.flat(), lost = lay.grid.some(g => want.includes(g.faces) && !g.d.anchor), nz = Math.max(...lay.grid.map(g => g.L));
    const names = Array.from({ length: nz }, (_, k) => `${nz - k}층`), plans = lost && o.svg ? sidePlans(lay, o.svg, names) : null;
    const plan = g => plans[nz - g.L];
    return groups.map((ns, step) => {
      const list = lay.grid.filter(g => ns.includes(g.faces)), ops = list.map(g => cubeNote(g, g.faces, COLN[g.faces], 9.5, false));
      if (plans) ops.unshift(step ? null : names.map((_, k) => plans[k].frame(lay.grid.filter(g => nz - g.L === k), g => !g.d.anchor)), list.map(g => { const [x, y] = plan(g).at(g.i, g.j); return hand(x, y + .8, g.faces, COLN[g.faces], 10); }));
      const lines = ns.map(n => `${n}면 색칠 = ${f[n]}개`);
      const say = o.say ? o.say(ns) : `${ns.map(n => `${n}면`).join('·')} 색칠된 쌓기나무를 찾아 수를 써요. 바닥에 닿은 면도 칠해요.`;
      const out = S(plans && !step ? `${say} 가려진 쌓기나무까지 보이게 층별로 옆에 그려서 써요.` : say, lines, ops);
      if (o.table) out.cells = ns.map(n => [n, f[n]]);
      return out;
    });
  };
  const total = h => sum(h.flat());

  /* 색칠된 면의 수 문항: targets 가 있으면 그 면의 수만, 없으면 표 전체를 채운다 */
  const faceItem = (num_, page, answer, heights, freq, o = {}) => isoItem(num_, page, {
    answer, heights, freq: o.freq || freq,
    build(lay, f, { svg, prompt }) {
      const T = total(heights), table = !o.targets;
      if (o.want && o.targets.some((n, k) => f[n] !== o.want[k])) return nope(`faces ${num_} ${f}`);
      const groups = o.groups || (table ? [5, 4, 3, 2, 1, 0].filter(n => f[n] > 0).map(n => [n]) : o.targets.map(n => [n]));
      const steps = [];
      if (!o.noHeights) steps.push(heightStep(lay, heights, T, o.extra, svg));
      const cells = table && root.FigureMarks.blankCells(prompt).length === 6;
      if (table && !cells) nope(`faces ${num_} 표 빈칸`);
      steps.push(...faceGroupSteps(lay, f, groups, { say: o.say, svg, table: cells }));
      if (table) {
        const zero = [0, 1, 2, 3, 4, 5].filter(n => !f[n]);
        const last = S(`${zero.length ? '표의 남은 칸에는 0을 써요. ' : ''}모두 더해서 쌓기나무의 수와 같은지 확인해요.`, [`0~5면 = ${f.join(', ')}개`, `합 = ${f.join('+')} = ${sum(f)}개`], []);
        if (cells) last.cells = zero.map(n => [n, 0]);
        steps.push(last);
      }
      return { given: o.given || [`쌓기나무 ${T}개`, '바닥 면을 포함한 모든 겉면에 색칠'], ask: o.ask || '색칠된 면의 수', steps, answerStep: { ops: [], hl: [] } };
    }
  });
  const TB = (v) => `색칠된 면의 수 0, 1, 2, 3, 4, 5개인 쌓기나무: ${v.map(x => `${x}개`).join(', ')}`;
  faceItem(86, 128, TB([0, 0, 2, 0, 6, 0]), [[1, 1], [2, 2], [1, 1]], [0, 0, 2, 0, 6, 0], { extra: ['안 보이는 1개 = 가운데 줄 뒤 자리'] });
  faceItem(87, 128, '8개', [[1, 1, 1], [1, 0, 1], [1, 1, 1]], [0, 0, 0, 0, 8, 0], { targets: [4], want: [8], noHeights: true });
  faceItem(88, 128, TB([0, 1, 5, 7, 2, 0]), [[2, 2, 2], [2, 2, 2], [1, 1, 1]], [0, 1, 5, 7, 2, 0]);
  faceItem(94, 129, '6개', [[2, 2, 3, 3], [2, 2, 3, 3], [2, 2, 3, 3]], null, { targets: [1], want: [6] });
  faceItem(95, 129, '2개', [[1, 2, 2, 1], [1, 1, 1, 1]], null, { targets: [2], want: [2] });
  faceItem(97, 129, TB([6, 20, 22, 10, 2, 0]), [[4, 4, 3, 3, 1], [4, 4, 3, 3, 1], [4, 4, 3, 3, 1], [4, 4, 3, 3, 1]], [6, 20, 22, 10, 2, 0]);
  faceItem(100, 130, TB([0, 0, 6, 4, 3, 2]), [[3, 2, 2], [0, 2, 2], [1, 2, 1]], [0, 0, 6, 4, 3, 2]);
  faceItem(101, 130, TB([0, 1, 2, 2, 5, 1]), [[2, 1], [3, 2], [2, 1]], [0, 1, 2, 2, 5, 1]);
  faceItem(102, 130, TB([0, 0, 0, 4, 3, 2]), [[2, 2], [3, 0], [1, 1]], [0, 0, 0, 4, 3, 2]);
  faceItem(103, 130, '3개', [[3, 3], [2, 1], [1, 0]], null, { targets: [3], want: [3] });
  faceItem(104, 131, TB([0, 5, 7, 6, 5, 1]), [[5, 4, 2], [4, 3, 1], [3, 2, 0]], [0, 5, 7, 6, 5, 1]);
  faceItem(106, 131, '4개', [[4, 3, 2], [1, 3, 0]], null, { targets: [4], want: [4] });
  faceItem(107, 131, TB([0, 0, 1, 2, 0, 6]), [[0, 2, 1], [1, 1, 0], [0, 2, 1], [0, 1, 0]], [0, 0, 1, 2, 0, 6]);
  faceItem(108, 131, TB([0, 0, 7, 5, 2, 1]), [[0, 0, 1], [3, 2, 2], [3, 2, 2]], [0, 0, 7, 5, 2, 1]);
  faceItem(89, 128, '8개', [[2, 2, 2, 2], [2, 2, 2, 2]], null, { targets: [2], want: [8], noHeights: true });
  faceItem(90, 128, '8개', [[2, 2, 2, 2, 2, 2], [2, 2, 2, 2, 2, 2], [2, 2, 2, 2, 2, 2]], null, { targets: [1], want: [8], noHeights: true });
  faceItem(83, 128, '0면 3개, 1면 14개, 2면 20개, 3면 8개, 4면 0개, 5면 0개', [[3, 3, 3, 3, 3], [3, 3, 3, 3, 3], [3, 3, 3, 3, 3]], [3, 14, 20, 8, 0, 0], { noHeights: true });
  faceItem(91, 129, '2개인 것 25개, 0개인 것 6개', [[5, 5, 5], [5, 5, 5], [5, 5, 5], [3, 3, 3], [3, 3, 3]], null, { targets: [2, 0], want: [25, 6] });

  /* ---------- 직육면체·정육면체(모서리 쌓기나무 세기) ---------- */
  const boxOps = (lay, dims, col, o = {}) => {
    const [nx, ny, nz] = dims, ops = [], cen = lay.cp(nx / 2, ny / 2, nz / 2), cp = lay.cp;
    const maxX = Math.max(...[0, nx].flatMap(x => [0, ny].flatMap(y => [0, nz].map(z => cp(x, y, z)[0]))));
    const edge = (p, q, vis, len) => {
      const lo = 1 / len;
      const A = [p[0] + (q[0] - p[0]) * lo, p[1] + (q[1] - p[1]) * lo, p[2] + (q[2] - p[2]) * lo], Bq = [p[0] + (q[0] - p[0]) * (1 - lo), p[1] + (q[1] - p[1]) * (1 - lo), p[2] + (q[2] - p[2]) * (1 - lo)];
      ops.push(line(cp(...A), cp(...Bq), col, vis ? 4.5 : 2.4, { ...(vis ? {} : { dash: '4 3' }), ...(o.on ? { on: o.on } : {}) }));
      if (vis && o.label !== undefined && ![p, q].some(c => c[0] === nx && c[1] === 0 && c[2] === nz)) {
        const m = cp((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2), dx = m[0] - cen[0], dy = m[1] - cen[1], d = Math.hypot(dx, dy) || 1;
        const inward = o.inwardRight && m[0] >= maxX - 3, k = inward ? -1 : 1, gap = inward ? 11 : 13;
        ops.push(hand(inward ? m[0] - gap : m[0] + dx / d * gap * k, inward ? m[1] : m[1] + dy / d * gap * k, typeof o.label === 'function' ? o.label(len) : o.label, col, 10, o.on));
      }
    };
    [0, ny].forEach(y => [0, nz].forEach(z => edge([0, y, z], [nx, y, z], y === 0 || z === nz, nx)));
    [0, nx].forEach(x => [0, nz].forEach(z => edge([x, 0, z], [x, ny, z], x === nx || z === nz, ny)));
    [0, nx].forEach(x => [0, ny].forEach(y => edge([x, y, 0], [x, y, nz], x === nx || y === 0, nz)));
    return ops;
  };
  const innerBox = (lay, dims, col, on) => {
    const [nx, ny, nz] = dims, cp = lay.cp, P = (x, y, z) => cp(x, y, z), ops = [];
    const c = [[1, 1, 1], [nx - 1, 1, 1], [nx - 1, ny - 1, 1], [1, ny - 1, 1], [1, 1, nz - 1], [nx - 1, 1, nz - 1], [nx - 1, ny - 1, nz - 1], [1, ny - 1, nz - 1]];
    [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(([u, v]) => ops.push(line(P(...c[u]), P(...c[v]), col, 2.2, { dash: '4 3', ...(on ? { on } : {}) })));
    return ops;
  };
  const cubeBox = (num_, page, answer, n, build) => isoItem(num_, page, {
    answer, heights: Array.from({ length: n }, () => Array(n).fill(n)),
    build(lay) {
      const dims = [n, n, n], at = lay.cp(n / 2, n / 2, n);
      return build(lay, dims, at);
    }
  });
  cubeBox(84, 128, '9개', 5, (lay, dims) => ({
    given: ['한 모서리에 쌓기나무 5개', '바닥에 닿는 면도 페인트'], ask: '차',
    steps: [
      S('한 모서리에 쌓기나무가 5개씩 놓여 있어요.', ['한 모서리 = 5개', '전체 = 5×5×5 = 125개'], [boxOps(lay, dims, B, { label: 5 })]),
      S('2면이 칠해진 쌓기나무는 모서리마다 양 끝 2개를 뺀 가운데 쌓기나무예요. 모서리는 12개예요.', ['모서리 한 개 = 5−2 = 3개', '2면 색칠 = 3×12 = 36개'], [boxOps(lay, dims, R, { label: 3 })]),
      S('한 면도 칠해지지 않은 쌓기나무는 안쪽에 있어요. 안쪽은 한 모서리가 3개예요.', ['안쪽 = 3×3×3 = 27개'], [innerBox(lay, dims, G), hand(...lay.cp(2.5, 2.5, 2.5), '27', G, 11)], true),
      S('2면 색칠과 0면 색칠의 차를 구해요.', ['차 = 36 − 27 = 9개'], [boxOps(lay, dims, R, { label: 3 }), innerBox(lay, dims, G)])
    ],
    answerStep: { ops: [], hl: [] }
  }));
  cubeBox(85, 128, '864cm²', 6, (lay, dims) => ({
    given: ['쌓기나무 한 모서리 3cm', '정육면체 한 모서리 18cm'], ask: '색칠된 면의 넓이',
    steps: [
      S('한 모서리의 길이를 쌓기나무 한 모서리로 나누어 개수를 구해요.', ['한 모서리 = 18÷3 = 6개'], [boxOps(lay, dims, B, { label: 6 })]),
      S('2면만 칠해진 쌓기나무는 모서리마다 양 끝 2개를 뺀 가운데 쌓기나무예요. 모서리는 12개예요.', ['모서리 한 개 = 6−2 = 4개', '2면 색칠 = 4×12 = 48개'], [boxOps(lay, dims, R, { label: 4 })]),
      S('쌓기나무 한 면은 3×3이고, 칠해진 면은 쌓기나무마다 2개예요.', ['한 면 = 3×3 = 9cm²', '색칠된 면의 넓이 = 48×2×9 = 864cm²'], [boxOps(lay, dims, R, { label: 4 })])
    ],
    answerStep: { ops: [], hl: [] }
  }));

  /* ---------- 보이지 않는 쌓기나무(최소·최대) ---------- */
  /* drawn: 그림에 보이는 칸의 수, full: 같은 틀에서 가장 많이 쌓은 칸의 수 */
  const ghostCubes = (lay, full, col) => {
    const ops = [];
    full.forEach((row, r) => row.forEach((h, i) => {
      const j = lay.n - 1 - r, have = lay.hgt(i, j);
      for (let L = have + 1; L <= h; L += 1) ops.push(poly(hexOf(lay.tc(i, j, L), lay.a, lay.b, lay.H), col, 1.7, { dash: '3 2.5' }));
    }));
    return ops;
  };
  const hiddenCount = (drawn, full) => sum(full.flat()) - sum(drawn.flat());
  const hiddenItem = (num_, page, answer, drawn, full, want, o) => isoItem(num_, page, {
    answer, heights: drawn,
    build(lay, f, { svg }) {
      const pl = sidePlans(lay, svg, ['위'])[0], cells = full.flatMap((row, r) => row.map((h, i) => ({ i, j: lay.n - 1 - r, h, have: lay.hgt(i, lay.n - 1 - r) }))).filter(q => q.h);
      const seenPlan = [pl.frame(cells.filter(q => q.have)), cells.filter(q => q.have).map(q => hand(...pl.at(q.i, q.j), q.have, B, 11))];
      const morePlan = [pl.frame(cells.filter(q => q.h > q.have), () => true), cells.filter(q => q.h > q.have).map(q => { const [x, y] = pl.at(q.i, q.j); return hand(x, y, q.have ? `+${q.h - q.have}` : q.h, R, 11); })];
      if (sum(full.flat()) !== want.most || sum(drawn.flat()) !== want.least) return nope(`hidden ${num_}`);
      const extra = full.flatMap((row, r) => row.map((h, i) => h - lay.hgt(i, lay.n - 1 - r))).filter(v => v > 0);
      return {
        given: o.given, ask: o.ask,
        steps: [
          S(o.seeSay, o.seeLines, [colNotes(lay), seenPlan], true),
          S('가장 적은 경우는 보이는 쌓기나무만 쓰는 경우예요.', [`가장 적게 = ${sum(drawn.flat())}개`], [colNotes(lay), seenPlan], true),
          S(o.hideSay, [`보이지 않는 쌓기나무 = ${extra.join('+')} = ${sum(extra)}개`], [ghostCubes(lay, full, R), morePlan], true),
          S('가장 많은 경우는 보이는 쌓기나무와 보이지 않는 쌓기나무를 모두 더해요.', [`가장 많게 = ${sum(drawn.flat())}+${sum(extra)} = ${want.most}개`].concat(o.last || []), [colNotes(lay), ghostCubes(lay, full, R), seenPlan, morePlan])
        ],
        answerStep: { ops: [], hl: [] }
      };
    }
  });
  hiddenItem(62, 125, '4개', [[0, 0, 0], [0, 0, 1], [0, 2, 3]], [[1, 0, 0], [1, 2, 1], [0, 2, 3]], { least: 6, most: 10 }, {
    given: ['보이는 쌓기나무 6개'], ask: '차',
    seeSay: '보이는 쌓기나무는 기둥마다 아래까지 쌓여 있어요. 칸마다 쌓인 수를 써요.', seeLines: ['보이는 쌓기나무 = 2+3+1 = 6개'],
    hideSay: '앞 기둥에 가려 보이지 않는 뒤쪽 칸에도 쌓을 수 있어요. 점선이 그 쌓기나무예요.', last: ['차 = 10 − 6 = 4개']
  });
  hiddenItem(67, 125, '가장 적을 때 10개, 가장 많을 때 15개', [[0, 0, 0, 0], [0, 0, 0, 2], [0, 0, 0, 2], [0, 2, 2, 2]], [[0, 0, 1, 0], [0, 0, 1, 2], [1, 1, 1, 2], [0, 2, 2, 2]], { least: 10, most: 15 }, {
    given: ['2층 기둥 5개가 보여요'], ask: '가장 적을 때와 가장 많을 때',
    seeSay: '보이는 쌓기나무는 2층 기둥 5개예요. 칸마다 쌓인 수를 써요.', seeLines: ['보이는 쌓기나무 = 2×5 = 10개'],
    hideSay: '2개짜리 기둥 5개의 바로 뒤 칸에는 각각 1개까지 가려질 수 있어요. 점선이 그 쌓기나무예요.'
  });
  /* 55: 보이는 기둥은 바닥까지 채워 최소 11개 */
  isoItem(55, 124, { answer: '11개', heights: [[3, 2, 0], [2, 3, 0], [0, 1, 0]],
    build(lay) {
      const rowTop = r => lay.grid.filter(g => g.L === g.h && g.r === r).map(g => topNote(lay, g, r === 2 ? R : r === 1 ? G : B));
      return {
        given: ['오른쪽과 같이 쌓은 모양'], ask: '적어도',
        steps: [
          S('쌓기나무는 아래부터 쌓으므로 보이는 기둥은 바닥까지 채워져 있어요. 맨 앞 줄부터 세요.', ['맨 앞 줄 = 1개'], [rowTop(2)]),
          S('그 바로 뒤 줄에는 3층 기둥과 그 왼쪽의 2층 기둥이 있어요.', ['가운데 줄 = 2+3 = 5개'], [rowTop(1)]),
          S('맨 뒤 줄에는 3층 기둥과 그 오른쪽의 2층 기둥이 있어요.', ['맨 뒤 줄 = 3+2 = 5개'], [rowTop(0)]),
          S('모두 더해요.', ['적어도 = 1+5+5 = 11개'], [])
        ],
        answerStep: { ops: [], hl: [] }
      };
    } });
  /* 82: 블록 42개, 양면테이프 */
  isoItem(82, 127, { answer: '73장', heights: [[6, 4, 2, 3, 1, 1], [4, 3, 2, 2, 1, 0], [3, 2, 2, 1, 0, 0], [2, 1, 1, 0, 0, 0], [1, 0, 0, 0, 0, 0]],
    build(lay) {
      const h = lay.grid.length && [[6, 4, 2, 3, 1, 1], [4, 3, 2, 2, 1, 0], [3, 2, 2, 1, 0, 0], [2, 1, 1, 0, 0, 0], [1, 0, 0, 0, 0, 0]];
      const at = (r, c) => (r < 0 || c < 0 || r >= h.length || c >= h[0].length ? 0 : h[r][c]);
      let ud = 0, lr = 0, fb = 0;
      h.forEach((row, r) => row.forEach((v, c) => { if (!v) return; ud += v - 1; if (at(r, c + 1)) lr += Math.min(v, at(r, c + 1)); if (at(r + 1, c)) fb += Math.min(v, at(r + 1, c)); }));
      if (sum(h.flat()) !== 42 || ud !== 23 || lr !== 25 || fb !== 25) return nope(`tape ${ud} ${lr} ${fb}`);
      const upDown = lay.grid.filter(g => g.L === g.h && g.h > 1).map(g => { const vis = g.d.vis.top.n > 0; return vis ? hand(g.d.vis.top.at[0], g.d.vis.top.at[1], g.h - 1, R, 8) : null; });
      return {
        given: ['블록 42개', '맞닿는 부분마다 양면테이프 한 장'], ask: '양면테이프의 수',
        steps: [
          S('위에서 본 칸마다 쌓인 블록의 수를 써요.', ['칸마다 수 = 6, 4, 2, 3, 1, 1 …', '전체 = 17+12+8+4+1 = 42개'], colNotes(lay), true),
          S('위아래로 맞닿는 곳은 칸마다 (쌓인 개수 − 1)곳이에요. 윗면에 그 수를 써요.', ['위아래 = (6−1)+(4−1)+… = 23곳'], [upDown], true),
          S('왼쪽과 오른쪽으로 이웃한 두 칸은 더 적은 쪽만큼 맞닿아요.', ['좌우 이웃 = 25곳'], [], false),
          S('앞쪽과 뒤쪽으로 이웃한 두 칸도 더 적은 쪽만큼 맞닿아요.', ['앞뒤 이웃 = 25곳'], [], false),
          S('모두 더해요.', ['양면테이프 = 23+25+25 = 73장'], [])
        ],
        answerStep: { ops: [], hl: [] }
      };
    } });
  /* 72·81: 쌓기나무 1개를 더 쌓아 만들 수 있는 모양 */
  const addItem = (num_, page, answer, drawn, floorN, topN, total_) => {
    const n = drawn.length, m = drawn[0].length, padded = [Array(m + 2).fill(0), ...drawn.map(row => [0, ...row, 0]), Array(m + 2).fill(0)];
    isoItem(num_, page, { answer, heights: padded,
      build(lay, f, ctx) {
        const svg = ctx.svg, cells = [];
        padded.forEach((row, r) => row.forEach((h, i) => {
          if (h) return;
          const j = lay.n - 1 - r;
          if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([di, dj]) => lay.hgt(i + di, j + dj) > 0)) cells.push([i, j]);
        }));
        const tops = lay.grid.filter(g => g.L === g.h);
        if (cells.length !== floorN || tops.length !== topN) return nope(`add ${num_} ${cells.length} ${tops.length}`);
        fitView(svg, cells.flatMap(([i, j]) => [lay.cp(i, j, 0), lay.cp(i + 1, j, 0), lay.cp(i + 1, j + 1, 0), lay.cp(i, j + 1, 0)]));
        const floorOps = cells.map(([i, j], k) => [poly([lay.cp(i, j, 0), lay.cp(i + 1, j, 0), lay.cp(i + 1, j + 1, 0), lay.cp(i, j + 1, 0)], B, 1.8, { dash: '3 2.5', fill: .12 }), hand(...lay.cp(i + .5, j + .5, 0), k + 1, B, 8.5)]);
        const topOps = tops.map((g, k) => { const at = g.d.vis.top.n ? g.d.vis.top.at : g.T; return [circle(at, 8, R, 1.8), hand(at[0], at[1], floorN + k + 1, R, 8)]; });
        return {
          given: ['쌓기나무 5개로 쌓은 모양', '뒤집을 수 없고 돌려서 같은 모양은 한 가지'], ask: '새로운 모양',
          steps: [
            S('쌓기나무 1개를 바닥에 놓아 옆에 붙이는 자리를 찾아요. 점선 칸이에요.', [`바닥에 붙이는 자리 = ${floorN}곳`, `돌려서 같은 모양 없음 = ${floorN}가지`], [floorOps]),
            S('쌓기나무 위에 올리는 자리를 찾아요. 쌓기나무가 놓인 칸의 윗면이에요.', [`위에 올리는 자리 = ${topN}곳`, `돌려서 같은 모양 없음 = ${topN}가지`], [topOps]),
            S('두 경우를 더해요.', [`새로운 모양 = ${floorN}+${topN} = ${floorN + topN}가지`], [])
          ],
          answerStep: { ops: [], hl: [] }
        };
      } });
  };
  addItem(72, 126, '13가지', [[0, 0, 0], [1, 2, 1], [1, 0, 0]], 9, 4);
  addItem(81, 127, '12가지', [[0, 0, 2], [0, 1, 1], [0, 1, 0]], 8, 4);

  /* ---------- 모눈 직육면체 그림(가·나·다) ---------- */
  const wireLay = (svg, dims) => {
    const polys = [...svg.querySelectorAll('polygon')].map(p => p.getAttribute('points').trim().split(/\s+/u).map(t => t.split(',').map(Number)));
    if (polys.length < 3) return null;
    const [top, left] = polys, [nx, ny, nz] = dims;
    const L = top[0], N = top[1], Rt = top[2], hgt = left[2][1] - left[1][1];
    const ux = [(N[0] - L[0]) / nx, (N[1] - L[1]) / nx], uy = [(Rt[0] - N[0]) / ny, (Rt[1] - N[1]) / ny], uh = hgt / nz;
    if (Math.abs(ux[0] * nx - (N[0] - L[0])) > .5) return null;
    return { cp: (x, y, z) => [r1(L[0] + x * ux[0] + y * uy[0]), r1(L[1] + x * ux[1] + y * uy[1] + (nz - z) * uh)], ux, uy, uh };
  };
  const wireItem = (num_, page, answer, boxes, build) => { ORIG[`${PRE}p${page}-practice-${num_}`] = ({ question, prompt }) => {
    const svgs = [...prompt.querySelectorAll('svg')];
    if (svgs.length !== boxes.length || !answerIs(question, answer)) return nope(`wire ${num_}`);
    const lays = svgs.map((svg, k) => wireLay(svg, boxes[k]));
    if (lays.some(l => !l)) return nope(`wire ${num_} lay`);
    targets(prompt, svgs);
    return build(lays);
  }; };
  const on = k => (k ? k : undefined);
  wireItem(92, 129, '가 40개, 나 36개, 다 40개', [[7, 6, 3], [4, 3, 8], [9, 2, 5]], lays => {
    const names = ['가', '나', '다'], dims = [[7, 6, 3], [4, 3, 8], [9, 2, 5]], val = d => (d[0] - 2) * 4 + (d[1] - 2) * 4 + (d[2] - 2) * 4;
    if (dims.map(val).join() !== '40,36,40') return nope('wire 92 val');
    const ops = k => boxOps(lays[k], dims[k], [B, G, R][k], { label: len => len - 2, on: on(k), inwardRight: k === 0 });
    return {
      given: ['쌓기나무로 쌓은 직육면체 가, 나, 다', '바닥 면을 포함한 모든 면에 색칠'], ask: '색칠된 면이 2개',
      steps: [
        S('색칠된 면이 2개인 쌓기나무는 모서리에 놓이고 꼭짓점이 아닌 것이에요. 가의 모서리마다 양 끝 2개를 빼요.', ['가 가로·세로·높이 = 7, 6, 3개', `가 = (7−2)×4 + (6−2)×4 + (3−2)×4 = 40개`], [ops(0)]),
        S('나도 모서리마다 양 끝 2개를 빼요. 같은 길이의 모서리는 4개씩이에요.', ['나 가로·세로·높이 = 4, 3, 8개', `나 = (4−2)×4 + (3−2)×4 + (8−2)×4 = 36개`], [ops(1)]),
        S('다도 같은 방법으로 세요.', ['다 가로·세로·높이 = 9, 2, 5개', `다 = (9−2)×4 + (2−2)×4 + (5−2)×4 = 40개`], [ops(2)])
      ],
      answerStep: { ops: [], hl: [] }
    };
  });
  wireItem(93, 129, '가가 4개 더 많습니다.', [[4, 6, 5], [3, 6, 7]], lays => {
    const dims = [[4, 6, 5], [3, 6, 7]], inner = d => (d[0] - 2) * (d[1] - 2) * (d[2] - 2);
    if (inner(dims[0]) !== 24 || inner(dims[1]) !== 20) return nope('wire 93 val');
    const ops = k => [innerBox(lays[k], dims[k], [G, R][k], on(k)), hand(...lays[k].cp(dims[k][0] / 2, dims[k][1] / 2, dims[k][2] / 2), inner(dims[k]), [G, R][k], 11, on(k))];
    return {
      given: ['쌓기나무로 쌓은 직육면체 가, 나', '바닥 면을 포함한 모든 면에 색칠'], ask: '색칠되지 않은',
      steps: [
        S('색칠되지 않은 쌓기나무는 겉에 드러나지 않은 안쪽 쌓기나무예요. 가는 가로·세로·높이에서 각각 2개씩 빼요.', ['가 = 4, 6, 5개 → 2, 4, 3개', '가 안쪽 = (4−2)×(6−2)×(5−2) = 24개'], [ops(0)]),
        S('나도 같은 방법으로 안쪽을 세요.', ['나 = 3, 6, 7개 → 1, 4, 5개', '나 안쪽 = (3−2)×(6−2)×(7−2) = 20개'], [ops(1)]),
        S('두 수를 비교해요.', ['차 = 24 − 20 = 4개', '가가 4개 더 많아요'], [ops(0), ops(1)])
      ],
      answerStep: { ops: [], hl: [] }
    };
  });

  /* ---------- 위에서 본 모양: 겉면 세기 ---------- */
  const topValues = svg => {
    const g = flatGrid(svg);
    if (!g) return null;
    const vals = new Map();
    [...svg.querySelectorAll('text')].forEach(t => {
      const x = num(t, 'x'), y = num(t, 'y'), c = Math.floor((x - g.ox) / g.w), r = Math.floor((y - 8 - g.oy) / g.w), v = parseInt(t.textContent, 10);
      if (Number.isFinite(v)) vals.set(`${r},${c}`, v);
    });
    if (vals.size !== g.cells.length) return null;
    return { g, h: (r, c) => vals.get(`${r},${c}`) || 0 };
  };
  const faceCounts = (tv, r, c) => {
    const h = tv.h(r, c), out = [];
    for (let L = 1; L <= h; L += 1) {
      out.push((L === 1 ? 1 : 0) + (L === h ? 1 : 0) + [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => tv.h(r + a, c + b) < L).length);
    }
    return out;
  };
  const topItem = (num_, page, answer, build) => { ORIG[`${PRE}p${page}-practice-${num_}`] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg');
    if (!svg || !answerIs(question, answer)) return nope(`top ${num_}`);
    const tv = topValues(svg);
    if (!tv) return nope(`top ${num_} grid`);
    targets(prompt, [svg]);
    return build(tv, svg);
  }; };
  /* 위에서 본 칸 그림을 같은 모양으로 아래 빈 곳에 크게 다시 그려 숫자를 쓴다 */
  const miniBelow = (svg, tv, cell, tag) => {
    const cells = tv.g.cells, r0 = Math.min(...cells.map(q => q.r)), c0 = Math.min(...cells.map(q => q.c));
    const nr = Math.max(...cells.map(q => q.r)) - r0 + 1, nc = Math.max(...cells.map(q => q.c)) - c0 + 1, vb = vb0(svg);
    const x0 = vb.x + (vb.width - nc * cell) / 2, y0 = vb.y + vb.height + 26;
    fitView(svg, [[x0, y0 - 20], [x0 + nc * cell, y0 + nr * cell + 4]], 4);
    const at = (r, c) => ({ x: x0 + (c - c0) * cell, y: y0 + (r - r0) * cell, cx: x0 + (c - c0 + .5) * cell, cy: y0 + (r - r0 + .5) * cell });
    const frame = [cells.map(q => { const a = at(q.r, q.c); return path(`M${r1(a.x)} ${r1(a.y)}H${r1(a.x + cell)}V${r1(a.y + cell)}H${r1(a.x)}Z`, INK, 1.5); }), hand(x0 + nc * cell / 2, y0 - 10, tag, INK, 10)];
    return { at, frame };
  };
  topItem(98, 130, '768cm²', (tv, svg) => {
    const g = tv.g, cells = g.cells.map(q => [q.r, q.c]);
    const side = cells.map(([r, c]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].reduce((a, [x, y]) => a + Math.max(0, tv.h(r, c) - tv.h(r + x, c + y)), 0));
    if (cells.length !== 6 || sum(side) !== 36 || 2 * 6 + 36 !== 48) return nope('top 98 val');
    const m = miniBelow(svg, tv, 30, '칸마다 센 면의 수');
    const put = (vals, col) => cells.map(([r, c], k) => { const a = m.at(r, c); return hand(a.cx, a.cy, vals[k], col, 12); });
    return {
      given: ['쌓기나무 한 모서리 4cm', '바닥에 닿는 면도 칠함'], ask: '페인트를 칠한 면의 넓이',
      steps: [
        S('쌓기나무가 놓인 칸은 6칸이에요. 위에서 본 면과 바닥에 닿는 면은 칸마다 1개씩이에요.', ['위에서 본 면 = 6개', '바닥에 닿는 면 = 6개'], [m.frame, put(cells.map(() => 1), B)], true),
        S('옆면은 칸마다 이웃한 칸보다 더 높은 만큼 드러나요. 칸마다 드러난 옆면의 수를 아래 칸에 써요.', ['옆면 = ' + side.join('+') + ' = 36개'], [m.frame, put(side, R)], true),
        S('칠한 면의 수에 한 면의 넓이를 곱해요.', ['칠한 면 = 6+6+36 = 48개', '한 면의 넓이 = 4×4 = 16cm²', '칠한 넓이 = 48×16 = 768cm²'], [m.frame, put(side, R)])
      ],
      answerStep: { ops: [], hl: [] }
    };
  });
  topItem(109, 131, '2개', (tv, svg) => {
    const g = tv.g, cells = g.cells.map(q => [q.r, q.c]), all = cells.map(([r, c]) => faceCounts(tv, r, c));
    const freq = {};
    all.flat().forEach(f => { freq[f] = (freq[f] || 0) + 1; });
    if (sum(all.map(a => a.length)) !== 11 || freq[3] !== 2 || freq[4] !== 5 || freq[5] !== 4) return nope(`top 109 ${JSON.stringify(freq)}`);
    const m = miniBelow(svg, tv, 44, '칠한 면의 수(아래층부터)');
    const marks = cells.flatMap(([r, c], k) => all[k].map((f, L) => {
      const a = m.at(r, c), n = all[k].length, x = a.cx + (L - (n - 1) / 2) * 14;
      return [hand(x, a.cy, f, f === 3 ? R : B, 10.5), f === 3 ? circle([x, a.cy - 1.5], 7.2, R, 1.7) : null];
    }));
    return {
      given: ['칸의 수 = 쌓은 쌓기나무 수', '바닥에 닿는 면도 칠함'], ask: '색칠된 면의 수가 3개',
      steps: [
        S('쌓기나무를 아래층부터 하나씩 보며 드러난 면의 수를 아래 칸에 왼쪽부터 써요.', ['칠한 면의 수를 칸마다 써요'], [m.frame, marks], true),
        S('칠한 면이 3개인 쌓기나무를 찾아요.', ['3개 = 2개', '4개 = 5개, 5개 = 4개'], [m.frame, marks]),
        S('칠한 면이 3개인 쌓기나무를 세어요.', ['색칠된 면이 3개 = 2개'], [m.frame, marks])
      ],
      answerStep: { ops: [], hl: [] }
    };
  });
  /* 96: 한 줄로 놓은 모양 */
  ORIG[`${PRE}p129-practice-96`] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg');
    if (!svg || !answerIs(question, '4개')) return nope('96');
    const fronts = [...svg.querySelectorAll('polygon')].map(p => p.getAttribute('points').trim().split(/\s+/u).map(t => t.split(',').map(Number)))
      .filter(q => q.length === 4 && Math.abs(q[0][1] - q[1][1]) < .01 && Math.abs(q[1][0] - q[0][0] - 30) < .01 && Math.abs(q[2][1] - q[1][1] - 30) < .01);
    if (fronts.length !== 12) return nope('96 count');
    const cols = {};
    fronts.forEach(q => { const c = Math.round((q[0][0] - 6) / 30), L = Math.round((105.6 - q[2][1]) / 30) + 1; (cols[c] = cols[c] || []).push({ L, x: q[0][0], y: q[0][1] }); });
    const hs = Object.keys(cols).sort((a, b) => a - b).map(c => cols[c].length);
    if (hs.join() !== '1,2,3,3,2,1') return nope(`96 ${hs}`);
    targets(prompt, [svg]);
    const faces = (c, L) => 2 + (L === 1 ? 1 : 0) + (L === hs[c] ? 1 : 0) + ((hs[c - 1] || 0) < L ? 1 : 0) + ((hs[c + 1] || 0) < L ? 1 : 0);
    const mark = (only3) => Object.keys(cols).flatMap(c => cols[c].map(q => {
      const f = faces(+c, q.L);
      if (only3 && f !== 3) return null;
      return [hand(q.x + 15, q.y + 21, f, f === 3 ? R : B, 8), f === 3 ? poly([[q.x + 3, q.y + 3], [q.x + 27, q.y + 3], [q.x + 27, q.y + 27], [q.x + 3, q.y + 27]], R, 2) : null];
    }));
    const n3 = Object.keys(cols).flatMap(c => cols[c].filter(q => faces(+c, q.L) === 3)).length;
    if (n3 !== 4) return nope('96 n3');
    return {
      given: ['쌓기나무 12개', '바닥 면을 포함한 겉면에 색칠'], ask: '색칠된 면의 수가 3개',
      steps: [
        S('한 줄로 놓았으므로 모든 쌓기나무의 앞면과 뒷면은 칠해져요. 나머지 4면 중 드러난 면의 수를 더해 쌓기나무마다 써요.', ['칠한 면 = 앞, 뒤 + 위, 바닥, 왼쪽, 오른쪽 중 드러난 면'], [mark(false)], true),
        S('칠한 면이 3개인 쌓기나무에 표시해요. 1층 가운데 4개예요.', ['3개 = 1층 가운데 4개'], [mark(false)]),
      ],
      answerStep: { ops: [], hl: [] }
    };
  };
  /* 73: 자른 평면이 지나는 어두운 쌓기나무 */
  ORIG[`${PRE}p126-practice-73`] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg');
    if (!svg || !answerIs(question, '15개')) return nope('73');
    const P = (u, v) => [34 + 25.98 * u, 105 + 15 * u + 30 * v];
    const cell = (u, v) => [P(u, v), P(u + 1, v), P(u + 1, v + 1), P(u, v + 1)];
    const cut = [[1, 0], [1, 1], [2, 1], [2, 2], [3, 2], [3, 3], [0, 0], [4, 3]];
    const dark = new Set(['0,1', '1,1', '1,2', '1,3', '2,3', '3,0', '3,1', '3,2', '3,3']);
    const darkCut = cut.filter(q => dark.has(q.join()));
    const lefts = [...svg.querySelectorAll('polygon')].filter(p => (p.getAttribute('style') || '').includes('fill')).length;
    if (darkCut.length !== 3) return nope('73 dark');
    targets(prompt, [svg]);
    const diag = line(P(0, 0), P(5, 4), R, 3);
    return {
      given: ['점 나와 다를 지나는 평면', '앞(왼쪽 면) 가로 5개, 높이 4개, 뒤로 5줄'], ask: '잘린 면이 있는 어두운 쌓기나무',
      steps: [
        S('왼쪽 면에서 나와 다를 이은 선이 지나는 쌓기나무를 찾아요. 8개의 쌓기나무를 지나요.', ['선이 지나는 쌓기나무 = 8개'], [diag, cut.map(q => poly(cell(...q), B, 1.8, { fill: .1 }))], true),
        S('그중 어두운 색 쌓기나무에 표시해요.', ['어두운 색 = 3개'], [diag, darkCut.map((q, k) => [poly(cell(...q), R, 2.4, { fill: .25 }), hand(...P(q[0] + .5, q[1] + .5), k + 1, R, 10)])], true),
        S('자르는 평면은 뒤로 한 줄 갈 때마다 같은 모양으로 쌓기나무를 잘라요. 뒤로 5줄이에요.', ['한 줄 = 3개', '5줄 = 3×5 = 15개'], [diag, darkCut.map(q => poly(cell(...q), R, 2.4, { fill: .25 })), darkCut.map((q, k) => hand(...P(q[0] + .5, q[1] + .5), k + 1, R, 10)), hand(280, 44, '5개씩', R, 16)])
      ],
      answerStep: { ops: [], hl: [] }
    };
  };
})(window);
