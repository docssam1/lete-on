// 지오메트리 Plus BASIC — 기본 도형(원장 2026-12-08 「점,선,면의 정의부터 · 점은 위치 · 점이 움직인 것을 선 · 선이 움직인 것을 면 · 그리고 선의 종류」).
// 책 열쇠 gp. 그림 도구는 proof-board.js, 설명은 새로 쓴 것이다.
import { C, P, add, sub, mul, lerp, mid, clamp, ease, phase, polar, dist, dirDeg, fold, angleAt } from "../proof-board.js";

const pick = (list, seed) => list[seed % list.length];
const bottomNote = (f, text, o = {}) => f.note(P(320, 418), text, o);
const dot = (f, p, name, off, opacity = 1) => f.dot(p, { opacity }).label(add(p, off), name, { opacity });

// ── 1. 점 · 선 · 면 ─────────────
// 점이 지나가는 길: 곧은 길 또는 굽은 길. t(0~1) → 화면 좌표
const trail = (p, t) => P(130 + 380 * t, 150 - p.bend * Math.sin(Math.PI * t) + p.wave * Math.sin(2 * Math.PI * t));
const pointLinePlane = {
  id: "point-line-plane",
  unit: "BASIC · 점, 선, 면",
  title: "점이 움직이면 선, 선이 움직이면 면",
  vary: "다른 길로",
  morph: true,   // 「다른 길로」를 누르면 길이 천천히 바뀐다
  params(seed) { return { bend: pick([0, 46, 0, 20], seed), wave: pick([0, 0, 30, -18], seed), drop: pick([190, 170, 180, 175], seed) }; },
  scenes: [
    { say: "점을 하나 찍었어요. 점은 크기가 없고 위치만 나타내요. 여기라고 알려 주는 표시예요.", line: "점 = 위치", why: "크기는 없어요", ms: 3000 },
    { say: "이 점이 움직여요. 점이 지나간 자리를 보세요. 점이 움직인 자리가 선이 돼요.", line: "점이 움직인 자리 = 선", why: "선은 수많은 점이 모인 것", ms: 3400 },
    { say: "이번에는 선이 통째로 움직여요. 선이 지나간 자리가 면이 돼요.", line: "선이 움직인 자리 = 면", why: "면은 수많은 선이 모인 것", ms: 3400 },
    { say: "도형은 모두 점, 선, 면으로 이루어져 있어요. 점이 움직여 선이 되고, 선이 움직여 면이 돼요.", line: "점 → 선 → 면", why: "도형의 기본", ms: 3200 }
  ],
  draw(f, k, p) {
    const { drop } = p, lineY = 150 - Math.max(p.bend + Math.abs(p.wave), 0) - 44, s0 = phase(k, 0), s1 = phase(k, 1), s2 = phase(k, 2), s3 = phase(k, 3);
    const N = 48, upto = Math.max(1, Math.round(N * s1));
    const top = Array.from({ length: upto + 1 }, (_, i) => trail(p, i / N));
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
    if (s2 <= 0) f.dot(s1 > 0 ? head : trail(p, 0), { r: 6.5, fill: C.red, opacity: s0 });
    if (s1 <= 0) f.label(P(130, 112), "점", { size: 20, color: C.red, opacity: s0 });
    if (s1 > 0.9 && s2 <= 0) f.label(P(320, lineY), "선", { size: 20, color: C.red, opacity: clamp(s1 * 10 - 9) });
    if (s2 > 0.9) {
      f.label(P(320, 150 + drop / 2 + 8), "면", { size: 24, color: C.blue, opacity: clamp(s2 * 10 - 9) });
      f.label(P(320, lineY), "선", { size: 18, color: C.soft, opacity: clamp(s2 * 10 - 9) });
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
  morph: true,
  params(seed) { return { tilt: pick([0, -12, 10, -6], seed) }; },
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
    const at = (y, x) => P(x, y + (x - 320) * Math.tan(p.tilt * Math.PI / 180)), s = [0, 1, 2, 3, 4, 5, 6].map((i) => phase(k, i));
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


// ── 3. 사고력 세기: 교점의 개수 ─────────────
// 원장 2026-12-08: 대상 7살·초1~2(초3까지 배운 아이), 「교점」「선분」 말을 쓴다 — 「선과 선이 만나서 생긴 점을 교점이라고 한다.」
// 선이 하나 늘 때마다 새 선이 앞의 선들과 한 번씩 만난다 → 1, 2, 3 …개씩 늘어난다. 선은 한 원의 접선으로 그려 평행·세 선이 한 점에서 만나는 일이 없게 한다.
const tangentLine = (c, r, deg) => { const a = deg * Math.PI / 180, n = P(Math.cos(a), Math.sin(a)), q = P(c.x + n.x * r, c.y + n.y * r), d = P(-n.y, n.x); return { q, d }; };
const meet = (L1, L2) => { const det = L1.d.x * L2.d.y - L1.d.y * L2.d.x; const t = ((L2.q.x - L1.q.x) * L2.d.y - (L2.q.y - L1.q.y) * L2.d.x) / det; return P(L1.q.x + L1.d.x * t, L1.q.y + L1.d.y * t); };
const LINE_COLORS = [C.blue, C.green, C.orange, C.purple];
// 직선을 판 안(x0~x1, y0~y1)으로 자르는 매개변수 범위
const clipT = (L, x0, y0, x1, y1) => { let lo = -1e9, hi = 1e9; for (const [q, d, a, b] of [[L.q.x, L.d.x, x0, x1], [L.q.y, L.d.y, y0, y1]]) { if (Math.abs(d) < 1e-9) continue; const ta = (a - q) / d, tb = (b - q) / d; lo = Math.max(lo, Math.min(ta, tb)); hi = Math.min(hi, Math.max(ta, tb)); } return [lo, hi]; };
const intersections = {
  id: "intersections",
  unit: "COUNT · 사고력 세기",
  title: "교점의 개수 — 선이 늘 때마다 1, 2, 3 …개씩",
  vary: "다른 모양으로",
  morph: true,
  params(seed) { const t = pick([0, 14, -12, 26], seed); return { turn: t, r: pick([56, 60, 52, 58], seed) }; },
  scenes: [
    { say: "선과 선이 만나서 생긴 점을 교점이라고 해요. 두 선이 만나는 곳에 교점이 하나 생겼어요.", line: "교점 = 선과 선이 만나서 생긴 점", ms: 3200 },
    { say: "선이 2개면 교점은 1개예요.", line: "선 2개 → 교점 1개", why: "두 선은 한 번 만나요", ms: 2400 },
    { say: "선을 하나 더 그어요. 새 선은 앞의 두 선과 한 번씩 만나서 교점이 2개 늘어요. 모두 1 더하기 2, 3개예요.", line: "선 3개 → 교점 1 + 2 = 3개", why: "새 선이 앞의 선 2개와 만나요", ms: 3600 },
    { say: "선을 또 하나 그어요. 이번에는 앞의 세 선과 만나서 교점이 3개 늘어요. 모두 1 더하기 2 더하기 3, 6개예요.", line: "선 4개 → 교점 1 + 2 + 3 = 6개", why: "새 선이 앞의 선 3개와 만나요", ms: 3600 },
    { say: "선이 하나 늘 때마다 교점은 1개, 2개, 3개씩 늘어요. 선이 10개면 1부터 9까지 더해서 45개예요.", line: "선 10개 → 1 + 2 + … + 9 = 45개", why: "선이 하나 늘면 교점은 (앞의 선의 수)만큼 늘어요", ms: 3600 },
    { say: "같은 계단을 거꾸로 얹으면 9칸, 10줄인 직사각형이 돼요. 직사각형은 90칸이고 계단은 그 반이라 45예요. 그래서 10 곱하기 9를 2로 나눠도 돼요.", line: "10 × 9 ÷ 2 = 45", why: "계단 두 개가 직사각형 하나", ms: 4200 }
  ],
  draw(f, k, p) {
    const s = [0, 1, 2, 3, 4, 5].map((i) => phase(k, i)), c = P(320, 196);
    const angs = [200, 245, 290, 335].map((a) => a + p.turn), lines = angs.map((a) => tangentLine(c, p.r, a));
    const shown = s[3] > 0 ? 4 : s[2] > 0 ? 3 : 2;
    const grow = [1, 1, s[2] > 0 ? s[2] : 0, s[3] > 0 ? s[3] : 0];
    const fade = 1 - phase(k, 4, 0, 0.5);   // 5장면부터 선 그림은 걷고 계단으로 수를 센다
    for (let i = 0; i < shown; i += 1) {
      const L = lines[i], [t0, t1] = clipT(L, 40, 30, 600, 370), a = P(L.q.x + L.d.x * t0, L.q.y + L.d.y * t0), b = P(L.q.x + L.d.x * t1, L.q.y + L.d.y * t1);
      const g = i < 2 ? s[0] : grow[i];
      f.seg(lerp(a, b, 0.5 - g / 2), lerp(a, b, 0.5 + g / 2), { stroke: LINE_COLORS[i], w: 3, opacity: fade * (i < 2 ? 1 : clamp(g * 3)) });
    }
    // 교점: 선 j가 나올 때 앞의 선 i(< j)와 만나는 점
    const show = (j) => (j < 2 ? s[0] : j === 2 ? s[2] : s[3]);
    for (let j = 1; j < shown; j += 1) for (let i = 0; i < j; i += 1) {
      const m = meet(lines[i], lines[j]), on = clamp(show(j) * 3 - 1.6 - i * 0.25);
      if (on > 0) f.dot(m, { r: 6, fill: j === shown - 1 && s[4] <= 0 && j > 1 ? C.red : C.ink, opacity: on * fade });
    }
    if (s[0] > 0 && s[2] <= 0) { const m = meet(lines[0], lines[1]); f.label(P(m.x, m.y - 26), "교점", { size: 19, color: C.red, opacity: clamp(s[0] * 3 - 2) }); }
    const tally = s[3] > 0 ? "선 4개 → 교점 6개" : s[2] > 0 ? "선 3개 → 교점 3개" : s[1] > 0 ? "선 2개 → 교점 1개" : "";
    if (tally && s[4] <= 0) f.note(P(320, 418), tally, { color: C.red });
    // 4·5장면: 계단으로 1, 2, 3 … 9를 쌓아 합을 본다
    if (s[4] > 0) {
      const u = 19, x0 = 150, y0 = 352;
      for (let col = 1; col <= 9; col += 1) for (let h = 0; h < col; h += 1) {
        const on = clamp(s[4] * 12 - col * 1.1);
        if (on > 0) f.poly([P(x0 + (col - 1) * u * 2.1, y0 - h * u), P(x0 + (col - 1) * u * 2.1 + u * 1.8, y0 - h * u), P(x0 + (col - 1) * u * 2.1 + u * 1.8, y0 - (h + 1) * u + 2), P(x0 + (col - 1) * u * 2.1, y0 - (h + 1) * u + 2)], { fill: C.blueSoft, stroke: C.blue, w: 1.2, opacity: on });
      }
      // 6장면: 같은 계단을 거꾸로 얹으면(주황) 9칸 × 10줄 직사각형 — 그 반이 45
      if (s[5] > 0) for (let col = 1; col <= 9; col += 1) for (let h = col; h < 10; h += 1) {
        const on = clamp(s[5] * 12 - (10 - col) * 1.1);
        if (on > 0) f.poly([P(x0 + (col - 1) * u * 2.1, y0 - h * u), P(x0 + (col - 1) * u * 2.1 + u * 1.8, y0 - h * u), P(x0 + (col - 1) * u * 2.1 + u * 1.8, y0 - (h + 1) * u + 2), P(x0 + (col - 1) * u * 2.1, y0 - (h + 1) * u + 2)], { fill: C.orangeSoft, stroke: C.orange, w: 1.2, opacity: on });
      }
      if (s[5] > 0.6) f.label(P(x0 + 9 * u * 2.1 + 34, y0 - 5 * u), "10줄", { size: 17, color: C.orange, opacity: clamp(s[5] * 3 - 2) });
      for (let col = 1; col <= 9; col += 1) f.label(P(x0 + (col - 1) * u * 2.1 + u * 0.9, y0 + 26), String(col), { size: 16, opacity: clamp(s[4] * 12 - col * 1.1) });
      f.note(P(320, 418), s[5] > 0 ? "9칸 × 10줄 = 90, 그 반이 45" : "1 + 2 + … + 9 = 45", { color: C.red, opacity: clamp(s[4] * 3 - 2) });
    }
  }
};

// ── 사고력 세기 ② ~ ⑦ (원장 강의 필기, DESIGN.md 4절) ─────────────
// 그림 속 수는 모두 그려진 모양에서 코드로 세고, 설명과 어긋나면 throw 한다.
const must = (ok, msg) => { if (!ok) throw new Error(`세기 그림 수가 어긋나요: ${msg}`); };
const tri = (n) => n * (n + 1) / 2;
const choose2 = (n) => n * (n - 1) / 2;
const GROUP = [C.blue, C.green, C.orange, C.purple, C.red, C.teal];
const GROUP_SOFT = [C.blueSoft, C.greenSoft, C.orangeSoft, C.purpleSoft, C.redSoft, C.blueSoft];
const shrinkPts = (pts, d) => { const c = P(pts.reduce((s, q) => s + q.x, 0) / pts.length, pts.reduce((s, q) => s + q.y, 0) / pts.length); return pts.map((q) => { const l = Math.hypot(c.x - q.x, c.y - q.y) || 1; return P(q.x + (c.x - q.x) / l * d * 1.4, q.y + (c.y - q.y) / l * d * 1.4); }); };
const hBracket = (f, a, b, y, o) => { f.seg(P(a, y), P(b, y), o); f.seg(P(a, y - 4), P(a, y + 4), o); f.seg(P(b, y - 4), P(b, y + 4), o); };
const vBracket = (f, x, a, b, o) => { f.seg(P(x, a), P(x, b), o); f.seg(P(x - 4, a), P(x + 4, a), o); f.seg(P(x - 4, b), P(x + 4, b), o); };
const starPts = (c, R) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * 0.45 : R; return P(c.x + r * Math.cos(a), c.y + r * Math.sin(a)); });
const clamp01 = (t) => clamp(t, 0, 1);

// ── ② 나눈 면(영역)의 개수: 피자 ──
const PZ = { c: P(320, 186), r: 128 };
const chordOf = (a, d) => { const th = a * Math.PI / 180, u = P(Math.cos(th), -Math.sin(th)), n = P(Math.sin(th), Math.cos(th)), h = Math.sqrt(Math.max(PZ.r * PZ.r - d * d, 1)), q = P(PZ.c.x + n.x * d, PZ.c.y + n.y * d); return { a, d, n, u, h, p0: P(q.x - u.x * h, q.y - u.y * h), p1: P(q.x + u.x * h, q.y + u.y * h) }; };
const chordCross = (A, B) => { const det = A.n.x * B.n.y - A.n.y * B.n.x; if (Math.abs(det) < 1e-6) return null; const x = (A.d * B.n.y - B.d * A.n.y) / det, y = (A.n.x * B.d - B.n.x * A.d) / det; return Math.hypot(x, y) < PZ.r - 0.5 ? P(PZ.c.x + x, PZ.c.y + y) : null; };
const expectRegions = (ch) => { let x = 0; for (let i = 0; i < ch.length; i += 1) for (let j = i + 1; j < ch.length; j += 1) if (chordCross(ch[i], ch[j])) x += 1; return 1 + ch.length + x; };
const regionMemo = new Map();
// 선들이 나눈 영역을 표본점으로 센다(부호 조합이 같은 점 = 같은 영역). 번호를 붙일 자리는 선에서 가장 먼 점.
function regionsOf(ch) {
  const key = ch.map((L) => `${L.a.toFixed(2)}:${L.d.toFixed(2)}`).join("|");
  if (regionMemo.has(key)) return regionMemo.get(key);
  const { c, r } = PZ, best = new Map();
  for (let y = Math.ceil(c.y - r); y <= c.y + r; y += 2) for (let x = Math.ceil(c.x - r); x <= c.x + r; x += 2) {
    const dx = x - c.x, dy = y - c.y, rr = Math.hypot(dx, dy);
    if (rr > r - 1) continue;
    let sig = "", clear = r - rr;
    for (const L of ch) { const g = dx * L.n.x + dy * L.n.y - L.d; sig += g > 0 ? "1" : "0"; clear = Math.min(clear, Math.abs(g)); }
    const cur = best.get(sig);
    if (!cur || clear > cur.clear) best.set(sig, { x, y, clear });
  }
  const list = [...best.values()].sort((a, b) => Math.round(a.y / 40) - Math.round(b.y / 40) || a.x - b.x);
  must(list.length === expectRegions(ch), `영역 ${list.length}개 ≠ 식 ${expectRegions(ch)}개`);
  if (regionMemo.size > 80) regionMemo.clear();
  regionMemo.set(key, list);
  return list;
}
// 선의 위치는 늘 같은 부호(−, +, −, +)로 한가운데에서 떨어뜨려, 다른 모양으로 바뀌는 중에도 세 선이 한 점에서 만나는 일이 없게 한다
const REGION_VARIANTS = [
  { a: [8, 52, 100, 148], d: [-30, 34, -28, 32] },
  { a: [20, 62, 108, 152], d: [-34, 30, -32, 36] },
  { a: [0, 46, 92, 140], d: [-28, 36, -34, 30] },
  { a: [30, 70, 118, 160], d: [-36, 32, -30, 34] }
];
const regions = {
  id: "regions",
  unit: "COUNT · 사고력 세기",
  title: "나눈 면(영역)의 개수 — 피자를 자르면",
  vary: "다른 방향으로 자르기",
  morph: true,
  params(seed) { return REGION_VARIANTS[seed % REGION_VARIANTS.length]; },
  scenes: [
    { say: "피자를 칼로 자르면 몇 조각이 될까요? 선으로 나누어진 한 칸 한 칸을 영역이라고 해요. 아직 자르지 않은 피자는 영역이 1개예요.", line: "영역 = 선으로 나누어진 한 칸 한 칸", why: "자르지 않으면 통째로 1개예요", ms: 3400 },
    { say: "칼로 한 번 곧게 자르면 영역이 2개가 돼요.", line: "자르기 1번 → 영역 2개", why: "한 칸이 둘로 나뉘어요", ms: 2600 },
    { say: "두 번째 선은 첫째 선과 한 번 만나요. 선과 선이 만나서 생긴 점을 교점이라고 해요. 새 선은 교점에서 두 토막이 되고, 토막마다 영역을 하나씩 둘로 갈라서 영역이 2개 늘어요. 모두 2 더하기 2, 4개예요.", line: "자르기 2번 → 2 + 2 = 4개", why: "교점 1개 → 선이 2토막 → 영역 2개가 늘어요", ms: 4600 },
    { say: "세 번째 선은 앞의 두 선과 만나서 교점이 2개 생겨요. 새 선이 3토막이 되니까 영역이 3개 늘어요. 모두 2 더하기 2 더하기 3, 7개예요.", line: "자르기 3번 → 2 + 2 + 3 = 7개", why: "교점 2개 → 선이 3토막 → 영역 3개가 늘어요", ms: 4200 },
    { say: "네 번째 선은 교점이 3개라서 4토막이 되고, 영역이 4개 늘어요. 모두 11개예요. 처음 1개에 1, 2, 3, 4를 더한 것과 같아요.", line: "자르기 4번 → 1 + (1 + 2 + 3 + 4) = 11개", why: "새 선이 가를 수 있는 영역의 수는 (앞의 선의 수 + 1)개예요", ms: 4400 },
    { say: "반대로 가장 적게 나누려면 선끼리 만나지 않게 나란히 자르면 돼요. 한 번 자를 때마다 영역이 1개씩만 늘어서, 4번 자르면 5개예요.", line: "나란히 4번 자르면 4 + 1 = 5개(가장 적게)", why: "교점이 없으면 새 선이 토막 나지 않아요", ms: 4000 },
    { say: "피자를 10번 자르면 가장 적게는 10 더하기 1, 11조각이에요. 가장 많게는 1 더하기 1부터 10까지의 합, 1 더하기 55, 56조각이에요.", line: "10번 자르면 최소 11개, 최대 1 + 55 = 56개", why: "선이 하나 늘 때마다 늘어나는 영역이 1개, 2개, 3개 … 10개로 커져요", ms: 4400 }
  ],
  draw(f, k, p) {
    const s = [0, 1, 2, 3, 4, 5, 6].map((i) => phase(k, i)), { c, r } = PZ;
    const si = Math.max(0, Math.ceil(k) - 1);   // 장면 i가 끝났을 때(k = i + 1)도 그 장면의 그림이어야 한다
    const X = p.a.map((a, i) => chordOf(a, p.d[i]));
    const PAR = [-0.62, -0.21, 0.21, 0.62].map((q) => chordOf(p.a[1], q * r));
    const cnt = [0, 1, 2, 3, 4].map((m) => regionsOf(X.slice(0, m)).length);
    must(cnt.join() === "1,2,4,7,11", `세기 ${cnt.join()}`);
    must(cnt.every((v, m) => v === 1 + tri(m)), "1 + (1 + 2 + … ) 식");
    const par = regionsOf(PAR).length;
    must(par === PAR.length + 1, `나란히 ${par}`);
    const base = 1 - phase(k, 6, 0, 0.4), mulX = k < 5 ? 1 : 1 - phase(k, 5, 0, 0.3);
    f.circle(c, r, { fill: C.orangeSoft, stroke: C.ink, w: 3, opacity: base });
    const badges = (list, op) => { if (op > 0) list.forEach((q, i) => f.label(P(q.x, q.y), String(i + 1), { size: 14, color: C.ink, opacity: op })); };
    // 교차하는 선들
    X.forEach((L, j) => {
      const g = phase(k, j + 1, 0, 0.5);
      if (g <= 0) return;
      f.seg(L.p0, L.p1, { stroke: GROUP[j], w: 3, grow: g, opacity: mulX * base });
      for (let i = 0; i < j; i += 1) {
        const q = chordCross(X[i], L); if (!q) continue;
        const frac = ((q.x - L.p0.x) * L.u.x + (q.y - L.p0.y) * L.u.y) / (2 * L.h);
        f.dot(q, { r: 6, fill: C.red, opacity: clamp((g - frac) * 8) * mulX * base });
      }
    });
    if (si === 0) badges(regionsOf([]), phase(k, 0, 0.3, 0.8));
    else if (si < 5) {
      const i = si;
      badges(regionsOf(X.slice(0, i - 1)), 1 - phase(k, i, 0.25, 0.5));   // 앞 그림의 번호는 사라지고
      badges(regionsOf(X.slice(0, i)), phase(k, i, 0.5, 0.95));            // 방금 그은 선까지의 번호가 붙는다
    } else badges(regionsOf(X), mulX * base);
    // 나란히 자르기(가장 적게)
    if (si >= 5) {
      PAR.forEach((L, j) => { const g = phase(k, 5, 0.3 + 0.12 * j, 0.55 + 0.12 * j); if (g > 0) f.seg(L.p0, L.p1, { stroke: C.blue, w: 3, grow: g, opacity: base }); });
      badges(regionsOf(PAR), phase(k, 5, 0.8, 1) * base);
    }
    // 식 한 줄
    const parts = cnt.slice(1).map((v, i) => (i === 0 ? v : v - cnt[i]));
    if (si === 0) f.note(P(320, 418), `영역 ${cnt[0]}개`, { color: C.red, opacity: phase(k, 0, 0.3, 0.8) });
    else if (si < 5) { const i = si; f.note(P(320, 418), i === 1 ? `자르기 1번 → 영역 ${cnt[1]}개` : `자르기 ${i}번 → ${parts.slice(0, i).join(" + ")} = ${cnt[i]}개`, { color: C.red, opacity: phase(k, i, 0.45, 0.9) }); }
    else if (si === 5) f.note(P(320, 418), `나란히 ${PAR.length}번 → ${PAR.length} + 1 = ${par}개`, { color: C.red, opacity: phase(k, 5, 0.8, 1) });
    // 10번 자르기 표
    const t6 = phase(k, 6, 0.25, 0.9);
    if (t6 > 0) {
      const maxV = Array.from({ length: 10 }, (_, i) => 1 + tri(i + 1)), minV = Array.from({ length: 10 }, (_, i) => i + 2);
      for (let n = 1; n <= 4; n += 1) must(maxV[n - 1] === cnt[n], `표 ${n}`);
      must(maxV[9] === 56 && minV[9] === 11, "10번 56·11");
      const cx = (n) => 173 + (n - 1) * 46, rows = [[100, "자른 횟수", (n) => String(n), C.ink, C.paper], [160, "최대", (n) => String(maxV[n - 1]), C.red, C.redSoft], [220, "최소", (n) => String(minV[n - 1]), C.blue, C.blueSoft]];
      for (const [y, name, fn, col, soft] of rows) {
        f.label(P(75, y), name, { size: 17, color: col, opacity: t6 });
        for (let n = 1; n <= 10; n += 1) {
          const x = cx(n);
          f.poly([P(x - 21, y - 19), P(x + 21, y - 19), P(x + 21, y + 19), P(x - 21, y + 19)], { fill: n === 10 && y > 100 ? soft : C.paper, stroke: n === 10 ? col : C.soft, w: n === 10 ? 2.6 : 1.4, opacity: t6 });
          f.label(P(x, y), fn(n), { size: 15, color: col, opacity: t6, halo: false });
        }
      }
      f.label(P(320, 300), `최소: 10 + 1 = ${minV[9]}`, { size: 19, color: C.blue, opacity: t6 });
      f.label(P(320, 340), `최대: 1 + (1 + 2 + … + 10) = 1 + ${tri(10)} = ${maxV[9]}`, { size: 19, color: C.red, opacity: t6 });
      f.note(P(320, 418), `피자 10번 → 최소 ${minV[9]}조각, 최대 ${maxV[9]}조각`, { color: C.ink, opacity: t6 });
    }
  }
};

// ── ③ 각의 개수: 반직선이 늘 때마다 ──
const ANG = { O: P(320, 335), L: 236 };
const RAY_NAME = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ", "ㅂ", "ㅅ", "ㅈ", "ㅊ", "ㅋ"];
const ANGLE_VARIANTS = [{ a0: 18, st: 28, a10: 16, s10: 15 }, { a0: 12, st: 29, a10: 14, s10: 16 }, { a0: 25, st: 26, a10: 20, s10: 15 }, { a0: 16, st: 27, a10: 22, s10: 15 }];
const angRadius = (i, j) => { const sp = j - i; return 34 + 7 * (sp * (sp - 1) / 2 + (i % sp)); };
const angleCount = (n) => { let c = 0; for (let j = 1; j < n; j += 1) for (let i = 0; i < j; i += 1) c += 1; return c; };
const sumDown = (n) => Array.from({ length: n - 1 }, (_, i) => n - 1 - i);
const angleCount_ = {
  id: "angle-count",
  unit: "COUNT · 사고력 세기",
  title: "각의 개수 — 반직선이 늘 때마다",
  vary: "다른 방향으로",
  morph: true,
  params(seed) { return ANGLE_VARIANTS[seed % ANGLE_VARIANTS.length]; },
  scenes: [
    { say: "점 ㅇ에서 출발해 점 ㄱ 쪽으로 끝없이 뻗는 곧은 선을 반직선 ㅇㄱ이라고 해요. 기호로는 [[ray:ㅇㄱ]]이라고 써요. 반직선 하나로는 각이 안 생겨요.", line: "반직선 ㅇㄱ, 기호 [[ray:ㅇㄱ]]", why: "한 점에서 시작해 한쪽으로 끝없이 뻗어요", ms: 3800 },
    { say: "같은 점 ㅇ에서 반직선 ㅇㄴ을 하나 더 그어요. 한 점에서 시작하는 두 반직선이 벌어진 모양을 각이라고 해요. 반직선이 2개면 각은 1개예요.", line: "반직선 2개 → 각 1개", why: "각 하나는 반직선 두 개로 만들어요", ms: 4000 },
    { say: "반직선을 하나 더 그어요. 새 반직선은 앞의 반직선 2개와 하나씩 짝이 되어 각이 2개 늘어요. 모두 2 더하기 1, 3개예요.", line: "반직선 3개 → 각 2 + 1 = 3개", why: "새 반직선이 앞의 반직선 2개와 짝이 돼요", ms: 3800 },
    { say: "또 하나 그으면 앞의 반직선 3개와 짝이 되어 각이 3개 늘어요. 모두 3 더하기 2 더하기 1, 6개예요.", line: "반직선 4개 → 각 3 + 2 + 1 = 6개", why: "새 반직선이 앞의 반직선 3개와 짝이 돼요", ms: 3800 },
    { say: "반직선이 6개면 5 더하기 4 더하기 3 더하기 2 더하기 1, 15개예요. 이것은 6 곱하기 5를 2로 나눈 것과 같아요. 반직선 ㄱㄴ과 ㄴㄱ은 같은 각이라서 두 번씩 센 것을 2로 나눠요.", line: "반직선 6개 → 6 × 5 ÷ 2 = 15개", why: "(반직선 수) × (그 수 − 1)은 같은 각을 두 번씩 센 것이에요", ms: 5000 },
    { say: "거꾸로 각이 45개라면 반직선은 몇 개일까요? □ × (□ − 1) ÷ 2가 45이니까 □ × (□ − 1)은 90이에요. 곱해서 90이 되는 이웃한 두 수를 찾아요. 8 × 7은 56, 9 × 8은 72, 10 × 9는 90이에요. 반직선은 10개예요.", line: "각 45개 → □ × (□ − 1) = 90 → 10 × 9 → 반직선 10개", why: "이웃한 두 수의 곱이 90이 되는 때를 찾아요", ms: 5600 }
  ],
  draw(f, k, p) {
    const { O, L } = ANG, mixv = phase(k, 5, 0, 0.5), si = Math.max(0, Math.ceil(k) - 1);
    const six = (i) => p.a0 + p.st * i, ten = (i) => p.a10 + p.s10 * i;
    const th = (i) => (i < 6 ? six(i) + (ten(i) - six(i)) * mixv : ten(i));
    const rg = [phase(k, 0, 0, 0.6), phase(k, 1, 0, 0.45), phase(k, 2, 0, 0.45), phase(k, 3, 0, 0.45), phase(k, 4, 0, 0.3), phase(k, 4, 0.4, 0.7), ...[6, 7, 8, 9].map((j) => phase(k, 5, 0.1 + 0.08 * (j - 6), 0.35 + 0.08 * (j - 6)))];
    const ag = [0, phase(k, 1, 0.4, 1), phase(k, 2, 0.4, 1), phase(k, 3, 0.4, 1), phase(k, 4, 0.3, 0.6), phase(k, 4, 0.7, 1)];
    const fadeArc = 1 - phase(k, 5, 0, 0.3);
    // 반직선
    for (let j = 0; j < 10; j += 1) {
      const g = rg[j]; if (g <= 0) continue;
      const end = polar(O, L, th(j)), col = j < 6 ? C.ink : C.ink;
      f.seg(O, end, { stroke: col, w: 3, grow: g });
      if (g > 0.98) {
        for (const sgn of [-1, 1]) f.seg(end, polar(end, 11, th(j) + 180 + sgn * 24), { stroke: col, w: 3 });
        f.label(polar(O, L + 20, th(j)), RAY_NAME[j], { size: 18, opacity: clamp((g - 0.98) * 50) });
      }
    }
    // 각(호): 새 반직선 j와 앞의 반직선 i
    if (fadeArc > 0) for (let j = 1; j < 6; j += 1) for (let i = 0; i < j; i += 1) {
      const g = ag[j]; if (g <= 0) continue;
      f.arcPath(O, angRadius(i, j), th(i), th(j), { stroke: GROUP[j - 1], w: 2.4, draw: g, opacity: fadeArc });
    }
    f.dot(O, { r: 6, fill: C.red }); f.label(P(O.x - 18, O.y + 10), "ㅇ", { size: 15, color: C.red });
    // 수 세기(그려진 각을 센다)
    const nRays = [1, 2, 3, 4, 6, 10], counts = nRays.map(angleCount);
    must(counts.join() === "0,1,3,6,15,45", `각 ${counts.join()}`);
    nRays.forEach((n, i) => must(sumDown(n).reduce((a, b) => a + b, 0) === counts[i] && n * (n - 1) / 2 === counts[i], `식 ${n}`));
    {
      const i = Math.min(5, si), n = nRays[i], op = phase(k, i, 0.55, 1);
      let txt;
      if (i === 0) txt = `반직선 1개 → 각 ${counts[0]}개`;
      else if (i === 1) txt = `반직선 2개 → 각 ${counts[1]}개`;
      else if (i < 5) txt = `반직선 ${n}개 → 각 ${sumDown(n).join(" + ")} = ${counts[i]}개`;
      else txt = `각 ${counts[5]}개 → 반직선 ${n}개`;
      f.note(P(320, 418), txt, { color: C.red, opacity: op });
      if (i === 4) f.label(P(150, 52), `${n} × ${n - 1} ÷ 2 = ${counts[4]}`, { size: 19, color: C.red, opacity: op });
    }
    // 5장면: 곱해서 90이 되는 이웃한 두 수
    const t5 = phase(k, 5, 0.55, 1);
    if (t5 > 0) {
      const target = counts[5] * 2, trial = [8, 9, 10];
      must(trial.filter((n) => n * (n - 1) === target).join() === "10", "곱 90");
      trial.forEach((n, ix) => {
        const x = 150 + ix * 170, hit = n * (n - 1) === target, op = clamp(t5 * 3 - ix * 0.6);
        f.poly([P(x - 70, 365), P(x + 70, 365), P(x + 70, 395), P(x - 70, 395)], { fill: hit ? C.greenSoft : C.paper, stroke: hit ? C.green : C.soft, w: hit ? 2.6 : 1.4, opacity: op });
        f.label(P(x, 380), `${n} × ${n - 1} = ${n * (n - 1)}`, { size: 17, color: hit ? C.green : C.ink, opacity: op, halo: false });
      });
      f.label(P(150, 52), `각 ${counts[5]}개 → □ × (□ − 1) = ${target}`, { size: 19, color: C.red, opacity: t5, anchor: "start" });
    }
  }
};

// ── ④ 삼각형의 개수 ①: 꼭짓점에서 밑변으로 그은 선분 ──
const FAN = { ay: 56, by: 236, xl: 80, xr: 560 };
const FAN_STAGE = [[0, 4], [0, 2, 4], [0, 1, 2, 4], [0, 1, 2, 3, 4]];
const FAN_NAME = ["ㄴ", "ㄷ", "ㄹ", "ㅁ", "ㅂ"];
const FAN_VARIANTS = [
  { ax: 320, f: [0, 0.24, 0.5, 0.76, 1], h: 0.45 },
  { ax: 270, f: [0, 0.18, 0.42, 0.7, 1], h: 0.5 },
  { ax: 380, f: [0, 0.3, 0.52, 0.8, 1], h: 0.4 },
  { ax: 320, f: [0, 0.2, 0.55, 0.75, 1], h: 0.5 }
];
function segHit(s1, s2) {
  const r = sub(s1[1], s1[0]), q = sub(s2[1], s2[0]), den = r.x * q.y - r.y * q.x;
  if (Math.abs(den) < 1e-9) return null;
  const w = sub(s2[0], s1[0]), t = (w.x * q.y - w.y * q.x) / den, u = (w.x * r.y - w.y * r.x) / den, e = 1e-6;
  if (t < -e || t > 1 + e || u < -e || u > 1 + e) return null;
  return P(s1[0].x + r.x * t, s1[0].y + r.y * t);
}
// 선분 셋이 서로 두 점씩 만나 삼각형을 이루는 모든 경우를 센다
function trianglesOf(segs) {
  const out = [];
  for (let a = 0; a < segs.length; a += 1) for (let b = a + 1; b < segs.length; b += 1) for (let c = b + 1; c < segs.length; c += 1) {
    const h = [segHit(segs[a], segs[b]), segHit(segs[b], segs[c]), segHit(segs[a], segs[c])];
    if (h.some((q) => !q)) continue;
    if (dist(h[0], h[1]) < 0.5 || dist(h[1], h[2]) < 0.5 || dist(h[0], h[2]) < 0.5) continue;
    if (Math.abs((h[1].x - h[0].x) * (h[2].y - h[0].y) - (h[1].y - h[0].y) * (h[2].x - h[0].x)) < 1) continue;
    out.push([a, b, c]);
  }
  return out;
}
const trianglesFan = {
  id: "triangles-fan",
  unit: "COUNT · 사고력 세기",
  title: "삼각형의 개수 ① — 밑변의 선분 하나가 삼각형 하나",
  vary: "다른 모양으로",
  morph: true,
  params(seed) { return FAN_VARIANTS[seed % FAN_VARIANTS.length]; },
  scenes: [
    { say: "삼각형 ㄱㄴㅂ이에요. 두 점을 곧게 이은 선을 선분이라고 해요. 밑변은 선분 [[seg:ㄴㅂ]]이고, 삼각형은 1개예요.", line: "삼각형 ㄱㄴㅂ → 1개", why: "아직 선분을 더 긋지 않았어요", ms: 3400 },
    { say: "꼭짓점 ㄱ에서 밑변의 점 ㄹ로 선분을 하나 그어요. 밑변이 선분 [[seg:ㄴㄹ]]과 선분 [[seg:ㄹㅂ]] 두 조각이 돼요. 밑변 위의 선분 하나마다 삼각형이 하나씩 생겨요. 작은 삼각형 2개, 큰 삼각형 1개, 모두 3개예요.", line: "밑변 위의 선분 3개 → 삼각형 2 + 1 = 3개", why: "밑변 위의 선분 하나 = 삼각형 하나", ms: 5000 },
    { say: "선분을 하나 더 그어서 밑변이 3조각이 됐어요. 한 조각짜리가 3개, 두 조각을 이은 것이 2개, 세 조각을 이은 것이 1개예요. 삼각형은 3 더하기 2 더하기 1, 6개예요.", line: "밑변이 3조각 → 3 + 2 + 1 = 6개", why: "조각을 이은 개수별로 따로 세요", ms: 4600 },
    { say: "밑변이 4조각이면 4 더하기 3 더하기 2 더하기 1, 10개예요.", line: "밑변이 4조각 → 4 + 3 + 2 + 1 = 10개", why: "한 조각짜리 4개, 두 조각 3개, 세 조각 2개, 네 조각 1개", ms: 4200 },
    { say: "밑변 위의 점은 조각 수보다 1개 많아서 5개예요. 점 2개를 고르면 밑변의 선분이 하나 정해지고, 삼각형도 하나 정해져요. 같은 점 두 개를 두 번 세지 않도록 2로 나누면 5 곱하기 4 나누기 2, 10개예요.", line: "점 5개 → 5 × 4 ÷ 2 = 10개", why: "점 2개를 고르면 밑변의 선분이 하나 정해져요", ms: 5000 },
    { say: "가로선을 하나 더 그으면 층이 2개가 돼요. 가로선을 밑변으로 하는 삼각형이 10개, 원래 밑변을 쓰는 삼각형이 10개예요. 그래서 10 곱하기 2, 20개예요.", line: "층이 2개 → 10 × 2 = 20개", why: "층마다 꼭짓점 ㄱ에서 시작하는 삼각형이 똑같이 10개씩이에요", ms: 5000 }
  ],
  draw(f, k, p) {
    const A = P(p.ax, FAN.ay), by = FAN.by, X = (i) => FAN.xl + (FAN.xr - FAN.xl) * p.f[i], B = (i) => P(X(i), by);
    const segsOf = (st, hz) => { const sg = st.map((i) => [A, B(i)]); sg.push([B(st[0]), B(st[st.length - 1])]); if (hz) sg.push(hz); return sg; };
    const stg = FAN_STAGE.map((st) => {
      const pairs = []; for (let a = 0; a < st.length; a += 1) for (let b = a + 1; b < st.length; b += 1) pairs.push({ a: st[a], b: st[b], len: b - a });
      pairs.sort((u, v) => u.len - v.len || u.a - v.a);
      const n = trianglesOf(segsOf(st)).length;
      must(n === pairs.length && n === choose2(st.length), `삼각형 ${n}개 ≠ 선분 ${pairs.length}개`);
      return { st, pairs, n };
    });
    must(stg.map((x) => x.n).join() === "1,3,6,10", "삼각형 1,3,6,10");
    const H0 = lerp(A, B(0), p.h), H4 = lerp(A, B(4), p.h), tW = trianglesOf(segsOf(FAN_STAGE[3], [H0, H4])), mm = FAN_STAGE[3].length;
    const perBase = tW.filter((t) => t.includes(mm)).length, perHz = tW.filter((t) => t.includes(mm + 1)).length;
    must(perBase === 10 && perHz === 10 && tW.length === 20 && tW.length === perBase * 2, `층 ${perHz}+${perBase}=${tW.length}`);
    const si = k <= 4 ? Math.max(0, Math.ceil(k) - 1) : 3, u = k <= 4 ? k - si : 1, st = stg[si].st, prev = si > 0 ? FAN_STAGE[si - 1] : [];
    // 선분(꼭짓점 ㄱ에서 밑변까지)
    for (const i of FAN_STAGE[3]) {
      if (!st.includes(i)) continue;
      const fresh = k <= 4 && !prev.includes(i), g = fresh ? phase(k, si, 0, si === 0 ? 0.5 : 0.35) : 1;
      f.seg(A, B(i), { stroke: C.ink, w: 2.8, grow: g });
      f.dot(B(i), { r: 4.5, opacity: g }); f.label(P(X(i), by + 18), FAN_NAME[i], { size: 15, opacity: clamp(g * 2 - 1) });
    }
    f.seg(B(st[0]), B(st[st.length - 1]), { stroke: C.ink, w: 2.8, grow: k <= 4 && si === 0 ? phase(k, 0, 0, 0.5) : 1 });
    f.dot(A, { r: 4.5 }); f.label(P(p.ax, FAN.ay - 18), "ㄱ", { size: 15 });
    // 밑변 위의 선분(괄호)과 그 선분이 만드는 삼각형
    const brY = (len) => by + 34 + 11 * (len - 1);
    const maxLen = st.length - 1;
    const sceneNote = (txt, op) => f.note(P(320, 418), txt, { color: C.red, opacity: op });
    if (k <= 4) {
      for (const pr of stg[si].pairs) {
        const g = pr.len, start = 0.12 + 0.76 * (g - 1) / maxLen, step = 0.76 / maxLen, br = clamp((u - start) * 8), fill = br * (1 - clamp((u - (start + step)) * 6));
        if (fill > 0) f.poly([A, B(pr.a), B(pr.b)], { fill: GROUP_SOFT[g - 1], fillOpacity: 0.55, stroke: GROUP[g - 1], w: 2, opacity: fill });
        if (br > 0) hBracket(f, X(pr.a) + 4, X(pr.b) - 4, brY(g), { stroke: GROUP[g - 1], w: 3, opacity: br });
      }
      const lens = []; for (let g = 1; g <= maxLen; g += 1) lens.push(stg[si].pairs.filter((q) => q.len === g).length);
      sceneNote(si === 0 ? `삼각형 ${stg[0].n}개` : `${lens.join(" + ")} = ${stg[si].n}개`, phase(k, si, 0.4, 0.9));
    } else if (k <= 5) {
      const all = stg[3].pairs, u4 = k - 4, q = Math.min(all.length - 1, Math.floor(clamp((u4 - 0.1) / 0.85) * all.length));
      all.forEach((pr, i) => hBracket(f, X(pr.a) + 4, X(pr.b) - 4, brY(pr.len), { stroke: i === q ? C.red : GROUP[pr.len - 1], w: i === q ? 4 : 2.2, opacity: i === q ? 1 : 0.4 }));
      f.poly([A, B(all[q].a), B(all[q].b)], { fill: C.redSoft, fillOpacity: 0.6, stroke: C.red, w: 2.4 });
      f.label(P(585, 105), `${q + 1} / ${all.length}`, { size: 19, color: C.red });
      sceneNote(`점 ${mm}개 → ${mm} × ${mm - 1} ÷ 2 = ${stg[3].n}개`, phase(k, 4, 0.3, 0.7));
    } else {
      stg[3].pairs.forEach((pr) => hBracket(f, X(pr.a) + 4, X(pr.b) - 4, brY(pr.len), { stroke: GROUP[pr.len - 1], w: 2.2, opacity: 0.45 }));
      const g = phase(k, 5, 0, 0.4), fl = phase(k, 5, 0.4, 0.8);
      f.poly([A, B(0), B(4)], { fill: C.blueSoft, fillOpacity: 0.6, stroke: "none", w: 0, opacity: fl * 0.7 });
      f.poly([A, H0, H4], { fill: C.orangeSoft, fillOpacity: 0.9, stroke: "none", w: 0, opacity: fl });
      for (const i of FAN_STAGE[3]) f.seg(A, B(i), { stroke: C.ink, w: 2.8 });
      f.seg(H0, lerp(H0, H4, g), { stroke: C.orange, w: 3.6 });
      f.label(P(320, 330), `가로선이 밑변인 삼각형 ${perHz}개`, { size: 17, color: C.orange, opacity: fl });
      f.label(P(320, 362), `원래 밑변이 밑변인 삼각형 ${perBase}개`, { size: 17, color: C.blue, opacity: fl });
      sceneNote(`${perBase} × 2 = ${tW.length}개`, phase(k, 5, 0.6, 1));
    }
  }
};

// ── ⑤ 삼각형의 개수 ②: 정삼각형 격자 ──
const TG_VARIANTS = [
  { xl: 150, xr: 490, xa: 320, yt: 48, yb: 338 },
  { xl: 130, xr: 500, xa: 250, yt: 52, yb: 336 },
  { xl: 160, xr: 520, xa: 400, yt: 46, yb: 340 },
  { xl: 140, xr: 480, xa: 300, yt: 60, yb: 332 }
];
// 격자점 (a, b): a는 오른쪽, b는 위쪽 칸 수. 세 방향 (1,0) (0,1) (1,−1)로 이어진 점 셋이 삼각형이다.
function latticeTriangles(n) {
  const pts = []; for (let b = 0; b <= n; b += 1) for (let a = 0; a <= n - b; a += 1) pts.push([a, b]);
  const ok = (p, q) => { const da = q[0] - p[0], db = q[1] - p[1]; return da === 0 || db === 0 || da + db === 0; };
  const out = [];
  for (let i = 0; i < pts.length; i += 1) for (let j = i + 1; j < pts.length; j += 1) for (let l = j + 1; l < pts.length; l += 1) {
    const [a, b, c] = [pts[i], pts[j], pts[l]];
    if (!ok(a, b) || !ok(b, c) || !ok(a, c)) continue;
    if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) === 0) continue;
    const [p, q, r] = [[a, b, c], [a, c, b], [b, c, a]].find(([x, y]) => x[1] === y[1]);
    out.push({ pts: [a, b, c], up: r[1] > p[1], size: Math.abs(p[0] - q[0]) });
  }
  return out;
}
const tallyTri = (list) => { const t = { up: {}, down: {} }; for (const x of list) { const m = x.up ? t.up : t.down; m[x.size] = (m[x.size] || 0) + 1; } return t; };
const trianglesGrid = {
  id: "triangles-grid",
  unit: "COUNT · 사고력 세기",
  title: "삼각형의 개수 ② — 격자에서 △와 ▽를 크기별로",
  vary: "다른 모양으로",
  morph: true,
  params(seed) { return TG_VARIANTS[seed % TG_VARIANTS.length]; },
  scenes: [
    { say: "한 변이 3칸인 큰 삼각형을 작은 삼각형 칸으로 나눴어요. 삼각형은 크기별로, 위를 보는 △와 아래를 보는 ▽를 따로 세요. 가장 작은 △는 6개예요.", line: "크기 1인 △ → 6개", why: "크기가 같은 것끼리, 방향이 같은 것끼리 따로 세요", ms: 4400 },
    { say: "변이 2칸인 △를 세어요. 큰 삼각형 안에 위쪽 하나, 아래쪽 왼쪽 하나, 아래쪽 오른쪽 하나로 3개예요.", line: "크기 2인 △ → 3개", why: "한 변이 2칸인 △는 3개가 들어가요", ms: 4200 },
    { say: "변이 3칸인 △는 가장 큰 삼각형 하나뿐이에요. △는 모두 6 더하기 3 더하기 1, 10개예요.", line: "△ → 6 + 3 + 1 = 10개", why: "크기 1, 2, 3인 △를 모두 더해요", ms: 4000 },
    { say: "이제 아래를 보는 ▽를 세어요. 크기 1인 ▽는 3개예요. 변이 2칸인 ▽는 이 큰 삼각형에 들어가지 않아요.", line: "크기 1인 ▽ → 3개(더 큰 ▽는 없어요)", why: "▽가 커지려면 큰 삼각형의 변이 더 길어야 해요", ms: 4200 },
    { say: "△가 10개, ▽가 3개예요. 삼각형은 모두 10 더하기 3, 13개예요.", line: "삼각형 → 10 + 3 = 13개", why: "방향별로 센 것을 더해요", ms: 3400 },
    { say: "큰 삼각형의 한 변이 4칸이면 △는 10, 6, 3, 1로 20개, ▽는 크기 1이 6개 크기 2가 1개로 7개예요. 모두 27개예요. 이처럼 한 변이 늘어도 크기별로 따로 세면 빠뜨리지 않아요.", line: "한 변이 4칸 → △ 20개 + ▽ 7개 = 27개", why: "크기와 방향을 나누어 세요", ms: 5600 }
  ],
  draw(f, k, p) {
    const T3 = latticeTriangles(3), T4 = latticeTriangles(4), t3 = tallyTri(T3), t4 = tallyTri(T4);
    const up3 = [1, 2, 3].map((z) => t3.up[z] || 0), dn3 = [1].map((z) => t3.down[z] || 0), up4 = [1, 2, 3, 4].map((z) => t4.up[z] || 0), dn4 = [1, 2].map((z) => t4.down[z] || 0);
    must(up3.join() === "6,3,1" && dn3.join() === "3" && Object.keys(t3.down).length === 1, `n=3 ${up3} ${dn3}`);
    must(up4.join() === "10,6,3,1" && dn4.join() === "6,1" && Object.keys(t4.down).length === 2, `n=4 ${up4} ${dn4}`);
    must(up3.every((v, i) => v === tri(3 - i)) && up4.every((v, i) => v === tri(4 - i)), "△ 식");
    const sum = (a) => a.reduce((x, y) => x + y, 0), tot3 = sum(up3) + sum(dn3), tot4 = sum(up4) + sum(dn4);
    must(tot3 === 13 && tot3 === T3.length && tot4 === 27 && tot4 === T4.length, `합 ${tot3},${tot4}`);
    const Lp = P(p.xl, p.yb), Rp = P(p.xr, p.yb), Tp = P(p.xa, p.yt);
    const pos = (n, a, b) => P(Lp.x + (Rp.x - Lp.x) * a / n + (Tp.x - Lp.x) * b / n, Lp.y + (Rp.y - Lp.y) * a / n + (Tp.y - Lp.y) * b / n);
    const gridLines = (n, op) => {
      for (let t = 0; t <= n; t += 1) {
        f.seg(pos(n, 0, t), pos(n, n - t, t), { stroke: C.ink, w: 2, opacity: op });
        f.seg(pos(n, t, 0), pos(n, t, n - t), { stroke: C.ink, w: 2, opacity: op });
        f.seg(pos(n, 0, t), pos(n, t, 0), { stroke: C.ink, w: 2, opacity: op });
      }
    };
    const polyOf = (n, x) => x.pts.map((q) => pos(n, q[0], q[1]));
    const cen = (n, x) => { const a = x.pts.reduce((s, q) => s + q[0], 0) / 3, b = x.pts.reduce((s, q) => s + q[1], 0) / 3; return pos(n, a, b); };
    const sceneBase = 1 - phase(k, 5, 0, 0.35), n4op = phase(k, 5, 0.2, 0.55);
    const groups = [{ up: true, size: 1, col: 0 }, { up: true, size: 2, col: 1 }, { up: true, size: 3, col: 2 }, { up: false, size: 1, col: 4 }];
    groups.forEach((g, gi) => {
      if (k <= gi) return;
      const items = T3.filter((x) => x.up === g.up && x.size === g.size).sort((x, y) => cen(3, x).y - cen(3, y).y || cen(3, x).x - cen(3, y).x), N = items.length, now = k <= gi + 1, u = k - gi;
      items.forEach((x, i) => {
        const start = 0.08 + 0.8 * i / N, op = now ? clamp((u - start) * 7) : 1, calm = now ? 1 : 0.5;
        const ci = g.size === 2 ? i % 3 : g.col;   // 크기 2인 △는 서로 겹치므로 하나씩 다른 색
        f.poly(polyOf(3, x), { fill: GROUP_SOFT[ci], fillOpacity: now ? 0.6 : 0.4, stroke: GROUP[ci], w: g.size === 3 ? 4 : 3, opacity: op * calm * sceneBase });
        if (now && g.size < 3) f.label(cen(3, x), String(i + 1), { size: 16, color: g.size === 2 ? GROUP[ci] : C.ink, opacity: op });
      });
    });
    gridLines(3, sceneBase);
    if (k <= 5) {
      const i = Math.min(4, Math.max(0, Math.ceil(k) - 1)), op = phase(k, i, 0.4, 0.9);
      const txt = [`작은 △ ${up3[0]}개`, `크기 2인 △ ${up3[1]}개`, `△ ${up3.join(" + ")} = ${sum(up3)}개`, `크기 1인 ▽ ${dn3[0]}개`, `${sum(up3)} + ${sum(dn3)} = ${tot3}개`][i];
      f.note(P(320, 418), txt, { color: C.red, opacity: op });
    }
    // 한 변이 4칸
    if (n4op > 0) {
      T4.filter((x) => !x.up && x.size === 1).forEach((x) => f.poly(polyOf(4, x), { fill: C.redSoft, fillOpacity: 0.7, stroke: C.red, w: 2.2, opacity: n4op }));
      T4.filter((x) => !x.up && x.size === 2).forEach((x) => f.poly(polyOf(4, x), { fill: "none", stroke: C.purple, w: 4.2, opacity: n4op }));
      gridLines(4, n4op);
      f.label(P(320, 372), `△ ${up4.join(" + ")} = ${sum(up4)}개  ·  ▽ ${dn4.join(" + ")} = ${sum(dn4)}개`, { size: 17, color: C.ink, opacity: n4op });
      f.note(P(320, 418), `${sum(up4)} + ${sum(dn4)} = ${tot4}개`, { color: C.red, opacity: n4op });
    }
  }
};

