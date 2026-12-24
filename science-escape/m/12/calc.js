// 물질 방 2번(갇힌 수증기)의 셈. 그림 없이 셈만 한다.
// 물 10 mL가 모두 끓으면 수증기 17 L쯤 된다(100도에서 1700배쯤, 실제 값에 가깝다). 김이 쌓이는 칸 수는 이해를 돕는 모형 값이다.
import { shuffle } from "../../optics.js?v=25";
const pick = (r, a) => a[Math.floor(r() * a.length)];
export const PER = 17, UNIT = 10, MAX = 6, liters = (n) => PER * n, needSpoon = (L) => Math.ceil(L / PER);
/** 껍질 속에 쌓인 김: 1분에 make칸 생기고, 칼집 하나로 1칸씩 나간다. FULL칸이 되면 터진다 */
export const FULL = 10, SLITS = 4, stuck = (make, slits, min) => Math.max(0, make - slits) * min, pops = (make, slits, min) => stuck(make, slits, min) >= FULL;
export const minSlits = (make, min) => { for (let s = 0; s <= 9; s++) if (!pops(make, s, min)) return s; return 9; }, longest = (make, slits) => (make <= slits ? Infinity : Math.ceil(FULL / (make - slits)) - 1);

/* 게임 1 수증기 부풀리기: 0 움직이며 깃발까지 · 1 먼저 생각하고 끓이기 · 2 종을 울리는 가장 적은 물 */
export function puffPuzzle(lv, r, not = 0) {
  for (;;) { const n = 1 + Math.floor(r() * MAX); if (n === not || (lv === 2 && n < 2)) continue; if (lv < 2) return { lv, goal: liters(n), answer: { n } }; const goal = pick(r, [30, 40, 45, 50, 60, 65, 70, 80, 90, 100]); if (needSpoon(goal) === not || needSpoon(goal) > MAX) continue; return { lv, goal, answer: { n: needSpoon(goal) } }; }
}
/* 게임 2 김 빼기: 0 · 1 칼집을 가장 적게 · 2 가장 오래 굽기 */
export const VENTS = [3, 4, 5].flatMap((make) => [2, 3, 4, 5, 6, 8].map((min) => ({ make, min, s: minSlits(make, min) }))).filter((q) => q.s >= 1 && q.s <= SLITS), LONGS = [3, 4, 5, 6].flatMap((make) => [1, 2, 3, 4].map((slits) => ({ make, slits, t: longest(make, slits) }))).filter((q) => q.t >= 1 && q.t <= 9);
export function ventPuzzle(lv, r, not = "") { for (;;) { const q = pick(r, lv < 2 ? VENTS : LONGS), a = lv < 2 ? { s: q.s } : { t: q.t }; if (JSON.stringify(a) === not) continue; return { lv, ...q, answer: a }; } }

/* 게임 3 터질까 말까. pop = 통째로 데우면 김이 갇힌다 */
export const FOODS = {
  egg: { name: "삶은 달걀", pop: true, fix: "반으로 자르기", why: "굳은 흰자가 김을 막아요." }, chestnut: { name: "껍질째 밤", pop: true, fix: "칼집 내기", why: "단단한 껍질이 김을 막아요." }, potato: { name: "통감자", pop: true, fix: "포크로 구멍 내기", why: "껍질이 김을 막아요." }, tomato: { name: "방울토마토", pop: true, fix: "반으로 자르기", why: "얇고 질긴 껍질이 김을 막아요." }, sausage: { name: "소시지", pop: true, fix: "칼집 내기", why: "겉껍질이 김을 막아요." }, jar: { name: "뚜껑 닫은 병", pop: true, fix: "뚜껑 열기", why: "꽉 닫힌 뚜껑이 김을 막아요." },
  bread: { name: "식빵", pop: false, why: "구멍이 많아서 김이 술술 나가요." }, rice: { name: "그릇에 담은 밥", pop: false, why: "밥알 사이로 김이 나가요." }, soup: { name: "뚜껑 없는 국", pop: false, why: "위가 열려 있어서 김이 나가요." }, slice: { name: "썰어 놓은 감자", pop: false, why: "잘린 면으로 김이 나가요." }, half: { name: "반으로 자른 달걀", pop: false, why: "잘린 면으로 김이 나가요." }
};
export const SAYS = [
  { t: "냄비 뚜껑에 작은 구멍이 뚫려 있어요", a: "out", why: "구멍으로 김이 조금씩 나가서 뚜껑이 덜컹거리지 않아요." }, { t: "소시지에 칼집을 내고 구웠어요", a: "out", why: "칼집으로 김이 나가서 터지지 않아요." }, { t: "만두 봉지를 조금 뜯고 데웠어요", a: "out", why: "뜯은 곳으로 김이 나가요." }, { t: "통감자를 포크로 여러 번 찌르고 구웠어요", a: "out", why: "포크 구멍으로 김이 나가요." },
  { t: "단단한 옥수수 알을 냄비에 넣고 달구었어요", a: "in", why: "껍질 속에 김이 갇혔다가 펑 터지면서 팝콘이 돼요." }, { t: "방울토마토를 통째로 데웠어요", a: "in", why: "껍질 속에 김이 갇혀서 터질 수 있어요." }, { t: "뚜껑을 꽉 닫은 병을 데웠어요", a: "in", why: "김이 나갈 곳이 없어요. 아주 위험해요." }, { t: "삶은 달걀을 통째로 전자레인지에 데웠어요", a: "in", why: "굳은 흰자 속에 김이 갇혀요." }
];
export function foodQuiz(lv, n, r) {
  const yes = shuffle(r, Object.keys(FOODS).filter((k) => FOODS[k].pop)), no = shuffle(r, Object.keys(FOODS).filter((k) => !FOODS[k].pop));
  if (lv === 0) return shuffle(r, ["in", "in", "out", "out", r() < 0.5 ? "in" : "out"]).slice(0, n).map((a) => ({ type: "one", food: (a === "in" ? yes : no).pop(), a }));
  if (lv === 1) return Array.from({ length: n }, () => { const k = 2 + Math.floor(r() * 2), a = shuffle(r, yes).slice(0, k), b = shuffle(r, no).slice(0, 5 - k); return { type: "all", list: shuffle(r, [...a, ...b]), a }; });
  const S = shuffle(r, SAYS), F = shuffle(r, yes); return Array.from({ length: n }, (_, i) => (i % 2 ? { type: "fix", food: F[i >> 1], a: FOODS[F[i >> 1]].fix } : { type: "say", ...S[i >> 1] }));
}
