// 2026-12-21: 일품 6-2 · 3단원 공간과 입체 — 본책 PDF 36~40쪽(인쇄 39~43쪽): Mission(개념탐구 4)·개념탐구 5·6·예제·Mission.
// 틀은 source-6-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM62 에 항목을 넣는다).
// 키: 6-2i-u3-p{교재 PDF 쪽}-{exploration|example|mission}-{번호}. 인쇄 쪽 = PDF 쪽 + 3.
// 출판사 답지가 없어 답·풀이는 직접 풀고, 다른 방법(프로그램으로 모든 경우 세기·넓이 공식 대조)으로 한 번 더 확인했다.
(function () {
  "use strict";
  const R = window.HSE_ILPUM62 = window.HSE_ILPUM62 || {};

  // ---------- 마크업 도우미 ----------
  const INK = "#222";
  const fmt = v => String(Math.round(v * 10) / 10);
  const p = s => `<p>${s}</p>`;
  const svgWrap = (w, h, body, label, max) => `<svg viewBox="0 0 ${fmt(w)} ${fmt(h)}" style="width:100%;max-width:${max || Math.round(w * 1.15)}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const tx = (x, y, s, fs = 11, anchor = "middle") => `<text x="${fmt(x)}" y="${fmt(y + fs * 0.36)}" text-anchor="${anchor}" font-size="${fs}" font-weight="400" fill="#111" stroke="none">${s}</text>`;
  // 한 줄에 그림 여러 개
  const row = (parts, gap = 14) => `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:${gap}px;margin:8px 0">${parts.join("")}</div>`;
  const cap = (html, s) => `<figure style="margin:0;text-align:center">${html}<figcaption style="font-size:13px;margin-top:2px">${s}</figcaption></figure>`;
  const eq = s => `<span class="math-inline-expression">${s}</span>`;

  // ---------- 쌓기나무 높이표 ----------
  // H[행][열] : 행은 뒷줄부터 앞줄 순서, 열은 왼쪽부터. 값은 쌓은 개수(0 = 없음). 위에서 본 그림의 수 표와 같은 모양.
  const rowsOf = H => H.length, colsOf = H => Math.max(...H.map(r => r.length));
  const hAt = (H, r, c) => (H[r] && H[r][c]) || 0;
  const total = H => H.reduce((s, r) => s + r.reduce((a, b) => a + (b || 0), 0), 0);
  const maxH = H => Math.max(...H.flat().map(v => v || 0));
  const topCells = H => { const s = []; H.forEach((r, i) => r.forEach((v, j) => { if (v > 0) s.push([j, i]); })); return s; };
  const frontView = H => Array.from({ length: colsOf(H) }, (_, c) => Math.max(0, ...H.map((r, i) => hAt(H, i, c))));
  const sideView = H => Array.from({ length: rowsOf(H) }, (_, k) => Math.max(0, ...H[rowsOf(H) - 1 - k].map(v => v || 0))); // 오른쪽 옆에서 볼 때 왼쪽이 앞줄

  // ---------- 칸 그림(위·앞·옆에서 본 모양) ----------
  const FILL = "#6e6e6e";
  // cols×rows 칸. filled: [[열,행(위에서부터 0)],…]. dashed: 빈 칸 점선. opts.cell, opts.label
  const gridSvg = (cols, rows, filled, o = {}) => {
    const c = o.cell || 20, pad = 3, w = cols * c + pad * 2, h = rows * c + pad * 2 + (o.label ? 16 : 0);
    const set = new Set((filled || []).map(a => a.join(",")));
    let body = "";
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) if (set.has(k + "," + r)) body += `<rect x="${pad + k * c}" y="${pad + r * c}" width="${c}" height="${c}" fill="${FILL}" stroke="${INK}" stroke-width="1"/>`;
    const dash = o.solid ? "" : ` stroke-dasharray="3 2.4"`;
    for (let k = 0; k <= cols; k++) body += `<path d="M${pad + k * c} ${pad}V${pad + rows * c}" stroke="${INK}" stroke-width="${k === 0 || k === cols ? 1.2 : 0.8}"${k === 0 || k === cols ? "" : dash}/>`;
    for (let r = 0; r <= rows; r++) body += `<path d="M${pad} ${pad + r * c}H${pad + cols * c}" stroke="${INK}" stroke-width="${r === 0 || r === rows ? 1.2 : 0.8}"${r === 0 || r === rows ? "" : dash}/>`;
    if (o.label) body += tx(w / 2, pad * 2 + rows * c + 7, o.label, 12);
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="display:block;overflow:visible" role="img" aria-label="${o.aria || o.label || "칸 그림"}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round">${body}</svg>`;
  };
  // 위에서 본 모양(높이표에서 칸 채우기). 행은 뒷줄이 위
  const topGrid = (H, o = {}) => gridSvg(o.cols || colsOf(H), o.rows || rowsOf(H), topCells(H).map(([x, y]) => [x + (o.dx || 0), y + (o.dy || 0)]), o);
  // 앞(또는 옆)에서 본 모양: 값 목록 → 아래에서부터 쌓인 칸
  const heightGrid = (vals, o = {}) => {
    const rows = o.rows || Math.max(...vals), cols = o.cols || vals.length, f = [];
    vals.forEach((v, k) => { for (let z = 0; z < v; z++) f.push([k + (o.dx || 0), rows - 1 - z]); });
    return gridSvg(cols, rows, f, o);
  };

  // ---------- 쌓기나무 입체 그림(등각) ----------
  // 보이는 면: 위(흰색) · 앞(연한 회색, 왼쪽 아래를 향함) · 오른쪽 옆(진한 회색, 오른쪽 아래를 향함). 뒤·왼쪽·아래는 보이지 않는다.
  const FACE = { top: "#ffffff", front: "#e4e4e4", right: "#b0b0b0" };
  const EX = [0.866, 0.5], ED = [0.866, -0.5]; // x(오른쪽) 방향, 깊이(뒤쪽) 방향 한 칸의 화면 이동
  // cells: [[x, d, z]] (d: 0 = 맨 앞줄, z: 0 = 바닥층). 반환: {body, minX, minY, maxX, maxY} (단위 길이 1)
  const isoParts = (cells, o = {}) => {
    const key = c => c.join(","), occ = new Set(cells.map(key)), U = o.U || 22;
    const pr = o.proj, P = pr ? (x, d, z) => [pr.O[0] + x * pr.ex[0] + d * pr.ed[0] - z * pr.ez[0], pr.O[1] + x * pr.ex[1] + d * pr.ed[1] - z * pr.ez[1]] : (x, d, z) => [(x * EX[0] + d * ED[0]) * U, (x * EX[1] + d * ED[1] - z) * U];
    const order = [...cells].sort((a, b) => (a[0] - a[1] + a[2]) - (b[0] - b[1] + b[2]) || a[2] - b[2]);
    let body = "", minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
    const poly = (pts, fill, dash) => { pts.forEach(q => { minX = Math.min(minX, q[0]); maxX = Math.max(maxX, q[0]); minY = Math.min(minY, q[1]); maxY = Math.max(maxY, q[1]); }); return `<path d="M${pts.map(q => fmt(q[0]) + " " + fmt(q[1])).join("L")}Z" fill="${fill}" stroke="${INK}" stroke-width="${o.w || 1}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`; };
    for (const [x, d, z] of order) {
      const f = o.faces ? o.faces(x, d, z) : { top: true, front: true, right: true };
      {
        if (f.front !== false) body += poly([P(x, d, z), P(x + 1, d, z), P(x + 1, d, z + 1), P(x, d, z + 1)], (o.fill && o.fill(x, d, z, "front")) || FACE.front);
        if (f.right !== false) body += poly([P(x + 1, d, z), P(x + 1, d + 1, z), P(x + 1, d + 1, z + 1), P(x + 1, d, z + 1)], (o.fill && o.fill(x, d, z, "right")) || FACE.right);
        if (f.top !== false) body += poly([P(x, d, z + 1), P(x + 1, d, z + 1), P(x + 1, d + 1, z + 1), P(x, d + 1, z + 1)], (o.fill && o.fill(x, d, z, "top")) || FACE.top);
      }
    }
    return { body, minX, minY, maxX, maxY, P, U };
  };
  const cellsOf = H => { const n = rowsOf(H), s = []; H.forEach((r, i) => r.forEach((v, j) => { for (let z = 0; z < (v || 0); z++) s.push([j, n - 1 - i, z]); })); return s; };
  // 높이표 → 입체 그림. o.marks: [{x,d,z,text}] 면에 쓰는 표시는 쓰지 않음. o.extra(parts) → 덧그리는 SVG 조각. o.pad
  const isoFig = (H, o = {}) => {
    const cells = o.cells || cellsOf(H), g = isoParts(cells, o), pad = o.pad || 6;
    const extra = o.extra ? o.extra(g) : { body: "", box: [g.minX, g.minY, g.maxX, g.maxY] };
    const [x0, y0, x1, y1] = extra.box, vx = x0 - pad, vy = y0 - pad, vw = x1 - x0 + pad * 2, vh = y1 - y0 + pad * 2;
    return `<svg viewBox="${fmt(vx)} ${fmt(vy)} ${fmt(vw)} ${fmt(vh)}" style="width:100%;max-width:${o.max || Math.round(vw * 1.2)}px;height:auto;display:block;margin:6px auto;font-family:inherit" role="img" aria-label="${o.aria || "쌓기나무로 쌓은 모양"}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${g.body}${extra.body}</svg>`;
  };

  // ---------- 그 밖의 부품 ----------
  const badge = t => `<span style="display:inline-block;min-width:22px;height:22px;line-height:22px;border-radius:11px;background:#333;color:#fff;font-size:13px;text-align:center;padding:0 3px;margin:0 3px">${t}</span>`;
  // 위·앞·옆 모양 그림을 가로로: [{html, label}] (label 은 동그라미 이름표)
  const viewsRow = (items, o = {}) => row(items.map(it => `<div style="text-align:center">${it.label ? `<div style="margin-bottom:3px">${badge(it.label)}</div>` : ""}${it.html}${it.after ? `<div style="margin-top:3px">${it.after}</div>` : ""}</div>`), o.gap || 18);
  // 숫자가 적힌 칸 그림(위에서 본 그림에 쌓은 개수). T: 행은 뒷줄부터, null 은 칸 없음. arrows: [{side:"right"|"bottom", text, row}]
  const numTable = (T, o = {}) => {
    const c = o.cell || 26, cols = Math.max(...T.map(r => r.length)), rows = T.length, padL = 4, padT = 4, extraR = o.right ? 44 : 0, extraB = o.bottom ? 40 : 0;
    const w = cols * c + padL * 2 + extraR, h = rows * c + padT * 2 + extraB;
    let body = "";
    T.forEach((r, i) => r.forEach((v, j) => { if (v === null || v === undefined || v === "") return; body += `<rect x="${padL + j * c}" y="${padT + i * c}" width="${c}" height="${c}" fill="#fff" stroke="${INK}" stroke-width="1.2"/>` + tx(padL + j * c + c / 2, padT + i * c + c / 2, v, o.font || 14); }));
    // 속이 빈 화살표
    const arrow = (x, y, dir) => { const pts = dir === "left" ? [[x + 14, y - 5], [x + 5, y - 5], [x + 5, y - 9], [x - 4, y], [x + 5, y + 9], [x + 5, y + 5], [x + 14, y + 5]] : [[x - 5, y + 14], [x - 5, y + 5], [x - 9, y + 5], [x, y - 4], [x + 9, y + 5], [x + 5, y + 5], [x + 5, y + 14]]; return `<path d="M${pts.map(q => fmt(q[0]) + " " + fmt(q[1])).join("L")}Z" fill="#fff" stroke="${INK}" stroke-width="1"/>`; };
    if (o.right) body += arrow(padL + cols * c + 8, padT + (o.right.row + 0.5) * c, "left") + tx(padL + cols * c + 36, padT + (o.right.row + 0.5) * c, o.right.text, 13);
    if (o.bottom) body += arrow(padL + (o.bottom.col + 0.5) * c, padT + rows * c + 8, "up") + tx(padL + (o.bottom.col + 0.5) * c, padT + rows * c + 31, o.bottom.text, 13);
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="display:block;overflow:visible" role="img" aria-label="${o.aria || "위에서 본 모양에 쌓은 개수를 쓴 그림"}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round">${body}</svg>`;
  };
  // 점 격자(입체도형을 그리는 칸) — 등각 점 종이. U=17.32 에서 쌓기나무 모서리가 점에 닿는다.
  const DOT = { sx: 15, sy: 15 / Math.sqrt(3), m: 16 };
  const dotPaper = (W = 332, Hh = 176, inner = "") => {
    let dots = "";
    for (let r = 0; DOT.m + r * DOT.sy <= Hh - DOT.m; r++) for (let x = DOT.m + (r % 2) * DOT.sx; x <= W - DOT.m; x += 2 * DOT.sx) dots += `<circle cx="${fmt(x)}" cy="${fmt(DOT.m + r * DOT.sy)}" r="1.1" fill="#222" stroke="none"/>`;
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}" height="${Hh}" style="display:block;margin:6px auto;max-width:100%;height:auto" role="img" aria-label="입체도형을 그리는 빈 점 격자" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="1" width="${W - 2}" height="${Hh - 2}" rx="5" stroke-width="1.2"/>${dots}${inner}</svg>`;
  };
  // 점 격자 위에 높이표 모양을 그린 정답 그림. ox, oy: 격자점 번호(열 k, 행 r — r 은 짝수)
  const dotFigure = (H, ox = 5, oy = 12, o = {}) => {
    const U = 2 * DOT.sy, O = [DOT.m + 30 * ox, DOT.m + DOT.sy * oy];
    const g = isoParts(o.cells || cellsOf(H), { U, w: 1.1, proj: { O, ex: [DOT.sx, DOT.sy], ed: [DOT.sx, -DOT.sy], ez: [0, U] } });
    const nx = colsOf(H), nd = rowsOf(H), lab = o.labels === false ? "" : tx(O[0] - 8, O[1] + DOT.sy * (nx) + 8, "앞", 12) + tx(O[0] + 15 * (nx + nd) + 8, O[1] + DOT.sy * (nx - nd) + 8, "옆", 12);
    return dotPaper(o.W || 332, o.Hh || 176, g.body + lab + (o.extra || ""));
  };

  // ================= PDF 36~40쪽 (인쇄 39~43쪽) =================
  const meta = (pdf, section, label, group, name) => ({ unit: 3, pdfPage: pdf, printedPage: pdf + 3, label, section, group, name });
  const G4 = "개념탐구 4 여러 가지 문제", G5 = "개념탐구 5 색칠된 면의 개수 ①", G6 = "개념탐구 6 색칠된 면의 개수 ②";
  const held = (m, text, why) => ({ ...m, prompt: p(text), answer: "", solution: "", hold: true, holdReason: why });

  // 면의 수별 개수 표(0~5). vals 가 없으면 빈 표
  const faceTable = (vals, o = {}) => {
    const th = `style="border:1.2px solid #222;padding:4px 0;width:38px;text-align:center;font-weight:400"`;
    const td = `style="border:1.2px solid #222;padding:4px 0;width:38px;height:28px;text-align:center"`;
    return `<table style="border-collapse:collapse;margin:8px auto;font-size:15px"><tr>${[0, 1, 2, 3, 4, 5].map(n => `<th ${th}>${n}</th>`).join("")}</tr><tr>${[0, 1, 2, 3, 4, 5].map(n => `<td ${td}>${vals ? vals[n] : ""}</td>`).join("")}</tr></table>`;
  };
  const tableAns = v => `0면 ${v[0]}개, 1면 ${v[1]}개, 2면 ${v[2]}개, 3면 ${v[3]}개, 4면 ${v[4]}개, 5면 ${v[5]}개`;
  const sumCheck = (v, n) => `${v.filter(x => x > 0).join("+")}=${n}`;

  // 칠해진 면의 수별 개수(바닥 면 포함). H: 행 배열(0 = 쌓기나무 없음)
  const gridH = rows => { const m = {}; rows.forEach((r, i) => r.forEach((v, j) => { if (v) m[i + "," + j] = v; })); return m; };
  const paintCount = rows => {
    const m = gridH(rows), cnt = [0, 0, 0, 0, 0, 0, 0]; let tot = 0;
    rows.forEach((r, i) => r.forEach((h, j) => { for (let z = 0; z < h; z++) { let f = (z === h - 1 ? 1 : 0) + (z === 0 ? 1 : 0); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { if ((m[(i + a) + "," + (j + b)] || 0) <= z) f++; }); cnt[f]++; tot += f; } }));
    return { cnt: cnt.slice(0, 6), tot };
  };

  // ---------- 비스듬히 그린 정육면체(원본 36쪽 ⑥, ⑦) ----------
  // 앞면 4×4, 윗면·오른쪽 옆면은 뒤쪽 위로 비스듬히. dark: {front:[[열,행]], top:[[열,앞에서부터 줄]], right:[[앞에서부터 칸,행]]}
  const obliqueCube = (o = {}) => {
    const n = 4, w = 34, h = 32, dx = 17, dy = -16, x0 = 22, y0 = 22 + n * 16, DK = "#4a4a4a";
    let b = "";
    const quad = (pts, fill) => `<path d="M${pts.map(q => fmt(q[0]) + " " + fmt(q[1])).join("L")}Z" fill="${fill}" stroke="${INK}" stroke-width="1"/>`;
    const dk = (set, c, r) => set && set.some(a => a[0] === c && a[1] === r);
    for (let c = 0; c < n; c++) for (let r = 0; r < n; r++) b += quad([[x0 + c * w, y0 + r * h], [x0 + (c + 1) * w, y0 + r * h], [x0 + (c + 1) * w, y0 + (r + 1) * h], [x0 + c * w, y0 + (r + 1) * h]], dk(o.front, c, r) ? DK : "#fff");
    for (let d = 0; d < n; d++) for (let c = 0; c < n; c++) { const X = x0 + c * w + d * dx, Y = y0 + d * dy; b += quad([[X, Y], [X + w, Y], [X + w + dx, Y + dy], [X + dx, Y + dy]], dk(o.top, c, d) ? DK : "#fff"); }
    for (let k = 0; k < n; k++) for (let r = 0; r < n; r++) { const X = x0 + n * w + k * dx, Y = y0 + r * h + k * dy; b += quad([[X, Y], [X + dx, Y + dy], [X + dx, Y + dy + h], [X, Y + h]], dk(o.right, k, r) ? DK : "#fff"); }
    b += `<path d="M${x0} ${y0}H${x0 + n * w}V${y0 + n * h}H${x0}Z" stroke-width="1.8"/><path d="M${x0} ${y0}L${x0 + dx * n} ${y0 + dy * n}H${x0 + n * w + dx * n}L${x0 + n * w} ${y0}M${x0 + n * w + dx * n} ${y0 + dy * n}V${y0 + n * h + dy * n}L${x0 + n * w} ${y0 + n * h}" stroke-width="1.8"/>`;
    let extra = "";
    if (o.pts) {
      const P = { ㄱ: [x0, y0], ㄴ: [x0 + n * w + n * dx, y0 + n * dy], ㄷ: [x0 + n * w, y0 + n * h] };
      extra += `<path d="M${P.ㄱ.join(" ")}L${P.ㄷ.join(" ")}L${P.ㄴ.join(" ")}Z" stroke-width="2"/>`;
      [["ㄱ", -12, -2], ["ㄴ", 12, -2], ["ㄷ", 4, 14]].forEach(([t, ox, oy]) => { const q = P[t]; extra += `<circle cx="${q[0]}" cy="${q[1]}" r="3" fill="#111"/>` + tx(q[0] + ox, q[1] + oy, t, 14); });
    }
    const W = x0 + n * w + n * dx + 26, H = y0 + n * h + 26;
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${Math.round(W * 1.25)}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${o.aria || "작은 정육면체 64개로 쌓은 정육면체"}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${b}${extra}</svg>`;
  };

  // 평면 ㄱ,ㄴ,ㄷ 이 지나는 칸 세기(검산용으로 쓰던 계산을 그대로 두어 정답 그림을 만든다)
  const cutCells = (dims, A, B, C) => {
    const u = [0, 1, 2].map(i => B[i] - A[i]), v = [0, 1, 2].map(i => C[i] - A[i]);
    const nn = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const f = q => nn[0] * (q[0] - A[0]) + nn[1] * (q[1] - A[1]) + nn[2] * (q[2] - A[2]);
    const out = [];
    for (let i = 0; i < dims[0]; i++) for (let j = 0; j < dims[1]; j++) for (let k = 0; k < dims[2]; k++) {
      const vals = []; for (let a = 0; a < 2; a++) for (let b2 = 0; b2 < 2; b2++) for (let c = 0; c < 2; c++) vals.push(f([i + a, j + b2, k + c]));
      if (Math.min(...vals) < 0 && Math.max(...vals) > 0) out.push([i, j, k]);
    }
    return out;
  };

  // ================= PDF 36쪽 (인쇄 39쪽) · Mission ① ~ ⑧ =================
  {
    const T = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [1, 1, 0]];
    R["6-2i-u3-p36-mission-1"] = {
      ...meta(36, "mission", "Mission 1", G4, "ㅗ 모양 쌓기나무에 1개를 더 쌓은 모양의 수"),
      similarOf: "6-2s-u3-t42",
      prompt: p("다음 모양에 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가요? (단, 뒤집을 수는 없고, 돌려서 모양이 같으면 한 가지로 셉니다.)") + isoFig(null, { cells: T, U: 30, max: 190, aria: "쌓기나무 4개로 만든 모양" }),
      answer: "12가지",
      solution: p(`풀이 기준: 그림은 쌓기나무 4개로 만든 모양이고, 바닥에 놓은 채 돌리는 것만 같은 모양으로 봅니다. 쌓기나무를 하나 더 놓을 수 있는 자리는 바닥 옆 자리와 쌓기나무 위 자리입니다.`)
        + p(`바닥 옆에 붙이는 자리는 한 줄의 양 끝 2곳, 한 줄의 앞쪽 3곳, 튀어나온 칸 양옆 2곳, 튀어나온 칸 뒤 1곳으로 ${eq("2+3+2+1=8")}(곳)이고, 뒤집을 수 없으므로 모두 서로 다른 모양입니다.`)
        + p(`쌓기나무 위에 쌓는 자리는 4개 쌓기나무 위의 4곳이고 역시 모두 서로 다릅니다.`)
        + p(`모두 ${eq("8+4=12")}(가지)입니다.`)
    };
  }
  R["6-2i-u3-p36-mission-2"] = held(meta(36, "mission", "Mission 2", G4, "쌓기나무 4개로 만든 모양에 1개를 더 쌓은 모양의 수"),
    "다음 그림과 같이 쌓기나무 4개로 만든 모양에 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 모양은 모두 몇 가지인지 구하여라. (단, 뒤집을 수 없고 돌려서 모양이 같으면 한 가지로 센다.)",
    "흐린 사진 그림에서 쌓기나무 4개의 위치(앞뒤 칸)를 하나로 읽을 수 없고, 은행의 비슷한 유형은 쌓는 자리 조건이 달라 연결하지 못함");
  R["6-2i-u3-p36-mission-3"] = { ...meta(36, "mission", "Mission 3", G4, "네 점을 지나는 평면으로 자를 때 잘린 쌓기나무의 개수"), copyOf: "6-2s-u3-t34", similarOf: "6-2-u3-e4-example-2" };
  R["6-2i-u3-p36-mission-4"] = { ...meta(36, "mission", "Mission 4", G4, "네 점을 지나는 평면으로 자른 직육면체의 잘린 쌓기나무 개수"), copyOf: "6-2s-u3-t40", similarOf: "6-2-u3-e4-mission-2" };
  R["6-2i-u3-p36-mission-5"] = { ...meta(36, "mission", "Mission 5", G4, "세 점 A, B, C를 지나는 평면으로 자른 쌓기나무 개수"), copyOf: "6-2s-u3-t38", similarOf: "6-2-u3-e4-mission-2" };
  {
    // ⑥ 64개 정육면체 ㄱ, ㄴ, ㄷ  (ㄱ = 앞면 위 왼쪽, ㄷ = 앞면 아래 오른쪽, ㄴ = 뒷면 위 오른쪽)
    const cells = cutCells([4, 4, 4], [0, 0, 4], [4, 0, 0], [4, 4, 4]);
    const layer = k => cells.filter(c => c[2] === k);
    const grids = [3, 2, 1, 0].map(k => cap(gridSvg(4, 4, layer(k).map(c => [c[0], 3 - c[1]]), { cell: 28, aria: `${k + 1}층의 위에서 본 모양` }), `${k + 1}층`));
    const empty = [3, 2, 1, 0].map(k => cap(gridSvg(4, 4, [], { cell: 28, solid: true, aria: `${k + 1}층 빈 칸` }), `${k + 1}층`));
    R["6-2i-u3-p36-mission-6"] = {
      ...meta(36, "mission", "Mission 6", G4, "정육면체를 평면으로 자른 단면의 층별 모양과 잘린 쌓기나무의 개수"),
      similarOf: "6-2-u3-e4-mission-3-1",
      prompt: p("쌓기나무 64개로 만든 정육면체를 꼭짓점 ㄱ, ㄴ, ㄷ을 통과하는 평면으로 잘랐다. 단면의 위에서 본 모양을 각 층별로 나타내고, 잘린 쌓기나무의 개수를 구하세요.") + obliqueCube({ pts: true, aria: "쌓기나무 64개로 만든 정육면체와 세 꼭짓점 ㄱ, ㄴ, ㄷ" }) + row(empty, 12),
      answer: "16개",
      answerVisual: row(grids, 12),
      solution: p(`풀이 기준: 정육면체는 한 모서리에 쌓기나무 4개씩 쌓은 것이고, ㄱ은 앞면 위 왼쪽, ㄷ은 앞면 아래 오른쪽, ㄴ은 뒷면 위 오른쪽 꼭짓점입니다. 평면이 지나가는 칸을 층마다 위에서 본 모양에 칠합니다.`)
        + p(`윗층부터 4층에서 ${eq("7")}개, 3층에서 ${eq("5")}개, 2층에서 ${eq("3")}개, 1층에서 ${eq("1")}개가 잘립니다.`)
        + p(`모두 ${eq("7+5+3+1=16")}(개)입니다.`)
    };
  }
  {
    // ⑦ 구멍 뚫기 (앞면 4×4, 윗면, 오른쪽 옆면의 색칠한 칸)
    const front = [[2, 1], [1, 2], [2, 3]], top = [[0, 2], [1, 2], [2, 2]], right = [[2, 1], [3, 1], [1, 3]];
    const set = new Set();
    front.forEach(([c, r]) => { for (let d = 0; d < 4; d++) set.add([c, d, r].join()); });
    top.forEach(([c, d]) => { for (let r = 0; r < 4; r++) set.add([c, d, r].join()); });
    right.forEach(([k, r]) => { for (let c = 0; c < 4; c++) set.add([c, k, r].join()); });
    const perRow = [0, 1, 2, 3].map(r => [...set].filter(s => Number(s.split(",")[2]) === r).length);
    R["6-2i-u3-p36-mission-7"] = {
      ...meta(36, "mission", "Mission 7", G4, "색칠한 면에서 반대편까지 구멍을 뚫을 때 구멍이 뚫리는 쌓기나무의 개수"),
      similarOf: "6-2s-u3-practice-66-original",
      prompt: p("오른쪽 그림과 같이 64개의 작은 정육면체를 쌓았다. 색칠한 면을 송곳으로 반대편까지 수직으로 구멍을 뚫었을 때, 구멍이 뚫리는 작은 정육면체는 모두 몇 개인가요?") + obliqueCube({ front, top, right, aria: "작은 정육면체 64개로 쌓은 정육면체와 색칠한 칸" }),
      answer: `${set.size}개`,
      solution: p(`풀이 기준: 정육면체는 한 모서리에 작은 정육면체 4개씩 쌓은 것이고, 색칠한 칸마다 그 칸에서 반대편까지 한 줄(4개)의 작은 정육면체에 구멍이 뚫립니다. 앞면 3칸, 윗면 3칸, 오른쪽 옆면 3칸이 색칠되어 있습니다.`)
        + p(`각 면의 색칠한 칸에서 뚫리는 줄은 ${eq("3×4=12")}(개)씩이고, 줄끼리 겹치는 작은 정육면체는 한 번만 세어야 합니다.`)
        + p(`층별로 세어 보면 윗층부터 ${perRow.join("개, ")}개이므로 모두 ${eq(perRow.join("+") + "=" + set.size)}(개)입니다.`)
    };
  }
  R["6-2i-u3-p36-mission-8"] = held(meta(36, "mission", "Mission 8", G4, "색칠된 부분의 쌓기나무를 반대편까지 빼고 남은 쌓기나무의 개수"),
    "쌓기나무를 여러 개 쌓아서 오른쪽 모양과 같이 직육면체 모양을 만들었다. 직육면체에서 색칠된 부분의 쌓기나무를 반대편까지 모두 뺀다면 남아 있는 쌓기나무는 모두 몇 개인가?",
    "흐린 사진 그림에서 직육면체의 가로·세로·높이 칸 수와 색칠한 칸의 위치를 하나로 읽을 수 없음(은행 유형은 색칠 모양이 다름)");

  // ================= PDF 37쪽 (인쇄 40쪽) · 개념탐구 5, 예제 5-1 ~ 5-4 =================
  const paintItem = (key, m, intro, H, o) => {
    const r = paintCount(H), v = r.cnt;
    R[key] = {
      ...m, similarOf: o.sim,
      prompt: p(intro) + o.fig + faceTable(null),
      answer: tableAns(v),
      answerVisual: faceTable(v),
      solution: o.sol(v)
    };
  };
  paintItem("6-2i-u3-p37-exploration-5", meta(37, "exploration", "개념탐구 5", G5, "직육면체로 쌓은 쌓기나무의 색칠된 면의 수별 개수"),
    "쌓기나무 16개를 이용하여 다음과 같은 직육면체 모양의 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]],
    { sim: "6-2-u3-e3-exploration", fig: isoFig([[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]], { U: 26, max: 220, aria: "쌓기나무 16개로 만든 직육면체" }),
      sol: v => p(`풀이 기준: 가로 4개, 세로 4개, 높이 1개로 쌓은 것이고, 쌓기나무 1개의 위와 아래가 모두 칠해집니다.`) + p(`네 모퉁이 4개는 위·아래와 옆 2면이 칠해져 4면, 모서리의 가운데 8개는 위·아래와 옆 1면이 칠해져 3면, 안쪽 4개는 위·아래 2면만 칠해집니다.`) + p(`0면·1면·5면은 없으므로 ${eq(sumCheck(v, 16))}(개)입니다.`) });
  paintItem("6-2i-u3-p37-example-5-1", meta(37, "example", "예제 5-1", G5, "2×2×2 정육면체의 색칠된 면의 수별 개수"),
    "쌓기나무를 이용하여 다음과 같은 정육면체 모양의 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    [[2, 2], [2, 2]],
    { sim: "6-2-u3-e3-mission-1", fig: isoFig([[2, 2], [2, 2]], { U: 40, max: 170, aria: "쌓기나무 8개로 만든 정육면체" }),
      sol: v => p(`풀이 기준: 한 모서리에 쌓기나무 2개씩 쌓은 정육면체입니다.`) + p(`쌓기나무 8개가 모두 꼭짓점 자리에 있어서 위(또는 아래)와 옆 2면, 모두 3면이 칠해집니다. 따라서 3면이 칠해진 쌓기나무가 ${eq("8")}개입니다.`) });
  paintItem("6-2i-u3-p37-example-5-2", meta(37, "example", "예제 5-2", G5, "3×3×3 정육면체의 색칠된 면의 수별 개수"),
    "쌓기나무를 이용하여 다음과 같은 정육면체 모양의 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    [[3, 3, 3], [3, 3, 3], [3, 3, 3]],
    { sim: "6-2-u3-e3-mission-1", fig: isoFig([[3, 3, 3], [3, 3, 3], [3, 3, 3]], { U: 30, max: 190, aria: "쌓기나무 27개로 만든 정육면체" }),
      sol: v => p(`풀이 기준: 한 모서리에 쌓기나무 3개씩 쌓은 정육면체이고, 바닥 면도 칠합니다.`) + p(`맨 위층과 맨 아래층은 같습니다. 꼭짓점 4개는 3면, 모서리 가운데 4개는 2면, 가운데 1개는 1면이 칠해집니다. 가운데층은 꼭짓점 자리 4개가 2면, 모서리 가운데 4개가 1면, 한가운데 1개는 0면입니다.`)
        + p(`0면: ${eq("1")}개, 1면: ${eq("1+4+1=6")}(개), 2면: ${eq("4+4+4=12")}(개), 3면: ${eq("4+4=8")}(개)이고, 합은 ${eq(sumCheck(v, 27))}(개)입니다.`) });
  paintItem("6-2i-u3-p37-example-5-3", meta(37, "example", "예제 5-3", G5, "계단 모양으로 쌓은 쌓기나무 14개의 색칠된 면의 수별 개수"),
    "쌓기나무 14개로 다음과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    [[1, 1, 1], [1, 2, 2], [1, 2, 3]],
    { sim: "6-2-u3-e3-exploration", fig: isoFig([[1, 1, 1], [1, 2, 2], [1, 2, 3]], { U: 30, max: 200, aria: "쌓기나무 14개로 계단 모양으로 쌓은 모양" }),
      sol: v => p(`풀이 기준: 1층 9개, 2층 4개, 3층 1개를 쌓은 것이고, 2층 4개와 3층 1개는 가장 뒤쪽 모퉁이에 맞추어 쌓았습니다.`)
        + p(`위에서 보이는 면, 바닥 면, 옆으로 드러난 면을 쌓기나무마다 세어 칠해진 면의 수별로 모으면 1면 ${eq(String(v[1]))}개, 2면 ${eq(String(v[2]))}개, 3면 ${eq(String(v[3]))}개, 4면 ${eq(String(v[4]))}개, 5면 ${eq(String(v[5]))}개입니다.`)
        + p(`합은 ${eq(sumCheck(v, 14))}(개)입니다.`) });
  R["6-2i-u3-p37-example-5-4"] = held(meta(37, "example", "예제 5-4", G5, "위에서 본 모양이 주어진 쌓기나무 18개의 색칠된 면의 수별 개수"),
    "쌓기나무 18개로 다음과 같은 모양을 만든 후, 위에서 본 모양이 그림과 같다. 이 입체도형을 바닥 면을 포함한 모든 겉면에 색칠하였을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    "위에서 본 모양(13칸)에 수가 적혀 있지 않고, 사진에서 각 칸의 높이가 하나로 읽히지 않음");

  // ================= PDF 38쪽 (인쇄 41쪽) · Mission ① ~ ⑥ =================
  R["6-2i-u3-p38-mission-1"] = held(meta(38, "mission", "Mission 1", G5, "직육면체로 쌓은 쌓기나무의 색칠된 면의 수별 개수"),
    "다음 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥 면을 포함한 모든 면에 초록색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈칸에 알맞은 수를 써넣어라.",
    "흐린 사진 그림에서 옆면(오른쪽)의 쌓기나무 칸 수와 윗면 줄 수를 하나로 셀 수 없음");
  paintItem("6-2i-u3-p38-mission-2", meta(38, "mission", "Mission 2", G5, "6×6×6 정육면체의 색칠된 면의 수별 개수"),
    "쌓기나무를 이용하여 다음과 같은 정육면체 모양의 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    Array.from({ length: 6 }, () => Array(6).fill(6)),
    { sim: "6-2-u3-e3-mission-1", fig: isoFig(Array.from({ length: 6 }, () => Array(6).fill(6)), { U: 16, max: 220, w: 0.8, aria: "쌓기나무 216개로 만든 정육면체" }),
      sol: v => p(`풀이 기준: 한 모서리에 쌓기나무 6개씩 쌓은 정육면체이고, 바닥 면도 칠합니다.`)
        + p(`3면이 칠해진 쌓기나무는 꼭짓점 자리의 ${eq("8")}개, 2면은 모서리마다 꼭짓점을 뺀 ${eq("6-2=4")}(개)씩 12모서리라서 ${eq("4×12=48")}(개), 1면은 면마다 가장자리를 뺀 ${eq("4×4=16")}(개)씩 6면이라서 ${eq("16×6=96")}(개), 0면은 안쪽의 ${eq("4×4×4=64")}(개)입니다.`)
        + p(`합은 ${eq("64+96+48+8=216")}(개)이고 ${eq("6×6×6=216")}(개)와 같습니다.`) });
  R["6-2i-u3-p38-mission-3"] = held(meta(38, "mission", "Mission 3", G5, "쌓기나무 107개 모양에서 세 면이 칠해진 쌓기나무의 개수"),
    "쌓기나무 107개로 만든 모양을, 바닥 면을 포함한 모든 겉면에 페인트를 칠한 후 쌓기나무를 한 개씩 떼어 놓았다. 세 면에 페인트가 칠해진 쌓기나무는 모두 몇 개인가?",
    "사진 그림에서 아래층과 위층의 가로·세로 칸 수와 위층이 놓인 자리를 하나로 읽을 수 없음");
  R["6-2i-u3-p38-mission-4"] = held(meta(38, "mission", "Mission 4", G5, "쌓기나무 9개로 만든 모양의 색칠된 면의 수별 개수"),
    "쌓기나무 9개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    "어두운 사진 그림에서 쌓기나무 9개의 층별 위치(앞뒤)를 하나로 읽을 수 없음");
  {
    const H = [[1, 1, 1, 1, 1], [1, 2, 2, 2, 1], [1, 2, 3, 2, 1], [1, 2, 2, 2, 1], [1, 1, 1, 1, 1]];
    paintItem("6-2i-u3-p38-mission-5", meta(38, "mission", "Mission 5", G5, "5·3·1 모양으로 쌓은 쌓기나무 35개의 색칠된 면의 수별 개수"),
      "쌓기나무 35개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
      H,
      { sim: "6-2-u3-e3-exploration", fig: isoFig(H, { U: 22, max: 210, aria: "쌓기나무 35개로 3층으로 쌓은 모양" }),
        sol: v => p(`풀이 기준: 1층 25개(5×5), 2층 9개(3×3), 3층 1개를 가운데에 맞추어 쌓은 모양입니다.`)
          + p(`쌓기나무마다 위·아래(바닥) 면과 옆으로 드러난 면의 수를 세어 칠해진 면의 수별로 모으면 0면 ${eq(String(v[0]))}개, 1면 ${eq(String(v[1]))}개, 2면 ${eq(String(v[2]))}개, 3면 ${eq(String(v[3]))}개, 4면 ${eq(String(v[4]))}개, 5면 ${eq(String(v[5]))}개입니다.`)
          + p(`합은 ${eq(sumCheck(v, 35))}(개)입니다.`) });
  }
  {
    const Hs = Array.from({ length: 7 }, (_, r) => Array.from({ length: 7 }, (_, c) => 7 - Math.max(r, c)));
    const res = paintCount(Hs);
    R["6-2i-u3-p38-mission-6"] = {
      ...meta(38, "mission", "Mission 6", G5, "쌓기나무 140개로 쌓은 계단 모양의 겉면에 붙이는 색종이의 수"),
      similarOf: "6-2-u3-e3-mission-6-1",
      prompt: p("오른쪽 그림의 도형은 정육면체 모양의 똑같은 상자 140개를 붙여서 만들었다. 이 도형 겉면의 각 면마다 색종이를 한 장씩 붙이는데, 바닥에 수직인 면에는 빨간 색종이를 붙이고, 바닥과 평행인 면(바닥 면 포함)에는 파란 색종이를 붙였다. 빨간 색종이와 파란 색종이를 각각 몇 장씩 사용했는지 구하여라.") + isoFig(Hs, { U: 11, max: 240, w: 0.7, aria: "상자 140개를 계단 모양으로 쌓은 도형" }),
      answer: `빨간 색종이 ${res.tot - 98}장, 파란 색종이 98장`,
      solution: p(`풀이 기준: 맨 아래층부터 ${eq("7×7")}, ${eq("6×6")}, … , ${eq("1×1")}(개)씩 쌓은 7층 모양입니다. (${eq("49+36+25+16+9+4+1=140")})`)
        + p(`파란 색종이(바닥과 평행한 면): 위에서 보이는 면의 수는 맨 아래층의 ${eq("7×7=49")}(장)이고, 바닥 면도 ${eq("49")}장이므로 ${eq("49+49=98")}(장)입니다.`)
        + p(`빨간 색종이(바닥에 수직인 면): 각 층의 옆면은 그 층 둘레의 칸 수와 같습니다. 7×7층은 ${eq("7×4=28")}, 6×6층은 ${eq("6×4=24")}, 5×5층은 ${eq("20")}, 4×4층은 ${eq("16")}, 3×3층은 ${eq("12")}, 2×2층은 ${eq("8")}, 1×1층은 ${eq("4")}이므로 ${eq("28+24+20+16+12+8+4=" + (res.tot - 98))}(장)입니다.`)
    };
  }

  // ================= PDF 39쪽 (인쇄 42쪽) · 개념탐구 6, 예제 6-1 ~ 6-4 =================
  R["6-2i-u3-p39-exploration-6"] = held(meta(39, "exploration", "개념탐구 6", G6, "쌓기나무 18개를 붙이는 양면테이프의 수"),
    "수아는 쌓기나무 18개로 오른쪽과 같은 모양을 만들었다. 모양을 고정하기 위해 쌓기나무의 두 면이 맞닿는 부분에 양면테이프를 한 장씩 붙이려고 한다. 양면테이프는 모두 몇 장 필요한가?",
    "사진 그림에서 가려진 쌓기나무 18개의 층별 위치를 하나로 읽을 수 없음");
  R["6-2i-u3-p39-example-6-1"] = held(meta(39, "example", "예제 6-1", G6, "위에서 본 그림에서 다른 2개와 맞닿은 쌓기나무의 수"),
    "오른쪽 그림은 쌓기나무 11개를 붙여서 만든 입체도형을 위에서 본 그림이다. 이때, 각 쌓기나무 중 다른 2개의 쌓기나무와 맞닿아 있는 것은 모두 몇 개인가? 또, 바닥 면을 포함한 모든 겉면에 색칠하였을 때 □ 안에 색칠된 면의 수를 각각 써넣어라.",
    "위에서 본 그림에 쌓은 수가 적혀 있지 않고 계단 모양 윤곽만 있어 층 구조를 하나로 정할 수 없음");
  R["6-2i-u3-p39-example-6-2"] = held(meta(39, "example", "예제 6-2", G6, "쌓기나무 11개 입체도형의 색칠된 면의 수별 개수"),
    "11개의 쌓기나무를 이용하여 다음과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    "사진 그림에서 뒤쪽 쌓기나무의 높이를 하나로 읽을 수 없음");
  paintItem("6-2i-u3-p39-example-6-3", meta(39, "example", "예제 6-3", G6, "위에서 본 모양에 수를 쓴 쌓기나무의 색칠된 면의 수별 개수"),
    "다음 그림은 쌓기나무를 쌓아 만든 모양을 위에서 본 모양으로, 각 칸의 숫자는 그 칸에 쌓아 올린 쌓기나무의 개수이다. 이 쌓기나무 모양의 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    [[3, 4, 2, 1], [5, 3, 2, 0], [2, 0, 3, 0]],
    { sim: "6-2-u3-e3-mission-2", fig: row([numTable([[3, 4, 2, 1], [5, 3, 2, null], [2, null, 3, null]], { cell: 30, aria: "위에서 본 모양에 쌓은 개수를 쓴 그림" })]),
      sol: v => p(`풀이 기준: 바닥 면을 포함한 모든 겉면(가운데 빈 칸 쪽 옆면 포함)을 칠하고, 쌓기나무끼리 맞닿은 면은 칠하지 않습니다. 쌓기나무는 ${eq("3+4+2+1+5+3+2+2+3=25")}(개)입니다.`)
        + p(`쌓기나무마다 위·아래(바닥) 면과 옆으로 드러난 면의 수를 세어 칠해진 면의 수별로 모으면 1면 ${eq(String(v[1]))}개, 2면 ${eq(String(v[2]))}개, 3면 ${eq(String(v[3]))}개, 4면 ${eq(String(v[4]))}개, 5면 ${eq(String(v[5]))}개입니다.`)
        + p(`합은 ${eq(sumCheck(v, 25))}(개)입니다.`) });
  R["6-2i-u3-p39-example-6-4"] = held(meta(39, "example", "예제 6-4", G6, "쌓기나무 20개로 만든 계단 모양의 색칠된 면의 수별 개수"),
    "20개의 쌓기나무를 이용하여 다음과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    "사진 그림에서 가려진 쌓기나무 20개의 층별 위치를 하나로 읽을 수 없음");

  // ================= PDF 40쪽 (인쇄 43쪽) · Mission ① ~ ⑥ =================
  R["6-2i-u3-p40-mission-1"] = held(meta(40, "mission", "Mission 1", G6, "쌓기나무 11개 입체도형의 색칠된 면의 수별 개수"),
    "11개의 쌓기나무를 이용하여 오른쪽과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    "사진 그림에서 가려진 쌓기나무의 층별 위치를 하나로 읽을 수 없음");
  {
    const T2 = [[4, null, null], [6, 5, 4], [3, 3, null], [1, null, null]];
    const res = paintCount([[4, 0, 0], [6, 5, 4], [3, 3, 0], [1, 0, 0]]);
    R["6-2i-u3-p40-mission-2"] = {
      ...meta(40, "mission", "Mission 2", G6, "쌓은 쌓기나무의 겉면에 칠한 페인트 면의 넓이"),
      similarOf: "6-2s-u3-t30",
      prompt: p("한 모서리가 1cm인 정육면체 모양의 쌓기나무를 사용하여 □ 안에 있는 수만큼 쌓기나무를 쌓았다. 쌓기나무로 쌓은 모양의 겉면에 페인트를 칠했다면 페인트를 칠한 면의 넓이는 모두 얼마인가요? (단, 바닥에 닿는 면도 페인트를 칠한다.)") + row([numTable(T2, { cell: 34, font: 17, aria: "칸마다 쌓은 쌓기나무의 수를 쓴 그림" })]),
      answer: `${res.tot}cm²`,
      solution: p(`풀이 기준: 쌓기나무의 한 면의 넓이는 ${eq("1×1=1")}(cm²)이므로 칠한 면의 수가 넓이(cm²)와 같고, 쌓기나무끼리 맞닿은 면은 칠하지 않습니다.`)
        + p(`위에서 본 칸이 7칸이므로 위에서 보이는 면 7개, 바닥 면 7개로 ${eq("7+7=14")}(개)입니다.`)
        + p(`옆면은 쌓기나무 ${eq("4+6+5+4+3+3+1=26")}(개)의 옆면 ${eq("26×4=104")}(개)에서 이웃한 두 칸이 맞닿은 면을 뺍니다. 맞닿은 면은 이웃한 칸의 낮은 쪽 높이만큼이므로 ${eq("4+5+4+3+3+3+1=23")}(곳)이고, 면 ${eq("23×2=46")}(개)를 빼면 ${eq("104-46=58")}(개)입니다.`)
        + p(`칠한 면은 모두 ${eq("14+58=" + res.tot)}(개)이므로 넓이는 ${eq(res.tot + "cm²")}입니다.`)
    };
  }
  {
    const T3 = [[null, 3, 4, null], [3, 4, 4, 3], [2, 1, 3, 3], [null, 3, null, null]];
    const rows = [[0, 3, 4, 0], [3, 4, 4, 3], [2, 1, 3, 3], [0, 3, 0, 0]];
    const res = paintCount(rows), v = res.cnt;
    R["6-2i-u3-p40-mission-3"] = {
      ...meta(40, "mission", "Mission 3", G6, "페인트를 칠한 쌓기나무를 떼어 낼 때 3개의 면이 칠해진 쌓기나무의 개수"),
      similarOf: "6-2-u3-e3-mission-2",
      prompt: p("각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 바닥 면을 포함한 모든 겉면에 페인트를 칠한 후 쌓기나무를 한 개씩 떼어 놓았다. 3개의 면에 페인트가 칠해진 쌓기나무는 모두 몇 개인가요? 또, 표의 각 칸에 알맞은 수를 써넣어라.") + row([numTable(T3, { cell: 34, font: 17, aria: "칸마다 쌓은 쌓기나무의 수를 쓴 그림" })]) + faceTable(null),
      answer: `3개의 면이 칠해진 쌓기나무 ${v[3]}개 / ${tableAns(v)}`,
      answerVisual: faceTable(v),
      solution: p(`풀이 기준: 바닥 면을 포함한 모든 겉면을 칠하고, 쌓기나무끼리 맞닿은 면은 칠하지 않습니다. 쌓기나무는 ${eq("3+4+3+4+4+3+2+1+3+3+3=33")}(개)입니다.`)
        + p(`쌓기나무마다 위·아래(바닥) 면과 옆으로 드러난 면의 수를 세어 칠해진 면의 수별로 모으면 0면 ${eq(String(v[0]))}개, 1면 ${eq(String(v[1]))}개, 2면 ${eq(String(v[2]))}개, 3면 ${eq(String(v[3]))}개, 4면 ${eq(String(v[4]))}개, 5면 ${eq(String(v[5]))}개입니다.`)
        + p(`합은 ${eq(sumCheck(v, 33))}(개)이고, 3개의 면이 칠해진 쌓기나무는 ${eq(String(v[3]))}개입니다.`)
    };
  }
  R["6-2i-u3-p40-mission-4"] = held(meta(40, "mission", "Mission 4", G6, "쌓기나무 10개 입체도형의 색칠된 면의 수별 개수"),
    "10개의 쌓기나무를 이용하여 오른쪽과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    "사진 그림에서 가려진 쌓기나무의 층별 위치를 하나로 읽을 수 없음");
  R["6-2i-u3-p40-mission-5"] = held(meta(40, "mission", "Mission 5", G6, "쌓기나무 17개 입체도형의 색칠된 면의 수별 개수"),
    "17개의 쌓기나무를 이용하여 오른쪽과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    "어두운 사진 그림에서 가려진 쌓기나무의 층별 위치를 하나로 읽을 수 없음");
  R["6-2i-u3-p40-mission-6"] = held(meta(40, "mission", "Mission 6", G6, "쌓기나무 50개로 만든 모양의 색칠된 면의 수별 개수"),
    "쌓기나무 50개로 다음과 같은 모양을 만들었다. 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
    "사진 그림에서 안쪽이 비어 있는지와 층별 쌓기나무 위치를 하나로 읽을 수 없음");

  if (window.__U3C_DEV) window.__U3C = { R, paintCount, cutCells };
})();
