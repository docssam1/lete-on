// 지구와 생명 방 3번(지구 자기장)의 셈. 그림 없이 셈만 한다.
// 바늘 방향은 막대자석의 두 끝(N극 · S극)이 만드는 진짜 자기장으로 셈한다. 북쪽이 움직인 길은 실제로 잰 자리(위도 · 경도)를 이었고, 빠르기 50 km(예전 20 km)는 어림값이다. 오로라 고리의 크기와 자리 번호는 이해를 돕는 모형 값이다.
import { shuffle } from "../../optics.js?v=32";
import { xy } from "./map.js?v=32";
const pick = (r, a) => a[Math.floor(r() * a.length)], RAD = Math.PI / 180;
/* ── 1 바늘 방향: 각도는 오른쪽이 0도, 시계 반대 방향 ── */
export const POLE = 0.7, SPOT = { 1: [-2.1, 1.35], 2: [0, 1.6], 3: [2.1, 1.35], 4: [-2.5, 0], 5: [2.5, 0], 6: [-2.1, -1.35], 7: [0, -1.6], 8: [2.1, -1.35] }, SPOTS = [1, 2, 3, 4, 5, 6, 7, 8], TURNS = [0, 90, 180, 270], WAY = { 0: "오른쪽", 90: "위쪽", 180: "왼쪽", 270: "아래쪽" };
/** 막대자석의 N극이 o도 쪽을 볼 때 (x, y)의 자기장 */
export function field(o, x, y) { const c = Math.cos(o * RAD) * POLE, s = Math.sin(o * RAD) * POLE, a = [x - c, y - s], b = [x + c, y + s], p = Math.hypot(...a) ** 3, q = Math.hypot(...b) ** 3; return [a[0] / p - b[0] / q, a[1] / p - b[1] / q]; }
export const norm = (a) => ((a % 360) + 360) % 360, gap = (a, b) => { const d = Math.abs(norm(a) - norm(b)); return Math.min(d, 360 - d); }, needleAt = (o, s) => { const [x, y] = field(o, ...SPOT[s]); return norm(Math.atan2(y, x) / RAD); }, AXIS = [2, 4, 5, 7];
/** 0 바늘 고르기 · 1 고장 난 나침반 모두 찾기 · 2 숨은 자석 찾기와 자리 찾기 */
export function needleQuiz(lv, n, r) {
  const out = [], used = new Set(); for (let i = 0; out.length < n && i < 4000; i++) {
    const o = pick(r, TURNS), k = out.length; let q;
    if (lv === 0) { const s = pick(r, k < 2 ? AXIS : k < 4 ? [1, 3, 6, 8] : SPOTS), a = needleAt(o, s); q = { type: "one", o, s, a: "0", opts: shuffle(r, [0, 90, 180, 270]).map((d) => ({ id: String(d), ang: norm(a + d) })), key: `${o}${s}` }; }
    else if (lv === 1) { const list = shuffle(r, SPOTS).slice(0, 6).sort((x, y) => x - y), bad = shuffle(r, list).slice(0, 1 + Math.floor(r() * 3)); q = { type: "broken", o, list, ang: list.map((s) => norm(needleAt(o, s) + (bad.includes(s) ? pick(r, [90, 180, 270]) : 0))), a: bad.map(String).sort(), key: `${o}${bad}` }; }
    else if (k % 2 === 0) { const list = shuffle(r, SPOTS).slice(0, 3).sort((x, y) => x - y); if (TURNS.some((t) => t !== o && Math.max(...list.map((s) => gap(needleAt(t, s), needleAt(o, s)))) < 60)) continue; q = { type: "hide", o, list, a: String(o), key: `h${o}` }; }
    else { const s = pick(r, SPOTS), a = needleAt(o, s), rest = shuffle(r, SPOTS.filter((t) => t !== s && gap(needleAt(o, t), a) > 45)).slice(0, 3); if (rest.length < 3) continue; q = { type: "place", o, s, ang: a, list: [s, ...rest].sort((x, y) => x - y), a: String(s), key: `p${o}${s}` }; }
    if (used.has(q.key)) continue; used.add(q.key); out.push(q);
  } return out;
}
/* ── 2 움직이는 북쪽 ── */
export const V = 50, SLOW = 20, TURN = 2000, END = 2025, PATH = [[1980, 76.9, -101.7], [1990, 78.1, -103.7], [2000, 80.97, -109.6], [2005, 83.2, -118.2], [2010, 85.0, -132.8], [2015, 86.3, -160.3], [2020, 86.5, -197.1], [2025, 85.8, -220.7]];
/** 그해 자석의 북쪽 자리(지도 도 단위) */
export function poleAt(y) { const i = Math.max(0, PATH.findIndex((p, j) => j === PATH.length - 2 || y < PATH[j + 1][0])), [y0, a, b] = PATH[i], [y1, c, d] = PATH[i + 1], u = Math.max(0, Math.min(1, (y - y0) / (y1 - y0))), p = xy(a, b), q = xy(c, d); return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]; }
export const moved = (from, y) => SLOW * Math.max(0, Math.min(y, TURN) - from) + V * Math.max(0, y - Math.max(from, TURN)), yearFor = (from, km) => { const s = SLOW * Math.max(0, TURN - from); return km <= s ? from + km / SLOW : Math.max(from, TURN) + (km - s) / V; };
export const NEAR = [1.2, 1.1, 1.1];
/** 0 깃발에서 멈추기 · 1 몇 km인지 듣고 멈추기 · 2 빠르기가 바뀌는 길 */
export function driftPuzzle(lv, r, not = 0) { for (;;) { const from = lv < 2 ? 2000 : pick(r, [1980, 1985, 1990]), y = lv < 2 ? 2004 + Math.floor(r() * 19) : 2003 + Math.floor(r() * 19); if (y === not) continue; return { lv, from, km: moved(from, y), answer: { y } }; } }
export const yearOf = (q, k) => q.from + (END - q.from) * k;
/* 나침반 고치기: w = 바늘이 지도의 북쪽보다 서쪽(왼쪽)으로 비켜난 도. 동쪽이면 음수. 화살표를 바늘에서 오른쪽으로 w도 돌리면 지도의 북쪽 */
export const LOCKQ = [{ lv: 0, w: 8, answer: { a: 8 } }, { lv: 1, w: -11, answer: { a: -11 } }, { lv: 2, w: 9, w0: 6, y0: 2000, y1: 2030, answer: { a: 9 } }], runway = (deg) => { const k = Math.round(norm(deg) / 10); return k === 0 ? 36 : k; };
/* ── 3 오로라가 보이는 곳 ── */
const KR = xy(37.5, 127.5), U = KR.map((v) => v / Math.hypot(...KR));
export const RM = 60, KS = [1, 2, 3, 4, 5, 6, 7, 8, 9], RING = { weak: 19, mid: 24, strong: 29 }, SUNS = { weak: "약한 바람", mid: "보통 바람", strong: "센 바람" }, WIDE = 2.6, KOREA = KR, NAMES = ["가", "나", "다", "라", "마", "바"], star = (k) => { const t = -21 + 6 * k; return [U[0] * t, U[1] * t]; };
const far = (p, k) => Math.hypot(p[0] - star(k)[0], p[1] - star(k)[1]); export const sees = (p, k, s = "mid") => Math.abs(far(p, k) - RING[s]) <= WIDE, side = (p, k, s = "mid") => (sees(p, k, s) ? 0 : Math.sign(far(p, k) - RING[s])), dist = far;
const clearOf = (p, ss) => KS.every((k) => ss.every((s) => Math.abs(Math.abs(far(p, k) - RING[s]) - WIDE) > 0.5 && far(p, k) > 6)), spotAt = (r) => { const a = r() * Math.PI * 2, d = 12 + r() * 42; return [Math.round(Math.cos(a) * d * 10) / 10, Math.round(Math.sin(a) * d * 10) / 10]; };
function spread(n, r, ss) { const L = []; for (let i = 0; L.length < n && i < 3000; i++) { const p = spotAt(r); if (clearOf(p, ss) && L.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) > 13)) L.push(p); } return L.length === n ? L : null; }
/** 진짜 지도: 오로라가 자주 보이는 곳. 고리 가운데(위도 80.7, 서경 72.7)는 실제로 잰 지구 자석 축의 자리 */
export const REAL_C = xy(80.7, -72.7), REAL_R = 23.5, REAL_W = 4.2, REAL = { alaska: { name: "알래스카", at: [64.8, -147.7], yes: true }, canada: { name: "캐나다 북쪽", at: [62.5, -114.4], yes: true }, iceland: { name: "아이슬란드", at: [64.6, -18.5], yes: true }, norway: { name: "노르웨이 북쪽", at: [69.4, 19], yes: true }, seoul: { name: "서울", at: [37.5, 127.2], yes: false }, tokyo: { name: "도쿄", at: [35.7, 139.7], yes: false }, newyork: { name: "뉴욕", at: [40.7, -74], yes: false }, istanbul: { name: "이스탄불", at: [41, 29], yes: false }, la: { name: "로스앤젤레스", at: [34, -118.2], yes: false }, paris: { name: "파리", at: [48.9, 2.3], yes: false }, beijing: { name: "베이징", at: [39.9, 116.4], yes: false } };
export const realSees = (k) => { const [x, y] = xy(...REAL[k].at); return Math.abs(Math.hypot(x - REAL_C[0], y - REAL_C[1]) - REAL_R) <= REAL_W; };
/** 진짜 지도의 곳 n군데(보이는 곳 y군데). 서울 · 도쿄 · 베이징은 가까워서 한 곳만 */
export function realList(r, n, y) { const yes = shuffle(r, Object.keys(REAL).filter((k) => REAL[k].yes)).slice(0, y), east = pick(r, ["seoul", "seoul", "tokyo", "beijing"]), no = [east, ...shuffle(r, ["newyork", "paris", "istanbul", "la"])].slice(0, n - y); return shuffle(r, [...yes, ...no]); }
/** 0 자석의 북쪽 옮기기 · 1 모두 고르기 · 2 두 곳에서 함께 보이게 */
export function auroraQuiz(lv, n, r) {
  const out = [], used = new Set(); for (let i = 0; out.length < n && i < 9000; i++) { let q; const k0 = pick(r, KS);
    if (lv === 0) { const L = spread(3, r, ["mid"]); if (!L) continue; const ok = KS.filter((k) => sees(L[0], k)); if (ok.length !== 1) continue; q = { type: "one", lv, spots: L, goal: [0], answer: { k: ok[0] }, k0: ok[0] > 5 ? 1 : 9, key: ok[0] }; if (sees(L[0], q.k0)) continue; }
    else if (lv === 1 && out.length % 2 === 0) { const list = realList(r, 6, 2 + Math.floor(r() * 2)), yes = list.filter((k) => REAL[k].yes); q = { type: "real", lv, list, a: yes, key: [...yes].sort().join() }; }
    else if (lv === 1) { const k1 = pick(r, KS), L = spread(5, r, ["mid"]); if (!L || Math.abs(k1 - k0) < 3) continue; const a = NAMES.slice(0, 5).filter((_, j) => sees(L[j], k1)), old = L.filter((p) => sees(p, k0) && !sees(p, k1)); if (!a.length || a.length > 3 || !old.length) continue; q = { type: "shift", lv, spots: L, k0, k1, a, key: `${k0}${k1}` }; }
    else { const L = spread(2, r, Object.keys(RING)); if (!L) continue; const ok = KS.flatMap((k) => Object.keys(RING).filter((s) => L.every((p) => sees(p, k, s))).map((s) => ({ k, s }))); if (ok.length !== 1) continue; q = { type: "two", lv, spots: L, goal: [0, 1], answer: ok[0], k0: ok[0].k > 5 ? 1 : 9, key: JSON.stringify(ok[0]) }; }
    if (used.has(q.key) && i < 6000) continue; used.add(q.key); out.push(q); } return out;
}
/** 종이 문제의 모형 값: 오로라 고리는 자석의 북쪽에서 2200 km부터 2800 km까지 */
export const IN = 2200, OUT = 2800, onRing = (km) => km >= IN && km <= OUT;
