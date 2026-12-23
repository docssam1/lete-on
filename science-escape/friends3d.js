// 과학 친구 셋(원장 2026-12-23 「연산 캐릭터 말고 조금 다른 캐릭터가 있어야지? 메인 캐릭터들은 두고」).
// 번쩍이 = 에너지 방(햇살 조각) · 보글이 = 물질 방(플라스크) · 새싹이 = 지구와 생명 방(지구 + 새싹). 주인공 열쇠구멍 친구는 ../number-escape/char3d.js 그대로, 색만 주황.
import { THREE } from "../number-escape/char3d.js?v=4";
const PI = Math.PI, V2 = (a) => a.map(([x, y]) => new THREE.Vector2(x, y));
export const HERO = 0xf06a12;
export const FRIENDS = { sunny: { name: "번쩍이", room: "에너지" }, bubble: { name: "보글이", room: "물질" }, sprout: { name: "새싹이", room: "지구와 생명" } };
const vinyl = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.32, clearcoat: 0.95, clearcoatRoughness: 0.14, ...o });

export function buildFriend(kind) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const add = (p, g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
  const dark = new THREE.MeshPhysicalMaterial({ color: 0x0b0c0f, roughness: 0.3, clearcoat: 1 }), white = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.12, clearcoat: 1 }), shine = new THREE.MeshBasicMaterial({ color: 0xffffff }), cheek = new THREE.MeshPhysicalMaterial({ color: 0xff7d6b, roughness: 0.6, transparent: true, opacity: 0.75 });
  let skin, spin = null, extra = () => {}, faceZ = 0.96, faceY = 0.05;
  if (kind === "sunny") {
    skin = vinyl(0xffb300, { emissive: 0xff8a00, emissiveIntensity: 0.28 }); add(body, new THREE.SphereGeometry(1, 56, 44), skin);
    spin = new THREE.Group(); body.add(spin); const ray = new THREE.LatheGeometry(V2([[0, 0.56], [0.07, 0.53], [0.13, 0.42], [0.21, 0.16], [0.26, 0], [0, -0.05]]).reverse(), 28), tip = vinyl(0xff7a00, { emissive: 0xff5a00, emissiveIntensity: 0.3 });
    for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, g = new THREE.Group(); g.rotation.z = a; add(g, ray, i % 2 ? tip : skin, 0, 0.98, -0.12).scale.setScalar(i % 2 ? 0.8 : 1.05); spin.add(g); }
    extra = (t) => { spin.rotation.z = Math.sin(t * 0.8) * 0.16; spin.children.forEach((g, i) => { g.children[0].scale.y = (i % 2 ? 0.8 : 1.05) * (1 + Math.sin(t * 5 + i * 1.7) * 0.09); }); };
  } else if (kind === "bubble") {
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xdff6ff, roughness: 0.03, transparent: true, opacity: 0.32, clearcoat: 1, envMapIntensity: 1.6, side: THREE.DoubleSide, depthWrite: false }); skin = vinyl(0xe0379a, { emissive: 0xb01878, emissiveIntensity: 0.18 });
    const out = V2([[0, -1], [0.72, -0.98], [1.0, -0.78], [1.03, -0.5], [0.9, -0.1], [0.46, 0.62], [0.34, 0.8], [0.34, 1.28], [0.44, 1.36]]), inn = V2([[0, -0.93], [0.68, -0.91], [0.92, -0.74], [0.95, -0.5], [0.83, -0.1], [0.55, 0.36], [0, 0.38]]);
    const curve = (p) => new THREE.LatheGeometry([p[0], ...new THREE.SplineCurve(p.slice(1)).getPoints(60)], 60); add(body, new THREE.LatheGeometry([inn[0], ...new THREE.SplineCurve(inn.slice(1, -1)).getPoints(40), inn.at(-1)], 60), skin); const gl = add(body, curve(out), glass); gl.castShadow = false; gl.renderOrder = 3;
    add(body, new THREE.TorusGeometry(0.41, 0.07, 18, 48), vinyl(0xeafaff), 0, 1.36, 0).rotation.x = PI / 2;
    const bm = new THREE.MeshPhysicalMaterial({ color: 0xffc4ea, roughness: 0.05, transparent: true, opacity: 0.8, clearcoat: 1 }), bs = Array.from({ length: 7 }, (_, i) => add(body, new THREE.SphereGeometry(0.07 + (i % 3) * 0.035, 20, 16), bm)); extra = (t) => bs.forEach((b, i) => { const k = (t * 0.35 + i / 7) % 1; b.position.set(Math.sin(i * 2.4 + t) * 0.2 * (1.2 - k * 0.6), 0.36 + k * 1.5, 0.1 * Math.cos(i * 3)); b.scale.setScalar(k > 0.85 ? (1 - k) / 0.15 : Math.min(1, k * 6)); });
    faceZ = 0.93; faceY = -0.32;
  } else {
    skin = vinyl(0x1f8fe0); add(body, new THREE.SphereGeometry(1, 56, 44), skin); const land = vinyl(0x2fae4a);
    for (const [x, y, z, a, b, c] of [[-0.62, 0.52, 0.52, 0.42, 0.3, 0.3], [0.78, -0.1, 0.44, 0.26, 0.44, 0.3], [-0.72, -0.42, 0.42, 0.28, 0.3, 0.3], [0.3, 0.84, 0.3, 0.4, 0.22, 0.34], [0.1, -0.84, 0.36, 0.46, 0.2, 0.36], [0, 0.3, -0.86, 0.6, 0.5, 0.2]]) add(body, new THREE.SphereGeometry(1, 32, 24), land, x, y, z).scale.set(a, b, c);
    const stem = new THREE.Group(); stem.position.y = 0.94; body.add(stem); add(stem, new THREE.CylinderGeometry(0.06, 0.08, 0.5, 18), land, 0, 0.22, 0); const lf = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.y = 0.45; const l = add(g, new THREE.SphereGeometry(0.34, 32, 24), vinyl(0x5fd23c), s * 0.32, 0.1, 0); l.scale.set(1, 0.24, 0.62); l.rotation.z = s * 0.42; stem.add(g); return g; });
    extra = (t) => { stem.rotation.z = Math.sin(t * 2.2) * 0.1; lf.forEach((g, i) => { g.rotation.z = Math.sin(t * 3 + i * 2) * 0.12; }); };
  }
  // 얼굴
  const eyes = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.36, faceY + 0.1, faceZ - 0.09); g.rotation.y = s * 0.3; const ball = new THREE.Group(); g.add(ball); add(ball, new THREE.SphereGeometry(0.27, 36, 28), white).scale.set(0.9, 1.08, 0.5); const look = new THREE.Group(); ball.add(look); add(look, new THREE.SphereGeometry(0.165, 30, 22), dark, 0, 0, 0.09).scale.z = 0.42; add(look, new THREE.SphereGeometry(0.05, 14, 12), shine, 0.06, 0.07, 0.15).scale.z = 0.3; const arc = add(g, new THREE.TorusGeometry(0.17, 0.042, 14, 32, PI * 0.86), dark, 0, -0.04, 0.08); arc.rotation.z = PI * 0.07; arc.visible = false; body.add(g); return { g, ball, look, arc }; });
  const mouth = add(body, new THREE.TorusGeometry(0.15, 0.036, 14, 32, PI * 0.8), dark, 0, faceY - 0.2, faceZ + 0.01); mouth.rotation.z = PI * 1.1; const open = add(body, new THREE.SphereGeometry(0.13, 24, 18), dark, 0, faceY - 0.26, faceZ - 0.01); open.scale.z = 0.35; open.visible = false;
  [-1, 1].forEach((s) => { const c = add(body, new THREE.SphereGeometry(0.13, 24, 18), cheek, s * 0.64, faceY - 0.14, faceZ - 0.25); c.scale.set(1, 0.7, 0.3); c.rotation.y = s * 0.7; c.castShadow = false; });
  const limb = kind === "bubble" ? vinyl(0xf7a8d6) : skin, hands = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.9, -0.24, 0.12); const a = add(g, new THREE.CapsuleGeometry(0.08, 0.3, 8, 18), limb, s * 0.16, -0.14, 0); a.rotation.z = s * 0.85; add(g, new THREE.SphereGeometry(0.15, 26, 20), limb, s * 0.34, -0.26, 0.05); body.add(g); return g; });
  const feet = [-1, 1].map((s) => { const f = add(root, new THREE.SphereGeometry(0.25, 30, 22), dark, s * 0.38, -1.12, 0.12); f.scale.set(0.95, 0.5, 1.2); return f; });
  return {
    root, kind, t: Math.random() * 9, mood: "", act: null, talking: false, feet,
    setMood(m) { this.mood = m || ""; eyes.forEach((e) => { e.ball.visible = m !== "happy"; e.arc.visible = m === "happy"; }); this.update(0); }, play(n) { this.act = { n, at: this.t }; },
    update(dt) {
      this.t += dt; const t = this.t, b = Math.sin(t * 2.4); extra(t); body.position.y = b * 0.025; body.scale.set(1 - b * 0.012, 1 + b * 0.016, 1 - b * 0.012); body.rotation.set(0, Math.sin(t * 0.8) * 0.1, this.mood === "oops" ? 0.1 : Math.sin(t) * 0.025); root.position.y = this.y0 || 0;
      const talk = this.talking ? Math.abs(Math.sin(t * 13)) : 0; open.visible = talk > 0.25 || this.mood === "happy"; open.scale.y = this.mood === "happy" ? 1 : 0.4 + talk * 0.7; mouth.visible = !open.visible;
      const bl = t % 3.4 < 0.14; eyes.forEach((e) => { e.ball.scale.y = bl ? 0.12 : 1; e.look.position.y = this.mood === "oops" ? -0.06 : 0; }); hands[0].rotation.z = this.mood === "happy" ? -1.5 + b * 0.15 : b * 0.08 - talk * 0.3; hands[1].rotation.z = this.mood === "happy" ? 1.5 - b * 0.15 : -b * 0.08;
      if (this.act) { const k = (t - this.act.at) / 0.8; if (k >= 1) this.act = null; else if (this.act.n === "jump") { root.position.y += Math.sin(k * PI) * 0.8; body.rotation.y += k * PI * 2; } else body.rotation.y += Math.sin(k * PI * 4) * 0.3 * (1 - k); }
    }
  };
}
