// 일식과 월식의 하늘 그림(캔버스). 실험대(rig.js)와 무대(place.js)가 같은 그림을 쓴다. 탐구지의 SVG 그림은 draw.js.
import { cones } from "./calc.js?v=21";
const PI = Math.PI, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
/** 지구 그림자의 크기: 달 자리에서 달보다 2.65배쯤 크다(실제 값에 가깝다) */
export const SHADE = 2.65;
/** 일식의 차례(달이 오른쪽에서 들어온다) · 월식의 차례(그림자가 왼쪽에서 들어온다) */
export const SUN_AT = [2.4, 1.45, 0.85, 0.36, 0], MOON_AT = [-3.9, -3.02, -2.5, -1.95, -0.7];
export const sunSee = (dx, off = 0, rm = 1.06) => { const a = Math.hypot(dx, off); return { rm, dx, off, kind: a >= 1 + rm ? "none" : rm - 1 >= a ? "total" : 1 - rm > a ? "ring" : "part" }; };
export const SKY = { suntotal: { sun: sunSee(0) }, sunpart: { sun: sunSee(0.8, 0.12) }, sunring: { sun: sunSee(0, 0, 0.84) }, moonred: { moon: { dx: -0.7, dy: 0.4, red: 1 } }, moonpart: { moon: { dx: -2.45, dy: 0.7, red: 0 } }, crescent: { moon: { e: 38 } }, half: { moon: { e: 90 } }, full: { moon: { e: 180 } } };
SUN_AT.forEach((d, i) => { SKY[`sun${i}`] = { sun: sunSee(d) }; }); MOON_AT.forEach((d, i) => { SKY[`moon${i}`] = { moon: { dx: d, dy: 0.25, red: i > 3 ? 1 : 0 } }; });
const halo = (g, x, y, r0, r1, c0, c1) => { const k = g.createRadialGradient(x, y, r0, x, y, r1); k.addColorStop(0, c0); k.addColorStop(1, c1); g.fillStyle = k; g.beginPath(); g.arc(x, y, r1, 0, 7); g.fill(); };
/**
 * 해와 그 앞의 달. see = { rm 달의 크기(해 = 1), dx 오른쪽으로 · off 위로 어긋난 만큼, kind }. night = 하늘이 어두운 정도(0~1), hole = 달 자리를 뚫어 뒤의 하늘이 보이게, ghost = 해 밖의 달도 옅게
 */
