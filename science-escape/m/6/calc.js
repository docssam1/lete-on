// 에너지 방 6번(번개와 금속 껍데기)의 셈. 그림 없이 셈만 한다.
// 번개 길: 작은 모형 번개는 맞닿은 금속으로만 흐르고, 집에 붙은 금속이 있으면 집으로도 흐른다(이해를 돕는 규칙. 진짜 번개는 나무에도 떨어진다).
// 천둥: 소리는 1초에 약 340 m, 3초에 약 1 km(실제 값).
import { shuffle } from "../../optics.js?v=21";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));

/* ── 게임 1 번개 길 잇기 ── */
export const W = 5, H = 4, N = W * H, row = (i) => Math.floor(i / W), col = (i) => i % W;
export const near = (i) => [row(i) > 0 ? i - W : -1, col(i) > 0 ? i - 1 : -1, col(i) < W - 1 ? i + 1 : -1, row(i) < H - 1 ? i + W : -1].filter((x) => x >= 0);
/** 물건 열두 가지: 금속은 전기가 잘 흐른다 */
export const ITEMS = { coin: { name: "동전", metal: true }, nail: { name: "쇠못", metal: true }, key: { name: "열쇠", metal: true }, spoon: { name: "쇠숟가락", metal: true }, clip: { name: "클립", metal: true }, pot: { name: "냄비", metal: true }, eraser: { name: "지우개", why: "지우개는 고무라서" }, wood: { name: "나무토막", why: "나무토막은 금속이 아니라서" }, cup: { name: "유리컵", why: "유리컵은 금속이 아니라서" }, straw: { name: "빨대", why: "빨대는 플라스틱이라서" }, boots: { name: "장화", why: "장화는 고무라서" }, paper: { name: "종이", why: "종이는 금속이 아니라서" } };
const METALS = Object.keys(ITEMS).filter((k) => ITEMS[k].metal), OTHERS = Object.keys(ITEMS).filter((k) => !ITEMS[k].metal);
/** 금속으로 이어진 덩어리(구름 밑 칸에서부터). on(i) = 금속인가 */
export function reach(on, top) { if (!on(top)) return []; const out = [top], seen = new Set(out); for (let k = 0; k < out.length; k++) for (const j of near(out[k])) if (on(j) && !seen.has(j)) { seen.add(j); out.push(j); } return out; }
/** 구름 밑 칸에서 땅에 닿는 칸까지 가장 짧은 길. 없으면 갈 수 있는 가장 먼 칸까지 */
export function route(on, top) { if (!on(top)) return []; const from = { [top]: -1 }, q = [top]; let end = top; for (let k = 0; k < q.length; k++) { end = q[k]; if (row(end) === H - 1) break; for (const j of near(end)) if (on(j) && !(j in from)) { from[j] = end; q.push(j); } } const p = []; for (let i = end; i >= 0; i = from[i]) p.unshift(i); return p; }
/** 땅까지 가는 겹치지 않는 길의 수(lv 0) */
export function ways(on, top) { let n = 0; const seen = new Set(), go = (i) => { if (row(i) === H - 1) { n++; return; } seen.add(i); for (const j of near(i)) if (on(j) && !seen.has(j)) go(j); seen.delete(i); }; if (on(top)) go(top); return n; }
const touches = (list, house) => list.some((i) => near(i).includes(house));
/** 조각을 put에 놓았을 때: ok 땅으로 안전하게 · house 집으로 흐름 · cut 끊김 · top 첫 칸이 빔 */
export function test(q, put) { const on = (i) => q.cells[i] === "m" || put.includes(i), g = reach(on, q.top); if (!g.length) return "top"; if (touches(g, q.house)) return "house"; return g.some((i) => row(i) === H - 1) ? "ok" : "cut"; }
/** 가장 적은 조각으로 푸는 방법 모두 */
export function best(cells, top, house, safe = true) {
  let min = 99, sets = new Map(); const seen = new Set(), used = []; const go = (i) => {
    const c = cells[i]; if (c !== "." && c !== "m") return; if (c === ".") used.push(i); if (used.length <= min) { if (row(i) === H - 1) { const s = [...used].sort((a, b) => a - b); if (!safe || test({ cells, top, house }, s) === "ok") { if (s.length < min) { min = s.length; sets = new Map(); } sets.set(s.join(), s); } } else { seen.add(i); for (const j of near(i)) if (!seen.has(j)) go(j); seen.delete(i); } } if (c === ".") used.pop(); };
  go(top); return { min, sets: [...sets.values()] };
}
export function rodPuzzle(lv, r, not = "") {
  for (;;) {
    const top = int(r, 0, W - 1), house = W * (H - 1) + int(r, 0, W - 1), ban = new Set([house, ...near(house)]);
    if (lv === 0) {
      /* 길 하나를 먼저 긋고, 샛길이 생기지 않게 미끼 금속을 섞는다 */
      const path = [top]; let bad = false; while (row(path.at(-1)) < H - 1) { const i = path.at(-1), next = near(i).filter((j) => j !== i - W && !path.includes(j) && !ban.has(j) && !near(j).some((k) => k !== i && path.includes(k))); if (!next.length || path.length > 9) { bad = true; break; } path.push(pick(r, next)); } if (bad || path.length < 6) continue;
      const metal = new Set(path); for (const i of shuffle(r, Array.from({ length: N }, (_, k) => k))) { if (metal.size >= path.length + 4) break; if (metal.has(i) || i === house) continue; metal.add(i); if (ways((k) => metal.has(k), top) !== 1 || touches(reach((k) => metal.has(k), top), house)) metal.delete(i); } if (metal.size < path.length + 2) continue;
      const cells = Array.from({ length: N }, (_, i) => (i === house ? "h" : pick(r, metal.has(i) ? METALS : OTHERS))), answer = { path }; if (JSON.stringify(answer) === not) continue; return { lv, top, house, cells, answer };
    }
    const cells = Array(N).fill("."); cells[house] = "h"; const free = shuffle(r, cells.map((_, i) => i).filter((i) => i !== house && i !== top)), nm = int(r, 2, lv === 1 ? 3 : 5), nx = int(r, 3, lv === 1 ? 6 : 5); free.slice(0, nm).forEach((i) => { cells[i] = "m"; }); free.slice(nm, nm + nx).forEach((i) => { cells[i] = r() < 0.5 ? "w" : "r"; });
    const { min, sets } = best(cells, top, house); if (sets.length !== 1 || (lv === 1 ? min < 2 || min > 4 || new Set(sets[0].map(col)).size < 2 : min < 3 || min > 6)) continue; if (lv === 2 && best(cells, top, house, false).min >= min) continue;
    const answer = { put: sets[0] }; if (JSON.stringify(answer) === not) continue; return { lv, top, house, cells, k: min, answer };
  }
}

