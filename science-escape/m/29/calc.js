// 지구와 생명 방 9번(열매)의 셈과 문제. 그림 없이 내용만 있다.
// 수박 · 오이 · 참외 · 호박은 씨방과 꽃받기가 붙어서 자라 책마다 참열매로도 헛열매로도 적는다. 그래서 참열매 · 헛열매 문제에는 내지 않는다(real: null). 바나나 · 파인애플 · 딸기는 과일 · 열매채소 문제에 내지 않는다(plant: null).
import { shuffle } from "../../optics.js?v=23";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const FRUITS = {
  persim: { name: "감", real: true, plant: "tree", seed: null }, peach: { name: "복숭아", real: true, plant: "tree", seed: "one" }, mandarin: { name: "귤", real: true, plant: "tree", seed: null }, plum: { name: "자두", real: true, plant: "tree", seed: "one" }, cherry: { name: "앵두", real: true, plant: "tree", seed: "one" }, grape: { name: "포도", real: true, plant: "tree", seed: null },
  apple: { name: "사과", real: false, plant: "tree", seed: "many" }, pear: { name: "배", real: false, plant: "tree", seed: "many" }, fig: { name: "무화과", real: false, plant: "tree", seed: null }, berry: { name: "딸기", real: false, plant: null, seed: null },
  tomato: { name: "토마토", real: true, plant: "grass", seed: "many" }, pepper: { name: "고추", real: true, plant: "grass", seed: "many" }, eggplant: { name: "가지", real: true, plant: "grass", seed: "many" }, melon: { name: "수박", real: null, plant: "grass", seed: "many" }, cucumber: { name: "오이", real: null, plant: "grass", seed: "many" }, chamoe: { name: "참외", real: null, plant: "grass", seed: "many" }, pumpkin: { name: "호박", real: null, plant: "grass", seed: "many" }
}, FKEYS = Object.keys(FRUITS);
/** 받침에 맞는 조사 */
export const josa = (w, pair) => { const [a, b] = pair.split("/"), c = (w.charCodeAt(w.length - 1) - 0xac00) % 28; return w + (c ? a : b); };
/** 나누는 약속 셋. of(k) → "L" · "R" · null(이 약속으로는 묻지 않는다) */
export const RULES = {
  real: { ask: "먹는 곳이 <b>씨방</b>이면 참열매, <b>꽃받기</b>면 헛열매예요.", plain: "먹는 곳이 씨방이 자란 것이면 참열매, 꽃받기가 자란 것이면 헛열매", L: "참열매", R: "헛열매", how: "먹는 곳이 자란 자리", of: (k) => (FRUITS[k].real === null ? null : FRUITS[k].real ? "L" : "R"), tag: (k) => (FRUITS[k].real ? "먹는 곳은 씨방" : "먹는 곳은 꽃받기"), why: (k) => `${josa(FRUITS[k].name, "은/는")} ${FRUITS[k].real ? "씨방이 자란 참열매" : k === "fig" ? "꽃받기가 주머니처럼 자란 헛열매" : k === "berry" ? "꽃받기가 부푼 헛열매" : "씨방 둘레의 꽃받기가 자란 헛열매"}예요.` },
  plant: { ask: "오늘의 약속은 <b>나무</b>에서 열리면 과일, <b>한해살이 풀</b>에서 열리면 열매채소예요.", plain: "나무에서 열리면 과일, 한해살이 풀에서 열리면 열매채소", L: "과일", R: "열매채소", how: "나무인지 풀인지", of: (k) => (FRUITS[k].plant === null ? null : FRUITS[k].plant === "tree" ? "L" : "R"), tag: (k) => (k === "grape" ? "덩굴나무에서 열려요" : FRUITS[k].plant === "tree" ? "나무에서 열려요" : "한해살이 풀에서 열려요"), why: (k) => `${josa(FRUITS[k].name, "은/는")} ${k === "grape" ? "여러 해 사는 덩굴나무" : FRUITS[k].plant === "tree" ? "여러 해 사는 나무" : "해마다 새로 심는 풀"}에서 열려요.` },
  seed: { ask: "반으로 잘랐을 때 큰 씨가 <b>하나</b>인지, 씨가 <b>여러 개</b>인지 봐요.", plain: "큰 씨가 하나인지, 씨가 여러 개인지", L: "씨 하나", R: "씨 여러 개", how: "씨의 수", of: (k) => (FRUITS[k].seed === null ? null : FRUITS[k].seed === "one" ? "L" : "R"), tag: (k) => (FRUITS[k].seed === "one" ? "큰 씨가 하나" : "씨가 여러 개"), why: (k) => `${josa(FRUITS[k].name, "은/는")} ${FRUITS[k].seed === "one" ? "가운데에 크고 단단한 씨가 하나" : "속에 작은 씨가 여러 개"} 있어요.` }
}, RKEYS = Object.keys(RULES);

