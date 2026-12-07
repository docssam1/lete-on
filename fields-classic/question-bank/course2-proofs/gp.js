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
// 원장 2026-12-08: 선분과 직선은 ㄱㄴ과 ㄴㄱ이 같다 · 반직선은 출발점과 방향을 말한다 · 기호를 알려 주고 「선분 ㄱㄴ」이라고 정확히.
// 그림 속 기호: 글자 위에 막대(선분) · 오른쪽 화살표(반직선, 출발점을 먼저) · 양쪽 화살표(직선)
function symLabel(f, p, kind, text, { size = 20, color = C.ink, opacity = 1 } = {}) {
  if (opacity <= 0) return;
  const fs = size * 1.3, w = text.length * fs * 0.56, x0 = p.x - w / 2, x1 = p.x + w / 2, y = p.y - fs * 0.92;
  f.label(p, text, { size, color, opacity, halo: false });
  const o = { stroke: color, w: 2, opacity };
  f.seg(P(x0, y), P(x1, y), o);
  const head = (x, d) => f.path([P(x - 7 * d, y - 5), P(x, y), P(x - 7 * d, y + 5)], o);
  if (kind !== "seg") head(x1, 1);
  if (kind === "line") head(x0, -1);
}
const lineKinds = {
  id: "line-kinds",
  unit: "BASIC · 점, 선, 면",
  title: "선의 종류 — 선분, 반직선, 직선",
  vary: "다른 방향으로",
  params(seed) {
    const tilt = pick([0, -12, 10, -6], seed);
    const at = (y, x) => P(x, y + (x - 320) * Math.tan(tilt * Math.PI / 180));
    return { at };
  },
  scenes: [
    { say: "선에는 곧은 선과 굽은 선이 있어요. 굽은 선은 곡선이라고 해요. 곧은 선은 끝이 어떻게 생겼는지에 따라 선분, 반직선, 직선으로 나뉘어요.", line: "곧은 선과 굽은 선(곡선)", ms: 3400 },
    { say: "두 점 ㄱ, ㄴ을 곧게 이은 선을 선분이라고 해요. 이 선분을 선분 ㄱㄴ이라고 읽고, 기호로는 [[seg:ㄱㄴ]]처럼 글자 위에 막대를 그어 써요.", line: "선분 ㄱㄴ, 기호 [[seg:ㄱㄴ]]", why: "두 점을 곧게 이은 선", ms: 3600 },
    { say: "선분 ㄱㄴ을 ㄴ에서부터 읽으면 선분 ㄴㄱ이에요. 같은 두 점 사이를 이은 선이라 둘은 같은 선분이에요.", line: "[[seg:ㄱㄴ]] = [[seg:ㄴㄱ]]", why: "끝점 두 개가 그대로예요", ms: 3400 },
    { say: "점 ㄱ에서 출발해 점 ㄴ 쪽으로 끝없이 늘인 곧은 선을 반직선 ㄱㄴ이라고 해요. 기호는 [[ray:ㄱㄴ]]이고, 출발점 ㄱ을 먼저 써요.", line: "반직선 ㄱㄴ, 기호 [[ray:ㄱㄴ]]", why: "출발점 ㄱ, ㄴ 쪽으로 끝없이", ms: 3800 },
    { say: "이번에는 점 ㄴ에서 출발해 점 ㄱ 쪽으로 늘였어요. 반직선 ㄴㄱ이에요. 출발점도 방향도 달라서 반직선 ㄱㄴ과 다른 선이에요.", line: "[[ray:ㄱㄴ]] ≠ [[ray:ㄴㄱ]]", why: "반직선은 출발점과 방향을 함께 말해요", ms: 3800 },
    { say: "두 점 ㄱ, ㄴ을 지나 양쪽으로 끝없이 늘인 곧은 선을 직선 ㄱㄴ이라고 해요. 기호는 [[line:ㄱㄴ]]이에요. 양쪽으로 늘였으니 직선 ㄴㄱ과 같아요.", line: "직선 ㄱㄴ, 기호 [[line:ㄱㄴ]] = [[line:ㄴㄱ]]", why: "양쪽으로 끝없이 늘인 선", ms: 3800 },
    { say: "정리해요. 선분과 직선은 ㄱㄴ과 ㄴㄱ이 같아요. 반직선은 출발점과 방향이 있어서 ㄱㄴ과 ㄴㄱ이 달라요.", line: "선분 [[seg:ㄱㄴ]], 반직선 [[ray:ㄱㄴ]], 직선 [[line:ㄱㄴ]]", why: "반직선만 순서를 바꾸면 달라져요", ms: 3400 }
  ],
  draw(f, k, p) {
    const { at } = p, s = [0, 1, 2, 3, 4, 5, 6].map((i) => phase(k, i));
    const xa = 250, xb = 380, L = 120, R = 520;
    const tip = (from, to, color) => {   // 끝없이 이어진다는 화살촉
      const d = Math.hypot(to.x - from.x, to.y - from.y) || 1, ux = (to.x - from.x) / d, uy = (to.y - from.y) / d;
      f.path([P(to.x - 16 * ux - 10 * uy, to.y - 16 * uy + 10 * ux), to, P(to.x - 16 * ux + 10 * uy, to.y - 16 * uy - 10 * ux)], { stroke: color, w: 3.2 });
    };
    // 0. 곧은 선과 굽은 선
    const o0 = s[0] * (1 - phase(k, 1, 0, 0.4));
    if (o0 > 0) {
      f.seg(P(110, 130), P(530, 130), { stroke: C.ink, w: 3, grow: s[0], opacity: o0 });
      const n = Math.max(1, Math.round(40 * s[0]));
      f.path(Array.from({ length: n + 1 }, (_, i) => P(110 + 10.5 * i, 280 + 44 * Math.sin(i / 40 * Math.PI * 2.2))), { stroke: C.purple, w: 3, opacity: o0 });
      f.label(P(320, 96), "곧은 선", { size: 19, opacity: o0 * clamp(s[0] * 3 - 2) });
      f.label(P(320, 216), "굽은 선(곡선)", { size: 19, color: C.purple, opacity: o0 * clamp(s[0] * 3 - 2) });
    }
    const pts = (y) => [at(y, xa), at(y, xb)];
    const names = (A, B, o, flip) => { dot(f, A, flip ? "ㄴ" : "ㄱ", P(0, 30), o); dot(f, B, flip ? "ㄱ" : "ㄴ", P(0, 30), o); };
    // 1·2. 선분 (y 90)
    if (s[1] > 0) {
      const [A, B] = pts(90);
      f.seg(A, B, { stroke: C.orange, w: 3.4, grow: s[1] });
      names(A, B, clamp(s[1] * 2));
      symLabel(f, P(80, at(90, 80).y + 8), "seg", "ㄱㄴ", { color: C.orange, opacity: clamp(s[1] * 3 - 2) });
      if (s[2] > 0) {
        symLabel(f, P(460, at(90, 460).y + 8), "seg", "ㄱㄴ", { color: C.orange, opacity: s[2] });
        f.label(P(505, at(90, 505).y + 6), "=", { size: 20, color: C.red, opacity: s[2], halo: false });
        symLabel(f, P(550, at(90, 550).y + 8), "seg", "ㄴㄱ", { color: C.orange, opacity: s[2] });
      }
    }
    // 3·4. 반직선 (y 185: ㄱㄴ, y 280: ㄴㄱ)
    if (s[3] > 0) {
      const [A, B] = pts(185), end = at(185, R);
      f.seg(A, lerp(A, end, s[3]), { stroke: C.green, w: 3.4 });
      if (s[3] > 0.95) tip(A, end, C.green);
      names(A, B, clamp(s[3] * 2));
      f.circle(A, 11, { stroke: C.red, w: 2, opacity: clamp(s[3] * 3 - 1.5) });
      symLabel(f, P(70, at(185, 70).y + 8), "ray", "ㄱㄴ", { color: C.green, opacity: clamp(s[3] * 3 - 2) });
    }
    if (s[4] > 0) {
      const end = at(280, L);   // 출발점 ㄴ(오른쪽 점)에서 ㄱ 쪽(왼쪽)으로
      const [Pl, Pr] = pts(280);
      f.seg(Pr, lerp(Pr, end, s[4]), { stroke: C.teal, w: 3.4 });
      if (s[4] > 0.95) tip(Pr, end, C.teal);
      dot(f, Pl, "ㄱ", P(0, 30), clamp(s[4] * 2)); dot(f, Pr, "ㄴ", P(0, 30), clamp(s[4] * 2));
      f.circle(Pr, 11, { stroke: C.red, w: 2, opacity: clamp(s[4] * 3 - 1.5) });
      symLabel(f, P(575, at(280, 575).y + 8), "ray", "ㄴㄱ", { color: C.teal, opacity: clamp(s[4] * 3 - 2) });
    }
    // 5. 직선 (y 375)
    if (s[5] > 0) {
      const [A, B] = pts(375), mid = lerp(A, B, 0.5), l = at(375, L), r = at(375, R);
      f.seg(mid, lerp(mid, l, s[5]), { stroke: C.blue, w: 3.4 });
      f.seg(mid, lerp(mid, r, s[5]), { stroke: C.blue, w: 3.4 });
      if (s[5] > 0.95) { tip(mid, l, C.blue); tip(mid, r, C.blue); }
      dot(f, A, "ㄱ", P(0, 30), clamp(s[5] * 2)); dot(f, B, "ㄴ", P(0, 30), clamp(s[5] * 2));
      symLabel(f, P(70, at(375, 70).y + 8), "line", "ㄱㄴ", { color: C.blue, opacity: clamp(s[5] * 3 - 2) });
      symLabel(f, P(575, at(375, 575).y + 8), "line", "ㄴㄱ", { color: C.blue, opacity: clamp(s[5] * 3 - 2) });
    }
    void s[6];
  }
};

export const PROOFS = [pointLinePlane, lineKinds];
