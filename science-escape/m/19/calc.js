// 물질 방 9번(산과 탄산 칼슘)의 셈. 그림 없이 셈만 한다.
// 탄산 칼슘 1 g이 산에 모두 녹으면 이산화 탄소 240 mL쯤(실온에서의 어림값), 그때 드는 식초는 25 mL쯤(산이 5%쯤인 식초의 어림값). 산성도 숫자(pH)는 흔한 값의 어림이고, 돌이 닳는 칸은 이해를 돕는 모형 값이다.
import { shuffle } from "../../optics.js?v=34";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const GAS = 240, VIN = 25, gas = (g) => GAS * g, needV = (g) => VIN * g, melted = (g, v) => Math.min(g, v / VIN), MAXG = 7;
/** 병에 넣는 조각들. fizz = 탄산 칼슘이라 식초에 녹아 거품이 난다 */
export const BITS = { shell: { name: "조개껍데기", fizz: true }, egg: { name: "달걀 껍데기", fizz: true }, marble: { name: "대리석", fizz: true }, lime: { name: "석회암", fizz: true }, bead: { name: "유리구슬", fizz: false }, granite: { name: "화강암", fizz: false }, button: { name: "플라스틱 단추", fizz: false } };
const YES = Object.keys(BITS).filter((k) => BITS[k].fizz), NO = Object.keys(BITS).filter((k) => !BITS[k].fizz);
/** 거품이 나는 조각들 가운데 합이 goal g이 되는 묶음을 모두 */
export const sets = (list, goal) => { const F = list.map((x, i) => [i, x]).filter(([, x]) => BITS[x.k].fizz), out = []; for (let m = 1; m < 1 << F.length; m++) { const on = F.filter((_, j) => m >> j & 1); if (on.reduce((s, [, x]) => s + x.g, 0) === goal) out.push(on.map(([i]) => i)); } return out; };
/* 게임 1 거품으로 풍선 불기: 0 하나씩 퐁당 · 1 먼저 골라 놓고 섞기(안 녹는 조각이 섞여 있다) · 2 조각과 식초를 함께, 남는 것 없이 */
export function fizzPuzzle(lv, r, not = 0) {
  for (;;) { const ks = shuffle(r, YES), list = ks.slice(0, 4).map((k) => ({ k, g: int(r, 1, 4) })); if (new Set(list.map((x) => x.g)).size < 3) continue; const all = lv ? shuffle(r, [...list, { k: pick(r, NO), g: int(r, 1, 3) }]) : list, G = int(r, 2, MAXG), S = sets(all, G); if (G === not || S.length !== 1 || S[0].length < 2 || S[0].length > 3) continue; return { lv, list: all, G, goal: gas(G), answer: { on: S[0], ...(lv === 2 ? { v: needV(G) } : {}) } }; }
}
export const CUPS = [2, 3, 4, 5, 6, 7].map(needV);

