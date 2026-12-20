// 자연관찰 연습 표본 — 「씨앗은 어떻게 퍼질까 — 생김새와 퍼지는 방법」(대회 날 현장 관찰, 연습 주제).
// 근거: 초등 과학 「식물의 생활」·「식물의 한살이」에서 배우는 씨가 퍼지는 방법(바람·동물·터짐·먹힘). 지난 대회 과제라고 쓰지 않는다.
// 장소 = 공원 큰 나무 아래와 풀밭 가장자리(가을). 땅에 떨어진 씨·열매만 주워 쟁반에 올린다(나무와 풀은 꺾지 않음).
// 표본 5종(교과서에서 보는 씨와 닮게 코드로 만든 모형): ① 날개가 하나 달린 씨(단풍나무 씨 꼴) ② 흰 솜털 우산이 달린 씨(민들레 씨 꼴)
//   ③ 갈고리 가시가 가득한 열매(도꼬마리 열매 꼴) ④ 털 난 꼬투리 — 건드리면 터짐(봉선화 열매 꼴) ⑤ 빨갛고 말랑한 열매 — 속에 단단한 씨(산수유 열매 꼴).
// 떨어지는 시간·불었을 때 간 거리·털옷에 붙는지·튕겨 간 거리는 모형 값이고 예시 보고서와 테스트가 같은 값을 쓴다.
import { THREE, mat, glossMat, label, clamp01, ease } from './_kit.js';
import { canvasTex, soilTex, rng } from './_organic.js';
import { ruler } from './specimens-insects.js';

const DISH_R = 2.3, DISH_H = 0.12, TOP = DISH_H, PER_CM = 0.5, RED = 0xd0342c;
// fall: 2 m 높이에서 떨어뜨려 바닥에 닿기까지(초, 세 번 잰 평균) · blow: 책상 위에서 입으로 세게 한 번 불었을 때 움직인 거리(cm)
// cloth: 털옷 조각에 대었다 떼면 붙어 오는가 · burst: 꼬투리를 건드리면 씨가 튕겨 간 가장 먼 거리(cm)
export const TRAITS = {
  wing: { cm: 3, look: '씨 하나에 얇은 날개 하나', fall: 2.5, blow: 25, cloth: false, burst: 0, part: '날개', way: '바람', like: '단풍나무 씨' },
  para: { cm: 1.5, look: '가는 씨 위에 흰 솜털 우산', fall: 7, blow: 120, cloth: false, burst: 0, part: '솜털 우산', way: '바람', like: '민들레 씨' },
  hook: { cm: 1.5, look: '갈고리 가시가 가득한 열매', fall: 0.8, blow: 2, cloth: true, burst: 0, part: '갈고리 가시', way: '동물 털·옷에 붙어서', like: '도꼬마리 열매' },
  pod: { cm: 2, look: '털 난 꼬투리 · 안에 둥근 씨 5개', fall: 0.7, blow: 2, cloth: false, burst: 80, part: '꼬투리 껍질', way: '꼬투리가 터져 튕겨서', like: '봉선화 열매' },
  berry: { cm: 1, look: '빨갛고 말랑한 열매 · 속에 단단한 씨 1개', fall: 0.7, blow: 6, cloth: false, burst: 0, part: '말랑한 열매 살', way: '동물(새)이 먹고 옮겨서(추정)', like: '산수유 열매' },
};
export const BLOW_NAME = (cm) => cm >= 100 ? `${cm} cm 넘게 날아갔다` : cm >= 10 ? `${cm} cm쯤 미끄러졌다` : `${cm} cm쯤 굴렀다`;
export const PLACES = { A: { id: 'A', name: '장소', where: '공원 큰 나무 아래 · 풀밭 가장자리(가을)' } };

