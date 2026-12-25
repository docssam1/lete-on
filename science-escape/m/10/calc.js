// 에너지 방 10번(공기층과 열)의 셈. 그림 없이 셈만 한다.
// 10분에 식는 온도 = 24 ÷ (공기층 수 + 1), 눈집 안쪽 온도 = 바깥 온도 + 5 × 벽 겹 수 × 사람 수는 이해를 돕는 모형 값이다.
import { shuffle } from "../../optics.js?v=31";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const tidy = (x) => Math.round(x * 10) / 10, LET = ["가", "나", "다", "라"];

/* ── 게임 1 옷 겹쳐 입기 ── air = 옷이 가두는 공기층 수. 젖은 옷은 0 */
export const WEAR = { inner: { name: "내복", air: 1 }, tee: { name: "티셔츠", air: 1 }, knit: { name: "스웨터", air: 2 }, vest: { name: "솜 조끼", air: 3 }, pad: { name: "패딩", air: 4 }, wind: { name: "바람막이", air: 1 } }, IDS = Object.keys(WEAR), BARE = 24;
export const airOf = (on, wet = []) => on.reduce((s, k) => s + (wet.includes(k) ? 0 : WEAR[k].air), 0), drop = (n) => BARE / (n + 1), needOf = (d) => BARE / d - 1;
export const subsets = (list) => list.reduce((a, x) => a.concat(a.map((s) => [...s, x])), [[]]);
/** 0 딱 맞게 · 1 몇 도 이하로, 옷은 가장 적게(젖은 옷이 섞임) · 2 처음 온도와 시간에서 거꾸로 */
export function layerPuzzle(lv, r, not = "") {
  for (;;) {
    const offer = shuffle(r, IDS).slice(0, 4 + lv).sort((a, b) => IDS.indexOf(a) - IDS.indexOf(b)), wet = lv ? shuffle(r, offer).slice(0, lv === 2 && r() < 0.5 ? 2 : 1) : [], need = pick(r, lv ? [2, 3, 5, 7] : [1, 2, 3, 5, 7]), S = subsets(offer).filter((s) => !s.some((k) => wet.includes(k)) && (lv ? airOf(s) >= need : airOf(s) === need)); if (!S.length) continue;
    const k = Math.min(...S.map((s) => s.length)), W = lv ? S.filter((s) => s.length === k) : S; if (W.length !== 1 || (lv && k < 2)) continue; const q = { lv, offer, wet, need, goal: drop(need), k: W[0].length, answer: { on: W[0] } };
    if (lv === 2) { q.steps = pick(r, [2, 3]); q.from = pick(r, [60, 70, 80, 90]); q.to = q.from - q.goal * q.steps; if (q.to < 40) continue; } if (JSON.stringify(q.answer) === not) continue; return q;
  }
}

/** 코코아 자물쇠의 문제 셋(단계마다) */
export const LOCKS = [{ lv: 0, offer: ["inner", "tee", "vest", "pad"], wet: [], need: 7, goal: 3, k: 2, answer: { on: ["vest", "pad"] } }, { lv: 1, offer: ["tee", "knit", "vest", "pad", "wind"], wet: ["pad"], need: 5, goal: 4, k: 2, answer: { on: ["knit", "vest"] } }, { lv: 2, offer: IDS, wet: ["tee", "pad"], need: 7, goal: 3, k: 4, from: 80, steps: 2, to: 74, answer: { on: ["inner", "knit", "vest", "wind"] } }];

