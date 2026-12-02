// 2과정 대수 그림 논증(A1~A5)이 함께 쓰는 그림 도구 — 원장 2026-12-02 「다 진행해」.
// 기하 논증과 같은 엔진(proof-board.js figure)의 약속만 쓴다: poly·seg·path·circle·dot·label·note·arcPath.
// 그래서 개념 영상(concept-film/figure3d.js)이 같은 그림을 3D 물건(유리 판·구슬·관)으로 다시 짓는다.
import { C, P, add, sub, mul, lerp, clamp } from "../proof-board.js";

export const pick = (list, seed) => list[seed % list.length];
// 장면 i 안에서 j번째(전체 n개)를 차례로 드러낼 때의 진행(0~1) — 앞 70% 동안 나눠 시작
export const stagger = (s, j, n, span = 0.7) => clamp((s - (n <= 1 ? 0 : (j / n) * span)) / (1 - span || 1));

// 화살표: a → b(머리는 b), grow만큼 자란다
export function arrow(f, a, b, { color = C.red, w = 2.6, opacity = 1, grow = 1, head = 11, dash } = {}) {
  if (opacity <= 0 || grow <= 0) return f;
  const e = lerp(a, b, clamp(grow)), d = sub(e, a), l = Math.hypot(d.x, d.y);
  if (l < 2) return f;
  const u = P(d.x / l, d.y / l), n = P(-u.y, u.x);
  f.seg(a, sub(e, mul(u, head * 0.6)), { stroke: color, w, opacity, dash });
  f.poly([e, add(sub(e, mul(u, head)), mul(n, head * 0.55)), sub(sub(e, mul(u, head)), mul(n, head * 0.55))], { fill: color, stroke: color, w: 1, opacity });
  return f;
}

// 분수(빗금 대신 위아래로): 가운데 p, 분자·분모 글자와 가로줄
export function frac(f, p, num, den, { size = 15, color = C.ink, opacity = 1 } = {}) {
  if (opacity <= 0) return f;
  const w = Math.max(String(num).length, String(den).length) * size * 0.62 + 10;
  f.label(P(p.x, p.y - size * 0.95), String(num), { size, color, opacity });
  f.seg(P(p.x - w / 2, p.y), P(p.x + w / 2, p.y), { stroke: color, w: 2, opacity });
  f.label(P(p.x, p.y + size * 0.95), String(den), { size, color, opacity });
  return f;
}

// 저울 위 물건: o 동그라미 · t 세모 · s 네모(가운데 c, 크기 r)
export function item(f, kind, c, { r = 12, opacity = 1 } = {}) {
  if (opacity <= 0) return f;
  if (kind === "o") return f.circle(c, r, { fill: C.orangeSoft, stroke: C.orange, w: 2.4, opacity });
  if (kind === "t") return f.poly([P(c.x, c.y - r * 1.15), P(c.x + r * 1.1, c.y + r * 0.85), P(c.x - r * 1.1, c.y + r * 0.85)], { fill: C.greenSoft, stroke: C.green, w: 2.4, opacity });
  return f.poly([P(c.x - r, c.y - r), P(c.x + r, c.y - r), P(c.x + r, c.y + r), P(c.x - r, c.y + r)], { fill: C.blueSoft, stroke: C.blue, w: 2.4, opacity });
}

// 양팔저울(원장 2026-11-22 「양팔저울 접시에 곡선을 쓰지 않는다」 — 평평한 판 + 줄 둘). 평형이라 막대는 수평.
// cx = 받침 가운데, y = 막대 높이. 접시 위 물건 자리는 pan(i, j, n)이 돌려준다.
export function scale(f, cx, y, { opacity = 1, half = 150, panW = 150, drop = 58 } = {}) {
  if (opacity <= 0) return null;
  const ink = { stroke: C.ink, w: 2.6, opacity };
  f.seg(P(cx, y), P(cx, y + drop + 34), ink).seg(P(cx - 34, y + drop + 34), P(cx + 34, y + drop + 34), { ...ink, w: 3.4 });
  f.poly([P(cx, y - 8), P(cx + 9, y + 6), P(cx - 9, y + 6)], { fill: C.ink, stroke: C.ink, w: 1, opacity });
  f.seg(P(cx - half, y), P(cx + half, y), { ...ink, w: 4 });
  const pans = [cx - half + 20, cx + half - 20];
  pans.forEach((px) => {
    const py = y + drop;
    f.seg(P(px, y), P(px - panW / 2 + 6, py), { stroke: C.soft, w: 1.6, opacity }).seg(P(px, y), P(px + panW / 2 - 6, py), { stroke: C.soft, w: 1.6, opacity });
    f.poly([P(px - panW / 2, py), P(px + panW / 2, py), P(px + panW / 2, py + 6), P(px - panW / 2, py + 6)], { fill: C.line, stroke: C.ink, w: 1.6, opacity });
  });
  // 접시 side(0 왼쪽, 1 오른쪽)에 n개를 놓을 때 j번째 물건의 가운데
  return (side, j, n, gap = 28) => P(pans[side] + (j - (n - 1) / 2) * gap, y + drop - 15);
}

// 나무 한 그루(곧은 길·연못 둘레): 밑동 p
export function tree(f, p, { opacity = 1, color = C.green } = {}) {
  if (opacity <= 0) return f;
  f.seg(p, P(p.x, p.y - 16), { stroke: "#8a5a2b", w: 3.2, opacity });
  return f.dot(P(p.x, p.y - 24), { r: 10, fill: color, opacity });
}

export const COLORS = [C.blue, C.orange, C.green, C.purple, C.red, C.teal];
export const SOFTS = [C.blueSoft, C.orangeSoft, C.greenSoft, C.purpleSoft, C.redSoft, "#d7f1f3"];
export const rect = (x0, y0, x1, y1) => [P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1)];
export { C, P, add, sub, mul, lerp, clamp };
