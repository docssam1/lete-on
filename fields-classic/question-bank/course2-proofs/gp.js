// 지오메트리 Plus BASIC — 기본 도형(원장 2026-12-08 「점,선,면의 정의부터 · 점은 위치 · 점이 움직인 것을 선 · 선이 움직인 것을 면 · 그리고 선의 종류」).
// 책 열쇠 gp. 그림 도구는 proof-board.js, 설명은 새로 쓴 것이다.
import { C, P, add, sub, lerp, clamp, phase, polar, dist } from "../proof-board.js";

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

export const PROOFS = [pointLinePlane, lineKinds, intersections, regions, angleCount_, trianglesFan, trianglesGrid, rectangles, starCell];