/* ── 게임 2 천둥까지 세기 ── */
export const SPEED = 340, SPAN = 12, NEAR = 0.65, TIMES = [3, 4, 5, 6, 7, 8, 9, 10], far = (t) => (t % 3 ? `${SPEED * t} m` : `${t / 3} km`);
/** 지도: 빨간 집과 파란 집은 3 km 떨어져 있다. a · b = 빨간 집 · 파란 집에서 잰 거리(km) */
export const GAP = 3, spot = (a, b) => { const u = (a * a - b * b + GAP * GAP) / (2 * GAP); return [u - GAP / 2, Math.sqrt(Math.max(0, a * a - u * u))]; };
export const SPOTS = [1, 2, 3, 4].flatMap((a) => [1, 2, 3, 4].map((b) => [a, b])).filter(([a, b]) => Math.abs(a - b) < GAP && a + b > GAP), NAMES = ["가", "나", "다", "라", "마"];
const close = (p, q) => Math.hypot(spot(...p)[0] - spot(...q)[0], spot(...p)[1] - spot(...q)[1]) < 1.05;
export function flashPuzzle(lv, r, not = "") {
  for (;;) {
    if (lv === 2) { const list = shuffle(r, SPOTS).slice(0, 5).sort((p, q) => spot(...p)[0] - spot(...q)[0] || p[0] - q[0]), k = int(r, 0, 4), [a, b] = list[k], answer = { a, b }; if (JSON.stringify(answer) === not || list.some((p, i) => list.some((q, j) => j > i && close(p, q)))) continue; return { lv, a, b, list, k, answer }; }
    const t = pick(r, TIMES), answer = { at: t / SPAN }; if (JSON.stringify(answer) === not) continue;
    const right = far(t), wrong = t % 3 ? [`${SPEED} m`, `${SPEED * (t + (t > 6 ? -2 : 2))} m`] : [`${t} km`, `${t / 3 + 1} km`]; return { lv, t, answer, right, list: shuffle(r, [right, ...wrong]) };
  }
}