export function paintSun(g, x, y, R, see, { night = 0, hole = false, ghost = false, glow = 1 } = {}) {
  const { rm = 1, dx = 0, off = 0, kind = "none" } = see, mx = x + dx * R, my = y - off * R, total = kind === "total";
  if (total) { halo(g, x, y, R * 0.9, R * 2.5, "rgba(214,232,255,.85)", "rgba(150,180,255,0)"); g.save(); g.translate(x, y); for (let i = 0; i < 26; i++) { const a = i * 2.399, l = R * (1.5 + 0.75 * Math.abs(Math.sin(i * 1.7))), w = 0.09 + 0.05 * Math.sin(i * 3.1), k = g.createRadialGradient(0, 0, R * 0.9, 0, 0, l); k.addColorStop(0, "rgba(255,255,255,.75)"); k.addColorStop(1, "rgba(220,232,255,0)"); g.fillStyle = k; g.beginPath(); g.moveTo(Math.cos(a - w) * R * 0.95, Math.sin(a - w) * R * 0.95); g.lineTo(Math.cos(a) * l, Math.sin(a) * l); g.lineTo(Math.cos(a + w) * R * 0.95, Math.sin(a + w) * R * 0.95); g.fill(); } g.restore(); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x, y, R * (rm + 0.05), 0, 7); g.fill(); for (const a of [0.7, 2.6, 4.4]) { g.fillStyle = "#ff5f8f"; g.beginPath(); g.arc(x + Math.cos(a) * R * (rm + 0.02), y + Math.sin(a) * R * (rm + 0.02), R * 0.085, 0, 7); g.fill(); } g.fillStyle = "#0d1230"; g.beginPath(); g.arc(mx, my, R * rm, 0, 7); g.fill(); return; }
  const bright = glow * (1 - night * 0.55); halo(g, x, y, R * 0.7, R * 2.6, `rgba(255,232,130,${0.9 * bright})`, "rgba(255,226,120,0)");
  const c = document.createElement("canvas"), n = Math.ceil(R * 2.4); c.width = c.height = n; const q = c.getContext("2d"), m = n / 2, k = q.createRadialGradient(m - R * 0.25, m - R * 0.3, R * 0.1, m, m, R); k.addColorStop(0, "#fffbd0"); k.addColorStop(0.6, "#ffe14a"); k.addColorStop(1, "#ffb21f"); q.fillStyle = k; q.beginPath(); q.arc(m, m, R, 0, 7); q.fill(); if (kind !== "none") { q.globalCompositeOperation = "destination-out"; q.beginPath(); q.arc(m + dx * R, m - off * R, R * rm, 0, 7); q.fill(); }
  if (!hole && (ghost || kind !== "none")) { g.fillStyle = "#28336b"; g.beginPath(); g.arc(mx, my, R * rm, 0, 7); g.fill(); g.lineWidth = Math.max(1.5, R * 0.03); g.strokeStyle = "rgba(168,186,255,.75)"; g.stroke(); } g.drawImage(c, x - m, y - m);
}
/** 달의 바탕: 밝은 땅과 어두운 바다 · 구덩이. 언제나 같은 무늬 */
function face(q, m, R) { const k = q.createRadialGradient(m - R * 0.3, m - R * 0.35, R * 0.1, m, m, R); k.addColorStop(0, "#fffdf0"); k.addColorStop(0.7, "#fff0c0"); k.addColorStop(1, "#f3d78e"); q.fillStyle = k; q.beginPath(); q.arc(m, m, R, 0, 7); q.fill(); q.save(); q.clip(); for (const [a, b, r, w] of [[-0.42, -0.36, 0.3, 1.2], [0.08, -0.5, 0.2, 1.3], [0.36, -0.22, 0.26, 1.1], [-0.5, 0.12, 0.26, 0.9], [-0.18, 0.02, 0.2, 1.4], [0.5, 0.2, 0.15, 1.2]]) { q.fillStyle = "rgba(214,176,104,.55)"; q.beginPath(); q.ellipse(m + a * R, m + b * R, r * R * w, r * R, 0.4, 0, 7); q.fill(); } for (const [a, b, r] of [[0.1, 0.55, 0.1], [-0.3, 0.6, 0.07], [0.42, 0.55, 0.08], [0.7, -0.1, 0.07], [-0.72, -0.12, 0.06], [0.02, 0.28, 0.06], [-0.1, -0.78, 0.06], [0.62, -0.5, 0.06]]) { q.fillStyle = "rgba(200,158,88,.6)"; q.beginPath(); q.arc(m + a * R, m + b * R, r * R, 0, 7); q.fill(); q.strokeStyle = "rgba(255,255,240,.9)"; q.lineWidth = R * 0.02; q.beginPath(); q.arc(m + a * R, m + b * R, r * R, 0.6, 3.6); q.stroke(); } q.restore(); }
/**
 * 달. e = 해에서 떨어진 각도(0 새 달 ~ 180 보름 ~ 360) 또는 { dx, dy, red } = 지구 그림자의 가운데(달 반지름 = 1)와 붉은 정도
 */
