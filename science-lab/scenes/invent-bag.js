// 발명 연습 세트 「책상 옆 가방 고리 — 가방이 떨어지지 않게」의 3D 장면(연습 주제 — 지난 대회 출품작이 아니다).
// 교실 책상 옆 고리에 건 가방이 지나가는 친구에게 부딪히면 툭 떨어지고, 통로로 튀어나와 걸려 넘어질 수 있다(불편 찾기) → 기존 물건: 짧은 책상 고리 → 발명 기법 8가지로 바꾼 설계 8개.
// 모든 설계는 같은 방법으로 시험한다: 책 넣은 가방(3 kg)을 걸고, 통로 쪽에서 같은 높이(30 cm)로 당겼다 놓은 모래주머니 추로 20번 친다. 가방이 떨어진 횟수를 센다(떨어지면 다시 건다, 세 번).
// 숫자는 모두 모형 값이고 화면·예시 설명서·테스트가 같은 값을 쓴다.
// 1 단위 = 10 cm. 바닥 y = 0, 책상(60 × 40 cm, 높이 70 cm)은 x = −3 ~ 3, z = −2 ~ 2. 통로는 책상 오른쪽(+x).
import { THREE, mat, glossMat, label, relabel, clamp01, ease, roundedBoxGeometry } from './_kit.js';
import { canvasTex, rng } from './_organic.js';

