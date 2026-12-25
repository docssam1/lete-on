// 지구와 생명 방 2번(일식과 월식)의 셈. 그림 없이 셈만 한다.
// 한 줄로 세우기: 달의 길을 시계처럼 열둘로 나눈다. 위(북쪽)에서 내려다보면 달은 시계 반대 방향으로 돈다.
// 해 가리기: 해 · 달 · 땅의 크기와 거리는 한 화면에 담으려고 줄인 모형 값이고, 가려지는 모습은 눈에서 해와 달까지 그은 진짜 빛의 길로 셈한다.
import { shuffle } from "../../optics.js?v=31";
const pick = (r, a) => a[Math.floor(r() * a.length)], int = (r, a, b) => a + Math.floor(r() * (b - a + 1)), PI = Math.PI;

/* ── 한 줄로 세우기 ── */
export const wrap = (p) => ((p - 1) % 12 + 12) % 12 + 1, WANT = { solar: "일식", lunar: "월식" };
/** 해에서 달까지 시계 반대 방향으로 몇 칸(0 = 해 쪽, 6 = 해의 반대쪽) */
export const step = (s, p) => ((s - p) % 12 + 12) % 12, spotOf = (s, want) => wrap(s + (want === "solar" ? 0 : 6));
/** 달의 길이 기울었을 때 달의 높이(−1 ~ 1). n = 길이 납작한 판과 만나는 두 점 가운데 하나(1~6), 다른 하나는 n + 6 */
export const height = (p, n) => Math.sin((p - n) * PI / 6), flatNode = (s) => (s - 1) % 6 + 1;
/** 지구에서 본 달의 모양 이름 */
export const PHASE = ["새 달", "초승달", "초승달", "상현달", "볼록한 달", "볼록한 달", "보름달", "볼록한 달", "볼록한 달", "하현달", "그믐달", "그믐달"], phase = (s, p) => PHASE[step(s, p)];
/** 그 자리에서 일어나는 일. n이 없으면 길이 납작하다 */
export const event = (s, p, n = null) => { const e = step(s, p), on = n === null || Math.abs(height(p, n)) < 0.01; return e === 0 && on ? "solar" : e === 6 && on ? "lunar" : ""; };
export function lineupPuzzle(lv, r, not = "") {
  for (;;) {
    const s = int(r, 1, 12), want = r() < 0.5 ? "solar" : "lunar", p = spotOf(s, want); let q;
    if (lv === 0) q = { lv, s, want, answer: { p } };
    else if (lv === 1) { const t = int(r, 4, 9), from = wrap(p + t); q = { lv, s, want, from, answer: { at: t / 12 } }; }
    else q = { lv, s, want, answer: { p, n: flatNode(s) } };
    if (`${s}${want}` === not) continue; return q;
  }
}
/** 때맞춰 멈추기: from에서 시계 반대 방향으로 한 바퀴(k 0 → 1). 몇 칸 지났는지, 얼마나 어긋났는지(+면 지나침) */
export const LAP = 9, GAP = 0.5, late = (q, k) => k * 12 - q.answer.at * 12;

