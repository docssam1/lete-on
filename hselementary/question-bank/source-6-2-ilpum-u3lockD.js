// 2026-12-22: 일품 6-2 · 3단원 확인학습 잠금 문항 3차 풀이(묶음 u3lockD: 55~108번). 앞 파일들이 만든 같은 키를 hold 없이 덮어쓴다.
// 정답은 그림에서 읽은 치수·높이표를 프로그램으로 다시 계산해 두 번 확인했다. 도우미는 source-6-2-ilpum-pr3fixB.js 에서 복사했다.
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
  const SIM76 = "6-2-u3-t2-5";

  // ================= 이 묶음(u3lockD) 공통 =================
  const paintTbl = pc => tbl([0, 1, 2, 3, 4, 5], ["", "", "", "", "", ""]);
  const paintAns = pc => `색칠된 면의 수 0, 1, 2, 3, 4, 5개인 쌓기나무: ${pc.slice(0, 6).join("개, ")}개`;
  const paintSol = (pc, lead) => (lead || "") +
    p("쌓기나무를 하나씩 보며 위, 아래(바닥), 앞, 뒤, 왼쪽, 오른쪽 중 다른 쌓기나무와 맞닿지 않아 겉으로 드러난 면의 수를 셉니다.") +
    p(`색칠된 면의 수가 0개, 1개, 2개, 3개, 4개, 5개인 쌓기나무는 차례로 ${pc.slice(0, 6).join("개, ")}개입니다. (합 ${sumArr(pc.slice(0, 6))}개)`);
  // 높이표에서 칸마다 몇 개가 쌓였는지 글로 풀어 쓴다(뒤→앞 줄, 왼→오른 칸)
  const hText = H => H.map((row, i) => `${H.length > 1 ? (i === 0 ? "맨 뒤 줄" : i === H.length - 1 ? "맨 앞 줄" : `뒤에서 ${i + 1}째 줄`) : "한 줄"} (${row.join(", ")})`).join(", ");

  // ================= 확인학습 57: 보기의 설명대로 쌓는 가짓수 =================
  const fig57 = grid([[1, 1, 1], [0, 1, 0]], { dash: false, fill: "#fff", cell: 34, label: "위에서 본 모양 4칸" });
  const box57 = `<div style="border:1.5px dashed #444;border-radius:10px;padding:6px 12px;margin:8px auto;max-width:420px"><div style="display:inline-block;border:1px solid #444;border-radius:6px;padding:0 6px;font-size:14px;margin-bottom:4px">보기</div>` +
    `<div>• 오른쪽 4개의 빈칸에 쌓기나무 5개를 쌓아야 합니다.</div><div>• 오른쪽의 각 칸마다 적어도 한 개의 쌓기나무를 쌓아야 합니다.</div></div>`;
  let n57 = 0; for (let a = 1; a <= 5; a += 1) for (let b = 1; b <= 5; b += 1) for (let c = 1; c <= 5; c += 1) for (let d = 1; d <= 5; d += 1) if (a + b + c + d === 5) n57 += 1;
  E(57, 124, "보기의 설명대로 쌓기나무를 쌓아 만들 수 있는 모양의 가짓수 구하기",
    p("&lt;보기&gt;의 설명대로 쌓기나무를 쌓아 만들 수 있는 모양은 모두 몇 가지인가요?") + fig57 + box57,
    `${n57}가지`,
    p("4칸에 적어도 1개씩 쌓으면 4개를 쓰고, 남은 쌓기나무는 5 − 4 = 1(개)입니다.") +
    p(`남은 1개를 4칸 중 어느 한 칸에 더 쌓으면 되므로, 2개가 쌓이는 칸을 고르는 방법은 ${n57}가지입니다.`) +
    p(`따라서 만들 수 있는 모양은 모두 ${n57}가지입니다.`),
    { similarOf: "6-2-u3-e2-mission-6" });

  // ================= 확인학습 62: 보이지 않는 자리까지 생각한 최대·최소의 차 =================
  // 「최대」 기준(2026-12-22 사용자 결정, 실력 확인학습 34번과 같음): 앞의 쌓기나무에 완전히 가려지고, 다른 쌓기나무와 면이 맞닿아 이어지는 자리까지 센다.
  const maxTable = H => p("위에서 본 칸마다 가장 많이 쌓은 개수를 쓰면 다음과 같습니다(위쪽이 뒷줄).") + numView(H, { cell: 26, label: "위에서 본 칸마다 가장 많이 쌓은 쌓기나무의 수(위쪽이 뒷줄)" });
  // 높이표(뒤→앞 줄, 왼→오른 칸)
  const H62 = [[0, 1], [2, 3]], H62max = [[1, 0, 0], [1, 2, 1], [0, 2, 3]];
  E(62, 125, "오른쪽 모양과 같이 쌓기 위해 필요한 쌓기나무가 가장 많은 경우와 가장 적은 경우의 차 구하기",
    p("오른쪽 모양과 같이 쌓기 위해 필요한 쌓기나무가 가장 많은 경우와 가장 적은 경우의 쌓기나무 수의 차는 몇 개인가요?") + iso(H62, { s: 34, max: 200 }),
    `${sumH(H62max) - sumH(H62)}개`,
    p("그림에서 보이는 쌓기나무는 앞 왼쪽 2개, 앞 오른쪽(가장 높은 곳) 3개, 그 뒤 오른쪽 1개로 모두 2 + 3 + 1 = 6(개)입니다. 가장 적은 경우는 보이는 쌓기나무만 쓰는 경우이므로 6개입니다.") +
    p("가장 많은 경우는 앞의 쌓기나무에 완전히 가려져 보이지 않는 뒤쪽 자리에도 쌓기나무를 놓는 경우입니다. 3개짜리 기둥의 바로 뒤 칸에는 2개까지, 그 뒤 칸에는 1개까지 가려지고, 2개짜리 기둥의 바로 뒤 칸에는 1개까지 가려집니다.") +
    maxTable(H62max) +
    p(`보이지 않는 쌓기나무는 2 + 1 + 1 = 4(개)이므로 가장 많은 경우는 6 + 4 = ${sumH(H62max)}(개)입니다. 따라서 차는 ${sumH(H62max)} − ${sumH(H62)} = ${sumH(H62max) - sumH(H62)}(개)입니다.`),
    { similarOf: "6-2s-u3-practice-34-original" });

  // ================= 확인학습 67: 뒤쪽에 가려진 쌓기나무의 최소·최대 =================
  const H67 = [[0, 0, 2], [0, 0, 2], [2, 2, 2]], H67max = [[0, 0, 1, 0], [0, 0, 1, 2], [1, 1, 1, 2], [0, 2, 2, 2]];
  E(67, 125, "뒤쪽에 쌓인 쌓기나무가 보이지 않을 수 있을 때 쌓기나무의 최소·최대 개수 구하기",
    p("다음 쌓기나무 모양에서 뒤쪽에 쌓인 쌓기나무는 보이지 않을 수 있습니다. 쌓기나무가 가장 적게 사용될 때와 가장 많이 사용될 때 쌓기나무는 각각 몇 개인지 구하세요.") + iso(H67, { s: 34, max: 260 }),
    `가장 적을 때 ${sumH(H67)}개, 가장 많을 때 ${sumH(H67max)}개`,
    p(`보이는 쌓기나무는 2층으로 쌓은 기둥 5개이므로 2 × 5 = ${sumH(H67)}(개)입니다. 가장 적게 사용될 때는 ${sumH(H67)}개입니다.`) +
    p("가장 많이 사용될 때는 앞의 쌓기나무에 완전히 가려져 보이지 않는 뒤쪽 자리에도 쌓기나무를 놓습니다. 2개짜리 기둥 5개의 바로 뒤 칸에는 각각 1개까지 가려집니다. 2개를 쌓으면 윗면이 보이고, 가장 안쪽 칸에는 1개만 놓아도 두 벽 사이로 윗면이 보이므로 놓을 수 없습니다.") +
    maxTable(H67max) +
    p(`보이지 않는 쌓기나무는 5개이므로 가장 많이 사용될 때는 ${sumH(H67)} + 5 = ${sumH(H67max)}(개)입니다.`),
    { similarOf: "6-2s-u3-t21" });

  // ================= 확인학습 73: 평면으로 잘린 어두운 쌓기나무 =================
  // 앞(왼쪽) 면: 가로 5칸, 세로 4칸, 깊이 5칸. 어두운 칸 [열(왼쪽부터 0), 줄(위부터 0)]
  const dark73 = [[0, 1], [1, 1], [1, 2], [1, 3], [2, 3], [3, 0], [3, 1], [3, 2], [3, 3]];
  const L73 = 5, Hh73 = 4, W73 = 5;
  const cut73 = (() => { // 왼쪽 위 꼭짓점(나)에서 오른쪽 아래 꼭짓점(다)으로 가는 대각선이 안을 지나는 칸
    const out = []; for (let x = 0; x < L73; x += 1) for (let r = 0; r < Hh73; r += 1) {
      const y0 = x * Hh73 / L73, y1 = (x + 1) * Hh73 / L73; if (Math.max(y0, r) < Math.min(y1, r + 1) - 1e-9) out.push([x, r]);
    } return out; })();
  const cutDark73 = cut73.filter(([x, r]) => dark73.some(d => d[0] === x && d[1] === r)).length;
  const fig73 = box3(L73, W73, Hh73, { c: 30, fill: { top: "#fff", left: "#fff", right: "#b8b8b8" }, shadeFill: "#555",
    shade: { left: dark73, top: [0, 1, 2, 3, 4].map(y => [3, y]) },
    labels: [{ p: [0, W73, Hh73], t: "가", dy: -10, dot: true }, { p: [0, 0, Hh73], t: "나", dx: -16, dot: true }, { p: [L73, 0, 0], t: "다", dy: 20, dot: true }, { p: [L73, W73, 0], t: "라", dx: 16, dot: true }],
    label: "두 가지 색의 쌓기나무로 쌓은 직육면체와 점 가, 나, 다, 라", max: 300 });
  E(73, 126, "두 가지 색의 쌓기나무를 쌓아 놓고 네 점을 지나는 평면으로 잘랐을 때 잘린 쌓기나무의 개수 구하기",
    p("크기가 같은 두 가지 색의 정육면체 모양의 쌓기나무가 있습니다. 다음과 같이 쌓아 놓고 점 가, 나, 다, 라를 지나는 평면으로 잘랐을 때, 어두운 색 쌓기나무 중에서 잘린 면이 있는 쌓기나무는 모두 몇 개인가요? (단, 한 면에 있는 어두운 색 쌓기나무는 반대편 끝까지 모두 어두운 색이다.)") + fig73,
    `${cutDark73 * W73}개`,
    p("풀이 기준: 쌓기나무 안쪽을 지나며 잘린 것만 잘린 것으로 셉니다(모서리나 꼭짓점만 닿은 것은 세지 않습니다).") +
    p("쌓은 모양은 앞(왼쪽 면) 가로 5개, 높이 4개이고 뒤로 5줄입니다. 왼쪽 면의 어두운 쌓기나무는 뒤쪽 끝까지 모두 어두운 색입니다.") +
    p("점 가, 나를 잇는 모서리와 점 다, 라를 잇는 모서리는 모두 뒤쪽으로 뻗어 있으므로, 자르는 평면은 뒤로 한 줄씩 갈 때마다 같은 모양으로 쌓기나무를 자릅니다.") +
    p(`왼쪽 면에서 나(왼쪽 위)와 다(오른쪽 아래)를 잇는 선은 ${cut73.length}개의 쌓기나무 안을 지나고, 그중 어두운 색은 ${cutDark73}개입니다.`) +
    p(`뒤로 ${W73}줄이 모두 같으므로 ${cutDark73} × ${W73} = ${cutDark73 * W73}(개)입니다.`),
    { similarOf: "6-2-u3-e4-mission-1" });

  // ================= 확인학습 74, 76, 79: 실력과 같은 문제 =================
  COPY(74, 126, "검은색 쌓기나무가 있는 줄을 반대편 끝까지 뺐을 때 검은색 쌓기나무의 개수 구하기", "6-2s-u3-practice-63-original", "6-2-u3-e4-example-3");
  COPY(76, 127, "색칠된 쌓기나무와 면이 맞닿아 있는 쌓기나무의 개수 구하기", "6-2s-u3-practice-65-original", SIM76);
  COPY(79, 127, "유리 상자로 만든 직육면체를 직사각형 CFGD의 정면에서 본 모양 그리기", "6-2s-u3-t37", "6-2-u3-e4-mission-6");

  // ================= 확인학습 86: 쌓기나무 8개로 만든 모양 =================
  const H86 = [[1, 1], [2, 2], [1, 1]], pc86 = paintCounts(H86, true);
  E(86, 128, "쌓기나무 8개로 만든 모양에서 색칠된 면의 수가 같은 쌓기나무의 개수 구하기",
    p("쌓기나무 8개로 오른쪽과 같은 모양을 만든 후, 바닥면을 포함한 모든 겉면에 색칠을 하였습니다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣으세요.") + iso(H86, { s: 34, max: 230 }) + paintTbl(),
    paintAns(pc86),
    p("풀이 기준: 그림에 보이는 쌓기나무는 7개이므로 나머지 1개는 가운데 줄 왼쪽 기둥 뒤의 보이지 않는 자리(맨 뒤 줄 왼쪽)에 있습니다.") +
    p(`위에서 보아 칸마다 쌓인 개수는 ${hText(H86)}이고 모두 ${sumH(H86)}개입니다.`) +
    paintSol(pc86),
    { answerVisual: tbl([0, 1, 2, 3, 4, 5], pc86.slice(0, 6)), similarOf: "6-2-u3-e3-example-1" });

  // ================= 이 묶음 그림 도우미 =================
  // 바닥 칸 위에 띄워 그린 쌓기나무(원본처럼 바닥 칸과 점선을 함께 그림)
  function floatIso(H, o) {
    o = o || {};
    const s = o.s || 30, w = s * 0.866, hs = s * 0.5, zs = s * (o.zk || 1), lift = o.lift || 2;
    const P = (r, c, z) => [(c - r) * w, (r + c) * hs - z * zs];
    const cubes = [];
    H.forEach((row, r) => row.forEach((v, c) => { for (let z = 0; z < v; z += 1) cubes.push([r, c, z + lift]); }));
    const list = cubes.sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]) || a[2] - b[2]);
    const cells = []; H.forEach((row, r) => row.forEach((v, c) => { if (v > 0) cells.push([r, c]); }));
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    const upd = q => { minX = Math.min(minX, q[0]); maxX = Math.max(maxX, q[0]); minY = Math.min(minY, q[1]); maxY = Math.max(maxY, q[1]); };
    list.forEach(([r, c, z]) => [[r, c, z + 1], [r + 1, c, z], [r, c + 1, z], [r + 1, c + 1, z], [r + 1, c, z + 1], [r + 1, c + 1, z + 1], [r, c + 1, z + 1]].forEach(t => upd(P(...t))));
    cells.forEach(([r, c]) => [[r, c, 0], [r + 1, c, 0], [r, c + 1, 0], [r + 1, c + 1, 0]].forEach(t => upd(P(...t))));
    const pad = 8, ox = pad - minX, oy = pad - minY;
    const sh = q => [q[0] + ox, q[1] + oy];
    const st = "stroke:#222;stroke-width:1px;stroke-linejoin:round;";
    let b = "";
    cells.forEach(([r, c]) => { b += poly([P(r, c, 0), P(r, c + 1, 0), P(r + 1, c + 1, 0), P(r + 1, c, 0)].map(sh), "fill:#fff;stroke:#222;stroke-width:1.1px"); });
    (o.drops || []).forEach(([r, c]) => { const a = sh(P(r, c, lift)), d = sh(P(r, c, 0)); b += L(a[0], a[1], d[0], d[1], "stroke:#222;stroke-width:1.1px;stroke-dasharray:3 2.5"); });
    list.forEach(([r, c, z]) => {
      const pal = PAL.n;
      const a = sh(P(r, c, z + 1)), bq = sh(P(r, c + 1, z + 1)), cq = sh(P(r + 1, c + 1, z + 1)), dq = sh(P(r + 1, c, z + 1));
      const c0 = sh(P(r + 1, c + 1, z)), d0 = sh(P(r + 1, c, z)), b0 = sh(P(r, c + 1, z));
      b += poly([a, bq, cq, dq], `fill:${pal.top};${st}`) + poly([dq, cq, c0, d0], `fill:${pal.left};${st}`) + poly([cq, bq, b0, c0], `fill:${pal.right};${st}`);
    });
    const W = maxX - minX + pad * 2, Ht = maxY - minY + pad * 2;
    return svg(W, Ht, o.label || "바닥 칸 위에 띄워 그린 쌓기나무 모양", b, Math.min(o.max || 300, W * 1.25));
  }
  // 앞에서 비스듬히 본 한 줄 쌓기나무(앞면 정사각형 + 윗면·오른쪽 면)
  function obliqueRow(hs, o) {
    o = o || {};
    const a = o.a || 30, d = a * 0.42, dy = a * 0.32, n = hs.length, top = Math.max(...hs);
    const W = n * a + d + 12, Ht = top * a + dy + 12, x0 = 6, yb = Ht - 6;
    const st = "stroke:#222;stroke-width:1.1px;stroke-linejoin:round;";
    let b = "";
    for (let c = 0; c < n; c += 1) for (let z = 0; z < hs[c]; z += 1) {
      const x = x0 + c * a, y = yb - (z + 1) * a;
      b += poly([[x + a, y], [x + a + d, y - dy], [x + a + d, y + a - dy], [x + a, y + a]], `fill:#8a8a8a;${st}`);
      b += poly([[x, y], [x + d, y - dy], [x + a + d, y - dy], [x + a, y]], `fill:#e4e4e4;${st}`);
      b += poly([[x, y], [x + a, y], [x + a, y + a], [x, y + a]], `fill:#b4b4b4;${st}`);
    }
    return svg(W, Ht, o.label || "앞에서 비스듬히 본 쌓기나무 모양", b, o.max || Math.round(W * 1.2));
  }
  const cubeTotal = H => sumH(H);
  // 직육면체 L×W×H(왼쪽 면 가로 L, 오른쪽 면 가로 W)를 높이표로
  const boxH = (L, W, Hh) => Array.from({ length: W }, () => new Array(L).fill(Hh));
  const paintLead = H => p(`위에서 보아 칸마다 쌓인 개수는 ${hText(H)}이고 모두 ${sumH(H)}개입니다.`);

  // ================= 확인학습 55: 보이는 모양대로 쌓을 때 최소 개수 =================
  const H55 = [[3, 2], [2, 3], [0, 1]];
  E(55, 124, "그림과 같이 쌓을 때 필요한 쌓기나무의 최소 개수 구하기",
    p("오른쪽과 같이 쌓을 때 필요한 쌓기나무는 적어도 몇 개인가요?") + iso(H55, { s: 30, max: 190 }),
    `${sumH(H55)}개`,
    p("풀이 기준: 그림에 보이는 쌓기나무만 있고, 보이지 않는 자리는 비어 있다고 생각할 때가 가장 적습니다.") +
    p("맨 앞의 낮은 쌓기나무는 1개입니다. 그 바로 뒤 줄에는 3층 기둥과 그 왼쪽의 2층 기둥이 있습니다.") +
    p("맨 뒤 줄에는 3층 기둥(가장 높은 곳)과 그 오른쪽의 2층 기둥이 있습니다. 쌓기나무는 아래부터 쌓아야 하므로 보이는 기둥은 바닥까지 모두 채워져 있어야 합니다.") +
    p(`따라서 적어도 1 + (2 + 3) + (3 + 2) = ${sumH(H55)}(개)가 필요합니다.`),
    { similarOf: "6-2s-u3-practice-34-original" });

  // ================= 확인학습 91~97: 색칠된 면의 수 =================
  const H91 = [[5, 5, 5], [5, 5, 5], [5, 5, 5], [3, 3, 3], [3, 3, 3]], pc91 = paintCounts(H91, true);
  E(91, 129, "계단 모양 직육면체에 색칠했을 때 색칠된 면이 2개, 0개인 쌓기나무 수 구하기",
    p("오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥 면을 포함한 모든 면에 색을 칠하였습니다. 색칠된 면의 수가 2개인 쌓기나무와 0개인 쌓기나무는 각각 몇 개인가요?") + iso(H91, { s: 22, max: 230, color: () => "lt" }),
    `2개인 것 ${pc91[2]}개, 0개인 것 ${pc91[0]}개`,
    p("쌓은 모양은 가로 3줄이고, 앞쪽 2줄은 3층, 뒤쪽 3줄은 5층입니다.") + paintLead(H91) +
    p("쌓기나무를 하나씩 보며 위, 아래(바닥), 앞, 뒤, 왼쪽, 오른쪽 중 다른 쌓기나무와 맞닿지 않은 면의 수를 셉니다.") +
    p(`색칠된 면이 2개인 쌓기나무는 ${pc91[2]}개, 한 면도 색칠되지 않은 쌓기나무는 ${pc91[0]}개입니다.`),
    { similarOf: "6-2s-u3-practice-43-original" });

  const boxes92 = [["가", 7, 6, 3], ["나", 4, 3, 8], ["다", 9, 2, 5]];
  const two92 = boxes92.map(([, L, W, Hh]) => paintCounts(boxH(L, W, Hh), true)[2]);
  E(92, 129, "직육면체 모양 가, 나, 다에서 색칠된 면이 2개인 쌓기나무 수 구하기",
    p("다음 그림과 같이 쌓기나무를 직육면체 모양 가, 나, 다로 쌓은 후, 각 도형을 바닥 면을 포함한 모든 면에 색을 칠하였습니다. 이때, 색칠된 면이 2개인 쌓기나무의 개수를 가, 나, 다 각각 써 보세요.") +
    wrapRow(boxes92.map(([n, L, W, Hh]) => cap(n, box3(L, W, Hh, { c: 15, fill: { top: "#fff", left: "#f1f1f1", right: "#d9d9d9" }, label: `직육면체 ${n}` })))),
    boxes92.map(([n], i) => `${n} ${two92[i]}개`).join(", "),
    p("색칠된 면이 2개인 쌓기나무는 모서리에 놓이고 꼭짓점이 아닌 것입니다. 직육면체의 모서리는 같은 길이끼리 4개씩 3종류이므로, 각 모서리에서 양 끝 꼭짓점 2개를 뺀 수에 4를 곱해 더합니다.") +
    boxes92.map(([n, L, W, Hh], i) => p(`${n}: 가로 ${L}개, 세로 ${W}개, 높이 ${Hh}개이므로 (${L} − 2) × 4 + (${W} − 2) × 4 + (${Hh} − 2) × 4 = ${two92[i]}(개)`)).join(""),
    { similarOf: "6-2s-u3-practice-43-original" });

  const boxes93 = [["가", 4, 6, 5], ["나", 3, 6, 7]];
  const zero93 = boxes93.map(([, L, W, Hh]) => paintCounts(boxH(L, W, Hh), true)[0]);
  const more93 = zero93[0] > zero93[1] ? "가" : "나";
  E(93, 129, "직육면체 모양 가, 나에서 색칠되지 않은 쌓기나무 수 비교하기",
    p("다음 그림과 같이 쌓기나무를 직육면체 모양 가, 나로 쌓은 후, 각 도형을 바닥 면을 포함한 모든 면에 색을 칠하였습니다. 이때, 가, 나 중에서 색칠된 면이 0개인 쌓기나무는 어느 쪽이 몇 개 더 많은가요?") +
    wrapRow(boxes93.map(([n, L, W, Hh]) => cap(n, box3(L, W, Hh, { c: 17, fill: { top: "#fff", left: "#f1f1f1", right: "#d9d9d9" }, label: `직육면체 ${n}` })))),
    `${more93}가 ${Math.abs(zero93[0] - zero93[1])}개 더 많습니다.`,
    p("한 면도 색칠되지 않은 쌓기나무는 겉에 드러나지 않은 안쪽 쌓기나무로, 가로·세로·높이에서 각각 2개씩 뺀 직육면체 모양입니다.") +
    boxes93.map(([n, L, W, Hh], i) => p(`${n}: 가로 ${L}개, 세로 ${W}개, 높이 ${Hh}개이므로 (${L} − 2) × (${W} − 2) × (${Hh} − 2) = ${zero93[i]}(개)`)).join("") +
    p(`${zero93[0]}개와 ${zero93[1]}개이므로 ${more93}가 ${Math.abs(zero93[0] - zero93[1])}개 더 많습니다.`),
    { similarOf: "6-2s-u3-practice-43-original" });

  const H94 = [[2, 2, 3, 3], [2, 2, 3, 3], [2, 2, 3, 3]], pc94 = paintCounts(H94, true);
  E(94, 129, "한쪽이 낮은 직육면체 모양에서 색칠된 면이 1개인 쌓기나무 수 구하기",
    p("오른쪽 그림과 같이 쌓기나무를 직육면체 모양으로 쌓은 후, 바닥 면을 포함한 모든 면에 색을 칠하였습니다. 색칠된 면의 수가 1개인 쌓기나무는 몇 개인가요?") + iso(H94, { s: 30, max: 220 }),
    `${pc94[1]}개`,
    p("풀이 기준: 그림에서 왼쪽 2줄은 2층, 오른쪽 2줄은 3층이고, 앞뒤로 3줄입니다.") + paintLead(H94) +
    p("쌓기나무를 하나씩 보며 다른 쌓기나무와 맞닿지 않은 면의 수를 셉니다.") +
    p(`색칠된 면이 1개인 쌓기나무는 ${pc94[1]}개입니다.`),
    { similarOf: "6-2-u3-e3-exploration" });

  const H95 = [[1, 2, 2, 1], [1, 1, 1, 1]], pc95 = paintCounts(H95, true);
  E(95, 129, "쌓기나무 10개로 만든 모양에서 색칠된 면이 2개인 쌓기나무 수 구하기",
    p("쌓기나무 10개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였습니다. 색칠된 면의 수가 2개인 쌓기나무는 모두 몇 개인가요?") + iso(H95, { s: 30, max: 230 }),
    `${pc95[2]}개`,
    p("1층은 가로 4개, 앞뒤 2줄로 8개이고, 뒤쪽 줄 가운데 2개 위에 2층이 1개씩 있습니다.") + paintLead(H95) +
    p(`쌓기나무마다 맞닿지 않은 면을 세면, 색칠된 면이 2개인 쌓기나무는 ${pc95[2]}개입니다.`),
    { similarOf: "6-2-u3-e3-example-1" });

  const H96 = [[1, 2, 3, 3, 2, 1]], pc96 = paintCounts(H96, true);
  E(96, 129, "쌓기나무 12개로 만든 계단 모양에서 색칠된 면이 3개인 쌓기나무 수 구하기",
    p("쌓기나무 12개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였습니다. 색칠된 면의 수가 3개인 쌓기나무는 모두 몇 개인가요?") + obliqueRow(H96[0], { a: 30, max: 240 }),
    `${pc96[3]}개`,
    p("한 줄로 놓은 모양이므로 모든 쌓기나무의 앞면과 뒷면은 색칠됩니다. 1층 6개, 2층 4개, 3층 2개입니다.") +
    p("앞, 뒤를 뺀 나머지 면(위, 바닥, 왼쪽, 오른쪽) 중 1개만 드러난 쌓기나무가 색칠된 면이 3개인 쌓기나무입니다.") +
    p("1층에서 양 끝을 뺀 가운데 4개는 앞, 뒤, 바닥만 색칠되어 3개입니다. 2층 가운데 2개는 앞, 뒤만 색칠되고, 나머지 쌓기나무는 위나 옆이 더 드러나 4개 이상 색칠됩니다.") + p(`따라서 색칠된 면이 3개인 쌓기나무는 ${pc96[3]}개입니다.`),
    { similarOf: "6-2-u3-e3-example-1" });

  const H97 = [[4, 4, 3, 3, 1], [4, 4, 3, 3, 1], [4, 4, 3, 3, 1], [4, 4, 3, 3, 1]], pc97 = paintCounts(H97, true);
  E(97, 129, "쌓기나무 60개로 만든 계단 모양에서 색칠된 면의 수별 쌓기나무 수 구하기",
    p("오른쪽 그림과 같이 쌓기나무 60개를 사용하여 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였습니다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣으세요.") + iso(H97, { s: 20, max: 250 }) + paintTbl(),
    paintAns(pc97),
    p("계단은 앞뒤로 4줄이고, 왼쪽부터 4층 2줄, 3층 2줄, 1층 1줄입니다.") + paintLead(H97) + paintSol(pc97),
    { answerVisual: tbl([0, 1, 2, 3, 4, 5], pc97.slice(0, 6)), similarOf: "6-2-u3-e3-exploration" });

  // ================= 확인학습 100~108 =================
  const H100 = [[3, 2, 2], [1, 2, 2], [1, 1, 1]], pc100 = paintCounts(H100, true);
  E(100, 130, "쌓기나무 15개로 만든 모양에서 색칠된 면의 수별 쌓기나무 수 구하기",
    p("쌓기나무 15개로 다음과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였습니다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣으세요.") + iso(H100, { s: 28, max: 210 }) + paintTbl(),
    paintAns(pc100), paintLead(H100) + paintSol(pc100),
    { answerVisual: tbl([0, 1, 2, 3, 4, 5], pc100.slice(0, 6)), similarOf: "6-2-u3-e3-example-1" });

  const H101 = [[2, 1], [3, 2], [2, 1]], pc101 = paintCounts(H101, true);
  E(101, 130, "바닥 칸 위에 쌓은 쌓기나무 11개 모양에서 색칠된 면의 수별 쌓기나무 수 구하기",
    p("쌓기나무 11개로 다음과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였습니다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣으세요.") +
    floatIso(H101, { s: 28, lift: 2, drops: [[3, 0], [3, 2], [2, 2], [0, 2]], max: 180 }) + paintTbl(),
    paintAns(pc101), paintLead(H101) + paintSol(pc101),
    { answerVisual: tbl([0, 1, 2, 3, 4, 5], pc101.slice(0, 6)), similarOf: "6-2-u3-e3-example-1" });

  const H102 = [[2, 2], [3, 0], [1, 1]], pc102 = paintCounts(H102, true);
  E(102, 130, "바닥 칸 위에 쌓은 쌓기나무 9개 모양에서 색칠된 면의 수별 쌓기나무 수 구하기",
    p("쌓기나무 9개로 다음과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였습니다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣으세요.") +
    floatIso(H102, { s: 28, lift: 2, drops: [[3, 0], [3, 2], [2, 2], [1, 2], [0, 2]], max: 180 }) + paintTbl(),
    paintAns(pc102), paintLead(H102) + paintSol(pc102),
    { answerVisual: tbl([0, 1, 2, 3, 4, 5], pc102.slice(0, 6)), similarOf: "6-2-u3-e3-example-1" });

  const H103 = [[3, 3], [2, 1], [1, 0]], pc103 = paintCounts(H103, true);
  E(103, 130, "쌓기나무 10개로 만든 계단 모양에서 색칠된 면이 3개인 쌓기나무 수 구하기",
    p("쌓기나무 10개로 다음과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였습니다. 색칠된 면의 수가 3개인 쌓기나무의 개수를 구하세요.") + iso(H103, { s: 30, max: 200 }),
    `${pc103[3]}개`,
    paintLead(H103) + p(`쌓기나무마다 맞닿지 않은 면을 세면, 색칠된 면이 3개인 쌓기나무는 ${pc103[3]}개입니다.`),
    { similarOf: "6-2-u3-e3-example-1" });

  const H104 = [[5, 4, 2], [4, 3, 1], [3, 2, 0]], pc104 = paintCounts(H104, true);
  E(104, 131, "쌓기나무 24개로 만든 모양에서 색칠된 면의 수별 쌓기나무 수 구하기",
    p("쌓기나무 24개로 오른쪽과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였습니다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣으세요.") + iso(H104, { s: 26, max: 200 }) + paintTbl(),
    paintAns(pc104), paintLead(H104) + paintSol(pc104),
    { answerVisual: tbl([0, 1, 2, 3, 4, 5], pc104.slice(0, 6)), similarOf: "6-2-u3-e3-example-1" });

  const H106 = [[4, 3, 2], [1, 3, 0]], pc106 = paintCounts(H106, true);
  E(106, 131, "쌓기나무 13개로 만든 모양에서 색칠된 면이 4개인 쌓기나무 수 구하기",
    p("쌓기나무 13개로 다음과 같은 모양을 만든 후, 바닥 면을 포함한 모든 겉면에 색칠하였습니다. 색칠된 면의 수가 4개인 쌓기나무의 개수를 구하세요.") + iso(H106, { s: 28, max: 190 }),
    `${pc106[4]}개`,
    paintLead(H106) + p(`쌓기나무마다 맞닿지 않은 면을 세면, 색칠된 면이 4개인 쌓기나무는 ${pc106[4]}개입니다.`),
    { similarOf: "6-2-u3-e3-example-1" });

  const H107 = [[0, 2, 1], [1, 1, 0], [0, 2, 1], [0, 1, 0]], pc107 = paintCounts(H107, true);
  E(107, 131, "바닥 칸 위에 쌓은 쌓기나무 9개 입체도형에서 색칠된 면의 수별 쌓기나무 수 구하기",
    p("쌓기나무 9개를 이용하여 오른쪽과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였습니다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣으세요.") +
    floatIso(H107, { s: 26, lift: 2, drops: [[4, 1], [4, 2], [3, 2], [3, 3], [2, 3], [1, 3], [0, 3]], max: 200 }) + paintTbl(),
    paintAns(pc107),
    p("아래 바닥 칸은 쌓기나무가 놓인 자리 7칸을 나타냅니다. 그림에서 보이는 쌓기나무는 8개이므로, 나머지 1개는 2층 기둥 뒤에 가려진 칸에 1개 놓여 있습니다.") +
    paintLead(H107) + paintSol(pc107),
    { answerVisual: tbl([0, 1, 2, 3, 4, 5], pc107.slice(0, 6)), similarOf: "6-2s-u3-t23" });

  const H108 = [[0, 0, 1], [3, 2, 2], [3, 2, 2]], pc108 = paintCounts(H108, true);
  E(108, 131, "바닥 칸 위에 쌓은 쌓기나무 15개 입체도형에서 색칠된 면의 수별 쌓기나무 수 구하기",
    p("쌓기나무 15개를 이용하여 오른쪽과 같은 입체도형을 만들고, 바닥 면을 포함한 모든 겉면에 색칠하였습니다. 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써넣으세요.") +
    floatIso(H108, { s: 26, lift: 2, drops: [[3, 0], [3, 2], [3, 3], [0, 3]], max: 200 }) + paintTbl(),
    paintAns(pc108),
    p("아래 바닥 칸은 쌓기나무가 놓인 자리 7칸을 나타냅니다.") + paintLead(H108) + paintSol(pc108),
    { answerVisual: tbl([0, 1, 2, 3, 4, 5], pc108.slice(0, 6)), similarOf: "6-2s-u3-t23" });

  Object.assign(R, OUT);
})();
