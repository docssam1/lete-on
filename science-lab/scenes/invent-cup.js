// 발명 연습 세트 「칫솔컵 바닥에 고이는 물 — 칫솔이 잘 마르게」의 3D 장면(연습 주제 — 지난 대회 출품작이 아니다).
// 세면대 선반의 칫솔컵 바닥에 물이 고여 칫솔 손잡이 끝이 잠기고 물때가 낀다(불편 찾기) → 기존 물건: 물받이 칫솔꽂이 → 발명 기법 8가지로 바꾼 설계 8개.
// 모든 설계는 같은 방법으로 시험한다: 칫솔 4개를 물컵에 담갔다가 두 번 털어 꽂고, 밤 동안 8시간 둔 뒤 칫솔 아래(컵·물받이·선반)에 고인 물을 키친타월로 닦아 무게를 잰다(세 번).
// 숫자는 모두 모형 값이고 화면·예시 설명서·테스트가 같은 값을 쓴다. 고인 물 높이는 잘 보이게 크게 그렸다.
// 1 단위 = 5 cm. 선반 윗면이 y = 0, 벽은 z = −1.6, 선반 앞 끝은 z = 0.9, 그 앞이 세면대 그릇이다.
import { THREE, mat, glossMat, label, clamp01, ease } from './_kit.js';
import { canvasTex, rng } from './_organic.js';

