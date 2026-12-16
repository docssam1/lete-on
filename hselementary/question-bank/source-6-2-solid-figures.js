(function (root, factory) {
  "use strict";
  const S = typeof module === "object" && module.exports ? require("./source-6-2-solid-svg.js") : root.HSE62_SOLID;
  const api = factory(S);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.HSE62_SOLID_FIGURES = api;
})(typeof window !== "undefined" ? window : globalThis, function (S) {
  "use strict";
  if (!S) throw new Error("쌓기나무 입체 그림 그리개를 먼저 불러와야 합니다.");
  const { solid, arrow, text, badge, wrap, viewBox, f } = S;
  const kana = i => String.fromCodePoint(0x3260 + i);
  const keyOf = c => c.join(",");

  // ---------- 입체 그림 (원본 교재와 같은 시점·방향 글자) ----------
  // 138 예제 1-1: 사각(빗각) 투영, 흰 면, (위)(옆)(앞) 화살표
  function example11(heights, o = {}) {
    const s = o.cell || 26, rows = heights.length, cols = heights[0].length;
    const g = solid({ heights, kind: "oblique", cell: s, scheme: () => "white", margin: { l: 22, t: 54, r: 70, b: 50 } });
    const body = [g.body], bb = g.bb;
    const topX = g.P(cols * 0.55, 0, rows * 0.5)[0];
    body.push(text(topX, bb.y0 - 34, "(위)", { size: 14 }), arrow([topX, bb.y0 - 28], [topX, bb.y0 - 8], { width: 2.2, head: 8 }));
    const ym = bb.y0 + (bb.y1 - bb.y0) * 0.38;
    body.push(arrow([bb.x1 + 40, ym], [bb.x1 + 6, ym], { width: 2.2, head: 8 }), text(bb.x1 + 44, ym + 5, "(옆)", { size: 14, anchor: "start" }));
    const fm = g.P(cols * 0.3, 0, 0);
    body.push(arrow([fm[0] - 2, bb.y1 + 22], [fm[0] + 10, bb.y1 + 8], { width: 2.2, head: 8 }), text(fm[0] - 12, bb.y1 + 40, "(앞)", { size: 14 }));
    return wrap(g.width, g.height, body.join(""), { label: "쌓기나무로 만든 모양 (위, 옆, 앞 방향 표시)" });
  }
  // 139 예제 1-2: 등각 투영, 기호 ㉠~㉦, 바닥 점선 격자, 앞·옆 화살표
  function example12(heights, labelledColumns, o = {}) {
    const s = o.cell || 30, rows = heights.length, cols = heights[0].length;
    const g = solid({ heights, kind: "iso", cell: s, scheme: () => "iso", floor: { drop: 1.6 },
      labels: labelledColumns.map(([x, z], i) => ({ x, z, text: kana(i), r: s * 0.27 })), margin: { l: 44, t: 12, r: 50, b: 44 } });
    const body = [g.body], bb = g.bb;
    const m = g.P(cols * 0.45, -1.6, 0), r = g.P(cols, -1.6, rows * 0.5);
    body.push(text(m[0] - 34, m[1] + 30, "앞", { size: 15 }), arrow([m[0] - 22, m[1] + 22], [m[0] - 3, m[1] + 6], { width: 1.2, head: 6 }));
    body.push(text(r[0] + 30, r[1] + 30, "옆", { size: 15 }), arrow([r[0] + 20, r[1] + 22], [r[0] + 3, r[1] + 7], { width: 1.2, head: 6, dash: "3 2" }));
    return wrap(g.width, g.height, body.join(""), { label: "기호가 표시된 쌓기나무 입체 그림" });
  }
  // 142 Mission 1: 사각 투영, 점 무늬 회색, 위·앞·옆 화살표
  function mission1(heights, o = {}) {
    const s = o.cell || 28, rows = heights.length, cols = heights[0].length;
    const g = solid({ heights, kind: "oblique", depth: [0.45, 0.43], cell: s, scheme: () => "gray", margin: { l: 30, t: 58, r: 64, b: 54 } });
    const body = [g.body], bb = g.bb;
    const topX = g.P(cols * 0.5, 0, rows * 0.5)[0];
    body.push(text(topX, bb.y0 - 34, "위", { size: 15 }), arrow([topX, bb.y0 - 28], [topX, bb.y0 - 8], { width: 1.4, head: 6 }));
    const ym = bb.y0 + (bb.y1 - bb.y0) * 0.55;
    body.push(arrow([bb.x1 + 38, ym], [bb.x1 + 8, ym], { width: 1.3, head: 6, dash: "3 2" }), text(bb.x1 + 42, ym + 5, "옆", { size: 15, anchor: "start" }));
    const fm = g.P(cols * 0.25, 0, 0);
    body.push(arrow([fm[0] - 12, bb.y1 + 24], [fm[0] + 4, bb.y1 + 8], { width: 1.3, head: 6 }), text(fm[0] - 18, bb.y1 + 40, "앞", { size: 15 }));
    return wrap(g.width, g.height, body.join(""), { label: "쌓기나무 입체 그림 (위, 앞, 옆 방향 표시)" });
  }
  // 146 Mission 5 / 147 Mission 6: 등각 투영, 둥근 방향 배지
  function isoWithBadges(heights, o = {}) {
    const s = o.cell || 30, rows = heights.length, cols = heights[0].length, dark = new Set((o.dark || []).map(keyOf));
    const g = solid({ heights, kind: "iso", cell: s, margin: { l: 44, t: 70, r: 56, b: 52 },
      markDark: c => dark.has(keyOf([c.x, c.y, c.z])),
      scheme: (face, c) => dark.has(keyOf([c.x, c.y, c.z])) ? "black" : "iso",
      labels: (o.labels || []).map((lb, i) => ({ x: lb.x, z: lb.z, text: lb.text, r: s * 0.27 })) });
    const body = [g.body], bb = g.bb, bd = { size: 13, circle: true, fill: "#bdbdbd", r: 14 };
    const c = g.P(cols / 2, heights.flat().reduce((a, b) => Math.max(a, b), 0), rows / 2)[0];
    body.push(badge(c - 4, bb.y0 - 44, "위", bd), arrow([c - 4, bb.y0 - 28], [c - 4, bb.y0 - 6], { width: 1.6, head: 7 }));
    const fm = g.P(cols * 0.35, 0, 0), rm = g.P(cols, 0, rows * 0.55);
    body.push(badge(fm[0] - 30, fm[1] + 30, "앞", bd), arrow([fm[0] - 12, fm[1] + 28], [fm[0] + 8, fm[1] + 16], { width: 1.6, head: 7 }));
    body.push(badge(rm[0] + 34, rm[1] + 30, "옆", bd), arrow([rm[0] + 18, rm[1] + 26], [rm[0] + 1, rm[1] + 12], { width: 1.6, head: 7 }));
    return wrap(g.width, g.height, body.join(""), { label: "쌓기나무 입체 그림 (위, 앞, 옆 방향 표시)" });
  }
  // 153 예제 2-4: 등각 투영, 어두운 색·밝은 색 직육면체 (방향 글자 없음)
  function colorCuboid(height, top, front, right, o = {}) {
    const s = o.cell || (height > 5 ? 22 : 26), cols = 4, rows = 4;
    const heights = Array.from({ length: rows }, () => Array(cols).fill(height));
    const dark = (face, c) => face === "top" ? top[c.z][c.x] : face === "front" ? front[c.x] : right[c.z];
    const dkFill = { top: "#8c8c8c", front: "#6a6a6a", right: "#2e2e2e" }, ltFill = { top: "#ffffff", front: "#e4e4e4", right: "#c4c4c4" };
    const g = solid({ heights, kind: "iso", cell: s, margin: { l: 8, t: 8, r: 8, b: 8 },
      scheme: (face, c) => {
        // 겉으로 보이는 면만 색이 정해진다: 위쪽 층 윗면, 앞 줄 앞면, 오른쪽 줄 옆면
        const visible = face === "top" ? c.y === height - 1 : face === "front" ? c.z === rows - 1 : c.x === cols - 1;
        if (!visible) return "white";
        return { top: dark(face, c) ? dkFill.top : ltFill.top, front: dark(face, c) ? dkFill.front : ltFill.front, right: dark(face, c) ? dkFill.right : ltFill.right };
      } });
    return wrap(g.width, g.height, g.body, { label: "두 가지 색 쌓기나무로 만든 직육면체 입체 그림" });
  }

  // 세 점 A(w,h,d)·B(0,h,0)·C(w,0,0)을 지나는 평면이 면에 남기는 선 (면 모서리와 평면이 만나는 점을 이은 선분)
  function planeFaceLines(w, h, d) {
    const A = [w, h, d], B = [0, h, 0], Cc = [w, 0, 0], u = [Cc[0] - B[0], Cc[1] - B[1], Cc[2] - B[2]], v = [A[0] - B[0], A[1] - B[1], A[2] - B[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], c = n[0] * B[0] + n[1] * B[1] + n[2] * B[2];
    const val = p => n[0] * p[0] + n[1] * p[1] + n[2] * p[2] - c, eps = 1e-9;
    return corners => {
      const pts = [];
      for (let i = 0; i < 4; i++) {
        const a = corners[i], b = corners[(i + 1) % 4], fa = val(a), fb = val(b);
        if (Math.abs(fa) < eps) pts.push(a);
        if (fa * fb < -eps) { const k = fa / (fa - fb); pts.push([a[0] + k * (b[0] - a[0]), a[1] + k * (b[1] - a[1]), a[2] + k * (b[2] - a[2])]); }
      }
      const uniq = []; for (const p of pts) if (!uniq.some(q => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 1e-6)) uniq.push(p);
      if (uniq.length !== 2) return [];
      return [uniq];
    };
  }
  // 173·180·181: 쌓기나무 w×h×d 직육면체와 A·B·C 세 점을 지나는 평면의 자국 (사각 투영)
  function cutSolid(w, h, d, o = {}) {
    const s = o.cell || (w >= 5 ? 32 : 38), heights = Array.from({ length: d }, () => Array(w).fill(h)), lines = planeFaceLines(w, h, d);
    const g = solid({ heights, kind: "oblique", depth: [0.5, 0.44], cell: s, scheme: () => "white", stroke: 1, lineWidth: 2.4,
      faceLines: (face, corners) => lines(corners), margin: { l: 30, t: 30, r: 34, b: 38 } });
    const body = [g.body], P = g.P, dot = p => body.push(`<circle cx="${f(P(p[0], p[1], p[2])[0])}" cy="${f(P(p[0], p[1], p[2])[1])}" r="4.2" fill="#000"/>`);
    if (o.points !== false) { dot([w, h, d]); dot([0, h, 0]); dot([w, 0, 0]); }
    if (o.letters !== false) {
      const L = (p, t, dx, dy) => body.push(text(P(p[0], p[1], p[2])[0] + dx, P(p[0], p[1], p[2])[1] + dy, t, { size: 18 }));
      L([w, h, d], "A", 15, -3); L([0, h, 0], "B", -15, 2); L([w, 0, 0], "C", 2, 24);
    }
    return wrap(g.width, g.height, body.join(""), { label: `${w}×${h}×${d} 쌓기나무 직육면체와 세 점 A, B, C를 지나는 평면` });
  }
  // 184 Mission 6: 투명한 유리상자로 만든 직육면체(등각, 흰 면, 꼭짓점 글자 A~G)
  function transparentBox(w, h, d, o = {}) {
    const s = o.cell || 38, heights = Array.from({ length: d }, () => Array(w).fill(h));
    const g = solid({ heights, kind: "iso", cell: s, scheme: () => "white", stroke: 1.3, margin: { l: 34, t: 40, r: 34, b: 40 } });
    const body = [g.body], P = g.P, L = (x, y, dd, t, dx, dy, anchor) => body.push(text(P(x, y, dd)[0] + dx, P(x, y, dd)[1] + dy, t, { size: 18, anchor: anchor || "middle" }));
    L(0, h, d, "A", 0, -8); L(0, h, 0, "B", -9, -3, "end"); L(w, h, 0, "C", -9, 24, "end"); L(w, h, d, "D", 9, -3, "start");
    L(0, 0, 0, "E", -9, 8, "end"); L(w, 0, 0, "F", 0, 22); L(w, 0, d, "G", 9, 8, "start");
    return wrap(g.width, g.height, body.join(""), { label: "투명한 유리상자로 만든 직육면체 (꼭짓점 A~G)" });
  }

  // ---------- 모양 칸 (답 그리기 격자) ----------
  const fillColor = "#c8c8c8";
  function topFilled(top, rowOff = 0, colOff = 0) { return (r, c) => !!(top[r - rowOff] && top[r - rowOff][c - colOff]); }
  function frontFilled(values, rowsTotal, colOff = 0) { return (r, c) => c - colOff >= 0 && c - colOff < values.length && rowsTotal - r <= values[c - colOff]; }
  // 138: 하나의 점선 상자 안에 위·앞·옆 칸 세 개 (이어진 점선 모눈)
  function singleBox138(v, filledPhase, cell = 22) {
    const cols = 13, rows = 5;
    const pos = { top: 1, front: 5, right: 9 };
    const filled = (r, c) => {
      if (!filledPhase) return false;
      const t = r - 1, tc = c - pos.top; if (t >= 0 && t < v.top.length && tc >= 0 && tc < v.top[0].length && v.top[t][tc]) return true;
      for (const k of ["front", "right"]) { const i = c - pos[k]; if (i >= 0 && i < v[k].length && 4 - r <= v[k][i]) return true; }
      return false;
    };
    const lab = (t, center) => (X, Y) => text(X + center * cell, Y + 4.5 * cell + 5, t, { size: 14 });
    return viewBox({ cols, rows, cell, filled, fill: fillColor, outer: "dashed", inner: "dotted",
      extras: [lab("(위)", 2.5), lab("(앞)", 6.5), lab("(옆)", 10.5)], aria: "위, 앞, 옆에서 본 모양을 그리는 점선 모눈" }).svg;
  }
  // 142·147처럼 칸이 따로인 상자
  function separateViews(list, o = {}) {
    return list.map(v => viewBox({ cols: v.cols, rows: v.rows, cell: o.cell || 24, filled: v.filled, fill: o.fill || fillColor,
      outer: o.outer || "solid", inner: o.inner || "dashed",
      label: v.label ? { text: v.label, pos: o.pos || "below", badge: o.badge, circle: o.circle, size: o.size || 15 } : null,
      top: o.pos === "above" ? 32 : 0, bottom: (o.pos === "above" ? 0 : 24) + (v.bottom || 0), right: v.right || 0, extras: v.extras,
      aria: `${v.label || ""}에서 본 모양 격자` }).svg).join("");
  }
  const sideBadge = (cx, cy, t) => badge(cx, cy, t, { size: 12, circle: true, fill: "#555", color: "#fff", r: 13 });
  return Object.freeze({ cutSolid, planeFaceLines, transparentBox, sideBadge, example11, example12, mission1, isoWithBadges, colorCuboid, singleBox138, separateViews, topFilled, frontFilled, fillColor, kana });
});
