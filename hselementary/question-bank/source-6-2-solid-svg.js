(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.HSE62_SOLID = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  // 6-2 심화 3단원 쌓기나무 입체그림을 배치 데이터에서 SVG로 그린다.
  // heights: 뒤 → 앞 줄, 왼쪽 → 오른쪽 칸의 쌓은 개수. 위·앞·오른쪽 옆면이 보인다.
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const f = n => Math.round(n * 100) / 100;
  const INK = "#111";
  const FILLS = {
    white: { top: "#ffffff", front: "#ffffff", right: "#ffffff" },
    gray: { top: "#e4e4e4", front: "#cfcfcf", right: "#b4b4b4" },
    iso: { top: "#e9e9e9", front: "#bdbdbd", right: "#8f8f8f" },
    dark: { top: "#2a2a2a", front: "#141414", right: "#000000" },
    black: { top: "#4a4a4a", front: "#1c1c1c", right: "#000000" },
    stripe: { top: "#9a9a9a", front: "#8a8a8a", right: "#4a4a4a" },
    pale: { top: "#ffffff", front: "#f1f1f1", right: "#cdcdcd" }
  };
  function projector(kind, s, depth) {
    if (kind === "iso") {
      const c = 0.866 * s, h = 0.5 * s;
      return (x, y, d) => [c * (x + d), h * (x - d) - s * y];
    }
    const dx = (depth ? depth[0] : 0.34) * s, dy = (depth ? depth[1] : 0.3) * s;
    return (x, y, d) => [s * x + dx * d, -s * y - dy * d];
  }
  function poly(points, fill, stroke, width) {
    return `<polygon points="${points.map(p => `${f(p[0])},${f(p[1])}`).join(" ")}" fill="${fill}" stroke="${stroke || INK}" stroke-width="${width}" stroke-linejoin="round"/>`;
  }
  // 한 입체를 그린다. 반환: {body,width,height,bb,P}. P(x,y,d)는 최종 좌표.
  function solid(o) {
    const h = o.heights, rows = h.length, cols = h[0].length, s = o.cell || 30, kind = o.kind || "iso";
    const P0 = projector(kind, s, o.depth), sw = o.stroke || Math.max(1, s / 22);
    const cells = [];
    for (let z = 0; z < rows; z++) for (let x = 0; x < cols; x++) for (let y = 0; y < h[z][x]; y++) cells.push({ x, y, z, d: rows - 1 - z });
    cells.sort((a, b) => (a.x + a.y - a.d) - (b.x + b.y - b.d) || a.x - b.x || a.y - b.y || b.d - a.d);
    const maxH = Math.max(...h.flat());
    const drop = o.floor ? (o.floor.drop ?? 1.8) : 0;
    // 범위 계산
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    const take = p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); };
    for (const c of cells) for (const [dx, dy, dd] of [[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]]) take(P0(c.x + dx, c.y + dy, c.d + dd));
    if (o.floor) for (const [px, pd] of [[0,0],[cols,0],[cols,rows],[0,rows]]) take(P0(px, -drop, pd));
    const m = o.margin || {}, ml = m.l ?? 6, mt = m.t ?? 6, mr = m.r ?? 6, mb = m.b ?? 6;
    const ox = ml - x0, oy = mt - y0;
    const P = (x, y, d) => { const p = P0(x, y, d); return [p[0] + ox, p[1] + oy]; };
    const out = [];
    if (o.floor) {
      const dash = `stroke-dasharray="${f(s / 8)} ${f(s / 8)}"`, line = (a, b) => `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${INK}" stroke-width="${f(sw * 0.8)}" ${dash}/>`;
      for (const [px, pd] of [[0,0],[cols,0],[cols,rows]]) out.push(line(P(px, 0, pd), P(px, -drop, pd)));
      for (let i = 0; i <= cols; i++) out.push(line(P(i, -drop, 0), P(i, -drop, rows)));
      for (let j = 0; j <= rows; j++) out.push(line(P(0, -drop, j), P(cols, -drop, j)));
    }
    const fillOf = (face, c) => {
      const scheme = (o.scheme && o.scheme(face, c)) || "white";
      return typeof scheme === "string" ? FILLS[scheme][face] : scheme[face];
    };
    for (const c of cells) {
      const { x, y, d } = c;
      const topVisible = y === h[c.z][x] - 1 || true;
      const C3 = {
        top: [[x, y + 1, d], [x + 1, y + 1, d], [x + 1, y + 1, d + 1], [x, y + 1, d + 1]],
        front: [[x, y, d], [x + 1, y, d], [x + 1, y + 1, d], [x, y + 1, d]],
        right: [[x + 1, y, d], [x + 1, y, d + 1], [x + 1, y + 1, d + 1], [x + 1, y + 1, d]]
      };
      const parts = ["top", "front", "right"].map(face => {
        let svg = poly(C3[face].map(p => P(p[0], p[1], p[2])), fillOf(face, c), INK, sw);
        if (o.faceLines) for (const [a, b] of o.faceLines(face, C3[face], c)) {
          const pa = P(a[0], a[1], a[2]), pb = P(b[0], b[1], b[2]);
          svg += `<line x1="${f(pa[0])}" y1="${f(pa[1])}" x2="${f(pb[0])}" y2="${f(pb[1])}" stroke="${INK}" stroke-width="${f(o.lineWidth || sw * 2)}" stroke-linecap="round"/>`;
        }
        return svg;
      });
      out.push(`<g data-cell="${x},${y},${c.z}"${o.markDark && o.markDark(c) ? ' data-dark="1"' : ""}>${parts.join("")}</g>`);
    }
    for (const lb of o.labels || []) {
      const top = h[lb.z][lb.x] - 1, d = rows - 1 - lb.z;
      const c = [P(lb.x, top + 1, d), P(lb.x + 1, top + 1, d), P(lb.x + 1, top + 1, d + 1), P(lb.x, top + 1, d + 1)];
      const cx = (c[0][0] + c[2][0]) / 2 + (lb.dx || 0), cy = (c[0][1] + c[2][1]) / 2 + (lb.dy || 0), r = (lb.r || s * 0.26);
      out.push(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="#fff" stroke="${INK}" stroke-width="${f(sw * 0.8)}"/>` +
        `<text x="${f(cx)}" y="${f(cy + r * 0.38)}" text-anchor="middle" font-size="${f(r * 1.25)}" fill="${INK}" font-family="inherit">${esc(lb.text)}</text>`);
    }
    const width = x1 - x0 + ml + mr, height = y1 - y0 + mt + mb;
    const bb = { x0: ml, y0: mt, x1: ml + x1 - x0, y1: mt + y1 - y0 };
    return { body: out.join(""), width, height, bb, P, s, sw };
  }
  function arrow(a, b, o = {}) {
    const w = o.width || 1.3, L = o.head || 7, dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
    const p1 = [b[0] - ux * L + uy * L * 0.42, b[1] - uy * L - ux * L * 0.42], p2 = [b[0] - ux * L - uy * L * 0.42, b[1] - uy * L + ux * L * 0.42];
    return `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0] - ux * L * 0.5)}" y2="${f(b[1] - uy * L * 0.5)}" stroke="${INK}" stroke-width="${w}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}/>` +
      `<polygon points="${f(b[0])},${f(b[1])} ${f(p1[0])},${f(p1[1])} ${f(p2[0])},${f(p2[1])}" fill="${INK}"/>`;
  }
  function text(x, y, t, o = {}) {
    return `<text x="${f(x)}" y="${f(y)}" text-anchor="${o.anchor || "middle"}" font-size="${o.size || 14}" font-weight="${o.weight || 400}" fill="${o.fill || INK}" font-family="inherit">${esc(t)}</text>`;
  }
  // 위·앞·옆 같은 방향 글자: 괄호 글자 또는 둥근 배지
  function badge(cx, cy, t, o = {}) {
    const size = o.size || 14, w = (o.w || size * 1.9), h = o.h || size * 1.5;
    const shape = o.circle ? `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(o.r || size * 0.95)}" fill="${o.fill || "#bdbdbd"}"/>` :
      `<rect x="${f(cx - w / 2)}" y="${f(cy - h / 2)}" width="${f(w)}" height="${f(h)}" rx="${f(h * 0.28)}" fill="${o.fill || "#bdbdbd"}"/>`;
    return shape + text(cx, cy + size * 0.36, t, { size, weight: 600, fill: o.color || INK });
  }
  // 주어진 크기의 svg 한 장으로 묶는다
  function wrap(w, h, body, o = {}) {
    return `<svg class="${o.cls || "source62-solid"}"${o.attrs ? " " + o.attrs : ""} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(w)} ${f(h)}" width="${f(w)}" height="${f(h)}" role="img" aria-label="${esc(o.label || "쌓기나무 입체 그림")}">${body}</svg>`;
  }
  // 모눈 칸에 모양을 나타내는 상자.
  // o: {cols,rows,cell,filled(r,c)->bool,outer:"solid"|"dashed",inner:"dashed"|"dotted"|"solid",fill,label:{text,pos:"below"|"above",badge},label2}
  function viewBox(o) {
    const cols = o.cols, rows = o.rows, c = o.cell || 24, pad = 4;
    const top = o.top ?? 0, left = o.left ?? 0, right = o.right ?? 0, bottom = o.bottom ?? 0;
    const w = cols * c + pad * 2 + left + right, h = rows * c + pad * 2 + top + bottom, X = pad + left, Y = pad + top, out = [];
    if (o.filled) for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) if (o.filled(r, q)) {
      out.push(`<rect class="stack-view-cell" data-r="${r}" data-c="${q}" x="${X + q * c}" y="${Y + r * c}" width="${c}" height="${c}" fill="${o.fill || "#8e8e8e"}" stroke="${INK}" stroke-width="1.6"/>`);
    }
    const dash = o.inner === "dotted" ? "1.5 2.5" : o.inner === "solid" ? "" : "4 3";
    const da = dash ? ` stroke-dasharray="${dash}"` : "";
    for (let q = 1; q < cols; q++) out.push(`<line x1="${X + q * c}" y1="${Y}" x2="${X + q * c}" y2="${Y + rows * c}" stroke="${INK}" stroke-width="0.9"${da}/>`);
    for (let r = 1; r < rows; r++) out.push(`<line x1="${X}" y1="${Y + r * c}" x2="${X + cols * c}" y2="${Y + r * c}" stroke="${INK}" stroke-width="0.9"${da}/>`);
    if (o.filled) for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) if (o.filled(r, q)) {
      out.push(`<rect x="${X + q * c}" y="${Y + r * c}" width="${c}" height="${c}" fill="none" stroke="${INK}" stroke-width="1.6"/>`);
    }
    const outerDash = o.outer === "dashed" ? ` stroke-dasharray="4 3"` : "";
    out.push(`<rect x="${X}" y="${Y}" width="${cols * c}" height="${rows * c}" fill="none" stroke="${INK}" stroke-width="${o.outer === "dashed" ? 1 : 1.8}"${outerDash}/>`);
    if (o.label) {
      const lb = o.label, cx = X + cols * c / 2, size = lb.size || 15;
      if (lb.pos === "above") out.push(lb.badge ? badge(cx, Y - 16, lb.text, { size, circle: lb.circle }) : text(cx, Y - 8, lb.text, { size }));
      else out.push(text(cx, Y + rows * c + size + 4, lb.text, { size }));
    }
    for (const extra of o.extras || []) out.push(extra(X, Y, cols * c, rows * c));
    return { svg: wrap(w, h, out.join(""), { cls: "source62-stack-view", label: o.aria || `${o.label?.text || ""} 모양 격자`,
      attrs: `data-view="${esc(o.view ?? o.label?.text ?? "")}" data-cols="${cols}" data-rows="${rows}" data-state="${o.filled ? "filled" : "blank"}"` }), w, h };
  }
  return Object.freeze({ solid, arrow, text, badge, wrap, viewBox, FILLS, INK, esc, f });
});
