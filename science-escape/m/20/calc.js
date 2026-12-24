// 물질 방 10번(색이 바뀌는 물감)의 셈. 그림 없이 셈만 한다.
// 색과 산성도의 방향은 실제와 같다: 보라 양배추 물은 산성에서 붉은 쪽, 염기성에서 청록 · 노랑. 나비완두 차는 파랑 → 보라 → 분홍. 수국은 산성도 5.5 아래 흙에서 파랑, 6.5 위에서 분홍.
// 숟가락 수 · 방울 수는 이해를 돕는 모형 값이다.
import { shuffle } from "../../optics.js?v=25";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
/** 받침에 맞는 조사: J("레몬즙", "을/를") */
export const J = (w, pair) => { const [a, b] = pair.split("/"), c = String(w).trim().charCodeAt(String(w).trim().length - 1) - 0xac00, t = c >= 0 && c < 11172 ? c % 28 : 0; return w + (pair === "으로/로" ? (t && t !== 8 ? a : b) : t ? a : b); };

/* 게임 1 양배추 물감 */
export const CAB = {
  red: { n: "빨강", hex: "#f0304a", kind: "산성이 세요", side: "acid" }, pink: { n: "분홍보라", hex: "#e36bd0", kind: "산성이에요", side: "acid" }, violet: { n: "보라", hex: "#6a48dc", kind: "산성도 염기성도 아니에요", side: "mid" },
  green: { n: "청록", hex: "#16ab93", kind: "염기성이에요", side: "base" }, yellow: { n: "노랑", hex: "#ffd022", kind: "염기성이 세요", side: "base" }
};
/** c 양배추 물의 색, dry 말린 뒤 남는 것 */
export const LIQ = {
  lemon: { n: "레몬즙", c: "red", dry: "sticky" }, vinegar: { n: "식초", c: "red", dry: "none" }, orange: { n: "귤즙", c: "pink", dry: "sticky" }, fizz: { n: "탄산수", c: "pink", dry: "none" }, water: { n: "물", c: "violet", dry: "none" }, sugar: { n: "설탕물", c: "violet", dry: "sticky" }, salt: { n: "소금물", c: "violet", dry: "grain" },
  baking: { n: "베이킹소다 물", c: "green", dry: "grain" }, soap: { n: "비눗물", c: "green", dry: "film" }, lime: { n: "석회수", c: "yellow", dry: "grain" }
};
export const DRY = { none: "안 남음", grain: "하얀 알갱이", sticky: "끈적한 자국", film: "미끈한 막" }, IDS = Object.keys(LIQ), COLORS = Object.keys(CAB), sideOf = (id) => CAB[LIQ[id].c].side;
export const whyLiq = (id) => `${J(LIQ[id].n, "은/는")} ${{ red: "산성이 세서 빨강이", pink: "산성이라서 분홍보라가", violet: "산성도 염기성도 아니라서 보라 그대로", green: "염기성이라서 청록이", yellow: "염기성이 세서 노랑이" }[LIQ[id].c]}${LIQ[id].c === "violet" ? "예요" : " 돼요"}.`;
/** 칠할 그림 다섯: 이름과 다섯 조각(앞의 셋은 쉬움, 넷은 보통, 다섯은 어려움). 100 × 80 자리 */
const o = (x, y, r, q = r) => `M${x - r} ${y}a${r} ${q} 0 1 0 ${r * 2} 0a${r} ${q} 0 1 0 ${-r * 2} 0Z`;
export const PICS = [
  { n: "꽃과 나비", parts: [["꽃잎", [0, 1, 2, 3, 4].map((i) => o(+(40 + 13 * Math.sin(i * 1.2566)).toFixed(1), +(29 - 13 * Math.cos(i * 1.2566)).toFixed(1), 9.5)).join("")], ["잎", "M40 62C26 62 18 54 16 47C28 45 37 50 40 62ZM40 66C52 66 62 60 64 51C52 50 43 55 40 66Z"], ["나비", o(77, 22, 8, 10) + o(90, 22, 8, 10) + o(79, 38, 6, 7) + o(88, 38, 6, 7)], ["꽃술", o(40, 29, 8)], ["땅", "M2 78V72Q26 64 50 71T98 70V78Z"]] },
  { n: "바닷속 물고기", parts: [["몸통", "M18 38C28 18 54 18 66 38C54 58 28 58 18 38Z"], ["꼬리", "M66 38L86 22V54Z"], ["바다풀", "M82 78C76 70 88 66 82 58C92 64 86 70 92 78ZM70 78C66 72 74 70 70 63C79 68 74 72 79 78Z"], ["지느러미", "M36 23C40 10 52 10 54 24Q45 19 36 23ZM38 53C42 66 52 64 53 52Q45 57 38 53Z"], ["조개", "M8 74C8 58 32 58 32 74Q20 80 8 74Z"]] },
  { n: "언덕 위의 집", parts: [["지붕", "M14 38L37 14L60 38Z"], ["벽", "M20 38H54V72H20Z"], ["나무", o(79, 40, 14) + "M76 53H82V72H76Z"], ["해", o(82, 13, 9)], ["문", "M31 72V54Q37 46 43 54V72Z"]] },
  { n: "열기구", parts: [["풍선", "M50 6C76 6 80 34 60 52H40C20 34 24 6 50 6Z"], ["바구니", "M41 60H59L57 74H43Z"], ["구름", o(9, 20, 5.5) + o(17, 16, 7.5) + o(25, 21, 5)], ["줄무늬", "M50 6C59 14 60 38 54 52H46C40 38 41 14 50 6Z"], ["산", "M66 78L82 50L98 78Z"]] },
  { n: "돛단배", parts: [["큰 돛", "M50 10V50H20Z"], ["배", "M14 55H86L76 69H24Z"], ["작은 돛", "M55 18L80 50H55Z"], ["해", o(16, 16, 9)], ["물결", "M2 78V72Q12 66 22 72T42 72T62 72T82 72T98 72V78Z"]] }
];
const HOT = ["red", "pink", "green", "yellow"], byColor = (c) => IDS.filter((id) => LIQ[id].c === c);
/** 그림 칠하기. 0 세 조각 · 1 네 조각에 안 쓰는 병 하나 · 2 다섯 조각, 병마다 한 번씩, 다 칠해야 색이 보인다 */
export function paintPuzzle(lv, r, last = -1) { let pic; do pic = int(r, 0, 4); while (pic === last); const goal = shuffle(r, lv === 2 ? [...HOT, "violet"] : HOT).slice(0, 3 + lv), bottles = goal.map((c) => pick(r, byColor(c))); if (lv === 1) bottles.push(pick(r, byColor("violet"))); return { lv, type: "paint", pic, goal, tray: shuffle(r, bottles), answer: { paint: bottles.slice(0, goal.length) } }; }
export function guessPuzzle(r) { const id = pick(r, IDS), c = LIQ[id].c, near = COLORS.filter((x) => CAB[x].side !== CAB[c].side); return { type: "guess", id, a: c, list: shuffle(r, [c, ...shuffle(r, near).slice(0, 2)]), answer: { id } }; }
export const SIDE = { acid: ["붉은 쪽", "빨강이나 분홍보라로 바뀌는 것"], mid: ["보라 그대로", "보라 그대로인 것"], base: ["푸른 쪽", "청록이나 노랑으로 바뀌는 것"] };
export function allPuzzle(lv, r) { for (;;) { const side = pick(r, lv === 1 ? ["acid", "base"] : ["acid", "mid", "base"]), list = shuffle(r, IDS).slice(0, lv === 1 ? 5 : 6), a = list.filter((id) => sideOf(id) === side); if (a.length < 2 || a.length > 3 || new Set(list.map(sideOf)).size < 3) continue; return { type: "all", side, list, a, answer: { a: [...a].sort().join() } }; } }
export function cabbagePuzzle(lv, r, i = 0, last = null) { return i % 2 === 0 ? paintPuzzle(lv, r, last) : lv ? allPuzzle(lv, r) : guessPuzzle(r); }

