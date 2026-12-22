// 2026-12-22: 일품 6-2 · 3단원 확인학습 잠금 문항 3차 풀이(묶음 u3lockC: 확인학습 8~50번 가운데 잠긴 문항).
// 앞 파일(pr3.js 등) 뒤에 실행되어 같은 키를 덮어쓴다. 원본 그림을 크게 확대해 칸마다 쌓인 개수를 읽고, 문제에 적힌 개수와 위·앞·옆 그림으로 가려진 칸을 정했다.
// 정답은 높이표에서 프로그램으로 계산하고 다른 방법으로 한 번 더 확인했다.
(() => {
  "use strict";
  const R = window.HSE_ILPUM62 = window.HSE_ILPUM62 || {};
  const OUT = {};
  const p = t => `<p>${t}</p>`;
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
    (opt.bpts || []).forEach(q => upd(P(q[0], q[1], q[2])));
    if (board) [P(board[0], board[1], 0), P(board[0], board[3], 0), P(board[2], board[3], 0), P(board[2], board[1], 0)].forEach(upd);
    const tg = opt.tags, tgs = tg === true ? "위앞옆" : tg === "front" ? "앞" : tg === "side" ? "옆" : tg === "fs" ? "앞옆" : (tg || "");
    const showTop = tgs.includes("위"), showFront = tgs.includes("앞"), showSide = tgs.includes("옆");
    const padX = tg ? 42 : 8, padT = showTop ? 40 : 8, padB = tg ? 36 : 8;
    const ox = padX - minX, oy = padT - minY;
    const st = "stroke:#222;stroke-width:1px;stroke-linejoin:round;";
    let b = "";
    const mkText = [];
    let mkb = "";
    const sh = p => [p[0] + ox, p[1] + oy];
    if (opt.under) b += opt.under({ P: (r, c, z) => sh(P(r, c, z)), s });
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

  // ---------- 이 파일의 도우미 ----------
  const sumH = H => H.flat().reduce((a, b) => a + b, 0);
  const maxH = H => Math.max(...H.flat());
  const colMax = H => H[0].map((_, c) => Math.max(...H.map(r => r[c])));
  const rowMax = H => H.map(r => Math.max(...r));
  // 칸 모양(0/1 줄 배열)을 n×m 칸 틀의 (r0,c0) 위치에 놓는다. align: 모양을 틀 안에서 맞출 자리
  const place = (shape, rowsN, cols, r0, c0) => { const out = Array.from({ length: rowsN }, () => new Array(cols).fill(0)); shape.forEach((row, i) => row.forEach((v, j) => { if (v) out[r0 + i][c0 + j] = v; })); return out; };
  const gridBox = (rows, cols, rowsN, cell, label, extra) => grid(rows, Object.assign({ cols, rowsN, cell: cell || 26, label }, extra || {}));
  const gridFill = (shape, cols, rowsN, r0, c0, cell, label, extra) => gridBox(place(shape, rowsN, cols, r0, c0), cols, rowsN, cell, label, extra);
  const blankBox = (name, cols, rowsN, cell) => tagged(name, gridBox([], cols, rowsN, cell, name + "에서 본 모양을 그리는 칸"));
  // 위·앞·옆(오른쪽) 정답 그림: n칸 정사각 틀. 위는 틀의 위쪽 왼쪽, 앞·옆은 틀의 아래쪽 왼쪽에 맞춘다
  const viewShapes = H => ({ 위: viewTop(H), 앞: viewFront(H), 옆: viewSide(H) });
  const answerViews = (H, names, cols, rowsN, cell) => {
    const sh = viewShapes(H);
    return wrapRow(names.map(n => {
      const s = sh[n], r0 = n === "위" ? 0 : rowsN - s.length;
      return tagged(n, gridFill(s, cols, rowsN, r0, 0, cell || 26, n + "에서 본 모양"));
    }));
  };
  const blankViews = (names, cols, rowsN, cell) => wrapRow(names.map(n => blankBox(n, cols, rowsN, cell)));
  const textTop = H => { const cells = H.flat().filter(v => v > 0).length; return `쌓기나무가 놓인 ${cells}칸`; };
  const textFront = H => `왼쪽부터 ${colMax(H).join("개, ")}개`;
  const textSide = H => `왼쪽부터 ${viewSideHeights(H).join("개, ")}개`;
  // 오른쪽 옆에서 볼 때 왼쪽이 앞: 앞쪽 줄부터
  const viewSideHeights = H => rowMax(H).slice().reverse();
  // 숫자가 적힌 칸 그림(위에서 본 모양의 칸마다 쌓은 개수). rows: 0 이면 빈 칸. opt.tags {top,right,bottom,left}: 방향 이름표 동그라미, opt.shade: 회색 칸 "행,열" 모음
  const numView = (rows, opt) => {
    opt = opt || {};
    const R = rows.length, C = Math.max(...rows.map(r => r.length)), c = opt.cell || 30, m = 30, W = C * c + m * 2 + 4, Hh = R * c + m * 2 + 4, x0 = m + 2, y0 = m + 2;
    let b = "";
    rows.forEach((row, i) => row.forEach((v, j) => {
      if (v === 0 || v === "" || v === undefined || v === null) return;
      const sh = opt.shade && opt.shade.has(`${i},${j}`);
      b += `<rect x="${x0 + j * c}" y="${y0 + i * c}" width="${c}" height="${c}" style="fill:${sh ? "#b3b3b3" : "#fff"};stroke:#222;stroke-width:1.2px"/>` + T(x0 + j * c + c / 2, y0 + i * c + c / 2 + 6, v, "middle", Math.round(c * 0.58));
    }));
    const circ = (x, y, t) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="11" style="fill:#9a9a9a;stroke:#555;stroke-width:1px"/>` + T(x, y + 4.5, t, "middle", 12, ' font-weight="700"');
    const tg = opt.tags || {};
    if (tg.top) b += circ(x0 + C * c / 2, 13, tg.top);
    if (tg.bottom) b += circ(x0 + C * c / 2, Hh - 13, tg.bottom);
    if (tg.right) b += circ(W - 13, y0 + R * c / 2, tg.right);
    if (tg.left) b += circ(13, y0 + R * c / 2, tg.left);
    return svg(W, Hh, opt.label || "쌓은 개수를 쓴 칸 그림", b, opt.max || W * 1.25);
  };
  // 보이는 면 수(바닥 포함)별 쌓기나무 수: 인덱스 = 칠해진 면의 수
  const paintCounts = (H, bottom) => {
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
  // 겉넓이(칸 수): 위·아래 + 옆면
  const surfaceFaces = H => { const pc = paintCounts(H, true); return pc.reduce((a, v, i) => a + v * i, 0); };
  // 위에서 본 칸 모양(cells: [행,열])과 앞·옆(오른쪽, 왼쪽이 앞쪽) 높이 목록으로 쌓기나무 수의 최솟값·최댓값을 구한다.
  // fm: 열마다 앞에서 본 높이(없으면 null), sm: 앞쪽 줄부터 옆에서 본 높이(없으면 null)
  const bounds = (cells, fm, sm) => {
    const R = Math.max(...cells.map(c => c[0])) + 1;
    const colMaxLimit = c => (fm ? fm[c] : 99), rowMaxLimit = r => (sm ? sm[R - 1 - r] : 99);
    let lo = 1e9, hi = -1;
    const vals = new Array(cells.length).fill(1), ranges = cells.map(([r, c]) => Math.min(colMaxLimit(c), rowMaxLimit(r)));
    const rec = i => {
      if (i === cells.length) {
        const cm = {}, rm = {};
        cells.forEach(([r, c], k) => { cm[c] = Math.max(cm[c] || 0, vals[k]); rm[r] = Math.max(rm[r] || 0, vals[k]); });
        if (fm && Object.keys(cm).some(c => cm[c] !== fm[c])) return;
        if (sm && Object.keys(rm).some(r => rm[r] !== sm[R - 1 - r])) return;
        const s = vals.reduce((a, b) => a + b, 0); lo = Math.min(lo, s); hi = Math.max(hi, s); return;
      }
      for (let v = 1; v <= ranges[i]; v += 1) { vals[i] = v; rec(i + 1); }
    };
    rec(0);
    return { min: lo, max: hi };
  };
  const rowsFromHeights = (hs, H) => Array.from({ length: H }, (_, i) => hs.map(v => (v >= H - i ? 1 : 0)));
  const cellRows = (cells, R, C) => { const out = Array.from({ length: R }, () => new Array(C).fill(0)); cells.forEach(([r, c]) => { out[r][c] = 1; }); return out; };
  // 위·앞·옆 칸 그림(문제 그림): cells, 앞 높이, 옆 높이, 칸 수 n×n
  const silFig = (name, rows, cols, rowsN, r0, c0, cell) => tagged(name, gridFill(rows, cols, rowsN, r0, c0, cell || 24, name + "에서 본 모양", { dash: false }));
  const silTrio = (cells, R, C, fm, sm, n, offs) => {
    const hF = Math.max(...fm), hS = Math.max(...sm);
    const o = offs || { top: [0, 0], front: [n - hF, 0], side: [n - hS, 0] };
    return wrapRow([silFig("위", cellRows(cells, R, C), n, n, o.top[0], o.top[1]), silFig("앞", rowsFromHeights(fm, hF), n, n, o.front[0], o.front[1]), silFig("옆", rowsFromHeights(sm, hS), n, n, o.side[0], o.side[1])]);
  };
  // 열거: cells=[[행,열]...](놓일 수 있는 칸), fm=열별 앞 높이(없으면 null), sm=앞쪽 줄부터의 옆 높이(없으면 null)
  // mustFill=true 이면 칸마다 1개 이상. 반환: {min,max,count}
  const solveV = (cells, R, C, fm, sm, mustFill) => {
    const lim = ([r, c]) => Math.min(fm ? fm[c] : 9, sm ? sm[R - 1 - r] : 9);
    const vals = new Array(cells.length).fill(0);
    let lo = 1e9, hi = -1, cnt = 0;
    const rec = i => {
      if (i === cells.length) {
        const cm = new Array(C).fill(0), rm = new Array(R).fill(0);
        cells.forEach(([r, c], k) => { cm[c] = Math.max(cm[c], vals[k]); rm[r] = Math.max(rm[r], vals[k]); });
        if (fm && fm.some((v, c) => cm[c] !== v)) return;
        if (sm && sm.some((v, k) => rm[R - 1 - k] !== v)) return;
        const s = vals.reduce((a, b) => a + b, 0); lo = Math.min(lo, s); hi = Math.max(hi, s); cnt += 1; return;
      }
      for (let v = mustFill ? 1 : 0; v <= lim(cells[i]); v += 1) { vals[i] = v; rec(i + 1); }
    };
    rec(0);
    return { min: lo, max: hi, count: cnt };
  };
  const allCells = (R, C) => { const o = []; for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) o.push([r, c]); return o; };
  const capt = (t, html) => `<div style="display:inline-block;vertical-align:top;margin:0 8px 6px 0"><div style="font-weight:400;margin-bottom:4px">${t}</div>${html}</div>`;
  const heightFig = (name, hs, n, cell) => { const m = Math.max(...hs); return silFig(name, rowsFromHeights(hs, m), n, n, n - m, 0, cell); };
  const topFig = (cells, n, cell) => silFig("위", cellRows(cells, n, n), n, n, 0, 0, cell);
  const sumArr = a => a.reduce((x, y) => x + y, 0);

  // ================= 이 묶음 도우미 =================
  const KEY = (no, pdf) => `6-2i-u3-p${pdf}-practice-${no}`;
  const EE = (no, pdf, name, prompt, answer, solution, extra) => {
    OUT[KEY(no, pdf)] = Object.assign({ unit: 3, pdfPage: pdf, printedPage: pdf + 6, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, prompt, answer, solution }, extra || {});
  };
  // 앞 파일의 similarOf 연결은 그대로 둔다
  const keepSim = (no, pdf) => { const o = R[KEY(no, pdf)]; return o && o.similarOf ? { similarOf: o.similarOf } : {}; };
  const solView = (H, names) => names.map(n => {
    if (n === "위") return p(`위에서 보면 쌓기나무가 놓인 칸이 그대로 보입니다. 쌓기나무가 놓인 칸은 ${H.flat().filter(v => v > 0).length}칸이므로 그 칸을 모두 색칠하여 그립니다.`);
    if (n === "앞") return p(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보입니다. 왼쪽 줄부터 ${colMax(H).join("개, ")}개이므로 왼쪽부터 ${colMax(H).join("칸, ")}칸 높이로 그립니다.`);
    return p(`오른쪽 옆에서 보면 왼쪽이 앞쪽이고 가로줄마다 가장 높은 쌓기나무만 보입니다. 앞쪽 줄부터 ${viewSideHeights(H).join("개, ")}개이므로 왼쪽부터 ${viewSideHeights(H).join("칸, ")}칸 높이로 그립니다.`);
  }).join("");
  const ansView = (H, names) => names.map(n => n === "위" ? `위: ${textTop(H)}` : n === "앞" ? `앞: ${textFront(H)} 높이` : `옆: ${textSide(H)} 높이`).join(", ") + " (정답 그림 참고)";
  // 높이표를 칸마다 적어 보이는 풀이용 표(위쪽이 뒷줄)
  const hTable = H => numView(H.map(r => r.map(v => v || 0)), { cell: 26, label: "위에서 본 칸마다 쌓인 쌓기나무의 수(위쪽이 뒷줄)" });
  // 쌓은 모양 아래에 위에서 본 칸을 그리고 점선으로 이어 준 그림(원본 8·19번 방식)
  const isoFloat = (H, g, opt) => {
    opt = opt || {};
    const cubes = heightsToCubes(H).map(([r, c, z]) => [r, c, z + g]);
    const cells = []; H.forEach((row, r) => row.forEach((v, c) => { if (v > 0) cells.push([r, c]); }));
    const has = (r, c) => r >= 0 && c >= 0 && r < H.length && c < H[0].length && H[r][c] > 0;
    const corners = new Map();
    cells.forEach(([r, c]) => [[r, c], [r + 1, c], [r, c + 1], [r + 1, c + 1]].forEach(([a, b]) => {
      const inner = has(a - 1, b - 1) && has(a - 1, b) && has(a, b - 1) && has(a, b);
      // opt.bends: 바깥 테두리가 꺾이는 꼭짓점에만 점선을 긋는다(원본 19번)
      const around = [has(a - 1, b - 1), has(a - 1, b), has(a, b - 1), has(a, b)].filter(Boolean).length;
      if (!inner && (!opt.bends || around !== 2)) corners.set(a + "," + b, [a, b]);
    }));
    const under = ({ P }) => {
      let b = "";
      cells.forEach(([r, c]) => { b += poly([P(r, c, 0), P(r, c + 1, 0), P(r + 1, c + 1, 0), P(r + 1, c, 0)], "fill:#fff;stroke:#222;stroke-width:1.3px"); });
      corners.forEach(([a, bb]) => { const q1 = P(a, bb, 0), q2 = P(a, bb, g); b += L(q1[0], q1[1], q2[0], q2[1], "stroke:#222;stroke-width:1.1px;stroke-dasharray:3 3"); });
      return b;
    };
    const bpts = cells.flatMap(([r, c]) => [[r, c, 0], [r + 1, c, 0], [r, c + 1, 0], [r + 1, c + 1, 0]]);
    return isoCubes(cubes, Object.assign({ under, bpts }, opt));
  };

  // 보는 방향을 바꿀 수 있는 쌓기나무 그림: 한 칸의 화면 벡터 ec(오른쪽 칸), er(앞 줄), ez(한 층). 보이는 면: 위·앞(r+1)·오른쪽(c+1)
  // o: s(배율), color(r,c,z), marks[[r,c,z,글자]], under({P}), over({P}), bpts[[r,c,z]], tagsTop(위 화살표), label, max
  const isoGen = (cubes, o) => {
    o = o || {};
    const k = o.s || 1, ec = (o.ec || [0.95, 0.33]).map(v => v * k * 30), er = (o.er || [-0.9, 0.4]).map(v => v * k * 30), ez = [0, -(o.zk || 1.2) * k * 30];
    const P0 = (r, c, z) => [c * ec[0] + r * er[0] + z * ez[0], c * ec[1] + r * er[1] + z * ez[1]];
    const list = cubes.slice().sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]) || a[2] - b[2]);
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    const upd = q => { minX = Math.min(minX, q[0]); maxX = Math.max(maxX, q[0]); minY = Math.min(minY, q[1]); maxY = Math.max(maxY, q[1]); };
    list.forEach(([r, c, z]) => { for (const a of [0, 1]) for (const b of [0, 1]) for (const d of [0, 1]) upd(P0(r + a, c + b, z + d)); });
    (o.bpts || []).forEach(q => upd(P0(q[0], q[1], q[2])));
    const pad = o.pad || 10, padT = pad + (o.tagsTop ? 34 : 0), ox = pad - minX, oy = padT - minY;
    const P = (r, c, z) => { const q = P0(r, c, z); return [q[0] + ox, q[1] + oy]; };
    const st = "stroke:#222;stroke-width:1px;stroke-linejoin:round;";
    let b = o.under ? o.under({ P }) : "", mk = "";
    list.forEach(([r, c, z]) => {
      const pal = PAL[(o.color && o.color(r, c, z)) || "n"];
      b += poly([P(r, c, z + 1), P(r, c + 1, z + 1), P(r + 1, c + 1, z + 1), P(r + 1, c, z + 1)], `fill:${pal.top};${st}`);
      b += poly([P(r + 1, c, z + 1), P(r + 1, c + 1, z + 1), P(r + 1, c + 1, z), P(r + 1, c, z)], `fill:${pal.left};${st}`);
      b += poly([P(r, c + 1, z + 1), P(r + 1, c + 1, z + 1), P(r + 1, c + 1, z), P(r, c + 1, z)], `fill:${pal.right};${st}`);
      const m = (o.marks || []).find(q => q[0] === r && q[1] === c && q[2] === z);
      if (m) { const a1 = P(r, c, z + 1), a2 = P(r + 1, c + 1, z + 1); mk += `<circle cx="${f1((a1[0] + a2[0]) / 2)}" cy="${f1((a1[1] + a2[1]) / 2)}" r="${f1(k * 30 * 0.3)}" style="fill:#fff;stroke:#222;stroke-width:1px"/>` + T((a1[0] + a2[0]) / 2, (a1[1] + a2[1]) / 2 + k * 30 * 0.11, m[3], "middle", k * 30 * 0.36); }
    });
    b += mk + (o.over ? o.over({ P }) : "");
    const W = maxX - minX + pad * 2 + (o.padR || 0), H = maxY - minY + padT + pad + (o.padB || 0);
    if (o.tagsTop) { const x = (minX + maxX) / 2 + ox; b += `<circle cx="${f1(x)}" cy="12" r="11" style="fill:#9a9a9a;stroke:#555;stroke-width:1px"/>` + T(x, 16.5, "위", "middle", 12, ' font-weight="700"') + L(x, 24, x, 36, "stroke:#222;stroke-width:1.2px;stroke-dasharray:2 2"); }
    return svg(W, H, o.label || "쌓기나무로 쌓은 모양", b, Math.min(o.max || 320, W * 1.25));
  };
  // isoGen 으로 그린 모양 아래에 위에서 본 칸을 그리고 점선으로 잇는다
  const genFloat = (H, g, o) => {
    o = o || {};
    const cubes = heightsToCubes(H).map(([r, c, z]) => [r, c, z + g]);
    const cells = []; H.forEach((row, r) => row.forEach((v, c) => { if (v > 0) cells.push([r, c]); }));
    const has = (r, c) => r >= 0 && c >= 0 && r < H.length && c < H[0].length && H[r][c] > 0;
    const corners = new Map();
    cells.forEach(([r, c]) => [[r, c], [r + 1, c], [r, c + 1], [r + 1, c + 1]].forEach(([a, bb]) => { if (!(has(a - 1, bb - 1) && has(a - 1, bb) && has(a, bb - 1) && has(a, bb))) corners.set(a + "," + bb, [a, bb]); }));
    const under = ({ P }) => {
      let b = "";
      cells.forEach(([r, c]) => { b += poly([P(r, c, 0), P(r, c + 1, 0), P(r + 1, c + 1, 0), P(r + 1, c, 0)], "fill:#fff;stroke:#222;stroke-width:1.3px"); });
      corners.forEach(([a, bb]) => { const q1 = P(a, bb, 0), q2 = P(a, bb, g); b += L(q1[0], q1[1], q2[0], q2[1], "stroke:#222;stroke-width:1.1px;stroke-dasharray:3 3"); });
      return b;
    };
    return isoGen(cubes, Object.assign({ under, bpts: cells.flatMap(([r, c]) => [[r, c, 0], [r + 1, c + 1, 0], [r + 1, c, 0], [r, c + 1, 0]]) }, o));
  };
  // 입체 그림 + 빈 칸 그림을 놓고 위·앞·옆에서 본 모양을 그리는 문항
  const VQ = (no, pdf, name, text, fig, H, names, o) => {
    o = o || {};
    EE(no, pdf, name, p(text) + wrapRow([fig, blankViews(names, o.cols || 6, o.rowsN || 6, o.cell || 24)]),
      ansView(H, names), (o.pre || "") + solView(H, names) + (o.post || ""),
      Object.assign({ answerVisual: answerViews(H, names, o.cols || 6, o.rowsN || 6, o.cell || 24) }, keepSim(no, pdf), o.extra || {}));
  };

  // ================= PDF 118쪽 (인쇄 124쪽) =================
  // ---- 8번: 위에서 본 칸 7칸(그림 아래 칸), 보이는 탑 4·3·2층과 가운데 1층들 ----
  const H8 = [[4, 1, 2], [1, 1, 0], [0, 1, 0], [0, 3, 0]];
  VQ(8, 118, "쌓기나무로 만든 모양을 앞, 옆에서 본 모양 그리기",
    "오른쪽 모양은 쌓기나무로 만든 모양이다. 앞과 옆에서 본 모양을 각각 그려 보아라.",
    isoFloat(H8, 2.2, { s: 26, tags: "앞옆", max: 260 }), H8, ["앞", "옆"],
    { pre: p("풀이 기준: 그림 아래의 칸은 위에서 본 모양이고, 칸마다 쌓기나무가 1개 이상 놓여 있습니다. 칸마다 쌓인 개수는 다음과 같습니다(위쪽이 뒷줄).") + hTable(H8) });

  // ================= PDF 119쪽 (인쇄 125쪽) =================
  // ---- 14번: 쌓기나무 12개 ----
  const H14 = [[0, 1, 0], [2, 1, 1], [4, 2, 0], [1, 0, 0]];
  VQ(14, 119, "쌓기나무 12개로 쌓은 모양을 보고 위, 앞, 옆에서 본 모양 그리기",
    "다음 쌓기나무 12개로 쌓은 모양을 보고 위, 앞, 옆에서 본 모양을 각각 그리세요.",
    iso(H14, { s: 30, tags: true, max: 270 }), H14, ["위", "앞", "옆"],
    { cols: 5, rowsN: 5, cell: 22, pre: p("풀이 기준: 그림에서 보이는 쌓기나무는 11개이므로, 보이지 않는 1개는 오른쪽 두 쌓기나무 사이의 뒤쪽 가운데 자리에 있습니다. 칸마다 쌓인 개수는 다음과 같습니다(위쪽이 뒷줄).") + hTable(H14) });

  // ---- 18번: 보는 방향 찾기 ----
  const H18 = [[0, 3, 2, 0], [4, 4, 3, 4], [2, 4, 4, 0]];
  const corners18 = (H, cell) => {
    const Rn = H.length, C = H[0].length, c = cell || 36, m = 46, W = C * c + m * 2, Hh = Rn * c + m * 2;
    let b = "";
    H.forEach((row, i) => row.forEach((v, j) => { if (!v) return; b += `<rect x="${m + j * c}" y="${m + i * c}" width="${c}" height="${c}" style="fill:#fff;stroke:#222;stroke-width:1.2px"/>` + T(m + j * c + c / 2, m + i * c + c / 2 + 7, v, "middle", 20); }));
    const circ = (x, y, t) => `<circle cx="${x}" cy="${y}" r="12" style="fill:#fff;stroke:#222;stroke-width:1.2px"/>` + T(x, y + 5, t, "middle", 14);
    const ar = (x1, y1, x2, y2) => L(x1, y1, x2, y2, "stroke:#222;stroke-width:1.2px") + `<polygon points="${x2},${y2} ${x2 - (x2 - x1) * 0.35 - (y2 - y1) * 0.18},${y2 - (y2 - y1) * 0.35 + (x2 - x1) * 0.18} ${x2 - (x2 - x1) * 0.35 + (y2 - y1) * 0.18},${y2 - (y2 - y1) * 0.35 - (x2 - x1) * 0.18}" style="fill:#222"/>`;
    b += circ(14, 14, "㉣") + ar(24, 24, m + 2, m + 2);
    b += circ(W - 14, 14, "㉢") + ar(W - 24, 24, W - m - 2, m + 2);
    b += circ(14, Hh - 14, "㉠") + ar(24, Hh - 24, m + 2, Hh - m - 2);
    b += circ(W - 14, Hh - 14, "㉡") + ar(W - 24, Hh - 24, W - m - 2, Hh - m - 2);
    return svg(W, Hh, "쌓은 개수를 쓴 칸 그림과 보는 방향", b, W);
  };
  const H18v = H18.map(r => r.slice().reverse()).reverse(); // ㉣ 방향에서 본 모양: 180도 돌린 높이표
  EE(18, 119, "쌓은 개수를 쓴 칸 그림과 입체 그림을 보고 보는 방향 찾기",
    p("□ 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 오른쪽 모양은 ㉠, ㉡, ㉢, ㉣ 중 어느 방향에서 본 모양인가?") + wrapRow([corners18(H18), iso(H18v, { s: 24, max: 230 })]),
    "㉣",
    p("그림에서 맨 왼쪽 줄은 4층으로 가장 높고, 오른쪽 맨 앞에는 2층짜리 낮은 쌓기나무가 따로 있습니다.") +
    p("숫자 칸 그림에서 2가 적힌 칸은 왼쪽 아래 모서리에 있습니다. 이 칸이 오른쪽 맨 앞에 보이려면 ㉣(왼쪽 위)에서 보아야 합니다. ㉣에서 보면 오른쪽 위 모서리 쪽 줄(4, 4)이 왼쪽 끝에 4층으로 보입니다.") +
    p("㉠에서 보면 2층짜리가 가장 가까운 모서리에 오고, ㉡·㉢에서 보면 2층짜리가 왼쪽 뒤에 가려지므로 그림과 다릅니다. 따라서 ㉣에서 본 모양입니다."),
    keepSim(18, 119));

  // ---- 20번: 색칠한 자리에서 2개씩 빼내기 ----
  const H20 = [[3, 5, 2], [2, 1, 0], [4, 0, 0]], S20 = new Set(["0,0", "0,1", "2,0"]);
  const H20a = H20.map((r, i) => r.map((v, j) => (S20.has(`${i},${j}`) ? v - 2 : v)));
  EE(20, 119, "색칠한 자리의 쌓기나무를 2개씩 빼낸 모양을 앞, 옆에서 본 모양 그리기",
    p("□ 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 색칠한 자리마다 쌓기나무를 2개씩 빼내었을 때 앞, 옆에서 본 모양을 각각 그리세요.") + wrapRow([numView(H20, { shade: S20, tags: { top: "위", right: "옆", bottom: "앞" } }), blankViews(["앞", "옆"], 4, 4, 26)]),
    ansView(H20a, ["앞", "옆"]),
    p("색칠한 자리의 쌓기나무를 2개씩 빼내면 3은 1, 5는 3, 4는 2가 됩니다. 빼내고 난 뒤 칸마다 쌓인 개수는 다음과 같습니다(위쪽이 뒷줄).") + hTable(H20a) + solView(H20a, ["앞", "옆"]),
    Object.assign({ answerVisual: answerViews(H20a, ["앞", "옆"], 4, 4, 26) }, keepSim(20, 119)));

  // ---- 9번: 쌓기나무 15개, ①②③ 빼내기 ----
  const H9 = [[0, 3, 2, 2, 0], [0, 2, 0, 1, 1], [1, 1, 0, 2, 0]];
  const H9a = [[0, 2, 2, 1, 0], [0, 2, 0, 1, 0], [1, 1, 0, 2, 0]];
  EE(9, 118, "쌓기나무 3개를 빼냈을 때 위, 옆에서 본 모양 그리기",
    p("오른쪽 그림은 쌓기나무 15개로 만든 모양이다. ①, ②, ③ 3개의 쌓기나무를 빼냈을 때, 위와 옆에서 본 모양을 각각 그리세요.") +
    wrapRow([iso(H9, { s: 30, tags: true, max: 320, marks: [[0, 1, 2, "①"], [0, 3, 1, "②"], [1, 4, 0, "③"]] }), blankViews(["위", "옆"], 6, 6, 24)]),
    ansView(H9a, ["위", "옆"]),
    p("그림에서 칸마다 쌓인 개수를 세면 다음과 같습니다(위쪽이 뒷줄). 모두 더하면 15개로 문제와 같으므로 가려진 쌓기나무는 없습니다.") + hTable(H9) +
    p("①은 3층, ②는 2층 맨 위, ③은 오른쪽 앞의 1층 쌓기나무입니다. 세 개를 빼내면 칸마다 쌓인 개수는 다음과 같습니다.") + hTable(H9a) +
    solView(H9a, ["위", "옆"]),
    Object.assign({ answerVisual: answerViews(H9a, ["위", "옆"], 6, 6, 24) }, keepSim(9, 118)));

  // ---- 11번: 그림 아래 칸 5칸 ----
  const H11 = [[2, 1], [3, 2], [1, 0]];
  VQ(11, 118, "쌓기나무로 쌓은 모양을 보고 위, 앞, 옆에서 본 모양 그리기",
    "다음 쌓기나무를 쌓아 만든 모양을 보고 위, 앞, 옆에서 본 모양을 각각 그리세요.",
    isoFloat(H11, 2, { s: 30, tags: true, max: 260 }), H11, ["위", "앞", "옆"],
    { cols: 5, rowsN: 5, cell: 22, pre: p("그림 아래의 칸이 위에서 본 모양입니다. 칸마다 쌓인 개수를 세면 다음과 같습니다(위쪽이 뒷줄). 다섯 칸 모두 맨 위의 면이 보이므로 가려진 쌓기나무는 없습니다.") + hTable(H11) });

  // ---- 16번: 쌓기나무 15개 ----
  const H16 = [[3, 2, 2], [0, 2, 2], [1, 2, 1]];
  VQ(16, 119, "쌓기나무 15개로 만든 모양을 위, 앞, 옆에서 본 모양 그리기",
    "쌓기나무 15개를 이용하여 오른쪽 그림과 같은 모양을 만들었다. 위, 앞, 옆에서 본 모양을 각각 그려 보아라.",
    iso(H16, { s: 30, tags: true, max: 270 }), H16, ["위", "앞", "옆"],
    { cols: 5, rowsN: 5, cell: 22, pre: p("그림에서 맨 위의 면이 보이는 쌓기나무를 세면 칸마다 다음과 같고 모두 15개입니다(위쪽이 뒷줄). 쌓기나무가 15개이므로 3층 쌓기나무 왼쪽 앞의 가려진 자리는 비어 있습니다. 실제로 그 자리에 쌓기나무가 있으면 그림에서 3층 쌓기나무의 왼쪽 옆면 아래쪽이 가려져야 하는데, 그림에서는 그 면이 바닥 가까이까지 보입니다.") + hTable(H16) });

  // ---- 19번: 3층을 모두 빼내기. 4층 쌓기나무는 받쳐 주던 3층이 없어지므로 아래로 내려온다(2026-12-22 사용자 결정) ----
  const H19 = [[4, 2, 1, 3, 2], [2, 3, 1, 0, 0]];
  const H19a = H19.map(r => r.map(v => (v >= 3 ? v - 1 : v)));
  const arrow19 = `<div style="align-self:center">${svg(40, 30, "화살표", poly([[2, 10], [22, 10], [22, 3], [38, 15], [22, 27], [22, 20], [2, 20]], "fill:#fff;stroke:#222;stroke-width:1.3px"), 40)}</div>`;
  // 「옆」 화살표: 쌓은 모양의 오른쪽 끝 바로 앞에 붙인다(원본 위치)
  const side19 = ({ P }) => {
    const e = P(0.5, 5, 2.5), x = e[0] + 14, y = e[1] + 6, x2 = x + 28, y2 = y + 14;
    return L(x + 8, y + 4, x2, y2, "stroke:#222;stroke-width:3px") + poly([[x, y], [x + 12, y + 0.5], [x + 7, y + 10]], "fill:#222;stroke:none") +
      `<circle cx="${f1(x2 + 12)}" cy="${f1(y2 + 6)}" r="12" style="fill:#9a9a9a;stroke:#555;stroke-width:1px"/>` + T(x2 + 12, y2 + 10.5, "옆", "middle", 12, ' font-weight="700"');
  };
  EE(19, 119, "3층 쌓기나무를 빼낸 모양을 옆에서 본 모양 그리기",
    p("다음과 같은 모양으로 쌓기나무를 쌓았을 때, 3층에 쌓인 쌓기나무를 모두 빼낸 모양의 옆에서 본 모양을 그리세요.") +
    `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px 18px;margin:6px 0">${isoFloat(H19, 2.5, { s: 28, bends: true, extra: side19, padR: 52, max: 270 }).replace("width:100%", "width:270px")}${arrow19}${blankBox("옆", 5, 5, 26)}</div>`,
    ansView(H19a, ["옆"]),
    p("그림에서 칸마다 쌓인 개수를 세면 다음과 같습니다(위쪽이 뒷줄).") + hTable(H19) +
    p("3층에 쌓기나무가 있는 자리는 3개 이상 쌓인 자리로, 4개인 자리 1곳과 3개인 자리 2곳입니다. 이 자리에서 3층 쌓기나무를 1개씩 빼냅니다. 4개가 쌓인 자리에서는 4층에 있던 쌓기나무가 아래로 내려와 3층이 됩니다. 빼내고 난 뒤 칸마다 쌓인 개수는 다음과 같습니다.") + hTable(H19a) +
    solView(H19a, ["옆"]),
    Object.assign({ answerVisual: answerViews(H19a, ["옆"], 5, 5, 26) }, keepSim(19, 119)));

  // ================= 2차 추가(120~123쪽) =================
  const LBL = (t, inner) => `<div style="text-align:center">${inner}<div style="font-size:15px;font-weight:700;margin-top:2px">${t}</div></div>`;
  const LBLT = (t, inner) => `<div style="text-align:left"><div style="font-size:15px;font-weight:700;margin:0 0 -4px 4px">${t}</div>${inner}</div>`;
  const BOX = inner => `<div style="border:1.3px solid #222;border-radius:10px;padding:6px 8px;margin:6px auto;max-width:640px">${inner}</div>`;
  const sumOf = H => H.flat().reduce((a, b) => a + b, 0);
  // 빗금: 쌓기나무의 보이는 세 면에 대각선 빗금
  const hatchCubes = list => ({ P }) => {
    const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const face = q => { let s = ""; for (let k = 1; k < 8; k += 1) { const t = k / 4; const A = t < 1 ? lerp(q[0], q[1], t) : lerp(q[1], q[2], t - 1), B = t < 1 ? lerp(q[0], q[3], t) : lerp(q[3], q[2], t - 1); s += L(A[0], A[1], B[0], B[1], "stroke:#222;stroke-width:1px"); } return s; };
    return list.map(([r, c, z]) => face([P(r, c, z + 1), P(r, c + 1, z + 1), P(r + 1, c + 1, z + 1), P(r + 1, c, z + 1)])
      + face([P(r + 1, c, z + 1), P(r + 1, c + 1, z + 1), P(r + 1, c + 1, z), P(r + 1, c, z)])
      + face([P(r, c + 1, z + 1), P(r + 1, c + 1, z + 1), P(r + 1, c + 1, z), P(r, c + 1, z)])).join("");
  };

  // 쌓기나무 앞면(왼쪽 아래 면) 가운데에 기호 동그라미(띄운 그림이면 g만큼 올림)
  const faceMarks = (list, g) => ({ P, s }) => list.map(([r, c, z, t]) => { const q = P(r + 1, c + 0.5, z + (g || 0) + 0.5); return `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="${f1(s * 0.3)}" style="fill:#fff;stroke:#222;stroke-width:1px"/>` + T(q[0], q[1] + s * 0.12, t, "middle", s * 0.38); }).join("");

  // ---- 21번 ----
  const H21 = [[2, 1], [0, 1], [3, 1]];
  VQ(21, 120, "쌓기나무로 쌓은 모양을 보고 위, 앞, 옆에서 본 모양 그리기",
    "쌓기나무로 쌓은 오른쪽 모양을 보고 위, 앞, 옆에서 본 모양을 각각 그려 보아라.",
    isoFloat(H21, 2, { s: 30, tags: true, max: 240 }), H21, ["위", "앞", "옆"],
    { cols: 5, rowsN: 5, cell: 22, pre: p("그림 아래의 칸이 위에서 본 모양입니다. 칸마다 쌓인 개수는 다음과 같습니다(위쪽이 뒷줄). 아래 칸 그림에서 가운데 줄 왼쪽 칸은 비어 있고, 놓인 다섯 칸 모두 맨 위의 면이 보입니다.") + hTable(H21) });

  // ---- 22번 ----
  const H22 = [[0, 1, 1], [1, 1, 1], [0, 3, 1], [0, 1, 0]];
  const H22a = [[0, 1, 1], [1, 1, 1], [0, 3, 0]];
  VQ(22, 120, "빗금 친 쌓기나무 2개를 뺀 후 위, 앞, 옆에서 본 모양 그리기",
    "쌓기나무 10개로 쌓은 모양에 빗금 친 쌓기나무 2개를 뺀 후 위, 앞, 옆에서 본 모양을 각각 그려라.",
    iso(H22, { s: 30, tags: true, max: 270, extra: hatchCubes([[3, 1, 0], [2, 2, 0]]) }), H22a, ["위", "앞", "옆"],
    { cols: 5, rowsN: 5, cell: 22,
      pre: p("그림에서 보이는 쌓기나무는 9개입니다. 쌓기나무가 10개이므로 1개가 가려져 있습니다. 3층으로 쌓은 쌓기나무의 바로 뒤 왼쪽 자리는 높이 1개짜리 쌓기나무만 가려지는 곳이므로 그 자리에 1개가 있습니다.")
        + p("빗금 친 2개(3층 쌓기나무의 왼쪽 앞, 오른쪽 앞에 있는 1층 쌓기나무)를 빼면 칸마다 쌓인 개수는 다음과 같습니다(위쪽이 뒷줄).") + hTable(H22a),
      extra: { similarOf: "6-2-u3-practice-2" } });

  // ---- 23번 ----
  const H23 = [[2, 2, 1], [1, 2, 0], [0, 1, 0]];
  const H23b = [[2, 2, 1], [1, 2, 3], [0, 1, 0]];
  const mark23 = ({ P }) => {
    const q = [P(1, 2, 0), P(1, 3, 0), P(2, 3, 0), P(2, 2, 0)];
    const c = [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2];
    return poly(q, "fill:none;stroke:#222;stroke-width:1px") + `<circle cx="${f1(q[3][0])}" cy="${f1(q[3][1] + 17)}" r="11" style="fill:#fff;stroke:#222;stroke-width:1.2px"/>` + T(q[3][0], q[3][1] + 22, "㉠", "middle", 14) + L(q[3][0], q[3][1] + 6, c[0] + 0.5 * (q[3][0] - c[0]), c[1] + 0.5 * (q[3][1] - c[1]) + 4, "stroke:#222;stroke-width:1.2px");
  };
  EE(23, 120, "㉠ 자리에 쌓기나무를 더 쌓았을 때 앞에서 본 모양 그리기",
    p("쌓기나무 9개로 만든 모양이다. ㉠의 자리에 쌓기나무를 3개 더 쌓았을 때 앞에서 본 모양을 그려라.") + wrapRow([iso(H23, { s: 30, tags: true, max: 270, extra: mark23 }), blankBox("앞", 5, 5, 24)]),
    `앞: ${textFront(H23b)} 높이 (정답 그림 참고)`,
    p("그림에서 칸마다 쌓인 개수를 세면 다음과 같고 모두 9개이므로 가려진 쌓기나무는 없습니다(위쪽이 뒷줄). ㉠은 오른쪽 줄 가운데의 빈 자리입니다.") + hTable(H23)
      + p("㉠ 자리에 3개를 쌓으면 그 자리의 높이가 3개가 됩니다.") + hTable(H23b) + solView(H23b, ["앞"]),
    { answerVisual: answerViews(H23b, ["앞"], 5, 5, 24) });

  // ---- 25번 ----
  const H25 = [[1, 2, 0, 0], [0, 2, 0, 0], [0, 2, 0, 0], [0, 2, 3, 0]];
  EE(25, 120, "위와 앞에서 본 모양을 보고 오른쪽 옆에서 본 모양 그리기",
    p("쌓기나무 12개로 쌓은 모양을 위와 앞에서 본 모양이다. 이 모양을 오른쪽 옆에서 본 모양을 빈 곳에 그려라.") +
    wrapRow([tagged("위", gridFill(viewTop(H25), 4, 4, 0, 0, 26, "위에서 본 모양")), tagged("앞", gridFill(viewFront(H25), 4, 4, 4 - viewFront(H25).length, 0, 26, "앞에서 본 모양")), blankBox("옆", 4, 4, 26)]),
    `옆: ${textSide(H25)} 높이 (정답 그림 참고)`,
    p("앞에서 본 모양은 왼쪽 줄부터 1칸, 2칸, 3칸 높이이고 오른쪽 끝 줄에는 쌓기나무가 없습니다.") +
    p("위에서 본 모양에서 맨 왼쪽 줄에는 쌓기나무가 놓인 칸이 1칸뿐이므로 그 칸에는 1개가 쌓여 있습니다. 셋째 줄에도 놓인 칸이 1칸뿐이므로 그 칸에는 3개가 쌓여 있습니다.") +
    p("둘째 줄에는 놓인 칸이 4칸이고, 이 줄에서 가장 높은 쌓기나무가 2개입니다. 쌓기나무가 모두 12개이므로 둘째 줄에는 12 - 1 - 3 = 8(개)가 쌓여 있습니다. 4칸에 8개가 쌓이고 한 칸에는 2개를 넘지 않으므로 4칸 모두 2개씩 쌓여 있습니다.") + hTable(H25) +
    p(`이 모양을 오른쪽 옆에서 보면 왼쪽(앞쪽)부터 ${viewSideHeights(H25).join("개, ")}개가 보이므로 ${viewSideHeights(H25).join("칸, ")}칸 높이로 그립니다.`),
    { answerVisual: tagged("옆", gridFill(viewSide(H25), 4, 4, 4 - viewSide(H25).length, 0, 26, "옆에서 본 모양")) });

  // ---- 26번 ----
  const H26 = [[3, 2, 1, 1], [3, 2, 1, 0], [2, 1, 0, 0], [1, 0, 0, 0]];
  EE(26, 120, "앞과 옆에서 본 모양이 변하지 않게 빼낼 수 있는 쌓기나무 찾기",
    p("오른쪽 모양에서 쌓기나무 한 개를 빼내어도 앞과 옆에서 본 모양이 모두 변하지 않게 하려고 한다. 어느 쌓기나무를 빼내야 하는지 찾아 기호를 써라.") +
    isoFloat(H26, 2, { s: 28, tags: "앞옆", max: 330, extra: faceMarks([[1, 0, 2, "㉠"], [2, 0, 1, "㉡"], [1, 1, 1, "㉢"], [0, 3, 0, "㉣"]], 2) }),
    "㉢",
    p("그림 아래의 칸이 위에서 본 모양이고, 칸마다 쌓인 개수는 다음과 같습니다(위쪽이 뒷줄).") + hTable(H26) +
    p(`앞에서 본 모양은 왼쪽 줄부터 ${colMax(H26).join("개, ")}개이고, 옆에서 본 모양은 앞쪽 줄부터 ${viewSideHeights(H26).join("개, ")}개입니다.`) +
    p("㉠을 빼면 맨 왼쪽 세로줄에서 가장 높은 쌓기나무가 3개짜리 하나만 남아 앞은 그대로이지만, ㉠이 있는 가로줄(뒤에서 둘째 줄)의 가장 높은 쌓기나무가 3개에서 2개로 줄어 옆에서 본 모양이 달라집니다.") +
    p("㉡을 빼면 ㉡이 있는 가로줄(뒤에서 셋째 줄)에서 가장 높은 쌓기나무가 2개에서 1개로 줄어 옆에서 본 모양이 달라집니다.") +
    p("㉣은 맨 오른쪽 세로줄의 하나뿐인 쌓기나무여서 빼면 앞에서 본 모양이 달라집니다.") +
    p("㉢을 빼면 그 자리는 2개에서 1개가 되지만, 같은 세로줄의 맨 뒤 칸에 2개가 있고 같은 가로줄의 맨 왼쪽 칸에 3개가 있어 앞과 옆에서 본 모양이 모두 변하지 않습니다. 따라서 빼내야 하는 쌓기나무는 ㉢입니다."));

  // ---- 27번 ----
  const H27 = [[0, 0, 0, 0, 0], [0, 0, 0, 1, 0], [0, 3, 2, 1, 0], [0, 0, 0, 1, 0], [0, 0, 0, 0, 0]];
  EE(27, 120, "위와 앞에서 본 모양을 보고 옆에서 본 모양 그리기",
    p("쌓기나무 8개로 쌓은 모양을 위와 앞에서 본 그림이다. 옆에서 본 모양을 그려라.") +
    wrapRow([tagged("위", gridFill(viewTop(H27), 5, 5, 0, 0, 24, "위에서 본 모양")), tagged("앞", gridFill(viewFront(H27), 5, 5, 1, 0, 24, "앞에서 본 모양")), blankBox("옆", 5, 5, 24)]),
    "옆: 왼쪽에서 둘째 칸부터 1칸, 3칸, 1칸 높이 (정답 그림 참고)",
    p("앞에서 본 모양에서 쌓기나무가 있는 세로줄은 왼쪽 줄부터 차례로 3칸, 2칸, 1칸 높이입니다.") +
    p("위에서 본 모양에서 첫째 줄과 둘째 줄에는 쌓기나무가 놓인 칸이 1칸씩이므로 각각 3개, 2개가 쌓여 있습니다. 셋째 줄에는 놓인 칸이 3칸이고 가장 높은 곳이 1개이므로 3칸 모두 1개씩입니다. 모두 3 + 2 + 3 = 8(개)로 문제와 맞습니다.") +
    p("오른쪽 옆에서 보면 가로줄마다 가장 높은 쌓기나무가 보입니다. 앞쪽 줄부터 1개, 3개, 1개이므로 가운데 칸이 3칸 높이이고 양쪽이 1칸 높이가 되도록 그립니다."),
    { answerVisual: tagged("옆", gridFill(viewSide(H27), 5, 5, 1, 0, 24, "옆에서 본 모양")) });

  // ---- 28번 ----
  const H28 = { 가: [[3, 2, 1], [2, 0, 0]], 나: [[0, 0, 1], [3, 2, 1], [2, 0, 0]], 다: [[2, 2], [3, 2], [2, 0]] };
  const n28 = Object.keys(H28).map(k => [k, sumOf(H28[k])]);
  const mx28 = Math.max(...n28.map(v => v[1])), mn28 = Math.min(...n28.map(v => v[1]));
  EE(28, 121, "쌓기나무 모양 세 개에서 가장 많은 것과 가장 적은 것의 개수 차",
    p("쌓기나무의 개수가 가장 많은 것과 가장 적은 것의 차는 몇 개인가?") +
    BOX(wrapRow(Object.keys(H28).map(k => LBLT(k, isoFloat(H28[k], 2, { s: 24, max: 170 }))))),
    `${mx28 - mn28}개`,
    p("그림 아래의 칸은 위에서 본 모양이고, 칸마다 쌓인 개수를 세면 다음과 같습니다(위쪽이 뒷줄). 칸마다 맨 위의 면이 보이므로 가려진 쌓기나무는 없습니다.") +
    wrapRow(Object.keys(H28).map(k => LBLT(k, numView(H28[k], { cell: 24, label: k + "의 칸마다 쌓인 개수" })))) +
    p(n28.map(([k, v]) => `${k}: ${H28[k].flat().filter(x => x).join(" + ")} = ${v}(개)`).join(", ") + "입니다.") +
    p(`가장 많은 것은 ${mx28}개, 가장 적은 것은 ${mn28}개이므로 차는 ${mx28} - ${mn28} = ${mx28 - mn28}(개)입니다.`));

  // ---- 31번 ----
  const H31 = [[4, 2, 3], [0, 1, 0], [3, 1, 0]];
  EE(31, 121, "쌓기나무 18개로 모양을 만들고 남은 개수 구하기",
    p("현주는 쌓기나무 18개로 오른쪽 모양을 만들었다. 사용하고 남은 쌓기나무는 몇 개인가?") + isoFloat(H31, 2, { s: 26, max: 230 }),
    `${18 - sumOf(H31)}개`,
    p("그림 아래의 칸이 위에서 본 모양이고, 쌓기나무가 놓인 칸은 6칸입니다. 칸마다 맨 위의 면이 보이므로 쌓인 개수를 세면 다음과 같습니다(위쪽이 뒷줄).") + hTable(H31) +
    p(`사용한 쌓기나무는 ${H31.flat().filter(x => x).join(" + ")} = ${sumOf(H31)}(개)이므로 남은 쌓기나무는 18 - ${sumOf(H31)} = ${18 - sumOf(H31)}(개)입니다.`));

  // ---- 35번 ----
  const H35 = [[0, 0, 0, 0], [0, 1, 3, 2], [0, 1, 2, 0], [0, 0, 0, 0]];
  const starGrid = (rows, sr, sc, cell, label) => grid(rows, { cols: 4, rowsN: 4, cell, label }).replace("</svg>", T(3 + sc * cell + cell / 2, 3 + sr * cell + cell / 2 + cell * 0.22, "★", "middle", Math.round(cell * 0.62)) + "</svg>");
  EE(35, 121, "위, 앞, 오른쪽 옆에서 본 그림에서 ★표한 자리의 쌓기나무 수 구하기",
    p("쌓기나무를 위, 앞, 오른쪽 옆에서 본 그림이다. ★표한 자리에 쌓인 쌓기나무는 몇 개인가?") +
    wrapRow([tagged("위", starGrid(viewTop(H35), 1, 2, 28, "위에서 본 모양")), tagged("앞", grid(rowsFromHeights(colMax(H35), 4), { cols: 4, rowsN: 4, cell: 28, label: "앞에서 본 모양" })), tagged("옆", grid(rowsFromHeights([2, 3, 0, 0], 4), { cols: 4, rowsN: 4, cell: 28, label: "오른쪽 옆에서 본 모양" }))]),
    `${H35[1][2]}개`,
    p("앞에서 본 모양에서 쌓기나무가 있는 세로줄은 왼쪽부터 1개, 3개, 2개 높이입니다.") +
    p("위에서 본 모양에서 왼쪽 세로줄은 놓인 칸이 2칸이고 가장 높은 곳이 1개이므로 두 칸 모두 1개씩입니다. 오른쪽 세로줄은 놓인 칸이 1칸뿐이므로 그 칸에 2개가 쌓여 있습니다.") +
    p("오른쪽 옆에서 본 모양은 앞쪽 가로줄이 2개, 뒤쪽 가로줄이 3개 높이입니다. 앞쪽 가로줄은 왼쪽 칸이 1개이므로 가운데 칸이 2개입니다. 뒤쪽 가로줄은 1개, ★, 2개가 있고 가장 높은 곳이 3개여야 하므로 ★ 자리에는 3개가 쌓여 있습니다. 이때 가운데 세로줄의 가장 높은 곳도 3개가 되어 앞에서 본 모양과 맞습니다.") + hTable(H35) +
    p(`따라서 ★표한 자리에 쌓인 쌓기나무는 ${H35[1][2]}개입니다.`));

  // ---- 36번: 심화 확인학습 22번과 같은 문제(같은 모양·같은 개수) ----
  OUT[KEY(36, 122)] = { unit: 3, pdfPage: 122, printedPage: 128, label: "확인학습 36", section: "practice", group: "확인학습", name: "쌓기나무를 더 쌓아 가장 작은 정육면체 만들기", copyOf: "6-2-u3-practice-22" };

  // ---- 37번 ----
  const H37 = [[3, 3, 2, 0], [4, 3, 2, 1], [2, 2, 2, 0], [0, 1, 0, 0]];
  const e37 = Math.max(H37.length, H37[0].length, ...H37.flat());
  EE(37, 122, "쌓기나무를 더 쌓아 가장 작은 정육면체 만들기",
    p("오른쪽 그림과 같은 모양에 쌓기나무를 더 쌓아서 가장 작은 정육면체를 만들려고 한다. 더 필요한 쌓기나무는 몇 개인가?") + isoFloat(H37, 2, { s: 24, max: 240 }),
    `${e37 ** 3 - sumOf(H37)}개`,
    p("그림 아래의 칸이 위에서 본 모양이고 쌓기나무가 놓인 칸은 11칸입니다. 칸마다 쌓인 개수는 다음과 같습니다(위쪽이 뒷줄).") + hTable(H37) +
    p(`쌓은 쌓기나무는 ${sumOf(H37)}개입니다. 위에서 본 모양이 가로 ${H37[0].length}칸, 세로 ${H37.length}칸에 걸쳐 있고 가장 높은 곳이 ${Math.max(...H37.flat())}개이므로 가장 작은 정육면체는 한 모서리에 쌓기나무가 ${e37}개씩인 ${e37} × ${e37} × ${e37} = ${e37 ** 3}(개)짜리입니다.`) +
    p(`더 필요한 쌓기나무는 ${e37 ** 3} - ${sumOf(H37)} = ${e37 ** 3 - sumOf(H37)}(개)입니다.`),
    { similarOf: "6-2-u3-practice-22" });

  // ---- 38번 ----
  const plus38 = n => Array.from({ length: 2 * n - 1 }, (_, r) => Array.from({ length: 2 * n - 1 }, (_, c) => (r === n - 1 || c === n - 1 ? n - Math.abs(r - n + 1) - Math.abs(c - n + 1) : 0)));
  const cnt38 = n => sumOf(plus38(n));
  const lay38 = k => 4 * k - 3;
  EE(38, 122, "규칙에 따라 쌓은 쌓기나무의 여덟째 모양에 필요한 개수",
    p("다음과 같은 규칙으로 쌓기나무를 쌓으려고 한다. 여덟째 번 모양을 쌓는 데 필요한 쌓기나무는 모두 몇 개인가?") +
    `<div style="display:flex;justify-content:center;align-items:flex-end;gap:6px 22px;margin:6px 0">${[1, 2, 3].map((n, i) => LBL(["첫째", "둘째", "셋째"][i], iso(plus38(n), { s: 17, max: 150 }))).join("")}<div style="align-self:center;font-size:20px">…</div></div>`,
    `${cnt38(8)}개`,
    p(`첫째는 ${cnt38(1)}개, 둘째는 ${cnt38(2)}개, 셋째는 ${cnt38(3)}개입니다. 각 모양은 위에서부터 1개, 5개, 9개, …처럼 십자 모양으로 4개씩 늘어나는 층을 차례로 쌓은 것입니다.`) +
    p(`여덟째 모양은 8층이고 층마다 ${[1, 2, 3, 4, 5, 6, 7, 8].map(lay38).join("개, ")}개이므로 모두 ${[1, 2, 3, 4, 5, 6, 7, 8].map(lay38).join(" + ")} = ${cnt38(8)}(개)입니다.`),
    { similarOf: "6-2s-u3-t13" });

  // ---- 40번 ----
  const H40 = [[2, 3, 0], [3, 2, 1], [2, 1, 1]];
  const star40 = ({ P }) => { const q = P(0.5, 0.5, 0); return T(q[0], q[1] + 5, "★", "middle", 14); };
  EE(40, 122, "쌓기나무 15개로 쌓은 모양에서 ★표한 자리의 개수 구하기",
    p("오른쪽 모양은 쌓기나무 15개로 쌓은 것이다. ★표한 자리에 쌓인 쌓기나무는 몇 개인가?") + isoFloat(H40, 3.2, { s: 26, max: 220, extra: star40 }),
    `${H40[0][0]}개`,
    p("그림 아래의 칸이 위에서 본 모양이고 ★표한 자리는 맨 뒤 왼쪽 칸입니다. 이 자리는 앞의 쌓기나무에 가려 보이지 않습니다.") +
    p(`나머지 칸에 쌓인 쌓기나무를 세면 ${H40.flat().filter((v, i) => v && i !== 0).join(" + ")} = ${15 - H40[0][0]}(개)입니다.`) +
    p(`전체가 15개이므로 ★표한 자리에는 15 - ${15 - H40[0][0]} = ${H40[0][0]}(개)가 쌓여 있습니다.`) + hTable(H40));

  // ---- 42번 ----
  const H42 = { 가: [[3, 3, 3], [0, 1, 0], [3, 2, 1]], 나: [[0, 3, 2], [3, 2, 1], [2, 1, 0]] };
  const f2 = H => H.flat().filter(v => v >= 2).length;
  EE(42, 122, "가와 나의 2층에 있는 쌓기나무 개수의 합",
    p("가와 나의 2층에 있는 쌓기나무 개수의 합을 구하여라.") +
    wrapRow(["가", "나"].map(k => LBL(k, isoFloat(H42[k], 2, { s: 26, max: 200 })))),
    `${f2(H42.가) + f2(H42.나)}개`,
    p("그림 아래의 칸이 위에서 본 모양입니다. 칸마다 맨 위의 면이 보이므로 쌓인 개수를 세면 다음과 같습니다(위쪽이 뒷줄).") +
    wrapRow(["가", "나"].map(k => LBLT(k, numView(H42[k], { cell: 24, label: k + "의 칸마다 쌓인 개수" })))) +
    p("2층에 있는 쌓기나무는 2개 이상 쌓인 자리마다 1개씩입니다.") +
    p(`가는 2개 이상 쌓인 자리가 ${f2(H42.가)}곳, 나는 ${f2(H42.나)}곳이므로 합은 ${f2(H42.가)} + ${f2(H42.나)} = ${f2(H42.가) + f2(H42.나)}(개)입니다.`),
    { similarOf: "6-2s-u3-t14" });

  // ---- 46번 ----
  const H46 = [[4, 3, 2], [4, 2, 1], [2, 1, 0], [1, 0, 0]];
  const cube46 = [[4, 4, 4, 4], [4, 4, 4, 4], [4, 4, 4, 4], [4, 4, 4, 4]];
  const arrow46 = `<div style="align-self:center">${svg(36, 20, "화살표", L(2, 10, 28, 10, "stroke:#222;stroke-width:2.4px") + poly([[34, 10], [24, 3], [24, 17]], "fill:#222"), 36)}</div>`;
  EE(46, 123, "정육면체 모양에서 빼낸 쌓기나무의 개수 구하기",
    p("왼쪽 그림과 같은 정육면체 모양에서 쌓기나무 몇 개를 빼내었더니 오른쪽과 같은 모양이 되었다. 빼낸 쌓기나무는 몇 개인가?") +
    wrapRow([iso(cube46, { s: 20, max: 190 }), arrow46, isoFloat(H46, 2, { s: 20, max: 210 })]),
    `${64 - sumOf(H46)}개`,
    p("처음 정육면체는 한 모서리에 쌓기나무가 4개씩이므로 4 × 4 × 4 = 64(개)입니다.") +
    p("오른쪽 그림 아래의 칸이 남은 모양을 위에서 본 모양이고 놓인 칸은 9칸입니다. 칸마다 맨 위의 면이 보이므로 쌓인 개수를 세면 다음과 같습니다(위쪽이 뒷줄).") + hTable(H46) +
    p(`남은 쌓기나무는 ${H46.flat().filter(v => v).join(" + ")} = ${sumOf(H46)}(개)이므로 빼낸 쌓기나무는 64 - ${sumOf(H46)} = ${64 - sumOf(H46)}(개)입니다.`),
    { similarOf: "6-2s-u3-t20" });

  // ---- 50번: 앞면이 3칸×3칸인 세 모양(㉠ 벽 모서리에 붙임, ㉡ 그냥 놓음, ㉢ 같은 크기의 받침 위에 놓음) ----
  const slab50 = (x0, y0, c, d) => {
    const dx = d, dy = -d; let b = "";
    b += poly([[x0, y0], [x0 + 3 * c, y0], [x0 + 3 * c + dx, y0 + dy], [x0 + dx, y0 + dy]], "fill:#d4d4d4;stroke:#222;stroke-width:1.2px");
    for (let k = 1; k < 3; k += 1) b += L(x0 + k * c, y0, x0 + k * c + dx, y0 + dy, "stroke:#222;stroke-width:1px");
    b += poly([[x0 + 3 * c, y0], [x0 + 3 * c + dx, y0 + dy], [x0 + 3 * c + dx, y0 + 3 * c + dy], [x0 + 3 * c, y0 + 3 * c]], "fill:#3c3c3c;stroke:#222;stroke-width:1.2px");
    for (let k = 1; k < 3; k += 1) b += L(x0 + 3 * c, y0 + k * c, x0 + 3 * c + dx, y0 + k * c + dy, "stroke:#111;stroke-width:1px");
    for (let i = 0; i < 3; i += 1) for (let j = 0; j < 3; j += 1) b += `<rect x="${f1(x0 + j * c)}" y="${f1(y0 + i * c)}" width="${f1(c)}" height="${f1(c)}" style="fill:#6c6c6c;stroke:#222;stroke-width:1.2px"/>`;
    return b;
  };
  const fig50 = (() => {
    const c = 22, d = 10, lab = (x, t) => `<circle cx="${x}" cy="14" r="10" style="fill:#fff;stroke:#222;stroke-width:1.2px"/>` + T(x, 19, t, "middle", 13);
    let b = "";
    // ㉠: 왼쪽 벽·바닥(회색)과 벽 모서리 선
    let x0 = 30, y0 = 50;
    b += lab(18, "㉠");
    b += poly([[x0 + d, y0 - d - 22], [x0 + d, y0 + 3 * c - d], [x0 - d, y0 + 3 * c + d], [x0 - d, y0 - 22 + d]], "fill:#d9d9d9;stroke:none");
    b += poly([[x0 + d, y0 + 3 * c - d], [x0 + 3 * c + d + 24, y0 + 3 * c - d], [x0 + 3 * c - d + 24, y0 + 3 * c + d], [x0 - d, y0 + 3 * c + d]], "fill:#d9d9d9;stroke:none");
    b += L(x0 + d, y0 - d, x0 + d, y0 - d - 22, "stroke:#222;stroke-width:1.4px") + L(x0 + 3 * c + d, y0 + 3 * c - d, x0 + 3 * c + d + 24, y0 + 3 * c - d, "stroke:#222;stroke-width:1.4px");
    b += L(x0 - d, y0 + 3 * c + d, x0 + d, y0 + 3 * c - d, "stroke:#222;stroke-width:1.4px");
    b += slab50(x0, y0, c, d);
    // ㉡: 그냥 놓인 모양
    x0 = 170; b += lab(160, "㉡") + slab50(x0, y0, c, d);
    // ㉢: 같은 크기의 받침 위에 놓인 모양(받침 기둥은 점선, 받침 판은 빗금)
    x0 = 300; b += lab(290, "㉢");
    const yb = y0 + 3 * c, yp = yb + c, ds = "stroke:#222;stroke-width:1.3px;stroke-dasharray:4 3";
    b += L(x0 + d, yb - d, x0 + d, yp - d, ds) + L(x0 + 3 * c + d, yb - d, x0 + 3 * c + d, yp - d, ds);
    b += poly([[x0, yp], [x0 + 3 * c, yp], [x0 + 3 * c + d, yp - d], [x0 + d, yp - d]], "fill:#fff;stroke:#222;stroke-width:1.6px");
    for (let k = 1; k < 3; k += 1) b += L(x0 + k * c + 2, yp - 1, x0 + k * c + d - 2, yp - d + 1, "stroke:#222;stroke-width:2.4px");
    b += L(x0, yp, x0 + 3 * c, yp, "stroke:#222;stroke-width:2.4px");
    b += L(x0, yb, x0, yp, ds) + L(x0 + 3 * c, yb, x0 + 3 * c, yp, ds);
    b += slab50(x0, y0, c, d);
    return svg(400, 150, "앞면이 3칸×3칸인 쌓기나무 모양 ㉠, ㉡, ㉢", b, 420);
  })();
  EE(50, 123, "보이는 쌓기나무 수와 실제 수가 다를 수 있는 모양 찾기",
    p("보이는 쌓기나무의 수와 실제 쌓기나무의 수가 다를 수 있는 것을 찾아 기호를 써라.") + fig50,
    "㉡",
    p("세 모양 모두 앞에서 보면 3칸 × 3칸이고, 위에 보이는 면이 한 줄이므로 맨 위층은 한 줄뿐입니다. 맨 위층 뒤쪽이 비어 있으면 그 아래층의 뒤쪽에 쌓은 쌓기나무는 앞의 쌓기나무에 가려 보이지 않을 수 있습니다.") +
    p("㉠은 모양의 뒤쪽과 왼쪽이 벽에 붙어 있어 뒤쪽에 쌓기나무를 놓을 자리가 없습니다. 따라서 보이는 9개가 전부입니다.") +
    p("㉢은 모양과 같은 크기의 받침 위에 올려져 있어 뒤쪽에 쌓기나무를 놓을 자리가 없습니다. 따라서 보이는 9개가 전부입니다.") +
    p("㉡은 바닥에 그냥 놓여 있어 1층이나 2층의 뒤쪽에 쌓기나무가 더 있어도 앞의 쌓기나무에 가려 보이지 않습니다. 따라서 보이는 쌓기나무의 수와 실제 쌓기나무의 수가 다를 수 있는 것은 ㉡입니다."));

  Object.assign(R, OUT);
})();
