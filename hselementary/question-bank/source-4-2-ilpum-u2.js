// 2026-12-20: 일품 4-2 · 2단원 삼각형 — 본책 PDF 17~29쪽(인쇄 22~34쪽): 개념탐구·예제·Mission 원문 78문항(17쪽은 단원 표지).
// 틀은 source-4-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM42 에 항목을 넣는다).
// 키: 4-2i-u2-p{교재 PDF 쪽}-{exploration|example|mission|practice}-{번호}
// 값: { unit, pdfPage, printedPage, label, section, group, name, prompt, answer, solution, answerVisual?, hold?, copyOf? }
// 정답은 선생님 채점본(key.pdf, 교재 PDF 쪽 + 2)의 손글씨와 직접 푼 값을 대조했다. 개수를 세는 문제의 정답·풀이는 아래 그림의 선분을 그대로 읽어 계산한다.
(function (root) {
  "use strict";
  const R = root.HSE_ILPUM42 = root.HSE_ILPUM42 || {};
  const K = root.HSE_FIGURE_KIT;

  // ---------- 마크업 도우미 ----------
  const p = s => `<p>${s}</p>`;
  const HOLD = "원문 그림·정답을 더 확인해야 합니다.";

  // ---------- SVG 도우미(좌표는 교재 쪽의 pt 좌표를 그대로 쓴다) ----------
  const fig = (x0, y0, x1, y1, body, label, sc = 2.2) => {
    const m = 6, w = x1 - x0 + 2 * m, h = y1 - y0 + 2 * m;
    return `<svg viewBox="${x0 - m} ${y0 - m} ${w} ${h}" style="width:100%;max-width:${Math.round(w * sc)}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#222" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  };
  const n1 = v => Math.round(v * 100) / 100;
  const S = (segs, w = 1.1, extra = "") => segs.map(([a, b, c, d]) => `<line x1="${n1(a)}" y1="${n1(b)}" x2="${n1(c)}" y2="${n1(d)}" stroke-width="${w}"${extra}/>`).join("");
  const DS = segs => S(segs, 0.9, ' stroke-dasharray="2.4 2.4"');
  const path = (pts, close, w = 1.1, fill = "none") => `<path d="M${pts.map(q => `${n1(q[0])} ${n1(q[1])}`).join("L")}${close ? "Z" : ""}" fill="${fill}" stroke-width="${w}"/>`;
  const PG = (pts, w, fill) => path(pts, true, w, fill);
  const PL = (pts, w) => path(pts, false, w);
  const dots = (pts, r = 1.2) => pts.map(q => `<circle cx="${n1(q[0])}" cy="${n1(q[1])}" r="${r}" fill="#222" stroke="none"/>`).join("");
  const T = (x, y, s, fs = 9) => K.text(x, y, s, { font: fs });
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const onY = (a, b, y) => lerp(a, b, (y - a[1]) / (b[1] - a[1]));
  const onX = (a, b, x) => lerp(a, b, (x - a[0]) / (b[0] - a[0]));
  const isect = (a, b, c, d) => {
    const d1 = [b[0] - a[0], b[1] - a[1]], d2 = [d[0] - c[0], d[1] - c[1]];
    const det = d1[0] * d2[1] - d1[1] * d2[0];
    const t = ((c[0] - a[0]) * d2[1] - (c[1] - a[1]) * d2[0]) / det;
    return [a[0] + d1[0] * t, a[1] + d1[1] * t];
  };
  const sg = (a, b) => [a[0], a[1], b[0], b[1]];
  const edges = (...pts) => pts.slice(0, -1).map((q, i) => sg(q, pts[i + 1]));
  const dirTo = (v, q) => (Math.atan2(-(q[1] - v[1]), q[0] - v[0]) * 180 / Math.PI + 360) % 360;
  // 각 표시: v 꼭짓점, a·b 두 변 위의 점(또는 방향). 작은 쪽 각에 호를 그린다.
  const AM = (v, a, b, label, o = {}) => {
    const d1 = typeof a === "number" ? a : dirTo(v, a), d2 = typeof b === "number" ? b : dirTo(v, b);
    const span = (d2 - d1 + 360) % 360;
    const [from, to] = span <= 180 ? [d1, d2] : [d2, d1];
    return K.angleMark(Object.assign({ v, from, to, label, font: 8.5, r: 10 }, o));
  };
  const RM = (v, a, b, size = 5) => K.rightMark({ v, a: typeof a === "number" ? a : dirTo(v, a), b: typeof b === "number" ? b : dirTo(v, b), size, width: 0.8 });
  // 꼭짓점 이름: 점에서 (dx,dy)만큼 떨어진 곳
  const V = (q, dx, dy, s, fs = 9) => T(q[0] + dx, q[1] + dy, s, fs);
  // 길이 글자
  const mark = (a, b, nt = 1) => { // 같은 길이 표시(짧은 줄)
    const c = lerp(a, b, 0.5), L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
    let s = "";
    for (let i = 0; i < nt; i++) {
      const o = (i - (nt - 1) / 2) * 2.4, cx = c[0] + ux * o, cy = c[1] + uy * o;
      s += `<line x1="${n1(cx - uy * 2.6)}" y1="${n1(cy + ux * 2.6)}" x2="${n1(cx + uy * 2.6)}" y2="${n1(cy - ux * 2.6)}" stroke-width="0.9"/>`;
    }
    return s;
  };

  // ---------- 삼각형 개수 세기(그림의 선분을 그대로 읽는다) ----------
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
      const A = L[i], B = L[j], C = L[k], pab = cross(A, B), pbc = cross(B, C), pac = cross(A, C);
      if (!pab || !pbc || !pac) continue;
      const area = Math.abs((pbc[0] - pab[0]) * (pac[1] - pab[1]) - (pac[0] - pab[0]) * (pbc[1] - pab[1])) / 2;
      if (area < minArea) continue;
      if (cover(A, par(A, pab), par(A, pac)) && cover(B, par(B, pab), par(B, pbc)) && cover(C, par(C, pac), par(C, pbc))) out.push({ v: [pab, pbc, pac], area });
    }
    return out;
  };
  const angleList = t => [0, 1, 2].map(i => {
    const a = t.v[i], b = t.v[(i + 1) % 3], c = t.v[(i + 2) % 3];
    const v1 = [b[0] - a[0], b[1] - a[1]], v2 = [c[0] - a[0], c[1] - a[1]];
    return Math.acos(Math.max(-1, Math.min(1, (v1[0] * v2[0] + v1[1] * v2[1]) / Math.hypot(...v1) / Math.hypot(...v2)))) * 180 / Math.PI;
  });
  const kindOf = (t, rt = 1.5) => { const m = Math.max(...angleList(t)); return Math.abs(m - 90) <= rt ? "직각" : m < 90 ? "예각" : "둔각"; };
  // 크기별(넓이가 같은 것끼리) 개수
  const bySize = tris => {
    const g = [];
    for (const t of tris.slice().sort((x, y) => x.area - y.area)) {
      const last = g[g.length - 1];
      if (last && t.area < last.area * 1.08) last.n++; else g.push({ area: t.area, n: 1 });
    }
    return g;
  };
  const sizeText = (tris, unitWord = "삼각형") => {
    const g = bySize(tris), names = ["가장 작은", "그 다음으로 작은", "세 번째로 작은", "네 번째로 작은", "다섯 번째로 작은", "여섯 번째로 작은", "일곱 번째로 작은", "여덟 번째로 작은", "아홉 번째로 작은", "열 번째로 작은"];
    return g.map((x, i) => `${names[i] || `${i + 1}번째로 작은`} 크기의 ${unitWord} ${x.n}개`).join(", ");
  };
  // 개수 문제: 그림(svg)·정답·풀이를 한꺼번에 만든다.
  const countSol = (segs, head, kind, filter) => {
    let tris = trianglesOf(segs);
    if (filter) tris = tris.filter(filter);
    const sum = bySize(tris).map(x => x.n).join(" + ");
    return { n: tris.length, tris, html: p(`${head}`) + p(`크기가 작은 것부터 차례로 빠짐없이 세면 ${sizeText(tris, kind || "삼각형")}입니다.`) + p(`모두 ${sum}${bySize(tris).length > 1 ? ` = ${tris.length}` : ""}(개)입니다.`) };
  };
  const SEC = { exploration: "개념탐구", example: "예제", mission: "Mission" };
  const add = (pdfPage, section, number, group, name, prompt, answer, solution, extra) => {
    const label = section === "exploration" ? `개념탐구 ${number}` : section === "example" ? `예제 ${number}` : `Mission ${number}`;
    R[`4-2i-u2-p${pdfPage}-${section}-${number}`] = Object.assign({
      unit: 2, pdfPage, printedPage: pdfPage + 5, label, section, group, name, prompt, answer, solution
    }, extra || {});
  };
  const link = (pdfPage, section, number, group, name, copyOf) => {
    const label = section === "exploration" ? `개념탐구 ${number}` : section === "example" ? `예제 ${number}` : `Mission ${number}`;
    R[`4-2i-u2-p${pdfPage}-${section}-${number}`] = { unit: 2, pdfPage, printedPage: pdfPage + 5, label, section, group, name, copyOf };
  };
  // 개수 세기 항목 한 줄 등록(그림은 segs 로 그리고, 같은 segs 로 센다)
  const counting = (pdfPage, section, number, group, name, question, figBuilder, head, kind, filter) => {
    const { svg, segs } = figBuilder;
    const r = countSol(segs, head, kind, filter);
    add(pdfPage, section, number, group, name, p(question) + svg, `${r.n}개`, r.html);
    return r;
  };
  const TRI_Q = "선을 따라 그릴 수 있는 삼각형은 모두 몇 개인가요?";
  const BIG_Q = "크고 작은 삼각형은 모두 몇 개인가요?";
  const HEAD = "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형을 모두 셉니다.";
  const HEAD_EQ = "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 정삼각형을 모두 셉니다.";
  const G1 = "개념탐구 1 삼각형의 개수 - 분류하기", G2 = "개념탐구 2 삼각형의 개수 - 규칙 찾기", G3 = "개념탐구 3 예각삼각형, 직각삼각형, 둔각삼각형", G4 = "개념탐구 4 이등변삼각형", G5 = "개념탐구 5 정삼각형", G6 = "개념탐구 6 이등변삼각형의 활용";
  const stick = (segs, pts) => S(segs, 2.2) + dots(pts, 1.9);

  // 선분 목록으로 그림을 만들고 같은 선분을 돌려준다
  const cf = (segs, label, o = {}) => {
    const xs = segs.flatMap(s => [s[0], s[2]]), ys = segs.flatMap(s => [s[1], s[3]]);
    const x0 = Math.min(...xs, ...(o.extraX || [])), x1 = Math.max(...xs, ...(o.extraX || [])), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const pd = o.pad || 0;
    return { segs, svg: fig(x0 - pd, y0 - pd, x1 + pd, y1 + pd, (o.pre || "") + (o.stick ? stick(segs, o.stick) : S(segs, o.w || 1.1)) + (o.post || ""), label, o.sc || 2.2) };
  };

  // =====================================================================
  // 18쪽 (인쇄 23쪽)
  // =====================================================================
  const triGrid = (apex, u, h, n) => {
    const pt = (r, c) => [apex[0] + (c - r / 2) * u, apex[1] + r * h], segs = [], pts = [];
    for (let r = 0; r <= n; r++) for (let c = 0; c <= r; c++) {
      pts.push(pt(r, c));
      if (c < r) segs.push(sg(pt(r, c), pt(r, c + 1)));
      if (r < n) { segs.push(sg(pt(r, c), pt(r + 1, c))); segs.push(sg(pt(r, c), pt(r + 1, c + 1))); }
    }
    return { segs, pts };
  };
  {
    const g = triGrid([457.5, 104], 20.2, 16.6, 5);
    const fb = cf(g.segs, "크기가 같은 성냥개비 5개씩을 한 변으로 하는 큰 정삼각형 모양", { stick: g.pts });
    const r = countSol(g.segs, "풀이 기준: 성냥개비를 따라 세 변이 모두 있는 정삼각형을 모두 셉니다.", "정삼각형");
    add(18, "exploration", 1, G1, "성냥개비로 만든 모양에서 삼각형의 개수 구하기",
      p("크기가 같은 성냥개비로 다음과 같은 모양을 만들었습니다. 이 모양에서 찾을 수 있는 크고 작은 삼각형은 모두 몇 개인가요?") + fb.svg,
      `${r.n}개`,
      p("풀이 기준: 성냥개비를 따라 세 변이 모두 있는 삼각형을 모두 셉니다.") +
      p("꼭짓점이 위쪽인 삼각형은 한 변이 성냥개비 1개인 것 15개, 2개인 것 10개, 3개인 것 6개, 4개인 것 3개, 5개인 것 1개로 15 + 10 + 6 + 3 + 1 = 35(개)입니다.") +
      p("꼭짓점이 아래쪽인 삼각형은 한 변이 성냥개비 1개인 것 10개, 2개인 것 3개로 10 + 3 = 13(개)입니다.") +
      p(`따라서 모두 35 + 13 = ${r.n}(개)입니다.`));
  }
  {
    const x0 = 459, x1 = 522, y0 = 324, y1 = 387, mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    const segs = [...edges([x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]), sg([mx, y0], [mx, y1]), sg([x0, my], [x1, my])];
    for (const [a, b, c, d] of [[x0, y0, mx, my], [mx, y0, x1, my], [x0, my, mx, y1], [mx, my, x1, y1]]) segs.push([a, b, c, d], [c, b, a, d]);
    counting(18, "example", "1-1", G1, "정사각형을 16개의 삼각형으로 나눈 그림에서 삼각형의 개수 구하기",
      "오른쪽 그림은 정사각형을 모양과 크기가 같은 16개의 삼각형으로 나눈 것입니다. 선을 따라 그릴 수 있는 크고 작은 삼각형은 모두 몇 개인가요?",
      cf(segs, "정사각형을 가로·세로 가운데 선과 작은 정사각형의 대각선으로 16개의 삼각형으로 나눈 그림"), HEAD);
  }
  {
    const segs = [[367, 470, 500, 470], [386, 440, 520, 440], ...edges([367, 470], [386, 440], [410, 470], [430, 440], [455, 470], [473, 440], [500, 470], [520, 440]),
      [367, 470, 430, 440], [410, 470, 473, 440], [455, 470, 520, 440]];
    counting(18, "example", "1-2", G1, "평행한 두 선과 비스듬한 선으로 된 그림에서 삼각형의 개수 구하기", "오른쪽 그림에서 " + TRI_Q, cf(segs, "위아래 평행한 두 선 사이에 지그재그 선과 비스듬한 선 세 개를 그은 그림"), HEAD);
  }
  {
    const A = [468, 534], B = [423, 629], C = [522, 631], O = [467.5, 594];
    const segs = [...edges(A, B, C, A), sg(A, isect(A, O, B, C)), sg(B, isect(B, O, A, C)), sg(C, isect(C, O, A, B))];
    counting(18, "example", "1-3", G1, "한 점에서 만나는 세 선이 있는 삼각형에서 삼각형의 개수 구하기", "오른쪽 그림에서 " + TRI_Q, cf(segs, "삼각형의 세 꼭짓점에서 마주 보는 변으로 선을 그어 한 점에서 만나게 한 그림"), HEAD);
  }
  {
    const segs = [...edges([441, 739], [521, 740], [521, 667], [441, 739]), ...edges([441, 739], [451, 702], [521, 703]), sg([451, 702], [521, 740]), sg([482, 702.5], [521, 740])];
    counting(18, "example", "1-4", G1, "여러 선분으로 된 그림에서 삼각형의 개수 구하기", "오른쪽 그림에서 " + TRI_Q, cf(segs, "직각삼각형 모양 안에 여러 선분을 그은 그림"), HEAD);
  }

  // =====================================================================
  // 19쪽 (인쇄 24쪽)
  // =====================================================================
  {
    const b = [0, 1, 2, 3, 4].map(i => [118 + 29 * i, 220]), m = [0, 1, 2, 3].map(i => [132.5 + 29 * i, 194]), t = [0, 1, 2].map(i => [147 + 29 * i, 168]);
    const segs = [...edges(...b), ...edges(...m), ...edges(...t)];
    b.forEach((q, i) => { if (i > 0) segs.push(sg(q, m[i - 1])); if (i < 4) segs.push(sg(q, m[i])); });
    m.forEach((q, i) => { if (i < 3) segs.push(sg(q, t[i])); if (i > 0) segs.push(sg(q, t[i - 1])); });
    counting(19, "mission", 1, "Mission 삼각형의 개수", "성냥개비로 만든 모양에서 정삼각형의 개수 구하기",
      "다음 그림은 크기가 같은 성냥개비로 만든 모양입니다. 이 모양에서 찾을 수 있는 크고 작은 정삼각형은 모두 몇 개인가요?",
      cf(segs, "크기가 같은 성냥개비로 만든 사다리꼴 모양", { stick: [...b, ...m, ...t] }), "풀이 기준: 성냥개비를 따라 세 변이 모두 있는 정삼각형을 모두 셉니다.", "정삼각형");
  }
  {
    const rows = [[173], [160, 186], [147, 173, 199], [134, 160, 186, 212], [147, 173, 199], [160, 186], [173]], ys = [295, 312, 329, 346, 362, 379, 395];
    const P = rows.map((r, i) => r.map(x => [x, ys[i]])), segs = [];
    P.forEach(r => r.forEach((q, j) => { if (j < r.length - 1) segs.push(sg(q, r[j + 1])); }));
    for (let i = 0; i < 6; i++) {
      const a = P[i], b = P[i + 1];
      if (b.length > a.length) a.forEach((q, j) => { segs.push(sg(q, b[j]), sg(q, b[j + 1])); });
      else b.forEach((q, j) => { segs.push(sg(q, a[j]), sg(q, a[j + 1])); });
    }
    counting(19, "mission", 2, "Mission 삼각형의 개수", "마름모 모양 그림에서 삼각형의 개수 구하기", "다음 그림에서 " + TRI_Q, cf(segs, "작은 삼각형 18개로 이루어진 마름모 모양 그림"), HEAD);
  }
  {
    const segs = [...edges([116, 481], [228, 481], [228, 561], [116, 561], [116, 481]), sg([173, 481], [173, 561]), [116, 481, 173, 561], [173, 481, 116, 561], [173, 481, 228, 561], [228, 481, 173, 561]];
    counting(19, "mission", 3, "Mission 삼각형의 개수", "두 직사각형에 대각선을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 " + BIG_Q, cf(segs, "이웃한 두 직사각형에 각각 두 대각선을 그은 그림"), HEAD);
  }
  {
    const A = [143, 650], D = [241, 650], B = [114, 720], C = [208, 720];
    const segs = [...edges(A, D, C, B, A), sg(A, C), sg(D, B), sg(lerp(A, B, .5), lerp(D, C, .5)), sg(lerp(A, D, .5), lerp(B, C, .5))];
    counting(19, "mission", 4, "Mission 삼각형의 개수", "평행사변형에 선분을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 선을 따라 그릴 수 있는 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "평행사변형에 두 대각선과 두 중점선을 그은 그림"), HEAD);
  }
  {
    const T0 = [410, 154], BL = [367, 230], BR = [453, 230], mid = (a, b) => lerp(a, b, .5);
    const ML = mid(T0, BL), MR = mid(T0, BR), MB = mid(BL, BR);
    const t2 = [mid(ML, MR), mid(MR, MB), mid(ML, MB)];
    const t3 = [mid(t2[0], t2[1]), mid(t2[1], t2[2]), mid(t2[0], t2[2])];
    const segs = [...edges(T0, BL, BR, T0), ...edges(ML, MR, MB, ML), ...edges(...t2, t2[0]), ...edges(...t3, t3[0])];
    counting(19, "mission", 5, "Mission 삼각형의 개수", "삼각형 안에 변의 가운데 점을 이어 만든 그림에서 정삼각형의 개수 구하기",
      "다음 그림에서 크고 작은 정삼각형은 모두 몇 개 있나요?", cf(segs, "정삼각형 안에 각 변의 가운데 점을 이어 작은 정삼각형을 거듭 그린 그림"), HEAD_EQ, "정삼각형");
  }
  {
    const A = [409, 302], B = [368, 377], C = [453, 377], ML = onY(A, B, 340), MR = onY(A, C, 340), MB = [409.5, 377], N = [409, 340], P = [409, 352];
    const Q1 = onY(B, P, 358), Q2 = onY(C, P, 358);
    const segs = [...edges(A, B, C, A), sg(A, P), sg(ML, MR), sg(ML, Q1), sg(Q1, MB), sg(MR, Q2), sg(Q2, MB), sg(N, Q1), sg(N, Q2), sg(Q1, Q2), sg(B, P), sg(C, P)];
    counting(19, "mission", 6, "Mission 삼각형의 개수", "여러 선분을 그은 삼각형에서 삼각형의 개수 구하기", "다음 도형에서 선을 따라 그릴 수 있는 삼각형은 모두 몇 개인가요?", cf(segs, "삼각형 안에 여러 선분을 그은 그림"), HEAD);
  }
  {
    const L = [351, 543], Tp = [422, 484], Rr = [457, 544], D = [411.5, 543.5], F = onY(L, Tp, 520.5), E = onY(Tp, Rr, 509);
    const segs = [...edges(L, Tp, Rr, L), sg(Tp, D), sg(F, E), sg(E, D)];
    counting(19, "mission", 7, "Mission 삼각형의 개수", "삼각형 안에 선분을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 " + TRI_Q, cf(segs, "삼각형 안에 세 선분을 그은 그림"), HEAD);
  }
  {
    // 4×4 칸 점선판: 한 칸 20, 2×2 블록마다 두 대각선, 색칠한 작은 직각삼각형
    const x0 = 371, y0 = 641, c = 20, segs = [];
    for (let i = 0; i <= 4; i++) { segs.push([x0, y0 + c * i, x0 + 4 * c, y0 + c * i], [x0 + c * i, y0, x0 + c * i, y0 + 4 * c]); }
    for (const bx of [0, 2]) for (const by of [0, 2]) {
      const a = [x0 + bx * c, y0 + by * c], b = [a[0] + 2 * c, a[1] + 2 * c];
      segs.push([a[0], a[1], b[0], b[1]], [b[0], a[1], a[0], b[1]]);
    }
    const shade = [[411, 681], [411, 701], [431, 701]];
    const fb = cf(segs, "4×4칸 모눈에 두 대각선을 넣고 한 직각삼각형을 색칠한 그림", { pre: PG(shade, 0, "#cfcfcf") });
    const cen = [(411 + 411 + 431) / 3, (681 + 701 + 701) / 3];
    const all = trianglesOf(segs);
    const inside = (t, q) => {
      const s = (a, b, c2) => (b[0] - a[0]) * (c2[1] - a[1]) - (b[1] - a[1]) * (c2[0] - a[0]);
      const d = t.v.map((a, i) => s(a, t.v[(i + 1) % 3], q));
      return d.every(x => x > 0) || d.every(x => x < 0);
    };
    const mine = all.filter(t => inside(t, cen));
    const others = mine.filter(t => t.area > bySize(mine)[0].area * 1.08);
    add(19, "mission", 8, "Mission 삼각형의 개수", "색칠한 삼각형을 포함하는 삼각형의 개수 구하기",
      p("다음 그림에서 색칠한 삼각형을 포함하는 크고 작은 삼각형은 모두 몇 개인가요?") + fb.svg,
      `${others.length}개`,
      p("풀이 기준: 색칠한 삼각형 자신은 빼고, 색칠한 삼각형을 안에 포함하는 더 큰 삼각형만 셉니다.") +
      p(`선을 따라 그릴 수 있는 삼각형 중 색칠한 삼각형을 포함하는 것을 크기가 작은 것부터 세면 ${sizeText(others)}입니다.`) +
      p(`모두 ${bySize(others).map(x => x.n).join(" + ")} = ${others.length}(개)입니다.`));
  }

  // =====================================================================
  // 20쪽 (인쇄 25쪽)
  // =====================================================================
  const fanFig = (T0, L0, V0, ys, extra, label) => {
    const segs = [...edges(T0, L0, V0, T0), ...ys.map(y => sg(V0, onY(T0, L0, y))), ...(extra || [])];
    return cf(segs, label);
  };
  const FAN_Q = "선을 따라 그릴 수 있는 삼각형은 모두 몇 개인가요?";
  {
    const T0 = [475, 100], L0 = [381, 182], V0 = [516, 182];
    const fb = fanFig(T0, L0, V0, [123, 140, 156], null, "삼각형 한 변 위의 점 3개를 아래 꼭짓점과 이은 그림");
    const r = countSol(fb.segs, "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형을 모두 셉니다.");
    add(20, "exploration", 2, G2, "한 꼭짓점에서 그은 선분이 있는 삼각형에서 삼각형의 개수 구하기",
      p("오른쪽 그림에서 찾을 수 있는 크고 작은 삼각형은 모두 몇 개인가요?") + fb.svg, `${r.n}개`,
      p("풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형을 모두 셉니다.") +
      p("삼각형의 한 변 위에는 두 꼭짓점과 선분이 닿은 점 3개를 합해 5개의 점이 있고, 아래 꼭짓점에서 이 점들로 선분이 그어져 있습니다. 이 변 위의 두 점을 고를 때마다 삼각형이 1개씩 생기므로 4 + 3 + 2 + 1 = 10(개)입니다.") +
      p(`따라서 삼각형은 모두 ${r.n}개입니다.`));
  }
  counting(20, "example", "2-1", G2, "한 꼭짓점에서 선분을 여러 개 그은 삼각형에서 삼각형의 개수 구하기", "오른쪽 그림에서 " + FAN_Q,
    fanFig([490, 382], [431, 460], [517, 460], [404, 421, 437].map(y => y), [sg([454, 460], onY([490, 382], [517, 460], 404))], "삼각형 한 변 위의 점 3개를 아래 꼭짓점과 잇고 아랫변의 점에서 다른 변으로 선분을 그은 그림"), HEAD);
  counting(20, "example", "2-2", G2, "한 꼭짓점에서 선분을 여러 개 그은 삼각형에서 삼각형의 개수 구하기", "오른쪽 그림에서 " + FAN_Q,
    fanFig([494, 482], [421, 545], [526, 545], [500, 513, 525], [sg([421, 545], onY([494, 482], [526, 545], 503))], "삼각형 한 변 위의 점 3개를 아래 꼭짓점과 잇고 왼쪽 꼭짓점에서 오른쪽 변으로 선분을 그은 그림"), HEAD);
  {
    const T0 = [460, 583], L0 = [417, 650], R0 = [530, 649], D = [477, 650];
    const segs = [...edges(T0, L0, R0, T0), sg(T0, D), sg(D, onY(T0, L0, 630)), sg(D, onY(T0, L0, 607)), sg(D, onY(T0, R0, 615))];
    counting(20, "example", "2-3", G2, "아랫변의 한 점에서 선분을 여러 개 그은 삼각형에서 삼각형의 개수 구하기", "오른쪽 그림에서 " + FAN_Q, cf(segs, "삼각형 아랫변의 한 점에서 위 꼭짓점과 양쪽 변으로 선분을 그은 그림"), HEAD);
  }
  {
    const segs = [[411, 698, 528, 699], [420, 746, 528, 748], [477, 683, 436, 761], [497, 683, 452, 762], [430, 690, 500, 755], [440, 690, 510, 755], [450, 689, 521, 755]];
    counting(20, "example", "2-4", G2, "여러 선분이 엇갈린 그림에서 삼각형의 개수 구하기", "오른쪽 그림에서 " + FAN_Q, cf(segs, "두 가로선과 비스듬한 선분 다섯 개가 엇갈린 그림"), HEAD);
  }

  // =====================================================================
  // 21쪽 (인쇄 26쪽)
  // =====================================================================
  const M_Q = "다음 그림에서 " + FAN_Q;
  counting(21, "mission", 1, "Mission 삼각형의 개수", "한 꼭짓점에서 선분을 여러 개 그은 삼각형에서 삼각형의 개수 구하기", M_Q,
    fanFig([218, 143], [125, 221], [261, 221], [149, 162, 180, 190, 200].map((y, i) => y), null, "삼각형 한 변 위의 점 5개를 아래 꼭짓점과 이은 그림"), HEAD);
  counting(21, "mission", 2, "Mission 삼각형의 개수", "한 꼭짓점에서 선분을 여러 개 그은 삼각형에서 삼각형의 개수 구하기", M_Q,
    fanFig([211, 299], [118, 380], [250, 379], [308, 320, 337, 357], [sg([155, 380], onY([211, 299], [250, 379], 321))], "삼각형 한 변 위의 점 4개를 아래 꼭짓점과 잇고 아랫변의 점에서 다른 변으로 선분을 그은 그림"), HEAD);
  {
    const T0 = [180, 485], L0 = [136, 554], R0 = [244, 553], D = [194, 554.5];
    const segs = [...edges(T0, L0, R0, T0), sg(T0, D), ...[508, 531].map(y => sg(D, onY(T0, L0, y))), ...[505, 519, 536].map(y => sg(D, onY(T0, R0, y)))];
    counting(21, "mission", 3, "Mission 삼각형의 개수", "아랫변의 한 점에서 선분을 여러 개 그은 삼각형에서 삼각형의 개수 구하기", M_Q, cf(segs, "삼각형 아랫변의 한 점에서 위 꼭짓점과 양쪽 변 위의 점들로 선분을 그은 그림"), HEAD);
  }
  {
    const A = [145, 645], C = [223, 719];
    const segs = [...edges(A, [223, 645], C, [145, 719], A), ...[662, 681, 700].map(y => sg(A, [223, y])), sg(A, C), ...[171, 195].map(x => sg(A, [x, 719]))];
    counting(21, "mission", 4, "Mission 삼각형의 개수", "정사각형의 한 꼭짓점에서 선분을 그은 그림에서 삼각형의 개수 구하기", "다음 그림에서 찾을 수 있는 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "정사각형의 한 꼭짓점에서 마주 보는 두 변 위의 점들로 선분을 그은 그림"), HEAD);
  }
  {
    const V0 = [485, 152], L0 = [358, 220], R0 = [485, 220];
    const segs = [...edges(V0, L0, R0, V0), ...[381, 405, 432, 460].map(x => sg(V0, [x, 220])), sg(onX(V0, L0, 425), R0)];
    counting(21, "mission", 5, "Mission 삼각형의 개수", "직각삼각형의 한 꼭짓점에서 선분을 그은 도형에서 삼각형의 개수 구하기", "다음 도형에서 찾을 수 있는 크고 작은 삼각형은 모두 몇 개인가요?", cf(segs, "직각삼각형의 직각 꼭짓점 위쪽 꼭짓점에서 아랫변으로 선분을 여러 개 긋고 비스듬한 변에서 아래 꼭짓점으로 선분을 그은 그림"), HEAD);
  }
  {
    const segs = [[361, 330, 468.5, 330], [361, 378, 468.5, 378], [371, 321.9, 441.6, 386.6], [382.3, 321.5, 453.3, 386.5], [392.5, 321, 463.5, 385.8], [419.6, 318.1, 377.8, 390.8], [429.8, 318.1, 388.1, 390.8], [438.8, 318.1, 396.3, 390.8]];
    counting(21, "mission", 6, "Mission 삼각형의 개수", "가로선과 비스듬한 선들이 엇갈린 그림에서 삼각형의 개수 구하기", M_Q, cf(segs, "두 가로선과 오른쪽 아래로 향한 선 세 개, 왼쪽 아래로 향한 선 세 개가 엇갈린 그림"), HEAD);
  }
  {
    const A = [429, 468], L0 = [375, 540], R0 = [479, 540];
    const segs = [...edges(L0, A, R0, L0), ...[395, 411, 429, 443, 461].map(x => sg(A, [x, 540]))];
    for (const y of [514, 527]) segs.push(sg(onY(A, L0, y), onY(A, R0, y)));
    counting(21, "mission", 7, "Mission 삼각형의 개수", "꼭짓점에서 선분을 여러 개 그은 삼각형에 가로선을 그은 그림에서 삼각형의 개수 구하기", M_Q, cf(segs, "윗꼭짓점에서 아랫변으로 선분 다섯 개를 긋고 가로선 두 개를 그은 삼각형"), HEAD);
  }
  {
    const A = [421, 675], B = [381, 736], C = [473, 736];
    const segs = [...edges(A, B, C, A), ...[.25, .5, .75].map(t => sg(lerp(A, B, t), C)), ...[.25, .5, .75].map(t => sg(lerp(A, C, t), B))];
    const fb = cf(segs, "삼각형 가나다에서 변 가나의 사등분점과 꼭짓점 다를 잇고 변 가다의 사등분점과 꼭짓점 나를 이은 그림", { post: V(A, 0, -7, "가") + V(B, -7, 4, "나") + V(C, 7, 4, "다"), pad: 12 });
    const r = countSol(segs, "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형을 모두 셉니다.");
    add(21, "mission", 8, "Mission 삼각형의 개수", "사등분점을 이은 삼각형에서 삼각형의 개수 구하기",
      p("삼각형 가나다에서 선분 가나의 사등분점과 꼭짓점 다를 잇고, 선분 가다의 사등분점과 꼭짓점 나를 이었습니다. 이때 선을 따라 그릴 수 있는 크고 작은 삼각형은 모두 몇 개인가요?") + fb.svg,
      `${r.n}개`, r.html);
  }

  // =====================================================================
  // 22쪽 (인쇄 27쪽)
  // =====================================================================
  const grid = (x0, y0, dx, dy, cols, rows) => { const o = []; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) o.push([x0 + dx * c, y0 + dy * r]); return o; };
  {
    const gp = (c, r) => [112.5 + 13.4 * c, 134.5 + 13.5 * r];
    const base = [[0, 2, 2, 0], [6, 3, 8, 4], [15, 0, 16, 3], [21, 0, 25, 1]].map(([a, b, c, d]) => sg(gp(a, b), gp(c, d)));
    const ans = [[0, 2, 2, 4], [8, 4, 9, 2], [16, 3, 19, 2], [25, 1, 24, 5]].map(([a, b, c, d]) => sg(gp(a, b), gp(c, d)));
    const rms = [RM(gp(0, 2), gp(2, 0), gp(2, 4), 4.5), RM(gp(8, 4), gp(6, 3), gp(9, 2), 4.5), RM(gp(16, 3), gp(15, 0), gp(19, 2), 4.5), RM(gp(25, 1), gp(21, 0), gp(24, 5), 4.5)].join("");
    const pts = grid(112.5, 134.5, 13.4, 13.5, 27, 6);
    const board = (extra) => fig(104, 126, 480, 205, dots(pts, 1) + S(base, 1.4) + (extra || ""), "점판 위에 그어진 선분 네 개", 1.9);
    add(22, "exploration", 3, G3, "선분의 한 끝점에서 직각을 이루는 선분 그리기",
      p("다음 각 선분의 한 끝점에서 주어진 선분과 직각을 이루는 선분을 그어 보세요.") + board(),
      "풀이 참조",
      p("점판의 점을 따라 주어진 선분과 직각이 되는 방향으로 선분을 긋습니다. 선분이 오른쪽(왼쪽)으로 가로 a칸, 세로 b칸이면 직각인 선분은 가로 b칸, 세로 a칸 방향으로 가면 됩니다. 아래 그림의 선분은 그 한 가지입니다."),
      { answerVisual: board(S(ans, 1.4, ' stroke-dasharray="none"') + rms) });
  }
  {
    const gp = (c, r) => [132.5 + 13.4 * c, 376.3 + 13.5 * r];
    const tris = { "㉠": [[0, 3], [5, 0], [3, 4]], "㉡": [[5, 5], [9, 3], [10, 5]], "㉢": [[11, 0], [12, 4], [15, 3]], "㉣": [[17, 3], [20, 1], [19, 5]], "㉤": [[23, 0], [26, 2], [21, 4]] };
    let body = dots(grid(132.5, 376.3, 13.4, 13.5, 27, 6), 1);
    const kinds = {};
    for (const k in tris) {
      const P = tris[k].map(([c, r]) => gp(c, r));
      body += PG(P, 1.4);
      const t = { v: P }; kinds[k] = kindOf(t, 0.5);
      const lm = P.slice().sort((a, b) => a[0] - b[0])[0];
      body += T(lm[0] - 8, lm[1] + 1, k, 9);
    }
    const ob = Object.keys(kinds).filter(k => kinds[k] === "둔각");
    add(22, "example", "3-1", G3, "점판에 그려진 삼각형 중 둔각삼각형 찾기",
      p("다음 점판에 그려진 삼각형 중에서 둔각삼각형을 모두 찾아 그 기호를 쓰세요.") + fig(120, 366, 495, 452, body, "점판에 그려진 삼각형 ㉠, ㉡, ㉢, ㉣, ㉤", 1.9),
      ob.join(", "),
      p("각 삼각형에서 가장 큰 각이 직각보다 큰지 살펴봅니다. 점판의 칸을 따라 직각을 재어 보면 다음과 같습니다.") +
      p(Object.keys(tris).map(k => `${k}은 ${kinds[k] === "둔각" ? "한 각이 직각보다 크므로 둔각삼각형" : kinds[k] === "직각" ? "한 각이 직각이므로 직각삼각형" : "세 각이 모두 직각보다 작으므로 예각삼각형"}`).join(", ") + "입니다.") +
      p(`따라서 둔각삼각형은 ${ob.join(", ")}입니다.`));
  }
  add(22, "example", "3-2", G3, "두 각을 골라 둔각삼각형을 만드는 방법의 수 구하기",
    p("다음 중 두 각을 골라 둔각삼각형을 만들려고 합니다. 두 각을 고를 수 있는 서로 다른 방법은 모두 몇 가지인가요?") +
    `<div style="text-align:center;margin:8px auto;border:1px solid #222;padding:6px 10px;width:fit-content;max-width:100%">15°, &nbsp; 25°, &nbsp; 45°, &nbsp; 65°, &nbsp; 95°, &nbsp; 145°</div>`,
    "10가지",
    p("삼각형의 세 각의 합은 180°이므로, 고른 두 각의 합이 180°보다 작아야 하고 세 각 중 하나가 90°보다 커야 합니다.") +
    p("① 둔각 95°를 고르는 경우: 다른 한 각은 합이 180°보다 작아야 하므로 15°, 25°, 45°, 65°의 4가지입니다.") +
    p("② 둔각 145°를 고르는 경우: 다른 한 각은 15°, 25°의 2가지입니다.") +
    p("③ 두 각이 모두 예각이고 합이 90°보다 작아 나머지 한 각이 둔각이 되는 경우: (15°, 25°), (15°, 45°), (15°, 65°), (25°, 45°)의 4가지입니다.") +
    p("따라서 4 + 2 + 4 = 10(가지)입니다."));
  {
    const T0 = [456.5, 590], L0 = [425.5, 665.5], R0 = [518, 665.5], F = [456.5, 665.5];
    const segs = [...edges(T0, L0, R0, T0), sg(T0, F)];
    for (const y of [615, 641]) segs.push(sg(onY(T0, L0, y), onY(T0, R0, y)));
    segs.push(sg(F, onY(T0, R0, 616)), sg(F, onY(T0, R0, 641)), sg(T0, [485, 665.5]));
    const marks = [RM([456.5, 665.5], 90, 180, 5), RM([456.5, 615], 90, 180, 5), RM([456.5, 641], 90, 180, 5)].join("");
    const fb = cf(segs, "삼각형 안에 높이와 가로선 두 개, 그리고 여러 선분을 그은 도형에 직각 표시 세 곳", { post: marks });
    const r = countSol(segs, "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각인 것을 모두 셉니다.", "직각삼각형", t => kindOf(t) === "직각");
    add(22, "example", "3-3", G3, "도형에서 직각삼각형의 개수 구하기",
      p("오른쪽 도형에서 찾을 수 있는 크고 작은 직각삼각형은 모두 몇 개인가요?") + fb.svg, `${r.n}개`,
      p("풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각인 것을 모두 셉니다.") +
      p("가운데 세로 선분과 가로 선분, 가운데 세로 선분과 아랫변이 서로 직각이므로 이 직각을 낀 삼각형을 찾습니다.") + p(`직각삼각형은 모두 ${r.n}개입니다.`));
  }
  {
    const T0 = [484.1, 692.1], L0 = [426.6, 746.6], R0 = [518.8, 750];
    const onB = x => [x, L0[1] + (x - L0[0]) / (R0[0] - L0[0]) * (R0[1] - L0[1])];
    const segs = [...edges(T0, L0, R0, T0), sg(T0, onB(449.4)), sg(T0, onB(504.4)), sg(L0, onY(T0, R0, 730.4))];
    const tris = trianglesOf(segs), ac = tris.filter(t => kindOf(t) === "예각").length, ob = tris.filter(t => kindOf(t) === "둔각").length, rt = tris.filter(t => kindOf(t) === "직각").length;
    add(22, "example", "3-4", G3, "예각삼각형에 선분을 그은 그림에서 예각삼각형과 둔각삼각형의 개수 구하기",
      p("오른쪽 그림은 예각삼각형의 두 꼭짓점에서 3개의 선분을 그은 것입니다. 예각삼각형과 둔각삼각형은 각각 몇 개씩 있나요? (단, 그림에서 어느 각도 직각은 아닙니다.)") + cf(segs, "예각삼각형의 윗꼭짓점에서 아랫변으로 선분 두 개, 왼쪽 꼭짓점에서 오른쪽 변으로 선분 한 개를 그은 그림").svg,
      `예각삼각형 ${ac}개, 둔각삼각형 ${ob}개`,
      p("풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형을 모두 찾아 가장 큰 각이 90°보다 작으면 예각삼각형, 90°보다 크면 둔각삼각형으로 셉니다.") +
      p(`삼각형은 모두 ${tris.length}개이고, 이 중 가장 큰 각이 90°보다 작은 것이 ${ac}개, 90°보다 큰 것이 ${ob}개입니다.`) +
      p(`따라서 예각삼각형은 ${ac}개, 둔각삼각형은 ${ob}개입니다.`));
  }

  // =====================================================================
  // 23쪽 (인쇄 28쪽)
  // =====================================================================
  {
    const gp = (c, r) => [90 + 17.8 * c, 162 + 18 * r], pts = grid(90, 162, 17.8, 18, 11, 5);
    const frame = `<rect x="80" y="150" width="200" height="97" rx="9" stroke-width="1"/>`;
    const seg = S([sg(gp(2, 3), gp(8, 3))], 1.5);
    const board = extra => fig(76, 146, 284, 251, frame + dots(pts, 1.1) + seg + (extra || ""), "점판에 주어진 선분 하나", 1.5);
    const acute = [gp(2, 3), gp(8, 3), gp(3, 0)], obtuse = [gp(2, 3), gp(8, 3), gp(5, 2)];
    add(23, "mission", 1, "Mission 삼각형의 분류", "점판의 선분을 한 변으로 하는 예각삼각형과 둔각삼각형 그리기",
      p("다음 점판에 주어진 선분을 한 변으로 하는 예각삼각형과 둔각삼각형을 각각 그려 보세요.") + board(),
      "풀이 참조",
      p("점판의 점을 이어 선분의 두 끝점과 한 점을 꼭짓점으로 하는 삼각형을 그립니다. 세 각이 모두 직각보다 작게 그리면 예각삼각형, 한 각이 직각보다 크게 그리면 둔각삼각형입니다. 아래 그림은 그 한 가지입니다."),
      { answerVisual: `<p style="text-align:center">예각삼각형</p>` + board(PG(acute, 1.5)) + `<p style="text-align:center">둔각삼각형</p>` + board(PG(obtuse, 1.5)) });
  }
  {
    const V0 = [214, 349], L0 = [124, 405], R0 = [214, 405];
    const segs = [...edges(V0, L0, R0, V0), ...[146, 170, 191].map(x => sg(V0, [x, 405]))];
    const fb = cf(segs, "직각삼각형의 위 꼭짓점에서 아랫변으로 선분 세 개를 그은 그림", { post: RM(R0, 90, 180, 6) });
    const r = countSol(segs, "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각보다 큰 것을 모두 셉니다.", "둔각삼각형", t => kindOf(t) === "둔각");
    add(23, "mission", 2, "Mission 삼각형의 분류", "직각삼각형에 선분을 그은 그림에서 둔각삼각형의 개수 구하기",
      p("다음 그림은 직각삼각형의 한 꼭짓점에서 3개의 선분을 그은 것입니다. 그림에서 크고 작은 둔각삼각형은 모두 몇 개인가요?") + fb.svg, `${r.n}개`,
      p("풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각보다 큰 것을 모두 셉니다.") +
      p("아랫변 위의 점 중 직각이 있는 꼭짓점보다 왼쪽에 있는 점 4개(왼쪽 꼭짓점 포함)에서 위 꼭짓점으로 선분이 그어져 있으므로, 직각이 있는 꼭짓점 쪽 점에서 먼 점 둘을 밑변의 두 끝으로 하는 삼각형이 둔각삼각형이 됩니다.") + p(`둔각삼각형은 모두 ${r.n}개입니다.`));
  }
  {
    const A = [164.5, 493], L0 = [113, 545], R0 = [226, 545];
    const segs = [...edges(A, L0, R0, A), ...[121, 143, 164.5, 183, 200, 220].map(x => sg(A, [x, 545]))];
    const fb = cf(segs, "삼각형의 윗꼭짓점에서 아랫변으로 선분 여섯 개를 그은 그림", { post: RM([164.5, 545], 90, 180, 6) });
    const r = countSol(segs, "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각보다 큰 것을 모두 셉니다.", "둔각삼각형", t => kindOf(t) === "둔각");
    add(23, "mission", 3, "Mission 삼각형의 분류", "삼각형에 선분을 그은 그림에서 둔각삼각형의 개수 구하기",
      p("다음 그림에서 선을 따라 그릴 수 있는 둔각삼각형은 모두 몇 개인가요?") + fb.svg, `${r.n}개`,
      p("풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각보다 큰 것을 모두 셉니다.") +
      p("직각 표시가 있는 선분을 기준으로 왼쪽에서 아랫변 위의 두 점과 위 꼭짓점으로 이루어진 삼각형 가운데, 직각보다 큰 각이 생기는 것을 찾습니다.") + p(`둔각삼각형은 모두 ${r.n}개입니다.`));
  }
  {
    const P = { TL: [83, 661], T1: [136, 660], T2: [190, 661], T3: [231, 660], TR: [272, 661], BL: [83, 720], B1: [119, 720], B2: [153, 720], B3: [197, 720], B4: [225, 720], BR: [272, 720] };
    const cuts = [["TL", "B1"], ["B1", "T1"], ["T1", "B2"], ["T1", "B3"], ["T2", "B3"], ["B3", "T3"], ["T3", "B4"], ["T3", "BR"]].map(([a, b]) => sg(P[a], P[b]));
    const lab = [["㉠", 95, 707], ["㉡", 115, 675], ["㉢", 138, 708], ["㉣", 167, 708], ["㉤", 172, 675], ["㉥", 207, 672], ["㉦", 211, 712], ["㉧", 240, 708], ["㉨", 262, 676]];
    const pcs = { "㉠": ["BL", "TL", "B1"], "㉡": ["TL", "T1", "B1"], "㉢": ["T1", "B1", "B2"], "㉣": ["T1", "B2", "B3"], "㉤": ["T1", "T2", "B3"], "㉥": ["T2", "T3", "B3"], "㉦": ["B3", "B4", "T3"], "㉧": ["T3", "B4", "BR"], "㉨": ["T3", "TR", "BR"] };
    const kinds = {}; for (const k in pcs) kinds[k] = kindOf({ v: pcs[k].map(n => P[n]) }, 3);
    const body = `<rect x="83" y="661" width="189" height="59" fill="#e3e3e3" stroke-width="1.2"/>` + DS(cuts) + lab.map(([s, x, y]) => `<circle cx="${x}" cy="${y}" r="5.6" fill="#fff" stroke-width="0.8"/>` + T(x, y, s, 7.5)).join("");
    const ac = Object.keys(kinds).filter(k => kinds[k] === "예각"), ob = Object.keys(kinds).filter(k => kinds[k] === "둔각");
    add(23, "mission", 4, "Mission 삼각형의 분류", "직사각형 종이를 잘라 만든 삼각형 분류하기",
      p("직사각형 모양의 종이를 점선을 따라 잘랐습니다. 예각삼각형과 둔각삼각형을 모두 찾아 각각 기호를 쓰세요.") + fig(76, 655, 280, 726, body, "직사각형 종이에 점선을 그어 삼각형 아홉 조각으로 나눈 그림", 2.2),
      `예각삼각형: ${ac.join(", ")} / 둔각삼각형: ${ob.join(", ")}`,
      p("각 조각에서 가장 큰 각을 살펴봅니다. 직사각형의 모서리에 있는 조각 ㉠과 ㉨은 직각이 있는 직각삼각형이므로 예각삼각형도 둔각삼각형도 아닙니다.") +
      p(`가장 큰 각이 직각보다 작은 조각은 ${ac.join(", ")}이고, 직각보다 큰 조각은 ${ob.join(", ")}입니다.`));
  }
  {
    const P1 = [429.5, 168], P2 = [361, 196], P3 = [463, 196], P4 = [382, 242], P5 = [429.5, 240];
    const segs = [sg(P2, P3), sg(P1, P4), sg(P1, P5), sg(P2, P5), sg(P3, P4)];
    const Q = isect(P1, P4, P2, P5), C = [429.5, 196];
    const fb = cf(segs, "별 모양 도형에 직각 표시가 두 곳 있는 그림", { post: RM(C, 90, 0, 6) + RM(Q, P1, P2, 6), sc: 2.3 });
    const r = countSol(segs, "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각인 것을 모두 셉니다.", "직각삼각형", t => kindOf(t) === "직각");
    add(23, "mission", 5, "Mission 삼각형의 분류", "직각이 2개 있는 별 모양에서 직각삼각형의 개수 구하기",
      p("다음 그림은 직각 2개가 있는 별 모양의 도형입니다. 선을 따라 그릴 수 있는 직각삼각형의 개수를 구하세요.") + fb.svg, `${r.n}개`,
      p("풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각인 것을 모두 셉니다.") +
      p("직각 표시가 있는 두 곳에서 서로 수직인 두 선분을 한 변씩 가진 삼각형을 찾습니다. 한 곳마다 직각을 낀 삼각형이 3개씩 있습니다.") + p(`따라서 직각삼각형은 모두 ${r.n}개입니다.`));
  }
  add(23, "mission", 6, "Mission 삼각형의 분류", "두 각을 골라 예각삼각형을 만드는 방법의 수 구하기",
    p("다음 중 두 각을 골라 예각삼각형을 만들려고 합니다. 두 각을 고를 수 있는 서로 다른 방법은 모두 몇 가지인가요?") +
    `<div style="text-align:center;margin:8px auto;border:1px solid #222;padding:6px 10px;width:fit-content;max-width:100%">15°, &nbsp; 25°, &nbsp; 45°, &nbsp; 65°, &nbsp; 70°, &nbsp; 80°</div>`,
    "9가지",
    p("예각삼각형은 세 각이 모두 90°보다 작아야 합니다. 두 각의 합이 90°보다 크면 나머지 한 각 180° − (두 각의 합)이 90°보다 작아집니다. 그러므로 두 각의 합이 90°보다 큰 경우를 찾습니다.") +
    p("15°와 짝: 80°(합 95°) 1가지. 25°와 짝: 70°, 80° 2가지(25° + 65° = 90°는 직각삼각형이 되므로 안 됩니다). 45°와 짝: 65°, 70°, 80° 3가지. 65°와 짝: 70°, 80° 2가지. 70°와 80° 1가지.") +
    p("따라서 1 + 2 + 3 + 2 + 1 = 9(가지)입니다."));
  {
    const A = [453, 497], B = [366, 538], C = [453, 579], O = [422, 538];
    const segs = [...edges(A, B, C, A), sg(A, O), sg(O, C), sg(B, O), sg(O, onX(A, B, 407)), sg(O, onX(A, B, 391)), sg(O, onX(B, C, 407)), sg(O, onX(B, C, 391))];
    const fb = cf(segs, "삼각형 안의 한 점에서 꼭짓점과 변 위의 점들로 선분을 여러 개 그은 그림");
    const r = countSol(segs, "풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각보다 큰 것을 모두 셉니다.", "둔각삼각형", t => kindOf(t) === "둔각");
    add(23, "mission", 7, "Mission 삼각형의 분류", "삼각형 안에 선분을 그은 그림에서 둔각삼각형의 개수 구하기",
      p("다음 그림에서 찾을 수 있는 크고 작은 둔각삼각형은 모두 몇 개인지 구하세요. (단, 그림의 어느 각도 직각은 아닙니다.)") + fb.svg, `${r.n}개`,
      p("풀이 기준: 그림의 선분을 따라 세 변이 모두 그어져 있는 삼각형 중 한 각이 직각보다 큰 것을 모두 셉니다.") +
      p(`삼각형을 모두 찾아 가장 큰 각이 90°보다 큰 것을 가려 세면 ${sizeText(r.tris, "둔각삼각형")}으로 모두 ${r.n}개입니다.`));
  }
  {
    const times = [["㉠", "10시 10분"], ["㉡", "12시 15분"], ["㉢", "1시 35분"], ["㉣", "3시 30분"], ["㉤", "5시 42분"], ["㉥", "8시 29분"], ["㉦", "9시 35분"], ["㉧", "6시 46분"], ["㉨", "11시 15분"]];
    const calc = (h, m) => { const a = Math.abs((h % 12) * 30 + m * 0.5 - m * 6) % 360; return a > 180 ? 360 - a : a; };
    const ob = times.filter(([, t]) => { const [h, m] = t.match(/\d+/g).map(Number); return calc(h, m) > 90; });
    const rows = [times.slice(0, 3), times.slice(3, 6), times.slice(6, 9)];
    const tbl = `<div style="margin:8px auto;width:fit-content;max-width:100%;text-align:center">${rows.map(r => `<div>${r.map(([s, t]) => `<span style="display:inline-block;min-width:130px;padding:2px 8px">${s} ${t}</span>`).join("")}</div>`).join("")}</div>`;
    add(23, "mission", 8, "Mission 삼각형의 분류", "시침과 분침이 이루는 각이 둔각인 시각 찾기",
      p("시계의 시침과 분침이 이루는 작은 쪽의 각이 둔각인 것을 모두 찾아 기호를 쓰세요.") + tbl,
      ob.map(x => x[0]).join(", "),
      p("시침은 1시간에 30°, 1분에 0.5°씩 움직이고 분침은 1분에 6°씩 움직입니다. 12시를 0°로 하여 두 바늘의 각의 차를 구하고, 180°보다 크면 360°에서 뺀 작은 쪽의 각을 봅니다.") +
      p(times.map(([s, t]) => { const [h, m] = t.match(/\d+/g).map(Number); return `${s} ${t}: ${calc(h, m)}°`; }).join(", ") + "입니다.") +
      p(`90°보다 큰 것은 ${ob.map(x => x[0]).join(", ")}입니다.`));
  }

  // =====================================================================
  // 24쪽 (인쇄 29쪽)
  // =====================================================================
  const reflect = (q, a, b) => { // 점 q 를 직선 ab 에 대해 대칭
    const dx = b[0] - a[0], dy = b[1] - a[1], t = ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy);
    const f = [a[0] + dx * t, a[1] + dy * t];
    return [2 * f[0] - q[0], 2 * f[1] - q[1]];
  };
  const dsh = d => `<path d="${d}" stroke-width="0.8" stroke-dasharray="2 2.2"/>`;
  {
    const T0 = [477, 96], B = [477, 176], Rr = [503, 176];
    const body = S([sg(T0, B), sg(T0, Rr), sg(B, Rr)], 1.3) + RM(B, 90, 0, 5.5) + dsh("M476.5 96C462 110 463 160 476 177") + dsh("M478 96C496 104 510 142 503 177") + dsh("M478 179C486 183 497 183 503 179") +
      T(455, 138, "24cm", 9) + T(502, 131, "25cm", 9) + T(490, 187, "7cm", 9);
    add(24, "exploration", 4, G4, "직각삼각형 2개를 이어 붙인 이등변삼각형의 둘레의 차 구하기",
      p("오른쪽과 같은 삼각형 2개를 이어 붙여서 만들 수 있는 두 개의 이등변삼각형 중에서 예각삼각형의 세 변의 길이의 합과 둔각삼각형의 세 변의 길이의 합의 차는 몇 cm인지 구하세요.") + fig(440, 90, 524, 192, body, "세 변이 7cm, 24cm, 25cm인 직각삼각형", 2.4),
      "34cm",
      p("같은 직각삼각형 2개를 같은 길이의 변끼리 붙여서 이등변삼각형을 만듭니다.") +
      p("24cm인 변끼리 붙이면 세 변이 25cm, 25cm, 7 × 2 = 14(cm)인 이등변삼각형이 됩니다. 꼭짓점의 각이 직각삼각형의 작은 각 2개를 합친 것이므로 90°보다 작아 예각삼각형입니다. 세 변의 길이의 합은 25 + 25 + 14 = 64(cm)입니다.") +
      p("7cm인 변끼리 붙이면 세 변이 25cm, 25cm, 24 × 2 = 48(cm)인 이등변삼각형이 됩니다. 꼭짓점의 각이 90°보다 크므로 둔각삼각형입니다. 세 변의 길이의 합은 25 + 25 + 48 = 98(cm)입니다.") +
      p("따라서 두 길이의 합의 차는 98 − 64 = 34(cm)입니다."));
  }
  {
    const G = [450, 368], N = [430, 426], D = [472, 426], Rr = [517, 426], Bb = [515, 372], M = isect(G, D, N, Bb);
    const body = S([sg(G, N), sg(G, D), sg(N, Rr), sg(N, Bb), sg(D, Bb)], 1.2) + AM(G, N, D, "40°", { r: 13, font: 8.5 }) + AM(M, G, Bb, "", { r: 8 }) +
      V(G, 0, -8, "ㄱ") + V(N, -7, 4, "ㄴ") + V(D, 0, 8, "ㄷ") + V(Rr, 8, 0, "ㄹ") + V(Bb, 0, -8, "ㅂ") + V(M, 1, 10, "ㅁ");
    add(24, "example", "4-1", G4, "이등변삼각형의 각을 이등분하는 선분으로 생긴 각 구하기",
      p("삼각형 ㄱㄴㄷ은 이등변삼각형이고 각 ㄴㄱㄷ의 크기는 40°입니다. 각 ㄱㄴㄷ과 각 ㄱㄷㄹ의 크기를 각각 똑같이 둘로 나누는 선분 ㄴㅂ과 선분 ㄷㅂ을 그어 삼각형 ㅂㄴㄷ을 그렸을 때, 각 ㄱㅁㅂ의 크기를 구하세요.") + fig(418, 356, 532, 440, body, "이등변삼각형 ㄱㄴㄷ의 변 ㄴㄷ을 늘이고 각을 이등분하는 선분 ㄴㅂ, ㄷㅂ을 그은 그림", 2.4),
      "75°",
      p("풀이 기준: 각 ㄴㄱㄷ이 꼭지각이므로 변 ㄱㄴ과 변 ㄱㄷ의 길이가 같은 이등변삼각형으로 봅니다.") +
      p("각 ㄱㄴㄷ = 각 ㄱㄷㄴ = (180° − 40°) ÷ 2 = 70°입니다.") +
      p("선분 ㄴㅂ이 각 ㄱㄴㄷ을 똑같이 둘로 나누므로 각 ㅁㄴㄷ = 70° ÷ 2 = 35°입니다.") +
      p("삼각형 ㅁㄴㄷ에서 각 ㄴㅁㄷ = 180° − 35° − 70° = 75°이고, 각 ㄱㅁㅂ은 각 ㄴㅁㄷ과 맞꼭지각이므로 75°입니다."));
  }
  {
    const top = [[393, 482], [421, 482], [450, 482], [480, 482], [509, 482]], bot = [[404, 527], [435, 527], [464, 527], [494, 527]];
    const zig = [top[0], bot[0], top[1], bot[1], top[2], bot[2], top[3], bot[3], top[4]];
    const body = S([sg(top[0], top[4]), sg(bot[0], bot[3])], 1.3) + PL(zig, 1.3) + dots([[520, 510], [524, 510], [528, 510]], 0.9) +
      dsh("M393 482C384 492 382 515 403 528") + dsh("M394 480C402 474 414 474 421 481") + T(407, 477, "6cm", 9) + T(373, 506, "10cm", 9);
    add(24, "example", "4-2", G4, "이등변삼각형 10개를 이어 붙인 도형의 둘레 구하기",
      p("오른쪽 그림과 같이 이등변삼각형 10개를 겹치지 않게 이어 붙였을 때의 둘레의 길이는 몇 cm인지 구하세요.") + fig(366, 468, 534, 536, body, "밑변이 6cm이고 다른 두 변이 10cm인 이등변삼각형을 위아래로 번갈아 이어 붙인 그림", 2.3),
      "80cm",
      p("풀이 기준: 이등변삼각형은 한 변이 6cm이고 나머지 두 변이 각각 10cm인 삼각형으로 봅니다.") +
      p("위로 향한 삼각형과 아래로 향한 삼각형을 번갈아 붙이면 비스듬한 변은 이웃한 삼각형과 맞닿아 안쪽으로 들어가므로, 양 끝의 비스듬한 변 2개와 위쪽·아래쪽의 6cm 변만 둘레가 됩니다.") +
      p("아래로 향한 삼각형 5개의 윗변 6cm가 위쪽에 놓이므로 6 × 5 = 30(cm), 위로 향한 삼각형 5개의 아랫변 6cm가 아래쪽에 놓이므로 6 × 5 = 30(cm)이고, 양 끝의 비스듬한 변은 10 × 2 = 20(cm)입니다.") + p("따라서 둘레는 30 + 30 + 20 = 80(cm)입니다."));
  }
  {
    const l = 38, c19 = Math.cos(19 * Math.PI / 180), s19 = Math.sin(19 * Math.PI / 180), c57 = Math.cos(57 * Math.PI / 180), s57 = Math.sin(57 * Math.PI / 180), c95 = Math.cos(95 * Math.PI / 180), s95 = Math.sin(95 * Math.PI / 180);
    const G = [366, 631], N = [G[0] + l * c19, G[1] - l * s19], Bb = [N[0] + l * c19, G[1]], D = [Bb[0] + l * c57, Bb[1] - l * s57], S5 = [D[0] + l * c57, G[1]], Rr = [S5[0] + l * c95, S5[1] - l * s95];
    const M = [G[0] + 152 * c19, G[1] - 152 * s19], O = [518, 631];
    const body = S([sg(G, M), sg(G, O), sg(N, Bb), sg(Bb, D), sg(D, S5), sg(S5, Rr)], 1.2) +
      mark(G, N, 2) + mark(N, Bb, 2) + mark(Bb, D, 2) + mark(D, S5, 2) + mark(S5, Rr, 2) +
      AM(S5, Rr, O, "95°", { r: 12, font: 8.5 }) + AM(G, M, O, "", { r: 14 }) +
      V(G, -7, 2, "ㄱ") + V(N, -3, -8, "ㄴ") + V(D, -6, -7, "ㄷ") + V(Rr, -8, -4, "ㄹ") + V(M, 8, -2, "ㅁ") + V(Bb, 0, 9, "ㅂ") + V(S5, 0, 9, "ㅅ") + V(O, 8, 1, "ㅇ");
    add(24, "example", "4-3", G4, "길이가 같은 선분들이 이어진 그림에서 각의 크기 구하기",
      p("오른쪽 그림에서 선분 ㄱㄴ, 선분 ㄴㅂ, 선분 ㄷㅂ, 선분 ㄷㅅ, 선분 ㄹㅅ의 길이는 같습니다. 각 ㄹㅅㅇ의 크기가 95°일 때, 각 ㅁㄱㅇ의 크기를 구하세요.") + fig(356, 576, 530, 642, body, "점 ㄱ에서 나온 두 반직선 사이에 같은 길이의 선분들이 이어진 그림", 2.4),
      "19°",
      p("각 ㅁㄱㅇ의 크기를 □라고 합니다.") +
      p("삼각형 ㄱㄴㅂ에서 선분 ㄴㄱ과 선분 ㄴㅂ의 길이가 같으므로 각 ㄴㅂㄱ = □, 각 ㅂㄴㄷ = □ + □ = □ × 2입니다.") +
      p("삼각형 ㄴㅂㄷ에서 선분 ㅂㄴ과 선분 ㅂㄷ의 길이가 같으므로 각 ㅂㄷㄴ = □ × 2이고 각 ㄷㅂㅅ = □ + □ × 2 = □ × 3입니다.") +
      p("삼각형 ㄷㅂㅅ에서 선분 ㄷㅂ과 선분 ㄷㅅ의 길이가 같으므로 각 ㄷㅅㅂ = □ × 3이고, 각 ㅅㄷㄹ = □ + □ × 3 = □ × 4입니다.") +
      p("삼각형 ㄹㄷㅅ에서 선분 ㅅㄷ과 선분 ㅅㄹ의 길이가 같으므로 각 ㅅㄹㄷ = □ × 4이고, 각 ㄹㅅㅇ = □ + □ × 4 = □ × 5입니다.") +
      p("□ × 5 = 95°이므로 □ = 19°입니다."));
  }
  {
    const Nn = [445, 711], D = [522, 711], G = [483, 683], Rh = [473.5, 711], Bb = reflect(Nn, G, Rh), M = isect(G, Bb, Nn, D);
    const pre = PG([[319, 710], [357, 685], [394, 710]], 1.2, "#c9c9c9") + V([319, 710], -7, 3, "ㄴ") + V([357, 685], 2, -8, "ㄱ") + V([394, 710], 8, 2, "ㄷ") + `<path d="M417 698.5h6v-3.5l8 6-8 6v-3.5h-6z" fill="#111" stroke="none"/>`;
    const body = pre + PG([G, Rh, Bb], 0, "#c9c9c9") + PG([G, Rh, D], 0, "#c9c9c9") + DS([sg(Nn, G), sg(Nn, Rh)]) + S([sg(Rh, D), sg(G, Bb), sg(G, Rh), sg(G, D), sg(Rh, Bb)], 1.2) + AM(G, Bb, D, "40°", { r: 14, font: 8.5, labelAt: [504, 686] }) +
      V(Nn, -7, 3, "ㄴ") + V(G, 2, -8, "ㄱ") + V(D, 8, 2, "ㄷ") + V(Rh, -2, 8, "ㄹ") + V(M, 5, 8, "ㅁ") + V(Bb, 6, 7, "ㅂ");
    add(24, "example", "4-4", G4, "이등변삼각형을 접었을 때 각의 크기 구하기",
      p("이등변삼각형 ㄱㄴㄷ을 그림과 같이 선분 ㄱㄹ과 선분 ㄹㅂ의 길이가 같아지도록 접었을 때, 각 ㄱㄹㅂ의 크기를 구하세요.") + fig(308, 676, 534, 736, body, "이등변삼각형 ㄱㄴㄷ의 변 ㄴㄷ 위의 점 ㄹ을 지나는 선분 ㄱㄹ을 접는 선으로 접은 그림", 2.4),
      "110°",
      p("풀이 기준: 변 ㄱㄴ과 변 ㄱㄷ의 길이가 같은 이등변삼각형으로 봅니다. 접은 선은 선분 ㄱㄹ이고, 점 ㄴ이 점 ㅂ에 겹칩니다.") +
      p("각 ㄱㄴㄷ = 각 ㄱㄷㄴ = ○라고 합니다. 접으면 겹치는 각은 같으므로 각 ㄴㄱㄹ = 각 ㅂㄱㄹ이고, 각 ㄱㅂㄹ = 각 ㄱㄴㄹ = ○입니다.") +
      p("삼각형 ㄱㄹㅂ에서 선분 ㄱㄹ과 선분 ㄹㅂ의 길이가 같으므로 각 ㄹㄱㅂ = 각 ㄹㅂㄱ = ○입니다. 그러므로 각 ㄴㄱㄹ = 각 ㅂㄱㄹ = ○입니다.") +
      p("각 ㄴㄱㄷ = ○ + ○ + 40° = ○ × 2 + 40°이고, 삼각형 ㄱㄴㄷ에서 각 ㄴㄱㄷ = 180° − ○ × 2입니다. 따라서 ○ × 2 + 40° = 180° − ○ × 2, ○ × 4 = 140°, ○ = 35°입니다.") +
      p("삼각형 ㄱㄹㅂ에서 각 ㄱㄹㅂ = 180° − 35° − 35° = 110°입니다."));
  }

  // =====================================================================
  // 25쪽 (인쇄 30쪽)
  // =====================================================================
  const GM = "Mission 이등변삼각형";
  {
    const A = [254, 121], B = [254, 190], C = [286, 190];
    const body = S([sg(A, B), sg(A, C), sg(B, C)], 1.4) + RM(B, 90, 0, 5.5) + dsh("M253 121C238 140 238 172 253 190") + T(240, 156, "8cm", 9);
    add(25, "mission", 1, GM, "반으로 접어 포갠 직각삼각형으로 처음 이등변삼각형의 둘레 구하기",
      p("이등변삼각형 모양의 종이를 반으로 접어 완전히 포갰더니 세 변의 길이의 합이 24cm인 오른쪽 그림과 같은 직각삼각형이 되었습니다. 처음 이등변삼각형의 세 변의 길이의 합은 몇 cm인가요? (단, 처음 이등변삼각형은 예각삼각형입니다.)") + fig(228, 114, 296, 198, body, "한 변이 8cm인 직각삼각형", 2.4),
      "32cm",
      p("직각삼각형의 8cm가 아닌 직각을 낀 변을 □cm, 가장 긴 변을 △cm라고 하면 □ + 8 + △ = 24이므로 □ + △ = 16(cm)입니다.") +
      p("직각삼각형의 세 변의 길이를 정수로 생각하면 8cm인 변이 직각을 낀 변일 때 6cm, 8cm, 10cm가 되고(6 + 8 + 10 = 24) 이것이 세 변의 길이의 합이 24cm인 직각삼각형입니다.") +
      p("이 직각삼각형을 두 개 붙여 이등변삼각형을 만드는 방법은 두 가지입니다. 8cm인 변끼리 붙이면 세 변이 10cm, 10cm, 12cm인 예각삼각형이 되고, 6cm인 변끼리 붙이면 10cm, 10cm, 16cm인 둔각삼각형이 됩니다.") +
      p("처음 이등변삼각형은 예각삼각형이므로 세 변의 길이의 합은 10 + 10 + 12 = 32(cm)입니다."));
  }
  {
    const cx = 187.7, cy = 374.5, r = 34.7, pts = [];
    for (let k = 0; k < 10; k++) pts.push([cx + r * Math.cos(k * Math.PI / 5), cy - r * Math.sin(k * Math.PI / 5)]);
    const body = `<circle cx="${cx}" cy="${cy}" r="${r}" stroke-width="1.2"/>` + dots(pts, 1.7);
    add(25, "mission", 2, GM, "원 위의 10개의 점으로 만들 수 있는 이등변삼각형의 종류 구하기",
      p("다음 그림과 같이 원 위에 일정한 간격으로 10개의 점을 찍었습니다. 3개의 점을 이어 그릴 수 있는 이등변삼각형은 모두 몇 가지인가요? (단, 뒤집거나 돌려서 같은 모양은 한 가지로 생각합니다.)") + fig(148, 336, 228, 414, body, "원 위에 일정한 간격으로 찍은 10개의 점", 2.4),
      "4가지",
      p("원 위의 점이 10개이므로 이웃한 두 점 사이의 간격은 36°입니다. 꼭지각이 되는 점에서 같은 간격만큼 떨어진 두 점을 이으면 이등변삼각형이 됩니다.") +
      p("꼭지각의 점에서 양쪽으로 1칸씩 떨어진 점을 잇는 경우, 2칸씩, 3칸씩, 4칸씩 떨어진 점을 잇는 경우가 있습니다. 5칸씩이면 두 점이 같은 점이 되므로 안 됩니다.") +
      p("서로 다른 모양은 1칸, 2칸, 3칸, 4칸으로 모두 4가지입니다. 10개의 점은 일정한 간격이므로 정삼각형은 만들 수 없습니다."));
  }
  {
    const l = 52.7, c20 = Math.cos(20 * Math.PI / 180), s20 = Math.sin(20 * Math.PI / 180), N = [108, 541];
    const Rh = [N[0] + l * c20, N[1] - l * s20], M = [N[0] + 2 * l * c20, 541], G = [M[0] + l * 0.5, 541 - l * 0.866], D = [M[0] + l, 541];
    const body = S([sg(N, G), sg(N, D), sg(Rh, M), sg(M, G), sg(G, D)], 1.4) + AM(N, G, D, "20°", { r: 22, font: 8.5 }) + AM(G, M, D, "", { r: 11 }) +
      V(N, -7, 2, "ㄴ") + V(G, 1, -8, "ㄱ") + V(D, 8, 3, "ㄷ") + V(Rh, -6, -6, "ㄹ") + V(M, 0, 9, "ㅁ");
    add(25, "mission", 3, GM, "같은 길이의 선분이 이어진 삼각형에서 각의 크기 구하기",
      p("다음 삼각형 ㄱㄴㄷ에서 선분 ㄴㄹ, 선분 ㄹㅁ, 선분 ㅁㄱ, 선분 ㄱㄷ의 길이가 모두 같을 때, 각 ㄷㄱㅁ의 크기를 구하세요.") + fig(98, 486, 272, 556, body, "각 ㄴ이 20°인 삼각형 ㄱㄴㄷ 안에 같은 길이의 선분 ㄴㄹ, ㄹㅁ, ㅁㄱ과 ㄱㄷ이 이어진 그림", 2.3),
      "60°",
      p("삼각형 ㄹㄴㅁ에서 선분 ㄹㄴ과 선분 ㄹㅁ의 길이가 같으므로 각 ㄹㅁㄴ = 각 ㄹㄴㅁ = 20°이고, 각 ㄱㄹㅁ = 20° + 20° = 40°입니다.") +
      p("삼각형 ㅁㄹㄱ에서 선분 ㅁㄹ과 선분 ㅁㄱ의 길이가 같으므로 각 ㅁㄱㄹ = 각 ㅁㄹㄱ = 40°이고, 각 ㄱㅁㄷ = 20° + 40° = 60°입니다.") +
      p("삼각형 ㄱㅁㄷ에서 선분 ㄱㅁ과 선분 ㄱㄷ의 길이가 같으므로 각 ㄱㄷㅁ = 각 ㄱㅁㄷ = 60°이고, 각 ㄷㄱㅁ = 180° − 60° − 60° = 60°입니다."));
  }
  {
    const G = [148, 656], N = [148, 743], D = [223, 743], M = [207, 670], Bb = onX(G, M, 185), Rh = onY(M, D, 710);
    const body = S([sg(G, M), sg(M, D), sg(G, N), sg(N, D), sg(N, Bb), sg(N, Rh)], 1.4) + RM(N, 90, 0, 5) + mark(G, N, 1) + mark(N, Bb, 1) + mark(N, D, 2) + mark(N, Rh, 2) +
      AM(Bb, N, M, "102°", { r: 9, font: 8.5 }) + AM(Rh, N, D, "76°", { r: 10, font: 8.5 }) + AM(M, Bb, Rh, "", { r: 8 }) +
      `<circle cx="203" cy="700" r="5.6" fill="#fff" stroke-width="0.8"/>` + T(203, 700, "㉮", 8) + `<path d="M203 694.4L204.6 678" stroke-width="0.8"/>` +
      V(G, -6, -3, "ㄱ") + V(N, -7, 7, "ㄴ") + V(D, 7, 6, "ㄷ") + V(M, 8, -3, "ㅁ") + V(Bb, -2, -8, "ㅂ") + V(Rh, 8, -1, "ㄹ");
    add(25, "mission", 4, GM, "사각형 안에서 길이가 같은 변을 이용해 각 ㉮의 크기 구하기",
      p("다음 그림에서 각 ㄱㄴㄷ은 직각이고, 변 ㄱㄴ과 변 ㄴㅂ의 길이가 같고, 변 ㄴㄷ과 변 ㄴㄹ의 길이가 같을 때, 각 ㉮의 크기는 몇 도인가요?") + fig(136, 648, 238, 756, body, "직각 ㄴ이 있는 사각형 ㄱㄴㄷㅁ 안에 선분 ㄴㅂ과 ㄴㄹ을 그은 그림", 2.3),
      "116°",
      p("삼각형 ㄴㄷㄹ에서 선분 ㄴㄷ과 선분 ㄴㄹ의 길이가 같으므로 각 ㄴㄷㄹ = 각 ㄴㄹㄷ = 76°이고 각 ㄹㄴㄷ = 180° − 76° × 2 = 28°입니다.") +
      p("각 ㄱㄴㄹ = 90° − 28° = 62°입니다. 삼각형 ㄴㄱㅂ에서 각 ㄴㅂㄱ = 180° − 102° = 78°이고 선분 ㄴㄱ과 선분 ㄴㅂ의 길이가 같으므로 각 ㄴㄱㅂ = 78°, 각 ㄱㄴㅂ = 180° − 78° × 2 = 24°입니다.") +
      p("각 ㅂㄴㄹ = 62° − 24° = 38°입니다. 사각형 ㄴㅂㅁㄹ에서 각 ㄴㄹㅁ = 180° − 76° = 104°이므로 각 ㉮ = 360° − 38° − 102° − 104° = 116°입니다."));
  }
  {
    const N = [367, 222], D = [468, 222], G = [404, 157], Rh = [417, 208];
    const body = S([sg(N, G), sg(G, D), sg(N, D), sg(G, Rh), sg(N, Rh), sg(Rh, D)], 1.4) +
      AM(N, Rh, D, "15°", { r: 22, font: 8.5, labelAt: [388, 230], leader: true }) + AM(D, N, Rh, "15°", { r: 22, font: 8.5, labelAt: [448, 230], leader: true }) + AM(Rh, G, D, "120°", { r: 8, font: 8.5, labelAt: [432, 195], leader: true }) + AM(D, Rh, G, "30°", { r: 16, font: 8.5, labelAt: [470, 206], leader: true }) + AM(N, G, Rh, "", { r: 14 }) +
      V(G, -2, -7, "ㄱ") + V(N, -7, 3, "ㄴ") + V(D, 8, 3, "ㄷ") + V(Rh, -9, 2, "ㄹ");
    add(25, "mission", 5, GM, "삼각형 안의 점을 이은 그림에서 각 ㄱㄴㄹ의 크기 구하기",
      p("다음 그림과 같은 삼각형 ㄱㄴㄷ에서 각 ㄱㄴㄹ의 크기를 구하세요.") + fig(356, 148, 488, 238, body, "삼각형 ㄱㄴㄷ 안의 점 ㄹ을 세 꼭짓점과 이은 그림", 2.3),
      "45°",
      p("삼각형 ㄴㄹㄷ에서 각 ㄹㄴㄷ = 각 ㄹㄷㄴ = 15°이므로 선분 ㄹㄴ과 선분 ㄹㄷ의 길이가 같고, 각 ㄴㄹㄷ = 180° − 15° × 2 = 150°입니다.") +
      p("삼각형 ㄱㄹㄷ에서 각 ㄱㄹㄷ = 120°, 각 ㄱㄷㄹ = 30°이므로 각 ㄹㄱㄷ = 180° − 120° − 30° = 30°입니다. 두 각이 같으므로 선분 ㄹㄱ과 선분 ㄹㄷ의 길이가 같습니다.") +
      p("따라서 선분 ㄹㄱ과 선분 ㄹㄴ의 길이가 같고, 각 ㄱㄹㄴ = 360° − 120° − 150° = 90°입니다.") +
      p("삼각형 ㄹㄴㄱ은 직각이등변삼각형이므로 각 ㄱㄴㄹ = (180° − 90°) ÷ 2 = 45°입니다."));
  }
  {
    const Nn = [337, 381], D = [493, 381], L0 = 156, ang = 20 * Math.PI / 180;
    const G = [Nn[0] + L0 * Math.cos(ang), Nn[1] - L0 * Math.sin(ang)], Rh = lerp(Nn, G, 0.7), Mm = [D[0] - Math.hypot(G[0] - D[0], G[1] - D[1]), 381];
    const body = PG([Nn, Rh, Mm], 0, "#e6e6e6") + PG([Mm, Rh, D], 0, "#c9c9c9") + DS([sg(Rh, G), sg(G, D)]) + S([sg(Nn, Rh), sg(Rh, Mm), sg(Rh, D), sg(Nn, D)], 1.4) +
      AM(Rh, Nn, Mm, "", { r: 8 }) + AM(Mm, Rh, D, "", { r: 8 }) + AM(D, G, Rh, "40°", { r: 14, font: 8.5, labelAt: [480, 366], leader: false }) + AM(D, Rh, Mm, "", { r: 18 }) +
      V(Nn, -7, 3, "ㄴ") + V(G, 2, -8, "ㄱ") + V(D, 8, 3, "ㄷ") + V(Rh, 1, -8, "ㄹ") + V(Mm, 0, 9, "ㅁ");
    add(25, "mission", 6, GM, "이등변삼각형을 접었을 때 두 각의 크기의 합 구하기",
      p("이등변삼각형 ㄱㄴㄷ을 다음 그림과 같이 접었습니다. 각 ㄷㅁㄹ과 각 ㄴㄹㅁ의 크기의 합을 구하세요.") + fig(326, 322, 508, 390, body, "이등변삼각형 ㄱㄴㄷ의 꼭짓점 ㄱ이 변 ㄴㄷ 위의 점 ㅁ에 오도록 선분 ㄹㄷ을 접는 선으로 접은 그림", 2.3),
      "140°",
      p("풀이 기준: 변 ㄴㄱ과 변 ㄴㄷ의 길이가 같은 이등변삼각형으로 봅니다. 접은 선은 선분 ㄹㄷ이고, 점 ㄱ이 점 ㅁ에 겹칩니다.") +
      p("각 ㄴㄱㄷ = 각 ㄴㄷㄱ = □라고 합니다. 접으면 겹치는 각은 같으므로 각 ㄱㄷㄹ = 각 ㅁㄷㄹ = 40°, 각 ㄷㅁㄹ = 각 ㄷㄱㄹ = □입니다.") +
      p("삼각형 ㄹㄷㄱ에서 각 ㄱㄹㄷ = 180° − 40° − □ = 140° − □이므로 각 ㅁㄹㄷ도 140° − □이고, 각 ㄴㄹㅁ = 180° − (140° − □) × 2 = □ × 2 − 100°입니다.") +
      p("삼각형 ㄴㄹㅁ에서 각 ㄴ = 180° − □ × 2, 각 ㄴㅁㄹ = 180° − □이므로 (180° − □ × 2) + (□ × 2 − 100°) + (180° − □) = 180°, 260° − □ = 180°, □ = 80°입니다.") +
      p("따라서 각 ㄷㅁㄹ + 각 ㄴㄹㅁ = 80° + (80° × 2 − 100°) = 80° + 60° = 140°입니다."));
  }
  {
    const top = [[390, 498], [430, 498], [470, 498]], bot = [[371, 553], [411, 553], [451, 553], [488, 553]];
    const zig = [bot[0], top[0], bot[1], top[1], bot[2], top[2], bot[3]];
    const body = S([sg(top[0], top[2]), sg(bot[0], bot[3])], 1.4) + PL(zig, 1.4) + dots([[500, 527], [505, 527], [510, 527]], 0.9) +
      `<ellipse cx="392" cy="527" rx="21" ry="29" stroke-width="0.8" stroke-dasharray="1.6 2.4"/>` + T(357, 524, "12cm", 9) + T(416, 524, "12cm", 9) + T(393, 566, "8cm", 9);
    add(25, "mission", 7, GM, "이등변삼각형을 이어 그린 도형의 둘레로 삼각형의 개수 구하기",
      p("다음 그림과 같이 크기와 모양이 같은 이등변삼각형을 겹치지 않게 이어서 그렸을 때, 전체 도형의 둘레가 88cm가 되려면 이등변삼각형 몇 개를 이어서 그려야 하나요?") + fig(350, 490, 520, 572, body, "한 변이 8cm이고 나머지 두 변이 12cm인 이등변삼각형을 위아래로 번갈아 이어 붙인 그림", 2.3),
      "8개",
      p("이등변삼각형을 번갈아 붙이면 이웃한 삼각형이 맞닿는 12cm 변은 둘레에서 빠지고, 양 끝의 12cm 변 2개와 위쪽·아래쪽의 8cm 변만 둘레가 됩니다.") +
      p("삼각형이 □개이면 8cm인 변이 □개 놓이므로 둘레는 12 × 2 + 8 × □ = 24 + 8 × □(cm)입니다.") +
      p("24 + 8 × □ = 88이므로 8 × □ = 64, □ = 8(개)입니다."));
  }
  {
    const xu = 24.2, yu = 32.4, pts = [[0, 0], [2, 0], [4, 0], [1, 1], [3, 1], [0, 2], [2, 2], [4, 2]].map(([x, y]) => [432 + xu * 0.98 * x, 606 + yu * 0.9 * y]);
    add(25, "mission", 8, GM, "8개의 점을 이어 만들 수 있는 이등변삼각형의 개수 구하기",
      p("오른쪽 그림과 같이 8개의 점이 일정한 간격으로 놓여 있습니다. 이 점들을 선분으로 연결하여 만들 수 있는 이등변삼각형은 모두 몇 개인가요? (단, 다른 점을 연결해서 만든 삼각형은 다른 삼각형으로 생각합니다.)") + fig(420, 598, 540, 680, dots([[432, 607], [480, 606], [527, 605], [456, 637], [503, 637], [431, 672], [478, 672], [525, 671]], 2), "세 줄로 3개, 2개, 3개씩 놓인 8개의 점", 2.0),
      "22개",
      p("이웃한 점 사이의 거리가 모두 같으므로 이웃한 세 점을 이으면 정삼각형이 됩니다. 정삼각형도 두 변의 길이가 같으므로 이등변삼각형입니다.") +
      p("① 이웃한 세 점을 이은 작은 정삼각형: 6개") +
      p("② 한 점에서 이웃한 두 점으로 이은 같은 길이의 두 변과, 그 두 점을 이은 긴 변으로 된 둔각 이등변삼각형: 12개") +
      p("③ 작은 정삼각형보다 크고 기울어진 정삼각형(가운데 줄의 점 하나와 왼쪽 또는 오른쪽 끝 점 2개를 이은 것): 2개") +
      p("④ 한 변이 작은 정삼각형의 변의 2배인 큰 정삼각형: 2개") +
      p("따라서 이등변삼각형은 모두 6 + 12 + 2 + 2 = 22(개)입니다."));
  }

  // =====================================================================
  // 26쪽 (인쇄 31쪽)
  // =====================================================================
  {
    const O = [437, 185], r = 73.5, pt = a => [O[0] + r * Math.cos(a * Math.PI / 180), O[1] - r * Math.sin(a * Math.PI / 180)];
    const G = pt(90), Nn = pt(0), Rh = pt(60), D = [437, 142];
    const arc = `A${r} ${r} 0 0 1`;
    const body = `<path d="M${G[0]} ${G[1]}L${D[0]} ${D[1]}L${n1(Rh[0])} ${n1(Rh[1])}A${r} ${r} 0 0 0 ${G[0]} ${G[1]}Z" fill="#e3e3e3" stroke="none"/>` +
      `<path d="M${D[0]} ${D[1]}L${n1(Rh[0])} ${n1(Rh[1])}L${Nn[0]} ${Nn[1]}Z" fill="#bdbdbd" stroke="none"/>` +
      `<path d="M${n1(Rh[0])} ${n1(Rh[1])}A${r} ${r} 0 0 1 ${Nn[0]} ${Nn[1]}L${n1(Rh[0])} ${n1(Rh[1])}Z" fill="#e3e3e3" stroke="none"/>` +
      `<path d="M${G[0]} ${G[1]}A${r} ${r} 0 0 1 ${Nn[0]} ${Nn[1]}" stroke-width="1.3"/>` + S([sg(G, D), sg(D, Rh), sg(D, Nn), sg(Rh, Nn)], 1.3) + DS([sg(D, O), sg(O, Nn)]) + RM(O, 90, 0, 5.5) +
      AM(D, Rh, Nn, "", { r: 9 }) + V(G, -7, -3, "ㄱ") + V(D, -9, 0, "ㄷ") + V(Rh, 6, -7, "ㄹ") + V(Nn, 8, 5, "ㄴ") + V(O, -7, 7, "ㅇ");
    add(26, "exploration", 5, G5, "접은 종이에서 각의 크기 구하기",
      p("오른쪽 그림과 같이 점 ㅇ을 원의 중심으로 하는 원의 일부분 모양의 종이를 접었을 때, 원의 중심 ㅇ은 원 위의 점 ㄹ과 겹쳐집니다. 이때 각 ㄹㄷㄴ의 크기를 구하세요.") + fig(426, 104, 528, 196, body, "중심이 ㅇ인 사분원 모양 종이를 선분 ㄷㄴ을 접는 선으로 접어 점 ㅇ이 원 위의 점 ㄹ에 겹친 그림", 2.4),
      "60°",
      p("접으면 점 ㅇ이 점 ㄹ에 겹치므로 선분 ㄴㅇ과 선분 ㄴㄹ의 길이가 같습니다. 선분 ㅇㄹ도 원의 반지름이므로 선분 ㅇㄴ, 선분 ㅇㄹ, 선분 ㄴㄹ의 길이가 모두 같아 삼각형 ㅇㄴㄹ은 정삼각형입니다.") +
      p("따라서 각 ㅇㄴㄹ = 60°이고, 선분 ㄴㄷ이 이 각을 똑같이 둘로 나누므로 각 ㅇㄴㄷ = 30°입니다.") +
      p("삼각형 ㅇㄷㄴ에서 각 ㄷㅇㄴ = 90°이므로 각 ㅇㄷㄴ = 180° − 90° − 30° = 60°이고, 접으면 겹치는 각은 같으므로 각 ㄹㄷㄴ = 각 ㅇㄷㄴ = 60°입니다."));
  }
  {
    const u = 10.6, h = 9.18, q = (x, rw) => [430 + u * x, 296 + h * rw];
    const A = q(0, 0), B = q(3, 0), C = q(7, 0), D = q(-1.5, 3), E = q(1.5, 3), F = q(4.5, 3), G = q(5, 4), H = q(4, 4), I = q(9, 4), J = q(1.5, 9), K = q(6.5, 9);
    const body = S([sg(A, C), sg(A, D), sg(A, E), sg(D, F), sg(B, E), sg(B, G), sg(C, G), sg(C, I), sg(H, I), sg(D, J), sg(J, F), sg(J, K), sg(H, K), sg(I, K)], 1.4);
    add(26, "example", "5-1", G5, "정삼각형 9개를 붙여 만든 도형의 둘레 구하기",
      p("오른쪽 그림은 정삼각형 9개를 붙여 만든 도형입니다. 가장 작은 정삼각형의 한 변의 길이가 1cm일 때, 이 도형의 둘레의 길이를 구하세요.") + fig(408, 290, 532, 382, body, "크기가 다른 정삼각형 9개를 붙여 만든 도형", 2.3),
      "30cm",
      p("가장 작은 정삼각형(한 변 1cm)을 기준으로 이웃한 정삼각형들의 한 변을 차례로 구합니다. 왼쪽 위의 정삼각형 3개는 한 변이 3cm입니다.") +
      p("위쪽 가운데 큰 정삼각형의 한 변은 3 + 1 = 4cm이고 오른쪽 위의 정삼각형도 4cm입니다. 왼쪽 아래의 큰 정삼각형의 한 변은 3 + 3 = 6cm입니다.") +
      p("아래쪽 두 정삼각형은 한 변이 6 − 1 = 5cm, 1 + 4 = 5cm입니다.") +
      p("둘레는 위쪽 3 + 4 = 7(cm), 오른쪽 위 4cm, 오른쪽 아래 5cm, 아래쪽 5cm, 왼쪽 아래 6cm, 왼쪽 위 3cm를 모두 더해 7 + 4 + 5 + 5 + 6 + 3 = 30(cm)입니다."));
  }
  {
    const Nn = [403, 502], G = [424, 468.5], D = [481, 502], Rh = [522, 438], M = isect(G, D, Nn, Rh);
    const body = S([sg(Nn, G), sg(G, D), sg(Nn, Rh), sg(Rh, D), sg(Nn, D)], 1.4) + RM(G, Nn, D, 5.5) + RM(D, Rh, G, 5.5) + DS([sg(G, [433, 468.5]), sg([437, 472], M)]) +
      AM(M, Rh, D, "60°", { r: 10, font: 8.5 }) + AM(D, M, Nn, "30°", { r: 20, font: 8.5 }) + T(441, 466, "6cm", 9) +
      V(G, -3, -7, "ㄱ") + V(Nn, -7, 5, "ㄴ") + V(D, 6, 7, "ㄷ") + V(Rh, 6, -3, "ㄹ") + V(M, 2, 9, "ㅁ");
    add(26, "example", "5-2", G5, "직각삼각형의 각을 이용해 변의 길이 구하기",
      p("오른쪽 그림에서 변 ㄹㅁ의 길이를 구하세요.") + fig(394, 428, 534, 514, body, "각 ㄱ과 각 ㄷ이 직각인 두 삼각형이 선분 ㄱㅁㄷ과 ㄴㅁㄹ로 겹친 그림", 2.3),
      "24cm",
      p("풀이 기준: 6cm는 선분 ㄱㅁ의 길이로 봅니다.") +
      p("삼각형 ㄱㄴㅁ에서 각 ㄴㄱㅁ = 90°, 각 ㄱㅁㄴ = 각 ㄹㅁㄷ(맞꼭지각) = 60°이므로 각 ㄱㄴㅁ = 30°이고, 선분 ㄴㅁ = 선분 ㄱㅁ × 2 = 12(cm)입니다.") +
      p("삼각형 ㅁㄴㄷ에서 각 ㅁㄴㄷ = 30°, 각 ㅁㄷㄴ = 30°이므로 선분 ㅁㄴ과 선분 ㅁㄷ의 길이가 같아 선분 ㅁㄷ = 12cm입니다.") +
      p("삼각형 ㅁㄷㄹ에서 각 ㄹㄷㅁ = 90°, 각 ㄷㅁㄹ = 60°이므로 각 ㄷㄹㅁ = 30°이고, 선분 ㄹㅁ = 선분 ㅁㄷ × 2 = 24(cm)입니다."));
  }
  {
    const f1 = (() => {
      const A = [168, 574], B = [136, 629], C = [168, 629];
      const body = S([sg(A, B), sg(A, C), sg(B, C)], 1.5) + RM(C, 90, 180, 5.5) + dsh("M167 574C158 576 152 580 150 588") + dsh("M137 604C135 612 135 620 137 627") + dsh("M137 631C141 634 146 635 150 635") + dsh("M160 635C163 634 165 633 168 631") + T(147, 598, "6cm", 9) + T(152, 647, "3cm", 9);
      return `<p style="text-align:center">(1)</p>` + fig(124, 566, 180, 656, body, "한 변이 6cm이고 가장 짧은 변이 3cm인 직각삼각형", 2.4);
    })();
    const f2 = (() => {
      const A = [371, 574], B = [338, 629], C = [371, 629];
      const body = S([sg(A, B), sg(A, C), sg(B, C)], 1.5) + RM(C, 90, 180, 5.5) + AM(B, A, C, "60°", { r: 12, font: 8.5 }) + dsh("M370 574C361 576 356 580 353 588") + dsh("M339 604C337 612 337 620 339 627") + dsh("M340 631C344 634 349 635 353 635") + dsh("M363 635C366 634 368 633 371 631") + T(349, 598, "10cm", 9) + T(354, 647, "5cm", 9);
      return `<p style="text-align:center">(2)</p>` + fig(326, 566, 384, 656, body, "한 변이 10cm이고 가장 짧은 변이 5cm이며 한 각이 60°인 직각삼각형", 2.4);
    })();
    add(26, "example", "5-3", G5, "정삼각형을 반으로 나눈 도형임을 설명하기",
      p("다음 각 도형이 정삼각형을 반으로 나눈 도형임을 설명하세요.") + f1 + f2,
      "풀이 참조",
      p("(1) 같은 직각삼각형 2개를 3cm인 변이 서로 닿게 붙이면 한 변이 3 + 3 = 6(cm)이고 나머지 두 변이 각각 6cm인 삼각형이 되어 세 변의 길이가 모두 같으므로 정삼각형입니다. 따라서 (1)은 정삼각형을 반으로 나눈 도형입니다.") +
      p("(2) 이 직각삼각형의 나머지 한 각은 180° − 90° − 60° = 30°입니다. 같은 직각삼각형 2개를 5cm인 변이 서로 닿게 붙이면 세 각이 60°, 30° + 30° = 60°, 60°로 모두 같고, 한 변이 5 + 5 = 10(cm)인 삼각형이 됩니다. 세 각이 모두 60°인 삼각형은 정삼각형이므로 (2)는 정삼각형을 반으로 나눈 도형입니다."));
  }
  {
    const s = 68, c47 = Math.cos(47.5 * Math.PI / 180), s47 = Math.sin(47.5 * Math.PI / 180), c12 = Math.cos(12.5 * Math.PI / 180), s12 = Math.sin(12.5 * Math.PI / 180);
    const D = [477, 759], Nn = [409, 762], Rh = [D[0] + s * c47, D[1] - s * s47], G = [Rh[0] - s * c12, Rh[1] - s * s12];
    const body = PG([G, Rh, D, Nn], 1.4, "#cfcfcf") + S([sg(Nn, Rh)], 1.4) + mark(G, Rh, 1) + mark(Rh, D, 1) + mark(Nn, D, 1) +
      AM(Rh, G, D, "60°", { r: 12, font: 8.5 }) + AM(D, Nn, Rh, "130°", { r: 14, font: 8.5 }) + V(G, 0, -8, "ㄱ") + V(Rh, 8, -3, "ㄹ") + V(D, 4, 9, "ㄷ") + V(Nn, -7, 5, "ㄴ");
    add(26, "example", "5-4", G5, "길이가 같은 세 변으로 된 사각형에서 각의 크기 구하기",
      p("오른쪽 그림에서 변 ㄱㄹ, 변 ㄹㄷ, 변 ㄴㄷ의 길이가 모두 같을 때 각 ㄱㄴㄹ의 크기를 구하세요.") + fig(398, 684, 534, 770, body, "사각형 ㄱㄴㄷㄹ에 대각선 ㄴㄹ을 그은 그림", 2.3),
      "30°",
      p("삼각형 ㄱㄹㄷ에서 선분 ㄹㄱ과 선분 ㄹㄷ의 길이가 같고 각 ㄱㄹㄷ = 60°이므로 정삼각형입니다. 따라서 선분 ㄱㄷ의 길이도 같고 각 ㄱㄷㄹ = 60°입니다.") +
      p("각 ㄱㄷㄴ = 130° − 60° = 70°이고, 삼각형 ㄷㄱㄴ에서 선분 ㄷㄱ과 선분 ㄷㄴ의 길이가 같으므로 각 ㄷㄴㄱ = (180° − 70°) ÷ 2 = 55°입니다.") +
      p("삼각형 ㄷㄴㄹ에서 선분 ㄷㄴ과 선분 ㄷㄹ의 길이가 같으므로 각 ㄷㄴㄹ = (180° − 130°) ÷ 2 = 25°입니다.") +
      p("따라서 각 ㄱㄴㄹ = 55° − 25° = 30°입니다."));
  }

  // =====================================================================
  // 27쪽 (인쇄 32쪽)
  // =====================================================================
  const GN = "Mission 정삼각형";
  {
    const Nn = [200, 203], D = [278, 203], G = [239, 135.5], Bb = [246.8, 203], M = lerp(G, D, 0.2), Rh = [246.8, 203 - 1.7321 * 46.8];
    const body = S([sg(Nn, Rh), sg(G, D), sg(Nn, D), sg(Rh, Bb)], 1.4) + AM(Rh, G, M, "", { r: 14 }) +
      V(Rh, 0, -8, "ㄹ") + V(G, -7, -4, "ㄱ") + V(M, 8, 0, "ㅁ") + V(Nn, -7, 5, "ㄴ") + V(D, 7, 5, "ㄷ") + V(Bb, 0, 9, "ㅂ");
    add(27, "mission", 1, GN, "정삼각형 위의 점을 이은 그림에서 각의 크기 구하기",
      p("오른쪽 삼각형 ㄱㄴㄷ은 한 변이 10cm인 정삼각형이고, 선분 ㄴㅂ의 길이는 6cm, 선분 ㄱㅁ의 길이는 2cm입니다. 각 ㄱㄹㅁ의 크기를 구하세요.") + fig(188, 112, 292, 216, body, "정삼각형 ㄱㄴㄷ의 변 ㄴㄱ을 늘인 선 위의 점 ㄹ과 변 ㄴㄷ 위의 점 ㅂ을 이은 선분이 변 ㄱㄷ을 지나는 그림", 2.3),
      "30°",
      p("선분 ㄷㅂ = 10 − 6 = 4(cm), 선분 ㄷㅁ = 10 − 2 = 8(cm)입니다. 선분 ㄷㅁ의 가운데 점을 ㅅ이라고 하면 선분 ㄷㅅ = 4cm = 선분 ㄷㅂ이고 각 ㅂㄷㅅ = 60°이므로 삼각형 ㄷㅂㅅ은 정삼각형입니다.") +
      p("그러면 선분 ㅅㅂ = 선분 ㅅㅁ = 4cm이므로 삼각형 ㅅㅂㅁ은 이등변삼각형이고, 각 ㅂㅅㅁ = 180° − 60° = 120°이므로 각 ㅅㅂㅁ = (180° − 120°) ÷ 2 = 30°입니다. 따라서 각 ㄷㅂㅁ = 60° + 30° = 90°입니다.") +
      p("삼각형 ㄴㅂㄹ에서 각 ㄹㄴㅂ = 60°, 각 ㄴㅂㄹ = 90°이므로 각 ㄴㄹㅂ = 180° − 60° − 90° = 30°이고, 각 ㄱㄹㅁ은 이 각과 같습니다."));
  }
  {
    const Nn = [123, 396], D = [256, 396], G = [191, 358], Rh = [170, 396];
    const body = S([sg(Nn, G), sg(G, D), sg(Nn, D), sg(G, Rh)], 1.4) + RM(G, Rh, D, 5.5) + AM(Nn, G, D, "30°", { r: 22, font: 8.5 }) + AM(Rh, G, D, "60°", { r: 14, font: 8.5 }) +
      dsh("M188 360C176 368 172 380 170 394") + `<path d="M174 350C171 356 172 361 178 365" stroke-width="0.8"/>` + `<path d="M178 365l-5 -1.3M178 365l-1 -5" stroke-width="0.8"/>` + T(166, 349, "4cm", 9) +
      V(G, 4, -7, "ㄱ") + V(Nn, -7, 3, "ㄴ") + V(D, 8, 3, "ㄷ") + V(Rh, 0, 9, "ㄹ");
    add(27, "mission", 2, GN, "각의 크기가 주어진 삼각형에서 변의 길이 구하기",
      p("삼각형 ㄱㄴㄷ에서 변 ㄱㄹ의 길이는 4cm, 각 ㄱㄴㄹ의 크기는 30°, 각 ㄱㄹㄷ의 크기는 60°, 각 ㄹㄱㄷ은 직각일 때, 변 ㄴㄷ의 길이를 구하세요.") + fig(112, 342, 270, 408, body, "삼각형 ㄱㄴㄷ의 변 ㄴㄷ 위의 점 ㄹ과 꼭짓점 ㄱ을 이은 그림", 2.3),
      "12cm",
      p("삼각형 ㄱㄴㄹ에서 각 ㄴㄱㄹ = 60° − 30° = 30°(각 ㄱㄹㄷ은 삼각형 ㄱㄴㄹ의 한 바깥각)이므로 각 ㄱㄴㄹ = 각 ㄴㄱㄹ이고, 선분 ㄹㄴ = 선분 ㄹㄱ = 4cm입니다.") +
      p("삼각형 ㄹㄱㄷ에서 각 ㄹㄱㄷ = 90°, 각 ㄱㄹㄷ = 60°이므로 각 ㄱㄷㄹ = 30°이고, 이 삼각형은 정삼각형을 반으로 나눈 삼각형이므로 선분 ㄹㄷ = 선분 ㄹㄱ × 2 = 8(cm)입니다.") +
      p("따라서 변 ㄴㄷ = 4 + 8 = 12(cm)입니다."));
  }
  {
    const Nn = [105, 548], Rh = [182, 548], D = [253, 548], G = [253, 505];
    const body = S([sg(Nn, G), sg(Nn, D), sg(G, D), sg(G, Rh)], 1.4) + RM(D, 90, 180, 5.5) + AM(Nn, G, D, "", { r: 24 }) +
      dsh("M104 550C130 565 160 565 181 551") + dsh("M252 504C242 520 228 536 182 548") + dsh("M254 504C270 515 270 540 254 548") +
      T(214, 531, "8cm", 9) + T(268, 527, "4cm", 9) + T(150, 563, "8cm", 9) + `<circle cx="127" cy="527" r="5.6" fill="#fff" stroke-width="0.8"/>` + T(127, 527, "㉮", 8) + `<path d="M130 532L134 543" stroke-width="0.8"/>` +
      V(G, 0, -8, "ㄱ") + V(Nn, -7, 5, "ㄴ") + V(Rh, 0, 9, "ㄹ") + V(D, 6, 8, "ㄷ");
    add(27, "mission", 3, GN, "변의 길이가 주어진 도형에서 각의 크기 구하기",
      p("다음 도형에서 선분 ㄱㄷ의 길이는 4cm, 선분 ㄱㄹ의 길이는 8cm, 선분 ㄴㄹ의 길이도 8cm입니다. 각 ㉮의 크기를 구하세요.") + fig(92, 496, 282, 574, body, "직각삼각형 ㄱㄴㄷ의 변 ㄴㄷ 위의 점 ㄹ과 꼭짓점 ㄱ을 이은 그림", 2.3),
      "30°",
      p("직각삼각형 ㄱㄹㄷ에서 선분 ㄱㄷ(4cm)이 선분 ㄱㄹ(8cm)의 절반이므로 정삼각형을 반으로 나눈 삼각형입니다. 따라서 각 ㄱㄹㄷ = 60°입니다.") +
      p("삼각형 ㄹㄴㄱ에서 선분 ㄹㄴ과 선분 ㄹㄱ의 길이가 같으므로 각 ㄹㄴㄱ = 각 ㄹㄱㄴ이고, 각 ㄱㄹㄷ = 60°는 이 두 각의 합과 같으므로 각 ㉮ = 60° ÷ 2 = 30°입니다."));
  }
  {
    const G = [183, 684], s = 58, ang = d => [Math.cos(d * Math.PI / 180), -Math.sin(d * Math.PI / 180)];
    const at = d => [G[0] + s * ang(d)[0], G[1] + s * ang(d)[1]];
    const Nn = at(206.6), D = at(266.6), Rh = at(296.6), M = at(356.6), P = isect(G, Rh, D, M);
    const body = S([sg(G, Nn), sg(Nn, D), sg(D, G), sg(G, Rh), sg(G, M), sg(Rh, M), sg(D, M)], 1.4) +
      `<path d="M${n1(D[0])} ${n1(D[1])}A${s} ${s} 0 0 0 ${n1(M[0])} ${n1(M[1])}" stroke-width="1.4"/>` + AM(P, G, M, "", { r: 9 }) +
      `<circle cx="205" cy="709" r="5.6" fill="#fff" stroke-width="0.8"/>` + T(205, 709, "㉮", 8) +
      V(G, 0, -8, "ㄱ") + V(Nn, -7, 2, "ㄴ") + V(D, -5, 9, "ㄷ") + V(Rh, 4, 9, "ㄹ") + V(M, 9, 0, "ㅁ");
    add(27, "mission", 4, GN, "정삼각형을 90° 회전시킨 그림에서 각의 크기 구하기",
      p("다음 그림과 같이 정삼각형 ㄱㄴㄷ을 점 ㄱ을 중심으로 하여 시계 반대 방향으로 90° 회전시켜 정삼각형 ㄱㄹㅁ을 만들었습니다. 이때 ㉮의 크기를 구하세요.") + fig(118, 674, 256, 752, body, "정삼각형 ㄱㄴㄷ을 점 ㄱ을 중심으로 90° 돌려 정삼각형 ㄱㄹㅁ을 만든 그림", 2.3),
      "75°",
      p("정삼각형 ㄱㄴㄷ을 90° 돌려서 정삼각형 ㄱㄹㅁ이 되었으므로 각 ㄷㄱㅁ = 90°이고 선분 ㄱㄷ과 선분 ㄱㅁ의 길이가 같습니다. 그러므로 삼각형 ㄱㄷㅁ은 직각이등변삼각형이고 각 ㄱㅁㄷ = 45°입니다.") +
      p("삼각형 ㄱㄹㅁ은 정삼각형이므로 각 ㄹㄱㅁ = 60°입니다.") +
      p("선분 ㄱㄹ과 선분 ㄷㅁ이 만나는 점을 ㅅ이라 하면 삼각형 ㄱㅅㅁ에서 각 ㅅㄱㅁ = 60°, 각 ㄱㅁㅅ = 45°이므로 ㉮ = 각 ㄱㅅㅁ = 180° − 60° − 45° = 75°입니다."));
  }
  {
    const Nn = [366, 258.5], Dd = null;
    const N0 = [395, 206], c31 = Math.cos(31 * Math.PI / 180), s31 = Math.sin(31 * Math.PI / 180), cc = d => [Math.cos(d * Math.PI / 180), -Math.sin(d * Math.PI / 180)];
    const D = [N0[0] + 60 * c31, N0[1] - 60 * s31], G = [N0[0] + 60 * cc(241)[0], N0[1] + 60 * cc(241)[1]], Rh = [D[0] + 60 * cc(271)[0], D[1] + 60 * cc(271)[1]];
    const body = S([sg(G, N0), sg(N0, D), sg(D, Rh), sg(G, D), sg(G, Rh)], 1.4) + mark(G, N0, 1) + mark(N0, D, 1) + mark(D, Rh, 1) +
      AM(N0, G, D, "150°", { r: 10, font: 8.5, labelAt: [N0[0] + 16, N0[1] + 12], leader: true }) + AM(D, N0, Rh, "60°", { r: 14, font: 8.5 }) +
      V(G, -7, 4, "ㄱ") + V(N0, -6, -6, "ㄴ") + V(D, 6, -6, "ㄷ") + V(Rh, 7, 5, "ㄹ");
    add(27, "mission", 5, GN, "길이가 같은 세 변과 각이 주어진 사각형에서 각의 크기 구하기",
      p("다음 그림에서 변 ㄱㄴ, 변 ㄴㄷ, 변 ㄷㄹ의 길이는 같고, 각 ㄱㄴㄷ은 150°, 각 ㄴㄷㄹ은 60°입니다. 각 ㄷㄱㄹ의 크기를 구하세요.") + fig(322, 160, 454, 268, body, "변 ㄱㄴ, ㄴㄷ, ㄷㄹ의 길이가 같은 사각형 ㄱㄴㄷㄹ의 대각선 ㄱㄷ과 ㄱㄹ", 2.3),
      "30°",
      p("삼각형 ㄱㄴㄷ에서 선분 ㄴㄱ과 선분 ㄴㄷ의 길이가 같고 각 ㄱㄴㄷ = 150°이므로 각 ㄴㄷㄱ = (180° − 150°) ÷ 2 = 15°이고, 각 ㄱㄷㄹ = 60° − 15° = 45°입니다.") +
      p("삼각형 ㄴㄷㄹ에서 선분 ㄷㄴ과 선분 ㄷㄹ의 길이가 같고 각 ㄴㄷㄹ = 60°이므로 정삼각형입니다. 따라서 선분 ㄴㄹ의 길이도 같고 각 ㄷㄴㄹ = 60°이므로 각 ㄱㄴㄹ = 150° − 60° = 90°입니다.") +
      p("삼각형 ㄴㄱㄹ에서 선분 ㄴㄱ과 선분 ㄴㄹ의 길이가 같으므로 직각이등변삼각형이고 각 ㄴㄹㄱ = 45°입니다. 그러므로 각 ㄱㄹㄷ = 45° + 60° = 105°입니다.") +
      p("삼각형 ㄱㄷㄹ에서 각 ㄱㄷㄹ = 60° − 15° = 45°이므로 각 ㄷㄱㄹ = 180° − 105° − 45° = 30°입니다."));
  }
  {
    const x0 = 352.6, u = 23.8, h = 18.7, y0 = 355, tris = [];
    const segs = [];
    for (let k = 0; k < 3; k++) {
      const top = [0, 1, 2].map(j => [x0 + (1.5 * k + j) * u, y0 + h * k]), bot = [0, 1, 2].map(j => [x0 + (1.5 * k + 0.5 + j) * u, y0 + h * (k + 1)]);
      segs.push(sg(top[0], top[2]), sg(bot[0], bot[2]));
      for (let j = 0; j < 3; j++) { segs.push(sg(top[j], bot[j])); }
      for (let j = 1; j < 3; j++) segs.push(sg(top[j], bot[j - 1]));
    }
    // 위 선분의 연결: 각 띠의 위·아래 줄, 사선들
    const body = S(segs, 1.3) + dots([[492, 400], [498, 400], [504, 400]], 1);
    add(27, "mission", 6, GN, "정삼각형을 이어 만든 모양의 둘레 구하기",
      p("한 변의 길이가 4cm인 정삼각형을 그림과 같은 규칙대로 이어 다음 모양을 만들어 간다면, 정삼각형 24개로 만들 수 있는 모양의 둘레의 길이는 얼마인가요?") + fig(344, 346, 512, 418, body, "한 변이 4cm인 정삼각형을 오른쪽 아래로 이어 붙여 가는 모양", 2.3),
      "104cm",
      p("정삼각형 4개일 때 둘레는 4cm인 변 6개, 8개일 때 10개, 12개일 때 14개로 정삼각형이 4개 늘어날 때마다 둘레를 이루는 변이 4개씩 늘어납니다.") +
      p("16개일 때 18개, 20개일 때 22개, 24개일 때 26개이므로 정삼각형 24개로 만든 모양의 둘레는 4cm인 변 26개입니다.") + p("따라서 둘레는 4 × 26 = 104(cm)입니다."));
  }
  {
    const q = (X, Y) => [405.9 + 4.8 * X, 572.3 - 4.8 * Y], r3 = 0.8660254;
    const Rr = q(0, 0), Mm = q(17, 0), Oo = q(8.5, 17 * r3), Sx = q(-4.5, 17 * r3), Gg = q(0, 9 * r3 - 0.866 + 0.866 * 0), Pp = q(2, 4 * r3), Cc = q(-9, 8 * r3 - 0.0), Nn = q(-2, 4 * r3), D = q(-4.5, -r3), Rs = q(0.5, -r3);
    const G2 = q(0, 8 * r3);
    const body = S([sg(Sx, Oo), sg(Oo, Mm), sg(Oo, Rr), sg(Rr, Mm), sg(Sx, Pp), sg(Sx, Cc), sg(Cc, G2), sg(Cc, D), sg(G2, D), sg(Nn, Pp), sg(Nn, Rr), sg(D, Rs), sg(Nn, Rs)], 1.4) +
      V(G2, 7, -2, "ㄱ") + V(Nn, -8, 1, "ㄴ") + V(D, -2, 9, "ㄷ") + V(Rr, 5, 8, "ㄹ") + V(Mm, 8, 3, "ㅁ");
    add(27, "mission", 7, GN, "정삼각형으로 이루어진 도형에서 선분의 길이 구하기",
      p("다음 삼각형들은 모두 정삼각형입니다. 선분 ㄴㄷ의 길이가 5cm, 선분 ㄹㅁ의 길이가 17cm일 때, 선분 ㄱㄴ의 길이를 구하세요.") + fig(334, 490, 500, 586, body, "크기가 다른 정삼각형 여러 개가 이어 붙은 그림", 2.3),
      "4cm",
      p("풀이 기준: 맨 위 왼쪽 꼭짓점을 ㅅ, 맨 위 오른쪽 꼭짓점(큰 정삼각형의 꼭대기)을 ㅇ, 점 ㄴ에서 오른쪽으로 그은 가로선이 선분 ㅇㄹ과 만나는 점을 ㅂ이라고 합니다. 선분 ㄱㄴ의 길이를 □cm라고 합니다.") +
      p("삼각형 ㄱㄴㅂ은 정삼각형이므로 선분 ㄴㅂ = 선분 ㄱㅂ = □cm이고, 삼각형 ㄴㅂㄹ도 정삼각형이므로 선분 ㅂㄹ = □cm입니다.") +
      p("선분 ㅅㄱ과 선분 ㄱㄷ은 크기가 같은 정삼각형의 변이므로 길이가 같고, 선분 ㄱㄷ = □ + 5(cm)입니다. 따라서 선분 ㅅㅂ = (□ + 5) + □ = □ × 2 + 5(cm)입니다.") +
      p("삼각형 ㅅㅇㅂ도 정삼각형이므로 선분 ㅇㅂ = 선분 ㅅㅂ = □ × 2 + 5(cm)입니다. 선분 ㅇㄹ = 선분 ㄹㅁ = 17cm이므로 (□ × 2 + 5) + □ = 17, □ × 3 = 12, □ = 4입니다.") +
      p("따라서 선분 ㄱㄴ의 길이는 4cm입니다."));
  }
  {
    const A = [416.5, 681], u = 9.9, h = 8.6, cl = [];
    const P = (x, r) => [A[0] + (x - r / 2) * u, A[1] + r * h];
    const segs = [], leaves = [];
    const rec = (a, b, c, lv) => {
      if (lv === 0) { leaves.push([a, b, c]); return; }
      const ab = lerp(a, b, .5), bc = lerp(b, c, .5), ca = lerp(c, a, .5);
      segs.push(sg(ab, bc), sg(bc, ca), sg(ca, ab));
      rec(a, ab, ca, lv - 1); rec(ab, b, bc, lv - 1); rec(ca, bc, c, lv - 1);
    };
    const T0 = [416.5, 681], B0 = [376.5, 750.5], C0 = [456.5, 750.5];
    rec(T0, B0, C0, 3);
    const outer = edges(T0, B0, C0, T0);
    const shaded = leaves.filter(t => t.every(q => true) && Math.abs(Math.max(...t.map(q => q[1])) - 750.5) < 0.5);
    const body = shaded.map(t => PG(t, 0, "#bdbdbd")).join("") + S([...outer, ...segs], 1.3);
    add(27, "mission", 8, GN, "정삼각형으로 이루어진 그림에서 색칠한 정삼각형의 둘레의 합 구하기",
      p("다음 그림은 모두 정삼각형으로 이루어져 있습니다. 가장 큰 정삼각형의 둘레의 길이가 144cm일 때, 색칠된 정삼각형들의 둘레의 합을 구하세요.") + fig(370, 674, 464, 758, body, "큰 정삼각형 안에 정삼각형을 거듭 나누고 맨 아래 줄의 작은 정삼각형 8개를 색칠한 그림", 2.3),
      "144cm",
      p("가장 큰 정삼각형의 한 변은 144 ÷ 3 = 48(cm)입니다. 맨 아래 줄에는 가장 작은 정삼각형이 8개 놓여 있으므로 가장 작은 정삼각형의 한 변은 48 ÷ 8 = 6(cm)입니다.") +
      p("색칠한 정삼각형은 8개이고 하나의 둘레는 6 × 3 = 18(cm)이므로 둘레의 합은 18 × 8 = 144(cm)입니다."));
  }

  // =====================================================================
  // 28쪽 (인쇄 33쪽)
  // =====================================================================
  {
    const G = [397, 120], Rh = [449, 120], Nn = [397, 172], D = [449, 172], M = [449 + 45, 146], Bb = isect(G, M, Nn, Rh);
    const body = S([sg(G, Rh), sg(Rh, D), sg(D, Nn), sg(Nn, G), sg(Rh, M), sg(D, M), sg(G, M), sg(Nn, Rh)], 1.4) + AM(Bb, G, Nn, "", { r: 8 }) +
      V(G, -7, -5, "ㄱ") + V(Rh, 2, -8, "ㄹ") + V(Nn, -7, 7, "ㄴ") + V(D, 1, 9, "ㄷ") + V(M, 9, 0, "ㅁ") + V(Bb, 2, 10, "ㅂ");
    add(28, "exploration", 6, G6, "정사각형과 정삼각형을 붙인 도형에서 각의 크기 구하기",
      p("오른쪽 도형에서 사각형 ㄱㄴㄷㄹ은 정사각형이고, 삼각형 ㄹㄷㅁ은 정삼각형입니다. 각 ㄱㅂㄴ의 크기를 구하세요.") + fig(384, 108, 512, 186, body, "정사각형 ㄱㄴㄷㄹ의 변 ㄹㄷ 오른쪽에 정삼각형 ㄹㄷㅁ을 붙이고 선분 ㄱㅁ과 ㄴㄹ을 그은 그림", 2.3),
      "60°",
      p("정사각형의 한 변과 정삼각형의 한 변이 같으므로 선분 ㄹㄱ과 선분 ㄹㅁ의 길이가 같습니다. 각 ㄱㄹㅁ = 90° + 60° = 150°이므로 삼각형 ㄹㄱㅁ에서 각 ㄹㄱㅁ = (180° − 150°) ÷ 2 = 15°입니다.") +
      p("선분 ㄴㄹ은 정사각형의 대각선이므로 각 ㄱㄹㄴ = 45°입니다.") +
      p("삼각형 ㄱㅂㄹ에서 각 ㄱㅂㄹ = 180° − 15° − 45° = 120°이므로 각 ㄱㅂㄴ = 180° − 120° = 60°입니다."));
  }
  {
    const Nn = [421, 418], D = [500, 418], Rh = [460.5, 418 - 39.5 * Math.tan(25 * Math.PI / 180)], G = [460.5, 418 - 79 * 0.8660254];
    const body = S([sg(G, Nn), sg(G, D), sg(Nn, D), sg(Nn, Rh), sg(Rh, D)], 1.4) + AM(Rh, Nn, D, "130°", { r: 8, font: 8.5, labelAt: [460.5, 413], leader: false, arc: true }) + AM(D, G, Rh, "㉠", { r: 14, font: 8.5, labelAt: [507, 400], leader: true }) +
      V(G, 0, -8, "ㄱ") + V(Nn, -7, 5, "ㄴ") + V(D, 8, 5, "ㄷ") + V(Rh, 0, -8, "ㄹ");
    add(28, "example", "6-1", G6, "정삼각형과 이등변삼각형이 붙은 그림에서 각의 크기 구하기",
      p("오른쪽 그림에서 삼각형 ㄱㄴㄷ은 정삼각형이고, 삼각형 ㄹㄴㄷ은 이등변삼각형입니다. ㉠의 각도를 구하세요.") + fig(408, 340, 520, 428, body, "정삼각형 ㄱㄴㄷ 안에 이등변삼각형 ㄹㄴㄷ이 있는 그림", 2.3),
      "35°",
      p("풀이 기준: 각 ㄴㄹㄷ이 꼭지각이므로 선분 ㄹㄴ과 선분 ㄹㄷ의 길이가 같은 이등변삼각형으로 봅니다.") +
      p("각 ㄹㄷㄴ = (180° − 130°) ÷ 2 = 25°입니다.") +
      p("정삼각형 ㄱㄴㄷ에서 각 ㄱㄷㄴ = 60°이므로 ㉠ = 각 ㄱㄷㄹ = 60° − 25° = 35°입니다."));
  }
  {
    const Nn = [401.5, 524], D = [511.5, 524], G = [428, 477], Rh = [456.5, 524];
    const body = S([sg(Nn, G), sg(G, D), sg(Nn, D), sg(G, Rh)], 1.4) + AM(G, Nn, D, "", { r: 10 }) + V(G, -2, -8, "ㄱ") + V(Nn, -7, 5, "ㄴ") + V(D, 8, 5, "ㄷ") + V(Rh, 0, 9, "ㄹ");
    add(28, "example", "6-2", G6, "한 점에서 세 꼭짓점까지의 거리가 같은 삼각형에서 각의 크기 구하기",
      p("오른쪽 도형에서 선분 ㄴㄹ, 선분 ㄱㄹ, 선분 ㄷㄹ의 길이가 같을 때 각 ㄴㄱㄷ의 크기를 구하세요.") + fig(390, 466, 524, 540, body, "삼각형 ㄱㄴㄷ의 변 ㄴㄷ 위의 점 ㄹ과 꼭짓점 ㄱ을 이은 그림", 2.3),
      "90°",
      p("삼각형 ㄹㄴㄱ에서 선분 ㄹㄴ과 선분 ㄹㄱ의 길이가 같으므로 각 ㄹㄴㄱ = 각 ㄹㄱㄴ = ○라고 합니다. 삼각형 ㄹㄱㄷ에서도 선분 ㄹㄱ과 선분 ㄹㄷ의 길이가 같으므로 각 ㄹㄷㄱ = 각 ㄹㄱㄷ = △라고 합니다.") +
      p("삼각형 ㄱㄴㄷ의 세 각의 합은 ○ + (○ + △) + △ = ○ × 2 + △ × 2 = 180°이므로 ○ + △ = 90°입니다.") +
      p("따라서 각 ㄴㄱㄷ = ○ + △ = 90°입니다."));
  }
  {
    const s = 57, Mm = [452, 574], Rh = [509, 574], D = [509, 631], Nn = [452, 631], G = [452 - s * 0.8660254, 602.5];
    const Bb = isect(G, Rh, Mm, Nn), Ss = isect(G, D, Mm, Nn);
    const body = S([sg(G, Mm), sg(G, Nn), sg(Mm, Rh), sg(Rh, D), sg(Nn, D), sg(Mm, Nn), sg(G, Rh), sg(G, D)], 1.4) +
      AM(D, Nn, G, "가", { r: 22, font: 9, labelAt: [488, 645], leader: true }) + AM(Ss, Mm, D, "나", { r: 9, font: 9, labelAt: [476, 612], leader: true }) + AM(G, Rh, D, "다", { r: 15, font: 9 }) +
      V(Mm, 0, -8, "ㅁ") + V(Rh, 4, -8, "ㄹ") + V(G, -8, 0, "ㄱ") + V(Nn, -2, 9, "ㄴ") + V(D, 4, 9, "ㄷ") + V(Bb, -7, -2, "ㅂ") + V(Ss, -8, 6, "ㅅ");
    add(28, "example", "6-3", G6, "정사각형과 정삼각형을 붙여 만든 오각형에서 각의 크기 구하기",
      p("오른쪽 그림에서 오각형 ㄱㄴㄷㄹㅁ은 정사각형과 정삼각형을 겹치지 않게 붙여서 만든 것입니다. 각 가, 나, 다의 크기는 각각 몇 도인가요?") + fig(388, 562, 520, 658, body, "정사각형 ㅁㄹㄷㄴ의 왼쪽 변에 정삼각형 ㄱㄴㅁ을 붙이고 선분 ㄱㄹ과 ㄱㄷ을 그은 그림", 2.3),
      "가 15°, 나 105°, 다 30°",
      p("정삼각형의 한 변과 정사각형의 한 변이 같으므로 선분 ㄴㄱ과 선분 ㄴㄷ의 길이가 같습니다. 각 ㄱㄴㄷ = 60° + 90° = 150°이므로 가 = 각 ㄴㄷㄱ = (180° − 150°) ÷ 2 = 15°입니다.") +
      p("삼각형 ㅅㄴㄷ에서 각 ㅅㄴㄷ = 90°, 각 ㅅㄷㄴ = 15°이므로 각 ㄴㅅㄷ = 75°이고, 나 = 각 ㅁㅅㄷ = 180° − 75° = 105°입니다.") +
      p("같은 방법으로 선분 ㅁㄱ과 선분 ㅁㄹ의 길이가 같고 각 ㄱㅁㄹ = 150°이므로 각 ㅁㄱㄹ = 15°입니다. 각 ㄴㄱㅁ = 60°이므로 다 = 각 ㄹㄱㄷ = 60° − 15° − 15° = 30°입니다."));
  }
  {
    const s = 75, D = [503, 761], at = d => [D[0] + s * Math.cos(d * Math.PI / 180), D[1] - s * Math.sin(d * Math.PI / 180)];
    const Nn = at(180), G = at(120), M = at(84), Rh = at(144);
    const body = S([sg(Nn, G), sg(G, D), sg(Nn, D), sg(Rh, D), sg(M, D), sg(Rh, M), sg(Nn, M)], 1.4) + AM(Nn, G, M, "18°", { r: 36, font: 8.5, labelAt: [445, 722], leader: true }) + AM(D, G, Rh, "", { r: 12 }) +
      V(G, 0, -8, "ㄱ") + V(M, 6, -7, "ㅁ") + V(Rh, -8, -2, "ㄹ") + V(Nn, -7, 5, "ㄴ") + V(D, 7, 6, "ㄷ");
    add(28, "example", "6-4", G6, "크기가 같은 두 정삼각형이 겹친 그림에서 각의 크기 구하기",
      p("오른쪽 그림에서 삼각형 ㄱㄴㄷ과 삼각형 ㄹㄷㅁ은 크기가 같은 정삼각형입니다. 각 ㄹㄷㄱ의 크기를 구하세요.") + fig(420, 676, 520, 770, body, "한 꼭짓점 ㄷ을 공유하는 크기가 같은 두 정삼각형 ㄱㄴㄷ과 ㄹㄷㅁ", 2.3),
      "24°",
      p("두 정삼각형의 한 변의 길이가 같으므로 선분 ㄷㄴ, 선분 ㄷㅁ의 길이가 같고, 삼각형 ㄷㄴㅁ은 이등변삼각형입니다.") +
      p("각 ㄷㄴㅁ = 각 ㄱㄴㄷ − 각 ㄱㄴㅁ = 60° − 18° = 42°이므로 각 ㄴㄷㅁ = 180° − 42° × 2 = 96°입니다.") +
      p("각 ㄱㄷㅁ = 각 ㄴㄷㅁ − 각 ㄴㄷㄱ = 96° − 60° = 36°이고, 각 ㄹㄷㄱ = 각 ㄹㄷㅁ − 각 ㄱㄷㅁ = 60° − 36° = 24°입니다."));
  }

  // =====================================================================
  // 29쪽 (인쇄 34쪽)
  // =====================================================================
  const GA = "Mission 이등변삼각형의 활용";
  {
    const Nn = [118, 238], c = d => [Math.cos(d * Math.PI / 180), -Math.sin(d * Math.PI / 180)];
    const G = [Nn[0] + 78 * c(55)[0], Nn[1] + 78 * c(55)[1]], D = [Nn[0] + 127.8 * c(20)[0], Nn[1] + 127.8 * c(20)[1]], Rh = [Nn[0] + 82 * c(35)[0], Nn[1] + 82 * c(35)[1]], Bb = [Nn[0] + 134.3, 238], M = isect(Nn, D, Rh, Bb);
    const body = PG([Nn, Rh, M], 0, "#bdbdbd") + S([sg(G, Nn), sg(G, D), sg(Nn, M), sg(M, D), sg(M, Bb)], 1.4) + DS([sg(Nn, Rh), sg(Rh, M), sg(Nn, Bb)]) +
      AM(G, Nn, D, "110°", { r: 10, font: 8.5, labelAt: [138, 174], leader: true }) + AM(M, D, Bb, "55°", { r: 10, font: 8.5 }) + AM(Nn, D, Bb, "", { r: 22 }) +
      V(G, 0, -8, "ㄱ") + V(Nn, -6, 6, "ㄴ") + V(D, 8, -2, "ㄷ") + V(Rh, 0, -8, "ㄹ") + V(M, -3, 8, "ㅁ") + V(Bb, 7, 3, "ㅂ");
    add(29, "mission", 1, GA, "모양과 크기가 같은 이등변삼각형 두 개가 겹친 그림에서 각의 크기 구하기",
      p("다음 그림과 같이 삼각형 ㄱㄴㄷ과 삼각형 ㄹㄴㅂ은 모양과 크기가 같은 이등변삼각형입니다. 각 ㅁㄴㅂ의 크기를 구하세요.") + fig(106, 164, 266, 248, body, "이등변삼각형 ㄱㄴㄷ과 ㄹㄴㅂ이 꼭짓점 ㄴ에서 겹쳐진 그림", 2.3),
      "20°",
      p("풀이 기준: 두 삼각형은 각각 각 ㄴㄱㄷ, 각 ㄴㄹㅂ이 꼭지각(110°)인 이등변삼각형으로 봅니다.") +
      p("삼각형 ㄹㄴㅂ에서 각 ㄹㅂㄴ = (180° − 110°) ÷ 2 = 35°입니다.") +
      p("각 ㄷㅁㅂ = 55°이므로 각 ㄴㅁㅂ = 180° − 55° = 125°입니다.") +
      p("삼각형 ㄴㅁㅂ에서 각 ㅁㄴㅂ = 180° − 125° − 35° = 20°입니다."));
  }
  {
    const O = [182, 406], R0 = 47, pv = d => [O[0] + R0 * Math.cos(d * Math.PI / 180), O[1] - R0 * Math.sin(d * Math.PI / 180)];
    const G = pv(90), Nn = pv(162), D = pv(234), Rh = pv(306), M = pv(18), P = isect(G, D, Nn, Rh);
    const body = S([...edges(G, Nn, D, Rh, M, G), sg(O, G), sg(O, Nn), sg(O, M), sg(O, D), sg(O, Rh), sg(G, D), sg(Nn, Rh)], 1.3) +
      AM(G, Nn, O, "54°", { r: 14, font: 8.5, labelAt: [164, 366], leader: true }) + AM(Nn, G, O, "54°", { r: 22, font: 8.5 }) + AM(P, Nn, G, "가", { r: 9, font: 9, labelAt: [152, 415], leader: true }) +
      V(G, 0, -8, "ㄱ") + V(Nn, -8, -2, "ㄴ") + V(M, 8, -1, "ㅁ") + V(D, -2, 9, "ㄷ") + V(Rh, 2, 9, "ㄹ") + V(O, 7, -4, "ㅇ");
    add(29, "mission", 2, GA, "이등변삼각형 5개를 이어 붙인 그림에서 각의 크기 구하기",
      p("다음 그림은 모양과 크기가 같은 이등변삼각형 5개를 겹치지 않게 이어 붙인 후에 선분 ㄱㄷ과 선분 ㄴㄹ을 그린 것입니다. 가의 크기를 구하세요.") + fig(128, 350, 240, 452, body, "점 ㅇ을 중심으로 이등변삼각형 5개를 이어 붙인 오각형에 대각선 ㄱㄷ과 ㄴㄹ을 그은 그림", 2.3),
      "72°",
      p("이등변삼각형 5개의 꼭지각이 점 ㅇ에 모이므로 꼭지각은 360° ÷ 5 = 72°이고 밑각은 54°입니다. 따라서 오각형의 한 각은 54° × 2 = 108°입니다.") +
      p("삼각형 ㄱㄴㄷ에서 선분 ㄴㄱ과 선분 ㄴㄷ의 길이가 같고 각 ㄱㄴㄷ = 108°이므로 각 ㄴㄱㄷ = (180° − 108°) ÷ 2 = 36°입니다. 같은 방법으로 삼각형 ㄴㄷㄹ에서 각 ㄷㄴㄹ = 36°이므로 각 ㄱㄴㄹ = 108° − 36° = 72°입니다.") +
      p("삼각형에서 가 = 180° − 36° − 72° = 72°입니다."));
  }
  {
    const s = 57, Bb = [163, 533], Nn = [163, 590], Mm = [220, 533], D = [220, 590], G = [163 - s * 0.8660254, 561.5], Rh = [220 + s * 0.8660254, 561.5], P = isect(G, D, Nn, Rh);
    const body = S([sg(Bb, Mm), sg(Nn, D), sg(Bb, Nn), sg(Mm, D), sg(G, Bb), sg(G, Nn), sg(Rh, Mm), sg(Rh, D), sg(G, D), sg(Nn, Rh)], 1.4) + AM(P, G, Rh, "㉠", { r: 9, font: 9 }) +
      V(Bb, 0, -7, "ㅂ") + V(Mm, 0, -7, "ㅁ") + V(G, -7, 0, "ㄱ") + V(Rh, 8, 0, "ㄹ") + V(Nn, 0, 8, "ㄴ") + V(D, 0, 8, "ㄷ");
    add(29, "mission", 3, GA, "정삼각형과 정사각형이 붙은 그림에서 각의 크기 구하기",
      p("정삼각형 ㄱㄴㅂ과 ㄷㅁㄹ, 정사각형 ㄴㄷㅁㅂ이 그림과 같이 주어져 있을 때, 각 ㉠의 크기는 몇 도인가요?") + fig(102, 524, 284, 600, body, "정사각형 ㄴㄷㅁㅂ의 양쪽에 정삼각형을 붙이고 대각선 ㄱㄷ과 ㄴㄹ을 그은 그림", 2.3),
      "150°",
      p("정삼각형의 한 변과 정사각형의 한 변이 같으므로 선분 ㄴㄱ과 선분 ㄴㄷ의 길이가 같습니다. 각 ㄱㄴㄷ = 60° + 90° = 150°이므로 각 ㄴㄷㄱ = (180° − 150°) ÷ 2 = 15°입니다.") +
      p("같은 방법으로 각 ㄷㄴㄹ = 15°입니다. 선분 ㄱㄷ과 선분 ㄴㄹ이 만나는 점을 ㅇ이라 하면 삼각형 ㅇㄴㄷ에서 각 ㄴㅇㄷ = 180° − 15° − 15° = 150°이고, ㉠은 이 각과 맞꼭지각이므로 150°입니다."));
  }
  {
    const G = [148, 690], Rh = [218, 690], Nn = [148, 760], D = [218, 760], M = [148 + 70 * 0.8660254, 725];
    const body = S([...edges(G, Rh, D, Nn, G), sg(Nn, M), sg(Nn, Rh), sg(M, Rh)], 1.3) + DS([sg(G, M)]) + V(G, -6, -3, "ㄱ") + V(Rh, 7, -3, "ㄹ") + V(Nn, -6, 6, "ㄴ") + V(D, 7, 6, "ㄷ") + V(M, 6, 5, "ㅁ");
    add(29, "mission", 4, GA, "정사각형 안의 정삼각형에서 각의 크기 구하기",
      p("사각형 ㄱㄴㄷㄹ은 정사각형이고, 삼각형 ㄱㄴㅁ은 정삼각형입니다. 각 ㅁㄹㄷ의 크기를 구하세요.") + fig(138, 682, 232, 768, body, "정사각형 ㄱㄴㄷㄹ 안에 정삼각형 ㄱㄴㅁ을 그리고 선분 ㄴㄹ, ㅁㄹ을 그은 그림", 2.3),
      "15°",
      p("정삼각형 ㄱㄴㅁ에서 선분 ㄱㅁ과 선분 ㄱㄴ의 길이가 같고, 정사각형에서 선분 ㄱㄴ과 선분 ㄱㄹ의 길이가 같으므로 선분 ㄱㅁ과 선분 ㄱㄹ의 길이가 같습니다.") +
      p("각 ㅁㄱㄹ = 90° − 60° = 30°이므로 삼각형 ㄱㅁㄹ에서 각 ㄱㄹㅁ = (180° − 30°) ÷ 2 = 75°입니다.") +
      p("따라서 각 ㅁㄹㄷ = 90° − 75° = 15°입니다."));
  }
  {
    const s = 56, Nn = [420, 248], D = [476, 248], Bb = [364, 248], cc = d => [Math.cos(d * Math.PI / 180), -Math.sin(d * Math.PI / 180)];
    const G = [Nn[0] + s * cc(60)[0], Nn[1] + s * cc(60)[1]], Rh = [G[0] + s * cc(150)[0], G[1] + s * cc(150)[1]], Mm = [Nn[0] + s * cc(150)[0], Nn[1] + s * cc(150)[1]], Ss = isect(Rh, Nn, Bb, G);
    const body = S([sg(Bb, D), sg(Nn, G), sg(G, D), sg(G, Rh), sg(Rh, Mm), sg(Mm, Nn), sg(Rh, Nn), sg(Bb, G)], 1.3) + AM(Ss, G, Rh, "㉮", { r: 9, font: 9, labelAt: [425, 205], leader: true }) +
      V(Rh, 0, -8, "ㄹ") + V(G, 7, -5, "ㄱ") + V(Mm, -8, 0, "ㅁ") + V(Bb, -7, 5, "ㅂ") + V(Nn, 0, 9, "ㄴ") + V(D, 7, 5, "ㄷ") + V(Ss, -7, 5, "ㅅ");
    add(29, "mission", 5, GA, "정삼각형, 정사각형, 이등변삼각형이 붙은 그림에서 각의 크기 구하기",
      p("다음 그림에서 삼각형 ㄱㄴㄷ은 정삼각형, 사각형 ㄱㄹㅁㄴ은 정사각형, 삼각형 ㄴㄱㅂ은 이등변삼각형입니다. ㉮의 각도를 구하세요.") + fig(354, 162, 490, 258, body, "정삼각형 ㄱㄴㄷ의 변 ㄱㄴ에 정사각형 ㄱㄹㅁㄴ을 붙이고 선분 ㄹㄴ과 ㅂㄱ을 그은 그림", 2.3),
      "75°",
      p("풀이 기준: 선분 ㄴㄱ과 선분 ㄴㅂ의 길이가 같은 이등변삼각형으로 봅니다.") +
      p("각 ㄱㄴㅂ = 180° − 60° = 120°이므로 각 ㄴㄱㅂ = (180° − 120°) ÷ 2 = 30°입니다.") +
      p("선분 ㄹㄴ은 정사각형의 대각선이므로 각 ㄱㄴㄹ = 45°입니다. 선분 ㄱㅂ과 선분 ㄹㄴ이 만나는 점을 ㅅ이라 하면 삼각형 ㄱㅅㄴ에서 각 ㄱㅅㄴ = 180° − 30° − 45° = 105°입니다.") +
      p("㉮ = 각 ㄹㅅㄱ = 180° − 105° = 75°입니다."));
  }
  {
    const s = 55.5, Nn = [373, 410.5], D = [428.5, 410.5], G = [373, 355], Rh = [428.5, 355], ph = 30 * Math.PI / 180;
    const Bb = [D[0] - s * Math.cos(ph), D[1] - s * Math.sin(ph)], Ssi = [D[0] + s * Math.sin(ph), D[1] - s * Math.cos(ph)], Mm = [Bb[0] + s * Math.sin(ph), Bb[1] - s * Math.cos(ph)];
    const body = PG([G, Rh, D, Nn], 1.3, "#d8d8d8") + PG([Mm, Ssi, D, Bb], 1.3, "#bdbdbd") + S([sg(Nn, Bb)], 1.3) + AM(Bb, Nn, D, "㉠", { r: 12, font: 9 }) +
      V(G, -8, -3, "ㄱ") + V(Nn, -7, 7, "ㄴ") + V(D, 3, 9, "ㄷ") + V(Rh, 7, 0, "ㄹ") + V(Mm, 0, -8, "ㅁ") + V(Ssi, 8, 2, "ㅅ") + V(Bb, -8, -2, "ㅂ");
    add(29, "mission", 6, GA, "크기가 같은 두 정사각형이 겹친 그림에서 각의 크기 구하기",
      p("크기가 같은 두 정사각형을 다음 그림과 같이 겹쳐 놓았습니다. ㉠의 각도를 구하세요.") + fig(364, 326, 474, 420, body, "꼭짓점 ㄷ을 공유하며 겹쳐 놓은 크기가 같은 두 정사각형과 선분 ㄴㅂ", 2.3),
      "75°",
      p("선분 ㄱㄹ과 선분 ㅁㅂ이 만나는 점을 ㅇ이라 하면 각 ㄱㅇㅁ = 120°이므로 각 ㅂㅇㄹ = 120°(맞꼭지각)입니다.") +
      p("사각형 ㅇㅂㄷㄹ에서 각 ㅇㅂㄷ = 90°, 각 ㅇㄹㄷ = 90°이므로 각 ㅂㄷㄹ = 360° − 120° − 90° − 90° = 60°입니다. 그러므로 각 ㅂㄷㄴ = 90° − 60° = 30°입니다.") +
      p("두 정사각형의 한 변의 길이가 같으므로 선분 ㄷㄴ과 선분 ㄷㅂ의 길이가 같고, 삼각형 ㄷㄴㅂ에서 ㉠ = 각 ㄴㅂㄷ = (180° − 30°) ÷ 2 = 75°입니다."));
  }
  {
    const s = 81, Gg = [443.3, 480], Rh = [524.3, 480], Nn = [443.3, 561], D = [524.3, 561], Mm = [483.8, 561 - 70.1], Bb = isect(Gg, Mm, Rh, D);
    const body = S([...edges(Gg, Rh, D, Nn, Gg), sg(Nn, Mm), sg(D, Mm), sg(Gg, Bb)], 1.4) + AM(Bb, Mm, D, "㉮", { r: 9, font: 9, labelAt: [513, 509], leader: true }) +
      V(Gg, -8, -3, "ㄱ") + V(Rh, 8, -3, "ㄹ") + V(Nn, -7, 7, "ㄴ") + V(D, 7, 7, "ㄷ") + V(Mm, 2, -8, "ㅁ") + V(Bb, 8, 2, "ㅂ");
    add(29, "mission", 7, GA, "정사각형과 정삼각형이 붙은 그림에서 각의 크기 구하기",
      p("오른쪽 그림에서 사각형 ㄱㄴㄷㄹ은 정사각형이고, 삼각형 ㄴㄷㅁ은 정삼각형일 때, ㉮의 각도를 구하세요.") + fig(430, 472, 540, 572, body, "정사각형 ㄱㄴㄷㄹ 안에 정삼각형 ㄴㄷㅁ을 그리고 선분 ㄱㅁ을 늘여 변 ㄹㄷ과 만나게 한 그림", 2.3),
      "105°",
      p("정삼각형 ㄴㄷㅁ에서 선분 ㄴㅁ과 정사각형의 변 ㄴㄱ의 길이가 같으므로 삼각형 ㄴㄱㅁ은 이등변삼각형입니다. 각 ㄱㄴㅁ = 90° − 60° = 30°이므로 각 ㄴㄱㅁ = (180° − 30°) ÷ 2 = 75°입니다.") +
      p("각 ㅁㄱㄹ = 90° − 75° = 15°이고, 삼각형 ㄱㄹㅂ에서 각 ㄹ = 90°이므로 각 ㄱㅂㄹ = 180° − 90° − 15° = 75°입니다.") +
      p("따라서 ㉮ = 각 ㅁㅂㄷ = 180° − 75° = 105°입니다."));
  }
  {
    const O = [418.4, 717], r = 41.7, G = [O[0] - r, 717], D = [O[0] + r, 717], Nn = [O[0] + r * Math.cos(80 * Math.PI / 180), 717 + r * Math.sin(80 * Math.PI / 180)];
    const body = `<circle cx="${O[0]}" cy="${O[1]}" r="${r}" stroke-width="1.3"/>` + S([sg(G, D), sg(G, Nn), sg(Nn, D), sg(O, Nn)], 1.3) + dots([O], 1.2) + AM(G, Nn, D, "40°", { r: 16, font: 8.5, labelAt: [394, 727], leader: false }) + AM(Nn, G, D, "", { r: 8 }) +
      V(G, -7, -3, "ㄱ") + V(D, 7, -3, "ㄷ") + V(Nn, 0, 9, "ㄴ") + V(O, 0, -7, "ㅇ");
    add(29, "mission", 8, GA, "원 안의 삼각형에서 각의 크기 구하기",
      p("다음 그림에서 점 ㅇ은 원의 중심입니다. 각 ㄱㄴㄷ의 크기를 구하세요.") + fig(368, 670, 468, 778, body, "중심이 ㅇ인 원의 지름 ㄱㄷ과 원 위의 점 ㄴ을 이은 삼각형 ㄱㄴㄷ", 2.3),
      "90°",
      p("점 ㅇ이 원의 중심이므로 선분 ㅇㄱ, 선분 ㅇㄴ, 선분 ㅇㄷ의 길이가 같습니다.") +
      p("삼각형 ㅇㄱㄴ에서 각 ㅇㄴㄱ = 각 ㅇㄱㄴ = 40°이고 각 ㄱㅇㄴ = 180° − 40° × 2 = 100°입니다. 각 ㄴㅇㄷ = 180° − 100° = 80°입니다.") +
      p("삼각형 ㅇㄴㄷ에서 각 ㅇㄴㄷ = (180° − 80°) ÷ 2 = 50°입니다.") + p("따라서 각 ㄱㄴㄷ = 40° + 50° = 90°입니다."));
  }

  // 4-2 실력 2단원의 같은 원문(끝말 외 문장·수·그림이 같음)과 연결한다. 연결 유형의 원문·풀이·유사문제를 그대로 쓴다.
  const LINKS = {
    "4-2i-u2-p23-mission-4": "4-2s-u2-t20",
    "4-2i-u2-p24-exploration-4": "4-2s-u2-t23",
    "4-2i-u2-p24-example-4-3": "4-2s-u2-t24",
    "4-2i-u2-p25-mission-3": "4-2s-u2-t30",
    "4-2i-u2-p26-example-5-1": "4-2s-u2-t37",
    "4-2i-u2-p26-example-5-2": "4-2s-u2-t35",
    "4-2i-u2-p28-example-6-2": "4-2s-u2-t26",
    "4-2i-u2-p29-mission-1": "4-2s-u2-t28"
  };
  Object.keys(LINKS).forEach(key => {
    const o = R[key];
    R[key] = { unit: o.unit, pdfPage: o.pdfPage, printedPage: o.printedPage, label: o.label, section: o.section, group: o.group, name: o.name, copyOf: LINKS[key] };
  });
})(window);