/* 게임 2 신맛 줄 세우기: 산성도 숫자가 작을수록 더 산성. 1 작아질 때마다 산성이 10배 */
export const LIQ = { lemon: { name: "레몬즙", p: 2, c: 0xffe14a }, vinegar: { name: "식초", p: 3, c: 0xffd9a0 }, tomato: { name: "토마토주스", p: 4, c: 0xf0432f }, acid: { name: "산성비", p: 4.5, c: 0xb9a4f0 }, coffee: { name: "블랙커피", p: 5, c: 0x6b3a22 }, rain: { name: "깨끗한 비", p: 5.6, c: 0x9fdcff }, milk: { name: "우유", p: 6.6, c: 0xffffff }, water: { name: "순수한 물", p: 7, c: 0x7cc8ff }, soda: { name: "소다 물", p: 8.3, c: 0xc9f2ea }, soap: { name: "비눗물", p: 10, c: 0xffb3dc } };
export const ABC = ["가", "나", "다", "라"], sorted = (v) => v.map((x, i) => [x, i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
/** 지금 줄(order)을 맞는 줄로 바꾸려면 두 병을 적어도 몇 번 바꿔야 하나 */
export const swaps = (v) => { const a = v.slice(), t = v.slice().sort((x, y) => x - y); let n = 0; for (let i = 0; i < a.length; i++) if (a[i] !== t[i]) { const j = a.indexOf(t[i], i + 1); [a[i], a[j]] = [a[j], a[i]]; n++; } return n; };
export const TEN = { "-2": "100배 더 산성", "-1": "10배 더 산성", 1: "10배 덜 산성", 2: "100배 덜 산성" };
/** 단서 사슬: 가의 숫자를 알고 나머지는 앞에 나온 병과 견준다 */
export function chain(r, lo, hi, D) { for (;;) { const v = [int(r, lo, hi)], cl = []; for (let i = 1; i < 4; i++) { const j = int(r, 0, i - 1), d = pick(r, D); v.push(v[j] + d); cl.push({ i, j, d }); } if (v.some((x) => x < lo || x > hi) || new Set(v).size < 4 || new Set(cl.map((c) => c.j)).size < 2) continue; return { v, cl }; } }
export const clueText = (c, lv) => (lv < 2 ? `${ABC[c.i]}는 ${ABC[c.j]}보다 ${Math.abs(c.d)} ${c.d > 0 ? "커요" : "작아요"}` : `${ABC[c.i]}는 ${ABC[c.j]}보다 ${TEN[c.d]}`);
export function sourPuzzle(lv, r) {
  for (;;) { if (lv === 0) { const ks = shuffle(r, Object.keys(LIQ)).slice(0, 4), v = ks.map((k) => LIQ[k].p); if (swaps(v) < 2) continue; return { lv, ks, v, answer: { order: sorted(v) } }; }
    const q = lv === 1 ? chain(r, 1, 10, [-4, -3, -2, -1, 1, 2, 3, 4]) : chain(r, 1, 6, [-2, -1, 1, 2]); if (swaps(q.v) < 2) continue; return { lv, ...q, answer: { order: sorted(q.v) } }; }
}

/* 게임 3 돌 지키기. fizz = 식초를 떨어뜨리면 거품이 난다 */
export const THINGS = {
  marble: { name: "대리석 탑", fizz: true, why: "대리석은 탄산 칼슘이라 산에 녹아요." }, lime: { name: "석회암 토끼", fizz: true, why: "석회암은 탄산 칼슘이라 산에 녹아요." }, shell: { name: "조개껍데기", fizz: true, why: "조개껍데기는 거의 탄산 칼슘이에요." }, egg: { name: "달걀 껍데기", fizz: true, why: "달걀 껍데기도 거의 탄산 칼슘이에요." }, coral: { name: "산호 조각", fizz: true, why: "산호의 단단한 뼈대도 탄산 칼슘이에요." },
  granite: { name: "화강암 탑", fizz: false, why: "화강암은 식초에 거품이 나지 않아요." }, bead: { name: "유리구슬", fizz: false, why: "유리는 식초에 녹지 않아요." }, duck: { name: "플라스틱 오리", fizz: false, why: "플라스틱은 식초에 녹지 않아요." }, cup: { name: "도자기 컵", fizz: false, why: "단단하게 구운 도자기는 식초에 녹지 않아요." }, wood: { name: "나무 블록", fizz: false, why: "나무에는 탄산 칼슘이 거의 없어요." }
};
export const SAYS = [
  { t: "대리석 조각상이 산성비를 오래 맞았어요", a: "wear", why: "산성비에 탄산 칼슘이 조금씩 녹아 무늬가 흐려져요." }, { t: "대리석 조각에 새똥이 오래 묻어 있었어요", a: "wear", why: "새똥에도 산이 들어 있어서 돌이 상해요." }, { t: "조개껍데기를 식초에 담가 두었어요", a: "wear", why: "거품이 나면서 껍데기가 점점 얇아져요." }, { t: "석회암 벽에 레몬즙을 흘렸어요", a: "wear", why: "레몬즙도 산이라 석회암을 녹여요." },
  { t: "달걀을 순수한 물에 담가 두었어요", a: "safe", why: "물은 산이 아니라서 껍데기가 그대로 있어요." }, { t: "유리컵에 레몬주스를 담았어요", a: "safe", why: "유리는 레몬주스에 녹지 않아요." }, { t: "화강암 돌에 식초를 한 방울 떨어뜨렸어요", a: "safe", why: "화강암은 거품이 나지 않아요." }, { t: "대리석 탑에 유리집을 씌웠어요", a: "safe", why: "유리집이 산성비와 새똥을 막아 줘요." }
];
export const HOWS = [
  { t: "공원의 대리석 탑이 산성비를 자꾸 맞아요", a: "유리집을 씌워요", no: ["식초로 반짝반짝 닦아요", "소금을 뿌려 둬요"], why: "유리집은 산성비에 녹지 않고 탑을 가려 줘요." }, { t: "대리석 조각상에 새똥이 묻었어요", a: "물로 바로 씻어 내요", no: ["마를 때까지 그냥 둬요", "레몬즙으로 문질러요"], why: "오래 두면 산이 돌을 녹이니 얼른 씻어요." }, { t: "내리는 비가 덜 산성이 되게 하고 싶어요", a: "차와 공장의 연기를 줄여요", no: ["우산을 더 많이 만들어요", "연못에 물을 더 채워요"], why: "연기 속 물질이 비에 녹아 산이 되니까요." },
  { t: "대리석 식탁에 레몬주스를 쏟았어요", a: "물수건으로 얼른 닦아요", no: ["식초를 부어 씻어요", "하루 동안 그대로 둬요"], why: "산이 닿은 시간이 짧을수록 덜 녹아요." }, { t: "조개껍데기 목걸이를 깨끗이 하고 싶어요", a: "물로 살살 헹궈요", no: ["식초에 하루 담가요", "레몬즙에 넣고 흔들어요"], why: "물은 껍데기를 녹이지 않아요." }
];
/** 산성비 한 번에 닳는 칸(모형 값) */
export const RATE = { marble: 1, lime: 2, granite: 0 }, STONE = { marble: "대리석", lime: "석회암", granite: "화강암" }, wear = (x) => RATE[x.k] * x.n;
export function yard(r) { for (;;) { const L = shuffle(r, ["marble", "lime", pick(r, ["marble", "lime"]), "granite"]).map((k) => ({ k, n: int(r, k === "granite" ? 7 : 2, 9) })), w = L.map(wear).sort((a, b) => b - a); if (w[1] === w[2] || new Set(w).size < 4) continue; const top = L.map((x, i) => [wear(x), i]).sort((a, b) => b[0] - a[0]).slice(0, 2).map((x) => x[1]), most = L.map((x, i) => [x.n, i]).sort((a, b) => b[0] - a[0]).slice(0, 2).map((x) => x[1]); if (top.slice().sort().join() === most.slice().sort().join()) continue; return { type: "top", list: L, a: top.map(String) }; } }
export function guardQuiz(lv, n, r) {
  const yes = shuffle(r, Object.keys(THINGS).filter((k) => THINGS[k].fizz)), no = shuffle(r, Object.keys(THINGS).filter((k) => !THINGS[k].fizz));
  if (lv === 0) { const A = shuffle(r, ["yes", "no", pick(r, ["yes", "no"])]), S = shuffle(r, SAYS); let a = 0, b = 0; return Array.from({ length: n }, (_, i) => { if (i % 2) return { type: "say", ...S[b++] }; const y = A[a++ % 3] === "yes"; return { type: "one", k: (y ? yes : no).pop(), a: y ? "fizz" : "still" }; }); }
  if (lv === 1) { const seen = new Set(), out = []; while (out.length < n) { const c = int(r, 2, 4), a = shuffle(r, yes).slice(0, c), key = a.slice().sort().join(); if (seen.has(key)) continue; seen.add(key); out.push({ type: "all", list: shuffle(r, [...a, ...shuffle(r, no).slice(0, 6 - c)]), a }); } return out; }
  const H = shuffle(r, HOWS); return Array.from({ length: n }, (_, i) => (i % 2 ? { type: "how", ...H[i >> 1] } : yard(r)));
}

/* 자물쇠: 열쇠구멍을 덮은 껍데기 g을 식초로 녹인다. cup = 한 번에 붓는 양 */
export const LOCKS = [{ lv: 0, g: 4, cup: 25, max: 8 }, { lv: 1, g: 6, cup: 25, max: 9 }, { lv: 2, g: 9, cup: 50, max: 8, layer: [3, 3] }].map((q) => ({ ...q, answer: { n: Math.ceil(needV(q.g) / q.cup) } }));
