// 지구와 생명 방 4번(높이와 공기층)의 셈. 그림 없이 셈만 한다.
// 공기 이불 열 장: 땅 위에 있는 공기 전부를 같은 무게로 열 장에 나눈 것. 1 km에 9장, 5 km에 5장, 비행기 높이 12 km에 2장이 남는 것은 실제 공기의 양과 거의 같은 어림값이다.
// 자외선 스무 줄기 가운데 이불 한 장이 한 줄기를 막는다고 하면 바닷가 10줄기, 1 km마다 1줄기(10 %쯤) 늘어난다 — 실제와 비슷하게 맞춘 모형 값이다. 눈밭에서 절반이 더 오는 것 · 햇볕 통 · 비행의 칸 수도 이해를 돕는 모형 값이다.
import { shuffle } from "../../optics.js?v=32";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const AIR = 10, SENT = 20, HS = [0, 1, 2, 3, 4, 5], GROUND = { grass: "풀밭", snow: "눈밭" };
/** h km 위에 남은 이불(0~5 km) · 더 높은 곳까지 어림한 표 */
export const over = (h) => AIR - h, HIGH = [[0, 10], [1, 9], [2, 8], [3, 7], [4, 6], [5, 5], [7, 4], [9, 3], [12, 2], [16, 1]], reach = (S, h) => S - over(h), bounce = (a) => Math.floor(a / 2), face = (S, h, g) => reach(S, h) + (g === "snow" ? bounce(reach(S, h)) : 0);

