// 물질 방 3번(압력과 부피)의 작은 그림. 화면 카드와 탐구지가 같이 쓴다.
import { S, C, INK, rect, circ, oval, path, line, txt, arr, dash } from "../svg.js?v=19";
const TONES = [C.pink, C.yel, C.mint, C.orange, C.blue, C.purple, C.green], cbrt = Math.cbrt, f1 = (v) => Math.round(v * 10) / 10;
/** 공기 알갱이: 언제나 같은 수가 자리만 좁아진다 */
const air = (n, x, y, w, h, r = 3) => { let o = ""; const cols = 6, rows = Math.ceil(n / cols); for (let i = 0; i < n; i++) { const a = i % cols, b = (i / cols) | 0, jx = ((i * 7) % 5 - 2) * 0.07, jy = ((i * 11) % 5 - 2) * 0.07; o += circ(f1(x + (a + 0.5 + jx) / cols * w), f1(y + (b + 0.5 + jy) / rows * h), r, C.sky, INK, 1); } return o; };
const disk = (x, y, w, h, c) => rect(x - w / 2, y, w, h, c, 3, INK, 1.9);
/** 추 n개만 */
export const weightPic = (n) => { let o = ""; for (let i = 0; i < n; i++) o += disk(36, 47 - i * 6, 46 - i * 1.6, 6, TONES[i % 7]); if (n) o += rect(32, 47 - n * 6, 8, 6, "#fff", 3, INK, 1.6); else o += line(16, 51, 56, 51, INK, 2.6, dash); return S(72, 56, o, "is-food"); };
/** 유리 통: 공기 V0 mL에 추 n개. flag = 깃발 눈금, blank면 공기와 판을 그리지 않고 추를 위에 띄운다 */
export function jarPic({ V0 = 24, n = 0, flag = null, blank = false, num = true, most = false } = {}) {
  const top = 26, bot = 140, U = (bot - top - 8) / V0, Y = (v) => bot - v * U, V = V0 / (n + 1), y = Y(V), k = V0 <= 12 ? 2 : V0 / 6; let o = rect(30, bot, 76, 9, C.gray, 3) + rect(34, top - 12, 68, bot - top + 12, "#fff", 6);
  for (let v = 0; v <= V0 + 1e-6; v += k / 2) { const b = Math.abs((v / k) % 1) < 1e-6; o += line(102, Y(v), b ? 110 : 106, Y(v), INK, b ? 1.9 : 1.2); if (b && num) o += txt(113, Y(v) + 4, v, 11, { a: "start" }); } if (num) o += txt(122, Y(V0) - 10, "mL", 10);
  if (!blank) { o += `<rect x="36" y="${f1(y)}" width="64" height="${f1(bot - 1 - y)}" fill="${C.pale}"/>` + air(18, 37, y + 1, 62, bot - 2 - y, Math.min(3.1, (bot - y) / 7)) + rect(35, y - 6, 66, 6, C.navy, 2, INK, 1.8); for (let i = 0; i < n; i++) o += disk(68, y - 6 - (i + 1) * 7, 48 - i * 2, 7, TONES[i % 7]); }
  if (flag !== null) o += line(14, Y(flag), 34, Y(flag), C.red, 3) + (most ? path(`M14 ${Y(flag)}v14m-4 -5l4 5 4 -5`, "none", C.red, 3) : `<path d="M14 ${Y(flag)}v-20l-12 6 12 6z" fill="${C.red}" stroke="${INK}" stroke-width="1.8"/>`);
  return S(142, 152, o, "is-tank");
}
/** 과자 봉지: f = 바닷가 크기의 몇 배(1~2). push = 바깥이 누르는 칸(화살표 길이) */
export function bagPic({ f = 1, push = null, w = 110, tag = "" } = {}) {
  const b = 4 + (f - 1) * 20, L = 42, R = 78, T = 26, B = 104, x = 60; let o = "";
  const side = (s, X) => (f < 1.12 ? `C${X + s * 7} ${T + 20} ${X - s * 3} ${T + 34} ${X + s * 6} ${T + 48}S${X + s * 2} ${B - 12} ${X} ${B}` : `C${X + s * (b + 8)} ${T + 18} ${X + s * (b + 8)} ${B - 18} ${X} ${B}`), sideUp = (s, X) => (f < 1.12 ? `C${X + s * 7} ${B - 18} ${X - s * 2} ${T + 48} ${X + s * 6} ${T + 34}S${X + s * 5} ${T + 12} ${X} ${T}` : `C${X + s * (b + 8)} ${B - 18} ${X + s * (b + 8)} ${T + 18} ${X} ${T}`);
  const zig = (y, s) => { let d = `M${L - 4} ${y}`; for (let i = 0; i <= 8; i++) d += `L${L - 4 + i * 5.5} ${y + (i % 2 ? s * 9 : s * 5)}`; return `${d}L${R + 4} ${y}Z`; };
  o += path(zig(T, -1), C.red, INK, 2) + path(zig(B, 1), C.red, INK, 2) + path(`M${L} ${T}H${R}${side(1, R)}H${L}${sideUp(-1, L)}Z`, C.yel, INK, 2.8) + circ(x, 66, 15, "#fff", C.red, 2.6) + path("M50 68C50 58 62 54 70 62C72 70 62 78 54 75Z", C.orange, INK, 1.8) + circ(57, 65, 1.4, INK) + circ(64, 66, 1.4, INK) + path("M57 70q4 3 7 0", "none", INK, 1.5) + txt(x, 45, "바삭칩", 10, { w: 900, c: C.red });
  if (f < 1.12) o += path("M48 88q8 -5 14 1M66 34q5 4 8 2M72 84q-6 -2 -9 3", "none", "#d79a00", 2); else o += path(`M${R + b * 0.4 - 1} ${T + 24}q5 14 0 28`, "none", "#fff", 3.4);
  if (push !== null) { const l = 3 + push * 2.1, a = b + 14; for (const [X, Y, dx, dy] of [[L - a, 66, 1, 0], [R + a, 66, -1, 0]]) o += arr(X - dx * l, Y - dy * l, X, Y, C.red, 3.4); for (const [Y, d] of [[T - 14, 1], [B + 14, -1]]) o += arr(x, Y - d * l, x, Y, C.red, 3.4); }
  void w; return push !== null ? S(176, 172, `<g transform="translate(28 21)">${o}</g>`, "is-bag") : S(120, 130, `${o}${tag ? txt(x, 127, tag, 12) : ""}`, "is-bag");
}
/** 산: 정거장 0~5 km와 바깥 공기가 누르는 칸. ask = 칸을 비울 정거장 목록, at = 케이블카 자리 */
export function hillPic({ ask = [], at = null, force = true, goal = null } = {}) {
  const Y = (h) => 168 - h * 28; let o = `<rect x="2" y="2" width="156" height="184" rx="8" fill="${C.pale}"/>` + path("M34 176L80 12L126 176Z", C.green, INK, 2.6) + path("M57 94L80 12L103 94L96 85 88 96 80 85 72 96 64 85Z", "#aab8ee", INK, 2) + path("M68.5 53L80 12L91.5 53L87 47 82.5 55 78 47 73 54Z", "#fff", INK, 2) + path("M2 176q9 -7 18 0t14 0v10H2z", C.blue, "none", 0);
  for (let h = 0; h <= 5; h++) { o += line(40, Y(h), 122, Y(h), "#22408f", 1.1, 'stroke-dasharray="3 3"') + txt(5, Y(h) + 4.5, `${h} km`, 13, { a: "start" }); if (!force) continue; if (ask.includes(h)) o += rect(125, Y(h) - 10, 30, 20, "#fff", 3, INK, 1.6); else o += txt(155, Y(h) + 4.5, `${10 - h}칸`, 13, { a: "end", c: "#b3122a" }); }
  if (at !== null) o += rect(70, Y(at) - 9, 20, 16, C.orange, 4, INK, 2) + line(80, Y(at) - 9, 80, Y(at) - 17, INK, 2); if (goal !== null) o += `<path d="M80 ${Y(goal)}v-20l14 6 -14 6z" fill="${C.red}" stroke="${INK}" stroke-width="1.8"/>`;
  return S(160, 188, o, "is-hill");
}
/** 바다 옆모습: list = [{ x(0~1), d, v, tag }] 방울. force = 기압 글, diver = [x, 깊이, 색], up = [x, 어디서, 어디까지] 화살표 */
export const bubR = (v) => 2.9 * cbrt(v);
export function seaPic({ list = [], max = 40, force = false, w = 152, diver = null, up = null } = {}) {
  const Y = (d) => 30 + d / max * 120, X0 = 44, XX = (x) => X0 + x * (w - X0 - (force ? 46 : 10)); let o = `<rect x="2" y="2" width="${w - 4}" height="30" rx="6" fill="#fff6d6"/><path d="M2 30q9 -6 18 0${"t18 0".repeat(Math.floor((w - 22) / 18))}L${w - 2} 30V172H2Z" fill="#a9defb"/><path d="M2 100H${w - 2}V176H2Z" fill="#7cc4f2"/><path d="M2 170q${w / 4} -10 ${w / 2} -2t${w / 2 - 4} 0v8H2Z" fill="#ffe2a0" stroke="${INK}" stroke-width="1.4"/>`;
  for (let d = 0; d <= max; d += 10) { o += line(X0 - 4, Y(d), w - (force ? 46 : 8), Y(d), "#ffffff", 1.6, 'stroke-dasharray="4 4"') + txt(5, Y(d) + 4.5, `${d} m`, 13, { a: "start" }); if (force) o += txt(w - 4, Y(d) + 4.5, `${1 + d / 10}기압`, 12.5, { a: "end", c: "#b3122a" }); }
  if (diver) { const [x, d, c = C.orange] = diver, X = XX(x), y = Y(d); o += rect(X - 7, y - 1, 14, 17, c, 5, INK, 1.8) + rect(X - 12, y, 5.5, 13, C.yel, 2.5, INK, 1.6) + circ(X, y - 9, 8.5, "#ffd9b8", INK, 1.8) + rect(X - 6.5, y - 13.5, 14.5, 7, C.sky, 3, INK, 1.6) + line(X - 3.5, y + 16, X - 7, y + 23, INK, 3) + line(X + 3.5, y + 16, X + 8, y + 23, INK, 3); }
  for (const { x, d, v, tag = "" } of list) { const X = XX(x), r = bubR(v); o += circ(f1(X), f1(Y(d)), f1(r), "#eefaff", INK, 2, 'fill-opacity=".92"') + `<path d="M${f1(X - r * 0.55)} ${f1(Y(d) - r * 0.1)}q0 ${f1(-r * 0.45)} ${f1(r * 0.42)} ${f1(-r * 0.5)}" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>` + (tag ? (r > 10 ? txt(f1(X), f1(Y(d) + 4.5), tag, 12) : `<g stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">${txt(f1(x > 0.7 ? X - r - 10 : X + r + 10), f1(Y(d) + 5), tag, 14, { w: 900 })}</g>`) : ""); }
  if (up) { const [x, a, b] = up; if (Math.abs(a - b) > 5) o += arr(XX(x), Y(a), XX(x), Y(b), C.red, 3.4); } return S(w, 178, o, "is-sea");
}
/** 방울 하나: 크기가 부피에 맞다(지름은 부피의 세제곱근) */
export const bubPic = (v, big = 180) => { const r = 30 * cbrt(v / big); return S(72, 66, circ(36, 33, f1(r), "#dff4ff", INK, 2.4) + `<path d="M${f1(36 - r * 0.58)} ${f1(33 - r * 0.05)}q0 ${f1(-r * 0.5)} ${f1(r * 0.48)} ${f1(-r * 0.55)}" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`, "is-food"); };
/** 칸 줄: 열 칸 가운데 v칸 색칠 */
export const cellBar = (v, { blank = false } = {}) => { let o = ""; for (let i = 0; i < 10; i++) o += rect(4 + i * 18, 6, 16, 18, !blank && i < v ? C.red : "#fff", 3, INK, 1.8); return S(188, 30, o, "is-bar"); };
/** 자물쇠 배 속 창: 풍선 V mL, 창에 꼭 차는 크기 goal */
export const winPic = ({ V = 300, goal = 600, puffs = 24 } = {}) => { const r = 44 * cbrt(V / goal); let o = circ(65, 62, 52, C.yel, INK, 3) + circ(65, 62, 45, "#24407f", INK, 2.6); for (let i = 0; i < puffs; i++) { const a = i * 2.4, q = 43 * Math.sqrt((i + 0.5) / puffs); if (q < r + 3 || q > 41) continue; o += circ(f1(65 + Math.cos(a) * q), f1(62 + Math.sin(a) * q), 2.6, C.sky, "none", 0); } return S(130, 124, o + circ(65, 62, f1(r), C.red, INK, 2.4) + `<path d="M${f1(65 - r * 0.6)} 60q0 ${f1(-r * 0.45)} ${f1(r * 0.45)} ${f1(-r * 0.52)}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`, "is-nut"); };
/** 고리(버블 링) */
export const ringPic = (v = 1) => { const a = 13 + v * 15, b = a * 0.4, k = 5 + v * 4; return S(72, 66, oval(36, 34, f1(a), f1(b), "none", INK, k + 3) + oval(36, 34, f1(a), f1(b), "none", "#cfeeff", k) + path(`M${f1(36 - a * 0.8)} ${f1(34 + b * 0.5)}q${f1(a * 0.5)} ${f1(b * 0.6)} ${f1(a)} ${f1(b * 0.5)}`, "none", "#fff", 2.2), "is-food"); };
/** 요구르트: 볼록한 뚜껑 · 부레가 있는 물고기 · 풍선을 넣은 주사기 · 뚜껑 닫은 물병(찌그러짐) */
export const yogurtPic = () => S(120, 120, path("M26 50H94L84 108H36Z", "#fff", INK, 3) + path("M31 66H89L85 92H35Z", C.pink, INK, 2) + path("M22 50Q60 6 98 50Z", "#dfe8f5", INK, 3) + rect(18, 46, 84, 9, "#fff", 4, INK, 2.6) + path("M42 38q6 -10 16 -13", "none", "#fff", 4) + arr(60, 44, 60, 14, C.red, 3.4), "is-nut");
export const fishPic = () => S(150, 110, path("M112 55L142 28Q134 55 142 82Z", C.orange, INK, 2.8) + oval(68, 55, 54, 34, C.orange, INK, 3) + path("M56 24Q74 2 92 28Z", C.yel, INK, 2.4) + oval(76, 50, 24, 12, C.yel, INK, 2.2) + txt(76, 54, "기름", 12) + circ(34, 46, 7, "#fff", INK, 2.2) + circ(33, 47, 3, INK) + path("M20 66q8 5 14 0", "none", INK, 2.4), "is-nut");
export const syringePic = () => S(170, 110, rect(24, 34, 92, 42, "#fff", 6, INK, 3) + rect(12, 47, 13, 16, C.red, 3, INK, 2.4) + `<rect x="27" y="37" width="62" height="36" fill="${C.pale}"/>` + circ(56, 55, 13, C.red, INK, 2.4) + path("M49 52q1 -6 6 -7", "none", "#fff", 3) + rect(88, 35, 9, 40, C.navy, 2, INK, 2) + rect(97, 50, 46, 10, C.gray, 3, INK, 2.4) + rect(143, 38, 9, 34, C.blue, 4, INK, 2.4) + arr(118, 92, 150, 92, C.blue, 3.2) + arr(84, 92, 52, 92, C.red, 3.2) + txt(134, 107, "당기기", 11) + txt(68, 107, "밀기", 11), "is-nut");
export const bottlePic = () => S(110, 130, rect(43, 8, 24, 15, C.blue, 4, INK, 2.6) + path("M45 24H65C66 36 84 38 82 52C80 62 70 66 76 78C84 90 84 104 80 118Q55 126 30 118C26 104 32 94 28 84C22 72 34 64 28 52C26 38 44 36 45 24Z", C.pale, INK, 3) + path("M36 56q10 8 4 18M72 86q-9 6 -4 16", "none", C.blue, 2.4) + arr(6, 66, 26, 70, C.red, 3.2) + arr(104, 74, 82, 74, C.red, 3.2), "is-nut");
/** 그림을 그려 넣을 빈칸 */
export const framePic = () => S(84, 84, rect(3, 3, 78, 78, "#fff", 8, "#8a97a5", 2, dash), "is-nut");
