// 2026-12-21: 일품 6-2 · 3단원 공간과 입체 — 본책 PDF 29~40쪽(인쇄 32~43쪽): 개념탐구 1~6, 예제, Mission 원문.
// 틀은 source-6-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM62 에 항목을 넣는다).
// 키: 6-2i-u3-p{교재 PDF 쪽}-{exploration|example|mission}-{번호}. 인쇄 쪽 = PDF 쪽 + 3.
// 출판사 답지가 없어 답·풀이는 직접 풀고, 다른 방법(프로그램으로 모든 경우 세기·역산)으로 한 번 더 확인했다.
// 쌓기나무 그림은 쌓은 높이표(뒷줄→앞줄, 왼쪽→오른쪽)에서 그려 흑백으로 만든다. 위·앞·옆 모양 그리기 답은 answerVisual 에 정답 그림을 둔다.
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

  // ================= PDF 29쪽 (인쇄 32쪽) =================
  const meta = (pdf, section, label, group, name) => ({ unit: 3, pdfPage: pdf, printedPage: pdf + 3, label, section, group, name });
  const G1 = "개념탐구 1 위, 앞, 옆에서 본 모양";
  // 예제 1-2
  {
    const H = [[3, 0, 0], [1, 1, 2], [0, 1, 0]];
    R["6-2i-u3-p29-example-1-2"] = {
      ...meta(29, "example", "예제 1-2", G1, "위·앞·옆 모양을 보고 쌓기나무 모양 그리기"),
      prompt: p("쌓기나무 8개로 쌓은 모양 중에서 위, 앞, 옆에서 본 모양이 다음과 같은 모양을 점 격자에 그려 보세요.")
        + viewsRow([
          { label: "위", html: gridSvg(5, 5, [[1, 1], [1, 2], [2, 2], [3, 2], [2, 3]], { cell: 26, aria: "위에서 본 모양" }), after: `<div style="display:flex;justify-content:space-between;align-items:center;margin:4px 0 0 0"><span>${badge("앞")}</span><span>${badge("옆")}</span></div>` },
          { label: "앞", html: gridSvg(5, 5, [[1, 1], [1, 2], [1, 3], [2, 3], [3, 2], [3, 3]], { cell: 26, aria: "앞에서 본 모양" }) },
          { label: "옆", html: gridSvg(5, 5, [[3, 1], [3, 2], [3, 3], [2, 2], [2, 3], [1, 3]], { cell: 26, aria: "옆에서 본 모양" }) }
        ]) + dotPaper(),
      answer: "그림 참조 (뒤쪽 한 칸 3개, 가운데 줄 왼쪽에서부터 1개·1개·2개, 맨 앞 한 칸 1개)",
      answerVisual: dotFigure(H, 4, 12),
      solution: p(`위에서 본 모양에 쌓기나무가 있는 칸은 5칸입니다. 앞에서 본 모양의 왼쪽 줄은 3층, 가운데 줄은 1층, 오른쪽 줄은 2층이고, 옆에서 본 모양은 앞줄부터 1층, 2층, 3층입니다.`)
        + p(`맨 뒤쪽 칸은 옆에서 본 모양의 가장 높은 줄(3층)이고 앞에서 본 모양의 왼쪽 줄(3층)이므로 쌓기나무 3개입니다. 맨 앞 칸은 옆에서 본 모양의 첫 줄이 1층이므로 1개입니다.`)
        + p(`가운데 줄은 오른쪽 칸이 2개이고, 가운데 칸은 앞에서 본 가운데 줄이 1층이므로 1개입니다. 모두 ${eq("8")}개이므로 가운데 줄 왼쪽 칸은 ${eq("8-3-1-2-1=1")}(개)입니다. 이렇게 쌓은 모양은 정답 그림과 같습니다.`)
    };
  }
  // 예제 1-3
  {
    const T = [[null, 3, null, null], [3, 2, 3, null], [2, 1, 1, 2]];
    const H = T.map(r => r.map(v => v || 0));
    R["6-2i-u3-p29-example-1-3"] = {
      ...meta(29, "example", "예제 1-3", G1, "위에서 본 모양의 수로 앞·옆 모양 그리기"),
      prompt: p("다음 그림에서 □ 안의 수는 위에서 본 모양의 각 칸에 그 곳에 쌓아 올릴 쌓기나무의 개수입니다. 완성된 모양에서 이 입체도형을 앞과 오른쪽 옆에서 본 그림을 각각 그려 보세요.")
        + viewsRow([
          { html: numTable(T, { right: { row: 1, text: "옆" }, bottom: { col: 1, text: "앞" } }) },
          { label: "앞", html: gridSvg(5, 5, [], { cell: 26, aria: "앞에서 본 모양을 그리는 칸" }) },
          { label: "옆", html: gridSvg(5, 5, [], { cell: 26, aria: "옆에서 본 모양을 그리는 칸" }) }
        ], { gap: 24 }),
      answer: "앞: 왼쪽부터 3칸, 3칸, 3칸, 2칸 높이 / 옆: 왼쪽부터 2칸, 3칸, 3칸 높이 (그림 참조)",
      answerVisual: viewsRow([
        { label: "앞", html: heightGrid(frontView(H), { cols: 5, rows: 5, cell: 26, aria: "앞에서 본 모양" }) },
        { label: "옆", html: heightGrid(sideView(H), { cols: 5, rows: 5, cell: 26, aria: "옆에서 본 모양" }) }
      ]),
      solution: p(`앞에서 보면 각 세로줄에서 가장 높게 쌓인 층이 보입니다. 왼쪽 줄부터 ${eq("3, 3, 3, 2")}층이므로 앞에서 본 모양은 3칸, 3칸, 3칸, 2칸 높이입니다.`)
        + p(`오른쪽 옆에서 보면 앞쪽 줄부터 가로줄에서 가장 높게 쌓인 층이 보입니다. 앞줄은 ${eq("2")}층, 가운데 줄은 ${eq("3")}층, 뒷줄은 ${eq("3")}층이므로 옆에서 본 모양은 왼쪽부터 2칸, 3칸, 3칸 높이입니다.`)
    };
  }

  // ================= PDF 30쪽 (인쇄 33쪽) — Mission 1~8 =================
  const G2 = "개념탐구 2 쌓기나무의 개수", G3 = "개념탐구 3 쌓기나무 개수의 최대와 최소", G4 = "개념탐구 4 여러 가지 문제", G5 = "개념탐구 5 색칠된 면의 개수 ①", G6 = "개념탐구 6 색칠된 면의 개수 ②";
  const blank = (c, r, aria) => gridSvg(c, r, [], { cell: 26, aria });
  // Mission 1
  {
    const H = [[3, 2], [2, 0], [1, 0]];
    R["6-2i-u3-p30-mission-1"] = {
      ...meta(30, "mission", "Mission 1", G1, "위·앞·옆 모양을 보고 쌓기나무 모양 그리기"),
      prompt: p("위, 앞, 옆에서 본 모양이 다음과 같을 때 쌓은 쌓기나무의 모양을 그려 보세요.")
        + viewsRow([
          { label: "위", html: gridSvg(5, 5, [[2, 1], [3, 1], [2, 2], [2, 3]], { cell: 24, aria: "위에서 본 모양" }), after: `<div style="display:flex;justify-content:space-between;align-items:center">${badge("앞")}${badge("옆")}</div>` },
          { label: "앞", html: heightGrid([3, 2], { cols: 5, rows: 5, dx: 3, cell: 24, aria: "앞에서 본 모양" }) },
          { label: "옆", html: heightGrid([1, 2, 3], { cols: 5, rows: 5, dx: 1, cell: 24, aria: "옆에서 본 모양" }) }
        ]) + dotPaper(),
      answer: "그림 참조 (맨 뒤 줄은 왼쪽부터 3개·2개, 가운데 줄 왼쪽 칸 2개, 맨 앞 줄 왼쪽 칸 1개)",
      answerVisual: dotFigure(H, 4, 12),
      solution: p(`위에서 본 모양에서 쌓기나무가 있는 칸은 4칸입니다. 앞에서 본 모양은 왼쪽 줄이 3층, 오른쪽 줄이 2층이고, 옆에서 본 모양은 앞줄부터 1층, 2층, 3층입니다.`)
        + p(`맨 앞 칸은 옆에서 본 모양의 첫 줄이 1층이므로 1개, 가운데 칸은 2층이므로 2개, 맨 뒷줄은 3층입니다. 맨 뒷줄의 오른쪽 칸은 앞에서 본 오른쪽 줄이 2층이므로 2개이고, 왼쪽 칸은 3개입니다. 모두 ${eq("1+2+3+2=8")}(개)입니다.`)
    };
  }
  // Mission 3
  {
    const H = [[1, 3, 0], [2, 1, 0], [1, 2, 1]];
    const fv = frontView(H), sv = sideView(H);
    R["6-2i-u3-p30-mission-3"] = {
      ...meta(30, "mission", "Mission 3", G1, "위에서 본 모양의 수로 앞·옆 모양 그리기"),
      prompt: p("다음 그림에서 □ 안의 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 개수입니다. 이 쌓기나무 모양을 앞과 옆에서 본 모양을 각각 그려 보세요.")
        + viewsRow([
          { html: numTable([[1, 3], [2, 1], [1, 2, 1]], { right: { row: 1, text: "옆" }, bottom: { col: 1, text: "앞" } }) },
          { label: "앞", html: blank(5, 5, "앞에서 본 모양을 그리는 칸") },
          { label: "옆", html: blank(5, 5, "옆에서 본 모양을 그리는 칸") }
        ], { gap: 24 }),
      answer: "앞: 왼쪽부터 2칸, 3칸, 1칸 높이 / 옆: 왼쪽부터 2칸, 2칸, 3칸 높이 (그림 참조)",
      answerVisual: viewsRow([
        { label: "앞", html: heightGrid(fv, { cols: 5, rows: 5, cell: 26, aria: "앞에서 본 모양" }) },
        { label: "옆", html: heightGrid(sv, { cols: 5, rows: 5, cell: 26, aria: "옆에서 본 모양" }) }
      ]),
      solution: p(`앞에서 보면 각 세로줄에서 가장 높게 쌓인 층이 보입니다. 왼쪽 줄부터 ${eq("2, 3, 1")}층이므로 앞에서 본 모양은 2칸, 3칸, 1칸 높이입니다.`)
        + p(`오른쪽 옆에서 보면 앞쪽 줄부터 가로줄에서 가장 높게 쌓인 층이 보입니다. 앞줄은 ${eq("2")}층, 가운데 줄은 ${eq("2")}층, 뒷줄은 ${eq("3")}층이므로 옆에서 본 모양은 왼쪽부터 2칸, 2칸, 3칸 높이입니다.`)
    };
  }
  // Mission 4
  R["6-2i-u3-p30-mission-4"] = {
    ...meta(30, "mission", "Mission 4", G1, "위·앞·옆 모양이 모두 같은 입체도형"),
    prompt: p("쌓기나무 6개를 이용하여 위, 앞, 오른쪽 옆에서 본 모양이 모두 같은 입체도형을 만들었을 때, 이 입체도형을 위에서 본 모양을 그려 보세요.")
      + row([blank(5, 5, "위에서 본 모양을 그리는 칸")]),
    answer: "한 변이 쌓기나무 2개 길이인 정사각형 모양 (그림 참조)",
    answerVisual: row([gridSvg(5, 5, [[1, 2], [2, 2], [1, 3], [2, 3]], { cell: 26, aria: "위에서 본 모양" })]),
    solution: p(`앞에서 본 모양은 쌓기나무가 바닥에 놓여 있으므로 아래에서부터 쌓인 모양이고, 위에서 본 모양과 같아야 합니다. 이런 모양 가운데 쌓기나무 6개로 만들 수 있는 것은 위에서 본 모양이 한 변이 2칸인 정사각형(4칸)인 경우입니다.`)
      + p(`가운데 두 칸에 2개씩, 나머지 두 칸에 1개씩 쌓으면 앞, 옆, 위에서 본 모양이 모두 한 변이 2칸인 정사각형 모양이 되고, 쌓기나무는 ${eq("2+2+1+1=6")}(개)입니다.`)
  };
  // Mission 5
  {
    const H = [[0, 0, 3], [2, 2, 2], [1, 1, 0]];
    const T = [[2, 1], [0, 2], [1, 2], [0, 3], [1, 3]];
    R["6-2i-u3-p30-mission-5"] = {
      ...meta(30, "mission", "Mission 5", G1, "위·옆 모양으로 앞에서 본 모양 그리기"),
      prompt: p("쌓기나무 11개로 쌓은 모양을 위와 옆에서 본 모양입니다. 이 모양을 앞에서 본 모양을 빈 곳에 그려 보세요.")
        + viewsRow([
          { label: "위", html: gridSvg(4, 4, [[2, 1], [0, 2], [1, 2], [2, 2], [0, 3], [1, 3]], { cell: 26, aria: "위에서 본 모양" }), after: `<div style="display:flex;justify-content:space-between;align-items:center">${badge("앞")}${badge("옆")}</div>` },
          { label: "앞", html: blank(4, 4, "앞에서 본 모양을 그리는 칸") },
          { label: "옆", html: heightGrid([1, 2, 3], { cols: 4, rows: 4, cell: 26, aria: "옆에서 본 모양" }) }
        ]),
      answer: "왼쪽부터 2칸, 2칸, 3칸 높이 (그림 참조)",
      answerVisual: row([heightGrid(frontView(H), { cols: 4, rows: 4, cell: 26, aria: "앞에서 본 모양" })]),
      solution: p(`옆에서 본 모양에서 앞줄부터 높이가 1층, 2층, 3층입니다. 맨 앞줄(위에서 본 모양의 맨 아랫줄) 두 칸은 1개씩, 맨 뒷줄 한 칸은 3개입니다.`)
        + p(`가운데 줄은 3칸이고 가장 높은 층이 2층이며 모두 ${eq("11")}개이므로 가운데 줄의 합은 ${eq("11-2-3=6")}(개)입니다. 3칸의 합이 6이고 각 칸이 2개 이하이므로 가운데 줄 세 칸은 모두 2개입니다.`)
        + p(`앞에서 보면 왼쪽 줄부터 ${eq("2, 2, 3")}층이므로 앞에서 본 모양은 2칸, 2칸, 3칸 높이입니다.`)
    };
  }

  // 읽지 못한 그림이 있어 보류하는 문항(문제 글만 남김, 정답 없음)
  const held = (m, text, why) => ({ ...m, prompt: p(text), answer: "", solution: "", hold: true, holdReason: why });
  const labelBadge = t => `<div style="margin-bottom:2px;text-align:center">${t}</div>`;

  // ================= PDF 31쪽 (인쇄 34쪽) =================
  R["6-2i-u3-p31-exploration-2"] = held(meta(31, "exploration", "개념탐구 2", G2, "쌓기나무를 더 쌓아 직육면체·정육면체 만들기"),
    "오른쪽 쌓기나무 모양에 쌓기나무를 더 쌓아서 정희는 가장 작은 직육면체 모양을, 자영이는 가장 작은 정육면체 모양을 만들려고 한다. 사용한 쌓기나무의 개수는 누가 몇 개 더 많은가?",
    "입체 그림의 가려진 부분의 쌓기나무 개수를 하나로 정할 수 없어 보류");
  // 예제 2-1
  {
    const topC = [[2, 0], [3, 0], [2, 1], [0, 2], [1, 2], [2, 2], [3, 2], [1, 3]];
    R["6-2i-u3-p31-example-2-1"] = {
      ...meta(31, "example", "예제 2-1", G2, "위·앞·옆 모양으로 쌓기나무 개수 구하기"),
      prompt: p("쌓기나무로 쌓은 모양을 위, 앞, 오른쪽 옆에서 본 모양입니다. 사용된 쌓기나무의 개수를 구하세요.")
        + viewsRow([
          { label: "위", html: gridSvg(4, 4, topC, { cell: 24, aria: "위에서 본 모양" }) },
          { label: "앞", html: heightGrid([1, 2, 4, 2], { cols: 4, rows: 4, cell: 24, aria: "앞에서 본 모양" }) },
          { label: "옆", html: heightGrid([1, 4, 3, 1], { cols: 4, rows: 4, cell: 24, aria: "오른쪽 옆에서 본 모양" }) }
        ]),
      answer: "15개",
      solution: p(`위에서 본 모양의 칸 수는 8칸이고, 각 칸에 쌓은 개수를 앞과 옆에서 본 모양으로 구합니다.`)
        + p(`옆에서 본 모양은 앞줄부터 ${eq("1, 4, 3, 1")}층이므로 맨 앞줄 한 칸은 1개, 맨 뒷줄 두 칸은 1개씩, 뒤에서 두 번째 줄의 한 칸은 3개입니다. 앞에서 본 모양의 왼쪽 줄은 1층, 둘째 줄은 2층이므로 가운데 앞줄의 두 칸은 1개와 2개입니다.`)
        + p(`그러면 앞에서 본 모양의 셋째 줄에서 4층이 나오는 칸과 넷째 줄 ${eq("2")}개인 칸이 정해집니다. 쌓기나무는 모두 ${eq("1+1+1+3+1+2+4+2=15")}(개)입니다.`)
    };
  }
  // 예제 2-2
  {
    const ga = [[null, 2], [null, 5, 3, 1], [1, 3, 2], [2, 1, 1]], na = [[1, 3, 2], [3, 4], [3, 1, 3, 2], [2]], da = [[1], [3, 1], [4, 2, 1], [2, 4, 3, 1]];
    R["6-2i-u3-p31-example-2-2"] = {
      ...meta(31, "example", "예제 2-2", G2, "3층에 쌓인 쌓기나무의 개수 비교"),
      prompt: p("오른쪽 쌓기나무 모양을 위에서 본 그림에서 □ 안의 숫자는 그 곳에 쌓아 올린 쌓기나무의 개수입니다. 3층에 있는 쌓기나무의 개수가 많은 순서대로 기호를 쓰세요.")
        + viewsRow([{ html: numTable(ga, { aria: "가를 위에서 본 모양" }), after: "가" }, { html: numTable(na, { aria: "나를 위에서 본 모양" }), after: "나" }, { html: numTable(da, { aria: "다를 위에서 본 모양" }), after: "다" }], { gap: 30 }),
      answer: "나, 다, 가",
      solution: p(`3층에 쌓기나무가 있는 칸은 3 이상의 수가 적힌 칸입니다.`)
        + p(`가는 ${eq("5, 3, 3")}으로 3칸, 나는 ${eq("3, 3, 4, 3, 3")}으로 5칸, 다는 ${eq("3, 4, 4, 3")}으로 4칸입니다.`)
        + p(`따라서 3층에 있는 쌓기나무가 많은 순서는 나(5개), 다(4개), 가(3개)입니다.`)
    };
  }
  R["6-2i-u3-p31-example-2-3"] = held(meta(31, "example", "예제 2-3", G2, "두 쌓기나무 모양의 개수 차"),
    "가와 나에 사용된 쌓기나무 수의 차는 몇 개인지 구하여라.", "입체 그림의 가려진 쌓기나무를 하나로 정할 수 없어 보류");
  // 예제 2-4
  {
    const cells = [];
    for (let x = 0; x < 3; x++) for (let d = 0; d < 3; d++) cells.push([x, d, 0]);
    for (let x = 1; x < 3; x++) for (let d = 0; d < 2; d++) cells.push([x, d, 1]);
    cells.push([1, 1, 2]);
    const fig = isoFig(null, {
      cells, U: 36, aria: "5층, 4층, 3층까지 쌓은 쌓기나무 모양", max: 330,
      extra: g => {
        const P = g.P, R0 = g.maxX + 26;
        const lab = (txt, pt) => `<path d="M${fmt(R0 - 4)} ${fmt(pt[1])}L${fmt(pt[0] + 3)} ${fmt(pt[1])}" stroke-width="1"/><path d="M${fmt(pt[0] + 3)} ${fmt(pt[1])}l5 -3M${fmt(pt[0] + 3)} ${fmt(pt[1])}l5 3" stroke-width="1"/>` + tx(R0 + 12, pt[1], txt, 13);
        const p5 = P(2, 1.5, 2.5), p4 = P(3, 1.5, 1.5), p3 = P(3, 2.5, 0.5), b = P(3, 0, 0);
        const body = lab("5층", p5) + lab("4층", p4) + lab("3층", p3) + `<path d="M${fmt(b[0])} ${fmt(b[1] + 6)}v34" stroke-dasharray="2 4" stroke-width="1.6"/>`;
        return { body, box: [g.minX, g.minY, R0 + 28, g.maxY + 42] };
      }
    });
    R["6-2i-u3-p31-example-2-4"] = {
      ...meta(31, "example", "예제 2-4", G2, "겹겹이 쌓은 쌓기나무에서 보이지 않는 개수"),
      prompt: p("쌓기나무를 일정한 규칙으로 1층부터 5층까지 쌓았다. 만들어진 모양에서 어느 방향에서도 보이지 않는 쌓기나무는 모두 몇 개인가? (단, 아래 방향에서도 쌓기나무가 보인다.)") + fig,
      answer: "5개",
      solution: p(`풀이 기준: 5층은 1개, 4층은 가로·세로 2개씩, 3층은 3개씩으로 한 층씩 가로·세로가 1개씩 늘어나므로 2층은 4개씩, 1층은 5개씩 쌓은 모양입니다. 아래 방향에서도 보이므로 1층의 쌓기나무는 모두 보입니다.`)
        + p(`2층과 3층에서는 바깥쪽에 놓인 쌓기나무는 옆에서 보이고, 가운데에 놓인 쌓기나무는 위의 층에 덮여 보이지 않습니다. 3층은 가운데 ${eq("1")}개, 2층은 가운데 ${eq("2×2=4")}(개)입니다. 4층은 모두 바깥쪽이고 5층은 위에서 보입니다.`)
        + p(`보이지 않는 쌓기나무는 모두 ${eq("1+4=5")}(개)입니다.`)
    };
  }

  // ================= PDF 32쪽 (인쇄 35쪽) — Mission =================
  // Mission 1
  R["6-2i-u3-p32-mission-1"] = {
    ...meta(32, "mission", "Mission 1", G2, "위·앞·옆 모양에 맞게 쌓을 때 필요한 개수"),
    prompt: p("위, 앞, 오른쪽 옆에서 본 모양이 다음과 같도록 쌓기나무로 쌓을 때, 쌓기나무는 몇 개가 필요한가요?")
      + viewsRow([
        { label: "위", html: gridSvg(3, 2, [[0, 0], [1, 0], [2, 0], [1, 1], [2, 1]], { cell: 30, aria: "위에서 본 모양" }) },
        { label: "앞", html: heightGrid([2, 3, 2], { cols: 3, rows: 3, cell: 30, aria: "앞에서 본 모양" }) },
        { label: "옆", html: heightGrid([1, 3], { cols: 2, rows: 3, cell: 30, aria: "오른쪽 옆에서 본 모양" }) }
      ]),
    answer: "9개",
    solution: p(`앞줄 두 칸은 오른쪽 옆에서 본 모양의 앞줄이 1층이므로 1개씩입니다. 뒷줄은 가장 높은 층이 3층입니다.`)
      + p(`앞에서 본 모양의 왼쪽 줄은 2층이고 그 줄에는 뒷줄 칸 한 개뿐이므로 2개, 오른쪽 줄도 2층이고 앞줄 칸이 1개이므로 뒷줄 칸은 2개입니다. 가운데 줄은 3층이고 앞줄 칸이 1개이므로 뒷줄 칸은 3개입니다.`)
      + p(`쌓기나무는 모두 ${eq("2+3+2+1+1=9")}(개)입니다.`)
  };
  // Mission 2
  R["6-2i-u3-p32-mission-2"] = {
    ...meta(32, "mission", "Mission 2", G2, "각 자리에 쌓은 수에서 4층의 개수"),
    prompt: p("□ 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. ㉮와 ㉯에서 4층에 쌓인 쌓기나무는 모두 몇 개인가?")
      + viewsRow([{ html: numTable([[4, 5, 3, 4], [3, 2, 1, 5], [3, null, 2]]), after: "㉮" }, { html: numTable([[null, null, 5], [6, 4, 4], [2, 3, 3, 5], [null, 1, 2]]), after: "㉯" }], { gap: 40 }),
    answer: "9개",
    solution: p(`4층에 쌓기나무가 있는 칸은 4 이상의 수가 적힌 칸입니다.`)
      + p(`㉮에서는 ${eq("4, 5, 4, 5")}로 4칸, ㉯에서는 ${eq("5, 6, 4, 4, 5")}로 5칸입니다. 모두 ${eq("4+5=9")}(개)입니다.`)
  };
  R["6-2i-u3-p32-mission-3"] = held(meta(32, "mission", "Mission 3", G2, "정육면체에서 빼낸 쌓기나무의 개수"),
    "왼쪽 정육면체 모양에서 쌓기나무 몇 개를 뺐더니 오른쪽 모양이 되었다. 뺀 쌓기나무는 몇 개인가?", "오른쪽 입체 그림의 쌓기나무 배치를 하나로 읽을 수 없어 보류");
  // Mission 4
  R["6-2i-u3-p32-mission-4"] = {
    ...meta(32, "mission", "Mission 4", G2, "위·앞·옆 모양에 맞게 만들 수 있는 모양의 개수"),
    prompt: p("위, 앞, 옆에서 본 모양이 다음과 같도록 쌓기나무를 쌓으려고 한다. 쌓기나무 30개로 이 모양을 몇 개 만들 수 있는가?")
      + viewsRow([
        { label: "위", html: gridSvg(4, 4, [[1, 1], [2, 1], [1, 2], [2, 2], [3, 2], [1, 3], [2, 3]], { cell: 26, aria: "위에서 본 모양" }), after: `<div style="display:flex;justify-content:space-between;align-items:center">${badge("앞")}${badge("옆")}</div>` },
        { label: "앞", html: heightGrid([0, 1, 3, 1], { cols: 4, rows: 4, cell: 26, aria: "앞에서 본 모양" }) },
        { label: "옆", html: heightGrid([2, 3, 1], { cols: 4, rows: 4, cell: 26, aria: "옆에서 본 모양" }) }
      ]),
    answer: "3개",
    solution: p(`위에서 본 모양의 칸은 7칸입니다. 앞에서 본 모양의 둘째 줄과 넷째 줄은 1층이므로 그 줄의 칸은 모두 1개씩이고, 셋째 줄은 3층입니다.`)
      + p(`옆에서 본 모양은 앞줄부터 2층, 3층, 1층이므로 셋째 줄의 쌓기나무는 앞에서부터 2개, 3개, 1개입니다. 쌓기나무는 모두 ${eq("1+1+1+2+3+1+1=10")}(개)입니다.`)
      + p(`쌓기나무 30개로 만들 수 있는 모양의 개수는 ${eq("30÷10=3")}(개)입니다.`)
  };
  R["6-2i-u3-p32-mission-5"] = held(meta(32, "mission", "Mission 5", G2, "두 쌓기나무 모양에 쓰인 개수의 차"),
    "가와 나에 사용된 쌓기나무 수의 차는 몇 개인지 구하여라.", "입체 그림의 가려진 쌓기나무를 하나로 정할 수 없어 보류");
  // Mission 6
  {
    R["6-2i-u3-p32-mission-6"] = {
      ...meta(32, "mission", "Mission 6", G2, "규칙에 따라 쌓은 모양의 개수"),
      prompt: p("□ 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 다음과 같은 규칙에 따라 쌓기나무를 쌓을 때 10번째에 올 모양의 쌓기나무는 몇 개인가?")
        + viewsRow([
          { html: numTable([[1, 1], [3, 2], [null, 3, 1]]), after: "첫 번째" },
          { html: numTable([[1, 2], [3, 4], [null, 4, 1]]), after: "두 번째" },
          { html: numTable([[1, 3], [3, 6], [null, 5, 1]]), after: "세 번째" }
        ], { gap: 30 }),
      answer: "47개",
      solution: p(`번째 수를 ${eq("□")}라 하면 왼쪽 위 칸은 항상 ${eq("1")}, 오른쪽 위 칸은 ${eq("□")}, 가운데 줄의 왼쪽 칸은 항상 ${eq("3")}, 오른쪽 칸은 ${eq("□×2")}, 맨 아랫줄의 왼쪽 칸은 ${eq("□+2")}, 오른쪽 칸은 항상 ${eq("1")}입니다.`)
        + p(`${eq("□")}번째 모양의 쌓기나무는 ${eq("1+□+3+□×2+(□+2)+1=□×4+7")}(개)입니다. 10번째는 ${eq("10×4+7=47")}(개)입니다.`)
    };
  }
  // Mission 7
  R["6-2i-u3-p32-mission-7"] = {
    ...meta(32, "mission", "Mission 7", G3, "가장 작은 정육면체를 만들 때 가장 적게 필요한 개수"),
    prompt: p("다음은 쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 모양이다. 여기에 쌓기나무를 더 쌓아 가장 작은 정육면체 모양으로 쌓으려고 할 때, 가장 적게 필요한 쌓기나무는 몇 개인가?")
      + viewsRow([
        { label: "위", html: gridSvg(5, 3, [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [3, 2]], { cell: 26, aria: "위에서 본 모양" }), after: `<div style="display:flex;justify-content:space-between;align-items:center">${badge("앞")}${badge("옆")}</div>` },
        { label: "앞", html: heightGrid([4, 4, 5, 5, 1], { cols: 5, rows: 5, cell: 26, aria: "앞에서 본 모양" }) },
        { label: "옆", html: heightGrid([5, 4, 4], { cols: 3, rows: 5, cell: 26, aria: "옆에서 본 모양" }) }
      ]),
    answer: "78개",
    solution: p(`풀이 기준: 주어진 모양은 앞에서 가로 5칸, 높이 5층, 위에서 세로 3칸이므로 가장 작은 정육면체는 한 모서리가 5개인 정육면체이고, 쌓기나무는 ${eq("5×5×5=125")}(개)가 필요합니다. 더 쌓는 개수를 가장 적게 하려면 처음 모양에 쌓기나무가 가장 많이 있어야 합니다.`)
      + p(`각 칸에는 앞에서 본 그 줄의 층수와 옆에서 본 그 줄의 층수 중 작은 수만큼 쌓을 수 있습니다. 뒷줄은 ${eq("4+4+4+4+1=17")}, 가운데 줄은 ${eq("4+4+4=12")}, 앞줄은 ${eq("4+4+5+5=18")}이므로 가장 많을 때의 쌓기나무는 ${eq("17+12+18=47")}(개)입니다.`)
      + p(`더 필요한 쌓기나무는 가장 적게 ${eq("125-47=78")}(개)입니다.`)
  };
  // Mission 8
  {
    const H8 = [[1, 1, 1, 1, 1], [3, 2, 1, 1, 3], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1]];
    const cell = 18;
    const g7 = (filled, title) => `<div style="text-align:center"><div style="font-size:13px;margin-bottom:2px">&lt;${title}&gt;</div>${gridSvg(7, 7, filled, { cell, aria: title })}</div>`;
    const topF = []; for (let c = 1; c <= 5; c++) for (let r = 1; r <= 5; r++) topF.push([c, r]);
    R["6-2i-u3-p32-mission-8"] = {
      ...meta(32, "mission", "★Jump★ Mission 8", G3, "쌓기나무로 쌓은 모양의 겉넓이"),
      prompt: p("★Jump★ 다음은 한 모서리의 길이가 2cm인 쌓기나무 30개로 쌓은 모양을 위, 앞, 오른쪽 옆에서 본 것이다. 이 도형의 겉넓이를 구하세요.")
        + row([
          g7(topF, "위에서 본 모양"),
          `<div style="text-align:center"><div style="font-size:13px;margin-bottom:2px">&lt;앞에서 본 모양&gt;</div>${heightGrid([3, 2, 1, 1, 3], { cols: 7, rows: 7, dx: 1, cell, aria: "앞에서 본 모양" })}</div>`,
          `<div style="text-align:center"><div style="font-size:13px;margin-bottom:2px">&lt;옆에서 본 모양&gt;</div>${heightGrid([1, 3, 1, 1, 1], { cols: 7, rows: 7, dx: 1, cell, aria: "옆에서 본 모양" })}</div>`
        ], 14),
      answer: "352cm²",
      solution: p(`풀이 기준: 한 모서리가 2cm인 쌓기나무 한 면의 넓이는 ${eq("2×2=4")}(cm²)입니다.`)
        + p(`위에서 본 모양이 5칸×5칸이고 쌓기나무가 30개이므로 25칸 위에 5개를 더 쌓은 모양입니다. 앞에서 본 모양은 왼쪽부터 3층, 2층, 1층, 1층, 3층이고 옆에서 본 모양은 앞줄부터 1층, 3층, 1층, 1층, 1층이므로 앞에서 둘째 줄의 다섯 칸이 3층, 2층, 1층, 1층, 3층이고 나머지는 모두 1층입니다.`)
        + p(`위와 아래에서 보이는 면은 각각 25개이므로 ${eq("25×2=50")}(개)입니다. 앞에서 보이는 면은 ${eq("3+2+1+1+3=10")}(개), 뒤에서 보이는 면도 10개이므로 앞뒤의 면은 ${eq("10×2=20")}(개)입니다.`)
        + p(`왼쪽과 오른쪽의 면은 높이가 다른 둘째 줄에서 왼쪽을 향한 면이 ${eq("3+2=5")}(개), 오른쪽을 향한 면이 ${eq("3+1+1=5")}(개)이고, 나머지 네 줄은 줄마다 왼쪽과 오른쪽에 1개씩 ${eq("2×4=8")}(개)이므로 모두 ${eq("5+5+8=18")}(개)입니다.`)
        + p(`겉면의 쌓기나무 면은 모두 ${eq("50+20+18=88")}(개)이므로 겉넓이는 ${eq("88×4=352")}(cm²)입니다.`)
    };
  }

  // ================= PDF 33쪽 (인쇄 36쪽) =================
  {
    R["6-2i-u3-p33-exploration-3"] = {
      ...meta(33, "exploration", "개념탐구 3", G3, "위·앞·옆 모양에 맞게 쌓는 방법의 수"),
      prompt: p("쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 그림을 보고 쌓기나무를 쌓으려고 한다. 쌓기나무를 쌓는 서로 다른 방법은 모두 몇 가지인가?")
        + viewsRow([
          { label: "위", html: gridSvg(5, 5, [[0, 2], [2, 2], [0, 3], [1, 3], [2, 3], [3, 3]], { cell: 24, aria: "위에서 본 모양" }), after: `<div style="display:flex;justify-content:space-between;align-items:center">${badge("앞")}${badge("옆")}</div>` },
          { label: "앞", html: heightGrid([2, 1, 3, 1], { cols: 5, rows: 5, cell: 24, aria: "앞에서 본 모양" }) },
          { label: "옆", html: heightGrid([0, 2, 3], { cols: 5, rows: 5, cell: 24, aria: "옆에서 본 모양" }) }
        ]),
      answer: "5가지",
      solution: p(`위에서 본 모양은 6칸입니다. 앞에서 본 모양은 왼쪽 줄부터 ${eq("2, 1, 3, 1")}층이고, 옆에서 본 모양은 앞줄부터 ${eq("2, 3")}층입니다.`)
        + p(`앞에서 본 둘째 줄과 넷째 줄은 1층이므로 이 줄의 칸은 1개씩입니다. 뒷줄에서 3층이 있어야 하는데 왼쪽 줄은 2층까지이므로 뒷줄의 셋째 칸이 3개입니다.`)
        + p(`나머지 세 칸은 왼쪽 줄의 뒷칸, 왼쪽 줄의 앞칸, 셋째 줄의 앞칸으로 각각 1개 또는 2개입니다. 왼쪽 줄에 2층이 있어야 하고, 앞줄에 2층이 있어야 합니다.`)
        + p(`왼쪽 줄의 앞칸이 2개이면 나머지 두 칸은 각각 1개 또는 2개이므로 ${eq("2×2=4")}(가지)입니다. 왼쪽 줄의 앞칸이 1개이면 왼쪽 줄의 뒷칸과 셋째 줄의 앞칸이 모두 2개여야 하므로 1가지입니다. 모두 ${eq("4+1=5")}(가지)입니다.`)
    };
    R["6-2i-u3-p33-example-3-1"] = held(meta(33, "example", "예제 3-1", G3, "뒤쪽 쌓기나무를 보이지 않게 할 때의 최소·최대 개수"),
      "오른쪽 쌓기나무 모양에서 뒤쪽에 쌓인 쌓기나무는 보이지 않을 수 있다. 쌓기나무가 가장 적게 사용될 때와 가장 많이 사용될 때 쌓기나무는 각각 몇 개인지 구하여라.", "입체 그림의 칸 배치를 하나로 읽을 수 없어 보류");
    R["6-2i-u3-p33-example-3-2"] = {
      ...meta(33, "example", "예제 3-2", G3, "앞·옆 모양에 맞는 쌓기나무의 최대·최소 개수"),
      prompt: p("앞, 옆(오른쪽)에서 본 모양이 다음과 같이 되도록 쌓을 때 필요한 쌓기나무의 최대 개수와 최소 개수를 각각 구하세요.")
        + viewsRow([
          { label: "앞", html: heightGrid([3, 1, 2], { cols: 3, rows: 3, cell: 26, aria: "앞에서 본 모양" }) },
          { label: "옆", html: heightGrid([2, 3], { cols: 2, rows: 3, cell: 26, aria: "오른쪽 옆에서 본 모양" }), after: "(오른쪽)" }
        ], { gap: 40 }),
      answer: "최대 11개, 최소 6개",
      solution: p(`앞에서 본 모양은 왼쪽 줄부터 ${eq("3, 1, 2")}층이고, 오른쪽 옆에서 본 모양은 앞줄부터 ${eq("2, 3")}층입니다.`)
        + p(`가장 많이 쌓을 때는 각 칸에 앞에서 본 층수와 옆에서 본 층수 중 작은 수만큼 쌓습니다. 앞줄은 ${eq("2+1+2=5")}(개), 뒷줄은 ${eq("3+1+2=6")}(개)이므로 최대 ${eq("5+6=11")}(개)입니다.`)
        + p(`가장 적게 쌓을 때는 3층인 곳, 2층인 곳, 1층인 곳을 서로 다른 칸에 한 군데씩만 만들면 됩니다. 뒷줄의 왼쪽 칸에 3개, 앞줄의 오른쪽 칸에 2개, 가운데 줄의 한 칸에 1개를 쌓으면 되므로 최소 ${eq("3+2+1=6")}(개)입니다.`)
    };
    R["6-2i-u3-p33-example-3-3"] = {
      ...meta(33, "example", "예제 3-3", G3, "위에서 본 모양에 쌓는 모든 방법의 수"),
      prompt: p("쌓기나무 10개를 쌓아서 가장 높은 층이 3층인 모양을 만들려고 한다. 위에서 본 모양이 오른쪽 그림과 같이 되도록 쌓는 모든 방법의 수를 구하세요.")
        + row([gridSvg(3, 3, [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [2, 1]], { cell: 36, solid: true, aria: "위에서 본 모양" })]),
      answer: "75가지",
      solution: p(`위에서 본 모양은 6칸이고 각 칸에는 쌓기나무가 1개 이상 있으며, 가장 높은 층이 3층이므로 한 칸에는 많아야 3개입니다. 쌓기나무는 모두 10개이므로, 6칸에 먼저 1개씩 놓고 남은 ${eq("10-6=4")}(개)를 더 쌓습니다.`)
        + p(`한 칸에 더 쌓을 수 있는 개수는 0개, 1개, 2개 중 하나이고 합이 4가 되는 경우를 찾습니다. 2개를 더 쌓는 칸이 2곳이면 ${eq("6×5÷2=15")}(가지), 2개를 더 쌓는 칸이 1곳이고 1개를 더 쌓는 칸이 2곳이면 ${eq("6×10=60")}(가지), 2개를 더 쌓는 칸이 없고 1개씩 4곳이면 ${eq("15")}(가지)입니다.`)
        + p(`이 가운데 가장 높은 층이 3층이 되려면 2개를 더 쌓는 칸이 한 곳 이상 있어야 하므로 ${eq("15+60=75")}(가지)입니다.`)
    };
    R["6-2i-u3-p33-example-3-4"] = {
      ...meta(33, "example", "예제 3-4", G3, "위·앞·옆 모양에 맞는 쌓기나무의 최대·최소 개수"),
      prompt: p("위, 앞, 옆에서 본 모양이 각각 다음과 같을 때, 이것을 만들기 위해 필요한 쌓기나무의 최대 개수와 최소 개수를 각각 구하세요.")
        + viewsRow([
          { label: "위", html: gridSvg(5, 5, [[2, 0], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [1, 3], [2, 3], [3, 3], [2, 4]], { cell: 24, solid: true, aria: "위에서 본 모양" }) },
          { label: "앞", html: heightGrid([1, 3, 5, 3, 1], { cols: 5, rows: 5, cell: 24, solid: true, aria: "앞에서 본 모양" }) },
          { label: "옆", html: heightGrid([1, 4, 5, 3, 1], { cols: 5, rows: 5, cell: 24, solid: true, aria: "오른쪽 옆에서 본 모양" }), after: "(오른쪽)" }
        ]),
      answer: "최대 34개, 최소 24개",
      solution: p(`위에서 본 모양은 13칸입니다. 앞에서 본 모양은 왼쪽 줄부터 ${eq("1, 3, 5, 3, 1")}층이고, 옆에서 본 모양은 앞줄부터 ${eq("1, 4, 5, 3, 1")}층입니다.`)
        + p(`가장 많이 쌓을 때는 각 칸에 앞에서 본 층수와 옆에서 본 층수 중 작은 수만큼 쌓습니다. 뒤에서부터 줄마다 ${eq("1")}, ${eq("3+3+3=9")}, ${eq("1+3+5+3+1=13")}, ${eq("3+4+3=10")}, ${eq("1")}(개)이므로 최대 ${eq("1+9+13+10+1=34")}(개)입니다.`)
        + p(`가장 적게 쌓을 때는 5층, 4층, 3층, 3층인 칸을 한 칸씩만 만들고 나머지 칸은 1개씩 쌓습니다. 가운데 줄의 가운데 칸에 5개, 그 바로 앞 칸에 4개, 뒤에서 둘째 줄의 왼쪽 칸에 3개, 가운데 줄의 오른쪽에서 둘째 칸에 3개를 쌓으면 앞과 옆에서 본 모양이 됩니다. 나머지 9칸은 1개씩이므로 최소 ${eq("5+4+3+3+9=24")}(개)입니다.`)
    };
  }

  // ================= PDF 34쪽 (인쇄 37쪽) — Mission =================
  R["6-2i-u3-p34-mission-1"] = held(meta(34, "mission", "Mission 1", G3, "입체 모양을 만드는 데 사용된 쌓기나무의 최대 개수"),
    "다음 모양을 만들기 위해서 사용된 쌓기나무는 최대 몇 개인가?", "입체 그림의 칸 배치를 하나로 읽을 수 없어 보류");
  // Mission 2
  R["6-2i-u3-p34-mission-2"] = {
    ...meta(34, "mission", "Mission 2", G3, "앞·옆 모양에서 쌓기나무 수의 최댓값과 최솟값의 차"),
    prompt: p("어떤 쌓기나무 모양을 앞과 옆에서 본 모양이 다음과 같다. 이와 같은 모양을 쌓는데 사용된 쌓기나무 수의 최댓값과 최솟값의 차를 구하세요.")
      + viewsRow([
        { html: heightGrid([0, 4, 3, 3, 1], { cols: 6, rows: 6, cell: 26, solid: true, aria: "앞에서 본 모양" }), after: "앞" },
        { html: heightGrid([0, 4, 3, 3, 1], { cols: 6, rows: 6, cell: 26, solid: true, aria: "오른쪽 옆에서 본 모양" }), after: "옆(오른쪽)" }
      ], { gap: 50 }),
    answer: "24개",
    solution: p(`앞에서 본 모양은 왼쪽부터 ${eq("4, 3, 3, 1")}층이고, 옆에서 본 모양은 앞줄부터 ${eq("4, 3, 3, 1")}층입니다. 쌓기나무를 놓는 칸은 앞에서 본 4줄과 옆에서 본 4줄이 만나는 4×4칸 안에 있습니다.`)
      + p(`가장 많이 쌓을 때는 각 칸에 앞에서 본 층수와 옆에서 본 층수 중 작은 수만큼 쌓습니다. 옆에서 본 줄별로 ${eq("4+3+3+1=11")}, ${eq("3+3+3+1=10")}, ${eq("3+3+3+1=10")}, ${eq("1+1+1+1=4")}이므로 최댓값은 ${eq("11+10+10+4=35")}(개)입니다.`)
      + p(`가장 적게 쌓을 때는 4층, 3층, 3층, 1층인 줄이 앞에서 본 줄과 옆에서 본 줄에서 같은 칸에 놓이도록 한 칸씩만 쌓으면 됩니다. 최솟값은 ${eq("4+3+3+1=11")}(개)입니다.`)
      + p(`최댓값과 최솟값의 차는 ${eq("35-11=24")}(개)입니다.`)
  };
  R["6-2i-u3-p34-mission-3"] = held(meta(34, "mission", "Mission 3", G3, "쌓은 모양의 쌓기나무 개수의 최대·최소"),
    "오른쪽과 같은 모양으로 쌓기나무를 쌓을 때 필요한 쌓기나무 개수의 최댓값과 최솟값을 구하여라.", "입체 그림의 칸 배치를 하나로 읽을 수 없어 보류");
  // Mission 4
  R["6-2i-u3-p34-mission-4"] = {
    ...meta(34, "mission", "Mission 4", G3, "위·앞·옆 모양이 모두 같은 정사각형일 때 가장 적은 개수"),
    prompt: p("위, 앞, 옆에서 본 모양이 다음과 같은 모양을 만들려고 한다. 쌓기나무를 최소로 이용했을 때의 쌓기나무의 개수를 구하세요.")
      + viewsRow([
        { label: "위", html: gridSvg(3, 3, [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]], { cell: 30, solid: true, aria: "위에서 본 모양" }) },
        { label: "앞", html: gridSvg(3, 3, [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]], { cell: 30, solid: true, aria: "앞에서 본 모양" }) },
        { label: "옆", html: gridSvg(3, 3, [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]], { cell: 30, solid: true, aria: "오른쪽 옆에서 본 모양" }), after: "(오른쪽)" }
      ]),
    answer: "15개",
    solution: p(`위에서 본 모양이 3칸×3칸이므로 9칸에 모두 쌓기나무가 있고, 앞과 옆에서 본 모양이 3층이므로 각 줄에 3층이 하나씩은 있어야 합니다.`)
      + p(`가장 적게 쌓으려면 3층인 칸을 세로줄과 가로줄마다 한 칸씩만 만들면 됩니다. 이런 칸이 3개이고 나머지 6칸은 1개씩이므로 쌓기나무는 ${eq("3×3+6=15")}(개)입니다.`)
  };
  // Mission 5
  R["6-2i-u3-p34-mission-5"] = {
    ...meta(34, "mission", "Mission 5", G3, "위·앞·옆 모양에 맞게 쌓는 방법의 수"),
    prompt: p("위, 앞, 오른쪽 옆에서 본 모양이 각각 다음과 같은 쌓기나무 입체도형을 만들려고 한다. 입체도형을 쌓을 수 있는 서로 다른 방법은 모두 몇 가지인가?")
      + viewsRow([
        { label: "위", html: gridSvg(2, 4, [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2], [0, 3], [1, 3]], { cell: 26, solid: true, aria: "위에서 본 모양" }) },
        { label: "앞", html: gridSvg(2, 2, [[0, 0], [1, 0], [0, 1], [1, 1]], { cell: 26, solid: true, aria: "앞에서 본 모양" }) },
        { label: "옆", html: heightGrid([2, 1, 1, 2], { cols: 4, rows: 2, cell: 26, solid: true, aria: "오른쪽 옆에서 본 모양" }) }
      ]),
    answer: "7가지",
    solution: p(`위에서 본 모양은 가로 2칸, 세로 4칸입니다. 옆에서 본 모양은 앞줄부터 ${eq("2, 1, 1, 2")}층이므로 가운데 두 줄의 쌓기나무는 모두 1개씩입니다.`)
      + p(`맨 앞줄과 맨 뒷줄은 각각 두 칸 중 적어도 한 칸이 2개이므로 (2개, 1개), (1개, 2개), (2개, 2개)의 3가지씩 쌓을 수 있습니다. 두 줄을 합하면 ${eq("3×3=9")}(가지)입니다.`)
      + p(`앞에서 본 모양이 2층 2칸이므로 왼쪽 줄과 오른쪽 줄에 각각 2개인 칸이 있어야 합니다. 두 줄 모두 왼쪽 칸만 2개인 경우 1가지와 두 줄 모두 오른쪽 칸만 2개인 경우 1가지는 맞지 않으므로 ${eq("9-2=7")}(가지)입니다.`)
  };
  // Mission 6
  R["6-2i-u3-p34-mission-6"] = {
    ...meta(34, "mission", "Mission 6", G3, "위·앞·옆 모양에서 쌓기나무를 최대로 쌓았을 때의 개수"),
    prompt: p("위, 앞, 오른쪽 옆에서 본 모양이 다음과 같도록 쌓기나무를 최대로 쌓았을 때의 쌓기나무 개수를 구하세요.")
      + viewsRow([
        { label: "위", html: gridSvg(4, 4, [[1, 0], [1, 1], [1, 2], [2, 2], [3, 2], [0, 3], [1, 3], [2, 3], [3, 3]], { cell: 26, solid: true, aria: "위에서 본 모양" }) },
        { label: "앞", html: heightGrid([4, 4, 2, 1], { cols: 4, rows: 4, cell: 26, solid: true, aria: "앞에서 본 모양" }) },
        { label: "옆", html: heightGrid([4, 4, 2, 1], { cols: 4, rows: 4, cell: 26, solid: true, aria: "옆에서 본 모양" }) }
      ]),
    answer: "21개",
    solution: p(`위에서 본 모양은 9칸이고, 앞에서 본 모양은 왼쪽부터 ${eq("4, 4, 2, 1")}층, 옆에서 본 모양은 앞줄부터 ${eq("4, 4, 2, 1")}층입니다.`)
      + p(`가장 많이 쌓을 때는 각 칸에 앞에서 본 층수와 옆에서 본 층수 중 작은 수만큼 쌓습니다. 맨 앞줄 4칸은 ${eq("4+4+2+1=11")}(개), 뒤에서 둘째 줄 3칸은 ${eq("4+2+1=7")}(개), 그 뒷줄 1칸은 ${eq("2")}개, 맨 뒷줄 1칸은 ${eq("1")}개입니다.`)
      + p(`따라서 쌓기나무는 가장 많을 때 ${eq("11+7+2+1=21")}(개)입니다.`)
  };
  // Mission 7
  R["6-2i-u3-p34-mission-7"] = {
    ...meta(34, "mission", "Mission 7", G3, "위에서 본 모양에 맞게 쌓는 모든 방법의 수"),
    prompt: p("쌓기나무 8개를 쌓아서 가장 높은 층이 3층인 모양을 만들려고 한다. 위에서 본 모양이 오른쪽 그림과 같이 되도록 쌓는 모든 방법의 수를 구하세요.")
      + row([gridSvg(2, 3, [[0, 0], [0, 1], [1, 1], [0, 2], [1, 2]], { cell: 36, solid: true, aria: "위에서 본 모양" })]),
    answer: "20가지",
    solution: p(`위에서 본 모양은 5칸이고 각 칸에는 쌓기나무가 1개 이상 있으며, 가장 높은 층이 3층이므로 한 칸에는 많아야 3개입니다. 먼저 5칸에 1개씩 놓고 남은 ${eq("8-5=3")}(개)를 더 쌓습니다.`)
      + p(`한 칸에 더 쌓을 수 있는 개수는 0개, 1개, 2개 중 하나이고, 합이 3이면서 가장 높은 층이 3층이 되려면 2개를 더 쌓는 칸이 한 곳 있어야 합니다. 그러면 2개를 더 쌓는 칸을 고르는 방법이 5가지, 1개를 더 쌓는 칸을 나머지 4칸에서 고르는 방법이 4가지이므로 ${eq("5×4=20")}(가지)입니다.`)
  };
  // Mission 8 (★Jump★)
  {
    const cube = (x, d, z) => [x, d, z];
    const mk = (l2, t) => {
      const cells = [];
      for (let x = 0; x < 2; x++) for (let d = 0; d < 2; d++) cells.push([x, d, 0]);
      l2.forEach(([x, d]) => cells.push([x, d, 1]));
      cells.push([t[0], t[1], 2]);
      return cells;
    };
    const L2 = [[0, 0], [1, 0], [0, 1]];
    const figs = [mk(L2, [0, 0]), mk(L2, [1, 0]), mk(L2, [0, 1])];
    R["6-2i-u3-p34-mission-8"] = {
      ...meta(34, "mission", "★Jump★ Mission 8", G4, "조건에 맞는 쌓기나무 모양의 개수"),
      prompt: p("★Jump★ 쌓기나무 8개를 사용하여 조건을 모두 만족하는 모양을 만들어야 한다. 만들 수 있는 모양은 모두 몇 가지인가? (단, 모양을 돌렸을 때 같은 모양은 한 가지로 생각한다.)")
        + `<div style="border:1.5px solid #333;border-radius:8px;padding:8px 14px;margin:8px auto;max-width:360px"><div style="font-weight:400">조건</div><div>• 쌓기나무로 쌓은 모양은 3층입니다.</div><div>• 각 층의 쌓기나무의 수는 모두 다릅니다.</div><div>• 위에서 본 모양은 정사각형입니다.</div></div>`,
      answer: "3가지",
      answerVisual: row(figs.map(c => isoFig(null, { cells: c, U: 30, max: 150, aria: "조건에 맞는 모양" })), 16),
      solution: p(`풀이 기준: 쌓기나무는 아래층 위에만 놓을 수 있으므로 위층으로 갈수록 쌓기나무의 수가 줄어듭니다. 각 층의 수가 모두 다르고 합이 8이므로 1층부터 ${eq("5, 2, 1")}개 또는 ${eq("4, 3, 1")}개입니다.`)
        + p(`위에서 본 모양은 1층의 모양과 같고 정사각형이어야 하므로 1층은 4개(2×2)입니다. 따라서 1층 4개, 2층 3개, 3층 1개입니다.`)
        + p(`2층은 1층 네 칸 중 세 칸에 놓으며 돌려서 같은 모양은 하나로 봅니다. 2층의 가운데 모서리 칸 위에 3층을 놓는 경우 1가지, 2층의 양 끝 칸 위에 3층을 놓는 경우 서로 돌려서 겹쳐지지 않는 2가지가 있으므로 모두 ${eq("1+2=3")}(가지)입니다.`)
    };
  }

  // ================= PDF 35쪽 (인쇄 38쪽) =================
  R["6-2i-u3-p35-exploration-4"] = held(meta(35, "exploration", "개념탐구 4", G4, "쌓기나무 1개를 더 쌓아 만들 수 있는 새로운 모양"),
    "다음은 쌓기나무 6개를 쌓아서 만든 모양이다. 이 모양에 옆이나 위에 쌓기나무 1개를 더 쌓아서 새로운 모양을 만들려고 한다. 만들 수 있는 모양은 모두 몇 가지인가? (단, 뒤집을 수는 없고, 돌려서 모양이 같으면 같은 모양으로 생각한다.)",
    "입체 그림의 쌓기나무 6개의 배치를 하나로 읽을 수 없어 보류");
  R["6-2i-u3-p35-example-4-1"] = {
    ...meta(35, "example", "예제 4-1", G4, "정육면체에 쌓기나무 1개를 더 쌓은 모양의 수"),
    prompt: p("오른쪽 그림은 쌓기나무 8개를 정육면체 모양으로 쌓은 것을 위에서 본 모양입니다. 이 모양에 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가요? (단, 뒤집을 수는 없고, 돌려서 모양이 같으면 같은 모양으로 생각합니다.)")
      + row([gridSvg(2, 2, [], { cell: 40, solid: true, aria: "위에서 본 모양" })]),
    answer: "5가지",
    solution: p(`풀이 기준: 쌓기나무 8개를 정육면체로 쌓은 것은 한 모서리가 2개인 정육면체이고, 바닥에 놓인 채 돌리는 것만 같은 모양으로 봅니다.`)
      + p(`위에 쌓는 경우는 어느 자리에 놓아도 돌리면 같으므로 1가지입니다. 옆에 쌓는 경우는 1층에 쌓는지 2층에 쌓는지, 옆면의 두 칸 중 어느 쪽(돌렸을 때 왼쪽 칸인지 오른쪽 칸인지)에 쌓는지에 따라 ${eq("2×2=4")}(가지)입니다.`)
      + p(`모두 ${eq("1+4=5")}(가지)입니다.`)
  };
  {
    const bar = isoFig(null, { cells: [[0, 0, 0], [1, 0, 0], [2, 0, 0]], U: 30, max: 190, aria: "쌓기나무 3개를 한 줄로 붙인 모양" });
    R["6-2i-u3-p35-example-4-2"] = {
      ...meta(35, "example", "예제 4-2", G4, "한 줄로 쌓은 모양에 쌓기나무 1개를 더 쌓은 모양의 수"),
      prompt: p("오른쪽 모양에 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가요? (단, 뒤집을 수는 없고, 돌렸을 때 같은 모양은 한 가지로 봅니다.)") + bar,
      answer: "6가지",
      solution: p(`풀이 기준: 그림은 쌓기나무 3개를 한 줄로 붙인 모양이고, 바닥에 놓인 채 돌리는 것만 같은 모양으로 봅니다.`)
        + p(`줄의 끝에 이어 붙이면 1가지입니다. 옆에 붙이는 경우는 한쪽 끝 칸의 옆, 다른 쪽 끝 칸의 옆, 가운데 칸의 옆의 3가지입니다(뒤집을 수 없으므로 두 끝은 서로 다른 모양입니다). 위에 쌓는 경우는 끝 칸 위와 가운데 칸 위의 2가지입니다.`)
        + p(`모두 ${eq("1+3+2=6")}(가지)입니다.`)
    };
  }
  R["6-2i-u3-p35-example-4-3"] = held(meta(35, "example", "예제 4-3", G4, "색칠한 부분을 끝까지 빼내고 남은 쌓기나무의 개수"),
    "오른쪽 그림과 같이 크기가 같은 정육면체 모양의 쌓기나무를 쌓아서 큰 정육면체를 만들었다. 색칠한 부분의 쌓기나무를 반대편 끝까지 모두 뺀다면 남아 있는 쌓기나무는 모두 몇 개인가?",
    "원근으로 그려진 윗면·옆면의 색칠된 칸 위치를 하나로 읽을 수 없어 보류");
  {
    // 3×2×2 직육면체와 ㄱ, ㄴ, ㄷ 을 지나는 평면의 자국
    const U = 44, dx = 20, dy = -13, Z = U;
    const P = (x, y, z) => [30 + x * U + y * dx, 40 + (2 - z) * Z + y * dy + 26];
    const ln = (a, b, w = 1.2) => `<path d="M${fmt(a[0])} ${fmt(a[1])}L${fmt(b[0])} ${fmt(b[1])}" stroke-width="${w}"/>`;
    let b = "";
    for (let x = 0; x <= 3; x++) b += ln(P(x, 0, 0), P(x, 0, 2)) + ln(P(x, 0, 2), P(x, 2, 2));
    for (let z = 0; z <= 2; z++) b += ln(P(0, 0, z), P(3, 0, z));
    for (let y = 0; y <= 2; y++) b += ln(P(0, y, 2), P(3, y, 2)) + ln(P(3, y, 0), P(3, y, 2));
    for (let z = 0; z <= 2; z++) b += ln(P(3, 0, z), P(3, 2, z));
    b += ln(P(0, 0, 0), P(3, 0, 0)) + ln(P(0, 0, 0), P(0, 0, 2));
    const A = P(0, 0, 2), Bp = P(3, 2, 2), C = P(3, 0, 0);
    b += ln(A, Bp, 1.8) + ln(A, C, 1.8) + ln(Bp, C, 1.8);
    [[A, "ㄱ", -12, -4], [Bp, "ㄴ", 12, -4], [C, "ㄷ", 8, 14]].forEach(([q, t, ox, oy]) => { b += `<circle cx="${fmt(q[0])}" cy="${fmt(q[1])}" r="3" fill="#111"/>` + tx(q[0] + ox, q[1] + oy, t, 14); });
    const fig = `<svg viewBox="0 0 270 190" width="270" height="190" style="display:block;margin:8px auto;max-width:100%;height:auto" role="img" aria-label="쌓기나무 12개로 만든 직육면체와 세 점 ㄱ, ㄴ, ㄷ" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
    R["6-2i-u3-p35-example-4-4"] = {
      ...meta(35, "example", "예제 4-4", G4, "세 점을 지나는 평면으로 자를 때 잘린 쌓기나무의 개수"),
      prompt: p("다음은 쌓기나무 8개로 만든 정육면체를 삼각형을 포함한 평면으로 자를 때, 잘린 쌓기나무의 개수를 나타낸 그림이다. 이와 같은 방법으로 아래 그림에서 쌓기나무 12개로 만든 직육면체 모양의 도형을 세 점 ㄱ, ㄴ, ㄷ을 지나는 평면으로 잘랐을 때, 잘린 쌓기나무는 몇 개인가요?") + fig,
      answer: "7개",
      solution: p(`풀이 기준: 직육면체는 가로 3개, 세로 2개, 높이 2개로 쌓은 것이고, 쌓기나무의 안쪽을 지나는 평면이 지나가는 쌓기나무를 센 것입니다. 점 ㄱ은 앞면 위쪽 왼쪽 꼭짓점, ㄴ은 뒷면 위쪽 오른쪽 꼭짓점, ㄷ은 앞면 아래쪽 오른쪽 꼭짓점입니다.`)
        + p(`평면이 점 ㄱ, ㄴ, ㄷ을 지나므로 위에서 보면 2층에서는 앞줄 3칸 가운데 모두와 뒷줄의 오른쪽 두 칸 가운데 두 칸 중 ㄱ에서 ㄴ으로 가는 선이 지나는 칸을 세어 ${eq("5")}개가 잘리고, 1층에서는 ㄱ에서 ㄷ으로 가는 선이 지나는 앞줄의 가운데와 오른쪽 칸 ${eq("2")}개가 잘립니다.`)
        + p(`모두 ${eq("5+2=7")}(개)입니다.`)
    };
  }

  // ================= 보완(2026-12-21): 빠졌던 7문항 =================
  // 개념탐구 1 · 예제 1-1 · 예제 1-4 · Mission 8 은 그림이 사진이라 칸 높이를 하나로 읽을 수 없어 보류한다(문제 글만 둔다).
  R["6-2i-u3-p29-exploration-1"] = held(meta(29, "exploration", "개념탐구 1", G1, "한 방향에서 본 쌓기나무 모양의 개수"),
    "오른쪽 그림은 쌓기나무를 쌓아서 만든 모양을 한 방향에서 본 것이다. 사용된 쌓기나무의 개수는 몇 개인가?",
    "한 방향에서 본 그림 하나로는 가려진 칸의 쌓기나무를 하나로 정할 수 없어 보류");
  R["6-2i-u3-p29-example-1-1"] = held(meta(29, "example", "예제 1-1", G1, "쌓기나무 15개로 쌓은 모양의 위·앞·옆 모양 그리기"),
    "쌓기나무 15개를 이용하여 다음 그림과 같은 모양을 만들었다. 위, 앞, 오른쪽 옆에서 본 모양을 각각 그려라.",
    "원본 사진이 어두워 칸마다 쌓은 높이를 하나로 읽지 못하고, 문제은행에도 같은 그림이 없어 보류");
  R["6-2i-u3-p29-example-1-4"] = held(meta(29, "example", "예제 1-4", G1, "위·앞·옆 모양이 변하지 않게 뺄 수 있는 쌓기나무의 최대 개수"),
    "오른쪽은 쌓기나무를 쌓아 만든 모양이다. 위, 앞, 옆에서 본 모양이 변하지 않도록 쌓기나무를 뺀다면 최대 몇 개까지 뺄 수 있는가?",
    "그림에서 가려진 칸의 쌓기나무를 하나로 정할 수 없고, 문제은행에도 같은 그림이 없어 보류");
  R["6-2i-u3-p30-mission-8"] = held(meta(30, "mission", "★Jump★ Mission 8", G1, "위·앞 모양을 지키며 뺄 수 있는 쌓기나무의 최대 개수"),
    "왼쪽과 같은 모양에서 쌓기나무 몇 개를 뺀 후 위에서 본 모양은 처음과 같고, 앞에서 본 모양은 오른쪽 그림과 같게 만들려고 한다. 쌓기나무를 최대 몇 개까지 뺄 수 있는가?",
    "입체 그림의 칸 높이를 하나로 읽지 못하고, 문제은행에도 같은 그림이 없어 보류");
  // Mission 2, 7 : 문제은행 심화 Mission(10개·11개 모양)과 같은 문제 → copyOf 로 연결한다.
  R["6-2i-u3-p30-mission-2"] = { ...meta(30, "mission", "Mission 2", G1, "쌓기나무 10개로 쌓은 모양의 앞·옆 모양 그리기") };
  R["6-2i-u3-p30-mission-7"] = { ...meta(30, "mission", "Mission 7", G1, "색칠된 쌓기나무 3개를 빼내었을 때의 위·앞·옆 모양") };
  // Mission 6 : ㉠, ㉡ 자리에 하나씩 더 쌓은 후 옆에서 본 모양
  {
    const H = [[2, 3], [1, 1], [1, 0]]; // 행: 뒤→앞. 열: 왼쪽→오른쪽
    const H2 = [[2, 3], [1, 2], [2, 0]]; // ㉠(맨 앞줄 왼쪽), ㉡(가운데 줄 오른쪽)에 1개씩 더 쌓음
    const sv2 = sideView(H2); // 앞줄부터
    if (total(H) !== 8 || total(H2) !== 10 || sv2.join() !== "2,2,3") throw new Error("Mission 6 계산 불일치");
    const circ = (txt, pt) => `<circle cx="${fmt(pt[0])}" cy="${fmt(pt[1])}" r="7" fill="#fff" stroke="${INK}" stroke-width="1"/>` + tx(pt[0], pt[1], txt, 10);
    const fig = isoFig(H, {
      U: 36, aria: "쌓기나무 모양과 ㉠, ㉡ 자리", max: 250,
      extra: g => {
        const P = g.P, G = 46; // 아래쪽 바닥 칸 그림과의 간격
        const a = P(0.5, 0.5, 1), b = P(1.5, 1.5, 1), o = P(0, 0, 0);
        let body = circ("㉠", a) + circ("㉡", b);
        // 바닥 6칸(2×3)을 아래에 따로 그리고 점선으로 잇는다
        let floor = "";
        const q = (x, d) => { const t = P(x, d, 0); return [t[0], t[1] + G]; };
        for (let x = 0; x < 2; x++) for (let d = 0; d < 3; d++) floor += `<path d="M${q(x, d).map(fmt).join(" ")}L${q(x + 1, d).map(fmt).join(" ")}L${q(x + 1, d + 1).map(fmt).join(" ")}L${q(x, d + 1).map(fmt).join(" ")}Z" stroke-width="1.2"/>`;
        const dot = (x, d) => { const t = P(x, d, 0), u = q(x, d); return `<path d="M${fmt(t[0])} ${fmt(t[1] + 2)}V${fmt(u[1])}" stroke-width="1" stroke-dasharray="2.5 3"/>`; };
        floor += dot(0, 0) + dot(1, 0) + dot(2, 0) + dot(2, 3) + dot(0, 3) + dot(2, 1);
        const fp = P(0, 0, 0), fq = P(2, 0, 0), frt = P(2, 3, 0);
        const arrowTop = P(0.8, 1.5, 3.4);
        body += floor + tx(fp[0] - 14, fp[1] + 22, "앞", 12) + tx(fq[0] + 16, fq[1] + 18, "옆", 12) + tx(arrowTop[0], arrowTop[1] - 20, "위", 12) + `<path d="M${fmt(arrowTop[0])} ${fmt(arrowTop[1] - 12)}V${fmt(arrowTop[1] - 2)}M${fmt(arrowTop[0] - 3)} ${fmt(arrowTop[1] - 5)}L${fmt(arrowTop[0])} ${fmt(arrowTop[1] - 1)}L${fmt(arrowTop[0] + 3)} ${fmt(arrowTop[1] - 5)}" stroke-width="1.2"/>`;
        return { body, box: [g.minX - 24, g.minY - 36, g.maxX + 28, g.maxY + G + 4 * 18 + 8] };
      }
    });
    R["6-2i-u3-p30-mission-6"] = {
      ...meta(30, "mission", "Mission 6", G1, "㉠, ㉡ 자리에 쌓기나무를 더 쌓았을 때 옆에서 본 모양"),
      prompt: p("다음 쌓기나무 모양에서 ㉠과 ㉡ 자리에 쌓기나무를 하나씩 더 쌓은 후 옆에서 본 모양을 그려 보세요.")
        + viewsRow([{ html: fig }, { html: `<div style="font-size:28px;line-height:1">&rarr;</div>` }, { label: "옆", html: blank(5, 5, "옆에서 본 모양을 그리는 칸") }], { gap: 22 }),
      answer: "왼쪽부터 2칸, 2칸, 3칸 높이 (그림 참조)",
      answerVisual: row([heightGrid(sv2, { cols: 5, rows: 5, dx: 1, cell: 26, aria: "옆에서 본 모양" })]),
      solution: p(`주어진 모양은 맨 앞줄 왼쪽 칸(㉠)에 1개, 가운데 줄의 두 칸(오른쪽이 ㉡)에 1개씩, 뒷줄 왼쪽 칸에 2개, 뒷줄 오른쪽 칸에 3개가 쌓여 있습니다.`)
        + p(`㉠과 ㉡에 1개씩 더 쌓으면 ㉠은 ${eq("1+1=2")}(개), ㉡은 ${eq("1+1=2")}(개)가 됩니다. 앞줄부터 줄마다 가장 높게 쌓인 층을 살펴봅니다. 맨 앞줄은 2층, 가운데 줄은 2층, 뒷줄은 3층입니다.`)
        + p(`오른쪽 옆에서 보면 앞줄이 왼쪽에 보이므로 옆에서 본 모양은 왼쪽부터 ${eq("2, 2, 3")}칸 높이입니다.`)
    };
  }

  // ================= 실력·심화 연결(2026-12-21) =================
  // copyOf: 같은 문제(문제은행 유형의 원문·답·풀이·유사문제를 그대로 씀). 은행 그림이 흑백인 경우만.
  // similarOf: 일품 원문은 그대로 두고 유사문제만 비슷한 유형에서 가져옴.
  const keep = o => ({ unit: o.unit, pdfPage: o.pdfPage, printedPage: o.printedPage, label: o.label, section: o.section, group: o.group, name: o.name });
  const asCopy = (k, id, sim) => { R[k] = { ...keep(R[k]), copyOf: id, ...(sim ? { similarOf: sim } : {}) }; };
  const SIM = {
    "p29-example-1-2": "6-2-u3-e1-example-4",
    "p29-example-1-3": "6-2-u3-e1-exploration",
    "p30-mission-1": "6-2-u3-e1-mission-3",
    "p30-mission-3": "6-2-u3-e1-exploration",
    "p30-mission-5": "6-2-u3-e1-mission-2",
    "p30-mission-6": "6-2-u3-e1-mission-5",
    "p31-example-2-4": "6-2-u3-e2-example-3",
    "p32-mission-4": "6-2-u3-e2-exploration-1",
    "p32-mission-6": "6-2-u3-e2-mission-3",
    "p33-exploration-3": "6-2-u3-e2-mission-4",
    "p33-example-3-2": "6-2-u3-e2-mission-2",
    "p33-example-3-4": "6-2-u3-e2-mission-2",
    "p34-mission-2": "6-2-u3-e2-mission-2",
    "p34-mission-4": "6-2-u3-e2-exploration-2",
    "p34-mission-5": "6-2-u3-e2-mission-4",
    "p34-mission-6": "6-2-u3-e2-exploration-2",
    "p35-exploration-4": "6-2-u3-e4-example-4",
    "p35-example-4-1": "6-2-u3-e4-mission-4",
    "p35-example-4-2": "6-2-u3-e4-mission-4",
    "p35-example-4-4": "6-2-u3-e4-exploration"
  };
  for (const [k, id] of Object.entries(SIM)) R["6-2i-u3-" + k].similarOf = id;
  asCopy("6-2i-u3-p33-example-3-3", "6-2-u3-e2-example-1", "6-2-u3-e2-mission-6");
  asCopy("6-2i-u3-p34-mission-7", "6-2-u3-e2-mission-6", "6-2-u3-e2-example-1");
  asCopy("6-2i-u3-p30-mission-2", "6-2-u3-e1-mission-1", "6-2-u3-e1-example-1");
  asCopy("6-2i-u3-p30-mission-7", "6-2-u3-e1-mission-6", "6-2-u3-e1-example-1");
  // 예제 4-3: 문제은행(실력 예제 4-3)과 같은 문제. 5×5×5 정육면체에서 색칠한 부분을 뺀 남은 개수 — 층별 계산이 두 유형 풀이에서 같다. 같은 문제의 심화 유형이 유사문제를 가진다.
  asCopy("6-2i-u3-p35-example-4-3", "6-2s-u3-t36", "6-2-u3-e4-example-3");

  if (window.__U3_DEV) window.__U3 = { isoParts, isoFig, cellsOf, gridSvg, topGrid, heightGrid, frontView, sideView, total, R };
})();
