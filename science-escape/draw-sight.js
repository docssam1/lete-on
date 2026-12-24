// 지구와 생명 방 1번 미션의 작은 그림(단추 · 탐구지): 눈에 보이는 모습 · 옆에서 본 자 · 달의 길 · 달 사진. 그림 속에 답을 쓰지 않는다.
import { AXIS, ECC, SPOTS } from "./sight.js?v=27";
const PI = Math.PI, n1 = (v) => Math.round(v * 10) / 10;
export const moonFace = (x, y, r, cls = "") => `<circle class="si-moon ${cls}" cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}"/>${[[-0.3, -0.28, 0.2], [0.32, 0.05, 0.26], [-0.18, 0.4, 0.15], [0.12, -0.55, 0.1]].map(([a, b, c]) => `<circle class="si-pit" cx="${n1(x + a * r)}" cy="${n1(y + b * r)}" r="${n1(c * r)}"/>`).join("")}`;
/** 눈에 보이는 모습: 뒤에 있는 큰 공(지름 비 1) 위에 앞에 있는 공(비 k). lock이면 뒤가 자물쇠의 둥근 창 */
export function seenPic(k, { lock = false, moon = lock, blank = false, cls = "" } = {}) {
  const R = 24, f = Math.min(44, R * k); return `<svg class="si ${cls}" viewBox="0 0 110 100" aria-hidden="true"><circle class="si-view" cx="55" cy="50" r="46"/>${lock ? `<circle class="si-hole" cx="55" cy="50" r="${R}"/>` : `<circle class="si-back" cx="55" cy="50" r="${R}"/>`}${blank ? "" : moon ? moonFace(55, 50, f) : `<circle class="si-front" cx="55" cy="50" r="${n1(f)}"/>`}</svg>`;
}
const eye = (x, y) => `<path class="si-eye" d="M${x - 11} ${y}q11 -10 21 0q-10 10 -21 0z"/><circle class="si-iris" cx="${x + 3}" cy="${y}" r="4"/>`;
/** 옆에서 본 모습: 왼쪽 눈, 자(0~100 cm), 공들. items = [{ D, d, cls, tag }], line = 눈에서 이 공의 위아래를 지나는 빛의 길을 그릴 공의 차례 */
export function railPic(items, { line = null, w = 330, h = 108, max = 100, rule = true } = {}) {
  const L = 26, S = (w - L - 30) / max, cy = (h - 26) / 2 + 4, y0 = h - 24; let o = "";
  if (line !== null) { const t = items[line], X = L + t.d * S, H = t.D * S / 2; o += `<path class="si-line" d="M${L} ${cy}L${n1(X)} ${n1(cy - H)}M${L} ${cy}L${n1(X)} ${n1(cy + H)}"/>`; }
  for (const b of items) { const X = L + b.d * S; o += `<path class="si-post" d="M${n1(X)} ${cy}V${y0}"/>${b.cls === "moon" ? moonFace(X, cy, b.D * S / 2) : `<circle class="si-${b.cls}" cx="${n1(X)}" cy="${cy}" r="${n1(b.D * S / 2)}"/>`}`; }
  o += `<path class="si-rule" d="M${L} ${y0}H${n1(L + max * S)}"/>`; for (let t = 0; rule && t <= max; t += 10) o += `<path class="si-tick" d="M${n1(L + t * S)} ${y0}v${t % 20 ? 4 : 7}"/>${t % 20 ? "" : `<text class="si-num" x="${n1(L + t * S)}" y="${y0 + 17}" text-anchor="middle">${t}</text>`}`;
  return `<svg class="si is-rail" viewBox="0 0 ${w} ${h}" aria-hidden="true">${o}${eye(L - 12, cy)}</svg>`;
}
/** 달의 길(실제보다 더 납작하게). turn = 가장 가까운 자리, moon · sun = 자리 번호(없으면 안 그린다) */
export const FLAT = 0.35;
export function pathPoint(j, turn, a = 1) { const th = (j - turn) * PI / 6, rr = a * (1 - FLAT * FLAT) / (1 + FLAT * Math.cos(th)), al = j * PI / 6, tu = turn * PI / 6; return { x: a * -FLAT * -1 * Math.cos(tu) + rr * Math.cos(al), y: a * FLAT * Math.sin(tu) + rr * Math.sin(al), ex: a * FLAT * Math.cos(tu), ey: a * FLAT * Math.sin(tu) }; }
/** 해를 놓을 자리: 지구에서 s번 쪽으로 곧게 뻗어 바깥 원과 만나는 곳 */
export function sunPoint(s, turn, a, R) { const { ex, ey } = pathPoint(0, turn, a), al = s * PI / 6, dx = Math.cos(al), dy = Math.sin(al), b = ex * dx + ey * dy, t = -b + Math.sqrt(b * b - (ex * ex + ey * ey - R * R)); return { x: ex + dx * t, y: ey + dy * t }; }
export function pathPic({ turn = 0, moon = null, sun = null, num = true, marks = [], w = 170, h = 150 } = {}) {
  const cx = w / 2, cy = h / 2, a = sun === null ? 56 : 46, P = (j) => { const p = pathPoint(j, turn, a); return [n1(cx + p.x), n1(cy - p.y)]; }, e = pathPoint(0, turn, a), tilt = -turn * 30; let o = `<ellipse class="si-path" cx="${cx}" cy="${cy}" rx="${a}" ry="${n1(a * Math.sqrt(1 - FLAT * FLAT))}" transform="rotate(${tilt} ${cx} ${cy})"/>`;
  if (sun !== null) { const s = sunPoint(sun, turn, a, 65), X = n1(cx + s.x), Y = n1(cy - s.y); o += `<circle class="si-sun" cx="${X}" cy="${Y}" r="8"/>`; }
  o += `<circle class="si-earth" cx="${n1(cx + e.ex)}" cy="${n1(cy - e.ey)}" r="10"/><path class="si-land" d="M${n1(cx + e.ex - 6)} ${n1(cy - e.ey - 4)}q5 -5 9 -1q-1 5 -5 5q-4 0 -4 -4zM${n1(cx + e.ex)} ${n1(cy - e.ey + 5)}q5 -4 7 0q-3 4 -7 0z"/>`;
  for (let j = 0; j < SPOTS; j++) { const [x, y] = P(j), al = j * PI / 6; if (j === moon) { o += moonFace(x, y, 7); } else o += `<circle class="si-spot ${marks.includes(j) ? "is-on" : ""}" cx="${x}" cy="${y}" r="${marks.includes(j) ? 5 : 3}"/>`; if (num) { const k = sun === null ? 13 : 10.5; o += `<text class="si-no" x="${n1(x + Math.cos(al) * k)}" y="${n1(y - Math.sin(al) * k + 3.4)}" text-anchor="middle">${j + 1}</text>`; } }
  return `<svg class="si is-path" viewBox="0 0 ${w} ${h}" aria-hidden="true">${o}</svg>`;
}
/** 달 사진: d = 거리(만 km). 점선 동그라미는 보통 때의 크기. ring = false면 점선 없음 */
export function photoPic(d, { ring = true, kind = "moon", scale = 1, w = 110 } = {}) {
  const r = 32 * scale * (kind === "sun" ? 1 : AXIS / d) * (kind === "sun" ? d : 1); return `<svg class="si is-shot" viewBox="0 0 ${w} 96" aria-hidden="true"><rect class="si-paper" x="3" y="3" width="${w - 6}" height="90" rx="6"/><rect class="si-night" x="9" y="9" width="${w - 18}" height="78" rx="3"/>${kind === "sun" ? `<circle class="si-sun" cx="${w / 2}" cy="48" r="${n1(r)}"/>` : moonFace(w / 2, 48, r)}${ring ? `<circle class="si-ring" cx="${w / 2}" cy="48" r="${n1(32 * scale)}"/>` : ""}</svg>`;
}
void ECC;
