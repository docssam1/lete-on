// 개념 영상 시범: 세 변의 길이로 삼각형 작도(유클리드 『원론』 1권 명제 22 · 20 · 8)
// 모든 것이 시간 t의 함수다 — render(t)는 같은 t에 늘 같은 그림을 낸다(굽기·되감기 가능).
// 수: a = 7(빨강, 밑변) · b = 5(파랑, C에서) · c = 6(초록, B에서). 실패 장면은 c = 2, b = 3.
import { CUES } from "./sss-script.js";
import { THREE, createStage, createCompass, createRod, createRuler, aimCamera, shotAt, pencilLine, pencilArc, pencilDot } from "./film-engine.js?v=20261128q";
import { COL, $, angTo, lerpP, makePencil, penAt, rulerAt, compassTrack, arcTrace, makeOverlay, explodeLabels, pointLabels, startFilm, clamp, seg, ease, easeOut, lerp, deg } from "./film-kit.js?v=20261128q";

const a = 7, b = 5, c = 6, badB = 3, badC = 2;
const B = { x: -3.5, z: 3.2 }, Cp = { x: B.x + a, z: B.z };
const ax = (a * a + c * c - b * b) / (2 * a), ay = Math.sqrt(c * c - ax * ax);
const A = { x: B.x + ax, z: B.z - ay }, A2 = { x: B.x + ax, z: B.z + ay };
const thAB = angTo(B, A), thCA = angTo(Cp, A); // 호를 그을 방향

// 막대: 종이 위쪽에 가지런히(왼쪽 끝 x0)
const RODS = {
  a: { len: a, x0: -5.6, z: -8.9, color: 0xd7432f, cls: "c-r", name: "a" },
  c: { len: c, x0: -5.6, z: -7.7, color: 0x23905a, cls: "c-g", name: "c" },
  b: { len: b, x0: -5.6, z: -6.5, color: 0x2f6fe0, cls: "c-b", name: "b" }
};

// ── 시간표(초) ──────────────────────────────────────────────────────────
const T = {
  title: [0, 6.2], explode: [0.2, 4.6], history: [6.6, 15.2],
  ruler: [15.4, 17.0], line: [16.6, 19.4], dotB: [19.4, 20.4], rulerOff: [20.0, 21.0],
  measA: [21.2, 25.6], moveA: [25.6, 28.4], swingC: [28.4, 30.2], sideBC: [30.6, 33.6],
  measC: [35.0, 38.6], moveC: [38.6, 40.8], arcC: [40.8, 44.6],
  measB: [45.2, 48.6], moveB: [48.6, 50.8], arcB: [50.8, 54.6], glowA: [54.4, 56.0],
  sides: [55.6, 59.8], extend: [60.6, 63.0], fold: [64.4, 68.0],
  clear: [68.2, 69.4], shrink: [69.4, 71.4], measC2: [71.6, 73.2], moveC2: [73.2, 74.4], arcC2: [74.4, 76.4],
  measB2: [76.6, 78.0], moveB2: [78.0, 79.2], arcB2: [79.2, 81.2], gap: [81.2, 83.0],
  rule: [83.4, 92.6], outro: [93.2, 101.0]
};
const DURATION = 101.5;

// 카메라: 그리는 동안은 한 자리에 가만히(과정이 다 보이게). 옮기는 것은 그리기가 없는 틈에만.
//  [시각, 옮기는 초, 장면] — 거리는 세로 화면 기준(가로 창이면 엔진이 다시 맞춘다)
const BOARD = { target: { x: 0.4, z: -1.9 }, dist: 47, pitch: 66, yaw: 0 };
const SHOTS = [
  [0, 0, { target: { x: 1.2, y: 11.0, z: -1.2 }, dist: 42, pitch: 8, yaw: -28 }],
  [0.2, 4.0, { target: { x: 1.2, y: 7.5, z: -1.2 }, dist: 40, pitch: 16, yaw: -14 }],
  [4.6, 1.8, BOARD],
  [63.0, 1.2, { target: { x: 0.4, z: 3.0 }, dist: 38, pitch: 36, yaw: -34 }],
  [68.2, 1.2, BOARD],
  [81.2, 1.0, { target: { x: 0, z: 2.4 }, dist: 30, pitch: 68, yaw: 0 }],
  // 꿀팁 카드가 뜨는 동안 그림을 조금 비켜 둔다(가로 화면에서 카드가 C 쪽 호를 가리지 않게)
  [83.4, 1.0, { target: { x: 3.6, z: 2.6 }, dist: 34, pitch: 68, yaw: 0 }],
  [93.2, 8.0, { target: { x: 0.2, z: 0.6 }, dist: 40, pitch: 50, yaw: -24 }]
].map(([t, move, shot]) => ({ t, move, shot }));

