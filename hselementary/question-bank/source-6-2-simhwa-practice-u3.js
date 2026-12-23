// 2026-12-16: 6-2 심화 확인학습 원문 데이터(PDF 105~113쪽: 2단원 끝 105~112번, 3단원 공간과 입체 1~64번).
// 항목 형식과 규칙은 source-6-2-simhwa-practice.js 머리말과 작업 지시서를 본다. 그림은 교재 원본을 보고 SVG로 다시 그렸다.
(function (root) {
  "use strict";
  const P = root.HSE_SIMHWA62_PRACTICE = root.HSE_SIMHWA62_PRACTICE || {};
  const add = (unit, number, page, name, prompt, answer, solution, extra) => {
    P[`6-2-u${unit}-practice-${number}`] = Object.assign({ unit, number, page, name, prompt, answer, solution }, extra || {});
  };
  const p = t => `<p>${t}</p>`;
  const HOLD_FIG = "원문 그림·정답을 더 확인해야 합니다.";

  // ---------- 공통 도우미 ----------
  const ff = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const f1 = v => { const s = (Math.round(v * 10) / 10).toFixed(1); return s.endsWith(".0") ? s.slice(0, -2) : s; };
  const svg = (w, h, label, body, maxw) => `<svg viewBox="0 0 ${f1(w)} ${f1(h)}" style="width:100%;max-width:${maxw || Math.round(w)}px;height:auto;display:block;margin:8px auto;font-family:inherit" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const T = (x, y, t, a, sz, extra) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || "middle"}" font-size="${sz || 13}" fill="#222" style="font-family:inherit"${extra || ""}>${t}</text>`;
  const L = (x1, y1, x2, y2, st) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" style="${st || "stroke:#222;stroke-width:1.2px"}"/>`;
  const poly = (pts, st) => `<polygon points="${pts.map(p => f1(p[0]) + "," + f1(p[1])).join(" ")}" style="${st}"/>`;
  const wrapRow = items => `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:6px 14px;margin:6px 0">${items.join("")}</div>`;
  const cap = (txt, inner) => `<div style="text-align:center">${inner}<div style="font-size:14px;margin-top:-2px">${txt}</div></div>`;
  // 위/앞/옆 이름표(회색 상자)
  const tag = txt => `<span style="display:inline-block;background:#888;color:#fff;border-radius:4px;padding:0 8px;font-weight:700;font-size:14px;line-height:22px">${txt}</span>`;
  const tagged = (txt, inner) => `<div style="text-align:center">${tag(txt)}${inner}</div>`;

  // ---------- 평면 칸 그림 ----------
  // rows: 위에서 아래 줄 배열, 각 줄은 칸 값 배열. 값: 0=빈 칸, 1=색칠, 문자열/숫자(>1)=색칠하고 그 글자를 씀, "n"=빈 칸에 글자 없음.
  // opt: cols,rowsN(전체 칸 수; 없으면 rows 크기), cell(한 칸 길이), dash(점선 바탕 칸), fill(색), text(숫자 표시 여부), plain(바탕 점선 없음), frame(바깥 상자)
  function grid(rows, opt) {
    opt = opt || {};
    const R = opt.rowsN || rows.length, C = opt.cols || Math.max(...rows.map(r => r.length)), c = opt.cell || 26;
    const pad = 3, W = C * c + pad * 2, H = R * c + pad * 2, fill = opt.fill || "#b3b3b3";
    let b = "";
    if (opt.dash !== false) {
      for (let i = 0; i <= R; i += 1) b += L(pad, pad + i * c, pad + C * c, pad + i * c, "stroke:#777;stroke-width:.8px;stroke-dasharray:3 2.5");
      for (let j = 0; j <= C; j += 1) b += L(pad + j * c, pad, pad + j * c, pad + R * c, "stroke:#777;stroke-width:.8px;stroke-dasharray:3 2.5");
    }
    rows.forEach((row, i) => row.forEach((v, j) => {
      if (v === 0 || v === "" || v === undefined || v === null) return;
      b += `<rect x="${pad + j * c}" y="${pad + i * c}" width="${c}" height="${c}" style="fill:${fill};stroke:#222;stroke-width:1.2px"/>`;
      if (opt.text) b += T(pad + j * c + c / 2, pad + i * c + c / 2 + 5, v, "middle", Math.round(c * 0.6));
    }));
    return svg(W, H, opt.label || "칸 그림", b, W);
  }
  // 높이 배열(뒤→앞 줄, 왼→오른 칸)에서 세 방향 그림용 칸 값을 만든다
  function viewTop(h) { return h.map(r => r.map(v => (v > 0 ? 1 : 0))); }
  function viewFront(h) { const C = h[0].length, H = Math.max(...h.flat()), out = []; for (let z = H; z >= 1; z -= 1) { const row = []; for (let c = 0; c < C; c += 1) row.push(Math.max(...h.map(r => r[c])) >= z ? 1 : 0); out.push(row); } return out; }
  // 오른쪽 옆에서 볼 때 왼쪽이 앞, 오른쪽이 뒤
  function viewSide(h) { const R = h.length, H = Math.max(...h.flat()), out = []; for (let z = H; z >= 1; z -= 1) { const row = []; for (let r = R - 1; r >= 0; r -= 1) row.push(Math.max(...h[r]) >= z ? 1 : 0); out.push(row); } return out; }

  // ---------- 쌓기나무 입체 그림 (등각) ----------
  // cubes: [행(뒤→앞), 열(왼→오른), 층(0부터)] 목록. 앞(왼쪽 아래)과 옆(오른쪽 아래)에서 본다.
  // opt: s(모서리), color(r,c,z)->"top|left|right" 색 묶음 이름, tags(위·앞·옆 화살표), max(최대 너비), label
  const PAL = {
    n: { top: "#e4e4e4", left: "#b4b4b4", right: "#8a8a8a" },
    lt: { top: "#ffffff", left: "#f1f1f1", right: "#d9d9d9" },
    dk: { top: "#6e6e6e", left: "#4a4a4a", right: "#2c2c2c" },
    gy: { top: "#9a9a9a", left: "#767676", right: "#555555" },
    bk: { top: "#3a3a3a", left: "#1c1c1c", right: "#0a0a0a" }
  };
  function isoCubes(cubes, opt) {
    opt = opt || {};
    const s = opt.s || 26, w = s * (opt.wk || 0.866), hs = s * (opt.hk || 0.5), zs = s * (opt.zk || 1);
    const P = (r, c, z) => [(c - r) * w, (r + c) * hs - z * zs];
    const list = cubes.slice().sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]) || a[2] - b[2]);
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    const upd = p => { minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); };
    list.forEach(([r, c, z]) => { upd(P(r, c, z + 1)); upd(P(r + 1, c, z)); upd(P(r, c + 1, z)); upd(P(r + 1, c + 1, z)); upd(P(r + 1, c, z + 1)); upd(P(r + 1, c + 1, z + 1)); upd(P(r, c + 1, z + 1)); });
    const board = opt.board; // [r0,c0,r1,c1] 바닥 판
    if (board) [P(board[0], board[1], 0), P(board[0], board[3], 0), P(board[2], board[3], 0), P(board[2], board[1], 0)].forEach(upd);
    const tg = opt.tags, showTop = tg === true, showFront = tg === true || tg === "fs" || tg === "front", showSide = !!tg && tg !== "front";
    const padX = tg ? 42 : 8, padT = (showTop || tg === "side") ? 40 : 8, padB = tg ? 36 : 8;
    const ox = padX - minX, oy = padT - minY;
    const st = "stroke:#222;stroke-width:1px;stroke-linejoin:round;";
    let b = "";
    const mkText = [];
    let mkb = "";
    const sh = p => [p[0] + ox, p[1] + oy];
    if (board) b += poly([P(board[0], board[1], 0), P(board[0], board[3], 0), P(board[2], board[3], 0), P(board[2], board[1], 0)].map(sh), "fill:#f2f2f2;stroke:#777;stroke-width:1px");
    list.forEach(([r, c, z]) => {
      const pal = PAL[(opt.color && opt.color(r, c, z)) || "n"];
      const a = sh(P(r, c, z + 1)), bq = sh(P(r, c + 1, z + 1)), cq = sh(P(r + 1, c + 1, z + 1)), dq = sh(P(r + 1, c, z + 1));
      const c0 = sh(P(r + 1, c + 1, z)), d0 = sh(P(r + 1, c, z)), b0 = sh(P(r, c + 1, z));
      const mk = (opt.marks || []).find(m => m[0] === r && m[1] === c && m[2] === z);
      b += poly([a, bq, cq, dq], `fill:${mk ? "#8a8a8a" : pal.top};${st}`);
      if (mk) { const x = (a[0] + cq[0]) / 2, y = (a[1] + cq[1]) / 2; mkText.push([x, y, mk[3]]); }
      b += poly([dq, cq, c0, d0], `fill:${pal.left};${st}`);
      b += poly([cq, bq, b0, c0], `fill:${pal.right};${st}`);
      if (mk) { mkb += `<circle cx="${f1((a[0] + cq[0]) / 2)}" cy="${f1((a[1] + cq[1]) / 2)}" r="${f1(s * 0.3)}" style="fill:#fff;stroke:#222;stroke-width:1px"/>` + T((a[0] + cq[0]) / 2, (a[1] + cq[1]) / 2 + s * 0.11, mk[3], "middle", s * 0.36); }
    });
    b += mkb;
    const W = maxX - minX + padX * 2 + (opt.padR || 0), H = maxY - minY + padT + padB;
    if (opt.tags) {
      const circ = (x, y, t) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="11" style="fill:#9a9a9a;stroke:#555;stroke-width:1px"/>` + T(x, y + 4.5, t, "middle", 12, ' font-weight="700"');
      const arrow = (x1, y1, x2, y2) => L(x1, y1, x2, y2, "stroke:#222;stroke-width:1.2px;stroke-dasharray:2 2") + `<polygon points="${f1(x2)},${f1(y2)} ${f1(x2 - (x2 - x1) * 0.18 + (y2 - y1) * 0.09)},${f1(y2 - (y2 - y1) * 0.18 - (x2 - x1) * 0.09)} ${f1(x2 - (x2 - x1) * 0.18 - (y2 - y1) * 0.09)},${f1(y2 - (y2 - y1) * 0.18 + (x2 - x1) * 0.09)}" style="fill:#222"/>`;
      const mx = (minX + maxX) / 2 + ox;
      if (showTop) b += circ(mx, 12, "위") + arrow(mx, 24, mx, 36);
      if (showFront) b += circ(12, H - 12, "앞") + arrow(26, H - 20, 44, H - 30);
      if (showSide) b += circ(W - 12, H - 12, "옆") + arrow(W - 26, H - 20, W - 44, H - 30);
    }
    if (opt.extra) b += opt.extra({ P: (r, c, z) => sh(P(r, c, z)), s, W, H });
    return svg(W, H, opt.label || "쌓기나무로 쌓은 모양", b, Math.min(opt.max || 320, W * 1.25));
  }
  const heightsToCubes = h => { const out = []; h.forEach((row, r) => row.forEach((v, c) => { for (let z = 0; z < v; z += 1) out.push([r, c, z]); })); return out; };
  const iso = (h, opt) => isoCubes(heightsToCubes(h), opt);
  // 위·앞·옆에서 본 모양 세 그림(정답용)
  const views = (h, names) => wrapRow((names || ["위", "앞", "옆"]).map(n => {
    const rows = n === "위" ? viewTop(h) : n === "앞" ? viewFront(h) : viewSide(h);
    return tagged(n, grid(rows, { text: false, label: n + "에서 본 모양" }));
  }));
  // 빈 칸 그림 틀(문제용)
  const blank = (n, cols, rows, cell) => tagged(n, grid([], { cols, rowsN: rows, cell, label: n + "에서 본 모양을 그리는 칸" }));
  // 쌓기나무 모양 번호 칸(숫자가 적힌 위에서 본 모양)
  const numgrid = (rows, opt) => grid(rows.map(r => r.map(v => (v ? v : 0))), Object.assign({ text: true, fill: "#bdbdbd", dash: false }, opt || {}));
  // 위에서 본 모양의 숫자(높이)로 바깥 면 수를 센다: 바닥 포함 여부
  const countFaces = (H, bottom) => {
    const R = H.length, C = H[0].length, out = [0, 0, 0, 0, 0, 0, 0];
    const h = (r, c) => (r >= 0 && r < R && c >= 0 && c < C ? H[r][c] : 0);
    for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) for (let z = 0; z < H[r][c]; z += 1) {
      let n = 0;
      if (z === 0 && bottom) n += 1;
      if (z === H[r][c] - 1) n += 1;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { if (h(r + dr, c + dc) <= z) n += 1; });
      out[n] += 1;
    }
    return out;
  };
  const padTop = (rows, n) => { const C = rows[0].length, out = rows.slice(); while (out.length < n) out.unshift(new Array(C).fill(0)); return out; };
  const padLeft = (rows, n) => rows.map(r => r.concat(new Array(Math.max(0, n - r.length)).fill(0)));
  const tbl = (head, body) => `<table style="border-collapse:collapse;margin:8px auto;text-align:center"><tr>${head.map(h => `<td style="border:1px solid #222;width:34px;height:28px">${h}</td>`).join("")}</tr><tr>${body.map(h => `<td style="border:1px solid #222;width:34px;height:28px">${h}</td>`).join("")}</tr></table>`;
  const lattice = (W, H, s) => {
    let b = ""; const w = s * 0.866, hs = s * 0.5, st = "stroke:#555;stroke-width:.8px";
    for (let k = -Math.ceil(H / hs); k * w * 2 < W + H * 2; k += 1) {
      b += L(k * w * 2, 0, k * w * 2 + (H / hs) * w, H, st) + L(k * w * 2, 0, k * w * 2 - (H / hs) * w, H, st);
    }
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;height:auto;display:block;margin:8px auto;border:1px solid #555;border-radius:8px;background:#fff" role="img" aria-label="쌓기나무를 그리는 점 눈금 칸" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="lc"><rect width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#lc)">${b}</g></svg>`;
  };


  // ================= 2차 작업(2026-12-16): 보류 문항 재작업용 도우미 =================
  PAL.wh = { top: "#ffffff", left: "#ffffff", right: "#ffffff" };
  PAL.lt2 = { top: "#f6f6f6", left: "#a9a9a9", right: "#8c8c8c" };
  PAL.dk2 = { top: "#6a6a6a", left: "#3c3c3c", right: "#222222" };
  // 직육면체(왼쪽 면 가로 L칸, 오른쪽 면 가로 W칸, 높이 H칸) 등각 그림. 왼쪽 면=앞쪽, 오른쪽 면=옆쪽.
  // o: c(한 칸), fill{top,left,right}, grid(면마다 칸 선, 기본 true), dash(선을 점선으로), shade{top:[[x,y]],left:[[x,위에서 몇째 줄]],right:[[y,위에서 몇째 줄]]},
  //    shadeFill, cut[[[x,y,z],[x,y,z]]...](자른 선), labels[{p,t,dx,dy,dot}], stroke, front(가장 앞 세로 모서리를 굵은 실선으로)
  function box3(L, W, H, o) {
    o = o || {};
    const c = o.c || 28, w = c * 0.866, hs = c * 0.5, s = c;
    const P = (x, y, z) => [(x + y) * w, (x - y) * hs - z * s];
    const fill = Object.assign({ top: "#fff", left: "#fff", right: "#fff" }, o.fill || {});
    const stroke = o.stroke || "#222";
    const dash = o.dash ? "stroke-dasharray:3 2.5;" : "";
    const gridSt = `stroke:${o.gridStroke || stroke};stroke-width:${o.gridW || 0.8}px;${dash}`;
    const edgeSt = `stroke:${stroke};stroke-width:${o.edgeW || 1.4}px;stroke-linejoin:round;${dash}`;
    const pts = [P(0, 0, H), P(L, 0, H), P(L, W, H), P(0, W, H), P(0, 0, 0), P(L, 0, 0), P(L, W, 0)];
    const labels = o.labels || [];
    let minX = Math.min(...pts.map(q => q[0])), maxX = Math.max(...pts.map(q => q[0]));
    let minY = Math.min(...pts.map(q => q[1])), maxY = Math.max(...pts.map(q => q[1]));
    labels.forEach(l => { const q = P(...l.p); minX = Math.min(minX, q[0] + (l.dx || 0) - 12); maxX = Math.max(maxX, q[0] + (l.dx || 0) + 12); minY = Math.min(minY, q[1] + (l.dy || 0) - 14); maxY = Math.max(maxY, q[1] + (l.dy || 0) + 8); });
    const pad = 6, ox = pad - minX, oy = pad - minY;
    const S = (x, y, z) => { const q = P(x, y, z); return [q[0] + ox, q[1] + oy]; };
    let b = "";
    const face = (arr, f) => poly(arr, `fill:${f};${edgeSt}`);
    const sh = o.shade || {}, shf = o.shadeFill || "#6e6e6e";
    // 윗면
    b += face([S(0, 0, H), S(L, 0, H), S(L, W, H), S(0, W, H)], fill.top);
    (sh.top || []).forEach(([x, y]) => { b += poly([S(x, y, H), S(x + 1, y, H), S(x + 1, y + 1, H), S(x, y + 1, H)], `fill:${shf};stroke:none`); });
    // 왼쪽 면
    b += face([S(0, 0, H), S(L, 0, H), S(L, 0, 0), S(0, 0, 0)], fill.left);
    (sh.left || []).forEach(([x, r]) => { b += poly([S(x, 0, H - r), S(x + 1, 0, H - r), S(x + 1, 0, H - r - 1), S(x, 0, H - r - 1)], `fill:${shf};stroke:none`); });
    // 오른쪽 면
    b += face([S(L, 0, H), S(L, W, H), S(L, W, 0), S(L, 0, 0)], fill.right);
    (sh.right || []).forEach(([y, r]) => { b += poly([S(L, y, H - r), S(L, y + 1, H - r), S(L, y + 1, H - r - 1), S(L, y, H - r - 1)], `fill:${shf};stroke:none`); });
    if (o.grid !== false) {
      for (let i = 1; i < L; i += 1) { b += L_(S(i, 0, H), S(i, W, H), gridSt) + L_(S(i, 0, H), S(i, 0, 0), gridSt); }
      for (let j = 1; j < W; j += 1) { b += L_(S(0, j, H), S(L, j, H), gridSt) + L_(S(L, j, H), S(L, j, 0), gridSt); }
      for (let k = 1; k < H; k += 1) { b += L_(S(0, 0, k), S(L, 0, k), gridSt) + L_(S(L, 0, k), S(L, W, k), gridSt); }
    }
    // 겉선 다시 그리기(칸 색 위)
    b += `<polyline points="${[S(0, 0, H), S(L, 0, H), S(L, W, H)].map(q => f1(q[0]) + "," + f1(q[1])).join(" ")}" style="fill:none;${edgeSt}"/>`;
    b += L_(S(L, 0, H), S(L, 0, 0), `stroke:${stroke};stroke-width:${o.frontW || 1.6}px;`);
    (o.cut || []).forEach(([p1, p2]) => { b += L_(S(...p1), S(...p2), `stroke:${o.cutStroke || "#222"};stroke-width:${o.cutW || 1.3}px;`); });
    labels.forEach(l => {
      const q = S(...l.p);
      if (l.dot) b += `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="2.6" style="fill:#111"/>`;
      b += T(q[0] + (l.dx || 0), q[1] + (l.dy || 0), l.t, "middle", l.size || 14);
    });
    const Wd = maxX - minX + pad * 2, Ht = maxY - minY + pad * 2;
    return svg(Wd, Ht, o.label || "쌓기나무로 쌓은 직육면체", b, o.max || Math.round(Wd * 1.1));
  }
  function L_(a, b2, st) { return `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b2[0])}" y2="${f1(b2[1])}" style="${st}"/>`; }

  // ---------- 비스듬히(캐비닛) 그린 쌓기나무: 앞면은 정사각형, 윗면·오른쪽 면은 평행사변형 ----------
  // H[행(뒤 0 → 앞)][열(왼→오른)] 높이. o: c(한 칸), dx,dy(깊이 한 칸의 이동), fill{front,top,side}
  function oblique(H, o) {
    o = o || {};
    const c = o.c || 30, dx = o.dx || c * 0.5, dy = o.dy || c * 0.48;
    const R = H.length, C = H[0].length, maxH = Math.max(...H.flat());
    const pad = 4, Wd = C * c + R * dx + pad * 2, Ht = maxH * c + R * dy + pad * 2;
    const st = "stroke:#222;stroke-width:1.1px;stroke-linejoin:round;";
    const fl = Object.assign({ front: "#fff", top: "#fff", side: "#fff" }, o.fill || {});
    const cubes = [];
    H.forEach((row, r) => row.forEach((v, col) => { for (let z = 0; z < v; z += 1) cubes.push([r, col, z]); }));
    cubes.sort((a, b2) => a[0] - b2[0] || a[2] - b2[2] || a[1] - b2[1]);
    let b = "";
    cubes.forEach(([r, col, z]) => {
      const px = pad + col * c + (R - 1 - r) * dx, py = pad + R * dy + (maxH - 1 - z) * c - (R - 1 - r) * dy;
      const f = [[px, py], [px + c, py], [px + c, py + c], [px, py + c]];
      const t = [[px, py], [px + c, py], [px + c + dx, py - dy], [px + dx, py - dy]];
      const sd = [[px + c, py], [px + c + dx, py - dy], [px + c + dx, py + c - dy], [px + c, py + c]];
      b += poly(t, `fill:${fl.top};${st}`) + poly(sd, `fill:${fl.side};${st}`) + poly(f, `fill:${fl.front};${st}`);
    });
    const sh = o.shade || {}, shf = o.shadeFill || "#777";
    const PX = (r, col) => pad + col * c + (R - 1 - r) * dx, PY = (r, z) => pad + R * dy + (maxH - 1 - z) * c - (R - 1 - r) * dy;
    (sh.front || []).forEach(([col, k]) => { const px = PX(R - 1, col), py = PY(R - 1, maxH - 1 - k); b += poly([[px, py], [px + c, py], [px + c, py + c], [px, py + c]], `fill:${shf};${st}`); });
    (sh.top || []).forEach(([col, r]) => { const px = PX(r, col), py = PY(r, maxH - 1); b += poly([[px, py], [px + c, py], [px + c + dx, py - dy], [px + dx, py - dy]], `fill:${shf};${st}`); });
    (sh.side || []).forEach(([r, k]) => { const px = PX(r, C - 1), py = PY(r, maxH - 1 - k); b += poly([[px + c, py], [px + c + dx, py - dy], [px + c + dx, py + c - dy], [px + c, py + c]], `fill:${shf};${st}`); });
    return svg(Wd, Ht, o.label || "쌓기나무로 쌓은 모양", b, o.max || Math.round(Wd * 1.2));
  }

  // ---------- 주사위 벽(한 줄) 등각 그림: cols[열] = {h, left:[위→아래 왼쪽 면 눈], top, right:{레벨:눈}} ----------
  const PIPS = { 1: [[.5, .5]], 2: [[.28, .28], [.72, .72]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.28, .28], [.72, .28], [.28, .72], [.72, .72]], 5: [[.27, .27], [.73, .27], [.5, .5], [.27, .73], [.73, .73]], 6: [[.3, .25], [.7, .25], [.3, .5], [.7, .5], [.3, .75], [.7, .75]] };
  function diceWall(cols, o) {
    o = o || {};
    const s = o.s || 40, w = s * 0.866, hs = s * 0.5;
    const P = (r, c, z) => [(c - r) * w, (r + c) * hs - z * s];
    const maxH = Math.max(...cols.map(q => q.h)), C = cols.length;
    const pad = 10, ox = pad + w, oy = pad + maxH * s + 4 + (o.arrow ? 26 : 0);
    const sh = q => [q[0] + ox, q[1] + oy];
    let b = "";
    const st = "stroke:#222;stroke-width:1.1px;stroke-linejoin:round;";
    const pip = (org, u, v, n) => (PIPS[n] || []).map(([a, c2]) => `<circle cx="${f1(org[0] + u[0] * a + v[0] * c2)}" cy="${f1(org[1] + u[1] * a + v[1] * c2)}" r="${f1(s * 0.07)}" style="fill:#111"/>`).join("");
    const list = [];
    cols.forEach((q, c) => { for (let z = 0; z < q.h; z += 1) list.push([c, z]); });
    list.sort((a, b2) => a[0] + a[1] - (b2[0] + b2[1]) || a[1] - b2[1]);
    list.forEach(([c, z]) => {
      const q = cols[c], k = q.h - 1 - z; // 위에서 몇째
      const A = sh(P(0, c, z + 1)), B = sh(P(0, c + 1, z + 1)), Cc = sh(P(1, c + 1, z + 1)), D = sh(P(1, c, z + 1)), C0 = sh(P(1, c + 1, z)), D0 = sh(P(1, c, z)), B0 = sh(P(0, c + 1, z));
      b += poly([A, B, Cc, D], `fill:#fff;${st}`) + poly([D, Cc, C0, D0], `fill:#f3f3f3;${st}`) + poly([Cc, B, B0, C0], `fill:#9a9a9a;${st}`);
      if (z === q.h - 1 && q.top) b += pip(A, [B[0] - A[0], B[1] - A[1]], [D[0] - A[0], D[1] - A[1]], q.top);
      b += pip(D, [Cc[0] - D[0], Cc[1] - D[1]], [D0[0] - D[0], D0[1] - D[1]], q.left[k]);
      const rv = q.right && q.right[k];
      if (rv) b += pip(Cc, [B[0] - Cc[0], B[1] - Cc[1]], [C0[0] - Cc[0], C0[1] - Cc[1]], rv);
    });
    const Wd = C * w * 2 + pad * 2 + w, Ht = oy + C * hs + pad + 8;
    if (o.arrow) b += T(Wd - 20, 16, "A", "middle", 18) + `<line x1="${f1(Wd - 34)}" y1="22" x2="${f1(Wd - 62)}" y2="34" style="stroke:#222;stroke-width:1.2px"/><polygon points="${f1(Wd - 64)},35 ${f1(Wd - 55)},33 ${f1(Wd - 58)},27" style="fill:#222"/>`;
    return svg(Wd, Ht, o.label || "주사위로 쌓은 입체도형", b, o.max || Math.round(Wd));
  }

  // ================= 2단원(소수의 나눗셈) 105~112번 (PDF 105쪽) =================
  add(2, 105, 105, "남은 물의 비율로 처음 물의 양 구하기",
    p("욕조에 물이 들어있다. 물 전체의 0.25만큼은 꽃밭에 물을 주는 데 사용하고, 전체의 0.5만큼은 빨래하는 데 사용하였다. 이때 남은 물의 0.8만큼은 운동화를 빠는 데 사용하였고 남은 물을 모두 사용하여 손을 씻었다. 손을 씻는 데 사용한 물의 양이 0.908 L라고 할 때, 처음에 욕조에 들어있던 물의 양은 몇 L인가?"),
    "18.16 L",
    p("처음 물을 1이라 하면 꽃밭과 빨래에 쓴 뒤 남은 물은 1 − 0.25 − 0.5 = 0.25입니다.") + p("남은 물의 0.8만큼을 운동화에 썼으므로 손을 씻은 물은 남은 물의 1 − 0.8 = 0.2이고, 처음 물의 0.25 × 0.2 = 0.05입니다.") + p("처음 물의 양 × 0.05 = 0.908이므로 처음 물의 양은 0.908 ÷ 0.05 = 18.16 (L)입니다. 검산: 18.16 × 0.05 = 0.908."));

  add(2, 106, 105, "나무 높이의 합과 배수 관계로 은행나무 높이 구하기",
    p("다음은 소희네 집에 있는 나무들의 높이에 대한 설명이다. 은행나무의 높이는 몇 m인가?") +
    `<div style="border:1.5px solid #222;border-radius:4px;padding:8px 12px;margin:8px 0"><div>• 소희네 집에 있는 나무들 중 소나무, 감나무, 벚나무, 은행나무의 높이의 합은 9.91 m이다.</div><div>• 소나무의 높이는 감나무의 높이의 2.4배이다.</div><div>• 감나무의 높이는 벚나무의 높이의 1.6배보다 0.14 m 더 높다.</div><div>• 소나무의 높이는 3.6 m이다.</div></div>`,
    "3.96 m",
    p("감나무의 높이는 3.6 ÷ 2.4 = 1.5 (m)입니다.") + p("벚나무의 높이의 1.6배는 1.5 − 0.14 = 1.36 (m)이므로 벚나무의 높이는 1.36 ÷ 1.6 = 0.85 (m)입니다.") + p("은행나무의 높이는 9.91 − 3.6 − 1.5 − 0.85 = 3.96 (m)입니다."));

  add(2, 107, 105, "짝지은 막대 길이의 평균으로 길이의 비 구하기",
    p("세 막대가 있다. 두 개씩 짝을 지은 막대 길이의 평균이 각각 148.6 cm, 147.5 cm, 141.6 cm이다. 가장 긴 막대는 가장 짧은 막대의 길이의 몇 배가 되는지 반올림하여 소수 첫째 자리까지 나타내어라."),
    "1.1배",
    p("두 막대씩 짝지은 길이의 합은 148.6 × 2 = 297.2, 147.5 × 2 = 295, 141.6 × 2 = 283.2 (cm)입니다.") + p("세 합을 더하면 막대 세 개의 길이의 합이 두 번 들어가므로 (297.2 + 295 + 283.2) ÷ 2 = 437.7 (cm)입니다.") + p("각 막대의 길이는 437.7 − 295 = 142.7, 437.7 − 283.2 = 154.5, 437.7 − 297.2 = 140.5 (cm)이므로 154.5 ÷ 140.5 = 1.0996…이고, 반올림하여 소수 첫째 자리까지 나타내면 1.1배입니다."));

  add(2, 108, 105, "마주 보고 걸어서 만나는 시각 구하기",
    p("명수와 지연이는 4.988 km 떨어진 위치에서 서로 마주 보고 서 있다. 오전 10시에 명수가 지연이 쪽으로 한 시간에 2.46 km를 가는 빠르기로 걸어가고, 지연이는 명수가 출발한 지 10분 뒤에 한 시간에 1.9 km를 가는 빠르기로 명수 쪽으로 걸었다면, 두 사람이 만나는 시각은 언제인가?"),
    "오전 11시 13분",
    p("10분 동안 명수는 2.46 ÷ 6 = 0.41 (km)를 걸어 두 사람 사이의 거리는 4.988 − 0.41 = 4.578 (km)가 됩니다.") + p("이때부터 두 사람은 한 시간에 2.46 + 1.9 = 4.36 (km)씩 가까워지므로 만나기까지 4.578 ÷ 4.36 = 1.05 (시간) = 63분이 걸립니다.") + p("지연이가 출발한 시각은 10시 10분이므로 만나는 시각은 10시 10분 + 63분 = 11시 13분입니다."));

  const ballFig = svg(430, 215, "계단 위에서 공을 떨어뜨렸을 때 튀어 오르는 모양", [
    `<polygon points="20,120 118,120 118,146 196,146 196,176 410,176 410,184 20,184" style="fill:#9a9a9a;stroke:#222;stroke-width:1.2px"/>`,
    L(20, 184, 410, 184, "stroke:#222;stroke-width:1.2px"),
    `<circle cx="52" cy="22" r="10" style="fill:none;stroke:#555;stroke-width:1px;stroke-dasharray:3 2"/>`,
    L(52, 32, 52, 120, "stroke:#222;stroke-width:1.1px"),
    `<polygon points="52,32 49,42 55,42" style="fill:#222"/><polygon points="52,120 49,110 55,110" style="fill:#222"/>`,
    T(4, 70, "처음 공을", "start", 11) + T(4, 84, "떨어뜨린", "start", 11) + T(4, 98, "높이", "start", 11),
    `<path d="M52 32 C 85 28 112 70 118 120" style="fill:none;stroke:#222;stroke-width:1.1px"/>`,
    `<path d="M118 120 C 135 40 165 30 196 146" style="fill:none;stroke:#222;stroke-width:1.1px"/>`,
    `<path d="M196 146 C 215 60 245 48 268 176" style="fill:none;stroke:#222;stroke-width:1.1px"/>`,
    `<path d="M268 176 C 285 100 330 90 350 176" style="fill:none;stroke:#222;stroke-width:1.1px"/>`,
    `<path d="M309 176 L309 100" style="fill:none;stroke:#444;stroke-width:1px;stroke-dasharray:3 2"/>`,
    T(382, 118, "121.92 cm", "middle", 12), L(352, 122, 312, 138, "stroke:#222;stroke-width:.9px"),
    `<circle cx="380" cy="168" r="8" style="fill:#fff;stroke:#222;stroke-width:1px"/>`,
    T(86, 138, "25 cm", "middle", 12), T(157, 168, "30 cm", "middle", 12)
  ].join(""), 430);
  add(2, 109, 105, "계단에서 공이 튀어 오르는 높이로 처음 높이 구하기",
    p("떨어뜨린 높이의 0.8만큼 튀어 오르는 공이 있다. 다음과 같이 공을 계단 위에서 떨어뜨렸을 때 세 번째로 튀어 오른 공의 높이는 바닥에서부터 121.92 cm였다. 처음 공을 떨어뜨린 높이는 몇 cm인지 구하여라.") + ballFig,
    "160 cm",
    p("처음 떨어뜨린 높이를 x cm라 하면 첫 번째로 튀어 오른 높이는 0.8x cm입니다. 이 공이 25 cm 아래의 계단에 떨어지므로 두 번째 튀어 오르기 전 떨어진 높이는 0.8x + 25 (cm)이고, 두 번째로 튀어 오른 높이는 0.8 × (0.8x + 25) = 0.64x + 20 (cm)입니다.") + p("다시 30 cm 아래의 바닥에 떨어지므로 떨어진 높이는 0.64x + 50 (cm), 세 번째로 튀어 오른 높이는 0.8 × (0.64x + 50) = 0.512x + 40 (cm)입니다.") + p("0.512x + 40 = 121.92에서 0.512x = 81.92이므로 x = 81.92 ÷ 0.512 = 160 (cm)입니다. 검산: x = 160이면 첫 번째 튀어 오른 높이 128, 떨어진 높이 153, 두 번째 튀어 오른 높이 122.4, 떨어진 높이 152.4, 세 번째 튀어 오른 높이 152.4 × 0.8 = 121.92입니다."));

  add(2, 110, 105, "두 수도로 물탱크 채우는 시간 구하기",
    p("A 수도에서는 3분 9초 동안 77.49 L의 물이 나오고, B 수도에서는 5분 24초 동안 159.3 L의 물이 나온다. 들이가 1495.71 L인 물탱크에 물을 가득 채우기 위해 A 수도를 10분 동안 틀다가 B 수도를 중간에 함께 틀어서 물을 가득 채웠다. B 수도를 튼 시간은 몇 분 몇 초인지 구하여라."),
    "23분 6초",
    p("A 수도는 3분 9초 = 3.15분 동안 77.49 L이므로 1분에 77.49 ÷ 3.15 = 24.6 (L)가 나옵니다. B 수도는 5분 24초 = 5.4분 동안 159.3 L이므로 1분에 159.3 ÷ 5.4 = 29.5 (L)가 나옵니다.") + p("A 수도를 10분 동안 틀면 246 L가 차고, 남은 물은 1495.71 − 246 = 1249.71 (L)입니다.") + p("두 수도를 함께 틀면 1분에 24.6 + 29.5 = 54.1 (L)씩 차므로 1249.71 ÷ 54.1 = 23.1 (분) = 23분 6초입니다."));

  const stickFig = svg(300, 190, "연못에 꽂은 길이가 같은 막대 A, B, C", [
    L(10, 60, 290, 60, "stroke:#222;stroke-width:1.3px"),
    `<rect x="36" y="20" width="18" height="100" style="fill:#f4f4f4;stroke:#222;stroke-width:1.2px"/>`,
    `<rect x="116" y="31.5" width="18" height="100" style="fill:#f4f4f4;stroke:#222;stroke-width:1.2px"/>`,
    `<rect x="196" y="45" width="18" height="100" style="fill:#f4f4f4;stroke:#222;stroke-width:1.2px"/>`,
    `<path d="M10 118 C 25 124 40 128 55 120 C 80 130 100 132 116 133 C 160 140 170 146 196 148 L214 148 C 240 150 265 150 290 152" style="fill:none;stroke:#222;stroke-width:1.2px"/>`,
    L(36, 20, 134, 20, "stroke:#444;stroke-width:.9px;stroke-dasharray:3 2"), L(116, 31.5, 214, 31.5, "stroke:#444;stroke-width:.9px;stroke-dasharray:3 2"),
    T(86, 17, "23 cm", "middle", 12), T(166, 28, "27 cm", "middle", 12),
    T(45, 14, "A", "middle", 14), T(125, 26, "B", "middle", 14), T(205, 40, "C", "middle", 14),
    T(18, 98, "60 %", "middle", 12), T(238, 112, "85 %", "middle", 12),
    `<path d="M60 70 C 72 82 72 108 60 118" style="fill:none;stroke:#444;stroke-width:.9px;stroke-dasharray:3 2"/>`,
    `<path d="M220 72 C 236 88 236 122 220 140" style="fill:none;stroke:#444;stroke-width:.9px;stroke-dasharray:3 2"/>`
  ].join(""), 300);
  add(2, 111, 105, "막대가 물에 잠긴 비율로 막대가 잠긴 깊이 구하기",
    p("그림과 같이 길이가 같은 3개의 막대로 A, B, C 세 곳에서 연못의 깊이를 재었다. C에서는 막대의 85 %가, A에서는 막대의 60 %가 물 속에 잠겼고, A와 C에서 수면 위로 나온 막대의 길이의 차는 50 cm였다. B에서의 연못의 깊이는 몇 cm인가?") + stickFig,
    "143 cm",
    p("수면 위로 나온 부분은 A가 막대의 40 %, C가 15 %이므로 두 길이의 차 50 cm가 막대의 0.25배입니다. 막대의 길이는 50 ÷ 0.25 = 200 (cm)입니다.") + p("A에서 수면 위로 나온 길이는 200 × 0.4 = 80 (cm)이고, B의 윗부분은 A보다 23 cm 낮으므로 B에서 수면 위로 나온 길이는 80 − 23 = 57 (cm)입니다.") + p("B에서 물 속에 잠긴 길이, 곧 연못의 깊이는 200 − 57 = 143 (cm)입니다. 검산: C에서 수면 위로 나온 길이는 200 × 0.15 = 30 = 57 − 27입니다."));

  add(2, 112, 105, "남은 밭의 넓이로 콩을 심은 밭의 넓이 구하기",
    p("정원이네는 밭을 가지고 있다. 이 밭의 0.55보다 23.7 m² 더 많게 콩을 심고, 나머지의 0.65보다 1.2 m² 적게 팥을 심었다. 아무것도 심지 않은 밭의 넓이가 186 m²일 때, 콩을 심은 밭의 넓이는 몇 m²인가?"),
    "698 m²",
    p("콩을 심고 남은 밭의 넓이를 □라 하면 팥을 심은 넓이는 □ × 0.65 − 1.2이므로 아무것도 심지 않은 밭은 □ − (□ × 0.65 − 1.2) = □ × 0.35 + 1.2 = 186입니다. □ × 0.35 = 184.8이므로 □ = 528 (m²)입니다.") + p("전체 밭의 넓이를 ◇라 하면 ◇ × 0.45 − 23.7 = 528이므로 ◇ × 0.45 = 551.7, ◇ = 1226 (m²)입니다.") + p("콩을 심은 밭의 넓이는 1226 × 0.55 + 23.7 = 674.3 + 23.7 = 698 (m²)입니다. 검산: 콩 698 + 팥 (528 × 0.65 − 1.2 = 342) + 186 = 1226."));

  // ================= 3단원 공간과 입체 1~16번 (PDF 106~107쪽) =================
  const g33 = (n, cell) => blank(n, 3, 3, cell || 28);
  const row3 = (cell) => wrapRow([g33("위", cell), g33("앞", cell), g33("옆", cell)]);
  const H1 = [[0, 0, 2], [0, 3, 2], [1, 2, 1]];
  add(3, 1, 106, "11개로 만든 모양을 위, 앞, 옆에서 본 모양 그리기",
    p("오른쪽은 쌓기나무 11개로 만든 모양이다. 위, 앞, 옆에서 본 모양을 각각 그려라.") + iso(H1, { s: 26, tags: true, max: 230 }) + row3(),
    "위: 3층 모양은 오른쪽 위에서 시작해 아래로 내려오는 계단 모양, 앞: 왼쪽부터 1, 3, 2칸 높이, 옆: 왼쪽부터 2, 3, 2칸 높이 (그림 참고)",
    p("위에서 본 모양: 쌓기나무가 있는 칸은 뒷줄 1칸, 가운데 줄 2칸, 앞줄 3칸입니다.") + p("앞에서 본 모양: 왼쪽 줄부터 가장 높은 쌓기나무의 개수가 1개, 3개, 2개입니다.") + p("옆(오른쪽)에서 본 모양: 왼쪽(앞쪽) 줄부터 2개, 3개, 2개입니다. 쌓기나무는 모두 2 + 3 + 2 + 1 + 2 + 1 = 11개이므로 그림과 맞습니다."),
    { answerVisual: views(H1) });

  const cell3 = (txt, rows) => `<div style="text-align:center"><div style="font-weight:700;margin-bottom:2px">${txt}</div>${numgrid(rows, { cols: 3, rowsN: 3, cell: 24, dash: false })}<div style="font-size:12px;line-height:1">↑</div><div style="font-size:13px">앞</div></div>`;
  add(3, 3, 106, "위에서 본 모양의 수로 옆에서 본 모양이 다른 것 찾기",
    p("쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 썼다. 옆에서 본 모양이 다른 하나를 찾아 써 보아라.") +
    `<div style="border:1.2px solid #777;border-radius:8px;padding:6px 10px;margin:6px auto;max-width:420px">` + wrapRow([
      cell3("가", [[0, 1, 0], [2, 3, 0], [1, 2, 2]]), cell3("나", [[0, 0, 1], [0, 1, 2], [2, 3, 1]]), cell3("다", [[0, 1, 0], [2, 1, 1], [3, 1, 0]])
    ]) + `</div>`,
    "가",
    p("위에서 본 모양의 수는 그 칸에 쌓은 쌓기나무의 개수입니다. 옆(오른쪽)에서 보면 앞쪽 줄부터 줄마다 가장 많은 개수가 보입니다.") + p("가: 앞줄 2개, 가운데 줄 3개, 뒷줄 1개이므로 2, 3, 1입니다. 나: 앞줄 3개, 가운데 줄 2개, 뒷줄 1개이므로 3, 2, 1입니다. 다: 앞줄 3개, 가운데 줄 2개, 뒷줄 1개이므로 3, 2, 1입니다.") + p("나와 다는 같고 가만 다르므로 옆에서 본 모양이 다른 것은 가입니다."));

  const H4 = [[3, 2, 2], [0, 2, 2], [1, 2, 1]];
  add(3, 4, 106, "15개로 쌓은 모양을 위, 앞, 옆에서 본 모양 그리기",
    p("쌓기나무 15개로 쌓은 모양이다. 위, 앞, 옆에서 본 모양을 각각 그려라.") + iso(H4, { s: 26, tags: true, max: 230 }) + row3(),
    "위: 8칸(뒷줄 3칸, 가운데 줄 2칸, 앞줄 3칸), 앞: 왼쪽부터 3, 2, 2칸 높이, 옆: 왼쪽부터 2, 2, 3칸 높이 (그림 참고)",
    p("위에서 본 모양: 쌓기나무가 있는 칸은 뒷줄 3칸, 가운데 줄 2칸, 앞줄 3칸입니다.") + p("앞에서 본 모양: 왼쪽 줄부터 가장 높은 쌓기나무가 3개, 2개, 2개입니다.") + p("옆(오른쪽)에서 본 모양: 앞쪽 줄부터 2개, 2개, 3개입니다. 쌓기나무는 3 + 2 + 2 + 2 + 2 + 1 + 2 + 1 = 15개입니다."),
    { answerVisual: views(H4) });

  const H6 = [[0, 1, 0], [3, 2, 1], [2, 1, 0]], H6n = [[0, 2, 0], [3, 3, 1], [2, 2, 0]];
  add(3, 6, 106, "쌓기나무를 1개씩 더 쌓은 모양을 옆에서 본 모양 그리기",
    p("다음 그림은 쌓기나무 10개로 만든 모양이다. ①, ②, ③ 위에 쌓기나무를 각각 1개씩 더 쌓았을 때 옆에서 본 모양을 그려 보아라.") +
    wrapRow([iso(H6, { s: 28, tags: "side", marks: [[2, 1, 0, "①"], [1, 1, 1, "②"], [0, 1, 0, "③"]], max: 240 }), grid([], { cols: 4, rowsN: 4, cell: 28, label: "옆에서 본 모양을 그리는 칸" })]),
    "옆에서 본 모양: 왼쪽부터 2, 3, 2칸 높이",
    p("①, ②, ③ 위에 1개씩 더 쌓으면 ①의 자리는 1개에서 2개, ②의 자리는 2개에서 3개, ③의 자리는 1개에서 2개가 됩니다.") + p("옆(오른쪽)에서 보면 앞쪽 줄부터 줄마다 가장 높은 쌓기나무가 보입니다. 앞줄은 2개, 가운데 줄은 3개, 뒷줄은 2개이므로 왼쪽부터 2칸, 3칸, 2칸 높이로 그립니다."),
    { answerVisual: tagged("옆", grid(padTop(viewSide(H6n), 4), { cols: 4, rowsN: 4, cell: 28, label: "옆에서 본 모양" })) });

  const g55 = rows => grid(rows, { cols: 5, rowsN: 5, cell: 26 });
  const z5 = () => [0, 0, 0, 0, 0];
  const top7 = [z5(), z5().map((v, i) => (i >= 1 && i <= 3 ? 1 : 0)), z5().map((v, i) => (i >= 1 && i <= 3 ? 1 : 0)), z5(), z5()].slice();
  top7[0] = z5(); top7[1] = z5(); top7[2] = [0, 1, 1, 1, 0]; top7[3] = [0, 1, 1, 1, 0]; top7[4] = z5();
  const side7 = [z5(), [0, 0, 1, 0, 0], [0, 0, 1, 0, 0], [0, 1, 1, 0, 0], z5()];
  add(3, 7, 106, "위, 옆에서 본 모양을 보고 앞에서 본 모양 그리기",
    p("쌓기나무 12개로 만든 모양을 위, 오른쪽 옆에서 본 모양이다. 앞에서 본 모양을 그려 보아라.") +
    wrapRow([tagged("위", g55(top7)), tagged("옆", g55(side7)), tagged("앞", grid([], { cols: 5, rowsN: 5, cell: 26, label: "앞에서 본 모양을 그리는 칸" }))]),
    "앞에서 본 모양: 가로 3칸, 세로 3칸의 정사각형",
    p("위에서 본 모양에서 쌓기나무가 있는 칸은 뒷줄 3칸, 앞줄 3칸으로 모두 6칸입니다.") + p("옆(오른쪽)에서 본 모양은 앞쪽 줄이 1층, 뒷줄이 3층입니다. 앞줄 3칸에 1개씩 3개를 쌓고, 나머지 12 − 3 = 9개를 뒷줄 3칸에 쌓는데 뒷줄의 가장 높은 층이 3층이므로 3개씩 쌓아야 합니다.") + p("따라서 앞에서 보면 세 줄 모두 3층이므로 가로 3칸, 세로 3칸의 정사각형 모양입니다."),
    { answerVisual: tagged("앞", g55([z5(), [0, 1, 1, 1, 0], [0, 1, 1, 1, 0], [0, 1, 1, 1, 0], z5()])) });

  add(3, 9, 107, "쌓은 모양의 겉면에 칠할 페인트의 양 구하기",
    p("한 모서리의 길이가 4 cm인 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 쌓은 모양의 바닥에 닿는 면을 포함한 모든 겉면에 페인트를 칠하려고 한다. 14 cm²를 칠하는 데 1 mL의 페인트가 필요하다면 모든 겉면을 칠하는 데는 몇 mL의 페인트가 필요한지 구하여라.") +
    wrapRow([tagged("위", grid([[5, 0, 2], [3, 2, 2], [1, 0, 1]], { text: true, cell: 30, label: "위에서 본 모양에 쓴 수" })), `<div style="font-size:13px;align-self:center">← 옆<br>↑ 앞</div>`]),
    "64 mL",
    p("쌓기나무의 한 면의 넓이는 4 × 4 = 16 (cm²)입니다.") + p("위와 아래에서 보이는 면은 각각 7개이므로 14개, 앞과 뒤에서 보이는 면은 (왼쪽 줄 10개) + (가운데 줄 4개) + (오른쪽 줄 4개) = 18개, 왼쪽과 오른쪽에서 보이는 면은 (뒷줄 14개) + (가운데 줄 6개) + (앞줄 4개) = 24개입니다. 겉면은 모두 14 + 18 + 24 = 56 (개)입니다.") + p("칠하는 넓이는 56 × 16 = 896 (cm²)이므로 필요한 페인트는 896 ÷ 14 = 64 (mL)입니다."));

  const L10 = [[[1, 1, 1], [1, 1, 1], [1, 0, 0]], [[1, 1, 1], [1, 0, 0], [0, 0, 0]], [[1, 0, 1], [0, 0, 0], [0, 0, 0]]];
  const H10 = [[3, 2, 3], [2, 1, 1], [1, 0, 0]];
  const layer = (n, rows) => `<div style="text-align:center"><div style="font-weight:700;margin-bottom:2px">${n}층</div>${grid(rows, { cols: 3, rowsN: rows.length, cell: 22, label: n + "층 모양" })}<div style="font-size:12px;line-height:1">↑</div><div style="font-size:13px">앞</div></div>`;
  add(3, 10, 107, "층별로 나타낸 모양을 위, 앞, 옆에서 본 모양 그리기",
    p("쌓기나무로 쌓은 모양을 층별로 나타낸 모양을 보고 위, 앞, 오른쪽 옆에서 본 모양을 각각 그려 보아라.") + wrapRow(L10.map((r, i) => layer(i + 1, r))) + row3(24),
    "위: 앞줄 1칸을 뺀 L자 모양(뒤 두 줄 3칸씩, 앞줄 왼쪽 1칸), 앞: 왼쪽부터 3, 2, 3칸 높이, 옆: 왼쪽부터 1, 2, 3칸 높이",
    p("1층은 뒤쪽 두 줄 6칸과 앞줄 왼쪽 1칸, 2층은 뒷줄 3칸과 가운데 줄 왼쪽 1칸, 3층은 뒷줄 양 끝 2칸입니다. 칸마다 쌓은 층 수를 세면 뒷줄은 3, 2, 3, 가운데 줄은 2, 1, 1, 앞줄은 1, 0, 0입니다.") + p("위에서 본 모양은 1층과 같습니다. 앞에서 보면 왼쪽부터 3, 2, 3칸 높이이고, 오른쪽 옆에서 보면 앞쪽 줄부터 1, 2, 3칸 높이입니다."),
    { answerVisual: views(H10) });

  const top14 = [[0, 1, 0, 0, 0], [0, 1, 0, 0, 0], [1, 1, 1, 0, 0], [0, 0, 1, 1, 1], [0, 1, 1, 0, 0]];
  const front14 = [[1, 0, 1, 0, 0], [1, 0, 1, 0, 0], [1, 0, 1, 1, 1], [1, 1, 1, 1, 1]];
  const side14 = [[0, 0, 0, 0, 0], [1, 1, 1, 0, 0], [1, 1, 1, 0, 0], [1, 1, 1, 0, 0], [1, 1, 1, 1, 1]];
  add(3, 14, 107, "위와 앞에서 본 모양으로 옆에서 본 모양 그리기",
    p("위와 앞에서 본 모양이 각각 그림과 같이 되도록 쌓기나무를 쌓았다. 사용한 쌓기나무가 24개일 때, 쌓은 모양의 옆에서 본 모양을 그려 보아라.") +
    wrapRow([tagged("위", grid(top14, { cols: 5, rowsN: 5, cell: 22 })), tagged("앞", grid(front14, { cols: 5, rowsN: 4, cell: 22 })), tagged("오른쪽 옆", grid([], { cols: 5, rowsN: 5, cell: 22, label: "옆에서 본 모양을 그리는 칸" }))]),
    "옆에서 본 모양: 왼쪽부터 4, 4, 4, 1, 1칸 높이",
    p("앞에서 본 모양에서 줄(왼쪽부터)마다 가장 높은 쌓기나무의 개수는 4, 1, 4, 2, 2개입니다.") + p("두 번째 줄에는 쌓기나무가 놓인 칸이 4칸이고 가장 높은 것이 1개이므로 모두 1개씩 4개입니다. 첫째 줄은 4개, 넷째·다섯째 줄은 각각 2개이므로 합이 4 + 4 + 2 + 2 = 12개이고, 셋째 줄 3칸은 24 − 12 = 12개를 쌓아야 하므로 모두 4개씩입니다.") + p("옆(오른쪽)에서는 앞쪽 줄부터 가장 높은 것이 4, 4, 4, 1, 1개이므로 왼쪽부터 4칸, 4칸, 4칸, 1칸, 1칸 높이로 그립니다."),
    { answerVisual: tagged("오른쪽 옆", grid([[0, 0, 0, 0, 0], [1, 1, 1, 0, 0], [1, 1, 1, 0, 0], [1, 1, 1, 0, 0], [1, 1, 1, 1, 1]], { cols: 5, rowsN: 5, cell: 22, label: "옆에서 본 모양" })) });

  const H16 = [[2, 2, 1], [1, 0, 0]];
  add(3, 16, 107, "위, 앞, 옆에서 본 모양으로 쌓기나무 모양 그리기",
    p("위, 앞, 오른쪽 옆에서 본 모양이 각각 다음과 같을 때 쌓기나무의 모양을 그려 보아라.") +
    wrapRow([tagged("위", grid([[1, 1, 1], [1, 0, 0]], { cols: 3, rowsN: 2, cell: 28 })), tagged("앞", grid([[1, 1, 0], [1, 1, 1]], { cols: 3, rowsN: 2, cell: 28 })), tagged("옆(오른쪽)", grid([[0, 1], [1, 1]], { cols: 2, rowsN: 2, cell: 28 }))]) + lattice(400, 170, 28),
    "쌓기나무의 모양: 뒷줄에 2개, 2개, 1개를 쌓고 앞줄 왼쪽에 1개를 쌓은 모양(6개)",
    p("위에서 본 모양에서 쌓기나무가 있는 칸은 뒷줄 3칸과 앞줄 왼쪽 1칸입니다.") + p("옆(오른쪽)에서 본 모양에서 앞줄은 1층, 뒷줄은 2층입니다. 앞에서 본 모양에서 왼쪽·가운데 줄은 2층, 오른쪽 줄은 1층이므로 뒷줄은 왼쪽부터 2개, 2개, 1개이고 앞줄 왼쪽은 1개입니다.") + p("모두 2 + 2 + 1 + 1 = 6개입니다."),
    { answerVisual: iso(H16, { s: 28, max: 220 }) });


  // ---- 3단원 보류(그림 판독·정답 확인 필요) 1쪽 ----
  const H2 = [[3, 1, 1], [2, 2, 1], [1, 1, 0]];
  const dark2 = new Set(["2,0,0", "1,1,1", "1,2,0"]);
  const H2n = [[3, 1, 1], [2, 1, 0], [0, 1, 0]];
  add(3, 2, 106, "색칠한 쌓기나무를 빼낸 뒤 위, 앞, 옆에서 본 모양 그리기",
    p("오른쪽은 쌓기나무 12개로 쌓은 모양이다. 색칠한 쌓기나무 3개를 빼내었을 때 위, 앞, 옆에서 본 모양을 각각 그려라.") + iso(H2, { s: 26, tags: true, max: 230, color: (r, c, z) => (dark2.has(r + "," + c + "," + z) ? "dk" : "n") }) + row3(),
    "위: 뒷줄 3칸, 가운데 줄 왼쪽 2칸, 앞줄 가운데 1칸 / 앞: 왼쪽부터 3, 1, 1칸 높이 / 옆: 왼쪽부터 1, 2, 3칸 높이 (그림 참고)",
    p("색칠한 쌓기나무 3개를 빼면 12 − 3 = 9개가 남습니다. 남은 모양을 줄별로 세면 뒷줄은 왼쪽부터 3개, 1개, 1개, 가운데 줄은 왼쪽부터 2개, 1개, 앞줄은 가운데 1개입니다.") + p("위에서 본 모양은 쌓기나무가 놓인 칸을 그리고, 앞에서 본 모양은 왼쪽 줄부터 가장 높은 쌓기나무의 개수가 3개, 1개, 1개, 옆(오른쪽)에서 본 모양은 앞쪽 줄부터 1개, 2개, 3개이므로 그 높이만큼 칸을 그립니다."),
    { answerVisual: views(H2n) });
  const H5 = [[0, 0, 2], [2, 3, 1], [0, 1, 2]];
  const dark5 = new Set(["2,1,0", "2,2,1", "1,1,2"]);
  const H5n = [[0, 0, 2], [2, 2, 1], [0, 0, 1]];
  add(3, 5, 106, "색칠한 쌓기나무 3개를 빼낸 뒤 위, 앞, 옆에서 본 모양 그리기",
    p("오른쪽은 쌓기나무 11개로 쌓은 모양이다. 색칠한 쌓기나무 3개를 빼내었을 때 위, 앞, 옆에서 본 모양을 각각 그려 보아라.") + iso(H5, { s: 26, tags: true, max: 230, color: (r, c, z) => (dark5.has(r + "," + c + "," + z) ? "bk" : "n") }) + row3(),
    "위: 뒷줄 오른쪽 1칸, 가운데 줄 3칸, 앞줄 오른쪽 1칸 / 앞: 왼쪽부터 2, 2, 2칸 높이 / 옆: 왼쪽부터 1, 2, 2칸 높이 (그림 참고)",
    p("색칠한 쌓기나무 3개를 빼면 11 − 3 = 8개가 남습니다. 남은 모양을 줄별로 세면 뒷줄은 오른쪽에 2개, 가운데 줄은 왼쪽부터 2개, 2개, 1개, 앞줄은 오른쪽에 1개입니다.") + p("위에서 본 모양은 쌓기나무가 놓인 칸을 그리고, 앞에서 본 모양은 왼쪽 줄부터 가장 높은 쌓기나무의 개수가 2개, 2개, 2개, 옆(오른쪽)에서 본 모양은 앞쪽 줄부터 1개, 2개, 2개이므로 그 높이만큼 칸을 그립니다."),
    { answerVisual: views(H5n) });
  add(3, 8, 106, "위, 앞, 옆에서 본 모양이 될 수 있는 쌓은 모양 찾기",
    p("쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 모양이다. 가능한 모양을 모두 찾아 기호를 써라.") +
    wrapRow([tagged("위", grid([[1, 1, 0], [1, 1, 0], [1, 1, 0]], { cols: 3, rowsN: 3, cell: 24 })), tagged("앞", grid([[1, 0, 0], [1, 1, 0], [1, 1, 0]], { cols: 3, rowsN: 3, cell: 24 })), tagged("옆", grid([[0, 1, 0], [0, 1, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 24 }))]),
    "가, 다", p("위, 앞, 옆에서 본 모양에 맞게 가, 나, 다의 쌓기나무 개수를 세어 맞는 것을 찾습니다."), { hold: HOLD_FIG });
  add(3, 11, 107, "주사위로 쌓은 입체도형을 A 방향에서 본 모양과 눈의 수 쓰기",
    p("주사위는 마주 보는 면의 눈의 수의 합이 7이다. 주사위 9개를 쌓아 다음과 같은 입체도형을 만들었을 때, A 방향에서 본 모양을 그리고 주사위의 눈의 수를 써넣어라."),
    "원본 그림을 확인한 뒤 정합니다.", p("마주 보는 면의 눈의 수의 합이 7임을 이용합니다."), { hold: HOLD_FIG });
  const H12 = [[6, 3, 2, 2, 1, 1, 1], [4, 3, 2, 2, 1, 0, 0], [3, 2, 2, 1, 0, 0, 0], [2, 1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0, 0]];
  add(3, 12, 107, "40개로 쌓은 계단 모양을 앞, 옆에서 본 모양 그리기",
    p("쌓기나무 40개를 오른쪽 그림과 같이 쌓았다. 이 도형을 앞, 옆에서 본 모양을 그려 보아라.") + iso(H12, { s: 22, tags: "fs", max: 330 }) + wrapRow([blank("앞", 8, 8, 24), blank("옆", 8, 8, 24)]),
    "앞: 왼쪽부터 6, 3, 2, 2, 1, 1, 1칸 높이 / 옆: 왼쪽부터 1, 2, 3, 4, 6칸 높이 (그림 참고)",
    p("앞에서 본 모양은 왼쪽 줄부터 가장 높은 쌓기나무의 개수가 6개, 3개, 2개, 2개, 1개, 1개, 1개입니다.") + p("옆(오른쪽)에서 본 모양은 앞쪽 줄부터 가장 높은 쌓기나무의 개수가 1개, 2개, 3개, 4개, 6개입니다. 앞쪽 줄부터 쌓기나무를 세면 1 + 3 + 8 + 12 + 16 = 40(개)로 맞습니다."),
    { answerVisual: wrapRow([tagged("앞", grid(padLeft(padTop(viewFront(H12), 8), 8), { cols: 8, rowsN: 8, cell: 24, label: "앞에서 본 모양" })), tagged("옆", grid(padLeft(padTop(viewSide(H12), 8), 8), { cols: 8, rowsN: 8, cell: 24, label: "옆에서 본 모양" }))]) });
  add(3, 13, 107, "위에서 본 모양의 수로 페인트를 칠한 면의 넓이 구하기",
    p("한 모서리의 길이가 2 cm인 정육면체 모양의 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 썼다. 이 모양의 바깥쪽 면에 페인트를 칠했다. 페인트를 칠한 면의 넓이는 모두 몇 cm²인가? (단, 바닥면에 닿는 면도 칠한다.)") +
    wrapRow([tagged("위", grid([[0, 0, 0, 3], [2, 3, 4, 2], [0, 1, 0, 0]], { text: true, cols: 4, rowsN: 3, cell: 30 })), `<div style="font-size:13px;align-self:center">← 옆<br>↑ 앞</div>`]),
    "208 cm²",
    p("위와 아래에서 보이는 면은 각각 6개씩 12개, 앞뒤로 보이는 면은 24개, 왼쪽·오른쪽으로 보이는 면은 16개입니다. 모두 12 + 24 + 16 = 52개이고 한 면의 넓이가 2 × 2 = 4 (cm²)이므로 52 × 4 = 208 (cm²)입니다."),
    { hold: HOLD_FIG });
  const H15 = [[0, 2, 3], [1, 2, 2]];
  const H15max = [[1, 0, 0], [1, 2, 0], [1, 2, 3], [1, 2, 2]];
  add(3, 15, 107, "뒤쪽이 보이지 않을 때 쌓기나무가 가장 많은 경우의 앞, 옆에서 본 모양",
    p("오른쪽 쌓기나무 모양에서 뒤쪽에 쌓은 쌓기나무는 보이지 않는다. 사용된 쌓기나무의 개수가 가장 많을 때, 앞, 옆에서 본 모양을 각각 그려라.") + iso(H15, { s: 28, tags: "fs", max: 230 }) + wrapRow([blank("앞", 4, 4, 26), blank("옆", 4, 4, 26)]),
    "앞: 왼쪽부터 1, 2, 3칸 높이 / 옆: 왼쪽부터 2, 3, 2, 1칸 높이 (그림 참고)",
    p("그림에서 보이지 않는 뒤쪽 칸에는 보이는 모양이 달라지지 않는 범위에서 쌓기나무를 가장 많이 쌓습니다. 왼쪽 줄의 뒤쪽 3칸에 1개씩, 가운데 줄의 뒤쪽 한 칸에 2개를 더 쌓을 수 있습니다. 뒷줄부터 세면 쌓기나무는 모두 1 + 3 + 6 + 5 = 15(개)입니다.") + p("앞에서 본 모양은 왼쪽 줄부터 1개, 2개, 3개, 옆(오른쪽)에서 본 모양은 앞쪽 줄부터 2개, 3개, 2개, 1개입니다."),
    { answerVisual: wrapRow([tagged("앞", grid(padLeft(padTop(viewFront(H15max), 4), 4), { cols: 4, rowsN: 4, cell: 26, label: "앞에서 본 모양" })), tagged("옆", grid(padLeft(padTop(viewSide(H15max), 4), 4), { cols: 4, rowsN: 4, cell: 26, label: "옆에서 본 모양" }))]) });


  // ================= 3단원 17~32번 (PDF 108~109쪽) =================
  // 위층부터 6층 1개, 5층 4개, 4층 7개: 가운데 1개에 세 방향으로 한 개씩 늘어나는 팔(층 사이를 띄워 그림)
  const L17 = [["6층", 0, 5.6], ["5층", 1, 2.8], ["4층", 2, 0]];
  const cubes17 = []; L17.forEach(([, k, z]) => { cubes17.push([0, 0, z]); for (let i = 1; i <= k; i += 1) cubes17.push([i, 0, z], [0, i, z], [0, -i, z]); });
  const fig17 = isoCubes(cubes17, {
    s: 26, max: 300, padR: 70, label: "1층부터 6층까지 쌓은 쌓기나무 중 위 세 층",
    extra: g => {
      const dash = "stroke:#222;stroke-width:1px;stroke-dasharray:3 3";
      let o = "";
      L17.slice(0, 2).forEach(([, k, z], li) => { const zb = L17[li + 1][2] + 1;
        const cells = [[0, 0]]; for (let i = 1; i <= k; i += 1) cells.push([i, 0], [0, i], [0, -i]);
        cells.forEach(([r, c]) => [[r + 1, c], [r + 1, c + 1], [r, c + 1]].forEach(([a, b]) => { const p = g.P(a, b, z), q = g.P(a, b, zb); o += L(p[0], p[1], q[0], q[1], dash); }));
      });
      const d = g.P(1, 1, 0); o += L(d[0], d[1] + 4, d[0], d[1] + 46, "stroke:#222;stroke-width:2.4px;stroke-dasharray:2.4 5;stroke-linecap:round");
      L17.forEach(([t, k, z]) => {
        const q = g.P(0.5, k + 1, z + 0.5), y = q[1], x0 = g.W - 50;
        o += L(x0, y, q[0] + 6, y, "stroke:#222;stroke-width:1.2px;stroke-dasharray:2 2") + `<polygon points="${f1(q[0] + 1)},${f1(y)} ${f1(q[0] + 9)},${f1(y - 3.5)} ${f1(q[0] + 9)},${f1(y + 3.5)}" style="fill:#222"/>` + T(g.W - 26, y + 5, t, "middle", 14);
      });
      return o;
    }
  });
  add(3, 17, 108, "같은 규칙으로 6층까지 쌓은 쌓기나무의 개수 구하기",
    `<div style="display:flex;align-items:center;gap:14px;">` + `<div style="flex:1 1 0;min-width:0">` + p("오른쪽과 같은 규칙으로 1층부터 6층까지 쌓기나무를 쌓았다. 사용한 쌓기나무는 모두 몇 개인가?") + `</div><div style="flex:0 0 46%">${fig17}</div></div>`,
    "51개",
    p("6층은 1개, 5층은 가운데 1개에 세 방향으로 1개씩 붙인 4개, 4층은 세 방향으로 2개씩 붙인 7개입니다. 한 층 내려갈 때마다 세 방향으로 1개씩, 모두 3개씩 늘어납니다.") + p("3층은 10개, 2층은 13개, 1층은 16개입니다.") + p("따라서 사용한 쌓기나무는 1 + 4 + 7 + 10 + 13 + 16 = 51 (개)입니다."));

  const Lsh = n => { const h = []; for (let r = 0; r < 2 * n; r += 1) { h.push([]); for (let c = 0; c < 2 * n; c += 1) h[r].push(r >= n && c >= n ? 0 : n); } return h; };
  add(3, 18, 108, "규칙에 따라 만든 다섯 번째 도형의 쌓기나무 개수 구하기",
    p("어떤 규칙에 따라 아래와 같이 쌓기나무로 도형을 만든다. 다섯 번째 도형을 만드는 데 필요한 쌓기나무는 모두 몇 개인가?") +
    wrapRow([cap("첫 번째", iso(Lsh(1), { s: 18, max: 120 })), cap("두 번째", iso(Lsh(2), { s: 18, max: 190 })), cap("세 번째", iso(Lsh(3), { s: 18, max: 250 })), "<div style=\"align-self:center\">…</div>"]),
    "375개",
    p("첫 번째 도형은 쌓기나무 3개이고, 두 번째 도형은 한 층에 2 × 2 = 4개씩 놓인 3묶음(12개)이 2층이어서 24개, 세 번째 도형은 3 × 3 = 9개씩 3묶음(27개)이 3층이어서 81개입니다.") + p("n번째 도형은 한 모서리가 n개인 정육면체 모양 3묶음이므로 n × n × n × 3 (개)입니다.") + p("다섯 번째 도형은 5 × 5 × 5 × 3 = 375 (개)입니다."));

  // 5층(2x2) 4층(3x3) 3층(4x4): 가운데 맞춰 쌓은 위 세 층이 보인다
  const T19 = [["5층", 2, 2], ["4층", 3, 1], ["3층", 4, 0]];
  const tower19 = (() => { const cu = []; T19.forEach(([, n, z]) => { const o = (4 - n) / 2; for (let r = 0; r < n; r += 1) for (let c = 0; c < n; c += 1) cu.push([r + o, c + o, z]); }); return cu; })();
  const tower19Fig = isoCubes(tower19, {
    s: 30, max: 340, padR: 76, label: "5층 돌탑의 위 세 층",
    extra: g => T19.map(([t, n, z]) => {
      const o = (4 - n) / 2, q = g.P(o + n * 0.7, o + n, z + 0.5), y = q[1], x0 = g.W - 52;
      return L(x0, y, q[0] + 6, y, "stroke:#222;stroke-width:1.2px;stroke-dasharray:2 2") + `<polygon points="${f1(q[0] + 1)},${f1(y)} ${f1(q[0] + 9)},${f1(y - 3.5)} ${f1(q[0] + 9)},${f1(y + 3.5)}" style="fill:#222"/>` + T(g.W - 28, y + 5, t, "middle", 14);
    }).join("")
  });
  add(3, 19, 108, "돌탑에서 어느 방향에서도 보이지 않는 돌의 개수 구하기",
    `<div style="display:flex;align-items:center;gap:14px;">` + `<div style="flex:1 1 0;min-width:0">` + p("크기가 같은 정육면체 모양의 돌을 가장 적게 사용하여 오른쪽 그림과 같이 일정한 규칙으로 5층짜리 돌탑을 쌓았다. 어느 방향에서 보아도 보이지 않는 돌은 모두 몇 개인가? (단, 바닥에 닿는 면은 보이지 않는 면으로 생각한다.)") + `</div><div style="flex:0 0 52%">${tower19Fig}</div></div>`,
    "30개",
    p("돌탑은 위에서부터 5층 2 × 2개, 4층 3 × 3개, 3층 4 × 4개, 2층 5 × 5개, 1층 6 × 6개로 한 층씩 가운데 맞춰 쌓았습니다.") + p("어느 방향에서 보아도 보이지 않는 돌은 위층의 돌에 덮이고, 앞·뒤·왼쪽·오른쪽 옆면도 모두 다른 돌에 닿는 안쪽 돌입니다. 각 층에서 가장 바깥 줄의 돌은 옆면이 보이므로, 바깥 줄을 뺀 (한 줄의 개수 − 2) × (한 줄의 개수 − 2)개가 안쪽 돌입니다.") + p("5층은 0개, 4층은 1 × 1 = 1(개), 3층은 2 × 2 = 4(개), 2층은 3 × 3 = 9(개), 1층은 4 × 4 = 16(개)입니다. (바닥에 닿는 면은 보이지 않는 면으로 보므로 1층도 같은 방법으로 셉니다.)") + p("따라서 보이지 않는 돌은 0 + 1 + 4 + 9 + 16 = 30 (개)입니다."));

  const n20 = (a, b, c) => numgrid([[1, a, 0], [3, b, 0], [0, c, 1]], { cols: 3, rowsN: 3, cell: 24, dash: false });
  const p20 = (t, a, b, c, d) => `<div style="text-align:center"><div style="font-weight:700">위</div>${numgrid([[1, a, 0], [3, b, 0], [0, c, d]], { cols: 3, rowsN: 3, cell: 24, dash: false })}<div style="font-size:12px;line-height:1">↑</div><div style="font-size:13px">앞</div><div style="margin-top:2px">${t}</div></div>`;
  add(3, 20, 108, "규칙에 따라 쌓은 열 번째 모양의 쌓기나무 개수 구하기",
    p("쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 다음과 같은 규칙에 따라 쌓기나무를 쌓을 때 10째에 올 모양의 쌓기나무는 몇 개인지 구하여라.") +
    wrapRow([p20("첫째", 1, 2, 3, 1), p20("둘째", 2, 4, 4, 1), p20("셋째", 3, 6, 5, 1), "<div style=\"align-self:center\">……</div>"]),
    "47개",
    p("첫째, 둘째, 셋째 모양의 칸에 쓴 수를 비교합니다. 왼쪽 두 칸(1, 3)과 오른쪽 아래 칸(1)은 항상 같고, 가운데 줄의 위 칸은 1, 2, 3, 가운데 칸은 2, 4, 6, 아래 칸은 3, 4, 5로 변합니다.") + p("□째 모양에서 이 세 칸은 □, □ × 2, □ + 2이므로 쌓기나무는 모두 1 + 3 + 1 + □ + □ × 2 + □ + 2 = □ × 4 + 7 (개)입니다. 첫째 11개, 둘째 15개, 셋째 19개와 맞습니다.") + p("10째에는 10 × 4 + 7 = 47 (개)입니다."));

  add(3, 21, 108, "위, 앞, 옆에서 본 모양대로 쌓는 방법의 수 구하기",
    p("쌓기나무를 쌓아 만든 입체도형을 위, 앞, 오른쪽 옆에서 본 모양이 다음 그림과 같다. 이와 같이 되도록 쌓기나무를 쌓는 방법은 모두 몇 가지가 있는가?") +
    wrapRow([cap("&lt;위&gt;", `<div style="display:flex;align-items:center;gap:4px">${grid([[0, 1, 0], [1, 1, 0], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 26 })}<div style="font-size:12px">← 옆</div></div><div style="font-size:12px;line-height:1">↑<br>앞</div>`), cap("&lt;앞&gt;", grid([[0, 0, 1], [1, 0, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 26 })), cap("&lt;옆&gt;", grid([[1, 0, 0], [1, 1, 0], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 26 }))]),
    "2가지",
    p("위에서 본 모양의 칸에 쌓은 개수를 정합니다. 옆에서 본 모양에서 앞쪽 줄이 3개, 가운데 줄이 2개, 뒷줄이 1개로 보이고, 앞에서 본 모양에서 왼쪽 줄이 2개, 가운데 줄이 1개, 오른쪽 줄이 3개로 보입니다.") + p("뒷줄(1칸)은 1개입니다. 앞줄의 오른쪽 끝 칸은 3개입니다. 가운데 줄에서 앞에서 본 가운데 줄(1개)에 있는 칸은 모두 1개이므로 가운데 줄의 가운데 칸은 1개이고, 가운데 줄이 2개가 되려면 왼쪽 칸이 2개입니다. 앞줄의 가운데 칸도 1개입니다.") + p("남은 칸은 앞줄의 왼쪽 칸 하나뿐이고, 이 칸은 앞에서 본 모양의 왼쪽 줄이 2개이므로 1개 또는 2개가 가능합니다. 따라서 쌓는 방법은 2가지입니다."));

  const H22 = [[1, 2, 2], [1, 0, 0], [3, 2, 0]];
  add(3, 22, 108, "쌓은 모양에 쌓기나무를 더 쌓아 정육면체로 만들기",
    p("다음은 쌓기나무로 쌓은 모양과 위에서 본 모양이다. 쌓은 모양에 쌓기나무를 더 쌓아서 정육면체 모양을 만들려고 한다. 가장 작은 정육면체 모양을 만들 때 더 필요한 쌓기나무는 몇 개인지 구하여라.") +
    wrapRow([iso(H22, { s: 30, tags: "front", max: 250 }), tagged("위", grid([[1, 1, 1], [1, 0, 0], [1, 1, 0]], { cols: 3, rowsN: 3, cell: 28 }))]),
    "16개",
    p("위에서 본 모양에서 쌓기나무가 놓인 칸은 6칸입니다. 그림에서 앞줄 왼쪽 두 칸은 3개, 2개이고 뒷줄 오른쪽 두 칸은 2개씩입니다. 뒷줄 왼쪽 칸과 가운데 줄 왼쪽 칸은 그림에서 가려져 있지만 위에서 본 모양에 있으므로 쌓기나무가 있고, 더 높이 쌓으면 그림에 보이므로 1개씩입니다.") + p("쌓은 쌓기나무는 3 + 2 + 2 + 2 + 1 + 1 = 11(개)입니다. 가장 높은 곳이 3개이고 위에서 본 모양이 3칸 × 3칸이므로 가장 작은 정육면체는 한 모서리에 쌓기나무가 3개인 3 × 3 × 3 = 27(개)입니다.") + p("더 필요한 쌓기나무는 27 − 11 = 16(개)입니다."));

  add(3, 23, 108, "정육면체를 만들 때 더 쌓아야 하는 쌓기나무의 개수 구하기",
    p("위, 앞, 오른쪽 옆에서 본 모양이 다음과 같도록 쌓기나무를 쌓았다. 가장 적은 개수의 쌓기나무를 더 쌓아 정육면체를 만들려고 할 때 더 쌓아야 하는 쌓기나무는 몇 개인지 구하여라.") +
    wrapRow([tagged("위", grid([[1, 1, 1], [1, 1, 1], [0, 1, 0]], { cols: 3, rowsN: 3, cell: 28 })), tagged("앞", grid([[1, 1, 0], [1, 1, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 28 })), tagged("옆", grid([[0, 0, 1], [0, 1, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 28 }))]),
    "12개",
    p("위에서 본 모양에서 쌓기나무가 놓인 칸은 7칸이고, 앞에서 본 모양은 왼쪽부터 3, 3, 2층, 옆에서 본 모양은 앞쪽 줄부터 1, 2, 3층입니다. 정육면체를 만들기 위해 더 쌓을 개수가 가장 적으려면 쌓아 놓은 쌓기나무가 가장 많은 경우를 생각합니다.") + p("뒷줄은 3, 3, 2개, 가운데 줄은 모두 2개(옆에서 본 모양의 가운데 줄이 2층), 앞줄은 가운데 칸 1개입니다. 쌓은 쌓기나무는 3 + 3 + 2 + 2 + 2 + 2 + 1 = 15 (개)이고, 만들어야 할 정육면체는 3 × 3 × 3 = 27 (개)입니다.") + p("더 쌓아야 하는 쌓기나무는 27 − 15 = 12 (개)입니다."));

  add(3, 24, 108, "받침대 위에 쌓은 도형의 쌓는 방법의 수 구하기",
    p("쌓기나무를 이용하여 다음과 같은 받침대 위에 어떤 도형을 만든다. 이 도형을 위에서 본 모양, 앞에서 본 모양, 옆에서 본 모양이 각각 다음 그림과 같이 되도록 쌓는 방법은 모두 몇 가지인가? (단, 받침대에서 7, 8, 9번이 보이는 방향이 앞에서 본 모양이며, 3, 6, 9번이 보이는 방향이 옆에서 본 모양이다.)") +
    wrapRow([cap("(받침대)", grid([[1, 2, 3], [4, 5, 6], [7, 8, 9]], { text: true, cols: 3, rowsN: 3, cell: 24, fill: "#fff", dash: false })), cap("(위에서 본 모양)", grid([[1, 1, 1], [1, 1, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 24, fill: "#fff" })), cap("(앞에서 본 모양)", grid([[0, 0, 1], [1, 0, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 24, fill: "#fff" })), cap("(옆에서 본 모양)", grid([[0, 1, 0], [1, 1, 0], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 24, fill: "#fff" }))]),
    "5가지",
    p("위에서 본 모양이 3 × 3 정사각형이므로 9칸에 모두 쌓기나무가 1개 이상 있습니다. 받침대의 번호를 칸 이름으로 하면 앞에서 본 모양에서 세로줄(1·4·7번, 2·5·8번, 3·6·9번)의 가장 높은 층은 2, 1, 3이고, 옆에서 본 모양에서 가로줄(1·2·3번, 4·5·6번, 7·8·9번)의 가장 높은 층은 1, 3, 2입니다.") + p("가운데 세로줄이 1층이므로 2, 5, 8번은 1개이고, 첫 가로줄이 1층이므로 1, 3번도 1개입니다. 둘째 가로줄의 3층은 6번이어야 하므로 6번은 3개입니다. 4번은 1개나 2개, 7번은 1개나 2개, 9번은 1개나 2개입니다.") + p("첫 세로줄(1·4·7번)에 2층이 있으려면 4번이나 7번이 2개이고, 셋째 가로줄(7·8·9번)에 2층이 있으려면 7번이나 9번이 2개여야 합니다. 7번이 2개이면 4번, 9번은 각각 1개 또는 2개로 4가지, 7번이 1개이면 4번과 9번이 모두 2개로 1가지이므로 모두 5가지입니다."));


  const stair4 = [[0, 0, 0, 1], [0, 0, 1, 1], [0, 1, 1, 1], [1, 1, 1, 1]];
  add(3, 25, 109, "앞, 옆에서 본 모양으로 쌓기나무 개수의 차 구하기",
    p("앞과 오른쪽 옆에서 본 모양이 다음과 같도록 쌓기나무를 쌓으려고 한다. 쌓기나무를 가장 많이 사용할 때와 가장 적게 사용할 때의 쌓기나무의 개수의 차는 몇 개인가? (단, 쌓기나무는 면끼리 맞닿게 쌓는다.)") +
    wrapRow([tagged("앞", grid(stair4, { cols: 4, rowsN: 4, cell: 28 })), tagged("옆", grid(stair4, { cols: 4, rowsN: 4, cell: 28 }))]),
    "17개",
    p("앞에서 본 모양은 왼쪽 줄부터 1, 2, 3, 4층이고, 옆에서 본 모양은 앞쪽 줄부터 1, 2, 3, 4층입니다.") + p("가장 많을 때: 각 칸에는 (그 칸이 속한 앞쪽 줄의 층, 세로줄의 층) 중 작은 쪽까지 쌓을 수 있습니다. 뒷줄부터 1+2+3+4, 1+2+3+3, 1+2+2+2, 1+1+1+1 = 10 + 9 + 7 + 4 = 30 (개)입니다.") + p("가장 적을 때: 4층, 3층, 2층, 1층이 보이도록 대각선으로 놓으면 10개이지만 면끼리 맞닿아야 하므로 서로 떨어진 4곳을 잇는 쌓기나무 3개가 더 필요하여 13개입니다.") + p("따라서 개수의 차는 30 − 13 = 17 (개)입니다."));

  add(3, 26, 109, "위, 앞, 옆에서 본 모양으로 쌓기나무 모양의 가짓수 구하기",
    p("위, 앞, 오른쪽 옆에서 본 모양을 보고 쌓기나무를 쌓아 모양을 만들려고 한다. 모두 몇 가지로 만들 수 있는지 구하여라. (단, 돌렸을 때 같은 모양은 한 가지로 생각한다.)") +
    wrapRow([tagged("위", grid([[1, 1, 1], [1, 1, 0], [1, 0, 0]], { cols: 3, rowsN: 3, cell: 28 })), tagged("앞", grid([[0, 1, 0], [1, 1, 0], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 28 })), tagged("옆(오른쪽)", grid([[0, 1, 0], [1, 1, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 28 }))]),
    "6가지",
    p("위에서 본 모양의 칸을 뒷줄 왼쪽부터 ①, ②, ③, 가운데 줄 왼쪽부터 ④, ⑤, 앞줄을 ⑥이라 합니다. 앞에서 본 모양은 왼쪽부터 2, 3, 1층, 옆에서 본 모양은 앞쪽 줄부터 2, 3, 2층입니다.") + p("⑥은 앞쪽 줄의 2층이므로 2개, ③은 앞에서 본 오른쪽 줄이 1층이므로 1개입니다. 가운데 줄이 3층인데 ④는 앞에서 본 왼쪽 줄이 2층이어서 2개 이하이므로 ⑤가 3개입니다. ④는 1개 또는 2개(2가지)입니다.") + p("뒷줄은 2층이 있어야 하는데 ①, ②는 2개 이하이므로 (①, ②)가 (2, 1), (1, 2), (2, 2)인 3가지입니다. 따라서 모두 2 × 3 = 6 (가지)입니다."));

  add(3, 27, 109, "같은 모양을 만들기 위해 필요한 쌓기나무의 최소와 최대 개수의 합 구하기",
    p("쌓기나무로 위, 앞, 오른쪽 옆에서 본 모양이 다음과 같도록 쌓으려고 한다. 이와 같은 모양을 만들기 위해 필요한 쌓기나무의 최소 개수와 최대 개수의 합을 구하여라.") +
    wrapRow([tagged("위", grid([[0, 0, 1, 1], [1, 1, 1, 1], [0, 1, 0, 1]], { cols: 4, rowsN: 3, cell: 26 })), tagged("앞", grid([[0, 0, 1, 0], [0, 0, 1, 1], [0, 1, 1, 1], [1, 1, 1, 1]], { cols: 4, rowsN: 4, cell: 26 })), tagged("옆", grid([[0, 1, 0], [1, 1, 1], [1, 1, 1], [1, 1, 1]], { cols: 3, rowsN: 4, cell: 26 }))]),
    "37개",
    p("위에서 본 모양의 칸을 뒷줄 ㄱ, ㄴ, 가운데 줄 왼쪽부터 ㄷ, ㄹ, ㅁ, ㅂ, 앞줄 ㅅ, ㅇ이라 합니다. 앞에서 본 모양은 왼쪽부터 1, 2, 4, 3층, 옆에서 본 모양은 앞쪽 줄부터 3, 4, 3층입니다.") + p("ㄷ은 1개, 가운데 줄이 4층이고 ㅁ만 4층까지 쌓을 수 있으므로 ㅁ은 4개, 앞줄이 3층이고 ㅅ은 2개 이하이므로 ㅇ은 3개입니다. ㄱ, ㄴ 중 한 칸은 3개(뒷줄 3층), ㄹ, ㅅ 중 한 칸은 2개(앞에서 본 둘째 줄 2층)여야 합니다.") + p("가장 적을 때는 1 + 4 + 3 + (3 + 1) + 1 + (2 + 1) = 16 (개), 가장 많을 때는 1 + 4 + 3 + (3 + 3) + 3 + (2 + 2) = 21 (개)입니다. 따라서 합은 16 + 21 = 37 (개)입니다."));

  add(3, 28, 109, "위에서 본 모양대로 가장 높은 층이 4층인 모양의 방법의 수 구하기",
    p("쌓기나무 10개를 쌓아서 가장 높은 층이 4층인 모양을 만들려고 한다. 위에서 본 모양이 오른쪽 그림과 같이 되도록 쌓는 모든 방법의 수를 구하여라.") + tagged("위", grid([[1, 0, 0], [1, 1, 0], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 30 })),
    "30가지",
    p("위에서 본 모양은 6칸이므로 칸마다 1개씩 쌓으면 6개이고, 나머지 10 − 6 = 4개를 더 쌓습니다.") + p("가장 높은 층이 4층이므로 한 칸에 3개를 더 쌓아 4개로 만들고, 남은 1개를 다른 한 칸에 더 쌓아 2개로 만듭니다. 4개가 되는 칸을 고르는 방법은 6가지, 2개가 되는 칸을 나머지 5칸에서 고르는 방법은 5가지입니다.") + p("따라서 쌓는 방법은 모두 6 × 5 = 30 (가지)입니다."));

  add(3, 29, 109, "조건을 모두 만족하는 쌓기나무 모양의 가짓수 구하기",
    p("쌓기나무 7개를 사용하여 &lt;조건&gt;을 모두 만족하는 모양을 만들려고 한다. 만들 수 있는 모양은 모두 몇 가지인지 구하여라. (단, 돌렸을 때 같은 모양은 한 가지로 생각한다.)") +
    `<div style="border:1.2px solid #444;border-radius:6px;padding:6px 12px;margin:8px auto;max-width:420px"><div style="font-weight:700">&lt;조건&gt;</div><div>• 쌓기나무로 쌓은 모양은 3층입니다.</div><div>• 각 층의 쌓기나무의 개수는 모두 다릅니다.</div><div style="display:flex;align-items:center;gap:6px">• 위에서 본 모양은 ${grid([[1, 1, 1, 1]], { cols: 4, rowsN: 1, cell: 22, dash: false })} 입니다.</div></div>`,
    "6가지",
    p("위에서 본 모양이 가로로 4칸이므로 1층은 4개입니다. 층마다 개수가 모두 다르고 전체가 7개이므로 2층은 2개, 3층은 1개입니다(4 + 2 + 1 = 7).") + p("4칸 중 2층이 놓이는 2칸을 고르는 방법은 6가지이고, 그 두 칸 중 3층이 놓이는 칸을 고르는 방법은 2가지이므로 12가지입니다. 이 모양은 한 줄이므로 180° 돌려서 같아지는 것이 짝을 이루어 12 ÷ 2 = 6 (가지)입니다."));

  add(3, 30, 109, "위, 앞, 옆에서 본 모양이 모두 같을 때 쌓기나무 개수의 차 구하기",
    p("위, 앞, 옆(오른쪽)에서 본 모양이 모두 오른쪽 그림과 같이 되도록 쌓기나무를 쌓았다. 쌓은 쌓기나무의 개수가 최대일 때와 최소일 때의 개수의 차는 몇 개인가?") + grid([[1, 1, 1], [1, 1, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 34, label: "위, 앞, 옆에서 본 모양" }),
    "12개",
    p("세 방향에서 본 모양이 모두 3 × 3 정사각형이므로 위에서 보면 9칸에 모두 쌓여 있고, 앞과 옆에서 보면 줄마다 가장 높은 층이 3층입니다.") + p("가장 많을 때는 9칸에 모두 3개씩 쌓아 27개입니다.") + p("가장 적을 때는 3층이 되는 칸을 3개(가로줄과 세로줄이 겹치지 않게)만 두고 나머지 6칸은 1개씩 쌓아 3 × 3 + 6 = 15 (개)입니다. 따라서 차는 27 − 15 = 12 (개)입니다."));

  add(3, 31, 109, "층별로 나타낸 모양에 쌓기나무를 더 쌓아 정육면체 만들기",
    p("쌓기나무를 더 쌓아 정육면체 모양을 만들려고 한다. 층별로 나타낸 모양을 보고 쌓기나무를 적어도 몇 개 더 쌓아야 하는지 구해 보아라.") +
    wrapRow([layer(1, [[1, 1, 1], [1, 0, 0]]), layer(2, [[1, 1, 0], [1, 0, 0]]), layer(3, [[1, 0, 0], [0, 0, 0]])]),
    "19개",
    p("1층은 4개, 2층은 3개, 3층은 1개이므로 지금 쌓인 쌓기나무는 4 + 3 + 1 = 8 (개)입니다.") + p("3층까지 쌓인 모양을 모두 담는 가장 작은 정육면체는 한 모서리가 3개인 정육면체이므로 3 × 3 × 3 = 27 (개)가 필요합니다.") + p("더 쌓아야 하는 쌓기나무는 27 − 8 = 19 (개)입니다."));

  add(3, 32, 109, "앞에서 볼 때 보이지 않는 쌓기나무의 개수 구하기",
    p("쌓기나무 13개로 쌓은 모양을 위, 앞, 오른쪽 옆에서 본 모양이다. 쌓은 모양을 앞에서 볼 때, 보이지 않는 쌓기나무는 몇 개인지 구하여라.") +
    wrapRow([tagged("위", grid([[0, 1, 0, 0], [1, 1, 0, 0], [1, 1, 1, 1], [0, 0, 0, 1]], { cols: 4, rowsN: 4, cell: 24 })), tagged("앞", grid([[0, 0, 0, 0], [0, 0, 1, 0], [1, 1, 1, 1], [1, 1, 1, 1]], { cols: 4, rowsN: 4, cell: 24 })), tagged("옆", grid([[0, 0, 0, 0], [0, 1, 0, 0], [1, 1, 0, 0], [1, 1, 1, 1]], { cols: 4, rowsN: 4, cell: 24 }))]),
    "4개",
    p("옆에서 본 모양은 앞쪽 줄부터 2, 3, 1, 1층입니다. 위에서 본 모양의 뒤 두 줄의 칸은 모두 1층이므로 1개씩(3칸 3개)이고, 앞줄의 칸은 2개입니다.") + p("앞에서 본 모양은 왼쪽부터 2, 2, 3, 2층이므로 셋째 줄의 왼쪽 두 칸은 2개씩, 셋째 칸은 3개입니다. 지금까지 3 + 2 + 2 + 3 + 2 = 12 (개)이므로 남은 셋째 줄의 오른쪽 끝 칸은 13 − 12 = 1 (개)입니다.") + p("앞에서 보이는 쌓기나무는 줄마다 가장 높은 층만큼이므로 2 + 2 + 3 + 2 = 9 (개)이고, 보이지 않는 쌓기나무는 13 − 9 = 4 (개)입니다."));


  // ================= 3단원 33~48번 (PDF 110~111쪽) =================
  const EMPTY6 = () => tbl([0, 1, 2, 3, 4, 5], ["", "", "", "", "", ""]);
  const fill6 = a => tbl([0, 1, 2, 3, 4, 5], a);
  const tableAns = a => `색칠된 면의 수가 0, 1, 2, 3, 4, 5개인 쌓기나무: ${a.join(", ")}개`;
  const faceNote = "쌓기나무마다 칠해진 면은 (위쪽 면이 드러나면 1) + (바닥에 닿으면 1) + (이웃한 네 칸 중 그 층에 쌓기나무가 없는 쪽의 수)입니다. 이를 쌓기나무마다 세어 표로 정리합니다.";
  add(3, 33, 110, "13개를 쌓아 색칠한 뒤 색칠된 면의 수가 같은 쌓기나무의 개수 세기",
    p("오른쪽 그림과 같이 쌓기나무 13개를 쌓은 후, 바닥면을 포함한 모든 면에 파란색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈 칸에 알맞은 수를 써넣어라.") + EMPTY6(),
    tableAns([0, 0, 4, 5, 3, 1]), p("원본 그림의 쌓은 모양을 확인한 뒤 풀이를 적습니다."), { hold: HOLD_FIG });

  const H34 = [[0, 2, 4, 3], [0, 2, 3, 0], [1, 1, 2, 0], [0, 1, 0, 0]];
  add(3, 34, 110, "위에서 본 모양의 수로 색칠된 면의 수가 같은 쌓기나무 세기",
    p("오른쪽은 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 이 쌓기나무 모양의 바닥면을 포함한 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.") + tagged("위", grid(H34, { text: true, cols: 4, rowsN: 4, cell: 28, label: "위에서 본 모양에 쓴 수" })) + EMPTY6(),
    tableAns(countFaces(H34, true).slice(0, 6)),
    p(faceNote) + p("쌓은 쌓기나무는 2 + 4 + 3 + 2 + 3 + 1 + 1 + 2 + 1 = 19개이고, 세어 보면 다음과 같습니다.") + fill6(countFaces(H34, true).slice(0, 6)) + p("합이 0 + 2 + 5 + 5 + 4 + 3 = 19 (개)로 쌓기나무의 수와 같습니다."));

  add(3, 35, 110, "95개를 쌓은 모양에서 어느 한 면도 보이지 않는 쌓기나무 세기",
    p("쌓기나무 95개를 오른쪽 그림과 같이 쌓아 놓았다. 어느 한 면도 보이지 않는 쌓기나무는 모두 몇 개 인지 구하여라. (단, 바닥에 닿는 면도 칠한다.)"),
    "13개", p("원본 그림의 쌓은 모양을 확인한 뒤 풀이를 적습니다."), { hold: HOLD_FIG });

  const H36 = [[3, 3, 1], [2, 2, 0], [2, 0, 0]];
  add(3, 36, 110, "바깥쪽 면에 페인트를 칠했을 때 두 면이 색칠된 쌓기나무 세기",
    p("오른쪽 그림은 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 쌓은 모양의 바깥쪽 면에 페인트를 칠했을 때 두 면이 색칠된 쌓기나무는 모두 몇 개인지 구하여라. (단, 바닥에 닿는 면도 칠한다.)") + tagged("위", grid(H36, { text: true, cols: 3, rowsN: 3, cell: 30, label: "위에서 본 모양에 쓴 수" })),
    "5개",
    p(faceNote) + p("쌓은 쌓기나무는 3 + 3 + 1 + 2 + 2 + 2 = 13개입니다. 한 면도 빠짐없이 세면 색칠된 면의 수가 2, 3, 4, 5개인 쌓기나무가 각각 5개, 3개, 4개, 1개입니다.") + p("따라서 두 면이 색칠된 쌓기나무는 5개입니다."));

  add(3, 37, 110, "34개로 만든 입체도형에서 색칠된 면의 수가 같은 쌓기나무 세기",
    p("쌓기나무 34개를 접착제로 붙여 오른쪽 그림과 같은 입체도형을 만들고, 바닥면을 포함한 모든 겉면에 색칠을 하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.") + EMPTY6(),
    tableAns([1, 9, 12, 9, 3, 0]), p("원본 그림의 쌓은 모양을 확인한 뒤 풀이를 적습니다."), { hold: HOLD_FIG });

  const H38 = [[4, 3, 1, 0], [3, 2, 2, 1], [0, 1, 2, 1], [0, 0, 0, 1]];
  add(3, 38, 110, "위에서 본 모양의 수로 색칠된 면의 수가 같은 쌓기나무 세기",
    p("오른쪽은 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 이 쌓기나무 모양의 바닥면을 포함한 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.") + tagged("위", grid(H38, { text: true, cols: 4, rowsN: 4, cell: 28, label: "위에서 본 모양에 쓴 수" })) + EMPTY6(),
    tableAns(countFaces(H38, true).slice(0, 6)),
    p(faceNote) + p("쌓은 쌓기나무는 4 + 3 + 1 + 3 + 2 + 2 + 1 + 1 + 2 + 1 + 1 = 21개이고, 세어 보면 다음과 같습니다.") + fill6(countFaces(H38, true).slice(0, 6)) + p("합이 0 + 2 + 7 + 4 + 6 + 2 = 21 (개)로 쌓기나무의 수와 같습니다."));

  const PYR39 = [];
  for (let r = 0; r < 3; r += 1) for (let c = 0; c < 3; c += 1) PYR39.push([r, c, 0]);
  [0.5, 1.5].forEach(r => [0.5, 1.5].forEach(c => PYR39.push([r, c, 1])));
  PYR39.push([1, 1, 2]);
  add(3, 39, 110, "10층 모양에서 한 면도 칠해지지 않은 쌓기나무 세기",
    p("오른쪽 그림과 같은 방법으로 판 위에 정육면체 모양의 쌓기나무를 10층까지 쌓은 후 판에 닿는 부분을 제외한 모든 겉면에 파란색 페인트를 칠하였다. 한 면도 파란색 페인트가 칠해지지 않은 쌓기나무는 몇 개인가?") + isoCubes(PYR39, { s: 26, board: [-0.6, -0.6, 3.6, 3.6], max: 230 }),
    "204개",
    p("위에서부터 k층(k = 1, 2, …, 10)은 한 모서리가 k개인 정사각형 모양으로 k × k개입니다. 한 면도 칠해지지 않으려면 그 층의 가장자리에 있지 않아야 하므로 가장자리를 뺀 (k − 2) × (k − 2)개입니다.") + p("1층과 2층(위에서부터 1, 2층)은 0개이고, 3층부터 10층까지는 1 × 1, 2 × 2, 3 × 3, …, 8 × 8개입니다.") + p("모두 1 + 4 + 9 + 16 + 25 + 36 + 49 + 64 = 204 (개)입니다."));

  const tri = n => { const rows = []; for (let r = 0; r < n; r += 1) { rows.push([]); for (let c = 0; c < n; c += 1) rows[r].push(c >= r ? 2 * (c - r + 1) : 0); } return rows; };
  const g40 = n => grid(tri(n), { text: true, cols: n, rowsN: n, cell: 22, fill: "#fff", dash: false });
  add(3, 40, 110, "여섯 번째 모양에서 한 면도 색칠되지 않는 쌓기나무 세기",
    p("다음 그림에서 □ 안의 수는 그 자리에 쌓아 올린 쌓기나무의 개수이다. 규칙에 따라 쌓을 때 여섯 번째에 올 모양의 쌓기나무의 바닥면을 포함한 모든 면에 색을 칠하였다. 한 면도 색칠되지 않는 쌓기나무는 모두 몇 개인가? (단, 다음의 그림은 쌓기나무를 위에서 본 모양이다.)") +
    wrapRow([cap("첫 번째", g40(1)), cap("두 번째", g40(2)), cap("세 번째", g40(3)), cap("네 번째", g40(4))]),
    "14개",
    p("여섯 번째 모양은 첫째 줄이 2, 4, 6, 8, 10, 12개, 둘째 줄이 2, 4, 6, 8, 10개, 셋째 줄이 2, 4, 6, 8개, 넷째 줄이 2, 4, 6개, 다섯째 줄이 2, 4개, 여섯째 줄이 2개입니다(줄마다 한 칸씩 오른쪽으로 밀려 있습니다).") + p("한 면도 칠해지지 않으려면 맨 아래층(바닥)이 아니고, 맨 위층이 아니고, 앞뒤·좌우의 쌓기나무가 모두 있어야 합니다. 첫째 줄, 줄마다 가장 왼쪽 칸(2개), 줄마다 가장 오른쪽 칸은 옆이 비어 있으므로 제외합니다.") + p("이웃한 네 칸이 모두 그 층 이상으로 쌓여 있는 칸만 세어 봅니다. 둘째 줄의 6, 8, 10개 쌓인 칸에서 1개, 3개, 5개, 셋째 줄의 6, 8개 쌓인 칸에서 1개, 3개, 넷째 줄의 6개 쌓인 칸에서 1개가 해당합니다.") + p("따라서 한 면도 칠해지지 않는 쌓기나무는 (1 + 3 + 5) + (1 + 3) + 1 = 14 (개)입니다."));


  const H41 = [[0, 0, 2, 2], [4, 3, 2, 1], [3, 2, 1, 0]];
  add(3, 41, 111, "위에서 본 모양의 수로 색칠된 면의 수가 같은 쌓기나무 세기",
    p("오른쪽 그림은 쌓기나무를 쌓아 만든 모양을 위에서 본 모양으로, 각 칸의 숫자는 그 칸에 쌓아 올린 쌓기나무의 개수이다. 이 쌓기나무 모양의 바닥면을 포함한 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.") + tagged("위", grid(H41, { text: true, cols: 4, rowsN: 3, cell: 28, label: "위에서 본 모양에 쓴 수" })) + EMPTY6(),
    tableAns(countFaces(H41, true).slice(0, 6)),
    p(faceNote) + p("쌓은 쌓기나무는 2 + 2 + 4 + 3 + 2 + 1 + 3 + 2 + 1 = 20개이고, 세어 보면 다음과 같습니다.") + fill6(countFaces(H41, true).slice(0, 6)) + p("합이 0 + 2 + 5 + 7 + 5 + 1 = 20 (개)로 쌓기나무의 수와 같습니다."));

  add(3, 42, 111, "216개의 정육면체를 만들기 위해 정육면체를 자르는 횟수 구하기",
    p("오른쪽 그림과 같이 정육면체의 바닥면을 포함한 모든 겉면에 색이 칠해져 있다. 이 정육면체의 가로, 세로, 높이를 각각 같은 횟수로 잘라 작은 정육면체를 만들 때, 한 면도 색이 칠해지지 않은 정육면체를 216개 만들려면 정육면체를 몇 번 잘라야 하는가?") + iso([[1]], { s: 60, max: 150, label: "정육면체" }),
    "21번",
    p("한 방향으로 □조각으로 나누면 작은 정육면체는 □ × □ × □개이고, 한 면도 색이 칠해지지 않은 것은 겉에서 한 겹씩 뺀 (□ − 2) × (□ − 2) × (□ − 2)개입니다.") + p("(□ − 2)³ = 216 = 6 × 6 × 6이므로 □ − 2 = 6, □ = 8입니다. 한 방향을 8조각으로 나누려면 7번 잘라야 합니다.") + p("가로, 세로, 높이 세 방향으로 각각 7번씩 잘라야 하므로 7 × 3 = 21 (번)입니다."));

  add(3, 43, 111, "검은색 면이 나타나는 최대 넓이 구하기",
    p("한 모서리의 길이가 1 cm인 작은 정육면체가 64개 있다. 이 중 12개는 모든 면에, 30개는 한 면에 검은색 페인트를 칠하고, 나머지 정육면체에는 페인트를 칠하지 않았다. 이 정육면체들을 쌓아 올려 커다란 정육면체를 만들 때 바닥면을 포함한 겉면에 나타난 검은색 면의 최대 넓이를 구하여라."),
    "62 cm²",
    p("64개로 만든 커다란 정육면체는 한 모서리에 4개씩입니다. 꼭짓점에 놓인 쌓기나무는 3개의 면, 모서리에 놓인 것은 2개의 면, 면의 가운데에 놓인 것은 1개의 면이 겉으로 나옵니다(각각 8개, 24개, 24개).") + p("모든 면에 칠한 12개를 가장 많이 나오게 하려면 꼭짓점 8곳에 놓아 3 × 8 = 24개의 면, 나머지 4개는 모서리에 놓아 2 × 4 = 8개의 면이 나옵니다. 한 면에만 칠한 30개는 겉에 놓고 칠한 면을 밖으로 향하게 하면 1개씩 30개의 면이 나옵니다.") + p("검은색 면은 모두 24 + 8 + 30 = 62 (개)이고, 한 면의 넓이가 1 cm²이므로 최대 넓이는 62 cm²입니다."));

  const H44 = [[4, 3, 2, 1], [3, 2, 1, 0], [2, 1, 0, 0], [1, 0, 0, 0]];
  add(3, 44, 111, "20층까지 쌓은 후 칠한 페인트의 양 구하기",
    p("오른쪽 그림과 같은 방법으로 쌓기나무를 20층까지 쌓은 후 모든 겉면에 페인트를 칠하였다. 쌓기나무의 한 면을 칠하는 데 3 mL의 페인트가 사용된다면 페인트는 모두 몇 L 필요한가? (단, 바닥에 닿은 면은 칠하지 않는다.)") + iso(H44, { s: 22, max: 220 }),
    "3.15 L",
    p("위에서 본 모양은 1층에서 20층까지 줄마다 20개, 19개, …, 1개가 놓이므로 1 + 2 + … + 20 = 210 (칸)입니다. 위에서 보이는 면은 210개입니다.") + p("앞, 뒤, 왼쪽, 오른쪽에서 본 모양도 모두 이와 같은 계단 모양이어서 보이는 면이 각각 210개입니다. 겉면은 모두 210 × 5 = 1050 (개)입니다.") + p("페인트는 1050 × 3 = 3150 (mL) = 3.15 (L)가 필요합니다."));

  const H45 = [[4, 0, 0, 0], [3, 3, 2, 1], [1, 2, 2, 1], [0, 1, 0, 1]];
  add(3, 45, 111, "위에서 본 모양의 수로 색칠된 면의 수가 같은 쌓기나무 세기",
    p("오른쪽은 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 쓴 것이다. 이 쌓기나무 모양의 바닥면을 포함한 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.") + tagged("위", grid(H45, { text: true, cols: 4, rowsN: 4, cell: 28, label: "위에서 본 모양에 쓴 수" })) + EMPTY6(),
    tableAns(countFaces(H45, true).slice(0, 6)),
    p(faceNote) + p("쌓은 쌓기나무는 4 + 3 + 3 + 2 + 1 + 1 + 2 + 2 + 1 + 1 + 1 = 21개이고, 세어 보면 다음과 같습니다.") + fill6(countFaces(H45, true).slice(0, 6)) + p("합이 0 + 2 + 5 + 7 + 4 + 3 = 21 (개)로 쌓기나무의 수와 같습니다."));

  add(3, 46, 111, "붉게 칠해진 면의 수에 따라 쌓은 쌓기나무의 개수 구하기",
    p("한 모서리의 길이가 1 cm인 쌓기나무를 여러 개 쌓아서 큰 정육면체를 만든 후 큰 정육면체의 6개의 면에 붉은색 페인트를 칠하였다. 한 면이 붉게 칠해진 쌓기나무의 개수가 두 면이 붉게 칠해진 쌓기나무의 개수의 3배였다면 쌓기나무를 몇 개 쌓은 것인가?"),
    "512개",
    p("큰 정육면체의 한 모서리에 쌓기나무를 □개 쌓았다고 합니다. 한 면만 칠해진 것은 각 면의 가운데 (□ − 2) × (□ − 2)개씩 6면이므로 6 × (□ − 2) × (□ − 2)개이고, 두 면이 칠해진 것은 12개의 모서리마다 양 끝을 뺀 (□ − 2)개씩이므로 12 × (□ − 2)개입니다.") + p("6 × (□ − 2) × (□ − 2) = 3 × 12 × (□ − 2)에서 (□ − 2) = 6, 곧 □ = 8입니다.") + p("쌓은 쌓기나무는 8 × 8 × 8 = 512 (개)입니다."));

  // 뒤에서부터 3333 / 3222 / 3311 / 3221 (37개)
  const H47 = [[3, 3, 3, 3], [3, 2, 2, 2], [3, 3, 1, 1], [3, 2, 2, 1]];
  // 원본처럼 앞면이 정면으로 보이고 뒤쪽이 오른쪽 위로 비스듬히 보이는 그림
  const oblique47 = (() => {
    const s = 34, kx = s * 0.37, ky = s * 0.62, R = H47.length;
    const P = (r, c, z) => [c * s + (R - r) * kx, -z * s - (R - r) * ky];
    const cu = heightsToCubes(H47).sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]) || a[2] - b[2]);
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    cu.forEach(([r, c, z]) => [[r, c, z], [r + 1, c + 1, z + 1], [r, c + 1, z + 1], [r + 1, c, z]].forEach(q => { const p = P(...q); minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); }));
    const pad = 6, sh = q => { const p = P(...q); return [p[0] - minX + pad, p[1] - minY + pad]; };
    const st = "stroke:#111;stroke-width:1px;stroke-linejoin:round;";
    let b = "";
    cu.forEach(([r, c, z]) => {
      b += poly([sh([r + 1, c, z]), sh([r + 1, c + 1, z]), sh([r + 1, c + 1, z + 1]), sh([r + 1, c, z + 1])], "fill:#6a6a6a;" + st);
      b += poly([sh([r + 1, c + 1, z]), sh([r, c + 1, z]), sh([r, c + 1, z + 1]), sh([r + 1, c + 1, z + 1])], "fill:#4a4a4a;" + st);
      b += poly([sh([r + 1, c, z + 1]), sh([r + 1, c + 1, z + 1]), sh([r, c + 1, z + 1]), sh([r, c, z + 1])], "fill:#858585;" + st);
    });
    const W = maxX - minX + pad * 2, Hh = maxY - minY + pad * 2;
    return svg(W, Hh, "검정색 쌓기나무 37개로 만든 모양", b, 230);
  })();
  add(3, 47, 111, "검정색 쌓기나무를 둘러싸는 흰색 쌓기나무의 최소 개수 구하기",
    `<div style="display:flex;align-items:center;gap:14px;">` + `<div style="flex:1 1 0;min-width:0">` + p("오른쪽 그림과 같이 정육면체 모양의 검정색 쌓기나무 37개로 만들어진 모양이 있다. 검정색 쌓기나무가 보이지 않도록 같은 크기의 흰색 쌓기나무로 이 모양을 둘러싸려고 할 때, 필요한 흰색 쌓기나무는 최소 몇 개인가? (단, 바닥은 보이지 않는다.)") + `</div><div style="flex:0 0 40%">${oblique47}</div></div>`,
    "56개",
    p("위에서 본 모양에 쌓은 개수를 뒷줄부터 쓰면 3, 3, 3, 3 / 3, 2, 2, 2 / 3, 3, 1, 1 / 3, 2, 2, 1이고 모두 37개입니다.") + p("검정색 쌓기나무의 앞·뒤·왼쪽·오른쪽 면과 윗면에 닿는 빈 칸마다 흰색 쌓기나무를 하나씩 놓으면 검정색이 보이지 않습니다. 층별로 세어 봅니다.") + p("1층: 모양의 바깥 둘레 16개") + p("2층: 2층까지 쌓은 칸의 바깥 둘레 13개와, 1개만 쌓은 칸 3곳의 위 3개를 더해 16개") + p("3층: 3층까지 쌓은 칸의 바깥 둘레 10개와, 2개 이하로 쌓은 칸 중 3층 쌓기나무 옆이나 2층 쌓기나무 위에 있는 6개를 더해 16개") + p("4층: 3개를 쌓은 칸 8곳의 위 8개") + p("따라서 필요한 흰색 쌓기나무는 최소 16 + 16 + 16 + 8 = 56 (개)입니다."));

  const cross = n => { const out = [[0, 0, 0]]; for (let k = 1; k < n; k += 1) [[k, 0, 0], [-k, 0, 0], [0, k, 0], [0, -k, 0], [0, 0, k], [0, 0, -k]].forEach(q => out.push(q)); return out; };
  add(3, 48, 111, "규칙적으로 쌓기나무를 붙인 입체도형에서 물감이 칠해지는 면의 수 구하기",
    p("다음과 같이 규칙적으로 쌓기나무를 붙이고 있다. 10단계까지 쌓기나무를 붙여서 입체도형을 빨간색 물감통에 넣었을 때, 빨간색 물감이 칠해지는 면은 모두 몇 개인가?") +
    wrapRow([cap("1단계", isoCubes(cross(1), { s: 14, max: 70 })), cap("2단계", isoCubes(cross(2), { s: 14, max: 120 })), cap("3단계", isoCubes(cross(3), { s: 14, max: 160 })), cap("4단계", isoCubes(cross(4), { s: 14, max: 200 })), "<div style=\"align-self:center\">…</div>"]),
    "222개",
    p("1단계는 쌓기나무 1개이고, 2단계는 가운데 쌓기나무에 위, 아래, 앞, 뒤, 왼쪽, 오른쪽으로 1개씩 6개가 붙고, 단계가 하나 올라갈 때마다 여섯 방향의 팔이 1개씩 길어져 6개씩 늘어납니다(1, 7, 13, …).") + p("2단계 이상에서는 가운데 쌓기나무의 면이 모두 가려지고, 여섯 개의 팔은 한 방향으로 (단계 − 1)개씩 일렬로 이어져 있습니다. 팔 하나는 옆면이 4 × (단계 − 1)개, 끝면이 1개 보이므로 4 × (단계 − 1) + 1개의 면이 물감에 닿습니다.") + p("10단계에서 팔 하나는 4 × 9 + 1 = 37 (개)이고, 팔이 6개이므로 37 × 6 = 222 (개)입니다."));


  // ================= 3단원 49~64번 (PDF 112~113쪽) =================
  add(3, 49, 112, "쌓기나무 3개를 붙인 모양에 1개를 더 붙여 만들 수 있는 모양의 수",
    p("오른쪽 모양은 쌓기나무에 접착제를 붙여서 만든 모양이다. 여기에 쌓기나무 1개를 붙여서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 뒤집거나 돌렸을 때 같은 모양은 한 가지로 센다.)") + iso([[1, 1, 1]], { s: 30, max: 170 }),
    "3가지",
    p("가로로 3개가 이어진 모양에 쌓기나무 1개를 더 붙이는 방법은 다음과 같습니다.") + p("① 일렬로 이어 붙이면 4개가 한 줄인 모양, ② 양 끝 쌓기나무의 옆이나 위에 붙이면 ㄱ자 모양(어느 쪽에 붙여도 돌리거나 뒤집으면 같습니다), ③ 가운데 쌓기나무의 옆이나 위에 붙이면 T자 모양(어느 쪽에 붙여도 돌리면 같습니다)입니다.") + p("따라서 서로 다른 모양은 3가지입니다."));

  const holdShape = (n, name, text, ans) => add(3, n, n < 57 ? 112 : 113, name, p(text), ans, p("원본 그림의 모양을 확인한 뒤 풀이를 적습니다."), { hold: HOLD_FIG });
  holdShape(50, "쌓기나무 1개를 더 붙여 만들 수 있는 서로 다른 모양의 수", "오른쪽 모양은 쌓기나무에 접착제를 붙여서 만든 모양이다. 여기에 쌓기나무 1개를 더 붙여서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 뒤집거나 돌렸을 때 같은 모양은 한 가지로 센다.)", "원본 그림을 확인한 뒤 정합니다.");
  holdShape(51, "쌓기나무 1개를 더 쌓아 만들 수 있는 서로 다른 모양의 수", "오른쪽 모양에 쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 센다.)", "13가지");
  holdShape(52, "직육면체를 두 방향에서 본 모양으로 정면에서 본 모양 그리기", "정육면체 모양의 36개의 투명한 유리 상자로 다음과 같이 직육면체를 만들었다. 이 중에서 몇 개의 유리 상자를 빼내고 같은 크기의 어두운 색 상자로 바꾸어 넣었다. 직육면체를 두 방향에서 보았을 때의 모양이 다음과 같을 때, 이 직육면체를 직사각형 CFGD의 정면에서 보았을 때 보이는 모양을 그려 보아라.", "원본 그림을 확인한 뒤 정합니다.");
  holdShape(53, "쌓기나무 1개를 더 쌓아 만들 수 있는 새로운 모양의 수", "쌓기나무 5개를 쌓아서 오른쪽과 같은 모양을 만들었다. 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 센다.)", "11가지");
  holdShape(54, "쌓기나무 1개를 더 쌓아 만들 수 있는 새로운 모양의 수", "쌓기나무 6개를 쌓아서 오른쪽과 같은 모양을 만들었다. 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 센다.)", "16가지");
  holdShape(55, "쌓기나무 1개를 더 쌓아 만들 수 있는 새로운 모양의 수", "쌓기나무 5개를 쌓아서 오른쪽과 같은 모양을 만들었다. 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 센다.)", "13가지");
  // 뒤에서부터 3223 / 2112 / 0110 (18개), 원본처럼 낮은 눈높이에서 본 그림
  const H56 = [[3, 2, 2, 3], [2, 1, 1, 2], [0, 1, 1, 0]];
  const col56 = { "0,0,2": "dk", "1,0,1": "dk", "2,2,0": "dk", "1,2,0": "dk", "1,3,0": "dk", "0,3,2": "dk", "0,1,1": "lt" };
  add(3, 56, 112, "블록 18개를 고정할 양면테이프의 장수 구하기",
    p("은찬이는 크기가 같은 정육면체 모양의 블록 18개로 다음과 같은 모양을 만들었다. 모양을 고정시키기 위해 블록의 두 면이 맞닿는 부분에 양면테이프를 한 장씩 붙이려고 한다. 양면테이프는 모두 몇 장 필요한가?") +
    `<div style="text-align:center">${iso(H56, { s: 40, wk: 0.62, hk: 0.2, zk: 0.95, max: 230, color: (r, c, z) => col56[r + "," + c + "," + z] || "gy", label: "블록 18개로 만든 모양" })}</div>`,
    "26장",
    p("위에서 본 모양에 쌓은 개수를 뒷줄부터 쓰면 3, 2, 2, 3 / 2, 1, 1, 2 / 0, 1, 1, 0입니다.") + p("위아래로 맞닿는 곳: 바닥에 놓인 칸은 10곳이므로 그 위에 올린 블록 18 − 10 = 8 (개)마다 한 곳씩, 8곳입니다.") + p("옆으로 맞닿는 곳: 1층은 뒷줄 3곳, 가운데 줄 3곳, 앞줄 1곳, 뒷줄과 가운데 줄 사이 4곳, 가운데 줄과 앞줄 사이 2곳으로 13곳입니다. 2층은 뒷줄 3곳, 뒷줄과 가운데 줄 사이 2곳으로 5곳이고, 3층은 두 블록이 떨어져 있어 0곳입니다.") + p("따라서 양면테이프는 8 + 13 + 5 = 26 (장) 필요합니다."));
  holdShape(57, "세 점을 지나는 평면으로 잘랐을 때 잘린 쌓기나무의 수", "다음 그림과 같이 쌓기나무 16개를 직육면체 모양으로 쌓았다. 가, 나, 다 세 점을 지나는 평면으로 잘랐을 때 잘린 쌓기나무는 몇 개인가?", "8개");
  holdShape(58, "세 점을 지나는 평면으로 잘랐을 때 잘린 면이 있는 쌓기나무의 수", "크기가 같은 정육면체 모양의 쌓기나무를 쌓아 놓고, 세 점 A, B, C를 지나는 평면으로 잘랐다. 잘린 면이 있는 쌓기나무는 모두 몇 개인가?", "26개");
  // 59: 앞면(왼쪽 아래 면)·오른쪽 옆면·윗면의 색칠한 면 10개. 좌표 (r: 뒤 0 → 앞 3, c: 왼쪽 0 → 오른쪽 3, z: 아래 0 → 위 3)
  const dark59 = new Set(["1,1,3", "0,2,3", "2,2,3", "3,0,2", "3,2,1", "3,1,0", "2,3,2", "2,3,1", "1,3,1", "1,3,0"]);
  const cube59 = []; for (let r = 0; r < 4; r += 1) for (let c = 0; c < 4; c += 1) for (let z = 0; z < 4; z += 1) cube59.push([r, c, z]);
  add(3, 59, 112, "색칠된 면에서 구멍을 뚫을 때 구멍이 뚫린 쌓기나무의 수",
    `<div style="display:flex;align-items:center;gap:14px;">` + `<div style="flex:1 1 0;min-width:0">` + p("쌓기나무 64개를 사용하여 오른쪽과 같이 정육면체 모양을 만들었다. 색칠된 10개의 면에서 반대쪽 면 끝까지 구멍을 뚫는다면 구멍이 뚫린 쌓기나무는 모두 몇 개인가?") + `</div><div style="flex:0 0 40%">${isoCubes(cube59, { s: 24, max: 220, color: (r, c, z) => (dark59.has(r + "," + c + "," + z) ? "bk" : "n"), label: "쌓기나무 64개로 만든 정육면체와 색칠된 면 10개" })}</div></div>`,
    "31개",
    p("윗면의 구멍 3개는 위에서 아래로 쌓기나무 4개씩, 앞면의 구멍 3개는 앞에서 뒤로 4개씩, 오른쪽 옆면의 구멍 4개는 오른쪽에서 왼쪽으로 4개씩 뚫습니다. 두 구멍이 함께 지나가는 쌓기나무는 한 번만 셉니다.") + p("층마다 위에서 본 모양으로 구멍이 뚫린 칸을 세면 맨 위층 3개, 셋째 층 9개, 둘째 층 10개, 맨 아래층 9개입니다.") + p("따라서 구멍이 뚫린 쌓기나무는 3 + 9 + 10 + 9 = 31 (개)입니다."));
  // 60: 면마다 조각 번호가 적힌 쌓기나무 그림. 조각은 [r, c, z] (r: 뒤 → 앞, c: 왼쪽 → 오른쪽, z: 아래 → 위)
  const numCubes = (cubes, opt) => {
    opt = opt || {};
    const s = opt.s || 28, w = s * 0.866, hs = s * 0.5;
    const P = (r, c, z) => [(c - r) * w, (r + c) * hs - z * s];
    const list = cubes.slice().sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]) || a[2] - b[2]);
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    list.forEach(([r, c, z]) => [[r, c, z + 1], [r + 1, c, z], [r, c + 1, z], [r + 1, c + 1, z]].forEach(q => { const p = P(...q); minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); }));
    const pad = 4, sh = q => { const p = P(...q); return [p[0] - minX + pad, p[1] - minY + pad]; };
    const st = "stroke:#555;stroke-width:0.9px;stroke-dasharray:2 1.6;stroke-linejoin:round;";
    const mid = pts => [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];
    const fz = s * 0.46;
    let b = "";
    list.forEach(([r, c, z, t]) => {
      const top = [sh([r, c, z + 1]), sh([r, c + 1, z + 1]), sh([r + 1, c + 1, z + 1]), sh([r + 1, c, z + 1])];
      const left = [sh([r + 1, c, z + 1]), sh([r + 1, c + 1, z + 1]), sh([r + 1, c + 1, z]), sh([r + 1, c, z])];
      const right = [sh([r + 1, c + 1, z + 1]), sh([r, c + 1, z + 1]), sh([r, c + 1, z]), sh([r + 1, c + 1, z])];
      [[top, "#fbfbfb"], [left, "#f0f0f0"], [right, "#e4e4e4"]].forEach(([pts, fill]) => { b += poly(pts, `fill:${fill};${st}`); const m = mid(pts); b += T(m[0], m[1] + fz * 0.36, t, "middle", fz); });
    });
    const W = maxX - minX + pad * 2;
    return svg(W, maxY - minY + pad * 2, opt.label || "쌓기나무 조각", b, Math.min(opt.max || W, W));
  };
  const piece60 = {
    "가": [[0, 0, 0], [0, 0, 1], [0, 0, 2], [1, 0, 0], [0, 1, 0]],
    "나": [[1, 0, 0], [1, 1, 0], [1, 2, 0], [0, 1, 0]],
    "다": [[0, 0, 1], [0, 1, 1], [0, 1, 0], [0, 2, 0]],
    "라": [[0, 0, 1], [0, 1, 1], [0, 1, 0]],
    "마": [[0, 0, 0], [1, 0, 0], [2, 0, 0]],
    "바": [[0, 0, 0], [0, 0, 1], [0, 1, 0], [1, 1, 0]]
  };
  const num60 = { "가": 1, "나": 2, "다": 3, "라": 4, "마": 5, "바": 6 };
  // 완성한 모양: 가 조각의 블록 하나(1, 0, 0)는 앞쪽 블록에 가려 보이지 않는다.
  const built60 = {
    "가": [[0, 1, 0], [1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 1, 2]],
    "나": [[2, 1, 0], [2, 2, 0], [2, 2, 1], [2, 3, 0]],
    "다": [[0, 1, 1], [0, 2, 0], [0, 2, 1], [0, 3, 0]],
    "라": [[1, 2, 0], [1, 2, 1], [1, 3, 0]],
    "마": [[0, 3, 1], [1, 3, 1], [2, 3, 1]],
    "바": [[2, 1, 1], [3, 1, 0], [3, 1, 1], [3, 2, 0]]
  };
  const all60 = []; Object.keys(built60).forEach(k => built60[k].forEach(q => all60.push([...q, num60[k]])));
  const box60 = `<div style="position:relative;border:1px solid #888;border-radius:12px;padding:18px 10px 8px;margin:16px 0 4px"><span style="position:absolute;top:-11px;left:18px;background:#fff;border:1px solid #888;border-radius:10px;padding:0 12px;font-size:13px;line-height:20px">보기</span>` +
    wrapRow(Object.keys(piece60).map(k => `<div style="display:flex;align-items:flex-start;gap:4px;flex:0 0 30%;justify-content:center"><span style="font-size:15px;margin-top:4px">${k}</span><div>${numCubes(piece60[k].map(q => [...q, num60[k]]), { s: 22, label: k + " 조각" })}</div></div>`)) + `</div>`;
  add(3, 60, 113, "보기의 조각으로 만든 모양에서 겉에 있는 면의 수 구하기",
    `<div style="display:flex;align-items:center;gap:14px;">` + `<div style="flex:1 1 0;min-width:0">` + p("보기의 조각을 모두 한 번씩만 사용하여 오른쪽과 같은 모양을 만들었다. 마 모양의 조각을 뺐을 때, 바닥을 포함하여 겉에 있는 면은 모두 몇 개인가? (단, 숫자의 방향은 생각하지 않는다.)") + `</div><div style="flex:0 0 42%">${numCubes(all60, { s: 26, max: 230, label: "보기의 조각 6개로 만든 모양" })}</div></div>` + box60,
    "56개",
    p("조각의 쌓기나무는 가 5개, 나 4개, 다 4개, 라 3개, 마 3개, 바 4개로 모두 23개입니다. 그림에서 보이는 쌓기나무는 22개이므로 1개는 가려져 있습니다. 가 조각은 3층 기둥의 맨 아래 블록 양옆에 블록이 하나씩 붙은 모양이므로, 1이 적힌 기둥의 맨 아래 블록 왼쪽에 보이지 않는 블록 1개가 더 있습니다.") +
    p("마 조각 3개를 빼면 쌓기나무는 20개입니다. 쌓기나무 하나의 면은 6개이므로 모두 6 × 20 = 120 (개)이고, 두 쌓기나무가 맞닿은 곳은 32곳이며 한 곳마다 면 2개가 가려집니다.") +
    p("따라서 겉에 있는 면은 120 − 32 × 2 = 56 (개)입니다."));

  const full5 = [];
  for (let r = 0; r < 5; r += 1) for (let c = 0; c < 5; c += 1) for (let z = 0; z < 5; z += 1) full5.push([r, c, z]);
  add(3, 61, 113, "두 가지 색의 쌓기나무를 번갈아 쌓은 정육면체에서 어두운 색이 아닌 쌓기나무의 수",
    p("작은 정육면체 모양의 쌓기나무 125개를 쌓아서 큰 정육면체를 만들었다. 두 가지 색의 쌓기나무를 오른쪽과 같이 번갈아 가며 쌓았을 때, 125개의 쌓기나무 중에서 어두운 색 쌓기나무가 아닌 것은 모두 몇 개인가?") +
    isoCubes(full5, { s: 22, max: 240, color: (r, c, z) => ((r + c + z) % 2 === 0 ? "lt2" : "dk2"), label: "두 가지 색의 쌓기나무를 번갈아 쌓은 정육면체" }),
    "63개",
    p("쌓기나무를 가로, 세로, 높이로 번갈아 놓으면 같은 층에서 이웃한 쌓기나무는 서로 다른 색입니다. 그림에서 꼭짓점의 쌓기나무는 밝은 색이므로 모서리 8개의 꼭짓점이 모두 밝은 색입니다.") + p("1층, 3층, 5층은 5 × 5 = 25개 중 꼭짓점과 같은 색이 13개, 다른 색이 12개이고, 2층, 4층은 반대로 밝은 색이 12개, 어두운 색이 13개입니다.") + p("밝은 색 쌓기나무는 13 × 3 + 12 × 2 = 39 + 24 = 63 (개)이고, 어두운 색은 12 × 3 + 13 × 2 = 62 (개)이므로 어두운 색이 아닌 것은 63개입니다."));
  holdShape(62, "세 점을 지나는 평면으로 잘렸을 때 잘려진 쌓기나무의 수", "크기가 같은 정육면체 모양의 쌓기나무를 다음과 같이 쌓아 놓고, 세 점 ㄱ, ㄴ, ㄷ을 지나는 평면으로 잘랐다. 잘려진 쌓기나무는 모두 몇 개인가?", "9개");
  holdShape(63, "색칠된 쌓기나무를 뚫어 덜어 낸 뒤 남은 쌓기나무의 수", "쌓기나무로 만든 오른쪽 직육면체에서 색칠된 쌓기나무를 반대쪽까지 뚫어 덜어 내었다. 남아 있는 쌓기나무는 모두 몇 개인가?", "40개");
  holdShape(64, "작은 정육면체를 쌓아 만든 정육면체를 색칠한 면으로 잘랐을 때 잘린 개수", "[그림 1]은 한 모서리의 길이가 1 cm인 작은 정육면체를 쌓아서 한 모서리의 길이가 8 cm인 정육면체를 만든 것이다. [그림 1]의 정육면체를 [그림 2]와 같이 색칠한 면으로 잘랐을 때, 잘려진 작은 정육면체는 모두 몇 개인가?", "원본 그림을 확인한 뒤 정합니다.");


  // ================= 2차 작업: 보류였던 문항을 원본 확대 대조 후 다시 등록(같은 id를 덮어씀) =================
  const WH = { color: () => "wh" };
  const cell3x = (txt, inner) => cap(txt, inner);
  // 모서리 글자가 붙은 칸 그림
  const lab = (rows, cols, rowsN, c, tl, tr, bl, br) => `<div style="display:inline-block;text-align:center"><div style="display:flex;justify-content:space-between;font-size:14px;width:${cols * c + 6}px;margin:0 auto"><span>${tl}</span><span>${tr}</span></div>${grid(rows, { cols, rowsN, cell: c, dash: false, label: "칸 그림", fill: "#b8b8b8" })}<div style="display:flex;justify-content:space-between;font-size:14px;width:${cols * c + 6}px;margin:0 auto"><span>${bl}</span><span>${br}</span></div></div>`;
  const dots = (txt) => p(txt);

  // 8
  const f8 = (name, H) => cap(name, iso(H, Object.assign({ s: 30, max: 190, color: () => "lt2" })));
  add(3, 8, 106, "위, 앞, 옆에서 본 모양이 될 수 있는 쌓은 모양 찾기",
    p("쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 모양이다. 가능한 모양을 모두 찾아 기호를 써라.") +
    wrapRow([tagged("위", grid([[1, 1, 0], [1, 1, 0], [1, 1, 0]], { cols: 3, rowsN: 3, cell: 24 })), tagged("앞", grid([[1, 0, 0], [1, 1, 0], [1, 1, 0]], { cols: 3, rowsN: 3, cell: 24 })), tagged("옆", grid([[0, 1, 0], [0, 1, 1], [1, 1, 1]], { cols: 3, rowsN: 3, cell: 24 }))]) +
    wrapRow([f8("가", [[2, 2], [3, 2], [1, 1]]), f8("나", [[3, 3], [2, 2], [1, 1]]), f8("다", [[2, 1], [3, 2], [1, 1]])]),
    "가, 다",
    p("위에서 본 모양은 가로 2칸, 세로 3줄이고, 앞에서 본 모양은 왼쪽 줄이 3층, 오른쪽 줄이 2층입니다. 옆에서 본 모양은 앞쪽 줄부터 1층, 3층, 2층입니다.") + p("나는 가장 뒷줄에 3층이 있어 옆에서 보면 뒷줄이 3층으로 보이므로 맞지 않습니다. 가와 다는 앞줄 1층, 가운데 줄 3층, 뒷줄 2층이어서 세 방향에서 본 모양이 모두 같습니다."));

  // 11 주사위
  const dice11 = diceWall([
    { h: 3, left: [1, 4, 2], top: 3, right: { 0: 2 } },
    { h: 2, left: [3, 6], top: 1 },
    { h: 3, left: [5, 6, 1], top: 3, right: { 0: 1, 1: 3 } },
    { h: 1, left: [3], top: 1, right: { 0: 2 } }
  ], { s: 36, arrow: true, max: 300 });
  add(3, 11, 107, "주사위로 쌓은 입체도형을 A 방향에서 본 모양과 눈의 수 쓰기",
    p("주사위는 마주 보는 면의 눈의 수의 합이 7이다. 주사위 9개를 쌓아 다음과 같은 입체도형을 만들었을 때, A 방향에서 본 모양을 그리고 주사위의 눈의 수를 써넣어라.") +
    wrapRow([dice11, `<div style="align-self:center;font-size:20px">⇨</div>`, grid([[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]], { cols: 4, rowsN: 4, cell: 34, label: "A 방향에서 본 모양을 그리는 칸" })]),
    "눈의 수(왼쪽 줄부터, 위에서 아래로): 4 / 2, 1, 6 / 4, 1 / 6, 3, 5",
    p("A 방향은 그림에서 보이는 면의 반대쪽입니다. 그림에서 보이는 앞쪽 면의 눈은 왼쪽 줄부터 (1, 4, 2), (3, 6), (5, 6, 1), (3)이고, 마주 보는 면의 눈의 수의 합이 7이므로 반대쪽 면은 각각 (6, 3, 5), (4, 1), (2, 1, 6), (4)입니다.") + p("A 방향에서 보면 왼쪽과 오른쪽이 바뀌므로 왼쪽 줄부터 (4), (2, 1, 6), (4, 1), (6, 3, 5)이고, 쌓은 높이는 1층, 3층, 2층, 3층입니다."),
    { answerVisual: numgrid([[0, 0, 0, 0], [0, 2, 0, 6], [0, 1, 4, 3], [4, 6, 1, 5]], { cols: 4, rowsN: 4, cell: 34, dash: true, label: "A 방향에서 본 모양과 눈의 수" }) });

  // 13 (그림은 그대로, 보류 해제)
  add(3, 13, 107, "위에서 본 모양의 수로 페인트를 칠한 면의 넓이 구하기",
    p("한 모서리의 길이가 2 cm인 정육면체 모양의 쌓기나무로 쌓은 모양을 보고 위에서 본 모양에 수를 썼다. 이 모양의 바깥쪽 면에 페인트를 칠했다. 페인트를 칠한 면의 넓이는 모두 몇 cm²인가? (단, 바닥면에 닿는 면도 칠한다.)") +
    wrapRow([tagged("위", grid([[0, 0, 0, 3], [2, 3, 4, 2], [0, 1, 0, 0]], { text: true, cols: 4, rowsN: 3, cell: 30 })), `<div style="font-size:13px;align-self:center">← 옆<br>↑ 앞</div>`]),
    "208 cm²",
    p("위와 아래에서 보이는 면은 각각 6개씩 12개, 앞뒤로 보이는 면은 24개, 왼쪽·오른쪽으로 보이는 면은 16개입니다. 모두 12 + 24 + 16 = 52개이고 한 면의 넓이가 2 × 2 = 4 (cm²)이므로 52 × 4 = 208 (cm²)입니다.") + p("쌓기나무는 모두 15개이고 맞닿은 면이 19군데이므로 15 × 6 − 19 × 2 = 52 (개)로도 확인됩니다."));

  // 33
  const H33 = [[4, 2, 2], [3, 2, 0]];
  add(3, 33, 110, "13개를 쌓아 색칠한 뒤 색칠된 면의 수가 같은 쌓기나무의 개수 세기",
    p("오른쪽 그림과 같이 쌓기나무 13개를 쌓은 후, 바닥면을 포함한 모든 면에 파란색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈 칸에 알맞은 수를 써넣어라.") + iso(H33, Object.assign({ s: 30, max: 220 }, WH)) + EMPTY6(),
    tableAns(countFaces(H33, true).slice(0, 6)),
    p(faceNote) + p("위에서 본 모양의 수는 뒷줄 4, 2, 2, 앞줄 3, 2입니다. 쌓기나무마다 칠해진 면을 세면 2면이 4개, 3면이 5개, 4면이 3개, 5면이 1개이고 0면, 1면은 없습니다(4 + 5 + 3 + 1 = 13)."));

  // 35
  const H35 = []; for (let a = 0; a < 5; a += 1) { H35.push([]); for (let c2 = 0; c2 < 5; c2 += 1) H35[a].push(Math.max(4 - a, 4 - c2) + 1); }
  add(3, 35, 110, "95개를 쌓아 놓았을 때 어느 한 면도 보이지 않는 쌓기나무의 수",
    p("쌓기나무 95개를 오른쪽 그림과 같이 쌓아 놓았다. 어느 한 면도 보이지 않는 쌓기나무는 모두 몇 개인지 구하여라. (단, 바닥에 닿는 면도 칠한다.)") + iso(H35, Object.assign({ s: 22, max: 300, label: "쌓기나무 95개를 쌓은 모양" }, WH)),
    "13개",
    p("앞쪽 모서리 쌓기나무가 1층이고, 한 줄씩 뒤로 갈수록 1층씩 높아져 가장 뒤쪽 두 줄은 5층입니다(1 + 3 × 2 + 5 × 3 + 7 × 4 + 9 × 5 = 95).") + p("한 면도 보이지 않으려면 1층(바닥에 닿음)이 아니고, 위·앞·뒤·왼쪽·오른쪽이 모두 쌓기나무로 막혀 있어야 합니다. 2층에서는 8개, 3층에서는 5개가 해당하고 4층, 5층에는 없습니다.") + p("따라서 모두 8 + 5 = 13 (개)입니다."));

  // 37
  const H37 = [[4, 4, 4, 4], [4, 3, 2, 2], [3, 2, 1, 1]];
  add(3, 37, 110, "34개로 만든 입체도형에서 색칠된 면의 수가 같은 쌓기나무 세기",
    p("쌓기나무 34개를 접착제로 붙여 오른쪽 그림과 같은 입체도형을 만들고, 바닥면을 포함한 모든 겉면에 색칠을 하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.") + oblique(H37, { c: 34, max: 300, label: "쌓기나무 34개로 만든 입체도형" }) + EMPTY6(),
    tableAns(countFaces(H37, true).slice(0, 6)),
    p("앞줄부터 쌓은 개수는 3, 2, 1, 1 / 4, 3, 2, 2 / 4, 4, 4, 4이므로 모두 7 + 11 + 16 = 34 (개)입니다.") + p(faceNote) + p("쌓기나무마다 칠해진 면의 수를 세면 0면 1개, 1면 7개, 2면 11개, 3면 11개, 4면 4개입니다(1 + 7 + 11 + 11 + 4 = 34). 칠해진 면은 모두 1 × 7 + 2 × 11 + 3 × 11 + 4 × 4 = 78 (개)로 겉넓이와 같습니다."));

  // 40, 26, 27은 기존 항목 유지(원본 재대조 완료)

  // 50~55 쌓기나무 1개 더
  const sh = (H, mx) => iso(H, Object.assign({ s: 28, max: mx || 190 }, { color: () => "lt2" }));
  add(3, 50, 112, "쌓기나무 1개를 더 붙여 만들 수 있는 서로 다른 모양의 수",
    p("오른쪽 모양은 쌓기나무에 접착제를 붙여서 만든 모양이다. 여기에 쌓기나무 1개를 더 붙여서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 뒤집거나 돌렸을 때 같은 모양은 한 가지로 센다.)") + sh([[0, 1, 0], [1, 1, 1]]),
    "8가지",
    p("모양은 쌓기나무 3개가 한 줄로 놓이고 가운데 쌓기나무의 옆에 1개가 붙은 T자 모양입니다. 새 쌓기나무를 붙일 수 있는 자리를 옆(바닥 쪽)과 위로 나누어 찾습니다.") + p("옆에 붙이는 경우는 뒤집거나 돌려서 같은 모양을 한 가지로 세면 5가지, 위에 올리는 경우는 3가지입니다. 따라서 서로 다른 모양은 모두 5 + 3 = 8 (가지)입니다."));
  add(3, 51, 112, "쌓기나무 1개를 더 쌓아 만들 수 있는 서로 다른 모양의 수",
    p("오른쪽 모양에 쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 센다.)") + sh([[1, 0, 0], [1, 1, 1]]),
    "13가지",
    p("쌓기나무를 바닥에 놓는 자리(옆에 붙이기)와 쌓기나무 위에 올리는 자리로 나누어 찾습니다. 돌렸을 때 같은 모양을 한 가지로 세면 바닥에 놓는 경우는 9가지, 위에 쌓는 경우는 4가지입니다.") + p("따라서 모두 9 + 4 = 13 (가지)입니다."));
  add(3, 53, 112, "쌓기나무 1개를 더 쌓아 만들 수 있는 새로운 모양의 수",
    p("쌓기나무 5개를 쌓아서 오른쪽과 같은 모양을 만들었다. 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 센다.)") + sh([[2, 1], [1, 1]], 150),
    "11가지",
    p("바닥에 놓는 경우와 쌓기나무 위에 올리는 경우로 나누어 돌렸을 때 같은 모양을 한 가지로 세면 바닥에 놓는 경우는 8가지, 위에 쌓는 경우는 3가지입니다.") + p("따라서 모두 8 + 3 = 11 (가지)입니다."));
  add(3, 54, 112, "쌓기나무 1개를 더 쌓아 만들 수 있는 새로운 모양의 수",
    p("쌓기나무 6개를 쌓아서 오른쪽과 같은 모양을 만들었다. 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 센다.)") + sh([[1, 1, 1], [1, 1, 0], [1, 0, 0]], 210),
    "16가지",
    p("쌓기나무 1개를 더 놓을 수 있는 자리를 바닥에 놓는 경우와 쌓기나무 위에 올리는 경우로 나누어 찾습니다. 바닥에서 옆에 붙이는 자리는 10곳, 쌓기나무 위에 올리는 자리는 6곳입니다.") + p("바닥에 둔 채 돌려 보아도 같아지는 모양이 없으므로 모두 10 + 6 = 16 (가지)입니다."));
  add(3, 55, 112, "쌓기나무 1개를 더 쌓아 만들 수 있는 새로운 모양의 수",
    p("쌓기나무 5개를 쌓아서 오른쪽과 같은 모양을 만들었다. 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 돌렸을 때 같은 모양은 한 가지로 센다.)") + sh([[1, 2, 1], [1, 0, 0]], 190),
    "13가지",
    p("쌓기나무 1개를 더 놓을 수 있는 자리를 바닥에 놓는 경우와 쌓기나무 위에 올리는 경우로 나누어 찾습니다. 바닥에서 옆에 붙이는 자리는 9곳, 쌓기나무 위에 올리는 자리는 4곳입니다.") + p("바닥에 둔 채 돌려 보아도 같아지는 모양이 없으므로 모두 9 + 4 = 13 (가지)입니다."));

  // 52
  const box52 = box3(3, 3, 4, { c: 24, dash: true, gridStroke: "#555", gridW: 0.8, edgeW: 1, labels: [{ p: [0, 3, 4], t: "A", dy: -4 }, { p: [0, 0, 4], t: "B", dx: -10, dy: 4 }, { p: [3, 0, 4], t: "C", dx: 9, dy: 14 }, { p: [3, 3, 4], t: "D", dx: 10, dy: 4 }, { p: [0, 0, 0], t: "E", dx: -10, dy: 6 }, { p: [3, 0, 0], t: "F", dy: 16 }, { p: [3, 3, 0], t: "G", dx: 10, dy: 8 }], max: 190 });
  const v52a = lab([[1, 0, 0], [0, 1, 0], [0, 0, 1]], 3, 3, 26, "A", "D", "B", "C");
  const v52b = lab([[0, 1, 1], [1, 0, 0], [0, 1, 0], [1, 0, 1]], 3, 4, 26, "B", "C", "E", "F");
  add(3, 52, 112, "직육면체를 두 방향에서 본 모양으로 정면에서 본 모양 그리기",
    p("정육면체 모양의 36개의 투명한 유리 상자로 다음과 같이 직육면체를 만들었다. 이 중에서 몇 개의 유리 상자를 빼내고 같은 크기의 어두운 색 상자로 바꾸어 넣었다. 직육면체를 두 방향에서 보았을 때의 모양이 다음과 같을 때, 이 직육면체를 직사각형 CFGD의 정면에서 보았을 때 보이는 모양을 그려 보아라.") +
    wrapRow([box52, `<div style="align-self:center;font-size:18px">⇨</div>`, v52a, v52b, `<div style="display:inline-block;text-align:center"><div style="display:flex;justify-content:space-between;font-size:14px"><span>C</span><span>D</span></div>${numgrid([[0,0,0],[0,0,0],[0,0,0],[0,0,0]], { cols: 3, rowsN: 4, cell: 26, dash: true, label: "정면에서 본 모양을 그리는 칸" })}<div style="display:flex;justify-content:space-between;font-size:14px"><span>F</span><span>G</span></div></div>`]),
    "정면(CFGD)에서 본 모양(위 C D, 아래 F G): 첫째 줄 C쪽 2칸, 둘째 줄 G쪽 1칸, 셋째 줄 가운데 1칸, 넷째 줄 양 끝 2칸이 어두운 색",
    p("위에서 본 모양에서 어두운 칸은 가로·세로가 서로 다른 세 줄(대각선)에 하나씩 있고, 앞(BCEF)에서 본 모양의 어두운 칸 6개는 각각 그 세 줄 가운데 한 줄에서만 나올 수 있어 어두운 상자가 놓이는 칸이 하나로 정해집니다.") + p("어두운 상자는 6개이고, 이를 CFGD 쪽에서 보면 위쪽 줄부터 (C쪽·가운데), (D쪽), (가운데), (C쪽·D쪽)에 어두운 칸이 나타납니다."),
    { answerVisual: lab([[1, 1, 0], [0, 0, 1], [0, 1, 0], [1, 0, 1]], 3, 4, 30, "C", "D", "F", "G") });

  // 57, 58, 62 자른 면
  const cutSt = { cutStroke: "#222", cutW: 1.4 };
  add(3, 57, 113, "세 점을 지나는 평면으로 잘랐을 때 잘린 쌓기나무의 수",
    p("다음 그림과 같이 쌓기나무 16개를 직육면체 모양으로 쌓았다. 가, 나, 다 세 점을 지나는 평면으로 잘랐을 때 잘린 쌓기나무는 몇 개인가?") +
    box3(4, 2, 2, { c: 34, fill: { top: "#d9d9d9", left: "#d0d0d0", right: "#b4b4b4" }, cut: [[[0, 0, 2], [4, 2, 2]], [[0, 0, 2], [4, 0, 0]], [[4, 2, 2], [4, 0, 0]]], cutW: 1.8, labels: [{ p: [0, 0, 2], t: "가", dx: -14, dy: 0, dot: true }, { p: [4, 2, 2], t: "나", dx: 16, dy: 6, dot: true }, { p: [4, 0, 0], t: "다", dy: 18, dot: true }], max: 320, label: "쌓기나무 16개로 쌓은 직육면체" }),
    "8개",
    p("쌓기나무는 가로 4개, 세로 2개, 2층으로 쌓았습니다. 가, 나, 다를 지나는 평면이 지나는 쌓기나무를 층별로 세어 봅니다.") + p("아래층에서 2개, 위층에서 6개의 쌓기나무가 잘리므로 모두 2 + 6 = 8 (개)입니다."));
  add(3, 58, 113, "세 점을 지나는 평면으로 잘랐을 때 잘린 면이 있는 쌓기나무의 수",
    p("크기가 같은 정육면체 모양의 쌓기나무를 쌓아 놓고, 세 점 A, B, C를 지나는 평면으로 잘랐다. 잘린 면이 있는 쌓기나무는 모두 몇 개인가?") +
    box3(4, 5, 4, { c: 22, fill: { top: "#f4f4f4", left: "#dcdcdc", right: "#a8a8a8" }, gridStroke: "#666", labels: [{ p: [0, 0, 4], t: "B", dx: -10, dy: 2 }, { p: [4, 5, 4], t: "A", dx: 11, dy: 2 }, { p: [4, 0, 0], t: "C", dy: 16 }], max: 300, label: "쌓기나무를 쌓아 놓은 직육면체" }),
    "26개",
    p("쌓기나무는 앞쪽 줄이 4개, 옆쪽 줄이 5개, 4층으로 쌓여 있습니다. 평면이 지나는 쌓기나무를 층별로 세면 위에서부터 11개, 8개, 5개, 2개입니다.") + p("따라서 잘린 면이 있는 쌓기나무는 11 + 8 + 5 + 2 = 26 (개)입니다."));
  add(3, 62, 113, "세 점을 지나는 평면으로 잘렸을 때 잘려진 쌓기나무의 수",
    p("크기가 같은 정육면체 모양의 쌓기나무를 다음과 같이 쌓아 놓고, 세 점 ㄱ, ㄴ, ㄷ을 지나는 평면으로 잘랐다. 잘려진 쌓기나무는 모두 몇 개인가?") +
    box3(3, 2, 3, { c: 34, cut: [[[0, 0, 3], [3, 2, 3]], [[0, 0, 3], [3, 0, 0]], [[3, 2, 3], [3, 0, 0]]], cutW: 1.3, labels: [{ p: [0, 0, 3], t: "ㄱ", dx: -12, dy: -2 }, { p: [3, 2, 3], t: "ㄴ", dx: 14, dy: 4 }, { p: [3, 0, 0], t: "ㄷ", dy: 18 }], max: 280, label: "쌓기나무를 쌓아 놓은 직육면체" }),
    "9개",
    p("쌓기나무는 앞쪽 줄이 3개, 옆쪽 줄이 2개, 3층으로 쌓여 있습니다. 세 점을 지나는 평면이 지나는 쌓기나무를 층별로 세면 위에서부터 5개, 3개, 1개입니다.") + p("따라서 잘려진 쌓기나무는 5 + 3 + 1 = 9 (개)입니다."));

  // 63
  add(3, 63, 113, "색칠된 쌓기나무를 뚫어 덜어 낸 뒤 남은 쌓기나무의 수",
    p("쌓기나무로 만든 오른쪽 직육면체에서 색칠된 쌓기나무를 반대쪽까지 뚫어 덜어 내었다. 남아 있는 쌓기나무는 모두 몇 개인가?") +
    oblique([[4, 4, 4, 4, 4], [4, 4, 4, 4, 4], [4, 4, 4, 4, 4]], { c: 34, dx: 17, dy: 16, max: 340, shade: { front: [[2, 1], [2, 2], [3, 2]], top: [[1, 1], [2, 1], [3, 1]], side: [[1, 1]] }, label: "색칠된 쌓기나무가 있는 직육면체" }),
    "40개",
    p("쌓기나무는 가로 5개, 세로 3개, 4층이므로 5 × 3 × 4 = 60 (개)입니다. 앞면의 색칠된 3칸은 뒤까지 3개씩 9개, 윗면의 색칠된 3칸은 아래까지 4개씩 12개, 옆면의 색칠된 1칸은 반대쪽까지 5개입니다.") + p("겹치는 쌓기나무를 빼면 덜어 낸 쌓기나무는 9 + 12 + 5 − 3 − 1 − 3 + 1 = 20 (개)입니다. 따라서 남은 쌓기나무는 60 − 20 = 40 (개)입니다."));

  // 64
  const fig64 = (() => {
    const c = 120, dx = 60, dy = 55, x0 = 10, y0 = 10 + dy;
    const FBL = [x0, y0 + c], FBR = [x0 + c, y0 + c], FTL = [x0, y0], FTR = [x0 + c, y0], BTL = [x0 + dx, y0 - dy], BTR = [x0 + c + dx, y0 - dy], BBR = [x0 + c + dx, y0 + c - dy], BBL = [x0 + dx, y0 + c - dy];
    const e = (a, b2, d) => L(a[0], a[1], b2[0], b2[1], `stroke:#222;stroke-width:1.2px;${d ? "stroke-dasharray:3 2.5;" : ""}`);
    return svg(x0 * 2 + c + dx, y0 + c + 12, "색칠한 면으로 자르는 정육면체", poly([BTL, FTR, FBL], "fill:#c4c4c4;stroke:none") + e(FTL, FTR) + e(FTR, FBR) + e(FBR, FBL) + e(FBL, FTL) + e(FTL, BTL) + e(FTR, BTR) + e(BTL, BTR) + e(BTR, BBR) + e(FBR, BBR) + e(BBL, BBR, true) + e(FBL, BBL, true) + e(BBL, BTL, true) + e(BTL, FBL) + e(BTL, FTR) + e(FBL, FTR), 180);
  })();
  const H64 = []; for (let i = 0; i < 8; i += 1) H64.push(new Array(8).fill(8));
  add(3, 64, 113, "작은 정육면체를 쌓아 만든 정육면체를 색칠한 면으로 잘랐을 때 잘린 개수",
    p("[그림 1]은 한 모서리의 길이가 1 cm인 작은 정육면체를 쌓아서 한 모서리의 길이가 8 cm인 정육면체를 만든 것이다. [그림 1]의 정육면체를 [그림 2]와 같이 색칠한 면으로 잘랐을 때, 잘려진 작은 정육면체는 모두 몇 개인가?") +
    wrapRow([cap("[그림 1]", oblique(H64, { c: 14, dx: 7, dy: 6.5, max: 230, label: "작은 정육면체 512개로 만든 정육면체" })), cap("[그림 2]", fig64)]),
    "64개",
    p("[그림 2]의 평면은 정육면체의 한 꼭짓점에서 시작해 세 면의 대각선을 지납니다. 아래에서부터 1층, 2층, …, 8층으로 나누어 잘리는 작은 정육면체를 세어 봅니다.") + p("각 층에서 잘리는 개수는 1, 3, 5, 7, 9, 11, 13, 15개이므로 모두 1 + 3 + 5 + 7 + 9 + 11 + 13 + 15 = 8 × 8 = 64 (개)입니다."));
})(window);
