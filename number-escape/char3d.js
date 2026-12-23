// 연산방탈출 입체 캐릭터(원장 2026-12-23 「저걸 좀 3d 케릭터로 꾸며보자」 「제대로」).
// 책 표지의 열쇠구멍 친구(주인공)와 연산 기호 친구 다섯을 진짜 입체로 짓는다: 통통한 머리 · 둥근 몸 · 유리 눈 · 눈꺼풀 · 더듬이 · 손발 · 검은 자물쇠판.
// 쓰는 곳: 처음 화면과 미션 화면은 살아 움직이는 입체(mount), 작은 자리는 같은 모델로 미리 찍은 그림(assets/ch-*.webp, tools/render-characters.mjs).
import * as THREE from "../world-explorer/vendor/three.module.js";
export { THREE };

const S = 0.01;
const HEADS = {
  key: { c: 0x0a8ad8, d: "M131 262 C84 250 36 212 36 180 V150 Q36 92 94 92 H276 Q332 92 332 150 V180 C332 212 286 250 239 262 Z", depth: 116, bevel: 46, ants: [[130, 96], [239, 96]], eyes: [[102, 164], [264, 164]], arm: 150 },
  plus: { c: 0xf2442b, d: "M52 112 H316 Q340 112 340 136 V192 Q340 216 316 216 H52 Q28 216 28 192 V136 Q28 112 52 112 Z", d2: "M160 54 H208 Q232 54 232 78 V262 H136 V78 Q136 54 160 54 Z", solo: true, depth: 96, bevel: 36, ants: [[72, 116], [296, 116]], eyes: [[134, 164], [234, 164]], arm: 118 },
  minus: { c: 0x7a4fe0, d: "M54 108 H314 Q342 108 342 136 V194 Q342 222 314 222 H54 Q26 222 26 194 V136 Q26 108 54 108 Z", d2: "M136 180 H232 V262 H136 Z", solo: true, depth: 100, bevel: 38, ants: [[116, 112], [252, 112]], eyes: [[122, 166], [246, 166]], arm: 118 },
  times: { c: 0x0f9d58, d: "M58 76 Q74 58 92 72 L184 122 L276 72 Q294 58 310 76 L334 104 Q344 120 328 132 L268 170 L322 212 Q336 226 324 242 L304 262 Q290 272 274 260 L239 238 V262 H131 V238 L94 260 Q78 272 64 262 L44 242 Q32 226 46 212 L100 170 L40 132 Q24 120 34 104 Z", depth: 92, bevel: 30, ants: [[184, 118]], eyes: [[136, 168], [232, 168]], arm: 118 },
  divide: { c: 0xff8a00, d: "M56 114 H312 Q340 114 340 142 V192 Q340 220 312 220 H56 Q28 220 28 192 V142 Q28 114 56 114 Z", depth: 100, bevel: 38, balls: [[184, 62, 36], [184, 258, 37]], ants: [], eyes: [[126, 166], [242, 166]], arm: 130 },
  equal: { c: 0xe23d86, d: "M64 158 H304 Q332 158 332 186 V212 Q332 240 304 240 H64 Q36 240 36 212 V186 Q36 158 64 158 Z", d2: "M66 62 H302 Q328 62 328 88 V118 Q328 144 302 144 H66 Q40 144 40 118 V88 Q40 62 66 62 Z", depth: 100, bevel: 34, ants: [[110, 66], [258, 66]], eyes: [[122, 186], [246, 186]], arm: 118 }
};