/* 게임 1 꽃에서 열매로 */
export const PART = { petal: "꽃잎", stamen: "수술", stigma: "암술머리", ovary: "씨방", ovule: "밑씨", base: "꽃받기", sepal: "꽃받침", pistil: "암술" };
/** see = 열매에서 반짝이는 곳(rig의 부분 이름) · a = 꽃에서 누를 곳 · lv = 나오기 시작하는 단계 */
export const ASKS = [
  { f: "persim", see: "ovary", what: "감의 달콤한 주황색 살", a: "ovary", lv: 0, why: "감의 살은 씨방이 자란 것이에요. 그래서 참열매예요." },
  { f: "persim", see: "ovule", what: "감의 씨", a: "ovule", lv: 0, why: "씨방 속의 밑씨가 자라서 씨가 돼요." },
  { f: "persim", see: "sepal", what: "감 꼭지에 붙은 잎 네 장", a: "sepal", lv: 1, why: "꽃을 받치던 꽃받침이 감 꼭지에 그대로 남았어요." },
  { f: "tomato", see: "ovary", what: "토마토의 빨간 살", a: "ovary", lv: 0, why: "토마토의 살은 씨방이 자란 것이에요." },
  { f: "tomato", see: "ovule", what: "토마토 속의 작은 씨들", a: "ovule", lv: 0, why: "밑씨가 여러 개라서 씨도 여러 개예요." },
  { f: "tomato", see: "sepal", what: "토마토 꼭지의 초록 잎", a: "sepal", lv: 1, why: "꽃받침이 꼭지에 초록 별처럼 남았어요." },
  { f: "peach", see: "ovary", what: "복숭아의 달콤한 살", a: "ovary", lv: 0, why: "복숭아의 살은 씨방의 벽이 두꺼워진 것이에요." },
  { f: "peach", see: "stone", what: "복숭아 가운데의 딱딱한 껍데기", a: "ovary", lv: 2, why: "씨방 벽의 가장 안쪽이 딱딱해진 것이에요. 진짜 씨는 그 속에 있어요." },
  { f: "berry", see: "base", what: "딸기의 빨간 살", a: "base", lv: 0, why: "암술을 받치던 꽃받기가 부푼 것이에요. 그래서 헛열매예요." },
  { f: "berry", see: "pistil", what: "딸기 겉에 박힌 알갱이", a: "pistil", lv: 0, why: "암술 하나가 알갱이 하나가 돼요. 알갱이가 작은 열매예요." },
  { f: "berry", see: "sepal", what: "딸기 꼭지의 초록 잎", a: "sepal", lv: 1, why: "꽃을 받치던 꽃받침이 꼭지에 남았어요." },
  { f: "apple", see: "base", what: "사과의 아삭한 살", a: "base", lv: 1, why: "씨방을 둘러싼 꽃받기가 자란 것이에요. 그래서 헛열매예요." },
  { f: "apple", see: "ovary", what: "사과 가운데의 단단한 속", a: "ovary", lv: 2, why: "우리가 남기는 사과 속이 씨방이 자란 곳이에요." },
  { f: "apple", see: "ovule", what: "사과의 갈색 씨", a: "ovule", lv: 1, why: "씨방 속의 밑씨가 자라서 씨가 돼요." },
  { f: "persim", see: null, what: "", ask: "꽃가루받이가 되려면 꽃가루가 꽃의 어디에 닿아야 할까요?", a: "stigma", lv: 0, why: "꽃가루가 끈끈한 암술머리에 붙으면 꽃가루받이가 돼요." },
  { f: "tomato", see: null, what: "", ask: "노란 꽃가루를 만드는 곳은 꽃의 어디일까요?", a: "stamen", lv: 0, why: "수술 끝의 주머니에서 꽃가루가 만들어져요." },
  { f: "berry", see: null, what: "", ask: "딸기가 자라기 시작하면 시들어 떨어지는 하얀 곳은 어디일까요?", a: "petal", lv: 1, why: "꽃잎은 벌을 부르는 일을 마치고 떨어져요." }
];
export const askText = (q) => q.ask || `${josa(q.what, "은/는")} 꽃의 어디가 자란 것일까요?`;
export const CHAINS = [
  { f: "persim", ask: "감꽃이 감이 되는 차례대로 눌러요.", name: "감꽃이 감이 되는", list: ["벌이 암술머리에 꽃가루를 옮겨요", "꽃잎이 시들어 떨어져요", "초록색 씨방이 점점 커져요", "주황색으로 익고 속에 씨가 있어요"] },
  { f: "berry", ask: "딸기꽃이 딸기가 되는 차례대로 눌러요.", name: "딸기꽃이 딸기가 되는", list: ["벌이 많은 암술에 꽃가루를 옮겨요", "꽃잎이 떨어지고 초록 꽃받기가 보여요", "꽃받기가 연두색으로 점점 부풀어요", "빨갛게 익고 겉에 알갱이가 남아요"] }
];
export const SAYS = [
  { t: "딸기 겉의 알갱이 하나하나가 작은 열매예요", a: "yes", why: "암술 하나가 자란 작은 열매예요. 진짜 씨는 그 속에 들어 있어요." },
  { t: "딸기의 빨간 살은 씨방이 자란 것이에요", a: "no", why: "빨간 살은 암술을 받치던 꽃받기가 부푼 것이에요." },
  { t: "감은 씨방이 자란 참열매예요", a: "yes", why: "씨방이 자라서 달콤한 살이 되고, 밑씨는 씨가 돼요." },
  { t: "꽃잎이 커져서 열매의 살이 돼요", a: "no", why: "꽃잎은 시들어 떨어져요. 씨방이나 꽃받기가 자라요." },
  { t: "사과의 살은 대부분 꽃받기가 자란 것이에요", a: "yes", why: "씨방은 가운데의 단단한 속이 되고, 둘레의 꽃받기가 살이 돼요." },
  { t: "꽃가루받이는 벌이나 바람이 도와주기도 해요", a: "yes", why: "벌, 나비, 바람, 새, 사람의 붓이 꽃가루를 옮겨 줘요." },
  { t: "밑씨가 자라면 씨가 돼요", a: "yes", why: "씨방 속의 밑씨가 씨가 되고, 씨방은 열매가 돼요." },
  { t: "토마토는 채소라서 열매가 아니에요", a: "no", why: "토마토도 꽃이 지고 씨방이 자란 열매예요. 채소라고 부르는 것은 사람들의 약속이에요." },
  { t: "헛열매는 먹을 수 없는 가짜 열매예요", a: "no", why: "씨방이 아닌 곳이 자란 열매를 부르는 이름이에요. 사과와 딸기도 헛열매예요." },
  { t: "딸기꽃 한 송이에는 암술이 아주 많아요", a: "yes", why: "암술이 많아서 딸기 하나에 알갱이가 많이 박혀 있어요." }
];
export function askPuzzle(lv, r, used = []) { const L = ASKS.map((q, i) => ({ ...q, i })).filter((q) => q.lv <= lv && !(lv === 2 && q.lv === 0 && r() < 0.6) && !used.includes(q.i)); const q = pick(r, L); return { type: "part", lv, ...q, answer: { part: q.a } }; }
export const chainPuzzle = (i, r) => { for (;;) { const show = shuffle(r, [0, 1, 2, 3]); if (show.join() !== "0,1,2,3") return { type: "chain", i, show, answer: { order: [0, 1, 2, 3].map((k) => show.indexOf(k)) } }; } };
export function bloomQuiz(lv, n, r) {
  const S = shuffle(r, SAYS), used = [], K = [["part", "part", "chain", "part", "say"], ["part", "say", "part", "chain", "part"], ["part", "chain", "part", "say", "part"]][lv], c0 = r() < 0.5 ? 0 : 1; let k = 0;
  return Array.from({ length: n }, (_, i) => { const t = K[i % 5]; if (t === "say") return { type: "say", ...S[k++ % S.length] }; if (t === "chain") return chainPuzzle((c0 + Math.floor(i / 5)) % 2, r); const q = askPuzzle(lv, r, used); used.push(q.i); if (used.length > 6) used.shift(); return q; });
}

