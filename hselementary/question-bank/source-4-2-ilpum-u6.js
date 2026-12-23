// 2026-12-20: 일품 4-2 · 6단원 다각형 — 본책 PDF 78~85쪽(인쇄 88~95쪽): 개념탐구·예제·Mission 원문.
// (PDF 77쪽은 단원 표지라 문항이 없다.) 틀은 source-4-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM42 에 항목을 넣는다).
// 키: 4-2i-u6-p{교재 PDF 쪽}-{exploration|example|mission}-{번호}
// 값: { unit, pdfPage, printedPage, label, section, group, name, prompt, answer, solution, answerVisual?, hold? } 또는 실력·심화와 같은 문제는 { …, copyOf: "<유형 id>" }.
// 정답은 선생님 채점본(key.pdf, 교재 PDF 쪽 + 2)의 손글씨와 직접 푼 값을 대조했다. 그림은 좌표를 계산해(정다각형은 변 위에 쌓아) 그린다.
(function (root) {
  "use strict";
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
  const outlineEdges = polys => {
    const key = (a, b) => [a, b].map(q => fm(q[0]) + "_" + fm(q[1])).sort().join("|");
    const count = new Map(), edges = [];
    for (const poly of polys) for (let i = 0; i < poly.length; i += 1) {
      const a = poly[i], b = poly[(i + 1) % poly.length], k = key(a, b);
      count.set(k, (count.get(k) || 0) + 1); edges.push([a, b, k]);
    }
    return edges.filter(e => count.get(e[2]) === 1);
  };

  const G1 = "개념탐구 1 정다각형", G2 = "개념탐구 2 정다각형과 대각선", G3 = "개념탐구 3 모양 덮기", G4 = "개념탐구 4 도형 채우기";
  const put = (pdfPage, section, number, group, name, prompt, answer, solution, extra) => {
    const label = section === "exploration" ? `개념탐구 ${number}` : section === "example" ? `예제 ${number}` : `Mission ${number}`;
    R[`4-2i-u6-p${pdfPage}-${section}-${number}`] = Object.assign({ unit: 6, pdfPage, printedPage: pdfPage + 10, label, section, group, name, prompt, answer, solution }, extra || {});
  };
  // 실력·심화에 같은 문제가 열려 있으면 연결만 한다.
  const link = (pdfPage, section, number, group, name, copyOf) => {
    const label = section === "exploration" ? `개념탐구 ${number}` : section === "example" ? `예제 ${number}` : `Mission ${number}`;
    R[`4-2i-u6-p${pdfPage}-${section}-${number}`] = { unit: 6, pdfPage, printedPage: pdfPage + 10, label, section, group, name, copyOf };
  };
  const HOLD = { hold: true };
  const TABLE_STYLE = "border-collapse:collapse;margin:10px auto;text-align:center";
  const CELL = "border:1px solid #222;padding:4px 8px;text-align:center";

  // ---------- 칠교·모양 조각 도우미 (단위 u: 도형 판의 한 변 = 8u) ----------
  const SQ2 = Math.sqrt(2), S2 = 2 * SQ2, S3 = Math.sqrt(3);
  const GRAY = "#e3e3e3";
  const mp = (pts, k, ox, oy) => pts.map(q => [ox + k * q[0], oy + k * q[1]]);
  const cenOf = pts => [pts.reduce((a, q) => a + q[0], 0) / pts.length, pts.reduce((a, q) => a + q[1], 0) / pts.length];
  const gp = (pts, w = 1.3, fill = GRAY) => `<polygon points="${P(pts)}" stroke="#222" stroke-width="${w}" fill="${fill}"/>`;
  const shift = (pts, c) => pts.map(q => [q[0] + c[0], q[1] + c[1]]);
  const rotP = (pts, deg) => pts.map(q => [q[0] * Math.cos(rad(deg)) - q[1] * Math.sin(rad(deg)), q[0] * Math.sin(rad(deg)) + q[1] * Math.cos(rad(deg))]);
  // defs: [이름, 꼭짓점들] — 꼭짓점은 u 단위, 이름은 조각 가운데에 쓴다(빈 문자열이면 쓰지 않는다).
  const drawSet = (defs, k, ox, oy, fs = 12, fill = GRAY, w = 1.3) => defs.map(d => {
    const pts = mp(d[1], k, ox, oy), c = d[2] ? [ox + k * d[2][0], oy + k * d[2][1]] : cenOf(pts);
    return gp(pts, w, fill) + (d[0] ? tx(c[0], c[1], d[0], fs) : "");
  }).join("");
  const arrowR = (x0, x1, y) => `<line x1="${x0}" y1="${y}" x2="${x1 - 5}" y2="${y}" stroke="#222" stroke-width="2"/><polygon points="${x1},${y} ${x1 - 8},${y - 5} ${x1 - 8},${y + 5}" fill="#222" stroke="none"/>`;

  // 82쪽 개념탐구 3 의 도형 판(칠교판 모양)과 83쪽 도형 판
  const BOARD_A = [["가", [[0, 0], [8, 0], [4, 4]]], ["나", [[0, 0], [4, 4], [0, 8]]], ["다", [[8, 0], [8, 4], [6, 2]]], ["라", [[6, 2], [8, 4], [6, 6], [4, 4]]],
    ["마", [[4, 4], [6, 6], [2, 6]]], ["바", [[0, 8], [2, 6], [6, 6], [4, 8]]], ["사", [[8, 4], [8, 8], [4, 8]]]];
  const BOARD_B = [["가", [[0, 0], [8, 0], [4, 4]]], ["나", [[0, 0], [4, 4], [0, 8]]], ["다", [[4, 4], [6, 2], [6, 6]]], ["라", [[6, 2], [8, 0], [8, 4], [6, 6]]],
    ["마", [[4, 4], [6, 6], [4, 8], [2, 6]]], ["바", [[0, 8], [2, 6], [4, 8]]], ["사", [[8, 4], [8, 8], [4, 8]]]];
  const boardFrame = (k, ox, oy) => `<rect x="${ox}" y="${oy}" width="${8 * k}" height="${8 * k}" fill="none" stroke="#222" stroke-width="1.6"/>`;
  const NUM7 = { 가: "②", 나: "①", 다: "⑤", 라: "⑥", 마: "④", 바: "③", 사: "⑦" };

  // 82쪽 개념탐구 3 의 모양(바깥 둘레와 나누는 조각)
  const T82 = (() => {
    const E = [6 - S2, 2 - S2], B = [E[0], E[1] - S2], C = [B[0] - S2, B[1]], D = [C[0] - S2, C[1] + S2], A = [B[0] + S2, B[1] + S2];
    const H = [0, 0], G = [2, 2], F = [4, 0], O = [6, 2], N = [4, 4], Mp = [-4, 4], L = [-4 + SQ2, 4 + SQ2], K = [-4 - SQ2, 4 + SQ2], J = [-4 - SQ2, 4 - SQ2], I = [-8, 0];
    return {
      outline: [C, B, A, O, N, Mp, L, K, J, I, H, G, F, E, D],
      pieces: [["사", [C, D, E]], ["다", [B, C, E]], ["바", [B, A, O, E]], ["라", [G, N, O, F]], ["가", [I, H, Mp]], ["나", [H, Mp, N]], ["마", [J, K, L]]]
    };
  })();
  // 3-3 의 5조각으로 만든 정사각형(한 변 4√2u)
  const SQ5 = [["마", [[0, 0], [S2, 0], [S2, S2], [0, S2]]], ["다", [[S2, 0], [2 * S2, 0], [S2, S2]]], ["사", [[2 * S2, 0], [2 * S2, 2 * S2], [S2, S2]]],
    ["바", [[0, S2], [0, 2 * S2], [S2, 2 * S2]]], ["라", [[0, S2], [S2, S2], [2 * S2, 2 * S2], [S2, 2 * S2]]]];

  // 정육각형·마름모·사다리꼴 등 한 변이 1(=s)인 모양 조각 (중심 기준)
  const SHP = {
    hex: [[-1, 0], [-.5, -S3 / 2], [.5, -S3 / 2], [1, 0], [.5, S3 / 2], [-.5, S3 / 2]],
    thin: [[0, -Math.cos(Math.PI / 12)], [Math.sin(Math.PI / 12), 0], [0, Math.cos(Math.PI / 12)], [-Math.sin(Math.PI / 12), 0]],
    trap: [[-1, S3 / 4], [1, S3 / 4], [.5, -S3 / 4], [-.5, -S3 / 4]],
    sqr: [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]],
    par: [[-.75, S3 / 4], [.25, S3 / 4], [.75, -S3 / 4], [-.25, -S3 / 4]],
    tri: [[-.5, S3 / 4], [.5, S3 / 4], [0, -S3 / 4]]
  };
  const setBox = (k, ox, oy, w, h, defs, fs = 12) => `<rect x="${ox}" y="${oy}" width="${fm(w * k)}" height="${fm(h * k)}" rx="8" fill="none" stroke="#222" stroke-width="1.3"/>` +
    drawSet(defs.map(d => [d[0], shift(SHP[d[1]], d[2])]), k, ox, oy, fs);
  const SET6 = [["가", "hex", [1.25, 1.15]], ["나", "thin", [2.95, 1.15]], ["다", "trap", [4.7, 1.15]], ["라", "sqr", [1.15, 3.1]], ["마", "par", [3.0, 3.1]], ["바", "tri", [4.7, 3.1]]];

  // =====================================================================
  // 78쪽 (인쇄 88쪽)
  // =====================================================================
  {
    const c = [110, 106], r = 82, v = regular(c, r, 5, 90);
    const names = ["ㄱ", "ㅁ", "ㄹ", "ㄷ", "ㄴ"], angs = [90, 18, -54, -126, 162];
    const body = `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" stroke="#222" stroke-width="1.2"/>` + pg(v, 1.4) + v.map(q => dot(q, 2.8)).join("") +
      v.map((q, i) => lab(q, angs[i], names[i], 13)).join("") + dot(c, 2.8) + tx(c[0] - 14, c[1] + 1, "ㅇ", 12);
    put(78, "exploration", 1, G1, "한 원 위에 같은 간격으로 찍은 5개의 점을 이어 정오각형이 되는 이유 설명하기",
      p("모든 변의 길이가 같고, 또 모든 내각의 크기가 같은 다각형을 정다각형이라 한다. 한 원 위에 같은 간격으로 5개의 점을 찍고 연결하면 정오각형이 된다. 그 이유를 설명해 보세요.") +
      sv([0, 0, 220, 214], 230, "원 위에 같은 간격으로 찍은 5개의 점을 이은 오각형", body),
      "풀이 참조",
      p("원의 중심과 5개의 점을 각각 이으면 5개의 이등변삼각형이 만들어집니다. 점들이 같은 간격이므로 중심에 모인 각은 360° ÷ 5 = 72°로 모두 같습니다.") +
      p("두 변이 모두 원의 반지름으로 길이가 같고 그 사이의 각이 72°로 같으므로 5개의 삼각형은 모두 합동입니다. 따라서 오각형의 5개의 변의 길이가 모두 같고, 한 내각도 모두 (180° − 72°) ÷ 2 × 2 = 108°로 같습니다.") +
      p("모든 변의 길이가 같고 모든 내각의 크기가 같으므로 정오각형입니다."));
  }

  {
    const names = ["정삼각형", "정사각형", "정오각형", "정육각형", "정팔각형", "정십이각형"];
    const sums = ["180°", "360°", "540°", "720°", "1080°", "1800°"], ins = ["60°", "90°", "108°", "120°", "135°", "150°"], outs = ["120°", "90°", "72°", "60°", "45°", "30°"];
    const head = `<tr><td style="${CELL};background:linear-gradient(to top right,transparent calc(50% - .6px),#222 50%,transparent calc(50% + .6px))"></td>${names.map(n => `<td style="${CELL}">${n}</td>`).join("")}</tr>`;
    const row = (t, a) => `<tr><td style="${CELL}">${t}</td>${a.map(x => `<td style="${CELL}">${x}</td>`).join("")}</tr>`;
    const blank = Array(6).fill("&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;");
    put(78, "example", "1-1", G1, "정다각형의 내각의 총합·한 내각·한 외각 도표 채우기",
      p("다음 도표의 빈 칸에 알맞은 각도를 써 넣으세요.") +
      `<table style="${TABLE_STYLE}">${head}${row("내각의 총합", blank)}${row("한 내각의 크기", blank)}${row("한 외각의 크기", blank)}</table>`,
      "내각의 총합: 180°, 360°, 540°, 720°, 1080°, 1800° / 한 내각의 크기: 60°, 90°, 108°, 120°, 135°, 150° / 한 외각의 크기: 120°, 90°, 72°, 60°, 45°, 30°",
      p("n각형의 내각의 총합은 180° × (n − 2)입니다. 정삼각형 180°, 정사각형 360°, 정오각형 540°, 정육각형 720°, 정팔각형 1080°, 정십이각형 1800°입니다.") +
      p("한 내각의 크기는 내각의 총합 ÷ 변의 수이므로 60°, 90°, 108°, 120°, 135°, 150°입니다.") +
      p("한 외각의 크기는 180° − (한 내각의 크기)이므로 120°, 90°, 72°, 60°, 45°, 30°입니다."),
      { answerVisual: `<table style="${TABLE_STYLE}">${head}${row("내각의 총합", sums)}${row("한 내각의 크기", ins)}${row("한 외각의 크기", outs)}</table>` });
  }

  {
    const c = [100, 100], r = 86, h = [90, 30, -30, -90, -150, 150].map(d => pol(c, r, d)); // T, UR, LR, B, LL, UL
    const P0 = isect(h[0], h[4], h[5], h[3]);
    const body = `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" stroke="#222" stroke-width="1.4"/>` + pg(h, 1.4) + ln(h[0], h[4]) + ln(h[5], h[3]) +
      (() => { const w = [nrm(dirOf(P0, h[3])), nrm(dirOf(P0, h[0]))]; return angleMark({ v: P0, from: w[0], to: w[1], label: "㉠", font: 13, r: 13 }); })();
    put(78, "example", "1-2", G1, "원 안의 정육각형에서 두 대각선이 만드는 각의 크기",
      p("오른쪽 그림은 원을 이용하여 정육각형을 그린 것이다. 각 ㉠의 크기는 몇 도인가요?") + sv([4, 4, 192, 192], 210, "원 안에 그린 정육각형과 두 대각선", body),
      "120°",
      p("정육각형의 한 내각은 120°이고, 한 꼭짓점에서 그은 대각선 3개가 한 내각을 4개의 같은 각(30°)으로 나눕니다.") +
      p("왼쪽 위 꼭짓점에서 아래 꼭짓점으로 그은 선은 한 변과 30° × 3 = 90°를 이루고, 위 꼭짓점에서 왼쪽 아래 꼭짓점으로 그은 선은 한 변과 30°를 이룹니다.") +
      p("두 선이 만나는 점에서 위쪽 각은 180° − 90° − 30° = 60°이므로 ㉠ = 180° − 60° = 120°입니다."));
  }

  {
    const s = 60, V = [150, 130], U = [V[0], V[1] - s], H = pol(V, s, 210), Pt = pol(V, s, -18);
    const hex = onEdge(V, U, 6, 1), pen1 = onEdge(V, U, 5, -1), pen2 = onEdge(V, Pt, 5, -1);
    const body = pg(hex) + pg(pen1) + pg(pen2) +
      angleMark({ v: V, from: 210, to: 234, label: "㉠", font: 13, r: 22, labelAt: [V[0] - 40, V[1] + 30], leader: true });
    const all = [...hex, ...pen1, ...pen2];
    put(78, "example", "1-3", G1, "한 꼭짓점에 붙인 정육각형 1개와 정오각형 2개 사이의 각",
      p("오른쪽 그림은 한 변의 길이가 같은 정육각형 1개와 정오각형 2개를 겹치지 않도록 한 꼭짓점에 붙여서 만든 것이다. 각 ㉠의 크기를 구하세요.") + sv(bbox(all, 8), 230, "정육각형 1개와 정오각형 2개를 한 꼭짓점에 붙인 그림", body),
      "24°",
      p("한 꼭짓점에 모인 각의 합이 360°입니다. 정육각형의 한 내각은 120°, 정오각형의 한 내각은 108°입니다.") +
      p("㉠ = 360° − 120° − 108° − 108° = 24°입니다."));
  }

  {
    const s = 40, TL = [100, 60], TR = [140, 60], BR = [140, 100], BL = [100, 100];
    const sq = [TL, TR, BR, BL], top = onEdge(TL, TR, 8, 1), right = onEdge(TR, BR, 8, 1), bot = onEdge(BR, BL, 8, 1), left = onEdge(BL, TL, 8, 1);
    const all = [...sq, ...top, ...right, ...bot, ...left];
    const body = pg(sq) + pg(top) + pg(right) + pg(bot) + pg(left);
    put(78, "example", "1-4", G1, "정십각형의 둘레에 빈틈없이 놓을 수 있는 정다각형 찾기",
      p("다음 그림은 정다각형의 둘레에 또 다른 정다각형들을 서로 겹치지 않고 빈틈도 없이 놓은 한 예이다. 이와 같이 정십각형의 둘레에 놓을 수 있는 정다각형은 무엇인가요?") + sv(bbox(all, 6), 220, "정사각형 둘레에 정팔각형 4개를 빈틈없이 놓은 그림", body),
      "정오각형",
      p("풀이 기준: 정십각형의 둘레에 같은 정다각형을 빈틈없이 놓는 경우를 찾습니다.") +
      p("그림에서는 한 꼭짓점에 정사각형 90°, 정팔각형 135°, 정팔각형 135°가 모여 90° + 135° + 135° = 360°가 됩니다.") +
      p("정십각형의 한 내각은 144°이므로, 나머지 두 다각형의 각의 합이 360° − 144° = 216°이고 같은 정다각형이면 한 내각이 216° ÷ 2 = 108°입니다. 한 내각이 108°인 정다각형은 정오각형입니다."));
  }

  // =====================================================================
  // 79쪽 (인쇄 89쪽) Mission
  // =====================================================================
  {
    const c = [110, 104], v = regular(c, 84, 5, 90); // ㄱ ㅁ ㄹ ㄷ ㄴ
    const [gg, mm, rr, dd, nn] = v, Pp = isect(gg, dd, nn, mm);
    const w = [nrm(dirOf(Pp, mm)), nrm(dirOf(Pp, gg))];
    const body = pg(v) + ln(gg, dd) + ln(nn, mm) + angleMark({ v: Pp, from: w[0], to: w[1], label: "㉠", font: 13, r: 12 }) +
      lab(gg, 90, "ㄱ", 12) + lab(nn, 180, "ㄴ", 12) + lab(mm, 0, "ㅁ", 12) + lab(dd, -110, "ㄷ", 12) + lab(rr, -70, "ㄹ", 12);
    put(79, "mission", 1, G1, "정오각형의 두 대각선이 만나서 생긴 각",
      p("정오각형 ㄱㄴㄷㄹㅁ의 두 대각선 ㄱㄷ과 ㄴㅁ이 만나서 생긴 각 ㉠의 크기를 구하세요.") + sv([0, 0, 220, 214], 230, "정오각형과 두 대각선", body),
      "72°",
      p("정오각형의 한 내각은 108°입니다. 삼각형 ㄱㄴㅁ은 ㄱㄴ = ㄱㅁ인 이등변삼각형이므로 각 ㄱㅁㄴ = (180° − 108°) ÷ 2 = 36°입니다.") +
      p("삼각형 ㄱㄴㄷ도 이등변삼각형이므로 각 ㄴㄱㄷ = 36°이고, 각 ㄷㄱㅁ = 108° − 36° = 72°입니다.") +
      p("두 대각선이 만나는 점과 ㄱ, ㅁ을 꼭짓점으로 하는 삼각형에서 ㉠ = 180° − 72° − 36° = 72°입니다."));
  }

  {
    const nO = [12, 150];
    const s = 70;
    // 변 ㄱ→T 가 ㄴ에서 24° 로 뻗는 직선 위, 꼭짓점 ㄷ 이 밑변 위에 오도록 정오각형을 놓는다.
    const e = [rad(24), rad(-48), rad(-120)];
    const relY = -s * (Math.sin(e[0]) + Math.sin(e[1]) + Math.sin(e[2])); // ㄷ 은 ㄱ 보다 이만큼 아래
    const t = relY / Math.sin(rad(24));
    const gg = pol(nO, t, 24);
    const pen = onEdge(gg, pol(gg, s, 24), 5, -1); // ㄱ, T, R, ㄷ, V2
    const dd = pen[3], v2 = pen[4];
    const endL = pol(nO, t + s + 30, 24), endB = [dd[0] + 40, nO[1]];
    const body = ln(nO, endL) + ln(nO, endB) + pg(pen) +
      angleMark({ v: nO, from: 0, to: 24, label: "24°", font: 12, r: 34 }) +
      angleMark({ v: dd, from: dirOf(dd, v2), to: 180, label: "㉠", font: 13, r: 22, labelAt: [dd[0] - 48, dd[1] + 26], leader: true }) +
      lab(nO, 200, "ㄴ", 12) + lab(gg, 150, "ㄱ", 12) + lab(dd, -60, "ㄷ", 12);
    put(79, "mission", 2, G1, "한 각이 24°인 각 ㄱㄴㄷ의 연장선 위에 놓인 정오각형에서 구하는 각",
      p("각의 크기가 24°인 각 ㄱㄴㄷ의 연장선 위에 그림과 같이 정오각형이 놓여져 있다. 이때, 각 ㉠의 크기를 구하세요.") +
      sv(bbox([nO, endL, endB, ...pen, [nO[0] - 10, nO[1] + 40]], 8), 280, "각 ㄱㄴㄷ의 연장선 위에 놓인 정오각형", body),
      "12°",
      p("정오각형의 한 내각은 108°이므로 바깥각은 72°입니다. 연장선 위의 변과 ㉠을 이루는 변은 사이에 변 하나를 두고 있으므로, 두 변을 길게 늘여 만나는 점을 ㅈ이라 하면 삼각형에서 각 ㅈ = 180° − 72° − 72° = 36°입니다.") +
      p("삼각형 ㄴㄷㅈ에서 각 ㄴ = 24°, 각 ㄷㅈㄴ = 180° − 36° = 144°이므로 ㉠ = 180° − 24° − 144° = 12°입니다."));
  }

  {
    const c = [120, 62], v = regular(c, 52, 5, 90), s = dist(v[0], v[1]);
    const hexR = onEdge(v[1], v[2], 6, 1), hexL = onEdge(v[3], v[4], 6, 1);
    const polys = [v, hexR, hexL], out = outlineEdges(polys), all = polys.flat();
    const body = polys.map(q => pg(q, 1.4)).join("") + out.map(e => ln(e[0], e[1], 3)).join("");
    put(79, "mission", 3, G1, "정오각형 1개와 정육각형 2개를 붙인 도형에서 굵은 선의 길이",
      p("축구공은 12개의 정오각형과 20개의 정육각형을 이어 붙여 만든다. 다음은 축구공의 일부분을 잘라 펼친 것이다. 정오각형 한 개의 모든 변의 길이의 합이 20cm일 때, 도형에서 굵은 선의 길이는 몇 cm인가요?") + sv(bbox(all, 6), 280, "정오각형 1개와 정육각형 2개를 변끼리 붙인 도형", body),
      "52cm",
      p("정오각형의 한 변은 20 ÷ 5 = 4(cm)이고, 정육각형의 한 변도 같으므로 4cm입니다.") +
      p("굵은 선은 정오각형의 변 5 − 2 = 3개와 정육각형의 변 6 − 1 = 5개씩 2개, 모두 3 + 5 + 5 = 13개입니다.") +
      p("따라서 굵은 선의 길이는 4 × 13 = 52(cm)입니다."));
  }

  {
    const s = 60, TL = [0, 0], TR = [60, 0], BR = [60, 60], BL = [0, 60];
    const sq = [TL, TR, BR, BL], pen = onEdge(TL, TR, 5, 1), hex = onEdge(TR, BR, 6, 1);
    const gg = TR, dd = pen[2], nn = hex[5];
    const w = wedge(nn, dd, gg);
    const body = pg(sq) + pg(pen) + pg(hex) + ln(dd, nn) + angleMark({ v: nn, from: w[0], to: w[1], r: 15 }) +
      lab(gg, -140, "ㄱ", 10, 13) + lab(dd, 75, "ㄷ", 11, 13) + lab(nn, 60, "ㄴ", 11, 13);
    put(79, "mission", 4, G1, "정사각형의 두 변에 정오각형과 정육각형을 붙여 그린 도형에서 각 ㄱㄴㄷ",
      p("오른쪽 그림은 정사각형의 두 변에 정오각형과 정육각형을 변끼리 붙여서 그린 것이다. 이때, 각 ㄱㄴㄷ의 크기는 몇 도인가요?") + sv(bbox([...sq, ...pen, ...hex], 14), 250, "정사각형 위에 정오각형, 오른쪽에 정육각형을 붙인 그림", body),
      "69°",
      p("점 ㄱ에 모인 각 중 정사각형 90°, 정오각형 108°, 정육각형 120°를 빼면 각 ㄷㄱㄴ = 360° − 90° − 108° − 120° = 42°입니다.") +
      p("정오각형과 정육각형의 한 변의 길이가 같으므로 삼각형 ㄱㄴㄷ은 ㄱㄷ = ㄱㄴ인 이등변삼각형입니다.") +
      p("따라서 각 ㄱㄴㄷ = (180° − 42°) ÷ 2 = 69°입니다."));
  }

  {
    const s = 40;
    const pe = regular([100, 108], s / (2 * Math.sin(Math.PI / 5)), 5, 90);
    const sqB = onEdge(pe[2], pe[3], 4, 1), sqT = onEdge(pe[0], pe[1], 4, 1);
    const dirA = dirOf(sqT[1], sqT[2]), dirB = dirOf(pe[2], sqB[3]);
    const exA = pol(sqT[2], s * 0.8, dirA), exB = pol(sqB[3], s * 0.8, dirB);
    const dotsA = [1.25, 1.5, 1.75].map(k => pol(sqT[2], s * k, dirA)), dotsB = [1.25, 1.5, 1.75].map(k => pol(sqB[3], s * k, dirB));
    const body = pg(pe) + pg(sqB) + pg(sqT) + ln(sqT[2], exA) + ln(sqB[3], exB) + [...dotsA, ...dotsB].map(q => dot(q, 1.3)).join("");
    put(79, "mission", 5, G1, "정사각형과 정오각형을 번갈아 붙여 빈틈없이 만든 다각형의 변의 수",
      p("한 변의 길이가 같은 정사각형, 정오각형을 번갈아가며 어떤 다각형의 변에 오른쪽 그림과 같이 붙였을 때, 각 꼭짓점에서 어떤 변들도 서로 겹치지 않게 빈틈없이 붙어 있었다. 이때, 어떤 다각형의 변의 개수를 구하세요.") +
      sv(bbox([...pe, ...sqB, ...sqT, ...dotsA, ...dotsB], 8), 220, "정사각형과 정오각형을 번갈아 붙인 그림", body),
      "20개",
      p("각 꼭짓점에서 어떤 다각형의 내각, 정사각형의 한 각 90°, 정오각형의 한 각 108°가 모여 360°가 됩니다.") +
      p("어떤 다각형의 한 내각은 360° − 90° − 108° = 162°이고, 한 외각은 180° − 162° = 18°입니다.") +
      p("외각의 합이 360°이므로 변의 개수는 360° ÷ 18° = 20(개)입니다."));
  }

  {
    const c = [150, 108], pe = regular(c, 100, 5, 90); // T R BR BL L
    const sqI = onEdge(pe[0], pe[1], 4, -1), triI = onEdge(pe[2], pe[3], 3, -1);
    const Pp = isect(pe[3], triI[2], sqI[3], sqI[2]);
    const w = [nrm(dirOf(Pp, sqI[3])), nrm(dirOf(Pp, pe[3]))];
    const body = pg(pe) + pg(sqI) + pg(triI) + angleMark({ v: Pp, from: w[0], to: w[1], label: "㉠", font: 13, r: 14, labelAt: [Pp[0] - 36, Pp[1] + 22], leader: true });
    put(79, "mission", 6, G1, "정오각형 안쪽에 같은 길이의 정사각형과 정삼각형을 그렸을 때의 각",
      p("오른쪽 그림은 정오각형의 안쪽에 정오각형과 한 변의 길이가 같은 정사각형과 정삼각형을 그린 것이다. ㉠의 크기를 구하세요.") + sv(bbox([...pe, [Pp[0] - 50, Pp[1]]], 8), 250, "정오각형 안쪽의 정사각형과 정삼각형", body),
      "96°",
      p("정삼각형의 한 각은 60°이므로 정삼각형의 왼쪽 변과 정오각형의 밑변이 이루는 각은 60°입니다.") +
      p("정사각형의 아랫변은 정오각형의 오른쪽 윗변과 평행합니다. 정오각형의 바깥각은 72°이므로 오른쪽 윗변은 밑변과 72° × 2 = 144°를 이루고, 평행한 정사각형의 변은 밑변과 180° − 144° = 36°를 이룹니다.") +
      p("두 선이 만나는 점에서 ㉠ = 60° + 36° = 96°입니다."));
  }

  {
    const s = 190, t = 100, x0 = 14, y0 = 96;
    const TLc = [x0, y0], TRc = [x0 + s, y0], BRc = [x0 + s, y0 + s], BLc = [x0, y0 + s];
    const A = [x0 + s - t, y0], B = TRc, ap = [(A[0] + B[0]) / 2, y0 - t * Math.sqrt(3) / 2];
    const k = (A[0] - x0) / 0.5, E = [x0, A[1] + k * Math.sqrt(3) / 2];
    const Pp = isect(TLc, BRc, A, E), w = [nrm(dirOf(Pp, E)), nrm(dirOf(Pp, BRc))];
    const body = pg([TLc, TRc, BRc, BLc]) + pl([A, ap, B]) + ln(ap, A) + ln(A, E, 1.3, "4 3") + ln(TLc, BRc, 1.3, "4 3") +
      angleMark({ v: Pp, from: w[0], to: w[1], label: "ㄱ", font: 12, r: 13 });
    put(79, "mission", 7, G1, "정사각형과 정삼각형을 붙이고 점선을 그은 도형에서 각 ㄱ",
      p("다음은 정사각형과 정삼각형을 붙여 놓은 그림이다. 점선은 정삼각형의 한 변을 연장한 선과 정사각형의 대각선일 때, 각 ㄱ은 몇 도인가요?") + sv([0, 0, 220, 296], 240, "정사각형 위에 정삼각형을 붙인 그림과 두 점선", body),
      "75°",
      p("정삼각형의 한 각이 60°이므로, 연장한 선과 정사각형의 윗변이 이루는 각은 60°입니다. 정사각형의 대각선과 윗변이 이루는 각은 45°입니다.") +
      p("윗변과 두 점선으로 이루어진 삼각형에서 두 점선이 만나는 위쪽 각은 180° − 60° − 45° = 75°입니다.") +
      p("각 ㄱ은 이 각의 맞꼭지각이므로 75°입니다."));
  }

  {
    const s = 100, g = [20, 130], r2 = [120, 130], dd = [120, 230], nn = [20, 230];
    const m = pol(r2, s, -30), su = pol(r2, s, 60), bb = add(su, [m[0] - r2[0], m[1] - r2[1]]);
    const body = pg([g, r2, dd, nn]) + ln(g, dd) + pg([r2, su, bb, m]) + ln(dd, bb) +
      angleMark({ v: r2, from: 270, to: 330, label: "60°", font: 12, r: 18, labelAt: [r2[0] + 22, r2[1] + 78], leader: true }) +
      lab(g, 140, "ㄱ", 12) + lab(nn, 220, "ㄴ", 12) + lab(dd, -50, "ㄷ", 12) + lab(r2, 130, "ㄹ", 12) + lab(su, 100, "ㅅ", 12) + lab(bb, 20, "ㅂ", 12) + lab(m, -30, "ㅁ", 12);
    put(79, "mission", 8, G1, "크기가 같은 정사각형 두 개를 그렸을 때 각 ㄱㄷㅂ",
      p("크기가 같은 정사각형 두 개를 다음 그림과 같이 그렸을 때, 각 ㄱㄷㅂ의 크기를 구하세요.") + sv(bbox([g, nn, dd, su, bb, m], 16), 280, "크기가 같은 정사각형 두 개", body),
      "90°",
      p("정사각형의 한 변의 길이를 1로 봅니다. 각 ㄷㄹㅁ = 60°이고 ㄹㄷ = ㄹㅁ이므로 삼각형 ㄹㄷㅁ은 정삼각형입니다. 따라서 ㄷㅁ = 1이고 각 ㄹㄷㅁ = 60°입니다.") +
      p("삼각형 ㄹㅁㅂ은 ㄹㅁ = ㅁㅂ인 직각이등변삼각형이므로 ㅁㅂ = 1이고, 삼각형 ㅁㄷㅂ에서 ㅁㄷ = ㅁㅂ = 1, 각 ㄷㅁㅂ = 60° + 90° = 150°입니다.") +
      p("그러므로 각 ㅁㄷㅂ = (180° − 150°) ÷ 2 = 15°이고, 각 ㄹㄷㅂ = 60° − 15° = 45°입니다. 대각선 ㄱㄷ과 변 ㄷㄹ이 이루는 각도 45°이므로 각 ㄱㄷㅂ = 45° + 45° = 90°입니다."));
  }

  // =====================================================================
  // 80쪽 (인쇄 90쪽)
  // =====================================================================
  {
    const v = regular([100, 100], 90, 8, 112.5);
    put(80, "exploration", 2, G2, "팔각형과 정구각형에서 그을 수 있는 대각선의 개수",
      p("오른쪽 팔각형에서 그을 수 있는 대각선의 개수는 몇 개인가요? 또, 정구각형에서 그을 수 있는 대각선의 개수를 구하세요.") + sv([0, 0, 200, 200], 190, "팔각형", pg(v)),
      "팔각형 20개, 정구각형 27개",
      p("n각형에서 한 꼭짓점에서 그을 수 있는 대각선은 (n − 3)개이고, 같은 대각선을 두 번씩 세게 되므로 대각선의 수는 n × (n − 3) ÷ 2입니다.") +
      p("팔각형: 8 × 5 ÷ 2 = 20(개)") + p("정구각형: 9 × 6 ÷ 2 = 27(개)"));
  }

  {
    const k = 15, BL = [40, 96], BR = [BL[0] + 5 * k, 96];
    const TL = [BL[0] + 3 * k * Math.cos(rad(78)), BL[1] - 3 * k * Math.sin(rad(78))], TR = [BR[0] - 3 * k * Math.cos(rad(78)), TL[1]];
    const dc = `<path d="M${fm(TL[0])} ${fm(TL[1])}C${fm(TL[0] - 22)} ${fm(TL[1] + 8)} ${fm(BL[0] - 24)} ${fm(BL[1] + 14)} ${fm(BL[0] + 8)} ${fm(BL[1] + 14)}L${fm(BR[0] - 8)} ${fm(BR[1] + 14)}C${fm(BR[0] + 24)} ${fm(BR[1] + 14)} ${fm(TR[0] + 22)} ${fm(TR[1] + 8)} ${fm(TR[0])} ${fm(TR[1])}" stroke="#222" stroke-width=".9" stroke-dasharray="3 2.5" fill="none"/>`;
    const fig1 = pg([BL, BR, TR, TL]) + dc +
      angleMark({ v: BL, from: 0, to: 78, label: "78°", font: 10, r: 11 }) + angleMark({ v: BR, from: 102, to: 180, label: "78°", font: 10, r: 11 }) +
      tx(BL[0] - 22, 74, "3cm", 11) + tx(BR[0] + 22, 74, "3cm", 11) + tx((BL[0] + BR[0]) / 2, BL[1] + 14, "5cm", 11);
    const c = [270, 112], rin = 9.025 * 9, rout = (9.025 + 3) * 9;
    const pcs = [0, 1, 2, 3].map(i => { const a0 = -138 + 24 * i, a1 = a0 + 24; return pg([pol(c, rin, a0), pol(c, rin, a1), pol(c, rout, a1), pol(c, rout, a0)], 1.2); }).join("");
    const circ = `<path d="${arcD(c, rin, -42, 222)}" stroke="#222" stroke-width=".9" stroke-dasharray="3 2.5" fill="none"/>`;
    const body = tx(78, 12, "〔그림 1〕", 12) + tx(270, 12, "〔그림 2〕", 12) + fig1 + circ + pcs;
    put(80, "example", "2-1", G2, "이등변사다리꼴 색종이를 겹치지 않게 이어 붙여 둥근 모양 만드는 장수",
      p("오른쪽 그림과 같이 색종이로 [그림1]과 같은 도형을 여러 장 만들었다. 이 종이를 이어 붙여 [그림2]와 같이 겹치지 않게 배열한다면 [그림2]에는 [그림1]의 색종이를 몇 장 놓을 수 있을까요?") +
      sv([0, 0, 360, 232], 380, "각이 78°인 사다리꼴 색종이(그림 1)와 그 색종이를 둥글게 이어 붙이는 그림(그림 2)", body),
      "15장",
      p("사다리꼴 모양 색종이를 이어 붙이면 이웃한 두 색종이가 한 변(3cm)을 맞대고, 그 변들이 둥근 모양의 중심을 향합니다. 한 색종이에서 두 옆변을 길게 늘이면 아랫변의 두 각이 78°씩이므로 만나는 각은 180° − 78° − 78° = 24°입니다.") +
      p("색종이 한 장이 중심에서 24°씩을 차지하므로, 한 바퀴(360°)에는 360° ÷ 24° = 15(장)을 놓을 수 있습니다."));
  }

  {
    const w = 173, h = 100, ox = 40, oy = 22;
    const gg = [ox, oy], rr = [ox + w, oy], dd = [ox + w, oy + h], nn = [ox, oy + h], mm = [ox + w / 2, oy + h / 2];
    const body = pg([gg, nn, dd, rr]) + ln(gg, dd) + ln(nn, rr) + angleMark({ v: mm, from: dirOf(mm, rr), to: dirOf(mm, gg), label: "120°", font: 12, r: 12 }) +
      dashArc(gg, nn, -9) + tx(ox - 22, oy + h / 2, "9cm", 13) +
      lab(gg, 135, "ㄱ", 11, 12) + lab(rr, 45, "ㄹ", 11, 12) + lab(nn, 225, "ㄴ", 11, 12) + lab(dd, -45, "ㄷ", 11, 12) + tx(mm[0], mm[1] + 14, "ㅁ", 12);
    put(80, "example", "2-2", G2, "두 대각선이 이루는 각이 120°인 직사각형의 대각선의 길이의 합",
      p("오른쪽 사각형 ㄱㄴㄷㄹ은 직사각형이다. 이 직사각형의 두 대각선의 길이의 합을 구하세요.") + sv([0, 0, 240, 170], 250, "두 대각선이 만나는 각이 120°인 직사각형", body),
      "36cm",
      p("직사각형의 두 대각선은 길이가 같고 서로를 이등분하므로 ㅁㄱ = ㅁㄴ입니다.") +
      p("각 ㄱㅁㄴ = 180° − 120° = 60°이므로 삼각형 ㅁㄱㄴ은 정삼각형입니다. 따라서 ㅁㄱ = ㄱㄴ = 9cm입니다.") +
      p("대각선 한 개의 길이는 9 × 2 = 18(cm)이므로 두 대각선의 길이의 합은 18 × 2 = 36(cm)입니다."));
  }

  put(80, "example", "2-3", G2, "정다각형의 한 변과 한 꼭짓점에서 그을 수 있는 대각선 수로 모든 변의 길이의 합 구하기",
    p("다음 조건을 만족하는 다각형의 모든 변의 길이의 합은 몇 cm인가요?") +
    `<div style="border:1px solid #222;border-radius:6px;padding:8px 18px;margin:10px auto;width:fit-content;max-width:100%"><div>• 정다각형이고 한 변의 길이가 13cm입니다.</div><div>• 한 꼭짓점에서 그을 수 있는 대각선의 수가 9개입니다.</div></div>`,
    "156cm",
    p("한 꼭짓점에서 그을 수 있는 대각선의 수는 (변의 수) − 3이므로 변의 수는 9 + 3 = 12(개)입니다. 정십이각형입니다.") +
    p("모든 변의 길이의 합은 13 × 12 = 156(cm)입니다."));

  {
    const c = [100, 100], r = 70, v = regular(c, r, 6, 90), nm = ["ㄱ", "ㅂ", "ㅁ", "ㄹ", "ㄷ", "ㄴ"], an = [90, 30, -30, -90, -150, 150];
    const body = pg(v) + ln(v[0], v[2]) + v.map((q, i) => lab(q, an[i], nm[i], 13, 12)).join("");
    put(80, "example", "2-4", G2, "정육각형의 선분 ㄱㅂ과 ㄱㅁ의 길이의 합으로 모든 대각선의 길이의 합 구하기",
      p("오른쪽 정육각형에서 선분 ㄱㅂ과 선분 ㄱㅁ의 길이의 합이 75cm일 때 이 정육각형에 그을 수 있는 모든 대각선의 길이의 합은 몇 cm인가요?") + sv([0, 0, 200, 200], 200, "정육각형 ㄱㄴㄷㄹㅁㅂ과 선분 ㄱㅁ", body),
      "450cm",
      p("정육각형의 한 변의 길이(선분 ㄱㅂ)를 ■, 변 하나를 건너뛴 짧은 대각선(선분 ㄱㅁ)의 길이를 △라 하면 ■ + △ = 75(cm)입니다.") +
      p("정육각형에 그을 수 있는 대각선은 모두 9개입니다. 짧은 대각선이 6개이고, 가장 긴 대각선이 3개입니다. 가장 긴 대각선은 정삼각형 2개의 변을 이은 것과 같으므로 한 변의 2배, 즉 ■ × 2입니다.") +
      p("(대각선의 길이의 합) = △ × 6 + ■ × 2 × 3 = (■ + △) × 6 = 75 × 6 = 450(cm)입니다."));
  }

  // =====================================================================
  // 81쪽 (인쇄 91쪽) Mission
  // =====================================================================
  {
    const v = regular([100, 100], 86, 8, 112.5); // ㄱ ㅇ ㅅ ㅂ ㅁ ㄹ ㄷ ㄴ
    const [gg, oo, ss, bb, mm, rr, dd, nn] = v, w = wedge(dd, gg, mm);
    const body = pg(v) + ln(dd, gg) + ln(dd, mm) + angleMark({ v: dd, from: w[0], to: w[1], r: 16 }) +
      lab(gg, 112, "ㄱ", 12) + lab(oo, 68, "ㅇ", 12) + lab(ss, 25, "ㅅ", 12) + lab(bb, -25, "ㅂ", 12) + lab(mm, -68, "ㅁ", 12) + lab(rr, -112, "ㄹ", 12) + lab(dd, -158, "ㄷ", 12) + lab(nn, 158, "ㄴ", 12);
    put(81, "mission", 1, G2, "정팔각형에서 각 ㄱㄷㅁ의 크기",
      p("다음 도형은 정팔각형이다. 각 ㄱㄷㅁ의 크기를 구하세요.") + sv([-6, 0, 212, 200], 220, "정팔각형과 두 선분", body),
      "90°",
      p("정팔각형의 한 내각은 1080° ÷ 8 = 135°입니다.") +
      p("삼각형 ㄱㄴㄷ은 ㄴㄱ = ㄴㄷ인 이등변삼각형이므로 각 ㄴㄷㄱ = (180° − 135°) ÷ 2 = 22.5°입니다. 같은 방법으로 각 ㄹㄷㅁ = 22.5°입니다.") +
      p("각 ㄱㄷㅁ = 135° − 22.5° − 22.5° = 90°입니다."));
  }

  put(81, "mission", 2, G2, "대각선의 개수가 35개인 정다각형의 한 내각",
    p("대각선의 개수가 35개인 정다각형의 한 내각의 크기를 구하세요."),
    "144°",
    p("변의 수를 □라 하면 □ × (□ − 3) ÷ 2 = 35, □ × (□ − 3) = 70이고 10 × 7 = 70이므로 □ = 10입니다. 정십각형입니다.") +
    p("정십각형의 한 내각은 180° × (10 − 2) ÷ 10 = 144°입니다."));

  {
    const c = [100, 100], h = regular(c, 90, 6, 90), body = [[0, 2], [0, 4], [1, 3], [1, 5], [2, 4], [3, 5], [0, 3], [1, 4], [2, 5]].map(([a, b]) => ln(h[a], h[b], 1.3)).join("");
    put(81, "mission", 3, G2, "그을 수 있는 대각선을 모두 그은 모양으로 정다각형 찾기",
      p("어떤 정다각형에서 그을 수 있는 대각선을 모두 그었더니 대각선의 모양이 오른쪽과 같았다. 이 정다각형의 모든 변의 길이의 합이 108cm일 때 한 변은 몇 cm인가요?") + sv([0, 0, 200, 200], 190, "대각선을 모두 그은 모양", body),
      "18cm",
      p("그림에서 대각선이 나온 6개의 점이 꼭짓점이므로 정육각형입니다(정육각형의 대각선은 모두 9개입니다).") +
      p("정육각형의 한 변은 108 ÷ 6 = 18(cm)입니다."));
  }

  {
    const s = 60, A = [150, 130], B = [A[0] + s, 130];
    const q = onEdge(A, B, 12, 1), body = ln([20, 130], [330, 130]) + pl([q[9], q[10], q[11], A, B, q[2], q[3], q[4]]) +
      angleMark({ v: B, from: 0, to: 30, label: "30°", font: 12, r: 16, labelAt: [B[0] + 40, B[1] - 8], leader: true });
    put(81, "mission", 4, G2, "직선과 만나서 이루는 바깥 각이 30°인 정다각형의 대각선의 개수",
      p("다음 그림은 어떤 정다각형의 일부와 직선이 만나서 이루는 각도를 나타낸 것이다. 이 정다각형의 대각선의 개수를 구하세요.") + sv(bbox([[20, 130], [330, 130], q[9], q[4], [150, 135]], 12), 290, "정다각형의 일부와 직선이 이루는 30°의 각", body),
      "54개",
      p("정다각형의 한 변을 연장했을 때 생기는 바깥 각이 한 외각이므로 한 외각은 30°입니다.") +
      p("외각의 합은 360°이므로 변의 수는 360° ÷ 30° = 12(개)입니다. 정십이각형입니다.") +
      p("정십이각형의 대각선의 수는 12 × (12 − 3) ÷ 2 = 54(개)입니다."));
  }

  put(81, "mission", 5, G2, "정십사각형의 대각선의 개수",
    p("정십사각형에서 그을 수 있는 대각선의 개수는 모두 몇 개인가요?"),
    "77개",
    p("정십사각형의 한 꼭짓점에서 그을 수 있는 대각선은 14 − 3 = 11(개)입니다.") + p("모든 대각선의 수는 14 × 11 ÷ 2 = 77(개)입니다."));

  {
    const a = 100, base = 150, nn = [24, base], dd = [24 + a, base], rr = [24 + 2 * a, base];
    const gg = pol(nn, 2 * a * Math.cos(rad(58)), 58), mm = add(gg, [a, 0]);
    const w = wedge(rr, gg, mm);
    const body = ln(nn, gg) + ln(gg, mm) + ln(nn, rr) + ln(gg, dd) + ln(mm, dd) + ln(gg, rr) + ln(mm, rr) +
      angleMark({ v: nn, from: 0, to: 58, label: "58°", font: 12, r: 28 }) + angleMark({ v: rr, from: w[0], to: w[1], r: 18 }) +
      lab(gg, 120, "ㄱ", 12) + lab(mm, 60, "ㅁ", 12) + lab(nn, 220, "ㄴ", 12) + lab(dd, -90, "ㄷ", 12) + lab(rr, -40, "ㄹ", 12);
    put(81, "mission", 6, G2, "평행사변형과 마름모가 붙은 그림에서 각 ㄱㄹㅁ",
      p("다음 그림에서 사각형 ㄱㄴㄷㅁ은 평행사변형이고 사각형 ㄱㄷㄹㅁ은 마름모이다. 각 ㄱㄹㅁ의 크기를 구하세요.") + sv([0, 20, 260, 160], 270, "평행사변형 ㄱㄴㄷㅁ과 마름모 ㄱㄷㄹㅁ", body),
      "32°",
      p("평행사변형에서 ㄴㄷ = ㄱㅁ이고 마름모에서 ㄱㅁ = ㄱㄷ이므로 ㄴㄷ = ㄱㄷ입니다. 삼각형 ㄱㄴㄷ은 이등변삼각형이므로 각 ㄴㄱㄷ = 각 ㄴ = 58°이고 각 ㄱㄷㄴ = 180° − 58° − 58° = 64°입니다.") +
      p("마름모의 각 ㄱㄷㄹ = 180° − 64° = 116°이므로 마주 보는 각 ㄱㅁㄹ도 116°이고, 각 ㅁㄱㄷ = 각 ㄷㄹㅁ = 64°입니다.") +
      p("마름모의 대각선 ㄱㄹ은 각 ㄹ을 이등분하므로 각 ㄱㄹㅁ = 64° ÷ 2 = 32°입니다."));
  }

  {
    const o = [130, 70], gg = [130, 20], dd = [130, 120], nn = [20, 70], rr = [240, 70];
    const body = pg([gg, nn, dd, rr]) + ln(gg, dd) + ln(nn, rr) + lab(gg, 90, "ㄱ", 11, 13) + lab(nn, 180, "ㄴ", 11, 13) + lab(dd, -90, "ㄷ", 11, 13) + lab(rr, 0, "ㄹ", 11, 13) + tx(o[0] - 8, o[1] + 9, "ㅇ", 12);
    put(81, "mission", 7, G2, "마름모의 한 변과 삼각형의 둘레로 대각선의 길이 구하기",
      p("다음 사각형은 네 변의 길이의 합이 52cm인 마름모이다. 삼각형 ㄱㄷㄹ의 둘레의 길이가 36cm일 때, 대각선 ㄱㄷ의 길이는 몇 cm인지 구하세요.") + sv([0, 0, 260, 140], 270, "마름모 ㄱㄴㄷㄹ", body),
      "10cm",
      p("마름모의 네 변의 길이는 모두 같으므로 한 변은 52 ÷ 4 = 13(cm)입니다.") +
      p("삼각형 ㄱㄷㄹ의 둘레는 (ㄱㄷ) + (ㄷㄹ) + (ㄹㄱ) = (ㄱㄷ) + 13 + 13 = 36이므로 ㄱㄷ = 36 − 26 = 10(cm)입니다."));
  }

  {
    const s = 100, nn = [20, 120], dd = [120, 120], rr = [220, 120], up = [50, -86.6];
    const gg = add(nn, up), bb = add(dd, up), mm = add(rr, up);
    const body = ln(nn, rr) + ln(gg, mm) + ln(nn, gg) + ln(bb, dd) + ln(mm, rr) + ln(gg, dd, 1.3, "4 3") + ln(dd, mm, 1.3, "4 3") +
      angleMark({ v: nn, from: 0, to: 60, label: "60°", font: 12, r: 24 }) + angleMark({ v: dd, from: dirOf(dd, mm), to: dirOf(dd, gg), label: "㉠", font: 13, r: 20 }) +
      lab(gg, 120, "ㄱ", 11, 13) + lab(bb, 90, "ㅂ", 11, 13) + lab(mm, 60, "ㅁ", 11, 13) + lab(nn, 220, "ㄴ", 11, 13) + lab(dd, -90, "ㄷ", 11, 13) + lab(rr, -40, "ㄹ", 11, 13);
    put(81, "mission", 8, G2, "한 변이 12cm인 마름모 2개를 붙인 그림에서 각 ㉠",
      p("한 변의 길이가 12cm인 마름모 2개를 다음 그림과 같이 붙여 놓았다. 각 ㉠의 크기는 얼마인가요?") + sv([0, 22, 300, 128], 300, "마름모 두 개를 붙인 그림", body),
      "90°",
      p("한 변이 12cm인 마름모이고 각 ㄴ = 60°이므로 삼각형 ㄱㄴㄷ은 정삼각형입니다. 그러므로 각 ㄱㄷㄴ = 60°이고 각 ㄱㄷㅂ = 60°, 각 ㅂㄷㄹ = 60°입니다.") +
      p("두 번째 마름모에서 각 ㅂㄷㄹ = 60°이므로 각 ㄷㅂㅁ = 120°이고, 삼각형 ㅂㄷㅁ은 ㅂㄷ = ㅂㅁ인 이등변삼각형이므로 각 ㅂㄷㅁ = (180° − 120°) ÷ 2 = 30°입니다.") +
      p("㉠ = 각 ㄱㄷㅂ + 각 ㅂㄷㅁ = 60° + 30° = 90°입니다."));
  }

  // =====================================================================
  // 82쪽 (인쇄 92쪽)
  // =====================================================================
  {
    const kb = 18, kt = 13, ox = 8, oy = 8, tx0 = 180 + 8 * kt, ty0 = 14 + 3.7 * kt;
    const outline = mp(T82.outline, kt, tx0, ty0);
    const q = sv([0, 0, 380, 160], 400, "도형 판(7조각)과 만들 모양",
      boardFrame(kb, ox, oy) + drawSet(BOARD_A, kb, ox, oy, 12, GRAY, 1.1) + gp(outline, 1.5, "#d9d9d9"));
    const ans = sv([0, 0, 260, 140], 330, "나누는 선을 그은 모양과 조각의 기호",
      drawSet(T82.pieces, 14, 8 * 14 + 4, 3.8 * 14 + 4, 12, "#ececec", 1.3));
    put(82, "exploration", 3, G3, "도형 판으로 만든 모양에 나누어지는 선을 긋고 조각의 기호 쓰기",
      p("다음 도형 판을 이용하여 오른쪽과 같은 모양을 만들었다. 그림에 나누어지는 선을 긋고, 그 모양의 기호를 쓰세요.") + q,
      "그림 참조",
      p("도형 판의 조각은 큰 직각이등변삼각형 2개(가, 나), 중간 직각이등변삼각형 1개(사), 작은 직각이등변삼각형 2개(다, 마), 정사각형 1개(라), 평행사변형 1개(바)입니다.") +
      p("모양의 위쪽에서부터 살펴보면 중간 삼각형(사)과 작은 삼각형(다), 평행사변형(바)이 모여 있고, 오른쪽 아래에 정사각형(라)과 작은 삼각형(마), 가운데와 왼쪽에 큰 삼각형 2개(나, 가)가 놓입니다. 아래 그림처럼 나누는 선을 긋고 기호를 씁니다."),
      { answerVisual: ans });
  }
  link(82, "example", "3-1", G3, "도형 판 조각 나, 다, 라로 만들 수 없는 도형 찾기", "4-2-u6-t4-7");
  link(82, "example", "3-2", G3, "5개의 조각 중 2번 사용한 조각 찾기", "4-2-u6-t4-2");
  {
    const kb = 16, ox = 58, oy = 8, side = 8 * kb, ox2 = ox + side + 50, k2 = 17;
    const arc = `<path d="M${ox} ${oy}Q${ox - 34} ${oy + side / 2} ${ox} ${oy + side}" stroke="#222" stroke-width=".9" stroke-dasharray="3 2.5" fill="none"/>`;
    const body = boardFrame(kb, ox, oy) + drawSet(BOARD_B, kb, ox, oy, 11, GRAY, 1.1) + arc + tx(ox - 42, oy + side / 2, "16cm", 11) +
      arrowR(ox + side + 12, ox + side + 38, oy + side / 2) + drawSet(SQ5, kb * 0.95, ox2, oy + 8, 11, GRAY, 1.1);
    put(82, "example", "3-3", G3, "도형 판 조각 5개로 만든 정사각형의 대각선의 길이의 합",
      p("왼쪽 도형 판 조각을 5개 사용하여 오른쪽 그림과 같은 정사각형을 만들었다. 만든 정사각형의 대각선의 길이의 합은 몇 cm인가요?") +
      sv([0, 0, ox2 + 5.66 * kb * 0.95 + 10, side + 16], 380, "한 변이 16cm인 도형 판과 그 조각 5개로 만든 정사각형", body),
      "32cm",
      p("풀이 기준: 만든 정사각형의 두 대각선의 길이를 더합니다.") +
      p("판의 넓이를 64칸으로 보면 조각 가, 나, 다, 라, 마, 바, 사의 넓이는 각각 16, 16, 4, 8, 8, 4, 8칸입니다. 정사각형을 만든 조각 마, 다, 바, 라, 사는 8 + 4 + 4 + 8 + 8 = 32(칸)이므로 판의 넓이의 절반입니다.") +
      p("판의 넓이는 16 × 16 = 256(cm²)이므로 정사각형의 넓이는 256 ÷ 2 = 128(cm²)입니다. 정사각형의 넓이는 (대각선) × (대각선) ÷ 2이므로 (대각선) × (대각선) = 256이고, 대각선의 길이는 16cm입니다.") +
      p("정사각형의 두 대각선의 길이의 합은 16 + 16 = 32(cm)입니다."));
  }
  {
    const k = 34, hp = [[0, 0], [S3 / 2, -.5], [S3, 0], [1.5 * S3, -.5], [2 * S3, 0], [2 * S3, 1], [S3, 2], [0, 1]];
    const hx = 236, hy = 50;
    const q = sv([0, 0, 360, 130], 400, "여섯 가지 모양 조각과 덮을 도형",
      setBox(k, 4, 4, 6.3, 3.5, SET6.map(d => [d[0], d[1], [d[2][0], d[2][1] - .25]]), 12) + gp(mp(hp, k * .85, hx, hy), 1.5, "#fff"));
    const hexv = c => shift([[0, -1], [S3 / 2, -.5], [S3 / 2, .5], [0, 1], [-S3 / 2, .5], [-S3 / 2, -.5]], c);
    const ak = 42, ox = 10, oy = 30;
    const ans = sv([0, 0, 190, 130], 250, "정육각형 모양 조각 2개와 평행사변형 조각 1개로 덮은 그림",
      drawSet([["가", hexv([S3 / 2, .5])], ["가", hexv([1.5 * S3, .5])], ["마", [[S3 / 2, 1.5], [S3, 1], [1.5 * S3, 1.5], [S3, 2]]]], ak, ox, oy, 13, "#ececec", 1.4));
    put(82, "example", "3-4", G3, "여러 가지 모양 조각으로 하트 모양 덮기",
      p("다음과 같은 여러 가지 모양 조각을 사용하여 오른쪽 도형을 덮으려 한다. 모양 조각을 가장 적게 사용하여 덮을 때 모양 조각은 몇 개 필요한가요? (단, 같은 모양 조각을 여러 번 사용할 수 있다.)") + q,
      "3개",
      p("조각의 한 변의 길이를 1로 보면 정육각형(가)의 넓이는 약 2.6, 도형의 넓이는 가 2개와 마 1개를 합친 약 6.06입니다. 가장 넓은 조각이 가이므로 2개로는 최대 약 5.2밖에 덮지 못해 3개보다 적게는 덮을 수 없습니다.") +
      p("도형을 이루는 정육각형 모양 2개를 가 2개로 덮고, 아래쪽에 남는 마름모 모양을 마 1개로 덮으면 모두 3개가 필요합니다."),
      { answerVisual: ans });
  }

  // =====================================================================
  // 83쪽 (인쇄 93쪽) Mission
  // =====================================================================
  {
    const h = S3 / 2, k = 30;
    const T = [0, 0], UR = [h, .5], MR = [h, 1.5];
    // 종 모양 도형의 꼭짓점 (한 변 = 1)
    const RRp = [h + .5, 1.5 + h], BRp = [.5, 2 + h], BLp = [-.5, 2 + h], LLp = [-h - .5, 1.5 + h], MLp = [-h, 1.5], ULp = [-h, .5];
    const bell = [T, UR, MR, RRp, BRp, BLp, LLp, MLp, ULp];
    const set = [["가", shift(SHP.par, [.95, .65])], ["나", shift(SHP.tri, [2.45, .65])], ["다", shift(SHP.sqr, [3.8, .65])]];
    const q = sv([0, 0, 260, 100], 340, "모양 조각 가, 나, 다와 덮을 도형",
      `<rect x="4" y="30" width="${fm(4.6 * k)}" height="${fm(1.3 * k)}" rx="8" fill="none" stroke="#222" stroke-width="1.3"/>` + drawSet(set, k, 4, 30, 12) +
      gp(mp(bell, k, 200, 8), 1.5, "#fff"));
    const A = [["가", [T, UR, [0, 1], ULp]], ["다", [ULp, [0, 1], [0, 2], MLp]], ["다", [[0, 1], UR, MR, [0, 2]]], ["가", [MR, RRp, BRp, [0, 2]]],
      ["가", [MLp, [0, 2], BLp, LLp]], ["나", [[0, 2], BRp, BLp]]];
    const ans = sv(bbox(mp(bell, 40, 0, 0), 8), 220, "조각 6개로 덮은 종 모양 도형", drawSet(A, 40, 0, 0, 13, "#ececec", 1.4));
    put(83, "mission", 1, G3, "모양 조각을 모두 사용하여 도형을 가장 적게 덮기",
      p("다음과 같은 모양 조각을 모두 사용하여 오른쪽 도형을 덮으려 한다. 가장 적게 사용하는 경우를 그려 넣으세요. (단, 같은 모양 조각을 여러 번 사용할 수 있다.)") + q,
      "6개 (가 3개, 나 1개, 다 2개)",
      p("세 조각의 한 변의 길이를 모두 1로 보면 가의 넓이는 약 0.87, 나는 약 0.43, 다는 1입니다. 덮을 도형의 넓이는 가 3개, 나 1개, 다 2개의 넓이의 합인 약 5.03입니다.") +
      p("가장 넓은 조각이 다(넓이 1)이므로 5개로는 최대 5까지밖에 덮지 못하므로 6개보다 적게는 덮을 수 없습니다.") +
      p("도형의 위쪽 꼭짓점에 가를 놓고 그 아래 양쪽에 다를 하나씩 놓은 다음, 아래쪽 양옆에 가를 하나씩 놓고 가운데 아래에 나를 놓으면 모두 6개로 빈틈없이 덮을 수 있습니다."),
      { answerVisual: ans });
  }
  link(83, "mission", 2, G3, "도형판 7조각 중 5조각으로 정사각형이 아닌 직사각형 만들기", "4-2s-u6-t40");
  {
    const k = 26, hexT = [[2, 0], [1, S3], [-1, S3], [-2, 0], [-1, -S3], [1, -S3]];
    const q = sv([0, 0, 370, 130], 420, "여섯 가지 모양 조각과 덮을 도형",
      setBox(k, 4, 4, 6.3, 4.1, SET6, 12) + gp(mp(hexT, k, 270, 66), 1.5, "#fff"));
    const hexc = c => shift(SHP.hex, c), rh = [[.5, S3 / 2], [1.5, S3 / 2], [1, S3], [0, S3]];
    const A = [["가", hexc([1, 0])], ["가", hexc([-.5, S3 / 2])], ["가", hexc([-.5, -S3 / 2])], ["마", rh], ["마", rotP(rh, 120)], ["마", rotP(rh, 240)]];
    const ans = sv([0, 0, 190, 170], 250, "가 3개와 마 3개로 덮은 정육각형", drawSet(A, 40, 95, 85, 13, "#ececec", 1.4));
    put(83, "mission", 3, G3, "여러 가지 모양 조각으로 큰 정육각형 덮기",
      p("다음과 같은 여러 가지 모양 조각을 사용하여 오른쪽 도형을 덮으려고 한다. 모양 조각을 가장 적게 사용하여 덮으려면 모양 조각은 몇 개 필요한가요? (단, 같은 모양 조각을 여러 번 사용할 수 있다.)") + q,
      "6개",
      p("덮을 도형은 조각 가(정육각형)의 한 변을 2배로 늘린 정육각형이므로 넓이는 가의 4배입니다. 가장 큰 조각 가를 최대한 많이 넣으면 한 꼭짓점에 3개를 모아 넣을 수 있습니다.") +
      p("가 3개를 넣으면 남는 빈틈은 마름모 모양 3곳이고, 이 곳은 각각 마 1개로 덮을 수 있습니다. 따라서 가 3개와 마 3개, 모두 6개가 필요합니다."),
      { answerVisual: ans });
  }
  {
    const k = 16, ox = 4, oy = 6, L = 4 * SQ2;
    const bx = ox + 8 * k + 50;
    const tri = mp([[0, 0], [0, L], [L, L]], k, bx + 16, 22);
    const q = sv([0, 0, 330, 140], 380, "도형 판과 만들 이등변삼각형",
      boardFrame(k, ox, oy) + drawSet(BOARD_B, k, ox, oy, 11, GRAY, 1.1) + arrowR(ox + 8 * k + 12, ox + 8 * k + 38, oy + 4 * k) +
      `<rect x="${bx}" y="4" width="${fm(L * k + 32)}" height="${fm(L * k + 36)}" rx="14" fill="none" stroke="#222" stroke-width="1.3"/>` + gp(tri, 1.5, "#fff"));
    const ans = sv([0, 0, 120, 120], 170, "마, 다, 바 세 조각으로 만든 이등변삼각형",
      drawSet([["다", [[0, 0], [0, S2], [S2, S2]]], ["마", [[0, S2], [S2, S2], [S2, 2 * S2], [0, 2 * S2]]], ["바", [[S2, S2], [S2, 2 * S2], [2 * S2, 2 * S2]]]], 18, 10, 10, 12, "#ececec", 1.4));
    put(83, "mission", 4, G3, "도형 판 3조각으로 이등변삼각형 만들기",
      p("도형 판 조각 중에서 3조각을 가지고 오른쪽 이등변삼각형을 만들어 보세요.") + q,
      "마, 다, 바 (그림 참조)",
      p("만들 삼각형은 직각이등변삼각형이고, 직각을 낀 두 변의 길이는 정사각형 조각 마의 한 변의 2배입니다.") +
      p("직각 모서리에 정사각형 마를 놓고, 마의 위쪽에 작은 직각이등변삼각형 다를, 마의 오른쪽에 작은 직각이등변삼각형 바를 붙이면 이등변삼각형이 만들어집니다."),
      { answerVisual: ans });
  }
  {
    const k = 22, tg = [[-1.366, .366], [-.866, -.5], [0, 0], [0, -1], [1, -1], [1, 0], [1.5, S3 / 2], [3.5, S3 / 2], [4, S3], [0, S3], [-.5, S3 / 2]];
    const defs5 = [["가", "hex", [1.2, 1.3]], ["나", "trap", [3.4, .85]], ["다", "tri", [5.2, .85]], ["라", "sqr", [3.1, 2.2]], ["마", "par", [4.8, 2.2]]];
    const q = sv([0, 0, 400, 100], 430, "왼쪽 모양 조각 5개와 오른쪽 모양",
      setBox(k, 4, 6, 6.3, 3.1, defs5.map(d => [d[0], d[1], d[2]]), 11) + arrowR(160, 186, 50) + gp(mp(tg, k, 262, 36), 1.5, "#fff"));
    const A = [["라", [[0, 0], [1, 0], [1, -1], [0, -1]]], ["라", [[-.5, S3 / 2], [0, 0], [-.866, -.5], [-1.366, .366]]], ["가", [[0, 0], [1, 0], [1.5, S3 / 2], [1, S3], [0, S3], [-.5, S3 / 2]]],
      ["마", [[1.5, S3 / 2], [2.5, S3 / 2], [2, S3], [1, S3]]], ["나", [[2.5, S3 / 2], [3.5, S3 / 2], [4, S3], [2, S3]]]];
    const ans = sv([0, 0, 175, 92], 260, "쓰인 조각을 나누어 나타낸 그림", drawSet(A, 30, 46, 33, 12, "#ececec", 1.3));
    put(83, "mission", 5, G3, "한 조각을 2번 사용하고 사용하지 못한 조각 찾기",
      p("다음은 왼쪽 모양 조각 5개 사용하여 오른쪽 모양을 만들었다. 이때, 어느 한 조각을 2번 사용하였고 사용하지 못한 조각이 1개 있다. 사용하지 않는 조각은 무엇인가요?") + q,
      "다",
      p("오른쪽 모양을 조각으로 나누어 보면 정사각형 모양 라가 2번, 정육각형 모양 가, 사다리꼴 모양 나, 평행사변형(마름모) 모양 마가 1번씩 쓰입니다.") +
      p("5개의 조각 가, 나, 라, 라, 마를 사용했으므로 사용하지 않은 조각은 삼각형 모양 다입니다."),
      { answerVisual: ans });
  }
  {
    const k = 17, bx = 8, by = 6;
    const board = sv([0, 0, 150, 150], 150, "번호를 붙인 도형 판 7조각", boardFrame(k, bx, by) + drawSet(BOARD_B.map(d => [NUM7[d[0]], d[1]]), k, bx, by, 13, GRAY, 1.1));
    const Hh = 4 * SQ2;
    const sail1 = [[4, 0], [-5.33 + 4, -1.93], [5.94, -5.31]], sail2 = [[6.14, -7.94], [6.14, 0], [10.07, -3.93]], sail7 = [[9.7, -5.42], [13.2, -3.48], [11.3, 0]];
    const hull = [[0, 0], [2 * Hh, 0], [2 * Hh - S2, S2], [S2, S2]];
    const hullP = [["⑥", [[0, 0], [S2, 0], [2 * S2, S2], [S2, S2]]], ["③", [[S2, 0], [2 * S2, 0], [2 * S2, S2]]], ["④", [[2 * S2, 0], [3 * S2, 0], [3 * S2, S2], [2 * S2, S2]]], ["⑤", [[3 * S2, 0], [4 * S2, 0], [3 * S2, S2]]]];
    const all = [...sail1, ...sail2, ...sail7, ...hull], k2 = 19, off = bbox(mp(all, k2, 0, 0), 8);
    const boatOutline = [gp(mp(sail1, k2, -off[0], -off[1]), 1.5, GRAY), gp(mp(sail2, k2, -off[0], -off[1]), 1.5, GRAY), gp(mp(sail7, k2, -off[0], -off[1]), 1.5, GRAY), gp(mp(hull, k2, -off[0], -off[1]), 1.5, GRAY)].join("");
    const boat = sv([0, 0, off[2], off[3]], 330, "도형 판 7조각으로 만든 배 모양", boatOutline);
    const ansBody = drawSet([["①", sail1], ["②", sail2], ["⑦", sail7], ...hullP.map(d => [d[0], d[1]])].map((d, i) => d), k2, -off[0], -off[1], 13, "#ececec", 1.4);
    const ans = sv([0, 0, off[2], off[3]], 330, "번호를 붙여 그린 배 모양", ansBody);
    put(83, "mission", 6, G3, "도형 판 7조각을 모두 사용하여 배 모양 만들고 번호 붙이기",
      p("오른쪽 도형판 7조각을 모두 사용하여 아래 그림처럼 만들어 보고 그 모양에 번호를 붙여 그려 보세요.") + board + boat,
      "그림 참조",
      p("도형 판의 7조각은 큰 직각이등변삼각형 ①, ②, 정사각형 ④, 작은 직각이등변삼각형 ③, ⑤, 평행사변형 ⑥, 중간 직각이등변삼각형 ⑦입니다.") +
      p("돛은 큰 삼각형 ①, ②와 중간 삼각형 ⑦으로 만들고, 배의 몸체는 왼쪽부터 평행사변형 ⑥, 작은 삼각형 ③, 정사각형 ④, 작은 삼각형 ⑤를 이어 붙여 만듭니다. 위 그림처럼 번호를 붙입니다."),
      { answerVisual: ans });
  }
  {
    const k = 18, bx = 52, by = 6, ex = 8;
    const base = boardFrame(k, bx, by) + drawSet(BOARD_B, k, bx, by, 12, GRAY, 1.1);
    const box = x => `<rect x="${x}" y="176" width="112" height="112" rx="12" fill="none" stroke="#222" stroke-width="1.3"/>`;
    const q = sv([0, 0, 260, 320], 300, "도형 판과 정사각형을 만들 빈 칸 두 곳", base + box(10) + box(138) + tx(66, 304, "〈3조각으로 만들기〉", 11) + tx(194, 304, "〈4조각으로 만들기〉", 11));
    const s3 = [["사", [[0, 4], [0, 0], [4, 0]]], ["바", [[4, 4], [2, 2], [4, 0]]], ["다", [[2, 2], [4, 4], [0, 4]]]];
    const s4 = [["바", [[2, 2], [4, 0], [6, 2]]], ["다", [[2, 2], [4, 4], [0, 4]]], ["라", [[6, 2], [8, 4], [4, 4], [2, 2]]], ["가", [[0, 4], [8, 4], [4, 8]]]];
    const ans = sv([0, 0, 300, 150], 340, "3조각과 4조각으로 만든 정사각형", drawSet(s3, 20, 8, 28, 12, "#ececec", 1.4) + drawSet(s4, 15.5, 140, 8, 12, "#ececec", 1.4) + tx(48, 142, "〈3조각〉", 11) + tx(202, 142, "〈4조각〉", 11));
    put(83, "mission", 7, G3, "도형 판 조각으로 3조각·4조각 정사각형 만들기",
      p("★Jump★ 다음 도형 판을 사용하여 정사각형을 만들어 보세요.") + q,
      "예: 3조각 사, 바, 다 / 4조각 가, 다, 라, 바 (그림 참조)",
      p("3조각으로 만들기: 사는 직각을 낀 두 변이 정사각형의 두 변과 같은 직각이등변삼각형이므로 정사각형의 절반입니다. 작은 삼각형 다와 바를 맞대면 사와 똑같은 삼각형이 되므로 사, 다, 바 세 조각으로 정사각형을 만들 수 있습니다.") +
      p("4조각으로 만들기: 큰 삼각형 가를 아래쪽 절반에 놓고 윗부분을 평행사변형 라와 작은 삼각형 다, 바로 채우면 정사각형이 됩니다. 이 밖에도 여러 가지 방법이 있습니다."),
      { answerVisual: ans });
  }

  // =====================================================================
  // 84쪽 (인쇄 94쪽)
  // =====================================================================
  put(84, "exploration", 4, G4, "크기가 같은 한 가지 도형으로 평면을 빈틈없이 채울 수 있는 도형",
    p("다음 중에서 크기가 같은 한 가지 도형 여러 개로 평면을 빈틈없이 채울 수 있는 도형을 모두 구하세요.") +
    `<div style="border:1px solid #222;padding:8px 14px;margin:10px auto;width:fit-content;max-width:100%;text-align:center;line-height:1.7">삼각형, 정삼각형, 직각삼각형, 이등변삼각형, 직사각형<br>평행사변형, 사각형, 정오각형, 원, 정육각형, 정칠각형</div>`,
    "삼각형, 정삼각형, 직각삼각형, 이등변삼각형, 직사각형, 평행사변형, 사각형, 정육각형",
    p("평면을 빈틈없이 채우려면 한 점에 모인 각의 합이 360°가 되어야 합니다.") +
    p("삼각형은 내각의 합이 180°인데 같은 삼각형 6개를 모으면 한 점에서 각 3종류가 두 번씩 모여 360°가 되고, 사각형은 내각의 합이 360°이므로 4개를 모으면 한 점에서 360°가 됩니다. 따라서 모든 삼각형과 사각형으로 채울 수 있습니다.") +
    p("정육각형은 한 내각이 120°이므로 3개가 모여 360°가 됩니다. 정오각형은 한 내각이 108°, 정칠각형은 약 128.6°로 360°를 나누어 떨어지게 만들 수 없고, 원은 빈틈이 생깁니다.") +
    p("채울 수 있는 도형은 삼각형, 정삼각형, 직각삼각형, 이등변삼각형, 직사각형, 평행사변형, 사각형, 정육각형입니다."));

  {
    // 마름모(한 변 2cm)와 정육각형(한 변 4cm): 길이의 비 1 : 2
    const u = 44, rhomb = [[40, 132], [40 + u, 132], [40 + u + u / 2, 132 - u * 0.866], [40 + u / 2, 132 - u * 0.866]], hx = regular([260, 98], 88, 6, 0);
    const body = pg(rhomb) + dashArc(rhomb[3], rhomb[2], 8) + tx((rhomb[3][0] + rhomb[2][0]) / 2, rhomb[3][1] - 18, "2cm", 12) + dashArc(rhomb[0], rhomb[3], 8) + tx(rhomb[0][0] - 8, rhomb[0][1] - 20, "2cm", 12) +
      `<path d="M128 100h30" stroke="#222" stroke-width="1.6"/><path d="M154 94l9 6-9 6z" fill="#222" stroke="none"/>` +
      pg(hx) + dashArc(hx[0], hx[5], -10) + tx(hx[0][0] + 18, hx[0][1] - 26, "4cm", 12);
    // 정육각형의 꼭짓점 순서: 0=오른쪽, 5=오른쪽 위 → 오른쪽 위 변에 4cm
    put(84, "example", "4-1", G4, "한 변이 2cm인 마름모로 한 변이 4cm인 정육각형 덮기",
      p("다음 왼쪽 마름모로 오른쪽 정육각형을 모두 덮으려면 몇 개의 마름모가 필요한가요?") + sv([0, 0, 390, 200], 380, "마름모와 정육각형", body),
      "12개",
      p("풀이 기준: 마름모의 한 각을 60°(그림의 모양)로 봅니다. 한 변이 2cm인 마름모는 한 변이 2cm인 정삼각형 2개로 나뉩니다.") +
      p("한 변이 4cm인 정육각형은 한 변이 4cm인 정삼각형 6개로 나뉘고, 한 변이 4cm인 정삼각형은 한 변이 2cm인 정삼각형 4개로 나뉩니다. 정육각형은 한 변이 2cm인 정삼각형 6 × 4 = 24(개)로 채워집니다.") +
      p("마름모 1개가 정삼각형 2개이므로 필요한 마름모는 24 ÷ 2 = 12(개)입니다."));
  }

  link(84, "example", "4-2", G4, "직각삼각형 색종이 180장으로 직사각형을 덮을 때 높이 구하기", "4-2s-u6-t24");
  link(84, "example", "4-3", G4, "세 가지 정사각형으로 직사각형을 덮는 최소 조각 수", "4-2s-u6-t26");

  {
    const u = 22, sq = (x, y) => `<rect x="${x}" y="${y}" width="${u}" height="${u}" stroke="#222" stroke-width="1.2"/>`;
    const piece = pg([[0, 0], [u, 0], [u, u / 2], [u / 2, u / 2], [u / 2, u], [0, u]]); // 2cm 정사각형에서 모서리 1cm 정사각형 하나를 뺀 모양
    const small = `<g transform="translate(12 22) scale(1)">${pg([[0, 0], [24, 0], [24, 12], [12, 12], [12, 24], [0, 24]])}</g>` + tx(8, 34, "2cm", 11) + tx(34, 10, "1cm", 10) + tx(40, 22, "1cm", 10);
    const outer = 96, hole = 48, b = 24, ox = 120, oy = 16;
    const frame = `<path d="M${ox} ${oy}h${outer}v${outer}h${-outer}z M${ox + b} ${oy + b}v${hole}h${hole}v${-hole}z" fill="#ddd" stroke="#222" stroke-width="1.2" fill-rule="evenodd"/>`;
    const body = `<path d="M18 30h24v12h-12v12h-12z" fill="#ddd" stroke="#222" stroke-width="1.2"/>` +
      tx(10, 42, "2cm", 11) + tx(30, 22, "1cm", 11) + tx(52, 36, "1cm", 11) + tx(30, 68, "2cm", 11) +
      `<path d="M66 48h18" stroke="#222" stroke-width="1.2"/><path d="M80 43l6 5-6 5" stroke="#222" stroke-width="1.2" fill="none"/>` + frame +
      tx(ox + outer / 2, oy + 12, "2cm", 11) + tx(ox + outer / 2, oy + b + 12, "4cm", 11) + tx(ox - 12, oy + outer / 2, "2cm", 11) + tx(ox + b + 14, oy + outer / 2, "4cm", 11) +
      tx(ox + outer + 14, oy + outer / 2, "2cm", 11) + tx(ox + outer / 2, oy + outer - 12, "2cm", 11);
    put(84, "example", "4-4", G4, "ㄴ자 모양 조각으로 테두리 모양 덮는 데 필요한 개수",
      p("다음 왼쪽 모양 몇 개를 사용하면 오른쪽 도형을 빈틈없이 덮을 수 있나요?") + sv([0, 0, 250, 124], 300, "ㄴ자 모양 조각과 덮을 테두리 도형", body),
      "16개",
      p("조각은 한 변이 2cm인 정사각형에서 한 변이 1cm인 정사각형을 뺀 모양이므로 넓이가 2 × 2 − 1 × 1 = 3(cm²)입니다.") +
      p("덮을 도형은 가로·세로 2 + 4 + 2 = 8(cm)인 정사각형에서 한 변이 4cm인 정사각형을 뺀 것이므로 넓이가 8 × 8 − 4 × 4 = 48(cm²)입니다.") +
      p("필요한 조각은 48 ÷ 3 = 16(개)입니다."));
  }

  // =====================================================================
  // 85쪽 (인쇄 95쪽) Mission
  // =====================================================================
  {
    const t = [[20, 20], [20, 100], [100, 100]];
    const body = pg(t) + rightMark([20, 100], 90, 0, 8) + dashArc([20, 20], [20, 100], -10) + tx(-6, 60, "8cm", 13) + dashArc([20, 100], [100, 100], -10) + tx(60, 124, "8cm", 13);
    put(85, "mission", 1, G4, "직각삼각형 타일로 직사각형 바닥을 덮는 데 필요한 타일의 수",
      p("오른쪽 직각삼각형 모양의 타일을 겹치지 않게 이어 붙여서 가로가 120cm, 세로가 80cm인 직사각형 모양의 현관 바닥을 빈틈없이 덮으려고 한다. 필요한 타일은 모두 몇 장인가요?") + sv([-28, 8, 144, 130], 160, "직각삼각형 타일", body),
      "300장",
      p("타일 한 장의 넓이는 8 × 8 ÷ 2 = 32(cm²)입니다.") + p("현관 바닥의 넓이는 120 × 80 = 9600(cm²)입니다.") + p("필요한 타일은 9600 ÷ 32 = 300(장)입니다."));
  }

  {
    const tp = [[30, 14], [58, 42], [58, 70], [30, 70]];
    const body = pg(tp) + tx(14, 42, "2cm", 11) + tx(74, 56, "1cm", 11) + tx(44, 84, "1cm", 11) +
      `<path d="M92 46h18" stroke="#222" stroke-width="1.2"/><path d="M106 41l6 5-6 5" stroke="#222" stroke-width="1.2" fill="none"/>` +
      `<rect x="126" y="6" width="120" height="120" stroke="#222" stroke-width="1.4"/>` + tx(186, 140, "6cm", 12) + tx(260, 66, "6cm", 12);
    put(85, "mission", 2, G4, "사다리꼴 모양의 색종이로 정사각형을 덮는 데 필요한 색종이의 수",
      p("다음 왼쪽 사다리꼴 모양의 색종이로 오른쪽 정사각형을 덮으려고 한다. 색종이는 모두 몇 장이 필요한가요?") + sv([0, 0, 280, 150], 290, "사다리꼴 색종이와 정사각형", body),
      "24장",
      p("사다리꼴 색종이의 넓이는 (2 + 1) × 1 ÷ 2 = 1.5(cm²)입니다.") + p("정사각형의 넓이는 6 × 6 = 36(cm²)입니다.") + p("필요한 색종이는 36 ÷ 1.5 = 24(장)입니다."));
  }

  {
    const tri = [[10, 56], [70, 56], [40, 14]];
    const body = pg(tri) + ln([40, 14], [40, 56], 1) + rightMark([40, 56], 90, 0, 5) + tx(40, 6, "1.5cm", 11) + tx(40, 72, "3cm", 11) +
      `<path d="M84 40h16" stroke="#222" stroke-width="1.2"/><path d="M96 35l6 5-6 5" stroke="#222" stroke-width="1.2" fill="none"/>` +
      `<rect x="122" y="10" width="120" height="80" stroke="#222" stroke-width="1.4"/>` + tx(182, 104, "9cm", 12) + tx(258, 50, "6cm", 12);
    put(85, "mission", 3, G4, "이등변삼각형 모양으로 직사각형을 덮는 데 필요한 장수",
      p("밑변이 3cm이고 높이가 1.5cm인 이등변삼각형 모양으로 오른쪽 직사각형을 덮으려면 이등변삼각형 모양은 모두 몇 장 필요한가요?") + sv([0, 0, 280, 118], 300, "이등변삼각형과 직사각형", body),
      "24장",
      p("이등변삼각형 한 장의 넓이는 3 × 1.5 ÷ 2 = 2.25(cm²)입니다.") + p("직사각형의 넓이는 9 × 6 = 54(cm²)입니다.") + p("필요한 이등변삼각형은 54 ÷ 2.25 = 24(장)입니다."));
  }

  {
    const a = 40, dirs = [-30, -90, -150, 150, 90, 30], len = [2, 1, 2, 2, 1, 2];
    // 한 내각 120°, 긴 변이 짧은 변의 2배인 육각형: 위 꼭짓점에서 시계 방향으로 변의 길이 2, 1, 2, 2, 1, 2
    let cur = [250, 14];
    const hxp = [cur];
    for (let i = 0; i < 5; i += 1) { cur = pol(cur, len[i] * a, dirs[i]); hxp.push(cur); }
    const hxs = onEdge(hxp[4], hxp[5], 3, -1);
    const tri = [[30, 104], [70, 104], [50, 104 - a * 0.866]];
    const body = pg(tri) + `<path d="M104 84h24" stroke="#222" stroke-width="1.4"/><path d="M124 79l8 5-8 5z" fill="#222" stroke="none"/>` + pg(hxp) + `<polygon points="${P(hxs)}" fill="#bbb" stroke="#222" stroke-width="1.2"/>`;
    put(85, "mission", 4, G4, "정삼각형 모양 조각으로 한 내각이 120°인 육각형 덮기",
      p("다음 오른쪽 도형은 한 내각의 크기가 120°이며 긴 변의 길이가 짧은 변의 길이의 2배인 육각형이다. 왼쪽 정삼각형 모양 조각을 사용하여 오른쪽 육각형을 덮으려면 몇 개의 모양 조각이 필요한가요?") + sv(bbox([...tri, ...hxp], 10), 330, "정삼각형 조각과 육각형", body),
      "16개",
      p("정삼각형 조각의 한 변은 육각형의 짧은 변의 길이와 같습니다(그림). 이 길이를 1로 봅니다. 육각형의 변의 길이는 차례로 2, 1, 2, 2, 1, 2입니다.") +
      p("서로 떨어져 있는 세 변을 길게 늘이면 한 변이 2 + 1 + 2 = 5인 큰 정삼각형이 만들어지고, 여기서 한 변이 2, 2, 1인 정삼각형 3개가 잘려 나간 모양이 육각형입니다.") +
      p("작은 정삼각형 조각으로 세면 큰 정삼각형은 5 × 5 = 25(개), 잘려 나간 부분은 4 + 4 + 1 = 9(개)이므로 육각형을 덮는 조각은 25 − 9 = 16(개)입니다."));
  }

  {
    const k = 9, TL = [150, 22], TR = [150 + k * 9, 22], BR = pol(TR, k * 9, 240), BL = pol(BR, k * 9, 180);
    // 타일: 직각이 오른쪽 아래, 위쪽 각 60°, 빗변 3cm
    const hyp = 54, TP = [26, 28], TB = [26, 28 + hyp * Math.cos(rad(60))], TL2 = [26 - hyp * Math.sin(rad(60)), TB[1]];
    const body = pg([TL, TR, BR, BL]) + dashArc(TL, TR, 5) + tx((TL[0] + TR[0]) / 2, 8, "9cm", 12) + dashArc(TR, BR, -6) + tx(TR[0] + 8, (TR[1] + BR[1]) / 2 + 8, "9cm", 12) +
      angleMark({ v: TR, from: 180, to: 240, label: "60°", font: 11, r: 16 }) +
      pg([TP, TB, TL2]) + rightMark(TB, 90, 180, 6) + dashArc(TL2, TP, 6) + tx(TL2[0] + 12, TP[1] - 12, "3cm", 11) +
      angleMark({ v: TP, from: 240, to: 270, label: "60°", font: 10, r: 13, labelAt: [TP[0] + 4, TP[1] + 46], leader: true }) +
      `<path d="M72 56h18" stroke="#222" stroke-width="1.2"/><path d="M86 51l6 5-6 5" stroke="#222" stroke-width="1.2" fill="none"/>`;
    put(85, "mission", 5, G4, "직각삼각형 모양으로 평행사변형을 덮는 데 필요한 개수",
      p("다음에서 도형을 덮는 데 필요한 왼쪽 모양은 모두 몇 개인가요?") + sv([-28, -6, 300, 150], 310, "직각삼각형 조각과 평행사변형", body),
      "36개",
      p("조각은 한 각이 60°인 직각삼각형(빗변 3cm)이므로 정삼각형을 반으로 자른 모양입니다. 빗변 3cm인 정삼각형 한 개는 조각 2개로 이루어집니다.") +
      p("평행사변형은 각이 60°이고 이웃한 두 변이 9cm, 9cm이므로 한 변이 9cm인 정삼각형 2개로 이루어집니다.") +
      p("한 변 9cm인 정삼각형은 한 변 3cm인 정삼각형 9개이므로 평행사변형은 정삼각형 18개, 조각은 18 × 2 = 36(개)입니다."));
  }

  put(85, "mission", 6, G4, "작은 정삼각형 25장으로 큰 정삼각형 덮기",
    p("작은 정삼각형 모양의 색종이 25장을 사용하여 한 변의 길이가 10cm인 정삼각형을 겹치지 않게 빈틈없이 덮었다. 작은 정삼각형의 한 변의 길이는 몇 cm인가요?"),
    "2cm",
    p("큰 정삼각형을 한 변이 같은 작은 정삼각형으로 채울 때, 한 변에 놓이는 작은 정삼각형의 수를 □라 하면 전체 장수는 □ × □입니다.") +
    p("□ × □ = 25이므로 □ = 5입니다. 한 변 10cm에 작은 정삼각형 5개가 놓이므로 작은 정삼각형의 한 변은 10 ÷ 5 = 2(cm)입니다."));

  link(85, "mission", 7, G4, "30° 직각삼각형으로 정삼각형 덮기", "4-2s-u6-t29");

  {
    const c = 20, L = [[0, 0], [20, 0], [20, 20], [40, 20], [40, 40], [0, 40]];
    const mp = L.map(q => [q[0] * 1 + 10, q[1] * 1 + 20]);
    const body = `<path d="M10 20h20v20h20v20h-40z" fill="#bbb" stroke="#222" stroke-width="1.4"/>` +
      tx(20, 12, "2cm", 11) + tx(46, 30, "2cm", 11) + tx(64, 51, "2cm", 11) + tx(30, 72, "4cm", 11) + tx(-6, 42, "4cm", 11) +
      `<path d="M84 40h18" stroke="#222" stroke-width="1.2"/><path d="M98 35l6 5-6 5" stroke="#222" stroke-width="1.2" fill="none"/>` +
      `<rect x="114" y="0" width="110" height="110" rx="6" stroke="#222" stroke-width="1.2"/>`;
    put(85, "mission", 8, G4, "ㄴ자 모양 조각으로 가장 작은 정사각형을 만들 때 네 변의 길이의 합",
      p("다음 모양 조각을 겹치지 않게 여러 개 사용하여 가장 작은 정사각형을 만들어 보고 만든 정사각형의 네 변의 길이의 합을 구하세요.") + sv([-26, 0, 254, 114], 330, "ㄴ자 모양 조각과 정사각형을 그릴 칸", body),
      "48cm",
      p("풀이 기준: 조각은 돌리거나 뒤집어 놓을 수 있습니다. 조각은 한 변이 2cm인 정사각형 3개를 ㄴ자로 붙인 모양이고 넓이는 12cm²입니다.") +
      p("만든 정사각형의 넓이는 12의 배수이므로 한 변이 6cm인 정사각형(넓이 36cm², 조각 3개)을 먼저 생각합니다. 그런데 이 정사각형의 네 모서리 칸(2cm × 2cm)은 서로 다른 조각이 하나씩 덮어야 하는데 조각은 3개뿐이어서 만들 수 없습니다.") +
      p("그다음으로 작은 정사각형은 넓이가 144cm²인 한 변 12cm의 정사각형(조각 12개)이며, 조각 2개를 붙이면 4cm × 6cm인 직사각형이 되고, 이 직사각형 6개로 12cm × 12cm 정사각형을 채울 수 있습니다. 따라서 네 변의 길이의 합은 12 × 4 = 48(cm)입니다."));
  }

})(typeof window !== "undefined" ? window : globalThis);