export const WET_G = 12;   // 칫솔 4개가 머금고 들어온 물(모형 값)
// tech: 발명 기법 id · floor: 8시간 뒤 칫솔 아래에 고인 물(g, 세 번 잰 평균) · trials: 세 번 잰 값 · more: 둘째로 본 것(솔이 마른 시간 등)
// minus: 시험해 보니 아쉬운 점 · known: 이미 팔고 있는 물건
export const DESIGNS = {
  cup: { tech: null, name: '불편한 장면 — 바닥이 막힌 칫솔컵', short: '불편한 장면', floor: 9, trials: [8, 10, 9], more: '솔이 다 마르는 데 10시간이 넘었고, 사흘째 컵 바닥이 미끈거렸어요(물때)', what: '가족 칫솔 4개를 컵 하나에 꽂아 두었어요. 칫솔에서 흘러내린 물이 컵 바닥에 고여 손잡이 끝이 물에 잠겨요.', minus: '바닥 물이 마르지 않아 물때가 끼고, 칫솔끼리 솔이 닿아요.', think: ['컵 바닥의 물은 어디에서 왔을까요?', '물이 고이면 왜 미끈거리는 물때가 생길까요?'] },
  tray: { tech: null, name: '기존 물건 — 물받이 칫솔꽂이', short: '기존 물받이 꽂이', floor: 7, trials: [6, 8, 7], more: '물받이를 하루 한 번 꺼내 비워야 해요 · 솔이 마르는 데 9시간', what: '구멍 뚫린 판에 칫솔을 꽂고, 아래 물받이가 떨어진 물을 받는 꽂이예요. 손잡이 끝은 물에 잠기지 않아요.', minus: '물받이에 물이 그대로 고여 있어, 비우지 않으면 물때가 생겨요.', think: ['이 꽂이가 이미 잘하는 것은 무엇인가요?', '물받이의 물을 버리지 않고 없앨 방법은?'] },
  add: { tech: 'add', name: '더하기 — 물받이에 물을 먹는 흙판(규조토판)을 더함', short: '흙판 더하기', floor: 3, trials: [2, 4, 3], more: '흙판이 물을 빨아들였다가 5시간 만에 다시 말랐어요', what: '물받이 바닥에 물을 빨아들이는 흙판(규조토판)을 깔았어요. 떨어진 물이 고이지 않고 판 속으로 스며든 뒤 마르면서 날아가요.', minus: '흙판 구멍이 치약 찌꺼기로 막히면 물을 덜 먹어요. 사포로 겉을 갈아 줘야 하고, 떨어뜨리면 깨져요.', think: ['흙판은 왜 물을 빨아들일까요?', '판이 물을 다 먹으면 어떻게 될까요?'] },
  sub: { tech: 'sub', name: '빼기 — 물받이를 빼고 세면대 위에 걸친 꽂이', short: '물받이 빼기', floor: 1, trials: [0, 2, 1], more: '물은 세면대로 바로 떨어져요 · 선반에 튄 물만 남아요', what: '물받이를 아예 빼고, 꽂이 판을 세면대 가장자리 위에 걸쳤어요. 칫솔에서 떨어진 물이 세면대로 바로 가요.', minus: '세면대가 있는 곳에서만 쓸 수 있고, 세면대에 치약 자국이 남아요. 걸친 판이 밀리면 떨어질 수 있어요.', think: ['물받이를 빼면 무엇이 좋아지고 무엇이 불편해지나요?', '판이 밀리지 않게 하려면?'] },
  shape: { tech: 'shape', name: '모양 바꾸기 — 비탈진 바닥과 물 꼭지가 있는 컵', short: '비탈 바닥 컵', floor: 2, trials: [1, 3, 2], more: '물이 비탈을 따라 꼭지로 흘러 세면대로 나가요', what: '컵 바닥을 앞쪽으로 기운 비탈로 바꾸고, 가장 낮은 곳에 꼭지를 달아 세면대 쪽으로 향하게 했어요. 물이 머무르지 않고 흘러 나가요.', minus: '비탈이 얕으면 물이 조금 남고, 꼭지에 치약 찌꺼기가 끼면 막혀요.', think: ['바닥이 기울면 물은 어디로 갈까요?', '꼭지가 막히지 않게 하려면?'] },
  size: { tech: 'size', name: '크기 바꾸기 — 낮고 넓게 띄운 꽂이', short: '낮고 넓은 꽂이', floor: 5, trials: [4, 6, 5], more: '칫솔 사이 4 cm · 바람이 잘 통해 솔이 6시간 만에 말라요', what: '좁고 높은 컵을 낮고 넓은 접시 꽂이로 바꿔 칫솔 사이를 넓게 띄웠어요. 솔끼리 닿지 않고 바람이 잘 통해 물이 빨리 날아가요.', minus: '자리를 많이 차지하고, 떨어진 물은 여전히 접시에 고여요.', think: ['넓게 띄우면 왜 더 빨리 마를까요?', '좁은 선반에서도 띄울 방법은?'] },
  material: { tech: 'material', name: '재료 바꾸기 — 유약을 바르지 않은 흙(토기) 컵', short: '토기 컵', floor: 4, trials: [3, 5, 4], more: '물이 흙으로 스며 겉에서 날아가요 · 컵 겉이 아침까지 축축했어요', what: '플라스틱 컵 대신 유약을 바르지 않은 흙 컵(토기)을 썼어요. 바닥 물이 컵 벽으로 스며 바깥에서 날아가요.', minus: '깨지기 쉽고, 겉이 늘 축축하면 오히려 곰팡이가 필 수 있어요.', think: ['물은 왜 흙 컵의 벽으로 스며들까요?', '스민 물이 빨리 날아가려면?'] },
  use: { tech: 'use', name: '쓰임 바꾸기 — 부엌 자석 칼걸이를 칫솔걸이로', short: '자석 칫솔걸이', floor: 2, trials: [2, 3, 1], more: '컵이 없어 물이 고일 곳이 없어요 · 손잡이 끝에서 떨어진 물만 선반에 남아요', what: '부엌에서 칼을 붙여 두는 자석 막대를 욕실 벽에 달고, 칫솔 목에 작은 쇠고리를 끼워 붙였어요. 칫솔이 공중에 떠서 말라요.', minus: '칫솔마다 쇠고리를 끼워야 하고, 쇠가 녹슬 수 있어요. 손잡이 끝에서 떨어진 물이 선반에 남아요.', think: ['다른 방에서 쓰던 물건 중 욕실에서 쓸 만한 것은?', '녹슬지 않게 하려면?'] },
  reverse: { tech: 'reverse', name: '반대로 하기 — 솔이 아래로 가게 거꾸로 매달기', short: '거꾸로 매달기', floor: 1, trials: [1, 2, 0], more: '솔의 물이 바로 아래로 떨어져 4시간 만에 말라요 — 이미 팔고 있는 물건이에요', what: '칫솔을 거꾸로 매달아 솔이 아래로 가게 했어요. 솔의 물이 손잡이를 타고 내려가지 않고 바로 세면대로 떨어져요.', minus: '이미 있는 물건이에요. 내 발명이 되려면 무엇이 달라야 할까요? 세면대 물이 튀면 솔이 다시 젖어요.', think: ['이미 있는 물건을 찾았다면 무엇을 더 낫게 할 수 있을까요?', '솔에 세면대 물이 튀지 않게 하려면?'], known: true },
  borrow: { tech: 'borrow', name: '빌리기 — 식물처럼 물을 빨아올려 날려 보내는 심지', short: '심지로 말리기', floor: 2, trials: [2, 3, 1], more: '심지가 물받이 물을 빨아올려 천에서 날려 보냈어요 · 천이 마르는 데 6시간', what: '식물이 뿌리에서 잎까지 물을 빨아올려 잎에서 날려 보내는 것과, 심지로 물을 주는 화분을 빌렸어요. 물받이 바닥의 면 심지가 물을 빨아올려 옆에 걸린 천으로 보내고, 넓은 천에서 물이 날아가요.', minus: '심지와 천에 물때가 끼면 갈아야 해요. 천이 물받이보다 낮게 처지면 물이 선반으로 떨어져요.', think: ['면 끈은 어떻게 물을 위로 빨아올릴까요?', '천이 넓으면 왜 빨리 마를까요?'] },
};
export const ORDER = ['cup', 'tray', 'add', 'sub', 'shape', 'size', 'material', 'use', 'reverse', 'borrow'];
export const TEST = { how: '칫솔 4개를 물컵에 담갔다가 두 번 털어 꽂고(칫솔 하나에 물 약 3 g), 밤 동안 8시간 둔 뒤 칫솔 아래(컵·물받이·선반)에 고인 물을 마른 키친타월로 닦아 무게를 재요(젖은 무게 − 마른 무게, 0.1 g 저울). 같은 방법으로 세 번.', unit: 'g' };
export const META = { measure: '8시간 뒤 칫솔 아래에 고인 물', unit: 'g', base: 'tray', baseName: '기존 물받이 꽂이', rulerNote: '자를 컵 옆에 세웠어요. 바닥에 고인 물의 높이를 재 보고, 칫솔 손잡이 끝이 물에 잠기는지 봐요.' };
export const VIEWS = { angle: { theta: 0.5, phi: 1.12, name: '비스듬히' }, front: { theta: 0, phi: 1.38, name: '앞에서' }, top: { theta: 0.15, phi: 0.2, name: '위에서' } };

