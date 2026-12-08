/* 실력 4-1 2단원 각도 판서 — t20~t38 묶음. AdvisorBoardSpecs[문항 id] = ({ fig, svg, ans, question, prompt }) => 판서 | null
   실력 그림(line·polygon)과 일품 그림(path)을 함께 읽는다. 값은 그림의 각 호·글자·선에서 읽고, 저장된 답이나 그린 각과 맞지 않으면 만들지 않는다.
   그림이 뒤집힌 유사문제가 있어 설명에는 방향 말을 쓰지 않는다. */
(function (root) {
  'use strict';
  const { st, B, G, R, FM } = root.AdvisorBoardKit, SPECS = {};

  /* ---------- 그림 읽기 ---------- */
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const eq = (x, y, t) => Math.abs(x - y) <= (t || 2);
  const sum = a => a.reduce((s, x) => s + x, 0);
  const mean = ps => [sum(ps.map(p => p[0])) / ps.length, sum(ps.map(p => p[1])) / ps.length];
  const along = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  const numbersOf = s => (String(s || '').match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) || []).map(Number);
  const pairs = n => { const out = []; for (let i = 0; i + 1 < n.length; i += 2) out.push([n[i], n[i + 1]]); return out; };
  const turn = (p, a, b) => { const d = Math.abs(FM.ang(p, a) - FM.ang(p, b)) % 360; return d > 180 ? 360 - d : d; };   // 각 apb (180° 이하)
  const inside = (p, poly) => poly.reduce((hit, a, i) => { const b = poly[(i + 1) % poly.length]; return (a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0] ? !hit : hit; }, false);
  const around = ps => { const c = mean(ps); return ps.slice().sort((a, b) => FM.ang(c, a) - FM.ang(c, b)); };
  function cross(s, t, loose) {                       // 두 선분이 만나는 점. loose 이면 끝점에서 만나는 것도 센다
    const [a, b] = s, [c, d] = t, den = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]);
    if (Math.abs(den) < 1e-6) return null;
    const u = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / den, v = ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / den;
    const lo = loose ? -.012 : .03, hi = loose ? 1.012 : .97;
    return u > lo && u < hi && v > lo && v < hi ? along(a, b, u) : null;
  }
  const onSeg = (p, s) => { const [a, b] = s, L = dist(a, b); return Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / L < 3 && dist(a, p) + dist(p, b) < L + 3; };

  function geo(svg) {
    const segs = [], polys = [];
    svg.querySelectorAll('line,polygon,polyline,path').forEach(el => {
      if (el.closest('.ad-layer,marker,defs')) return;
      const tag = el.tagName.toLowerCase(), runs = [];
      if (tag === 'line') runs.push({ pts: [[+el.getAttribute('x1'), +el.getAttribute('y1')], [+el.getAttribute('x2'), +el.getAttribute('y2')]] });
      else if (tag !== 'path') runs.push({ pts: pairs(numbersOf(el.getAttribute('points'))), closed: tag === 'polygon' });
      else {
        const d = el.getAttribute('d') || '';
        if (/[^MLZ\d\s.,\-e]/.test(d)) return;           // 호·곡선(각 표시, 지시선)은 선분이 아니다
        d.split('M').filter(x => x.trim()).forEach(x => runs.push({ pts: pairs(numbersOf(x)), closed: x.includes('Z') }));
      }
      runs.forEach(run => {
        let ps = run.pts, closed = run.closed;
        if (ps.length > 3 && dist(ps[0], ps[ps.length - 1]) < 1) { ps = ps.slice(0, -1); closed = true; }
        const list = ps.slice(1).map((p, i) => [ps[i], p]);
        if (closed) list.push([ps[ps.length - 1], ps[0]]);
        const long = list.filter(s => dist(s[0], s[1]) >= 16);          // 직각 표시·화살촉은 뺀다
        segs.push(...long);
        if (closed && long.length === list.length) polys.push(ps);
      });
    });
    const pts = [];
    const add = p => { if (p && !pts.some(q => dist(p, q) < 2.5)) pts.push(p); };
    segs.forEach(s => { add(s[0]); add(s[1]); });
    segs.forEach((s, i) => segs.slice(i + 1).forEach(t => add(cross(s, t, true))));
    return { segs, polys, pts };
  }

  /* ---------- 판서 도구: 겹치지 않는 자리에 글씨를 놓는다 ---------- */
  function pad(svg, fig, size) {
    const g = geo(svg), vb = (svg.getAttribute('viewBox') || '0 0 300 200').split(/[\s,]+/).map(Number), placed = [];
    const side = Boolean(quarterGroup(svg));              // 90° 돌린 그림: 화면의 가로 글씨는 원좌표에서 세로로 놓인다
    if (side) [vb[2], vb[3]] = [vb[3], vb[2]];
    const swap = b => { if (!side) return b; const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, w = b[2] - b[0], h = b[3] - b[1]; return [cx - h / 2, cy - w / 2, cx + h / 2, cy + w / 2]; };
    const widthOf = (s, z) => [...String(s)].reduce((w, ch) => w + (/[0-9]/.test(ch) ? .5 : /[°.,]/.test(ch) ? .32 : /\s/.test(ch) ? .26 : /[+−=×÷\-()]/.test(ch) ? .5 : .92), 0) * z;
    const boxAt = (c, s, z) => { const w = widthOf(s, z) + 2, h = z * .84; return swap([c[0] - w / 2, c[1] - h / 2, c[0] + w / 2, c[1] + h / 2]); };
    const texts = fig.texts.map(t => {
      try { const b = t.el.getBBox(); if (b.width) return swap([b.x, b.y + b.height * .14, b.x + b.width, b.y + b.height * .86]); } catch (e) { /* 화면에 없으면 좌표로 어림 */ }
      return boxAt([t.x, t.y], t.s, 14);
    });
    const curve = [];
    fig.arcs.forEach(a => { for (let i = 0; i <= 8; i++) curve.push(FM.pt(a.c, a.r, a.start + a.span * i / 8)); });
    const clip = (s, b) => {                              // 선분이 글씨 상자 안을 지나는 길이
      const [p, q] = s; let lo = 0, hi = 1;
      for (let k = 0; k < 2; k++) {
        const d = q[k] - p[k];
        if (Math.abs(d) < 1e-9) { if (p[k] < b[k] || p[k] > b[k + 2]) return 0; continue; }
        let a = (b[k] - p[k]) / d, c = (b[k + 2] - p[k]) / d; if (a > c) [a, c] = [c, a];
        lo = Math.max(lo, a); hi = Math.min(hi, c);
      }
      return hi > lo ? (hi - lo) * dist(p, q) : 0;
    };
    const over = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
    const cost = b => {
      let v = 0;
      g.segs.forEach(s => { const l = clip(s, b); if (l > 1) v += 10 + l * 1.3; });
      texts.concat(placed).forEach(t => { const a = over(b, t); if (a > 1) v += 70 + a * .6; });
      curve.forEach(p => { if (p[0] > b[0] && p[0] < b[2] && p[1] > b[1] && p[1] < b[3]) v += 2.5; });
      const out = Math.max(0, vb[0] - b[0]) + Math.max(0, vb[1] - b[1]) + Math.max(0, b[2] - vb[0] - vb[2]) + Math.max(0, b[3] - vb[1] - vb[3]);
      if (out > .5) v += 120 + out * 8;
      return v;
    };
    const wedgeOp = (c, a0, span, col, o) => {
      const r = o.r || 18, z = o.size || size;
      const op = { k: 'w', c, a0, a1: a0 + Math.min(span, 359.5), r, col, fill: o.fill == null ? .16 : o.fill };
      if (!o.lab) return op;
      let best = null;
      const from = r + z * .55 + (o.gap || 0);
      for (let lr = from; lr <= from + 48; lr += 3) {
        [.5, .38, .62, .25, .75, .12, .88, -.2, 1.2].forEach(f => {
          if (span > 300 && (f < 0 || f > 1)) return;
          const la = a0 + span * f, at = FM.pt(c, lr, la), b = boxAt(at, o.lab, z);
          const v = cost(b) + (o.near ? dist(at, o.near) * .7 : (lr - r) * .5) + Math.abs(f - .5) * 12 + (f < 0 || f > 1 ? 30 : 0)
            + (o.rival && dist(at, o.rival) < lr + 8 ? 60 : 0) + (o.within && !inside(at, o.within) ? 25 : 0);
          if (!best || v < best.v) best = { v, la, lr, b };
        });
      }
      placed.push(best.b);
      return Object.assign(op, { lab: o.lab, la: best.la, lr: best.lr, size: z });
    };
    const span2 = (c, p, q) => { const a = FM.ang(c, p), b = FM.ang(c, q), d = (b - a + 360) % 360; return d <= 180 ? [a, d] : [b, 360 - d]; };
    return Object.assign(g, {
      /* 두 점 쪽으로 벌어진 각(180° 이하) */
      angle(c, p, q, col, o) { const [a0, d] = span2(c, p, q); return wedgeOp(c, a0, d, col, o || {}); },
      /* 그 반대쪽(180°보다 큰 각) */
      reflex(c, p, q, col, o) { const [a0, d] = span2(c, p, q); return wedgeOp(c, a0 + d, 360 - d, col, o || {}); },
      /* 그림에 있는 각 호를 따라 칠한다 */
      mark(a, col, o) {
        const room = a.text ? dist(a.c, [a.text.x, a.text.y]) - 13 : 99;          // 원래 숫자를 덮지 않게
        const near = a.text && /^[㉠-㉿]$/u.test(a.label) ? { near: [a.text.x, a.text.y] } : {};      // 구한 값은 원래 기호 곁에
        return wedgeOp(a.c, a.start, a.span, col, Object.assign({ r: Math.max(a.r, Math.min(a.r + 4, room)) }, near, o || {}));
      },
      opposite(a, col, o) { return wedgeOp(a.c, a.start + 180, a.span, col, Object.assign({ r: a.r + 4 }, o || {})); },
      wedge: (c, a0, span, col, o) => wedgeOp(c, a0, span, col, o || {}),
      note(p, s, col, z) {                                  // p 둘레에서 빈자리에 글씨
        z = z || size; let best = null;
        for (let dy = -42; dy <= 42; dy += 6) for (let dx = -54; dx <= 54; dx += 6) {
          const c = [p[0] + dx, p[1] + dy], b = boxAt(c, s, z), v = cost(b) + Math.hypot(dx, dy) * .45;
          if (!best || v < best.v) best = { v, c, b };
        }
        placed.push(best.b);
        return { k: 't', c: best.c, s, col, size: z };
      },
      line: (p, q, col, w) => ({ k: 'l', p, q, col, w: w || 2.4 }),
      poly: (ps, col, fill) => ({ k: 'poly', pts: ps, col, fill: fill == null ? .08 : fill }),
      at(letter) {                                          // 점 이름 글자에 가장 가까운 꼭짓점
        const t = fig.texts.find(x => x.s === letter); if (!t) return null;
        const p = g.pts.slice().sort((a, b) => dist(a, [t.x, t.y]) - dist(b, [t.x, t.y]))[0];
        return p && dist(p, [t.x, t.y]) < 28 ? p : null;
      },
      arcs: p => fig.arcs.filter(a => dist(a.c, p) < 4),
      arcMid: a => FM.pt(a.c, a.r, a.start + a.span / 2)
    });
  }

  const isNum = a => /^\d+°$/.test(a.label);
  const val = a => parseInt(a.label, 10);
  const fits = (a, v) => a && eq(a.span, v);
  const POLY = { 3: '삼각형', 4: '사각형', 5: '오각형', 6: '육각형', 7: '칠각형', 8: '팔각형' };
  const board = (given, ask, steps, hl) => ({ given, ask, steps, answerStep: { ops: [], hl: hl || [] } });
  const TRI = '삼각형의 세 각의 합은 180°', LINE = '곧은 직선의 각은 180°', OPP = '맞꼭지각은 크기가 같아요';

  /* t20 세 직선과 반직선: 맞꼭지각 → 평각 → 맞꼭지각 → 나누기 */
  SPECS['4-1s-u2-t20'] = ({ fig, svg, question }) => {
    const K = fig.unk('㉮'), M = fig.unk('㉯'), nums = fig.arcs.filter(isNum); if (!K || !M || nums.length !== 3) return null;
    const d360 = x => ((x % 360) + 540) % 360 - 180;
    const touch = (x, y) => eq(d360(x.start + x.span - y.start), 0) || eq(d360(y.start + y.span - x.start), 0);
    const sides = x => [x.start, x.start + x.span];
    const line = sides(K).find(u => sides(M).some(v => eq(Math.abs(d360(u - v)), 180))); if (line === undefined) return null;   // ㉮·㉯가 함께 기대는 직선
    const D = nums.find(a => touch(a, M) && !sides(a).some(u => eq(Math.abs(d360(u - line)), 180))); if (!D) return null;
    const A = nums.find(a => a !== D && sides(a).some(u => eq(d360(u - line), 0))), C = nums.find(a => a !== D && a !== A); if (!A || !C || !touch(C, K)) return null;
    const a = val(A), c = val(C), d = val(D), x = 180 - a - c, y = x - d;
    const want = numbersOf(String(question.answer).replace(/<[^>]*>/g, ''));
    if (want.length !== 2 || want[0] !== x || want[1] !== y || !fits(K, x) || !fits(M, y)) return null;
    const opp = { start: (A.start + 180) % 360, span: A.span }, three = [opp, C, K];
    const first = three.find(u => !three.some(v => v !== u && eq(d360(v.start + v.span - u.start), 0))); if (!first) return null;
    const p = pad(svg, fig, 15);
    return board([A.label, D.label, C.label], '각 ㉮와 각 ㉯의 크기', [
      st(`${a}°와 마주 보는 각을 찾아요.`, `맞꼭지각 = ${a}°`, [p.mark(A, B), p.opposite(A, G, { r: 30, lab: `${a}°` })], [], OPP),
      st(`한 직선 위에 마주 보는 각 ${a}°, ${c}°, ㉮가 나란히 놓여요.`, `㉮ = 180° − ${a}° − ${c}° = ${x}°`, [p.wedge(A.c, first.start, 180, B, { r: 54, fill: .05 }), p.mark(C, G), p.mark(K, R, { lab: `${x}°` })], ['㉮'], LINE),
      st(`㉮와 마주 보는 각도 ${x}°예요.`, `맞꼭지각 = ${x}°`, [p.opposite(K, G, { r: 62, lab: `${x}°`, fill: .08 })], ['㉮'], OPP),
      st(`이 ${x}°는 ${d}°와 ㉯로 나뉘어요.`, `㉯ = ${x}° − ${d}° = ${y}°`, [p.mark(D, B), p.mark(M, R, { lab: `${y}°` })], ['㉯'], '')
    ], ['㉮', '㉯']);
  };

  /* t24 삼각형 안의 선분으로 나뉜 각 (일품 예제 4-2 판서와 같은 순서) */
  SPECS['4-1s-u2-t24'] = ({ fig, svg, ans }) => {
    const p = pad(svg, fig, 14), [g, n, d, r, m] = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'].map(p.at); if (!g || !n || !d || !r || !m) return null;
    const aN = p.arcs(n).find(isNum), aM = p.arcs(m).find(isNum), aD = p.arcs(d).find(isNum);
    const aG = p.arcs(g).find(isNum), K = p.arcs(g).find(a => !a.label); if (!aN || !aM || !aD || !aG || !K) return null;
    const x = val(aN), mm = val(aM), dd = val(aD), gg = val(aG), y = 180 - mm - dd, z = x + y, w = 180 - z - dd;
    if (w - gg !== ans || !fits(K, ans) || !eq(turn(n, d, m), y)) return null;
    return board([aN.label, aM.label, aD.label, aG.label], '각 ㄴㄱㄹ의 크기', [
      st('삼각형 ㅁㄴㄷ의 세 각의 합은 180°예요.', `각 ㅁㄴㄷ = 180° − ${mm}° − ${dd}° = ${y}°`, [p.poly([n, m, d], B), p.mark(aM, B), p.mark(aD, B), p.angle(n, d, m, G, { r: 52, lab: `${y}°` })], [], TRI),
      st(`각 ㄱㄴㄷ은 ${x}°와 ${y}°를 합한 각이에요.`, `각 ㄱㄴㄷ = ${x}° + ${y}° = ${z}°`, [p.mark(aN, B), p.angle(n, d, g, R, { r: 66, lab: `${z}°`, fill: .07 })], [], ''),
      st('삼각형 ㄱㄴㄷ의 세 각의 합은 180°예요.', `각 ㄴㄱㄷ = 180° − ${z}° − ${dd}° = ${w}°`, [p.poly([g, n, d], G, .05), p.angle(g, n, d, G, { r: 52, lab: `${w}°`, fill: .08 })], [], TRI),
      st(`${w}°에서 ${gg}°를 빼면 각 ㄴㄱㄹ이에요.`, `각 ㄴㄱㄹ = ${w}° − ${gg}° = ${ans}°`, [p.mark(aG, B), p.mark(K, R, { lab: `${ans}°` })], ['각 ㄴㄱㄹ'], '')
    ], ['각 ㄴㄱㄹ']);
  };

  /* t25 · 일품 미션 7: 두 밑각의 이등분선과 두 각의 합 */
  SPECS['4-1s-u2-t25'] = SPECS['4-1i-u2-p25-mission-7'] = ({ fig, svg, ans }) => {
    const p = pad(svg, fig, 14), [g, n, d, r, m] = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'].map(p.at); if (!g || !n || !d || !r || !m) return null;
    const A = p.arcs(g).find(isNum); if (!A) return null;
    const a = val(A), s = 180 - a, h = s / 2, total = 360 - 2 * a - h;
    if (total !== ans || !eq(turn(g, n, d), a) || !eq(turn(n, g, r), turn(n, r, d)) || !eq(turn(d, g, m), turn(d, m, n))) return null;
    const meet = cross([n, r], [d, m], true); if (!meet) return null;
    const base = along(mean([n, d]), meet, .4), top = along(mean([m, r]), meet, .15);
    return board([A.label, '선분 ㄴㄹ, 선분 ㄷㅁ은 이등분선'], '각 ㄱㅁㄷ과 각 ㄱㄹㄴ의 크기의 합', [
      st('삼각형 ㄱㄴㄷ에서 두 밑각의 합을 구해요.', `각 ㄱㄴㄷ + 각 ㄱㄷㄴ = 180° − ${a}° = ${s}°`, [p.poly([g, n, d], B, .05), p.mark(A, B), p.angle(n, g, d, B, { r: 24 }), p.angle(d, g, n, B, { r: 24 })], [A.label], TRI),
      st('이등분선은 밑각을 똑같이 둘로 나눠요. 그래서 한쪽씩 더하면 밑각의 합의 반이에요.', `각 ㄱㄴㄹ + 각 ㄱㄷㅁ = ${s}° ÷ 2 = ${h}°`, [p.angle(n, g, r, G, { r: 36, fill: .3 }), p.angle(d, g, m, G, { r: 36, fill: .3 }), p.note(base, `합 ${h}°`, G, 15)], [], '이등분하면 크기가 같아요'),
      st(`삼각형 ㄱㅁㄷ과 삼각형 ㄱㄴㄹ의 세 각의 합은 각각 180°예요. 두 삼각형 모두 각 ㄱ(${a}°)이 있어요.`, '180° + 180° = 360°', [p.poly([g, m, d], B, .07), p.poly([g, n, r], R, .07), p.angle(m, g, d, R, { r: 16, fill: .3 }), p.angle(r, g, n, R, { r: 16, fill: .3 })], [], TRI),
      st(`360°에서 ${a}° 두 개와 초록 두 각의 합 ${h}°를 빼요.`, `360° − ${a}° − ${a}° − ${h}° = ${ans}°`, [p.note(top, `합 ${ans}°`, R, 15)], ['각 ㄱㅁㄷ', '각 ㄱㄹㄴ'], '')
    ], ['각 ㄱㅁㄷ', '각 ㄱㄹㄴ']);
  };

  /* 꼬인 8꼭짓점 도형: 엇갈리는 점을 꼭짓점으로 보는 칠각형 */
  function twisted(p) {
    const hits = [];
    p.segs.forEach((s, i) => p.segs.slice(i + 1).forEach(t => { const x = cross(s, t); if (x) hits.push({ x, s, t }); }));
    if (p.segs.length !== 8 || hits.length !== 1) return null;
    const { x, s, t } = hits[0];
    const same = (a, b) => dist(a, b) < 2.5;
    let pair = null;                                        // 작은 삼각형: 엇갈린 두 변의 끝을 바로 잇는 변
    s.forEach((a, i) => t.forEach((b, j) => { if (p.segs.some(u => (same(u[0], a) && same(u[1], b)) || (same(u[0], b) && same(u[1], a)))) pair = [a, b, s[1 - i], t[1 - j]]; }));
    if (!pair) return null;
    const [t1, t2, f1, f2] = pair, ring = [f1], used = new Set([s, t]);
    let cur = f1;
    while (!same(cur, f2) && ring.length < 8) {
      const e = p.segs.find(u => !used.has(u) && (same(u[0], cur) || same(u[1], cur))); if (!e) return null;
      used.add(e); cur = same(e[0], cur) ? e[1] : e[0]; ring.push(cur);
    }
    return ring.length === 6 ? { x, t1, t2, f1, f2, hept: ring.concat([x]), outer: ring } : null;
  }

  /* t26 · 일품 확인 84: 작은 삼각형 → 맞꼭지각 → 칠각형 */
  SPECS['4-1s-u2-t26'] = SPECS['4-1i-u2-p116-practice-84'] = ({ fig, svg, ans }) => {
    const p = pad(svg, fig, 14), T = twisted(p), K = fig.unk('㉠'); if (!T || !K) return null;
    const { x, t1, t2, f1, f2, hept, outer } = T;
    const q1 = p.arcs(t1).find(isNum), q2 = p.arcs(t2).find(isNum), nums = outer.map(v => p.arcs(v).find(isNum)).filter(Boolean);
    if (!q1 || !q2 || nums.length !== 5 || !outer.some(v => dist(v, K.c) < 4)) return null;
    const u = 180 - val(q1) - val(q2), big = 360 - u, total = sum(nums.map(val)) + big;
    if (900 - total !== ans || !fits(K, ans) || !eq(turn(x, t1, t2), u)) return null;
    return board(nums.map(a => a.label).concat([q1.label, q2.label]), '㉠의 각도', [
      st(`${val(q1)}°와 ${val(q2)}°가 있는 작은 삼각형에서 남은 각을 구해요.`, `180° − ${val(q1)}° − ${val(q2)}° = ${u}°`, [p.poly([x, t1, t2], B, .1), p.mark(q1, B), p.mark(q2, B), p.angle(x, t1, t2, B, { r: 11, gap: 14, lab: `${u}°`, fill: .25, within: [x, t1, t2], size: 13 })], [], TRI),
      st(`두 선분이 만나는 점에서 ${u}°와 마주 보는 각도 ${u}°예요.`, `맞꼭지각 = ${u}°`, [p.angle(x, f1, f2, G, { r: 11, gap: 8, lab: `${u}°`, fill: .25 })], [], OPP),
      st('두 선분이 만나는 점을 꼭짓점으로 보면 ㉠이 있는 둘레는 칠각형이에요.', '180° × 5 = 900°', [p.poly(hept, G, .06)], [], '칠각형은 삼각형 5개로 나눠져요'),
      st('만나는 점에서 칠각형의 안쪽 각은 180°보다 큰 쪽이에요.', `360° − ${u}° = ${big}°`, [p.reflex(x, f1, f2, R, { r: 18, lab: `${big}°`, fill: .07 })], [], '한 바퀴는 360°'),
      st('칠각형의 합 900°에서 나머지 여섯 각을 빼면 ㉠이에요.', `㉠ = 900° − (${nums.map(a => a.label).join(' + ')} + ${big}°) = ${ans}°`, nums.map(a => p.mark(a, G)).concat([p.mark(K, R, { lab: `${ans}°` })]), ['㉠'], '')
    ], ['㉠']);
  };

  /* t33 · 일품 예제 5-4: 꼬인 도형에서 두 각의 합 */
  SPECS['4-1s-u2-t33'] = SPECS['4-1i-u2-p26-example-5-4'] = ({ fig, svg, ans }) => {
    const p = pad(svg, fig, 14), T = twisted(p); if (!T) return null;
    const { x, t1, t2, f1, f2, hept, outer } = T, [g, n] = ['ㄱ', 'ㄴ'].map(p.at);
    const nums = outer.map(v => p.arcs(v).find(isNum)).filter(Boolean);
    if (!g || !n || nums.length !== 6 || ![t1, t2].every(v => dist(v, g) < 3 || dist(v, n) < 3)) return null;
    const total = sum(nums.map(val)), u = total + 360 - 900;
    if (180 - u !== ans || !eq(turn(x, t1, t2), u) || !eq(turn(g, n, x) + turn(n, g, x), ans, 3)) return null;
    return board(nums.map(a => a.label), '각 ㄱ과 각 ㄴ의 크기의 합', [
      st('두 선분이 만나는 점에서, 두 선분이 여섯 각이 있는 둘레 쪽으로 벌어진 각을 □라 해요.', '둘레 쪽의 각 = □', [p.angle(x, f1, f2, B, { r: 15, lab: '□', fill: .25 })], [], ''),
      st('만나는 점을 꼭짓점으로 보면 바깥 둘레는 칠각형이에요.', '180° × 5 = 900°', [p.poly(hept, G, .06)].concat(nums.map(a => p.mark(a, G))), nums.map(a => a.label), '칠각형은 삼각형 5개로 나눠져요'),
      st(`만나는 점의 안쪽 각은 360° − □이고, 주어진 여섯 각의 합은 ${total}°예요.`, `${total}° + 360° − □ = 900°\n□ = ${u}°`, [p.reflex(x, f1, f2, B, { r: 24, fill: .07 }), p.note([x[0] + (g[0] < n[0] ? -62 : 62), x[1]], '360°−□', B, 14)], [], '한 바퀴는 360°'),
      st(`□와 마주 보는 각도 ${u}°예요.`, `맞꼭지각 = ${u}°`, [p.angle(x, t1, t2, R, { r: 15, lab: `${u}°`, fill: .25 })], [], OPP),
      st('각 ㄱ, 각 ㄴ이 있는 작은 삼각형의 세 각의 합은 180°예요.', `각 ㄱ + 각 ㄴ = 180° − ${u}° = ${ans}°`, [p.poly([x, t1, t2], R, .07), p.angle(g, n, x, R, { r: 17, fill: .3 }), p.angle(n, g, x, R, { r: 17, fill: .3 }), p.note([mean([g, n])[0], mean([g, n])[1] + (x[1] > g[1] ? -16 : 16)], `합 ${ans}°`, R, 15)], ['각 ㄱ', '각 ㄴ'], TRI)
    ], ['각 ㄱ', '각 ㄴ']);
  };

  /* t27 · 일품 미션 5: 직사각형 4개 사이의 사각형 */
  SPECS['4-1s-u2-t27'] = SPECS['4-1i-u2-p27-mission-5'] = ({ fig, svg, ans }) => {
    const p = pad(svg, fig, 14), K = fig.unk('㉠'), rects = p.polys.filter(x => x.length === 4);
    if (!K || rects.length !== 4 || fig.arcs.length !== 4) return null;
    const quad = around(fig.arcs.map(a => a.c)), info = fig.arcs.map(a => {
      const i = quad.indexOf(a.c), v = a.c, n1 = quad[(i + 3) % 4], n2 = quad[(i + 1) % 4];
      return { a, v, n1, n2, inner: inside(p.arcMid(a), quad), real: turn(v, n1, n2) };
    });
    const given = info.find(o => o.inner && isNum(o.a)), outs = info.filter(o => !o.inner && isNum(o.a)), k = info.find(o => o.a === K);
    if (!given || outs.length !== 2 || !k || k.inner) return null;
    const vals = outs.map(o => 180 - val(o.a)), m = val(given.a), left = 360 - vals[0] - m - vals[1];
    if (180 - left !== ans || !fits(K, ans) || !eq(given.real, m) || !outs.every((o, i) => eq(o.real, vals[i])) || !eq(k.real, left)) return null;
    const corners = o => rects.map(r => { const i = r.findIndex(q => dist(q, o.v) < 3); return i < 0 ? null : [r[(i + 3) % 4], r[(i + 1) % 4]]; }).filter(Boolean);
    if (![k, ...outs].every(o => corners(o).length === 2)) return null;
    const right = o => corners(o).map(([a, b]) => p.angle(o.v, a, b, B, { r: 10, fill: .35 }));
    const inner = (o, col, v) => p.angle(o.v, o.n1, o.n2, col, { r: 19, lab: `${v}°` });
    return board(outs.map(o => o.a.label).concat([given.a.label, '직사각형의 각 90°']), '㉠의 각도', [
      st('직사각형의 각은 90°예요. 가운데 사각형의 꼭짓점마다 직각이 2개씩 모여요.', '90° + 90° = 180°', outs.flatMap(right).concat(right(k)), [], '직사각형의 네 각은 모두 직각'),
      st(`${val(outs[0].a)}°가 있는 꼭짓점에서 가운데 사각형의 각을 구해요.`, `360° − 90° − 90° − ${val(outs[0].a)}° = ${vals[0]}°`, [p.mark(outs[0].a, G), inner(outs[0], G, vals[0])], [], '한 바퀴는 360°'),
      st(`${val(outs[1].a)}°가 있는 꼭짓점도 같은 방법으로 구해요.`, `360° − 90° − 90° − ${val(outs[1].a)}° = ${vals[1]}°`, [p.mark(outs[1].a, G), inner(outs[1], G, vals[1])], [], '한 바퀴는 360°'),
      st('가운데 사각형의 네 각의 합은 360°예요.', `360° − ${vals[0]}° − ${m}° − ${vals[1]}° = ${left}°`, [p.poly(quad, G, .06), p.mark(given.a, G), inner(k, R, left)], [], '사각형의 네 각의 합은 360°'),
      st('㉠이 있는 꼭짓점에도 직각이 2개 있어요.', `㉠ = 360° − 90° − 90° − ${left}° = ${ans}°`, [p.mark(K, R, { lab: `${ans}°` })], ['㉠'], '한 바퀴는 360°')
    ], ['㉠']);
  };

  /* t28 삼각형 꼭짓점을 지나는 세 직선 */
  SPECS['4-1s-u2-t28'] = ({ fig, svg, ans }) => {
    const p = pad(svg, fig, 14), tri = p.polys.find(x => x.length === 3); if (!tri) return null;
    const u = ['㉠', '㉡', '㉢', '㉣', '㉤'].map(s => fig.unk(s)); if (u.some(x => !x)) return null;
    const [k1, k2, k3, k4, k5] = u, vert = a => tri.find(v => dist(v, a.c) < 4);
    const T = vert(k1), L = vert(k2), Rv = vert(k4); if (!T || !L || !Rv || T === L || T === Rv || L === Rv || vert(k5) !== T || vert(k3) !== Rv) return null;
    const top = p.arcs(T).find(isNum), lefts = p.arcs(L).filter(isNum), rt = p.arcs(Rv).find(isNum);
    if (!top || lefts.length !== 2 || !rt) return null;
    const a = val(top), [l1, l2] = lefts.slice().sort((x, y) => val(y) - val(x)), r = val(rt);
    const s15 = 180 - a, v2 = 180 - val(l1) - val(l2), v4 = 180 - a - v2, v3 = 180 - r - v4;
    if (s15 + v2 + v3 + v4 !== ans || !fits(k2, v2) || !fits(k4, v4) || !fits(k3, v3) || !eq(k1.span + k5.span, s15, 3)) return null;
    const through = v => p.segs.filter(s => onSeg(v, s) && dist(v, s[0]) > 5 && dist(v, s[1]) > 5).map(s => p.line(s[0], s[1], B, 2.6));
    return board([top.label, l1.label, l2.label, rt.label], '㉠, ㉡, ㉢, ㉣, ㉤의 각도의 합', [
      st(`${a}°가 있는 꼭짓점을 지나는 직선에서 ㉠, ${a}°, ㉤은 평각을 이뤄요.`, `㉠ + ㉤ = 180° − ${a}° = ${s15}°`, through(T).concat([p.mark(top, B), p.mark(k1, R), p.mark(k5, R), p.note([T[0] + 52, T[1] + 34], `㉠+㉤ = ${s15}°`, R, 14)]), ['㉠', '㉤'], LINE),
      st(`${val(l1)}°, ㉡, ${val(l2)}°도 한 직선 위에 있어요.`, `㉡ = 180° − ${val(l1)}° − ${val(l2)}° = ${v2}°`, through(L).concat([p.mark(l1, B), p.mark(l2, B), p.mark(k2, R, { lab: `${v2}°` })]), ['㉡'], LINE),
      st('삼각형의 세 각의 합으로 ㉣을 구해요.', `㉣ = 180° − ${a}° − ${v2}° = ${v4}°`, [p.poly(around(tri), G, .08), p.mark(k4, R, { lab: `${v4}°` })], ['㉣'], TRI),
      st(`${r}°, ㉣, ㉢도 한 직선 위에 있어요.`, `㉢ = 180° − ${r}° − ${v4}° = ${v3}°`, through(Rv).concat([p.mark(rt, B), p.mark(k3, R, { lab: `${v3}°` })]), ['㉢'], LINE),
      st('구한 각을 모두 더해요.', `${s15}° + ${v2}° + ${v3}° + ${v4}° = ${ans}°`, [], ['㉠', '㉡', '㉢', '㉣', '㉤'], '')
    ], ['㉠', '㉡', '㉢', '㉣', '㉤']);
  };

  /* t29 삼각형 2개를 겹친 별 */
  SPECS['4-1s-u2-t29'] = ({ fig, svg, ans }) => {
    const p = pad(svg, fig, 15), tris = p.polys.filter(x => x.length === 3), marks = fig.texts.filter(t => /^[㉠-㉥]$/u.test(t.s));
    if (tris.length !== 2 || marks.length !== 6 || ans !== 360) return null;
    const names = tris.map(t => t.map(v => marks.slice().sort((x, y) => dist([x.x, x.y], v) - dist([y.x, y.y], v))[0].s));
    if (new Set(names.flat()).size !== 6) return null;
    const corners = (t, col) => t.map((v, i) => p.angle(v, t[(i + 1) % 3], t[(i + 2) % 3], col, { r: 13, fill: .4 }));
    const text = names.map(n => n.slice().sort().join(' + '));
    return board(['삼각형 2개를 겹친 별 모양'], '㉠~㉥의 크기의 합', [
      st('별 모양에서 삼각형 하나를 찾아요. 꼭짓점의 세 각을 더하면 180°예요.', `${text[0]} = 180°`, [p.poly(tris[0], B, .1)].concat(corners(tris[0], B)), names[0], TRI),
      st('나머지 각 3개는 다른 삼각형의 꼭짓점에 있어요.', `${text[1]} = 180°`, [p.poly(tris[1], G, .1)].concat(corners(tris[1], G)), names[1], TRI),
      st('두 삼각형의 각을 모두 더해요.', `180° × 2 = ${ans}°`, [], names.flat(), '')
    ], names.flat());
  };

  /* t30 · 일품 미션 2: 겹친 직각삼각형 2개 */
  SPECS['4-1s-u2-t30'] = SPECS['4-1i-u2-p25-mission-2'] = ({ fig, svg, ans }) => {
    const p = pad(svg, fig, 14), tris = p.polys.filter(x => x.length === 3), K = fig.unk('㉠'); if (tris.length !== 2 || !K) return null;
    const nums = fig.arcs.filter(isNum), O = nums.find(a => val(a) > 90), acute = nums.filter(a => val(a) < 90); if (!O || acute.length !== 2) return null;
    const rightAt = t => t.find((v, i) => eq(turn(v, t[(i + 1) % 3], t[(i + 2) % 3]), 90));
    for (const [A, C] of [acute, acute.slice().reverse()]) {
      const t2 = tris.find(t => t.some(v => dist(v, A.c) < 4)), t1 = tris.find(t => t !== t2); if (!t2 || !t1.some(v => dist(v, C.c) < 4)) continue;
      const a = t2.find(v => dist(v, A.c) < 4), w = t1.find(v => dist(v, C.c) < 4), H = rightAt(t2); if (!H || H === a) continue;
      const V = t2.find(v => v !== a && v !== H), Y = O.c, k = K.c; if (!V || !onSeg(Y, [a, V]) || !onSeg(k, [V, H])) continue;
      const far = t1.find(v => v !== w && onSeg(Y, [w, v])), base = t1.find(v => v !== w && onSeg(k, [w, v])); if (!far || !base) continue;
      const Z = cross([w, far], [V, H], true); if (!Z) continue;
      const g1 = val(A), o = val(O), g2 = val(C), v = 90 - g1, y = 180 - o, z = 180 - v - y, q = 180 - g2 - z;
      if (180 - q !== ans || !fits(K, ans) || !eq(turn(V, Y, Z), v) || !eq(turn(Y, V, Z), y) || !eq(turn(Z, w, k), z) || !eq(turn(k, Z, w), q)) continue;
      return board([A.label, O.label, C.label, '직각'], '㉠의 각도', [
        st(`${g1}°가 있는 직각삼각형의 나머지 한 각을 구해요.`, `180° − 90° − ${g1}° = ${v}°`, [p.poly(t2, B, .05), p.mark(A, B), p.angle(V, a, H, G, { r: 22, lab: `${v}°` })], [], TRI),
        st(`${o}°와 이웃한 각을 구해요.`, `180° − ${o}° = ${y}°`, [p.mark(O, B), p.angle(Y, V, Z, G, { r: 22, lab: `${y}°` })], [], LINE),
        st(`${v}°와 ${y}°가 있는 작은 삼각형의 남은 각이에요.`, `180° − ${v}° − ${y}° = ${z}°`, [p.poly([Y, V, Z], G, .12), p.angle(Z, Y, V, G, { r: 13, lab: `${z}°`, fill: .25 })], [], TRI),
        st(`${z}°와 마주 보는 각도 ${z}°예요.`, `맞꼭지각 = ${z}°`, [p.angle(Z, w, k, B, { r: 13, lab: `${z}°`, fill: .25, rival: k, within: [Z, w, k], size: 12 })], [], OPP),
        st(`${g2}°와 ${z}°가 있는 삼각형의 남은 각을 구해요.`, `180° − ${g2}° − ${z}° = ${q}°`, [p.poly([Z, w, k], B, .1), p.mark(C, B), p.angle(k, Z, w, G, { r: 15, lab: `${q}°`, rival: Z, within: [Z, w, k], size: 12 })], [], TRI),
        st(`㉠은 ${q}°와 한 직선을 이뤄요.`, `㉠ = 180° − ${q}° = ${ans}°`, [p.mark(K, R, { lab: `${ans}°` })], ['㉠'], LINE)
      ], ['㉠']);
    }
    return null;
  };

  /* t31 두 밑각의 이등분선 (일품 예제 4-4 판서와 같은 순서) */
  SPECS['4-1s-u2-t31'] = ({ fig, svg, ans }) => {
    const p = pad(svg, fig, 15), [g, n, d, r] = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'].map(p.at); if (!g || !n || !d || !r) return null;
    const apex = 2 * (ans - 90), h = 180 - apex, half = h / 2, K = p.arcs(r)[0], A = p.arcs(g).find(isNum);
    if (!K || !fits(K, ans) || !eq(turn(g, n, d), apex) || (apex !== 90 && (!A || val(A) !== apex)) || !eq(turn(n, g, r), turn(n, r, d)) || !eq(turn(d, g, r), turn(d, r, n))) return null;
    const mid = mean([n, d]), up = g[1] < mid[1] ? -1 : 1;
    return board([apex === 90 ? '각 ㄴㄱㄷ은 직각' : `${apex}°`, '두 밑각을 이등분'], '각 ㄴㄹㄷ의 크기', [
      st('삼각형 ㄱㄴㄷ의 세 각의 합은 180°예요. 두 밑각의 합을 구해요.', `밑각의 합 = 180° − ${apex}° = ${h}°`, [p.poly([n, g, d], B, .05), p.angle(g, n, d, B, apex === 90 ? { r: 22, lab: '90°' } : { r: 22 }), p.angle(n, d, g, B, { r: 32 }), p.angle(d, n, g, B, { r: 32 }), p.note([mid[0], mid[1] - up * 16], `파란 합 ${h}°`, B, 14)], [], TRI),
      st('선분 ㄴㄹ, 선분 ㄷㄹ이 밑각을 똑같이 둘로 나눠요. 삼각형 ㄹㄴㄷ의 두 밑각의 합은 그 절반이에요.', `${h}° ÷ 2 = ${half}°`, [p.poly([n, r, d], G, .08), p.angle(n, d, r, G, { r: 46, fill: .3 }), p.angle(d, n, r, G, { r: 46, fill: .3 }), p.note([d[0], d[1] + up * 44], `초록 합 ${half}°`, G, 14)], [], '이등분하면 크기가 반이에요'),
      st('삼각형 ㄹㄴㄷ의 세 각의 합은 180°예요.', `각 ㄴㄹㄷ = 180° − ${half}° = ${ans}°`, [p.mark(K, R, { lab: `${ans}°` })], ['각 ㄴㄹㄷ'], TRI)
    ], ['각 ㄴㄹㄷ']);
  };

  /* t32 들어간 꼭짓점이 있는 칠각형 */
  SPECS['4-1s-u2-t32'] = ({ fig, svg, ans }) => {
    const p = pad(svg, fig, 14), K = fig.unk('㉠'); if (!K || p.segs.length !== 7 || fig.arcs.length !== 7) return null;
    const base = p.segs.slice().sort((a, b) => dist(b[0], b[1]) - dist(a[0], a[1]))[0], rest = p.segs.filter(s => s !== base);
    const heads = rest.flat().filter(v => onSeg(v, base)); if (heads.length !== 2) return null;
    const chain = [heads[0]], used = new Set();
    while (used.size < rest.length) {
      const cur = chain[chain.length - 1], e = rest.find(s => !used.has(s) && (dist(s[0], cur) < 2.5 || dist(s[1], cur) < 2.5)); if (!e) return null;
      used.add(e); chain.push(dist(e[0], cur) < 2.5 ? e[1] : e[0]);
    }
    if (chain.length !== 7) return null;
    const info = chain.map((v, i) => {
      const a = p.arcs(v)[0]; if (!a) return null;
      const end = i === 0 || i === 6, n1 = chain[(i + 6) % 7], n2 = chain[(i + 1) % 7], isIn = inside(p.arcMid(a), chain), k = a === K;
      const shown = k ? ans : isNum(a) ? val(a) : null; if (shown === null) return null;
      return { a, v, n1, n2, end, isIn, k, shown, angle: end ? 180 - shown : isIn ? shown : 360 - shown };
    });
    if (info.some(x => !x)) return null;
    const ends = info.filter(x => x.end), hollow = info.filter(x => !x.end && !x.isIn), plain = info.filter(x => !x.end && x.isIn && !x.k), me = info.find(x => x.k);
    if (hollow.length !== 2 || plain.length !== 2 || !me || me.end || !me.isIn || ends.some(x => x.isIn)) return null;
    if (900 - sum(info.filter(x => !x.k).map(x => x.angle)) !== ans || !fits(K, ans)) return null;
    const terms = info.filter(x => !x.k).map(x => `${x.angle}°`).join(' + ');
    return board(info.filter(x => !x.k).map(x => x.a.label), '각 ㉠의 크기', [
      st('꺾인 선과 곧은 직선으로 둘러싸인 도형은 칠각형이에요.', '180° × 5 = 900°', [p.poly(chain, G, .07)], [], '칠각형은 삼각형 5개로 나눠져요'),
      st('직선 위에 있는 두 꼭짓점의 안쪽 각을 구해요.', ends.map(x => `180° − ${x.shown}° = ${x.angle}°`).join('\n'), ends.flatMap(x => [p.mark(x.a, B), p.angle(x.v, x.n1, x.n2, G, { r: 15, lab: `${x.angle}°`, fill: .25 })]), [], LINE),
      st('안으로 들어간 두 꼭짓점의 안쪽 각은 180°보다 커요.', hollow.map(x => `360° − ${x.shown}° = ${x.angle}°`).join('\n'), hollow.flatMap(x => [p.mark(x.a, B), p.reflex(x.v, x.n1, x.n2, G, { r: 11, lab: `${x.angle}°`, fill: .14 })]), [], '한 바퀴는 360°'),
      st('900°에서 나머지 여섯 안쪽 각을 빼면 ㉠이에요.', `㉠ = 900° − (${terms}) = ${ans}°`, plain.map(x => p.mark(x.a, G)).concat([p.mark(K, R, { lab: `${ans}°` })]), ['㉠'], '')
    ], ['㉠']);
  };

  /* t34 다각형의 바깥쪽 각의 합 */
  SPECS['4-1s-u2-t34'] = ({ fig, svg, ans }) => {
    const p = pad(svg, fig, 14), poly = p.polys[0]; if (!poly || ans !== 360) return null;
    const n = poly.length, us = fig.arcs.filter(a => /^[㉠-㉿]$/u.test(a.label)).sort((a, b) => a.label.localeCompare(b.label)); if (us.length !== n || !POLY[n]) return null;
    const info = us.map(a => { const i = poly.findIndex(v => dist(v, a.c) < 4); return i < 0 ? null : { a, v: poly[i], n1: poly[(i + n - 1) % n], n2: poly[(i + 1) % n] }; });
    if (info.some(x => !x) || info.some(x => !eq(x.a.span + turn(x.v, x.n1, x.n2), 180, 3))) return null;
    const both = x => [p.angle(x.v, x.n1, x.n2, B, { r: 15, fill: .3 }), p.mark(x.a, R, { r: 15, fill: .3 })];
    const list = us.map(a => a.label), name = POLY[n];
    return board([`변을 늘인 ${name}`], `${list.join(', ')}의 합`, [
      st(`${list[0]}이 있는 꼭짓점을 봐요. ${name}의 안쪽 각과 바깥쪽 각 ${list[0]}은 한 직선 위에 있어요.`, `안쪽 각 + ${list[0]} = 180°`, both(info[0]), [list[0]], LINE),
      st(`꼭짓점이 ${n}개이니 안쪽 각과 바깥쪽 각을 모두 더하면 180°의 ${n}배예요.`, `180° × ${n} = ${180 * n}°`, info.slice(1).flatMap(both), [], LINE),
      st(`${name}은 삼각형 ${n - 2}개로 나눌 수 있어요. 안쪽 각의 합을 구해요.`, `180° × ${n - 2} = ${180 * (n - 2)}°`, [p.poly(poly, B, .08)].concat(poly.slice(2, n - 1).map(v => p.line(poly[0], v, B, 1.8))), [], `${name} 안쪽 각의 합 = 180° × ${n - 2}`),
      st('전체에서 안쪽 각의 합을 빼면 바깥쪽 각의 합이에요.', `${list.join(' + ')} = ${180 * n}° − ${180 * (n - 2)}° = ${ans}°`, info.map(x => p.mark(x.a, R, { r: 21, fill: .12 })), list, '')
    ], list);
  };

  /* t35 · 일품 예제 6-2: 안으로 들어간 사각형 */
  SPECS['4-1s-u2-t35'] = SPECS['4-1i-u2-p28-example-6-2'] = ({ fig, svg, ans }) => {
    const p = pad(svg, fig, 14), quad = p.polys.find(x => x.length === 4), K = fig.unk('㉠'); if (!quad || !K) return null;
    const info = quad.map((v, i) => { const a = p.arcs(v)[0]; return a && { a, v, n1: quad[(i + 3) % 4], n2: quad[(i + 1) % 4], isIn: inside(p.arcMid(a), quad) }; });
    if (info.some(x => !x)) return null;
    const dent = info.find(x => !x.isIn), nums = info.filter(x => x.isIn && isNum(x.a)); if (!dent || !isNum(dent.a) || nums.length !== 2) return null;
    const o = val(dent.a), big = 360 - o, [a, b] = nums.map(x => val(x.a));
    if (360 - big - a - b !== ans || !fits(K, ans)) return null;
    return board([dent.a.label, nums[0].a.label, nums[1].a.label], '㉠의 각도', [
      st(`안으로 들어간 꼭짓점에서 도형 안쪽의 각은 ${o}°의 반대쪽이에요.`, `360° − ${o}° = ${big}°`, [p.mark(dent.a, B), p.reflex(dent.v, dent.n1, dent.n2, G, { r: 22, lab: `${big}°`, fill: .14 })], [], '한 바퀴는 360°'),
      st('이 도형은 변이 4개인 사각형이에요. 네 각의 합은 360°예요.', `㉠ + ${a}° + ${b}° + ${big}° = 360°`, [p.poly(quad, B, .06)].concat(nums.map(x => p.mark(x.a, G))), [], '사각형의 네 각의 합은 360°'),
      st('㉠을 구해요.', `㉠ = 360° − ${a}° − ${b}° − ${big}° = ${ans}°`, [p.mark(K, R, { lab: `${ans}°` })], ['㉠'], '')
    ], ['㉠']);
  };

  /* t36 · 일품 미션 7: 별 모양에서 밑변 위의 점 ㄹ */
  SPECS['4-1s-u2-t36'] = SPECS['4-1i-u2-p31-mission-7'] = ({ fig, svg, ans }) => {
    const p = pad(svg, fig, 14), [g, d, r, m, s] = ['ㄱ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅅ'].map(p.at), K = fig.unk('㉠'); if (!g || !d || !r || !m || !s || !K) return null;
    const A = [g, s, d, m].map(v => p.arcs(v).find(isNum)); if (A.some(x => !x)) return null;
    const [a, b, c, e] = A.map(val), t1 = 180 - a - e, q1 = 180 - t1, t2 = 180 - b - c, q2 = 180 - t2;
    if (180 - q1 - q2 !== ans || !fits(K, ans) || !eq(turn(r, g, m), t1) || !eq(turn(r, s, d), t2) || !eq(turn(r, d, m), 180)) return null;
    return board(A.map(x => x.label), '㉠의 각도', [
      st(`삼각형 ㄱㄹㅁ에서 두 각이 ${a}°, ${e}°예요.`, `각 ㄱㄹㅁ = 180° − ${a}° − ${e}° = ${t1}°`, [p.poly([g, r, m], B, .08), p.mark(A[0], B), p.mark(A[3], B), p.angle(r, g, m, B, { r: 54, lab: `${t1}°`, fill: .07 })], [], TRI),
      st('점 ㄷ, ㄹ, ㅁ은 한 직선 위에 있어요.', `각 ㄱㄹㄷ = 180° − ${t1}° = ${q1}°`, [p.angle(r, g, d, G, { r: 30, lab: `${q1}°`, fill: .18 })], [], LINE),
      st(`삼각형 ㅅㄷㄹ에서 두 각이 ${b}°, ${c}°예요.`, `각 ㅅㄹㄷ = 180° − ${b}° − ${c}° = ${t2}°`, [p.poly([s, d, r], G, .08), p.mark(A[1], G), p.mark(A[2], G), p.angle(r, s, d, G, { r: 66, lab: `${t2}°`, fill: .05 })], [], TRI),
      st('이번에도 직선 ㄷㅁ의 180°에서 빼요.', `각 ㅅㄹㅁ = 180° − ${t2}° = ${q2}°`, [p.angle(r, s, m, B, { r: 30, lab: `${q2}°`, fill: .18 })], [], LINE),
      st(`직선 위에 ${q1}°, ㉠, ${q2}°가 나란히 놓여요.`, `㉠ = 180° − ${q1}° − ${q2}° = ${ans}°`, [p.mark(K, R, { lab: `${ans}°`, fill: .3 })], ['㉠'], LINE)
    ], ['㉠']);
  };

  /* t37 · 일품 확인 114: 겹친 삼각형의 바깥각 두 개 */
  SPECS['4-1s-u2-t37'] = SPECS['4-1i-u2-p120-practice-114'] = ({ fig, svg, ans }) => {
    const p = pad(svg, fig, 14), K1 = fig.unk('㉠'), K2 = fig.unk('㉡'); if (!K1 || !K2 || p.segs.length !== 5) return null;
    const base = p.segs.slice().sort((x, y) => dist(y[0], y[1]) - dist(x[0], x[1])).find(s => Math.abs(s[0][1] - s[1][1]) < 1.5); if (!base) return null;
    const onEnd = v => base.some(w => dist(v, w) < 7);          // 밑변이 끝점보다 조금 더 나간 그림이 있다
    const others = p.segs.filter(s => s !== base), slants = others.filter(s => s.some(onEnd)), shorts = others.filter(s => !s.some(onEnd));   // 밑변의 양 끝에서 올라간 긴 선 2개와 짧은 선 2개
    if (slants.length !== 2 || shorts.length !== 2) return null;
    const at = v => p.arcs(v).find(isNum);
    const solve = K => {
      const cev = shorts.find(s => onSeg(K.c, s)); if (!cev) return null;
      const foot = cev.find(v => onSeg(v, base)), top = cev.find(v => v !== foot); if (!foot || !top) return null;
      const own = slants.find(s => s.some(v => dist(v, top) < 3)); if (!own) return null;       // 선분의 다른 끝에서 이어진 긴 선
      const q = own.find(v => dist(v, top) >= 3), other = slants.find(s => s !== own); if (!q || !other) return null;
      const pp = other.find(onEnd), aT = at(top), aQ = at(q), aP = pp && at(pp); if (!aT || !aQ || !aP) return null;
      const inner = 180 - val(aT) - val(aQ), ext = 180 - inner, value = val(aP) + ext;
      if (!fits(K, value) || !eq(turn(foot, top, q), inner) || !eq(turn(foot, pp, K.c), ext)) return null;
      return { K, top, foot, q, pp, aT, aQ, aP, inner, ext, value, X: K.c };
    };
    const one = solve(K1), two = solve(K2); if (!one || !two || one.value - two.value !== ans) return null;
    const tri = (o, col) => p.poly([o.top, o.foot, o.q], col, .08);
    const { aT, aQ, aP, inner, ext, value } = one;
    return board([aP.label, aT.label, aQ.label, two.aT.label], '㉠과 ㉡의 크기의 차', [
      st(`${val(aT)}°와 ${val(aQ)}°가 있는 삼각형에서 밑변 위의 각을 구해요.`, `180° − ${val(aT)}° − ${val(aQ)}° = ${inner}°`, [tri(one, B), p.mark(aT, B), p.mark(aQ, B), p.angle(one.foot, one.top, one.q, B, { r: 17, lab: `${inner}°` })], [], TRI),
      st(`${inner}°와 이웃한 각은 직선에서 빼요.`, `180° − ${inner}° = ${ext}°`, [p.angle(one.foot, one.pp, one.X, G, { r: 17, lab: `${ext}°`, fill: .22 })], [], LINE),
      st(`㉠은 ${val(aP)}°와 ${ext}°가 있는 삼각형의 바깥각이에요.`, `㉠ = ${val(aP)}° + ${ext}° = ${value}°`, [p.poly([one.pp, one.foot, one.X], G, .12), p.mark(aP, G), p.mark(one.K, R, { lab: `${value}°` })], ['㉠'], '바깥각 = 이웃하지 않는 두 각의 합'),
      st(`㉡도 같은 방법이에요. ${val(two.aT)}°와 ${val(two.aQ)}°가 있는 삼각형부터 봐요.`, `180° − ${val(two.aT)}° − ${val(two.aQ)}° = ${two.inner}°\n180° − ${two.inner}° = ${two.ext}°\n㉡ = ${val(two.aP)}° + ${two.ext}° = ${two.value}°`, [tri(two, B), p.mark(two.aT, B), p.mark(two.aQ, B), p.angle(two.foot, two.pp, two.X, G, { r: 17, lab: `${two.ext}°`, fill: .22 }), p.mark(two.K, R, { lab: `${two.value}°` })], ['㉡'], '바깥각 = 이웃하지 않는 두 각의 합'),
      st('두 각의 차를 구해요.', `${value}° − ${two.value}° = ${ans}°`, [], ['㉠', '㉡'], '')
    ], ['㉠', '㉡']);
  };

  /* t38 · 일품 예제 7-2: 가운데 다각형과 귀퉁이 삼각형 */
  SPECS['4-1s-u2-t38'] = SPECS['4-1i-u2-p30-example-7-2'] = ({ fig, svg, ans, prompt }) => {
    const p = pad(svg, fig, 14), us = fig.arcs.filter(a => /^[㉠-㉿]$/u.test(a.label)).sort((a, b) => a.label.localeCompare(b.label));
    const n = us.length / 2; if (![3, 4].includes(n) || p.segs.length !== 2 * n) return null;
    const ends = s => s.map(v => us.find(a => dist(a.c, v) < 4));
    const tris = [];
    p.segs.forEach(s => {
      if (ends(s).some(a => !a)) return;
      const [t, u] = s.map(v => p.segs.find(x => x !== s && x.some(w => dist(w, v) < 3)));
      const X = t && u && cross(t, u);
      if (X) tris.push({ X, a: s[0], b: s[1], arcs: ends(s), farA: t.find(w => dist(w, s[0]) >= 3), farB: u.find(w => dist(w, s[1]) >= 3) });
    });
    if (tris.length !== n || new Set(tris.flatMap(t => t.arcs)).size !== 2 * n) return null;
    const text = prompt.cloneNode(true); text.querySelectorAll('svg').forEach(x => x.remove());
    const known = [...text.textContent.matchAll(/([㉠-㉿])의 크기가\s*(\d+)°/gu)].map(m => ({ s: m[1], v: +m[2] }));
    const all = 180 * n - 180 * (n - 2), cut = sum(known.map(k => k.v));
    if (all - cut !== ans) return null;
    const list = us.map(a => a.label), name = POLY[n], rule = n === 3 ? TRI : '사각형의 네 각의 합은 360°';
    const steps = [
      st(`표시한 각은 귀퉁이의 삼각형 ${n}개에 2개씩 있어요. 삼각형의 각을 모두 더해요.`, `180° × ${n} = ${180 * n}°`, tris.map(t => p.poly([t.X, t.a, t.b], G, .1)), [], TRI),
      st(`삼각형마다 남은 각 하나는 가운데 ${name}의 각과 마주 보는 각이에요.`, '맞꼭지각은 크기가 같아요', tris.flatMap(t => [p.angle(t.X, t.a, t.b, G, { r: 13, fill: .45 }), p.angle(t.X, t.farA, t.farB, B, { r: 15, fill: .4 })]), [], OPP),
      st(`그래서 남은 각 ${n}개의 합은 가운데 ${name}의 ${n === 3 ? '세' : '네'} 각의 합과 같아요.`, `남은 각의 합 = ${180 * (n - 2)}°`, [p.poly(around(tris.map(t => t.X)), B, .12)], [], rule),
      st('삼각형의 각 전체에서 남은 각의 합을 빼요.', `${list.join(' + ')} = ${180 * n}° − ${180 * (n - 2)}° = ${all}°`, us.map(a => p.mark(a, R, { r: a.r, fill: .3 })), known.length ? [] : list, '')
    ];
    if (known.length) steps.push(st('크기를 알고 있는 각은 빼요.', `${all}° − ${known.map(k => `${k.v}°`).join(' − ')} = ${ans}°`, known.map(k => { const a = us.find(x => x.label === k.s); return p.mark(a, B, { lab: `${k.v}°` }); }), known.map(k => `${k.v}°`), ''));
    return board(known.length ? known.map(k => `${k.s} = ${k.v}°`) : [`삼각형 ${n}개`, `가운데 ${name}`], known.length ? '나머지 표시한 각의 합' : `${list.join(', ')}의 합`, steps, known.length ? [] : list);
  };

  /* 90° 돌린 유사문제는 그림 요소가 <g data-figure-variety transform="matrix(…)">로 묶인다.
     판서 층이 그 묶음 밖(svg 바로 아래)에 붙으면 좌표를 같은 행렬로 옮긴다. 공용 코드가 묶음 안에 붙이게 되면 옮기지 않는다. */
  function quarterGroup(svg) { return svg.querySelector(':scope > g[data-figure-variety][transform]'); }
  function layerInsideGroup() {
    const box = document.createElement('div'); box.innerHTML = '<svg><g data-figure-variety="rot90" transform="matrix(0 1 -1 0 0 0)"></g></svg>';
    FM.paintFigure(box, [], 0, { arcs: [], texts: [] });
    return Boolean(box.querySelector('g[data-figure-variety] .ad-layer'));
  }
  function turned(result, svg) {
    const group = result && quarterGroup(svg); if (!group || layerInsideGroup()) return result;
    const m = numbersOf(group.getAttribute('transform')); if (m.length !== 6) return null;
    const P = q => [m[0] * q[0] + m[2] * q[1] + m[4], m[1] * q[0] + m[3] * q[1] + m[5]];
    const A = (c, a) => FM.ang(P(c), P(FM.pt(c, 10, a)));
    const move = op => {
      if (op.k === 'w') { const a0 = A(op.c, op.a0); return Object.assign({}, op, { c: P(op.c), a0, a1: a0 + (op.a1 - op.a0) }, op.la === undefined ? {} : { la: A(op.c, op.la) }); }
      if (op.k === 'poly') return Object.assign({}, op, { pts: op.pts.map(P) });
      if (op.k === 'l') return Object.assign({}, op, { p: P(op.p), q: P(op.q) });
      return Object.assign({}, op, { c: P(op.c) });
    };
    result.steps.forEach(s => { s.ops = s.ops.map(move); });
    return result;
  }
  Object.keys(SPECS).forEach(id => { root.AdvisorBoardSpecs[id] = args => turned(SPECS[id](args), args.svg); });
})(window);
