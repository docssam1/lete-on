// 지오메트리 Plus BASIC — 기본 도형(원장 2026-12-08 「점,선,면의 정의부터 · 점은 위치 · 점이 움직인 것을 선 · 선이 움직인 것을 면 · 그리고 선의 종류」).
// 책 열쇠 gp. 그림 도구는 proof-board.js, 설명은 새로 쓴 것이다.
import { C, P, add, lerp, clamp, phase } from "../proof-board.js";

const pick = (list, seed) => list[seed % list.length];
const bottomNote = (f, text, o = {}) => f.note(P(320, 418), text, o);
const dot = (f, p, name, off, opacity = 1) => f.dot(p, { opacity }).label(add(p, off), name, { opacity });

// ── 1. 점 · 선 · 면 ─────────────
// 점이 지나가는 길: 곧은 길 또는 굽은 길. t(0~1) → 화면 좌표
const trail = (kind, t) => {
  const x = 130 + 380 * t;
  const y = kind === "곧게" ? 150 : kind === "굽게" ? 150 - 46 * Math.sin(Math.PI * t) : 150 + 30 * Math.sin(2 * Math.PI * t);
  return P(x, y);
};
const pointLinePlane = {
  id: "point-line-plane",
  unit: "BASIC · 점, 선, 면",
  title: "점이 움직이면 선, 선이 움직이면 면",
  vary: "다른 길로",
  params(seed) { return { kind: pick(["곧게", "굽게", "물결"], seed), drop: pick([190, 170, 180], seed) }; },
  scenes: [
    { say: "점을 하나 찍었어요. 점은 크기가 없고 위치만 나타내요. 여기라고 알려 주는 표시예요.", line: "점 = 위치", why: "크기는 없어요", ms: 3000 },
    { say: "이 점이 움직여요. 점이 지나간 자리를 보세요. 점이 움직인 자리가 선이 돼요.", line: "점이 움직인 자리 = 선", why: "선은 수많은 점이 모인 것", ms: 3400 },
    { say: "이번에는 선이 통째로 움직여요. 선이 지나간 자리가 면이 돼요.", line: "선이 움직인 자리 = 면", why: "면은 수많은 선이 모인 것", ms: 3400 },
    { say: "도형은 모두 점, 선, 면으로 이루어져 있어요. 점이 움직여 선이 되고, 선이 움직여 면이 돼요.", line: "점 → 선 → 면", why: "도형의 기본", ms: 3200 }
  ],
  draw(f, k, p) {
    const { kind, drop } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    const N = 48, upto = Math.max(1, Math.round(N * s1));
    const top = Array.from({ length: upto + 1 }, (_, i) => trail(kind, (i / N)));
    const dy = drop * s2;
    if (s2 > 0) {
      const bottom = top.map((q) => P(q.x, q.y + dy)).reverse();
      f.poly([...top, ...bottom], { fill: C.blueSoft, stroke: "none", opacity: 0.95 });
      for (let i = 1; i <= 5; i += 1) if (dy > i * 30) f.path(top.map((q) => P(q.x, q.y + i * 30)), { stroke: C.blue, w: 1, opacity: 0.28 * (1 - 0.6 * s3) });
      f.path(top.map((q) => P(q.x, q.y + dy)), { stroke: C.blue, w: 3 });
      f.path([top[0], P(top[0].x, top[0].y + dy)], { stroke: C.soft, w: 1.6, dash: "5 5" });
      f.path([top[top.length - 1], P(top[top.length - 1].x, top[top.length - 1].y + dy)], { stroke: C.soft, w: 1.6, dash: "5 5" });
    }
    if (s1 > 0) f.path(top, { stroke: s2 > 0 ? C.soft : C.red, w: s2 > 0 ? 2 : 3.2 });
    const head = top[top.length - 1];
    if (s2 <= 0) f.dot(s1 > 0 ? head : trail(kind, 0), { r: 6.5, fill: C.red, opacity: s0 });
    if (s1 <= 0) f.label(P(130, 112), "점", { size: 20, color: C.red, opacity: s0 });
    if (s1 > 0.9 && s2 <= 0) f.label(P(320, kind === "굽게" ? 76 : 106), "선", { size: 20, color: C.red, opacity: clamp(s1 * 10 - 9) });
    if (s2 > 0.9) {
      f.label(P(320, 150 + drop / 2 + 8), "면", { size: 24, color: C.blue, opacity: clamp(s2 * 10 - 9) });
      f.label(P(320, kind === "굽게" ? 76 : 106), "선", { size: 18, color: C.soft, opacity: clamp(s2 * 10 - 9) });
    }
    if (s3 > 0.4) bottomNote(f, "점이 움직이면 선, 선이 움직이면 면", { opacity: clamp(s3 * 2 - 0.8), color: C.red });
  }
};

