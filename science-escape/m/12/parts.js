// 물질 방 2번(갇힌 수증기)의 입체 부품 가운데 학습지 그림이 쓰는 것: 그림 자리와 똑같은 입체 자리(plan) · 음식 열한 가지 · 김.
import { pic3 } from "../snap.js?v=32";
import { PI } from "../kit3d.js?v=32";
import { buildNut } from "./rig.js?v=32";
export { buildNut };
/** 평면 그림의 자리(W × H 칸)를 그대로 쓰는 입체 그림. build(K, g, { x, y, n }) 안에서 x(칸) · y(칸)은 자리, n(칸)은 길이. 돌려주는 글은 눈금 · 글자 같은 평면 조각과 자리가 꼭 맞는다. tilt = 위에서 내려다보는 정도, side = 옆에서 보는 정도 */
const U = 40;
export function plan(key, W, H, build, { tilt = 0.06, side = 0, ...o } = {}) {
  const x = (v) => (v - W / 2) / U, y = (v) => (H / 2 - v) / U, n = (v) => v / U, p = pic3(key, (K, g) => { hold(K, g, W / U, H / U, 0.01); build(K, g, { x, y, n }); }, { w: W, h: H, from: [side, tilt, 1], pad: 1, fov: 4, shadow: false, ...o }); if (!p) return null;
  const [a, b] = p.at(x(0), y(0), 0), [c, d] = p.at(x(W), y(H), 0), iw = W / (c - a), ih = H / (d - b), f = (v) => Math.round(v * 100) / 100;
  return p.img(f(-iw * a), f(-ih * b), f(iw), f(ih)).replace("xMidYMid meet", "none");
}
/** 보이지 않는 자리: 그림마다 크기가 같게 잡아 준다 */
export function hold(K, g, w, h, d = 0.01, x = 0, y = 0, z = 0) { const o = new K.THREE.Mesh(new K.THREE.BoxGeometry(w, h, d), K.basic({ color: 0xffffff })); o.position.set(x, y, z); o.visible = false; g.add(o); return o; }
/** 종이에 찍을 때 둘레가 뿌옇게 되는 빛 번짐을 뺀다 */
export function noGlow(g) { const L = []; g.traverse((o) => { if (o.isSprite) L.push(o); }); L.forEach((o) => o.removeFromParent()); return g; }
/** 뒤에 까는 부드러운 그늘(앞을 보는 납작한 동그라미) */
export function shade(K, g, x, y, a, b, z = -1.2, k = 0.3) { const t = (K.shadeT ||= K.tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(40,52,84,1)"); r.addColorStop(0.5, "rgba(40,52,84,.5)"); r.addColorStop(1, "rgba(40,52,84,0)"); c.clearRect(0, 0, 128, 128); c.fillStyle = r; c.fillRect(0, 0, 128, 128); })), o = K.flat(K.add(g, new K.THREE.PlaneGeometry(2, 2), K.basic({ map: t, transparent: true, opacity: k, depthWrite: false }), x, y, z, false)); o.scale.set(a, b, 1); o.renderOrder = -1; return o; }
/** 하늘빛 김: 구불구불한 줄 */
export function steam(K, g, x, y, z, { n = 2, h = 0.5, w = 0.4, r = 0.035, c = 0x8fc9f2 } = {}) { for (let i = 0; i < n; i++) K.tube(g, Array.from({ length: 9 }, (_, j) => [x + (i - (n - 1) / 2) * w + Math.sin(j / 8 * PI * 2) * 0.08, y + j / 8 * h, z]), r, c); }
/** 밤의 둘레(위 꼭지 1.42, 밑 -1.12) */
export const NUT = [[0, 1.42], [0.5, 1.05], [1.0, 0.66], [1.22, 0.1], [1.12, -0.55], [0.72, -0.98], [0, -1.12], [-0.72, -0.98], [-1.12, -0.55], [-1.22, 0.1], [-1.0, 0.66], [-0.5, 1.05]];
/** 음식 하나(밑이 0). 실험대의 전자레인지에 넣는 것과 같은 모양 */
export function foodBit(K, g, k) {
  const { THREE, add, col, group, ball, cyl, box, glass } = K, F = {
    egg: () => { ball(g, 0.62, 0xfff4e2, 0, 0.76, 0).scale.set(1, 1.22, 1); },
    half: () => { for (const s of [-1, 1]) { const q = group(g, s * 0.62, 0.5, 0); q.rotation.set(0.5, 0, s * -0.12); const a = K.dome(q, 0.54, 0xfffdf6, 0, 0, 0); a.rotation.x = PI; a.scale.set(1, 0.75, 1.25); K.disc(q, 0.54, 0xfffdf6, 0, 0.001, 0, true).scale.z = 1.25; const r = K.ring(q, 0.52, 0.03, 0xffeccd, 0, 0, 0, true); r.scale.z = 1.25; ball(q, 0.28, 0xffb81f, 0, 0.02, 0.02).scale.y = 0.5; } },
    chestnut: () => { const s = 0.62, curve = (k) => new THREE.Shape(new THREE.SplineCurve([...NUT, NUT[0]].map(([a, b]) => new THREE.Vector2(a * s * k, b * s * k))).getPoints(80)), body = (c, z, d) => add(g, new THREE.ExtrudeGeometry(curve(1), { depth: 0.12, bevelEnabled: true, bevelThickness: d, bevelSize: 0.16, bevelOffset: -0.12, bevelSegments: 12 }), col(c, { roughness: 0.22, clearcoat: 1 }), 0, 0.74, z); body(0xa04c1c, 0, 0.34); const f = add(g, new THREE.SphereGeometry(1, 44, 24), col(0xf3d3a2, { roughness: 0.6, clearcoat: 0.2 }), 0, 0.13, 0.1); f.scale.set(0.6, 0.24, 0.42); const t = K.cone(g, 0.07, 0.2, 0xf3d3a2, 0, 1.66, 0.06, 16); void t; const hi = K.flat(add(g, new THREE.CapsuleGeometry(0.04, 0.34, 6, 14), K.basic({ color: 0xffd9b8, transparent: true, opacity: 0.75 }), -0.42, 0.95, 0.46, false)); hi.rotation.z = -0.35; },
    potato: () => { ball(g, 0.62, 0xe3b36a, 0, 0.6, 0).scale.set(1.35, 0.92, 1); for (const [a, b] of [[-0.4, 0.75], [0.3, 0.5], [0.05, 0.85], [0.52, 0.78], [-0.1, 0.38]]) ball(g, 0.045, 0x9a6a2c, a, b, 0.62 * Math.sqrt(Math.max(0.05, 1 - (a / 0.84) ** 2 - ((b - 0.6) / 0.57) ** 2))); },
    slice: () => { for (let i = 0; i < 4; i++) { const q = group(g, -0.66 + i * 0.44, 0.16 + i * 0.02, 0.1 - i * 0.06); q.rotation.set(0.62, 0, 0.12); const a = cyl(q, 0.5, 0.5, 0.13, 0xd99f4e, 0, 0.02 * i, 0, 48), b = cyl(q, 0.455, 0.455, 0.15, 0xfff0b4, 0, 0.02 * i, 0, 48); void a; void b; } },
    tomato: () => { ball(g, 0.68, "red", 0, 0.62, 0).scale.y = 0.88; for (let i = 0; i < 5; i++) { const a = i * 1.257, l = ball(g, 0.2, "green", Math.sin(a) * 0.22, 1.2, Math.cos(a) * 0.22); l.scale.set(0.45, 0.22, 1.2); l.rotation.set(0.25, a, 0, "YXZ"); } cyl(g, 0.045, 0.055, 0.24, "green", 0, 1.3, 0, 14); },
    sausage: () => { for (const z of [-0.3, 0.32]) { K.tube(g, [[-0.95, 0.42, z], [-0.4, 0.28, z], [0.4, 0.28, z], [0.95, 0.42, z]], 0.25, 0xe86a44); for (const s of [-1, 1]) { ball(g, 0.25, 0xe86a44, s * 0.95, 0.42, z); ball(g, 0.07, 0xb8431f, s * 1.18, 0.5, z); } } },
    jar: () => { cyl(g, 0.52, 0.52, 0.8, 0xff8a2a, 0, 0.44, 0); add(g, new THREE.CylinderGeometry(0.6, 0.6, 1.14, 50), glass(0xcfeeff, 0.42), 0, 0.58, 0, false).renderOrder = 4; cyl(g, 0.64, 0.64, 0.28, "red", 0, 1.26, 0); K.ring(g, 0.62, 0.04, 0xff7a88, 0, 1.39, 0, true); for (const [a, b] of [[-0.25, 0.5], [0.2, 0.3], [0.05, 0.62]]) ball(g, 0.09, "yel", a, b, 0.47); },
    bread: () => { const s = [[-0.62, 0], [0.62, 0], [0.62, 0.72], [0.74, 0.95], [0.6, 1.2], [0.25, 1.3], [-0.25, 1.3], [-0.6, 1.2], [-0.74, 0.95], [-0.62, 0.72]]; K.slab(g, s, 0.3, 0xe39a48, 0, 0.03, 0); K.slab(g, s.map(([a, b]) => [a * 0.86, b * 0.86 + 0.08]), 0.32, 0xfff0cc, 0, 0.03, 0.03); for (const [a, b] of [[-0.3, 0.4], [0.25, 0.6], [-0.1, 0.85], [0.35, 0.95], [0.1, 0.3], [-0.38, 0.95]]) ball(g, 0.05, 0xe8bd7c, a, b, 0.22).scale.z = 0.3; },
    rice: () => { K.lathe(g, [[0.3, 0], [0.42, 0.04], [0.72, 0.34], [0.85, 0.66], [0.8, 0.68]], "blue"); K.dome(g, 0.79, 0xfffdf6, 0, 0.6, 0).scale.y = 0.55; for (let i = 0; i < 34; i++) { const a = i * 2.4, r = 0.7 * Math.sqrt((i + 0.5) / 34), q = ball(g, 0.07, "white", Math.cos(a) * r, 0.6 + 0.435 * Math.sqrt(1 - (r / 0.79) ** 2) + 0.01, Math.sin(a) * r); q.scale.set(1.6, 0.8, 0.8); q.rotation.y = a; } },
    soup: () => { K.lathe(g, [[0.3, 0], [0.5, 0.05], [0.86, 0.32], [0.98, 0.7], [0.92, 0.72]], "red"); K.disc(g, 0.92, 0xffb851, 0, 0.62, 0, true); for (const [x, z, c] of [[-0.3, 0.1, "green"], [0.25, -0.15, "orange"], [0.1, 0.42, "white"], [-0.1, -0.4, "green"], [0.55, 0.2, "white"], [-0.6, 0.2, "orange"]]) box(g, 0.2, 0.16, 0.2, c, x, 0.67, z, 0.05); }
  }; F[k]();
}