/* ── 1 공기 이불: 0 보면서 높이 바꾸기 · 1 먼저 생각하고 비추기 · 2 높이와 땅(풀밭 · 눈밭) ── */
export function airPuzzle(lv, r, not = "") {
  for (;;) {
    const h = pick(r, HS), S = lv === 0 ? SENT : lv === 1 ? pick(r, [14, 16, 17, 18, 19, 21, 22, 23, 24]) : pick(r, [18, 19, 20, 21, 22, 24]), g = lv === 2 && r() < 0.65 ? "snow" : "grass", goal = face(S, h, g);
    if (lv === 2 && HS.flatMap((x) => ["grass", "snow"].filter((y) => face(S, x, y) === goal)).length !== 1) continue; const answer = lv === 2 ? { h, g } : { h }; if (JSON.stringify(answer) === not) continue; return { lv, S, goal, answer };
  }
}
/* ── 2 그늘로 쏙! 1분에 차는 칸 = 바닷가 10칸 + 1 km마다 1칸, 눈밭은 절반 더, 챙 넓은 모자는 절반만 ── */
export const MIN = 36, rate = (h, g = "grass", hat = false) => { const a = 10 + h, b = a + (g === "snow" ? bounce(a) : 0); return hat ? b / 2 : b; }, EARLY = 2.1, LATE = 0.6;
const spot = (r) => ({ h: pick(r, HS), g: r() < 0.5 ? "snow" : "grass" });
/** 때맞춰 멈추기: 0 통을 보면서 · 1 통을 가리고 먼저 셈하기 · 2 자리를 한 번 옮기기 */
export function stopPuzzle(lv, r) {
  for (;;) {
    const a = spot(r); if (lv < 2) { const hat = lv === 1 && r() < 0.4, u = rate(a.h, a.g, hat), M = pick(r, [10, 12, 14, 15, 16, 18, 20, 22, 24, 25, 28, 30]); if (u % 1 || u * M > 480) continue; return { type: "stop", lv, parts: [{ ...a, hat, u, to: M }], T: u * M, answer: { m: M } }; }
    const b = spot(r), u = rate(a.h, a.g), v = rate(b.h, b.g), A = pick(r, [8, 10, 12, 15]), B = int(r, 5, 16); if (u === v || a.g === b.g) continue; return { type: "stop", lv, parts: [{ ...a, hat: false, u, to: A }, { ...b, hat: false, u: v, to: A + B }], T: u * A + v * B, answer: { m: A + B } };
  }
}
/** 시작하고 m분 뒤 통에 찬 칸 */
export const filled = (q, m) => { let s = 0, from = 0; for (const p of q.parts) { const to = Math.min(m, p === q.parts.at(-1) ? 99 : p.to); if (to > from) s += (to - from) * p.u; from = p.to; } return s; }, partAt = (q, m) => q.parts.find((p, i) => m < p.to || i === q.parts.length - 1);
export const GEAR = {
  hat: { name: "챙 넓은 모자", ok: true, why: "챙이 얼굴에 그늘을 만들어요." }, cream: { name: "선크림", ok: true, why: "살갗에 닿는 자외선을 막아 줘요." }, goggles: { name: "고글", ok: true, why: "눈에 들어오는 자외선을 막아 줘요." }, scarf: { name: "목 가리개", ok: true, why: "목과 턱을 덮어서 막아 줘요." }, shade: { name: "그늘", ok: true, why: "햇볕을 곧장 받지 않게 해 줘요." },
  fan: { name: "부채", ok: false, why: "시원할 뿐, 자외선은 그대로 와요." }, ice: { name: "얼음물", ok: false, why: "차가워도 자외선은 그대로 와요." }, warm: { name: "손난로", ok: false, why: "따뜻할 뿐, 자외선은 막지 못해요." }, choco: { name: "초콜릿", ok: false, why: "힘은 나지만 자외선은 막지 못해요." }, scope: { name: "쌍안경", ok: false, why: "멀리 볼 뿐, 막아 주지 못해요. 해를 보면 위험해요." }
};
export const SAYS = [
  { t: "흐린 날에는 자외선이 하나도 안 와요", a: "no", why: "자외선은 구름을 지나서도 와요. 흐린 날에도 챙겨요." }, { t: "바람이 차가우면 얼굴이 타지 않아요", a: "no", why: "얼굴을 태우는 것은 자외선이에요. 추운 날에도 탈 수 있어요." }, { t: "눈밭에서는 턱 아래쪽도 탈 수 있어요", a: "yes", why: "눈이 자외선을 튕겨서 아래에서도 와요." }, { t: "선크림은 시간이 지나면 다시 발라요", a: "yes", why: "땀이나 눈에 지워져요. 그래서 두 시간마다 다시 발라요." },
  { t: "한낮에는 그늘에서 쉬는 것이 좋아요", a: "yes", why: "해가 높이 뜬 한낮에 자외선이 가장 많이 와요." }, { t: "높은 산은 해에 가까워서 얼굴이 빨리 타요", a: "no", why: "해는 아주 멀리 있어요. 위에 남은 공기가 적은 것이 이유예요." }, { t: "모자만 쓰면 눈밭에서도 걱정 없어요", a: "no", why: "눈이 아래에서 튕겨 줘요. 고글과 선크림도 함께 챙겨요." }, { t: "눈에 안 보여도 자외선은 와요", a: "yes", why: "자외선은 눈에 안 보이는 빛이에요." }
];
/** 가장 빨리(천천히) 차는 곳. lv 0은 높이와 땅만 보면 알 수 있게 */
export function placeQuiz(lv, r) {
  for (;;) { const L = [spot(r), spot(r), spot(r)], v = L.map((p) => rate(p.h, p.g)), slow = lv > 0 && r() < 0.5, w = slow ? Math.min(...v) : Math.max(...v), i = v.indexOf(w); if (new Set(v).size !== 3) continue; if (lv === 0 && (L.some((p) => p.h > L[i].h) || L.some((p) => p.g === "snow" && L[i].g !== "snow"))) continue; if (lv > 0 && !(L.some((p) => p.g === "snow") && L.some((p) => p.g === "grass"))) continue; return { type: "place", lv, list: L, slow, a: String(i) }; }
}
export function gearQuiz(lv, r) { const n = lv ? 3 + int(r, 0, 1) : 3, ks = Object.keys(GEAR), a = shuffle(r, ks.filter((k) => GEAR[k].ok)).slice(0, n), b = shuffle(r, ks.filter((k) => !GEAR[k].ok)).slice(0, 6 - n); return { type: "gear", list: shuffle(r, [...a, ...b]), a }; }
export function sunQuiz(lv, n, r) {
  const plan = [["place", "stop", "gear", "stop", "place"], ["stop", "gear", "stop", "place", "stop"], ["stop", "say", "stop", "say", "stop"]][lv], out = [], used = new Set(), S = shuffle(r, SAYS); for (let i = 0; out.length < n && i < 4000; i++) { const t = plan[out.length % plan.length], q = t === "place" ? placeQuiz(lv, r) : t === "gear" ? gearQuiz(lv, r) : t === "say" ? { type: "say", ...S.pop() } : stopPuzzle(lv, r), k = t === "stop" ? `s${q.answer.m}` : JSON.stringify(q); if (used.has(k)) continue; used.add(k); out.push(q); } return out;
}
/* ── 3 비행 나누기: 한 사람에게 비행 하나씩, 약속한 선 100칸을 넘지 않게 ── */
export const LIMIT = 100, PATHS = { south: { name: "남쪽 길", per: 4 }, mid: { name: "가운데 길", per: 5 }, north: { name: "북쪽 길", per: 6 } }, CREW = ["가", "나", "다", "라"], dose = (f) => PATHS[f.path].per * f.hours;
const perms = (n) => (n ? perms(n - 1).flatMap((p) => Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)])) : [[]]);
/** now[i] = 사람 i가 지금까지 받은 칸. to[j] = 비행 j를 맡는 사람 */
export const fits = (now, fl, to) => to.every((c, j) => now[c] + dose(fl[j]) <= LIMIT), ways = (now, fl) => perms(fl.length).filter((p) => fits(now, fl, p));
export function flightPuzzle(lv, r, not = "") {
  for (;;) {
    const n = lv === 2 ? 4 : 3, F = Array.from({ length: n }, () => ({ path: pick(r, Object.keys(PATHS)), hours: int(r, 2, 14) })).sort((a, b) => dose(a) - dose(b)), d = F.map(dose); if (d.some((v, i) => i && v - d[i - 1] < 5) || d[n - 1] > 84 || (lv && new Set(F.map((f) => f.path)).size < 2)) continue;
    const room = d.map((v, i) => int(r, v, Math.min(i < n - 1 ? d[i + 1] - 1 : 92, v + 14, 92))), crew = shuffle(r, d.map((_, i) => i)), fl = shuffle(r, d.map((_, i) => i)), now = crew.map((i) => LIMIT - room[i]), flights = fl.map((i) => F[i]), to = fl.map((i) => crew.indexOf(i)); if (ways(now, flights).length !== 1 || to.join() === not) continue; return { lv, now, flights, answer: { to } };
  }
}
/* ── 자물쇠: 등불 S줄기, 이불 b장, 눈 거울이면 절반 더 ── */
export const LOCKQ = [{ lv: 0, S: 20, goal: 14, snow: false, answer: { b: 6 } }, { lv: 1, S: 24, goal: 15, snow: false, answer: { b: 9 } }, { lv: 2, S: 20, goal: 18, snow: true, answer: { b: 8 } }], lit = (q, b) => { const a = q.S - b; return a + (q.snow ? bounce(a) : 0); };
