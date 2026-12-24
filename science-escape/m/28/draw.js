// 지구와 생명 방 8번(스스로 빛나는 생물)의 작은 그림. 화면 카드와 탐구지가 같이 쓴다.
import { S, C, INK, rect, circ, oval, path, line, txt, arr, spots } from "../svg.js?v=27";
export const GLOW = "#f4ff5c", AQUA = "#5ff0ff", NIGHT = "#3b49b8";
export const inner = (svg) => svg.replace(/^<svg[^>]*>|<\/svg>$/g, ""), size = (svg, mm) => svg.replace("<svg ", `<svg style="height:${mm}mm" `);
const rays = (x, y, r, c = GLOW, n = 8, l = 5) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return line((x + Math.cos(a) * r).toFixed(1), (y + Math.sin(a) * r).toFixed(1), (x + Math.cos(a) * (r + l)).toFixed(1), (y + Math.sin(a) * (r + l)).toFixed(1), c === GLOW ? "#f2a900" : "#1a8fd0", 2); }).join("");
/** 신호 줄. rows = [[이름, "1010", 보이는 칸 수(없으면 모두)]], 보이지 않는 칸은 점선 동그라미 */
export function beadPic(rows, { num = false, c = "#ffd900" } = {}) {
  const n = Math.max(...rows.map((q) => q[1].length)), named = rows.some((q) => q[0]), x0 = named ? 42 : 6, w = x0 + n * 25 + 6, H = 30; let o = "";
  rows.forEach(([name, s, k = s.length], j) => { const y = 4 + j * H; if (named) o += txt(20, y + 18, name, 12.5); o += rect(x0 - 2, y, n * 25 + 4, 26, NIGHT, 13); [...s].forEach((b, i) => { const x = x0 + 12.5 + i * 25; o += i >= k ? circ(x, y + 13, 8.5, "#fff", INK, 1.6, 'stroke-dasharray="3 2.4"') : circ(x, y + 13, 8.5, b === "1" ? c : "#8b97e6", INK, 1.8); }); });
  if (num) for (let i = 0; i < n; i++) o += txt(x0 + 12.5 + i * 25, rows.length * H + 14, i + 1, 11); return S(w, rows.length * H + (num ? 20 : 4), o, "is-bead", rows.map((q) => `${q[0]} ${[...q[1]].map((b) => (b === "1" ? "켜짐" : "꺼짐")).join(" ")}`).join(", "));
}
/** 반딧불이. on = 꼬리 켜짐 */
export const flyPic = (on = true, { w = 120 } = {}) => S(w, 84, (on ? circ(26, 46, 23, "#fbffb0", "none", 0) + rays(26, 46, 24) : "") + path("M58 58l-6 14M72 59l0 14M84 56l7 13", "none", INK, 2.6) + oval(62, 44, 36, 16, "#38407c") + path("M40 34C54 24 78 26 92 38C76 46 56 48 34 44Z", "#5a66b4", INK, 2) + oval(30, 47, 13, 12, on ? GLOW : "#cfd3c0") + line(27, 37, 27, 58, INK, 1.4) + oval(90, 43, 10, 14, "#ff7a6a") + circ(103, 45, 9, INK) + circ(106, 42, 3, "#fff", "none", 0) + path("M106 37q4 -13 11 -14M101 36q0 -13 5 -18", "none", INK, 2), "is-fly", on ? "빛나는 반딧불이" : "꺼진 반딧불이");
const grain = (x, y, k, r = 7) => circ(x, y, r, k === "s" ? "#ffd21a" : "#9fdcff", INK, 1.6) + (k === "s" ? "" : circ(x, y, r * 0.42, "#fff", INK, 1.2));
/** 유리병 속 알갱이: 노랑 = 빛 물질, 하늘 = 산소. join이면 짝지은 모습, blank면 빈 병 */
export function mixPic({ s = 0, o = 0, join = false, blank = false } = {}) {
  let g = rect(8, 14, 116, 104, join ? "#dffbff" : "#f3faff", 16) + rect(26, 4, 80, 12, C.pink, 5); const b = join ? Math.min(s, o) : 0, at = [];
  if (blank) return S(132, 124, g, "is-mix", "빈 병"); for (let i = 0; i < b; i++) { const x = 26 + (i % 4) * 27, y = 32 + ((i / 4) | 0) * 22; g += oval(x, y, 13.5, 10.5, AQUA, "#1a8fd0", 1.4) + grain(x - 5.4, y, "s", 5.6) + grain(x + 5.6, y, "o", 5.6); }
  for (let i = b; i < s; i++) at.push("s"); for (let i = b; i < o; i++) at.push("o"); if (join) at.forEach((k, i) => { g += grain(20 + (i % 7) * 15.4, 108 - ((i / 7) | 0) * 15, k, 6.4); }); else { for (let i = 0; i < s; i++) g += grain(20 + (i % 3) * 16.4, 30 + ((i / 3) | 0) * 19, "s"); for (let i = 0; i < o; i++) g += grain(79 + (i % 3) * 16.4, 30 + ((i / 3) | 0) * 19, "o"); }
  return S(132, 124, g, "is-mix", `빛 물질 ${s}알, 산소 ${o}알`);
}
/** 밝기 칸 */
export const barPic = (v, { blank = false, n = 12 } = {}) => { let o = ""; for (let i = 0; i < n; i++) o += rect(4 + i * 15, 5, 13, 18, !blank && i < v ? AQUA : "#fff", 3, INK, 1.8); return S(n * 15 + 6, 28, o, "is-bar"); };
/** 스스로 빛날까: 물건 열넷 */
export function whoPic(k) {
  const lit = (x, y, r, c = "#fbffb0") => circ(x, y, r, c, "none", 0), o = {
    fly: `<g transform="translate(0 9) scale(.6)">${inner(flyPic(true))}</g>`,
    spark: lit(36, 33, 30, "#c8f8ff") + rays(36, 33, 27, AQUA, 10, 5) + circ(36, 33, 19, "#eafcff", "#1a8fd0") + spots(9, 22, 20, 28, 26, 2.4, AQUA, 4) + path("M36 14C30 20 32 24 37 26M52 42C60 44 60 52 54 58", "none", "#1a8fd0", 2.6),
    jelly: lit(36, 28, 27, "#c8f8ff") + path("M14 32C14 14 26 8 36 8S58 14 58 32Q54 37 50 32Q46 37 43 32Q39 37 36 32Q32 37 29 32Q25 37 22 32Q18 37 14 32Z", "#8fe8ff", "#1a6fc0") + path("M22 38q-4 9 0 18M31 38q4 9 0 21M41 38q-4 9 0 21M50 38q4 9 0 18", "none", "#1a8fd0", 2.4) + [18, 27, 36, 45, 54].map((x) => circ(x, 29, 2.6, GLOW, "#1a6fc0", 1)).join(""),
    shroom: lit(36, 26, 27, "#d5ffd0") + path("M28 34h16l3 26H25z", "#f2fff0") + path("M8 34C8 16 22 8 36 8S64 16 64 34Q36 42 8 34Z", "#7df08a") + circ(24, 22, 4, "#eaffd0", INK, 1.4) + circ(42, 18, 5, "#eaffd0", INK, 1.4) + circ(53, 28, 3.4, "#eaffd0", INK, 1.4),
    squid: path("M36 4C48 12 50 24 48 40H24C22 24 24 12 36 4Z", "#ff9ec6") + path("M24 16L11 27L24 29M48 16L61 27L48 29", "#ff9ec6") + path("M26 41q-7 9 -3 20M32 41q-3 11 0 21M40 41q3 11 0 21M46 41q7 9 3 20", "none", "#e85a98", 3.6) + circ(29, 35, 3.6, INK) + circ(43, 35, 3.6, INK) + [[31, 15], [41, 17], [35, 23], [30, 27], [43, 27]].map(([x, y]) => circ(x, y, 3, AQUA, "#1a6fc0", 1.2)).join(""),
    candle: lit(36, 18, 17) + path("M36 4C44 14 46 20 41 26C38 29 34 29 31 26C26 20 30 12 36 4Z", C.orange) + rect(26, 32, 20, 28, "#fff4d8", 4) + line(36, 27, 36, 33, INK, 2.6) + oval(36, 60, 21, 5, C.pink),
    torch: path("M44 20L70 6V58L44 44Z", "#fff6a0", "none", 0) + rect(4, 24, 30, 16, C.blue, 5) + path("M34 22L46 15V49L34 42Z", C.yel) + rect(13, 20, 10, 6, C.red, 3, INK, 1.8),
    moon: rect(3, 3, 66, 60, NIGHT, 14) + path("M44 9A25 25 0 1 0 60 44A21 21 0 1 1 44 9Z", "#ffe98a") + circ(56, 17, 2, "#fff", "none", 0),
    cat: path("M12 26L13 5L28 15Q36 13 44 15L59 5L60 26C64 46 52 60 36 60S8 46 12 26Z", "#ffb052") + oval(25, 33, 7.4, 8.4, "#c9f25a") + oval(47, 33, 7.4, 8.4, "#c9f25a") + oval(25, 33, 2.4, 6.6, INK) + oval(47, 33, 2.4, 6.6, INK) + path("M33 43h6l-3 4zM36 47q-4 5 -8 2M36 47q4 5 8 2", C.pink, INK, 1.8),
    vest: path("M20 6L30 6Q36 18 42 6L52 6L62 18V60H10V18Z", "#ff8a2a") + path("M30 6Q36 20 42 6L38 60H34Z", "#fff", INK, 1.8) + rect(11, 34, 22, 8, "#e9f3f8", 1, INK, 1.8) + rect(39, 34, 22, 8, "#e9f3f8", 1, INK, 1.8) + rect(17, 14, 7, 20, "#e9f3f8", 1, INK, 1.8) + rect(48, 14, 7, 20, "#e9f3f8", 1, INK, 1.8),
    mirror: oval(36, 25, 21, 22, C.pink) + oval(36, 25, 15.5, 16.5, "#dff3ff", INK, 1.8) + line(28, 27, 38, 15, "#fff", 4) + line(35, 32, 43, 22, "#fff", 3) + rect(31, 46, 10, 17, C.pink, 4),
    reflector: rect(32, 40, 8, 22, C.gray, 3) + circ(36, 24, 21, C.red) + [[36, 24], [27, 18], [45, 18], [27, 30], [45, 30], [36, 13], [36, 35]].map(([x, y]) => `<path d="M${x} ${y - 5.4}l4.8 2.7v5.4l-4.8 2.7 -4.8 -2.7v-5.4z" fill="#ff8c9c" stroke="${INK}" stroke-width="1.2"/>`).join(""),
    star: path("M36 4L45 23L66 26L50 40L55 61L36 50L17 61L22 40L6 26L27 23Z", "#d9ff9a") + path("M29 34q7 7 14 0", "none", INK, 2.2) + circ(30, 28, 2, INK) + circ(42, 28, 2, INK),
    clock: circ(36, 33, 27, C.blue) + circ(36, 33, 21, "#26356e") + [0, 1, 2, 3].map((i) => circ(36 + Math.sin(i * 1.571) * 16, 33 - Math.cos(i * 1.571) * 16, 2.4, "#c9ff8a", "none", 0)).join("") + line(36, 33, 36, 20, "#c9ff8a", 3.6) + line(36, 33, 46, 38, "#c9ff8a", 3.6) + circ(36, 33, 3, "#fff", INK, 1.4)
  }[k]; return S(72, 66, o, "is-food");
}
/** 짝 하나가 빛이 되는 모습 */
export const pairPic = () => S(190, 62, grain(20, 31, "s", 13) + txt(47, 37, "+", 20) + circ(74, 31, 13, "#9fdcff") + txt(74, 35, "산소", 9.5) + arr(96, 31, 122, 31, C.red, 3.4) + oval(156, 31, 27, 19, AQUA, "#1a8fd0", 1.6) + rays(156, 31, 27, AQUA, 0) + grain(147, 31, "s", 10) + circ(166, 31, 10, "#9fdcff", INK, 1.6), "is-pair", "빛 물질과 산소가 만나 빛나는 모습");
/** 야광충: on이면 반짝, off면 투명하게 */
export const sparkPic = (on = true) => S(120, 100, rect(2, 2, 116, 96, "#2e58d8", 16) + (on ? circ(60, 48, 40, "#7ff4ff", "none", 0, 'opacity=".5"') + rays(60, 48, 35, "#eaffff", 12, 7).replaceAll("#1a8fd0", "#eaffff") : "") + circ(60, 48, 28, on ? "#c9fbff" : "#7f9cf0", on ? "#fff" : "#cfdcff", 2.6) + spots(12, 38, 28, 44, 40, 3, on ? "#fff36a" : "#5a78d8", 9) + path("M60 21C52 29 56 34 62 37M82 65C94 68 96 78 88 88", "none", on ? "#fff" : "#cfdcff", 3), "is-spark", on ? "흔들려서 빛나는 야광충" : "가만히 있는 야광충");
