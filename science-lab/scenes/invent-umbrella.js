// 발명 연습 세트 「젖은 우산의 물 — 현관 바닥이 젖지 않게」의 3D 장면(연습 주제 — 지난 대회 출품작이 아니다).
// 현관 바닥에 젖은 우산을 세워 두면 물이 흘러 바닥이 젖고 미끄럽다(불편 찾기) → 기존 고리 우산꽂이(기존 물건) → 발명 기법 8가지로 바꾼 설계 8개.
// 모든 설계는 같은 방법으로 시험한다: 물 60 mL를 머금은 젖은 우산을 꽂고 10분 뒤 바닥에 떨어진 물을 키친타월로 닦아 무게를 잰다(1 g = 1 mL, 세 번).
// 숫자는 모두 모형 값이다(화면·예시 설명서·테스트가 같은 값을 쓴다). 실제로 만들어 재면 달라진다 — 아이에게도 그렇게 말한다.
// 1 단위 = 20 cm. 우산 끝(물이 떨어지는 곳)은 늘 x = 0, z = 0 위에 둔다(기대 둔 우산만 예외).
import { THREE, mat, glossMat, label, clamp01, ease } from './_kit.js';
import { canvasTex, rng } from './_organic.js';

export const WET_ML = 60;   // 젖은 우산이 머금은 물
// tech: 발명 기법 id(data/invent-gallery.js TECHNIQUES) · floor: 10분 뒤 바닥에 떨어진 물(mL, 세 번 잰 평균) · trials: 세 번 잰 값
// more: 둘째로 잰 것 · minus: 시험해 보니 아쉬운 점(고칠 점의 실마리) · known: 이미 팔고 있는 물건(선행 조사에서 찾으면 다른 점을 보여야 한다)
export const DESIGNS = {
  lean: { tech: null, name: '불편한 장면 — 벽에 기대 둔 젖은 우산', short: '불편한 장면', floor: 58, trials: [57, 59, 58], more: '바닥이 젖은 넓이: 지름 약 30 cm', what: '현관 벽에 젖은 우산을 기대 두었어요. 우산 끝에서 물이 흘러 바닥에 고여요.', minus: '바닥이 젖어 미끄럽고, 신발이 젖어요.', think: ['누가, 언제 이 물 때문에 불편할까요?', '물은 우산의 어디에서 떨어지나요?'] },
  ring: { tech: null, name: '기존 물건 — 고리 우산꽂이', short: '기존 고리 꽂이', floor: 52, trials: [50, 53, 53], more: '바닥이 젖은 넓이: 지름 약 25 cm · 차지하는 폭 30 cm', what: '우산을 고리에 꽂아 세워 두는 꽂이예요. 우산은 서 있지만 끝이 바닥에 닿아 물은 그대로 바닥으로 가요.', minus: '우산은 서 있지만 바닥은 여전히 젖어요.', think: ['이 꽂이가 이미 잘하는 것은 무엇인가요?', '물을 바닥에 닿기 전에 어디로 보낼 수 있을까요?'] },
  add: { tech: 'add', name: '더하기 — 고리 꽂이에 물받이 쟁반을 더함', short: '물받이 더하기', floor: 9, trials: [8, 11, 8], more: '쟁반에 고인 물 49 mL — 우산 네 개면 쟁반(200 mL)이 가득 차요', what: '고리 꽂이 아래에 물받이 쟁반을 붙였어요. 떨어지는 물을 쟁반이 받아요.', minus: '쟁반 물을 자주 버려야 하고, 고인 물에서 냄새가 날 수 있어요. 떨어질 때 튄 물은 쟁반 밖으로 나가요.', think: ['튄 물이 쟁반 밖으로 나가지 않게 하려면?', '쟁반 물은 누가, 언제 버리나요?'] },
  sub: { tech: 'sub', name: '빼기 — 비닐 우산 커버를 빼고 솔 통으로 훑기', short: '비닐 빼고 솔', floor: 5, trials: [4, 6, 5], more: '솔로 훑은 뒤 우산에 남은 물 15 mL(훑기 전 60 mL) · 쓰고 버리는 비닐 0장', what: '건물 입구의 비닐 우산 커버를 없애고, 우산을 넣었다 빼면 둥근 솔이 물기를 훑어 내는 통으로 바꿨어요.', minus: '솔이 젖은 채로 있으면 냄새가 나요. 솔을 빼서 말릴 수 있어야 해요.', think: ['비닐 커버를 빼면 무엇이 좋아지나요?', '솔은 얼마나 자주 말려야 할까요?'] },
  shape: { tech: 'shape', name: '모양 바꾸기 — 꽂이 바닥을 깔때기 모양으로', short: '깔때기 바닥', floor: 2, trials: [2, 3, 1], more: '병에 모인 물 56 mL · 병만 빼서 버려요', what: '꽂이 바닥을 깔때기 모양으로 바꿨어요. 물이 한가운데 구멍으로 모여 아래 병에 담겨요.', minus: '병이 가득 차면 넘쳐요. 병이 얼마나 찼는지 밖에서 보여야 해요.', think: ['깔때기 모양이면 왜 물이 한 곳으로 모일까요?', '병이 찼다는 것을 어떻게 알릴까요?'] },
  size: { tech: 'size', name: '크기 바꾸기 — 폭을 줄인 벽걸이 꽂이', short: '좁은 벽걸이', floor: 7, trials: [6, 8, 7], more: '차지하는 폭 12 cm(기존 고리 꽂이 30 cm)', what: '좁은 현관에 맞게 꽂이를 작게 줄여 벽에 걸었어요. 아래에 작은 컵이 물을 받아요.', minus: '우산이 하나밖에 안 들어가고, 컵이 작아 금방 차요.', think: ['작게 줄이면 무엇을 잃나요?', '우산 여러 개를 좁게 꽂을 방법은?'] },
  material: { tech: 'material', name: '재료 바꾸기 — 물을 빨아들이는 흙판 받침', short: '물 먹는 받침', floor: 3, trials: [3, 4, 2], more: '받침 위에 고인 물 0 mL · 판이 다시 마르는 데 약 3시간', what: '받침을 물을 빨아들이는 흙판(규조토판)으로 바꿨어요. 떨어진 물이 고이지 않고 판 속으로 스며들어요.', minus: '비가 많이 오는 날엔 판이 다 젖어 물을 더 먹지 못해요.', think: ['판이 물을 다 먹으면 어떻게 될까요?', '다른 어떤 재료가 물을 잘 먹을까요?'] },
  use: { tech: 'use', name: '쓰임 바꾸기 — 모인 빗물로 화분에 물 주기', short: '화분에 물 주기', floor: 3, trials: [2, 4, 3], more: '관을 따라 화분으로 간 물 55 mL', what: '깔때기로 모은 물을 버리지 않고, 관을 따라 옆 화분으로 보내 물을 주게 했어요.', minus: '화분이 가까이 있어야 하고, 관이 막히면 물이 넘쳐요.', think: ['버리던 물이 어디에 쓰일 수 있을까요?', '관이 막히지 않게 하려면?'] },
  reverse: { tech: 'reverse', name: '반대로 하기 — 젖은 면이 안쪽으로 접히는 우산', short: '거꾸로 접는 우산', floor: 21, trials: [20, 23, 20], more: '젖은 면이 안으로 접혀 겉이 덜 젖어요 — 이미 팔고 있는 물건이에요', what: '우산을 반대로 접어 젖은 바깥 면이 안쪽으로 들어가게 했어요. 물이 우산 안에 갇혀 덜 떨어져요.', minus: '이미 있는 물건이에요. 내 발명이 되려면 무엇이 달라야 할까요? 그래도 끝에서는 물이 떨어져요.', think: ['이미 있는 물건을 찾았다면, 무엇을 더 낫게 할 수 있을까요?', '선행 조사는 어디서 할까요?'], known: true },
  borrow: { tech: 'borrow', name: '빌리기 — 개가 몸을 흔들어 물을 털 듯 돌려 털기', short: '돌려 털기 통', floor: 2, trials: [1, 3, 2], more: '돌려 턴 뒤 우산에 남은 물 8 mL', what: '젖은 개가 몸을 흔들어 물을 터는 모습을 빌렸어요. 통 위 손잡이를 돌리면 우산이 빙글 돌며 물이 통 벽으로 튀어 모여요.', minus: '손잡이를 돌려야 해서 번거롭고, 물이 튀지 않게 뚜껑이 꼭 필요해요.', think: ['빠르게 돌리면 왜 물이 떨어져 나갈까요?', '동물이나 식물은 물을 어떻게 털어 낼까요?'] },
};
export const ORDER = ['lean', 'ring', 'add', 'sub', 'shape', 'size', 'material', 'use', 'reverse', 'borrow'];
export const TEST = { how: '물 60 mL를 머금은 젖은 우산을 꽂고, 10분 뒤 바닥에 떨어진 물을 키친타월로 닦아 무게를 재요(1 g = 1 mL). 같은 방법으로 세 번.', unit: 'mL' };
// 화면(invent.js)이 세트마다 다르게 쓰는 말: 무엇을 재나 · 단위 · 기존 물건 이름 · 자 대기 안내
export const META = { measure: '10분 뒤 바닥에 떨어진 물', unit: 'mL', base: 'ring', baseName: '기존 고리 꽂이', rulerNote: '자를 꽂이 앞에 댔어요. 차지하는 폭을 재 보고, 기존 고리 꽂이(30 cm)와 비교해요.' };
export const VIEWS = { angle: { theta: 0.62, phi: 1.12, name: '비스듬히' }, front: { theta: 0, phi: 1.42, name: '앞에서' }, top: { theta: 0.2, phi: 0.2, name: '위에서' } };