// ── ⑥ 사각형의 개수: 가로 선분 × 세로 선분 ──
const RECT_VARIANTS = [
  { w: [100, 100, 100], h: [90, 90], sh: 0.45 },
  { w: [90, 120, 90], h: [80, 100], sh: 0.35 },
  { w: [115, 85, 100], h: [100, 80], sh: 0.5 },
  { w: [105, 95, 100], h: [85, 95], sh: 0.4 }
];
const rectsOf = (cols, rows) => { const out = []; for (let i1 = 0; i1 < cols; i1 += 1) for (let i2 = i1 + 1; i2 <= cols; i2 += 1) for (let j1 = 0; j1 < rows; j1 += 1) for (let j2 = j1 + 1; j2 <= rows; j2 += 1) out.push({ i1, i2, j1, j2 }); return out; };
const rectangles = {
  id: "rectangles",
  unit: "COUNT · 사고력 세기",
  title: "사각형의 개수 — 가로 선분 × 세로 선분",
  vary: "다른 모양으로",
  morph: true,
  params(seed) { return RECT_VARIANTS[seed % RECT_VARIANTS.length]; },
  scenes: [
    { say: "가로 3칸, 세로 2칸인 격자에서 사각형은 몇 개일까요? 크기별로 세어 봐요. 칸 하나짜리 사각형은 6개예요.", line: "칸 하나짜리 사각형 → 6개", why: "가장 작은 것부터 세요", ms: 3800 },
    { say: "세로가 1칸인 사각형을 더 세어요. 가로로 2칸을 이은 것이 4개, 3칸을 이은 것이 2개예요. 세로가 1칸인 사각형은 6 더하기 4 더하기 2, 12개예요.", line: "세로 1칸 → 6 + 4 + 2 = 12개", why: "가로로 이은 칸 수별로 세요", ms: 5000 },
    { say: "세로가 2칸인 사각형은 가로 1칸이 3개, 가로 2칸이 2개, 가로 3칸이 1개예요. 모두 6개라서 사각형은 12 더하기 6, 18개예요.", line: "세로 2칸 → 3 + 2 + 1 = 6개, 모두 12 + 6 = 18개", why: "세로 2칸짜리도 가로 칸 수별로 세요", ms: 5000 },
    { say: "더 빠른 방법이 있어요. 사각형은 가로 선분 하나와 세로 선분 하나로 정해져요. 위쪽 변 위에는 가로 선분이 3 더하기 2 더하기 1, 6개 있어요.", line: "가로 선분 3 + 2 + 1 = 6개", why: "점 4개에서 2개를 고르면 선분이 하나 정해져요", ms: 4600 },
    { say: "왼쪽 변 위에는 세로 선분이 2 더하기 1, 3개 있어요. 가로 선분 하나와 세로 선분 하나를 짝지으면 사각형이 하나씩 정해져요. 그래서 6 곱하기 3, 18개예요.", line: "사각형 → 6 × 3 = 18개", why: "선분을 하나씩 짝지을 때마다 사각형이 하나 생겨요", ms: 6200 },
    { say: "격자가 비스듬한 평행사변형 모양이어도 같아요. 가로 선분 6개, 비스듬한 선분 3개를 짝지으니 평행사변형이 18개예요.", line: "평행사변형 격자도 6 × 3 = 18개", why: "선분을 세는 방법이 그대로예요", ms: 5600 }
  ],
  draw(f, k, p) {
    const cols = p.w.length, rows = p.h.length, cw = [0], ch = [0];
    p.w.forEach((v) => cw.push(cw[cw.length - 1] + v)); p.h.forEach((v) => ch.push(ch[ch.length - 1] + v));
    const H = ch[rows], X0 = 150, Y0 = 112, shr = p.sh * phase(k, 5, 0, 0.8);
    const pt = (i, j) => P(X0 + cw[i] + shr * (H - ch[j]), Y0 + ch[j]);
    const rp = (r, d = 0) => { const q = [pt(r.i1, r.j1), pt(r.i2, r.j1), pt(r.i2, r.j2), pt(r.i1, r.j2)]; return d ? shrinkPts(q, d) : q; };
    const all = rectsOf(cols, rows), segsH = [], segsV = [];
    for (let i1 = 0; i1 < cols; i1 += 1) for (let i2 = i1 + 1; i2 <= cols; i2 += 1) segsH.push({ i1, i2, len: i2 - i1 });
    for (let j1 = 0; j1 < rows; j1 += 1) for (let j2 = j1 + 1; j2 <= rows; j2 += 1) segsV.push({ j1, j2, len: j2 - j1 });
    segsH.sort((a, b) => a.len - b.len || a.i1 - b.i1); segsV.sort((a, b) => a.len - b.len || a.j1 - b.j1);
    const bySize = {}; for (const r of all) { const key = `${r.i2 - r.i1}x${r.j2 - r.j1}`; bySize[key] = (bySize[key] || 0) + 1; }
    must(all.length === 18 && segsH.length === 6 && segsV.length === 3 && all.length === segsH.length * segsV.length, `사각형 ${all.length} = ${segsH.length} × ${segsV.length}`);
    must(bySize["1x1"] === 6 && bySize["2x1"] + bySize["3x1"] === 6 && bySize["1x1"] + bySize["2x1"] + bySize["3x1"] === 12, "세로 1칸 12");
    must(bySize["1x2"] + bySize["2x2"] + bySize["3x2"] === 6, "세로 2칸 6");
    must(Object.values(bySize).reduce((a, b) => a + b, 0) === all.length, "크기별 합");
    // 칸
    const cells = all.filter((r) => r.i2 - r.i1 === 1 && r.j2 - r.j1 === 1).sort((a, b) => a.j1 - b.j1 || a.i1 - b.i1);
    const old = 1 - phase(k, 3, 0, 0.35);
    cells.forEach((r, i) => {
      const op = k <= 1 ? clamp((k - 0.08 - i * 0.1) * 7) : 1;
      f.poly(rp(r), { fill: C.blueSoft, fillOpacity: 0.6, stroke: "none", w: 0, opacity: op * (k <= 1 ? 1 : old) });
      if (k <= 1) f.label(add(lerp(pt(r.i1, r.j1), pt(r.i2, r.j2), 0.5), P(0, 0)), String(i + 1), { size: 20, color: C.ink, opacity: op });
    });
    const sets = [
      { sc: 1, base: cells.length, list: all.filter((r) => r.j2 - r.j1 === 1 && r.i2 - r.i1 >= 2), col: (r) => (r.i2 - r.i1 === 2 ? C.green : C.orange) },
      { sc: 2, base: cells.length + 6, list: all.filter((r) => r.j2 - r.j1 === 2), col: (r) => [C.purple, C.teal, C.red][r.i2 - r.i1 - 1] }
    ];
    for (const st of sets) {
      if (k <= st.sc) continue;
      const now = k <= st.sc + 1, u = k - st.sc, N = st.list.length, act = now ? Math.min(N - 1, Math.floor(clamp((u - 0.08) / 0.84) * N)) : -1;
      st.list.forEach((r, i) => {
        if (now && i > act) return;
        const hot = now && i === act;
        f.poly(rp(r, 5 + 5 * ((r.i1 + r.j1 * 2) % 3)), { fill: "none", stroke: st.col(r), w: hot ? 4 : 2.4, opacity: (hot ? 1 : 0.3) * old });
      });
      if (now && old > 0) f.label(P(588, 150), `${st.base + act + 1}번째`, { size: 19, color: C.red, opacity: old });
    }
    // 격자선
    for (let j = 0; j <= rows; j += 1) f.seg(pt(0, j), pt(cols, j), { stroke: C.ink, w: 2.6 });
    for (let i = 0; i <= cols; i += 1) f.seg(pt(i, 0), pt(i, rows), { stroke: C.ink, w: 2.6 });
    // 괄호 (가로 선분 위, 세로 선분 왼)
    const topY = (len) => Y0 - 14 - 12 * (len - 1), leftX = (len) => X0 - 18 - 14 * (len - 1);
    const brFade = 1 - phase(k, 5, 0, 0.3);
    const curA = k > 4 && k <= 6 ? Math.min(17, Math.floor(clamp(((k <= 5 ? k - 4 : k - 5) - (k <= 5 ? 0.35 : 0.1)) / (k <= 5 ? 0.6 : 0.8)) * 18)) : -1;
    const hs = curA >= 0 ? curA % 6 : -1, vs = curA >= 0 ? Math.floor(curA / 6) : -1;
    if (k > 3 && brFade > 0) segsH.forEach((sg, i) => {
      const op = clamp((k - 3) * 7 - i * 0.8) * brFade, hot = k > 4 && i === hs && k <= 5;
      hBracket(f, pt(sg.i1, 0).x + 5, pt(sg.i2, 0).x - 5, topY(sg.len), { stroke: hot ? C.red : GROUP[sg.len - 1], w: hot ? 4 : 2.6, opacity: op });
    });
    if (k > 4 && brFade > 0) segsV.forEach((sg, i) => {
      const op = clamp((k - 4) * 14 - i * 1.2) * brFade, hot = i === vs && k <= 5;
      vBracket(f, leftX(sg.len), pt(0, sg.j1).y + 5, pt(0, sg.j2).y - 5, { stroke: hot ? C.red : GROUP[sg.len + 2], w: hot ? 4 : 2.6, opacity: op });
    });
    // 4·5장면: 선분 하나씩 짝지어 사각형 18개를 차례로
    if (curA >= 0) {
      const sg = segsH[hs], sv = segsV[vs], r = { i1: sg.i1, i2: sg.i2, j1: sv.j1, j2: sv.j2 };
      f.poly(rp(r, 4), { fill: C.redSoft, fillOpacity: 0.7, stroke: C.red, w: 3.4 });
      f.label(P(588, 150), `${curA + 1} / ${all.length}`, { size: 19, color: C.red });
    }
    const note = [`칸 하나짜리 ${cells.length}개`, `${cells.length} + ${bySize["2x1"]} + ${bySize["3x1"]} = ${cells.length + bySize["2x1"] + bySize["3x1"]}개`, `12 + ${bySize["1x2"] + bySize["2x2"] + bySize["3x2"]} = ${all.length}개`, `가로 선분 ${[3, 2, 1].map((l) => segsH.filter((s) => s.len === l).length).join(" + ")} = ${segsH.length}개`, `${segsH.length} × ${segsV.length} = ${all.length}개`, `평행사변형 ${segsH.length} × ${segsV.length} = ${all.length}개`];
    const i = Math.min(5, Math.max(0, Math.ceil(k) - 1));
    f.note(P(320, 418), note[i], { color: C.red, opacity: phase(k, i, 0.4, 0.9) });
  }
};

