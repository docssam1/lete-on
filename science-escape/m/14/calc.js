// 물질 방 4번(타는 데 필요한 산소)의 셈. 그림 없이 셈만 한다.
// 공기 100칸 가운데 산소는 21칸쯤이고, 촛불은 16칸쯤에서 꺼진다(실제 값에 가깝다. 산소가 다 없어지는 것이 아니다). 초 하나가 1 L에 10초, 숯불이 1초에 오르는 온도, 공기구멍 칸 수는 이해를 돕는 모형 값이다.
import { shuffle } from "../../optics.js?v=18";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const SEC = 10, FULL = 21, OUT = 16, JARS = [1, 2, 3, 4, 6], MAXL = 6, MAXC = 5, NAMES = ["가", "나", "다", "라"];
/** 병 L 리터에 초 n개: 타는 시간(초). 초가 많으면 산소를 나누어 쓴다 */
export const burn = (L, n = 1) => SEC * L / n, minJar = (n, t) => Math.ceil(t * n / SEC - 1e-9), maxCandle = (L, t) => Math.floor(SEC * L / t + 1e-9);
/** u(0 → 1)만큼 탔을 때 공기 100칸 가운데 산소 칸 */
export const oxy = (u) => FULL - (FULL - OUT) * Math.max(0, Math.min(1, u));

/* 게임 1 유리병 촛불: 0 병 고르기 · 1 병 크기 맞추기와 꺼지는 차례 · 2 가장 작은 병과 가장 많은 초 */
export const EXACT = [2, 3].flatMap((n) => [1, 2, 3, 4, 5, 6].map((L) => ({ n, L, goal: burn(L, n) }))).filter((q) => q.goal % 1 === 0);
export const SMALL = [2, 3, 4, 5].flatMap((n) => [5, 8, 12, 14, 15, 16, 18, 20, 25].map((goal) => ({ n, goal, L: minJar(n, goal) }))).filter((q) => q.L >= 2 && q.L <= MAXL), MANY = [2, 3, 4, 5, 6].flatMap((L) => [8, 9, 12, 14, 15, 16, 18, 20, 25].map((goal) => ({ L, goal, n: maxCandle(L, goal) }))).filter((q) => q.n >= 2 && q.n < MAXC);
export function orderPuzzle(r) { for (;;) { const list = Array.from({ length: 4 }, () => ({ L: pick(r, JARS), n: int(r, 1, 3) })), t = list.map((x) => burn(x.L, x.n)); if (t.some((v) => v % 1) || t.some((v, i) => t.some((w, j) => j > i && Math.abs(v - w) < 5)) || new Set(list.map((x) => x.n)).size < 2) continue; const order = [0, 1, 2, 3].sort((a, b) => t[a] - t[b]); if (order.join() === "0,1,2,3") continue; return { lv: 1, type: "order", list, t, answer: { order } }; } }
export function jarPuzzle(lv, r, i = 0) {
  if (lv === 0) { const L = pick(r, JARS); return { lv, type: "pick", n: 1, goal: burn(L), answer: { L } }; }
  if (lv === 1) { if (i % 2) return orderPuzzle(r); const q = pick(r, EXACT); return { lv, type: "dial", n: q.n, goal: q.goal, answer: { L: q.L } }; }
  if (i % 2) { const q = pick(r, MANY); return { lv, type: "many", L: q.L, goal: q.goal, answer: { n: q.n } }; } const q = pick(r, SMALL); return { lv, type: "small", n: q.n, goal: q.goal, answer: { L: q.L } };
}

/* 게임 2 부채질로 살리기: 부채질 1초에 up도 오르고, 멈추면 1초에 down도 식는다. 0 온도계 보고 멈추기 · 1 가린 온도계 · 2 식을 것까지 생각하기 */
export const SPAN = 10, TOP = 900, hot = (T0, up, s) => T0 + up * s, need = (T0, up, goal) => (goal - T0) / up;
export function fanPuzzle(lv, r) {
  for (;;) {
    if (lv === 0) { const T0 = pick(r, [300, 350, 400]), s = int(r, 3, 9); if (hot(T0, 50, s) > 800) continue; return { lv, T0, up: 50, goal: hot(T0, 50, s), answer: { s } }; }
    if (lv === 1) { const T0 = pick(r, [300, 340, 400, 450]), up = pick(r, [40, 50, 60, 70, 100]), s = int(r, 3, 8), goal = hot(T0, up, s); if (goal < 550 || goal > 860) continue; return { lv, T0, up, goal, answer: { s } }; }
    const T0 = pick(r, [300, 350, 400]), down = pick(r, [10, 20, 30]), wait = int(r, 3, 5), goal = pick(r, [500, 550, 600, 650, 700]), stop = goal + down * wait, s = need(T0, 50, stop); if (s < 3 || s > 9 || stop > 830) continue; return { lv, T0, up: 50, down, wait, goal, stop, answer: { s } };
  }
}