export function paintMoon(g, x, y, R, see, { glow = 1 } = {}) {
  const { e = null, dx = -9, dy = 0, red = 0 } = see, c = document.createElement("canvas"), n = Math.ceil(R * 2.4); c.width = c.height = n; const q = c.getContext("2d"), m = n / 2; face(q, m, R); q.globalCompositeOperation = "source-atop";
  if (e !== null) { const a = ((e % 360) + 360) % 360, wax = a <= 180, cs = Math.cos(a * PI / 180); q.save(); q.translate(m, m); if (!wax) q.scale(-1, 1); q.fillStyle = "rgba(24,34,92,.94)"; q.beginPath(); q.arc(0, 0, R * 1.02, PI / 2, PI * 1.5); q.ellipse(0, 0, Math.abs(cs) * R * 1.0, R * 1.02, 0, -PI / 2, PI / 2, cs < 0); q.fill(); q.restore(); if (a > 1) halo(g, x, y, R * 0.8, R * (1.2 + 0.7 * (1 - cs) / 2), `rgba(255,240,180,${0.55 * glow * (1 - cs) / 2})`, "rgba(255,240,180,0)"); }
  else { const lit = 1 - clamp((dx + SHADE + 1) / 2) * (Math.abs(dy) < 2 ? 1 : 0), X = m + dx * R, Y = m - dy * R, S = R * SHADE, k = q.createRadialGradient(X, Y, S * 0.2, X, Y, S), mixc = (a, b) => a.map((v, i) => Math.round(v + (b[i] - v) * red)).join(","); k.addColorStop(0, `rgba(${mixc([50, 24, 58], [196, 44, 30])},${0.95 - 0.12 * red})`); k.addColorStop(0.8, `rgba(${mixc([54, 26, 62], [232, 78, 36])},${0.93 - 0.2 * red})`); k.addColorStop(0.985, `rgba(${mixc([80, 40, 66], [255, 128, 60])},${0.86 - 0.22 * red})`); k.addColorStop(1, `rgba(120,70,80,0)`); q.fillStyle = k; q.fillRect(0, 0, n, n); halo(g, x, y, R * 0.8, R * 1.9, red > 0.5 ? `rgba(255,96,60,${0.5 * glow})` : `rgba(255,240,180,${(0.18 + 0.4 * lit) * glow})`, red > 0.5 ? "rgba(255,90,60,0)" : "rgba(255,240,180,0)"); }
  g.drawImage(c, x - m, y - m);
}
export const paintSky = (g, x, y, R, kind, o) => (SKY[kind].sun ? paintSun(g, x, y, R, SKY[kind].sun, { night: 0.4, ...o }) : paintMoon(g, x, y, R, SKY[kind].moon, o));
export const starry = (g, w, h, n, seed = 7, top = 1) => { let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) { g.fillStyle = `rgba(255,255,${200 + r() * 55},${0.35 + r() * 0.6})`; g.beginPath(); g.arc(r() * w, r() * h * top, 0.8 + r() * 2.2, 0, 7); g.fill(); } };
/** 빛의 길과 그림자: W · H = 자리 → 그림판 점. c = cones(…), stop = [x, y, r] 땅(그 안은 안 칠한다) 또는 그림자를 멈출 x */
export function paintCones(g, W, H, c, stop, cw, ch, fade = 0.36) {
  const P = (a, f) => { g.beginPath(); a.forEach(([x, y]) => g.lineTo(W(x), H(y))); g.closePath(); g.fillStyle = f; g.fill(); }, grad = (x0, x1, a, b) => { const k = g.createLinearGradient(W(x0), 0, W(x1), 0); k.addColorStop(0, a); k.addColorStop(1, b); return k; }, m = c.pen[0][0]; g.save(); g.beginPath(); if (Array.isArray(stop)) { const [x, y, r] = stop, q = W(r) - W(0); g.rect(0, 0, cw, ch); g.moveTo(W(x) + q, H(y)); g.arc(W(x), H(y), q, 0, 7); g.clip("evenodd"); } else { g.rect(0, 0, W(stop), ch); g.clip(); }
  P(c.beam, grad(c.beam[0][0], m, "rgba(255,232,120,.85)", "rgba(255,232,120,.5)")); P(c.pen, grad(m, c.pen[1][0], "rgba(28,36,96,.62)", `rgba(28,36,96,${fade})`)); P(c.umb, "rgba(9,12,46,.9)"); g.restore();
}
export { cones };