// ── ⑦ 특정 칸이 들어간 도형의 개수: 별 칸 ──
const STAR_VARIANTS = [
  { w: [80, 80, 80, 80], h: [66, 66, 66] },
  { w: [70, 90, 80, 80], h: [60, 72, 66] },
  { w: [85, 75, 85, 75], h: [70, 62, 66] },
  { w: [75, 85, 75, 85], h: [64, 70, 64] }
];
// 별 칸 (sc, sr)을 지나는 칸 사각형: 왼·오른쪽·위·아래로 넓힌 칸 수
const starRects = (cols, rows, sc, sr) => { const out = []; for (let a = 0; a <= sc; a += 1) for (let b = 0; b < cols - sc; b += 1) for (let c = 0; c <= sr; c += 1) for (let d = 0; d < rows - sr; d += 1) out.push({ a, b, c, d }); return out; };
const starCell = {
  id: "star-cell",
  unit: "COUNT · 사고력 세기",
  title: "특정 칸이 들어간 도형의 개수 — 넓히는 가짓수의 곱",
  vary: "다른 모양으로",
  morph: true,
  params(seed) { return STAR_VARIANTS[seed % STAR_VARIANTS.length]; },
  scenes: [
    { say: "별이 들어 있는 사각형만 세어 볼게요. 별이 없는 사각형은 세지 않아요. 별 칸을 왼쪽, 오른쪽, 위, 아래로 얼마나 넓힐지 정하면 사각형이 하나 정해져요.", line: "별 칸을 넓혀서 사각형을 만들어요", why: "별 칸을 지나지 않으면 별이 안 들어가요", ms: 5000 },
    { say: "먼저 왼쪽으로 넓혀 봐요. 안 넓히면 0칸, 1칸, 2칸까지 넓힐 수 있어요. 넓힐 수 있는 칸이 2개이고 안 넓히는 경우가 1가지 더 있어서 3가지예요.", line: "왼쪽으로 넓히기 → 2 + 1 = 3가지", why: "넓힐 수 있는 칸 수 + 안 넓히기 1가지", ms: 5200 },
    { say: "오른쪽으로는 0칸, 1칸까지 넓힐 수 있어요. 넓힐 수 있는 칸이 1개이고 안 넓히는 경우가 1가지 더 있어서 2가지예요.", line: "오른쪽으로 넓히기 → 1 + 1 = 2가지", why: "넓힐 수 있는 칸 수 + 안 넓히기 1가지", ms: 4400 },
    { say: "위로도 0칸, 1칸까지 넓힐 수 있어서 2가지예요.", line: "위로 넓히기 → 1 + 1 = 2가지", why: "넓힐 수 있는 칸 수 + 안 넓히기 1가지", ms: 3600 },
    { say: "아래로도 0칸, 1칸까지 넓힐 수 있어서 2가지예요.", line: "아래로 넓히기 → 1 + 1 = 2가지", why: "넓힐 수 있는 칸 수 + 안 넓히기 1가지", ms: 3600 },
    { say: "왼쪽, 오른쪽, 위, 아래에서 하나씩 골라 이으면 사각형이 하나 정해져요. 모든 경우를 차례로 보면 3 곱하기 2 곱하기 2 곱하기 2, 24개예요.", line: "3 × 2 × 2 × 2 = 24개", why: "넷을 하나씩 골라 이으면 사각형이 하나 정해져요", ms: 7000 },
    { say: "맞는지 작은 격자에서 확인해요. 가로 3칸, 세로 2칸에서 별은 위쪽 가운데 칸이에요. 크기별로 세면 1 더하기 2 더하기 1 더하기 1 더하기 2 더하기 1, 8개예요. 방법대로 곱하면 2 곱하기 2 곱하기 1 곱하기 2, 8개로 같아요.", line: "크기별로 센 8개 = 2 × 2 × 1 × 2 = 8개", why: "두 방법의 답이 같아요", ms: 7000 }
  ],
  draw(f, k, p) {
    const SC = 2, SR = 1, cols = 4, rows = 3, X0 = 160, Y0 = 70;
    const cw = [0], ch = [0]; p.w.forEach((v) => cw.push(cw[cw.length - 1] + v)); p.h.forEach((v) => ch.push(ch[ch.length - 1] + v));
    const avail = { left: SC, right: cols - 1 - SC, up: SR, down: rows - 1 - SR }, ways = { left: avail.left + 1, right: avail.right + 1, up: avail.up + 1, down: avail.down + 1 };
    const all = starRects(cols, rows, SC, SR), prod = ways.left * ways.right * ways.up * ways.down;
    // 크기별로 센 값과 비교(같은 격자)
    let brute = 0; for (let c1 = 0; c1 < cols; c1 += 1) for (let c2 = c1; c2 < cols; c2 += 1) for (let r1 = 0; r1 < rows; r1 += 1) for (let r2 = r1; r2 < rows; r2 += 1) if (c1 <= SC && SC <= c2 && r1 <= SR && SR <= r2) brute += 1;
    must(all.length === prod && brute === prod && prod === 24 && ways.left === 3 && ways.right === 2 && ways.up === 2 && ways.down === 2, `별 ${all.length} ${brute} ${prod}`);
    const cell = (c, r) => [P(X0 + cw[c], Y0 + ch[r]), P(X0 + cw[c + 1], Y0 + ch[r]), P(X0 + cw[c + 1], Y0 + ch[r + 1]), P(X0 + cw[c], Y0 + ch[r + 1])];
    const cellC = (c, r) => P(X0 + (cw[c] + cw[c + 1]) / 2, Y0 + (ch[r] + ch[r + 1]) / 2);
    const box = (c1, c2, r1, r2, d = 0) => { const q = [P(X0 + cw[c1], Y0 + ch[r1]), P(X0 + cw[c2 + 1], Y0 + ch[r1]), P(X0 + cw[c2 + 1], Y0 + ch[r2 + 1]), P(X0 + cw[c1], Y0 + ch[r2 + 1])]; return d ? shrinkPts(q, d) : q; };
    const gridOp = 1 - phase(k, 6, 0, 0.3), si = Math.max(0, Math.ceil(k) - 1);
    // 선택한 넓히기
    const sel = { a: 0, b: 0, c: 0, d: 0 };
    let counter = "";
    const dirs = ["left", "right", "up", "down"], key = ["a", "b", "c", "d"];
    if (si >= 1 && si <= 4) {
      const i = si, dn = dirs[i - 1], cnt = ways[dn], u = k - i, act = Math.min(cnt - 1, Math.floor(clamp((u - 0.12) / 0.8) * cnt));
      sel[key[i - 1]] = act;
    }
    let q = -1;
    if (si === 5) { q = Math.min(all.length - 1, Math.floor(clamp((k - 5 - 0.08) / 0.88) * all.length)); Object.assign(sel, all[q]); counter = `${q + 1} / ${all.length}`; }
    if (si >= 6) Object.assign(sel, { a: 0, b: 0, c: 0, d: 0 });
    // 칸 채우기와 격자선
    if (gridOp > 0) {
      if (si >= 1 && si <= 5) {
        f.poly(box(SC - sel.a, SC + sel.b, SR - sel.c, SR + sel.d), { fill: C.orangeSoft, fillOpacity: 0.85, stroke: C.red, w: 3.4, opacity: gridOp });
      }
      for (let r = 0; r <= rows; r += 1) f.seg(P(X0, Y0 + ch[r]), P(X0 + cw[cols], Y0 + ch[r]), { stroke: C.ink, w: 2.4, opacity: gridOp });
      for (let c = 0; c <= cols; c += 1) f.seg(P(X0 + cw[c], Y0), P(X0 + cw[c], Y0 + ch[rows]), { stroke: C.ink, w: 2.4, opacity: gridOp });
      f.poly(starPts(cellC(SC, SR), Math.min(p.w[SC], p.h[SR]) * 0.36), { fill: "#f4c542", stroke: C.orange, w: 2, opacity: gridOp });
    }
    // 0장면: 별이 있는 사각형 / 없는 사각형
    if (si === 0) {
      const good = phase(k, 0, 0.15, 0.45), bad = phase(k, 0, 0.5, 0.8);
      f.poly(box(1, 2, 0, 1, 5), { fill: C.greenSoft, fillOpacity: 0.55, stroke: C.green, w: 3.4, opacity: good });
      f.label(P(572, 110), "별이 있어요 ✓", { size: 17, color: C.green, opacity: good });
      f.poly(box(0, 1, 0, 0, 5), { fill: C.redSoft, fillOpacity: 0.45, stroke: C.red, w: 3.4, opacity: bad });
      f.label(P(572, 150), "별이 없어요 ✗", { size: 17, color: C.red, opacity: bad });
      const dl = phase(k, 0, 0.8, 1);
      f.label(P(X0 - 56, cellC(SC, SR).y), "← 왼쪽", { size: 16, color: C.blue, opacity: dl });
      f.label(P(X0 + cw[cols] + 56, cellC(SC, SR).y), "오른쪽 →", { size: 16, color: C.blue, opacity: dl });
      f.label(P(cellC(SC, SR).x, Y0 - 16), "↑ 위", { size: 16, color: C.blue, opacity: dl });
      f.label(P(cellC(SC, SR).x, Y0 + ch[rows] + 18), "↓ 아래", { size: 16, color: C.blue, opacity: dl });
    }
    // 1~4장면: 한 방향의 가짓수를 작은 띠로
    if (si >= 1 && si <= 4) {
      const i = si, dn = dirs[i - 1], cnt = ways[dn], u = k - i, act = Math.min(cnt - 1, Math.floor(clamp((u - 0.12) / 0.8) * cnt)), horiz = i <= 2, len = horiz ? cols : rows, star = horiz ? SC : SR, cs = 28;
      const stripW = horiz ? len * cs : cs, stripH = horiz ? cs : len * cs, gap = 44, total = cnt * stripW + (cnt - 1) * gap, sx = 320 - total / 2, sy = horiz ? 318 : 296;
      const op = clamp((u - 0.05) * 6);
      for (let c = 0; c < cnt; c += 1) {
        const x0 = sx + c * (stripW + gap);
        for (let m = 0; m < len; m += 1) {
          const on = dn === "left" ? (m >= star - c && m <= star) : dn === "right" ? (m >= star && m <= star + c) : dn === "up" ? (m >= star - c && m <= star) : (m >= star && m <= star + c);
          const q4 = horiz ? [P(x0 + m * cs, sy), P(x0 + m * cs + cs, sy), P(x0 + m * cs + cs, sy + cs), P(x0 + m * cs, sy + cs)] : [P(x0, sy + m * cs), P(x0 + cs, sy + m * cs), P(x0 + cs, sy + m * cs + cs), P(x0, sy + m * cs + cs)];
          f.poly(q4, { fill: m === star ? "#f4c542" : on ? C.orangeSoft : C.paper, stroke: c === act ? C.red : C.soft, w: c === act ? 2.4 : 1.6, opacity: op });
        }
        f.label(P(x0 + stripW / 2, sy + stripH + 20), `${c}칸`, { size: 16, color: c === act ? C.red : C.ink, opacity: op });
      }
      f.label(P(575, 130), `${act + 1}번째 / ${cnt}가지`, { size: 17, color: C.red, opacity: op });
    }
    if (counter) {
      f.label(P(575, 130), counter, { size: 19, color: C.red });
      f.label(P(320, 338), `왼쪽 ${sel.a}칸 · 오른쪽 ${sel.b}칸 · 위 ${sel.c}칸 · 아래 ${sel.d}칸`, { size: 18, color: C.ink });
    }
    // 6장면: 작은 격자(가로 3칸, 세로 2칸, 별은 위쪽 가운데)
    const t6 = phase(k, 6, 0.25, 0.8);
    if (t6 > 0) {
      const sc = 1, sr = 0, c2 = 3, r2 = 2, w = 80, h = 70, x0 = 40, y0 = 95;
      const bx = (a, b, c, d, ins = 0) => { const q = [P(x0 + a * w, y0 + c * h), P(x0 + (b + 1) * w, y0 + c * h), P(x0 + (b + 1) * w, y0 + (d + 1) * h), P(x0 + a * w, y0 + (d + 1) * h)]; return ins ? shrinkPts(q, ins) : q; };
      const rs = starRects(c2, r2, sc, sr), sizes = {};
      for (const r of rs) { const kk = `${r.a + r.b + 1}x${r.c + r.d + 1}`; sizes[kk] = (sizes[kk] || 0) + 1; }
      const order = ["1x1", "2x1", "3x1", "1x2", "2x2", "3x2"], vals = order.map((o) => sizes[o] || 0);
      const ways2 = (sc + 1) * (c2 - sc) * (sr + 1) * (r2 - sr);
      must(vals.join() === "1,2,1,1,2,1" && rs.length === 8 && ways2 === 8 && vals.reduce((a, b) => a + b, 0) === ways2, `작은 격자 ${vals} ${rs.length}`);
      const act = Math.min(5, Math.floor(clamp((k - 6 - 0.2) / 0.7) * 6));
      // 지금 세는 크기의 사각형만 칸 위에 칠한다
      rs.forEach((r) => { const oi = order.indexOf(`${r.a + r.b + 1}x${r.c + r.d + 1}`); if (oi === act) f.poly(bx(sc - r.a, sc + r.b, sr - r.c, sr + r.d, 4 + 5 * (r.a % 2 + r.b % 2)), { fill: GROUP_SOFT[oi], fillOpacity: 0.5, stroke: GROUP[oi], w: 3.4, opacity: t6 }); });
      for (let r = 0; r <= r2; r += 1) f.seg(P(x0, y0 + r * h), P(x0 + c2 * w, y0 + r * h), { stroke: C.ink, w: 2.4, opacity: t6 });
      for (let c = 0; c <= c2; c += 1) f.seg(P(x0 + c * w, y0), P(x0 + c * w, y0 + r2 * h), { stroke: C.ink, w: 2.4, opacity: t6 });
      f.poly(starPts(P(x0 + (sc + 0.5) * w, y0 + (sr + 0.5) * h), 24), { fill: "#f4c542", stroke: C.orange, w: 2, opacity: t6 });
      f.label(P(390, 78), "크기별로 세면 (가로 × 세로)", { size: 16, color: C.ink, opacity: t6 });
      order.forEach((o, i) => {
        const [a, b] = o.split("x"), on = i <= act ? 1 : 0.25, y = 118 + i * 34;
        f.label(P(300, y), `가로 ${a}칸 × 세로 ${b}칸 : ${vals[i]}개`, { size: 16, color: GROUP[i], opacity: t6 * on, anchor: "start" });
        // 그 크기의 사각형을 작은 그림으로
        rs.filter((r) => `${r.a + r.b + 1}x${r.c + r.d + 1}` === o).forEach((r, j) => {
          const tx = 478 + j * 54, ty = y - 10, tw = 14, th = 10, tb = (a1, b1, c1, d1) => [P(tx + a1 * tw, ty + c1 * th), P(tx + (b1 + 1) * tw, ty + c1 * th), P(tx + (b1 + 1) * tw, ty + (d1 + 1) * th), P(tx + a1 * tw, ty + (d1 + 1) * th)];
          f.poly(tb(sc - r.a, sc + r.b, sr - r.c, sr + r.d), { fill: GROUP_SOFT[i], fillOpacity: 0.9, stroke: GROUP[i], w: 1.8, opacity: t6 * on });
          f.poly(tb(0, c2 - 1, 0, r2 - 1), { fill: "none", stroke: C.ink, w: 1.4, opacity: t6 * on });
          f.dot(P(tx + (sc + 0.5) * tw, ty + (sr + 0.5) * th), { r: 2.6, fill: "#f4c542", opacity: t6 * on });
        });
      });
      f.label(P(320, 345), `${vals.join(" + ")} = ${vals.reduce((a, b) => a + b, 0)}개`, { size: 19, color: C.ink, opacity: t6 });
      f.label(P(320, 380), `곱으로 세면 ${sc + 1} × ${c2 - sc} × ${sr + 1} × ${r2 - sr} = ${ways2}개`, { size: 19, color: C.red, opacity: t6 });
    }
    const nt = [`별이 있는 사각형만 세요`, `왼쪽 ${avail.left} + 1 = ${ways.left}가지`, `오른쪽 ${avail.right} + 1 = ${ways.right}가지`, `위 ${avail.up} + 1 = ${ways.up}가지`, `아래 ${avail.down} + 1 = ${ways.down}가지`, `${ways.left} × ${ways.right} × ${ways.up} × ${ways.down} = ${prod}개`, `두 방법의 답이 같아요`], sj = Math.min(6, si);
    f.note(P(320, 418), nt[sj], { color: C.red, opacity: phase(k, sj, 0.4, 0.9) });
  }
};


// ══════════ BASIC 2 · 위치와 도형 ══════════
// 원장 2026-12-08: 거리와 중점, 두 직선의 위치 관계, 점과 직선 사이의 거리, 꼬인 위치, 정다각형의 대각선, 정다면체.
// 그림 속 길이·개수는 모두 그려진 모양에서 코드로 구하고, 설명과 어긋나면 throw 한다.
const B2 = "BASIC 2 · 위치와 도형";
const fmt1 = (v) => (Math.round(v * 10) / 10).toFixed(1);
const unitDir = (a, b) => { const d = dist(a, b) || 1; return P((b.x - a.x) / d, (b.y - a.y) / d); };
// 끝없이 이어진다는 화살촉
const endTip = (f, from, to, color, opacity = 1) => {
  const u = unitDir(from, to);
  f.path([P(to.x - 15 * u.x - 9 * u.y, to.y - 15 * u.y + 9 * u.x), to, P(to.x - 15 * u.x + 9 * u.y, to.y - 15 * u.y - 9 * u.x)], { stroke: color, w: 3, opacity });
};
// 직선(양쪽 화살촉): 직선 {q, d}를 상자 안으로 자른다
const LBOX = [30, 96, 610, 386];
const lineAt = (c, deg) => ({ q: c, d: P(Math.cos(deg * Math.PI / 180), -Math.sin(deg * Math.PI / 180)), ang: deg });
const onLine = (L, s) => P(L.q.x + L.d.x * s, L.q.y + L.d.y * s);
function infLine(f, L, { stroke = C.ink, w = 3.2, opacity = 1, box = LBOX } = {}) {
  if (opacity <= 0) return;
  const [t0, t1] = clipT(L, ...box), a = onLine(L, t0), b = onLine(L, t1);
  f.seg(a, b, { stroke, w, opacity });
  endTip(f, b, a, stroke, opacity); endTip(f, a, b, stroke, opacity);
}
// 평행 표시(>): 점 q에서 deg 방향
const chevron = (f, q, deg, color, opacity = 1) => {
  if (opacity <= 0) return;
  const u = P(Math.cos(deg * Math.PI / 180), -Math.sin(deg * Math.PI / 180)), n = P(-u.y, u.x);
  f.path([P(q.x - 10 * u.x + 8 * n.x, q.y - 10 * u.y + 8 * n.y), q, P(q.x - 10 * u.x - 8 * n.x, q.y - 10 * u.y - 8 * n.y)], { stroke: color, w: 2.6, opacity });
};

