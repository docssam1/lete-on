// 2026-12-21: 일품 6-2 · 3단원 공간과 입체 확인학습 — PDF 117~131쪽(인쇄 123~137쪽) 확인학습 1~109번.
// 틀은 source-6-2-ilpum.js 가 만든다(이 파일이 먼저 실행되어 window.HSE_ILPUM62 에 항목을 넣는다).
// 키: 6-2i-u3-p{교재 PDF 쪽}-practice-{번호}. 인쇄 쪽 = PDF 쪽 + 6.
// 출판사 답지가 없어 정답은 직접 풀고, 쌓기나무 높이표(위에서 본 칸마다 쌓인 개수)에서 프로그램으로 다시 계산해 두 번 확인했다.
// copyOf 는 실력·심화 6-2 의 같은 문제, similarOf 는 비슷한 문제 유형이다.
(() => {
  "use strict";
  const R = window.HSE_ILPUM62 = window.HSE_ILPUM62 || {};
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

  const PROMPTS = {"1": "다음은 쌓기나무 10개로 만든 모양이다. 위에서 본 모양을 그려 보아라.", "2": "위에서 본 모양의 각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 앞과 옆에서 본 모양을 각각 그리세요.", "3": "오른쪽 그림은 쌓기나무 12개로 만든 모양이다. 앞과 옆에서 본 모양을 각각 그려 보아라.", "4": "위, 앞, 옆에서 본 모양이 각각 다음과 같을 때 쌓기나무의 모양을 그려 보아라.", "5": "오른쪽 그림은 쌓기나무 10개로 만든 모양이다. ①, ②, ③ 위에 쌓기나무를 각각 1개씩 더 쌓았을 때 옆에서 본 모양을 그려 보아라.", "6": "쌓기나무 12개로 만든 모양을 위, 옆에서 본 모양이다. 앞에서 본 모양을 그려 보아라.", "7": "보기는 위에서 본 모양이 오른쪽 그림과 같도록 쌓기나무로 쌓은 모양을 앞에서 본 것이다. 위에서 본 모양 위의 ①번의 자리에 알맞은 수를 구하세요.", "8": "오른쪽 모양은 쌓기나무로 만든 모양이다. 앞과 옆에서 본 모양을 각각 그려 보아라.", "9": "오른쪽 그림은 쌓기나무 15개로 만든 모양이다. ①, ②, ③ 3개의 쌓기나무를 빼냈을 때, 위와 옆에서 본 모양을 각각 그리세요.", "10": "쌓기나무 40개를 오른쪽 그림과 같이 쌓았다. 이 도형을 앞, 옆에서 본 모양을 그려 보아라.", "11": "다음 쌓기나무를 쌓아 만든 모양을 보고 위, 앞, 옆에서 본 모양을 각각 그리세요.", "12": "오른쪽 그림에서 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 위, 앞, 옆에서 본 모양을 그리세요.", "13": "다음 그림에서 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 앞, 옆에서 본 모양을 각각 그리세요.", "14": "다음 쌓기나무 12개로 쌓은 모양을 보고 위, 앞, 옆에서 본 모양을 각각 그리세요.", "15": "오른쪽 그림은 쌓기나무 12개로 쌓은 모양이다. 색칠한 쌓기나무 3개를 빼내었을 때 위, 앞, 옆에서 본 모양을 각각 그리세요.", "16": "쌓기나무 15개를 이용하여 오른쪽 그림과 같은 모양을 만들었다. 위, 앞, 옆에서 본 모양을 각각 그려 보아라.", "17": "각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 앞과 옆에서 본 모양을 각각 그리세요.", "18": "안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 오른쪽 모양은 ㉠, ㉡, ㉢, ㉣ 중 어느 방향에서 본 모양인가?", "19": "다음과 같은 모양으로 쌓기나무를 쌓았을 때, 3층에 쌓인 쌓기나무를 모두 빼낸 모양의 옆에서 본 모양을 그리세요.", "20": "안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 색칠한 자리마다 쌓기나무를 2개씩 빼내었을 때 앞, 옆에서 본 모양을 각각 그리세요.", "21": "쌓기나무로 쌓은 오른쪽 모양을 보고 위, 앞, 옆에서 본 모양을 각각 그려 보아라.", "22": "쌓기나무 10개로 쌓은 모양에 빗금 친 쌓기나무 2개를 뺀 후 위, 앞, 옆에서 본 모양을 각각 그리세요.", "23": "쌓기나무 9개로 만든 모양이다. ㉠의 자리에 쌓기나무를 3개 더 쌓았을 때 앞에서 본 모양을 그리세요.", "24": "안의 수는 그곳에 쌓아 올릴 쌓기나무의 개수이다. 완성된 모양의 앞, 옆에서 본 모양을 각각 그리세요.", "25": "쌓기나무 12개로 쌓은 모양을 위와 앞에서 본 모양이다. 이 모양을 오른쪽 옆에서 본 모양을 빈 곳에 그리세요.", "26": "오른쪽 모양에서 쌓기나무 한 개를 빼내어도 앞과 옆에서 본 모양이 모두 변하지 않게 하려고 한다. 어느 쌓기나무를 빼내야 하는지 찾아 기호를 쓰세요.", "27": "쌓기나무 8개로 쌓은 모양을 위와 앞에서 본 그림이다. 옆에서 본 모양을 그리세요.", "28": "쌓기나무의 개수가 가장 많은 것과 가장 적은 것의 차는 몇 개인가?", "29": "오른쪽 그림에서 안의 숫자는 그 곳에 쌓아 올릴 쌓기나무의 개수이다. 완성된 모양을 옆에서 볼 때 보이지 않는 쌓기나무의 개수를 구하세요.", "30": "쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 모양이다. 이 모양을 만드는 데 사용된 쌓기나무는 모두 몇 개인가?", "31": "현주는 쌓기나무 18개로 오른쪽 모양을 만들었다. 사용하고 남은 쌓기나무는 몇 개인가?", "32": "위, 앞, 옆에서 본 모양이 각각 다음과 같은 모양이 되도록 만들 때 필요한 쌓기나무의 개수를 구하세요.", "33": "다음은 쌓기나무 15개로 쌓은 모양을 위, 앞, 옆에서 본 모양을 그린 것이다. 쌓은 모양을 앞에서 볼 때, 보이지 않는 쌓기나무는 몇 개인가?", "34": "다음은 쌓기나무를 쌓아 올린 모양을 위, 앞, 옆에서 본 그림이다. 쌓기나무는 모두 몇 개를 사용하였는가?", "35": "쌓기나무를 위, 앞, 오른쪽 옆에서 본 그림이다. ★표한 자리에 쌓인 쌓기나무는 몇 개인가?", "36": "오른쪽 쌓기나무 모양에 쌓기나무를 더 쌓아서 정육면체 모양을 만들려고 한다. 가장 작은 정육면체 모양을 만들 때 더 필요한 쌓기나무는 몇 개인가?", "37": "오른쪽 그림과 같은 모양에 쌓기나무를 더 쌓아서 가장 작은 정육면체를 만들려고 한다. 더 필요한 쌓기나무는 몇 개인가?", "38": "다음과 같은 규칙으로 쌓기나무를 쌓으려고 한다. 여덟째 번 모양을 쌓는 데 필요한 쌓기나무는 모두 몇 개인가?", "39": "오른쪽 그림에서 각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 앞, 옆에서 보았을 때 보이는 쌓기나무는 각각 몇 개인지 구하세요.", "40": "오른쪽 모양은 쌓기나무 15개로 쌓은 것이다. ★표한 자리에 쌓인 쌓기나무는 몇 개인가?", "41": "다음 그림에서 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 가의 3층과 나의 3층에 쌓인 쌓기나무 수의 차는 몇 개인지 구하세요.", "42": "가와 나의 2층에 있는 쌓기나무 개수의 합을 구하세요.", "43": "다음 그림에서 안의 수는 쌓아 올린 쌓기나무의 개수이다. 가와 나의 2층에 있는 쌓기나무 개수의 합은 몇 개인가?", "44": "다음 그림에서 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 전체 쌓기나무의 수에서 1층과 2층에 쌓인 쌓기나무의 수를 빼면 몇 개 남는가?", "45": "오른쪽과 같은 규칙으로 1층부터 6층까지 쌓기나무를 쌓았다. 사용한 쌓기나무는 모두 몇 개인가?", "46": "왼쪽 그림과 같은 정육면체 모양에서 쌓기나무 몇 개를 빼내었더니 오른쪽과 같은 모양이 되었다. 빼낸 쌓기나무는 몇 개인가?", "47": "각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 전체 모양을 앞에서 봤을 때 보이는 쌓기나무는 몇 개인가?", "48": "쌓기나무로 쌓은 모양을 위, 앞, 오른쪽 옆에서 본 모양이 모두 오른쪽과 같을 때, 쌓은 쌓기나무는 모두 몇 개인가?", "49": "위와 오른쪽 옆에서 본 모양이 다음과 같을 때 쌓기나무는 가장 많게 몇 개, 가장 적게 몇 개가 필요한가?", "50": "보이는 쌓기나무의 수와 실제 쌓기나무의 수가 다를 수 있는 것을 찾아 기호를 쓰세요.", "51": "위, 앞, 옆에서 본 모양이 다음과 같은 쌓기나무 모양을 만들려고 한다. 쌓기나무를 최대로 사용할 때 필요한 쌓기나무는 몇 개인가?", "52": "쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 그림이다. 쌓기나무는 최소 몇 개이고, 최대 몇 개가 사용되었는가?", "53": "쌓기나무 7개를 쌓아서 다음 조건을 모두 만족하는 모양을 만들려고 합니다. 조건에 맞게 쌓을 수 있는 모양은 몇 가지인가?", "54": "위, 앞, 옆에서 본 모양이 다음과 같이 되도록 쌓을 때, 필요한 쌓기나무는 최대 몇 개인가?", "55": "오른쪽과 같이 쌓을 때 필요한 쌓기나무는 적어도 몇 개인가?", "56": "쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 모양이 각각 다음과 같다. 옆에서 본 모양이 왼쪽일 경우와 오른쪽일 경우 각각 사용된 쌓기나무의 수는 최대 몇 개씩인지 구하세요.", "57": "보기의 설명대로 쌓기나무를 쌓아 만들 수 있는 모양은 모두 몇 가지인가?", "58": "쌓기나무로 쌓아놓은 모양을 위, 앞, 옆에서 본 그림이다. 쌓기나무가 가장 많은 경우와 가장 적은 경우의 쌓기나무 개수의 차들 구하세요.", "59": "앞, 옆(오른쪽)에서 본 모양이 다음과 같이 되도록 쌓을 때, 필요한 쌓기나무는 최대 몇 개이고, 최소 몇 개인가?", "60": "쌓기나무로 쌓은 모양을 앞과 옆에서 본 모양이 다음과 같다. 위에서 본 모양이 정사각형일 때, 이 모양을 만들기 위해 필요한 쌓기나무는 최소한 몇 개인지 구하세요.", "61": "위, 앞, 옆에서 본 모양이 다음 그림과 같이 되도록 쌓기나무를 쌓을 때, 개수가 가장 많을 때와 가장 적을 때를 각각 구하세요.", "62": "오른쪽 모양과 같이 쌓기 위해 필요한 쌓기나무가 가장 많은 경우와 가장 적은 경우의 쌓기나무 수의 차는 몇 개인가?", "63": "위와 앞에서 본 모양이 다음과 같도록 쌓기나무를 쌓으려고 한다. 쌓기나무를 가장 많이 사용할 때와 가장 적게 사용할 때의 쌓기나무 수의 차는 몇 개인가?", "64": "위, 앞, 옆에서 본 모양이 오른쪽과 같도록 쌓기나무를 쌓으려고 한다. 모두 몇 가지를 만들 수 있는가?", "65": "앞과 오른쪽 옆에서 본 모양이 다음과 같도록 쌓기나무를 쌓으려고 한다. 쌓기나무를 가장 많이 사용할 때와 가장 적게 사용할 때의 쌓기나무 수의 차는 몇 개인가?", "66": "쌓기나무 10개를 쌓아서 가장 높은 층이 4층인 모양을 만들려고 한다. 위에서 본 모양이 오른쪽 그림과 같이 되도록 쌓는 모든 방법의 수를 구하세요.", "67": "다음 쌓기나무 모양에서 뒤쪽에 쌓인 쌓기나무는 보이지 않을 수 있다. 쌓기나무가 가장 적게 사용될 때와 가장 많이 사용될 때 쌓기나무는 각각 몇 개인지 구하세요.", "68": "[그림 1]은 한 모서리의 길이가 1cm인 작은 정육면체를 쌓아서 한 모서리의 길이가 8cm인 정육면체를 만든 것이다. [그림 1]의 정육면체를 [그림 2]와 같이 색칠한 면으로 잘랐을 때, 잘려진 작은 정육면체는 모두 몇 개인가?", "69": "다음 그림과 같이 쌓기나무 16개를 직육면체 모양으로 쌓았다. 가, 나, 다 세 점을 지나는 평면으로 잘랐을 때 잘린 쌓기나무는 몇 개인가?", "70": "쌓기나무 5개를 쌓아서 오른쪽과 같은 모양을 만들었다. 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 뒤집을 수 없고 돌려서 같은 모양은 한 가지로 센다.)", "71": "오른쪽 모양에 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양은 모두 몇 가지인가?", "72": "쌓기나무 5개를 쌓아서 다음과 같은 모양을 만들었다. 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가?", "73": "크기가 같은 두 가지 색의 정육면체 모양의 쌓기나무가 있다. 다음과 같이 쌓아 놓고 점 가, 나, 다, 라를 지나는 평면으로 잘랐을 때, 어두운 색 쌓기나무 중에서 잘린 면이 있는 쌓기나무는 모두 몇 개인가?", "74": "오른쪽 그림과 같이 쌓기나무 125개로 큰 정육면체를 만들었다. 겉면에 검은색 쌓기나무가 있는 줄의 쌓기나무는 반대편 끝까지 모두 검은색이다. 125개의 쌓기나무 중 검은색 쌓기나무는 모두 몇 개인가?", "75": "쌓기나무로 만든 다음 직육면체에서 색칠된 쌓기나무를 반대편까지 뚫어 덜어 내었다. 남아 있는 쌓기나무는 모두 몇 개인가?", "76": "쌓기나무를 쌓아 다음과 같은 직육면체 모양을 만들었다. 색칠된 쌓기나무 7개와 면이 맞닿아 있는 쌓기나무는 모두 몇 개인가?", "77": "쌓기나무 64개를 사용하여 다음과 같이 정육면체 모양을 만들었다. 색칠된 10개의 면에서 반대쪽 면 끝까지 구멍을 뚫는다면 구멍이 뚫린 쌓기나무는 모두 몇 개인지 구하세요.", "78": "작은 정육면체 모양의 쌓기나무 125개를 쌓아서 큰 정육면체를 만들었다. 두 가지 색의 쌓기나무를 다음과 같이 번갈아 가며 쌓았을 때, 125개의 쌓기나무 중에서 어두운 색 쌓기나무가 아닌 것은 모두 몇 개인가?", "79": "Jump 정육면체 모양의 36개의 투명한 유리 상자로 다음과 같이 직육면체를 만들었다. 직사각형 CFGD의 정면에서 보았을 때 보이는 모양을 그려 보아라.", "80": "쌓기나무 6개를 쌓아서 오른쪽과 같은 모양을 만들었다. 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가?", "81": "쌓기나무 5개를 쌓아서 오른쪽과 같은 모양을 만들었다. 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가?", "82": "은찬이는 크기가 같은 정육면체 모양의 블록 42개로 다음과 같은 모양을 만들었다. 모양을 고정시키기 위해 블록의 두 면이 맞닿는 부분에 양면테이프를 한 장씩 붙이려고 한다. 양면테이프는 모두 몇 장 필요한가?", "83": "오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥면을 포함한 모든 면에 초록색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈칸에 알맞은 수를 써넣어라.", "84": "오른쪽 그림과 같이 정육면체 모양으로 쌓기나무를 쌓고, 바깥쪽 면에 페인트를 칠하였다. 2개의 면이 칠해진 쌓기나무와 한 면도 색칠되지 않은 쌓기나무 개수의 차를 구하세요.", "85": "한 모서리가 3cm인 쌓기나무를 쌓아서 한 모서리가 18cm인 정육면체 모양을 만들었다. 만들어진 정육면체의 모든 면에 페인트를 칠했을 때, 2개의 면만 칠해진 쌓기나무에서 색칠된 면의 넓이는 모두 몇 cm2인지 구하세요.", "86": "쌓기나무 8개로 오른쪽과 같은 모양을 만든 후, 바닥면을 포함한 모든 겉면에 색칠을 하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.", "87": "쌓기나무 8개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 4개인 쌓기나무는 모두 몇 개인가?", "88": "쌓기나무 15개로 오른쪽과 같은 모양을 만들었다. 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "89": "오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥 면을 포함한 모든 면에 색을 칠하였다. 색칠된 면의 수가 2개인 쌓기나무는 모두 몇 개인가?", "90": "오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥면을 포함한 모든 면에 색을 칠하였다. 색칠된 면의 수가 1개인 쌓기나무는 모두 몇 개인가?", "91": "오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥 면을 포함한 모든 면에 색을 칠하였다. 색칠된 면의 수가 2개인 쌓기나무와 0개인 쌓기나무는 각각 몇 개인가?", "92": "다음 그림과 같이 쌓기나무를 직육면체 모양 가, 나, 다로 쌓은 후, 각 도형을 바닥 면을 포함한 모든 면에 색을 칠하였다. 이때, 색칠된 면이 2개인 쌓기나무의 개수를 가, 나, 다 각각 써 보아라.", "93": "다음 그림과 같이 쌓기나무를 직육면체 모양 가, 나로 쌓은 후, 각 도형을 바닥 면을 포함한 모든 면에 색을 칠하였다. 이때, 가, 나 중에서 색칠된 면이 0개인 쌓기나무는 어느 쪽이 몇 개 더 많은가?", "94": "오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥 면을 포함한 모든 면에 색을 칠하였다. 색칠된 면의 수가 1개인 쌓기나무는 몇 개인가?", "95": "쌓기나무 10개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 2개인 쌓기나무는 모두 몇 개인가?", "96": "쌓기나무 12개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 3개인 쌓기나무는 모두 몇 개인가?", "97": "오른쪽 그림과 같이 쌓기나무 60개를 사용하여 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "98": "한 모서리가 4cm인 정육면체 모양의 쌓기나무를 사용하여 안에 있는 수만큼 쌓기나무를 쌓았다. 쌓기나무로 쌓은 모양의 겉면에 페인트를 칠했다면 페인트를 칠한 면의 넓이는 모두 얼마인가? (단, 바닥에 닿는 면도 페인트를 칠한다.)", "99": "오른쪽 그림은 쌓기나무를 쌓아 만든 모양을 위에서 본 모양으로, 각 칸의 숫자는 그 칸에 쌓아 올린 쌓기나무의 개수이다. 이 쌓기나무 모양의 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "100": "쌓기나무 15개로 다음과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "101": "쌓기나무 11개로 다음과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "102": "쌓기나무 9개 다음과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "103": "쌓기나무 10개 다음과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 3개인 쌓기나무의 개수를 구하세요.", "104": "쌓기나무 24개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "105": "오른쪽 그림과 같이 13개의 쌓기나무를 쌓은 후, 바닥 면을 포함한 모든 면에 파란색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈칸에 알맞은 수를 써넣어라.", "106": "쌓기나무 13개로 다음과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 4개인 쌓기나무의 개수를 구하세요.", "107": "쌓기나무 9개를 이용하여 오른쪽과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "108": "쌓기나무 15개를 이용하여 오른쪽과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.", "109": "다음 그림은 쌓기나무를 쌓아 만든 모양을 위에서 본 모양으로, 각 칸의 숫자는 그 칸에 쌓아 올린 쌓기나무의 개수이다. 이 쌓기나무 모양의 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 3개인 쌓기나무는 몇 개인가?"};
  // ---------- 항목 등록 ----------
  const E = (no, pdf, name, prompt, answer, solution, extra) => {
    R[`6-2i-u3-p${pdf}-practice-${no}`] = Object.assign({ unit: 3, pdfPage: pdf, printedPage: pdf + 6, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, prompt, answer, solution }, extra || {});
  };
  const COPY = (no, pdf, name, copyOf) => {
    R[`6-2i-u3-p${pdf}-practice-${no}`] = { unit: 3, pdfPage: pdf, printedPage: pdf + 6, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, copyOf };
  };
  const HOLD = (no, pdf, name, prompt, extra) => {
    R[`6-2i-u3-p${pdf}-practice-${no}`] = Object.assign({ unit: 3, pdfPage: pdf, printedPage: pdf + 6, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, prompt: prompt || PROMPTS[no], hold: true }, extra || {});
  };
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
  // ================= PDF 117쪽 (인쇄 123쪽): 1~7번 =================
  const H1 = [[0, 0, 1], [3, 0, 2], [1, 1, 1], [1, 0, 0]];
  E(1, 117, "쌓기나무 10개로 만든 모양을 위에서 본 모양 그리기",
    p("다음은 쌓기나무 10개로 만든 모양이다. 위에서 본 모양을 그려 보아라.") + wrapRow([iso(H1, { s: 28, tags: "위앞", max: 260 }), blankBox("위", 5, 5, 26)]),
    `위에서 본 모양: ${textTop(H1)} (정답 그림 참고)`,
    p("위에서 내려다보면 쌓기나무가 놓여 있는 칸의 모양이 그대로 보입니다.") + p(`쌓기나무가 놓인 칸을 세면 ${H1.flat().filter(v => v > 0).length}칸이므로 그 칸을 모두 색칠하여 그립니다.`),
    { answerVisual: tagged("위", gridFill(viewTop(H1), 5, 5, 0, 0, 26, "위에서 본 모양")) });

  const H2 = [[3, 2, 1], [1, 0, 0], [1, 0, 0]];
  E(2, 117, "위에서 본 모양의 숫자를 보고 앞, 옆에서 본 모양 그리기",
    p("위에서 본 모양의 각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 앞과 옆에서 본 모양을 각각 그려라.") + wrapRow([numView(H2, { tags: { top: "위", right: "옆", bottom: "앞" } }), blankBox("앞", 5, 5, 26), blankBox("옆", 5, 5, 26)]),
    `앞에서 본 모양: ${textFront(H2)} 높이, 옆에서 본 모양: ${textSide(H2)} 높이 (정답 그림 참고)`,
    p(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보입니다. 왼쪽 줄부터 ${colMax(H2).join("개, ")}개이므로 왼쪽부터 ${colMax(H2).join("칸, ")}칸 높이로 그립니다.`) +
    p(`오른쪽 옆에서 보면 왼쪽이 앞쪽이고 가로줄마다 가장 높은 쌓기나무만 보입니다. 앞쪽 줄부터 ${viewSideHeights(H2).join("개, ")}개이므로 왼쪽부터 ${viewSideHeights(H2).join("칸, ")}칸 높이로 그립니다.`),
    { answerVisual: answerViews(H2, ["앞", "옆"], 5, 5, 26) });

  // 3번: 위에서 본 모양(6×6 칸 안의 9칸)은 문제에 그려져 있고 앞·옆을 그린다. 쌓기나무 12개 = 9칸 + 탑(3층) 2개 + 앞줄 오른쪽 1개
  const H3 = [[0, 1, 1], [0, 1, 3], [0, 1, 1], [1, 1, 2]];
  E(3, 117, "쌓기나무 12개로 만든 모양의 앞, 옆에서 본 모양 그리기",
    p("오른쪽 그림은 쌓기나무 12개로 만든 모양이다. 앞과 옆에서 본 모양을 각각 그려 보아라.") + wrapRow([iso(H3, { s: 28, tags: "위앞옆", max: 260 })]) + wrapRow([tagged("위", gridFill(viewTop(H3), 6, 6, 1, 1, 24, "위에서 본 모양")), blankBox("앞", 6, 6, 24), blankBox("옆", 6, 6, 24)]),
    `앞에서 본 모양: ${textFront(H3)} 높이, 옆에서 본 모양: ${textSide(H3)} 높이 (정답 그림 참고)`,
    p(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보입니다. 왼쪽 줄부터 ${colMax(H3).join("개, ")}개입니다.`) +
    p(`오른쪽 옆에서 보면 왼쪽이 앞쪽이고 가로줄마다 가장 높은 쌓기나무만 보입니다. 앞쪽 줄부터 ${viewSideHeights(H3).join("개, ")}개입니다.`),
    { answerVisual: answerViews(H3, ["앞", "옆"], 6, 6, 24) });

  COPY(4, 117, "위, 앞, 옆에서 본 모양을 보고 쌓기나무 모양 그리기", "6-2-u3-practice-16");
  COPY(5, 117, "쌓기나무를 1개씩 더 쌓은 모양을 옆에서 본 모양 그리기", "6-2-u3-practice-6");
  COPY(6, 117, "위, 옆에서 본 모양을 보고 앞에서 본 모양 그리기", "6-2-u3-practice-7");

  const H7top = [[0, 0, 2, 0, 0], [2, 4, 5, 0, 3], [0, 3, 4, 2, 2], [0, 0, 0, 1, 0]];
  const front7 = [2, 4, 5, 2, 3];
  const front7rows = Array.from({ length: 5 }, (_, i) => front7.map(v => (v >= 5 - i ? 1 : 0)));
  E(7, 117, "앞에서 본 모양과 위에서 본 모양의 숫자로 ①에 알맞은 수 구하기",
    p("보기는 위에서 본 모양이 오른쪽 그림과 같도록 쌓기나무로 쌓은 모양을 앞에서 본 것이다. 위에서 본 모양 위의 ①번의 자리에 알맞은 수를 구하여라.") +
    wrapRow([`<div style="border:1.5px solid #222;border-radius:4px;padding:4px 10px 8px;text-align:center"><div style="font-size:14px">보기</div>${grid(front7rows, { cols: 5, rowsN: 5, cell: 26, dash: false, fill: "#eee", label: "앞에서 본 모양" })}</div>`,
      `<div style="text-align:center">${numView(H7top.map((r, i) => r.map((v, j) => (i === 1 && j === 1 ? "①" : v))), { cell: 28, label: "위에서 본 모양의 숫자" })}<div style="font-size:14px;margin-top:-18px">↑ 앞</div></div>`]),
    "4",
    p("앞에서 본 모양의 보기를 보면 왼쪽 줄부터 가장 높은 쌓기나무가 2개, 4개, 5개, 2개, 3개입니다.") +
    p("위에서 본 모양에서 둘째 줄(왼쪽에서 두 번째 세로줄)에는 ① 자리와 3이 있습니다. 앞에서 볼 때 이 줄은 4개로 보이므로 이 줄에서 가장 높은 곳이 4개여야 합니다.") +
    p("3은 4보다 작으므로 ① 자리에 4개가 쌓여 있어야 합니다. 다른 줄도 확인하면 첫째 줄 2, 셋째 줄 5, 넷째 줄 2, 다섯째 줄 3으로 보기와 같습니다.") + p("따라서 ①에 알맞은 수는 4입니다."));
  // ================= PDF 118쪽 (인쇄 124쪽): 8~13번 =================
  const H12 = [[0, 0, 1], [3, 4, 2], [1, 2, 0], [0, 1, 0]];
  E(12, 118, "위에서 본 모양의 숫자를 보고 위, 앞, 옆에서 본 모양 그리기",
    p("오른쪽 그림에서 □ 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 위, 앞, 옆에서 본 모양을 그려라.") + wrapRow([numView(H12, { tags: { top: "위", right: "옆", bottom: "앞" } }), blankViews(["위", "앞", "옆"], 5, 5, 24)]),
    `위: ${textTop(H12)}, 앞: ${textFront(H12)} 높이, 옆: ${textSide(H12)} 높이 (정답 그림 참고)`,
    p(`위에서 본 모양은 쌓기나무가 놓인 칸을 그대로 그립니다. 숫자가 쓰인 칸이 ${H12.flat().filter(v => v > 0).length}칸입니다.`) +
    p(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보입니다. 왼쪽 줄부터 ${colMax(H12).join("개, ")}개이므로 ${colMax(H12).join("칸, ")}칸 높이로 그립니다.`) +
    p(`오른쪽 옆에서 보면 왼쪽이 앞쪽이고 가로줄마다 가장 높은 쌓기나무만 보입니다. 앞쪽 줄부터 ${viewSideHeights(H12).join("개, ")}개이므로 ${viewSideHeights(H12).join("칸, ")}칸 높이로 그립니다.`),
    { answerVisual: answerViews(H12, ["위", "앞", "옆"], 5, 5, 24) });

  const H13 = [[0, 3, 0], [4, 2, 1], [1, 3, 2]];
  E(13, 118, "위에서 본 모양의 숫자를 보고 앞, 옆에서 본 모양 그리기",
    p("다음 그림에서 □ 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 앞, 옆에서 본 모양을 각각 그려라.") + wrapRow([numView(H13, { tags: { top: "위", right: "옆", bottom: "앞" } }), blankViews(["앞", "옆"], 5, 5, 26)]),
    `앞: ${textFront(H13)} 높이, 옆: ${textSide(H13)} 높이 (정답 그림 참고)`,
    p(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보입니다. 왼쪽 줄부터 ${colMax(H13).join("개, ")}개이므로 ${colMax(H13).join("칸, ")}칸 높이로 그립니다.`) +
    p(`오른쪽 옆에서 보면 왼쪽이 앞쪽입니다. 앞쪽 줄부터 ${viewSideHeights(H13).join("개, ")}개이므로 ${viewSideHeights(H13).join("칸, ")}칸 높이로 그립니다.`),
    { answerVisual: answerViews(H13, ["앞", "옆"], 5, 5, 26) });

  COPY(10, 118, "쌓기나무 40개로 쌓은 모양을 앞, 옆에서 본 모양 그리기", "6-2-u3-practice-12");
  HOLD(8, 118, "쌓기나무 모양을 앞, 옆에서 본 모양 그리기");
  HOLD(9, 118, "쌓기나무 3개를 빼냈을 때 위, 옆에서 본 모양 그리기");
  HOLD(11, 118, "쌓기나무 모양을 위, 앞, 옆에서 본 모양 그리기");
  // ================= PDF 119쪽 (인쇄 125쪽): 14~20번 =================
  COPY(15, 119, "색칠한 쌓기나무 3개를 빼낸 뒤 위, 앞, 옆에서 본 모양 그리기", "6-2-u3-practice-2");
  const H17 = [[0, 2, 1], [3, 1, 2], [2, 0, 3]];
  E(17, 119, "칸의 숫자를 보고 앞, 옆에서 본 모양 그리기",
    p("각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 앞과 옆에서 본 모양을 각각 그려라.") + wrapRow([numView(H17, { tags: { top: "위", right: "옆", bottom: "앞" } }), blankViews(["앞", "옆"], 5, 5, 26)]),
    `앞: ${textFront(H17)} 높이, 옆: ${textSide(H17)} 높이 (정답 그림 참고)`,
    p(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보입니다. 왼쪽 줄부터 ${colMax(H17).join("개, ")}개이므로 ${colMax(H17).join("칸, ")}칸 높이로 그립니다.`) +
    p(`오른쪽 옆에서 보면 왼쪽이 앞쪽입니다. 앞쪽 줄부터 ${viewSideHeights(H17).join("개, ")}개이므로 ${viewSideHeights(H17).join("칸, ")}칸 높이로 그립니다.`),
    { answerVisual: answerViews(H17, ["앞", "옆"], 5, 5, 26) });
  [[14, "쌓기나무 12개로 쌓은 모양을 위, 앞, 옆에서 본 모양 그리기"], [16, "쌓기나무 15개로 쌓은 모양을 위, 앞, 옆에서 본 모양 그리기"], [18, "위에서 본 숫자와 같은 모양을 본 방향 찾기"], [19, "3층 쌓기나무를 빼낸 모양을 옆에서 본 모양 그리기"], [20, "색칠한 자리의 쌓기나무를 2개씩 빼낸 모양을 앞, 옆에서 본 모양 그리기"]].forEach(([no, name]) => HOLD(no, 119, name));
  // ================= PDF 120쪽 (인쇄 126쪽): 21~27번 =================
  const H24 = [[0, 1, 0, 0], [3, 2, 1, 2], [0, 1, 3, 0]];
  E(24, 120, "쌓아 올릴 쌓기나무의 개수를 보고 앞, 옆에서 본 모양 그리기",
    p("□ 안의 수는 그곳에 쌓아 올릴 쌓기나무의 개수이다. 완성된 모양의 앞, 옆에서 본 모양을 각각 그려라.") + wrapRow([numView(H24, { tags: { right: "옆", bottom: "앞" } }), blankViews(["앞", "옆"], 4, 4, 26)]),
    `앞: ${textFront(H24)} 높이, 옆: ${textSide(H24)} 높이 (정답 그림 참고)`,
    p(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보입니다. 왼쪽 줄부터 ${colMax(H24).join("개, ")}개이므로 ${colMax(H24).join("칸, ")}칸 높이로 그립니다.`) +
    p(`오른쪽 옆에서 보면 왼쪽이 앞쪽입니다. 앞쪽 줄부터 ${viewSideHeights(H24).join("개, ")}개이므로 ${viewSideHeights(H24).join("칸, ")}칸 높이로 그립니다.`),
    { answerVisual: answerViews(H24, ["앞", "옆"], 4, 4, 26) });
  [[21, "쌓기나무 모양을 위, 앞, 옆에서 본 모양 그리기"], [22, "빗금 친 쌓기나무 2개를 뺀 모양을 위, 앞, 옆에서 본 모양 그리기"], [23, "쌓기나무 3개를 더 쌓은 모양을 앞에서 본 모양 그리기"], [25, "위와 앞에서 본 모양을 보고 오른쪽 옆에서 본 모양 그리기"], [26, "앞과 옆에서 본 모양이 변하지 않게 빼낼 쌓기나무 찾기"], [27, "위와 앞에서 본 모양을 보고 옆에서 본 모양 그리기"]].forEach(([no, name]) => HOLD(no, 120, name));
  // ================= PDF 121쪽 (인쇄 127쪽): 28~35번 =================
  const H29 = [[4, 0, 0], [6, 5, 4], [3, 3, 0], [1, 0, 0]];
  E(29, 121, "옆에서 볼 때 보이지 않는 쌓기나무의 개수 구하기",
    p("오른쪽 그림에서 □ 안의 숫자는 그 곳에 쌓아 올릴 쌓기나무의 개수이다. 완성된 모양을 옆에서 볼 때 보이지 않는 쌓기나무의 개수를 구하여라.") + numView(H29, { tags: { right: "옆" } }),
    `${sumH(H29) - rowMax(H29).reduce((a, b) => a + b, 0)}개`,
    p(`쌓기나무는 모두 ${H29.flat().filter(v => v).join(" + ")} = ${sumH(H29)}(개)입니다.`) +
    p(`옆에서 보면 가로줄마다 가장 높은 쌓기나무만 보이므로 보이는 쌓기나무는 ${rowMax(H29).join(" + ")} = ${rowMax(H29).reduce((a, b) => a + b, 0)}(개)입니다.`) +
    p(`따라서 보이지 않는 쌓기나무는 ${sumH(H29)} − ${rowMax(H29).reduce((a, b) => a + b, 0)} = ${sumH(H29) - rowMax(H29).reduce((a, b) => a + b, 0)}(개)입니다.`));

  // 30번: 위·앞·옆 칸 모양 → 사용한 쌓기나무 수
  const c30 = [[0, 1], [1, 1], [1, 2], [2, 0], [2, 1]], f30 = [1, 3, 1], s30 = [2, 2, 3], b30 = bounds(c30, f30, s30);
  E(30, 121, "위, 앞, 옆에서 본 모양을 보고 사용된 쌓기나무의 개수 구하기",
    p("쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 모양이다. 이 모양을 만드는 데 사용된 쌓기나무는 모두 몇 개인가?") + silTrio(c30, 3, 3, f30, s30, 3, { top: [0, 0], front: [0, 0], side: [0, 0] }),
    `${b30.max}개`,
    p("위에서 본 모양에서 쌓기나무가 놓인 칸은 모두 5칸이고, 칸마다 1개 이상 쌓여 있습니다.") +
    p("앞에서 본 모양에서 왼쪽 줄은 1개, 가운데 줄은 3개, 오른쪽 줄은 1개입니다. 왼쪽 줄과 오른쪽 줄에는 칸이 하나씩뿐이므로 그 칸은 각각 1개입니다.") +
    p("오른쪽 옆에서 본 모양은 앞쪽 줄부터 2개, 2개, 3개입니다. 앞쪽 줄의 가운데 칸은 2개, 가운데 줄의 가운데 칸은 2개, 뒤쪽 줄의 칸은 3개입니다.") +
    p(`따라서 1 + 2 + 2 + 1 + 3 = ${b30.max}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-1" });

  const c32 = [[0, 1], [0, 2], [1, 1], [2, 0], [2, 1]], f32 = [3, 1, 2], s32 = [3, 1, 2], b32 = bounds(c32, f32, s32);
  E(32, 121, "위, 앞, 옆에서 본 모양에 필요한 쌓기나무의 개수 구하기",
    p("위, 앞, 옆에서 본 모양이 각각 다음과 같은 모양이 되도록 만들 때 필요한 쌓기나무의 개수를 구하여라.") + silTrio(c32, 3, 3, f32, s32, 3, { top: [0, 0], front: [0, 0], side: [0, 0] }),
    `${b32.max}개`,
    p("앞에서 본 모양의 왼쪽 줄은 3개, 가운데 줄은 1개, 오른쪽 줄은 2개입니다. 위에서 본 모양에서 왼쪽 줄에는 칸이 앞쪽에 하나뿐이므로 그 칸이 3개, 오른쪽 줄에는 뒤쪽에 칸이 하나뿐이므로 그 칸이 2개입니다. 가운데 줄의 세 칸은 1개씩입니다.") +
    p("옆에서 본 모양(앞쪽부터 3개, 1개, 2개)과 맞는지 확인합니다. 앞쪽 줄은 3개, 가운데 줄은 1개, 뒤쪽 줄은 2개로 같습니다.") +
    p(`모두 3 + 2 + 1 + 1 + 1 = ${b32.max}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-1" });

  const c33 = [[0, 0], [1, 0], [1, 1], [1, 2], [1, 3], [2, 2], [2, 3]], f33 = [3, 2, 1, 4], s33 = [4, 3, 2];
  const hid33 = 15 - f33.reduce((a, b) => a + b, 0);
  E(33, 121, "앞에서 볼 때 보이지 않는 쌓기나무의 개수 구하기",
    p("다음은 쌓기나무 15개로 쌓은 모양을 위, 앞, 옆에서 본 모양을 그린 것이다. 쌓은 모양을 앞에서 볼 때, 보이지 않는 쌓기나무는 몇 개인가?") + silTrio(c33, 3, 4, f33, s33, 4, { top: [0, 0], front: [0, 0], side: [0, 0] }),
    `${hid33}개`,
    p("앞에서 본 모양에서 쌓기나무가 보이는 개수는 왼쪽 줄부터 3개, 2개, 1개, 4개이므로 3 + 2 + 1 + 4 = 10(개)입니다.") +
    p("전체 쌓기나무는 15개이므로 앞에서 보이지 않는 쌓기나무는 15 − 10 = 5(개)입니다.") +
    p("(참고) 위·옆에서 본 모양을 함께 보면 칸마다 2, 3, 2, 1, 2, 1, 4개를 쌓아 모두 15개가 되어 15개와 맞습니다."));

  const c34 = [[1, 3], [2, 2], [2, 3], [3, 1], [3, 2], [3, 3]], f34 = [1, 1, 3], s34 = [2, 3, 2];
  E(34, 121, "위, 앞, 옆에서 본 그림을 보고 사용한 쌓기나무의 개수 구하기",
    p("다음은 쌓기나무를 쌓아 올린 모양을 위, 앞, 옆에서 본 그림이다. 쌓기나무는 모두 몇 개를 사용하였는가?") +
    wrapRow([silFig("위", cellRows(c34.map(([r, c]) => [r, c]), 5, 5), 5, 5, 0, 0), silFig("앞", rowsFromHeights(f34, 3), 5, 5, 2, 1), silFig("옆", rowsFromHeights(s34, 3), 5, 5, 2, 1)]),
    "10개",
    p("앞에서 본 모양: 왼쪽 줄부터 1개, 1개, 3개. 옆(오른쪽)에서 본 모양: 앞쪽 줄부터 2개, 3개, 2개입니다.") +
    p("위에서 본 모양의 칸을 줄별로 봅니다. 앞쪽 줄은 3칸이고 가장 높은 곳이 2개, 가운데 줄은 2칸이고 가장 높은 곳이 3개, 뒤쪽 줄은 1칸이고 2개입니다.") +
    p("앞에서 본 모양에서 왼쪽 두 줄은 1개이므로 그 줄의 칸은 1개씩입니다. 그러면 앞쪽 줄 오른쪽 칸이 2개, 가운데 줄 오른쪽 칸이 3개, 뒤쪽 줄 칸이 2개입니다.") +
    p("모두 1 + 1 + 2 + 1 + 3 + 2 = 10(개)입니다."),
    { similarOf: "6-2-u3-e2-exploration-1" });
  [[28, "쌓기나무의 개수가 가장 많은 것과 가장 적은 것의 차 구하기"], [31, "사용하고 남은 쌓기나무의 개수 구하기"], [35, "★표한 자리에 쌓인 쌓기나무의 개수 구하기"]].forEach(([no, name]) => HOLD(no, 121, name));
  // ================= PDF 122쪽 (인쇄 128쪽): 36~43번 =================
  [[36, "쌓기나무를 더 쌓아 가장 작은 정육면체 만들기"], [37, "쌓기나무를 더 쌓아 가장 작은 정육면체 만들기"], [38, "규칙에 따라 여덟째 모양에 필요한 쌓기나무의 개수 구하기"], [40, "쌓기나무 15개로 쌓은 모양에서 ★ 자리의 쌓기나무 개수 구하기"], [42, "가와 나의 2층에 있는 쌓기나무 개수의 합 구하기"]].forEach(([no, name]) => HOLD(no, 122, name));

  const H39 = [[0, 2, 2], [1, 3, 0], [0, 1, 1], [0, 0, 3]];
  const f39 = sumArr(colMax(H39)), s39 = sumArr(rowMax(H39));
  E(39, 122, "각 칸의 숫자를 보고 앞, 옆에서 보이는 쌓기나무의 개수 구하기",
    p("오른쪽 그림에서 각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 앞, 옆에서 보았을 때 보이는 쌓기나무는 각각 몇 개인지 구하세요.") + numView(H39, { tags: { top: "위", right: "옆", bottom: "앞" } }),
    `앞: ${f39}개, 옆: ${s39}개`,
    p(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보입니다. 왼쪽 줄부터 ${colMax(H39).join("개, ")}개이므로 ${colMax(H39).join(" + ")} = ${f39}(개)입니다.`) +
    p(`오른쪽 옆에서 보면 가로줄마다 가장 높은 쌓기나무만 보입니다. 뒤쪽 줄부터 ${rowMax(H39).join("개, ")}개이므로 ${rowMax(H39).join(" + ")} = ${s39}(개)입니다.`));

  const H41a = [[0, 5, 2, 3], [0, 3, 0, 3], [0, 2, 0, 2], [4, 1, 0, 3]], H41b = [[0, 3, 4, 1], [0, 1, 0, 0], [1, 2, 3, 1], [2, 0, 0, 3]];
  const n3 = H => H.flat().filter(v => v >= 3).length, a41 = n3(H41a), b41 = n3(H41b);
  E(41, 122, "가와 나의 3층에 쌓인 쌓기나무 수의 차 구하기",
    p("다음 그림에서 □ 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 가의 3층과 나의 3층에 쌓인 쌓기나무 수의 차는 몇 개인지 구하세요.") + wrapRow([capt("가", numView(H41a, {})), capt("나", numView(H41b, {}))]),
    `${Math.abs(a41 - b41)}개`,
    p("3층에 쌓인 쌓기나무는 쌓기나무가 3개 이상 쌓인 자리마다 1개씩입니다.") +
    p(`가는 3개 이상 쌓인 자리가 ${a41}곳이므로 ${a41}개, 나는 ${b41}곳이므로 ${b41}개입니다.`) +
    p(`따라서 차는 ${a41} − ${b41} = ${a41 - b41}(개)입니다.`),
    { similarOf: "6-2s-u3-t19" });

  const H43a = [[5, 1, 0, 5], [0, 3, 0, 1], [0, 7, 1, 5]], H43b = [[1, 1, 0, 0], [2, 2, 2, 0], [1, 1, 2, 1]];
  const n2 = H => H.flat().filter(v => v >= 2).length, a43 = n2(H43a), b43 = n2(H43b);
  E(43, 122, "가와 나의 2층에 있는 쌓기나무 개수의 합 구하기",
    p("다음 그림에서 □ 안의 수는 쌓아 올린 쌓기나무의 개수이다. 가와 나의 2층에 있는 쌓기나무 개수의 합은 몇 개인가?") + wrapRow([capt("가", numView(H43a, {})), capt("나", numView(H43b, {}))]),
    `${a43 + b43}개`,
    p("2층에 쌓인 쌓기나무는 쌓기나무가 2개 이상 쌓인 자리마다 1개씩입니다.") +
    p(`가는 2개 이상 쌓인 자리가 ${a43}곳이므로 ${a43}개, 나는 ${b43}곳이므로 ${b43}개입니다.`) +
    p(`따라서 합은 ${a43} + ${b43} = ${a43 + b43}(개)입니다.`),
    { similarOf: "6-2s-u3-t14" });
  // ================= PDF 123쪽 (인쇄 129쪽): 44~51번 =================
  const H44 = [[4, 3, 1, 3], [0, 2, 0, 1]];
  const in12 = H44.flat().reduce((a, v) => a + Math.min(v, 2), 0), tot44 = sumH(H44);
  E(44, 123, "1층과 2층을 뺀 쌓기나무의 개수 구하기",
    p("다음 그림에서 □ 안의 수는 각 자리에 쌓아 올린 쌓기나무의 수이다. 전체 쌓기나무의 수에서 1층과 2층에 쌓인 쌓기나무의 수를 빼면 몇 개가 남는가?") + numView(H44, {}),
    `${tot44 - in12}개`,
    p(`전체 쌓기나무는 ${H44.flat().filter(v => v).join(" + ")} = ${tot44}(개)입니다.`) +
    p(`1층에는 쌓기나무가 놓인 자리 ${H44.flat().filter(v => v >= 1).length}곳에 1개씩, 2층에는 2개 이상 쌓인 자리 ${H44.flat().filter(v => v >= 2).length}곳에 1개씩 있으므로 1층과 2층에 쌓인 쌓기나무는 ${in12}개입니다.`) +
    p(`따라서 남는 쌓기나무는 ${tot44} − ${in12} = ${tot44 - in12}(개)입니다.`),
    { similarOf: "6-2s-u3-t14" });

  COPY(45, 123, "규칙에 따라 1층부터 6층까지 쌓은 쌓기나무의 개수 구하기", "6-2-u3-practice-17");
  HOLD(46, 123, "정육면체에서 빼낸 쌓기나무의 개수 구하기");

  const H47 = [[1, 3, 0, 0], [3, 1, 2, 0], [2, 4, 3, 1], [0, 2, 0, 0]];
  E(47, 123, "앞에서 볼 때 보이는 쌓기나무의 개수 구하기",
    p("각 칸에 있는 숫자는 그 칸 위에 쌓아 올린 쌓기나무의 수이다. 전체 모양을 앞에서 봤을 때 보이는 쌓기나무는 몇 개인가?") + numView(H47, { tags: { top: "위", right: "옆", bottom: "앞" } }),
    `${sumArr(colMax(H47))}개`,
    p(`앞에서 보면 세로줄마다 가장 높은 쌓기나무만 보입니다. 왼쪽 줄부터 ${colMax(H47).join("개, ")}개입니다.`) +
    p(`따라서 ${colMax(H47).join(" + ")} = ${sumArr(colMax(H47))}(개)입니다.`));

  const c48 = [[0, 1], [1, 1], [2, 0], [2, 1], [2, 2]], r48 = solveV(c48, 3, 3, [1, 3, 1], [1, 3, 1], true);
  E(48, 123, "위, 앞, 옆에서 본 모양이 모두 같을 때 쌓은 쌓기나무의 개수 구하기",
    p("쌓기나무로 쌓은 모양을 위, 앞, 오른쪽 옆에서 본 모양이 모두 오른쪽과 같을 때, 쌓은 쌓기나무는 모두 몇 개인가?") +
    `<div style="display:inline-block">${silFig("모양", cellRows(c48, 3, 3), 3, 3, 0, 0, 30)}</div>`,
    `${r48.max}개`,
    p("위에서 본 모양은 5칸이고 앞에서 본 모양의 높이는 왼쪽부터 1개, 3개, 1개입니다. 옆에서 본 모양도 같으므로 앞쪽 줄부터 1개, 3개, 1개입니다.") +
    p("앞쪽 줄의 세 칸은 모두 1개, 가운데 줄 칸은 3개, 뒤쪽 줄 칸은 1개입니다.") +
    p(`따라서 1 + 1 + 1 + 3 + 1 = ${r48.max}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-1" });

  const c49 = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [2, 1]], r49 = solveV(c49, 3, 3, null, [3, 2, 1], true);
  E(49, 123, "위와 옆에서 본 모양을 보고 쌓기나무의 최대·최소 개수 구하기",
    p("위와 오른쪽 옆에서 본 모양이 다음과 같을 때 쌓기나무는 가장 많게 몇 개, 가장 적게 몇 개가 필요한가?") + wrapRow([topFig(c49, 3, 30), heightFig("옆", [3, 2, 1], 3, 30)]),
    `가장 많게 ${r49.max}개, 가장 적게 ${r49.min}개`,
    p("옆에서 본 모양은 앞쪽 줄부터 3개, 2개, 1개입니다. 위에서 본 모양에서 앞쪽 줄은 1칸, 가운데 줄은 2칸, 뒤쪽 줄은 3칸입니다.") +
    p("앞쪽 줄의 칸은 3개, 뒤쪽 줄의 3칸은 모두 1개입니다. 가운데 줄의 2칸은 1개 또는 2개이고 둘 중 적어도 한 칸은 2개입니다.") +
    p(`가장 많을 때는 가운데 줄 2칸이 모두 2개이므로 3 + 2 + 2 + 1 + 1 + 1 = ${r49.max}(개), 가장 적을 때는 한 칸만 2개이므로 3 + 2 + 1 + 1 + 1 + 1 = ${r49.min}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });
  HOLD(50, 123, "보이는 쌓기나무의 수와 실제 쌓기나무의 수가 다를 수 있는 것 찾기");

  const c51 = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [2, 0], [2, 1], [2, 2]], r51 = solveV(c51, 3, 3, [3, 2, 1], [3, 2, 1], true);
  E(51, 123, "위, 앞, 옆에서 본 모양을 보고 쌓기나무를 최대로 사용할 때의 개수 구하기",
    p("위, 앞, 옆에서 본 모양이 다음과 같은 쌓기나무 모양을 만들려고 한다. 쌓기나무를 최대로 사용할 때 필요한 쌓기나무는 몇 개인가?") + wrapRow([topFig(c51, 3, 30), heightFig("앞", [3, 2, 1], 3, 30), heightFig("옆", [3, 2, 1], 3, 30)]),
    `${r51.max}개`,
    p("앞에서 본 모양의 높이는 왼쪽 줄부터 3개, 2개, 1개이고 옆에서 본 모양의 높이는 앞쪽 줄부터 3개, 2개, 1개입니다. 각 칸에는 두 높이 중 작은 쪽까지 쌓을 수 있습니다.") +
    p("앞쪽 줄은 (3, 2, 1)개, 가운데 줄은 왼쪽 두 칸이 (2, 2)개, 뒤쪽 줄은 (1, 1, 1)개까지 쌓을 수 있고, 모두 쌓아도 앞과 옆에서 본 모양이 그대로입니다.") +
    p(`따라서 (3 + 2 + 1) + (2 + 2) + (1 + 1 + 1) = ${r51.max}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });
  // ================= PDF 124쪽 (인쇄 130쪽): 52~59번 =================
  const c52 = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]], r52 = solveV(c52, 3, 4, [1, 3, 2, 1], [1, 2, 3], true);
  E(52, 124, "위, 앞, 옆에서 본 그림을 보고 쌓기나무의 최소·최대 개수 구하기",
    p("쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 그림이다. 쌓기나무는 최소 몇 개이고, 최대 몇 개가 사용되었는가?") + wrapRow([silFig("위", cellRows(c52, 3, 4), 4, 4, 0, 0, 28), heightFig("앞", [1, 3, 2, 1], 4, 28), heightFig("옆(오른쪽)", [1, 2, 3], 4, 28)]),
    `최소 ${r52.min}개, 최대 ${r52.max}개`,
    p("앞에서 본 모양의 높이는 왼쪽 줄부터 1개, 3개, 2개, 1개이고, 오른쪽 옆에서 본 모양의 높이는 앞쪽 줄부터 1개, 2개, 3개입니다.") +
    p("각 칸에는 두 높이 중 작은 쪽까지 쌓을 수 있고, 앞에서 본 모양과 옆에서 본 모양이 그대로 보이려면 줄마다 가장 높은 곳이 그 높이여야 합니다.") +
    p(`이 조건을 모두 지켜 가장 적게 쌓으면 ${r52.min}개, 가장 많이 쌓으면 ${r52.max}개입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });

  const c53 = [[0, 0], [0, 1], [1, 0], [1, 1]];
  const shapes53 = (() => { const seen = new Set(); let n = 0; const rot = a => [a[2], a[0], a[3], a[1]]; for (let a = 1; a <= 3; a += 1) for (let b = 1; b <= 3; b += 1) for (let c = 1; c <= 3; c += 1) for (let d = 1; d <= 3; d += 1) { const v = [a, b, c, d]; if (sumArr(v) !== 7 || Math.max(...v) !== 3) continue; const k = []; let t = v; for (let i = 0; i < 4; i += 1) { k.push(t.join("")); t = rot(t); } const key = k.sort()[0]; if (!seen.has(key)) { seen.add(key); n += 1; } } return n; })();
  E(53, 124, "쌓기나무 7개로 조건에 맞게 쌓을 수 있는 모양의 가짓수 구하기",
    p("쌓기나무 7개를 쌓아서 다음 조건을 모두 만족하는 모양을 만들려고 합니다. 조건에 맞게 쌓을 수 있는 모양은 몇 가지인가?") +
    p("&lt;조건&gt;") + p("· 쌓기나무로 쌓은 모양은 3층입니다.") + p(`· 위에서 본 모양은 <span style="display:inline-block;vertical-align:middle">${gridFill(cellRows(c53, 2, 2), 2, 2, 0, 0, 16, "위에서 본 모양", { dash: false })}</span>입니다.`) + p("· 모양을 돌렸을 때 같은 모양은 한 가지로 생각합니다."),
    `${shapes53}가지`,
    p("위에서 본 모양이 2×2칸이므로 쌓기나무가 놓인 자리는 4칸이고, 칸마다 1개 이상이며 가장 높은 곳은 3개입니다.") +
    p("4칸에 쌓인 개수의 합이 7이고 3개인 칸이 있어야 하므로 3개, 2개, 1개, 1개입니다.") +
    p(`이 네 수를 2×2칸에 놓을 때 3개와 2개가 이웃하는 경우는 시계 방향으로 (3, 2, 1, 1)과 (3, 1, 1, 2)의 두 가지이고, 마주 보는 경우는 (3, 1, 2, 1)의 한 가지입니다. 돌려서 같은 모양은 한 가지로 세므로 모두 ${shapes53}가지입니다.`),
    { similarOf: "6-2-u3-e2-mission-6" });

  HOLD(54, 124, "위, 앞, 옆에서 본 모양을 보고 필요한 쌓기나무의 최대 개수 구하기");
  HOLD(55, 124, "그림과 같이 쌓을 때 필요한 쌓기나무의 최소 개수 구하기");

  const c56 = [[0, 1], [0, 2], [0, 3], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]];
  const r56R = solveV(c56, 3, 4, [2, 3, 2, 4], [3, 4, 2], true), r56L = solveV(c56, 3, 4, [2, 3, 2, 4], [2, 4, 3], true);
  E(56, 124, "옆에서 본 모양이 왼쪽일 때와 오른쪽일 때의 쌓기나무의 최대 개수 구하기",
    p("쌓기나무로 쌓은 모양을 위, 앞, 옆에서 본 모양이 각각 다음과 같다. 옆에서 본 모양이 왼쪽일 경우와 오른쪽일 경우 각각 사용된 쌓기나무의 수는 최대 몇 개씩인지 구하세요.") + wrapRow([silFig("위", cellRows(c56, 3, 4), 4, 4, 0, 0, 28), heightFig("앞", [2, 3, 2, 4], 4, 28), heightFig("옆", [3, 4, 2], 4, 28)]),
    `왼쪽: ${r56L.max}개, 오른쪽: ${r56R.max}개`,
    p("앞에서 본 모양의 높이는 왼쪽 줄부터 2개, 3개, 2개, 4개이고, 옆에서 본 모양의 높이는 왼쪽부터 3개, 4개, 2개입니다.") +
    p(`옆에서 본 모양이 오른쪽에서 본 것이면 왼쪽이 앞이므로 앞쪽 줄부터 3개, 4개, 2개입니다. 칸마다 쌓을 수 있는 가장 많은 개수는 앞쪽 줄 (3), 가운데 줄 (2, 3, 2, 4), 뒤쪽 줄 (2, 2, 2)이므로 3 + 11 + 6 = ${r56R.max}(개)입니다.`) +
    p(`옆에서 본 모양이 왼쪽에서 본 것이면 왼쪽이 뒤이므로 앞쪽 줄부터 2개, 4개, 3개입니다. 칸마다 쌓을 수 있는 가장 많은 개수는 앞쪽 줄 (2), 가운데 줄 (2, 3, 2, 4), 뒤쪽 줄 (3, 2, 3)이므로 2 + 11 + 8 = ${r56L.max}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });
  HOLD(57, 124, "보기의 설명대로 쌓기나무를 쌓아 만들 수 있는 모양의 가짓수 구하기");

  const c58 = [[0, 0], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1], [2, 2]], r58 = solveV(c58, 3, 3, [1, 3, 3], [3, 3, 1], true);
  E(58, 124, "위, 앞, 옆에서 본 그림에서 쌓기나무가 가장 많은 경우와 가장 적은 경우의 차 구하기",
    p("쌓기나무로 쌓아놓은 모양을 위, 앞, 옆에서 본 그림이다. 쌓기나무가 가장 많은 경우와 가장 적은 경우의 쌓기나무 개수의 차를 구하세요.") + wrapRow([silFig("위", cellRows(c58, 3, 3), 5, 5, 1, 1, 24), heightFig("앞", [1, 3, 3], 5, 24), heightFig("옆", [3, 3, 1], 5, 24)]),
    `${r58.max - r58.min}개`,
    p("앞에서 본 모양의 높이는 왼쪽 줄부터 1개, 3개, 3개이고 옆에서 본 모양의 높이는 앞쪽 줄부터 3개, 3개, 1개입니다.") +
    p("왼쪽 줄은 앞에서 본 높이가 1개이므로 세 칸 모두 1개이고, 뒤쪽 줄의 오른쪽 칸도 1개입니다. 가운데 줄 오른쪽 칸은 옆에서 본 높이 3개가 되어야 하므로 3개이고, 앞쪽 줄 가운데 칸도 앞에서 본 높이 3개가 되어야 하므로 3개입니다. 앞쪽 줄 오른쪽 칸만 1개부터 3개까지 쌓을 수 있습니다.") +
    p(`가장 많은 경우는 ${r58.max}개, 가장 적은 경우는 ${r58.min}개이므로 차는 ${r58.max} − ${r58.min} = ${r58.max - r58.min}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });

  const r59 = solveV(allCells(2, 4), 2, 4, [1, 1, 2, 3], [2, 3], false);
  E(59, 124, "앞과 옆에서 본 모양을 보고 쌓기나무의 최대·최소 개수 구하기",
    p("앞, 옆(오른쪽)에서 본 모양이 다음과 같이 되도록 쌓을 때, 필요한 쌓기나무는 최대 몇 개이고, 최소 몇 개인가? (단, 쌓기나무로 쌓은 모양은 면끼리 맞닿게 쌓았다.)") + wrapRow([heightFig("앞", [1, 1, 2, 3], 4, 28), heightFig("옆(오른쪽)", [2, 3], 4, 28)]),
    `최대 ${r59.max}개, 최소 ${r59.min}개`,
    p("앞에서 본 모양의 높이는 왼쪽 줄부터 1개, 1개, 2개, 3개이고 옆에서 본 모양의 높이는 앞쪽 줄부터 2개, 3개입니다.") +
    p("가장 많이 쌓으면 앞 줄은 (1, 1, 2, 2)개, 뒤 줄은 (1, 1, 2, 3)개로 6 + 7 = 13(개)입니다.") +
    p("가장 적게 쌓으려면 3개는 뒤 줄의 맨 오른쪽 칸에 쌓고, 2개는 앞 줄의 오른쪽에서 둘째 칸에 쌓고, 나머지 두 줄은 1개씩 쌓아 3 + 2 + 1 + 1 = 7(개)입니다.") +
    p(`따라서 최대 ${r59.max}개, 최소 ${r59.min}개입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });
  // ================= PDF 125쪽 (인쇄 131쪽): 60~67번 =================
  const r60 = solveV(allCells(3, 3), 3, 3, [1, 2, 3], [1, 2, 3], true);
  E(60, 125, "앞과 옆에서 본 모양을 보고 위에서 본 모양이 정사각형일 때 쌓기나무의 최소 개수 구하기",
    p("쌓기나무로 쌓은 모양을 앞과 옆에서 본 모양이 다음과 같다. 위에서 본 모양은 정사각형일 때, 이 모양을 만들기 위해 필요한 쌓기나무는 최소한 몇 개인지 구하세요.") + wrapRow([heightFig("앞", [1, 2, 3], 5, 24), heightFig("옆", [1, 2, 3], 5, 24)]),
    `${r60.min}개`,
    p("앞에서 본 모양은 가로 3칸, 옆에서 본 모양도 가로 3칸이므로 위에서 본 모양은 가로 3칸, 세로 3칸의 정사각형이고 9칸 모두 쌓기나무가 있습니다.") +
    p("앞에서 본 높이는 왼쪽 줄부터 1개, 2개, 3개이고, 옆에서 본 높이는 앞쪽 줄부터 1개, 2개, 3개입니다. 9칸은 모두 1개 이상이어야 하고 줄마다 가장 높은 칸이 그 높이를 가져야 합니다.") +
    p(`이 조건을 지키며 가장 적게 쌓으면 ${r60.min}개입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });

  const c61 = [[0, 2], [0, 3], [1, 0], [1, 1], [1, 2], [2, 1]], r61 = solveV(c61, 3, 4, [2, 3, 2, 1], [1, 3, 2], true);
  E(61, 125, "위, 앞, 옆에서 본 모양을 보고 쌓기나무의 최대·최소 개수 구하기",
    p("위, 앞, 옆에서 본 모양이 다음 그림과 같이 되도록 쌓기나무를 쌓을 때, 개수가 가장 많을 때와 가장 적을 때를 각각 구하세요.") + wrapRow([silFig("위", cellRows(c61, 3, 4), 4, 4, 0, 0, 28), heightFig("앞", [2, 3, 2, 1], 4, 28), heightFig("옆", [1, 3, 2], 4, 28)]),
    `가장 많을 때 ${r61.max}개, 가장 적을 때 ${r61.min}개`,
    p("앞에서 본 모양의 높이는 왼쪽 줄부터 2개, 3개, 2개, 1개이고, 옆에서 본 모양의 높이는 앞쪽 줄부터 1개, 3개, 2개입니다.") +
    p("위에서 본 모양의 앞쪽 줄 한 칸은 1개, 가운데 줄 왼쪽 두 칸은 2개와 3개, 뒤쪽 줄은 오른쪽 칸이 1개, 그 옆 칸이 2개로 정해집니다. 가운데 줄 오른쪽 칸만 1개 또는 2개입니다.") +
    p(`가장 많을 때는 ${r61.max}개, 가장 적을 때는 ${r61.min}개입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });

  const c63 = [[1, 1], [1, 2], [2, 1], [2, 2], [3, 2], [3, 3]], r63 = solveV(c63, 4, 4, [0, 3, 2, 2], null, true);
  E(63, 125, "위와 앞에서 본 모양을 보고 쌓기나무의 최대·최소 개수의 차 구하기",
    p("위와 앞에서 본 모양이 다음과 같도록 쌓기나무를 쌓으려고 한다. 쌓기나무를 가장 많이 사용할 때와 가장 적게 사용할 때의 쌓기나무 수의 차는 몇 개인가?") + wrapRow([silFig("위", cellRows(c63, 4, 4), 4, 4, 0, 0, 28), silFig("앞", rowsFromHeights([0, 3, 2, 2], 3), 4, 4, 1, 0, 28)]),
    `${r63.max - r63.min}개`,
    p("앞에서 본 모양의 높이는 왼쪽 줄부터 0개, 3개, 2개, 2개입니다. 위에서 본 모양에서 둘째 줄에는 2칸, 셋째 줄에는 3칸, 넷째 줄에는 1칸이 있습니다.") +
    p(`가장 많이 쌓으면 세로줄마다 모든 칸을 그 줄의 높이까지 쌓아 (3 + 3) + (2 + 2 + 2) + 2 = ${r63.max}(개)입니다. 가장 적게 쌓으면 세로줄마다 한 칸만 그 줄의 높이로 쌓고 나머지 칸은 1개씩이므로 (3 + 1) + (2 + 1 + 1) + 2 = ${r63.min}(개)입니다.`) +
    p(`따라서 차는 ${r63.max} − ${r63.min} = ${r63.max - r63.min}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });

  const r64 = solveV(allCells(3, 3), 3, 3, [3, 3, 3], [3, 3, 1], true);
  E(64, 125, "위, 앞, 옆에서 본 모양이 같도록 쌓기나무를 쌓는 방법의 가짓수 구하기",
    p("위, 앞, 옆에서 본 모양이 오른쪽과 같도록 쌓기나무를 쌓으려고 한다. 모두 몇 가지를 만들 수 있는가?") + wrapRow([silFig("위", cellRows(allCells(3, 3), 3, 3), 4, 4, 0, 0, 28), heightFig("앞", [3, 3, 3], 4, 28), heightFig("옆", [3, 3, 1], 4, 28)]),
    `${r64.count}가지`,
    p("위에서 본 모양은 가로 3칸, 세로 3칸이므로 9칸에 모두 쌓기나무가 있습니다. 앞에서 본 높이는 3개, 3개, 3개이고 옆에서 본 높이는 앞쪽 줄부터 3개, 3개, 1개입니다.") +
    p("뒤쪽 줄은 높이가 1개이므로 3칸 모두 1개입니다. 나머지 앞쪽 두 줄의 6칸은 각 줄에 3개인 칸이 적어도 하나, 각 세로줄에도 3개인 칸이 적어도 하나 있어야 합니다.") +
    p("세로줄마다 (앞줄만 3개, 가운데 줄만 3개, 두 줄 모두 3개)의 세 경우가 있고, 3개가 아닌 칸은 1개 또는 2개의 두 가지입니다. 세로줄 하나가 가지는 경우의 수는 2 + 2 + 1 = 5이므로 5 × 5 × 5 = 125(가지)입니다.") +
    p("이 중 앞쪽 줄에 3개인 칸이 없는 경우 2 × 2 × 2 = 8가지, 가운데 줄에 3개인 칸이 없는 경우 8가지를 빼면 125 − 8 − 8 = " + `${r64.count}(가지)입니다.`),
    { similarOf: "6-2-u3-e2-mission-4" });

  COPY(65, 125, "앞과 오른쪽 옆에서 본 모양을 보고 쌓기나무의 최대·최소 개수의 차 구하기", "6-2-u3-practice-25");
  COPY(66, 125, "쌓기나무 10개로 가장 높은 층이 4층인 모양 만들기", "6-2-u3-practice-28");
  HOLD(62, 125, "오른쪽 모양과 같이 쌓기 위해 필요한 쌓기나무가 가장 많은 경우와 가장 적은 경우의 차 구하기");
  HOLD(67, 125, "뒤쪽에 쌓인 쌓기나무가 보이지 않을 수 있을 때 쌓기나무의 최소·최대 개수 구하기");
  // ================= PDF 126~131쪽 (인쇄 132~137쪽): 68~109번 =================
  COPY(68, 126, "쌓기나무로 만든 정육면체를 평면으로 잘랐을 때 잘린 작은 정육면체의 개수 구하기", "6-2s-u3-practice-55-original");
  COPY(69, 126, "쌓기나무 16개로 쌓은 직육면체를 세 점을 지나는 평면으로 잘랐을 때 잘린 쌓기나무의 개수 구하기", "6-2s-u3-practice-56-original");
  [[70, "쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양의 가짓수 구하기"], [71, "쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양의 가짓수 구하기"], [72, "쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양의 가짓수 구하기"], [73, "두 가지 색의 쌓기나무를 쌓아 놓고 네 점을 지나는 평면으로 잘랐을 때 잘린 쌓기나무의 개수 구하기"], [74, "검은색 쌓기나무가 있는 줄을 반대편 끝까지 뺐을 때 남은 쌓기나무의 개수 구하기"]].forEach(([no, name]) => HOLD(no, 126, name));
  COPY(75, 126, "색칠된 쌓기나무를 반대편까지 뚫어 덜어 냈을 때 남은 쌓기나무의 개수 구하기", "6-2-u3-practice-63");
  [[76, "색칠된 쌓기나무와 면이 맞닿아 있는 쌓기나무의 개수 구하기"]].forEach(([no, name]) => HOLD(no, 127, name));
  COPY(77, 127, "정육면체에 구멍을 뚫었을 때 남은 쌓기나무의 개수 구하기", "6-2-u3-practice-59");
  COPY(78, 127, "두 가지 색의 쌓기나무를 번갈아 쌓았을 때 어두운 색이 아닌 쌓기나무의 개수 구하기", "6-2s-u3-practice-67-original");
  [[79, "유리 상자로 만든 직육면체를 정면에서 볼 때의 유리 상자 개수 구하기"], [80, "쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양의 가짓수 구하기"], [81, "쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양의 가짓수 구하기"], [82, "블록 42개로 만든 모양에서 필요한 양면테이프의 수 구하기"]].forEach(([no, name]) => HOLD(no, 127, name));
  for (let no = 83; no <= 90; no += 1) HOLD(no, 128, "겉면을 색칠한 쌓기나무에서 색칠된 면의 수에 따른 쌓기나무의 개수 구하기");
  for (let no = 91; no <= 97; no += 1) HOLD(no, 129, "겉면을 색칠한 쌓기나무에서 색칠된 면의 수에 따른 쌓기나무의 개수 구하기");

  const H98 = [[0, 0, 4, 0], [1, 2, 3, 2], [0, 2, 0, 0]], f98 = surfaceFaces(H98);
  E(98, 130, "쌓기나무로 쌓은 모양의 겉면의 넓이 구하기",
    p("한 모서리가 4cm인 정육면체 모양의 쌓기나무를 사용하여 □ 안에 있는 수만큼 쌓기나무를 쌓았다. 쌓기나무로 쌓은 모양의 겉면에 페인트를 칠했다면 페인트를 칠한 면의 넓이는 모두 얼마인가? (단, 바닥에 닿는 면도 페인트를 칠한다.)") + numView(H98, {}),
    `${f98 * 16}cm²`,
    p(`쌓기나무가 놓인 자리는 ${H98.flat().filter(v => v).length}칸이므로 위에서 본 면과 바닥에 닿는 면은 각각 ${H98.flat().filter(v => v).length}개씩입니다.`) +
    p(`옆면은 앞, 뒤, 왼쪽, 오른쪽에서 보이는 면을 세어 ${f98 - 2 * H98.flat().filter(v => v).length}개입니다.`) +
    p(`칠한 면은 모두 ${f98}개이고 한 면의 넓이는 4 × 4 = 16(cm²)이므로 ${f98} × 16 = ${f98 * 16}(cm²)입니다.`),
    { similarOf: "6-2-u3-e1-example-3" });
  COPY(99, 130, "쌓기나무 모양의 겉면을 칠했을 때 색칠된 면의 수가 같은 쌓기나무의 개수 구하기", "6-2-u3-practice-41");
  for (let no = 100; no <= 103; no += 1) HOLD(no, 130, "겉면을 색칠한 쌓기나무에서 색칠된 면의 수에 따른 쌓기나무의 개수 구하기");
  for (const no of [104, 106, 107, 108]) HOLD(no, 131, "겉면을 색칠한 쌓기나무에서 색칠된 면의 수에 따른 쌓기나무의 개수 구하기");
  COPY(105, 131, "13개의 쌓기나무를 쌓은 후 색칠된 면의 수가 같은 쌓기나무끼리 모으기", "6-2-u3-practice-33");

  const H109 = [[2, 1, 3], [0, 2, 0], [0, 1, 2]], pc109 = paintCounts(H109, true);
  E(109, 131, "위에서 본 모양의 숫자를 보고 색칠된 면의 수가 3개인 쌓기나무의 개수 구하기",
    p("다음 그림은 쌓기나무를 쌓아 만든 모양을 위에서 본 모양으로, 각 칸의 숫자는 그 칸에 쌓아 올린 쌓기나무의 개수이다. 이 쌓기나무 모양의 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 3개인 쌓기나무는 몇 개인가?") + numView(H109, {}),
    `${pc109[3]}개`,
    p("쌓기나무를 하나씩 보며 위, 앞, 뒤, 왼쪽, 오른쪽, 바닥 중 겉면에 드러난 면의 수를 세어 봅니다. (바닥에 닿는 면도 칠합니다.)") +
    p(`칠해진 면이 0개, 1개, 2개, 3개, 4개, 5개인 쌓기나무는 차례로 ${pc109.slice(0, 6).join("개, ")}개이므로 3개인 쌓기나무는 ${pc109[3]}개입니다.`),
    { similarOf: "6-2-u3-e3-example-1" });
  // ================= PDF 128쪽: 83~90번 중 그림에서 칸 수를 읽을 수 있는 것 =================
  const fmtPaint = pc => `0면 ${pc[0]}개, 1면 ${pc[1]}개, 2면 ${pc[2]}개, 3면 ${pc[3]}개, 4면 ${pc[4]}개, 5면 ${pc[5]}개`;
  const box = (a, b, c) => Array.from({ length: b }, () => new Array(a).fill(c));
  const H83 = box(2, 5, 3), pc83 = paintCounts(H83, true);
  E(83, 128, "직육면체 모양으로 쌓은 후 색칠된 면의 수가 같은 쌓기나무의 개수 구하기",
    p("오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥면을 포함한 모든 면에 초록색을 칠하였다. 색칠된 면의 수가 같은 쌓기나무들의 개수를 조사하여 빈칸에 알맞은 수를 써넣으세요.") + iso(H83, {}) + tbl([0, 1, 2, 3, 4, 5], ["", "", "", "", "", ""]),
    fmtPaint(pc83),
    p("그림의 직육면체는 가로 5개, 세로 2개, 높이 3층으로 쌓았으므로 쌓기나무는 모두 5 × 2 × 3 = 30(개)입니다.") +
    p("세로가 2개이므로 어느 쌓기나무든 앞이나 뒤의 면 하나는 반드시 칠해집니다. 가로 방향 양 끝과 높이 방향 위·아래 층이 겹칠 때마다 칠해진 면이 늘어납니다.") +
    p(`칠해진 면이 1개인 쌓기나무는 ${pc83[1]}개, 2개인 쌓기나무는 ${pc83[2]}개, 3개인 쌓기나무는 ${pc83[3]}개이고 0개, 4개, 5개인 쌓기나무는 없습니다. (${pc83[1]} + ${pc83[2]} + ${pc83[3]} = 30)`),
    { similarOf: "6-2-u3-e3-exploration" });

  const H84 = box(5, 5, 5), pc84 = paintCounts(H84, true);
  E(84, 128, "정육면체 모양으로 쌓은 쌓기나무에서 2개의 면이 칠해진 것과 한 면도 칠해지지 않은 것의 개수의 차 구하기",
    p("오른쪽 그림과 같이 정육면체 모양으로 쌓기나무를 쌓고, 바깥쪽 면에 페인트를 칠하였다. 2개의 면이 칠해진 쌓기나무와 한 면도 색칠되지 않은 쌓기나무 개수의 차를 구하세요. (단, 바닥에 닿는 면도 페인트를 칠한다.)") + iso(H84, {}),
    `${pc84[2] - pc84[0]}개`,
    p("한 모서리에 쌓기나무가 5개씩이므로 모두 5 × 5 × 5 = 125(개)입니다.") +
    p(`2개의 면이 칠해진 쌓기나무는 모서리마다 양 끝의 2개를 뺀 5 − 2 = 3(개)씩 12모서리에 있으므로 3 × 12 = ${pc84[2]}(개)입니다.`) +
    p(`한 면도 칠해지지 않은 쌓기나무는 안쪽의 3 × 3 × 3 = ${pc84[0]}(개)입니다.`) +
    p(`따라서 차는 ${pc84[2]} − ${pc84[0]} = ${pc84[2] - pc84[0]}(개)입니다.`),
    { similarOf: "6-2-u3-e3-mission-1" });

  const H85 = box(6, 6, 6), pc85 = paintCounts(H85, true);
  E(85, 128, "정육면체의 2개의 면만 칠해진 쌓기나무에서 색칠된 면의 넓이 구하기",
    p("한 모서리가 3cm인 쌓기나무를 쌓아서 한 모서리가 18cm인 정육면체 모양을 만들었다. 만들어진 정육면체의 모든 면에 페인트를 칠했을 때, 2개의 면만 칠해진 쌓기나무에서 색칠된 면의 넓이는 모두 몇 cm²인지 구하세요.") + iso(H85, {}),
    `${pc85[2] * 2 * 9}cm²`,
    p("한 모서리에 쌓기나무가 18 ÷ 3 = 6(개)씩 놓입니다.") +
    p(`2개의 면만 칠해진 쌓기나무는 모서리마다 양 끝의 2개를 뺀 6 − 2 = 4(개)씩 12모서리에 있으므로 4 × 12 = ${pc85[2]}(개)입니다.`) +
    p(`쌓기나무 한 면의 넓이는 3 × 3 = 9(cm²)이고 칠해진 면은 쌓기나무마다 2개이므로 ${pc85[2]} × 2 × 9 = ${pc85[2] * 2 * 9}(cm²)입니다.`),
    { similarOf: "6-2-u3-e3-mission-1" });

  const H87 = [[1, 1, 1], [1, 0, 1], [1, 1, 1]], pc87 = paintCounts(H87, true);
  E(87, 128, "쌓기나무 8개로 만든 모양에서 색칠된 면의 수가 4개인 쌓기나무의 개수 구하기",
    p("쌓기나무 8개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 4개인 쌓기나무는 모두 몇 개인가?") + iso(H87, {}),
    `${pc87[4]}개`,
    p("쌓기나무 8개가 가운데 한 칸을 비우고 둘러서 한 층으로 놓여 있습니다.") +
    p("위와 바닥의 면이 모두 칠해져 2개이고, 모서리 쪽 4개는 바깥쪽 2면, 변의 가운데 4개는 바깥쪽 1면과 가운데 빈 칸 쪽 1면이 칠해져 각각 2개가 더해집니다.") +
    p(`따라서 쌓기나무 8개가 모두 4개의 면이 칠해지므로 ${pc87[4]}개입니다.`),
    { similarOf: "6-2-u3-e3-exploration" });

  const H89 = box(2, 4, 2), pc89 = paintCounts(H89, true);
  E(89, 128, "직육면체 모양으로 쌓은 쌓기나무에서 색칠된 면의 수가 2개인 쌓기나무의 개수 구하기",
    p("오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥면을 포함한 모든 면에 색을 칠하였다. 색칠된 면의 수가 2개인 쌓기나무는 모두 몇 개인가?") + iso(H89, {}),
    `${pc89[2]}개`,
    p("가로 4개, 세로 2개, 높이 2층으로 쌓았으므로 쌓기나무는 모두 4 × 2 × 2 = 16(개)입니다.") +
    p("세로가 2개이고 높이가 2층이므로 어느 쌓기나무든 앞이나 뒤의 면 하나와 위나 바닥의 면 하나는 칠해집니다. 가로 방향 양 끝에 있는 쌓기나무는 옆면도 하나 더 칠해져 3개가 됩니다.") +
    p(`따라서 2개의 면이 칠해진 쌓기나무는 가로의 가운데 2줄에 있는 2 × 2 × 2 = ${pc89[2]}(개)입니다.`),
    { similarOf: "6-2-u3-e3-exploration" });

  const H90 = box(3, 6, 2), pc90 = paintCounts(H90, true);
  E(90, 128, "직육면체 모양으로 쌓은 쌓기나무에서 색칠된 면의 수가 1개인 쌓기나무의 개수 구하기",
    p("오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥면을 포함한 모든 면에 색을 칠하였다. 색칠된 면의 수가 1개인 쌓기나무는 모두 몇 개인가?") + iso(H90, {}),
    `${pc90[1]}개`,
    p("가로 6개, 세로 3개, 높이 2층으로 쌓았으므로 쌓기나무는 모두 6 × 3 × 2 = 36(개)입니다.") +
    p("높이가 2층이므로 어느 쌓기나무든 위나 바닥의 면 하나는 칠해집니다. 가로의 양 끝이나 세로의 앞·뒤 줄에 있으면 면이 더 칠해집니다.") +
    p(`그러므로 칠해진 면이 1개인 쌓기나무는 가로의 가운데 4줄, 세로의 가운데 1줄에 있는 4 × 1 × 2 = ${pc90[1]}(개)입니다.`),
    { similarOf: "6-2-u3-e3-exploration" });
  // 54번(124쪽): 위, 앞, 옆에서 본 모양을 보고 필요한 쌓기나무의 최대 개수
  const c54 = [[0, 0], [0, 1], [0, 3], [1, 0], [1, 1], [1, 2], [1, 3], [2, 0], [2, 1], [2, 2], [2, 3]], r54 = solveV(c54, 3, 4, [3, 3, 2, 1], [2, 2, 3], true);
  E(54, 124, "위, 앞, 옆에서 본 모양을 보고 필요한 쌓기나무의 최대 개수 구하기",
    p("위, 앞, 옆에서 본 모양이 다음과 같이 되도록 쌓을 때, 필요한 쌓기나무는 최대 몇 개인가?") + wrapRow([silFig("위", cellRows(c54, 3, 4), 4, 4, 0, 0, 28), heightFig("앞", [3, 3, 2, 1], 4, 28), heightFig("옆", [2, 2, 3], 4, 28)]),
    `${r54.max}개`,
    p("앞에서 본 모양의 높이는 왼쪽 줄부터 3개, 3개, 2개, 1개이고, 옆에서 본 모양의 높이는 앞쪽 줄부터 2개, 2개, 3개입니다.") +
    p("각 칸에는 두 높이 중 작은 쪽까지 쌓을 수 있습니다. 앞쪽 줄은 (2, 2, 2, 1)개, 가운데 줄은 (2, 2, 2, 1)개, 뒤쪽 줄은 (3, 3, 1)개까지 쌓을 수 있고, 모두 쌓아도 앞과 옆에서 본 모양이 그대로입니다.") +
    p(`따라서 (2 + 2 + 2 + 1) + (2 + 2 + 2 + 1) + (3 + 3 + 1) = ${r54.max}(개)입니다.`),
    { similarOf: "6-2-u3-e2-exploration-2" });
  // ================= 유사문제 연결(copyOf 대상에 유사문제가 없을 때, 같은 풀이 방법의 유형) =================
  const SIM = {
    1: "6-2-u3-e1-example-1", 2: "6-2-u3-e1-mission-1", 3: "6-2-u3-e1-mission-1", 4: "6-2-u3-e1-mission-3", 5: "6-2-u3-e1-mission-5", 6: "6-2-u3-e1-mission-1",
    7: "6-2-u3-e1-mission-5", 10: "6-2-u3-e1-mission-1", 12: "6-2-u3-e1-example-1", 13: "6-2-u3-e1-mission-1", 15: "6-2-u3-e1-mission-6", 17: "6-2-u3-e1-mission-1",
    24: "6-2-u3-e1-mission-1", 45: "6-2-u3-e2-mission-1", 65: "6-2-u3-e2-exploration-2", 66: "6-2-u3-e2-example-1", 68: "6-2-u3-e4-mission-3-2", 69: "6-2-u3-e4-mission-2",
    75: "6-2-u3-e4-mission-5", 77: "6-2-u3-e4-mission-5", 78: "6-2-u3-e2-example-4", 99: "6-2-u3-e3-example-1", 105: "6-2-u3-e3-exploration"
  };
  Object.keys(SIM).forEach(no => { const key = Object.keys(R).find(k => new RegExp(`^6-2i-u3-p1(1[7-9]|2\\d|3[01])-practice-${no}$`).test(k)); if (key) R[key].similarOf = SIM[no]; });
})();