export const HITS = 20;   // 한 번 시험에 추로 치는 횟수
// tech: 발명 기법 id · floor: 20번 쳤을 때 가방이 떨어진 횟수(세 번 잰 평균) · trials: 세 번 잰 값 · more: 통로로 튀어나온 폭·걸고 빼는 시간 · minus: 아쉬운 점
export const DESIGNS = {
  chair: { tech: null, name: '불편한 장면 — 의자 등받이에 걸어 둔 가방', short: '불편한 장면', floor: 14, trials: [13, 15, 14], more: '의자를 빼거나 앉을 때마다 가방이 미끄러져요', what: '책상 고리가 작아서 가방을 의자 등받이에 걸어 두었어요. 친구가 지나가다 부딪히거나 의자를 움직이면 가방이 툭 떨어져요.', minus: '떨어진 가방에 친구가 걸려 넘어질 수 있고, 안의 물건이 쏟아져요.', think: ['가방은 언제, 왜 떨어질까요?', '떨어진 가방 때문에 누가 불편할까요?'] },
  hook: { tech: null, name: '기존 물건 — 책상 옆 짧은 고리', short: '기존 책상 고리', floor: 9, trials: [8, 10, 9], more: '통로로 튀어나온 폭 9 cm · 걸고 빼는 데 2초', what: '책상 옆면에 달린 짧은 쇠고리예요. 걸고 빼기는 쉽지만, 부딪혀 가방이 흔들리면 끈이 고리 끝으로 미끄러져 빠져요.', minus: '고리 끝이 거의 평평해서 끈이 잘 빠지고, 가방이 통로로 튀어나와요.', think: ['이 고리가 이미 잘하는 것은 무엇인가요?', '끈이 고리에서 빠지는 순간 무슨 일이 일어날까요?'] },
  add: { tech: 'add', name: '더하기 — 고리에 미끄럼 막는 고무 덮개를 더함', short: '고무 덮개 더하기', floor: 4, trials: [3, 5, 4], more: '고무가 끈을 붙잡아요 · 걸고 빼는 데 3초', what: '쇠고리에 말랑한 고무관을 씌웠어요. 고무가 끈과 마찰해서 흔들려도 끈이 덜 미끄러져요.', minus: '세게 부딪히면 그래도 빠지고, 고무가 낡으면 갈라져요.', think: ['고무를 씌우면 왜 덜 미끄러질까요?', '마찰을 더 크게 하려면?'] },
  sub: { tech: 'sub', name: '빼기 — 고리를 빼고 책상 아래 그물 받침에 넣기', short: '고리 빼고 그물 받침', floor: 1, trials: [0, 2, 1], more: '통로로 튀어나온 폭 0 cm · 넣고 빼는 데 4초', what: '옆 고리를 아예 빼고, 책상 아래 다리 사이에 그물 받침을 달아 가방을 넣었어요. 추가 책상을 쳐도 가방은 그물 안에 있어요.', minus: '발을 뻗을 자리가 좁아지고, 그물 아래에 먼지가 쌓여요. 가방을 꺼낼 때 몸을 숙여야 해요.', think: ['고리를 빼면 무엇이 좋아지고 무엇이 불편해지나요?', '발 자리를 덜 차지하게 하려면?'] },
  shape: { tech: 'shape', name: '모양 바꾸기 — 끝이 위로 휜 J자 갈고리', short: 'J자 갈고리', floor: 2, trials: [1, 3, 2], more: '고리 끝을 2 cm 위로 휨 · 걸고 빼는 데 2초', what: '고리 끝을 J자처럼 위로 휘었어요. 가방이 흔들려 끈이 올라가도 휜 끝에 걸려 빠지지 않아요.', minus: '가방이 크게 튀어 오르면 넘어가 빠지고, 통로로 튀어나온 것은 그대로예요.', think: ['끝이 위로 휘면 왜 끈이 덜 빠질까요?', '얼마나 휘어야 걸고 빼기도 쉬울까요?'] },
  size: { tech: 'size', name: '크기 바꾸기 — 길고 깊은 큰 고리', short: '큰 고리', floor: 6, trials: [5, 7, 6], more: '통로로 튀어나온 폭 15 cm(기존 9 cm)', what: '짧은 고리를 길고 깊게 키웠어요. 끈이 고리 안쪽 깊이 들어가 덜 빠져요.', minus: '가방이 통로로 더 튀어나와 지나가는 친구가 더 자주 부딪히고 걸려 넘어질 수 있어요.', think: ['크게 하면 좋아진 것과 나빠진 것은?', '깊지만 튀어나오지 않게 하려면?'] },
  material: { tech: 'material', name: '재료 바꾸기 — 쇠고리 대신 찍찍이(벨크로) 띠', short: '찍찍이 띠', floor: 3, trials: [2, 4, 3], more: '걸고 빼는 데 6초 · 뗄 때 「찌익」 소리가 나요', what: '쇠고리 대신 찍찍이 띠를 달아 가방 끈을 감싸 붙였어요. 띠가 끈을 감고 있어 흔들려도 덜 빠져요.', minus: '걸고 빼는 데 오래 걸리고, 먼지가 끼면 잘 안 붙어요. 수업 중 떼는 소리가 커요.', think: ['찍찍이는 어떻게 서로 붙을까요?', '소리가 덜 나게 하려면?'] },
  use: { tech: 'use', name: '쓰임 바꾸기 — 등산용 고리(카라비너)를 가방 고리로', short: '카라비너 고리', floor: 2, trials: [2, 3, 1], more: '걸쇠를 열고 닫는 데 5초', what: '등산 가방에 쓰던 고리(카라비너)를 책상 고리에 끼우고 가방 끈을 걸었어요. 걸쇠가 닫혀 있어 끈이 빠져나갈 틈이 없어요.', minus: '걸쇠를 열고 닫기 번거로워서 쉬는 시간에 급할 때 불편해요. 떨어뜨리면 잃어버리기 쉬워요.', think: ['다른 곳에서 쓰던 물건 중 「잠기는 고리」는 또 무엇이 있을까요?', '한 손으로 열 수 있게 하려면?'] },
  reverse: { tech: 'reverse', name: '반대로 하기 — 고리를 통로 쪽이 아니라 책상 안쪽으로', short: '안쪽으로 돌린 고리', floor: 1, trials: [1, 2, 0], more: '통로로 튀어나온 폭 0 cm · 앉으면 무릎에 닿을 수 있어요', what: '고리를 통로 쪽 바깥이 아니라 책상 다리 안쪽으로 돌려 달았어요. 가방이 책상 아래로 들어가 추(친구)가 가방을 직접 치지 못해요.', minus: '앉으면 다리에 가방이 닿을 수 있고, 걸 때 몸을 숙여야 해요.', think: ['방향을 뒤집으니 무엇이 달라졌나요?', '다리에 닿지 않게 하려면?'] },
  borrow: { tech: 'borrow', name: '빌리기 — 덩굴손처럼 감아 쥐는 용수철 고리', short: '덩굴손 고리', floor: 1, trials: [0, 1, 2], more: '끈을 밀어 넣으면 용수철이 감아요 · 걸고 빼는 데 3초', what: '오이·포도 덩굴손이 기둥을 감아 쥐는 모습을 빌렸어요. 고리 끝의 둥글게 말린 용수철 틈으로 끈을 밀어 넣으면 용수철이 끈을 감싸, 흔들려도 빠지지 않아요.', minus: '용수철이 약하면 가방 무게에 펴지고, 너무 세면 끈을 빼기 힘들어요.', think: ['덩굴손은 왜 바람에도 떨어지지 않을까요?', '용수철 세기는 어떻게 맞출까요?'] },
};
export const ORDER = ['chair', 'hook', 'add', 'sub', 'shape', 'size', 'material', 'use', 'reverse', 'borrow'];
export const TEST = { how: '책 넣은 가방(3 kg)을 걸고, 통로 쪽에서 모래주머니 추(500 g)를 30 cm 높이로 당겼다 놓아 20번 쳐요(친구가 지나가며 부딪히는 것 대신). 가방이 떨어진 횟수를 세고, 떨어지면 다시 걸어요. 같은 방법으로 세 번.', unit: '번' };
export const META = { measure: '추로 20번 쳤을 때 가방이 떨어진 횟수', unit: '번', base: 'hook', baseName: '기존 책상 고리', rulerNote: '자를 책상 옆면에 댔어요. 고리와 가방이 통로로 얼마나 튀어나오는지 재 봐요 — 많이 튀어나오면 지나가다 걸려 넘어질 수 있어요.' };
export const VIEWS = { angle: { theta: 0.85, phi: 1.2, name: '비스듬히' }, aisle: { theta: Math.PI / 2, phi: 1.32, name: '통로에서' }, top: { theta: 0.6, phi: 0.22, name: '위에서' } };