// ── ① 두 점 사이의 거리와 중점 ──
const DM_VARIANTS = [{ L: 8 }, { L: 10 }, { L: 12 }, { L: 6 }];
const DM = { U: 22, y: 180 };
const pathLen = (pts) => pts.reduce((s, q, i) => (i ? s + dist(pts[i - 1], q) : 0), 0);
const distanceMidpoint = {
  id: "distance-midpoint",
  unit: B2,
  title: "두 점 사이의 거리와 중점",
  vary: "다른 길이로",
  morph: true,
  params(seed) { return DM_VARIANTS[seed % DM_VARIANTS.length]; },
  scenes: [
    { say: "두 점 ㄱ, ㄴ을 이어 볼게요. 굽은 선으로도, 꺾인 선으로도, 곧은 선으로도 이을 수 있어요. 길이를 재 보면 어느 선이 가장 짧을까요?", line: "ㄱ에서 ㄴ까지 가는 길은 여러 가지", why: "어떤 선으로든 두 점을 이을 수 있어요", ms: 4400 },
    { say: (p) => `곧은 선, 곧 선분 ㄱㄴ이 가장 짧아요. 두 점을 잇는 선 가운데 가장 짧은 선의 길이를 두 점 사이의 거리라고 해요. 선분 ㄱㄴ의 길이는 ${p.L} cm예요.`, line: (p) => `두 점 사이의 거리 = [[seg:ㄱㄴ]]의 길이 = ${p.L} cm`, why: "선분이 가장 짧아요", ms: 4600 },
    { say: "선분 ㄱㄴ 위에서 길이를 똑같이 둘로 나누는 점 ㅁ을 찾아요. 이 점을 선분 ㄱㄴ의 중점이라고 해요.", line: "중점 ㅁ = 선분을 똑같이 둘로 나누는 점", why: "ㄱㅁ과 ㅁㄴ의 길이가 같아요", ms: 3800 },
    { say: (p) => `자로 재 볼게요. ㄱ에서 ㅁ까지가 ${p.L / 2} cm, ㅁ에서 ㄴ까지도 ${p.L / 2} cm예요. 같은 눈금을 두 번 쓰니까 [[seg:ㄱㅁ]]과 [[seg:ㅁㄴ]]의 길이가 같아요.`, line: "[[seg:ㄱㅁ]] = [[seg:ㅁㄴ]]", why: (p) => `0에서 ${p.L / 2}까지, ${p.L / 2}에서 ${p.L}까지 눈금 수가 같아요`, ms: 4600 },
    { say: (p) => `선분 ㄱㄴ은 선분 ㄱㅁ을 두 번 이은 길이예요. ${p.L / 2} 곱하기 2는 ${p.L}이고, 거꾸로 ${p.L}을 2로 나누면 ${p.L / 2}이에요. 중점까지의 길이는 전체의 반이에요.`, line: (p) => `[[seg:ㄱㅁ]] = [[seg:ㄱㄴ]] ÷ 2 = ${p.L / 2} cm`, why: "똑같은 둘로 나눈 한 쪽이에요", ms: 5000 },
    { say: (p) => `선분 위의 점이라고 모두 중점은 아니에요. 점 ㅂ을 ㄱ에서 ${p.L / 2 - 1} cm 되는 곳에 찍으면 ㄱㅂ은 ${p.L / 2 - 1} cm, ㅂㄴ은 ${p.L / 2 + 1} cm라서 길이가 달라요. 그래서 점 ㅂ은 중점이 아니에요.`, line: (p) => `${p.L / 2 - 1} cm ≠ ${p.L / 2 + 1} cm → ㅂ은 중점이 아니에요`, why: "두 길이가 같을 때만 중점이에요", ms: 5200 }
  ],
  draw(f, k, p) {
    const { L } = p, { U, y } = DM, half = L / 2;
    const A = P(320 - L * U / 2, y), B = P(320 + L * U / 2, y), W = B.x - A.x, M = lerp(A, B, 0.5);
    const curve = Array.from({ length: 41 }, (_, i) => { const t = i / 40; return P(A.x + W * t, A.y - 64 * Math.sin(Math.PI * t)); });
    const zig = [A, P(A.x + W * 0.3, A.y + 62), P(A.x + W * 0.62, A.y + 20), B];
    const lens = { seg: Math.round(dist(A, B) / U), curve: Math.round(pathLen(curve) / U), zig: Math.round(pathLen(zig) / U) };
    must(lens.seg === L && lens.curve > L && lens.zig > L && L % 2 === 0, `거리 ${JSON.stringify(lens)}`);
    const off = half - 1, Q = lerp(A, B, off / L);
    must(off > 0 && off !== half && dist(A, Q) / U === off && dist(Q, B) / U === L - off, "ㅂ 위치");
    const s = [0, 1, 2, 3, 4, 5].map((i) => phase(k, i));
    const detour = clamp01(s[0] * 3) * (1 - 0.75 * s[1]) * (1 - phase(k, 2, 0, 0.5));
    // 0. 굽은 선 · 꺾인 선 · 곧은 선
    f.path(curve, { stroke: C.purple, w: 3, draw: phase(k, 0, 0, 0.45), opacity: detour });
    f.path(zig, { stroke: C.orange, w: 3, draw: phase(k, 0, 0.3, 0.75), opacity: detour });
    const segOn = k > 5 ? 0 : 1;
    const segCol = k > 1 ? C.red : C.blue;
    if (segOn) f.seg(A, B, { stroke: segCol, w: k > 1 ? 4 : 3.2, grow: phase(k, 0, 0.55, 1), opacity: 1 });
    const l0 = clamp01(phase(k, 0, 0.75, 1) * 3 - 0.1) * (1 - phase(k, 1, 0, 0.3));
    f.label(P(320, A.y - 64 - 28), `굽은 선 약 ${lens.curve} cm`, { size: 16, color: C.purple, opacity: l0 * detour });
    f.label(P(zig[1].x, zig[1].y + 28), `꺾인 선 약 ${lens.zig} cm`, { size: 16, color: C.orange, opacity: l0 * detour });
    // 점 ㄱ, ㄴ
    dot(f, A, "ㄱ", P(-26, 2)); dot(f, B, "ㄴ", P(26, 2));
    // 1. 거리 = 선분의 길이
    const t1 = phase(k, 1, 0.3, 0.9) * (1 - phase(k, 2, 0, 0.3));
    if (t1 > 0) { symLabel(f, P(262, 66), "seg", "ㄱㄴ", { color: C.red, opacity: t1 }); f.label(P(298, 66), `= ${L} cm`, { size: 20, color: C.red, opacity: t1, anchor: "start" }); }
    // 2. 중점
    const t2 = phase(k, 2, 0, 0.6) * (k > 5 ? 0 : 1);
    if (t2 > 0 && k <= 5) {
      f.seg(A, M, { stroke: C.orange, w: 4.4, opacity: t2 }); f.seg(M, B, { stroke: C.green, w: 4.4, opacity: t2 });
      f.ticks(A, M, { n: 1, color: C.red, opacity: phase(k, 2, 0.4, 0.9) }); f.ticks(M, B, { n: 1, color: C.red, opacity: phase(k, 2, 0.4, 0.9) });
      dot(f, M, "ㅁ", P(0, -28), clamp(t2 * 2)); f.dot(M, { r: 6.5, fill: C.red, opacity: t2 });
      const hl = phase(k, 2, 0.5, 1) * (1 - phase(k, 3, 0, 0.3));
      f.label(P(lerp(A, M, 0.5).x, A.y + 32), `${half} cm`, { size: 17, color: C.orange, opacity: hl });
      f.label(P(lerp(M, B, 0.5).x, A.y + 32), `${half} cm`, { size: 17, color: C.green, opacity: hl });
    }
    // 3. 자로 재기
    const t3 = phase(k, 3, 0, 0.5) * (1 - phase(k, 4, 0, 0.3));
    if (t3 > 0) {
      const ry = 236, rb = 276;
      f.poly([P(A.x, ry), P(B.x, ry), P(B.x, rb), P(A.x, rb)], { fill: "#f6e7b0", fillOpacity: 0.8, stroke: "#c9ad5c", w: 1.5, opacity: t3 });
      for (let i = 0; i <= L; i += 1) {
        const x = A.x + i * U;
        f.seg(P(x, ry), P(x, ry + (i % 5 === 0 ? 14 : 9)), { stroke: "#7a6a3c", w: 1.3, opacity: t3 });
        f.label(P(i === 0 ? x + 5 : i === L ? x - 7 : x, 262), String(i), { size: 11, color: "#5d5126", opacity: t3, halo: false });
      }
      f.seg(P(A.x, ry), P(M.x, ry), { stroke: C.orange, w: 5, grow: phase(k, 3, 0.2, 0.7), opacity: t3 });
      f.seg(P(M.x, ry), P(B.x, ry), { stroke: C.green, w: 5, grow: phase(k, 3, 0.5, 1), opacity: t3 });
      for (const x of [A.x, M.x, B.x]) f.seg(P(x, A.y + 8), P(x, ry), { stroke: C.soft, w: 1.6, dash: "4 4", opacity: t3 });
      f.label(P(A.x, 304), "0", { size: 16, color: C.ink, opacity: t3 });
      f.label(P(M.x, 304), `${half} cm`, { size: 16, color: C.red, opacity: t3 });
      f.label(P(B.x, 304), `${L} cm`, { size: 16, color: C.ink, opacity: t3 });
    }
    // 4. 두 번 이은 길이
    const t4 = phase(k, 4, 0, 0.5) * (1 - phase(k, 5, 0, 0.3));
    if (t4 > 0) {
      const y1 = 246, y2 = 292;
      f.seg(P(A.x, y1), P(B.x, y1), { stroke: C.blue, w: 8, grow: phase(k, 4, 0, 0.5), opacity: t4 });
      f.seg(P(A.x, y2), P(M.x - 2, y2), { stroke: C.orange, w: 8, grow: phase(k, 4, 0.3, 0.7), opacity: t4 });
      f.seg(P(M.x + 2, y2), P(B.x, y2), { stroke: C.green, w: 8, grow: phase(k, 4, 0.5, 0.9), opacity: t4 });
      f.seg(P(M.x, y1 - 14), P(M.x, y2 + 14), { stroke: C.red, w: 1.8, dash: "4 4", opacity: t4 });
      f.label(P(320, y1 - 26), `${L} cm`, { size: 18, color: C.blue, opacity: t4 });
      f.label(P(lerp(A, M, 0.5).x, y2 + 28), `${half} cm`, { size: 18, color: C.orange, opacity: t4 });
      f.label(P(lerp(M, B, 0.5).x, y2 + 28), `${half} cm`, { size: 18, color: C.green, opacity: t4 });
    }
    // 5. 중점이 아닌 점
    const t5 = phase(k, 5, 0, 0.5);
    if (t5 > 0) {
      f.seg(A, Q, { stroke: C.orange, w: 4.4, opacity: t5 }); f.seg(Q, B, { stroke: C.green, w: 4.4, opacity: t5 });
      f.ticks(A, Q, { n: 1, color: C.red, opacity: t5 }); f.ticks(Q, B, { n: 2, color: C.red, opacity: t5 });
      f.dot(M, { r: 4.5, fill: C.soft, opacity: t5 }); f.label(P(M.x, A.y + 56), "ㅁ", { size: 15, color: C.soft, opacity: t5 });
      dot(f, Q, "ㅂ", P(0, -28), t5); f.dot(Q, { r: 6.5, fill: C.red, opacity: t5 });
      f.label(P(lerp(A, Q, 0.5).x, A.y + 28), `${off} cm`, { size: 17, color: C.orange, opacity: t5 });
      f.label(P(lerp(Q, B, 0.5).x + 6, A.y + 28), `${L - off} cm`, { size: 17, color: C.green, opacity: t5 });
    }
    const si = Math.min(5, Math.max(0, Math.ceil(k) - 1));
    const nt = [`곧은 선 ${L} cm · 굽은 선 약 ${lens.curve} cm · 꺾인 선 약 ${lens.zig} cm`, `거리 = 선분의 길이 = ${L} cm`, "ㄱㅁ = ㅁㄴ → ㅁ은 중점", `${half} cm = ${half} cm`, `${half} × 2 = ${L} · ${L} ÷ 2 = ${half}`, `${off} cm ≠ ${L - off} cm → 중점이 아니에요`];
    f.note(P(320, 418), nt[si], { color: C.red, opacity: phase(k, si, 0.4, 0.9) });
  }
};

// ── ② 두 직선의 위치 관계(평면) ──
const TL = { c: P(320, 232), gap: 96 };
const TL_VARIANTS = [{ tilt: 58, tl: 0 }, { tilt: 48, tl: -6 }, { tilt: 66, tl: 5 }, { tilt: 40, tl: -3 }];
const lineKind = (A, B) => {
  const cr = A.d.x * B.d.y - A.d.y * B.d.x;
  if (Math.abs(cr) > 1e-6) return Math.abs(A.d.x * B.d.x + A.d.y * B.d.y) < 1e-6 ? "perp" : "meet";
  return Math.abs((B.q.x - A.q.x) * A.d.y - (B.q.y - A.q.y) * A.d.x) < 1e-6 ? "same" : "parallel";
};
// 장면마다 직선 ㄷㄹ(m)이 서 있는 자리: 직선 ㄱㄴ(l)은 늘 그대로
function tlState(k, p) {
  const u2 = phase(k, 2, 0, 0.85), u3 = phase(k, 3, 0, 0.8), u4 = phase(k, 4, 0, 0.85);
  return { l: lineAt(TL.c, p.tl), m: lineAt(P(TL.c.x, TL.c.y + TL.gap * (u2 - u3)), p.tl + p.tilt * (1 - u2) + 90 * u4) };
}
const tlRow = (f, sym, op) => {
  if (op <= 0) return;
  f.label(P(190, 66), "직선", { size: 19, color: C.blue, opacity: op });
  symLabel(f, P(252, 66), "line", "ㄱㄴ", { size: 19, color: C.blue, opacity: op });
  f.label(P(322, 66), sym, { size: 26, color: C.red, opacity: op, halo: false });
  f.label(P(392, 66), "직선", { size: 19, color: C.orange, opacity: op });
  symLabel(f, P(454, 66), "line", "ㄷㄹ", { size: 19, color: C.orange, opacity: op });
};
const twoLines = {
  id: "two-lines-position",
  unit: B2,
  title: "두 직선의 위치 관계 — 만나거나, 만나지 않거나",
  vary: "다른 각도로",
  morph: true,
  params(seed) { return TL_VARIANTS[seed % TL_VARIANTS.length]; },
  scenes: [
    { say: "한 평면 위에 직선 ㄱㄴ과 직선 ㄷㄹ이 있어요. 이 두 직선은 어떤 위치에 있을 수 있을까요? 하나씩 알아봐요.", line: "한 평면 위의 두 직선", why: "위치 관계는 만나는 점의 수로 가려요", ms: 3600 },
    { say: "두 직선이 한 점에서 만나요. 이 점이 교점이에요. 한 점에서 만나는 경우에는 교점이 1개예요.", line: "한 점에서 만난다 → 교점 1개", why: "서로 다른 방향이면 직선은 한 번 만나요", ms: 3800 },
    { say: "직선 ㄷㄹ을 돌리면서 아래로 옮겨요. 교점이 점점 멀어지다가 사라져요. 아무리 늘여도 만나지 않는 두 직선은 평행하다고 해요. 기호는 ∥로 써요.", line: "평행하다: [[line:ㄱㄴ]] ∥ [[line:ㄷㄹ]]", why: "만나지 않으니 교점이 0개예요", ms: 4800 },
    { say: "두 직선이 완전히 겹치는 경우도 있어요. 이때는 두 직선이 일치한다고 해요. 어느 점을 골라도 두 직선 위에 모두 있어서 교점이 무수히 많아요.", line: "일치한다: [[line:ㄱㄴ]] = [[line:ㄷㄹ]]", why: "모든 점이 두 직선 위에 있어요", ms: 4600 },
    { say: "다시 한 점에서 만나는 경우로 돌아가요. 두 직선이 만나서 이루는 각이 90°이면 두 직선은 수직이라고 하고, 기호는 ⊥로 써요.", line: "수직이다: [[line:ㄱㄴ]] ⊥ [[line:ㄷㄹ]]", why: "만나서 이루는 각이 직각이에요", ms: 4400 },
    { say: "수직으로 만나는 두 직선에서 한 직선을 다른 직선의 수선이라고 해요. 수선이 직선과 만나는 점 ㅁ을 수선의 발이라고 해요.", line: "[[line:ㄷㄹ]]은 [[line:ㄱㄴ]]의 수선, 점 ㅁ = 수선의 발", why: "수직은 만나는 경우 가운데 특별한 경우예요", ms: 4400 },
    { say: "정리해요. 한 평면 위의 두 직선은 한 점에서 만나거나, 만나지 않고 평행하거나, 완전히 겹쳐요. 만나는 경우 가운데 90°로 만나는 것이 수직이에요.", line: "만난다 · 평행하다 · 일치한다", why: "교점이 1개, 0개, 무수히 많이", ms: 4400 }
  ],
  draw(f, k, p) {
    const { l, m } = tlState(k, p);
    for (const [kk, want] of [[2, "meet"], [3, "parallel"], [4, "same"], [5, "perp"]]) must(lineKind(tlState(kk, p).l, tlState(kk, p).m) === want, `위치 관계 ${kk} ${want}`);
    const s = [0, 1, 2, 3, 4, 5, 6].map((i) => phase(k, i));
    const mini = phase(k, 6, 0, 0.45), main = 1 - mini;
    // 직선
    if (main > 0) {
      const ov = phase(k, 3, 0.5, 1) * (1 - phase(k, 4, 0, 0.25));
      infLine(f, l, { stroke: C.blue, w: 3.4 + 3.2 * ov, opacity: clamp01(s[0] * 3) * main * (1 - 0.45 * ov) });
      infLine(f, m, { stroke: C.orange, w: 3.4 - 0.8 * ov, opacity: clamp01(s[0] * 3) * main });
      const nm = clamp01(s[0] * 2 - 1) * main;
      for (const [sv, name] of [[-185, "ㄱ"], [185, "ㄴ"]]) dot(f, onLine(l, sv), name, P(0, -26), nm);
      for (const [sv, name] of [[-95, "ㄷ"], [95, "ㄹ"]]) { const q = onLine(m, sv), o = polar(P(0, 0), 26, m.ang + (sv > 0 ? 90 : -90)); dot(f, q, name, o, nm); }
      // 교점
      const kind = lineKind(l, m);
      if (kind === "meet" || kind === "perp") {
        const q = (() => { const det = l.d.x * m.d.y - l.d.y * m.d.x, t = ((m.q.x - l.q.x) * m.d.y - (m.q.y - l.q.y) * m.d.x) / det; return onLine(l, t); })();
        if (q.x > 60 && q.x < 580 && q.y > 100 && q.y < 380) {
          const showQ = k < 2 ? phase(k, 1, 0, 0.5) : k < 3 ? 1 : k < 5 ? phase(k, 4, 0.2, 0.6) : 1;
          f.dot(q, { r: 6.5, fill: C.red, opacity: showQ * main });
          if (k > 1 && k <= 3) f.label(polar(q, 36, l.ang + p.tilt / 2 + 90), "교점", { size: 19, color: C.red, opacity: clamp01(phase(k, 1, 0.3, 0.9) * (1 - phase(k, 2, 0.1, 0.4))) * main });
          if (k > 4) {
            // 직각 표시 네 곳
            const dirs = [l.d, m.d, P(-l.d.x, -l.d.y), P(-m.d.x, -m.d.y)], pt4 = dirs.map((d) => P(q.x + d.x * 40, q.y + d.y * 40));
            f.right(q, pt4[0], pt4[1], { size: 15, color: C.red, opacity: phase(k, 4, 0.85, 1) * main });
            f.label(polar(q, 50, l.ang + 45), "90°", { size: 17, color: C.red, opacity: phase(k, 4, 0.9, 1) * main });
          }
        }
      }
      // 평행 표시
      const par = phase(k, 2, 0.85, 1) * (1 - phase(k, 3, 0, 0.3));
      chevron(f, onLine(l, 118), l.ang, C.blue, par * main); chevron(f, onLine(m, 52), m.ang, C.orange, par * main);
      // 5. 수선의 발
      const t5 = phase(k, 5, 0.1, 0.7);
      if (t5 > 0) {
        f.label(polar(TL.c, 28, l.ang + 225), "ㅁ", { size: 19, color: C.red, opacity: t5 * main });
        f.label(polar(TL.c, 84, l.ang - 45), "수선의 발", { size: 17, color: C.red, opacity: t5 * main });
        f.label(P(onLine(m, 66).x + 40, onLine(m, 66).y), "수선", { size: 17, color: C.orange, opacity: t5 * main });
      }
      tlRow(f, "∥", par * main);
      tlRow(f, "=", phase(k, 3, 0.8, 1) * (1 - phase(k, 4, 0, 0.3)) * main);
      tlRow(f, "⊥", phase(k, 4, 0.85, 1) * main);
    }
    // 6. 정리
    if (mini > 0) {
      const cy = 170, cx = [110, 320, 530], H = 78, dirv = (deg) => lineAt(P(0, 0), deg).d;
      const seg = (c, deg, col, w, opN) => { const d = dirv(deg); f.seg(P(c.x - d.x * H, c.y - d.y * H), P(c.x + d.x * H, c.y + d.y * H), { stroke: col, w, opacity: opN }); };
      const mk = [
        { a: lineAt(P(cx[0], cy), 10), b: lineAt(P(cx[0], cy), 70), want: "meet", t1: "한 점에서 만나요", t2: "교점 1개" },
        { a: lineAt(P(cx[1], cy - 26), 10), b: lineAt(P(cx[1], cy + 26), 10), want: "parallel", t1: "만나지 않아요", t2: "교점 0개" },
        { a: lineAt(P(cx[2], cy), 10), b: lineAt(P(cx[2], cy), 10), want: "same", t1: "완전히 겹쳐요", t2: "교점이 무수히 많아요" }
      ];
      mk.forEach((q, i) => {
        must(lineKind(q.a, q.b) === q.want, `정리 ${i}`);
        const op = phase(k, 6, 0.15 + 0.15 * i, 0.55 + 0.15 * i);
        if (q.want === "same") { seg(q.a.q, 10, C.blue, 6.5, op * 0.55); seg(q.b.q, 10, C.orange, 2.6, op); }
        else { seg(q.a.q, q.a.ang, C.blue, 3.4, op); seg(q.b.q, q.b.ang, C.orange, 3.4, op); }
        if (q.want === "meet") f.dot(q.a.q, { r: 6, fill: C.red, opacity: op });
        if (q.want === "parallel") { chevron(f, P(cx[1] + 22, cy - 26 - 4), 10, C.blue, op); chevron(f, P(cx[1] + 22, cy + 26 - 4), 10, C.orange, op); }
        f.label(P(cx[i], 262), q.t1, { size: 17, color: C.ink, opacity: op });
        f.label(P(cx[i], 292), q.t2, { size: 15, color: C.red, opacity: op });
      });
      const o2 = phase(k, 6, 0.7, 1), c2 = P(104, 352), dA = dirv(0), dB = dirv(90);
      f.seg(P(c2.x - 40, c2.y), P(c2.x + 40, c2.y), { stroke: C.blue, w: 3.2, opacity: o2 });
      f.seg(P(c2.x, c2.y - 34), P(c2.x, c2.y + 34), { stroke: C.orange, w: 3.2, opacity: o2 });
      f.right(c2, P(c2.x + dA.x * 30, c2.y), P(c2.x, c2.y - 30), { size: 13, color: C.red, opacity: o2 });
      f.label(P(166, 352), "90°로 만나면 수직 ⊥", { size: 20, color: C.red, opacity: o2, anchor: "start" });
    }
    const nt = ["한 평면 위의 두 직선", "한 점에서 만나요 → 교점 1개", "만나지 않아요 → 교점 0개", "완전히 겹쳐요 → 교점이 무수히 많아요", "90°로 만나요 → 수직", "수선 ⊥ 직선 ㄱㄴ · 수선의 발 ㅁ", "만난다 · 평행하다 · 일치한다"], i = Math.min(6, Math.max(0, Math.ceil(k) - 1));
    f.note(P(320, 418), nt[i], { color: C.red, opacity: phase(k, i, 0.4, 0.9) });
  }
};

// ── ③ 점과 직선 사이의 거리 ──
const PD3 = { U: 28, ly: 330, xs: [-6, -3, 0, 2, 5] };
const PD3_VARIANTS = [{ h: 6, px: 300 }, { h: 7, px: 270 }, { h: 5, px: 340 }, { h: 6, px: 320 }];
const pointLine = {
  id: "point-line-distance",
  unit: B2,
  title: "점과 직선 사이의 거리 — 수직으로 이은 선분",
  vary: "다른 거리로",
  morph: true,
  params(seed) { return PD3_VARIANTS[seed % PD3_VARIANTS.length]; },
  scenes: [
    { say: "점 ㄱ에서 직선 ㄴㄷ 위의 점까지 선분을 여러 개 그을 수 있어요. 점 ㄱ과 직선 ㄴㄷ 사이의 거리는 이 가운데 어느 선분의 길이일까요?", line: "점 ㄱ에서 직선 ㄴㄷ까지 그은 선분 5개", why: "직선 위의 점은 어디든 고를 수 있어요", ms: 4400 },
    { say: "선분의 길이를 재 볼게요. 직선 위의 점이 ㄱ의 바로 아래에 가까워질수록 선분이 짧아져요. 바로 아래의 점까지 그은 선분이 가장 짧아요.", line: "바로 아래에 가까울수록 짧아진다", why: (p) => `가장 긴 것 ${fmt1(Math.hypot(6, p.h))} cm에서 ${p.h} cm까지 줄어요`, ms: 5600 },
    { say: "가장 짧은 선분은 직선 ㄴㄷ과 수직이에요. 직선과 수직인 선분을 수선, 수선이 직선과 만나는 점 ㄹ을 수선의 발이라고 해요.", line: "[[seg:ㄱㄹ]] ⊥ [[line:ㄴㄷ]], 점 ㄹ = 수선의 발", why: "수선이 가장 짧은 선분이에요", ms: 4400 },
    { say: (p) => `점과 직선 사이의 거리는 점에서 직선에 내린 수선의 길이예요. 선분 ㄱㄹ의 길이가 ${p.h} cm이니까 점 ㄱ과 직선 ㄴㄷ 사이의 거리는 ${p.h} cm예요.`, line: (p) => `점과 직선 사이의 거리 = [[seg:ㄱㄹ]]의 길이 = ${p.h} cm`, why: "가장 짧은 길이를 거리로 약속했어요", ms: 4400 },
    { say: "왜 수선이 가장 짧을까요? 직선 위의 다른 점 ㅅ을 잡아 직각삼각형 ㄱㄹㅅ을 만들면, 수선 ㄱㄹ은 직각을 낀 변이고 선분 ㄱㅅ은 직각의 맞은편 변인 빗변이에요. 직각삼각형에서는 빗변이 가장 길어요.", line: "빗변 [[seg:ㄱㅅ]] > 수선 [[seg:ㄱㄹ]]", why: "직각삼각형에서는 빗변이 가장 길어요", ms: 6000 },
    { say: (p) => `직선과 평행한 직선 사이의 거리도 같은 방법으로 재요. 평행한 두 직선 사이에 수선을 어디에 그어도 길이가 ${p.h} cm로 똑같아요. 그래서 평행선 사이의 거리는 어디서 재도 같아요.`, line: (p) => `평행선 사이의 거리 = ${p.h} cm (어디서 재도 같다)`, why: "두 직선이 평행하면 서로 멀어지지도 가까워지지도 않아요", ms: 5600 }
  ],
  draw(f, k, p) {
    const { U, ly, xs } = PD3, h = p.h, Pp = P(p.px, ly - h * U);
    const ends = xs.map((dx) => P(p.px + dx * U, ly)), lens = xs.map((dx) => Math.hypot(dx, h)), foot = ends[2];
    const order = xs.map((_, i) => i).sort((a, b) => lens[b] - lens[a]);
    must(order.map((i) => xs[i]).join() === "-6,5,-3,2,0", `순서 ${order.map((i) => xs[i])}`);
    must(order.every((i, j) => !j || lens[order[j - 1]] > lens[i]) && dist(Pp, foot) / U === h && lens.every((v, i) => i === 2 || v > h), "수선이 가장 짧아야 해요");
    must(new Set(lens.map(fmt1)).size === 5, "길이 글자 겹침");
    const s = [0, 1, 2, 3, 4, 5].map((i) => phase(k, i));
    const f5 = 1 - phase(k, 5, 0, 0.4);
    infLine(f, lineAt(P(320, ly), 0), { stroke: C.ink, w: 3.2, box: [30, 0, 610, 440] });
    f.dot(P(54, ly)).label(P(54, ly + 26), "ㄴ", { size: 17 }); f.dot(P(586, ly)).label(P(586, ly + 26), "ㄷ", { size: 17 });
    f.label(P(520, ly - 36), "직선", { size: 17, color: C.ink, opacity: f5 }); symLabel(f, P(572, ly - 36), "line", "ㄴㄷ", { size: 17, opacity: f5 });
    // 5개 선분
    const act = k <= 1 ? -1 : k >= 2 ? 4 : Math.min(4, Math.floor(clamp((k - 1 - 0.08) / 0.84) * 5));
    ends.forEach((e, i) => {
      const g = phase(k, 0, 0.12 + 0.17 * i, 0.3 + 0.17 * i);
      const rank = order.indexOf(i), hot = k > 1 && k < 2 && rank === act;
      const isFoot = i === 2, keep = k >= 2 && isFoot, out = k >= 2 && !isFoot;
      let op = (out ? 0.3 : 1) * f5;
      if (k >= 3) op *= isFoot ? 1 : 1 - phase(k, 3, 0, 0.4);
      f.seg(Pp, e, { stroke: keep ? C.red : GROUP[i], w: keep ? 4.4 : hot ? 4.2 : 2.6, grow: g, opacity: g > 0 ? op * (k > 1 && k < 2 && rank > act ? 0.45 : 1) : 0 });
      if (k > 1 && k < 3 && rank <= act) f.label(P(e.x, ly + 26), fmt1(lens[i]), { size: 15, color: rank === act && k < 2 ? C.red : C.ink, opacity: phase(k, 1, 0.05, 0.2) * (1 - phase(k, 2, 0, 0.4)) });
    });
    dot(f, Pp, "ㄱ", P(0, -26)); f.dot(Pp, { r: 6, fill: C.red });
    // 2. 수선과 수선의 발
    const t2 = phase(k, 2, 0.1, 0.7);
    if (t2 > 0 && k < 5) {
      f.right(foot, P(foot.x, foot.y - 30), P(foot.x + 30, foot.y), { size: 14, color: C.red, opacity: t2 * f5 });
      f.dot(foot, { r: 6, fill: C.red, opacity: t2 * f5 }); f.label(P(foot.x, ly + 26), "ㄹ", { size: 17, color: C.red, opacity: phase(k, 2, 0.45, 0.9) * f5 });
      f.label(P(foot.x + 62, ly + 28), "수선의 발", { size: 15, color: C.red, opacity: phase(k, 2, 0.45, 0.9) * f5 });
      f.label(P(foot.x + 44, Pp.y + 24), "수선", { size: 17, color: C.red, opacity: t2 * f5 * (1 - phase(k, 3, 0, 0.3)) });
    }
    // 3. 거리
    const t3 = phase(k, 3, 0.1, 0.7) * (1 - phase(k, 4, 0, 0.3));
    if (t3 > 0) {
      vBracket(f, p.px + 32, Pp.y, ly, { stroke: C.red, w: 2.2, opacity: t3 });
      const my = (Pp.y + ly) / 2;
      symLabel(f, P(p.px + 74, my), "seg", "ㄱㄹ", { size: 19, color: C.red, opacity: t3 });
      f.label(P(p.px + 100, my), `= ${h} cm`, { size: 19, color: C.red, opacity: t3, anchor: "start" });
    }
    // 4. 직각삼각형
    const t4 = phase(k, 4, 0, 0.6) * f5;
    if (t4 > 0) {
      const S = ends[4], mid = lerp(Pp, S, 0.5), dv = unitDir(Pp, S), nrm = P(dv.y, -dv.x);
      f.poly([Pp, foot, S], { fill: C.orangeSoft, fillOpacity: 0.6, stroke: "none", opacity: t4 });
      f.seg(Pp, S, { stroke: C.orange, w: 4.4, opacity: t4 }); f.seg(Pp, foot, { stroke: C.red, w: 4.4, opacity: t4 });
      f.right(foot, P(foot.x, foot.y - 30), P(foot.x + 30, foot.y), { size: 14, color: C.red, opacity: t4 });
      f.dot(S, { r: 6, fill: C.orange, opacity: t4 }); f.label(P(S.x, ly + 26), "ㅅ", { size: 17, color: C.orange, opacity: t4 });
      f.label(P(mid.x + nrm.x * 34, mid.y + nrm.y * 34), `빗변 ${fmt1(lens[4])} cm`, { size: 17, color: C.orange, opacity: phase(k, 4, 0.3, 0.8) });
    }
    // 5. 평행선 사이의 거리
    const t5 = phase(k, 5, 0.1, 0.8);
    if (t5 > 0) {
      const tops = [p.px - 170, p.px, p.px + 170];
      infLine(f, lineAt(P(320, Pp.y), 0), { stroke: C.orange, w: 3.2, opacity: t5, box: [30, 0, 610, 440] });
      tops.forEach((x, i) => {
        const a = P(x, Pp.y), b = P(x, ly), op = clamp01(t5 * 3 - 0.3 * i);
        f.seg(a, b, { stroke: C.red, w: 3.4, opacity: op });
        f.ticks(a, b, { n: 1, color: C.red, opacity: op });
        f.right(b, P(x, b.y - 30), P(x + 30, b.y), { size: 14, color: C.red, opacity: op });
        if (i !== 1) f.dot(a, { r: 5, fill: C.orange, opacity: op });
        f.label(P(x - 40, (a.y + b.y) / 2), `${h} cm`, { size: 17, color: C.red, opacity: op });
      });
      f.label(P(tops[0], Pp.y - 26), "ㅂ", { size: 17, color: C.orange, opacity: t5 }); f.label(P(tops[2], Pp.y - 26), "ㅁ", { size: 17, color: C.orange, opacity: t5 });
      chevron(f, P(p.px - 96, ly), 0, C.ink, phase(k, 5, 0.6, 1)); chevron(f, P(p.px - 96, Pp.y), 0, C.orange, phase(k, 5, 0.6, 1));
      f.label(P(190, 66), "직선", { size: 19, color: C.orange, opacity: t5 }); symLabel(f, P(252, 66), "line", "ㅂㅁ", { size: 19, color: C.orange, opacity: t5 });
      f.label(P(322, 66), "∥", { size: 26, color: C.red, opacity: t5, halo: false });
      f.label(P(392, 66), "직선", { size: 19, color: C.ink, opacity: t5 }); symLabel(f, P(454, 66), "line", "ㄴㄷ", { size: 19, color: C.ink, opacity: t5 });
    }
    const nt = ["점 ㄱ에서 직선 ㄴㄷ까지 선분 5개", "수선의 발에 가까울수록 짧아져요", "수선의 발 ㄹ → 직각", `점과 직선 사이의 거리 = ${h} cm`, `빗변 ${fmt1(lens[4])} cm > 수선 ${h} cm`, `평행선 사이의 거리 = ${h} cm (어디서 재도)`], i = Math.min(5, Math.max(0, Math.ceil(k) - 1));
    f.note(P(320, 418), nt[i], { color: C.red, opacity: phase(k, i, 0.4, 0.9) });
  }
};

const BASIC2_A = [distanceMidpoint, twoLines, pointLine];


