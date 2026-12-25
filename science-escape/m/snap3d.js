// 학습지 그림을 입체로 찍는 방. 미션의 입체 부품(parts.js)을 흰 방에 놓고 투명 바탕 그림으로 찍어 돌려준다. 학습지(sheet.js)만 이 방을 연다.
import { THREE, studioEnv } from "../../number-escape/char3d.js?v=6";
import { materials, tex, rbox } from "../../number-escape/lab3d.js?v=6";
import { kit3d } from "./kit3d.js?v=32";
const SHARP = 1.6;   // 종이에 찍었을 때 240ppi 넘게(긴 변 440점 → 704점)
const PI = Math.PI, V = THREE.Vector3, cache = new Map(); let R = null, K = null, env = null, dead = false;
let bt = null; const blob = () => bt ||= (() => { const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d"), r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, "rgba(40,52,84,.42)"); r.addColorStop(0.55, "rgba(40,52,84,.2)"); r.addColorStop(1, "rgba(40,52,84,0)"); g.fillStyle = r; g.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
function open() {
  if (R || dead) return !dead;
  try { const cv = document.createElement("canvas"); R = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true }); } catch { dead = true; return false; }
  R.setPixelRatio(1); R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.08; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.setClearColor(0x000000, 0); env = studioEnv(R);
  const M = materials(), add = (p, g, m, x = 0, y = 0, z = 0, cast = true) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; p.add(o); return o; }, gloss = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.3, clearcoat: 0.9, clearcoatRoughness: 0.12, ...o });
  const gm = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.25, "rgba(255,226,150,.8)"); r.addColorStop(1, "rgba(255,160,40,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const glow = (p, x, y, z, s, o = 1) => { const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: gm, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending })); q.position.set(x, y, z); q.scale.setScalar(s); p.add(q); return q; };
  const wood = gloss(0xff9a3d), brass = gloss(0xffc62a, { roughness: 0.2 }), LM = { ...M, brass, wood: (a, b, c) => (a === 0.2 ? M.wood(a, b, c) : wood), steel: (c, o = {}) => (c === 0x39444c ? gloss(0xf6fafd) : c === 0xf0b43a ? brass : M.steel(c, { ...o, rust: 0 })) };
  K = kit3d({ THREE, add, gloss, glow, tex, rbox, M: LM }, 11); return true;
}
/** from = 카메라가 있는 쪽(방향만), pad = 둘레 여백(1 = 꼭 맞게), shadow = 바닥 그림자, turn = 물건을 세로축으로 돌리기(도), fov = 화각, wide = 긴 변의 점 수 */
function snap(key, build, { w = 1, h = 1, from = [0.42, 0.34, 1], pad = 1.1, shadow = true, turn = 0, fov = 20, wide = 440, lift = 0 } = {}) {
  if (cache.has(key)) return cache.get(key); if (!open()) return null;
  const S = new THREE.Scene(), g = new THREE.Group(); S.environment = env; S.environmentIntensity = 0.9; S.add(g);
  const sun = new THREE.DirectionalLight(0xfff4e0, 2.5); sun.position.set(-3, 9, 5); sun.castShadow = shadow; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 7; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; S.add(sun, sun.target, new THREE.HemisphereLight(0xffffff, 0xd8e2f0, 0.75));
  const out = build(K, g) || {}; g.rotation.y = turn * PI / 180; g.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(g), c = bb.getCenter(new V()), sz = bb.getSize(new V()), rad = Math.max(0.01, sz.length() / 2), W = Math.round(w >= h ? (wide * SHARP) : (wide * SHARP) * w / h), H = Math.round(h > w ? (wide * SHARP) : (wide * SHARP) * h / w), cam = new THREE.PerspectiveCamera(fov, W / H, 0.05, 400), dir = new V(...from).normalize();
  const P = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => new V(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z));
  { const k = rad * 1.5; Object.assign(sun.shadow.camera, { left: -k, right: k, top: k, bottom: -k, near: 0.1, far: rad * 30 }); sun.position.copy(c).add(new V(-0.38, 1, 0.55).normalize().multiplyScalar(rad * 9)); sun.target.position.copy(c); sun.shadow.camera.updateProjectionMatrix(); }
  // 바닥 그림자: 물건 바로 아래의 부드러운 둥근 그늘(종이에 찍어도 깨끗하다)
  if (shadow) { const a = Math.max(sz.x, sz.z * 0.8, sz.y * 0.34) * 0.62, b = Math.max(sz.z, sz.x * 0.5, sz.y * 0.3) * 0.62, f = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: blob(), transparent: true, depthWrite: false, toneMapped: false })); f.rotation.x = -PI / 2; f.scale.set(a, b, 1); f.position.set(c.x, bb.min.y + 0.001, c.z); f.renderOrder = -1; S.add(f); for (const [x, z] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) P.push(new V(c.x + x * a * 0.8, bb.min.y, c.z + z * b * 0.8)); }
  // 여덟 모서리가 모두 화면에 들어오는 가장 가까운 거리
  const fit = (d) => { cam.position.copy(c).addScaledVector(dir, d); cam.lookAt(c); cam.updateMatrixWorld(true); let m = 0; for (const p of P) { const q = p.clone().project(cam); m = Math.max(m, Math.abs(q.x), Math.abs(q.y)); } return m; };
  let lo = rad * 1.02, hi = rad * 40; for (let i = 0; i < 22; i++) { const d = (lo + hi) / 2; if (fit(d) * pad > 1) lo = d; else hi = d; } fit(hi);
  // 가운데 맞추기: 찍힌 범위의 한가운데가 그림 한가운데에 오게 카메라를 옆으로 민다
  { let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const p of P) { const q = p.clone().project(cam); x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); } const t = Math.tan(fov * PI / 360) * hi, right = new V().setFromMatrixColumn(cam.matrixWorld, 0), up = new V().setFromMatrixColumn(cam.matrixWorld, 1); cam.position.addScaledVector(right, (x0 + x1) / 2 * t * cam.aspect).addScaledVector(up, ((y0 + y1) / 2 + lift) * t); cam.updateMatrixWorld(true); }
  R.setSize(W, H, false); R.render(S, cam); let src; try { src = R.domElement.toDataURL("image/webp", 0.92); } catch { src = R.domElement.toDataURL(); }
  const at = (x, y, z) => { const q = g.localToWorld(new V(x, y, z)).project(cam); return [(q.x + 1) / 2, (1 - q.y) / 2]; }, marks = {}; for (const [k, p] of Object.entries(out.marks || {})) marks[k] = at(...p);
  S.traverse((o) => { if (o.material?.map !== bt) o.geometry?.dispose?.(); if (o.isInstancedMesh) o.dispose(); });
  const res = { src, w: W, h: H, at, marks, img: (x = 0, y = 0, iw = W, ih = H, e = "") => `<image href="${src}" x="${x}" y="${y}" width="${iw}" height="${ih}" preserveAspectRatio="xMidYMid meet" ${e}/>` }; cache.set(key, res); return res;
}
globalThis.__SNAP3D = snap;
export { snap };