function shapeOf(d) {
  const t = d.match(/[MLHVCQZ]|-?[\d.]+/g), s = new THREE.Shape(); let i = 0, x = 0, y = 0, c = "";
  const X = (v) => (v - 184) * S, Y = (v) => -(v - 170) * S, n = () => Number(t[i++]);
  while (i < t.length) {
    if (/[A-Z]/.test(t[i])) c = t[i++];
    if (c === "Z") { s.closePath(); continue; }
    if (c === "M") { x = n(); y = n(); s.moveTo(X(x), Y(y)); }
    else if (c === "L") { x = n(); y = n(); s.lineTo(X(x), Y(y)); }
    else if (c === "H") { x = n(); s.lineTo(X(x), Y(y)); }
    else if (c === "V") { y = n(); s.lineTo(X(x), Y(y)); }
    else if (c === "Q") { const a = n(), b = n(); x = n(); y = n(); s.quadraticCurveTo(X(a), Y(b), X(x), Y(y)); }
    else if (c === "C") { const a = n(), b = n(), e = n(), f = n(); x = n(); y = n(); s.bezierCurveTo(X(a), Y(b), X(e), Y(f), X(x), Y(y)); }
  }
  return s;
}
function puffy(d, depth, bevel) {
  const b = bevel * S, dp = depth * S;
  const g = new THREE.ExtrudeGeometry(shapeOf(d), { depth: dp - b * 2, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 14, curveSegments: 28 });
  g.translate(0, 0, -(dp - b * 2) / 2); return g;
}
const vinyl = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.34, clearcoat: 0.9, clearcoatRoughness: 0.16, envMapIntensity: 0.9 });

