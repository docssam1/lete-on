// 지오메트리 Plus BASIC — 기본 도형(원장 2026-12-08 「점,선,면의 정의부터 · 점은 위치 · 점이 움직인 것을 선 · 선이 움직인 것을 면 · 그리고 선의 종류」).
// 책 열쇠 gp. 그림 도구는 proof-board.js, 설명은 새로 쓴 것이다.
import { C, P, add, lerp, clamp, phase } from "../proof-board.js";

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

export const PROOFS = [pointLinePlane, lineKinds, intersections];
