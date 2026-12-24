// 물질 방 2번(갇힌 수증기)의 작은 그림. 화면 카드와 탐구지가 같이 쓴다.
import { S, C, INK, rect, circ, oval, path, line, txt, arr, spots, dash } from "../svg.js?v=15";
/** 통과 뚜껑: n = 물 숟가락(10 mL씩), L = 수증기 부피(null이면 아직 안 끓임), flag = 깃발 높이(L) */
export function tankPic({ n = 1, L = null, flag = null, bell = false, num = true, blank = false } = {}) {
  const top = 14, bot = 138, Y = (v) => bot - 12 - v / 102 * (bot - top - 26), y = L === null ? bot - 12 - n * 2 : Y(L); let o = rect(34, bot, 72, 9, C.gray, 3) + rect(36, top, 68, bot - top, "#fff", 6);
  for (let i = 0; i <= 6; i++) { const q = Y(i * 17); o += line(104, q, 111, q, INK, 1.6); if (num) o += txt(114, q + 4, i * 17, 11, { a: "start" }); } if (num) o += txt(126, 10, "L", 11);
  if (L !== null) o += `<rect x="38" y="${y}" width="64" height="${bot - 2 - y}" fill="${C.pale}"/>` + spots(8 + n * 5, 38, y + 2, 64, Math.max(10, bot - y - 6), 2.4, C.sky, 9 + n); else o += `<rect x="38" y="${bot - 3 - n * 4}" width="64" height="${n * 4 + 1}" fill="${C.blue}"/>`;
  if (!blank) o += rect(37, y - 8, 66, 9, C.orange, 3) + line(70, y - 8, 70, y - 15, INK, 3); if (flag !== null) { const q = Y(flag); o += line(16, q, 34, q, C.red, 3) + (bell ? circ(14, q - 2, 8, C.yel) : `<path d="M16 ${q}v-22l-14 6 14 7z" fill="${C.red}" stroke="${INK}" stroke-width="1.8"/>`); }
  return S(140, 152, o, "is-tank");
}
/** 껍질 속 김: 밤 모양. slits = 칼집 수, stuck = 갇힌 김 칸(0~10), state: "" · "pop" */
export function nutPic({ slits = 0, stuck = 0, pop = false, w = 130, out = true } = {}) {
  const d = "M65 12C88 30 112 44 108 78C105 102 88 112 65 112S25 102 22 78C18 44 42 30 65 12Z"; let o = pop ? "" : path(d, "#c9762f", INK, 4) + path("M65 24C82 38 99 50 96 77C94 94 82 101 65 101S36 94 34 77C31 50 48 38 65 24Z", C.cream, INK, 2);
  if (!pop) { o += spots(stuck * 2, 40, 40, 50, 56, 3.4, C.sky, 21); const at = [[52, 24, -30], [78, 24, 30], [27, 60, -80], [103, 60, 80]]; for (let i = 0; i < slits; i++) { const [x, y, a] = at[i]; o += `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-5" y="-9" width="10" height="16" fill="#fff" stroke="${INK}" stroke-width="2"/></g>` + (out ? arr(x, y, x + Math.sin(a * Math.PI / 180) * 17, y - Math.cos(a * Math.PI / 180) * 17, C.blue, 2.6) : ""); } return S(w, 118, o, "is-nut"); }
  o += path("M65 4L74 26L98 12L92 38L122 42L98 58L118 82L90 80L88 108L68 90L46 112L44 82L14 86L34 60L8 44L38 38L30 12L56 26Z", C.yel, INK, 3); return S(w, 118, o + txt(65, 66, "펑!", 24, { w: 900 }), "is-nut");
}
/** 김 칸: 열 칸 가운데 v칸 */
export const barPic = (v, { blank = false } = {}) => { let o = ""; for (let i = 0; i < 10; i++) o += rect(4 + i * 17, 6, 15, 18, !blank && i < v ? (i === 9 ? C.red : C.sky) : "#fff", 3, INK, 1.8); return S(190, 30, o + txt(182, 21, "펑", 12), "is-bar"); };
/** 음식 그림 열한 가지 */
export function foodPic(k) {
  const steam = path("M28 14q-5 -5 0 -10M44 14q-5 -5 0 -10", "none", C.blue, 2.2), o = {
    egg: oval(36, 38, 17, 21, "#fff"), half: `${oval(36, 38, 20, 16, "#fff")}${circ(36, 38, 9, C.yel)}`, chestnut: path("M36 14C48 24 58 30 56 46C54 58 46 60 36 60S18 58 16 46C14 30 24 24 36 14Z", "#b5652a") + path("M17 48Q36 56 55 48", "none", "#f0c48c", 5), potato: path("M14 40C12 24 28 18 40 20C56 22 62 34 58 46C54 60 38 58 28 56C18 54 15 50 14 40Z", "#e0b06a") + circ(28, 34, 1.8, INK) + circ(44, 44, 1.8, INK) + circ(40, 30, 1.6, INK), slice: [[24, 44], [38, 36], [50, 46]].map(([x, y]) => oval(x, y, 14, 10, "#ffe9a8") + oval(x, y, 9, 6, "#fff4cf", "none", 0)).join(""), tomato: circ(36, 40, 19, C.red) + path("M36 22l-9 -4 7 8 2 6 3 -6 8 -7 -9 4z", C.green), sausage: path("M12 36Q36 54 60 36", "none", INK, 20) + path("M12 36Q36 54 60 36", "none", "#e2643c", 15.5) + path("M22 37Q36 45 48 38", "none", "#ff9a6e", 3), jar: rect(20, 24, 32, 36, C.pale, 6) + `<rect x="22" y="38" width="28" height="20" fill="${C.orange}"/>` + rect(18, 14, 36, 11, C.red, 3), bread: path("M16 30C10 18 26 14 36 15S62 18 56 30V58H16Z", "#f6c887") + path("M21 32C18 24 28 20 36 20S54 24 51 32V53H21Z", "#fff1cf", "none", 0) + [[28, 34], [38, 30], [44, 42], [30, 46]].map(([x, y]) => circ(x, y, 2, "#e8bd7c", "none", 0)).join(""), rice: path("M14 36H58C56 54 48 60 36 60S16 54 14 36Z", C.blue) + path("M16 36Q22 20 36 20T56 36Z", "#fff"), soup: path("M10 34H62C60 54 50 60 36 60S12 54 10 34Z", C.red) + oval(36, 34, 26, 8, "#ffc46a") + circ(30, 33, 3, C.green, "none", 0) + circ(44, 35, 3, "#fff", "none", 0)
  }[k]; return S(72, 66, (["soup", "rice", "slice", "bread", "half"].includes(k) ? steam : "") + o, "is-food");
}
void line; void dash;
