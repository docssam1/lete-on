// 2026-12-22: 일품 6-2 · 3단원 잠금 문항 3차 풀이(묶음 u3lockB) — 본책 PDF 36~40쪽(인쇄 39~43쪽).
// source-6-2-ilpum-u3c.js 가 잠가 둔 같은 키를 hold 없이 덮어쓴다(이 파일이 뒤에 실행된다).
// 그림은 원본 스캔을 크게 확대해 칸마다 쌓인 개수를 읽고, 문제에 적힌 개수와 맞는지 확인했다.
// 정답은 높이표에서 두 가지 방법(칸마다 이웃 높이 비교 / 쌓기나무 좌표 6방향 검사)으로 계산해 같은지 확인했다.
(function () {
  "use strict";
  const R = window.HSE_ILPUM62 = window.HSE_ILPUM62 || {};

  // ---------- 도우미(source-6-2-ilpum-u3c.js 에서 복사) ----------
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

  // ================= 3차 풀이(묶음 u3lockB) =================
  // 칸 모양 그림: cells [[열,행]] 을 흰 칸(실선)으로. nums: {"열,행": 글자}
  const cellShape = (cells, o = {}) => {
    const c = o.cell || 30, pad = 3, cols = Math.max(...cells.map(a => a[0])) + 1, rows = Math.max(...cells.map(a => a[1])) + 1;
    const w = cols * c + pad * 2, h = rows * c + pad * 2;
    let body = "";
    cells.forEach(([x, y]) => { body += `<rect x="${pad + x * c}" y="${pad + y * c}" width="${c}" height="${c}" fill="#fff" stroke="${INK}" stroke-width="1.3"/>`; const t = o.nums && o.nums[x + "," + y]; if (t !== undefined) body += tx(pad + x * c + c / 2, pad + y * c + c / 2, t, o.font || 15); });
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="display:block;overflow:visible" role="img" aria-label="${o.aria || "위에서 본 모양"}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round">${body}</svg>`;
  };
  // 비스듬히 그린 직육면체(앞면은 정면, 윗면·오른쪽 옆면은 뒤쪽 위로). nx: 가로, nd: 깊이, nz: 높이
  const obliqueBox = (nx, nd, nz, o = {}) => {
    const w = o.w || 34, h = o.h || 32, dx = o.dx || 17, dy = o.dy || -15, x0 = 8, y0 = 8 - nd * dy;
    const quad = (pts, fill) => `<path d="M${pts.map(q => fmt(q[0]) + " " + fmt(q[1])).join("L")}Z" fill="${fill}" stroke="${INK}" stroke-width="1"/>`;
    let b = "";
    for (let c = 0; c < nx; c++) for (let r = 0; r < nz; r++) b += quad([[x0 + c * w, y0 + r * h], [x0 + (c + 1) * w, y0 + r * h], [x0 + (c + 1) * w, y0 + (r + 1) * h], [x0 + c * w, y0 + (r + 1) * h]], "#fff");
    for (let d = 0; d < nd; d++) for (let c = 0; c < nx; c++) { const X = x0 + c * w + d * dx, Y = y0 + d * dy; b += quad([[X, Y], [X + w, Y], [X + w + dx, Y + dy], [X + dx, Y + dy]], "#f3f3f3"); }
    for (let k = 0; k < nd; k++) for (let r = 0; r < nz; r++) { const X = x0 + nx * w + k * dx, Y = y0 + r * h + k * dy; b += quad([[X, Y], [X + dx, Y + dy], [X + dx, Y + dy + h], [X, Y + h]], "#c4c4c4"); }
    const X1 = x0 + nx * w, Y1 = y0 + nz * h, DX = nd * dx, DY = nd * dy;
    b += `<path d="M${x0} ${y0}H${X1}V${Y1}H${x0}Z M${x0} ${y0}L${x0 + DX} ${y0 + DY}H${X1 + DX}L${X1} ${y0} M${X1 + DX} ${y0 + DY}V${Y1 + DY}L${X1} ${Y1}" stroke-width="1.8"/>`;
    const W = X1 + DX + 8, H = Y1 + 8;
    return `<svg viewBox="0 0 ${fmt(W)} ${fmt(H)}" style="width:100%;max-width:${Math.round(W * (o.scale || 1.2))}px;height:auto;display:block;margin:8px auto" role="img" aria-label="${o.aria || "쌓기나무로 쌓은 직육면체"}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
  };
  const paintSol = (intro, v, n) => p(intro)
    + p(`쌓기나무마다 위·아래(바닥) 면과 옆으로 드러난 면의 수를 세어 칠해진 면의 수별로 모으면 0면 ${eq(String(v[0]))}개, 1면 ${eq(String(v[1]))}개, 2면 ${eq(String(v[2]))}개, 3면 ${eq(String(v[3]))}개, 4면 ${eq(String(v[4]))}개, 5면 ${eq(String(v[5]))}개입니다.`)
    + p(`합은 ${eq(sumCheck(v, n))}(개)로 쌓기나무의 수와 같습니다.`);
  const paintFix = (key, m, intro, H, fig, sim, sol) => {
    const v = paintCount(H).cnt, n = H.flat().reduce((a, b) => a + b, 0);
    R[key] = { ...m, similarOf: sim, prompt: p(intro) + fig + faceTable(null), answer: tableAns(v), answerVisual: faceTable(v), solution: sol(v, n) };
  };

  // ---------- PDF 36쪽 Mission 2 ----------
  R["6-2i-u3-p36-mission-2"] = {
    ...meta(36, "mission", "Mission 2", G4, "쌓기나무 4개로 만든 모양에 1개를 더 쌓은 모양의 수"),
    similarOf: "6-2-u3-e4-mission-4",
    prompt: p("다음 그림과 같이 쌓기나무 4개로 만든 모양에 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 모양은 모두 몇 가지인가요? (단, 뒤집을 수 없고 돌려서 모양이 같으면 한 가지로 셉니다.)")
      + isoFig(null, { cells: [[0, 0, 0], [0, 0, 1], [0, 1, 0], [1, 1, 0]], U: 34, max: 190, aria: "쌓기나무 4개로 만든 모양" }),
    answer: "10가지",
    solution: p("풀이 기준: 바닥에 ㄱ자 모양으로 3개를 놓고, 한쪽 끝 쌓기나무 위에 1개를 더 올린 모양입니다. 더 쌓는 쌓기나무는 바닥에 놓거나 다른 쌓기나무 위에 올려야 합니다.")
      + p(`쌓기나무 위에 올리는 자리: 바닥에 놓인 3곳 위에 하나씩이므로 ${eq("3")}군데입니다.`)
      + p(`바닥 옆에 붙이는 자리: 2층 쌓기나무가 있는 칸 둘레 3곳, 꺾인 칸 둘레 2곳, 다른 끝 칸 둘레 2곳으로 ${eq("3+2+2=7")}(군데)입니다.`)
      + p(`처음 모양은 돌려도 자기 자신과 겹치지 않으므로 만든 모양을 돌려 보아도 서로 같아지는 것이 없습니다. 따라서 ${eq("3+7=10")}(가지)입니다.`)
  };

  // ---------- PDF 36쪽 Mission 8 ----------
  {
    const NX = 5, ND = 6, NZ = 4;
    const leftHoles = [[1, 1], [2, 1], [3, 1], [1, 2], [2, 2], [3, 2]];          // 왼쪽 앞면 [가로칸, 층]
    const rightHoles = [[1, 1], [2, 2], [2, 1], [3, 2], [3, 1], [4, 1]];         // 오른쪽 옆면 [안쪽칸, 층]
    const topHoles = [[1, 1], [2, 1], [3, 1], [1, 4], [2, 4], [3, 4], [2, 2], [2, 3]]; // 윗면 [가로칸, 안쪽칸]
    const has = (list, a, b) => list.some(q => q[0] === a && q[1] === b);
    const cells = []; for (let x = 0; x < NX; x++) for (let d = 0; d < ND; d++) for (let z = 0; z < NZ; z++) cells.push([x, d, z]);
    const DK = "#4d4d4d";
    const fill = (x, d, z, face) => (face === "front" && d === 0 && has(leftHoles, x, z)) || (face === "right" && x === NX - 1 && has(rightHoles, d, z)) || (face === "top" && z === NZ - 1 && has(topHoles, x, d)) ? DK : (face === "front" ? "#ffffff" : face === "right" ? "#d2d2d2" : "#ffffff");
    const gone = new Set();
    leftHoles.forEach(([x, z]) => { for (let d = 0; d < ND; d++) gone.add([x, d, z].join()); });
    rightHoles.forEach(([d, z]) => { for (let x = 0; x < NX; x++) gone.add([x, d, z].join()); });
    topHoles.forEach(([x, d]) => { for (let z = 0; z < NZ; z++) gone.add([x, d, z].join()); });
    const per = [3, 2, 1, 0].map(z => [...gone].filter(s => Number(s.split(",")[2]) === z).length);
    const left = NX * ND * NZ - gone.size;
    R["6-2i-u3-p36-mission-8"] = {
      ...meta(36, "mission", "Mission 8", G4, "색칠된 부분의 쌓기나무를 반대편까지 빼고 남은 쌓기나무의 개수"),
      similarOf: "6-2-u3-e4-mission-5",
      prompt: p("쌓기나무를 여러 개 쌓아서 오른쪽 모양과 같이 직육면체 모양을 만들었습니다. 직육면체에서 색칠된 부분의 쌓기나무를 반대편까지 모두 뺀다면 남아 있는 쌓기나무는 모두 몇 개인가요?")
        + isoFig(null, { cells, U: 22, w: 0.9, fill, max: 250, aria: "쌓기나무로 쌓은 직육면체와 색칠된 부분" }),
      answer: `${left}개`,
      solution: p(`풀이 기준: 직육면체는 왼쪽 앞면 가로 ${NX}칸, 오른쪽 옆면 가로 ${ND}칸, 높이 ${NZ}층입니다. 색칠된 칸에서 그 면에 수직인 방향으로 반대편 끝까지 한 줄을 모두 빼고, 서로 다른 줄이 만나는 자리는 한 번만 셉니다.`)
        + p(`처음 쌓기나무는 한 층에 ${eq(`${NX}×${ND}=${NX * ND}`)}(개)씩 ${NZ}층이므로 ${eq(`${NX * ND}×${NZ}=${NX * ND * NZ}`)}(개)입니다.`)
        + p(`층마다 위에서 본 모양에 빼낸 자리를 표시하여 세면 맨 위층부터 ${per.join("개, ")}개이므로 빼낸 쌓기나무는 ${eq(per.join("+") + "=" + gone.size)}(개)입니다.`)
        + p(`남아 있는 쌓기나무는 ${eq(`${NX * ND * NZ}-${gone.size}=${left}`)}(개)입니다.`)
    };
  }

  // ---------- PDF 37쪽 예제 5-4 ----------
  {
    const H = [[0, 0, 1, 0, 0], [0, 1, 2, 1, 0], [1, 2, 2, 2, 1], [0, 1, 2, 1, 0], [0, 0, 1, 0, 0]];
    const top = []; H.forEach((r, i) => r.forEach((v, j) => { if (v) top.push([j, i]); }));
    paintFix("6-2i-u3-p37-example-5-4", meta(37, "example", "예제 5-4", G5, "위에서 본 모양이 주어진 쌓기나무 18개의 색칠된 면의 수별 개수"),
      "쌓기나무 18개로 다음과 같은 모양을 만든 후, 위에서 본 모양이 그림과 같다. 이 입체도형을 바닥 면을 포함한 모든 겉면에 색칠하였을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
      H, row([isoFig(H, { U: 26, max: 230, aria: "쌓기나무 18개로 만든 모양" }), cap(cellShape(top, { cell: 24, aria: "위에서 본 모양(13칸)" }), "[위에서 본 모양]")], 26),
      "6-2-u3-e3-exploration",
      (v, n) => paintSol("풀이 기준: 위에서 본 모양 13칸에 1층을 깔고(13개), 가운데 칸과 그 앞뒤·양옆 4칸 위에 2층을 1개씩 올린 모양입니다(5개). 13+5=18(개)", v, n));
  }

  // ---------- PDF 38쪽 Mission 1, 3, 4 ----------
  {
    const H = [[3, 3, 3, 3], [3, 3, 3, 3], [3, 3, 3, 3]];
    paintFix("6-2i-u3-p38-mission-1", meta(38, "mission", "Mission 1", G5, "직육면체로 쌓은 쌓기나무의 색칠된 면의 수별 개수"),
      "다음 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥 면을 포함한 모든 면에 초록색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈칸에 알맞은 수를 써넣어라.",
      H, obliqueBox(4, 3, 3, { aria: "쌓기나무를 가로 4개, 세로 3개, 높이 3개로 쌓은 직육면체" }),
      "6-2-u3-e3-mission-1",
      (v, n) => p("풀이 기준: 앞면 가로 4개, 높이 3개이고 윗면과 옆면에서 안쪽으로 3줄이므로 가로 4개, 세로 3개, 높이 3개의 직육면체입니다. 쌓기나무는 4×3×3=36(개)입니다.")
        + p(`3면: 꼭짓점 자리 ${eq("8")}개입니다.`)
        + p(`2면: 모서리에서 꼭짓점을 뺀 자리입니다. 가로 모서리 4개에 ${eq("4-2=2")}(개)씩, 세로 모서리 4개에 ${eq("3-2=1")}(개)씩, 높이 모서리 4개에 ${eq("3-2=1")}(개)씩이므로 ${eq("8+4+4=16")}(개)입니다.`)
        + p(`1면: 면에서 가장자리를 뺀 자리입니다. 앞·뒤 면에 ${eq("2×1=2")}(개)씩, 위·아래 면에 ${eq("2×1=2")}(개)씩, 양옆 면에 ${eq("1×1=1")}(개)씩이므로 ${eq("4+4+2=10")}(개)입니다.`)
        + p(`0면: 안쪽의 ${eq("2×1×1=2")}(개)입니다. 합은 ${eq(sumCheck(v, n))}(개)입니다.`));
  }
  {
    const H = [[5, 5, 5, 5, 3], [5, 5, 5, 5, 3], [5, 5, 5, 5, 3], [5, 5, 5, 5, 3], [3, 3, 3, 3, 3]];
    const v = paintCount(H).cnt;
    R["6-2i-u3-p38-mission-3"] = {
      ...meta(38, "mission", "Mission 3", G5, "쌓기나무 107개 모양에서 세 면이 칠해진 쌓기나무의 개수"),
      similarOf: "6-2-u3-e3-example-2",
      prompt: p("쌓기나무 107개로 만든 모양을, 바닥 면을 포함한 모든 겉면에 페인트를 칠한 후 쌓기나무를 한 개씩 떼어 놓았다. 세 면에 페인트가 칠해진 쌓기나무는 모두 몇 개인가요?") + isoFig(H, { U: 20, w: 0.9, max: 230, aria: "쌓기나무 107개로 만든 2단 모양" }),
      answer: `${v[3]}개`,
      solution: p("풀이 기준: 아래는 가로 5개, 세로 5개, 높이 3개(75개)이고, 그 위 뒤쪽 왼쪽에 맞추어 가로 4개, 세로 4개, 높이 2개(32개)를 올린 모양입니다. 75+32=107(개)")
        + p(`세 면이 칠해진 쌓기나무는 모서리 세 개가 만나는 꼭짓점 자리에 있습니다.`)
        + p(`아래 덩어리의 맨 아래층 네 모퉁이: 바닥과 옆 2면이 칠해져 ${eq("4")}개입니다.`)
        + p(`아래 덩어리의 맨 위층 네 모퉁이 중 위 덩어리에 덮이지 않은 3곳: 윗면과 옆 2면이 칠해져 ${eq("3")}개입니다.`)
        + p(`위 덩어리의 맨 위층 네 모퉁이: 윗면과 옆 2면이 칠해져 ${eq("4")}개입니다.`)
        + p(`가운데 층의 모퉁이는 옆 2면만 칠해지므로 세지 않습니다. 따라서 ${eq("4+3+4=" + v[3])}(개)입니다.`)
    };
  }
  {
    const H = [[3, 2, 1], [2, 0, 0], [1, 0, 0]];
    paintFix("6-2i-u3-p38-mission-4", meta(38, "mission", "Mission 4", G5, "쌓기나무 9개로 만든 모양의 색칠된 면의 수별 개수"),
      "쌓기나무 9개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
      H, isoFig(H, { U: 32, max: 200, aria: "쌓기나무 9개로 만든 계단 모양" }),
      "6-2-u3-e3-exploration",
      (v, n) => paintSol("풀이 기준: 뒤쪽 모퉁이에 3층, 양옆으로 한 칸씩 갈 때마다 2층, 1층으로 낮아지는 모양입니다. 3+2+1+2+1=9(개)", v, n));
  }

  // ---------- PDF 39쪽 예제 6-1 ----------
  {
    const F = [[0, 0, 0, 1], [0, 1, 0, 1], [1, 1, 1, 1], [1, 1, 1, 1]];
    const cells = [], nums = {}; let two = 0; const lines = [];
    F.forEach((r, i) => { const ln = []; r.forEach((v, j) => { if (!v) return; cells.push([j, i]); const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => F[i + a] && F[i + a][j + b]).length; if (nb === 2) two++; nums[j + "," + i] = String(6 - nb); ln.push(6 - nb); }); lines.push(ln.join(", ")); });
    R["6-2i-u3-p39-example-6-1"] = {
      ...meta(39, "example", "예제 6-1", G6, "위에서 본 그림에서 다른 2개와 맞닿은 쌓기나무의 수"),
      similarOf: "6-2-u3-e3-example-1",
      prompt: p("오른쪽 그림은 쌓기나무 11개를 붙여서 만든 입체도형을 위에서 본 그림이다. 이때, 각 쌓기나무 중 다른 2개의 쌓기나무와 맞닿아 있는 것은 모두 몇 개인가요? 또, 바닥 면을 포함한 모든 겉면에 색칠하였을 때 □ 안에 색칠된 면의 수를 각각 써넣어라.") + row([cellShape(cells, { cell: 34, aria: "쌓기나무 11개를 붙여서 만든 입체도형을 위에서 본 그림" })]),
      answer: `${two}개 / 색칠된 면의 수(맨 윗줄부터): ${lines.join(" / ")}`,
      answerVisual: row([cellShape(cells, { cell: 34, nums, aria: "칸마다 색칠된 면의 수를 쓴 그림" })]),
      solution: p("풀이 기준: 위에서 본 칸이 11칸이고 쌓기나무가 11개이므로 모두 1층으로 한 칸에 1개씩 놓여 있습니다.")
        + p("쌓기나무 1개의 면은 6개이고, 다른 쌓기나무와 맞닿은 면은 칠해지지 않습니다. 위와 바닥 면은 언제나 칠해지므로 (색칠된 면의 수) = 6 − (맞닿은 쌓기나무의 수)입니다.")
        + p(`칸마다 앞뒤·양옆으로 맞닿은 쌓기나무를 세면 2개와 맞닿은 것은 맨 아래줄 양 끝 2개, 셋째 줄 왼쪽 끝 1개, 둘째 줄 오른쪽 1개로 ${eq(String(two))}개입니다.`)
        + p(`색칠된 면의 수를 맨 윗줄부터 쓰면 ${lines.join(" / ")}입니다.`)
    };
  }

  // ---------- PDF 39쪽 개념탐구 6 ----------
  {
    const H = [[3, 2, 2, 3], [2, 1, 1, 2], [0, 1, 1, 0]];
    const s = new Set(); H.forEach((r, i) => r.forEach((h, j) => { for (let z = 0; z < h; z++) s.add([i, j, z].join()); }));
    const layer = z => { let side = 0; for (const k of s) { const [i, j, zz] = k.split(",").map(Number); if (zz !== z) continue; if (s.has([i + 1, j, z].join())) side++; if (s.has([i, j + 1, z].join())) side++; } return side; };
    const floor = H.flat().filter(v => v > 0).length, up = 18 - floor, L = [0, 1, 2].map(layer), tot = up + L[0] + L[1] + L[2];
    R["6-2i-u3-p39-exploration-6"] = {
      ...meta(39, "exploration", "개념탐구 6", G6, "쌓기나무 18개를 붙이는 양면테이프의 수"),
      similarOf: "6-2-u3-practice-56",
      prompt: p("수아는 쌓기나무 18개로 오른쪽과 같은 모양을 만들었다. 모양을 고정하기 위해 쌓기나무의 두 면이 맞닿는 부분에 양면테이프를 한 장씩 붙이려고 한다. 양면테이프는 모두 몇 장 필요한가요?") + isoFig(H, { U: 30, max: 220, aria: "쌓기나무 18개로 만든 모양" }),
      answer: `${tot}장`,
      solution: p("풀이 기준: 위에서 본 모양에 쌓은 개수를 뒷줄부터 쓰면 3, 2, 2, 3 / 2, 1, 1, 2 / 0, 1, 1, 0입니다. (3+2+2+3+2+1+1+2+1+1=18) 맞닿는 곳마다 양면테이프가 1장씩 필요합니다.")
        + p(`위아래로 맞닿는 곳: 바닥에 놓인 칸이 ${floor}칸이므로 그 위에 올린 쌓기나무 ${eq(`18-${floor}=${up}`)}(개)마다 한 곳씩 ${eq(String(up))}곳입니다.`)
        + p(`옆으로 맞닿는 곳: 1층은 뒷줄 3곳, 가운데 줄 3곳, 앞줄 1곳, 뒷줄과 가운데 줄 사이 4곳, 가운데 줄과 앞줄 사이 2곳으로 ${eq(String(L[0]))}곳, 2층은 뒷줄 3곳, 뒷줄과 가운데 줄 사이 2곳으로 ${eq(String(L[1]))}곳, 3층은 두 쌓기나무가 떨어져 있어 ${eq(String(L[2]))}곳입니다.`)
        + p(`따라서 양면테이프는 ${eq(`${up}+${L[0]}+${L[1]}=${tot}`)}(장) 필요합니다.`)
    };
  }

  // ---------- PDF 39쪽 예제 6-2, 6-4 ----------
  {
    const H = [[2, 3, 1], [2, 1, 0], [1, 1, 0]];
    paintFix("6-2i-u3-p39-example-6-2", meta(39, "example", "예제 6-2", G6, "쌓기나무 11개 입체도형의 색칠된 면의 수별 개수"),
      "11개의 쌓기나무를 이용하여 다음과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
      H, isoFig(H, { U: 30, max: 200, aria: "쌓기나무 11개로 만든 입체도형" }),
      "6-2-u3-e3-exploration",
      (v, n) => paintSol("풀이 기준: 위에서 본 모양에 쌓은 개수를 뒷줄부터 쓰면 2, 3, 1 / 2, 1, 0 / 1, 1, 0입니다. (2+3+1+2+1+1+1=11)", v, n));
  }
  {
    const H = [[4, 3, 2], [4, 2, 1], [2, 1, 0], [1, 0, 0]];
    paintFix("6-2i-u3-p39-example-6-4", meta(39, "example", "예제 6-4", G6, "쌓기나무 20개로 만든 계단 모양의 색칠된 면의 수별 개수"),
      "20개의 쌓기나무를 이용하여 다음과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
      H, isoFig(H, { U: 26, max: 210, aria: "쌓기나무 20개로 만든 계단 모양" }),
      "6-2-u3-e3-exploration",
      (v, n) => paintSol("풀이 기준: 위에서 본 모양에 쌓은 개수를 뒷줄부터 쓰면 4, 3, 2 / 4, 2, 1 / 2, 1, 0 / 1, 0, 0입니다. (9+7+3+1=20) 그림에서 칸마다 맨 위 쌓기나무가 모두 보이므로 가려진 칸은 없습니다.", v, n));
  }

  // ---------- PDF 40쪽 Mission 1, 4, 5, 6 ----------
  {
    const H = [[0, 2, 2], [2, 3, 0], [2, 0, 0]];
    paintFix("6-2i-u3-p40-mission-1", meta(40, "mission", "Mission 1", G6, "쌓기나무 11개 입체도형의 색칠된 면의 수별 개수"),
      "11개의 쌓기나무를 이용하여 오른쪽과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
      H, isoFig(H, { U: 30, max: 200, aria: "쌓기나무 11개로 만든 입체도형" }),
      "6-2-u3-e3-exploration",
      (v, n) => paintSol("풀이 기준: 위에서 본 모양에 쌓은 개수를 뒷줄부터 쓰면 0, 2, 2 / 2, 3, 0 / 2, 0, 0입니다. (2+2+2+3+2=11) 칸마다 맨 위 쌓기나무가 모두 보이므로 가려진 칸은 없습니다.", v, n));
  }
  {
    const H = [[0, 0, 2, 2], [1, 3, 1, 0], [0, 1, 0, 0]];
    paintFix("6-2i-u3-p40-mission-4", meta(40, "mission", "Mission 4", G6, "쌓기나무 10개 입체도형의 색칠된 면의 수별 개수"),
      "10개의 쌓기나무를 이용하여 오른쪽과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
      H, isoFig(H, { U: 30, max: 210, aria: "쌓기나무 10개로 만든 입체도형" }),
      "6-2-u3-e3-exploration",
      (v, n) => paintSol("풀이 기준: 위에서 본 모양에 쌓은 개수를 뒷줄부터 쓰면 0, 0, 2, 2 / 1, 3, 1, 0 / 0, 1, 0, 0입니다. (2+2+1+3+1+1=10) 칸마다 맨 위 쌓기나무가 모두 보이므로 가려진 칸은 없습니다.", v, n));
  }
  {
    const H = [[3, 3, 3], [3, 1, 2], [2, 0, 0]];
    paintFix("6-2i-u3-p40-mission-5", meta(40, "mission", "Mission 5", G6, "쌓기나무 17개 입체도형의 색칠된 면의 수별 개수"),
      "17개의 쌓기나무를 이용하여 오른쪽과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
      H, isoFig(H, { proj: { O: [0, 0], ex: [27.3, 11.6], ed: [26.4, -13.2], ez: [0, 30] }, max: 200, aria: "쌓기나무 17개로 만든 입체도형" }),
      "6-2-u3-e3-exploration",
      (v, n) => paintSol("풀이 기준: 위에서 본 모양에 쌓은 개수를 뒷줄부터 쓰면 3, 3, 3 / 3, 1, 2 / 2, 0, 0입니다. (9+6+2=17) 칸마다 맨 위 쌓기나무가 모두 보이므로 가려진 칸은 없습니다.", v, n));
  }
  {
    const H = [[4, 4, 4, 4], [4, 3, 3, 3], [4, 3, 2, 2], [4, 3, 2, 1]];
    const floorGrid = g => {
      const P = g.P, gz = -3.2, U = g.U; let b = "", y1 = g.maxY;
      const L = (a, c, dash) => { const s = `<path d="M${fmt(a[0])} ${fmt(a[1])}L${fmt(c[0])} ${fmt(c[1])}" stroke-width="${dash ? 1 : 1.3}"${dash ? ` stroke-dasharray="2 2.6"` : ""}/>`; y1 = Math.max(y1, a[1], c[1]); return s; };
      for (let k = 0; k <= 4; k++) { b += L(P(k, 0, gz), P(k, 4, gz)); b += L(P(0, k, gz), P(4, k, gz)); }
      b += L(P(0, 0, 0), P(0, 0, gz), 1) + L(P(4, 0, 0), P(4, 0, gz), 1) + L(P(4, 4, 0), P(4, 4, gz), 1);
      return { body: b, box: [g.minX, g.minY, g.maxX, y1] };
    };
    paintFix("6-2i-u3-p40-mission-6", meta(40, "mission", "Mission 6", G6, "쌓기나무 50개로 만든 모양의 색칠된 면의 수별 개수"),
      "쌓기나무 50개로 다음과 같은 모양을 만들었다. 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.",
      H, isoFig(H, { U: 26, max: 190, extra: floorGrid, aria: "쌓기나무 50개로 만든 모양과 바닥의 4×4 칸" }),
      "6-2-u3-e3-exploration",
      (v, n) => paintSol("풀이 기준: 바닥은 4×4 칸이고, 위에서 본 모양에 쌓은 개수를 뒷줄부터 쓰면 4, 4, 4, 4 / 4, 3, 3, 3 / 4, 3, 2, 2 / 4, 3, 2, 1입니다. (16+13+11+10=50) 칸마다 맨 위 쌓기나무가 보이고 개수가 50개로 맞으므로 안쪽에 빈 곳은 없습니다.", v, n));
  }

  if (window.__U3LOCKB_DEV) window.__U3LOCKB = { R, paintCount };
})();