// ── ④ 공간에서의 위치 관계 — 꼬인 위치 ──
// 직육면체(기울인 투영). 꼭짓점 ㄱㄴㄷㄹ(아래) ㅁㅂㅅㅇ(위), 앞에서 보이는 면은 ㄱㄴㅂㅁ.
const CU_NAMES = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ", "ㅂ", "ㅅ", "ㅇ"];
const CU_V = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
const CU_EDGES = (() => { const out = []; for (let i = 0; i < 8; i += 1) for (let j = i + 1; j < 8; j += 1) if (CU_V[i].filter((v, a) => v !== CU_V[j][a]).length === 1) out.push([i, j]); return out; })();
const cuAxis = ([i, j]) => CU_V[i].findIndex((v, a) => v !== CU_V[j][a]);
const cuName = (e) => CU_NAMES[e[0]] + CU_NAMES[e[1]];
const cuHidden = (e) => e.includes(3);
const cuKind = (a, b) => (a.some((v) => b.includes(v)) ? "meet" : cuAxis(a) === cuAxis(b) ? "parallel" : "skew");
const cuTally = (base) => { const t = { meet: [], parallel: [], skew: [] }; for (const e of CU_EDGES) if (e !== base) t[cuKind(base, e)].push(e); return t; };
const cuProject = (p, x0, y0) => (v) => P(x0 + v[0] * p.w + v[1] * p.dx, y0 - v[2] * p.h - v[1] * p.dy);
const CU_LABEL = [P(-24, 10), P(24, 12), P(26, 10), P(22, 22), P(-24, -6), P(-6, -26), P(24, -10), P(-20, -14)];
function cuboidBase(f, pt, { fill = 0.5, op = 1 } = {}) {
  for (const [face, col] of [[[0, 1, 5, 4], C.blueSoft], [[4, 5, 6, 7], C.greenSoft], [[1, 2, 6, 5], C.orangeSoft]]) f.poly(face.map((i) => pt(CU_V[i])), { fill: col, fillOpacity: fill, stroke: "none", opacity: op });
  for (const e of CU_EDGES) f.seg(pt(CU_V[e[0]]), pt(CU_V[e[1]]), { stroke: cuHidden(e) ? C.soft : C.ink, w: cuHidden(e) ? 2 : 3, dash: cuHidden(e) ? "6 5" : undefined, opacity: op });
}
const cuEdgeHi = (f, pt, e, color, w, opacity = 1) => f.seg(pt(CU_V[e[0]]), pt(CU_V[e[1]]), { stroke: color, w, dash: cuHidden(e) ? "7 5" : undefined, opacity });
const CU_VARIANTS = [{ w: 200, h: 140, dx: 90, dy: 64 }, { w: 190, h: 150, dx: 100, dy: 58 }, { w: 210, h: 130, dx: 80, dy: 70 }, { w: 195, h: 145, dx: 95, dy: 60 }];
const SK_COL = { meet: C.green, parallel: C.blue, skew: C.orange };
const SK_NAME = { meet: "만난다", parallel: "평행하다", skew: "꼬인 위치" };
const E_AB = CU_EDGES.find((e) => cuName(e) === "ㄱㄴ"), E_AE = CU_EDGES.find((e) => cuName(e) === "ㄱㅁ");
const skewLines = {
  id: "skew-lines",
  unit: B2,
  title: "공간에서의 위치 관계 — 꼬인 위치",
  vary: "다른 모양으로",
  morph: true,
  params(seed) { return CU_VARIANTS[seed % CU_VARIANTS.length]; },
  scenes: [
    { say: "직육면체에서 면과 면이 만나는 선분을 모서리라고 해요. 모서리는 모두 12개예요. 모서리 ㄱㄴ을 기준으로 삼고, 나머지 11개 모서리가 놓인 직선이 직선 ㄱㄴ과 어떤 위치에 있는지 살펴봐요.", line: "기준: 모서리 ㄱㄴ, 나머지 모서리 11개", why: "공간에서도 만나는지, 평행한지를 따져요", ms: 5200 },
    { say: "모서리 ㄱㄴ과 한 점에서 만나는 모서리는 ㄱㄹ, ㄱㅁ, ㄴㄷ, ㄴㅂ이에요. 꼭짓점 ㄱ이나 ㄴ을 지나는 모서리라서 모두 4개예요.", line: "한 점에서 만난다 → 4개", why: "ㄱ이나 ㄴ을 지나는 모서리예요", ms: 4400 },
    { say: "모서리 ㄱㄴ과 방향이 같아 만나지 않는 모서리는 ㄷㄹ, ㅁㅂ, ㅅㅇ이에요. 같은 평면 위에 있으면서 만나지 않으니 평행해요. 모두 3개예요.", line: "평행하다: [[line:ㄱㄴ]] ∥ [[line:ㅁㅂ]] → 3개", why: "같은 평면 위에서 만나지 않아요", ms: 4600 },
    { say: "나머지 모서리는 ㄷㅅ, ㄹㅇ, ㅂㅅ, ㅁㅇ이에요. 이 모서리들은 직선 ㄱㄴ과 만나지도 않고 평행하지도 않아요. 이런 위치를 꼬인 위치라고 해요. 모두 4개예요.", line: "꼬인 위치 = 만나지도 않고 평행하지도 않다 → 4개", why: "한 평면 위에 있지 않아요", ms: 5200 },
    { say: "평면에서는 만나지 않으면 늘 평행했어요. 그런데 공간에서는 만나지도 평행하지도 않은 꼬인 위치가 생겨요. 세 가지를 모두 더하면 4 더하기 3 더하기 4, 11개예요.", line: "4 + 3 + 4 = 11개", why: "나머지 11개 모서리를 빠짐없이 나눴어요", ms: 5000 },
    { say: "기준 모서리를 ㄱㅁ으로 바꿔도 같아요. 만나는 모서리가 4개, 평행한 모서리가 3개, 꼬인 모서리가 4개예요. 어느 모서리를 골라도 개수가 같아요.", line: "모서리 ㄱㅁ → 만난다 4개, 평행 3개, 꼬인 위치 4개", why: "직육면체는 모서리마다 같은 모양으로 놓여 있어요", ms: 5000 }
  ],
  draw(f, k, p) {
    const pt0 = cuProject(p, 112, 345), pt = (v) => pt0(v);
    for (const e of CU_EDGES) { const t = cuTally(e); must(t.meet.length === 4 && t.parallel.length === 3 && t.skew.length === 4, `${cuName(e)} 4·3·4`); }
    const { meet, parallel, skew } = cuTally(E_AB);
    must(cuName(meet[0]) && meet.map(cuName).sort().join() === "ㄱㄹ,ㄱㅁ,ㄴㄷ,ㄴㅂ" && parallel.map(cuName).sort().join() === "ㄷㄹ,ㅁㅂ,ㅅㅇ" && skew.map(cuName).sort().join() === "ㄷㅅ,ㄹㅇ,ㅁㅇ,ㅂㅅ", "ㄱㄴ 분류");
    const s = [0, 1, 2, 3, 4, 5].map((i) => phase(k, i));
    const back5 = phase(k, 5, 0, 0.4);
    cuboidBase(f, pt);
    CU_NAMES.forEach((n, i) => { const q = pt(CU_V[i]); f.dot(q, { r: i === 3 ? 3.6 : 4.5, fill: i === 3 ? C.soft : C.ink }); f.label(add(q, CU_LABEL[i]), n, { size: 17, color: i === 3 ? C.soft : C.ink }); });
    const base = k > 5 ? E_AE : E_AB;
    const gr = { meet: 1, parallel: 2, skew: 3 };
    const hiOf = (kind, idx) => (k <= 4 ? phase(k, gr[kind], 0, 0.5) : k <= 5 ? 1 : 1);
    const tal = cuTally(base);
    for (const kind of ["meet", "parallel", "skew"]) {
      tal[kind].forEach((e, i) => {
        let op;
        if (k <= 4) op = clamp01(phase(k, gr[kind], 0.05 + 0.1 * i, 0.4 + 0.1 * i));
        else if (k <= 5) op = 1;
        else op = clamp01(phase(k, 5, 0.3 + 0.07 * (gr[kind] - 1) * 2 + 0.03 * i, 0.7 + 0.07 * (gr[kind] - 1) * 2));
        const keepOld = k > 5 ? 1 - back5 : 1;
        if (k > 5) { const oldKind = cuKind(E_AB, e); void oldKind; }
        cuEdgeHi(f, pt, e, SK_COL[kind], 5, op * (k > 5 ? 1 : 1)); void keepOld; void hiOf;
      });
    }
    // 기준 모서리
    cuEdgeHi(f, pt, base, C.red, 6, k > 5 ? phase(k, 5, 0, 0.4) : 1);
    if (k > 5 && back5 < 1) cuEdgeHi(f, pt, E_AB, C.red, 6, 1 - back5);
    // 오른쪽 목록
    const rows = [["meet", 120], ["parallel", 220], ["skew", 320]];
    rows.forEach(([kind, y]) => {
      const op = k <= 4 ? phase(k, gr[kind], 0.3, 0.8) : k <= 5 ? 1 : 1;
      const list = tal[kind], names = list.map(cuName);
      f.label(P(462, y), `${SK_NAME[kind]} ${list.length}개`, { size: 19, color: SK_COL[kind], anchor: "start", opacity: op * (k > 5 ? 1 : 1) });
      f.label(P(462, y + 32), names.slice(0, 2).join("  "), { size: 16, color: SK_COL[kind], anchor: "start", opacity: op });
      f.label(P(462, y + 56), names.slice(2).join("  "), { size: 16, color: SK_COL[kind], anchor: "start", opacity: op });
    });
    f.label(P(462, 70), `기준: 모서리 ${cuName(base)}`, { size: 17, color: C.red, anchor: "start", opacity: k > 5 ? 1 : phase(k, 0, 0.4, 1) });
    // 4·5장면: 합
    const sum = tal.meet.length + tal.parallel.length + tal.skew.length;
    must(sum === 11, "합 11");
    const nt = ["직육면체의 모서리는 12개", `만난다 ${meet.length}개 (ㄱㄹ ㄱㅁ ㄴㄷ ㄴㅂ)`, `평행하다 ${parallel.length}개`, `꼬인 위치 ${skew.length}개`, `${meet.length} + ${parallel.length} + ${skew.length} = ${sum}개`, `모서리 ㄱㅁ도 4 + 3 + 4 = ${sum}개`], i = Math.min(5, Math.max(0, Math.ceil(k) - 1));
    f.note(P(300, 418), nt[i], { color: C.red, opacity: phase(k, i, 0.4, 0.9) });
    void s;
  }
};

// ── ⑤ 다각형의 대각선의 개수 ──
const PG_VARIANTS = [{ rot: 90, r: 118 }, { rot: 100, r: 112 }, { rot: 80, r: 122 }, { rot: 108, r: 116 }];
const PG_C = P(320, 205);
const polyV = (n, rot, r) => Array.from({ length: n }, (_, i) => polar(PG_C, r, rot - 360 * i / n));
const diagsOf = (n) => { const out = []; for (let i = 0; i < n; i += 1) for (let j = i + 1; j < n; j += 1) if (j - i !== 1 && !(i === 0 && j === n - 1)) out.push([i, j]); return out; };
const POLY_NAMES = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ", "ㅂ", "ㅅ", "ㅇ"];
const diagTable = [4, 5, 6, 7, 8, 10];
const polygonDiagonals = {
  id: "polygon-diagonals",
  unit: B2,
  title: "정다각형의 대각선은 몇 개일까",
  vary: "다른 방향으로",
  morph: true,
  params(seed) { return PG_VARIANTS[seed % PG_VARIANTS.length]; },
  scenes: [
    { say: "다각형에서 이웃하지 않는 두 꼭짓점을 이은 선분을 대각선이라고 해요. 정오각형 ㄱㄴㄷㄹㅁ에서 선분 ㄱㄷ이 대각선이에요. 이웃한 꼭짓점을 이은 선분은 변이에요.", line: "대각선 = 이웃하지 않는 두 꼭짓점을 이은 선분", why: "이웃한 꼭짓점을 이으면 변이에요", ms: 4800 },
    { say: "꼭짓점 ㄱ에서 대각선을 그어요. 자기 자신 ㄱ과 이웃한 꼭짓점 ㄴ, ㅁ에는 그을 수 없어서 나머지 ㄷ, ㄹ로 2개를 그을 수 있어요. 5 빼기 3은 2예요.", line: "한 꼭짓점에서 (꼭짓점의 수 − 3)개 → 5 − 3 = 2개", why: "자기 자신과 이웃한 두 꼭짓점은 못 이어요", ms: 5000 },
    { say: "꼭짓점 5개에서 각각 2개씩 그으면 5 곱하기 2, 모두 10개예요. 그런데 이렇게 세면 같은 대각선을 두 번씩 센 것 같아요.", line: "5 × 2 = 10", why: "꼭짓점마다 대각선 2개씩이에요", ms: 5000 },
    { say: "대각선 ㄱㄷ은 꼭짓점 ㄱ에서도 세고 꼭짓점 ㄷ에서도 셌어요. 모든 대각선이 두 번씩 세어졌으니 2로 나누면 5개예요. 그래서 정오각형의 대각선은 5개예요.", line: "5 × 2 ÷ 2 = 5개", why: "한 대각선을 양 끝 꼭짓점에서 두 번 세요", ms: 5200 },
    { say: "정육각형에서도 확인해요. 한 꼭짓점에서 6 빼기 3, 3개씩 그으면 6 곱하기 3은 18이고, 두 번씩 센 것이니 2로 나누면 9개예요. 직접 그려서 세어도 9개예요.", line: "6 × 3 ÷ 2 = 9개", why: "그려서 센 개수와 같아요", ms: 5200 },
    { say: "꼭짓점이 많아져도 같아요. 꼭짓점의 수에 그 수에서 3을 뺀 수를 곱하고 2로 나누면 대각선의 수가 나와요. 십각형이면 10 곱하기 7 나누기 2, 35개예요.", line: "(꼭짓점의 수) × (꼭짓점의 수 − 3) ÷ 2", why: "한 꼭짓점에서 n−3개, 두 번씩 세니까 ÷ 2", ms: 5400 }
  ],
  draw(f, k, p) {
    const s = [0, 1, 2, 3, 4, 5].map((i) => phase(k, i));
    const tb = diagTable.map((n) => diagsOf(n).length);
    for (const n of diagTable) { const d = diagsOf(n); must(d.length === n * (n - 3) / 2 && d.length * 2 === n * (n - 3), `대각선 ${n}`); }
    must(tb.join() === "2,5,9,14,20,35", `표 ${tb}`);
    const draws = (n, vis, fn) => { const V = polyV(n, p.rot, p.r); fn(V); void vis; };
    const polyOp = 1 - phase(k, 5, 0, 0.3);
    const pentOp = polyOp * (1 - phase(k, 4, 0, 0.3));
    const hexOp = k > 4 ? polyOp * phase(k, 4, 0.15, 0.5) : 0;
    const names = (V, op) => V.forEach((q, i) => { f.dot(q, { r: 5, opacity: op }); f.label(polar(PG_C, p.r + 26, p.rot - 360 * i / V.length), POLY_NAMES[i], { size: 18, opacity: op }); });
    // 정오각형
    if (pentOp > 0) draws(5, 0, (V) => {
      const dg = diagsOf(5);
      f.poly(V, { fill: C.blueSoft, fillOpacity: 0.35, stroke: C.ink, w: 3, opacity: pentOp });
      // 0. 대각선 ㄱㄷ
      const d0 = phase(k, 0, 0.3, 0.8) * (k > 1 ? 1 - phase(k, 1, 0, 0.3) : 1);
      f.seg(V[0], V[2], { stroke: C.red, w: 3.6, grow: phase(k, 0, 0.3, 0.8), opacity: pentOp * (k > 1 ? 1 - phase(k, 1, 0, 0.3) : 1) });
      const mid = lerp(V[0], V[2], 0.5), dd = unitDir(V[0], V[2]), nn = P(-dd.y, dd.x), sgn = (V[1].x - mid.x) * nn.x + (V[1].y - mid.y) * nn.y > 0 ? 1 : -1;
      f.label(P(mid.x + nn.x * sgn * 40, mid.y + nn.y * sgn * 40), "대각선", { size: 16, color: C.red, opacity: phase(k, 0, 0.6, 1) * (k > 1 ? 1 - phase(k, 1, 0, 0.3) : 1) * pentOp });
      void d0;
      // 1. ㄱ에서 2개
      const t1 = phase(k, 1, 0.1, 0.7) * (1 - phase(k, 2, 0, 0.3));
      if (t1 > 0) {
        for (const j of [2, 3]) f.seg(V[0], V[j], { stroke: C.red, w: 3.6, grow: t1, opacity: pentOp });
        f.circle(V[0], 12, { stroke: C.orange, w: 2.2, opacity: t1 * pentOp });
        for (const j of [1, 4]) f.circle(V[j], 12, { stroke: C.soft, w: 2.2, dash: "4 3", opacity: t1 * pentOp });
        for (const j of [2, 3]) f.circle(V[j], 11, { stroke: C.red, w: 2.2, opacity: t1 * pentOp });
      }
      // 2·3. 꼭짓점마다 2개씩, 두 번 센다
      if (k > 2) {
        dg.forEach(([a, b]) => {
          const owner = a, idx = dg.findIndex((q) => q[0] === a && q[1] === b);
          void idx;
          const g = k <= 3 ? phase(k, 2, 0.08 + 0.17 * owner, 0.3 + 0.17 * owner) : 1;
          const hot = k > 3 && a === 0 && b === 2;
          f.seg(V[a], V[b], { stroke: hot ? C.red : GROUP[owner], w: hot ? 4.6 : 3, grow: g, opacity: pentOp * (k > 3 && !hot ? 1 - 0.55 * phase(k, 3, 0, 0.4) : 1) });
        });
        // 꼭짓점 옆 개수
        V.forEach((q, i) => {
          const on = k <= 3 ? phase(k, 2, 0.12 + 0.17 * i, 0.32 + 0.17 * i) : 1;
          f.label(polar(PG_C, p.r + 62, p.rot - 360 * i / 5), "2개", { size: 14, color: GROUP[i], opacity: on * pentOp * (k > 3 ? 1 - phase(k, 3, 0, 0.3) : 1) });
        });
        // 3. 대각선 ㄱㄷ은 ㄱ에서도 ㄷ에서도
        if (k > 3) {
          const t3 = phase(k, 3, 0.3, 0.8);
          f.label(polar(PG_C, p.r + 60, p.rot), "ㄱ에서 센 것", { size: 14, color: C.red, opacity: t3 * pentOp });
          f.label(polar(PG_C, p.r + 66, p.rot - 144), "ㄷ에서 센 것", { size: 14, color: C.red, opacity: t3 * pentOp });
        }
      }
      names(V, pentOp);
    });
    // 정육각형
    if (hexOp > 0) draws(6, 0, (V) => {
      const dg = diagsOf(6);
      f.poly(V, { fill: C.greenSoft, fillOpacity: 0.35, stroke: C.ink, w: 3, opacity: hexOp });
      dg.forEach(([a, b], i) => f.seg(V[a], V[b], { stroke: GROUP[a % 6], w: 2.8, grow: phase(k, 4, 0.3 + 0.045 * i, 0.5 + 0.045 * i), opacity: hexOp }));
      V.forEach((q, i) => f.label(polar(PG_C, p.r + 62, p.rot - 360 * i / 6), "3개", { size: 14, color: GROUP[i % 6], opacity: phase(k, 4, 0.55, 0.9) * hexOp }));
      names(V, hexOp);
    });
    // 5. 표
    const t5 = phase(k, 5, 0.25, 0.9);
    if (t5 > 0) {
      const cx = (i) => 150 + i * 86, rows = [[84, "꼭짓점 수"], [140, "한 꼭짓점에서"], [196, "대각선 수"]];
      const names6 = ["사각형", "오각형", "육각형", "칠각형", "팔각형", "십각형"];
      rows.forEach(([y, nm]) => f.label(P(20, y), nm, { size: 14, color: C.ink, anchor: "start", opacity: t5 }));
      diagTable.forEach((n, i) => {
        const hot = n === 5 || n === 6, op = clamp01(t5 * 3 - i * 0.25);
        f.poly([P(cx(i) - 38, 44), P(cx(i) + 38, 44), P(cx(i) + 38, 226), P(cx(i) - 38, 226)], { fill: hot ? C.greenSoft : C.paper, fillOpacity: hot ? 0.8 : 0.9, stroke: hot ? C.green : C.soft, w: hot ? 2.4 : 1.2, opacity: op });
        f.label(P(cx(i), 84 - 22), names6[i], { size: 14, color: C.ink, opacity: op });
        f.label(P(cx(i), 84 + 4), String(n), { size: 17, color: C.ink, opacity: op });
        f.label(P(cx(i), 140), String(n - 3), { size: 17, color: C.blue, opacity: op });
        f.label(P(cx(i), 196), String(tb[i]), { size: 19, color: C.red, opacity: op });
      });
      f.label(P(320, 262), "대각선 수 = (꼭짓점 수) × (꼭짓점 수 − 3) ÷ 2", { size: 18, color: C.ink, opacity: t5 });
      f.label(P(320, 300), `십각형: 10 × 7 ÷ 2 = ${tb[5]}개`, { size: 19, color: C.red, opacity: t5 });
      f.label(P(320, 338), `육각형: 6 × 3 ÷ 2 = ${tb[2]}개 · 오각형: 5 × 2 ÷ 2 = ${tb[1]}개`, { size: 17, color: C.green, opacity: t5 });
    }
    const nt = ["대각선 = 이웃하지 않는 꼭짓점끼리", "5 − 3 = 2개", "5 × 2 = 10", "5 × 2 ÷ 2 = 5개", "6 × 3 ÷ 2 = 9개", "10 × 7 ÷ 2 = 35개"], i = Math.min(5, Math.max(0, Math.ceil(k) - 1));
    f.note(P(320, 418), nt[i], { color: C.red, opacity: phase(k, i, 0.4, 0.9) });
    void s;
  }
};
const BASIC2_B_ = [skewLines, polygonDiagonals];


// ── ⑥ 정다면체는 왜 다섯 가지뿐일까 ──
const PL_VARIANTS = [{ rot: 0 }, { rot: 24 }, { rot: -18 }, { rot: 40 }];
const plAngle = (n) => (n - 2) * 180 / n;
const PL_E = { 3: 66, 4: 60, 5: 54, 6: 50 };
const PLATONIC_FACES = (() => { const out = []; for (let n = 3; n <= 12; n += 1) for (let m = 3; m <= 12; m += 1) if (plAngle(n) * m < 360 - 1e-9) out.push({ n, m }); return out; })();
const PL_SOLID = { "3-3": "정사면체", "3-4": "정팔면체", "3-5": "정이십면체", "4-3": "정육면체", "5-3": "정십이면체" };
const PL_FACE = { 3: "정삼각형", 4: "정사각형", 5: "정오각형", 6: "정육각형" };
// 꼭짓점 V에서 첫 변이 a0 방향인 정n각형(한 변 e)
function polyAt(V, n, e, a0) {
  const ext = 180 - plAngle(n), pts = [V]; let cur = V, d = a0;
  for (let j = 0; j < n - 1; j += 1) { cur = polar(cur, e, d); pts.push(cur); d += ext; }
  const back = polar(cur, e, d);
  must(dist(back, V) < 0.6, `정${n}각형이 닫히지 않아요`);
  return pts;
}
// V에 면 m개를 돌려 가며 펼친 그림
function fanPanel(f, V, n, m, e, rot, op, { first = m, ang = true, gap = true } = {}) {
  const a = plAngle(n);
  must(Number.isInteger(a), "한 각은 정수");
  for (let i = 0; i < first; i += 1) f.poly(polyAt(V, n, e, rot + i * a), { fill: GROUP_SOFT[i % 5], fillOpacity: m * a > 360 ? 0.55 : 0.85, stroke: C.ink, w: 2.4, opacity: op });
  const total = a * first;
  if (gap && total < 360 - 1e-9) f.wedge(V, rot + total, 360 - total, { r: e * 0.72, color: C.red, fillOpacity: 0.16, w: 1.6, opacity: op });
  if (total > 360 + 1e-9) f.wedge(V, rot, total - 360, { r: e * 0.62, color: C.red, fillOpacity: 0.3, w: 1.8, opacity: op });
  if (ang) f.wedge(V, rot + (m * a > 360 + 1e-9 ? a : 0), a, { r: 22, color: C.blue, fillOpacity: 0.25, w: 2, opacity: op, label: `${a}°`, labelR: 41, size: 14 });
  f.dot(V, { r: 5, fill: C.red, opacity: op });
}
const platonicFive = {
  id: "platonic-five",
  unit: B2,
  title: "정다면체는 왜 다섯 가지뿐일까",
  vary: "다른 방향으로",
  morph: true,
  params(seed) { return PL_VARIANTS[seed % PL_VARIANTS.length]; },
  scenes: [
    { say: "정다면체는 모든 면이 모양과 크기가 같은 정다각형이고, 한 꼭짓점에 모이는 면의 수가 모두 같은 입체예요. 꼭짓점 하나를 평평하게 펼쳐 볼게요. 정삼각형 2개만 모으면 벌어져서 입체가 안 되고, 3개 이상 모여야 해요.", line: "한 꼭짓점에 면이 3개 이상 모여요", why: "면 2개로는 입체가 안 돼요", ms: 6200 },
    { say: "면이 모인 각의 합이 360°보다 작아야 꼭짓점이 솟아올라 입체가 돼요. 정삼각형의 한 각은 60°예요. 3개는 180°, 4개는 240°, 5개는 300°로 모두 360°보다 작아요. 각각 정사면체, 정팔면체, 정이십면체가 돼요.", line: "정삼각형 3개, 4개, 5개 → 180°, 240°, 300° < 360°", why: "360°보다 작으면 틈이 남아서 접어 올릴 수 있어요", ms: 6400 },
    { say: "정삼각형을 6개 모으면 60° 곱하기 6은 360°예요. 빈틈이 하나도 없이 평평하게 펴져서 입체가 되지 않아요.", line: "정삼각형 6개 → 60° × 6 = 360° (평평해요)", why: "틈이 없으면 접어 올릴 수 없어요", ms: 4400 },
    { say: "정사각형의 한 각은 90°예요. 3개를 모으면 270°라서 입체가 되고, 정육면체예요. 4개를 모으면 360°라서 평평해져서 입체가 되지 않아요.", line: "정사각형 3개 → 270°(정육면체), 4개 → 360° ✕", why: "360° 이상이면 입체가 안 돼요", ms: 5400 },
    { say: "정오각형의 한 각은 108°예요. 3개를 모으면 324°라서 입체가 되고, 정십이면체예요. 4개를 모으면 432°로 360°보다 커서 겹쳐 버려요.", line: "정오각형 3개 → 324°(정십이면체), 4개 → 432° ✕", why: "360°보다 크면 겹쳐서 모을 수 없어요", ms: 5400 },
    { say: "정육각형의 한 각은 120°라서 3개만 모아도 360°예요. 변이 더 많은 정다각형은 한 각이 더 커서 3개도 360°를 넘어요. 그래서 면이 될 수 있는 것은 정삼각형, 정사각형, 정오각형뿐이에요.", line: "정육각형 3개 → 360° ✕, 변이 더 많으면 더 커요", why: "한 각이 클수록 3개의 합이 360°를 넘어요", ms: 5600 },
    { say: "그래서 정다면체는 정사면체, 정육면체, 정팔면체, 정십이면체, 정이십면체, 다섯 가지뿐이에요.", line: "정다면체는 5가지뿐", why: "한 꼭짓점에 모인 각의 합이 360°보다 작은 경우가 이 다섯 가지뿐이에요", ms: 4400 }
  ],
  draw(f, k, p) {
    const found = PLATONIC_FACES.map((q) => `${q.n}-${q.m}`).sort().join();
    must(found === "3-3,3-4,3-5,4-3,5-3" && PLATONIC_FACES.length === 5, `정다면체 ${found}`);
    for (let n = 6; n <= 12; n += 1) must(plAngle(n) * 3 >= 360 - 1e-9, `${n}각형 3개`);
    const rot = p.rot, fade = (i) => 1 - phase(k, i + 1, 0, 0.3);
    const cap = (cx, y, n, m, op, ok) => {
      const a = plAngle(n);
      f.label(P(cx, y), `${a}° × ${m} = ${a * m}°`, { size: 16, color: C.ink, opacity: op });
      f.label(P(cx, y + 28), ok ? "입체가 돼요" : "입체가 안 돼요", { size: 16, color: ok ? C.green : C.red, opacity: op });
    };
    // 0. 정삼각형 2개 → 3개
    const o0 = k <= 1 ? 1 : fade(0);
    if (o0 > 0) {
      const V = P(320, 175), e = 78, a3 = phase(k, 0, 0.5, 0.9);
      fanPanel(f, V, 3, 2, e, rot, o0, { first: 2, ang: true, gap: true });
      if (a3 > 0) { f.poly(polyAt(V, 3, e, rot + 120), { fill: GROUP_SOFT[2], fillOpacity: 0.85, stroke: C.ink, w: 2.4, opacity: a3 * o0 }); f.wedge(V, rot + 180, 180, { r: e * 0.72, color: C.red, fillOpacity: 0.16, w: 1.6, opacity: a3 * o0 }); }
      f.label(P(320, 318), "면 2개 → 벌어져요", { size: 17, color: C.red, opacity: (1 - a3) * o0 });
      f.label(P(320, 318), "면 3개 → 입체가 돼요", { size: 17, color: C.green, opacity: a3 * o0 });
    }
    // 1. 정삼각형 3·4·5개
    const o1 = phase(k, 1, 0.05, 0.4) * fade(1);
    if (o1 > 0) [3, 4, 5].forEach((m, i) => { const cx = [112, 320, 528][i], op = clamp01(phase(k, 1, 0.05 + 0.2 * i, 0.4 + 0.2 * i)) * fade(1); fanPanel(f, P(cx, 170), 3, m, PL_E[3], rot, op); cap(cx, 300, 3, m, op, true); f.label(P(cx, 356), PL_SOLID[`3-${m}`], { size: 16, color: C.blue, opacity: op }); });
    // 2. 정삼각형 6개
    const o2 = phase(k, 2, 0.05, 0.5) * fade(2);
    if (o2 > 0) { fanPanel(f, P(320, 180), 3, 6, 84, rot, o2); cap(320, 318, 3, 6, o2, false); f.label(P(320, 372), "빈틈 0°", { size: 15, color: C.red, opacity: o2 }); }
    // 3. 정사각형
    const o3 = phase(k, 3, 0.05, 0.5) * fade(3);
    if (o3 > 0) [3, 4].forEach((m, i) => { const cx = [190, 450][i]; fanPanel(f, P(cx, 175), 4, m, PL_E[4], rot, o3); cap(cx, 310, 4, m, o3, m === 3); });
    // 4. 정오각형
    const o4 = phase(k, 4, 0.05, 0.5) * fade(4);
    if (o4 > 0) [3, 4].forEach((m, i) => { const cx = [190, 450][i]; fanPanel(f, P(cx, 175), 5, m, PL_E[5], rot, o4); cap(cx, 310, 5, m, o4, m === 3); });
    // 5. 정육각형 · 정칠각형
    const o5 = phase(k, 5, 0.05, 0.5) * fade(5);
    if (o5 > 0) {
      fanPanel(f, P(170, 185), 6, 3, PL_E[6], rot, o5); cap(170, 318, 6, 3, o5, false);
      const a7 = plAngle(7);
      must(a7 * 3 > 360 && Math.round(a7) === 129 && Math.round(a7 * 3) === 386, "정칠각형");
      f.label(P(340, 110), "정육각형 120° × 3 = 360°", { size: 17, color: C.ink, anchor: "start", opacity: o5 });
      f.label(P(340, 160), `정칠각형은 한 각이 약 ${Math.round(a7)}°`, { size: 17, color: C.ink, anchor: "start", opacity: o5 });
      f.label(P(340, 200), `${Math.round(a7)}° × 3 = 약 ${Math.round(a7 * 3)}° > 360°`, { size: 17, color: C.red, anchor: "start", opacity: o5 });
      f.label(P(340, 260), "변이 더 많으면 한 각이 더 커요", { size: 16, color: C.blue, anchor: "start", opacity: o5 });
    }
    // 6. 정리 표
    const t6 = phase(k, 6, 0.1, 0.7);
    if (t6 > 0) {
      const xs = [86, 222, 342, 506], heads = ["정다면체", "면의 모양", "한 꼭짓점의 면", "각의 합"];
      heads.forEach((h, i) => f.label(P(xs[i], 60), h, { size: 15, color: C.blue, opacity: t6 }));
      PLATONIC_FACES.slice().sort((x, y) => x.n - y.n || x.m - y.m).forEach((q, r) => {
        const y = 112 + r * 52, op = clamp01(t6 * 4 - r * 0.5), a = plAngle(q.n);
        f.poly([P(20, y - 22), P(620, y - 22), P(620, y + 22), P(20, y + 22)], { fill: r % 2 ? C.paper : C.blueSoft, fillOpacity: 0.7, stroke: C.soft, w: 1, opacity: op });
        f.label(P(xs[0], y), PL_SOLID[`${q.n}-${q.m}`], { size: 16, opacity: op });
        f.label(P(xs[1], y), PL_FACE[q.n], { size: 16, opacity: op });
        f.label(P(xs[2], y), `${q.m}개`, { size: 16, opacity: op });
        f.label(P(xs[3], y), `${a}° × ${q.m} = ${a * q.m}°`, { size: 16, color: C.red, opacity: op });
      });
      f.label(P(320, 392), "모두 360°보다 작아요", { size: 16, color: C.green, opacity: t6 });
    }
    const nt = ["한 꼭짓점에 면이 3개 이상", "180° · 240° · 300° < 360°", "60° × 6 = 360° ✕", "90° × 3 = 270° ○ · 90° × 4 = 360° ✕", "108° × 3 = 324° ○ · 108° × 4 = 432° ✕", "120° × 3 = 360° ✕", "정다면체는 5가지뿐"], i = Math.min(6, Math.max(0, Math.ceil(k) - 1));
    f.note(P(320, 418), nt[i], { color: C.red, opacity: phase(k, i, 0.4, 0.9) });
  }
};

