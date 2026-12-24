// 에너지 방 5번(전파와 금속)의 셈. 그림 없이 셈만 한다.
// 이해를 돕는 모형: 유리는 그대로, 젖은 수건 한 장은 절반을 빨아들이고, 금속은 모두 튕긴다. 그물 구멍은 물결 길이의 절반보다 작으면 못 지나간다(진짜 전자레인지 문의 구멍은 1 mm쯤으로 훨씬 작다).
import { shuffle } from "../../optics.js?v=15";
const pick = (r, a) => a[Math.floor(r() * a.length)];
/** 가운데 판 다섯 가지. t = 젖은 수건 장수, metal = 금속판 */
export const WALLS = { glass: { name: "유리판", t: 0 }, t1: { name: "수건 1장", t: 1 }, t2: { name: "수건 2장", t: 2 }, t3: { name: "수건 3장", t: 3 }, metal: { name: "금속판", t: 0, metal: true } };
/** 전파 N개의 끝: 전화기에 닿은 수 · 수건에 스며든 수 · 되돌아온 수. metal이면 수건을 다 지난 뒤 금속에 튕겨 수건을 거꾸로 다시 지난다 */
export function send(N, t, metal = false) { const p = N / 2 ** t; if (!metal) return { hit: p, soak: N - p, back: 0 }; const b = p / 2 ** t; return { hit: 0, soak: N - b, back: b }; }
export const wallSend = (N, w) => send(N, WALLS[w].t, Boolean(WALLS[w].metal));

