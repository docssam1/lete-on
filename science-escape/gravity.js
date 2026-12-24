// 과학 방탈출 에너지 방 3번 미션의 무게 계산: 끌어당기는 힘이 다른 곳 · 용수철저울 · 양팔저울 · 공치기. 그림 없이 셈만 한다.
// 지구에서 1 kg의 무게를 10 N으로, 달은 그 6분의 1, 목성은 2.5배로 셈한다(초등 과학의 어림값). 공은 45도로 치고 공기는 없다고 셈한다.
import { shuffle } from "./optics.js?v=19";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
/** per = 3 kg 추 하나의 무게(N), k = 지구의 몇 배로 끌어당기나 */
export const PLACES = { earth: { name: "지구", per: 30, k: 1 }, moon: { name: "달", per: 5, k: 1 / 6 }, jupiter: { name: "목성", per: 75, k: 2.5 }, station: { name: "우주정거장", per: 0, k: 0 }, peak: { name: "높은 산꼭대기", per: 30, k: 1 } };
export const FOUR = ["earth", "moon", "jupiter", "station"], KG = 3, BIG = 12, MAX = 180;
/** n = 3 kg 추의 수, b = 12 kg 추의 수 */
export const weigh = (place, n, b = 0) => PLACES[place].per * (n + b * 4);
/** goal N을 만드는 가장 적은 추의 수(places 가운데 아무 곳에서나). big이면 12 kg 추도 쓴다 */
export function fewest(goal, places, big = false, max = 12) { let best = Infinity; for (const p of places) for (let b = 0; b <= (big ? 6 : 0); b++) for (let n = 0; n <= max; n++) if (n + b && weigh(p, n, b) === goal) best = Math.min(best, n + b); return best; }

/* 게임 1 무게 맞추기: 0 장소 고르기 · 1 추의 수 · 2 장소와 추를 함께, 가장 적은 추로 */
export function weighPuzzle(lv, r) {
  for (let i = 0; i < 900; i++) {
    if (lv === 0) { const n = int(r, 1, 6), at = pick(r, FOUR), from = pick(r, FOUR.filter((p) => p !== at)), goal = weigh(at, n); if (goal > MAX) continue; return { lv, ctl: ["place"], place: from, n, goal, answer: { place: at, n } }; }
    if (lv === 1) { const place = pick(r, ["earth", "moon", "moon", "jupiter"]), n = int(r, 2, place === "moon" ? 10 : place === "earth" ? 6 : 2), goal = weigh(place, n); return { lv, ctl: ["n"], place, n: 0, goal, answer: { place, n } }; }
    const place = pick(r, ["earth", "moon", "jupiter"]), n = int(r, 1, 7), goal = weigh(place, n), least = fewest(goal, FOUR); if (goal > MAX || least !== n) continue; return { lv, ctl: ["place", "n"], place: pick(r, ["earth", "moon", "jupiter"].filter((p) => p !== place)), n: 0, goal, need: n, answer: { place, n } };
  }
  throw new Error("무게 문제를 못 만들었다");
}

/* 게임 2 질량과 무게: 0 다른 곳에 가져가면 · 1 가려진 곳 맞히기 · 2 생활 속 이야기 */
export const CHANGES = { less: "줄어요", same: "그대로예요", more: "늘어요" };
export const TILTS = { left: "왼쪽이 내려가요", level: "수평이에요", right: "오른쪽이 내려가요" };
export const STORIES = [
  { t: "달에서 용수철저울로 잰 가방의 무게", a: "less", why: "달은 지구보다 약하게 끌어당겨서 무게가 줄어요." },
  { t: "달에 가져간 쌀 한 봉지의 질량", a: "same", why: "질량은 물건의 양이라서 어디에서나 그대로예요." },
  { t: "목성에서 용수철저울로 잰 가방의 무게", a: "more", why: "목성은 지구보다 세게 끌어당겨서 무게가 늘어요." },
  { t: "달에서 제자리뛰기를 한 높이", a: "more", why: "달이 약하게 끌어당겨서 더 높이 떠올라요." },
  { t: "달에서 양팔저울로 잰 돌의 질량", a: "same", why: "양팔저울의 두 쪽이 똑같이 가벼워져서 질량은 그대로예요." },
  { t: "달에서 떨어뜨린 공이 땅에 닿을 때까지 걸린 시간", a: "more", why: "달이 약하게 끌어당겨서 천천히 떨어져요." },
  { t: "목성에서 떨어뜨린 공이 땅에 닿을 때까지 걸린 시간", a: "less", why: "목성이 세게 끌어당겨서 빨리 떨어져요." },
  { t: "우주정거장에서 용수철저울에 매단 사과의 무게", a: "less", why: "우주정거장에서는 물건이 둥둥 떠서 저울의 눈금이 0이 돼요." }
];
export const tiltOf = (l, r) => (l > r ? "left" : l < r ? "right" : "level");
export function massQuiz(lv, n, r) {
  if (lv === 2) return shuffle(r, STORIES).slice(0, n).map((j) => ({ type: "story", ...j }));
  if (lv === 1) { const ps = [...shuffle(r, FOUR), pick(r, FOUR)]; if (ps[4] === ps[3]) ps[4] = ps[0]; return ps.slice(0, n).map((a) => ({ type: "guess", a, n: a === "jupiter" ? int(r, 1, 2) : int(r, 1, 5), list: shuffle(r, [a, ...shuffle(r, FOUR.filter((p) => p !== a)).slice(0, 2)]) })); }
  const kinds = shuffle(r, ["spring", "balance", "spring", "balance", "spring"]);
  return kinds.slice(0, n).map((tool) => { if (tool === "spring") { const from = pick(r, ["earth", "moon"]), to = pick(r, ["moon", "jupiter", "earth"].filter((p) => p !== from)), k = from === "moon" ? int(r, 1, 2) : 2; return { type: "spring", from, to, n: k, a: PLACES[to].k < PLACES[from].k ? "less" : "more" }; } const L = int(r, 1, 4), R = r() < 0.5 ? L : int(r, 1, 4); return { type: "balance", from: "earth", to: pick(r, ["moon", "jupiter"]), l: L, r: R, a: tiltOf(L, R) }; });
}

/* 게임 3 달에서 공치기: 힘 1은 지구에서 1 m 가는 힘. 나아가는 거리는 끌어당기는 힘에 거꾸로 */
export const FIELD = 78, FORCE = 12;
export const reach = (place, e) => e / PLACES[place].k;
/** 45도로 친 공의 길: 앞으로 t(0~1)만큼 갔을 때 [m, m] */
export const arc = (R, t) => [R * t, R * t * (1 - t)];
/** 떠 있는 시간(초): 45도로 R만큼 나아갈 때 */
export const airtime = (place, e) => Math.sqrt(2 * reach(place, e) / (10 * PLACES[place].k));
export function swingPuzzle(lv, r) {
  if (lv < 2) { const place = "moon", e = int(r, 3, FORCE), from = pick(r, Array.from({ length: FORCE }, (_, i) => i + 1).filter((v) => Math.abs(v - e) >= 3)); return { lv, ctl: "force", place, flag: reach(place, e), start: from, answer: e }; }
  const e = int(r, 3, FORCE), start = pick(r, Array.from({ length: FORCE }, (_, i) => i + 1).filter((v) => Math.abs(v - e) >= 3));
  return { lv, ctl: "flag", place: "moon", from: "earth", known: reach("earth", e), force: e, start, answer: e };
}
