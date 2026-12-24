// 물질 방 5번(기름과 물)이 실험대와 무대에서 같이 쓰는 입체 부품: 속이 보이는 냄비 · 유리 냄비 · 새우 · 물방울 재질 · 기름 튀기.
import { PI, clamp, mix } from "../kit3d.js?v=19";
export const OIL = 0xffdc2e, WATER = 0x2f8ff0;
const arc = (cx, cy, r, a, b, n = 7) => Array.from({ length: n }, (_, i) => { const t = a + (b - a) * i / (n - 1); return [cx + Math.cos(t) * r, cy + Math.sin(t) * r]; });
export const wet = (K) => K.col(WATER, { roughness: 0.08, clearcoat: 1, emissive: 0x0a4fb0, emissiveIntensity: 0.25 }), oily = (K) => K.col(OIL, { roughness: 0.1, clearcoat: 1, emissive: 0xffb400, emissiveIntensity: 0.5 });
/** 앞을 자른 냄비: 기름 속이 보인다. 밑 가운데가 (0, 0). level(높이) */
export function cutPot(K, p, { w = 1.9, h = 1.5, t = 0.13, d = 0.5, oil = 1.05, c = "mint", handle = "white" } = {}) {
  const g = K.group(p), W = w / 2, R = 0.34, I = W - t, r = R - t * 0.6, out = [[-W, h], ...arc(-W + R, R, R, PI, PI * 1.5), ...arc(W - R, R, R, PI * 1.5, PI * 2), [W, h], [I, h], ...arc(I - r, t + r, r, PI * 2, PI * 1.5), ...arc(-I + r, t + r, r, PI * 1.5, PI), [-I, h]];
  K.slab(g, out, d, c); const inn = [[-I, oil], ...arc(-I + r, t + r, r, PI, PI * 1.5), ...arc(I - r, t + r, r, PI * 1.5, PI * 2), [I, oil]], om = K.col(OIL, { roughness: 0.12, clearcoat: 1, emissive: 0xffb400, emissiveIntensity: 0.42 }), s = new K.THREE.Shape(inn.map((q) => new K.THREE.Vector2(...q))), body = K.add(g, new K.THREE.ExtrudeGeometry(s, { depth: d * 0.72, bevelEnabled: false }).translate(0, 0, -d * 0.5), om), top = K.box(g, I * 2, 0.05, d * 0.74, 0xffe77a, 0, oil, -d * 0.13, 0.02);
  if (handle) for (const q of [-1, 1]) K.box(g, 0.34, 0.15, 0.2, handle, q * (W + 0.17), h * 0.74, 0, 0.06); for (const q of [-1, 1]) K.ball(g, 0.075, c, q * (W - t / 2), h, 0).scale.z = 3; return { g, body, top, w, h, t, oil, inner: I, front: d * 0.24 };
}
/** 유리 냄비(무대): 밑면이 0. 기름 높이 */
export function glassPot(K, p, { r = 0.9, h = 1, oil = 0.62, rim = "white" } = {}) {
  const { THREE, add, cyl, ring, group, glass, col } = K, g = group(p); cyl(g, r, r * 0.94, 0.08, "white", 0, 0.04, 0, 56); const o = cyl(g, r * 0.95, r * 0.9, oil, col(OIL, { roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.86, emissive: 0xffb000, emissiveIntensity: 0.6 }), 0, 0.08 + oil / 2, 0, 56); o.renderOrder = 2; const w = add(g, new THREE.CylinderGeometry(r, r * 0.95, h, 56, 1, true), glass(0xdff6ff, 0.28), 0, h / 2 + 0.04, 0, false); w.renderOrder = 4; ring(g, r, 0.05, rim, 0, h + 0.04, 0, true); for (const s of [-1, 1]) { const q = add(g, new THREE.TorusGeometry(0.17, 0.055, 12, 30), col("red"), s * (r + 0.12), h * 0.72, 0); q.rotation.x = PI / 2; } return { g, oil: o, top: 0.08 + oil, r, h };
}
/** 껍질 벗긴 새우. 물방울은 따로 붙인다. 폭 1.7쯤, 가운데가 0 */
export function shrimp(K, p, s = 1, { c = 0xff9a78 } = {}) {
  const { group, ball, cone, col } = K, g = group(p, 0, 0, 0, s), m = col(c, { roughness: 0.22, clearcoat: 1 }), w = col(0xffe9de, { roughness: 0.25, clearcoat: 1 }), at = (u) => { const a = PI * (1.02 - u * 1.12); return [Math.cos(a) * 0.62, Math.sin(a) * 0.55 - 0.08]; };
  for (let i = 0; i < 15; i++) { const u = i / 14, [x, y] = at(u), r = mix(0.13, 0.27, Math.sin(Math.min(1, u * 1.15) * PI / 2)); const o = ball(g, r * (i % 2 ? 1.02 : 1), i % 2 ? m : w, x, y, 0); o.scale.z = 0.82; }
  const [tx, ty] = at(0); for (const a of [-0.55, 0, 0.55]) { const f = ball(g, 0.17, "red", tx - 0.1 + a * 0.14, ty - 0.19, 0); f.scale.set(0.42, 1.25, 0.3); f.rotation.z = a; } for (let i = 0; i < 4; i++) { const [x, y] = at(0.42 + i * 0.15); const l = cone(g, 0.03, 0.22, 0xff7f62, x * 0.55, y * 0.42 - 0.04, 0.05, 10); l.rotation.z = PI + x * 0.8; } void cone; return { g, at };
}
/** 포물선: a에서 b로, 가운데 높이 h */
export const hop = (a, b, h, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k) + 4 * h * k * (1 - k), mix(a[2] || 0, b[2] || 0, k)];
export const seg = (k, a, b) => clamp((k - a) / (b - a));
