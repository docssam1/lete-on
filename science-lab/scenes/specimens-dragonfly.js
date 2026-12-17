// 자연관찰 연습 표본 — 「연못의 잠자리 — 물속 유충과 물가의 허물·어른벌레」(대회 날 현장 관찰).
// 기출 꼴: 잠자리와 잠자리 유충을 관찰하고 가설을 세운다(제23회 중등 — 과제 꼴만 참고, 초등 눈높이로).
// 장소 A = 연못 가장자리 물속(수초 사이) — 뜰채로 떠서 흰 쟁반에 쏟아 본다 / 장소 B = 물가 갈대 줄기(물 위 1 m까지).
// 표본 4종: ① 잠자리 유충(넓적한 배, 꼬리 끝에 짧은 가시) ② 실잠자리 유충(가는 몸, 꼬리 끝에 잎 같은 아가미 3장)
//   ③ 잠자리 허물(①과 같은 모양, 등이 갈라지고 속이 비었다, 갈대 줄기를 꽉 잡고 있다) ④ 잠자리(날개 4장, 큰 겹눈, 배 10마디).
// 가설 꼴: 「③은 ①이 물 밖 갈대로 기어 올라와 등을 가르고 ④가 빠져나간 껍질일 것이다」 — 근거는 모양·다리 수·날개싹·배 마디·찾은 자리.
// 사실: 잠자리 유충은 아랫입술(접혀 있다가 앞으로 뻗는 턱)로 먹이를 잡고, 잠자리 유충은 배 끝으로 물을 들이고 내뿜어 숨 쉬고 앞으로 나가며,
//   실잠자리 유충은 꼬리 끝 아가미 3장을 흔들어 헤엄친다. 번데기 없이 허물을 벗고 어른이 된다(안갖춘탈바꿈).
// 모형은 코드로 만든 것이다(특정 종을 그대로 본뜨지 않음). 이름은 「이름 확인」 전엔 번호로만. 장소 값(온도·마릿수)은 모형 값이다.
import { THREE, mat, glossMat, label, clamp01, ease } from './_kit.js';
import { chitinTex, soilTex, rng, hex } from './_organic.js';
import { ruler } from './specimens-insects.js';

const DISH_R = 2.1, DISH_H = 0.12, TOP = DISH_H;
// count = 장소 A는 뜰채로 세 번 떠서, 장소 B는 갈대 20줄기에서 찾은 수 [①, ②, ③, ④] — 예시 보고서 표가 이 값과 같은지 테스트가 본다
export const PLACES = {
  A: { id: 'A', name: '장소 A', where: '연못 가장자리 물속(수초 사이)', how: '뜰채로 세 번 떠서', temp: 21, tempWhat: '물속 10 cm', count: [6, 4, 0, 0] },
  B: { id: 'B', name: '장소 B', where: '물가 갈대 줄기(물 위 1 m까지)', how: '갈대 20줄기에서', temp: 27, tempWhat: '갈대 사이 공기(그늘)', count: [0, 0, 5, 2] },
};
export const PLACE_LIST = [PLACES.A, PLACES.B];

const V3 = (x, y, z) => new THREE.Vector3(x, y, z), UP = V3(0, 1, 0), _d = V3(0, 0, 0);
function rod(color, r0, r1, m) { const g = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, 1, 7), m || glossMat(color, { roughness: 0.5 })); g.castShadow = true; return g; }
function orient(m, a, b) { _d.subVectors(b, a); const len = _d.length() || 0.001; m.position.copy(a).addScaledVector(_d, 0.5); m.scale.set(1, len, 1); m.quaternion.setFromUnitVectors(UP, _d.normalize()); }
// 다리 하나: 붙은 자리 at에 축을 두고 무릎 k → 발 f(축 기준 좌표)
function leg(parent, color, r, at, k, f, m) { const p = new THREE.Group(); p.position.copy(at); parent.add(p); const u = rod(color, r, r * 0.8, m), l = rod(color, r * 0.8, r * 0.45, m); orient(u, V3(0, 0, 0), k); orient(l, k, f); p.add(u, l); return p; }
const ell = (rx, ry, rz, material) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), material); m.scale.set(rx, ry, rz); m.castShadow = true; return m; };
const skin = (key, base, spot, density, rings = 2) => new THREE.MeshPhysicalMaterial({ map: chitinTex(key, { base: hex(base), spot: hex(spot), light: hex(base), density, rings }), roughness: 0.5, clearcoat: 0.45, clearcoatRoughness: 0.4 });
const keep = (m) => { m.userData.c0 = m.color.getHex(); return m; };
const eyeMat = () => new THREE.MeshPhysicalMaterial({ color: 0x2a3a2a, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1 });

