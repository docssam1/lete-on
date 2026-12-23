/* 원문 전용 판서: 4-1 4단원(일품·실력) 무늬·조각 고르기와 세기 — 책에서 푸는 것처럼 아닌 것에 ×, 남은(맞는) 것에 ○ (2026-12-08 사용자 지시).
   어느 것이 맞는지는 그림의 도형 좌표로 계산하고, 계산이 저장된 답과 다르면 만들지 않는다.
   (직사각형 만들기 문항의 배치만 답 그림에서 읽고, 조각 모양과 맞는지 확인한다.) */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const { st, G, R } = root.AdvisorBoardKit;
  const K = root.AdvisorMoveKit;
  const n1 = v => Math.round(v * 10) / 10;

  /* ---- 공통 ---- */
  const fail = (what, detail) => { console.warn('advisor board spec:', what, JSON.stringify(detail)); return null; };
  const spec = (ask, given, steps) => ({ ask, given, steps, answerStep: { ops: [], hl: [] } });
  const numberOf = q => Number((String(q.answer).match(/\d+/) || [])[0]);
  const figs = prompt => [...prompt.querySelectorAll('svg')].filter(s => !s.classList.contains('ad-question-marks') && !s.hasAttribute('data-movekit-pad'));
  /* 표시는 차례(0.45초씩)대로 그려지므로 ×표 하나는 획 하나로 묶는다 */
  const cross = (on, [x, y], r, w) => [K.path(on, `M${n1(x - r)} ${n1(y - r)}L${n1(x + r)} ${n1(y + r)}M${n1(x + r)} ${n1(y - r)}L${n1(x - r)} ${n1(y + r)}`, R, { w: w || 2.2 })];
  /* 베껴 그리는 바탕 그림은 모양이 같은 선끼리 한 번에 그린다 */
  const bundle = ops => {
    const seen = new Map();
    return ops.reduce((out, op) => {
      if (op.k !== 'p') return out.concat(op);
      const key = [op.on, op.col, op.fill || 0, op.w, op.dash].join('|'), same = seen.get(key);
      if (same) { same.d += op.d; return out; }
      const copy = Object.assign({}, op); seen.set(key, copy); return out.concat(copy);
    }, []);
  };
  const ring = (on, c, r, w) => K.circle(on, c, r, G, { w: w || 2.4 });
  const say = (on, c, s, col, size) => K.label(on, c, s, col || 'ink', size || 8);
  const pathD = (pts, closed) => pts.map((p, i) => `${i ? 'L' : 'M'}${n1(p[0])} ${n1(p[1])}`).join('') + (closed ? 'Z' : '');
  const rectD = (x, y, w, h) => pathD([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true);
  const withOpts = (step, opts) => Object.assign(step, { opts });
  /* 지문 아래 판서 그림판: 작은 글씨가 읽히도록 화면에서 키운다 */
  const widePad = (prompt, w, h) => { const svg = K.pad(prompt, w, h); svg.style.width = `min(${Math.round(w * 1.45)}px,100%)`; return svg; };

  /* ---- 그림 읽기: 도형을 viewBox 좌표의 점들로 바꾼다 ---- */
  const inherited = (el, name) => {
    for (let n = el; n && n.getAttribute; n = n.parentNode) {
      const v = (n.style && n.style.getPropertyValue(name)) || n.getAttribute(name);
      if (v) return v;
      if (n.tagName === 'svg') break;
    }
    return '';
  };
  const painted = v => !!v && !/^(none|transparent|#fff|#ffffff|white|rgb\(255, 255, 255\))$/i.test(v);
  function matrixOf(el, svg) {
    const chain = [];
    for (let n = el; n && n !== svg; n = n.parentNode) chain.unshift(n);
    return chain.reduce((m, n) => { const t = n.transform && n.transform.baseVal.consolidate(); return t ? m.multiply(t.matrix) : m; }, svg.createSVGMatrix());
  }
  function itemsOf(svg) {
    return [...svg.querySelectorAll('rect,circle,ellipse,path,line,polygon,polyline')].filter(el => !el.closest('.ad-layer')).map(el => {
      const m = matrixOf(el, svg), scale = Math.hypot(m.a, m.b) || 1, len = el.getTotalLength();
      const count = Math.max(12, Math.min(1600, Math.ceil(len * scale / .6)));
      const pts = Array.from({ length: count + 1 }, (_, i) => { const p = el.getPointAtLength(len * i / count).matrixTransform(m); return [p.x, p.y]; });
      const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
      const x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y;
      return { el, svg, m, tag: el.tagName, fill: inherited(el, 'fill') || '#000', pts, x, y, w, h, c: [x + w / 2, y + h / 2] };
    });
  }
  const union = list => {
    const x = Math.min(...list.map(i => i.x)), y = Math.min(...list.map(i => i.y));
    return [x, y, Math.max(...list.map(i => i.x + i.w)) - x, Math.max(...list.map(i => i.y + i.h)) - y];
  };
  const inBox = ([x, y, w, h], p, pad = 0) => p[0] >= x - pad && p[0] <= x + w + pad && p[1] >= y - pad && p[1] <= y + h + pad;
  const centre = ([x, y, w, h]) => [x + w / 2, y + h / 2];
  const squareAround = (box, k = 1.15) => { const s = Math.max(box[2], box[3]) * k, c = centre(box); return [c[0] - s / 2, c[1] - s / 2, s, s]; };
  const textsOf = svg => [...svg.querySelectorAll('text')].filter(t => !t.closest('.ad-layer')).map(t => ({ s: t.textContent.trim(), c: [+t.getAttribute('x'), +t.getAttribute('y') - (t.getAttribute('dominant-baseline') ? 0 : (+t.getAttribute('font-size') || 12) * .35)] }));

  /* ---- 두 칸의 모양이 어떤 이동으로 같아지는가 ---- */
  const ROT = ['id', 'r90', 'r180', 'r270'], FLIP = ['fh', 'fv', 'd1', 'd2'], ALL = [...ROT, ...FLIP];
  const apply = (code, [u, v]) => { const m = K.M[code]; return [m[0] * u + m[1] * v + 0, m[2] * u + m[3] * v + 0]; };
  function signature(items, box) {
    const [cx, cy] = centre(box), hw = box[2] / 2, hh = box[3] / 2, N = 40, lines = [];
    const near = items.filter(i => i.x <= box[0] + box[2] && i.x + i.w >= box[0] && i.y <= box[1] + box[3] && i.y + i.h >= box[1]);
    near.forEach(i => i.pts.forEach(p => { const u = (p[0] - cx) / hw, v = (p[1] - cy) / hh; if (Math.abs(u) <= .9 && Math.abs(v) <= .9) lines.push([u, v]); }));
    const solid = near.filter(i => i.fill !== 'none' && i.w > 0 && i.h > 0).map(i => ({ i, inv: i.m.inverse() }));
    const pt = near.length ? near[0].svg.createSVGPoint() : null, raster = new Uint8Array(N * N);
    for (let r = 0; r < N; r += 1) for (let c = 0; c < N; c += 1) {
      const x = cx + hw * ((2 * c + 1) / N - 1), y = cy + hh * ((2 * r + 1) / N - 1);
      solid.forEach(({ i, inv }) => {
        if (x < i.x || x > i.x + i.w || y < i.y || y > i.y + i.h) return;
        pt.x = x; pt.y = y;
        if (i.el.isPointInFill(pt.matrixTransform(inv))) raster[r * N + c] = painted(i.fill) ? 1 : 0;
      });
    }
    return { lines, raster, N };
  }
  const TOL = .09;
  function covered(a, b) {
    const map = new Map(), key = (u, v) => `${Math.floor(u / TOL)},${Math.floor(v / TOL)}`;
    b.forEach(p => { const k = key(p[0], p[1]); if (!map.has(k)) map.set(k, []); map.get(k).push(p); });
    let miss = 0;
    a.forEach(([u, v]) => {
      for (let i = -1; i <= 1; i += 1) for (let j = -1; j <= 1; j += 1) if ((map.get(key(u + i * TOL, v + j * TOL)) || []).some(q => Math.hypot(q[0] - u, q[1] - v) <= TOL)) return;
      miss += 1;
    });
    return miss <= a.length * .006;
  }
  function same(a, b, code) {
    const N = a.N, turnedRaster = new Uint8Array(N * N);
    for (let r = 0; r < N; r += 1) for (let c = 0; c < N; c += 1) {
      const [u, v] = apply(code, [(2 * c + 1) / N - 1, (2 * r + 1) / N - 1]);
      turnedRaster[Math.round(((v + 1) * N - 1) / 2) * N + Math.round(((u + 1) * N - 1) / 2)] = a.raster[r * N + c];
    }
    /* 선 굵기만큼(한 칸) 어긋난 것은 같은 색으로 본다 */
    const stray = (p, q) => {
      let count = 0;
      for (let r = 0; r < N; r += 1) for (let c = 0; c < N; c += 1) {
        const v = p[r * N + c];
        let hit = false;
        for (let i = -1; i <= 1 && !hit; i += 1) for (let j = -1; j <= 1 && !hit; j += 1) if (r + i >= 0 && r + i < N && c + j >= 0 && c + j < N && q[(r + i) * N + c + j] === v) hit = true;
        if (!hit) count += 1;
      }
      return count;
    };
    if (stray(turnedRaster, b.raster) > 6 || stray(b.raster, turnedRaster) > 6) return false;
    const moved = a.lines.map(p => apply(code, p));
    return covered(moved, b.lines) && covered(b.lines, moved);
  }
  const codesBetween = (a, b) => ALL.filter(code => same(a, b, code));   // code(a) === b
  const turned = codes => codes.some(c => ROT.includes(c));

  /* 모양을 다른 자리에 옮겨 그리기(판서용 작은 그림) */
  function copyShape(on, items, from, code, to, o = {}) {
    const [cx, cy] = centre(from), [tx, ty] = centre(to);
    return items.map(i => {
      const pts = i.pts.map(p => { const [u, v] = apply(code, [(p[0] - cx) / (from[2] / 2), (p[1] - cy) / (from[3] / 2)]); return [tx + u * to[2] / 2, ty + v * to[3] / 2]; });
      const gaps = i.pts.slice(1).map((p, k) => Math.hypot(p[0] - i.pts[k][0], p[1] - i.pts[k][1])).sort((x, y) => x - y), step = gaps[Math.floor(gaps.length / 2)];
      const d = pts.map((p, k) => `${!k || Math.hypot(i.pts[k][0] - i.pts[k - 1][0], i.pts[k][1] - i.pts[k - 1][1]) > step * 2.5 + .5 ? 'M' : 'L'}${n1(p[0])} ${n1(p[1])}`).join('');
      return K.path(on, d, o.col || 'ink', { w: o.w || 1.4, fill: painted(i.fill) ? (o.fill || .55) : 0 });
    });
  }
  /* 처음 모양을 0°·90°·180°·270° 돌린 네 가지를 지문 아래에 그려 둔다 */
  function turnStrip(prompt, svg, items, box) {
    const pad = widePad(prompt, 300, 66), on = K.targets(prompt, [svg, pad]);
    const names = ['처음', '90°', '180°', '270°'];
    const ops = ROT.flatMap((code, k) => {
      const to = [24 + k * 72, 4, 36, 36];
      return [K.path(on(pad), rectD(...to), 'blue', { w: .9, dash: '3 2' }), ...copyShape(on(pad), items, box, code, to, { col: 'blue' }), say(on(pad), [to[0] + 18, 53], names[k], 'blue', 7)];
    });
    return { ops: bundle(ops), on: on(svg) };
  }

  /* ============ 1. 돌려서 만든 모양 세기 ============ */
  function countTurnedSpec({ on, cells, rotated, question, ask, given, rule, ruleEq, ruleOps, xr, or }) {
    const stay = cells.filter((_, k) => rotated[k]), drop = cells.filter((_, k) => !rotated[k]);
    if (stay.length !== numberOf(question) || !drop.length) return fail('count', { stay: stay.length, drop: drop.length, answer: question.answer });
    return spec(ask, given, [
      st(rule, ruleEq, ruleOps || [], ['돌려서'], '처음과 같은 모양도 한 바퀴(360°) 돌린 것으로 세요'),
      st('돌려서는 만들 수 없는 모양(뒤집은 모양)에 ×표 해요.', `뒤집은 모양 ${drop.length}개에 ×표`, drop.flatMap(c => cross(on, c, xr, 2)), [], ''),
      st('남은 모양에 ○표 하고 세어요.', `○표를 세면 ${stay.length}개`, stay.map(c => ring(on, c, or, 2.2)), [], '')
    ]);
  }
  /* 겹치는 도형끼리 묶어 글자 한 개씩 */
  function glyphs(items) {
    const groups = [];
    items.forEach(i => {
      const g = groups.find(list => inBox(union(list), i.c, 2));
      if (g) g.push(i); else groups.push([i]);
    });
    return groups.map(list => ({ list, box: union(list) }));
  }
  const gTurned = ({ svg, question, prompt }) => {
    const list = figs(prompt), main = list[list.length - 1], ref = itemsOf(svg), refSig = signature(ref, squareAround(union(ref)));
    const on = K.targets(prompt, [main])(main), cells = glyphs(itemsOf(main));
    const kinds = cells.map(g => codesBetween(refSig, signature(g.list, squareAround(g.box))));
    if (cells.length !== 24 || kinds.some(k => k.length !== 1)) return fail('G shape', { n: cells.length, kinds });
    const size = cells[0].box[2];
    return countTurnedSpec({ on, cells: cells.map(g => centre(g.box)), rotated: kinds.map(turned), question, ask: '돌려서 만든 모양의 수', given: ['처음 모양: G 모양'], rule: '돌리면 선분과 열린 곳의 순서가 그대로예요. 처음 모양은 선분이 오른쪽일 때 바로 위가 열려 있어요.', ruleEq: '선분을 오른쪽에 놓았을 때 위가 열림 = 돌린 모양', xr: size * .3, or: size * .72 });
  };
  ORIG['4-1s-u4-practice-31-original'] = ORIG['4-1i-u4-p59-mission-7'] = gTurned;

  ORIG['4-1i-u4-p58-example-3-4'] = ({ svg, question, prompt }) => {
    const on = K.targets(prompt, [svg])(svg), all = itemsOf(svg), tiles = all.filter(i => i.tag === 'rect');
    const Z = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    const edges = pts => pts.slice(1).map((p, k) => [pts[k], p].map(String).sort().join('|')).sort().join(';');
    const turnedKeys = ROT.map(code => edges(Z.map(p => apply(code, p))));
    const kinds = tiles.map(t => {
      const letter = all.find(i => i.tag === 'path' && inBox([t.x, t.y, t.w, t.h], i.c));
      const nums = letter.el.getAttribute('d').match(/-?\d+(?:\.\d+)?/g).map(Number), pts = [0, 1, 2, 3].map(k => [nums[2 * k], nums[2 * k + 1]]);
      return turnedKeys.includes(edges(pts.map(p => [Math.sign(p[0] - letter.c[0]), Math.sign(p[1] - letter.c[1])])));
    });
    return countTurnedSpec({ on, cells: tiles.map(t => t.c), rotated: kinds, question, ask: '돌려서 만든 모양의 수', given: ['처음 모양: Z'], rule: 'Z를 90°씩 돌리면 Z 모양과 N 모양, 이 두 가지만 나와요.', ruleEq: '돌린 모양: Z, N 뿐', xr: 10, or: 15 });
  };

  ORIG['4-1i-u4-p144-practice-51'] = ({ svg, question, prompt }) => {
    const groups = [...svg.querySelectorAll('g')].filter(g => !g.closest('.ad-layer'));
    if (groups.length !== 24) return fail('J count', groups.length);
    const items = itemsOf(svg), cells = groups.map(g => { const m = g.transform.baseVal.consolidate().matrix; return { c: [m.e, m.f], det: m.a * m.d - m.b * m.c, item: items.find(i => i.el.parentNode === g) }; });
    const first = cells[0].item, box = squareAround([first.x, first.y, first.w, first.h]);
    const { ops, on } = turnStrip(prompt, svg, [first], box);
    return countTurnedSpec({ on, cells: cells.map(c => c.c), rotated: cells.map(c => c.det > 0), question, ask: '돌리기로 만들 수 있는 모양의 수', given: ['처음 모양: J'], rule: 'J를 90°씩 돌린 네 가지를 먼저 그려 봐요. 이 네 가지만 돌린 모양이에요.', ruleEq: '처음, 90°, 180°, 270° 돌린 모양', ruleOps: ops, xr: 11, or: 20 });
  };

  ORIG['4-1i-u4-p144-practice-50'] = ({ svg, question, prompt }) => {
    const list = figs(prompt), main = list[list.length - 1];
    const refItems = itemsOf(svg).filter(i => painted(i.fill)), refBox = [1, 1, 22, 22], refSig = signature(refItems, refBox);
    const shapes = itemsOf(main).filter(i => painted(i.fill));
    const boxes = [0, 1, 2, 3].flatMap(r => [0, 1, 2, 3, 4, 5].map(c => [4 + c * 40, 4 + r * 40, 40, 40]));
    const kinds = boxes.map(b => codesBetween(refSig, signature(shapes.filter(i => inBox(b, i.c)), b)));
    const { ops, on } = turnStrip(prompt, main, refItems, refBox);
    return countTurnedSpec({ on, cells: boxes.map(centre), rotated: kinds.map(turned), question, ask: '돌려서 만든 모양의 수', given: ['처음 모양: 네 칸 모양'], rule: '처음 모양을 90°씩 돌린 네 가지를 먼저 그려 봐요. 삼각형이 가리키는 방향도 함께 돌아가요.', ruleEq: '처음, 90°, 180°, 270° 돌린 모양', ruleOps: ops, xr: 12, or: 19 });
  };

  /* ============ 2. 거꾸로 움직여 방향 찾아 세기 ============ */
  const DIR = [[[0, -1], '위'], [[1, 0], '오른쪽'], [[0, 1], '아래'], [[-1, 0], '왼쪽']];
  const dirName = v => DIR.reduce((best, d) => (d[0][0] * v[0] + d[0][1] * v[1] > best[0][0] * v[0] + best[0][1] * v[1] ? d : best), DIR[0])[1];
  const vecOf = name => DIR.find(d => d[1] === name)[0];
  const toward = name => (name === '왼쪽' || name === '오른쪽' ? name : `${name}쪽`);
  function directionSpec({ svg, question, prompt, cells, final, finalWord, what, xr, or }) {
    const on = K.targets(prompt, [svg])(svg), moves = K.parseMoves(K.textOf(prompt));
    if (moves.length !== 3) return fail('moves', moves);
    /* 마지막 방향에서 거꾸로 되돌려 처음 방향을 구한다 */
    let v = vecOf(final);
    const trail = [toward(final)];
    [...moves].reverse().forEach(m => { v = apply(K.inverse(K.codeOf(m)), v); trail.push(toward(dirName(v))); });
    const start = dirName(v), stay = cells.filter(c => c.dir === start), drop = cells.filter(c => c.dir !== start);
    if (stay.length !== numberOf(question)) return fail('direction', { start, stay: stay.length, answer: question.answer });
    return spec(`${finalWord} 되는 것의 수`, ['세 번 움직이기'], [
      st(`거꾸로 생각해요. 마지막에 ${what}이 ${toward(final)}을 향해야 하니까 반대 순서로 되돌려요.`, trail.join(' → '), [], [], '마지막 이동부터 거꾸로 움직여요'),
      st(`처음에 ${what}이 ${toward(start)}을 향해야 해요. 다른 쪽을 향한 것에 ×표 해요.`, `${toward(start)}이 아닌 것에 ×표`, drop.flatMap(c => cross(on, c.c, xr, 1.8)), [], ''),
      st('남은 것에 ○표 하고 세어요.', `○표를 세면 ${stay.length}개`, stay.map(c => ring(on, c.c, or, 2.4)), [], '')
    ]);
  }
  ORIG['4-1i-u4-p59-mission-6'] = ({ svg, question, prompt }) => {
    const all = itemsOf(svg), tiles = all.filter(i => i.tag === 'rect');
    const cells = tiles.map(t => {
      const inside = all.filter(i => i !== t && inBox([t.x, t.y, t.w, t.h], i.c)), dots = inside.filter(i => i.tag === 'circle'), stem = inside.find(i => i.tag === 'path');
      const hub = [0, 1].map(k => dots.reduce((a, d) => a + d.c[k], 0) / dots.length);
      return { c: t.c, dir: dirName([stem.c[0] - hub[0], stem.c[1] - hub[1]]) };
    });
    return directionSpec({ svg, question, prompt, cells, final: '아래', finalWord: '♣ 모양이', what: '♣의 자루 끝', xr: 8, or: 13.5 });
  };
  ORIG['4-1i-u4-p145-practice-63'] = ({ svg, question, prompt }) => {
    const cells = itemsOf(svg).filter(i => /rotate/.test(i.el.getAttribute('transform') || '')).map(i => ({ c: [i.m.e, i.m.f], dir: dirName([-i.m.c, -i.m.d]) }));
    return directionSpec({ svg, question, prompt, cells, final: '위', finalWord: '♠가', what: '♠의 뾰족한 끝', xr: 8, or: 13.5 });
  };
  ORIG['4-1i-u4-p146-practice-66'] = ({ svg, question, prompt }) => {
    const cells = itemsOf(svg).filter(i => painted(i.fill)).map(i => {
      const n = i.el.getAttribute('d').match(/-?\d+(?:\.\d+)?/g).map(Number), p = k => [n[2 * k], n[2 * k + 1]];
      const tip = p(3), tail = [(p(0)[0] + p(6)[0]) / 2, (p(0)[1] + p(6)[1]) / 2];
      return { c: i.c, dir: dirName([tip[0] - tail[0], tip[1] - tail[1]]) };
    });
    return directionSpec({ svg, question, prompt, cells, final: '아래', finalWord: '아래쪽 화살표가', what: '화살표 끝', xr: 11, or: 17 });
  };

  /* ============ 3. 보기 다섯 개 중 모양 고르기 (실력 51, 52) ============ */
  const NUMS = ['①', '②', '③', '④', '⑤'];
  function fiveOptions(svg) {
    const all = itemsOf(svg), boxes = all.filter(i => i.tag === 'rect' && Math.round(i.w) === 62 && Math.round(i.h) === 62);
    const labels = textsOf(svg);
    return boxes.map((b, k) => {
      const box = [b.x, b.y, b.w, b.h];
      const sig = signature(all.filter(i => inBox(box, i.c, 1)), box);
      return { key: NUMS[k], box, label: labels[k].c, keeps: codesBetween(sig, sig) };
    });
  }
  ORIG['4-1s-u4-practice-51-original'] = ({ svg, question, prompt }) => {
    const on = K.targets(prompt, [svg])(svg), list = fiveOptions(svg), good = list.filter(o => o.keeps.length === 8);
    if (list.length !== 5 || good.length !== 1 || good[0].key !== String(question.answer).trim()) return fail('51', list.map(o => [o.key, o.keeps]));
    const flipOut = list.filter(o => !o.keeps.includes('fh') || !o.keeps.includes('fv'));
    const turnOut = list.filter(o => o !== good[0] && !flipOut.includes(o));
    const why = o => (!o.keeps.includes('fh') ? '옆으로 뒤집으면 달라' : !o.keeps.includes('fv') ? '위로 뒤집으면 달라' : '90° 돌리면 달라');
    const under = o => say(on, [o.box[0] + o.box[2] / 2, o.box[1] + o.box[3] + 8], why(o), R, 6);
    const x = list2 => list2.flatMap(o => [...cross(on, o.label, 9), under(o)]);
    return spec('처음과 같은 모양', ['뒤집기, 돌리기'], [
      st('어느 쪽으로 뒤집고 돌려도 같으려면 위·아래·왼쪽·오른쪽이 모두 똑같아야 해요.', '네 방향이 모두 같은 모양 찾기', [], ['처음과 같은'], ''),
      st('뒤집었을 때 달라지는 것에 ×표 해요.', `${flipOut.map(o => o.key).join(' ')}에 ×표`, x(flipOut), ['뒤집거나'], ''),
      ...(turnOut.length ? [st('남은 것을 90° 돌려 봐요. 달라지면 ×표 해요.', `${turnOut.map(o => o.key).join(' ')}에 ×표`, x(turnOut), ['돌리기'], '')] : []),
      st('남은 하나는 뒤집고 돌려도 처음과 같아요. ○표 해요.', `처음과 같은 것: ${good[0].key}`, [ring(on, good[0].label, 11)], [], '')
    ]);
  };
  ORIG['4-1s-u4-practice-52-original'] = ({ svg, question, prompt }) => {
    const on = K.targets(prompt, [svg])(svg), list = fiveOptions(svg), bad = list.filter(o => o.keeps.length !== 8), keep = list.filter(o => o.keeps.length === 8);
    if (list.length !== 5 || bad.length !== 1 || bad[0].key !== String(question.answer).trim()) return fail('52', list.map(o => [o.key, o.keeps]));
    const odd = bad[0];
    return spec('무늬가 다르게 될 수 있는 것', ['뒤집기, 돌리기'], [
      st('위·아래·왼쪽·오른쪽이 모두 똑같은 무늬는 뒤집거나 돌려도 달라지지 않아요.', '네 방향이 같으면 → 늘 같은 무늬', [], ['다르게'], ''),
      st('어떻게 움직여도 같은 무늬에는 ×표 해요.', `${keep.map(o => o.key).join(' ')}에 ×표`, keep.flatMap(o => cross(on, o.label, 9)), [], '답이 아닌 것을 지워요'),
      st('남은 것은 색칠한 곳이 왼쪽에만 있어서 뒤집거나 돌리면 달라져요. ○표 해요.', `다르게 될 수 있는 것: ${odd.key}`, [ring(on, odd.label, 11), say(on, [odd.box[0] + odd.box[2] / 2, odd.box[1] + odd.box[3] + 8], '뒤집으면 색이 오른쪽', G, 6)], [], '')
    ]);
  };

  /* ============ 4. 바둑돌 자석판 (실력 80, 일품 65쪽 Mission 4) ============ */
  const magnet = ({ svg, question, prompt }) => {
    const on = K.targets(prompt, [svg])(svg), circles = itemsOf(svg).filter(i => i.tag === 'circle'), vb = svg.viewBox.baseVal;
    const left = circles.filter(i => i.c[0] < vb.x + vb.width / 2), right = circles.filter(i => i.c[0] > vb.x + vb.width / 2);
    const xs = [...new Set(left.map(i => n1(i.c[0])))].sort((a, b) => a - b), ys = [...new Set(left.map(i => n1(i.c[1])))].sort((a, b) => a - b);
    if (left.length !== 25 || xs.length !== 5 || ys.length !== 5) return fail('magnet grid', [left.length, xs.length, ys.length]);
    const step = xs[1] - xs[0], rx0 = Math.min(...right.map(i => i.c[0]));
    const code = K.compose(K.parseMoves(K.textOf(prompt)).map(K.codeOf));
    const cellOf = (i, x0) => [Math.round((i.c[0] - x0) / step), Math.round((i.c[1] - ys[0]) / step)];
    const remain = new Set(right.map(i => String(cellOf(i, rx0))));
    const stones = left.map(i => { const to = K.moveCell(code, cellOf(i, xs[0]), 5, 5); return { c: i.c, to, stays: remain.has(String(to)), black: painted(i.fill) }; });
    const fallen = stones.filter(s => !s.stays), black = stones.filter(s => s.stays && s.black);
    if (code !== 'd1' || stones.filter(s => s.stays).length !== right.length || black.length !== numberOf(question)) return fail('magnet', { code, black: black.length, answer: question.answer });
    const r = step * .45, at = s => [rx0 + s.to[0] * step, ys[0] + s.to[1] * step];
    const a = [xs[0] - step * .5, ys[0] - step * .5], b = [xs[4] + step * .5, ys[4] + step * .5];
    return spec('남은 검은색 바둑돌의 수', ['시계 반대 방향 270°', '오른쪽으로 뒤집기'], [
      st('시계 반대 방향 270°는 시계 방향 90°와 같아요. 이어서 오른쪽으로 뒤집으면 가로줄과 세로줄이 서로 바뀌어요.', '위에서 □째 줄 → 왼쪽에서 □째 세로줄', [K.path(on, pathD([a, b]), 'blue', { w: 1.8, dash: '5 4' })], ['270°'], '점선을 기준으로 접어 넘긴 것과 같아요'),
      st('옮겨 갈 자리에 ○표가 없는 바둑돌은 떨어졌어요. 처음 그림에서 ×표 해요.', `떨어진 바둑돌 ${fallen.length}개에 ×표`, fallen.flatMap(s => cross(on, s.c, r * .66, 2.2)), [], ''),
      st('남은 바둑돌 중에서 검은색에 ○표 해요.', `남은 검은색 바둑돌 ○표 ${black.length}개`, black.map(s => ring(on, s.c, r + 1.2, 2.6)), ['검은색'], ''),
      st('오른쪽 그림에도 검은색이 옮겨 간 자리를 칠해 확인해요.', `검은색 바둑돌 ${black.length}개`, black.map(s => K.circle(on, at(s), r * .55, G, { fill: .9, w: 1 })), [], '')
    ]);
  };
  ORIG['4-1s-u4-practice-80-original'] = ORIG['4-1i-u4-p65-mission-4'] = magnet;

  /* ============ 5. 무늬를 만든 방법 고르기 ============ */
  const SIGNS = ['㉠', '㉡', '㉢'];
  const quarters = ([x, y, w, h]) => [[x, y], [x + w / 2, y], [x, y + h / 2], [x + w / 2, y + h / 2]].map(p => [p[0], p[1], w / 2, h / 2]);
  /* 왼쪽 위 → 오른쪽 위 → 왼쪽 아래 → 오른쪽 아래 */
  const isFlipLayout = t => codesBetween(t[0], t[1]).includes('fh') && codesBetween(t[0], t[2]).includes('fv') && codesBetween(t[1], t[3]).includes('fv');
  const isPushLayout = t => [1, 2, 3].every(k => codesBetween(t[0], t[k]).includes('id'));

  ORIG['4-1i-u4-p63-mission-2'] = ({ svg, question, prompt }) => {
    const main = figs(prompt)[1], on = K.targets(prompt, [main])(main);
    const ref = itemsOf(svg), base = signature(ref, union(ref));
    const items = itemsOf(main), grids = items.filter(i => i.tag === 'path' && Math.round(i.w) === 64 && Math.round(i.h) === 64);
    const labels = textsOf(main);
    const list = grids.map((g, k) => {
      const box = [g.x, g.y, g.w, g.h], tiles = quarters(box).map(b => signature(items.filter(i => i !== g && i.w < 60 && inBox(b, i.c)), b));
      const flip = isFlipLayout(tiles), push = !flip && isPushLayout(tiles), turn = !flip && !push && tiles.every(t => turned(codesBetween(base, t)));
      return { key: SIGNS[k], box, label: labels[k].c, how: flip ? '뒤집기' : push ? '밀기' : turn ? '돌리기' : '?' };
    });
    const good = list.filter(o => o.how === '뒤집기'), rest = list.filter(o => o.how !== '뒤집기');
    if (list.length !== 3 || good.length !== 1 || good[0].key !== String(question.answer).trim() || rest.some(o => o.how === '?')) return fail('63-2', list.map(o => [o.key, o.how]));
    const note = (o, col) => say(on, [o.label[0] - 1, o.label[1] + 24], o.how, col, 6.2);
    return spec('뒤집기로 꾸민 무늬', ['모양: 정사각형 한 장'], [
      st('뒤집으면 옆 칸과 거울에 비친 것처럼 마주 봐요.', '맞닿은 선을 기준으로 서로 마주 보면 뒤집기', [], ['뒤집기'], ''),
      st('그대로 옮긴 것(밀기)과 빙 돌린 것(돌리기)에 ×표 해요.', rest.map(o => `${o.key} ${o.how}`).join(', '), rest.flatMap(o => [...cross(on, o.label, 7), note(o, R)]), [], ''),
      st('남은 것은 마주 보게 놓였어요. ○표 해요.', `뒤집기로 꾸민 것: ${good[0].key}`, [ring(on, good[0].label, 9), note(good[0], G)], [], '')
    ]);
  };

  ORIG['4-1i-u4-p63-mission-4'] = ({ svg, question, prompt }) => {
    const main = figs(prompt)[1], on = K.targets(prompt, [main])(main);
    const items = itemsOf(main), grids = items.filter(i => i.tag === 'rect' && Math.round(i.w) === 68), labels = textsOf(main);
    const refAll = itemsOf(svg), frame = refAll.find(i => i.tag === 'rect'), base = signature(refAll.filter(i => i !== frame), [frame.x, frame.y, frame.w, frame.h]);
    const list = grids.map((g, k) => {
      const box = [g.x, g.y, g.w, g.h], tiles = quarters(box).map(b => signature(items.filter(i => i.tag !== 'rect'), b));
      const codes = tiles.map(t => codesBetween(base, t));
      return { key: SIGNS[k], label: labels[k].c, codes, flip: isFlipLayout(tiles), rot: codes.every(turned) };
    });
    const odd = list.filter(o => o.flip), rest = list.filter(o => o.rot && !o.flip);
    if (odd.length !== 1 || rest.length !== 2 || odd[0].key !== String(question.answer).trim()) return fail('63-4', list.map(o => [o.key, o.codes, o.flip, o.rot]));
    return spec('만든 방법이 다른 하나', ['무늬 ㉠, ㉡, ㉢'], [
      st('화살표가 있는 칸을 옆 칸과 비교해요. 뒤집으면 거울처럼 마주 보고, 돌리면 방향이 빙 돌아가요.', '화살표 방향으로 뒤집기·돌리기 구별', [], ['방법'], ''),
      st('돌려 가며 만든 무늬에는 ×표 해요.', `${rest.map(r => r.key).join(', ')}: 돌리기`, rest.flatMap(r => cross(on, r.label, 7)), [], ''),
      st('남은 무늬는 오른쪽과 아래쪽으로 뒤집어 만들었어요. ○표 해요.', `다른 하나: ${odd[0].key}`, [ring(on, odd[0].label, 9)], [], '')
    ]);
  };

  /* 위에 기본 모양, 아래에 ㉠㉡㉢ 무늬가 있는 그림 */
  function blocksUnderLabels(svg) {
    const items = itemsOf(svg), labels = textsOf(svg), width = svg.viewBox.baseVal.width, line = labels[0].c[1];
    const lower = items.filter(i => i.y > line - 16 && i.w < width * .9);
    const upper = items.filter(i => i.y + i.h < line - 16);
    const list = labels.map((t, k) => {
      const next = labels[k + 1] ? labels[k + 1].c[0] - 6 : width;
      const mine = lower.filter(i => i.c[0] > t.c[0] + 5 && i.c[0] < next);
      return { key: t.s, label: t.c, items: mine, box: union(mine) };
    });
    return { list, base: { items: upper, box: union(upper) } };
  }

  ORIG['4-1i-u4-p146-practice-70'] = ({ svg, question, prompt }) => {
    const on = K.targets(prompt, [svg])(svg), { list, base } = blocksUnderLabels(svg);
    const ref = signature(base.items, base.box);
    list.forEach(o => { o.blocks = quarters(o.box); o.codes = o.blocks.map(b => codesBetween(ref, signature(o.items, b))); o.odd = !o.codes.every(turned); });
    const odd = list.filter(o => o.odd), rest = list.filter(o => !o.odd);
    if (list.some(o => o.codes.some(c => !c.length)) || odd.length !== 1 || odd[0].key !== String(question.answer).trim()) return fail('70', list.map(o => [o.key, o.codes]));
    const o = odd[0];
    return spec('만든 방법이 다른 하나', ['무늬 ㉠, ㉡, ㉢'], [
      st('무늬를 4칸씩 네 덩어리로 나누어 기본 모양과 비교해요.', '덩어리마다 돌린 것인지, 뒤집은 것인지 확인', [], ['방법'], ''),
      st('돌리기(밀기)로만 만든 무늬에는 ×표 해요.', `${rest.map(r => r.key).join(', ')}: 돌리기(밀기)`, rest.flatMap(r => cross(on, r.label, 7)), [], ''),
      st('남은 무늬에는 뒤집은 덩어리가 있어요. 그 덩어리를 표시하고 ○표 해요.', `다른 하나: ${o.key}`, [...o.blocks.filter((_, k) => !turned(o.codes[k])).map(b => K.path(on, rectD(b[0] + 1.5, b[1] + 1.5, b[2] - 3, b[3] - 3), R, { w: 2.2 })), ring(on, o.label, 9)], [], '')
    ]);
  };

  ORIG['4-1i-u4-p146-practice-71'] = ({ svg, question, prompt }) => {
    const on = K.targets(prompt, [svg])(svg), { list, base } = blocksUnderLabels(svg);
    const ref = signature(base.items, base.box);
    list.forEach(o => { o.blocks = quarters(o.box); o.codes = o.blocks.map(b => codesBetween(ref, signature(o.items, b))); o.odd = o.codes.some(c => !c.length); });
    const odd = list.filter(o => o.odd), rest = list.filter(o => !o.odd);
    if (list.length !== 3 || odd.length !== 1 || odd[0].key !== String(question.answer).trim()) return fail('71', list.map(o => [o.key, o.codes]));
    const o = odd[0];
    /* 가장 비슷하게 겹친 방법에서 기본 모양에 없는 색칠을 찾는다 */
    const at = (i, b) => [(i.c[0] - b[0] - b[2] / 2) / (b[2] / 2), (i.c[1] - b[1] - b[3] / 2) / (b[3] / 2)];
    const shade = base.items.filter(i => painted(i.fill)).map(i => at(i, base.box));
    const extra = o.blocks.flatMap(b => {
      const mine = o.items.filter(i => painted(i.fill) && inBox(b, i.c));
      return ALL.map(code => { const want = shade.map(p => apply(code, p)); return mine.filter(i => !want.some(p => Math.hypot(p[0] - at(i, b)[0], p[1] - at(i, b)[1]) < .2)); }).sort((p, q) => p.length - q.length)[0];
    });
    if (!extra.length || extra.length > o.blocks.length * 2) return fail('71 extra', extra.length);
    const split = list.flatMap(p => [K.path(on, pathD([[p.box[0] + p.box[2] / 2, p.box[1]], [p.box[0] + p.box[2] / 2, p.box[1] + p.box[3]]]), 'blue', { w: 2 }), K.path(on, pathD([[p.box[0], p.box[1] + p.box[3] / 2], [p.box[0] + p.box[2], p.box[1] + p.box[3] / 2]]), 'blue', { w: 2 })]);
    return spec('기본 모양으로 만든 무늬가 아닌 것', ['무늬 ㉠, ㉡, ㉢'], [
      st('무늬를 4칸씩 네 덩어리로 나누어, 기본 모양을 돌리거나 뒤집은 것인지 봐요.', '색칠한 칸의 위치를 하나씩 비교', split, ['아닌 것'], ''),
      st('네 덩어리가 모두 기본 모양으로 된 무늬는 답이 아니니 ×표 해요.', `${rest.map(r => r.key).join(', ')}: 기본 모양으로 만든 무늬`, rest.flatMap(r => cross(on, r.label, 7)), [], ''),
      st('남은 무늬에는 기본 모양에 없는 색칠이 덩어리마다 있어요. 표시하고 ○표 해요.', `만든 무늬가 아닌 것: ${o.key}`, [...extra.map(i => ring(on, i.c, i.w * .72, 1.8)).map(op => Object.assign(op, { col: '#c0522d' })), ring(on, o.label, 9)], [], '')
    ]);
  };

  ORIG['4-1i-u4-p148-practice-84'] = ({ svg, question, prompt }) => {
    const main = figs(prompt)[1], on = K.targets(prompt, [main])(main);
    const refItems = itemsOf(svg), ref = signature(refItems, union(refItems));
    const items = itemsOf(main), labels = textsOf(main);
    const list = labels.map((t, k) => {
      const next = labels[k + 1] ? labels[k + 1].c[0] : main.viewBox.baseVal.width;
      const mine = items.filter(i => i.w < 100 && i.c[0] > t.c[0] + 8 && i.c[0] < next);
      const blocks = quarters(union(mine));
      const codes = blocks.map(b => codesBetween(ref, signature(mine.filter(i => i.w > 1 && i.h > 1 && inBox(b, i.c)), b)));
      return { key: t.s, label: t.c, blocks, codes, odd: !codes.every(turned) };
    });
    const odd = list.filter(o => o.odd), rest = list.filter(o => !o.odd);
    if (list.some(o => o.codes.some(c => !c.length)) || odd.length !== 1 || odd[0].key !== String(question.answer).trim()) return fail('84', list.map(o => [o.key, o.codes]));
    const o = odd[0];
    return spec('돌리기로 만들 수 없는 무늬', ['모양: 정사각형 한 장'], [
      st('네 칸이 기본 모양을 90°, 180°, 270° 돌리거나 그대로 놓은 것인지 한 칸씩 봐요.', '네 칸 모두 돌린 모양이어야 해요', [], ['돌리기'], ''),
      st('네 칸을 모두 돌려서 만들 수 있는 무늬는 답이 아니니 ×표 해요.', `${rest.map(r => r.key).join(', ')}: 돌리기로 만들 수 있어요`, rest.flatMap(r => cross(on, r.label, 7)), [], ''),
      st('남은 무늬에는 뒤집어야만 나오는 칸이 있어요. 그 칸을 표시하고 ○표 해요.', `만들 수 없는 무늬: ${o.key}`, [...o.blocks.filter((_, k) => !turned(o.codes[k])).map(b => K.path(on, rectD(b[0] + 3, b[1] + 3, b[2] - 6, b[3] - 6), R, { w: 1.6, dash: '4 3' })), ring(on, o.label, 9)], ['없는'], '')
    ]);
  };

  ORIG['4-1i-u4-p147-practice-76'] = ({ svg, question, prompt }) => {
    const on = K.targets(prompt, [svg])(svg), items = itemsOf(svg), labels = textsOf(svg);
    const frames = items.filter(i => i.fill === 'none' && i.w > 50 && i.w < 60 && Math.abs(i.w - i.h) < 1);
    const top = Math.min(...frames.map(f => f.y)), row = frames.filter(f => f.y < top + 5).sort((a, b) => a.x - b.x), opts = frames.filter(f => f.y > top + 5).sort((a, b) => a.y - b.y || a.x - b.x);
    const blank = labels[0].c;
    const boxOf = f => [f.x, f.y, f.w, f.h];
    const sigOf = f => signature(items.filter(i => i !== f && inBox(boxOf(f), i.c)), boxOf(f));
    const shown = row.filter(f => !inBox(boxOf(f), blank));
    if (opts.length !== 5 || shown.length !== 4) return fail('76 frames', [opts.length, shown.length]);
    const first = sigOf(shown[0]);
    if (!codesBetween(first, sigOf(shown[1])).includes('fh') || !codesBetween(first, sigOf(shown[2])).includes('id') || !codesBetween(first, sigOf(shown[3])).includes('id')) return fail('76 rule', []);
    const list = opts.map((f, k) => ({ f, key: NUMS[k], label: labels[k + 1].c, codes: codesBetween(first, sigOf(f)) }));
    const good = list.filter(o => o.codes.includes('fh')), rest = list.filter(o => !o.codes.includes('fh'));
    if (good.length !== 1 || good[0].key !== String(question.answer).trim()) return fail('76', list.map(o => [o.key, o.codes]));
    const g = good[0], hole = [shown[0].x + 54 * 3, shown[0].y, 54, 54];
    const shape = items.filter(i => i !== g.f && i.fill !== 'none' && !painted(i.fill) && inBox(boxOf(g.f), i.c));
    const words = ['처음', '뒤집기', '처음', '뒤집기', '처음'].map((w, k) => say(on, [shown[0].x + 27 + 54 * k, shown[0].y + 63], w, 'blue', 6.5));
    return spec('㉠에 알맞은 도형', ['뒤집어 가며 이어 붙인 무늬'], [
      st('둘째 칸은 첫째 칸을 좌우로 뒤집은 모양이고, 셋째 칸은 다시 처음 모양이에요.', '홀수째: 처음 모양, 짝수째: 좌우로 뒤집은 모양', words, ['뒤집기'], ''),
      st('㉠은 넷째 칸이에요. 처음 모양을 좌우로 뒤집은 모양이 아닌 것에 ×표 해요.', `${rest.map(o => o.key).join(' ')}에 ×표`, rest.flatMap(o => cross(on, o.label, 7)), [], ''),
      st('남은 도형에 ○표 하고 ㉠ 자리에 넣어 확인해요.', `㉠에 알맞은 도형: ${g.key}`, [ring(on, g.label, 9), ...copyShape(on, shape, boxOf(g.f), 'id', hole, { col: G, w: 1.8 })], [], '')
    ]);
  };

  ORIG['4-1i-u4-p149-practice-89'] = ({ question, prompt }) => {
    const main = figs(prompt)[1], on = K.targets(prompt, [main])(main), items = itemsOf(main);
    const frames = items.filter(i => i.fill === 'none' && Math.round(i.w) === 40 && Math.round(i.h) === 40);
    if (frames.length !== 16) return fail('89 frames', frames.length);
    const x0 = Math.min(...frames.map(f => f.x)), y0 = Math.min(...frames.map(f => f.y));
    const cell = (c, r) => [x0 + c * 40, y0 + r * 40, 40, 40];
    const sig = (c, r) => signature(items.filter(i => painted(i.fill) && inBox(cell(c, r), i.c)), cell(c, r));
    const first = sig(0, 0), around = [[1, 0, 'r90'], [1, 1, 'r180'], [0, 1, 'r270']];
    if (!around.every(([c, r, code]) => codesBetween(first, sig(c, r)).includes(code)) || String(question.answer).trim() !== '③') return fail('89', around.map(([c, r]) => codesBetween(first, sig(c, r))));
    const word = (c, r, s) => say(on, centre(cell(c, r)), s, 'blue', 7.5);
    return spec('만든 방법', ['한 가지 방법만 사용', '오른쪽과 아래쪽으로 밀기'], [
      st('밀어서 반복된 가장 작은 덩어리는 왼쪽 위의 4칸이에요. 오른쪽 칸은 색이 왼쪽에 있어요.', '4칸 덩어리를 오른쪽·아래쪽으로 밀기', [K.path(on, rectD(x0, y0, 80, 80), 'blue', { w: 3.2 })], ['밀어서'], ''),
      withOpts(st('위로 뒤집기와 180° 돌리기는 색이 위나 아래에만, 오른쪽으로 뒤집기는 아래에만 생겨요. ×표 해요.', '색이 왼쪽·오른쪽에 있는 칸을 만들 수 없어요', [], ['한 가지 방법'], ''), [['①', 'x'], ['②', 'x'], ['④', 'x']]),
      withOpts(st('처음 → 오른쪽 → 아래 → 왼쪽 칸 순서로 시계 방향 90°씩 돌렸어요. ○표 해요.', '처음 → 90° → 180° → 270°', [word(0, 0, '처음'), word(1, 0, '90°'), word(1, 1, '180°'), word(0, 1, '270°')], [], ''), [['③', 'o']])
    ]);
  };

  /* ============ 6. 조각 맞추기 ============ */
  const norm = cells => { const x = Math.min(...cells.map(c => c[0])), y = Math.min(...cells.map(c => c[1])); return cells.map(c => [c[0] - x, c[1] - y]).sort((a, b) => a[1] - b[1] || a[0] - b[0]); };
  const keyOf = cells => norm(cells).join(';');
  const moved = (cells, code) => norm(cells.map(c => apply(code, c)));
  /* 칸 중심들을 모눈 번호로 */
  const toCells = (list, size, origin) => list.map(i => [Math.round((i.c[0] - origin[0]) / size - .5), Math.round((i.c[1] - origin[1]) / size - .5)]);
  /* 서로 붙어 있는 칸끼리 한 조각 */
  function clusters(squares) {
    const left = [...squares], out = [];
    while (left.length) {
      const group = [left.shift()];
      for (let k = 0; k < group.length; k += 1) for (let i = left.length - 1; i >= 0; i -= 1) {
        const a = group[k], b = left[i];
        if (Math.abs(a.c[0] - b.c[0]) + Math.abs(a.c[1] - b.c[1]) < a.w * 1.1) group.push(...left.splice(i, 1));
      }
      out.push(group);
    }
    return out.sort((a, b) => union(a)[0] - union(b)[0]);
  }
  const cellBoxes = (on, cells, origin, size, col, o = {}) => cells.map(([c, r]) => K.path(on, rectD(origin[0] + c * size + 1.4, origin[1] + r * size + 1.4, size - 2.8, size - 2.8), col, { fill: o.fill ?? .35, w: o.w ?? 1.4 }));
  const outline = (on, cells, origin, size, col, w) => {
    const has = new Set(cells.map(String));
    let d = '';
    cells.forEach(([c, r]) => {
      const x = origin[0] + c * size, y = origin[1] + r * size;
      [[[0, -1], [x, y, x + size, y]], [[0, 1], [x, y + size, x + size, y + size]], [[-1, 0], [x, y, x, y + size]], [[1, 0], [x + size, y, x + size, y + size]]].forEach(([n, e]) => {
        if (!has.has(String([c + n[0], r + n[1]]))) d += `M${n1(e[0])} ${n1(e[1])}L${n1(e[2])} ${n1(e[3])}`;
      });
    });
    return K.path(on, d, col, { w: w || 2.6 });
  };
  const middleCell = cells => {
    const home = cells.reduce((a, c) => [a[0] + c[0] / cells.length, a[1] + c[1] / cells.length], [0, 0]);
    return cells.reduce((best, c) => (Math.hypot(c[0] - home[0], c[1] - home[1]) < Math.hypot(best[0] - home[0], best[1] - home[1]) ? c : best), cells[0]);
  };
  const PIECE_COL = ['green', 'blue', 'amber', 'rust'];
  const holderOf = html => { const d = document.createElement('div'); d.innerHTML = String(html); return d; };

  /* 펜토미노 4개·3개로 직사각형 만들기: 답 그림의 배치를 모눈에 옮겨 그린다 */
  function pentomino({ svg, question, prompt }, { size, cell, need }) {
    const on = K.targets(prompt, [svg])(svg), items = itemsOf(svg);
    const squares = items.filter(i => i.tag === 'rect' && Math.round(i.w) === size && Math.round(i.h) === size);
    const pieces = clusters(squares).map(g => { const u = union(g); return { box: u, cells: norm(toCells(g, size, [u[0], u[1]])) }; });
    const gridPath = items.find(i => i.tag === 'path'), grid = [gridPath.x, gridPath.y, gridPath.w, gridPath.h];
    const cols = Math.round(grid[2] / cell), rows = Math.round(grid[3] / cell);
    const placed = [...holderOf(question.answerVisual).querySelectorAll('rect')].filter(r => r.getAttribute('stroke') === 'none').map(r => [Math.round((+r.getAttribute('x') - grid[0]) / cell), Math.round((+r.getAttribute('y') - grid[1]) / cell)]);
    if (pieces.length !== 5 || placed.length !== cols * rows || new Set(placed.map(String)).size !== cols * rows || placed.length !== need * 5 || placed.some(([c, r]) => c < 0 || r < 0 || c >= cols || r >= rows)) return fail('pentomino', [pieces.length, placed.length, cols, rows]);
    const places = Array.from({ length: need }, (_, k) => placed.slice(k * 5, k * 5 + 5)).map(cells => ({ cells, piece: pieces.findIndex(p => ALL.some(code => keyOf(moved(p.cells, code)) === keyOf(cells))) }));
    if (places.some(p => p.piece < 0) || new Set(places.map(p => p.piece)).size !== need) return fail('pentomino pieces', places.map(p => p.piece));
    places.sort((a, b) => a.piece - b.piece);
    const used = places.map(p => p.piece), unused = pieces.map((_, k) => k).filter(k => !used.includes(k));
    const mid = k => centre(pieces[k].box);
    const put = (p, n) => {
      const col = PIECE_COL[n], at = middleCell(p.cells), origin = [grid[0], grid[1]];
      return [...cellBoxes(on, p.cells, origin, cell, col, { fill: .26, w: .1 }), outline(on, p.cells, origin, cell, col), say(on, [grid[0] + (at[0] + .5) * cell, grid[1] + (at[1] + .5) * cell], String(n + 1), col, 7.5)];
    };
    const half = Math.ceil(need / 2);
    return spec('직사각형 만들기', [`서로 다른 조각 ${need}개`], [
      st(`조각 한 개는 5칸이에요. 모눈은 ${cols * rows}칸이니까 조각 ${need}개가 필요해요.`, `${cols} × ${rows} = ${cols * rows}(칸), ${cols * rows} ÷ 5 = ${need}(개)`, [K.path(on, rectD(...grid), 'blue', { w: 2.6 })], [`${need}개`], ''),
      st('이번 방법에서 쓰지 않는 조각에 ×표 해요.', `쓰지 않는 조각 ${unused.length}개에 ×표`, unused.flatMap(k => cross(on, mid(k), 13, 2.6)), [], '다른 방법도 있어요'),
      st('쓰는 조각에 ○표 하고 그 안에 번호를 써요.', `쓰는 조각 ${need}개에 ○표`, used.flatMap((k, n) => [ring(on, mid(k), 9, 2.2), say(on, mid(k), String(n + 1), PIECE_COL[n], 7.5)]), [], ''),
      st('돌리거나 뒤집어서 모눈 한쪽부터 맞추어 넣어요.', `${places.slice(0, half).map((_, n) => `${n + 1}번`).join(', ')} 조각 넣기`, places.slice(0, half).flatMap((p, n) => put(p, n)), ['돌리기'], ''),
      st('남은 자리에 나머지 조각을 넣으면 빈틈없이 직사각형이 돼요.', `5 × ${need} = ${cols * rows}(칸)을 모두 채움`, places.slice(half).flatMap((p, n) => put(p, n + half)), [], '')
    ]);
  }
  ORIG['4-1i-u4-p64-example-6-2'] = ctx => pentomino(ctx, { size: 15, cell: 19, need: 4 });
  ORIG['4-1i-u4-p65-mission-5'] = ctx => pentomino(ctx, { size: 14, cell: 20, need: 3 });

  ORIG['4-1i-u4-p150-practice-98'] = ({ svg, question, prompt }) => {
    const on = K.targets(prompt, [svg])(svg), items = itemsOf(svg), labels = textsOf(svg);
    const squares = items.filter(i => Math.round(i.w) === 14 && Math.round(i.h) === 14);
    const pieces = labels.map(t => { const g = squares.filter(i => Math.abs(i.c[0] - t.c[0]) < 24), u = union(g); return { key: t.s, label: t.c, cells: norm(toCells(g, 14, [u[0], u[1]])) }; });
    const board = items.filter(i => Math.round(i.w) === 24 && Math.round(i.h) === 24), u = union(board), origin = [u[0], u[1]];
    const empty = toCells(board.filter(i => !painted(i.fill)), 24, origin);
    const holder = holderOf(question.answerVisual);
    const parts = ['#e3e3e3', '#8c8c8c'].map(col => [...holder.querySelectorAll('path')].filter(p => p.getAttribute('fill') === col).map(p => { const n = p.getAttribute('d').match(/-?\d+(?:\.\d+)?/g).map(Number); return [Math.round((n[0] - origin[0]) / 24), Math.round((n[1] - origin[1]) / 24)]; }));
    const which = parts.map(cells => pieces.findIndex(p => p.cells.length === 5 && cells.length === 5 && ALL.some(code => keyOf(moved(p.cells, code)) === keyOf(cells))));
    if (keyOf(parts.flat()) !== keyOf(empty) || which.some(k => k < 0)) return fail('98', [empty.length, which]);
    const used = [...new Set(which)], unused = pieces.map((_, k) => k).filter(k => !used.includes(k));
    const names = used.map(k => `${pieces[k].key}번`).join(', ');
    return spec('빈 곳에 넣을 조각 2개', ['펜토미노 2개(같은 모양 가능)'], [
      st('색칠된 5칸을 빼면 빈칸이 10칸이에요. 5칸짜리 조각 2개가 필요해요.', '3 × 5 − 5 = 10(칸), 10 ÷ 5 = 2(개)', [outline(on, empty, origin, 24, 'blue', 3)], ['2개'], ''),
      st('빈칸을 5칸씩 둘로 나누어 보면 조각의 모양이 보여요.', '5칸 + 5칸으로 나누기', parts.map((cells, n) => outline(on, cells, origin, 24, PIECE_COL[n], 3.4)), [], ''),
      st('이번 방법에서 쓰지 않는 조각에 ×표, 쓰는 조각에 ○표 해요.', `쓰는 조각: ${names}${used.length === 1 ? '을 두 번' : ''}`, [...unused.flatMap(k => cross(on, pieces[k].label, 6)), ...used.map(k => ring(on, pieces[k].label, 8))], ['중복'], '다른 방법도 있을 수 있어요'),
      st('조각을 뒤집고 돌려서 두 자리에 넣으면 직사각형이 완성돼요.', '5 + 5 + 5 = 15(칸) 직사각형 완성', parts.flatMap((cells, n) => { const at = middleCell(cells); return [...cellBoxes(on, cells, origin, 24, PIECE_COL[n], { fill: .3, w: .1 }), say(on, [origin[0] + (at[0] + .5) * 24, origin[1] + (at[1] + .5) * 24], `${pieces[which[n]].key}번`, PIECE_COL[n], 6.5)]; }), [], '')
    ]);
  };

  ORIG['4-1i-u4-p149-practice-93'] = ({ svg, question, prompt }) => {
    const on = K.targets(prompt, [svg])(svg), items = itemsOf(svg), labels = textsOf(svg);
    const board = items.filter(i => painted(i.fill) && Math.round(i.w) === 30), u = union(board), origin = [u[0], u[1]];
    const filled = new Set(toCells(board, 30, origin).map(String));
    const hole = [];
    for (let r = 0; r < 5; r += 1) for (let c = 0; c < 5; c += 1) if (!filled.has(String([c, r]))) hole.push([c, r]);
    const small = items.filter(i => painted(i.fill) && Math.round(i.w) === 15);
    const list = labels.map((t, k) => {
      const next = labels[k + 1] ? labels[k + 1].c[0] : svg.viewBox.baseVal.width;
      const g = small.filter(i => i.c[0] > t.c[0] && i.c[0] < next), box = union(g), cells = norm(toCells(g, 15, [box[0], box[1]]));
      return { key: t.s, label: t.c, turn: ROT.filter(code => keyOf(moved(cells, code)) === keyOf(hole)), flip: FLIP.filter(code => keyOf(moved(cells, code)) === keyOf(hole)) };
    });
    const good = list.filter(o => o.turn.length), rest = list.filter(o => !o.turn.length);
    if (hole.length !== 5 || good.length !== 1 || good[0].key !== String(question.answer).trim()) return fail('93', list.map(o => [o.key, o.turn, o.flip]));
    const g = good[0], code = g.turn[0];
    const word = code === 'r180' ? '180° 돌리기' : code === 'r90' ? '시계 방향 90° 돌리기' : code === 'r270' ? '시계 반대 방향 90° 돌리기' : '그대로 놓기';
    return spec('돌리기만으로 들어갈 수 있는 조각', ['조각 ㉠, ㉡, ㉢'], [
      st('빈칸은 5칸이에요. 모양을 먼저 따라 그려요.', '빈칸 모양 살펴보기', [outline(on, hole, origin, 30, 'blue', 3.2)], ['돌리기만으로'], ''),
      st('아무리 돌려도 빈칸 모양이 안 되는 조각에 ×표 해요.', `${rest.map(o => o.key).join(', ')}: 돌리기만으로는 안 맞아요`, rest.flatMap(o => cross(on, o.label, 7)), [], ''),
      st(`남은 조각에 ○표 하고 ${word}를 해서 빈칸에 넣어요.`, `${g.key}: ${word}`, [ring(on, g.label, 9), ...cellBoxes(on, hole, origin, 30, G, { fill: .4 })], [], '')
    ]);
  };

  ORIG['4-1i-u4-p149-practice-91'] = ({ svg, prompt }) => {
    const on = K.targets(prompt, [svg])(svg), items = itemsOf(svg), labels = textsOf(svg);
    const gray = items.filter(i => painted(i.fill) && Math.round(i.w) === 16), origin = [8, 8], COLS = 8, ROWS = 6;
    const filled = new Set(toCells(gray, 16, origin).map(String));
    const small = items.filter(i => painted(i.fill) && Math.round(i.w) === 12);
    const pieces = labels.map(t => { const g = small.filter(i => Math.abs(i.c[0] - t.c[0]) < 20), box = union(g); return { key: t.s, label: t.c, cells: norm(toCells(g, 12, [box[0], box[1]])) }; });
    const empty = (c, r) => c >= 0 && c < COLS && r < ROWS && (r < 0 || !filled.has(String([c, r])));
    /* 위에서 곧게 내려와 멈추는 자리 중 아래 두 줄을 꽉 채우는 자리 */
    const fits = cells => {
      const width = Math.max(...cells.map(c => c[0])) + 1;
      for (let x = 0; x + width <= COLS; x += 1) {
        let y = -4;
        while (cells.every(([c, r]) => empty(x + c, y + r + 1))) y += 1;
        const put = cells.map(([c, r]) => [x + c, y + r]), now = new Set([...filled, ...put.map(String)]);
        if ([ROWS - 2, ROWS - 1].every(r => Array.from({ length: COLS }, (_, c) => now.has(String([c, r]))).every(Boolean))) return put;
      }
      return null;
    };
    const codes = [['①', 'r90'], ['②', 'r270'], ['③', 'r180'], ['④', 'r180']];
    const results = pieces.map(p => ({ ...p, ways: codes.map(([n, code]) => ({ n, put: fits(moved(p.cells, code)) })).filter(w => w.put) }));
    const good = results.filter(p => p.ways.length), rest = results.filter(p => !p.ways.length);
    if (good.length !== 1 || good[0].key !== '㉣' || good[0].ways.map(w => w.n).join('') !== '①②') return fail('91', results.map(p => [p.key, p.ways.map(w => w.n)]));
    const g = good[0], put = g.ways[0].put, gaps = [];
    [ROWS - 2, ROWS - 1].forEach(r => { for (let c = 0; c < COLS; c += 1) if (!filled.has(String([c, r]))) gaps.push([c, r]); });
    return spec('두 줄을 없애는 블록과 방법', ['블록 ㉠, ㉡, ㉢, ㉣'], [
      st(`아래 2줄의 빈칸은 ${gaps.length}칸이에요. 위 줄에 2칸, 아래 줄에 1칸이 비었어요.`, `채워야 할 빈칸 ${gaps.length}칸`, cellBoxes(on, gaps, origin, 16, 'blue', { fill: .18, w: 2 }), ['2줄'], ''),
      st('번호의 방법으로 돌려도 이 빈칸을 다 채울 수 없는 블록에 ×표 해요.', `${rest.map(p => p.key).join(', ')}에 ×표`, rest.flatMap(p => cross(on, p.label, 7)), [], ''),
      st('남은 블록을 90° 돌려 떨어뜨리면 두 줄이 모두 꽉 차요. ○표 해요.', `${g.key} 블록을 90° 돌리기`, [ring(on, g.label, 9), ...cellBoxes(on, put, origin, 16, G, { fill: .45 }), outline(on, put, origin, 16, G, 2.6)], [], ''),
      withOpts(st('180° 돌리면 처음 모양 그대로라 안 맞아요. 90°는 시계 방향, 반대 방향 모두 돼요.', `${g.key}, ① (②도 가능)`, [], [], '이 블록은 90° 두 방향의 모양이 같아요'), [['③', 'x'], ['④', 'x'], ['①', 'o'], ['②', 'o']])
    ]);
  };

  ORIG['4-1i-u4-p146-practice-65'] = ({ svg, question, prompt }) => {
    const items = itemsOf(svg), squares = items.filter(i => i.tag === 'rect' && Math.round(i.w) === 21);
    const board = squares.filter(i => i.c[0] < 150), piece = squares.filter(i => i.c[0] > 150), origin = [3, 3];
    const filled = new Set(toCells(board, 22, origin).map(String)), hole = [];
    for (let r = 0; r < 5; r += 1) for (let c = 0; c < 6; c += 1) if (!filled.has(String([c, r]))) hole.push([c, r]);
    const pu = union(piece), cells = norm(toCells(piece, 22, [pu[0] - .5, pu[1] - .5]));
    const MOVE = { '①': 'fv', '②': 'fh', '③': 'r90', '④': 'r270' };
    const pairs = Object.keys(MOVE).flatMap(a => Object.keys(MOVE).filter(b => b !== a && keyOf(moved(moved(cells, MOVE[a]), MOVE[b])) === keyOf(hole)).map(b => `${a}→${b}`));
    if (hole.length !== 5 || pairs.slice().sort().join() !== ['①→④', '②→③', '③→①', '④→②'].sort().join() || !/^②, ③/.test(String(question.answer))) return fail('65', { hole: hole.length, pairs });
    const pad = widePad(prompt, 250, 74), on = K.targets(prompt, [svg, pad]), a = on(svg), b = on(pad), s = 15;
    const shape = (list, x, col, title) => [...cellBoxes(b, list, [x, 4], s, col, { fill: .3, w: .8 }), outline(b, list, [x, 4], s, col, 2.2), say(b, [x + (Math.max(...list.map(c => c[0])) + 1) * s / 2, 62], title, col, 7)];
    const step1 = moved(cells, 'fh'), step2 = moved(step1, 'r90');
    return spec('㉠을 채우는 방법 2개', ['조각을 두 번 움직이기'], [
      st('㉠ 자리의 모양을 먼저 봐요. 조각을 그대로 넣으면 맞지 않아요.', '㉠ 자리 모양과 처음 조각 비교', [outline(a, hole, origin, 22, 'blue', 3), ...shape(cells, 8, 'ink', '처음 조각')], [], ''),
      withOpts(st('② 오른쪽으로 뒤집어요.', '② 오른쪽으로 뒤집은 모양', [...K.arrow(b, [60, 19], [78, 19], 'blue'), ...shape(step1, 86, 'blue', '② 뒤집기')], [], ''), [['②', 'o']]),
      withOpts(st('이어서 ③ 시계 방향으로 90° 돌리면 ㉠ 자리와 같은 모양이 돼요.', '③ 시계 방향 90° 돌린 모양 = ㉠ 모양', [...K.arrow(b, [138, 19], [166, 19], 'blue'), ...shape(step2, 176, G, '③ 돌리기')], [], ''), [['③', 'o']]),
      st('㉠에 넣으면 직사각형이 꽉 차요. 순서를 지켜 ①→④, ③→①, ④→②로 해도 돼요.', '②, ③ (다른 방법도 있어요)', cellBoxes(a, hole, origin, 22, G, { fill: .4 }), [], '순서대로 움직여요')
    ]);
  };

  /* ============ 7. 이어 붙이는 무늬 ============ */
  ORIG['4-1i-u4-p62-example-5-3'] = ({ svg, question, prompt }) => {
    const text = K.textOf(prompt), w = Number((text.match(/가로로 (\d+)개/) || [])[1]), h = Number((text.match(/세로로 (\d+)개/) || [])[1]);
    const cols = Math.floor(w / 2), rows = Math.floor(h / 2);
    if (cols * rows !== numberOf(question)) return fail('5-3', [w, h]);
    const pad = widePad(prompt, 200, 142), on = K.targets(prompt, [svg, pad]), a = on(svg), b = on(pad);
    const s = 13, x0 = 28, y0 = 18;
    let grid = '';
    for (let i = 0; i <= w; i += 1) grid += `M${x0 + i * s} ${y0}V${y0 + h * s}`;
    for (let i = 0; i <= h; i += 1) grid += `M${x0} ${y0 + i * s}H${x0 + w * s}`;
    const circles = Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => [x0 + (2 * c + 1) * s, y0 + (2 * r + 1) * s])).flat();
    const rest = h % 2 ? Array.from({ length: w }, (_, c) => [x0 + (c + .5) * s, y0 + (h - .5) * s]) : [];
    return spec('원의 최대 개수', [`가로 ${w}개, 세로 ${h}개`], [
      st('원 한 개를 만들려면 블록이 가로 2개, 세로 2개 필요해요.', '원 1개 = 블록 2 × 2', [K.path(a, rectD(166, 3, 50, 50), G, { w: 3.2 })], ['원'], ''),
      st(`블록을 가로 ${w}개, 세로 ${h}개 놓은 모눈을 그려요. 원이 안 되는 남는 한 줄에는 ×표 해요.`, `${h} ÷ 2 = ${rows} … ${h % 2}`, [K.path(b, grid, 'ink', { w: .7 }), say(b, [x0 + w * s / 2, 8], `가로 ${w}개`, 'ink', 8), say(b, [13, y0 + h * s / 2], `${h}줄`, 'ink', 8), ...rest.flatMap(c => cross(b, c, 4, 1.6))], [`${h}개`], ''),
      st('2 × 2 칸마다 원을 그려 ○표 하고 세어요.', `${cols} × ${rows} = ${cols * rows}(개)`, circles.map(c => ring(b, c, s - 1.2, 1.8)), [`${w}개`], '')
    ]);
  };

  ORIG['4-1i-u4-p62-example-5-4'] = ({ svg, question, prompt }) => {
    const on = K.targets(prompt, [svg])(svg), items = itemsOf(svg), frame = items.find(i => i.tag === 'rect'), curves = items.filter(i => i.tag === 'path');
    const s = Math.round(curves[0].w), cols = Math.round(frame.w / s), rows = Math.round(frame.h / s);
    const leaves = new Set(curves.map(c => `${Math.floor((c.c[0] - frame.x) / s)},${Math.floor((c.c[1] - frame.y) / s)}`));
    if (cols * rows !== numberOf(question) || leaves.size !== cols * rows || curves.length !== 2 * cols * rows) return fail('5-4', [s, cols, rows, leaves.size]);
    let d = '';
    for (let i = 1; i < cols; i += 1) d += `M${n1(frame.x + i * s)} ${n1(frame.y)}V${n1(frame.y + frame.h)}`;
    for (let i = 1; i < rows; i += 1) d += `M${n1(frame.x)} ${n1(frame.y + i * s)}H${n1(frame.x + frame.w)}`;
    const numbers = Array.from({ length: cols * rows }, (_, k) => say(on, [frame.x + (k % cols + .5) * s, frame.y + (Math.floor(k / cols) + .5) * s], String(k + 1), G, 7));
    return spec('이용한 정사각형 모양의 수', ['한 가지 모양을 돌려 가며 이어 붙임'], [
      st('가장 작은 정사각형 하나에는 잎 모양이 대각선으로 한 개 들어 있어요.', '작은 정사각형 1개 = 잎 모양 1개', [K.path(on, rectD(frame.x, frame.y, s, s), G, { w: 3, fill: .12 })], ['작은 정사각형'], ''),
      st('그 크기로 선을 그어 무늬를 나누어요. 방향만 돌아가며 놓여 있어요.', `가로 ${cols}칸, 세로 ${rows}줄`, [K.path(on, d, 'blue', { w: 1.8, dash: '4 3' })], ['돌려'], ''),
      st('칸마다 번호를 써서 세어요.', `${cols} × ${rows} = ${cols * rows}(개)`, numbers, [], '')
    ]);
  };

  ORIG['4-1i-u4-p63-mission-7'] = ({ svg, question, prompt }) => {
    const on = K.targets(prompt, [svg])(svg), items = itemsOf(svg);
    const gray = items.filter(i => painted(i.fill) && i.tag === 'rect'), full = gray.filter(i => Math.round(i.w) === 35), half = gray.filter(i => Math.round(i.w) < 20);
    const frame = items.find(i => Math.round(i.w) === 315);
    const shapes = Math.round(frame.w / 35), want = Number((K.textOf(prompt).match(/(\d+)개 포함/) || [])[1]);
    if (shapes !== 9 || full.length !== 8 || half.length !== 2 || want + 1 !== numberOf(question)) return fail('63-7', [shapes, full.length, half.length, want]);
    let d = '';
    for (let i = 1; i < shapes; i += 1) d += `M${n1(frame.x + i * 35)} ${n1(frame.y - 2)}V${n1(frame.y + frame.h + 2)}`;
    const numbers = Array.from({ length: shapes }, (_, k) => say(on, [frame.x + (k + .5) * 35, frame.y + frame.h + 10], String(k + 1), 'blue', 6.5));
    return spec(`㉠ ${want}개가 들어가는 모양의 수`, ['모양을 9번 이어 붙인 무늬'], [
      st('주어진 무늬를 이어 붙인 모양 9개로 나누어요.', '이어 붙인 모양 9개', [K.path(on, d, 'blue', { w: 1.6, dash: '4 3' }), ...numbers], ['9번'], ''),
      st('양쪽 끝의 반쪽짜리 색칠은 ㉠과 같은 직사각형이 아니니 ×표 해요.', '반쪽 2개에 ×표', half.flatMap(i => cross(on, i.c, 6, 2)), ['직사각형'], ''),
      st('㉠과 같은 직사각형에 ○표 하고 세어요.', '모양 9개 → ㉠ 8개 (1개 적어요)', full.map(i => K.path(on, `M${n1(i.c[0] - 14)} ${n1(i.c[1])}a14 7.5 0 1 0 28 0a14 7.5 0 1 0 -28 0`, G, { w: 2.2 })), [], ''),
      st(`㉠이 ${want}개이려면 모양은 1개 더 많아야 해요.`, `${want} + 1 = ${want + 1}(개)`, [], [`${want}개`], '')
    ]);
  };

  ORIG['4-1i-u4-p63-mission-8'] = ({ svg, question, prompt }) => {
    const on = K.targets(prompt, [svg])(svg);
    const chevrons = itemsOf(svg).map(i => (i.el.getAttribute('d') || '').trim()).filter(d => /^M[\d. ]+L[\d. ]+L[\d. ]+$/.test(d)).map(d => { const n = d.match(/-?\d+(?:\.\d+)?/g).map(Number); return { x: n[0], tip: n[2], y: n[3] }; }).filter(c => c.x >= 60);
    const diamonds = chevrons.filter(c => c.tip > c.x && chevrons.some(o => o.x === c.x && o.y === c.y && o.tip < o.x)).map(c => [c.x, c.y]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const xs = [...new Set(diamonds.map(d => d[0]))], want = Number((K.textOf(prompt).match(/(\d+)개가 되려면/) || [])[1]);
    const junctions = want / 2, columns = junctions * 2 + 1;
    if (xs.length < 2 || diamonds.length !== xs.length * 2 || xs.some((x, k) => x !== 130 + 60 * k) || columns * 2 !== numberOf(question)) return fail('63-8', [diamonds, want]);
    const rows = [...new Set(diamonds.map(d => d[1]))];
    const columnNo = Array.from({ length: xs.length * 2 + 1 }, (_, k) => say(on, [85 + 30 * k, 71], String(k + 1), 'blue', 6));
    return spec(`◇ ${want}개를 만드는 모양의 최소 개수`, ['오른쪽으로 뒤집으며 위아래 두 줄'], [
      st('둥근 선끼리 만나는 곳에는 ◇ 모양이 생기지 않아요. ×표 해요.', '원이 생기는 곳은 ×', xs.flatMap(x => rows.flatMap(y => cross(on, [x - 30, y], 5.5, 1.8))), ['◇'], ''),
      st('◇ 모양에 ○표 해요. 만나는 곳 한 곳에 위아래로 2개씩 생겨요.', `보이는 ◇: ${xs.length}곳 × 2 = ${diamonds.length}(개)`, diamonds.map(c => ring(on, c, 11, 2)), [], ''),
      st(`◇ ${want}개가 되려면 만나는 곳이 몇 곳이어야 하는지 구해요.`, `${want} ÷ 2 = ${junctions}(곳)`, [], [`${want}개`], ''),
      st('◇는 둘째와 셋째 칸, 넷째와 다섯째 칸 사이에 생겨요. 마지막 곳까지 만들 칸 수를 구해요.', `${junctions} × 2 + 1 = ${columns}(칸)`, columnNo, [], ''),
      st('위아래 두 줄이니까 2배 해요.', `${columns} × 2 = ${columns * 2}(개)`, [], ['최소'], '')
    ]);
  };

  ORIG['4-1i-u4-p148-practice-86'] = ({ svg, question, prompt }) => {
    const items = itemsOf(svg), flips = Number((K.textOf(prompt).match(/(\d+)번 뒤집기/) || [])[1]);
    const tiles = [...svg.querySelectorAll('g[transform]')].filter(g => !g.closest('.ad-layer'));
    const placed = tiles.map(g => { const m = g.transform.baseVal.consolidate().matrix; return { m, left: Math.min(m.e, m.e + m.a), flipped: m.a < 0 }; });
    const strip = placed.filter(t => t.left > 60).sort((p, q) => p.left - q.left);
    const width = 42, y = strip[0].m.f + width / 2;
    const joins = strip.slice(1).map((t, k) => ({ x: t.left, full: !strip[k].flipped && t.flipped, no: k + 1 }));
    const total = (flips + 1) + 2 * Math.ceil(flips / 2);
    if (strip.length < 5 || joins.some(j => j.full !== (j.no % 2 === 1)) || total !== numberOf(question)) return fail('86', [strip.length, joins, total]);
    const pad = widePad(prompt, 320, 62), on = K.targets(prompt, [svg, pad]), a = on(svg), b = on(pad);
    const mids = strip.map(t => [t.left + width * (t.flipped ? .51 : .49), y]);
    const pairs = joins.filter(j => j.full).flatMap(j => [[j.x, y - width * .27], [j.x, y + width * .22]]);
    /* 뒤집은 무늬 전체를 지문 아래에 이어 그린다 */
    const first = items.filter(i => i.el.closest('g[transform]') === tiles[0]), s = 32, from = [8, 18, 42, 42];
    const at = k => [16 + k * s, 6, s, s];
    const drawn = Array.from({ length: flips + 1 }, (_, k) => [...copyShape(b, first, from, k % 2 ? 'fh' : 'id', at(k), { col: 'ink', w: .9, fill: .18 }), K.path(b, rectD(...at(k)), 'ink', { w: .9 })]).flat();
    const centres = Array.from({ length: flips + 1 }, (_, k) => [16 + (k + .5) * s, 6 + s / 2]);
    const seams = Array.from({ length: flips }, (_, k) => k + 1).filter(k => k % 2).flatMap(k => [[16 + k * s, 6 + s * .23], [16 + k * s, 6 + s * .72]]);
    return spec('원의 개수', [`${flips}번 뒤집기`], [
      st('모양 한 개마다 가운데에 원이 1개씩 있어요. ○표 해요.', '모양마다 원 1개', mids.map(c => ring(a, c, width * .31, 2)), ['원'], ''),
      st('1번, 3번처럼 홀수 번째로 뒤집은 곳에는 반원끼리 붙어 원 2개가 더 생겨요.', '홀수 번째 이음: 원 2개', pairs.map(c => ring(a, c, width * .27, 2)), [], ''),
      st('짝수 번째로 뒤집은 곳은 모서리끼리 붙어 반원만 생겨요. ×표 해요.', '짝수 번째 이음: 원 0개', joins.filter(j => !j.full).flatMap(j => [...cross(a, [j.x, y - width / 2 + 2], 4.5, 1.8), ...cross(a, [j.x, y + width / 2 - 2], 4.5, 1.8)]), [], ''),
      st(`${flips}번 뒤집으면 모양이 ${flips + 1}개예요. 모두 이어 그려서 원에 ○표 해요.`, `가운데 원 ${flips + 1}개, 이음 원 ${seams.length}개`, [...bundle(drawn), ...centres.map(c => ring(b, c, s * .31, 1.6)), ...seams.map(c => ring(b, c, s * .26, 1.6))], [`${flips}번`], ''),
      st('○표 한 원을 모두 더해요.', `${flips + 1} + 2 × ${seams.length / 2} = ${total}(개)`, [say(b, [160, 52], `○표 ${centres.length + seams.length}개`, G, 7.5)], [], '')
    ]);
  };

  /* ============ 8. 성냥개비 배 ============ */
  ORIG['4-1i-u4-p65-mission-6'] = ({ svg, question, prompt }) => {
    const on = K.targets(prompt, [svg])(svg);
    const sticks = itemsOf(svg).filter(i => i.tag === 'path').map(i => { const p = i.pts[0], q = i.pts[i.pts.length - 1]; return { p, q, m: [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], a: ((Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI) + 180) % 180 }; });
    const flipped = sticks.map(s => ({ p: [-s.p[0], s.p[1]], q: [-s.q[0], s.q[1]], m: [-s.m[0], s.m[1]], a: (180 - s.a) % 180 }));
    const alike = (a, b) => Math.min(Math.abs(a - b), 180 - Math.abs(a - b)) < 8;
    /* 뒤집은 모양을 밀어 처음 모양과 가장 많이 겹치는 자리 */
    let best = null;
    sticks.forEach(s => flipped.forEach(f => {
      if (!alike(s.a, f.a)) return;
      const t = [s.m[0] - f.m[0], s.m[1] - f.m[1]], used = new Set(), pairs = new Map();
      sticks.forEach((o, i) => {
        let hit = -1, d = 7;
        flipped.forEach((g, j) => { const e = Math.hypot(o.m[0] - g.m[0] - t[0], o.m[1] - g.m[1] - t[1]); if (!used.has(j) && alike(o.a, g.a) && e < d) { hit = j; d = e; } });
        if (hit >= 0) { used.add(hit); pairs.set(i, hit); }
      });
      const score = pairs.size - Math.abs(t[1]) / 1000;
      if (!best || score > best.score) best = { score, t, pairs, used };
    }));
    const stay = sticks.filter((_, i) => best.pairs.has(i)), move = sticks.filter((_, i) => !best.pairs.has(i));
    const goal = flipped.filter((_, j) => !best.used.has(j)).map(g => ({ p: [g.p[0] + best.t[0], g.p[1] + best.t[1]], q: [g.q[0] + best.t[0], g.q[1] + best.t[1]] }));
    if (sticks.length !== 17 || move.length !== numberOf(question)) return fail('65-6', [sticks.length, move.length, best.t]);
    const axis = best.t[0] / 2;
    return spec('옮겨야 하는 성냥개비의 최소 개수', ['오른쪽으로 뒤집은 모양'], [
      st('뒤집은 모양을 처음 모양 위에 겹쳐 봐요. 가장 많이 겹치도록 가운데 선을 정해요.', '점선을 기준으로 좌우 뒤집기', [K.path(on, pathD([[axis, 2], [axis, 142]]), 'blue', { w: 1.4, dash: '6 4' })], ['뒤집은 모양'], ''),
      st('뒤집은 모양과 겹치지 않는 성냥개비에 ×표 해요.', `옮겨야 할 성냥개비 ×표 ${move.length}개`, move.flatMap(s => cross(on, s.m, 6, 2.2)), ['옮겨야'], ''),
      st('겹치는 성냥개비는 그대로 두어요. ○표 해요.', `그대로 두는 성냥개비 ${stay.length}개`, stay.map(s => ring(on, s.m, 5.5, 2)), [], ''),
      st('×표 한 성냥개비를 초록 점선 자리로 옮기면 뒤집은 모양이 돼요.', `17 − ${stay.length} = ${move.length}(개)`, goal.map(g => K.path(on, pathD([g.p, g.q]), G, { w: 2.6, dash: '5 4' })), ['적어도'], '')
    ]);
  };

  /* ============ 9. 만든 무늬에서 사각형 세기 ============ */
  /* 선분들로 만들어지는 다각형 중 꼭짓점이 4개인 것을 모두 찾는다 */
  function quadrilaterals(segments) {
    const det = (a, b) => a[0] * b[1] - a[1] * b[0], sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
    const nodes = [];
    const node = p => { let i = nodes.findIndex(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < .015); if (i < 0) i = nodes.push(p) - 1; return i; };
    const adj = new Map(), link = (a, b) => { if (!adj.has(a)) adj.set(a, new Set()); adj.get(a).add(b); };
    segments.forEach(([p, q]) => {
      const d = sub(q, p), cuts = [0, 1];
      segments.forEach(([r, s]) => {
        const e = sub(s, r), den = det(d, e);
        if (Math.abs(den) > 1e-9) { const t = det(sub(r, p), e) / den, u = det(sub(r, p), d) / den; if (t > -.012 && t < 1.012 && u > -.012 && u < 1.012) cuts.push(Math.max(0, Math.min(1, t))); }
      });
      const ids = cuts.sort((x, y) => x - y).map(t => node([p[0] + d[0] * t, p[1] + d[1] * t])).filter((v, i, list) => !i || v !== list[i - 1]);
      for (let i = 1; i < ids.length; i += 1) { link(ids[i - 1], ids[i]); link(ids[i], ids[i - 1]); }
    });
    const found = [], bend = (a, b, c) => Math.abs(det(sub(nodes[b], nodes[a]), sub(nodes[c], nodes[b]))) > .004;
    const walk = path => {
      const last = path[path.length - 1];
      adj.get(last).forEach(next => {
        if (next === path[0] && path.length > 2) {
          if (path[1] > last) return;
          const corners = path.filter((v, i) => bend(path[(i + path.length - 1) % path.length], v, path[(i + 1) % path.length]));
          if (corners.length === 4) found.push(corners.map(v => nodes[v]));
        } else if (next > path[0] && !path.includes(next)) {
          const full = [...path, next];
          if (full.slice(1, -1).filter((v, i) => bend(full[i], v, full[i + 2])).length <= 4) walk(full);
        }
      });
    };
    nodes.forEach((_, i) => walk([i]));
    return found;
  }
  /* 처음 모양의 선분(0~1)을 오른쪽·아래쪽으로 뒤집어 2×2로 */
  const flippedFour = unit => [0, 1].flatMap(c => [0, 1].flatMap(r => unit.map(seg => seg.map(([x, y]) => [c ? 2 - x : x, r ? 2 - y : y]))));
  function mirrored(unit) {
    const out = flippedFour(unit);
    for (let k = 0; k <= 2; k += 1) out.push([[k, 0], [k, 1]], [[k, 1], [k, 2]], [[0, k], [1, k]], [[1, k], [2, k]]);
    return out;
  }
  const drawPattern = (on, unit, origin, size) => K.path(on, flippedFour(unit).map(seg => pathD(seg.map(([x, y]) => [origin[0] + x * size, origin[1] + y * size]))).join(''), 'ink', { w: 1.5 });

  ORIG['4-1s-u4-t24'] = ({ svg, question, prompt }) => {
    const on = K.targets(prompt, [svg])(svg);
    const unit = String(svg.getAttribute('data-tile')).split('|').map(s => s.split(';').map(p => p.split(',').map(Number).map(v => (Math.abs(v - .67) < .005 ? 2 / 3 : v))));
    const u = union(itemsOf(svg).filter(i => i.tag === 'rect' && i.x > 330 && Math.round(i.w) === 56)), origin = [u[0], u[1]], S = 56;
    const squares = quadrilaterals(mirrored(unit)).filter(q => {
      const sides = q.map((p, i) => Math.hypot(q[(i + 1) % 4][0] - p[0], q[(i + 1) % 4][1] - p[1]));
      const right = q.every((p, i) => { const a = q[(i + 3) % 4], b = q[(i + 1) % 4]; return Math.abs((a[0] - p[0]) * (b[0] - p[0]) + (a[1] - p[1]) * (b[1] - p[1])) < .02; });
      return right && Math.max(...sides) - Math.min(...sides) < .03;
    });
    const side = q => Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]);
    const counts = [squares.filter(q => side(q) < .5), squares.filter(q => side(q) >= .5 && side(q) < .9), squares.filter(q => Math.abs(side(q) - 1) < .03), squares.filter(q => side(q) > 1.5)].map(g => g.length);
    if (squares.length !== numberOf(question) || counts.join() !== '4,1,4,1') return fail('t24', [squares.length, counts]);
    const P = (x, y) => [origin[0] + x * S, origin[1] + y * S];
    const m = unit[1][0][0], near = (m + 1) / 2, far = (3 - m) / 2;
    return spec('크고 작은 정사각형의 수', ['보기처럼 뒤집어 이어 붙이기'], [
      st('보기처럼 오른쪽, 아래쪽으로 뒤집어 빈칸 4개에 무늬를 그려요.', '처음 모양 → 오른쪽 뒤집기 → 아래쪽 뒤집기', [drawPattern(on, unit, origin, S)], ['보기'], ''),
      st('가운데에 모인 작은 정사각형을 세어요.', '작은 정사각형 4개: 1~4번', [[near, near], [far, near], [near, far], [far, far]].map((c, k) => say(on, P(...c), String(k + 1), G, 7)), ['크고 작은'], ''),
      st('작은 정사각형 4개를 합친 정사각형이 1개 있어요.', '가운데 큰 정사각형 1개: 5번', [K.path(on, rectD(...P(m, m), (2 - 2 * m) * S, (2 - 2 * m) * S), 'blue', { w: 3 }), say(on, P(.84, m - .11), '5', 'blue', 7.5)], [], ''),
      st('모양 한 장 크기의 정사각형은 4개예요.', '한 장 크기 4개: 6~9번', [[0, 0], [1, 0], [0, 1], [1, 1]].flatMap(([c, r], k) => [K.path(on, rectD(...P(c, r).map(v => v + 3), S - 6, S - 6), 'amber', { w: 1.8 }), say(on, P(c ? 1.74 : .26, r ? 1.82 : .16), String(k + 6), 'amber', 7)]), [], ''),
      st('마지막으로 무늬 전체도 정사각형이에요. 번호를 모두 세어요.', '4 + 1 + 4 + 1 = 10(개)', [K.path(on, rectD(origin[0] - 3, origin[1] - 3, 2 * S + 6, 2 * S + 6), R, { w: 2.6 }), say(on, [origin[0] + S, origin[1] - 10], '10', R, 8)], [], '')
    ]);
  };

  ORIG['4-1i-u4-p65-mission-7'] = ({ question, prompt }) => {
    const main = figs(prompt)[1], items = itemsOf(main);
    const frame = items.find(i => Math.round(i.w) === 58 && Math.round(i.h) === 58), grid = items.find(i => Math.round(i.w) === 116);
    const unit = items.filter(i => i !== frame && i.tag === 'path' && i.x >= frame.x - .5 && i.x + i.w <= frame.x + frame.w + .5).flatMap(i => {
      const n = i.el.getAttribute('d').match(/-?\d+(?:\.\d+)?/g).map(Number), pts = [];
      for (let k = 0; k + 1 < n.length; k += 2) pts.push([(n[k] - frame.x) / 58, (n[k + 1] - frame.y) / 58]);
      return pts.slice(1).map((p, k) => [pts[k], p]);
    });
    const found = quadrilaterals(mirrored(unit));
    const lattice = q => q.every(p => p.every(v => Math.abs(v - Math.round(v)) < .02));
    const inside = q => !lattice(q) && q.every(([x, y]) => x > .5 && x < 1.5 && y > .5 && y < 1.5);
    const groups = [found.filter(lattice), found.filter(inside), found.filter(q => !lattice(q) && !inside(q))];
    if (found.length !== numberOf(question) || groups.map(g => g.length).join() !== '9,9,6') return fail('65-7', [found.length, groups.map(g => g.length), unit]);
    const pad = widePad(prompt, 320, 130), on = K.targets(prompt, [main, pad]), a = on(main), b = on(pad), S = 58, origin = [grid.x, grid.y];
    const size = q => Math.abs(q.reduce((s, p, i) => s + p[0] * q[(i + 1) % 4][1] - q[(i + 1) % 4][0] * p[1], 0) / 2);
    const base = mirrored(unit);
    const cols = ['green', 'blue', 'amber'];
    let n = 0;
    const thumbs = groups.map((group, g) => bundle(group.slice().sort((p, q) => size(p) - size(q) || p[0][1] - q[0][1] || p[0][0] - q[0][0]).flatMap(q => {
      const k = n++, x = 5 + (k % 8) * 39.5, y = 2 + Math.floor(k / 8) * 43, s = 15;
      const T = p => [x + p[0] * s, y + p[1] * s];
      return [K.path(b, base.map(seg => pathD(seg.map(T))).join(''), '#9a9a9a', { w: .5 }), K.path(b, pathD(q.map(T), true), cols[g], { w: 1.6, fill: .32 }), say(b, [x + s, y + 2 * s + 5.5], String(k + 1), cols[g], 5.5)];
    })));
    const c = Math.max(...unit.flat().filter(p => p[0] < .99 && p[1] < .99).map(p => p[0]));
    const cy = Math.max(...unit.flat().filter(p => p[0] < .99 && p[1] < .99).map(p => p[1]));
    return spec('크고 작은 사각형의 수', ['보기처럼 뒤집어 이어 붙이기', '경계선도 포함'], [
      st('보기처럼 오른쪽, 아래쪽으로 뒤집어 빈칸 4개에 무늬를 그려요.', '처음 모양 → 오른쪽 뒤집기 → 아래쪽 뒤집기', [drawPattern(a, unit, origin, S)], ['보기'], ''),
      st('테두리와 칸을 나누는 선으로 된 사각형부터 하나씩 그려 세어요.', '1칸 4개 + 2칸 4개 + 4칸 1개 = 9(개)', [K.path(a, rectD(origin[0], origin[1], 2 * S, 2 * S), 'green', { w: 3 }), ...thumbs[0]], ['경계선'], ''),
      st('가운데에 생긴 사각형 안에서 세어요.', '가운데 사각형 안: 9개', [K.path(a, rectD(origin[0] + c * S, origin[1] + cy * S, (2 - 2 * c) * S, (2 - 2 * cy) * S), 'blue', { w: 3, fill: .14 }), ...thumbs[1]], [], ''),
      st('비스듬한 선으로 만들어지는 사각형은 왼쪽에 3개, 오른쪽에 3개예요.', '3 × 2 = 6(개)', thumbs[2], [], ''),
      st('그린 사각형의 번호를 모두 세어요.', `9 + 9 + 6 = ${found.length}(개)`, [], [], '')
    ]);
  };
})(window);