/* 게임 2 열매 나눠 담기 */
export function sortPuzzle(lv, r, rule = pick(r, RKEYS)) {
  const n = lv ? 5 : 4, R = RULES[rule]; for (;;) { const list = shuffle(r, FKEYS.filter((k) => R.of(k))).slice(0, n), side = list.map(R.of), l = side.filter((x) => x === "L").length; if (l < 1 || l > n - 1 || (lv === 1 && (l < 2 || l > n - 2))) continue; return { type: "sort", lv, rule, list, answer: { side } }; }
}
export const COMBO = [
  { t: "씨방이 자란 <b>참열매</b>", c: { real: true }, lv: 1 }, { t: "꽃받기가 자란 <b>헛열매</b>", c: { real: false }, lv: 1 }, { t: "<b>한해살이 풀</b>에서 열리는 열매", c: { plant: "grass" }, lv: 1 }, { t: "<b>나무</b>에서 열리는 열매", c: { plant: "tree" }, lv: 1 }, { t: "<b>큰 씨가 하나</b>인 열매", c: { seed: "one" }, lv: 1 },
  { t: "<b>나무</b>에서 열리는 <b>헛열매</b>", c: { plant: "tree", real: false }, lv: 2 }, { t: "<b>한해살이 풀</b>에서 열리는 <b>참열매</b>", c: { plant: "grass", real: true }, lv: 2 }, { t: "<b>큰 씨가 하나</b>인 <b>참열매</b>", c: { seed: "one", real: true }, lv: 2 }, { t: "<b>나무</b>에서 열리고 <b>씨가 여러 개</b>인 열매", c: { plant: "tree", seed: "many" }, lv: 2 }
];
/** 맞으면 true, 틀리면 false, 이 열매로는 묻지 않는 것이 섞였으면 null */
export const fits = (k, c) => { const v = Object.entries(c).map(([a, b]) => (FRUITS[k][a] === null ? null : FRUITS[k][a] === b)); return v.includes(false) ? false : v.includes(null) ? null : true; };
export function allPuzzle(lv, r) { for (;;) { const q = pick(r, COMBO.filter((x) => x.lv === lv)), yes = shuffle(r, FKEYS.filter((k) => fits(k, q.c) === true)), no = shuffle(r, FKEYS.filter((k) => fits(k, q.c) === false)), n = Math.min(yes.length, int(r, 2, 3)), list = shuffle(r, [...yes.slice(0, n), ...no.slice(0, 6 - n)]); if (list.length < 6) continue; return { type: "all", lv, ...q, list, a: list.filter((k) => fits(k, q.c)), answer: { a: list.filter((k) => fits(k, q.c)) } }; } }
/** 담긴 모습을 보고 약속 알아맞히기: 세 약속 가운데 하나만 맞아야 한다 */
export function rulePuzzle(r) { for (;;) { const rule = pick(r, RKEYS), R = RULES[rule], all = shuffle(r, FKEYS.filter((k) => k !== "fig")), L = all.filter((k) => R.of(k) === "L").slice(0, 3), Rr = all.filter((k) => R.of(k) === "R").slice(0, 3); if (L.length < 3 || Rr.length < 3) continue; const ok = RKEYS.filter((q) => { const x = new Set(L.map(RULES[q].of).filter(Boolean)), y = new Set(Rr.map(RULES[q].of).filter(Boolean)); return x.size < 2 && y.size < 2 && !(x.size && y.size && [...x][0] === [...y][0]); }); if (ok.length !== 1) continue; return { type: "rule", rule, L, R: Rr, a: rule }; } }
export function sortQuiz(lv, n, r) { const K = [["sort", "sort", "sort", "sort", "sort"], ["sort", "all", "sort", "all", "sort"], ["rule", "all", "sort", "all", "rule"]][lv], ro = shuffle(r, RKEYS); let k = 0, last = ""; return Array.from({ length: n }, (_, i) => { const t = K[i % 5]; if (t === "sort") return sortPuzzle(lv, r, ro[k++ % 3]); for (;;) { const q = t === "all" ? allPuzzle(lv, r) : rulePuzzle(r), s = q.t || q.rule; if (s === last) continue; last = s; return q; } }); }

