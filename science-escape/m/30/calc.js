// 지구와 생명 방 10번(유전)의 셈. 그림 없이 셈만 한다.
// 쪽지(유전자) 1 = 드러나는 것, 0 = 숨는 것. 짝은 [1, 0] 꼴, 종류(kind)는 드러나는 쪽지의 수: 2 둘 다 · 1 섞인 짝 · 0 숨는 쪽지만 둘.
// 특징 하나를 유전자 한 쌍이 정한다고 본 모형이다. 실제 토마토의 모양과 옥수수의 색은 여러 유전자가 함께 정한다.
import { shuffle } from "../../optics.js?v=29";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const TRAITS = {
  corn: { who: "옥수수", A: "보라", a: "노랑", An: "보라 알", an: "노란 알", one: "알", big: "보라 옥수수", small: "노란 옥수수", child: "알" },
  tom: { who: "방울토마토", A: "길쭉", a: "동글", An: "길쭉한 토마토", an: "둥근 토마토", one: "포기", big: "길쭉한 토마토", small: "둥근 토마토", child: "아이 포기" },
  pea: { who: "완두", A: "보라", a: "하양", An: "보라 꽃", an: "하얀 꽃", one: "포기", big: "보라 꽃 완두", small: "하얀 꽃 완두", child: "아이 포기" }
}, KEYS = Object.keys(TRAITS);
export const pairOf = (k) => (k === 2 ? [1, 1] : k === 1 ? [1, 0] : [0, 0]), kindOf = (p) => p[0] + p[1], looks = (k) => k > 0, slipName = (t, x) => TRAITS[t][x ? "A" : "a"], pairName = (t, k) => { const T = TRAITS[t]; return k === 2 ? `${T.A}+${T.A}` : k === 1 ? `${T.A}+${T.a}` : `${T.a}+${T.a}`; };
/** 네 칸: 위(부모 1)에서 한 장, 왼쪽(부모 2)에서 한 장. 차례는 왼쪽 위 · 오른쪽 위 · 왼쪽 아래 · 오른쪽 아래 */
export const cells = (p1, p2) => [[p1[0], p2[0]], [p1[1], p2[0]], [p1[0], p2[1]], [p1[1], p2[1]]], SPOT = ["왼쪽 위", "오른쪽 위", "왼쪽 아래", "오른쪽 아래"];
/** 네 칸의 [드러나는 것만 둘, 섞인 짝, 숨는 것만 둘] 수 */
export const tally = (a, b) => { const o = [0, 0, 0]; cells(pairOf(a), pairOf(b)).forEach((c) => { o[2 - kindOf(c)]++; }); return o; }, shows = (a, b) => { const [x, y, z] = tally(a, b); return [x + y, z]; };
/** 받침에 맞는 조사: J("노랑", "이/가") → 노랑이 */
export const J = (w, p) => { const [a, b] = p.split("/"), c = w.replace(/<[^>]+>/g, "").trim().at(-1).charCodeAt(0) - 0xac00; return w + (c >= 0 && c % 28 ? a : b); };
const mixPair = (r, k) => (k === 1 && r() < 0.5 ? [0, 1] : pairOf(k)), js = JSON.stringify;

