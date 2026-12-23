/* 실력 4-1 2단원 각도 판서 — t39~t65 묶음. AdvisorBoardSpecs[문항 id] = ({ fig, svg, ans, question, prompt }) => 판서 | null
   모든 값은 문제 그림·지문에서 읽어 계산하고, 계산 결과가 저장된 답과 다르면 판서를 만들지 않는다.
   같은 문항인 일품 4-1 id 에도 함께 등록한다. */
(function (root) {
  'use strict';
  const { st, B, G, R, FM, relabel } = root.AdvisorBoardKit, SPECS = root.AdvisorBoardSpecs;

  /* ---- 그림 읽기 ---- */
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const numbers = s => (String(s || '').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  const dir = (a, b) => FM.ang(a, b);
  const signed = (a, b) => (((b - a) % 360) + 540) % 360 - 180;            // 방향 a에서 b까지(반시계 +, 시계 −)
  const turn = (a, b) => Math.abs(signed(a, b));                           // 두 방향 사이의 작은 각
  const order = (a, b) => (signed(a, b) >= 0 ? [a, a + turn(a, b)] : [b, b + turn(a, b)]);
  const angleAt = (v, p, q) => turn(dir(v, p), dir(v, q));
  const near = (x, y, e) => Math.abs(x - y) <= (e === undefined ? 1.5 : e);
  const mid = (a, b, t) => [a[0] + (b[0] - a[0]) * (t === undefined ? .5 : t), a[1] + (b[1] - a[1]) * (t === undefined ? .5 : t)];
  const center = pts => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
  const onSeg = (v, a, b) => near(dist(a, v) + dist(v, b), dist(a, b), 1.2);
  const valueOf = a => parseInt(a.label, 10);
  const isNum = a => /^\d+°$/.test(a.label);

  function geometry(svg) {
    const segs = [];
    const add = (p, q, el) => { const len = dist(p, q); if (len > .5) segs.push({ p, q, len, el }); };
    svg.querySelectorAll('line,polygon,polyline,path').forEach(el => {
      const tag = el.tagName.toLowerCase();
      if (tag === 'line') { add([+el.getAttribute('x1'), +el.getAttribute('y1')], [+el.getAttribute('x2'), +el.getAttribute('y2')], el); return; }
      if (tag === 'polygon' || tag === 'polyline') {
        const n = numbers(el.getAttribute('points')), pts = [];
        for (let i = 0; i + 1 < n.length; i += 2) pts.push([n[i], n[i + 1]]);
        pts.forEach((p, i) => { if (i) add(pts[i - 1], p, el); });
        if (tag === 'polygon' && pts.length > 2) add(pts[pts.length - 1], pts[0], el);
        return;
      }
      const d = el.getAttribute('d') || '';
      if (!/^[\sML\dZz.,-]+$/.test(d)) return;
      let start = null, last = null;
      (d.match(/[ML][^MLZz]*|[Zz]/g) || []).forEach(cmd => {
        if (/z/i.test(cmd)) { if (last && start) add(last, start, el); last = start; return; }
        const n = numbers(cmd);
        for (let i = 0; i + 1 < n.length; i += 2) {
          const p = [n[i], n[i + 1]];
          if (cmd[0] === 'M' && i === 0) start = p; else if (last) add(last, p, el);
          last = p;
        }
      });
    });
    const points = min => {
      const found = [];
      segs.filter(s => s.len >= (min || 12)).forEach(s => [s.p, s.q].forEach(p => { if (!found.some(o => dist(o, p) < 1.6)) found.push(p); }));
      return found;
    };
    const neighbors = (v, min) => {
      const found = [];
      segs.filter(s => s.len >= (min || 12)).forEach(s => {
        const other = dist(s.p, v) < 2 ? s.q : dist(s.q, v) < 2 ? s.p : null;
        if (other && !found.some(o => dist(o, other) < 1.6)) found.push(other);
      });
      return found;
    };
    const joined = (a, b) => neighbors(a).some(p => dist(p, b) < 2);
    return { segs, points, neighbors, joined };
  }

  /* 원문·유사문제 공통 준비: 판서 층을 뺀 사본에서 읽고, 90° 돌린 그림(<g transform=matrix>)은 판서 좌표를 같이 돌린다 */
  function register(ids, make) {
    ids.forEach(id => {
      SPECS[id] = ({ question, prompt }) => {
        const live = prompt.querySelector('svg'); if (!live) return null;
        const copy = live.cloneNode(true); copy.querySelectorAll('.ad-layer').forEach(n => n.remove());
        const wrap = [...copy.children].find(n => n.tagName.toLowerCase() === 'g' && /^matrix/.test(n.getAttribute('transform') || ''));
        const svg = wrap || copy, fig = relabel(FM.parse(svg)), geo = geometry(svg);
        /* 반지름이 작은 호는 좌표 반올림으로 크기가 1°보다 조금 더 어긋난다. 남은 수 이름표는 3°까지 짝짓는다 */
        fig.texts.filter(t => /^\d+°$/.test(t.s) && !fig.arcs.some(a => a.text === t)).forEach(t => {
          const a = fig.arcs.filter(x => !x.label && Math.abs(x.span - parseInt(t.s, 10)) <= 3).sort((p, q) => dist(p.c, [t.x, t.y]) - dist(q.c, [t.x, t.y]))[0];
          if (a) { a.label = t.s; a.text = t; }
        });
        const box = prompt.cloneNode(true); box.querySelectorAll('svg,.ad-question-marks').forEach(n => n.remove());
        const text = box.textContent.replace(/\s+/g, ' ').trim();
        const answer = String(question.answer).replace(/<[^>]*>/g, '').trim();
        const valueAt = p => { const a = fig.arcs.find(x => dist(x.c, p) < 2.5 && isNum(x)); return a ? valueOf(a) : null; };
        const unknown = ch => fig.arcs.find(a => a.label === ch);
        const names = letters => {
          const pool = geo.points(12).concat(fig.arcs.map(a => a.c)), found = {};
          for (const ch of letters) {
            const t = fig.texts.find(x => x.s === ch); if (!t) return null;
            found[ch] = pool.slice().sort((a, b) => dist(a, [t.x, t.y]) - dist(b, [t.x, t.y]))[0];
          }
          return found;
        };
        const spec = make({ svg, fig, geo, text, answer, valueAt, unknown, names });
        if (spec && wrap) rotate(spec, numbers(wrap.getAttribute('transform')));
        return spec;
      };
    });
  }
  function rotate(spec, [a, b, c, d, e, f]) {
    const P = p => [a * p[0] + c * p[1] + e, b * p[0] + d * p[1] + f];
    const A = t => { const x = Math.cos(t * Math.PI / 180), y = -Math.sin(t * Math.PI / 180); return FM.ang([0, 0], [a * x + c * y, b * x + d * y]); };
    spec.steps.concat([spec.answerStep]).forEach(step => {
      step.ops = (step.ops || []).map(op => {
        const o = Object.assign({}, op);
        if (o.k === 'w') { const size = (o.a1 - o.a0 + 360) % 360; o.c = P(o.c); o.a0 = A(o.a0); o.a1 = o.a0 + size; if (o.la !== undefined) o.la = A(o.la); }
        if (o.k === 't') o.c = P(o.c);
        if (o.k === 'l') { o.p = P(o.p); o.q = P(o.q); }
        if (o.k === 'poly') o.pts = o.pts.map(P);
        return o;
      });
    });
  }

  /* ---- 그림 위 표시 ---- */
  const arcOp = (c, a0, a1, r, col, lab, o) => Object.assign({ k: 'w', c, a0, a1, r, col, fill: .16 }, lab ? { lab, lr: r + 12, size: 14 } : {}, o || {});
  const W = (c, p, q, r, col, lab, o) => arcOp(c, ...order(dir(c, p), dir(c, q)), r, col, lab, o);      // 꼭짓점 c의 각(180° 이하)
  const Wbig = (c, p, q, r, col, lab, o) => { const [a0, a1] = order(dir(c, p), dir(c, q)); return arcOp(c, a1, a0 + 360, r, col, lab, o); };
  const onArc = (arc, col, lab, o) => arcOp(arc.c, arc.start, arc.start + arc.span, arc.r + 3, col, lab, o);
  const between = (c, p, q, k) => { const a = dir(c, p); return a + signed(a, dir(c, q)) * (k === undefined ? .5 : k); };  // 각 안의 방향
  const poly = (pts, col, fill) => ({ k: 'poly', pts, col, fill: fill === undefined ? .1 : fill });
  const line = (p, q, col, w) => ({ k: 'l', p, q, col, w: w || 2.2 });
  const note = (c, s, col, size) => ({ k: 't', c, s, col, size: size || 14 });
  const square = (v, p, q, s, col) => {                                     // 직각 표시
    const u = FM.pt(v, s, dir(v, p)), w = FM.pt(v, s, dir(v, q));
    return poly([v, u, [u[0] + w[0] - v[0], u[1] + w[1] - v[1]], w], col, .2);
  };
  const dashed = (p, q, col, w) => {
    const n = Math.max(3, Math.round(dist(p, q) / 7));
    return Array.from({ length: n }, (_, i) => line(mid(p, q, i / n), mid(p, q, (i + .55) / n), col, w || 1.6));
  };
  const labelGap = arc => dist([arc.text.x, arc.text.y], arc.c);            // 원래 ㉠ 글자까지의 거리
  const out = (given, ask, steps, hl) => ({ given, ask, steps, answerStep: { ops: [], hl: hl || [] } });
  const deg = n => `${n}°`;
  /* 글자 자리 고르기: [반지름, 방향] 후보 중 원래 글자와 겹치지 않는 첫 자리 */
  const spot = (c, tries, texts, w, h) => tries.find(([r, a]) => { const p = FM.pt(c, r, a); return texts.every(t => Math.abs(p[0] - t.x) > w || Math.abs(p[1] - t.y) > h); }) || tries[0];
  const labelDir = arc => dir(arc.c, [arc.text.x, arc.text.y]);
  /* 시계 위 각도 수: 두 바늘 사이가 넓으면 그 사이에, 좁으면 호 바로 옆에 */
  const clockLabel = (face, ha, ma, small, col) => {
    const half = ha + signed(ha, ma) / 2;
    return note(FM.pt(face.c, face.r * (small >= 75 ? .45 : .5), small >= 55 || small === 45 ? half : half + small / 2 + 32), deg(small), col, 11);
  };

  /* ---- t39 삼각형 안팎의 각 (일품 29쪽 2번) ---- */
  register(['4-1s-u2-t39', '4-1i-u2-p29-mission-2'], ({ names, valueAt, answer }) => {
    const V = names('ㄱㄴㄷㄹㅁㅂ'); if (!V) return null;
    const { 'ㄱ': g, 'ㄴ': n, 'ㄷ': d, 'ㅁ': m, 'ㅂ': f } = V;
    const a = valueAt(g), b = valueAt(n), e = valueAt(f); if (!a || !b || !e) return null;
    const c = 180 - a - b, o = 180 - c, x = 180 - o - e; if (x !== parseInt(answer, 10) || !near(angleAt(m, f, d), x, 2)) return null;
    return out([deg(a), deg(b), deg(e)], '각 ㅂㅁㄷ의 크기', [
      st('삼각형 ㄱㄴㄷ의 세 각의 합은 180°예요.', `각 ㄱㄷㄴ = 180° − ${a}° − ${b}° = ${c}°`, [poly([g, n, d], B, .06), W(g, n, d, 20, B), W(n, g, d, 24, B), W(d, n, g, 22, G, deg(c), { lr: 37 })], [], '삼각형의 세 각의 합은 180°'),
      st('점 ㄴ, ㄷ, ㅁ은 한 직선 위에 있어요.', `각 ㅂㄷㅁ = 180° − ${c}° = ${o}°`, [W(d, f, m, 14, G, deg(o), { lr: 32 })], [], '곧은 직선의 각은 180°'),
      st('삼각형 ㅂㄷㅁ의 세 각의 합은 180°예요.', `각 ㅂㅁㄷ = 180° − ${o}° − ${e}° = ${x}°`, [poly([f, d, m], R, .08), W(f, d, m, 19, B), W(m, f, d, 56, R, deg(x), { lr: 74 })], ['각 ㅂㅁㄷ'], '삼각형의 세 각의 합은 180°')
    ], ['각 ㅂㅁㄷ']);
  });

  /* ---- t40 육각형의 바깥쪽 각 (일품 29쪽 4번) ---- */
  register(['4-1s-u2-t40', '4-1i-u2-p29-mission-4'], ({ fig, unknown, answer }) => {
    const K = unknown('㉠'), known = fig.arcs.filter(isNum); if (!K || known.length !== 5) return null;
    const all = known.concat(K), mc = center(all.map(a => a.c));
    const ring = all.slice().sort((p, q) => dir(mc, p.c) - dir(mc, q.c)), hex = ring.map(a => a.c);
    const sum = known.reduce((s, a) => s + valueOf(a), 0), x = 360 - sum; if (x !== parseInt(answer, 10)) return null;
    const inner = ring.map((a, i) => W(a.c, hex[(i + 5) % 6], hex[(i + 1) % 6], 11, G, '', { fill: .22 }));
    const start = ring.indexOf(K);
    const from = i => hex[(start + i) % 6];
    const tris = [1, 2, 3, 4].map(i => [from(0), from(i), from(i + 1)]);
    const list = known.map(a => a.label).join(' + ');
    const marks = tris.map(center);
    const noteY = [2, -14, 18, -28, 32, -42, 46, -56, 60].map(d => mc[1] + d).find(y => marks.every(m => Math.abs(m[1] - y) > 17 || Math.abs(m[0] - mc[0]) > 86)) || mc[1];
    return out(known.map(a => a.label), '㉠의 각도', [
      st('꼭짓점마다 안쪽 각과 바깥쪽 각을 더하면 곧은 직선(180°)이에요. 꼭짓점은 6개예요.', '180° × 6 = 1080°', [...inner, ...ring.map(a => onArc(a, B))], [], '곧은 직선의 각은 180°'),
      st('육각형은 삼각형 4개로 나눠지니 안쪽 각의 합을 알 수 있어요.', '180° × 4 = 720°', [...tris.map((t, i) => poly(t, i % 2 ? B : G, .07)), ...tris.map((t, i) => note(center(t), '①②③④'[i], G, 17))], [], '육각형은 삼각형 4개'),
      st('전체에서 안쪽 각의 합을 빼면 바깥쪽 각 6개의 합이에요.', '1080° − 720° = 360°', [...ring.map(a => onArc(a, R, '', { r: a.r + 6, fill: .22 })), note([mc[0], noteY], '바깥쪽 각의 합 360°', R, 15)], [], '바깥쪽 각의 합은 360°'),
      st('360°에서 주어진 다섯 각을 빼면 ㉠이에요.', `㉠ = 360° − (${list})\n= 360° − ${sum}° = ${x}°`, [onArc(K, R, deg(x), { lr: labelGap(K) + 23, size: 16, fill: .3 })], ['㉠'], '')
    ], ['㉠']);
  });

  /* ---- t41 별 모양의 세 각 (일품 29쪽 6번) ---- */
  register(['4-1s-u2-t41', '4-1i-u2-p29-mission-6'], ({ fig, unknown, answer }) => {
    const K1 = unknown('㉠'), K2 = unknown('㉡'), K3 = unknown('㉢'), N = fig.arcs.find(isNum); if (!K1 || !K2 || !K3 || !N) return null;
    const p1 = K1.c, p2 = K2.c, p3 = K3.c, y = N.c, x = FM.isect(p1, p3, p2, y);
    const n = valueOf(N), sum = 180 - n; if (sum !== parseInt(answer, 10) || !near(angleAt(y, x, p3), n)) return null;
    const out_ = between(x, p3, p2);
    const away = dir(x, p3) + Math.sign(signed(dir(x, p2), dir(x, p3))) * 52;     // 작은 삼각형 바깥의 빈 곳
    return out([N.label], '㉠, ㉡, ㉢의 합', [
      st('㉠과 ㉡을 두 각으로 하는 큰 삼각형을 찾아요.', '나머지 한 각 = 180° − (㉠ + ㉡)', [poly([p1, p2, x], B, .14), onArc(K1, B), onArc(K2, B)], ['㉠', '㉡'], '삼각형의 세 각의 합은 180°'),
      st('그 한 각의 바깥쪽 각은 ㉠ + ㉡과 같아요.', '바깥쪽 각 = 180° − 나머지 한 각 = ㉠ + ㉡', [W(x, p3, p2, 17, R, '', { fill: .3 }), line(FM.pt(x, 17, out_), FM.pt(x, 46, away), R, 1), note(FM.pt(x, 62, away), '㉠+㉡', R, 15)], [], '삼각형의 바깥쪽 각은 나머지 두 각의 합'),
      st(`이 각은 ㉢, ${n}°와 함께 작은 삼각형의 세 각이에요.`, `(㉠ + ㉡) + ㉢ + ${n}° = 180°`, [poly([x, y, p3], G, .2), onArc(K3, G), onArc(N, G)], ['㉢'], '삼각형의 세 각의 합은 180°'),
      st(`180°에서 ${n}°를 빼면 세 각의 합이에요.`, `㉠ + ㉡ + ㉢ = 180° − ${n}° = ${sum}°`, [], ['㉠', '㉡', '㉢'], '')
    ], ['㉠', '㉡', '㉢']);
  });

  /* ---- t42 두 삼각형과 가운데 사각형 (일품 29쪽 8번) ---- */
  register(['4-1s-u2-t42', '4-1i-u2-p29-mission-8'], ({ fig, geo, unknown, answer }) => {
    const K = ['㉠', '㉡', '㉢', '㉣'].map(unknown), T = fig.arcs.find(isNum); if (K.includes(undefined) || !T) return null;
    const [k1, k2, k3, k4] = K.map(a => a.c), t = T.c;
    const rest = geo.points(20).filter(p => ![k1, k2, k3, k4, t].some(q => dist(p, q) < 3) && geo.neighbors(p, 20).length >= 2); if (rest.length !== 1) return null;   // 지시선 끝점은 선이 하나뿐
    const r = rest[0];
    const partner = (v, mate) => geo.neighbors(v, 20).find(p => dist(p, mate) > 3);
    const e = [partner(k1, k2), partner(k2, k1), partner(k3, k4), partner(k4, k3)]; if (e.includes(undefined)) return null;
    const L = FM.isect(k1, e[0], k2, e[1]), M = FM.isect(k3, e[2], k4, e[3]);
    const n = valueOf(T), s = 360 - n - 90, x = 360 - s; if (x !== parseInt(answer, 10) || !near(angleAt(r, L, M), 90, 2.5)) return null;
    const mc = center([L, t, M, r]);
    return out([T.label, '직각'], '㉠, ㉡, ㉢, ㉣의 크기의 합', [
      st('가운데 사각형의 네 각의 합은 360°예요. 두 선분이 만나는 곳의 두 각의 합을 구해요.', `360° − ${n}° − 90° = ${s}°`, [poly([L, t, M, r], B, .07), W(t, L, M, 17, B), W(L, t, r, 15, G, '', { fill: .35 }), W(M, t, r, 15, G, '', { fill: .35 }), note([mc[0], mc[1] + 12], `두 각의 합 ${s}°`, G, 14)], [], '사각형의 네 각의 합은 360°'),
      st('마주 보는 각은 크기가 같아서, 두 삼각형 쪽의 각의 합도 같아요.', `삼각형 쪽 두 각의 합 = ${s}°`, [W(L, k1, k2, 15, G, '', { fill: .35 }), W(M, k3, k4, 15, G, '', { fill: .35 })], [], '맞꼭지각은 크기가 같아요'),
      st('삼각형 2개의 모든 각을 더해요.', '180° × 2 = 360°', [poly([k1, k2, L], R, .08), poly([k3, k4, M], R, .08)], [], '삼각형의 세 각의 합은 180°'),
      st('360°에서 삼각형 쪽 두 각의 합을 빼요.', `㉠ + ㉡ + ㉢ + ㉣ = 360° − ${s}° = ${x}°`, K.map(a => onArc(a, R, '', { fill: .35 })), ['㉠', '㉡', '㉢', '㉣'], '')
    ], ['㉠', '㉡', '㉢', '㉣']);
  });

  /* ---- t43 바깥 사각형의 색칠한 각 ---- */
  register(['4-1s-u2-t43'], ({ svg, geo, answer }) => {
    const shaded = [...svg.querySelectorAll('polygon')].length;
    const n = shaded / 3; if (!Number.isInteger(n) || n < 3 || n > 8) return null;
    const lines = geo.segs.filter(s => s.el.tagName.toLowerCase() === 'line').sort((a, b) => b.len - a.len); if (lines.length !== 3 * n) return null;
    const long = lines.slice(0, n), short = lines.slice(n); if (long[n - 1].len < short[0].len * 1.8) return null;
    const cross = [];
    long.forEach((u, i) => long.slice(i + 1).forEach(v => {
      const x = FM.isect(u.p, u.q, v.p, v.q), inside = s => { const t = dist(s.p, x) / s.len; return near(dist(s.p, x) + dist(s.q, x), s.len, .5) && t > .02 && t < .98; };
      if (inside(u) && inside(v)) cross.push({ x, u, v });
    }));
    if (cross.length !== n) return null;
    const joined = (a, b) => short.some(s => (dist(s.p, a) < 2 && dist(s.q, b) < 2) || (dist(s.q, a) < 2 && dist(s.p, b) < 2));
    const mc = center(cross.map(c => c.x));
    cross.sort((a, b) => dir(mc, a.x) - dir(mc, b.x));
    const quads = cross.map(c => {
      const end = s => (dist(s.p, c.x) < dist(s.q, c.x) ? s.p : s.q), a = end(c.u), b = end(c.v);
      const third = short.flatMap(s => [s.p, s.q]).find(p => dist(p, a) > 3 && dist(p, b) > 3 && joined(p, a) && joined(p, b));
      return third ? { x: c.x, a, b, third } : null;
    });
    if (quads.includes(null)) return null;
    const all = 360 * n, core_ = 180 * (n - 2), x = all - core_; if (x !== parseInt(answer, 10)) return null;
    const core = cross.map(c => c.x), shape = ['', '', '', '삼각형', '사각형', '오각형', '육각형', '칠각형', '팔각형'][n];
    return out([`작은 사각형 ${n}개`], '색칠한 각의 크기의 합', [
      st(`작은 사각형이 ${n}개 있어요. 사각형 한 개의 네 각의 합은 360°예요.`, `360° × ${n} = ${all}°`, quads.flatMap((q, i) => { const pts = [q.x, q.a, q.third, q.b]; return [poly(pts, B, .1), note(center(pts), '①②③④⑤⑥⑦⑧'[i], B, 17)]; }), [], '사각형의 네 각의 합은 360°'),
      st('색칠하지 않은 각은 사각형마다 하나씩, 두 직선이 만나는 곳에 있어요.', '색칠한 각 = 모든 각 − 색칠하지 않은 각', quads.map(q => W(q.x, q.a, q.b, 14, R, '', { fill: .4 })), [], ''),
      st(`색칠하지 않은 각은 가운데 ${shape}의 각과 마주 보는 각이에요.`, `색칠하지 않은 각의 합 = 가운데 ${shape}의 각의 합`, [poly(core, G, .06), ...core.map((c, i) => W(c, core[(i + n - 1) % n], core[(i + 1) % n], 17, G, '', { fill: .3 }))], [], '맞꼭지각은 크기가 같아요'),
      st(`가운데 ${shape}은 삼각형 ${n - 2}개로 나눠져요.`, `180° × ${n - 2} = ${core_}°`, [...core.slice(2, n - 1).map(c => line(core[0], c, G, 1.8)), note([mc[0], mc[1] + (n === 4 ? -30 : 12)], `${core_}°`, G, 22)], [], '삼각형의 세 각의 합은 180°'),
      st(`사각형 ${n}개의 각의 합에서 색칠하지 않은 각의 합을 빼요.`, `${all}° − ${core_}° = ${x}°`, [], [], '')
    ]);
  });

  /* ---- t44 오목사각형 (일품 29쪽 3번) ---- */
  register(['4-1s-u2-t44', '4-1i-u2-p29-mission-3'], ({ fig, unknown, answer }) => {
    const K1 = unknown('㉠'), K2 = unknown('㉡'), nums = fig.arcs.filter(isNum).sort((a, b) => valueOf(a) - valueOf(b));
    if (!K1 || !K2 || nums.length !== 2) return null;
    const [S, O] = nums, s = valueOf(S), o = valueOf(O), inner = 360 - o, x = 360 - s - inner;
    if (o >= 180 || x !== parseInt(answer, 10)) return null;
    const k1 = K1.c, k2 = K2.c, a = S.c, v = O.c;
    return out([S.label, O.label], '㉠과 ㉡의 합', [
      st('안으로 들어간 꼭짓점의 사각형 안쪽 각을 구해요.', `360° − ${o}° = ${inner}°`, [onArc(O, B), Wbig(v, a, k2, 19, G, deg(inner), { la: dir(v, k1) + 28, lr: 38, size: 15 })], [], '한 바퀴는 360°'),
      st('선분을 하나 그으면 삼각형 2개가 돼요. 네 각의 합은 360°예요.', '180° × 2 = 360°', [poly([k1, a, v], B, .07), poly([k1, v, k2], G, .07), line(k1, v, B, 1.8)], [], '사각형의 네 각의 합은 360°'),
      st('360°에서 두 각을 빼면 ㉠과 ㉡의 합이에요.', `㉠ + ㉡ = 360° − ${s}° − ${inner}° = ${x}°`, [onArc(S, B), onArc(K1, R, '', { fill: .35 }), onArc(K2, R, '', { fill: .35 })], ['㉠', '㉡'], '')
    ], ['㉠', '㉡']);
  });

  /* ---- t45 삼각자로 각 그리기: 정답 그림을 삼각자 위에 겹쳐 그린다 ---- */
  register(['4-1s-u2-t45'], ({ fig, geo, text, answer }) => {
    const m = answer.match(/^(\d+)°\s*([+\-−])\s*(\d+)°\s*=\s*(\d+)°/), want = +(text.match(/(\d+)°를 그려/) || [])[1]; if (!m || !want) return null;
    const a = +m[1], plus = m[2] === '+', b = +m[3], x = +m[4];
    if (x !== want || x !== (plus ? a + b : a - b)) return null;
    const arcs = v => fig.arcs.filter(r => r.label === deg(v)), iso = arcs(45), A30 = arcs(30)[0], A60 = arcs(60)[0];
    if (iso.length !== 2 || !A30 || !A60) return null;
    const [left, right] = iso.map(r => r.c).sort((p, q) => p[0] - q[0]);
    const apex = geo.neighbors(left).find(p => dist(p, right) > 3); if (!apex) return null;
    const step1 = st('한 쌍의 삼각자에 있는 각을 확인해요.', '45°, 45°, 90°인 삼각자와 30°, 60°, 90°인 삼각자', [...iso, A30, A60].map(r => onArc(r, B, '', { fill: .3 })), [], '삼각자의 각은 정해져 있어요');
    if (!plus && a === 45 && b === 30) {
      const foot = FM.pt(left, 104, 0), tip = FM.pt(left, 104 / Math.cos(Math.PI / 6), 30), top = FM.pt(left, dist(left, apex), 45);
      const alt = answer.match(/또는\s*(\d+)°\s*[-−]\s*(\d+)°/);
      const steps = [step1,
        st(`${x}°는 두 삼각자의 각의 차로 만들 수 있어요.`, `45° − 30° = ${x}°`, [W(left, right, apex, 32, B)], [deg(x)], ''),
        st('45°인 각의 꼭짓점과 한 변에 30°인 각을 맞추어 겹쳐 놓고 선을 그어요.', '45°인 각 안에 30°인 각 겹치기', [poly([left, foot, tip], G, .12), W(left, foot, tip, 62, G, '30°', { lr: 77, la: 13, size: 13 })], [], '꼭짓점과 한 변을 맞춰요'),
        st('겹치고 남은 두 변 사이의 각을 그리면 돼요.', `45° − 30° = ${x}°`, [line(left, top, R, 2.6), line(left, tip, R, 2.6), W(left, tip, top, 90, R, deg(x), { lr: 108, la: 38, size: 15, fill: .3 })], [], '')];
      const again = iso.find(r => dist(r.c, left) < 1).text;
      steps.slice(2).forEach(s => s.ops.push(note([again.x, again.y], '45°', 'ink', 14)));
      if (alt && +alt[1] - +alt[2] === x && +alt[1] === 60) {
        const T = A60.c, far = A30.c, corner = geo.neighbors(T).find(p => dist(p, far) > 3); if (!corner) return null;
        const hyp = dir(T, far), down = dir(T, corner), cut = down + Math.sign(signed(down, hyp)) * +alt[2];
        steps.push(st(`${alt[1]}°인 각 안에 ${alt[2]}°인 각을 겹쳐 놓아도 돼요.`, `${alt[1]}° − ${alt[2]}° = ${x}°`, [line(T, FM.pt(T, 112, cut), R, 2.4), line(T, FM.pt(T, 112, hyp), R, 2.4), arcOp(T, ...order(cut, hyp), 66, R, deg(x), { lr: 84, size: 14, fill: .3 })], [], '꼭짓점과 한 변을 맞춰요'));
      }
      return out(['삼각자 한 쌍'], `${x}°를 그리는 방법`, steps, [deg(x)]);
    }
    if (plus && (a === 45 || b === 45)) {
      const other = a === 45 ? b : a; if (other !== 30 && other !== 60) return null;
      const base = dir(right, left), side = dir(right, apex), end = side - other;
      const length = other === 30 ? 80 : 46, foot = FM.pt(right, length, side), tip = FM.pt(right, length / Math.cos(other * Math.PI / 180), end);
      const own = iso.find(r => dist(r.c, right) < 1).text, keep = note([own.x, own.y], '45°', 'ink', 14);
      const sum = side + Math.sign(signed(side, base)) * 22;
      return out(['삼각자 한 쌍'], `${x}°를 그리는 방법`, [step1,
        st(`${x}°는 두 삼각자의 각의 합으로 만들 수 있어요.`, `45° + ${other}° = ${x}°`, [W(right, left, apex, 30, B)], [deg(x)], ''),
        st(`45°인 각의 한 변에 ${other}°인 각의 한 변을 맞대어 이어 붙이고 선을 그어요.`, `45°인 각 옆에 ${other}°인 각 이어 붙이기`, [poly([right, foot, tip], G, .14), arcOp(right, ...order(end, side), 38, G, deg(other), { lr: 54, size: 12 }), keep], [], '꼭짓점과 한 변을 맞대요'),
        st('이어 붙인 두 각의 바깥쪽 두 변 사이의 각을 그리면 돼요.', `45° + ${other}° = ${x}°`, [line(right, FM.pt(right, 90, base), R, 2.6), line(right, tip, R, 2.6), arcOp(right, end, base, 68, R, deg(x), { lr: 84, la: sum, size: 15, fill: .08 }), keep], [], '')
      ], [deg(x)]);
    }
    return null;
  });

  /* ---- t46 겹친 삼각자 (일품 32쪽 예제 8-1 판서의 순서) ---- */
  register(['4-1s-u2-t46'], ({ fig, geo, unknown, answer }) => {
    const K = unknown('㉠'), nums = fig.arcs.filter(isNum), A45 = nums.find(a => a.label === '45°' && nums.some(b => b !== a && geo.joined(a.c, b.c)));
    if (!K || !A45) return null;
    const Pp = A45.c, P = nums.find(a => a !== A45 && geo.joined(a.c, Pp)); if (!P) return null;
    const Q = P.c, Top = nums.find(a => a !== A45 && a !== P); if (!Top) return null;
    const X = K.c, p = valueOf(P), t = valueOf(Top), big = 180 - 90 - t, q = big - p, third = 180 - 45 - q, x = 180 - third;
    if (x !== parseInt(answer, 10) || q <= 0 || !near(angleAt(Q, X, Pp), q, 2.5)) return null;
    return out(['삼각자 한 쌍', deg(t), '45°', deg(p)], '㉠의 각도', [
      st('겹쳐서 생긴 작은 삼각형을 봐요. 한 각은 45°예요.', '작은 삼각형의 한 각 = 45°', [poly([Pp, Q, X], B, .16), onArc(A45, B)], [], '삼각자의 각은 정해져 있어요'),
      st(`두 삼각자가 만나는 꼭짓점에서 삼각자의 ${big}° 안에 ${p}°가 들어 있어요.`, `${big}° − ${p}° = ${q}°`, [onArc(P, B), W(Q, X, Pp, 62, G, deg(q), { lr: 78, size: 12 })], [], `직각삼각자: 180° − 90° − ${t}° = ${big}°`),
      st('작은 삼각형의 세 각의 합은 180°예요.', `나머지 한 각 = 180° − 45° − ${q}° = ${third}°`, [W(X, Q, Pp, 11, R, deg(third), { lr: 25, size: 12, fill: .3 })], [], '삼각형의 세 각의 합은 180°'),
      st(`㉠은 ${third}°와 이웃하여 곧은 직선을 이뤄요.`, `㉠ = 180° − ${third}° = ${x}°`, [onArc(K, R, deg(x), { lr: labelGap(K) + 21, fill: .3 })], ['㉠'], '곧은 직선의 각은 180°')
    ], ['㉠']);
  });

  /* ---- t47 돌린 삼각자 (일품 32쪽 예제 8-2 판서의 순서) ---- */
  register(['4-1s-u2-t47'], ({ fig, names, valueAt, text, answer }) => {
    const V = names('ㄱㄴㄷㄹ'); if (!V) return null;
    const { 'ㄱ': g, 'ㄴ': n, 'ㄷ': d, 'ㄹ': r } = V, a = valueAt(g), move = +(text.match(/(\d+)°만큼/) || [])[1]; if (!a || !move) return null;
    const first = 180 - 90 - a, x = first + move; if (x !== parseInt(answer, 10) || !near(angleAt(d, g, r), move, 2.5)) return null;
    const size = dist(n, d);
    const [xr, xa] = spot(d, [[1.2, .47], [1.2, .37], [1.2, .57], [.7, .3], [1.38, .47]].map(([k, f]) => [size * k, between(d, n, r, f)]), fig.texts, 24, 15);
    return out(['점 ㄷ 고정', `${move}° 회전`, deg(a)], '각 ㄴㄷㄹ의 크기', [
      st('처음 삼각자의 세 각의 합은 180°예요.', `각 ㄴㄷㄱ = 180° − 90° − ${a}° = ${first}°`, [poly([g, n, d], B, .07), W(d, n, g, size * .24, B, deg(first), { lr: size * .39, size: 13 })], [], '삼각형의 세 각의 합은 180°'),
      st(`점 ㄷ을 중심으로 ${move}° 돌렸으니 점 ㄱ이 점 ㄹ까지 ${move}° 움직였어요.`, `각 ㄱㄷㄹ = ${move}°`, [line(d, g, G, 1.8), line(d, r, G, 1.8), W(d, g, r, size * .82, G, deg(move), { lr: size * .97, size: 13 })], [`${move}°`], '돌린 각의 크기'),
      st('두 각을 더해요.', `각 ㄴㄷㄹ = ${first}° + ${move}° = ${x}°`, [W(d, n, r, size * .56, R, deg(x), { lr: xr, la: xa, size: 15, fill: .08 })], ['각 ㄴㄷㄹ'], '')
    ], ['각 ㄴㄷㄹ']);
  });

  /* ---- t48 직사각형 종이 접기 (일품 32쪽 예제 8-4) ---- */
  register(['4-1s-u2-t48', '4-1i-u2-p32-example-8-4'], ({ fig, names, valueAt, answer }) => {
    const V = names('ㄱㄴㄷㅁㅅ'); if (!V) return null;
    const { 'ㄱ': g, 'ㄴ': n, 'ㄷ': d, 'ㅁ': m, 'ㅅ': s } = V, p = valueAt(m); if (!p) return null;
    const o = 180 - p, x = 360 - o - 90 - 90;
    if (x !== parseInt(answer, 10) || !near(angleAt(m, n, s), o, 2.5) || !near(angleAt(n, m, d), 90, 2.5) || !near(angleAt(d, n, s), 90, 2.5)) return null;
    const own = fig.arcs.find(a => dist(a.c, m) < 2.5 && isNum(a)), far = labelGap(own) + 13;   // 원래 각도 글자 바깥으로
    return out([deg(p), '직사각형 종이'], '각 ㄷㅅㅁ의 크기', [
      st('접기 전에는 변 ㄱㅁ이 점 ㅁ 너머로 곧게 이어져 있었어요. 접힌 부분에 있던 각을 구해요.', `180° − ${p}° = ${o}°`, [line(g, m, B, 2.4), W(m, g, s, 25, B)], [], '곧은 직선의 각은 180°'),
      st('접은 부분은 접기 전과 모양이 같으니 각 ㄴㅁㅅ의 크기도 같아요.', `각 ㄴㅁㅅ = ${o}°`, [W(m, n, s, far, G, deg(o), { lr: far - 13, la: between(m, s, n, .8), size: 13, fill: .1 })], [], '접은 각의 크기는 같아요'),
      st('점 ㄴ과 점 ㄷ의 각은 직사각형 종이의 꼭짓점이 옮겨진 것이에요.', '각 ㅁㄴㄷ = 90°, 각 ㄴㄷㅅ = 90°', [square(n, m, d, 14, G), square(d, n, s, 14, G)], [], '직사각형의 네 각은 직각'),
      st('사각형 ㅁㄴㄷㅅ의 네 각의 합은 360°예요.', `각 ㄷㅅㅁ = 360° − ${o}° − 90° − 90° = ${x}°`, [poly([m, n, d, s], R, .05), W(s, d, m, 30, R, deg(x), { lr: 50, fill: .3 })], ['각 ㄷㅅㅁ'], '사각형의 네 각의 합은 360°')
    ], ['각 ㄷㅅㅁ']);
  });

  /* ---- t49 두 번 접은 직사각형 (일품 33쪽 6번) ---- */
  register(['4-1s-u2-t49', '4-1i-u2-p33-mission-6'], ({ names, valueAt, unknown, answer }) => {
    const V = names('ㄱㄴㄹㅁㅂㅅㅇ'), K = unknown('㉠'); if (!V || !K) return null;
    const { 'ㄱ': g, 'ㄴ': n, 'ㄹ': r, 'ㅁ': m, 'ㅂ': f, 'ㅅ': s, 'ㅇ': o } = V, a = valueAt(m), b = valueAt(s); if (!a || !b) return null;
    const g1 = 180 - 90 - a, g2 = 90 - g1 * 2, s1 = 180 - b * 2, o1 = 180 - g2 - s1, x = 360 - 90 - 90 - o1;
    if (x !== parseInt(answer, 10) || g2 <= 0) return null;
    return out([deg(a), deg(b), '두 번 접은 직사각형'], '㉠의 각도', [
      st(`접은 각은 같으니 각 ㄱㅁㄴ도 ${a}°예요. 삼각형 ㄱㄴㅁ을 봐요.`, `각 ㄴㄱㅁ = 180° − 90° − ${a}° = ${g1}°`, [poly([g, n, m], B, .06), W(m, g, n, 18, B, deg(a), { lr: 32, size: 12 }), W(g, n, m, 44, B, deg(g1), { lr: 59, size: 12 })], [], '접은 각의 크기는 같아요'),
      st(`접었으니 각 ㅇㄱㅁ도 ${g1}°예요. 직각에서 두 번 빼요.`, `각 ㅅㄱㅇ = 90° − ${g1}° − ${g1}° = ${g2}°`, [W(g, m, o, 50, B, deg(g1), { lr: 66, size: 12 }), W(g, o, s, 58, G, deg(g2), { lr: 74, size: 12 })], [], '직사각형의 한 각은 90°'),
      st(`각 ㄹㅅㅂ도 접은 각이라 ${b}°예요. 직선에서 두 번 빼요.`, `각 ㄱㅅㅇ = 180° − ${b}° − ${b}° = ${s1}°`, [W(s, r, f, 18, B, deg(b), { lr: 33, size: 12 }), W(s, g, o, 15, G, deg(s1), { lr: 29, size: 12 })], [], '곧은 직선의 각은 180°'),
      st('삼각형 ㄱㅇㅅ의 세 각의 합은 180°예요.', `각 ㄱㅇㅅ = 180° − ${g2}° − ${s1}° = ${o1}°`, [poly([g, o, s], G, .08), W(o, g, s, 13, G, deg(o1), { lr: 31, size: 12 })], [], '삼각형의 세 각의 합은 180°'),
      st('각 ㄱㅇㅁ과 각 ㅅㅇㅂ은 종이의 직각이 접힌 것이에요. 한 바퀴에서 빼요.', `㉠ = 360° − 90° − 90° − ${o1}° = ${x}°`, [square(o, g, m, 9, B), square(o, s, f, 9, B), onArc(K, R, deg(x), { lr: labelGap(K) + 18, fill: .3 })], ['㉠'], '한 바퀴는 360°')
    ], ['㉠']);
  });

  /* ---- t50 직각 꼭짓점을 맞댄 두 삼각자 (일품 122쪽 130번) ---- */
  register(['4-1s-u2-t50', '4-1i-u2-p122-practice-130'], ({ fig, geo, answer }) => {
    const N = fig.arcs.find(isNum), K = fig.arcs.find(a => a.label === '㉮'); if (!N || !K) return null;
    const V = geo.points(40).find(p => geo.neighbors(p, 40).length >= 4); if (!V) return null;
    const ends = geo.neighbors(V, 40), tris = [];
    ends.forEach((p, i) => ends.slice(i + 1).forEach(q => { if (geo.joined(p, q)) tris.push([p, q]); }));
    if (tris.length !== 2) return null;
    const isIso = ([p, q]) => near(dist(V, p) / dist(V, q), 1, .08);
    const iso = tris.find(isIso), half = tris.find(t => !isIso(t)); if (!iso || !half) return null;
    const P = N.c, Q = K.c;
    const Ep = half.find(e => onSeg(P, V, e)), Eo = half.find(e => e !== Ep); if (!Ep) return null;
    /* ∠가 90°이면 두 끝점이 모두 맞으므로, ㉮가 남은 변 위에 있는 쪽을 고른다 */
    const p = valueOf(N), F = iso.find(e => near(angleAt(P, V, e), 180 - p, 2.5) && onSeg(Q, V, iso.find(o => o !== e))); if (!F) return null;
    const J = iso.find(e => e !== F);
    const f = Math.round(angleAt(F, V, J)), e = Math.round(angleAt(Eo, V, Ep));
    const v1 = 180 - f - (180 - p), common = 90 - v1, v2 = 90 - common, third = 180 - e - v2, x = 180 - third;
    if (x !== parseInt(answer, 10) || common <= 0) return null;
    const u = dist(V, F) * .2;
    return out(['삼각자 45°, 45°, 90°', '삼각자 30°, 60°, 90°', N.label], '각 ㉮의 크기', [
      st(`${p}°와 이웃한 각을 구해요. 곧은 직선은 180°예요.`, `180° − ${p}° = ${180 - p}°`, [W(P, V, F, u * .35, G, deg(180 - p), { lr: u * .72, size: 11 })], [], '곧은 직선의 각은 180°'),
      st(`겹친 꼭짓점과 ${f}°인 꼭짓점이 있는 삼각형을 봐요.`, `180° − ${f}° − ${180 - p}° = ${v1}°`, [poly([V, P, F], B, .12), W(F, V, P, u * .7, B, deg(f), { lr: u * 1.12, size: 11 }), W(V, F, P, u * 1.25, R, deg(v1), { lr: u * 1.7, size: 11 })], [`${f}°`], '삼각형의 세 각의 합은 180°'),
      st('두 삼각자의 직각이 겹쳐 있어요. 겹친 부분의 각을 구한 다음, 남은 부분의 각을 구해요.', `90° − ${v1}° = ${common}°\n90° − ${common}° = ${v2}°`, [W(V, P, Q, u * .95, G, deg(common), { lr: u * 1.4, size: 11 }), W(V, Q, Eo, u * 1.3, R, deg(v2), { lr: u * 1.75, size: 11 })], [], '직각은 90°'),
      st(`두 각이 ${e}°, ${v2}°인 삼각형을 봐요.`, `180° − ${e}° − ${v2}° = ${third}°`, [poly([V, Q, Eo], G, .1), W(Eo, V, Q, u * .5, B, deg(e), { lr: u * .9, size: 11 }), W(Q, V, Eo, u * .3, G, deg(third), { lr: u * .8, la: between(Q, V, Eo, .2), size: 11 })], [`${e}°`], '삼각형의 세 각의 합은 180°'),
      st(`㉮는 ${third}°와 이웃하여 곧은 직선을 이뤄요.`, `㉮ = 180° − ${third}° = ${x}°`, [onArc(K, R, deg(x), { lr: labelGap(K) + 21, la: labelDir(K), size: 13, fill: .3 })], ['㉮'], '곧은 직선의 각은 180°')
    ], ['㉮']);
  });

  /* ---- t51 겹친 두 삼각자에서 ㉠, ㉡ ---- */
  register(['4-1s-u2-t51'], ({ fig, geo, unknown, answer }) => {
    const N = fig.arcs.find(isNum), K1 = unknown('㉠'), K2 = unknown('㉡'), want = answer.match(/㉠\s*(\d+)°.*㉡\s*(\d+)°/); if (!N || !K1 || !K2 || !want) return null;
    const pts = geo.points(40), tris = [];
    pts.forEach((a, i) => pts.forEach((b, j) => pts.forEach((c, k) => { if (i < j && j < k && geo.joined(a, b) && geo.joined(b, c) && geo.joined(c, a)) tris.push([a, b, c]); })));
    if (tris.length !== 2) return null;
    const info = tris.map(t => {
      const v = t.find(c => { const [p, q] = t.filter(z => z !== c); return near(angleAt(c, p, q), 90, 2); }); if (!v) return null;
      const [p, q] = t.filter(z => z !== v); return { v, p, q, iso: near(dist(v, p) / dist(v, q), 1, .08) };
    });
    if (info.includes(null)) return null;
    const I = info.find(t => t.iso), H = info.find(t => !t.iso); if (!I || !H) return null;
    const [T, S] = dist(H.v, H.p) > dist(H.v, H.q) ? [H.p, H.q] : [H.q, H.p];   // T: 30° 꼭짓점(긴 변 끝)
    const W0 = N.c, J = I.v, X = K1.c, Y = K2.c; if (!onSeg(W0, H.v, T)) return null;
    const Ew = [I.p, I.q].find(e => onSeg(W0, J, e)), Ex = [I.p, I.q].find(e => e !== Ew); if (!Ew || !onSeg(X, J, Ex)) return null;
    const Z = FM.isect(J, Ex, H.v, T);
    const g = valueOf(N), t30 = Math.round(angleAt(T, S, H.v)), e45 = Math.round(angleAt(Ex, J, Ew));
    const z = 180 - 90 - g, z2 = 180 - z, x = 180 - t30 - z2, y = 180 - e45 - x;
    if (x !== +want[1] || y !== +want[2] || !onSeg(Z, H.v, T)) return null;
    return out(['직각삼각자 2개', N.label], '각 ㉠과 각 ㉡의 크기', [
      st(`한 변을 늘여 다른 삼각자의 변과 만나게 해요. 새로 생긴 삼각형의 두 각은 90°와 ${g}°예요.`, `만나는 점의 각 = 180° − 90° − ${g}° = ${z}°`, [poly([J, Z, W0], B, .12), line(J, Z, B, 2.4), square(J, Z, W0, 9, B), W(W0, Z, J, 30, B, deg(g), { lr: 46, size: 13 }), W(Z, J, W0, 14, G, deg(z), { lr: 29, size: 13 })], [], '마주 보는 각은 같고, 삼각형의 세 각의 합은 180°'),
      st('만나는 점에서 곧은 변의 반대쪽 각을 구해요.', `180° − ${z}° = ${z2}°`, [W(Z, J, T, 10, R, deg(z2), { lr: 27, size: 13, fill: .25 })], [], '곧은 직선의 각은 180°'),
      st(`한 각이 ${t30}°인 삼각형에서 남은 각을 구해요. ㉠은 이 각과 마주 보는 각이에요.`, `㉠ = 180° − ${t30}° − ${z2}° = ${x}°`, [poly([T, Z, X], G, .14), W(T, X, Z, 34, G, deg(t30), { lr: 52, size: 12 }), W(X, T, Z, 13, R), onArc(K1, R, deg(x), { lr: labelGap(K1) + 17, size: 13, fill: .3 })], ['㉠'], '맞꼭지각은 크기가 같아요'),
      st(`두 각이 ${e45}°, ${x}°인 삼각형에서 남은 각은 ㉡과 마주 보는 각이에요.`, `㉡ = 180° − ${e45}° − ${x}° = ${y}°`, [poly([Ex, X, Y], B, .1), W(Ex, X, Y, 26, B, deg(e45), { lr: 44, size: 12 }), W(Y, Ex, X, 13, R), onArc(K2, R, deg(y), { lr: labelGap(K2) + 17, size: 13, fill: .3 })], ['㉡'], '맞꼭지각은 크기가 같아요')
    ], ['㉠', '㉡']);
  });

  /* ---- t52 한 꼭짓점을 함께 쓰는 두 삼각자 ---- */
  register(['4-1s-u2-t52'], ({ fig, names, valueAt, answer }) => {
    const V = names('ㄱㄴㄷㄹㅁ'); if (!V) return null;
    const { 'ㄱ': g, 'ㄴ': n, 'ㄷ': d, 'ㄹ': r, 'ㅁ': m } = V, t = valueAt(n); if (!t) return null;
    const left = t - 90, x = 90 - left;
    if (x !== parseInt(answer, 10) || !near(angleAt(n, g, d), 90, 2) || !near(angleAt(n, m, r), 90, 2)) return null;
    const size = dist(g, n);
    const [qr, qa] = spot(n, [[38, .5], [40, .7], [52, .5], [52, .72], [64, .6]].map(([k, f]) => [k, between(n, d, g, f)]), fig.texts, 25, 15);
    return out([deg(t), '직각삼각자 2개'], '각 ㄱㄴㄹ의 크기', [
      st('삼각자 ㄱㄴㄷ에서 각 ㄱㄴㄷ은 직각이에요.', '각 ㄱㄴㄷ = 90°', [poly([g, n, d], B, .07), square(n, d, g, 17, B), note(FM.pt(n, qr, qa), '90°', B, 13)], [], '직각삼각자의 한 각은 90°'),
      st(`${t}°에서 직각을 빼면 각 ㅁㄴㄱ이에요.`, `각 ㅁㄴㄱ = ${t}° − 90° = ${left}°`, [W(n, m, g, size * .41, G, deg(left), { lr: size * .56, la: between(n, g, m, .42), size: 13 })], [], ''),
      st('삼각자 ㅁㄴㄹ은 45°인 각이 있는 직각삼각자라서 각 ㅁㄴㄹ이 직각이에요.', '각 ㅁㄴㄹ = 90°', [poly([m, n, r], G, .07), W(n, m, r, size * .72, G)], [], '이 삼각자의 각은 45°, 45°, 90°'),
      st('직각에서 각 ㅁㄴㄱ을 빼요.', `각 ㄱㄴㄹ = 90° − ${left}° = ${x}°`, [W(n, g, r, size * .88, R, deg(x), { lr: size * 1.02, size: 14, fill: .22 })], ['각 ㄱㄴㄹ'], '')
    ], ['각 ㄱㄴㄹ']);
  });

  /* ---- t53 정사각형 종이 접기 (일품 33쪽 7번) ---- */
  register(['4-1s-u2-t53', '4-1i-u2-p33-mission-7'], ({ fig, geo, unknown, answer }) => {
    const K = unknown('㉠'); if (!K) return null;
    const k = K.c, nums = fig.arcs.filter(isNum);
    const TA = nums.find(a => near(a.c[0], k[0], 1.5)); if (!TA) return null;
    const T = TA.c, p = valueOf(TA), ends = geo.neighbors(T, 20);
    const P = ends.filter(e => Math.abs(e[0] - T[0]) > 100 && near(angleAt(T, e, k), p, 2))[0];
    const C = ends.find(e => e !== P && Math.abs(e[0] - T[0]) > 5 && near(angleAt(e, T, k), 90, 2.5));
    if (!P || !C) return null;
    const q = 180 - p, r = q - p, s = 180 - 90 - r, x = 180 - s;
    if (x !== parseInt(answer, 10) || r <= 0 || !near(angleAt(T, P, C), q, 2.5)) return null;
    const far = labelGap(TA) + 11, edge = dist(T, C);                       // 원래 각도 글자 바깥 반지름
    const wide = edge > far + 18, side = wide ? far + 13 : far - 13;      // 종이 끝이 가까우면 호 사이에 글자를 넣는다
    return out(nums.map(a => a.label).concat('접은 정사각형 종이'), '각 ㉠의 크기', [
      st('접기 전 곧은 변에서, 접는 선의 다른 쪽에 있던 각을 구해요.', `180° − ${p}° = ${q}°`, [line(P, T, B, 2.4), onArc(TA, B)], [], '곧은 직선의 각은 180°'),
      st('접어도 각의 크기는 같으니 접힌 부분의 각도 같아요.', `접힌 부분의 각 = ${q}°`, [W(T, P, C, far, G, deg(q), { lr: far + 13, la: between(T, k, P, .75), size: 13, fill: .08 })], [], '접은 각의 크기는 같아요'),
      st(`${q}°에서 ${p}°를 빼면 점선과 접힌 변 사이의 각이에요.`, `${q}° − ${p}° = ${r}°`, [W(T, k, C, side, R, deg(r), { lr: wide ? side + 12 : (side + far) / 2, la: between(T, k, C, wide ? .5 : .62), size: wide ? 13 : 11 })], [], ''),
      st('종이의 꼭짓점이었던 각은 직각이에요. 작은 삼각형을 봐요.', `180° − 90° − ${r}° = ${s}°`, [poly([T, C, k], G, .12), square(C, T, k, 9, G), W(k, T, C, wide ? 19 : 13, B, deg(s), { lr: wide ? 33 : 23, size: wide ? 13 : 10 })], [], '삼각형의 세 각의 합은 180°'),
      st(`㉠은 ${s}°와 이웃하여 곧은 직선을 이뤄요.`, `㉠ = 180° − ${s}° = ${x}°`, [onArc(K, R, deg(x), Object.assign({ lr: labelGap(K) + 24, fill: .3 }, wide ? {} : { la: labelDir(K) }))], ['㉠'], '곧은 직선의 각은 180°')
    ], ['㉠']);
  });

  /* ---- t54 대각선으로 접은 직사각형 ---- */
  register(['4-1s-u2-t54'], ({ fig, names, valueAt, answer }) => {
    const V = names('ㄱㄴㄷㄹㅁㅂ'); if (!V) return null;
    const { 'ㄱ': g, 'ㄴ': n, 'ㄷ': d, 'ㄹ': r, 'ㅁ': m } = V, a = valueAt(g); if (!a) return null;
    const rest = 90 - a, half = rest / 2, sum = a + half, x = 180 - 90 - sum;
    if (x !== parseInt(answer, 10) || !near(angleAt(g, r, d), half, 2)) return null;
    const L = dist(g, d), own = fig.arcs.find(x_ => dist(x_.c, g) < 2.5 && isNum(x_)), far = labelGap(own) + 14;
    return out([deg(a), '직사각형 종이'], '각 ㄱㄷㅁ의 크기', [
      st('직사각형의 한 각은 90°예요.', `각 ㅁㄱㄹ = 90° − ${a}° = ${rest}°`, [W(g, m, r, L * .19, B, deg(rest), { lr: L * .255, size: 13 })], [], '직사각형의 네 각은 직각'),
      st('접었으니 각 ㄹㄱㄷ과 각 ㄷㄱㅁ은 크기가 같아요.', `각 ㄹㄱㄷ = ${rest}° ÷ 2 = ${half}°`, [line(g, d, G, 2), W(g, r, d, L * .42, G, deg(half), { lr: L * .485, size: 13 }), W(g, d, m, L * .36, G)], [], '접은 각의 크기는 같아요'),
      st(`각 ㄴㄱㄷ은 ${a}°와 ${half}°를 합한 각이에요.`, `각 ㄴㄱㄷ = ${a}° + ${half}° = ${sum}°`, [W(g, n, d, far, R, deg(sum), { lr: far + 15, la: between(g, n, d, .8), size: 13, fill: .1 })], [], ''),
      st('삼각형 ㄱㄴㄷ의 세 각의 합은 180°예요.', `각 ㄱㄷㅁ = 180° − 90° − ${sum}° = ${x}°`, [poly([g, n, d], B, .06), square(n, g, d, 11, B), W(d, g, m, L * .17, R, deg(x), { lr: L * .24, size: 13, fill: .3 })], ['각 ㄱㄷㅁ'], '삼각형의 세 각의 합은 180°')
    ], ['각 ㄱㄷㅁ']);
  });

  /* ---- t55 띠를 두 번 접기 ---- */
  register(['4-1s-u2-t55'], ({ fig, answer }) => {
    const K = fig.arcs.find(a => a.label === '가'), nums = fig.arcs.filter(isNum); if (!K) return null;
    const v = K.c, x = parseInt(answer, 10);
    const C = nums.find(a => { const u = dir(v, a.c); return turn(a.start, u) < 3 || turn(a.start + a.span, u) < 3; }); if (!C) return null;
    const c = C.c, t = valueOf(C), u = dir(v, c), f = turn(C.start, u) < 3 ? C.start + C.span : C.start;
    const rays = [K.start, K.start + K.span], e = rays.find(a => turn(a, f + 180) < 3); if (e === undefined) return null;
    const g = rays.find(a => a !== e), s = 180 - t;
    if ((180 + s) / 2 !== x || !near(turn(e, g), x, 2.5) || !near(turn(e, u), s, 2.5)) return null;
    const down = u + 180, rest = u + signed(u, g) / 2;
    return out([C.label, '직사각형 띠'], '각 가의 크기', [
      st(`${t}°와 이웃한 각을 구해요.`, `180° − ${t}° = ${s}°`, [onArc(C, B), arcOp(c, ...order(f + 180, u), 19, G, deg(s), { lr: 31, size: 12 })], [], '곧은 직선의 각은 180°'),
      st('다시 접힌 부분의 두 긴 변은 평행해요. 그래서 가의 꼭짓점에도 크기가 같은 각이 있어요.', `가의 꼭짓점의 같은 자리의 각 = ${s}°`, [arcOp(v, ...order(e, u), 24, G, deg(s), { lr: 36, size: 12 })], [], '평행한 두 선이 한 직선과 만드는 같은 자리의 각은 같아요'),
      st('접기 전 띠(점선)와 접는 선이 만든 각은 접은 뒤의 가와 같아요. 곧은 변에서 남은 각은 180° − 가예요.', '남은 각 = 180° − 가', [line(v, FM.pt(v, 50, down), B, 2), arcOp(v, ...order(down, g), 30, B, '가', { lr: 43, size: 15, fill: .2 }), arcOp(v, ...order(g, u), 11, R, '', { fill: .35 }), line(FM.pt(v, 11, rest), FM.pt(v, 46, g + signed(g, down) * -.05), R, .9), note(FM.pt(v, 60, g - signed(g, u) * .1), '180°−가', R, 12)], [], '접은 각의 크기는 같아요'),
      st(`가는 (180° − 가)와 ${s}°를 합한 각이에요.`, `가 = (180° − 가) + ${s}°\n가 + 가 = ${180 + s}°\n가 = ${180 + s}° ÷ 2 = ${x}°`, [arcOp(v, ...order(e, g), 17, R, '', { fill: .1 }), note(FM.pt(v, 52, e - signed(e, g) * .3), `가 = ${x}°`, R, 14)], ['각 가'], '')
    ], ['각 가']);
  });

  /* ---- 시계 읽기: 둥근 판의 중심을 지나는 선분이 바늘(짧은 것이 짧은바늘), 점선은 따로 ---- */
  function clocks(svg, geo) {
    const faces = [];
    [...svg.querySelectorAll('circle')].forEach(el => {
      const c = [+el.getAttribute('cx'), +el.getAttribute('cy')], r = +el.getAttribute('r');
      if (r < 20) return;
      const old = faces.find(f => dist(f.c, c) < 1);
      if (old) old.r = Math.min(old.r, r); else faces.push({ c, r });
    });
    faces.forEach(face => {
      const hands = geo.segs.filter(s => s.len >= 18).map(s => {
        const tip = dist(s.p, face.c) > dist(s.q, face.c) ? s.p : s.q, other = tip === s.p ? s.q : s.p;
        const through = near(dist(s.p, face.c) + dist(face.c, s.q), s.len, .6) || dist(other, face.c) < 1.5;
        return through ? { tip, reach: dist(tip, face.c), a: dir(face.c, tip), dash: /dasharray/.test(s.el.getAttribute('style') || '') || s.el.hasAttribute('stroke-dasharray') } : null;
      }).filter(Boolean);
      face.dash = hands.find(h => h.dash) || null;
      const solid = hands.filter(h => !h.dash).sort((a, b) => a.reach - b.reach);
      face.hour = solid.length > 1 ? solid[0] : null; face.min = solid.length > 1 ? solid[solid.length - 1] : null; face.only = solid.length === 1 ? solid[0] : null;
    });
    return faces.sort((a, b) => a.c[1] - b.c[1] || a.c[0] - b.c[0]);
  }
  const cw = a => (90 - a + 360) % 360;                                    // 12에서 시계 방향으로 잰 각
  const at = pos => 90 - pos;
  const hourPos = (h, m) => (h % 12) * 30 + m / 2;
  const num = h => ((h % 12) + 12) % 12 || 12;
  const closed = h => [1, 3, 6, 7, 8, 10, 11].includes(h);                  // 받침 있는 소리로 읽는 시계 숫자

  /* ---- t56 시곗바늘로 시각 추론 ---- */
  register(['4-1s-u2-t56'], ({ svg, fig, geo, answer }) => {
    const want = answer.match(/\(1\)\s*(\d+)시 몇 분.*\(3\)\s*□시 (\d+)분.*\(5\)\s*(\d+)시 (\d+)분/), faces = clocks(svg, geo), N = fig.arcs.find(isNum);
    if (!want || faces.length !== 3 || !N) return null;
    const [one, two, three] = faces, [h1, m2, H, M] = want.slice(1).map(Number);
    if (!one.only || !two.only || !three.hour || !three.min) return null;
    if (num(Math.floor(cw(one.only.a) / 30)) !== h1 || Math.round(cw(two.only.a) / 6) % 60 !== m2) return null;
    const gap = valueOf(N), past = M / 2, whole = gap + past;
    if (whole % 30 || !near((cw(three.min.a) - cw(three.hour.a) + 360) % 360, gap, 2.5) || !near((6 * M - hourPos(H, M) + 360) % 360, gap, .1)) return null;
    const c = three.c, zero = three.hour.a + hourPos(H, M), mark = (pos, r) => FM.pt(c, r, zero - pos);
    const prevA = zero - H * 30, c1 = one.c, c2 = two.c;
    return out([deg(gap), '[그림 1] 시침', '[그림 2] 분침'], '몇 시 몇 분', [
      st(`[그림 1]은 시침만 있어서 ${h1}시와 ${num(h1 + 1)}시 사이라는 것만 알아요. 정확히 알려면 분침의 위치가 필요해요.`, '(1) 몇 분인지 알 수 없다\n(2) 분침의 위치', [arcOp(c1, at((h1 % 12) * 30 + 30), at((h1 % 12) * 30), 30, R, '', { fill: .22 })], ['[그림 1]'], '시침은 한 시간 동안 숫자 한 칸을 가요'),
      st(`[그림 2]는 분침이 ${m2}분을 가리키지만, 몇 시인지 알려면 시침의 위치가 필요해요.`, `(3) □시 ${m2}분\n(4) 시침의 위치`, [line(c2, two.only.tip, R, 3), note([c2[0] + (m2 === 45 ? 0 : -2), c2[1] - 15], `${m2}분`, R, 12)], ['[그림 2]'], '분침은 숫자 한 칸이 5분'),
      st('[그림 3]의 큰 눈금은 숫자 자리예요. 시침은 2분에 1°씩 가니, 분침이 □분이면 시침은 앞 눈금에서 (□ ÷ 2)° 지나 있어요.', `앞 눈금에서 분침까지 = ${gap}° + (□ ÷ 2)°`, [...dashed(c, FM.pt(c, 40, prevA), B, 1.6), line(c, three.hour.tip, G, 2.4), line(c, three.min.tip, G, 1.4)], ['[그림 3]'], '시침은 1시간에 30°, 분침은 1분에 6°'),
      st(`앞 눈금에서 분침까지는 30°의 몇 배여야 해요. 그림처럼 맞는 것은 □ = ${M}일 때예요.`, `${gap}° + ${past}° = ${whole}° = 30° × ${whole / 30}`, [arcOp(c, zero - 6 * M, prevA, 21, G, '', { fill: .12 }), ...Array.from({ length: whole / 30 - 1 }, (_, i) => line(c, FM.pt(c, 24, prevA - 30 * (i + 1)), G, .8)), note([c[0], c[1] + 29], `${whole}°`, G, 11)], [], '숫자 사이의 각은 30°'),
      st(`분침은 ${M}분 자리(숫자 ${num(M / 5)})예요. 거기서 ${whole / 30}칸 전인 앞 눈금이 숫자 ${H}, 시침은 ${H}${closed(H) ? '과' : '와'} ${num(H + 1)} 사이예요.`, `(5) ${H}시 ${M}분`, [note(mark(0, 40), '12', R, 10), note(mark(H * 30, 40), String(H), R, 11), note(mark((H + 1) * 30, 40), String(num(H + 1)), R, 11), note(mark(M * 6, 40), String(num(M / 5)), R, 11)], [], '')
    ]);
  });

  /* ---- t57·t61 시각에 맞게 바늘 그리기 ---- */
  register(['4-1s-u2-t57', '4-1s-u2-t61'], ({ svg, fig, geo, answer }) => {
    const faces = clocks(svg, geo), heads = fig.texts.map(t => { const m = t.s.match(/^\((\d)\)\s*(\d+)시\s*(?:(\d+)분|정각)$/); return m ? { n: +m[1], h: +m[2], m: +(m[3] || 0), x: t.x, y: t.y, s: t.s } : null; }).filter(Boolean).sort((a, b) => a.n - b.n);
    const wants = [...answer.matchAll(/\((\d)\)\s*(\d+(?:\.\d+)?)°/g)].map(m => +m[2]);
    if (!heads.length || heads.length !== faces.length || wants.length !== heads.length) return null;
    const rows = heads.map(head => {
      const face = faces.filter(f => f.c[1] > head.y).sort((a, b) => dist(a.c, [head.x, head.y]) - dist(b.c, [head.x, head.y]))[0];
      if (!face) return null;
      const hp = hourPos(head.h, head.m), mp = head.m * 6, d = Math.abs(hp - mp), small = Math.min(d, 360 - d);
      return { head, face, hp, mp, d, small };
    });
    if (rows.some((r, i) => !r || r.small !== wants[i])) return null;
    const draw = ({ face, hp, mp, small }) => {
      const { c, r } = face, ha = at(hp), ma = at(mp);
      const hand = (a, len, w) => [line(c, FM.pt(c, len, a), R, w), poly([FM.pt(c, len + 4, a), FM.pt(c, len - 2, a + 8), FM.pt(c, len - 2, a - 8)], R, .9)];
      return [...hand(ha, r * .4, 3), ...hand(ma, r * .6, 1.7), arcOp(c, ...order(ha, ma), r * .22, B, '', { fill: .2 }), clockLabel(face, ha, ma, small, B)];
    };
    const steps = [st('시침은 1시간에 30°(2분에 1°), 분침은 1분에 6°씩 움직여요. 12에서 시계 방향으로 잰 각을 비교해요.', '시침 = 30° × (시) + (분 ÷ 2)°\n분침 = 6° × (분)', [], [], '시침은 2분에 1°, 분침은 1분에 6°')];
    rows.forEach(row => {
      const { head, hp, mp, d, small } = row, big = Math.max(hp, mp), little = Math.min(hp, mp);
      const hourEq = `시침 30° × ${head.h}${head.m ? ` + ${head.m / 2}°` : ''} = ${hp}°`;
      const diff = d <= 180 ? `${big}° − ${little}° = ${small}°` : `${big}° − ${little}° = ${d}°\n360° − ${d}° = ${small}°`;
      steps.push(st(`(${head.n}) ${head.s.replace(/^\(\d\)\s*/, '')}의 바늘을 그리고, 작은 쪽의 각을 구해요.`, `${hourEq}, 분침 6° × ${head.m} = ${mp}°\n${diff}`, draw(row), [], d > 180 ? '180°보다 크면 360°에서 빼요' : '시침은 2분에 1°, 분침은 1분에 6°'));
    });
    return out(heads.map(h => h.s), '두 바늘이 이루는 작은 쪽의 각', steps);
  });

  /* ---- t63 숫자 없는 시계 ---- */
  register(['4-1s-u2-t63'], ({ svg, fig, geo, answer }) => {
    const faces = clocks(svg, geo), N = fig.texts.find(t => /^\d+°$/.test(t.s)), want = answer.match(/(\d+)시\s*(\d+)분/);
    if (faces.length !== 1 || !N || !want) return null;
    const { c, r, hour, min, dash } = faces[0]; if (!hour || !min || !dash) return null;
    const a = parseInt(N.s, 10), past = 30 - a, M = past * 2, mn = M / 5; if (!Number.isInteger(mn) || mn < 1) return null;
    const gap = (dash.a - min.a + 360) % 360, ahead = Math.round(gap / 30) % 12;             // 점선에서 긴바늘까지 시계 방향 칸 수
    const next = num(mn - ahead), H = num(next - 1);
    if (H !== +want[1] || M !== +want[2] || !near((hour.a - dash.a + 360) % 360, a, 2) || turn(gap, ahead * 30) > 2.5) return null;
    const prev = dash.a + 30, tag = (angle, s, col) => {                 // 숫자 자리: 원래 각도 글자를 피해 눈금 가까이에
      const [tr, ta] = spot(c, [[.85, 0], [.9, 7], [.9, -7], [.9, 11], [.9, -11]].map(([k, d]) => [r * k, angle + d]), [N], 17, 11);
      return note(FM.pt(c, tr, ta), String(s), col, 11);
    };
    const backward = ahead <= 6, count = backward ? ahead : 12 - ahead, sense = backward ? -1 : 1;   // 긴바늘에서 점선까지 가는 방향
    const walk = Array.from({ length: Math.max(0, count - 1) }, (_, i) => tag(min.a - sense * 30 * (i + 1), num(mn + sense * (i + 1)), G));
    const josa = closed(mn) ? '을' : '를';
    return out([deg(a), '긴바늘과 짧은바늘'], '몇 시 몇 분', [
      st('점선은 다음 숫자 자리예요. 숫자 사이는 30°이니, 짧은바늘이 앞 숫자 자리에서 지난 각을 구해요.', `30° − ${a}° = ${past}°`, [...dashed(c, FM.pt(c, r * .88, prev), B, 1.4), arcOp(c, ...order(hour.a, prev), r * .43, B, '', { fill: .25 }), note(FM.pt(c, r * .59, hour.a + past / 2 + 6), deg(past), B, 11)], [], '숫자 사이의 각은 30°'),
      st('짧은바늘은 2분에 1°씩 움직여요.', `${past}° × 2 = ${M}(분)`, [line(c, hour.tip, B, 3)], [], '짧은바늘은 2분에 1°'),
      st(`${M}분이면 긴바늘은 숫자 ${mn}${josa} 가리켜요.`, `${M} ÷ 5 = ${mn}`, [line(c, min.tip, G, 2), tag(min.a, mn, G)], [], '긴바늘은 숫자 한 칸이 5분'),
      st(count ? `긴바늘의 숫자 ${mn}에서 ${backward ? '시계 반대 방향' : '시계 방향'}으로 ${count}칸 가면 점선 자리예요.` : '긴바늘이 점선 자리를 가리켜요.', `점선 자리의 숫자 = ${next}`, [...walk, tag(dash.a, next, R)], [], '숫자 한 칸은 30°'),
      st(`짧은바늘은 ${H}${closed(H) ? '과' : '와'} ${next} 사이에 있어요.`, `${H}시 ${M}분`, [tag(prev, H, R)], [], '')
    ]);
  });

  /* ---- t65 두 시계의 바늘 각도 차 (일품 35쪽 4번) ---- */
  register(['4-1s-u2-t65', '4-1i-u2-p35-mission-4'], ({ svg, geo, answer }) => {
    const faces = clocks(svg, geo); if (faces.length !== 2) return null;
    const rows = faces.map((face, i) => {
      if (!face.hour || !face.min) return null;
      const m = Math.round(cw(face.min.a) / 6) % 60, h = num(Math.round((cw(face.hour.a) - m / 2) / 30));
      const hp = hourPos(h, m), mp = m * 6; if (turn(cw(face.hour.a), hp) > 2.5) return null;
      const d = Math.abs(hp - mp), small = Math.min(d, 360 - d);
      return { face, name: '가나'[i], h, m, hp, mp, d, small };
    });
    if (rows.includes(null)) return null;
    const [x, y] = rows, diff = Math.abs(x.small - y.small); if (diff !== parseInt(answer, 10)) return null;
    const draw = ({ face, small }, col) => {
      const { c, r, hour, min } = face;
      return [line(c, hour.tip, col, 3), line(c, min.tip, col, 1.8), arcOp(c, ...order(hour.a, min.a), r * .25, col, '', { fill: .22 }), clockLabel(face, hour.a, min.a, small, col)];
    };
    const say = row => `${row.name} 시계는 ${row.h}시${row.m ? ` ${row.m}분` : ' 정각'}이에요. 작은 쪽의 각을 구해요.`;
    const eq = row => {
      const big = Math.max(row.hp, row.mp), little = Math.min(row.hp, row.mp), first = `시침 ${row.hp}°, 분침 ${row.mp}°`;
      return row.d <= 180 ? `${first}\n${big}° − ${little}° = ${row.small}°` : `${first}\n360° − (${big}° − ${little}°) = ${row.small}°`;
    };
    const more = x.small > y.small ? x : y, less = more === x ? y : x, rule = '시침은 2분에 1°, 분침은 1분에 6°';
    return out(['가 시계', '나 시계'], '두 각도의 차', [
      st(say(x), eq(x), draw(x, B), ['가 시계'], rule),
      st(say(y), eq(y), draw(y, G), ['나 시계'], rule),
      st('큰 각에서 작은 각을 빼요.', `${more.small}° − ${less.small}° = ${diff}°`, [], ['차'], '')
    ]);
  });
})(window);