/* 게임 3 꽃가루 붓질: 앞쪽 암술 15개. 왼쪽 6 · 오른쪽 6 · 끝 3. 꽃가루를 받은 암술 둘레의 꽃받기만 부푼다(이해를 돕는 모형) */
export const PIS = [[-0.62, 0.16], [-0.22, 0.14], [0.22, 0.14], [0.62, 0.16], [-0.68, 0.38], [-0.24, 0.36], [0.24, 0.36], [0.68, 0.38], [-0.56, 0.58], [-0.2, 0.58], [0.2, 0.58], [0.56, 0.58], [-0.2, 0.79], [0.2, 0.79], [0, 0.95]];   // [왼쪽 오른쪽 −1~1, 꼭지 0 ~ 끝 1]
export const ZONE = { L: [0, 1, 4, 5, 8, 9], R: [2, 3, 6, 7, 10, 11], T: [12, 13, 14] }, ZN = { L: "왼쪽", R: "오른쪽", T: "끝" }, zoneOf = (i) => Object.keys(ZONE).find((z) => ZONE[z].includes(i)), ids = (z) => [...z].flatMap((k) => ZONE[k]).sort((a, b) => a - b), rest = (list) => PIS.map((_, i) => i).filter((i) => !list.includes(i));
export const SHAPES = ["LRT", "RT", "LT", "LR", "L", "R"], shapeName = (z) => ({ LRT: "통통한 딸기", RT: "왼쪽이 홀쭉한 딸기", LT: "오른쪽이 홀쭉한 딸기", LR: "끝이 홀쭉한 딸기", L: "왼쪽만 통통한 딸기", R: "오른쪽만 통통한 딸기" }[z]);
export function paintPuzzle(lv, r, not = "") { for (;;) { const z = pick(r, lv ? ["RT", "LT", "LR", "L", "R"] : ["LRT", "RT", "LT", "LR"]); if (z === not) continue; return { type: "paint", lv, want: z, pre: [], answer: { dab: ids(z) } }; } }
/** 벌이 먼저 다녀간 꽃: 빠진 암술을 채워 통통하게 */
export function fillPuzzle(r) { const pre = shuffle(r, PIS.map((_, i) => i)).slice(0, int(r, 6, 9)).sort((a, b) => a - b); return { type: "fill", want: "LRT", pre, answer: { dab: rest(pre) } }; }
/** 그냥 두면 될 모양만 보고, 모자란 암술에만 딱 맞게 */
export function needPuzzle(r, not = "") { for (;;) { const z = pick(r, ["RT", "LT", "LR", "L", "R"]); if (z === not) continue; const dab = rest(ids(z)); return { type: "need", want: "LRT", as: z, pre: ids(z), hide: true, limit: dab.length, answer: { dab } }; } }
export function guessPuzzle(lv, r, not = "") { for (;;) { const z = pick(r, lv === 0 ? ["LRT", "RT", "LT", "LR"] : lv === 1 ? ["RT", "LT", "LR"] : ["LR", "L", "R", "LT", "RT"]); if (z === not) continue; const o = shuffle(r, SHAPES.filter((x) => x !== z)).slice(0, 2); return { type: "guess", z, got: ids(z), list: shuffle(r, [z, ...o]), a: z }; } }
export function countPuzzle(lv, r) { const no = int(r, 2, 9), n = 15 - no; return { type: "count", lv, got: shuffle(r, PIS.map((_, i) => i)).slice(0, n).sort((x, y) => x - y), n, no, list: shuffle(r, [n, 15, no]), a: n }; }
export function pollenQuiz(lv, n, r) { const K = [["paint", "guess", "paint", "guess", "paint"], ["fill", "guess", "paint", "count", "fill"], ["need", "guess", "need", "count", "need"]][lv]; let a = "", b = ""; return Array.from({ length: n }, (_, i) => { const t = K[i % 5]; if (t === "guess") { const q = guessPuzzle(lv, r, b); b = q.z; return q; } if (t === "count") return countPuzzle(lv, r); if (t === "fill") return fillPuzzle(r); const q = t === "paint" ? paintPuzzle(lv, r, a) : needPuzzle(r, a); a = q.as || q.want; return q; }); }
/* 딸기꽃 자물쇠: 모든 암술이 꽃가루를 받아야 통통해진다 */
export const LOCKQ = [{ lv: 0, want: "LRT", pre: [], answer: { dab: rest([]) } }, { lv: 1, want: "LRT", pre: [0, 2, 5, 7, 8, 13], answer: { dab: rest([0, 2, 5, 7, 8, 13]) } }, { lv: 2, want: "LRT", as: "L", pre: ids("L"), hide: true, limit: 9, answer: { dab: rest(ids("L")) } }];