/* ── 게임 2 솜 속 공기방 ── total 처음 공기방, half 절반으로 눌림, wet 물이 찬 공기방 */
export const leftOf = (s) => (s.half ? s.total / 2 : s.total) - (s.wet || 0);
export const tell = (s) => (s.half && s.wet ? `${s.total}칸이 절반으로 눌리고 ${s.wet}칸 젖음` : s.half ? `${s.total}칸이 절반으로 눌림` : s.wet ? `${s.total}칸 가운데 ${s.wet}칸 젖음` : `${s.total}칸 그대로`);
const apart = (list) => new Set(list.map(leftOf)).size === list.length;
function one(r) { for (;;) { const S = Array.from({ length: 3 }, () => { const total = int(r, 2, 9); return { total, wet: r() < 0.45 ? int(r, 1, total) : 0 }; }), want = r() < 0.6 ? "warm" : "cool", v = S.map(leftOf); if (!apart(S) || !S.some((s) => s.wet) || Math.max(...v) < 4) continue; return { type: "one", want, S, a: v.indexOf(want === "warm" ? Math.max(...v) : Math.min(...v)) }; } }
const rank = (S) => S.map((_, i) => i).sort((a, b) => leftOf(S[b]) - leftOf(S[a]));
function order(r) { for (;;) { const S = Array.from({ length: 4 }, () => { const total = int(r, 2, 9); return { total, wet: r() < 0.4 ? int(r, 1, total - 1) : 0 }; }); if (!apart(S) || S.filter((s) => s.wet).length < 1 || rank(S).join() === "0,1,2,3") continue; return { type: "order", S, a: rank(S) }; } }
function calc(r) { for (;;) { const K = shuffle(r, ["half", "wet", "both", pick(r, ["plain", "half", "wet"])]), S = K.map((k) => { const h = k === "half" || k === "both", total = h ? int(r, 3, 8) * 2 : int(r, 5, 14), top = h ? total / 2 : total; return { total, half: h, wet: k === "wet" || k === "both" ? int(r, 1, Math.min(6, top - 1)) : 0 }; }); if (!apart(S) || Math.max(...S.map(leftOf)) > 12 || rank(S).join() === "0,1,2,3" || rank(S).join() === S.map((_, i) => i).sort((a, b) => S[b].total - S[a].total).join()) continue; return { type: "calc", S, a: rank(S) }; } }
/** 옷 속 공기층을 지키는 일(good)과 잃는 일 */
export const KEEP = [
  { id: "tap", t: "뭉친 솜을 톡톡 두드려 부풀리기", good: true, why: "부푼 솜은 공기를 더 많이 가둬요." }, { id: "dry", t: "젖은 옷을 속까지 잘 말리기", good: true, why: "물이 빠진 자리에 공기가 다시 들어가요." }, { id: "many", t: "얇은 옷을 여러 겹 입기", good: true, why: "옷과 옷 사이에도 공기층이 생겨요." }, { id: "zip", t: "지퍼를 끝까지 올리기", good: true, why: "따뜻한 공기가 빠져나가지 않아요." }, { id: "scarf", t: "목도리로 목의 틈 막기", good: true, why: "따뜻한 공기가 새는 틈을 막아요." }, { id: "wind", t: "바람 부는 날 바람막이 덧입기", good: true, why: "바람이 갇힌 공기를 데려가지 못해요." },
  { id: "press", t: "무거운 짐으로 패딩을 꾹 누르기", good: false, why: "눌리면 공기방이 줄어들어요." }, { id: "wet", t: "젖은 양말을 그대로 신기", good: false, why: "물은 공기보다 열을 훨씬 빨리 옮겨요." }, { id: "open", t: "지퍼를 열고 찬 바람 맞기", good: false, why: "움직이는 바람이 따뜻한 공기를 데려가요." }, { id: "tight", t: "옷을 꼭 끼게 껴입기", good: false, why: "꼭 끼면 공기가 있을 자리가 없어져요." }, { id: "flat", t: "솜을 꽉 뭉쳐서 넣어 두기", good: false, why: "뭉친 솜에는 공기가 들어갈 틈이 적어요." }
];
function all(r) { const g = int(r, 2, 3), L = shuffle(r, [...shuffle(r, KEEP.filter((x) => x.good)).slice(0, g), ...shuffle(r, KEEP.filter((x) => !x.good)).slice(0, 5 - g)]); return { type: "all", list: L.map((x) => x.id), a: L.filter((x) => x.good).map((x) => x.id) }; }
export const DOS = [
  { t: "세탁한 패딩 속의 솜이 뭉쳤어요", a: "잘 말리고 톡톡 두드리기", b: ["꾹꾹 눌러 납작하게 펴기", "물을 뿌려 두기"], pic: "fluff", why: "솜이 다시 부풀면 공기방이 많아져요." },
  { t: "바람 부는 날, 구멍이 숭숭한 스웨터만 입었어요", a: "겉에 바람막이를 덧입기", b: ["스웨터를 물에 적시기", "소매를 걷어 올리기"], pic: "wind", why: "바람막이가 스웨터 속의 공기를 가만히 있게 지켜 줘요." },
  { t: "아이스크림이 녹지 않게 집에 가져가려고 해요", a: "두툼한 솜 주머니에 넣기", b: ["따뜻한 손으로 감싸기", "얇은 종이에 올려 두기"], pic: "ice", why: "공기층은 바깥의 열이 들어오는 것도 늦춰 줘요." },
  { t: "겨울밤, 창문으로 방의 열이 빠져나가요", a: "공기 방울 비닐을 붙이기", b: ["창문을 조금 열어 두기", "창문에 물을 뿌리기"], pic: "pane", why: "방울 속에 갇힌 공기가 열을 늦춰 줘요." },
  { t: "추운 날, 참새가 깃털을 잔뜩 부풀렸어요", a: "깃털 사이에 공기를 가두려고", b: ["몸을 더 무겁게 하려고", "깃털 속의 물을 얼리려고"], pic: "bird", why: "부푼 깃털은 참새가 입은 패딩이에요." },
  { t: "동물의 털을 뽑지 않고 따뜻한 옷을 만들려고 해요", a: "속이 빈 실로 만든 솜 넣기", b: ["납작한 비닐 한 장 넣기", "무거운 쇠구슬 넣기"], pic: "fiber", why: "실 속과 실 사이에 공기가 갇혀서 가볍고 따뜻해요." }
];
export function fluffQuiz(lv, n, r) {
  if (lv === 0) { const out = []; while (out.length < n) { const q = one(r); if (out.length && q.a === out.at(-1).a) continue; out.push(q); } return out; }
  const D = shuffle(r, DOS); return Array.from({ length: n }, (_, i) => (lv === 1 ? (i % 2 ? all(r) : order(r)) : i % 2 ? { type: "do", ...D[i >> 1] } : calc(r)));
}
export const make = { one, order, calc, all };