const WATER = () => new THREE.MeshPhysicalMaterial({ color: 0x4f97dc, roughness: 0.08, metalness: 0, transparent: true, opacity: 0.78, depthWrite: false });
const tileTex = () => canvasTex('inv:bath-tile', 256, 256, (c, w, h) => { c.fillStyle = '#d9e4ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4f8fa'; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) c.fillRect(x * 64 + 2, y * 64 + 2, 60, 60); const r = rng(4); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(120,140,150,${r() * 0.06})`; c.fillRect(r() * w, r() * h, 2, 2); } });
const stoneTex = () => canvasTex('inv:counter', 256, 256, (c, w, h) => { c.fillStyle = '#ece8e1'; c.fillRect(0, 0, w, h); const r = rng(6); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(110,100,90,${r() * 0.12})`; c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); } });

// 욕실: 타일 벽 + 선반(세면대 윗면) + 앞의 세면대 그릇과 수도꼭지. 모두 카메라 맞춤에서 뺀다
function bathroom() {
  const g = new THREE.Group(), tt = tileTex(); tt.repeat.set(4, 3);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ map: tt, roughness: 0.4 })); wall.position.set(0, 3, -1.6); wall.receiveShadow = true; g.add(wall);
  // 윗면: 세면대 그릇 자리에 타원 구멍을 낸 판(앞쪽 z = 1.0 ~ 4.4가 그릇)
  const sh = new THREE.Shape(); sh.moveTo(-4.5, 1.6); sh.lineTo(4.5, 1.6); sh.lineTo(4.5, -4.4); sh.lineTo(-4.5, -4.4); sh.lineTo(-4.5, 1.6);
  const hole = new THREE.Path(); hole.absellipse(0, -2.7, 2.1, 1.7, 0, Math.PI * 2, false, 0); sh.holes.push(hole);
  const top = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.4, bevelEnabled: false, curveSegments: 48 }), new THREE.MeshStandardMaterial({ map: stoneTex(), roughness: 0.5 })); top.rotation.x = -Math.PI / 2; top.position.y = -0.4; top.receiveShadow = true; g.add(top);
  const bowl = new THREE.Mesh(new THREE.SphereGeometry(1.7, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glossMat(0xfbfcfd, { roughness: 0.15 })); bowl.material.side = THREE.DoubleSide; bowl.scale.set(1.24, 0.5, 1); bowl.position.set(0, 0, 2.7); g.add(bowl);
  const drain = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.02, 18), mat(0x9aa3ab, { roughness: 0.3, metalness: 0.8 })); drain.position.set(0, -0.83, 2.7); g.add(drain);
  const M = glossMat(0xc6ccd2, { roughness: 0.15, metalness: 0.9 });
  const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.9, 16), M); tap.position.set(2.3, 0.45, 0.3); g.add(tap);
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.8, 12), M); spout.rotation.x = Math.PI / 2; spout.position.set(2.3, 0.82, 0.68); g.add(spout);
  g.traverse((o) => { o.userData.noFrame = true; });
  return g;
}
// 칫솔: 손잡이 아래 끝이 원점, 위로 길이 3.6(18 cm). 솔은 +z 쪽
const BRUSH_COLORS = [0x3f7fd0, 0xe5546d, 0x46a86b, 0xf0a63a];
function brush(color) {
  const g = new THREE.Group(), M = glossMat(color, { roughness: 0.25 });
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.075, 2.7, 14), M); handle.position.y = 1.35; g.add(handle);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.08, 0.45, 10), M); neck.position.y = 2.92; g.add(neck);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.55, 0.08), M); head.position.set(0, 3.38, 0); g.add(head);
  const bristle = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.48, 0.2), mat(0xf6f8fb, { roughness: 0.95 })); bristle.position.set(0, 3.38, 0.14); g.add(bristle);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.152, 0.12, 0.202), mat(color, { roughness: 0.9 })); stripe.position.set(0, 3.5, 0.14); g.add(stripe);
  g.userData.bristle = bristle;
  return g;
}
// 열린 통(옆면 + 바닥) — 컵·물받이·접시에 함께 쓴다
function vesselMesh(rTop, rBot, h, material, seg = 36) {
  const g = new THREE.Group(); material.side = THREE.DoubleSide;
  const side = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, seg, 1, true), material); side.position.y = h / 2; g.add(side);
  const bot = new THREE.Mesh(new THREE.CircleGeometry(rBot, seg), material); bot.rotation.x = -Math.PI / 2; bot.position.y = 0.01; g.add(bot);
  return g;
}
const plastic = (c, o = 0.55) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.3, transparent: true, opacity: o, depthWrite: false });
// 고인 물: 납작한 원기둥(높이를 바꿔 차오르게)
function pool(r, rb = r) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, rb, 1, 32), WATER()); m.userData.noFrame = true; m.renderOrder = 2; m.scale.y = 0.001; m.userData.set = (h, y0) => { m.scale.y = Math.max(0.001, h); m.position.y = y0 + h / 2; }; return m; }
function box(w, h, d, color, o = {}) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, o)); return m; }
// 물받이 칫솔꽂이(기존 물건): 얕은 물받이 + 기둥 네 개 + 구멍 판. at = [x, z], 칫솔은 판 구멍에 서고 손잡이 끝은 물받이 위 0.35
function trayHolder(x, z, w = 2.4, d = 1.2) {
  const g = new THREE.Group(), T = mat(0xf2f4f6, { roughness: 0.35 });
  const fl = box(w, 0.06, d, 0xe9edf0, { roughness: 0.35 }); fl.position.y = 0.03; g.add(fl);
  for (const [sx, sz, sw, sd] of [[0, d / 2, w, 0.05], [0, -d / 2, w, 0.05], [w / 2, 0, 0.05, d], [-w / 2, 0, 0.05, d]]) { const e = box(sw, 0.3, sd, 0xe9edf0, { roughness: 0.35 }); e.position.set(sx, 0.15, sz); g.add(e); }
  for (const [px, pz] of [[-w / 2 + 0.12, -d / 2 + 0.12], [w / 2 - 0.12, -d / 2 + 0.12], [-w / 2 + 0.12, d / 2 - 0.12], [w / 2 - 0.12, d / 2 - 0.12]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.5, 10), T); p.position.set(px, 0.75, pz); g.add(p); }
  const plate = box(w - 0.1, 0.08, d - 0.1, 0xf7f8f9, { roughness: 0.3 }); plate.position.y = 1.5; g.add(plate);
  g.position.set(x, 0, z);
  return g;
}

