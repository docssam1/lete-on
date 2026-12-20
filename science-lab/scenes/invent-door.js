// 발명 연습 세트 「바람에 꽝 닫히는 문 — 손가락이 끼지 않게」의 3D 장면(연습 주제 — 지난 대회 출품작이 아니다).
// 창문을 열어 두면 바람에 방문이 꽝 닫혀 문틀(손잡이 쪽)에 손가락이 낄 수 있다(불편 찾기) → 기존 물건: 바닥 고무 쐐기 → 발명 기법 8가지로 바꾼 설계 8개.
// 모든 설계는 같은 방법으로 시험한다: 선풍기 「강」 바람(1 m)으로 45° 열린 문을 닫히게 하고, 손잡이 쪽 문틀에 붙인 점토 손가락(두께 20 mm)이 눌린 깊이를 잰다(세 번).
// 진짜 손가락은 절대 넣지 않는다(화면·설명서에 적는다). 숫자는 모두 모형 값이고 화면·예시 설명서·테스트가 같은 값을 쓴다.
// 1 단위 = 40 cm. 문(폭 80 cm · 높이 2 m)은 x = −1 ~ 1, 경첩은 왼쪽(x = −1), 방 쪽(+z)으로 열린다. 점토 손가락이 너무 작아 보이지 않아 3배로 키워 그렸다(이름표에 적음).
import { THREE, mat, glossMat, label, clamp01, ease } from './_kit.js';
import { canvasTex, rng } from './_organic.js';