// ── 2. 선의 종류 ─────────────
const lineKinds = {
  id: "line-kinds",
  unit: "BASIC · 점, 선, 면",
  title: "선의 종류 — 직선, 반직선, 선분",
  vary: "다른 방향으로",
  params(seed) {
    const tilt = pick([0, -14, 12, -6], seed);
    const at = (y, x) => P(x, y + (x - 320) * Math.tan(tilt * Math.PI / 180));
    return { at };
  },
  scenes: [
    { say: "선에는 곧은 선과 굽은 선이 있어요. 굽은 선은 곡선이라고 해요. 곧은 선은 끝이 어떻게 생겼는지에 따라 이름이 셋으로 나뉘어요.", line: "곧은 선 · 굽은 선(곡선)", ms: 3400 },
    { say: "두 점 ㄱ, ㄴ을 지나 양쪽으로 끝없이 늘인 곧은 선이 직선 ㄱㄴ이에요. 끝점이 없어요.", line: "직선 ㄱㄴ", why: "양쪽으로 끝없이 · 끝점 0개", ms: 3400 },
    { say: "점 ㄱ에서 시작하여 ㄴ 쪽으로만 끝없이 늘인 곧은 선이 반직선 ㄱㄴ이에요. 시작하는 점을 먼저 읽어요.", line: "반직선 ㄱㄴ", why: "한쪽으로 끝없이 · 끝점 1개", ms: 3600 },
    { say: "점 ㄱ에서 점 ㄴ까지 곧게 이은 선이 선분 ㄱㄴ이에요. 양쪽 끝이 다 있어서 길이를 잴 수 있어요.", line: "선분 ㄱㄴ", why: "두 점 사이만 · 끝점 2개", ms: 3600 },
    { say: "끝점의 개수로 이름을 정해요. 끝점이 없으면 직선, 하나면 반직선, 둘이면 선분이에요.", line: "끝점 0개 · 1개 · 2개", why: "직선 · 반직선 · 선분", ms: 3200 }
  ],
  draw(f, k, p) {
    const { at } = p, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3), s4 = phase(k, 4);
    const xa = 260, xb = 390, L = 140, R = 500;
    // 0. 곧은 선과 굽은 선(뒤 장면에서는 사라진다)
    const o0 = s0 * (1 - phase(k, 1, 0, 0.4));
    if (o0 > 0) {
      f.seg(P(110, 130), P(530, 130), { stroke: C.ink, w: 3, grow: s0, opacity: o0 });
      const n = Math.max(1, Math.round(40 * s0));
      f.path(Array.from({ length: n + 1 }, (_, i) => P(110 + 10.5 * i, 280 + 44 * Math.sin(i / 40 * Math.PI * 2.2))), { stroke: C.purple, w: 3, opacity: o0 });
      f.label(P(320, 96), "곧은 선", { size: 19, opacity: o0 * clamp(s0 * 3 - 2) });
      f.label(P(320, 216), "굽은 선(곡선)", { size: 19, color: C.purple, opacity: o0 * clamp(s0 * 3 - 2) });
    }
    const row = (y, s, color, name, left, right, ends) => {
      if (s <= 0) return;
      const A = at(y, xa), B = at(y, xb), mid = lerp(A, B, 0.5);
      f.seg(mid, left ? at(y, L) : A, { stroke: color, w: 3.2, grow: s });
      f.seg(mid, right ? at(y, R) : B, { stroke: color, w: 3.2, grow: s });
      const tip = (from, to, on) => {   // 끝없이 이어진다는 화살촉
        if (!on || s < 0.95) return;
        const d = Math.hypot(to.x - from.x, to.y - from.y) || 1, ux = (to.x - from.x) / d, uy = (to.y - from.y) / d;
        f.path([P(to.x - 16 * ux - 10 * uy, to.y - 16 * uy + 10 * ux), to, P(to.x - 16 * ux + 10 * uy, to.y - 16 * uy - 10 * ux)], { stroke: color, w: 3.2 });
      };
      tip(A, at(y, L), left); tip(B, at(y, R), right);
      dot(f, A, "ㄱ", P(0, -24), clamp(s * 2));
      dot(f, B, "ㄴ", P(0, -24), clamp(s * 2));
      f.label(P(34, at(y, L).y + 6), name, { size: 18, color, anchor: "start", opacity: clamp(s * 3 - 2) });
      if (s4 > 0) f.label(P(612, at(y, R).y + 6), `끝점 ${ends}개`, { size: 16, color: C.red, anchor: "end", opacity: s4 });
    };
    row(118, s1, C.blue, "직선", true, true, 0);
    row(228, s2, C.green, "반직선", false, true, 1);
    row(338, s3, C.orange, "선분", false, false, 2);
    if (s4 > 0.4) bottomNote(f, "끝점이 없으면 직선 · 하나면 반직선 · 둘이면 선분", { opacity: clamp(s4 * 2 - 0.8), color: C.red, size: 18 });
  }
};

export const PROOFS = [pointLinePlane, lineKinds];
