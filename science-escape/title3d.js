// 첫 화면과 광고 끝 장면에 함께 쓰는 무대: 서 있는 책(실제 표지) + 열쇠구멍 친구 + 과학 친구 셋. 외부 모델 없이 코드로.
import { THREE, buildCharacter, studioEnv } from "../number-escape/char3d.js?v=6";
import { rbox } from "../number-escape/lab3d.js?v=6";
import { buildFriend, HERO } from "./friends3d.js?v=34";
const PI = Math.PI;
export const BOOK = { w: 3, h: 3.87, d: 0.46 };
const load = (u) => new THREE.TextureLoader().loadAsync(u).then((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; });
/** 닫힌 책: 표지 그림이 앞에 붙는다. 바닥에 세운 모양(아래가 y 0) */
export function buildBook(cover) {
  const g = new THREE.Group(), { w, h, d } = BOOK, c = 0.05, add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const skin = new THREE.MeshPhysicalMaterial({ color: 0xffe100, roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.2 }), paper = new THREE.MeshStandardMaterial({ color: 0xfbf7ec, roughness: 0.9 });
  add(rbox(w, h, c, 0.02), skin, 0, h / 2, d / 2 - c / 2); add(rbox(w, h, c, 0.02), skin, 0, h / 2, -d / 2 + c / 2); add(rbox(c, h, d, 0.02), skin, -w / 2 + c / 2, h / 2, 0); add(new THREE.BoxGeometry(w - 0.12, h - 0.12, d - 0.1), paper, -0.02, h / 2, 0);
  for (let i = 0; i < 9; i++) add(new THREE.BoxGeometry(0.004, h - 0.13, 0.008), new THREE.MeshBasicMaterial({ color: 0xd9d0bb }), w / 2 - 0.079, h / 2, (i - 4) * 0.038).castShadow = false;
  const f = add(new THREE.PlaneGeometry(w, h), new THREE.MeshPhysicalMaterial({ map: cover, color: 0xeae7de, roughness: 0.62, envMapIntensity: 0.45, clearcoat: 0.22, clearcoatRoughness: 0.3 }), 0, h / 2, d / 2 + 0.004); f.castShadow = false; return g;
}
/** 네 친구. 저마다 발이 y 0 에 닿고 키가 size 가 되게 맞춘 무리 */
export function buildCast() {
  const one = (c, size) => { const p = new THREE.Group(), q = new THREE.Group(); p.add(q); q.add(c.root); c.update(0.01); const b = new THREE.Box3().setFromObject(c.root), k = size / (b.max.y - b.min.y); q.scale.setScalar(k); q.position.y = -b.min.y * k; return { p, c, x: 0, act: (n) => c.play(n) }; };
  return { key: one(buildCharacter("key", { color: HERO }), 2.35), sunny: one(buildFriend("sunny"), 1.35), bubble: one(buildFriend("bubble"), 1.5), sprout: one(buildFriend("sprout"), 1.45) };
}
export function lights(scene, renderer) {
  scene.environment = studioEnv(renderer); scene.environmentIntensity = 0.6;
  const sun = new THREE.DirectionalLight(0xfff4e0, 2.3); sun.position.set(-4, 9, 8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 30 }); sun.shadow.radius = 5; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03; scene.add(sun, sun.target, new THREE.HemisphereLight(0xffffff, 0xffe9a0, 0.9));
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ color: 0x8a4a00, opacity: 0.3 })); floor.rotation.x = -PI / 2; floor.receiveShadow = true; scene.add(floor); return { sun, floor };
}
/** 책 뒤에 서는 둥근 파란 판: 노란 바탕에서 책과 친구들이 또렷해진다 */
export function buildDisc(r = 3.05) {
  const c = document.createElement("canvas"); c.width = c.height = 1024; const g = c.getContext("2d"), k = g.createRadialGradient(470, 400, 60, 512, 512, 512); k.addColorStop(0, "#8fe0ff"); k.addColorStop(0.75, "#3bb4f2"); k.addColorStop(1, "#1f9be0"); g.fillStyle = "#fff"; g.beginPath(); g.arc(512, 512, 510, 0, 7); g.fill(); g.save(); g.beginPath(); g.arc(512, 512, 484, 0, 7); g.clip(); g.fillStyle = k; g.fillRect(0, 0, 1024, 1024); g.fillStyle = "rgba(255,255,255,.13)"; g.translate(512, 512); for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 520, i * PI / 9, i * PI / 9 + PI / 18); g.fill(); } g.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const o = new THREE.Mesh(new THREE.CircleGeometry(r, 96), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); o.renderOrder = -1; return o;
}
/** 화면에서 l · r · top · b 만큼 비운 칸 한가운데에 책과 친구들이 꼭 차게 카메라를 놓는다 */
export function frame(cam, W, H, l, r, top, b) {
  const aw = Math.max(80, W - l - r), ah = Math.max(80, H - top - b);
  cam.clearViewOffset(); cam.aspect = W / H; const need = Math.max(6.4 / ah * H, 6.7 / aw * H), d = need / 2 / Math.tan(cam.fov * PI / 360); cam.position.set(0.2, 2.6 + d * 0.13, d); cam.lookAt(0.35, 2.75, 0); cam.setViewOffset(W, H, W / 2 - (l + aw / 2), H / 2 - (top + ah / 2), W, H); cam.updateProjectionMatrix();
}
export function createTitle({ onTap = () => {} } = {}) {
  const canvas = document.createElement("canvas"); canvas.setAttribute("aria-hidden", "true"); const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); renderer.setPixelRatio(Math.min(2, globalThis.devicePixelRatio || 1)); renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.05; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, 0.5, 90), cast = buildCast(), all = Object.values(cast); lights(scene, renderer); all.forEach((o) => scene.add(o.p));
  const put = (o, x, y, z, r = 0) => { o.p.position.set(x, y, z); o.p.rotation.y = r; o.y = y; }; put(cast.key, -1.72, 0, 1.6, 0.2); put(cast.sunny, 1.05, BOOK.h - 0.02, -0.12, -0.25); put(cast.bubble, 1.35, 0, 1.75, -0.2); put(cast.sprout, 2.75, 0, 0.7, -0.35);
  const disc = buildDisc(); disc.position.set(0.4, 2.62, -1.5); scene.add(disc);
  let book = null, holder = null, W = 0, H = 0, raf = 0, last = 0, t = 0, dead = false; const start = load("./ad/p001.webp?v=34").then((m) => { if (dead) return; book = buildBook(m); book.position.set(0.25, 0, -0.1); book.rotation.set(-0.05, -0.2, 0); scene.add(book); W = 0; size(); });
  /** 글과 단추가 차지하는 자리를 뺀 칸(area) 한가운데에 무대를 꼭 맞춘다 */
  function size() { if (!holder) return; const w = holder.clientWidth, h = holder.clientHeight; if (!w || !h || (w === W && h === H)) return; W = w; H = h; renderer.setSize(W, H, false); const s = getComputedStyle(holder), n = (k) => (parseFloat(s.getPropertyValue(k)) || 0), l = n("--l") * W / 100, r = n("--r") * W / 100, top = n("--t") * H / 100, b = n("--b") * H / 100;
    frame(cam, W, H, l, r, top, b); renderer.render(scene, cam); }
  function tick(ms) { if (dead) return; raf = requestAnimationFrame(tick); if (document.hidden || !holder?.isConnected) { last = ms; return; } const dt = Math.min(0.05, (ms - last) / 1000 || 0); last = ms; t += dt; for (const o of all) o.c.update(dt); if (!calm && t > 1 && Math.floor(t / 2.6) !== Math.floor((t - dt) / 2.6)) all[Math.floor(t / 2.6) % 4].act("jump"); renderer.render(scene, cam); }
  const ray = new THREE.Raycaster(), hit = (e) => { const r = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam); return all.find((o) => ray.intersectObject(o.p, true).length) || null; }; canvas.addEventListener("pointerdown", (e) => { const o = hit(e); if (o) { o.c.setMood("happy"); o.act("jump"); setTimeout(() => o.c.setMood(""), 1400); onTap(o.c.kind); } });
  const ro = new ResizeObserver(size); raf = requestAnimationFrame(tick);
  return { canvas, ready: start, attach(el) { holder = el; el.append(canvas); ro.observe(el); size(); }, hop() { all.forEach((o) => { o.c.setMood("happy"); o.act("jump"); }); }, destroy() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); scene.traverse((o) => o.geometry?.dispose()); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); } };
}
