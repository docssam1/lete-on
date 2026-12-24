// 에너지 방 8번(바람길)의 셈. 그림 없이 셈만 한다.
// 폭 × 빠르기가 늘 같다는 것은 이해를 돕는 모형이다(높이가 같은 길에 같은 양의 공기가 지나갈 때). 층마다 받는 미는 힘의 칸 수도 모형 값이다.
import { shuffle } from "../../optics.js?v=21";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const fast = (F, w) => F / w, tidy = (x) => Math.round(x * 10) / 10;

/* ── 게임 1 좁은 길 바람 ── */
export const MIN = 2, TOP = 12;
/** 틈의 폭 w를 맞춘다. E = 넓은 길의 폭, v = 들어오는 바람. 0 움직이며 맞추기 · 1 먼저 셈하기 · 2 바람개비가 도는 가장 넓은 틈 */
export function alleyPuzzle(lv, r, not = "") {
  for (;;) {
    const E = lv ? pick(r, [6, 8, 9, 10, 12]) : 12, v = lv ? int(r, 1, 4) : int(r, 1, 3), F = E * v; let q;
    if (lv < 2) { const w = int(r, MIN, E - 1); if (F % w || F / w > TOP) continue; q = { lv, E, v, F, goal: F / w, answer: { w } }; }
    else { const need = int(r, 3, 11), w = Math.floor(F / need); if (w < MIN || w >= E) continue; q = { lv, E, v, F, need, answer: { w } }; }
    if (JSON.stringify(q.answer) === not) continue; return q;
  }
}

/* ── 게임 2 빌딩에 구멍 내기 ── 층 0 ~ 5(1층 ~ 6층). 미는 힘 = 층의 크기(1 · 2) × 높이마다 다른 바람(1 · 2 · 3) */
export const FLOORS = 6, WIND = [1, 1, 2, 2, 3, 3], push = (h, i) => h[i] * WIND[i], total = (h, open = []) => h.reduce((s, _, i) => s + (open.includes(i) ? 0 : push(h, i)), 0);
/** 낼 수 있는 구멍의 묶음(잠긴 층 빼고, apart면 위아래로 붙지 않게) */
export function ways(q) { const out = []; for (let m = 0; m < 1 << FLOORS; m++) { const a = []; for (let i = 0; i < FLOORS; i++) if (m >> i & 1) a.push(i); if (a.some((i) => q.locks.includes(i)) || (q.apart && a.some((i) => a.includes(i + 1)))) continue; out.push(a); } return out; }
export const fits = (q, a) => total(q.h, a) <= q.limit;
export function holePuzzle(lv, r, not = "") {
  for (;;) {
    const h = Array.from({ length: FLOORS }, () => int(r, 1, 2)); if (h.reduce((a, b) => a + b) > 10) continue; const locks = shuffle(r, [0, 1, 2, 3, 4, 5]).slice(0, lv === 0 ? 0 : lv === 1 ? 2 : 1).sort(), q = { lv, h, locks, apart: lv === 2 }, W = ways(q), k = lv === 0 ? int(r, 1, 2) : lv === 1 ? 2 : int(r, 2, 3), T = total(h), gain = (a) => T - total(h, a), of = W.filter((a) => a.length === k).sort((a, b) => gain(b) - gain(a)); if (of.length < 2 || gain(of[0]) === gain(of[1])) continue; const less = Math.max(...W.filter((a) => a.length < k).map(gain)), low = Math.max(gain(of[1]), less) + 1; if (low > gain(of[0])) continue; q.limit = T - int(r, low, gain(of[0])); q.k = k; q.answer = { open: of[0] }; if (JSON.stringify(q.answer) === not) continue; return q;
  }
}