// 유충의 몸(①과 ③이 같이 쓴다): 넓은 머리 + 양옆 겹눈 + 짧은 더듬이 · 가슴 + 다리 3쌍 · 등 위 날개싹 2쌍 · 배 10마디 · 꼬리 끝 짧은 가시 5개.
// 머리는 +x. 돌려주는 것: { g, body, mask(아랫입술 축), segMats, legs, topY, back(등 가슴 판 둘 — 허물은 이것을 벌린다) }
function larvaBody(m, eyeM, { shell = false } = {}) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body); const y = 0.2, segMats = [], legs = [];
  const head = ell(0.24, 0.13, 0.3, m.head); head.position.set(1.08, y, 0); body.add(head);
  for (const s of [-1, 1]) {
    const e = ell(0.13, 0.12, 0.12, eyeM); e.position.set(1.12, y + 0.05, 0.27 * s); body.add(e);
    const a = rod(0, 0.018, 0.01, m.leg); orient(a, V3(1.28, y + 0.06, 0.08 * s), V3(1.5, y + 0.12, 0.18 * s)); body.add(a);
  }
  // 아랫입술(가면): 머리 아래에 접혀 붙은 넓적한 판 — 축을 뒤쪽 턱밑에 두고 앞으로 펴진다
  const mask = new THREE.Group(); mask.position.set(0.88, y - 0.11, 0); body.add(mask);
  const plate = ell(0.26, 0.035, 0.17, m.head); plate.position.set(0.24, 0, 0); mask.add(plate);
  for (const s of [-1, 1]) { const hook = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.016, 6, 12, Math.PI * 0.9), m.leg); hook.rotation.set(Math.PI / 2, 0, s > 0 ? Math.PI * 0.55 : -Math.PI * 0.45); hook.position.set(0.5, 0, 0.1 * s); mask.add(hook); }
  const thorax = ell(0.3, 0.17, 0.26, m.body); thorax.position.set(0.68, y, 0); body.add(thorax);
  // 등 가슴 판 두 쪽(허물은 여기가 갈라진다)
  const back = [-1, 1].map((s) => { const b = ell(0.27, 0.06, 0.12, m.body); b.position.set(0.68, y + 0.14, 0.11 * s); body.add(b); return b; });
  // 다리 3쌍 — 앞다리는 앞으로, 뒷다리는 뒤로
  [[0.82, 0.32], [0.68, 0.06], [0.54, -0.24]].forEach(([x, dx]) => { for (const s of [-1, 1]) legs.push(leg(body, 0, 0.028, V3(x, y - 0.08, 0.17 * s), V3(dx * 0.6, 0.12, 0.32 * s), V3(dx, -0.17, 0.5 * s), m.leg)); });
  // 날개싹 2쌍 — 등 위에 나란히 뒤로 누움(앞날개싹이 위)
  const pads = [];
  for (const [k, len, yy] of [[0, 0.62, 0.17], [1, 0.56, 0.155]]) for (const s of [-1, 1]) { const p = ell(len / 2, 0.025, 0.075, m.pad); p.position.set(0.42 - len / 2 + 0.06 - k * 0.05, y + yy, 0.09 * s); p.rotation.y = -0.12 * s; body.add(p); pads.push(p); }
  // 배 10마디 — 넓적하고 뒤로 갈수록 좁아진다
  for (let i = 0; i < 10; i++) {
    const x = 0.32 - i * 0.15, hw = 0.33 * (0.55 + 0.45 * Math.sin(Math.PI * (i + 2) / 12)), sm = keep(shell ? m.body.clone() : skin('lv-' + i + (shell ? 's' : ''), 0x6a6440, 0x3e3a22, 0.35));
    const sg = ell(0.085, 0.14 - i * 0.006, hw, sm); sg.position.set(x, y - 0.01, 0); body.add(sg); segMats.push(sm);
  }
  // 꼬리 끝 짧은 가시 5개(항문 피라미드)
  for (const [dz, dy] of [[0, 0.04], [0.05, 0], [-0.05, 0], [0.03, -0.04], [-0.03, -0.04]]) { const sp = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.16, 6), m.leg); sp.rotation.z = Math.PI / 2; sp.position.set(-1.25, y + dy, dz); body.add(sp); }
  return { g, body, mask, segMats, legs, pads, back, topY: y + 0.2 };
}

// ① 잠자리 유충 — 건드리면 아랫입술을 펴고, 배 끝으로 물을 내뿜어 앞으로 쏙 나간다
function buildLarva() {
  const m = { head: skin('lv-head', 0x6e6a44, 0x3a3820, 0.3), body: skin('lv-th', 0x625c3a, 0x34301c, 0.4), leg: glossMat(0x7a7350, { roughness: 0.55 }), pad: skin('lv-pad', 0x56522e, 0x2e2c18, 0.2) };
  const L = larvaBody(m, eyeMat());
  const bubbles = new THREE.Group(); L.g.add(bubbles);
  for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.035 + (i % 3) * 0.012, 10, 8), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.6, roughness: 0.05, transparent: true, opacity: 0.8 })); b.visible = false; bubbles.add(b); }
  L.g.userData = { L: 2.65, body: L.body, segMats: L.segMats, topY: L.topY,
    mask: (t) => { const o = t < 0.18 ? ease.out(t / 0.18) : t < 0.45 ? 1 : 1 - ease.io(clamp01((t - 0.45) / 0.35)); L.mask.rotation.z = 0.25 * o; L.mask.position.x = 0.88 + 0.55 * o; },
    jet: (t) => { const o = ease.out(clamp01(t / 0.35)); L.body.position.x = 0.9 * o * (t < 0.92 ? 1 : 0); bubbles.children.forEach((b, i) => { const u = clamp01((t - i * 0.03) / 0.45); b.visible = u > 0 && u < 1 && t < 0.92; b.position.set(-1.35 - u * (1.2 + i * 0.12) + L.body.position.x, 0.2 + Math.sin(i * 2.1) * 0.08 + u * 0.15, Math.cos(i * 1.7) * 0.1); }); L.segMats.forEach((sm, i) => { sm.color.setHex(i > 6 && t < 0.3 ? 0x8a8458 : sm.userData.c0); }); } };
  return L.g;
}

