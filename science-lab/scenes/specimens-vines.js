// 자연관찰 연습 표본 — 「덩굴식물 — 무엇으로 붙잡고 오를까」(대회 날 현장 관찰).
// 기출 꼴: 생김새와 살아가는 방법이 다른 덩굴식물 5종을 그림과 글로 나타내고(잎·줄기·꽃), 분류하고, 두 종의 특징을 골라 생활에 쓸 방법을 그린다
//   (제26회 자연관찰탐구 전국대회 초등 과제 꼴만 참고, 글과 수는 새로 정함).
// 장소 A = 공원 울타리 아래(막대·그물·끈이 세워져 있음) / 장소 B = 같은 공원 돌담.
// 표본 5종: ① 줄기로 막대를 감는 덩굴(위에서 보면 시계 반대 방향, 심장 모양 잎, 나팔 모양 꽃)
//   ② 덩굴손이 용수철처럼 감기는 덩굴(손바닥 모양 잎, 노란 별 모양 꽃) ③ 덩굴손 끝 빨판으로 벽에 붙는 덩굴(세 갈래 반짝이는 잎)
//   ④ 줄기로 감되 시계 방향이고 아래로 굽은 잔가시가 있는 덩굴(깊게 갈라진 잎) ⑤ 잎 끝이 덩굴손이 된 덩굴(겹잎, 큰 턱잎, 흰 꽃).
// 모형은 코드로 만든 것이다(특정 종을 그대로 본뜨지 않음). 물방울·휘는 정도는 모형 값이고 예시 보고서와 테스트가 같은 값을 쓴다.
import { THREE, mat, glossMat, label, clamp01, ease } from './_kit.js';
import { canvasTex, soilTex, rng, leafTextures, leafMesh } from './_organic.js';
import { ruler } from './specimens-insects.js';

const DISH_R = 2.3, DISH_H = 0.12, TOP = DISH_H, H = 3.4;
// 모형 값 — water: bead(동그랗게 맺혀 굴러떨어짐) | spread(퍼져서 잎이 젖음), flex: 휘는 정도 1~4(1 = 거의 안 휨, 4 = 아주 잘 휨)
export const FLEX_DEG = [0, 20, 50, 80, 115];
export const FLEX_NAME = ['', '① 거의 안 휜다', '② 조금 휜다', '③ 잘 휜다', '④ 아주 잘 휜다'];
export const TRAITS = {
  twine: { climb: '줄기로 막대를 감는다(위에서 보면 시계 반대 방향)', organ: '줄기', leaf: '심장 모양 홑잎', stem: '가늘고 잔털', flower: '나팔 모양 · 보라', water: 'spread', flex: 3, cm: 20 },
  tendril: { climb: '덩굴손이 용수철처럼 감긴다', organ: '덩굴손', leaf: '손바닥 모양 · 얕게 갈라짐 · 꺼칠', stem: '굵고 거친 털', flower: '노란 별 모양(5갈래)', water: 'spread', flex: 2, cm: 20 },
  pad: { climb: '덩굴손 끝 빨판이 벽에 붙는다', organ: '빨판', leaf: '세 갈래 · 반짝임', stem: '단단하다(아래쪽은 나무 같음)', flower: '없음(못 봄)', water: 'bead', flex: 1, cm: 20 },
  hook: { climb: '줄기로 감는다(시계 방향) + 아래로 굽은 잔가시', organ: '줄기 · 잔가시', leaf: '손바닥 모양 · 깊게 5갈래 · 톱니', stem: '아래로 굽은 잔가시가 많다', flower: '없음(못 봄)', water: 'spread', flex: 3, cm: 20 },
  leaftip: { climb: '잎 끝 덩굴손이 끈을 감는다', organ: '잎 끝 덩굴손', leaf: '겹잎(작은 잎 2쌍) + 큰 턱잎', stem: '매끈하고 청록색', flower: '나비 모양 · 흰색', water: 'bead', flex: 4, cm: 20 },
};
export const PLACES = {
  A: { id: 'A', name: '장소 A', where: '공원 울타리 아래 — 막대·그물·끈을 세워 둔 곳' },
  B: { id: 'B', name: '장소 B', where: '같은 공원 돌담' },
};
const PER_CM = H / 20;
const RED = 0xd0342c;