// ── ⑦ 정다면체의 면 · 모서리 · 꼭짓점 ──
const SOLIDS = [{ name: "정사면체", F: 4, s: 3, m: 3 }, { name: "정육면체", F: 6, s: 4, m: 3 }, { name: "정팔면체", F: 8, s: 3, m: 4 }, { name: "정십이면체", F: 12, s: 5, m: 3 }, { name: "정이십면체", F: 20, s: 3, m: 5 }].map((q) => ({ ...q, E: q.F * q.s / 2, V: q.F * q.s / q.m }));
const CNT_VARIANTS = [{ w: 140, h: 140, dx: 70, dy: 50 }, { w: 130, h: 150, dx: 80, dy: 46 }, { w: 150, h: 130, dx: 64, dy: 54 }, { w: 136, h: 144, dx: 76, dy: 52 }];
const edgeBy = (a, b) => CU_EDGES.find((e) => cuName(e) === a + b);
const FRONT_E = ["ㄱㄴ", "ㄴㅂ", "ㅁㅂ", "ㄱㅁ"].map((n) => edgeBy(n[0], n[1])), TOP_E = ["ㅁㅂ", "ㅂㅅ", "ㅅㅇ", "ㅁㅇ"].map((n) => edgeBy(n[0], n[1]));
const platonicCounts = {
  id: "platonic-counts",
  unit: B2,
  title: "정다면체의 면, 모서리, 꼭짓점",
  vary: "다른 모양으로",
  morph: true,
  params(seed) { return CNT_VARIANTS[seed % CNT_VARIANTS.length]; },
  scenes: [
    { say: "정육면체의 면을 세어 봐요. 면은 입체도형을 둘러싼 평평한 부분이에요. 앞에서 보이는 면이 3개, 뒤와 아래와 옆에 가려진 면이 3개예요. 펼친 그림에서도 정사각형이 6개라서 면은 6개예요.", line: "정육면체의 면 = 6개", why: "보이는 면 3개 + 가려진 면 3개", ms: 5600 },
    { say: "모서리는 면과 면이 만나는 선분이에요. 앞면의 변은 4개, 윗면의 변은 4개예요. 그런데 앞면과 윗면이 만나는 모서리 ㅁㅂ은 두 면에 모두 들어 있어서 두 번 세게 돼요.", line: "모서리 ㅁㅂ은 두 면에 모두 들어 있어요", why: "모서리는 두 면이 만나는 곳이에요", ms: 5200 },
    { say: "면이 6개이고 면마다 변이 4개니까 6 곱하기 4는 24예요. 모든 모서리를 두 번씩 센 것이니 2로 나누면 모서리는 12개예요. 번호를 붙여 세어도 12개예요.", line: "6 × 4 ÷ 2 = 12개", why: "모서리 하나를 두 면에서 두 번씩 세요", ms: 5400 },
    { say: "꼭짓점도 같은 방법으로 세요. 면마다 꼭짓점이 4개라서 6 곱하기 4는 24예요. 정육면체는 꼭짓점 하나에 면이 3개씩 모여서 꼭짓점을 세 번씩 센 것이에요. 3으로 나누면 꼭짓점은 8개예요.", line: "6 × 4 ÷ 3 = 8개", why: "꼭짓점 하나에 면이 3개 모여서 세 번씩 세요", ms: 5800 },
    { say: "다섯 가지 정다면체를 같은 방법으로 세요. 모서리는 면의 수 곱하기 한 면의 변의 수를 2로 나누고, 꼭짓점은 면의 수 곱하기 한 면의 변의 수를 한 꼭짓점에 모이는 면의 수로 나눠요.", line: "모서리 = 면 × 변 ÷ 2, 꼭짓점 = 면 × 변 ÷ 한 꼭짓점의 면", why: "두 번씩, 또는 모이는 면의 수만큼 겹쳐 세요", ms: 6000 },
    { say: "맞게 셌는지 확인해요. 꼭짓점의 수에서 모서리의 수를 빼고 면의 수를 더하면 다섯 가지 모두 2가 돼요.", line: "꼭짓점 − 모서리 + 면 = 2", why: "다섯 가지 모두 같은 값이에요", ms: 4400 }
  ],
  draw(f, k, p) {
    for (const q of SOLIDS) { must(Number.isInteger(q.E) && Number.isInteger(q.V) && q.V - q.E + q.F === 2, `${q.name} 세기`); }
    must(SOLIDS.map((q) => `${q.F}/${q.E}/${q.V}`).join() === "4/6/4,6/12/8,8/12/6,12/30/20,20/30/12", "표 값");
    const cube = SOLIDS[1], pt = cuProject(p, 100, 340);
    must(CU_EDGES.length === cube.E && CU_V.length === cube.V && cube.F * cube.s === 24, "정육면체 그림 수");
    const cubeOp = 1 - phase(k, 4, 0, 0.3);
    const s = (i) => phase(k, i);
    if (cubeOp > 0) {
      // 면 색: 0장면에서 보이는 면이 하나씩 칠해진다
      cuboidBase(f, pt, { fill: k < 1 ? 0 : 0.5, op: cubeOp });
      if (k < 1) for (const [fi, face, col] of [[0, [0, 1, 5, 4], C.blueSoft], [1, [4, 5, 6, 7], C.greenSoft], [2, [1, 2, 6, 5], C.orangeSoft]]) f.poly(face.map((i) => pt(CU_V[i])), { fill: col, fillOpacity: 0.5, stroke: "none", opacity: phase(k, 0, 0.1 + 0.2 * fi, 0.3 + 0.2 * fi) });
      // 0. 전개도
      const o0 = k <= 1 ? 1 : 1 - phase(k, 1, 0, 0.3);
      if (o0 > 0) {
        const nx = 440, ny = 96, sz = 40, cells = [[1, 0, C.greenSoft], [1, 1, C.blueSoft], [1, 2, C.purpleSoft], [1, 3, C.redSoft], [0, 1, C.paper], [2, 1, C.orangeSoft]];
        cells.forEach(([cx, cy, col], i) => {
          const op = phase(k, 0, 0.35 + 0.1 * i, 0.5 + 0.1 * i) * o0, x = nx + cx * sz, y = ny + cy * sz;
          f.poly([P(x, y), P(x + sz, y), P(x + sz, y + sz), P(x, y + sz)], { fill: col, fillOpacity: 0.9, stroke: C.ink, w: 2, opacity: op });
          f.label(P(x + sz / 2, y + sz / 2), String(i + 1), { size: 16, color: C.ink, opacity: op, halo: false });
        });
        f.label(P(500, 312), "면 6개", { size: 20, color: C.red, opacity: phase(k, 0, 0.9, 1) * o0 });
        f.label(P(500, 282), "펼친 그림", { size: 15, color: C.blue, opacity: phase(k, 0, 0.5, 0.9) * o0 });
      }
      // 1. 앞면 · 윗면의 변
      const t1 = phase(k, 1, 0.05, 0.5) * (1 - phase(k, 2, 0, 0.3));
      if (t1 > 0) {
        FRONT_E.forEach((e) => { if (!e.includes(5) || e !== TOP_E[0]) cuEdgeHi(f, pt, e, C.blue, 5, t1); });
        TOP_E.forEach((e) => { if (e !== TOP_E[0]) cuEdgeHi(f, pt, e, C.green, 5, phase(k, 1, 0.3, 0.7) * (1 - phase(k, 2, 0, 0.3))); });
        cuEdgeHi(f, pt, TOP_E[0], C.red, 6.5, phase(k, 1, 0.6, 1) * (1 - phase(k, 2, 0, 0.3)));
        f.label(P(440, 110), "앞면의 변 4개", { size: 17, color: C.blue, anchor: "start", opacity: t1 });
        f.label(P(440, 160), "윗면의 변 4개", { size: 17, color: C.green, anchor: "start", opacity: phase(k, 1, 0.3, 0.7) * (1 - phase(k, 2, 0, 0.3)) });
        f.label(P(440, 215), "두 번 센 모서리", { size: 17, color: C.red, anchor: "start", opacity: phase(k, 1, 0.6, 1) * (1 - phase(k, 2, 0, 0.3)) });
        f.label(P(440, 245), "ㅁㅂ", { size: 17, color: C.red, anchor: "start", opacity: phase(k, 1, 0.6, 1) * (1 - phase(k, 2, 0, 0.3)) });
      }
      // 2. 모서리 12개 번호
      const t2 = phase(k, 2, 0.05, 0.5) * (1 - phase(k, 3, 0, 0.3));
      if (t2 > 0) {
        const cen = P(100 + (cube && p.w) / 2 + p.dx / 2, 340 - p.h / 2 - p.dy / 2);
        CU_EDGES.forEach((e, i) => {
          const a = pt(CU_V[e[0]]), b = pt(CU_V[e[1]]), m = lerp(a, b, 0.5), d = unitDir(a, b);
          let n = P(-d.y, d.x); if ((m.x - cen.x) * n.x + (m.y - cen.y) * n.y < 0) n = P(-n.x, -n.y);
          const on = clamp01(phase(k, 2, 0.15, 0.85) * 14 - i) * cubeOp * (1 - phase(k, 3, 0, 0.3));
          cuEdgeHi(f, pt, e, C.purple, 4, on * 0.9);
          f.label(P(m.x + n.x * 14, m.y + n.y * 14), String(i + 1), { size: 11, color: C.red, opacity: on, halo: true });
        });
        f.label(P(440, 120), `${cube.F} × ${cube.s} = ${cube.F * cube.s}`, { size: 20, color: C.ink, anchor: "start", opacity: t2 });
        f.label(P(440, 170), `${cube.F * cube.s} ÷ 2 = ${cube.E}`, { size: 20, color: C.red, anchor: "start", opacity: t2 });
        f.label(P(440, 215), "모서리 12개", { size: 18, color: C.purple, anchor: "start", opacity: t2 });
      }
      // 3. 꼭짓점
      const t3 = phase(k, 3, 0, 0.4) * cubeOp;
      if (k > 2) {
        CU_NAMES.forEach((nm, i) => { const q = pt(CU_V[i]), on = clamp01(phase(k, 3, 0.05, 0.6) * 9 - i); f.dot(q, { r: 7, fill: C.red, opacity: on * (k < 4 ? 1 : cubeOp) }); });
        const V = pt(CU_V[5]);
        [[4, 1, C.blue], [4, 6, C.green], [1, 6, C.orange]].forEach(([a, b, col], i) => {
          const A = pt(CU_V[a]), B = pt(CU_V[b]), u = lerp(V, A, 0.26), w = lerp(V, B, 0.26), c = P(u.x + w.x - V.x, u.y + w.y - V.y);
          f.poly([V, u, c, w], { fill: col, fillOpacity: 0.55, stroke: col, w: 2, opacity: phase(k, 3, 0.5 + 0.12 * i, 0.8 + 0.12 * i) * cubeOp });
        });
        f.label(P(440, 110), `${cube.F} × ${cube.s} = ${cube.F * cube.s}`, { size: 20, color: C.ink, anchor: "start", opacity: t3 });
        f.label(P(440, 160), "ㅂ에 면 3개가 모여요", { size: 16, color: C.blue, anchor: "start", opacity: phase(k, 3, 0.5, 0.9) * cubeOp });
        f.label(P(440, 210), `${cube.F * cube.s} ÷ ${cube.m} = ${cube.V}`, { size: 20, color: C.red, anchor: "start", opacity: phase(k, 3, 0.7, 1) * cubeOp });
        f.label(P(440, 250), "꼭짓점 8개", { size: 18, color: C.red, anchor: "start", opacity: phase(k, 3, 0.8, 1) * cubeOp });
      }
      if (k > 1) CU_NAMES.forEach((nm, i) => { const q = pt(CU_V[i]); f.label(add(q, CU_LABEL[i]), nm, { size: 17, opacity: phase(k, 1, 0, 0.4) * cubeOp, color: i === 3 ? C.soft : C.ink }); });
    }
    // 4. 표
    const t4 = phase(k, 4, 0.2, 0.7) * (1 - phase(k, 5, 0, 0.3));
    if (t4 > 0) {
      const xs = [84, 190, 284, 380, 478, 572], heads = ["정다면체", "면", "한 면의 변", "한 꼭짓점의 면", "모서리", "꼭짓점"];
      heads.forEach((h, i) => f.label(P(xs[i], 56), h, { size: 13, color: C.blue, opacity: t4 }));
      SOLIDS.forEach((q, r) => {
        const y = 106 + r * 44, op = clamp01(t4 * 4 - r * 0.5) * (1 - phase(k, 5, 0, 0.3));
        f.poly([P(16, y - 19), P(624, y - 19), P(624, y + 19), P(16, y + 19)], { fill: r === 1 ? C.greenSoft : r % 2 ? C.paper : C.blueSoft, fillOpacity: r === 1 ? 0.9 : 0.6, stroke: r === 1 ? C.green : C.soft, w: r === 1 ? 2 : 1, opacity: op });
        [q.name, q.F, q.s, q.m, q.E, q.V].forEach((v, i) => f.label(P(xs[i], y), String(v), { size: 16, color: i >= 4 ? C.red : C.ink, opacity: op }));
      });
      f.label(P(320, 334), "모서리 = 면 × 한 면의 변 ÷ 2", { size: 17, color: C.red, opacity: t4 });
      f.label(P(320, 368), "꼭짓점 = 면 × 한 면의 변 ÷ 한 꼭짓점의 면", { size: 16, color: C.red, opacity: t4 });
    }
    // 5. 확인
    const t5 = phase(k, 5, 0.2, 0.7);
    if (t5 > 0) {
      f.label(P(320, 58), "꼭짓점 − 모서리 + 면", { size: 19, color: C.blue, opacity: t5 });
      SOLIDS.forEach((q, r) => {
        const y = 108 + r * 48, op = clamp01(t5 * 4 - r * 0.5);
        f.label(P(250, y), q.name, { size: 19, anchor: "end", opacity: op });
        f.label(P(280, y), `${q.V} − ${q.E} + ${q.F} = ${q.V - q.E + q.F}`, { size: 22, color: C.red, anchor: "start", opacity: op });
      });
    }
    void s;
    const nt = ["면 6개", "모서리 ㅁㅂ을 두 번 센다", "6 × 4 ÷ 2 = 12개", "6 × 4 ÷ 3 = 8개", "모서리와 꼭짓점도 같은 방법으로", "꼭짓점 − 모서리 + 면 = 2"], i = Math.min(5, Math.max(0, Math.ceil(k) - 1));
    f.note(P(320, 418), nt[i], { color: C.red, opacity: phase(k, i, 0.4, 0.9) });
  }
};
const BASIC2_C = [platonicFive, platonicCounts];

const BASIC2 = [...BASIC2_A, ...BASIC2_B_, ...BASIC2_C];