/* ── 해 가리기 ── */
export const SUN = { x: -3.6, r: 0.6 }, MOON = { r: 0.3, near: -1, far: -1.87, up: 0.077 }, EARTH = { x: 3.2, r: 2.3, step: 0.4 }, LOCK = { x: 1.5, near: -0.8, far: -1.87, up: 0.1 };
/** 마을 1(맨 위) ~ 9(맨 아래)의 자리: 둥근 땅의 겉 */
export const town = (v) => { const y = (5 - v) * EARTH.step; return [EARTH.x - Math.sqrt(EARTH.r ** 2 - y ** 2), y]; };
export const moonAt = (k, d = "near") => [MOON[d], k * MOON.up], lockMoon = (k, d = "near") => [LOCK[d], k * LOCK.up];
/** 눈(ex, ey)에서 본 모습: 해의 겉보기 반지름을 1로 했을 때 달의 반지름 rm과 위아래로 어긋난 만큼 off(+면 달이 위) */
export function look([mx, my], [ex, ey], sx = SUN.x, sr = SUN.r, mr = MOON.r) {
  const ds = Math.hypot(sx - ex, ey), dm = Math.hypot(mx - ex, my - ey), rs = Math.asin(sr / ds), rm = Math.asin(mr / dm), sep = Math.atan2(my - ey, ex - mx) - Math.atan2(0 - ey, ex - sx), a = Math.abs(sep);
  return { rm: rm / rs, off: sep / rs, kind: a >= rs + rm ? "none" : rm - rs >= a ? "total" : rs - rm > a ? "ring" : "part" };
}
/** 해와 달에 함께 닿는 곧은 선(접선): umb = 같은 쪽끼리(진한 그림자), pen = 엇갈려서(옅은 그림자). 달에 닿은 점 → x = far, sun = 해에 닿은 점. 위 · 아래 차례 */
export function cones([mx, my], far, sx = SUN.x, sr = SUN.r, mr = MOON.r) {
  const D = Math.hypot(mx - sx, my), dx = (mx - sx) / D, dy = my / D, side = (q, cross) => { const s = (cross ? -(sr + mr) : sr - mr) / D, c = Math.sqrt(1 - s * s), n = [s * dx - q * c * dy, s * dy + q * c * dx], p = [mx + mr * n[0], my + mr * n[1]], k = -n[0] / n[1]; return { sun: [sx + (cross ? -sr : sr) * n[0], (cross ? -sr : sr) * n[1]], a: p, b: [far, p[1] + k * (far - p[0])] }; };
  const umb = [side(1), side(-1)], pen = [side(1, true), side(-1, true)], w0 = umb[0].a[1] - umb[1].a[1], w1 = umb[0].b[1] - umb[1].b[1], cut = w1 > 0 ? 1 : w0 / (w0 - w1), to = (l) => [l.a[0] + (l.b[0] - l.a[0]) * cut, l.a[1] + (l.b[1] - l.a[1]) * cut];
  return { umb: [umb[0].a, to(umb[0]), to(umb[1]), umb[1].a], pen: [pen[0].a, pen[0].b, pen[1].b, pen[1].a], beam: [umb[0].sun, umb[0].a, umb[1].a, umb[1].sun] };
}
export const same = (a, b) => a.kind === b.kind && (a.kind !== "part" || Math.abs(a.off - b.off) < 0.25);
export const SEE = { total: "완전히 가려진 해", ring: "고리만 남은 해", part: "일부가 가려진 해", none: "안 가려진 해" };
/** 해가 가려진 넓이(0~1): 두 동그라미가 겹친 곳 */
export function covered({ rm, off, kind }) { if (kind === "none") return 0; if (kind === "total") return 1; if (kind === "ring") return rm * rm; const d = Math.abs(off), a = Math.acos((d * d + 1 - rm * rm) / (2 * d)), b = Math.acos((d * d + rm * rm - 1) / (2 * d * rm)); return (a - Math.sin(2 * a) / 2 + rm * rm * (b - Math.sin(2 * b) / 2)) / PI; }
export const TOWNS = [1, 2, 3, 4, 5, 6, 7, 8, 9], KS = Array.from({ length: 13 }, (_, i) => i - 6);
/* 마을 찾기(0 · 1): 달의 자리마다, 보이는 모습이 그 마을 하나에서만 나오는 문제 */
export const SPOTS = [["near", [-6, -3, 0, 3, 6]], ["far", [-4, -2, 0, 2, 4]]].flatMap(([d, ks]) => ks.flatMap((k) => TOWNS.map((v) => ({ d, k, v, see: look(moonAt(k, d), town(v)) })).filter((q, _, all) => q.see.kind !== "none" && all.filter((o) => same(o.see, q.see)).length === 1)));
/* 달 맞추기(2): 마을은 그대로, 달의 높이와 거리를 고른다. 답이 하나뿐인 것만 */
export const AIMS = TOWNS.flatMap((v) => ["total", "ring"].map((want) => ({ v, want, all: ["near", "far"].flatMap((d) => KS.filter((k) => look(moonAt(k, d), town(v)).kind === want).map((k) => ({ d, k }))) }))).filter((q) => q.all.length === 1).map(({ v, want, all }) => ({ v, want, ...all[0] }));
export function bitePuzzle(lv, r, not = "") {
  for (;;) { const q = lv < 2 ? pick(r, SPOTS.filter((x) => lv || x.d === "near")) : pick(r, AIMS), a = lv < 2 ? { v: q.v } : { k: q.k, d: q.d }; if (JSON.stringify(a) === not) continue; return { lv, ...q, answer: a }; }
}
/* 자물쇠: 등불(해)과 자물쇠 배의 창 사이에서 달 구슬을 움직인다. y = 자물쇠의 높이 */
export const lockSee = (k, y, d = "near") => look(lockMoon(k, d), [LOCK.x, y]);
export const lockFit = (y, ds = ["near"], want = "total") => ds.flatMap((d) => KS.filter((k) => lockSee(k, y, d).kind === want).map((k) => ({ k, d })));


