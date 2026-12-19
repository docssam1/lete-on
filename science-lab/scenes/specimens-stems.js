// 자연관찰 연습 표본 — 「나무와 풀의 줄기 — 겉면과 자른 면」(대회 날 현장 관찰).
// 기출 꼴: 나무 줄기 2종과 풀 줄기 2종의 겉면·단면을 관찰하고, 나무끼리·풀끼리·나무와 풀의 공통점과 차이점을 쓴다
//   (제27회 자연관찰탐구 전국대회 초등 과제 꼴만 참고, 글과 수는 새로 정함).
// 장소 A = 공원 산책로 옆, 가지치기한 나뭇가지를 쌓아 둔 곳 / 장소 B = 같은 공원 화단 가장자리 풀밭.
// 표본 4종(토막): ① 껍질이 거칠고 두껍게 일어나는 나무 가지(나이테 간격이 고름, 송진처럼 끈끈한 방울)
//   ② 껍질이 매끈하고 얇은 나무 가지(가로로 짧은 점 줄무늬, 나이테 간격이 안쪽은 넓고 바깥은 좁음)
//   ③ 네모난 풀 줄기(모서리마다 굵은 줄, 털, 속이 하얗게 차 있음) ④ 둥근 풀 줄기(마디가 있고 마디 사이는 속이 빔).
// 사실: 나무 줄기는 해마다 굵어지며 둥근 무늬(나이테)가 하나씩 생기고, 풀 줄기에는 나이테가 없다.
// 모형은 코드로 만든 것이다(특정 종을 그대로 본뜨지 않음). 값(지름·나이테 수·껍질 두께)은 모형 값이고 예시 보고서와 테스트가 같은 값을 쓴다.
import { THREE, mat, glossMat, label, clamp01, ease, roundedBoxGeometry } from './_kit.js';
import { canvasTex, soilTex, rng } from './_organic.js';
import { ruler } from './specimens-insects.js';

const DISH_R = 2.3, DISH_H = 0.12, TOP = DISH_H;
// 모형 값: 길이·지름(cm), 껍질 두께(mm), 나이테(안쪽부터 각 폭, mm) — 예시 보고서 표·글이 이 값을 그대로 쓴다
export const MEAS = {
  bark: { kind: '나무', len: 8, d: 3.2, barkMm: 4, rings: [1.7, 1.6, 1.6, 1.5, 1.6, 1.5, 1.5], pith: 1, hollow: false, shape: '원' },
  smooth: { kind: '나무', len: 8, d: 2.4, barkMm: 1, rings: [3, 2.5, 2, 1.5, 1], pith: 1, hollow: false, shape: '원' },
  square: { kind: '풀', len: 10, d: 0.6, barkMm: 0, rings: [], pith: 0, hollow: false, shape: '네모' },
  hollow: { kind: '풀', len: 10, d: 0.5, barkMm: 0, rings: [], pith: 0, hollow: true, shape: '원' },
};
export const PLACES = {
  A: { id: 'A', name: '장소 A', where: '공원 산책로 옆, 가지치기한 나뭇가지를 쌓아 둔 곳' },
  B: { id: 'B', name: '장소 B', where: '같은 공원 화단 가장자리 풀밭' },
};

const U = 3.2;
const keepCol = (m) => { m.userData.c0 = m.color.getHex(); return m; };