// ── 잎 윤곽 ──
// 손바닥 모양(갈래 수·갈라진 깊이) — _organic palmate와 같은 꼴을 갈래 수만 바꿔 쓴다
const palm = (lobes, sinus, spread = 0.18, teeth = 0) => {
  const out = [], a0 = Math.PI * (1 + spread), a1 = -Math.PI * spread, n = lobes * 2;
  for (let i = 0; i <= n; i++) {
    const a = a0 + (i / n) * (a1 - a0), r = i % 2 ? sinus : 1;
    out.push([Math.cos(a) * r * 0.98, 0.92 - Math.sin(a) * r * 0.9]);
    if (i < n) for (let k = 1; k <= 3; k++) { const f = k / 4, am = a0 + ((i + f) / n) * (a1 - a0), rr = i % 2 ? sinus + (1 - sinus) * f : 1 - (1 - sinus) * f, bump = teeth && k !== 2 ? 1 + 0.06 : 1; out.push([Math.cos(am) * rr * bump * 0.98, 0.92 - Math.sin(am) * rr * bump * 0.9]); }
  }
  out.push([0.08, 1], [-0.08, 1]); out.full = true; out.straight = true; return out;
};
// 심장 모양(밑이 오목) — 반쪽 윤곽(잎끝 t=0 → 잎밑 t=1)
const HEART = [[0, 0], [0.18, 0.06], [0.42, 0.2], [0.68, 0.38], [0.88, 0.58], [0.96, 0.74], [0.9, 0.88], [0.7, 0.97], [0.45, 0.99], [0.22, 0.93], [0.06, 0.85]];
const tex = {
  twine: () => leafTextures('vine:heart', { outline: HEART, veins: 'palmate', top: '#3f8a3a', topEdge: '#74ad5e', under: '#a3c48e', seed: 41 }),
  tendril: () => leafTextures('vine:palm5', { outline: palm(5, 0.78, 0.2), veins: 'palmate', top: '#3d7f33', topEdge: '#6a9e52', under: '#9fbf86', seed: 42, glossSpots: false }),
  pad: () => leafTextures('vine:tri', { outline: palm(3, 0.55, 0.05), veins: 'palmate', top: '#2f7a35', topEdge: '#4f9a4e', under: '#8fb67f', seed: 43 }),
  hook: () => leafTextures('vine:palm-deep', { outline: palm(5, 0.38, 0.16, 1), veins: 'palmate', top: '#4a8a34', topEdge: '#7aa95a', under: '#a9c58f', seed: 44, glossSpots: false }),
  leaflet: () => leafTextures('vine:leaflet', { outline: 'elliptic', veins: 'pinnate', top: '#3f7d5e', topEdge: '#64a081', under: '#9dbfae', veinN: 5, seed: 45 }),
  stipule: () => leafTextures('vine:stipule', { outline: 'ovate', veins: 'pinnate', top: '#477f63', topEdge: '#6ea388', under: '#a3c3b2', veinN: 4, seed: 46 }),
};

// ── 도우미 ──
const tube = (pts, r, m, segs = 80) => { const c = new THREE.CatmullRomCurve3(pts.map((p) => (p.isVector3 ? p : new THREE.Vector3(...p)))); const me = new THREE.Mesh(new THREE.TubeGeometry(c, segs, r, 7, false), m); me.castShadow = true; me.userData.curve = c; return me; };
const helix = (R, y0, h, turns, dir, n = 90, phase = 0, cx = 0, cz = 0) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, a = phase + dir * Math.PI * 2 * turns * t; return new THREE.Vector3(cx + Math.cos(a) * R, y0 + h * t, cz + Math.sin(a) * R); });
// 잎 하나: p(줄기 위 점)에서 dir(수평 바깥) 쪽으로 잎자루 → 잎. lift = 잎을 드는 정도
function addLeaf(parent, T, p, dir, { w, h, petiole = 0.25, lift = 0.35, roll = 0, stemMat, curl = 0.12 }) {
  const d = new THREE.Vector3(dir.x, 0, dir.z).normalize(), q = p.clone().addScaledVector(d, petiole).add(new THREE.Vector3(0, petiole * 0.25, 0));
  if (petiole > 0.02) parent.add(tube([p, p.clone().addScaledVector(d, petiole * 0.5).add(new THREE.Vector3(0, petiole * 0.2, 0)), q], 0.012, stemMat, 8));
  const hold = new THREE.Group(); hold.position.copy(q); hold.rotation.y = Math.atan2(d.x, d.z) + Math.PI;
  const lf = leafMesh(T, { w, h, curl, droop: 0.15, gloss: 0.4, segs: [8, 12] }); lf.rotation.set(-Math.PI / 2 + lift, 0, roll); hold.add(lf); parent.add(hold);
  hold.updateMatrixWorld(true); lf.userData.mid = [w, h]; return lf;
}
const hairs = (curve, n, len, col, seed, down = 0, rad = 0.006) => {
  const R = rng(seed), m = new THREE.InstancedMesh(new THREE.ConeGeometry(rad, len, 4).translate(0, len / 2, 0), mat(col, { roughness: 0.6 }), n), d = new THREE.Object3D();
  for (let i = 0; i < n; i++) { const t = 0.03 + R() * 0.94, p = curve.getPointAt(t), tg = curve.getTangentAt(t), a = R() * Math.PI * 2, nrm = new THREE.Vector3(Math.cos(a), 0, Math.sin(a)).cross(tg).normalize();
    d.position.copy(p); d.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), nrm.clone().addScaledVector(tg, -down).normalize()); d.updateMatrix(); m.setMatrixAt(i, d.matrix); }
  return m;
};
// 덩굴손: node에서 target 쪽으로 — 용수철 부분(당기면 늘어남) + 곧은 부분 + 끝에서 붙잡은 곳을 몇 바퀴 감음
function tendril(parent, node, target, m, { coils = 4, wrapR = 0.03, wraps = 2.5 } = {}) {
  const g = new THREE.Group(), axis = target.clone().sub(node), L = axis.length(); g.position.copy(node); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis.normalize());
  const spring = new THREE.Group(), sp = tube(helix(0.035, 0, L * 0.6, coils, 1, 70), 0.01, m, 70); spring.add(sp); g.add(spring);
  const rest = new THREE.Group(); rest.position.y = L * 0.6; rest.add(tube([[0.035, 0, 0], [0.02, L * 0.2, 0], [wrapR, L * 0.4, 0]], 0.01, m, 12), tube(helix(wrapR, L * 0.4, 0.1, wraps, 1, 50), 0.01, m, 50)); g.add(rest);
  parent.add(g); return { g, spring, rest, L, meshes: [sp, ...rest.children] };
}

