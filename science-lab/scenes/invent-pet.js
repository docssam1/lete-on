// 발명 연습 세트 「분리수거 상자를 가득 채우는 페트병 — 부피를 줄이게」의 3D 장면(연습 주제 — 지난 대회 출품작이 아니다).
// 빈 페트병을 그대로 넣으면 병 속 공기 때문에 동그란 채라 분리수거 상자가 금방 찬다(불편 찾기) → 기존 물건: 발로 밟는 캔 압착기 → 발명 기법 8가지로 바꾼 설계 8개.
// 모든 설계는 같은 방법으로 시험한다: 빈 500 mL 병 10개를 그 방법으로 줄이고 1시간 둔 뒤(다시 부푸는지 보려고), 바닥 25 × 20 cm 상자에 넣어 쌓인 높이를 잰다(높이 2 cm = 1 L, 세 번).
// 숫자는 모두 모형 값이고 화면·예시 설명서·테스트가 같은 값을 쓴다.
// 1 단위 = 5 cm. 바닥 y = 0, 벽 z = −3. 왼쪽(x ≈ −1)이 병을 줄이는 자리, 오른쪽(x = 4.5)이 투명한 분리수거 상자.
import { THREE, mat, glossMat, label, relabel, clamp01, ease, roundedBoxGeometry } from './_kit.js';
import { canvasTex, rng } from './_organic.js';