// ── 무대 짓기 ───────────────────────────────────────────────────────────
const S = createStage({ paper: { w: 15, h: 23 }, ppcm: 80 });
const compass = createCompass(9.6);
S.scene.add(compass.object);
const rods = {};
for (const [k, R] of Object.entries(RODS)) {
  const rod = createRod(R.len, R.color);
  rod.object.position.set(R.x0, rod.object.position.y, R.z);
  S.scene.add(rod.object);
  rods[k] = rod;
}
const ruler = createRuler(13);
S.scene.add(ruler.object);
const pencil = makePencil();
S.scene.add(pencil);

// 접어 보기: 아래 삼각형(A2 B C)을 BC로 반 바퀴
const fold = new THREE.Group();
{
  const shape = new THREE.BufferGeometry();
  shape.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, a, 0, 0, ax, 0, ay], 3));
  shape.computeVertexNormals();
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xf1c66a, transparent: true, opacity: 0.42, roughness: 0.15, metalness: 0, side: THREE.DoubleSide, clearcoat: 1, depthWrite: false });
  const m = new THREE.Mesh(shape, glass); m.castShadow = true; fold.add(m);
  const edge = new THREE.LineSegments(new THREE.EdgesGeometry(shape), new THREE.LineBasicMaterial({ color: 0xb8913f }));
  fold.add(edge);
  fold.position.set(B.x, 0.02, B.z);
  S.scene.add(fold);
}

// ── 컴퍼스 동작: 열쇠 장면들 사이를 부드럽게 ────────────────────────────
const PARK = { N: { x: 4.4, z: -0.6 }, r: 2.6, theta: deg(-90), lift: 2.4 };
const rodStart = (k) => ({ x: RODS[k].x0, z: RODS[k].z }), rodLen = (k, t) => rodLength(k, t);
function rodLength(k, t) {
  const sk = ease(seg(t, ...T.shrink)) - ease(seg(t, T.outro[0], T.outro[0] + 1.2)); // 마무리에서 원래 길이로
  if (k === "c") return lerp(c, badC, sk);
  if (k === "b") return lerp(b, badB, sk);
  return a;
}
// 한 번 재고-옮기고-긋기: 막대 k, 바늘 자리 N, 호 방향 th0→th1
function measureMoveArc(k, meas, move, arc, N, th0, th1, len) {
  const at = rodStart(k);
  return [
    { t: meas[0], ...PARK },
    { t: meas[0] + (meas[1] - meas[0]) * 0.4, N: at, r: 1.2, theta: 0, lift: 0.6 },
    { t: meas[0] + (meas[1] - meas[0]) * 0.55, N: at, r: 1.2, theta: 0, lift: 0 },
    { t: meas[1] - 0.3, N: at, r: len, theta: 0, lift: 0 },
    { t: move[0] + (move[1] - move[0]) * 0.45, N: lerpP(at, N, 0.5), r: len, theta: lerp(0, th0, 0.5), lift: 2.6 },
    { t: move[1], N, r: len, theta: th0, lift: 0 },
    { t: arc[1], N, r: len, theta: th1, lift: 0, ease: "linear" },
    { t: arc[1] + 0.9, ...PARK }
  ];
}
const ARC_C = [thAB - deg(17), thAB + deg(15)], ARC_B = [thCA + deg(17), thCA - deg(15)];
const ARC_C2 = [deg(-80), deg(80)], ARC_B2 = [deg(180 + 80), deg(180 - 80)];
const KEYS = [
  { t: 0, ...PARK, N: { x: 1.2, z: -1.2 }, lift: 3.2, explode: 1 },
  { t: T.explode[1] - 1.2, ...PARK, N: { x: 1.2, z: -1.2 }, lift: 3.2, explode: 1 },
  { t: T.explode[1], ...PARK, N: { x: 1.2, z: -1.2 }, lift: 2.4, explode: 0 },
  { t: T.history[0], ...PARK },
  // a: 재고 B로 옮겨 C에 표시(선 위 짧은 호)
  ...measureMoveArc("a", T.measA, T.moveA, T.swingC, B, deg(-10), deg(10), a),
  ...measureMoveArc("c", T.measC, T.moveC, T.arcC, B, ARC_C[0], ARC_C[1], c),
  ...measureMoveArc("b", T.measB, T.moveB, T.arcB, Cp, ARC_B[0], ARC_B[1], b),
  ...measureMoveArc("c", T.measC2, T.moveC2, T.arcC2, B, ARC_C2[0], ARC_C2[1], badC),
  ...measureMoveArc("b", T.measB2, T.moveB2, T.arcB2, Cp, ARC_B2[0], ARC_B2[1], badB),
  { t: DURATION, ...PARK }
];
const compassAt = compassTrack(KEYS);

