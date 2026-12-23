/* 원문 전용 판서(유사문제에는 붙지 않는다). 등록: window.AdvisorOriginalSpecs[유형 id] = ({ fig, svg, ans, question, prompt }) => spec | null
   실력 4-1 2단원(각도) 확인학습 1~41번. 같은 문제가 일품에도 있으면 같은 함수를 붙여 두 그림을 모두 읽는다.
   값은 그림의 선·호·글자에서 읽고, 저장된 답과 다르면 만들지 않는다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const { st, B, G, R, FM } = root.AdvisorBoardKit;

  /* ---------- 그림 읽기 ---------- */
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const mod = a => ((a % 360) + 360) % 360;
  const gap = (a, b) => { const d = mod(a - b); return Math.min(d, 360 - d); };
  const near = (x, y, t) => Math.abs(x - y) <= (t || 1.5);
  const own = (svg, sel) => [...svg.querySelectorAll(sel)].filter(n => !n.closest('.ad-layer'));
  const num = (el, k) => +el.getAttribute(k);
  const textsOf = svg => own(svg, 'text').map(el => ({ s: el.textContent.trim(), p: [num(el, 'x'), num(el, 'y')], mid: el.getAttribute('text-anchor') === 'middle' }));
  const circles = svg => own(svg, 'circle').map(el => ({ c: [num(el, 'cx'), num(el, 'cy')], r: num(el, 'r') }));
  const answerOf = q => String(q.answer).replace(/<[^>]*>/g, ' ');
  const numsOf = q => (answerOf(q).match(/\d+/g) || []).map(Number);
  const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const textOf = prompt => { const c = prompt.cloneNode(true); c.querySelectorAll('svg,.ad-question-marks').forEach(n => n.remove()); return c.textContent.replace(/\s+/g, ' '); };
  /* 곧은 선분: line · path(M L H V Z). 호가 있는 path 와 직각 표시처럼 짧은 선은 뺀다 */
  function segments(svg, min) {
    const out = [], add = (a, b) => { if (dist(a, b) > (min || 16)) out.push({ a, b }); };
    own(svg, 'line').forEach(el => add([num(el, 'x1'), num(el, 'y1')], [num(el, 'x2'), num(el, 'y2')]));
    own(svg, 'path').forEach(el => {
      const d = el.getAttribute('d') || ''; if (/[ACQSTacqst]/.test(d)) return;
      const tok = d.match(/[MLHVZmlhvz]|-?\d*\.?\d+/g) || [];
      let cmd = '', cur = [0, 0], first = [0, 0];
      for (let i = 0; i < tok.length;) {
        if (/[A-Za-z]/.test(tok[i])) { cmd = tok[i++]; if (/z/i.test(cmd)) { add(cur, first); cur = first; } continue; }
        const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase();
        let to;
        if (C === 'H') to = [(rel ? cur[0] : 0) + +tok[i++], cur[1]];
        else if (C === 'V') to = [cur[0], (rel ? cur[1] : 0) + +tok[i++]];
        else { to = [(rel ? cur[0] : 0) + +tok[i], (rel ? cur[1] : 0) + +tok[i + 1]]; i += 2; }
        if (C === 'M') { first = to; cmd = rel ? 'l' : 'L'; } else add(cur, to);
        cur = to;
      }
    });
    return out;
  }
  const onSeg = (p, s) => {
    const dx = s.b[0] - s.a[0], dy = s.b[1] - s.a[1], L0 = Math.hypot(dx, dy);
    const t = ((p[0] - s.a[0]) * dx + (p[1] - s.a[1]) * dy) / (L0 * L0), h = Math.abs((p[0] - s.a[0]) * dy - (p[1] - s.a[1]) * dx) / L0;
    return h < 1.5 && t > -1.5 / L0 && t < 1 + 1.5 / L0;
  };
  /* O 에서 뻗은 반직선(방향 -3°~357° 순서) */
  function raysAt(O, segs) {
    const out = [];
    segs.filter(s => onSeg(O, s)).forEach(s => [s.a, s.b].forEach(end => {
      const len = dist(O, end); if (len < 12) return;
      let a = FM.ang(O, end); if (a > 357) a -= 360;
      const old = out.find(r => gap(r.a, a) < 3);
      if (!old) out.push({ a, end, len }); else if (len > old.len) Object.assign(old, { a, end, len });
    }));
    return out.sort((x, y) => x.a - y.a);
  }
  /* 반직선이 가장 많이 모인 점 */
  function hubOf(svg) {
    const segs = segments(svg), pts = [];
    segs.forEach(s => pts.push(s.a, s.b));
    segs.forEach((s, i) => segs.slice(i + 1).forEach(t => {
      if (Math.abs((s.a[0] - s.b[0]) * (t.a[1] - t.b[1]) - (s.a[1] - s.b[1]) * (t.a[0] - t.b[0])) < 1) return;
      const p = FM.isect(s.a, s.b, t.a, t.b); if (onSeg(p, s) && onSeg(p, t)) pts.push(p);
    }));
    const best = pts.map(p => ({ p, n: raysAt(p, segs).length })).sort((x, y) => y.n - x.n)[0];
    if (!best) return null;
    const rays = raysAt(best.p, segs);
    return { O: best.p, rays, segs, texts: textsOf(svg), len: Math.min(...rays.map(r => r.len)) };
  }
  /* 반직선 끝의 점 이름으로 찾기 */
  const named = (hub, s) => {
    const t = hub.texts.find(x => x.s === s); if (!t) return null;
    return hub.rays.slice().sort((x, y) => dist(x.end, t.p) - dist(y.end, t.p))[0] || null;
  };

  /* 실력·일품이 같이 쓰는 판서는 두 그림의 글자 자리가 달라 호 반지름을 책별로 고른다 */
  const pick = question => { const sil = String(question.sourceItemId || question.typeId || '').startsWith('4-1s'); return (s, i) => (sil ? s : i); };

  /* ---------- 판서 도형 ---------- */
  const W = (c, a0, a1, r, col, o) => Object.assign({ k: 'w', c, a0, a1, r, col, fill: .14, size: 13 }, o || {});
  const A = (c, a0, a1, r, col, o) => W(c, a0, a1, r, col, Object.assign({ fill: 0 }, o || {}));     // 호만
  const T = (c, s, col, size) => ({ k: 't', c, s, col, size: size || 13 });
  const L = (p, q, col, w) => ({ k: 'l', p, q, col, w: w || 2.4 });
  const spec = (given, ask, steps) => ({ given, ask, steps, answerStep: { ops: [], hl: [] } });
  const CIRC = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫';

  /* 1번 직각 안에 반직선: 1·2·3번째를 세어 규칙 찾기 */
  ORIG['4-1s-u2-practice-1-original'] = ({ svg, question, prompt }) => {
    const groups = own(svg, 'g').map(g => segments(g)).filter(s => s.length);
    const total = +(textOf(prompt).match(/(\d+)개인 그림/u) || [])[1];
    if (groups.length !== 3 || !total) return null;
    let n = 1; while (n < 100 && (n + 2) * (n + 1) / 2 - 1 < total) n++;
    if ((n + 2) * (n + 1) / 2 - 1 !== total || numsOf(question)[0] !== n) return null;
    const panels = groups.map(segs => { const O = segs[0].a; return { O, rays: raysAt(O, segs) }; });
    if (panels.some((p, i) => p.rays.length !== i + 3)) return null;
    const arcsOf = (p, col) => {
      const out = [], m = p.rays.length; let r = 11;
      for (let k = 1; k < m - 1; k++) for (let i = 0; i + k < m; i++) { out.push(A(p.O, p.rays[i].a, p.rays[i + k].a, r, col)); r += Math.min(7, 54 / (m * (m - 1) / 2 - 1)); }
      return out;
    };
    const under = (p, s, col) => T([p.O[0] + 35, p.O[1] - 83], s, col, 13);
    return spec(['직각 안의 반직선', `예각 ${total}개`], '몇 번째 그림', [
      st('첫 번째 그림은 선이 3개예요. 두 선을 고르면 각이 3개이고, 직각 1개를 빼요.', '2 + 1 − 1 = 2(개)', arcsOf(panels[0], B).concat([under(panels[0], '예각 2개', B)]), ['직각'], '직각은 예각이 아니에요'),
      st('두 번째 그림은 선이 4개예요.', '3 + 2 + 1 − 1 = 5(개)', arcsOf(panels[1], G).concat([under(panels[1], '예각 5개', G)]), ['2개'], ''),
      st('세 번째 그림은 선이 5개예요.', '4 + 3 + 2 + 1 − 1 = 9(개)', arcsOf(panels[2], R).concat([under(panels[2], '예각 9개', R)]), ['3개'], ''),
      st('□번째 그림은 선이 (□+2)개예요. 두 선씩 고른 각에서 직각 1개를 빼요.', '(□+2) × (□+1) ÷ 2 − 1 = 예각의 수', [], [], '선 두 개를 고르면 각이 하나 생겨요'),
      st(`예각이 ${total}개이면 두 수의 곱은 ${(total + 1) * 2}예요. 이어진 두 수를 찾아요.`, `${n + 2} × ${n + 1} = ${(total + 1) * 2}  →  □ = ${n}`, [], [`${total}개`], '')
    ]);
  };

  /* 3번 같은 크기로 4등분한 각: 2칸짜리 + 3칸짜리 */
  ORIG['4-1s-u2-practice-3-original'] = ({ svg, question }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 5) return null;
    const { O, rays } = hub, a = i => rays[i].a;
    if (numsOf(question)[0] !== 5) return null;
    const one = [0, 1, 2, 3].map(i => W(O, a(i), a(i + 1), 40, i % 2 ? G : B, { lab: CIRC[i], lr: 52, size: 12 }));
    const two = [0, 1, 2].map(i => A(O, a(i), a(i + 2), 66 + i * 9, G));
    const three = [0, 1].map(i => A(O, a(i), a(i + 3), 96 + i * 10, R));
    return spec(['같은 작은 각 4개'], '모두 몇 개', [
      st('똑같은 작은 각이 4개 있어요. 구하는 각은 각 ㄱㅇㄴ보다 크고 각 ㄱㅇㅁ보다 작아요.', '작은 각 2개짜리, 3개짜리', one, ['4개'], ''),
      st('작은 각 2개를 이어 붙인 각을 세어요.', '①②, ②③, ③④ → 3개', two, ['ㄱㅇㄴ보다 크고'], ''),
      st('작은 각 3개를 이어 붙인 각을 세어요.', '①②③, ②③④ → 2개', three, ['ㄱㅇㅁ보다 작은'], ''),
      st('두 가지를 더해요.', '3 + 2 = 5(개)', [], [], '')
    ]);
  };

  /* 4번 · 일품 20쪽 2-3: 직선 위 반직선에서 둔각 세기 */
  const obtuseFan = ({ svg, question }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 7) return null;
    const { O, rays, len } = hub;
    const found = rays.map((p, i) => rays.slice(i + 1).filter(q => q.a - p.a > 91.5 && q.a - p.a < 178.5));
    const first = found.map((list, i) => ({ i, list })).filter(x => x.list.length);
    const total = first.reduce((s, x) => s + x.list.length, 0);
    /* 실력 원본: 직각 표시가 비스듬한 두 반직선 사이에 있어, 세로 반직선과 직선이 이루는 두 각 중 하나가 둔각 */
    const slantRight = rays.length === 7 && near(rays[3].a, 90, 2) && near(rays[4].a - rays[2].a, 90, 2);
    const extra = slantRight ? 1 : 0;
    if (first.length !== 3 || first.some((x, k) => x.i !== k) || numsOf(question)[0] !== total + extra) return null;
    const tags = rays.map((r, i) => T(FM.pt(O, r.len + 9, r.a), CIRC[i], B, 12));
    let r = 20; const cols = [B, G, R];
    const steps = first.map(({ i, list }, k) => {
      const ops = list.map(q => { const op = A(O, rays[i].a, q.a, Math.min(r, len - 6), cols[k]); r += (len - 28) / total; return op; });
      return st(`${CIRC[i]}에서 시작해서 직각보다 크고 180°보다 작은 각을 찾아요.`, `${list.map(q => CIRC[i] + CIRC[rays.indexOf(q)]).join(', ')} → ${list.length}개`, ops, k ? [] : ['둔각'], k ? '' : '90°보다 크고 180°보다 작은 각이 둔각이에요');
    });
    const head = [st('반직선에 번호를 붙여요. 직각과 곧은 직선(180°)은 둔각이 아니에요.', '반직선 ①~⑦', tags, slantRight ? ['표시된 각'] : [], slantRight ? '직각 표시는 ③과 ⑤ 사이에 있어요' : '')];
    const sum = first.map(x => x.list.length).join(' + ');
    const tail = slantRight ? [
      st('④는 직각 표시가 없어요. 그래서 ①④와 ④⑦은 직각이 아니고, 둘을 합치면 180°라서 하나는 둔각이에요.', '①④, ④⑦ 가운데 둔각 1개', [A(O, rays[0].a, rays[3].a, 30, 'amber'), A(O, rays[3].a, rays[6].a, 38, 'amber')], ['직각은'], '합이 180°인 두 각이 직각이 아니면 하나는 둔각이에요'),
      st('찾은 둔각을 모두 더해요.', `${sum} + 1 = ${total + 1}(개)`, [], [], '')
    ] : [st('찾은 둔각을 모두 더해요. ④부터는 둔각이 더 나오지 않아요.', `${sum} = ${total}(개)`, [], [], '')];
    return spec(['한 점에서 뻗은 반직선 7개'], '크고 작은 둔각', head.concat(steps, tail));
  };
  ORIG['4-1s-u2-practice-4-original'] = obtuseFan;
  ORIG['4-1i-u2-p20-example-2-3'] = obtuseFan;

  /* 5번 · 일품 108쪽 21: 원 위의 점 8개와 중심으로 만드는 둔각 */
  const circleObtuse = ({ svg, question }) => {
    const all = circles(svg), big = all.slice().sort((x, y) => y.r - x.r)[0];
    const pts = all.filter(c => c !== big && Math.abs(dist(c.c, big.c) - big.r) < 2).map(c => ({ p: c.c, a: FM.ang(big.c, c.c) })).sort((x, y) => x.a - y.a);
    if (pts.length !== 8 || numsOf(question)[0] !== 8) return null;
    const O = big.c, R0 = big.r, P = i => pts[i % 8];
    const top = pts.findIndex(x => near(x.a, 90, 2)); if (top < 0) return null;
    const arm = i => L(O, P(i).p, G, 2);
    /* 점 번호: 그림에 있으면 그 번호, 없으면 위의 점부터 시계 방향으로 1~8 */
    const own8 = textsOf(svg).filter(x => /^[1-8]$/.test(x.s));
    const noOf = i => own8.length === 8 ? +own8.slice().sort((x, y) => dist(x.p, P(i).p) - dist(y.p, P(i).p))[0].s : ((top - (i % 8) + 8) % 8) + 1;
    const tags = own8.length === 8 ? [] : pts.map((x, i) => T(FM.pt(O, R0 + 13, x.a), String(noOf(i)), B, 13));
    const chords = (from, col) => [0, 1, 2, 3].map(k => L(P(from + k).p, P(from + k + 3).p, col, 2));
    const pairs = from => [0, 1, 2, 3].map(k => `(${noOf(from + k)}, ${noOf(from + k + 3)})`).join(' ');
    const t = P(top).a;
    return spec(['같은 간격의 점 8개'], '둔각은 모두 몇 개', [
      st('한 바퀴 360°를 점 8개가 똑같이 나눠요. 이웃한 두 점이 만드는 각은 45°예요.', '360° ÷ 8 = 45°', tags.concat([arm(top), arm(top + 7), W(O, t - 45, t, R0 * .3, B, { lab: '45°', lr: R0 * .78 })]), ['8개'], '한 바퀴는 360°'),
      st('몇 칸 떨어졌는지에 따라 각의 크기가 달라져요. 둔각은 3칸인 135°뿐이에요.', '1칸 45°, 2칸 90°, 3칸 135°, 4칸 180°', [arm(top + 3), W(O, t, t + 135, R0 * .18, R, { lab: '135°', la: t + 75, lr: R0 * .78 })], ['둔각'], '90°보다 크고 180°보다 작은 각이 둔각이에요'),
      st('3칸 떨어진 두 점을 짝지어 선으로 이어요. 먼저 4쌍이에요.', pairs(0), chords(0, B), [], ''),
      st('남은 점에서도 3칸 떨어진 점을 이어요. 4쌍이 더 있어요.', pairs(4), chords(4, R), [], ''),
      st('이은 두 점마다 중심 O에서 둔각이 하나씩 생겨요.', '4 + 4 = 8(개)', [], [], '')
    ]);
  };
  ORIG['4-1s-u2-practice-5-original'] = circleObtuse;
  ORIG['4-1i-u2-p108-practice-21'] = circleObtuse;

  /* 8번 · 일품 106쪽 6: 반직선 5개에서 직각보다 작은 각 */
  const underRight = ({ svg, question }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 5) return null;
    const { O, rays, len } = hub, a = i => rays[i].a, whole = a(4) - a(0);
    if (whole < 88.5 || a(3) - a(0) > 88.5 || a(4) - a(1) > 88.5 || numsOf(question)[0] !== 9) return null;
    const right = near(whole, 90, 2), r = Math.min(len, 150);
    const step = (k, rad, col, d) => [...Array(5 - k).keys()].map(i => A(O, a(i), a(i + k), rad + i * d, col));
    return spec(['한 점에서 뻗은 반직선 5개'], '직각보다 작은 각', [
      st('작은 각 1개짜리를 세어요.', '1칸짜리 4개', [0, 1, 2, 3].map(i => W(O, a(i), a(i + 1), r * .28, i % 2 ? G : B, { lab: CIRC[i], lr: r * .38, size: 12 })), ['직각보다 작은 각'], ''),
      st('작은 각 2개를 이어 붙인 각을 세어요.', '2칸짜리 3개', step(2, r * .47, G, r * .05), [], ''),
      st('작은 각 3개를 이어 붙인 각을 세어요.', '3칸짜리 2개', step(3, r * .66, B, r * .06), [], ''),
      st(right ? '작은 각 4개를 모두 붙인 각은 직각이에요. 직각보다 작지 않아서 빼요.' : '작은 각 4개를 모두 붙인 각은 직각보다 커요. 그래서 빼요.', '4칸짜리 1개는 세지 않아요.', [A(O, a(0), a(4), r * .84, R)], [], ''),
      st('직각보다 작은 각만 더해요.', '4 + 3 + 2 = 9(개)', [], [], '')
    ]);
  };
  ORIG['4-1s-u2-practice-8-original'] = underRight;
  ORIG['4-1i-u2-p106-practice-6'] = underRight;

  /* 9번 · 일품 107쪽 9: 직각·예각·둔각 고르기(두 변 사이의 각을 그림에서 읽는다) */
  const classify = ({ svg, question }) => {
    const list = own(svg, 'g').map(g => {
      const segs = segments(g), tx = textsOf(g).find(x => CIRC.includes(x.s));
      if (segs.length !== 2 || !tx) return null;
      const O = segs[0].a, a = FM.ang(O, segs[0].b), b = FM.ang(O, segs[1].b), d = gap(a, b);
      const big = own(g, 'path').some(el => /A\s*[\d.]+[ ,]\s*[\d.]+\s+0\s+1[ ,]/.test(el.getAttribute('d') || ''));   // 큰 쪽을 가리키는 호
      return { no: tx.s, O, a: mod(b - a) <= 180 ? a : b, d, big, kind: big ? '큰' : near(d, 90, 2) ? '직' : d < 90 ? '예' : '둔' };
    }).filter(Boolean);
    if (list.length !== 12) return null;
    const of = k => list.filter(x => x.kind === k), nos = k => of(k).map(x => x.no).join('');
    const parts = answerOf(question).split(/(?=직각|예각|둔각)/u);
    const want = k => ((parts.find(x => x.startsWith(k + '각')) || '').match(/[①-⑫]/gu) || []).join('');
    if (['직', '예', '둔'].some(k => !nos(k) || nos(k) !== want(k))) return null;
    const mark = (k, col) => of(k).map(x => W(x.O, x.a, x.a + x.d, 13, col, { fill: .3 }));
    const names = k => of(k).map(x => x.no).join(', ');
    const steps = [
      st('두 변이 꼭 직각(90°)으로 만나는 각을 먼저 찾아요.', `직각: ${names('직')}`, mark('직', R), ['직각'], '직각은 90°'),
      st('직각보다 작게 벌어진 각을 찾아요.', `예각: ${names('예')}`, mark('예', B), ['예각'], '0°보다 크고 90°보다 작으면 예각'),
      st('직각보다 크고 180°보다 작게 벌어진 각을 찾아요.', `둔각: ${names('둔')}`, mark('둔', G), ['둔각'], '90°보다 크고 180°보다 작으면 둔각')
    ];
    const big = list.filter(x => x.big);
    if (big.length) steps.push(st(`${big.map(x => x.no).join(', ')}의 표시는 큰 쪽(180°보다 큰 각)을 가리켜요. 직각·예각·둔각이 아니에요.`, '', big.map(x => W(x.O, x.a + x.d, x.a + 360, 17.5, 'amber', { fill: .1 })), [], '180°보다 큰 각은 둔각이 아니에요'));
    return spec(['①~⑫의 각'], '직각, 예각, 둔각', steps);
  };
  ORIG['4-1s-u2-practice-9-original'] = classify;
  ORIG['4-1i-u2-p107-practice-9'] = classify;

  /* 11번 · 일품 107쪽 11: 직각을 똑같이 5개로 */
  const fifths = ({ svg, question, prompt }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 6) return null;
    const { O, rays, len } = hub, name = textOf(prompt).match(/각 ([ㄱ-ㅎ])([ㄱ-ㅎ])([ㄱ-ㅎ])의 크기/u); if (!name) return null;
    const p = named(hub, name[1]), q = named(hub, name[3]); if (!p || !q) return null;
    const i = Math.min(rays.indexOf(p), rays.indexOf(q)), j = Math.max(rays.indexOf(p), rays.indexOf(q));
    const each = 90 / 5, v = each * (j - i);
    if (!near(rays[5].a - rays[0].a, 90, 2) || numsOf(question)[0] !== v) return null;
    const label = `각 ${name[1]}${name[2]}${name[3]}`;
    return spec(['직각을 똑같이 5개로'], `${label}의 크기`, [
      st('전체는 직각이에요.', '직각 = 90°', [A(O, rays[0].a, rays[5].a, len * .86, B, { lab: '90°', la: 45, lr: len * .97 })], ['직각'], '직각은 90°'),
      st('90°를 똑같이 5개로 나눠요. 작은 각 하나는 18°예요.', `90° ÷ 5 = ${each}°`, [0, 1, 2, 3, 4].map(k => W(O, rays[k].a, rays[k + 1].a, len * .38, k % 2 ? G : B, { lab: `${each}°`, lr: len * .56, size: 11 })), ['5개'], ''),
      st(`${label}에는 작은 각이 ${j - i}개 들어 있어요.`, `${each}° × ${j - i} = ${v}°`, [W(O, rays[i].a, rays[j].a, len * .72, R, { fill: .16 })], [label.slice(2)], '')
    ]);
  };
  ORIG['4-1s-u2-practice-11-original'] = fifths;
  ORIG['4-1i-u2-p107-practice-11'] = fifths;

  /* 12번 · 일품 107쪽 12: 관람차 2번과 7번 */
  const wheel = ({ svg, question }) => {
    const nums = textsOf(svg).filter(x => /^[1-8]$/.test(x.s)).sort((x, y) => +x.s - +y.s); if (nums.length !== 8) return null;
    const O = [nums.reduce((s, x) => s + x.p[0], 0) / 8, nums.reduce((s, x) => s + x.p[1] - 4, 0) / 8];
    const at = n => [nums[n - 1].p[0], nums[n - 1].p[1] - 4], dir = n => FM.ang(O, at(n));
    if (numsOf(question)[0] !== 135) return null;
    const way = [2, 1, 8, 7], rad = dist(O, at(2));
    if (way.slice(1).some((n, i) => !near(gap(dir(way[i]), dir(n)), 45, 2))) return null;
    const part = (i, col) => { const a = dir(way[i]), b = dir(way[i + 1]), s = mod(b - a) <= 180 ? a : b; return W(O, s, s + 45, rad * .46, col, { lab: '45°', lr: rad * .64, size: 12 }); };
    const spoke = (n, col) => L(O, FM.pt(O, rad - 16 * rad / 95, dir(n)), col, 3);
    return spec(['이웃한 두 관람차 45°'], '2번과 7번의 작은 각', [
      st('2번과 7번 관람차를 중심과 이어요.', '', [spoke(2, R), spoke(7, R)], ['2번', '7번'], ''),
      st('가까운 쪽으로 가면 2 → 1 → 8 → 7로 세 칸이에요. 한 칸은 45°예요.', '3칸', [spoke(1, B), spoke(8, B), part(0, B), part(1, G), part(2, B)], ['45°'], ''),
      st('세 칸의 각도를 더해요. 반대쪽은 5칸이라 더 커요.', '45° × 3 = 135°', [], ['작은 각', '작은 쪽'], '')
    ]);
  };
  ORIG['4-1s-u2-practice-12-original'] = wheel;
  ORIG['4-1i-u2-p107-practice-12'] = wheel;

  /* 13번 · 일품 107쪽 13: 세 번에 한 바퀴 */
  const turns = ({ svg, question, prompt }) => {
    const disc = circles(svg).sort((x, y) => y.r - x.r)[0], t = textOf(prompt);
    const a = +(t.match(/(?:처음에는|첫 번째에는) (\d+)°/u) || [])[1], b = +(t.match(/두 번째에는 (\d+)°/u) || [])[1];
    const c = 360 - a - b; if (!disc || !a || !b || numsOf(question)[0] !== c) return null;
    const O = disc.c, r = disc.r;
    const turn = (from, d, col, lab) => W(O, 90 - from - d, 90 - from, r * .8, col, { lab, lr: r * .5, fill: .2, size: r > 60 ? 14 : 11 });
    const arm = from => L(O, FM.pt(O, r, 90 - from), 'ink', 2);
    return spec([`${a}°`, `${b}°`, '한 바퀴'], '세 번째에 돌아야 하는 각', [
      st('바늘이 한 바퀴를 돌면 360°예요.', '한 바퀴 = 360°', [{ k: 'c', c: O, r: r - 3, col: B, w: 2.4 }], ['한 바퀴'], '한 바퀴는 360°'),
      st(`처음에 ${a}°를 돌아요.`, `${a}°`, [turn(0, a, B, `${a}°`), arm(a)], [`${a}°`], ''),
      st(`이어서 ${b}°를 돌아요.`, `${a}° + ${b}° = ${a + b}°`, [turn(a, b, G, `${b}°`), arm(a + b)], [`${b}°`], ''),
      st('남은 부분이 세 번째에 돌 각이에요.', `360° − ${a + b}° = ${c}°`, [turn(a + b, c, R, `${c}°`)], [], '')
    ]);
  };
  ORIG['4-1s-u2-practice-13-original'] = turns;
  ORIG['4-1i-u2-p107-practice-13'] = turns;

  /* 14번 · 일품 107쪽 14: 평각 9등분, 몇 배 */
  const ninths = ({ svg, question, prompt }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 10) return null;
    const { O, rays, len } = hub, m = textOf(prompt).match(/각 ([ㄱ-ㅎ])ㅇ([ㄱ-ㅎ])의 크기는 각 ([ㄱ-ㅎ])ㅇ([ㄱ-ㅎ])/u); if (!m) return null;
    const idx = s => rays.indexOf(named(hub, s));
    const span = (x, y) => { const i = idx(x), j = idx(y); return i < 0 || j < 0 ? null : [Math.min(i, j), Math.max(i, j)]; };
    const big = span(m[1], m[2]), small = span(m[3], m[4]); if (!big || !small) return null;
    const n = big[1] - big[0], k = small[1] - small[0]; if (!k || numsOf(question)[0] !== n / k) return null;
    const cells = ([i, j], rad, col) => [...Array(j - i).keys()].map(d => W(O, rays[i + d].a, rays[i + d + 1].a, rad, col, { lab: String(d + 1), lr: rad - 11, size: 11, fill: d % 2 ? .1 : .22 }));
    const A1 = `각 ${m[1]}ㅇ${m[2]}`, A2 = `각 ${m[3]}ㅇ${m[4]}`;
    return spec(['평각을 똑같이 9개로'], `${A1}은 ${A2}의 몇 배`, [
      st('180°를 똑같이 9개로 나눴어요. 작은 각 하나는 20°예요.', '180° ÷ 9 = 20°', [A(O, rays[0].a, rays[9].a, len * .24, 'amber'), T([O[0] + len * .55, O[1] + 16], '180° ÷ 9 = 20°', 'amber', 12)], ['9개'], '평각은 180°'),
      st(`${A1}에 들어 있는 작은 각을 세어요.`, `${n}칸 → 20° × ${n} = ${n * 20}°`, cells(big, len * .74, B), [`${m[1]}ㅇ${m[2]}`], ''),
      st(`${A2}에 들어 있는 작은 각을 세어요.`, `${k}칸 → 20° × ${k} = ${k * 20}°`, cells(small, len * .46, R), [`${m[3]}ㅇ${m[4]}`], ''),
      st('몇 배인지 칸 수로 나눠요.', `${n} ÷ ${k} = ${n / k}(배)`, [], ['몇 배'], '')
    ]);
  };
  ORIG['4-1s-u2-practice-14-original'] = ninths;
  ORIG['4-1i-u2-p107-practice-14'] = ninths;

  /* 한 점 주위에서 어떤 글자가 놓인 부채꼴 [시작각, 끝각] */
  const sectorAt = (hub, p) => {
    const list = hub.rays.map(r => mod(r.a)).sort((x, y) => x - y), a = FM.ang(hub.O, p);
    const i = list.findIndex((x, k) => mod(a - x) < (mod(list[(k + 1) % list.length] - x) || 360));
    return i < 0 ? null : [list[i], list[i] + mod(list[(i + 1) % list.length] - list[i])];
  };
  /* 글자의 가운데(대략) */
  const mid = (hub, s) => { const t = hub.texts.find(x => x.s === s); return t ? [t.p[0] + (t.mid ? 0 : 5), t.p[1] - 4] : null; };
  const sector = (hub, s) => { const p = mid(hub, s); return p && sectorAt(hub, p); };

  /* 15번 · 일품 108쪽 24: 표시된 각을 점마다 세기 */
  const marked = ({ fig, question }) => {
    const groups = [];
    fig.arcs.forEach(a => { const g = groups.find(x => dist(x.c, a.c) < 6); if (g) g.list.push(a); else groups.push({ c: a.c, list: [a] }); });
    groups.forEach(g => { g.sum = g.list.reduce((s, a) => s + a.span, 0); });
    const corner = groups.filter(g => g.sum < 160), edge = groups.filter(g => g.sum >= 160 && g.sum < 200), center = groups.filter(g => g.sum > 300);
    if (corner.length !== 4 || edge.length !== 4 || center.length !== 1) return null;
    const arcs = gs => gs.reduce((s, g) => s.concat(g.list), []);
    const sharp = gs => arcs(gs).filter(a => a.span < 88).length, blunt = gs => arcs(gs).filter(a => a.span > 92).length;
    const all = [corner, edge, center], A1 = all.map(sharp), O1 = all.map(blunt), plus = l => l.join(' + ');
    const na = A1.reduce((s, x) => s + x, 0), no = O1.reduce((s, x) => s + x, 0);
    if (arcs(groups).length !== na + no || !same(numsOf(question), [na, no])) return null;
    const paint = gs => arcs(gs).map(a => W(a.c, a.start, a.start + a.span, Math.max(a.r + 1, gs === center ? 15 : 0), a.span < 90 ? B : R, { fill: .45 }));
    const eq = i => `예각 ${A1[i]}개, 둔각 ${O1[i]}개`;
    return spec(['표시된 각'], '예각과 둔각의 개수', [
      st('먼저 네 꼭짓점에 표시된 각을 세어요. 예각은 파랑, 둔각은 주황으로 칠해요.', eq(0), paint(corner), ['표시된 각'], '90°보다 작으면 예각, 크면 둔각'),
      st('변 위의 네 점에 표시된 각을 세어요.', eq(1), paint(edge), ['예각'], ''),
      st('가운데 점에 표시된 각을 세어요.', eq(2), paint(center), ['둔각'], ''),
      st('예각끼리, 둔각끼리 더해요.', `예각 ${plus(A1)} = ${na}(개), 둔각 ${plus(O1)} = ${no}(개)`, [], [], '')
    ]);
  };
  ORIG['4-1s-u2-practice-15-original'] = marked;
  ORIG['4-1i-u2-p108-practice-24'] = marked;

  /* 18번 · 일품 20쪽 탐구 2: 평각 10등분의 예각·둔각 */
  const tenths = ({ svg, question }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 11) return null;
    const { O, rays, len } = hub, a = i => rays[i].a;
    if (rays.some((r, i) => !near(r.a, i * 18, 2)) || !same(numsOf(question), [34, 14])) return null;
    const span = (k, rad, col) => A(O, 0, k * 18, rad, col);
    return spec(['직선을 똑같이 10개로'], '예각과 둔각의 개수', [
      st('180°를 10개로 나눴어요. 작은 각 하나(1칸)는 18°예요.', '180° ÷ 10 = 18°', [...Array(10).keys()].map(i => W(O, a(i), a(i + 1), len * .34, i % 2 ? G : B, { lab: String(i + 1), lr: len * .26, size: 10 })), ['10개'], '직선의 각은 180°'),
      st('1칸부터 4칸까지(18°~72°)는 예각이에요. 칸이 하나 늘 때마다 개수는 1개씩 줄어요.', '1칸 10개, 2칸 9개, 3칸 8개, 4칸 7개', [1, 2, 3, 4].map((k, i) => span(k, len * (.46 + i * .08), B)), ['예각'], '90°보다 작으면 예각'),
      st('5칸은 90°인 직각이라 세지 않아요.', '18° × 5 = 90°', [A(O, 0, 90, len * .76, 'amber', { lab: '90°', la: 99, lr: len * .62, size: 11 })], [], '직각은 둔각도 예각도 아니에요'),
      st('6칸부터 9칸까지(108°~162°)는 둔각이에요.', '6칸 5개, 7칸 4개, 8칸 3개, 9칸 2개', [6, 7, 8, 9].map((k, i) => span(k, len * (.83 + i * .055), R)), ['둔각'], '90°보다 크고 180°보다 작으면 둔각'),
      st('각각 더해요.', '예각 10+9+8+7 = 34(개), 둔각 5+4+3+2 = 14(개)', [], [], '')
    ]);
  };
  ORIG['4-1s-u2-practice-18-original'] = tenths;
  ORIG['4-1i-u2-p20-exploration-2'] = tenths;

  /* 19번 삼각형 ㄱㄴㄷ의 꼭짓점 ㄱ에서 밑변에 그은 선분: 예각이 가장 많을 때 */
  ORIG['4-1s-u2-practice-19-original'] = ({ svg, question }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 7 || numsOf(question)[0] !== 28) return null;
    const { O, rays } = hub, a = i => rays[i].a, feet = rays.map(r => r.end);
    const y = feet[0][1]; if (feet.some(p => !near(p[1], y, 1)) || a(6) - a(0) >= 90) return null;
    const from = (i, r0, d, col) => [...Array(6 - i).keys()].map(k => A(O, a(i), a(i + k + 1), r0 + k * d, col));
    const tags = feet.map((p, i) => T([p[0], y + 13], CIRC[i], B, 11));
    /* 밑변 위의 점에서 두 각 중 작은(예각) 쪽 */
    const acuteAt = p => { const up = FM.ang(p, O); return up < 90 ? W(p, 0, up, 13, R, { fill: .3 }) : W(p, up, 180, 13, R, { fill: .3 }); };
    const left = feet[0], right = feet[6];
    const corner = (p, q) => { const x = FM.ang(p, O), z = FM.ang(p, q); return mod(z - x) <= 180 ? W(p, x, x + mod(z - x), 16, G, { fill: .3 }) : W(p, z, z + mod(x - z), 16, G, { fill: .3 }); };
    return spec(['삼각형 안의 선분', '직각은 없음'], '예각이 가장 많을 때의 개수', [
      st('꼭짓점 ㄱ에 모인 선분은 7개예요. 각 ㄴㄱㄷ이 직각보다 작으면 ㄱ의 각은 모두 예각이에요.', '꼭짓점 ㄱ의 선분 ①~⑦', [A(O, a(0), a(6), 60, 'amber')].concat(tags), ['최대'], '90°보다 작은 각이 예각이에요'),
      st('①과 다른 선분을 짝지어요.', '①②, ①③, …, ①⑦ → 6개', from(0, 18, 8, B), [], ''),
      st('②부터도 같은 방법으로 세어요. 하나씩 줄어요.', 'ㄱ의 예각 6+5+4+3+2+1 = 21(개)', from(1, 22, 8, G), [], ''),
      st('밑변 위의 점 5개에서는 두 각을 합치면 180°예요. 직각이 없으니 점마다 예각이 1개씩이에요.', '밑변 위의 점 → 5개', feet.slice(1, 6).map(acuteAt), ['직각은 아니다'], '곧은 직선의 각은 180°'),
      st('꼭짓점 ㄴ과 ㄷ의 각도 예각일 수 있어요.', '꼭짓점 ㄴ, ㄷ → 2개', [corner(left, right), corner(right, left)], [], ''),
      st('모두 더해요.', '예각 21 + 5 + 2 = 28(개)', [], ['몇 개'], '')
    ]);
  };

  /* 25번 한 점 주위의 네 각 */
  ORIG['4-1s-u2-practice-25-original'] = ({ svg, question }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 4) return null;
    const keys = ['105°', '40°'], secs = keys.map(s => sector(hub, s)), box = sector(hub, '□'); if (secs.some(x => !x) || !box) return null;
    /* 직각은 숫자 없이 직각 표시만: 나머지 한 부채꼴 */
    const taken = secs.concat([box]).map(x => Math.round(x[0]));
    const quarter = hub.rays.map(r => sectorAt(hub, FM.pt(hub.O, 20, r.a + 1))).find(x => x && !taken.includes(Math.round(x[0])));
    if (!quarter || !near(quarter[1] - quarter[0], 90, 2)) return null;
    secs.push(quarter);
    const vals = [105, 40, 90], sum = vals[0] + vals[1] + vals[2], v = 360 - sum; if (numsOf(question)[0] !== v) return null;
    const { O } = hub;
    return spec(['105°', '40°', '직각'], '나머지 한 각', [
      st('한 점 둘레를 한 바퀴 돌면 360°예요.', '네 각의 합 = 360°', [{ k: 'c', c: O, r: 17, col: B, w: 2.4 }], ['네 개의 각'], '한 점 둘레의 각은 360°'),
      st('알고 있는 세 각을 더해요.', `${vals.join('° + ')}° = ${sum}°`, secs.map((x, i) => W(O, x[0], x[1], 52, i % 2 ? G : B)), ['105°', '40°', '90°'], ''),
      st('360°에서 빼면 나머지 한 각이에요.', `360° − ${sum}° = ${v}°`, [W(O, box[0], box[1], 52, R, { lab: `${v}°`, la: 188, lr: 70, size: 15 })], [], '')
    ]);
  };

  /* 26번 가장 작은 각 */
  ORIG['4-1s-u2-practice-26-original'] = ({ svg, question }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 4) return null;
    const { O, rays, len } = hub, a = i => rays[i].a, names = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'].map(s => named(hub, s)); if (names.some(x => !x)) return null;
    const pairs = [['ㄱ', 'ㄴ', 0], ['ㄴ', 'ㄷ', 1], ['ㄷ', 'ㄹ', 2]].map(([x, y, i]) => {
      const p = names['ㄱㄴㄷㄹ'.indexOf(x)].a, q = names['ㄱㄴㄷㄹ'.indexOf(y)].a;
      return { name: `각 ${x}ㅇ${y}`, a0: Math.min(p, q), a1: Math.max(p, q), v: Math.round(Math.abs(p - q)), col: [B, R, G][i] };
    });
    const min = pairs.slice().sort((x, y) => x.v - y.v)[0];
    if (!answerOf(question).includes(min.name.slice(2))) return null;
    return spec(['한 점에서 뻗은 반직선 4개'], '가장 작은 각', [
      st('다른 각을 품은 큰 각은 가장 작을 수 없어요. 이웃한 세 각만 비교해요.', '각 ㄱㅇㄴ, 각 ㄴㅇㄷ, 각 ㄷㅇㄹ', pairs.map(x => W(O, x.a0, x.a1, len * .28, x.col)), ['가장 작은 각'], '각의 크기는 두 변이 벌어진 정도예요'),
      st('변의 길이는 상관없어요. 각도기로 벌어진 정도를 재어 봐요.', pairs.map(x => `${x.name.slice(2)} 약 ${x.v}°`).join(', '), pairs.map(x => T(FM.pt(O, len * .5, (x.a0 + x.a1) / 2), `${x.v}°`, x.col, 12)), [], ''),
      st(`가장 적게 벌어진 각은 ${min.name}이에요.`, min.name, [W(O, min.a0, min.a1, len * .72, R, { fill: .22 })], [], '')
    ]);
  };

  /* 부채꼴 [시작, 끝] 에 판서하기 */
  const S = (hub, x, r, col, o) => W(hub.O, x[0], x[1], r, col, o);

  /* 27번 한 점 주위의 ㉠+㉡+㉢ */
  ORIG['4-1s-u2-practice-27-original'] = ({ svg, question }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 5) return null;
    const [p, q, k1, k2, k3] = ['41°', '86°', '㉠', '㉡', '㉢'].map(s => sector(hub, s)); if ([p, q, k1, k2, k3].some(x => !x)) return null;
    if (new Set([p, q, k1, k2, k3].map(x => Math.round(x[0]))).size !== 5) return null;
    const v = 360 - 41 - 86; if (numsOf(question)[0] !== v) return null;
    return spec(['41°', '86°'], '㉠, ㉡, ㉢의 각도의 합', [
      st('다섯 각이 한 점 둘레를 꼭 채워요.', '다섯 각의 합 = 360°', [{ k: 'c', c: hub.O, r: 15, col: 'amber', w: 2.4 }], [], '한 점 둘레의 각은 360°'),
      st('크기를 아는 두 각은 41°와 86°예요.', '41° + 86° = 127°', [S(hub, p, 50, B), S(hub, q, 44, B)], [], ''),
      st('남은 세 부분이 ㉠, ㉡, ㉢이에요. 하나씩 몰라도 합은 구할 수 있어요.', '㉠ + ㉡ + ㉢ = 360° − 127°', [S(hub, k1, 60, R), S(hub, k2, 60, R), S(hub, k3, 60, R)], ['㉠', '㉡', '㉢'], ''),
      st('빼서 구해요.', `360° − 41° − 86° = ${v}°`, [], ['합'], '')
    ]);
  };

  /* 28번 · 일품 111쪽 41: 겹친 두 각 */
  const overlap = ({ svg, question, prompt }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 4) return null;
    const m = textOf(prompt).match(/각 ㄱ([ㄱ-ㅎ])ㄷ[^\d]*(\d+)°.*?각 ㄴ[ㄱ-ㅎ]ㄹ[^\d]*(\d+)°/u); if (!m) return null;
    const rays = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'].map(s => named(hub, s)); if (rays.some(x => !x)) return null;
    const [g, n, d, r] = rays.map(x => (x.a > 180 ? x.a - 360 : x.a)), V = m[1], a = +m[2], b = +m[3], v = a + b - 180;
    if (!near(g - r, 180, 2) || !near(g - d, a, 3) || !near(n - r, b, 3) || numsOf(question)[0] !== v) return null;
    const rr = pick(question);
    const O = hub.O, u = hub.len, has = svg.querySelector('text') && hub.texts.some(x => /°/.test(x.s));
    return spec([`각 ㄱ${V}ㄷ ${a}°`, `각 ㄴ${V}ㄹ ${b}°`], `각 ㄴ${V}ㄷ의 크기`, [
      st('점 ㄱ에서 점 ㄹ까지는 곧은 직선이에요.', `각 ㄱ${V}ㄹ = 180°`, [L(rays[0].end, rays[3].end, 'amber', 4), T([O[0] - 14, O[1] - u * .5], '180°', 'amber', 11)], [], '곧은 직선의 각은 180°'),
      st(`각 ㄱ${V}ㄷ은 ${a}°예요.`, `${a}°`, [A(O, d, g, u * rr(.62, .52), B, has ? {} : { lab: `${a}°`, la: 68, lr: u * .62 })], [`${a}°`], ''),
      st(`각 ㄴ${V}ㄹ은 ${b}°예요.`, `${b}°`, [A(O, r, n, u * rr(.74, .68), G, has ? {} : { lab: `${b}°`, la: -62, lr: u * .8 })], [`${b}°`], ''),
      st(`두 각을 더하면 겹친 각 ㄴ${V}ㄷ이 두 번 들어가요. 180°를 빼면 겹친 각만 남아요.`, `${a}° + ${b}° − 180° = ${v}°`, [W(O, d, n, u * .4, R, { lab: `${v}°`, lr: u * .5, fill: .24 })], [`ㄴ${V}ㄷ`], '')
    ]);
  };
  ORIG['4-1s-u2-practice-28-original'] = overlap;
  ORIG['4-1i-u2-p111-practice-41'] = overlap;

  /* 29번 · 일품 111쪽 42: 직각 두 개가 겹친 그림 */
  const twoRight = ({ svg, question }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 4) return null;
    const [g, n, d, r] = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'].map(s => (named(hub, s) || {}).a); if ([g, n, d, r].some(x => x === undefined)) return null;
    if (!near(g - d, 90, 2) || !near(n - r, 90, 2) || !near(d - r, 40, 2) || numsOf(question)[0] !== 40) return null;
    const O = hub.O, u = hub.len;
    return spec(['직각 2개', '40°'], '㉠의 크기', [
      st('각 ㄴㅇㄹ은 직각이에요. 40°를 빼면 가운데 각 ㄴㅇㄷ을 알 수 있어요.', '각 ㄴㅇㄷ = 90° − 40° = 50°', [A(O, r, n, u * .62, B), W(O, d, n, u * .42, G, { lab: '50°', lr: u * .53 })], ['40°', '직각'], '직각은 90°'),
      st('각 ㄱㅇㄷ도 직각이에요. 여기에서 50°를 빼면 ㉠이에요.', '㉠ = 90° − 50° = 40°', [A(O, d, g, u * .72, R), W(O, n, g, u * .3, R, { lab: '40°', lr: u * .8, la: 108, fill: .2 })], ['㉠'], ''),
      st('㉠과 40°인 각은 둘 다 90°에서 각 ㄴㅇㄷ을 뺀 것이라 크기가 같아요.', '㉠ = 40°', [], ['㉠'], '')
    ]);
  };
  ORIG['4-1s-u2-practice-29-original'] = twoRight;
  ORIG['4-1i-u2-p111-practice-42'] = twoRight;

  /* 31번 · 일품 110쪽 37: 직각을 1배와 5배로 */
  const fiveTimes = ({ svg, question, prompt }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 4) return null;
    const [g, n, d, r] = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'].map(s => (named(hub, s) || {}).a); if ([g, n, d, r].some(x => x === undefined)) return null;
    const k = +(textOf(prompt).match(/(\d+)배/u) || [])[1], x = 90 / (k + 1), v = x + 90;
    if (!k || !near(d - n, 90, 2) || !near(r - d, x, 2) || numsOf(question)[0] !== v) return null;
    const O = hub.O, u = hub.len;
    return spec(['직각 표시', `${k}배`], '각 ㄹㅇㄴ의 크기', [
      st('직선 ㄱㄴ에서 각 ㄷㅇㄴ이 직각이니, 남은 각 ㄱㅇㄷ도 90°예요.', '각 ㄱㅇㄷ = 180° − 90° = 90°', [A(O, d, g, u * .52, B, { lab: '90°', la: 140, lr: u * .64 })], [], '곧은 직선의 각은 180°'),
      st(`각 ㄹㅇㄷ을 □라 하면 각 ㄱㅇㄹ은 □의 ${k}배예요.`, `□ + ${k} × □ = 90°`, [W(O, d, r, u * .8, R, { lab: '□', lr: u * .92 }), W(O, r, g, u * .34, G, { lab: `${k}×□`, la: 150, lr: u * .46 })], [`${k}배`], ''),
      st('□를 구해요.', `□ = 90° ÷ ${k + 1} = ${x}°`, [T(FM.pt(O, u * .96, 80), `${x}°`, R, 13)], [], ''),
      st('각 ㄹㅇㄴ은 □와 직각을 더한 각이에요.', `${x}° + 90° = ${v}°`, [A(O, n, r, u * .22, 'amber', { lab: `${v}°`, la: 40, lr: u * .36 })], ['ㄹㅇㄴ'], '')
    ]);
  };
  ORIG['4-1s-u2-practice-31-original'] = fiveTimes;
  ORIG['4-1i-u2-p110-practice-37'] = fiveTimes;

  /* 32번 직선 위의 각과 맞꼭지각 */
  ORIG['4-1s-u2-practice-32-original'] = ({ svg, question }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 5) return null;
    const [p, q, k1, k2] = ['85°', '65°', '㉮', '㉯'].map(s => sector(hub, s)); if ([p, q, k1, k2].some(x => !x)) return null;
    if (!near(mod(k2[0] - q[0]), 180, 2) || numsOf(question)[0] !== 95) return null;
    return spec(['85°', '65°'], '㉮와 ㉯의 각도의 합', [
      st('85°, ㉮, 65°는 곧은 직선 위에 나란히 있어요.', '㉮ = 180° − 85° − 65° = 30°', [S(hub, p, 46, B), S(hub, q, 46, G), S(hub, k1, 54, R, { lab: '30°', lr: 76 })], ['㉮'], '곧은 직선의 각은 180°'),
      st('㉯는 65°인 각과 마주 보는 각이에요.', '㉯ = 65°', [S(hub, q, 46, G, { fill: .08 }), S(hub, k2, 46, G, { lab: '65°', la: 196, lr: 64 })], ['㉯'], '맞꼭지각은 크기가 같아요'),
      st('두 각을 더해요.', '㉮ + ㉯ = 30° + 65° = 95°', [], ['합'], '')
    ]);
  };

  /* 33번 · 일품 111쪽 44: 맞꼭지각으로 차 구하기 */
  const diffByOpp = ({ fig, svg, question }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 5) return null;
    const k1 = sector(hub, '㉠'), k2 = sector(hub, '㉡'); if (!k1 || !k2) return null;
    const O = hub.O, o0 = mod(k1[0] + 180), size = k1[1] - k1[0], part = size - (k2[1] - k2[0]);
    /* 75°는 ㉠의 맞꼭지각 안에서 ㉡을 뺀 부분 */
    if (!near(mod(k2[1] - o0), size, 2.5) || !near(part, 75, 2.5) || numsOf(question)[0] !== 75) return null;
    const rr = pick(question);
    return spec(['75°'], '㉠과 ㉡의 크기의 차', [
      st('㉠과 마주 보는 각을 찾아요. 크기가 ㉠과 같아요.', '맞꼭지각 = ㉠', [S(hub, k1, rr(46, 30), B), W(O, o0, o0 + size, rr(46, 30), B, { fill: .1 })], ['㉠'], '맞꼭지각은 크기가 같아요'),
      st('마주 보는 각은 75°인 각과 ㉡을 합친 것이에요.', '㉠ = 75° + ㉡', [W(O, o0, o0 + part, rr(54, 38), G, fig.arcs.length ? {} : { lab: '75°', lr: 26 }), S(hub, k2, rr(54, 38), R)], ['㉡', '75°'], ''),
      st('㉠에서 ㉡을 빼면 75°만 남아요.', '㉠ − ㉡ = 75°', [], ['차'], '')
    ]);
  };
  ORIG['4-1s-u2-practice-33-original'] = diffByOpp;
  ORIG['4-1i-u2-p111-practice-44'] = diffByOpp;

  /* 34번 세 직선: ㄱ − ㄴ + ㄷ */
  ORIG['4-1s-u2-practice-34-original'] = ({ svg, question }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 6) return null;
    const [p, q, g, n, d] = ['30°', '95°', 'ㄱ', 'ㄴ', 'ㄷ'].map(s => sector(hub, s)); if ([p, q, g, n, d].some(x => !x)) return null;
    if (!near(mod(g[0] - q[0]), 180, 2) || !near(mod(d[0] - p[0]), 180, 2) || numsOf(question)[0] !== 70) return null;
    return spec(['30°', '95°'], 'ㄱ − ㄴ + ㄷ', [
      st('ㄱ은 95°인 각과 마주 보는 각이에요.', 'ㄱ = 95°', [S(hub, q, 46, B), S(hub, g, 46, B, { lab: '95°', lr: 66 })], ['ㄱ'], '맞꼭지각은 크기가 같아요'),
      st('ㄴ은 30°, 95°와 함께 곧은 직선 위에 있어요.', 'ㄴ = 180° − 30° − 95° = 55°', [S(hub, p, 62, G), S(hub, n, 48, R, { lab: '55°', lr: 76 })], ['ㄴ'], '곧은 직선의 각은 180°'),
      st('ㄷ은 30°인 각과 마주 보는 각이에요.', 'ㄷ = 30°', [S(hub, p, 62, G, { fill: .08 }), S(hub, d, 62, G, { lab: '30°', lr: 80 })], ['ㄷ'], '맞꼭지각은 크기가 같아요'),
      st('식에 넣어 계산해요.', '95° − 55° + 30° = 70°', [], [], '')
    ]);
  };

  /* 35번 · 일품 110쪽 40: 7개의 직선이 만드는 맞꼭지각 */
  const sevenLines = ({ svg, question }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 14 || numsOf(question)[0] !== 42) return null;
    const { O, rays, len } = hub, lines = rays.slice(0, 7).map((r, i) => ({ a: r.a, p: r.end, q: rays[i + 7].end }));
    if (rays.slice(0, 7).some((r, i) => !near(rays[i + 7].a - r.a, 180, 2))) return null;
    const tags = lines.map((x, i) => { const d = dist(O, x.p), out = FM.pt(O, d + 10, x.a); return T(out[1] < 10 ? FM.pt(O, d - 5, x.a + 6) : out, CIRC[i], B, 11); });
    const x = lines[1].a, y = lines[4].a;
    return spec(['한 점에서 만나는 직선 7개'], '맞꼭지각은 모두 몇 쌍', [
      st('직선에 ①~⑦ 번호를 붙여요.', '직선 7개', tags, ['7개'], ''),
      st('직선 두 개(②와 ⑤)만 보면 맞꼭지각이 2쌍 생겨요.', '직선 2개 → 2쌍', [L(lines[1].p, lines[1].q, G, 3), L(lines[4].p, lines[4].q, G, 3), W(O, x, y, len * .34, R, { fill: .22 }), W(O, x + 180, y + 180, len * .34, R, { fill: .22 }), W(O, y, x + 180, len * .24, B, { fill: .2 }), W(O, y + 180, x + 360, len * .24, B, { fill: .2 })], ['맞꼭지각'], '마주 보는 두 각이 맞꼭지각이에요'),
      st('직선 두 개를 고르는 방법을 세어요. ①과 6개, ②와 남은 5개, … 이렇게요.', '6 + 5 + 4 + 3 + 2 + 1 = 21(가지)', [], [], ''),
      st('두 직선을 고를 때마다 2쌍씩이에요.', '21 × 2 = 42(쌍)', [], ['몇 쌍'], '')
    ]);
  };
  ORIG['4-1s-u2-practice-35-original'] = sevenLines;
  ORIG['4-1i-u2-p110-practice-40'] = sevenLines;

  /* 37번 · 일품 111쪽 45: 두 직선과 두 반직선 */
  const twoUnknown = ({ fig, svg, question }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 6) return null;
    const have = s => hub.texts.some(x => x.s === s), N1 = have('㉮') ? '㉮' : '㉠', N2 = have('㉯') ? '㉯' : '㉡';
    const k1 = sector(hub, N1), q = sector(hub, '65°'), t = sector(hub, '35°'), k2 = sector(hub, N2); if ([k1, q, t, k2].some(x => !x)) return null;
    /* 85°는 ㉠(㉮)과 위쪽에 마주 보는 65° 사이의 각 */
    const up = mod(q[0] + 180), mine = [up + (q[1] - q[0]), k1[0]];
    if (!near(mine[1] - mine[0], 85, 2) || !near(k2[1] - k2[0], 80, 2) || !same(numsOf(question), [30, 80])) return null;
    const clear = fig.arcs.length > 0;   // 일품 그림은 85°가 각 안에 호와 함께 적혀 있다
    const rr = pick(question);
    return spec(['85°', '65°', '35°'], `${N1}${N1 === '㉮' ? '와' : '과'} ${N2}의 크기`, [
      st('65°인 각과 마주 보는 각은 위쪽에 있어요.', '맞꼭지각 = 65°', [S(hub, q, rr(48, 30), G), W(hub.O, up, up + 65, rr(48, 30), G, { lab: '65°', lr: rr(66, 48) })], ['65°'], '맞꼭지각은 크기가 같아요'),
      st(`위쪽에서 ${N1}, 85°, 65°가 곧은 직선 위에 나란히 있어요.`, `${N1} = 180° − 85° − 65° = 30°`, [W(hub.O, mine[0], mine[1], rr(40, 55), B, clear ? {} : { lab: '85°', lr: 54 }), S(hub, k1, clear ? 62 : 50, R, { lab: '30°', la: 170, lr: 88 })], ['85°', N1], '곧은 직선의 각은 180°'),
      st(`아래쪽에서도 65°, 35°, ${N2}${N2 === '㉯' ? '가' : '이'} 곧은 직선 위에 있어요.`, `${N2} = 180° − 65° − 35° = 80°`, [S(hub, q, rr(48, 31), G, { fill: .08 }), S(hub, t, rr(48, 31), B), S(hub, k2, rr(48, 31), R, { lab: '80°', la: 342, lr: rr(70, 66) })], ['35°', N2], '곧은 직선의 각은 180°')
    ]);
  };
  ORIG['4-1s-u2-practice-37-original'] = twoUnknown;
  ORIG['4-1i-u2-p111-practice-45'] = twoUnknown;

  /* 38번 · 일품 110쪽 35: 이웃한 두 각의 합이 직각보다 작은 것 */
  const neighborPairs = ({ svg, question }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 7 || numsOf(question)[0] !== 3) return null;
    const { O, rays } = hub, a = rays.map(r => r.a);
    if (!near(a[3], 90, 2) || !near(a[4], 180, 2) || !near(a[5] - a[1], 180, 2) || !near(a[6] - a[2], 180, 2)) return null;
    const secs = a.map((x, i) => [x, i === 6 ? a[0] + 360 : a[i + 1]]);
    const small = secs.map((x, i) => [i, (i + 1) % 7]).filter(([i, j]) => secs[i][1] - secs[i][0] + secs[j][1] - secs[j][0] < 88);
    if (small.length !== 3 || small.map(x => x[0]).join() !== '0,1,4') return null;
    const tag = i => { const m = (secs[i][0] + secs[i][1]) / 2, wide = secs[i][1] - secs[i][0] > 60; return T(FM.pt(O, wide ? 46 : 72, i === 3 ? 135 : m), CIRC[i], B, 12); };
    const pair = (i, r, col) => A(O, secs[i][0], secs[i + 1][1], r, col);
    return spec(['직각', '직선 2개'], '이웃한 두 각의 합이 직각보다 작은 것', [
      st('꼭짓점 둘레의 각 7개에 차례로 번호를 붙여요. ④는 직각이에요.', '④ = 90°, ① + ② + ③ = 90°', secs.map((x, i) => tag(i)), ['직각'], '곧은 직선의 각은 180°'),
      st('①+②는 직각에서 ③을 뺀 것이라 직각보다 작아요.', '① + ② = 90° − ③', [pair(0, 38, G)], ['이웃하는 두 각'], ''),
      st('②+③도 직각에서 ①을 뺀 것이라 직각보다 작아요.', '② + ③ = 90° − ①', [pair(1, 52, R)], [], ''),
      st('⑤와 ⑥은 ①, ②와 마주 보는 각이에요. ⑤+⑥은 ①+②와 같아요.', '⑤ + ⑥ = ① + ②', [pair(4, 38, G)], ['직선 2개'], '맞꼭지각은 크기가 같아요'),
      st('다른 짝은 직각 ④나 큰 각 ⑦이 들어 있어서 직각보다 작지 않아요.', '(①②), (②③), (⑤⑥) → 3가지', [], ['몇 가지'], '')
    ]);
  };
  ORIG['4-1s-u2-practice-38-original'] = neighborPairs;
  ORIG['4-1i-u2-p110-practice-35'] = neighborPairs;

  /* 39번 · 일품 110쪽 38: 직선 위의 네 각 */
  const doubled = ({ svg, question }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 5 || numsOf(question)[0] !== 60) return null;
    const [a, b, c, d] = ['가', '나', '다', '라'].map(s => sector(hub, s)); if ([a, b, c, d].some(x => !x)) return null;
    if (!near(a[1] - a[0], 2 * (b[1] - b[0]), 3) || !near(d[1] - d[0], 2 * (c[1] - c[0]), 3)) return null;
    const rr = pick(question);
    const half = (x, s) => { const m = (x[0] + x[1]) / 2; return [W(hub.O, x[0], m, 62, G, { lab: s, lr: 80, size: 12 }), W(hub.O, m, x[1], 62, G, { lab: s, lr: 80, size: 12, fill: .26 })]; };
    return spec(['가는 나의 2배', '라는 다의 2배'], '(각 나)+(각 다)', [
      st('가는 나가 2개, 라는 다가 2개 있는 것과 같아요.', '가 = 나 + 나, 라 = 다 + 다', half(a, '나').concat(half(d, '다')), ['2배'], ''),
      st('네 각을 모두 더하면 곧은 직선의 각이에요.', '가 + 나 + 다 + 라 = 180°', [A(hub.O, a[0] < d[0] ? a[0] : d[0], Math.max(a[1], d[1]), rr(52, 24), 'amber'), T([hub.O[0] + 40, hub.O[1] + 10], '180°', 'amber', 11), S(hub, b, rr(58, 46), B), S(hub, c, rr(58, 46), R)], [], '곧은 직선의 각은 180°'),
      st('그러면 (나+다)가 모두 3묶음이에요.', '(나 + 다) × 3 = 180°', [], [], ''),
      st('3으로 나눠요.', '나 + 다 = 180° ÷ 3 = 60°', [], ['(각 나)+(각 다)'], '')
    ]);
  };
  ORIG['4-1s-u2-practice-39-original'] = doubled;
  ORIG['4-1i-u2-p110-practice-38'] = doubled;

  /* 40번 · 일품 110쪽 39: 가=㉠의 5배, 나=㉡의 5배 */
  const sixfold = ({ svg, question }) => {
    const hub = hubOf(svg); if (!hub || hub.rays.length !== 5 || numsOf(question)[0] !== 30) return null;
    const { O, rays } = hub, a = rays.map(r => r.a);
    const rr = pick(question);
    if (!near(a[1], 60, 2) || !near(a[2], 72, 2) || !near(a[3], 90, 2) || !near(a[4], 180, 2)) return null;
    const na = [a[0], a[1]], k2 = [a[1], a[2]], k1 = [a[2], a[3]], ga = [a[3], a[4]];
    return spec(['5배', '5배'], '㉠과 ㉡의 크기의 합', [
      st('가, ㉠, ㉡, 나를 모두 더하면 곧은 직선의 각이에요.', '가 + ㉠ + ㉡ + 나 = 180°', [S(hub, ga, rr(42, 36), B), S(hub, k1, rr(42, 36), R), S(hub, k2, rr(42, 36), G), S(hub, na, rr(42, 36), B)], [], '곧은 직선의 각은 180°'),
      st('가는 ㉠의 5배라서 가와 ㉠을 합치면 ㉠이 6개예요.', '가 + ㉠ = ㉠ × 6', [A(O, k1[0], ga[1], rr(72, 66), R)], ['각 가'], ''),
      st('나와 ㉡을 합치면 ㉡이 6개예요.', '나 + ㉡ = ㉡ × 6', [A(O, na[0], k2[1], rr(84, 76), G)], ['각 나'], ''),
      st('(㉠+㉡)이 6묶음이면 180°예요.', '㉠ + ㉡ = 180° ÷ 6 = 30°', [], ['합'], '')
    ]);
  };
  ORIG['4-1s-u2-practice-40-original'] = sixfold;
  ORIG['4-1i-u2-p110-practice-39'] = sixfold;

  /* 41번 (일품 112쪽 49 와 같은 문제: 그 판서의 풀이 순서) */
  ORIG['4-1s-u2-practice-41-original'] = ({ svg, question }) => {
    const base = own(svg, 'path')[0], segs = segments(svg), t = textsOf(svg);
    const pts = base ? (base.getAttribute('d').match(/-?\d*\.?\d+/g) || []).map(Number) : [];
    const cut = segs.filter(s => Math.abs(s.a[1] - s.b[1]) > 20 && Math.abs(s.a[1] - s.b[1]) < 80)[0];
    if (pts.length !== 6 || !cut || !t.some(x => x.s === '70°') || !t.some(x => x.s === '60°')) return null;
    const P = [pts[0], pts[1]], Q = [pts[2], pts[3]], Rr = [pts[4], pts[5]], C = cut.a, D = cut.b;
    const between = (v, x, y) => { const p = FM.ang(v, x), q = FM.ang(v, y); return mod(q - p) <= 180 ? [p, p + mod(q - p)] : [q, q + mod(p - q)]; };
    const at = (v, x, y, r, col, o) => { const z = between(v, x, y); return W(v, z[0], z[1], r, col, o); };
    const size = z => z[1] - z[0];
    const p = Math.round(size(between(P, Q, Rr))), q = Math.round(size(between(Rr, P, Q)));
    const k1 = 180 - p - q, k23 = 180 - p;
    if (p !== 70 || q !== 60 || numsOf(question)[0] !== k1 + k23) return null;
    return spec(['70°', '60°'], '㉠, ㉡, ㉢의 각도의 합', [
      st('㉠이 있는 삼각형부터 봐요.', `㉠ = 180° − ${p}° − ${q}° = ${k1}°`, [{ k: 'poly', pts: [P, Q, Rr], col: B }, at(P, Q, Rr, 11, B), at(Rr, P, Q, 14, B), at(Q, P, Rr, 18, R, { lab: `${k1}°`, lr: 42 })], ['㉠'], '삼각형의 세 각의 합은 180°'),
      st(`㉡, ㉢이 있는 삼각형은 한 각이 ${p}°예요.`, `㉡ + ㉢ = 180° − ${p}° = ${k23}°`, [{ k: 'poly', pts: [P, C, D], col: G }, at(C, P, D, 11, G), at(D, C, P, 62, G), T([(P[0] + D[0]) / 2 + 25, P[1] + 18], `㉡ + ㉢ = ${k23}°`, G, 14)], ['㉡', '㉢'], '삼각형의 세 각의 합은 180°'),
      st('세 각을 모두 더해요.', `㉠ + ㉡ + ㉢ = ${k1}° + ${k23}° = ${k1 + k23}°`, [], ['㉠', '㉡', '㉢'], '')
    ]);
  };
})(window);
