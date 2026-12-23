// 2026-12-20: 일품 4-2 · 6단원 확인학습 — PDF 170~179쪽(인쇄 181~190쪽) 확인학습 1~75번. 묶음 pr6.
// 키: 4-2i-u6-p{교재 PDF 쪽}-practice-{번호}. 정답은 채점본(key.pdf, PDF 쪽 + 2)의 손글씨와 직접 푼 값을 대조했다.
// 2026-12-20: 일품 4-2 확인학습 묶음 pr6 — 조각 A: 확인학습 1~16번 (PDF 170·171쪽, 인쇄 181·182쪽)
(() => {
  "use strict";
  const R = window.HSE_ILPUM42 = window.HSE_ILPUM42 || {};
  const INK = "#222";
  const rad = d => d * Math.PI / 180;
  const nrm = d => ((d % 360) + 360) % 360;
  const fm = v => String(Math.round(v * 10) / 10);
  const pol = (c, r, deg) => [c[0] + r * Math.cos(rad(deg)), c[1] - r * Math.sin(rad(deg))];
  const dirOf = (a, b) => Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180 / Math.PI;
  const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  const isect = (p1, p2, p3, p4) => {
    const d = (p2[0] - p1[0]) * (p4[1] - p3[1]) - (p2[1] - p1[1]) * (p4[0] - p3[0]);
    const t = ((p3[0] - p1[0]) * (p4[1] - p3[1]) - (p3[1] - p1[1]) * (p4[0] - p3[0])) / d;
    return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
  };
  // 한 점 v 에서 p, q 방향 두 반직선 사이의 작은 각: [from, to] (반시계)
  const wedge = (v, p, q) => {
    const a = nrm(dirOf(v, p)), b = nrm(dirOf(v, q));
    return nrm(b - a) <= 180 ? [a, b] : [b, a];
  };
  // 변 A→B 위에 정n각형을 쌓는다. side=+1 이면 A→B 로 갈 때 화면에서 왼쪽, -1 이면 오른쪽. 꼭짓점 순서: A, B, …
  const onEdge = (A, B, n, side) => {
    const s = dist(A, B), ap = s / (2 * Math.tan(Math.PI / n)), Rr = s / (2 * Math.sin(Math.PI / n));
    const d = [(B[0] - A[0]) / s, (B[1] - A[1]) / s];
    const nv = side > 0 ? [d[1], -d[0]] : [-d[1], d[0]];
    const m = mid(A, B), C = [m[0] + nv[0] * ap, m[1] + nv[1] * ap];
    const a0 = Math.atan2(A[1] - C[1], A[0] - C[0]), a1 = Math.atan2(B[1] - C[1], B[0] - C[0]);
    let st = a1 - a0; st = Math.atan2(Math.sin(st), Math.cos(st));
    return Array.from({ length: n }, (_, k) => [C[0] + Rr * Math.cos(a0 + k * st), C[1] + Rr * Math.sin(a0 + k * st)]);
  };
  // 중심 c, 외접원 반지름 r 인 정n각형. 꼭짓점은 start 도에서 시작해 시계 방향(화면)으로.
  const regular = (c, r, n, start) => Array.from({ length: n }, (_, k) => pol(c, r, start - k * 360 / n));
  const bbox = (pts, m) => {
    const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]);
    const x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
    return [x0, y0, Math.max(...xs) + m - x0, Math.max(...ys) + m - y0];
  };

  // ---------- 각 표시 (figure-kit.js 의 angleMark 와 같은 규칙: 꼭짓점 중심, 두 변 위, 반시계 from→to) ----------
  const tsize = (label, font) => {
    let width = 0;
    for (const ch of String(label)) width += /[0-9]/.test(ch) ? 0.56 : ch === "°" ? 0.42 : /[A-Za-z]/.test(ch) ? 0.58 : /[.,·×+\-−=]/.test(ch) ? 0.5 : 1;
    return { w: width * font, h: font * 0.86 };
  };
  const ktext = (x, y, label, font = 11, id = "") => `<text x="${fm(x)}" y="${fm(y + font * 0.36)}" text-anchor="middle" font-size="${font}" font-weight="400" fill="${INK}" stroke="none"${id ? ` data-angle-label="${id}"` : ""}>${label}</text>`;
  const arcD = (v, r, from, to) => {
    const span = nrm(to - from) || 360, a = pol(v, r, from), b = pol(v, r, from + span);
    return `M${fm(a[0])} ${fm(a[1])}A${fm(r)} ${fm(r)} 0 ${span > 180 ? 1 : 0} 0 ${fm(b[0])} ${fm(b[1])}`;
  };
  const fitDist = (size, from, to, pad) => {
    const span = nrm(to - from) || 360, half = span / 2;
    if (half >= 90) return 0;
    const need = [from, from + span].map(d => (size.w / 2) * Math.abs(Math.sin(rad(d))) + (size.h / 2) * Math.abs(Math.cos(rad(d))) + pad);
    return Math.max(...need) / Math.sin(rad(half));
  };
  const angleMark = ({ v, from, to, label = "", font = 11, r = null, labelAt = null, leader = false, minR = 13, gap = 2.5, pad = 2, width = 0.9 }) => {
    const span = nrm(to - from) || 360, size = tsize(label, font), midDeg = from + span / 2;
    const dir = [Math.cos(rad(midDeg)), -Math.sin(rad(midDeg))];
    const ext = (size.w / 2) * Math.abs(dir[0]) + (size.h / 2) * Math.abs(dir[1]);
    const fit = label ? fitDist(size, from, from + span, pad) : 0;
    let radius = r, distance = 0;
    if (!label || labelAt) radius = radius ?? 16;
    else { const base = radius ?? Math.max(minR, 16); distance = Math.max(base + gap + ext, fit); radius = radius ?? Math.max(base, distance - ext - gap); }
    const id = [v[0], v[1], nrm(from), nrm(from) + span].map(fm).join("_");
    const spec = `{"id":"${id}","vx":${fm(v[0])},"vy":${fm(v[1])},"from":${fm(nrm(from))},"to":${fm(nrm(from) + span)}${labelAt ? ',"out":true' : ""}}`;
    let out = `<path d="${arcD(v, radius, from, from + span)}" fill="none" stroke="${INK}" stroke-width="${width}" stroke-linecap="round" data-angle='${spec}'/>`;
    if (label) {
      const at = labelAt || [v[0] + distance * dir[0], v[1] + distance * dir[1]];
      if (labelAt && leader) {
        const st = pol(v, radius + 1.5, from + span / 2), dx = st[0] - at[0], dy = st[1] - at[1], len = Math.hypot(dx, dy) || 1;
        const reach = Math.min(size.w / 2 / (Math.abs(dx) / len || 1e-9), size.h / 2 / (Math.abs(dy) / len || 1e-9)) + 1.5;
        if (len > reach + 3) out += `<path d="M${fm(at[0] + dx / len * reach)} ${fm(at[1] + dy / len * reach)}L${fm(st[0])} ${fm(st[1])}" fill="none" stroke="${INK}" stroke-width=".7" stroke-linecap="round"/>`;
      }
      out += ktext(at[0], at[1], label, font, id);
    }
    return out;
  };
  const rightMark = (v, a, b, size = 8) => {
    const p1 = pol(v, size, a), p3 = pol(v, size, b), p2 = [p1[0] + p3[0] - v[0], p1[1] + p3[1] - v[1]];
    return `<path d="M${fm(p1[0])} ${fm(p1[1])}L${fm(p2[0])} ${fm(p2[1])}L${fm(p3[0])} ${fm(p3[1])}" fill="none" stroke="${INK}" stroke-width=".9" stroke-linejoin="miter"/>`;
  };

  // ---------- 그림 도우미 ----------
  const p = s => `<p>${s}</p>`;
  const sv = (vb, max, label, body) => `<svg viewBox="${Array.isArray(vb) ? vb.map(fm).join(" ") : vb}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const P = a => a.map(q => fm(q[0]) + "," + fm(q[1])).join(" ");
  const pg = (a, w = 1.4) => `<polygon points="${P(a)}" stroke="#222" stroke-width="${w}" fill="none"/>`;
  const pl = (a, w = 1.4, dash = "") => `<polyline points="${P(a)}" stroke="#222" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const ln = (a, b, w = 1.4, dash = "") => `<line x1="${fm(a[0])}" y1="${fm(a[1])}" x2="${fm(b[0])}" y2="${fm(b[1])}" stroke="#222" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const tx = (x, y, s, fs = 14) => `<text x="${fm(x)}" y="${fm(y + fs * 0.36)}" font-size="${fs}" text-anchor="middle" fill="#111" stroke="none" font-weight="400">${s}</text>`;
  const lab = (q, deg, s, off = 12, fs = 14) => { const a = pol(q, off, deg); return tx(a[0], a[1], s, fs); };
  const dot = (q, r = 2.2) => `<circle cx="${fm(q[0])}" cy="${fm(q[1])}" r="${r}" fill="#222" stroke="none"/>`;
  // 길이 표시용 점선 호: A, B 사이를 center 반대 쪽(또는 off 부호 방향)으로 부풀린다.
  const dashArc = (A, B, off) => {
    const m = mid(A, B), d = [B[0] - A[0], B[1] - A[1]], l = Math.hypot(d[0], d[1]);
    const nv = [d[1] / l, -d[0] / l], c = [m[0] + nv[0] * off * 2, m[1] + nv[1] * off * 2];
    return `<path d="M${fm(A[0])} ${fm(A[1])}Q${fm(c[0])} ${fm(c[1])} ${fm(B[0])} ${fm(B[1])}" stroke="#222" stroke-width=".9" stroke-dasharray="3 2.5" fill="none"/>`;
  };
  // 쌓은 정다각형들의 바깥 둘레(한 번만 나오는 변)
  const outlineEdges = polys => {
    const key = (a, b) => [a, b].map(q => fm(q[0]) + "_" + fm(q[1])).sort().join("|");
    const count = new Map(), edges = [];
    for (const poly of polys) for (let i = 0; i < poly.length; i += 1) {
      const a = poly[i], b = poly[(i + 1) % poly.length], k = key(a, b);
      count.set(k, (count.get(k) || 0) + 1); edges.push([a, b, k]);
    }
    return edges.filter(e => count.get(e[2]) === 1);
  };


  // ---------- 확인학습 (PDF 170·171쪽, 인쇄 181·182쪽) · 6단원 다각형 ----------
  const G = "확인학습";
  const put = (pdfPage, no, name, prompt, answer, solution, extra) => {
    R[`4-2i-u6-p${pdfPage}-practice-${no}`] = Object.assign({ unit: 6, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${no}`, section: "practice", group: G, name, prompt, answer, solution }, extra || {});
  };
  const fig = (pts, max, label, body, m = 22) => sv(bbox(pts, m), max, label, body);
  const cx = (c, r, n, start) => regular(c, r, n, start);
  const cenOf = pts => [pts.reduce((a, q) => a + q[0], 0) / pts.length, pts.reduce((a, q) => a + q[1], 0) / pts.length];

  // 1. 정육각형과 정사각형을 한 변을 맞닿게 붙인 그림
  const F1 = (() => {
    const T = [131, 65], U = [122.5, 117.5];
    const hex = onEdge(T, U, 6, -1), sq = onEdge(T, U, 4, 1);
    const body = pg(hex) + pg(sq) + angleMark({ v: U, from: dirOf(U, hex[2]), to: dirOf(U, sq[2]), label: "㉠", font: 13, r: 12, labelAt: [U[0], U[1] + 26] });
    return fig([...hex, ...sq, [U[0], U[1] + 40]], 250, "정육각형과 정사각형을 한 변을 맞닿게 붙인 도형", body);
  })();
  put(170, 1, "정육각형과 정사각형을 한 변을 맞닿게 붙인 그림에서 ㉠의 크기",
    p("다음 그림은 정육각형과 정사각형의 한 변을 맞닿게 하여 그린 것입니다. ㉠의 크기를 구하세요.") + F1,
    "150°",
    p("정육각형의 한 내각은 120°이고, 정사각형의 한 내각은 90°입니다.") +
    p("두 도형이 맞닿은 꼭짓점에 모인 각의 합은 360°이므로 ㉠ = 360° − 120° − 90° = 150°입니다."));

  // 2. 정다각형의 일부 + 직선, 40°
  const F2 = (() => {
    const s = 60, L = [-s / 2, 0], Rr = [s / 2, 0];
    const r1 = pol(Rr, s, 40), r2 = pol(r1, s, 80), l1 = pol(L, s, 140), l2 = pol(l1, s, 100);
    const body = ln([-92, 0], L, 1.2) + ln(Rr, [92, 0], 1.2) + ln(L, Rr, 1.2, "2 3") +
      pl([l2, l1, L], 1.4) + pl([Rr, r1, r2], 1.4) +
      ln(L, [L[0] + 6, 14], 1, "2 2") + ln(Rr, [Rr[0] - 6, 14], 1, "2 2") + tx(0, 19, "4 cm", 13) +
      angleMark({ v: Rr, from: 0, to: 40, label: "40°", font: 12, r: 18, labelAt: [Rr[0] + 44, Rr[1] - 8] });
    return fig([l2, r2, [-92, 0], [92, 0], [0, 32]], 260, "정다각형의 일부와 직선이 만나서 이루는 각", body, 8);
  })();
  put(170, 2, "한 변이 4cm인 정다각형의 일부와 직선이 이루는 40°에서 모든 변의 길이의 합",
    p("한 변의 길이가 4cm인 어떤 정다각형의 일부와 직선이 만나서 이루는 각도를 나타낸 것입니다. 이 정다각형의 모든 변의 길이의 합은 몇 cm인가요?") + F2,
    "36cm",
    p("직선 위에 놓인 변의 양 끝에서 이웃한 변이 직선과 이루는 40°는 정다각형의 한 외각의 크기입니다.") +
    p("정다각형의 외각의 합은 360°이므로 변의 수는 360° ÷ 40° = 9(개)입니다. 정구각형입니다.") +
    p("모든 변의 길이의 합은 4 × 9 = 36(cm)입니다."));

  // 3. 정오각형의 대각선과 각 ㄱㄴㅂ, 각 ㄷㅂㄹ
  const F3 = (() => {
    const c = [110, 112], r = 80, v = cx(c, r, 5, 90); // ㄱ ㅁ ㄹ ㄷ ㄴ
    const [g, m, h, d, n] = v, b = isect(g, h, d, m);
    const w1 = wedge(n, g, b), w2 = wedge(b, d, h);
    const body = pg(v) + ln(g, d) + ln(g, h) + ln(d, m) + ln(n, b) +
      angleMark({ v: n, from: w1[0], to: w1[1], r: 22 }) + angleMark({ v: b, from: w2[0], to: w2[1], r: 17 }) +
      lab(g, 90, "ㄱ", 12) + lab(n, 180, "ㄴ", 13) + lab(m, 0, "ㅁ", 13) + lab(d, 230, "ㄷ", 12) + lab(h, 310, "ㄹ", 12) + tx(b[0] - 14, b[1] - 3, "ㅂ", 13);
    return fig([...v, [c[0] - r - 14, c[1]], [c[0] + r + 14, c[1]]], 250, "정오각형과 대각선", body, 16);
  })();
  put(170, 3, "정오각형의 대각선이 만나서 생긴 각 ㄱㄴㅂ과 각 ㄷㅂㄹ의 크기의 차",
    p("다음 정오각형에서 각 ㄱㄴㅂ과 각 ㄷㅂㄹ의 크기의 차를 구하세요.") + F3,
    "18°",
    p("정오각형의 한 내각은 108°입니다. 삼각형 ㄷㄹㅁ은 이등변삼각형이므로 각 ㄹㄷㅁ = (180° − 108°) ÷ 2 = 36°이고, 같은 방법으로 각 ㅁㄹㄱ = 36°이므로 각 ㄱㄹㄷ = 108° − 36° = 72°입니다.") +
    p("삼각형 ㄷㅂㄹ에서 각 ㄷㅂㄹ = 180° − 36° − 72° = 72°입니다.") +
    p("선분 ㄴㅂ은 정오각형의 대칭축이므로 각 ㄱㄴㄷ을 똑같이 둘로 나눕니다. 따라서 각 ㄱㄴㅂ = 108° ÷ 2 = 54°입니다.") +
    p("두 각의 크기의 차는 72° − 54° = 18°입니다."));

  // 4. 정사각형(10cm)과 정오각형
  const F4 = (() => {
    const sq = [[10, 10], [90, 10], [90, 90], [10, 90]];
    const pen = onEdge([144, 90], [208, 90], 5, 1);
    const body = pg(sq) + pg(pen) + dashArc(sq[1], sq[2], 8) + tx(122, 50, "10 cm", 13);
    return fig([...sq, ...pen, [126, 50], [240, 50]], 300, "한 변이 10cm인 정사각형과 정오각형", body, 12);
  })();
  put(170, 4, "모든 변의 길이의 합이 같은 정사각형(한 변 10cm)과 정오각형에서 정오각형의 한 변",
    p("다음 정사각형과 정오각형은 모든 변의 길이의 합이 같습니다. 정오각형의 한 변은 몇 cm인가요?") + F4,
    "8cm",
    p("정사각형의 모든 변의 길이의 합은 10 × 4 = 40(cm)입니다.") +
    p("정오각형의 모든 변의 길이의 합도 40cm이고 변이 5개이므로, 한 변은 40 ÷ 5 = 8(cm)입니다."));

  // 5. 정삼각형(14cm)과 정육각형
  const F5 = (() => {
    const s = 100, tri = [[10, 100], [10 + s, 100], [10 + s / 2, 100 - s * Math.sqrt(3) / 2]];
    const hx = cx([200, 57], 50, 6, 0);
    const body = pg(tri) + pg(hx) + dashArc(tri[0], tri[1], -8) + tx(60, 118, "14 cm", 13);
    return fig([...tri, ...hx, [60, 126]], 320, "정삼각형과 정육각형", body, 12);
  })();
  put(170, 5, "모든 변의 길이의 합이 같은 정삼각형(한 변 14cm)과 정육각형에서 정육각형의 한 변",
    p("다음 정삼각형과 정육각형은 모든 변의 길이의 합이 같습니다. 정육각형의 한 변은 몇 cm인가요?") + F5,
    "7cm",
    p("정삼각형의 모든 변의 길이의 합은 14 × 3 = 42(cm)입니다.") +
    p("정육각형의 모든 변의 길이의 합도 42cm이고 변이 6개이므로, 한 변은 42 ÷ 6 = 7(cm)입니다."));

  // 6. 정삼각형 모눈 띠
  const F6 = (() => {
    const s = 22, h = s * Math.sqrt(3) / 2, tris = [];
    const X = i => i * s;
    for (let rw = 0; rw < 3; rw += 1) {
      const y0 = rw * h, y1 = (rw + 1) * h, top0 = rw % 2 === 0 ? 0 : .5; // 위 줄의 첫 점(단위 s)
      const bot0 = rw % 2 === 0 ? .5 : 0;
      const topN = rw % 2 === 0 ? 10 : 9, botN = rw % 2 === 0 ? 9 : 10; // 줄의 점 개수 - 1 → 선분 수
      for (let i = 0; i < topN; i += 1) tris.push([[X(top0 + i), y0], [X(top0 + i + 1), y0], [X(top0 + i + .5), y1]]);
      for (let j = 0; j < botN; j += 1) tris.push([[X(bot0 + j), y1], [X(bot0 + j + 1), y1], [X(bot0 + j + .5), y0]]);
    }
    const body = tris.map(t => pg(t, 1)).join("");
    return { svg: sv([-6, -6, 10 * s + 12, 3 * h + 12], 420, "작은 정삼각형으로 이루어진 띠 모양", body), n: tris.length };
  })();
  put(170, 6, "작은 정삼각형의 변과 꼭짓점을 따라 그릴 수 없는 다각형 고르기",
    p("다음과 같이 작은 정삼각형의 변과 꼭짓점을 따라서 여러 가지 다각형을 그릴 때 그릴 수 없는 것을 모두 고르세요.") + F6.svg +
    `<p style="text-align:center;word-spacing:6px">① 정삼각형&nbsp;&nbsp;&nbsp;② 정오각형&nbsp;&nbsp;&nbsp;③ 정육각형<br>④ 마름모&nbsp;&nbsp;&nbsp;⑤ 정팔각형</p>`,
    "②, ⑤",
    p("정삼각형 모양의 모눈에서는 변의 방향이 60° 간격인 세 방향뿐이어서 내각이 60°나 120°인 도형만 그릴 수 있습니다.") +
    p("정삼각형(내각 60°), 정육각형(내각 120°), 마름모(내각 60°, 120°)는 그릴 수 있습니다.") +
    p("정오각형의 한 내각은 108°, 정팔각형의 한 내각은 135°이므로 그릴 수 없습니다. 따라서 그릴 수 없는 것은 ②, ⑤입니다."));

  // 7. 정육각형에 대각선을 그어 만든 정삼각형 6개
  put(170, 7, "둘레가 42cm인 정육각형에 대각선을 그어 만든 정삼각형 한 개의 둘레",
    p("둘레가 42cm인 정육각형에 대각선을 그어 크기가 같은 정삼각형 6개를 만들었습니다. 만든 정삼각형 한 개의 둘레는 몇 cm인가요?"),
    "21cm",
    p("정육각형의 한 변은 42 ÷ 6 = 7(cm)입니다.") +
    p("정육각형의 중심에서 세 개의 대각선을 그으면 정삼각형 6개가 만들어지고, 정삼각형의 한 변은 정육각형의 한 변과 같은 7cm입니다.") +
    p("정삼각형 한 개의 둘레는 7 × 3 = 21(cm)입니다."));

  // 8. 정오각형의 변을 늘인 외각
  const F8 = (() => {
    const c = [115, 118], r = 70, v = cx(c, r, 5, 90); // ㄱ ㅁ ㄹ ㄷ ㄴ
    const [g, m, h, d, n] = v, ext = 55;
    const beyond = (a, b) => pol(a, ext, dirOf(b, a)); // b→a 방향으로 a 너머
    const eG = beyond(g, n), eN = beyond(n, d), eD = beyond(d, h), eH = beyond(h, m), eM = beyond(m, g);
    const mk = (vv, p1, p2, t) => { const w = wedge(vv, p1, p2); return angleMark({ v: vv, from: w[0], to: w[1], label: t, font: 13, r: 11, labelAt: pol(vv, 30, w[0] + nrm(w[1] - w[0]) / 2) }); };
    const body = pg(v) + ln(g, eG) + ln(n, eN) + ln(d, eD) + ln(h, eH) + ln(m, eM) +
      mk(n, eN, g, "㉠") + mk(d, eD, n, "㉡") + mk(h, eH, d, "㉢") + mk(m, eM, h, "㉣") + mk(g, eG, m, "㉤") +
      lab(g, 125, "ㄱ", 13) + lab(n, 200, "ㄴ", 13) + lab(d, 265, "ㄷ", 13) + lab(h, 330, "ㄹ", 13) + lab(m, 35, "ㅁ", 13);
    return fig([...v, eG, eN, eD, eH, eM, [c[0] - 100, c[1]], [c[0] + 100, c[1]]], 280, "정오각형의 변을 늘인 그림", body, 24);
  })();
  put(170, 8, "정오각형의 한 변씩을 늘여 만든 5개의 외각(㉠~㉤)의 합",
    p("아래 그림에서 도형 ㄱㄴㄷㄹㅁ은 정오각형입니다. ㉠, ㉡, ㉢, ㉣, ㉤의 크기를 모두 더하면 몇 도인가요?") + F8,
    "360°",
    p("정오각형의 한 내각은 108°이므로, 한 꼭짓점에서 변을 늘인 각(외각)은 180° − 108° = 72°입니다.") +
    p("㉠, ㉡, ㉢, ㉣, ㉤은 모두 이 외각이므로 합은 72° × 5 = 360°입니다."));

  // 9. 정오각형과 대각선 ㄱㄷ
  const F9 = (() => {
    const c = [100, 100], r = 76, v = cx(c, r, 5, 90); // ㄱ ㅁ ㄹ ㄷ ㄴ
    const [g, m, h, d, n] = v, wa = wedge(g, n, d), wb = wedge(h, d, m);
    const body = pg(v) + ln(g, d) + angleMark({ v: g, from: wa[0], to: wa[1], r: 24 }) + angleMark({ v: h, from: wb[0], to: wb[1], label: "108°", font: 12, r: 12 }) +
      lab(g, 95, "ㄱ", 13) + lab(n, 190, "ㄴ", 13) + lab(m, 5, "ㅁ", 13) + lab(d, 250, "ㄷ", 13) + lab(h, 290, "ㄹ", 13);
    return fig([...v], 240, "정오각형과 대각선 ㄱㄷ", body, 22);
  })();
  put(171, 9, "정오각형에서 한 꼭짓점에서 그은 대각선과 변이 이루는 각 ㄴㄱㄷ",
    p("다음 정오각형에서 각 ㄴㄱㄷ의 크기는 몇 도인가요?") + F9,
    "36°",
    p("정오각형의 한 내각은 108°입니다. 삼각형 ㄱㄴㄷ은 ㄴㄱ = ㄴㄷ인 이등변삼각형이고 각 ㄱㄴㄷ = 108°입니다.") +
    p("따라서 각 ㄴㄱㄷ = (180° − 108°) ÷ 2 = 36°입니다."));

  // 10. 정육각형의 두 대각선
  const F10 = (() => {
    const c = [100, 90], r = 70, v = cx(c, r, 6, 0); // ㅁ ㄹ ㄷ ㄴ ㄱ ㅂ
    const [m, h, d, n, g, b] = v, o = isect(g, m, n, b), wo = wedge(o, g, b), wd = wedge(d, n, h);
    const body = pg(v) + ln(g, m) + ln(n, b) + angleMark({ v: o, from: wo[0], to: wo[1], r: 11 }) + angleMark({ v: d, from: wd[0], to: wd[1], label: "120°", font: 12, r: 12 }) +
      lab(g, 130, "ㄱ", 13) + lab(b, 50, "ㅂ", 13) + lab(m, 0, "ㅁ", 13) + lab(h, 300, "ㄹ", 13) + lab(d, 240, "ㄷ", 13) + lab(n, 180, "ㄴ", 13) + tx(o[0], o[1] + 12, "ㅇ", 12);
    return fig([...v], 260, "정육각형과 두 대각선", body, 22);
  })();
  put(171, 10, "정육각형의 두 대각선이 만나서 생긴 각 ㄱㅇㅂ",
    p("아래 정육각형에서 각 ㄱㅇㅂ의 크기를 구하세요.") + F10,
    "120°",
    p("정육각형의 한 내각은 120°입니다. 삼각형 ㄱㅂㅁ은 ㅂㄱ = ㅂㅁ인 이등변삼각형이고 각 ㄱㅂㅁ = 120°이므로 각 ㅂㄱㅁ = (180° − 120°) ÷ 2 = 30°입니다.") +
    p("같은 방법으로 삼각형 ㄱㄴㅂ에서 각 ㄱㅂㄴ = 30°입니다.") +
    p("삼각형 ㄱㅇㅂ에서 각 ㄱㅇㅂ = 180° − 30° − 30° = 120°입니다."));

  // 11. 직사각형과 정오각형을 붙인 도형
  const F11 = (() => {
    const s = 66, pen = onEdge([40, 20], [40 + s, 20], 5, -1); // ㄱ ㅁ ㄹ ㄷ ㄴ
    const [g, m, h, d, n] = pen, cen = cenOf(pen);
    const dr = [h[0] - d[0], h[1] - d[1]], L = Math.hypot(dr[0], dr[1]);
    let nv = [dr[1] / L, -dr[0] / L];
    const md = mid(d, h);
    if ((md[0] - cen[0]) * nv[0] + (md[1] - cen[1]) * nv[1] < 0) nv = [-nv[0], -nv[1]];
    const a0 = dirOf(m, h), a1 = dirOf(m, d), sgn = nrm(a1 - a0) < 180 ? 1 : -1;
    const ray = a0 + sgn * 16;
    const b = isect(m, pol(m, 100, ray), d, [d[0] + nv[0], d[1] + nv[1]]);
    const hgt = dist(d, b), sx = [h[0] + b[0] - d[0], h[1] + b[1] - d[1]], o = isect(m, b, d, h);
    const wn = wedge(n, g, d), wm = wedge(m, h, b), wb = wedge(b, d, m);
    const body = pg(pen) + pg([d, h, sx, b]) + ln(m, b) +
      angleMark({ v: n, from: wn[0], to: wn[1], label: "108°", font: 12, r: 12 }) +
      angleMark({ v: m, from: wm[0], to: wm[1], label: "16°", font: 12, r: 24, labelAt: [m[0] + 40, m[1] + 22], leader: true }) +
      angleMark({ v: b, from: wb[0], to: wb[1], r: 16 }) +
      lab(g, 150, "ㄱ", 13) + lab(m, 45, "ㅁ", 13) + lab(n, 215, "ㄴ", 13) + lab(h, 15, "ㄹ", 13) + lab(d, 215, "ㄷ", 13) + lab(sx, 330, "ㅅ", 13) + lab(b, 270, "ㅂ", 13) + tx(o[0] - 12, o[1] - 6, "ㅇ", 12);
    return { svg: fig([...pen, sx, b, [m[0] + 60, m[1]]], 280, "직사각형과 정오각형을 붙인 도형", body, 22), hgt, side: s, b, d, m, o, h };
  })();
  put(171, 11, "직사각형과 정오각형을 겹치지 않게 붙인 도형에서 각 ㄷㅂㅇ",
    p("★Jump★ 다음 도형은 직사각형과 정오각형을 겹치지 않게 붙여 만든 것입니다. 각 ㄷㅂㅇ의 크기는 몇 도인가요?") + F11.svg,
    "34°",
    p("선분 ㄷㄹ과 선분 ㅁㅂ이 만나는 점이 ㅇ입니다. 삼각형 ㅁㄹㅇ에서 정오각형의 한 내각 각 ㅁㄹㄷ = 108°이고 각 ㄹㅁㅇ = 16°이므로 각 ㅁㅇㄹ = 180° − 108° − 16° = 56°입니다.") +
    p("각 ㄷㅇㅂ과 각 ㅁㅇㄹ은 맞꼭지각이므로 각 ㄷㅇㅂ = 56°입니다.") +
    p("삼각형 ㄷㅇㅂ에서 직사각형의 한 각 ㅇㄷㅂ = 90°이므로 각 ㄷㅂㅇ = 180° − 90° − 56° = 34°입니다."));

  // 12~14, 16 글 문제
  put(171, 12, "모든 변의 길이의 합이 30cm인 정육각형과 32cm인 정팔각형의 한 변 비교",
    p("동수는 모든 변의 길이의 합이 30cm인 정육각형을 가지고 있고 수빈이는 모든 변의 길이의 합이 32cm인 정팔각형을 가지고 있습니다. 한 변의 길이는 누가 얼마만큼 더 긴가요?"),
    "동수, 1cm",
    p("동수의 정육각형의 한 변은 30 ÷ 6 = 5(cm)입니다.") +
    p("수빈이의 정팔각형의 한 변은 32 ÷ 8 = 4(cm)입니다.") +
    p("따라서 동수가 5 − 4 = 1(cm) 더 깁니다."));

  put(171, 13, "한 변이 7cm인 정오각형과 한 변이 3cm인 정십각형의 모든 변의 길이의 합 비교",
    p("용기는 한 변이 7cm인 정오각형을 가지고 있고 수진이는 한 변이 3cm인 정십각형을 가지고 있습니다. 각자 가지고 있는 정다각형의 모든 변의 길이의 합은 누가 얼마만큼 더 긴가요?"),
    "용기, 5cm",
    p("용기의 정오각형의 모든 변의 길이의 합은 7 × 5 = 35(cm)입니다.") +
    p("수진이의 정십각형의 모든 변의 길이의 합은 3 × 10 = 30(cm)입니다.") +
    p("따라서 용기가 35 − 30 = 5(cm) 더 깁니다."));

  put(171, 14, "정십이각형의 한 변보다 3cm 긴 한 변을 가진 정이십각형의 모든 변의 길이의 합",
    p("용수는 모든 변의 길이의 합이 24cm인 정십이각형을 가지고 있고 연화는 정이십각형을 가지고 있는데 한 변의 길이가 용수가 가진 정십이각형의 한 변의 길이보다 3cm가 길다고 합니다. 연화가 가지고 있는 정이십각형의 모든 변의 길이의 합을 구하세요."),
    "100cm",
    p("용수의 정십이각형의 한 변은 24 ÷ 12 = 2(cm)입니다.") +
    p("연화의 정이십각형의 한 변은 2 + 3 = 5(cm)입니다.") +
    p("따라서 연화의 정이십각형의 모든 변의 길이의 합은 5 × 20 = 100(cm)입니다."));

  // 15. 정육각형 모양의 철사
  const F15 = (() => {
    const hx = cx([90, 80], 55, 6, 0); // 0°: 오른쪽 꼭짓점. 윗변 오른쪽 끝(60°)과 오른쪽 꼭짓점(0°) 사이의 변에 치수
    const body = pg(hx) + dashArc(hx[5], hx[0], 8) + tx((hx[5][0] + hx[0][0]) / 2 + 34, (hx[5][1] + hx[0][1]) / 2, "15 cm", 13);
    return fig([...hx, [hx[0][0] + 60, hx[0][1] - 36]], 260, "한 변이 15cm인 정육각형", body, 10);
  })();
  put(171, 15, "한 변이 15cm인 정육각형 철사를 펴서 만든 가장 큰 정십각형의 한 변",
    p("다음 정육각형 모양의 철사를 펼쳐서 가장 큰 정십각형을 만들면 한 변의 길이는 얼마인가요?") + F15,
    "9cm",
    p("정육각형 모양의 철사의 길이는 15 × 6 = 90(cm)입니다.") +
    p("이 철사를 모두 써서 정십각형을 만들어야 가장 크므로 한 변은 90 ÷ 10 = 9(cm)입니다."));

  put(171, 16, "조건을 모두 만족하는 두 정다각형의 꼭짓점의 수의 합",
    p("다음 조건을 모두 만족하는 두 정다각형 ㉠과 ㉡의 꼭짓점의 수의 합을 구하세요.") +
    `<div style="border:1.5px solid #222;border-radius:6px;padding:8px 14px;margin:8px auto;max-width:360px"><p style="margin:2px 0">• ㉠과 ㉡의 한 변의 길이는 같습니다.</p><p style="margin:2px 0">• ㉠의 모든 변의 길이의 합은 28cm이고 ㉡의 모든 변의 길이의 합은 40cm입니다.</p><p style="margin:2px 0">• ㉡이 ㉠보다 꼭짓점이 3개 많습니다.</p></div>`,
    "17개",
    p("두 정다각형의 한 변의 길이가 같으므로 변의 수의 차가 3개일 때 모든 변의 길이의 합의 차 40 − 28 = 12(cm)는 한 변의 길이의 3배입니다.") +
    p("따라서 한 변의 길이는 12 ÷ 3 = 4(cm)입니다.") +
    p("㉠의 변의 수는 28 ÷ 4 = 7(개), ㉡의 변의 수는 40 ÷ 4 = 10(개)이므로 꼭짓점의 수의 합은 7 + 10 = 17(개)입니다."));
})();