// ── 연필 자국(종이 캔버스) ──────────────────────────────────────────────
const LINE_L = { x: -6.6, z: B.z }, LINE_R = { x: 6.6, z: B.z };
function paintPaper(t) {
  const sh = S.sheet;
  sh.begin();
  const back = ease(seg(t, T.outro[0], T.outro[0] + 1.2)), first = 1 - (ease(seg(t, ...T.clear)) - back) * 0.86, badA = 1 - back; // 실패 장면에서는 처음 그림을 옅게
  pencilLine(sh, LINE_L, LINE_R, ease(seg(t, ...T.line)), { color: COL.ink, width: 0.06, alpha: 0.95 });
  pencilDot(sh, B, ease(seg(t, ...T.dotB)));
  // C 표시 호(선을 가로지르는 짧은 호)
  arcTrace(sh, t, T.swingC, B, a, deg(-10), deg(10), COL.r, first);
  if (t > T.swingC[1]) pencilDot(sh, Cp, ease(seg(t, T.swingC[1], T.swingC[1] + 0.5)), COL.r);
  pencilLine(sh, B, Cp, ease(seg(t, ...T.sideBC)), { color: COL.r, width: 0.12, alpha: 1 });
  // 위쪽 호 두 개 → 아래쪽까지 이어 긋기(대칭)
  arcTrace(sh, t, T.arcC, B, c, ARC_C[0], ARC_C[1], COL.g, first);
  arcTrace(sh, t, T.arcB, Cp, b, ARC_B[0], ARC_B[1], COL.b, first);
  const ex = ease(seg(t, ...T.extend));
  if (ex > 0) {
    const tC = angTo(B, A2), tB = angTo(Cp, A2);
    pencilArc(sh, B, c, tC - deg(15), tC - deg(15) + deg(32) * ex, { color: COL.g, width: 0.07, alpha: 0.9 * first });
    pencilArc(sh, Cp, b, tB + deg(15) - deg(32) * ex, tB + deg(15), { color: COL.b, width: 0.07, alpha: 0.9 * first });
  }
  pencilDot(sh, A, ease(seg(t, ...T.glowA)) * first);
  const sd = seg(t, ...T.sides);
  pencilLine(sh, B, A, ease(clamp(sd * 2)), { color: COL.g, width: 0.12, alpha: first });
  pencilLine(sh, Cp, A, ease(clamp(sd * 2 - 1)), { color: COL.b, width: 0.12, alpha: first });
  if (ex >= 1) {
    const k = ease(seg(t, T.extend[1], T.extend[1] + 1.2));
    pencilDot(sh, A2, k * first);
    pencilLine(sh, B, A2, k, { color: COL.ink, width: 0.04, alpha: 0.6 * first });
    pencilLine(sh, Cp, A2, k, { color: COL.ink, width: 0.04, alpha: 0.6 * first });
  }
  // 짧은 막대로 다시: 넓게 그어도 닿지 않는다
  arcTrace(sh, t, T.arcC2, B, badC, ARC_C2[0], ARC_C2[1], COL.g, badA);
  arcTrace(sh, t, T.arcB2, Cp, badB, ARC_B2[0], ARC_B2[1], COL.b, badA);
  const gp = ease(seg(t, ...T.gap));
  if (gp > 0) pencilLine(sh, { x: B.x + badC, z: B.z }, { x: Cp.x - badB, z: B.z }, gp, { color: COL.r, width: 0.09, alpha: 0.55 * badA });
  sh.end();
}
// ── 자·연필 ──────────────────────────────────────────────────────────
function toolsAt(t) {
  rulerAt(ruler, t, T.ruler, T.rulerOff, LINE_L, LINE_R, 1);
  const sd = T.sides;
  penAt(pencil, t, [{ P: LINE_L, Q: LINE_R, span: T.line }, { P: B, Q: B, span: T.dotB, lead: 0.3 }, { P: B, Q: Cp, span: T.sideBC },
    { P: B, Q: A, span: [sd[0], (sd[0] + sd[1]) / 2] }, { P: Cp, Q: A, span: [(sd[0] + sd[1]) / 2, sd[1]] }]);
}