// ② 실잠자리 유충 — 가는 몸, 긴 더듬이, 꼬리 끝 잎 같은 아가미 3장. 몸을 좌우로 흔들어 헤엄친다
function buildDamselLarva() {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body); const y = 0.13, segMats = [], segs = [];
  const head = skin('dl-head', 0x7a8a4a, 0x3e4a22, 0.3), sk = skin('dl-th', 0x6f8044, 0x3a4420, 0.35), legM = glossMat(0x8a9a5a, { roughness: 0.5 }), padM = skin('dl-pad', 0x5e6c38, 0x2e3618, 0.2);
  const h = ell(0.14, 0.09, 0.24, head); h.position.set(1.0, y, 0); body.add(h);
  for (const s of [-1, 1]) {
    const e = ell(0.08, 0.08, 0.08, eyeMat()); e.position.set(1.0, y + 0.03, 0.22 * s); body.add(e);
    const a = rod(0, 0.012, 0.007, legM); orient(a, V3(1.12, y + 0.03, 0.06 * s), V3(1.42, y + 0.08, 0.2 * s)); body.add(a);
  }
  const mask = new THREE.Group(); mask.position.set(0.86, y - 0.07, 0); body.add(mask);
  const plate = ell(0.17, 0.022, 0.08, head); plate.position.set(0.16, 0, 0); mask.add(plate);
  const th = ell(0.24, 0.1, 0.13, sk); th.position.set(0.7, y, 0); body.add(th);
  [[0.82, 0.3], [0.7, 0.04], [0.58, -0.26]].forEach(([x, dx]) => { for (const s of [-1, 1]) leg(body, 0, 0.016, V3(x, y - 0.05, 0.09 * s), V3(dx * 0.6, 0.12, 0.3 * s), V3(dx, -0.12, 0.48 * s), legM); });
  for (const s of [-1, 1]) { const p = ell(0.2, 0.018, 0.045, padM); p.position.set(0.43, y + 0.09, 0.05 * s); body.add(p); }
  // 배 10마디(가늘다) — 마디마다 그룹을 두어 헤엄칠 때 굽힌다
  const tail = new THREE.Group(); tail.position.set(0.5, y, 0); body.add(tail);
  let parent = tail;
  for (let i = 0; i < 10; i++) {
    const sg = new THREE.Group(); sg.position.x = i ? -0.13 : -0.02; parent.add(sg); segs.push(sg); parent = sg;
    const sm = keep(skin('dl-' + i, 0x6f8044, 0x3a4420, 0.3)); const s = ell(0.075, 0.065, 0.07 - i * 0.002, sm); s.position.x = -0.06; sg.add(s); segMats.push(sm);
  }
  // 꼬리 아가미 3장: 잎 모양 판(가운데 하나는 위, 양옆 둘)
  const gillM = new THREE.MeshPhysicalMaterial({ color: 0x8a9a52, roughness: 0.4, transmission: 0.25, transparent: true, opacity: 0.88, side: THREE.DoubleSide });
  const shp = new THREE.Shape(); shp.moveTo(0, 0); shp.quadraticCurveTo(-0.22, 0.08, -0.45, 0); shp.quadraticCurveTo(-0.22, -0.08, 0, 0);
  [[0.03, 0], [0, 0.5], [0, -0.5]].forEach(([dy, spread]) => { const gm = new THREE.Mesh(new THREE.ShapeGeometry(shp), gillM); gm.position.set(-0.12, dy, 0); gm.rotation.order = 'YXZ'; gm.rotation.set(Math.PI / 2, spread, 0); parent.add(gm); });
  g.userData = { L: 2.4, body, segMats, topY: y + 0.12,
    mask: (t) => { const o = t < 0.18 ? ease.out(t / 0.18) : t < 0.45 ? 1 : 1 - ease.io(clamp01((t - 0.45) / 0.35)); mask.position.x = 0.86 + 0.35 * o; },
    swim: (t) => { const e = t < 0.85 ? 1 : 0; segs.forEach((sg, i) => { sg.rotation.y = e * 0.16 * Math.sin(t * 34 - i * 0.7); }); body.position.x = 0.6 * ease.io(clamp01(t / 0.85)) * e; if (t >= 1) segs.forEach((sg) => { sg.rotation.y = 0; }); } };
  return g;
}