export const FULL_MM = 20;   // 점토 손가락 두께
// tech: 발명 기법 id · floor: 점토 손가락이 눌린 깊이(mm, 세 번 잰 평균) · trials: 세 번 잰 값 · end: 문이 멈춘 각도(0 = 다 닫힘) · speed: 마지막에 닫히는 빠르기(1 = 꽝)
export const DESIGNS = {
  slam: { tech: null, name: '불편한 장면 — 바람에 꽝 닫히는 방문', short: '불편한 장면', floor: 18, trials: [17, 19, 18], end: 0, speed: 1, more: '문이 다 닫히는 데 0.6초', what: '창문을 열어 두었더니 바람에 방문이 꽝 닫혔어요. 손잡이 쪽 문틀에 손가락이 있었다면 크게 다쳤을 거예요.', minus: '점토 손가락이 거의 납작해졌어요. 경첩 쪽 틈에도 손가락이 들어갈 수 있어요.', think: ['누가, 언제 문에 손가락이 낄까요?', '문은 왜 그렇게 세게 닫힐까요?'] },
  wedge: { tech: null, name: '기존 물건 — 바닥 고무 쐐기', short: '기존 고무 쐐기', floor: 14, trials: [13, 15, 14], end: 0, speed: 0.85, more: '바람에 쐐기가 밀려난 거리 12 cm', what: '문 아래에 고무 쐐기를 끼워 문이 닫히지 않게 하는 물건이에요. 그런데 센 바람에 쐐기가 밀려나면 문은 그대로 닫혀요.', minus: '쐐기가 미끄러지면 소용없고, 누가 쐐기를 빼 두면 다시 위험해요.', think: ['쐐기가 잘하는 것은 무엇인가요?', '쐐기가 밀려나지 않게 하려면?'] },
  add: { tech: 'add', name: '더하기 — 문틀 모서리에 말랑한 고무 덮개', short: '고무 덮개 더하기', floor: 6, trials: [5, 7, 6], end: 0, speed: 0.9, more: '문틀 쪽 덮개 두께 15 mm', what: '손잡이 쪽 문틀 모서리에 말랑한 고무 덮개를 붙였어요. 문이 닫혀도 덮개가 먼저 눌려 손가락을 덜 누르게 해요.', minus: '문은 여전히 꽝 닫히고, 경첩 쪽 틈은 그대로 위험해요. 덮개 때문에 문이 꽉 닫히지 않을 수도 있어요.', think: ['덮개는 얼마나 두꺼워야 할까요?', '경첩 쪽 틈은 어떻게 막을까요?'] },
  sub: { tech: 'sub', name: '빼기 — 문 아래쪽에 바람이 빠지는 구멍', short: '바람 구멍 빼기', floor: 9, trials: [8, 10, 9], end: 0, speed: 0.6, more: '문이 다 닫히는 데 1.4초(구멍 없을 때 0.6초)', what: '문 아래쪽 판을 조금 빼서 바람이 빠지는 구멍을 냈어요. 바람이 문을 덜 밀어 천천히 닫혀요.', minus: '소리와 냄새가 방 밖으로 새고, 문에 구멍을 내기 어려워요.', think: ['바람이 빠지면 왜 문이 천천히 닫힐까요?', '구멍 대신 바람을 덜 받게 할 방법은?'] },
  shape: { tech: 'shape', name: '모양 바꾸기 — 문 모서리에 끼우는 C자(말굽) 쿠션', short: 'C자 쿠션', floor: 2, trials: [1, 3, 2], end: 3, speed: 0.8, more: '문이 멈춘 틈 약 4 cm — 이미 팔고 있는 물건이에요', what: '쐐기처럼 바닥에 두지 않고, C자 모양 쿠션을 문 모서리에 끼웠어요. 문이 끝까지 닫히지 못하고 틈을 남겨요.', minus: '이미 있는 물건이에요. 내 발명이 되려면 무엇이 달라야 할까요? 문을 꼭 닫을 때는 빼야 해요.', think: ['이미 있는 물건을 찾았다면 무엇을 더 낫게 할 수 있을까요?', '문을 닫아야 할 때는 어떻게 할까요?'], known: true },
  size: { tech: 'size', name: '크기 바꾸기 — 넓고 무거운 바닥 받침', short: '넓은 받침', floor: 8, trials: [7, 9, 8], end: 0, speed: 0.7, more: '바람에 받침이 밀려난 거리 1 cm', what: '작은 쐐기를 넓고 무겁게 키운 받침으로 바꿨어요. 바닥을 누르는 힘이 커서 바람에 덜 밀려나요.', minus: '발에 걸려 넘어질 수 있고, 아주 센 바람에는 결국 밀려나요.', think: ['무거우면 왜 덜 밀려날까요?', '걸려 넘어지지 않게 하려면?'] },
  material: { tech: 'material', name: '재료 바꾸기 — 고무 대신 자석으로 문 붙잡기', short: '자석 고정', floor: 3, trials: [2, 4, 3], end: 0, speed: 0.4, more: '선풍기 「강」에서도 3번 중 2번은 자석이 문을 붙잡고 있었어요', what: '바닥 고무 대신 자석을 썼어요. 문 아래와 바닥 기둥에 자석을 달아 열린 문을 붙잡아요.', minus: '아주 센 바람에는 떨어지고, 자석이 약하면 소용없어요. 문을 닫을 때 힘이 들어요.', think: ['자석은 얼마나 세야 할까요?', '자석이 떨어진 뒤에는 어떻게 될까요?'] },
  use: { tech: 'use', name: '쓰임 바꾸기 — 버리는 고무장갑 손가락을 문틀 덮개로', short: '고무장갑 덮개', floor: 7, trials: [6, 8, 7], end: 0, speed: 0.9, more: '재료비 0원 — 다 쓴 고무장갑 손가락 4개', what: '다 쓴 고무장갑의 손가락 부분을 잘라 솜을 넣고 문틀 모서리에 붙였어요. 버리는 물건을 다른 데 썼어요.', minus: '시간이 지나면 고무가 낡고, 보기 좋지 않을 수 있어요.', think: ['집에서 버리는 물건 중 말랑한 것은?', '오래 쓰려면 무엇을 바꿀까요?'] },
  reverse: { tech: 'reverse', name: '반대로 하기 — 문이 저절로 닫히지 않고 열리게', short: '저절로 열리는 문', floor: 4, trials: [3, 5, 4], end: 0, speed: 0.35, more: '바람이 그치면 문이 다시 30°까지 열려요', what: '고무줄로 문을 벽 쪽으로 당겨, 바람이 불어도 문이 천천히 밀리고 바람이 그치면 다시 열리게 했어요.', minus: '문을 닫으려면 고무줄을 이기는 힘이 들어요. 고무줄이 끊어지면 소용없어요.', think: ['닫히는 것을 거꾸로 하면 어떤 좋은 점이 있을까요?', '고무줄 대신 무엇을 쓸 수 있을까요?'] },
  borrow: { tech: 'borrow', name: '빌리기 — 주사기의 공기 쿠션을 빌려 천천히 닫기', short: '주사기 완충', floor: 2, trials: [2, 3, 1], end: 0, speed: 0.2, more: '문이 다 닫히는 데 2.5초(꽝 닫힐 때 0.6초)', what: '주사기 입구를 손가락으로 막고 밀면 안의 공기가 버티는 것을 빌렸어요. 작은 구멍을 낸 통과 막대를 문 위에 달아, 공기가 천천히 빠지며 문을 늦춰요.', minus: '구멍 크기를 잘 맞춰야 하고, 문 위에 달기 어려워요.', think: ['공기가 빠지는 구멍이 크면 어떻게 될까요?', '다른 분야에서 「천천히 닫히는」 물건은?'] },
};
export const ORDER = ['slam', 'wedge', 'add', 'sub', 'shape', 'size', 'material', 'use', 'reverse', 'borrow'];
export const TEST = { how: '선풍기를 문에서 1 m 떨어진 곳에 「강」으로 틀고, 문을 45°로 열어 둔 채 손을 놓아요. 손잡이 쪽 문틀에 붙인 점토 손가락(두께 20 mm)이 눌린 깊이를 자로 재요(20 mm − 남은 두께). 같은 방법으로 세 번. 진짜 손가락은 절대 넣지 않아요.', unit: 'mm' };
export const META = { measure: '점토 손가락이 눌린 깊이', unit: 'mm', base: 'wedge', baseName: '바닥 고무 쐐기', rulerNote: '자를 손잡이 쪽 문틀 옆에 댔어요. 문이 멈춘 틈을 재 보고, 어린이 손가락(굵기 약 1.5 cm)이 들어갈 만한지 생각해요.' };
export const VIEWS = { angle: { theta: 0.55, phi: 1.18, name: '비스듬히' }, front: { theta: 0, phi: 1.35, name: '방 안에서' }, top: { theta: 0.1, phi: 0.18, name: '위에서' } };

