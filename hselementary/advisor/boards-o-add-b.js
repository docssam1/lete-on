/* 원문 전용 판서: 실력 4-1 2단원 확인학습 추가 등록 53·59·63·64·68·72·73·74·76번과 같은 일품 문제(유사문제에는 붙지 않는다).
   고정 원문이라 꼭짓점 좌표를 적고, 그 좌표·각도 글자가 그림에 있는지, 계산 값이 저장 답과 같은지 확인한 뒤에만 만든다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const { st, B, G, R, FM } = root.AdvisorBoardKit, AM = 'amber';

  /* ---------- 그림 읽기 ---------- */
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const mod = a => ((a % 360) + 360) % 360;
  const own = (svg, sel) => [...svg.querySelectorAll(sel)].filter(n => !n.closest('.ad-layer'));
  const matOf = (el, svg) => {
    const list = [];
    for (let n = el; n && n !== svg; n = n.parentNode) { const c = n.transform && n.transform.baseVal.consolidate(); if (c) list.push(c.matrix); }
    return p => list.reduce((q, m) => [m.a * q[0] + m.c * q[1] + m.e, m.b * q[0] + m.d * q[1] + m.f], p);
  };
  const numsIn = s => (String(s).match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  function vertices(svg) {
    const out = [];
    own(svg, 'line,polygon,rect,path').forEach(el => {
      const T0 = matOf(el, svg), add = (x, y) => out.push(T0([x, y])), n = k => +el.getAttribute(k) || 0;
      if (el.tagName === 'line') { add(n('x1'), n('y1')); add(n('x2'), n('y2')); }
      else if (el.tagName === 'rect') { add(n('x'), n('y')); add(n('x') + n('width'), n('y')); add(n('x'), n('y') + n('height')); add(n('x') + n('width'), n('y') + n('height')); }
      else if (el.tagName === 'polygon') { const p = numsIn(el.getAttribute('points')); for (let i = 0; i + 1 < p.length; i += 2) add(p[i], p[i + 1]); }
      else {
        const d = (el.getAttribute('d') || '').replace(/A[^MLHVZA]*/g, ''); if (/[CQSTa-y]/.test(d)) return;
        let x = 0, y = 0;
        (d.match(/[MLHVZ][^MLHVZz]*/g) || []).forEach(tok => {
          const v = numsIn(tok.slice(1));
          if (tok[0] === 'H') v.forEach(k => add(x = k, y));
          else if (tok[0] === 'V') v.forEach(k => add(x, y = k));
          else for (let i = 0; i + 1 < v.length; i += 2) add(x = v[i], y = v[i + 1]);
        });
      }
    });
    return out;
  }
  const textsOf = svg => own(svg, 'text').map(el => {
    const s = el.textContent.trim(), size = +el.getAttribute('font-size') || 14;
    const middle = el.closest('[text-anchor="middle"]');
    const x = +el.getAttribute('x') + (middle ? 0 : s.length * size * .3), y = +el.getAttribute('y') - (el.getAttribute('dominant-baseline') ? 0 : size * .35);
    return { s, size, p: matOf(el, svg)([x, y]) };
  });
  const textAt = (svg, s) => textsOf(svg).filter(t => t.s === s).map(t => t.p);
  const has = (svg, list) => { const all = textsOf(svg).map(t => t.s); return list.every(s => { const i = all.indexOf(s); if (i < 0) return false; all.splice(i, 1); return true; }); };
  /* 적어 둔 꼭짓점이 모두 그림에 있는 모양을 고른다 */
  const pick = (svg, forms) => {
    const v = vertices(svg);
    const name = Object.keys(forms).find(k => Object.values(forms[k]).every(p => v.some(q => dist(q, p) < 1.5)));
    return name ? Object.assign({ kind: name }, forms[name]) : null;
  };
  const is = (question, ...v) => numsIn(String(question.answer).replace(/<[^>]*>/g, '')).join() === v.join();
  const cross = (a, b, c, d) => FM.isect(a, b, c, d);
  const degAt = (c, p, q) => { const d = mod(FM.ang(c, p) - FM.ang(c, q)); return Math.min(d, 360 - d); };

  /* ---------- 판서 도형 ---------- */
  /* c 에서 p·q 방향 사이의 작은 각(big 이면 큰 각) */
  const W = (c, p, q, r, col, o) => {
    let a = FM.ang(c, p), b = FM.ang(c, q); if (mod(b - a) > 180) [a, b] = [b, a];
    if (o && o.big) [a, b] = [b, a];
    return Object.assign({ k: 'w', c, a0: a, a1: a + mod(b - a), r, col, fill: .22, size: 13 }, o || {});
  };
  const PG = (pts, col, fill) => ({ k: 'poly', pts, col, fill: fill ?? .08 });
  const L = (p, q, col, w) => ({ k: 'l', p, q, col, w: w || 2.2 });
  /* 점선: 지난 단계에서 CSS 가 dasharray 를 지우므로 짧은 선을 이어 그린다 */
  const DL = (p, q, col) => {
    const len = dist(p, q), at = t => `${(p[0] + (q[0] - p[0]) * t / len).toFixed(1)} ${(p[1] + (q[1] - p[1]) * t / len).toFixed(1)}`;
    return { k: 'p', col, w: 1.8, d: Array.from({ length: Math.ceil(len / 9) }, (_, i) => `M${at(i * 9)}L${at(Math.min(len, i * 9 + 5))}`).join('') };
  };
  const T = (c, s, col, size) => ({ k: 't', c, s, col, size: size || 13 });
  const C = (c, r, col) => ({ k: 'c', c, r, col, w: 1.8 });
  const sq = (v, p, q, col) => { const u = FM.pt(v, 10, FM.ang(v, p)), w = FM.pt(v, 10, FM.ang(v, q)); return { k: 'poly', pts: [v, u, [u[0] + w[0] - v[0], u[1] + w[1] - v[1]], w], col, fill: .25 }; };
  const spec = (given, ask, steps) => ({ given, ask, steps, answerStep: { ops: [], hl: [] } });
  /* 각 호가 원본 글자·표시를 지나가면 반지름만 조금 옮기고, 선은 글자 자리를 비워 둔다 */
  const tidy = (out, svg) => {
    const boxes = textsOf(svg).filter(t => t.s).map(({ s, size, p }) => {
      const w = [...s].reduce((n, ch) => n + (ch.charCodeAt(0) < 256 ? .55 : .9), 0);
      return { p, hw: w * size / 2 * .8 + 1.5, hh: size * .36 + 1.5 };
    });
    const covered = q => boxes.some(b => Math.abs(q[0] - b.p[0]) < b.hw && Math.abs(q[1] - b.p[1]) < b.hh);
    const free = (o, r) => {
      for (let a = o.a0; a <= o.a1; a += 1.5) if (covered(FM.pt(o.c, r, a))) return false;
      return true;
    };
    const cut = o => {
      const n = Math.ceil(dist(o.p, o.q)), at = i => [o.p[0] + (o.q[0] - o.p[0]) * i / n, o.p[1] + (o.q[1] - o.p[1]) * i / n], parts = [];
      let from = null;
      for (let i = 0; i <= n + 1; i++) {
        const open = i <= n && !covered(at(i));
        if (open && from === null) from = i;
        if (!open && from !== null) { if (i - 1 - from > 3) parts.push(Object.assign({}, o, { p: at(from), q: at(i - 1) })); from = null; }
      }
      return parts;
    };
    out.steps.forEach(step => { step.ops = (step.ops || []).flatMap(o => o.k === 'l' ? cut(o) : [o]); });
    out.steps.forEach(step => step.ops.forEach(o => {
      if (o.k !== 'w') return;
      const r = [0, -3, 3, -6, 6, -9, 9, -12, 12, -15, 15, 18, 21].map(d => o.r + d).find(v => v >= 8 && free(o, v));
      if (r) o.r = r;
    }));
    return out;
  };
  const reg = (ids, fn) => ids.forEach(id => { ORIG[id] = args => { const out = fn(args); return out && tidy(out, args.svg); }; });
  const S = n => `4-1s-u2-practice-${n}-original`;
  const I = (page, n) => `4-1i-u2-p${page}-practice-${n}`;
  const HALF = '곧은 직선의 각은 180°', TRI = '삼각형의 세 각의 합은 180°', QUAD = '사각형의 네 각의 합은 360°', VERT = '마주 보는 각(맞꼭지각)은 크기가 같아요', ROUND = '한 바퀴는 360°';
  const OUTER = '삼각형의 바깥각은 떨어져 있는 두 안쪽 각의 합과 같아요';

  /* ===== 53번 · 일품 27쪽 미션 3: 두 각을 반으로 나눈 사각형 ===== */
  reg([S(53), '4-1i-u2-p27-mission-3'], ({ svg, question }) => {
    const f = pick(svg, { s: { g: [45.8, 74.8], n: [23, 204.1], d: [290, 204.1], r: [208.9, 21.8], m: [190.2, 63.8] } });
    if (!f || !has(svg, ['118°', '66°']) || !is(question, (360 + 118 + 66) / 2 - 118)) return null;
    const { g, n, d, r, m } = f;
    return spec(['118°', '66°', '각을 반씩 나눔'], '각 ㄹㅁㄴ의 크기', [
      st('사각형 ㄱㄴㄷㄹ에서 남은 두 각, 각 ㄴ과 각 ㄹ의 합을 구해요.', '각 ㄱㄴㄷ + 각 ㄱㄹㄷ = 360° − 118° − 66° = 176°', [PG([g, n, d, r], B), W(g, n, r, 24, B), W(d, n, r, 28, B), W(n, g, d, 34, G), W(r, g, d, 34, G)], [], QUAD),
      st('각 ㄴ과 각 ㄹ은 똑같이 반으로 나뉘었어요. 왼쪽 위 반쪽끼리 더하면 합도 절반이에요.', '각 ㄱㄴㅁ + 각 ㄱㄹㅁ = 176° ÷ 2 = 88°', [W(n, g, m, 46, G), W(n, m, d, 54, AM), W(r, g, m, 26, G), W(r, m, d, 46, AM)], ['각 ㄱㄴㅁ과 각 ㅁㄴㄷ의 크기가 같고', '각 ㄱㄹㅁ과 각 ㅁㄹㄷ의 크기가 같'], '반쪽 두 개의 합 = 전체 두 개의 합의 절반'),
      st('사각형 ㄱㄴㅁㄹ에서 각 ㄹㅁㄴ을 구해요.', '각 ㄹㅁㄴ = 360° − 118° − 88° = 154°', [PG([g, n, m, r], R), W(m, r, n, 20, R, { lab: '154°', la: 165, lr: 36 })], ['각 ㄹㅁㄴ'], QUAD)
    ]);
  });

  /* ===== 59번 · 일품 120쪽 119: 네 각이 같은 사각형 ===== */
  reg([S(59), I(120, 119)], ({ svg, question }) => {
    const f = pick(svg, { s: { g: [30, 56.6], n: [73.7, 221.4], d: [280, 218.3], r: [200.6, 30], m: [150.2, 120.5] } });
    if (!f || !has(svg, ['84°', '68°']) || !is(question, 360 - 84 - 52 - 52)) return null;
    const { g, n, d, r, m } = f;
    return spec(['84°', '68°', '네 각의 크기가 같음'], '각 ㄴㅁㄹ의 크기', [
      st('사각형 ㄱㄴㄷㄹ에서 각 ㄴ과 각 ㄹ의 합을 구해요.', '각 ㄱㄴㄷ + 각 ㄱㄹㄷ = 360° − 84° − 68° = 208°', [PG([g, n, d, r], B), W(g, n, r, 24, B), W(d, n, r, 26, B), W(n, g, d, 20, G), W(r, g, d, 20, G)], [], QUAD),
      st('208°는 크기가 같은 각 4개를 모은 것이에요.', '같은 각 한 개 = 208° ÷ 4 = 52°', [W(n, g, m, 34, G, { lab: '52°', lr: 54 }), W(n, m, d, 40, G, { lab: '52°', lr: 58 }), W(r, g, m, 34, G, { lab: '52°', lr: 54 }), W(r, m, d, 40, G, { lab: '52°', lr: 58 })], ['크기가 모두 같을 때'], ''),
      st('사각형 ㄱㄴㅁㄹ에서 각 ㄴㅁㄹ을 구해요.', '각 ㄴㅁㄹ = 360° − 84° − 52° − 52° = 172°', [PG([g, n, m, r], R), W(m, r, n, 20, R, { lab: '172°', lr: 36 })], ['각 ㄴㅁㄹ'], QUAD)
    ]);
  });

  /* ===== 63번 · 일품 116쪽 83: 크기가 같은 두 각 ===== */
  reg([S(63), I(116, 83)], ({ svg, question }) => {
    const f = pick(svg, {
      s: { g: [24, 22], n: [42.1, 228.8], c: [193.3, 228.8], r: [218, 148], m: [147.1, 102] },
      i: { g: [26, 26], n: [43.3, 224], c: [168.9, 224], r: [195.8, 136.3], m: [118.8, 86.3] }
    });
    if (!f || !has(svg, ['95°', '70°', '106°', '㉠']) || !is(question, 360 - 95 - 106 - 70 - (180 - 106) / 2)) return null;
    const { g, n, c, r, m } = f;
    return spec(['95°', '70°', '106°'], '㉠의 각도', [
      st('삼각형 ㅁㄷㄹ에서 106°를 뺀 나머지를 크기가 같은 두 각이 똑같이 나눠 가져요.', '각 ㄹㅁㄷ = 각 ㄹㄷㅁ = (180° − 106°) ÷ 2 = 37°', [PG([m, c, r], G), W(m, r, c, 24, G, { lab: '37°', lr: 39 }), W(c, m, r, 36, G, { lab: '37°', lr: 54 })], ['각 ㄹㅁㄷ과 각 ㄹㄷㅁ의 크기가 같을 때'], TRI),
      st('점 ㄷ에서 두 각을 더해 사각형의 한 각을 만들어요.', '각 ㄴㄷㄹ = 70° + 37° = 107°', [W(c, n, r, 18, AM)], [], ''),
      st('큰 사각형 ㄱㄴㄷㄹ에서 ㉠을 구해요.', '㉠ = 360° − 95° − 107° − 106° = 52°', [PG([g, n, c, r], R), W(g, n, r, 44, R, { lab: '52°', lr: 60 })], ['㉠'], QUAD)
    ]);
  });

  /* ===== 64번 · 일품 26쪽 유제 5-3: 모두 ㉢으로 나타내기 ===== */
  reg([S(64), '4-1i-u2-p26-example-5-3'], ({ svg, question }) => {
    const f = pick(svg, { s: { a: [23.9, 5], b: [5, 185.2], c: [168.2, 185.2], d: [223.3, 106.6] } });
    if (!f || !has(svg, ['㉠', '㉡', '㉢', '㉣']) || !is(question, (360 + 41 + 56 + 43) / 4)) return null;
    const { a, b, c, d } = f;
    return spec(['㉠ = ㉡ − 15°', '㉡ = ㉢ − 41°', '㉣ = ㉢ − 43°'], '㉢의 각도', [
      st('㉢을 기준으로 해요. ㉡은 ㉢보다 41° 작아요.', '㉡ = ㉢ − 41°', [W(c, b, d, 22, R), W(b, a, c, 30, B, { lab: '㉢−41°', lr: 52 })], ['㉡은 ㉢보다 41° 더 작'], ''),
      st('㉠은 ㉡보다 15° 더 작으니까 ㉢보다는 41° + 15°만큼 작아요.', '㉠ = ㉢ − 41° − 15° = ㉢ − 56°', [W(a, b, d, 36, G, { lab: '㉢−56°', lr: 55 })], ['㉠은 ㉡보다 15° 더 작고'], ''),
      st('㉢이 ㉣보다 43° 크므로 ㉣은 ㉢보다 43° 작아요.', '㉣ = ㉢ − 43°', [W(d, a, c, 36, AM, { lab: '㉢−43°', lr: 62 })], ['㉢은 ㉣보다 43° 더 클 때'], ''),
      st('작은 만큼을 모두 채워 주면 ㉢이 4개가 돼요.', '㉢ × 4 = 360° + 41° + 56° + 43° = 500°', [PG([a, b, c, d], B)], [], QUAD),
      st('㉢ 한 개의 크기를 구해요.', '㉢ = 500° ÷ 4 = 125°', [W(c, b, d, 30, R, { lab: '125°', lr: 52 })], ['㉢의 각도'], '')
    ]);
  });

  /* ===== 68번: 겹쳐 놓은 두 삼각형 ===== */
  reg([S(68)], ({ svg, question }) => {
    const f = pick(svg, { s: { g: [199.3, 24], n: [22, 148.1], m: [188.4, 148.1], c: [278, 148.1], r: [124.3, 76.5] } });
    if (!f || !has(svg, ['50°', '35°', '25°']) || !is(question, 360 - 120 - 35 - 95)) return null;
    const { g, n, m, c, r } = f, b = cross(g, m, r, c);
    return spec(['50°', '35°', '25°'], '각 ㄹㅂㅁ의 크기', [
      st('삼각형 ㄱㄴㅁ에서 점 ㅁ의 각을 구해요.', '각 ㄱㅁㄴ = 180° − 50° − 35° = 95°', [PG([g, n, m], G), W(m, g, n, 16, G, { lab: '95°', lr: 28 })], ['삼각형 ㄱㄴㅁ'], TRI),
      st('삼각형 ㄹㄴㄷ에서 점 ㄹ의 각을 구해요.', '각 ㄴㄹㄷ = 180° − 35° − 25° = 120°', [PG([r, n, c], B), W(r, n, c, 16, B, { lab: '120°', lr: 30 })], ['삼각형 ㄹㄴㄷ'], TRI),
      st('겹친 부분인 사각형 ㄹㄴㅁㅂ에서 점 ㅂ의 각을 구해요.', '각 ㄹㅂㅁ = 360° − 120° − 35° − 95° = 110°', [PG([r, n, m, b], R), W(b, r, m, 18, R, { lab: '110°', la: 182, lr: 34 })], ['각 ㄹㅂㅁ'], QUAD)
    ]);
  });

  /* ===== 72번 · 일품 119쪽 107: 네 도형의 각의 합에서 가운데 사각형을 뺀다 ===== */
  reg([S(72), I(119, 107)], ({ svg, question }) => {
    const f = pick(svg, {
      s: { p1: [38.5, 91.7], p2: [265.7, 90.9], q1: [13.8, 184], q2: [281.7, 161.2], a: [131.6, 12.3], a2: [93.6, 270.7], t: [167.7, 10], t2: [207.6, 271.4], tr: [284.4, 28.2], bl: [10, 253.6] },
      i: { p1: [53.5, 104.4], p2: [259.2, 104.4], q1: [30, 188.1], q2: [268, 170.2], a: [138.1, 33.8], a2: [107.4, 263.9], t: [169.1, 30], t2: [204.6, 270], tr: [243.3, 31.2], bl: [39.6, 255.8] }
    });
    if (!f || !has(svg, ['㉠', '㉡', '㉢', '㉣', '㉤', '㉥', '㉦', '㉧', '㉨', '㉩']) || !is(question, 180 * 2 + 360 * 2 - 360)) return null;
    const { p1, p2, q1, q2, a, a2, t, t2, tr, bl } = f;
    const j = cross(p1, p2, a, a2), k = cross(p1, p2, t, t2), u = cross(q1, q2, a, a2), v = cross(q1, q2, t, t2);
    return spec(['삼각형 2개', '사각형 2개'], '각 ㉠ ~ 각 ㉩의 합', [
      st('바깥에는 삼각형 2개(파랑)와 사각형 2개(초록)가 있어요. 네 도형의 각을 모두 더해요.', '네 도형의 각의 합 = 180° × 2 + 360° × 2 = 1080°', [PG([p1, a, j], B, .16), PG([v, q2, t2], B, .16), PG([k, t, tr, p2], G, .16), PG([q1, u, a2, bl], G, .16)], ['각 ㉠ ~ 각 ㉩'], '삼각형 180°, 사각형 360°'),
      st('글자가 없는 각이 4개 있어요. 각각 가운데 사각형의 각과 마주 보고 있어요.', '글자 없는 네 각의 합 = 가운데 사각형의 네 각의 합 = 360°', [PG([j, k, v, u], R), W(j, p1, a, 14, R), W(j, k, u, 14, R), W(k, p2, t, 14, R), W(k, j, v, 14, R), W(u, q1, a2, 14, R), W(u, j, v, 14, R), W(v, q2, t2, 14, R), W(v, k, u, 14, R)], [], VERT),
      st('네 도형의 각의 합에서 글자 없는 네 각을 빼요.', '각 ㉠ ~ 각 ㉩의 합 = 1080° − 360° = 720°', [], ['합'], '')
    ]);
  });

  /* ===== 73번 · 일품 119쪽 108: 직선 위의 두 삼각형 ===== */
  reg([S(73), I(119, 108)], ({ svg, question }) => {
    const f = pick(svg, { s: { l: [30, 158.6], e: [280, 158.6], g: [69.6, 64.6], n: [88.1, 158.6], r: [181.7, 158.6], m: [271.8, 30] } });
    if (!f || !has(svg, ['125°', '140°']) || !is(question, 180 - 75 - 85)) return null;
    const { g, n, r, m } = f, c = cross(g, r, n, m);
    return spec(['각 ㄱㄷㅁ = 직각 + 15°', '125°', '140°'], '각 ㄷㅁㄹ의 크기', [
      st('각 ㄱㄷㅁ은 90° + 15° = 105°이고, 선분 ㄱㄹ은 곧은 선이에요.', '각 ㅁㄷㄹ = 180° − (90° + 15°) = 75°', [W(c, g, m, 18, B, { lab: '105°', lr: 32 }), W(c, m, r, 16, G, { lab: '75°', la: 6, lr: 29 })], ['직각보다 15° 큰 각'], HALF),
      st('점 ㄹ에서 140°의 나머지 각을 구해요.', '각 ㄷㄹㄴ = 180° − 140° = 40°', [W(r, g, n, 34, AM, { lab: '40°', la: 156, lr: 48 })], [], HALF),
      st('125°에서 40°를 빼면 삼각형 ㄷㄹㅁ의 각이 돼요.', '각 ㄷㄹㅁ = 125° − 40° = 85°', [W(r, g, m, 50, G, { lab: '85°', la: 79, lr: 66 })], [], ''),
      st('삼각형 ㄷㄹㅁ에서 각 ㄷㅁㄹ을 구해요.', '각 ㄷㅁㄹ = 180° − 75° − 85° = 20°', [PG([c, r, m], R), W(m, c, r, 42, R, { lab: '20°', lr: 62 })], ['각 ㄷㅁㄹ'], TRI)
    ]);
  });

  /* ===== 74번 · 일품 117쪽 95: 삼각형 안의 선분들 ===== */
  reg([S(74), I(117, 95)], ({ svg, question }) => {
    const f = pick(svg, { s: { g: [93.8, 12], n: [20, 193.8], d: [276.2, 193.8], r: [186.8, 106.2], b: [152, 193.8] } });
    if (!f || !has(svg, ['25°', '40°', '40°', '68°', '45°']) || !is(question, 180 - 68 - 45 - 25)) return null;
    const { g, n, d, r, b } = f;
    return spec(['40°', '40°', '68°', '45°', '25°'], '각 ㄴㄱㅂ의 크기', [
      st('점 ㅂ에서 68°의 나머지 각을 구해요.', '각 ㄹㅂㄴ = 180° − 68° = 112°', [W(b, r, n, 15, G, { lab: '112°', lr: 30 })], [], HALF),
      st('삼각형 ㄹㄴㅂ에서 점 ㄴ의 각을 구해요.', '각 ㄹㄴㅂ = 180° − 112° − 40° = 28°', [PG([n, b, r], B), W(n, r, b, 46, B, { lab: '28°', lr: 70 })], [], TRI),
      st('점 ㄴ의 두 각을 더해요.', '각 ㄱㄴㄷ = 40° + 28° = 68°', [W(n, g, d, 20, AM)], [], ''),
      st('큰 삼각형 ㄱㄴㄷ에서 점 ㄱ의 각을 구해요.', '각 ㄴㄱㄷ = 180° − 68° − 45° = 67°', [PG([g, n, d], G), W(g, n, d, 22, G)], [], TRI),
      st('각 ㄴㄱㄷ에서 25°를 빼요.', '각 ㄴㄱㅂ = 67° − 25° = 42°', [W(g, n, b, 40, R, { lab: '42°', lr: 62 })], ['각 ㄴㄱㅂ'], '')
    ]);
  });

  /* ===== 76번 · 일품 119쪽 109: ㉮ + ㉯ + ㉰ ===== */
  reg([S(76), I(119, 109)], ({ svg, question }) => {
    const f = pick(svg, { s: { top: [101.4, 30], bl: [30, 183], bm: [142.4, 183], far: [280, 183], p: [74.7, 87.3] } });
    if (!f || !has(svg, ['65°', '75°', '130°', '㉮', '㉯', '㉰']) || !is(question, 40 + 90 + 25)) return null;
    const { top, bl, bm, far, p } = f, x = cross(top, bm, p, far);
    return spec(['65°', '75°', '130°'], '㉮ + ㉯ + ㉰', [
      st('왼쪽의 큰 삼각형에서 ㉮를 구해요.', '㉮ = 180° − 65° − 75° = 40°', [PG([top, bl, bm], G), W(top, bl, bm, 22, G, { lab: '40°', la: -30, lr: 36 })], [], TRI),
      st('아래쪽 사각형에서 ㉯를 구해요.', '㉯ = 360° − 65° − 75° − 130° = 90°', [PG([p, bl, bm, x], B), W(p, bl, x, 16, B, { lab: '90°', la: 165, lr: 29 })], [], QUAD),
      st('65°, ㉯, ㉰가 있는 삼각형에서 ㉰를 구해요.', '㉰ = 180° − 65° − 90° = 25°', [PG([p, bl, far], R), W(far, p, bl, 30, R, { lab: '25°', la: 132, lr: 30 })], [], TRI),
      st('세 각을 더해요.', '㉮ + ㉯ + ㉰ = 40° + 90° + 25° = 155°', [], ['합'], '')
    ]);
  });
})(window);