// ③ 잠자리 허물 — ①과 같은 모양의 빈 껍질. 등 가슴이 세로로 갈라졌고, 그 틈에서 흰 실 몇 가닥이 나와 있다. 갈대 토막을 다리로 꽉 잡고 있다
function buildExuvia() {
  const shellM = () => new THREE.MeshPhysicalMaterial({ color: 0xa8885a, roughness: 0.55, transmission: 0.35, thickness: 0.2, transparent: true, opacity: 0.86, clearcoat: 0.4 });
  const m = { head: shellM(), body: shellM(), leg: shellM(), pad: shellM() };
  const L = larvaBody(m, new THREE.MeshPhysicalMaterial({ color: 0xc8b088, roughness: 0.4, transmission: 0.4, transparent: true, opacity: 0.8 }), { shell: true });
  // 갈라진 등: 두 판을 양옆으로 벌리고 살짝 젖힌다
  L.back.forEach((b, i) => { const s = i ? 1 : -1; b.position.z = 0.17 * s; b.rotation.x = 0.5 * s; });
  const threads = [];
  for (let i = 0; i < 4; i++) { const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0.66 - i * 0.05, 0.3, 0.02 * (i - 1.5)), V3(0.55 - i * 0.06, 0.42, 0.06 * (i - 1.5)), V3(0.4 - i * 0.07, 0.38, 0.1 * (i - 1.5))]), 12, 0.008, 5), mat(0xf8f6ee)); L.body.add(t); threads.push(t); }
  // 갈대 토막(허물이 붙은 줄기) — 몸 아래에 길게
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 3.6, 14), new THREE.MeshStandardMaterial({ color: 0xb8b070, roughness: 0.7 })); stem.rotation.z = Math.PI / 2; stem.position.set(0, 0.0, 0); stem.castShadow = true; L.g.add(stem);
  const node = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.02, 6, 16), mat(0x8a8450)); node.rotation.y = Math.PI / 2; node.position.x = -0.6; L.g.add(node);
  L.body.position.y = 0.04;
  const glow = L.segMats.concat([m.head, m.body]);
  L.g.userData = { L: 2.65, body: L.body, segMats: L.segMats, topY: L.topY,
    light: (t) => { const o = t < 0.2 ? t / 0.2 : t > 0.8 ? (1 - t) / 0.2 : 1; glow.forEach((x) => { x.emissive = x.emissive || new THREE.Color(); x.emissive.setHex(0xffd890); x.emissiveIntensity = 0.55 * o; }); },
    split: (t) => { const o = t < 0.25 ? ease.out(t / 0.25) : t > 0.8 ? 1 - ease.io((t - 0.8) / 0.2) : 1; L.back.forEach((b, i) => { const s = i ? 1 : -1; b.position.z = (0.17 + 0.08 * o) * s; b.rotation.x = (0.5 + 0.35 * o) * s; }); threads.forEach((x) => { x.material.color.setHex(o > 0.5 ? 0xfff2a8 : 0xf8f6ee); }); } };
  return L.g;
}

// ④ 잠자리 — 큰 겹눈 두 개가 머리 꼭대기에서 맞닿음 · 짧은 더듬이 · 가슴 · 투명한 날개 4장(그물 맥) · 가늘고 긴 배 10마디. 앉을 때 날개를 옆으로 편다
function wingMesh(len, w0, w1, key) {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; const c = cv.getContext('2d');
  c.clearRect(0, 0, 512, 128); c.fillStyle = 'rgba(222,230,238,0.55)'; c.fillRect(0, 0, 512, 128);
  c.strokeStyle = 'rgba(60,50,40,0.85)'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 6); c.lineTo(512, 10); c.stroke();
  c.strokeStyle = 'rgba(70,60,50,0.55)'; c.lineWidth = 1.5; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(0, 22 + i * 26); c.lineTo(512, 24 + i * 22); c.stroke(); }
  c.strokeStyle = 'rgba(70,60,50,0.3)'; c.lineWidth = 1; for (let x = 30; x < 512; x += 34) { c.beginPath(); c.moveTo(x, 8); c.lineTo(x + 6, 122); c.stroke(); }
  c.fillStyle = 'rgba(60,40,30,0.9)'; c.fillRect(430, 6, 34, 10);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const shp = new THREE.Shape(); shp.moveTo(0, -w0 / 2); shp.bezierCurveTo(len * 0.3, -w1 * 0.6, len * 0.85, -w1 * 0.55, len, -0.02); shp.bezierCurveTo(len * 0.9, w1 * 0.45, len * 0.4, w1 * 0.5, 0, w0 / 2); shp.closePath();
  const geo = new THREE.ShapeGeometry(shp, 24); const pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / len, (pos.getY(i) + w1 * 0.6) / (w1 * 1.2));
  const m = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, roughness: 0.15, clearcoat: 1, iridescence: 0.6, depthWrite: false }));
  const edge = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(shp.getPoints(40).map((q) => V3(q.x, q.y, 0.002))), new THREE.LineBasicMaterial({ color: 0x3a3028 }));
  m.add(edge); m.rotation.x = -Math.PI / 2; m.userData.key = key; return m;
}
function buildAdult() {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body); const y = 0.34, segMats = [];
  const red = skin('ad-ab', 0xc8502a, 0x7a2a14, 0.2), thM = skin('ad-th', 0x8a5a30, 0x4a2e18, 0.3), legM = glossMat(0x2a1e16, { roughness: 0.4 });
  for (const s of [-1, 1]) { const e = ell(0.17, 0.16, 0.16, new THREE.MeshPhysicalMaterial({ color: 0x8a3a22, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05 })); e.position.set(1.38, y + 0.08, 0.12 * s); body.add(e); }
  const face = ell(0.1, 0.12, 0.17, thM); face.position.set(1.5, y - 0.04, 0); body.add(face);
  for (const s of [-1, 1]) { const a = rod(0, 0.01, 0.006, legM); orient(a, V3(1.52, y + 0.1, 0.05 * s), V3(1.64, y + 0.16, 0.09 * s)); body.add(a); }
  const th = ell(0.34, 0.24, 0.22, thM); th.position.set(1.0, y, 0); body.add(th);
  // 다리 3쌍 — 앞으로 모아 굽힌다(바구니처럼), 가시
  [[1.12, 0.3], [1.0, 0.1], [0.88, -0.12]].forEach(([x, dx]) => { for (const s of [-1, 1]) leg(body, 0, 0.022, V3(x, y - 0.2, 0.1 * s), V3(dx * 0.5, -0.1, 0.25 * s), V3(dx, -0.33, 0.35 * s), legM); });
  // 배 10마디 — 가늘고 길다
  for (let i = 0; i < 10; i++) { const sm = keep(red.clone()); sm.map = red.map; const r = i < 2 ? 0.11 - i * 0.015 : 0.075 - (i > 7 ? (i - 7) * 0.008 : 0); const s = ell(0.13, r, r, sm); s.position.set(0.6 - i * 0.24, y - 0.02, 0); body.add(s); segMats.push(sm); }
  for (const s of [-1, 1]) { const c = rod(0, 0.018, 0.008, legM); orient(c, V3(-1.65, y, 0.02 * s), V3(-1.82, y - 0.02, 0.07 * s)); body.add(c); }
  // 날개 4장 — 앞날개(가늘다) · 뒷날개(밑동이 넓다), 몸 옆으로 편다. 날개마다 축 그룹을 두어 날갯짓
  const wings = [];
  for (const [x, len, w0, w1, sweep, key] of [[1.08, 2.3, 0.14, 0.42, 0.04, 'f'], [0.9, 2.2, 0.28, 0.6, -0.22, 'h']]) for (const s of [-1, 1]) {
    const p = new THREE.Group(); p.position.set(x, y + 0.16, 0.08 * s); body.add(p);
    const w = wingMesh(len, w0, w1, key); w.rotation.z = 0; if (s < 0) { w.scale.y = -1; } p.add(w);
    p.rotation.y = -s * Math.PI / 2 + sweep * s; p.userData.s = s; wings.push(p);
  }
  g.userData = { L: 3.4, body, segMats, topY: y + 0.3,
    fly: (t) => { const e = t < 0.9 ? 1 : 0; wings.forEach((p, i) => { p.rotation.x = e * 0.55 * Math.sin(t * 60 + (i < 2 ? 0 : 1.6)) * p.userData.s; }); body.position.y = 0.35 * Math.sin(Math.PI * clamp01(t / 0.9)); if (t >= 1) { wings.forEach((p) => { p.rotation.x = 0; }); body.position.y = 0; } } };
  return g;
}

