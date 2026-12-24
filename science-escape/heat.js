// 과학 방탈출 물질 방 1번 미션의 셈: 온도에 따라 굳는 먹을거리 · 달걀 속으로 들어가는 열 · 자른 모습. 그림 없이 셈만 한다.
// 굳는 온도(노른자 65도, 흰자 80도)는 책의 값과 같다. 열이 들어가는 빠르기는 이해를 돕는 모형 값이다: 20도인 달걀이 물의 온도에 점점 가까워지고, 바깥쪽 흰자가 안쪽 노른자보다 먼저 뜨거워진다.
import { shuffle } from "./optics.js?v=12";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const FOODS = { fish: { name: "생선살", t: 50 }, yolk: { name: "노른자", t: 65 }, white: { name: "흰자", t: 80 } }, ORDER = ["fish", "yolk", "white"];
export const TEMPS = Array.from({ length: 15 }, (_, i) => 30 + i * 5), CUPS = 8;
/** 뜨거운 물(100도) h컵과 찬물(20도)을 섞어 여덟 컵을 만들면 몇 도인가 */
export const mixed = (h) => (100 * h + 20 * (CUPS - h)) / CUPS;
export const isSet = (food, t) => t >= FOODS[food].t, setCount = (foods, t) => foods.filter((f) => isSet(f, t)).length;
/** 굳는 온도가 낮은 것부터 n개가 굳는 온도의 범위 [이상, 미만] */
export const range = (foods, n) => [n ? FOODS[foods[n - 1]].t : 0, n < foods.length ? FOODS[foods[n]].t : 101];
export const goalText = (foods, n) => (n === 0 ? "아무것도 굳지 않게" : n === foods.length ? `${foods.length === 2 ? "둘 다" : "셋 다"} 굳게` : `${foods.slice(0, n).map((f) => FOODS[f].name).join("와 ").replace("생선살와", "생선살과")}만 굳게`);

/* 게임 1 불 조절하기: 0 불을 움직이며 맞추기 · 1 먼저 생각하고 데우기 · 2 뜨거운 물과 찬물을 섞기(뜨거운 물은 가장 적게) */
export function boilPuzzle(lv, r, not = -1) {
  const foods = lv === 0 ? ["yolk", "white"] : ORDER; let n; do { n = int(r, lv === 2 ? 1 : 0, foods.length); } while (n === not); const [lo, hi] = range(foods, n);
  if (lv < 2) { const start = pick(r, TEMPS.filter((t) => t < lo - 5 || t >= hi + 5)); return { lv, ctl: "fire", foods, n, start, answer: TEMPS.filter((t) => t >= lo && t < hi) }; }
  const answer = Array.from({ length: CUPS + 1 }, (_, h) => h).filter((h) => mixed(h) >= lo && mixed(h) < hi); return { lv, ctl: "mix", foods, n, start: 0, need: answer[0], answer };
}