/* 게임 2 수국 물들이기: 흙의 산성도를 0.5씩 센다. s = 산성도 × 2 */
export const FLOWER = { blue: { n: "파랑", hex: "#3f7dff" }, violet: { n: "보라", hex: "#9a5cf0" }, pink: { n: "분홍", hex: "#ff5fa6" }, white: { n: "하양", hex: "#ffffff" } };
export const LO = 9, HI = 14, MAXS = 9, no = (s) => (s / 2).toFixed(1), petal = (s) => (s <= 11 ? "blue" : s === 12 ? "violet" : "pink"), alive = (s) => s >= LO && s <= HI, SOILS = [9, 10, 11, 12, 13, 14];
/** 가장 적은 숟가락: a 백반(0.5씩 내림), b 조개 가루(0.5씩 올림). per 숟가락마다 한 번, tap = 수돗물이 올리는 양 */
export function least(s0, goal, { per = 1, tap = 0 } = {}) { let best = null; for (let k = 0; k <= 6; k++) for (const [a, b] of [[k, 0], [0, k]]) { const s = s0 - a + b + tap; if (!best && alive(s) && petal(s) === goal) best = { a: a * per, b: b * per }; } return best; }
export const endOf = (q, a, b) => q.s0 - Math.floor(a / q.per) + Math.floor(b / q.per) + q.tap;
const GOALS = ["blue", "violet", "pink"];
export function seePuzzle(lv, r) { const s0 = pick(r, SOILS), white = r() < 0.25, up = r() < 0.5, k = lv ? int(r, 1, 4) : 0, s = up ? s0 + k : s0 - k; if (!alive(s) || (lv && petal(s) === petal(s0) && !white)) return seePuzzle(lv, r); const a = white ? "white" : petal(s), third = white || a === "violet" ? a : pick(r, ["white", "violet"]); return { type: "see", s0, k, up, s, white, a, list: shuffle(r, ["blue", "pink", third]), answer: { see: `${s0}${k}${up}${white}` } }; }
export function spoonPuzzle(lv, r) {
  for (;;) {
    if (lv === 0) { const s0 = pick(r, SOILS), goal = pick(r, GOALS); if (petal(s0) === goal) continue; return { lv, type: "spoon", s0, goal, per: 1, tap: 0, answer: least(s0, goal) }; }
    if (lv === 1) { const s0 = pick(r, SOILS), g = pick(r, SOILS); if (Math.abs(g - s0) < 2) continue; return { lv, type: "exact", s0, g, goal: petal(g), per: 1, tap: 0, answer: { a: Math.max(0, s0 - g), b: Math.max(0, g - s0) } }; }
    const s0 = pick(r, SOILS), goal = pick(r, GOALS), per = pick(r, [2, 3]), v = least(s0, goal, { per, tap: 1 }); if (!v || v.a + v.b < 3 || v.a + v.b > MAXS || petal(s0) === goal) continue; return { lv, type: "big", s0, goal, per, tap: 1, answer: v };
  }
}
export function twoPuzzle(r) { for (;;) { const L = pick(r, SOILS), R = pick(r, SOILS), [gl, gr] = shuffle(r, GOALS); if (petal(L) === gl || petal(R) === gr) continue; const u = least(L, gl), v = least(R, gr); return { lv: 2, type: "two", L, R, gl, gr, answer: { la: u.a, lb: u.b, ra: v.a, rb: v.b } }; } }
export function soilPuzzle(lv, r, i = 0) { return lv === 2 ? (i % 2 ? twoPuzzle(r) : spoonPuzzle(2, r)) : i % 2 ? seePuzzle(lv, r) : spoonPuzzle(lv, r); }

