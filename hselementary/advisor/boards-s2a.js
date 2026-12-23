/* 실력 4-1 2단원 각도 판서 — t1~t18 묶음. AdvisorBoardSpecs[문항 id] = ({ fig, svg, ans, question, prompt }) => 판서 | null
   모든 값은 그림의 선·글자와 지문에서 읽어 계산하고, 저장된 답과 다르면 만들지 않는다. 그림이 뒤집히거나 돌아가므로 방향 말은 쓰지 않는다. */
(function (root) {
  'use strict';
  const { st, B, G, R, FM } = root.AdvisorBoardKit, SPECS = root.AdvisorBoardSpecs;

  /* ---------- 그림 읽기 ---------- */
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const mod = a => ((a % 360) + 360) % 360;
  const gap = (a, b) => { const d = mod(a - b); return Math.min(d, 360 - d); };
  const near = (x, y, t) => Math.abs(x - y) <= (t || 1.5);
  const sum = list => list.reduce((s, x) => s + x, 0);
  const plus = list => list.join(' + ');
  const down = n => Array.from({ length: n }, (_, i) => n - i);            // n, n-1, …, 1
  const own = (svg, sel) => [...svg.querySelectorAll(sel)].filter(n => !n.closest('.ad-layer'));
  const matOf = (el, svg) => {
    const list = [];
    for (let n = el; n && n !== svg; n = n.parentNode) { const c = n.transform && n.transform.baseVal.consolidate(); if (c) list.push(c.matrix); }
    return p => list.reduce((q, m) => [m.a * q[0] + m.c * q[1] + m.e, m.b * q[0] + m.d * q[1] + m.f], p);
  };
  const pairsOf = s => { const n = (String(s).match(/-?\d+(?:\.\d+)?/g) || []).map(Number), out = []; for (let i = 0; i + 1 < n.length; i += 2) out.push([n[i], n[i + 1]]); return out; };
  const polygons = svg => own(svg, 'polygon').map(el => pairsOf(el.getAttribute('points')).map(matOf(el, svg)));
  /* 선분: line · polygon · path(M L H V Z). 각도 호와 직각 표시처럼 짧은 선은 뺀다 */
  function segments(svg) {
    const out = [];
    own(svg, 'line,polygon,path').forEach(el => {
      const T0 = matOf(el, svg), dash = /dasharray/.test(el.getAttribute('style') || '') || el.hasAttribute('stroke-dasharray');
      const add = (p, q) => { const a = T0(p), b = T0(q); if (dist(a, b) > 16) out.push({ a, b, dash }); };
      if (el.tagName === 'line') add([+el.getAttribute('x1'), +el.getAttribute('y1')], [+el.getAttribute('x2'), +el.getAttribute('y2')]);
      else if (el.tagName === 'polygon') { const p = pairsOf(el.getAttribute('points')); p.forEach((v, i) => add(v, p[(i + 1) % p.length])); }
      else {
        const d = el.getAttribute('d') || ''; if (el.hasAttribute('data-angle') || /[ACQST]/i.test(d)) return;
        let cur = null, first = null;
        (d.match(/[MLHVZ][^MLHVZ]*/gi) || []).forEach(tok => {
          const c = tok[0].toUpperCase(), n = (tok.slice(1).match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
          const to = p => { add(cur, p); cur = p; };
          if (c === 'M') { cur = first = [n[0], n[1]]; for (let i = 2; i + 1 < n.length; i += 2) to([n[i], n[i + 1]]); }
          else if (c === 'L') for (let i = 0; i + 1 < n.length; i += 2) to([n[i], n[i + 1]]);
          else if (c === 'H') n.forEach(x => to([x, cur[1]]));
          else if (c === 'V') n.forEach(y => to([cur[0], y]));
          else if (c === 'Z') to(first);
        });
      }
    });
    return out;
  }
  const textsOf = svg => own(svg, 'text').map(el => ({ s: el.textContent.trim(), p: matOf(el, svg)([+el.getAttribute('x'), +el.getAttribute('y')]) }));
  const onSeg = (p, s) => {
    const dx = s.b[0] - s.a[0], dy = s.b[1] - s.a[1], L0 = Math.hypot(dx, dy);
    const t = ((p[0] - s.a[0]) * dx + (p[1] - s.a[1]) * dy) / (L0 * L0), h = Math.abs((p[0] - s.a[0]) * dy - (p[1] - s.a[1]) * dx) / L0;
    return h < 1.2 && t > -1.2 / L0 && t < 1 + 1.2 / L0;
  };
  const meet = (s, t) => {
    const d = (s.a[0] - s.b[0]) * (t.a[1] - t.b[1]) - (s.a[1] - s.b[1]) * (t.a[0] - t.b[0]);
    if (Math.abs(d) < 1) return null;
    const p = FM.isect(s.a, s.b, t.a, t.b);
    return onSeg(p, s) && onSeg(p, t) ? p : null;
  };
  function points(segs) {
    const out = [], add = p => { if (!out.some(q => dist(p, q) < 2.5)) out.push(p); };
    segs.forEach(s => { add(s.a); add(s.b); });
    segs.forEach((s, i) => segs.slice(i + 1).forEach(t => { const p = meet(s, t); if (p) add(p); }));
    return out;
  }
  function raysAt(O, segs) {
    const out = [];
    segs.forEach(s => {
      if (!onSeg(O, s)) return;
      [s.a, s.b].forEach(end => {
        if (dist(O, end) < 3) return;
        const a = FM.ang(O, end), len = dist(O, end), old = out.find(r => gap(r.a, a) < 2);
        if (!old) out.push({ a, end, len }); else if (len > old.len) Object.assign(old, { len, end });
      });
    });
    return out.sort((x, y) => x.a - y.a);
  }
  const letterAt = (texts, p, max) => {
    const t = texts.filter(x => /^[ㄱ-ㅎ]$/u.test(x.s)).sort((x, y) => dist(x.p, p) - dist(y.p, p))[0];
    return t && dist(t.p, p) < (max || 24) ? t : null;
  };
  /* 반직선이 가장 많이 모인 점과 그 반직선(끝 글자로 이름 붙임) */
  function hubOf(svg) {
    const segs = segments(svg), texts = textsOf(svg);
    const best = points(segs).map(p => ({ p, n: raysAt(p, segs).length })).sort((x, y) => y.n - x.n)[0];
    if (!best) return null;
    const rays = raysAt(best.p, segs); rays.forEach(r => { const t = letterAt(texts, r.end); r.name = t ? t.s : ''; });
    const by = {}; rays.forEach(r => { if (r.name) by[r.name] = r; });
    return { O: best.p, rays, by, segs, texts, len: Math.min(...rays.map(r => r.len)) };
  }
  /* 한쪽에 펼쳐진 부채꼴: 기준 반직선에서 시계 반대 방향으로 d(0~span) */
  const fan = (rays, span) => {
    for (const b of rays) {
      const list = rays.map(r => Object.assign({}, r, { d: mod(r.a - b.a + 2) - 2 }));
      if (list.every(r => r.d <= span + 1.5) && list.some(r => near(r.d, span))) return list.sort((x, y) => x.d - y.d);
    }
    return null;
  };
  const textOf = prompt => { const c = prompt.cloneNode(true); c.querySelectorAll('svg,.ad-question-marks').forEach(n => n.remove()); return c.textContent.replace(/\s+/g, ' '); };

  /* ---------- 판서 도형 ---------- */
  const W = (c, a0, a1, r, col, o) => Object.assign({ k: 'w', c, a0, a1, r, col, fill: .12 }, o || {});
  const midOf = (p, q) => (mod(q - p) <= 180 ? p + mod(q - p) / 2 : q + mod(p - q) / 2);
  /* 두 방향 사이의 작은 쪽 각 */
  const V = (c, p, q, r, col, o) => (mod(q - p) <= 180 ? W(c, p, p + mod(q - p), r, col, o) : W(c, q, q + mod(p - q), r, col, o));
  const A = (c, p, q, r, col, o) => V(c, p, q, r, col, Object.assign({ fill: 0 }, o || {}));     // 호만
  const T = (c, s, col, size) => ({ k: 't', c, s, col, size: size || 12 });
  const L = (p, q, col, w) => ({ k: 'l', p, q, col, w: w || 2.4 });
  const dot = (p, col) => W(p, 0, 350, 3.5, col, { fill: .9 });
  const spec = (given, ask, steps) => ({ given, ask, steps, answerStep: { ops: [], hl: [] } });

  /* t1 네 변의 길이가 같은 사각형: 작은 쪽 각이 같은 것 */
  SPECS['4-1s-u2-t1'] = ({ svg, question }) => {
    const polys = polygons(svg).map(p => ({ p, x: sum(p.map(v => v[0])) / p.length }));
    const labels = textsOf(svg).filter(t => /^[①-⑨]$/u.test(t.s)).sort((a, b) => a.p[0] - b.p[0]);
    if (polys.length !== 4 || labels.length !== 4 || polys.some(q => q.p.length !== 4)) return null;
    const list = polys.sort((a, b) => a.x - b.x).map(({ p }, i) => {
      const angs = p.map((v, k) => gap(FM.ang(v, p[(k + 3) % 4]), FM.ang(v, p[(k + 1) % 4]))), m = Math.min(...angs), k = angs.findIndex(x => x - m < .6);
      return { p, no: labels[i].s, deg: Math.round(m), v: p[k], a: FM.ang(p[k], p[(k + 3) % 4]), b: FM.ang(p[k], p[(k + 1) % 4]) };
    }).sort((a, b) => a.no.localeCompare(b.no));
    const ans = String(question.answer).replace(/<[^>]*>/g, '').trim(), want = (ans.match(/[①-⑨]/gu) || []).sort().join('');
    const same = list.filter(x => list.some(y => y !== x && Math.abs(x.deg - y.deg) <= 1));
    if (same.length !== 2 || same.map(x => x.no).sort().join('') !== want) return null;
    const d = same[0].deg, end = '①③⑥⑦⑧'.includes(ans.slice(-1)) ? '이에요' : '예요';
    return spec(['길이가 같은 네 선분'], '모양이 같은 도형', [
      st('네 변의 길이가 모두 같아도 각의 크기가 다르면 모양이 달라져요. 각의 크기를 비교해요.', '', list.map(x => ({ k: 'poly', pts: x.p, col: B, fill: .06 })), [], '네 변이 같으면 각의 크기가 모양을 정해요'),
      st('도형마다 작은 쪽 각을 각도기로 재어요.', list.map(x => `${x.no} ${x.deg}°`).join(', '), list.map(x => V(x.v, x.a, x.b, 15, G, { lab: `${x.deg}°`, lr: x.deg > 80 ? 29 : 33, size: 12 })), [], ''),
      st(`작은 쪽 각이 ${d}°로 같은 두 도형은 돌리거나 뒤집으면 꼭 맞아요. 그래서 ${ans}${end}.`, same.map(x => `${x.no} ${x.deg}°`).join(' = '), same.map(x => ({ k: 'poly', pts: x.p, col: R, fill: .16 })), [], '')
    ]);
  };

  /* t2 · 일품 19쪽 7: 삼각형 안의 180°보다 작은 각 */
  const inTriangle = ({ svg, ans }) => {
    const segs = segments(svg), texts = textsOf(svg);
    const info = points(segs).map(p => {
      const rays = raysAt(p, segs), n = rays.length;
      let flat = 0; rays.forEach((r, i) => rays.slice(i + 1).forEach(q => { if (near(gap(r.a, q.a), 180, 1)) flat++; }));
      return { p, rays, n, flat, count: n * (n - 1) / 2 - flat, isEnd: segs.some(s => dist(s.a, p) < 2.5 || dist(s.b, p) < 2.5), t: letterAt(texts, p, 30) };
    });
    const corners = ['ㄱ', 'ㄴ', 'ㄷ'].map(s => info.find(x => x.t && x.t.s === s && x.flat === 0 && x.n >= 3));
    if (corners.some(x => !x)) return null;
    const inner = info.filter(x => !corners.includes(x) && x.isEnd && x.n >= 2), cross = info.filter(x => !corners.includes(x) && !x.isEnd);
    const s1 = sum(corners.map(x => x.count)), s2 = sum(inner.map(x => x.count)), s3 = sum(cross.map(x => x.count));
    if (corners.length + inner.length + cross.length !== info.length || s1 + s2 + s3 !== ans || !inner.length) return null;
    const mx = sum(corners.map(x => x.p[0])) / 3;
    const badge = (x, col) => T([x.t.p[0] + (mx >= x.t.p[0] - 1 ? 30 : -30), x.t.p[1] - 1], `${x.count}개`, col, 12);
    const wide = x => {            // 가장 벌어진 틈의 가운데 방향
      let best = null;
      x.rays.forEach((r, i) => { const span = mod(x.rays[(i + 1) % x.n].a - r.a) || 360; if (!best || span > best.span) best = { span, mid: r.a + span / 2 }; });
      return best.mid;
    };
    const full = (x, col) => {      // 꼭짓점의 가장 큰 각
      let best = null;
      x.rays.forEach(r => x.rays.forEach(q => { const g = gap(r.a, q.a); if (!best || g > best.g) best = { g, r, q }; }));
      return V(x.p, best.r.a, best.q.a, 24, col);
    };
    const first = corners[0], names = corners.slice(1).map(x => x.t.s).join(', ');
    const steps = [
      st(`각이 생기는 점마다 세요. 꼭짓점 ${first.t.s}에서 나가는 반직선은 ${first.n}개라 각이 ${first.count}개예요.`, `${plus(down(first.n - 1))} = ${first.count}(개)`,
        [...first.rays.map(r => L(first.p, r.end, R, 2.6)), full(first, R), badge(first, R)], [], '반직선 2개가 각 1개를 만들어요'),
      st(`다른 꼭짓점 ${names}에서도 같은 방법으로 세요.`, `${plus(corners.map(x => x.count))} = ${s1}(개)`,
        corners.slice(1).flatMap(x => [full(x, B), badge(x, B)]), [], ''),
      st(`삼각형 안에서 선분이 꺾이거나 모이는 점 ${inner.length}곳을 세요.`, `${plus(inner.map(x => x.count))} = ${s2}(개)`,
        inner.flatMap(x => [dot(x.p, G), T(FM.pt(x.p, 15, wide(x)), `${x.count}개`, G, 11)]), [], '')
    ];
    if (cross.length) steps.push(st('두 선분이 엇갈려 만나는 점에서는 일직선이 되는 180° 각을 빼고 세요.', cross.map(x => `${x.n * (x.n - 1) / 2} − ${x.flat} = ${x.count}(개)`).join(', '),
      cross.flatMap(x => [...x.rays.map((r, i) => W(x.p, r.a, r.a + mod(x.rays[(i + 1) % x.n].a - r.a), 11, i % 2 ? G : R, { fill: .28 })), T(FM.pt(x.p, 26, wide(x)), `${x.count}개`, R, 11)]), ['180°'], '180°보다 작은 각만 세요'));
    steps.push(st('점마다 센 각을 모두 더해요.', `${plus([s1, s2, s3].slice(0, cross.length ? 3 : 2))} = ${ans}(개)`, [], ['180°'], ''));
    return spec(['삼각형 ㄱㄴㄷ 안에 그은 선분'], '180°보다 작은 각의 수', steps);
  };
  SPECS['4-1s-u2-t2'] = SPECS['4-1i-u2-p19-mission-7'] = inTriangle;

  /* t3 평행사변형: 예각이 가장 많을 때 둔각 */
  SPECS['4-1s-u2-t3'] = ({ svg, ans }) => {
    const quad = polygons(svg)[0], tg = textsOf(svg).find(t => t.s === 'ㄱ'), segs = segments(svg);
    if (!quad || quad.length !== 4 || !tg) return null;
    const di = quad.map((p, i) => i).sort((i, j) => dist(quad[i], tg.p) - dist(quad[j], tg.p))[0];
    const D = quad[di], P = quad[(di + 2) % 4], n1 = quad[(di + 1) % 4], n2 = quad[(di + 3) % 4];
    const dash = segs.find(s => s.dash); if (!dash || dist(dash.a, P) > 2) return null;
    const E = dash.b, C = onSeg(E, { a: D, b: n1 }) ? n2 : n1, Q = C === n1 ? n2 : n1;
    const F = segs.filter(s => !s.dash && dist(s.a, P) < 2 && dist(s.b, D) > 3 && dist(s.b, C) > 3 && onSeg(s.b, { a: D, b: C })).map(s => s.b).sort((x, y) => dist(x, D) - dist(y, D));
    const at = (v, p, q) => gap(FM.ang(v, p), FM.ang(v, q));
    if (!F.length || at(D, Q, C) <= 91 || !near(at(E, P, Q), 90, 1) || 2 + F.length !== ans) return null;
    const corner = (v, p, q, col, r, lab, lr) => V(v, FM.ang(v, p), FM.ang(v, q), r, col, lab ? { lab, lr, size: 12 } : {});
    const gapMid = (v, ends) => {      // 가장 넓은 틈의 가운데 (글씨를 쓸 자리)
      const a = ends.map(e => FM.ang(v, e)), a0 = a[0], rel = a.map(x => mod(x - a0 + 180) - 180).sort((x, y) => x - y);
      let best = null; for (let i = 0; i + 1 < rel.length; i++) if (!best || rel[i + 1] - rel[i] > best.w) best = { w: rel[i + 1] - rel[i], m: a0 + (rel[i] + rel[i + 1]) / 2 };
      return best.m;
    };
    const atP = FM.pt(P, 54, gapMid(P, [Q, E, D, ...F, C])), no = '①②③④⑤⑥⑦⑧⑨';
    const square = (v, p, q) => { const u = FM.pt(v, 9, FM.ang(v, p)), w = FM.pt(v, 9, FM.ang(v, q)); return { k: 'poly', pts: [v, u, [u[0] + w[0] - v[0], u[1] + w[1] - v[1]], w], col: B, fill: .25 }; };
    return spec(['각 ㄱ은 둔각', '점선과 변 사이의 직각'], '둔각의 개수', [
      st('각 ㄱ이 둔각이면 마주 보는 꼭짓점의 각도 둔각이고, 다른 두 꼭짓점의 각은 예각이에요.', '', [corner(D, Q, C, B, 20, '둔각', 40), corner(P, Q, C, B, 22), T(atP, '둔각', B, 12), corner(Q, D, P, G, 18, '예각', 40), corner(C, D, P, G, 18, '예각', 56)], ['각 ㄱ은 둔각'], '평행사변형은 마주 보는 각의 크기가 같아요'),
      st('점선은 변과 직각으로 만나요. 직각은 둔각이 아니에요.', '직각 = 90°', [square(E, P, Q), square(E, P, D), square(P, E, C)], [], '둔각은 90°보다 크고 180°보다 작아요'),
      st('두 꼭짓점에서는 꼭짓점 전체의 각만 둔각이에요. 선분이 나눈 각은 예각이 되게 그릴 수 있어요.', '1 + 1 = 2(개)', [corner(P, Q, C, R, 28), T(FM.pt(P, 78, gapMid(P, [Q, E, D, ...F, C])), no[0], R, 15), corner(D, Q, C, R, 28), T(FM.pt(D, 64, gapMid(D, [Q, P, C])), no[1], R, 15)], [], ''),
      st(`각 ㄱ이 있는 변 위의 점 ${F.length}곳은 직선 180°를 둘로 나눠요. 한 각이 예각이면 다른 각은 둔각이에요.`, `점마다 1개 → ${F.length}개`,
        F.flatMap((f, i) => { const other = at(f, P, D) > at(f, P, C) ? D : C; return [corner(f, P, other, R, 13), T(FM.pt(f, 24, midOf(FM.ang(f, P), FM.ang(f, other))), no[i + 2], R, 13)]; }), ['예각'], '직선(평각)은 180°'),
      st('둔각을 모두 더해요.', `1 + 1 + ${F.length} = ${ans}(개)`, [], ['둔각의 개수'], '')
    ]);
  };

  /* t5 직각을 똑같이 나눈 그림의 예각 */
  const fromRay = (hub, base, others, r0, dr, col) => others.map((r, i) => A(hub.O, base.a, r.a, r0 + dr * i, col));
  const letterOrder = list => list.slice().sort((x, y) => x.name.localeCompare(y.name));
  SPECS['4-1s-u2-t5'] = ({ svg, ans, prompt }) => {
    const hub = hubOf(svg); if (!hub) return null;
    const f = fan(hub.rays, 90), parts = +(textOf(prompt).match(/(\d+)개의 각으로/u) || [])[1];
    const o = letterAt(hub.texts, hub.O, 20);
    if (!f || !o || f.length !== parts + 1 || f.some(r => !r.name)) return null;
    const m = f.length, total = m * (m - 1) / 2; if (total - 1 !== ans) return null;
    const list = letterOrder(f), [first, second] = list, last = list[m - 1], dr = (hub.len * .74 - 28) / (m - 2);
    return spec([`직각을 똑같이 ${parts}개로 나눔`], '예각의 수', [
      st(`점 ${o.s}에서 나간 반직선을 세어요.`, `반직선 ${m}개`, list.map(r => L(hub.O, r.end, B, 2.6)), [], '반직선 2개가 각 1개를 만들어요'),
      st(`반직선 ${o.s}${first.name}과 다른 반직선으로 만든 각은 ${m - 1}개예요.`, `${m - 1}개`, [L(hub.O, first.end, R, 3), ...fromRay(hub, first, list.slice(1), 28, dr, R)], [], ''),
      st('다음 반직선부터는 앞에서 센 각을 빼므로 하나씩 줄어요.', `${plus(down(m - 1))} = ${total}(개)`, [L(hub.O, second.end, G, 3), ...fromRay(hub, second, list.slice(2), 28 + dr / 2, dr, G)], [], ''),
      st(`이 가운데 각 ${first.name}${o.s}${last.name}은 직각이라 예각이 아니에요.`, '직각 1개', [A(hub.O, first.a, last.a, hub.len * .86, R), T(FM.pt(FM.pt(hub.O, hub.len * .6, last.a), 14, last.a + (mod(first.a - last.a) < 180 ? -90 : 90)), '직각', R, 14)], ['직각'], '예각은 90°보다 작은 각'),
      st('전체에서 직각 1개를 빼요.', `${total} − 1 = ${ans}(개)`, [], ['예각'], '')
    ]);
  };

  /* t7 평각을 똑같이 나눈 그림의 예각 */
  const sectors = (hub, f, r, col, label) => f.slice(0, -1).map((x, i) => T(FM.pt(hub.O, r, f[0].a + (x.d + f[i + 1].d) / 2), label(i), col, 11));
  SPECS['4-1s-u2-t7'] = ({ svg, ans, prompt }) => {
    const hub = hubOf(svg); if (!hub) return null;
    const f = fan(hub.rays, 180), n = +(textOf(prompt).match(/(\d+)개의 각으로/u) || [])[1];
    if (!f || !n || f.length !== n + 1) return null;
    const u = 180 / n, sizes = down(n).reverse().filter(k => k * u < 90), counts = sizes.map(k => n - k + 1);
    if (!Number.isInteger(u) || sum(counts) !== ans || sizes.length > 4) return null;
    let base = 22;
    const groups = sizes.map((k, j) => {
      const r0 = base; base += (k - 1) * 5.5 + 10;
      return st(`작은 각 ${k}개로 된 각은 ${k * u}°라서 예각이에요.`, `${counts[j]}개`,
        Array.from({ length: n - k + 1 }, (_, i) => W(hub.O, f[0].a + i * u + 2, f[0].a + (i + k) * u - 2, r0 + (i % k) * 5.5, [R, G, B, 'amber'][j], { fill: 0 })), ['예각'], '예각은 90°보다 작은 각');
    });
    const big = sizes.length + 1;
    return spec([`평각을 똑같이 ${n}개로 나눔`], '크고 작은 예각의 수', [
      st(`평각 180°를 똑같이 ${n}개로 나눈 작은 각 하나의 크기를 구해요.`, `180° ÷ ${n} = ${u}°`, sectors(hub, f, hub.len * .9, B, () => `${u}°`), [`${n}개`], '평각 = 180°'),
      ...groups,
      st(`작은 각 ${big}개부터는 ${big * u}° 이상이라 예각이 아니에요. 센 것을 더해요.`, `${plus(counts)} = ${ans}(개)`, [], ['예각'], '')
    ]);
  };

  /* t9 두 직각을 나눈 그림의 둔각 */
  SPECS['4-1s-u2-t9'] = ({ svg, ans, prompt }) => {
    const hub = hubOf(svg); if (!hub) return null;
    const f = fan(hub.rays, 180), m = textOf(prompt).match(/(\d+)개의 각과 (\d+)개의 각/u);
    if (!f || !m) return null;
    const mid = f.findIndex(r => near(r.d, 90)), p = mid, q = f.length - 1 - mid;
    if (mid < 0 || [p, q].sort().join() !== [+m[1], +m[2]].sort().join()) return null;
    const u = 90 / p, v = 90 / q, deg = f.map((_, i) => (i <= p ? i * u : 90 + (i - p) * v));
    if (f.some((r, i) => !near(r.d, deg[i]))) return null;
    const pairs = [];
    deg.forEach((a, i) => deg.forEach((b, j) => { if (j > i && b - a > 90.5 && b - a < 179.5) pairs.push({ i, j, v: Math.round(b - a) }); }));
    if (pairs.length !== ans) return null;
    const step = Math.min(18, 72 / Math.max(1, pairs.length - 1));
    const arcs = (list, offset, col) => list.map((x, k) => {
      const a0 = f[0].a + deg[x.i], a1 = f[0].a + deg[x.j], k2 = k + offset, r = 32 + k2 * step;
      return W(hub.O, a0 + 1, a1 - 1, r, col, { fill: 0, lab: `${x.v}°`, la: a0 + (a1 - a0) * (pairs.length > 5 ? .2 + .6 * ((k2 * 3) % 7) / 6 : .5), lr: r, size: 11 });
    });
    const one = pairs.filter(x => x.i === 0), rest = pairs.filter(x => x.i > 0);
    const list = l => l.map(x => `${x.v}°`).join(', ');
    return spec([`직각을 ${m[1]}개로 나눔`, `직각을 ${m[2]}개로 나눔`], '둔각의 개수', [
      st('두 직각의 작은 각 하나의 크기를 각각 구해요.', [...new Set([`90° ÷ ${p} = ${u}°`, `90° ÷ ${q} = ${v}°`])].join(', '), f.slice(0, -1).map((x, i) => T(FM.pt(hub.O, hub.len * .95, f[0].a + (deg[i] + deg[i + 1]) / 2), `${i < p ? u : v}°`, B, 11)), ['직각'], '직각은 90°'),
      st('둔각은 90°보다 크고 180°보다 작아요. 먼저 가로선의 한쪽 반직선에서 시작하는 둔각을 찾아요.', list(one), [L(hub.O, f[0].end, R, 3), ...arcs(one, 0, R)], ['둔각'], '둔각: 90°보다 크고 180°보다 작은 각'),
      st('다른 반직선에서 시작하는 둔각도 빠짐없이 찾아요.', list(rest), arcs(rest, one.length, G), [], ''),
      st('찾은 둔각을 세어요.', `${one.length} + ${rest.length} = ${ans}(개)`, [], ['둔각의 개수'], '')
    ]);
  };

  /* t10 · 일품 19쪽 6: 선분 위의 한 점에서 그은 선분 */
  const aroundPoint = ({ svg, ans, prompt }) => {
    const hub = hubOf(svg); if (!hub) return null;
    const n = +(textOf(prompt).match(/(\d+)개의 선분/u) || [])[1], m = hub.rays.length, o = letterAt(hub.texts, hub.O, 32);
    const g = hub.by['ㄱ'], d = hub.by['ㄴ'];
    if (!o || !g || !d || m !== n + 2 || hub.rays.some(r => !r.name)) return null;
    let flat = 0; hub.rays.forEach((r, i) => hub.rays.slice(i + 1).forEach(q => { if (near(gap(r.a, q.a), 180, 2)) flat++; }));
    const total = m * (m - 1) / 2; if (flat !== 1 || !near(gap(g.a, d.a), 180, 1) || total - 1 !== ans) return null;
    const list = letterOrder(hub.rays), r0 = dist(hub.O, o.p) > 20 ? 36 : 25, dr = (hub.len * .82 - r0) / (m - 2);
    /* 180° 반원은 선분이 적게 지나는 쪽에 그린다 */
    const side = hub.rays.filter(r => { const x = mod(r.a - g.a); return x > 1 && x < 179; }).length <= (m - 2) / 2 ? g.a : g.a + 180;
    return spec(['선분 ㄱㄴ', `그은 선분 ${n}개`], '180°보다 작은 각의 수', [
      st(`점 ${o.s}에서 나가는 반직선은 ${o.s}ㄱ, ${o.s}ㄴ과 그은 선분 ${n}개예요.`, `2 + ${n} = ${m}(개)`, list.map(r => L(hub.O, r.end, B, 2.6)), [`${n}개`], '반직선 2개가 각 1개를 만들어요'),
      st(`반직선 ${o.s}ㄱ과 다른 반직선으로 만든 각은 ${m - 1}개예요.`, `${m - 1}개`, [L(hub.O, g.end, R, 3), ...fromRay(hub, g, list.filter(r => r !== g), r0, dr, R)], [], ''),
      st('다음 반직선부터는 앞에서 센 각을 빼므로 하나씩 줄어요.', `${plus(down(m - 1))} = ${total}(개)`, [L(hub.O, d.end, G, 3), ...fromRay(hub, d, list.filter(r => r !== g && r !== d), r0 + dr / 2, dr, G)], [], ''),
      st(`이 가운데 각 ㄱ${o.s}ㄴ은 180°라서 180°보다 작은 각이 아니에요.`, '180°인 각 1개', [W(hub.O, side, side + 180, hub.len * .9, R, { fill: .06, lab: '180°', la: side + 90, lr: hub.len * .9 - 15, size: 14 })], ['180°'], '평각 = 180°'),
      st('전체에서 180°인 각 1개를 빼요.', `${total} − 1 = ${ans}(개)`, [], ['180°'], '')
    ]);
  };
  SPECS['4-1s-u2-t10'] = SPECS['4-1i-u2-p19-mission-6'] = aroundPoint;

  /* t11 직각 안 반직선의 개수 규칙 */
  SPECS['4-1s-u2-t11'] = ({ svg, ans, prompt }) => {
    const segs = segments(svg), N = +(textOf(prompt).match(/(\d+)개 그었을 때/u) || [])[1];
    const groups = [];
    segs.forEach(s => { let g = groups.find(x => dist(x.O, s.a) < 2); if (!g) groups.push(g = { O: s.a, n: 0 }); g.n++; });
    groups.sort((x, y) => x.O[0] - y.O[0]);
    if (!N || groups.length !== 3 || groups.some((g, i) => g.n !== i + 3 || !fan(raysAt(g.O, segs), 90))) return null;
    const total = (N + 2) * (N + 1) / 2; if (total - 1 !== ans) return null;
    const one = (k, col) => {
      const g = groups[k - 1], f = fan(raysAt(g.O, segs), 90), m = k + 2, all = m * (m - 1) / 2, acute = [];
      for (let w = 1; w < m - 1; w++) for (let i = 0; i + w < m; i++) acute.push([f[i], f[i + w]]);
      const dr = Math.min(12, 64 / Math.max(1, acute.length - 1));
      return st(`반직선이 ${k}개이면 직각의 두 변까지 ${m}개예요. 직각 1개를 빼면 예각이에요.`, `${plus(down(m - 1))} − 1 = ${all - 1}(개)`,
        [...acute.map(([x, y], j) => A(g.O, x.a + 1, y.a - 1, 14 + dr * j, col)), T([g.O[0] + 76, g.O[1] - 82], `${acute.length}개`, col, 14)], k < 3 ? [`${all - 1}개`] : [], '직각을 빼면 나머지는 모두 예각');
    };
    const series = N + 1 > 4 ? `${N + 1} + ${N} + … + 2 + 1` : plus(down(N + 1));
    return spec(['반직선 1개 → 예각 2개', '반직선 2개 → 예각 5개'], `반직선 ${N}개일 때 예각의 수`, [
      one(1, R), one(2, G), one(3, B),
      st(`반직선을 ${N}개 그으면 직각의 두 변까지 ${N + 2}개예요. 같은 방법으로 각을 세어요.`, `${series} = ${total}(개)`, [], [`${N}개`], ''),
      st('직각 1개를 빼요.', `${total} − 1 = ${ans}(개)`, [], ['예각'], '')
    ]);
  };

  /* 한 점에서 만나는 직선들 */
  const linesAt = hub => hub.rays.filter(r => r.a < 179.5).map(r => {
    const back = hub.rays.find(q => near(gap(r.a, q.a), 180, 1));
    return back && { a: r.a, p: r.end, q: back.end, r };
  });
  /* 가장 곧게 엇갈리는 두 직선과 그 두 직선이 만드는 맞꼭지각 2쌍 */
  const twoLines = (hub, lines, rad) => {
    const far = lines.slice(1).sort((p, q) => Math.abs(gap(p.a, lines[0].a) - 90) - Math.abs(gap(q.a, lines[0].a) - 90))[0];
    const [x, y] = [lines[0], far].sort((p, q) => p.a - q.a), a = x.a, b = y.a;
    const part = (s, e, col, lab) => W(hub.O, s, e, rad, col, { fill: .22, lab, lr: rad + 13, size: 13 });
    return [L(x.p, x.q, B, 3), L(y.p, y.q, B, 3), part(a, b, R, '㈎'), part(a + 180, b + 180, R, '㈎'), part(b, a + 180, G, '㈏'), part(b + 180, a + 360, G, '㈏')];
  };

  /* t12 네 직선: 맞꼭지각의 쌍 + 각 구하기 */
  SPECS['4-1s-u2-t12'] = ({ svg, question, prompt }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 8) return null;
    const text = textOf(prompt), given = [...text.matchAll(/각 ([ㄱ-ㅎ])ㅈ([ㄱ-ㅎ])은 (\d+)°/gu)].map(m => ({ p: m[1], q: m[2], v: +m[3] }));
    const ask = text.match(/각 ([ㄱ-ㅎ])ㅈ([ㄱ-ㅎ])의 크기를/u), lines = linesAt(hub);
    const ansText = String(question.answer).replace(/<[^>]*>/g, ''), pairs = +(ansText.match(/(\d+)\s*쌍/u) || [])[1], last = +(ansText.match(/(\d+)\s*°/u) || [])[1];
    if (given.length !== 3 || !ask || lines.length !== 4 || lines.some(x => !x) || pairs !== 12) return null;
    const dir = s => hub.by[s] && hub.by[s].a, opp = s => (hub.rays.find(r => near(gap(r.a, dir(s)), 180, 1)) || {}).name;
    const [X, Y, Z] = given, M = opp(X.p), K = opp(Y.p);
    if (!M || !K || opp(X.q) !== Z.p || opp(Y.q) !== Z.q || ask[1] !== Z.q || ask[2] !== Y.p) return null;
    const s1 = 180 - X.v, s2 = Y.v - s1 - Z.v, end = 180 - s1 - Z.v - s2;
    const ok = (p, q, v) => near(gap(dir(p), dir(q)), v, 2);
    if (end !== last || !ok(M, X.q, s1) || !ok(X.p, Z.p, s1) || !ok(K, X.p, s2) || !ok(Y.p, M, s2) || !ok(ask[1], ask[2], end)) return null;
    const ang = (p, q, v, col, r, lr) => V(hub.O, dir(p), dir(q), r, col, { lab: `${v}°`, lr: lr || r + 15, size: 12, fill: .16 });
    return spec(given.map(x => `각 ${x.p}ㅈ${x.q} = ${x.v}°`), `맞꼭지각의 쌍의 수, 각 ${ask[1]}ㅈ${ask[2]}의 크기`, [
      st('(1) 직선 2개가 만나면 마주 보는 각이 맞꼭지각이에요. ㈎ 1쌍, ㈏ 1쌍이 생겨요.', '직선 2개 → 맞꼭지각 2쌍', twoLines(hub, lines, 25), ['맞꼭지각'], '맞꼭지각은 크기가 같아요'),
      st('직선 4개에서 2개를 고르는 방법을 세고, 방법마다 2쌍씩 곱해요.', `3 + 2 + 1 = 6(가지), 6 × 2 = ${pairs}(쌍)`, lines.map((x, i) => L(x.p, x.q, [R, G, B, 'amber'][i], 2.6)), ['몇 쌍'], ''),
      st(`(2) 직선 ${X.p}${M} 위에서 각 ${M}ㅈ${X.q}을 구해요. 맞꼭지각인 각 ${X.p}ㅈ${Z.p}도 크기가 같아요.`, `180° − ${X.v}° = ${s1}°`, [ang(M, X.q, s1, B, 50), ang(X.p, Z.p, s1, B, 50)], [`${X.v}°`], '평각 = 180°'),
      st(`각 ${K}ㅈ${Z.q}은 각 ${Y.p}ㅈ${Y.q}의 맞꼭지각이라 ${Y.v}°예요. 두 각을 빼면 각 ${K}ㅈ${X.p}이고, 맞꼭지각인 각 ${Y.p}ㅈ${M}도 같아요.`, `${Y.v}° − ${s1}° − ${Z.v}° = ${s2}°`,
        [A(hub.O, dir(K), dir(Z.q), 93, G, { lab: `${Y.v}°`, la: dir(X.p) + (mod(dir(Z.p) - dir(X.p)) < 180 ? 9 : -9), lr: 105, size: 12 }), ang(Z.p, Z.q, Z.v, G, 58), ang(K, X.p, s2, R, 66), ang(Y.p, M, s2, R, 66)], [`${Y.v}°`, `${Z.v}°`], '맞꼭지각은 크기가 같아요'),
      st(`직선 ${X.p}${M}의 한쪽 180°에서 세 각을 빼요.`, `180° − ${s1}° − ${Z.v}° − ${s2}° = ${end}°`, [L(hub.by[X.p].end, hub.by[M].end, R, 2.6), ang(ask[1], ask[2], end, R, 74)], [`각 ${ask[1]}ㅈ${ask[2]}`], '평각 = 180°')
    ]);
  };

  /* t17 · 일품 23쪽 8: 한 점에서 만나는 직선의 맞꼭지각 쌍 */
  const vertical = ({ svg, ans, prompt }) => {
    const hub = hubOf(svg); if (!hub) return null;
    const n = +(textOf(prompt).match(/(\d+)개의 직선/u) || [])[1], lines = linesAt(hub);
    if (!n || n > 10 || lines.length !== n || hub.rays.length !== 2 * n || lines.some(x => !x) || n * (n - 1) !== ans) return null;
    const combos = n * (n - 1) / 2, no = '①②③④⑤⑥⑦⑧⑨⑩';
    const vb = svg.viewBox.baseVal, inside = p => p[0] > vb.x + 9 && p[0] < vb.x + vb.width - 9 && p[1] > vb.y + 9 && p[1] < vb.y + vb.height - 9;
    const tag = (x, i, col) => {
      let r = x.r.len - 4; while (r > 30 && !inside(FM.pt(hub.O, r, x.a))) r -= 3;
      const c = FM.pt(hub.O, r, x.a);
      return [{ k: 'poly', pts: Array.from({ length: 12 }, (_, k) => FM.pt(c, 8, k * 30)), col: '#fffdf6', fill: 1 }, T(c, no[i], col, 15)];
    };
    return spec([`한 점에서 만나는 직선 ${n}개`], '맞꼭지각의 쌍의 수', [
      st('직선 2개가 만나면 마주 보는 각끼리 맞꼭지각이에요. ㈎ 1쌍, ㈏ 1쌍이 생겨요.', '직선 2개 → 맞꼭지각 2쌍', twoLines(hub, lines, 28), ['맞꼭지각'], '맞꼭지각은 크기가 같아요'),
      st(`직선에 번호를 붙여요. ①번 직선은 나머지 ${n - 1}개와 하나씩 짝을 지을 수 있어요.`, `${n - 1}가지`, [L(lines[0].p, lines[0].q, R, 3), ...lines.flatMap((x, i) => tag(x, i, i ? B : R))], [`${n}개의 직선`], ''),
      st('②번 직선부터는 앞에서 센 짝을 빼므로 하나씩 줄어요.', `${plus(down(n - 1))} = ${combos}(가지)`, [L(lines[1].p, lines[1].q, G, 3), ...tag(lines[1], 1, G)], [], ''),
      st('직선 2개를 고른 방법마다 맞꼭지각이 2쌍씩이에요.', `${combos} × 2 = ${ans}(쌍)`, [], ['몇 쌍'], '')
    ]);
  };
  SPECS['4-1s-u2-t17'] = SPECS['4-1i-u2-p23-mission-8'] = vertical;

  /* t14 · t18 평각을 똑같이 나눈 각 (일품 18쪽 예제 1-4 와 같은 순서) */
  const equalParts = ({ svg, ans, prompt }) => {
    const hub = hubOf(svg); if (!hub) return null;
    const f = fan(hub.rays, 180), m = textOf(prompt).match(/각 ([ㄱ-ㅎ])ㅇ([ㄱ-ㅎ])의 크기/u); if (!f || !m) return null;
    const n = f.length - 1, u = 180 / n, P = f.find(r => r.name === m[1]), Q = f.find(r => r.name === m[2]); if (!P || !Q) return null;
    const [lo, hi] = [P, Q].sort((x, y) => x.d - y.d), i0 = Math.round(lo.d / u), k = Math.round((hi.d - lo.d) / u), label = `각 ${m[1]}ㅇ${m[2]}`;
    if (!Number.isInteger(u) || k * u !== ans || f.some((r, i) => !near(r.d, i * u))) return null;
    const base = f[0].a, len = hub.len, from = base + i0 * u;
    return spec(['평각 180°', `${n}등분`], `${label}의 크기`, [
      st('평각은 180°이고, 이것을 크기가 같은 각으로 나눴어요.', `한 칸 = 180° ÷ ${n} = ${u}°`, [W(hub.O, base, base + 180, len * .26, B, { fill: .1 }), ...sectors(hub, f, len * .86, B, () => `${u}°`)], ['180°'], '평각 = 180°'),
      st(`${label}은 몇 칸인지 세어요.`, `${k}칸`, [W(hub.O, from, from + k * u, len * .6, G), ...Array.from({ length: k }, (_, i) => T(FM.pt(hub.O, len * .69, base + P.d + (Q.d > P.d ? 1 : -1) * (i + .5) * u), String(i + 1), G, 12))], [label], ''),
      st('한 칸의 크기에 칸 수를 곱해요.', `${u}° × ${k} = ${ans}°`, [W(hub.O, from, from + k * u, len * .44, R, { lab: `${ans}°`, la: from + (Math.floor(k / 2) + (k % 2 ? .5 : -.5)) * u, lr: len * .36, size: 14 })], [], '')
    ]);
  };
  SPECS['4-1s-u2-t14'] = SPECS['4-1s-u2-t18'] = equalParts;

  /* t15 직각 안의 배수 관계 (일품 22쪽 예제 3-2 와 같은 순서) */
  SPECS['4-1s-u2-t15'] = ({ svg, ans, prompt }) => {
    const hub = hubOf(svg); if (!hub) return null;
    const mm = [...textOf(prompt).matchAll(/(\d+)배/g)].map(x => +x[1]), P = hub.by;
    if (mm.length < 2 || ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'].some(s => !P[s])) return null;
    const [m1, m2] = mm, a = 90 / (m1 - 1), b = 90 - a, c2 = b / m2;
    const g = (p, q) => gap(P[p].a, P[q].a);
    if (a + c2 !== ans || !near(g('ㄱ', 'ㄴ'), 90) || !near(g('ㄴ', 'ㄷ'), a) || !near(g('ㄷ', 'ㄹ'), c2)) return null;
    const w = (p, q, r, col, lab, lr, size) => V(hub.O, P[p].a, P[q].a, r, col, lab ? { lab, lr, size } : {});
    return spec([`각 ㄱㅇㄷ = 각 ㄴㅇㄷ의 ${m1}배`, `각 ㄷㅇㅁ = 각 ㄷㅇㄹ의 ${m2}배`, '직각'], '각 ㄴㅇㄹ의 크기', [
      st('각 ㄱㅇㄷ은 직각(각 ㄱㅇㄴ)과 각 ㄴㅇㄷ을 합한 각이에요.', '각 ㄱㅇㄷ = 90° + 각 ㄴㅇㄷ', [w('ㄱ', 'ㄴ', 30, B, '90°', 47, 14), w('ㄴ', 'ㄷ', 66, G)], [`${m1}배`], '직각은 90°'),
      st(`각 ㄱㅇㄷ이 각 ㄴㅇㄷ의 ${m1}배이니 각 ㄴㅇㄷ의 ${m1 - 1}배가 90°예요.`, `각 ㄴㅇㄷ = 90° ÷ ${m1 - 1} = ${a}°`, [w('ㄴ', 'ㄷ', 66, G, `${a}°`, 80, 12)], [`${m1}배`], ''),
      st('직각에서 각 ㄴㅇㄷ을 빼면 각 ㄷㅇㅁ이에요.', `각 ㄷㅇㅁ = 90° − ${a}° = ${b}°`, [w('ㄷ', 'ㅁ', 28, B, `${b}°`, 45, 13)], [], '직선(평각)은 180°'),
      st(`각 ㄷㅇㅁ이 각 ㄷㅇㄹ의 ${m2}배예요.`, `각 ㄷㅇㄹ = ${b}° ÷ ${m2} = ${c2}°`, [w('ㄷ', 'ㄹ', 92, G, `${c2}°`, 106, 12)], [`${m2}배`], ''),
      st('각 ㄴㅇㄷ과 각 ㄷㅇㄹ을 더해요.', `각 ㄴㅇㄹ = ${a}° + ${c2}° = ${ans}°`, [w('ㄴ', 'ㄹ', 50, R, `${ans}°`, 38, 12)], ['각 ㄴㅇㄹ'], '')
    ]);
  };

  /* t6 직사각형을 품은 직각삼각형의 직각 */
  SPECS['4-1s-u2-t6'] = ({ svg, ans }) => {
    const segs = segments(svg);
    const flat = s => Math.abs(s.a[1] - s.b[1]) < .6, up = s => Math.abs(s.a[0] - s.b[0]) < .6;
    const longest = list => list.sort((x, y) => dist(y.a, y.b) - dist(x.a, x.b))[0];
    const base = longest(segs.filter(flat)), leg = longest(segs.filter(up)); if (!base || !leg) return null;
    const corner = [leg.a, leg.b].find(p => dist(p, base.a) < 2 || dist(p, base.b) < 2); if (!corner) return null;
    const far = s => (dist(s.a, corner) > dist(s.b, corner) ? s.a : s.b);
    const hyp = segs.find(s => !flat(s) && !up(s) && onSeg(far(leg), s) && onSeg(far(base), s)); if (!hyp) return null;
    const found = [];
    points(segs).forEach(p => {
      const rays = raysAt(p, segs);
      rays.forEach((r, i) => rays.slice(i + 1).forEach(q => {
        if (!near(gap(r.a, q.a), 90, 1)) return;
        const kind = dist(p, corner) < 2 ? 0 : onSeg(p, leg) ? 1 : onSeg(p, hyp) ? 2 : onSeg(p, base) ? 4 : 3;
        found.push({ p, a: r.a, b: q.a, kind });
      }));
    });
    /* 가로·세로가 아닌 선이 직각을 만들면 이 설명과 맞지 않으므로 만들지 않는다 */
    if (found.length !== ans || found.some(m => gap(m.a, Math.round(m.a / 90) * 90) > 1)) return null;
    const cx = m => Math.cos(m.a * Math.PI / 180) + Math.cos(m.b * Math.PI / 180), cy = m => -Math.sin(m.a * Math.PI / 180) - Math.sin(m.b * Math.PI / 180);
    found.sort((x, y) => x.kind - y.kind || x.p[0] - y.p[0] || x.p[1] - y.p[1] || Math.round(cx(x) - cx(y)) || Math.round(cy(x) - cy(y)));
    let no = 0;
    const mark = (m, col) => {
      const u = FM.pt(m.p, 11, m.a), v = FM.pt(m.p, 11, m.b), tip = [u[0] + v[0] - m.p[0], u[1] + v[1] - m.p[1]];
      no++;
      return [{ k: 'poly', pts: [m.p, u, tip, v], col, fill: .2 }, T([(m.p[0] + tip[0]) / 2, (m.p[1] + tip[1]) / 2], String(no), col, 8.5)];
    };
    const says = [
      ['큰 직각삼각형의 직각인 꼭짓점부터 세어요.', R],
      ['직각을 낀 한 변 위에서 직사각형의 변이 만나는 점은 직각이 2개씩이에요.', G],
      ['빗변 위에 있는 직사각형의 꼭짓점에는 직각이 1개씩이에요. 빗변과 대각선은 직각을 만들지 않아요.', B],
      ['직사각형의 변 가운데에 다음 직사각형의 변이 만나는 점은 직각이 2개씩이에요.', 'amber'],
      ['직각을 낀 다른 한 변 위에서 직사각형의 변이 만나는 점도 직각이 2개씩이에요.', R]
    ];
    const counts = [], steps = [];
    says.forEach(([say, col], kind) => {
      const list = found.filter(m => m.kind === kind); if (!list.length) return;
      const spots = new Set(list.map(m => m.p.join())).size;
      counts.push(list.length);
      steps.push(st(say, spots > 1 ? `${list.length / spots} × ${spots} = ${list.length}(개)` : `${list.length}개`, list.flatMap(m => mark(m, col)), [], '직각은 90°'));
    });
    if (steps.length !== 5) return null;
    steps.push(st('센 직각을 모두 더해요.', `${plus(counts)} = ${ans}(개)`, [], ['직각'], ''));
    return spec(['직각삼각형 안의 직사각형'], '직각의 수', steps);
  };

  /* 일품 23쪽 5 · 2: 실력 SIL.t19 · SIL.t22 와 같은 문항이므로 같은 판서를 쓴다 */
  SPECS['4-1i-u2-p23-mission-5'] = ({ question, prompt }) => root.AdvisorBoards.build('4-1s-u2-t19', question, prompt);
  SPECS['4-1i-u2-p23-mission-2'] = ({ question, prompt }) => {
    const made = root.AdvisorBoards.build('4-1s-u2-t22', question, prompt), hub = made && hubOf(prompt.querySelector('svg')); if (!hub || !hub.by['ㄹ']) return made;
    made.steps[2].ops.forEach(op => Object.assign(op, { la: hub.by['ㄹ'].a + 15, lr: 88 }));   // 이 그림은 ㄷ 글자가 원래 글씨 자리에 있다
    return made;
  };
})(window);
