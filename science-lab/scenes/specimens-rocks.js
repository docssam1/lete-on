// 자연관찰 연습 표본 — 「공원의 돌 — 알갱이와 성질로 나누기」(대회 날 현장 관찰, 연습 주제).
// 근거: 전국 자연관찰캠프 과제 분야에 암석이 있었다는 기사(과제 원문은 확인 못 함) — 그래서 과제 꼴은 초등 과학 교과의 돌 관찰(알갱이 크기·색·층·구멍)로 짰다.
// 장소 = 공원 암석원(여러 곳에서 가져온 조경석을 모아 둔 화단). 돌은 그 자리에서 보고, 떨어져 있던 작은 조각만 쟁반에 올린다.
// 표본 5종(교과서에서 보는 돌과 닮게 코드로 만든 모형): ① 밝은 바탕에 검은 점·분홍 알갱이가 맞물린 돌(화강암 꼴)
//   ② 검고 작은 구멍이 많은 돌(현무암 꼴) ③ 둥근 자갈이 모래 바탕에 박힌 돌(역암 꼴) ④ 모래알이 보이고 줄무늬가 있는 돌(사암 꼴)
//   ⑤ 알갱이가 안 보이고 매끈하며 얇은 층이 있는 돌(이암 꼴).
// 긁힘·물방울·크기는 모형 값이고 예시 보고서와 테스트가 같은 값을 쓴다.
import { THREE, mat, glossMat, label, clamp01, ease } from './_kit.js';
import { canvasTex, soilTex, rng } from './_organic.js';
import { ruler } from './specimens-insects.js';

const DISH_R = 2.3, DISH_H = 0.12, TOP = DISH_H, PER_CM = 0.4;
// hard: 쇠못으로 긁기 1 = 쉽게 긁혀 가루가 남 · 2 = 바탕이 긁힘(알갱이가 떨어짐) · 3 = 긁히지 않고 못 자국(쇠가 묻음)만 남음
// water: stay = 물방울이 그대로 맺혀 있음 · slow = 천천히 스며듦 · fast = 금방 스며 어두운 얼룩
export const HARD_NAME = ['', '쉽게 긁힌다(가루가 남)', '바탕이 긁힌다(알갱이가 떨어짐)', '긁히지 않는다(못 자국만)'];
export const WATER_NAME = { stay: '그대로 맺혀 있다', slow: '천천히 스며든다', fast: '금방 스며 얼룩이 진다' };
export const ROCKS = {
  granite: { cm: 8, color: '밝은 회색 · 검은 점 · 분홍', grain: '크다(1~5 mm) · 맞물려 반짝', layers: false, holes: false, hard: 3, water: 'stay', like: '화강암' },
  basalt: { cm: 7, color: '검은색', grain: '아주 작아 안 보인다', layers: false, holes: true, hard: 3, water: 'stay', like: '현무암' },
  conglo: { cm: 9, color: '회갈색 바탕 · 여러 색 자갈', grain: '자갈(5~20 mm)과 모래', layers: false, holes: false, hard: 2, water: 'fast', like: '역암' },
  sand: { cm: 8, color: '누런 갈색', grain: '모래알(약 0.5 mm)', layers: true, holes: false, hard: 2, water: 'fast', like: '사암' },
  mud: { cm: 7, color: '짙은 회색', grain: '안 보인다 · 매끈', layers: true, holes: false, hard: 1, water: 'slow', like: '이암' },
};
export const PLACES = { A: { id: 'A', name: '장소', where: '공원 암석원 — 조경석을 모아 둔 화단' } };

