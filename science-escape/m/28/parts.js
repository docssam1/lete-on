// 실험대와 무대가 함께 쓰는 입체 부품: 반딧불이 · 야광충 · 차가운 빛 무리 · 신호 구슬 줄.
import { PI, clamp } from "../kit3d.js?v=23";
export const LIME = 0xe6ff3c, AQUA = 0x48e8ff;
let haloT = null;
/** 하얀 가운데에서 부드럽게 번지는 빛무리. 색은 마음대로(공용 glow는 노란빛만 낸다) */
export function halo(K, p, x, y, z, s, c = LIME, o = 1, order = 5) {
  const { THREE } = K; haloT ||= (() => { const e = document.createElement("canvas"); e.width = e.height = 128; const g = e.getContext("2d"), k = g.createRadialGradient(64, 64, 0, 64, 64, 64); k.addColorStop(0, "rgba(255,255,255,1)"); k.addColorStop(0.3, "rgba(255,255,255,.62)"); k.addColorStop(0.65, "rgba(255,255,255,.18)"); k.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = k; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(e); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloT, color: c, transparent: true, opacity: o, depthWrite: false, toneMapped: false })); q.position.set(x, y, z); q.scale.setScalar(s); q.renderOrder = order; p.add(q); return q;
}
/** 반딧불이: 머리가 오른쪽(+x). set(k) 0 꺼짐 → 1 켜짐 */
export function buildFly(K, p, s = 1, { wings = false, c = LIME, big = 1 } = {}) {
  const { group, ball, tube, col, ring } = K, g = group(p, 0, 0, 0, s), shell = col(0x4654b8, { roughness: 0.22 }), body = ball(g, 0.5, col(0x2c3576), 0, 0, 0); body.scale.set(1.55, 0.72, 0.8);
  const tail = col(c, { emissive: c, emissiveIntensity: 0.9, roughness: 0.4 }), T = [[-0.72, -0.06, 0.37], [-0.97, -0.09, 0.27]].map(([x, y, r]) => { const o = ball(g, r, tail, x, y, 0); o.scale.set(0.72, 0.9, 0.96); return o; }); void T;
  const W = [-1, 1].map((z) => { const w = group(g, 0.42, 0.18, z * 0.1), e = ball(w, 0.5, shell, -0.5, 0.06, z * 0.14); e.scale.set(1.28, 0.44, 0.56); if (wings) w.rotation.set(z * -0.9, z * 0.35, 0.5); return w; });
  if (wings) for (const z of [-1, 1]) { const a = ball(g, 0.5, K.glass(0xe8f4ff, 0.55), -0.35, 0.62, z * 0.5); a.scale.set(1.2, 0.08, 0.5); a.rotation.set(z * -0.5, z * 0.5, 0.35); a.castShadow = false; }
  const neck = ball(g, 0.33, 0xff6f61, 0.62, 0.06, 0); neck.scale.set(0.62, 0.98, 1.15); const head = ball(g, 0.25, "black", 0.92, 0.04, 0); void head; for (const z of [-1, 1]) { ball(g, 0.13, "white", 1.02, 0.12, z * 0.14); ball(g, 0.066, "black", 1.12, 0.12, z * 0.155); tube(g, [[1, 0.24, z * 0.07], [1.12, 0.5, z * 0.16], [1.36, 0.62, z * 0.26]], 0.024, "black"); ball(g, 0.05, "black", 1.37, 0.62, z * 0.265); }
  for (const z of [-1, 1]) for (const [x, d] of [[0.42, 0.18], [0.05, 0], [-0.32, -0.18]]) tube(g, [[x, -0.24, z * 0.26], [x + d * 0.6, -0.36, z * 0.46], [x + d, -0.62, z * 0.52]], 0.034, "black"); void ring;
  const h1 = halo(K, g, -0.9, -0.05, 0.42, 1, c, 0), h2 = halo(K, g, -0.9, -0.05, 0.4, 1, c, 0, 4), off = new K.THREE.Color(0xc9ccb4), on = new K.THREE.Color(c); let v = -1; const f = { g, W, tail, set(k) { k = clamp(k); if (k === v) return; v = k; tail.color.copy(off).lerp(on, k); tail.emissiveIntensity = k * 0.95; h1.material.opacity = 0.95 * k; h2.material.opacity = 0.5 * k; h1.scale.setScalar((1.1 + 0.5 * k) * big); h2.scale.setScalar((1.8 + 1.5 * k) * big); h1.visible = h2.visible = k > 0.01; } }; f.set(1); return f;
}
/** 야광충: 투명한 공과 더듬이 하나. set(k) 0 잠잠 → 1 반짝 */
export function buildSpark(K, p, r = 1) {
  const { THREE, group, ball, tube, col, add } = K, g = group(p), skin = add(g, new THREE.SphereGeometry(r, 48, 34), new THREE.MeshPhysicalMaterial({ color: 0xc8dcff, transparent: true, opacity: 0.36, roughness: 0.06, clearcoat: 1, depthWrite: false }), 0, 0, 0, false); skin.renderOrder = 4; const edge = halo(K, g, 0, 0, -r * 0.4, r * 3.4, AQUA, 0, 1); tube(g, [[r * 0.62, -r * 0.72, r * 0.2], [r * 1.15, -r * 0.95, r * 0.25], [r * 1.42, -r * 0.5, r * 0.2], [r * 1.3, -r * 0.1, r * 0.15]], r * 0.055, col(0xd9e6ff)); const nuc = ball(g, r * 0.17, col(0xffb6d9, { roughness: 0.5 }), -r * 0.2, r * 0.42, 0);
  for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2 + 0.3; tube(g, [[-r * 0.16, r * 0.36, 0], [Math.cos(a) * r * 0.5, r * 0.1 + Math.sin(a) * r * 0.5, r * 0.05], [Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95, 0]], r * 0.014, col(0xeaf2ff, { transparent: true, opacity: 0.7 })); } const c0 = new THREE.Color(0xc8dcff), c1 = new THREE.Color(0x5ff2ff); return { g, nuc, set(k) { k = clamp(k); skin.material.color.copy(c0).lerp(c1, k); skin.material.opacity = 0.36 + 0.1 * k; edge.material.opacity = 0.95 * k; edge.visible = k > 0.01; } };
}
/** 신호 구슬 n알. set("1010", 보이는 칸 수, 지금 칸) */
export function beads(K, p, w = 7, c = 0xffe21a, r = 0.23) {
  const { group, box, ball, col, THREE } = K, g = group(p), wide = (n) => n * w / 12 * (n > 8 ? 1 : n > 6 ? 1.12 : 1.3) + 0.16, bars = [6, 8, 12].map((n) => [n, box(g, wide(n), r * 2 + 0.24, 0.16, 0x2b3796, 0, 0, -0.16, r + 0.1)]), L = Array.from({ length: 12 }, () => { const m = col(0x8793e0, { emissive: c, emissiveIntensity: 0, roughness: 0.25 }), b = ball(g, r, m, 0, 0, 0); return { b, m, h: halo(K, g, 0, 0, 0.12, r * 5, c, 0) }; }), off = new THREE.Color(0x8793e0), hid = new THREE.Color(0xe8ecff), on = new THREE.Color(c); let key = "";
  return { g, set(s, k = s.length, now = -1) { const q = `${s}/${k}/${now}`; if (q === key) return; key = q; const n = s.length, d = w / 12 * (n > 8 ? 1 : n > 6 ? 1.12 : 1.3); bars.forEach(([m, b]) => { b.visible = m === n; }); L.forEach(({ b, m, h }, i) => { b.visible = i < n; h.visible = false; if (i >= n) return; const x = (i - (n - 1) / 2) * d, lit = i < k && s[i] === "1"; b.position.x = h.position.x = x; b.scale.setScalar(i === now ? 1.28 : i >= k ? 0.5 : 1); m.color.copy(i >= k ? hid : lit ? on : off); m.emissiveIntensity = lit ? 0.7 : 0; h.visible = lit; h.material.opacity = i === now ? 0.9 : 0.4; }); }, x: (i, n) => (i - (n - 1) / 2) * w / 12 * (n > 8 ? 1 : n > 6 ? 1.12 : 1.3) };
}