const SPECS = [
  { id: 'dragonfly-larva', no: '①', name: '잠자리 유충', hint: '넓적한 흙빛 몸, 꼬리 끝에 짧은 가시', place: 'A', cm: 2.5, build: buildLarva,
    think: ['다리는 몇 개인가요? 등 위에 붙은 작은 판(싹) 같은 것은 몇 쌍인가요?', '「살짝 건드려 보기」를 하면 머리 아래에서 무엇이 나오나요?', '아가미가 보이지 않는데, 물속에서 어떻게 숨을 쉴까요?'],
    notes: { mask: '머리 아래 접혀 있던 넓적한 아랫입술이 앞으로 쭉 펴졌다가 다시 접혀요. 끝의 갈고리로 작은 벌레나 올챙이를 잡아요.', jet: '배 끝으로 물을 들였다가 세게 내뿜으면서 앞으로 쏙 나가요(배 끝 뒤로 물방울이 나와요). 물을 들이고 내뿜는 것은 숨 쉬는 일도 해요.', flip: '배 쪽을 보면 다리 3쌍이 모두 가슴에 붙어 있어요. 아랫입술이 머리 아래를 덮고 있어요.' } },
  { id: 'damsel-larva', no: '②', name: '실잠자리 유충', hint: '가는 몸, 꼬리 끝에 잎 같은 것 3장', place: 'A', cm: 2.2, build: buildDamselLarva,
    think: ['꼬리 끝에 붙은 잎 같은 것은 몇 장인가요? 무엇을 하는 것 같나요?', '①과 몸의 굵기, 더듬이 길이가 어떻게 다른가요?', '헤엄칠 때 몸을 어떻게 움직이나요?'],
    notes: { mask: '①처럼 머리 아래 아랫입술이 앞으로 펴졌다가 접혀요.', swim: '몸을 좌우로 흔들고, 꼬리 끝 잎 세 장이 지느러미처럼 물을 밀어요. 이 잎 세 장은 숨 쉬는 아가미로 알려져 있어요.', flip: '다리 3쌍이 가슴에 붙어 있어요. ①과 같은 수예요.' } },
  { id: 'dragonfly-exuvia', no: '③', name: '잠자리 허물', hint: '①과 닮은 옅은 갈색 껍질, 갈대에 붙어 있다', place: 'B', cm: 2.5, build: buildExuvia,
    think: ['①과 모양·다리 수·등 위 싹이 같은가요? 다른 점은 무엇인가요?', '「빛에 비춰 보기」를 해 보세요. 속이 차 있나요, 비어 있나요?', '등이 갈라진 곳에서 무엇이 나왔을까요? 왜 물이 아니라 갈대 위에 있을까요?'],
    notes: { light: '빛이 껍질을 지나 환하게 비쳐요. 속이 비어 있어요 — 안에 있던 것이 빠져나간 껍질이에요.', split: '등 가슴 한가운데가 세로로 갈라져 있어요. 틈에서 흰 실 같은 것이 몇 가닥 나와 있어요(몸속 숨관의 껍질로 알려져 있어요).', flip: '다리 끝이 갈대를 꽉 잡은 채 굳어 있어요. 다리 수와 날개싹 수를 ①과 비교해 보세요.' } },
  { id: 'dragonfly', no: '④', name: '잠자리', hint: '날개 4장, 큰 눈 두 개, 가늘고 긴 배', place: 'B', cm: 4.5, build: buildAdult,
    think: ['날개는 몇 장인가요? 앞날개와 뒷날개의 모양이 같나요?', '「마디 칠하기」로 배 마디를 세어 보세요. ①의 배 마디와 수가 같나요?', '눈은 머리의 얼마만큼을 차지하나요? 그 눈은 무엇을 하는 데 좋을까요?'],
    notes: { fly: '앞날개와 뒷날개가 따로따로 움직여요(번갈아 치는 것이 보이나요?). 앉을 때는 날개를 접지 않고 옆으로 펴요.', flip: '다리 3쌍이 가슴에 모여 앞으로 굽어 있어요. 날면서 작은 벌레를 다리로 감싸 잡는 데 쓰는 것으로 알려져 있어요.' } },
];
export const SPECIMENS = SPECS.map((s) => () => s);
export const VIEWS = { angle: { theta: 0.55, phi: 1.05, name: '비스듬히' }, top: { theta: 0.15, phi: 0.3, name: '위에서 본 모습' }, side: { theta: 0, phi: 1.45, name: '옆에서 본 모습' } };
export const TOOLS = [{ id: 'ruler', name: '📏 자 대기' }, { id: 'seg', name: '🎨 배 마디 칠하기' }];

