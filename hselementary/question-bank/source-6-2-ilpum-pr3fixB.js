// 2026-12-21: 일품 6-2 · 3단원 확인학습 잠금 문항 풀이(2차, 묶음 pr3fixB). pr3.js 가 먼저 실행된 뒤 같은 키를 hold 없이 덮어쓴다.
// 정답은 그림에서 읽은 높이표를 프로그램으로 다시 계산해 두 번 확인했다. 쌓기나무 1개 더 쌓기는 바닥 옆·쌓기나무 위 자리를 모두 세고 위에서 보아 돌려서 같은 것은 한 가지로 센다.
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

  const E = (no, pdf, name, prompt, answer, solution, extra) => {
    OUT[`6-2i-u3-p${pdf}-practice-${no}`] = Object.assign({ unit: 3, pdfPage: pdf, printedPage: pdf + 6, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, prompt, answer, solution }, extra || {});
  };
  const COPY = (no, pdf, name, copyOf, similarOf) => {
    OUT[`6-2i-u3-p${pdf}-practice-${no}`] = Object.assign({ unit: 3, pdfPage: pdf, printedPage: pdf + 6, label: `확인학습 ${no}`, section: "practice", group: "확인학습", name, copyOf }, similarOf ? { similarOf } : {});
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
  // ================= 확인학습 70~72, 80, 81: 쌓기나무 1개 더 쌓기 =================
  // 높이표(뒤→앞 줄, 왼→오른 칸)에서 바닥 옆 자리와 쌓기나무 위 자리를 모두 만들어 보고, 위에서 보아 돌려서 같아지는 것을 하나로 센다.
  const rotNorm = cells => {
    let best = null, cur = cells.map(c => c.slice());
    for (let k = 0; k < 4; k += 1) {
      cur = cur.map(([r, c, z]) => [c, -r, z]);
      const mr = Math.min(...cur.map(a => a[0])), mc = Math.min(...cur.map(a => a[1]));
      const t = cur.map(([r, c, z]) => [r - mr, c - mc, z]).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]).join(";");
      if (best === null || t < best) best = t;
    }
    return best;
  };
  const addOne = H => {
    const cells = heightsToCubes(H), h = new Map();
    cells.forEach(([r, c, z]) => h.set(r + "," + c, Math.max(h.get(r + "," + c) || 0, z + 1)));
    const base = rotNorm(cells), seen = new Map();
    h.forEach((k, key) => {
      const [r, c] = key.split(",").map(Number);
      const tryAdd = (rr, cc, zz, kind) => { const n = rotNorm(cells.concat([[rr, cc, zz]])); if (n !== base && !seen.has(n)) seen.set(n, kind); };
      tryAdd(r, c, k, "top");
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { if (!h.has((r + dr) + "," + (c + dc))) tryAdd(r + dr, c + dc, 0, "side"); });
    });
    let side = 0, top = 0; seen.forEach(v => { if (v === "side") side += 1; else top += 1; });
    return { side, top, total: side + top };
  };
  const addOneFig = (H, extra) => iso(H, Object.assign({ s: 28, max: 260 }, extra || {}));

  COPY(70, 126, "쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양의 가짓수 구하기", "6-2s-u3-practice-58-original", "6-2-u3-e4-example-4");
  COPY(71, 126, "쌓기나무 1개를 더 쌓아서 만들 수 있는 서로 다른 모양의 가짓수 구하기", "6-2s-u3-t42", "6-2-u3-e4-mission-4");
  COPY(80, 127, "쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양의 가짓수 구하기", "6-2-u3-practice-54", "6-2-u3-e4-example-4");

  const H72 = [[1, 2, 1], [1, 0, 0]], a72 = addOne(H72);
  E(72, 126, "쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양의 가짓수 구하기",
    p("쌓기나무 5개를 쌓아서 다음과 같은 모양을 만들었다. 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 뒤집을 수 없고 돌려서 같은 모양은 한 가지로 센다.)") + addOneFig(H72),
    `${a72.total}가지`,
    p("쌓기나무 1개를 더 놓을 수 있는 자리를 바닥에 놓는 경우와 쌓기나무 위에 올리는 경우로 나누어 찾습니다.") +
    p(`바닥에 붙이는 자리는 모두 ${a72.side}곳이고, 돌려 보아도 같아지는 모양이 없으므로 ${a72.side}가지입니다.`) +
    p(`쌓기나무 위에 올리는 자리는 쌓기나무가 놓인 4곳이고, 이것도 모두 다른 모양이므로 ${a72.top}가지입니다.`) +
    p(`따라서 새로운 모양은 모두 ${a72.side} + ${a72.top} = ${a72.total}(가지)입니다.`),
    { similarOf: "6-2-u3-e4-mission-4" });

  const H81 = [[0, 2], [1, 1], [1, 0]], a81 = addOne(H81);
  E(81, 127, "쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양의 가짓수 구하기",
    p("쌓기나무 5개를 쌓아서 오른쪽과 같은 모양을 만들었다. 옆이나 위에 쌓기나무 1개를 더 쌓아서 만들 수 있는 새로운 모양은 모두 몇 가지인가? (단, 뒤집을 수 없고 돌렸을 때 같은 모양은 한 가지로 센다.)") + addOneFig(H81),
    `${a81.total}가지`,
    p("쌓기나무 1개를 더 놓을 수 있는 자리를 바닥에 놓는 경우와 쌓기나무 위에 올리는 경우로 나누어 찾습니다.") +
    p(`바닥에 붙이는 자리는 모두 ${a81.side}곳이고, 돌려서 같아지는 모양이 없으므로 ${a81.side}가지입니다.`) +
    p(`쌓기나무 위에 올리는 자리는 쌓기나무가 놓인 4곳이고, 모두 다른 모양이므로 ${a81.top}가지입니다.`) +
    p(`따라서 새로운 모양은 모두 ${a81.side} + ${a81.top} = ${a81.total}(가지)입니다.`),
    { similarOf: "6-2-u3-e4-mission-4" });

  // ================= 확인학습 82: 블록 42개로 만든 모양에 필요한 양면테이프 =================
  // 위에서 본 칸마다 쌓인 개수(뒤줄부터, 왼쪽부터). 그림에서 보이지 않는 안쪽은 빈틈없이 채워져 있다고 본다.
  const H82 = [[6, 4, 2, 3, 1, 1], [4, 3, 2, 2, 1, 0], [3, 2, 2, 1, 0, 0], [2, 1, 1, 0, 0, 0], [1, 0, 0, 0, 0, 0]];
  const tape82 = (() => {
    const Rn = H82.length, Cn = H82[0].length, g = (r, c) => (r >= 0 && r < Rn && c >= 0 && c < Cn ? H82[r][c] : 0);
    let vert = 0, hx = 0, hy = 0;
    for (let r = 0; r < Rn; r += 1) for (let c = 0; c < Cn; c += 1) {
      if (g(r, c) > 0) vert += g(r, c) - 1;
      hx += Math.min(g(r, c), g(r, c + 1)); hy += Math.min(g(r, c), g(r + 1, c));
    }
    // 두 번째 방법: 블록 하나하나를 놓고 이웃한 쌍을 센다
    const set = new Set(heightsToCubes(H82).map(a => a.join(",")));
    let pairs = 0;
    heightsToCubes(H82).forEach(([r, c, z]) => { [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(([a, b, d]) => { if (set.has([r + a, c + b, z + d].join(","))) pairs += 1; }); });
    return { vert, hx, hy, total: vert + hx + hy, pairs, blocks: sumH(H82) };
  })();
  E(82, 127, "블록 42개로 만든 모양에서 필요한 양면테이프의 수 구하기",
    p("은찬이는 크기가 같은 정육면체 모양의 블록 42개로 다음과 같은 모양을 만들었다. 모양을 고정시키기 위해 블록의 두 면이 맞닿는 부분에 양면테이프를 한 장씩 붙이려고 한다. 양면테이프는 모두 몇 장 필요한가?") + iso(H82, { s: 20, max: 340 }),
    `${tape82.total}장`,
    p("풀이 기준: 그림에서 보이는 모양대로 위에서 본 칸마다 쌓인 블록의 수를 세어 표로 나타냅니다. 보이지 않는 안쪽에는 빈 곳이 없다고 봅니다.") +
    numView(H82, { cell: 30, label: "위에서 본 칸마다 쌓인 블록의 수(위쪽이 뒷줄)" }) +
    p(`칸마다 쌓인 블록의 수를 모두 더하면 ${tape82.blocks}개로 문제의 블록 수와 같습니다.`) +
    p(`위아래로 맞닿는 곳은 쌓인 칸마다 (쌓인 개수 − 1)곳이므로 모두 ${tape82.vert}곳입니다.`) +
    p(`옆으로 맞닿는 곳은 이웃한 두 칸 가운데 쌓인 개수가 더 적은 쪽만큼 생깁니다. 왼쪽과 오른쪽으로 이웃한 칸에서 ${tape82.hx}곳, 앞쪽과 뒤쪽으로 이웃한 칸에서 ${tape82.hy}곳입니다.`) +
    p(`따라서 양면테이프는 ${tape82.vert} + ${tape82.hx} + ${tape82.hy} = ${tape82.total}(장) 필요합니다.`));

  // ================= 확인학습 88: 쌓기나무 15개로 만든 모양의 색칠된 면의 수 =================
  const H88 = [[2, 2, 2], [2, 2, 2], [1, 1, 1]], pc88 = paintCounts(H88, true);
  E(88, 128, "쌓기나무로 만든 모양의 색칠된 면의 수가 같은 쌓기나무의 개수 구하기",
    p("쌓기나무 15개로 오른쪽과 같은 모양을 만들었다. 바닥 면을 포함한 모든 겉면에 색칠하였다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣어라.") + iso(H88, { s: 30, max: 260 }) + tbl([0, 1, 2, 3, 4, 5], ["", "", "", "", "", ""]),
    `색칠된 면의 수 0, 1, 2, 3, 4, 5개인 쌓기나무: ${pc88.slice(0, 6).join("개, ")}개`,
    p("풀이 기준: 위에서 본 모양의 칸마다 쌓은 개수를 세어 보면 뒤쪽 두 줄은 2개씩, 앞쪽 한 줄은 1개씩 쌓여 있습니다. 바닥에 닿은 면도 칠합니다.") +
    p("쌓기나무를 하나씩 보며 위, 아래, 앞, 뒤, 왼쪽, 오른쪽 중 겉으로 드러난 면의 수를 셉니다.") +
    p("앞줄 3개: 왼쪽·오른쪽 끝은 위, 아래, 앞, 옆면이 칠해져 4개, 가운데는 위, 아래, 앞면 3개입니다.") +
    p("가운데 줄 1층 3개: 아래와 끝의 옆면만 칠해져 2개, 1개, 2개입니다. 가운데 줄 2층 3개: 위와 앞면, 끝의 옆면을 세어 3개, 2개, 3개입니다.") +
    p("뒷줄 1층 3개: 아래, 뒷면과 끝의 옆면을 세어 3개, 2개, 3개이고, 2층 3개: 위, 뒷면과 끝의 옆면을 세어 3개, 2개, 3개입니다.") +
    p(`따라서 색칠된 면의 수가 0개, 1개, 2개, 3개, 4개, 5개인 쌓기나무는 각각 ${pc88.slice(0, 6).join("개, ")}개입니다. (합 ${pc88.slice(0, 6).reduce((a, b) => a + b, 0)}개)`),
    { answerVisual: tbl([0, 1, 2, 3, 4, 5], pc88.slice(0, 6)), similarOf: "6-2-u3-e3-example-1" });

  Object.assign(R, OUT);
})();
