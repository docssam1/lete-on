// 에너지 방 7번(부력)의 셈. 그림 없이 셈만 한다.
// 떠받치는 힘 = 밀어낸 물의 무게, 물 1 mL = 1 g. 물건의 부피는 200 g마다 어림한 값이다(쇠 7.9 · 돌 2.7 · 유리 2.5 · 찰흙 1.8 · 지우개 1.3 · 망고 1.05배쯤 무겁다).
import { shuffle } from "../../optics.js?v=31";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const SLICES = 6, reading = (W, per, n) => W - per * n, wet = (o) => o.W - o.V;
/* 게임 1 밀어낸 물: 0 보면서 담그기 · 1 때맞춰 멈추기(눈금 가림) · 2 블록과 깊이를 함께 고르기 */
export const WS = [240, 260, 280, 300, 320, 340, 360, 380, 400], PERS = [20, 30, 40];
export function dunkPuzzle(lv, r, not = 0) {
  for (;;) {
    const n = int(r, 1, SLICES), per = pick(r, PERS), W = pick(r, WS); if (n === not || W <= per * SLICES + 20) continue; if (lv < 2) return { lv, W, per, ask: lv ? "g" : pick(r, ["g", "c"]), g: reading(W, per, n), c: per * n, answer: { n } };
    const Q = shuffle(r, PERS), ws = shuffle(r, WS.filter((w) => w >= 280)).slice(0, 3), list = ws.map((w, i) => ({ id: ["red", "blue", "yel"][i], W: w, per: Q[i] })), a = pick(r, list); return { lv, list, g: a.W - a.per * n, c: a.per * n, answer: { b: a.id, n } };
  }
}
/* 게임 2 물속 양팔 저울. 모두 200 g */
export const HEAVY = 200, THINGS = { iron: { name: "쇠추", V: 25 }, stone: { name: "돌멩이", V: 75 }, glass: { name: "유리구슬", V: 80 }, clay: { name: "찰흙 공", V: 110 }, snake: { name: "찰흙 뱀", V: 110 }, eraser: { name: "지우개", V: 150 }, mango: { name: "망고", V: 190 } };
export const down = (a, b) => { const d = wet(a) - wet(b); return d > 0 ? "l" : d < 0 ? "r" : "same"; }, of = (k) => ({ id: k, W: HEAVY, ...THINGS[k] });
const SIX = ["iron", "stone", "glass", "clay", "eraser", "mango"], far = (a, b) => Math.abs(THINGS[a].V - THINGS[b].V) >= 25;
export function scaleQuiz(lv, n, r) {
  const out = [], used = new Set();
  if (lv === 0) { const same = int(r, 1, n - 1); while (out.length < n) { const s = out.length === same, [a, b] = s ? shuffle(r, ["clay", "snake"]) : shuffle(r, SIX), k = [a, b].sort().join(); if ((!s && !far(a, b)) || used.has(k)) continue; used.add(k); out.push({ type: "one", l: of(a), r: of(b), a: down(of(a), of(b)) }); } return out; }
  if (lv === 1) { const refs = shuffle(r, ["stone", "clay", "eraser"]); while (out.length < n) { if (out.length % 2 === 0) { const ref = refs[(out.length / 2) % 3], list = shuffle(r, SIX.filter((k) => k !== ref)); out.push({ type: "all", ref, list, a: list.filter((k) => THINGS[k].V > THINGS[ref].V) }); continue; } const list = shuffle(r, SIX).slice(0, 4), k = [...list].sort().join(); if (used.has(k) || (list.includes("stone") && list.includes("glass"))) continue; used.add(k); out.push({ type: "order", list, answer: { order: [0, 1, 2, 3].sort((a, b) => THINGS[list[a]].V - THINGS[list[b]].V) } }); } return out; }
  while (out.length < n) { const q = out.length % 2 ? matePuzzle(r) : flipPuzzle(r, out.length === 2), k = JSON.stringify([q.l, q.a]); if (used.has(k)) continue; used.add(k); out.push(q); } return out;
}
/** 무게가 다른 두 블록: 물 밖에서는 왼쪽이 무겁다. 물속에서는? */
export function flipPuzzle(r, keep = false) { for (;;) { const W1 = int(r, 16, 30) * 10, W2 = W1 - int(r, 2, 6) * 10, V1 = int(r, 6, 15) * 10, V2 = int(r, 3, 12) * 10, l = { W: W1, V: V1 }, q = { W: W2, V: V2 }; if (W2 < 100 || V1 > W1 - 20 || V2 > W2 - 20 || Math.abs(V1 - V2) < 10 || Math.abs(wet(l) - wet(q)) < 20) continue; const a = down(l, q); if ((a === "l") !== keep) continue; return { type: "flip", l, r: q, a }; } }
/** 물속에서 수평이 되는 짝 하나 */
export function matePuzzle(r) { for (;;) { const l = { W: int(r, 16, 30) * 10, V: int(r, 5, 14) * 10 }, w = wet(l), s = pick(r, [-1, 1]) * int(r, 2, 5) * 10, good = { W: l.W + s, V: l.V + s }, t = pick(r, [-1, 1]) * int(r, 2, 4) * 10, sameW = { W: l.W, V: l.V + t }, sameV = { W: l.W + (r() < 0.5 ? 1 : -1) * int(r, 2, 4) * 10, V: l.V }, all = [good, sameW, sameV]; if (w < 40 || all.some((o) => o.V < 30 || o.V > 190 || o.W < 100 || wet(o) < 20) || sameW.V === good.V || sameV.W === good.W) continue; const list = shuffle(r, all.map((o, i) => ({ ...o, id: ["good", "w", "v"][i] }))).map((o, i) => ({ ...o, key: ["가", "나", "다"][i] })); return { type: "mate", l, list, a: list.find((o) => o.id === "good").key }; } }
/* 게임 3 쇠배 띄우기. S = 배 무게, V = 배가 밀어낼 수 있는 물 */
export const LOADS = [50, 100, 150, 200, 250, 300], sum = (a) => a.reduce((x, y) => x + y, 0), floats = (S, V, load) => S + sum(load) < V;
export const subsets = (a) => Array.from({ length: 1 << a.length }, (_, m) => a.filter((_, i) => m >> i & 1));
export const SHIPS = [{ id: "s", name: "작은 배", S: 100, V: 400 }, { id: "m", name: "중간 배", S: 150, V: 600 }, { id: "l", name: "큰 배", S: 200, V: 800 }, { id: "x", name: "아주 큰 배", S: 250, V: 1000 }];
export function hullPuzzle(lv, r) {
  for (;;) {
    if (lv === 0) { const S = 200, V = 1000, list = shuffle(r, LOADS).slice(0, 4), T = int(r, 5, 9) * 100, ok = subsets(list).filter((s) => S + sum(s) === T); if (S + sum(list) >= V || ok.length !== 1 || ok[0].length < 2 || ok[0].length > 3) continue; return { lv, S, V, list, goal: T, answer: { on: ok[0] } }; }
    if (lv === 1) { const S = pick(r, [150, 200, 250]), V = pick(r, [720, 780, 820, 880, 920]), list = shuffle(r, LOADS).slice(0, 5), can = subsets(list).filter((s) => floats(S, V, s)).sort((a, b) => sum(b) - sum(a)); if (sum(can[0]) === sum(can[1]) || can[0].length < 2 || can[0].length > 4) continue; return { lv, S, V, list, answer: { on: can[0] } }; }
    const k = int(r, 2, 3), load = shuffle(r, LOADS).slice(0, k), C = sum(load), fit = SHIPS.filter((s) => floats(s.S, s.V, load)); if (!fit.length || SHIPS.some((s) => s.S + C === s.V) || C < 200) continue; return { lv, load, C, answer: { ship: fit[0].id } };
  }
}
/* 자물쇠: 넓힌 칸 수만큼 밀어낼 수 있는 물이 는다 */
export const LOCKS = [{ W: 300, V0: 40, up: 50, key: 0 }, { W: 450, V0: 60, up: 60, key: 0 }, { W: 450, V0: 60, up: 60, key: 100 }], KMAX = 10, room = (q, k) => q.V0 + q.up * k, minWide = (q) => { let k = 0; while (room(q, k) <= q.W + q.key) k++; return k; };
