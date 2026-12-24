// 과학 방탈출 에너지 방의 빛 계산: 1번 미션 거울(튕김) · 2번 미션 렌즈와 물(꺾임). 그림 없이 셈만 한다(화면·학습지·검사기가 같이 쓴다).
// 거울은 꼭짓점이 (0,0), 빛은 왼쪽에서 오른쪽으로 온다. 오목·볼록 거울은 포물선이라 나란한 빛이 정확히 한 점으로 모이거나 한 점에서 퍼진 것처럼 나아간다.
export const rng = (seed) => { let s = (seed >>> 0) || 1; return () => ((s = Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5 | 0), ((s ^ (s >>> 14)) >>> 0) / 4294967296); };
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const shuffle = (r, a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/* 거울 셋 */
export const MIRRORS = { flat: "평면거울", concave: "오목 거울", convex: "볼록 거울" };
export const OUTCOMES = { flat: "나란히 되돌아가요", concave: "한 점에 모여요", convex: "넓게 퍼져요" };
/* 렌즈 셋(이름 앞에 l-). 얇은 렌즈로 셈한다: 볼록은 나란한 빛이 뒤쪽 초점 (f,0)에 모이고, 오목은 앞쪽 (-f,0)에서 퍼진 것처럼 나아간다 */
export const LENSES = { "l-flat": "평평한 유리", "l-convex": "볼록 렌즈", "l-concave": "오목 렌즈" };
export const PASSES = { "l-flat": "나란히 지나가요", "l-convex": "한 점에 모여요", "l-concave": "넓게 퍼져요" };
const isLens = (kind) => kind.startsWith("l-");
export const mirrorX = (kind, f, y) => (kind === "flat" || isLens(kind) ? 0 : (kind === "concave" ? -1 : 1) * y * y / (4 * f));
/** 나란한 빛 n줄기. 짝수로 두어 한가운데 줄기(과녁이 가리는 자리)는 없다 */
export const rayYs = (n, half) => Array.from({ length: n }, (_, i) => -half + (2 * half) * (i + 0.5) / n);
/** 줄기 하나: 닿는 자리와 되튀는 방향(길이 1) */
export function bounce(kind, f, y) {
  if (isLens(kind)) { const d = kind === "l-flat" ? [1, 0] : kind === "l-convex" ? [f, -y] : [f, y], l = Math.hypot(...d); return { x: 0, y, dx: d[0] / l, dy: d[1] / l }; }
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
export const LEVELS = ["EASY", "NORMAL", "HARD"];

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
export const LENS_JOBS = [
  { t: "작은 글씨를 크게 보여 주는 돋보기", a: "l-convex", why: "가운데가 두꺼운 볼록 렌즈로 보면 가까운 것이 크게 보여요." },
  { t: "캠핑장에서 햇빛을 모아 종이를 태우는 렌즈", a: "l-convex", why: "볼록 렌즈가 햇빛을 한 점에 모아 뜨겁게 만들어요." },
  { t: "사진기 안에서 풍경의 빛을 한곳에 모으는 렌즈", a: "l-convex", why: "볼록 렌즈가 빛을 모아 상을 맺어요." },
  { t: "멀리 있는 것이 흐리게 보이는 친구의 안경", a: "l-concave", why: "오목 렌즈가 빛을 조금 퍼뜨려서 멀리 있는 것도 또렷하게 보여요." },
  { t: "현관문에서 바깥을 넓게 보는 작은 구멍의 앞쪽 렌즈", a: "l-concave", why: "오목 렌즈로 보면 넓은 곳이 작게 담겨 보여요." },
  { t: "밖이 그대로 보이는 교실 창문", a: "l-flat", why: "평평한 유리는 빛을 나란히 지나가게 해요." },
  { t: "그림을 먼지에서 지켜 주는 액자 유리", a: "l-flat", why: "평평한 유리는 그림을 그대로 보여 줘요." }
];
/** 미션마다 쓰는 도구 한 벌. dir = 빛이 모이는 쪽(거울은 되돌아와서 -1, 렌즈는 지나가서 1), half = 빛 다발의 반높이, r = 과녁 반지름 */
export const SETS = {
  mirror: { id: "mirror", dir: -1, half: 1.9, r: 0.12, main: "concave", kinds: ["flat", "concave", "convex"], names: MIRRORS, outs: OUTCOMES, jobs: JOBS },
  lens: { id: "lens", dir: 1, half: 1.5, r: 0.06, main: "l-convex", kinds: ["l-flat", "l-convex", "l-concave"], names: LENSES, outs: PASSES, jobs: LENS_JOBS }
};
SETS.gravity = { ...SETS.mirror, id: "gravity" }; SETS.fall = { ...SETS.mirror, id: "fall" }; SETS.heat = { ...SETS.mirror, id: "heat" }; SETS.sight = { ...SETS.mirror, id: "sight" };   // 3번 · 4번 미션은 빛 대신 gravity.js · fall.js 로 셈한다(실험대 자리만 같이 쓴다)
export function shapeQuiz(lv, n, r, S = SETS.mirror) {
  const KINDS = S.kinds, JOBS = S.jobs; if (lv === 2) return shuffle(r, JOBS).slice(0, n).map((j) => ({ type: "job", ...j, f: 2 }));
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

/* 게임 「물속으로 꺾기」: 옆에서 본 물통. 바닥이 y = 0, 손전등은 높이 LAMP, 물 깊이 d. 빛은 물 표면에서 꺾인다(물의 굴절률 1.33) */
export const WATER = 1.33, LAMP = 3.4, TANK = 8, DEPTHS = [0.4, 0.9, 1.4, 1.9, 2.4], SPOTS = Array.from({ length: 9 }, (_, i) => i * 0.5);
const rad = (a) => a * Math.PI / 180;
/** 빛이 물에 들어가는 자리(x0)와 바닥에 닿는 자리(x). dry = 꺾이지 않았다면 닿았을 자리 */
export function dive({ a, d, lamp }) { const t = Math.tan(rad(a)), u = Math.tan(Math.asin(Math.sin(rad(a)) / WATER)), x0 = lamp + (LAMP - d) * t; return { x0, x: x0 + d * u, dry: lamp + LAMP * t }; }
/** v = 지금 고른 칸(0·1은 손전등 자리, 2는 물 깊이) */
export const diveAt = (q, v) => dive(q.ctl === "lamp" ? { a: q.a, d: q.d, lamp: SPOTS[v] } : { a: q.a, d: DEPTHS[v], lamp: q.lamp });
export const diveHit = (q, v) => Math.abs(diveAt(q, v).x - q.gem) < 0.12;
export function bendPuzzle(lv, r) {
  for (let i = 0; i < 500; i++) {
    const ctl = lv === 2 ? "water" : "lamp", q = ctl === "lamp" ? { lv, ctl, a: pick(r, [30, 40, 50]), d: pick(r, [1.4, 1.9, 2.4]) } : { lv, ctl, a: pick(r, [57, 60]), lamp: pick(r, [0.5, 1, 1.5]) }, n = ctl === "lamp" ? SPOTS.length : DEPTHS.length;
    q.answer = int(r, 0, n - 1); q.gem = diveAt(q, q.answer).x; if (q.gem < 1.2 || q.gem > TANK - 0.6) continue;
    const from = shuffle(r, Array.from({ length: n }, (_, k) => k)).find((k) => Math.abs(k - q.answer) >= 2 && diveAt(q, k).x < TANK - 0.2); if (from === undefined) continue; q.start = from; return q;
  }
  throw new Error("물통 문제를 못 만들었다");
}