// 그림 카드(캔버스) — 온도계. 숫자는 눈금으로만 보인다(아이가 읽는다)
function card(draw, w = 1.6, h = 1.9) {
  const cv = document.createElement('canvas'); cv.width = 320; cv.height = 380; const c = cv.getContext('2d');
  c.fillStyle = '#fffaf0'; c.fillRect(0, 0, 320, 380); c.strokeStyle = '#8a7a60'; c.lineWidth = 3; c.strokeRect(2, 2, 316, 376); draw(c);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); m.userData.noFrame = true; return m;
}
function thermoCard(P) {
  return card((c) => {
    c.fillStyle = '#2b2b2b'; c.font = '700 19px Pretendard, sans-serif'; c.textAlign = 'center'; c.fillText(`${P.tempWhat} 온도(℃)`, 160, 34);
    const x = 150, top = 60, px = 8, y0 = top + 35 * px;
    c.fillStyle = '#ffffff'; c.strokeStyle = '#555'; c.lineWidth = 3; c.beginPath(); c.roundRect(x - 10, top - 10, 20, 35 * px + 20, 10); c.fill(); c.stroke(); c.beginPath(); c.arc(x, y0 + 22, 18, 0, Math.PI * 2); c.fillStyle = '#d0342c'; c.fill(); c.stroke();
    c.fillStyle = '#d0342c'; c.fillRect(x - 4, y0 - P.temp * px, 8, P.temp * px + 12);
    c.strokeStyle = '#2b2b2b'; c.fillStyle = '#2b2b2b'; c.lineWidth = 2; c.font = '700 15px Pretendard, sans-serif'; c.textAlign = 'left'; for (let i = 0; i <= 35; i++) { const yy = y0 - i * px; c.beginPath(); c.moveTo(x + 12, yy); c.lineTo(x + 12 + (i % 5 ? 8 : 16), yy); c.stroke(); if (i % 5 === 0) c.fillText(String(i), x + 34, yy + 5); }
  });
}
// 찾기 — A: 뜰채로 세 번 떠서 쏟은 흰 쟁반(물 조금) / B: 갈대 20줄기(5 × 4)에 붙은 것. 세는 것은 아이가 한다
function findBoard(P) {
  const g = new THREE.Group(), R = rng(P.id === 'A' ? 17 : 18);
  const tok = [
    () => ell(0.13, 0.05, 0.08, mat(0x5e5a36)),
    () => { const t = new THREE.Group(), b = rod(0x6f8044, 0.025, 0.02); orient(b, V3(-0.16, 0, 0), V3(0.16, 0, 0)); t.add(b); for (const r of [-0.4, 0, 0.4]) { const l = rod(0x8a9a52, 0.012, 0.03); orient(l, V3(-0.16, 0, 0), V3(-0.27, 0, r * 0.2)); t.add(l); } return t; },
    () => ell(0.13, 0.06, 0.08, new THREE.MeshPhysicalMaterial({ color: 0xa8885a, transparent: true, opacity: 0.8 })),
    () => { const t = new THREE.Group(), b = rod(0xc8502a, 0.02, 0.015); orient(b, V3(-0.2, 0, 0), V3(0.2, 0, 0)); t.add(b); const w = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.06), mat(0xe8eef2, { transparent: true, opacity: 0.7, side: THREE.DoubleSide })); w.rotation.set(-Math.PI / 2, 0, Math.PI / 2); w.position.x = 0.1; t.add(w); return t; },
  ];
  if (P.id === 'A') {
    const S = 3.6, tray = new THREE.Mesh(new THREE.BoxGeometry(S, 0.12, S * 0.72), glossMat(0xfafafa, { roughness: 0.3 })); tray.position.y = 0.16; g.add(tray);
    const water = new THREE.Mesh(new THREE.PlaneGeometry(S - 0.2, S * 0.72 - 0.2), new THREE.MeshPhysicalMaterial({ color: 0xbfe0e8, transparent: true, opacity: 0.35, roughness: 0.05 })); water.rotation.x = -Math.PI / 2; water.position.y = 0.26; g.add(water);
    for (let i = 0; i < 12; i++) { const w = rod(0x4e7a3a, 0.012, 0.012); orient(w, V3((R() - 0.5) * 3, 0.24, (R() - 0.5) * 2), V3((R() - 0.5) * 3, 0.24, (R() - 0.5) * 2)); g.add(w); }
    P.count.forEach((n, k) => { for (let i = 0; i < n; i++) { const t = tok[k](), h = new THREE.Group(); h.add(t); h.position.set((R() - 0.5) * (S - 0.6), 0.25, (R() - 0.5) * (S * 0.72 - 0.6)); h.rotation.y = R() * Math.PI * 2; h.scale.setScalar(1.9); g.add(h); } });
    const tag = label('뜰채로 세 번 떠서 흰 쟁반에 쏟은 것', { size: 0.26 }); tag.position.set(0, 0.8, -1.6); g.add(tag);
  } else {
    const stems = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const x = -1.6 + c * 0.8, z = -1.2 + r * 0.8; const st = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 2.2, 8), mat(0x9aa05a)); st.position.set(x, 1.1, z); g.add(st); stems.push([x, z]); }
    let k = 0; P.count.forEach((n, j) => { for (let i = 0; i < n; i++) { const [x, z] = stems[(k * 7) % stems.length]; k++; const t = tok[j](), h = new THREE.Group(); h.add(t); h.position.set(x + 0.06, 0.6 + R() * 1.1, z); h.rotation.z = Math.PI / 2; h.scale.setScalar(1.6); g.add(h); } });
    const tag = label('갈대 20줄기(물 위 1 m까지)에서 찾은 것', { size: 0.26 }); tag.position.set(0, 2.6, -1.6); g.add(tag);
  }
  g.traverse((o) => { o.userData.noFrame = true; }); return g;
}