export function buildCharacter(kind, { color } = {}) {
  const h = HEADS[kind] || HEADS.key, root = new THREE.Group(), move = new THREE.Group(), head = new THREE.Group();
  const skin = vinyl(color ?? h.c), dark = new THREE.MeshPhysicalMaterial({ color: 0x0b0c0f, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12 });
  const white = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.04 });
  const gold = new THREE.MeshPhysicalMaterial({ color: 0xffc61a, roughness: 0.22, metalness: 0.75, clearcoat: 0.6 });
  const add = (parent, geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  const X = (v) => (v - 184) * S, Y = (v) => -(v - 170) * S;
  // 검은 자물쇠판(책 표지의 검은 원) — 가장자리가 둥근 두꺼운 원판
  const pts = []; const R = 1.78, T = 0.2; for (let a = -90; a <= 90; a += 7.5) pts.push(new THREE.Vector2(R - T + Math.cos(a * Math.PI / 180) * T, Math.sin(a * Math.PI / 180) * T));
  const disc = add(head, new THREE.LatheGeometry([new THREE.Vector2(0, -T), ...pts, new THREE.Vector2(0, T)], 96), dark, 0, Y(92), -0.62); disc.rotation.x = Math.PI / 2;
  // 머리
  add(head, puffy(h.d, h.depth, h.bevel), skin);
  if (h.d2) { add(head, puffy(h.d2, h.depth * (h.solo ? 0.94 : 1), h.bevel * 0.94), skin); if (!h.solo) { const n = add(head, new THREE.CylinderGeometry(0.24, 0.24, 0.5, 32), skin, 0, Y(151), 0); n.castShadow = false; } }
  (h.balls || []).forEach(([x, y, r]) => add(head, new THREE.SphereGeometry(r * S, 40, 32), skin, X(x), Y(y), 0.02));
  if (kind === "divide") add(head, new THREE.CylinderGeometry(0.11, 0.11, 0.5, 24), skin, 0, Y(104), 0);
  // 더듬이
  const ants = h.ants.map(([x, y]) => { const g = new THREE.Group(); g.position.set(X(x), Y(y), 0); add(g, new THREE.CylinderGeometry(0.062, 0.07, 0.5, 20), skin, 0, 0.2, 0); add(g, new THREE.SphereGeometry(0.21, 32, 24), skin, 0, 0.56, 0); head.add(g); return g; });
  // 눈: 흰 유리알 + 눈동자 + 반짝임 + 몸 색 눈꺼풀
  const zEye = h.depth * S / 2 - 0.08;
  const eyes = h.eyes.map(([x, y]) => {
    const g = new THREE.Group(); g.position.set(X(x), Y(y), zEye); g.rotation.y = X(x) * 0.12;
    const ball = new THREE.Group(); g.add(ball);
    add(ball, new THREE.SphereGeometry(0.42, 48, 36), white).scale.set(0.9, 1.04, 0.56);
    const look = new THREE.Group(); ball.add(look);
    const p = add(look, new THREE.SphereGeometry(0.255, 40, 28), dark, 0, 0, 0.155); p.scale.set(1, 1.06, 0.42); p.castShadow = false;
    const s1 = add(look, new THREE.SphereGeometry(0.075, 20, 16), new THREE.MeshBasicMaterial({ color: 0xffffff }), 0.095, 0.11, 0.245); s1.scale.z = 0.3; s1.castShadow = false;
    const s2 = add(look, new THREE.SphereGeometry(0.034, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }), -0.09, -0.1, 0.25); s2.scale.z = 0.3; s2.castShadow = false;
    const lid = add(g, new THREE.SphereGeometry(0.445, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), skin); lid.scale.set(0.92, 1.06, 0.62); lid.rotation.x = -1.25; lid.visible = false;
    const arc = (flip) => { const a = add(g, new THREE.TorusGeometry(0.27, 0.052, 16, 40, Math.PI * 0.86), dark, 0, flip ? 0.12 : -0.1, 0.12); a.rotation.z = Math.PI * 0.07 + (flip ? Math.PI : 0); a.visible = false; a.castShadow = false; return a; };
    head.add(g); return { g, ball, look, lid, up: arc(false), down: arc(true) };
  });
  move.add(head);
  // 몸: 아래로 퍼지는 열쇠구멍 자락
  const prof = [[0, 0.02], [0.5, 0], [0.8, 0.02], [0.9, 0.09], [0.93, 0.2], [0.86, 0.5], [0.6, 1.5], [0.54, 1.75], [0, 1.78]].map(([r, y]) => new THREE.Vector2(r, y));
  const curve = new THREE.SplineCurve(prof.slice(1, -1)).getPoints(60);
  const trunk = add(move, new THREE.LatheGeometry([prof[0], ...curve, prof.at(-1)], 72), skin, 0, Y(412), 0); trunk.scale.set(1, kind === "divide" ? 0.72 : 1, 0.74);
  // 손과 발
  const hands = [-1, 1].map((sd) => { const g = new THREE.Group(); g.position.set(sd * 0.62, Y(kind === "divide" ? 338 : 318), 0.08); const a = add(g, new THREE.CapsuleGeometry(0.085, 0.42, 8, 20), skin, sd * 0.2, -0.2, 0.04); a.rotation.z = sd * 0.75; add(g, new THREE.SphereGeometry(0.17, 32, 24), skin, sd * 0.42, -0.4, 0.1); move.add(g); return g; });
  const feet = [-1, 1].map((sd) => { const f = add(root, new THREE.SphereGeometry(0.33, 36, 24), dark, sd * 0.44, Y(420), 0.26); f.scale.set(0.95, 0.5, 1.2); return f; });
  // 주인공은 금빛 열쇠를 든다
  if (kind === "key") {
    const k = new THREE.Group(); const ring = add(k, new THREE.TorusGeometry(0.17, 0.055, 18, 40), gold, 0, 0.52, 0); ring.castShadow = true;
    add(k, new THREE.CylinderGeometry(0.05, 0.05, 0.62, 20), gold, 0, 0.06, 0); add(k, new THREE.BoxGeometry(0.17, 0.075, 0.075), gold, 0.09, -0.2, 0); add(k, new THREE.BoxGeometry(0.13, 0.075, 0.075), gold, 0.075, -0.06, 0);
    k.position.set(0.46, -0.3, 0.5); k.rotation.z = -0.35; k.scale.setScalar(1.15); hands[1].add(k); hands.key = k;
  }
  root.add(move);
  const api = {
    root, kind, mood: "", t: 0, act: null, blinkAt: 1.4,
    setMood(m) { this.mood = m || ""; eyes.forEach((e) => { const line = m === "happy" || m === "sleep"; e.ball.visible = !line; e.up.visible = m === "happy"; e.down.visible = m === "sleep"; e.look.position.set(0, m === "oops" ? -0.12 : 0, 0); }); pose(this, 0); },
    play(name) { this.act = { name, at: this.t }; },
    look(x, y) { if (this.mood === "") eyes.forEach((e) => { e.look.position.x += (x * 0.1 - e.look.position.x) * 0.12; e.look.position.y += (y * 0.12 - e.look.position.y) * 0.12; }); },
    update(dt) { this.t += dt; pose(this, this.t); }
  };
  function pose(c, t) {
    const calm = Math.sin(t * 2.1);
    move.position.y = 0.02 + calm * 0.018; move.scale.set(1 - calm * 0.006, 1 + calm * 0.01, 1); move.rotation.set(0, 0, 0); root.position.y = 0;
    head.rotation.set(0, Math.sin(t * 0.7) * 0.07, c.mood === "oops" ? 0.09 : Math.sin(t * 0.9) * 0.02);
    ants.forEach((a, i) => { a.rotation.z = Math.sin(t * 2.6 + i * 1.3) * 0.1 + (c.mood === "oops" ? (i ? -0.45 : 0.45) : 0); a.rotation.x = Math.sin(t * 2.1 + i) * 0.06; });
    hands[0].rotation.z = Math.sin(t * 2.1) * 0.06; hands[1].rotation.z = -Math.sin(t * 2.1) * 0.06;
    if (c.talking) { head.rotation.x = Math.sin(t * 13) * 0.045; head.rotation.z += Math.sin(t * 5) * 0.03; ants.forEach((a, i) => { a.rotation.x += Math.sin(t * 15 + i) * 0.16; }); hands[0].rotation.z -= 0.35 + Math.sin(t * 6) * 0.3; } else head.rotation.x = 0;
    if (c.mood === "happy") { hands[0].rotation.z = -1.5 + Math.sin(t * 6) * 0.12; hands[1].rotation.z = 1.5 - Math.sin(t * 6) * 0.12; }
    const hold = () => { if (hands.key) hands.key.rotation.z = -0.35 - hands[1].rotation.z * 0.92; }; hold();
    let lid = 0; if (c.mood === "" && t > c.blinkAt) { const k = (t - c.blinkAt) / 0.2; if (k > 1) c.blinkAt = t + 2.2 + ((t * 7.3) % 2.4); else lid = Math.sin(k * Math.PI); }
    eyes.forEach((e) => { e.lid.visible = lid > 0.02; e.lid.rotation.x = -1.25 + lid * 1.9; });
    if (!c.act) return;
    const k = (t - c.act.at) / (c.act.name === "jump" ? 0.75 : c.act.name === "shake" ? 0.5 : 1.1); if (k >= 1) { c.act = null; return; }
    if (c.act.name === "jump") { const up = k < 0.18 ? 0 : Math.sin((k - 0.18) / 0.82 * Math.PI), sq = k < 0.18 ? Math.sin(k / 0.18 * Math.PI) * 0.12 : 0; root.position.y = up * 0.85; move.scale.set(1 + sq, 1 - sq + up * 0.05, 1); ants.forEach((a, i) => { a.rotation.z += (i ? -1 : 1) * up * 0.35; }); hands[0].rotation.z = -up * 1.7; hands[1].rotation.z = up * 1.7; hold(); }
    if (c.act.name === "shake") head.rotation.y = Math.sin(k * Math.PI * 4) * 0.28 * (1 - k);
    if (c.act.name === "wave") hands[0].rotation.z = -1.7 * Math.sin(k * Math.PI) + Math.sin(k * 26) * 0.22 * Math.sin(k * Math.PI);
  }
  api.setMood(""); return api;
}

