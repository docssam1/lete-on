// 2026-12-22: 일품 6-2 · 3단원 본책 29~35쪽 잠금 문항 3차 풀이(묶음 u3lockA). 앞 파일(source-6-2-ilpum-u3.js 등)이 만든 같은 키를 덮어쓴다.
// 입체 그림은 원본을 크게 확대해 칸마다 쌓은 개수를 읽고, 문제에 주어진 개수로 가려진 칸을 정했다. 정답은 높이표에서 프로그램으로 다시 계산해 확인했다.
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

  const meta = (pdf, section, label, group, name) => ({ unit: 3, pdfPage: pdf, printedPage: pdf + 3, label, section, group, name });
  const G1 = "개념탐구 1 위, 앞, 옆에서 본 모양", G2 = "개념탐구 2 쌓기나무의 개수", G3 = "개념탐구 3 쌓기나무 개수의 최대와 최소", G4 = "개념탐구 4 여러 가지 문제";
  const blank = (c, r, aria) => gridSvg(c, r, [], { cell: 26, aria });
  const held = (m, text, why) => ({ ...m, prompt: p(text), answer: "", solution: "", hold: true, holdReason: why });

  // 앞 파일의 연결(similarOf)은 그대로 두고 항목을 덮어쓴다.
  const put = (key, item) => { const old = R[key] || {}; R[key] = { ...item, ...(item.similarOf || !old.similarOf ? {} : { similarOf: old.similarOf }) }; };
  // 높이표 → 입체 그림 + 아래쪽 바닥 칸(위에서 본 모양) + 모서리에서 내린 점선. o.drops: [[x, d], …] 점선을 내릴 바닥 꼭짓점, o.labels: 앞·옆·위 표시
  const floorFig = (H, o = {}) => isoFig(H, {
    U: o.U || 30, aria: o.aria || "쌓기나무로 쌓은 모양과 바닥 칸", max: o.max,
    extra: g => {
      const P = g.P, cells = topCells(H), n = rowsOf(H);
      const base = Math.max(...cells.map(([x, r]) => { const d = n - 1 - r; return Math.max(P(x + 1, d, 0)[1], P(x, d, 0)[1]); }));
      const G = (o.gap || 1.6) * g.U, q = (x, d) => { const t = P(x, d, 0); return [t[0], t[1] + G]; };
      let body = "", maxY = g.maxY;
      for (const [x, r] of cells) { const d = n - 1 - r; const pts = [q(x, d), q(x + 1, d), q(x + 1, d + 1), q(x, d + 1)]; pts.forEach(t => { maxY = Math.max(maxY, t[1]); }); body += `<path d="M${pts.map(t => fmt(t[0]) + " " + fmt(t[1])).join("L")}Z" stroke-width="1.1"/>`; }
      for (const [x, d] of (o.drops || [])) { const t = P(x, d, 0), u = q(x, d); body += `<path d="M${fmt(t[0])} ${fmt(t[1] + 2)}V${fmt(u[1] - 1)}" stroke-width="1" stroke-dasharray="2.5 3"/>`; }
      for (const [x, d, t] of (o.nums || [])) { const c = q(x + 0.5, d + 0.5); body += tx(c[0], c[1], t, o.numFont || 11); }
      let minY = g.minY, minX = g.minX - 6, maxX = g.maxX + 6;
      if (o.labels) {
        const L = o.labels;
        const arw = (t, sgn) => { const e = [t[0] + sgn * 4, t[1] + 3], st = [t[0] + sgn * 24, t[1] + 15]; return `<path d="M${fmt(st[0])} ${fmt(st[1])}L${fmt(e[0])} ${fmt(e[1])}M${fmt(e[0] + sgn * 7)} ${fmt(e[1] - 0.5)}L${fmt(e[0])} ${fmt(e[1])}L${fmt(e[0] + sgn * 3.5)} ${fmt(e[1] + 6)}" stroke-width="1.3"/>`; };
        if (L.front) { const t = q(...L.front); body += arw(t, -1) + tx(t[0] - 34, t[1] + 20, "앞", 12); minX = Math.min(minX, t[0] - 44); maxY = Math.max(maxY, t[1] + 28); }
        if (L.side) { const t = q(...L.side); body += arw(t, 1) + tx(t[0] + 34, t[1] + 20, "옆", 12); maxX = Math.max(maxX, t[0] + 44); maxY = Math.max(maxY, t[1] + 28); }
        if (L.top) { const t = P(...L.top); body += tx(t[0], t[1] - 30, "위", 12) + `<path d="M${fmt(t[0])} ${fmt(t[1] - 22)}V${fmt(t[1] - 6)}M${fmt(t[0] - 3)} ${fmt(t[1] - 10)}L${fmt(t[0])} ${fmt(t[1] - 5)}L${fmt(t[0] + 3)} ${fmt(t[1] - 10)}" stroke-width="1.2"/>`; minY = Math.min(minY, t[1] - 42); }
      }
      return { body, box: [minX, minY - 4, maxX, maxY + 6] };
    }
  });
  const cubeH = (a, b, c) => Array.from({ length: b }, () => Array(a).fill(c)); // 가로 a, 깊이 b, 높이 c
  const rowC = (parts, gap = 18) => `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:${gap}px;margin:8px 0">${parts.join("")}</div>`;
  const arrowR = `<div style="font-size:26px;line-height:1">&#8680;</div>`;

  // ================= PDF 32쪽 Mission 3 =================
  {
    const Hc = cubeH(4, 4, 4);
    const H = [[0, 4, 1, 3], [3, 1, 0, 1], [0, 3, 0, 0]]; // 뒷줄→앞줄, 왼쪽→오른쪽 (바닥 7칸)
    if (total(Hc) !== 64 || total(H) !== 16) throw new Error("p32 Mission 3 계산 불일치");
    put("6-2i-u3-p32-mission-3", {
      ...meta(32, "mission", "Mission 3", G2, "정육면체에서 빼낸 쌓기나무의 개수"),
      prompt: p("왼쪽 정육면체 모양에서 쌓기나무 몇 개를 빼었더니 오른쪽 모양이 되었습니다. 빼낸 쌓기나무는 몇 개인가요?")
        + rowC([isoFig(Hc, { U: 26, aria: "쌓기나무로 쌓은 정육면체 모양", max: 190 }), arrowR,
          floorFig(H, { U: 26, max: 230, gap: 1.7, drops: [[1, 0], [2, 0], [2, 1], [3, 1], [4, 1], [4, 3]], aria: "빼고 남은 쌓기나무 모양과 바닥 칸" })], 18),
      answer: "48개",
      solution: p(`왼쪽 정육면체는 가로, 세로, 높이에 쌓기나무가 4개씩 있으므로 ${eq("4×4×4=64")}(개)입니다.`)
        + p(`오른쪽 모양은 바닥 칸이 7칸입니다. 왼쪽 앞 칸 3개, 그 뒤 칸 3개, 가운데 앞 칸 1개, 가장 높은 칸 4개, 그 오른쪽 칸 1개, 오른쪽 뒤 칸 3개, 오른쪽 앞 칸 1개이므로 ${eq("3+3+1+4+1+3+1=16")}(개)입니다.`)
        + p(`빼낸 쌓기나무는 ${eq("64-16=48")}(개)입니다.`)
    });
  }

  // 입체 그림에 위·앞·옆 화살표 표시. o.front/o.side: [x, d] 바닥 꼭짓점 근처, o.top: [x, d, z]
  const isoLab = (H, o = {}) => isoFig(H, {
    U: o.U || 30, aria: o.aria || "쌓기나무로 쌓은 모양", max: o.max,
    extra: g => {
      const P = g.P; let body = "", minX = g.minX - 6, maxX = g.maxX + 6, minY = g.minY, maxY = g.maxY;
      if (o.front) { const t = P(...o.front, 0); body += tx(t[0] - 30, t[1] + 16, "앞", 12) + `<path d="M${fmt(t[0] - 20)} ${fmt(t[1] + 12)}L${fmt(t[0] - 6)} ${fmt(t[1] + 4)}M${fmt(t[0] - 11)} ${fmt(t[1] + 4)}L${fmt(t[0] - 6)} ${fmt(t[1] + 4)}L${fmt(t[0] - 9)} ${fmt(t[1] + 9)}" stroke-width="1.3"/>`; minX = Math.min(minX, t[0] - 40); maxY = Math.max(maxY, t[1] + 24); }
      if (o.side) { const t = P(...o.side, 0); body += tx(t[0] + 30, t[1] + 16, "옆", 12) + `<path d="M${fmt(t[0] + 20)} ${fmt(t[1] + 12)}L${fmt(t[0] + 6)} ${fmt(t[1] + 4)}M${fmt(t[0] + 11)} ${fmt(t[1] + 4)}L${fmt(t[0] + 6)} ${fmt(t[1] + 4)}L${fmt(t[0] + 9)} ${fmt(t[1] + 9)}" stroke-width="1.3"/>`; maxX = Math.max(maxX, t[0] + 40); maxY = Math.max(maxY, t[1] + 24); }
      if (o.top) { const t = P(...o.top); body += tx(t[0], t[1] - 32, "위", 12) + `<path d="M${fmt(t[0])} ${fmt(t[1] - 24)}V${fmt(t[1] - 6)}M${fmt(t[0] - 3.5)} ${fmt(t[1] - 11)}L${fmt(t[0])} ${fmt(t[1] - 5)}L${fmt(t[0] + 3.5)} ${fmt(t[1] - 11)}" stroke-width="1.3"/>`; minY = Math.min(minY, t[1] - 44); }
      return { body, box: [minX, minY - 2, maxX, maxY + 4] };
    }
  });
  const capBox = (html, s) => `<div style="text-align:center">${html}<div style="font-size:13px;margin-top:3px">${s}</div></div>`;

  // ================= PDF 29쪽 예제 1-1 =================
  {
    const H = [[2, 0, 0, 3], [3, 2, 1, 1], [0, 0, 1, 2]]; // 뒷줄→앞줄. 가운데 줄 셋째 칸(1개)은 그림에서 보이지 않는다.
    const fv = frontView(H), sv = sideView(H);
    if (total(H) !== 15 || fv.join() !== "3,2,1,3" || sv.join() !== "2,3,3") throw new Error("p29 예제 1-1 계산 불일치");
    put("6-2i-u3-p29-example-1-1", {
      ...meta(29, "example", "예제 1-1", G1, "쌓기나무 15개로 쌓은 모양의 위·앞·옆 모양 그리기"),
      prompt: p("쌓기나무 15개를 이용하여 다음 그림과 같은 모양을 만들었습니다. 위, 앞, 오른쪽 옆에서 본 모양을 각각 그려 보세요.")
        + rowC([isoLab(H, { U: 28, max: 240, front: [0, 0.6], side: [4, 1.2], top: [2.2, 2.2, 1.6] }),
          capBox(blank(5, 5, "위에서 본 모양을 그리는 칸"), "위"), capBox(blank(5, 5, "앞에서 본 모양을 그리는 칸"), "앞"), capBox(blank(5, 5, "옆에서 본 모양을 그리는 칸"), "옆")], 14),
      answer: "위: 뒷줄 왼쪽 끝·오른쪽 끝, 가운데 줄 4칸, 앞줄 오른쪽 2칸 / 앞: 왼쪽부터 3칸, 2칸, 1칸, 3칸 높이 / 옆: 왼쪽부터 2칸, 3칸, 3칸 높이 (그림 참조)",
      answerVisual: viewsRow([
        { label: "위", html: topGrid(H, { cols: 5, rows: 5, dy: 1, cell: 26, aria: "위에서 본 모양" }) },
        { label: "앞", html: heightGrid(fv, { cols: 5, rows: 5, cell: 26, aria: "앞에서 본 모양" }) },
        { label: "옆", html: heightGrid(sv, { cols: 5, rows: 5, cell: 26, aria: "옆에서 본 모양" }) }
      ]),
      solution: p(`그림에서 보이는 쌓기나무를 세어 보면 뒷줄은 왼쪽 끝 2개, 오른쪽 끝 3개이고, 가운데 줄은 왼쪽부터 3개, 2개, 오른쪽 끝 1개, 앞줄은 왼쪽에서 셋째 칸 1개, 오른쪽 끝 2개입니다. 모두 ${eq("2+3+3+2+1+1+2=14")}(개)입니다.`)
        + p(`쌓기나무는 15개이므로 보이지 않는 곳에 1개가 더 있습니다. 앞쪽 1개, 오른쪽 1개, 왼쪽 2개에 둘러싸여 그림에서 보이지 않는 가운데 줄 셋째 칸에 1개가 있습니다.`)
        + p(`위에서 보면 쌓기나무가 있는 칸이 보입니다. 뒷줄은 양 끝 2칸, 가운데 줄은 4칸, 앞줄은 오른쪽 2칸입니다.`)
        + p(`앞에서 보면 세로줄마다 가장 높은 층이 보이므로 왼쪽부터 ${eq("3, 2, 1, 3")}칸 높이이고, 오른쪽 옆에서 보면 앞줄부터 ${eq("2, 3, 3")}칸 높이입니다.`)
    });
  }

  // 위에서 본 모양(칸 자리)을 그대로 두고, 열마다 앞에서 본 높이 fv[x]만 남길 때 남는 가장 적은 개수(프로그램 검산용)
  const minKeep = (H, fv) => { let s = 0; for (let x = 0; x < colsOf(H); x++) { const hs = H.map(r => r[x] || 0).filter(v => v > 0); if (!hs.length) continue; if (Math.max(...hs) < fv[x]) return NaN; s += fv[x] + hs.length - 1; } return s; };
  // 빈틈없이 하나씩 빼 보는 검산: 각 칸 높이를 1~원래 높이로 바꿔 보며 조건을 만족하는 가장 적은 개수
  const minKeepBrute = (H, ok) => { const cells = []; H.forEach((r, i) => r.forEach((v, j) => { if (v > 0) cells.push([i, j, v]); })); let best = Infinity; const cur = H.map(r => r.map(() => 0)); const go = k => { if (k === cells.length) { if (ok(cur)) best = Math.min(best, total(cur)); return; } const [i, j, v] = cells[k]; for (let h = 1; h <= v; h++) { cur[i][j] = h; go(k + 1); } cur[i][j] = 0; }; go(0); return best; };

  // ================= PDF 30쪽 Mission 8 =================
  {
    const H = [[2, 4, 2], [2, 1, 1], [1, 0, 1]]; // 뒷줄→앞줄, 왼쪽→오른쪽
    const want = [2, 3, 1];
    const keep = minKeep(H, want), keep2 = minKeepBrute(H, c => frontView(c).join() === want.join());
    if (total(H) !== 14 || keep !== 11 || keep2 !== 11) throw new Error("p30 Mission 8 계산 불일치");
    put("6-2i-u3-p30-mission-8", {
      ...meta(30, "mission", "Mission 8", G1, "위·앞에서 본 모양에 맞게 뺄 수 있는 쌓기나무의 최대 개수"),
      prompt: p("왼쪽과 같은 모양에서 쌓기나무 몇 개를 뺀 후 위에서 본 모양은 처음과 같고, 앞에서 본 모양은 오른쪽 그림과 같게 만들려고 합니다. 쌓기나무를 최대 몇 개까지 뺄 수 있나요?")
        + rowC([floorFig(H, { U: 28, max: 230, gap: 2.4, drops: [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 3]], labels: { front: [0.4, 0], side: [3, 0.4], top: [1.5, 2.5, 4.3] } }), arrowR,
          capBox(heightGrid(want, { cols: 4, rows: 4, dx: 1, cell: 26, aria: "빼낸 뒤 앞에서 본 모양" }), "앞")], 22),
      answer: "3개",
      solution: p(`처음 모양은 왼쪽 줄에 ${eq("1+2+2=5")}(개), 가운데 줄에 ${eq("1+4=5")}(개), 오른쪽 줄에 ${eq("1+1+2=4")}(개)이므로 모두 ${eq("5+5+4=14")}(개)입니다.`)
        + p(`위에서 본 모양이 처음과 같으려면 바닥 8칸에 쌓기나무가 1개 이상씩 남아 있어야 합니다. 앞에서 본 모양이 왼쪽부터 ${eq("2, 3, 1")}층이 되려면 왼쪽 줄은 가장 높은 칸이 2층, 가운데 줄은 3층, 오른쪽 줄은 1층이어야 합니다.`)
        + p(`가장 적게 남기려면 줄마다 한 칸만 그 높이로 두고 나머지 칸은 1개씩 남깁니다. 왼쪽 줄은 ${eq("2+1+1=4")}(개), 가운데 줄은 ${eq("3+1=4")}(개), 오른쪽 줄은 ${eq("1+1+1=3")}(개)이므로 ${eq("4+4+3=11")}(개)를 남깁니다.`)
        + p(`따라서 쌓기나무를 최대 ${eq("14-11=3")}(개)까지 뺄 수 있습니다.`),
      similarOf: "6-2-u3-e1-example-2"
    });
  }

  // ================= PDF 29쪽 예제 1-4 =================
  {
    const H = [[5, 4, 3], [4, 4, 3], [3, 3, 3], [2, 2, 0]]; // 뒷줄→앞줄, 왼쪽→오른쪽 (바닥 11칸)
    const key = c => [topCells(c).length, frontView(c).join(), sideView(c).join()].join("|");
    const k0 = key(H), keep2 = minKeepBrute(H, c => key(c) === k0);
    // 줄마다 가장 높은 층을 한 칸씩 남기는 방법으로 다시 셈: 5층(왼쪽 맨 뒤) + 4층(가운데 뒤에서 둘째) + 3층(오른쪽 앞에서 둘째) + 2층(앞줄) + 나머지 7칸 1개씩
    const keep = 5 + 4 + 3 + 2 + (topCells(H).length - 4);
    if (total(H) !== 36 || keep !== 21 || keep2 !== 21 || frontView(H).join() !== "5,4,3" || sideView(H).join() !== "2,3,4,5") throw new Error("p29 예제 1-4 계산 불일치");
    put("6-2i-u3-p29-example-1-4", {
      ...meta(29, "example", "예제 1-4", G1, "위·앞·옆 모양이 변하지 않게 뺄 수 있는 쌓기나무의 최대 개수"),
      prompt: p("오른쪽은 쌓기나무를 쌓아 만든 모양입니다. 위, 앞, 옆에서 본 모양이 변하지 않도록 쌓기나무를 뺀다면 최대 몇 개까지 뺄 수 있나요?")
        + rowC([floorFig(H, { U: 24, max: 210, gap: 2.2, drops: [[0, 0], [2, 0], [2, 1], [3, 1], [3, 4]], labels: { front: [0.3, 0], side: [3, 1.6] }, aria: "쌓기나무로 쌓은 모양과 바닥 칸" })]),
      answer: "15개",
      solution: p(`쌓기나무는 왼쪽 줄에 뒤에서부터 ${eq("5, 4, 3, 2")}개, 가운데 줄에 ${eq("4, 4, 3, 2")}개, 오른쪽 줄에 ${eq("3, 3, 3")}개가 있으므로 모두 ${eq("14+13+9=36")}(개)입니다.`)
        + p(`위에서 본 모양이 변하지 않으려면 바닥 11칸에 1개 이상씩 남겨야 합니다. 앞에서 보면 왼쪽부터 ${eq("5, 4, 3")}층, 오른쪽 옆에서 보면 앞줄부터 ${eq("2, 3, 4, 5")}층이 보여야 합니다.`)
        + p(`가장 적게 남기려면 한 칸이 두 방향의 높이를 함께 맡도록 합니다. 왼쪽 맨 뒤 칸 5층(앞의 왼쪽 줄, 옆의 맨 뒷줄), 가운데 줄 뒤에서 둘째 칸 4층(앞의 가운데 줄, 옆의 뒤에서 둘째 줄), 오른쪽 줄 앞에서 둘째 칸 3층(앞의 오른쪽 줄, 옆의 앞에서 둘째 줄), 맨 앞줄 한 칸 2층을 남기고 나머지 7칸은 1개씩 남깁니다.`)
        + p(`남기는 쌓기나무는 ${eq("5+4+3+2+7=21")}(개)이므로 최대 ${eq("36-21=15")}(개)까지 뺄 수 있습니다.`),
      similarOf: "6-2-u3-e1-example-2"
    });
  }

  // ================= PDF 31쪽 개념탐구 2 =================
  {
    const H = [[4, 3, 1], [2, 1, 0], [3, 2, 0], [1, 0, 0]]; // 뒷줄→앞줄, 왼쪽→오른쪽 (바닥 8칸)
    const a = colsOf(H), b = rowsOf(H), c = maxH(H), s = Math.max(a, b, c);
    const box = a * b * c, cube = s * s * s;
    if (total(H) !== 17 || box !== 48 || cube !== 64) throw new Error("p31 개념탐구 2 계산 불일치");
    put("6-2i-u3-p31-exploration-2", {
      ...meta(31, "exploration", "개념탐구 2", G2, "가장 작은 직육면체와 정육면체를 만들 때 사용한 쌓기나무의 차"),
      prompt: p("오른쪽 쌓기나무 모양에 쌓기나무를 더 쌓아서 정희는 가장 작은 직육면체 모양을, 자영이는 가장 작은 정육면체 모양을 만들려고 합니다. 사용한 쌓기나무의 개수는 누가 몇 개 더 많은가요?")
        + rowC([floorFig(H, { U: 26, max: 220, gap: 1.9, drops: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [2, 3], [3, 3], [3, 4]], aria: "쌓기나무로 쌓은 모양과 바닥 칸" })]),
      answer: "자영, 16개",
      solution: p(`바닥 칸을 보면 쌓은 모양은 가로 3줄, 세로 4줄 안에 들어가고, 가장 높은 곳은 4층입니다.`)
        + p(`정희가 만드는 가장 작은 직육면체는 가로 3개, 세로 4개, 높이 4개이므로 쌓기나무가 ${eq("3×4×4=48")}(개)입니다.`)
        + p(`자영이가 만드는 가장 작은 정육면체는 한 모서리에 4개씩이므로 쌓기나무가 ${eq("4×4×4=64")}(개)입니다.`)
        + p(`두 사람 모두 처음 모양에 더 쌓았으므로 사용한 쌓기나무의 차는 ${eq("64-48=16")}(개)이고, 자영이가 16개 더 많이 사용합니다.`)
    });
  }

  // 두 입체 그림이 같은 방향에서 똑같이 보이는지(보이는 면이 같은지) 검산: 화면에 그린 면 목록을 비교
  // 면마다 삼각형 두 개로 나누어 시선 방향 (1, -1, 1) 으로 따라가 본다(면의 절반만 가려지는 경우까지 구별)
  const visibleFaces = (H, shift = [0, 0]) => {
    const n = rowsOf(H), occ = new Set(), cubes = [];
    H.forEach((r, i) => r.forEach((v, j) => { for (let z = 0; z < v; z++) { const c = [j + shift[0], n - 1 - i + shift[1], z]; cubes.push(c); occ.add(c.join()); } }));
    const out = new Set();
    for (const [x, d, z] of cubes) for (const a of [1 / 3, 2 / 3]) {
      for (const [k, v, c] of [["t", [0, 0, 1], [x + a, d + a, z + 1]], ["f", [0, -1, 0], [x + a, d, z + 1 - a]], ["r", [1, 0, 0], [x + 1, d + a, z + a]]]) {
        if (occ.has([x + v[0], d + v[1], z + v[2]].join())) continue;
        let hid = false;
        for (let t = 0.02; t < 12 && !hid; t += 0.04) if (occ.has([Math.floor(c[0] + t), Math.floor(c[1] - t), Math.floor(c[2] + t)].join())) hid = true;
        if (!hid) out.add([k, Math.round((c[0] - c[2]) * 3), Math.round((c[1] + c[2]) * 3)].join());
      }
    }
    return [...out].sort().join(";");
  };

  // ================= PDF 31쪽 예제 2-3 =================
  {
    const A = [[1, 0], [2, 1], [2, 2]];              // 가: 바닥 5칸
    const B = [[1, 1, 0], [1, 2, 1], [0, 2, 2]];     // 나: 바닥 7칸 (왼쪽 두 칸은 앞 기둥에 가려 보이지 않음)
    if (total(A) !== 8 || total(B) !== 10 || visibleFaces(A, [1, 0]) !== visibleFaces(B)) throw new Error("p31 예제 2-3 계산 불일치");
    const figA = floorFig(A, { U: 24, gap: 3.4, drops: [[0, 0], [2, 0], [2, 1], [2, 2]], aria: "가 쌓기나무 모양과 바닥 칸" });
    const figB = floorFig(B, { U: 24, gap: 3.4, drops: [[1, 0], [2, 0], [3, 0], [3, 1], [3, 2]], aria: "나 쌓기나무 모양과 바닥 칸" });
    put("6-2i-u3-p31-example-2-3", {
      ...meta(31, "example", "예제 2-3", G2, "두 쌓기나무 모양의 개수 차"),
      prompt: p("가와 나에 사용된 쌓기나무 수의 차는 몇 개인지 구하세요.")
        + rowC([capBox(figA, "가"), capBox(figB, "나")], 48),
      answer: "2개",
      solution: p(`가와 나는 입체 모양이 똑같아 보이지만 바닥 칸이 다릅니다. 가는 바닥이 5칸, 나는 바닥이 7칸입니다.`)
        + p(`가: 보이는 쌓기나무를 세면 앞줄 2층 2칸, 가운데 줄 2층 1칸과 1층 1칸, 뒷줄 1층 1칸이므로 ${eq("2+2+2+1+1=8")}(개)이고, 가려진 칸은 없습니다.`)
        + p(`나: 보이는 부분은 가와 같은 8개입니다. 바닥 칸을 보면 왼쪽에 두 칸이 더 있는데, 이 칸들은 앞에 있는 2층 기둥에 가려 보이지 않습니다. 이 칸에 2개 이상 쌓으면 위로 드러나므로 각각 1개씩 있습니다. 나는 ${eq("8+2=10")}(개)입니다.`)
        + p(`두 모양에 사용된 쌓기나무 수의 차는 ${eq("10-8=2")}(개)입니다.`)
    });
  }

  // ================= PDF 32쪽 Mission 5 =================
  {
    const A = [[1, 1, 1], [2, 2, 1], [0, 0, 1]]; // 가: 바닥 7칸
    const B = [[1, 0, 2], [1, 2, 1], [2, 2, 1]]; // 나: 바닥 8칸
    if (total(A) !== 9 || total(B) !== 12) throw new Error("p32 Mission 5 계산 불일치");
    const figA = floorFig(A, { U: 22, gap: 3.2, drops: [[0, 1], [2, 0], [3, 0], [3, 3]], aria: "가 쌓기나무 모양과 바닥 칸" });
    const figB = floorFig(B, { U: 22, gap: 3.2, drops: [[0, 0], [3, 0], [3, 1], [3, 2], [3, 3]], aria: "나 쌓기나무 모양과 바닥 칸" });
    put("6-2i-u3-p32-mission-5", {
      ...meta(32, "mission", "Mission 5", G2, "두 쌓기나무 모양에 쓰인 개수의 차"),
      prompt: p("가와 나에 사용된 쌓기나무 수의 차는 몇 개인지 구하세요.")
        + rowC([capBox(figA, "가"), capBox(figB, "나")], 40),
      answer: "3개",
      solution: p(`바닥 칸을 보고 칸마다 쌓은 개수를 셉니다.`)
        + p(`가: 바닥은 7칸입니다. 앞에서 둘째 줄의 왼쪽 두 칸에 2개씩, 나머지 5칸에 1개씩 있습니다. 왼쪽 맨 뒤 칸은 앞의 2층에 가려 보이지 않지만 바닥 칸이 있으므로 1개가 있습니다(2개면 위로 보입니다). 가는 ${eq("2+2+1+1+1+1+1=9")}(개)입니다.`)
        + p(`나: 바닥은 8칸입니다. 맨 앞줄 왼쪽 두 칸에 2개씩, 가운데 칸에 2개, 오른쪽 맨 뒤 칸에 2개, 나머지 4칸에 1개씩 있습니다. 왼쪽 가운데 칸과 왼쪽 뒤 칸은 가려져 있지만 1개씩입니다. 나는 ${eq("2+2+2+2+1+1+1+1=12")}(개)입니다.`)
        + p(`두 모양에 사용된 쌓기나무 수의 차는 ${eq("12-9=3")}(개)입니다.`)
    });
  }

  // ================= PDF 33쪽 예제 3-1 =================
  {
    const Hmin = [[0, 2, 2], [2, 3, 0], [2, 0, 0]]; // 뒷줄→앞줄. 왼쪽 맨 뒤 칸은 보이지 않는 곳
    const Hmax = [[2, 2, 2], [2, 3, 0], [2, 0, 0]];
    // 가려진 칸에 쌓아도 같은 그림인지 검산 (시선 방향으로 앞에 있는 쌓기나무에 가려지는지)
    if (total(Hmin) !== 11 || total(Hmax) !== 13 || visibleFaces(Hmin) !== visibleFaces(Hmax) || visibleFaces(Hmin) === visibleFaces([[3, 2, 2], [2, 3, 0], [2, 0, 0]])) throw new Error("p33 예제 3-1 계산 불일치");
    put("6-2i-u3-p33-example-3-1", {
      ...meta(33, "example", "예제 3-1", G3, "뒤쪽이 보이지 않는 모양의 최소·최대 개수"),
      prompt: p("오른쪽 쌓기나무 모양에서 뒤쪽에 쌓인 쌓기나무는 보이지 않을 수 있습니다. 쌓기나무가 가장 적게 사용될 때와 가장 많이 사용될 때 쌓기나무는 각각 몇 개인지 구하세요.")
        + rowC([isoFig(Hmin, { U: 30, max: 220, aria: "쌓기나무로 쌓은 모양" })]),
      answer: "가장 적게: 11개, 가장 많이: 13개",
      solution: p(`보이는 쌓기나무를 셉니다. 가운데 기둥이 3개, 왼쪽 앞 기둥이 2개, 오른쪽 앞 기둥이 2개이고, 가운데 기둥의 왼쪽 뒤와 오른쪽 뒤에 2층 기둥이 하나씩 있습니다. 위층 쌓기나무 아래에는 반드시 쌓기나무가 있어야 하므로 보이는 기둥은 ${eq("3+2+2+2+2=11")}(개)입니다.`)
        + p(`가장 적게 사용될 때는 보이지 않는 곳에 쌓기나무가 없을 때이므로 11개입니다.`)
        + p(`보이지 않을 수 있는 곳은 가운데 기둥 바로 뒤, 두 2층 기둥 사이의 맨 뒤 칸입니다. 이 칸에 2개까지는 앞의 쌓기나무에 가려 보이지 않지만 3개를 쌓으면 맨 위가 보입니다. 가장 많이 사용될 때는 ${eq("11+2=13")}(개)입니다.`),
      similarOf: "6-2s-u3-t21"
    });
  }

  // ================= PDF 34쪽 Mission 3 =================
  {
    // 뒷줄→앞줄, 왼쪽→오른쪽. 바닥 12칸(①~⑫). ④(가운데 줄 둘째 칸)은 앞의 4층 기둥에 가려 보이지 않음
    const Hof = h => [[0, 4, 0, 4, 0], [2, h, 4, 3, 3], [1, 2, 4, 3, 2]];
    const seen = visibleFaces(Hof(1));
    const ok = [1, 2, 3, 4].filter(h => visibleFaces(Hof(h)) === seen);
    const lo = total(Hof(Math.min(...ok))), hi = total(Hof(Math.max(...ok)));
    let lo2 = 1e9, hi2 = 0; // 검산: 보이는 칸의 합 + 가려진 칸 1~3
    const vis = [1, 2, 2, 4, 4, 4, 3, 3, 4, 2, 3].reduce((a, b) => a + b, 0);
    for (let h = 1; h <= 3; h++) { lo2 = Math.min(lo2, vis + h); hi2 = Math.max(hi2, vis + h); }
    if (ok.join() !== "1,2,3" || lo !== lo2 || hi !== hi2 || lo !== 33 || hi !== 35) throw new Error("p34 Mission 3 계산 불일치");
    const N = "①②③④⑤⑥⑦⑧⑨⑩⑪⑫";
    const nums = [[0, 0], [0, 1], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [3, 0], [3, 1], [3, 2], [4, 0], [4, 1]].map(([x, d], k) => [x, d, N[k]]);
    put("6-2i-u3-p34-mission-3", {
      ...meta(34, "mission", "Mission 3", G3, "쌓은 모양의 쌓기나무 개수의 최대·최소"),
      prompt: p("오른쪽과 같은 모양으로 쌓기나무를 쌓을 때 필요한 쌓기나무 개수의 최댓값과 최솟값을 구하세요.")
        + rowC([floorFig(Hof(1), { U: 24, gap: 4.4, drops: [[0, 0], [2, 0], [3, 0], [4, 0], [5, 0], [5, 1], [5, 2]], nums, numFont: 10, aria: "쌓기나무로 쌓은 모양과 번호를 쓴 바닥 칸" })]),
      answer: "최댓값: 35개, 최솟값: 33개",
      solution: p(`바닥 칸 번호마다 쌓인 개수를 셉니다. 보이는 칸은 ①은 1개, ②·③은 2개씩, ⑤·⑥·⑦·⑩은 4개씩, ⑧·⑨·⑫는 3개씩, ⑪은 2개이므로 ${eq("1+2+2+4+4+4+4+3+3+3+2=32")}(개)입니다.`)
        + p(`④는 바닥 칸은 있지만 앞에 있는 ⑥의 4층 기둥에 가려 보이지 않습니다. ④에는 1개 이상 있어야 하고, 4개를 쌓으면 맨 위가 보이므로 1개, 2개, 3개 중 하나입니다.`)
        + p(`최솟값은 ${eq("32+1=33")}(개), 최댓값은 ${eq("32+3=35")}(개)입니다.`)
    });
  }

  // ================= PDF 34쪽 Mission 1 =================
{
    // 뒷줄→앞줄. 보이는 5칸(가운데 기둥에서 앞쪽 두 방향으로 3·2·1개)과, 그 뒤에 완전히 가려질 수 있는 4칸
    const seenH = [[3, 2, 1], [2, 0, 0], [1, 0, 0]];
    const maxHs = [[1, 0, 0, 0, 0], [0, 2, 1, 0, 0], [0, 1, 3, 2, 1], [0, 0, 2, 0, 0], [0, 0, 1, 0, 0]];
    const wide = maxHs.map((r, i) => r.map((v, j) => (i >= 2 && j >= 2 ? v : 0)));
    // 검산: 뒤쪽을 채워도 보이는 면이 그대로이고, 어느 칸이든 하나 더 쌓으면 그림이 달라진다
    const pad2 = H => [Array(9).fill(0), Array(9).fill(0), ...H.map(r => [0, 0, ...r, 0, 0]), Array(9).fill(0), Array(9).fill(0)];
    const base = visibleFaces(pad2(wide)), full = pad2(maxHs);
    const layer = z => maxHs.flat().filter(v => v > z).length;
    if (total(seenH) !== 9 || total(maxHs) !== 14 || layer(0) + layer(1) + layer(2) !== 14 || visibleFaces(full) !== base) throw new Error("p34 Mission 1 계산 불일치");
    full.forEach((r, i) => r.forEach((v, j) => { const T = full.map(q => q.slice()); T[i][j] += 1; if (visibleFaces(T) === base) throw new Error("p34 Mission 1 최대 아님"); }));
    put("6-2i-u3-p34-mission-1", {
      ...meta(34, "mission", "Mission 1", G3, "입체 모양을 만드는 데 사용된 쌓기나무의 최대 개수"),
      prompt: p("다음 모양을 만들기 위해서 사용된 쌓기나무는 최대 몇 개입니까?") + isoFig(seenH, { U: 34, max: 230, aria: "쌓기나무로 쌓은 모양" }),
      answer: "14개",
      solution: p(`보이는 기둥은 가운데가 3개이고, 앞쪽 두 방향으로 2개, 1개씩입니다. 위층 쌓기나무 아래에는 반드시 쌓기나무가 있으므로 ${eq("3+2+1+2+1=9")}(개)입니다.`)
        + p("가장 많이 사용하려면 앞의 쌓기나무에 완전히 가려져 보이지 않는 뒤쪽 자리에도 쌓기나무를 놓습니다.")
        + p("3개짜리 가운데 기둥의 바로 뒤 칸에는 2개까지, 그 뒤 칸에는 1개까지 가려집니다. 2개짜리 두 기둥의 바로 뒤 칸에는 1개씩 가려집니다.")
        + p("위에서 본 칸마다 가장 많이 쌓은 개수를 쓰면 다음과 같습니다(위쪽이 뒷줄).")
        + rowC([numTable(maxHs.map(r => r.map(v => v || null)))])
        + p(`보이지 않는 쌓기나무는 ${eq("2+1+1+1=5")}(개)이므로 최대 ${eq("9+5=14")}(개)입니다. 층별로 세어도 1층 9개, 2층 4개, 3층 1개로 ${eq("9+4+1=14")}(개)입니다.`),
      similarOf: "6-2s-u3-t21"
    });
  }

  // ================= PDF 29쪽 개념탐구 1 (보류) =================
  R["6-2i-u3-p29-exploration-1"] = held(meta(29, "exploration", "개념탐구 1", G1, "한 방향에서 본 쌓기나무 모양의 개수"),
    "오른쪽 그림은 쌓기나무를 쌓아서 만든 모양을 한 방향에서 본 것이다. 사용된 쌓기나무의 개수는 몇 개인가?",
    "원본 그림의 모서리와 면이 하나의 입체로 맞지 않아 칸마다 쌓은 개수를 정할 수 없어 보류");

  // ================= PDF 35쪽 개념탐구 4 =================
  {
    const S = [[0, 0, 0], [1, 0, 0], [1, 0, 1], [2, 0, 0], [2, 0, 1], [3, 0, 0]];
    const key = c => c.join(",");
    const norm = T => { let best = null; for (let r = 0; r < 4; r++) { const U = T.map(([x, y, z]) => { for (let i = 0; i < r; i++) [x, y] = [-y, x]; return [x, y, z]; }); const mx = Math.min(...U.map(c => c[0])), my = Math.min(...U.map(c => c[1])); const k = U.map(([x, y, z]) => [x - mx, y - my, z].join(",")).sort().join(";"); if (best === null || k < best) best = k; } return best; };
    const occ = new Set(S.map(key)), pos = new Map();
    for (const [x, y, z] of S) for (const [a, b, c] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1]]) { const q = [x + a, y + b, z + c]; if (!occ.has(key(q))) pos.set(key(q), q); }
    const shapes = new Set([...pos.values()].map(q => norm([...S, q])));
    // 검산: 자리별로 손으로 센 갈래 (바닥 앞면 4 + 양 끝 1 + 위 2 + 2층 앞면 2)
    if (S.length !== 6 || pos.size !== 18 || shapes.size !== 4 + 1 + 2 + 2 || shapes.size !== 9) throw new Error("p35 개념탐구 4 계산 불일치");
    put("6-2i-u3-p35-exploration-4", {
      ...meta(35, "exploration", "개념탐구 4", G4, "쌓기나무 1개를 더 쌓아 만들 수 있는 새로운 모양"),
      prompt: p("다음은 쌓기나무 6개를 쌓아서 만든 모양입니다. 이 모양에 옆이나 위에 쌓기나무 1개를 더 쌓아서 새로운 모양을 만들려고 합니다. 만들 수 있는 모양은 모두 몇 가지인가요? (단, 뒤집을 수는 없고, 돌려서 모양이 같으면 같은 모양으로 생각합니다.)")
        + rowC([isoFig([[1, 2, 2, 1]], { U: 30, max: 200, aria: "쌓기나무 6개로 쌓은 모양" })]),
      answer: "9가지",
      solution: p(`풀이 기준: 바닥에 놓인 채 돌리는 것만 같은 모양으로 보고, 예제 4-1처럼 2층 쌓기나무의 옆면에 붙이는 것도 셉니다.`)
        + p(`이 모양은 한 줄로 놓인 4칸 중 가운데 2칸이 2층입니다. 반 바퀴 돌리면 같은 모양이 되므로 앞쪽에 붙이는 것과 뒤쪽에 붙이는 것, 왼쪽 끝과 오른쪽 끝은 서로 같은 모양이 됩니다.`)
        + p(`1층 앞(또는 뒤)에 붙이기: 4칸 중 어디에 붙이는지에 따라 4가지`)
        + p(`1층 끝(왼쪽 또는 오른쪽)에 붙이기: 1가지`)
        + p(`위에 올리기: 끝 칸 위에 올려 2층이 되는 경우와 가운데 칸 위에 올려 3층이 되는 경우 2가지`)
        + p(`2층 앞(또는 뒤)에 붙이기: 2층 두 칸 중 어디에 붙이는지에 따라 2가지`)
        + p(`모두 ${eq("4+1+2+2=9")}(가지)입니다.`)
    });
  }

  // @@ITEMS@@

})();
