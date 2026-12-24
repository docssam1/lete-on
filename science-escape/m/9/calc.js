// 에너지 방 9번(떨림과 소리)의 셈. 그림 없이 셈만 한다.
// 1초에 떨리는 수 = 1초에 가는 거리 ÷ 간격. 빗은 「1 cm에 든 빗살 × 1초에 긁는 cm」, 도로는 「1초에 가는 cm ÷ 홈 사이 cm」, 줄은 길이가 절반이면 두 배.
import { shuffle } from "../../optics.js?v=27";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1)), up = (a) => [...a].sort((x, y) => x - y);
/* 게임 1 빗 긁기: 0 진짜로 긁기 · 1 알맞은 빠르기에서 멈추기 · 2 빗과 빠르기 고르기(가장 천천히) */
export const DENS = [4, 5, 6, 8, 10], CM = 6, SPEEDS = [10, 20, 30, 40, 50, 60], hits = (d, v) => d * v;
export const ZONES = { lo: { name: "낮은 소리", a: 35, b: 85, f: 55, text: "35~85번" }, mid: { name: "중간 소리", a: 100, b: 195, f: 140, text: "100~195번" }, hi: { name: "높은 소리", a: 220, b: 5000, f: 300, text: "220번 넘게" } };
export const inZone = (z, f) => (f < ZONES[z].a ? -1 : f > ZONES[z].b ? 1 : 0);
export function combPuzzle(lv, r) {
  if (lv === 0) { const d = pick(r, [10, 10, 5]), zone = pick(r, d === 5 ? ["lo", "mid"] : ["lo", "mid", "hi"]); return { lv, d, zone, answer: { f: ZONES[zone].f } }; }
  if (lv === 1) { const d = pick(r, DENS), v = pick(r, [20, 30, 40, 50]); return { lv, d, v, N: hits(d, v), answer: { v } }; }
  for (;;) { const list = shuffle(r, DENS).slice(0, 3), N = hits(pick(r, list), pick(r, SPEEDS)), ok = list.flatMap((d) => SPEEDS.filter((v) => hits(d, v) === N).map((v) => ({ d, v }))).sort((a, b) => a.v - b.v); if (ok.length < 2) continue; return { lv, list, N, answer: { d: ok[0].d, v: ok[0].v } }; }
}
/* 게임 2 노래하는 도로: 모형 자동차는 1초에 12 m(느린 차는 6 m) */
export const GO = 12, SPACES = [6, 5, 4, 3, 2], TINT = { 6: "purple", 5: "blue", 4: "mint", 3: "orange", 2: "pink" }, shakes = (s, v = GO) => v * 100 / s, secs = (len, v = GO) => len / v;
export function groovePuzzle(lv, r, i = 0) {
  for (;;) {
    const type = lv < 2 ? "plain" : i % 2 ? "slow" : "long", v = type === "slow" ? 6 : GO, k = lv === 1 ? 4 : 3, use = up(shuffle(r, SPACES).slice(0, k)).reverse();
    const tray = type === "long" ? use.flatMap((s) => [{ s, len: 6 }, { s, len: 12 }]) : use.map((s) => ({ s, len: 12 })); tray.forEach((t, j) => { t.id = j; });
    const seq = Array.from({ length: 4 }, () => int(r, 0, tray.length - 1)), T = seq.map((j) => tray[j]); if (seq.some((j, a) => a && j === seq[a - 1]) || new Set(T.map((t) => t.s)).size < Math.min(3, k) || (type === "long" && new Set(T.map((t) => t.len)).size < 2)) continue;
    return { lv, type, v, tray, song: T.map((t) => ({ f: shakes(t.s, v), t: type === "long" ? secs(t.len, v) : null })), answer: { seq } };
  }
}
/* 게임 3 높을까 낮을까. v가 바뀌면 떨림이 어떻게 되는지: dir 1 = v가 클수록 높다. f는 화면과 소리에 쓰는 모형 값 */
export const KIND = {
  len: { vals: [20, 30, 40, 50, 60], dir: -1, f: (v) => 12000 / v, text: (v) => `${v} cm 줄`, act: "튕기기", why: "줄이 짧을수록 빨리 떨려요" },
  load: { vals: [1, 2, 3, 4], dir: 1, f: (v) => Math.round(200 * Math.sqrt(v)), text: (v) => `추 ${v}개`, act: "튕기기", why: "추가 많아 팽팽한 줄이 빨리 떨려요" },
  thick: { vals: [1, 2, 3], dir: -1, f: (v) => 480 / v, text: (v) => ["", "가는 줄", "중간 줄", "굵은 줄"][v], act: "튕기기", why: "줄이 가늘수록 빨리 떨려요" },
  glass: { vals: [1, 2, 3, 4, 5], dir: -1, f: (v) => 620 - 90 * v, text: (v) => `물 ${v}칸`, act: "두드리기", why: "두드리는 컵은 물이 적을수록 높은 소리예요" },
  bottle: { vals: [1, 2, 3, 4, 5], dir: 1, f: (v) => 120 + 80 * v, text: (v) => `물 ${v}칸`, act: "불기", why: "부는 병은 물이 많아 빈 곳이 짧을수록 높은 소리예요" },
  straw: { vals: [6, 8, 10, 12, 15], dir: -1, f: (v) => 3600 / v, text: (v) => `${v} cm`, act: "불기", why: "빨대 피리는 짧을수록 높은 소리예요" }
};
export const fOf = (k, v) => KIND[k].f(v), higher = (k, a, b) => (a === b ? "same" : (a > b) === (KIND[k].dir > 0) ? "l" : "r");
export function pitchQuiz(lv, n, r) {
  const out = [], used = new Set(), put = (k, q) => { if (used.has(k)) return; used.add(k); out.push(q); };
  if (lv === 0) { const ks = shuffle(r, Object.keys(KIND)), loud = int(r, 1, n - 1); for (let g = 0; out.length < n && g < 900; g++) { if (out.length === loud) { const k = pick(r, ["len", "glass"]), v = pick(r, KIND[k].vals); put("loud", { type: "one", k, a: v, b: v, loud: pick(r, ["l", "r"]), right: "same" }); continue; } const k = ks[out.length % 6], [a, b] = shuffle(r, KIND[k].vals); put(k + a + b, { type: "one", k, a, b, right: higher(k, a, b) }); } return out; }
  if (lv === 1) { const ks = shuffle(r, ["len", "glass", "bottle", "straw"]); for (let g = 0; out.length < n && g < 900; g++) { if (out.length % 2 === 0) { const k = ks[(out.length / 2) % 4], list = shuffle(r, KIND[k].vals).slice(0, 4), order = [0, 1, 2, 3].sort((a, b) => fOf(k, list[a]) - fOf(k, list[b])); if (order.join() === "0,1,2,3") continue; put(k, { type: "order", k, list, answer: { order } }); continue; } const ref = int(r, 4, 7), ns = shuffle(r, [2, 3, 4, 5, 6, 7, 8, 9, 10].filter((x) => x !== ref)).slice(0, 5), list = shuffle(r, [...ns.map((x) => ({ n: x, amp: pick(r, [0.45, 1]) })), { n: ref, amp: 1 }]).map((x, i) => ({ ...x, id: String(i) })), right = list.filter((x) => x.n > ref).map((x) => x.id); if (right.length < 2 || right.length > 4) continue; put(`w${ref}${ns}`, { type: "all", ref, list, right }); } return out; }
  for (let g = 0; out.length < n && g < 900; g++) { const t = out.length % 3; if (t === 0) { const q = matchPuzzle(r); put(`m${q.f0}${q.right}`, q); } else if (t === 1) { const list = shuffle(r, [1, 2, 3, 4, 5]).slice(0, 3); put(`d${up(list)}`, { type: "duo", list, right: [`hit${list.indexOf(Math.min(...list))}`, `blow${list.indexOf(Math.max(...list))}`] }); } else { const q = twistPuzzle(r); put(`t${JSON.stringify(q.list)}`, q); } } return out;
}
/** 60 cm 줄이 1초에 f0번. 목표만큼 떨리는 줄은? */
export function matchPuzzle(r) { const f0 = pick(r, [100, 200]), L = pick(r, [40, 30, 20, 15]), F = 60 * f0 / L, list = up(shuffle(r, [50, 40, 30, 20, 15, 10].filter((x) => x !== L)).slice(0, 2).concat(L)).reverse(); return { type: "match", f0, F, list, right: String(L) }; }
/** 길이 · 추 · 굵기가 섞인 줄 넷. 모든 점에서 앞서는 줄 하나 */
export function twistPuzzle(r) { const want = pick(r, ["높은", "낮은"]), hi = want === "높은", best = hi ? { L: 30, w: 3, r: 1 } : { L: 60, w: 1, r: 3 }, flip = { L: hi ? 60 : 30, w: hi ? 1 : 3, r: hi ? 3 : 1 }, mk = (ks) => ({ ...best, ...Object.fromEntries(ks.map((k) => [k, flip[k]])) }), all = shuffle(r, [["L"], ["w"], ["r"], ["L", "w"], ["L", "r"], ["w", "r"]]).slice(0, 3).map(mk), list = shuffle(r, [best, ...all]); return { type: "twist", want, list, right: String(list.indexOf(best)) }; }
/* 자물쇠: 줄을 짧게 눌러 떨림을 맞춘다. 굵은 줄 60 cm = 100번, 가는 줄 60 cm = 200번 */
export const LENS = [60, 50, 40, 30, 24, 20, 15, 12], STR = { fat: 4800, thick: 6000, thin: 12000 }, pluck = (L, s = "thick") => STR[s] / L;
export const LOCKS = [{ goal: 200, ask: "200번" }, { goal: 300, ask: "300번" }, { goal: 300, ask: "0.1초에 30번", two: true }];
export const lockAnswer = (q) => (q.two ? ["thin", "thick"] : ["thick"]).flatMap((s) => LENS.filter((L) => pluck(L, s) === q.goal).map((L) => ({ s, L }))).sort((a, b) => b.L - a.L)[0];