/** 반사: 코드로 만든 작은 사진 스튜디오(천장 · 소프트박스). 외부 파일 없음 */
export function studioEnv(renderer) {
  const room = new THREE.Scene(); room.add(new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({ color: 0x7e8794, side: THREE.BackSide })));
  const lamp = (w, h, x, y, z, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(i, i, i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m); };
  lamp(9, 5, 0, 9, 4, 7); lamp(4, 8, -9, 3, 4, 5); lamp(3, 7, 9, 2, 3, 3); lamp(8, 2.4, 0, -9, 4, 0.8); lamp(1.2, 9, -4, 3, 9, 5); lamp(9, 1, 2, 5, 9, 4);
  const pm = new THREE.PMREMGenerator(renderer); const tex = pm.fromScene(room, 0.03).texture; pm.dispose(); return tex;
}

export function createStage(canvas, { shadow = true, dpr = Math.min(2, globalThis.devicePixelRatio || 1) } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: Boolean(globalThis.__KEEP_BUFFER) });
  renderer.setPixelRatio(dpr); renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.08; renderer.shadowMap.enabled = shadow; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, 0.1, 60);
  scene.environment = studioEnv(renderer);
  const key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(-3.4, 6.2, 6.4); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6; key.shadow.bias = -0.0008; key.shadow.normalBias = 0.03; Object.assign(key.shadow.camera, { left: -3.4, right: 3.4, top: 3.6, bottom: -3.6, near: 1, far: 20 }); scene.add(key);
  const rim = new THREE.DirectionalLight(0xbfe4ff, 0.8); rim.position.set(4, 3, -4); scene.add(rim);
  // 발밑 그늘: 끝이 부드럽게 사라지는 둥근 그늘(칸 가장자리에서 잘리지 않는다)
  if (shadow) { const g2 = document.createElement("canvas"); g2.width = g2.height = 256; const x = g2.getContext("2d"), gr = x.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, "rgba(8,12,22,.55)"); gr.addColorStop(0.45, "rgba(8,12,22,.24)"); gr.addColorStop(1, "rgba(8,12,22,0)"); x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(3.9, 1.9), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(g2), transparent: true, depthWrite: false })); f.rotation.x = -Math.PI / 2; f.position.set(0.1, -2.66, 0.15); scene.add(f); }
  const frame = (w, h) => { renderer.setSize(w, h, false); cam.aspect = w / h; const need = Math.max(5.7, 4.3 / cam.aspect); const dist = need / 2 / Math.tan(cam.fov * Math.PI / 360) + 0.6; cam.position.set(0, 0.7, dist); cam.lookAt(0, -0.02, 0); cam.updateProjectionMatrix(); };
  return { renderer, scene, cam, frame, render: () => renderer.render(scene, cam), dispose() { renderer.dispose(); } };
}