// 그림 속 점·선분 이름(ㄱ, ㄴ, ㅁ …)은 손글씨 글꼴에서 「ㅁ」이 「12」처럼 보여 바른 글꼴로 쓴다(지오메트리 Plus)
const JAMO_ONLY = /^([ㄱ-ㅎ]+|ℓ)$/;
const plainNames = (f) => { const label = f.label.bind(f); f.label = (p, text, o = {}) => label(p, text, JAMO_ONLY.test(String(text)) ? { ...o, font: "plain" } : o); return f; };
// ── LEVEL 02 · STEP 2 작도와 합동 (원장 2026-12-08) ─────────────
// 컴퍼스는 주어진 길이·각에서 간격을 재어 새 자리로 옮겨 호를 긋는다. 모든 점은 원의 교점으로 계산하고 mustC로 관계를 확인한다.
const U_C = "STEP 2 · 작도와 합동";
const mustC = (ok, msg) => { if (!ok) throw new Error(`작도 그림이 어긋나요: ${msg}`); };
const near = (a, b, e = 0.8) => Math.abs(a - b) < e;
const angD = (a) => ((a % 360) + 540) % 360 - 180;
function circInt(c1, r1, c2, r2) {
  const d = dist(c1, c2), a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(Math.max(r1 * r1 - a * a, 0));
  const b = add(c1, mul(sub(c2, c1), a / d)), nx = -(c2.y - c1.y) / d, ny = (c2.x - c1.x) / d;
  return [P(b.x + nx * h, b.y + ny * h), P(b.x - nx * h, b.y - ny * h)];
}
// 이름 달린 점: 점 + 글자
const nm = (f, p, text, deg, d = 20, o = {}) => f.label(polar(p, d, deg), text, { size: 21, font: "plain", ...o });
const pt = (f, p, text, deg, o = {}) => {
  const { op = 1, color = C.ink, d = 20, r = 4.5 } = o;
  f.dot(p, { r, fill: color, opacity: op });
  if (text) nm(f, p, text, deg, d, { color, opacity: op });
};
// 컴퍼스로 호가 지나간 자리에 점이 나타나는 때(frac = 호 전체에서 그 점의 위치 0~1)
const hit = (k, t0, t1, frac, start = false) => { const a = start ? 0.55 : 0.3, b = start ? 0.95 : 0.9; return clamp((k - (t0 + (t1 - t0) * (a + (b - a) * frac))) * 14); };
// 컴퍼스로 호 긋기. start가 있으면 그 자리(선분·각에서 잰 간격)에서 시작해 c로 옮긴 뒤 긋는다
function swing(f, k, t0, t1, o) {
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
function gauge(f, k, t0, t1, c, r, deg) {
  if (k < t0 || k > t1) return;
  const t = clamp((k - t0) / (t1 - t0));
  f.compass(c, r * (0.3 + 0.7 * clamp(t / 0.4)), deg, { opacity: 1 - clamp((t - 0.9) / 0.1) });
}
// 자를 대고 a→b 선 긋기
function ruleSeg(f, k, t0, t1, a, b, o = {}) {
  if (k < t0) return;
  const t = clamp((k - t0) / (t1 - t0));
  if (k <= t1) f.ruler(a, b, { opacity: clamp(t * 5) * (1 - clamp((t - 0.85) / 0.15)), margin: 10, side: o.side || 1 });
  const g = k > t1 ? 1 : clamp((t - 0.15) / 0.6);
  if (g > 0) f.seg(a, b, { stroke: o.stroke || C.ink, w: o.w || 2.6, grow: g, opacity: o.opacity ?? 1 });
}
// 반직선 끝의 화살촉
const tipAt = (f, from, to, color, op = 1) => {
  const d = dist(from, to) || 1, ux = (to.x - from.x) / d, uy = (to.y - from.y) / d;
  f.path([P(to.x - 14 * ux - 8 * uy, to.y - 14 * uy + 8 * ux), to, P(to.x - 14 * ux + 8 * uy, to.y - 14 * uy - 8 * ux)], { stroke: color, w: 2.8, opacity: op });
};
// 그림 아래 한 줄: 부분마다 글자(t) 또는 선분·반직선·직선 기호(seg·ray·line, 글자 위에 막대)
function relNote(f, y, parts, { size = 20, color = C.ink, opacity = 1 } = {}) {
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
const pnote = (f, y, text, o = {}) => f.label(P(320, y), text, { size: 20, font: "plain", weight: 800, color: C.ink, ...o });

// ── 1. 같은 길이의 선분 옮기기 ──
const copySegment = {
  id: "copy-segment",
  unit: U_C,
  title: "같은 길이의 선분 옮기기",
  vary: "다른 길이로",
  morph: true,
  params(seed) { return { L: pick([170, 200, 140, 185], seed), gt: pick([0, -8, 6, -4], seed), rd: pick([0, 10, -8, 5], seed) }; },
  scenes: [
    { say: "선분 ㄱㄴ과 점 ㄷ이 있어요. 점 ㄷ에서 시작하는 선분을 그려서 선분 ㄱㄴ과 똑같은 길이로 만들어 볼게요.", line: "선분 [[seg:ㄱㄴ]]과 같은 길이의 선분을 점 ㄷ에서 그리자", ms: 2800 },
    { say: "먼저 자로 점 ㄷ에서 시작하는 반직선을 하나 그어요. 컴퍼스로 길이를 옮겨 올 곳이에요.", line: "점 ㄷ에서 반직선을 긋는다", ms: 2800 },
    { say: "컴퍼스의 바늘을 점 ㄱ에, 연필 끝을 점 ㄴ에 맞춰요. 이렇게 벌린 간격이 선분 ㄱㄴ의 길이예요.", line: "컴퍼스 간격 = [[seg:ㄱㄴ]]의 길이", why: "바늘과 연필 끝 사이의 거리가 곧 선분의 길이예요", ms: 3200 },
    { say: "간격을 그대로 두고 바늘을 점 ㄷ에 꽂아요. 반직선과 만나도록 호를 그으면, 만나는 점이 ㄹ이에요.", line: "ㄷ을 중심으로 호 → 반직선과 만나는 점 ㄹ", why: "벌린 간격을 바꾸지 않았어요", ms: 4200 },
    { say: "ㄷ에서 ㄹ까지가 새로 그린 선분이에요. 호 위의 점은 모두 ㄷ에서 거리가 같아서 선분 ㄷㄹ과 선분 ㄱㄴ은 길이가 같아요.", line: "[[seg:ㄷㄹ]] = [[seg:ㄱㄴ]]", why: "호 위의 모든 점은 중심 ㄷ에서 거리(반지름)가 같아요", ms: 4000 }
  ],
  draw(f, k, p) {
    const { L, gt, rd } = p, A = P(60, 80), B = polar(A, L, gt), D = P(100, 305), E = polar(D, L, rd), Rend = polar(D, 470, rd);
    mustC(near(dist(D, E), dist(A, B), 0.01) && near(angD(dirDeg(D, E) - rd), 0, 0.01), "ㄷㄹ = ㄱㄴ");
    const s0 = phase(k, 0), res = phase(k, 4, 0, 0.4);
    // 주어진 선분
    f.seg(A, B, { stroke: C.orange, w: 3.6, grow: clamp(s0 * 1.4) });
    pt(f, A, "ㄱ", 135, { op: clamp(s0 * 3), color: C.orange }); pt(f, B, "ㄴ", gt + 45, { op: clamp(s0 * 2 - 0.5), color: C.orange });
    pt(f, D, "ㄷ", 225, { op: clamp(s0 * 2 - 0.4) });
    // 1. 반직선
    ruleSeg(f, k, 1, 2, D, Rend, { stroke: C.ink, w: 2.8 });
    if (k > 1.85) tipAt(f, D, Rend, C.ink, clamp((k - 1.85) * 8));
    // 2. 길이 재기
    gauge(f, k, 2, 3, A, L, gt);
    // 3. 옮겨 그리기
    swing(f, k, 3, 4, { c: D, r: L, from: rd - 24, to: rd + 24, color: C.orange, start: { c: A, r: L, deg: gt, fixed: true } });
    const e3 = hit(k, 3, 4, 0.5, true);
    pt(f, E, "ㄹ", rd - 35, { op: e3, color: C.orange, d: 26 });
    // 4. 결과와 이유
    if (res > 0) {
      f.arcPath(D, L, rd - 48, rd + 48, { stroke: C.soft, w: 1.6, dash: "5 4", draw: res, opacity: 0.9 });
      f.seg(D, E, { stroke: C.orange, w: 4.4, grow: res });
      for (const sg of [-32, 32]) f.seg(D, polar(D, L, rd + sg), { stroke: C.soft, w: 1.6, dash: "5 4", opacity: res });
      for (const sg of [-32, 32]) f.ticks(D, polar(D, L, rd + sg), { color: C.soft, opacity: res });
      f.ticks(D, E, { color: C.orange, opacity: res }).ticks(A, B, { color: C.orange, opacity: res });
      relNote(f, 420, [["seg", "ㄷㄹ"], ["t", "="], ["seg", "ㄱㄴ"]], { color: C.orange, opacity: phase(k, 4, 0.4, 1) });
    }
  }
};

// ── 2. 같은 크기의 각 옮기기 ──
const copyAngle = {
  id: "copy-angle",
  unit: U_C,
  title: "같은 크기의 각 옮기기",
  vary: "다른 각으로",
  morph: true,
  params(seed) { return { th: pick([55, 72, 40, 95], seed), a1: pick([8, -4, 14, 0], seed), q0: pick([0, 8, -6, 4], seed), r: pick([60, 66, 56, 64], seed) }; },
  scenes: [
    { say: "각 ㄱㅇㄴ이 있어요. 점 ㅈ에서 시작하는 반직선 ㅈㅊ 위에 이 각과 같은 크기의 각을 그려 볼게요.", line: "∠ㄱㅇㄴ과 같은 크기의 각을 반직선 [[ray:ㅈㅊ]] 위에 그리자", ms: 2800 },
    { say: "컴퍼스를 적당히 벌려 꼭짓점 ㅇ에 꽂고, 각의 두 변과 만나도록 호를 그어요. 호가 두 변과 만나는 점이 ㄷ, ㄹ이에요.", line: "ㅇ을 중심으로 호 → 두 변 위의 점 ㄷ, ㄹ", why: "같은 호 위의 점이라서 [[seg:ㅇㄷ]] = [[seg:ㅇㄹ]]", ms: 4000 },
    { say: "벌린 간격을 그대로 두고 바늘을 점 ㅈ에 꽂아요. 반직선 ㅈㅊ과 만나도록 호를 그으면, 만나는 점이 ㅁ이에요.", line: "같은 간격으로 ㅈ을 중심으로 호 → 점 ㅁ", why: "간격이 같으니 [[seg:ㅈㅁ]] = [[seg:ㅇㄷ]]", ms: 4000 },
    { say: "이번에는 컴퍼스로 선분 ㄷㄹ의 길이를 재요. 바늘을 ㄷ에, 연필 끝을 ㄹ에 맞춰요.", line: "컴퍼스 간격 = [[seg:ㄷㄹ]]의 길이", ms: 3000 },
    { say: "그 간격 그대로 바늘을 ㅁ에 꽂고, 아까 그은 호 위에 작은 호를 그어요. 두 호가 만나는 점이 ㅂ이에요.", line: "ㅁ을 중심으로 [[seg:ㄷㄹ]]만큼 호 → 교점 ㅂ", why: "[[seg:ㅁㅂ]] = [[seg:ㄷㄹ]]", ms: 4200 },
    { say: "자로 ㅈ에서 ㅂ을 지나는 반직선을 그어요. 반직선 ㅈㅅ이에요.", line: "반직선 [[ray:ㅈㅅ]]을 긋는다", ms: 2800 },
    { say: "왜 두 각이 같을까요? 삼각형 ㅇㄷㄹ과 삼각형 ㅈㅁㅂ은 세 변의 길이가 각각 같아요. 모양과 크기가 똑같아서 완전히 겹쳐지는 두 도형을 합동이라고 해요. 합동인 도형은 대응하는 각도 같아요.", line: "△ㅇㄷㄹ ≡ △ㅈㅁㅂ → ∠ㄱㅇㄴ = ∠ㅊㅈㅅ", why: "세 변이 각각 같은 두 삼각형은 합동이에요(SSS 합동)", ms: 6200 }
  ],
  draw(f, k, p) {
    const { th, a1, q0, r } = p, O = P(105, 205), Q = P(350, 355), S = 140;
    const X = polar(O, S, a1), Y = polar(O, S, a1 + th), D = polar(O, r, a1), E = polar(O, r, a1 + th), M = polar(Q, r, q0), ch = dist(D, E);
    const cand = circInt(Q, r, M, ch), Bb = angD(dirDeg(Q, cand[0]) - q0) > 0 ? cand[0] : cand[1];
    const Rend = polar(Q, 230, q0), Send = polar(Q, 170, q0 + th);
    mustC(near(dist(Q, Bb), r, 0.05) && near(dist(M, Bb), ch, 0.05) && near(angleAt(Q, M, Bb), angleAt(O, D, E), 0.05) && near(angleAt(Q, M, Bb), th, 0.05), "두 각이 같아야 해요");
    const s0 = phase(k, 0), tri = phase(k, 6, 0, 0.5);
    // 처음 그림
    f.wedge(O, a1, th, { r: 34, color: C.red, fillOpacity: 0.25, opacity: s0 });
    f.seg(O, X, { stroke: C.ink, w: 3, grow: clamp(s0 * 1.4) }).seg(O, Y, { stroke: C.ink, w: 3, grow: clamp(s0 * 1.4 - 0.2) });
    f.seg(Q, Rend, { stroke: C.ink, w: 3, grow: clamp(s0 * 1.4 - 0.1) });
    if (s0 > 0.9) tipAt(f, Q, Rend, C.ink, clamp((s0 - 0.9) * 10));
    pt(f, O, "ㅇ", a1 + th / 2 + 180, { op: clamp(s0 * 3), d: 22 }); pt(f, Q, "ㅈ", q0 + th / 2 + 180, { op: clamp(s0 * 3 - 0.3), d: 22 });
    nm(f, X, "ㄱ", a1, 20, { opacity: clamp(s0 * 2 - 0.8) }); nm(f, Y, "ㄴ", a1 + th, 20, { opacity: clamp(s0 * 2 - 0.8) }); nm(f, Rend, "ㅊ", q0 + 90, 20, { opacity: clamp(s0 * 2 - 0.8) });
    // 1. ㅇ에서 호
    swing(f, k, 1, 2, { c: O, r, from: a1 - 14, to: a1 + th + 14, color: C.green });
    pt(f, D, "ㄷ", a1 - 38, { op: hit(k, 1, 2, 14 / (th + 28)), color: C.green, d: 26 }); pt(f, E, "ㄹ", a1 + th + 38, { op: hit(k, 1, 2, (14 + th) / (th + 28)), color: C.green, d: 26 });
    // 2. ㅈ에서 같은 호
    swing(f, k, 2, 3, { c: Q, r, from: q0 - 14, to: q0 + th + 22, color: C.blue, start: { c: O, r, deg: a1 + th + 14, fixed: true } });
    pt(f, M, "ㅁ", q0 - 38, { op: hit(k, 2, 3, 14 / (th + 36), true), color: C.blue, d: 26 });
    // 3. 간격 재기
    if (k >= 3) f.seg(D, E, { stroke: C.orange, w: 2.6, dash: "6 4", opacity: clamp((k - 3) * 6) });
    gauge(f, k, 3, 4, D, ch, dirDeg(D, E));
    // 4. 옮기기
    const dMB = dirDeg(M, Bb);
    swing(f, k, 4, 5, { c: M, r: ch, from: dMB - 16, to: dMB + 16, color: C.orange, start: { c: D, r: ch, deg: dirDeg(D, E), fixed: true } });
    pt(f, Bb, "ㅂ", q0 + th + 38, { op: hit(k, 4, 5, 0.5, true), color: C.orange, d: 26 });
    if (k >= 4.7) f.seg(M, Bb, { stroke: C.orange, w: 2.6, dash: "6 4", opacity: clamp((k - 4.7) * 8) });
    // 5. 반직선
    ruleSeg(f, k, 5, 6, Q, Send, { stroke: C.ink, w: 3 });
    if (k > 5.85) { tipAt(f, Q, Send, C.ink, clamp((k - 5.85) * 8)); nm(f, Send, "ㅅ", q0 + th + 90, 20, { opacity: clamp((k - 5.85) * 8) }); }
    f.wedge(Q, q0, th, { r: 34, color: C.red, fillOpacity: 0.25, opacity: phase(k, 5, 0.75, 1) });
    // 6. 합동
    if (tri > 0) {
      f.poly([O, D, E], { fill: C.orangeSoft, stroke: C.orange, w: 2.4, fillOpacity: 0.6, opacity: tri });
      f.poly([Q, M, Bb], { fill: C.orangeSoft, stroke: C.orange, w: 2.4, fillOpacity: 0.6, opacity: tri });
      for (const [a, b] of [[O, D], [O, E], [Q, M], [Q, Bb]]) f.ticks(a, b, { color: C.green, opacity: tri });
      f.ticks(D, E, { n: 2, color: C.red, opacity: tri }).ticks(M, Bb, { n: 2, color: C.red, opacity: tri });
      relNote(f, 420, [["t", "∠ㄱㅇㄴ = ∠ㅊㅈㅅ"]], { color: C.red, opacity: phase(k, 6, 0.5, 1) });
    } else if (k >= 5.8) relNote(f, 420, [["t", "∠ㄱㅇㄴ = ∠ㅊㅈㅅ"]], { color: C.red, opacity: phase(k, 5, 0.8, 1) });
  }
};

// ── 3. 두 변과 그 사이의 끼인각으로 삼각형 그리기 ──
const triangleSas = {
  id: "triangle-sas",
  unit: U_C,
  title: "두 변과 그 사이의 끼인각으로 삼각형 그리기",
  vary: "다른 길이와 각으로",
  morph: true,
  params(seed) { return { La: pick([170, 190, 150, 180], seed), Lb: pick([120, 100, 140, 110], seed), al: pick([55, 70, 42, 62], seed), tilt: pick([0, 6, -5, 3], seed) }; },
  scenes: [
    { say: "변 a와 변 b, 그리고 두 변 사이에 낀 각 ∠α가 주어졌어요. 두 변 사이에 낀 각을 끼인각이라고 해요. 이 셋으로 삼각형을 그려 볼게요.", line: "변 a, 변 b, 끼인각 ∠α", ms: 3600 },
    { say: "먼저 자로 반직선을 긋고 점 ㄱ을 잡아요. ∠α를 옮기려고 꼭짓점에서 호를 긋고, 같은 간격으로 점 ㄱ에서도 호를 그어요.", line: "각 옮기기: 같은 간격의 호 두 개", why: "간격이 같으니 두 호의 반지름이 같아요", ms: 6200 },
    { say: "∠α에서 두 호 사이의 거리를 재어, 점 ㄱ의 호 위에 옮겨요. 그 점과 ㄱ을 이어 반직선을 그으면 ∠α와 같은 각이 돼요.", line: "점 ㄱ에서 ∠α와 같은 크기의 각", why: "세 변이 같은 삼각형이 합동이라서 각이 같아요(각 옮기기)", ms: 6200 },
    { say: "컴퍼스로 변 a의 길이를 재서, 점 ㄱ에서 반직선 위에 옮겨요. 호가 반직선과 만나는 점이 ㄴ이에요.", line: "[[seg:ㄱㄴ]] = a", why: "벌린 간격을 바꾸지 않았어요", ms: 4200 },
    { say: "같은 방법으로 변 b의 길이를 재서, 점 ㄱ에서 새로 그은 반직선 위에 옮겨요. 호가 반직선과 만나는 점이 ㄷ이에요.", line: "[[seg:ㄱㄷ]] = b", why: "벌린 간격을 바꾸지 않았어요", ms: 4200 },
    { say: "점 ㄴ과 점 ㄷ을 이으면 삼각형 ㄱㄴㄷ이 돼요. 변 ㄱㄴ은 a, 변 ㄱㄷ은 b이고, 그 사이에 낀 각은 ∠α예요.", line: "△ㄱㄴㄷ에서 [[seg:ㄱㄴ]] = a, [[seg:ㄱㄷ]] = b, ∠ㄴㄱㄷ = ∠α", ms: 3600 },
    { say: "두 변의 길이와 끼인각이 정해지면 삼각형이 하나로 정해져요. 같은 값으로 그리면 누가 그려도 완전히 겹치는 삼각형이 돼요. 이것을 SAS 합동이라고 해요. 변, 각, 변의 차례예요.", line: "두 변과 끼인각이 같으면 합동 (SAS)", why: "끼인각이 정해지면 ㄴ과 ㄷ의 자리가 정해지고, 두 점을 잇는 선분은 하나뿐이에요", ms: 5400 }
  ],
  draw(f, k, p) {
    const { La, Lb, al, tilt } = p, A0 = P(50, 58), B0 = P(50, 106), V0 = P(440, 128), K = P(110, 345), ra = 46;
    const Aend = polar(A0, La, 0), Bend = polar(B0, Lb, 0), C1 = polar(V0, ra, 0), C2 = polar(V0, ra, al), N1 = polar(K, ra, tilt), ch = dist(C1, C2);
    const cand = circInt(K, ra, N1, ch), N2 = angD(dirDeg(K, cand[0]) - tilt) > 0 ? cand[0] : cand[1];
    const L = polar(K, La, tilt), M = polar(K, Lb, tilt + al), baseEnd = polar(K, La + 70, tilt), sideEnd = polar(K, Lb + 70, tilt + al);
    mustC(near(dist(K, L), dist(A0, Aend), 0.01) && near(dist(K, M), dist(B0, Bend), 0.01) && near(angleAt(K, L, M), al, 0.05) && near(angD(dirDeg(K, N2) - (tilt + al)), 0, 0.05), "두 변과 끼인각");
    const s0 = phase(k, 0);
    // 주어진 것
    f.seg(A0, Aend, { stroke: C.orange, w: 3.6, grow: clamp(s0 * 1.4) }); f.seg(B0, Bend, { stroke: C.blue, w: 3.6, grow: clamp(s0 * 1.4 - 0.2) });
    f.label(P(A0.x + La / 2, A0.y - 18), "a", { size: 18, color: C.orange, font: "plain", opacity: clamp(s0 * 3 - 1) }); f.label(P(B0.x + Lb / 2, B0.y - 18), "b", { size: 18, color: C.blue, font: "plain", opacity: clamp(s0 * 3 - 1.2) });
    f.seg(V0, polar(V0, 105, 0), { stroke: C.ink, w: 3, grow: clamp(s0 * 1.4 - 0.3) }); f.seg(V0, polar(V0, 105, al), { stroke: C.ink, w: 3, grow: clamp(s0 * 1.4 - 0.4) });
    f.wedge(V0, 0, al, { r: 30, color: C.red, fillOpacity: 0.3, opacity: clamp(s0 * 2 - 0.8) });
    f.label(polar(V0, 52, al / 2), "α", { size: 19, color: C.red, font: "plain", opacity: clamp(s0 * 3 - 2) });
    // 1. 반직선 + 호 두 개
    ruleSeg(f, k, 1, 1.2, K, baseEnd, { stroke: C.ink, w: 2.8 });
    pt(f, K, "ㄱ", tilt + 225, { op: clamp((k - 1) * 4), d: 22 });
    swing(f, k, 1.2, 1.5, { c: V0, r: ra, from: -12, to: al + 12, color: C.teal });
    swing(f, k, 1.5, 1.85, { c: K, r: ra, from: tilt - 12, to: tilt + al + 14, color: C.teal, start: { c: V0, r: ra, deg: al + 12, fixed: true } });
    // 2. 두 호 사이 간격을 옮기기
    if (k >= 2) { f.seg(C1, C2, { stroke: C.orange, w: 2.4, dash: "6 4", opacity: clamp((k - 2) * 6) }); f.dot(C1, { r: 3.5, fill: C.teal }).dot(C2, { r: 3.5, fill: C.teal }); f.dot(N1, { r: 3.5, fill: C.teal }); }
    const dN = dirDeg(N1, N2);
    swing(f, k, 2, 2.62, { c: N1, r: ch, from: dN - 16, to: dN + 16, color: C.teal, start: { c: C1, r: ch, deg: dirDeg(C1, C2) } });
    f.dot(N2, { r: 3.5, fill: C.teal, opacity: hit(k, 2, 2.62, 0.5, true) });
    ruleSeg(f, k, 2.66, 3, K, sideEnd, { stroke: C.ink, w: 2.8 });
    // 3. 변 a
    swing(f, k, 3, 4, { c: K, r: La, from: tilt - 20, to: tilt + 20, color: C.orange, start: { c: A0, r: La, deg: 0 } });
    pt(f, L, "ㄴ", tilt - 38, { op: hit(k, 3, 4, 0.5, true), color: C.orange, d: 26 });
    // 4. 변 b
    swing(f, k, 4, 5, { c: K, r: Lb, from: tilt + al - 20, to: tilt + al + 20, color: C.blue, start: { c: B0, r: Lb, deg: 0 } });
    pt(f, M, "ㄷ", tilt + al + 38, { op: hit(k, 4, 5, 0.5, true), color: C.blue, d: 26 });
    // 5. 삼각형
    const s5 = phase(k, 5, 0, 0.6), s5b = phase(k, 5, 0.5, 1);
    if (k >= 5) {
      f.poly([K, L, M], { fill: C.greenSoft, stroke: "none", opacity: s5b, fillOpacity: 0.6 });
      f.seg(K, L, { stroke: C.orange, w: 4.2 }); f.seg(K, M, { stroke: C.blue, w: 4.2 });
      f.seg(L, M, { stroke: C.ink, w: 3.6, grow: s5 });
      f.ticks(K, L, { color: C.orange, opacity: s5b }).ticks(K, M, { n: 2, color: C.blue, opacity: s5b });
      f.wedge(K, tilt, al, { r: 34, color: C.red, fillOpacity: 0.3, opacity: s5b });
      f.label(polar(K, 56, tilt + al / 2), "α", { size: 19, color: C.red, font: "plain", opacity: s5b });
    }
    if (k >= 6) pnote(f, 420, "변 · 각 · 변이 같으면 합동 (SAS)", { color: C.red, opacity: phase(k, 6, 0.4, 1) });
  }
};

// ── 4. 한 변과 양 끝 각으로 삼각형 그리기 ──
const triangleAsa = {
  id: "triangle-asa",
  unit: U_C,
  title: "한 변과 양 끝 각으로 삼각형 그리기",
  vary: "다른 길이와 각으로",
  morph: true,
  params(seed) { return { c: pick([200, 180, 170, 190], seed), al: pick([55, 40, 70, 35], seed), be: pick([65, 80, 50, 60], seed) }; },
  scenes: [
    { say: "변 a와 두 각 ∠α, ∠β가 주어졌어요. 두 각은 변 a의 양쪽 끝에 놓일 각이에요. 이 셋으로 삼각형을 그려 볼게요.", line: "변 a와 양 끝 각 ∠α, ∠β", ms: 3200 },
    { say: "자로 반직선을 긋고, 컴퍼스로 변 a의 길이를 재어 옮겨요. 시작점을 ㄱ, 호가 반직선과 만나는 점을 ㄴ이라 해요.", line: "[[seg:ㄱㄴ]] = a", why: "벌린 간격을 바꾸지 않았어요", ms: 4400 },
    { say: "점 ㄱ에서 ∠α와 같은 각을 그려요. 각 옮기기와 같은 방법이에요. 같은 간격의 호를 긋고, 두 호 사이의 간격을 옮겨 점 ㄱ에서 반직선을 그어요.", line: "점 ㄱ에서 ∠α를 옮긴 반직선", why: "각 옮기기로 만든 각이라서 ∠α와 같아요", ms: 7400 },
    { say: "이번에는 점 ㄴ에서 ∠β와 같은 각을 변 ㄱㄴ 쪽으로 그려요. 같은 방법으로 호를 긋고 간격을 옮겨요.", line: "점 ㄴ에서 ∠β를 옮긴 반직선", why: "각 옮기기로 만든 각이라서 ∠β와 같아요", ms: 7400 },
    { say: "두 반직선이 만나는 점이 ㄷ이에요. 점 ㄱ, ㄴ, ㄷ을 이으면 삼각형 ㄱㄴㄷ이 돼요.", line: "△ㄱㄴㄷ에서 [[seg:ㄱㄴ]] = a, ∠ㄴㄱㄷ = ∠α, ∠ㄱㄴㄷ = ∠β", ms: 3400 },
    { say: "한 변의 길이와 그 양 끝 각이 정해지면 삼각형이 하나로 정해져요. 같은 값으로 그린 삼각형은 완전히 겹쳐요. 이것을 ASA 합동이라고 해요. 각, 변, 각의 차례예요.", line: "한 변과 양 끝 각이 같으면 합동 (ASA)", why: "각이 정해지면 두 반직선이 정해지고, 두 반직선이 만나는 점은 하나뿐이에요", ms: 5400 },
    { say: "그런데 두 각의 합이 180° 이상이면 어떨까요? 두 반직선이 서로 만나지 않아서 삼각형이 만들어지지 않아요.", line: "∠α + ∠β ≥ 180°이면 삼각형이 안 돼요", why: "삼각형의 세 각의 합은 180°라서 두 각의 합이 180°보다 작아야 해요", ms: 5000 }
  ],
  draw(f, k, p) {
    const { c, al, be } = p, G0 = P(40, 62), Gend = polar(G0, c, 0), Va = P(300, 140), Vb = P(470, 140), K = P(110, 345), L = P(110 + c, 345), ra = 44;
    const d1 = c * Math.sin(be * Math.PI / 180) / Math.sin((al + be) * Math.PI / 180), d2 = c * Math.sin(al * Math.PI / 180) / Math.sin((al + be) * Math.PI / 180);
    const Mx = polar(K, d1, al), Mx2 = polar(L, d2, 180 - be);
    mustC(dist(Mx, Mx2) < 0.5 && near(angleAt(K, L, Mx), al, 0.05) && near(angleAt(L, K, Mx), be, 0.05) && Mx.y > 40, "두 반직선이 한 점에서 만나요");
    // 각 옮기기 보조점
    const ca1 = polar(Va, ra, 0), ca2 = polar(Va, ra, al), chA = dist(ca1, ca2), na1 = polar(K, ra, 0);
    const candA = circInt(K, ra, na1, chA), na2 = angD(dirDeg(K, candA[0])) > 0 ? candA[0] : candA[1];
    const cb1 = polar(Vb, ra, 0), cb2 = polar(Vb, ra, be), chB = dist(cb1, cb2), nb1 = polar(L, ra, 180);
    const candB = circInt(L, ra, nb1, chB), nb2 = angD(dirDeg(L, candB[0]) - 180) < 0 ? candB[0] : candB[1];
    mustC(near(angD(dirDeg(K, na2) - al), 0, 0.05) && near(angD(dirDeg(L, nb2) - (180 - be)), 0, 0.05), "옮긴 각");
    const s0 = phase(k, 0);
    // 주어진 것
    f.seg(G0, Gend, { stroke: C.orange, w: 3.6, grow: clamp(s0 * 1.4) });
    f.label(P(G0.x + c / 2, G0.y - 18), "a", { size: 18, color: C.orange, font: "plain", opacity: clamp(s0 * 3 - 1) });
    for (const [V, ang, col, nmG] of [[Va, al, C.red, "α"], [Vb, be, C.blue, "β"]]) {
      f.seg(V, polar(V, 82, 0), { stroke: C.ink, w: 3, grow: clamp(s0 * 1.4 - 0.2) }); f.seg(V, polar(V, 82, ang), { stroke: C.ink, w: 3, grow: clamp(s0 * 1.4 - 0.3) });
      f.wedge(V, 0, ang, { r: 28, color: col, fillOpacity: 0.3, opacity: clamp(s0 * 2 - 0.8) });
      f.label(polar(V, 48, ang / 2), nmG, { size: 19, color: col, font: "plain", opacity: clamp(s0 * 3 - 2) });
    }
    // 6장면: 두 각이 커지면 두 반직선이 만나지 않는다
    const big = phase(k, 6, 0.1, 0.85), a6 = al + (100 - al) * big, b6 = be + (100 - be) * big;
    const live = k > 6, A_ = live ? a6 : al, B_ = live ? b6 : be;
    if (!live) {
      // 1. 반직선 + 변 a 옮기기
      ruleSeg(f, k, 1, 1.25, K, P(K.x + c + 60, K.y), { stroke: C.ink, w: 2.8 });
      swing(f, k, 1.25, 2, { c: K, r: c, from: -20, to: 20, color: C.orange, start: { c: G0, r: c, deg: 0 } });
      pt(f, K, "ㄱ", 225, { op: clamp((k - 1) * 4), d: 22 }); pt(f, L, "ㄴ", -38, { op: hit(k, 1.25, 2, 0.5, true), color: C.orange, d: 26 });
      if (k >= 2) f.seg(K, L, { stroke: C.orange, w: 4, opacity: clamp((k - 1.95) * 10) });
      // 2. ∠α를 점 ㄱ에
      const t2 = 2;
      swing(f, k, t2, t2 + 0.25, { c: Va, r: ra, from: -12, to: al + 12, color: C.teal });
      swing(f, k, t2 + 0.25, t2 + 0.5, { c: K, r: ra, from: -12, to: al + 14, color: C.teal, start: { c: Va, r: ra, deg: al + 12, fixed: true } });
      if (k >= t2 + 0.5) { f.seg(ca1, ca2, { stroke: C.orange, w: 2.2, dash: "5 4", opacity: clamp((k - t2 - 0.5) * 8) }); f.dot(ca1, { r: 3.5, fill: C.teal }).dot(ca2, { r: 3.5, fill: C.teal }).dot(na1, { r: 3.5, fill: C.teal }); }
      const dA = dirDeg(na1, na2);
      swing(f, k, t2 + 0.5, t2 + 0.75, { c: na1, r: chA, from: dA - 16, to: dA + 16, color: C.teal, start: { c: ca1, r: chA, deg: dirDeg(ca1, ca2) } });
      f.dot(na2, { r: 3.5, fill: C.teal, opacity: hit(k, t2 + 0.5, t2 + 0.75, 0.5, true) });
      ruleSeg(f, k, t2 + 0.78, t2 + 1, K, polar(K, d1 + 40, al), { stroke: C.red, w: 2.8 });
      // 3. ∠β를 점 ㄴ에
      const t3 = 3;
      swing(f, k, t3, t3 + 0.25, { c: Vb, r: ra, from: -12, to: be + 12, color: C.teal });
      swing(f, k, t3 + 0.25, t3 + 0.5, { c: L, r: ra, from: 192, to: 180 - be - 14, color: C.teal, start: { c: Vb, r: ra, deg: be + 12, fixed: true } });
      if (k >= t3 + 0.5) { f.seg(cb1, cb2, { stroke: C.orange, w: 2.2, dash: "5 4", opacity: clamp((k - t3 - 0.5) * 8) }); f.dot(cb1, { r: 3.5, fill: C.teal }).dot(cb2, { r: 3.5, fill: C.teal }).dot(nb1, { r: 3.5, fill: C.teal }); }
      const dB = dirDeg(nb1, nb2);
      swing(f, k, t3 + 0.5, t3 + 0.75, { c: nb1, r: chB, from: dB - 16, to: dB + 16, color: C.teal, start: { c: cb1, r: chB, deg: dirDeg(cb1, cb2) } });
      f.dot(nb2, { r: 3.5, fill: C.teal, opacity: hit(k, t3 + 0.5, t3 + 0.75, 0.5, true) });
      ruleSeg(f, k, t3 + 0.78, t3 + 1, L, polar(L, d2 + 40, 180 - be), { stroke: C.blue, w: 2.8 });
      // 4~5. 삼각형
      const s4 = phase(k, 4, 0, 0.5), s4b = phase(k, 4, 0.4, 1);
      if (k >= 4) {
        f.poly([K, L, Mx], { fill: C.greenSoft, stroke: "none", opacity: s4b, fillOpacity: 0.6 });
        f.seg(K, Mx, { stroke: C.red, w: 4, grow: 1 }); f.seg(L, Mx, { stroke: C.blue, w: 4 });
        f.seg(K, L, { stroke: C.orange, w: 4.4 });
        pt(f, Mx, "ㄷ", 90, { op: s4, color: C.purple, d: 22 });
        if (k >= 5) {
          f.ticks(K, L, { color: C.orange, opacity: phase(k, 5, 0, 0.5) });
          f.wedge(K, 0, al, { r: 38, color: C.red, fillOpacity: 0.3, opacity: phase(k, 5, 0, 0.5) });
          f.wedge(L, 180 - be, be, { r: 38, color: C.blue, fillOpacity: 0.3, opacity: phase(k, 5, 0, 0.5) });
          pnote(f, 420, "변 · 각 · 각이 같으면 합동 (ASA)", { color: C.red, opacity: phase(k, 5, 0.4, 1) });
        }
      }
    }
    // 6. 합이 180° 이상
    if (live) {
      const yTop = 175, e1 = polar(K, yTop / Math.sin(A_ * Math.PI / 180), A_), e2 = polar(L, yTop / Math.sin(B_ * Math.PI / 180), 180 - B_);
      f.seg(K, L, { stroke: C.orange, w: 4.4 });
      const meet = c * Math.sin(B_ * Math.PI / 180) / Math.sin(Math.min(A_ + B_, 179.9) * Math.PI / 180);
      const Mm = polar(K, meet, A_), within = A_ + B_ < 176 && Mm.y > yTop - 1;
      f.seg(K, within ? Mm : e1, { stroke: C.red, w: 3.2 }); f.seg(L, within ? Mm : e2, { stroke: C.blue, w: 3.2 });
      if (within) f.dot(Mm, { r: 5, fill: C.purple });
      f.wedge(K, 0, A_, { r: 38, color: C.red, fillOpacity: 0.28 }); f.wedge(L, 180 - B_, B_, { r: 38, color: C.blue, fillOpacity: 0.28 });
      pt(f, K, "ㄱ", 225, { d: 22 }); pt(f, L, "ㄴ", -45, { d: 22 });
      const sum = Math.round(A_ + B_);
      f.label(P(470, 300), `∠α + ∠β = ${sum}°`, { size: 19, color: A_ + B_ >= 180 ? C.red : C.ink, font: "plain", weight: 800 });
      if (A_ + B_ >= 179) f.label(P(470, 336), "두 반직선이 만나지 않아요", { size: 18, color: C.red, font: "plain", weight: 800, opacity: clamp((big - 0.97) * 33) });
    }
  }
};

// ── 5. 직선 위의 점에서 수선 긋기 ──
const perpOnLine = {
  id: "perpendicular-on-line",
  unit: U_C,
  title: "직선 위의 점에서 수선 긋기",
  vary: "다른 직선으로",
  morph: true,
  params(seed) { return { tilt: pick([0, 8, -6, 14], seed), r1: pick([88, 100, 80, 94], seed), r2: pick([150, 165, 140, 158], seed), ox: pick([320, 300, 340, 310], seed) }; },
  scenes: [
    { say: "직선 ℓ 위에 점 ㅇ이 있어요. 점 ㅇ을 지나면서 직선 ℓ과 수직으로 만나는 선을 그려 볼게요. 어떤 직선과 수직으로 만나는 직선을 그 직선의 수선이라고 해요.", line: "점 ㅇ을 지나는 직선 ℓ의 수선", ms: 4200 },
    { say: "컴퍼스를 적당히 벌려 점 ㅇ에 꽂고, 직선 ℓ과 양쪽에서 만나도록 호를 그어요. 만나는 점을 왼쪽부터 ㄱ, ㄴ이라 해요.", line: "ㅇ을 중심으로 호 → ℓ 위의 점 ㄱ, ㄴ", why: "같은 호 위의 점이라서 [[seg:ㅇㄱ]] = [[seg:ㅇㄴ]]", ms: 4200 },
    { say: "컴퍼스를 더 크게 벌려 점 ㄱ에 꽂고, 직선 위쪽에 호를 그어요. 벌린 간격은 선분 ㅇㄱ보다 길어야 해요.", line: "ㄱ을 중심으로 더 큰 호", why: "반지름이 [[seg:ㅇㄱ]]보다 길어야 두 호가 만나요", ms: 4400 },
    { say: "간격을 그대로 두고 바늘을 점 ㄴ에 꽂아 같은 호를 그어요. 두 호가 만나는 점이 ㄷ이에요.", line: "같은 반지름으로 ㄴ을 중심으로 호 → 교점 ㄷ", why: "벌린 간격이 같으니 [[seg:ㄷㄱ]] = [[seg:ㄷㄴ]]", ms: 4000 },
    { say: "자로 점 ㅇ과 점 ㄷ을 지나는 직선을 그어요. 이 직선이 직선 ℓ의 수선이에요. 두 직선이 이루는 각은 90°예요.", line: "직선 ㅇㄷ ⊥ ℓ", ms: 3400 },
    { say: "왜 수직일까요? 점 ㄷ은 ㄱ, ㄴ에서 같은 거리에 있고, 점 ㅇ도 ㄱ, ㄴ에서 같은 거리에 있어요. 그래서 직선 ㅇㄷ으로 접으면 ㄱ이 ㄴ에 꼭 겹쳐요. 이 선은 선분 ㄱㄴ의 수직이등분선이고, ㅇ은 ㄱㄴ의 한가운데예요.", line: "ㅇㄷ은 [[seg:ㄱㄴ]]의 수직이등분선 → ℓ과 수직", why: "[[seg:ㄷㄱ]] = [[seg:ㄷㄴ]], [[seg:ㅇㄱ]] = [[seg:ㅇㄴ]]라서 접으면 ㄱ이 ㄴ에 겹쳐요", ms: 5800 }
  ],
  draw(f, k, p) {
    const { tilt, r1, r2, ox } = p, O = P(ox, 305), Kp = polar(O, r1, 180 + tilt), Np = polar(O, r1, tilt);
    const cand = circInt(Kp, r2, Np, r2), Dd = cand[0].y < cand[1].y ? cand[0] : cand[1];
    mustC(r2 > r1 && near(dist(Kp, Dd), dist(Np, Dd), 0.01) && near(angleAt(O, Np, Dd), 90, 0.05), "ㅇㄷ ⊥ ℓ");
    const s0 = phase(k, 0), l0 = polar(O, 255, 180 + tilt), l1 = polar(O, 255, tilt);
    f.seg(l0, l1, { stroke: C.ink, w: 3, grow: clamp(s0 * 1.4) });
    f.label(polar(l1, 22, 70), "ℓ", { size: 19, opacity: clamp(s0 * 3 - 1.4) });
    pt(f, O, "ㅇ", tilt + 235, { op: clamp(s0 * 2 - 0.5), d: 22 });
    // 1. ㅇ에서 호
    swing(f, k, 1, 2, { c: O, r: r1, from: tilt + 190, to: tilt - 10, color: C.green });
    pt(f, Kp, "ㄱ", tilt + 218, { op: hit(k, 1, 2, 10 / 200), color: C.green, d: 26 }); pt(f, Np, "ㄴ", tilt - 38, { op: hit(k, 1, 2, 190 / 200), color: C.green, d: 26 });
    // 2·3. ㄱ, ㄴ에서 같은 호
    const dK = dirDeg(Kp, Dd), dN = dirDeg(Np, Dd);
    swing(f, k, 2, 3, { c: Kp, r: r2, from: dK - 24, to: dK + 24, color: C.blue, start: { c: O, r: r1, deg: tilt - 10, fixed: true } });
    swing(f, k, 3, 4, { c: Np, r: r2, from: dN + 24, to: dN - 24, color: C.blue, start: { c: Kp, r: r2, deg: dK + 24, fixed: true } });
    pt(f, Dd, "ㄷ", tilt + 8, { op: hit(k, 3, 4, 0.5, true), color: C.purple, d: 26 });
    // 4. 수선
    ruleSeg(f, k, 4, 5, polar(O, 70, tilt - 90), polar(O, 230, tilt + 90), { stroke: C.purple, w: 3 });
    if (k >= 4.7) f.right(O, Np, Dd, { size: 17, color: C.red, opacity: clamp((k - 4.7) * 5) });
    // 5. 이유: 같은 거리, 접기
    const eq = phase(k, 5, 0, 0.35), fl = phase(k, 5, 0.4, 1);
    if (eq > 0) {
      f.seg(Dd, Kp, { stroke: C.orange, w: 1.8, dash: "6 5", opacity: eq }); f.seg(Dd, Np, { stroke: C.orange, w: 1.8, dash: "6 5", opacity: eq });
      f.ticks(Dd, Kp, { n: 2, color: C.orange, opacity: eq }).ticks(Dd, Np, { n: 2, color: C.orange, opacity: eq });
      f.ticks(O, Kp, { color: C.green, opacity: eq }).ticks(O, Np, { color: C.green, opacity: eq });
    }
    if (fl > 0) { const K2 = fold(Kp, O, Dd, fl); f.poly([K2, O, Dd], { fill: C.orangeSoft, stroke: C.orange, w: 2, opacity: 1, fillOpacity: 0.6 }); f.dot(K2, { fill: C.orange }); }
    if (k >= 5.4) relNote(f, 420, [["line", "ㅇㄷ"], ["t", "⊥ ℓ"]], { color: C.red, opacity: phase(k, 5, 0.6, 1) });
  }
};

// ── 6. 직선 밖의 점에서 수선 내리기 ──
const perpFromPoint = {
  id: "perpendicular-from-point",
  unit: U_C,
  title: "직선 밖의 점에서 수선 내리기",
  vary: "다른 점으로",
  morph: true,
  params(seed) { return { tilt: pick([0, 10, -8, 14], seed), d: pick([140, 125, 150, 135], seed), ex: pick([34, 44, 30, 40], seed), sx: pick([0, -60, 50, 20], seed) }; },
  scenes: [
    { say: "직선 ℓ 밖에 점 ㅍ이 있어요. 점 ㅍ에서 직선 ℓ에 수직인 선을 그어 볼게요.", line: "점 ㅍ에서 직선 ℓ에 수직인 선을 긋자", ms: 2800 },
    { say: "컴퍼스를 점 ㅍ에 꽂고, 직선 ℓ과 두 점에서 만나도록 호를 그어요. 만나는 점을 ㄱ, ㄴ이라 해요.", line: "ㅍ을 중심으로 호 → ℓ 위의 점 ㄱ, ㄴ", why: "같은 호 위의 점이라서 [[seg:ㅍㄱ]] = [[seg:ㅍㄴ]]", ms: 4200 },
    { say: "컴퍼스를 점 ㄱ에 꽂고 직선 ℓ 아래쪽에 호를 그어요. 벌린 간격은 선분 ㄱㄴ의 반보다 길게 해요.", line: "ㄱ을 중심으로 ℓ 아래쪽에 호", why: "반지름이 [[seg:ㄱㄴ]]의 반보다 길어야 두 호가 만나요", ms: 4400 },
    { say: "간격을 그대로 두고 바늘을 점 ㄴ에 꽂아 같은 호를 그어요. 두 호가 만나는 점이 ㄷ이에요.", line: "같은 반지름으로 ㄴ을 중심으로 호 → 교점 ㄷ", why: "벌린 간격이 같으니 [[seg:ㄷㄱ]] = [[seg:ㄷㄴ]]", ms: 4000 },
    { say: "자로 점 ㅍ과 점 ㄷ을 이어요. 이 선이 직선 ℓ과 만나는 점을 ㅎ이라 해요. 수선과 직선이 만나는 점 ㅎ을 수선의 발이라고 해요.", line: "직선 ㅍㄷ ⊥ ℓ, 수선의 발 ㅎ", ms: 3600 },
    { say: "왜 수직일까요? 점 ㅍ과 점 ㄷ은 둘 다 ㄱ, ㄴ에서 같은 거리에 있어요. 그래서 직선 ㅍㄷ으로 접으면 ㄱ이 ㄴ에 꼭 겹쳐요. 직선 ㅍㄷ은 선분 ㄱㄴ의 수직이등분선이라서 직선 ℓ과 수직이에요.", line: "ㅍㄷ은 [[seg:ㄱㄴ]]의 수직이등분선 → ℓ과 수직", why: "[[seg:ㅍㄱ]] = [[seg:ㅍㄴ]], [[seg:ㄷㄱ]] = [[seg:ㄷㄴ]]라서 접으면 ㄱ이 ㄴ에 겹쳐요", ms: 5800 }
  ],
  draw(f, k, p) {
    const { tilt, d, ex, sx } = p, Lc = P(320, 262), H = polar(Lc, sx, tilt), Pp = polar(H, d, tilt + 90);
    const r1 = d + ex, half = Math.sqrt(r1 * r1 - d * d), K1 = polar(H, half, 180 + tilt), K2 = polar(H, half, tilt), r2 = half * 1.3;
    const cand = circInt(K1, r2, K2, r2), Dd = cand[0].y > cand[1].y ? cand[0] : cand[1];
    mustC(near(dist(Pp, K1), r1, 0.01) && near(dist(Pp, K2), r1, 0.01) && near(dist(Dd, K1), dist(Dd, K2), 0.01) && near(angleAt(H, K2, Pp), 90, 0.05) && near(angleAt(H, K2, Dd), 90, 0.05), "수선의 발");
    const s0 = phase(k, 0), l0 = polar(Lc, 255, 180 + tilt), l1 = polar(Lc, 255, tilt);
    f.seg(l0, l1, { stroke: C.ink, w: 3, grow: clamp(s0 * 1.4) });
    f.label(polar(l1, 22, 70), "ℓ", { size: 19, opacity: clamp(s0 * 3 - 1.4) });
    pt(f, Pp, "ㅍ", tilt + 90 + (sx > 0 ? 45 : -45), { op: clamp(s0 * 2 - 0.5), d: 22 });
    // 1. ㅍ에서 호
    const a1 = dirDeg(Pp, K1), a2 = dirDeg(Pp, K2);
    swing(f, k, 1, 2, { c: Pp, r: r1, from: a1 - 14, to: a2 + 14, color: C.green });
    const fr = (a) => (a - (a1 - 14)) / ((a2 + 14) - (a1 - 14));
    pt(f, K1, "ㄱ", tilt + 218, { op: hit(k, 1, 2, fr(a1)), color: C.green, d: 26 }); pt(f, K2, "ㄴ", tilt - 38, { op: hit(k, 1, 2, fr(a2)), color: C.green, d: 26 });
    // 2·3. ㄱ, ㄴ에서 같은 호
    const dK = dirDeg(K1, Dd), dN = dirDeg(K2, Dd);
    swing(f, k, 2, 3, { c: K1, r: r2, from: dK - 22, to: dK + 22, color: C.blue, start: { c: Pp, r: r1, deg: a2 + 14, fixed: true } });
    swing(f, k, 3, 4, { c: K2, r: r2, from: dN + 22, to: dN - 22, color: C.blue, start: { c: K1, r: r2, deg: dK + 22, fixed: true } });
    pt(f, Dd, "ㄷ", tilt - 8, { op: hit(k, 3, 4, 0.5, true), color: C.purple, d: 26 });
    // 4. 수선
    ruleSeg(f, k, 4, 5, polar(Pp, 30, tilt + 90), polar(Dd, 30, tilt - 90), { stroke: C.purple, w: 3 });
    if (k >= 4.7) { const o = clamp((k - 4.7) * 5); pt(f, H, "ㅎ", tilt - 45, { op: o, color: C.red, d: 22 }); f.right(H, K2, Pp, { size: 17, color: C.red, opacity: o }); }
    // 5. 이유
    const eq = phase(k, 5, 0, 0.35), fl = phase(k, 5, 0.4, 1);
    if (eq > 0) {
      for (const [a, b, n, col] of [[Pp, K1, 1, C.green], [Pp, K2, 1, C.green], [Dd, K1, 2, C.orange], [Dd, K2, 2, C.orange]]) { f.seg(a, b, { stroke: col, w: 1.8, dash: "6 5", opacity: eq }); f.ticks(a, b, { n, color: col, opacity: eq }); }
    }
    if (fl > 0) { const A2 = fold(K1, Pp, Dd, fl); f.poly([A2, Pp, Dd], { fill: C.orangeSoft, stroke: C.orange, w: 2, fillOpacity: 0.55 }); f.dot(A2, { fill: C.orange }); }
    if (k >= 5.4) relNote(f, 420, [["line", "ㅍㄷ"], ["t", "⊥ ℓ"]], { color: C.red, opacity: phase(k, 5, 0.6, 1) });
  }
};

// ── 7. 직선 밖의 점을 지나는 평행선 긋기 ──
const parallelLine = {
  id: "parallel-line",
  unit: U_C,
  title: "직선 밖의 점을 지나는 평행선 긋기",
  vary: "다른 직선으로",
  morph: true,
  params(seed) { return { tilt: pick([0, 6, -8, 10], seed), phi: pick([68, 112, 78, 122], seed), e: pick([150, 140, 155, 145], seed), ox: pick([300, 330, 290, 320], seed), r: pick([62, 70, 58, 66], seed) }; },
  scenes: [
    { say: "직선 ℓ 밖에 점 ㅍ이 있어요. 점 ㅍ을 지나면서 직선 ℓ과 만나지 않는, 평행한 직선을 그려 볼게요.", line: "점 ㅍ을 지나고 ℓ과 평행한 직선을 긋자", ms: 3000 },
    { say: "먼저 점 ㅍ을 지나는 직선을 아무렇게나 하나 그어요. 이 직선이 직선 ℓ과 만나는 점을 ㅇ이라 해요.", line: "ㅍ을 지나는 직선 → ℓ과 만나는 점 ㅇ", ms: 3200 },
    { say: "한 직선이 다른 두 직선과 만날 때 같은 쪽에 있는 각을 동위각이라고 해요. 점 ㅇ에서 생긴 이 각과 같은 쪽에, 같은 크기의 각을 점 ㅍ에도 만들 거예요.", line: "ㅇ의 각과 같은 쪽의 각을 ㅍ에 옮기자", why: "같은 쪽에 있는 두 각을 동위각이라고 해요", ms: 5000 },
    { say: "컴퍼스를 적당히 벌려 점 ㅇ에 꽂고, 직선 ℓ과 직선 ㅇㅍ을 지나는 호를 그어요. 만나는 점이 ㄴ, ㄷ이에요.", line: "ㅇ을 중심으로 호 → 점 ㄴ, ㄷ", why: "같은 호 위의 점이라서 [[seg:ㅇㄴ]] = [[seg:ㅇㄷ]]", ms: 4200 },
    { say: "간격을 그대로 두고 바늘을 점 ㅍ에 꽂아요. 직선 ㅇㅍ이 ㅍ을 지나 위로 이어지는 쪽과 만나도록 호를 그어요. 만나는 점이 ㄹ이에요.", line: "같은 간격으로 ㅍ을 중심으로 호 → 점 ㄹ", why: "간격이 같으니 [[seg:ㅍㄹ]] = [[seg:ㅇㄴ]]", ms: 4200 },
    { say: "컴퍼스로 선분 ㄴㄷ의 길이를 재어요. 그 간격 그대로 바늘을 ㄹ에 꽂고, 호 위에 작은 호를 그어요. 두 호가 만나는 점이 ㅁ이에요.", line: "ㄹ을 중심으로 [[seg:ㄴㄷ]]만큼 호 → 교점 ㅁ", why: "[[seg:ㄹㅁ]] = [[seg:ㄴㄷ]]", ms: 5200 },
    { say: "자로 점 ㅍ과 점 ㅁ을 지나는 직선을 그어요. ㅍ에서 만든 각이 ㅇ의 동위각과 같아졌어요.", line: "직선 ㅍㅁ을 긋는다", why: "각 옮기기로 만든 각이라서 동위각의 크기가 같아요", ms: 3800 },
    { say: "직선 ℓ과 직선 ㅍㅁ은 한 직선과 만날 때 동위각이 같아요. 동위각이 같으면 두 직선은 어디까지 늘여도 만나지 않아요. 그래서 직선 ㅍㅁ은 직선 ℓ과 평행해요.", line: "동위각이 같다 → 직선 ㅍㅁ ∥ ℓ", why: "한 직선이 두 직선과 만날 때 동위각이 같으면 두 직선은 평행해요", ms: 5000 }
  ],
  draw(f, k, p) {
    const { tilt, phi, e, ox, r } = p, O = P(ox, 335), Pp = polar(O, e, phi), th = phi - tilt;
    const Nn = polar(O, r, tilt), Dd = polar(O, r, phi), Rr = polar(Pp, r, phi), ch = dist(Nn, Dd);
    const cand = circInt(Pp, r, Rr, ch), Mm = angD(dirDeg(Pp, cand[0]) - phi) < 0 ? cand[0] : cand[1];
    mustC(near(angleAt(Pp, Mm, Rr), angleAt(O, Nn, Dd), 0.05) && near(angD(dirDeg(Pp, Mm) - tilt), 0, 0.05) && near(dist(Rr, Mm), ch, 0.05), "동위각이 같고 평행해요");
    const s0 = phase(k, 0), lo0 = polar(O, 255, 180 + tilt), lo1 = polar(O, 255, tilt);
    f.seg(lo0, lo1, { stroke: C.ink, w: 3, grow: clamp(s0 * 1.4) });
    f.label(polar(lo1, 22, 70), "ℓ", { size: 19, opacity: clamp(s0 * 3 - 1.4) });
    pt(f, Pp, "ㅍ", phi < 90 ? 150 : 30, { op: clamp(s0 * 2 - 0.5), d: 30 });
    // 1. 점 ㅍ을 지나는 직선 t
    const tA = polar(O, 60, phi + 180), tB = polar(O, e + 85, phi);
    ruleSeg(f, k, 1, 2, tA, tB, { stroke: C.ink, w: 2.8 });
    pt(f, O, "ㅇ", phi < 90 ? tilt - 35 : tilt - 145, { op: clamp((k - 1.6) * 5), d: 24 });
    // 2. 동위각
    const w2 = phase(k, 2, 0, 0.5);
    f.wedge(O, tilt, th, { r: 32, color: C.blue, fillOpacity: 0.3, opacity: w2 });
    if (k >= 2 && k < 7) f.arcPath(Pp, 32, tilt, phi, { stroke: C.blue, w: 2.2, dash: "5 4", draw: phase(k, 2, 0.4, 0.9), opacity: k <= 3 ? 1 : 1 - phase(k, 3, 0, 0.3) });
    // 3. ㅇ에서 호
    swing(f, k, 3, 4, { c: O, r, from: tilt - 12, to: phi + 16, color: C.green });
    pt(f, Nn, "ㄴ", tilt - 38, { op: hit(k, 3, 4, 12 / (th + 28)), color: C.green, d: 26 }); pt(f, Dd, "ㄷ", phi + 38, { op: hit(k, 3, 4, (12 + th) / (th + 28)), color: C.green, d: 26 });
    // 4. ㅍ에서 같은 호
    swing(f, k, 4, 5, { c: Pp, r, from: phi + 16, to: tilt - 12, color: C.blue, start: { c: O, r, deg: phi + 16, fixed: true } });
    pt(f, Rr, "ㄹ", phi + 38, { op: hit(k, 4, 5, 16 / (th + 28), true), color: C.blue, d: 26 });
    // 5. 간격 옮기기
    if (k >= 5) f.seg(Nn, Dd, { stroke: C.orange, w: 2.4, dash: "6 4", opacity: clamp((k - 5) * 6) });
    const dRM = dirDeg(Rr, Mm);
    swing(f, k, 5, 6, { c: Rr, r: ch, from: dRM - 16, to: dRM + 16, color: C.orange, start: { c: Nn, r: ch, deg: dirDeg(Nn, Dd) } });
    pt(f, Mm, "ㅁ", tilt - 38, { op: hit(k, 5, 6, 0.5, true), color: C.orange, d: 26 });
    if (k >= 5.7) f.seg(Rr, Mm, { stroke: C.orange, w: 2.4, dash: "6 4", opacity: clamp((k - 5.7) * 8) });
    // 6. 평행선
    ruleSeg(f, k, 6, 7, polar(Pp, 190, tilt + 180), polar(Pp, 190, tilt), { stroke: C.red, w: 3.4 });
    const w6 = phase(k, 6, 0.7, 1);
    if (k >= 6) f.wedge(Pp, tilt, th, { r: 32, color: C.blue, fillOpacity: 0.3, opacity: w6 });
    // 7. 평행
    if (k >= 7) {
      const q = phase(k, 7, 0, 0.5);
      relNote(f, 420, [["line", "ㅍㅁ"], ["t", "∥ ℓ"]], { color: C.red, opacity: q });
    }
  }
};

// ── 8. 60° · 30° · 90° · 45° 각 만들기 ──
const SPECIAL_COL = { 30: C.blue, 45: C.orange, 60: C.green, 90: C.purple };
const specialAngles = {
  id: "special-angles",
  unit: U_C,
  title: "60°·30°·90°·45° 각 만들기",
  vary: "다른 방향으로",
  morph: true,
  params(seed) { return { rot: pick([0, 10, -8, 16], seed), r: pick([140, 132, 145, 136], seed) }; },
  scenes: [
    { say: "컴퍼스로 60°, 30°, 90°, 45°를 모두 만들어 봐요. 컴퍼스를 한 번만 벌리고, 끝까지 같은 간격으로 써요. 점 ㅇ을 중심으로 큰 호를 그어요. 호가 반직선과 만나는 점이 ㄱ이에요.", line: "한 번 벌린 간격 = [[seg:ㅇㄱ]]", why: "끝까지 이 간격 그대로 써요", ms: 4400 },
    { say: "같은 간격으로 점 ㄱ에 꽂아 호를 그어요. 큰 호와 만나는 점이 ㄴ이에요. ㅇㄱ, ㅇㄴ, ㄱㄴ이 모두 같은 간격이라서 삼각형 ㅇㄱㄴ은 세 변이 같은 정삼각형이에요.", line: "∠ㄱㅇㄴ = 60°", why: "정삼각형은 세 각이 같고 합이 180°라서 하나가 60°예요", ms: 5200 },
    { say: "이번에는 60°를 반으로 나눠요. 같은 간격으로 점 ㄱ에서, 점 ㄴ에서 호를 그으면 두 호가 점 ㄹ에서 만나요. 반직선 ㅇㄹ을 그으면 30°가 돼요.", line: "∠ㄱㅇㄹ = 60°의 반 = 30°", why: "각의 이등분선 작도와 같아서 60°가 똑같이 둘로 나뉘어요", ms: 6400 },
    { say: "다시 점 ㄴ에 꽂아 같은 간격으로 호를 그으면 큰 호와 만나는 점 ㄷ이 생겨요. 삼각형 ㅇㄴㄷ도 정삼각형이라서 ∠ㄴㅇㄷ은 60°예요. 그러면 ∠ㄱㅇㄷ은 120°예요.", line: "∠ㄴㅇㄷ = 60°, ∠ㄱㅇㄷ = 120°", ms: 4200 },
    { say: "60°인 ∠ㄴㅇㄷ을 반으로 나눠요. 같은 간격으로 ㄴ에서, ㄷ에서 호를 그으면 두 호가 점 ㅁ에서 만나요. 반직선 ㅇㅁ은 60° 더하기 30°, 90°예요. 이 반직선이 큰 호와 만나는 점을 ㅈ이라 해요.", line: "∠ㄱㅇㅁ = 60° + 30° = 90°", why: "∠ㄴㅇㄷ(60°)을 반으로 나눈 각이 30°라서", ms: 6400 },
    { say: "마지막으로 90°를 반으로 나눠요. 같은 간격으로 점 ㄱ에서, 점 ㅈ에서 호를 그으면 두 호가 점 ㅂ에서 만나요. 반직선 ㅇㅂ을 그으면 45°가 돼요.", line: "∠ㄱㅇㅂ = 90°의 반 = 45°", why: "각의 이등분선 작도로 90°를 똑같이 둘로 나눴어요", ms: 6000 },
    { say: "컴퍼스 하나, 간격 하나로 30°, 45°, 60°, 90°를 모두 만들었어요. 정삼각형으로 60°를 만들고, 반으로 나누거나 더해서 나머지를 얻었어요.", line: "30° · 45° · 60° · 90°", why: "60°를 반으로 나누면 30°, 60° + 30° = 90°, 90°의 반 = 45°", ms: 4600 }
  ],
  draw(f, k, p) {
    const { rot, r } = p, O = P(190, 330), G = (a) => polar(O, r, rot + a);
    const Kk = G(0), Nn = G(60), Dd = G(120), Zz = G(90);
    const far = (c1, c2) => { const q = circInt(c1, r, c2, r); return dist(O, q[0]) > dist(O, q[1]) ? q[0] : q[1]; };
    const Ll = far(Kk, Nn), Mm = far(Nn, Dd), Bb = far(Kk, Zz);
    mustC(near(angleAt(O, Kk, Nn), 60, 0.05) && near(angleAt(O, Kk, Ll), 30, 0.05) && near(angleAt(O, Kk, Dd), 120, 0.05) && near(angleAt(O, Kk, Mm), 90, 0.05) && near(angleAt(O, Kk, Bb), 45, 0.05) && near(dist(O, Nn), dist(Kk, Nn), 0.01) && near(dist(O, Zz), r, 0.01), "각이 맞아요");
    const rayEnd = { 30: polar(O, r * 1.732 + 28, rot + 30), 45: polar(O, r * 1.414 + 30, rot + 45), 60: polar(O, r * 1.36, rot + 60), 90: polar(O, r * 1.732 + 12, rot + 90) };
    const arcR = { 30: r * 0.5, 45: r * 0.4, 60: r * 0.3, 90: r * 0.22 };
    const s0 = phase(k, 0);
    // 처음 반직선과 큰 호
    f.seg(O, polar(O, r + 120, rot), { stroke: C.ink, w: 3, grow: clamp(s0 * 1.4) });
    pt(f, O, "ㅇ", rot + 225, { op: clamp(s0 * 3), d: 22 });
    swing(f, k, 0.4, 1, { c: O, r, from: rot - 6, to: rot + 128, color: C.soft });
    pt(f, Kk, "ㄱ", rot - 45, { op: hit(k, 0.4, 1, 6 / 134), color: C.ink, d: 26 });
    // 각 하나가 만들어진 장면: [장면, 각, 호 조각들, 자 끝]
    const showRay = (ang, i, t0, t1) => {
      ruleSeg(f, k, t0, t1, O, rayEnd[ang], { stroke: SPECIAL_COL[ang], w: 3.4 });
      const w = k <= t1 ? clamp((k - (t1 - 0.1)) * 10) : 1 - phase(k, i + 1, 0, 0.3);
      f.wedge(O, rot, ang, { r: arcR[ang], color: SPECIAL_COL[ang], fillOpacity: 0.28, opacity: w, w: 2 });
      if (k >= t1 - 0.06) f.arcPath(O, arcR[ang], rot, rot + ang, { stroke: SPECIAL_COL[ang], w: 2.4, draw: clamp((k - t1 + 0.06) * 12), opacity: 0.95 });
      const tp = rayEnd[ang], lp = polar(tp, 26, rot + ang);
      f.label(lp, `${ang}°`, { size: 19, color: SPECIAL_COL[ang], font: "plain", weight: 800, opacity: clamp((k - (t1 - 0.04)) * 10) });
    };
    // 1. 60°
    swing(f, k, 1, 1.7, { c: Kk, r, from: rot + 104, to: rot + 136, color: C.green, start: { c: O, r, deg: rot + 128, fixed: true } });
    pt(f, Nn, "ㄴ", rot + 100, { op: hit(k, 1, 1.7, 0.5, true), color: C.green, d: 26 });
    showRay(60, 1, 1.72, 2);
    // 2. 30°
    swing(f, k, 2, 2.3, { c: Kk, r, from: rot + 44, to: rot + 76, color: C.blue, start: { c: Kk, r, deg: rot + 136, fixed: true } });
    swing(f, k, 2.3, 2.64, { c: Nn, r, from: rot - 18, to: rot + 18, color: C.blue, start: { c: Kk, r, deg: rot + 76, fixed: true } });
    pt(f, Ll, "ㄹ", rot - 30, { op: hit(k, 2.3, 2.64, 0.5, true), color: C.blue, d: 26 });
    showRay(30, 2, 2.68, 3);
    // 3. 120°점
    swing(f, k, 3, 3.9, { c: Nn, r, from: rot + 164, to: rot + 196, color: C.soft, start: { c: Nn, r, deg: rot + 18, fixed: true } });
    pt(f, Dd, "ㄷ", rot + 155, { op: hit(k, 3, 3.9, 0.5, true), d: 26 });
    if (k >= 3.9) { const q = clamp((k - 3.9) * 8); f.seg(O, Dd, { stroke: C.soft, w: 2, dash: "6 4", opacity: q }); f.seg(Nn, Dd, { stroke: C.soft, w: 2, dash: "6 4", opacity: q }); f.seg(O, Nn, { stroke: C.soft, w: 2, dash: "6 4", opacity: q }); }
    // 4. 90°
    const dNM = dirDeg(Nn, Mm), dDM = dirDeg(Dd, Mm);
    swing(f, k, 4, 4.32, { c: Nn, r, from: dNM - 16, to: dNM + 16, color: C.purple, start: { c: Nn, r, deg: rot + 196, fixed: true } });
    swing(f, k, 4.32, 4.64, { c: Dd, r, from: dDM + 16, to: dDM - 16, color: C.purple, start: { c: Nn, r, deg: dNM + 16, fixed: true } });
    pt(f, Mm, "ㅁ", rot + 50, { op: hit(k, 4.32, 4.64, 0.5, true), color: C.purple, d: 26 });
    showRay(90, 4, 4.68, 5);
    pt(f, Zz, "ㅈ", rot + 150, { op: clamp((k - 4.95) * 10), color: C.purple, d: 26 });
    // 5. 45°
    const dKB = dirDeg(Kk, Bb), dZB = dirDeg(Zz, Bb);
    swing(f, k, 5, 5.32, { c: Kk, r, from: dKB - 16, to: dKB + 16, color: C.orange, start: { c: Dd, r, deg: dDM - 16, fixed: true } });
    swing(f, k, 5.32, 5.64, { c: Zz, r, from: dZB + 16, to: dZB - 16, color: C.orange, start: { c: Kk, r, deg: dKB + 16, fixed: true } });
    pt(f, Bb, "ㅂ", rot + 8, { op: hit(k, 5.32, 5.64, 0.5, true), color: C.orange, d: 28 });
    showRay(45, 5, 5.68, 6);
    // 6. 모아 보기
    if (k >= 6) relNote(f, 420, [["t", "30° · 45° · 60° · 90°"]], { color: C.red, opacity: phase(k, 6, 0.3, 1) });
  }
};

const CONSTRUCT = [copySegment, copyAngle, triangleSas, triangleAsa, perpOnLine, perpFromPoint, parallelLine, specialAngles];

export const PROOFS = [pointLinePlane, lineKinds, intersections, regions, angleCount_, trianglesFan, trianglesGrid, rectangles, starCell, ...BASIC2, ...CONSTRUCT].map((pr) => ({ ...pr, draw: (f, k, p) => pr.draw(plainNames(f), k, p) }));
