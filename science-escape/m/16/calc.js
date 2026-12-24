// 물질 방 6번(과냉각)의 셈. 그림 없이 셈만 한다.
// 얼음 1 g이 생길 때 나오는 열은 물 80 g을 1도 올린다. 그래서 0도보다 d도 차가운 물 M g을 건드리면 M × d ÷ 80 g이 언다(실제 값에 가깝다).
// 물이 식는 빠르기, 저절로 어는 온도, 바람 칸 수, 손난로가 따뜻한 시간은 이해를 돕는 모형 값이다.
import { shuffle } from "../../optics.js?v=27";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const LATENT = 80, MAXD = 12, NAMES = ["가", "나", "다"], ice = (M, d) => M * d / LATENT, least = (M, goal) => Math.ceil(goal * LATENT / M - 1e-9);
/** 온도 글: 영하 5도 · 0도 · 3도 */
export const deg = (t) => (t < 0 ? `영하 ${-t}도` : `${t}도`);

/* 게임 1 조용히 차갑게: 찬바람 u칸이면 T0 − per × u 도. 0 온도계 보고 · 1 가린 온도계, 바람 칸 세기 · 2 작은 병(한 칸에 2도)과 큰 병(1도)을 함께 */
export const SAFE = 0.72, tempAt = (T0, per, u) => T0 - per * u;
export const COUNT = [1, 2, 4, 5, 6, 7, 8, 9, 10].flatMap((T0) => [2, 3].flatMap((per) => [2, 3, 4, 5, 6, 7, 8, 9].map((g) => ({ T0, per, g, u: (T0 + g) / per })))).filter((q) => q.u % 1 === 0 && q.u >= 3 && q.u <= 7);
export const TWO = [1, 2, 3, 4].flatMap((T0) => [1, 2, 3].map((g) => ({ T0, g, L: T0 + 2 * g + 3 }))).filter((q) => q.L <= MAXD);
export function chillPuzzle(lv, r) {
  if (lv === 0) { const T0 = int(r, 2, 5), g = int(r, 3, 8); return { lv, type: "see", T0, per: 1, goal: -g, limit: -MAXD, answer: { u: T0 + g } }; }
  if (lv === 1) { const q = pick(r, COUNT); return { lv, type: "count", T0: q.T0, per: q.per, goal: -q.g, limit: -MAXD, answer: { u: q.u } }; }
  const q = pick(r, TWO); return { lv, type: "two", T0: q.T0, per: 1, goal: -q.g, limit: -q.L, answer: { u: q.T0 + q.g + 0.6 } };
}
/** 작은 병 · 큰 병이 함께 알맞은가 */
export const twoOk = (q, u) => tempAt(q.T0, 1, u) <= q.goal + 0.02 && tempAt(q.T0, 2, u) > q.limit;

/* 게임 2 톡 건드리기 */
export const MASS = [400, 800, 1200], ODD = [240, 320, 480, 560];
export const SEEDS = { tap: "톡 치기", ice: "얼음 조각 넣기", dust: "먼지 한 톨 넣기" }, CALM = { still: "가만히 두기", look: "가만히 보기" }, ACTS = { ...SEEDS, ...CALM };
/** 얼기 시작하는가: 0도보다 차갑고, 씨앗이 생기는 일을 했을 때 */
export const starts = (T, act) => T < 0 && act in SEEDS;
export const whyNot = (T, act) => (T >= 0 ? `${deg(T)}라서 얼음이 생겨도 자라지 못해요.` : act in SEEDS ? "영하이고 씨앗도 생겨서 얼어요." : "영하지만 씨앗이 없어서 물로 있어요.");
export function allQuiz(r) {
  for (;;) { const S = Object.keys(SEEDS), N = Object.keys(CALM), cold = () => -int(r, 6, 11), warm = () => int(r, 1, 6), a = 2 + (r() < 0.4 ? 1 : 0), L = [...shuffle(r, S).slice(0, a).map((k) => ({ T: cold(), act: k })), { T: cold(), act: pick(r, N) }, ...shuffle(r, S).slice(0, 4 - a).map((k) => ({ T: warm(), act: k }))]; if (new Set(L.map((x) => x.T)).size < 5) continue; const list = shuffle(r, L).map((x, i) => ({ ...x, id: `c${i}` })); return { type: "all", list, a: list.filter((x) => starts(x.T, x.act)).map((x) => x.id), answer: { d: -1 } }; }
}
export function whichQuiz(r) { for (;;) { const T = [-int(r, 3, 10), int(r, 1, 9), int(r, 1, 9)]; if (T[1] === T[2]) continue; const list = shuffle(r, T); return { type: "which", list, a: list.findIndex((t) => t < 0), answer: { d: list.join() } }; } }
export function seedPuzzle(lv, r, i = 0) {
  if (lv === 0) { if (i % 2 === 0) return whichQuiz(r); const d = pick(r, [2, 4, 6, 8, 10]); return { lv, type: "ice", live: true, M: 800, goal: ice(800, d), answer: { d } }; }
  if (lv === 1) { if (i % 2) return allQuiz(r); const M = pick(r, MASS), d = int(r, 3, 11); return { lv, type: "ice", M, goal: ice(M, d), answer: { d } }; }
  if (i % 3 === 1) return allQuiz(r); if (i % 3 === 2) { const d = pick(r, [4, 5, 6, 8, 10]), k = int(r, 3, 9); return { lv, type: "mass", d, goal: d * k, answer: { M: k * 80 } }; }
  for (;;) { const M = pick(r, ODD), goal = int(r, 10, 70), d = least(M, goal); if (goal % (M / 80) === 0 || d < 4 || d > 11) continue; return { lv, type: "least", M, goal, answer: { d } }; }
}

