/* 일품 4-2 4단원 확인학습(PDF 133~159쪽, source-4-2-ilpum-pr4a/pr4b) 그림 위 판서(Sonnet 2026-12-20).
   문제 그림 위에 각 표시·길이 표시·보조선을 얹고, 손글씨 줄마다 「무엇 = 식」으로 이름을 붙인다.
   id 는 어드바이저의 문항 id(4-2i-u4-p{쪽}-practice-{번호}). 저장 정답이 같을 때만 판서를 낸다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const kit = root.AdvisorBoardKit, FM = root.FigureMarks;
  if (!kit || !FM) return;
  const { st, B, G, R } = kit, AM = 'amber';
  const compact = v => String(v ?? '').replace(/<[^>]*>/gu, '').normalize('NFKC').replace(/[\s,]/gu, '');
  const rad = d => d * Math.PI / 180;
  const norm = d => ((d % 360) + 360) % 360;
  const r1 = n => Math.round(n * 10) / 10;

  /* ---------- 그림 읽기 ---------- */
  const segInter = (a, b, c, d) => {
    const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], den = r[0] * s[1] - r[1] * s[0];
    if (Math.abs(den) < 1e-9) return null;
    const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den, u = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / den;
    if (t < -0.01 || t > 1.01 || u < -0.01 || u > 1.01) return null;
    return [a[0] + t * r[0], a[1] + t * r[1]];
  };
  const lineInter = (p, ang, a, b) => {   // 점 p 에서 각 ang 방향 직선과 직선 ab 의 교점
    const r = [Math.cos(rad(ang)), -Math.sin(rad(ang))], s = [b[0] - a[0], b[1] - a[1]], den = r[0] * s[1] - r[1] * s[0];
    if (Math.abs(den) < 1e-9) return null;
    const t = ((a[0] - p[0]) * s[1] - (a[1] - p[1]) * s[0]) / den;
    return [p[0] + t * r[0], p[1] + t * r[1]];
  };
  const distSeg = (p, a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2));
    return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
  };
  function geo(svg) {
    const fig = FM.parse(svg), texts = fig.texts, used = new Set();
    const mid = a => { const m = rad(a.start + a.span / 2); return [a.c[0] + a.r * Math.cos(m), a.c[1] - a.r * Math.sin(m)]; };
    const dist = (a, t) => { const m = mid(a); return Math.hypot(t.x - m[0], t.y - m[1]); };
    const take = (t, pool) => { const a = pool.filter(x => !used.has(x)).sort((x, y) => dist(x, t) - dist(y, t))[0]; if (a) { used.add(a); a.label = t.s; a.text = t; return true; } return false; };
    fig.arcs.forEach(a => { a.label = ''; a.text = null; });
    const nums = texts.filter(t => /^\d+(?:\.\d+)?°$/u.test(t.s));
    nums.forEach(t => take(t, fig.arcs.filter(a => Math.abs(a.span - parseFloat(t.s)) <= 3.5)));
    texts.filter(t => /^[㉠-㉿]$/u.test(t.s)).forEach(t => take(t, fig.arcs));
    nums.filter(t => !fig.arcs.some(a => a.text === t)).forEach(t => take(t, fig.arcs));
    /* 글자·선 굵기에서 그림의 크기 단위를 읽는다 */
    const sizes = texts.filter(t => /\d|°/u.test(t.s)).map(t => +t.el.getAttribute('font-size')).filter(Boolean).sort((a, b) => a - b);
    const fs = sizes.length ? sizes[Math.floor(sizes.length / 2)] : (+texts[0]?.el.getAttribute('font-size') || 25);
    const sw = +(svg.querySelector('polygon,line,path:not([data-angle])')?.getAttribute('stroke-width')) || 2.4;
    /* 선분·꼭짓점 */
    const segs = [], verts = [];
    const addSeg = (a, b) => { if (a && b && Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.05) segs.push([a, b]); };
    svg.querySelectorAll('polygon,polyline').forEach(p => {
      const n = (p.getAttribute('points') || '').match(/-?\d+(?:\.\d+)?/gu) || [], pts = [];
      for (let i = 0; i + 1 < n.length; i += 2) pts.push([+n[i], +n[i + 1]]);
      pts.forEach((q, i) => { if (i + 1 < pts.length) addSeg(q, pts[i + 1]); else if (p.tagName === 'polygon') addSeg(q, pts[0]); });
    });
    svg.querySelectorAll('line').forEach(l => addSeg([+l.getAttribute('x1'), +l.getAttribute('y1')], [+l.getAttribute('x2'), +l.getAttribute('y2')]));
    const polys = [];
    svg.querySelectorAll('polygon').forEach(p => { const n = (p.getAttribute('points') || '').match(/-?\d+(?:\.\d+)?/gu) || [], pts = []; for (let i = 0; i + 1 < n.length; i += 2) pts.push([+n[i], +n[i + 1]]); if (pts.length > 2) polys.push(pts); });
    svg.querySelectorAll('path').forEach(p => {
      const d = (p.getAttribute('d') || '').trim();
      if (/[AQCaqcSsTt]/u.test(d) || p.hasAttribute('data-angle') || p.getAttribute('stroke-dasharray')) return;
      const closed = /[Zz]\s*$/u.test(d), n = d.match(/-?\d+(?:\.\d+)?/gu) || [], pts = [];
      for (let i = 0; i + 1 < n.length; i += 2) pts.push([+n[i], +n[i + 1]]);
      if (/^M[^M]*$/u.test(d.replace(/[Zz]\s*$/u, ''))) {
        pts.forEach((q, i) => { if (i + 1 < pts.length) addSeg(q, pts[i + 1]); else if (closed) addSeg(q, pts[0]); });
        if (closed && pts.length > 2) polys.push(pts);
      }
    });
    segs.forEach(([a, b]) => { verts.push(a, b); });
    for (let i = 0; i < segs.length; i++) for (let j = i + 1; j < segs.length; j++) { const x = segInter(segs[i][0], segs[i][1], segs[j][0], segs[j][1]); if (x) verts.push(x); }
    fig.arcs.forEach(a => verts.push(a.c));
    const T = (s, n = 0) => texts.filter(t => t.s === s)[n];
    const P = (name, n = 0) => {
      if (Array.isArray(name)) return name;
      const t = T(name, n); if (!t) throw new Error('no point ' + name);
      const cy = t.y - fs * .3;
      return verts.slice().sort((a, b) => Math.hypot(a[0] - t.x, a[1] - cy) - Math.hypot(b[0] - t.x, b[1] - cy))[0];
    };
    const A = (label, n = 0) => {
      const list = fig.arcs.filter(a => a.label === label).sort((a, b) => a.c[0] - b.c[0] || a.c[1] - b.c[1]);
      if (Array.isArray(n)) { const a = list.slice().sort((p, q) => Math.hypot(p.c[0] - n[0], p.c[1] - n[1]) - Math.hypot(q.c[0] - n[0], q.c[1] - n[1]))[0]; if (!a) throw new Error('no arc ' + label); return a; }
      if (!list[n]) throw new Error('no arc ' + label); return list[n];
    };
    /* 좌표 근처의 꼭짓점 */
    const V = (x, y) => verts.slice().sort((a, b) => Math.hypot(a[0] - x, a[1] - y) - Math.hypot(b[0] - x, b[1] - y))[0];
    /* 점판(점 격자) */
    const dots = [...svg.querySelectorAll('circle')].map(c => [+c.getAttribute('cx'), +c.getAttribute('cy')]);
    let lat = null;
    if (dots.length > 20) {
      const xs = [...new Set(dots.map(d => Math.round(d[0] * 10) / 10))].sort((a, b) => a - b), ys = [...new Set(dots.map(d => Math.round(d[1] * 10) / 10))].sort((a, b) => a - b);
      lat = (i, j) => [xs[0] + (xs[xs.length - 1] - xs[0]) / (xs.length - 1) * i, ys[0] + (ys[ys.length - 1] - ys[0]) / (ys.length - 1) * j];
    }
    /* 직선 이름(가·나…)이나 점 이름 옆의 선분 */
    const L = (name, n = 0) => {
      const t = T(name, n); if (!t) throw new Error('no line ' + name);
      const p = [t.x, t.y - fs * .3], min = Math.max(...fig.arcs.map(() => 0), 0);
      return segs.slice().sort((a, b) => distSeg(p, a[0], a[1]) - distSeg(p, b[0], b[1]))[0];
    };
    const vbA = (svg.getAttribute('viewBox') || '0 0 100 100').split(/[ ,]+/).map(Number);
    return { fig, texts, verts, segs, polys, T, P, A, L, V, lat, fs, sw, vb: vbA };
  }

  /* ---------- 표시 만들기 ---------- */
  const flat = x => (Array.isArray(x) ? x.flat(Infinity) : [x]).filter(Boolean);
  function kitOf(g) {
    const { fs, sw } = g, HS = fs * .9;   // 손글씨 크기(보드가 1.65배 한다)
    const pt = (c, r, a) => [c[0] + r * Math.cos(rad(a)), c[1] - r * Math.sin(rad(a))];
    const dirTo = (c, p) => norm(Math.atan2(-(p[1] - c[1]), p[0] - c[0]) * 180 / Math.PI);
    const penW = r1(sw * 1.5 * 10) / 10;
    const dashA = `${r1(fs * .3)} ${r1(fs * .24)}`;
    /* 손글씨가 그림의 선·글자·이미 쓴 글과 겹치지 않는 자리를 찾는다 */
    const placed = [];
    const boxOf = (cx, cy, str, size) => { const w = String(str).length * size * 1.65 * .5 + size * .5, h = size * 1.65 * .62 + size * .3; return [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2]; };
    const hit = (b, a2) => !(b[2] < a2[0] || a2[2] < b[0] || b[3] < a2[1] || a2[3] < b[1]);
    const textBoxes = g.texts.map(t => { const f = +t.el.getAttribute('font-size') || fs, w = Math.max(1, t.s.length) * f * .6; return [t.x - w / 2, t.y - f * .85, t.x + w / 2, t.y + f * .2]; });
    const cost = (cx, cy, str, size) => {
      const b = boxOf(cx, cy, str, size); let c = 0;
      textBoxes.forEach(t => { if (hit(b, t)) c += 60; });
      placed.forEach(t => { if (hit(b, t)) c += 60; });
      g.segs.forEach(([p, q]) => { const n = Math.max(2, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / (fs * .25))); for (let i = 0; i <= n; i++) { const x = p[0] + (q[0] - p[0]) * i / n, y = p[1] + (q[1] - p[1]) * i / n; if (x > b[0] - fs * .12 && x < b[2] + fs * .12 && y > b[1] - fs * .12 && y < b[3] + fs * .12) { c += 4; } } });
      return c;
    };
    /* 중심 c0 에서 각 la 방향 반지름 r0 근처를 훑어 자리를 고른다 */
    const fitRadial = (c0, la, r0, str, size) => {
      let best = null;
      [0, 20, -20, 40, -40, 65, -65, 90, -90, 130, -130, 180].forEach((da, i) => {
        [1, 1.35, 1.8, 2.4].forEach((m, j) => {
          const cc = pt(c0, r0 * m, la + da), c = cost(cc[0], cc[1], str, size) + Math.abs(da) * .12 + j * 7;
          if (!best || c < best.c) best = { c, p: cc };
        });
      });
      const b = boxOf(best.p[0], best.p[1], str, size); placed.push(b);
      return best.p;
    };
    const fitNear = (c, str, size) => {
      let best = null;
      [[0, 0], [0, -1], [0, 1], [-1, 0], [1, 0], [-1, -1], [1, -1], [-1, 1], [1, 1], [0, -2], [0, 2], [-2, 0], [2, 0]].forEach(([dx, dy], i) => {
        const cc = [c[0] + dx * fs * .9, c[1] + dy * fs * .8], cs = cost(cc[0], cc[1], str, size) + i * .8;
        if (!best || cs < best.c) best = { c: cs, p: cc };
      });
      placed.push(boxOf(best.p[0], best.p[1], str, size)); return best.p;
    };
    const arcOf = (x, n) => (typeof x === 'object' && x && !Array.isArray(x) ? x : g.A(x, n));
    const wedge = (c, a0, a1, r, col, lab, o = {}) => {
      a0 = norm(a0); const sweep = norm(a1 - a0) || 360, e = a0 + sweep;
      const p0 = pt(c, r, a0), p1 = pt(c, r, e), large = sweep > 180 ? 1 : 0;
      const out = [
        { k: 'p', d: `M${r1(c[0])} ${r1(c[1])}L${r1(p0[0])} ${r1(p0[1])}A${r1(r)} ${r1(r)} 0 ${large} 0 ${r1(p1[0])} ${r1(p1[1])}Z`, col, fill: o.fill ?? .2, w: 0 },
        { k: 'p', d: `M${r1(p0[0])} ${r1(p0[1])}A${r1(r)} ${r1(r)} 0 ${large} 0 ${r1(p1[0])} ${r1(p1[1])}`, col, w: o.w || penW }
      ];
      if (lab) {
        const la = o.la ?? (a0 + sweep / 2), sz = o.size || HS, lc = o.lc || fitRadial(c, la, o.lr ?? (r + fs * (.35 + String(lab).length * .16)), lab, sz);
        out.push({ k: 't', c: lc, s: lab, col, size: sz });
      }
      return out;
    };
    const k = {
      g, fs, HS, vb: g.vb,
      /* 그림의 호(label)를 칠하고 값을 쓴다 */
      by: (label, col, lab, o = {}) => { const a = arcOf(label, o.n); return wedge(a.c, a.start, a.start + a.span, o.r || a.r + fs * .3, col, lab, o); },
      opp: (label, col, lab, o = {}) => { const a = arcOf(label, o.n); return wedge(a.c, a.start + 180, a.start + 180 + a.span, o.r || a.r * .8, col, lab, o); },
      comp: (label, col, lab, o = {}) => { const a = arcOf(label, o.n); return wedge(a.c, a.start + a.span, a.start + 180, o.r || a.r * .8, col, lab, o); },
      /* 같은 크기의 각을 다른 꼭짓점 c2 에 옮겨 그린다: corr(동위각, 방향 같음) alt(엇각, 점대칭) */
      corr: (label, c2, col, lab, o = {}) => { const a = arcOf(label, o.n); return wedge(c2, a.start, a.start + a.span, o.r || a.r * .8, col, lab, o); },
      alt: (label, c2, col, lab, o = {}) => { const a = arcOf(label, o.n); return wedge(c2, a.start + 180, a.start + 180 + a.span, o.r || a.r * .8, col, lab, o); },
      /* 꼭짓점 v 에서 p 쪽 변과 q 쪽 변 사이(작은 각) */
      ang: (v, p, q, col, lab, o = {}) => {
        const c = g.P(v), a = dirTo(c, g.P(p)), b = dirTo(c, g.P(q));
        return norm(b - a) <= 180 ? wedge(c, a, b, o.r || fs * 1.1, col, lab, o) : wedge(c, b, a, o.r || fs * 1.1, col, lab, o);
      },
      /* 중심 c, a0 → a1(반시계 방향) */
      w: (c, a0, a1, col, lab, o = {}) => wedge(Array.isArray(c) ? c : g.P(c), a0, a1, o.r || fs * 1.1, col, lab, o),
      /* 호 label 의 변(start|end)과 평행선(방향 h 또는 h+180) 사이의 각 */
      par: (label, side, col, lab, o = {}) => {
        const a = arcOf(label, o.n), b = norm(side === 'start' ? a.start : a.end), h = o.h ?? 0;
        let best = h, diff = 999;
        [h, h + 180].forEach(x => { const d = ((b - x + 540) % 360) - 180; if (Math.abs(d) < Math.abs(diff)) { diff = d; best = x; } });
        const c = o.c || a.c, r = o.r || a.r + fs * (o.dr ?? .55);
        return diff >= 0 ? wedge(c, best, b, r, col, lab, o) : wedge(c, b, best, r, col, lab, o);
      },
      /* 점 c 를 지나는 평행 보조선(점선) */
      helpAt: (c, col = AM, o = {}) => {
        c = g.P(c); const h = rad(o.h ?? 0), Ln = (o.len ?? 3.2) * fs;
        return { k: 'p', d: `M${r1(c[0] - Ln * Math.cos(h))} ${r1(c[1] + Ln * Math.sin(h))}L${r1(c[0] + Ln * Math.cos(h))} ${r1(c[1] - Ln * Math.sin(h))}`, col, w: o.w || penW * .8, dash: dashA };
      },
      help: (label, col = AM, o = {}) => k.helpAt(o.c || arcOf(label, o.n).c, col, o),
      /* 호의 변(start|end)이 직선 name 과 만나는 점 */
      cross: (label, side, name, o = {}) => {
        const a = arcOf(label, o.n), ang = side === 'start' ? a.start : a.end, ln = g.L(name, o.ln || 0);
        return lineInter(a.c, ang, ln[0], ln[1]);
      },
      /* 점들을 잇는 굵은 표시 */
      seg: (p, q, col, o = {}) => { const a = g.P(p), b = g.P(q); return { k: 'p', d: `M${r1(a[0])} ${r1(a[1])}L${r1(b[0])} ${r1(b[1])}`, col, w: o.w || penW * 1.5, dash: o.dash }; },
      dash: (p, q, col = AM, o = {}) => { const a = g.P(p), b = g.P(q); return { k: 'p', d: `M${r1(a[0])} ${r1(a[1])}L${r1(b[0])} ${r1(b[1])}`, col, w: o.w || penW * .8, dash: dashA }; },
      line: (a, b, col, o = {}) => ({ k: 'p', d: `M${r1(a[0])} ${r1(a[1])}L${r1(b[0])} ${r1(b[1])}`, col, w: o.w || penW * 1.5, dash: o.dash ? dashA : undefined }),
      poly: (pts, col, fill = .14) => ({ k: 'poly', pts: pts.map(p => g.P(p)), col, fill }),
      /* 그림 글자 둘레에 동그라미 */
      ring: (text, col, nth = 0, sc = 1) => {
        const t = g.T(text, nth), w = (Math.max(1.4, String(text).length * .56) * fs / 2 + fs * .2) * sc, h = fs * .62 * sc, cx = t.x, cy = t.y - fs * .3;
        return { k: 'p', d: `M${r1(cx - w)} ${r1(cy)}a${r1(w)} ${r1(h)} 0 1 0 ${r1(2 * w)} 0a${r1(w)} ${r1(h)} 0 1 0 ${r1(-2 * w)} 0`, col, w: penW };
      },
      /* 점 옆 손글씨. 거리는 글자 크기(fs) 단위 */
      at: (p, dx, dy, s, col, size) => { const c = g.P(p), sz = size || HS; return { k: 't', c: fitNear([c[0] + dx * fs, c[1] + dy * fs], s, sz), s, col, size: sz }; },
      /* 그림 글자(예: 8cm) 옆 손글씨 */
      beside: (text, dx, dy, s, col, size, nth = 0) => { const t = g.T(text, nth), sz = size || HS; return { k: 't', c: fitNear([t.x + dx * fs, t.y - fs * .3 + dy * fs], s, sz), s, col, size: sz }; },
      xy: (c, dx, dy, s, col, size) => { const sz = size || HS; return { k: 't', c: fitNear([c[0] + dx * fs, c[1] + dy * fs], s, sz), s, col, size: sz }; },
      dot: (p, col, r) => ({ k: 'c', c: g.P(p), r: r || fs * .22, col, fill: .9, w: 0 }),
      /* 직각 표시 */
      sq: (v, p, q, col, s) => {
        s = s || fs * .55; const c = g.P(v), a = g.P(p), b = g.P(q);
        const u = [a[0] - c[0], a[1] - c[1]], w = [b[0] - c[0], b[1] - c[1]], lu = Math.hypot(...u), lw = Math.hypot(...w);
        const p1 = [c[0] + u[0] / lu * s, c[1] + u[1] / lu * s], p3 = [c[0] + w[0] / lw * s, c[1] + w[1] / lw * s], p2 = [p1[0] + p3[0] - c[0], p1[1] + p3[1] - c[1]];
        return { k: 'p', d: `M${r1(p1[0])} ${r1(p1[1])}L${r1(p2[0])} ${r1(p2[1])}L${r1(p3[0])} ${r1(p3[1])}`, col, w: penW };
      },
      V: (x, y) => g.V(x, y),
      /* 점 p 에서 각 a 방향 직선과 점 q 에서 각 b 방향 직선의 교점 */
      isect: (p, a, q, b) => { const r = [Math.cos(rad(a)), -Math.sin(rad(a))], t = [q[0] + Math.cos(rad(b)), q[1] - Math.sin(rad(b))]; return lineInter(p, a, q, t); },
      /* 꺾인 선: 꺾인 점(호 label)에서 평행선(가로)을 긋고 위·아래 엇각을 쓴다 */
      zz: (label, up, low, o = {}) => {
        const a = arcOf(label, o.n), c = a.c, h = o.h || 0, r = o.r || a.r + fs * .6, rays = [norm(a.start), norm(a.start + a.span)];
        const info = rays.map(x => { const toBack = Math.cos(rad(x - h)) < 0, e = toBack ? h + 180 : h, d = norm(e - x); return { x, e, ccw: d <= 180, sw: d <= 180 ? d : 360 - d, up: Math.sin(rad(x - h)) >= 0 }; });
        if (info[0].up === info[1].up) info.sort((p, q) => p.sw - q.sw); else info.sort((p, q) => (q.up ? 1 : 0) - (p.up ? 1 : 0));
        const out = [k.helpAt(c, AM, { h, len: o.len })];
        [[info[0], up, o.cu || G], [info[1], low, o.cl || G]].forEach(([i, val, col]) => { if (val) out.push(i.ccw ? wedge(c, i.x, i.e, r, col, typeof val === 'number' ? val + '°' : val, o) : wedge(c, i.e, i.x, r, col, typeof val === 'number' ? val + '°' : val, o)); });
        return out;
      },
      /* 이름 붙은 두 직선의 교점 */
      X: (n1, n2, o = {}) => { const a = g.L(n1, o.n1 || 0), b = g.L(n2, o.n2 || 0), d = [a[1][0] - a[0][0], a[1][1] - a[0][1]]; return lineInter(a[0], dirTo([0, 0], [d[0], d[1]]), b[0], b[1]); },
      /* 두 점 a, b 를 지나는 직선과 이름 붙은 직선의 교점 */
      ext: (a, b, name, o = {}) => { a = g.P(a); b = g.P(b); const ln = g.L(name, o.n || 0); return lineInter(a, dirTo(a, b), ln[0], ln[1]); },
      cen: (label, n) => arcOf(label, n).c,
      lat: (i, j) => g.lat(i, j),
      /* 이름 붙은 직선(가·나…)을 굵게 */
      ln: (name, col, o = {}) => { const q = g.L(name, o.n || 0); return { k: 'p', d: `M${r1(q[0][0])} ${r1(q[0][1])}L${r1(q[1][0])} ${r1(q[1][1])}`, col, w: o.w || penW * 1.4 }; },
      /* 좌표 c 둘레의 타원(○) */
      circ: (c, rx, ry, col) => { rx *= fs; ry = (ry ?? rx / fs) * fs; return { k: 'p', d: `M${r1(c[0] - rx)} ${r1(c[1])}a${r1(rx)} ${r1(ry)} 0 1 0 ${r1(2 * rx)} 0a${r1(rx)} ${r1(ry)} 0 1 0 ${r1(-2 * rx)} 0`, col, w: penW }; },
      xmark: (c, r, col) => { r = (r || .6) * fs; return { k: 'p', d: `M${r1(c[0] - r)} ${r1(c[1] - r)}L${r1(c[0] + r)} ${r1(c[1] + r)}M${r1(c[0] + r)} ${r1(c[1] - r)}L${r1(c[0] - r)} ${r1(c[1] + r)}`, col, w: penW }; },
      /* i 번째 도형의 모든 꼭짓점에 작은 점 */
      corners: (i, col, r) => g.polys[i < 0 ? g.polys.length + i : i].map(q => ({ k: 'c', c: q, r: r || fs * .2, col, fill: .9, w: 0 })),
      polyPts: i => g.polys[i < 0 ? g.polys.length + i : i],
      /* × 와 ○ 표시(글자 위) */
      cross2: (text, col, nth = 0) => {
        const t = g.T(text, nth), r = fs * .55, cx = t.x, cy = t.y - fs * .3;
        return { k: 'p', d: `M${r1(cx - r)} ${r1(cy - r)}L${r1(cx + r)} ${r1(cy + r)}M${r1(cx + r)} ${r1(cy - r)}L${r1(cx - r)} ${r1(cy + r)}`, col, w: penW };
      }
    };
    return k;
  }

  /* 문제은행에 저장된 정답(이 값과 같을 때만 판서를 낸다) */
  const ANS = {
    'p133-practice-1': "50°",
    'p133-practice-2': "(1) ①, ②, ③, ⑥ (2) ①, ③, ④, ⑤, ⑥",
    'p133-practice-3': "15°",
    'p133-practice-4': "122°",
    'p133-practice-5': "34°",
    'p133-practice-6': "11.5cm",
    'p133-practice-7': "① 나, ② 마, ③ 다, ④ 라",
    'p133-practice-8': "16cm",
    'p134-practice-9': "12쌍",
    'p134-practice-10': "58cm",
    'p134-practice-11': "11cm",
    'p134-practice-12': "75°",
    'p134-practice-13': "14cm",
    'p134-practice-14': "3개",
    'p134-practice-15': "13cm",
    'p134-practice-16': "9cm",
    'p135-practice-17': "9cm",
    'p135-practice-18': "12군데",
    'p135-practice-19': "14cm",
    'p135-practice-20': "3cm",
    'p135-practice-21': "그림 참조",
    'p135-practice-22': "2cm",
    'p135-practice-23': "3cm",
    'p135-practice-24': "24cm",
    'p136-practice-25': "㉠ 105°, ㉡ 130°, ㉢ 50°, ㉣ 75°",
    'p136-practice-26': "가와 다",
    'p136-practice-27': "평행한 직선: 가와 다, 크기가 같은 각: ㉠과 ㉢",
    'p136-practice-28': "7개",
    'p136-practice-29': "45°",
    'p136-practice-30': "63°",
    'p136-practice-31': "96°",
    'p136-practice-32': "㉠ 105°, ㉡ 45°",
    'p137-practice-33': "45°",
    'p137-practice-34': "65°",
    'p137-practice-35': "80°",
    'p137-practice-36': "49°",
    'p137-practice-37': "㉠ 110°, ㉡ 70°",
    'p137-practice-38': "50°",
    'p137-practice-39': "24°",
    'p137-practice-40': "75°",
    'p138-practice-41': "20°",
    'p138-practice-42': "60°",
    'p138-practice-43': "125°",
    'p138-practice-44': "14°",
    'p138-practice-45': "54°",
    'p138-practice-46': "92°",
    'p138-practice-47': "105°",
    'p138-practice-48': "360°",
    'p139-practice-49': "65",
    'p139-practice-50': "58°",
    'p139-practice-51': "70°",
    'p139-practice-52': "112°",
    'p139-practice-53': "180°",
    'p139-practice-54': "105°",
    'p139-practice-55': "91°",
    'p139-practice-56': "9°",
    'p140-practice-57': "120°",
    'p140-practice-58': "49°",
    'p140-practice-59': "67°",
    'p140-practice-60': "62°",
    'p140-practice-61': "20°",
    'p140-practice-62': "144°",
    'p140-practice-63': "50°",
    'p140-practice-64': "100°",
    'p141-practice-65': "110°",
    'p141-practice-66': "53°",
    'p141-practice-67': "110°",
    'p141-practice-68': "97°",
    'p141-practice-69': "67°",
    'p141-practice-70': "115°",
    'p141-practice-71': "38°",
    'p141-practice-72': "100°",
    'p142-practice-73': "130°",
    'p142-practice-74': "135°",
    'p142-practice-75': "30°",
    'p142-practice-76': "43°",
    'p142-practice-77': "106°",
    'p142-practice-78': "122°",
    'p142-practice-79': "53°",
    'p142-practice-80': "150°",
    'p143-practice-81': "40°",
    'p143-practice-82': "100°",
    'p143-practice-83': "119°",
    'p143-practice-84': "65°",
    'p143-practice-85': "35°",
    'p143-practice-86': "80°",
    'p143-practice-87': "65°",
    'p143-practice-88': "30°",
    'p144-practice-89': "120°",
    'p144-practice-90': "140°",
    'p144-practice-91': "151°",
    'p144-practice-92': "19°",
    'p144-practice-93': "62°",
    'p144-practice-94': "85°",
    'p144-practice-95': "3°",
    'p144-practice-96': "360°",
    'p145-practice-97': "125°",
    'p145-practice-98': "70°",
    'p145-practice-99': "130°",
    'p145-practice-100': "104°",
    'p145-practice-101': "136°",
    'p145-practice-102': "140°",
    'p145-practice-103': "65°",
    'p145-practice-104': "56°",
    'p146-practice-105': "30°",
    'p146-practice-106': "120cm",
    'p146-practice-107': "변 ㄱㄹ과 변 ㄴㄷ",
    'p146-practice-108': "④",
    'p146-practice-109': "그림 참조",
    'p146-practice-110': "25°",
    'p146-practice-111': "5개",
    'p146-practice-112': "62°",
    'p147-practice-113': "125°",
    'p147-practice-114': "120°",
    'p147-practice-115': "②",
    'p147-practice-116': "23 cm",
    'p147-practice-117': "(1) 5 cm (2) 8 cm (3) 125° (4) 55° (5) 6 cm",
    'p147-practice-118': "28 cm",
    'p147-practice-119': "25°",
    'p148-practice-120': "108°",
    'p148-practice-121': "12 cm, 21 cm",
    'p148-practice-122': "㉠ 45°, ㉡ 25°",
    'p148-practice-123': "10 cm",
    'p148-practice-124': "56 cm",
    'p148-practice-125': "36 cm",
    'p148-practice-126': "130°",
    'p148-practice-127': "나머지 꼭짓점은 3곳입니다(정답 그림 참고).",
    'p149-practice-128': "87°",
    'p149-practice-129': "26 cm",
    'p149-practice-130': "34 cm",
    'p149-practice-131': "65°",
    'p149-practice-132': "7 cm",
    'p149-practice-133': "140°",
    'p149-practice-134': "150°",
    'p149-practice-135': "160°",
    'p150-practice-136': "13 cm",
    'p150-practice-137': "38 cm",
    'p150-practice-138': "20 cm",
    'p150-practice-139': "30°",
    'p150-practice-140': "(1) 20 cm (2) 60° (3) 30°",
    'p150-practice-141': "71 cm",
    'p150-practice-142': "90°",
    'p150-practice-143': "72 cm",
    'p151-practice-144': "52 cm",
    'p151-practice-145': "①, ②",
    'p151-practice-146': "②",
    'p151-practice-147': "768 cm",
    'p151-practice-148': "84 cm",
    'p151-practice-149': "4 cm",
    'p151-practice-150': "48 cm",
    'p151-practice-151': "24°",
    'p152-practice-152': "150°",
    'p152-practice-153': "30°",
    'p152-practice-154': "280 cm",
    'p152-practice-155': "(1) ㉡, ㉢, ㉣ (2) ㉢",
    'p152-practice-156': "75°",
    'p152-practice-157': "30 cm",
    'p152-practice-158': "119°",
    'p152-practice-159': "64°",
    'p153-practice-160': "140°",
    'p153-practice-161': "40 cm",
    'p153-practice-162': "80°",
    'p153-practice-163': "100°",
    'p153-practice-164': "149°",
    'p153-practice-165': "156°",
    'p153-practice-166': "150°",
    'p153-practice-167': "(1) 90° (2) 26 cm (3) 대각선 ㄴㄹ",
    'p154-practice-168': "140°",
    'p154-practice-169': "2 cm",
    'p154-practice-170': "50°",
    'p154-practice-171': "㉢",
    'p154-practice-172': "(1) ㉡, ㉢, ㉣, ㉤ (2) ㉣, ㉤ (3) ㉢, ㉤",
    'p154-practice-173': "70 cm",
    'p154-practice-174': "18 cm",
    'p154-practice-175': "42 cm",
    'p155-practice-176': "40 cm",
    'p155-practice-177': "정사각형 (도형판에 크기가 다른 정사각형 2개를 그립니다.)",
    'p155-practice-178': "56 cm",
    'p155-practice-179': "240 cm",
    'p155-practice-180': "21 cm",
    'p155-practice-181': "45°",
    'p155-practice-182': "사다리꼴, 정사각형, 마름모, 직사각형, 평행사변형 (모두)",
    'p155-practice-183': "45°",
    'p156-practice-184': "138 cm",
    'p156-practice-185': "90°",
    'p156-practice-186': "②, ⑤",
    'p156-practice-187': "23°",
    'p156-practice-188': "72°",
    'p156-practice-189': "3 cm",
    'p156-practice-190': "63 cm",
    'p156-practice-191': "32 cm",
    'p157-practice-192': "12개",
    'p157-practice-193': "15개",
    'p157-practice-194': "8개",
    'p157-practice-195': "13개",
    'p157-practice-196': "45개",
    'p157-practice-197': "36개",
    'p157-practice-198': "30개",
    'p157-practice-199': "33개",
    'p158-practice-200': "117개",
    'p158-practice-201': "39개",
    'p158-practice-202': "24개",
    'p158-practice-203': "18개",
    'p158-practice-204': "41개",
    'p158-practice-205': "25개",
    'p158-practice-206': "126개",
    'p158-practice-207': "29개",
    'p159-practice-208': "12개",
    'p159-practice-209': "11개",
    'p159-practice-210': "25개",
    'p159-practice-211': "11개"
  };
  let CUR = '';
  const isOk = (question, answer) => compact(question?.answer) === compact(answer);
  /* 등록: F('p137-practice-33', k => ({ given, ask, steps })) */
  let CTX = null;
  /* 빈 점판(두 번째 그림): 문제은행 answerVisual 의 좌표를 그대로 써서 지문 아래 판서 전용 그림판에 그린다 */
  const padCtx = () => {
    const KK = root.AdvisorMoveKit;
    if (!KK || !KK.pad || !CTX) return null;
    const t = document.createElement('template'); t.innerHTML = String(CTX.question.answerVisual || '');
    const art = t.content.querySelector('svg'); if (!art) return null;
    const vb = art.getAttribute('viewBox').split(/[ ,]+/).map(Number);
    const base = new Set([...CTX.prompt.querySelectorAll('svg:not([data-movekit-pad])')].flatMap(sv => [...sv.children].map(e => e.outerHTML)));
    const pad = KK.pad(CTX.prompt, vb[2], vb[3]);
    const w0 = CTX.prompt.querySelector('svg:not([data-movekit-pad])')?.getBoundingClientRect().width || 0;
    pad.style.width = `min(${Math.round(Math.min(Math.max(vb[2] * 1.4, 380), w0 > 0 ? w0 : 440, 440))}px,100%)`;
    const on = KK.targets(CTX.prompt, [pad])(pad);
    const mp = (x, y) => [Math.round((x - vb[0]) * 100) / 100, Math.round((y - vb[1]) * 100) / 100];
    const nums = d => (String(d || '').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
    const pts = a => { const o = []; for (let i = 0; i + 1 < a.length; i += 2) o.push(mp(a[i], a[i + 1])); return o; };
    const dOf = (q, close) => q.map((c, i) => (i ? 'L' : 'M') + c[0] + ' ' + c[1]).join('') + (close ? 'Z' : '');
    const conv = (node, col, wMul = 1) => {
      const tag = node.tagName.toLowerCase(), g = a => node.getAttribute(a);
      const fill = g('fill'), filled = fill && fill !== 'none', w = (parseFloat(g('stroke-width')) || 1.6) * wMul;
      if (tag === 'circle') return [KK.circle(on, mp(+g('cx'), +g('cy')), +g('r'), col, filled ? { fill: 1, w: 0 } : { fill: 0, w })];
      if (tag === 'line') return [KK.line(on, mp(+g('x1'), +g('y1')), mp(+g('x2'), +g('y2')), col, w)];
      if (tag === 'rect') { const x = +g('x'), y = +g('y'), ww = +g('width'), hh = +g('height'); return [KK.path(on, dOf([mp(x, y), mp(x + ww, y), mp(x + ww, y + hh), mp(x, y + hh)], true), col, { fill: 0, w })]; }
      if (tag === 'path' || tag === 'polygon' || tag === 'polyline') { const q = pts(nums(tag === 'path' ? g('d') : g('points'))); return q.length >= 2 ? [KK.path(on, dOf(q, tag === 'polygon' || /Z\s*$/i.test(g('d') || '')), col, { fill: 0, w })] : []; }
      return [];
    };
    const kids = [...art.children].filter(e => e.tagName.toLowerCase() !== 'text');
    const baseNodes = kids.filter(e => base.has(e.outerHTML)), added = kids.filter(e => !base.has(e.outerHTML));
    const xs = [...new Set(kids.filter(e => e.tagName === 'circle').map(e => Math.round(+e.getAttribute('cx') * 10) / 10))].sort((a, b) => a - b);
    const ys = [...new Set(kids.filter(e => e.tagName === 'circle').map(e => Math.round(+e.getAttribute('cy') * 10) / 10))].sort((a, b) => a - b);
    return { KK, on, mp, conv, added, grid: col => baseNodes.flatMap(e => conv(e, col)), lat: (i, j) => mp(xs[i], ys[j]), cell: xs.length > 1 ? xs[1] - xs[0] : 20 };
  };
  const F = (suffix, build) => {
    ORIG[`4-2i-u4-${suffix}`] = ({ question, prompt }) => {
      const svg = prompt?.querySelector('svg');
      if (!svg || !isOk(question, ANS[suffix])) return null;
      CUR = suffix; CTX = { question, prompt };
      const g = geo(svg), k = kitOf(g);
      const spec = build(k, g);
      if (!spec) return null;
      return { answerStep: { ops: [], hl: [] }, ...spec };
    };
  };
  const S = (say, eq, ops, hl, note) => st(say, eq, flat(ops), hl, note);

  /* ====== 133쪽 ====== */
  F('p133-practice-1', k => ({
    given: ['선분 ㄷㅁ ⊥ 선분 ㄴㅁ', '40°'], ask: '각 ㄱㅁㄴ의 크기',
    steps: [
      S('수선이면 두 선이 이루는 각은 직각이에요.', '각 ㄴㅁㄷ = 90°', [k.w('ㅁ', 40, 130, G, '90°')], ['수선']),
      S('직선 ㄱㄹ 위의 각은 모두 합해 180°예요.', '각 ㄱㅁㄴ + 90° + 40° = 180°', [k.by('40°', B)]),
      S('180°에서 90°와 40°를 빼요.', '각 ㄱㅁㄴ = 180° − 90° − 40° = 50°', [k.by('', R, '50°')])
    ]
  }));

  F('p133-practice-2', k => ({
    given: ['①~⑥ 알파벳'], ask: '평행한 직선이 있는 글자, 수직으로 만나는 글자',
    steps: [
      S('(1) 평행한 직선이 있는 글자는 ○, 없는 글자는 ×로 표시해요.', '평행선이 있는 글자 = ①, ②, ③, ⑥', [['①', '②', '③', '⑥'].map(t => k.ring(t, B)), ['④', '⑤'].map(t => k.cross2(t, R))]),
      S('(2) 직각으로 만나는 곳이 있는 글자를 찾아요. Z는 비스듬해서 ×예요.', '수직으로 만나는 글자 = ①, ③, ④, ⑤, ⑥', [['①', '③', '④', '⑤', '⑥'].map(t => k.ring(t, G, 0, 1.5)), k.cross2('②', R)])
    ]
  }));

  F('p133-practice-3', k => ({
    given: ['선분 ㄷㅂ ⊥ 선분 ㄹㅂ', '30°', '45°'], ask: '각 ㅁㅂㄴ의 크기',
    steps: [
      S('수선이므로 각 ㄷㅂㄹ은 직각이에요.', '각 ㄷㅂㄹ = 90°', [k.by('30°', B), k.by('45°', B), k.w('ㅂ', 60, 151, G, '90°')], ['수선']),
      S('직선 ㄱㄴ 위의 네 각을 모두 더하면 180°예요.', '30° + 90° + 45° + 각 ㅁㅂㄴ = 180°'),
      S('180°에서 세 각을 빼요.', '각 ㅁㅂㄴ = 180° − 30° − 90° − 45° = 15°', [k.by('', R, '15°')])
    ]
  }));

  F('p133-practice-4', k => ({
    given: ['선분 ㄱㅇ ⊥ 선분 ㅇㄷ', '선분 ㄴㅇ ⊥ 선분 ㅇㄹ', '58°'], ask: '각 ㄱㅇㄹ의 크기',
    steps: [
      S('선분 ㄴㅇ ⊥ ㅇㄹ이므로 각 ㄴㅇㄹ은 90°예요. 58°를 빼면 각 ㄷㅇㄹ이에요.', '각 ㄷㅇㄹ = 90° − 58° = 32°', [k.by('58°', B), k.w('ㅇ', 0, 32, G, '32°')], ['58°']),
      S('선분 ㄱㅇ ⊥ ㅇㄷ이므로 각 ㄱㅇㄷ은 90°예요.', '각 ㄱㅇㄷ = 90°', [k.w('ㅇ', 32, 122, G, '90°', { r: 7 })]),
      S('각 ㄱㅇㄷ과 각 ㄷㅇㄹ을 더해요.', '각 ㄱㅇㄹ = 90° + 32° = 122°', [k.by('', R, '122°', { lr: 17 })])
    ]
  }));

  F('p133-practice-5', k => ({
    given: ['직선 ㄱㄴ ⊥ 직선 ㄷㄹ', '62°'], ask: '각 ㄷㅇㅁ과 각 ㅁㅇㄴ의 크기의 차',
    steps: [
      S('직각에서 62°를 빼면 각 ㅂㅇㄹ이에요.', '각 ㅂㅇㄹ = 90° − 62° = 28°', [k.by('62°', B), k.w('ㅇ', 0, 28, G, '28°')], ['62°']),
      S('각 ㄷㅇㅁ은 각 ㅂㅇㄹ과 맞꼭지각이에요.', '각 ㄷㅇㅁ = 각 ㅂㅇㄹ = 28°', [k.w('ㅇ', 180, 208, G, '28°')]),
      S('각 ㅁㅇㄴ은 각 ㄱㅇㅂ과 맞꼭지각이에요.', '각 ㅁㅇㄴ = 각 ㄱㅇㅂ = 62°', [k.opp('62°', G, '62°')]),
      S('두 각의 차를 구해요.', '두 각의 차 = 62° − 28° = 34°', [k.w('ㅇ', 180, 208, R, '28°'), k.opp('62°', R, '62°')])
    ]
  }));

  F('p133-practice-6', k => ({
    given: ['5cm', '6.5cm'], ask: '평행선 사이의 거리',
    steps: [
      S('평행선에 수직인 선분을 찾아요. 가로 선분이 거리를 이루어요.', '수직 선분 = 5cm, 6.5cm', [k.ring('5cm', B), k.ring('6.5cm', B)]),
      S('가로 방향 선분의 길이를 더해요.', '평행선 사이의 거리 = 5 + 6.5 = 11.5cm', [k.ring('5cm', R), k.ring('6.5cm', R)])
    ]
  }));

  F('p133-practice-7', k => ({
    given: ['설명 ㄱ~ㄹ'], ask: '번호에 알맞은 직선',
    steps: [
      S('ㄴ에서 가와 만나지 않는 직선은 가와 평행한 ①이에요.', '평행한 직선 = 나(①)', [k.beside('①', 1.3, 0, '나', B)], ['ㄴ']),
      S('ㄱ에서 직선 나(①)에 수직인 직선은 ④예요.', '나에 수직인 직선 = 라(④)', [k.beside('④', 1.3, 0, '라', G)], ['ㄱ']),
      S('ㄷ에서 서로 수직인 두 직선은 ②와 ③이에요. ㄹ에서 나(①)와 50°를 이루는 것이 마예요.', 'ㄷ에서 서로 수직인 두 직선 ②, ③ = 마, 다', [k.beside('②', -1.3, 0, '마', G), k.beside('③', 1.3, 0, '다', G)], ['ㄷ', 'ㄹ'])
    ]
  }));

  F('p133-practice-8', k => ({
    given: ['12cm', '4cm'], ask: '가와 다 사이의 거리',
    steps: [
      S('가와 나 사이의 거리는 가에 수직인 선분의 길이예요.', '가~나 거리 = 12cm', [k.ring('12cm', B), k.beside('12cm', 0, 1.1, '가~나', B)]),
      S('나와 다 사이의 거리는 나에 수직인 선분의 길이예요.', '나~다 거리 = 4cm', [k.ring('4cm', G), k.beside('4cm', 0, 1.1, '나~다', G)]),
      S('두 거리를 더해요.', '가~다 거리 = 12 + 4 = 16cm', [k.ring('12cm', R), k.ring('4cm', R)])
    ]
  }));

  F('p134-practice-9', k => ({
    given: ['꼭짓점이 모두 직각'], ask: '평행선의 쌍의 수',
    steps: [
      S('가로 방향 변 4개를 찾아요.', '가로 변 = ㄱㅇ, ㅅㅂ, ㅁㄹ, ㄴㄷ = 4개', [k.seg('ㄱ', 'ㅇ', B), k.seg('ㅅ', 'ㅂ', B), k.seg('ㅁ', 'ㄹ', B), k.seg('ㄴ', 'ㄷ', B)]),
      S('가로 변끼리 평행해요.', '가로 변의 쌍 = 3 + 2 + 1 = 6쌍', []),
      S('세로 방향 변 4개를 찾아요.', '세로 변 = ㄱㄴ, ㅇㅅ, ㅂㅁ, ㄹㄷ = 4개', [k.seg('ㄱ', 'ㄴ', G), k.seg('ㅇ', 'ㅅ', G), k.seg('ㅂ', 'ㅁ', G), k.seg('ㄹ', 'ㄷ', G)]),
      S('세로 변의 쌍과 합해요.', '평행선의 쌍 = 6 + 6 = 12쌍', [])
    ]
  }));

  F('p134-practice-10', k => ({
    given: ['4cm', '10cm'], ask: '가장 먼 평행선 사이의 거리',
    steps: [
      S('짧은 변이 10cm예요. 긴 변은 짧은 변보다 4cm 길어요.', '긴 변 = 10 + 4 = 14cm', [k.ring('10cm', B), k.ring('4cm', B)]),
      S('가장 먼 평행선은 맨 왼쪽 변과 맨 오른쪽 변이에요. 그 사이에 짧은 변 3개, 긴 변 2개가 있어요.', '거리 = 10×3 + 14×2', [k.beside('10cm', 0, 1.2, '짧은 변 3개', G)]),
      S('모두 더해요.', '가장 먼 평행선 사이 거리 = 30 + 28 = 58cm', [k.ring('10cm', R)])
    ]
  }));

  F('p134-practice-11', k => ({
    given: ['5cm', '8cm', '겹친 부분 2cm'], ask: '변 ㄱㄴ과 변 ㅇㅅ 사이의 거리',
    steps: [
      S('두 직사각형의 가로 길이를 더해요.', '가로의 합 = 5 + 8 = 13cm', [k.ring('5cm', B, 0), k.ring('8cm', B)]),
      S('겹친 부분의 가로를 빼요.', '겹친 가로 = 2cm', [k.ring('2cm', G)]),
      S('13cm에서 2cm를 빼요.', '거리 = 5 + 8 − 2 = 11cm', [k.ring('2cm', R)])
    ]
  }));

  F('p134-practice-12', k => ({
    given: ['선분 ㄱㄴ ⊥ 선분 ㄷㄹ', '6개의 같은 각'], ask: '각 ㄷㄹㅈ의 크기',
    steps: [
      S('수선이므로 각 ㄷㄹㄴ은 직각이에요.', '각 ㄷㄹㄴ = 90°', [k.w('ㄹ', 0, 90, B, '90°')], ['수선']),
      S('90°를 같은 6개로 나눠요.', '한 각 = 90° ÷ 6 = 15°', [k.w('ㄹ', 75, 90, G, '15°', { r: 20 })]),
      S('각 ㄷㄹㅈ은 5개의 각을 합친 거예요.', '각 ㄷㄹㅈ = 15° × 5 = 75°', [k.w('ㄹ', 15, 90, R, '75°', { r: 28 })])
    ]
  }));

  F('p134-practice-13', k => ({
    given: ['7cm', '45°'], ask: '가와 다 사이의 거리',
    steps: [
      S('가에서 나로 내려온 선분이 이루는 각이 45°인 직각삼각형이에요.', '직각이등변삼각형의 두 변 = 길이가 같음', [k.by('45°', B)]),
      S('세로 변이 7cm이므로 가~나 거리도 7cm예요.', '가~나 거리 = 7cm', [k.ring('7cm', G)]),
      S('가·나·다는 같은 간격이에요. 간격이 2번 있어요.', '가~다 거리 = 7 × 2 = 14cm', [k.ring('7cm', R)])
    ]
  }));

  F('p134-practice-14', k => ({
    given: ['ㄱ ㄴ ㄷ ㄹ ㅅ ㅈ ㅋ'], ask: '평행선을 가진 자음의 수',
    steps: [
      S('ㄷ, ㄹ, ㅋ은 가로 선이 두 개 이상 있어서 서로 평행해요.', '평행선이 있는 글자 = ㄷ, ㄹ, ㅋ', [[401, 428, 508].map(x => k.circ([x, 281], .6, .85, B))]),
      S('ㄱ, ㄴ, ㅅ, ㅈ에는 평행한 선이 없어요.', '평행선이 없는 글자 = ㄱ, ㄴ, ㅅ, ㅈ', [[345, 369, 457, 480].map(x => k.xmark([x, 281], .5, R))]),
      S('평행선이 있는 글자를 세요.', '평행선이 있는 글자의 수 = 3개', [[401, 428, 508].map(x => k.circ([x, 281], .6, .85, R))])
    ]
  }));

  F('p134-practice-15', k => ({
    given: ['13cm', '13cm', '60°'], ask: '평행선 ㄱㅁ과 ㄷㄹ 사이의 거리',
    steps: [
      S('삼각형 ㄱㄴㄷ은 두 변이 13cm로 같고 끼인각이 60°예요.', '나머지 두 각 = (180° − 60°) ÷ 2 = 60°', [k.ring('13cm', B, 0), k.ring('13cm', B, 1), k.by('60°', B)]),
      S('세 각이 모두 60°이므로 정삼각형이에요.', '선분 ㄱㄷ = 13cm', [k.seg('ㄱ', 'ㄷ', G)]),
      S('선분 ㄱㄷ이 두 평행선에 수직이에요.', '평행선 사이의 거리 = 선분 ㄱㄷ = 13cm', [k.seg('ㄱ', 'ㄷ', R)])
    ]
  }));

  F('p134-practice-16', k => ({
    given: ['선분 ㄹㄷ ⊥ 선분 ㄴㄷ', '9cm', '45°'], ask: '평행선 ㄱㄹ과 ㄴㄷ 사이의 거리',
    steps: [
      S('선분 ㄹㄷ이 두 평행선에 수직이에요.', '평행선 사이의 거리 = 선분 ㄹㄷ', [k.seg('ㄹ', 'ㄷ', B)]),
      S('삼각형 ㄴㄷㄹ은 직각삼각형이고 한 각이 45°예요.', '각 ㄴㄹㄷ = 180° − 90° − 45° = 45°', [k.by('45°', B)]),
      S('두 각이 같아서 두 변도 같아요.', '선분 ㄹㄷ = 선분 ㄴㄷ = 9cm', [k.ring('9cm', R), k.seg('ㄹ', 'ㄷ', R)])
    ]
  }));

  F('p135-practice-17', k => ({
    given: ['가~나 8cm', '가~다 17cm'], ask: '나와 다 사이의 거리',
    steps: [
      S('가와 나 사이의 거리를 써요.', '가~나 = 8cm', [k.xy([128, 168], 0, 0, '8cm', B)]),
      S('가와 다 사이의 거리를 써요. 나는 가와 다 사이에 있어요.', '가~다 = 17cm', [k.xy([172, 192], 0, 0, '17cm', G)]),
      S('가~다에서 가~나를 빼요.', '나~다 = 17 − 8 = 9cm', [k.xy([190, 168], 0, 0, '9cm', R)])
    ]
  }));

  F('p135-practice-18', k => ({
    given: ['바깥쪽 도형', '안쪽 정사각형'], ask: '서로 수직인 곳의 수',
    steps: [
      S('바깥쪽 도형의 꼭짓점은 8개이고, 모두 가로·세로로 만나요.', '바깥쪽 = 8곳', [k.corners(0, B)]),
      S('안쪽 정사각형도 네 꼭짓점에서 수직으로 만나요.', '안쪽 = 4곳', [k.corners(-1, G)]),
      S('두 수를 더해요.', '수직인 곳 = 8 + 4 = 12군데', [k.corners(0, R), k.corners(-1, R)])
    ]
  }));


  F('p135-practice-19', k => ({
    given: ['8cm', '6cm'], ask: '직선 가와 다 사이의 거리',
    steps: [
      S('가와 나 사이의 거리는 가에 수직인 선분의 길이예요.', '가~나 거리 = 8cm', [k.ring('8cm', B, 1)]),
      S('나와 다 사이의 거리는 나에 수직인 선분의 길이예요.', '나~다 거리 = 6cm', [k.ring('6cm', G, 0)]),
      S('두 거리를 더해요.', '가~다 거리 = 8 + 6 = 14cm', [k.ring('8cm', R, 1), k.ring('6cm', R, 0)])
    ]
  }));

  F('p135-practice-20', k => ({
    given: ['7cm', '5cm', '3cm', '6cm', '4cm'], ask: '평행선 사이의 거리',
    steps: [
      S('평행선 사이의 거리는 한 직선에 수직으로 그은 선분이에요. 비스듬한 선분은 아니에요.', '비스듬한 선분 = 7cm, 5cm, 6cm, 4cm (×)', [['7cm', '5cm', '6cm', '4cm'].map(t => k.cross2(t, R))]),
      S('직각 표시가 있는 선분을 찾아요.', '직각 표시가 있는 선분 = 3cm', [k.ring('3cm', G)]),
      S('수직인 선분의 길이가 평행선 사이의 거리예요.', '평행선 사이의 거리 = 3cm', [k.ring('3cm', R)])
    ]
  }));

  F('p135-practice-21', k => {
    const P = padCtx(); if (!P) return null;
    const [par, perp] = P.added;
    return {
      given: ['기준 선분: 오른쪽 2칸, 아래 3칸'], ask: '평행한 직선, 수직인 직선 그리기',
      steps: [
        S('주어진 점판을 아래 빈 점판에 그대로 옮겨 그려요. 가운데 비스듬한 선분이 기준이에요.', '기준 선분 = 오른쪽 2칸, 아래 3칸', [P.grid('#3a3a3a')]),
        S('평행한 직선은 기준 선분과 같은 방향으로 오른쪽 2칸, 아래 3칸 가도록 그어요.', '평행한 직선 = 오른쪽 2칸, 아래 3칸', [P.conv(par, G)]),
        S('수직인 직선은 왼쪽으로 3칸 가면서 아래로 2칸 가도록 그어요.', '수직인 직선 = 왼쪽 3칸, 아래 2칸', [P.conv(perp, R)])
      ]
    };
  });

  F('p135-practice-22', k => ({
    given: ['20cm', '9cm', '6cm', '3cm'], ask: '변 ㅇㅅ의 길이',
    steps: [
      S('변 ㄱㄴ(20cm)은 두 평행선 사이의 거리이고, 세로 방향 변 4개를 이어 붙인 길이와 같아요.', '변 ㄱㄴ = 20cm (평행선 사이 거리)', [k.ring('20cm', B)]),
      S('알고 있는 세로 변의 길이를 찾아요.', '알고 있는 세로 변 = 9cm, 6cm, 3cm', [k.ring('9cm', G), k.ring('6cm', G, 0), k.ring('3cm', G)]),
      S('20cm에서 알고 있는 길이를 빼요.', '변 ㅇㅅ = 20 − 9 − 6 − 3 = 2(cm)', [k.at('ㅇ', 1.2, 1.4, '2cm', R)])
    ]
  }));

  F('p135-practice-23', k => ({
    given: ['가∥아 선분들', '나∥바 선분들'], ask: '두 평행선 사이의 거리의 차',
    steps: [
      S('가와 라는 모두 아에 수직이라 평행해요. 아 위의 길이를 더해요.', '가~라 거리 = 9 + 2 + 9 = 20cm', [k.ring('9cm', B, 0), k.ring('2cm', B), k.ring('9cm', B, 1)]),
      S('나와 마는 모두 바에 수직이라 평행해요. 바 위의 길이를 더해요.', '나~마 거리 = 11 + 6 = 17cm', [k.ring('11cm', G), k.ring('6cm', G, 0)]),
      S('두 거리의 차를 구해요.', '거리의 차 = 20 − 17 = 3cm', [k.ring('9cm', R, 0), k.ring('11cm', R)])
    ]
  }));

  F('p135-practice-24', k => ({
    given: ['8cm', '6cm', '4cm', '6cm'], ask: '평행선 사이의 거리',
    steps: [
      S('변 ㄱㄴ과 변 ㄹㄷ에 수직인 선분은 가로 방향 선분이에요.', '가로 선분 = 8cm, 6cm, 4cm, 6cm', [k.ring('8cm', B), k.ring('6cm', B, 0), k.ring('4cm', B), k.ring('6cm', B, 1)]),
      S('가로 방향 선분의 길이를 모두 더해요.', '평행선 사이의 거리 = 8 + 6 + 4 + 6 = 24cm', [k.ring('8cm', R), k.ring('6cm', R, 0), k.ring('4cm', R), k.ring('6cm', R, 1)])
    ]
  }));

  /* ====== 136쪽 ====== */
  F('p136-practice-25', k => ({
    given: ['가∥나', '105°', '130°'], ask: '㉠, ㉡, ㉢, ㉣의 크기',
    steps: [
      S('㉠은 105°인 각과 맞꼭지각이에요.', '㉠ = 105°', [k.by('105°', B), k.by('㉠', R, '105°')], ['㉠']),
      S('㉡은 130°인 각과 같은 위치의 각(동위각)이에요.', '㉡ = 130°', [k.by('130°', B), k.by('㉡', R, '130°')], ['㉡']),
      S('㉢은 130°인 각과 한 직선 위의 각이에요.', '㉢ = 180° − 130° = 50°', [k.by('㉢', R, '50°')], ['㉢']),
      S('㉣은 105°인 각과 같은 위치의 각이고, 한 직선 위의 각이에요.', '㉣ = 180° − 105° = 75°', [k.by('㉣', R, '75°')], ['㉣'])
    ]
  }));

  F('p136-practice-26', k => ({
    given: ['50°', '110°', '100°', '130°'], ask: '평행한 두 직선',
    steps: [
      S('가와 만나서 생긴 50°인 각과 한 직선 위에서 더해 180°가 되는 각을 구해요.', '50°와 한 직선 위의 각 = 180° − 50° = 130°', [k.by('50°', B, '50°', { n: [269, 306] }), k.comp('50°', G, '130°', { n: [269, 306] })]),
      S('다와 만나는 곳에도 130°인 각이 표시되어 있어요. 같은 위치의 각이 130°로 같아요.', '동위각 = 130° = 130°', [k.by('130°', B, '130°')]),
      S('동위각의 크기가 같으므로 가와 다는 평행해요.', '평행한 두 직선 = 가와 다', [k.ln('가', R), k.ln('다', R)])
    ]
  }));

  F('p136-practice-27', k => ({
    given: ['62°', '64°', '118°'], ask: '평행한 직선, 크기가 같은 각',
    steps: [
      S('가의 62°와 다의 118°를 비교해요. 118°와 한 직선 위의 각을 구해요.', '다의 한 직선 위의 각 = 180° − 118° = 62°', [k.by('62°', B), k.by('118°', B), k.w(k.cen('118°'), 0, 62, G, '62°')]),
      S('62°와 62°로 같은 위치의 각(동위각)이 같아요.', '가와 다 = 평행 (동위각 62° = 62°)', [k.ln('가', R), k.ln('다', R)]),
      S('나는 62°와 64°로 같지 않아요.', '가와 나 = 평행 아님 (동위각 62° ≠ 64°)', [k.by('64°', R), k.cross2('64°', R)]),
      S('평행한 직선 가와 다에서 같은 위치의 각 ㉠과 ㉢은 같아요.', '㉠ = ㉢', [k.by('㉠', G, '㉠'), k.by('㉢', G, '㉢')])
    ]
  }));

  F('p136-practice-28', k => {
    const v1 = k.V(221, 670), v2 = k.V(264.7, 670), v3 = k.V(214, 701), v4 = k.V(257.3, 701), a = k.g.A('㉠'), r = a.r + k.fs * .3;
    const two = (v, col, lab) => [k.w(v, a.start, a.start + a.span, col, lab, { r }), k.w(v, a.start + 180, a.start + 180 + a.span, col, lab, { r })];
    return {
      given: ['가∥나', '다∥라'], ask: '㉠과 크기가 같은 각의 수',
      steps: [
        S('㉠이 있는 교점에서 ㉠과 맞꼭지각은 크기가 같아요.', '㉠과 같은 각 = 맞꼭지각 1개', [k.by('㉠', R, '㉠'), k.w(v4, a.start + 180, a.start + 180 + a.span, G, '㉠', { r })]),
        S('같은 직선 라의 위쪽 교점에서는 ㉠과 동위각이 있어요. 동위각의 맞꼭지각도 같아요.', '이 교점에서 같은 각 = 2개', two(v2, G)),
        S('직선 다의 두 교점에서도 같은 방법으로 찾아요.', '두 교점에서 같은 각 = 2 + 2 = 4개', [two(v3, AM), two(v1, AM)]),
        S('모두 더해요.', '㉠과 크기가 같은 각 = 1 + 2 + 4 = 7개', [])
      ]
    };
  });

  F('p136-practice-29', k => ({
    given: ['가∥나', '다⊥라', '45°'], ask: '㉠의 크기',
    steps: [
      S('직선 가, 다, 라로 삼각형이 만들어져요. 다와 가가 이루는 각은 45°예요.', '삼각형의 한 각 = 45°', [k.by('45°', B)]),
      S('다와 라가 수직이므로 다른 한 각은 직각이에요.', '삼각형의 한 각 = 90°', [k.sq(k.V(456, 206), [435, 188], [476.6, 188], G)]),
      S('삼각형의 세 각의 합은 180°예요.', '남은 한 각 = 180° − 90° − 45° = 45°', [k.w(k.V(476.6, 188), 180, 226, G, '45°')]),
      S('㉠은 이 각과 같은 위치의 각(동위각)이에요.', '㉠ = 45°', [k.by('㉠', R, '45°')])
    ]
  }));

  F('p136-practice-30', k => ({
    given: ['가∥변 ㄱㄷ', '나∥변 ㄱㄴ', '가⊥나', '27°'], ask: '각 ㄱㄷㄴ의 크기',
    steps: [
      S('가와 나가 수직이고 가∥ㄱㄷ, 나∥ㄱㄴ이므로 변 ㄱㄴ과 변 ㄱㄷ도 수직이에요.', '각 ㄴㄱㄷ = 90°', [k.sq('ㄱ', 'ㄴ', 'ㄷ', G, k.fs * .8)]),
      S('27°는 가와 변 ㄴㄷ이 이루는 각이에요. 변 ㄱㄷ에 평행하므로 각 ㄱㄷㄴ과 크기가 같은 쪽의 각이에요.', '각 ㄱㄴㄷ = 가와 변 ㄴㄷ이 이루는 각 = 27°', [k.by('27°', B)]),
      S('삼각형의 세 각의 합은 180°예요. 각 ㄱㄴㄷ은 27°예요.', '각 ㄱㄷㄴ = 180° − 90° − 27° = 63°', [k.by('', R, '63°')])
    ]
  }));

  F('p136-practice-31', k => {
    const a = k.g.A('㉠');
    return {
      given: ['가∥변 ㄴㄷ', '나∥변 ㄱㄷ', '36°', '132°'], ask: '㉠의 크기',
      steps: [
        S('나와 변 ㄱㄷ이 평행해요. 132°와 같은 위치의 각이 ㉠이 있는 곳에도 있어요.', '동위각 = 132°', [k.by('132°', B), k.corr('132°', a.c, G, '132°')]),
        S('가와 변 ㄴㄷ이 평행해요. 36°와 같은 위치의 각이 같은 곳에도 있어요.', '동위각 = 36°', [k.by('36°', B), k.corr('36°', a.c, G, '36°')]),
        S('큰 각에서 작은 각을 빼면 ㉠이에요.', '㉠ = 132° − 36° = 96°', [k.by('㉠', R, '96°')])
      ]
    };
  });

  F('p136-practice-32', k => ({
    given: ['평행선 여러 개', '45°', '30°'], ask: '㉠과 ㉡의 크기',
    steps: [
      S('㉡은 45° 방향의 평행선과 밑변이 이루는 각이에요. 평행선과 만나서 생긴 같은 위치의 각이므로 크기가 같아요.', '㉡ = 45°', [k.by('45°', B, '45°'), k.by('㉡', R, '45°')], ['㉡']),
      S('㉠이 있는 삼각형은 밑변과 만나는 두 각이 45°와 30°예요.', '두 각 = 45°, 30°', [k.by('㉡', G, '45°'), k.by('30°', G, '30°')]),
      S('삼각형의 세 각의 합은 180°예요.', '㉠ = 180° − 45° − 30° = 105°', [k.by('㉠', R, '105°')], ['㉠'])
    ]
  }));

  /* ====== 137쪽 ====== */
  F('p137-practice-33', k => {
    const top = k.cross('70°', 'end', '가');
    return {
    given: ['70°', '115°'], ask: '㉠의 크기',
    steps: [
      S('가와 나가 평행해요. 70°의 동위각을 가에서 찾아요.', '70°의 동위각 = 70°', [k.by('70°', B), k.corr('70°', top, G, '70°')], ['70°']),
      S('115°와 한 직선 위의 각이 삼각형의 안쪽 각이에요.', '삼각형 오른쪽 아래 각 = 180° − 115° = 65°', [k.by('115°', B), k.comp('115°', G, '65°')], ['115°']),
      S('삼각형의 세 각의 합은 180°예요.', '㉠ = 180° − 70° − 65° = 45°', [k.by('㉠', R, '45°')], ['㉠'])
    ]
  }; });

  F('p137-practice-34', k => {
    const c2 = k.cross('105°', 'end', '나'), L = k.cen('140°');
    return {
      given: ['가∥나', '105°', '140°'], ask: '㉠의 크기',
      steps: [
        S('가와 나가 평행해요. 105°의 동위각을 나에서 찾아요.', '동위각 = 105°', [k.by('105°', B), k.corr('105°', c2, G, '105°')], ['105°']),
        S('삼각형의 안쪽 각은 105°와 한 직선 위의 각이에요.', '삼각형의 안쪽 각 = 180° − 105° = 75°', [k.w(c2, 105, 180, G, '75°')]),
        S('140°와 한 직선 위의 각이 삼각형의 다른 안쪽 각이에요.', '삼각형의 다른 안쪽 각 = 180° − 140° = 40°', [k.by('140°', B), k.w(L, 0, 39, G, '40°')], ['140°']),
        S('삼각형의 세 각의 합은 180°예요.', '㉠ = 180° − 75° − 40° = 65°', [k.by('㉠', R, '65°')], ['㉠'])
      ]
    };
  });

  F('p137-practice-35', k => {
    const v1 = k.cross('45°', 'start', '가'), v2 = k.cross('45°', 'start', '나');
    return {
      given: ['가∥나', '45°', '35°'], ask: '㉠의 크기',
      steps: [
        S('꼭대기에서 작은 삼각형을 봐요. 두 각이 45°, 35°예요.', '작은 삼각형의 두 각 = 45°, 35°', [k.by('45°', B), k.by('35°', B)], ['45°', '35°']),
        S('삼각형의 세 각의 합은 180°예요. 남은 각은 가와 왼쪽 변이 이루는 각이에요.', '남은 각 = 180° − 45° − 35° = 100°', [k.w(v1, 0, 100, G, '100°')]),
        S('가와 나가 평행하므로 나에서도 같은 위치의 각이 100°예요.', '동위각 = 100°', [k.w(v2, 0, 100, G, '100°')]),
        S('㉠은 이 각과 한 직선 위의 각이에요.', '㉠ = 180° − 100° = 80°', [k.by('㉠', R, '80°')], ['㉠'])
      ]
    };
  });

  F('p137-practice-36', k => {
    const c1 = k.cen('58°'), c3 = k.cen('73°');
    return {
      given: ['가∥나', '58°', '73°'], ask: '㉠의 크기',
      steps: [
        S('가와 나는 세로 방향의 평행선이고 가로선은 가에 수직이에요. 왼쪽 직선이 가로선과 이루는 각을 구해요.', '왼쪽 직선과 가로선 = 90° − 58° = 32°', [k.by('58°', B), k.helpAt(c1, AM), k.w(c1, 328, 360, G, '32°')], ['58°']),
        S('오른쪽 직선이 가로선과 이루는 각을 구해요.', '오른쪽 직선과 가로선 = 90° − 73° = 17°', [k.by('73°', B), k.helpAt(c3, AM), k.w(c3, 180, 197, G, '17°')], ['73°']),
        S('㉠은 이 두 각의 합이에요.', '㉠ = 32° + 17° = 49°', [k.by('㉠', R, '49°')], ['㉠'])
      ]
    };
  });

  F('p137-practice-37', k => ({
    given: ['가∥나', '㉠ − ㉡ = 40°'], ask: '㉠과 ㉡의 크기',
    steps: [
      S('평행한 두 직선과 한 직선이 만나서 생긴 같은 쪽의 안쪽 각의 합은 180°예요.', '㉠ + ㉡ = 180°', [k.by('㉠', B), k.by('㉡', B)], ['㉠', '㉡']),
      S('㉠이 ㉡보다 40° 커요. 합과 차로 ㉠을 구해요.', '㉠ = (180° + 40°) ÷ 2 = 110°', [k.by('㉠', R, '110°')], ['㉠']),
      S('㉡은 180°에서 ㉠을 빼요.', '㉡ = 180° − 110° = 70°', [k.by('㉡', R, '70°')], ['㉡'])
    ]
  }));

  F('p137-practice-38', k => {
    const L = k.cross('70°', 'end', '나');
    return {
      given: ['가∥나', '70°', '120°'], ask: '㉠의 크기',
      steps: [
        S('가와 나가 평행해요. 70°의 엇각을 나에서 찾아요.', '삼각형의 한 각 = 70°', [k.by('70°', B), k.alt('70°', L, G, '70°')], ['70°']),
        S('120°와 한 직선 위의 각이 삼각형의 다른 각이에요.', '삼각형의 다른 각 = 180° − 120° = 60°', [k.by('120°', B), k.comp('120°', G, '60°')], ['120°']),
        S('삼각형의 세 각의 합은 180°예요.', '㉠ = 180° − 70° − 60° = 50°', [k.by('㉠', R, '50°')], ['㉠'])
      ]
    };
  });

  F('p137-practice-39', k => {
    const v1 = k.X('다', '가'), v2 = k.X('다', '나'), v3 = k.X('다', '마'), v4 = k.X('마', '나');
    return {
      given: ['가∥나', '다∥라', '다⊥마', '66°'], ask: '㉠의 크기',
      steps: [
        S('다와 라가 평행해요. 66°의 동위각을 다와 가가 만나는 곳에서 찾아요.', '동위각 = 66°', [k.by('66°', B), k.corr('66°', v1, G, '66°')], ['66°']),
        S('가와 나가 평행하므로 다와 나가 만나는 곳에서도 66°예요.', '동위각 = 66°', [k.corr('66°', v2, G, '66°')]),
        S('다와 마가 수직이므로 삼각형의 한 각은 직각이에요.', '삼각형의 한 각 = 90°', [k.poly([v2, v3, v4], B, .1), k.sq(v3, v2, v4, G)]),
        S('삼각형의 세 각의 합은 180°예요.', '㉠ = 180° − 90° − 66° = 24°', [k.by('㉠', R, '24°')], ['㉠'])
      ]
    };
  });

  F('p137-practice-40', k => ({
    given: ['60°', '45°'], ask: '㉠의 크기',
    steps: [
      S('㉠을 한 각으로 하는 삼각형을 찾아요. 밑변과 만나는 두 각이 60°, 45°예요.', '삼각형의 두 각 = 60°, 45°', [k.poly([k.cen('60°'), k.cen('45°'), k.cen('㉠')], B, .08), k.by('60°', B), k.by('45°', B)]),
      S('삼각형의 세 각의 합은 180°예요.', '㉠ = 180° − 60° − 45° = 75°', [k.by('㉠', R, '75°')], ['㉠'])
    ]
  }));

  F('p138-practice-41', k => ({
    given: ['가∥나', '정사각형 ㄱㄴㄷㄹ', '65°'], ask: '각 ㄱㅁㄴ의 크기',
    steps: [
      S('정사각형의 대각선 ㄴㄹ은 직각을 둘로 똑같이 나눠요.', '각 ㄷㄴㄹ = 90° ÷ 2 = 45°', [k.ang('ㄴ', 'ㄷ', 'ㄹ', G, '45°', { noCheck: true })]),
      S('변 ㄷㄴ을 위로 늘이면 가와 만나요. 가와 나가 평행하므로 같은 쪽 안쪽 각의 합이 180°예요.', '각 ㅁㅅㄴ = 180° − 65° = 115°', [k.by('65°', B)], ['65°']),
      S('삼각형 ㅁㅅㄴ에서 각 ㅅㄴㅁ은 각 ㄷㄴㄹ과 맞꼭지각이에요.', '각 ㅅㄴㅁ = 45°', []),
      S('삼각형의 세 각의 합은 180°예요.', '각 ㄱㅁㄴ = 180° − 115° − 45° = 20°', [k.ang('ㅁ', 'ㄱ', 'ㄴ', R, '20°', { noCheck: true })])
    ]
  }));

  F('p138-practice-42', k => ({
    given: ['ㄱㅁ∥ㄹㄴ', '변 ㄱㄹ = 변 ㄹㄴ', '30°'], ask: '㉮의 크기',
    steps: [
      S('선분 ㄱㅁ과 ㄹㄴ이 평행해요. 30°의 엇각이 각 ㄱㄹㄴ이 아닌 각 ㄹㄴ쪽에 생겨요. 삼각형 ㄹㄱㄴ은 두 변이 같은 이등변삼각형이에요.', '각 ㄹㄱㄴ = 각 ㄹㄴㄱ = 30°', [k.by('30°', B), k.ang('ㄱ', 'ㄹ', 'ㄴ', G, '30°', { noCheck: true })], ['30°']),
      S('삼각형의 세 각의 합은 180°예요.', '각 ㄱㄹㄴ = 180° − 30° − 30° = 120°', [k.ang('ㄹ', 'ㄱ', 'ㄴ', G, '120°', { noCheck: true })]),
      S('㉮은 각 ㄱㄹㄴ과 한 직선 위에 있는 각이에요.', '㉮ = 180° − 120° = 60°', [k.by('㉮', R, '60°')], ['㉮'])
    ]
  }));

  F('p138-practice-43', k => {
    const c = k.cen('㉠');
    return {
      given: ['가∥나', '30°', '25°'], ask: '㉠과 ㉡의 크기의 합',
      steps: [
        S('가와 만나는 직선들이 가와 이루는 각을 더해요. 한 점을 지나 가에 평행한 직선을 그어요.', '오른쪽 직선과 가가 이루는 각 = 30° + 25° = 55°', [k.by('30°', B), k.by('25°', B), k.helpAt(c, AM), k.w(c, 123, 180, G, '55°', { r: k.fs * 1.5, noCheck: true })], ['30°', '25°']),
        S('㉡을 평행선으로 옮겨요. 나와 가가 평행하므로 같은 위치의 각이에요.', '㉡ = 옮긴 각', [k.by('㉡', G), k.corr('㉡', c, G, '㉡', { noCheck: true })], ['㉡']),
        S('한 점에서 55°, ㉡, ㉠이 모여 한 직선(180°)이 돼요.', '55° + ㉡ + ㉠ = 180°', [k.by('㉠', G)]),
        S('180°에서 55°를 빼요.', '㉠ + ㉡ = 180° − 55° = 125°', [k.by('㉠', R), k.by('㉡', R)], ['㉠', '㉡'])
      ]
    };
  });

  F('p138-practice-44', k => ({
    given: ['다⊥나', '다∥라', '가∥나', '58°', '76°'], ask: '㉠의 크기',
    steps: [
      S('다와 나가 수직이고 다와 라가 평행해요. 그러므로 라도 나에 수직이에요.', '라와 나가 이루는 각 = 90°', [k.by('58°', B)], ['다', '라']),
      S('가와 나가 평행해요. 가와 라가 이루는 각이 76°이므로 삼각형의 한 각이 76°예요.', '삼각형의 두 각 = 90°, 76°', [k.by('76°', B)], ['76°']),
      S('삼각형의 세 각의 합은 180°예요.', '㉠ = 180° − 90° − 76° = 14°', [k.by('㉠', R, '14°', { noCheck: true })], ['㉠'])
    ]
  }));

  F('p138-practice-45', k => {
    const c = k.cen('㉠');
    return {
      given: ['가∥나', '74°', '38°'], ask: '㉠의 크기',
      steps: [
        S('가에 수직인 선분과 비스듬한 선이 이루는 각을 구해요.', '수선과 비스듬한 선이 이루는 각 = 90° − 74° = 16°', [k.by('74°', B), k.w(k.cen('74°'), 254, 270, G, '16°', { noCheck: true })], ['74°']),
        S('꺾이는 점에서 가에 평행한 직선을 그어요. 위쪽의 엇각이 16°예요.', '위쪽 엇각 = 16°', [k.helpAt(c, AM), k.w(c, 164, 180, G, '16°', { noCheck: true })]),
        S('아래쪽의 엇각은 나와 이루는 38°예요.', '아래쪽 엇각 = 38°', [k.by('38°', B), k.w(c, 180, 220, G, '38°', { noCheck: true })], ['38°']),
        S('㉠은 위쪽, 아래쪽 엇각의 합이에요.', '㉠ = 16° + 38° = 54°', [k.by('㉠', R, '54°', { noCheck: true })], ['㉠'])
      ]
    };
  });

  F('p138-practice-46', k => {
    const c = k.cen('', [455, 350]);
    return {
      given: ['ㄱㄴ∥ㄷㄹ∥ㅁㅂ', '158°', '70°'], ask: '각 ㅇㅈㅊ의 크기',
      steps: [
        S('158°와 한 직선 위의 각을 구해요.', '158°와 한 직선 위의 각 = 180° − 158° = 22°', [k.by('158°', B), k.comp('158°', G, '22°', { noCheck: true })], ['158°']),
        S('ㄱㄴ과 ㄷㄹ이 평행하므로 ㅈ에서 엇각도 22°예요.', '각 ㅇㅈ(ㄷㄹ의 왼쪽) = 22°', [k.w(c, 156, 180, G, '22°', { noCheck: true })]),
        S('ㄷㄹ과 ㅁㅂ이 평행하므로 ㅊ의 70°와 같은 위치의 각이 ㅈ에도 있어요.', '동위각 = 70°', [k.by('70°', B), k.w(c, 180, 252, G, '70°', { noCheck: true })], ['70°']),
        S('두 각을 합해요.', '각 ㅇㅈㅊ = 22° + 70° = 92°', [k.by('', R, '92°', { noCheck: true })])
      ]
    };
  });

  F('p138-practice-47', k => ({
    given: ['선분 ㅂㄴ∥선분 ㄹㅅ', '95°', '80°', '90°'], ask: '각 ㄱㄴㅂ의 크기',
    steps: [
      S('변 ㄱㄴ을 늘인 직선이 선분 ㄹㅅ과 만나는 점을 ㅇ이라 하면 사각형 ㄱㅁㄹㅇ이 생겨요.', '사각형의 네 각의 합 = 360°', [k.by('95°', B), k.sq('ㅁ', 'ㄱ', 'ㄹ', B)], ['95°']),
      S('각 ㅁㄹㅇ은 80°와 한 직선 위의 각이에요.', '각 ㅁㄹㅇ = 180° − 80° = 100°', [k.by('80°', B), k.comp('80°', G, '100°', { noCheck: true })], ['80°']),
      S('사각형의 네 각의 합에서 세 각을 빼요.', '각 ㄱㅇㄹ = 360° − 95° − 90° − 100° = 75°', []),
      S('선분 ㅂㄴ과 ㄹㅅ이 평행하므로 각 ㄱㄴㅂ은 이 각과 한 직선 위에 있는 각이에요.', '각 ㄱㄴㅂ = 180° − 75° = 105°', [k.by('', R, '105°', { noCheck: true })])
    ]
  }));

  F('p138-practice-48', k => ({
    given: ['가∥나', '다∥라'], ask: '㉠ + ㉡ + ㉢ + ㉣의 크기',
    steps: [
      S('㉠과 ㉢은 직선 다와 가·나가 이루는 각으로 같은 쪽의 안쪽 각이에요.', '㉠ + ㉢ = 180°', [k.by('㉠', B), k.by('㉢', B)], ['㉠', '㉢']),
      S('㉡과 ㉣도 직선 라에서 같은 방법으로 생각해요.', '㉡ + ㉣ = 180°', [k.by('㉡', G), k.by('㉣', G)], ['㉡', '㉣']),
      S('두 식을 더해요.', '㉠ + ㉡ + ㉢ + ㉣ = 180° + 180° = 360°', [k.by('㉠', R), k.by('㉡', R), k.by('㉢', R), k.by('㉣', R)])
    ]
  }));

  /* ====== 139쪽 ====== */
  F('p139-practice-49', k => ({
    given: ['가∥나', '140°', '105°'], ask: '□의 크기',
    steps: [
      S('140°와 한 직선 위의 각이 삼각형의 한 각이에요.', '삼각형의 한 각 = 180° − 140° = 40°', [k.by('140°', B), k.comp('140°', G, '40°')], ['140°']),
      S('105°와 한 직선 위의 각도 삼각형의 한 각이에요.', '삼각형의 다른 한 각 = 180° − 105° = 75°', [k.by('105°', B, undefined, { r: 9 }), k.comp('105°', G, '75°')], ['105°']),
      S('삼각형의 세 각의 합은 180°예요. 남은 각의 엇각이 □예요.', '□(남은 각의 엇각) = 180° − 40° − 75° = 65°', [k.by('', R, '65°', { n: 0, noCheck: true })])
    ]
  }));

  F('p139-practice-50', k => ({
    given: ['ㄱㄴ = ㄴㄷ = ㄴㄹ', 'ㄴㄷ∥ㄹㅁ', '32°'], ask: '각 ㄷㄹㅁ의 크기',
    steps: [
      S('삼각형 ㄴㄱㄷ은 두 변이 같은 이등변삼각형이에요.', '각 ㄴㄷㄱ = 각 ㄴㄱㄷ = 32°', [k.by('32°', B), k.ang('ㄷ', 'ㄱ', 'ㄴ', G, '32°', { noCheck: true })], ['32°']),
      S('삼각형의 세 각의 합은 180°예요.', '각 ㄱㄴㄷ = 180° − 32° − 32° = 116°', [k.ang('ㄴ', 'ㄱ', 'ㄷ', G, '116°', { noCheck: true })]),
      S('한 직선 위의 각이므로 각 ㄷㄴㄹ을 구해요. 삼각형 ㄴㄷㄹ도 이등변삼각형이에요.', '각 ㄷㄴㄹ = 180° − 116° = 64°, 각 ㄴㄹㄷ = (180° − 64°) ÷ 2 = 58°', [k.ang('ㄴ', 'ㄷ', 'ㄹ', G, '64°', { noCheck: true })]),
      S('엇각이므로 같아요.', '각 ㄷㄹㅁ = 58°', [k.by('', R, '58°', { noCheck: true })])
    ]
  }));

  F('p139-practice-51', k => ({
    given: ['가∥나', '다∥라', 'ㄱㄷ = ㄷㄹ', '55°'], ask: '각 ㄱㄷㄹ의 크기',
    steps: [
      S('사각형 ㄱㄴㄷㄹ에서 마주 보는 두 각은 같아요.', '각 ㄱㄹㄷ = 각 ㄱㄴㄷ = 55°', [k.by('55°', B), k.ang('ㄹ', 'ㄱ', 'ㄷ', G, '55°', { noCheck: true })], ['55°']),
      S('삼각형 ㄱㄷㄹ은 두 변이 같은 이등변삼각형이에요.', '각 ㄷㄱㄹ = 각 ㄱㄹㄷ = 55°', [k.ang('ㄱ', 'ㄹ', 'ㄷ', G, '55°', { noCheck: true })]),
      S('삼각형의 세 각의 합은 180°예요.', '각 ㄱㄷㄹ = 180° − 55° − 55° = 70°', [k.by('', R, '70°', { noCheck: true })])
    ]
  }));

  F('p139-practice-52', k => ({
    given: ['가∥나', '삼각형 ㄱㄴㄷ은 이등변삼각형', '44°'], ask: '㉠의 크기',
    steps: [
      S('꼭지각이 44°인 이등변삼각형이에요. 두 밑각은 같아요.', '밑각 = (180° − 44°) ÷ 2 = 68°', [k.by('44°', B), k.ang('ㄴ', 'ㄱ', 'ㄷ', G, '68°', { noCheck: true })], ['44°']),
      S('가와 나가 평행하므로 가에서도 같은 위치의 각이 68°예요.', '동위각 = 68°', [k.comp('㉠', G, '68°')]),
      S('㉠은 이 각과 한 직선 위의 각이에요.', '㉠ = 180° − 68° = 112°', [k.by('㉠', R, '112°')], ['㉠'])
    ]
  }));

  F('p139-practice-53', k => ({
    given: ['가∥나', '다∥라'], ask: '㉠ + ㉡ + ㉢ + ㉣의 크기',
    steps: [
      S('㉡은 ㉠과 맞꼭지각처럼 같은 크기로 옮길 수 있어요. 삼각형의 두 각이 ㉠과 ㉡이에요.', '삼각형의 두 각 = ㉠, ㉡', [k.by('㉠', B), k.by('㉡', B)], ['㉠', '㉡']),
      S('나머지 한 각은 ㉢, ㉣과 같은 각으로 옮길 수 있어요.', '나머지 두 각 = ㉢, ㉣', [k.by('㉢', G), k.by('㉣', G)], ['㉢', '㉣']),
      S('삼각형의 세 각의 합은 180°예요.', '㉠ + ㉡ + ㉢ + ㉣ = 180°', [k.by('㉠', R), k.by('㉡', R), k.by('㉢', R), k.by('㉣', R)])
    ]
  }));

  F('p139-practice-54', k => ({
    given: ['가∥나', '135°', '30°'], ask: '㉠ + ㉡의 크기',
    steps: [
      S('135°와 한 직선 위의 각을 구해요. 엇각이 나에도 생겨요.', '한 직선 위의 각 = 180° − 135° = 45°', [k.by('135°', B), k.comp('135°', G, '45°')], ['135°']),
      S('세 직선이 만든 삼각형의 세 각은 30°, ㉡, ㉠ + 45°예요.', '30° + ㉡ + ㉠ + 45° = 180°', [k.by('30°', B), k.by('㉠', G), k.by('㉡', G)]),
      S('180°에서 30°와 45°를 빼요.', '㉠ + ㉡ = 180° − 30° − 45° = 105°', [k.by('㉠', R), k.by('㉡', R)], ['㉠', '㉡'])
    ]
  }));

  F('p139-practice-55', k => ({
    given: ['가∥ㄱㄷ', '나∥ㄴㄷ', '89°', '62°'], ask: '㉠ + ㉡의 크기',
    steps: [
      S('나와 ㄴㄷ이 평행해요. 62°와 같은 위치의 각이 ㉠이에요.', '㉠ = 62°', [k.by('62°', B), k.by('㉠', G, '62°')], ['62°']),
      S('가와 ㄱㄷ이 평행해요. 89°의 동위각이 삼각형의 한 각이에요. 삼각형의 세 각을 이용해요.', '㉡ = 180° − 89° − 62° = 29°', [k.by('89°', B), k.by('㉡', R, '29°')], ['89°']),
      S('㉠과 ㉡을 더해요.', '㉠ + ㉡ = 62° + 29° = 91°', [k.by('㉠', R), k.by('㉡', R)], ['㉠', '㉡'])
    ]
  }));

  F('p139-practice-56', k => ({
    given: ['ㄱㄴ∥ㄷㄹ∥ㅁㅂ', '118°', '115°'], ask: '각 ㅂㅁㄷ과 각 ㅁㄷㄹ의 크기의 차',
    steps: [
      S('118°의 동위각과 한 직선 위의 각이 각 ㅂㅁㄷ이에요.', '각 ㅂㅁㄷ = 180° − 118° = 62°', [k.by('118°', B), k.by('', G, '62°', { n: 0, noCheck: true })], ['118°']),
      S('115°와 한 직선 위의 각을 구해요.', '각 ㄷㅁㄹ = 180° − 115° = 65°', [k.by('115°', B), k.comp('115°', G, '65°', { noCheck: true })], ['115°']),
      S('ㅁㅂ과 ㄷㄹ이 평행하므로 엇각으로 각 ㅁㄷㄹ을 구해요. 삼각형의 세 각의 합이 180°예요.', '각 ㅁㄷㄹ = 180° − 65° − 62° = 53°', [k.by('', G, '53°', { n: 1, noCheck: true })]),
      S('62°와 53°의 차를 구해요.', '두 각의 차 = 62° − 53° = 9°', [k.by('', R, '62°', { n: 0, noCheck: true }), k.by('', R, '53°', { n: 1, noCheck: true })])
    ]
  }));

  /* ====== 140쪽 ====== */
  F('p140-practice-57', k => ({
    given: ['가∥나', '35°', '25°'], ask: '㉠ + ㉡의 크기',
    steps: [
      S('두 직선이 만나는 점에서 가·나와 이루는 각이 엇각이에요.', '두 직선이 만나는 각 = 35° + 25° = 60°', [k.by('35°', B), k.by('25°', B)], ['35°', '25°']),
      S('삼각형의 한 각이 60°예요.', '㉠ + ㉡ + 60° = 180°', [k.by('㉠', G), k.by('㉡', G)]),
      S('180°에서 60°를 빼요.', '㉠ + ㉡ = 180° − 60° = 120°', [k.by('㉠', R), k.by('㉡', R)], ['㉠', '㉡'])
    ]
  }));

  F('p140-practice-58', k => ({
    given: ['가∥나', '31°', '67°', '85°'], ask: '㉠의 크기',
    steps: [
      S('위쪽 꺾인 점에서 가에 평행한 직선을 그어요. 위쪽 엇각이 31°예요.', '67° 꺾임의 위쪽 각 = 31°(엇각), 아래쪽 각 = 67° − 31° = 36°', [k.by('31°', B), k.zz('67°', 31, 36)], ['31°', '67°']),
      S('아래쪽 꺾인 점에서 또 평행한 직선을 그어요. 위쪽 각은 36°예요.', '85° 꺾임의 위쪽 각 = 36°(엇각), 아래쪽 각 = 85° − 36° = 49°', [k.zz('85°', 36, 49, { cu: G, cl: R })], ['85°']),
      S('아래쪽 각은 나와 만나는 ㉠의 엇각이에요.', '㉠ = 아래쪽 각 49°(엇각)', [k.by('㉠', R, '49°')], ['㉠'])
    ]
  }));

  F('p140-practice-59', k => ({
    given: ['ㄱㄴ∥ㄷㄹ', '85°', '46°', '28°'], ask: '㉠의 크기',
    steps: [
      S('아래 꺾인 점에서 ㄷㄹ에 평행한 직선을 그어요. 아래쪽 엇각이 28°예요.', '46° 꺾임의 아래쪽 각 = 28°(엇각), 위쪽 각 = 46° − 28° = 18°', [k.by('28°', B), k.zz('46°', 18, 28)], ['28°', '46°']),
      S('위 꺾인 점에서 평행한 직선을 그어요. 아래쪽 각이 18°예요.', '85° 꺾임의 아래쪽 각 = 18°(엇각), 위쪽 각 = 85° − 18° = 67°', [k.zz('85°', 67, 18, { cu: R, cl: G })], ['85°']),
      S('위쪽 각은 ㄱㄴ과 만나는 ㉠의 엇각이에요.', '㉠ = 위쪽 각 67°(엇각)', [k.by('㉠', R, '67°')], ['㉠'])
    ]
  }));

  F('p140-practice-60', k => ({
    given: ['가∥나', 'ㄱㄴ∥ㄷㄹ', 'ㄴㄷ∥ㄹㅁ', '146°', '28°'], ask: '각 ㄴㄷㄹ의 크기',
    steps: [
      S('146°와 한 직선 위의 각을 구해요. 가와 ㄱㄴ이 이루는 아래쪽 각이에요.', '가와 ㄱㄴ이 이루는 아래쪽 각 = 180° − 146° = 34°', [k.by('146°', B), k.comp('146°', G, '34°')], ['146°']),
      S('ㄷㄹ과 ㄱㄴ이 평행하고, 나와 ㄹㅁ이 이루는 각은 28°예요.', 'ㄷㄹ과 가가 이루는 각 = 34°, 나와 ㄹㅁ이 이루는 각 = 28°', [k.by('28°', B)], ['28°']),
      S('두 엇각의 합이 각 ㄴㄷㄹ이에요.', '각 ㄴㄷㄹ = 34° + 28° = 62°', [k.by('', R, '62°', { noCheck: true })])
    ]
  }));


  F('p140-practice-61', k => ({
    given: ['가∥나', '32°', '52°', '46°', '50°', '44°'], ask: '㉠의 크기',
    steps: [
      S('꺾인 곳마다 가에 평행한 직선을 그어 위, 아래 각으로 나눠요. 첫 번째 꺾임부터 구해요.', '52° 꺾인 점의 위쪽 각 = 32°(엇각)\n아래쪽 각 = 52° − 32° = 20°', [k.by('32°', B), k.zz('52°', 32, 20)], ['32°', '52°']),
      S('두 번째 꺾임이에요. 위쪽 각은 20°예요.', '46° 꺾인 점의 위쪽 각 = 20°(엇각)\n아래쪽 각 = 46° − 20° = 26°', [k.zz('46°', 20, 26)], ['46°']),
      S('세 번째 꺾임이에요. 위쪽 각은 26°예요.', '50° 꺾인 점의 위쪽 각 = 26°(엇각)\n아래쪽 각 = 50° − 26° = 24°', [k.zz('50°', 26, 24)], ['50°']),
      S('네 번째 꺾임이에요. 위쪽 각은 24°예요.', '44° 꺾인 점의 위쪽 각 = 24°(엇각)\n아래쪽 각 = 44° − 24° = 20°', [k.zz('44°', 24, 20)], ['44°']),
      S('마지막 선분이 나와 이루는 각은 엇각이에요.', '㉠ = 마지막 선분과 나의 엇각 = 20°', [k.by('㉠', R, '20°')], ['㉠'])
    ]
  }));

  F('p140-practice-62', k => ({
    given: ['㉮∥㉯', '42°', '32°', '35°'], ask: '㉠ + ㉡의 크기',
    steps: [
      S('㉠이 있는 꺾인 곳에서 ㉮에 평행한 직선을 그어요. 위쪽은 42°의 엇각, 아래쪽은 ㉯와 만나는 35°의 엇각이에요.', '㉠ = 위쪽 각 42°(엇각) + 아래쪽 각 35°(엇각) = 77°', [k.by('42°', B), k.zz('㉠', 42, 35, { cu: G, cl: G }), k.by('㉠', R, '77°', { noCheck: true })], ['42°', '㉠']),
      S('아래 삼각형의 세 각의 합이 180°예요. ㉡의 이웃한 각을 구해요.', '㉡의 이웃한 각 = 180° − 32° − 35° = 113°', [k.by('32°', B), k.by('35°', B), k.comp('㉡', G, '113°', { noCheck: true })], ['32°', '35°']),
      S('한 직선 위의 각이므로 180°에서 빼요.', '㉡ = 180° − 113° = 67°', [k.by('㉡', R, '67°', { noCheck: true })], ['㉡']),
      S('두 각을 더해요.', '㉠ + ㉡ = 77° + 67° = 144°', [k.by('㉠', R), k.by('㉡', R)], ['㉠', '㉡'])
    ]
  }));

  F('p140-practice-63', k => ({
    given: ['가∥나', '45°', '80°', '95°'], ask: '㉠의 크기',
    steps: [
      S('80° 꺾인 곳에서 가에 평행한 직선을 그어요. 위쪽 엇각이 45°예요.', '80° 꺾인 점의 위쪽 각 = 45°(엇각)\n아래쪽 각 = 80° − 45° = 35°', [k.by('45°', B), k.zz('80°', 45, 35)], ['45°', '80°']),
      S('아래 꺾임 95°에서 나 위의 한 직선 위의 각을 이용해요. 35°의 엇각이 이 삼각형의 한 각이에요.', '삼각형의 한 각 = 35°', [k.by('95°', B)], ['95°']),
      S('삼각형의 세 각의 합은 180°예요.', '㉠ = 180° − 95° − 35° = 50°', [k.by('㉠', R, '50°')], ['㉠'])
    ]
  }));

  F('p140-practice-64', k => ({
    given: ['가∥나', '130°', '60°', '직각', '80°', '140°'], ask: '㉠의 크기',
    steps: [
      S('130°와 한 직선 위의 각을 구해요.', '130°와 한 직선 위의 각 = 180° − 130° = 50°', [k.by('130°', B), k.comp('130°', G, '50°')], ['130°']),
      S('60° 꺾임에서 다음 선분이 평행선과 이루는 각을 구해요. 이어서 직각 꺾임 뒤의 선분을 구해요.', '60° 뒤 선분이 평행선과 이루는 각 = 180° − 50° − 60° = 70°\n직각 뒤 선분이 평행선과 이루는 각 = 90° − 70° = 20°', [k.by('60°', B)], ['60°']),
      S('오른쪽 끝에서 140°와 한 직선 위의 각을 구해요. 80° 꺾임에서 내려오는 선분의 각을 □라 해요.', '140°와 한 직선 위의 각 = 180° − 140° = 40°\n80° 꺾인 점의 아래 선분이 평행선과 이루는 각 = 180° − 80° − 40° = 60°', [k.by('140°', B), k.comp('140°', G, '40°'), k.by('80°', B)], ['140°', '80°']),
      S('㉠이 있는 꺾임에서 두 각 20°와 60°가 평행선과 이루는 각이에요.', '㉠ = 180° − 20° − 60° = 100°', [k.by('㉠', R, '100°')], ['㉠'])
    ]
  }));

  /* ====== 141쪽 ====== */
  F('p141-practice-65', k => ({
    given: ['가∥나', '30°', '100°', '85°', '45°'], ask: '㉠의 크기',
    steps: [
      S('세로 직선 가에 평행한 보조선을 꺾인 곳마다 그어요. 100° 꺾임 뒤의 선분이 평행선과 이루는 각을 구해요.', '100° 꺾임 뒤 선분이 평행선과 이루는 각 = 100° − 30° = 70°', [k.by('30°', B), k.zz('100°', 30, 70, { h: 90 })], ['30°', '100°']),
      S('85° 꺾임 앞의 선분이 평행선과 이루는 각을 구해요.', '85° 꺾임 앞 선분이 평행선과 이루는 각 = 85° − 45° = 40°', [k.by('45°', B), k.zz('85°', 40, 45, { h: 90 })], ['45°', '85°']),
      S('㉠은 이 두 각의 합이에요.', '㉠ = 두 엇각의 합 = 70° + 40° = 110°', [k.zz('㉠', 70, 40, { h: 90, cu: R, cl: R }), k.by('㉠', R, '110°')], ['㉠'])
    ]
  }));

  F('p141-practice-66', k => ({
    given: ['다∥라', '132°', '75°', '80°'], ask: '㉡의 크기',
    steps: [
      S('132°와 한 직선 위의 각이 다와 이루는 각이에요.', '다와 이루는 각 = 180° − 132° = 48°', [k.by('132°', B), k.comp('132°', G, '48°')], ['132°']),
      S('75° 꺾임에서 평행선을 그어요. 위쪽 엇각이 48°예요.', '75° 꺾인 점의 위쪽 각 = 48°(엇각)\n아래쪽 각 = 75° − 48° = 27°', [k.zz('75°', 48, 27)], ['75°']),
      S('80° 꺾임에서 평행선을 그어요. 위쪽 각이 27°예요.', '80° 꺾인 점의 위쪽 각 = 27°(엇각)\n아래쪽 각 = 80° − 27° = 53°', [k.zz('80°', 27, 53)], ['80°']),
      S('이 선분과 라가 이루는 각의 엇각이 ㉡이에요.', '㉡ = 53°', [k.by('㉡', R, '53°')], ['㉡'])
    ]
  }));

  F('p141-practice-67', k => ({
    given: ['가∥나', '45°', '25°', '30°', '60°'], ask: '㉠의 크기',
    steps: [
      S('첫 번째 꺾임에서 평행선을 그어요. 위쪽 엇각이 45°예요.', '25° 꺾인 점의 아래쪽 각 = 45°(엇각) − 25° = 20°', [k.by('45°', B), k.zz('25°', 20, 45)], ['45°', '25°']),
      S('두 번째 꺾임에서 평행선을 그어요.', '30° 꺾인 점의 아래 선분이 평행선과 이루는 각 = 30° + 20° = 50°', [k.zz('30°', 20, 50, { cl: G })], ['30°']),
      S('㉠이 있는 꺾임에서 위쪽은 50°이고 아래쪽은 나와 만나는 60°의 엇각이에요.', '㉠ = 50° + 60° = 110°', [k.by('60°', B), k.zz('㉠', 50, 60, { cu: R, cl: R }), k.by('㉠', R, '110°')], ['㉠'])
    ]
  }));

  F('p141-practice-68', k => ({
    given: ['가∥나', '25°', '32°', '40°'], ask: '㉠ + ㉡의 크기',
    steps: [
      S('첫 번째 꺾임에서 평행선을 그어요. 위쪽 엇각이 25°이고 아래쪽 각을 □라 해요.', '㉠ = 25° + □', [k.by('25°', B), k.zz('㉠', 25, '□', { cu: G, cl: R })], ['25°', '㉠']),
      S('32° 꺾임에서 위쪽은 □, 아래쪽 각을 △라 해요.', '32° 꺾인 점의 위·아래 각의 합 = □ + △ = 32°', [k.zz('32°', '□', '△', { cl: B })], ['32°']),
      S('㉡이 있는 꺾임에서 위쪽은 △이고 아래쪽은 나와 만나는 40°의 엇각이에요.', '㉡ = △ + 40°', [k.by('40°', B), k.zz('㉡', '△', 40, { cu: B, cl: G })], ['40°', '㉡']),
      S('㉠ + ㉡을 구해요.', '㉠ + ㉡ = 25° + 40° + (□ + △) = 25° + 40° + 32° = 97°', [k.by('㉠', R), k.by('㉡', R)], ['㉠', '㉡'])
    ]
  }));

  F('p141-practice-69', k => ({
    given: ['가∥나', '143°', '50°', '40°', '40°'], ask: '□의 크기',
    steps: [
      S('143°와 한 직선 위의 각을 구해요.', '143°의 이웃한 각 = 180° − 143° = 37°', [k.by('143°', B), k.comp('143°', G, '37°')], ['143°']),
      S('50° 꺾임에서 평행선을 그어요.', '50° 꺾인 점의 위쪽 각 = 37°(엇각)\n아래쪽 각 = 50° − 37° = 13°', [k.zz('50°', 37, 13)], ['50°']),
      S('40° 꺾임에서 평행선을 그어요.', '40° 꺾인 점의 위쪽 각 = 13°(엇각)\n아래쪽 각 = 40° − 13° = 27°', [k.zz('40°', 13, 27)], ['40°']),
      S('□가 있는 꺾임에서 위쪽은 27°이고 아래쪽은 나와 만나는 40°의 엇각이에요.', '□ = 아래쪽 각 27° + 40° = 67°', [k.by('40°', B, '40°', { n: 1 }), k.zz('', 27, 40, { cu: R, cl: R }), k.by('', R, '67°', { noCheck: true })])
    ]
  }));

  F('p141-practice-70', k => ({
    given: ['가∥나', '65°', '50°', '100°'], ask: '㉮의 크기',
    steps: [
      S('50° 꺾임에서 평행선을 그어요. 위쪽 엇각이 65°예요.', '50° 꺾인 점의 아래쪽 각 = 65°(엇각) − 50° = 15°', [k.by('65°', B), k.zz('50°', 65, 15)], ['65°', '50°']),
      S('100° 꺾임에서 평행선을 그어요. 위쪽 각이 15°이고 아래쪽 각을 □라 해요.', '100° 꺾인 점의 아래 선분이 평행선과 이루는 각 = 180° − 15° − 100° = 65°', [k.zz('100°', 15, 65)], ['100°']),
      S('㉮은 □와 한 직선 위의 각이에요.', '㉮ = 180° − 65° = 115°', [k.by('㉮', R, '115°')], ['㉮'])
    ]
  }));

  F('p141-practice-71', k => ({
    given: ['가∥나', '71°', '33°'], ask: '㉠과 ㉡의 크기의 차',
    steps: [
      S('위에서부터 꺾인 곳마다 평행선을 그어 나눠요. 71°는 위쪽 엇각이고 가운데 나뉜 각을 □라 해요.', '㉠ = 71° + □', [k.by('71°', B), k.by('㉠', G)], ['71°', '㉠']),
      S('아래쪽 꺾임에서 □는 그대로이고 아래쪽 엇각은 33°예요.', '㉡ = □ + 33°', [k.by('33°', B), k.by('㉡', G)], ['33°', '㉡']),
      S('두 식의 차를 구해요.', '㉠ − ㉡ = 71° − 33° = 38°', [k.by('㉠', R), k.by('㉡', R)], ['㉠', '㉡'])
    ]
  }));

  F('p141-practice-72', k => ({
    given: ['가∥나', '155°', '125°', '20°'], ask: '㉠의 크기',
    steps: [
      S('155°와 한 직선 위의 각을 구해요.', '155°의 이웃한 각 = 180° − 155° = 25°', [k.by('155°', B), k.comp('155°', G, '25°')], ['155°']),
      S('나와 이루는 아래쪽 각이 20°예요. 125° 꺾임에서 평행선을 그어 구해요.', '125° 꺾인 점의 위쪽 각 = 125° − 20°(엇각) = 105°\n㉠ 아래 선분이 평행선과 이루는 각 = 180° − 105° = 75°', [k.by('20°', B), k.zz('125°', 75, 20)], ['20°', '125°']),
      S('㉠은 25°와 75°의 합이에요.', '㉠ = 25° + 75° = 100°', [k.zz('㉠', 25, 75, { cu: R, cl: R }), k.by('㉠', R, '100°')], ['㉠'])
    ]
  }));


  /* ====== 142쪽 ====== */
  F('p142-practice-73', k => ({
    given: ['가∥나', '20°', '30°'], ask: '㉠ + ㉡ + ㉢의 크기',
    steps: [
      S('가운데 세로 선분은 가와 나에 수직으로 봐요. ㉢은 나와 이루는 30°와 직각이 만든 각이에요.', '㉢ = 90° − 30° = 60°', [k.by('㉢', R, '60°', { noCheck: true })], ['㉢']),
      S('위쪽 두 직선이 가와 이루는 엇각을 각각 20°, □라 해요.', '㉠ = □ − 20°, ㉡ = 90° − □', [k.by('㉠', G), k.by('㉡', B)], ['㉠', '㉡']),
      S('㉠ + ㉡ + ㉢을 모두 더해요.', '㉠ + ㉡ + ㉢ = (□ − 20°) + (90° − □) + 60° = 130°', [k.by('㉠', R), k.by('㉡', R), k.by('㉢', R)])
    ]
  }));

  F('p142-practice-74', k => ({
    given: ['가∥나', '30°', '45°', '60°'], ask: '㉠의 크기',
    steps: [
      S('첫 번째 꺾임에서 평행선을 그어요. 위쪽 엇각이 30°예요.', '아래쪽 선분의 각 = 30° + 45° = 75°', [k.by('30°', B), k.zz('45°', 30, 75)], ['30°', '45°']),
      S('㉠ 꺾임에서 평행선을 그어요. 위쪽은 75°이고 아래쪽은 나와 이루는 60°예요.', '㉠ = 75° + 60° = 135°', [k.by('60°', B), k.zz('㉠', 75, 60, { cu: R, cl: R }), k.by('㉠', R, '135°')], ['㉠'])
    ]
  }));

  F('p142-practice-75', k => ({
    given: ['가∥나', '세로 선분 ⊥ 가, 나', '20°', '140°', '140°', '50°'], ask: '㉠의 크기',
    steps: [
      S('140° 꺾임에서 세로 선분과의 각이 90°예요. 나머지 각을 구해요.', '평행선과 이루는 각 = 140° − 90° = 50°', [k.by('140°', B, '140°', { n: 1 }), k.by('50°', G)], ['140°']),
      S('㉠ 꺾임에서 위쪽 선은 가와 20°를 이뤄요.', '㉠ = 50° − 20° = 30°', [k.by('20°', B), k.by('㉠', R, '30°')], ['20°', '㉠'])
    ]
  }));

  F('p142-practice-76', k => ({
    given: ['ㄱㄴ∥ㅁㅂ', '70°', '65°', '92°'], ask: '각 ㄷㄴㄱ의 크기',
    steps: [
      S('선분 ㄹㅁ이 평행선과 이루는 각이 92°예요.', '선분 ㄹㅁ의 기울기 = 92°', [k.by('92°', B)], ['92°']),
      S('ㄹ에서 평행선을 그어요. 92°에서 65°를 빼면 선분 ㄹㄷ이 이루는 각이 나와요.', '선분 ㄹㄷ이 이루는 각 = 92° − 65° = 27°', [k.by('65°', B), k.zz('65°', 27, 92, { cl: B })], ['65°']),
      S('ㄷ에서 평행선을 그어요. 위쪽 각이 27°예요.', '70° 꺾임의 위쪽 각 = 27°(엇각), 아래쪽 각 = 70° − 27° = 43°', [k.zz('70°', 27, 43)], ['70°']),
      S('이 각의 엇각이 각 ㄷㄴㄱ이에요.', '각 ㄷㄴㄱ = 43°', [k.by('', R, '43°', { noCheck: true })])
    ]
  }));

  F('p142-practice-77', k => ({
    given: ['가∥나', '67°', '36°', '105°'], ask: '㉠의 크기',
    steps: [
      S('아래 꼭짓점의 삼각형에서 한 각이 105°이고 나와 이루는 각이 36°예요.', '나머지 각 = 180° − 105° − 36° = 39°', [k.by('36°', B), k.by('105°', B)], ['36°', '105°']),
      S('㉠ 꺾임에서 위쪽은 67°이고 아래쪽은 39°예요.', '㉠ = 67° + 39° = 106°', [k.by('67°', B), k.zz('㉠', 67, 39, { cu: R, cl: R }), k.by('㉠', R, '106°')], ['67°', '㉠'])
    ]
  }));

  F('p142-practice-78', k => ({
    given: ['ㄱㄴ∥ㄷㄹ', '각 ㅂㅅㅇ = 90°', '38°', '70°'], ask: '각 ㄴㅈㅁ의 크기',
    steps: [
      S('직각삼각형 ㅂㅅㅇ에서 각 ㅅㅇㄷ이 38°이므로 선분 ㅂㅅ이 ㄷㄹ과 이루는 각을 구해요.', '선분 ㅂㅅ이 ㄷㄹ과 이루는 각 = 90° − 38° = 52°', [k.by('38°', B), k.ang('ㅂ', 'ㅁ', 'ㅈ', G, '52°', { noCheck: true })], ['38°']),
      S('ㄱㄴ과 ㄷㄹ이 평행하므로 각 ㅁㅂㅈ = 52°(동위각)이에요. 삼각형 ㅁㅂㅈ에서 구해요.', '각 ㅁㅈㅂ = 180° − 70° − 52° = 58°', [k.by('70°', B), k.ang('ㅈ', 'ㅂ', 'ㅁ', G, '58°', { noCheck: true })], ['70°']),
      S('한 직선 위의 각이에요.', '각 ㄴㅈㅁ = 180° − 58° = 122°', [k.by('', R, '122°', { noCheck: true })])
    ]
  }));

  F('p142-practice-79', k => ({
    given: ['가∥나', '12°', '28°', '13°'], ask: '㉠의 크기',
    steps: [
      S('길게 그은 직선은 나와 28°를 이루고 두 직선이 만나는 각이 13°예요.', '다른 직선이 평행선과 이루는 각 = 28° + 13° = 41°', [k.by('28°', B), k.by('13°', B)], ['28°', '13°']),
      S('㉠ 꺾임에서 평행선을 그어요. 위쪽은 12°의 엇각이에요.', '㉠ = 12° + 41° = 53°', [k.by('12°', B), k.zz('㉠', 12, 41, { cu: R, cl: R }), k.by('㉠', R, '53°')], ['12°', '㉠'])
    ]
  }));

  F('p142-practice-80', k => ({
    given: ['가∥나', '20°', '50°'], ask: '㉠ + ㉡의 크기',
    steps: [
      S('50° 꺾임에서 평행선을 그어요. 위쪽 엇각이 20°예요.', '50° 꺾임의 위쪽 각 = 20°(엇각), 아래쪽 각 = 50° − 20° = 30°', [k.by('20°', B), k.zz('50°', 20, 30)], ['20°', '50°']),
      S('세 번째 직선이 나와 이루는 각 ㉡을 이용해요. 한 직선 위의 각이에요.', '㉠ = 180° − 30° − ㉡', [k.by('㉠', G), k.by('㉡', G)], ['㉠', '㉡']),
      S('㉡을 왼쪽으로 옮겨요.', '㉠ + ㉡ = 180° − 30° = 150°', [k.by('㉠', R), k.by('㉡', R)], ['㉠', '㉡'])
    ]
  }));


  /* ====== 143쪽 ====== */
  F('p143-practice-81', k => {
    // 꺾인 점(그림 좌표)과 각 선분 방향(그림에 그려진 방향, 오른쪽 0°·반시계)
    const P1 = [158.4, 142.2], P2 = [184.6, 157.5], P3 = [219.7, 139.8], P4 = [241.8, 167.1], P5 = [221.2, 195.1], o = { r: 7 };
    const H = c => k.helpAt(c, AM, { len: 2.6 });
    return {
      given: ['가∥나', '85°', '120°', '130°', '95°', '110°'], ask: '㉮의 크기',
      steps: [
        S('120° 꺾인 점에 가와 평행한 보조선을 그어요. 보조선 위쪽 각은 85°와 엇각이에요.', '120° 꺾인 점의 위쪽 각 = 85° (엇각)',
          [k.by('85°', B), H(P1), k.w(P1, 0, 80.2, B, '85°', o)], ['85°']),
        S('120°에서 위쪽 각을 빼면 아래쪽 각이에요.', '120° 꺾인 점의 아래쪽 각 = 120° − 85° = 35°',
          [H(P1), k.w(P1, 329.7, 360, G, '35°', o)], ['120°']),
        S('130° 꺾인 점에도 보조선을 그어요. 왼쪽 각은 35°와 엇각이에요. 보조선 위의 각은 모두 180°예요.', '130° 꺾인 점의 오른쪽 각 = 180° − 35° − 130° = 15°',
          [H(P2), k.w(P2, 149.7, 180, G, '35°', o), k.w(P2, 0, 26.8, B, '15°', o)], ['130°']),
        S('95° 꺾인 점에도 보조선을 그어요. 왼쪽 각은 15°와 엇각이에요.', '95° 꺾인 점의 오른쪽 각 = 180° − 15° − 95° = 70°',
          [H(P3), k.w(P3, 180, 206.8, B, '15°', o), k.w(P3, 309, 360, G, '70°', o)], ['95°']),
        S('110° 꺾인 점에도 보조선을 그어요. 위쪽 각은 70°와 엇각이에요.', '110° 꺾인 점의 아래쪽 각 = 110° − 70° = 40°',
          [H(P4), k.w(P4, 129, 180, G, '70°', o), k.w(P4, 180, 233.6, R, '40°', o)], ['110°']),
        S('㉮는 40°와 엇각이에요.', '㉮ = 40° (엇각)', [k.w(P4, 180, 233.6, R, '', o), k.by('㉮', R, '40°')], ['㉮'])
      ]
    };
  });

  F('p143-practice-82', k => ({
    given: ['ㄱㄴ∥ㅁㅂ', 'ㄷㄹ⊥ㄹㅁ', '110°', '120°'], ask: '㉠의 크기',
    steps: [
      S('110°와 한 직선 위의 각이 선분 ㄴㄷ이 ㄱㄴ과 이루는 각이에요.', '선분 ㄴㄷ이 ㄱㄴ과 이루는 각 = 180° − 110° = 70°', [k.by('110°', B), k.comp('110°', G, '70°')], ['110°']),
      S('ㄷ에서 평행선을 그어요. 120° 꺾임에서 선분 ㄷㄹ이 평행선과 이루는 각을 구해요.', '선분 ㄷㄹ이 평행선과 이루는 각 = 120° − 110° = 10°', [k.by('120°', B), k.zz('120°', 10, 70)], ['120°']),
      S('ㄷㄹ과 ㄹㅁ이 수직이에요. 선분 ㄹㅁ이 평행선과 이루는 각을 구해요.', '선분 ㄹㅁ이 평행선과 이루는 각 = 90° − 10° = 80°', []),
      S('㉠은 이 각과 한 직선 위의 각이에요.', '㉠ = 180° − 80° = 100°', [k.by('㉠', R, '100°')], ['㉠'])
    ]
  }));

  F('p143-practice-83', k => ({
    given: ['가∥나', '56°', '25°', '88°'], ask: '㉠의 크기',
    steps: [
      S('세로 평행선과 선분이 이루는 각을 차례로 구해요. 25° 꺾임에서 평행선을 그어요.', '25° 꺾임 뒤 선분이 평행선과 이루는 각 = 56° − 25° = 31°', [k.by('56°', B), k.zz('25°', 31, 56, { h: 90 })], ['56°', '25°']),
      S('88° 꺾임에서 평행선을 그어요. 한쪽 각이 31°예요.', '88° 꺾임의 두 엇각 = 31°, 88° − 31° = 57°', [k.by('88°', B), k.zz('88°', 31, 57, { h: 90 })], ['88°']),
      S('㉠은 88°와 31°를 더한 각이에요.', '㉠ = 88° + 31° = 119°', [k.by('㉠', R, '119°', { noCheck: true })], ['㉠'])
    ]
  }));

  F('p143-practice-84', k => ({
    given: ['가∥나', '60°', '35°', '세로 선분 ⊥ 나'], ask: '㉮의 크기',
    steps: [
      S('첫 선분이 가와 이루는 각이 60°예요. 35° 꺾임에서 평행선을 그어요.', '35° 꺾임 뒤 선분이 평행선과 이루는 각 = 60° − 35° = 25°', [k.by('60°', B), k.zz('35°', 25, 60)], ['60°', '35°']),
      S('세로 선분은 나에 수직이므로 가에도 수직이에요.', '㉮ = 90° − 25° = 65°', [k.by('㉮', R, '65°')], ['㉮'])
    ]
  }));

  F('p143-practice-85', k => ({
    given: ['가∥나', '50°', '85°'], ask: '㉠과 ㉡의 크기의 차',
    steps: [
      S('두 번째 선분이 평행선과 이루는 각을 □라 해요. 위쪽 꺾임에서 평행선을 그어요.', '㉠ = 50° + □', [k.by('50°', B), k.zz('㉠', 50, '□', { cl: R })], ['50°', '㉠']),
      S('아래쪽 꺾임에서도 □는 그대로이고, 나와 만나는 85°가 엇각이에요.', '㉡ = □ + 85°', [k.by('85°', B), k.zz('㉡', '□', 85, { cu: R, cl: G })], ['85°', '㉡']),
      S('두 식의 차를 구해요.', '㉡ − ㉠ = 85° − 50° = 35°', [k.by('㉠', R), k.by('㉡', R)], ['㉠', '㉡'])
    ]
  }));

  F('p143-practice-86', k => ({
    given: ['가∥나', '120°', '115°', '85°'], ask: '㉮의 크기',
    steps: [
      S('120°와 한 직선 위의 각이 첫 선분이 가와 이루는 각이에요.', '첫 선분이 가와 이루는 각 = 180° − 120° = 60°', [k.by('120°', B), k.comp('120°', G, '60°')], ['120°']),
      S('115°와 한 직선 위의 각이 마지막 선분이 나와 이루는 각이에요.', '마지막 선분이 나와 이루는 각 = 180° − 115° = 65°', [k.by('115°', B)], ['115°']),
      S('85° 꺾임에서 평행선을 그어요. 아래쪽 각이 65°예요.', '위쪽 각 = 85° − 65° = 20°', [k.by('85°', B)], ['85°']),
      S('㉮은 60°와 20°를 더한 각이에요.', '㉮ = 60° + 20° = 80°', [k.zz('㉮', 60, 20, { cu: R, cl: R }), k.by('㉮', R, '80°')], ['㉮'])
    ]
  }));

  F('p143-practice-87', k => ({
    given: ['가∥나', '35°', '40°', '140°'], ask: '㉠의 크기',
    steps: [
      S('위쪽 선분은 평행선과 35°를 이뤄요. 40° 꺾임에서 평행선을 그어요.', '40° 꺾임 뒤 선분이 평행선과 이루는 각 = 35° + 40° = 75°', [k.by('35°', B), k.zz('40°', 35, 75)], ['35°', '40°']),
      S('140°와 한 직선 위의 각이 아래쪽 선분이 나와 이루는 각이에요.', '아래쪽 선분이 나와 이루는 각 = 180° − 140° = 40°', [k.by('140°', B), k.comp('140°', G, '40°')], ['140°']),
      S('㉠이 있는 삼각형의 세 각의 합은 180°예요.', '㉠ = 180° − 75° − 40° = 65°', [k.by('㉠', R, '65°')], ['㉠'])
    ]
  }));

  F('p143-practice-88', k => ({
    given: ['가∥나', '60°', '85°', '55°'], ask: '㉠의 크기',
    steps: [
      S('첫 선분이 가와 이루는 각이 60°예요. 85° 꺾임에서 평행선을 그어요.', '85° 꺾임 뒤 선분이 평행선과 이루는 각 = 85° − 60° = 25°', [k.by('60°', B), k.zz('85°', 60, 25)], ['60°', '85°']),
      S('55° 꺾임에서 평행선을 그어요. 위쪽 각이 25°예요.', '55° 꺾임의 위쪽 각 = 25°(엇각), 아래쪽 각 = 55° − 25° = 30°', [k.zz('55°', 25, 30)], ['55°']),
      S('이 선분이 나와 이루는 각이 ㉠이에요.', '㉠ = 30°', [k.by('㉠', R, '30°')], ['㉠'])
    ]
  }));

  /* ====== 144쪽 ====== */
  F('p144-practice-89', k => ({
    given: ['ㄱㄴ∥ㄹㅁ', '160°', '100°'], ask: '각 ㄷㄹㅁ의 크기',
    steps: [
      S('160°와 한 직선 위의 각이 선분 ㄴㄷ이 ㄱㄴ과 이루는 각이에요.', '선분 ㄴㄷ이 ㄱㄴ과 이루는 각 = 180° − 160° = 20°', [k.by('160°', B), k.comp('160°', G, '20°')], ['160°']),
      S('ㄷ에서 평행선을 그어요. 100° 꺾임에서 선분 ㄷㄹ이 평행선과 이루는 각을 구해요.', '선분 ㄷㄹ이 평행선과 이루는 각 = 100° + 20° = 120°', [k.by('100°', B)], ['100°']),
      S('ㄱㄴ과 ㄹㅁ이 평행하므로 각 ㄷㄹㅁ도 같아요.', '각 ㄷㄹㅁ = 120°', [k.by('', R, '120°', { noCheck: true })])
    ]
  }));

  F('p144-practice-90', k => ({
    given: ['ㄱㄴ∥ㄷㄹ', '153°', '직각', '100°', '140°', '117°'], ask: '㉠의 크기',
    steps: [
      S('153°와 한 직선 위의 각을 구해요. 직각 꺾임 뒤의 선분도 구해요.', '153°의 이웃한 각 = 180° − 153° = 27°, 직각 꺾임 뒤 선분의 각 = 90° − 27° = 63°', [k.by('153°', B), k.comp('153°', G, '27°')], ['153°']),
      S('100° 꺾임 뒤의 선분이 평행선과 이루는 각을 구해요.', '100° 꺾임 뒤 선분의 각 = 180° − 63° − 100° = 17°', [k.by('100°', B)], ['100°']),
      S('140° 꺾임 뒤의 선분이 평행선과 이루는 각을 구해요.', '140° 꺾임 뒤 선분의 각 = 180° − 17° − 140° = 23°', [k.by('140°', B)], ['140°']),
      S('117° 꺾임 뒤의 선분이 평행선과 이루는 각을 구해요.', '117° 꺾임 뒤 선분의 각 = 180° − 23° − 117° = 40°', [k.by('117°', B)], ['117°']),
      S('㉠은 이 각과 한 직선 위의 각이에요.', '㉠ = 180° − 40° = 140°', [k.by('㉠', R, '140°')], ['㉠'])
    ]
  }));


  F('p144-practice-91', k => ({
    given: ['ㄱㄴ∥ㅂㅅ', '110°', '95°', '78°', '122°'], ask: '㉠의 크기',
    steps: [
      S('122°와 한 직선 위의 각이 선분 ㅁㅂ이 ㅂㅅ과 이루는 각이에요.', '선분 ㅁㅂ이 ㅂㅅ과 이루는 각 = 180° − 122° = 58°', [k.by('122°', B), k.comp('122°', G, '58°', { noCheck: true })], ['122°']),
      S('78° 꺾임에서 선분 ㄹㅁ이 평행선과 이루는 각을 구해요.', '선분 ㄹㅁ이 평행선과 이루는 각 = 180° − 58° − 78° = 44°', [k.by('78°', B)], ['78°']),
      S('95° 꺾임에서 선분 ㄷㄹ이 평행선과 이루는 각을 구해요.', '선분 ㄷㄹ이 평행선과 이루는 각 = 180° − 44° − 95° = 41°', [k.by('95°', B)], ['95°']),
      S('110°와 한 직선 위의 각을 구해요.', '110°의 이웃한 각 = 180° − 110° = 70°', [k.by('110°', B), k.comp('110°', G, '70°')], ['110°']),
      S('㉠은 두 각의 합이에요.', '㉠ = 110° + 41° = 151°', [k.by('㉠', R, '151°', { noCheck: true })], ['㉠'])
    ]
  }));

  F('p144-practice-92', k => ({
    given: ['가∥나', '19°', '38°'], ask: '㉠과 ㉡의 크기의 차',
    steps: [
      S('가운데 선분이 평행선과 이루는 각을 □라 해요. 왼쪽 꺾임에서 평행선과 19°를 이뤄요.', '㉠ = 19° + □', [k.by('19°', B), k.by('㉠', G)], ['19°', '㉠']),
      S('오른쪽 꺾임에서는 나와 이루는 38°가 있어요.', '㉡ = 38° + □', [k.by('38°', B), k.by('㉡', G)], ['38°', '㉡']),
      S('두 식의 차를 구해요.', '㉡ − ㉠ = 38° − 19° = 19°', [k.by('㉠', R), k.by('㉡', R)], ['㉠', '㉡'])
    ]
  }));

  F('p144-practice-93', k => ({
    given: ['거울 두 개는 평행', '53°', '115°'], ask: '㉠의 크기',
    steps: [
      S('빛은 거울에 부딪칠 때 들어가는 각과 나오는 각이 같아요. ㉠과 같은 각을 □라 해요.', '㉠과 같은 각 □ = ㉠', [k.by('㉠', G)], ['㉠']),
      S('53°인 빛과 □인 빛이 만나서 이루는 각이 115°예요.', '두 빛이 이루는 각 = 53° + □ = 115°', [k.by('53°', B), k.by('115°', B)], ['53°', '115°']),
      S('115°에서 53°를 빼요.', '㉠ = □ = 115° − 53° = 62°', [k.by('㉠', R, '62°', { noCheck: true })], ['㉠'])
    ]
  }));

  F('p144-practice-94', k => ({
    given: ['직사각형 ㄱㄴㄷㄹ', '각 ㄹㄱㅁ + 각 ㄱㅁㄴ = 106°', '42°'], ask: '각 ㄱㅁㄹ의 크기',
    steps: [
      S('변 ㄱㄹ과 변 ㄴㄷ이 평행하므로 엇각이 같아요.', '각 ㄹㄱㅁ = 각 ㄱㅁㄴ', [k.by('42°', B)], ['42°']),
      S('두 각의 합이 106°이므로 각각을 구해요.', '각 ㄹㄱㅁ = 106° ÷ 2 = 53°', []),
      S('삼각형 ㄱㅁㄹ의 세 각의 합은 180°예요.', '각 ㄱㅁㄹ = 180° − 53° − 42° = 85°', [k.by('', R, '85°', { noCheck: true })])
    ]
  }));

  F('p144-practice-95', k => ({
    given: ['ㄱㅁ∥ㄴㄹ', 'ㄱㄴ = ㄱㄷ', '65°', '133°'], ask: '각 ㄴㄱㄷ과 각 ㅁㄹㄷ의 크기의 차',
    steps: [
      S('선분 ㄱㅁ과 ㄴㄹ이 평행하므로 엇각이 같아요. 삼각형 ㄱㄴㄷ은 이등변삼각형이에요.', '각 ㄱㄷㄴ = 65°, 각 ㄱㄴㄷ = 65°', [k.by('65°', B)], ['65°']),
      S('삼각형의 세 각의 합은 180°예요.', '각 ㄴㄱㄷ = 180° − 65° − 65° = 50°', [k.by('', G, '50°', { n: 0, noCheck: true })]),
      S('133°와 한 직선 위의 각을 구해요. 사각형의 변이 평행하므로 각 ㅁㄹㄷ을 구해요.', '각 ㅁㄹㄷ = 180° − 133° = 47°', [k.by('133°', B), k.by('', G, '47°', { n: 1, noCheck: true })], ['133°']),
      S('두 각의 차를 구해요.', '두 각의 차 = 50° − 47° = 3°', [])
    ]
  }));

  F('p144-practice-96', k => ({
    given: ['ㄱㅅ∥ㄷㄹ', '50°', '55°'], ask: '㉮ + ㉯의 크기',
    steps: [
      S('변 ㅅㅂ과 변 ㄹㅁ은 모두 변 ㅂㅁ에 수직이므로 평행해요. 변 ㅅㅂ이 직선 ㄱㅅ과 이루는 예각을 □라 해요.', '㉮ = 180° + □', [k.by('㉮', B), k.by('50°', G)], ['㉮']),
      S('변 ㄹㅁ도 같은 방향이므로 ㉯를 구해요.', '㉯ = 180° − □', [k.by('㉯', G), k.by('55°', G)], ['㉯']),
      S('두 식을 더해요.', '㉮ + ㉯ = 180° + □ + 180° − □ = 360°', [k.by('㉮', R), k.by('㉯', R)], ['㉮', '㉯'])
    ]
  }));


  /* ====== 145쪽 ====== */
  F('p145-practice-97', k => ({
    given: ['직사각형 ㄱㄴㄷㄹ', '100°', '65°'], ask: '각 ㄴㅅㅈ의 크기',
    steps: [
      S('각 ㄹㅂㅁ이 65°이므로 선분 ㅁㅂ이 변 ㄱㄹ과 이루는 예각을 구해요.', '선분 ㅁㅂ이 변 ㄱㄹ과 이루는 예각 = 90° − 65° = 25°', [k.by('65°', B)], ['65°']),
      S('두 선분이 만나는 곳의 100°에서 25°를 빼요. 선분 ㅇㅅ이 변 ㄱㄹ과 이루는 각이에요.', '선분 ㅇㅅ이 변 ㄱㄹ과 이루는 각 = 100° − 25° = 55°', [k.by('100°', B)], ['100°']),
      S('변 ㄱㄹ과 변 ㄴㄷ이 평행하므로 각 ㄴㅅㅈ은 이 각과 한 직선 위의 각이에요.', '각 ㄴㅅㅈ = 180° − 55° = 125°', [k.by('', R, '125°', { noCheck: true })])
    ]
  }));

  F('p145-practice-98', k => ({
    given: ['삼각형 ㄱㄴㄷ, ㄱㄹㅁ은 이등변삼각형', '선분 ㄹㅂ∥ㄱㄷ', '40°'], ask: '㉮ + ㉯의 크기',
    steps: [
      S('삼각형 ㄱㄴㄷ은 이등변삼각형이에요. 두 밑각이 같아요.', '각 ㄱㄴㄷ = (180° − 40°) ÷ 2 = 70°', [k.by('40°', B)], ['40°']),
      S('접은 각이 같고 평행선의 엇각이 같으므로 ㉮을 구해요.', '㉮ = 70° − 40° − 40° = 30°', [k.by('㉮', R, '30°', { noCheck: true })], ['㉮']),
      S('같은 방법으로 ㉯를 구해요.', '㉯ = 180° − 70° − 70° = 40°', [k.by('㉯', R, '40°', { noCheck: true })], ['㉯']),
      S('두 각을 더해요.', '㉮ + ㉯ = 30° + 40° = 70°', [k.by('㉮', R), k.by('㉯', R)], ['㉮', '㉯'])
    ]
  }));

  F('p145-practice-99', k => ({
    given: ['ㄱㄴ∥ㄷㄹ', '각 ㄴㄱㅁ + 각 ㄷㄹㅁ = 130°'], ask: '㉮의 크기',
    steps: [
      S('선분 ㄱㄴ과 ㄷㄹ이 평행하므로 엇각이 같아요.', '각 ㄱㄷㄹ = 각 ㄴㄱㅁ', [k.by('', B, '', { n: 0, noCheck: true })]),
      S('삼각형 ㅁㄷㄹ에서 두 각의 합이 130°예요.', '각 ㄷㅁㄹ = 180° − 130° = 50°', [k.by('', G, '50°', { n: 1, noCheck: true })]),
      S('㉮은 이 각과 한 직선 위의 각이에요.', '㉮ = 180° − 50° = 130°', [k.by('㉮', R, '130°', { noCheck: true })], ['㉮'])
    ]
  }));

  F('p145-practice-100', k => ({
    given: ['ㄱㄷ∥ㄹㅁ', 'ㄴㄷ⊥ㄱㅁ', '56°', '42°'], ask: '각 ㄴㄹㅁ의 크기',
    steps: [
      S('삼각형 ㄱㅁㄷ에서 각 ㄱㅁㄷ은 직각이에요.', '각 ㄱㄷㅁ = 180° − 90° − 56° = 34°', [k.by('56°', B)], ['56°']),
      S('선분 ㄹㅁ과 ㄱㄷ이 평행하므로 엇각이 같아요.', '각 ㄹㅁㄴ = 각 ㄱㄷㅁ = 34°', []),
      S('삼각형 ㄴㄹㅁ에서 세 각의 합은 180°예요.', '각 ㄴㄹㅁ = 180° − 42° − 34° = 104°', [k.by('42°', B), k.by('', R, '104°', { noCheck: true })], ['42°'])
    ]
  }));

  F('p145-practice-101', k => ({
    given: ['종이의 마주보는 변이 평행', '22°'], ask: '㉠의 크기',
    steps: [
      S('접은 선이 종이의 변과 이루는 각이 22°예요. 접은 각은 같아요.', '접힌 부분의 변이 종이의 변과 이루는 각 = 22° + 22° = 44°', [k.by('22°', B), k.by('22°', G, '22°')], ['22°']),
      S('㉠은 이 각과 한 직선 위의 각이에요.', '㉠ = 180° − 44° = 136°', [k.by('㉠', R, '136°', { noCheck: true })], ['㉠'])
    ]
  }));

  F('p145-practice-102', k => ({
    given: ['직사각형 모양의 종이', '25°'], ask: '각 ㅇㅂㅁ의 크기',
    steps: [
      S('접은 부분의 각 ㅅㅈㅁ과 각 ㄷㅁㅈ이 같아요.', '각 ㄷㅁㅈ의 이웃 각 = 90° − 25° = 65°', [k.by('25°', B)], ['25°']),
      S('삼각형 ㅂㄹㅁ에서 각 ㄹㅁㅂ을 구해요.', '각 ㄹㅁㅂ = 180° − 65° − 65° = 50°', []),
      S('삼각형 ㅂㄹㅁ에서 각 ㄹㅂㅁ을 구해요.', '각 ㄹㅂㅁ = 180° − 90° − 50° = 40°', []),
      S('각 ㅇㅂㅁ은 이 각과 한 직선 위의 각이에요.', '각 ㅇㅂㅁ = 180° − 40° = 140°', [k.by('', R, '140°', { noCheck: true })])
    ]
  }));

  F('p145-practice-103', k => ({
    given: ['직사각형 모양의 종이를 접음', '115°'], ask: '㉠의 크기',
    steps: [
      S('접힌 부분의 사각형에서 직각이 2개, 115°인 각이 1개예요.', '네 각의 합 = 360°', [k.by('115°', B)], ['115°']),
      S('나머지 한 각을 구해요.', '나머지 한 각 = 360° − 90° − 90° − 115° = 65°', []),
      S('종이의 윗변과 아랫변이 평행하므로 동위각이 같아요.', '㉠ = 65°', [k.by('㉠', R, '65°', { noCheck: true })], ['㉠'])
    ]
  }));

  F('p145-practice-104', k => ({
    given: ['직각삼각형 모양의 종이를 접음', '28°'], ask: '㉠의 크기',
    steps: [
      S('접은 선을 기준으로 접기 전의 빗변과 접은 뒤의 빗변이 대칭이에요.', '접은 뒤의 빗변과 아랫변이 이루는 각 = 28°', [k.by('28°', B)], ['28°']),
      S('접은 뒤의 변은 아랫변과 평행한 선과 위쪽으로 28°를 이뤄요.', '접기 전의 빗변이 이루는 각 = 접은 뒤와 같은 28°', []),
      S('㉠은 이 두 변 사이의 각이에요.', '㉠ = 28° + 28° = 56°', [k.by('㉠', R, '56°', { noCheck: true })], ['㉠'])
    ]
  }));

  /* ====== 146쪽 ====== */
  F('p146-practice-105', k => ({
    given: ['변 ㄱㄹ∥변 ㄴㄷ', '30°'], ask: '각 ㄹㄴㄷ의 크기',
    steps: [
      S('변 ㄱㄹ과 변 ㄴㄷ이 평행해요.', '평행선의 엇각 = 크기가 같음', [k.by('30°', B)], ['30°']),
      S('선분 ㄴㄹ이 두 평행선과 만나서 생긴 엇각이에요.', '각 ㄹㄴㄷ = 30°', [k.by('', R, '30°', { noCheck: true })])
    ]
  }));

  F('p146-practice-106', k => ({
    given: ['정삼각형의 둘레 216 cm', '똑같은 사다리꼴 3개'], ask: '사다리꼴 1개의 둘레',
    steps: [
      S('정삼각형은 세 변의 길이가 같아요.', '한 변 = 216 ÷ 3 = 72(cm)', [{ k: 't', c: [249, 325.5], s: '72 cm', col: B, size: 5 }]),
      S('정삼각형의 한 변은 사다리꼴의 긴 변 1개와 짧은 변 1개예요. 긴 변은 짧은 변의 2배예요.', '짧은 변 □ = 72 ÷ 3 = 24(cm)', [{ k: 't', c: [223, 315], s: '24', col: G, size: 5 }, { k: 't', c: [264, 313], s: '48', col: G, size: 5 }]),
      S('사다리꼴은 24 cm인 변이 3개, 48 cm인 변이 1개예요.', '사다리꼴의 둘레 = 24 × 3 + 48 = 120(cm)', [])
    ]
  }));

  F('p146-practice-107', k => ({
    given: ['사다리꼴 ㄱㄴㄷㄹ'], ask: '평행한 변',
    steps: [
      S('변 ㄱㄹ과 변 ㄴㄷ은 계속 늘여도 만나지 않아요.', '평행한 변 = 변 ㄱㄹ, 변 ㄴㄷ', [k.seg('ㄱ', 'ㄹ', G), k.seg('ㄴ', 'ㄷ', G)]),
      S('사다리꼴은 평행한 변이 한 쌍이라도 있는 사각형이에요.', '정답 = 변 ㄱㄹ과 변 ㄴㄷ', [k.seg('ㄱ', 'ㄹ', R), k.seg('ㄴ', 'ㄷ', R)])
    ]
  }));

  F('p146-practice-108', k => ({
    given: ['①~⑤ 도형'], ask: '사다리꼴이 아닌 도형',
    steps: [
      S('①, ⑤는 마주 보는 두 쌍의 변이 평행해요. 사다리꼴이에요.', '마주 보는 두 쌍의 변이 평행한 것 ①, ⑤ = 사다리꼴 (○)', [k.ring('①', G), k.ring('⑤', G)]),
      S('②, ③도 마주 보는 두 쌍의 변이 평행해요. 사다리꼴이에요.', '마주 보는 두 쌍의 변이 평행한 것 ②, ③ = 사다리꼴 (○)', [k.ring('②', G), k.ring('③', G)]),
      S('④는 평행한 변이 없어요.', '평행한 변이 없는 것 ④ = 사다리꼴이 아님 (×)', [k.ring('④', R)], ['④'])
    ]
  }));


  F('p146-practice-109', k => {
    const P = padCtx(); if (!P) return null;
    const [a, b, c, d] = P.added;
    return {
      given: ['주어진 두 선분을 두 변으로 하는 사다리꼴'], ask: '사다리꼴 완성하기',
      steps: [
        S('주어진 모눈을 아래 빈 그림판에 옮겨 그려요.', '주어진 선분 = 두 변', [P.grid('#3a3a3a')]),
        S('(1) 주어진 두 선분과 각각 평행하도록 나머지 두 변을 그어요. 직사각형이 되고, 평행한 변이 있으니 사다리꼴이에요.', '(1) 그릴 변 = 위쪽 변과 오른쪽 변', [P.conv(a, B), P.conv(b, B)]),
        S('(2) 주어진 윗변과 평행하게 아랫변을 긋고, 오른쪽 변을 이어 사각형을 완성해요.', '(2) 그릴 변 = 아랫변과 오른쪽 변', [P.conv(c, R), P.conv(d, R)])
      ]
    };
  });

  F('p146-practice-110', k => ({
    given: ['변 ㄱㄹ∥변 ㄴㄷ', '25°'], ask: '각 ㄹㄴㄷ의 크기',
    steps: [
      S('변 ㄱㄹ과 변 ㄴㄷ이 평행해요. 선분 ㄴㄹ이 만나서 생긴 엇각이에요.', '각 ㄹㄴㄷ = 각 ㄱㄹㄴ', [k.by('25°', B)], ['25°']),
      S('엇각의 크기는 같아요.', '각 ㄹㄴㄷ = 25°', [k.by('', R, '25°', { noCheck: true })])
    ]
  }));

  F('p146-practice-111', k => ({
    given: ['점선을 따라 자른 도형 가~자'], ask: '사다리꼴의 개수',
    steps: [
      S('가, 마, 바, 자는 삼각형이에요. 사다리꼴이 아니므로 ×예요.', '삼각형 = 가, 마, 바, 자 (×)', [['가', '마', '바', '자'].map(t => k.cross2(t, R))]),
      S('나, 다, 라, 아는 위아래 변이 평행한 사각형이에요.', '사다리꼴 = 나, 다, 라, 아 (○)', [['나', '다', '라', '아'].map(t => k.ring(t, G))]),
      S('사는 직사각형이에요. 마주 보는 변이 평행하므로 사다리꼴이에요.', '사다리꼴 = 나, 다, 라, 사, 아 → 5개', [['나', '다', '라', '사', '아'].map(t => k.ring(t, R))])
    ]
  }));

  F('p146-practice-112', k => ({
    given: ['사다리꼴 ㄱㄴㄷㄹ', '이등변삼각형 ㄱㄴㅁ, ㄴㅁㄷ', '직각삼각형 ㄷㄹㅁ', '68°'], ask: '각 ㄴㄱㅁ의 크기',
    steps: [
      S('삼각형 ㄴㅁㄷ은 두 변이 같은 이등변삼각형이에요.', '각 ㅁㄴㄷ = 각 ㅁㄷㄴ = (180° − 68°) ÷ 2 = 56°', [k.by('68°', B), k.ang('ㄷ', 'ㅁ', 'ㄴ', G, '56°', { noCheck: true })], ['68°']),
      S('변 ㄱㄹ과 변 ㄴㄷ이 평행하므로 엇각이 같아요.', '각 ㄴㅁㄱ = 각 ㅁㄴㄷ = 56°', [k.ang('ㅁ', 'ㄱ', 'ㄴ', G, '56°', { noCheck: true })]),
      S('삼각형 ㄱㄴㅁ은 이등변삼각형이에요.', '각 ㄴㄱㅁ = (180° − 56°) ÷ 2 = 62°', [k.ang('ㄱ', 'ㅁ', 'ㄴ', R, '62°', { noCheck: true })])
    ]
  }));


  /* ====== 147쪽 ====== */
  F('p147-practice-113', k => ({
    given: ['사다리꼴', '125°'], ask: '□의 크기',
    steps: [
      S('사다리꼴의 윗변과 아랫변은 평행해요. 평행한 두 변 사이에서 같은 쪽에 있는 두 각의 합은 180°예요.', '오른쪽 아래 안쪽 각 = 180° − 125° = 55°', [k.by('125°', B), k.comp('125°', G, '55°', { noCheck: true })], ['125°']),
      S('□는 이 안쪽 각과 일직선(180°)을 이뤄요.', '□(안쪽 각의 이웃각) = 180° − 55° = 125°', [k.by('', R, '125°', { n: 0, noCheck: true })])
    ]
  }));

  F('p147-practice-114', k => ({
    given: ['사다리꼴 ㄱㄴㄷㄹ', '변 ㄱㄹ = 변 ㄱㄴ = 변 ㄹㄷ = 변 ㄴㄷ의 12'], ask: '각 ㄱㄹㄷ의 크기',
    steps: [
      S('변 ㄴㄷ의 가운데 점을 ㅁ이라 해요. 변 ㄱㄹ과 변 ㄴㅁ이 평행하고 길이가 같아요.', '사각형 ㄱㄴㅁㄹ = 평행사변형', [k.seg('ㄱ', 'ㄹ', G), k.seg('ㄴ', 'ㄷ', B)]),
      S('변 ㄹㅁ은 변 ㄱㄴ과 길이가 같아요.', '변 ㄹㅁ = 변 ㄱㄴ = 변 ㅁㄷ = 변 ㄹㄷ', [k.seg('ㄱ', 'ㄴ', G), k.seg('ㄹ', 'ㄷ', G)]),
      S('삼각형 ㄹㅁㄷ은 세 변의 길이가 같은 정삼각형이에요.', '각 ㄹㄷㅁ = 60°', [k.ang('ㄷ', 'ㄹ', 'ㄴ', G, '60°', { noCheck: true })]),
      S('평행선 사이에서 같은 쪽 두 각의 합은 180°예요.', '각 ㄱㄹㄷ = 180° − 60° = 120°', [k.ang('ㄹ', 'ㄱ', 'ㄷ', R, '120°', { noCheck: true })])
    ]
  }));

  F('p147-practice-115', k => ({
    given: ['사각형', '점선 ①~⑤'], ask: '잘라야 하는 선',
    steps: [
      S('사다리꼴은 평행한 변이 한 쌍 있는 사각형이에요. 자른 선이 사각형의 변과 평행해야 해요.', '선 ② = 오른쪽 변과 평행 (○)', [k.ring('2', R)]),
      S('①, ⑤는 세로로 곧게 내려가고 ③, ④는 삼각형 2개로 나눠요. 사다리꼴이 되지 않아요.', '사다리꼴이 되지 않는 것 ①, ③, ④, ⑤ = ×', [['1', '3', '4', '5'].map(t => k.cross2(t, G))]),
      S('따라서 선 ②를 따라 잘라요.', '답 = ②', [k.ring('2', R, 0, 1.3)], ['②'])
    ]
  }));

  F('p147-practice-116', k => ({
    given: ['사다리꼴 ㄱㄴㄷㄹ', '45°', '17 cm', '40 cm'], ask: '변 ㄱㄹ의 길이',
    steps: [
      S('꼭짓점 ㄱ에서 변 ㄴㄷ에 수선을 그어 만나는 점을 ㅁ이라 해요. 삼각형 ㄱㄴㅁ에서 각 ㄱㅁㄴ이 90°, 각 ㄱㄴㅁ이 45°예요.', '각 ㄴㄱㅁ = 45°', [k.by('45°', B)], ['45°']),
      S('두 각이 같으므로 이등변삼각형이에요. 선분 ㄴㅁ은 선분 ㄱㅁ과 같아요.', '선분 ㄴㅁ = 선분 ㄱㅁ = 17 cm', [k.ring('17 cm', G)], ['17 cm']),
      S('변 ㄱㄹ은 선분 ㅁㄷ의 길이와 같아요.', '변 ㄱㄹ = 40 − 17 = 23 (cm)', [k.ring('40 cm', B), k.at('ㄱ', 3.6, 1.1, '23 cm', R)], ['40 cm'])
    ]
  }));

  F('p147-practice-117', k => ({
    given: ['평행사변형 ㄱㄴㄷㄹ', '8 cm', '5 cm', '55°'], ask: '(1)~(5)',
    steps: [
      S('(1) 마주 보는 변의 길이가 같아요.', '변 ㄱㄴ = 변 ㄹㄷ = 5 cm', [k.ring('5 cm', B), k.seg('ㄱ', 'ㄴ', G)], ['5 cm']),
      S('(2) 변 ㄴㄷ도 마주 보는 변과 같아요.', '변 ㄴㄷ = 변 ㄱㄹ = 8 cm', [k.ring('8 cm', B), k.seg('ㄴ', 'ㄷ', G)], ['8 cm']),
      S('(3) 이웃하는 두 각의 합이 180°예요.', '각 ㄴㄱㄹ = 180° − 55° = 125°', [k.by('55°', B), k.ang('ㄱ', 'ㄴ', 'ㄹ', G, '125°', { noCheck: true })], ['55°']),
      S('(4) 마주 보는 각의 크기가 같아요.', '각 ㄱㄴㄷ = 각 ㄱㄹㄷ = 55°', [k.ang('ㄴ', 'ㄱ', 'ㄷ', G, '55°', { noCheck: true })]),
      S('(5) 두 대각선은 서로를 반으로 나눠요.', '선분 ㄱㄷ = 3 × 2 = 6 (cm)', [k.seg('ㄱ', 'ㅁ', G), k.seg('ㅁ', 'ㄷ', G)])
    ]
  }));

  F('p147-practice-118', k => ({
    given: ['변 ㄱㄹ∥변 ㄴㄷ', '135°', '135°', '8 cm', '6 cm'], ask: '사각형 ㄱㄴㄷㄹ의 둘레',
    steps: [
      S('135°와 한 직선 위의 각이 평행선 사이의 안쪽 각이에요. 이웃하는 두 각의 합이 180°예요.', '각 ㄱㄴㄷ + 각 ㄴㄱㄹ = 180°이므로 마주 보는 변이 평행', [k.by('135°', B), k.comp('135°', G, '45°', { noCheck: true })], ['135°']),
      S('마주 보는 두 쌍의 변이 평행하므로 평행사변형이에요. 마주 보는 변의 길이가 같아요.', '변 ㄴㄷ = 8 cm, 변 ㄱㄴ = 6 cm', [k.ring('8 cm', B), k.ring('6 cm', B)]),
      S('둘레를 구해요.', '둘레 = (8 + 6) × 2 = 28 (cm)', [k.ring('8 cm', R), k.ring('6 cm', R)], ['8 cm', '6 cm'])
    ]
  }));

  F('p147-practice-119', k => ({
    given: ['평행사변형 ㄱㄴㄷㄹ', '정삼각형 ㅁㅂㄷ', '60°', '35°'], ask: '㉠의 크기',
    steps: [
      S('이웃하는 두 각의 합이 180°예요.', '각 ㄴㄷㄹ = 180° − 60° = 120°', [k.by('60°', B), k.comp('60°', G, '120°', { noCheck: true })], ['60°']),
      S('정삼각형의 한 각은 60°예요.', '각 ㅂㄷㅁ = 60°', []),
      S('각 ㄴㄷㄹ = ㉠ + 60° + 35°예요.', '㉠ = 120° − 60° − 35° = 25°', [k.by('35°', B), k.by('㉠', R, '25°', { noCheck: true })], ['35°', '㉠'])
    ]
  }));

  /* ====== 148쪽 ====== */
  F('p148-practice-120', k => ({
    given: ['평행사변형 ㄱㄴㄷㄹ, ㅁㅂㅅㅇ', '23°', '85°', '70°'], ask: '각 ㅂㅅㅇ의 크기',
    steps: [
      S('평행사변형에서 마주 보는 각의 크기가 같아요. 이웃하는 두 각의 합은 180°예요.', '각 ㄱ = 180° − 70° = 110°', [k.by('70°', B)], ['70°']),
      S('삼각형 ㄱㅂㅁ에서 각 ㄱㅁㅂ을 구해요.', '각 ㄱㅁㅂ = 180° − 110° − 23° = 47°', [k.by('23°', B)], ['23°']),
      S('삼각형 ㄹㅁㅇ에서 각 ㄹㅇㅁ을 구해요.', '각 ㄹㅇㅁ = 180° − 70° − 85° = 25°', [k.by('85°', B)], ['85°']),
      S('변 ㄱㄹ은 일직선이므로 각 ㅂㅁㅇ을 구해요.', '각 ㅂㅁㅇ = 180° − 47° − 25° = 108°', []),
      S('평행사변형 ㅁㅂㅅㅇ에서 마주 보는 각의 크기가 같아요.', '각 ㅂㅅㅇ = 각 ㅂㅁㅇ = 108°', [k.by('', R, '108°', { noCheck: true })])
    ]
  }));

  F('p148-practice-122', k => ({
    given: ['평행사변형 모양의 종이를 접음', '115°', '20°'], ask: '㉠과 ㉡의 크기',
    steps: [
      S('평행사변형에서 마주 보는 각이 같으므로 오른쪽 아래 각도 115°예요. 이웃하는 두 각의 합이 180°예요.', '오른쪽 위 각 = 180° − 115° = 65°', [k.by('115°', B)], ['115°']),
      S('접은 부분은 접기 전과 같아요. 삼각형에서 20°와 115°를 알아요.', '나머지 각 = 180° − 20° − 115° = 45°', [k.by('20°', B)], ['20°']),
      S('㉠은 이 각과 같아요.', '㉠ = 45°', [k.beside('ㄱ', 1.4, 0, '45°', R)], ['㉠']),
      S('오른쪽 변은 일직선이에요. 오른쪽 위 꼭짓점의 작은 삼각형에서 구해요.', '위의 각 = 90°, ㉡ = 180° − 65° − 90° = 25°', [k.beside('ㄴ', 1.4, 0, '25°', R)], ['㉡'])
    ]
  }));

  F('p148-practice-123', k => ({
    given: ['평행사변형 ㄱㄴㄷㄹ', '변 ㄱㄹ − 변 ㄱㄴ = 4 cm', '네 변의 합 = 48 cm'], ask: '변 ㄹㄷ의 길이',
    steps: [
      S('마주 보는 변의 길이가 같아요. 네 변의 합이 48 cm이므로 이웃하는 두 변의 합을 구해요.', '변 ㄱㄹ + 변 ㄱㄴ = 48 ÷ 2 = 24 (cm)', [k.seg('ㄱ', 'ㄹ', B), k.seg('ㄱ', 'ㄴ', G)]),
      S('합이 24 cm이고 차가 4 cm예요.', '변 ㄱㄹ = (24 + 4) ÷ 2 = 14 (cm), 변 ㄱㄴ = (24 − 4) ÷ 2 = 10 (cm)', [{ k: 't', c: [207, 80], s: '14 cm', col: B, size: 24 }, { k: 't', c: [40, 140], s: '10 cm', col: G, size: 24 }]),
      S('변 ㄹㄷ은 변 ㄱㄴ과 마주 보는 변이에요.', '변 ㄹㄷ = 변 ㄱㄴ = 10 cm', [k.seg('ㄹ', 'ㄷ', R), { k: 't', c: [332, 140], s: '10 cm', col: R, size: 24 }])
    ]
  }));

  F('p148-practice-124', k => ({
    given: ['정삼각형 ㄱㄴㄷ와 평행사변형 ㄱㄷㄹㅁ', '변 ㄱㅁ = 변 ㄱㄴ × 2', '8 cm'], ask: '사다리꼴 ㄱㄴㄹㅁ의 둘레',
    steps: [
      S('삼각형 ㄱㄴㄷ은 정삼각형이에요. 세 변의 길이가 같아요.', '변 ㄱㄴ = 변 ㄴㄷ = 변 ㄱㄷ = 8 cm', [{ k: 't', c: [70, 110], s: '8', col: B, size: 22 }, { k: 't', c: [127, 218], s: '8', col: B, size: 22 }, { k: 't', c: [175, 110], s: '8', col: B, size: 22 }]),
      S('변 ㄱㅁ은 변 ㄱㄴ의 2배이고, 마주 보는 변 ㄷㄹ도 같아요.', '변 ㄱㅁ = 8 × 2 = 16 (cm), 변 ㄷㄹ = 16 cm', [k.seg('ㄱ', 'ㅁ', G), k.seg('ㄷ', 'ㄹ', G), { k: 't', c: [270, 32], s: '16', col: G, size: 22 }]),
      S('사다리꼴의 네 변을 더해요. 변 ㄴㄹ = 8 + 16 = 24 (cm)예요.', '사다리꼴의 둘레 = 8 + 24 + 8 + 16 = 56 (cm)', [k.ring('8 cm', R)], ['8 cm'])
    ]
  }));

  F('p148-practice-125', k => ({
    given: ['70°', '70°', '40°', '9 cm', '8 cm', '5 cm'], ask: '사다리꼴 ㄱㄴㄷㄹ의 둘레',
    steps: [
      S('70°와 70°는 같은 위치의 각이에요. 변 ㄱㄴ과 선분 ㅁㄷ이 평행하고, 변 ㄱㅁ과 변 ㄴㄷ도 평행해요.', '사각형 ㄱㄴㄷㅁ = 평행사변형', [k.by('70°', B, '70°', { n: 0 }), k.by('70°', B, '70°', { n: 1 })], ['70°']),
      S('마주 보는 변의 길이가 같아요.', '변 ㄱㅁ = 변 ㄴㄷ = 5 cm, 변 ㄱㄴ = 선분 ㅁㄷ = 8 cm', [k.ring('5 cm', G), k.ring('8 cm', G)]),
      S('삼각형 ㅁㄷㄹ에서 두 각이 70°, 40°이므로 나머지 각도 70°예요. 이등변삼각형이에요.', '변 ㄷㄹ = 변 ㅁㄹ = 9 cm', [k.by('40°', B), k.ring('9 cm', G)], ['40°']),
      S('변 ㄱㄹ = 5 + 9 = 14 (cm)이므로 둘레를 구해요.', '사다리꼴의 둘레 = 14 + 8 + 5 + 9 = 36 (cm)', [k.ring('9 cm', R), k.ring('8 cm', R), k.ring('5 cm', R)])
    ]
  }));

  F('p148-practice-126', k => ({
    given: ['평행사변형 ㄱㄴㄷㄹ', '65°', '7 cm', '7 cm'], ask: '각 ㄹㄷㅁ의 크기',
    steps: [
      S('마주 보는 변의 길이가 같으므로 변 ㄱㄴ = 변 ㄹㄷ = 7 cm예요. 선분 ㄴㅁ도 7 cm예요.', '변 ㄱㄴ = 선분 ㄴㅁ = 7 cm → 이등변삼각형', [k.ring('7 cm', B, 0), k.ring('7 cm', B, 1)]),
      S('이등변삼각형에서 길이가 같은 두 변 사이에 있지 않은 두 각이 같아요.', '각 ㄴㅁㄱ = 각 ㄴㄱㅁ = 65°', [k.by('65°', B)], ['65°']),
      S('평행사변형에서 이웃하는 두 각의 합이 180°예요.', '각 ㄱㄴㅁ = 180° − 65° − 65° = 50°', []),
      S('평행사변형에서 각 ㄴ과 각 ㄹㄷㄴ은 이웃하는 각이고, 점 ㅁ은 변 ㄴㄷ 위에 있어요.', '각 ㄹㄷㅁ = 180° − 50° = 130°', [k.by('', R, '130°', { n: 0, noCheck: true })])
    ]
  }));


  F('p148-practice-127', k => {
    const P = padCtx(); if (!P) return null;
    const L = P.lat, r = P.cell * .24;
    const pg = (a, b, c, e, col) => [[a, b], [b, c], [c, e], [e, a]].map(([u, v]) => P.KK.line(P.on, L(...u), L(...v), col, 2));
    const ring = (q, col) => P.KK.circle(P.on, L(...q), r, col, { fill: 0, w: 2.4 });
    const A = [5, 1], Bp = [4, 5], C = [8, 5];
    return {
      given: ['점판 위의 세 점'], ask: '평행사변형이 되도록 나머지 한 점 찾기',
      steps: [
        S('주어진 점판을 아래 빈 점판에 그대로 옮겨 그려요.', '주어진 세 점 = 위쪽, 왼쪽 아래, 오른쪽 아래', [P.grid('#3a3a3a')]),
        S('위쪽 점을 가운데로 정하고 나머지 두 점과 이어요. 나머지 한 점은 아래쪽이에요.', '위쪽 점의 맞은편 꼭짓점 = 오른쪽 7칸째, 아래 9칸째', [pg(Bp, A, C, [7, 9], B), ring([7, 9], B)]),
        S('오른쪽 아래 점이 가운데이면 나머지 한 점은 왼쪽 위예요.', '오른쪽 아래 점의 맞은편 꼭짓점 = 왼쪽 위', [pg(A, C, Bp, [1, 1], G), ring([1, 1], G)]),
        S('왼쪽 아래 점이 가운데이면 나머지 한 점은 오른쪽 위예요.', '왼쪽 아래 점의 맞은편 꼭짓점 = 오른쪽 위', [pg(A, Bp, C, [9, 1], R), ring([9, 1], R)]),
        S('세 가지 경우를 모두 찾았어요.', '나머지 꼭짓점 = 3곳', [])
      ]
    };
  });

  /* ====== 149쪽 ====== */
  F('p149-practice-128', k => ({
    given: ['평행사변형 ㄱㄴㄷㄹ', '29°', '116°'], ask: '각 ㄱㅁㄹ의 크기',
    steps: [
      S('평행사변형에서 이웃하는 두 각의 합은 180°예요.', '각 ㄱㄹㄷ = 180° − 116° = 64°', [k.by('116°', B), k.comp('116°', G, '64°', { noCheck: true })], ['116°']),
      S('삼각형 ㄱㅁㄹ의 세 각의 합은 180°예요.', '각 ㄱㅁㄹ = 180° − 29° − 64° = 87°', [k.by('29°', B), k.by('', R, '87°', { noCheck: true })], ['29°'])
    ]
  }));

  F('p149-practice-129', k => ({
    given: ['평행사변형 ㄱㄴㄷㄹ', '변 ㄴㄷ = 10 cm', '변 ㄷㄹ = 6 cm', '60°'], ask: '사다리꼴 ㅁㄴㄷㄹ의 둘레',
    steps: [
      S('평행사변형에서 마주 보는 각의 크기가 같아요. 엇각도 같아요.', '삼각형 ㄱㄴㅁ의 세 각 = 60°', [k.by('60°', B, '60°', { n: 0 }), k.by('60°', B, '60°', { n: 1 })], ['60°']),
      S('세 각이 모두 60°인 정삼각형이에요. 변 ㄱㅁ = 선분 ㄴㅁ = 변 ㄱㄴ = 6 cm예요.', '선분 ㄴㅁ = 6 cm', [k.seg('ㄴ', 'ㅁ', G), k.ring('6 cm', G)], ['6 cm']),
      S('변 ㄱㄹ = 변 ㄴㄷ = 10 cm이므로 변 ㅁㄹ을 구해요.', '변 ㅁㄹ = 10 − 6 = 4 (cm)', [k.ring('10 cm', B), k.seg('ㅁ', 'ㄹ', R)], ['10 cm']),
      S('사다리꼴의 네 변을 더해요.', '사다리꼴의 둘레 = 6 + 10 + 6 + 4 = 26 (cm)', [k.ring('6 cm', R), k.ring('10 cm', R)])
    ]
  }));

  F('p149-practice-130', k => ({
    given: ['사다리꼴 ㄱㄴㄷㄹ', '선분 ㄱㄴ∥선분 ㄹㅁ', '5 cm', '13 cm', '120°', '60°'], ask: '네 변의 길이의 합',
    steps: [
      S('선분 ㄱㄴ과 ㄹㅁ이 평행하고 변 ㄱㄹ과 변 ㄴㄷ(변 ㄴㅁ)도 평행해요. 사각형 ㄱㄴㅁㄹ은 평행사변형이에요.', '선분 ㄴㅁ = 변 ㄱㄹ = 5 cm', [k.seg('ㄴ', 'ㅁ', G), k.ring('5 cm', B)], ['5 cm']),
      S('선분 ㅁㄷ의 길이를 구해요.', '선분 ㅁㄷ = 13 − 5 = 8 (cm)', [k.ring('13 cm', B), k.seg('ㅁ', 'ㄷ', G)], ['13 cm']),
      S('120°와 이웃하는 각이 60°이므로 삼각형 ㄹㅁㄷ은 정삼각형이에요.', '변 ㄹㄷ = 선분 ㅁㄷ = 8 cm, 변 ㄱㄴ = 선분 ㄹㅁ = 8 cm', [k.by('120°', B), k.by('60°', B), k.seg('ㄹ', 'ㄷ', R)], ['120°', '60°']),
      S('네 변을 더해요.', '둘레 = 8 + 13 + 8 + 5 = 34 (cm)', [k.ring('5 cm', R), k.ring('13 cm', R)])
    ]
  }));

  F('p149-practice-131', k => ({
    given: ['직사각형 모양의 종이 2장', '65°'], ask: '㉠의 크기',
    steps: [
      S('종이의 변끼리 평행하므로 겹친 부분은 평행사변형이에요.', '겹친 부분 = 평행사변형', [k.by('65°', B)], ['65°']),
      S('마주 보는 각의 크기가 같아요. 왼쪽 꼭짓점이 65°이면 오른쪽 꼭짓점도 65°예요.', '오른쪽 꼭짓점의 각 = 65°', [k.by('', G, '65°', { noCheck: true })]),
      S('㉠은 이 각과 맞꼭지각이에요.', '㉠ = 65°', [k.beside('ㄱ', 1.6, 0, '65°', R)], ['㉠'])
    ]
  }));

  F('p149-practice-132', k => ({
    given: ['사다리꼴 ㄱㄴㄷㄹ', '변 ㄱㄴ∥변 ㄹㅁ', '8 cm', '10 cm', '15 cm'], ask: '변 ㅁㄷ의 길이',
    steps: [
      S('변 ㄱㄴ과 선분 ㄹㅁ이 평행하고 변 ㄱㄹ과 변 ㄴㅁ(변 ㄴㄷ)도 평행해요.', '사각형 ㄱㄴㅁㄹ = 평행사변형', [k.seg('ㄱ', 'ㄹ', G), k.seg('ㄴ', 'ㅁ', G)]),
      S('마주 보는 변의 길이가 같아요.', '선분 ㄴㅁ = 변 ㄱㄹ = 8 cm', [k.ring('8 cm', B)], ['8 cm']),
      S('변 ㄴㄷ의 길이에서 선분 ㄴㅁ을 빼요.', '변 ㅁㄷ = 15 − 8 = 7 (cm)', [k.ring('15 cm', B), k.seg('ㅁ', 'ㄷ', R), k.at('ㅁ', 2.6, 1.3, '7 cm', R)], ['15 cm'])
    ]
  }));

  F('p149-practice-133', k => ({
    given: ['평행사변형과 이등변삼각형을 붙임', '40°'], ask: '각 ㄴㄷㄹ의 크기',
    steps: [
      S('이등변삼각형 ㅁㄷㄹ에서 두 밑각이 같아요.', '각 ㄷㅁㄹ = 각 ㅁㄹㄷ = 40°, 각 ㅁㄷㄹ = 180° − 40° − 40° = 100°', [k.by('40°', B)], ['40°']),
      S('변 ㄱㄹ과 변 ㄴㄷ이 평행하므로 엇각이 같아요.', '각 ㄴㄷㅁ = 각 ㄷㅁㄹ = 40°', [k.ang('ㄷ', 'ㅁ', 'ㄴ', G, '40°', { noCheck: true })]),
      S('두 각을 더해요.', '각 ㄴㄷㄹ = 각 ㄴㄷㅁ + 각 ㅁㄷㄹ = 40° + 100° = 140°', [k.by('', R, '140°', { noCheck: true })])
    ]
  }));

  F('p149-practice-134', k => ({
    given: ['평행사변형 ㄱㄴㄷㄹ', '각 ㄱㄴㅁ = 각 ㄷㄴㅁ', '60°'], ask: '각 ㄴㅁㄹ의 크기',
    steps: [
      S('평행사변형에서 마주 보는 각의 크기가 같아요.', '각 ㄱㄴㄷ = 각 ㄱㄹㄷ = 60°', [k.by('60°', B)], ['60°']),
      S('각 ㄱㄴㅁ과 각 ㄷㄴㅁ이 같으므로 반으로 나눠요.', '각 ㄷㄴㅁ = 60° ÷ 2 = 30°', [k.by('', G, '30°', { n: 0, noCheck: true }), k.by('', G, '30°', { n: 1, noCheck: true })]),
      S('변 ㄱㄹ과 변 ㄴㄷ이 평행하므로 이웃하는 두 각 ㄴㅁㄹ과 ㅁㄴㄷ의 합은 180°예요.', '각 ㄴㅁㄹ = 180° − 30° = 150°', [k.by('', R, '150°', { n: 2, noCheck: true })])
    ]
  }));

  F('p149-practice-135', k => ({
    given: ['평행사변형 모양의 종이를 접음', '40°'], ask: '각 ㄴㄷㄹ의 크기',
    steps: [
      S('이웃하는 두 각의 합이 180°예요. 40°의 이웃하는 각이 오른쪽 아래 각이에요.', '오른쪽 아래 각 = 180° − 40° = 140°', [k.by('40°', B)], ['40°']),
      S('접는 선은 이 각을 반으로 나눠요.', '접는 선과 아래쪽 변이 이루는 각 = 40° ÷ 2 = 20°', []),
      S('접힌 부분의 삼각형에서 세 각의 합은 180°예요.', '꼭짓점 ㄷ의 각 = 180° − 20° − 140° = 20°', []),
      S('변 ㄷㄹ은 일직선이에요.', '각 ㄴㄷㄹ = 180° − 20° = 160°', [k.by('', R, '160°', { noCheck: true })])
    ]
  }));

  /* ====== 150쪽 ====== */
  F('p150-practice-136', k => ({
    given: ['평행사변형 ㄱㄴㄷㄹ', '65°', '65°', '9 cm', '4 cm'], ask: '변 ㄱㄹ의 길이',
    steps: [
      S('평행사변형에서 마주 보는 각이 같아요.', '각 ㄴ = 각 ㄹ = 65°', [k.by('65°', B, '65°', { n: 0 }), k.by('65°', B, '65°', { n: 1 })], ['65°']),
      S('삼각형 ㄱㄴㅁ에서 두 각이 65°로 같으므로 이등변삼각형이에요.', '선분 ㄴㅁ = 선분 ㄱㅁ = 9 cm', [k.ring('9 cm', G)], ['9 cm']),
      S('변 ㄴㄷ의 길이를 구해요.', '변 ㄴㄷ = 9 + 4 = 13 (cm)', [k.ring('4 cm', G), k.seg('ㄴ', 'ㄷ', B)], ['4 cm']),
      S('마주 보는 변의 길이가 같아요.', '변 ㄱㄹ = 변 ㄴㄷ = 13 cm', [k.seg('ㄱ', 'ㄹ', R)])
    ]
  }));

  F('p150-practice-137', k => ({
    given: ['직사각형 ㄱㄴㄷㄹ', '5 cm', '12 cm'], ask: '사각형 ㄱㄴㄷㄹ의 네 변의 길이의 합',
    steps: [
      S('사각형 ㄱㄴㄷㄹ은 직사각형이에요. 마주 보는 변의 길이가 같아요.', '변 ㄱㄹ = 변 ㄴㄷ = 12 cm', [k.ring('12 cm', B), k.seg('ㄱ', 'ㄹ', G)], ['12 cm']),
      S('변 ㅁㄹ은 평행사변형의 변이에요.', '변 ㄱㅁ = 12 − 5 = 7 (cm)', [k.ring('5 cm', B), k.seg('ㄱ', 'ㅁ', R)], ['5 cm']),
      S('삼각형 ㄱㄴㅁ은 각 ㄱ이 직각인 이등변삼각형이에요. 변 ㄱㄴ과 변 ㄱㅁ이 같아요.', '변 ㄱㄴ = 변 ㄷㄹ = 7 cm', [k.seg('ㄱ', 'ㄴ', R), k.seg('ㄷ', 'ㄹ', R)]),
      S('네 변을 더해요.', '둘레 = (12 + 7) × 2 = 38 (cm)', [k.ring('12 cm', R)])
    ]
  }));

  F('p150-practice-138', k => ({
    given: ['사다리꼴', '7 cm', '6 cm', '8 cm', '13 cm'], ask: '남은 도형의 모든 변의 길이의 합',
    steps: [
      S('평행사변형의 한 변은 윗변과 같은 7 cm예요. 다른 한 변은 옆변 중 하나와 평행하게 잘라요.', '둘레가 가장 큰 경우 = 8 cm인 옆변과 평행하게 자르기', [k.ring('7 cm', B), k.ring('8 cm', B)], ['7 cm', '8 cm']),
      S('남은 도형은 세 변이 6 cm, 8 cm이고 아랫변에 남은 길이는 13 − 7 = 6 (cm)예요.', '남은 도형의 세 변 = 6, 8, 6', [k.ring('6 cm', G), k.beside('13 cm', 0, 1.4, '(6 cm)', G)], ['6 cm']),
      S('모든 변의 길이의 합을 구해요.', '모든 변의 길이의 합 = 6 + 8 + 6 = 20 (cm)', [k.ring('6 cm', R), k.ring('8 cm', R)])
    ]
  }));


  F('p150-practice-139', k => ({
    given: ['평행사변형 ㄱㄴㄷㄹ', '선분 ㄴㅁ = 선분 ㅁㄷ', '14 cm', '7 cm', '60°'], ask: '각 ㄱㄹㄴ의 크기',
    steps: [
      S('평행사변형에서 마주 보는 변의 길이가 같아요. 선분 ㄴㅁ과 선분 ㅁㄷ도 같아요.', '변 ㄴㄷ = 변 ㄱㄹ = 14 cm, 선분 ㄴㅁ = 선분 ㅁㄷ = 7 cm', [k.ring('14 cm', B), k.ring('7 cm', B)], ['14 cm', '7 cm']),
      S('마주 보는 각의 크기가 같으므로 각 ㄴㄷㄹ = 60°예요. 삼각형 ㄹㅁㄷ은 정삼각형이에요.', '선분 ㅁㄹ = 7 cm, 각 ㄹㅁㄷ = 60°', [k.by('60°', B)], ['60°']),
      S('삼각형 ㄴㅁㄹ은 두 변이 같은 이등변삼각형이에요.', '각 ㄴㅁㄹ = 180° − 60° = 120°, 각 ㅁㄹㄴ = (180° − 120°) ÷ 2 = 30°', []),
      S('변 ㄱㄹ과 변 ㄴㄷ이 평행하므로 엇각이 같아요.', '각 ㄱㄹㄴ = 각 ㅁㄴㄹ = 30°', [k.by('', R, '30°', { noCheck: true })])
    ]
  }));

  F('p150-practice-140', k => ({
    given: ['마름모 ㄱㄴㄷㄹ', '30°'], ask: '(2) 각 ㄹㄱㅁ (3) 각 ㄴㄹㄷ',
    steps: [
      S('(2) 마름모의 두 대각선은 서로 수직으로 만나요. 삼각형 ㄱㄴㅁ에서 각 ㄱㅁㄴ이 90°예요.', '각 ㄱㄴㅁ = 30°, 각 ㄱㅁㄴ = 90°', [k.by('30°', B)], ['30°']),
      S('삼각형의 세 각의 합이 180°예요.', '각 ㄴㄱㅁ = 180° − 90° − 30° = 60°', [k.by('', R, '60°', { noCheck: true })]),
      S('(3) 마름모의 대각선은 각을 반으로 나눠요. 삼각형 ㄴㄹㄷ은 변 ㄴㄷ과 변 ㄹㄷ이 같은 이등변삼각형이에요.', '각 ㄴㄹㄷ = 30°', [k.ang('ㄹ', 'ㄴ', 'ㄷ', G, '30°', { noCheck: true })])
    ]
  }));

  F('p150-practice-141', k => ({
    given: ['정사각형, 평행사변형, 마름모를 이어 붙임', '13 cm', '9 cm'], ask: '도형 전체의 둘레',
    steps: [
      S('삼각형 ㄱㄴㄷ은 정삼각형이에요. 세 변이 모두 9 cm예요.', '변 ㄴㄷ = 변 ㄱㄷ = 변 ㄴㄱ = 9 cm', [k.ring('9 cm', B), k.seg('ㄴ', 'ㄱ', G), k.seg('ㄴ', 'ㄷ', G)], ['9 cm']),
      S('평행사변형에서 마주 보는 변의 길이가 같아요.', '변 ㄷㄹ = 변 ㄱㅅ = 13 cm, 변 ㅅㄹ = 변 ㄱㄷ = 9 cm', [k.ring('13 cm', B), k.seg('ㄷ', 'ㄹ', G)], ['13 cm']),
      S('마름모는 네 변의 길이가 같아요. 변 ㅅㄹ이 9 cm이므로 모든 변이 9 cm예요.', '변 ㅅㅂ = 변 ㅂㅁ = 변 ㅁㄹ = 9 cm', [k.seg('ㅅ', 'ㅂ', R), k.seg('ㅂ', 'ㅁ', R), k.seg('ㅁ', 'ㄹ', R)]),
      S('바깥쪽 변을 모두 더해요.', '바깥쪽 변의 합 = 9 + 13 + 9 + 9 + 9 + 13 + 9 = 71 (cm)', [k.ring('13 cm', R), k.ring('9 cm', R)])
    ]
  }));

  F('p150-practice-142', k => ({
    given: ['마름모 ㄱㄴㄷㄹ', '삼각형 ㄴㄹㅁ은 직각이등변삼각형', '80°'], ask: '㉮와 ㉯의 차',
    steps: [
      S('마름모에서 마주 보는 각의 크기가 같아요. 삼각형 ㄱㄴㄹ은 이등변삼각형이에요.', '각 ㄴㄱㄹ = 80°, 각 ㄱㄴㄹ = (180° − 80°) ÷ 2 = 50°', [k.by('80°', B)], ['80°']),
      S('삼각형 ㄴㄹㅁ은 한 각이 직각인 이등변삼각형이에요.', '각 ㅁㄴㄹ = 45°, ㉮ = 50° − 45° = 5°', []),
      S('㉯는 맞꼭지각을 이용해서 삼각형으로 구해요.', '㉯ = 180° − 85° = 95°', [k.by('', R, '95°', { n: 0, noCheck: true })]),
      S('두 각의 차를 구해요.', '두 각의 차 = 95° − 5° = 90°', [])
    ]
  }));

  /* ====== 151쪽 ====== */
  F('p151-practice-144', k => ({
    given: ['마름모와 직사각형', '8 cm', '10 cm', '직사각형의 가로 = 세로의 2배'], ask: '만든 도형의 둘레',
    steps: [
      S('8 cm는 마름모의 한 대각선의 반이에요. 마름모의 가로 대각선은 8 × 2 = 16 (cm)예요.', '직사각형의 가로 = 16 cm, 세로 = 16 ÷ 2 = 8 (cm)', [k.ring('8 cm', B)], ['8 cm']),
      S('10 cm는 마름모의 한 변이에요.', '마름모의 위쪽 두 변 = 10 + 10 = 20 (cm)', [k.ring('10 cm', B)], ['10 cm']),
      S('직사각형의 왼쪽 세로, 아래쪽 가로, 오른쪽 세로를 더해요.', '세 변의 합 = 20 + 8 + 16 + 8 = 52 (cm)', [k.ring('8 cm', R), k.ring('10 cm', R)])
    ]
  }));

  F('p151-practice-145', k => ({
    given: ['직사각형 종이를 2번 접어서 가위로 자름'], ask: '관계없는 것',
    steps: [
      S('직사각형 종이를 가운데 선을 따라 2번 접은 뒤 가위로 자르고 펼쳐요.', '펼친 도형 = 네 변의 길이가 모두 같은 사각형', []),
      S('마지막에 생긴 도형은 네 변의 길이가 모두 같아요.', '펼친 도형의 이름 = 마름모', [{ k: 't', c: [607, 86], s: '마름모', col: R, size: 20 }]),
      S('마름모는 사다리꼴, 평행사변형이에요. 네 각이 같지 않으므로 정사각형, 직사각형이 아니에요.', '관계없는 것 = ①, ②', [{ k: 't', c: [607, 108], s: '① ② 아님 (×)', col: R, size: 26 }], [])
    ]
  }));

  F('p151-practice-148', k => ({
    given: ['마름모 ㄱㄴㄷㄹ', '각 ㄴㄷㄹ − 각 ㄷㄹㄱ = 60°', '선분 ㄱㄷ = 21 cm'], ask: '사각형 ㄱㄴㄷㄹ의 둘레',
    steps: [
      S('마름모에서 이웃하는 두 각의 합은 180°예요. 두 각의 차는 60°예요.', '각 ㄷㄹㄱ = (180° − 60°) ÷ 2 = 60°, 각 ㄴㄷㄹ = 120°', [k.ang('ㄹ', 'ㄷ', 'ㄱ', G, '60°', { noCheck: true }), k.ang('ㄷ', 'ㄴ', 'ㄹ', B, '120°', { noCheck: true })]),
      S('삼각형 ㄱㄹㄷ은 변 ㄹㄱ과 변 ㄹㄷ이 같은 이등변삼각형이에요. 한 각이 60°이므로 정삼각형이에요.', '마름모의 한 변 = 선분 ㄱㄷ = 21 cm', [k.seg('ㄱ', 'ㄷ', R)]),
      S('네 변의 길이가 같아요.', '둘레 = 21 × 4 = 84 (cm)', [k.seg('ㄱ', 'ㄴ', R), k.seg('ㄴ', 'ㄷ', R), k.seg('ㄷ', 'ㄹ', R), k.seg('ㄹ', 'ㄱ', R)])
    ]
  }));

  F('p151-practice-149', k => ({
    given: ['정삼각형 ㄱㄴㄷ, ㄹㄴㅁ, ㅂㅁㄷ', '마름모 ㄱㄹㅁㅂ', '삼각형 ㄱㄴㄷ의 둘레 = 24 cm'], ask: '마름모의 한 변의 길이',
    steps: [
      S('정삼각형 ㄱㄴㄷ은 세 변의 길이가 같아요.', '한 변 = 24 ÷ 3 = 8 (cm)', [k.seg('ㄴ', 'ㄷ', B), k.seg('ㄱ', 'ㄴ', B), k.seg('ㄱ', 'ㄷ', B)]),
      S('마름모의 한 변을 □ cm라 해요. 정삼각형 ㄹㄴㅁ에서 변 ㄹㄴ = 변 ㄹㅁ = □예요.', '변 ㄱㄴ = 변 ㄱㄹ + 변 ㄹㄴ = □ + □', [k.seg('ㄹ', 'ㅁ', G), k.seg('ㄱ', 'ㄹ', G)]),
      S('□ × 2 = 8이에요.', '한 변 □ = 8 ÷ 2 = 4 (cm)', [k.seg('ㄱ', 'ㄹ', R), k.seg('ㄹ', 'ㅁ', R), k.seg('ㅁ', 'ㅂ', R), k.seg('ㅂ', 'ㄱ', R)])
    ]
  }));

  F('p151-practice-150', k => ({
    given: ['평행사변형 ㄱㄴㄷㅂ', '마름모 ㅂㄷㄹㅁ', '둘레 = 72 cm', '24 cm'], ask: '마름모 ㅂㄷㄹㅁ의 둘레',
    steps: [
      S('평행사변형에서 (변 ㄴㄷ + 변 ㅂㄷ) × 2 = 72예요.', '변 ㄴㄷ + 변 ㅂㄷ = 72 ÷ 2 = 36 (cm)', [k.seg('ㄴ', 'ㄷ', B), k.seg('ㅂ', 'ㄷ', G)]),
      S('변 ㄴㄷ이 24 cm이므로 변 ㅂㄷ을 구해요.', '변 ㅂㄷ = 36 − 24 = 12 (cm)', [k.ring('24 cm', B), k.seg('ㅂ', 'ㄷ', R)], ['24 cm']),
      S('마름모는 네 변의 길이가 같아요.', '둘레 = 12 × 4 = 48 (cm)', [k.seg('ㅂ', 'ㄷ', R), k.seg('ㄷ', 'ㄹ', R), k.seg('ㄹ', 'ㅁ', R), k.seg('ㅁ', 'ㅂ', R)])
    ]
  }));


  /* ====== 152쪽 이전 ====== */
  F('p151-practice-151', k => ({
    given: ['가∥나', '똑같은 마름모 2개', '39°'], ask: '㉠과 ㉡의 크기의 차',
    steps: [
      S('마름모의 가로 대각선은 가, 나와 평행해요. 마름모의 대각선은 각을 반으로 나눠요.', '아래 꼭짓점에서 변과 나가 이루는 각 = 39°', [k.by('39°', B)], ['39°']),
      S('엇각이 같으므로 ㉡은 가로 대각선이 반으로 나눈 두 각의 합이에요.', '㉡ = 39° × 2 = 78°', [k.by('', G, '78°', { n: 1, noCheck: true })]),
      S('마름모에서 이웃하는 두 각의 합은 180°예요.', '㉠ = 180° − 78° = 102°', [k.by('', R, '102°', { n: 0, noCheck: true })]),
      S('두 각의 차를 구해요.', '㉠ − ㉡ = 102° − 78° = 24°', [])
    ]
  }));

  /* ====== 152쪽 ====== */
  F('p152-practice-152', k => ({
    given: ['마름모 ㄱㄴㄷㄹ', '정삼각형 ㄱㄹㅂ', '이등변삼각형 ㄱㄴㅁ', '30°'], ask: '각 ㄱㄴㄷ의 크기',
    steps: [
      S('삼각형 ㄱㄴㅁ은 변 ㄴㄱ과 변 ㄴㅁ의 길이가 같은 이등변삼각형이에요. 두 각이 같아요.', '각 ㄴㅁㄱ = 각 ㄴㄱㅁ = 30°', [k.by('30°', B)], ['30°']),
      S('정삼각형 ㄱㄹㅂ의 한 각은 60°예요.', '각 ㄹㄱㅂ = 60° = 각 ㄹㄱㄴ + 30°, 각 ㄹㄱㄴ = 30°', []),
      S('마름모에서 이웃하는 두 각의 합은 180°예요.', '각 ㄱㄴㄷ = 180° − 30° = 150°', [k.by('', R, '150°', { noCheck: true })])
    ]
  }));

  F('p152-practice-153', k => ({
    given: ['마름모 ㄱㄷㄹㅁ', '정삼각형 ㄱㄴㄷ'], ask: '각 ㄱㄹㅁ의 크기',
    steps: [
      S('삼각형 ㄱㄴㄷ은 정삼각형이에요.', '각 ㄱㄷㄴ = 60°, 각 ㄱㄷㄹ = 180° − 60° = 120°', [k.ang('ㄷ', 'ㄱ', 'ㄴ', B, '60°', { noCheck: true })]),
      S('삼각형 ㄱㄷㄹ에서 마름모의 변 ㄷㄱ과 변 ㄷㄹ의 길이가 같아요. 이등변삼각형이에요.', '각 ㄷㄹㄱ = (180° − 120°) ÷ 2 = 30°', [k.by('', G, '30°', { noCheck: true })]),
      S('마름모의 대각선은 각을 반으로 나눠요.', '각 ㄱㄹㅁ = 각 ㄷㄹㅁ ÷ 2 = 60° ÷ 2 = 30°', [k.by('', R, '30°', { noCheck: true })])
    ]
  }));

  F('p152-practice-154', k => ({
    given: ['크기가 같은 마름모 11장', '한 변 14 cm', '겹친 부분은 모양과 크기가 같음'], ask: '겹친 부분의 둘레의 합',
    steps: [
      S('이웃한 두 마름모는 가로로 한 마름모의 절반만큼 어긋나 겹쳐요. 겹친 부분은 작은 마름모예요.', '겹친 부분의 한 변 = 14 ÷ 2 = 7 (cm)', [{ k: 't', c: [368, 138], s: '겹친 부분 = 작은 마름모', col: B, size: 12 }]),
      S('겹친 부분 마름모 한 개의 둘레를 구해요.', '마름모 한 개의 둘레 = 7 × 4 = 28 (cm)', []),
      S('마름모 11장을 겹쳐 놓았으므로 겹친 곳은 11 − 1 = 10(곳)이에요.', '겹친 10곳의 둘레 = 28 × 10 = 280 (cm)', [{ k: 't', c: [368, 138], s: '10곳', col: R, size: 12 }])
    ]
  }));

  F('p152-practice-156', k => ({
    given: ['직사각형 ㄱㄴㄷㄹ', '마름모 ㅁㅂㅅㅇ', '30°'], ask: '각 ㄱㅂㅁ의 크기',
    steps: [
      S('30°는 각 ㅁㅇㅅ의 크기예요. 마름모에서 마주 보는 각의 크기가 같아요.', '각 ㅁㅂㅅ = 30°', [k.by('30°', B)], ['30°']),
      S('마름모의 대각선 ㅂㅇ은 각을 반으로 나눠요.', '각 ㅁㅂㅇ = 30° ÷ 2 = 15°', []),
      S('대각선 ㅂㅇ과 변 ㄱㅂ이 수직이므로 각 ㄱㅂㅇ은 직각이에요.', '각 ㄱㅂㅁ = 90° − 15° = 75°', [k.by('', R, '75°', { noCheck: true })])
    ]
  }));

  F('p152-practice-157', k => ({
    given: ['변 ㅁㄷ = 변 ㄷㄹ인 삼각형', '마름모 ㄱㄴㄷㅁ', '120°', '6 cm'], ask: '사다리꼴 ㄱㄴㄷㄹ의 네 변의 길이의 합',
    steps: [
      S('마름모는 네 변의 길이가 같아요. 변 ㄷㄹ = 변 ㅁㄷ = 6 cm이므로 마름모의 한 변은 6 cm예요.', '마름모의 한 변 = 6 cm', [k.ring('6 cm', B)], ['6 cm']),
      S('마름모에서 마주 보는 각의 크기가 같아요. 변 ㄱㄹ은 일직선이에요.', '각 ㄱㅁㄷ = 120°, 각 ㄷㅁㄹ = 180° − 120° = 60°', [k.by('120°', B)], ['120°']),
      S('삼각형 ㅁㄷㄹ은 이등변삼각형이고 한 각이 60°이므로 정삼각형이에요.', '변 ㅁㄹ = 6 cm', [k.seg('ㅁ', 'ㄹ', G)]),
      S('변 ㄱㄹ을 구하고 네 변을 더해요.', '변 ㄱㄹ = 6 + 6 = 12 (cm), 6 + 6 + 6 + 12 = 30 (cm)', [k.seg('ㄱ', 'ㄹ', R), k.ring('6 cm', R)])
    ]
  }));

  F('p152-practice-158', k => ({
    given: ['마름모 ㄱㄴㄷㄹ', '정사각형 ㄷㅁㅂㄹ', '74°'], ask: '㉠의 크기',
    steps: [
      S('선분 ㄱㄷ은 마름모의 대각선이고 74°는 각 ㄴㄷㄱ의 크기예요. 대각선은 각을 반으로 나눠요.', '각 ㄴㄷㄹ = 74° × 2 = 148°, 이웃하는 각 ㄱㄴㄷ... 각 ㄷㄹㄱ = 180° − 148° = 32°', [k.by('74°', B)], ['74°']),
      S('정사각형의 한 각은 90°예요.', '각 ㄱㄹㅂ = 32° + 90° = 122°', []),
      S('삼각형 ㄱㄹㅂ은 변 ㄹㄱ과 변 ㄹㅂ이 같은 이등변삼각형이에요.', '각 ㄹㄱㅂ = (180° − 122°) ÷ 2 = 29°', []),
      S('삼각형 ㄱㄹㅅ에서 세 각의 합은 180°예요.', '㉠ = 180° − 32° − 29° = 119°', [k.by('', R, '119°', { noCheck: true })])
    ]
  }));

  F('p152-practice-159', k => ({
    given: ['마름모 ㄱㄴㄷㄹ', '52°'], ask: '각 ㄷㄴㄹ의 크기',
    steps: [
      S('마름모에서 마주 보는 각의 크기가 같아요.', '각 ㄴㅇㄹ... 각 ㄴㄱㄹ = 52°', [k.by('52°', B)], ['52°']),
      S('삼각형 ㄷㄴㄹ에서 마름모의 변 ㄴㄷ과 변 ㄷㄹ의 길이가 같아요. 이등변삼각형이에요.', '각 ㄷㄴㄹ = 각 ㄷㄹㄴ', [k.ang('ㄴ', 'ㄷ', 'ㄹ', G, '', { noCheck: true })]),
      S('각 ㄴㄷㄹ = 52°이므로 두 밑각의 크기를 구해요.', '각 ㄷㄴㄹ = (180° − 52°) ÷ 2 = 64°', [k.by('', R, '64°', { noCheck: true })])
    ]
  }));

  /* ====== 153쪽 ====== */
  F('p153-practice-160', k => ({
    given: ['직사각형 ㄱㄴㄷㄹ', '평행사변형 ㅁㅂㅅㅇ', '80°', '60°'], ask: '㉠의 크기',
    steps: [
      S('삼각형 ㄱㅂㅁ에서 각 ㄱ이 직각이에요.', '각 ㄱㅁㅂ = 180° − 90° − 80° = 10°', [k.by('80°', B)], ['80°']),
      S('삼각형 ㅁㄹㅇ에서 각 ㄹ이 직각이에요.', '각 ㄹㅁㅇ = 180° − 90° − 60° = 30°', [k.by('60°', B)], ['60°']),
      S('변 ㄱㄹ은 일직선이에요.', '각 ㅂㅁㅇ = 180° − 10° − 30° = 140°', []),
      S('평행사변형에서 마주 보는 각의 크기가 같아요.', '㉠ = 각 ㅂㅅㅇ = 각 ㅂㅁㅇ = 140°', [k.by('', R, '140°', { noCheck: true })])
    ]
  }));

  F('p153-practice-162', k => ({
    given: ['직사각형 모양의 종이를 접음', '40°'], ask: '㉠의 크기',
    steps: [
      S('접은 선과 윗변이 이루는 각이 40°예요. 접은 부분의 각은 서로 같아요.', '접힌 부분의 왼쪽 변과 접은 선이 이루는 각 = 40°', [k.by('40°', B)], ['40°']),
      S('접힌 부분의 왼쪽 변과 윗변이 이루는 각을 구해요.', '접힌 변과 윗변이 이루는 각 = 40° + 40° = 80°', []),
      S('접힌 부분은 직사각형이므로 마주 보는 두 변이 평행해요. ㉠은 이 각의 동위각이에요.', '㉠ = 80°', [k.by('', R, '80°', { noCheck: true })])
    ]
  }));


  F('p153-practice-163', k => ({
    given: ['직사각형 ㄱㄴㄷㄹ', '이등변삼각형 ㄹㄷㅁ', '정삼각형 ㄹㅁㅂ', '95°'], ask: '각 ㄱㄹㅂ의 크기',
    steps: [
      S('정삼각형 ㄹㅁㅂ의 각은 모두 60°예요. 각 ㄷㅁㄹ을 구해요.', '각 ㄷㅁㄹ = 95° − 60° = 35°', [k.by('95°', B)], ['95°']),
      S('삼각형 ㄹㄷㅁ에서 변 ㄹㄷ과 변 ㄹㅁ이 같아요. 이등변삼각형이에요.', '각 ㄹㄷㅁ = 각 ㄹㅁㄷ = 35°, 각 ㄷㄹㅁ = 180° − 35° − 35° = 110°', []),
      S('점 ㄹ에서 한 바퀴의 각은 360°예요. 직사각형의 한 각은 90°, 정삼각형의 한 각은 60°예요.', '각 ㄱㄹㅂ = 360° − 90° − 110° − 60° = 100°', [k.by('', R, '100°', { noCheck: true })])
    ]
  }));

  F('p153-practice-164', k => ({
    given: ['직사각형 ㄱㄴㄷㄹ', '117°', '58°'], ask: '각 ㄴㅅㅈ의 크기',
    steps: [
      S('직선 ㅇㅅ과 직선 ㅁㅂ이 만나서 생기는 맞꼭지각이에요.', '각 ㅅㅈㅂ = 각 ㅁㅈㅇ = 117°', [k.by('117°', B)], ['117°']),
      S('각 ㄹㅂㅈ = 58°이고 변 ㄹㄷ은 일직선이에요.', '각 ㅈㅂㄷ = 180° − 58° = 122°', [k.by('58°', B)], ['58°']),
      S('사각형 ㅅㅈㅂㄷ의 네 각의 합은 360°이고 각 ㄷ은 직각이에요.', '각 ㅈㅅㄷ = 360° − 90° − 122° − 117° = 31°', []),
      S('변 ㄴㄷ은 일직선이에요.', '각 ㄴㅅㅈ = 180° − 31° = 149°', [k.by('', R, '149°', { noCheck: true })])
    ]
  }));

  F('p153-practice-165', k => ({
    given: ['직사각형 ㄱㄴㄷㄹ', '58°', '34°'], ask: '각 ㄷㅂㄱ의 크기',
    steps: [
      S('삼각형 ㅁㄹㄷ에서 각 ㄹ이 직각이에요.', '각 ㅁㄷㄹ = 180° − 90° − 58° = 32°', [k.by('58°', B)], ['58°']),
      S('각 ㅂㄷㅁ과 각 ㅁㄷㄹ을 더해요.', '각 ㅂㄷㄹ = 34° + 32° = 66°', [k.by('34°', B)], ['34°']),
      S('삼각형 ㅂㄷㄹ에서 각 ㅂㄹㄷ이 직각이에요.', '각 ㄹㅂㄷ = 180° − 90° − 66° = 24°', []),
      S('변 ㄱㄹ은 일직선이에요.', '각 ㄷㅂㄱ = 180° − 24° = 156°', [k.by('', R, '156°', { noCheck: true })])
    ]
  }));

  F('p153-practice-166', k => ({
    given: ['직사각형 ㄱㄴㄷㄹ', '정삼각형 ㅁㅂㄷ', '각 ㄴㄷㅂ = 각 ㄹㄷㅁ'], ask: '㉠ + ㉡의 크기',
    steps: [
      S('정삼각형의 한 각은 60°예요. 직각 ㄴㄷㄹ에서 두 각 ㄴㄷㅂ, ㄹㄷㅁ이 같아요.', '각 ㄴㄷㅂ + 60° + 각 ㄹㄷㅁ = 90°, 각 ㄴㄷㅂ = (90° − 60°) ÷ 2 = 15°', []),
      S('삼각형에서 ㉠을 구해요.', '㉠ = 45°', [k.by('', G, '45°', { n: 0, noCheck: true })]),
      S('삼각형에서 ㉡을 구해요.', '㉡ = 105°', [k.by('', G, '105°', { n: 1, noCheck: true })]),
      S('두 각을 더해요.', '㉠ + ㉡ = 45° + 105° = 150°', [k.by('', R, '45°', { n: 0, noCheck: true }), k.by('', R, '105°', { n: 1, noCheck: true })])
    ]
  }));

  F('p153-practice-167', k => ({
    given: ['직사각형 ㄱㄴㄷㄹ', '가로 8 cm', '세로 5 cm'], ask: '(1) 각 ㄱㄴㄷ (2) 둘레 (3) 대각선 ㄱㄷ과 길이가 같은 선분',
    steps: [
      S('(1) 직사각형은 네 각이 모두 직각이에요.', '각 ㄱㄴㄷ = 90°', [k.sq('ㄴ', 'ㄱ', 'ㄷ', B)]),
      S('(2) 가로와 세로를 더해서 2배 해요.', '둘레 = (8 + 5) × 2 = 26 (cm)', [k.ring('8 cm', G), k.ring('5 cm', G)]),
      S('(3) 직사각형의 두 대각선은 길이가 서로 같아요.', '대각선 ㄱㄷ = 대각선 ㄴㄹ', [k.seg('ㄱ', 'ㄷ', B), k.seg('ㄴ', 'ㄹ', R)])
    ]
  }));

  /* ====== 154쪽 ====== */
  F('p154-practice-168', k => ({
    given: ['직사각형 모양의 종이를 접음', '20°'], ask: '㉡의 크기',
    steps: [
      S('접은 선 ㅁㄷ을 기준으로 접었으므로 접은 각과 접기 전의 각이 같아요.', '각 ㅅㅁㄷ = 각 ㄹㅁㄷ = 20°', [k.by('20°', B)], ['20°']),
      S('두 각을 더해요.', '각 ㄹㅁㅅ = 20° + 20° = 40°', []),
      S('변 ㄱㄹ과 변 ㄴㄷ이 평행하므로 엇각이 같아요.', '각 ㅁㅂㄷ = 각 ㄹㅁㅅ = 40°', []),
      S('㉡은 이 각과 한 직선 위의 각이에요.', '㉡ = 180° − 40° = 140°', [k.by('', R, '140°', { noCheck: true })])
    ]
  }));

  F('p154-practice-169', k => ({
    given: ['직각삼각형 모양의 조각 240개', '가로 60 cm', '세로 20 cm', '5 cm'], ask: '㉠의 길이',
    steps: [
      S('직사각형의 넓이를 구해요.', '직사각형의 넓이 = 60 × 20 = 1200 (cm²)', []),
      S('조각 한 개의 넓이를 구해요.', '조각 한 개의 넓이 = 1200 ÷ 240 = 5 (cm²)', [k.ring('5 cm', B)], ['5 cm']),
      S('직각삼각형의 넓이는 (밑변 × 높이) ÷ 2예요.', '5 × ㉠ ÷ 2 = 5, 5 × ㉠ = 10', [k.ring('ㄱ', B)]),
      S('㉠을 구해요.', '㉠ = 10 ÷ 5 = 2 (cm)', [k.beside('ㄱ', 2.2, 0, '2 cm', R)], ['㉠'])
    ]
  }));

  F('p154-practice-170', k => ({
    given: ['직사각형 모양의 종이띠 2개', '130°'], ask: '㉠의 크기',
    steps: [
      S('겹친 부분은 마주 보는 두 쌍의 변이 서로 평행한 평행사변형이에요.', '겹친 부분 = 평행사변형', []),
      S('130°인 각은 각 ㅊㅋㅌ과 맞꼭지각이에요.', '각 ㅊㅋㅌ = 130°', [k.by('130°', B)], ['130°']),
      S('평행사변형에서 마주 보는 각의 크기가 같아요.', '각 ㅊㅈㅌ = 130°', []),
      S('㉠은 이 각과 일직선을 이뤄요.', '㉠ = 180° − 130° = 50°', [k.by('', R, '50°', { noCheck: true })])
    ]
  }));

  F('p154-practice-173', k => ({
    given: ['정사각형 3개를 붙임', '작은 정사각형 한 변 7 cm'], ask: '직사각형 ㄱㄴㄷㄹ의 네 변의 길이의 합',
    steps: [
      S('작은 정사각형 두 개는 한 변이 7 cm예요. 직사각형의 세로를 구해요.', '세로 = 7 + 7 = 14 (cm)', [k.ring('7 cm', B), k.seg('ㄱ', 'ㅂ', G), k.seg('ㅂ', 'ㄴ', G)], ['7 cm']),
      S('오른쪽의 큰 정사각형은 왼쪽 두 정사각형을 쌓은 높이와 변이 같아요.', '큰 정사각형의 한 변 = 14 cm', [k.seg('ㄴ', 'ㄷ', B)]),
      S('가로를 구해요.', '가로 = 7 + 14 = 21 (cm)', [k.seg('ㄱ', 'ㄹ', B)]),
      S('네 변의 길이의 합을 구해요.', '네 변의 길이의 합 = (21 + 14) × 2 = 70 (cm)', [k.seg('ㄱ', 'ㄴ', R), k.seg('ㄴ', 'ㄷ', R), k.seg('ㄷ', 'ㄹ', R), k.seg('ㄹ', 'ㄱ', R)])
    ]
  }));

  F('p154-practice-174', k => ({
    given: ['정사각형 ㅂㄷㄹㅁ', '6 cm', '45°', '선분 ㄱㅂ = 선분 ㅂㅁ'], ask: '선분 ㄴㄹ의 길이',
    steps: [
      S('정사각형의 한 변은 6 cm예요. 선분 ㅂㅁ = 6 cm이므로 선분 ㄱㅂ도 6 cm예요.', '선분 ㄱㅂ = 선분 ㅂㅁ = 6 cm', [k.ring('6cm', B), k.seg('ㄱ', 'ㅂ', G)], ['6cm']),
      S('점 ㄱ에서 선분 ㄴㄷ에 수선을 그어요. 각 ㄴ이 45°이므로 직각이등변삼각형이에요.', '선분 ㄴㅇ = 6 cm', [k.by('45°', B)], ['45°']),
      S('선분 ㄴㄷ을 구해요.', '선분 ㄴㄷ = 6 + 6 = 12 (cm)', [k.seg('ㄴ', 'ㄷ', G)]),
      S('선분 ㄴㄹ을 구해요.', '선분 ㄴㄹ = 12 + 6 = 18 (cm)', [k.seg('ㄴ', 'ㄹ', R)])
    ]
  }));


  /* ====== 155쪽 ====== */
  F('p154-practice-175', k => ({
    given: ['직사각형과 정사각형을 붙임', '9 cm', '3 cm'], ask: '직사각형 ㄱㄴㄷㄹ의 네 변의 길이의 합',
    steps: [
      S('아래 도형은 정사각형이고 한 변이 직사각형의 가로와 같은 9 cm예요.', '정사각형의 한 변 = 9 cm', [k.ring('9 cm', B), k.seg('ㅁ', 'ㅂ', G)], ['9 cm']),
      S('직사각형 ㄱㄴㄷㄹ의 세로는 위의 직사각형과 정사각형의 세로를 더해요.', '세로 = 3 + 9 = 12 (cm)', [k.ring('3 cm', B), k.seg('ㄱ', 'ㄴ', G)], ['3 cm']),
      S('네 변의 길이의 합을 구해요.', '네 변의 길이의 합 = (9 + 12) × 2 = 42 (cm)', [k.seg('ㄱ', 'ㄹ', R), k.seg('ㄹ', 'ㄷ', R), k.seg('ㄷ', 'ㄴ', R), k.seg('ㄴ', 'ㄱ', R)])
    ]
  }));

  F('p155-practice-176', k => ({
    given: ['정사각형 1개와 직사각형 2개를 붙임', '8 cm', '2 cm'], ask: '정사각형 ㄱㄴㄷㄹ의 네 변의 길이의 합',
    steps: [
      S('위쪽의 8 cm는 정사각형 부분의 가로예요. 정사각형의 한 변이 8 cm예요.', '정사각형 부분의 한 변 = 8 cm', [k.ring('8 cm', B)], ['8 cm']),
      S('오른쪽 직사각형의 가로는 아래 직사각형의 세로와 같은 2 cm예요.', '정사각형 ㄱㄴㄷㄹ의 한 변 = 8 + 2 = 10 (cm)', [k.ring('2 cm', B), k.seg('ㄱ', 'ㄹ', G)], ['2 cm']),
      S('정사각형은 네 변의 길이가 같아요.', '네 변의 길이의 합 = 10 × 4 = 40 (cm)', [k.seg('ㄱ', 'ㄹ', R), k.seg('ㄹ', 'ㄷ', R), k.seg('ㄷ', 'ㄴ', R), k.seg('ㄴ', 'ㄱ', R)])
    ]
  }));

  F('p155-practice-177', k => {
    const P = padCtx(); if (!P) return null;
    const [small, big] = P.added;
    return {
      given: ['4개의 선분으로 둘러싸임', '네 변의 길이가 모두 같음', '네 각의 크기가 모두 같음', '마주 보는 두 쌍의 변이 평행'], ask: '도형의 이름과 정사각형 2개 그리기',
      steps: [
        S('네 변의 길이가 모두 같고 네 각의 크기가 모두 같은 사각형은 정사각형이에요. 마주 보는 두 쌍의 변이 평행한 조건도 만족해요. 아래 빈 도형판에 그려요.', '도형의 이름 = 정사각형', [P.grid('#3a3a3a')]),
        S('도형판의 점을 꼭짓점으로 하여 한 변이 2칸인 정사각형을 그려요.', '작은 정사각형의 한 변 = 2칸', [P.conv(small, B)]),
        S('이번에는 한 변이 4칸인 정사각형을 크기가 다르게 그려요.', '큰 정사각형의 한 변 = 4칸', [P.conv(big, R)])
      ]
    };
  });

  F('p155-practice-178', k => ({
    given: ['마름모와 정사각형을 붙임', '7 cm'], ask: '도형의 여덟 변의 길이의 합',
    steps: [
      S('마름모는 네 변의 길이가 모두 같고, 정사각형도 네 변의 길이가 모두 같아요. 붙인 변이 7 cm예요.', '모든 변의 길이 = 7 cm', [[[105, 12], [36, 69], [78, 152], [112, 247], [176, 312], [242, 247], [206, 152]].map(c => ({ k: 't', c, s: '7', col: B, size: 24 }))]),
      S('바깥쪽 둘레는 변이 8개예요.', '바깥쪽 둘레 = 7 × 8 = 56 (cm)', [])
    ]
  }));

  F('p155-practice-179', k => ({
    given: ['크기가 같은 정사각형 9개', '정사각형 1개의 둘레 = 60 cm'], ask: '도형의 둘레',
    steps: [
      S('정사각형 1개의 둘레가 60 cm이므로 한 변의 길이를 구해요.', '한 변 = 60 ÷ 4 = 15 (cm)', [{ k: 't', c: [108, 52], s: '15 cm', col: B, size: 26 }]),
      S('바깥쪽 둘레를 이루는 선분의 길이를 변의 개수로 세어요. 위·아래에서 5개, 5개이고 양옆에서 6개를 더해 세로 선분과 가로 선분이 모두 같은 수예요.', '둘레 = 한 변의 16배', [{ k: 't', c: [108, 300], s: '16개', col: B, size: 26 }]),
      S('한 변의 길이에 16을 곱해요.', '둘레 = 15 × 16 = 240 (cm)', [{ k: 't', c: [108, 300], s: '15 × 16', col: R, size: 26 }])
    ]
  }));

  F('p155-practice-180', k => ({
    given: ['정사각형 ㄱㅂㄷㄴ의 한 변 7 cm', '선분 ㄴㄷ = 선분 ㄷㄹ', '45°'], ask: '선분 ㄱㅁ의 길이',
    steps: [
      S('정사각형의 한 변이 7 cm이므로 선분 ㄱㅂ, 선분 ㄴㄷ이 7 cm예요. 선분 ㄷㄹ도 7 cm예요.', '선분 ㄱㅂ = 선분 ㄴㄷ = 선분 ㄷㄹ = 7 cm', [k.seg('ㄱ', 'ㅂ', G), k.seg('ㄴ', 'ㄷ', G), k.seg('ㄷ', 'ㄹ', G)]),
      S('점 ㄹ에서 선분 ㅂㅁ에 수선을 그어 만나는 점을 ㅅ이라 하면 각 ㅅㅁㄹ이 45°이므로 직각이등변삼각형이에요.', '선분 ㅅㅁ = 선분 ㅂㅅ... 선분 ㅅㅁ = 7 cm', [k.by('45°', B)], ['45°']),
      S('선분 ㅂㅁ을 구해요.', '선분 ㅂㅁ = 7 + 7 = 14 (cm)', [k.seg('ㅂ', 'ㅁ', G)]),
      S('선분 ㄱㅁ을 구해요.', '선분 ㄱㅁ = 7 + 14 = 21 (cm)', [k.seg('ㄱ', 'ㅁ', R)])
    ]
  }));

  F('p155-practice-181', k => ({
    given: ['정사각형 ㄱㄴㄷㄹ', '삼각형 ㄱㄹㅁ은 ㄱㄹ = ㄱㅁ', '각 ㅁㄹㅂ = 65°'], ask: '각 ㄹㅁㅂ의 크기',
    steps: [
      S('삼각형 ㄱㄹㅁ은 변 ㄱㄹ과 변 ㄱㅁ이 같은 이등변삼각형이에요.', '각 ㄱㅁㄹ = 각 ㄱㄹㅁ = 65°, 각 ㄹㄱㅁ = 180° − 65° − 65° = 50°', [k.by('65°', B)], ['65°']),
      S('정사각형의 한 변이 같으므로 삼각형 ㄱㄴㅁ에서 각 ㄴㄱㅁ을 구해요.', '각 ㄴㄱㅁ = 50° + 90° = 140°', []),
      S('삼각형 ㄱㄴㅁ은 이등변삼각형이에요.', '각 ㄱㅁㄴ = (180° − 140°) ÷ 2 = 20°', []),
      S('각 ㄹㅁㅂ은 각 ㄱㅁㄹ에서 각 ㄱㅁㅂ을 빼요.', '각 ㄹㅁㅂ = 65° − 20° = 45°', [k.by('', R, '45°', { noCheck: true })])
    ]
  }));

  F('p155-practice-182', k => {
    const ring = (cx, cy, rx, ry, col) => ({ k: 'p', d: `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0`, col, w: 1.6 });
    return {
      given: ['변에 같은 표시', '두 대각선이 서로를 반으로 나눔'], ask: '도형의 이름이 될 수 있는 것',
      steps: [
        S('변에 같은 표시가 있어서 네 변의 길이가 모두 같아요. 두 대각선이 서로를 반으로 나누고 길이가 같아요.', '이 사각형의 성질 = 네 변의 길이가 같고 두 대각선이 같음', [ring(113.5, 22, 10, 12, B), ring(113.5, 175, 10, 12, B), ring(37, 98.5, 12, 10, B), ring(190, 98.5, 12, 10, B)]),
        S('이 도형은 정사각형이에요. 정사각형은 마주 보는 한 쌍 이상의 변이 평행하므로 사다리꼴, 두 쌍이 평행하므로 평행사변형이에요.', '정사각형 = 사다리꼴, 평행사변형', [ring(113.5, 98.5, 14, 14, G)]),
        S('네 변의 길이가 같으므로 마름모이고, 네 각이 직각이므로 직사각형이에요.', '정답 = 사다리꼴, 정사각형, 마름모, 직사각형, 평행사변형', [ring(113.5, 98.5, 22, 22, R)])
      ]
    };
  });

  F('p155-practice-183', k => ({
    given: ['정삼각형 ㄱㄴㅁ', '정사각형 ㄴㄷㄹㅁ'], ask: '각 ㄴㄱㄹ의 크기',
    steps: [
      S('정삼각형의 각은 모두 60°예요.', '각 ㄴㄱㅁ = 60°', [k.ang('ㄱ', 'ㄴ', 'ㅁ', B, '60°', { noCheck: true })]),
      S('정삼각형 ㄱㄴㅁ의 한 변과 정사각형의 한 변이 같으므로 변 ㅁㄱ = 변 ㅁㄹ이에요. 삼각형 ㅁㄱㄹ은 이등변삼각형이에요.', '각 ㄱㅁㄹ = 60° + 90° = 150°', []),
      S('각 ㅁㄱㄹ을 구해요.', '각 ㅁㄱㄹ = (180° − 150°) ÷ 2 = 15°', []),
      S('각 ㄴㄱㄹ은 각 ㄴㄱㅁ에서 각 ㅁㄱㄹ을 빼요.', '각 ㄴㄱㄹ = 60° − 15° = 45°', [k.by('', R, '45°', { noCheck: true })])
    ]
  }));

  /* ====== 156쪽 ====== */
  F('p156-practice-184', k => ({
    given: ['정사각형과 평행사변형을 이어 붙임', '21 cm', '27 cm'], ask: '붙여 만든 도형의 모든 변의 길이의 합',
    steps: [
      S('정사각형의 한 변이 21 cm예요. 붙인 변을 제외한 정사각형의 세 변을 구해요.', '정사각형의 세 변 = 21 × 3 = 63 (cm)', [k.ring('21 cm', B)], ['21 cm']),
      S('평행사변형은 마주 보는 변의 길이가 같아요. 붙인 변이 21 cm, 아래쪽 변이 27 cm예요.', '나머지 세 변 = 21 + 27 + 27 = 75 (cm)', [k.ring('27 cm', B)], ['27 cm']),
      S('두 도형의 변을 모두 더해요.', '도형의 둘레 = 63 + 75 = 138 (cm)', [k.ring('21 cm', R), k.ring('27 cm', R)])
    ]
  }));

  F('p156-practice-185', k => ({
    given: ['정사각형 ㄱㄴㄷㄹ', '정삼각형 ㄴㄷㅁ', '선분 ㄱㅁ의 연장선과 변 ㄷㄹ이 만나는 점 ㅂ'], ask: '㉠과 ㉡의 크기의 차',
    steps: [
      S('정삼각형 ㄴㄷㅁ의 각은 60°이므로 각 ㅁㄴㄷ = 60°예요. 각 ㄱㄴㅁ을 구해요.', '각 ㄱㄴㅁ = 90° − 60° = 30°', []),
      S('삼각형 ㄴㄱㅁ은 변 ㄴㄱ과 변 ㄴㅁ이 같은 이등변삼각형이에요.', '각 ㄴㅁㄱ = (180° − 30°) ÷ 2 = 75°, ㉡ = 각 ㄴㄱㅁ... ㉡ = 90° − 75° = 15°', [k.by('', G, '15°', { n: 0, noCheck: true })]),
      S('삼각형 ㄱㄹㅂ에서 각 ㄹ이 직각이에요. ㉠은 한 직선 위의 각이에요.', '각 ㄱㅂㄹ = 75°, ㉠ = 180° − 75° = 105°', [k.by('', G, '105°', { n: 1, noCheck: true })]),
      S('두 각의 차를 구해요.', '두 각의 차 = 105° − 15° = 90°', [])
    ]
  }));


  F('p156-practice-187', k => ({
    given: ['정사각형 ㅂㄴㄷㄹ을 선분 ㅁㄴ을 따라 접음', '68°'], ask: '각 ㄱㄷㄹ의 크기',
    steps: [
      S('정사각형의 각 ㅂ은 직각이에요.', '각 ㅂㄴㅁ = 180° − 90° − 68° = 22°', [k.by('68°', B)], ['68°']),
      S('선분 ㅁㄴ을 기준으로 접었으므로 접은 각과 접기 전의 각이 같아요. 정사각형의 한 변이므로 변 ㄴㄱ = 변 ㄴㄷ이에요.', '각 ㅁㄴㄱ = 22°, 변 ㄴㄱ = 변 ㄴㄷ', []),
      S('각 ㄱㄴㄷ을 구해요.', '각 ㄱㄴㄷ = 90° − 22° − 22° = 46°', []),
      S('삼각형 ㄴㄷㄱ은 이등변삼각형이에요.', '각 ㄴㄷㄱ = (180° − 46°) ÷ 2 = 67°', []),
      S('각 ㄱㄷㄹ은 직각에서 이 각을 빼요.', '각 ㄱㄷㄹ = 90° − 67° = 23°', [k.by('', R, '23°', { noCheck: true })])
    ]
  }));

  F('p156-practice-188', k => ({
    given: ['정사각형 ㄱㄴㄷㄹ', '마름모 ㄹㄷㅁㅂ', '54°'], ask: '각 ㄷㅅㅂ의 크기',
    steps: [
      S('정사각형과 마름모의 한 변의 길이가 같아요. 변 ㄹㄱ = 변 ㄹㄷ = 변 ㄹㅂ이에요.', '삼각형 ㄹㄱㅂ = 이등변삼각형', [k.seg('ㄹ', 'ㄱ', G), k.seg('ㄹ', 'ㄷ', G), k.seg('ㄹ', 'ㅂ', G)]),
      S('마름모에서 마주 보는 각의 크기가 같아요.', '각 ㄷㄹㅂ = 54°, 각 ㄱㄹㅂ = 90° + 54° = 144°', [k.by('54°', B)], ['54°']),
      S('삼각형의 두 밑각이 같아요.', '각 ㄹㄱㅂ = (180° − 144°) ÷ 2 = 18°', []),
      S('삼각형 ㄱㄹㅅ에서 각 ㄹ이 직각이에요.', '각 ㄱㅅㄹ = 180° − 90° − 18° = 72°', []),
      S('각 ㄷㅅㅂ은 맞꼭지각이에요.', '각 ㄷㅅㅂ = 각 ㄱㅅㄹ = 72°', [k.by('', R, '72°', { noCheck: true })])
    ]
  }));

  F('p156-practice-189', k => ({
    given: ['똑같은 직사각형 4개', '정사각형 ㄱㄴㄷㄹ의 네 변의 합이 정사각형 ㅁㅂㅅㅇ의 네 변의 합보다 24 cm 큼'], ask: '선분 ㄱㅊ의 길이',
    steps: [
      S('직사각형의 긴 변을 ㉮, 짧은 변을 ㉯라 해요. 정사각형 ㄱㄴㄷㄹ의 한 변은 ㉮ + ㉯예요.', '큰 정사각형의 한 변 = ㉮ + ㉯', [k.seg('ㄱ', 'ㄹ', B)]),
      S('작은 정사각형 ㅁㅂㅅㅇ의 한 변은 ㉮ − ㉯예요.', '작은 정사각형의 한 변 = ㉮ − ㉯', [k.seg('ㅁ', 'ㅇ', G)]),
      S('두 정사각형의 네 변의 합의 차가 24 cm예요.', '(㉮ + ㉯) × 4 − (㉮ − ㉯) × 4 = ㉯ × 8 = 24', []),
      S('㉯를 구해요. 선분 ㄱㅊ은 직사각형의 짧은 변이에요.', '㉯ = 24 ÷ 8 = 3 (cm)', [k.seg('ㄱ', 'ㅊ', R)])
    ]
  }));

  F('p156-practice-190', k => ({
    given: ['정사각형, 정삼각형, 마름모를 붙임', '아래쪽 18 cm'], ask: '도형의 둘레',
    steps: [
      S('붙은 변의 길이가 모두 같아요. 한 변의 길이를 ㉮라 하면 아래쪽 18 cm는 정삼각형의 한 변과 마름모의 한 변을 더한 길이예요.', '㉮ + ㉮ = 18, ㉮ = 9 (cm)', [k.ring('18 cm', B)], ['18 cm']),
      S('도형의 둘레는 정사각형의 세 변, 정삼각형의 한 변, 마름모의 세 변이에요.', '둘레 = ㉮ 7개', []),
      S('둘레를 구해요.', '도형의 둘레 = 9 × 7 = 63 (cm)', [k.ring('18 cm', R)])
    ]
  }));

  F('p156-practice-191', k => ({
    given: ['직사각형 ㄱㄴㄷㅂ', '정사각형 ㅂㄷㄹㅁ', '대각선 = 16 cm', '120°'], ask: '정사각형 ㅂㄷㄹㅁ의 네 변의 길이의 합',
    steps: [
      S('직사각형의 두 대각선은 길이가 같고 서로를 반으로 나눠요.', '선분 ㅅㅂ = 선분 ㅅㄷ = 16 ÷ 2 = 8 (cm)', [k.by('120°', B)], ['120°']),
      S('각 ㄱㅅㅂ = 120°이므로 각 ㅂㅅㄷ을 구해요.', '각 ㅂㅅㄷ = 180° − 120° = 60°', []),
      S('삼각형 ㅅㅂㄷ은 두 변이 같고 한 각이 60°이므로 정삼각형이에요.', '변 ㅂㄷ = 8 cm', [k.seg('ㅂ', 'ㄷ', R)]),
      S('정사각형은 네 변의 길이가 같아요.', '정사각형의 네 변의 합 = 8 × 4 = 32 (cm)', [k.seg('ㅂ', 'ㄷ', R)])
    ]
  }));

  /* ====== 157쪽 이후: 세어 보는 문제 ====== */
  /* 개수 세기: 그림 위에는 정확히 맞는 보기 도형만 칠하고(메모 글씨는 쓰지 않음), 개수는 손글씨 줄에 쓴다 */
  const CNT = (suffix, given, ask, rows, hl) => F(suffix, () => ({
    given, ask,
    steps: rows.map(([say, eq], i) => S(say, eq, hl && hl[i] ? [hl[i]] : []))
  }));
  const rect = (x, y, w, h, col) => ({ k: 'p', d: `M${x} ${y}L${x + w} ${y}L${x + w} ${y + h}L${x} ${y + h}Z`, col, fill: .15, w: 1.6 });
  const polyOp = (pts, col) => ({ k: 'p', d: 'M' + pts.map(q => q.join(' ')).join('L') + 'Z', col, fill: .18, w: 1.6 });

  CNT('p157-practice-192', ['직사각형을 세로선 2개와 대각선으로 나눔'], '크고 작은 사다리꼴의 개수', [
    ['직사각형도 사다리꼴이에요. 세로선 4개 중 2개를 골라요.', '직사각형 모양의 사다리꼴 = 6개', '직사각형 6개', B],
    ['대각선 아래쪽 사다리꼴을 세요.', '대각선 아래쪽 사다리꼴 = 3개', '아래 3개', G],
    ['대각선 위쪽 사다리꼴을 세요.', '대각선 위쪽 사다리꼴 = 3개', '위 3개', G],
    ['모두 더해요.', '사다리꼴의 개수 = 6 + 3 + 3 = 12 (개)', '6+3+3=12', R]
  ], [rect(37, 25, 143, 140, B)]);

  CNT('p157-practice-193', ['작은 삼각형 9개로 이루어진 도형'], '크고 작은 평행사변형의 개수', [
    ['작은 삼각형 2개로 이루어진 평행사변형을 세요.', '작은 삼각형 2개로 된 평행사변형 = 9개', '2개짜리 9개', B],
    ['작은 삼각형 4개로 이루어진 평행사변형을 세요.', '작은 삼각형 4개로 된 평행사변형 = 6개', '4개짜리 6개', G],
    ['모두 더해요.', '평행사변형의 개수 = 9 + 6 = 15 (개)', '9+6=15', R]
  ], [polyOp([[77, 164], [157, 164], [198, 232], [118, 232]], B)]);

  CNT('p157-practice-194', ['정사각형과 직사각형의 개수의 차'], '정사각형과 직사각형의 개수의 차', [
    ['정사각형을 세요. 작은 정사각형 6개와 큰 정사각형 1개예요.', '정사각형 = 7개', '정사각형 7개', B],
    ['직사각형은 정사각형도 포함해요. 1칸 6개, 2칸 6개, 3칸 2개, 4칸 1개예요.', '직사각형 = 15개', '직사각형 15개', G],
    ['두 개수의 차를 구해요.', '직사각형 − 정사각형 = 15 − 7 = 8 (개)', '15−7=8', R]
  ], [rect(108, 113, 77, 74, B), rect(30, 113, 155, 74, G)]);

  CNT('p157-practice-195', ['색칠한 두 칸을 포함하는 정사각형'], '정사각형의 개수', [
    ['색칠한 두 칸은 가로로 3칸, 세로로 2칸에 걸쳐 있어요. 한 변이 3칸 이상인 정사각형만 두 칸을 포함할 수 있어요.', '두 칸을 포함하는 정사각형 = 한 변이 3칸 이상', '3칸 이상', B],
    ['한 변이 3칸인 것은 2개, 4칸인 것은 6개예요.', '한 변이 3칸인 정사각형 = 2개\n한 변이 4칸인 정사각형 = 6개', '3칸 2개 · 4칸 6개', G],
    ['한 변이 5칸인 것은 4개, 6칸인 것은 1개예요.', '한 변이 5칸인 정사각형 = 4개\n한 변이 6칸인 정사각형 = 1개', '5칸 4개 · 6칸 1개', G],
    ['모두 더해요.', '정사각형의 개수 = 2 + 6 + 4 + 1 = 13 (개)', '2+6+4+1=13', R]
  ], [rect(114.7, 103, 123.9, 121.5, B)]);

  CNT('p157-practice-196', ['크기가 같은 정삼각형 16개'], '크고 작은 평행사변형의 개수', [
    ['작은 삼각형 2개로 이루어진 평행사변형과 4개로 이루어진 평행사변형을 세요.', '작은 삼각형 2개로 된 것 = 18개\n작은 삼각형 4개로 된 것 = 18개', '2개 18 · 4개 18', B],
    ['작은 삼각형 6개로 이루어진 것과 8개로 이루어진 것을 세요.', '작은 삼각형 6개로 된 것 = 6개\n작은 삼각형 8개로 된 것 = 3개', '6개 6 · 8개 3', G],
    ['모두 더해요.', '평행사변형의 개수 = 18 + 18 + 6 + 3 = 45 (개)', '18+18+6+3=45', R]
  ]);

  CNT('p157-practice-197', ['세로선 4개는 서로 평행', '가로로 놓인 선 4개'], '크고 작은 사다리꼴의 개수', [
    ['세로선 4개 중 2개를 골라요.', '세로선 4개 중 2개 고르기 = 6가지', '세로선 6가지', B],
    ['가로로 놓인 선 4개 중 2개를 골라요.', '가로로 놓인 선 4개 중 2개 고르기 = 6가지', '가로선 6가지', G],
    ['두 가지를 곱해요.', '사다리꼴의 개수 = 6 × 6 = 36 (개)', '6×6=36', R]
  ]);

  CNT('p157-practice-198', ['마름모로 이루어진 도형'], '크고 작은 마름모의 개수', [
    ['한 변이 1칸인 마름모와 2칸인 마름모를 세요.', '한 변이 1칸인 마름모 = 4 × 4 = 16개\n한 변이 2칸인 마름모 = 3 × 3 = 9개', '1칸 16 · 2칸 9', B],
    ['한 변이 3칸인 마름모와 4칸인 마름모를 세요.', '한 변이 3칸인 마름모 = 2 × 2 = 4개\n한 변이 4칸인 마름모 = 1개', '3칸 4 · 4칸 1', G],
    ['모두 더해요.', '마름모의 개수 = 16 + 9 + 4 + 1 = 30 (개)', '16+9+4+1=30', R]
  ]);

  CNT('p157-practice-199', ['같은 크기의 정삼각형 10개'], '크고 작은 사다리꼴의 개수', [
    ['작은 삼각형 2개로 이루어진 것과 3개로 이루어진 것을 세요.', '작은 삼각형 2개로 된 사다리꼴 = 11개\n작은 삼각형 3개로 된 사다리꼴 = 14개', '2개 11 · 3개 14', B],
    ['4개로 이루어진 것과 5개로 이루어진 것을 세요.', '작은 삼각형 4개로 된 사다리꼴 = 6개\n작은 삼각형 5개로 된 사다리꼴 = 2개', '4개 6 · 5개 2', G],
    ['모두 더해요.', '사다리꼴의 개수 = 11 + 14 + 6 + 2 = 33 (개)', '11+14+6+2=33', R]
  ]);

  /* ====== 158쪽 ====== */
  CNT('p158-practice-200', ['작은 정사각형들을 이어 붙인 모양'], '크고 작은 직사각형의 개수', [
    ['가로로 놓인 막대(가로 6칸, 세로 2칸) 안의 직사각형을 세요. 세로선 7개 중 2개 × 가로선 3개 중 2개예요.', '가로 막대의 직사각형 = 21 × 3 = 63개', '가로 막대 63개', B],
    ['세로로 놓인 막대(가로 2칸, 세로 6칸) 안의 직사각형도 같은 방법으로 63개예요.', '세로 막대의 직사각형 = 63개', '세로 막대 63개', G],
    ['두 막대에 모두 속하는 가운데 부분(2칸 × 2칸) 안의 직사각형 9개는 두 번 센 것이에요.', '직사각형의 개수 = 63 + 63 − 9 = 117 (개)', '63+63−9=117', R]
  ]);

  CNT('p158-practice-201', ['같은 크기의 정삼각형 10개'], '크고 작은 사다리꼴의 개수', [
    ['작은 삼각형 2개로 이루어진 것과 3개로 이루어진 것을 세요.', '작은 삼각형 2개로 된 사다리꼴 = 10개\n작은 삼각형 3개로 된 사다리꼴 = 14개', '2개 10 · 3개 14', B],
    ['4개, 5개, 8개로 이루어진 것을 세요.', '작은 삼각형 4개로 된 사다리꼴 = 8개\n5개로 된 것 = 3개, 8개로 된 것 = 4개', '4개 8 · 5개 3 · 8개 4', G],
    ['모두 더해요.', '사다리꼴의 개수 = 10 + 14 + 8 + 3 + 4 = 39 (개)', '10+14+8+3+4=39', R]
  ]);

  CNT('p158-practice-202', ['직사각형을 6개로 나누고 2개에 대각선을 그음'], '크고 작은 사다리꼴의 개수', [
    ['직사각형도 사다리꼴이에요. 세로선 4개 중 2개 × 가로선 3개 중 2개예요.', '직사각형 모양의 사다리꼴 = 6 × 3 = 18개', '직사각형 18개', B],
    ['대각선을 한 변으로 하는 사다리꼴을 세요. 아래 줄 왼쪽 대각선과 오른쪽 대각선을 각각 한 변으로 해요.', '대각선을 한 변으로 하는 사다리꼴 = 3 + 3 = 6개', '대각선 사다리꼴 6개', G],
    ['모두 더해요.', '사다리꼴의 개수 = 18 + 6 = 24 (개)', '18+6=24', R]
  ]);

  CNT('p158-practice-203', ['선을 따라 그릴 수 있는 사각형'], '사각형의 개수', [
    ['바깥쪽 큰 사각형의 꼭짓점 4개를 모두 쓰는 사각형과 쓰지 않는 안쪽 직사각형이에요.', '바깥 꼭짓점 4개를 쓰는 것과 안쪽 직사각형 = 1 + 1 = 2개', '1 + 1', B],
    ['이웃한 바깥쪽 꼭짓점 2개를 쓰는 사각형이에요.', '이웃한 바깥 꼭짓점 2개를 쓰는 사각형 = 4개', '4개', G],
    ['바깥쪽 꼭짓점을 1개만 쓰는 사각형은 각 꼭짓점마다 3개씩이에요.', '바깥 꼭짓점 1개만 쓰는 사각형 = 12개', '12개', G],
    ['모두 더해요.', '사각형의 개수 = 1 + 1 + 4 + 12 = 18 (개)', '1+1+4+12=18', R]
  ]);

  CNT('p158-practice-204', ['한 변이 1 cm인 정사각형을 5줄 그림'], '정사각형의 개수', [
    ['한 변이 1 cm인 정사각형을 세요.', '한 변이 1 cm인 정사각형 = 1 + 3 + 5 + 7 + 9 = 25개', '1cm 25개', B],
    ['한 변이 2 cm인 정사각형을 세요.', '한 변이 2 cm인 정사각형 = 2 + 4 + 6 = 12개', '2cm 12개', G],
    ['한 변이 3 cm인 정사각형을 세요.', '한 변이 3 cm인 정사각형 = 1 + 3 = 4개', '3cm 4개', G],
    ['모두 더해요.', '정사각형의 개수 = 25 + 12 + 4 = 41 (개)', '25+12+4=41', R]
  ]);

  CNT('p158-practice-205', ['같은 크기의 평행사변형 4개와 대각선'], '크고 작은 평행사변형의 개수', [
    ['위·아래의 가로선과 오른쪽으로 기울어진 짧은 선으로 이루어진 것을 세요.', '가로선과 짧은 선으로 된 평행사변형 = 4 + 3 + 2 + 1 = 10개', '10개', B],
    ['가로선과 대각선(위에서 아래 오른쪽으로 기울어진 선)으로 이루어진 것과 짧은 선과 긴 대각선으로 이루어진 것을 세요.', '대각선 1개를 한 변으로 쓴 평행사변형 = 6 + 6 = 12개', '6개 · 6개', G],
    ['대각선끼리 이루어진 것을 세요.', '대각선끼리 이루어진 평행사변형 = 3개', '3개', G],
    ['모두 더해요.', '평행사변형의 개수 = 10 + 6 + 6 + 3 = 25 (개)', '10+6+6+3=25', R]
  ]);

  CNT('p158-practice-206', ['직사각형을 세로로 6칸, 가로로 3칸으로 나눔'], '직사각형의 개수', [
    ['세로선은 7개예요. 2개를 고르는 방법을 구해요.', '세로선 2개 고르는 방법 = 7 × 6 ÷ 2 = 21가지', '세로선 21가지', B],
    ['가로선은 4개예요. 2개를 고르는 방법을 구해요.', '가로선 2개 고르는 방법 = 4 × 3 ÷ 2 = 6가지', '가로선 6가지', G],
    ['두 가지를 곱해요.', '직사각형의 개수 = 21 × 6 = 126 (개)', '21×6=126', R]
  ]);

  CNT('p158-practice-207', ['크고 작은 직사각형'], '직사각형의 개수', [
    ['오른쪽 위 4칸 영역 안의 직사각형을 세요.', '위쪽 4칸 영역의 직사각형 = 3 × 3 = 9개', '위 9개', B],
    ['왼쪽 아래 4칸 영역 안의 직사각형을 세요.', '아래쪽 4칸 영역의 직사각형 = 3 × 3 = 9개', '아래 9개', G],
    ['그 밖의 직사각형을 세요. 큰 정사각형, 절반들, 도형 전체 등이에요.', '그 밖의 직사각형 = 11개', '그 밖 11개', G],
    ['모두 더해요.', '직사각형의 개수 = 9 + 9 + 11 = 29 (개)', '9+9+11=29', R]
  ]);

  /* ====== 159쪽 ====== */
  CNT('p159-practice-208', ['5개의 직사각형으로 나뉨'], '직사각형의 개수', [
    ['1칸으로 이루어진 것을 세요.', '1칸짜리 직사각형 = 5개', '1칸 5개', B],
    ['2칸으로 이루어진 것을 세요.', '2칸짜리 직사각형 = 4개', '2칸 4개', G],
    ['3칸으로 이루어진 것과 5칸으로 이루어진 것을 세요.', '3칸짜리 직사각형 = 2개\n5칸짜리 직사각형 = 1개', '3칸 2 · 5칸 1', G],
    ['모두 더해요.', '직사각형의 개수 = 5 + 4 + 2 + 1 = 12 (개)', '5+4+2+1=12', R]
  ]);

  CNT('p159-practice-209', ['6개의 직사각형으로 나뉨'], '직사각형의 개수', [
    ['1칸으로 이루어진 것을 세요.', '1칸짜리 직사각형 = 6개', '1칸 6개', B],
    ['2칸으로 이루어진 것을 세요.', '2칸짜리 직사각형 = 2개', '2칸 2개', G],
    ['3칸과 6칸으로 이루어진 것을 세요.', '3칸짜리 직사각형 = 2개\n6칸짜리 직사각형 = 1개', '3칸 2 · 6칸 1', G],
    ['모두 더해요.', '직사각형의 개수 = 6 + 2 + 2 + 1 = 11 (개)', '6+2+2+1=11', R]
  ]);

  CNT('p159-practice-210', ['18개의 크기가 같은 정삼각형'], '크고 작은 마름모의 개수', [
    ['작은 정삼각형 2개로 이루어진 마름모를 세요.', '작은 삼각형 2개로 된 마름모 = 21개', '2개짜리 21개', B],
    ['작은 정삼각형 8개로 이루어진 마름모를 세요. 한 변이 작은 삼각형 한 변의 2배예요.', '작은 삼각형 8개로 된 마름모 = 4개', '8개짜리 4개', G],
    ['모두 더해요.', '마름모의 개수 = 21 + 4 = 25 (개)', '21+4=25', R]
  ]);

  CNT('p159-practice-211', ['직사각형들이 겹친 도형'], '크고 작은 직사각형의 개수', [
    ['가장 큰 직사각형과 왼쪽 위에서 시작하는 안쪽 세로로 긴 직사각형을 세요.', '가장 큰 것과 안쪽 긴 직사각형 = 1 + 1 = 2개', '큰 것 1 + 긴 것 1', B],
    ['오른쪽의 2 × 2칸 부분을 세요. 1칸짜리 4개, 2칸짜리 4개, 4칸짜리 1개예요.', '오른쪽 2 × 2칸 부분의 직사각형 = 4 + 4 + 1 = 9개', '4 + 4 + 1', G],
    ['모두 더해요.', '직사각형의 개수 = 1 + 1 + 9 = 11 (개)', '1+1+9=11', R]
  ]);

})(window);