// 설계마다 놓을 것: brushes(칫솔 자리) · land(물이 고이는 곳 [x, y, z]) · pool(고인 물과 최대 높이) · route(고인 곳을 지나 흘러 나가는 길) · frame
function build(id, base) {
  const B = { brushes: [], route: null, frame: [[-1.7, -0.2, -1.4], [1.7, 4.2, 1.3]] };
  const stand = (x, z, y = 0, tilt = [0, 0], rotY = 0) => B.brushes.push({ p: [x, y, z], tilt, rotY, down: false });
  const inCup = (cx, cz, y0, r = 0.32) => { [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b], i) => stand(cx + a * r * 0.7, cz + b * r * 0.6, y0, [b * 0.12, -a * 0.14], i * 0.5 - 0.7)); };
  if (id === 'cup' || id === 'material' || id === 'shape') {
    const terr = id === 'material';
    const M = terr ? new THREE.MeshStandardMaterial({ color: 0xb8653a, roughness: 1 }) : plastic(0x9fd8c9, 0.5);
    const cup = vesselMesh(0.78, 0.66, 2.1, M); cup.position.set(0, 0, 0); base.add(cup); B.cupMat = M;
    let floorY = 0.02;
    if (id === 'shape') {
      const slope = new THREE.Mesh(new THREE.CircleGeometry(0.66, 36), plastic(0x9fd8c9, 0.7)); slope.rotation.x = -Math.PI / 2 + 0.28; slope.position.set(0, 0.24, 0); base.add(slope);
      const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.9, 12), plastic(0x7fc4b2, 0.8)); spout.rotation.x = Math.PI / 2 + 0.07; spout.position.set(0, 0.07, 1.08); base.add(spout);
      const tg = label('물 꼭지', { size: 0.22 }); tg.position.set(1.3, 0.5, 1.5); base.add(tg);
      floorY = 0.3; B.route = [[0, 0.08, 0.6], [0, 0.04, 1.52], [0, -0.62, 1.7]];
      B.frame = [[-1.6, -0.3, -1.2], [1.6, 4.2, 1.8]];
    }
    if (id === 'cup') { const slime = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.05, 8, 36), new THREE.MeshStandardMaterial({ color: 0x8b915c, roughness: 1, transparent: true, opacity: 0 })); slime.rotation.x = Math.PI / 2; slime.position.y = 0.06; base.add(slime); B.slime = slime; }
    if (terr) { const wet = new THREE.Mesh(new THREE.CylinderGeometry(0.665, 0.67, 1, 36, 1, true), new THREE.MeshStandardMaterial({ color: 0x7a3d20, roughness: 1, transparent: true, opacity: 0 })); wet.position.y = 0.5; wet.scale.y = 0.6; base.add(wet); B.wet = wet; const tg = label('흙 컵(유약 없음)', { size: 0.22 }); tg.position.set(1.3, 1.6, 0.4); base.add(tg); }
    inCup(0, 0, floorY);
    B.land = [0, floorY, 0]; B.pool = pool(0.64, 0.64); B.poolY = floorY; B.poolMax = 0.42;
    if (id === 'shape') { B.pool = pool(0.22, 0.22); B.poolY = 0.06; B.poolAt = [0, 0, 0.42]; }
  } else if (id === 'tray' || id === 'add' || id === 'borrow') {
    const H = trayHolder(0, 0); base.add(H);
    [-0.85, -0.3, 0.3, 0.85].forEach((x, i) => stand(x, 0, 0.35, [0, (i - 1.5) * 0.05], i * 0.4 - 0.6));
    B.land = [0, 0.06, 0]; B.pool = new THREE.Mesh(new THREE.BoxGeometry(2.28, 1, 1.08), WATER()); B.pool.renderOrder = 2; B.pool.userData.noFrame = true; B.pool.scale.y = 0.001; B.pool.userData.set = (h, y0) => { B.pool.scale.y = Math.max(0.001, h); B.pool.position.y = y0 + h / 2; }; B.poolY = 0.06; B.poolMax = 0.22;
    if (id === 'add') { const slab = box(2.26, 0.1, 1.06, 0xd9cbb0, { roughness: 1 }); slab.position.y = 0.11; base.add(slab); B.slab = slab; B.poolY = 0.16; const tg = label('물 먹는 흙판', { size: 0.22 }); tg.position.set(1.9, 0.5, 0.7); base.add(tg); }
    if (id === 'borrow') {
      const C = new THREE.MeshStandardMaterial({ color: 0xf5f1e6, roughness: 1, side: THREE.DoubleSide });
      const wick = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.02, 0.18), C); wick.position.set(0.95, 0.075, 0.3); base.add(wick);
      const up = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.38, 0.18), C); up.position.set(1.18, 0.26, 0.3); base.add(up);
      const over = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.02, 0.18), C); over.position.set(1.27, 0.45, 0.3); base.add(over);
      const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.3, 8, 8), new THREE.MeshStandardMaterial({ color: 0x9cc7ea, roughness: 1, side: THREE.DoubleSide })); cloth.position.set(1.95, 0.95, 0.3); cloth.rotation.y = 0.45; base.add(cloth);
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.3, 8), mat(0x9aa3ab, { roughness: 0.3, metalness: 0.8 })); bar.rotation.z = Math.PI / 2; bar.position.set(1.95, 1.62, 0.3); base.add(bar);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.62, 8), bar.material); leg.position.set(2.55, 0.81, 0.3); base.add(leg);
      B.wickParts = [wick, up, over]; B.cloth = cloth;
      const t1 = label('면 심지', { size: 0.22 }); t1.position.set(0.9, -0.1, 1.0); base.add(t1);
      const t2 = label('말리는 천', { size: 0.22 }); t2.position.set(2.2, 2.1, 0.5); base.add(t2);
      B.frame = [[-1.7, -0.2, -1.4], [2.8, 4.2, 1.3]];
    }
  } else if (id === 'sub') {
    const T = mat(0xf2f4f6, { roughness: 0.35 });
    const plate = box(2.3, 0.08, 1.0, 0xf7f8f9, { roughness: 0.3 }); plate.position.set(0, 1.25, 1.55); base.add(plate);
    const arm = box(2.3, 0.08, 1.4, 0xf2f4f6, { roughness: 0.35 }); arm.position.set(0, 0.04, 0.3); base.add(arm);
    for (const x of [-1.05, 1.05]) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.3, 0.08), T); s.position.set(x, 0.63, 0.95); s.rotation.x = -0.55; base.add(s); }
    [-0.8, -0.27, 0.27, 0.8].forEach((x, i) => stand(x, 1.55, 0.25, [0, (i - 1.5) * 0.04], i * 0.4 - 0.6));
    B.land = [0, -0.6, 1.9]; B.pool = pool(0.22, 0.22); B.poolY = 0.0; B.poolAt = [0.3, 0.0, 0.85]; B.poolMax = 0.03; B.flat = true;
    B.frame = [[-1.6, -0.6, -0.4], [1.6, 4.2, 2.2]];
  } else if (id === 'size') {
    const dish = vesselMesh(1.55, 1.45, 0.45, plastic(0xc9d7f2, 0.55)); base.add(dish);
    const grid = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.06, 40), plastic(0xe9eef8, 0.55)); grid.position.y = 0.5; base.add(grid);
    [[-0.9, -0.5], [0.9, -0.5], [-0.9, 0.55], [0.9, 0.55]].forEach(([x, z], i) => stand(x, z, 0.08, [0, 0], i * 0.4 - 0.6));
    B.land = [0, 0.03, 0]; B.pool = pool(1.42, 1.42); B.poolY = 0.03; B.poolMax = 0.1;
    B.frame = [[-1.7, -0.2, -1.6], [1.7, 4.2, 1.6]];
  } else if (id === 'use') {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.24, 0.12), mat(0x2d3238, { roughness: 0.4, metalness: 0.5 })); bar.position.set(0, 3.0, -1.5); base.add(bar);
    [-0.9, -0.3, 0.3, 0.9].forEach((x, i) => { stand(x, -1.3, 0.25, [0, 0], 0); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.025, 6, 14), mat(0x9aa3ab, { roughness: 0.3, metalness: 0.85 })); ring.rotation.x = Math.PI / 2; ring.position.set(x, 3.0, -1.36); base.add(ring); });
    B.land = [0, 0.02, -1.3]; B.pool = pool(0.4, 0.4); B.poolY = 0.0; B.poolAt = [0, 0, -1.25]; B.poolMax = 0.03; B.flat = true; B.onlyOut = true;
    B.frame = [[-1.5, -0.2, -1.6], [1.5, 4.2, 0.6]];
  } else if (id === 'reverse') {
    const M = mat(0xd6dbe0, { roughness: 0.3, metalness: 0.6 });
    const arm = box(0.12, 0.12, 3.2, 0xd6dbe0, { roughness: 0.3, metalness: 0.6 }); arm.position.set(0, 4.5, 0.05); base.add(arm);
    const cross = box(2.3, 0.1, 0.16, 0xd6dbe0, { roughness: 0.3, metalness: 0.6 }); cross.position.set(0, 4.45, 1.55); base.add(cross);
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.6, 0.06), M); plate.position.set(0, 4.5, -1.55); base.add(plate);
    [-0.85, -0.28, 0.28, 0.85].forEach((x, i) => { B.brushes.push({ p: [x, 4.4, 1.55], tilt: [0, 0], rotY: i * 0.4 - 0.6, down: true }); const clip = box(0.16, 0.22, 0.2, 0x8a96a3, { roughness: 0.4 }); clip.position.set(x, 4.32, 1.55); base.add(clip); });
    B.land = [0, -0.62, 1.7]; B.pool = pool(0.25, 0.25); B.poolY = 0.0; B.poolAt = [0.2, 0, 0.75]; B.poolMax = 0.03; B.flat = true;
    B.frame = [[-1.6, -0.6, -1.6], [1.6, 4.7, 2.0]];
  }
  return B;
}