function habitat(place) {
  const P = PLACES[place], g = new THREE.Group(), R = rng(place === 'A' ? 31 : 32), d = new THREE.Object3D(), col = new THREE.Color();
  const st = soilTex('dfly-bank:' + place, place === 'A' ? '#5a5638' : '#6b6a44', 7); st.repeat.set(5, 5);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(5.2, 48), new THREE.MeshStandardMaterial({ map: st, roughness: 1 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; g.add(ground);
  const away = (rMin = 2.4) => { let x, z; do { const a = R() * Math.PI * 2, r = rMin + Math.sqrt(R()) * (5 - rMin); x = Math.cos(a) * r; z = Math.sin(a) * r; } while (Math.hypot(x, z) < DISH_R + 0.3); return [x, z]; };
  // 연못 물: 무대 뒤쪽 반을 덮는 물(A는 물가가 앞쪽까지, B는 뒤쪽 멀리)
  const water = new THREE.Mesh(new THREE.CircleGeometry(5.2, 48, Math.PI * (place === 'A' ? 0.95 : 1.15), Math.PI * (place === 'A' ? 1.1 : 0.7)), new THREE.MeshPhysicalMaterial({ color: 0x2f5a5a, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.92 }));
  water.rotation.x = -Math.PI / 2; water.position.y = 0.02; g.add(water);
  if (place === 'A') {
    // 물 위 수련 잎(물결 없는 원판에 홈 하나)과 물속 수초
    const pad = new THREE.CircleGeometry(0.42, 24, 0.25, Math.PI * 2 - 0.5), lily = new THREE.InstancedMesh(pad, mat(0x4f8a3a, { side: THREE.DoubleSide, roughness: 0.6 }), 16);
    for (let i = 0; i < 16; i++) { let x, z; do { [x, z] = away(); } while (z > -0.6); d.position.set(x, 0.035, z); d.rotation.set(-Math.PI / 2, 0, R() * 6.28); d.scale.setScalar(0.6 + R() * 0.7); d.updateMatrix(); lily.setMatrixAt(i, d.matrix); lily.setColorAt(i, col.setHSL(0.28 + R() * 0.05, 0.4, 0.3 + R() * 0.1)); } g.add(lily);
  }
  // 갈대: 앞쪽(카메라 쪽)은 비우고 뒤·옆에만. B는 빽빽하게
  const n = place === 'A' ? 40 : 140, reed = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.03, 0.045, 1, 6).translate(0, 0.5, 0), mat(0x9a9a58, { roughness: 0.8 }), n);
  for (let i = 0; i < n; i++) { let x, z; do { [x, z] = away(2.6); } while (z > -0.8 && Math.abs(x) < 3.6); d.position.set(x, 0, z); d.rotation.set((R() - 0.5) * 0.15, 0, (R() - 0.5) * 0.15); d.scale.set(1, (place === 'A' ? 2.2 : 3.2) + R() * 1.4, 1); d.updateMatrix(); reed.setMatrixAt(i, d.matrix); reed.setColorAt(i, col.setHSL(0.16 + R() * 0.05, 0.35, 0.42 + R() * 0.15)); }
  reed.castShadow = true; g.add(reed);
  const tag = label(`${P.name} · ${P.where}`, { size: 0.3 }); tag.position.set(-DISH_R - 0.3, TOP + 0.9, 0.2); g.add(tag); g.userData.tag = tag;
  const dish = new THREE.Mesh(new THREE.CylinderGeometry(DISH_R, DISH_R * 0.92, DISH_H, 48), glossMat(0xfafafa, { roughness: 0.25 })); dish.position.y = DISH_H / 2; dish.receiveShadow = true; dish.castShadow = true; g.add(dish);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(DISH_R, 0.05, 10, 64), glossMat(0xf0f0f0)); rim.rotation.x = Math.PI / 2; rim.position.y = DISH_H; g.add(rim);
  g.traverse((o) => { o.userData.noFrame = true; });
  const thermo = thermoCard(P); thermo.position.set(1.0, 0.95, 1.6); thermo.scale.setScalar(0.8); thermo.visible = false; g.add(thermo);
  const board = findBoard(P); board.visible = false; g.add(board);
  g.userData = { P, tag, board, thermo, dish: [dish, rim] };
  return g;
}