const floorTex = () => canvasTex('inv:class-floor', 512, 512, (c, w, h) => { const r = rng(8); for (let i = 0; i < 8; i++) { const v = 196 + Math.floor(r() * 20); c.fillStyle = `rgb(${v},${v - 30},${v - 70})`; c.fillRect(0, i * 64, w, 62); c.fillStyle = 'rgba(90,60,30,0.3)'; c.fillRect(0, i * 64 + 62, w, 2); } });
const deskTex = () => canvasTex('inv:desk-top', 256, 256, (c, w, h) => { c.fillStyle = '#e8d6b3'; c.fillRect(0, 0, w, h); const r = rng(9); c.strokeStyle = 'rgba(150,110,60,0.18)'; for (let i = 0; i < 30; i++) { c.lineWidth = 1 + r() * 2; c.beginPath(); const y = r() * h; c.moveTo(0, y); c.bezierCurveTo(w * 0.3, y + 6, w * 0.6, y - 6, w, y + 3); c.stroke(); } });
const easeIn = (t) => t * t;
const STEEL = () => mat(0x9aa3ab, { roughness: 0.3, metalness: 0.85 });

// 교실: 나무 바닥 + 뒤 벽 + 통로 표시 줄. 카메라 맞춤에서 뺀다
function classroom() {
  const g = new THREE.Group(), ft = floorTex(); ft.repeat.set(3, 3);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(26, 20), new THREE.MeshStandardMaterial({ map: ft, roughness: 0.7 })); floor.rotation.x = -Math.PI / 2; floor.position.set(3, 0, 2); floor.receiveShadow = true; g.add(floor);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(26, 14), mat(0xeef1ea, { roughness: 0.95 })); wall.position.set(3, 7, -5); g.add(wall);
  for (const x of [5.2, 9.2]) { const t = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 14), mat(0xf2c94c, { roughness: 0.8 })); t.rotation.x = -Math.PI / 2; t.position.set(x, 0.005, 2); g.add(t); }
  g.traverse((o) => { o.userData.noFrame = true; });
  return g;
}
// 책상: 상판 + 쇠 다리 4개 + 옆 테두리
function desk() {
  const g = new THREE.Group();
  const top = new THREE.Mesh(roundedBoxGeometry(6, 0.3, 4, 0.08), new THREE.MeshStandardMaterial({ map: deskTex(), roughness: 0.6 })); top.position.y = 6.85; g.add(top);
  const M = STEEL();
  for (const [x, z] of [[-2.8, -1.8], [2.8, -1.8], [-2.8, 1.8], [2.8, 1.8]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 6.7, 12), M); l.position.set(x, 3.35, z); g.add(l); }
  for (const x of [-2.8, 2.8]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.5, 3.7), M); r.position.set(x, 6.45, 0); g.add(r); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.6, 10), M); b.rotation.x = Math.PI / 2; b.position.set(x, 1.0, 0); g.add(b); }
  return g;
}
function chairMesh() {
  const g = new THREE.Group(), M = STEEL(), W = mat(0xd9b98a, { roughness: 0.6 });
  const seat = new THREE.Mesh(roundedBoxGeometry(3.6, 0.25, 3.4, 0.08), W); seat.position.y = 4.1; g.add(seat);
  const back = new THREE.Mesh(roundedBoxGeometry(3.6, 1.4, 0.2, 0.08), W); back.position.set(0, 6.4, 1.6); g.add(back);
  for (const [x, z] of [[-1.6, -1.5], [1.6, -1.5], [-1.6, 1.5], [1.6, 1.5]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.1, 10), M); l.position.set(x, 2.05, z); g.add(l); }
  for (const x of [-1.6, 1.6]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.9, 10), M); p.position.set(x, 5.6, 1.6); g.add(p); }
  return g;
}
// 가방: 원점 = 손잡이 끈 꼭대기(거는 자리). 몸통 30 × 36 × 13 cm
function bag() {
  const g = new THREE.Group(), C = mat(0x2f4a7a, { roughness: 0.75 });
  const body = new THREE.Mesh(roundedBoxGeometry(3, 3.6, 1.3, 0.35), C); body.position.y = -2.4; g.add(body);
  const pocket = new THREE.Mesh(roundedBoxGeometry(2.2, 1.4, 0.3, 0.15), mat(0x3d5f98, { roughness: 0.75 })); pocket.position.set(0, -3.1, 0.72); g.add(pocket);
  const zip = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.06, 0.05), mat(0xf0c33c, { roughness: 0.4 })); zip.position.set(0, -2.45, 0.88); g.add(zip);
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.07, 8, 24, Math.PI), mat(0x1e2f52, { roughness: 0.8 })); strap.position.y = -0.6; g.add(strap);
  return g;
}