// 확인학습 17~32 조각 (분담 B). 저장소 파일로 이어 붙이기 전의 자기완결 IIFE.
(() => {
  "use strict";
  const R = window.HSE_ILPUM42 = window.HSE_ILPUM42 || {};
  // ---------- 계산 도우미 (화면 좌표: y 는 아래로, 각도는 수학 방향(오른쪽 0°, 반시계 +)) ----------
  const INK = "#222";
  const rad = d => d * Math.PI / 180;
  const nrm = d => ((d % 360) + 360) % 360;
  const fm = v => String(Math.round(v * 10) / 10);
  const pol = (c, r, deg) => [c[0] + r * Math.cos(rad(deg)), c[1] - r * Math.sin(rad(deg))];
  const dirOf = (a, b) => Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180 / Math.PI;
  const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  const isect = (p1, p2, p3, p4) => {
    const d = (p2[0] - p1[0]) * (p4[1] - p3[1]) - (p2[1] - p1[1]) * (p4[0] - p3[0]);
    const t = ((p3[0] - p1[0]) * (p4[1] - p3[1]) - (p3[1] - p1[1]) * (p4[0] - p3[0])) / d;
    return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
  };
  // 한 점 v 에서 p, q 방향 두 반직선 사이의 작은 각: [from, to] (반시계)
  const wedge = (v, p, q) => {
    const a = nrm(dirOf(v, p)), b = nrm(dirOf(v, q));
    return nrm(b - a) <= 180 ? [a, b] : [b, a];
  };
  // 변 A→B 위에 정n각형을 쌓는다. side=+1 이면 A→B 로 갈 때 화면에서 왼쪽, -1 이면 오른쪽. 꼭짓점 순서: A, B, …
  const onEdge = (A, B, n, side) => {
    const s = dist(A, B), ap = s / (2 * Math.tan(Math.PI / n)), Rr = s / (2 * Math.sin(Math.PI / n));
    const d = [(B[0] - A[0]) / s, (B[1] - A[1]) / s];
    const nv = side > 0 ? [d[1], -d[0]] : [-d[1], d[0]];
    const m = mid(A, B), C = [m[0] + nv[0] * ap, m[1] + nv[1] * ap];
    const a0 = Math.atan2(A[1] - C[1], A[0] - C[0]), a1 = Math.atan2(B[1] - C[1], B[0] - C[0]);
    let st = a1 - a0; st = Math.atan2(Math.sin(st), Math.cos(st));
    return Array.from({ length: n }, (_, k) => [C[0] + Rr * Math.cos(a0 + k * st), C[1] + Rr * Math.sin(a0 + k * st)]);
  };
  // 중심 c, 외접원 반지름 r 인 정n각형. 꼭짓점은 start 도에서 시작해 시계 방향(화면)으로.
  const regular = (c, r, n, start) => Array.from({ length: n }, (_, k) => pol(c, r, start - k * 360 / n));
  const bbox = (pts, m) => {
    const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]);
    const x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
    return [x0, y0, Math.max(...xs) + m - x0, Math.max(...ys) + m - y0];
  };

  // ---------- 각 표시 (figure-kit.js 의 angleMark 와 같은 규칙: 꼭짓점 중심, 두 변 위, 반시계 from→to) ----------
  const tsize = (label, font) => {
    let width = 0;
    for (const ch of String(label)) width += /[0-9]/.test(ch) ? 0.56 : ch === "°" ? 0.42 : /[A-Za-z]/.test(ch) ? 0.58 : /[.,·×+\-−=]/.test(ch) ? 0.5 : 1;
    return { w: width * font, h: font * 0.86 };
  };
  const ktext = (x, y, label, font = 11, id = "") => `<text x="${fm(x)}" y="${fm(y + font * 0.36)}" text-anchor="middle" font-size="${font}" font-weight="400" fill="${INK}" stroke="none"${id ? ` data-angle-label="${id}"` : ""}>${label}</text>`;
  const arcD = (v, r, from, to) => {
    const span = nrm(to - from) || 360, a = pol(v, r, from), b = pol(v, r, from + span);
    return `M${fm(a[0])} ${fm(a[1])}A${fm(r)} ${fm(r)} 0 ${span > 180 ? 1 : 0} 0 ${fm(b[0])} ${fm(b[1])}`;
  };
  const fitDist = (size, from, to, pad) => {
    const span = nrm(to - from) || 360, half = span / 2;
    if (half >= 90) return 0;
    const need = [from, from + span].map(d => (size.w / 2) * Math.abs(Math.sin(rad(d))) + (size.h / 2) * Math.abs(Math.cos(rad(d))) + pad);
    return Math.max(...need) / Math.sin(rad(half));
  };
  const angleMark = ({ v, from, to, label = "", font = 11, r = null, labelAt = null, leader = false, minR = 13, gap = 2.5, pad = 2, width = 0.9 }) => {
    const span = nrm(to - from) || 360, size = tsize(label, font), midDeg = from + span / 2;
    const dir = [Math.cos(rad(midDeg)), -Math.sin(rad(midDeg))];
    const ext = (size.w / 2) * Math.abs(dir[0]) + (size.h / 2) * Math.abs(dir[1]);
    const fit = label ? fitDist(size, from, from + span, pad) : 0;
    let radius = r, distance = 0;
    if (!label || labelAt) radius = radius ?? 16;
    else { const base = radius ?? Math.max(minR, 16); distance = Math.max(base + gap + ext, fit); radius = radius ?? Math.max(base, distance - ext - gap); }
    const id = [v[0], v[1], nrm(from), nrm(from) + span].map(fm).join("_");
    const spec = `{"id":"${id}","vx":${fm(v[0])},"vy":${fm(v[1])},"from":${fm(nrm(from))},"to":${fm(nrm(from) + span)}${labelAt ? ',"out":true' : ""}}`;
    let out = `<path d="${arcD(v, radius, from, from + span)}" fill="none" stroke="${INK}" stroke-width="${width}" stroke-linecap="round" data-angle='${spec}'/>`;
    if (label) {
      const at = labelAt || [v[0] + distance * dir[0], v[1] + distance * dir[1]];
      if (labelAt && leader) {
        const st = pol(v, radius + 1.5, from + span / 2), dx = st[0] - at[0], dy = st[1] - at[1], len = Math.hypot(dx, dy) || 1;
        const reach = Math.min(size.w / 2 / (Math.abs(dx) / len || 1e-9), size.h / 2 / (Math.abs(dy) / len || 1e-9)) + 1.5;
        if (len > reach + 3) out += `<path d="M${fm(at[0] + dx / len * reach)} ${fm(at[1] + dy / len * reach)}L${fm(st[0])} ${fm(st[1])}" fill="none" stroke="${INK}" stroke-width=".7" stroke-linecap="round"/>`;
      }
      out += ktext(at[0], at[1], label, font, id);
    }
    return out;
  };
  const rightMark = (v, a, b, size = 8) => {
    const p1 = pol(v, size, a), p3 = pol(v, size, b), p2 = [p1[0] + p3[0] - v[0], p1[1] + p3[1] - v[1]];
    return `<path d="M${fm(p1[0])} ${fm(p1[1])}L${fm(p2[0])} ${fm(p2[1])}L${fm(p3[0])} ${fm(p3[1])}" fill="none" stroke="${INK}" stroke-width=".9" stroke-linejoin="miter"/>`;
  };

  // ---------- 그림 도우미 ----------
  const p = s => `<p>${s}</p>`;
  const sv = (vb, max, label, body) => `<svg viewBox="${Array.isArray(vb) ? vb.map(fm).join(" ") : vb}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const P = a => a.map(q => fm(q[0]) + "," + fm(q[1])).join(" ");
  const pg = (a, w = 1.4) => `<polygon points="${P(a)}" stroke="#222" stroke-width="${w}" fill="none"/>`;
  const pl = (a, w = 1.4, dash = "") => `<polyline points="${P(a)}" stroke="#222" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const ln = (a, b, w = 1.4, dash = "") => `<line x1="${fm(a[0])}" y1="${fm(a[1])}" x2="${fm(b[0])}" y2="${fm(b[1])}" stroke="#222" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const tx = (x, y, s, fs = 14) => `<text x="${fm(x)}" y="${fm(y + fs * 0.36)}" font-size="${fs}" text-anchor="middle" fill="#111" stroke="none" font-weight="400">${s}</text>`;
  const lab = (q, deg, s, off = 12, fs = 14) => { const a = pol(q, off, deg); return tx(a[0], a[1], s, fs); };
  const dot = (q, r = 2.2) => `<circle cx="${fm(q[0])}" cy="${fm(q[1])}" r="${r}" fill="#222" stroke="none"/>`;
  // 길이 표시용 점선 호: A, B 사이를 center 반대 쪽(또는 off 부호 방향)으로 부풀린다.
  const dashArc = (A, B, off) => {
    const m = mid(A, B), d = [B[0] - A[0], B[1] - A[1]], l = Math.hypot(d[0], d[1]);
    const nv = [d[1] / l, -d[0] / l], c = [m[0] + nv[0] * off * 2, m[1] + nv[1] * off * 2];
    return `<path d="M${fm(A[0])} ${fm(A[1])}Q${fm(c[0])} ${fm(c[1])} ${fm(B[0])} ${fm(B[1])}" stroke="#222" stroke-width=".9" stroke-dasharray="3 2.5" fill="none"/>`;
  };
  // 쌓은 정다각형들의 바깥 둘레(한 번만 나오는 변)
  const outlineEdges = polys => {
    const key = (a, b) => [a, b].map(q => fm(q[0]) + "_" + fm(q[1])).sort().join("|");
    const count = new Map(), edges = [];
    for (const poly of polys) for (let i = 0; i < poly.length; i += 1) {
      const a = poly[i], b = poly[(i + 1) % poly.length], k = key(a, b);
      count.set(k, (count.get(k) || 0) + 1); edges.push([a, b, k]);
    }
    return edges.filter(e => count.get(e[2]) === 1);
  };


  // ===================== 확인학습 17~32 (PDF 172·173쪽, 인쇄 183·184쪽) =====================
  const HOLD_REASON = "원문 그림·정답을 더 확인해야 합니다.";
  const put = (pdfPage, no, name, prompt, answer, solution, extra) => {
    R[`4-2i-u6-p${pdfPage}-practice-${no}`] = Object.assign({ unit: 6, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, prompt, answer, solution }, extra || {});
  };
  // 꼭짓점 바깥쪽(중심에서 멀어지는 방향) 이름표
  const outLab = (c, q, s, off = 13, fs = 13) => lab(q, dirOf(c, q), s, off, fs);
  const sqPath = (x, y, s) => [[x, y], [x + s, y], [x + s, y + s], [x, y + s]];

  // 17
  put(172, 17, "끈으로 정십이각형을 만들고 남은 끈의 길이",
    p("길이가 48cm인 끈이 있다. 이 끈으로 정십이각형을 만들고 남은 끈의 길이를 재어 보았더니 만든 도형의 네 변의 길이의 합과 같았다. 남은 끈의 길이는 몇 cm인가요?"),
    "12cm",
    p("정십이각형의 한 변의 길이를 □cm라 하면 정십이각형을 만드는 데 쓴 끈은 □×12(cm)이고, 남은 끈은 네 변의 길이의 합인 □×4(cm)입니다.") +
    p("□×12 + □×4 = □×16 = 48이므로 □ = 48 ÷ 16 = 3(cm)입니다.") + p("따라서 남은 끈의 길이는 3 × 4 = 12(cm)입니다."));

  // 18
  {
    const c = [110, 105], v = regular(c, 80, 8, 67.5); // v0=ㅇ v1=ㅅ v2=ㅂ v3=ㅁ v4=ㄹ v5=ㄷ v6=ㄴ v7=ㄱ
    const nm = ["ㅇ", "ㅅ", "ㅂ", "ㅁ", "ㄹ", "ㄷ", "ㄴ", "ㄱ"], [O, , B, , , D] = v;
    const w = wedge(D, O, B);
    const body = pg(v, 1.4) + ln(D, O) + ln(O, B) + ln(D, B) + angleMark({ v: D, from: w[0], to: w[1], r: 20 }) + v.map((q, i) => outLab(c, q, nm[i])).join("");
    put(172, 18, "정팔각형에서 대각선 두 개가 이루는 각의 크기",
      p("오른쪽 그림과 같은 정팔각형에서 각 ㅇㄷㅂ의 크기를 구하여라.") + sv([0, 0, 220, 210], 240, "정팔각형 ㄱㄴㄷㄹㅁㅂㅅㅇ과 대각선 ㄷㅇ, ㄷㅂ, 변 아닌 선분 ㅇㅂ", body),
      "45°",
      p("정팔각형의 한 내각은 (8 − 2) × 180° ÷ 8 = 135°입니다.") +
      p("꼭짓점 ㄷ에서 다른 꼭짓점으로 그은 대각선들은 내각 135°를 6개의 같은 크기의 각으로 나눕니다. 한 각은 135° ÷ 6 = 22.5°입니다.") +
      p("각 ㅇㄷㅂ은 그 6개의 각 중 2개이므로 22.5° × 2 = 45°입니다."));
  }

  // 19
  {
    const f = (x, y) => [x * 0.4, y * 0.4];
    const G = f(345, 108), Nn = f(195, 170), D = f(345, 230), S = f(485, 165), Bp = f(600, 290), M = f(510, 435), Lr = f(355, 400);
    const w = wedge(Bp, S, G);
    const all = [G, Nn, D, S, Bp, M, Lr];
    const bb = bbox(all, 22);
    const body = pg([G, Nn, D, S]) + pg([D, Lr, M, Bp, S]) + ln(G, Bp) +
      angleMark({ v: Bp, from: w[0], to: w[1], r: 42 }) +
      outLab([136, 68], G, "ㄱ", 14, 16) + outLab([136, 68], Nn, "ㄴ", 14, 16) + lab(D, 200, "ㄷ", 14, 16) + lab(S, 70, "ㅅ", 14, 16) + outLab([176, 120], Bp, "ㅂ", 14, 16) + outLab([176, 120], M, "ㅁ", 14, 16) + outLab([176, 120], Lr, "ㄹ", 14, 16);
    put(172, 19, "마름모와 정오각형을 붙여 만든 도형에서 각 ㅅㅂㄱ의 크기",
      p("다음 그림은 마름모 ㄱㄴㄷㅅ과 정오각형 ㄷㄹㅁㅂㅅ의 한 변을 맞닿게 이어붙인 것이다. 각 ㄱㄴㄷ의 크기가 각 ㄴㄷㅅ의 크기의 <span style=\"display:inline-block;vertical-align:middle;text-align:center;line-height:1.1\"><span style=\"display:block;border-bottom:1px solid currentColor;padding:0 2px\">1</span><span style=\"display:block;padding:0 2px\">4</span></span>일 때 각 ㅅㅂㄱ의 크기를 구하여라.") +
      sv(bb, 280, "마름모 ㄱㄴㄷㅅ과 정오각형 ㄷㄹㅁㅂㅅ이 변 ㄷㅅ에서 맞닿아 있고 선분 ㄱㅂ이 그어진 그림", body),
      "18°",
      p("마름모에서 이웃한 두 각의 크기의 합은 180°입니다. (각 ㄱㄴㄷ) + (각 ㄴㄷㅅ) = 180°이고 각 ㄴㄷㅅ이 각 ㄱㄴㄷ의 4배이므로 각 ㄱㄴㄷ은 180° ÷ 5 = 36°입니다.") +
      p("마름모에서 마주 보는 각의 크기는 같으므로 각 ㄱㅅㄷ = 36°이고, 정오각형의 한 내각은 108°이므로 각 ㄷㅅㅂ = 108°입니다.") +
      p("각 ㄱㅅㅂ = 36° + 108° = 144°입니다. 마름모와 정오각형은 한 변의 길이가 같으므로 변 ㅅㄱ과 변 ㅅㅂ의 길이가 같고, 삼각형 ㄱㅅㅂ은 이등변삼각형입니다.") +
      p("따라서 각 ㅅㅂㄱ = (180° − 144°) ÷ 2 = 18°입니다."));
  }

  // 20
  {
    const sq = sqPath(14, 30, 80), h = regular([190, 70], 46, 6, 0);
    const body = pg(sq) + dashArc([94, 30], [94, 110], 6) + tx(122, 70, "12cm", 13) + pg(h);
    // 점선 호는 변 오른쪽 바깥으로 부풀린다.
    put(172, 20, "정사각형과 정육각형의 둘레가 같을 때 정육각형의 한 변",
      p("다음 정사각형과 정육각형은 모든 변의 길이의 합이 같다. 정육각형의 한 변은 몇 cm인가요?") + sv([0, 5, 250, 125], 290, "한 변이 12cm인 정사각형과 정육각형", body),
      "8cm",
      p("정사각형의 모든 변의 길이의 합은 12 × 4 = 48(cm)입니다.") + p("정육각형의 변은 6개이고 길이가 모두 같으므로 한 변의 길이는 48 ÷ 6 = 8(cm)입니다."));
  }

  // 21
  {
    const v = regular([60, 60], 50, 8, 67.5);
    put(172, 21, "정팔각형에서 그을 수 있는 대각선의 수",
      p("오른쪽 정팔각형에서 그을 수 있는 대각선은 모두 몇 개인가요?") + sv([0, 0, 120, 120], 130, "정팔각형", pg(v)),
      "20개",
      p("한 꼭짓점에서 그을 수 있는 대각선은 8 − 3 = 5(개)입니다.") + p("8개의 꼭짓점에서 5개씩 그으면 8 × 5 = 40(개)인데, 대각선 하나를 두 번씩 센 것이므로 40 ÷ 2 = 20(개)입니다."));
  }

  // 22
  put(172, 22, "대각선이 27개인 정다각형의 한 내각의 크기",
    p("대각선이 27개인 정다각형이 있다. 이 정다각형의 한 내각의 크기는 몇 도인가요?"),
    "140°",
    p("변이 □개인 다각형의 대각선의 수는 □ × (□ − 3) ÷ 2입니다. □ × (□ − 3) = 27 × 2 = 54이고, 9 × 6 = 54이므로 □ = 9입니다. 정구각형입니다.") +
    p("정구각형의 한 내각의 크기는 (9 − 2) × 180° ÷ 9 = 140°입니다."));

  // 23
  {
    const c = [100, 100], v = regular(c, 80, 6, 60); // v0 오른쪽 위, v1 오른쪽, v2 오른쪽 아래, v3 왼쪽 아래, v4 왼쪽, v5 왼쪽 위
    const A = v[5], Bq = v[0], BR = v[2], BL = v[3];
    const w1 = wedge(A, BL, BR), w2 = wedge(Bq, A, v[1]);
    const body = pg(v) + ln(A, BL) + ln(A, BR) +
      angleMark({ v: A, from: w1[0], to: w1[1], label: "㉯", font: 12, r: 30, labelAt: [A[0] + 18, A[1] + 56], leader: true }) +
      angleMark({ v: Bq, from: w2[0], to: w2[1], label: "㉮", font: 12, r: 18, labelAt: [Bq[0] - 28, Bq[1] + 24], leader: true });
    put(172, 23, "정육각형에서 대각선이 만드는 각의 크기",
      p("다음은 정육각형이다. ㉮와 ㉯의 크기를 각각 구하여라.") + sv([-10, 0, 220, 200], 250, "정육각형과 두 대각선, 각 ㉮, ㉯", body),
      "㉮ 120°, ㉯ 30°",
      p("정육각형의 한 내각은 (6 − 2) × 180° ÷ 6 = 120°이므로 ㉮ = 120°입니다.") +
      p("왼쪽 위 꼭짓점에서 그은 대각선은 내각 120°를 30°씩 4개의 각으로 나눕니다. 이웃한 세 꼭짓점이 이루는 삼각형은 꼭지각이 120°인 이등변삼각형이어서 밑각이 (180° − 120°) ÷ 2 = 30°이기 때문입니다.") +
      p("㉯는 그 중 1개이므로 30°입니다."));
  }

  // 24
  put(172, 24, "팔각형·십육각형·이십사각형의 대각선의 수의 합",
    p("다음 각각의 다각형에서 그을 수 있는 대각선의 수를 모두 더하면 몇 개인지 구하여라.") +
    `<div style="display:inline-block;border:1px solid #222;border-radius:3px;padding:6px 14px;margin:4px 0">• 팔각형 &nbsp;&nbsp; • 십육각형 &nbsp;&nbsp; • 이십사각형</div>`,
    "376개",
    p("변이 □개인 다각형의 대각선의 수는 □ × (□ − 3) ÷ 2입니다.") +
    p("팔각형: 8 × 5 ÷ 2 = 20(개), 십육각형: 16 × 13 ÷ 2 = 104(개), 이십사각형: 24 × 21 ÷ 2 = 252(개)입니다.") + p("따라서 20 + 104 + 252 = 376(개)입니다."));

  // 25
  put(173, 25, "16개의 선분으로 둘러싸인 정다각형의 대각선의 수",
    p("16개의 선분으로 둘러싸인 정다각형에는 대각선이 모두 몇 개 있는지 구하여라."),
    "104개",
    p("16개의 선분으로 둘러싸인 정다각형은 정십육각형입니다.") + p("한 꼭짓점에서 그을 수 있는 대각선은 16 − 3 = 13(개)이므로 대각선은 모두 16 × 13 ÷ 2 = 104(개)입니다."));

  // 26
  put(173, 26, "대각선의 수가 27개인 정다각형의 한 변의 길이",
    p("대각선의 수가 27개인 정다각형의 모든 변의 길이의 합이 72cm일 때, 이 정다각형의 한 변의 길이는 몇 cm인가요?"),
    "8cm",
    p("대각선이 27개인 정다각형은 □ × (□ − 3) ÷ 2 = 27에서 □ × (□ − 3) = 54이므로 □ = 9, 즉 정구각형입니다.") +
    p("정구각형의 변은 9개이고 길이가 모두 같으므로 한 변의 길이는 72 ÷ 9 = 8(cm)입니다."));

  // 27
  put(173, 27, "대각선의 개수가 54개인 정다각형의 한 내각의 크기",
    p("대각선의 개수가 54개인 정다각형의 한 내각의 크기를 구하여라."),
    "150°",
    p("□ × (□ − 3) ÷ 2 = 54에서 □ × (□ − 3) = 108이고, 12 × 9 = 108이므로 □ = 12, 즉 정십이각형입니다.") +
    p("정십이각형의 한 내각의 크기는 (12 − 2) × 180° ÷ 12 = 150°입니다."));

  // 28
  {
    const v = regular([60, 60], 50, 10, 90 - 18);
    put(173, 28, "십각형에서 그을 수 있는 대각선의 개수",
      p("다음 도형에서 그을 수 있는 대각선의 개수는 모두 몇 개인가요?") + sv([0, 0, 120, 120], 150, "십각형", pg(v)),
      "35개",
      p("도형은 변이 10개인 십각형입니다. 한 꼭짓점에서 그을 수 있는 대각선은 10 − 3 = 7(개)이므로 모두 10 × 7 ÷ 2 = 35(개)입니다."));
  }

  // 29
  {
    const c = [100, 100], v = regular(c, 80, 6, 90); // v0 위, v1 오른쪽 위, v2 오른쪽 아래, v3 아래, v4 왼쪽 아래, v5 왼쪽 위
    const UL = v[5], UR = v[1], LL = v[4];
    const wa = wedge(UL, UR, LL), wb = wedge(UR, v[0], UL);
    const body = pg(v) + ln(UL, UR) + ln(LL, UR) +
      angleMark({ v: UL, from: wa[0], to: wa[1], label: "㉠", font: 12, r: 16, labelAt: [UL[0] + 20, UL[1] + 26], leader: true }) +
      angleMark({ v: UR, from: wb[0], to: wb[1], label: "㉡", font: 12, r: 22, labelAt: [UR[0] - 40, UR[1] - 8], leader: true });
    put(173, 29, "정육각형의 한 점에서 그은 대각선으로 생긴 두 각의 크기의 차",
      p("다음 그림과 같이 정육각형의 한 점에서 대각선을 그었다. ㉠과 ㉡의 크기의 차를 구하여라.") + sv([0, 5, 200, 200], 230, "정육각형과 대각선, 각 ㉠, ㉡", body),
      "60°",
      p("정육각형의 한 내각은 120°입니다. 위쪽 꼭짓점과 양옆 두 꼭짓점이 이루는 삼각형은 꼭지각이 120°인 이등변삼각형이므로 밑각은 (180° − 120°) ÷ 2 = 30°이고, ㉡ = 30°입니다.") +
      p("왼쪽 위 꼭짓점에서 정육각형의 한 내각 120° 중 그 삼각형의 밑각 30°를 뺀 ㉠ = 120° − 30° = 90°입니다.") +
      p("따라서 ㉠과 ㉡의 크기의 차는 90° − 30° = 60°입니다."));
  }

  // 30
  {
    const c = [110, 100], v = regular(c, 80, 6, 90), T = v[0], Nn = v[1], Gg = v[4];
    const w = wedge(Nn, T, Gg);
    const body = pg(v) + ln(Gg, Nn) + dashArc(T, Nn, 7) + tx((T[0] + Nn[0]) / 2 + 22, (T[1] + Nn[1]) / 2 - 22, "4cm", 13) +
      angleMark({ v: Nn, from: w[0], to: w[1], label: "60°", font: 12, r: 18, labelAt: [Nn[0] - 36, Nn[1] - 2] }) +
      lab(Nn, 0, "ㄴ", 14) + lab(Gg, 180, "ㄱ", 14);
    put(173, 30, "정육각형의 대각선의 길이",
      p("다음 도형은 정육각형이다. 대각선 ㄱㄴ의 길이는 몇 cm인지 구하여라.") + sv([0, 0, 230, 200], 260, "한 변이 4cm인 정육각형과 대각선 ㄱㄴ", body),
      "8cm",
      p("정육각형의 중심과 꼭짓점을 이으면 한 변이 4cm인 정삼각형 6개가 만들어지므로 중심에서 각 꼭짓점까지의 길이는 모두 4cm입니다.") +
      p("대각선 ㄱㄴ은 중심을 지나므로 길이는 4 + 4 = 8(cm)입니다."));
  }

  // 31 (보류)
  {
    const c = [100, 90], v = regular(c, 70, 6, 60); // v0 ㅂ, v1 ㅁ, v2 ㄹ, v3 ㄷ, v4 ㄴ, v5 ㄱ
    const [Bq, M, Rr, D, Nn, G] = v;
    const body = pg(v) + ln(G, D) + ln(Bq, Rr) + ln(G, Rr) + ln(Bq, D) + ln(Nn, M) +
      lab(G, 140, "ㄱ", 12) + lab(Bq, 40, "ㅂ", 12) + lab(M, 0, "ㅁ", 13) + lab(Rr, -40, "ㄹ", 12) + lab(D, -140, "ㄷ", 12) + lab(Nn, 180, "ㄴ", 13);
    put(173, 31, "정육각형에서 모든 대각선의 길이의 합",
      p("오른쪽과 같은 정육각형에서 선분 ㄱㄴ과 선분 ㄱㄷ의 길이의 합은 5cm이다. 이 정육각형에 그을 수 있는 모든 대각선의 길이의 합은 몇 cm인지 구하여라.") + sv([0, 0, 200, 180], 230, "정육각형과 대각선 5개", body),
      "30cm",
      p("정육각형에 그을 수 있는 대각선은 모두 9개입니다. 이 중 6개는 짧은 대각선(선분 ㄱㄷ과 길이가 같음)이고, 3개는 중심을 지나는 긴 대각선입니다.") +
      p("정육각형의 중심에서 각 꼭짓점까지의 길이는 한 변의 길이와 같으므로 긴 대각선의 길이는 한 변의 길이의 2배입니다.") +
      p("따라서 모든 대각선의 길이의 합은 (짧은 대각선 6개) + (긴 대각선 3개) = 6 × (선분 ㄱㄷ) + 3 × 2 × (선분 ㄱㄴ) = 6 × (선분 ㄱㄴ + 선분 ㄱㄷ) = 6 × 5 = 30(cm)입니다."));
  }

  // 32
  {
    const s = 110, Nn = [20, 130], u = [s * Math.cos(rad(56)), -s * Math.sin(rad(56))];
    const Dd = [Nn[0] + s, Nn[1]], Rr = [Nn[0] + 2 * s, Nn[1]], G = add(Nn, u), Bq = add(Dd, u), M = add(Rr, u);
    const wB = wedge(Bq, Nn, Rr), wM = wedge(M, Bq, Rr);
    const body = pg([G, Nn, Rr, M]) + ln(Bq, Dd) + ln(Bq, Nn) + ln(Bq, Rr) +
      angleMark({ v: Bq, from: wB[0], to: wB[1], r: 20 }) +
      angleMark({ v: M, from: wM[0], to: wM[1], label: "56°", font: 12, r: 18, labelAt: [M[0] - 40, M[1] + 16] }) +
      lab(G, 90, "ㄱ", 12) + lab(Bq, 90, "ㅂ", 12) + lab(M, 40, "ㅁ", 12) + lab(Nn, -140, "ㄴ", 12) + lab(Dd, -90, "ㄷ", 12) + lab(Rr, -50, "ㄹ", 12);
    put(173, 32, "합동인 마름모 두 개를 붙인 도형에서 각 ㄴㅂㄹ의 크기",
      p("모양과 크기가 같은 2개의 마름모를 그림과 같이 겹치지 않게 붙여 놓았다. 각 ㄴㅂㄹ의 크기를 구하여라.") + sv([-5, 15, 335, 150], 360, "마름모 ㄱㄴㄷㅂ과 마름모 ㅂㄷㄹㅁ을 붙인 평행사변형과 선분 ㅂㄴ, ㅂㄷ, ㅂㄹ", body),
      "90°",
      p("마름모 ㅂㄷㄹㅁ에서 마주 보는 각의 크기가 같으므로 각 ㅂㄷㄹ = 각 ㅂㅁㄹ = 56°입니다.") +
      p("삼각형 ㅂㄷㄹ은 마름모의 두 변이므로 변 ㄷㅂ과 변 ㄷㄹ의 길이가 같은 이등변삼각형입니다. 각 ㄷㅂㄹ = (180° − 56°) ÷ 2 = 62°입니다.") +
      p("마름모 ㄱㄴㄷㅂ에서 각 ㄱㄴㄷ = 56°이므로 각 ㄴㄷㅂ = 180° − 56° = 124°이고, 삼각형 ㄷㄴㅂ도 이등변삼각형이므로 각 ㄷㅂㄴ = (180° − 124°) ÷ 2 = 28°입니다.") +
      p("따라서 각 ㄴㅂㄹ = 28° + 62° = 90°입니다."));
  }
})();

(() => {
  "use strict";
  const root = window;
  const R = root.HSE_ILPUM42 = root.HSE_ILPUM42 || {};

  // ---------- 계산 도우미 (화면 좌표: y 는 아래로, 각도는 수학 방향(오른쪽 0°, 반시계 +)) ----------
  const INK = "#222";
  const rad = d => d * Math.PI / 180;
  const nrm = d => ((d % 360) + 360) % 360;
  const fm = v => String(Math.round(v * 10) / 10);
  const pol = (c, r, deg) => [c[0] + r * Math.cos(rad(deg)), c[1] - r * Math.sin(rad(deg))];
  const dirOf = (a, b) => Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180 / Math.PI;
  const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  const isect = (p1, p2, p3, p4) => {
    const d = (p2[0] - p1[0]) * (p4[1] - p3[1]) - (p2[1] - p1[1]) * (p4[0] - p3[0]);
    const t = ((p3[0] - p1[0]) * (p4[1] - p3[1]) - (p3[1] - p1[1]) * (p4[0] - p3[0])) / d;
    return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
  };
  // 한 점 v 에서 p, q 방향 두 반직선 사이의 작은 각: [from, to] (반시계)
  const wedge = (v, p, q) => {
    const a = nrm(dirOf(v, p)), b = nrm(dirOf(v, q));
    return nrm(b - a) <= 180 ? [a, b] : [b, a];
  };
  // 변 A→B 위에 정n각형을 쌓는다. side=+1 이면 A→B 로 갈 때 화면에서 왼쪽, -1 이면 오른쪽. 꼭짓점 순서: A, B, …
  const onEdge = (A, B, n, side) => {
    const s = dist(A, B), ap = s / (2 * Math.tan(Math.PI / n)), Rr = s / (2 * Math.sin(Math.PI / n));
    const d = [(B[0] - A[0]) / s, (B[1] - A[1]) / s];
    const nv = side > 0 ? [d[1], -d[0]] : [-d[1], d[0]];
    const m = mid(A, B), C = [m[0] + nv[0] * ap, m[1] + nv[1] * ap];
    const a0 = Math.atan2(A[1] - C[1], A[0] - C[0]), a1 = Math.atan2(B[1] - C[1], B[0] - C[0]);
    let st = a1 - a0; st = Math.atan2(Math.sin(st), Math.cos(st));
    return Array.from({ length: n }, (_, k) => [C[0] + Rr * Math.cos(a0 + k * st), C[1] + Rr * Math.sin(a0 + k * st)]);
  };
  // 중심 c, 외접원 반지름 r 인 정n각형. 꼭짓점은 start 도에서 시작해 시계 방향(화면)으로.
  const regular = (c, r, n, start) => Array.from({ length: n }, (_, k) => pol(c, r, start - k * 360 / n));
  const bbox = (pts, m) => {
    const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]);
    const x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
    return [x0, y0, Math.max(...xs) + m - x0, Math.max(...ys) + m - y0];
  };

  // ---------- 각 표시 (figure-kit.js 의 angleMark 와 같은 규칙: 꼭짓점 중심, 두 변 위, 반시계 from→to) ----------
  const tsize = (label, font) => {
    let width = 0;
    for (const ch of String(label)) width += /[0-9]/.test(ch) ? 0.56 : ch === "°" ? 0.42 : /[A-Za-z]/.test(ch) ? 0.58 : /[.,·×+\-−=]/.test(ch) ? 0.5 : 1;
    return { w: width * font, h: font * 0.86 };
  };
  const ktext = (x, y, label, font = 11, id = "") => `<text x="${fm(x)}" y="${fm(y + font * 0.36)}" text-anchor="middle" font-size="${font}" font-weight="400" fill="${INK}" stroke="none"${id ? ` data-angle-label="${id}"` : ""}>${label}</text>`;
  const arcD = (v, r, from, to) => {
    const span = nrm(to - from) || 360, a = pol(v, r, from), b = pol(v, r, from + span);
    return `M${fm(a[0])} ${fm(a[1])}A${fm(r)} ${fm(r)} 0 ${span > 180 ? 1 : 0} 0 ${fm(b[0])} ${fm(b[1])}`;
  };
  const fitDist = (size, from, to, pad) => {
    const span = nrm(to - from) || 360, half = span / 2;
    if (half >= 90) return 0;
    const need = [from, from + span].map(d => (size.w / 2) * Math.abs(Math.sin(rad(d))) + (size.h / 2) * Math.abs(Math.cos(rad(d))) + pad);
    return Math.max(...need) / Math.sin(rad(half));
  };
  const angleMark = ({ v, from, to, label = "", font = 11, r = null, labelAt = null, leader = false, minR = 13, gap = 2.5, pad = 2, width = 0.9 }) => {
    const span = nrm(to - from) || 360, size = tsize(label, font), midDeg = from + span / 2;
    const dir = [Math.cos(rad(midDeg)), -Math.sin(rad(midDeg))];
    const ext = (size.w / 2) * Math.abs(dir[0]) + (size.h / 2) * Math.abs(dir[1]);
    const fit = label ? fitDist(size, from, from + span, pad) : 0;
    let radius = r, distance = 0;
    if (!label || labelAt) radius = radius ?? 16;
    else { const base = radius ?? Math.max(minR, 16); distance = Math.max(base + gap + ext, fit); radius = radius ?? Math.max(base, distance - ext - gap); }
    const id = [v[0], v[1], nrm(from), nrm(from) + span].map(fm).join("_");
    const spec = `{"id":"${id}","vx":${fm(v[0])},"vy":${fm(v[1])},"from":${fm(nrm(from))},"to":${fm(nrm(from) + span)}${labelAt ? ',"out":true' : ""}}`;
    let out = `<path d="${arcD(v, radius, from, from + span)}" fill="none" stroke="${INK}" stroke-width="${width}" stroke-linecap="round" data-angle='${spec}'/>`;
    if (label) {
      const at = labelAt || [v[0] + distance * dir[0], v[1] + distance * dir[1]];
      if (labelAt && leader) {
        const st = pol(v, radius + 1.5, from + span / 2), dx = st[0] - at[0], dy = st[1] - at[1], len = Math.hypot(dx, dy) || 1;
        const reach = Math.min(size.w / 2 / (Math.abs(dx) / len || 1e-9), size.h / 2 / (Math.abs(dy) / len || 1e-9)) + 1.5;
        if (len > reach + 3) out += `<path d="M${fm(at[0] + dx / len * reach)} ${fm(at[1] + dy / len * reach)}L${fm(st[0])} ${fm(st[1])}" fill="none" stroke="${INK}" stroke-width=".7" stroke-linecap="round"/>`;
      }
      out += ktext(at[0], at[1], label, font, id);
    }
    return out;
  };
  const rightMark = (v, a, b, size = 8) => {
    const p1 = pol(v, size, a), p3 = pol(v, size, b), p2 = [p1[0] + p3[0] - v[0], p1[1] + p3[1] - v[1]];
    return `<path d="M${fm(p1[0])} ${fm(p1[1])}L${fm(p2[0])} ${fm(p2[1])}L${fm(p3[0])} ${fm(p3[1])}" fill="none" stroke="${INK}" stroke-width=".9" stroke-linejoin="miter"/>`;
  };

  // ---------- 그림 도우미 ----------
  const p = s => `<p>${s}</p>`;
  const sv = (vb, max, label, body) => `<svg viewBox="${Array.isArray(vb) ? vb.map(fm).join(" ") : vb}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const P = a => a.map(q => fm(q[0]) + "," + fm(q[1])).join(" ");
  const pg = (a, w = 1.4) => `<polygon points="${P(a)}" stroke="#222" stroke-width="${w}" fill="none"/>`;
  const pl = (a, w = 1.4, dash = "") => `<polyline points="${P(a)}" stroke="#222" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const ln = (a, b, w = 1.4, dash = "") => `<line x1="${fm(a[0])}" y1="${fm(a[1])}" x2="${fm(b[0])}" y2="${fm(b[1])}" stroke="#222" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const tx = (x, y, s, fs = 14) => `<text x="${fm(x)}" y="${fm(y + fs * 0.36)}" font-size="${fs}" text-anchor="middle" fill="#111" stroke="none" font-weight="400">${s}</text>`;
  const lab = (q, deg, s, off = 12, fs = 14) => { const a = pol(q, off, deg); return tx(a[0], a[1], s, fs); };
  const dot = (q, r = 2.2) => `<circle cx="${fm(q[0])}" cy="${fm(q[1])}" r="${r}" fill="#222" stroke="none"/>`;
  // 길이 표시용 점선 호: A, B 사이를 center 반대 쪽(또는 off 부호 방향)으로 부풀린다.
  const dashArc = (A, B, off) => {
    const m = mid(A, B), d = [B[0] - A[0], B[1] - A[1]], l = Math.hypot(d[0], d[1]);
    const nv = [d[1] / l, -d[0] / l], c = [m[0] + nv[0] * off * 2, m[1] + nv[1] * off * 2];
    return `<path d="M${fm(A[0])} ${fm(A[1])}Q${fm(c[0])} ${fm(c[1])} ${fm(B[0])} ${fm(B[1])}" stroke="#222" stroke-width=".9" stroke-dasharray="3 2.5" fill="none"/>`;
  };
  // 쌓은 정다각형들의 바깥 둘레(한 번만 나오는 변)

  // ---------- 확인학습 33~48 (PDF 174~175쪽, 인쇄 185~186쪽) ----------
  const GRP = "확인학습";
  const put = (pdfPage, no, name, prompt, answer, solution, extra) => {
    R[`4-2i-u6-p${pdfPage}-practice-${no}`] = Object.assign({ unit: 6, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${no}`, section: "practice", group: GRP, name, prompt, answer, solution }, extra || {});
  };
  const L = (q, dx, dy, s, fs = 12) => tx(q[0] + dx, q[1] + dy, s, fs);
  const dsh = "4 3";
  const box = (inner) => `<div style="border:1px solid #222;border-radius:6px;padding:6px 12px;margin:8px 0;text-align:center">${inner}</div>`;

  // 33
  {
    const g = [30, 20], r = [140, 20], n = [30, 130], d = [140, 130], o = [85, 75];
    const body = pg([g, n, d, r]) + ln(g, d) + ln(n, r) + dashArc(n, o, -9) + L(o, -8, -7, "ㅁ") + L(g, -9, -7, "ㄱ") + L(r, 9, -7, "ㄹ") + L(n, -9, 9, "ㄴ") + L(d, 9, 9, "ㄷ") + tx(98, 112, "5cm", 12);
    put(174, 33, "정사각형의 두 대각선의 길이의 합",
      p("오른쪽 정사각형 ㄱㄴㄷㄹ의 두 대각선의 길이의 합을 구하세요.") + sv([-2, 0, 176, 156], 180, "두 대각선을 그은 정사각형", body),
      "20cm",
      p("정사각형의 두 대각선은 길이가 같고 서로 다른 대각선을 이등분합니다.") + p("선분 ㅁㄴ이 5cm이므로 대각선 ㄴㄹ은 5 × 2 = 10(cm)이고 대각선 ㄱㄷ도 10cm입니다.") + p("두 대각선의 길이의 합은 10 + 10 = 20(cm)입니다."));
  }

  // 34
  put(174, 34, "대각선의 성질로 사각형 고르기",
    p("다음에 해당하는 사각형을 모두 골라 쓰세요.") + box("사다리꼴 &nbsp; 평행사변형 &nbsp; 마름모<br>직사각형 &nbsp; 정사각형") +
    p("(1) 두 대각선의 길이가 같은 사각형") + p("(2) 두 대각선이 서로 수직으로 만나는 사각형") + p("(3) 두 대각선이 서로 다른 대각선을 이등분하는 사각형") + p("(4) 대각선이 사각형의 내각을 이등분하는 사각형"),
    "(1) 직사각형, 정사각형 (2) 마름모, 정사각형 (3) 평행사변형, 마름모, 직사각형, 정사각형 (4) 마름모, 정사각형",
    p("(1) 두 대각선의 길이가 같은 사각형은 직사각형, 정사각형입니다.") + p("(2) 두 대각선이 서로 수직으로 만나는 사각형은 마름모, 정사각형입니다.") +
    p("(3) 두 대각선이 서로 다른 대각선을 이등분하는 사각형은 평행사변형, 마름모, 직사각형, 정사각형입니다.") + p("(4) 대각선이 내각을 이등분하는 사각형은 마름모, 정사각형입니다. 직사각형은 대각선이 내각을 이등분하지 않습니다."));

  // 35
  {
    const tn = Math.tan(rad(18)), W = 280, n = [30, 80], rr = [30 + W, 80], g = [30 + W / 2, 80 - W / 2 * tn], d = [30 + W / 2, 80 + W / 2 * tn];
    const body = pg([n, g, rr, d]) + ln(n, rr) +
      angleMark({ v: n, from: 342, to: 378, r: 40 }) +
      angleMark({ v: rr, from: 162, to: 180, label: "18°", font: 12, r: 44, labelAt: [rr[0] - 8, g[1] - 22], leader: true }) +
      angleMark({ v: d, from: dirOf(d, rr), to: dirOf(d, n), r: 17 }) +
      L(n, -10, 0, "ㄴ") + L(rr, 11, 0, "ㄹ") + L(g, 0, -10, "ㄱ") + L(d, 0, 11, "ㄷ");
    put(174, 35, "마름모의 두 내각의 크기의 차",
      p("사각형 ㄱㄴㄷㄹ은 마름모이다. 각 ㄱㄴㄷ과 각 ㄴㄷㄹ의 크기의 차는 몇 도인가요?") + sv([-4, -14, 344, 162], 340, "대각선 ㄴㄹ을 그은 마름모", body),
      "108°",
      p("마름모의 대각선은 내각을 이등분하므로 각 ㄱㄹㄴ = 각 ㄴㄹㄷ = 18°이고, 각 ㄱㄹㄷ = 18° × 2 = 36°입니다.") +
      p("마름모는 마주 보는 각의 크기가 같으므로 각 ㄱㄴㄷ = 36°입니다.") +
      p("이웃한 두 각의 크기의 합은 180°이므로 각 ㄴㄷㄹ = 180° − 36° = 144°입니다.") + p("따라서 각 ㄱㄴㄷ과 각 ㄴㄷㄹ의 크기의 차는 144° − 36° = 108°입니다."));
  }

  // 36
  {
    const a = [20, 20], b = [180, 20], c = [180, 115], dd = [20, 115], o = [100, 67.5];
    const body = pg([a, b, c, dd]) + ln(a, c, 1.1, dsh) + ln(dd, b, 1.1, dsh) + dashArc(o, c, 7) +
      `<path d="M146 78Q166 64 194 62" fill="none" stroke="#222" stroke-width=".9"/>` + tx(215, 62, "11cm", 12);
    put(174, 36, "직사각형의 두 대각선의 길이의 합",
      p("다음 도형은 직사각형이다. 이 직사각형의 두 대각선의 길이의 합을 구하세요.") + sv([0, 0, 244, 135], 270, "두 대각선을 그은 직사각형", body),
      "44cm",
      p("직사각형의 두 대각선은 길이가 같고 서로 다른 대각선을 이등분합니다.") + p("대각선의 반이 11cm이므로 대각선 한 개의 길이는 11 × 2 = 22(cm)입니다.") + p("두 대각선의 길이의 합은 22 × 2 = 44(cm)입니다."));
  }

  // 37
  {
    const c = [80, 82], v = regular(c, 70, 7, 90);
    put(174, 37, "칠각형의 대각선의 개수",
      p("다음 그림에 그을 수 있는 대각선의 개수를 구하세요.") + sv([0, 0, 160, 160], 170, "정칠각형", pg(v)),
      "14개",
      p("칠각형의 한 꼭짓점에서 그을 수 있는 대각선은 7 − 3 = 4(개)입니다.") + p("꼭짓점이 7개이므로 7 × 4 = 28이고, 대각선마다 두 번씩 센 것이므로 28 ÷ 2 = 14(개)입니다."));
  }

  // 38
  put(174, 38, "대각선이 9개인 다각형 찾기",
    p("영빈이가 칠판에 다각형을 그렸다. 영빈이가 그린 다각형에 그을 수 있는 대각선이 9개라면 영빈이가 그린 다각형은 무엇인가요?"),
    "육각형",
    p("n각형의 대각선의 수는 n × (n − 3) ÷ 2입니다.") + p("육각형은 6 × 3 ÷ 2 = 9(개)이므로 영빈이가 그린 다각형은 육각형입니다."));

  // 39
  {
    const g = [30, 40], r = [90, 40], n = [30, 180], d = [90, 180], o = [60, 110];
    const body = pg([g, n, d, r]) + ln(g, d, 1.1, dsh) + ln(n, r, 1.1, dsh) + dashArc(g, r, 6) + tx(60, 22, "4cm", 12) + L(o, 9, 0, "ㅇ") +
      L(g, -9, -7, "ㄱ") + L(r, 9, -7, "ㄹ") + L(n, -9, 9, "ㄴ") + L(d, 9, 9, "ㄷ");
    put(174, 39, "직사각형의 두 대각선의 길이의 합",
      p("오른쪽 그림은 직사각형에 대각선을 모두 그은 것이다. 삼각형 ㄱㅇㄹ의 세 변의 길이의 합이 14cm일 때 그은 두 대각선의 길이의 합을 구하세요.") + sv([0, 8, 120, 192], 130, "대각선을 모두 그은 직사각형", body),
      "20cm",
      p("직사각형의 두 대각선은 길이가 같고 서로 다른 대각선을 이등분하므로 선분 ㅇㄱ = 선분 ㅇㄹ입니다.") +
      p("삼각형 ㄱㅇㄹ의 세 변의 길이의 합이 14cm이고 변 ㄱㄹ이 4cm이므로 (선분 ㅇㄱ) + (선분 ㅇㄹ) = 14 − 4 = 10(cm)입니다.") +
      p("선분 ㅇㄱ = 선분 ㅇㄹ = 5cm이므로 대각선 한 개의 길이는 5 × 2 = 10(cm)입니다.") + p("두 대각선의 길이의 합은 10 + 10 = 20(cm)입니다."));
  }

  // 40
  {
    const g = [50, 20], r = [181, 20], n = [23, 87], d = [154, 87], o = [102, 53.5];
    const body = pg([g, r, d, n]) + ln(g, d, 1.1, dsh) + ln(n, r, 1.1, dsh) + dashArc(g, n, -8) + tx(10, 50, "6cm", 12) + L(o, 2, -8, "ㅇ") +
      L(g, -3, -9, "ㄱ") + L(r, 8, -8, "ㄹ") + L(n, -8, 9, "ㄴ") + L(d, 8, 9, "ㄷ");
    put(174, 40, "평행사변형의 대각선으로 만든 삼각형의 둘레",
      p("다음은 평행사변형에 대각선을 모두 그은 것이다. 두 대각선의 길이가 각각 10cm, 14cm일 때 삼각형 ㄱㄴㅇ의 세 변의 길이의 합을 구하세요.") + sv([-14, 0, 218, 108], 260, "대각선을 모두 그은 평행사변형", body),
      "18cm",
      p("평행사변형의 두 대각선은 서로 다른 대각선을 이등분하므로 선분 ㅇㄱ과 선분 ㅇㄴ은 각각 두 대각선의 길이의 반입니다.") +
      p("10 ÷ 2 = 5(cm), 14 ÷ 2 = 7(cm)이므로 (선분 ㅇㄱ) + (선분 ㅇㄴ) = 5 + 7 = 12(cm)입니다.") + p("변 ㄱㄴ이 6cm이므로 삼각형 ㄱㄴㅇ의 세 변의 길이의 합은 6 + 12 = 18(cm)입니다."));
  }

  // 41
  {
    const o = [90, 90], g = [90, 10], d = [90, 170], n = [30, 90], r = [150, 90];
    const body = pg([g, n, d, r]) + ln(g, d, 1.1, dsh) + ln(n, r, 1.1, dsh) + dashArc(g, n, -8) + tx(18, 36, "5cm", 12) + L(o, 10, -8, "ㅇ") +
      L(g, 0, -9, "ㄱ") + L(n, -10, 0, "ㄴ") + L(r, 10, 0, "ㄹ") + L(d, 0, 10, "ㄷ");
    put(175, 41, "마름모의 대각선으로 만든 삼각형의 둘레",
      p("다음은 마름모에 대각선을 모두 그은 것이다. 그은 두 대각선의 길이의 합이 14cm이고 차가 2cm이다. 삼각형 ㄱㄴㄹ의 세 변의 길이의 합을 구하세요.") + sv([-8, -8, 188, 198], 190, "대각선을 모두 그은 마름모", body),
      "16cm",
      p("풀이 기준: 그림에서 세로 대각선 ㄱㄷ이 가로 대각선 ㄴㄹ보다 깁니다.") +
      p("두 대각선의 길이의 합이 14cm, 차가 2cm이므로 긴 대각선은 (14 + 2) ÷ 2 = 8(cm), 짧은 대각선은 (14 − 2) ÷ 2 = 6(cm)입니다. 따라서 선분 ㄴㄹ = 6cm입니다.") +
      p("마름모는 네 변의 길이가 같으므로 선분 ㄱㄹ = 선분 ㄱㄴ = 5cm입니다.") + p("삼각형 ㄱㄴㄹ의 세 변의 길이의 합은 5 + 5 + 6 = 16(cm)입니다."));
  }

  // 42
  {
    const g = [50, 20], r = [90, 20], n = [50, 169], d = [90, 169], o = [70, 94.5];
    const body = pg([g, r, d, n]) + ln(g, d, 1.1, dsh) + ln(n, r, 1.1, dsh) + L(o, 10, -4, "ㅇ") +
      angleMark({ v: o, from: dirOf(o, n), to: dirOf(o, d), label: "30°", font: 12, r: 20, labelAt: [22, 128], leader: true }) +
      angleMark({ v: r, from: 180, to: dirOf(r, n), label: "㉠", font: 12, r: 18, labelAt: [75, 36] }) +
      angleMark({ v: r, from: dirOf(r, n), to: 270, label: "㉡", font: 12, r: 30, labelAt: [116, 60], leader: true }) +
      L(g, -9, -7, "ㄱ") + L(r, 9, -7, "ㄹ") + L(n, -9, 9, "ㄴ") + L(d, 9, 9, "ㄷ");
    put(175, 42, "직사각형의 대각선이 이루는 두 각의 차",
      p("오른쪽은 직사각형에 두 대각선을 그은 것이다. 각 ㉠과 각 ㉡의 각도의 차는 몇 도인가요?") + sv([0, 0, 150, 190], 150, "두 대각선을 그은 직사각형", body),
      "60°",
      p("직사각형의 두 대각선은 길이가 같고 서로 다른 대각선을 이등분하므로 선분 ㅇㄹ = 선분 ㅇㄷ입니다.") +
      p("각 ㄹㅇㄷ = 180° − 30° = 150°이므로 이등변삼각형 ㅇㄹㄷ에서 각 ㉡ = (180° − 150°) ÷ 2 = 15°입니다.") +
      p("각 ㄱㄹㄷ = 90°이므로 각 ㉠ = 90° − 15° = 75°입니다.") + p("각 ㉠과 각 ㉡의 차는 75° − 15° = 60°입니다."));
  }

  // 43
  {
    const c = [100, 80], s = 60, v = { g: pol(c, s, 120), b: pol(c, s, 60), m: pol(c, s, 0), r: pol(c, s, -60), d: pol(c, s, -120), n: pol(c, s, 180) };
    const body = pg([v.g, v.n, v.d, v.r, v.m, v.b]) + ln(v.g, v.d, 1.1, dsh) + dashArc(v.g, v.n, -7) + tx(26, 42, "4cm", 12) +
      L(v.g, -4, -9, "ㄱ") + L(v.b, 4, -9, "ㅂ") + L(v.m, 11, 0, "ㅁ") + L(v.r, 4, 10, "ㄹ") + L(v.d, -4, 10, "ㄷ") + L(v.n, -11, 0, "ㄴ");
    put(175, 43, "정육각형의 모든 대각선의 길이의 합",
      p("다음 정육각형에서 대각선 ㄱㄷ의 길이는 약 6.9cm이다. 이 정육각형에서 그을 수 있는 모든 대각선의 길이의 합을 구하세요.") + sv([10, 8, 180, 150], 200, "대각선 ㄱㄷ을 그은 정육각형", body),
      "65.4cm",
      p("정육각형에 그을 수 있는 대각선은 6 × 3 ÷ 2 = 9(개)입니다.") +
      p("길이가 가장 긴 대각선 3개는 정육각형을 6개의 정삼각형으로 나누는 선이므로 한 변의 2배인 4 × 2 = 8(cm)입니다.") +
      p("나머지 대각선 6개는 대각선 ㄱㄷ과 길이가 같은 약 6.9cm입니다.") + p("따라서 모든 대각선의 길이의 합은 8 × 3 + 6.9 × 6 = 24 + 41.4 = 65.4(cm)입니다."));
  }

  // 44
  {
    const V = [225, 48], TR = [592, 100], Rr = [725, 325], BR = [585, 525], BL = [178, 525], Ll = [35, 300], M = [370, 527];
    const circ = (q, s) => `<circle cx="${q[0]}" cy="${q[1]}" r="30" fill="#fff" stroke="#222" stroke-width="3"/>` + `<text x="${q[0]}" y="${q[1] + 10}" text-anchor="middle" font-size="30" font-weight="400" fill="#111" stroke="none">${s}</text>`;
    const arr = d => `<path d="${d}" fill="none" stroke="#222" stroke-width="3"/>`;
    const body = `<polygon points="${P([V, TR, Rr, BR, BL, Ll])}" stroke="#222" stroke-width="3.6" fill="none"/>` +
      [BL, M, BR, Rr].map(q => `<line x1="${V[0]}" y1="${V[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#222" stroke-width="3.6"/>`).join("") +
      arr("M158 232Q165 190 205 182") + arr("M268 360Q262 310 296 296") + arr("M385 362Q382 318 412 298") + arr("M498 262Q480 235 490 212") +
      circ([148, 268], "㉠") + circ([268, 392], "㉡") + circ([412, 396], "㉢") + circ([535, 300], "㉣");
    put(175, 44, "대각선이 아닌 선분 찾기",
      p("다음 도형에서 대각선이 아닌 것을 찾으세요.") + sv([0, 20, 760, 530], 250, "한 꼭짓점에서 선분을 그은 육각형", body),
      "㉡",
      p("대각선은 이웃하지 않은 두 꼭짓점을 이은 선분입니다.") +
      p("㉠, ㉢, ㉣이 가리키는 선분은 꼭짓점과 꼭짓점을 이었지만, ㉡이 가리키는 선분은 꼭짓점이 아닌 변 위의 점과 이었으므로 대각선이 아닙니다."));
  }

  // 45~48 사각형 가~마 (격자 한 칸 = 20)
  {
    const c = 20, X = (i, j) => [i * c, j * c];
    const A = [X(1, 4), X(2, 2), X(3, 1), X(4, 4)], B = [X(5, 1), X(7, 1), X(7, 4), X(5, 4)], C = [X(9, 1), X(10, 3), X(9, 5), X(8, 3)], D = [X(11, 2), X(13, 2), X(13, 4), X(11, 4)], E = [X(14, 1), X(16, 1), X(17, 4), X(15, 4)];
    let grid = "";
    for (let i = 0; i <= 18; i += 1) grid += `<line x1="${i * c}" y1="0" x2="${i * c}" y2="116" stroke="#222" stroke-width=".5" stroke-dasharray="3 2.5"/>`;
    for (let j = 0; j <= 5; j += 1) grid += `<line x1="0" y1="${j * c}" x2="360" y2="${j * c}" stroke="#222" stroke-width=".5" stroke-dasharray="3 2.5"/>`;
    grid += `<line x1="0" y1="116" x2="360" y2="116" stroke="#222" stroke-width=".5" stroke-dasharray="3 2.5"/>`;
    const body = grid + [A, B, C, D, E].map(a => pg(a, 1.5)).join("") + tx(58, 70, "가", 13) + tx(120, 64, "나", 13) + tx(180, 60, "다", 13) + tx(250, 70, "라", 13) + tx(317, 50, "마", 13);
    const fig = sv([-4, -4, 368, 124], 460, "격자 위의 사각형 가, 나, 다, 라, 마", body);
    const head = p("※ 다음 사각형을 보고 물음에 답하시오.") + fig;
    const note = p("격자 위에서 읽으면 가는 네 변의 길이가 모두 다른 사각형, 나는 가로 2칸·세로 3칸인 직사각형, 다는 두 대각선이 2칸·4칸인 마름모, 라는 한 변이 2칸인 정사각형, 마는 평행사변형입니다.");
    put(175, 45, "두 대각선의 길이가 같은 사각형 찾기", head + p("두 대각선의 길이가 같은 사각형을 모두 찾으세요."), "나, 라",
      note + p("두 대각선의 길이가 같은 사각형은 직사각형인 나와 정사각형인 라입니다. (가는 두 대각선의 길이가 다르고, 다 마름모와 마 평행사변형은 두 대각선의 길이가 다릅니다.)"));
    put(175, 46, "두 대각선이 서로 수직으로 만나는 사각형 찾기", head + p("두 대각선이 서로 수직으로 만나는 사각형을 모두 찾으세요."), "다, 라",
      note + p("두 대각선이 서로 수직으로 만나는 사각형은 마름모인 다와 정사각형인 라입니다."));
    put(175, 47, "두 대각선의 길이가 같고 서로 수직인 사각형 찾기", head + p("두 대각선의 길이가 같고 서로 수직으로 만나는 사각형을 모두 찾으세요."), "라",
      note + p("두 대각선의 길이가 같은 사각형은 나, 라이고 그중 두 대각선이 수직으로 만나는 사각형은 정사각형인 라뿐입니다."));
    put(175, 48, "두 대각선이 내각을 이등분하는 사각형 찾기", head + p("두 대각선이 사각형의 내각을 이등분하는 사각형을 모두 찾으세요."), "다, 라",
      note + p("대각선이 내각을 이등분하는 사각형은 마름모인 다와 정사각형인 라입니다. 직사각형인 나는 대각선이 내각을 이등분하지 않습니다."));
  }
})();

// 2026-12-20: 일품 4-2 · 6단원 다각형 — 확인학습 49~62번(교재 PDF 176~177쪽, 인쇄 187~188쪽): 모양 덮기·칠교.
// 키: 4-2i-u6-p{교재 PDF 쪽}-practice-{번호}. 그림은 한 변을 1(=s)로 놓은 좌표를 계산해 그린다(덮는 방법은 변이 맞물리도록 컴퓨터로 빈틈·겹침 없음을 확인한 값).
(() => {
  "use strict";
  const R = window.HSE_ILPUM42 = window.HSE_ILPUM42 || {};
  const SOL = {"t49":{"cells":20,"v":6,"pieces":[{"t":"rh","poly":[[0.5,0.866],[1.5,0.866],[2,0],[1,0]]},{"t":"hex","poly":[[2,1.732],[3,1.732],[3.5,0.866],[3,0],[2,0],[1.5,0.866]]},{"t":"trap","poly":[[5,0],[3,0],[3.5,0.866],[4.5,0.866]]},{"t":"trap","poly":[[6,1.732],[5,0],[4.5,0.866],[5,1.732]]},{"t":"trap","poly":[[0,1.732],[2,1.732],[1.5,0.866],[0.5,0.866]]},{"t":"trap","poly":[[3,1.732],[5,1.732],[4.5,0.866],[3.5,0.866]]}]},"t50a":[{"t":"tri","poly":[[0.5,0.866],[1.5,0.866],[1,0]]},{"t":"tri","poly":[[1,0],[1.5,0.866],[2,0]]},{"t":"trap","poly":[[3,1.732],[2,0],[1.5,0.866],[2,1.732]]},{"t":"trap","poly":[[0,1.732],[2,1.732],[1.5,0.866],[0.5,0.866]]}],"t50b":[{"t":"tri","poly":[[0.5,0.866],[1.5,0.866],[1,0]]},{"t":"rh","poly":[[2.5,0.866],[1.5,0.866],[1,0],[2,0]]},{"t":"rh","poly":[[0,1.732],[1,1.732],[1.5,0.866],[0.5,0.866]]},{"t":"trap","poly":[[1,1.732],[3,1.732],[2.5,0.866],[1.5,0.866]]}],"t53":{"cells":9,"v":3,"pieces":[{"t":"trap","poly":[[1.5,-2.598],[0.5,-0.866],[1.5,-0.866],[2,-1.732]]},{"t":"trap","poly":[[3,0],[2,-1.732],[1.5,-0.866],[2,0]]},{"t":"trap","poly":[[0,0],[2,0],[1.5,-0.866],[0.5,-0.866]]}]},"t55min":{"cells":10,"v":3,"pieces":[{"t":"rh","poly":[[-0.5,0.866],[0.5,0.866],[1,0],[0,0]]},{"t":"hex","poly":[[-0.5,2.598],[0.5,2.598],[1,1.732],[0.5,0.866],[-0.5,0.866],[-1,1.732]]},{"t":"rh","poly":[[1,3.464],[0,3.464],[-0.5,2.598],[0.5,2.598]]}]},"t55max":{"cells":10,"v":10,"pieces":[{"t":"tri","poly":[[-0.5,0.866],[0.5,0.866],[0,0]]},{"t":"tri","poly":[[0,0],[0.5,0.866],[1,0]]},{"t":"tri","poly":[[-1,1.732],[0,1.732],[-0.5,0.866]]},{"t":"tri","poly":[[-0.5,0.866],[0,1.732],[0.5,0.866]]},{"t":"tri","poly":[[0,1.732],[1,1.732],[0.5,0.866]]},{"t":"tri","poly":[[-1,1.732],[-0.5,2.598],[0,1.732]]},{"t":"tri","poly":[[-0.5,2.598],[0.5,2.598],[0,1.732]]},{"t":"tri","poly":[[0,1.732],[0.5,2.598],[1,1.732]]},{"t":"tri","poly":[[-0.5,2.598],[0,3.464],[0.5,2.598]]},{"t":"tri","poly":[[0,3.464],[1,3.464],[0.5,2.598]]}]},"t56b":{"cells":16,"v":5,"pieces":[{"t":"tri","poly":[[0,0],[0.5,0.866],[1,0]]},{"t":"hex","poly":[[1,1.732],[2,1.732],[2.5,0.866],[2,0],[1,0],[0.5,0.866]]},{"t":"trap","poly":[[4,0],[2,0],[2.5,0.866],[3.5,0.866]]},{"t":"trap","poly":[[4,1.732],[5,0],[4,0],[3.5,0.866]]},{"t":"trap","poly":[[2,1.732],[4,1.732],[3.5,0.866],[2.5,0.866]]}]},"t57":{"cells":14,"v":5,"pieces":[{"t":"tri","poly":[[-0.5,0.866],[0.5,0.866],[0,0]]},{"t":"hex","poly":[[-0.5,2.598],[0.5,2.598],[1,1.732],[0.5,0.866],[-0.5,0.866],[-1,1.732]]},{"t":"tri","poly":[[-2,3.464],[-1,3.464],[-1.5,2.598]]},{"t":"trap","poly":[[0.5,2.598],[-1.5,2.598],[-1,3.464],[0,3.464]]},{"t":"trap","poly":[[0,3.464],[2,3.464],[1.5,2.598],[0.5,2.598]]}]},"t58":{"cells":6,"v":2,"pieces":[{"t":"trap","poly":[[3.5,1.866],[1.5,1.866],[2,2.732],[3,2.732]]},{"t":"trap","poly":[[3.5,3.598],[4.5,1.866],[3.5,1.866],[3,2.732]]}]},"t59":{"cells":27,"v":7,"pieces":[{"t":"hex","poly":[[0,1.732],[1,1.732],[1.5,0.866],[1,0],[0,0],[-0.5,0.866]]},{"t":"trap","poly":[[3,0],[1,0],[1.5,0.866],[2.5,0.866]]},{"t":"trap","poly":[[-0.5,0.866],[-1.5,2.598],[-0.5,2.598],[0,1.732]]},{"t":"trap","poly":[[2.5,2.598],[1.5,0.866],[1,1.732],[1.5,2.598]]},{"t":"trap","poly":[[3.5,0.866],[1.5,0.866],[2,1.732],[3,1.732]]},{"t":"trap","poly":[[-0.5,2.598],[1.5,2.598],[1,1.732],[0,1.732]]},{"t":"trap","poly":[[4,1.732],[2,1.732],[2.5,2.598],[3.5,2.598]]}]},"t59tris":[[[3,0],[2.5,0.866],[3.5,0.866]],[[3.5,0.866],[3,1.732],[4,1.732]],[[4,1.732],[3.5,2.598],[4.5,2.598]]],"t60min":{"cells":36,"v":10,"pieces":[{"t":"rh","poly":[[-0.866,1.5],[-0.866,0.5],[-1.732,0],[-1.732,1]]},{"t":"hex","poly":[[0,0],[0,-1],[-0.866,-1.5],[-1.732,-1],[-1.732,0],[-0.866,0.5]]},{"t":"hex","poly":[[0.866,1.5],[0.866,0.5],[0,0],[-0.866,0.5],[-0.866,1.5],[0,2]]},{"t":"rh","poly":[[0.866,-1.5],[0,-1],[-0.866,-1.5],[0,-2]]},{"t":"hex","poly":[[1.732,0],[1.732,-1],[0.866,-1.5],[0,-1],[0,0],[0.866,0.5]]},{"t":"tri","poly":[[0.866,1.5],[1.732,1],[0.866,0.5]]},{"t":"trap","poly":[[0.866,0.5],[2.598,1.5],[2.598,0.5],[1.732,0]]},{"t":"hex","poly":[[3.464,0],[3.464,-1],[2.598,-1.5],[1.732,-1],[1.732,0],[2.598,0.5]]},{"t":"trap","poly":[[3.464,2],[3.464,0],[2.598,0.5],[2.598,1.5]]},{"t":"tri","poly":[[3.464,-1],[3.464,-2],[2.598,-1.5]]}]},"t60max":{"cells":36,"v":36,"pieces":[{"t":"tri","poly":[[-0.866,1.5],[-0.866,0.5],[-1.732,1]]},{"t":"tri","poly":[[-1.732,1],[-0.866,0.5],[-1.732,0]]},{"t":"tri","poly":[[-0.866,0.5],[-0.866,-0.5],[-1.732,0]]},{"t":"tri","poly":[[-1.732,0],[-0.866,-0.5],[-1.732,-1]]},{"t":"tri","poly":[[-0.866,-0.5],[-0.866,-1.5],[-1.732,-1]]},{"t":"tri","poly":[[0,2],[0,1],[-0.866,1.5]]},{"t":"tri","poly":[[-0.866,1.5],[0,1],[-0.866,0.5]]},{"t":"tri","poly":[[0,1],[0,0],[-0.866,0.5]]},{"t":"tri","poly":[[-0.866,0.5],[0,0],[-0.866,-0.5]]},{"t":"tri","poly":[[0,0],[0,-1],[-0.866,-0.5]]},{"t":"tri","poly":[[-0.866,-0.5],[0,-1],[-0.866,-1.5]]},{"t":"tri","poly":[[0,-1],[0,-2],[-0.866,-1.5]]},{"t":"tri","poly":[[0,2],[0.866,1.5],[0,1]]},{"t":"tri","poly":[[0.866,1.5],[0.866,0.5],[0,1]]},{"t":"tri","poly":[[0,1],[0.866,0.5],[0,0]]},{"t":"tri","poly":[[0.866,0.5],[0.866,-0.5],[0,0]]},{"t":"tri","poly":[[0,0],[0.866,-0.5],[0,-1]]},{"t":"tri","poly":[[0.866,-0.5],[0.866,-1.5],[0,-1]]},{"t":"tri","poly":[[0,-1],[0.866,-1.5],[0,-2]]},{"t":"tri","poly":[[0.866,1.5],[1.732,1],[0.866,0.5]]},{"t":"tri","poly":[[1.732,1],[1.732,0],[0.866,0.5]]},{"t":"tri","poly":[[0.866,0.5],[1.732,0],[0.866,-0.5]]},{"t":"tri","poly":[[1.732,0],[1.732,-1],[0.866,-0.5]]},{"t":"tri","poly":[[0.866,-0.5],[1.732,-1],[0.866,-1.5]]},{"t":"tri","poly":[[2.598,1.5],[2.598,0.5],[1.732,1]]},{"t":"tri","poly":[[1.732,1],[2.598,0.5],[1.732,0]]},{"t":"tri","poly":[[2.598,0.5],[2.598,-0.5],[1.732,0]]},{"t":"tri","poly":[[1.732,0],[2.598,-0.5],[1.732,-1]]},{"t":"tri","poly":[[2.598,-0.5],[2.598,-1.5],[1.732,-1]]},{"t":"tri","poly":[[3.464,2],[3.464,1],[2.598,1.5]]},{"t":"tri","poly":[[2.598,1.5],[3.464,1],[2.598,0.5]]},{"t":"tri","poly":[[3.464,1],[3.464,0],[2.598,0.5]]},{"t":"tri","poly":[[2.598,0.5],[3.464,0],[2.598,-0.5]]},{"t":"tri","poly":[[3.464,0],[3.464,-1],[2.598,-0.5]]},{"t":"tri","poly":[[2.598,-0.5],[3.464,-1],[2.598,-1.5]]},{"t":"tri","poly":[[3.464,-1],[3.464,-2],[2.598,-1.5]]}]},"t61":{"cells":35,"v":9,"pieces":[{"t":"rh","poly":[[-0.5,0.866],[0.5,0.866],[1,0],[0,0]]},{"t":"hex","poly":[[1,1.732],[2,1.732],[2.5,0.866],[2,0],[1,0],[0.5,0.866]]},{"t":"hex","poly":[[-0.5,2.598],[0.5,2.598],[1,1.732],[0.5,0.866],[-0.5,0.866],[-1,1.732]]},{"t":"rh","poly":[[2.5,2.598],[2,1.732],[2.5,0.866],[3,1.732]]},{"t":"hex","poly":[[1,3.464],[2,3.464],[2.5,2.598],[2,1.732],[1,1.732],[0.5,2.598]]},{"t":"hex","poly":[[-0.5,4.33],[0.5,4.33],[1,3.464],[0.5,2.598],[-0.5,2.598],[-1,3.464]]},{"t":"trap","poly":[[3.5,4.33],[2.5,2.598],[2,3.464],[2.5,4.33]]},{"t":"tri","poly":[[-1.5,4.33],[-0.5,4.33],[-1,3.464]]},{"t":"trap","poly":[[0.5,4.33],[2.5,4.33],[2,3.464],[1,3.464]]}]},"t62":[{"t":"rh","poly":[[-0.5,0.866],[0.5,0.866],[1,0],[0,0]]},{"t":"hex","poly":[[1,1.732],[2,1.732],[2.5,0.866],[2,0],[1,0],[0.5,0.866]]},{"t":"tri","poly":[[2,0],[2.5,0.866],[3,0]]},{"t":"trap","poly":[[-1,1.732],[1,1.732],[0.5,0.866],[-0.5,0.866]]}]};
  const S3 = Math.sqrt(3), H = S3 / 2, SQ2 = Math.SQRT2, S2 = 2 * SQ2;
  const fm = v => String(Math.round(v * 10) / 10);
  const GRAY = "#e3e3e3", DARK = "#cfcfcf", ANS = "#ececec";
  const p = s => `<p>${s}</p>`;
  const sv = (vb, max, label, body) => `<svg viewBox="${vb.map(fm).join(" ")}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const P = a => a.map(q => fm(q[0]) + "," + fm(q[1])).join(" ");
  const tx = (x, y, s, fs = 12) => `<text x="${fm(x)}" y="${fm(y + fs * 0.36)}" font-size="${fs}" text-anchor="middle" fill="#111" stroke="none" font-weight="400">${s}</text>`;
  const mp = (pts, k, ox, oy) => pts.map(q => [ox + k * q[0], oy + k * q[1]]);
  const shift = (pts, c) => pts.map(q => [q[0] + c[0], q[1] + c[1]]);
  const cen = pts => [pts.reduce((a, q) => a + q[0], 0) / pts.length, pts.reduce((a, q) => a + q[1], 0) / pts.length];
  const rotP = (pts, deg, c = [0, 0]) => pts.map(q => { const a = deg * Math.PI / 180, x = q[0] - c[0], y = q[1] - c[1]; return [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)]; });
  const gp = (pts, w = 1.4, fill = GRAY) => `<polygon points="${P(pts)}" stroke="#222" stroke-width="${w}" fill="${fill}"/>`;
  const bbox = (pts, m) => {
    const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]);
    const x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
    return [x0, y0, Math.max(...xs) + m - x0, Math.max(...ys) + m - y0];
  };
  // defs: [이름, 꼭짓점들(단위 좌표), 글자 위치?, 채움?]
  const drawSet = (defs, k, ox, oy, fs = 12, fill = GRAY, w = 1.3) => defs.map(d => {
    const pts = mp(d[1], k, ox, oy), c = d[2] ? [ox + k * d[2][0], oy + k * d[2][1]] : cen(pts);
    return gp(pts, w, d[3] || fill) + (d[0] ? tx(c[0], c[1], d[0], d[4] || fs) : "");
  }).join("");
  // 흰 바탕 도형: 여러 조각의 바깥 둘레만 굵은 선으로(안쪽 이음선은 그리지 않는다)
  const outline = (shapes, k, ox, oy, w = 1.6) => {
    const pts = shapes.map(s => mp(s, k, ox, oy));
    return pts.map(a => `<polygon points="${P(a)}" fill="#222" stroke="#222" stroke-width="${2 * w}" stroke-linejoin="round"/>`).join("") +
      pts.map(a => `<polygon points="${P(a)}" fill="#fff" stroke="#fff" stroke-width=".6"/>`).join("");
  };
  const arrowR = (x0, x1, y) => `<line x1="${x0}" y1="${y}" x2="${x1 - 5}" y2="${y}" stroke="#222" stroke-width="2"/><polygon points="${x1},${y} ${x1 - 8},${y - 5} ${x1 - 8},${y + 5}" fill="#222" stroke="none"/>`;

  // 한 변이 1인 모양 조각(중심 기준)
  const SHP = {
    hex: [[-1, 0], [-.5, -H], [.5, -H], [1, 0], [.5, H], [-.5, H]],
    thin: [[0, -Math.cos(Math.PI / 12)], [Math.sin(Math.PI / 12), 0], [0, Math.cos(Math.PI / 12)], [-Math.sin(Math.PI / 12), 0]],
    trap: [[-1, H / 2], [1, H / 2], [.5, -H / 2], [-.5, -H / 2]],
    sqr: [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]],
    par: [[-.75, H / 2], [.25, H / 2], [.75, -H / 2], [-.25, -H / 2]],
    tri: [[-.5, H / 2], [.5, H / 2], [0, -H / 2]]
  };
  const setBox = (k, ox, oy, w, h, defs, fs = 12) => `<rect x="${ox}" y="${oy}" width="${fm(w * k)}" height="${fm(h * k)}" rx="8" fill="none" stroke="#222" stroke-width="1.3"/>` +
    drawSet(defs.map(d => [d[0], shift(SHP[d[1]], d[2]), null, d[3], d[1] === "thin" ? fs - 4 : d[1] === "tri" ? fs - 2 : fs]), k, ox, oy, fs);
  const SET6 = [["가", "hex", [1.25, 1.15]], ["나", "thin", [2.95, 1.15]], ["다", "trap", [4.7, 1.15]], ["라", "sqr", [1.15, 3.1]], ["마", "par", [3.0, 3.1]], ["바", "tri", [4.7, 3.1]]];
  const SET5 = [["가", "hex", [1.25, 1.5], DARK], ["나", "trap", [3.55, .85], DARK], ["다", "tri", [5.3, .85], DARK], ["라", "sqr", [3.3, 2.3], DARK], ["마", "par", [5.1, 2.3], DARK]];
  const SET56 = [["가", "tri", [1.0, 1.0], DARK], ["나", "trap", [3.0, 1.0], DARK], ["다", "par", [5.0, 1.0], DARK], ["라", "thin", [1.0, 2.9], "#fff"], ["마", "sqr", [3.0, 2.9], DARK], ["바", "hex", [5.1, 2.9], "#f4f4f4"]];
  const NAMES = {
    A: { hex: "가", thin: "나", trap: "다", sq: "라", rh: "마", tri: "바" },
    B: { hex: "가", trap: "나", tri: "다", sq: "라", rh: "마" },
    C: { tri: "가", trap: "나", rh: "다", thin: "라", sq: "마", hex: "바" }
  };
  // 정답 그림: 조각 목록 [{t, poly}] (단위 좌표)
  const tiles = (list, names, k, ox, oy, fs = 11, fill = ANS) => list.map(pc => {
    const pts = mp(pc.poly, k, ox, oy), c = cen(pts), small = pc.t === "thin" || pc.t === "tri";
    return gp(pts, 1.3, fill) + (names && names[pc.t] ? tx(c[0], c[1], names[pc.t], small ? fs - 2 : fs) : "");
  }).join("");
  const allPts = list => list.flatMap(pc => pc.poly);
  const count = (list) => { const m = {}; list.forEach(pc => { m[pc.t] = (m[pc.t] || 0) + 1; }); return m; };
  const cntText = (list, names) => Object.entries(count(list)).map(([t, n]) => `${names[t]} ${n}개`).join(", ");
  const lat = (t, poly) => ({ t, poly });

  const put = (pdfPage, number, name, prompt, answer, solution, extra) => {
    R[`4-2i-u6-p${pdfPage}-practice-${number}`] = Object.assign({ unit: 6, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${number}`, section: "practice", group: "확인학습", name, prompt, answer, solution }, extra || {});
  };
  const frame = (list, k, m = 6) => { const b = bbox(allPts(list), 0); return { vb: [0, 0, b[2] * k + 2 * m, b[3] * k + 2 * m], ox: m - b[0] * k, oy: m - b[1] * k }; };
  const ansFig = (list, names, k, label, max, fs = 11) => { const f = frame(list, k); return sv(f.vb, max, label, tiles(list, names, k, f.ox, f.oy, fs)); };

  // ---------- 49 ----------
  const T49 = [[1, 0], [5, 0], [6, 2 * H], [0, 2 * H]];
  {
    const k = 22, bx = 4, by = 4, setW = 6.3 * k, tx0 = bx + setW + 22, ty0 = by + 4.1 * k / 2 - H * k;
    put(176, 49, "여섯 가지 모양 조각으로 사다리꼴 덮기",
      p("다음 모양 조각을 이용하여 오른쪽 사다리꼴을 빈틈없이 덮으세요. (단, 모양 조각은 여러 번 사용할 수 있습니다.)") +
      sv([0, 0, tx0 + 6 * k + 6, 4.1 * k + 10], 420, "여섯 가지 모양 조각과 덮을 사다리꼴", setBox(k, bx, by, 6.3, 4.1, SET6, 11) + outline([T49], k, tx0, ty0)),
      "풀이 참조",
      p("사다리꼴은 변의 길이가 위 4, 아래 6, 비스듬한 변 2이고 모든 각이 60° 또는 120°입니다. 정삼각형 바의 한 변을 1로 보면 이 사다리꼴은 바 20개의 넓이와 같습니다.") +
      p("정육각형 가 1개(바 6개), 사다리꼴 다 4개(바 12개), 마름모 마 1개(바 2개)를 변이 맞게 놓으면 6 + 12 + 2 = 20으로 빈틈없이 덮을 수 있습니다. 다른 방법도 있습니다."),
      { answerVisual: ansFig(SOL.t49.pieces, NAMES.A, 30, "여섯 가지 모양 조각 중 가, 다, 마로 덮은 사다리꼴", 330) });
  }
  // ---------- 50 ----------
  {
    const k = 40, bx = 4, by = 4, W = 6.3 * k;
    const T50 = [[1, 0], [2, 0], [3, 2 * H], [0, 2 * H]];
    const px = [10, 160], ty = by + 4.1 * 22 + 40;
    const head = `<line x1="4" y1="${ty - 28}" x2="296" y2="${ty - 28}" stroke="#222" stroke-width="1.6"/>` + tx(77, ty - 16, "방법 1", 12) + tx(227, ty - 16, "방법 2", 12) +
      `<line x1="4" y1="${ty - 6}" x2="296" y2="${ty - 6}" stroke="#222" stroke-width="1"/><line x1="150" y1="${ty - 28}" x2="150" y2="${ty + 96}" stroke="#222" stroke-width="1"/>` +
      `<line x1="4" y1="${ty + 96}" x2="296" y2="${ty + 96}" stroke="#222" stroke-width="1"/>`;
    put(176, 50, "여섯 가지 모양 조각으로 사다리꼴을 두 가지 방법으로 만들기",
      p("위의 모양 조각을 사용하여 두 가지 방법으로 사다리꼴을 만들어 보세요. (모양 조각은 49번의 모양 조각입니다.)") +
      sv([0, 0, 300, ty + 102], 380, "49번의 모양 조각과 만들 사다리꼴 두 개", setBox(22, 4, 4, 6.3, 4.1, SET6, 11) + head + outline([T50], k, 150 / 2 - 1.5 * k + 0, ty + 10) + outline([T50], k, 225 - 1.5 * k, ty + 10)),
      "풀이 참조 (예: 방법 1 - 다 2개, 바 2개 / 방법 2 - 마 2개, 다 1개, 바 1개)",
      p("사다리꼴은 위 1, 아래 3, 비스듬한 변 2이므로 정삼각형 바 8개와 넓이가 같습니다.") +
      p("방법 1: 사다리꼴 다 2개(바 6개)와 정삼각형 바 2개로 덮습니다. 방법 2: 마름모 마 2개(바 4개), 사다리꼴 다 1개(바 3개), 정삼각형 바 1개로 덮습니다. 이 밖의 방법도 모두 정답입니다."),
      { answerVisual: (() => {
        const kk = 36, f = (l) => tiles(l, NAMES.A, kk, 0, 0, 12);
        const a = SOL.t50a, b = SOL.t50b;
        return sv([0, 0, 300, 100], 380, "두 가지 방법으로 만든 사다리꼴", `<g transform="translate(10 12)">${tiles(a, NAMES.A, kk, 0, 0, 12)}</g><g transform="translate(160 12)">${tiles(b, NAMES.A, kk, 0, 0, 12)}</g>`) ;
      })() });
  }
  // ---------- 51, 54 칠교판 ----------
  const BOARD_51 = [["가", [[0, 0], [4, 4], [0, 8]]], ["나", [[0, 0], [8, 0], [4, 4]]], ["다", [[4, 4], [6, 2], [6, 6]]], ["라", [[6, 2], [8, 0], [8, 4], [6, 6]]],
    ["마", [[4, 4], [6, 6], [4, 8], [2, 6]]], ["바", [[0, 8], [2, 6], [4, 8]]], ["사", [[8, 4], [8, 8], [4, 8]]]];
  const BOARD_54 = [["가", [[0, 0], [8, 0], [4, 4]]], ["나", [[0, 0], [4, 4], [0, 8]]], ["다", [[6, 2], [8, 0], [8, 4], [6, 6]]], ["라", [[4, 4], [6, 2], [6, 6]]],
    ["마", [[4, 4], [6, 6], [4, 8], [2, 6]]], ["바", [[0, 8], [2, 6], [4, 8]]], ["사", [[8, 4], [8, 8], [4, 8]]]];
  const boardFrame = (k, ox, oy) => `<rect x="${ox}" y="${oy}" width="${8 * k}" height="${8 * k}" fill="none" stroke="#222" stroke-width="1.6"/>`;
  {
    const k = 15, ox = 6, oy = 6, bx = ox + 8 * k + 50;
    const body = boardFrame(k, ox, oy) + drawSet(BOARD_51, k, ox, oy, 12, GRAY, 1.1) + arrowR(ox + 8 * k + 12, ox + 8 * k + 38, oy + 4 * k) +
      `<rect x="${bx}" y="${oy - 2}" width="${8 * k + 4}" height="${8 * k + 4}" rx="12" fill="none" stroke="#222" stroke-width="1.3"/>`;
    // 한 변이 4√2 인 정사각형: 마름모 모양 해를 45° 돌려 바로 세운다
    const sol = [["다", [[0, 4], [2, 2], [2, 6]]], ["마", [[2, 2], [4, 0], [6, 2], [4, 4]]], ["라", [[4, 4], [2, 2], [2, 6], [4, 8]]], ["바", [[4, 4], [6, 2], [8, 4]]], ["사", [[4, 8], [8, 4], [4, 4]]]];
    const turned = sol.map(d => [d[0], rotP(d[1], 45, [4, 4])]);
    const kk = 24, sq = 4 * SQ2, off = 4 - sq / 2;
    const fig = sv([0, 0, sq * kk + 20, sq * kk + 20], 230, "다, 라, 마, 바, 사 다섯 조각으로 만든 정사각형", drawSet(turned.map(d => [d[0], d[1].map(q => [q[0] - off, q[1] - off])]), kk, 10, 10, 13, ANS, 1.4));
    put(176, 51, "칠교판 7조각 중 5조각으로 정사각형 만들기",
      p("다음 도형 판에서 5조각을 골라 정사각형을 만들어 보세요.") +
      sv([0, 0, bx + 8 * k + 10, 8 * k + 14], 400, "일곱 조각으로 나뉜 도형 판과 정사각형을 만들 빈 칸", body),
      "다, 라, 마, 바, 사 (그림 참조)",
      p("도형 판의 넓이를 64칸으로 보면 조각 가, 나, 다, 라, 마, 바, 사의 넓이는 각각 16, 16, 4, 8, 8, 4, 8칸입니다.") +
      p("5조각의 넓이의 합이 32칸이면 한 변이 4√2인 정사각형이 되므로, 큰 삼각형 가와 나를 뺀 다, 라, 마, 바, 사 5조각(4 + 8 + 8 + 4 + 8 = 32칸)을 사용합니다.") +
      p("한 변이 4√2인 정사각형의 오른쪽 위에 정사각형 마를 놓고, 그 아래에 작은 삼각형 바, 맨 아래에 삼각형 사, 왼쪽에 평행사변형 라와 작은 삼각형 다를 놓으면 정사각형이 됩니다."),
      { answerVisual: fig });
  }
  // ---------- 52 ----------
  {
    const k = 30, hx = [[1, 0], [.5, H], [-.5, H], [-1, 0], [-.5, -H], [.5, -H]];
    const circ = (x, y, s) => `<circle cx="${fm(x)}" cy="${fm(y)}" r="8" fill="none" stroke="#222" stroke-width="1"/>` + tx(x, y, s, 10);
    const boxY = 100, boxW = 330, boxH = 118;
    const thin = rotP(SHP.thin, 49);
    const body = outline([mp(hx, 1, 0, 0)], k, 255, 50) +
      `<rect x="6" y="${boxY}" width="${boxW}" height="${boxH}" rx="8" fill="none" stroke="#222" stroke-width="1.3"/>` +
      circ(24, boxY + 20, "㉠") + gp(mp(SHP.tri, 36, 90, boxY + 34), 1.3, DARK) +
      circ(190, boxY + 20, "㉡") + gp(mp(thin, 36, 260, boxY + 38), 1.3, "#fff") +
      circ(24, boxY + 76, "㉢") + gp(mp(SHP.sqr, 36, 90, boxY + 84), 1.3, DARK) +
      circ(190, boxY + 76, "㉣") + gp(mp(SHP.trap, 36, 260, boxY + 88), 1.3, DARK);
    const hexSix = [0, 1, 2, 3, 4, 5].map(i => lat("tri", [[0, 0], hx[i], hx[(i + 1) % 6]]));
    const twoTrap = [lat("trap", [[-.5, -H], [.5, -H], [1, 0], [-1, 0]]), lat("trap", [[-1, 0], [1, 0], [.5, H], [-.5, H]])];
    const f1 = tiles(hexSix, null, 36, 40, 36), f2 = tiles(twoTrap, null, 36, 160, 36);
    put(176, 52, "한 가지 모양 조각만으로 정육각형 덮기",
      p("한 가지 모양 조각만 사용하여 오른쪽 모양을 덮을 때 겹치지 않게 빈틈없이 덮을 수 있는 모양 조각을 모두 찾아 기호를 쓰세요.") +
      sv([0, 0, 345, boxY + boxH + 8], 420, "정육각형과 네 가지 모양 조각 ㉠, ㉡, ㉢, ㉣", body),
      "㉠, ㉣",
      p("정육각형의 한 변의 길이를 1로 보면 정육각형은 한 변이 1인 정삼각형 6개로 나뉩니다. ㉠은 정삼각형 6개로, ㉣은 사다리꼴 2개로 빈틈없이 덮을 수 있습니다.") +
      p("㉢ 정사각형은 직각이 있어 정육각형의 120° 꼭짓점을 빈틈없이 채울 수 없습니다. ㉡ 마름모는 넓이가 정삼각형의 약 1.15배(정육각형 넓이의 약 0.19배)여서 몇 개로도 정육각형의 넓이와 딱 맞출 수 없어 덮을 수 없습니다."),
      { answerVisual: sv([0, 0, 260, 90], 340, "㉠ 6개로 덮은 정육각형과 ㉣ 2개로 덮은 정육각형", f1 + f2 + tx(76, 80, "㉠ 6개", 12) + tx(196, 80, "㉣ 2개", 12)) });
  }
  // ---------- 53 ----------
  {
    const k = 40, tri = [[0, 0], [3, 0], [1.5, -3 * H]], T53 = [[1.5, -3 * H], [3, 0], [3, 1], [0, 1], [0, 0]];
    const ox = 6, oy = 8, setH = 3.9 * 22, ty = oy + setH + 14 + 3 * H * k;
    const sqs = [0, 1, 2].map(i => lat("sq", [[i, 0], [i + 1, 0], [i + 1, 1], [i, 1]]));
    const sol = [...SOL.t53.pieces, ...sqs];
    const f = frame(sol, 36, 8);
    put(176, 53, "조각 수가 가장 적도록 집 모양 만들기",
      p("사용된 모양 조각의 개수가 최소가 되도록 하여 아래쪽 모양을 만들어 보세요. (단, 한 가지 모양 조각을 여러 번 사용해도 됩니다.)") +
      sv([0, 0, 300, setH + 14 + (3 * H + 1) * k + 12], 360, "다섯 가지 모양 조각과 만들 집 모양", setBox(22, 4, 4, 7, 3.9, SET5, 11) + outline([T53], k, 150 - 1.5 * k, ty)),
      "6개 (나 3개, 라 3개)",
      p("한 변이 1인 정삼각형 모양을 단위로 보면 아래쪽은 가로 3, 세로 1인 직사각형이고 위쪽은 한 변이 3인 정삼각형입니다.") +
      p("직사각형의 아래쪽 두 꼭짓점은 직각이므로 직각이 있는 조각은 정사각형 라뿐입니다. 가운데 빈 곳도 모서리가 직각이므로 라 3개를 가로로 놓아야 하고, 이것보다 적게 놓을 수 없습니다.") +
      p("위쪽 정삼각형(넓이는 작은 정삼각형 9개)은 사다리꼴 나 3개(3 + 3 + 3 = 9)로 덮을 수 있고, 가능한 모든 놓는 방법을 따져 보면 3개보다 적게는 덮을 수 없습니다. 따라서 라 3개, 나 3개로 모두 6개가 필요합니다."),
      { answerVisual: sv(f.vb, 280, "라 3개와 나 3개로 만든 집 모양", tiles(sol, NAMES.B, 36, f.ox, f.oy, 12)) });
  }
  // ---------- 54 ----------
  {
    const k = 12, ox = 6, oy = 8, bx = ox + 8 * k + 44;
    const brim = [[2, 0], [6, 0], [8, 2], [0, 2]], stem = [[4 - SQ2, 2], [4 + SQ2, 2], [4 + SQ2, 2 + S2], [4 - SQ2, 2 + S2]];
    const body = boardFrame(k, ox, oy) + drawSet(BOARD_54, k, ox, oy, 11, GRAY, 1.1) + arrowR(ox + 8 * k + 10, ox + 8 * k + 34, oy + 4 * k) + outline([brim, stem], k, bx, oy + 8);
    const kk = 30, fig = [["다", brim.length ? [[2, 0], [6, 0], [4, 2], [0, 2]] : null], ["라", [[6, 0], [8, 2], [4, 2]]], ["마", stem]];
    const ans = sv([0, 0, 8 * kk + 16, (2 + S2) * kk + 16], 280, "다, 라, 마 세 조각으로 만든 모양", drawSet(fig, kk, 8, 8, 14, ANS, 1.4));
    put(176, 54, "칠교판 서로 다른 3조각으로 모양 만들기",
      p("왼쪽 칠교판 조각 중 서로 다른 3개의 조각을 사용하여 오른쪽 모양을 만들어 보세요.") +
      sv([0, 0, bx + 8 * k + 12, 8 * k + 16], 400, "일곱 조각으로 나뉜 칠교판과 만들 모양", body),
      "다, 라, 마 (라 대신 바도 가능)",
      p("칠교판 한 변을 8칸으로 보면 위쪽은 아랫변 8, 윗변 4, 높이 2인 사다리꼴(넓이 12), 아래쪽은 한 변이 2√2인 정사각형(넓이 8)입니다.") +
      p("정사각형은 조각 마와 같고, 사다리꼴은 평행사변형 다(넓이 8)와 작은 직각이등변삼각형 라 또는 바(넓이 4)로 나눌 수 있습니다. 따라서 다, 라(또는 바), 마 3조각으로 만들 수 있습니다."),
      { answerVisual: ans });
  }
  // ---------- 55 ----------
  const FISH = {
    body: [[0, 0], [1, 0], [.5, H], [1, 2 * H], [.5, 3 * H], [1, 4 * H], [0, 4 * H], [-1, 2 * H]],
    tri: [[-1, 2 * H - .5], [-1, 2 * H + .5], [-1 - H, 2 * H]],
    thin: [[1, 2 * H], [1 + Math.sin(Math.PI / 12), 2 * H - Math.cos(Math.PI / 12)], [1 + 2 * Math.sin(Math.PI / 12), 2 * H], [1 + Math.sin(Math.PI / 12), 2 * H + Math.cos(Math.PI / 12)]]
  };
  {
    const k = 30, row = [["", "tri", [1, 1.0], "#777"], ["", "trap", [3.0, 1.0], "#777"], ["", "par", [5.1, 1.0], "#777"], ["", "thin", [6.6, 1.0], "#fff"], ["", "sqr", [8.0, 1.0], "#777"], ["", "hex", [10.0, 1.0], "#fff"]];
    const rowD = row.map(d => [d[0], d[1], d[2], d[3] === "#777" ? DARK : d[3]]);
    const body = outline([FISH.body, FISH.tri, FISH.thin], k, 120, 18) + setBox(k, 6, 160, 11.4, 2.2, rowD, 11);
    const fm2 = SOL.t55min, fx = SOL.t55max;
    const tri = lat("tri", FISH.tri), thin = lat("thin", FISH.thin);
    const minL = [...fm2.pieces, tri, thin], maxL = [...fx.pieces, tri, thin];
    const f = frame(maxL, 26, 6);
    put(176, 55, "모양 조각으로 물고기 모양을 만들 때 가장 많이와 가장 적게 사용한 개수의 합",
      p("모양 조각을 사용하여 오른쪽 모양을 만들려고 한다. 모양 조각을 가장 많이 사용하여 만들 때와 가장 적게 사용하여 만들 때의 모양 조각의 개수의 합을 구하세요. (단, 같은 모양 조각을 여러 개 사용할 수 있다.)") +
      sv([0, 0, 360, 228], 420, "여섯 가지 모양 조각과 만들 물고기 모양", body),
      "17개",
      p("물고기 모양을 한 변이 1인 조각으로 나누어 봅니다. 왼쪽의 작은 정삼각형 부분과 오른쪽의 가는 마름모 부분은 각각 정삼각형 조각 1개, 가는 마름모 조각 1개로만 만들 수 있습니다.") +
      p("가운데 몸통은 정삼각형 10칸의 넓이입니다. 가장 많이 쓰려면 가장 작은 정삼각형 10개로 덮으면 되므로 모두 10 + 2 = 12개이고, 가장 적게 쓰려면 정육각형 1개(6칸)와 마름모 2개(4칸)로 덮으면 3 + 2 = 5개이며 이보다 적게는 덮을 수 없습니다.") +
      p("따라서 가장 많이 사용한 개수와 가장 적게 사용한 개수의 합은 12 + 5 = 17(개)입니다."),
      { answerVisual: sv([0, 0, 2 * (f.vb[2]) + 30, f.vb[3] + 22], 400, "가장 적게 쓴 모양(5개)과 가장 많이 쓴 모양(12개)",
        `<g transform="translate(0 20)">${tiles(minL, null, 26, f.ox, f.oy)}</g><g transform="translate(${f.vb[2] + 30} 20)">${tiles(maxL, null, 26, f.ox, f.oy)}</g>` + tx(f.vb[2] / 2, 8, "가장 적게: 5개", 12) + tx(f.vb[2] * 1.5 + 30, 8, "가장 많이: 12개", 12)) });
  }
  // ---------- 56~58 (칠교·모양 조각으로 만들기) ----------
  const HEAD56 = p("아래 모양 조각을 사용하여 다음 모양을 만들어 보세요. (단, 한 가지 모양 조각을 여러 번 사용해도 됩니다.)");
  const set56 = sv([0, 0, 6.6 * 24 + 8, 4.0 * 24 + 8], 330, "여섯 가지 모양 조각", setBox(24, 4, 4, 6.6, 4.0, SET56, 11));
  const HEXC = (c) => shift(SHP.hex, c);
  const fig56a = (() => {
    const hex1 = lat("hex", HEXC([0, 0])), tris = [
      [[-.5, -H], [.5, -H], [0, -2 * H]], [[-1, 0], [-.5, -H], [-1.5, -H]], [[.5, -H], [1, 0], [1.5, -H]], [[-1, 0], [-.5, H], [-1.5, H]], [[1, 0], [1.5, H], [.5, H]]].map(q => lat("tri", q));
    const sq = lat("sq", [[-.5, H], [.5, H], [.5, H + 1], [-.5, H + 1]]), hex2 = lat("hex", HEXC([0, 1 + 2 * H]));
    // 오른쪽 날개: R, R+v, B+v, B  (v = (H, -.5))
    const R1 = [1, 1 + 2 * H], B1 = [.5, 1 + 3 * H], v = [H, -.5];
    const wR = lat("thin", [R1, [R1[0] + v[0], R1[1] + v[1]], [B1[0] + v[0], B1[1] + v[1]], B1]);
    const R2 = [-1, 1 + 2 * H], B2 = [-.5, 1 + 3 * H], v2 = [-H, -.5];
    const wL = lat("thin", [R2, [R2[0] + v2[0], R2[1] + v2[1]], [B2[0] + v2[0], B2[1] + v2[1]], B2]);
    return [hex1, ...tris, sq, hex2, wR, wL];
  })();
  const fig56b = (() => {
    const boat = SOL.t56b.pieces;
    const sq = lat("sq", [[3, -1], [4, -1], [4, 0], [3, 0]]), tr = lat("tri", [[3, -1], [4, -1], [3.5, -1 - H]]);
    const c = Math.cos(Math.PI / 12), s = Math.sin(Math.PI / 12), by = -1 - H;
    const th = lat("thin", [[3.5, by], [3.5 + s, by - c], [3.5, by - 2 * c], [3.5 - s, by - c]]);
    return [...boat, sq, tr, th];
  })();
  const fig57 = (() => {
    const c = Math.cos(Math.PI / 12), s = Math.sin(Math.PI / 12), y0 = 4 * H + 1;
    return [...SOL.t57.pieces, lat("sq", [[-.5, 4 * H], [.5, 4 * H], [.5, y0], [-.5, y0]]), lat("thin", [[0, y0], [s, y0 + c], [0, y0 + 2 * c], [-s, y0 + c]])];
  })();
  const fig58 = (() => {
    const c = Math.cos(Math.PI / 12), s = Math.sin(Math.PI / 12);
    const ear1 = lat("thin", [[0, 0], [.5, H], [.5, 1 + H], [0, 1]]), ear2 = lat("thin", [[2, 0], [1.5, H], [1.5, 1 + H], [2, 1]]);
    const sq = lat("sq", [[.5, H], [1.5, H], [1.5, 1 + H], [.5, 1 + H]]);
    const X = [2, 1 + 2 * H], U = [3, 1 + 2 * H], v = [-H, .5];
    const leg = lat("thin", [[X[0] + v[0], X[1] + v[1]], [U[0] + v[0], U[1] + v[1]], U, X]);
    return [ear1, ear2, sq, ...SOL.t58.pieces, leg];
  })();
  const outlineOf = (list, k, ox, oy) => outline(list.map(pc => pc.poly), k, ox, oy);
  const showFig = (list, k, label, max) => { const f = frame(list, k, 10); return sv(f.vb, max, label, outlineOf(list, k, f.ox, f.oy)); };
  const ansFigC = (list, k, label, max) => ansFig(list, NAMES.C, k, label, max, 11);
  {
    const a = frame(fig56a, 28, 10), b = frame(fig56b, 22, 10);
    const body = `<g>${outlineOf(fig56a, 28, a.ox, a.oy)}</g>` + `<g transform="translate(${a.vb[2] + 20} 0)">${outlineOf(fig56b, 22, b.ox, b.oy + (a.vb[3] - b.vb[3]))}</g>` + tx(8, 10, "(1)", 12) + tx(a.vb[2] + 28, 10, "(2)", 12);
    put(177, 56, "모양 조각으로 닻과 배 모양 만들기",
      HEAD56 + set56 + sv([0, 0, a.vb[2] + 20 + b.vb[2], Math.max(a.vb[3], b.vb[3])], 480, "만들 모양 (1)과 (2)", body),
      "(1) 바 2개, 가 5개, 마 1개, 라 2개 (2) 바 1개, 가 2개, 나 3개, 마 1개, 라 1개 — 그림 참조",
      p("(1) 별 모양 부분은 정육각형 바 1개를 가운데에 놓고 둘레에 정삼각형 가 5개를 붙입니다(아래쪽은 기둥과 이어집니다). 기둥은 정사각형 마 1개, 그 아래는 정육각형 바 1개이고, 바의 왼쪽·오른쪽 아래 변에 가는 마름모 라를 하나씩 붙입니다.") +
      p("(2) 배 아랫부분은 위쪽 변이 5, 아래쪽 변이 3, 비스듬한 변이 2인 사다리꼴로 정삼각형 가, 정육각형 바, 사다리꼴 나로 덮습니다. 위쪽에는 정사각형 마를 놓고 그 위에 정삼각형 가, 맨 위에 가는 마름모 라를 올립니다."),
      { answerVisual: sv([0, 0, 2 * 190 + 30, 260], 470, "(1)과 (2)를 조각으로 나타낸 그림",
        `<g>${tiles(fig56a, NAMES.C, 26, frame(fig56a, 26, 10).ox, frame(fig56a, 26, 10).oy, 10)}</g>` +
        `<g transform="translate(${190 + 30} 0)">${tiles(fig56b, NAMES.C, 20, frame(fig56b, 20, 10).ox, frame(fig56b, 20, 10).oy + 40, 10)}</g>`) });
  }
  put(177, 57, "모양 조각으로 로켓 모양 만들기",
    HEAD56 + set56 + showFig(fig57, 28, "만들 모양", 260),
    "풀이 참조",
    p("가운데 줄은 정삼각형·사다리꼴·정육각형의 변을 맞추어 이어 붙이고, 아래에는 정사각형 마 1개와 가는 마름모 라 1개를 붙입니다. 아래 그림은 한 가지 방법입니다."),
    { answerVisual: ansFigC(fig57, 28, "조각으로 나타낸 모양", 260) });
  put(177, 58, "모양 조각으로 고양이 모양 만들기",
    HEAD56 + set56 + showFig(fig58, 28, "만들 모양", 360),
    "풀이 참조",
    p("머리는 정사각형 마 1개와 양쪽의 가는 마름모 라 2개, 몸통은 사다리꼴 나 2개, 다리는 가는 마름모 라 1개로 만듭니다. 아래 그림은 한 가지 방법입니다."),
    { answerVisual: ansFigC(fig58, 28, "조각으로 나타낸 모양", 360) });
  // ---------- 59~62 ----------
  const tileFig = (list, k, label, max, extra = "", fs = 11) => { const f = frame(list, k, 8); return sv(f.vb, max, label, tiles(list, NAMES.A, k, f.ox, f.oy, fs) + extra); };
  {
    const k = 20, T59 = [[0, 0], [3, 0], [4.5, 3 * H], [-1.5, 3 * H]], ts = SOL.t59tris, bx = 4, by = 4, setW = 6.3 * k, tx0 = bx + setW + 24 + 1.5 * k, ty0 = 14;
    const trisDraw = ts.map(t => gp(mp(t, k, tx0, ty0), 1.3, DARK) + tx(...(c => [c[0], c[1] + 3])(cen(mp(t, k, tx0, ty0))), "바", 9)).join("");
    const all = [...SOL.t59.pieces, ...ts.map(t => lat("tri", t))];
    put(177, 59, "모양 조각으로 사다리꼴 모양을 가장 적게 덮기",
      p("다음과 같은 여러 가지 모양 조각을 사용하여 오른쪽 도형을 덮으려고 한다. 모양 조각을 가장 적게 사용하여 덮으려면 모양 조각은 몇 개가 필요한가?") +
      sv([0, 0, tx0 + 4.5 * k + 6, 4.1 * k + 12], 460, "여섯 가지 모양 조각과 바 조각 3개가 놓인 도형", setBox(k, bx, by, 6.3, 4.1, SET6, 10) + outline([T59], k, tx0, ty0) + trisDraw),
      "10개",
      p("도형은 한 변이 1인 정삼각형 27개의 넓이이고, 오른쪽 가장자리의 바 3개는 이미 놓여 있으므로 남은 24칸을 덮어야 합니다.") +
      p("남은 곳은 정육각형 가 1개(6칸)와 사다리꼴 다 6개(3칸씩 18칸)로 덮을 수 있고, 가능한 방법을 모두 따져 보면 7개보다 적은 조각으로는 덮을 수 없습니다. 따라서 바 3개를 합하여 3 + 7 = 10(개)입니다."),
      { answerVisual: tileFig(all, 26, "바 3개, 가 1개, 다 6개로 덮은 도형", 330) });
  }
  {
    const k = 18, bx = 4, by = 4, c = Math.sqrt(3);
    const T60 = [[0, -2], [c, -1], [2 * c, -2], [2 * c, 2], [c, 1], [0, 2], [-c, 1], [-c, -1]];
    const tx0 = bx + 6.3 * k + 24 + c * k, ty0 = by + 2 * k + 4;
    const minL = SOL.t60min.pieces, maxL = SOL.t60max.pieces;
    const f = frame(maxL, 20, 8);
    put(177, 60, "모양 조각으로 물고기 모양을 가장 적게·가장 많이 덮기",
      p("다음과 같은 여러 가지 모양 조각을 사용하여 오른쪽 도형을 덮으려고 한다. 모양 조각을 가장 적게 사용하여 덮을 때와 가장 많이 사용하여 덮을 때의 개수를 각각 구하여라.") +
      sv([0, 0, tx0 + 2 * c * k + 8, 4 * k + 34], 470, "여섯 가지 모양 조각과 덮을 도형", setBox(k, bx, by, 6.3, 4.1, SET6, 10) + outline([T60], k, tx0, ty0 + 6)),
      "가장 적게: 10개, 가장 많이: 36개",
      p("한 변이 1인 정삼각형 바를 단위로 보면 도형은 정삼각형 36개의 넓이입니다(정육각형 부분 24칸, 꼬리 부분 12칸).") +
      p("가장 많이 쓰려면 가장 작은 조각 바로만 덮으면 되므로 36개입니다. 가장 적게 쓰려면 큰 조각부터 놓는데, 정육각형 가를 4개, 마름모 마 2개, 사다리꼴 다 2개, 바 2개를 쓰면 10개로 덮을 수 있고, 가능한 방법을 모두 따져 보면 이보다 적은 개수로는 덮을 수 없습니다."),
      { answerVisual: sv([0, 0, 2 * f.vb[2] + 30, f.vb[3] + 24], 520, "가장 적게(10개)와 가장 많이(36개) 덮은 그림",
        `<g transform="translate(0 22)">${tiles(minL, NAMES.A, 20, f.ox, f.oy, 10)}</g><g transform="translate(${f.vb[2] + 30} 22)">${tiles(maxL, null, 20, f.ox, f.oy)}</g>` + tx(f.vb[2] / 2, 8, "가장 적게: 10개", 12) + tx(f.vb[2] * 1.5 + 30, 8, "가장 많이: 36개", 12)) });
  }
  {
    const k = 17, bx = 4, by = 4, tx0 = bx + 6.3 * k + 30 + 1.5 * k, ty0 = 8;
    const T61 = [[0, 0], [2, 0], [3, 2 * H], [2.5, 3 * H], [3.5, 5 * H], [-1.5, 5 * H], [-.5, 3 * H], [-1, 2 * H]];
    put(177, 61, "모양 조각으로 모래시계 모양을 가장 적게 덮기",
      p("★Jump★ 다음과 같은 여러 가지 모양 조각을 사용하여 오른쪽 도형을 덮으려고 한다. 모양 조각을 가장 적게 사용하여 덮으려면 모양 조각은 몇 개가 필요한가?") +
      sv([0, 0, tx0 + 5.5 * k + 6, 5 * H * k + 24], 440, "여섯 가지 모양 조각과 덮을 도형", setBox(k, bx, by, 6.3, 4.1, SET6, 10) + outline([T61], k, tx0 - 0 + 0, ty0 + 0)),
      "9개",
      p("한 변이 1인 정삼각형 바를 단위로 보면 도형은 35칸의 넓이입니다. 정육각형 가 4개(24칸), 사다리꼴 다 2개(6칸), 마름모 마 2개(4칸), 정삼각형 바 1개(1칸)로 덮으면 9개가 됩니다.") +
      p("가능한 놓는 방법을 모두 따져 보면 9개보다 적은 개수로는 덮을 수 없습니다."),
      { answerVisual: tileFig(SOL.t61.pieces, 26, "가 4개, 다 2개, 마 2개, 바 1개로 덮은 도형", 300) });
  }
  {
    const k = 20, bx = 4, by = 4, T62 = [[0, 0], [3, 0], [2, 2 * H], [-1, 2 * H]];
    const tx0 = bx + 6.3 * k + 26 + k, ty0 = 4.1 * k / 2 - H * k + 4;
    put(177, 62, "네 가지 모양 조각으로 평행사변형 덮기",
      p("다음과 같은 모양 조각을 사용하여 오른쪽 도형을 덮으려고 한다. 네 가지 모양 조각을 사용하여 다음 도형을 덮어라.") +
      sv([0, 0, tx0 + 4 * k + 6, 4.1 * k + 12], 440, "여섯 가지 모양 조각과 덮을 평행사변형", setBox(k, bx, by, 6.3, 4.1, SET6, 10) + outline([T62], k, tx0, ty0)),
      "풀이 참조 (가, 다, 마, 바를 한 번씩)",
      p("정삼각형 바 한 개의 넓이를 1로 보면 평행사변형은 가로 3, 세로 2이므로 넓이가 12입니다.") +
      p("정육각형 가(6) + 사다리꼴 다(3) + 마름모 마(2) + 정삼각형 바(1) = 12이므로 서로 다른 네 가지 조각을 하나씩 사용하여 덮을 수 있습니다. 아래 그림은 변이 맞게 놓은 한 가지 방법입니다."),
      { answerVisual: tileFig(SOL.t62, 36, "가, 다, 마, 바 네 가지 조각으로 덮은 평행사변형", 260, "", 13) });
  }
})();

// 2026-12-20: 일품 4-2 확인학습 묶음 pr6 — 조각 E: 확인학습 63~75번 (PDF 178·179쪽, 인쇄 189·190쪽)
(() => {
  "use strict";
  const R = window.HSE_ILPUM42 = window.HSE_ILPUM42 || {};
  const INK = "#222";
  const rad = d => d * Math.PI / 180;
  const nrm = d => ((d % 360) + 360) % 360;
  const fm = v => String(Math.round(v * 10) / 10);
  const pol = (c, r, deg) => [c[0] + r * Math.cos(rad(deg)), c[1] - r * Math.sin(rad(deg))];
  const dirOf = (a, b) => Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180 / Math.PI;
  const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  const isect = (p1, p2, p3, p4) => {
    const d = (p2[0] - p1[0]) * (p4[1] - p3[1]) - (p2[1] - p1[1]) * (p4[0] - p3[0]);
    const t = ((p3[0] - p1[0]) * (p4[1] - p3[1]) - (p3[1] - p1[1]) * (p4[0] - p3[0])) / d;
    return [p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1])];
  };
  // 한 점 v 에서 p, q 방향 두 반직선 사이의 작은 각: [from, to] (반시계)
  const wedge = (v, p, q) => {
    const a = nrm(dirOf(v, p)), b = nrm(dirOf(v, q));
    return nrm(b - a) <= 180 ? [a, b] : [b, a];
  };
  // 변 A→B 위에 정n각형을 쌓는다. side=+1 이면 A→B 로 갈 때 화면에서 왼쪽, -1 이면 오른쪽. 꼭짓점 순서: A, B, …
  const onEdge = (A, B, n, side) => {
    const s = dist(A, B), ap = s / (2 * Math.tan(Math.PI / n)), Rr = s / (2 * Math.sin(Math.PI / n));
    const d = [(B[0] - A[0]) / s, (B[1] - A[1]) / s];
    const nv = side > 0 ? [d[1], -d[0]] : [-d[1], d[0]];
    const m = mid(A, B), C = [m[0] + nv[0] * ap, m[1] + nv[1] * ap];
    const a0 = Math.atan2(A[1] - C[1], A[0] - C[0]), a1 = Math.atan2(B[1] - C[1], B[0] - C[0]);
    let st = a1 - a0; st = Math.atan2(Math.sin(st), Math.cos(st));
    return Array.from({ length: n }, (_, k) => [C[0] + Rr * Math.cos(a0 + k * st), C[1] + Rr * Math.sin(a0 + k * st)]);
  };
  // 중심 c, 외접원 반지름 r 인 정n각형. 꼭짓점은 start 도에서 시작해 시계 방향(화면)으로.
  const regular = (c, r, n, start) => Array.from({ length: n }, (_, k) => pol(c, r, start - k * 360 / n));
  const bbox = (pts, m) => {
    const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]);
    const x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
    return [x0, y0, Math.max(...xs) + m - x0, Math.max(...ys) + m - y0];
  };

  // ---------- 각 표시 (figure-kit.js 의 angleMark 와 같은 규칙: 꼭짓점 중심, 두 변 위, 반시계 from→to) ----------
  const tsize = (label, font) => {
    let width = 0;
    for (const ch of String(label)) width += /[0-9]/.test(ch) ? 0.56 : ch === "°" ? 0.42 : /[A-Za-z]/.test(ch) ? 0.58 : /[.,·×+\-−=]/.test(ch) ? 0.5 : 1;
    return { w: width * font, h: font * 0.86 };
  };
  const ktext = (x, y, label, font = 11, id = "") => `<text x="${fm(x)}" y="${fm(y + font * 0.36)}" text-anchor="middle" font-size="${font}" font-weight="400" fill="${INK}" stroke="none"${id ? ` data-angle-label="${id}"` : ""}>${label}</text>`;
  const arcD = (v, r, from, to) => {
    const span = nrm(to - from) || 360, a = pol(v, r, from), b = pol(v, r, from + span);
    return `M${fm(a[0])} ${fm(a[1])}A${fm(r)} ${fm(r)} 0 ${span > 180 ? 1 : 0} 0 ${fm(b[0])} ${fm(b[1])}`;
  };
  const fitDist = (size, from, to, pad) => {
    const span = nrm(to - from) || 360, half = span / 2;
    if (half >= 90) return 0;
    const need = [from, from + span].map(d => (size.w / 2) * Math.abs(Math.sin(rad(d))) + (size.h / 2) * Math.abs(Math.cos(rad(d))) + pad);
    return Math.max(...need) / Math.sin(rad(half));
  };
  const angleMark = ({ v, from, to, label = "", font = 11, r = null, labelAt = null, leader = false, minR = 13, gap = 2.5, pad = 2, width = 0.9 }) => {
    const span = nrm(to - from) || 360, size = tsize(label, font), midDeg = from + span / 2;
    const dir = [Math.cos(rad(midDeg)), -Math.sin(rad(midDeg))];
    const ext = (size.w / 2) * Math.abs(dir[0]) + (size.h / 2) * Math.abs(dir[1]);
    const fit = label ? fitDist(size, from, from + span, pad) : 0;
    let radius = r, distance = 0;
    if (!label || labelAt) radius = radius ?? 16;
    else { const base = radius ?? Math.max(minR, 16); distance = Math.max(base + gap + ext, fit); radius = radius ?? Math.max(base, distance - ext - gap); }
    const id = [v[0], v[1], nrm(from), nrm(from) + span].map(fm).join("_");
    const spec = `{"id":"${id}","vx":${fm(v[0])},"vy":${fm(v[1])},"from":${fm(nrm(from))},"to":${fm(nrm(from) + span)}${labelAt ? ',"out":true' : ""}}`;
    let out = `<path d="${arcD(v, radius, from, from + span)}" fill="none" stroke="${INK}" stroke-width="${width}" stroke-linecap="round" data-angle='${spec}'/>`;
    if (label) {
      const at = labelAt || [v[0] + distance * dir[0], v[1] + distance * dir[1]];
      if (labelAt && leader) {
        const st = pol(v, radius + 1.5, from + span / 2), dx = st[0] - at[0], dy = st[1] - at[1], len = Math.hypot(dx, dy) || 1;
        const reach = Math.min(size.w / 2 / (Math.abs(dx) / len || 1e-9), size.h / 2 / (Math.abs(dy) / len || 1e-9)) + 1.5;
        if (len > reach + 3) out += `<path d="M${fm(at[0] + dx / len * reach)} ${fm(at[1] + dy / len * reach)}L${fm(st[0])} ${fm(st[1])}" fill="none" stroke="${INK}" stroke-width=".7" stroke-linecap="round"/>`;
      }
      out += ktext(at[0], at[1], label, font, id);
    }
    return out;
  };
  const rightMark = (v, a, b, size = 8) => {
    const p1 = pol(v, size, a), p3 = pol(v, size, b), p2 = [p1[0] + p3[0] - v[0], p1[1] + p3[1] - v[1]];
    return `<path d="M${fm(p1[0])} ${fm(p1[1])}L${fm(p2[0])} ${fm(p2[1])}L${fm(p3[0])} ${fm(p3[1])}" fill="none" stroke="${INK}" stroke-width=".9" stroke-linejoin="miter"/>`;
  };

  // ---------- 그림 도우미 ----------
  const p = s => `<p>${s}</p>`;
  const sv = (vb, max, label, body) => `<svg viewBox="${Array.isArray(vb) ? vb.map(fm).join(" ") : vb}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const P = a => a.map(q => fm(q[0]) + "," + fm(q[1])).join(" ");
  const pg = (a, w = 1.4) => `<polygon points="${P(a)}" stroke="#222" stroke-width="${w}" fill="none"/>`;
  const pl = (a, w = 1.4, dash = "") => `<polyline points="${P(a)}" stroke="#222" stroke-width="${w}" fill="none"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const ln = (a, b, w = 1.4, dash = "") => `<line x1="${fm(a[0])}" y1="${fm(a[1])}" x2="${fm(b[0])}" y2="${fm(b[1])}" stroke="#222" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const tx = (x, y, s, fs = 14) => `<text x="${fm(x)}" y="${fm(y + fs * 0.36)}" font-size="${fs}" text-anchor="middle" fill="#111" stroke="none" font-weight="400">${s}</text>`;
  const lab = (q, deg, s, off = 12, fs = 14) => { const a = pol(q, off, deg); return tx(a[0], a[1], s, fs); };
  const dot = (q, r = 2.2) => `<circle cx="${fm(q[0])}" cy="${fm(q[1])}" r="${r}" fill="#222" stroke="none"/>`;
  // 길이 표시용 점선 호: A, B 사이를 center 반대 쪽(또는 off 부호 방향)으로 부풀린다.
  const dashArc = (A, B, off) => {
    const m = mid(A, B), d = [B[0] - A[0], B[1] - A[1]], l = Math.hypot(d[0], d[1]);
    const nv = [d[1] / l, -d[0] / l], c = [m[0] + nv[0] * off * 2, m[1] + nv[1] * off * 2];
    return `<path d="M${fm(A[0])} ${fm(A[1])}Q${fm(c[0])} ${fm(c[1])} ${fm(B[0])} ${fm(B[1])}" stroke="#222" stroke-width=".9" stroke-dasharray="3 2.5" fill="none"/>`;
  };
  // 쌓은 정다각형들의 바깥 둘레(한 번만 나오는 변)
  const outlineEdges = polys => {
    const key = (a, b) => [a, b].map(q => fm(q[0]) + "_" + fm(q[1])).sort().join("|");
    const count = new Map(), edges = [];
    for (const poly of polys) for (let i = 0; i < poly.length; i += 1) {
      const a = poly[i], b = poly[(i + 1) % poly.length], k = key(a, b);
      count.set(k, (count.get(k) || 0) + 1); edges.push([a, b, k]);
    }
    return edges.filter(e => count.get(e[2]) === 1);
  };


  // ---------- 확인학습 (PDF 170·171쪽, 인쇄 181·182쪽) · 6단원 다각형 ----------
  const G = "확인학습";
  const put = (pdfPage, no, name, prompt, answer, solution, extra) => {
    R[`4-2i-u6-p${pdfPage}-practice-${no}`] = Object.assign({ unit: 6, pdfPage, printedPage: pdfPage + 11, label: `확인학습 ${no}`, section: "practice", group: G, name, prompt, answer, solution }, extra || {});
  };
  const fig = (pts, max, label, body, m = 22) => sv(bbox(pts, m), max, label, body);
  const cx = (c, r, n, start) => regular(c, r, n, start);
  const cenOf = pts => [pts.reduce((a, q) => a + q[0], 0) / pts.length, pts.reduce((a, q) => a + q[1], 0) / pts.length];

  // ---------- 확인학습 63~75 (PDF 178·179쪽, 인쇄 189·190쪽) ----------
  const GRAY = "#dcdcdc";
  const arrow = (x, y, solid = false) => `<polygon points="${x},${y - 2.5} ${x + 8},${y - 2.5} ${x + 8},${y - 6} ${x + 16},${y} ${x + 8},${y + 6} ${x + 8},${y + 2.5} ${x},${y + 2.5}" stroke="#222" stroke-width="1" fill="${solid ? "#222" : "none"}"/>`;
  const shade = (a, w = 1.4) => `<polygon points="${P(a)}" stroke="#222" stroke-width="${w}" fill="${GRAY}"/>`;
  const rectPts = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  const tag = (A, B, off, text, gap = 11, fs = 10) => {
    const m = mid(A, B), d = [B[0] - A[0], B[1] - A[1]], l = Math.hypot(d[0], d[1]);
    const nv = [d[1] / l, -d[0] / l];
    return dashArc(A, B, off) + tx(m[0] + nv[0] * (Math.abs(off) + gap), m[1] + nv[1] * (Math.abs(off) + gap), text, fs);
  };
  const sq = (c, a, b, s = 4) => `<polyline points="${fm(c[0] + a[0] * s)},${fm(c[1] + a[1] * s)} ${fm(c[0] + (a[0] + b[0]) * s)},${fm(c[1] + (a[1] + b[1]) * s)} ${fm(c[0] + b[0] * s)},${fm(c[1] + b[1] * s)}" stroke="#222" stroke-width=".9" fill="none"/>`;

  const F63 = (() => {
    const A = [10, 58], B = [34, 58], C = [22, 58 - 24 * Math.sqrt(3) / 2];
    const TL = [104, 20], TR = [152, 20], BL = [80, 20 + 48 * Math.sqrt(3) / 2], BR = [128, 20 + 48 * Math.sqrt(3) / 2];
    const body = shade([A, B, C]) + tag(C, B, 4, "2 cm", 15) + arrow(58, 42) + pg([TL, TR, BR, BL]) + tag(TR, BR, 5, "4 cm", 13)
      + angleMark({ v: TL, from: 240, to: 360, label: "120°", font: 9 });
    return sv([0, 0, 195, 80], 300, "한 변이 2cm인 정삼각형과 한 변이 4cm이고 한 각이 120°인 마름모", body);
  })();
  put(178, 63, "정삼각형으로 마름모 덮기 (한 변 2cm, 마름모 한 변 4cm·120°)",
    p("왼쪽의 정삼각형을 이용하여 오른쪽의 마름모를 덮으려고 합니다. 정삼각형 몇 개로 마름모를 겹쳐지지 않게 빈틈없이 덮을 수 있나요?") + F63,
    "8개",
    p("마름모의 한 각이 120°이므로 짧은 대각선을 그으면 한 변이 4cm인 정삼각형 2개로 나누어집니다.") +
    p("한 변이 4cm인 정삼각형은 한 변이 2cm인 정삼각형 4개로 덮을 수 있습니다.") +
    p("따라서 2 × 4 = 8(개)로 덮을 수 있습니다."));

  const F64 = (() => {
    const k = 6, T = [[24, 22], [24 + 3 * k, 22], [24 + 7 * k, 22 + 6 * k], [24, 22 + 6 * k]];
    const big = rectPts(116, 8, 18 * k, 20 * k);
    const body = shade(T) + tag(T[0], T[1], 3, "3 cm", 7) + tag(T[3], T[0], 5, "6 cm", 11) + tag(T[2], T[3], 4, "7 cm", 8)
      + arrow(84, 40) + shade(big) + tag(big[0], big[1], 5, "18 cm", 2) + tag(big[1], big[2], 6, "20 cm", 14);
    return sv([-14, -6, 289, 150], 360, "아래 변 7cm·위 변 3cm·높이 6cm인 직각사다리꼴과 가로 18cm 세로 20cm인 직사각형", body);
  })();
  put(178, 64, "사다리꼴 모양으로 직사각형(18cm × 20cm) 덮기",
    p("왼쪽 도형을 이용하여 오른쪽 도형을 겹치지 않게 빈틈없이 덮으려고 합니다. 왼쪽 도형은 모두 몇 개가 필요한지 구하세요.") + F64,
    "12개",
    p("왼쪽 도형 2개를 거꾸로 붙이면 가로가 3 + 7 = 10(cm), 세로가 6cm인 직사각형이 됩니다.") +
    p("큰 직사각형의 가로 18cm는 6cm의 3배, 세로 20cm는 10cm의 2배이므로 이 직사각형을 3 × 2 = 6(개) 만들 수 있습니다.") +
    p("왼쪽 도형은 2개씩 쓰이므로 6 × 2 = 12(개)가 필요합니다."));

  put(178, 65, "직각삼각형(밑변 2cm·높이 3cm)으로 한 변이 12cm인 정사각형 덮기",
    p("밑변이 2cm이고 높이가 3cm인 직각삼각형 모양을 여러 장 사용하여 한 변이 12cm인 정사각형을 덮으려고 합니다. 직각삼각형 모양은 몇 장 필요한가요?"),
    "48장",
    p("직각삼각형 2장을 붙이면 가로 2cm, 세로 3cm인 직사각형이 됩니다.") +
    p("한 변이 12cm인 정사각형에는 이 직사각형이 가로로 12 ÷ 2 = 6(개), 세로로 12 ÷ 3 = 4(개)씩 들어가므로 6 × 4 = 24(개)입니다.") +
    p("직각삼각형은 직사각형 한 개에 2장씩 필요하므로 24 × 2 = 48(장)입니다."));

  const F66 = (() => {
    const k = 8, TL = [30, 26], TR = [30 + 3 * k, 26], BL = [30, 26 + 2 * k];
    const big = rectPts(100, 22, 15 * 8, 6 * 8);
    const marks = [[big[0], [1, 0], [0, 1]], [big[1], [-1, 0], [0, 1]], [big[2], [-1, 0], [0, -1]], [big[3], [1, 0], [0, -1]]].map(m => sq(m[0], m[1], m[2], 5)).join("");
    const body = shade([TL, TR, BL]) + sq(TL, [1, 0], [0, 1], 4) + tag(TL, TR, 3, "3 cm", 8) + tag(BL, TL, 4, "2 cm", 11)
      + arrow(70, 36, true) + shade(big) + marks + tag(big[0], big[1], 5, "15 cm", 3) + tag(big[1], big[2], 6, "6 cm", 14);
    return sv([0, 0, 262, 84], 380, "두 변이 2cm, 3cm인 직각삼각형과 가로 15cm 세로 6cm인 직사각형", body);
  })();
  put(178, 66, "직각삼각형(2cm, 3cm)을 이어 붙여 직사각형(15cm × 6cm) 만들기",
    p("아래의 왼쪽 도형을 겹치지 않게 이어 붙여서 오른쪽 직사각형을 만들려고 합니다. 필요한 조각은 모두 몇 개인가요?") + F66,
    "30개",
    p("직각삼각형 2개를 붙이면 가로 3cm, 세로 2cm인 직사각형이 됩니다.") +
    p("가로 15cm에는 15 ÷ 3 = 5(개), 세로 6cm에는 6 ÷ 2 = 3(개)씩 들어가므로 5 × 3 = 15(개)입니다.") +
    p("직각삼각형은 직사각형 한 개에 2개씩 필요하므로 15 × 2 = 30(개)입니다."));

  const F67 = (() => {
    const k = 10, s = rectPts(14, 20, 3 * k, 2 * k), big = rectPts(104, 10, 9 * k, 4 * k);
    const body = shade(s) + tx(58, 30, "2 cm", 11) + tx(29, 52, "3 cm", 11) + arrow(76, 30)
      + pg(big) + tag(big[1], big[2], 6, "4 cm", 14) + tag(big[2], big[3], 5, "9 cm", 10);
    return sv([0, 0, 245, 72], 360, "가로 3cm 세로 2cm인 직사각형과 가로 9cm 세로 4cm인 직사각형", body);
  })();
  put(178, 67, "작은 직사각형(3cm × 2cm)으로 큰 직사각형(9cm × 4cm) 덮기",
    p("왼쪽의 작은 직사각형을 이용하여 오른쪽의 큰 직사각형을 겹치지 않게 빈틈없이 덮으려면 작은 직사각형은 몇 개 필요한가요?") + F67,
    "6개",
    p("큰 직사각형의 가로 9cm에는 작은 직사각형의 가로 3cm가 9 ÷ 3 = 3(개) 들어갑니다.") +
    p("세로 4cm에는 작은 직사각형의 세로 2cm가 4 ÷ 2 = 2(개) 들어갑니다.") +
    p("따라서 3 × 2 = 6(개)가 필요합니다."));

  const F68 = (() => {
    const k = 7, SB = [12, 56], SR = [12 + 5 * k, 56], ST = [12 + 5 * k, 56 - 3 * k];
    const BB = [110, 80], BR = [110 + 15 * k, 80], BT = [110 + 15 * k, 80 - 9 * k];
    const body = shade([SB, SR, ST]) + tx(60, 46, "3 cm", 11) + tx(29, 67, "5 cm", 11) + arrow(78, 52)
      + pg([BB, BR, BT]) + tag(BT, BR, 6, "9 cm", 14) + tag(BR, BB, 5, "15 cm", 10);
    return sv([0, 0, 262, 100], 380, "두 변이 5cm, 3cm인 작은 직각삼각형과 두 변이 15cm, 9cm인 큰 직각삼각형", body);
  })();
  put(178, 68, "작은 직각삼각형(5cm, 3cm)으로 큰 직각삼각형(15cm, 9cm) 덮기",
    p("왼쪽의 작은 직각삼각형을 이용하여 오른쪽의 큰 직각삼각형을 덮으려고 합니다. 작은 직각삼각형 몇 개로 큰 직각삼각형을 겹치지 않게 빈틈없이 덮을 수 있나요?") + F68,
    "9개",
    p("큰 직각삼각형의 두 변 15cm, 9cm는 작은 직각삼각형의 두 변 5cm, 3cm의 각각 3배입니다.") +
    p("그러므로 큰 직각삼각형은 작은 직각삼각형을 가로 3배, 세로 3배로 늘린 모양이고, 작은 직각삼각형을 3 × 3 = 9(개) 모아 덮을 수 있습니다."));

  const F69 = (() => {
    const A = [10, 56], B = [30, 56], C = [20, 56 - 10 * Math.sqrt(3)];
    const L = [76, 48], T = [L[0] + 40 * Math.sqrt(3), 8], Bt = [L[0] + 40 * Math.sqrt(3), 88], Rr = [L[0] + 80 * Math.sqrt(3), 48];
    const body = shade([A, B, C]) + tx(20, 67, "5 cm", 10) + arrow(44, 46) + pg([L, T, Rr, Bt]) + tag(L, T, 6, "20 cm", 14)
      + angleMark({ v: L, from: 330, to: 390, label: "60°", font: 9 });
    return sv([0, 0, 232, 100], 360, "한 변이 5cm인 정삼각형과 한 변이 20cm이고 한 각이 60°인 마름모", body);
  })();
  put(178, 69, "정삼각형으로 마름모 덮기 (한 변 5cm, 마름모 한 변 20cm·60°)",
    p("왼쪽의 정삼각형을 이용하여 오른쪽의 마름모를 덮으려고 합니다. 정삼각형 몇 개로 마름모를 겹치지 않게 빈틈없이 덮을 수 있나요?") + F69,
    "32개",
    p("마름모의 한 각이 60°이므로 한 대각선으로 나누면 한 변이 20cm인 정삼각형 2개가 됩니다.") +
    p("한 변이 20cm인 정삼각형은 한 변이 5cm인 정삼각형을 한 줄에 4개, 4줄로 쌓은 모양이므로 4 × 4 = 16(개)로 덮을 수 있습니다.") +
    p("따라서 16 × 2 = 32(개)입니다."));

  const F70 = (() => {
    const C = [50, 38], rect = rectPts(26, 31, 26, 14), small = rectPts(54, 33, 10, 10), big = rectPts(132, 8, 98, 72);
    const body = `<circle cx="50" cy="38" r="32" stroke="#222" stroke-width="3" fill="none"/>` + ln([28, 61], [14, 75], 5)
      + pg(rect, 1) + pg(small, 1) + tx(74, 39, "cm", 7) + tx(39, 54, "7 cm", 8) + arrow(98, 38)
      + pg(big) + tag(big[1], big[2], 6, "36 cm", 15, 9) + tag(big[2], big[3], 5, "49 cm", 9, 9);
    return sv([0, 0, 270, 100], 380, "가로 7cm인 작은 직사각형을 돋보기로 확대한 그림과 세로 36cm 가로 49cm인 큰 직사각형", body);
  })();
  put(178, 70, "작은 직사각형 63개로 큰 직사각형(36cm × 49cm)을 덮을 때 □ 구하기",
    p("왼쪽의 작은 직사각형을 63개 사용하여 오른쪽의 큰 직사각형을 겹치지 않도록 빈틈없이 덮었습니다. □ 안에 알맞은 수를 구하세요.") + F70,
    "4",
    p("큰 직사각형의 넓이는 36 × 49 = 1764(cm²)입니다.") +
    p("작은 직사각형 63개의 넓이의 합이 1764cm²이므로 작은 직사각형 한 개의 넓이는 1764 ÷ 63 = 28(cm²)입니다.") +
    p("작은 직사각형의 가로가 7cm이므로 □ = 28 ÷ 7 = 4입니다."));

  put(179, 71, "한 가지 도형으로 바닥을 빈틈없이 덮을 수 있는 정다각형",
    p("한 가지 도형으로 바닥을 빈틈없이 덮을 수 있는 정다각형을 아래에서 찾아 모두 쓰세요.") +
    `<div style="border:1.5px solid #222;padding:6px 10px;margin:8px auto;max-width:430px;text-align:center">정삼각형 &nbsp; 정사각형 &nbsp; 정오각형 &nbsp; 정육각형 &nbsp; 정팔각형</div>`,
    "정삼각형, 정사각형, 정육각형",
    p("한 점에 모인 각의 크기의 합이 360°가 되어야 빈틈없이 덮을 수 있습니다.") +
    p("정삼각형은 한 각이 60°이므로 6개, 정사각형은 90°이므로 4개, 정육각형은 120°이므로 3개를 모으면 360°가 됩니다.") +
    p("정오각형은 한 각이 108°, 정팔각형은 135°이므로 몇 개를 모아도 360°가 되지 않아 빈틈이 생깁니다.") +
    p("따라서 정삼각형, 정사각형, 정육각형입니다."));

  put(179, 72, "작은 직사각형(4cm × 3cm) 180개로 큰 직사각형(가로 40cm) 덮었을 때 네 변의 길이의 합",
    p("가로가 4cm, 세로가 3cm인 작은 직사각형을 이용하여 가로가 40cm인 큰 직사각형을 덮으려고 합니다. 작은 직사각형 180개로 큰 직사각형을 겹치지 않게 빈틈없이 덮었다면 큰 직사각형의 네 변의 길이의 합은 몇 cm인가요?"),
    "188cm",
    p("작은 직사각형 한 개의 넓이는 4 × 3 = 12(cm²)이므로 큰 직사각형의 넓이는 12 × 180 = 2160(cm²)입니다.") +
    p("큰 직사각형의 세로는 2160 ÷ 40 = 54(cm)입니다.") +
    p("따라서 네 변의 길이의 합은 (40 + 54) × 2 = 188(cm)입니다."));

  const F73 = (() => {
    const f = (x, y) => [(x - 80) * 0.14, (y - 40) * 0.14];
    const poly = pts => pg(pts.map(a => f(a[0], a[1])), 1.2);
    const rr = (x0, y0, x1, y1) => { const a = f(x0, y0), b = f(x1, y1); return `<rect x="${fm(a[0])}" y="${fm(a[1])}" width="${fm(b[0] - a[0])}" height="${fm(b[1] - a[1])}" stroke="#222" stroke-width="1" fill="none"/>`; };
    const lb = (x, y, s) => { const a = f(x, y); return tx(a[0], a[1], s, 13); };
    const body = poly([[145, 155], [380, 80], [420, 285], [140, 285]]) + poly([[610, 265], [765, 75], [920, 265]])
      + poly([[1240, 75], [1370, 165], [1320, 300], [1160, 300], [1108, 165]])
      + poly([[1553, 265], [1553, 160], [1670, 75], [1788, 160], [1788, 265]]) + rr(1555, 225, 1608, 265) + rr(1738, 225, 1788, 265)
      + lb(90, 95, "㉠") + lb(550, 95, "㉡") + lb(1048, 95, "㉢") + lb(1505, 95, "㉣");
    return sv([-6, 4, 250, 40], 420, "㉠ 사각형, ㉡ 삼각형, ㉢ 오각형, ㉣ 집 모양 오각형", body);
  })();
  put(179, 73, "평면을 빈틈없이 덮을 수 없는 도형 찾기",
    p("크기가 같은 한 가지 도형 여러 개로 평면을 덮으려고 합니다. 평면을 빈틈없이 덮을 수 없는 도형의 기호를 쓰세요.") + F73,
    "㉢",
    p("크기가 같은 사각형과 삼각형은 어떤 모양이든 이어 붙이면 평면을 빈틈없이 덮을 수 있습니다.") +
    p("㉢은 정오각형이고 한 각이 108°이므로 몇 개를 모아도 한 점에 모인 각의 합이 360°가 되지 않아 빈틈이 생깁니다.") +
    p("따라서 빈틈없이 덮을 수 없는 도형은 ㉢입니다."));

  const F74 = (() => {
    const k = 14, T = [[36, 30], [36 + k, 30], [36 + 2 * k, 30 + k], [36, 30 + k]], big = rectPts(116, 12, 9 * k, 4 * k);
    const body = shade(T) + tag(T[0], T[1], 3, "1 cm", 9) + tag(T[3], T[0], 3, "1 cm", 13) + tag(T[2], T[3], 3, "2 cm", 9)
      + arrow(84, 40) + pg(big) + tag(big[0], big[1], 5, "9 cm", 3) + tag(big[1], big[2], 6, "4 cm", 12);
    return sv([0, 0, 290, 82], 400, "위 변 1cm, 높이 1cm, 아래 변 2cm인 직각사다리꼴과 가로 9cm 세로 4cm인 직사각형", body);
  })();
  put(179, 74, "사다리꼴 모양으로 직사각형(9cm × 4cm) 덮기",
    p("아래 도형을 덮는 데 필요한 왼쪽 모양은 모두 몇 개인가요?") + F74,
    "24개",
    p("왼쪽 도형은 윗변 1cm, 아랫변 2cm, 높이 1cm인 사다리꼴이므로 넓이는 (1 + 2) × 1 ÷ 2 = 1.5(cm²)입니다.") +
    p("큰 직사각형의 넓이는 9 × 4 = 36(cm²)입니다.") +
    p("따라서 36 ÷ 1.5 = 24(개)가 필요합니다. (왼쪽 도형 2개를 붙이면 가로 3cm, 세로 1cm인 직사각형이 되고, 이 직사각형이 12개 들어가므로 12 × 2 = 24(개)입니다.)"));

  const F75 = (() => {
    const k = 14, ht = 2 * k * Math.sqrt(3) / 2, y0 = 52, q = 150, sh = 6 * 8 * Math.sqrt(3) / 2;
    const BL = [60, y0], BR = [BL[0] + 4 * k, y0], TL = [BL[0] + k, y0 - ht], TR = [BL[0] + 3 * k, y0 - ht];
    const Q = [[20, q], [20 + 18 * 8, q], [20 + 18 * 8 + 24, q - sh], [20 + 24, q - sh]];
    const body = shade([BL, BR, TR, TL]) + tag(TL, TR, 3, "2 cm", 8, 10) + tag(BL, TL, 3, "2 cm", 14, 10) + tag(BR, BL, 3, "4 cm", 8, 10)
      + angleMark({ v: BL, from: 0, to: 60, label: "60°", font: 8, r: 9 })
      + angleMark({ v: TR, from: 180, to: 300, label: "120°", font: 8, r: 8, labelAt: [TR[0] + 30, TR[1] - 4], leader: true })
      + arrow(172, 38, true) + shade(Q) + tag(Q[3], Q[2], 4, "18 cm", 3, 10) + tag(Q[0], Q[3], 4, "6 cm", 12, 10)
      + angleMark({ v: Q[3], from: 240, to: 360, label: "120°", font: 8 }) + angleMark({ v: Q[0], from: 0, to: 60, label: "60°", font: 8 });
    return sv([0, 0, 230, 164], 420, "윗변 2cm, 아랫변 4cm, 다리 2cm이고 아랫각이 60°인 사다리꼴과 변이 18cm, 6cm이고 한 각이 60°인 평행사변형", body);
  })();
  put(179, 75, "사다리꼴 모양 조각으로 평행사변형(18cm, 6cm, 60°) 만들기",
    p("위쪽 사다리꼴 모양 조각을 겹치지 않게 이어 붙여서 아래쪽 평행사변형을 만들려고 합니다. 필요한 모양 조각은 모두 몇 개인가요?") + F75,
    "18개",
    p("사다리꼴 조각은 윗변 2cm, 아랫변 4cm, 다리 2cm이고 아랫각이 60°이므로 한 변이 2cm인 정삼각형 3개로 이루어져 있습니다.") +
    p("평행사변형은 한 변이 18cm, 다른 변이 6cm, 한 각이 60°이므로 한 변이 2cm인 정삼각형으로 채우면 한 줄에 18 ÷ 2 × 2 = 18(개)씩 6 ÷ 2 = 3(줄)로 모두 18 × 3 = 54(개)입니다.") +
    p("따라서 사다리꼴 조각은 54 ÷ 3 = 18(개)가 필요합니다."));
})();

