// 지구와 생명 방 8번(스스로 빛나는 생물)의 셈. 그림 없이 셈만 한다.
// 신호 = "101000" 꼴(1 켜짐 · 0 꺼짐, 한 칸이 한 박자). 빛 물질 한 알 + 산소 한 알 → 빛 한 칸은 이해를 돕는 모형이다.
import { shuffle } from "../../optics.js?v=23";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const ons = (s) => [...s].flatMap((c, i) => (c === "1" ? [i] : [])), bits = (n) => Array.from({ length: 2 ** n }, (_, i) => i.toString(2).padStart(n, "0"));
/** 답: d칸 뒤에 같은 박자 */
export const later = (s, d) => ("0".repeat(d) + s).slice(0, s.length), again = (u, n) => u.repeat(Math.ceil(n / u.length)).slice(0, n);
/** 앞의 k칸을 되풀이로 볼 수 있는 가장 짧은 도막(두 번 넘게 보여야 한다) */
export const unitOf = (s) => { for (let p = 1; p * 2 <= s.length; p++) if ([...s].every((c, i) => i < p || c === s[i - p])) return p; return 0; };
export const both = (a, b, n = 12) => Array.from({ length: n }, (_, i) => ((i + 1) % a || (i + 1) % b ? "0" : "1")).join("");
/* 게임 1 반짝 신호: 0 그대로 따라 하기 · 1 몇 칸 뒤에 같은 박자로 · 2 이어 갈 박자 / 둘이 함께 반짝이는 때 */
export const COPY = bits(6).filter((s) => s[0] === "1" && ons(s).length >= 2 && ons(s).length <= 4 && s !== "111100"), CALL = bits(5).filter((s) => s[0] === "1" && ons(s).length >= 2 && ons(s).length <= 3), UNITS = [...bits(3), ...bits(4)].filter((u) => u[0] === "1" && ons(u).length < u.length && !unitOf(u) && unitOf(u + u) === u.length), PAIRS = [[2, 3], [3, 4], [2, 5], [4, 6], [2, 4], [3, 6]];
export function blinkPuzzle(lv, r, i = 0) {
  if (lv === 0) { const s = pick(r, COPY); return { lv, type: "copy", n: 6, sig: s, answer: { s } }; }
  if (lv === 1) { const d = int(r, 2, 3), sig = pick(r, CALL).padEnd(8, "0"); return { lv, type: "late", n: 8, d, sig, answer: { s: later(sig, d) } }; }
  if (i % 2) { const [a, b] = pick(r, PAIRS); return { lv, type: "both", n: 12, a, b, answer: { s: both(a, b) } }; }
  const u = pick(r, UNITS), k = u.length * 2, full = again(u, 12); return { lv, type: "loop", n: 12, u, k, sig: full.slice(0, k), answer: { s: "0".repeat(k) + full.slice(k) } };
}
/* 게임 2 빛 물질 섞기: 0 하나는 정해져 있고 하나씩 넣어 깃발까지 · 1 밝기와 남는 알갱이를 함께 · 2 병 둘을 골라 가장 밝게 */
export const MAX = 12, bright = (s, o) => Math.min(s, o), left = (s, o) => [s - bright(s, o), o - bright(s, o)];
export function mixPuzzle(lv, r) {
  for (;;) {
    if (lv === 0) { const have = pick(r, ["s", "o"]), F = int(r, 5, 11), goal = int(r, 2, F - 1); return { lv, have, F, goal, answer: { s: have === "s" ? F : goal, o: have === "o" ? F : goal } }; }
    if (lv === 1) { const goal = int(r, 3, 9), rest = int(r, 1, 3), who = pick(r, ["s", "o"]); return { lv, goal, rest, who, answer: { s: goal + (who === "s" ? rest : 0), o: goal + (who === "o" ? rest : 0) } }; }
    const list = Array.from({ length: 4 }, () => ({ s: int(r, 0, 6), o: int(r, 0, 6) })); if (list.some((x) => x.s + x.o < 3 || x.s === x.o) || new Set(list.map((x) => `${x.s},${x.o}`)).size < 4) continue;
    const all = pairs(list), best = all[0], big = [...all].sort((a, b) => b.sum - a.sum)[0]; if (best.b === all[1].b || best.b < 5 || big.sum <= best.sum) continue; return { lv, list, goal: best.b, answer: { i: best.i, j: best.j } };
  }
}
export function pairs(list) { const out = []; for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) { const s = list[i].s + list[j].s, o = list[i].o + list[j].o; out.push({ i, j, s, o, b: bright(s, o), sum: s + o }); } return out.sort((a, b) => b.b - a.b); }