// ── 겉 질감(위도·경도로 감싸는 그림 1024×512 — 세로 v = 높이라 층은 가로 줄) ──
const dotsOn = (c, w, h, r, n, col, size) => { for (let i = 0; i < n; i++) { c.fillStyle = typeof col === 'function' ? col() : col; c.beginPath(); c.arc(r() * w, r() * h, size * (0.5 + r()), 0, Math.PI * 2); c.fill(); } };
const poly = (c, x, y, s, r, k = 5) => { c.beginPath(); for (let i = 0; i < k; i++) { const a = (i / k) * Math.PI * 2 + r(); const rr = s * (0.6 + r() * 0.5); if (!i) c.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); else c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fill(); };
const SKIN = {
  granite: (c, w, h, r) => { c.fillStyle = '#cfcac2'; c.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${200 + r() * 30},${150 + r() * 30},${140 + r() * 20},0.9)`; poly(c, r() * w, r() * h, 6 + r() * 10, r); } for (let i = 0; i < 380; i++) { c.fillStyle = `rgba(${235 + r() * 20},${235 + r() * 20},${235 + r() * 20},0.8)`; poly(c, r() * w, r() * h, 3 + r() * 7, r); } for (let i = 0; i < 520; i++) { c.fillStyle = '#1e1e22'; poly(c, r() * w, r() * h, 1.5 + r() * 4, r, 4); } },
  basalt: (c, w, h, r) => { c.fillStyle = '#3b3b3e'; c.fillRect(0, 0, w, h); dotsOn(c, w, h, r, 3000, () => `rgba(${20 + r() * 60},${20 + r() * 60},${22 + r() * 60},0.6)`, 1.2); for (let i = 0; i < 160; i++) { const x = r() * w, y = r() * h, s = 3 + r() * 9; c.fillStyle = 'rgba(110,110,115,0.6)'; c.beginPath(); c.ellipse(x, y, s * 1.25, s * 0.9, 0, 0, Math.PI * 2); c.fill(); c.fillStyle = '#0d0d0f'; c.beginPath(); c.ellipse(x, y, s, s * 0.7, 0, 0, Math.PI * 2); c.fill(); } },
  conglo: (c, w, h, r) => { c.fillStyle = '#a3927a'; c.fillRect(0, 0, w, h); dotsOn(c, w, h, r, 4000, () => `rgba(${120 + r() * 80},${110 + r() * 60},${90 + r() * 50},0.7)`, 1.6); const cols = ['#d9d2c2', '#7b6f62', '#a8664b', '#5f6c70']; for (let i = 0; i < 70; i++) { c.fillStyle = cols[i % 4]; c.beginPath(); c.ellipse(r() * w, r() * h, 5 + r() * 12, 4 + r() * 8, r() * 3, 0, Math.PI * 2); c.fill(); } },
  sand: (c, w, h, r) => { c.fillStyle = '#c9a56d'; c.fillRect(0, 0, w, h); dotsOn(c, w, h, r, 9000, () => `rgba(${150 + r() * 90},${120 + r() * 70},${70 + r() * 60},0.55)`, 1.1); },
  mud: (c, w, h, r) => { c.fillStyle = '#626266'; c.fillRect(0, 0, w, h); dotsOn(c, w, h, r, 1500, 'rgba(80,80,86,0.35)', 1); },
};
const skinTex = (id) => canvasTex('rock:' + id, 1024, 512, (c, w, h) => SKIN[id](c, w, h, rng(100 + id.length)));
// 돋보기 원 안(크게 본 알갱이) — 512×512
const LOUPE = {
  granite: (c, w, r) => { c.fillStyle = '#d6d2cc'; c.fillRect(0, 0, w, w); for (let i = 0; i < 26; i++) { c.fillStyle = r() < 0.4 ? '#e6b5a6' : '#f1efea'; poly(c, r() * w, r() * w, 30 + r() * 40, r, 6); c.strokeStyle = 'rgba(80,70,60,0.5)'; c.lineWidth = 2; c.stroke(); } for (let i = 0; i < 30; i++) { c.fillStyle = '#18181c'; poly(c, r() * w, r() * w, 10 + r() * 18, r, 5); } },
  basalt: (c, w, r) => { c.fillStyle = '#38383b'; c.fillRect(0, 0, w, w); dotsOn(c, w, w, r, 2500, () => `rgba(${30 + r() * 60},${30 + r() * 60},${32 + r() * 60},0.7)`, 1.6); for (let i = 0; i < 14; i++) { const x = r() * w, y = r() * w, s = 14 + r() * 34; c.fillStyle = '#0b0b0c'; c.beginPath(); c.ellipse(x, y, s, s * 0.7, r() * 3, 0, Math.PI * 2); c.fill(); c.strokeStyle = 'rgba(140,140,145,0.6)'; c.lineWidth = 3; c.stroke(); } },
  conglo: (c, w, r) => { c.fillStyle = '#a3927a'; c.fillRect(0, 0, w, w); dotsOn(c, w, w, r, 1800, () => `rgba(${120 + r() * 90},${110 + r() * 70},${90 + r() * 60},0.85)`, 3); const cols = ['#e7e2d6', '#7b6f62', '#b56d4f', '#5c6b70', '#d8c9a4']; for (let i = 0; i < 6; i++) { const x = r() * w, y = r() * w, s = 40 + r() * 50; c.fillStyle = cols[i % cols.length]; c.beginPath(); c.ellipse(x, y, s, s * (0.65 + r() * 0.3), r() * 3, 0, Math.PI * 2); c.fill(); c.strokeStyle = 'rgba(40,30,20,0.5)'; c.lineWidth = 3; c.stroke(); } },
  sand: (c, w, r) => { c.fillStyle = '#c5a066'; c.fillRect(0, 0, w, w); for (let i = 0; i < 520; i++) { c.fillStyle = `rgb(${170 + r() * 70},${130 + r() * 60},${70 + r() * 50})`; c.beginPath(); c.ellipse(r() * w, r() * w, 7 + r() * 6, 5 + r() * 5, r() * 3, 0, Math.PI * 2); c.fill(); } },
  mud: (c, w, r) => { c.fillStyle = '#606064'; c.fillRect(0, 0, w, w); for (let y = 0; y < w; y += 20 + r() * 30) { c.fillStyle = 'rgba(90,90,96,0.6)'; c.fillRect(0, y, w, 3); } dotsOn(c, w, w, r, 400, 'rgba(80,80,86,0.4)', 1); },
};
const loupeTex = (id) => canvasTex('rock-loupe:' + id, 512, 512, (c, w) => { LOUPE[id](c, w, rng(200 + id.length)); c.globalCompositeOperation = 'destination-in'; c.beginPath(); c.arc(w / 2, w / 2, w / 2 - 2, 0, Math.PI * 2); c.fill(); c.globalCompositeOperation = 'source-over'; });
// 알갱이 크기 카드(자갈 · 모래 · 진흙) — 견주어 보는 판
const cardTex = () => canvasTex('rock:card', 768, 256, (c, w, h) => {
  c.fillStyle = '#fffdf6'; c.fillRect(0, 0, w, h); c.strokeStyle = '#555'; c.lineWidth = 4; c.strokeRect(2, 2, w - 4, h - 4);
  const r = rng(9), cell = w / 3;
  [['자갈 · 2 mm보다 큼', (x0) => { for (let i = 0; i < 6; i++) { c.fillStyle = '#9b8f80'; c.beginPath(); c.ellipse(x0 + 40 + (i % 3) * 70, 80 + Math.floor(i / 3) * 60, 26, 20, r(), 0, Math.PI * 2); c.fill(); } }],
    ['모래 · 눈에 보임', (x0) => { for (let i = 0; i < 200; i++) { c.fillStyle = '#b89b6a'; c.beginPath(); c.arc(x0 + 20 + r() * (cell - 40), 40 + r() * 110, 3, 0, Math.PI * 2); c.fill(); } }],
    ['진흙 · 안 보임', (x0) => { c.fillStyle = '#77777c'; c.fillRect(x0 + 20, 40, cell - 40, 110); }]].forEach(([t, f], i) => {
    const x0 = i * cell; f(x0); c.fillStyle = '#222'; c.font = 'bold 30px Pretendard, sans-serif'; c.textAlign = 'center'; c.fillText(t, x0 + cell / 2, 212); if (i) { c.strokeStyle = '#999'; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, 20); c.lineTo(x0, h - 20); c.stroke(); }
  });
});

// ── 돌 모양: 구를 울퉁불퉁하게 → 크기(가로·높이·깊이)로 늘림 → 바닥은 평평하게 ──
const DIMS = { granite: [1, 0.62, 0.78], basalt: [1, 0.55, 0.8], conglo: [1, 0.6, 0.72], sand: [1, 0.48, 0.74], mud: [1, 0.32, 0.7] };
function rockMesh(id) {
  const R = rng(300 + id.length), [sx, sy, sz] = DIMS[id], L = ROCKS[id].cm * PER_CM, half = L / 2;
  const geo = new THREE.SphereGeometry(1, 72, 48), pos = geo.attributes.position, v = new THREE.Vector3();
  const waves = [...Array.from({ length: 5 }, () => ({ d: new THREE.Vector3(R() - 0.5, R() - 0.5, R() - 0.5).normalize(), f: 1.2 + R() * 1.4, a: 0.04 + R() * 0.05, p: R() * 6 })), ...Array.from({ length: 6 }, () => ({ d: new THREE.Vector3(R() - 0.5, R() - 0.5, R() - 0.5).normalize(), f: 5 + R() * 4, a: 0.008 + R() * 0.01, p: R() * 6 }))];
  const pits = id === 'basalt' ? Array.from({ length: 40 }, () => new THREE.Vector3(R() - 0.5, R() * 0.8 - 0.1, R() - 0.5).normalize()) : [];
  const facet = id === 'mud' || id === 'sand', cuts = Array.from({ length: 5 }, () => ({ n: new THREE.Vector3(R() - 0.5, R() * 0.8 - 0.2, R() - 0.5).normalize(), c: 0.72 + R() * 0.18 }));
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i); let k = 1;
    for (const w of waves) k += w.a * Math.sin(v.dot(w.d) * w.f + w.p);
    for (const p of pits) { const dd = v.distanceTo(p); if (dd < 0.07) k -= 0.04 * (1 - dd / 0.07); }
    v.multiplyScalar(k);
    for (const q of cuts) { const dd = v.dot(q.n); if (dd > q.c) v.addScaledVector(q.n, (q.c - dd) * 0.92); }
    if (facet) { v.y = Math.sign(v.y) * Math.min(Math.abs(v.y), 0.78); }
    v.set(v.x * sx * half, v.y * sy * half, v.z * sz * half);
    if (v.y < -sy * half * 0.55) v.y = -sy * half * 0.55 + (v.y + sy * half * 0.55) * 0.08;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals(); geo.computeBoundingBox();
  const lift = -geo.boundingBox.min.y; geo.translate(0, lift, 0);
  const layered = ROCKS[id].layers;
  if (layered) {
    const cl = new Float32Array(pos.count * 3), Y0 = geo.boundingBox.min.y, H0 = geo.boundingBox.max.y - Y0, Rl = rng(400 + id.length), bands = [];
    for (let y = 0; y < H0 + 0.1; y += (id === 'mud' ? 0.05 : 0.1) * (0.6 + Rl() * 0.9)) bands.push([y, (bands.length % 2 ? 0.66 : 1) + Rl() * 0.08]);
    for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) - Y0 + pos.getX(i) * 0.06; let k = 1; for (const [b, kk] of bands) if (y >= b) k = kk; cl[i * 3] = cl[i * 3 + 1] = cl[i * 3 + 2] = k; }
    geo.setAttribute('color', new THREE.BufferAttribute(cl, 3));
  }
  const m = new THREE.MeshPhysicalMaterial({ map: skinTex(id), vertexColors: layered, roughness: id === 'granite' ? 0.55 : id === 'basalt' ? 0.8 : 0.92, clearcoat: id === 'granite' ? 0.25 : 0, clearcoatRoughness: 0.5 });
  const me = new THREE.Mesh(geo, m); me.castShadow = true; me.receiveShadow = true;
  const g = new THREE.Group(); g.add(me);
  if (id === 'conglo') {
    const cols = [0xe4ded0, 0x7b6f62, 0xb06a4c, 0x5c6b70, 0xd6c49c, 0x8e8a84];
    const ray = new THREE.Raycaster(), n = 22;
    for (let i = 0; i < n; i++) {
      const dir = new THREE.Vector3(R() - 0.5, R() * 0.9 - 0.05, R() - 0.5).normalize(), o = new THREE.Vector3(0, geo.boundingBox.max.y * 0.45, 0);
      ray.set(o.clone().addScaledVector(dir, 10), dir.clone().negate()); const hit = ray.intersectObject(me)[0]; if (!hit) continue;
      const s = (0.08 + R() * 0.22) * L / 3.6, pb = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshPhysicalMaterial({ color: cols[i % cols.length], roughness: 0.35, clearcoat: 0.3 }));
      pb.scale.set(s, s * (0.45 + R() * 0.2), s * (0.7 + R() * 0.3)); pb.position.copy(hit.point).addScaledVector(hit.face.normal, -s * 0.22); pb.lookAt(pb.position.clone().add(hit.face.normal)); pb.rotateZ(R() * 3); pb.castShadow = true; g.add(pb);
    }
  }
  g.userData = { me, L, H: geo.boundingBox.max.y + lift - lift, top: geo.boundingBox.max.y };
  return g;
}
// 돌 윗면 위의 점(위에서 아래로 쏘아 찾음) — 긁기 선·물방울 자리
const ray = new THREE.Raycaster();
const hitTop = (rock, x, z) => { ray.set(new THREE.Vector3(x, 20, z), new THREE.Vector3(0, -1, 0)); return ray.intersectObject(rock.userData.me)[0] || null; };

const SPECS = [
  { id: 'granite', no: '①', name: '검은 점이 박힌 밝은 돌', hint: '밝은 바탕에 검은 점 · 분홍 알갱이', place: 'A', cm: ROCKS.granite.cm, drawAs: '위에서 본 모습 + 돋보기로 본 알갱이',
    think: ['알갱이가 눈으로 보이나요? 색이 몇 가지인가요?', '「돋보기로 보기」로 알갱이 사이를 보세요. 사이가 떠 있나요, 맞물려 있나요?', '쇠못으로 긁으면 돌과 못 중 어느 쪽에 자국이 남을까요?'],
    notes: { loupe: '흰색·분홍색·검은색 알갱이가 서로 꽉 맞물려 있어요. 알갱이 크기는 1~5 mm쯤이고, 흰 알갱이는 빛에 반짝여요.', scratch: '쇠못으로 세게 긁어도 돌은 긁히지 않고, 못에서 묻은 회색 자국만 남아요.', drop: '물방울이 동그랗게 맺힌 채 그대로 있어요. 돌 속으로 스며들지 않아요.' } },
  { id: 'basalt', no: '②', name: '구멍이 많은 검은 돌', hint: '검은색 · 작은 구멍이 숭숭', place: 'A', cm: ROCKS.basalt.cm, drawAs: '위에서 본 모습 + 돋보기로 본 구멍',
    think: ['겉에 난 작은 구멍은 어떤 모양인가요? 크기가 모두 같은가요?', '알갱이가 보이나요? ①과 견주어 보세요.', '구멍은 어떻게 생겼을까요?'],
    notes: { loupe: '알갱이가 너무 작아 거의 보이지 않아요. 둥글거나 길쭉한 작은 구멍이 많고, 구멍 안은 매끈해요.', scratch: '①처럼 돌은 긁히지 않고 못 자국만 남아요.', drop: '물방울이 맺혀 있어요. 구멍에 떨어진 물은 구멍 안에 고였어요.' } },
  { id: 'conglo', no: '③', name: '자갈이 박힌 돌', hint: '둥근 자갈이 모래 바탕에 박힘', place: 'A', cm: ROCKS.conglo.cm, drawAs: '위에서 본 모습 + 자갈 확대',
    think: ['박힌 자갈은 모가 났나요, 둥근가요?', '자갈 사이를 채운 바탕은 무엇처럼 보이나요?', '자갈이 둥글어지려면 어떤 일이 있어야 할까요?'],
    notes: { loupe: '둥근 자갈(5~20 mm)이 여러 색으로 박혀 있고, 그 사이를 모래와 작은 알갱이가 채우고 있어요.', scratch: '자갈은 잘 안 긁히지만, 자갈 사이 바탕은 긁혀서 작은 알갱이가 떨어져요.', drop: '물방울이 바탕에 금방 스며들어 어두운 얼룩이 생겼어요.' } },
  { id: 'sand', no: '④', name: '모래알이 보이는 줄무늬 돌', hint: '누런 갈색 · 가로 줄무늬 · 까끌', place: 'A', cm: ROCKS.sand.cm, drawAs: '옆에서 본 줄무늬 + 돋보기로 본 모래알',
    think: ['손으로 문지르면 어떤 느낌인가요? 손에 무엇이 묻나요?', '옆에서 보면 줄무늬가 어느 방향으로 나 있나요?', '알갱이 크기 카드의 어느 칸과 닮았나요?'],
    notes: { loupe: '모래알(약 0.5 mm) 크기의 알갱이가 빽빽하고, 알갱이 크기가 비슷해요. 문지르면 모래가 조금 떨어져요.', scratch: '긁으면 모래알이 떨어지며 홈이 파여요.', drop: '물방울이 금방 스며들어 어두운 얼룩이 넓게 퍼졌어요.' } },
  { id: 'mud', no: '⑤', name: '매끈하고 얇게 층진 돌', hint: '짙은 회색 · 매끈 · 얇은 층', place: 'A', cm: ROCKS.mud.cm, drawAs: '옆에서 본 층 + 위에서 본 모습',
    think: ['알갱이가 보이나요? 알갱이 크기 카드의 어느 칸과 닮았나요?', '옆에서 보면 얇은 층이 보이나요? 층은 몇 개쯤인가요?', '④와 무엇이 같고 무엇이 다른가요?'],
    notes: { loupe: '돋보기로 봐도 알갱이가 보이지 않을 만큼 고와요. 옆면에 얇은 층이 겹겹이 보여요.', scratch: '쇠못으로 살짝만 긁어도 흰 줄이 생기고 고운 가루가 묻어나요.', drop: '물방울이 천천히 스며들어 작은 얼룩이 생겼어요.' } },
];
export const SPECIMENS = SPECS.map((s) => () => s);
export const VIEWS = { angle: { theta: 0.6, phi: 0.95, name: '비스듬히 위에서' }, top: { theta: 0, phi: 0.12, name: '위에서 본 모습' }, side: { theta: 0, phi: 1.42, name: '옆에서 본 모습(층)' } };
export const TOOLS = [{ id: 'ruler', name: '📏 자 대기' }, { id: 'card', name: '🗂 알갱이 크기 카드' }];

function habitat() {
  const P = PLACES.A, g = new THREE.Group(), R = rng(91), d = new THREE.Object3D(), col = new THREE.Color();
  const st = soilTex('rock-ground', '#7a6a52', 9); st.repeat.set(5, 5);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(5.4, 48), new THREE.MeshStandardMaterial({ map: st, roughness: 1 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; g.add(ground);
  const n = 34, stones = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.4, 1), mat(0x8c8a84, { roughness: 0.9 }), n);
  for (let i = 0; i < n; i++) { const a = Math.PI * (1.05 + R() * 0.9), rr = 2.8 + Math.sqrt(R()) * 2.2; d.position.set(Math.cos(a) * rr, 0.1, Math.sin(a) * rr); d.rotation.set(R() * 3, R() * 3, R() * 3); const s = 0.5 + R() * 1.6; d.scale.set(s, s * (0.5 + R() * 0.4), s); d.updateMatrix(); stones.setMatrixAt(i, d.matrix); stones.setColorAt(i, col.setHSL(0.08, 0.06 + R() * 0.1, 0.35 + R() * 0.3)); }
  g.add(stones);
  const tag = label(`${P.where}`, { size: 0.3 }); tag.position.set(-DISH_R - 0.6, TOP + 0.5, -0.6); g.add(tag);
  const dish = new THREE.Mesh(new THREE.BoxGeometry(DISH_R * 2, DISH_H, DISH_R * 1.3), glossMat(0xfafafa, { roughness: 0.3 })); dish.position.y = DISH_H / 2; dish.receiveShadow = true; g.add(dish);
  g.traverse((o) => { o.userData.noFrame = true; });
  return g;
}

export function mountSpecimen(stage, make) {
  stage.clear();
  const spec = make(), Rk = ROCKS[spec.id], rock = rockMesh(spec.id), base = new THREE.Group(); stage.root.add(base);
  base.add(habitat()); rock.position.y = TOP; base.add(rock); rock.updateMatrixWorld(true);
  const L = rock.userData.L;
  const rl = ruler(1 / PER_CM, Math.ceil(spec.cm * 1.2)); rl.position.set(-L / 2, TOP + 0.02, L * 0.45 + 0.3); rl.visible = false; base.add(rl);
  const card = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.8), new THREE.MeshStandardMaterial({ map: cardTex(), roughness: 0.9 })); card.rotation.x = -Math.PI / 2; card.position.set(0, TOP + 0.01, L * 0.45 + 0.95); card.visible = false; base.add(card);
  // 돋보기: 원판이 돌 위로 떠올라 카메라를 향한다(줄기 세트의 「얇게 잘라 보기」와 같은 움직임)
  const lp = new THREE.Group(), lens = new THREE.Mesh(new THREE.CircleGeometry(0.75, 48), new THREE.MeshBasicMaterial({ map: loupeTex(spec.id), transparent: true }));
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.05, 10, 48), mat(0x2b2b2b, { roughness: 0.4 })); lp.add(lens, rim); lp.visible = false; base.add(lp);
  // 쇠못과 긁은 자국
  const nail = new THREE.Group(); { const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.1, 10), mat(0x9aa2ab, { metalness: 0.7, roughness: 0.3 })); sh.position.y = 0.55; const head = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.04, 16), sh.material); head.position.y = 1.1; const tip = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 10), sh.material); tip.rotation.x = Math.PI; tip.position.y = -0.06; nail.add(sh, head, tip); }
  nail.rotation.z = -0.5; nail.visible = false; base.add(nail);
  const zLine = 0.05, xs = Array.from({ length: 13 }, (_, i) => -L * 0.22 + (i / 12) * L * 0.44);
  const path = xs.map((x) => { const h = hitTop(rock, x, zLine); return h ? h.point.clone().addScaledVector(h.face.normal, 0.012) : null; }).filter(Boolean).map((p) => base.worldToLocal(p));
  const scar = path.length > 3 ? new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path), 40, Rk.hard === 1 ? 0.03 : 0.018, 6), new THREE.MeshStandardMaterial({ color: Rk.hard === 3 ? 0x8a8f96 : Rk.hard === 2 ? 0xd9cdb6 : 0xf2f2ee, roughness: 0.6, transparent: true, opacity: 0 })) : null;
  if (scar) { scar.visible = false; base.add(scar); }
  // 물방울과 얼룩
  const dropAt = (() => { const h = hitTop(rock, L * 0.12, -0.12); return h ? { p: base.worldToLocal(h.point.clone()), n: h.face.normal.clone() } : { p: new THREE.Vector3(0, TOP + 1, 0), n: new THREE.Vector3(0, 1, 0) }; })();
  const drop = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 16), new THREE.MeshPhysicalMaterial({ color: 0xcfe8ff, roughness: 0.05, transmission: 0.6, transparent: true, opacity: 0.85, clearcoat: 1 })); drop.visible = false; base.add(drop);
  const stain = new THREE.Mesh(new THREE.CircleGeometry(0.3, 32), new THREE.MeshStandardMaterial({ color: 0x1a1410, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  stain.position.copy(dropAt.p).addScaledVector(dropAt.n, 0.015); stain.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dropAt.n); stain.visible = false; base.add(stain);
  const soak = { stay: 0, slow: 0.45, fast: 1 }[Rk.water];
  const own = {
    loupe: { name: '🔍 돋보기로 보기', dur: 6, step: (t) => {
      const on = t > 0.02 && t < 0.98; lp.visible = on; if (!on) return;
      const up = t < 0.3 ? ease.io(t / 0.3) : t < 0.8 ? 1 : 1 - ease.io((t - 0.8) / 0.2);
      lp.position.set(L * 0.2 * up, TOP + rock.userData.top + 0.2 + up * 1.0, 0); lp.quaternion.slerp(stage.camera.quaternion, 0.3 + up * 0.7); lp.scale.setScalar(0.4 + up * 0.8);
    } },
    scratch: { name: '🔩 쇠못으로 긁어 보기', dur: 4, step: (t) => {
      nail.visible = t > 0.02 && t < 0.98; if (!scar || !path.length) return;
      const k = clamp01((t - 0.15) / 0.6), i = Math.min(path.length - 1, Math.floor(k * (path.length - 1))); nail.position.copy(path[i]).add(new THREE.Vector3(0.06, 0.02, 0));
      scar.visible = t > 0.15; scar.material.opacity = Math.min(1, k * 1.4) * (Rk.hard === 3 ? 0.55 : 0.95);
    } },
    drop: { name: '💧 물 한 방울 떨어뜨리기', dur: 5, step: (t) => {
      drop.visible = t > 0.01 && t < 0.99 && !(soak > 0 && t > 0.3 + 0.5 / Math.max(soak, 0.01) * 0.5); stain.visible = soak > 0 && t > 0.3;
      if (t < 0.3) { const u = t / 0.3; drop.position.copy(dropAt.p).add(new THREE.Vector3(0, 1.4 * (1 - u * u) + 0.08, 0)); drop.scale.setScalar(1); return; }
      const k = clamp01((t - 0.3) / (0.65 / Math.max(soak, 0.35)));
      drop.position.copy(dropAt.p).addScaledVector(dropAt.n, 0.06 * (1 - k * soak));
      drop.scale.set(1.15 + 0.3 * k * soak, Math.max(0.05, 0.75 - 0.7 * k * soak), 1.15 + 0.3 * k * soak);
      stain.material.opacity = 0.55 * k * soak; stain.scale.setScalar(0.4 + (Rk.water === 'fast' ? 1.4 : 0.6) * k);
    } },
  };
  const actions = {};
  for (const k of Object.keys(spec.notes)) actions[k] = { ...own[k], note: spec.notes[k] };
  let running = null;
  const finish = () => { if (!running) return; running.a.step(1); running = null; };
  stage.update = (dt) => { if (!running) return; running.t += dt / running.a.dur; running.a.step(clamp01(running.t)); if (running.t >= 1) finish(); };
  const api = {
    spec,
    actions: () => Object.entries(actions).map(([id, a]) => ({ id, name: a.name, env: false })),
    run(id) { const a = actions[id]; if (!a) return null; finish(); if (id === 'drop') { stain.material.opacity = 0; } running = { a, t: 0 }; return a.note; },
    setView(id) { const v = VIEWS[id] || VIEWS.angle; stage.setView({ theta: v.theta, phi: v.phi, dist: 7, target: [0, 0.5, 0] }); },
    toggle(what, on) { if (what === 'ruler') rl.visible = on; if (what === 'card') card.visible = on; stage._needFit = true; },
    toolNote: (what) => what === 'card' ? '자갈(2 mm보다 큼) · 모래(눈에 보임) · 진흙(안 보임) 카드예요. 돌의 알갱이가 어느 칸과 닮았는지 견주어 보세요.' : '',
    dispose() { finish(); },
  };
  api.setView('angle');
  return api;
}
export const _specs = SPECS;
