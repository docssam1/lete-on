// 2026-12-17: 6-1 심화 확인학습 원문 데이터 (작업 묶음 p7: 채점본 99~106쪽, 6단원 직육면체의 부피와 겉넓이 1~64번). 항목 형식과 규칙은 source-6-1-simhwa-practice.js 머리말을 본다.
// 그림은 깨끗한 판(황소 6-1심화.pdf)을 보고 SVG로 다시 그렸다.
(function (root) {
  "use strict";
  const P = root.HSE_SIMHWA61_PRACTICE = root.HSE_SIMHWA61_PRACTICE || {};
  const HOLD_FIG = "원문 그림·정답을 더 확인해야 합니다.";
  const add = (number, page, name, prompt, answer, solution, extra) => {
    P[`6-1-u6-practice-${number}`] = Object.assign({ unit: 6, number, page, name, prompt, answer, solution }, extra || {});
  };
  const p = t => `<p>${t}</p>`;
  const ff = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;

  // ---------- 공통 도우미 ----------
  const f1 = v => { const s = (Math.round(v * 10) / 10).toFixed(1); return s.endsWith(".0") ? s.slice(0, -2) : s; };
  const svg = (w, h, label, body, maxw) => `<svg viewBox="0 0 ${f1(w)} ${f1(h)}" style="width:100%;max-width:${maxw || Math.round(w)}px;height:auto;display:block;margin:8px auto;font-family:inherit;overflow:visible" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const T = (x, y, t, a, sz, extra) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "middle"}" font-size="${sz || 13}" fill="#222" style="font-family:inherit"${extra || ""}>${t}</text>`;
  const L = (x1, y1, x2, y2, st) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" style="${st || "stroke:#222;stroke-width:1.2px"}"/>`;
  const poly = (pts, st) => `<polygon points="${pts.map(q => f1(q[0]) + "," + f1(q[1])).join(" ")}" style="${st}"/>`;
  const wrapRow = items => `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:6px 14px;margin:6px 0">${items.join("")}</div>`;
  const cap = (txt, inner) => `<div style="text-align:center">${inner}<div style="font-size:14px;margin-top:-2px">${txt}</div></div>`;
  const DOT = "stroke:#555;stroke-width:.9px;stroke-dasharray:2 2.5;fill:none";
  const HID = "stroke:#222;stroke-width:.9px;stroke-dasharray:3 2.5;fill:none";

  // ---------- 투영 ----------
  // ex, ey, ez: 한 단위(1cm)가 화면에서 가는 방향(x는 오른쪽, y는 아래쪽, 곱하기 c). 보이는 면은 위(+z)와 두 옆면으로 자동 정한다.
  function mkPr(c, ex, ey, ez) {
    const A = [ex[0], ey[0], ez[0]], B = [ex[1], ey[1], ez[1]];
    let v = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]];
    if (v[2] < 0) v = v.map(q => -q);
    return { c, v, P: (x, y, z) => [(x * ex[0] + y * ey[0] + z * ez[0]) * c, (x * ex[1] + y * ey[1] + z * ez[1]) * c] };
  }
  const OBL = c => mkPr(c, [1, 0], [0.55, -0.5], [0, -1]);   // 비스듬히: 앞면은 그대로, 깊이는 오른쪽 위로
  const ISO = c => mkPr(c, [0.866, 0.5], [-0.866, 0.5], [0, -1]);   // 등각: x는 오른쪽 아래, y는 왼쪽 아래
  const ISO2 = c => mkPr(c, [0.866, -0.5], [0.866, 0.5], [0, -1]); // 등각: x는 오른쪽 위... (y는 오른쪽 아래)
  const COL = { x: "#8f8f8f", y: "#c6c6c6", z: "#e9e9e9" };
  const WHITE = { x: "#fff", y: "#fff", z: "#fff" };

  // ---------- 격자 입체(칸을 채운 입체) ----------
  // xs, ys, zs: 칸 경계 좌표(cm), fill(i,j,k): 채움 여부. o: colors, face(axis,sign,i,j,k)->색, inner(모든 칸 선), hidden[[p,q]...](점선), extra(S)->svg, pad
  function vox(pr, xs, ys, zs, fill, o) {
    o = o || {};
    const nx = xs.length - 1, ny = ys.length - 1, nz = zs.length - 1;
    const F = (i, j, k) => i >= 0 && j >= 0 && k >= 0 && i < nx && j < ny && k < nz && fill(i, j, k);
    const sg = pr.v.map(q => (q >= 0 ? 1 : -1));
    const own = o.owner || (() => 0);
    const cells = [];
    for (let i = 0; i < nx; i += 1) for (let j = 0; j < ny; j += 1) for (let k = 0; k < nz; k += 1) if (F(i, j, k)) cells.push([i, j, k]);
    cells.sort((a, b2) => (sg[0] * a[0] + sg[1] * a[1] + sg[2] * a[2]) - (sg[0] * b2[0] + sg[1] * b2[1] + sg[2] * b2[2]));
    const crd = [xs, ys, zs];
    const colors = Object.assign({}, COL, o.colors || {});
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    const upd = q => { minX = Math.min(minX, q[0]); maxX = Math.max(maxX, q[0]); minY = Math.min(minY, q[1]); maxY = Math.max(maxY, q[1]); };
    cells.forEach(([i, j, k]) => { [0, 1].forEach(a => [0, 1].forEach(b2 => [0, 1].forEach(c2 => upd(pr.P(xs[i + a], ys[j + b2], zs[k + c2]))))); });
    const pad = o.pad || [26, 26, 26, 26]; // 왼, 오른, 위, 아래
    const ox = pad[0] - minX, oy = pad[2] - minY;
    const S = (x, y, z) => { const q = pr.P(x, y, z); return [q[0] + ox, q[1] + oy]; };
    const sw = o.edgeW || 1.2;
    let b = "";
    cells.forEach(cell => {
      for (let a = 0; a < 3; a += 1) {
        const s = sg[a];
        const nb = cell.slice(); nb[a] += s;
        if (F(...nb)) continue;
        const [b1, c1] = [0, 1, 2].filter(q => q !== a);
        const pv = crd[a][cell[a] + (s > 0 ? 1 : 0)];
        const corner = (bu, cu) => { const arr = [0, 0, 0]; arr[a] = pv; arr[b1] = crd[b1][cell[b1] + bu]; arr[c1] = crd[c1][cell[c1] + cu]; return S(...arr); };
        const fc = (o.face && o.face(["x", "y", "z"][a], s, cell[0], cell[1], cell[2])) || colors[["x", "y", "z"][a]];
        const poi = [corner(0, 0), corner(1, 0), corner(1, 1), corner(0, 1)];
        b += poly(poi, `fill:${fc};stroke:${fc};stroke-width:.6px;stroke-linejoin:round`);
        const edges = [];
        [[b1, -1], [b1, 1], [c1, -1], [c1, 1]].forEach(([ax, t]) => {
          const n = cell.slice(); n[ax] += t;
          const nn = n.slice(); nn[a] += s;
          const coplanar = F(...n) && !F(...nn) && own(n[0], n[1], n[2]) === own(cell[0], cell[1], cell[2]);
          if (coplanar && !o.inner) return;
          if (ax === b1) edges.push(t < 0 ? [poi[0], poi[3]] : [poi[1], poi[2]]); else edges.push(t < 0 ? [poi[0], poi[1]] : [poi[3], poi[2]]);
        });
        if (edges.length) b += `<path d="${edges.map(e => `M${f1(e[0][0])} ${f1(e[0][1])}L${f1(e[1][0])} ${f1(e[1][1])}`).join("")}" style="fill:none;stroke:#222;stroke-width:${sw}px;stroke-linecap:round"/>`;
      }
    });
    (o.hidden || []).forEach(([p1, p2]) => { const a1 = S(...p1), a2 = S(...p2); b += L(a1[0], a1[1], a2[0], a2[1], HID); });
    if (o.extra) b += o.extra(S, pr);
    const W = maxX - minX + pad[0] + pad[1], H = maxY - minY + pad[2] + pad[3];
    return svg(W, H, o.label || "입체도형", b, o.max || Math.round(W));
  }
  // 직육면체들의 합·차로 입체 만들기: adds=[[x0,y0,z0,x1,y1,z1]...], cuts=[...]
  function solid(pr, adds, cuts, o) {
    const sets = [new Set(), new Set(), new Set()];
    adds.concat(cuts || []).forEach(bx => { for (let a = 0; a < 3; a += 1) { sets[a].add(bx[a]); sets[a].add(bx[a + 3]); } });
    const [xs, ys, zs] = sets.map(s => [...s].sort((u, v) => u - v));
    const inb = (bx, i, j, k) => xs[i] >= bx[0] && xs[i + 1] <= bx[3] && ys[j] >= bx[1] && ys[j + 1] <= bx[4] && zs[k] >= bx[2] && zs[k + 1] <= bx[5];
    return vox(pr, xs, ys, zs, (i, j, k) => adds.some(bx => inb(bx, i, j, k)) && !(cuts || []).some(bx => inb(bx, i, j, k)), o);
  }
  // 치수선: 점 a, b(입체 좌표)에서 화면에서 (dx,dy)만큼 띄운 점선과 글자
  const dim = (S, a, b2, txt, dx, dy, o) => {
    o = o || {};
    const A = S(...a), B = S(...b2);
    const A2 = [A[0] + dx, A[1] + dy], B2 = [B[0] + dx, B[1] + dy];
    const mx = (A2[0] + B2[0]) / 2 + (o.tx || 0), my = (A2[1] + B2[1]) / 2 + (o.ty || 0);
    let r = o.nodash ? "" : L(A2[0], A2[1], B2[0], B2[1], DOT);
    r += `<rect x="${f1(mx - (o.w || 13))}" y="${f1(my - 8)}" width="${f1((o.w || 13) * 2)}" height="14" style="fill:#fff;stroke:none"/>`;
    r += T(mx, my + 4, txt, "middle", o.size || 12);
    return r;
  };
  const lab = (S, pt, txt, dx, dy, o) => { const q = S(...pt); return T(q[0] + (dx || 0), q[1] + (dy || 0), txt, (o && o.a) || "middle", (o && o.size) || 12); };

  // ---------- 전개도(칸 그림) ----------
  // rects: [x, y, w, h] (cm, 왼쪽 위가 원점, y는 아래쪽). 안쪽 접는 선은 점선.
  function net(rects, o) {
    o = o || {};
    const c = o.c || 10, pad = o.pad || [22, 22, 20, 20];
    const fill = o.fill || "#c9c9c9";
    let minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
    rects.forEach(([x, y, w, h]) => { minX = Math.min(minX, x); minY = Math.min(minY, y); maxX = Math.max(maxX, x + w); maxY = Math.max(maxY, y + h); });
    const X = x => pad[0] + (x - minX) * c, Y = y => pad[2] + (y - minY) * c;
    let b = rects.map(([x, y, w, h]) => `<rect x="${f1(X(x))}" y="${f1(Y(y))}" width="${f1(w * c)}" height="${f1(h * c)}" style="fill:${fill};stroke:none"/>`).join("");
    const lines = { h: {}, v: {} };
    rects.forEach(([x, y, w, h]) => {
      [[y, x, x + w], [y + h, x, x + w]].forEach(([k, a, e]) => { (lines.h[k] = lines.h[k] || []).push([a, e]); });
      [[x, y, y + h], [x + w, y, y + h]].forEach(([k, a, e]) => { (lines.v[k] = lines.v[k] || []).push([a, e]); });
    });
    ["h", "v"].forEach(dir => Object.keys(lines[dir]).forEach(k => {
      const segs = lines[dir][k];
      const pts = [...new Set(segs.flat())].sort((u, w) => u - w);
      for (let i = 0; i < pts.length - 1; i += 1) {
        const m = (pts[i] + pts[i + 1]) / 2;
        const n = segs.filter(s => s[0] <= m && m <= s[1]).length;
        if (!n) continue;
        const st = n > 1 ? "stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5" : "stroke:#222;stroke-width:1.6px;stroke-linecap:square";
        b += dir === "h" ? L(X(pts[i]), Y(+k), X(pts[i + 1]), Y(+k), st) : L(X(+k), Y(pts[i]), X(+k), Y(pts[i + 1]), st);
      }
    }));
    if (o.extra) b += o.extra(X, Y);
    const W = (maxX - minX) * c + pad[0] + pad[1], H = (maxY - minY) * c + pad[2] + pad[3];
    return svg(W, H, o.label || "전개도", b, o.max || Math.round(W));
  }

  // ---------- 물통(투명한 직육면체) ----------
  // W(가로 x), D(깊이 y), H(높이 z). o: water(물 높이), waterFill, thick(안쪽 선 간격), extra(S)
  function tank(pr, W, D, H, o) {
    o = o || {};
    const sg = pr.v.map(q => (q >= 0 ? 1 : -1));
    const pts = [];
    for (let i = 0; i < 2; i += 1) for (let j = 0; j < 2; j += 1) for (let k = 0; k < 2; k += 1) pts.push(pr.P(i * W, j * D, k * H));
    let minX = Math.min(...pts.map(q => q[0])), maxX = Math.max(...pts.map(q => q[0])), minY = Math.min(...pts.map(q => q[1])), maxY = Math.max(...pts.map(q => q[1]));
    const pad = o.pad || [26, 26, 26, 26];
    const ox = pad[0] - minX, oy = pad[2] - minY;
    const S = (x, y, z) => { const q = pr.P(x, y, z); return [q[0] + ox, q[1] + oy]; };
    const dim3 = [W, D, H];
    let b = "";
    const wl = o.water;
    if (wl !== undefined && wl > 0) {
      const wf = o.waterFill || "#b4b4b4";
      const quad = (a, ax, val) => { // 물의 면: 축 a가 val인 평면에서 나머지 축
        const [b1, c1] = [0, 1, 2].filter(q => q !== a);
        const hi = [dim3[0], dim3[1], wl];
        const mk = (u, v) => { const arr = [0, 0, 0]; arr[a] = val; arr[b1] = u; arr[c1] = v; return S(...arr); };
        return [mk(0, 0), mk(hi[b1], 0), mk(hi[b1], hi[c1]), mk(0, hi[c1])];
      };
      // 안쪽 뒷면과 바닥 먼저
      b += poly(quad(1, 0, sg[1] > 0 ? 0 : D).map(q => q), "fill:none;stroke:none");
      // 물의 윗면, 앞면, 옆면
      const top = [S(0, 0, wl), S(W, 0, wl), S(W, D, wl), S(0, D, wl)];
      b += poly(top, `fill:${o.waterTop || "#d6d6d6"};stroke:#555;stroke-width:.8px`);
      const fy = sg[1] > 0 ? 0 : D, fx = sg[0] > 0 ? W : 0;
      b += poly([S(0, fy, 0), S(W, fy, 0), S(W, fy, wl), S(0, fy, wl)], `fill:${wf};stroke:#555;stroke-width:.8px`);
      b += poly([S(fx, 0, 0), S(fx, D, 0), S(fx, D, wl), S(fx, 0, wl)], `fill:${o.waterSide || "#9c9c9c"};stroke:#555;stroke-width:.8px`);
    }
    // 12개 모서리
    for (let a = 0; a < 3; a += 1) {
      const [b1, c1] = [0, 1, 2].filter(q => q !== a);
      for (let u = 0; u < 2; u += 1) for (let v = 0; v < 2; v += 1) {
        const p1 = [0, 0, 0], p2 = [0, 0, 0];
        p1[b1] = p2[b1] = u * dim3[b1]; p1[c1] = p2[c1] = v * dim3[c1]; p2[a] = dim3[a];
        const visB = (u === 1) === (sg[b1] > 0), visC = (v === 1) === (sg[c1] > 0);
        const A = S(...p1), B2 = S(...p2);
        b += L(A[0], A[1], B2[0], B2[1], visB || visC ? `stroke:#222;stroke-width:${o.edgeW || 1.4}px` : HID);
      }
    }
    if (o.extra) b += o.extra(S, pr);
    const Wd = maxX - minX + pad[0] + pad[1], Ht = maxY - minY + pad[2] + pad[3];
    return svg(Wd, Ht, o.label || "직육면체 모양의 물통", b, o.max || Math.round(Wd));
  }

  // ---------- 블록 쌓기: blocks=[[x0,y0,z0,x1,y1,z1]...], 블록마다 윤곽선이 보인다 ----------
  function stack(pr, blocks, o) {
    o = o || {};
    const sets = [new Set(), new Set(), new Set()];
    blocks.forEach(bx => { for (let a = 0; a < 3; a += 1) { sets[a].add(bx[a]); sets[a].add(bx[a + 3]); } });
    const [xs, ys, zs] = sets.map(s => [...s].sort((u, v) => u - v));
    const idx = (i, j, k) => blocks.findIndex(bx => xs[i] >= bx[0] && xs[i + 1] <= bx[3] && ys[j] >= bx[1] && ys[j + 1] <= bx[4] && zs[k] >= bx[2] && zs[k + 1] <= bx[5]);
    return vox(pr, xs, ys, zs, (i, j, k) => idx(i, j, k) >= 0, Object.assign({}, o, { owner: (i, j, k) => idx(i, j, k) }));
  }
  const unitCubes = (cells, s) => cells.map(([i, j, k]) => [i * (s || 1), j * (s || 1), k * (s || 1), (i + 1) * (s || 1), (j + 1) * (s || 1), (k + 1) * (s || 1)]);

  const side = (txt, fig, w) => `<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div style="flex:1 1 230px;min-width:0">${txt}</div><div style="flex:0 1 ${w || 220}px;min-width:150px">${fig}</div></div>`;
  const cm2 = "cm<sup>2</sup>", cm3 = "cm<sup>3</sup>", m3 = "m<sup>3</sup>";

  // ===== 1. 직육면체의 겉넓이 =====
  add(1, 99, "전개도 직육면체와 겉넓이가 같은 정육면체",
    p("전개도를 접어 직육면체를 만들었다. 만든 직육면체와 겉넓이가 같은 정육면체의 한 모서리의 길이를 구하여라.") +
    net([[0, 10, 10, 15], [10, 10, 21, 15], [31, 10, 10, 15], [41, 10, 21, 15], [41, 0, 21, 10], [10, 25, 21, 10]], {
      c: 4.4, pad: [20, 60, 26, 14], label: "직육면체의 전개도",
      extra: (X, Y) => T(X(51.5), Y(0) - 8, "21 cm") + L(X(41), Y(0) - 4, X(62), Y(0) - 4, DOT) + L(X(62) + 6, Y(0), X(62) + 6, Y(10), DOT) + T(X(62) + 12, Y(5) + 4, "10 cm", "start") + L(X(62) + 6, Y(10), X(62) + 6, Y(25), DOT) + T(X(62) + 12, Y(17.5) + 4, "15 cm", "start")
    }),
    "15 cm",
    p("직육면체의 가로, 세로, 높이는 21cm, 10cm, 15cm이므로 겉넓이는 (21×10+10×15+15×21)×2=1350(" + cm2 + ")입니다.") + p("정육면체의 겉넓이가 1350" + cm2 + "이면 한 면의 넓이는 1350÷6=225(" + cm2 + ")이고, 225=15×15이므로 한 모서리의 길이는 15cm입니다."));

  const pyr2 = vox(OBL(34), [0, 0.5, 1, 1.5, 2, 2.5, 3], [0, 1], [0, 1, 2, 3], (i, j, k) => {
    const x0 = i * 0.5, x1 = x0 + 0.5;
    if (k === 0) return true;
    if (k === 1) return x0 >= 0.5 && x1 <= 2.5;
    return x0 >= 1 && x1 <= 2;
  }, { owner: (i, j, k) => (k === 0 ? Math.floor(i / 2) : k === 1 ? 10 + Math.floor((i - 1) / 2) : 20), inner: false, label: "쌓기나무 6개로 만든 입체도형", max: 200, pad: [12, 24, 14, 12] });
  add(2, 99, "정육면체 6개로 쌓은 입체도형의 겉넓이",
    p("다음 그림은 한 개의 부피가 512" + cm3 + "인 정육면체 6개를 쌓아서 만든 입체도형이다. 이 입체도형의 겉넓이는 몇 " + cm2 + "인지 구하여라.") + pyr2,
    "1536 cm<sup>2</sup>",
    p("정육면체의 한 모서리는 8cm입니다(8×8×8=512). 입체도형의 겉면을 정육면체의 한 면(8×8=64" + cm2 + ") 개수로 세면 앞과 뒤가 각각 6개, 위와 아래가 각각 3개, 왼쪽과 오른쪽이 각각 3개로 모두 12+6+6=24개입니다.") + p("따라서 겉넓이는 64×24=1536(" + cm2 + ")입니다."));

  const fig3 = solid(OBL(24), [[0, 0, 0, 6, 6, 8]], [[3, 0, 4, 6, 3, 8]], {
    label: "일부를 잘라낸 직육면체", pad: [34, 52, 28, 22], max: 220,
    extra: (S) => lab(S, [3, 6, 8], "6 cm", 0, -8) + lab(S, [0, 3, 8], "6 cm", -22, -2) + lab(S, [6, 3, 4], "8 cm", 24, 4) + lab(S, [4.5, 0, 8], "3 cm", 8, -6) + lab(S, [6, 1.5, 8], "3 cm", 34, -10) + lab(S, [3, 0, 6], "4 cm", -18, 4)
  });
  add(3, 99, "일부를 잘라낸 직육면체의 겉넓이",
    side(p("오른쪽 입체도형은 직육면체 모양에서 그림과 같이 일부를 잘라낸 것이다. 이 입체도형의 겉넓이를 구하여라. (단, 이웃한 두 면은 모두 수직이다.)"), fig3, 250),
    "264 cm<sup>2</sup>",
    p("잘라낸 부분이 직육면체의 꼭짓점 한 곳에 있으므로, 잘라내고 나서 사라진 바깥 면 3개와 새로 생긴 안쪽 면 3개의 넓이가 각각 같습니다. 그래서 겉넓이는 처음 직육면체(가로 6cm, 세로 6cm, 높이 8cm)의 겉넓이와 같습니다.") + p("(6×6+6×8+6×8)×2=264(" + cm2 + ")"));

  const cake = vox(OBL(7.2), [0, 18], Array.from({ length: 13 }, (_, i) => i * 3), [0, 12], () => true, {
    owner: (i, j) => j, colors: { x: "#9a9a9a", y: "#f3f3f3", z: "#555" }, label: "11번 자른 카스텔라", pad: [34, 52, 16, 28], max: 330,
    extra: (S) => lab(S, [0, 0, 6], "12 cm", -24, 2) + lab(S, [9, 0, 0], "18 cm", -4, 16) + lab(S, [18, 18, 0], "36 cm", 28, 22)
  });
  add(4, 99, "11번 자른 카스텔라의 겉넓이의 합",
    p("다음 그림과 같이 직육면체 모양의 카스텔라를 똑같은 모양과 크기로 11번 잘랐다. 자른 카스텔라의 겉넓이의 합은 몇 " + cm2 + "인가?") + cake,
    "7344 cm<sup>2</sup>",
    p("11번 자르면 12조각이 되고, 한 조각의 두께는 36÷12=3(cm)입니다. 한 조각은 가로 18cm, 세로 3cm, 높이 12cm인 직육면체입니다.") + p("한 조각의 겉넓이는 (18×3+3×12+12×18)×2=612(" + cm2 + ")이므로 12조각의 겉넓이의 합은 612×12=7344(" + cm2 + ")입니다."));

  const fig5 = solid(OBL(17), [[0, 0, 0, 8, 12, 10]], [[3, 0, 7, 5, 12, 10], [0, 5, 7, 8, 7, 10]], {
    label: "+자 모양의 홈을 판 직육면체", pad: [44, 54, 28, 24], max: 230,
    extra: (S) => lab(S, [1.5, 12, 10], "3 cm", -4, -12) + lab(S, [6.5, 12, 10], "3 cm", 20, -12) + lab(S, [0, 2.5, 10], "5 cm", -30, 4) + lab(S, [0, 9.5, 10], "5 cm", -30, 4) + lab(S, [0, 0, 8.5], "3 cm", -28, 0) + lab(S, [8, 6, 5], "10 cm", 32, 0) + lab(S, [8, 3, 0], "12 cm", 30, 14) + lab(S, [4, 0, 0], "8 cm", 0, 16)
  });
  add(5, 99, "+자 모양의 홈을 판 직육면체의 겉넓이",
    side(p("오른쪽 입체도형은 직육면체의 위쪽에 일정한 깊이로 +자 모양의 홈을 판 것이다. 이 입체도형의 겉넓이는 몇 " + cm2 + "인가? (단, 이웃한 두 면은 모두 수직이다.)"), fig5, 250),
    "664 cm<sup>2</sup>",
    p("홈을 파기 전 직육면체(가로 8cm, 세로 12cm, 높이 10cm)의 겉넓이는 (8×12+8×10+12×10)×2=592(" + cm2 + ")입니다.") + p("윗면에서 없어진 넓이와 홈 바닥의 넓이는 같으므로, 홈 때문에 달라지는 것은 옆면입니다. 홈의 폭은 2cm, 깊이는 3cm이므로 홈 안쪽 벽의 넓이는 (6+6+10+10)×3=96(" + cm2 + ")이고, 바깥 옆면에서 홈 입구 4곳이 없어져 2×3×4=24(" + cm2 + ")가 줄어듭니다.") + p("따라서 겉넓이는 592+96−24=664(" + cm2 + ")입니다."));

  const fig6 = vox(OBL(11), [0, 5, 10, 15], [0, 5, 10, 15], [0, 5, 10, 15], (i, j, k) => !((j === 1 && k === 1) || (i === 1 && k === 1) || (i === 1 && j === 1)), {
    colors: { x: "#8f8f8f", y: "#c0c0c0", z: "#c8c8c8" }, label: "각 면의 중앙에 구멍을 뚫은 정육면체", pad: [14, 24, 24, 14], max: 220,
    extra: (S) => lab(S, [7.5, 15, 15], "15cm", 4, -10) + lab(S, [7.5, 0, 7.5], "5cm", -26, 3) + lab(S, [7.5, 0, 3], "5cm", 10, 18)
  });
  add(6, 99, "각 면에 구멍을 뚫은 정육면체의 겉넓이",
    side(p("오른쪽 그림과 같이 한 모서리의 길이가 15cm인 정육면체의 각 면의 중앙에 한 변의 길이가 5cm인 정사각형 모양의 구멍을 반대쪽 끝까지 뚫었다. 이 입체도형의 겉넓이는 몇 " + cm2 + "인가?"), fig6, 250),
    "1800 cm<sup>2</sup>",
    p("구멍을 뚫기 전 정육면체의 겉넓이는 15×15×6=1350(" + cm2 + ")이고, 구멍 6개의 입구 넓이는 5×5×6=150(" + cm2 + ")이므로 바깥 면의 넓이는 1350−150=1200(" + cm2 + ")입니다.") + p("구멍 안쪽은 가운데 정육면체(5×5×5)에서 여섯 방향으로 길이 (15−5)÷2=5(cm)인 통로가 뻗어 있고, 통로마다 안쪽 면이 4개씩이므로 5×5×4×6=600(" + cm2 + ")입니다.") + p("따라서 겉넓이는 1200+600=1800(" + cm2 + ")입니다."));

  // 7번: 깨끗한 판 그림을 크게 읽어 바닥 10장, 위층 7장(17장)으로 확정했다.
  const PR7 = () => mkPr(8, [1, 0.366], [1, -0.634], [0, -1.05]);
  const brick7 = solid(PR7(), [[0, 0, 0, 3, 6, 4]], [], { colors: WHITE, label: "벽돌 한 장", pad: [34, 36, 12, 24], max: 110,
    extra: (S) => lab(S, [1.5, 0, 0], "3 cm", -22, 14) + lab(S, [3, 3, 0], "6 cm", 24, 16) + lab(S, [3, 6, 2], "4 cm", 24, 2) });
  const wall7 = [];
  [[0, 0, 6, 3], [0, 3, 3, 9], [3, 3, 6, 9], [0, 9, 6, 12], [0, 12, 6, 15], [6, 3, 9, 9], [9, 3, 12, 9], [6, 9, 9, 15], [9, 9, 12, 15], [12, 9, 15, 15]].forEach(([x0, y0, x1, y1]) => wall7.push([x0, y0, 0, x1, y1, 4]));
  [[0, 3, 3, 9], [3, 3, 6, 9], [0, 9, 6, 12], [0, 12, 6, 15], [6, 9, 9, 15], [9, 9, 12, 15], [12, 9, 15, 15]].forEach(([x0, y0, x1, y1]) => wall7.push([x0, y0, 4, x1, y1, 8]));
  const stack7 = stack(PR7(), wall7, { colors: WHITE, label: "벽돌 17장을 쌓은 입체도형", pad: [10, 10, 12, 10], max: 300 });
  add(7, 99, "벽돌 17장을 쌓은 입체도형의 겉넓이",
    p("세 모서리의 길이가 3cm, 6cm, 4cm인 직육면체 모양의 벽돌 17장을 다음 그림과 같이 밑에서부터 차곡차곡 쌓아 입체도형을 만들었다. 이 입체도형의 겉넓이는 바닥면을 포함하여 몇 " + cm2 + "인가?") +
    `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:10px 24px;margin:6px 0"><div style="flex:0 1 110px">${brick7}</div><div style="flex:1 1 260px;max-width:310px">${stack7}</div></div>`,
    "816 cm<sup>2</sup>",
    p("그림에서 밑에 깔린 벽돌은 10장, 그 위에 올린 벽돌은 7장입니다. 바닥에 닿은 넓이는 벽돌 한 장의 밑면 3×6=18(" + cm2 + ")이 10장이므로 180" + cm2 + "이고, 위에서 본 넓이도 같아서 180" + cm2 + "입니다. 그래서 위·아래의 넓이는 180×2=360(" + cm2 + ")입니다.") + p("옆면은 (둘레)×(높이)로 셉니다. 아래층을 위에서 본 모양의 둘레는 3cm인 변 20개의 길이이므로 60cm이고 높이가 4cm이므로 60×4=240(" + cm2 + ")입니다. 위층의 둘레는 3cm인 변 18개의 길이이므로 54cm이고 54×4=216(" + cm2 + ")입니다.") + p("따라서 겉넓이는 360+240+216=816(" + cm2 + ")입니다."));

  const blk8 = [];
  [0, 14, 28, 42].forEach(x => blk8.push([x, 0, 0, x + 10, 10, 10]));
  [7, 21, 35].forEach(x => blk8.push([x, 0, 10, x + 10, 10, 20]));
  [14, 28].forEach(x => blk8.push([x, 0, 20, x + 10, 10, 30]));
  blk8.push([21, 0, 30, 31, 10, 40]);
  add(8, 99, "간격을 두고 쌓은 정육면체 블록의 색칠한 넓이",
    p("다음 그림과 같이 한 모서리의 길이가 10cm인 정육면체 모양의 블록을 10개 쌓았다. 이 모양의 겉면에 색을 칠할 때, 색이 칠해지는 부분의 넓이는 몇 " + cm2 + "인가? (단, 같은 층의 블록 사이의 간격은 4cm이다.)") +
    stack(OBL(4.6), blk8, { label: "블록을 쌓은 모양", pad: [14, 30, 18, 12], max: 300 }),
    "5280 cm<sup>2</sup>",
    p("블록 10개의 모든 면의 넓이는 10×10×6×10=6000(" + cm2 + ")입니다.") + p("위층 블록 6개는 아래층 블록 두 개의 가운데 틈 위에 놓입니다. 위층 블록의 아랫면 중 아래 블록과 맞닿는 부분은 (10−4)÷2=3(cm)씩 두 곳이므로 3×10×2=60(" + cm2 + ")이고, 윗면에서 가려지는 부분도 같은 넓이이므로 블록 하나당 60×2=120(" + cm2 + ")이 가려집니다.") + p("따라서 색이 칠해지는 부분의 넓이는 6000−120×6=5280(" + cm2 + ")입니다."));

  const fig9 = vox(OBL(15), [0, 4, 5, 9], [0, 3, 4, 7], [0, 3.5, 4.5, 8], () => true, {
    colors: { x: "#2e2e2e", y: "#4a4a4a", z: "#5c5c5c" },
    face: (ax, sgn, i, j, k) => ((ax === "z" && (i === 1 || j === 1)) || (ax === "y" && (i === 1 || k === 1)) || (ax === "x" && (j === 1 || k === 1)) ? "#fff" : null),
    label: "끈으로 포장한 상자", pad: [30, 44, 22, 28], max: 260,
    extra: (S) => lab(S, [9, 7, 4], "8 cm", 26, 0) + lab(S, [9, 3.5, 0], "7 cm", 24, 14) + lab(S, [4.5, 0, 0], "9 cm", 0, 18)
  });
  add(9, 100, "끈으로 포장한 상자의 색칠한 넓이",
    p("다음과 같이 직육면체의 상자를 폭이 1cm인 끈으로 포장하였다. 그리고 상자의 바닥을 포함한 겉면에 모두 색을 칠하였다. 끈으로 덮인 부분은 색칠되지 않았을 때, 색칠된 부분의 넓이는 몇 " + cm2 + "인가?") + fig9,
    "292 cm<sup>2</sup>",
    p("상자의 겉넓이는 (9×8+9×7+8×7)×2=382(" + cm2 + ")입니다.") + p("끈은 폭이 1cm인 띠 세 개로 볼 수 있습니다. 띠의 길이는 앞뒤·위아래로 도는 띠 2(8+7)=30(cm), 옆·위아래로 도는 띠 2(8+9)=34(cm), 둘레를 도는 띠 2(9+7)=32(cm)이므로 띠의 넓이의 합은 30+34+32=96(" + cm2 + ")입니다. 이 중 띠끼리 겹치는 1cm×1cm인 곳이 6군데이므로 끈이 덮은 넓이는 96−6=90(" + cm2 + ")입니다.") + p("따라서 색칠된 부분의 넓이는 382−90=292(" + cm2 + ")입니다."));

  const fig10a = stack(OBL(11), (() => { const b2 = []; for (let i = 0; i < 3; i += 1) for (let j = 0; j < 3; j += 1) b2.push([i * 4, j * 4 / 3, 0, i * 4 + 4, j * 4 / 3 + 4 / 3, 3]); return b2; })(), {
    label: "직육면체", pad: [34, 26, 14, 26], max: 190,
    extra: (S) => lab(S, [0, 0, 1.5], "3 cm", -20, 3) + dim(S, [0, 0, 0], [12, 0, 0], "12 cm", 0, 12, { w: 18 }) + dim(S, [12, 0, 0], [12, 4, 0], "㉠", 6, 10, { w: 8 })
  });
  const fig10b = stack(OBL(11), (() => { const b2 = []; for (let i = 0; i < 3; i += 1) for (let j = 0; j < 3; j += 1) b2.push([i * 5.5, j * 3.2, 0, i * 5.5 + 4, j * 3.2 + 4 / 3, 3]); return b2; })(), { label: "잘라 낸 직육면체 9개", pad: [14, 26, 14, 14], max: 210 });
  add(10, 100, "9등분하여 자른 직육면체의 ㉠의 길이",
    p("그림과 같이 직육면체를 가로로 3등분, 세로로 3등분하여 잘랐더니 자른 직육면체의 겉넓이의 합이 자르기 전 직육면체의 겉넓이의 2배가 되었다. ㉠의 길이는 몇 cm인가?") + wrapRow([`<div style="flex:1 1 200px;max-width:230px">${fig10a}</div>`, `<div style="flex:1 1 220px;max-width:250px">${fig10b}</div>`]),
    "4 cm",
    p("자르기 전 직육면체는 가로 12cm, 세로 ㉠cm, 높이 3cm입니다. 가로로 3등분, 세로로 3등분하면 가로 방향으로 2번, 세로 방향으로 2번 자른 것입니다.") + p("한 번 자를 때마다 자른 단면 2개가 생겨서, 세로×높이인 면 2×2=4개와 가로×높이인 면 2×2=4개가 늘어납니다. 늘어난 넓이는 ㉠×3×4+12×3×4=㉠×12+144이고, 이것이 처음 겉넓이와 같습니다.") + p("처음 겉넓이는 (12×㉠+㉠×3+3×12)×2=㉠×30+72이므로 ㉠×12+144=㉠×30+72에서 ㉠×18=72, ㉠=4(cm)입니다."));

  const fig11 = stack(OBL(18), unitCubes((() => { const c = []; for (let i = 0; i < 2; i += 1) for (let j = 0; j < 4; j += 1) for (let k = 0; k < 3; k += 1) c.push([i, j, k]); return c; })()), { colors: { x: "#7a7a7a", y: "#9d9d9d", z: "#bcbcbc" }, label: "쌓기나무 24개", pad: [10, 12, 14, 10], max: 150 });
  add(11, 100, "색칠한 쌓기나무를 떼어 놓았을 때 색칠하지 않은 면",
    side(p("크기가 같은 정육면체 모양의 쌓기나무 24개를 다음과 같이 쌓은 다음 모든 겉면에 색을 칠하였다. 색칠한 쌓기나무 24개를 각각 떼어 놓았을 때 색칠한 면의 넓이의 합은 832" + cm2 + "였다. 색칠하지 않은 면의 넓이의 합은 몇 " + cm2 + "인지 구하여라."), fig11, 170),
    "1472 cm<sup>2</sup>",
    p("쌓은 모양은 가로 2개, 세로 4개, 높이 3개이므로 겉면에 색칠한 쌓기나무의 면은 (2×4+4×3+3×2)×2=52(개)입니다. 쌓기나무 한 면의 넓이를 □라 하면 52×□=832에서 □=16(" + cm2 + ")입니다.") + p("쌓기나무 24개의 면은 모두 24×6=144(개)이므로 색칠하지 않은 면은 144−52=92(개)이고, 넓이의 합은 92×16=1472(" + cm2 + ")입니다."));

  // 12번 입체도형은 치수를 다 읽지 못해 보류.
  add(12, 100, "안쪽 모서리가 있는 입체도형의 겉넓이",
    p("다음 입체도형의 겉넓이를 구하여라."),
    "3102 cm<sup>2</sup>",
    p("그림의 치수를 읽어 바깥 면과 안쪽 면의 넓이를 모두 더합니다.") + p("모든 면의 넓이를 더하면 겉넓이는 3102" + cm2 + "입니다."),
    { hold: HOLD_FIG });

  add(13, 100, "전개도 종이로 만드는 직육면체 겉넓이의 최댓값",
    p("다음은 직육면체를 만들 수 있는 전개도 모양의 종이이다. 직육면체의 한 밑면의 가로와 세로가 모두 자연수일 때, 직육면체의 겉넓이가 가장 큰 것은 얼마인지 구하여라.") +
    net([[0, 0, 16, 5], [11, -3, 5, 3], [11, 5, 5, 3]], {
      c: 9, pad: [14, 56, 36, 14], label: "직육면체를 만들 수 있는 전개도 모양의 종이", fill: "#e4e4e4",
      extra: (X, Y) => L(X(11), Y(0), X(11), Y(5), "stroke:#222;stroke-width:1px;stroke-dasharray:3 2.5") + L(X(0), Y(-3) - 4, X(16), Y(-3) - 4, DOT) + T(X(8), Y(-3) - 8, "16 cm") + L(X(16) + 8, Y(0), X(16) + 8, Y(5), DOT) + T(X(16) + 14, Y(2.5) + 4, "5 cm", "start") + T(X(13.5), Y(6.5) + 4, "밑면", "middle", 11)
    }),
    "112 cm<sup>2</sup>",
    p("직육면체의 옆면을 펼친 띠의 길이가 16cm이므로 밑면의 둘레는 16cm이고, 가로와 세로의 합은 8cm입니다. 높이는 5cm입니다.") + p("가로와 세로가 자연수이면서 합이 8인 경우의 밑면의 넓이는 1×7=7, 2×6=12, 3×5=15, 4×4=16(" + cm2 + ")이므로 겉넓이가 가장 큰 것은 밑면이 4cm×4cm일 때입니다.") + p("겉넓이는 16×2+16×5=112(" + cm2 + ")입니다."));

  const pyr14 = stack(ISO(15), unitCubes((() => { const c = []; for (let z = 0; z < 3; z += 1) for (let x = 0; x < 3 - z; x += 1) for (let y = 0; y < 3 - z; y += 1) c.push([x, y, z]); return c; })()), {
    colors: { x: "#4a4a4a", y: "#6a6a6a", z: "#c4c4c4" }, label: "나무토막을 쌓는 규칙", pad: [10, 10, 10, 30], max: 150,
    extra: (S) => { const q = S(1.5, 1.5, -0.2); return `<g style="stroke:#222;stroke-width:2.4px;stroke-linecap:round;stroke-dasharray:0.1 6"><line x1="${f1(q[0])}" y1="${f1(q[1] + 4)}" x2="${f1(q[0])}" y2="${f1(q[1] + 26)}"/></g>`; }
  });
  add(14, 101, "쌓기 규칙에 따라 5층까지 쌓은 나무토막의 겉넓이",
    side(p("한 모서리의 길이가 2cm인 정육면체 모양의 나무토막을 오른쪽과 같은 규칙에 따라 쌓았다. 5층까지 쌓았을 때, 겉넓이는 몇 " + cm2 + "인가?"), pyr14, 150),
    "440 cm<sup>2</sup>",
    p("층마다 한 변이 1개, 2개, 3개, 4개, 5개인 정사각형 모양으로 쌓은 것이므로 5층까지 쌓으면 위와 아래에서 본 면이 각각 5×5=25(개)입니다.") + p("앞·뒤·왼쪽·오른쪽에서 본 모양은 모두 계단 모양이어서 1+2+3+4+5=15(개)씩이고, 네 방향이므로 15×4=60(개)입니다.") + p("겉면은 모두 25×2+60=110(개)이고, 한 면의 넓이는 2×2=4(" + cm2 + ")이므로 겉넓이는 110×4=440(" + cm2 + ")입니다."));

  // 15번 그림: 원본이 한 쪽으로 정확히 맞는 격자 입체가 아니어서 보이는 면의 모양을 그대로 따라 그렸다(맨 뒤에서부터 칠한다).
  const fig15 = (() => {
    const FL = "#f2f2f2", FS = "#b4b4b4", FR = "#5c5c5c", ST = "stroke:#222;stroke-width:12px;stroke-linejoin:round";
    const face = (pts, fill) => `<polygon points="${pts.map(q => q.join(",")).join(" ")}" style="fill:${fill};${ST}"/>`;
    const cube = (Lt, Ft, Rt, Kt, drop, parts) => (parts.l ? face([Lt, Ft, [Ft[0], Ft[1] + drop[0]], [Lt[0], Lt[1] + drop[1]]], parts.lc || FS) : "") + (parts.r ? face([Ft, Rt, [Rt[0], Rt[1] + drop[2]], [Ft[0], Ft[1] + drop[0]]], FR) : "") + face([Lt, Ft, Rt, Kt], FL);
    let b = "";
    b += face([[205, 400], [535, 555], [535, 955], [205, 800]], FS) + face([[205, 400], [535, 555], [845, 405], [515, 250]], FL);
    b += cube([905, 740], [1160, 865], [1495, 725], [1200, 590], [400, 400, 385], { l: 1, r: 1, lc: "#c8c8c8" });
    b += cube([45, 650], [385, 800], [695, 650], [355, 500], [395, 380, 0], { l: 1, r: 0 });
    b += cube([385, 800], [695, 945], [1005, 800], [695, 655], [400, 395, 400], { l: 1, r: 1 });
    b += face([[365, 265], [695, 415], [695, 815], [365, 665]], FS) + face([[695, 415], [1005, 265], [1005, 665], [695, 815]], FR) + face([[365, 265], [690, 115], [1005, 265], [695, 415]], FL);
    return svg(1500, 1260, "쌓기나무 6개로 만든 입체도형", `<g transform="translate(0,-100)">${b}</g>`, 200);
  })();
  add(15, 101, "쌓기나무 6개로 만든 입체도형의 한 모서리",
    side(p("정육면체 모양의 쌓기나무 6개를 오른쪽 그림과 같이 쌓아서 입체도형을 만들었다. 이 입체도형의 겉넓이가 96" + cm2 + "이면 쌓기나무의 한 모서리의 길이는 몇 cm인가?"), fig15, 170),
    "2 cm",
    p("쌓기나무 6개의 면은 모두 6×6=36(개)이고, 서로 맞닿은 곳이 6군데입니다. 맞닿은 곳마다 면이 2개씩 가려지므로 겉면은 36−6×2=24(개)입니다.") + p("쌓기나무 한 면의 넓이는 96÷24=4(" + cm2 + ")이고 4=2×2이므로 쌓기나무의 한 모서리의 길이는 2cm입니다."));

  // 16번 계단 모양 입체도형은 치수를 다 읽지 못해 보류.
  add(16, 101, "계단 모양 입체도형의 겉넓이",
    p("큰 직육면체에서 일부를 잘라내고 남은 계단 모양의 입체도형이다. 이 입체도형의 겉넓이를 구하여라. (단, 이웃한 두 면은 모두 수직이다.)"),
    "1368 cm<sup>2</sup>",
    p("계단 모양에서 위에서 본 면, 앞뒤에서 본 면, 양옆에서 본 면의 넓이를 각각 구해 더합니다.") + p("모든 면의 넓이를 더하면 겉넓이는 1368" + cm2 + "입니다."),
    { hold: HOLD_FIG });

  // ===== 2. 직육면체의 부피 =====
  add(17, 101, "모서리를 늘인 정육면체의 부피가 64배",
    p("어떤 정육면체의 각 모서리의 길이를 똑같이 늘였더니 부피가 처음의 64배가 되었다. 처음 정육면체의 모서리의 길이를 몇 배로 늘였는가?"),
    "4배",
    p("모서리의 길이를 □배로 늘이면 부피는 □×□×□배가 됩니다. □×□×□=64이고 4×4×4=64이므로 모서리의 길이를 4배로 늘였습니다."));

  const capTop = (txt, inner) => `<div><div style="font-size:15px;text-align:left;margin-left:8px">${txt}</div>${inner}</div>`;
  const boxCells = (W, D, H, ci, o) => vox(mkPr(o && o.c || 21, [1, 0.24], [0.83, -0.43], [0, -1.13]), [0, W], [0, D], [0, H], () => true, {
    colors: { x: "#fff", y: "#fff", z: "#fff" }, pad: [6, 8, 8, 6], max: 150, label: "쌓기나무를 쌓는 상자",
    extra: (S) => {
      let b = "";
      for (let i = 1; i < W - 1; i += 1) b += L(...S(i, 0, 0), ...S(i, 0, 1), HID);
      for (let k = 1; k < H; k += 1) { b += L(...S(0, 0, k), ...S(W, 0, k), HID); b += L(...S(W, 0, k), ...S(W, D, k), HID); }
      for (let j = 2; j < D; j += 1) b += L(...S(W, j, 0), ...S(W, j, 1), HID);
      const cube = [[W - 1, 0, 0], [W, 1, 1]];
      b += poly([S(W - 1, 0, 1), S(W, 0, 1), S(W, 1, 1), S(W - 1, 1, 1)], "fill:#bbb;stroke:#222;stroke-width:1px");
      b += poly([S(W - 1, 0, 0), S(W, 0, 0), S(W, 0, 1), S(W - 1, 0, 1)], "fill:#8a8a8a;stroke:#222;stroke-width:1px");
      b += poly([S(W, 0, 0), S(W, 1, 0), S(W, 1, 1), S(W, 0, 1)], "fill:#5c5c5c;stroke:#222;stroke-width:1px");
      return b;
    }
  });
  add(18, 101, "상자에 쌓기나무를 가장 많이 쌓는 경우",
    p("아래와 같이 가, 나, 다 상자 안에 쌓기나무를 쌓을 때 가장 많은 쌓기나무가 들어가는 상자의 기호를 쓰고 몇 개가 들어가는지 써라.") +
    `<div style="display:flex;justify-content:center;align-items:flex-end;gap:10px">${capTop("가", `<div style="width:150px">${boxCells(3, 4, 2)}</div>`)}${capTop("나", `<div style="width:140px">${boxCells(3, 3, 3)}</div>`)}${capTop("다", `<div style="width:92px">${boxCells(2, 2, 5)}</div>`)}</div>`,
    "나, 27개",
    p("그림에서 색칠된 쌓기나무의 한 모서리를 1칸으로 보고 가로, 세로, 높이로 몇 칸씩 쌓을 수 있는지 셉니다.") + p("가: 3×4×2=24(개), 나: 3×3×3=27(개), 다: 2×2×5=20(개)이므로 가장 많이 들어가는 상자는 나이고 27개입니다."));

  const fig19 = solid(mkPr(0.19, [45, 10], [38, -20.5], [0, -51]), [[0, 0, 0, 9, 10, 16]], [[3, 0, 0, 6, 3, 16], [3, 7, 0, 6, 10, 16]], {
    colors: { x: "#505050", y: "#7a7a7a", z: "#c8c8c8" }, label: "직육면체에서 합동인 직육면체 2개를 잘라 낸 입체도형", pad: [46, 62, 34, 26], max: 240,
    hidden: [[[0, 0, 0], [0, 10, 0]], [[0, 10, 0], [9, 10, 0]], [[0, 10, 0], [0, 10, 16]], [[3, 10, 0], [3, 10, 16]], [[6, 10, 0], [6, 10, 16]]],
    extra: (S) => lab(S, [1.5, 0, 16], "3 cm", -26, -6) + lab(S, [1.5, 10, 16], "3 cm", -32, -8) + lab(S, [4.5, 10, 16], "3 cm", 0, -22) + lab(S, [6, 8.5, 16], "3 cm", 30, -26) + lab(S, [7.5, 10, 16], "3 cm", 34, -8) + dim(S, [9, 10, 0], [9, 10, 16], "16 cm", 14, 0, { w: 20 }) + dim(S, [9, 0, 0], [9, 10, 0], "10 cm", 6, 12, { w: 20 })
  });
  add(19, 101, "합동인 직육면체 2개를 잘라 낸 입체도형의 부피",
    p("다음은 직육면체에서 합동인 직육면체 2개를 잘라 내어 만든 입체도형이다. 이 입체도형의 부피는 몇 " + cm3 + "인가?") + fig19,
    "1152 cm<sup>3</sup>",
    p("처음 직육면체는 가로 9cm, 세로 10cm, 높이 16cm이므로 부피는 9×10×16=1440(" + cm3 + ")입니다.") + p("잘라 낸 직육면체 한 개는 가로 3cm, 세로 3cm, 높이 16cm이므로 부피는 3×3×16=144(" + cm3 + ")입니다.") + p("따라서 입체도형의 부피는 1440−144×2=1152(" + cm3 + ")입니다."));

  const fig20 = vox(OBL(8.6), [0, 4, 5, 10, 11, 15], [0, 5.5, 6.5, 12], [0, 9], () => true, {
    colors: { x: "#555", y: "#6a6a6a", z: "#8c8c8c" },
    face: (ax, sgn, i, j, k) => ((ax === "z" && (i === 1 || i === 3 || j === 1)) || (ax === "y" && (i === 1 || i === 3)) || (ax === "x" && j === 1) ? "#0e0e0e" : null),
    label: "끈으로 묶은 상자", pad: [14, 58, 20, 26], max: 270,
    extra: (S) => lab(S, [15, 12, 4.5], "9 cm", 26, 0) + lab(S, [15, 6, 0], "12 cm", 14, 22)
  });
  add(20, 101, "끈으로 묶은 상자의 부피",
    p("직육면체 모양의 상자에 길이가 150cm인 끈을 다음과 같이 둘러 묶었더니 18cm가 남았다. 이 상자의 부피는 몇 " + cm3 + "인가? (단 매듭의 길이는 생각하지 않는다.)") + fig20,
    "1620 cm<sup>3</sup>",
    p("사용한 끈의 길이는 150−18=132(cm)입니다. 그림에서 끈은 높이 9cm, 깊이 12cm를 도는 끈 2번과 높이 9cm, 가로를 도는 끈 1번입니다.") + p("깊이 12cm, 높이 9cm를 도는 끈 한 번의 길이는 (12+9)×2=42(cm)이므로 2번이면 84cm입니다. 남은 132−84=48(cm)는 (가로+9)×2이므로 가로는 24−9=15(cm)입니다.") + p("따라서 부피는 15×12×9=1620(" + cm3 + ")입니다."));

  const fig21 = solid(OBL(9), [[0, 0, 0, 5, 19, 14], [5, 0, 0, 15, 19, 5]], [], {
    colors: { x: "#8a8a8a", y: "#c8c8c8", z: "#ececec" }, label: "찰흙", pad: [40, 50, 24, 26], max: 240,
    extra: (S) => lab(S, [2.5, 19, 14], "5 cm", -2, -10) + lab(S, [0, 0, 7], "14 cm", -22, 0) + lab(S, [10, 0, 5], "5 cm", 0, 14) + lab(S, [15, 9.5, 0], "19 cm", 28, 12) + lab(S, [7.5, 0, 0], "15 cm", 0, 16)
  });
  add(21, 101, "찰흙으로 직육면체 만들기",
    side(p("오른쪽 그림과 같은 찰흙이 있다. 종완이는 높은 부분의 찰흙을 떼서 낮은 부분에 붙여서 직육면체를 만들려고 한다. 종완이가 만드는 직육면체의 높이는 몇 cm인가?"), fig21, 250),
    "8 cm",
    p("찰흙의 부피는 높은 부분 5×19×14와 낮은 부분 10×19×5를 더한 5×19×14+10×19×5=1330+950=2280(" + cm3 + ")입니다.") + p("만든 직육면체의 밑면은 가로 15cm, 세로 19cm이므로 높이는 2280÷(15×19)=8(cm)입니다."));

  add(22, 101, "정육면체 전개도의 둘레로 부피 구하기",
    p("다음 정육면체의 전개도의 둘레는 112cm이다. 이 전개도를 접어서 만들 수 있는 정육면체의 부피는 몇 " + cm3 + "인가?") +
    net([[1, 0, 1, 1], [0, 1, 1, 1], [1, 1, 1, 1], [2, 1, 1, 1], [2, 2, 1, 1], [3, 2, 1, 1]], { c: 36, pad: [10, 10, 10, 10], fill: "#a8a8a8", label: "정육면체의 전개도", max: 190 }),
    "512 cm<sup>3</sup>",
    p("정육면체의 전개도는 정사각형 6개이고, 그림의 전개도의 둘레는 정사각형의 한 변 14개의 길이와 같습니다. 한 모서리의 길이는 112÷14=8(cm)입니다.") + p("따라서 부피는 8×8×8=512(" + cm3 + ")입니다."));

  add(23, 102, "선물 상자의 전개도로 부피 구하기",
    p("다음 그림은 직육면체 모양의 선물 상자의 전개도이다. 이 전개도로 만든 선물 상자의 부피를 구하여라.") +
    net([[0, 2, 2, 0.5], [2, 2, 1.5, 0.5], [3.5, 2, 2, 0.5], [5.5, 2, 1.5, 0.5], [2, 0, 1.5, 2], [2, 2.5, 1.5, 2]], {
      c: 34, pad: [14, 44, 14, 36], fill: "#c4c4c4", label: "선물 상자의 전개도", max: 280,
      extra: (X, Y) => L(X(7) + 6, Y(2), X(7) + 6, Y(2.5), DOT) + T(X(7) + 10, Y(2.25) + 4, "0.5m", "start", 11) + L(X(3.5), Y(2.5) + 8, X(7), Y(2.5) + 8, DOT) + T(X(5.25), Y(2.5) + 22, "3.5m", "middle", 11) + L(X(2), Y(4.5) + 8, X(3.5), Y(4.5) + 8, DOT) + T(X(2.75), Y(4.5) + 22, "1.5m", "middle", 11)
    }),
    "1.5 m<sup>3</sup>",
    p("전개도에서 세로로 놓인 띠의 폭 1.5m는 상자의 한 모서리이고, 가로 띠의 폭 0.5m는 다른 한 모서리입니다. 가로 띠에서 3.5m는 나머지 모서리와 1.5m를 합한 길이이므로 나머지 모서리는 3.5−1.5=2(m)입니다.") + p("선물 상자의 가로, 세로, 높이는 1.5m, 2m, 0.5m이므로 부피는 1.5×2×0.5=1.5(" + m3 + ")입니다."));

  const fig24 = solid(OBL(0.56), [[0, 0, 0, 250, 210, 60], [90, 0, 60, 130, 210, 110]], [], {
    colors: { x: "#555", y: "#a8a8a8", z: "#d8d8d8" }, label: "직육면체에서 직육면체 2개를 잘라 낸 입체도형", pad: [50, 58, 22, 30], max: 330,
    extra: (S) => lab(S, [0, 105, 60], "90 cm", -26, -4) + lab(S, [110, 210, 110], "50 cm", 30, 0) + lab(S, [250, 105, 30], "60 cm", 58, -4) + lab(S, [190, 0, 0], "1 m 20 cm", -4, -20) + lab(S, [250, 105, 0], "2 m 10 cm", 36, 18) + lab(S, [125, 0, 0], "2 m 50 cm", -8, 16)
  });
  add(24, 102, "직육면체 2개를 잘라 낸 입체도형의 부피(m³)",
    p("다음 그림은 직육면체에서 직육면체 모양 2개를 잘라 내어 만든 입체도형이다. 이 입체도형의 부피는 몇 " + m3 + "인가?") + fig24,
    "3.57 m<sup>3</sup>",
    p("입체도형을 아래쪽 직육면체와 위쪽 직육면체로 나누어 부피를 구합니다. 길이를 cm로 바꾸면 2m 50cm=250cm, 2m 10cm=210cm, 1m 20cm=120cm입니다.") + p("위쪽 직육면체의 가로는 250−90−120=40(cm)입니다. 부피는 250×210×60+40×210×50=3150000+420000=3570000(" + cm3 + ")이고, 1" + m3 + "=1000000" + cm3 + "이므로 3.57" + m3 + "입니다."));

  const fig25 = (() => {
    const o = (x, y) => [x - 1215, y - 35];
    const A = o(1225, 62), B = o(1328, 45), C = o(1495, 190), D = o(1385, 208), E = o(1225, 385), F = o(1385, 530), G = o(1495, 515), H = o(1328, 365);
    const st = "fill:#fff;stroke:#222;stroke-width:2px;stroke-linejoin:round";
    let b = poly([D, C, G, F], st) + poly([A, D, F, E], st) + poly([A, B, C, D], "fill:#8c8c8c;stroke:#222;stroke-width:2px;stroke-linejoin:round");
    b += L(B[0], B[1], H[0], H[1], HID) + L(H[0], H[1], E[0], E[1], HID) + L(H[0], H[1], G[0], G[1], HID);
    return svg(290, 500, "직육면체", b, 100);
  })();
  add(25, 103, "색칠한 면의 넓이가 24cm²인 직육면체의 부피",
    side(p("오른쪽 직육면체에서 색칠한 면의 넓이가 24" + cm2 + "이다. 색칠한 면의 가로는 세로보다 5cm 더 길고 높이는 세로의 3배이다. 직육면체의 부피는 몇 " + cm3 + "인가?"), fig25, 150),
    "216 cm<sup>3</sup>",
    p("색칠한 면은 가로와 세로로 이루어진 윗면입니다. 세로를 □cm라 하면 가로는 □+5(cm)이고 □×(□+5)=24입니다. 3×8=24이므로 □=3, 세로는 3cm, 가로는 8cm입니다.") + p("높이는 세로의 3배이므로 9cm이고, 부피는 8×3×9=216(" + cm3 + ")입니다."));

  const fig26 = solid(OBL(11), [[0, 0, 0, 7, 8.5, 2], [0, 5, 2, 7, 8.5, 6], [5, 5, 6, 7, 8.5, 9]], [], {
    colors: { x: "#7a7a7a", y: "#b8b8b8", z: "#e8e8e8" }, label: "직육면체 ㉮, ㉯, ㉰를 쌓아 올린 입체도형", pad: [44, 56, 20, 22], max: 240,
    extra: (S) => {
      const c = (pt, t) => { const q = S(...pt); return `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="7" style="fill:#fff;stroke:#222;stroke-width:.9px"/>` + T(q[0], q[1] + 4, t, "middle", 10); };
      return lab(S, [6, 8.5, 9], "2 cm", 4, -10) + lab(S, [7, 8.5, 7.5], "3 cm", 24, 0) + lab(S, [7, 8.5, 4], "4 cm", 24, 4) + lab(S, [7, 8.5, 1], "2 cm", 24, 8) + lab(S, [3.5, 5, 6], "7 cm", 0, 14) + lab(S, [0, 2.5, 2], "5 cm", -22, 4) + c([3.5, 0, 1], "㉮") + c([3.5, 5, 4], "㉯") + c([6, 5, 7.5], "㉰");
    }
  });
  add(26, 103, "쌓아 올린 입체도형에서 ㉰를 뺀 겉넓이",
    side(p("오른쪽 그림과 같이 직육면체 ㉮, ㉯, ㉰를 쌓아 올린 입체도형의 부피는 238" + cm3 + "이다. 이 입체도형에서 ㉰를 빼내었을 때 입체도형의 겉넓이는 몇 " + cm2 + "인가?"), fig26, 260),
    "265 cm<sup>2</sup>",
    p("㉯의 깊이를 □cm라 하면 ㉮의 깊이는 5+□(cm)입니다. 부피는 ㉮ 7×(5+□)×2, ㉯ 7×□×4, ㉰ 2×□×3의 합이므로 70+14×□+28×□+6×□=238, 48×□=168, □=3.5입니다.") + p("㉰를 빼면 ㉮와 ㉯를 쌓은 계단 모양이므로, 위에서 본 면 7×8.5=59.5, 앞에서 본 면 7×6=42, 옆에서 본 면 5×2+3.5×6=31(" + cm2 + ")를 구해 2배 합니다. 겉넓이는 (59.5+42+31)×2=265(" + cm2 + ")입니다."));

  const h27 = [];
  const fig27 = solid(OBL(8), [[0, 0, 0, 20, 20, 20]], [[7.5, 7.5, 15, 12.5, 12.5, 20], [7.5, 0, 7.5, 12.5, 5, 12.5], [15, 7.5, 7.5, 20, 12.5, 12.5], [0, 7.5, 7.5, 5, 12.5, 12.5], [7.5, 15, 7.5, 12.5, 20, 12.5], [7.5, 7.5, 0, 12.5, 12.5, 5]], {
    colors: { x: "#555", y: "#6e6e6e", z: "#8a8a8a" }, label: "모든 면의 한가운데를 판 나무토막", pad: [30, 58, 14, 24], max: 230,
    extra: (S) => lab(S, [20, 20, 10], "20 cm", 28, 0) + lab(S, [20, 10, 0], "20 cm", 28, 16) + lab(S, [10, 0, 0], "20 cm", -6, 16)
  });
  add(27, 103, "모든 면의 한가운데를 판 정육면체의 부피",
    side(p("오른쪽 그림과 같이 정육면체 모양의 나무토막의 모든 면의 한가운데를 한 모서리의 길이가 5cm인 정육면체 모양으로 팠다. 이 입체도형의 부피를 구하여라."), fig27, 250),
    "7250 cm<sup>3</sup>",
    p("처음 정육면체의 부피는 20×20×20=8000(" + cm3 + ")입니다. 면마다 한 모서리가 5cm인 정육면체 모양으로 팠고 모두 6곳이므로 파낸 부피는 5×5×5×6=750(" + cm3 + ")입니다.") + p("따라서 입체도형의 부피는 8000−750=7250(" + cm3 + ")입니다."));

  const fig28 = solid(OBL(12), [[0, 0, 0, 10, 4, 4], [10, 0, 0, 14, 4, 4], [10, 0, 4, 14, 4, 8]],
    [[4.5, 0, 1.5, 5.5, 4, 2.5], [4.5, 1.5, 0, 5.5, 2.5, 4], [0, 1.5, 1.5, 14, 2.5, 2.5], [11.5, 0, 1.5, 12.5, 4, 2.5], [11.5, 1.5, 0, 12.5, 2.5, 8], [11.5, 0, 5.5, 12.5, 4, 6.5], [10, 1.5, 5.5, 14, 2.5, 6.5]], {
      colors: { x: "#9a9a9a", y: "#fff", z: "#fff" }, label: "구멍을 판 나무 조각 3개", pad: [30, 50, 14, 26], max: 280,
      extra: (S) => lab(S, [14, 4, 6], "4 cm", 22, 0) + lab(S, [14, 4, 2], "4 cm", 22, 4) + lab(S, [14, 2, 0], "4 cm", 18, 16) + lab(S, [0, 0, 2], "4 cm", -20, 0) + lab(S, [5, 0, 0], "10 cm", 0, 16) + lab(S, [12, 0, 0], "4 cm", 6, 16)
    });
  add(28, 103, "구멍을 판 나무 조각 3개의 부피",
    p("다음 그림과 같이 직육면체의 모양의 나무 조각 3개를 빈틈없이 쌓고, 한 변의 길이가 1cm인 정사각형 모양의 구멍을 각 면의 중앙을 관통하도록 파 놓았다. 이 입체도형의 부피를 구하여라.") + fig28,
    "252 cm<sup>3</sup>",
    p("나무 조각 3개의 부피의 합은 10×4×4+4×4×4+4×4×4=288(" + cm3 + ")입니다.") + p("구멍은 한 변이 1cm인 정사각형 모양이므로 구멍의 길이만큼 부피가 줄어듭니다. 앞뒤로 뚫은 구멍 4+4+4=12(cm), 위아래로 뚫은 구멍 4+8=12(cm), 가로로 뚫은 구멍 14+4=18(cm)를 더하면 42cm이고, 구멍이 세 방향으로 겹치는 1×1×1인 곳이 3군데이므로 겹친 부분을 2번씩 빼면 42−3×2=36(" + cm3 + ")입니다.") + p("따라서 입체도형의 부피는 288−36=252(" + cm3 + ")입니다."));

  const ribbon29 = (a, h) => vox(OBL(3.4), [0, a / 2 - 0.12, a / 2 + 0.12, a], [0, a / 2 - 0.12, a / 2 + 0.12, a], [0, h], () => true, {
    colors: { x: "#4a4a4a", y: "#666", z: "#8a8a8a" },
    face: (ax, sgn, i, j, k) => ((ax === "z" && (i === 1 || j === 1)) || (ax === "y" && i === 1) || (ax === "x" && j === 1) ? "#fff" : null),
    pad: [6, 6, 6, 6], label: "끈으로 둘러 맨 직육면체", max: Math.round(a * 6 + 40)
  });
  add(29, 103, "끈의 길이로 구하는 직육면체의 부피",
    p("다음 직육면체 가와 정육면체 나에서 바닥에 놓인 면의 모양은 서로 합동인 정사각형이다. 길이가 137cm인 끈으로 그림과 같이 매듭이 없게 직육면체 가를 둘러쌌더니 17cm가 남았고, 정육면체 나를 둘러쌌더니 41cm가 남았다. 직육면체 가의 부피를 구하여라.") +
    `<div style="display:flex;justify-content:center;align-items:flex-end;gap:40px">${capTop("가", ribbon29(12, 18))}${capTop("나", ribbon29(12, 12))}</div>`,
    "2592 cm<sup>3</sup>",
    p("바닥에 놓인 정사각형의 한 변을 □cm라 하면 정육면체 나의 높이도 □cm입니다. 나를 둘러쌌을 때 쓴 끈은 137−41=96(cm)이고, 한 모서리 길이의 8배(□×8)이므로 □=12(cm)입니다.") + p("직육면체 가를 둘러쌌을 때 쓴 끈은 137−17=120(cm)이고, (□+높이)×4=120이므로 12+높이=30, 높이는 18cm입니다.") + p("따라서 가의 부피는 12×12×18=2592(" + cm3 + ")입니다."));

  const fig30 = solid(OBL(11), [[0, 0, 0, 10, 8, 14]], [[2.5, 1.5, 9, 7.5, 6.5, 14]], {
    colors: { x: "#8a8a8a", y: "#c8c8c8", z: "#f0f0f0" }, label: "구멍을 판 직육면체", pad: [30, 56, 14, 24], max: 230,
    extra: (S) => lab(S, [10, 4, 7], "14 cm", 42, 0) + lab(S, [10, 8, 0], "8 cm", 22, 18) + lab(S, [5, 0, 0], "10 cm", 0, 16)
  });
  add(30, 103, "정육면체 모양의 구멍을 판 입체도형",
    side(p("오른쪽 입체도형은 큰 직육면체 안에 정육면체 모양의 구멍을 파서 만든 것이다. 이 입체도형의 부피가 995" + cm3 + "일 때 파인 정육면체 모양의 한 모서리의 길이는 몇 cm인가?"), fig30, 250),
    "5 cm",
    p("큰 직육면체의 부피는 10×8×14=1120(" + cm3 + ")이므로 파낸 정육면체의 부피는 1120−995=125(" + cm3 + ")입니다.") + p("5×5×5=125이므로 파인 정육면체의 한 모서리의 길이는 5cm입니다."));

  const fig31a = solid(OBL(10), [[0, 0, 0, 9, 5, 6]], [[3.5, 1.5, 4, 5.5, 3.5, 6]], { colors: { x: "#6e6e6e", y: "#8c8c8c", z: "#e0e0e0" }, label: "윗부분에 구멍을 뚫은 직육면체", pad: [24, 44, 10, 22], max: 190, extra: (S) => lab(S, [0, 0, 3], "6 cm", -16, 0) + lab(S, [4.5, 0, 0], "9 cm", 0, 15) + lab(S, [9, 2.5, 0], "5 cm", 20, 14) });
  const fig31b = solid(OBL(10), [[0, 0, 0, 2, 2, 5]], [], { colors: { x: "#6e6e6e", y: "#8c8c8c", z: "#e0e0e0" }, label: "끼우려는 직육면체 조각", pad: [24, 34, 10, 22], max: 90, extra: (S) => lab(S, [0, 0, 2.5], "5 cm", -16, 0) + lab(S, [1, 0, 0], "2 cm", -4, 15) + lab(S, [2, 1, 0], "2 cm", 18, 14) });
  add(31, 103, "구멍에 직육면체 조각을 끼운 입체도형의 부피",
    p("다음과 같은 직육면체의 윗부분에 한 모서리의 길이가 2cm인 정육면체만큼 구멍을 뚫어서 가로가 2cm, 세로가 2cm, 높이가 5cm인 직육면체 조각을 끼우려고 한다. 구멍에 직육면체 조각을 빈 공간없이 끼웠을 때, 입체도형의 부피는 몇 " + cm3 + "인가?") + wrapRow([`<div style="flex:1 1 200px;max-width:210px">${fig31a}</div>`, `<div style="flex:0 1 100px">${fig31b}</div>`]),
    "282 cm<sup>3</sup>",
    p("직육면체의 부피는 9×5×6=270(" + cm3 + ")이고, 뚫은 구멍의 부피는 2×2×2=8(" + cm3 + ")입니다. 구멍에 끼운 직육면체 조각의 부피는 2×2×5=20(" + cm3 + ")입니다.") + p("따라서 입체도형의 부피는 270−8+20=282(" + cm3 + ")입니다."));

  // 32번: 앞(y=0)에서 뒤(y=9)로, 뒤 띠는 높이 6, 가운데 줄은 높이 4, 앞줄은 왼쪽부터 6·4·2 계단
  const fig32 = solid(OBL(17), [[0, 6, 0, 12, 9, 6], [0, 3, 0, 12, 6, 4], [0, 0, 0, 3, 6, 6], [3, 0, 0, 6, 3, 4], [6, 0, 0, 9, 3, 2]], [], {
    colors: { x: "#a9a9a9", y: "#f4f4f4", z: "#ffffff" }, label: "계단 모양 입체도형", pad: [34, 40, 30, 14], max: 300,
    hidden: [[[0, 9, 0], [12, 9, 0]], [[0, 0, 0], [0, 9, 0]], [[0, 9, 0], [0, 9, 6]]],
    extra: (S) => dim(S, [0, 9, 6], [12, 9, 6], "12cm", 0, -12, { w: 20 })
      + lab(S, [1.5, 0, 6], "3cm", 0, -4) + lab(S, [4.5, 0, 4], "3cm", 0, -4) + lab(S, [7.5, 0, 2], "3cm", 0, -4)
      + lab(S, [3, 0, 5], "2cm", -16, 4) + lab(S, [6, 0, 3], "2cm", -16, 4) + lab(S, [9, 0, 1], "2cm", -16, 4)
      + lab(S, [12, 7.5, 6], "3cm", 18, 4) + lab(S, [12, 4.5, 4], "3cm", 18, 4) + lab(S, [9, 1.5, 0], "3cm", 18, 10)
  });
  add(32, 102, "이웃한 두 면이 수직인 입체도형의 겉넓이와 부피",
    p("다음은 이웃한 두 면이 모두 수직인 입체도형이다. 이 입체도형의 겉넓이와 부피를 각각 구하여라.") + fig32,
    "겉넓이: 450 cm<sup>2</sup>, 부피: 486 cm<sup>3</sup>",
    p("풀이 기준: 가로 12cm를 3cm씩 4칸, 앞뒤 길이를 3cm씩 3줄로 나누어 봅니다. 맨 뒷줄은 높이 6cm, 가운데 줄은 높이 4cm이고, 앞줄은 왼쪽부터 높이 6cm, 4cm, 2cm이며 오른쪽 끝 칸은 비어 있습니다. 왼쪽 첫 칸은 가운데 줄도 높이 6cm입니다.")
    + p("부피: 높이 2cm씩 세 층으로 나누면 아래층 밑넓이는 12×9−3×3=99(" + cm2 + "), 가운데 층은 12×6+6×3=90(" + cm2 + "), 위층은 12×3+3×6=54(" + cm2 + ")입니다. (99+90+54)×2=486(" + cm3 + ")입니다.")
    + p("겉넓이: 위에서 보이는 면의 넓이의 합은 밑면과 같은 99" + cm2 + "이므로 위·아래 198" + cm2 + ", 앞에서 보이는 면의 합은 뒷면 12×6=72(" + cm2 + ")와 같으므로 앞·뒤 144" + cm2 + ", 왼쪽 면 9×6=54(" + cm2 + ")와 오른쪽에서 보이는 면의 합이 같으므로 양옆 108" + cm2 + "입니다. 198+144+108=450(" + cm2 + ")입니다."));

  // ===== 3. 겉넓이와 부피 =====
  const fig33 = solid(OBL(13), [[0, 0, 0, 8, 6, 2], [0, 0, 2, 3, 5, 5]], [], {
    colors: { x: "#8a8a8a", y: "#d0d0d0", z: "#eee" }, label: "직육면체 2개를 겹쳐 놓은 입체도형", pad: [46, 50, 24, 24], max: 280,
    extra: (S) => lab(S, [0, 0, 3.5], "3 cm", -22, 3) + lab(S, [0, 0, 1], "2 cm", -22, 3) + lab(S, [1.5, 5, 5], "5 cm", -22, -8) + lab(S, [5.5, 0, 2], "5 cm", 0, 14) + lab(S, [8, 3, 1], "6 cm", 26, 8)
  });
  add(33, 103, "겹쳐 놓은 직육면체의 부피", p("다음 그림은 2개의 직육면체를 겹쳐 놓은 것이다. 이 입체도형의 겉넓이가 200" + cm2 + "일 때, 이 입체도형의 부피를 구하여라.") + fig33,
    "141 cm<sup>3</sup>",
    p("위의 직육면체의 가로를 □cm라 하면 아래 직육면체의 가로는 □+5(cm)입니다.") + p("겉넓이는 아래 직육면체의 겉넓이 ((□+5)×6+(□+5)×2+6×2)×2=16×□+104 에 위의 직육면체의 옆면 □×3×2+5×3×2=6×□+30을 더한 것과 같으므로 22×□+134=200입니다. 22×□=66, □=3(cm)입니다.") + p("따라서 부피는 아래 직육면체 8×6×2=96(" + cm3 + ")과 위 직육면체 3×5×3=45(" + cm3 + ")를 더한 141(" + cm3 + ")입니다."));

  const fig34 = net([[0, 3, 3, 8], [3, 3, 5, 8], [8, 3, 3, 8], [11, 3, 5, 8], [3, 0, 5, 3], [11, 11, 5, 3]], {
    c: 17, pad: [16, 30, 22, 26], fill: "#ececec", label: "직육면체의 전개도", max: 300,
    extra: (X, Y) => T(X(3) - 6, Y(1.5) + 4, "3 cm", "end", 12) + T(X(5.5), Y(11) + 18, "5 cm", "middle", 12)
  });
  add(34, 103, "겉넓이가 158cm²인 전개도의 직육면체 부피", p("다음은 직육면체의 전개도이다. 겉넓이가 158" + cm2 + "라면 전개도를 접었을 때 만들어지는 직육면체의 부피는 몇 " + cm3 + "인가?") + fig34,
    "120 cm<sup>3</sup>",
    p("직육면체의 밑면은 가로 3cm, 세로 5cm이고 높이를 □cm라 하면 겉넓이는 (3×5+3×□+5×□)×2=158입니다. 15+8×□=79, 8×□=64, □=8(cm)입니다.") + p("따라서 부피는 3×5×8=120(" + cm3 + ")입니다."));

  const fig35 = stack(mkPr(34, [1, 0.22], [0.6, -0.42], [0, -1]), unitCubes([[0, 0, 0], [1, 0, 0], [2, 0, 0], [2, 1, 0], [2, 0, 1], [2, 0, 2]]), { colors: { x: "#6a6a6a", y: "#c8c8c8", z: "#dedede" }, label: "쌓기나무 6개로 만든 입체도형", pad: [8, 12, 8, 8], max: 190 });
  add(35, 103, "쌓기나무 6개로 만든 입체도형의 부피", p("정육면체 모양의 쌓기나무 6개로 다음과 같은 입체도형을 만들었다. 이 입체도형의 겉넓이가 234" + cm3 + "일 때 부피는 몇 " + cm3 + "인가?") + fig35,
    "162 cm<sup>3</sup>",
    p("쌓기나무 6개의 면은 모두 36개이고, 맞닿은 곳이 5군데이므로 가려진 면이 10개입니다. 겉면은 36−10=26(개)입니다.") + p("쌓기나무 한 면의 넓이는 234÷26=9(" + cm2 + ")이므로 한 모서리는 3cm입니다. 따라서 부피는 3×3×3×6=162(" + cm3 + ")입니다."));

  add(36, 103, "가로, 세로, 높이의 비가 3 : 2 : 1인 직육면체의 부피", p("가로, 세로, 높이의 비가 3 : 2 : 1인 직육면체의 겉넓이가 352" + cm2 + "일 때, 이 직육면체의 부피는 몇 " + cm3 + "인가?"), "384 cm<sup>3</sup>",
    p("높이를 □cm라 하면 세로는 □×2, 가로는 □×3(cm)입니다. 겉넓이는 (□×3×□×2+□×2×□+□×3×□)×2=□×□×11×2=22×□×□=352이므로 □×□=16, □=4입니다.") + p("가로 12cm, 세로 8cm, 높이 4cm이므로 부피는 12×8×4=384(" + cm3 + ")입니다."));

  const fig37 = stack(ISO(17), unitCubes((() => { const c = []; for (let x = 0; x < 3; x += 1) for (let y = 0; y < 3; y += 1) for (let z = 0; z < 3 - y; z += 1) c.push([x, y, z]); return c; })()), { colors: { x: "#6a6a6a", y: "#b8b8b8", z: "#dcdcdc" }, label: "정육면체 18개로 만든 입체도형", pad: [8, 8, 8, 8], max: 200 });
  add(37, 103, "정육면체 18개로 만든 계단 모양의 부피", p("다음 그림은 크기가 같은 정육면체 18개로 만든 입체도형이다. 이 입체도형의 겉넓이가 192" + cm2 + "라면 부피는 몇 " + cm3 + "인가?") + fig37,
    "144 cm<sup>3</sup>",
    p("위, 아래에서 본 면이 각각 3×3=9(개), 앞뒤에서 본 면이 3×3=9(개)씩, 왼쪽·오른쪽에서 본 면이 1+2+3=6(개)씩이므로 겉면은 9×2+9×2+6×2=48(개)입니다.") + p("한 면의 넓이는 192÷48=4(" + cm2 + ")이므로 정육면체의 한 모서리는 2cm입니다. 부피는 2×2×2×18=144(" + cm3 + ")입니다."));

  const fig38 = vox(OBL(16), [0, 5], [0, 6.2], [0, 7], () => true, { colors: { x: "#d8d8d8", y: "#ececec", z: "#e0e0e0" }, label: "각 면의 넓이가 주어진 직육면체", pad: [14, 22, 14, 14], max: 200,
    extra: (S) => lab(S, [2.5, 0, 3.5], "42 cm²", 0, 4) + lab(S, [5, 3.1, 3.5], "35 cm²", 0, 0, { size: 11 }) + lab(S, [2.5, 3.1, 7], "30 cm²", 6, 4) });
  add(38, 103, "세 면의 넓이로 구하는 직육면체의 부피", p("각 면의 넓이가 다음과 같은 직육면체가 있다. 이 직육면체의 부피는 몇 " + cm3 + "인가?") + fig38, "210 cm<sup>3</sup>",
    p("가로, 세로, 높이를 곱한 값의 제곱은 세 면의 넓이의 곱과 같습니다. 30×42×35=44100이고 210×210=44100이므로 부피는 210" + cm3 + "입니다.") + p("확인: 세 모서리가 5cm, 6cm, 7cm이면 5×6=30, 6×7=42, 5×7=35이고 5×6×7=210(" + cm3 + ")입니다."));

  add(39, 103, "모든 모서리의 합과 부피로 구하는 겉넓이", p("가로, 세로, 높이가 각각 ㄱcm, ㄴcm, ㄷcm인 직육면체가 있다. 이 직육면체의 부피가 72" + cm3 + "이고 모든 모서리의 합이 52cm일 때, 겉넓이는 몇 " + cm2 + "인가? (단, ㄱ, ㄴ, ㄷ은 모두 자연수이다.)"), "108 cm<sup>2</sup>",
    p("모든 모서리의 합은 (ㄱ+ㄴ+ㄷ)×4=52이므로 ㄱ+ㄴ+ㄷ=13입니다. 곱이 72인 자연수 세 수 중 합이 13인 것은 3, 4, 6뿐입니다.") + p("겉넓이는 (3×4+4×6+3×6)×2=108(" + cm2 + ")입니다."));

  const fig40 = net([[0, 0, 3, 6], [3, 0, 9, 6], [12, 0, 3, 6], [12, 6, 3, 9], [15, 6, 6, 9], [21, 6, 3, 9]], { c: 14, pad: [14, 30, 22, 26], fill: "#9c9c9c", label: "입체도형의 전개도", max: 350, extra: (X, Y) => T(X(1.5), Y(0) - 6, "3 cm", "middle", 12) + T(X(0) - 6, Y(3) + 4, "6 cm", "end", 12) + T(X(12) - 6, Y(10.5) + 4, "9 cm", "end", 12) });
  add(40, 103, "전개도로 만든 입체도형의 겉넓이와 부피의 차", p("다음 전개도로 만들 수 있는 입체도형의 겉넓이를 □" + cm2 + ", 부피를 △" + cm3 + "라 할 때, □와 △의 차를 구하여라.") + fig40, "36",
    p("전개도로 만들 수 있는 입체도형은 세 모서리가 3cm, 6cm, 9cm인 직육면체입니다.") + p("겉넓이 □=(3×6+6×9+3×9)×2=198, 부피 △=3×6×9=162이므로 두 수의 차는 198−162=36입니다."));

  add(41, 104, "큰 정육면체 위에 작은 정육면체 4개를 쌓은 겉넓이의 차", p("한 모서리의 길이가 1cm인 작은 정육면체 27개로 큰 정육면체를 만들었다. 큰 정육면체 위에 한 모서리의 길이가 1cm인 작은 정육면체 4개를 더 쌓아 만든 입체도형 중에서 겉넓이가 가장 큰 것과 가장 작은 것의 차는 몇 " + cm2 + "인가?"), "8 cm<sup>2</sup>",
    p("큰 정육면체의 겉넓이는 3×3×6=54(" + cm2 + ")입니다.") + p("작은 정육면체를 서로 떨어지게 4개 쌓으면 하나마다 옆면 4개가 늘어나므로 54+4×4=70(" + cm2 + ")로 가장 큽니다.") + p("4개를 2×2로 붙여 쌓으면 옆면이 8개 늘어나므로 54+8=62(" + cm2 + ")로 가장 작습니다. 따라서 차는 70−62=8(" + cm2 + ")입니다."));

  const rect42 = (w, h, txt, fl, nm) => { const c = 11; return svg(w * c + 60, h * c + 52, nm, `<rect x="30" y="8" width="${w * c}" height="${h * c}" style="fill:${fl};stroke:#222;stroke-width:1.2px"/>` + T(30 + w * c + 8, 8 + h * c / 2 + 5, "10 cm", "start", 13) + T(30 + w * c / 2, 8 + h * c + 18, txt, "middle", 13) + T(30 + w * c / 2, 8 + h * c + 38, nm, "middle", 14), w * c + 60); };
  add(42, 104, "앞과 옆에서 본 그림으로 구하는 직육면체", p("다음은 어떤 직육면체를 앞과 옆에서 본 그림이다. 이 직육면체의 겉넓이와 부피를 각각 구하시오.") + wrapRow([rect42(6, 10, "6 cm", "#cfcfcf", "앞"), rect42(16, 10, "16 cm", "#6e6e6e", "옆")]),
    "겉넓이: 632 cm<sup>2</sup>, 부피: 960 cm<sup>3</sup>",
    p("앞에서 본 모양에서 가로 6cm, 높이 10cm이고, 옆에서 본 모양에서 세로 16cm입니다. 따라서 직육면체의 가로, 세로, 높이는 6cm, 16cm, 10cm입니다.") + p("겉넓이는 (6×16+16×10+6×10)×2=632(" + cm2 + "), 부피는 6×16×10=960(" + cm3 + ")입니다."));

  const pip = (S, x, z, ax) => { let b = ""; const pts = [[.3, .22], [.7, .22], [.3, .5], [.7, .5], [.3, .78], [.7, .78]]; pts.forEach(([u, v]) => { const q = S(x + u, 0, z + v); b += `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="1.5" style="fill:#222"/>`; }); return b; };
  const pyr43cells = []; [[0, 5], [1, 3], [2, 1]].forEach(([z, n]) => { for (let i = 0; i < n; i += 1) pyr43cells.push([z + i, 0, z]); });
  const fig43 = stack(OBL(22), unitCubes(pyr43cells), { colors: { x: "#9a9a9a", y: "#e4e4e4", z: "#f2f2f2" }, label: "주사위를 쌓는 규칙", pad: [8, 22, 8, 30], max: 230,
    extra: (S) => pyr43cells.map(([x, y, z]) => pip(S, x, z)).join("") + `<g style="stroke:#222;stroke-width:2.4px;stroke-linecap:round;stroke-dasharray:.1 6">${L(...S(2.5, 0, -0.3), ...S(2.5, 0, -1.7), "")}</g>` });
  add(43, 104, "주사위를 쌓은 층수", p("한 개의 부피가 125" + cm3 + "인 정육면체 모양의 주사위를 다음과 같은 규칙으로 쌓으려고 한다. 쌓은 입체도형의 겉넓이가 1950" + cm2 + "일 때 주사위를 몇 층으로 쌓은 것인지 구하여라.") + fig43, "5층",
    p("주사위의 한 모서리는 5cm이고 한 면의 넓이는 25" + cm2 + "입니다. 겉면의 수는 1950÷25=78(개)입니다.") + p("□층으로 쌓으면 앞과 뒤에서 본 면이 □×□개씩, 위와 아래에서 본 면이 (□×2−1)개씩, 양옆에서 본 면이 □개씩입니다. 5층이면 25×2+9×2+5×2=78(개)이므로 5층입니다."));

  const c44 = []; for (let x = 0; x < 5; x += 1) c44.push([x, 0, 0]); [1, 3].forEach(x => { c44.push([x, 1, 0], [x, -1, 0], [x, 0, 1], [x, 0, -1]); });
  const b44 = unitCubes(c44.map(([x, y, z]) => [x, y + 1, z + 1]));
  const fig44 = stack(OBL(17), b44, { colors: WHITE, label: "쌓기나무로 만든 입체", pad: [10, 12, 10, 10], max: 270 });
  add(44, 104, "쌓기나무 13개로 만든 입체의 부피", p("크기가 같은 정육면체 모양의 쌓기나무를 붙여서 다음 그림과 같은 입체를 만들었다. 이 입체의 겉넓이가 864" + cm2 + "일 때, 이 입체의 부피는 몇 " + cm3 + "인가?") + fig44, "832 cm<sup>3</sup>",
    p("쌓기나무는 모두 13개입니다. 가운데 한 줄 5개와 두 번째, 네 번째 쌓기나무의 위, 아래, 앞, 뒤에 하나씩 붙어 있습니다.") + p("위, 아래, 앞, 뒤, 양옆에서 본 면이 각각 9개씩이므로 겉면은 9×6=54(개)입니다. 한 면의 넓이는 864÷54=16(" + cm2 + ")이므로 한 모서리는 4cm입니다.") + p("따라서 부피는 4×4×4×13=832(" + cm3 + ")입니다."));

  add(45, 104, "부피가 같은 직육면체의 겉넓이의 차", p("가로, 세로, 높이가 모두 자연수이고 부피가 100" + cm2 + "인 직육면체를 만들려고 한다. 이때, 겉넓이가 가장 큰 것과 가장 작은 것의 겉넓이의 차를 구하여라."), "272 cm<sup>2</sup>",
    p("곱이 100인 자연수 세 수를 찾아 겉넓이를 구합니다.") + p("(1, 1, 100): 402, (1, 2, 50): 304, (1, 4, 25): 258, (1, 5, 20): 250, (1, 10, 10): 240, (2, 2, 25): 208, (2, 5, 10): 160, (4, 5, 5): 130(" + cm2 + ")입니다.") + p("가장 큰 것은 402" + cm2 + ", 가장 작은 것은 130" + cm2 + "이므로 차는 272" + cm2 + "입니다."));

  add(46, 104, "모서리의 합이 48cm인 직육면체의 겉넓이와 부피의 합", p("모든 모서리의 길이의 합이 48cm인 직육면체 중에서 겉넓이와 부피가 가장 큰 직육면체의 겉넓이와 부피를 각각 ㉮" + cm2 + "와 ㉯" + cm2 + "라고 할 때, ㉮+㉯는 얼마인지 구하여라. (단, 직육면체의 모서리의 길이는 자연수이다.)"), "160",
    p("가로, 세로, 높이의 합은 48÷4=12(cm)입니다. 합이 일정할 때 겉넓이와 부피는 세 길이가 같을 때 가장 크므로 정육면체인 4cm, 4cm, 4cm입니다.") + p("㉮=4×4×6=96, ㉯=4×4×4=64이므로 ㉮+㉯=160입니다."));

  add(47, 104, "큰 직육면체에서 서로 다른 직육면체 2개를 잘라 낸 입체도형", p("오른쪽 입체도형은 큰 직육면체에서 서로 다른 직육면체 모양 2개를 잘라 낸 것이다. 이 입체도형의 겉넓이가 1720" + cm2 + "일 때, 이 입체도형의 부피를 구하시오."), "3990 cm<sup>3</sup>",
    p("모서리 쪽에서 직육면체를 잘라 내어도 겉넓이는 처음 직육면체와 같습니다. 큰 직육면체의 가로, 세로, 높이를 16cm, 20cm, 15cm라 하면 겉넓이는 (16×20+20×15+16×15)×2=1720(" + cm2 + ")입니다.") + p("큰 직육면체의 부피는 16×20×15=4800(" + cm3 + ")이고, 잘라 낸 두 부분의 부피는 810" + cm3 + "이므로 입체도형의 부피는 4800−810=3990(" + cm3 + ")입니다."), { hold: HOLD_FIG });

  const fig48a = vox(OBL(24), [0, 2], [0, 3], [0, 4.2], () => true, { colors: { x: "#9a9a9a", y: "#e6e6e6", z: "#f4f4f4" }, label: "자르기 전 직육면체", pad: [24, 36, 8, 22], max: 100, hidden: [[[0, 3, 0], [2, 3, 0]], [[0, 0, 0], [0, 3, 0]], [[0, 3, 0], [0, 3, 4.2]]], extra: (S) => lab(S, [1, 0, 0], "2 cm", 0, 16) + lab(S, [2, 1.5, 0], "3 cm", 20, 14) });
  const piece48 = vox(OBL(24), [0, 2], [0, 3], [0, 1.4], () => true, { colors: { x: "#9a9a9a", y: "#e6e6e6", z: "#7e7e7e" }, label: "자른 직육면체", pad: [24, 36, 8, 22], max: 100, hidden: [[[0, 3, 0], [2, 3, 0]], [[0, 0, 0], [0, 3, 0]]], extra: (S) => lab(S, [1, 0, 0], "2 cm", 0, 16) + lab(S, [2, 1.5, 0], "3 cm", 20, 14) });
  add(48, 104, "세 조각으로 잘라 물감을 칠한 직육면체의 부피", p("다음과 같이 밑면의 가로가 2cm, 세로가 3cm인 직육면체를 2번 잘라서 모두 같은 크기의 직육면체 3개를 만들었다. 자른 입체도형의 옆면에는 모두 파란색 물감을 칠하고 밑면에는 모두 빨간색 물감을 칠하였더니 사용한 파란색과 빨간색 물감의 양이 같았다. 자르기 전 직육면체의 부피는 몇 " + cm3 + "인가? 단, 1" + cm2 + "에 사용한 물감의 양은 같다.") + `<div style="display:flex;justify-content:center;align-items:center;gap:4px"><div style="flex:0 1 110px">${fig48a}</div><div style="font-size:22px">⇨</div><div style="flex:0 1 105px">${piece48}</div><div style="flex:0 1 105px">${piece48}</div><div style="flex:0 1 105px">${piece48}</div></div>`, "21.6 cm<sup>3</sup>",
    p("자른 직육면체 3개의 밑면(위와 아래)은 모두 2×3×2×3=36(" + cm2 + ")이므로 빨간색을 칠한 넓이는 36" + cm2 + "입니다.") + p("자르기 전 직육면체의 높이를 □cm라 하면 옆면의 넓이는 처음과 같은 (2+3)×2×□=10×□이고, 자른 뒤에도 옆면의 합은 같습니다. 10×□=36에서 □=3.6(cm)입니다.") + p("따라서 부피는 2×3×3.6=21.6(" + cm3 + ")입니다."));

  // ===== 4. 부피의 활용 =====
  const WT = "fill:#b9b9b9;fill-opacity:.8;stroke:#555;stroke-width:.8px", WTOP = "fill:#d8d8d8;fill-opacity:.85;stroke:#555;stroke-width:.8px", WSIDE = "fill:#9c9c9c;fill-opacity:.85;stroke:#555;stroke-width:.8px";
  const water = (S, x0, x1, D, wl, side) => poly([S(x0, 0, wl), S(x1, 0, wl), S(x1, D, wl), S(x0, D, wl)], WTOP) + poly([S(x0, 0, 0), S(x1, 0, 0), S(x1, 0, wl), S(x0, 0, wl)], WT) + (side ? poly([S(x1, 0, 0), S(x1, D, 0), S(x1, D, wl), S(x1, 0, wl)], WSIDE) : "");
  const tk = (W, D, H, c, wl, ex, label, o) => tank(OBL(c), W, D, H, Object.assign({ label: label || "직육면체 모양의 물통", pad: [34, 52, 20, 18], max: Math.round(W * c + 100), extra: S => (wl > 0 ? water(S, 0, W, D, wl, true) : "") + ex(S) }, o || {}));
  const dlab = (S, W, D, H, tw, td, th) => lab(S, [W / 2, 0, 0], tw, 0, 16) + lab(S, [W, D / 2, 0], td, 26, 8) + lab(S, [W, D, H / 2], th, 30, 0);
  const stone = (S, x, y, z, r) => { const q = S(x, y, z); return `<ellipse cx="${f1(q[0])}" cy="${f1(q[1])}" rx="${r}" ry="${f1(r * .55)}" style="fill:#333;stroke:#111"/>`; };

  add(49, 105, "컵으로 부어 가득 채운 물통", side(p("지선이는 들이가 200mL인 컵에 물을 가득 채워 안치수가 오른쪽 그림과 같은 직육면체 모양의 통에 여러 번 부어 물을 가득 채웠다. 지선이는 컵으로 물을 몇 번 부었는가?"), tk(20, 20, 20, 4.2, 17, S => dlab(S, 20, 20, 20, "20 cm", "20 cm", "20 cm")), 250), "40번",
    p("통의 부피는 20×20×20=8000(" + cm3 + ")이고, 컵의 들이 200mL는 200" + cm3 + "입니다. 8000÷200=40이므로 컵으로 40번 부었습니다."));

  const fig50 = (() => {
    const P1 = [210, 455], P2 = [680, 60], P3 = [905, 92], P4 = [1240, 497], P5 = [770, 890], P6 = [545, 855], Pm = [1015, 462], C1 = [435, 492];
    const sk = "stroke:#222;stroke-width:15px;stroke-linejoin:round;fill:none", dk = "stroke:#222;stroke-width:11px;stroke-dasharray:40 26;fill:none", ar = "stroke:#555;stroke-width:7px;stroke-dasharray:18 20;fill:none";
    let b = poly([P1, P6, P5, P4, Pm], "fill:#c6c6c6;stroke:none") + poly([P1, C1, P4, Pm], "fill:#e4e4e4;stroke:none");
    b += poly([P2, P3, P4, Pm], sk);
    b += L(P1[0], P1[1], P2[0], P2[1], sk) + L(P1[0], P1[1], P6[0], P6[1], sk) + L(P6[0], P6[1], P5[0], P5[1], sk) + L(P5[0], P5[1], P4[0], P4[1], sk) + L(P2[0], P2[1], Pm[0], Pm[1], sk) + L(P6[0], P6[1], Pm[0], Pm[1], sk);
    b += L(P1[0] + 55, P1[1] + 10, P2[0] + 15, P2[1] + 25, dk) + L(C1[0], C1[1], P3[0] - 100, P3[1] + 110, dk) + L(P1[0] + 55, P1[1] + 10, C1[0], C1[1], dk) + L(C1[0], C1[1], P6[0] + 190, P6[1] - 5, dk);
    b += `<path d="M205 470 Q190 790 540 870" style="${ar}"/><path d="M1245 510 Q1260 860 775 905" style="${ar}"/><path d="M545 870 L555 930 M770 895 L740 950" style="${ar}"/>`;
    b += T(150, 700, "52 cm", "middle", 100) + T(1180, 840, "61 cm", "start", 100).replace('text-anchor="start"', 'text-anchor="middle"') + T(705, 1010, "32 cm", "middle", 100);
    return svg(1440, 1090, "기울인 그릇", b, 300);
  })();
  add(50, 105, "기울인 그릇에 남은 물의 양", side(p("두께가 1cm인 직육면체 모양의 그릇에 물을 가득 담고 오른쪽 그림과 같이 기울였더니 물이 처음의 1/2만 남았다. 그릇에 남아 있는 물의 양은 몇 L인가?"), fig50, 250), "45 L",
    p("그릇의 두께가 1cm이므로 안쪽의 가로는 32−2=30(cm), 세로는 52−2=50(cm), 높이는 61−1=60(cm)입니다. 그릇에 가득 담은 물은 30×50×60=90000(" + cm3 + ")입니다.") + p("처음의 1/2이 남았으므로 남은 물은 90000÷2=45000(" + cm3 + ")이고 1L=1000" + cm3 + "이므로 45L입니다."));

  const tap = (S) => { const q = S(60, 20, 80); return `<g style="fill:none;stroke:#333;stroke-width:2.2px;stroke-linecap:round;stroke-linejoin:round"><path d="M${f1(q[0] - 6)},${f1(q[1] - 28)} v14 h18 v6"/><path d="M${f1(q[0] - 14)},${f1(q[1] - 30)} h16"/></g>`; };
  add(51, 105, "수도꼭지로 욕조에 물 받기", side(p("안치수가 오른쪽 그림과 같은 직육면체 모양의 욕조에 물을 받으려고 한다. 수도꼭지에서 1분에 21L씩 물이 나올 때, 욕조에 물을 다 받으려면 몇 분이 걸리겠는가?"), tk(120, 50, 70, 1.55, 40, S => dlab(S, 120, 50, 70, "120 cm", "50 cm", "70 cm") + tap(S), "욕조", { pad: [30, 60, 50, 18], max: 330 }), 300), "20분",
    p("욕조의 부피는 120×50×70=420000(" + cm3 + ")=420L입니다. 1분에 21L씩 나오므로 420÷21=20(분)이 걸립니다."));

  add(52, 105, "3.84L의 물을 부었을 때 물의 높이", side(p("안치수가 오른쪽 그림과 같은 직육면체 모양의 그릇에 3.84L의 물을 부으면 물의 높이는 몇 cm가 되는가?"), tk(12, 16, 25, 5.4, 0, S => dlab(S, 12, 16, 25, "12 cm", "16 cm", "25 cm"), "그릇", { pad: [30, 56, 14, 18], max: 260 }), 250), "20 cm",
    p("3.84L=3840" + cm3 + "입니다. 그릇의 밑면은 12×16=192(" + cm2 + ")이므로 물의 높이는 3840÷192=20(cm)입니다."));

  const fig53 = (nm, W, D, wl) => tk(W, D, 12, 6, wl, S => lab(S, [W, D, 6], "12 cm", 30, 0) + lab(S, [W / 2, 0, 0], W + " cm", 0, 16) + lab(S, [W, D / 2, 0], D + " cm", 26, 8), "그릇 " + nm, { pad: [22, 50, 14, 18], max: Math.round(W * 6 + 80) });
  add(53, 105, "물의 높이의 차", p("안치수가 다음 그림과 같은 직육면체 모양의 그릇 가와 나에 각각 1.44L의 물을 부었다. 두 그릇의 물의 높이의 차를 구하여라.") + wrapRow([cap("가", fig53("가", 12, 12, 10)), cap("나", fig53("나", 16, 10, 9))]), "1 cm",
    p("1.44L=1440" + cm3 + "입니다. 가 그릇의 밑면은 12×12=144(" + cm2 + ")이므로 물의 높이는 1440÷144=10(cm)입니다.") + p("나 그릇의 밑면은 16×10=160(" + cm2 + ")이므로 물의 높이는 1440÷160=9(cm)입니다. 따라서 두 그릇의 물의 높이의 차는 1cm입니다."));

  const fig54a = tk(9, 9, 9, 6, 8.4, S => lab(S, [0, 0, 4.5], "9 cm", -22, 0) + lab(S, [4.5, 0, 0], "9 cm", 0, 16) + lab(S, [9, 4.5, 0], "9 cm", 26, 8), "가 그릇", { pad: [34, 44, 14, 18], max: 190 });
  const fig54b = tk(16, 6, 3, 6, 0, S => lab(S, [0, 0, 1.5], "3 cm", -22, 0) + lab(S, [8, 0, 0], "16 cm", 0, 16) + lab(S, [16, 3, 0], "6 cm", 26, 8), "나 그릇", { pad: [34, 44, 14, 18], max: 230 });
  add(54, 105, "넘치는 물의 양", p("안치수가 다음 그림과 같은 두 개의 그릇이 있다. 가 그릇에 가득 들어 있는 물을 나 그릇에 모두 부었을 때, 넘치는 물은 몇 mL인가?") + wrapRow([cap("가", fig54a), cap("나", fig54b)]), "441 mL",
    p("가 그릇의 물의 양은 9×9×9=729(" + cm3 + ")이고, 나 그릇의 들이는 16×6×3=288(" + cm3 + ")입니다.") + p("넘치는 물의 양은 729−288=441(" + cm3 + ")이고 1" + cm3 + "=1mL이므로 441mL입니다."));

  add(55, 105, "블록을 넣었을 때 넘치는 물의 양", side(p("안치수 오른쪽 그림과 같은 직육면체 모양의 그릇에 물이 13cm 높이만큼 들어 있다. 이 그릇에 한 모서리의 길이가 8cm인 정육면체 모양의 블록을 7개 넣으면 넘치는 물의 양은 몇 L인가?"), tk(18, 15, 20, 5.4, 13, S => lab(S, [0, 0, 6.5], "13 cm", -26, 0) + lab(S, [9, 0, 0], "18 cm", 0, 16) + lab(S, [18, 7.5, 0], "15 cm", 28, 10) + lab(S, [18, 15, 10], "20 cm", 30, 0), "그릇", { pad: [58, 56, 14, 18], max: 310 }), 290), "1.694 L",
    p("그릇의 들이는 18×15×20=5400(" + cm3 + ")이고 들어 있는 물은 18×15×13=3510(" + cm3 + ")이므로 물이 더 들어갈 수 있는 부분은 5400−3510=1890(" + cm3 + ")입니다.") + p("블록 7개의 부피는 8×8×8×7=3584(" + cm3 + ")이므로 넘치는 물은 3584−1890=1694(" + cm3 + ")=1.694L입니다."));

  const fig56 = tank(OBL(7.6), 25, 10, 10, { pad: [40, 60, 30, 16], max: 330, label: "가운데를 막은 그릇",
    extra: (S) => poly([S(10, 0, 0), S(10, 10, 0), S(10, 10, 10), S(10, 0, 10)], "fill:#fff;fill-opacity:.5;stroke:#222;stroke-width:1.2px") + water(S, 0, 10, 10, 5, false) + water(S, 10, 25, 10, 2.5, true)
      + lab(S, [5, 10, 10], "10 cm", 6, -12) + lab(S, [17.5, 10, 10], "15 cm", 8, -12) + lab(S, [0, 0, 5], "10 cm", -26, -22) + lab(S, [0, 0, 2.5], "5 cm", -22, 6) + lab(S, [25, 5, 1.25], "2.5 cm", 26, 4) + lab(S, [5, 4, 10], "㉮", 0, 0) + lab(S, [17.5, 4, 10], "㉯", 0, 0) });
  add(56, 105, "칸막이를 없앴을 때 물의 높이", p("다음 그림과 같이 생긴 그릇의 가운데를 막고 ㉮, ㉯에 각각의 물을 담았더니, ㉮에 있는 물의 높이는 5cm, ㉯에 있는 물의 높이는 2.5cm가 되었다. 가운데 칸막이를 없애면 물의 높이는 몇 cm가 되는가? (단, 칸막이의 두께는 생각하지 않는다.)") + fig56, "3.5 cm",
    p("㉮의 물의 부피는 10×10×5=500(" + cm3 + "), ㉯의 물의 부피는 15×10×2.5=375(" + cm3 + ")이므로 물은 모두 875" + cm3 + "입니다.") + p("칸막이를 없앤 그릇의 밑면은 (10+15)×10=250(" + cm2 + ")이므로 물의 높이는 875÷250=3.5(cm)입니다."));

  add(57, 106, "돌을 넣었을 때 물의 높이", side(p("오른쪽과 같은 직육면체 모양의 수조에 물이 5cm 높이만큼 들어 있다. 이 수조에 부피가 480" + cm3 + "인 돌을 완전히 잠기도록 넣었을 때 물의 높이는 몇 cm가 되는가?"), tk(20, 12, 10, 4.6, 5, S => lab(S, [20, 12, 2.5], "5 cm", 28, -8) + lab(S, [20, 6, 0], "12 cm", 30, 16) + lab(S, [10, 0, 0], "20 cm", 0, 16) + stone(S, 14, 3, 18, 14) + L(...S(11, 3, 16), ...S(5, 3, 11), "stroke:#111;stroke-width:2px"), "수조", { pad: [18, 56, 40, 18], max: 300 }), 290), "7 cm",
    p("돌을 넣으면 늘어난 물의 부피는 돌의 부피 480" + cm3 + "와 같습니다. 수조의 밑면은 20×12=240(" + cm2 + ")이므로 물의 높이는 480÷240=2(cm) 높아집니다.") + p("따라서 물의 높이는 5+2=7(cm)입니다."));

  add(58, 106, "물통에서 돌을 꺼냈을 때 돌의 부피", side(p("오른쪽과 같은 직육면체 모양의 물통에 완전히 잠겨 있던 돌을 꺼냈더니 물의 높이가 14cm가 되었다. 돌의 부피는 몇 " + cm3 + "인가?"), tk(9, 9, 24, 4.6, 18, S => lab(S, [9, 9, 9], "18 cm", 30, 0) + lab(S, [9, 4.5, 0], "9 cm", 28, 12) + lab(S, [4.5, 0, 0], "9 cm", 0, 16) + stone(S, 4, 1.5, 1.1, 11), "물통", { pad: [14, 56, 12, 20], max: 200 }), 190), "324 cm<sup>3</sup>",
    p("돌을 꺼내면 물의 높이가 18−14=4(cm) 낮아집니다. 줄어든 물의 부피가 돌의 부피이므로 9×9×4=324(" + cm3 + ")입니다."));

  const fig59 = solid(OBL(8.4), [[0, 0, 0, 22, 22, 21]], [[1, 1, 1, 21, 21, 21]], { colors: { x: "#8c8c8c", y: "#bdbdbd", z: "#e4e4e4" }, label: "두께가 일정한 그릇", pad: [14, 26, 14, 18], max: 250 });
  add(59, 106, "그릇의 두께", side(p("오른쪽 그림과 같이 직육면체 안을 정육면체 모양으로 파내서 두께가 일정한 그릇을 만들었다. 이 그릇에 물을 가득 채웠더니 부은 물의 양이 8L이었다. 그릇만의 부피가 2164" + cm3 + "일 때, 그릇의 두께는 몇 cm인가? (단, 그릇의 두께는 자연수이다.)"), fig59, 250), "1 cm",
    p("물의 양이 8L=8000" + cm3 + "이므로 안쪽의 정육면체 모양의 한 모서리는 20cm입니다. 그릇 전체의 부피는 8000+2164=10164(" + cm3 + ")입니다.") + p("두께를 □cm라 하면 직육면체의 가로와 세로는 20+□×2, 높이는 20+□입니다. □=1이면 22×22×21=10164가 되어 맞습니다. 따라서 그릇의 두께는 1cm입니다."));

  add(60, 106, "나머지 부분을 채우는 데 걸리는 시간", side(p("안치수가 오른쪽 그림과 같은 직육면체 모양의 빈 수조가 있다. 이 수조에 1초에 20mL씩 물이 나오는 수도꼭지를 틀어서 12초 동안 물을 받았더니 물의 높이가 6cm가 되었다. 수도꼭지를 틀어서 수조에 물을 가득 채울 때 나머지 부분을 채우는 데 걸리는 시간은 몇 초인가?"), tk(10, 4, 13, 7, 6, S => lab(S, [0, 0, 6.5], "13 cm", -26, 0) + lab(S, [10, 2, 3], "6 cm", 30, 0) + lab(S, [10, 2, 0], "4 cm", 22, 14), "수조", { pad: [58, 50, 14, 18], max: 260 }), 270), "14초",
    p("12초 동안 받은 물의 양은 20×12=240(mL)=240" + cm3 + "이고 물의 높이가 6cm이므로 수조의 밑면은 240÷6=40(" + cm2 + ")입니다.") + p("나머지 부분의 높이는 13−6=7(cm)이므로 부피는 40×7=280(" + cm3 + ")이고 걸리는 시간은 280÷20=14(초)입니다."));

  const fig61 = (() => {
    const s = 11, dir = [-Math.cos(0.55), -Math.sin(0.55)], wall = [Math.sin(0.55), -Math.cos(0.55)];
    const bottomR = [240, 215], bl = [bottomR[0] + dir[0] * 10 * s, bottomR[1] + dir[1] * 10 * s];
    const tr = [bottomR[0] + wall[0] * 7 * s, bottomR[1] + wall[1] * 7 * s], tl = [bl[0] + wall[0] * 7 * s, bl[1] + wall[1] * 7 * s];
    const lev = tr[1], t = (lev - bl[1]) / (tl[1] - bl[1]), A = [bl[0] + t * (tl[0] - bl[0]), lev];
    const b = poly([bl, bottomR, tr, A], "fill:#c6c6c6;fill-opacity:.85;stroke:none") + poly([bl, bottomR, tr, tl], "fill:none;stroke:#222;stroke-width:1.4px") + L(A[0] - 6, lev, tr[0] + 4, lev, "stroke:#555;stroke-width:1px;stroke-dasharray:3 2.5") + L(30, bottomR[1], 330, bottomR[1], "stroke:#222;stroke-width:1.2px")
      + T(A[0] - 12, A[1] - 4, "A", "middle", 13) + T(bl[0] - 12, bl[1] + 10, "B", "middle", 13) + T((tl[0] + tr[0]) / 2 + 20, (tl[1] + tr[1]) / 2 - 8, "10cm", "start", 12) + T(tr[0] + 10, (tr[1] + bottomR[1]) / 2 + 4, "7cm", "start", 12);
    return svg(360, 240, "기울인 수조", b, 300);
  })();
  add(61, 106, "기울인 수조에서 선분 AB의 길이", side(p("가로, 세로, 높이가 각각 10cm, 6cm, 7cm인 직육면체의 수조가 있다. 이 수조에 깊이 5cm까지 물을 넣은 후 오른쪽 그림처럼 기울였더니 75mL의 물이 쏟아졌다. 그림에서 선분 AB의 길이를 구하여라."), fig61, 300), "0.5 cm",
    p("처음 물의 양은 10×6×5=300(" + cm3 + ")이고 75mL가 쏟아졌으므로 남은 물은 225" + cm3 + "입니다.") + p("옆에서 본 물의 단면은 변 AB, 바닥 10cm, 오른쪽 변 7cm인 사다리꼴이고 세로가 6cm이므로 단면의 넓이는 225÷6=37.5(" + cm2 + ")입니다. 사다리꼴의 넓이에서 (AB+7)×10÷2=37.5이므로 AB+7=7.5, AB=0.5(cm)입니다."));

  const fig62a = tk(8, 9, 10, 6, 7, S => lab(S, [8, 9, 5], "10 cm", 30, 0) + lab(S, [8, 4.5, 0], "9 cm", 28, 12) + lab(S, [4, 0, 0], "8 cm", 0, 16) + lab(S, [0, 0, 3.5], "7 cm", -26, 0), "물통 가", { pad: [36, 52, 14, 18], max: 210 });
  const fig62b = solid(OBL(6), [[0, 0, 0, 4, 4, 15]], [], { colors: { x: "#9a9a9a", y: "#fff", z: "#fff" }, label: "직육면체 나", pad: [14, 44, 14, 18], max: 120, extra: (S) => lab(S, [4, 2, 7.5], "15 cm", 32, 0) + lab(S, [4, 2, 0], "4 cm", 22, 12) + lab(S, [2, 0, 0], "4 cm", 0, 16) });
  add(62, 106, "직육면체를 세웠을 때 물의 높이", p("안치수가 다음 그림과 같은 직육면체 모양의 물통 가에 높이 7cm까지 물이 들어 있다. 이 물통 가에 나의 직육면체를 밑면에 수직으로 세우면 물통 가의 물의 높이는 몇 cm가 되겠는가?") + wrapRow([cap("가", fig62a), cap("나", fig62b)]), "9 cm",
    p("물통 가의 밑면은 8×9=72(" + cm2 + ")이므로 물의 부피는 72×7=504(" + cm3 + ")입니다.") + p("나를 세우면 물이 있는 곳의 밑면은 72−4×4=56(" + cm2 + ")이 됩니다. 물의 높이는 504÷56=9(cm)이고 나의 높이 15cm보다 낮으므로 알맞습니다."));

  const stick = (S) => { const f = (x, y, z) => S(x, y, z); return poly([f(3, 3, 0), f(7, 3, 0), f(7, 3, 20), f(3, 3, 20)], "fill:#fff;fill-opacity:.55;stroke:#222;stroke-width:1.1px") + poly([f(7, 3, 0), f(7, 7, 0), f(7, 7, 20), f(7, 3, 20)], "fill:#fff;fill-opacity:.4;stroke:#222;stroke-width:1.1px") + poly([f(3, 3, 20), f(7, 3, 20), f(7, 7, 20), f(3, 7, 20)], "fill:#fff;fill-opacity:.7;stroke:#222;stroke-width:1.1px"); };
  add(63, 106, "나무 막대를 빼냈을 때 물의 높이", side(p("오른쪽 그림과 같이 밑면의 모양이 정사각형인 수조에 물을 넣은 후 밑면의 모양이 정사각형인 나무막대를 수조의 바닥까지 넣었더니 물의 높이가 6cm이었다. 이 나무막대를 빼내면 물의 높이는 얼마나 되는가?"), tk(10, 10, 8, 6, 6, S => lab(S, [0, 0, 4], "8 cm", -26, 0) + lab(S, [10, 5, 3], "6 cm", 30, 0) + lab(S, [10, 5, 0], "10 cm", 26, 14) + lab(S, [5, 0, 0], "10 cm", 0, 16) + stick(S) + lab(S, [5, 7, 20], "4 cm", 0, -14) + lab(S, [3, 5, 20], "4 cm", -26, 4), "수조와 나무막대", { pad: [40, 56, 70, 18], max: 300 }), 300), "5.04 cm",
    p("수조의 밑면은 10×10=100(" + cm2 + ")이고, 나무막대의 밑면은 4×4=16(" + cm2 + ")입니다. 막대를 넣었을 때 물이 있는 곳의 밑면은 100−16=84(" + cm2 + ")이므로 물의 부피는 84×6=504(" + cm3 + ")입니다.") + p("막대를 빼내면 물은 밑면이 100" + cm2 + "인 곳에 있으므로 물의 높이는 504÷100=5.04(cm)입니다."));

  const fig64 = tank(OBL(3.3), 70, 50, 35, { pad: [50, 70, 30, 16], max: 420, label: "칸막이를 설치한 물통",
    extra: (S) => poly([S(40, 0, 0), S(40, 50, 0), S(40, 50, 35), S(40, 0, 35)], "fill:#fff;fill-opacity:.45;stroke:#222;stroke-width:1.2px") + water(S, 0, 40, 50, 32, false) + water(S, 40, 70, 50, 3, true) + stone(S, 18, 2, 4, 13)
      + lab(S, [0, 0, 17.5], "35 cm", -28, 0) + lab(S, [20, 0, 0], "40 cm", 0, 16) + lab(S, [55, 0, 0], "30 cm", 0, 16) + lab(S, [70, 25, 0], "50 cm", 30, 12) + lab(S, [70, 50, 3], "3 cm", 24, -6) + lab(S, [40, 50, 32], "32 cm", 44, -26) + lab(S, [8, 2, 20], "㉮", 0, 0) + lab(S, [30, 50, 28], "㉯", 0, 0) });
  add(64, 106, "칸막이로 나눈 물통에 돌을 넣었을 때 돌의 부피", p("안치수가 오른쪽 그림과 같은 물통이 있다. 물통 안에 높이 35cm짜리 칸막이를 설치하여 가, 나 두 부분으로 나누었다. 가 부분에 32cm까지 물을 넣은 후 그 안에 돌을 한 개 넣었더니 물이 넘쳐 그림과 같이 되었다. 돌의 부피를 구하여라. (단, 칸막이의 두께는 생각하지 않는다.)") + fig64, "10500 cm<sup>3</sup>",
    p("가 부분의 밑면은 40×50=2000(" + cm2 + ")이고 물의 높이가 32cm에서 칸막이의 높이 35cm가 될 때까지 늘어난 부피는 2000×3=6000(" + cm3 + ")입니다.") + p("나 부분에 넘어간 물은 30×50×3=4500(" + cm3 + ")입니다. 돌의 부피는 늘어난 부분과 넘친 부분의 합이므로 6000+4500=10500(" + cm3 + ")입니다."));
})(typeof window !== "undefined" ? window : globalThis);
