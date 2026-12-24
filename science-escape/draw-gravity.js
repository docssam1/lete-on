// 3번 미션의 작은 그림(단추 · 탐구지): 장소 · 용수철저울 · 양팔저울 · 공치기 들판. 접시는 평평하게 그린다.
import { MAX, FIELD, arc } from "./gravity.js?v=13";
export const placePic = (id) => `<img class="place-pic" src="./assets/place-${id}.webp?v=13" alt="">`;
const slug = (x, y, w, h, t, c) => `<rect class="gv-kg ${c}" x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="2.5"/><text class="gv-kt ${c}" x="${x}" y="${y - h / 2 + 3.2}">${t}</text>`;
/** 양팔저울. l · r = 올린 추의 수, state = left · level · right */
export function tiltPic(state, { l = 1, r = 1, w = 150, h = 92, kg = false, blank = false } = {}) {
  const a = state === "left" ? -0.17 : state === "right" ? 0.17 : 0, cx = w / 2, top = 18, L = w * 0.33, pan = (s, n) => { const x = cx + s * L * Math.cos(a), y = top + s * L * Math.sin(a), py = y + h * 0.4; return `<path class="gv-line" d="M${x} ${y}L${x - 17} ${py}M${x} ${y}L${x + 17} ${py}"/><path class="gv-pan" d="M${x - 22} ${py}H${x + 22}"/>${Array.from({ length: n }, (_, i) => slug(x, py - 2 - i * 9.5, 26, 9, kg ? "3 kg" : "", "")).join("")}`; };
  return `<svg class="gv" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path class="gv-base" d="M${cx - 26} ${h - 5}H${cx + 26}"/><path class="gv-post" d="M${cx} ${h - 6}V${top}"/>${blank ? "" : `<path class="gv-beam" d="M${cx - L * Math.cos(a)} ${top - L * Math.sin(a)}L${cx + L * Math.cos(a)} ${top + L * Math.sin(a)}"/>${pan(-1, l)}${pan(1, r)}`}<circle class="gv-nut" cx="${cx}" cy="${top}" r="4.6"/></svg>`;
}
/** 용수철저울. value = 바늘이 가리키는 N(null이면 바늘을 비워 둔다), n = 3 kg 추 · b = 12 kg 추 */
export function springPic({ value = null, n = 0, b = 0, max = MAX, step = 30, w = 150, h = 190 } = {}) {
  const top = 16, l0 = 22, R = h - 104, X = 44, y = top + l0 + (value === null ? 0 : Math.min(value, max) / max * R), coils = 11, D = Math.max(54, n * 9.4 + b * 13 + 6), bx = 82, Y = (v) => top + l0 + v / max * R; let p = `M${X} ${top}`; for (let i = 0; i < coils; i++) { const a = top + (y - top) * (i + 0.25) / coils, c = top + (y - top) * (i + 0.75) / coils; p += `L${X + 11} ${a.toFixed(1)}L${X - 11} ${c.toFixed(1)}`; } p += `L${X} ${y}`; let o = `<path class="gv-top" d="M14 ${top - 5}H${w - 10}"/><rect class="gv-board" x="${bx}" y="${top + l0 - 9}" width="56" height="${R + 18}" rx="3"/>`;
  for (let v = 0; v <= max; v += step / 6) { const k = Math.round(v / (step / 6)) % 6 === 0; o += `<path class="gv-tick" d="M${bx} ${Y(v)}h${k ? 14 : 7}"/>${k ? `<text class="gv-n" x="${bx + 18}" y="${Y(v) + 4}">${Math.round(v)}</text>` : ""}`; }
  o += `<path class="gv-spring" d="${p}"/><path class="gv-post" d="M${X} ${y}v${D}"/><path class="gv-pan" d="M${X - 19} ${y + D + 1}h38"/>${Array.from({ length: b }, (_, i) => slug(X, y + D - 1 - i * 13, 46, 12.5, "12 kg", "is-big")).join("")}${Array.from({ length: n }, (_, i) => slug(X, y + D - 1 - b * 13 - i * 9.4, 32, 9, "3 kg", "")).join("")}`;
  if (value !== null) o += `<path class="gv-needle" d="M${X} ${y}H${bx + 3}"/>`; return `<svg class="gv" viewBox="0 0 ${w} ${h}" aria-hidden="true">${o}</svg>`;
}
/** 공치기 들판. shots: [거리 m, class, 이름] · flag: 깃발 자리 · unit 눈금 */
export function swingPic({ shots = [], flag = null, w = 330, h = 118, max = FIELD - 6, step = 12, top = 20 } = {}) {
  const x0 = 26, S = (w - 50) / max, gy = h - 26, X = (m) => x0 + m * S, k = Math.min(1, (gy - top) / (max * S / 4)); let o = `<rect class="gv-soil" x="8" y="${gy}" width="${w - 16}" height="6"/>`;
  for (let m = 0; m <= max; m += step / 2) o += `<path class="gv-tick" d="M${X(m)} ${gy + 6}v${m % step ? 4 : 8}"/>${m % step ? "" : `<text class="gv-n is-mid" x="${X(m)}" y="${gy + 24}">${m}</text>`}`; o += `<text class="gv-n" x="${X(max) + 13}" y="${gy + 24}">m</text>`;
  for (const [R, c = "", t = ""] of shots) { const p = Array.from({ length: 31 }, (_, i) => { const [a, b] = arc(R, i / 30); return `${X(a).toFixed(1)} ${(gy - b * S * k).toFixed(1)}`; }); o += `<path class="gv-shot ${c}" d="M${p.join("L")}"/><circle class="gv-ball ${c}" cx="${X(R)}" cy="${gy - 4}" r="4.6"/>${t ? (R * S < 70 ? `<text class="gv-n" x="${X(R) + 9}" y="${gy - 7}">${t}</text>` : `<text class="gv-n is-mid" x="${X(R / 2)}" y="${gy - R / 4 * S * k - 5}">${t}</text>`) : ""}`; }
  if (flag !== null) o += `<path class="gv-pole" d="M${X(flag)} ${gy}V${gy - 34}"/><path class="gv-flag" d="M${X(flag)} ${gy - 34}l17 6l-17 7z"/>`;
  return `<svg class="gv is-field" viewBox="0 0 ${w} ${h}" aria-hidden="true">${o}<path class="gv-bat" d="M${x0 - 14} ${gy - 26}L${x0 - 5} ${gy - 6}"/><circle class="gv-ball" cx="${x0}" cy="${gy - 4}" r="4.6"/></svg>`;
}