// ── 받침 ──
const STICK = 0.045;
function stick(x = 0, z = 0) { const m = new THREE.Mesh(new THREE.CylinderGeometry(STICK, STICK, H + 0.5, 12), mat(0xc9a66b, { roughness: 0.7 })); m.position.set(x, TOP + (H + 0.5) / 2, z); m.castShadow = true; return m; }
function net(z) {
  const g = new THREE.Group(), m = mat(0xe8e2d0, { roughness: 0.8 }), W = 2.2, step = 0.42;
  for (let x = -W / 2; x <= W / 2 + 1e-6; x += step) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, H + 0.4, 5), m); s.position.set(x, TOP + (H + 0.4) / 2, z); g.add(s); }
  for (let y = 0.2; y <= H + 0.3; y += step) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, W, 5), m); s.rotation.z = Math.PI / 2; s.position.set(0, TOP + y, z); g.add(s); }
  for (const x of [-W / 2 - 0.05, W / 2 + 0.05]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, H + 0.5, 0.08), mat(0x8a6a44)); p.position.set(x, TOP + (H + 0.5) / 2, z); g.add(p); }
  return g;
}
const brickTex = () => canvasTex('vine:brick', 512, 512, (c, w, h) => {
  c.fillStyle = '#b8a890'; c.fillRect(0, 0, w, h); const r = rng(61), bh = 46, bw = 120;
  for (let row = 0; row * bh < h; row++) for (let x = -(row % 2) * bw / 2; x < w; x += bw) { const k = 0.85 + r() * 0.25; c.fillStyle = `rgb(${Math.round(150 * k)},${Math.round(138 * k)},${Math.round(120 * k)})`; c.fillRect(x + 4, row * bh + 4, bw - 8, bh - 8); }
}, { repeat: true });
function wall(z) { const t = brickTex(); t.repeat.set(2, 3); const m = new THREE.Mesh(new THREE.BoxGeometry(2.6, H + 0.4, 0.3), new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 })); m.position.set(0, TOP + (H + 0.4) / 2, z - 0.15); m.receiveShadow = true; return m; }

