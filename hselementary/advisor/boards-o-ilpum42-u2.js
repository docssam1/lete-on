/* 일품 4-2 2단원(삼각형) 그림 위 판서 — 본책 u2 + 확인학습 pr2 (Sonnet 2026-12-20, 묶음 u2).
   문제 그림(svg)의 선분·글자를 읽어 그 위에 표시를 얹는다. 저장 정답과 계산이 맞지 않으면 판서를 내지 않는다.
   · 삼각형 개수 문항: 그림의 선분에서 삼각형을 찾고, 조각(가장 작은 칸) 수가 같은 것끼리 번호를 붙이거나 칠해 센다.
   · 각도·길이 문항: 꼭짓점 이름(ㄱㄴㄷ…)이 적힌 자리에서 점을 찾아 각호·길이를 손글씨로 적는다.
   손글씨 줄은 「무엇 = 식」 모양, 마지막 줄이 답. 문제 그림에는 새 힌트를 넣지 않고 풀이 단계에서만 표시한다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const kit = root.AdvisorBoardKit;
  if (!kit) return;
  const { st, B, G, R } = kit;
  const PRE = '4-2i-u2-';
  const COLS = [B, G, R];
  const flat = value => String(value ?? '').replace(/<[^>]*>/gu, '').normalize('NFKC').replace(/[\s,，]/gu, '');
  const r1 = n => Math.round(n * 10) / 10;

  /* ---------- 그림 읽기 ---------- */
  const lineSegs = svg => {
    const out = [];
    svg.querySelectorAll('line').forEach(l => out.push([+l.getAttribute('x1'), +l.getAttribute('y1'), +l.getAttribute('x2'), +l.getAttribute('y2')]));
    svg.querySelectorAll('path').forEach(p => {
      const d = p.getAttribute('d') || '';
      if (p.hasAttribute('data-angle') || /[AaCcQqSs]/u.test(d) || p.getAttribute('stroke') === 'none' || p.getAttribute('stroke-width') === '0') return;   // 칠하기만 한 모양은 선분이 아니다
      const tok = d.match(/[MLHVZmlhvz]|-?\d*\.?\d+/gu) || [];
      let i = 0, cmd = '', cur = [0, 0], start = null;
      const pts = [];
      const read = () => +tok[i++];
      while (i < tok.length) {
        if (/[MLHVZmlhvz]/u.test(tok[i])) cmd = tok[i++];
        if (cmd === 'M' || cmd === 'L') { cur = [read(), read()]; if (cmd === 'M') { start = cur; pts.push(null); } pts.push(cur); if (cmd === 'M') cmd = 'L'; }
        else if (cmd === 'H') { cur = [read(), cur[1]]; pts.push(cur); }
        else if (cmd === 'V') { cur = [cur[0], read()]; pts.push(cur); }
        else if (cmd === 'Z' || cmd === 'z') { if (start) pts.push(start); cmd = ''; }
        else return;
      }
      const xs = pts.filter(Boolean).map(q => q[0]), ys = pts.filter(Boolean).map(q => q[1]);
      if (!xs.length || Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) < 14) return;   // 직각 표시처럼 작은 것은 선분이 아니다
      for (let k = 1; k < pts.length; k++) if (pts[k] && pts[k - 1]) out.push([pts[k - 1][0], pts[k - 1][1], pts[k][0], pts[k][1]]);
    });
    return out;
  };

  /* ---------- 삼각형 찾기(저장소 문제은행 데이터 파일과 같은 방식) ---------- */
  const mergeLines = (segs, tol = 0.8) => {
    const lines = [];
    for (const [x1, y1, x2, y2] of segs) {
      const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
      if (L < 1e-6) continue;
      let a = -dy / L, b = dx / L, c = a * x1 + b * y1;
      if (a < 0 || (Math.abs(a) < 1e-9 && b < 0)) { a = -a; b = -b; c = -c; }
      const t1 = x1 * b - y1 * a, t2 = x2 * b - y2 * a, lo = Math.min(t1, t2), hi = Math.max(t1, t2);
      const ln = lines.find(l => Math.abs(l.a - a) < 2e-2 && Math.abs(l.b - b) < 2e-2 && Math.abs(l.c - c) < tol);
      if (ln) ln.iv.push([lo, hi]); else lines.push({ a, b, c, iv: [[lo, hi]] });
    }
    for (const l of lines) {
      l.iv.sort((m, n) => m[0] - n[0]);
      const merged = [l.iv[0].slice()];
      for (const [lo, hi] of l.iv.slice(1)) {
        const last = merged[merged.length - 1];
        if (lo <= last[1] + tol) last[1] = Math.max(last[1], hi); else merged.push([lo, hi]);
      }
      l.iv = merged;
    }
    return lines;
  };
  const trianglesOf = (segs, tol = 0.8, minArea = 1) => {
    const L = mergeLines(segs, tol), out = [];
    const cross = (m, n) => {
      const det = m.a * n.b - m.b * n.a;
      return Math.abs(det) < 1e-3 ? null : [(m.c * n.b - m.b * n.c) / det, (m.a * n.c - m.c * n.a) / det];
    };
    const par = (l, q) => q[0] * l.b - q[1] * l.a;
    const cover = (l, t1, t2) => { const lo = Math.min(t1, t2), hi = Math.max(t1, t2); return l.iv.some(([a, b]) => a - tol <= lo && hi <= b + tol); };
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) for (let k = j + 1; k < L.length; k++) {
      const A = L[i], B2 = L[j], C = L[k], pab = cross(A, B2), pbc = cross(B2, C), pac = cross(A, C);
      if (!pab || !pbc || !pac) continue;
      const area = Math.abs((pbc[0] - pab[0]) * (pac[1] - pab[1]) - (pac[0] - pab[0]) * (pbc[1] - pab[1])) / 2;
      if (area < minArea) continue;
      if (cover(A, par(A, pab), par(A, pac)) && cover(B2, par(B2, pab), par(B2, pbc)) && cover(C, par(C, pac), par(C, pbc))) out.push({ v: [pab, pbc, pac], area });
    }
    return out;
  };
  const angleList = t => [0, 1, 2].map(i => {
    const a = t.v[i], b = t.v[(i + 1) % 3], c = t.v[(i + 2) % 3];
    const v1 = [b[0] - a[0], b[1] - a[1]], v2 = [c[0] - a[0], c[1] - a[1]];
    return Math.acos(Math.max(-1, Math.min(1, (v1[0] * v2[0] + v1[1] * v2[1]) / Math.hypot(...v1) / Math.hypot(...v2)))) * 180 / Math.PI;
  });
  const kindOf = (t, rt = 1.5) => { const m = Math.max(...angleList(t)); return Math.abs(m - 90) <= rt ? '직' : m < 90 ? '예' : '둔'; };
  const isEquilateral = t => angleList(t).every(a => Math.abs(a - 60) <= 2.5);
  const inTri = (q, v, eps = 0) => {
    const s = (p1, p2, p3) => (p1[0] - p3[0]) * (p2[1] - p3[1]) - (p2[0] - p3[0]) * (p1[1] - p3[1]);
    const d1 = s(q, v[0], v[1]), d2 = s(q, v[1], v[2]), d3 = s(q, v[2], v[0]);
    const neg = d1 < -eps || d2 < -eps || d3 < -eps, pos = d1 > eps || d2 > eps || d3 > eps;
    return !(neg && pos);
  };
  const centroid = v => [(v[0][0] + v[1][0] + v[2][0]) / 3, (v[0][1] + v[1][1] + v[2][1]) / 3];

  /* 선분을 래스터로 그려 칸(가장 작은 조각)을 찾는다. 반환: 칸마다 중심점(그림 좌표) */
  const facesOf = segs => {
    const xs = segs.flatMap(s => [s[0], s[2]]), ys = segs.flatMap(s => [s[1], s[3]]);
    const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
    const sc = 560 / Math.max(w, h, 1), pad = 12, W = Math.ceil(w * sc) + 2 * pad, H = Math.ceil(h * sc) + 2 * pad;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d', { willReadFrequently: true });
    g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#000'; g.lineWidth = 3; g.lineCap = 'round';
    segs.forEach(s => { g.beginPath(); g.moveTo((s[0] - x0) * sc + pad, (s[1] - y0) * sc + pad); g.lineTo((s[2] - x0) * sc + pad, (s[3] - y0) * sc + pad); g.stroke(); });
    const px = g.getImageData(0, 0, W, H).data, lab = new Int32Array(W * H), faces = [];
    const white = i => px[i * 4] > 140;
    for (let s = 0; s < W * H; s++) {
      if (lab[s] || !white(s)) continue;
      const id = faces.length + 1, stack = [s]; lab[s] = id;
      let n = 0, sx = 0, sy = 0, edge = false;
      while (stack.length) {
        const p = stack.pop(), x = p % W, y = (p / W) | 0;
        n++; sx += x; sy += y;
        if (x === 0 || y === 0 || x === W - 1 || y === H - 1) edge = true;
        if (x > 0 && !lab[p - 1] && white(p - 1)) { lab[p - 1] = id; stack.push(p - 1); }
        if (x < W - 1 && !lab[p + 1] && white(p + 1)) { lab[p + 1] = id; stack.push(p + 1); }
        if (y > 0 && !lab[p - W] && white(p - W)) { lab[p - W] = id; stack.push(p - W); }
        if (y < H - 1 && !lab[p + W] && white(p + W)) { lab[p + W] = id; stack.push(p + W); }
      }
      faces.push({ n, edge, c: [(sx / n - pad) / sc + x0, (sy / n - pad) / sc + y0] });
    }
    return faces.filter(f => !f.edge && f.n >= 14).map(f => f.c);
  };

  /* ---------- 판서 조각 ---------- */
  const hand = (c, s, col = B, size = 5.2) => ({ k: 't', c: [r1(c[0]), r1(c[1])], s: String(s), col, size });
  const shade = (v, col, fill = 0.16, w = 0) => ({ k: 'p', d: `M${v.map(q => `${r1(q[0])} ${r1(q[1])}`).join('L')}Z`, col, fill, w });
  const finish = { ops: [], hl: [] };
  const names = { 예: '예각삼각형', 둔: '둔각삼각형', 직: '직각삼각형', 정: '정삼각형', 전: '삼각형' };

  /* 삼각형 개수 문항: opts.kinds = 세는 종류 목록(순서대로), opts.expect(counts) = 저장 답과 대조할 값 배열 */
  const counting = (id, opts) => {
    ORIG[PRE + id] = ({ question, prompt, svg }) => {
      const segs = opts.segs ? opts.segs(svg) : lineSegs(svg);
      if (segs.length < 3) return null;
      let tris = trianglesOf(segs);
      if (opts.pick) tris = opts.pick(tris, svg);
      const faces = facesOf(segs);
      const kinds = opts.kinds || ['전'];
      const sel = k => tris.filter(t => k === '전' ? true : k === '정' ? isEquilateral(t) : kindOf(t) === k);
      const counts = kinds.map(k => sel(k).length);
      const want = opts.expect ? opts.expect(counts) : counts;
      const got = (flat(question.answer).match(/\d+/gu) || []).map(Number);
      if (want.length !== got.length || want.some((x, i) => x !== got[i])) return null;
      // 칸 수 계산
      const cells = t => Math.max(1, faces.filter(f => inTri(f, t.v)).length);   // 아주 가는 조각은 칸 중심이 안 잡혀도 1칸으로 본다
      const steps = [];
      const sums = [];
      let no = 0;
      kinds.forEach((k, ki) => {
        const list = sel(k).map(t => ({ t, c: cells(t) })).sort((x, y) => x.c - y.c || x.t.area - y.t.area);
        const byCell = [];
        list.forEach(o => { const last = byCell[byCell.length - 1]; if (last && last.c === o.c) last.items.push(o); else byCell.push({ c: o.c, items: [o] }); });
        sums.push(byCell.map(g => g.items.length));
        byCell.forEach(g => {
          const col = COLS[no % 3];
          const label = k === '전' ? '삼각형' : names[k];
          const part = g.c === 1 ? '가장 작은' : `작은 삼각형 ${g.c}개로 된`;
          let ops;
          if (g.c === 1 && g.items.length <= 24) {
            ops = g.items.map(o => shade(o.t.v, col));
            if (Math.min(...g.items.map(o => o.t.area)) >= 40) g.items.forEach((o, i) => ops.push(hand(centroid(o.t.v), i + 1, col, 4.2)));
          } else {
            const n = g.items.length, pick = g.c >= 4 ? [0] : n <= 2 ? g.items.map((_, i) => i) : [0, n - 1];
            ops = pick.map(i => shade(g.items[i].t.v, col, 0.2)); g.shown = pick.length;
          }
          steps.push({ first: no === 0, part, label, n: g.items.length, c: g.c, ops, k, ki, sample: !(g.c === 1 && g.items.length <= 24) && g.items.length > (g.shown || 0) });
          no++;
        });
      });
      if (!steps.length) return null;
      // 칸 수 묶음이 6개를 넘으면 이웃한 묶음끼리 합쳐 6단계 안에 마친다
      const out = [];
      kinds.forEach((k, ki) => {
        const mine = steps.filter(x => x.ki === ki), room = kinds.length > 1 ? 5 : 7;
        if (mine.length <= room) { out.push(...mine); return; }
        const size = Math.ceil(mine.length / room);
        for (let q = 0; q < mine.length; q += size) {
          const chunk = mine.slice(q, q + size);
          out.push(chunk.length === 1 ? chunk[0] : { merged: true, parts: chunk, ops: chunk.flatMap(x => x.ops), label: chunk[0].label });
        }
      });
      const items = out.map(s => {
        if (s.merged) {
          const total = s.parts.reduce((a, p) => a + p.n, 0), plus = s.parts.map(p => p.n).join(' + ');
          const c1 = s.parts[0].c, c2 = s.parts[s.parts.length - 1].c;
          return st(`작은 삼각형 ${c1}~${c2}개로 된 ${s.label}을 찾아 보기를 표시하고, 모두 세어요.`, `작은 삼각형 ${c1}~${c2}개로 된 ${s.label} = ${plus} = ${total}개`, s.ops, []);
        }
        const say = s.sample ? `${s.part} ${s.label}을 찾아 보기를 표시하고, 모두 세어요.` : `${s.part} ${s.label}을 모두 찾아 표시하고 세어요.`;
        return st(say, `${s.part} ${s.label} = ${s.n}개`, s.ops, []);
      });
      items.forEach(x => { x.solo = true; });   // 이 단계의 표시는 다음 단계로 넘어가면 지운다(figure-marks.js가 solo를 지원할 때)
      const parts = [];
      kinds.forEach((k, ki) => {
        const arr = sums[ki], tot = arr.reduce((a, b) => a + b, 0);
        const label = k === '전' ? '삼각형 모두' : names[k];
        if (arr.length > 6) { for (let q = 0; q < arr.length; q += 6) parts.push(`${q ? '+ ' : `${label} = `}${arr.slice(q, q + 6).join(' + ')}`); parts.push(`= ${tot}개`); }
        else parts.push(`${label} = ${arr.length > 1 ? arr.join(' + ') + ' = ' : ''}${tot}개`);
      });
      if (opts.final) parts.push(...opts.final(counts));
      items.push(st('찾은 개수를 모두 더해요.', parts.join('\n'), [], []));
      return { given: opts.given || [], ask: opts.ask, steps: items, answerStep: finish };
    };
  };

  const TRI = ['전'];
  [
    'p18-exploration-1', 'p18-example-1-1', 'p18-example-1-2', 'p18-example-1-3', 'p18-example-1-4', 'p19-mission-2', 'p19-mission-3', 'p19-mission-4',
    'p19-mission-6', 'p19-mission-7', 'p20-exploration-2', 'p20-example-2-1', 'p20-example-2-2', 'p20-example-2-3', 'p20-example-2-4',
    'p21-mission-1', 'p21-mission-2', 'p21-mission-3', 'p21-mission-4', 'p21-mission-5', 'p21-mission-6', 'p21-mission-7', 'p21-mission-8',
    'p105-practice-1', 'p105-practice-2', 'p105-practice-3', 'p105-practice-4', 'p105-practice-5', 'p105-practice-6', 'p105-practice-7', 'p105-practice-8',
    'p106-practice-9', 'p106-practice-10', 'p106-practice-11', 'p106-practice-12', 'p106-practice-13', 'p106-practice-14', 'p106-practice-15', 'p106-practice-16',
    'p107-practice-17', 'p107-practice-18', 'p107-practice-19', 'p107-practice-20', 'p107-practice-21', 'p107-practice-22', 'p107-practice-23', 'p107-practice-24',
    'p108-practice-25', 'p108-practice-26', 'p108-practice-27', 'p108-practice-28'
  ].forEach(id => counting(id, { kinds: TRI, ask: '그림에서 찾을 수 있는 삼각형의 개수' }));
  ['p19-mission-1', 'p19-mission-5'].forEach(id => counting(id, { kinds: ['정'], ask: '그림에서 찾을 수 있는 정삼각형의 개수' }));
  counting('p19-mission-8', {
    kinds: TRI, ask: '색칠한 삼각형을 포함하는 삼각형의 개수',
    pick: (tris, svg) => {
      const fill = [...svg.querySelectorAll('path')].find(p => (p.getAttribute('fill') || 'none') !== 'none' && !p.hasAttribute('data-angle'));
      if (!fill) return [];
      const nums = (fill.getAttribute('d').match(/-?\d+(?:\.\d+)?/gu) || []).map(Number), pts = [];
      for (let i = 0; i + 1 < nums.length; i += 2) pts.push([nums[i], nums[i + 1]]);
      const c = [pts.reduce((a, q) => a + q[0], 0) / pts.length, pts.reduce((a, q) => a + q[1], 0) / pts.length];
      const area = Math.abs((pts[1][0] - pts[0][0]) * (pts[2][1] - pts[0][1]) - (pts[2][0] - pts[0][0]) * (pts[1][1] - pts[0][1])) / 2;
      return tris.filter(t => t.area > area + 1 && inTri(c, t.v, 0.3));   // 색칠한 삼각형 자신은 센 것에서 뺀다
    }
  });
  counting('p22-example-3-3', { kinds: ['직'], ask: '그림에서 찾을 수 있는 직각삼각형의 개수' });
  counting('p22-example-3-4', { kinds: ['예', '둔'], ask: '예각삼각형과 둔각삼각형의 개수' });
  counting('p23-mission-2', { kinds: ['둔'], ask: '크고 작은 둔각삼각형의 개수' });
  counting('p23-mission-3', { kinds: ['둔'], ask: '둔각삼각형의 개수' });
  counting('p23-mission-5', { kinds: ['직'], ask: '직각삼각형의 개수' });
  counting('p23-mission-7', { kinds: ['둔'], ask: '크고 작은 둔각삼각형의 개수' });
  counting('p105-practice-7', { kinds: TRI, ask: '그림에서 찾을 수 있는 삼각형의 개수' });
  counting('p108-practice-29', { kinds: ['예', '둔'], ask: '예각삼각형과 둔각삼각형의 개수' });
  counting('p108-practice-30', { kinds: ['예'], ask: '크고 작은 예각삼각형의 개수' });
  counting('p108-practice-31', {
    kinds: ['예', '둔'], ask: '예각삼각형과 둔각삼각형 중 몇 개 더 많은지',
    expect: c => [Math.abs(c[0] - c[1])],
    final: c => [`${c[0] > c[1] ? '예각' : '둔각'}삼각형이 더 많아요.`, `${c[0] > c[1] ? `${c[0]} − ${c[1]}` : `${c[1]} − ${c[0]}`} = ${Math.abs(c[0] - c[1])}개 더 많아요`]
  });
  counting('p108-practice-32', { kinds: ['예', '둔'], ask: '예각삼각형과 둔각삼각형의 개수' });
  counting('p109-practice-33', { kinds: ['예'], ask: '크고 작은 예각삼각형의 개수' });
  counting('p109-practice-34', { kinds: ['둔'], ask: '크고 작은 둔각삼각형의 개수' });
  counting('p109-practice-37', { kinds: ['직'], ask: '찾을 수 있는 직각삼각형의 개수' });
  counting('p109-practice-38', {
    kinds: ['둔'], ask: '선을 따라 그릴 수 있는 둔각삼각형의 개수',
    segs: svg => {   // 모눈은 바탕이다: 굵은 선 네 개와 풀이 기준이 선으로 보는 모눈의 가로선 두 줄(맨 아래·가운데)만 쓴다
      const all = [...svg.querySelectorAll('line')].map(l => ({ q: [+l.getAttribute('x1'), +l.getAttribute('y1'), +l.getAttribute('x2'), +l.getAttribute('y2')], w: +l.getAttribute('stroke-width') }));
      const heavy = all.filter(o => o.w >= 1.45).map(o => o.q);
      if (heavy.length !== 4) return [];
      const ys = heavy.flatMap(q => [q[1], q[3]]), base = Math.max(...ys), xs = heavy.filter(q => q[1] === base || q[3] === base).flatMap(q => q[1] === base ? [q[0]] : [q[2]]);
      const mid = [...new Set(ys)].sort((a, b) => a - b)[1], x0 = Math.min(...heavy.flatMap(q => [q[0], q[2]])), x1 = Math.max(...heavy.flatMap(q => [q[0], q[2]]));
      return heavy.concat([[Math.min(...xs), base, Math.max(...xs), base], [x0, mid, x1, mid]]);
    }
  });
  counting('p109-practice-39', {
    kinds: ['예', '둔', '직'], ask: '㉠ + ㉡ − ㉢', given: ['㉠ = 예각삼각형의 수', '㉡ = 둔각삼각형의 수', '㉢ = 직각삼각형의 수'],
    expect: c => [c[0] + c[1] - c[2]],
    final: c => [`㉠ + ㉡ − ㉢ = ${c[0]} + ${c[1]} − ${c[2]} = ${c[0] + c[1] - c[2]}`]
  });
  counting('p109-practice-40', {
    kinds: ['예', '둔'], ask: '예각삼각형과 둔각삼각형의 개수의 차',
    expect: c => [Math.abs(c[0] - c[1])],
    final: c => [`개수의 차 = ${Math.max(c[0], c[1])} − ${Math.min(c[0], c[1])} = ${Math.abs(c[0] - c[1])}`]
  });
  counting('p110-practice-44', { kinds: ['직'], ask: '크고 작은 직각삼각형의 개수' });
  /* ---------- 각도·길이 문항: 꼭짓점 이름 찾기 ---------- */
  const rad = d => d * Math.PI / 180;
  const dirOf = (a, b) => ((Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180 / Math.PI) % 360 + 360) % 360;
  const segHit = (s, t) => {
    const d = (s[2] - s[0]) * (t[3] - t[1]) - (s[3] - s[1]) * (t[2] - t[0]);
    if (Math.abs(d) < 1e-9) return null;
    const u = ((t[0] - s[0]) * (t[3] - t[1]) - (t[1] - s[1]) * (t[2] - t[0])) / d, v = ((t[0] - s[0]) * (s[3] - s[1]) - (t[1] - s[1]) * (s[2] - s[0])) / d;
    return u >= -0.01 && u <= 1.01 && v >= -0.01 && v <= 1.01 ? [s[0] + u * (s[2] - s[0]), s[1] + u * (s[3] - s[1])] : null;
  };
  /* 이름표(ㄱ, ㄴ, … / 가, 나, …)가 가장 가까운 선분 끝점·교점·원의 중심을 그 점으로 본다 */
  const geometry = svg => {
    const segs = lineSegs(svg), cand = [];
    segs.forEach(s => { cand.push([s[0], s[1]], [s[2], s[3]]); });
    for (let i = 0; i < segs.length; i++) for (let j = i + 1; j < segs.length; j++) { const h = segHit(segs[i], segs[j]); if (h) cand.push(h); }
    svg.querySelectorAll('circle').forEach(c => { const q = [+c.getAttribute('cx'), +c.getAttribute('cy')]; q.dot = true; cand.push(q); });
    const pts = {}, dist = {};
    svg.querySelectorAll('text').forEach(t => {
      const name = t.textContent.trim();
      if (!/^[ㄱ-ㅎ가-힣]$/u.test(name)) return;
      const fs = +t.getAttribute('font-size') || 9, at = [+t.getAttribute('x'), +t.getAttribute('y') - fs * 0.35];
      let best = null, bd = 1e9;
      cand.forEach(q => { const d = Math.hypot(q[0] - at[0], q[1] - at[1]) + (q.dot ? 6 : 0); if (d < bd) { bd = d; best = q; } });
      if (best && bd <= 22 && !(name in pts)) { pts[name] = best; dist[name] = bd; }
    });
    const vb = (svg.getAttribute('viewBox') || '0 0 100 100').split(/\s+/u).map(Number);
    const all = cand.length ? cand : [[0, 0]];
    const cen = [all.reduce((a, q) => a + q[0], 0) / all.length, all.reduce((a, q) => a + q[1], 0) / all.length];
    return { segs, pts, dist, vb, cen, scale: Math.max(vb[2], vb[3]) };
  };
  const toolkit = svg => {
    const g = geometry(svg), u = 1;   // 그림 글자(9pt)·선 굵기는 그림마다 같은 pt 단위라 크기를 따로 맞추지 않는다
    const placed = [...svg.querySelectorAll('text')].map(t => [+t.getAttribute('x'), +t.getAttribute('y') - 3]);   // 이미 그림에 있는 글자 자리
    const P = n => { const q = Array.isArray(n) ? n : g.pts[n]; if (!q) throw new Error(`점 ${n}을 찾지 못했어요`); return q; };
    const away = (q, d) => { const a = Math.atan2(q[1] - g.cen[1], q[0] - g.cen[0]); return [q[0] + Math.cos(a) * d, q[1] + Math.sin(a) * d]; };
    const kit2 = {
      g, P, u,
      /* 꼭짓점 V에서 반직선 VA와 VC 사이의 각(기본: 작은 쪽, big: 큰 쪽). 칠 + 가는 호 + 크기 글자 */
      ang: (V, A, C, lab, o = {}) => {
        const v = P(V), da = dirOf(v, P(A)), dc = dirOf(v, P(C)), span = (dc - da + 360) % 360;
        let a0, wide;
        if ((span <= 180) !== Boolean(o.big)) { a0 = da; wide = span; } else { a0 = dc; wide = 360 - span; }
        const r = o.r || 12, col = o.col || B, at = d => [v[0] + r * Math.cos(rad(d)), v[1] - r * Math.sin(rad(d))];
        const p0 = at(a0), p1 = at(a0 + wide), big = wide > 180 ? 1 : 0;
        const arc = `M${r1(p0[0])} ${r1(p0[1])}A${r} ${r} 0 ${big} 0 ${r1(p1[0])} ${r1(p1[1])}`;
        const mid = a0 + wide / 2, lr0 = o.lr || r + 6 + (wide < 45 ? 6 : wide < 70 ? 3 : 0);
        let tp = null;
        const tries = [[0, 0], [0, 12], [0, -12], [5, 0], [5, 14], [5, -14], [10, 0], [10, 20], [10, -20], [15, 0], [15, 25], [15, -25]];
        for (const [dr, da] of tries) {
          const ang0 = (o.la ?? mid) + da, q = [v[0] + (lr0 + dr) * Math.cos(rad(ang0)), v[1] - (lr0 + dr) * Math.sin(rad(ang0))];
          if (placed.every(z => Math.hypot(z[0] - q[0], z[1] - q[1]) >= 10.5)) { tp = q; break; }
        }
        if (!tp) tp = [v[0] + (lr0 + 15) * Math.cos(rad(o.la ?? mid)), v[1] - (lr0 + 15) * Math.sin(rad(o.la ?? mid))];
        placed.push(tp);
        return [{ k: 'p', d: `M${r1(v[0])} ${r1(v[1])}L${r1(p0[0])} ${r1(p0[1])}A${r} ${r} 0 ${big} 0 ${r1(p1[0])} ${r1(p1[1])}Z`, col, fill: o.fill ?? 0.13, w: 0 },
          { k: 'p', d: arc, col, w: 1.4 }, hand(tp, lab, col, o.size || 5)];
      },
      txt: (n, s, dx = 0, dy = 0, col = B, size = 4.8) => hand([P(n)[0] + dx * u, P(n)[1] + dy * u], s, col, size),
      at: (x, y, s, col = B, size = 4.8) => hand([x, y], s, col, size),
      /* 선분 PQ 옆(바깥쪽)에 길이를 적는다. side: 1이면 반대쪽 */
      len: (A, C, s, o = {}) => {
        const a = P(A), c = P(C), m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2], L = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1;
        let n = [-(c[1] - a[1]) / L, (c[0] - a[0]) / L];
        const out = [m[0] + n[0], m[1] + n[1]], inn = [m[0] - n[0], m[1] - n[1]];
        const dOut = Math.hypot(out[0] - g.cen[0], out[1] - g.cen[1]), dIn = Math.hypot(inn[0] - g.cen[0], inn[1] - g.cen[1]);
        if ((dOut < dIn) !== Boolean(o.inside)) n = [-n[0], -n[1]];
        const off = (o.off ?? 7) * u;
        return hand([m[0] + n[0] * off + (o.dx || 0) * u, m[1] + n[1] * off + (o.dy || 0) * u], s, o.col || B, o.size || 4.6);
      },
      /* 같은 길이 표시(짧은 빗금) */
      tick: (A, C, n = 1, col = B) => {
        const a = P(A), c = P(C), m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2], L = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, t = [(c[0] - a[0]) / L, (c[1] - a[1]) / L], nn = [-t[1], t[0]], h = 3 * u, gap = 2.2 * u;
        return Array.from({ length: n }, (_, i) => { const o = (i - (n - 1) / 2) * gap, q = [m[0] + t[0] * o, m[1] + t[1] * o]; return { k: 'l', p: [r1(q[0] - nn[0] * h), r1(q[1] - nn[1] * h)], q: [r1(q[0] + nn[0] * h), r1(q[1] + nn[1] * h)], col, w: 1.6 }; });
      },
      seg: (A, C, col = R, w = 2.2) => ({ k: 'l', p: P(A), q: P(C), col, w }),
      tri: (A, C, D, col = B, fill = 0.14, w = 1.5) => shade([P(A), P(C), P(D)], col, fill, w),
      poly: (names, col = B, fill = 0.14, w = 1.5) => shade(names.map(P), col, fill, w),
      dot: (n, col = R, r = 1.6) => ({ k: 'c', c: P(n), r: r1(r * u), fill: 0.9, w: 0, col })
    };
    return kit2;
  };
  /* 각·길이 문항 등록: build(K) 가 { given, ask, steps } 를 돌려준다. 저장 정답이 answer 와 같을 때만 쓴다. */
  const plainOf = prompt => flat(prompt?.textContent || '');
  const figure = (id, answer, needles, build) => {
    ORIG[PRE + id] = ({ question, prompt, svg }) => {
      if (!svg || flat(question?.answer) !== flat(answer)) return null;
      const text = plainOf(prompt);
      if (needles.some(n => !text.includes(flat(n)))) return null;
      const K = toolkit(svg);
      let spec;
      try { spec = build(K); } catch (e) { console.warn('ilpum42 u2 board', id, e.message); return null; }
      return spec ? Object.assign({ answerStep: finish }, spec) : null;
    };
  };
  const ops = (...parts) => parts.flat(Infinity).filter(Boolean);

  /* ---------- 저장된 풀이에서 「각 ㄱㄴㄷ = … = 70°」 같은 식을 읽어, 그 각을 그림 위에 표시 ---------- */
  const sentencesOf = html => {
    const t = document.createElement('template');
    t.innerHTML = String(html || '').replace(/<\/p>/giu, '</p>\n').replace(/<br\s*\/?>/giu, '\n');
    t.content.querySelectorAll('svg,style,script').forEach(n => n.remove());
    const out = [];
    (t.content.textContent || '').split(/\n+/u).map(x => x.trim()).filter(Boolean).forEach(par => par.split(/(?<=(?:다|요)\.)\s+/u).forEach(x => { x = x.trim(); if (x) out.push(x); }));
    return out;
  };
  const NAMEQ = /((?:각|변|선분)\s?[ㄱ-ㅎ가-힣]{2,3}|[㉠-㉿])\s*=\s*([^,;]*?)(?=\s*(?:입니다|이고|이므로|으므로|이며|이다|이에요|이 됩니다|이어서|,|\.|$))/gu;
  const ARC = /^M\s*(-?[\d.]+)[ ,]\s*(-?[\d.]+)\s*A/u;
  /* ㉠ 같은 기호가 가리키는 각호(그림의 data-angle)를 찾아 칠한 호·크기 글자를 만든다 */
  const markerWedge = (svg, ch, label, col, r = 14, size = 5) => {
    const t = [...svg.querySelectorAll('text')].find(x => x.textContent.trim() === ch);
    if (!t) return null;
    const tx = +t.getAttribute('x'), ty = +t.getAttribute('y');
    const arc = [...svg.querySelectorAll('path[data-angle]')].map(p => { try { return JSON.parse(p.getAttribute('data-angle')); } catch (e) { return null; } }).filter(Boolean)
      .sort((p, q) => Math.hypot(p.vx - tx, p.vy - ty) - Math.hypot(q.vx - tx, q.vy - ty))[0];
    if (!arc) return null;
    const V = [arc.vx, arc.vy], at = d => [V[0] + r * Math.cos(rad(d)), V[1] - r * Math.sin(rad(d))], wide = (arc.to - arc.from + 360) % 360, p0 = at(arc.from), p1 = at(arc.from + wide), mid = arc.from + wide / 2, lg = wide > 180 ? 1 : 0;
    return [{ k: 'p', d: `M${r1(V[0])} ${r1(V[1])}L${r1(p0[0])} ${r1(p0[1])}A${r} ${r} 0 ${lg} 0 ${r1(p1[0])} ${r1(p1[1])}Z`, col, fill: 0.2, w: 0 },
      { k: 'p', d: `M${r1(p0[0])} ${r1(p0[1])}A${r} ${r} 0 ${lg} 0 ${r1(p1[0])} ${r1(p1[1])}`, col, w: 1.6 },
      hand([V[0] + (r + 8) * Math.cos(rad(mid)), V[1] - (r + 8) * Math.sin(rad(mid))], label, col, size)];
  };
  const auto = (id, answer, needles, o = {}) => {
    ORIG[PRE + id] = ({ question, prompt, svg }) => {
      if (!svg || flat(question?.answer) !== flat(answer) || !question.solution) return null;
      const text = plainOf(prompt);
      if (needles.some(n => !text.includes(flat(n)))) return null;
      const K = toolkit(svg);
      const labels = [...svg.querySelectorAll('text')].map(t => ({ s: t.textContent.trim(), at: [+t.getAttribute('x'), +t.getAttribute('y')] })).filter(t => /°$/u.test(t.s));
      const used = {};   // 꼭짓점마다 이미 그은 표시 수(반지름을 조금씩 키워 겹치지 않게)
      const sents = sentencesOf(question.solution), steps = [];
      let buf = [];
      const mkOps = (m, rhs) => {
        const names = [m[1].replace(/\s/gu, '')].concat(rhs.split('=').map(x => x.trim()).filter(x => /^(?:각|변|선분)\s?[ㄱ-ㅎ가-힣]{2,3}$|^[㉠-㉿]$/u.test(x)).map(x => x.replace(/\s/gu, '')));
        const val = rhs.split('=').pop().trim().replace(/\(cm\)$/u, 'cm').match(/^(\d+(?:\.\d+)?)\s*(°|cm)$/u);
        if (!val) return [];
        const out = [];
        names.forEach(nm => {
          if (/^[㉠-㉿]$/u.test(nm)) { if (val[2] === '°') { const w = markerWedge(svg, nm, `${val[1]}°`, COLS[(used[nm] = (used[nm] || 0) + 1) % 3]); if (w) out.push(...w); } return; }
          const kind = nm[0] === '각' ? 'a' : 'l', ch = nm.replace(/^(각|변|선분)/u, '');
          if (kind === 'a' && val[2] === '°' && ch.length === 3) {
            const [a, v, c] = ch.split('');
            if (!K.g.pts[a] || !K.g.pts[v] || !K.g.pts[c]) return;
            const vp = K.g.pts[v];
            if (labels.some(l => l.s === `${val[1]}°` && Math.hypot(l.at[0] - vp[0], l.at[1] - vp[1]) < 26)) return;   // 그림에 이미 적힌 각은 다시 적지 않는다
            const k = used[v] = (used[v] || 0) + 1;
            out.push(...K.ang(v, a, c, `${val[1]}°`, { big: +val[1] > 180, r: 12 + 5 * (k - 1), col: COLS[(k - 1) % 3] }));
          } else if (kind === 'l' && val[2] === 'cm' && ch.length === 2 && K.g.pts[ch[0]] && K.g.pts[ch[1]]) out.push(K.len(ch[0], ch[1], `${val[1]}cm`));
        });
        return out;
      };
      sents.forEach(sn => {
        const ms = [...sn.matchAll(NAMEQ)];
        if (!ms.length) { buf.push(sn); return; }
        const lines = [], opList = [];
        ms.forEach(m => { const rhs = m[2].trim(); lines.push(`${m[1].replace(/\s+/gu, ' ')} = ${rhs}`); opList.push(...mkOps(m, rhs)); });
        steps.push({ say: buf.concat(sn).join(' '), lines, ops: opList });
        buf = [];
      });
      if (!steps.length) return null;
      if (buf.length) steps[steps.length - 1].say += ' ' + buf.join(' ');
      while (steps.length > 8) { const a = steps.splice(steps.length - 2, 2); steps.push({ say: a[0].say + ' ' + a[1].say, lines: a[0].lines.concat(a[1].lines), ops: a[0].ops.concat(a[1].ops) }); }
      const items = steps.map(x => Object.assign(st(x.say.length > 170 ? x.say.slice(0, 168) + '…' : x.say, '', x.ops, []), { t: (x.say.length > 170 ? x.say.slice(0, 168) + '…' : x.say) + (x.lines.length ? '\n' + x.lines.join('\n') : ''), work: x.lines }));
      // 구하는 각을 마지막에 그림에 적는다
      const sent = sentencesOf(question.prompt), askS = [...sent].reverse().find(x => /구하|몇 도|몇 cm/u.test(x)) || '';
      const ask = askS.replace(/^.*[,]\s*/u, '').replace(/(?:을|를|은|는)?\s*(?:구하세요|구하시오|몇 도인가요|몇 cm인가요|몇 도인지 구하세요)[.?]?$/u, '').replace(/\(단[^)]*\)/u, '').trim();
      let target = null;
      const askC = askS.replace(/^.*[,]\s*/u, ''), tm = askC.match(/각\s?([ㄱ-ㅎ]{3})/u), mk = askC.match(/[㉠-㉿]/u);
      const ansV = String(question.answer).replace(/<[^>]*>/gu, '').trim();
      const single = !/합|차|곱|평균/u.test(askC) && (askC.match(/각\s?[ㄱ-ㅎ]{3}|[㉠-㉿]|(?:변|선분)\s?[ㄱ-ㅎ가-힣]{2}/gu) || []).length === 1;
      if (single && /^\d+(?:\.\d+)?°$/u.test(ansV)) {
        if (tm && tm[1].split('').every(c => K.g.pts[c])) { const [a, v, c] = tm[1].split(''); target = K.ang(v, a, c, ansV, { big: parseFloat(ansV) > 180, r: 14, col: R, fill: 0.2, size: 6 }); }
        else if (mk) target = markerWedge(svg, mk[0], ansV, R, 14, 6);
      }
      if (!target && single && /^\d+(?:\.\d+)?cm$/u.test(ansV)) { const lm = askC.match(/(?:변|선분)\s?([ㄱ-ㅎ가-힣]{2})/u); if (lm && K.g.pts[lm[1][0]] && K.g.pts[lm[1][1]]) target = K.len(lm[1][0], lm[1][1], ansV, { col: R, size: 6 }); }
      return { given: o.given || [], ask: ask || o.ask || '', steps: items, answerStep: target ? { ops: [].concat(target), hl: [] } : finish };
    };
  };

  /* 각도 구하기 문항 — 풀이의 각 식을 그림 위에 */
  auto('p24-example-4-1', '75°', []);
  auto('p24-example-4-4', '110°', []);
  auto('p25-mission-4', '116°', []);
  auto('p25-mission-5', '45°', []);
  auto('p25-mission-6', '140°', []);
  auto('p26-exploration-5', '60°', []);
  auto('p26-example-5-4', '30°', []);
  auto('p27-mission-1', '30°', []);
  auto('p27-mission-2', '12cm', []);
  auto('p27-mission-3', '30°', []);
  auto('p27-mission-4', '75°', []);
  auto('p27-mission-5', '30°', []);
  auto('p28-exploration-6', '60°', []);
  auto('p28-example-6-1', '35°', []);
  auto('p28-example-6-3', '가 15°, 나 105°, 다 30°', []);
  auto('p28-example-6-4', '24°', []);
  auto('p29-mission-2', '72°', []);
  auto('p29-mission-3', '150°', []);
  auto('p29-mission-4', '15°', []);
  auto('p29-mission-5', '75°', []);
  auto('p29-mission-6', '75°', []);
  auto('p29-mission-7', '105°', []);
  auto('p29-mission-8', '90°', []);
  auto('p110-practice-45', '20°', []);
  auto('p110-practice-46', '115°', []);
  auto('p110-practice-47', '10°', []);
  auto('p110-practice-48', '25°', []);
  auto('p111-practice-49', '37°', []);
  auto('p111-practice-51', '62°', []);
  auto('p111-practice-52', '285°', []);
  auto('p111-practice-53', '125°', []);
  auto('p111-practice-54', '40°', []);
  auto('p112-practice-57', '60°', []);
  auto('p112-practice-58', '96°', []);
  auto('p112-practice-60', '160°', []);
  auto('p113-practice-66', '42', []);
  auto('p113-practice-68', '150°', []);
  auto('p113-practice-70', '30°', []);
  auto('p114-practice-73', '75°', []);
  auto('p114-practice-77', '102°', []);
  auto('p114-practice-78', '39°', []);
  auto('p114-practice-79', '80°', []);
  auto('p114-practice-80', '40°', []);
  auto('p115-practice-81', '80°', []);
  auto('p115-practice-84', '45°', []);
  auto('p115-practice-85', '12°', []);
  auto('p115-practice-86', '144°', []);
  auto('p115-practice-87', '60°', []);

  /* ---------- 둘레·길이·그리기 등 나머지 문항 ---------- */
  const hullOf = pts => {
    const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], up = [];
    p.forEach(q => { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); });
    p.slice().reverse().forEach(q => { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); });
    return lo.slice(0, -1).concat(up.slice(0, -1));
  };
  /* 둘레 문항: 겉 테두리(볼록한 모양)를 굵게 긋고, 위·아래·왼·오른 변에 길이를 적는다 */
  const perim = (id, answer, spec) => {
    ORIG[PRE + id] = ({ question, svg }) => {
      if (!svg || flat(question?.answer) !== flat(answer)) return null;
      const K = toolkit(svg), segs = K.g.segs;
      if (segs.length < 3) return null;
      const hull = hullOf(segs.flatMap(q => [[q[0], q[1]], [q[2], q[3]]])), n = hull.length, cx = hull.reduce((a, q) => a + q[0], 0) / n, cy = hull.reduce((a, q) => a + q[1], 0) / n;
      const edges = hull.map((a, i) => { const b = hull[(i + 1) % n]; return { a, b, m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }; });
      const pick = w => edges.slice().sort((e, f) => w === 'T' ? e.m[1] - f.m[1] : w === 'B' ? f.m[1] - e.m[1] : w === 'L' ? e.m[0] - f.m[0] : f.m[0] - e.m[0])[0];
      const outline = col => ({ k: 'p', d: `M${hull.map(q => `${r1(q[0])} ${r1(q[1])}`).join('L')}Z`, col, w: 2.2, fill: 0 });
      const lab = (w, text, col = B) => { const e = pick(w), vx = e.m[0] - cx, vy = e.m[1] - cy, L = Math.hypot(vx, vy) || 1; return hand([e.m[0] + vx / L * 9, e.m[1] + vy / L * 9 + (w === 'B' ? 3 : 0)], text, col, 5); };
      const all = (text, col = B) => edges.map(e => { const vx = e.m[0] - cx, vy = e.m[1] - cy, L = Math.hypot(vx, vy) || 1; return hand([e.m[0] + vx / L * 8, e.m[1] + vy / L * 8], text, col, 5); });
      const out = spec({ outline, lab, all, hull });
      return Object.assign({ answerStep: finish }, out);
    };
  };
  perim('p24-example-4-2', '80cm', ({ outline, lab }) => ({ given: ['한 변 6cm, 나머지 두 변 10cm', '이등변삼각형 10개'], ask: '도형의 둘레', steps: [
    st('이웃한 삼각형이 맞닿는 변은 둘레가 아니에요. 바깥 테두리만 표시해요.', '둘레 = 위쪽 6cm 변 + 아래쪽 6cm 변 + 양 끝의 10cm 변 2개', [outline(R)]),
    st('위쪽에는 6cm 변이 5개 놓여요.', '위쪽 = 6 × 5 = 30(cm)', [lab('T', '6×5=30')]),
    st('아래쪽에도 6cm 변이 5개 놓여요.', '아래쪽 = 6 × 5 = 30(cm)', [lab('B', '6×5=30', G)]),
    st('양 끝의 비스듬한 변은 10cm씩이에요.', '양 끝 = 10 × 2 = 20(cm)', [lab('R', '10', R)]),
    st('모두 더해요.', '둘레 = 30 + 30 + 20 = 80(cm)', [])] }));
  perim('p25-mission-7', '8개', ({ outline, lab }) => ({ given: ['한 변 8cm, 나머지 두 변 12cm', '도형의 둘레 88cm'], ask: '이어 그릴 이등변삼각형의 수', steps: [
    st('맞닿는 12cm 변은 둘레에서 빠져요. 바깥 테두리를 표시해요.', '둘레 = 양 끝의 12cm 변 2개 + 위·아래의 8cm 변', [outline(R)]),
    st('삼각형이 □개이면 위·아래에 8cm 변이 □개씩 놓여요.', '위·아래의 8cm 변 = 8 × □', [lab('T', '8×□'), lab('B', '8×□', G)]),
    st('양 끝의 변은 12cm씩이에요.', '양 끝 = 12 × 2 = 24(cm)', [lab('R', '12', R)]),
    st('둘레가 88cm가 되도록 □를 구해요.', '24 + 8 × □ = 88\n8 × □ = 64\n□ = 64 ÷ 8 = 8(개)', [])] }));
  perim('p112-practice-59', '160개', ({ outline, lab }) => ({ given: ['옆 변 15cm, 밑변 4cm', '네 변의 길이의 합 670cm'], ask: '이어 붙인 이등변삼각형의 수', steps: [
    st('사각형의 네 변을 표시해요.', '네 변 = 옆 변 2개 + 위쪽 변 + 아래쪽 변', [outline(R)]),
    st('두 옆 변은 15cm씩이에요.', '두 옆 변 = 15 + 15 = 30(cm)', [lab('R', '15', R)]),
    st('위쪽·아래쪽 변의 합을 구해요.', '위쪽 + 아래쪽 = 670 − 30 = 640(cm)', [lab('T', '4×□'), lab('B', '4×□', G)]),
    st('삼각형 1개마다 밑변 4cm가 하나씩 놓여요.', '삼각형의 수 = 640 ÷ 4 = 160(개)', [])] }));
  perim('p112-practice-62', '88cm', ({ outline, lab }) => ({ given: ['한 변 4cm인 정삼각형 20개'], ask: '사각형의 둘레', steps: [
    st('사각형의 네 변을 표시해요.', '둘레 = 위쪽 + 아래쪽 + 양쪽 옆 변', [outline(R)]),
    st('위쪽과 아래쪽에는 정삼각형의 한 변이 10개씩 놓여요.', '위쪽 = 아래쪽 = 4 × 10 = 40(cm)', [lab('T', '4×10=40'), lab('B', '4×10=40', G)]),
    st('양쪽 옆 변은 한 변씩이에요.', '옆 변 = 4cm씩', [lab('R', '4', R)]),
    st('모두 더해요.', '둘레 = 40 + 40 + 4 + 4 = 88(cm)', [])] }));
  perim('p113-practice-69', '90cm', ({ outline, all }) => ({ given: ['세 변의 합 45cm인 정삼각형 6개'], ask: '도형의 둘레', steps: [
    st('정삼각형의 한 변을 구해요.', '정삼각형의 한 변 = 45 ÷ 3 = 15(cm)', []),
    st('도형의 둘레는 정삼각형의 한 변 6개예요. 바깥 변마다 15를 적어요.', '둘레 = 한 변 6개', [outline(R), ...all('15')]),
    st('모두 더해요.', '둘레 = 15 × 6 = 90(cm)', [])] }));
  perim('p113-practice-67', '324cm', ({ outline, lab }) => ({ given: ['한 변 6cm인 작은 정삼각형 9개'], ask: '모든 정삼각형의 둘레의 합', steps: [
    st('큰 정삼각형의 한 변은 작은 변 3개예요.', '큰 정삼각형의 한 변 = 6 × 3 = 18(cm)', [outline(R), lab('B', '6×3=18')]),
    st('한 변이 6cm인 정삼각형은 9개예요.', '한 변이 6cm인 정삼각형의 둘레의 합 = 6 × 3 × 9 = 162(cm)', []),
    st('한 변이 12cm인 정삼각형은 3개예요.', '한 변이 12cm인 정삼각형의 둘레의 합 = 12 × 3 × 3 = 108(cm)', []),
    st('한 변이 18cm인 정삼각형은 1개예요.', '한 변이 18cm인 정삼각형의 둘레 = 18 × 3 = 54(cm)', []),
    st('모두 더해요.', '둘레의 합 = 162 + 108 + 54 = 324(cm)', [])] }));

  auto('p112-practice-61', '14cm', []); auto('p111-practice-56', '38cm', []); auto('p112-practice-64', '19cm', []);
  auto('p115-practice-82', '18cm', []); auto('p115-practice-83', '10cm', []); auto('p115-practice-88', '61cm', []); auto('p109-practice-35', '3', []);

  /* 시계: 두 바늘이 이루는 각 */
  const clock = (id, answer, min, hour, steps, ask) => {
    ORIG[PRE + id] = ({ question, svg }) => {
      if (!svg || flat(question?.answer) !== flat(answer)) return null;
      const K = toolkit(svg), c = [50, 50], tip = (deg, len) => [r1(c[0] + len * Math.sin(rad(deg))), r1(c[1] - len * Math.cos(rad(deg)))];
      const mt = tip(min, 29), ht = tip(hour, 20);
      const hands = [{ k: 'l', p: c, q: mt, col: B, w: 2.6 }, { k: 'l', p: c, q: ht, col: G, w: 3.4 }];
      const wedge = K.ang(c, ht, mt, `${Math.abs(hour - min)}°`, { r: 15, col: R, size: 6, lr: 25 });
      return { given: [], ask, steps: steps.map((x, i) => st(x[0], x[1], i === 0 ? [] : i === 1 ? hands : wedge, [])), answerStep: finish };
    };
  };
  clock('p110-practice-41', '예각', 150, 192.5, [
    ['시계가 나타내는 시각에 3시간 50분을 더해요.', '지난 뒤의 시각 = 2시 35분 + 3시간 50분 = 6시 25분'],
    ['6시 25분일 때 긴바늘과 짧은바늘이 가리키는 곳을 그려요.', '긴바늘 = 25 × 6° = 150°\n짧은바늘 = 6 × 30° + 25 × 0.5° = 192.5°'],
    ['두 바늘이 이루는 작은 쪽의 각을 구해요.', '두 바늘 사이의 각 = 192.5° − 150° = 42.5°\n42.5° < 90° 이므로 예각']], '두 바늘이 이루는 작은 쪽의 각의 종류');
  clock('p110-practice-42', '예각', 60, 125, [
    ['시계가 나타내는 시각은 3시 35분이에요. 35분 뒤의 시각을 구해요.', '35분 뒤의 시각 = 3시 35분 + 35분 = 4시 10분'],
    ['4시 10분일 때 긴바늘과 짧은바늘이 가리키는 곳을 그려요.', '긴바늘 = 10 × 6° = 60°\n짧은바늘 = 4 × 30° + 10 × 0.5° = 125°'],
    ['두 바늘이 이루는 작은 쪽의 각을 구해요.', '두 바늘 사이의 각 = 125° − 60° = 65°\n65° < 90° 이므로 예각']], '두 바늘이 이루는 작은 쪽의 각의 종류');

  /* 원 위의 점: 이등변삼각형 */
  const dotsOf = svg => {
    const cs = [...svg.querySelectorAll('circle')].filter(c => c.getAttribute('fill') !== 'none' && +c.getAttribute('r') < 8).map(c => [+c.getAttribute('cx'), +c.getAttribute('cy')]);
    const big = [...svg.querySelectorAll('circle')].find(c => +c.getAttribute('r') >= 8), cen = big ? [+big.getAttribute('cx'), +big.getAttribute('cy')] : [cs.reduce((a, q) => a + q[0], 0) / cs.length, cs.reduce((a, q) => a + q[1], 0) / cs.length];
    return cs.map(q => ({ q, a: (Math.atan2(q[0] - cen[0], -(q[1] - cen[1])) * 180 / Math.PI + 360) % 360 })).sort((x, y) => x.a - y.a).map(x => x.q);
  };
  const triOp = (a, b, c, col) => shade([a, b, c], col, 0.1, 1.6);
  ORIG[PRE + 'p111-practice-50'] = ({ question, svg }) => {
    if (!svg || flat(question?.answer) !== '10개') return null;
    const D = dotsOf(svg); if (D.length !== 5) return null;
    const a = [0, 1, 2, 3, 4].map(i => triOp(D[i], D[(i + 1) % 5], D[(i + 2) % 5], B));
    const b = [0, 1, 2, 3, 4].map(i => triOp(D[i], D[(i + 1) % 5], D[(i + 3) % 5], G));
    return { given: ['원 위의 같은 간격 점 5개'], ask: '만들 수 있는 이등변삼각형의 수', steps: [
      st('5개의 점 중 세 점을 고르는 방법을 세요.', '세 점을 고르는 방법 = 5 × 4 × 3 ÷ 6 = 10(가지)', []),
      st('이웃한 세 점을 고르면 두 변이 같은 간격의 점을 이어요.', '이웃한 세 점으로 만든 삼각형 = 5개', a),
      st('이웃한 두 점과 맞은편 점을 고르는 경우도 있어요.', '이웃한 두 점과 맞은편 점으로 만든 삼각형 = 5개', b),
      st('모두 이등변삼각형이에요.', '이등변삼각형 = 5 + 5 = 10(개)', [])], answerStep: finish };
  };
  ORIG[PRE + 'p25-mission-2'] = ({ question, svg }) => {
    if (!svg || flat(question?.answer) !== '4가지') return null;
    const D = dotsOf(svg); if (D.length !== 10) return null;
    const mk = k => [triOp(D[0], D[k], D[10 - k], COLS[(k - 1) % 3]), hand([(D[k][0] + D[10 - k][0]) / 2, (D[k][1] + D[10 - k][1]) / 2 + 3], `${k}칸`, COLS[(k - 1) % 3], 4.6)];
    return { given: ['원 위의 같은 간격 점 10개'], ask: '이등변삼각형의 종류의 수', steps: [
      st('이웃한 점 사이의 간격은 360° ÷ 10 = 36°예요.', '점 사이의 간격 = 360° ÷ 10 = 36°', []),
      st('꼭지각의 점에서 양쪽으로 1칸씩 떨어진 점을 이어요.', '1칸씩 = 이등변삼각형 1가지', mk(1)),
      st('2칸씩 떨어진 점을 이어요.', '2칸씩 = 이등변삼각형 1가지', mk(2)),
      st('3칸씩 떨어진 점을 이어요.', '3칸씩 = 이등변삼각형 1가지', mk(3)),
      st('4칸씩 떨어진 점을 이어요. 5칸씩은 두 점이 같아져 안 돼요.', '4칸씩 = 이등변삼각형 1가지', mk(4)),
      st('모두 세어요.', '이등변삼각형 = 1 + 1 + 1 + 1 = 4(가지)', [])], answerStep: finish };
  };

  /* 25쪽 Mission 8: 3개·2개·3개로 놓인 8개의 점 — 이웃한 점 사이가 같은 정삼각형 점 배치로 읽는다 */
  ORIG[PRE + 'p25-mission-8'] = ({ question, svg }) => {
    if (!svg || flat(question?.answer) !== '22개') return null;
    const cs = [...svg.querySelectorAll('circle')].map(c => [+c.getAttribute('cx'), +c.getAttribute('cy')]);
    if (cs.length !== 8) return null;
    const ys = cs.map(q => q[1]).sort((a, b) => a - b), cut1 = (ys[2] + ys[3]) / 2, cut2 = (ys[4] + ys[5]) / 2;
    const rowOf = q => (q[1] < cut1 ? 0 : q[1] < cut2 ? 1 : 2);
    const rows = [0, 1, 2].map(r => cs.filter(q => rowOf(q) === r).sort((a, b) => a[0] - b[0]));
    if (rows[0].length !== 3 || rows[1].length !== 2 || rows[2].length !== 3) return null;
    const P = [], L = [];                         // L: 정삼각형 점 배치에서의 자리(가로 2칸 = 이웃한 점 사이)
    rows.forEach((row, r) => row.forEach((q, i) => { P.push(q); L.push([r === 1 ? 1 + 2 * i : 2 * i, r * Math.sqrt(3)]); }));
    const d2 = (a, b) => Math.round(((L[a][0] - L[b][0]) ** 2 + (L[a][1] - L[b][1]) ** 2) * 1000) / 1000;
    const groups = { s: [], o: [], t: [], b: [] };
    for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) for (let c = b + 1; c < 8; c++) {
      const e = [d2(a, b), d2(b, c), d2(a, c)].sort((x, y) => x - y);
      const area = Math.abs((L[b][0] - L[a][0]) * (L[c][1] - L[a][1]) - (L[c][0] - L[a][0]) * (L[b][1] - L[a][1]));
      if (area < 1e-6 || !(e[0] === e[1] || e[1] === e[2])) continue;
      const k = e[2] === 4 ? 's' : e[2] === 12 && e[0] === 4 ? 'o' : e[0] === 12 ? 't' : e[0] === 16 ? 'b' : null;
      if (!k) return null;
      groups[k].push([P[a], P[b], P[c]]);
    }
    if (groups.s.length !== 6 || groups.o.length !== 12 || groups.t.length !== 2 || groups.b.length !== 2) return null;
    const small = groups.s.map((v, i) => [shade(v, B, 0.16, 1.4), hand(centroid(v), i + 1, B, 4.6)]).flat();
    const same = (u, v) => u.some(p => v.some(q => p[0] === q[0] && p[1] === q[1]));
    const o2 = groups.o.find(v => !same(v, groups.o[0])) || groups.o[groups.o.length - 1];
    const obt = [groups.o[0], o2].map((v, i) => triOp(v[0], v[1], v[2], i ? R : G));
    const tilt = groups.t.map((v, i) => triOp(v[0], v[1], v[2], i ? G : R));
    const big = groups.b.map((v, i) => triOp(v[0], v[1], v[2], i ? B : R));
    const steps = [
      st('이웃한 점 사이의 거리가 모두 같아요. 정삼각형도 두 변의 길이가 같으니 이등변삼각형이에요.', '이등변삼각형 = 두 변의 길이가 같은 삼각형(정삼각형도 포함)', []),
      st('이웃한 세 점을 이은 작은 정삼각형을 모두 찾아 세어요.', '작은 정삼각형 = 6개', small),
      st('한 점에서 이웃한 두 점으로 같은 길이의 두 변을 그은 둔각 이등변삼각형을 찾아요. 보기를 표시하고 모두 세어요.', '둔각 이등변삼각형 = 12개', obt),
      st('가운데 줄의 점 하나와 왼쪽 또는 오른쪽 끝 점 2개를 이은 기울어진 정삼각형을 찾아요.', '기울어진 정삼각형 = 2개', tilt),
      st('한 변이 작은 정삼각형 변의 2배인 큰 정삼각형을 찾아요.', '큰 정삼각형 = 2개', big)
    ];
    steps.slice(1).forEach(x => { x.solo = true; });
    steps.push(st('찾은 개수를 모두 더해요.', '이등변삼각형 = 6 + 12 + 2 + 2 = 22(개)', []));
    return { given: ['일정한 간격으로 놓인 점 8개'], ask: '만들 수 있는 이등변삼각형의 수', steps, answerStep: finish };
  };

  /* 점판 그리기: 문제은행의 답 그림(answerVisual)에서 새로 생긴 선·도형을 펜으로 그린다 */
  const drawn = (id, answer, say, work) => {
    ORIG[PRE + id] = ({ question, svg }) => {
      if (!svg || !question.answerVisual || flat(question?.answer) !== flat(answer)) return null;
      const t = document.createElement('template'); t.innerHTML = String(question.answerVisual);
      const av = t.content.querySelector('svg'); if (!av) return null;
      const key = e => e.tagName + [...e.attributes].map(a => a.name + a.value).sort().join('|');
      const have = new Set([...svg.querySelectorAll('*')].map(key));
      const added = [...av.querySelectorAll('line,path,polygon,polyline')].filter(e => !have.has(key(e)));
      if (!added.length || added.length > 12) return null;
      const ops = added.map(e => {
        if (e.tagName === 'line') return { k: 'l', p: [+e.getAttribute('x1'), +e.getAttribute('y1')], q: [+e.getAttribute('x2'), +e.getAttribute('y2')], col: R, w: 2.2 };
        if (e.tagName === 'path') return { k: 'p', d: e.getAttribute('d'), col: R, w: 2.2 };
        const pts = (e.getAttribute('points') || '').trim().split(/[\s,]+/u).map(Number);
        return { k: 'p', d: 'M' + pts.map((v, i) => i % 2 ? v : (i ? 'L' : '') + v).join(' ').replace(/ L/gu, 'L') + (e.tagName === 'polygon' ? 'Z' : ''), col: R, w: 2.2 };
      });
      return { given: [], ask: '', steps: [st(say, work, []), st('점판의 점을 따라 선을 그어요.', '', ops)], answerStep: finish };
    };
  };
  drawn('p22-exploration-3', '풀이 참조', '선분이 가로 a칸, 세로 b칸이면 직각인 선분은 가로 b칸, 세로 a칸 방향이에요.', '직각인 선분 = 가로 ↔ 세로 바꾸기');
  drawn('p23-mission-1', '풀이 참조', '선분의 두 끝점과 점판의 한 점을 꼭짓점으로 하는 삼각형을 그려요.', '세 각이 모두 90°보다 작으면 예각삼각형, 한 각이 90°보다 크면 둔각삼각형');

  /* 점판의 삼각형 중 둔각삼각형 찾기 */
  ORIG[PRE + 'p22-example-3-1'] = ({ question, svg }) => {
    if (!svg || flat(question?.answer) !== flat('㉠')) return null;
    const K = toolkit(svg);
    const marks = [...svg.querySelectorAll('text')].filter(t => /^[㉠-㉿]$/u.test(t.textContent.trim())).map(t => ({ s: t.textContent.trim(), at: [+t.getAttribute('x'), +t.getAttribute('y')] }));
    const tris = [...svg.querySelectorAll('path')].map(pa => { const n = (pa.getAttribute('d').match(/-?\d+(?:\.\d+)?/gu) || []).map(Number), v = []; for (let i = 0; i + 1 < n.length; i += 2) v.push([n[i], n[i + 1]]); return v.length >= 3 ? { v: v.slice(0, 3) } : null; }).filter(Boolean);
    if (tris.length !== 5 || marks.length !== 5) return null;
    tris.forEach(t => { const c = centroid(t.v); t.mark = marks.slice().sort((a, b) => Math.hypot(a.at[0] - c[0], a.at[1] - c[1]) - Math.hypot(b.at[0] - c[0], b.at[1] - c[1]))[0].s; const an = angleList(t); t.big = an.indexOf(Math.max(...an)); t.max = Math.max(...an); t.kind = Math.abs(t.max - 90) <= 1.5 ? '직각' : t.max > 90 ? '둔각' : '예각'; });
    const got = tris.filter(t => t.kind === '둔각').map(t => t.mark).join('');
    if (got !== '㉠') return null;
    const order = tris.slice().sort((a, b) => a.mark.localeCompare(b.mark));
    const steps = order.map((t, i) => {
      const v = t.v, b = v[t.big], o1 = v[(t.big + 1) % 3], o2 = v[(t.big + 2) % 3];
      const ops = K.ang(b, o1, o2, t.kind === '둔각' ? '둔각' : t.kind === '직각' ? '직각' : '예각', { r: 9, col: COLS[i % 3], size: 4.6, lr: 15 });
      return st(`${t.mark}의 가장 큰 각이 직각보다 큰지 살펴요.`, `${t.mark}의 가장 큰 각 = ${t.kind}`, ops, []);
    });
    steps.push(st('가장 큰 각이 직각보다 큰 삼각형을 찾아요.', '둔각삼각형 = ㉠', [], []));
    return { given: [], ask: '둔각삼각형의 기호', steps, answerStep: { ops: [{ k: 'ring', text: '㉠', col: R }], hl: [] } };
  };
  /* 점판에서 둔각삼각형이 되는 점 */
  ORIG[PRE + 'p110-practice-43'] = ({ question, svg }) => {
    if (!svg || flat(question?.answer) !== flat('①번')) return null;
    const K = toolkit(svg), cs = [...svg.querySelectorAll('circle')].map(c => ({ q: [+c.getAttribute('cx'), +c.getAttribute('cy')], r: +c.getAttribute('r') }));
    const rs = cs.map(c => c.r).sort((a, b) => a - b), rmax = rs[rs.length - 1];
    const bigs = cs.filter(c => c.r >= rmax * 0.95).map(c => c.q);
    const nums = [...svg.querySelectorAll('text')].filter(t => /^[①-⑤]$/u.test(t.textContent.trim())).map(t => ({ n: t.textContent.trim(), at: [+t.getAttribute('x'), +t.getAttribute('y')] }));
    const dot = {};
    nums.forEach(m => { dot[m.n] = bigs.slice().sort((a, b) => Math.hypot(a[0] - m.at[0], a[1] - m.at[1]) - Math.hypot(b[0] - m.at[0], b[1] - m.at[1]))[0]; });
    const seg = [...svg.querySelectorAll('line')].map(l => [+l.getAttribute('x1'), +l.getAttribute('y1'), +l.getAttribute('x2'), +l.getAttribute('y2')])[0];
    if (!seg || Object.keys(dot).length !== 5) return null;
    const A = seg[0] < seg[2] ? [seg[0], seg[1]] : [seg[2], seg[3]], Bp = seg[0] < seg[2] ? [seg[2], seg[3]] : [seg[0], seg[1]];
    const tri = (n, col) => shade([A, Bp, dot[n]], col, 0.12, 1.6);
    const left = dot['①'], ok = left[0] < A[0] - 5;
    if (!ok) return null;
    return { given: ['선분 ㄱㄴ'], ask: '둔각삼각형이 되는 점의 번호', steps: [
      st('②번 점은 점 ㄱ 바로 위예요. ㄱ에서 직각이에요.', '②번과 이은 삼각형 = 직각삼각형', [tri('②', B), ...K.ang(A, Bp, dot['②'], '90°', { r: 9, col: B, size: 4.6 })]),
      st('③, ④, ⑤번 점은 ㄱ과 ㄴ 위쪽 사이에 있어요.', '③·④·⑤번과 이은 삼각형 = 세 각이 모두 직각보다 작은 예각삼각형', [tri('③', G), tri('④', G), tri('⑤', G)]),
      st('①번 점은 점 ㄱ의 왼쪽 위에 있어요.', '①번과 이은 삼각형 = 점 ㄱ에서의 각이 90°보다 큰 둔각삼각형', [tri('①', R), ...K.ang(A, Bp, dot['①'], '둔각', { r: 11, col: R, size: 4.6, lr: 18 })]),
      st('둔각삼각형이 되는 점을 골라요.', '둔각삼각형이 되는 점 = ①번', [])], answerStep: finish };
  };
  /* 직각삼각형을 둘 붙여 이등변삼각형 만들기 */
  ORIG[PRE + 'p25-mission-1'] = ({ question, svg }) => {
    if (!svg || flat(question?.answer) !== '32cm') return null;
    return { given: ['직각삼각형의 세 변의 합 24cm', '한 변 8cm'], ask: '처음 이등변삼각형의 세 변의 길이의 합', steps: [
      st('8cm가 아닌 직각을 낀 변을 □, 가장 긴 변을 △라 해요.', '□ + 8 + △ = 24\n□ + △ = 16(cm)', [hand([270, 199], '□', B, 5), hand([282, 152], '△', B, 5)]),
      st('세 변이 정수라면 6cm, 8cm, 10cm가 돼요.', '6 + 8 + 10 = 24(cm)', [hand([270, 199], '6', R, 5), hand([284, 152], '10', R, 5)]),
      st('이 직각삼각형 두 개를 붙여 예각인 이등변삼각형을 만들어요(8cm인 변끼리 붙이기).', '붙인 세 변 = 10cm, 10cm, 12cm', [{ k: 'p', d: 'M254 121L222 190L254 190Z', col: G, fill: 0.1, w: 1.5 }, hand([238, 199], '6', G, 5)]),
      st('세 변의 길이의 합을 구해요.', '처음 이등변삼각형의 세 변의 합 = 10 + 10 + 12 = 32(cm)', [])], answerStep: finish };
  };

  /* 이등변삼각형 4개의 밑각 합 */
  ORIG[PRE + 'p111-practice-52'] = ({ question, svg }) => {
    if (!svg || flat(question?.answer) !== flat('285°')) return null;
    const arcs = [...svg.querySelectorAll('path[data-angle]')].map(a => JSON.parse(a.getAttribute('data-angle'))).filter(a => a.from === 0).sort((a, b) => a.vx - b.vx);
    if (arcs.length !== 4) return null;
    const apex = [10, 20, 40, 80], ops = arcs.map((a, i) => {
      const r = 13, m = a.to * Math.PI / 360;
      return [{ k: 'p', d: `M${r1(a.vx)} ${r1(a.vy)}L${r1(a.vx + r)} ${r1(a.vy)}A${r} ${r} 0 0 0 ${r1(a.vx + r * Math.cos(a.to * Math.PI / 180))} ${r1(a.vy - r * Math.sin(a.to * Math.PI / 180))}Z`, col: COLS[i % 3], fill: 0.18, w: 0 }, hand([a.vx + 18 * Math.cos(m) + 3, a.vy - 18 * Math.sin(m) + 4], `${a.to}°`, COLS[i % 3], 5)];
    });
    const steps = arcs.map((a, i) => st(`꼭지각이 ${apex[i]}°인 삼각형의 표시된 밑각을 구해요.`, `꼭지각이 ${apex[i]}°인 삼각형의 밑각 = (180° − ${apex[i]}°) ÷ 2 = ${a.to}°`, ops[i], []));
    steps.push(st('표시된 네 각을 모두 더해요.', '표시된 각의 합 = 85° + 80° + 70° + 50° = 285°', [], []));
    return { given: ['이등변삼각형의 두 밑각은 같아요'], ask: '표시된 각의 합', steps, answerStep: finish };
  };
  /* 정삼각형 두 개를 겹친 별 모양: 각의 개수 */
  ORIG[PRE + 'p113-practice-66'] = ({ question, svg }) => {
    if (!svg || flat(question?.answer) !== '42') return null;
    const L = [...svg.querySelectorAll('line')].map(l => [+l.getAttribute('x1'), +l.getAttribute('y1'), +l.getAttribute('x2'), +l.getAttribute('y2')]);
    if (L.length !== 6) return null;
    const pts = [];
    for (let i = 0; i < 3; i++) for (let j = 3; j < 6; j++) {
      const [a, b, c, d] = L[i], [e, f, g, h] = L[j], den = (c - a) * (h - f) - (d - b) * (g - e);
      if (Math.abs(den) < 1e-6) continue;
      const t = ((e - a) * (h - f) - (f - b) * (g - e)) / den, u = ((e - a) * (d - b) - (f - b) * (c - a)) / den;
      if (t > 0.01 && t < 0.99 && u > 0.01 && u < 0.99) {
        let th = Math.abs(Math.atan2(d - b, c - a) - Math.atan2(h - f, g - e)) * 180 / Math.PI % 180; if (th > 90) th = 180 - th;
        pts.push({ q: [a + t * (c - a), b + t * (d - b)], th: Math.round(th) });
      }
    }
    if (pts.length !== 6) return null;
    const cx = pts.reduce((x, p) => x + p.q[0], 0) / 6, cy = pts.reduce((x, p) => x + p.q[1], 0) / 6;
    const mark = (list, text, col) => list.flatMap(p => { const vx = p.q[0] - cx, vy = p.q[1] - cy, n = Math.hypot(vx, vy) || 1; return [{ k: 'c', c: p.q, r: 3.2, col, w: 1.4 }, hand([p.q[0] + vx / n * 13, p.q[1] + vy / n * 13 + 2], text, col, 5)]; });
    const p45 = pts.filter(p => p.th >= 40 && p.th <= 50), p75 = pts.filter(p => p.th >= 70 && p.th <= 80);
    if (p45.length !== 3 || p75.length !== 3) return null;
    return { given: ['한 점에서 135°'], ask: 'ㄱ × ㄴ + ㄷ', steps: [
      st('두 정삼각형의 변이 만나는 점은 6개예요. 한 점에서는 각이 4개씩 생겨요.', '135°인 점의 각 = 135°, 45°, 135°, 45°', mark([p45[0]], '45°', R)),
      st('135°인 점과 같은 점이 3개예요. 45°인 각은 점마다 2개예요.', 'ㄱ = 3 × 2 = 6(개)', mark(p45, '45°', B)),
      st('작은 삼각형의 꼭지각 60°, 밑각 45°이므로 다른 밑각은 75°예요. 75°인 점이 3개예요.', '다른 밑각 = 180° − 60° − 45° = 75°\nㄴ = 3 × 2 = 6(개)', mark(p75, '75°', G)),
      st('75°인 점에서는 105°인 각도 2개씩 생겨요.', 'ㄷ = 3 × 2 = 6(개)', mark(p75, '105°', R)),
      st('식에 넣어 계산해요.', 'ㄱ × ㄴ + ㄷ = 6 × 6 + 6 = 42', [])], answerStep: finish };
  };
})(window);
