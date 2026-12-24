// 지구와 생명 방 10번(유전)의 작은 그림: 쪽지 · 열매와 알 · 짝짓기 표 · 옥수수 자루 · 집안 그림. 화면 카드와 탐구지가 같이 쓴다.
import { S, C, INK, rect, circ, oval, path, line, txt } from "../svg.js?v=28";
import { TRAITS, pairOf, cells, kindOf, NM, RATIO } from "./calc.js?v=28";
/** 쪽지 색: [드러나는 것, 숨는 것] */
export const TONE = { corn: ["#cdb0ff", "#ffe25e"], tom: ["#ffa893", "#ffe0b0"], pea: ["#cdb0ff", "#ffffff"] };
const at = (x, y, s, o) => `<g transform="translate(${x} ${y}) scale(${s})">${o}</g>`;
/** 쪽지 한 장. v = 1 드러나는 · 0 숨는 · null 빈칸 · "?" 물음표 */
export const slip = (x, y, t, v, w = 44, h = 27) => rect(x - w / 2, y - h / 2, w, h, v === null || v === "?" ? "#fff" : TONE[t][v ? 0 : 1], 6, INK, 2) + (v === null ? "" : txt(x, y + h * 0.19, v === "?" ? "?" : TRAITS[t][v ? "A" : "a"], h * 0.53));
/** 알 · 토마토 · 꽃(가운데 0, 0, 반지름 15쯤) */
export function icon(t, look, x = 0, y = 0, s = 1) {
  if (t === "corn") return at(x, y, s, path("M-9 9C-15 -5 -10 -15 0 -15S15 -5 9 9Q6 15 0 15T-9 9Z", look ? "#8b5cf0" : "#ffc62a", INK, 2.2) + path("M-6 -8Q-2 -12 3 -11", "none", "#fff", 2.6));
  if (t === "tom") return at(x, y, s, (look ? oval(0, 2, 8.6, 15, C.red, INK, 2.2) : circ(0, 2, 12.5, C.red, INK, 2.2)) + path(look ? "M-3.6 -5Q-5 0 -4 5" : "M-6.4 -2Q-8 2 -6 6", "none", "#fff", 2.4) + `<g transform="translate(0 ${look ? -12 : -9.5})">${path("M0 0L-8 -1L-3 3L-1 7L2 3L8 0L2 -2L1 -8Z", C.green, INK, 1.5)}</g>`);
  return at(x, y, s, [0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + i * Math.PI * 0.4; return circ((Math.cos(a) * 8.4).toFixed(1), (Math.sin(a) * 8.4).toFixed(1), 6.4, look ? "#a57bf0" : "#fff", INK, 2); }).join("") + circ(0, 0, 5, C.yel, INK, 1.8));
}
export const itemPic = (t, look) => S(72, 68, icon(t, look, 36, 35, 1.75), "is-item30");
/** 짝 한 쌍: k = 종류(2 · 1 · 0) 또는 [1, "?"] 꼴 */
export const pairPic = (t, k, { item = null } = {}) => { const p = Array.isArray(k) ? k : pairOf(k), w = item === null ? 104 : 146; return S(w, 38, (item === null ? "" : icon(t, item, 20, 19, 1.02)) + slip(w - 78, 19, t, p[0], 46, 29) + slip(w - 27, 19, t, p[1], 46, 29), "is-pair30"); };
/** 겉모습 아래에 쪽지 두 장 */
export const whyPic = (t, p, look = p[0] || p[1] ? 1 : 0) => S(120, 116, rect(4, 4, 112, 108, look ? "#f3ecff" : "#fff6cf", 10, INK, 2.4) + icon(t, look, 60, 42, 1.7) + slip(34, 92, t, p[0], 46, 28) + slip(86, 92, t, p[1], 46, 28), "is-why30");
/** 짝짓기 표. show[i] = "pair" 짝 · "look" 겉모습 · "both" 둘 다 · "" 빈칸, names면 칸에 가 · 나 · 다 · 라 */
export function tablePic({ t, p1, p2, show = ["", "", "", ""], names = false, blankHead = false, wrong = null }) {
  const X = [82, 154], Y = [66, 128], W = 68, H = 58; let o = txt(118, 5, "부모 1", 11) + txt(21, 42, "부모 2", 11); X.forEach((x, i) => { o += slip(x, 24, t, blankHead ? null : p1 ? p1[i] : "?", 46, 24); }); Y.forEach((y, i) => { o += slip(22, y, t, blankHead ? null : p2 ? p2[i] : "?", 40, 24); }); const c = p1 && p2 ? cells(p1, p2) : [];
  for (let i = 0; i < 4; i++) { const x = X[i % 2], y = Y[i >> 1], s = show[i], v = wrong?.i === i ? wrong.v : c[i]; o += rect(x - W / 2, y - H / 2, W, H, s ? "#f4f9ff" : "#fff", 6, INK, 2.2); if (s === "pair" || s === "both") o += slip(x - 15.5, y + (s === "both" ? 16 : names ? 6 : 0), t, v[0], 29, 20) + slip(x + 15.5, y + (s === "both" ? 16 : names ? 6 : 0), t, v[1], 29, 20); if (s === "look" || s === "both") o += icon(t, kindOf(v) > 0, x, y - (s === "both" ? 11 : 0), s === "both" ? 0.88 : 1.35); if (names) o += txt(x - W / 2 + 10, y - H / 2 + 14, NM[i], 11.5); }
  return S(192, 171, `<g transform="translate(0 9)">${o}</g>`, "is-table30");
}
/** 네 칸 표에서 나온 어림: 알 네 개 */
export const ratioPic = (k) => { const n = 4 - RATIO[k].f * 4; return S(116, 38, [0, 1, 2, 3].map((i) => icon("corn", i < n, 17 + i * 27, 19, 0.98)).join(""), "is-ratio30"); };
/** 옥수수 자루(알이 하나씩 보임). grid = 1 보라 · 0 노랑, gray면 빈 알 */
export function earPic(grid, cols = 8, { gray = false } = {}) { const n = grid.length, rows = Math.ceil(n / cols), u = 17, w = cols * u, h = rows * u, x0 = 30, y0 = 7; let o = path(`M${x0 + 8} ${y0 + h / 2 - h * 0.62}Q4 ${y0 + h / 2 - 10} 3 ${y0 + h / 2}Q4 ${y0 + h / 2 + 10} ${x0 + 8} ${y0 + h / 2 + h * 0.62}Z`, C.green, INK, 2.2) + rect(x0 - 3, y0 - 3, w + 6, h + 6, "#fff1c4", 10, INK, 2.2); grid.forEach((v, i) => { const x = x0 + (i % cols) * u, y = y0 + Math.floor(i / cols) * u; o += rect(x + 1, y + 1, u - 2, u - 2, gray ? "#fff" : v ? "#8b5cf0" : "#ffc62a", 5, INK, 1.4) + (gray ? "" : `<circle cx="${x + 5.6}" cy="${y + 5.6}" r="1.8" fill="#fff" opacity=".85"/>`); }); return S(x0 + w + 8, h + 14, o, "is-ear30"); }
/** 아이들 스무 개를 늘어놓은 판 */
export function trayPic(t, [A, a], { cols = 10 } = {}) { const n = A + a, seq = Array.from({ length: n }, (_, i) => (Math.floor((i + 1) * a / n) > Math.floor(i * a / n) ? 0 : 1)), rows = Math.ceil(n / cols), u = 21; return S(cols * u + 8, rows * u + 10, rect(2, 2, cols * u + 4, rows * u + 6, "#eef7ff", 7, INK, 2) + seq.map((v, i) => icon(t, v, 4 + u / 2 + (i % cols) * u, 5 + u / 2 + Math.floor(i / cols) * u, 0.6)).join(""), "is-tray30"); }
/** 집안 그림. show[i] = 겉모습, mark면 답 동그라미 */
export function treePic(t, show, { mark = [] } = {}) {
  const P = [[38, 28], [110, 28], [74, 88], [168, 88], [66, 150], [121, 150], [176, 150]], l = (a, b, c, d) => line(a, b, c, d, INK, 2.2); let o = l(38, 28, 110, 28) + l(74, 28, 74, 88) + l(74, 88, 168, 88) + l(121, 88, 121, 119) + l(66, 119, 176, 119) + [66, 121, 176].map((x) => l(x, 119, x, 150)).join("");
  P.forEach(([x, y], i) => { o += circ(x, y, 20, mark.includes(i) ? "#d8f7df" : "#fff", mark.includes(i) ? C.red : INK, mark.includes(i) ? 3.4 : 2.2) + icon(t, show[i], x, y, 0.86) + rect(x - 34, y - 21, 16, 16, "#fff3b8", 5, INK, 1.4) + txt(x - 26, y - 9, NM[i], 11); }); return S(204, 176, o, "is-tree30");
}
/** 자물쇠가 바라는 알: 보라 n · 노랑 m */
export const wantPic = ([A, a]) => S(150, 74, earPicInner(A, a), "is-want30");
const earPicInner = (A, a) => { const seq = Array.from({ length: A + a }, (_, i) => (Math.floor((i + 1) * a / (A + a)) > Math.floor(i * a / (A + a)) ? 0 : 1)); return rect(4, 4, 142, 38, "#fff1c4", 12, INK, 2.2) + seq.map((v, i) => rect(8 + (i % 8) * 17, 8 + Math.floor(i / 8) * 15.5, 15, 14, v ? "#8b5cf0" : "#ffc62a", 4.5, INK, 1.4)).join("") + txt(75, 62, a ? `보라 ${A}개, 노랑 ${a}개` : `보라 ${A}개`, 14.5); };