/* 게임 1 짝짓기 표: 0 칸마다 짝 고르기 · 1 색을 머릿속으로 셈해 칸 누르기 · 2 표를 보고 부모 찾기 */
export const COUPLES = [[1, 1], [1, 0], [0, 1], [2, 1], [1, 2], [2, 0], [0, 2]], GOALS = [[2, 2], [2, 1], [2, 0], [1, 1], [1, 0], [0, 0]];
export function crossPuzzle(lv, r, last = null) {
  for (;;) {
    const t = lv === 0 ? pick(r, ["corn", "corn", "tom", "pea"]) : pick(r, KEYS), [a, b] = pick(r, lv === 1 ? [[1, 1], [1, 1], [1, 0], [0, 1], [2, 0]] : COUPLES), p1 = mixPair(r, a), p2 = mixPair(r, b), C = cells(p1, p2), base = { lv, t, p1, p2 };
    if (lv === 0) { if (new Set(C.map(kindOf)).size < 2) continue; const q = { type: "fill", ...base, answer: { order: C.map(kindOf) } }; if (last && js(last.answer) === js(q.answer)) continue; return q; }
    if (lv === 1) { const ask = r() < 0.5 ? 1 : 0, on = [0, 1, 2, 3].filter((i) => looks(kindOf(C[i])) === Boolean(ask)); if (!on.length || (on.length === 4 && r() < 0.6)) continue; const q = { type: "mark", ...base, ask, answer: { on } }; if (last && js(last.answer) === js(q.answer)) continue; return q; }
    const g = pick(r, GOALS); if (last && js(last.goal) === js(tally(...g))) continue; return { type: "parents", lv, t, goal: tally(...g), answer: { a: g[0], b: g[1] } };
  }
}
/** 부모 찾기의 바람을 글로. 여섯 가지 모두 부모가 한 쌍뿐이다(자리 바꾸기는 같은 답) */
export function goalText(t, g) { const T = TRAITS[t]; return { "4,0,0": `네 칸 모두 <b>${T.A}</b>이고, ${T.a} 쪽지는 <b>한 장도 없게</b>`, "2,2,0": `네 칸 모두 <b>${T.A}</b>인데, <b>두 칸만</b> ${T.a} 쪽지를 숨기게`, "0,4,0": `네 칸 모두 <b>${T.A}</b>인데, <b>네 칸 다</b> ${T.a} 쪽지를 숨기게`, "1,2,1": `<b>${T.A} 3칸, ${T.a} 1칸</b>이 나오게`, "0,2,2": `<b>${T.A} 2칸, ${T.a} 2칸</b>이 나오게`, "0,0,4": `네 칸 모두 ${J(`<b>${T.a}</b>`, "이/가")} 나오게` }[g.join()]; }

/* 게임 2 옥수수 알 세기 */
export const RATIO = { r31: { a: 1, b: 1, f: 0.25, text: "보라 3 : 노랑 1", say: "노란 알이 넷에 하나쯤" }, r11: { a: 1, b: 0, f: 0.5, text: "보라 1 : 노랑 1", say: "노란 알이 절반쯤" }, r40: { a: 2, b: 0, f: 0, text: "모두 보라", say: "노란 알이 하나도 없음" } }, RK = Object.keys(RATIO), closest = (A, a) => (a === 0 ? "r40" : Math.abs(a / (A + a) - 0.25) < Math.abs(a / (A + a) - 0.5) ? "r31" : "r11");
/** 실제로 센 수: 어림한 수에서 우연히 조금 벗어난다 */
export function countNear(r, N, k) { const e = RATIO[k].f * N; if (!e) return 0; const w = Math.max(1, Math.round(N * 0.05)); return Math.round(e) + int(r, -w, w); }
export function kernelPuzzle(lv, i, r, last = null) {
  for (;;) {
    if (lv === 0) { const N = pick(r, [16, 24, 24, 32]), ratio = pick(r, ["r31", "r11"]), y = countNear(r, N, ratio); if (last && last.y === y) continue; const grid = shuffle(r, Array.from({ length: N }, (_, j) => (j < y ? 0 : 1))); return { type: "pluck", lv, N, cols: 8, grid, y, ratio, answer: { tap: grid.map((v, j) => (v ? -1 : j)).filter((j) => j >= 0) } }; }
    if (lv === 1) { const type = i % 2 ? "ratio" : "from", N = pick(r, [40, 50, 60, 70, 80, 90, 100]), k = pick(r, RK); if (type === "ratio" && k === "r40") continue; if (last && last.k === k && r() < 0.7) continue; const y = countNear(r, N, k); return { type, lv, N, k, A: N - y, y, a: k, answer: { k } }; }
    if (i % 2 === 0) { const N = pick(r, [40, 60, 80, 100, 120]), k = pick(r, ["r31", "r31", "r11", "r11", "r40"]), y = RATIO[k].f * N; if (last && last.answer.y === y) continue; const got = countNear(r, N, k); return { type: "guess", lv, N, k, got, st: N / 20, answer: { y } }; }
    const k = pick(r, RK), Ns = shuffle(r, [40, 50, 60, 70, 80, 90, 100]).slice(0, 3), list = shuffle(r, RK).map((x, j) => { const y = countNear(r, Ns[j], x); return { k: x, A: Ns[j] - y, y }; }); if (last && last.k === k) continue; return { type: "which", lv, k, list, a: String(list.findIndex((x) => x.k === k)), answer: { a: list.findIndex((x) => x.k === k) } };
  }
}
export const kernelQuiz = (lv, n, r) => { const out = [], old = []; for (let i = 0; i < n; i++) { const q = kernelPuzzle(lv, i, r, old[i - (lv === 0 ? 1 : 2)] || (lv === 1 ? out[i - 1] : null)); out.push(q); old.push(q); } return out; };