/* 게임 3 누가 스스로 빛날까. kind: self 스스로 · bounce 튕김 · store 모아 두었다가. live = 살아 있는 것 */
export const KINDS = { self: { name: "스스로 빛나요", short: "스스로" }, bounce: { name: "빛을 튕겨요", short: "튕겨요" }, store: { name: "빛을 모아 둬요", short: "모아 둬요" } };
export const ITEMS = {
  fly: { name: "반딧불이", kind: "self", live: true, why: "배 끝에서 스스로 빛을 만들어요." }, spark: { name: "야광충", kind: "self", live: true, why: "물이 출렁이면 스스로 푸른빛을 내요." }, jelly: { name: "빛나는 해파리", kind: "self", live: true, why: "건드리면 몸 둘레에서 스스로 빛을 내요." }, shroom: { name: "빛나는 버섯", kind: "self", live: true, why: "깜깜한 숲에서 스스로 은은한 빛을 내요." }, squid: { name: "빛나는 오징어", kind: "self", live: true, why: "몸에 있는 작은 점들이 스스로 빛나요." },
  candle: { name: "촛불", kind: "self", why: "초가 타면서 스스로 빛을 내요. 이 빛은 뜨거워요." }, torch: { name: "켠 손전등", kind: "self", why: "전기로 스스로 빛을 내요." },
  moon: { name: "달", kind: "bounce", why: "햇빛을 튕겨서 밝게 보여요." }, cat: { name: "고양이 눈", kind: "bounce", live: true, why: "들어온 빛을 튕길 뿐이에요. 깜깜하면 안 빛나요." }, vest: { name: "반사 조끼", kind: "bounce", why: "자동차 불빛을 튕겨요. 비추는 빛이 없으면 깜깜해요." }, mirror: { name: "거울", kind: "bounce", why: "들어온 빛을 튕기기만 해요." }, reflector: { name: "자전거 반사판", kind: "bounce", why: "비춘 빛을 튕겨서 번쩍여요." },
  star: { name: "야광 별 스티커", kind: "store", why: "낮에 모아 둔 빛을 조금씩 내놓아요. 점점 흐려져요." }, clock: { name: "야광 시계", kind: "store", why: "바늘이 모아 둔 빛을 내놓아요. 점점 흐려져요." }
};
export const SAYS = [
  { t: "깜깜한 방에 사흘 두었는데, 살짝 흔들자 물이 푸르게 반짝였어요", a: "self", why: "모아 둔 빛도, 비춘 빛도 없어요. 스스로 빛을 만들었어요." }, { t: "햇빛이 닿지 않는 깊은 바다에서 몸의 점들이 반짝였어요", a: "self", why: "비추는 빛이 없는 곳이에요. 스스로 빛을 만들었어요." }, { t: "흐린 밤, 전등을 다 껐는데 풀잎 위에서 깜빡깜빡 빛났어요", a: "self", why: "비추는 빛이 없는데도 박자를 맞춰 빛났어요." },
  { t: "손전등을 비추면 번쩍이고, 끄면 바로 깜깜해져요", a: "bounce", why: "비출 때만 빛나니 빛을 튕기는 거예요." }, { t: "해가 비추는 쪽만 밝고, 반대쪽은 깜깜해요", a: "bounce", why: "햇빛을 받은 쪽만 빛을 튕겨요." }, { t: "자동차 불빛이 지나갈 때만 길 위에서 번쩍였어요", a: "bounce", why: "불빛이 올 때만 튕겨서 빛났어요." },
  { t: "전등을 끈 뒤에는 밝다가, 시간이 지나자 점점 흐려졌어요", a: "store", why: "모아 둔 빛을 다 내놓으면 어두워져요." }, { t: "전등 밑에 둔 것은 빛나고, 며칠 서랍에 둔 것은 깜깜했어요", a: "store", why: "빛을 받아 모아 둔 것만 빛났어요." }, { t: "낮에 햇빛을 쬐어 주면 밤에 잠깐 초록빛이 나요", a: "store", why: "낮에 받은 빛을 모아 두었다가 밤에 내놓아요." }
];
const keys = (f) => Object.keys(ITEMS).filter((k) => f(ITEMS[k]));
export const WANTS = { self: { text: "스스로 빛을 내는 것", ok: (x) => x.kind === "self" }, live: { text: "스스로 빛을 내는 생물", ok: (x) => x.kind === "self" && Boolean(x.live) }, not: { text: "스스로 빛을 내지 못하는 것", ok: (x) => x.kind !== "self" } };
export function whoQuiz(lv, n, r) {
  if (lv === 0) { const A = shuffle(r, keys((x) => x.kind === "self")), B = shuffle(r, keys((x) => x.kind === "bounce")); return shuffle(r, ["self", "self", "bounce", "bounce", pick(r, ["self", "bounce"])]).slice(0, n).map((a) => ({ type: "one", k: (a === "self" ? A : B).pop(), a })); }
  if (lv === 1) { const W = ["self", "live", "not", "live", "self"]; return Array.from({ length: n }, (_, i) => { const w = WANTS[W[i % 5]], c = int(r, 2, 3), A = shuffle(r, keys(w.ok)).slice(0, c), B = W[i % 5] === "live" ? shuffle(r, keys((x) => !w.ok(x))).filter((k) => !["candle", "torch", "cat"].includes(k)).slice(0, 5 - c).concat(pick(r, ["candle", "torch", "cat"])) : shuffle(r, keys((x) => !w.ok(x))).slice(0, 6 - c); return { type: "all", want: W[i % 5], list: shuffle(r, [...A, ...B]), a: A }; }); }
  const S = shuffle(r, SAYS), one = (a, b) => { const f = S.findIndex((x) => x.a === a || x.a === b); return S.splice(f, 1)[0]; }, order = shuffle(r, ["self", "bounce", "store"]); return Array.from({ length: n }, (_, i) => (i % 2 ? { type: "sort", list: sortSet(r) } : { type: "say", ...one(order[(i / 2) % 3]) }));
}
/** 세 바구니에 나눌 넷: 바구니마다 하나는 꼭 있다 */
export const sortSet = (r) => { const by = (k) => shuffle(r, keys((x) => x.kind === k)), [a, b, c] = [by("self"), by("bounce"), by("store")]; return shuffle(r, [a[0], b[0], c[0], pick(r, [a[1], b[1]])]); };
/* 자물쇠 */
export const LOCKQ = [{ lv: 0, type: "copy", n: 6, sig: "101100", answer: { s: "101100" } }, { lv: 1, type: "late", n: 8, d: 2, sig: "10110000", answer: { s: "00101100" } }, { lv: 2, type: "loop", n: 12, u: "1100", k: 8, sig: "11001100", answer: { s: "000000001100" } }];
