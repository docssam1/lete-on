// 물질 방 7번(얼음 알갱이)의 셈. 그림 없이 셈만 한다.
// 어는 시간과 알갱이 크기는 모두 이해를 돕는 모형 값이다(빨리 얼수록 작다 · 50 μm보다 작으면 혀가 거의 못 느낀다는 방향만 실제와 같다). 1 μm = 1 mm를 1000으로 나눈 하나.
import { shuffle } from "../../optics.js?v=34";
const pick = (r, a) => a[Math.floor(r() * a.length)];
/** per = 1 cm(딸기는 한 겹)를 얼리는 데 걸리는 분, coin = 쓰는 값, t = 영하 몇 도 */
export const COLD = {
  freezer: { name: "냉동실", t: 18, per: 40, coin: 1 },
  blast: { name: "급속 냉동고", t: 40, per: 10, coin: 3 },
  nitro: { name: "액체 질소", t: 196, per: 1, coin: 9 }
};
export const KINDS = ["freezer", "blast", "nitro"], THICK = [1, 2, 3], GROW = 4, FEEL = 50, minutes = (k, cm) => COLD[k].per * cm, size = (k, cm) => GROW * minutes(k, cm), smooth = (s) => s < FEEL;
export const ALL = KINDS.flatMap((k) => THICK.map((cm) => ({ k, cm, s: size(k, cm) })));

/* 게임 1 빨리 얼리기: 0 바로 보며 목표 창과 같게 · 1 먼저 셈하고 얼리기 · 2 크기를 지키면서 가장 싸게, 그 가운데 가장 두껍게 */
export const LIMITS = [10, 14, 50, 100, 150, 200, 350, 500], cheap = (limit) => { for (const k of KINDS) { const ok = THICK.filter((cm) => size(k, cm) < limit); if (ok.length) return { k, cm: ok[ok.length - 1] }; } return null; };
export function quickPuzzle(lv, r, not = "") { for (;;) { if (lv < 2) { const { k, cm, s } = pick(r, ALL), a = { k, cm }; if (JSON.stringify(a) === not || (lv === 0 && k === "freezer" && cm === 2)) continue; return { lv, goal: s, answer: a }; } const limit = pick(r, LIMITS), a = cheap(limit); if (JSON.stringify(a) === not) continue; return { lv, goal: limit, answer: a }; } }

/* 게임 2 부지런히 젓기: 저으면 반, 쉬는 동안(다음 번 젓기 전) grow만큼 다시 자란다 */
export const after = (s, n, grow = 0) => { let v = s; for (let i = 0; i < n; i++) { if (i) v += grow; v /= 2; } return v; }, need = (s, grow = 0) => { for (let n = 0; n <= 12; n++) if (smooth(after(s, n, grow))) return n; return 99; };
export const path = (s, grow, n) => Array.from({ length: n + 1 }, (_, i) => after(s, i, grow));
export const STARTS = [80, 120, 160, 200, 240, 320, 400, 480, 640], whole = (s, g, n) => path(s, g, n).every((v) => Number.isInteger(v));
export const REST = [80, 100, 120, 160, 180, 200, 240, 260, 280, 320, 360, 400, 480, 560, 640].flatMap((s) => [10, 20, 30, 40].map((g) => ({ s, g, n: need(s, g) }))).filter((q) => q.n >= 2 && q.n <= 5 && whole(q.s, q.g, q.n) && q.n > need(q.s, 0));
export function stirPuzzle(lv, r, not = 0) { for (;;) { const q = lv < 2 ? { s: pick(r, STARTS), g: 0 } : pick(r, REST), n = need(q.s, q.g); if (n === not || (lv === 1 && n < 2)) continue; return { lv, s: q.s, grow: q.g, answer: { n } }; } }

/* 게임 3 딸기 녹이기: 겹 = 딸기를 몇 겹으로 쌓아 얼렸는지. 크기 셈은 같다 */
export const TEAR = (s) => (s < FEEL ? 0 : s < 150 ? 1 : 2), STATE = ["탱탱해요", "조금 물러요", "흐물흐물해요"], wayName = (w) => `${COLD[w.k].name} ${w.cm}겹`;
export const WAYS = [["freezer", 1], ["freezer", 2], ["freezer", 3], ["blast", 1], ["blast", 2], ["blast", 3], ["blast", 5], ["blast", 6], ["nitro", 1], ["nitro", 3], ["nitro", 6]].map(([k, cm]) => ({ k, cm, s: size(k, cm) }));
export function thawQuiz(lv, n, r) {
  if (lv === 0) { const H = shuffle(r, KINDS), A = shuffle(r, ["freezer", "nitro"]); return Array.from({ length: n }, (_, i) => (i % 2 ? { type: "after", k: A[(i >> 1) % 2], a: A[(i >> 1) % 2] === "freezer" ? "soft" : "firm" } : { type: "how", k: H[(i >> 1) % 3], a: H[(i >> 1) % 3] })); }
  if (lv === 1) { const seen = new Set(), out = []; while (out.length < n) { const L = shuffle(r, ALL).slice(0, 3), key = L.map((x) => x.s).sort((a, b) => a - b).join(); if (seen.has(key) || new Set(L.map((x) => x.k)).size < 2) continue; seen.add(key); const ways = shuffle(r, [0, 1, 2]); out.push({ type: "pair", list: L, ways, answer: { pairs: L.map((_, i) => [i, ways.indexOf(i)]) } }); } return out; }
  const seen = new Set(), out = []; while (out.length < n) { const slow = pick(r, WAYS.filter((w) => w.k === "freezer" && w.cm < 3)), fast = pick(r, WAYS.filter((w) => w.k === "blast" && w.s > slow.s)); if (!fast) continue; const rest = shuffle(r, WAYS.filter((w) => w !== slow && w !== fast)).slice(0, 2), list = shuffle(r, [slow, fast, ...rest]), key = list.map((x) => x.s).sort((a, b) => a - b).join(); if (seen.has(key) || new Set(list.map((x) => x.s)).size < 4) continue; seen.add(key); out.push({ type: "order", list, answer: { order: list.map((_, i) => i).sort((a, b) => list[a].s - list[b].s) } }); } return out;
}
/** 자물쇠: 급속 냉동고에서 얼린 아이스크림. 0 보면서 젓기 · 1 가려 놓고 젓기 · 2 쉬는 동안 다시 자란다 */
export const LOCKS = [{ lv: 0, s: 120, grow: 0 }, { lv: 1, s: 200, grow: 0 }, { lv: 2, s: 360, grow: 20 }].map((q) => ({ ...q, answer: { n: need(q.s, q.grow) } }));