export const BOTTLES = 10;   // 한 번 시험에 넣는 병 수
// tech: 발명 기법 id · floor: 병 10개가 상자에서 차지한 부피(L, 세 번 잰 평균) · trials: 세 번 잰 값 · more: 병 하나에 걸린 시간·다시 부풀었는지 · minus: 아쉬운 점
export const DESIGNS = {
  toss: { tech: null, name: '불편한 장면 — 뚜껑·라벨째 그대로 넣은 페트병', short: '불편한 장면', floor: 9, trials: [8, 10, 9], more: '병 하나에 2초 · 분리수거 상자가 하루 만에 가득 찼어요', what: '빈 페트병을 뚜껑을 닫고 라벨도 붙인 채 그대로 분리수거 상자에 넣었어요. 병 속 공기 때문에 동그란 모양 그대로라 상자가 금방 차요.', minus: '상자를 자주 비워야 하고, 라벨이 붙어 있으면 재활용하기 어려워요.', think: ['상자 속 자리를 가장 많이 차지하는 것은 무엇일까요?', '빈 병 속에는 무엇이 들어 있을까요?'] },
  press: { tech: null, name: '기존 물건 — 발로 밟는 캔 압착기', short: '기존 발 압착기', floor: 5, trials: [4, 6, 5], more: '병 하나에 5초 · 뚜껑을 열어 두면 눌린 병이 다시 부풀어 올라요', what: '캔을 납작하게 밟는 압착기에 페트병을 눕혀 밟았어요. 납작해지지만 발을 떼면 병이 다시 조금 부풀어요.', minus: '뚜껑을 닫은 채면 잘 안 눌리고, 열어 두면 다시 부풀어요. 병이 옆으로 미끄러져 튀어 나가기도 해요.', think: ['눌린 병은 왜 다시 부풀까요?', '납작한 채로 있게 하려면?'] },
  add: { tech: 'add', name: '더하기 — 압착기에 병목을 잡아 주는 뚜껑 홈을 더함', short: '뚜껑 홈 더하기', floor: 3, trials: [2, 4, 3], more: '병 하나에 7초 · 1시간 뒤에도 납작해요', what: '압착기 끝에 병목을 끼우는 홈을 더했어요. 누른 채로 홈에서 뚜껑을 돌려 닫으면 공기가 다시 못 들어가 납작한 채로 있어요.', minus: '뚜껑을 닫는 동안 계속 눌러야 해서 둘이 하면 편해요. 굵기가 다른 병목은 홈에 안 맞아요.', think: ['뚜껑을 닫으면 왜 다시 안 부풀까요?', '혼자서도 쉽게 하려면?'] },
  sub: { tech: 'sub', name: '빼기 — 병 속 공기를 빼고 바로 뚜껑 닫기', short: '공기 빼기', floor: 4, trials: [3, 5, 4], more: '도구 없이 손으로 병 하나에 4초 · 아이 손으로는 끝까지 눌리지 않아요', what: '도구를 쓰지 않고 두 손으로 병을 꽉 쥐어 병 속 공기를 뺀 뒤 바로 뚜껑을 닫았어요. 공기가 다시 못 들어가 쪼그라든 채로 있어요.', minus: '손힘이 약하면 조금밖에 안 줄어요. 단단한 병은 손이 아파요.', think: ['병 속 공기를 빼면 왜 작아질까요?', '손힘을 덜 쓰려면?'] },
  shape: { tech: 'shape', name: '모양 바꾸기 — 수건 짜듯 비틀어 길쭉하게', short: '비틀기', floor: 3, trials: [3, 4, 2], more: '병 하나에 6초 · 비튼 뒤 뚜껑을 닫아야 풀리지 않아요', what: '병을 납작하게 누르는 대신 수건을 짜듯 양쪽을 반대로 비틀었어요. 병이 가늘고 길쭉해져 자리를 덜 차지해요.', minus: '단단한 병은 비틀기 어렵고, 뚜껑을 닫지 않으면 다시 풀려요. 손이 미끄러질 수 있어요.', think: ['비틀면 왜 병이 가늘어질까요?', '손이 덜 미끄러지게 하려면?'] },
  size: { tech: 'size', name: '크기 바꾸기 — 손잡이를 길게 늘인 지렛대 압착기', short: '긴 지렛대', floor: 2, trials: [2, 3, 1], more: '손잡이 길이 50 cm(기존 발판 20 cm) · 아이 힘으로도 끝까지 눌려요', what: '압착기 손잡이를 길게 늘였어요. 받침점에서 멀리 누를수록 작은 힘으로 세게 눌러(지렛대), 아이 힘으로도 병이 끝까지 납작해져요.', minus: '손잡이가 길어 자리를 차지하고, 판 사이에 손가락이 끼지 않게 조심해야 해요.', think: ['손잡이가 길면 왜 힘이 덜 들까요?', '손가락이 끼지 않게 하려면?'] },
  material: { tech: 'material', name: '재료 바꾸기 — 미끄러운 쇠판 대신 거친 고무판', short: '고무판', floor: 4, trials: [4, 5, 3], more: '병이 튀어 나간 횟수 10번 중 0번(기존 4번)', what: '압착기의 매끈한 쇠판에 거친 고무판을 붙였어요. 병이 옆으로 미끄러져 튀어 나가지 않고 가운데에서 눌려요.', minus: '고무판이 닳으면 갈아야 하고, 뚜껑을 열어 두면 여전히 다시 부풀어요.', think: ['고무는 왜 덜 미끄러질까요?', '다시 부풀지 않게 하려면?'] },
  use: { tech: 'use', name: '쓰임 바꾸기 — 부엌 밀대로 바닥부터 밀기', short: '밀대로 밀기', floor: 2, trials: [1, 2, 3], more: '병 하나에 8초 · 공기를 뚜껑 쪽으로 밀어내요', what: '부엌에서 반죽을 미는 밀대로 병을 바닥부터 뚜껑 쪽으로 밀었어요. 공기가 앞으로 밀려 나가고, 끝까지 밀면 뚜껑을 닫아요.', minus: '음식에 쓰는 밀대와 따로 두어야 하고, 병이 굴러가지 않게 잡아야 해요.', think: ['바닥부터 밀면 왜 공기가 잘 빠질까요?', '병이 구르지 않게 하려면?'] },
  reverse: { tech: 'reverse', name: '반대로 하기 — 밖에서 누르지 않고 안의 공기를 빨아내기', short: '공기 빨아내기', floor: 1, trials: [1, 2, 0], more: '펌프를 10번 당기면 병이 저절로 쪼그라들어요 · 병 하나에 12초', what: '밖에서 병을 누르는 대신 병목에 펌프를 끼워 병 속 공기를 빨아냈어요. 안의 공기가 줄면 바깥 공기가 병을 눌러 저절로 쪼그라들어요.', minus: '병 하나에 오래 걸리고, 펌프와 병목 사이가 새면 안 돼요.', think: ['안의 공기를 빼면 무엇이 병을 누를까요?', '더 빨리 빼려면?'] },
  borrow: { tech: 'borrow', name: '빌리기 — 치약 짜개처럼 바닥부터 돌돌 감기', short: '돌돌 감개', floor: 1, trials: [0, 1, 2], more: '손잡이를 돌려 병 하나에 10초 · 감긴 채로 뚜껑을 닫아요', what: '치약을 끝까지 짜는 도구(치약 짜개)를 빌렸어요. 병 바닥을 막대 틈에 끼우고 손잡이를 돌리면 병이 바닥부터 돌돌 감기며 공기가 빠져요.', minus: '병 바닥이 두꺼워 처음 감기 어렵고, 큰 병은 막대 틈에 안 들어가요.', think: ['감을수록 공기는 어디로 갈까요?', '두꺼운 바닥은 어떻게 끼울까요?'] },
};
export const ORDER = ['toss', 'press', 'add', 'sub', 'shape', 'size', 'material', 'use', 'reverse', 'borrow'];
export const TEST = { how: '빈 500 mL 페트병 10개를 그 방법으로 줄이고 1시간 둔 뒤(다시 부푸는지 보려고), 바닥 25 × 20 cm 상자에 넣어 쌓인 높이를 자로 재요. 높이 2 cm = 부피 1 L. 같은 방법으로 세 번.', unit: 'L' };
export const META = { measure: '페트병 10개가 상자에서 차지한 부피', unit: 'L', base: 'press', baseName: '기존 발 압착기', rulerNote: '자를 상자 옆에 세웠어요. 쌓인 높이를 재서 부피로 바꿔요(바닥 25 × 20 cm라 높이 2 cm = 1 L).' };
export const VIEWS = { angle: { theta: 0.55, phi: 1.12, name: '비스듬히' }, front: { theta: 0, phi: 1.4, name: '앞에서' }, top: { theta: 0.3, phi: 0.25, name: '위에서' } };