/* 게임 3 불이 꺼진 이유. 셋 가운데 무엇이 없어졌나 */
export const THREE3 = { fuel: "탈 것", air: "산소", heat: "높은 온도" };
export const METHODS = {
  valve: { name: "가스 밸브 잠그기", did: "가스레인지의 밸브를 잠갔어요", by: "fuel", why: "타는 가스가 더는 나오지 않아요." }, logs: { name: "장작 빼내기", did: "모닥불에서 장작을 모두 빼냈어요", by: "fuel", why: "불이 태울 나무가 없어졌어요." }, wick: { name: "심지 집기", did: "핀셋으로 초의 심지를 꼭 집었어요", by: "fuel", why: "녹은 초가 심지를 타고 올라오지 못해요." },
  cap: { name: "램프 뚜껑 덮기", did: "알코올램프에 뚜껑을 덮었어요", by: "air", why: "뚜껑이 산소를 막았어요." }, sand: { name: "모래로 덮기", did: "모닥불을 모래로 덮었어요", by: "air", why: "모래가 산소를 막았어요." }, jar: { name: "유리병 씌우기", did: "촛불에 유리병을 씌웠어요", by: "air", why: "병 속의 산소가 모자라졌어요." },
  spray: { name: "물 뿌리기", did: "촛불에 분무기로 물을 뿌렸어요", by: "heat", why: "물이 열을 빼앗아 차가워졌어요." }, water: { name: "물 붓기", did: "모닥불에 물을 부었어요", by: "heat", why: "물이 열을 빼앗아 차가워졌어요." }, coil: { name: "찬 구리선 씌우기", did: "촛불에 차가운 구리선을 씌웠어요", by: "heat", why: "찬 구리선이 열을 빼앗아 갔어요." }
};
export const SAYS = [
  { t: "모닥불이 다 타고 재만 남아서 꺼졌어요", a: "fuel", why: "태울 나무가 더는 없어요." }, { t: "돌멩이에 불을 가까이 대도 타지 않아요", a: "fuel", why: "돌멩이는 타는 물질이 아니에요." }, { t: "산불이 나무도 풀도 없는 빈 땅 앞에서 멈췄어요", a: "fuel", why: "빈 땅에는 태울 것이 없어요." },
  { t: "화로의 공기구멍을 꼭 막았더니 숯불이 꺼졌어요", a: "air", why: "구멍이 막혀 새 산소가 못 들어와요." }, { t: "장작을 빈틈없이 꽉 쌓았더니 연기만 나고 잘 안 타요", a: "air", why: "틈이 없어서 산소가 들어가지 못해요." }, { t: "공기가 없는 달에서는 촛불을 켤 수 없어요", a: "air", why: "달에는 산소가 없어요." },
  { t: "성냥을 아주 천천히 그었더니 불이 안 붙어요", a: "heat", why: "불이 붙을 만큼 뜨거워지지 않았어요." }, { t: "물에 흠뻑 젖은 장작은 불이 잘 안 붙어요", a: "heat", why: "물이 열을 빼앗아서 뜨거워지지 못해요." }, { t: "굵은 통나무에 성냥불 하나만 댔더니 불이 안 붙어요", a: "heat", why: "통나무가 커서 성냥불만으로는 뜨거워지지 못해요." }
];
export const FIXES = [
  { t: "숯은 넉넉한데 공기구멍이 닫혀서 불이 꺼져 가요", a: "공기구멍 열기", no: ["숯을 꽉 채워 넣기", "뚜껑까지 꼭 덮기"], by: "air", why: "구멍으로 새 산소가 들어와요." }, { t: "장작을 빈틈없이 쌓아서 연기만 나요", a: "장작 사이에 틈 만들기", no: ["장작을 더 꽉 쌓기", "흙으로 둘레를 막기"], by: "air", why: "틈으로 산소가 들어가요." },
  { t: "굵은 통나무에 성냥불을 대도 불이 안 붙어요", a: "잔가지부터 태워 뜨겁게 하기", no: ["통나무를 물에 적시기", "통나무를 하나 더 놓기"], by: "heat", why: "잔가지의 불이 통나무를 충분히 데워요." }, { t: "모닥불에 하얀 재만 남았어요", a: "마른 장작 넣기", no: ["재를 더 덮기", "부채질만 계속하기"], by: "fuel", why: "태울 것이 새로 생겨요." }
];
export function threeQuiz(lv, n, r) {
  const K = Object.keys(METHODS), of = (c) => shuffle(r, K.filter((k) => METHODS[k].by === c)), C = shuffle(r, Object.keys(THREE3));
  if (lv === 0) { const q = Object.fromEntries(C.map((c) => [c, of(c)])), kinds = shuffle(r, [...C, C[0], C[1]]); return kinds.slice(0, n).map((c) => ({ type: "one", way: q[c].pop(), a: c })); }
  if (lv === 1) return Array.from({ length: n }, (_, i) => { const c = C[i % 3], k = 2 + (r() < 0.5 ? 1 : 0), a = of(c).slice(0, k), b = shuffle(r, K.filter((x) => METHODS[x].by !== c)).slice(0, 5 - k); return { type: "all", by: c, list: shuffle(r, [...a, ...b]), a }; });
  const S = shuffle(r, SAYS), F = shuffle(r, FIXES); return Array.from({ length: n }, (_, i) => (i % 2 ? { type: "fix", ...F[i >> 1], list: shuffle(r, [F[i >> 1].a, ...F[i >> 1].no]) } : { type: "say", ...S[i >> 1] }));
}

/* 숯불 자물쇠: 숯 하나가 1분에 산소 each칸을 쓰고, 공기구멍 하나로 1분에 give칸이 들어온다. 구멍은 가장 적게 */
export const HOLES = 6, holesFor = (c, each, give) => Math.ceil(c * each / give), LOCKS = [{ c: 3, each: 2, give: 3 }, { c: 4, each: 3, give: 2 }, { c: 5, each: 3, give: 4 }].map((q) => ({ ...q, want: q.c * q.each, answer: { h: holesFor(q.c, q.each, q.give) } }));