// 설계마다: 거는 자리(hang) · 가방 방향(rotY) · 추가 치는 자리(hit) · 떨어지면 떨어질 자리(fall) · 튀어나온 끝(out, 자 대기)
function build(id, base) {
  const B = { hang: [3.6, 6.25, 0], rotY: Math.PI / 2, hit: null, fall: null, frame: [[0.2, 1.2, -1.6], [7.3, 8.2, 2.1]] };
  const M = STEEL();
  const plate = (x, y, z, w = 0.06) => { const p = new THREE.Mesh(new THREE.BoxGeometry(w, 0.5, 0.5), M); p.position.set(x, y, z); base.add(p); };
  // 쇠고리: 책상 옆면(x = 2.86)에서 +x로 len, 끝을 up만큼 위로
  const hookArm = (len, up, r = 0.05) => {
    plate(2.9, 6.3, 0);
    const pts = [new THREE.Vector3(2.92, 6.25, 0), new THREE.Vector3(2.92 + len * 0.7, 6.18, 0), new THREE.Vector3(2.92 + len, 6.2, 0), new THREE.Vector3(2.92 + len + 0.04, 6.2 + up, 0)];
    const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, r, 8), M); base.add(t);
    return 2.92 + len * 0.65;
  };
  if (id === 'chair') {
    const C = chairMesh(); C.position.set(0, 0, 3.4); base.add(C);
    B.hang = [1.6, 7.0, 5.15]; B.rotY = 0; B.fall = [2.6, 0, 6.2];
    B.frame = [[-1.8, 0.5, 0], [6.4, 8.4, 6.4]];
  } else if (id === 'hook' || id === 'add') {
    B.hang[0] = hookArm(0.6, 0.08);
    if (id === 'add') { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.55, 14), mat(0xb5442f, { roughness: 0.9 })); s.rotation.z = Math.PI / 2; s.position.set(3.25, 6.2, 0); base.add(s); }
  } else if (id === 'shape') {
    B.hang[0] = hookArm(0.6, 0.35);
  } else if (id === 'size') {
    B.hang[0] = hookArm(1.2, 0.18); B.hang[1] = 6.2;
  } else if (id === 'material') {
    plate(2.9, 6.3, 0);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.08, 6, 20), mat(0x222428, { roughness: 1 })); band.scale.set(1, 1.3, 0.5); band.rotation.y = Math.PI / 2; band.position.set(3.25, 6.0, 0); base.add(band);
    B.hang = [3.3, 5.72, 0];
   
  } else if (id === 'use') {
    const x = hookArm(0.6, 0.08);
    const cb = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.06, 8, 24), glossMat(0xe9772e, { roughness: 0.3, metalness: 0.4 })); cb.scale.set(0.7, 1.2, 1); cb.position.set(x, 5.9, 0); base.add(cb);
    const gate = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 8), STEEL()); gate.position.set(x + 0.2, 5.9, 0); base.add(gate);
    B.hang = [x, 5.55, 0];
   
  } else if (id === 'borrow') {
    plate(2.9, 6.3, 0);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 8), M); arm.rotation.z = Math.PI / 2; arm.position.set(3.1, 6.25, 0); base.add(arm);
    const coil = []; for (let i = 0; i <= 80; i++) { const a = (i / 80) * Math.PI * 2 * 2.6; coil.push(new THREE.Vector3(3.55 + Math.cos(a) * 0.26, 6.15 + Math.sin(a) * 0.26, -0.18 + (i / 80) * 0.36)); }
    base.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coil), 160, 0.035, 6), glossMat(0x6aa84f, { roughness: 0.3, metalness: 0.5 })));
    B.hang = [3.55, 6.05, 0];
   
  } else if (id === 'reverse') {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.5, 0.5), M); p.position.set(2.66, 6.3, 0); base.add(p);
    const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(2.64, 6.25, 0), new THREE.Vector3(2.2, 6.18, 0), new THREE.Vector3(2.0, 6.28, 0)]), 16, 0.05, 8), M); base.add(t);
    B.hang = [2.25, 6.2, 0]; B.rotY = Math.PI / 2; B.hit = [2.95, 4.4, 1.8]; B.inside = true;
  } else if (id === 'sub') {
    const net = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.04, 3.4), new THREE.MeshStandardMaterial({ color: 0x3b6b52, roughness: 1, transparent: true, opacity: 0.7, wireframe: true })); net.position.set(0, 2.2, 0); base.add(net);
    for (const x of [-2.7, 2.7]) for (const z of [-1.7, 1.7]) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 4.3, 6), mat(0x3b6b52)); s.position.set(x, 4.35, z); base.add(s); }
    B.hang = [0.4, 6.45, 0]; B.rotY = Math.PI / 2; B.hit = [2.95, 4.4, 1.8]; B.inside = true; B.fall = [3.9, 0, 0.8];
   
  }
  if (!B.hit) B.hit = [B.hang[0] + (B.rotY ? 0.65 : 1.5), B.hang[1] - 2.4, B.hang[2] + (B.rotY ? 0 : 0)];
  if (!B.fall) B.fall = [B.hang[0] + 0.9, 0, B.hang[2] + 0.4];
  return B;
}

