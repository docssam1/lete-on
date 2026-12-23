// 과학 방탈출 에너지 방 1 「빈방 커튼이 탄 이유」의 빛 계산. 그림 없이 셈만 한다(화면·학습지·검사기가 같이 쓴다).
// 거울은 꼭짓점이 (0,0), 빛은 왼쪽에서 오른쪽으로 온다. 오목·볼록 거울은 포물선이라 나란한 빛이 정확히 한 점으로 모이거나 한 점에서 퍼진 것처럼 나아간다.
export const rng = (seed) => { let s = (seed >>> 0) || 1; return () => ((s = Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5 | 0), ((s ^ (s >>> 14)) >>> 0) / 4294967296); };
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const shuffle = (r, a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/* 거울 셋 */
export const MIRRORS = { flat: "평면거울", concave: "오목 거울", convex: "볼록 거울" };
export const OUTCOMES = { flat: "나란히 되돌아가요", concave: "한 점에 모여요", convex: "넓게 퍼져요" };
export const mirrorX = (kind, f, y) => (kind === "flat" ? 0 : (kind === "concave" ? -1 : 1) * y * y / (4 * f));
/** 나란한 빛 n줄기. 짝수로 두어 한가운데 줄기(과녁이 가리는 자리)는 없다 */
export const rayYs = (n, half) => Array.from({ length: n }, (_, i) => -half + (2 * half) * (i + 0.5) / n);
/** 줄기 하나: 닿는 자리와 되튀는 방향(길이 1) */
export function bounce(kind, f, y) {
  const x = mirrorX(kind, f, y), n = kind === "flat" ? [-1, 0] : (() => { const g = (kind === "concave" ? -1 : 1) * y / (2 * f), l = Math.hypot(1, g); return [-1 / l, g / l]; })();
  const k = 2 * n[0]; return { x, y, dx: 1 - k * n[0], dy: -k * n[1] };
}
/** 되튄 줄기 가운데 과녁(가운데 cx·cy, 반지름 r)을 지나는 수 */
export function hits(kind, f, ys, cx, cy = 0, r = 0.12) {
  return ys.filter((y) => { const b = bounce(kind, f, y), t = (cx - b.x) * b.dx + (cy - b.y) * b.dy; return t > 0 && Math.hypot(b.x + b.dx * t - cx, b.y + b.dy * t - cy) <= r; }).length;
}
/* 온도 모형: 방은 20도, 모인 빛 한 줄기마다 12도씩 오른다(이해를 돕는 모형 값) */
export const ROOM = 20, STEP = 12, heat = (n) => ROOM + STEP * n, need = (goal) => Math.ceil((goal - ROOM) / STEP);
export const LOCKS = [{ id: "choco", name: "초콜릿 자물쇠", goal: 35 }, { id: "wax", name: "밀랍 자물쇠", goal: 63 }, { id: "solder", name: "땜납 자물쇠", goal: 183 }];
export const LEVELS = ["쉬움", "보통", "어려움"];

/* 게임 1 빛 튕기기: 칸마다 놓인 비스듬한 거울을 돌려 빛을 보석까지 보낸다. m = 0 「/」, 1 「\」 */
const D = { R: [1, 0], L: [-1, 0], U: [0, 1], D: [0, -1] };
const TURN = [{ R: "U", U: "R", L: "D", D: "L" }, { R: "D", D: "R", L: "U", U: "L" }];
export function trace(q, set = q.mirrors.map((m) => m.m)) {
  let x = -1, y = q.start, d = "R"; const path = [[x, y]], seen = new Set();
  for (let i = 0; i < 200; i++) {
    x += D[d][0]; y += D[d][1];
    if (x < 0 || y < 0 || x >= q.w || y >= q.h) { path.push([x, y]); return { path, lit: false, end: "out" }; }
    if (q.goal[0] === x && q.goal[1] === y) { path.push([x, y]); return { path, lit: true, end: "goal" }; }
    if (q.crates.some((c) => c[0] === x && c[1] === y)) { path.push([x - D[d][0] * 0.4, y - D[d][1] * 0.4]); return { path, lit: false, end: "crate" }; }
    const k = q.mirrors.findIndex((m) => m.x === x && m.y === y); if (k >= 0) { path.push([x, y]); d = TURN[set[k]][d]; const id = `${k}${d}`; if (seen.has(id)) return { path, lit: false, end: "loop" }; seen.add(id); }
  }
  return { path, lit: false, end: "loop" };
}
export function solveMirrors(q) { const n = q.mirrors.length, out = []; for (let b = 0; b < 1 << n; b++) { const set = q.mirrors.map((_, i) => (b >> i) & 1); if (trace(q, set).lit) out.push(set); } return out; }
const SIZE = [{ w: 5, h: 4, turns: [1, 2], extra: 0, crates: 1 }, { w: 6, h: 5, turns: [2, 3], extra: 1, crates: 2 }, { w: 7, h: 5, turns: [4, 5], extra: 1, crates: 3 }];
export function mirrorPuzzle(lv, r) {
  const S = SIZE[lv];
  for (let tries = 0; tries < 4000; tries++) {
    const turns = int(r, ...S.turns), start = int(r, 0, S.h - 1), used = new Set(), key = (x, y) => `${x},${y}`, mirrors = []; let x = -1, y = start, d = "R", ok = true;
    for (let t = 0; t <= turns && ok; t++) {
      const len = int(r, t ? 1 : 2, 4); for (let i = 0; i < len; i++) { x += D[d][0]; y += D[d][1]; if (x < 0 || y < 0 || x >= S.w || y >= S.h || used.has(key(x, y))) { ok = false; break; } used.add(key(x, y)); }
      if (ok && t < turns) { const m = int(r, 0, 1); mirrors.push({ x, y, m }); d = TURN[m][d]; }
    }
    if (!ok) continue; const q = { w: S.w, h: S.h, start, goal: [x, y], mirrors: mirrors.map((m) => ({ ...m })), crates: [] };
    const free = []; for (let a = 0; a < S.w; a++) for (let b = 0; b < S.h; b++) if (!used.has(key(a, b))) free.push([a, b]);
    const f = shuffle(r, free); for (let i = 0; i < S.extra && f.length; i++) { const [a, b] = f.pop(); q.mirrors.push({ x: a, y: b, m: int(r, 0, 1) }); } for (let i = 0; i < S.crates && f.length; i++) q.crates.push(f.pop());
    q.mirrors = shuffle(r, q.mirrors); const answers = solveMirrors(q); if (!answers.length) continue;
    const from = shuffle(r, Array.from({ length: 1 << q.mirrors.length }, (_, b) => q.mirrors.map((_, i) => (b >> i) & 1))).find((s) => !trace(q, s).lit && Math.min(...answers.map((a) => a.filter((v, i) => v !== s[i]).length)) >= Math.min(turns, lv + 1)); if (!from) continue;
    q.mirrors.forEach((m, i) => { m.m = from[i]; }); q.answer = answers[0]; q.key = `${start}|${q.goal}|${q.mirrors.map((m) => [m.x, m.y, m.m])}`; return q;
  }
  throw new Error("거울 문제를 못 만들었다");
}

/* 게임 2 거울 알아맞히기 */
export const JOBS = [
  { t: "햇빛을 냄비에 모아 요리하는 태양열 조리기", a: "concave", why: "빛을 한 점에 모아야 냄비가 뜨거워져요." },
  { t: "먼 곳에서 온 신호를 한곳에 모으는 접시 안테나", a: "concave", why: "오목한 접시가 신호를 한 점에 모아요." },
  { t: "굽은 길 모퉁이에서 넓게 살피는 거울", a: "convex", why: "볼록 거울은 넓은 곳을 한눈에 보여 줘요." },
  { t: "가게 천장 구석에서 가게 안을 넓게 보는 거울", a: "convex", why: "볼록 거울은 넓은 곳을 작게 담아 보여 줘요." },
  { t: "내 모습을 같은 크기로 보는 세면대 거울", a: "flat", why: "평평한 거울은 크기를 바꾸지 않고 비춰요." },
  { t: "춤추는 내 모습을 똑같이 비추는 연습실 벽 거울", a: "flat", why: "평평한 거울은 크기를 바꾸지 않고 비춰요." },
  { t: "올림픽 성화에 햇빛으로 불을 붙이는 거울", a: "concave", why: "햇빛을 한 점에 모아 아주 뜨겁게 만들어요." }
];
const KINDS = ["flat", "concave", "convex"];
export function shapeQuiz(lv, n, r) {
  if (lv === 2) return shuffle(r, JOBS).slice(0, n).map((j) => ({ type: "job", ...j, f: 2 }));
  const bag = []; while (bag.length < n) bag.push(...shuffle(r, KINDS)); const out = bag.slice(0, n); for (let i = 1; i < n; i++) if (out[i] === out[i - 1]) { const j = out.findIndex((v, k) => k > i && v !== out[i]); if (j > 0) [out[i], out[j]] = [out[j], out[i]]; }
  return out.map((a) => ({ type: lv ? "guess" : "see", a, f: pick(r, [1.6, 2, 2.6]) }));
}

/* 게임 3 한 점에 모으기: 0 과녁 옮기기 · 1 거울을 더 굽히거나 펴기 · 2 거울 조각을 가장 적게 켜기 */
export const FS = [1.5, 2, 2.5, 3, 3.5, 4];
export function focusPuzzle(lv, n, r) {
  const fs = shuffle(r, FS), goals = shuffle(r, [28, 35, 42, 50, 58, 63, 70, 85, 100]);
  return Array.from({ length: n }, (_, i) => {
    const f = fs[i % fs.length];
    if (lv === 0) return { lv, f, at: pick(r, FS.concat(1, 4.5).filter((v) => Math.abs(v - f) >= 1)), rays: 8, goal: 100 };
    if (lv === 1) return { lv, f: pick(r, FS.filter((v) => Math.abs(v - f) >= 1)), at: f, rays: 8, goal: 100 };
    const goal = goals[i]; return { lv, f, at: f, rays: 0, goal, min: need(goal) };
  });
}