/* 게임 3 숨은 특징 찾기 */
export const KIDS = 20;
/** 아이 스무 개: 짝 x × m에서 나온 [드러남, 숨은 것이 나타남] */
export function brood(r, x, m) { const [A, a] = shows(x, m), n = a === 0 ? 0 : A === 0 ? KIDS : a === 1 ? int(r, 4, 6) : int(r, 8, 12); return [KIDS - n, n]; }
/** 짝 m으로 알 수 있는 답: 나온 아이들을 보고 x를 하나로 정할 수 있는지 */
export const tells = (m) => new Set([2, 1, 0].map((x) => shows(x, m).join())).size === 3;
export const testPuzzle = (r, x) => ({ type: "test", t: pick(r, KEYS), x, kids: brood(r, x, 0), a: x === 1 ? "yes" : "no" });
export const matePuzzle = (r) => { const x = int(r, 1, 2), t = pick(r, KEYS); return { type: "mate", t, x, kids: brood(r, x, 0), a: x === 1 ? "yes" : "no" }; };
/** 겉모습도 모르는 부모 x 알아맞히기. hard면 아무것도 알 수 없는 짝(m = 2)도 나온다 */
export function boxPuzzle(r, hard = false, not = "") { for (;;) { const m = hard && r() < 0.35 ? 2 : int(r, 0, 1), x = int(r, 0, 2), q = { type: "box", t: pick(r, KEYS), m, x, hard, kids: brood(r, x, m), a: m === 2 ? "none" : String(x) }; if (q.a === not) continue; return q; } }
/** 집안 그림: 가 · 나의 아이가 다, 다와 라의 아이가 마 · 바 · 사 */
export const NM = ["가", "나", "다", "라", "마", "바", "사"], PARENT = [null, null, [0, 1], null, [2, 3], [2, 3], [2, 3]], KIDOF = NM.map((_, i) => NM.map((__, j) => j).filter((j) => PARENT[j]?.includes(i)));
/** 겉모습만 보고 틀림없이 숨은 쪽지를 가진 것: 숨은 특징이 겉으로 나온 부모나 아이가 있다 */
export const surely = (show) => show.map((s, i) => i).filter((i) => show[i] && [...(PARENT[i] || []), ...KIDOF[i]].some((j) => !show[j]));
export function treePuzzle(r, not = "") { for (;;) { const g = [int(r, 0, 2), int(r, 0, 2)], one = (k) => pairOf(k)[r() < 0.5 ? 0 : 1], kid = (a, b) => one(a) + one(b); g.push(kid(g[0], g[1]), int(r, 0, 2)); for (let i = 0; i < 3; i++) g.push(kid(g[2], g[3])); const show = g.map((k) => (k > 0 ? 1 : 0)), A = surely(show), n = show.filter((x) => x).length; if (A.length < 1 || A.length > 4 || n < 3 || n === 7 || A.length === n || show.join() === not) continue; return { type: "tree", t: pick(r, KEYS), show, kinds: g, a: A.map(String), answer: { a: A } }; } }
export const SAYS = [
  { t: "보라 옥수수는 노랑 쪽지를 가질 수 없어요", a: "no", why: "보라 쪽지가 하나만 있어도 보라로 보여요. 노랑 쪽지는 숨어 있을 수 있어요." },
  { t: "숨은 특징은 다음 세대에 다시 나타날 수 있어요", a: "yes", why: "숨는 쪽지 둘이 만나면 겉으로 드러나요." },
  { t: "아이는 부모에게서 쪽지를 하나씩 받아요", a: "yes", why: "하나씩 받아서 다시 두 장 한 짝이 돼요." },
  { t: "숨은 특징은 좋지 않은 특징이에요", a: "no", why: "드러나지 않을 뿐이에요. 좋고 나쁨과는 상관없어요." },
  { t: "노란 옥수수끼리 짝지으면 노란 알만 나와요", a: "yes", why: "노란 옥수수에는 노랑 쪽지만 둘 있어요." },
  { t: "섞인 짝끼리 만나면 네 알마다 꼭 한 알이 노란색이에요", a: "no", why: "많이 셀 때 넷에 하나쯤이에요. 우연이라서 조금씩 달라요." },
  { t: "한 자루에 달린 옥수수 알은 쪽지가 모두 똑같아요", a: "no", why: "알 하나하나가 따로 태어난 아이라서 쪽지도 저마다 달라요." },
  { t: "길쭉한 토마토의 씨앗에서 둥근 토마토가 나올 수 있어요", a: "yes", why: "동글 쪽지가 숨어 있었다면 아이에게 전해져요." }
];
export function hiddenQuiz(lv, n, r) {
  const S = shuffle(r, SAYS); let k = 0, box = "", tree = ""; const mk = (type) => { if (type === "say") return { type, ...S[k++] }; if (type === "box") { const q = boxPuzzle(r, lv === 2, box); box = q.a; return q; } const q = treePuzzle(r, tree); tree = q.show.join(); return q; };
  if (lv === 0) return shuffle(r, [1, 1, 2, 2, int(r, 1, 2)]).slice(0, n).map((x) => testPuzzle(r, x)); return Array.from({ length: n }, (_, i) => { const t = (lv === 1 ? ["mate", "box", "say", "box", "box"] : ["tree", "box", "tree", "box", "tree"])[i % 5]; return t === "mate" ? matePuzzle(r) : mk(t); });
}

/* 옥수수 자물쇠: 네 칸 표 그대로 알이 열리는 마법 옥수수(16알 = 네 칸 × 4). 2는 두 세대 */
export const EAR = 16, earOf = (a, b) => shows(a, b).map((n) => n * 4), nextGen = (a, b) => { const o = [0, 0]; if (a === null || b === null) return o; const C = cells(pairOf(a), pairOf(b)).map(kindOf); for (const x of C) for (const y of C) { const [p, q] = shows(x, y); o[0] += p / 4; o[1] += q / 4; } return o; };
export const LOCKQ = [{ lv: 0, fix: 1, goal: [12, 4], answer: { b: 1 } }, { lv: 1, goal: [8, 8], answer: { a: 1, b: 0 } }, { lv: 2, goal: [16, 0], goal2: [12, 4], answer: { a: 2, b: 0 } }];
/** 고른 부모가 맞는지. 자리는 바꿔도 된다 */
export const fits = (q, a, b) => earOf(a, b).join() === q.goal.join() && (!q.goal2 || nextGen(a, b).join() === q.goal2.join());
