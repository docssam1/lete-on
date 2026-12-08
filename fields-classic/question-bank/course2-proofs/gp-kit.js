// 지오메트리 Plus 작도 판서 공용 도구 — gp.js(STEP 2)에서 옮겨 온 것. STEP 3~6 판서도 같이 쓴다.
import { C, P, add, sub, mul, lerp, mid, clamp, ease, phase, polar, dist, dirDeg, fold, angleAt } from "../proof-board.js";

export const U_C = "STEP 2 · 작도와 합동";
export const mustC = (ok, msg) => { if (!ok) throw new Error(`작도 그림이 어긋나요: ${msg}`); };
export const near = (a, b, e = 0.8) => Math.abs(a - b) < e;
export const angD = (a) => ((a % 360) + 540) % 360 - 180;
export function circInt(c1, r1, c2, r2) {
  const d = dist(c1, c2), a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(Math.max(r1 * r1 - a * a, 0));
  const b = add(c1, mul(sub(c2, c1), a / d)), nx = -(c2.y - c1.y) / d, ny = (c2.x - c1.x) / d;
  return [P(b.x + nx * h, b.y + ny * h), P(b.x - nx * h, b.y - ny * h)];
}
// 이름 달린 점: 점 + 글자
export const nm = (f, p, text, deg, d = 20, o = {}) => f.label(polar(p, d, deg), text, { size: 21, font: "plain", ...o });
export const pt = (f, p, text, deg, o = {}) => {
  const { op = 1, color = C.ink, d = 20, r = 4.5 } = o;
  f.dot(p, { r, fill: color, opacity: op });
  if (text) nm(f, p, text, deg, d, { color, opacity: op });
};
// 컴퍼스로 호가 지나간 자리에 점이 나타나는 때(frac = 호 전체에서 그 점의 위치 0~1)
export const hit = (k, t0, t1, frac, start = false) => { const a = start ? 0.55 : 0.3, b = start ? 0.95 : 0.9; return clamp((k - (t0 + (t1 - t0) * (a + (b - a) * frac))) * 14); };
// 컴퍼스로 호 긋기. start가 있으면 그 자리(선분·각에서 잰 간격)에서 시작해 c로 옮긴 뒤 긋는다
export function swing(f, k, t0, t1, o) {
  if (k < t0) return;
  const { c, r, from, to, color, start, w = 2.2 } = o;
  const t = clamp((k - t0) / (t1 - t0)), a = start ? 0.55 : 0.3, b = start ? 0.95 : 0.9, dr = clamp((t - a) / (b - a));
  if (color) f.arcPath(c, r, from, to, { stroke: color, w, draw: dr, opacity: 0.9 });
  if (k > t1) return;
  const op = 1 - clamp((t - 0.9) / 0.1);
  let pose;
  if (start) {
    if (t < 0.3) pose = { c: start.c, r: start.fixed ? start.r : start.r * (0.3 + 0.7 * clamp(t / 0.2)), deg: start.deg };
    else if (t < 0.55) { const e = ease((t - 0.3) / 0.25); pose = { c: lerp(start.c, c, e), r: start.r + (r - start.r) * e, deg: start.deg + angD(from - start.deg) * e }; }
    else pose = { c, r, deg: from + (to - from) * dr };
  } else pose = t < 0.25 ? { c, r: r * (0.3 + 0.7 * clamp(t / 0.25)), deg: from } : { c, r, deg: from + (to - from) * dr };
  f.compass(pose.c, pose.r, pose.deg, { opacity: op });
}
// 길이만 재기(바늘 c, 연필 끝 deg 방향): 간격이 벌어져 맞춰진다
export function gauge(f, k, t0, t1, c, r, deg) {
  if (k < t0 || k > t1) return;
  const t = clamp((k - t0) / (t1 - t0));
  f.compass(c, r * (0.3 + 0.7 * clamp(t / 0.4)), deg, { opacity: 1 - clamp((t - 0.9) / 0.1) });
}
// 자를 대고 a→b 선 긋기
export function ruleSeg(f, k, t0, t1, a, b, o = {}) {
  if (k < t0) return;
  const t = clamp((k - t0) / (t1 - t0));
  if (k <= t1) f.ruler(a, b, { opacity: clamp(t * 5) * (1 - clamp((t - 0.85) / 0.15)), margin: 10, side: o.side || 1 });
  const g = k > t1 ? 1 : clamp((t - 0.15) / 0.6);
  if (g > 0) f.seg(a, b, { stroke: o.stroke || C.ink, w: o.w || 2.6, grow: g, opacity: o.opacity ?? 1 });
}
// 반직선 끝의 화살촉
export const tipAt = (f, from, to, color, op = 1) => {
  const d = dist(from, to) || 1, ux = (to.x - from.x) / d, uy = (to.y - from.y) / d;
  f.path([P(to.x - 14 * ux - 8 * uy, to.y - 14 * uy + 8 * ux), to, P(to.x - 14 * ux + 8 * uy, to.y - 14 * uy - 8 * ux)], { stroke: color, w: 2.8, opacity: op });
};
// 그림 아래 한 줄: 부분마다 글자(t) 또는 선분·반직선·직선 기호(seg·ray·line, 글자 위에 막대)
export function relNote(f, y, parts, { size = 20, color = C.ink, opacity = 1 } = {}) {
  if (opacity <= 0) return;
  const wch = (ch) => (/[ㄱ-ㅎ가-힣]/.test(ch) ? 0.98 : ch === " " ? 0.3 : /[∠△⊥∥≡°]/.test(ch) ? 0.85 : /[0-9a-zA-Z=+<>]/.test(ch) ? 0.62 : 0.8);
  const ws = parts.map(([, s]) => [...s].reduce((a, ch) => a + wch(ch), 0) * size), gap = size * 0.5;
  let x = 320 - (ws.reduce((a, b) => a + b, 0) + gap * (parts.length - 1)) / 2;
  parts.forEach(([kind, s], i) => {
    const w = ws[i];
    f.label(P(x + w / 2, y), s, { size, color, opacity, font: "plain", weight: 800 });
    if (kind !== "t") {
      const by = y - size * 0.82, o = { stroke: color, w: 2, opacity };
      f.seg(P(x, by), P(x + w, by), o);
      if (kind !== "seg") f.path([P(x + w - 7, by - 5), P(x + w, by), P(x + w - 7, by + 5)], o);
      if (kind === "line") f.path([P(x + 7, by - 5), P(x, by), P(x + 7, by + 5)], o);
    }
    x += w + gap;
  });
}
export const pnote = (f, y, text, o = {}) => f.label(P(320, y), text, { size: 20, font: "plain", weight: 800, color: C.ink, ...o });

// ── 1. 같은 길이의 선분 옮기기 ──