const BIN = { x: 4.5, w: 5, d: 4, h: 6 };   // 25 × 20 × 30 cm
const TOOL_X = -1.4;
const floorTex = () => canvasTex('inv:pet-floor', 256, 256, (c, w, h) => { c.fillStyle = '#d8d3c8'; c.fillRect(0, 0, w, h); c.fillStyle = '#cdc7ba'; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) if ((x + y) % 2) c.fillRect(x * 64, y * 64, 64, 64); const r = rng(12); for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(90,80,70,${r() * 0.06})`; c.fillRect(r() * w, r() * h, 2, 2); } });
const labelTex = () => canvasTex('inv:pet-label', 256, 64, (c, w, h) => { c.fillStyle = '#2e8b57'; c.fillRect(0, 0, w, h); c.fillStyle = '#f5f0d8'; c.fillRect(0, 26, w, 12); c.fillStyle = '#ffffff'; c.font = 'bold 22px sans-serif'; c.fillText('WATER  WATER', 18, 22); });
const PET = () => new THREE.MeshPhysicalMaterial({ color: 0xcfe8f5, roughness: 0.08, metalness: 0, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false });

function room() {
  const g = new THREE.Group(), ft = floorTex(); ft.repeat.set(4, 4);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 16), new THREE.MeshStandardMaterial({ map: ft, roughness: 0.8 })); floor.rotation.x = -Math.PI / 2; floor.position.set(2, 0, 3); floor.receiveShadow = true; g.add(floor);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(24, 12), mat(0xf1efe8, { roughness: 0.95 })); wall.position.set(2, 6, -3); g.add(wall);
  g.traverse((o) => { o.userData.noFrame = true; });
  return g;
}
// 500 mL 병(길이 20 cm = 4 단위, 굵기 6.5 cm). 축은 +x, 바닥 x = −2, 뚜껑 x = +2, 가운데가 원점
const PROFILE = [[0, 0], [0.5, 0], [0.6, 0.05], [0.65, 0.2], [0.65, 2.55], [0.55, 2.95], [0.35, 3.25], [0.28, 3.4], [0.28, 3.7]].map(([r, y]) => new THREE.Vector2(r, y));
const bodyGeo = new THREE.LatheGeometry(PROFILE, 28);
function bottle({ withLabel = false } = {}) {
  const g = new THREE.Group(), inner = new THREE.Group(); g.add(inner);
  const body = new THREE.Mesh(bodyGeo, PET()); body.rotation.z = -Math.PI / 2; body.position.x = -2; inner.add(body);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.3, 18), glossMat(0x2f74c9, { roughness: 0.35 })); cap.rotation.z = Math.PI / 2; cap.position.x = 1.85; inner.add(cap);
  if (withLabel) { const lb = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 1.3, 28, 1, true), new THREE.MeshStandardMaterial({ map: labelTex(), roughness: 0.6, side: THREE.DoubleSide })); lb.rotation.z = Math.PI / 2; lb.position.x = -0.6; inner.add(lb); }
  g.userData.inner = inner;
  return g;
}
// 병 모양 바꾸기: flat = 두께 비율(1 = 동그람), twist = 비틀기, roll = 바닥부터 감긴 비율
function shapeBottle(b, { flat = 1, twist = 0, roll = 0 }) {
  const I = b.userData.inner;
  if (twist) { I.scale.set(1 + 0.15 * twist, flat, flat); I.rotation.x = twist * 2.4; }
  else { I.scale.set(1 - 0.75 * roll, flat, 1 + 0.45 * (1 - flat)); I.rotation.x = 0; }
  I.position.x = roll ? 2 * 0.75 * roll : 0;
}
const box = (w, h, d, color, o = {}) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, o));

// 줄이는 도구. 돌려주는 것: place(u, flat) — u = 도구 움직임 0~1
function tool(id, base, demo) {
  const T = new THREE.Group(); T.position.x = TOOL_X; base.add(T);
  const steel = (o = {}) => mat(0x9aa3ab, { roughness: 0.3, metalness: 0.8, ...o });
  if (id === 'press' || id === 'add' || id === 'material' || id === 'size') {
    const rubber = id === 'material', plateC = rubber ? 0x26292d : 0xb9c0c7;
    const bot = new THREE.Mesh(roundedBoxGeometry(5.2, 0.16, 2.2, 0.05), rubber ? mat(plateC, { roughness: 1 }) : steel({ color: plateC })); bot.position.y = 0.08; T.add(bot);
    const hinge = new THREE.Group(); hinge.position.set(-2.6, 0.3, 0); T.add(hinge);
    const top = new THREE.Mesh(roundedBoxGeometry(5.2, 0.16, 2.2, 0.05), rubber ? mat(plateC, { roughness: 1 }) : steel({ color: plateC })); top.position.x = 2.6; hinge.add(top);
    for (const z of [-1.0, 1.0]) { const k = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.3, 12), steel()); k.rotation.x = Math.PI / 2; k.position.set(-2.6, 0.3, z); T.add(k); }
    if (id === 'size') {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 4.6, 12), mat(0xe9772e, { roughness: 0.5 })); arm.rotation.z = Math.PI / 2; arm.position.set(7.2, 0.25, 0); hinge.add(arm);
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.2, 14), mat(0x2b2b2b, { roughness: 0.8 })); grip.rotation.x = Math.PI / 2; grip.position.set(9.5, 0.25, 0); hinge.add(grip);
    } else { const pedal = new THREE.Mesh(roundedBoxGeometry(1.2, 0.2, 1.6, 0.06), mat(0x3a3f45, { roughness: 0.7 })); pedal.position.set(4.6, 0.12, 0); hinge.add(pedal); }
    if (id === 'add') { const nk = box(0.5, 0.9, 1.0, 0x5b6470, { roughness: 0.5 }); nk.position.set(2.9, 0.45, 0); T.add(nk); const tg = label('뚜껑 홈', { size: 0.36 }); tg.position.set(3.6, 1.6, 0.8); T.add(tg); }
    demo.position.set(0.2, 0.16, 0);
    if (id === 'size') { T.rotation.y = -Math.PI / 2; demo.rotation.y = -Math.PI / 2; demo.position.set(0, 0.16, 0.2); }
    return (u, flat) => { const close = u < 0.5 ? ease.io(u / 0.5) : 1 - ease.io((u - 0.5) / 0.5), open = id === 'size' ? 0.45 : 0.85; const thick = 1.3 * flat; hinge.rotation.z = open - (open - Math.atan2(thick + 0.08, 2.8)) * close; demo.position.y = 0.16 + 0.65 * flat; };
  }
  if (id === 'use') {
    const board = new THREE.Mesh(roundedBoxGeometry(5.4, 0.18, 2.4, 0.06), mat(0xd8b27e, { roughness: 0.7 })); board.position.y = 0.09; T.add(board);
    const pin = new THREE.Group(), wood = mat(0xc89a5c, { roughness: 0.6 });
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 2.6, 20), wood); roll.rotation.x = Math.PI / 2; pin.add(roll);
    for (const z of [-1.7, 1.7]) { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.8, 12), wood); h.rotation.x = Math.PI / 2; h.position.z = z; pin.add(h); }
    T.add(pin); demo.position.set(0, 0.18, 0);
    return (u, flat) => { const x = -2.3 + 4.2 * clamp01(u); pin.position.set(x, 0.18 + 1.3 * flat + 0.32, 0); pin.rotation.z = -x * 2; demo.position.y = 0.18 + 0.65 * flat; };
  }
  if (id === 'reverse') {
    const pump = new THREE.Group(); pump.position.set(0.6, 0, -1.7); T.add(pump);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 2.6, 18), glossMat(0x3f7fd0, { roughness: 0.3 })); barrel.position.y = 1.3; pump.add(barrel);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.4, 8), steel()); pump.add(rod);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.0, 10), mat(0x2b2b2b)); handle.rotation.x = Math.PI / 2; pump.add(handle);
    const foot = new THREE.Mesh(roundedBoxGeometry(1.2, 0.1, 0.8, 0.04), mat(0x2b2b2b)); foot.position.y = 0.05; pump.add(foot);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(2.05, 0.65, 0), new THREE.Vector3(2.5, 0.8, -0.6), new THREE.Vector3(1.6, 0.5, -1.6), new THREE.Vector3(0.95, 0.35, -1.7)]), 20, 0.06, 8), mat(0x444a52, { roughness: 0.7 })); T.add(tube);
    demo.position.set(0, 0.0, 0);
    return (u, flat) => { const s = Math.abs(Math.sin(u * Math.PI * 5)); rod.position.y = 2.7 + 0.9 * s; handle.position.y = 3.4 + 0.9 * s; demo.position.y = 0.65 * flat; };
  }
  if (id === 'borrow') {
    const stand = new THREE.Group(); stand.position.set(-2.4, 0, 0); T.add(stand);
    for (const z of [-0.95, 0.95]) { const p = box(0.2, 1.4, 0.2, 0x5b6470, { roughness: 0.5 }); p.position.set(0, 0.7, z); stand.add(p); }
    const key = new THREE.Group(); key.position.y = 0.75; stand.add(key);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.3, 12), steel()); rod.rotation.x = Math.PI / 2; key.add(rod);
    const crank = box(0.12, 0.9, 0.12, 0xe9772e, { roughness: 0.5 }); crank.position.set(0, 0.4, 1.25); key.add(crank);
    const rolled = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1.4, 20), PET()); rolled.rotation.x = Math.PI / 2; rolled.scale.set(0.12, 1, 0.12); stand.add(rolled); rolled.position.y = 0.75;
    demo.position.set(-0.1, 0.2, 0);
    return (u, flat, roll) => { key.rotation.z = -u * Math.PI * 8; const r = 0.14 + 0.5 * roll; rolled.scale.set(r, 1, r); demo.position.y = 0.2 + 0.55 * flat; };
  }
  if (id === 'sub' || id === 'shape') {
    const mat2 = new THREE.Mesh(roundedBoxGeometry(5.4, 0.08, 2.4, 0.04), mat(0x8fb8a6, { roughness: 0.9 })); mat2.position.y = 0.04; T.add(mat2);
    const puffs = []; for (let i = 0; i < 6; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), new THREE.MeshBasicMaterial({ color: 0xbfe0ff, transparent: true, opacity: 0 })); p.userData.noFrame = true; T.add(p); puffs.push(p); }
    const tg = label(id === 'sub' ? '공기가 빠져나가요' : '양쪽을 반대로 비틀어요', { size: 0.36 }); tg.position.set(1.2, 2.4, 0.6); T.add(tg);
    demo.position.set(0, 0.1, 0);
    return (u, flat) => { demo.position.y = 0.1 + 0.65 * Math.max(flat, 0.3); puffs.forEach((p, i) => { const w = (u * 3 + i / 6) % 1, on = u > 0.05 && u < 0.7; p.material.opacity = on ? 0.7 * (1 - w) : 0; p.position.set(2.2 + w * 1.4, demo.position.y + 0.2 * Math.sin(i * 2), (i % 3 - 1) * 0.25 * w); p.scale.setScalar(0.6 + w); }); };
  }
  const tg = label('그대로 넣어요', { size: 0.36 }); tg.position.set(0.8, 2.0, 0.6); T.add(tg);
  demo.position.set(0, 0.65, 0);
  return () => {};
}

export function mountDesign(stage, id) {
  stage.clear();
  const D = DESIGNS[id] || DESIGNS.press, base = new THREE.Group(); stage.root.add(base);
  base.add(room());
  // 분리수거 상자(투명, 안쪽 25 × 20 × 30 cm)
  const binG = new THREE.Group(); binG.position.x = BIN.x; base.add(binG);
  const BM = new THREE.MeshPhysicalMaterial({ color: 0xdfe8ee, roughness: 0.15, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false });
  const binBot = new THREE.Mesh(new THREE.BoxGeometry(BIN.w + 0.1, 0.06, BIN.d + 0.1), BM); binBot.position.y = 0.03; binG.add(binBot);
  for (const [w, d, x, z] of [[BIN.w, 0.06, 0, BIN.d / 2], [BIN.w, 0.06, 0, -BIN.d / 2], [0.06, BIN.d, BIN.w / 2, 0], [0.06, BIN.d, -BIN.w / 2, 0]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(w, BIN.h, d), BM); p.position.set(x, BIN.h / 2, z); binG.add(p); }
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(BIN.w, BIN.h, BIN.d)), new THREE.LineBasicMaterial({ color: 0x5f7a8c })); edges.position.y = BIN.h / 2; binG.add(edges);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.8), new THREE.MeshStandardMaterial({ map: canvasTex('inv:pet-sign', 256, 96, (c, w, h) => { c.fillStyle = '#2f74c9'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = 'bold 40px sans-serif'; c.fillText('투명 페트병', 22, 62); }), roughness: 0.6 })); sign.position.set(0, BIN.h - 0.7, BIN.d / 2 + 0.05); binG.add(sign);
  // 줄일 병(앞의 도구 자리)
  const demo = bottle({ withLabel: id === 'toss' }); base.add(demo);
  const place = tool(id, base, demo); demo.position.x += TOOL_X;
  // 상자에 들어갈 병 10개: 1시간 뒤 두께(finalFlat)로 층을 쌓아 높이 = floor × 2 cm
  const hCm = D.floor * 2, perRow = hCm >= 14 ? 3 : 2, layers = Math.ceil(BOTTLES / perRow), layerU = hCm / 5 / layers;
  const finalFlat = Math.min(1, layerU / 1.3), twist = id === 'shape';
  const pile = Array.from({ length: BOTTLES }, (_, i) => {
    const b = bottle({ withLabel: id === 'toss' }); shapeBottle(b, twist ? { flat: finalFlat, twist: 1 } : { flat: finalFlat, roll: id === 'borrow' ? 0.6 : 0 });
    const L = Math.floor(i / perRow), c = i % perRow, z = perRow === 3 ? (c - 1) * 1.3 : (c - 0.5) * 1.7;
    b.userData.slot = [BIN.x + (L % 2 ? 0.25 : -0.25) + (id === 'borrow' ? -0.6 : 0), 0.06 + layerU * (L + 0.5), z];
    b.visible = false; base.add(b); return b;
  });
  const level = new THREE.Mesh(new THREE.PlaneGeometry(BIN.w + 0.4, BIN.d + 0.4), new THREE.MeshBasicMaterial({ color: 0xe5546d, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); level.rotation.x = -Math.PI / 2; level.position.set(BIN.x, 0.06 + hCm / 5, 0); level.userData.noFrame = true; base.add(level);
  const meter = label('상자: 비어 있음', { size: 0.42 }); meter.position.set(BIN.x + 1.4, BIN.h + 1.0, 0.4); base.add(meter);
  base.traverse((o) => { if (o.isMesh && !o.userData.noFrame && o.material && !o.material.transparent) o.castShadow = true; });
  const tag = label(D.short, { size: 0.46 }); tag.position.set(TOOL_X - 1.6, 4.6, 0.5); base.add(tag);
  // 시험: 0~0.45 병 하나를 줄임(누르면 더 납작했다가 다시 부풂 — 뚜껑을 열어 둔 압착기) · 0.45~0.92 병 10개가 상자에 들어감 · 끝에 높이 표시
  const squeeze = id === 'press' || id === 'material' ? Math.max(0.12, finalFlat * 0.45) : finalFlat;
  const at = (k) => {
    const u = clamp01(k / 0.45);
    let f = 1, roll = 0;
    if (id === 'toss') f = 1;
    else if (id === 'press' || id === 'material') f = u < 0.5 ? 1 - (1 - squeeze) * ease.io(u / 0.5) : squeeze + (finalFlat - squeeze) * ease.out((u - 0.5) / 0.5);
    else if (id === 'borrow') { roll = 0.6 * ease.io(u); f = 1 - (1 - finalFlat) * ease.io(u); }
    else f = 1 - (1 - finalFlat) * ease.io(id === 'add' || id === 'size' ? Math.min(1, u / 0.5) : u);
    shapeBottle(demo, twist ? { flat: f, twist: ease.io(u) } : { flat: f, roll });
    place(u, f, roll);
    pile.forEach((b, i) => { const t0 = 0.47 + (i / BOTTLES) * 0.4, w = clamp01((k - t0) / 0.06); b.visible = k > t0; const s = b.userData.slot; b.position.set(s[0], s[1] + (BIN.h + 2 - s[1]) * (1 - ease.out(w)) * (w < 1 ? 1 : 0), s[2]); b.rotation.y = (1 - w) * 0.6; });
    const n = pile.filter((b) => b.visible).length;
    level.material.opacity = k >= 0.94 ? 0.55 : 0;
    relabel(meter, k >= 0.94 ? `높이 ${hCm} cm = ${D.floor} L` : n ? `병 ${n}/${BOTTLES}` : '상자: 비어 있음', { size: 0.42 });
  };
  at(0);
  const own = { test: { name: '♻️ 같은 방법으로 시험하기', dur: 7, step: at } };
  const notes = { test: `${META.measure}: ${D.trials.join(' · ')} L, 평균 ${D.floor} L(쌓인 높이 ${hCm} cm, 모형 값). ${D.more}.` };
  let running = null;
  const finish = () => { if (!running) return; running.a.step(1); running = null; };
  stage.update = (dt) => { if (!running) return; running.t += dt / running.a.dur; running.a.step(clamp01(running.t)); if (running.t >= 1) finish(); };
  // 자: 상자 앞 오른쪽 모서리에 세운 30 cm(6 단위), 5 cm마다 굵은 눈금
  const rl = new THREE.Group(); { const bar = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6, 0.04), mat(0xf4e3a1, { roughness: 0.6 })); bar.position.y = 3; rl.add(bar); for (let i = 0; i <= 30; i++) { const tk = new THREE.Mesh(new THREE.BoxGeometry(i % 5 ? 0.12 : 0.26, 0.02, 0.05), mat(0x333333)); tk.position.set(-0.13 + (i % 5 ? 0 : 0.07), i * 0.2, 0.02); rl.add(tk); } const t = label('30 cm', { size: 0.34 }); t.position.set(0, 6.45, 0); rl.add(t); }
  rl.position.set(BIN.x + BIN.w / 2 + 0.35, 0, BIN.d / 2 + 0.1); rl.visible = false; base.add(rl);
  const FRAME = id === 'size' ? [[TOOL_X - 1.6, 0, -2.8], [BIN.x + BIN.w / 2 + 0.6, BIN.h + 0.4, 7.4]] : [[TOOL_X - 2.9, 0, -2.2], [BIN.x + BIN.w / 2 + 0.6, BIN.h + 0.4, 2.4]];
  const api = {
    id, design: D,
    actions: () => Object.entries(own).map(([k, a]) => ({ id: k, name: a.name })),
    run(k) { const a = own[k]; if (!a) return null; finish(); at(0); running = { a, t: 0 }; return notes[k]; },
    setView(v) { const V = VIEWS[v] || VIEWS.angle; stage.setView({ theta: V.theta, phi: V.phi, dist: 18, target: [1.5, 2.5, 0], frame: FRAME }); },
    toggle(what, on) { if (what === 'ruler') rl.visible = on; stage._needFit = true; },
    finish,
    dispose() { finish(); },
  };
  api.setView('angle');
  return api;
}