/* 게임 3 손난로 다루기: 여섯 단계가 돌고 돈다 */
export const STAGE = {
  press: { t: "금속 단추를 똑딱 눌러요", from: "맑고 말랑말랑하게 식은 손난로예요" }, grow: { t: "하얗게 굳으면서 따뜻해져요", from: "방금 단추를 똑딱 눌렀어요" }, cool: { t: "다 식어도 딱딱한 채로 있어요", from: "하얗게 굳어서 지금 따뜻해요" },
  boil: { t: "어른이 뜨거운 물에 넣어요", from: "다 식어서 딱딱한 손난로예요" }, melt: { t: "알갱이가 모두 녹아 맑아져요", from: "어른이 뜨거운 물에 막 넣었어요" }, rest: { t: "건드리지 않고 조용히 식혀요", from: "모두 녹아서 맑고 뜨거워요" }
};
export const CYCLE = Object.keys(STAGE), after = (s, k) => Array.from({ length: k }, (_, i) => CYCLE[(CYCLE.indexOf(s) + i) % 6]), before = (s) => CYCLE[(CYCLE.indexOf(s) + 5) % 6];
export const PAIRS = [
  { t: "손난로에 한 일과 일어난 일", l: ["단추를 똑딱 눌러요", "하얗게 굳어요", "어른이 뜨거운 물에 넣어요", "조용히 식혀요"], r: ["첫 알갱이가 생겨요", "열이 나와 따뜻해져요", "알갱이가 다시 녹아요", "녹은 채로 차가워져요"] },
  { t: "찬물과 손난로의 닮은 점", l: ["영하인데 안 언 물", "병을 톡 쳐요", "얼음이 확 퍼져요", "0도로 올라가요"], r: ["식었는데 안 굳은 손난로", "단추를 똑딱 눌러요", "하얀 알갱이가 확 퍼져요", "50도쯤으로 올라가요"] },
  { t: "모습과 온도", l: ["방에 두고 아직 안 누른 손난로", "막 하얗게 굳은 손난로", "손난로를 녹이는 끓는 물", "얼음이 막 퍼진 물"], r: ["20도쯤", "50도쯤", "100도쯤", "0도"] }
];
export const FIXES = [
  { t: "단추를 눌러도 안 굳어요. 끓인 뒤라 아직 뜨거워요", a: "다 식은 뒤에 누르기", no: ["단추를 더 세게 누르기", "뜨거운 물에 다시 넣기"], why: "뜨거우면 알갱이가 생겨도 다시 녹아요." },
  { t: "끓인 손난로가 식으면서 저절로 굳었어요. 하얀 알갱이가 조금 남아 있었대요", a: "알갱이가 하나도 없게 녹이기", no: ["남은 알갱이째 더 빨리 식히기", "식는 동안 자주 주무르기"], why: "남은 알갱이가 씨앗이 되어서 저절로 굳어요." },
  { t: "가방 속에서 손난로가 혼자 굳어 버렸어요", a: "단추가 안 눌리게 통에 담기", no: ["단추를 미리 눌러 두기", "무거운 책 밑에 넣기"], why: "가방 속에서 단추가 눌리면 첫 알갱이가 생겨요." },
  { t: "다 쓴 손난로가 딱딱해요. 내일 또 쓰고 싶어요", a: "어른이 뜨거운 물에 녹이기", no: ["손으로 꾹꾹 주무르기", "단추를 한 번 더 누르기"], why: "뜨거워야 알갱이가 다시 물에 녹아요." },
  { t: "손난로가 찢어져서 속에 든 물이 새요", a: "쓰지 않고 어른에게 주기", no: ["새는 물을 맛보기", "테이프를 붙여 다시 끓이기"], why: "입이나 눈에 닿으면 안 돼요. 만졌다면 손을 씻어요." }
];
export const PLANS = [50, 65, 70, 80, 90, 100, 110, 130, 140].flatMap((T) => [15, 20, 25, 30, 40].map((w) => ({ T, w, n: Math.ceil(T / w) }))).filter((q) => q.n >= 3 && q.n <= 6 && q.T % q.w);
export function handQuiz(lv, n, r) {
  const F = shuffle(r, FIXES), Q = shuffle(r, PAIRS), S = shuffle(r, CYCLE), L = shuffle(r, PLANS), order = (s, k) => { let cards; do cards = shuffle(r, after(s, k)); while (cards.join() === after(s, k).join()); return { type: "order", from: s, cards, answer: { order: after(s, k) } }; }, match = (p) => { let right; do right = shuffle(r, [0, 1, 2, 3]); while (right.some((v, i) => v === i)); return { type: "match", ...p, right, answer: { pairs: [0, 1, 2, 3] } }; };
  return Array.from({ length: n }, (_, i) => { if (lv === 0) return order(S[i % 6], 4); if (lv === 1) return i % 2 ? order(S[i % 6], 5) : match(Q[(i / 2) % 3]); if (i % 3 === 0) { const f = F[i % 5]; return { type: "fix", ...f, list: shuffle(r, [f.a, ...f.no]) }; } if (i % 3 === 1) { const p = L[i]; return { type: "plan", T: p.T, w: p.w, answer: { n: p.n } }; } return order(S[i % 6], 6); });
}

/* 물 자물쇠: 물 M g을 영하 d도로 조용히 식혀 톡 치면 얼음이 생긴다. goal g이 되어야 고리를 민다. 어려움은 가장 덜 차갑게 */
export const LOCKS = [{ M: 800, goal: 60 }, { M: 400, goal: 40 }, { M: 240, goal: 28 }].map((q) => ({ ...q, per: q.M / LATENT, answer: { d: least(q.M, q.goal) } }));