// ── 질감 ──
// 거친 껍질: 세로로 갈라진 두꺼운 판(어두운 틈 + 밝은 판 가장자리)
const roughBark = () => canvasTex('stem:roughbark', 512, 256, (c, w, h) => {
  c.fillStyle = '#6a4e32'; c.fillRect(0, 0, w, h); const r = rng(21);
  for (let i = 0; i < 400; i++) { const k = 0.7 + r() * 0.5; c.fillStyle = `rgba(${Math.round(110 * k)},${Math.round(84 * k)},${Math.round(56 * k)},0.5)`; c.fillRect(r() * w, r() * h, 6 + r() * 14, 10 + r() * 30); }
  const wander = (x0, y0, len, lw, col) => { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); let x = x0; c.moveTo(x, y0); for (let y = y0; y <= y0 + len; y += 8) { x += (r() - 0.5) * 7; c.lineTo(x, y); } c.stroke(); };
  for (let i = 0; i < 46; i++) { const x = r() * w, y = r() * h - 40, len = 60 + r() * 200; wander(x, y, len, 3 + r() * 5, 'rgba(26,15,6,0.9)'); wander(x + 6, y + 4, len * 0.8, 2, 'rgba(190,160,120,0.35)'); }
  for (let i = 0; i < 30; i++) { const y = r() * h, x = r() * w; c.strokeStyle = 'rgba(26,15,6,0.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 8 + r() * 18, y + (r() - 0.5) * 6); c.stroke(); }
}, { repeat: true });
// 매끈한 껍질: 붉은 밤색 + 둘레 방향으로 짧은 점 줄무늬(질감 가로 = 줄기 둘레, 세로 = 줄기 길이)
const smoothBark = () => canvasTex('stem:smoothbark', 512, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#7a3e30'); g.addColorStop(0.5, '#8d4a38'); g.addColorStop(1, '#6e3628'); c.fillStyle = g; c.fillRect(0, 0, w, h); const r = rng(22);
  for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(220,190,150,${0.5 + r() * 0.3})`; c.fillRect(r() * w, r() * h, 14 + r() * 16, 3 + r() * 3); }
  for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(r() * w, 0, 2, h); }
}, { repeat: true });
// 풀 줄기 겉: 초록 + 세로 줄
const herbSkin = (key, base, line) => canvasTex(key, 256, 128, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); const r = rng(23); c.strokeStyle = line; for (let i = 0; i < 18; i++) { c.lineWidth = 1 + r() * 2; const y = r() * h; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y + (r() - 0.5) * 4); c.stroke(); } }, { repeat: true });

// 자른 면(원형): 바깥 껍질 → 나무 → 나이테(안쪽부터 폭 mm) → 가운데 심. colored면 나이테를 한 칸씩 번갈아 칠한다
function treeFace(id, M, colored) {
  return canvasTex(`stem:face:${id}:${colored ? 1 : 0}`, 512, 512, (c, w) => {
    const cx = w / 2, R = w * 0.48, mmPx = R / (M.d * 5), r = rng(id === 'bark' ? 31 : 32);
    c.fillStyle = id === 'bark' ? '#4a3420' : '#6e3628'; c.beginPath(); c.arc(cx, cx, R, 0, Math.PI * 2); c.fill();
    if (id === 'bark') for (let i = 0; i < 40; i++) { const a = r() * Math.PI * 2; c.strokeStyle = 'rgba(20,10,0,0.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx + Math.cos(a) * R, cx + Math.sin(a) * R); c.lineTo(cx + Math.cos(a) * (R - M.barkMm * mmPx * 0.8), cx + Math.sin(a) * (R - M.barkMm * mmPx * 0.8)); c.stroke(); }
    const Rw = R - M.barkMm * mmPx;
    c.fillStyle = id === 'bark' ? '#e7cf9a' : '#e6c8a2'; c.beginPath(); c.arc(cx, cx, Rw, 0, Math.PI * 2); c.fill();
    let rad = M.pith * mmPx; const edges = [];
    for (const wmm of M.rings) { rad += wmm * mmPx; edges.push(rad); }
    if (colored) for (let i = edges.length - 1; i >= 0; i--) { c.fillStyle = i % 2 ? '#f6e3b2' : '#f2b25a'; c.beginPath(); c.arc(cx, cx, edges[i], 0, Math.PI * 2); c.fill(); }
    edges.forEach((e, i) => { c.strokeStyle = 'rgba(120,70,30,0.95)'; c.lineWidth = 4 + (i % 2); c.beginPath(); for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.05) { const wob = 1 + Math.sin(a * 3 + i) * 0.012; const x = cx + Math.cos(a) * e * wob, y = cx + Math.sin(a) * e * wob; if (a === 0) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke(); });
    c.fillStyle = '#7a5530'; c.beginPath(); c.arc(cx, cx, M.pith * mmPx, 0, Math.PI * 2); c.fill();
    if (id === 'bark') { c.fillStyle = 'rgba(250,210,120,0.9)'; for (let i = 0; i < 6; i++) { const a = r() * Math.PI * 2, d = Rw * (0.5 + r() * 0.4); c.beginPath(); c.arc(cx + Math.cos(a) * d, cx + Math.sin(a) * d, 5, 0, Math.PI * 2); c.fill(); } }
  });
}
// 풀 줄기 자른 면: ③ 네모(모서리 굵은 점 4 + 가장자리 작은 점, 속은 하얗게 참) / ④ 둥근 고리(벽에 작은 점, 속은 빔)
function herbFace(id, colored) {
  return canvasTex(`stem:face:${id}:${colored ? 1 : 0}`, 512, 512, (c, w) => {
    const cx = w / 2, dot = colored ? '#d0342c' : '#3e6a2a';
    if (id === 'square') {
      const s = w * 0.86, x0 = cx - s / 2; c.fillStyle = '#4f8a36'; c.beginPath(); c.roundRect(x0, x0, s, s, 40); c.fill();
      c.fillStyle = '#f4f6e8'; c.beginPath(); c.roundRect(x0 + 34, x0 + 34, s - 68, s - 68, 26); c.fill();
      c.fillStyle = dot; for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { c.beginPath(); c.arc(x0 + 50 + a * (s - 100), x0 + 50 + b * (s - 100), 22, 0, Math.PI * 2); c.fill(); }
      for (let i = 0; i < 4; i++) for (let k = 1; k < 4; k++) { const t = k / 4, side = [[t, 0], [1, t], [t, 1], [0, t]][i]; c.beginPath(); c.arc(x0 + 44 + side[0] * (s - 88), x0 + 44 + side[1] * (s - 88), 9, 0, Math.PI * 2); c.fill(); }
    } else {
      const R = w * 0.48; c.fillStyle = '#5c9a3c'; c.beginPath(); c.arc(cx, cx, R, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#2a3a22'; c.beginPath(); c.arc(cx, cx, R * 0.72, 0, Math.PI * 2); c.fill();
      c.fillStyle = dot; for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; c.beginPath(); c.arc(cx + Math.cos(a) * R * 0.86, cx + Math.sin(a) * R * 0.86, 9, 0, Math.PI * 2); c.fill(); }
    }
  });
}

// ── 토막 만들기 ── 줄기 축은 x. 두 반쪽(왼·오른쪽)을 가운데 축에 매달아 구부릴 수 있게 한다.
// 돌려주는 것: g.userData = { L, halves:[왼, 오], caps:[끝 자른 면 재질…], faces:{plain, colored}, top, disc(잘라 보는 얇은 판) }
function halfCyl(r, len, side, face, hollow) {
  const h = new THREE.Group();
  if (hollow) {
    const outer = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 28, 1, true), side), inner = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.72, r * 0.72, len, 28, 1, true), mat(0x3e5a2e, { side: THREE.BackSide }));
    [outer, inner].forEach((m) => { m.rotation.z = Math.PI / 2; m.position.x = len / 2; m.castShadow = true; h.add(m); });
    const cap = new THREE.Mesh(new THREE.RingGeometry(r * 0.72, r, 28), face); cap.rotation.y = Math.PI / 2; cap.position.x = len; h.add(cap); h.userData.cap = cap;
  } else {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 32), [side, face, face]); m.rotation.z = -Math.PI / 2; m.position.x = len / 2; m.castShadow = true; h.add(m); h.userData.cap = m;
  }
  return h;
}
function buildPiece(id) {
  const M = MEAS[id], g = new THREE.Group(), L = U, r = (M.d / 2) * (L / M.len), y = Math.max(r, 0.12) + 0.02;
  const tree = M.kind === '나무';
  const faces = tree ? { plain: treeFace(id, M, false), colored: treeFace(id, M, true) } : { plain: herbFace(id, false), colored: herbFace(id, true) };
  const faceMat = new THREE.MeshStandardMaterial({ map: faces.plain, roughness: 0.8 });
  let sideMat;
  if (id === 'bark') { const t = roughBark(); t.repeat.set(1.5, 1); sideMat = new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }); }
  else if (id === 'smooth') { const t = smoothBark(); t.repeat.set(1, 1); sideMat = new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.45, clearcoat: 0.3 }); }
  else sideMat = new THREE.MeshStandardMaterial({ map: herbSkin('stem:skin:' + id, id === 'square' ? '#5a9638' : '#7aa84a', 'rgba(20,50,10,0.35)'), roughness: 0.6 });
  const halves = [-1, 1].map((s) => {
    const pivot = new THREE.Group(); pivot.position.set(0, y, 0); g.add(pivot);
    let h;
    if (id === 'square') {
      h = new THREE.Group(); const b = new THREE.Mesh(roundedBoxGeometry(L / 2, r * 2, r * 2, r * 0.35), [sideMat, sideMat, sideMat, sideMat, sideMat, sideMat]); b.position.x = L / 4; b.castShadow = true; h.add(b);
      const cap = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), faceMat); cap.rotation.y = Math.PI / 2; cap.position.x = L / 2 + 0.002; h.add(cap); h.userData.cap = cap;
      for (const [dy, dz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const rib = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.16, r * 0.16, L / 2, 8), mat(0x3f7a2c, { roughness: 0.6 })); rib.rotation.z = Math.PI / 2; rib.position.set(L / 4, dy * r * 0.82, dz * r * 0.82); h.add(rib); }
      const R = rng(40 + s), hairs = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.004, 0.006, r * 0.6, 4), mat(0xe8f0d8), 60), d = new THREE.Object3D();
      for (let i = 0; i < 60; i++) { const side = Math.floor(R() * 4), u = (R() - 0.5) * 1.6 * r; const n = [[0, 1], [0, -1], [1, 0], [-1, 0]][side]; d.position.set(R() * L / 2, n[0] * r + (n[0] ? 0 : u), n[1] * r + (n[1] ? 0 : u)); d.rotation.set(n[1] ? Math.PI / 2 * n[1] : 0, 0, n[0] ? 0 : -Math.PI / 2 * n[0]); d.translateY(r * 0.3); d.updateMatrix(); hairs.setMatrixAt(i, d.matrix); }
      h.add(hairs);
    } else h = halfCyl(r, L / 2, sideMat, faceMat, M.hollow);
    if (s < 0) h.rotation.y = Math.PI;
    pivot.add(h); pivot.userData.cap = h.userData.cap; return pivot;
  });
  // ④ 마디: 가운데(구부리는 축)에 살짝 굵은 띠와 줄기를 감싼 잎집
  if (id === 'hollow') {
    const node = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.18, r * 1.18, r * 0.9, 24), mat(0x9ab85a, { roughness: 0.5 })); node.rotation.z = Math.PI / 2; node.position.set(0, y, 0); g.add(node);
    const sheath = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.32, r * 1.22, L * 0.34, 24, 1, true, 0, Math.PI * 1.7), mat(0x86a84c, { side: THREE.DoubleSide, roughness: 0.6 })); sheath.rotation.z = Math.PI / 2; sheath.position.set(-L * 0.19, y, 0); g.add(sheath);
  }
  // ① 송진 같은 방울(끈끈함), ② 가로 점 줄무늬는 질감에
  if (id === 'bark') { const R = rng(41); for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.05 + R() * 0.03, 12, 10), new THREE.MeshPhysicalMaterial({ color: 0xf3c96a, roughness: 0.05, transmission: 0.4, clearcoat: 1, transparent: true, opacity: 0.9 })); const a = 0.6 + R() * 1.4; b.position.set((R() - 0.5) * L * 0.8, y + Math.cos(a) * r, Math.sin(a) * r); g.add(b); } }
  // 잘라 보는 얇은 판: 끝에서 떼어 위로 들어 올려 자른 면을 보인다
  const disc = new THREE.Group(), discFace = new THREE.MeshStandardMaterial({ map: faces.plain, roughness: 0.7, side: THREE.DoubleSide, alphaTest: 0.5 });
  if (M.hollow) { const ring = new THREE.Mesh(new THREE.RingGeometry(r * 0.72, r, 32), discFace); disc.add(ring); }
  else if (id === 'square') { const p = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), discFace); disc.add(p); }
  else { const p = new THREE.Mesh(new THREE.CircleGeometry(r, 40), discFace); disc.add(p); const rim = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.03, 40, 1, true), sideMat); rim.rotation.x = Math.PI / 2; disc.add(rim); }
  disc.visible = false; g.add(disc);
  // 껍질 조각(나무만): 벗겨 보면 한쪽이 들려 나온다. ①은 두껍고, ②는 얇고 둘레 방향으로 말린다
  let peel = null;
  if (tree) {
    const t = M.barkMm / 10 * (L / M.len), pg = new THREE.Group(), arc = id === 'bark' ? 0.9 : 1.4, len = id === 'bark' ? L * 0.22 : L * 0.3;
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.004, r + 0.004, len, 16, 1, false, -arc / 2, arc), sideMat); shell.rotation.z = Math.PI / 2;
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(r - t, r - t, len, 16, 1, false, -arc / 2, arc), mat(id === 'bark' ? 0xc89a62 : 0x9be07a, { side: THREE.BackSide }));
    inner.rotation.z = Math.PI / 2; pg.add(shell, inner);
    const hinge = new THREE.Group(); hinge.position.set(L * 0.22, y + r, 0); pg.position.set(0, -r, 0); hinge.add(pg); g.add(hinge); peel = { hinge, len };
  }
  g.userData = { L, y, r, halves, faces, caps: halves.map((h) => h.userData.cap), faceMat, discFace, disc, peel, tree, M };
  return g;
}

const SPECS = [
  { id: 'bark', no: '①', name: '나무 가지 — 거친 껍질', hint: '갈라진 두꺼운 껍질, 끈끈한 노란 방울', place: 'A', cm: MEAS.bark.len, drawAs: '옆에서 본 겉면과 자른 면',
    think: ['겉면을 만지면 어떤 느낌일까요? 껍질은 얼마나 두꺼울까요?', '「얇게 잘라 보기」로 자른 면을 보세요. 둥근 줄은 몇 개인가요? 간격은 고른가요?', '노랗고 끈끈한 방울은 어디서 나왔을까요?'],
    notes: { cut: `끝을 얇게 잘라 자른 면을 들어 보였어요. 바깥에 두꺼운 껍질, 안쪽은 연한 노란 나무, 가운데 작은 심이 있고, 둥근 줄(나이테)이 ${MEAS.bark.rings.length}개 고르게 있어요. 자른 면에도 노란 방울이 몇 개 맺혀요.`, bend: '두 손으로 구부려도 거의 휘지 않아요. 단단하고, 더 힘을 주면 「뚝」 부러질 것 같아요.', peel: `껍질이 두꺼운 조각(약 ${MEAS.bark.barkMm} mm)으로 쉽게 들려요. 껍질 안쪽은 축축하고 밝은 갈색이에요.` } },
  { id: 'smooth', no: '②', name: '나무 가지 — 매끈한 껍질', hint: '붉은 밤색, 둘레를 따라 짧은 점 줄무늬', place: 'A', cm: MEAS.smooth.len, drawAs: '옆에서 본 겉면과 자른 면',
    think: ['겉면의 짧은 점 줄무늬는 어느 방향으로 나 있나요?', '자른 면의 둥근 줄 간격은 안쪽과 바깥쪽이 같은가요?', '①과 껍질 두께·벗겨지는 모양이 어떻게 다른가요?'],
    notes: { cut: `자른 면 가운데 심이 있고, 둥근 줄(나이테)이 ${MEAS.smooth.rings.length}개 있어요. 안쪽 줄 사이는 넓고 바깥으로 갈수록 좁아져요. 껍질은 아주 얇아요.`, bend: '①처럼 거의 휘지 않아요. 단단해요.', peel: `껍질이 아주 얇게(약 ${MEAS.smooth.barkMm} mm) 둘레 방향으로 말리며 벗겨져요. 바로 밑은 초록빛이에요.` } },
  { id: 'square', no: '③', name: '풀 줄기 — 네모난 줄기', hint: '모서리마다 굵은 줄, 잔털', place: 'B', cm: MEAS.square.len, drawAs: '옆에서 본 겉면과 자른 면(크게)',
    think: ['줄기를 돌려 보세요. 둥근가요, 모가 났나요? 모서리는 몇 개인가요?', '자른 면 속은 차 있나요, 비어 있나요? 둥근 줄(나이테)이 있나요?', '구부리면 나무 가지와 어떻게 다를까요?'],
    notes: { cut: '자른 면이 네모예요. 겉은 초록, 속은 하얗게 차 있고 모서리마다 작은 점이 모여 있어요. 둥근 줄(나이테)은 없어요.', bend: '나무 가지보다 잘 휘어요. 놓으면 조금 되돌아오고, 많이 구부리면 모서리 쪽이 꺾여요.', press: '손가락으로 꾹 누르면 초록 물이 배어 나와요. 줄기가 물을 많이 품고 있어요.' } },
  { id: 'hollow', no: '④', name: '풀 줄기 — 마디가 있는 둥근 줄기', hint: '가운데 볼록한 마디, 줄기를 감싼 잎', place: 'B', cm: MEAS.hollow.len, drawAs: '옆에서 본 겉면과 자른 면(크게)',
    think: ['볼록한 마디와 그 옆의 감싼 잎을 찾아보세요.', '자른 면 속은 어떤가요? ③과 무엇이 다른가요?', '속이 비어 있으면 가벼울까요, 잘 휠까요?'],
    notes: { cut: '자른 면이 둥근 고리 모양이에요. 겉벽은 얇고 속이 비어 있어요(빨대처럼). 벽에 작은 점이 고리 모양으로 늘어서 있어요. 둥근 줄(나이테)은 없어요.', bend: '아주 잘 휘어요. 놓으면 다시 곧게 펴져요. 많이 구부리면 납작하게 접혀요.', press: '누르면 속이 비어 납작해져요. 마디는 속이 막혀 있어 잘 눌리지 않아요.' } },
];
export const SPECIMENS = SPECS.map((s) => () => s);
export const VIEWS = { angle: { theta: 0.75, phi: 0.95, name: '비스듬히(자른 면이 보이게)' }, top: { theta: 0, phi: 0.25, name: '위에서 본 모습' }, side: { theta: 0, phi: 1.45, name: '옆에서 본 모습' } };
export const TOOLS = [{ id: 'ruler', name: '📏 자 대기' }, { id: 'rings', name: '🎨 자른 면 무늬 칠하기' }];

// 장소: A = 쌓아 둔 나뭇가지 더미와 흙길 / B = 화단 가장자리 풀밭
function habitat(place) {
  const P = PLACES[place], g = new THREE.Group(), R = rng(place === 'A' ? 51 : 52), d = new THREE.Object3D(), col = new THREE.Color();
  const st = soilTex('stem-ground:' + place, place === 'A' ? '#6a5438' : '#5a5236', 9); st.repeat.set(5, 5);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(5.4, 48), new THREE.MeshStandardMaterial({ map: st, roughness: 1 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; g.add(ground);
  const away = (rMin = 2.7) => { const a = Math.PI * (1.05 + R() * 0.9), rr = rMin + Math.sqrt(R()) * (5 - rMin); return [Math.cos(a) * rr, Math.sin(a) * rr]; };
  if (place === 'A') {
    const n = 26, logs = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.08, 0.1, 2.4, 8), mat(0x6a5236, { roughness: 0.9 }), n);
    for (let i = 0; i < n; i++) { const [x, z] = away(); d.position.set(x, 0.1 + (i % 4) * 0.15, z); d.rotation.set(Math.PI / 2, 0, R() * Math.PI); d.scale.set(0.7 + R() * 1.2, 0.6 + R() * 0.6, 0.7 + R() * 1.2); d.updateMatrix(); logs.setMatrixAt(i, d.matrix); logs.setColorAt(i, col.setHSL(0.08, 0.35, 0.25 + R() * 0.12)); }
    logs.castShadow = true; g.add(logs);
  } else {
    const n = 360, blade = new THREE.InstancedMesh(new THREE.ConeGeometry(0.03, 1, 4).translate(0, 0.5, 0), mat(0x6f9a3a, { roughness: 0.8 }), n);
    for (let i = 0; i < n; i++) { const [x, z] = away(2.6); d.position.set(x, 0, z); d.rotation.set((R() - 0.5) * 0.4, R() * 3, (R() - 0.5) * 0.4); d.scale.set(1, 0.4 + R() * 0.9, 1); d.updateMatrix(); blade.setMatrixAt(i, d.matrix); blade.setColorAt(i, col.setHSL(0.25 + R() * 0.05, 0.45, 0.3 + R() * 0.15)); }
    g.add(blade);
  }
  const tag = label(`${P.name} · ${P.where}`, { size: 0.3 }); tag.position.set(-DISH_R - 0.3, TOP + 1.0, 0.2); g.add(tag);
  const dish = new THREE.Mesh(new THREE.BoxGeometry(DISH_R * 2, DISH_H, DISH_R * 1.3), glossMat(0xfafafa, { roughness: 0.3 })); dish.position.y = DISH_H / 2; dish.receiveShadow = true; g.add(dish);
  g.traverse((o) => { o.userData.noFrame = true; });
  return g;
}

// 무대에 표본 하나를 올린다. 돌려주는 것: { spec, run(id), setView(id), toggle(id, on), actions() }
export function mountSpecimen(stage, make) {
  stage.clear();
  const spec = make(), piece = buildPiece(spec.id), base = new THREE.Group(); stage.root.add(base);
  base.add(habitat(spec.place));
  piece.position.y = TOP; base.add(piece);
  const Ud = piece.userData, rl = ruler(spec.cm / Ud.L, Math.ceil(spec.cm * 1.2)); rl.position.set(-Ud.L / 2, TOP + 0.02, Math.max(Ud.r, 0.15) + 0.35); rl.visible = false; base.add(rl);
  const bendMax = spec.id === 'hollow' ? 0.75 : spec.id === 'square' ? 0.4 : 0.04;
  const bend = (t) => { const o = t < 0.35 ? ease.io(t / 0.35) : t < 0.6 ? 1 : 1 - ease.io((t - 0.6) / 0.4); Ud.halves[0].rotation.z = -bendMax * o; Ud.halves[1].rotation.z = bendMax * o; if (spec.id === 'hollow') Ud.halves.forEach((h) => { h.scale.z = 1 - 0.35 * o * (t > 0.2 && t < 0.7 ? 1 : 0); }); };
  const own = {
    cut: { name: '✂ 얇게 잘라 보기', dur: 6, step: (t) => {
      const D = Ud.disc, on = t > 0.02 && t < 0.98; D.visible = on; if (!on) return;
      const up = t < 0.3 ? ease.io(t / 0.3) : t < 0.8 ? 1 : 1 - ease.io((t - 0.8) / 0.2), z = Math.max(1.6, 0.35 / Math.max(Ud.r, 0.05));
      D.position.set(Ud.L / 2 + 0.05 + up * 0.3, Ud.y + up * 1.3, up * 0.2); D.rotation.set(0, Math.PI / 2 * (1 - up), 0);
      const cam = stage.camera; if (up > 0.5) D.quaternion.slerp(cam.quaternion, (up - 0.5) * 2);
      D.scale.setScalar(1 + (z - 1) * up);
    } },
    bend: { name: '↪ 두 손으로 구부려 보기', dur: 4, step: bend },
    peel: { name: '🪵 껍질 벗겨 보기', dur: 4.5, step: (t) => { const o = t < 0.35 ? ease.out(t / 0.35) : t < 0.7 ? 1 : 1 - ease.io((t - 0.7) / 0.3); Ud.peel.hinge.rotation.z = (spec.id === 'bark' ? 0.9 : 1.4) * o; Ud.peel.hinge.rotation.x = spec.id === 'smooth' ? 0.6 * o : 0; } },
    press: { name: '👆 손가락으로 꾹 눌러 보기', dur: 4, step: (t) => { const o = Math.sin(Math.PI * clamp01(t)); Ud.halves.forEach((h) => { h.scale.y = 1 - (spec.id === 'hollow' ? 0.45 : 0.15) * o; }); Ud.faceMat.color.setHex(spec.id === 'square' && o > 0.4 ? 0xc8f0a0 : 0xffffff); } },
  };
  const actions = {};
  for (const k of Object.keys(spec.notes)) actions[k] = { ...own[k], note: spec.notes[k] };
  let running = null;
  const finish = () => { if (!running) return; running.a.step(1); running = null; };
  stage.update = (dt) => { if (!running) return; running.t += dt / running.a.dur; running.a.step(clamp01(running.t)); if (running.t >= 1) finish(); };
  const api = {
    spec,
    actions: () => Object.entries(actions).map(([id, a]) => ({ id, name: a.name, env: false })),
    run(id) { const a = actions[id]; if (!a) return null; finish(); running = { a, t: 0 }; return a.note; },
    setView(id) { const v = VIEWS[id] || VIEWS.angle; stage.setView({ theta: v.theta, phi: v.phi, dist: 7, target: [0, 0.3, 0] }); },
    toggle(what, on) {
      if (what === 'ruler') rl.visible = on;
      if (what === 'rings') { const map = on ? Ud.faces.colored : Ud.faces.plain; Ud.faceMat.map = map; Ud.discFace.map = map; Ud.faceMat.needsUpdate = Ud.discFace.needsUpdate = true; }
      stage._needFit = true;
    },
    toolNote: (what) => what === 'rings' ? (Ud.tree ? '자른 면의 둥근 줄 사이를 한 칸씩 번갈아 칠했어요. 칠한 칸과 안 칠한 칸을 모두 세면 둥근 줄(나이테)의 수예요. 「얇게 잘라 보기」로 크게 보세요.' : '풀 줄기 자른 면에는 둥근 줄(나이테)이 없어요. 대신 작은 점들을 빨갛게 칠했어요 — 어디에 어떻게 늘어서 있나요?') : '',
    dispose() { finish(); },
  };
  api.setView('angle');
  return api;
}
export const _specs = SPECS;