/* ── 게임 3 바람 센 곳 찾기 ── 위에서 본 길. 다섯 토막, 세로 열 칸. w = 토막마다 길의 폭(칸), y = 길이 시작하는 줄 */
export const SEG = 5, ROWS = 10, NAMES = ["가", "나", "다", "라", "마"];
/** 길의 위 · 아래 끝(x = 0 ~ 5). 좁은 토막의 폭이 이웃 토막 안쪽까지 이어지고, 거기서부터 천천히 넓어진다 */
export function edges(m, x) { const i = Math.min(SEG - 1, Math.max(0, Math.floor(x))), u = x - i, T = (j) => m.y[j], B = (j) => m.y[j] + m.w[j], s = (t) => { const k = Math.max(0, Math.min(1, t)); return k * k * (3 - 2 * k); }, side = (f, tight) => { const a = i ? tight(f(i), f(i - 1)) : f(i), b = i < SEG - 1 ? tight(f(i), f(i + 1)) : f(i); return u < 0.5 ? a + (f(i) - a) * s(u / 0.4) : f(i) + (b - f(i)) * s((u - 0.6) / 0.4); }; return [side(T, Math.max), side(B, Math.min)]; }
/** 길 만들기: 이웃한 두 토막 가운데 좁은 길은 넓은 길 안에 쏙 들어간다. nook = 막다른 골목이 붙은 토막 */
export function road(r, w, nook = null) {
  for (let n = 0; n < 4000; n++) { const y = w.map((k) => int(r, 1, ROWS - 1 - k)), side = r() < 0.5 ? "up" : "down"; if (y.some((a, i) => i && (w[i] > w[i - 1] ? !(a <= y[i - 1] && a + w[i] >= y[i - 1] + w[i - 1]) : !(y[i - 1] <= a && y[i - 1] + w[i - 1] >= a + w[i])))) continue; if (nook !== null && (side === "up" ? y[nook] : ROWS - y[nook] - w[nook]) < 3) continue; return { w, y, nook: nook === null ? null : { i: nook, side } }; } return null;
}
/** 글자를 붙인 곳. at = [x(토막), y(줄)], w = 길의 폭(골목 안은 0) */
export const nookAt = (m) => [m.nook.i + 0.5, m.nook.side === "up" ? m.y[m.nook.i] - 1 : m.y[m.nook.i] + m.w[m.nook.i] + 1];
const streetSpot = (m, i) => ({ at: [i + 0.5, m.y[i] + m.w[i] / 2], w: m.w[i] }), nookSpot = (m) => ({ at: nookAt(m), w: 0, nook: true });
export const windAt = (F, s) => (s.nook ? 0 : F / s.w);
function one(r) { for (;;) { const w = shuffle(r, [2, 3, 4, 5, 6, 7]).slice(0, SEG), nook = r() < 0.5 ? int(r, 0, SEG - 1) : null, m = road(r, w, nook); if (!m) continue; const spots = w.map((_, i) => (i === nook ? nookSpot(m) : streetSpot(m, i))), want = nook !== null && r() < 0.55 ? "calm" : "fast", st = spots.filter((s) => !s.nook).sort((a, b) => a.w - b.w), a = want === "calm" ? spots.findIndex((s) => s.nook) : spots.indexOf(st[0]); return { type: "one", want, m, F: 24, spots, a }; } }
function all(r) { for (;;) { const E = pick(r, [4, 6, 8]), w = [E, ...Array.from({ length: 4 }, () => pick(r, [2, 3, 4, 6, 8]))], nook = int(r, 1, 4), X = pick(r, [6, 8, 12]), m = road(r, w, nook); if (!m || new Set(w.slice(1)).size < 3) continue; const spots = [1, 2, 3, 4].flatMap((i) => (i === nook ? [streetSpot(m, i), nookSpot(m)] : [streetSpot(m, i)])), a = spots.map((s, i) => (windAt(24, s) >= X ? i : -1)).filter((i) => i >= 0); if (a.length < 2 || a.length > 3) continue; return { type: "all", m, F: 24, X, entry: 24 / E, spots, a }; } }
function ratio(r) { for (;;) { const F = pick(r, [12, 24]), w = Array.from({ length: SEG }, () => pick(r, F === 12 ? [2, 3, 4, 6] : [2, 3, 4, 6, 8])), nook = r() < 0.4 ? int(r, 0, SEG - 1) : null, m = road(r, w, nook); if (!m) continue; const spots = w.map((_, i) => (i === nook ? nookSpot(m) : streetSpot(m, i))), g = int(r, 0, SEG - 1), a = int(r, 0, SEG - 1); if (g === a || spots[g].nook || spots[a].nook || spots[g].w === spots[a].w || spots.some((s, i) => i !== a && s.w === spots[a].w)) continue; return { type: "ratio", m, F, given: g, v: F / spots[g].w, to: F / spots[a].w, spots, a }; } }
/** 바람을 다스리는 방법. pic = draw.js의 그림 */
export const DOS = [
  { t: "높은 빌딩 발밑의 센 바람을 줄이려고 해요", a: "위쪽에 바람이 지나갈 구멍 내기", b: ["벽을 더 넓적하게 만들기", "옆 빌딩에 바짝 붙여 짓기"], pic: "hole", why: "구멍으로 바람 일부가 지나가서, 아래로 꺾여 내려오는 바람이 줄어요." },
  { t: "높은 빌딩이 바람에 덜 흔들리게 하려고 해요", a: "모서리를 둥글게 다듬기", b: ["네모반듯하게 더 높이 짓기", "옥상에 커다란 간판 달기"], pic: "round", why: "둥근 모서리에서는 바람의 소용돌이가 박자를 맞추지 못해서 덜 흔들려요." },
  { t: "높은 건물 사이에 바람이 아주 세게 불어요", a: "우산을 접고 천천히 지나가기", b: ["우산을 더 높이 들기", "큰 간판 밑에서 기다리기"], pic: "umb", why: "펼친 우산은 바람을 많이 받아요. 간판은 떨어질 수 있으니 멀리 떨어져요." },
  { t: "빌딩 앞 인도에 부는 바람을 약하게 하려고 해요", a: "나무와 바람막이 울타리 세우기", b: ["인도를 매끈하게 닦기", "가벼운 입간판 늘어놓기"], pic: "tree", why: "나뭇잎과 울타리가 바람을 잘게 나누어 느리게 만들어요." },
  { t: "바람으로 전기를 만드는 풍차를 세우려고 해요", a: "막힌 것이 없는 높은 언덕", b: ["막다른 골목 안", "높은 벽 바로 뒤"], pic: "mill", why: "높고 트인 곳은 바람이 세고 꾸준해서 풍차가 잘 돌아요." },
  { t: "바람이 센 날, 높은 빌딩의 창문을 닦으려고 해요", a: "바람이 잔잔해질 때까지 미루기", b: ["맨 위층부터 얼른 닦기", "바람을 등지고 닦기"], pic: "win", why: "높은 곳은 땅보다 바람이 훨씬 세요. 잔잔한 날에 해야 안전해요." }
];
export function spotQuiz(lv, n, r) {
  if (lv === 0) { const out = []; while (out.length < n) { const q = one(r); if (out.length && q.a === out.at(-1).a) continue; if (q.want === "calm" && out.filter((x) => x.want === "calm").length >= 2) continue; out.push(q); } return out; }
  if (lv === 1) return Array.from({ length: n }, () => all(r)); const D = shuffle(r, DOS); return Array.from({ length: n }, (_, i) => (i % 2 ? { type: "do", ...D[i >> 1] } : ratio(r)));
}
export const makeMap = { one, all, ratio };