// 무대에 표본 하나를 올린다. 돌려주는 것: { spec, run(id), setView(id), toggle(id, on), setPlace(id), actions() }
export function mountSpecimen(stage, make) {
  stage.clear();
  const spec = make(), ani = spec.build(), base = new THREE.Group(); stage.root.add(base);
  let hab = null, placeId = spec.place;
  const setPlace = (id) => { if (hab) { base.remove(hab); hab.traverse((o) => { o.geometry?.dispose?.(); }); } placeId = id; hab = habitat(id); base.add(hab); stage._needFit = true; };
  setPlace(placeId);
  ani.position.y = TOP; base.add(ani);
  const U = ani.userData, rl = ruler(spec.cm / U.L, Math.ceil(spec.cm * 1.3)); rl.position.set(0, TOP + 0.02, 1.0); rl.visible = false; base.add(rl);
  const flip = { name: '🔄 뒤집어 보기', dur: 4, note: spec.notes.flip, step: (t) => { const o = t < 0.25 ? ease.io(t / 0.25) : t > 0.75 ? 1 - ease.io((t - 0.75) / 0.25) : 1; U.body.rotation.x = Math.PI * o; U.body.position.y = U.topY * 1.4 * Math.sin(Math.PI * o) + U.topY * o; } };
  const own = {
    mask: { name: '👆 살짝 건드려 보기', dur: 3, step: (t) => U.mask(t) },
    jet: { name: '💨 쫓아 보기(빨대로 툭)', dur: 3, step: (t) => U.jet(t) },
    swim: { name: '🌊 헤엄치게 두기', dur: 3.4, step: (t) => U.swim(t) },
    light: { name: '💡 빛에 비춰 보기', dur: 4, step: (t) => U.light(t) },
    split: { name: '🔍 등 갈라진 곳 보기', dur: 4.5, step: (t) => U.split(t) },
    fly: { name: '🪽 날갯짓 보기', dur: 3, step: (t) => U.fly(t) },
  };
  const actions = {};
  for (const k of Object.keys(spec.notes)) { if (k === 'flip') continue; actions[k] = { ...own[k], note: spec.notes[k] }; }
  actions.flip = flip;
  actions.find = { name: '🔎 찾아서 세기', dur: 7, env: true, note: '장소 A는 뜰채로 세 번 떠서 흰 쟁반에 쏟고, 장소 B는 갈대 20줄기를 물 위 1 m까지 살펴서 종류별로 세어 표에 적어요. 찾은 방법도 함께 적어요. 어느 것이 어디에서 나왔는지 봐요.', step: (t) => { const on = t > 0.05 && t < 0.99, h = hab.userData; if (on === h.board.visible) return; h.board.visible = on; ani.visible = !on; h.tag.visible = !on; h.dish.forEach((m) => { m.visible = !on; });
    if (on) stage.setView({ theta: 0.1, phi: placeId === 'A' ? 0.45 : 1.0, dist: 8, target: [0, 0.6, 0], frame: placeId === 'A' ? [[-1.9, 0, -1.4], [1.9, 0.4, 1.4]] : [[-1.8, 0, -1.4], [1.8, 2.3, 1.2]] }); else api.setView(view); } };
  actions.temp = { name: '🌡 온도 재기', dur: 6, env: true, note: '장소 A는 온도계를 물속 10 cm에, 장소 B는 갈대 사이 그늘진 공기에 1분 두었다가 눈금을 읽어요. 두 곳을 같은 시각에 재요.', step: (t) => { const h = hab.userData; h.thermo.visible = t > 0.08 && t < 0.98; if (h.thermo.visible) h.thermo.quaternion.copy(stage.camera.quaternion); } };
  let running = null, view = 'angle';
  const finish = () => { if (!running) return; running.a.step(1); running = null; };
  stage.update = (dt) => { if (!running) return; running.t += dt / running.a.dur; running.a.step(clamp01(running.t)); if (running.t >= 1) finish(); };
  const api = {
    spec, places: PLACE_LIST, place: () => placeId,
    actions: () => Object.entries(actions).map(([id, a]) => ({ id, name: a.name, env: !!a.env })),
    run(id) { const a = actions[id]; if (!a) return null; finish(); running = { a, t: 0 }; return a.note; },
    setView(id) { view = id; const v = VIEWS[id] || VIEWS.angle; stage.setView({ theta: v.theta, phi: v.phi, dist: 8, target: [0, 0.5, 0] }); },
    toggle(what, on) { if (what === 'ruler') rl.visible = on; if (what === 'seg') U.segMats.forEach((m, i) => m.color.setHex(on && i % 2 ? 0xf0c040 : m.userData.c0)); stage._needFit = true; },
    toolNote: (what) => what === 'seg' ? '배 마디를 한 마디씩 번갈아 칠했어요. 칠한 마디와 안 칠한 마디를 모두 세어 보세요.' : '',
    setPlace, dispose() { finish(); },
  };
  api.setView('angle');
  return api;
}
export const _specs = SPECS;
