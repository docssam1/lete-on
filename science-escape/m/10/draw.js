// 에너지 방 10번(공기층과 열)의 작은 그림. 화면 카드와 탐구지가 같이 쓴다.
import { S, C, INK, rect, circ, oval, path, line, txt, arr, spots } from "../svg.js?v=19";
import { WEAR, BARE } from "./calc.js?v=19";
const AIR = "#bfeaff", WATER = "#2f7fe0", dropG = (x, y, s = 1, f = WATER) => `<path d="M${x} ${y - 7 * s}q${6 * s} ${8 * s} 0 ${12 * s}q${-6 * s} ${-4 * s} 0 ${-12 * s}z" fill="${f}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
export const TONE = { inner: "#ffb9d4", tee: "#63d8c6", knit: "#ffd23a", vest: "#b795ff", pad: "#ff6f9f", wind: "#5cc3ff" };
const LONG = "M25 9Q36 17 47 9L59 14L69 46L58 50L52 32V58H20V32L14 50L3 46L13 14Z";
/** 옷 그림. 아래 동그라미 = 갇힌 공기층 수(젖으면 물방울) */
export function wearPic(id, { wet = false, dots = true } = {}) {
  const c = TONE[id], zip = line(36, 14, 36, 57, INK, 1.8); let o;
  if (id === "tee") o = path("M25 9Q36 17 47 9L60 14L69 29L58 35L52 29V58H20V29L14 35L3 29L12 14Z", c) + circ(36, 34, 6, C.yel, INK, 1.8);
  else if (id === "inner") o = path(LONG, c) + [[28, 26], [44, 26], [36, 36], [28, 46], [44, 46]].map(([x, y]) => circ(x, y, 1.8, "#fff", "none", 0)).join("") + line(20, 53, 52, 53, INK, 1.6);
  else if (id === "knit") o = path(LONG, c) + rect(21.4, 30, 29.2, 5, C.orange, 0, "none", 0) + rect(21.4, 41, 29.2, 5, "#fff", 0, "none", 0) + rect(25, 4, 22, 9, C.orange, 4) + [26, 31, 36, 41, 46].map((x) => line(x, 53, x, 57, INK, 1.5)).join("");
  else if (id === "vest") o = path("M25 9Q36 17 47 9L55 15Q50 26 54 32V58H18V32Q22 26 17 15Z", c) + [28, 38, 48].map((y) => path(`M19 ${y}q8.5 4 17 0q8.5 4 17 0`, "none", INK, 1.7)).join("") + zip;
  else if (id === "pad") o = [[14, 20, 62], [10, 31, 66], [7, 42, 70]].map(([a, y]) => rect(a - 5, y - 6, 16, 11.5, c, 5.5) + rect(72 - a - 11, y - 6, 16, 11.5, c, 5.5)).join("") + [15, 26, 37, 48].map((y) => rect(17, y, 38, 11.5, c, 5.5)).join("") + rect(24, 6, 24, 10, c, 5) + line(36, 15, 36, 59, INK, 1.8) + [18, 29, 40, 51].map((y) => line(21, y + 1, 28, y + 1, "#fff", 2)).join("");
  else o = path("M22 14Q24 2 36 2Q48 2 50 14Z", c) + path(LONG, c) + zip + path("M24 40l8 0M48 40l-8 0", "none", "#fff", 2.6) + path("M20 26L36 21L52 26", "none", "#fff", 3);
  if (wet) o += [[24, 26], [46, 30], [34, 46], [12, 34]].map(([x, y]) => dropG(x, y, 0.95)).join("");
  if (dots) o += wet ? txt(36, 75, "젖음", 12.5, { c: "#1c62b8" }) : Array.from({ length: WEAR[id].air }, (_, i) => circ(36 + (i - (WEAR[id].air - 1) / 2) * 13, 71, 5, AIR, INK, 1.8)).join(""); return S(72, dots ? 80 : 62, o, "is-wear10");
}
/** 몸 → 공기층 → 밖. 열 화살표가 층을 지날수록 가늘어진다 */
export function slicePic(n, { label = "", q = false } = {}) {
  let o = rect(4, 6, 40, 78, "#ff9a5c", 8) + txt(24, 42, "따뜻한", 11) + txt(24, 56, "몸", 13) + rect(176, 6, 40, 78, "#a9dcff", 8) + txt(196, 42, "추운", 11) + txt(196, 56, "밖", 13); const m = Math.min(n, 9), w = Math.min(15, 122 / Math.max(m, 1)), x0 = 48;
  for (let i = 0; i < m; i++) { o += rect(x0 + i * w, 8, w - 1.4, 74, i % 2 ? "#fff" : "#eaf8ff", 3, INK, 1.5); for (const y of [17, 31, 59, 73]) o += circ(x0 + i * w + w / 2 - 0.7, y, Math.min(4.4, w / 2 - 2), AIR, INK, 1.2); }
  o += arr(48, 45, 173, 45, C.red, Math.max(2, 11 / Math.sqrt(n + 1))); const t = Math.round(BARE / (n + 1) * 10) / 10; return S(220, label || q ? 106 : 90, o + (label || q ? txt(110, 102, label || (q ? "10분에 ?도" : `10분에 ${t}도`), 14) : ""), "is-slice10");
}
/** 솜 한 조각. 하늘색 = 공기방, 파랑 = 물이 찬 방 */
export function padPic({ total, wet = 0, half = false }, { text = false } = {}) {
  if (text) { let o = path("M10 26Q8 14 20 15Q48 8 76 15Q88 14 86 26Q91 44 86 60Q88 72 76 70Q48 77 20 70Q8 72 10 60Q5 44 10 26Z", half ? "#ffd9e8" : "#fff") + txt(48, 41, `${total}칸`, 19, { w: 800 }); if (half) o = `<g transform="translate(0 14) scale(1 .78)">${o}</g>` + arr(22, 2, 22, 19, C.red, 3) + arr(74, 2, 74, 19, C.red, 3) + txt(48, 14, "꾹", 12, { c: C.red }); if (wet) o += dropG(26, half ? 58 : 60, 1.2) + txt(54, half ? 60 : 62, `${wet}칸 젖음`, 12, { c: "#1c62b8" }); else if (!half) o += txt(48, 60, "폭신폭신", 12); return S(96, 82, o, "is-pad10"); }
  const R = Math.ceil(total / 3), h = R * 19 + 12, y0 = 82 - h; let o = rect(8, y0, 80, h, "#fff", 9) + spots(16 + R * 4, 11, y0 + 3, 74, h - 6, 2.3, "#ffe3ee", 11).replace(new RegExp(`stroke="${INK}" stroke-width="1"`, "g"), 'stroke="#ffb9d4" stroke-width=".8"'); for (let i = 0; i < total; i++) { const x = 24 + (i % 3) * 24, y = 82 - 15 - Math.floor(i / 3) * 19, w = i >= total - wet; o += circ(x, y, 7.6, w ? WATER : AIR, INK, 2) + (w ? "" : `<circle cx="${x - 2.4}" cy="${y - 2.6}" r="1.9" fill="#fff"/>`); }
  return S(96, 88, o, "is-pad10");
}
/** 사람 하나 */
const man = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${path("M-9 0Q-10 -15 0 -16Q10 -15 9 0Z", c, INK, 2)}${circ(0, -22, 9, c, INK, 2)}${circ(0, -21, 6, "#ffd9b8", INK, 1.6)}<circle cx="-2.3" cy="-22" r="1.1" fill="${INK}"/><circle cx="2.3" cy="-22" r="1.1" fill="${INK}"/></g>`;
/** 속이 보이는 눈집. w 벽 겹 수, n 사람 수, out · ins 온도 글, high 높은 입구, hole 숨구멍 */
export function iglooPic({ w = 2, n = 2, out = "", ins = "", high = false, hole = true, tag = "" } = {}) {
  const cx = 99, by = 112, r0 = 46, dr = 9.6, P = (r, a) => [cx - Math.cos(a) * r, by - Math.sin(a) * r], f = (v) => v.toFixed(1); let o = `<rect x="1.5" y="1.5" width="217" height="128" rx="9" fill="#dff1ff" stroke="${INK}" stroke-width="2.4"/><path d="M2.7 112H217.3V121Q217.3 128.3 210 128.3H10Q2.7 128.3 2.7 121Z" fill="#fff"/>` + `<path d="M${cx - r0} ${by}A${r0} ${r0} 0 0 1 ${cx + r0} ${by}Z" fill="#ffe7c2"/>`;
  const gap = (a) => (high ? a > Math.PI * 0.72 && a < Math.PI * 0.87 : a > Math.PI * 0.9);
  for (let i = w - 1; i >= 0; i--) { const a0 = r0 + i * dr, a1 = a0 + dr, N = 9 + i; for (let j = 0; j < N; j++) { const s = j / N * Math.PI, e = (j + 1) / N * Math.PI, m = (s + e) / 2; if (gap(m) || (hole && Math.abs(m - Math.PI * 0.5) < Math.PI / N * 0.62 && N % 2)) continue; const [x1, y1] = P(a0, s), [x2, y2] = P(a1, s), [x3, y3] = P(a1, e), [x4, y4] = P(a0, e); o += `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}A${f(a1)} ${f(a1)} 0 0 1 ${f(x3)} ${f(y3)}L${f(x4)} ${f(y4)}A${f(a0)} ${f(a0)} 0 0 0 ${f(x1)} ${f(y1)}Z" fill="${(i + j) % 2 ? "#ffffff" : "#cfeaff"}" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>`; } }
  const R = r0 + w * dr; if (!high) o += rect(cx + r0 - 2, by - 25, w * dr + 20, 9, "#fff", 3, INK, 1.9) + path(`M${cx + R + 22} ${by - 6}H${cx + r0 + 2}`, "none", C.blue, 2.4) + path(`M${cx + r0 + 8} ${by - 10}l-6 4l6 4`, "none", C.blue, 2.4); else o += arr(cx + r0 * 0.6, by - r0 * 0.62, cx + R * 0.86 + 14, by - R * 0.62 - 9, C.red, 3);
  const cl = [C.orange, C.mint, C.yel, C.pink, C.purple]; for (let i = 0; i < n; i++) o += man(cx + (i - (n - 1) / 2) * Math.min(20, 74 / n), by, cl[i % 5], n > 3 ? 0.76 : 0.92); if (ins) o += `<rect x="${cx - 27}" y="${by - r0 + 1.5}" width="54" height="${n > 3 ? 14 : 13}" rx="6" fill="#fff" stroke="${C.red}" stroke-width="1.6"/>` + txt(cx, by - r0 + 12, ins, 10.6); if (out) o += `<rect x="146" y="8" width="66" height="20" rx="8" fill="#fff" stroke="${C.blue}" stroke-width="2"/>` + txt(179, 22.4, out, 12.5); if (tag) o += txt(12, 22, tag, 13, { a: "start" }); return S(220, 131, o, "is-igloo10");
}
/** 자물쇠 배 속의 코코아. hot이면 김이 난다 */
export const cocoaPic = (hot = true) => S(110, 100, circ(55, 52, 44, hot ? "#fff3d2" : "#dff1ff", INK, 3) + path("M34 44H72V66Q72 78 60 78H46Q34 78 34 66Z", hot ? C.pink : "#a9c8ea", INK, 3) + path("M72 50Q86 48 84 60Q82 68 71 67", "none", INK, 3) + oval(53, 44, 19, 5.5, "#8d4a2a", INK, 2.6) + rect(46, 39, 8, 6, "#fff", 2, INK, 1.6) + (hot ? [42, 53, 64].map((x) => path(`M${x} 33q-5 -6 0 -11t0 -11`, "none", C.orange, 3)).join("") : [[40, 24], [64, 20]].map(([x, y]) => [0, 60, 120].map((a) => { const q = a * Math.PI / 180, u = Math.cos(q) * 8, v = Math.sin(q) * 8; return line(x - u, y - v, x + u, y + v, C.blue, 2.6); }).join("")).join("")), "is-cocoa10");
/** 물주머니 곰. coat = 옷 id, t = 온도 글 */
export const bearPic = (coat = "pad", t = "") => S(100, 118, circ(30, 14, 9, "#ffe6c4") + circ(70, 14, 9, "#ffe6c4") + circ(50, 28, 25, "#ffe6c4") + circ(41, 25, 2.6, INK, INK, 0) + circ(59, 25, 2.6, INK, INK, 0) + oval(50, 35, 9, 6.5, "#fff", INK, 1.8) + oval(50, 32.5, 3, 2.2, INK, INK, 0) + oval(36, 101, 10, 6, "#ffe6c4") + oval(64, 101, 10, 6, "#ffe6c4") + (coat === "pad" ? [54, 68, 82].map((y, i) => rect(20 - i * 2, y, 60 + i * 4, 15, TONE.pad, 7.5)).join("") + line(50, 55, 50, 97, INK, 2) : path("M32 53H68L74 97H26Z", coat ? TONE[coat] : "#ffe6c4") + (coat ? line(50, 54, 50, 97, INK, 2) : "")) + (t ? `<rect x="24" y="101" width="52" height="16" rx="7" fill="#fff" stroke="${INK}" stroke-width="2"/>` + txt(50, 113.4, t, 12) : ""), "is-bear10");
/** 생활 속의 공기층 */
export function doPic(k) {
  const bub = (x, y, r = 6) => circ(x, y, r, AIR, INK, 1.8), G = line(6, 98, 124, 98, INK, 3), o = {
    fluff: rect(6, 66, 48, 20, "#ffd9e8", 8) + [16, 30, 44].map((x) => bub(x, 76, 3)).join("") + arr(58, 72, 74, 72, C.green, 3.4) + rect(78, 30, 46, 58, "#fff", 12) + [[90, 42], [111, 43], [101, 57], [89, 72], [112, 73]].map(([x, y]) => bub(x, y, 7)).join("") + path("M16 52l-6 -9M30 48v-11M44 52l6 -9", "none", C.orange, 3.2),
    wind: `<g transform="translate(46 22) scale(1.1)">${path(LONG, TONE.wind, INK, 2.4)}${line(36, 14, 36, 57, INK, 2)}</g>` + [34, 50, 66].map((y) => path(`M4 ${y}q12 -6 24 0t14 0`, "none", C.blue, 3) + path(`M36 ${y - 6}l6 6l-7 4`, "none", C.blue, 3)).join(""),
    ice: path("M22 40Q20 28 34 28H96Q110 28 108 40L102 90Q100 97 92 97H38Q30 97 28 90Z", "#b7e6ff") + [36, 52, 68, 84, 98].map((x) => bub(x, 88, 4.6)).join("") + [34, 100].flatMap((x) => [48, 62, 76].map((y) => bub(x - (x > 50 ? (y - 48) / 9 : -(y - 48) / 9), y, 4.6))).join("") + path("M54 52L66 84L78 52Z", "#ffcf8a") + circ(66, 46, 14, C.pink) + rect(46, 10, 40, 18, "#fff", 8),
    pane: rect(22, 6, 86, 90, "#fff", 6) + rect(29, 13, 72, 76, "#8cb8ff", 3) + [22, 36, 50, 64, 78].flatMap((y, i) => [38, 52, 66, 80, 94].map((x) => bub(x - (i % 2 ? 0 : 0), y + 0.5, 5.6))).join(""),
    bird: circ(64, 60, 33, "#ffd9a6") + circ(64, 72, 20, "#fff", "none", 0) + path("M34 44Q24 60 38 78M94 44Q104 60 90 78", "none", INK, 3) + circ(54, 46, 3, INK, INK, 0) + circ(74, 46, 3, INK, INK, 0) + path("M59 52L64 60L69 52Z", C.orange) + [[36, 34], [30, 58], [38, 84], [92, 34], [98, 58], [90, 84]].map(([x, y]) => bub(x, y, 5)).join("") + line(56, 92, 56, 98, INK, 3) + line(72, 92, 72, 98, INK, 3),
    fiber: [[36, 34, 22], [88, 40, 26], [50, 76, 19]].map(([x, y, r]) => circ(x, y, r, "#ffd9e8", INK, 2.6) + [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]].map(([a, b]) => bub(x + a * r, y + b * r, r * 0.26)).join("")).join("")
  }[k]; return S(130, 104, o + (k === "fiber" ? "" : G), "is-do10");
}