const WATER = () => new THREE.MeshPhysicalMaterial({ color: 0x7fb6e6, roughness: 0.05, metalness: 0, transmission: 0.5, transparent: true, opacity: 0.72, thickness: 0.05, depthWrite: false });
const METAL = () => mat(0x9aa3ab, { roughness: 0.3, metalness: 0.85 });
const tileTex = () => canvasTex('inv:tile', 512, 512, (c, w, h) => {
  c.fillStyle = '#d9d2c4'; c.fillRect(0, 0, w, h); const r = rng(11);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const v = 205 + Math.floor(r() * 18); c.fillStyle = `rgb(${v},${v - 6},${v - 16})`; c.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); }
  c.strokeStyle = 'rgba(120,110,95,0.6)'; c.lineWidth = 4; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 128, 0); c.lineTo(i * 128, h); c.stroke(); c.beginPath(); c.moveTo(0, i * 128); c.lineTo(w, i * 128); c.stroke(); }
});
const wallTex = () => canvasTex('inv:wall', 256, 256, (c, w, h) => { c.fillStyle = '#efe9df'; c.fillRect(0, 0, w, h); const r = rng(4); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(150,140,120,${r() * 0.08})`; c.fillRect(r() * w, r() * h, 2, 2); } });
const padTex = () => canvasTex('inv:pad', 256, 256, (c, w, h) => { c.fillStyle = '#e6dccb'; c.fillRect(0, 0, w, h); const r = rng(8); for (let i = 0; i < 1600; i++) { const v = 170 + r() * 60; c.fillStyle = `rgba(${v},${v - 10},${v - 30},0.35)`; c.fillRect(r() * w, r() * h, 2, 2); } });

// 현관: 타일 바닥 + 뒤 벽 + 신발 한 켤레(바닥 역할이라 카메라 맞춤에서 뺀다)
function entrance() {
  const g = new THREE.Group(), t = tileTex(); t.repeat.set(3, 2.2);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshStandardMaterial({ map: t, roughness: 0.55 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; g.add(floor);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(8, 5.2), new THREE.MeshStandardMaterial({ map: wallTex(), roughness: 0.95 })); wall.position.set(0, 2.6, -1.5); wall.receiveShadow = true; g.add(wall);
  const base = new THREE.Mesh(new THREE.BoxGeometry(8, 0.22, 0.06), mat(0x8b6f52, { roughness: 0.6 })); base.position.set(0, 0.11, -1.47); g.add(base);
  for (const sx of [-1, 1]) { const shoe = new THREE.Group(); const sole = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.42, 4, 10), mat(0x2f3e55, { roughness: 0.7 })); sole.rotation.z = Math.PI / 2; sole.scale.set(1, 1, 0.55); sole.position.y = 0.09; shoe.add(sole); shoe.position.set(-2.4 + sx * 0.18, 0, 0.8); shoe.rotation.y = 0.3 + sx * 0.05; g.add(shoe); }
  g.traverse((o) => { o.userData.noFrame = true; });
  return g;
}
// 접힌 우산(끝 = 원점, 위로 섬). wet: 겉에 물방울. reverse: 안팎이 뒤집혀 안쪽 무늬가 겉에 보이고 물방울이 적다
function umbrella({ reverse = false } = {}) {
  const g = new THREE.Group();
  const prof = [[0.0, 0.0], [0.03, 0.12], [0.11, 0.35], [0.2, 0.9], [0.22, 1.5], [0.19, 2.2], [0.13, 2.8], [0.07, 3.1], [0.04, 3.2]].map(([r, y]) => new THREE.Vector2(r, y));
  const cloth = new THREE.Mesh(new THREE.LatheGeometry(prof, 8), reverse ? mat(0xe8c34a, { roughness: 0.6 }) : glossMat(0x26407a, { roughness: 0.18 }));
  cloth.position.y = 0.18; cloth.castShadow = true; g.add(cloth);
  const ferrule = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.2, 10), METAL()); ferrule.rotation.x = Math.PI; ferrule.position.y = 0.1; g.add(ferrule);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.0, 10), METAL()); shaft.position.y = 3.8; g.add(shaft);
  const hook = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.05, 10, 24, Math.PI), mat(0x5a3a22, { roughness: 0.5 })); hook.position.set(0.2, 4.3, 0); g.add(hook);
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.205, 0.025, 6, 20), mat(reverse ? 0xc9a23a : 0x1c2f5c)); strap.rotation.x = Math.PI / 2; strap.position.y = 1.9; g.add(strap);
  // 겉의 물방울
  const R = rng(reverse ? 3 : 9), n = reverse ? 10 : 46, drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.028, 8, 6), WATER(), n), d = new THREE.Object3D();
  for (let i = 0; i < n; i++) { const y = 0.4 + R() * 2.4, r = y < 0.9 ? 0.04 + (y - 0.35) * 0.29 : y < 2.2 ? 0.22 : 0.22 - (y - 2.2) * 0.09, a = R() * Math.PI * 2; d.position.set(Math.cos(a) * (r + 0.015), y + 0.18, Math.sin(a) * (r + 0.015)); d.scale.setScalar(0.6 + R() * 0.9); d.updateMatrix(); drops.setMatrixAt(i, d.matrix); }
  g.add(drops);
  return g;
}
// 바닥에 고이는 물(점점 넓어짐)
function puddle(x, z) { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 40), WATER()); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.006, z); m.scale.setScalar(0.001); m.renderOrder = 2; return m; }
// 고리 꽂이: 높이 1.6에 고리, 다리 셋, 바닥 고리(바닥은 뚫림)
function ringStand(r = 0.75) {
  const g = new THREE.Group(), M = METAL();
  const top = new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 8, 40), M); top.rotation.x = Math.PI / 2; top.position.y = 1.6; g.add(top);
  const hole = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.025, 8, 24), M); hole.rotation.x = Math.PI / 2; hole.position.y = 1.6; g.add(hole);
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.5; const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, r - 0.28, 6), M); bar.rotation.z = Math.PI / 2; bar.rotation.y = -a; bar.position.set(Math.cos(a) * (r + 0.28) / 2, 1.6, Math.sin(a) * (r + 0.28) / 2); g.add(bar); }
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.6, 8), M); leg.position.set(Math.cos(a) * r, 0.8, Math.sin(a) * r); g.add(leg); }
  const foot = new THREE.Mesh(new THREE.TorusGeometry(r, 0.035, 8, 40), M); foot.rotation.x = Math.PI / 2; foot.position.y = 0.04; g.add(foot);
  return g;
}
// 얕은 그릇(쟁반·컵·병): 물 높이를 바꿀 수 있는 원기둥 물 + 테두리
function basin(r, h, color, { opacity = 1, glass = false } = {}) {
  const g = new THREE.Group();
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.96, h, 36, 1, true), glass ? new THREE.MeshPhysicalMaterial({ color: 0xeaf4ff, roughness: 0.05, transmission: 0.85, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }) : mat(color, { roughness: 0.45, side: THREE.DoubleSide, transparent: opacity < 1, opacity }));
  wall.position.y = h / 2; g.add(wall);
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(r * 0.96, 36), glass ? mat(0xdde9f2, { transparent: true, opacity: 0.5 }) : mat(color, { roughness: 0.5 })); bottom.rotation.x = -Math.PI / 2; bottom.position.y = 0.01; g.add(bottom);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.93, r * 0.93, 1, 36), WATER()); water.scale.y = 0.001; water.position.y = 0.012; water.visible = false; g.add(water);
  g.userData = { water, h, set(k) { water.visible = k > 0.01; water.scale.y = Math.max(0.001, h * 0.9 * k); water.position.y = 0.012 + water.scale.y / 2; } };
  return g;
}

// 설계마다: { g: 무리, tip: [x,y,z] 물이 떨어지는 우산 끝, land: 받는 곳 높이, catcher: 물 높이를 올릴 그릇(없으면 바닥), frame: 카메라 맞춤 상자, spin?: 돌리는 부분 }
function build(id) {
  const g = new THREE.Group(), out = { g, tip: [0, 0.02, 0], land: 0, catcher: null, frame: [[-1.1, 0, -0.9], [1.1, 4.6, 0.9]], extra: {} };
  const add = (o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); g.add(o); return o; };
  if (id === 'lean') {
    const u = umbrella(); u.rotation.z = -0.32; u.position.set(-0.55, 0, -1.0); g.add(u); out.tip = [-0.55, 0.02, -1.0]; out.umb = u;
    out.frame = [[-1.4, 0, -1.4], [1.2, 4.2, 0.9]]; return out;
  }
  const lift = { add: 0.12, material: 0.2, shape: 0.9, use: 1.4, size: 0.55 }[id] || 0, fy = id === 'use' ? 0.5 : 0;
  if (['ring', 'add', 'material', 'reverse'].includes(id)) g.add(ringStand());
  if (id === 'add') { const tray = add(basin(0.95, 0.12, 0x5f8f6f)); out.catcher = tray; out.land = 0.04; out.splash = 1.05; }
  if (id === 'material') { const pad = add(new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.18, 40), new THREE.MeshStandardMaterial({ map: padTex(), roughness: 1 })), 0, 0.09, 0); out.pad = pad; out.land = 0.18; out.extra.label = '물 먹는 흙판'; }
  if (id === 'shape' || id === 'use') {
    const M = METAL();
    const body = add(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.3, 32, 1, true), mat(0x6d8fb3, { roughness: 0.4, side: THREE.DoubleSide, transparent: true, opacity: 0.55, depthWrite: false })), 0, 1.55 + fy, 0);
    body.userData.noShadow = true;
    const funnel = add(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.06, 0.45, 32, 1, true), mat(0x4f6f93, { roughness: 0.35, side: THREE.DoubleSide })), 0, 0.68 + fy, 0);
    for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.3; add(new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.2 + fy, 6), M), Math.cos(a) * 0.45, (2.2 + fy) / 2, Math.sin(a) * 0.45); }
    if (id === 'shape') { const bottle = add(basin(0.2, 0.42, 0, { glass: true }), 0, 0.01, 0); out.catcher = bottle; out.land = 0.06; out.extra.label = '모이는 병'; }
    else {
      const pipe = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.95, 0), new THREE.Vector3(0.25, 0.9, 0), new THREE.Vector3(0.9, 0.74, 0), new THREE.Vector3(1.45, 0.64, 0)]), 30, 0.035, 8), mat(0x8a9ba8, { roughness: 0.4 })); g.add(pipe);
      const pot = add(basin(0.42, 0.55, 0xb5653a), 1.55, 0, 0);
      const soil = add(new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.39, 0.06, 30), mat(0x4a3423, { roughness: 1 })), 1.55, 0.5, 0);
      const plant = new THREE.Group(); for (let i = 0; i < 7; i++) { const lf = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), mat(0x4f9a46, { roughness: 0.7 })); lf.scale.set(0.5, 1.4, 0.25); const a = (i / 7) * Math.PI * 2; lf.position.set(Math.cos(a) * 0.12, 0.25 + (i % 2) * 0.1, Math.sin(a) * 0.12); lf.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); plant.add(lf); } plant.position.set(1.55, 0.5, 0); g.add(plant);
      out.pot = { soil, plant }; out.pipe = [[0, 0.95], [1.45, 0.64]]; out.land = 0.95; out.frame = [[-0.8, 0, -0.7], [2.1, 4.8, 0.7]]; out.extra.label = '화분';
      pot.userData.soil = soil;
    }
  }
  if (id === 'sub') {
    const tube = add(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 2.4, 32, 1, true), mat(0xcfd6dc, { roughness: 0.35, side: THREE.DoubleSide, transparent: true, opacity: 0.45, depthWrite: false })), 0, 1.2, 0);
    tube.userData.noShadow = true;
    const brush = new THREE.Group(), R = rng(21), n = 120, bristle = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.008, 0.008, 0.22, 4), mat(0x3d4b5c, { roughness: 0.9 }), n), d = new THREE.Object3D();
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + R() * 0.05, row = i % 3; d.position.set(Math.cos(a) * 0.22, 2.2 - row * 0.12, Math.sin(a) * 0.22); d.rotation.set(0, -a, Math.PI / 2); d.updateMatrix(); bristle.setMatrixAt(i, d.matrix); }
    brush.add(bristle); const rim = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.04, 8, 32), mat(0x3d4b5c)); rim.rotation.x = Math.PI / 2; rim.position.y = 2.4; brush.add(rim); g.add(brush);
    const cup = add(basin(0.3, 0.3, 0x7a8a99)); out.catcher = cup; out.land = 0.05; out.brushed = true; out.extra.label = '솔 3줄';
    const bag = new THREE.Group(); const film = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.8, 16, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.2, transmission: 0.7, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false })); film.position.y = 0.4; bag.add(film);
    const x1 = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.06, 0.06), mat(0xd0342c)); x1.rotation.z = 0.9; x1.position.set(0, 0.45, 0.22); bag.add(x1); const x2 = x1.clone(); x2.rotation.z = -0.9; bag.add(x2);
    bag.position.set(-1.25, 0, 0.3); g.add(bag); out.frame = [[-1.6, 0, -0.7], [0.9, 4.6, 0.8]];
  }
  if (id === 'size') {
    const M = METAL(), plate = add(new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.0, 0.06), mat(0xb9c2ca, { roughness: 0.4 })), 0, 1.6, -0.34);
    const clip = add(new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 8, 20, Math.PI * 1.4), M), 0, 2.0, -0.12); clip.rotation.set(Math.PI / 2, 0, -0.55);
    const shelf = add(new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.04, 0.36), M), 0, 0.53, -0.15);
    const cup = add(basin(0.22, 0.32, 0x5f8f6f), 0, 0.55, 0); out.catcher = cup; out.land = 0.6; out.frame = [[-0.9, 0, -0.5], [0.9, 5.2, 0.5]];
    g.position.z = -1.12; out.shift = [0, 0, -1.12]; plate.userData.k = 1; shelf.userData.k = 1;
  }
  if (id === 'borrow') {
    const bucket = add(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.48, 2.3, 36, 1, true), mat(0x7aa66a, { roughness: 0.45, side: THREE.DoubleSide, transparent: true, opacity: 0.5, depthWrite: false })), 0, 1.15, 0);
    bucket.userData.noShadow = true;
    const lid = add(new THREE.Mesh(new THREE.RingGeometry(0.18, 0.56, 36), mat(0x5b8a4d, { side: THREE.DoubleSide })), 0, 2.31, 0); lid.rotation.x = -Math.PI / 2;
    const crankArm = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.05, 0.05), METAL()); crankArm.position.set(0.27, 0, 0); const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.22, 10), mat(0xd0342c)); knob.position.set(0.52, 0.11, 0);
    const crank = new THREE.Group(); crank.add(crankArm, knob); crank.position.set(0, 2.45, 0); g.add(crank); out.spin = crank;
    const base = add(basin(0.5, 0.18, 0x4a6e3e)); out.catcher = base; out.land = 0.05; out.frame = [[-1.0, 0, -0.8], [1.0, 4.6, 0.8]];
  }
  out.tip = [0, 0.02 + lift, 0];
  if (out.shift) out.tip = [out.tip[0] + out.shift[0], out.tip[1], out.tip[2] + out.shift[2]];
  return out;
}

export function mountDesign(stage, id) {
  stage.clear();
  const D = DESIGNS[id] || DESIGNS.ring, B = build(id), base = new THREE.Group(); stage.root.add(base);
  base.add(entrance()); base.add(B.g);
  const umb = B.umb || umbrella({ reverse: id === 'reverse' });
  if (!B.umb) { umb.position.set(...B.tip); umb.position.y = B.tip[1] - 0.02; base.add(umb); }
  else base.add(umb);
  base.traverse((o) => { if (o.isMesh && !o.userData.noShadow) o.castShadow = true; });
  // 이름표: 무엇을 보고 있는지(기법 이름)
  const tag = label(D.short + (B.extra.label ? ` · ${B.extra.label}` : ''), { size: 0.34 }); tag.position.set(B.tip[0] - 1.25, B.tip[1] + 2.4, B.tip[2] + 0.4); base.add(tag);
  // 카메라 맞춤 상자: 설계의 바닥 넓이 + 손잡이 끝까지(우산 끝 + 4.6)
  const top = Math.max(B.frame[1][1], B.tip[1] + 4.6), frame = [[B.frame[0][0] - 0.3, 0, B.frame[0][2]], [B.frame[1][0], top, B.frame[1][2]]];
  // 바닥 물(밖으로 떨어지거나 튄 물)
  const spot = id === 'lean' ? [B.tip[0] + 0.1, B.tip[2] + 0.15] : B.splash ? [B.tip[0] + B.splash, B.tip[2] + 0.25] : [B.tip[0] + 0.05, B.tip[2] + 0.08];
  const pud = puddle(...spot); base.add(pud);
  // 떨어지는 물방울
  const N = 40, R = rng(id.length * 7 + 3), dropMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 8, 6), WATER(), N), dd = new THREE.Object3D(); dropMesh.userData.noFrame = true; dropMesh.frustumCulled = false; base.add(dropMesh);
  const share = D.floor / WET_ML, drops = Array.from({ length: N }, (_, i) => ({ t0: 0.04 + (i / N) * 0.78 + R() * 0.02, out: R() < share, a: R() * Math.PI * 2, r: 0.15 + R() * 0.35 }));
  const hideDrops = () => { for (let i = 0; i < N; i++) { dd.position.set(0, -50, 0); dd.scale.setScalar(0.001); dd.updateMatrix(); dropMesh.setMatrixAt(i, dd.matrix); } dropMesh.instanceMatrix.needsUpdate = true; };
  hideDrops();
  const fullR = Math.sqrt(D.floor / WET_ML) * (id === 'lean' ? 0.75 : 0.62);
  const showIn = !!(B.catcher || B.pad || B.pot);
  const caught = (WET_ML - D.floor - (B.brushed ? 0 : 2)) / 200;
  // 시험 중 바꾸는 것: 물방울·고인 물·그릇 물 높이·흙판 젖은 자국·돌리기
  let wet = null;
  if (B.pad) { wet = new THREE.Mesh(new THREE.CircleGeometry(1, 30), new THREE.MeshStandardMaterial({ color: 0x8c7a5f, roughness: 1, transparent: true, opacity: 0.0 })); wet.rotation.x = -Math.PI / 2; wet.position.set(0, 0.185, 0); base.add(wet); }
  const at = (k) => {
    for (let i = 0; i < N; i++) {
      const d = drops[i], u = clamp01((k - d.t0) / 0.08);
      if (u <= 0 || u >= 1 || (!d.out && !showIn)) { dd.position.set(0, -50, 0); dd.scale.setScalar(0.001); }
      else {
        const y0 = B.tip[1] + 0.05, yEnd = d.out ? 0.02 : B.land + 0.02, x = B.tip[0] + (d.out ? Math.cos(d.a) * d.r * u + (B.splash ? B.splash * u : 0) : 0), z = B.tip[2] + (d.out ? Math.sin(d.a) * d.r * u : 0);
        dd.position.set(x, y0 + (yEnd - y0) * u * u, z); dd.scale.set(1, 1.4, 1);
        if (id === 'borrow' && k < 0.3) { dd.position.set(B.tip[0] + Math.cos(d.a) * 0.45 * u, 1 + d.r * 2, B.tip[2] + Math.sin(d.a) * 0.45 * u); }
        if (id === 'use' && !d.out) { const p = B.pipe; if (u < 0.45) dd.position.set(0, y0 + (p[0][1] - y0) * (u / 0.45), 0); else { const w = (u - 0.45) / 0.55; dd.position.set(p[0][0] + (p[1][0] - p[0][0]) * w, p[0][1] + (p[1][1] - p[0][1]) * w - 0.35 * w * w * (w > 0.85 ? 1 : 0), 0); } }
      }
      dd.updateMatrix(); dropMesh.setMatrixAt(i, dd.matrix);
    }
    dropMesh.instanceMatrix.needsUpdate = true;
    const grow = ease.out(clamp01((k - 0.08) / 0.85));
    pud.scale.setScalar(Math.max(0.001, fullR * grow));
    B.catcher?.userData.set(Math.min(1, caught * 3.2) * grow);
    if (wet) { wet.material.opacity = 0.55 * grow; wet.scale.setScalar(0.25 + 0.4 * grow); }
    if (B.pot) B.pot.soil.material.color.setHex(grow > 0.5 ? 0x33241a : 0x4a3423);
    if (B.spin) { const s = k < 0.3 ? ease.io(k / 0.3) * 18 : 18; B.spin.rotation.y = s; umb.rotation.y = s; }
  };
  at(0);
  const own = {
    test: { name: '💧 같은 방법으로 시험하기', dur: 6, step: at },
  };
  const notes = {
    test: `10분 뒤 바닥에 떨어진 물: ${D.trials.join(' · ')} mL, 평균 ${D.floor} mL(모형 값). ${D.more}.`,
  };
  let running = null;
  const finish = () => { if (!running) return; running.a.step(1); running = null; };
  stage.update = (dt) => { if (!running) return; running.t += dt / running.a.dur; running.a.step(clamp01(running.t)); if (running.t >= 1) finish(); };
  // 자: 꽂이 폭(크기 바꾸기에서 비교) — 30 cm = 1.5 단위
  const rl = new THREE.Group(); { const bar = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.03, 0.12), mat(0xf4e3a1, { roughness: 0.6 })); bar.position.x = 0.75; rl.add(bar); for (let i = 0; i <= 6; i++) { const tk = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.035, i % 2 ? 0.05 : 0.09), mat(0x333333)); tk.position.set(i * 0.25, 0.02, -0.02); rl.add(tk); } const t = label('30 cm', { size: 0.22 }); t.position.set(0.75, 0.25, 0); rl.add(t); }
  rl.position.set(B.tip[0] - 0.75, 0.03, B.tip[2] + 1.0); rl.visible = false; base.add(rl);
  const api = {
    id, design: D,
    actions: () => Object.entries(own).map(([k, a]) => ({ id: k, name: a.name })),
    run(k) { const a = own[k]; if (!a) return null; finish(); at(0); running = { a, t: 0 }; return notes[k]; },
    setView(v) { const V = VIEWS[v] || VIEWS.angle; stage.setView({ theta: V.theta, phi: V.phi, dist: 9, target: [B.tip[0], 1.8, B.tip[2]], frame: frame.map((p) => [p[0] + (B.shift?.[0] || 0), p[1], p[2] + (B.shift?.[2] || 0)]) }); },
    toggle(what, on) { if (what === 'ruler') rl.visible = on; stage._needFit = true; },
    finish,
    dispose() { finish(); },
  };
  api.setView('angle');
  return api;
}