// ── 표본 만들기 ── 돌려주는 것: g.userData = { body(당기면 움직이는 몸), organs(오르는 부분 메시들), springs, dropLeaf, support }
function buildPlant(id) {
  const g = new THREE.Group(), body = new THREE.Group(), organs = [], springs = []; g.add(body);
  const R = rng(70 + id.length);
  let support, dropLeaf;
  if (id === 'twine' || id === 'hook') {
    support = stick(); g.add(support);
    const dir = id === 'twine' ? -1 : 1, sm = mat(id === 'twine' ? 0x7a8f3e : 0x5f7f34, { roughness: 0.6 });
    const pts = [new THREE.Vector3(0.3, TOP, 0.25), ...helix(STICK + 0.03, TOP + 0.25, H - 0.6, 3.2, dir, 120, Math.PI * 0.25).slice(4)];
    const end = pts[pts.length - 1]; pts.push(end.clone().add(new THREE.Vector3(0.08, 0.18, 0.05)), end.clone().add(new THREE.Vector3(0.2, 0.28, 0.02)));
    const st = tube(pts, 0.022, sm, 200); body.add(st); organs.push(st);
    const cv = st.userData.curve;
    body.add(hairs(cv, id === 'twine' ? 260 : 120, id === 'twine' ? 0.03 : 0.025, 0xdfe6c8, 71));
    if (id === 'hook') { const hk = hairs(cv, 110, 0.1, 0xe4e0c0, 72, 1.3, 0.016); body.add(hk); organs.push(hk); }
    const T = id === 'twine' ? tex.twine() : tex.hook();
    [0.18, 0.34, 0.5, 0.66, 0.82].forEach((t, i) => { const p = cv.getPointAt(t), d = new THREE.Vector3(p.x, 0, p.z); if (d.lengthSq() < 1e-4) d.set(1, 0, 0); d.applyAxisAngle(new THREE.Vector3(0, 1, 0), (i % 2 ? 0.5 : -0.5)); const lf = addLeaf(body, T, p, d, { w: id === 'twine' ? 0.8 : 0.95, h: id === 'twine' ? 0.85 : 0.95, petiole: 0.3, lift: 0.3, stemMat: sm }); if (i === 1) dropLeaf = lf; });
    if (id === 'twine') {
      const fp = cv.getPointAt(0.58), d = new THREE.Vector3(fp.x, 0, fp.z).normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), 1.6);
      const prof = [[0.005, 0], [0.03, 0.05], [0.04, 0.2], [0.07, 0.34], [0.2, 0.46], [0.27, 0.5]].map(([x, y]) => new THREE.Vector2(x, y));
      const fl = new THREE.Mesh(new THREE.LatheGeometry(prof, 30), new THREE.MeshPhysicalMaterial({ color: 0x6a4cc8, roughness: 0.5, side: THREE.DoubleSide, sheen: 0.6 })); fl.position.copy(fp).addScaledVector(d, 0.15); fl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().add(new THREE.Vector3(0, 0.6, 0)).normalize()); body.add(fl);
      body.add(tube([fp, fl.position], 0.01, sm, 6));
    }
  } else if (id === 'tendril') {
    const nz = -0.3; support = net(nz); g.add(support);
    const sm = mat(0x5c8a3a, { roughness: 0.75 }), tm = mat(0x7fa64a, { roughness: 0.6 });
    const pts = Array.from({ length: 9 }, (_, i) => new THREE.Vector3(-0.5 + i * 0.1 + Math.sin(i * 1.3) * 0.08, TOP + 0.05 + (i / 8) * (H - 0.4), nz + 0.18 + Math.cos(i) * 0.03));
    const st = tube(pts, 0.03, sm, 120); body.add(st); body.add(hairs(st.userData.curve, 300, 0.035, 0xe9eccc, 73));
    const cv = st.userData.curve;
    [0.22, 0.42, 0.62, 0.82].forEach((t, i) => {
      const p = cv.getPointAt(t), side = i % 2 ? 1 : -1;
      const lf = addLeaf(body, tex.tendril(), p, new THREE.Vector3(side * 0.6, 0, 1), { w: 1.0, h: 1.0, petiole: 0.35, lift: 0.25, stemMat: sm }); if (i === 1) dropLeaf = lf;
      const gx = Math.round((p.x - side * 0.35) / 0.42) * 0.42, target = new THREE.Vector3(gx, p.y + 0.3, nz + 0.01);
      const td = tendril(body, p.clone().add(new THREE.Vector3(0, 0.03, 0)), target, tm, { wrapR: 0.025 }); springs.push(td); organs.push(...td.meshes);
    });
    const fp = cv.getPointAt(0.5), petal = new THREE.Shape(); for (let k = 0; k <= 10; k++) { const a = (k / 10) * Math.PI * 2, r = k % 2 ? 0.04 : 0.11; const x = Math.cos(a) * r, y = Math.sin(a) * r; if (!k) petal.moveTo(x, y); else petal.lineTo(x, y); }
    const fl = new THREE.Mesh(new THREE.ShapeGeometry(petal), new THREE.MeshStandardMaterial({ color: 0xf2c531, side: THREE.DoubleSide, roughness: 0.6 })); fl.position.copy(fp).add(new THREE.Vector3(0.12, 0.05, 0.12)); fl.lookAt(fl.position.clone().add(new THREE.Vector3(0.4, 0.4, 1))); body.add(fl);
  } else if (id === 'pad') {
    const wz = -0.25; support = wall(wz); g.add(support);
    const sm = mat(0x6a5236, { roughness: 0.8 }), tm = mat(0x9a6a3a, { roughness: 0.7 });
    const pts = Array.from({ length: 8 }, (_, i) => new THREE.Vector3(-0.2 + Math.sin(i * 1.1) * 0.25, TOP + 0.05 + (i / 7) * (H - 0.5), wz + 0.07));
    const st = tube(pts, 0.028, sm, 120); body.add(st);
    const cv = st.userData.curve, padMat = mat(0xb5793d, { roughness: 0.5 });
    [0.15, 0.32, 0.5, 0.68, 0.86].forEach((t, i) => {
      const p = cv.getPointAt(t), side = i % 2 ? 1 : -1;
      const lf = addLeaf(body, tex.pad(), p, new THREE.Vector3(side * 0.7, 0, 1), { w: 0.85, h: 0.85, petiole: 0.4, lift: 0.55, stemMat: mat(0x8a4a3a) }); if (i === 2) dropLeaf = lf;
      for (let k = 0; k < 3; k++) { const e = new THREE.Vector3(p.x - side * (0.12 + k * 0.07), p.y + 0.06 + (k - 1) * 0.08, wz + 0.005); const br = tube([p, p.clone().lerp(e, 0.5).add(new THREE.Vector3(0, 0, 0.03)), e], 0.006, tm, 10); body.add(br); organs.push(br);
        const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.012, 14), padMat); pad.rotation.x = Math.PI / 2; pad.position.copy(e); g.add(pad); organs.push(pad); }
    });
  } else {
    support = new THREE.Group(); for (const x of [-0.25, 0.25]) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, H + 0.4, 6), mat(0xf0ead8)); s.position.set(x, TOP + (H + 0.4) / 2, -0.2); support.add(s); } const bar = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.05, 0.05), mat(0x8a6a44)); bar.position.set(0, TOP + H + 0.4, -0.2); support.add(bar); g.add(support);
    const sm = mat(0x4f8a6c, { roughness: 0.45 }), tm = mat(0x5f9a62, { roughness: 0.5 });
    const pts = Array.from({ length: 7 }, (_, i) => new THREE.Vector3(Math.sin(i * 0.9) * 0.06, TOP + 0.05 + (i / 6) * (H - 0.6), 0.05));
    const st = tube(pts, 0.02, sm, 100); body.add(st);
    const cv = st.userData.curve;
    [0.2, 0.45, 0.7].forEach((t, i) => {
      const p = cv.getPointAt(t), side = i % 2 ? 1 : -1, d = new THREE.Vector3(side, 0, 0.5).normalize();
      for (const s of [-1, 1]) addLeaf(body, tex.stipule(), p, new THREE.Vector3(s * 0.8, 0, 0.6), { w: 0.42, h: 0.45, petiole: 0.02, lift: 0.5, stemMat: sm });
      const rach = [p, p.clone().addScaledVector(d, 0.35).add(new THREE.Vector3(0, 0.12, 0)), p.clone().addScaledVector(d, 0.7).add(new THREE.Vector3(0, 0.3, 0))];
      body.add(tube(rach, 0.009, sm, 12));
      const rc = new THREE.CatmullRomCurve3(rach);
      [0.35, 0.75].forEach((u, j) => { const q = rc.getPointAt(u); for (const s of [-1, 1]) { const lf = addLeaf(body, tex.leaflet(), q, new THREE.Vector3(-d.z * s, 0, d.x * s).add(d.clone().multiplyScalar(0.4)), { w: 0.32, h: 0.5, petiole: 0.03, lift: 0.4, stemMat: sm }); if (i === 0 && j === 1 && s === 1) dropLeaf = lf; } });
      const tip = rach[2], stringX = side < 0 ? -0.25 : 0.25;
      for (let k = 0; k < 2; k++) { const td = tendril(body, tip, new THREE.Vector3(stringX, tip.y + 0.25 + k * 0.12, -0.19), tm, { coils: 3, wrapR: 0.02 }); springs.push(td); organs.push(...td.meshes); }
    });
    const fp = cv.getPointAt(0.86), wm = new THREE.MeshPhysicalMaterial({ color: 0xfbf7f2, roughness: 0.5, side: THREE.DoubleSide, sheen: 0.4 });
    const banner = new THREE.Mesh(new THREE.CircleGeometry(0.16, 24), wm); banner.position.copy(fp).add(new THREE.Vector3(0.18, 0.1, 0.12)); banner.lookAt(banner.position.clone().add(new THREE.Vector3(0.5, 0.2, 1))); body.add(banner);
    for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 10), wm); w.scale.set(1, 0.6, 1.4); w.position.copy(banner.position).add(new THREE.Vector3(0.02 * s, -0.05, 0.08)); body.add(w); }
    body.add(tube([fp, banner.position], 0.008, sm, 6));
  }
  organs.forEach((o) => { o.userData.mat0 = o.material; });
  g.userData = { body, organs, springs, dropLeaf, support };
  return g;
}