/* 게임 3 어떤 물일까: 양배추 물감과 말리기. 두 결과가 모두 같은 물은 없다 */
export const GA = ["가", "나", "다", "라"], same = (a, b) => LIQ[a].c === LIQ[b].c, sameDry = (a, b) => LIQ[a].dry === LIQ[b].dry;
/** 0 한 병에 시험 둘 → 이름 하나 · 1 세 병 짝짓기 · 2 네 병, 시험은 다섯 번까지 */
export function mysteryPuzzle(lv, r) {
  if (lv === 0) { for (;;) { const id = pick(r, IDS), twin = shuffle(r, IDS.filter((x) => x !== id && same(x, id)))[0], other = shuffle(r, IDS.filter((x) => x !== id && x !== twin && sameDry(x, id)))[0]; const names = [id, twin, other, ...shuffle(r, IDS)].filter((x, i, a) => x && a.indexOf(x) === i).slice(0, 3); return { lv, type: "one", hide: [id], names: shuffle(r, names), max: 2, answer: { ids: [id] } }; } }
  for (;;) { const hide = shuffle(r, IDS).slice(0, lv + 2), pairs = hide.flatMap((a, i) => hide.slice(i + 1).map((b) => same(a, b))).filter(Boolean).length; if (pairs !== 1) continue; return { lv, type: "many", hide, names: shuffle(r, hide), max: lv === 1 ? 6 : 5, answer: { ids: hide } }; }
}

/* 차 자물쇠: 레몬 per 방울마다 색이 한 단계. 소다 한 방울은 레몬 두 방울을 없앤다 */
export const TEA = { teal: { n: "청록", hex: "#19b3a6" }, blue: { n: "파랑", hex: "#2f62f2" }, violet: { n: "보라", hex: "#8f45ea" }, pink: { n: "분홍", hex: "#ff4f9e" } }, WIPE = 2;
export const teaOf = (lemon, soda, per) => { const v = lemon - soda * WIPE; return v < 0 ? "teal" : ["blue", "violet"][Math.floor(v / per)] || "pink"; };
export const LOCKS = [{ lv: 0, per: 2, lemon0: 0, goal: "pink", answer: { n: 4, d: 0 } }, { lv: 1, per: 3, lemon0: 0, goal: "pink", answer: { n: 6, d: 0 } }, { lv: 2, per: 3, lemon0: 11, goal: "violet", answer: { n: 0, d: 3 } }];