const overlay = makeOverlay(CUES);

// ── 3D 이름표 ───────────────────────────────────────────────────────────
function labels(t) {
  const L = S.labels;
  L.beginFrame();
  explodeLabels(L, compass, t, T.explode);
  // 막대 길이
  for (const [k, R] of Object.entries(RODS)) {
    const len = rodLength(k, t), show = Math.max(easeOut(seg(t, 15.0, 16.0)) * (1 - ease(seg(t, 56, 57))), easeOut(seg(t, 68.6, 69.4)) * (1 - ease(seg(t, 79.4, 80.2)))) * (1 - overlay.cardVis);
    const shown = k === "a" ? a : Math.round(len * 10) / 10;
    L.show(`rod-${k}`, "", { x: R.x0 + len + 1.15, y: 0.3, z: R.z }, { k: show, cls: `len ${R.cls}` });
    const el = L.items.get(`rod-${k}`);
    const html = `<b>${R.name}</b> = ${Number.isInteger(shown) ? shown : shown.toFixed(1)}cm`;
    if (el.innerHTML !== html) el.innerHTML = html;
  }
  const first = 1 - ease(seg(t, ...T.clear)) + ease(seg(t, T.outro[0], T.outro[0] + 1.2));
  pointLabels(L, [["B", "B", B, easeOut(seg(t, ...T.dotB)), -0.45, 0.55], ["C", "C", Cp, easeOut(seg(t, T.swingC[1], T.swingC[1] + 0.6)), 0.45, 0.55], ["A", "A", A, easeOut(seg(t, ...T.glowA)) * first, 0, -0.6]]);
  const pulse = seg(t, T.glowA[0], T.glowA[1] + 1.6);
  if (pulse > 0 && pulse < 1) L.show("glowA", "", A, { k: Math.sin(pulse * Math.PI), cls: "glow" });
  pointLabels(L, [["A2", "A′", A2, easeOut(seg(t, T.extend[1], T.extend[1] + 1)) * first, 0, 0.65]]);
  L.show("gap", "닿지 않아요", { x: 0, y: 0.1, z: B.z - 1.1 }, { k: easeOut(seg(t, ...T.gap)) * (1 - ease(seg(t, T.rule[0], T.rule[0] + 0.6))), cls: "gap" });
  L.endFrame();
}

// ── 한 장면 ─────────────────────────────────────────────────────────────
function render(t) {
  const st = compassAt(t);
  compass.set({ ...st, lean: 0.14 + 0.08 * Math.sin(t * 0.6) * (st.lift > 0.2 ? 1 : 0) });
  // 분해도일 때 천천히 돈다
  if (st.explode > 0.001) compass.object.rotation.y += st.explode * (0.5 + t * 0.18);
  for (const k of Object.keys(RODS)) rods[k].setLength(rodLength(k, t));
  toolsAt(t);
  const fk = ease(seg(t, ...T.fold));
  fold.visible = t > T.fold[0] - 0.2 && t < T.clear[0] + 0.3;
  fold.rotation.x = -Math.PI * fk;
  fold.position.y = 0.02 + Math.sin(Math.PI * fk) * 0.05;
  paintPaper(t);
  aimCamera(S.camera, shotAt(SHOTS, t));
  S.renderer.render(S.scene, S.camera);
  overlay.update(t);
  labels(t);
}

startFilm({ cues: CUES, duration: DURATION, render });