export function mountDesign(stage, id) {
  stage.clear();
  const D = DESIGNS[id] || DESIGNS.hook, base = new THREE.Group(); stage.root.add(base);
  base.add(classroom()); base.add(desk());
  const B = build(id, base);
  const G = bag(); base.add(G);
  // 가방 놓기: 걸린 자리(흔들림 sway) · 떨어지는 중(f 0~1)
  const restRot = [0, B.rotY, 0], restPos = B.hang;
  const putBag = (sway, f) => {
    if (f <= 0) { G.position.set(...restPos); G.rotation.set(restRot[0], restRot[1], restRot[2] + sway); return; }
    const u = easeIn(clamp01(f)), x0 = restPos[0], y0 = restPos[1], yEnd = 4.25;
    G.position.set(x0 + (B.fall[0] - x0) * f, y0 + (yEnd - y0) * u + 0.4 * Math.sin(f * Math.PI), restPos[2] + (B.fall[2] - restPos[2]) * f);
    G.rotation.set(restRot[0], restRot[1], restRot[2] - 0.5 * u);
  };
  // 추: 모래주머니 + 줄 + 받침대(통로 쪽). 줄 길이 3, 당기는 각도 0.75(30 cm 높이)
  const L = 3, A = 0.75, hit = new THREE.Vector3(...B.hit), r = 0.38, pivot = new THREE.Vector3(hit.x + r, hit.y + L, hit.z);
  const stand = new THREE.Group(), SM = mat(0x6b7480, { roughness: 0.4, metalness: 0.5 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, pivot.y + 0.2, 10), SM); pole.position.set(pivot.x + 2.6, (pivot.y + 0.2) / 2, pivot.z); stand.add(pole);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.7, 10), SM); beam.rotation.z = Math.PI / 2; beam.position.set(pivot.x + 1.3, pivot.y + 0.1, pivot.z); stand.add(beam);
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.7, 0.12, 20), SM); foot.position.set(pivot.x + 2.6, 0.06, pivot.z); stand.add(foot);
  base.add(stand);
  const swing = new THREE.Group(); swing.position.copy(pivot); base.add(swing);
  const string = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, L, 6), mat(0x444444)); string.position.y = -L / 2; swing.add(string);
  const bob = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat(0xc9a46a, { roughness: 1 })); bob.scale.set(1, 1.15, 1); bob.position.y = -L; swing.add(bob);
  const counter = label(`툭 0/${HITS} · 떨어짐 0`, { size: 0.42 }); counter.position.set(pivot.x + 2.6, 1.4, pivot.z + 0.6); base.add(counter);
  base.traverse((o) => { if (o.isMesh && !o.userData.noFrame) o.castShadow = true; });
  const tag = label(D.short, { size: 0.5 }); tag.position.set(B.frame[0][0] + 0.6, B.frame[1][1] + 0.5, 0.5); base.add(tag);
  // 시험: 20번 치기. j번째 친 뒤 떨어지는지는 떨어진 횟수(floor)를 20번에 고르게 나눠 정한다(모형)
  const falls = (j) => Math.floor(((j + 1) * D.floor) / HITS) > Math.floor((j * D.floor) / HITS);
  const at = (k) => {
    const t = k * HITS, j = Math.min(HITS - 1, Math.floor(t)), c = k >= 1 ? 1 : t - j;
    const ang = c < 0.4 ? A * ease.out(c / 0.4) : c < 0.55 ? A * (1 - easeIn((c - 0.4) / 0.15)) : 0.06 * Math.sin((c - 0.55) * 30) * (1 - c);
    swing.rotation.z = k > 0 ? ang : 0;
    const struck = c >= 0.55 && k > 0, fell = struck && falls(j), sway = struck && !B.inside ? -0.28 * Math.exp(-(c - 0.55) * 6) * Math.cos((c - 0.55) * 18) : 0;
    putBag(sway, fell && k < 1 ? clamp01((c - 0.6) / 0.3) : 0);
    let n = 0; for (let i = 0; i < (k >= 1 ? HITS : j + (struck ? 1 : 0)); i++) if (falls(i)) n++;
    relabel(counter, k <= 0 ? `툭 0/${HITS} · 떨어짐 0` : `툭 ${k >= 1 ? HITS : j + 1}/${HITS} · 떨어짐 ${n}`, { size: 0.42 });
  };
  at(0);
  const own = { test: { name: '🎒 같은 방법으로 시험하기', dur: 9, step: at } };
  const notes = { test: `${META.measure}: ${D.trials.join(' · ')}번, 평균 ${D.floor}번(20번 중, 모형 값). ${D.more}.` };
  let running = null;
  const finish = () => { if (!running) return; running.a.step(1); running = null; };
  stage.update = (dt) => { if (!running) return; running.t += dt / running.a.dur; running.a.step(clamp01(running.t)); if (running.t >= 1) finish(); };
  // 자: 책상 옆면에서 통로 쪽으로 20 cm(2 단위), 5 cm 눈금
  const rl = new THREE.Group(); { const bar = new THREE.Mesh(new THREE.BoxGeometry(2, 0.03, 0.3), mat(0xf4e3a1, { roughness: 0.6 })); bar.position.x = 1; rl.add(bar); for (let i = 0; i <= 4; i++) { const tk = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.035, i % 2 ? 0.12 : 0.22), mat(0x333333)); tk.position.set(i * 0.5, 0.02, -0.04); rl.add(tk); } const t = label('20 cm', { size: 0.34 }); t.position.set(1, 0.45, 0); rl.add(t); }
  rl.position.set(2.92, 7.02, 1.2); rl.visible = false; base.add(rl);
  const api = {
    id, design: D,
    actions: () => Object.entries(own).map(([k, a]) => ({ id: k, name: a.name })),
    run(k) { const a = own[k]; if (!a) return null; finish(); at(0); running = { a, t: 0 }; return notes[k]; },
    setView(v) { const V = VIEWS[v] || VIEWS.angle; stage.setView({ theta: V.theta, phi: V.phi, dist: 22, target: [2.5, 4.5, 1], frame: B.frame }); },
    toggle(what, on) { if (what === 'ruler') rl.visible = on; stage._needFit = true; },
    finish,
    dispose() { finish(); },
  };
  api.setView('angle');
  return api;
}