/** 살아 움직이는 캐릭터 하나를 칸에 붙인다. 안 되는 기기에서는 null(그림이 그대로 보인다) */
export function mount(holder, kind, { mood = "", color } = {}) {
  const canvas = document.createElement("canvas"); canvas.setAttribute("aria-hidden", "true"); let stage;
  try { stage = createStage(canvas); } catch { return null; }
  const c = buildCharacter(kind, { color }); c.setMood(mood); stage.scene.add(c.root);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let px = 0, py = 0, last = 0, raf = 0, dead = false, seen = true;
  const size = () => { const r = holder.getBoundingClientRect(); if (r.width && r.height) { stage.frame(Math.round(r.width), Math.round(r.height)); stage.render(); } };
  const onMove = (e) => { const r = canvas.getBoundingClientRect(); px = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / 260)); py = Math.max(-1, Math.min(1, -(e.clientY - r.top - r.height * 0.4) / 260)); };
  const tick = (now) => { if (dead) return; raf = requestAnimationFrame(tick); if (!seen || document.hidden) { last = now; return; } const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; c.update(dt); c.look(px, py); c.root.rotation.y += (px * 0.32 - c.root.rotation.y) * 0.07; stage.render(); };
  holder.append(canvas); const ro = new ResizeObserver(size); ro.observe(holder); const io = new IntersectionObserver((en) => { seen = en[0].isIntersecting; }); io.observe(holder);
  size(); holder.classList.add("is-live"); addEventListener("pointermove", onMove, { passive: true });
  if (!calm) raf = requestAnimationFrame(tick);
  return { setMood(m) { c.setMood(m); if (calm) stage.render(); }, play(n) { if (!calm) c.play(n); }, destroy() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener("pointermove", onMove); stage.dispose(); canvas.remove(); holder.classList.remove("is-live"); } };
}