/* ── 게임 3 어디가 안전할까 ── */
export const COVERS = {
  can: { name: "금속 통", ok: true, why: "전기가 금속 겉면을 타고 땅으로 흘러가요." }, bird: { name: "금속 새장", ok: true, why: "틈이 있어도 금속 살을 타고 땅으로 흘러가요." }, foil: { name: "포일로 싼 상자", ok: true, why: "포일은 얇아도 금속이라 겉면으로 흘러가요." }, kettle: { name: "뒤집은 냄비", ok: true, why: "냄비의 금속 겉면을 타고 땅으로 흘러가요." },
  box: { name: "종이 상자", ok: false, why: "종이에는 전기가 타고 흐를 길이 없어서 인형에게 튀어요." }, jar: { name: "유리병", ok: false, why: "유리에는 전기가 타고 흐를 길이 없어서 인형에게 튀어요." }, tub: { name: "플라스틱 통", ok: false, why: "플라스틱에는 전기가 흐를 길이 없어서 인형에게 튀어요." }, umb: { name: "비닐우산", ok: false, why: "몸을 둘러싼 금속이 없고, 높이 솟아서 더 위험해요." }
};
export const PLACES = {
  car: { name: "창문 닫은 차 안", short: "차 안", ok: true, why: "금속 겉면을 타고 땅으로 흘러가요." }, bus: { name: "버스 안", short: "버스 안", ok: true, why: "버스도 금속 껍데기라서 겉면으로 흘러가요." }, home: { name: "피뢰침이 있는 건물 안", short: "건물 안", ok: true, why: "피뢰침이 번개를 받아 전선으로 땅에 보내요." }, metro: { name: "지하철역 안", short: "지하철역", ok: true, why: "땅속 건물 안이라 번개가 닿지 않아요." },
  tree: { name: "큰 나무 아래", short: "나무 아래", ok: false, why: "나무에 떨어진 번개가 옆 사람에게 튈 수 있어요." }, field: { name: "넓은 들판", short: "넓은 들판", ok: false, why: "둘레에서 내가 가장 높아서 번개가 떨어지기 쉬워요." }, pool: { name: "바닷물 속", short: "바닷물", ok: false, why: "물을 타고 전기가 퍼져서 위험해요." }, tent: { name: "천막 안", short: "천막", ok: false, why: "천에는 전기가 타고 흐를 길이 없어요." }, bike: { name: "자전거 위", short: "자전거", ok: false, why: "금속이 몸을 둘러싸지 않아서 지켜 주지 못해요." }, peak: { name: "산꼭대기", short: "산꼭대기", ok: false, why: "높은 곳일수록 번개가 떨어지기 쉬워요." }
};
export const ALL = { ...COVERS, ...PLACES };
/** 이럴 땐 이렇게: a가 맞는 행동 */
export const DOS = [
  { t: "들판에서 노는데 천둥이 들려요", pic: "field", a: "가까운 건물이나 차 안으로 들어가요", b: ["큰 나무 밑으로 뛰어가요", "우산을 높이 들어요"], why: "건물이나 차 안이 가장 안전해요. 천둥이 들리면 바로 들어가요." },
  { t: "차 안에 있는데 번개가 쳐요", pic: "car", a: "창문을 닫고 금속을 만지지 않아요", b: ["창문을 열고 손을 내밀어요", "얼른 내려서 뛰어가요"], why: "창문까지 닫으면 금속 껍데기가 몸을 빙 둘러싸요." },
  { t: "들판에 있는데 숨을 건물이 없어요", pic: "peak", a: "나무에서 멀리 떨어져 쪼그려 앉아요", b: ["땅에 길게 누워요", "가장 높은 언덕에 올라가요"], why: "몸을 낮추고 두 발을 모아요. 누우면 땅으로 퍼지는 전기가 몸에 흐를 수 있어요." },
  { t: "바다에서 노는데 먹구름이 몰려와요", pic: "pool", a: "바로 물에서 나와 건물로 들어가요", b: ["물속으로 잠수해요", "튜브 위에 앉아 기다려요"], why: "바닷물에는 전기가 잘 흘러요. 바로 나와서 건물 안으로 가요." },
  { t: "자전거를 타는데 번쩍 빛났어요", pic: "bike", a: "자전거를 세워 두고 건물로 들어가요", b: ["자전거를 꽉 붙잡고 서요", "나무에 기대어 쉬어요"], why: "금속 자전거에서 떨어져서 건물 안으로 가요." },
  { t: "들판에 친구 여럿이 함께 있어요", pic: "tree", a: "서로 멀리 떨어져서 몸을 낮춰요", b: ["손을 꼭 잡고 모여 서요", "우산 하나에 다 같이 모여요"], why: "모여 있으면 한 사람에게 흐른 전기가 옆 사람에게도 가요." },
  { t: "번개가 멈춘 것 같아요. 언제 나갈까요", pic: "home", a: "마지막 천둥 뒤 30분쯤 기다려요", b: ["바로 뛰어나가요", "셋까지만 세고 나가요"], why: "비가 그쳐도 번개가 또 칠 수 있어요. 30분쯤 기다려요." },
  { t: "집 안에 있는데 번개가 가까워요", pic: "home", a: "창가와 전기 제품에서 떨어져요", b: ["베란다에 나가 구경해요", "젖은 손으로 플러그를 뽑아요"], why: "전선이나 창가로 전기가 들어올 수 있어요. 방 가운데가 좋아요." }
];
export function cageQuiz(lv, n, r) {
  const Q = (T) => ({ yes: shuffle(r, Object.keys(T).filter((k) => T[k].ok)), no: shuffle(r, Object.keys(T).filter((k) => !T[k].ok)) });
  if (lv === 0) { const { yes, no } = Q(COVERS); return shuffle(r, ["yes", "yes", "no", "no", r() < 0.5 ? "yes" : "no"]).slice(0, n).map((a) => ({ type: "one", k: (a === "yes" ? yes : no).pop(), a })); }
  const all = (T, set) => { const { yes, no } = Q(T), k = 2 + Math.floor(r() * 2), list = shuffle(r, [...yes.slice(0, k), ...no.slice(0, 5 - k)]); return { type: "all", set, list, a: list.filter((x) => T[x].ok !== (set === "danger")) }; };
  if (lv === 1) { const f = r() < 0.5 ? 0 : 1; return Array.from({ length: n }, (_, i) => ((i + f) % 2 ? all(COVERS, "cover") : all(PLACES, "place"))); }
  const D = shuffle(r, DOS); return Array.from({ length: n }, (_, i) => (i % 3 === 1 ? all(PLACES, "danger") : { type: "do", ...D[i] }));
}