const SPECS = [
  { id: 'twine', no: '①', name: '막대를 감는 덩굴', hint: '줄기가 막대를 빙빙 감음, 심장 모양 잎, 보라 나팔꽃', place: 'A', cm: TRAITS.twine.cm, drawAs: '옆에서 본 모습(감은 방향이 보이게)',
    think: ['위에서 내려다보면 줄기가 어느 방향으로 감았나요? 「위에서 본 모습」으로 확인해 보세요.', '무엇으로 붙잡고 올라가나요? 덩굴손이 있나요?', '잎 모양과 꽃 모양을 말로 설명해 보세요.'],
    notes: { pull: '살짝 당겨도 줄기가 막대를 감고 있어 거의 빠지지 않아요. 덩굴손은 없어요 — 줄기 자체가 막대를 감고 올라가요.', drop: '물방울이 잎에 닿자 넓게 퍼져서 잎이 젖었어요.', bend: `줄기 토막을 구부려 보니 「③ 잘 휜다」까지 휘었어요(약 ${FLEX_DEG[3]}°). 놓으면 천천히 되돌아와요.` } },
  { id: 'tendril', no: '②', name: '덩굴손이 감기는 덩굴', hint: '용수철 모양 덩굴손, 손바닥 모양 꺼칠한 잎, 노란 별 모양 꽃', place: 'A', cm: TRAITS.tendril.cm, drawAs: '옆에서 본 모습(덩굴손을 크게)',
    think: ['덩굴손은 어디에서 나오나요? 잎과 어떤 자리에 있나요?', '덩굴손 가운데가 용수철처럼 감긴 까닭은 무엇일까요? 「살짝 당겨 보기」로 확인해요.', '잎과 줄기를 만지면 어떤 느낌일까요?'],
    notes: { pull: '당기니 덩굴손의 용수철 부분이 늘어났다가 놓으면 다시 줄어들어요. 끝은 그물을 감은 채 풀리지 않아요.', drop: '거친 털이 많은 잎에 물방울이 퍼지며 스며들었어요.', bend: `굵은 줄기를 구부려 보니 「② 조금 휜다」(약 ${FLEX_DEG[2]}°)에서 더 휘지 않았어요.` } },
  { id: 'pad', no: '③', name: '벽에 붙는 덩굴', hint: '덩굴손 끝 동그란 빨판, 세 갈래 반짝이는 잎', place: 'B', cm: TRAITS.pad.cm, drawAs: '옆에서 본 모습(빨판을 확대)',
    think: ['돌담처럼 감을 것이 없는 곳에서는 무엇으로 붙어 있을까요?', '덩굴손 끝을 돋보기로 보세요. 어떤 모양인가요?', '잎 겉이 반짝이는 것과 물방울은 어떤 관계가 있을까요?'],
    notes: { pull: '살짝 당겨도 덩굴손 끝의 작은 빨판이 벽에 꽉 붙어 거의 떨어지지 않아요. 억지로 떼면 빨판 자국이 벽에 남을 것 같아요.', drop: '반짝이는 잎에 물방울이 동그랗게 맺혔다가 또르르 굴러떨어졌어요.', bend: `줄기 아래쪽은 나무처럼 단단해서 「① 거의 안 휜다」(약 ${FLEX_DEG[1]}°)였어요.` } },
  { id: 'hook', no: '④', name: '잔가시로 걸리는 덩굴', hint: '아래로 굽은 잔가시, 깊게 갈라진 꺼칠한 잎', place: 'A', cm: TRAITS.hook.cm, drawAs: '옆에서 본 모습(잔가시를 확대)',
    think: ['①처럼 막대를 감았나요? 위에서 보면 감은 방향이 ①과 같은가요?', '줄기의 잔가시는 어느 쪽으로 굽어 있나요? 그 방향이면 무엇에 좋을까요?', '잎은 몇 갈래로 갈라졌나요?'],
    notes: { pull: '당기면 아래로 굽은 잔가시가 막대에 걸려 막대까지 흔들려요. 아래로는 잘 미끄러지지 않아요.', drop: '털이 많은 꺼칠한 잎에 물방울이 퍼졌어요.', bend: `줄기 토막이 「③ 잘 휜다」(약 ${FLEX_DEG[3]}°)까지 휘었어요. 잔가시 때문에 손이 따끔해요 — 장갑을 껴요.` } },
  { id: 'leaftip', no: '⑤', name: '잎 끝이 덩굴손인 덩굴', hint: '겹잎 끝의 가는 덩굴손, 큰 턱잎, 흰 나비 모양 꽃', place: 'A', cm: TRAITS.leaftip.cm, drawAs: '옆에서 본 모습(잎 한 장을 크게)',
    think: ['덩굴손이 ②와 다른 자리에서 나와요. 어디인가요?', '잎자루 밑의 큰 잎 같은 것(턱잎)과 작은 잎을 세어 보세요.', '물방울을 떨어뜨리면 ③과 같을까요, ①과 같을까요?'],
    notes: { pull: '당기니 잎 끝 덩굴손이 조금 늘어났다가 다시 감겨요. 끈을 감은 끝은 풀리지 않아요.', drop: '청록색 잎에 물방울이 동그랗게 맺혔다가 굴러떨어졌어요. 잎이 거의 젖지 않았어요.', bend: `가는 줄기가 「④ 아주 잘 휜다」(${FLEX_DEG[4]}°가 넘게)까지 휘었어요. 꺾이지 않고 둥글게 휘어요.` } },
];
export const SPECIMENS = SPECS.map((s) => () => s);
export const VIEWS = { angle: { theta: 0.55, phi: 1.12, name: '비스듬히 앞에서' }, top: { theta: 0, phi: 0.12, name: '위에서 본 모습(감은 방향)' }, side: { theta: 0, phi: 1.42, name: '옆에서 본 모습' } };
export const TOOLS = [{ id: 'ruler', name: '📏 자 대기' }, { id: 'climb', name: '🎨 붙잡는 부분 칠하기' }];