const OPEN = (45 * Math.PI) / 180;
const woodTex = () => canvasTex('inv:door', 256, 512, (c, w, h) => { c.fillStyle = '#c99a63'; c.fillRect(0, 0, w, h); const r = rng(7); c.strokeStyle = 'rgba(120,80,40,0.25)'; for (let i = 0; i < 40; i++) { c.lineWidth = 1 + r() * 2; c.beginPath(); const x = r() * w; c.moveTo(x, 0); c.bezierCurveTo(x + 10, h * 0.3, x - 10, h * 0.6, x + 4, h); c.stroke(); } c.strokeStyle = 'rgba(90,60,30,0.5)'; c.lineWidth = 6; c.strokeRect(30, 30, w - 60, h * 0.42); c.strokeRect(30, h * 0.52, w - 60, h * 0.42); });
const floorTex = () => canvasTex('inv:wood-floor', 512, 512, (c, w, h) => { const r = rng(3); for (let i = 0; i < 8; i++) { const v = 180 + Math.floor(r() * 30); c.fillStyle = `rgb(${v},${v - 40},${v - 85})`; c.fillRect(0, i * 64, w, 62); c.fillStyle = 'rgba(80,50,20,0.35)'; c.fillRect(0, i * 64 + 62, w, 2); } });
const wallTex = () => canvasTex('inv:wall2', 256, 256, (c, w, h) => { c.fillStyle = '#eef0ec'; c.fillRect(0, 0, w, h); const r = rng(5); for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(120,130,120,${r() * 0.07})`; c.fillRect(r() * w, r() * h, 2, 2); } });

// 방: 나무 바닥 + 문이 난 벽(문틀 포함) + 선풍기. 바닥·벽은 카메라 맞춤에서 뺀다
function room() {
  const g = new THREE.Group(), ft = floorTex(); ft.repeat.set(2, 2);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(9, 7), new THREE.MeshStandardMaterial({ map: ft, roughness: 0.6 })); floor.rotation.x = -Math.PI / 2; floor.position.z = 2; floor.receiveShadow = true; g.add(floor);
  const W = new THREE.MeshStandardMaterial({ map: wallTex(), roughness: 0.95 });
  const part = (w, h, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.3), W); m.position.set(x, y, -0.15); m.receiveShadow = true; g.add(m); };
  part(3.4, 6.2, -2.8, 3.1); part(3.4, 6.2, 2.8, 3.1); part(2.2, 1.1, 0, 5.65);
  const hall = new THREE.Mesh(new THREE.PlaneGeometry(4, 6), mat(0xa9b3bd, { roughness: 1 })); hall.position.set(0, 3, -2.2); g.add(hall);   // 문 너머 복도 벽
  const hf = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.2), mat(0x8f7a62, { roughness: 1 })); hf.rotation.x = -Math.PI / 2; hf.position.set(0, 0.002, -1.1); g.add(hf);
  const T = mat(0xf3eee4, { roughness: 0.5 });
  for (const [w, h, x, y] of [[0.12, 5.1, -1.08, 2.55], [0.12, 5.1, 1.08, 2.55], [2.28, 0.12, 0, 5.08]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.36), T); m.position.set(x, y, -0.13); g.add(m); }
  g.traverse((o) => { o.userData.noFrame = true; });
  return g;
}
function fan() {
  const g = new THREE.Group(), M = mat(0x3c4a5c, { roughness: 0.4 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.08, 24), M); base.position.y = 0.04; g.add(base);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.4, 10), M); pole.position.y = 0.75; g.add(pole);
  const head = new THREE.Group(); head.position.y = 1.5;
  const cage = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.025, 8, 36), mat(0xdfe5ea, { roughness: 0.3, metalness: 0.6 })); head.add(cage);
  const blades = new THREE.Group(); for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), mat(0x8fb8e8, { roughness: 0.3, transparent: true, opacity: 0.85 })); b.scale.set(1, 0.45, 0.08); b.position.set(Math.cos((i / 3) * Math.PI * 2) * 0.2, Math.sin((i / 3) * Math.PI * 2) * 0.2, 0); b.rotation.z = (i / 3) * Math.PI * 2; blades.add(b); }
  head.add(blades); g.add(head); g.userData.blades = blades;
  return g;
}
// 문: 경첩(x = −1)이 회전축. 문 판은 축에서 +x로 2 단위
function door() {
  const pivot = new THREE.Group(); pivot.position.set(-1, 0.02, 0.03);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(1.96, 4.98, 0.1), new THREE.MeshStandardMaterial({ map: woodTex(), roughness: 0.55 })); slab.position.set(1, 2.5, 0.05); slab.castShadow = true; pivot.add(slab);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 12), glossMat(0xc9a93b, { roughness: 0.2, metalness: 0.9 })); knob.position.set(1.75, 2.3, 0.16); pivot.add(knob);
  for (const y of [0.8, 4.2]) { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.35, 10), mat(0x9aa3ab, { roughness: 0.3, metalness: 0.85 })); h.position.set(0.01, y, 0.02); pivot.add(h); }
  return pivot;
}
const at = (pivot, lx, y, lz = 0.05) => { const a = pivot.rotation.y; return new THREE.Vector3(pivot.position.x + lx * Math.cos(a) + lz * Math.sin(a), y, pivot.position.z - lx * Math.sin(a) + lz * Math.cos(a)); };
// 두 점 사이를 잇는 막대(고무줄·주사기 막대) — 매 프레임 다시 놓는다
function rod(color, r) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 8), mat(color, { roughness: 0.5 })); m.userData.noFrame = true; m.userData.set = (a, b) => { const d = b.clone().sub(a); m.position.copy(a).addScaledVector(d, 0.5); m.scale.set(1, d.length(), 1); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }; return m; }

export function mountDesign(stage, id) {
  stage.clear();
  const D = DESIGNS[id] || DESIGNS.wedge, base = new THREE.Group(); stage.root.add(base);
  base.add(room());
  const F = fan(); F.position.set(3.0, 0, 2.0); F.rotation.y = Math.atan2(-3.0, -1.3) + Math.PI; base.add(F);
  const fanTag = label('선풍기 바람(강)', { size: 0.3 }); fanTag.position.set(3.0, 2.4, 2.0); base.add(fanTag);
  const P = door(); base.add(P); P.rotation.y = -OPEN;
  const OPEN_P = { position: P.position.clone(), rotation: { y: -OPEN } };   // 45° 열린 문(받침·자석 기둥 자리)
  // 점토 손가락(3배로 그림): 손잡이 쪽 문틀 안쪽 모서리에 붙어 문 쪽으로 튀어나옴
  const finger = new THREE.Group(), clay = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.34, 6, 14), mat(0xe58f62, { roughness: 0.9 })); clay.rotation.z = Math.PI / 2; finger.add(clay); finger.position.set(0.98, 2.25, 0.17); base.add(finger);
  const ftag = label('점토 손가락(크게 그림)', { size: 0.26 }); ftag.position.set(1.7, 3.2, 0.4); base.add(ftag);
  const tag = label(D.short, { size: 0.34 }); tag.position.set(-1.0, 5.5, 0.6); base.add(tag);
  const extra = {};
  // 설계마다 붙는 것
  if (id === 'wedge' || id === 'size') {
    let m;
    if (id === 'wedge') { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.5, 0); sh.lineTo(0.5, 0.12); sh.lineTo(0, 0.02); sh.lineTo(0, 0); m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.22, bevelEnabled: false }), mat(0x6d4c8f, { roughness: 0.8 })); }
    else { m = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 0.16, 32), mat(0x585f68, { roughness: 0.6 })); m.position.y = 0.08; }
    const holder = new THREE.Group(); holder.add(m); if (id === 'wedge') { m.position.set(-0.25, 0, -0.11); } base.add(holder); extra.stopper = holder;
  }
  if (id === 'add' || id === 'use') {
    if (id === 'add') { const s = new THREE.Mesh(new THREE.BoxGeometry(0.14, 4.9, 0.14), mat(0xe8813a, { roughness: 0.9 })); s.position.set(1.0, 2.5, 0.1); base.add(s); }
    else for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.16, 4, 10), mat(0xf2d23c, { roughness: 0.6 })); c.position.set(1.0, 1.4 + i * 0.6, 0.12); base.add(c); }
    finger.position.z = 0.27;
  }
  if (id === 'sub') { for (let i = 0; i < 5; i++) { const v = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.07, 0.12), mat(0x2b2b2b)); v.position.set(1, 0.4 + i * 0.16, 0.05); P.add(v); } const vt = label('바람 구멍', { size: 0.24 }); vt.position.set(1, 1.4, 0.3); P.add(vt); }
  if (id === 'shape') { const c = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.08, 10, 24, Math.PI * 1.5), mat(0x3f7fd0, { roughness: 0.7 })); c.position.set(1.98, 3.3, 0.05); c.rotation.set(0, Math.PI / 2, Math.PI * 0.75); P.add(c); }
  if (id === 'material') { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.3, 14), mat(0x9aa3ab, { roughness: 0.3, metalness: 0.8 })); const pp = at(OPEN_P, 1.8, 0, 0.2); post.position.set(pp.x, 0.15, pp.z); base.add(post); const mg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.08), mat(0xd0342c)); mg.position.set(1.8, 0.2, 0.14); P.add(mg); extra.post = post; }
  if (id === 'reverse') { extra.band = rod(0xc94f6d, 0.025); base.add(extra.band); const hook = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.02, 6, 12), mat(0x9aa3ab)); hook.position.set(-2.3, 2.3, 0.04); base.add(hook); extra.hook = hook.position.clone(); }
  if (id === 'borrow') { const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.8, 14), glossMat(0xd8dee4, { roughness: 0.2 })); tube.rotation.z = Math.PI / 2; tube.position.set(-0.35, 4.85, 0.12); base.add(tube); extra.rod = rod(0x8a9ba8, 0.025); base.add(extra.rod); }
  base.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  // 바람 화살표
  const winds = []; for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.3, 10), new THREE.MeshBasicMaterial({ color: 0x5aa0e6, transparent: true, opacity: 0 })); c.userData.noFrame = true; c.rotation.x = -Math.PI / 2; base.add(c); winds.push(c); }
  // 시험: 0~0.25 바람이 커짐 · 문은 설계의 빠르기로 닫힘(마지막 구간에서 speed가 작을수록 천천히) · 점토가 눌림
  const endA = (D.end * Math.PI) / 180, squash = D.floor / FULL_MM;
  const angleAt = (k) => {
    if (id === 'material') { if (k < 0.5) return OPEN - Math.sin(k * 40) * 0.02; const u = clamp01((k - 0.5) / 0.45); return OPEN + (endA - OPEN) * ease.io(u); }
    const start = 0.18, fast = 0.25;
    const u = clamp01((k - start) / (fast + (1 - D.speed) * 0.5));
    return OPEN + (endA - OPEN) * (D.speed > 0.75 ? u * u : ease.out(u));
  };
  const place = (k) => {
    const a = angleAt(k); P.rotation.y = -a;
    winds.forEach((c, i) => { const u = (k * 3 + i / 4) % 1, on = k > 0.02 && k < 0.95; c.material.opacity = on ? 0.6 * Math.sin(u * Math.PI) : 0; c.position.set(2.0 - u * 1.6, 1.3 + i * 0.5, 3.0 - u * 2.2); c.lookAt(0.2, 1.3 + i * 0.5, 0.6); c.rotateX(Math.PI / 2); });
    F.userData.blades.rotation.z = k * 120;
    const closed = 1 - clamp01(a / 0.06); clay.scale.set(1, 1, 1); finger.scale.set(1, 1, 1 - 0.85 * squash * (k > 0 ? closed : 0)); finger.scale.y = 1 + 0.25 * squash * (k > 0 ? closed : 0);
    if (extra.stopper) { const slide = id === 'wedge' ? 0.3 : 0.025, p0 = at(OPEN_P, 1.75, 0, 0.3), s = clamp01((k - 0.12) / 0.12); extra.stopper.position.set(p0.x + slide * s, 0, p0.z + slide * s * 0.5); extra.stopper.rotation.y = OPEN; }
    if (extra.post) { const pp = at(OPEN_P, 1.8, 0, 0.2); extra.post.position.set(pp.x, 0.15, pp.z); }
    if (extra.band) extra.band.userData.set(extra.hook, at(P, 0.6, 2.3, 0.12));
    if (extra.rod) extra.rod.userData.set(new THREE.Vector3(0.05, 4.85, 0.12), at(P, 0.7, 4.85, 0.12));
  };
  place(0);
  const own = { test: { name: '🌀 같은 방법으로 시험하기', dur: 5, step: place } };
  const notes = { test: `${META.measure}: ${D.trials.join(' · ')} mm, 평균 ${D.floor} mm(점토 두께 ${FULL_MM} mm, 모형 값). ${D.more}.` };
  let running = null;
  const finish = () => { if (!running) return; running.a.step(1); running = null; };
  stage.update = (dt) => { if (!running) return; running.t += dt / running.a.dur; running.a.step(clamp01(running.t)); if (running.t >= 1) finish(); };
  // 자: 손잡이 쪽 문틀 옆(10 cm = 0.25 단위 눈금, 20 cm)
  const rl = new THREE.Group(); { const bar = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.03, 0.1), mat(0xf4e3a1, { roughness: 0.6 })); bar.position.x = 0.25; rl.add(bar); for (let i = 0; i <= 4; i++) { const tk = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.035, i % 2 ? 0.04 : 0.08), mat(0x333333)); tk.position.set(i * 0.125, 0.02, -0.02); rl.add(tk); } const t = label('20 cm', { size: 0.2 }); t.position.set(0.25, 0.22, 0); rl.add(t); }
  rl.position.set(0.95, 2.0, 0.35); rl.rotation.x = Math.PI / 2; rl.visible = false; base.add(rl);
  const FRAME = [[-1.25, 0.2, -0.2], [1.7, 5.3, 1.7]];   // 문과 45° 열린 자리까지(선풍기는 화면 아래 가장자리에 보이기만)
  const api = {
    id, design: D,
    actions: () => Object.entries(own).map(([k, a]) => ({ id: k, name: a.name })),
    run(k) { const a = own[k]; if (!a) return null; finish(); place(0); running = { a, t: 0 }; return notes[k]; },
    setView(v) { const V = VIEWS[v] || VIEWS.angle; stage.setView({ theta: V.theta, phi: V.phi, dist: 12, target: [0, 2.4, 1.2], frame: FRAME }); },
    toggle(what, on) { if (what === 'ruler') rl.visible = on; stage._needFit = true; },
    finish,
    dispose() { finish(); },
  };
  api.setView('angle');
  return api;
}