export function mountDesign(stage, id) {
  stage.clear();
  const D = DESIGNS[id] || DESIGNS.tray, base = new THREE.Group(); stage.root.add(base);
  base.add(bathroom());
  const B = build(id, base);
  const brushes = B.brushes.map((b, i) => {
    const g = brush(BRUSH_COLORS[i % 4]);
    if (b.down) { g.rotation.z = Math.PI; g.position.set(b.p[0], b.p[1], b.p[2]); g.rotation.y = b.rotY; }
    else { g.position.set(...b.p); g.rotation.set(b.tilt[0], b.rotY, b.tilt[1]); }
    base.add(g); return g;
  });
  if (B.pool) { if (B.poolAt) B.pool.position.set(B.poolAt[0], 0, B.poolAt[2]); else B.pool.position.set(B.land[0], 0, B.land[2]); base.add(B.pool); if (B.flat) B.pool.scale.x = B.pool.scale.z = 0.001; }
  base.traverse((o) => { if (o.isMesh && !o.userData.noFrame) o.castShadow = true; });
  const tag = label(D.short, { size: 0.32 }); tag.position.set(-1.4, 4.9, 0.4); base.add(tag);
  // 솔 끝(물이 떨어지기 시작하는 곳): 칫솔이 서 있으면 손잡이를 타고 내려와 손잡이 끝에서, 거꾸로 매달면 솔에서 바로 떨어진다
  base.updateMatrixWorld(true);
  const starts = brushes.map((g, i) => { const b = B.brushes[i]; const v = new THREE.Vector3(0, b.down ? 3.62 : 0.05, 0); return g.localToWorld(v); });
  const N = 36, R = rng(id.length * 11 + 5), dropMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.04, 8, 6), WATER(), N), dd = new THREE.Object3D(); dropMesh.userData.noFrame = true; dropMesh.frustumCulled = false; base.add(dropMesh);
  const drops = Array.from({ length: N }, (_, i) => ({ t0: 0.04 + (i / N) * 0.55 + R() * 0.02, b: i % starts.length, out: R() < D.floor / WET_G }));
  const grip = (s) => (B.flat ? [s.x, s.z] : [B.land[0] + (s.x - B.land[0]) * 0.4, B.land[2] + (s.z - B.land[2]) * 0.4]);
  const at = (k) => {
    for (let i = 0; i < N; i++) {
      const d = drops[i], u = clamp01((k - d.t0) / 0.09), s = starts[d.b];
      if (u <= 0 || u >= 1 || (B.onlyOut && !d.out)) { dd.position.set(0, -50, 0); dd.scale.setScalar(0.001); }
      else {
        dd.scale.set(1, 1.35, 1);
        const [lx, lz] = grip(s);
        if (B.flat && d.out && B.poolAt) { const p = B.poolAt; dd.position.set(s.x + (p[0] - s.x) * u, s.y + (0.02 - s.y) * u * u, s.z + (p[2] - s.z) * u); }
        else if (B.flat) { dd.position.set(s.x, s.y + (B.land[1] - s.y) * u * u, s.z + (B.land[2] - s.z) * u * 0.3); }
        else if (B.route && !d.out) { const r = B.route; if (u < 0.35) dd.position.set(s.x, s.y + (r[0][1] - s.y) * (u / 0.35), s.z); else if (u < 0.7) { const w = (u - 0.35) / 0.35; dd.position.set(r[0][0] + (r[1][0] - r[0][0]) * w, r[0][1] + (r[1][1] - r[0][1]) * w, r[0][2] + (r[1][2] - r[0][2]) * w); } else { const w = (u - 0.7) / 0.3; dd.position.set(r[1][0], r[1][1] + (r[2][1] - r[1][1]) * w * w, r[1][2] + (r[2][2] - r[1][2]) * w); } }
        else dd.position.set(s.x + (lx - s.x) * u, s.y + (B.poolY + 0.02 - s.y) * u * u, s.z + (lz - s.z) * u);
      }
      dd.updateMatrix(); dropMesh.setMatrixAt(i, dd.matrix);
    }
    dropMesh.instanceMatrix.needsUpdate = true;
    // 물이 모이다가(0~0.65) 밤 동안 마르는 쪽으로(0.65~1) — 끝 높이가 잰 값(floor)에 비례
    const rise = ease.out(clamp01((k - 0.06) / 0.6)), peak = id === 'add' || id === 'borrow' || id === 'material' ? Math.min(1, (D.floor + 4) / WET_G) : D.floor / WET_G, endH = D.floor / WET_G;
    const night = ease.io(clamp01((k - 0.66) / 0.3)), lvl = rise * (peak + (endH - peak) * night);
    if (B.pool) {
      if (B.flat) { const r = Math.max(0.001, Math.sqrt(lvl) * 1.4); B.pool.scale.set(r, Math.max(0.001, 0.02 * (lvl > 0 ? 1 : 0)), r); B.pool.position.y = 0.012; }
      else B.pool.userData.set(B.poolMax * lvl * (WET_G / 9), B.poolY);
    }
    if (B.slime) B.slime.material.opacity = 0.75 * night;
    if (B.wet) { B.wet.material.opacity = 0.5 * rise; B.wet.scale.y = 0.4 + 0.6 * rise; }
    if (B.slab) B.slab.material.color.setHex(rise > 0.3 && night < 0.7 ? 0xa89878 : 0xd9cbb0);
    if (B.wickParts) { const damp = rise > 0.25 && night < 0.8; B.wickParts.forEach((m) => m.material.color.setHex(damp ? 0xcfc3a6 : 0xf5f1e6)); B.cloth.material.color.setHex(damp ? 0x5e93c2 : 0x9cc7ea); }
    if (B.cupMat && id === 'material') B.cupMat.color.setHex(0xb8653a);
    brushes.forEach((g) => { g.userData.bristle.material.color.setHex(k > 0 && night < 0.6 ? 0xcfe2f2 : 0xf6f8fb); });
  };
  at(0);
  const own = { test: { name: '💧 같은 방법으로 시험하기', dur: 6, step: at } };
  const notes = { test: `${META.measure}: ${D.trials.join(' · ')} g, 평균 ${D.floor} g(칫솔이 머금은 물 약 ${WET_G} g, 모형 값). ${D.more}.` };
  let running = null;
  const finish = () => { if (!running) return; running.a.step(1); running = null; };
  stage.update = (dt) => { if (!running) return; running.t += dt / running.a.dur; running.a.step(clamp01(running.t)); if (running.t >= 1) finish(); };
  // 자: 컵 옆에 세운 10 cm(= 2 단위) 자, 1 cm 눈금
  const rl = new THREE.Group(); { const bar = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2, 0.03), mat(0xf4e3a1, { roughness: 0.6 })); bar.position.y = 1; rl.add(bar); for (let i = 0; i <= 10; i++) { const tk = new THREE.Mesh(new THREE.BoxGeometry(i % 5 ? 0.06 : 0.12, 0.012, 0.035), mat(0x333333)); tk.position.set(-0.07 + (i % 5 ? 0 : 0.03), i * 0.2, 0.01); rl.add(tk); } const t = label('10 cm', { size: 0.2 }); t.position.set(0, 2.25, 0); rl.add(t); }
  rl.position.set(B.land[0] + 1.0, Math.max(0, B.poolY), (B.poolAt ? B.poolAt[2] : B.land[2]) + 0.6); rl.visible = false; base.add(rl);
  const api = {
    id, design: D,
    actions: () => Object.entries(own).map(([k, a]) => ({ id: k, name: a.name })),
    run(k) { const a = own[k]; if (!a) return null; finish(); at(0); running = { a, t: 0 }; return notes[k]; },
    setView(v) { const V = VIEWS[v] || VIEWS.angle; stage.setView({ theta: V.theta, phi: V.phi, dist: 10, target: [0, 1.8, 0.2], frame: B.frame }); },
    toggle(what, on) { if (what === 'ruler') rl.visible = on; stage._needFit = true; },
    finish,
    dispose() { finish(); },
  };
  api.setView('angle');
  return api;
}