function habitat(place) {
  const P = PLACES[place], g = new THREE.Group(), R = rng(place === 'A' ? 81 : 82), d = new THREE.Object3D(), col = new THREE.Color();
  const st = soilTex('vine-ground:' + place, place === 'A' ? '#5d5034' : '#6a6050', 9); st.repeat.set(5, 5);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(5.4, 48), new THREE.MeshStandardMaterial({ map: st, roughness: 1 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; g.add(ground);
  const n = 260, blade = new THREE.InstancedMesh(new THREE.ConeGeometry(0.03, 1, 4).translate(0, 0.5, 0), mat(0x6f9a3a, { roughness: 0.8 }), n);
  for (let i = 0; i < n; i++) { const a = Math.PI * (1.05 + R() * 0.9), rr = 2.7 + Math.sqrt(R()) * 2.3; d.position.set(Math.cos(a) * rr, 0, Math.sin(a) * rr); d.rotation.set((R() - 0.5) * 0.4, R() * 3, (R() - 0.5) * 0.4); d.scale.set(1, 0.3 + R() * 0.7, 1); d.updateMatrix(); blade.setMatrixAt(i, d.matrix); blade.setColorAt(i, col.setHSL(0.25 + R() * 0.05, 0.45, 0.3 + R() * 0.15)); }
  g.add(blade);
  const tag = label(`${P.name} · ${P.where}`, { size: 0.3 }); tag.position.set(-DISH_R - 0.3, TOP + H + 0.7, 0.2); g.add(tag);
  const dish = new THREE.Mesh(new THREE.BoxGeometry(DISH_R * 2, DISH_H, DISH_R * 1.3), glossMat(0xfafafa, { roughness: 0.3 })); dish.position.y = DISH_H / 2; dish.receiveShadow = true; g.add(dish);
  g.traverse((o) => { o.userData.noFrame = true; });
  return g;
}

// 휘는 정도 재기 판: 반원 눈금(①~④ 칸) + 아래를 집은 줄기 토막. 토막은 FLEX_DEG까지 휜다.
const gaugeTex = () => canvasTex('vine:gauge', 512, 512, (c, w) => {
  const cx = 40, cy = w - 40, R = w - 80; c.clearRect(0, 0, w, w);
  const cols = ['#e8f1fb', '#d3e4f6', '#bcd5f0', '#a4c5ea'], edges = [0, 30, 60, 90, 125];
  for (let i = 0; i < 4; i++) { c.fillStyle = cols[i]; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R, -Math.PI / 2 + (edges[i] * Math.PI) / 180, -Math.PI / 2 + (edges[i + 1] * Math.PI) / 180); c.closePath(); c.fill(); c.strokeStyle = '#3b4a6b'; c.lineWidth = 3; c.stroke(); }
  c.fillStyle = '#1f2a44'; c.font = 'bold 54px Pretendard, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  ['①', '②', '③', '④'].forEach((t, i) => { const a = -Math.PI / 2 + (((edges[i] + edges[i + 1]) / 2) * Math.PI) / 180; c.fillText(t, cx + Math.cos(a) * R * 0.78, cy + Math.sin(a) * R * 0.78); });
});
function bendRig(stemCol) {
  const g = new THREE.Group(), S = 1.3;
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(S, S), new THREE.MeshBasicMaterial({ map: gaugeTex(), transparent: true, side: THREE.DoubleSide })); plate.position.set(S / 2 - S * 40 / 512, S / 2 - S * 40 / 512, -0.02); g.add(plate);
  const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.1), mat(0x555a66)); clamp.position.set(0, -0.02, 0); g.add(clamp);
  const m = mat(stemCol, { roughness: 0.6 }); let piece = null;
  const setAngle = (deg) => { if (piece) { g.remove(piece); piece.geometry.dispose(); } const L = S * 0.78, th = (deg * Math.PI) / 180, pts = []; for (let i = 0; i <= 16; i++) { const s = i / 16, a = th * s; pts.push(th < 1e-3 ? new THREE.Vector3(0, L * s, 0.01) : new THREE.Vector3((L / th) * (1 - Math.cos(a)), (L / th) * Math.sin(a), 0.01)); } piece = tube(pts, 0.025, m, 24); g.add(piece); };
  setAngle(0); g.userData.setAngle = setAngle; g.visible = false; return g;
}

