// 물질 방 3번(압력과 부피)의 셈. 그림 없이 셈만 한다. 온도가 같으면 누르는 힘 × 부피는 늘 같다.
// 물속: 10 m마다 1기압(실제 값에 가깝다). 산: 1 km마다 한 칸(바닷가 10칸) — 5 km까지는 실제와 비슷한 모형 값. 추 하나 = 1기압은 이해를 돕는 모형 값.
import { shuffle } from "../../optics.js?v=22";
const pick = (r, a) => a[Math.floor(r() * a.length)];

/* 게임 1 공기 꾹 누르기: 추 n개 + 바깥 공기 = n + 1기압 */
export const WEIGHTS = [0, 1, 2, 3, 5, 7], MAXW = 7, atm = (n) => n + 1, squeeze = (V0, n) => V0 / atm(n), minWeights = (V0, top) => { for (let n = 0; n <= 20; n++) if (squeeze(V0, n) <= top) return n; return 99; };
export const fix = (v) => Math.round(v * 10) / 10;
export const EXACT = [12, 24, 36, 48, 60].flatMap((V0) => [1, 2, 3, 4, 5].filter((n) => V0 % atm(n) === 0).map((n) => ({ V0, n, goal: V0 / atm(n) }))).filter((q) => q.goal >= 3);
export const UNDER = [24, 36, 48, 60].flatMap((V0) => [5, 7, 8, 9, 10, 11, 14, 15, 16].map((top) => ({ V0, goal: top, n: minWeights(V0, top) }))).filter((q) => q.n >= 2 && q.n <= MAXW);
/** 0 깃발까지(바로 보임) · 1 처음 공기가 다름, 먼저 생각하기 · 2 추를 가장 적게 */
export function squashPuzzle(lv, r, not = -1) { for (;;) { const q = lv === 0 ? { V0: 24, n: pick(r, WEIGHTS.slice(1)) } : pick(r, lv === 1 ? EXACT : UNDER); if (q.n === not) continue; return { lv, V0: q.V0, goal: lv === 0 ? squeeze(24, q.n) : q.goal, answer: { n: q.n } }; } }

/* 게임 2 봉지 들고 산으로 */
export const TOP = 5, press = (h) => 10 - h, bag = (V0, h) => V0 * 10 / press(h);
export const STOPS = [180, 210, 240, 270, 280, 300, 350, 360].flatMap((V0) => [1, 2, 3, 4, 5].filter((h) => (V0 * 10) % press(h) === 0).map((h) => ({ V0, h, goal: bag(V0, h) })));
/** limit mL를 넘으면 터진다. h = 터지지 않는 가장 높은 정거장, 터지는 높이는 정거장에서 0.45 km 넘게 떨어져 있다 */
export const burstAt = (V0, limit) => 10 - 10 * V0 / limit, LIMITS = [180, 210, 240, 270, 300, 320, 350].flatMap((V0) => [250, 300, 350, 380, 400, 420, 450, 500, 550, 600].map((limit) => { const b = burstAt(V0, limit), h = Math.floor(b); return { V0, limit, h, gap: b - h }; })).filter((q) => q.h >= 1 && q.h <= 4 && q.gap >= 0.45 && q.gap <= 0.9);
export function peakPuzzle(lv, r, not = 0) { for (;;) { const q = pick(r, lv < 2 ? STOPS : LIMITS); if (q.h === not || (lv === 0 && q.V0 < 240)) continue; return lv < 2 ? { lv, V0: q.V0, goal: q.goal, answer: { h: q.h } } : { lv, V0: q.V0, limit: q.limit, answer: { h: q.h } }; } }

/* 게임 3 떠오르는 방울: d m에서 1 + d / 10 기압 */
export const deep = (d) => 1 + d / 10, rise = (v, d) => v * deep(d), sink = (V, d) => V / deep(d), at = (v, d, to) => v * deep(d) / deep(to);
export const NAMES = ["가", "나", "다", "라"], AIMS = [20, 30, 40].flatMap((D) => [60, 80, 90, 100, 120, 150, 160, 180, 200].filter((V) => sink(V, D) % 10 === 0 && sink(V, D) >= 10 && sink(V, D) <= 60).map((V) => ({ D, V, v: sink(V, D) })));
const three = (r, a, b, c) => shuffle(r, [a, b, c].map((v) => ({ id: String(v), v })));
export function diveQuiz(lv, n, r) {
  const out = [], used = new Set(); for (let i = 0; out.length < n && i < 9000; i++) {
    const k = out.length; let q, key;
    if (lv === 0) { const d = pick(r, [10, 20, 30]), p = deep(d); if (k % 2) { const V = pick(r, [60, 120, 180]), v = V / p; q = { type: "down", d, V, v, a: String(v), list: three(r, v, V, V * p) }; } else { const v = pick(r, [10, 20, 30, 40]), V = v * p; q = { type: "up", d, v, V, a: String(V), list: three(r, V, v, V + v) }; } key = `${q.type}${d}`; }
    else if (lv === 1) { const same = k === 0, v0 = pick(r, [10, 15, 20]), L = shuffle(r, [10, 20, 30, 40]).map((d) => ({ d, v: same ? v0 : pick(r, [10, 15, 20, 30, 40, 50]) })), S = L.map((x) => rise(x.v, x.d)); if (S.some((a, i1) => S.some((b, j) => i1 < j && Math.abs(a - b) < 10)) || Math.max(...S) > 200) continue; const ord = NAMES.map((_, j) => j).sort((a, b) => S[b] - S[a]); if (!same && L[ord[0]].v === Math.max(...L.map((x) => x.v))) continue; q = { type: "order", same, list: L, end: S, answer: { order: ord } }; key = ord.join() + same; }
    else { const m = pick(r, AIMS); q = { type: "two", ...m, answer: { d: m.D, v: m.v } }; key = `${m.D}${m.v}`; }
    if (used.has(key) && i < 4000) continue; used.add(key); out.push(q);
  } return out;
}

/* 자물쇠: 풍선 둘레의 공기 p칸, 풍선 V mL. 펌프질 한 번에 한 칸씩 빠진다 */
export const LOCKS = [{ p: 10, V: 300, goal: 600, answer: { n: 5 } }, { p: 10, V: 240, goal: 400, answer: { n: 4 } }, { p: 8, V: 300, goal: 600, answer: { n: 4 } }], balloon = (q, n) => q.V * q.p / (q.p - n);
