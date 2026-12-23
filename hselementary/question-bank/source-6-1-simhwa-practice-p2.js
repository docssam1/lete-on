// 2026-12-17: 6-1 심화 확인학습 원문 데이터 (작업 묶음 p2: 채점본 스캔 64~70쪽 = 2단원 25~64번, 3단원 1~16번).
// 항목 형식과 규칙은 source-6-1-simhwa-practice.js 머리말을 본다. 그림은 교재 원본(깨끗한 판)을 보고 SVG로 다시 그렸다.
(function (root) {
  "use strict";
  const P = root.HSE_SIMHWA61_PRACTICE = root.HSE_SIMHWA61_PRACTICE || {};
  const SQ = `<span style="display:inline-block;width:0.9em;height:0.9em;border:1.3px solid #222;vertical-align:-0.12em;margin:0 1px"></span>`;
  const add = (unit, number, page, name, prompt, answer, solution, extra) => {
    if (unit === 3) prompt = prompt.replace(/□/g, SQ);
    P[`6-1-u${unit}-practice-${number}`] = Object.assign({ unit, number, page, name, prompt, answer, solution }, extra || {});
  };
  const p = t => `<p>${t}</p>`;
  const ff = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const f1 = v => { const s = (Math.round(v * 10) / 10).toFixed(1); return s.endsWith(".0") ? s.slice(0, -2) : s; };
  const rad = d => d * Math.PI / 180;

  // ---------- 2차원 도우미 ----------
  const svg = (x, y, w, h, body, maxw) => `<svg viewBox="${f1(x)} ${f1(y)} ${f1(w)} ${f1(h)}" style="width:100%;max-width:${maxw || Math.round(w)}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="문제 그림">${body}</svg>`;
  const pts = a => a.map(q => f1(q[0]) + "," + f1(q[1])).join(" ");
  const pg = (a, o) => { o = o || {}; return `<polygon points="${pts(a)}" style="fill:${o.fill || "none"};stroke:${o.stroke || "#222"};stroke-width:${o.w || 2.4}px;stroke-linejoin:round${o.dash ? ";stroke-dasharray:7 5" : ""}"/>`; };
  const ln = (a, b, o) => { o = o || {}; return `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" style="stroke:${o.stroke || "#222"};stroke-width:${o.w || 2.4}px;stroke-linecap:round${o.dash ? ";stroke-dasharray:" + (o.dash === true ? "7 5" : o.dash) : ""}"/>`; };
  const pl = (a, o) => { o = o || {}; return `<polyline points="${pts(a)}" style="fill:none;stroke:${o.stroke || "#222"};stroke-width:${o.w || 2.4}px;stroke-linejoin:round${o.dash ? ";stroke-dasharray:7 5" : ""}"/>`; };
  const tx = (x, y, t, o) => { o = o || {}; return `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${o.a || "middle"}" font-size="${o.s || 22}" fill="#222" style="font-family:inherit"${o.st ? ` font-style="${o.st}"` : ""}>${t}</text>`; };
  const arcD = (a, b, bulge) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; const cx = mx - dy / l * bulge, cy = my + dx / l * bulge; return `<path d="M${f1(a[0])} ${f1(a[1])} Q${f1(cx)} ${f1(cy)} ${f1(b[0])} ${f1(b[1])}" style="fill:none;stroke:#444;stroke-width:2px;stroke-dasharray:6 5"/>`; };
  const rp = (n, R, ph) => Array.from({ length: n }, (_, i) => { const t = 2 * Math.PI * i / n + (ph || 0); return [R * Math.sin(t), R * Math.cos(t)]; });
  const row = (items, gap) => `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px ${gap || 14}px;margin:6px 0">${items.join("")}</div>`;
  const arrowSvg = () => svg(0, 0, 40, 24, `<path d="M4 12 H28 M20 4 L32 12 L20 20" style="fill:none;stroke:#444;stroke-width:3px;stroke-linejoin:round"/>`, 36);
  const box = inner => `<div style="border:1.5px solid #333;border-radius:8px;padding:8px 14px;margin:8px auto;max-width:430px;text-align:center;line-height:1.8">${inner}</div>`;
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

  // ---------- 볼록 입체 그림 (뒷면 제거, 숨은 선은 점선) ----------
  const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  function solid(o) {
    const V = o.V, F = o.F, az = rad(o.az || 0), el = rad(o.el === undefined ? 20 : o.el), s = o.s || 10, fs = o.fs || 22;
    const ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el);
    const tr = v => { const x = v[0] * ca + v[2] * sa, z0 = -v[0] * sa + v[2] * ca; return [x, v[1] * ce - z0 * se, v[1] * se + z0 * ce]; };
    const used = new Set(); F.forEach(f => f.forEach(i => used.add(i)));
    const PV = V.map(tr);
    const ids = [...used];
    const cen = ids.reduce((a, i) => [a[0] + PV[i][0] / ids.length, a[1] + PV[i][1] / ids.length, a[2] + PV[i][2] / ids.length], [0, 0, 0]);
    const info = F.map(f => {
      let n = cross3(sub3(PV[f[1]], PV[f[0]]), sub3(PV[f[2]], PV[f[0]]));
      const fc = f.reduce((a, i) => [a[0] + PV[i][0] / f.length, a[1] + PV[i][1] / f.length, a[2] + PV[i][2] / f.length], [0, 0, 0]);
      if (dot3(n, sub3(fc, cen)) < 0) n = n.map(v => -v);
      const l = Math.hypot(n[0], n[1], n[2]) || 1; n = n.map(v => v / l);
      return { n, vis: n[2] > 0.03 };
    });
    const em = new Map();
    F.forEach((f, fi) => f.forEach((a, i) => { const b = f[(i + 1) % f.length], k = Math.min(a, b) + "_" + Math.max(a, b); const e = em.get(k) || { a, b, vis: false }; if (info[fi].vis) e.vis = true; em.set(k, e); }));
    const sc = v => { const t = tr(v); return [t[0] * s, -t[1] * s]; };
    const segs = o.segs || [], labs = o.lab || [];
    const allPts = [...ids.map(i => sc(V[i]))];
    segs.forEach(g => { allPts.push(sc(g[0]), sc(g[1])); });
    const ctr = allPts.reduce((a, q) => [a[0] + q[0] / allPts.length, a[1] + q[1] / allPts.length], [0, 0]);
    const labPos = labs.map(l => {
      const q = typeof l[1] === "number" ? sc(V[l[1]]) : sc(l[1]);
      let dx = l[2], dy = l[3];
      if (dx === undefined) { const vx = q[0] - ctr[0], vy = q[1] - ctr[1], m = Math.hypot(vx, vy) || 1; dx = vx / m * (fs * 0.9); dy = vy / m * (fs * 0.9) + fs * 0.35; }
      return [q[0] + dx, q[1] + dy, l[0], l[4] || fs];
    });
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    allPts.forEach(q => { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
    labPos.forEach(q => { const w = String(q[2]).length * q[3] * 0.55 + 4; x0 = Math.min(x0, q[0] - w); x1 = Math.max(x1, q[0] + w); y0 = Math.min(y0, q[1] - q[3]); y1 = Math.max(y1, q[1] + 6); });
    x0 -= 12; x1 += 12; y0 -= 12; y1 += 12;
    let b = "";
    const lightV = [-0.45, 0.85, 0.5];
    F.forEach((f, fi) => {
      if (!info[fi].vis) return;
      const d = Math.max(0, dot3(info[fi].n, lightV)) / 1.1;
      const g = Math.round(255 - 125 * (1 - Math.min(1, 0.25 + d)));
      b += `<polygon points="${pts(f.map(i => sc(V[i])))}" style="fill:${o.nofill ? "#fff" : o.flat ? "#e4e4e4" : `rgb(${g},${g},${g})`};stroke:none"/>`;
    });
    em.forEach(e => { if (!e.vis && !o.noHidden) b += ln(sc(V[e.a]), sc(V[e.b]), { w: 1.6, dash: "6 5" }); });
    em.forEach(e => { if (e.vis) b += ln(sc(V[e.a]), sc(V[e.b]), { w: 2.4 }); });
    segs.forEach(g => {
      const fi = g[2], vis = fi === -1 ? true : fi === -2 ? false : info[fi].vis, w = (g[3] && g[3].w) || (g[3] && g[3].thin ? 1.6 : 4.6);
      b += ln(sc(g[0]), sc(g[1]), { w, dash: vis ? false : "6 5" });
    });
    labPos.forEach(q => { b += tx(q[0], q[1], q[2], { s: q[3] }); });
    return svg(x0, y0, x1 - x0, y1 - y0, b, o.maxw || Math.round((x1 - x0) * 0.9));
  }
  const prismV = (poly, h) => poly.map(q => [q[0], 0, q[1]]).concat(poly.map(q => [q[0], h, q[1]]));
  const prismF = n => { const F = [Array.from({ length: n }, (_, i) => i), Array.from({ length: n }, (_, i) => n + i)]; for (let i = 0; i < n; i += 1) F.push([i, (i + 1) % n, n + (i + 1) % n, n + i]); return F; };
  const pyrV = (poly, h) => poly.map(q => [q[0], 0, q[1]]).concat([[0, h, 0]]);
  const pyrF = n => { const F = [Array.from({ length: n }, (_, i) => i)]; for (let i = 0; i < n; i += 1) F.push([i, (i + 1) % n, n]); return F; };
  function trunc(V, F, t, cut) {
    const V2 = V.map(v => v.slice()), pt = new Map();
    const isCut = v => !cut || cut.includes(v);
    const gp = (v, u) => { const k = v + "_" + u; if (!pt.has(k)) { V2.push(lerp(V[v], V[u], t)); pt.set(k, V2.length - 1); } return pt.get(k); };
    const nb = new Map();
    const F2 = F.map(f => { const out = []; f.forEach((v, i) => { const pr = f[(i + f.length - 1) % f.length], nx = f[(i + 1) % f.length]; if (!nb.has(v)) nb.set(v, []); nb.get(v).push([pr, nx]); if (isCut(v)) out.push(gp(v, pr), gp(v, nx)); else out.push(v); }); return out; });
    nb.forEach((pairs, v) => {
      if (!isCut(v)) return;
      const adj = new Map(); pairs.forEach(([a, c]) => { if (!adj.has(a)) adj.set(a, []); if (!adj.has(c)) adj.set(c, []); adj.get(a).push(c); adj.get(c).push(a); });
      const start = pairs[0][0]; const order = [start]; let prev = -1, cur = start;
      for (let k = 0; k < adj.size - 1; k += 1) { const nxt = adj.get(cur).find(x => x !== prev && !order.includes(x)); if (nxt === undefined) break; order.push(nxt); prev = cur; cur = nxt; }
      F2.push(order.map(u => gp(v, u)));
    });
    return { V: V2, F: F2, gp };
  }
  const tetraV = a => [[a, a, a], [a, -a, -a], [-a, a, -a], [-a, -a, a]];
  const tetraF = [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]];
  const octaV = a => [[a, 0, 0], [-a, 0, 0], [0, a, 0], [0, -a, 0], [0, 0, a], [0, 0, -a]];
  const octaF = (() => { const F = []; for (const x of [0, 1]) for (const y of [2, 3]) for (const z of [4, 5]) F.push([x, y, z]); return F; })();

  // ---------- 2단원 각기둥과 각뿔 : 25~40 (채점본 64~65쪽) ----------
  const R5 = side => side / (2 * Math.sin(Math.PI / 5));
  const HOLD_FIG = "원문 그림·정답을 더 확인해야 합니다.";

  // 25
  {
    const V = prismV(rp(5, R5(6)), 9), fig = solid({ V, F: prismF(5), az: 36, el: 22, s: 12, maxw: 230 });
    add(2, 25, 64, "각기둥을 잘라 만든 각기둥 5개의 모서리 수",
      p("오른쪽은 밑면의 모양이 정오각형인 각기둥이다. 이 각기둥을 밑면에 수직으로 잘라 모양과 크기가 같은 각기둥 5개를 만들었다. 이때 생기는 각기둥 5개의 모서리의 수의 합은 몇 개인가?") + fig,
      "45개 또는 60개",
      "<p>풀이 기준: 자르는 방법이 정해져 있지 않으므로 두 가지로 자를 수 있습니다.</p><p>밑면의 가운데에서 다섯 꼭짓점으로 자르면 합동인 삼각기둥 5개가 생깁니다. 삼각기둥 한 개의 모서리는 9개이므로 9×5=45(개)입니다.</p><p>밑면의 가운데에서 다섯 변의 가운데 점으로 자르면 합동인 사각기둥 5개가 생깁니다. 사각기둥 한 개의 모서리는 12개이므로 12×5=60(개)입니다.</p>");
  }
  // 26
  {
    const V = prismV(rp(5, R5(12)), 20);
    const K = lerp(V[9], V[4], 1 / 3), Tp = lerp(V[5], V[0], 2 / 3);
    const fig = solid({
      V, F: prismF(5), az: 0, el: 24, s: 6.5, maxw: 300,
      segs: [[V[8], K, 5], [K, Tp, 6], [Tp, V[1], 2]],
      lab: [["ㄱ", 8], ["ㅁ", 7], ["ㄹ", 6], ["ㄷ", 5, 0, 24], ["ㄴ", 9], ["ㅅ", 4], ["ㅇ", 0], ["ㅈ", 1], ["ㅂ", 3, -14, 4], ["ㅊ", 2, 14, 4], ["ㅋ", K, -16, 4], ["ㅌ", Tp, 16, 4],
        ["12 cm", lerp(V[8], V[7], 0.5), 0, -12], ["20 cm", lerp(V[6], V[1], 0.5), 44, 6]]
    });
    add(2, 26, 64, "오각기둥 옆면을 지나는 선과 사각형의 넓이",
      p("오른쪽은 밑면의 모양이 정오각형인 오각기둥의 꼭짓점 ㄱ에서 꼭짓점 ㅈ까지 옆면을 따라 선을 그린 것이다. 그을 수 있는 선 중에서 이 선의 길이가 가장 짧을 때 모서리 ㄴㅅ과 만나는 점을 점 ㅋ, 모서리 ㄷㅇ과 만나는 점을 점 ㅌ이라 하면 사각형 ㅋㅅㅇㅌ의 넓이는 몇 cm<sup>2</sup>인지 구하여라.") + fig,
      "120 cm²",
      `<p>옆면 3개를 펼치면 가로 12×3=36(cm), 세로 20 cm인 직사각형이고 선은 그 대각선입니다.</p><p>ㄴㅋ=20÷3=${ff(20, 3)}(cm), ㄷㅌ=20×2÷3=${ff(40, 3)}(cm)이므로 ㅅㅋ=${ff(40, 3)} cm, ㅇㅌ=${ff(20, 3)} cm입니다.</p><p>사각형 ㅋㅅㅇㅌ은 높이가 12 cm인 사다리꼴이므로 (${ff(40, 3)}+${ff(20, 3)})×12÷2=120(cm<sup>2</sup>)입니다.</p>`);
  }
  // 27
  {
    const V = prismV(rp(4, 8 / Math.SQRT2), 16);
    const Z = lerp(V[4], V[0], 0.25), C = lerp(V[5], V[1], 0.5), Kk = lerp(V[6], V[2], 0.75);
    const fig = solid({
      V, F: prismF(4), az: 0, el: 22, s: 11, maxw: 250, fs: 17,
      segs: [[V[7], Z, 5], [Z, C, 2], [C, Kk, 3], [Kk, V[3], 4]],
      lab: [["ㄱ", 7], ["ㄴ", 4, 0, 24], ["ㄷ", 5], ["ㄹ", 6], ["ㅁ", 3], ["ㅂ", 0, 0, 6], ["ㅅ", 1], ["ㅇ", 2, 0, 20], ["ㅈ", Z, -14, 4], ["ㅊ", C, 14, 4], ["ㅋ", Kk, -14, 4],
        ["8 cm", lerp(V[7], V[4], 0.5), -44, -16], ["8 cm", lerp(V[4], V[5], 0.5), 40, -12], ["16 cm", lerp(V[3], V[7], 0.5), -44, 4], ["8 cm", lerp(V[3], V[0], 0.5), -34, 30], ["8 cm", lerp(V[0], V[1], 0.5), 44, 26]]
    });
    add(2, 27, 64, "사각기둥 옆면 위 선분의 길이",
      p("오른쪽 그림과 같이 사각기둥의 꼭짓점 ㄱ에서 점 ㅈ, 점 ㅊ, 점 ㅋ을 지나 꼭짓점 ㅁ까지 선을 그었다. 그은 선의 길이가 가장 짧을 때 선분 ㄴㅈ의 길이는 몇 cm인가?") + fig,
      "4 cm",
      "<p>옆면 4개를 펼치면 가로 8×4=32(cm), 세로 16 cm인 직사각형이고 선은 그 대각선입니다.</p><p>가로로 8 cm 갈 때마다 세로로 16÷4=4(cm)씩 내려가므로 선분 ㄴㅈ=4 cm입니다.</p>");
  }
  // 28
  {
    const V = prismV(rp(5, R5(5)), 6);
    const E1 = lerp(V[9], V[4], 0.2), E2 = lerp(V[5], V[0], 0.4), E3 = lerp(V[6], V[1], 0.6), E4 = lerp(V[7], V[2], 0.8);
    const fig3b = solid({
      V, F: prismF(5), az: 0, el: 24, s: 17, maxw: 120,
      segs: [[V[8], E1, 5], [E1, E2, 6], [E2, E3, 2], [E3, E4, 3], [E4, V[3], 4]],
      lab: [["ㄴ", 8], ["ㄱ", 7], ["ㄷ", 9], ["ㅁ", 6], ["ㄹ", 5, 0, 22], ["ㅇ", 4], ["ㅅ", 3, -12, 4], ["ㅂ", 2, 12, 4], ["ㅈ", 0, 0, 6], ["ㅊ", 1]]
    });
    const net = svg(370, -14, 345, 340,
      pg([[380, 117], [698, 117], [698, 217], [380, 217]]) +
      [443, 510, 570, 632].map(x => ln([x, 117], [x, 217], { dash: true, w: 1.8 })).join("") +
      pg([[443, 117], [510, 117], [527, 57], [488, 8], [424, 57]]) + ln([443, 117], [510, 117], { dash: true, w: 1.8 }) +
      pg([[443, 217], [510, 217], [527, 277], [488, 314], [424, 277]]) + ln([443, 217], [510, 217], { dash: true, w: 1.8 }) +
      tx(402, 50, "ㄴ") + tx(488, 0, "ㄱ") + tx(548, 50, "ㅁ"), 170);
    add(2, 28, 64, "오각기둥을 한 바퀴 감는 선과 선분의 길이의 비",
      p("다음 그림과 같이 밑면이 정오각형이고, 높이가 6cm인 오각기둥의 꼭짓점 ㄴ에서 시작하여 꼭짓점 ㅅ까지 연결하는 가장 짧은 길이의 선을 그렸다. 전개도에 선을 그릴 때, 모서리 ㅁㅊ을 지나가는 점을 ㅋ이라고 하면 " + `${ff("(선분 ㅋㅊ)", "(선분 ㄴㅅ)")}` + "은 얼마인가?") + row([fig3b, arrowSvg(), net], 6),
      "2/5",
      `<p>풀이 기준: 꼭짓점 ㄴ에서 바로 아래 꼭짓점 ㅅ까지 옆면을 한 바퀴 감는 가장 짧은 선입니다.</p><p>펼친 옆면 5개를 지날 때마다 6÷5 cm씩 내려가므로 점 ㅋ은 옆면 3개를 지난 곳이고 ㄴ에서 6×3÷5=${ff(18, 5)}(cm) 내려온 곳입니다.</p><p>ㅋㅊ=6−${ff(18, 5)}=${ff(12, 5)}(cm), ㄴㅅ=6 cm이므로 ${ff(12, 5)}÷6=${ff(2, 5)}입니다.</p>`);
  }
  // 29
  {
    const V0 = prismV(rp(4, 6 / Math.SQRT2), 4.4), T = trunc(V0, prismF(4), 0.3, [4, 5, 6, 7]);
    add(2, 29, 64, "모서리를 잘라낸 입체도형의 꼭짓점 수",
      p("오른쪽 입체도형은 사각기둥의 네 꼭짓점 부분은 삼각뿔 모양만큼 잘라낸 것이다. 이 입체도형의 꼭짓점은 몇 개인가?") + solid({ V: T.V, F: T.F, az: 0, el: 34, s: 26, maxw: 260 }),
      "16개",
      "<p>사각기둥의 꼭짓점 8개 중 잘라낸 꼭짓점 4개는 없어지고, 잘라낸 자리마다 꼭짓점이 3개씩 생깁니다.</p><p>(남은 꼭짓점) 4개 + (새 꼭짓점) 4×3=12개 → 4+12=16(개)입니다.</p>");
  }
  // 30
  {
    const V0 = prismV(rp(7, 4 / (2 * Math.sin(Math.PI / 7))), 6.5), T = trunc(V0, prismF(7), 1 / 3);
    add(2, 30, 64, "모서리를 삼등분해 잘라낸 입체도형의 면·모서리·꼭짓점 수의 합",
      p("오른쪽 그림과 같이 칠각기둥에서 모든 모서리를 삼등분하여 각 꼭짓점에서 모서리의 삼등분한 점을 지나도록 잘라내었을 때, 남은 입체도형의 면, 모서리, 꼭짓점의 수의 합을 구하여라.") + solid({ V: V0, F: prismF(7), az: 26, el: 24, s: 22, maxw: 240 }),
      "128개",
      "<p>면: 칠각기둥의 면 7+2=9(개)와 잘라낸 꼭짓점 14개마다 생긴 삼각형 면 14개 → 23개</p><p>꼭짓점: 잘라낸 꼭짓점 하나마다 3개씩 14×3=42(개)</p><p>모서리: 처음 모서리 21개는 남고 새 삼각형마다 3개씩 14×3=42개 → 63개</p><p>합 23+42+63=128(개)입니다.</p>");
  }
  // 31
  {
    const tri = [[0, 0], [4.909, 3.45], [11, 0]].map(q => [q[0] - 5.5, q[1] - 1.2]);
    const V = prismV(tri, 12);
    const Sx = lerp(V[4], V[1], 0.25), Q = lerp(V[5], V[2], 13 / 24);
    const fig = solid({
      V, F: prismF(3), az: 0, el: 18, s: 19, maxw: 300, fs: 17,
      segs: [[V[3], Sx, 2], [Sx, Q, 3], [Q, V[0], 4]],
      lab: [["ㄱ", 3, -10, -4], ["ㄴ", 4, 0, 24], ["ㄷ", 5, 10, -4], ["ㄹ", 0, -12, 6], ["ㅁ", 1, 0, 24], ["ㅂ", 2, 12, 6], ["ㅅ", Sx, -14, 4],
        ["11cm", lerp(V[3], V[5], 0.5), 0, -12], ["6cm", lerp(V[3], V[1], 0.12), -40, 34], ["7cm", lerp(V[5], V[2], 0.12), 34, 24], ["12cm", lerp(V[3], V[0], 0.5), -34, 4]]
    });
    add(2, 31, 64, "삼각기둥에 감은 실과 선분 ㅅㅁ의 길이",
      p("오른쪽 그림과 같이 삼각기둥의 꼭짓점 ㄱ에서 꼭짓점 ㄹ까지 실로 감았다. 실의 길이가 가장 짧을 때, 선분 ㅅㅁ의 길이는 몇 cm인가?") + fig,
      "9 cm",
      "<p>옆면 3개를 펼치면 가로 6+7+11=24(cm), 세로 12 cm인 직사각형이고 실은 그 대각선입니다.</p><p>가로로 6 cm 갈 때 세로로 12×6÷24=3(cm) 내려가므로 선분 ㄴㅅ=3 cm입니다.</p><p>선분 ㅅㅁ=12−3=9(cm)입니다.</p>");
  }
  // 32
  {
    const net = extra => svg(515, 915, 480, 395,
      pg([[558, 1043], [950, 1043], [950, 1182], [558, 1182]]) + [625, 688, 753, 818, 885].map(x => ln([x, 1043], [x, 1182], { dash: true, w: 1.8 })).join("") +
      pg([[558, 1043], [625, 1043], [658, 987], [625, 931], [558, 931], [527, 987]]) + ln([558, 1043], [625, 1043], { dash: true, w: 1.8 }) +
      pg([[885, 1182], [950, 1182], [982, 1238], [950, 1296], [885, 1296], [852, 1238]]) + ln([885, 1182], [950, 1182], { dash: true, w: 1.8 }) +
      tx(540, 1052, "ㄱ", { a: "end" }) + tx(684, 996, "ㄴ", { a: "start" }) + (extra || ""), 400);
    const red = [[[558, 1043], [625, 931]], [[688, 1043], [753, 1182]], [[950, 1043], [885, 1182]], [[950, 1182], [885, 1296]]].map(g => ln(g[0], g[1], { stroke: "#d62828", w: 4.6 })).join("");
    const V = prismV(rp(6, 3, Math.PI / 2), 6.6);
    const fig = solid({
      V, F: prismF(6), az: 0, el: 28, s: 22, maxw: 210, lab: [["ㄱ", 7, 10, -8], ["ㄴ", 11, 18, 8]],
      segs: [[V[10], V[7], -1], [V[7], V[2], -2], [V[11], V[4], -1], [V[4], V[1], -2]]
    });
    add(2, 32, 64, "육각기둥의 굵은 선을 전개도에 그리기",
      p("육각기둥에 다음 그림과 같이 굵은 선을 그었다. 전개도에 굵은 선을 알맞게 그려 보아라.") + row([fig, arrowSvg(), net("")], 6),
      "전개도 위 그림 참고",
      "<p>굵은 선은 모두 4개입니다. 위쪽 육각형에서는 ㄱ에서 마주 보는 꼭짓점까지, 아래쪽 육각형에서도 마주 보는 두 꼭짓점을 잇는 대각선을 그립니다.</p><p>옆면에서는 ㄴ이 있는 쪽의 세 번째 옆면에 왼쪽 위 꼭짓점에서 오른쪽 아래 꼭짓점으로, 아래 육각형이 붙은 맨 오른쪽 옆면에 오른쪽 위 꼭짓점에서 왼쪽 아래 꼭짓점으로 대각선을 그립니다.</p>",
      { answerVisual: net(red) });
  }
  // 33
  {
    const L2 = (a, b) => ln(a, b, { w: 1.6, dash: "2 4" });
    const Pt = { ㄱ: [120, 350], ㄴ: [70, 540], ㄷ: [335, 540], ㄹ: [525, 540], ㅁ: [580, 415], ㅂ: [720, 400], ㅅ: [585, 215], ㅇ: [415, 310], ㅈ: [280, 400] };
    const E = [["ㄱ", "ㄴ"], ["ㄱ", "ㅈ"], ["ㄴ", "ㅈ"], ["ㄴ", "ㄷ"], ["ㅈ", "ㄷ"], ["ㄷ", "ㄹ"], ["ㄹ", "ㅁ"], ["ㅁ", "ㅇ"], ["ㅇ", "ㅈ"], ["ㅇ", "ㅅ"], ["ㅅ", "ㅁ"], ["ㅁ", "ㅂ"], ["ㅅ", "ㅂ"]];
    const lab = { ㄱ: [-14, -4], ㄴ: [-16, 18], ㄷ: [0, 28], ㄹ: [10, 28], ㅁ: [-4, 24], ㅂ: [22, 6], ㅅ: [0, -12], ㅇ: [-4, -12], ㅈ: [-2, -12] };
    const body = E.map(e => L2(Pt[e[0]], Pt[e[1]])).join("") + Object.keys(Pt).map(k => tx(Pt[k][0] + lab[k][0], Pt[k][1] + lab[k][1], k, { s: 24 })).join("");
    add(2, 33, 65, "오각뿔의 전개도에 붙일 수 있는 변",
      p("다음 그림은 오각뿔의 전개도의 일부분이다. 이 전개도에 한 개의 삼각형을 더 그려 넣어 전개도를 완성하려고 한다. 나머지 한 개의 삼각형을 붙일 수 있는 변을 모두 찾아 써라.") + svg(40, 190, 740, 410, body, 460),
      "변 ㄴㄷ, 변 ㄷㄹ, 변 ㅅㅂ",
      "<p>풀이 기준: 오각뿔의 옆면 5개 중 빠진 옆면은 밑면의 변 ㄷㄹ에 이어지는 삼각형입니다.</p><p>이 삼각형은 밑면의 변 ㄷㄹ에 직접 붙일 수 있고, 꼭짓점 ㄷ을 공유하는 옆면의 변 ㄴㄷ에도, 꼭짓점 ㄹ(ㅂ)을 공유하는 옆면의 변 ㅅㅂ에도 붙일 수 있습니다.</p>");
  }
  // 34
  {
    const T = [930, 100], Lf = [150, 1210], Rt = [1730, 1200], Q = [765, 820];
    const da = d => `<path d="${d}" style="fill:none;stroke:#444;stroke-width:1.3px;stroke-dasharray:5 4;vector-effect:non-scaling-stroke"/>`;
    const sl = (a, c) => `<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" style="stroke:#222;stroke-width:2.2px;stroke-linecap:round;vector-effect:non-scaling-stroke"/>`;
    const lb = (x, y, t, h) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="150" fill="#111"${h ? ' stroke="#fff" stroke-width="22" paint-order="stroke"' : ""} style="font-family:'Times New Roman','Noto Serif KR',serif">${t}</text>`;
    const body = `<polygon points="${pts([T, Lf, Rt])}" style="fill:#c6c6c6;stroke:#222;stroke-width:2.2px;stroke-linejoin:round;vector-effect:non-scaling-stroke"/>` + sl(Q, Lf) + sl(Q, Rt) + sl(Q, T) +
      da("M960 150 L750 835") + da("M770 828 L1110 832") + da("M750 842 L640 1012 L480 1135 L215 1198") + da("M1480 955 L1690 1180") +
      da("M930 100 Q250 380 150 1200") + da("M930 100 Q1600 330 1730 1200") + da("M150 1210 Q940 1560 1730 1200") +
      lb(330, 590, "8 cm", 1) + lb(1580, 590, "8 cm", 1) + lb(1040, 560, "6 cm") + lb(1280, 920, "7 cm") + lb(710, 1110, "5 cm") + lb(940, 1470, "10 cm", 1);
    add(2, 34, 65, "삼각뿔 전개도의 가장 짧은 둘레",
      p("오른쪽 그림은 삼각뿔을 위에서 본 모양이다. 이 삼각뿔의 전개도를 둘레의 길이가 가장 짧게 되도록 그렸을 때, 전개도의 둘레의 길이를 구하여라.") + svg(40, 30, 1800, 1560, body, 340),
      "36 cm",
      "<p>삼각뿔의 모서리는 6개(5, 6, 7, 8, 8, 10 cm)이고 전개도는 모서리 3개를 자르면 만들어집니다. 자른 모서리가 전개도 둘레에 두 번씩 나타납니다.</p><p>둘레가 가장 짧으려면 가장 짧은 세 모서리 5, 6, 7 cm를 자르면서 점을 모두 연결해야 하므로 (5+6+7)×2=36(cm)입니다.</p>");
  }
  // 35
  add(2, 35, 65, "정삼각형 밑면 삼각뿔의 전개도 가짓수",
    p("옆면은 모두 합동인 이등변삼각형이고, 밑면의 모양이 정삼각형인 삼각뿔의 전개도는 모두 몇 가지인가? (단, 뒤집거나 돌렸을 때 같은 모양은 같은 전개도이다.)"),
    "4가지",
    "<p>풀이 기준: 밑면과 옆면 4개 중 어느 면을 서로 이어 붙이는지로 나눕니다.</p><p>밑면에 옆면 3개를 붙인 모양 1가지, 옆면 하나에 밑면과 다른 옆면 2개를 붙인 모양 1가지, 밑면–옆면–옆면–옆면으로 이은 모양 1가지, 옆면–밑면–옆면–옆면으로 이은 모양 1가지로 모두 4가지입니다.</p>");
  // 36
  {
    const R = R5(6), V = pyrV(rp(5, R), Math.sqrt(400 - R * R));
    add(2, 36, 65, "오각뿔 전개도의 가장 긴·가장 짧은 둘레",
      p("오른쪽 입체도형은 밑면이 정오각형이고 옆면은 모두 합동인 이등변삼각형이다. 이 입체도형의 전개도 중에서 둘레의 길이가 가장 긴 전개도의 둘레의 길이와 가장 짧은 전개도의 둘레의 길이를 차례로 구하여라.") +
      solid({ V, F: pyrF(5), az: 36, el: 12, s: 7.2, maxw: 220, fs: 12, lab: [["20 cm", lerp(V[5], V[1], 0.5), 36, 0], ["6 cm", lerp(V[1], V[0], 0.5), 30, 18]] }),
      "200 cm, 88 cm",
      "<p>오각뿔의 모서리는 밑면 5개(6 cm), 옆면 모서리 5개(20 cm)이고, 전개도는 모서리 5개를 자르면 만들어집니다. 자른 모서리가 둘레에 두 번씩 나타납니다.</p><p>가장 긴 전개도: 20 cm 모서리 5개를 자름 → 20×5×2=200(cm)</p><p>가장 짧은 전개도: 6 cm 모서리 4개와 20 cm 모서리 1개를 자름 → (6×4+20)×2=88(cm)</p>");
  }
  // 37
  add(2, 37, 65, "철사로 만드는 가장 큰 사각뿔의 한 모서리",
    p("길이가 150<i>cm</i>인 철사를 이용하여 모든 모서리의 길이가 같은 가장 큰 사각뿔 한 개를 만들려고 한다. 만들 수 있는 가장 큰 사각뿔의 한 모서리의 길이를 구하여라. (단, 모서리의 길이는 자연수이다.)"),
    "18 cm",
    "<p>사각뿔의 모서리는 8개입니다. 150÷8=18…6이므로 한 모서리를 18 cm로 하면 18×8=144(cm)를 쓰고 6 cm가 남습니다.</p>");
  // 38
  {
    const card = (a, b) => `<span style="display:inline-block;border:1.5px solid #333;padding:2px 6px;margin:2px 4px;min-width:34px;text-align:center;font-size:14px;line-height:1.25">${a}<br>${b}</span>`;
    add(2, 38, 65, "카드 게임에서 영아가 이기는 경우",
      p("민수와 영아는 다음과 같이 쓰여진 카드 8장을 이용하여 게임을 하였다. 카드를 각각 2장씩 뽑아서 두 입체도형의 꼭짓점의 수의 곱이 큰 사람이 이긴다고 한다. 민수가 팔각뿔과 사각기둥을 뽑았을 때, 남은 카드 중 2장을 뽑아 영아가 이길 수 있는 경우는 모두 몇 가지인가?") +
      `<div style="display:flex;flex-wrap:wrap;justify-content:center;margin:8px 0">${card("삼각", "뿔")}${card("팔각", "뿔")}${card("사각", "기둥")}${card("팔각", "기둥")}${card("십각", "뿔")}${card("육각", "기둥")}${card("사각", "뿔")}${card("오각", "기둥")}</div>`,
      "7가지",
      "<p>민수의 꼭짓점 수의 곱: 팔각뿔 9개, 사각기둥 8개 → 9×8=72</p><p>남은 카드의 꼭짓점 수: 삼각뿔 4, 십각뿔 11, 육각기둥 12, 사각뿔 5, 오각기둥 10, 팔각기둥 16</p><p>두 수의 곱이 72보다 큰 경우: (16, 11), (16, 12), (16, 5), (16, 10), (11, 12), (11, 10), (12, 10)으로 모두 7가지입니다.</p>");
  }
  // 39
  {
    const body = pg([[895, 248], [838, 592], [955, 592]], { fill: "#e6e6e6" }) + arcD([895, 248], [838, 592], 34) + arcD([895, 248], [955, 592], -34) + arcD([838, 592], [955, 592], 14) +
      tx(770, 410, "9 cm", { s: 34 }) + tx(1025, 410, "9 cm", { s: 34 }) + tx(900, 650, "3 cm", { s: 34 });
    add(2, 39, 65, "옆면이 주어진 각뿔의 모든 모서리의 길이의 합",
      p("옆면이 오른쪽과 같은 삼각형 8개로 이루어진 각뿔이 있다. 이 각뿔의 모든 모서리의 길이의 합은 몇 cm인가?") + svg(720, 225, 400, 460, body, 260),
      "96 cm",
      "<p>옆면이 삼각형 8개이므로 팔각뿔입니다.</p><p>옆면의 모서리(9 cm) 8개 → 9×8=72(cm), 밑면의 모서리(3 cm) 8개 → 3×8=24(cm)이므로 합은 72+24=96(cm)입니다.</p>");
  }
  // 40
  add(2, 40, 65, "꼭짓점과 모서리의 수의 합이 25개인 각뿔의 면의 수",
    p("꼭짓점과 모서리의 수의 합이 25개인 각뿔이 있다. 이 각뿔의 면은 몇 개인가?"),
    "9개",
    "<p>풀이 기준: 밑면이 n각형인 각뿔의 꼭짓점은 (n+1)개, 모서리는 2×n개입니다.</p><p>(n+1)+2×n=25에서 3×n=24, n=8이므로 팔각뿔이고 면은 8+1=9(개)입니다.</p>");

  // ---------- 2단원 : 41~64 (채점본 66~68쪽) ----------
  add(2, 41, 66, "각뿔의 모서리·면·꼭짓점 수로 식 계산",
    p("이십각뿔의 모서리의 수를 ㉠개, 십오각뿔의 면의 수를 ㉡개, 십각뿔의 꼭짓점의 수를 ㉢개라고 할 때, ㉠－㉡－㉢을 구하여라."),
    "13",
    "<p>n각뿔의 모서리는 2×n개, 면은 (n+1)개, 꼭짓점은 (n+1)개입니다.</p><p>㉠=20×2=40, ㉡=15+1=16, ㉢=10+1=11이므로 40−16−11=13입니다.</p>");
  add(2, 42, 66, "각뿔을 잘랐을 때 생긴 입체도형으로 구하는 모서리 수",
    p("어떤 각뿔을 각뿔의 높이에 수직인 방향으로 잘랐다. 잘라서 생기는 두 입체도형 중 각뿔이 아닌 입체도형의 꼭짓점의 수는 모두 12개이다. 자르기 전 이 각뿔의 모서리의 수는 모두 몇 개인가?"),
    "12개",
    "<p>각뿔을 밑면에 평행하게 자르면 각뿔이 아닌 입체도형은 밑면이 n각형인 각뿔대로 꼭짓점이 2×n개입니다.</p><p>2×n=12에서 n=6이므로 육각뿔이고 모서리는 6×2=12(개)입니다.</p>");
  {
    const body = pg([[135, 22], [22, 285], [255, 285]], { w: 3.4 }) + arcD([135, 22], [22, 285], 30) + arcD([135, 22], [255, 285], -30) + arcD([22, 285], [255, 285], 18) +
      tx(40, 150, "6 cm", { s: 26, a: "end" }) + tx(240, 150, "6 cm", { s: 26, a: "start" }) + tx(138, 322, "4 cm", { s: 26 });
    add(2, 43, 66, "각뿔과 각기둥의 모서리 길이의 합이 같을 때 높이",
      p("오른쪽 그림과 같은 옆면으로 이루어진 각뿔의 모든 모서리의 길이의 합이 60cm이다. 이 각뿔과 밑면의 크기와 모양이 같은 각기둥의 모든 모서리의 길이의 합이 각뿔의 모든 모서리의 길이의 합과 같을 때, 각기둥의 높이를 구하여라.") + svg(-60, 0, 400, 345, body, 260),
      "2 cm",
      "<p>옆면은 변이 6 cm, 6 cm, 4 cm인 이등변삼각형이므로 밑면의 한 변은 4 cm, 옆면 모서리는 6 cm입니다. 밑면이 n각형이면 (6+4)×n=60에서 n=6, 육각뿔입니다.</p><p>육각기둥의 모서리는 밑면 12개(4 cm)와 높이 모서리 6개입니다. 4×12=48이므로 높이 모서리 6개의 합은 60−48=12(cm)이고, 높이는 12÷6=2(cm)입니다.</p>");
  }
  {
    const A = [318, 270], L = [205, 485], F = [350, 482], R = [462, 383], Bk = [310, 385];
    const body = pg([A, L, F], { fill: "#ececec", w: 3 }) + pg([A, F, R], { fill: "#9a9a9a", w: 3 }) +
      ln(A, Bk, { dash: true, w: 2.4 }) + ln(Bk, L, { dash: true, w: 2.4 }) + ln(Bk, R, { dash: true, w: 2.4 }) + ln(L, F, { w: 3 }) + ln(F, R, { w: 3 }) + ln(A, L, { w: 3 }) + ln(A, F, { w: 3 }) + ln(A, R, { w: 3 });
    add(2, 44, 66, "각 모서리에 10cm 간격으로 찍는 점의 수",
      p("다음 그림은 각각의 모서리의 길이가 2<i>m</i>인 각뿔이다. 각 모서리에 10<i>cm</i> 간격으로 점을 찍으려고 한다. 모두 몇 개의 점을 찍을 수 있겠는가? (단, 모든 꼭짓점에도 점을 찍는다.)") + svg(185, 250, 300, 255, body, 260),
      "157개",
      "<p>사각뿔의 모서리는 8개, 꼭짓점은 5개입니다. 한 모서리 2 m=200 cm에서 꼭짓점을 빼고 10 cm 간격으로 찍는 점은 200÷10−1=19(개)입니다.</p><p>19×8=152(개)에 꼭짓점 5개를 더하면 152+5=157(개)입니다.</p>");
  }
  {
    const H = [[755, 190], [918, 190], [1000, 332], [918, 475], [755, 475], [672, 332]], C = [836, 332];
    const body = pg(H, { fill: "#e6e6e6", w: 3.6 }) + H.map(q => ln(C, q, { w: 3.6 })).join("");
    add(2, 45, 66, "위에서 본 모양으로 알아보는 각뿔의 면의 수",
      p("오른쪽 그림은 어떤 각뿔을 위에서 본 모양이다. 이 각뿔의 면의 수를 구하여라.") + svg(650, 170, 370, 330, body, 230),
      "7개",
      "<p>위에서 본 모양이 육각형이고 꼭짓점에서 6개의 선이 만나므로 육각뿔입니다.</p><p>면은 옆면 6개와 밑면 1개로 모두 7개입니다.</p>");
  }
  {
    const Pt = { ㄱ: [298, 1038], ㅇ: [372, 938], ㅅ: [558, 920], ㅂ: [650, 1000], ㅁ: [773, 1000], ㄹ: [773, 1190], ㄷ: [650, 1190], ㄴ: [483, 1090] };
    const body = pg([Pt.ㄱ, Pt.ㅇ, Pt.ㅅ, Pt.ㅂ, Pt.ㅁ, Pt.ㄹ, Pt.ㄷ, Pt.ㄴ], { fill: "#d6d6d6" }) +
      ln(Pt.ㅇ, Pt.ㄴ, { dash: true }) + ln(Pt.ㅅ, Pt.ㄴ, { dash: true }) + ln(Pt.ㅂ, Pt.ㄴ, { dash: true }) + ln(Pt.ㅂ, Pt.ㄷ, { dash: true }) +
      tx(268, 1050, "ㄱ") + tx(350, 925, "ㅇ") + tx(562, 908, "ㅅ") + tx(662, 986, "ㅂ") + tx(796, 996, "ㅁ") + tx(480, 1122, "ㄴ") + tx(650, 1222, "ㄷ") + tx(776, 1222, "ㄹ");
    add(2, 46, 66, "전개도를 접었을 때 맞닿는 변",
      p("다음 전개도를 접었을 때, 변 ㄹㅁ과 맞닿는 변을 찾아 써라.") + svg(240, 890, 600, 360, body, 420),
      "변 ㅇㅅ",
      "<p>풀이 기준: 점 ㄴ에서 만나는 삼각형 4개가 옆면이고 사각형 ㅂㅁㄹㄷ이 밑면입니다.</p><p>밑면의 변 ㅂㄷ에 옆면 ㄴㅂㄷ이 붙어 있으므로 ㄱ=ㄷ입니다. 옆면을 차례로 돌아가 보면 ㅇ=ㄹ, ㅅ=ㅁ이므로 변 ㄹㅁ과 맞닿는 변은 변 ㅇㅅ입니다.</p>");
  }
  {
    const net = sh => svg(270, -22, 600, 235,
      pg([[295, 12], [735, 12], [840, 198], [405, 198]]) + (sh ? pg([[735, 12], [625, 198], [840, 198]], { fill: "#b9b9b9" }) : "") +
      ln([512, 12], [405, 198], { dash: true, w: 1.8 }) + ln([512, 12], [625, 198], { dash: true, w: 1.8 }) + ln([735, 12], [625, 198], { dash: true, w: 1.8 }) +
      `<circle cx="512" cy="12" r="5" fill="#222"/>` + tx(512, -6, "ㄱ"), 440);
    add(2, 47, 66, "삼각뿔 전개도에서 밑면 찾아 색칠하기",
      p("다음 삼각뿔의 전개도에서 점 ㄱ이 각뿔의 꼭짓점일 때, 밑면을 찾아 색칠하여라.") + net(false),
      "오른쪽 끝의 삼각형(점 ㄱ을 꼭짓점으로 갖지 않는 삼각형)",
      "<p>풀이 기준: 각뿔의 꼭짓점 ㄱ은 옆면 3개가 모이는 점입니다.</p><p>점 ㄱ을 꼭짓점으로 갖는 삼각형 3개가 옆면이고, 점 ㄱ을 갖지 않는 오른쪽 끝 삼각형이 밑면입니다.</p>",
      { answerVisual: net(true) });
  }
  {
    const body = pg([[765, 683], [905, 683], [905, 1007], [765, 1007]], { w: 3.4 }) + arcD([905, 683], [905, 1007], -40) + arcD([765, 1007], [905, 1007], 24) +
      tx(955, 855, "7 cm", { s: 30 }) + tx(835, 1048, "3 cm", { s: 30 });
    add(2, 48, 66, "각뿔의 밑면의 모서리를 제외한 모서리의 길이의 합",
      p("오른쪽 그림과 같은 옆면으로 이루어진 각기둥의 모든 모서리의 길이의 합이 156cm이다. 이 각기둥과 밑면의 크기와 모양이 같은 각뿔이 있다. 이 각뿔의 모든 모서리의 길이의 합이 각기둥의 모든 모서리의 길이의 합과 같을 때, 밑면의 모서리를 제외한 모서리들의 길이의 합을 구하여라. 단, 이 각기둥의 높이는 7cm이다.") + svg(735, 660, 330, 420, body, 200),
      "120 cm",
      "<p>옆면의 가로 3 cm가 밑면의 한 변이므로, 밑면이 n각형인 각기둥의 모서리의 길이의 합은 3×2×n+7×n=13×n=156에서 n=12입니다.</p><p>십이각뿔의 밑면의 모서리의 합은 3×12=36(cm)이고 모든 모서리의 합은 156 cm이므로 밑면의 모서리를 제외한 모서리들의 합은 156−36=120(cm)입니다.</p>");
  }
  // 49
  {
    const net = extra => svg(790, 490, 460, 410,
      pg([[897, 665], [1055, 665], [1057, 768], [897, 768]], { fill: "#e4e4e4" }) +
      pg([[897, 665], [1055, 665], [975, 517]], { fill: "#e4e4e4" }) + pg([[897, 665], [825, 590], [975, 517]], { fill: "#e4e4e4" }) +
      pg([[1055, 665], [1215, 715], [1057, 768]], { fill: "#e4e4e4" }) + pg([[1057, 768], [1215, 715], [1180, 880]], { fill: "#e4e4e4" }) +
      ln([897, 665], [1055, 665], { dash: true, w: 1.8 }) + ln([1055, 665], [1057, 768], { dash: true, w: 1.8 }) + ln([897, 665], [975, 517], { dash: true, w: 1.8 }) + ln([1057, 768], [1215, 715], { dash: true, w: 1.8 }) +
      tx(876, 668, "ㄱ", { a: "end" }) + tx(1080, 648, "ㄴ", { a: "start" }) + (extra || ""), 360);
    const md = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const pP = [975, 517], bk1 = [825, 590], pP2 = [1215, 715], bk2 = [1180, 880];
    const s1 = md(pP, bk1), x1 = md([897, 665], pP), y1 = md([1057, 768], pP2), e1 = md(pP2, bk2);
    const red = [[s1, x1], [x1, [1055, 665]], [[1055, 665], y1], [y1, e1]].map(g => ln(g[0], g[1], { stroke: "#d62828", w: 4.6 })).join("");
    const V = pyrV([[-1.7, -1.1], [1.7, -1.1], [1.7, 1.1], [-1.7, 1.1]], 2.2), mid = (a, b) => lerp(a, b, 0.5);
    const fig = solid({
      V, F: pyrF(4), az: -40, el: 25, s: 70, maxw: 270, lab: [["ㄱ", 3, -10, 8], ["ㄴ", 2, 0, 24]],
      segs: [[mid(V[4], V[0]), mid(V[3], V[4]), -2], [mid(V[3], V[4]), V[2], -1], [V[2], mid(V[1], V[4]), -1], [mid(V[1], V[4]), mid(V[4], V[0]), -2]]
    });
    add(2, 49, 67, "사각뿔의 겉면에 그은 선을 전개도에 그리기",
      p("아래 왼쪽 그림과 같이 사각뿔의 겉면에 선을 그렸다. 선이 지나간 자리를 전개도에 그려 넣어라.") + row([fig, arrowSvg(), net("")], 6),
      "전개도 위 그림 참고",
      "<p>선은 모서리의 가운뎃점 세 곳과 꼭짓점 ㄴ을 지납니다. ㄴ이 있는 앞쪽 두 옆면에서는 한 가운뎃점에서 ㄴ까지, ㄴ에서 다른 가운뎃점까지 선분이 하나씩 있고, 뒤쪽 두 옆면에서는 가운뎃점끼리 이은 선분이 하나씩 있습니다.</p><p>전개도에서는 ㄴ을 지나는 두 선분을 ㄴ이 있는 위쪽 삼각형과 오른쪽 삼각형에 그리고, 가운뎃점끼리 이은 나머지 두 선분을 그 옆의 왼쪽 위 삼각형과 오른쪽 아래 삼각형에 그립니다.</p>",
      { answerVisual: net(red) });
  }
  add(2, 50, 67, "각뿔을 높이의 중간에서 자른 입체도형의 꼭짓점 수",
    p("어떤 각뿔을 밑면에 수평으로 높이의 중간 지점을 잘랐다. 이때 만들어진 각뿔이 아닌 입체도형의 꼭짓점이 30개일 때 자르기 전 각뿔의 꼭짓점은 모두 몇 개인가?"),
    "16개",
    "<p>각뿔이 아닌 입체도형은 밑면이 n각형인 각뿔대이고 꼭짓점은 2×n개입니다.</p><p>2×n=30에서 n=15이므로 십오각뿔이고 꼭짓점은 15+1=16(개)입니다.</p>");
  {
    const Pa = [585, 610], Pb = [980, 310], Pc = [1365, 590], Pd = [1225, 1055], Pe = [735, 1055], X1 = [110, 505], X2 = [270, 960], X3 = [410, 1420], X4 = [1415, 110], X5 = [1690, 950];
    const fc = a => `<polygon points="${pts(a)}" style="fill:#cfcfcf;stroke:#222;stroke-width:2.2px;stroke-linejoin:round;vector-effect:non-scaling-stroke"/>`;
    const dl = (a, b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:#222;stroke-width:1.6px;stroke-dasharray:7 5;vector-effect:non-scaling-stroke"/>`;
    const body = [[Pa, Pb, Pc, Pd, Pe], [Pa, X2, Pe], [Pa, X1, X2], [X2, X3, Pe], [Pb, X4, Pc], [Pc, X5, Pd]].map(fc).join("") +
      dl(Pa, Pe) + dl(Pa, X2) + dl(X2, Pe) + dl(Pb, Pc) + dl(Pc, Pd) +
      `<path d="M905 385 Q970 430 1040 385" style="fill:none;stroke:#555;stroke-width:1.2px;vector-effect:non-scaling-stroke"/>` +
      `<text x="965" y="545" text-anchor="middle" font-size="125" fill="#111" style="font-family:'Times New Roman','Noto Serif KR',serif">108°</text>` +
      `<path d="M705 1105 Q770 1150 800 1085" style="fill:none;stroke:#555;stroke-width:1.2px;vector-effect:non-scaling-stroke"/>` +
      `<circle cx="810" cy="1215" r="70" style="fill:#fff;stroke:#222;stroke-width:2px;vector-effect:non-scaling-stroke"/><text x="810" y="1250" text-anchor="middle" font-size="95" fill="#111">ㄱ</text>`;
    add(2, 51, 67, "오각뿔 전개도에서 각의 크기",
      p("다음 그림은 밑면이 정오각형이고 모든 모서리의 길이가 같은 오각뿔의 전개도이다. 각 ㉠의 크기는 몇 도인가?") + svg(60, 60, 1700, 1420, body, 340),
      "132°",
      "<p>모든 모서리의 길이가 같으므로 옆면은 정삼각형이고 정오각형의 한 각은 108°입니다.</p><p>꼭짓점 ㉠ 둘레의 한 바퀴는 360°이고 정오각형 108°와 정삼각형 2개 60°×2=120°를 빼면 ㉠=360−108−120=132(°)입니다.</p>");
  }
  {
    const S = (a, b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:#222;stroke-width:1.8px;stroke-linecap:round;vector-effect:non-scaling-stroke"/>`;
    const D = (a, b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:#333;stroke-width:1.3px;stroke-dasharray:5 4;vector-effect:non-scaling-stroke"/>`;
    const Po = (a, fill) => `<polygon points="${pts(a)}" style="fill:${fill || "none"};stroke:#222;stroke-width:1.8px;stroke-linejoin:round;vector-effect:non-scaling-stroke"/>`;
    const arrow = x => `<path d="M${x - 50} 418 H${x + 40} M${x - 50} 444 H${x + 40} M${x + 20} 398 L${x + 60} 431 L${x + 20} 464" style="fill:none;stroke:#222;stroke-width:2.4px;stroke-linejoin:round;vector-effect:non-scaling-stroke"/>`;
    const o1 = Po([[385, 100], [65, 550], [385, 810], [705, 548]]) + D([65, 550], [705, 548]) + D([385, 100], [385, 810]);
    const o2 = Po([[1340, 100], [1025, 548], [1340, 812], [1665, 548]]) + D([1025, 548], [1665, 548]) + S([1340, 100], [1340, 335]) + D([1340, 335], [1340, 590]) + S([1340, 590], [1340, 812]) +
      S([1238, 250], [1340, 335]) + S([1340, 335], [1450, 250]) + D([1238, 250], [1450, 250]) + S([1245, 720], [1340, 590]) + S([1340, 590], [1450, 720]) + D([1245, 720], [1450, 720]) +
      S([1128, 410], [1128, 648]) + D([1128, 415], [1230, 548]) + D([1230, 548], [1128, 640]) + S([1562, 410], [1562, 635]) + D([1562, 410], [1455, 548]) + D([1455, 548], [1562, 635]);
    const o3 = Po([[2155, 245], [2380, 245], [2490, 395], [2490, 590], [2380, 720], [2165, 720], [2040, 630], [2040, 395]]) +
      Po([[2155, 245], [2380, 245], [2265, 330]], "#c8c8c8") + Po([[2165, 720], [2380, 720], [2270, 580]], "#c8c8c8") + Po([[2040, 415], [2040, 620], [2150, 545]], "#c8c8c8") + Po([[2490, 395], [2490, 600], [2375, 545]], "#c8c8c8") +
      S([2265, 330], [2265, 545]) + D([2150, 545], [2375, 545]);
    const fig3 = svg(30, 70, 2500, 780, o1 + arrow(855) + o2 + arrow(1835) + o3, 360);
    add(2, 52, 67, "정사면체의 꼭짓점을 잘라낸 입체도형",
      p("다음 그림은 정사면체의 모든 모서리를 삼등분하여 각 꼭짓점에서 모서리의 삼등분점을 지나도록 잘라내고 남은 입체도형이다. 이 입체도형의 꼭짓점, 모서리, 면의 개수를 각각 구하여라.") +
      fig3,
      "꼭짓점 12개, 모서리 18개, 면 8개",
      "<p>정사면체의 꼭짓점 4개를 모두 잘라내면 꼭짓점마다 삼각형 면이 1개씩 생깁니다.</p><p>꼭짓점: 4×3=12(개), 면: 처음 4개+새로 생긴 4개=8(개), 모서리: 처음 6개+삼각형의 모서리 4×3=12개=18(개)입니다.</p>");
  }
  {
    const body = pg([[755, 172], [1022, 172], [1022, 483], [755, 483]], { w: 2.4 }) + pg([[888, 172], [758, 483], [1020, 483]], { fill: "#e0e0e0", w: 4 }) +
      ln([758, 483], [732, 518], { w: 2.2 }) + ln([758, 483], [752, 527], { w: 2.2 }) + `<circle cx="726" cy="526" r="9" style="fill:none;stroke:#222;stroke-width:2px"/><circle cx="754" cy="536" r="9" style="fill:none;stroke:#222;stroke-width:2px"/>` +
      ln([1020, 483], [1046, 518], { w: 2.2 }) + ln([1020, 483], [1026, 527], { w: 2.2 }) + `<circle cx="1052" cy="526" r="9" style="fill:none;stroke:#222;stroke-width:2px"/><circle cx="1024" cy="536" r="9" style="fill:none;stroke:#222;stroke-width:2px"/>`;
    add(2, 53, 67, "각기둥 모양의 상자를 각뿔로 만들 때 잘라내는 부분의 넓이",
      p("밑면은 한 변의 길이가 6cm인 정사각형 모양이고, 높이가 7cm인 각기둥 모양의 상자가 있다. 이 상자의 옆면을 오른쪽 그림과 같은 모양으로 모두 잘라낸 후 각뿔을 만들려고 한다. 각기둥을 각뿔로 만들면서 잘라내는 부분의 넓이를 구하여라.") + svg(700, 150, 400, 430, body, 240),
      "120 cm²",
      "<p>풀이 기준: 상자의 위쪽 밑면 6×6=36(cm<sup>2</sup>)도 각뿔을 만들 때 잘라냅니다.</p><p>옆면 하나는 가로 6 cm, 세로 7 cm이고 삼각형 부분의 넓이는 6×7÷2=21(cm<sup>2</sup>)이므로 잘라내는 부분은 42−21=21(cm<sup>2</sup>)씩 4개로 84 cm<sup>2</sup>입니다.</p><p>36+84=120(cm<sup>2</sup>)입니다.</p>");
  }
  {
    const V = pyrV(rp(5, R5(4)), 7);
    add(2, 54, 67, "각뿔의 꼭짓점에서 모든 꼭짓점을 한 번씩 지나는 방법",
      p("오른쪽 입체도형에서 각뿔의 꼭짓점 ㄱ에서 출발하여 모서리를 따라 모든 꼭짓점을 한 번씩만 지날 수 있는 방법은 모두 몇 가지인가?") + solid({ V, F: pyrF(5), az: 36, el: 14, s: 30, maxw: 230, lab: [["ㄱ", 5, 0, -8]] }),
      "10가지",
      "<p>ㄱ에서 출발하여 밑면의 꼭짓점 5개 중 한 곳으로 가는 방법이 5가지입니다.</p><p>그 다음 밑면의 모서리를 따라 시계 방향 또는 시계 반대 방향 2가지로 나머지 꼭짓점을 모두 지날 수 있으므로 5×2=10(가지)입니다.</p>");
  }
  {
    const s = 3, R = s / Math.SQRT2, poly = rp(4, R);
    const V = poly.map(q => [q[0], 0, q[1]]).concat(poly.map(q => [q[0], s, q[1]])).concat([[0, s + 3.7, 0]]);
    const F = [[0, 1, 2, 3]]; for (let i = 0; i < 4; i += 1) F.push([i, (i + 1) % 4, 4 + (i + 1) % 4, 4 + i]); for (let i = 0; i < 4; i += 1) F.push([4 + i, 4 + (i + 1) % 4, 8]);
    add(2, 55, 67, "삼각형 4개와 사각형 5개로 만든 입체도형의 꼭짓점·모서리·면",
      p("변의 길이가 모두 같은 삼각형 4개와 사각형 5개로 오른쪽 그림과 같은 입체도형을 만들었다. 이 입체도형의 꼭짓점의 수를 ㉠, 모서리의 수를 ㉡, 면의 수를 ㉢이라 할 때, ㉠＋㉢－㉡의 값을 구하여라.") + solid({ V, F, az: 0, el: 30, s: 34, maxw: 200, nofill: true }),
      "2",
      "<p>꼭짓점: 위 꼭짓점 1개 + 가운데 4개 + 아래 4개 → ㉠=9</p><p>모서리: 위쪽 8개 + 옆 4개 + 아래 4개 → ㉡=16</p><p>면: 삼각형 4개 + 사각형 5개 → ㉢=9이므로 ㉠＋㉢－㉡=9+9−16=2입니다.</p>");
  }
  {
    const S = (a, b, w) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:#222;stroke-width:${w || 2.2}px;stroke-linecap:round;vector-effect:non-scaling-stroke"/>`;
    const D = (a, b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:#333;stroke-width:1.5px;stroke-dasharray:6 4;vector-effect:non-scaling-stroke"/>`;
    const A = [525, 225], P1 = [378, 495], P2 = [680, 492], P3 = [528, 610], L = [145, 925], R = [910, 925], B = [525, 1225];
    const Hx = [[1605, 260], [1940, 260], [2280, 850], [2110, 1135], [1440, 1135], [1268, 850]];
    const body = S(P1, L) + S(P2, R) + S(L, B) + S(R, B) + S(P1, P2) + S(P1, P3) + S(P2, P3) + S(P3, B, 1.4) + D(L, R) + D(A, P3) + D(A, P1) + D(A, P2) +
      `<polygon points="${pts(Hx)}" style="fill:none;stroke:#222;stroke-width:2.2px;stroke-linejoin:round;vector-effect:non-scaling-stroke"/>` + D([1445, 545], [2105, 545]) + D([1445, 545], [1775, 1125]) + D([2105, 545], [1775, 1125]);
    const fig = svg(100, 170, 2250, 1100, body, 380);
    add(2, 56, 67, "삼각뿔을 잘라낸 입체도형의 단면의 넓이",
      p("다음 그림은 정삼각형 모양의 종이 4장을 가지고 삼각뿔을 만들어 밑면에 평행한 평면으로 잘라낸 겨냥도와 그 전개도이다. 전개도의 넓이가 435cm<sup>2</sup>이고 단면의 넓이가 밑면의 넓이의 " + ff(2, 9) + "배일 때, 단면의 넓이는 몇 cm<sup>2</sup>인가?") + fig,
      "29 cm²",
      `<p>풀이 기준: 전개도는 밑면 1개와 잘린 옆면 3개이고 단면은 포함하지 않습니다.</p><p>밑면의 넓이를 1로 보면 잘라낸 작은 삼각뿔의 옆면은 ${ff(2, 9)}만큼씩이므로 잘린 옆면 하나는 1−${ff(2, 9)}=${ff(7, 9)}입니다. 전개도는 1+${ff(7, 9)}×3=${ff(30, 9)}입니다.</p><p>단면의 넓이는 435×${ff(2, 9)}÷${ff(30, 9)}=435×2÷30=29(cm<sup>2</sup>)입니다.</p>`);
  }
  {
    const TL = [145, 320], TR = [1140, 320], BL = [145, 1315], BR = [1140, 1315], Pt = [640, 570], Pl = [385, 820], Pb = [635, 1065], Pr = [890, 820];
    const S = (a, b, w, c) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:${c || "#222"};stroke-width:${w || 1.8}px;stroke-linecap:round;vector-effect:non-scaling-stroke"/>`;
    const D = (a, b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:#333;stroke-width:1.4px;stroke-dasharray:6 4;vector-effect:non-scaling-stroke"/>`;
    const AR = d => `<path d="${d}" style="fill:none;stroke:#333;stroke-width:1.4px;stroke-dasharray:6 4;vector-effect:non-scaling-stroke"/>`;
    const LB = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="125" fill="#111" stroke="#fff" stroke-width="20" paint-order="stroke" style="font-family:'Times New Roman','Noto Serif KR',serif">${t}</text>`;
    const body = S(TL, TR, 1.2, "#555") + S(TR, BR, 1.2, "#555") + S(BR, BL, 1.2, "#555") + S(BL, TL, 1.2, "#555") +
      S(TL, Pt) + S(TL, Pl) + S(TR, Pt) + S(TR, Pr) + S(BL, Pl) + S(BL, Pb) + S(BR, Pb) + S(BR, Pr) + S(Pt, Pr) + S(Pl, Pb) + D(Pt, Pl) + D(Pr, Pb) +
      AR("M145 320 Q640 30 1140 320") + AR("M1140 320 Q1430 817 1140 1315") + LB(650, 215, "30 cm") + LB(1360, 865, "30 cm");
    add(2, 57, 68, "사각뿔의 전개도의 넓이",
      p("다음은 대각선이 15<i>cm</i>인 정사각형을 밑면으로 하는 사각뿔의 전개도이다. 전개도의 각 꼭짓점을 이은 정사각형의 한 변이 30<i>cm</i>일 때, 사각뿔의 전개도의 넓이는 몇 <i>cm</i><sup>2</sup>인가?") + svg(60, 40, 1560, 1360, body, 300),
      "450 cm²",
      "<p>전개도는 한 변이 30 cm인 정사각형(넓이 900 cm<sup>2</sup>)에서 네 변 바깥쪽의 삼각형 4개를 뺀 모양입니다.</p><p>밑면의 대각선이 15 cm이므로 각 삼각형은 밑변 30 cm, 높이 15÷2=7.5(cm)이고 넓이는 30×7.5÷2=112.5(cm<sup>2</sup>)입니다.</p><p>900−112.5×4=450(cm<sup>2</sup>)입니다.</p>");
  }
  {
    const R = 12 / Math.SQRT2, V = pyrV(rp(4, R), R), M = (a, b) => lerp(V[a], V[b], 0.5);
    add(2, 58, 68, "사각뿔의 옆면 위 가장 짧은 선의 길이",
      p("오른쪽 그림과 같이 모서리의 길이가 모두 12cm인 사각뿔의 선분 ㄴㄷ의 가운뎃점에서 선분 ㄱㄷ, 선분 ㄱㄹ, 선분 ㄱㅁ의 가운뎃점을 가장 짧은 길이로 선을 그렸다. 그린 선의 길이는 몇 cm인가?") +
      solid({ V, F: pyrF(4), az: 0, el: 22, s: 14, maxw: 300, segs: [[M(3, 0), M(4, 0), 4], [M(4, 0), M(4, 1), 1], [M(4, 1), M(4, 2), 2]], lab: [["ㄱ", 4, 0, -8], ["ㄴ", 3], ["ㄷ", 0, 0, 22], ["ㄹ", 1], ["ㅁ", 2, 0, -6]] }),
      "18 cm",
      "<p>옆면은 모두 한 변이 12 cm인 정삼각형입니다.</p><p>정삼각형에서 두 변의 가운뎃점을 이은 선분의 길이는 나머지 한 변의 반인 12÷2=6(cm)입니다. 그린 선은 이런 선분 3개이므로 6×3=18(cm)입니다.</p>");
  }
  // 59
  {
    const R = 6 / Math.sqrt(3), V = pyrV(rp(3, R), 6 * Math.sqrt(2 / 3)), mid = (a, b) => lerp(a, b, 0.5);
    const mGN = mid(V[3], V[2]), mGD = mid(V[3], V[0]), mGR = mid(V[3], V[1]), mDR = mid(V[0], V[1]), mNR = mid(V[2], V[1]), mND = mid(V[2], V[0]);
    const fig = solid({
      V, F: pyrF(3), az: 0, el: 22, s: 34, maxw: 260, lab: [["ㄱ", 3, 0, -8], ["ㄷ", 0, 0, 22], ["ㄹ", 1], ["ㄴ", 2]],
      segs: [[mGN, mGD, -1], [mGD, mGR, -1], [mGR, mDR, -1], [mDR, mNR, -2], [mNR, mND, -2], [mND, mGN, -1]]
    });
    const net = extra => svg(780, 320, 360, 320,
      pg([[828, 355], [1118, 355], [972, 610]]) + ln([972, 355], [900, 482], { dash: true, w: 1.8 }) + ln([972, 355], [1045, 482], { dash: true, w: 1.8 }) + ln([900, 482], [1045, 482], { dash: true, w: 1.8 }) +
      tx(800, 352, "ㄱ") + tx(972, 340, "ㄷ") + tx(882, 492, "ㄴ") + (extra || ""), 300);
    const L = [[[864, 418.5], [900.5, 355]], [[1045.5, 355], [1081.5, 418.5]], [[1081.5, 418.5], [1009, 418.5]], [[1009, 418.5], [972.5, 482]], [[972.5, 482], [936.5, 418.5]], [[936.5, 418.5], [864, 418.5]]];
    const red = L.map(g => ln(g[0], g[1], { stroke: "#d62828", w: 4.2 })).join("");
    add(2, 59, 68, "삼각뿔의 모서리의 가운뎃점을 잇는 선을 전개도에 그리기",
      p("모서리의 길이가 모두 같은 삼각뿔의 각 모서리의 가운뎃점을 다음 그림과 같이 연결하는 선을 그렸다. 전개도 위에 선을 그려 보아라.") + row([fig, arrowSvg(), net("")], 6),
      "전개도 위 그림 참고",
      "<p>선은 모서리 6개의 가운뎃점을 한 바퀴 돌아 잇습니다. 정삼각형인 면 ㄱㄴㄷ, 면 ㄱㄷㄹ, 밑면 ㄴㄷㄹ에 선분이 두 개씩 놓이고, 각 선분은 한 면에서 두 모서리의 가운뎃점을 잇습니다.</p><p>전개도에서는 모서리 ㄱㄷ의 가운뎃점(윗변 위 두 곳), 모서리 ㄱㄴ·ㄱㄹ의 가운뎃점(왼쪽·오른쪽 변 위), 모서리 ㄴㄷ·ㄷㄹ·ㄴㄹ의 가운뎃점(가운데 삼각형의 세 변 위)을 그림처럼 이어 그립니다.</p>",
      { answerVisual: net(red) });
  }
  {
    const pxy = [[975, 700], [120, 945], [545, 365], [545, 1285], [705, 950], [390, 690]], zz = [0, 0, 0, 0, 0.9, -0.9];
    const O = pxy.map((q, i) => [(q[0] - 545) / 100, -(q[1] - 800) / 100, zz[i]]), T = trunc(O, octaF, 1 / 3);
    add(2, 60, 68, "정팔면체의 꼭짓점을 잘라낸 입체도형",
      p("다음과 같이 정팔면체의 한 변을 3등분하는 점을 이어 꼭짓점을 모두 잘라내었다. 남아 있는 입체도형의 꼭짓점, 모서리, 면의 개수를 각각 구하여라.") +
      row([solid({ V: O, F: octaF, az: 0, el: 0, s: 26, maxw: 230 }), arrowSvg(), solid({ V: T.V, F: T.F, az: 0, el: 0, s: 26, maxw: 230 })], 6),
      "꼭짓점 24개, 모서리 36개, 면 14개",
      "<p>정팔면체는 꼭짓점 6개, 모서리 12개, 면 8개이고 각 꼭짓점에 모서리가 4개씩 모입니다.</p><p>꼭짓점: 잘라낸 꼭짓점마다 4개씩 6×4=24(개), 면: 8+6=14(개), 모서리: 처음 12개+새 사각형의 모서리 6×4=24개=36(개)입니다.</p>");
  }
  // 61
  {
    const R = R5(5), V = pyrV(rp(5, R), 8.8), ap = V[5], mid2 = (b, t) => lerp(ap, V[b], t);
    const sl = Math.hypot(R, 8.8), al = 2 * Math.asin(R5(5) * Math.sin(Math.PI / 5) / sl), th = 5 * al;
    const tk = k => Math.cos(th / 2) / Math.cos(k * al - th / 2);
    const t1 = tk(1), t2 = tk(2), t3 = tk(3), t4 = tk(4);
    const E4 = mid2(4, t1), E3 = mid2(3, t2), E2 = mid2(2, t3), E1 = mid2(1, t4);
    const fig = solid({
      V, F: pyrF(5), az: -36, el: 16, s: 22, maxw: 220, lab: [["ㄱ", 5, 0, -8], ["ㄷ", 0, 0, 22], ["ㄹ", 1, 12, 14], ["ㅁ", 2, 14, 4], ["ㅂ", 3], ["ㄴ", 4, -12, 4]],
      segs: [[V[0], E4, 5], [E4, E3, 4], [E3, E2, 3], [E2, E1, 2], [E1, V[0], 1]]
    });
    const A = [1365, 95], B = [1840, 180], M5 = [1738, 397], L4 = [1938, 543], C = [2345, 800], D = [1865, 775], N = [1620, 775], E = [1575, 1010], F = [1150, 800], H = [1545, 540];
    const lp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const net = extra => svg(1110, 60, 1300, 1000,
      pg([A, B, M5, L4, C, D, N, E, F, H], { fill: "#ececec", w: 5 }) + pg([H, M5, L4, D, N], { fill: "#e0e0e0", w: 5 }) +
      [[A, M5], [F, N], [H, N], [H, M5], [L4, D]].map(g => ln(g[0], g[1], { dash: "16 12", w: 4.4 })).join("") +
      tx(1778, 380, "ㅁ", { s: 56, a: "start" }) + tx(1975, 520, "ㄹ", { s: 56, a: "start" }) + (extra || ""), 340);
    const Q1 = lp(F, N, t1), Q2 = lp(F, H, t2), Q2b = lp(A, H, t2), Q3 = lp(A, M5, t3), Q4 = lp(A, B, t4), Q4b = lp(C, L4, t4);
    const red = [[E, Q1], [Q1, Q2], [Q2b, Q3], [Q3, Q4], [Q4b, D]].map(g => ln(g[0], g[1], { stroke: "#d62828", w: 9 })).join("");
    add(2, 61, 68, "오각뿔에 감은 실이 지나간 자리를 전개도에 그리기",
      p("다음 그림과 같이 밑면이 정오각형이고 옆면이 이등변삼각형인 오각뿔의 겉면에 꼭짓점 ㄷ에서 옆면을 모두 지나 점 ㄷ에 오도록 실을 감았다. 실의 길이가 가장 짧을 때 실이 지나간 자리를 전개도에 그려 보아라.") +
      row([fig, arrowSvg(), net("")], 6),
      "전개도 위 그림 참고",
      "<p>옆면 5개를 꼭짓점 ㄱ을 중심으로 이어 붙여 펼치면 ㄷ에서 다시 ㄷ까지 가는 가장 짧은 실은 한 직선입니다. 이 직선은 모서리 ㄱㄴ, ㄱㅂ, ㄱㅁ, ㄱㄹ을 차례로 가로지르며, 모서리의 중간쯤보다 꼭짓점 ㄱ에 가까운 곳을 지납니다.</p><p>전개도에서는 옆면 5개에 선분이 하나씩 놓입니다. ㄷ에서 출발해 옆면을 한 바퀴 돌아 다시 ㄷ으로 오는 선분 5개를 그림처럼 그립니다.</p>",
      { answerVisual: net(red) });
  }
  {
    const q62 = [[150, 790], [425, 968], [1335, 968], [1620, 790], [875, 685], [875, 135], [875, 1520]], z62 = [0, 0.8, 0.8, 0, -1.2, 0, 0];
    const V = q62.map((q, i) => [(q[0] - 875) / 100, -(q[1] - 790) / 100, z62[i]]);
    const F = []; for (let i = 0; i < 5; i += 1) { F.push([i, (i + 1) % 5, 5]); F.push([i, (i + 1) % 5, 6]); }
    add(2, 62, 68, "오각뿔 2개를 붙인 입체도형의 면·모서리·꼭짓점 수의 합",
      p("오른쪽 그림은 크기와 모양이 같은 오각뿔 2개의 밑면을 서로 이어 붙여서 만든 입체도형이다. 이 입체도형의 면의 수, 모서리의 수, 꼭짓점의 수의 합은 몇 개인가?") + solid({ V, F, az: 0, el: 0, s: 17, maxw: 250 }),
      "32개",
      "<p>면: 오각뿔의 옆면 5개씩 2개 → 10개</p><p>모서리: 옆면의 모서리 5개씩 2개와 밑면이 붙은 자리의 모서리 5개 → 15개</p><p>꼭짓점: 위·아래 꼭짓점 2개와 밑면의 꼭짓점 5개 → 7개이므로 10+15+7=32(개)입니다.</p>");
  }
  {
    const body = pg([[843, 80], [680, 368], [1008, 368]], { fill: "#f1f1f1" }) + pg([[761, 224], [926, 224], [843, 368]], { fill: "none", dash: true, w: 1.8 });
    add(2, 63, 68, "삼각뿔을 잘랐을 때 생기는 두 입체도형의 옆면의 넓이의 차",
      p("오른쪽 그림은 한 옆면의 넓이가 16cm<sup>2</sup>이고, 모든 면의 모양과 크기가 같은 삼각뿔의 전개도이다. 이 전개도를 접어서 만든 삼각뿔을 옆면의 모서리 가운데를 지나고 밑면에 평행하게 잘랐을 때 생기는 2개의 입체도형의 옆면의 넓이의 차를 구하여라.") + svg(650, 60, 390, 330, body, 260),
      "24 cm²",
      "<p>모서리의 가운데를 지나 자르면 위쪽 작은 삼각뿔의 옆면은 한 변이 반이 되어 넓이가 16÷4=4(cm<sup>2</sup>)씩이므로 옆면의 넓이는 4×3=12(cm<sup>2</sup>)입니다.</p><p>아래쪽 입체도형의 옆면은 (16−4)×3=36(cm<sup>2</sup>)이므로 차는 36−12=24(cm<sup>2</sup>)입니다.</p>");
  }
  {
    const R = 1.321, h = Math.sqrt(9 - R * R), V = pyrV(rp(5, R), h), apex = V[5], d = 3 * Math.cos(rad(75));
    const pt = k => { const r = (k === 0 || k === 5) ? 3 : d / Math.cos(rad(30 * k - 75)); return lerp(apex, V[k % 5], r / 3); };
    const segs = []; for (let k = 0; k < 5; k += 1) segs.push([pt(k), pt(k + 1), 1 + k]);
    const fig = solid({ V, F: pyrF(5), az: -48, el: 18, s: 62, maxw: 240, segs, lab: [["㉠", 0, -14, 4, 26]] });
    const body = pg([[270, 1445], [495, 1320], [530, 1445]], { fill: "#e6e6e6" }) + ln([495, 1320], [495, 1445], { dash: true, w: 1.8 }) + pl([[481, 1445], [481, 1431], [495, 1431]], { w: 1.6 }) +
      `<path d="M335 1445 A65 65 0 0 0 328 1418" style="fill:none;stroke:#222;stroke-width:1.4px"/>` + tx(372, 1432, "30°", { s: 24 }) +
      arcD([270, 1445], [495, 1320], -26) + arcD([270, 1445], [530, 1445], -14) + tx(332, 1358, "3 cm", { s: 30, a: "end" }) + tx(400, 1492, "3 cm", { s: 30 });
    add(2, 64, 68, "오각뿔의 옆면에 실이 감긴 아랫부분의 넓이",
      p("다음 그림과 같이 옆면의 모양이 모두 이등변삼각형으로 이루어진 오각뿔이 있다. 오각뿔의 밑면의 한 꼭짓점 ㉠에서부터 실을 감아 그 길이를 가장 짧게 하여 한 바퀴 감았을 때, 오각뿔의 옆면에 실이 감긴 아랫부분의 넓이는 몇 cm<sup>2</sup>인지 구하여라.") + row([svg(230, 1290, 340, 230, body, 250), arrowSvg(), fig], 6),
      "9 cm²",
      "<p>옆면 하나는 두 변이 3 cm이고 끼인각이 30°인 이등변삼각형이며 옆면 5개를 펼치면 꼭짓점에서의 각이 30°×5=150°입니다.</p><p>실이 감긴 위쪽 부분은 두 변이 3 cm이고 끼인각이 150°인 삼각형입니다. 한 변을 밑변으로 보면 높이는 3 cm의 반인 1.5 cm이므로 넓이는 3×1.5÷2=2.25(cm<sup>2</sup>)입니다. 옆면 하나(끼인각 30°)의 넓이도 같은 방법으로 2.25 cm<sup>2</sup>입니다.</p><p>옆면 전체 2.25×5=11.25(cm<sup>2</sup>)에서 위쪽 2.25 cm<sup>2</sup>를 빼면 아랫부분은 11.25−2.25=9(cm<sup>2</sup>)입니다.</p>");
  }

  // ---------- 3단원 소수의 나눗셈 : 1~16 (채점본 69~70쪽) ----------
  add(3, 1, 69, "나눗셈의 몫 사이에 들어갈 수 있는 수의 합",
    p("1부터 9까지의 자연수 중 □ 안에 들어갈 수 있는 수들의 합을 구하여라.") + box("26.2÷4 &lt; 6.5□ &lt; 72.38÷11"),
    "13",
    "<p>26.2÷4=6.55, 72.38÷11=6.58이므로 6.55 &lt; 6.5□ &lt; 6.58입니다.</p><p>□ 안에 들어갈 수 있는 수는 6, 7이므로 합은 6+7=13입니다.</p>");
  add(3, 2, 69, "7.□2에 들어갈 수 있는 수들의 곱",
    p("7.□2는 59.36÷8보다 크고 38.6÷5보다 작다. 1부터 9까지의 자연수 중 □에 들어갈 수 있는 수들의 곱을 얼마인지 구하여라."),
    "30",
    "<p>59.36÷8=7.42, 38.6÷5=7.72이므로 7.42 &lt; 7.□2 &lt; 7.72입니다.</p><p>□ 안에 들어갈 수 있는 수는 5, 6이므로 곱은 5×6=30입니다.</p>");
  add(3, 3, 69, "두 식에 공통으로 들어갈 수 있는 자연수의 개수",
    p("□ 안에 공통으로 들어갈 수 있는 자연수는 모두 몇 개인가?") + box("79.1÷7 &lt; □ &lt; 138.6÷9<br>148.2÷12 &lt; □ &lt; 259.8÷15"),
    "3개",
    "<p>79.1÷7=11.3, 138.6÷9=15.4이므로 11.3 &lt; □ &lt; 15.4, 148.2÷12=12.35, 259.8÷15=17.32이므로 12.35 &lt; □ &lt; 17.32입니다.</p><p>공통으로 들어갈 수 있는 자연수는 13, 14, 15로 모두 3개입니다.</p>");
  add(3, 4, 69, "몫의 소수 첫째 자리가 0인 나눗셈의 개수",
    p("다음 나눗셈 중 몫의 소수 첫째 자리가 0인 것은 몇 개인가?") + box("5.02÷8, &nbsp; 9.24÷3, &nbsp; 20.04÷6, &nbsp; 28.42÷14"),
    "2개",
    "<p>5.02÷8=0.6275, 9.24÷3=3.08, 20.04÷6=3.34, 28.42÷14=2.03입니다.</p><p>소수 첫째 자리가 0인 몫은 3.08, 2.03으로 모두 2개입니다.</p>");
  add(3, 5, 69, "두 몫 사이의 소수 한 자리 수의 개수",
    p("□ 안에 들어갈 수 있는 소수 한 자리 수는 모두 몇 개인지 구하여라.") + box("36.96÷7 &lt; □ &lt; 89.96÷13"),
    "16개",
    "<p>36.96÷7=5.28, 89.96÷13=6.92이므로 5.28 &lt; □ &lt; 6.92입니다.</p><p>풀이 기준: 6.0은 6과 같아 소수 한 자리 수가 아닙니다. 소수 한 자리 수는 5.3~5.9의 7개와 6.1~6.9의 9개로 모두 16개입니다.</p>");
  add(3, 6, 69, "나눗셈의 몫 사이에 들어갈 수 있는 자연수들의 합",
    p("□ 안에 들어갈 수 있는 자연수들의 합을 구하여라.") + box("45.72÷9 &lt; □ &lt; 77.22÷11"),
    "13",
    "<p>45.72÷9=5.08, 77.22÷11=7.02이므로 5.08 &lt; □ &lt; 7.02입니다.</p><p>들어갈 수 있는 자연수는 6, 7이므로 합은 6+7=13입니다.</p>");
  add(3, 7, 69, "약속에 따라 계산하기 (가◎나)",
    p("가◎나를 다음과 같이 약속할 때 61.75◎25는 얼마인지 구하여라.") + box("가◎나＝가÷나×100÷나"),
    "9.88",
    "<p>61.75◎25＝61.75÷25×100÷25입니다.</p><p>61.75÷25=2.47, 2.47×100=247, 247÷25=9.88입니다.</p>");
  add(3, 8, 69, "약속에 따라 □ 안에 알맞은 수 구하기",
    p("가＊나, [가, 나], ＜가, 나＞를 다음과 같이 약속할 때, □ 안에 알맞은 수를 구하여라.") +
    `<div style="border:1.5px solid #333;border-radius:8px;padding:8px 14px;margin:8px auto;max-width:460px;line-height:1.8"><div>▪ 가＊나＝(가, 나 중 큰 수를 작은 수로 나눈 값)</div><div>▪ [가, 나]＝가×나</div><div>▪ ＜가, 나＞＝(가, 나 중 작은 수)</div></div>` +
    `<p style="text-align:center">[5.3, 3]＊＜4, □＞ ＝ 5</p>`,
    "3.18",
    "<p>[5.3, 3]=5.3×3=15.9입니다. ＜4, □＞가 4보다 크거나 같으면 15.9÷4=3.975로 5가 아니므로 □는 4보다 작습니다.</p><p>15.9÷□=5에서 □=15.9÷5=3.18이고 3.18은 4보다 작으므로 맞습니다.</p>");
  add(3, 9, 70, "▲에 알맞은 수",
    p("▲에 알맞은 수를 구하여라.") + box("■×8＝49.92 &nbsp;&nbsp; ■÷3＝4×▲"),
    "0.52",
    "<p>■×8=49.92에서 ■=49.92÷8=6.24입니다.</p><p>6.24÷3=2.08=4×▲이므로 ▲=2.08÷4=0.52입니다.</p>");
  {
    const pent = rp(5, 80).map(q => [q[0] + 120, 100 - q[1]]), tri = rp(3, 90).map(q => [q[0] + 120, 100 - q[1] + 12]);
    const f1p = svg(0, 0, 240, 200, pg(pent, { w: 1.6 }), 150), f2p = svg(0, 0, 240, 200, pg(tri, { w: 1.6 }), 150);
    add(3, 10, 70, "철사를 둘로 나누어 만든 정오각형과 정삼각형",
      p("길이가 21<i>cm</i>인 철사를 두 도막으로 똑같이 나눈 후 겹치지 않게 모두 사용하여 한 도막으로는 정오각형을, 다른 한 도막으로는 정삼각형을 만들었다. 정오각형과 정삼각형의 한 변의 길이의 합은 몇 <i>cm</i>인가?") + row([f1p, f2p], 20),
      "5.6 cm",
      "<p>철사를 똑같이 나눈 한 도막은 21÷2=10.5(cm)입니다.</p><p>정오각형의 한 변은 10.5÷5=2.1(cm), 정삼각형의 한 변은 10.5÷3=3.5(cm)이므로 합은 2.1+3.5=5.6(cm)입니다.</p>");
  }
  {
    const card = n => `<span style="display:inline-block;border:1.5px solid #333;padding:2px 9px;margin:2px 5px;font-size:18px">${n}</span>`;
    add(3, 11, 70, "카드로 만든 나눗셈식의 몫의 합",
      p("5장의 수 카드 중에서 4장을 뽑아 한 번씩만 사용하여 나눗셈식 (소수 두 자리 수)÷(한 자리 수)를 만들려고 한다. 몫이 가장 큰 나눗셈식과 가장 작은 나눗셈식의 몫의 합을 구하여라.") + `<div style="text-align:center;margin:8px 0">${[2, 3, 6, 7, 8].map(card).join("")}</div>`,
      "4.675",
      "<p>몫이 가장 크려면 나누는 수는 가장 작은 2, 나뉘는 수는 가장 큰 8.76이어야 하므로 8.76÷2=4.38입니다.</p><p>몫이 가장 작으려면 나누는 수는 가장 큰 8, 나뉘는 수는 가장 작은 2.36이어야 하므로 2.36÷8=0.295입니다.</p><p>합은 4.38+0.295=4.675입니다.</p>");
  }
  add(3, 12, 70, "㉮와 ㉯의 곱",
    p("㉮와 ㉯는 서로 다른 수이다. ㉮×㉯의 값은 얼마인가?") + box("9.27÷㉮＝27 &nbsp;&nbsp; 28.2÷㉯＝4"),
    "2.4205",
    "<p>㉮=9.27÷27=0.34333…이고 ㉯=28.2÷4=7.05입니다.</p><p>㉮×㉯=9.27÷27×7.05=65.3535÷27=2.4205입니다.</p>");
  add(3, 13, 70, "나눗셈식에서 □를 구해 몫의 합 구하기",
    p("□÷6＋0.56＝3.81에서 □를 15로 나눈 몫을 ㉠, □를 25로 나눈 몫을 ㉡이라 할 때, ㉠과 ㉡의 합을 구하여라."),
    "2.08",
    "<p>□÷6=3.81−0.56=3.25이므로 □=3.25×6=19.5입니다.</p><p>㉠=19.5÷15=1.3, ㉡=19.5÷25=0.78이므로 ㉠+㉡=1.3+0.78=2.08입니다.</p>");
  add(3, 14, 70, "몫이 소수 두 자리 수가 되는 자연수의 개수",
    p("소수 3.08을 자연수 ㉠으로 나눈 몫이 소수 두 자리 수가 되는 자연수 ㉠은 모두 몇 개인가?"),
    "12개",
    "<p>3.08÷㉠=308÷㉠÷100입니다. 몫이 소수 두 자리 수가 되려면 308÷㉠이 자연수여야 하고, 308=2×2×7×11이므로 10의 배수가 되는 경우는 없습니다.</p><p>308의 약수 1, 2, 4, 7, 11, 14, 22, 28, 44, 77, 154, 308로 모두 12개입니다.</p>");
  add(3, 15, 70, "나눗셈식에서 세 자리 수 ㉠㉡㉢",
    p("다음 나눗셈식에서 ㉠, ㉡, ㉢은 0이 아닌 서로 다른 숫자이다. 이때, 세 자리 수 ㉠㉡㉢은 얼마인가?") + `<p style="text-align:center">㉠.2÷㉡＝㉢.2</p>`,
    "761",
    "<p>㉠.2÷㉡=㉢.2에서 ㉠.2=㉡×㉢.2입니다.</p><p>㉡=6, ㉢=1이면 6×1.2=7.2이므로 ㉠=7이 됩니다. 따라서 ㉠㉡㉢=761입니다.</p>");
  add(3, 16, 70, "창문 사이의 간격",
    p("가로가 11.28<i>m</i>인 체육관 벽에 한 변의 길이가 0.9<i>m</i>인 정사각형 모양의 창문 6개를 만들려고 한다. 창문과 창문 사이, 벽과 창문 사이의 간격을 일정하게 한다면 창문 사이의 간격은 몇 <i>m</i>로 해야 하는가?"),
    "0.84 m",
    "<p>창문 6개의 가로의 합은 0.9×6=5.4(m)이므로 간격을 모두 합하면 11.28−5.4=5.88(m)입니다.</p><p>간격은 창문 사이 5곳과 양쪽 벽 2곳으로 7곳이므로 5.88÷7=0.84(m)입니다.</p>");
})(typeof window !== "undefined" ? window : globalThis);