/* 게임 2 달걀 시계 */
export const WATERS = [50, 60, 70, 90, 100], TAU = { white: 3.6, yolk: 9 }, MAX = 30;
/** W도 물에 t분 담근 달걀의 흰자 · 노른자 온도(처음은 20도) */
export const inside = (part, W, t) => W - (W - 20) * Math.exp(-t / TAU[part]);
/** raw 덜 익음 · half 반숙 · spa 노른자만 익음 · hard 완숙. 반올림해서 굳는 온도가 되면 굳은 것으로 본다 */
export const whiteOf = (W, t) => { const x = inside("white", W, t); return x >= 79.5 ? "hard" : x >= 62 ? "soft" : "raw"; }, yolkOf = (W, t) => (inside("yolk", W, t) >= 64.5 ? "hard" : "raw");
export const eggOf = (W, t) => { const w = whiteOf(W, t) === "hard", y = yolkOf(W, t) === "hard"; return w && y ? "hard" : w ? "half" : y ? "spa" : "raw"; };
export const EGGS = { half: { name: "반숙 달걀", look: "흰자는 단단, 노른자는 주르륵" }, hard: { name: "완숙 달걀", look: "흰자도 노른자도 단단" }, spa: { name: "온천 달걀", look: "노른자만 단단, 흰자는 흐물흐물" }, raw: { name: "덜 익은 달걀", look: "흰자도 노른자도 흐물흐물" } };
/** 그 물에서 kind가 되는 분(1~30) */
export const minutes = (W, kind) => Array.from({ length: MAX }, (_, i) => i + 1).filter((t) => eggOf(W, t) === kind);
export function eggPuzzle(lv, r, not = "") {
  for (let i = 0; i < 900; i++) {
    const goal = pick(r, lv === 0 ? ["half", "hard"] : ["half", "hard", "spa"]); if (goal === not) continue;
    if (lv < 2) { const W = lv === 0 ? 100 : goal === "spa" ? 70 : pick(r, [90, 100]), answer = minutes(W, goal), start = pick(r, [1, 2, 14, 15, ...(lv ? [18, 28] : [])].filter((t) => !answer.includes(t))); if (!start) continue; return { lv, ctl: ["time"], W, goal, start, answer: { W, t: answer } }; }
    const list = shuffle(r, WATERS).slice(0, 3).sort((a, b) => a - b), ok = list.map((W) => [W, minutes(W, goal)]).filter(([, m]) => m.length); if (!ok.length || ok.length === 3) continue; const need = Math.min(...ok.map(([, m]) => m[0])), best = ok.find(([, m]) => m[0] === need); return { lv, ctl: ["water", "time"], list, W: list.find((w) => w !== best[0]), goal, start: 1, need, answer: { W: best[0], t: [need] } };
  }
  throw new Error("달걀 문제를 못 만들었다");
}

/* 게임 3 달걀 속 맞히기: 0 어떤 모습일까 · 1 어떻게 익혔을까 · 2 생활 속 이야기 */
export const WAYS = { half: [[100, 6], [100, 5], [90, 8]], hard: [[100, 12], [90, 15], [100, 10]], spa: [[70, 25], [70, 22], [70, 30]], raw: [[100, 2], [50, 25], [60, 20]] };
export const wayText = ([W, t]) => `${W === 100 ? "펄펄 끓는 100도" : `${W}도`} 물에 ${t}분`;
export const FEEL = { set: "굳어요", melt: "녹아요", same: "그대로예요" };
export const STORIES = [
  { t: "뜨거운 국물에 풀어 넣은 달걀물", a: "set", why: "달걀의 단백질이 열을 받아 굳어서 몽글몽글해져요." },
  { t: "달군 프라이팬 위에 올린 생선살", a: "set", why: "생선살의 단백질이 열을 받아 굳어서 하얗고 단단해져요." },
  { t: "김이 오르는 찜통에 넣은 달걀찜 그릇", a: "set", why: "달걀의 단백질이 천천히 굳어서 말랑한 찜이 돼요." },
  { t: "뜨거운 빵 위에 올린 버터", a: "melt", why: "버터의 기름은 따뜻해지면 녹아요. 단백질처럼 굳지 않아요." },
  { t: "햇볕이 드는 차 안에 둔 초콜릿", a: "melt", why: "초콜릿은 따뜻해지면 녹고, 식으면 다시 굳어요." },
  { t: "뜨거운 물에 담근 젤리", a: "melt", why: "젤리는 따뜻해지면 풀어져서 녹아요." },
  { t: "완숙 달걀을 냉장고에 넣어 식힐 때의 흰자", a: "same", why: "한 번 굳은 단백질은 식어도 처음처럼 흐르지 않아요." },
  { t: "따뜻한 국그릇에 넣은 두부", a: "same", why: "두부의 단백질은 이미 굳어 있어서 다시 녹지 않아요." }
];
export function sliceQuiz(lv, n, r) {
  if (lv === 2) return shuffle(r, STORIES).slice(0, n).map((j) => ({ type: "story", ...j }));
  const kinds = shuffle(r, ["half", "hard", "spa", "raw", pick(r, ["half", "spa"])]).slice(0, n);
  return kinds.map((a) => { const others = shuffle(r, Object.keys(EGGS).filter((k) => k !== a)).slice(0, 2), list = shuffle(r, [a, ...others]); return lv ? { type: "guess", a, list, ways: Object.fromEntries(list.map((k) => [k, pick(r, WAYS[k])])) } : { type: "see", a, list, way: pick(r, WAYS[a]) }; });
}