export const LOCKQ = [{ lv: 0, y: 0.35, two: false, answer: { k: 2 } }, { lv: 1, y: -0.6, two: false, answer: { k: -3 } }, { lv: 2, y: 0.6, two: true, answer: { k: 3, d: "near" } }];

/* ── 하늘 알아맞히기 ── kind: 해가 가려짐(solar) · 달이 그림자에 들어감(lunar) · 달의 모양이 달라 보일 뿐(shape). pos = 해가 왼쪽(9시)일 때 달의 자리 */
export const KINDS = { solar: "일식", lunar: "월식", shape: "달의 모양 변화" };
export const SKIES = {
  suntotal: { name: "개기 일식", kind: "solar", pos: 9, look: "까만 해", why: "달이 해를 몽땅 가렸어요." }, sunpart: { name: "부분 일식", kind: "solar", pos: 9, look: "한입 베어 문 해", why: "달이 해의 일부를 가렸어요." }, sunring: { name: "금환 일식", kind: "solar", pos: 9, look: "반지 같은 해", why: "달이 조금 멀어서 해의 테두리가 남았어요." },
  moonred: { name: "개기 월식", kind: "lunar", pos: 3, look: "붉은 보름달", why: "달이 지구 그림자 속에 다 들어갔어요." }, moonpart: { name: "부분 월식", kind: "lunar", pos: 3, look: "둥글게 어두운 달", why: "달의 일부가 지구 그림자에 들어갔어요." },
  crescent: { name: "초승달", kind: "shape", pos: 8, look: "눈썹 같은 달", why: "햇빛 받은 쪽이 조금만 보여요." }, half: { name: "상현달", kind: "shape", pos: 6, look: "오른쪽 반달", why: "햇빛 받은 쪽이 절반만 보여요." }, full: { name: "보름달", kind: "shape", pos: 3, look: "둥근 보름달", why: "햇빛 받은 쪽이 다 보여요." }
};
export const SAYS = [
  { t: "달이 해와 지구 사이에 있어요", a: "solar", why: "달이 해를 가려서 일식이 일어나요." }, { t: "지구가 해와 달 사이에 있어요", a: "lunar", why: "지구 그림자가 달에 닿아서 월식이 일어나요." },
  { t: "보름달이 뜬 밤에만 일어나요", a: "lunar", why: "보름달은 해의 반대쪽에 있어서 지구 그림자에 들어갈 수 있어요." }, { t: "낮에 해를 볼 때 일어나요", a: "solar", why: "해가 가려지는 일이라 낮에 볼 수 있어요." },
  { t: "달 그림자가 땅에 떨어져요", a: "solar", why: "달 그림자 속에 있는 사람만 해가 사라진 것을 봐요." }, { t: "달이 떠 있는 곳이면 어디서나 볼 수 있어요", a: "lunar", why: "달이 정말 어두워지니까, 달이 보이는 곳 모두에서 볼 수 있어요." },
  { t: "좁은 곳에서만 완전히 가려져 보여요", a: "solar", why: "땅에 떨어지는 달의 진한 그림자가 아주 작아요." }, { t: "안경 없이 맨눈으로 봐도 괜찮아요", a: "lunar", why: "어두워진 달은 눈이 부시지 않아요. 해는 맨눈으로 보면 안 돼요." }
];
export const ASKS = [
  { q: "일식이 달마다 일어나지 않는 이유는?", a: "달의 길이 조금 기울어서", no: ["달이 가끔 멈춰 서서", "해가 가끔 꺼져서"], why: "달은 거의 늘 해의 조금 위나 아래로 비켜 지나가요.", hint: "달이 지나는 길의 기울기를 떠올려요." },
  { q: "월식 때 달이 붉게 보이는 이유는?", a: "지구 공기를 지난 붉은빛이 닿아서", no: ["달이 뜨거워져서", "달이 스스로 붉은빛을 내서"], why: "지구 공기를 지나며 꺾인 붉은 햇빛이 그림자 속의 달을 비춰요.", hint: "저녁노을이 붉은 것과 이어서 생각해요." },
  { q: "작은 달이 커다란 해를 다 가릴 수 있는 이유는?", a: "달이 훨씬 가까이 있어서", no: ["달이 해보다 커서", "해가 갑자기 작아져서"], why: "해는 달보다 400배 크지만 400배 멀리 있어서 비슷한 크기로 보여요.", hint: "손가락으로 먼 산을 가려 본 적이 있나요?" },
  { q: "해를 볼 때 꼭 해야 하는 일은?", a: "해 보는 안경 쓰기", no: ["선글라스 두 개 쓰기", "망원경으로 크게 보기"], why: "햇빛은 아주 세서 눈을 다칠 수 있어요. 선글라스로는 막지 못해요.", hint: "햇빛을 충분히 막아 주는 것이 무엇일까요?" }
];
/** 다음에 올 모습(북쪽 나라에서 남쪽 하늘을 볼 때): 일식은 해의 오른쪽부터, 월식은 달의 왼쪽부터 가려진다 */
export const NEXT = [{ t: "해가 오른쪽부터 조금 가려졌어요. 바로 다음 모습은?", from: "sun1", a: "sun2", no: ["sun4", "sun0"], hint: "달은 해 앞을 오른쪽에서 왼쪽으로 지나가요. 갑자기 건너뛰지 않아요." }, { t: "보름달의 왼쪽이 조금 어두워졌어요. 바로 다음 모습은?", from: "moon1", a: "moon2", no: ["moon4", "moon0"], hint: "그림자는 왼쪽부터 조금씩 덮어 가요. 갑자기 건너뛰지 않아요." }];
export function skyQuiz(lv, n, r) {
  const by = (k) => shuffle(r, Object.keys(SKIES).filter((x) => SKIES[x].kind === k)), S = by("solar"), L = by("lunar"), M = by("shape");
  if (lv === 0) return shuffle(r, [S[0], S[1], L[0], L[1], M[0]]).slice(0, n).map((k) => ({ type: "one", sky: k, a: SKIES[k].kind }));
  if (lv === 1) { const nx = shuffle(r, NEXT), k3 = shuffle(r, ["solar", "lunar", "shape"]); return Array.from({ length: n }, (_, i) => { if (i % 2) return { type: "next", ...nx[(i >> 1) % 2], opts: shuffle(r, [nx[(i >> 1) % 2].a, ...nx[(i >> 1) % 2].no]) }; const want = k3[(i >> 1) % 3], a = shuffle(r, by(want)).slice(0, 2), b = shuffle(r, Object.keys(SKIES).filter((x) => SKIES[x].kind !== want)).slice(0, 3); return { type: "all", want, list: shuffle(r, [...a, ...b]), a }; }); }
  const s = shuffle(r, SAYS), q = shuffle(r, ASKS); return Array.from({ length: n }, (_, i) => (i % 2 ? { type: "ask", ...q[i >> 1] } : { type: "say", ...s[i >> 1] }));
}
