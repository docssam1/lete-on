// 지구와 생명 방 7번(산을 넘는 바람)의 셈. 그림 없이 셈만 한다.
// 모형 값: 맑은 공기는 1 km에 10도(실제 9.8도), 구름 속에서는 1 km에 5도(실제 4~7도) 식고, 내려올 때는 1 km에 10도 데워진다. 구름의 물은 모두 비로 떨어진다고 본다.
// 물 그릇(공기가 담을 수 있는 물)은 실제로 1 m³에 담기는 수증기의 g 수와 비슷하게 맞춘 모형 값이다(20도 17 g → 16칸, 10도 9 g → 8칸, 0도 5 g → 4칸, 30도 30 g → 32칸). 10도 올라가면 2배.
import { shuffle } from "../../optics.js?v=24";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const DRY = 10, WET = 5, HS = [2, 3, 4, 5], CS = [1, 2, 3, 4, 5];
/** T0도 공기가 h km까지 올라갔을 때(구름은 C km부터) · 산 너머로 내려왔을 때 */
export const topT = (T0, C, h) => T0 - DRY * Math.min(C, h) - WET * Math.max(0, h - C), endT = (T0, C, H) => topT(T0, C, H) + DRY * H, inCloud = (C, H) => Math.max(0, H - C);
export const deg = (t) => (t < 0 ? `영하 ${-t}도` : `${t}도`);
/* ── 1 산 넘기: 0 보면서 하나 맞추기 · 1 먼저 생각하고 바람 보내기 · 2 꼭대기와 도착한 곳을 함께 ── */
export function hillPuzzle(lv, r, not = "") {
  for (;;) {
    const H = pick(r, HS), C = int(r, 1, 4), T0 = lv === 0 ? pick(r, [15, 20]) : lv === 1 ? int(r, 12, 24) : pick(r, [15, 18, 20, 22, 24, 25]); if (C >= H || topT(T0, C, H) < -15) continue;
    const ask = lv === 2 ? "HC" : r() < 0.5 ? "H" : "C"; if (ask === "C" && H < 3) continue; const answer = ask === "H" ? { H } : ask === "C" ? { C } : { H, C }; if (JSON.stringify(answer) === not) continue;
    return { lv, ask, T0, H, C, goal: endT(T0, C, H), top: lv === 2 ? topT(T0, C, H) : null, answer };
  }
}
/* ── 2 비로 버린 물 ── */
export const CAP = { "-10": 2, "-5": 3, 0: 4, 5: 6, 10: 8, 15: 12, 20: 16, 25: 24, 30: 32 }, TEMPS = [-10, -5, 0, 5, 10, 15, 20, 25, 30], cap = (t) => CAP[t];
/** 표에 있는 온도만 지나는 산: 공기는 구름이 시작되는 높이에서 그릇이 꼭 찬다 */
export const TRIPS = [10, 15, 20, 25].flatMap((T0) => [1, 2].flatMap((C) => [2, 3, 4].filter((H) => H > C && topT(T0, C, H) >= -10 && endT(T0, C, H) <= 30).map((H) => ({ T0, C, H, N: cap(T0 - DRY * C), top: topT(T0, C, H), end: endT(T0, C, H), left: cap(topT(T0, C, H)) }))));
/** 그 높이의 온도 · 그릇 · 그때까지 남은 물 */
export const stopAt = (q, h) => { const t = topT(q.T0, q.C, h), c = cap(t); return { h, t, cap: c, keep: Math.min(q.N, c) }; };
export function tapPuzzle(lv, r) { const L = TRIPS.filter((t) => (lv === 0 ? t.H - t.C <= 2 : true)), q = pick(r, L), hs = lv === 2 ? [q.H] : Array.from({ length: q.H - (lv ? 0 : q.C) }, (_, i) => i + 1 + (lv ? 0 : q.C)), stops = hs.map((h) => stopAt(q, h)); return { type: "tap", lv, ...q, stops, answer: { keep: stops.map((s) => s.keep) } }; }
/** 산을 넘는 공기 그릇 사진 넷 → 차례 */
export function tripQuiz(lv, r) { const q = pick(r, TRIPS.filter((t) => t.H - t.C >= 1 && (lv ? t.C === 1 : t.H === 3))), L = [{ t: q.T0, w: q.N, at: "산 아래" }, { t: q.T0 - DRY * q.C, w: q.N, at: "구름이 시작되는 곳" }, { t: q.top, w: q.left, at: "꼭대기" }, { t: q.end, w: q.left, at: "산 너머" }], o = shuffle(r, [0, 1, 2, 3]); if (o.join() === "0,1,2,3") o.reverse(); return { type: "trip", lv, ...q, list: o.map((i) => L[i]), answer: { order: [0, 1, 2, 3].map((i) => o.indexOf(i)) } }; }
/** 도착한 그릇 고르기 */
export function landQuiz(lv, r) { const q = pick(r, TRIPS), list = shuffle(r, [{ id: "ok", w: q.left, c: cap(q.end) }, { id: "wet", w: q.N, c: cap(q.end) }, { id: "cold", w: q.left, c: cap(q.T0) }]); return { type: "land", lv, ...q, list, a: "ok" }; }
export const PARTS = [2, 4, 8, 16], partOf = (w, c) => c / w;
export function partQuiz(lv, r) { const q = pick(r, TRIPS), a = partOf(q.left, cap(q.end)); return { type: "part", lv, ...q, list: PARTS.map((p) => ({ id: String(p), text: `${p}분의 1` })), a: String(a) }; }
export function rainQuiz(lv, n, r) { const plan = [["tap", "land", "tap", "trip", "tap"], ["tap", "trip", "tap", "land", "tap"], ["tap", "part", "tap", "land", "tap"]][lv], out = [], used = new Set(); for (let i = 0; out.length < n && i < 4000; i++) { const t = plan[out.length % plan.length], q = { tap: tapPuzzle, land: landQuiz, trip: tripQuiz, part: partQuiz }[t](lv, r), k = `${t}${q.T0}${q.C}${q.H}`; if (used.has(k) && i < 2000) continue; used.add(k); out.push(q); } return out; }
/* ── 3 산불 조심하는 날 ── */
export const DRYH = 35, STRONG = 10;
/** 감시탑의 약속: 습도 35 %보다 낮고 바람이 1초에 10 m보다 세면 빨간 깃발. 보통부터는 어제 비가 와서 낙엽이 젖었으면 올리지 않는다. 어려움은 습도 대신 물 그릇(4분의 1도 안 차면 메마른 날) */
export const flagUp = (d) => (d.w ? d.w * 4 < cap(d.t) : d.hum < DRYH) && d.wind > STRONG && !d.rain;
function day(lv, r, dry, strong, rain) { const o = { wind: strong ? pick(r, [11, 12, 13, 14, 15, 16]) : pick(r, [1, 2, 3, 4, 5, 6]), rain }; if (lv < 2) return { ...o, hum: dry ? pick(r, [12, 15, 18, 20, 22, 25, 28]) : pick(r, [48, 50, 55, 60, 65, 70, 80]) }; const [t, w] = pick(r, dry ? [[30, 4], [30, 2], [30, 6], [25, 3], [25, 4], [20, 2], [20, 3]] : [[30, 16], [30, 20], [25, 12], [25, 16], [20, 8], [20, 12], [10, 4], [10, 6]]); return { ...o, t, w }; }
export function flagQuiz(lv, r) { for (;;) { const n = 2 + int(r, 0, 1), L = []; for (let i = 0; i < n; i++) L.push(day(lv, r, true, true, false)); const bad = [[true, false, false], [false, true, false], ...(lv ? [[true, true, true], [false, true, false], [true, false, false]] : [[false, false, false], [true, false, false]])]; for (const b of bad) if (L.length < 6) L.push(day(lv, r, ...b)); while (L.length < 6) L.push(day(lv, r, false, r() < 0.5, false)); const list = shuffle(r, L); if (new Set(list.map((d) => JSON.stringify(d))).size < 6 || list.filter(flagUp).length !== n) continue; return { type: "flag", lv, list, a: list.map((d, i) => (flagUp(d) ? String(i) : "")).filter(Boolean) }; } }
/** 번지는 빠르기(모형): 10분에 1칸에서 시작해 마른 낙엽 2배, 센 바람 3배, 오르막 2배 */
export const speed = (d) => (d.dry ? 2 : 1) * (d.gust ? 3 : 1) * (d.up ? 2 : 1), spread = (d) => speed(d) * (d.n || 1);
export function rankQuiz(lv, r) { const m = lv ? 4 : 3; for (;;) { let L; if (lv === 0) { const a = shuffle(r, ["dry", "gust", "up"]), d = {}; L = [{ ...d }]; for (const k of a.slice(0, 2)) { d[k] = true; L.push({ ...d }); } if (r() < 0.4) { d[a[2]] = true; L[0] = { ...d }; } } else L = Array.from({ length: m }, () => ({ dry: r() < 0.55, gust: r() < 0.5, up: r() < 0.5, ...(lv === 2 ? { n: int(r, 1, 3) } : {}) })); L = L.map((d) => ({ dry: !!d.dry, gust: !!d.gust, up: !!d.up, n: d.n || 1 })); const v = L.map(spread); if (new Set(v).size !== m || (lv === 2 && new Set(L.map((d) => d.n)).size < 2)) continue; L = shuffle(r, L); const s = L.map(spread), order = s.map((_, i) => i).sort((a, b) => s[b] - s[a]); if (order.every((x, i) => x === i)) continue; return { type: "rank", lv, list: L, answer: { order } }; } }
/** 물러날 길: 바람이 가는 쪽 ✕ · 비탈 위 ✕ · 바람 옆쪽 낮은 곳 ○ */
export const WAYS = { wind: "바람이 가는 쪽으로는 연기와 불이 빨리 따라와요.", up: "불은 비탈 위쪽으로 더 빨리 번져요." };
export function awayQuiz(lv, r) { const list = shuffle(r, ["wind", "up", "side"]); return { type: "away", lv, dir: r() < 0.5 ? 1 : -1, list, a: String(list.indexOf("side")) }; }
export const BAG = { water: { name: "물통", ok: true }, map: { name: "지도", ok: true }, whistle: { name: "호루라기", ok: true }, hat: { name: "모자", ok: true }, box: { name: "도시락", ok: true }, match: { name: "성냥", ok: false }, lighter: { name: "라이터", ok: false }, stove: { name: "휴대용 버너", ok: false }, cracker: { name: "폭죽", ok: false } };
export function bagQuiz(lv, r) { const n = 2 + int(r, 0, 1), ks = Object.keys(BAG), a = shuffle(r, ks.filter((k) => !BAG[k].ok)).slice(0, n), b = shuffle(r, ks.filter((k) => BAG[k].ok)).slice(0, 6 - n); return { type: "bag", lv, list: shuffle(r, [...a, ...b]), a }; }
export const SAYS = [
  { t: "산에서 연기를 보면 다가가서 확인해요", a: "no", why: "가까이 가면 위험해요. 물러나서 어른에게 알리고 119에 전화해요." }, { t: "불은 비탈 아래쪽으로 더 빨리 번져요", a: "no", why: "불꽃은 위로 올라가요. 그래서 비탈 위쪽으로 더 빨리 번져요." }, { t: "산을 넘어 내려온 바람은 물기가 많아요", a: "no", why: "올라가며 비로 물기를 버려서 메마른 바람이에요." }, { t: "꺼진 불도 물을 뿌려 다시 확인해요", a: "yes", why: "남은 불씨가 바람에 다시 살아날 수 있어요. 어른과 함께 확인해요." },
  { t: "봄 산에는 마른 낙엽이 많아요", a: "yes", why: "지난가을에 떨어진 잎이 겨울 동안 바싹 말랐어요." }, { t: "산 가까이에서는 쓰레기를 태우지 않아요", a: "yes", why: "작은 불똥이 바람을 타고 산으로 날아갈 수 있어요." }, { t: "바람이 세면 불똥이 멀리 날아갈 수 있어요", a: "yes", why: "그래서 바람이 센 날에는 불을 더 조심해요." }, { t: "비가 온 바로 다음 날이 가장 위험해요", a: "no", why: "비에 젖은 낙엽은 불이 잘 붙지 않아요. 여러 날 메말랐을 때 위험해요." }
];
export function riskQuiz(lv, n, r) { const plan = [["flag", "rank", "bag", "rank", "away"], ["flag", "rank", "away", "flag", "rank"], ["rank", "flag", "say", "rank", "flag"]][lv], out = [], used = new Set(), S = shuffle(r, SAYS); for (let i = 0; out.length < n && i < 4000; i++) { const t = plan[out.length % plan.length], q = t === "say" ? { type: "say", ...S.pop() } : { flag: flagQuiz, rank: rankQuiz, bag: bagQuiz, away: awayQuiz }[t](lv, r), k = JSON.stringify(q); if (used.has(k) && i < 2000) continue; used.add(k); out.push(q); } return out; }
/* ── 자물쇠: 젖은 자물쇠를 말리는 바람(goal도, 어려움은 물기 left칸까지) ── */
export const LOCKQ = [{ lv: 0, ask: "H", T0: 20, C: 1, H: 3, goal: 30, top: null, answer: { H: 3 } }, { lv: 1, ask: "C", T0: 15, C: 2, H: 4, goal: 25, top: null, answer: { C: 2 } }, { lv: 2, ask: "HC", T0: 20, C: 2, H: 4, goal: 30, top: -10, left: 2, answer: { H: 4, C: 2 } }];
/** 자물쇠에 남은 물방울 여덟: 바람이 처음(T0)보다 따뜻해질수록 많이 마른다 */
export const DROPS = 8, wetLeft = (q, H, C) => Math.max(0, Math.min(DROPS, Math.round(DROPS * (q.goal - endT(q.T0, C, H)) / (q.goal - q.T0))));