/* 게임 1 전파 보내기: 0 바로 보며 닿는 수 맞추기 · 1 먼저 생각하고(닿는 수 / 스며드는 수) · 2 수건을 가장 적게, 또는 금속에 튕겨 돌아오는 수 맞추기 */
export function wavePuzzle(lv, r, not = "") {
  for (;;) {
    let q; if (lv < 2) { const N = lv ? pick(r, [8, 16, 24, 32, 40]) : 16, ask = lv ? pick(r, ["hit", "soak", "hit"]) : "hit", w = pick(r, ask === "soak" ? ["t1", "t2", "t3"] : Object.keys(WALLS)); q = { lv, N, ask, goal: wallSend(N, w)[ask], answer: { w } }; }
    else if (r() < 0.5) { const N = pick(r, [16, 32, 48, 64]), lim = pick(r, [2, 3, 4, 5, 6, 7, 9, 10, 12, 15, 18, 20, 25, 30]); let t = 0; while (N / 2 ** t > lim) t++; if (t < 1 || t > 4) continue; q = { lv, N, ask: "few", goal: lim, max: 4, answer: { t } }; }
    else { const N = pick(r, [16, 32, 48, 64]), max = N === 64 ? 3 : 2, t = 1 + Math.floor(r() * max); q = { lv, N, ask: "echo", goal: N / 4 ** t, max, answer: { t } }; }
    if (JSON.stringify(q.answer) !== not) return q;
  }
}
/* 게임 2 그물 구멍: 구멍 h cm, 물결 길이 w cm */
export const HMAX = 9, passes = (h, w) => 2 * h >= w, block = (w) => Math.ceil(w / 2) - 1, open = (w) => Math.ceil(w / 2);
/** goal: block 막는 가장 큰 구멍 · open 지나가는 가장 작은 구멍 · both 긴 물결은 막고 짧은 물결은 보내기 */
export function meshPuzzle(lv, r, not = "") {
  for (;;) {
    let q; if (lv < 2) { const goal = pick(r, ["block", "open"]), w = 5 + Math.floor(r() * 13); q = { lv, goal, w, answer: { h: goal === "block" ? block(w) : open(w) } }; } else { const h = 1 + Math.floor(r() * 8); q = { lv, goal: "both", s: 2 * h - (h > 1 && r() < 0.5 ? 1 : 0), w: 2 * h + 1 + (r() < 0.5 ? 1 : 0), answer: { h } }; }
    if (JSON.stringify(q.answer) !== not && q.answer.h <= HMAX) return q;
  }
}
/* 게임 3 어떤 그릇에 담을까. ok = 넣어도 되고 데워진다 */
export const DISHES = {
  glass: { name: "유리그릇", ok: true, why: "전파가 유리를 지나서 밥에 닿아요." }, china: { name: "도자기 그릇", ok: true, why: "전파가 도자기를 지나서 밥에 닿아요." }, plastic: { name: "전자레인지용 플라스틱 통", short: "전용 플라스틱", ok: true, why: "전파가 플라스틱을 지나요. 전자레인지에 쓸 수 있다는 표시를 꼭 봐요." }, mug: { name: "도자기 컵", ok: true, why: "전파가 컵을 지나서 속까지 닿아요." }, baby: { name: "유리병", ok: true, why: "전파가 유리를 지나요. 뚜껑은 열고 데워요." },
  steel: { name: "금속 그릇", ok: false, why: "금속이 전파를 튕겨요. 불꽃이 튈 수도 있어요." }, pot: { name: "양은 냄비", ok: false, why: "냄비도 금속이라 전파를 튕겨요." }, foil: { name: "포일로 싼 고구마", short: "포일 싼 고구마", ok: false, why: "포일도 얇은 금속이에요. 뾰족한 끝에서 불꽃이 튈 수 있어요." }, can: { name: "통조림 캔", ok: false, why: "캔은 금속이라 전파가 속까지 못 들어가요." }, gold: { name: "금테 두른 접시", short: "금테 접시", ok: false, why: "반짝이는 금테도 금속이라 불꽃이 튈 수 있어요." }, spoon: { name: "숟가락 꽂은 컵", ok: false, why: "금속 숟가락에서 불꽃이 튈 수 있어요." }
};
/** 전화가 되는 곳과 안 되는 곳. cut = 전파가 막힌다 */
export const PLACES = {
  lift: { name: "문 닫힌 승강기", cut: true, why: "둘레가 모두 금속이라 전파가 튕겨요." }, box: { name: "문 닫힌 금속 창고", cut: true, why: "금속 벽이 전파를 튕겨요." }, wrap: { name: "포일로 싼 전화기", cut: true, why: "포일도 금속이라 전파를 튕겨요." }, tin: { name: "금속 과자 통 속", cut: true, why: "금속 통이 전파를 튕겨요." }, sea: { name: "깊은 바닷속", cut: true, why: "바닷물이 전파를 빨아들여요." },
  green: { name: "유리 온실 안", cut: false, why: "전파가 유리를 지나가요." }, tent: { name: "천막 텐트 안", cut: false, why: "전파가 천을 지나가요." }, carton: { name: "종이 상자 속", cut: false, why: "전파가 종이를 지나가요." }, bin: { name: "플라스틱 통 속", cut: false, why: "전파가 플라스틱을 지나가요." }, hut: { name: "나무 놀이집 안", cut: false, why: "전파가 마른 나무를 거의 다 지나가요." }
};
export const FATE = { pass: "그대로 지나가요", soak: "물에 스며들어요", bounce: "튕겨 나와요" };
export const SAYS = [
  { t: "창문을 꼭 닫아도 방 안에서 전화가 잘 돼요", on: "유리창에 온 전파", a: "pass", why: "전파는 유리를 지나가요." }, { t: "도자기 그릇에 담은 국이 뜨거워졌어요", on: "도자기 그릇에 온 전파", a: "pass", why: "전파가 그릇을 지나서 국에 닿았어요." }, { t: "플라스틱 통에 넣은 전화기도 벨이 울려요", on: "플라스틱에 온 전파", a: "pass", why: "전파는 플라스틱을 지나가요." },
  { t: "촉촉한 빵이 마른 빵보다 빨리 데워져요", on: "빵 속의 물에 온 전파", a: "soak", why: "물이 전파를 빨아들여 뜨거워져요." }, { t: "전자레인지에 넣은 국이 뜨거워졌어요", on: "국물에 온 전파", a: "soak", why: "국물 속의 물이 전파를 빨아들여요." }, { t: "깊은 바닷속 잠수함에서는 전화가 안 돼요", on: "바닷물에 온 전파", a: "soak", why: "바닷물이 전파를 빨아들여서 멀리 못 가요." },
  { t: "포일로 꼭 싼 전화기에는 전화가 안 와요", on: "포일에 온 전파", a: "bounce", why: "포일은 얇은 금속이라 전파를 튕겨요." }, { t: "전자레인지 속 벽은 모두 금속이에요", on: "금속 벽에 온 전파", a: "bounce", why: "벽에서 튕긴 전파가 음식 쪽으로 다시 가요." }, { t: "승강기 문이 닫히자 전화가 끊겼어요", on: "금속 문에 온 전파", a: "bounce", why: "금속 문이 전파를 튕겨요." }
];
export function dishQuiz(lv, n, r) {
  const good = shuffle(r, Object.keys(DISHES).filter((k) => DISHES[k].ok)), bad = shuffle(r, Object.keys(DISHES).filter((k) => !DISHES[k].ok));
  if (lv === 0) return shuffle(r, ["yes", "yes", "no", "no", r() < 0.5 ? "yes" : "no"]).slice(0, n).map((a) => ({ type: "one", dish: (a === "yes" ? good : bad).pop(), a }));
  if (lv === 1) return Array.from({ length: n }, () => { const k = 2 + Math.floor(r() * 2), a = shuffle(r, bad).slice(0, k), b = shuffle(r, good).slice(0, 5 - k); return { type: "all", list: shuffle(r, [...a, ...b]), a }; });
  const S = shuffle(r, SAYS), cut = Object.keys(PLACES).filter((k) => PLACES[k].cut), free = Object.keys(PLACES).filter((k) => !PLACES[k].cut);
  return Array.from({ length: n }, (_, i) => { if (i % 2 === 0) return { type: "say", ...S[i >> 1] }; const k = 2 + Math.floor(r() * 2), a = shuffle(r, cut).slice(0, k), b = shuffle(r, free).slice(0, 5 - k); return { type: "place", list: shuffle(r, [...a, ...b]), a }; });
}
/* 자물쇠 배 속의 밥: 처음 온도에서 10초마다 per도씩 따뜻해진다(모형 값) */
export const rice = (t0, per, sec) => t0 + per * sec / 10, needSec = (t0, per, goal) => Math.ceil((goal - t0) / per) * 10;