export function mountSpecimen(stage, make) {
  stage.clear();
  const spec = make(), plant = buildPlant(spec.id), base = new THREE.Group(); stage.root.add(base);
  base.add(habitat(spec.place)); base.add(plant);
  const Ud = plant.userData, Tr = TRAITS[spec.id];
  const rl = ruler(spec.cm / H, Math.ceil(spec.cm * 1.1)); rl.rotation.z = Math.PI / 2; rl.position.set(0.75, TOP + 0.02, 0.45); rl.visible = false; base.add(rl);
  const rig = bendRig({ twine: 0x7a8f3e, tendril: 0x5c8a3a, pad: 0x6a5236, hook: 0x5f7f34, leaftip: 0x4f8a6c }[spec.id]); rig.position.set(1.15, TOP + 0.08, 0.7); rig.rotation.y = -0.45; base.add(rig);
  const drop = new THREE.Mesh(new THREE.SphereGeometry(0.07, 24, 16), new THREE.MeshPhysicalMaterial({ color: 0xcfe8ff, roughness: 0.05, transmission: 0.6, transparent: true, opacity: 0.85, clearcoat: 1 })); drop.visible = false; base.add(drop);
  const pullAmt = { twine: 0.05, tendril: 0.22, pad: 0.02, hook: 0.05, leaftip: 0.18 }[spec.id];
  const own = {
    pull: { name: '🤏 살짝 당겨 보기', dur: 4, step: (t) => {
      const o = Math.sin(Math.PI * clamp01(t)); Ud.body.position.z = pullAmt * o;
      Ud.springs.forEach((s) => { s.spring.scale.y = 1 + (pullAmt / Math.max(0.1, s.L * 0.6)) * 2.2 * o; s.rest.position.y = s.L * 0.6 * s.spring.scale.y; });
      if (spec.id === 'hook') Ud.support.rotation.x = 0.05 * o * Math.sin(t * 40);
    } },
    drop: { name: '💧 잎에 물방울 떨어뜨리기', dur: 4.5, step: (t) => {
      const lf = Ud.dropLeaf; drop.visible = t > 0.01 && t < 0.99; if (!lf || !drop.visible) return;
      lf.updateMatrixWorld(true); const [w, h] = lf.userData.mid, at = lf.localToWorld(new THREE.Vector3(0, h * 0.45, 0.05)), nrm = new THREE.Vector3(0, 0, 1).transformDirection(lf.matrixWorld);
      if (nrm.y < 0) nrm.negate();
      const atLocal = base.worldToLocal(at.clone()), up = clamp01(t / 0.3);
      if (t < 0.3) { drop.position.copy(atLocal).add(new THREE.Vector3(0, 1.2 * (1 - up * up), 0)); drop.scale.setScalar(1); return; }
      const k = clamp01((t - 0.3) / 0.25);
      if (Tr.water === 'bead') { const roll = clamp01((t - 0.6) / 0.35); drop.scale.set(1.05, 0.85, 1.05); drop.position.copy(atLocal).addScaledVector(nrm, 0.05).add(new THREE.Vector3(0, -roll * 0.9, 0)).addScaledVector(new THREE.Vector3(nrm.x, 0, nrm.z).normalize(), roll * 0.35); }
      else { drop.scale.set(1 + 1.6 * k, Math.max(0.12, 1 - 0.88 * k), 1 + 1.6 * k); drop.position.copy(atLocal).addScaledVector(nrm, 0.01 + 0.04 * (1 - k)); drop.material.opacity = 0.85 - 0.35 * k; }
    } },
    bend: { name: '↪ 줄기 토막 구부려 보기', dur: 4, step: (t) => { rig.visible = true; rig.userData.setAngle(FLEX_DEG[Tr.flex] * ease.io(clamp01(t / 0.7))); } },
  };
  const actions = {};
  for (const k of Object.keys(spec.notes)) actions[k] = { ...own[k], note: spec.notes[k] };
  let running = null;
  const finish = () => { if (!running) return; running.a.step(1); running = null; };
  stage.update = (dt) => { if (!running) return; running.t += dt / running.a.dur; running.a.step(clamp01(running.t)); if (running.t >= 1) finish(); };
  const api = {
    spec,
    actions: () => Object.entries(actions).map(([id, a]) => ({ id, name: a.name, env: false })),
    run(id) { const a = actions[id]; if (!a) return null; finish(); if (id !== 'bend') rig.visible = false; drop.material.opacity = 0.85; running = { a, t: 0 }; stage._needFit = true; return a.note; },
    setView(id) { const v = VIEWS[id] || VIEWS.angle; stage.setView({ theta: v.theta, phi: v.phi, dist: 9, target: [0, H / 2, 0] }); },
    toggle(what, on) {
      if (what === 'ruler') rl.visible = on;
      if (what === 'climb') { const red = mat(RED, { roughness: 0.5 }); Ud.organs.forEach((o) => { o.material = on ? red : o.userData.mat0; }); }
      stage._needFit = true;
    },
    toolNote: (what) => what === 'climb' ? `붙잡고 오르는 부분(${Tr.organ})을 빨갛게 칠했어요. 어디에서 나와서 무엇을 붙잡고 있나요?` : '',
    dispose() { finish(); },
  };
  api.setView('angle');
  return api;
}
export const _specs = SPECS;
export const _perCm = PER_CM;