// ── 겉 질감 ──
const veinTex = () => canvasTex('seed:wing', 512, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#9b6b3d'); g.addColorStop(0.25, '#c99a62'); g.addColorStop(1, '#e3c48f'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = 'rgba(110,70,35,0.55)'; c.lineWidth = 3; for (let i = 0; i < 14; i++) { c.beginPath(); c.moveTo(40, h * 0.7); c.quadraticCurveTo(w * 0.4, h * (0.2 + i * 0.05), w - 10, h * (0.05 + i * 0.065)); c.stroke(); }
  c.strokeStyle = 'rgba(90,55,25,0.8)'; c.lineWidth = 7; c.beginPath(); c.moveTo(20, h * 0.85); c.quadraticCurveTo(w * 0.5, h * 0.95, w - 6, h * 0.9); c.stroke();
});
const podTex = () => canvasTex('seed:pod', 512, 256, (c, w, h) => { c.fillStyle = '#7fae4f'; c.fillRect(0, 0, w, h); const r = rng(5); for (let i = 0; i < 900; i++) { c.strokeStyle = `rgba(235,245,215,${0.25 + r() * 0.3})`; c.lineWidth = 1.2; const x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 3 + r() * 5, y - 3 - r() * 4); c.stroke(); } for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(70,110,40,0.5)'; c.fillRect(0, (i / 5) * h - 2, w, 4); } });
const hookTex = () => canvasTex('seed:hook', 256, 256, (c, w, h) => { c.fillStyle = '#9a8a4f'; c.fillRect(0, 0, w, h); const r = rng(6); for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(${90 + r() * 60},${80 + r() * 50},${40 + r() * 30},0.5)`; c.fillRect(r() * w, r() * h, 2, 2); } });

// ── 표본 모양(모두 쟁반 위에 놓인 모습, 기준점 = 쟁반 위 가운데) ──
function buildSeed(id) {
  const g = new THREE.Group(), T = TRAITS[id], L = T.cm * PER_CM, parts = [], R = rng(500 + id.length);
  const brown = mat(0x6e4a2a, { roughness: 0.7 });
  if (id === 'wing') {
    const nut = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), mat(0x8a5a30, { roughness: 0.65 })); nut.scale.set(1.25, 0.75, 1); g.add(nut);
    const s = new THREE.Shape(); s.moveTo(0.05, -0.12); s.bezierCurveTo(0.5, -0.2, 1.1, -0.12, L - 0.08, 0.02); s.bezierCurveTo(L + 0.02, 0.2, L - 0.15, 0.34, L - 0.35, 0.33); s.bezierCurveTo(0.8, 0.3, 0.35, 0.22, 0.05, 0.1); s.lineTo(0.05, -0.12);
    const geo = new THREE.ShapeGeometry(s, 24); geo.computeBoundingBox(); const bb = geo.boundingBox, uv = geo.attributes.uv, p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - bb.min.x) / (bb.max.x - bb.min.x), (p.getY(i) - bb.min.y) / (bb.max.y - bb.min.y));
    const wing = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ map: veinTex(), roughness: 0.6, side: THREE.DoubleSide, transmission: 0.15, thickness: 0.02 }));
    wing.rotation.x = -Math.PI / 2; g.add(wing); parts.push(wing);
    g.userData.spinAxis = new THREE.Vector3(0, 1, 0);
    g.position.x = -L * 0.45;
    const holder = new THREE.Group(); holder.add(g); holder.userData = { body: g, parts, rest: [0, 0.1, 0] };
    g.rotation.z = 0.05; return holder;
  }
  if (id === 'para') {
    const ach = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.02, 0.24, 10), mat(0x7a5532, { roughness: 0.6 })); ach.position.y = 0.12; g.add(ach);
    const beak = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.4, 6), mat(0xe9e2cf)); beak.position.y = 0.44; g.add(beak);
    const n = 64, hair = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0035, 0.0035, 1, 4).translate(0, 0.5, 0), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5, emissive: 0x333333 }), n), d = new THREE.Object3D();
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + R() * 0.1, tilt = 0.75 + R() * 0.35; d.position.set(0, 0.64, 0); d.rotation.set(0, 0, 0); d.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(Math.cos(a) * Math.sin(tilt), Math.cos(tilt), Math.sin(a) * Math.sin(tilt))); d.scale.set(1, 0.34 + R() * 0.04, 1); d.updateMatrix(); hair.setMatrixAt(i, d.matrix); }
    g.add(hair); parts.push(hair);
    const holder = new THREE.Group(); holder.add(g); g.rotation.z = 1.35; g.position.set(-0.05, 0.04, 0); holder.userData = { body: g, parts, rest: [0, 0, 0] }; return holder;
  }
  if (id === 'hook') {
    const core = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.MeshStandardMaterial({ map: hookTex(), roughness: 0.85 })); core.scale.set(L / 2, 0.2, 0.2); core.position.y = 0.22; g.add(core);
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.1, 0), new THREE.Vector3(0.012, 0.15, 0), new THREE.Vector3(0.035, 0.155, 0), new THREE.Vector3(0.045, 0.135, 0)]);
    const n = 170, hk = new THREE.InstancedMesh(new THREE.TubeGeometry(curve, 10, 0.008, 5), mat(0x8c7c42, { roughness: 0.6 }), n), d = new THREE.Object3D();
    for (let i = 0; i < n; i++) { const u = R() * 2 - 1, a = R() * Math.PI * 2, nn = new THREE.Vector3(u * 0.9, Math.cos(a), Math.sin(a)).normalize(); d.position.set(u * L / 2 * 0.95, 0.22 + Math.cos(a) * 0.2 * Math.sqrt(1 - u * u * 0.8), Math.sin(a) * 0.2 * Math.sqrt(1 - u * u * 0.8)); d.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), nn); d.rotateY(R() * 6); d.scale.setScalar(0.5 + R() * 0.2); d.updateMatrix(); hk.setMatrixAt(i, d.matrix); }
    g.add(hk); parts.push(hk);
    for (const s of [-1, 1]) { const beak = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.2, 8), brown); beak.rotation.z = -s * (Math.PI / 2 - 0.3); beak.position.set(s * (L / 2 + 0.05), 0.3, s * 0.03); g.add(beak); }
    const holder = new THREE.Group(); holder.add(g); holder.userData = { body: g, parts, rest: [0, 0, 0] }; return holder;
  }
  if (id === 'pod') {
    const valves = [], m = new THREE.MeshStandardMaterial({ map: podTex(), roughness: 0.75, side: THREE.DoubleSide }), r = 0.2;
    for (let i = 0; i < 5; i++) {
      const geo = new THREE.SphereGeometry(1, 10, 24, (i / 5) * Math.PI * 2 + 0.03, (Math.PI * 2) / 5 - 0.06, 0.12, Math.PI - 0.24); geo.scale(r, L / 2, r); geo.translate(0, L / 2, 0);
      const v = new THREE.Mesh(geo, m); const piv = new THREE.Group(); piv.add(v); piv.userData.a = (i / 5 + 0.1) * Math.PI * 2; valves.push(piv); parts.push(v);
    }
    const pg = new THREE.Group(); valves.forEach((v) => pg.add(v));
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.25, 8), mat(0x6f9440)); stalk.position.y = -0.1; pg.add(stalk);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.14, 8), mat(0x6f9440)); tip.position.y = L + 0.04; pg.add(tip);
    const seeds = []; for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 10), mat(0x4a3322, { roughness: 0.5 })); s.position.set(0, L * (0.2 + i * 0.15), 0); s.userData.home = s.position.clone(); pg.add(s); seeds.push(s); }
    pg.rotation.z = -Math.PI / 2 + 0.08; pg.position.set(-L / 2, r * 0.95, 0); g.add(pg);
    const holder = new THREE.Group(); holder.add(g); holder.userData = { body: g, parts, rest: [0, 0, 0], valves, seeds, pod: pg }; return holder;
  }
  // berry
  const flesh = new THREE.MeshPhysicalMaterial({ color: 0xc8231d, roughness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.2 }), inner = new THREE.MeshStandardMaterial({ color: 0xf08a4b, roughness: 0.7 }), r = L / 2;
  const halves = [-1, 1].map((s) => {
    const h = new THREE.Group(), shell = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 20, s < 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI), flesh); shell.scale.set(1, 1.15, 1); h.add(shell);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(r * 0.98, 32), inner); cap.scale.set(1, 1.15, 1); cap.rotation.y = s * Math.PI / 2 * -1; h.add(cap);
    parts.push(shell); h.userData.s = s; return h;
  });
  const stone = new THREE.Mesh(new THREE.SphereGeometry(r * 0.48, 20, 14), mat(0x9a7a52, { roughness: 0.6 })); stone.scale.set(0.5, 1.2, 0.75); stone.position.x = r * 0.02; halves[0].add(stone);
  const bg = new THREE.Group(); halves.forEach((h) => bg.add(h));
  const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, 0.3, 6), mat(0x5d4a2a)); stalk.position.y = r * 1.15 + 0.13; bg.add(stalk);
  const calyx = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.03, 0.03, 8), mat(0x3a2a1a)); calyx.position.y = -r * 1.15; bg.add(calyx);
  bg.position.y = r * 1.15; g.add(bg);
  const holder = new THREE.Group(); holder.add(g); holder.userData = { body: g, parts, rest: [0, 0, 0], halves, stone }; return holder;
}

const SPECS = [
  { id: 'wing', no: '①', name: '날개 달린 씨', hint: '씨 하나에 얇은 날개 하나 · 날개에 줄무늬', place: 'A', cm: TRAITS.wing.cm, drawAs: '위에서 본 모습(날개 줄무늬까지)',
    think: ['씨는 어디에 있고, 날개는 어느 쪽으로 뻗어 있나요?', '높은 곳에서 떨어뜨리면 곧게 떨어질까요, 다르게 떨어질까요?', '날개가 있으면 무엇이 좋을까요?'],
    notes: { drop: `씨 쪽이 아래로 오면서 날개가 프로펠러처럼 빙글빙글 돌며 천천히 내려왔어요. 2 m에서 바닥까지 약 ${TRAITS.wing.fall}초 걸렸어요.`, blow: `세게 부니 책상 위를 ${BLOW_NAME(TRAITS.wing.blow)}. 날개가 바람을 받았어요.`, cloth: '털옷 조각에 대었다 떼니 붙지 않고 그대로 떨어졌어요.' } },
  { id: 'para', no: '②', name: '솜털 우산 씨', hint: '가는 씨 위에 흰 솜털이 우산처럼 펼쳐짐', place: 'A', cm: TRAITS.para.cm, drawAs: '옆에서 본 모습(솜털 우산을 크게)',
    think: ['솜털은 몇 가닥쯤 되고, 어떤 모양으로 펼쳐져 있나요?', '씨와 솜털 사이를 잇는 부분은 어떻게 생겼나요?', '①과 견주면 누가 더 오래 떠 있을까요?'],
    notes: { drop: `솜털 우산을 위로 펴고 흔들흔들 아주 천천히 내려왔어요. 2 m에서 약 ${TRAITS.para.fall}초 — 다섯 가지 중 가장 오래 걸렸어요.`, blow: `살짝만 불어도 떠올라 ${BLOW_NAME(TRAITS.para.blow)}.`, cloth: '털옷에 대니 솜털이 잠깐 걸리는 듯하다가 떼자 떨어졌어요.' } },
  { id: 'hook', no: '③', name: '갈고리 가시 열매', hint: '럭비공 모양 · 끝이 굽은 가시가 빽빽', place: 'A', cm: TRAITS.hook.cm, drawAs: '옆에서 본 모습 + 가시 하나 확대',
    think: ['가시 끝은 곧은가요, 굽었나요? 돋보기로 보듯 가까이 돌려 보세요.', '털옷에 대면 어떻게 될까요?', '이 열매는 누가 옮겨 줄까요?'],
    notes: { drop: `곧게 툭 떨어졌어요. 2 m에서 약 ${TRAITS.hook.fall}초.`, blow: `세게 불어도 ${BLOW_NAME(TRAITS.hook.blow)}. 바람으로는 거의 안 움직여요.`, cloth: '털옷 조각에 대었다 떼니 굽은 가시 끝이 털실에 걸려 열매가 함께 들려 왔어요.' } },
  { id: 'pod', no: '④', name: '터지는 꼬투리', hint: '잔털 난 초록 꼬투리 · 안에 둥근 씨', place: 'A', cm: TRAITS.pod.cm, drawAs: '옆에서 본 모습(터진 뒤 말린 껍질도)',
    think: ['꼬투리 겉은 몇 조각으로 나뉘어 있나요? 줄을 세어 보세요.', '살짝 건드리면 어떻게 될까요?', '씨가 엄마 식물 바로 밑에 떨어지면 무엇이 불리할까요?'],
    notes: { drop: `곧게 툭 떨어졌어요. 2 m에서 약 ${TRAITS.pod.fall}초.`, blow: `세게 불어도 ${BLOW_NAME(TRAITS.pod.blow)}.`, cloth: '털옷에 붙지 않았어요.', touch: `건드리자마자 꼬투리 껍질 5조각이 안쪽으로 돌돌 말리며 터지고, 둥근 씨 5개가 튀어 나갔어요. 가장 먼 씨는 약 ${TRAITS.pod.burst} cm 떨어진 곳에 있었어요.` } },
  { id: 'berry', no: '⑤', name: '빨갛고 말랑한 열매', hint: '윤기 나는 빨간 열매 · 손으로 누르면 말랑', place: 'A', cm: TRAITS.berry.cm, drawAs: '옆에서 본 모습 + 반으로 가른 자른 면',
    think: ['겉은 어떤 색이고 만지면 어떤 느낌일까요?', '반으로 가르면 속에 무엇이 있을까요?', '이렇게 눈에 띄는 색은 누구에게 좋을까요?'],
    notes: { drop: `곧게 툭 떨어졌어요. 2 m에서 약 ${TRAITS.berry.fall}초.`, blow: `세게 부니 ${BLOW_NAME(TRAITS.berry.blow)}.`, cloth: '털옷에 붙지 않았어요.', cut: '반으로 가르니 주황빛 말랑한 살 가운데에 길쭉하고 단단한 씨가 1개 있었어요. 씨는 손톱으로 눌러도 안 들어갔어요.' } },
];
export const SPECIMENS = SPECS.map((s) => () => s);
export const VIEWS = { angle: { theta: 0.55, phi: 1.0, name: '비스듬히 위에서' }, top: { theta: 0, phi: 0.12, name: '위에서 본 모습' }, side: { theta: 0, phi: 1.42, name: '옆에서 본 모습' } };
export const TOOLS = [{ id: 'ruler', name: '📏 자 대기' }, { id: 'part', name: '🎨 퍼지는 데 쓰는 부분 칠하기' }];

function habitat() {
  const P = PLACES.A, g = new THREE.Group(), R = rng(71), d = new THREE.Object3D(), col = new THREE.Color();
  const st = soilTex('seed-ground', '#6b5a3c', 9); st.repeat.set(5, 5);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(5.4, 48), new THREE.MeshStandardMaterial({ map: st, roughness: 1 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; g.add(ground);
  const n = 70, leaves = new THREE.InstancedMesh(new THREE.CircleGeometry(0.22, 7), new THREE.MeshStandardMaterial({ roughness: 0.9, side: THREE.DoubleSide }), n);
  for (let i = 0; i < n; i++) { const a = Math.PI * (1.05 + R() * 0.9), rr = 2.7 + Math.sqrt(R()) * 2.4; d.position.set(Math.cos(a) * rr, 0.01 + R() * 0.02, Math.sin(a) * rr); d.rotation.set(-Math.PI / 2 + (R() - 0.5) * 0.3, 0, R() * 6); d.scale.set(1, 1.4, 1); d.updateMatrix(); leaves.setMatrixAt(i, d.matrix); leaves.setColorAt(i, col.setHSL(0.03 + R() * 0.1, 0.6, 0.35 + R() * 0.15)); }
  g.add(leaves);
  const tag = label(P.where, { size: 0.3 }); tag.position.set(-DISH_R - 0.4, TOP + 0.6, -0.6); g.add(tag);
  const dish = new THREE.Mesh(new THREE.BoxGeometry(DISH_R * 2, DISH_H, DISH_R * 1.3), glossMat(0xfafafa, { roughness: 0.3 })); dish.position.y = DISH_H / 2; dish.receiveShadow = true; g.add(dish);
  g.traverse((o) => { o.userData.noFrame = true; });
  return g;
}
// 털옷 조각(털실 결이 보이는 납작한 판) — 위에서 내려와 표본에 닿았다가 다시 올라간다
const furTex = () => canvasTex('seed:fur', 256, 256, (c, w, h) => { c.fillStyle = '#7b5ea7'; c.fillRect(0, 0, w, h); const r = rng(8); for (let i = 0; i < 1400; i++) { c.strokeStyle = `rgba(${170 + r() * 60},${150 + r() * 60},${210 + r() * 40},0.5)`; c.lineWidth = 1.5; const x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 4, y + 3, x + 2 + r() * 6, y + 6 + r() * 4); c.stroke(); } });

export function mountSpecimen(stage, make) {
  stage.clear();
  const spec = make(), T = TRAITS[spec.id], seed = buildSeed(spec.id), base = new THREE.Group(); stage.root.add(base);
  base.add(habitat()); seed.position.set(0, TOP, 0); base.add(seed);
  const U = seed.userData, body = U.body, body0 = { p: body.position.clone(), r: body.rotation.clone() };
  U.parts.forEach((o) => { o.userData.mat0 = o.material; });
  const L = T.cm * PER_CM;
  const rl = ruler(1 / PER_CM, Math.max(3, Math.ceil(T.cm * 1.5))); rl.position.set(0, TOP + 0.02, 0.75); rl.visible = false; base.add(rl);
  const cloth = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.06, 1.0), new THREE.MeshStandardMaterial({ map: furTex(), roughness: 1 })); cloth.visible = false; base.add(cloth);
  const puff = new THREE.Group(); for (let i = 0; i < 14; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.05 + (i % 3) * 0.02, 10, 8), new THREE.MeshBasicMaterial({ color: 0xdfefff, transparent: true, opacity: 0.6, depthWrite: false })); p.userData.o = [(i % 5) * 0.06, ((i * 7) % 5) * 0.05, ((i * 3) % 5 - 2) * 0.06]; puff.add(p); } puff.visible = false; base.add(puff);
  const H0 = 1.7, reset = () => { body.position.copy(body0.p); body.rotation.copy(body0.r); seed.position.set(0, TOP, 0); seed.rotation.set(0, 0, 0); seed.visible = true; };
  const fallDur = Math.min(8, Math.max(2.2, T.fall * 1.1));
  const own = {
    drop: { name: '⬇ 높은 곳에서 떨어뜨리기', dur: fallDur, step: (t) => {
      const land = 0.92, k = clamp01(t / land);
      if (spec.id === 'wing') { seed.position.set(Math.sin(k * 9) * 0.25, TOP + H0 * (1 - k), Math.cos(k * 9) * 0.25 - 0.25); seed.rotation.set(0.5 * (1 - k), k * 40, 0.25 * (1 - k)); }
      else if (spec.id === 'para') { seed.position.set(Math.sin(k * 6) * 0.3, TOP + H0 * (1 - k), 0); body.rotation.z = (1 - Math.min(1, k * 8)) * body0.r.z + Math.sin(k * 10) * 0.1; if (k >= 1) body.rotation.copy(body0.r); }
      else seed.position.set(0, TOP + H0 * (1 - k * k) + (k >= 1 ? Math.sin(clamp01((t - land) / 0.08) * Math.PI) * 0.08 : 0), 0);
      if (t >= 1) reset();
    } },
    blow: { name: '🌬 입으로 후 불어 보기', dur: 3.5, step: (t) => {
      puff.visible = t > 0.02 && t < 0.6; puff.children.forEach((p, i) => { const u = clamp01(t / 0.55 - i * 0.02); p.position.set(-1.9 + u * 1.9 + p.userData.o[0], TOP + 0.35 + p.userData.o[1], p.userData.o[2]); p.material.opacity = 0.6 * (1 - u); });
      const move = Math.min(T.blow, 30) / 30 * 2, k = ease.out(clamp01((t - 0.2) / 0.6));
      if (spec.id === 'para') { seed.position.set(k * 3.2, TOP + k * 1.6, 0); seed.visible = t < 0.85; }
      else { seed.position.set(k * move, TOP, 0); if (spec.id === 'berry' || spec.id === 'hook') seed.rotation.z = -k * move / Math.max(0.15, L / 2); if (spec.id === 'wing') seed.rotation.y = k * 0.6; }
      if (t >= 1) reset();
    } },
    cloth: { name: '🧶 털옷 조각에 대 보기', dur: 4, step: (t) => {
      cloth.visible = t > 0.01 && t < 0.99; const top = (spec.id === 'para' ? 0.5 : spec.id === 'wing' ? 0.25 : L * 0.55 + 0.25) + TOP;
      const down = t < 0.4 ? ease.io(t / 0.4) : t < 0.55 ? 1 : 1 - ease.io(clamp01((t - 0.55) / 0.35));
      cloth.position.set(0, top + 0.03 + (1 - down) * 0.9, 0);
      if (T.cloth && t > 0.55) seed.position.set(0, TOP + (1 - down) * 0.9, 0);
      if (t >= 1) reset();
    } },
    touch: { name: '👆 꼬투리 살짝 건드리기', dur: 4.5, step: (t) => {
      const k = ease.out(clamp01((t - 0.1) / 0.35));
      U.valves.forEach((v) => { const a = v.userData.a; v.rotation.set(Math.sin(a) * 1.4 * k, 0, -Math.cos(a) * 1.4 * k); v.scale.set(1, 1 - 0.4 * k, 1); });
      U.seeds.forEach((s, i) => { const u = clamp01((t - 0.12) / 0.6), a = (i / 5) * Math.PI * 2 + 0.4, far = 0.45 + i * 0.1; if (t < 0.12) { s.position.copy(s.userData.home); return; } s.position.set(s.userData.home.x + Math.sin(a) * far * 0.6 * u, s.userData.home.y + (i - 2) * 0.15 * u, s.userData.home.z + Math.cos(a) * far * u); s.position.x -= Math.sin(Math.PI * u) * 0.5 + u * 0.18; });
    } },
    cut: { name: '🔪 열매 반으로 갈라 보기', dur: 3, step: (t) => {
      const k = ease.io(clamp01((t - 0.1) / 0.6)); U.halves.forEach((h) => { h.position.x = h.userData.s * 0.32 * k; h.rotation.y = h.userData.s * 1.0 * k; });
    } },
  };
  const actions = {};
  for (const k of Object.keys(spec.notes)) actions[k] = { ...own[k], note: spec.notes[k] };
  let running = null;
  const finish = () => { if (!running) return; running.a.step(1); running = null; };
  stage.update = (dt) => { if (!running) return; running.t += dt / running.a.dur; running.a.step(clamp01(running.t)); if (running.t >= 1) finish(); };
  const view = { id: 'angle' };
  // 쉬고 있는 표본만큼(떨어뜨리기·불기 중에 공중에 뜬 표본에 맞춰 카메라가 물러나지 않게)
  const FRAME = { wing: [[-0.85, 0, -0.35], [0.85, 0.3, 0.35]], para: [[-1.2, 0, -0.5], [0.45, 0.6, 0.5]], hook: [[-0.55, 0, -0.35], [0.55, 0.5, 0.35]], pod: [[-0.8, 0, -0.45], [0.8, 0.8, 0.45]], berry: [[-0.4, 0, -0.35], [0.4, 0.75, 0.35]] };
  const api = {
    spec,
    actions: () => Object.entries(actions).map(([id, a]) => ({ id, name: a.name, env: false })),
    run(id) { const a = actions[id]; if (!a) return null; finish(); reset(); running = { a, t: 0 }; return a.note; },
    setView(id) { view.id = id; const v = VIEWS[id] || VIEWS.angle; stage.setView({ theta: v.theta, phi: v.phi, dist: 6, target: [0, 0.3, 0], frame: FRAME[spec.id] }); },
    toggle(what, on) {
      if (what === 'ruler') rl.visible = on;
      if (what === 'part') { const red = mat(RED, { roughness: 0.5, side: THREE.DoubleSide }); U.parts.forEach((o) => { o.material = on ? red : o.userData.mat0; }); }
      stage._needFit = true;
    },
    toolNote: (what) => what === 'part' ? `퍼지는 데 쓰는 부분(${T.part})을 빨갛게 칠했어요. 이 부분이 있어서 무엇이 좋을까요?` : '',
    dispose() { finish(); },
  };
  api.setView('angle');
  return api;
}
export const _specs = SPECS;