/* ── 게임 3 눈집 짓기 ── w = 벽 겹 수(1 ~ 5), n = 사람 수, high = 입구를 높이 낸 집(온기를 10도 잃는다. 바깥보다 추워지지는 않는다) */
export const STEP = 5, WALL = 5, LOSS = 10, inside = (out, w, n, high = false) => Math.max(out, out + STEP * w * n - (high ? LOSS : 0)), cold = (t) => (t < 0 ? `영하 ${-t}도` : `${t}도`);
/** ask: "w" 벽을 맞추기 · "n" 사람 수를 맞추기 · "both" 둘 다, 벽은 가장 얇게 */
export function iglooPuzzle(lv, r, not = "") {
  for (;;) {
    const out = -5 * int(r, 4, 9), high = lv === 2 && r() < 0.5, ask = lv === 0 ? "w" : lv === 1 ? pick(r, ["w", "n"]) : "both", w = int(r, 1, WALL), n = int(r, 1, lv ? 5 : 3), max = lv === 2 ? int(r, 3, 5) : 5, goal = inside(out, w, n, high); if (goal > 0 || goal < -20 || goal <= out) continue; let q;
    if (ask === "w") { if (w < 2) continue; q = { lv, ask, out, high, max, n, goal, start: { w: 1, n }, answer: { w, n } }; } else if (ask === "n") { if (n < 2) continue; q = { lv, ask, out, high, max, w, goal, start: { w, n: 1 }, answer: { w, n } }; }
    else { const all = []; for (let a = 1; a <= WALL; a++) for (let b = 1; b <= max; b++) if (inside(out, a, b, high) === goal) all.push({ w: a, n: b }); if (all.length < 2 || (all[0].w === 1 && all[0].n === 1)) continue; q = { lv, ask, out, high, max, goal, ways: all.length, start: { w: 1, n: 1 }, answer: all[0] }; }
    if (JSON.stringify(q.answer) === not) continue; return q;
  }
}
