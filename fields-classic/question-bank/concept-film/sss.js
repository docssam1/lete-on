// 개념 영상 시범: 세 변의 길이로 삼각형 작도(유클리드 『원론』 1권 명제 22 · 20 · 8)
// 모든 것이 시간 t의 함수다 — render(t)는 같은 t에 늘 같은 그림을 낸다(굽기·되감기 가능).
// 수: a = 7(빨강, 밑변) · b = 5(파랑, C에서) · c = 6(초록, B에서). 실패 장면은 c = 2, b = 3.
import {
  THREE, createStage, createCompass, createRod, createRuler, runFilm, aimCamera, shotAt,
  pencilLine, pencilArc, pencilDot, clamp, seg, ease, easeOut, lerp, deg, MAT
} from "./film-engine.js";

const COL = { r: "#d7432f", g: "#23905a", b: "#2f6fe0", ink: "#2a2d33" };
const a = 7, b = 5, c = 6, badB = 3, badC = 2;
const B = { x: -3.5, z: 3.2 }, Cp = { x: B.x + a, z: B.z };
const ax = (a * a + c * c - b * b) / (2 * a), ay = Math.sqrt(c * c - ax * ax);
const A = { x: B.x + ax, z: B.z - ay }, A2 = { x: B.x + ax, z: B.z + ay };
const angTo = (P, Q) => Math.atan2(Q.z - P.z, Q.x - P.x);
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
  sides: [55.6, 59.8], extend: [60.6, 63.0], fold: [63.6, 67.6],
  clear: [68.2, 69.4], shrink: [69.4, 71.4], measC2: [71.6, 73.2], moveC2: [73.2, 74.4], arcC2: [74.4, 76.4],
  measB2: [76.6, 78.0], moveB2: [78.0, 79.2], arcB2: [79.2, 81.2], gap: [81.2, 83.0],
  rule: [83.4, 92.6], outro: [93.2, 101.0]
};
const DURATION = 101.5;

// 자막(나중에 독쌤 목소리로 읽힘). [시작, 끝, 글] — {r:…}{g:…}{b:…}{h:…}로 낱말 색
const CUES = [
  [0.4, 6.2, "컴퍼스 하나와 자 하나. 이것만으로 삼각형을 {h:정확하게} 그릴 수 있을까요?"],
  [6.6, 15.2, "2,300년 전 유클리드도 같은 것을 물었어요. 『원론』 1권 {h:명제 22,} 세 선분으로 삼각형을 만들어라."],
  [15.4, 21.0, "먼저 자를 대고 곧은 선을 하나 긋고, 그 위에 점 {h:B를} 찍어요."],
  [21.2, 28.2, "{r:빨간 막대 a의} 길이를 컴퍼스로 재요. 바늘은 막대 한쪽 끝, 연필심은 다른 쪽 끝."],
  [28.4, 34.6, "벌린 폭 그대로 B로 옮겨 선 위에 표시하면 점 {h:C.} 선분 BC는 a와 똑같아요."],
  [35.0, 44.8, "이번엔 {g:초록 막대 c.} B에 바늘을 꽂고 위쪽에 짧은 호를 그어요. 이 호 위의 점은 모두 B에서 c만큼 떨어져 있어요."],
  [45.2, 54.4, "{b:파란 막대 b는} C에서. 이 호 위의 점은 모두 C에서 b만큼 떨어져 있지요."],
  [54.6, 60.2, "두 호가 만나는 점 {h:A는} 두 조건을 한꺼번에 만족해요. A와 B, A와 C를 이으면 삼각형 완성!"],
  [60.6, 68.0, "아래쪽에서도 두 호가 만나지요? BC를 접는 선으로 접으면 위 삼각형과 꼭 겹쳐요. 세 변이 정해지면 삼각형의 모양은 {h:하나뿐이에요.}"],
  [68.2, 76.4, "그런데 막대가 너무 짧으면 어떨까요? 이번에는 {g:2와} {b:3으로} 해 봐요."],
  [76.6, 83.2, "아무리 그어도 두 호가 {h:닿지 않아요!} 사이가 비어 버렸어요."],
  [83.4, 92.8, "짧은 두 막대를 더한 길이가 가장 긴 막대보다 {h:길어야} 두 호가 만나요. 유클리드가 명제 20에서 먼저 증명해 둔 사실이에요."],
  [93.2, 101.0, "세 변의 길이가 정해지면 삼각형은 {h:하나로} 정해져요. 오늘의 작도, 기억해요!"]
];

// 카메라: [시각, {목표, 거리, 숙임, 돌림}]
const WIDE = { target: { x: 0, z: -1.2 }, dist: 44, pitch: 64, yaw: 0 };
const SHOTS = [
  [0, { target: { x: 1.2, y: 10.5, z: -1.2 }, dist: 38, pitch: 8, yaw: -28 }],
  [3.4, { target: { x: 1.2, y: 6.5, z: -1.2 }, dist: 34, pitch: 18, yaw: -12 }],
  [4.8, { target: { x: 1.0, y: 2, z: -1.6 }, dist: 38, pitch: 46, yaw: -10 }],
  [6.6, { target: { x: 0, z: -3 }, dist: 52, pitch: 70, yaw: -6 }],
  [15.2, { target: { x: 0, z: 1.0 }, dist: 36, pitch: 62, yaw: 0 }],
  [21.0, { target: { x: -2.4, z: -5.4 }, dist: 30, pitch: 54, yaw: 8 }],
  [26.2, { target: { x: -1.0, z: -1.5 }, dist: 34, pitch: 58, yaw: 4 }],
  [29.0, { target: { x: 1.2, z: 2.0 }, dist: 30, pitch: 60, yaw: -4 }],
  [35.0, { target: { x: -2.2, z: -4.4 }, dist: 31, pitch: 52, yaw: 10 }],
  [41.0, { target: { x: -0.4, z: -0.4 }, dist: 31, pitch: 50, yaw: 14 }],
  [45.2, { target: { x: -1.6, z: -3.6 }, dist: 31, pitch: 52, yaw: -8 }],
  [51.0, { target: { x: 1.4, z: -0.4 }, dist: 31, pitch: 50, yaw: -16 }],
  [55.0, { target: { x: 0.2, z: 1.0 }, dist: 36, pitch: 58, yaw: -6 }],
  [60.6, { target: { x: 0.4, z: 3.6 }, dist: 40, pitch: 46, yaw: -22 }],
  [64.0, { target: { x: 0.4, z: 2.6 }, dist: 38, pitch: 34, yaw: -38 }],
  [68.2, WIDE],
  [74.0, { target: { x: 0, z: 2.0 }, dist: 33, pitch: 60, yaw: 6 }],
  [81.2, { target: { x: 0, z: 2.6 }, dist: 27, pitch: 66, yaw: 0 }],
  [83.4, { target: { x: 0, z: 4.6 }, dist: 52, pitch: 72, yaw: 0 }],
  [93.2, { target: { x: 0.2, z: 0.4 }, dist: 40, pitch: 48, yaw: -28 }],
  [101.5, { target: { x: 0.2, z: 0.4 }, dist: 37, pitch: 46, yaw: -34 }]
].map(([t, shot]) => ({ t, shot }));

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

function makePencil() {
  const g = new THREE.Group(), inner = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 7, 6), new THREE.MeshPhysicalMaterial({ color: 0x1f2329, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.15 }));
  body.position.y = 0.9 + 3.5;
  const wood = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.75, 6), new THREE.MeshStandardMaterial({ color: 0xd9b98a, roughness: 0.8 }));
  wood.rotation.x = Math.PI; wood.position.y = 0.55;
  const lead = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 16), MAT.graphite());
  lead.rotation.x = Math.PI; lead.position.y = 0.11;
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.5, 24), MAT.gold());
  band.position.y = 0.9 + 7 - 0.25;
  for (const m of [body, wood, lead, band]) { m.castShadow = true; inner.add(m); }
  inner.rotation.z = -0.55; // 오른손으로 쥔 기울기
  g.add(inner);
  return g;
}

// ── 컴퍼스 동작: 열쇠 장면들 사이를 부드럽게 ────────────────────────────
const PARK = { N: { x: 4.6, z: -3.2 }, r: 2.6, theta: deg(-90), lift: 4.2 };
const rodStart = (k) => ({ x: RODS[k].x0, z: RODS[k].z }), rodLen = (k, t) => rodLength(k, t);
function rodLength(k, t) {
  if (k === "c") return lerp(c, badC, ease(seg(t, ...T.shrink)));
  if (k === "b") return lerp(b, badB, ease(seg(t, ...T.shrink)));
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
const lerpP = (P, Q, k) => ({ x: lerp(P.x, Q.x, k), z: lerp(P.z, Q.z, k) });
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
].sort((p, q) => p.t - q.t);
function compassAt(t) {
  if (t <= KEYS[0].t) return KEYS[0];
  for (let i = 0; i < KEYS.length - 1; i += 1) {
    const p = KEYS[i], q = KEYS[i + 1];
    if (t > q.t) continue;
    const k0 = seg(t, p.t, q.t), k = q.ease === "linear" ? k0 : ease(k0);
    return { N: lerpP(p.N, q.N, k), r: lerp(p.r, q.r, k), theta: lerp(p.theta, q.theta, k), lift: lerp(p.lift, q.lift, k), explode: lerp(p.explode || 0, q.explode || 0, k) };
  }
  return KEYS[KEYS.length - 1];
}

// ── 연필 자국(종이 캔버스) ──────────────────────────────────────────────
const LINE_L = { x: -6.6, z: B.z }, LINE_R = { x: 6.6, z: B.z };
function paintPaper(t) {
  const sh = S.sheet;
  sh.begin();
  const first = 1 - ease(seg(t, ...T.clear)) * 0.86; // 실패 장면에서는 처음 그림을 옅게
  pencilLine(sh, LINE_L, LINE_R, ease(seg(t, ...T.line)), { color: COL.ink, width: 0.045, alpha: 0.85 });
  pencilDot(sh, B, ease(seg(t, ...T.dotB)));
  // C 표시 호(선을 가로지르는 짧은 호)
  arcTrace(sh, t, T.swingC, B, a, deg(-10), deg(10), COL.r, first);
  if (t > T.swingC[1]) pencilDot(sh, Cp, ease(seg(t, T.swingC[1], T.swingC[1] + 0.5)), COL.r);
  pencilLine(sh, B, Cp, ease(seg(t, ...T.sideBC)), { color: COL.r, width: 0.085, alpha: 0.95 });
  // 위쪽 호 두 개 → 아래쪽까지 이어 긋기(대칭)
  arcTrace(sh, t, T.arcC, B, c, ARC_C[0], ARC_C[1], COL.g, first);
  arcTrace(sh, t, T.arcB, Cp, b, ARC_B[0], ARC_B[1], COL.b, first);
  const ex = ease(seg(t, ...T.extend));
  if (ex > 0) {
    const tC = angTo(B, A2), tB = angTo(Cp, A2);
    pencilArc(sh, B, c, tC - deg(15), tC - deg(15) + deg(32) * ex, { color: COL.g, width: 0.045, alpha: 0.75 * first });
    pencilArc(sh, Cp, b, tB + deg(15) - deg(32) * ex, tB + deg(15), { color: COL.b, width: 0.045, alpha: 0.75 * first });
  }
  pencilDot(sh, A, ease(seg(t, ...T.glowA)) * first);
  const sd = seg(t, ...T.sides);
  pencilLine(sh, B, A, ease(clamp(sd * 2)), { color: COL.g, width: 0.085, alpha: 0.95 * first });
  pencilLine(sh, Cp, A, ease(clamp(sd * 2 - 1)), { color: COL.b, width: 0.085, alpha: 0.95 * first });
  if (ex >= 1) {
    const k = ease(seg(t, T.extend[1], T.extend[1] + 1.2));
    pencilDot(sh, A2, k * first);
    pencilLine(sh, B, A2, k, { color: COL.ink, width: 0.025, alpha: 0.45 * first });
    pencilLine(sh, Cp, A2, k, { color: COL.ink, width: 0.025, alpha: 0.45 * first });
  }
  // 짧은 막대로 다시: 넓게 그어도 닿지 않는다
  arcTrace(sh, t, T.arcC2, B, badC, ARC_C2[0], ARC_C2[1], COL.g, 1);
  arcTrace(sh, t, T.arcB2, Cp, badB, ARC_B2[0], ARC_B2[1], COL.b, 1);
  const gp = ease(seg(t, ...T.gap));
  if (gp > 0) pencilLine(sh, { x: B.x + badC, z: B.z }, { x: Cp.x - badB, z: B.z }, gp, { color: COL.r, width: 0.09, alpha: 0.55 });
  sh.end();
}
// 컴퍼스가 그은 만큼만 호(연필 끝과 같은 시간표)
function arcTrace(sh, t, span, N, r, th0, th1, color, alpha) {
  if (t <= span[0]) return;
  const k = seg(t, ...span), th = lerp(th0, th1, k);
  pencilArc(sh, N, r, Math.min(th0, th), Math.max(th0, th), { color, width: 0.05, alpha: 0.9 * alpha });
}

// ── 자: 선분을 따라 미끄러져 들어왔다가 나간다 ─────────────────────────
function rulerAt(t) {
  const kin = easeOut(seg(t, ...T.ruler)), kout = ease(seg(t, ...T.rulerOff));
  const on = kin - kout;
  ruler.object.visible = on > 0.001;
  const z = LINE_L.z + 0.85 + 0.04 + (1 - on) * 3.5;
  ruler.object.position.set(0, 0.07 + (1 - on) * 1.2, z);
  ruler.object.rotation.set(0, 0, 0);
}
function pencilAt(t) {
  const draw = (P, Q, span, lead = 0.6) => {
    const k = seg(t, span[0] - lead, span[1] + 0.4);
    if (k <= 0 || k >= 1) return false;
    const kk = ease(seg(t, ...span));
    const lift = Math.max(0, 1 - seg(t, span[0] - lead, span[0]) ) * 1.6 + Math.max(0, seg(t, span[1], span[1] + 0.4)) * 1.6;
    pencil.position.set(lerp(P.x, Q.x, kk), lift, lerp(P.z, Q.z, kk));
    pencil.rotation.y = -angTo(P, Q) + deg(70);
    return true;
  };
  const sd = T.sides;
  pencil.visible = draw(LINE_L, LINE_R, T.line) || draw(B, { x: B.x, z: B.z }, T.dotB, 0.3) || draw(B, Cp, T.sideBC) || draw(B, A, [sd[0], (sd[0] + sd[1]) / 2]) || draw(Cp, A, [(sd[0] + sd[1]) / 2, sd[1]]);
}

// ── 겹치는 글(HTML) ────────────────────────────────────────────────────
const $ = (id) => document.getElementById(id);
function fadeIO(el, t, [t0, t1], { rise = 40, inD = 0.6, outD = 0.5 } = {}) {
  const kin = easeOut(seg(t, t0, t0 + inD)), kout = ease(seg(t, t1 - outD, t1)), k = kin * (1 - kout);
  el.style.opacity = String(k);
  el.style.transform = `translateY(${(1 - kin) * rise - kout * 14}px) scale(${0.97 + 0.03 * kin})`;
  return k;
}
const titleEl = $("title");
for (const line of titleEl.children) line.innerHTML = [...line.textContent].map((ch) => `<span class="ch">${ch === " " ? "&nbsp;" : ch}</span>`).join("");
const titleChars = [...titleEl.querySelectorAll(".ch")];
const headEl = $("head");
let cueNow = -1, cardVis = 0;
const subText = $("subText");
function setCue(i) {
  cueNow = i;
  if (i < 0) { subText.innerHTML = ""; return; }
  const out = [];
  for (const part of CUES[i][2].split(/(\{[rgbh]:[^}]*\})/)) {
    const m = part.match(/^\{([rgbh]):([^}]*)\}$/), cls = m ? (m[1] === "h" ? " hl" : ` ${m[1]}`) : "", text = m ? m[2] : part;
    for (const w of text.split(/(\s+)/)) if (w) out.push(w.trim() ? `<span class="w${cls}">${w}</span>` : `<span class="w"> </span>`);
  }
  subText.innerHTML = out.join("");
}
function overlays(t) {
  // 제목: 글자마다 떠오른 뒤, 역사 카드가 오면 위로 작아진다
  titleChars.forEach((el, i) => {
    const k = easeOut(seg(t, 0.3 + i * 0.045, 0.9 + i * 0.045));
    el.style.opacity = String(k);
    el.style.transform = `translateY(${(1 - k) * 46}px) rotate(${(1 - k) * 6}deg)`;
  });
  const shrink = ease(seg(t, 5.6, 6.8));
  headEl.style.transform = `translateY(${-shrink * 10}px) scale(${1 - shrink * 0.42})`;
  headEl.style.transformOrigin = "0 0";
  headEl.style.opacity = String(1 - 0.25 * shrink);

  // 자막
  let i = CUES.findIndex(([t0, t1]) => t >= t0 && t < t1);
  if (i !== cueNow) setCue(i);
  if (i >= 0) {
    const [t0, t1] = CUES[i], ws = subText.children, per = Math.min(0.09, (t1 - t0 - 1) / Math.max(1, ws.length));
    for (let j = 0; j < ws.length; j += 1) {
      const k = easeOut(seg(t, t0 + j * per, t0 + j * per + 0.35)), out = ease(seg(t, t1 - 0.35, t1));
      ws[j].style.opacity = String(k * (1 - out));
      ws[j].style.transform = `translateY(${(1 - k) * 18}px)`;
    }
  }
  // 카드
  cardVis = Math.max(fadeIO($("history"), t, T.history), fadeIO($("tipGrip"), t, [26.0, 34.4]), fadeIO($("tipArc"), t, [41.0, 54.2]), fadeIO($("tipEuclid8"), t, [64.4, 68.0]), fadeIO($("rule"), t, T.rule));
  fadeIO($("ineqOk"), t, [T.rule[0] + 1.6, T.rule[1] + 1], { rise: 26 });
  fadeIO($("ineqNo"), t, [T.rule[0] + 3.4, T.rule[1] + 1], { rise: 26 });
  cardVis = Math.max(cardVis, fadeIO($("outro"), t, [T.outro[0], T.outro[1] + 2], { rise: 60, inD: 0.9 }));
  const steps = $("outro").querySelectorAll("li");
  steps.forEach((li, j) => { const k = easeOut(seg(t, T.outro[0] + 1.4 + j * 0.45, T.outro[0] + 2.0 + j * 0.45)); li.style.opacity = String(k); li.style.transform = `translateX(${(1 - k) * 40}px)`; });
  // 역사 카드 그림: 호 → 삼각형 순으로 그려진다
  const fig = $("history").querySelector("svg");
  for (const [sel, a0, a1] of [[".hf-base", 7.4, 8.4], [".hf-arc-c", 8.4, 9.6], [".hf-arc-b", 9.4, 10.6], [".hf-tri", 10.6, 12.4]]) {
    const p = fig.querySelector(sel), L = p.getTotalLength();
    p.style.strokeDasharray = sel.includes("arc") ? "6 8" : `${L}`;
    p.style.strokeDashoffset = sel.includes("arc") ? "0" : `${L * (1 - ease(seg(t, a0, a1)))}`;
    p.style.opacity = sel.includes("arc") ? String(ease(seg(t, a0, a1))) : "1";
  }
}

// ── 3D 이름표 ───────────────────────────────────────────────────────────
function labels(t) {
  const L = S.labels;
  L.beginFrame();
  // 분해도 부품 이름
  const ex = 1 - ease(seg(t, T.explode[1] - 1.2, T.explode[1]));
  const exIn = easeOut(seg(t, 0.8, 1.6));
  if (ex * exIn > 0.01) {
    const parts = [["grip", "손잡이 · 돌리는 곳", false, 150, -10], ["hub", "경첩 · 벌린 폭을 지킨다", false, 190, 30], ["needle", "바늘 · 중심을 박는다", true, -170, 0], ["pencil", "연필심 · 호를 긋는다", true, 160, 0]];
    parts.forEach(([n, text, tip, dx, dy], j) => {
      const v = compass.partAt(n, tip);
      const k = easeOut(seg(t, 1.0 + j * 0.25, 1.6 + j * 0.25)) * ex;
      L.show(`part-${n}`, text, { x: v.x, y: v.y, z: v.z }, { k, cls: "part", dx, dy });
    });
  }
  // 막대 길이
  for (const [k, R] of Object.entries(RODS)) {
    const len = rodLength(k, t), show = Math.max(easeOut(seg(t, 15.0, 16.0)) * (1 - ease(seg(t, 56, 57))), easeOut(seg(t, 68.6, 69.4)) * (1 - ease(seg(t, 79.4, 80.2)))) * (1 - cardVis);
    const shown = k === "a" ? a : Math.round(len * 10) / 10;
    L.show(`rod-${k}`, "", { x: R.x0 + len + 1.15, y: 0.3, z: R.z }, { k: show, cls: `len ${R.cls}` });
    const el = L.items.get(`rod-${k}`);
    const html = `<b>${R.name}</b> = ${Number.isInteger(shown) ? shown : shown.toFixed(1)}cm`;
    if (el.innerHTML !== html) el.innerHTML = html;
  }
  const first = 1 - ease(seg(t, ...T.clear));
  L.show("B", "B", { x: B.x - 0.45, z: B.z + 0.55 }, { k: easeOut(seg(t, ...T.dotB)), cls: "pt" });
  L.show("C", "C", { x: Cp.x + 0.45, z: Cp.z + 0.55 }, { k: easeOut(seg(t, T.swingC[1], T.swingC[1] + 0.6)), cls: "pt" });
  L.show("A", "A", { x: A.x, z: A.z - 0.6 }, { k: easeOut(seg(t, ...T.glowA)) * first, cls: "pt" });
  const pulse = seg(t, T.glowA[0], T.glowA[1] + 1.6);
  if (pulse > 0 && pulse < 1) L.show("glowA", "", A, { k: Math.sin(pulse * Math.PI), cls: "glow" });
  L.show("A2", "A′", { x: A2.x, z: A2.z + 0.65 }, { k: easeOut(seg(t, T.extend[1], T.extend[1] + 1)) * first, cls: "pt" });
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
  rulerAt(t); pencilAt(t);
  const fk = ease(seg(t, ...T.fold));
  fold.visible = t > T.fold[0] - 0.2 && t < T.clear[0];
  fold.rotation.x = -Math.PI * fk;
  fold.position.y = 0.02 + Math.sin(Math.PI * fk) * 0.05;
  paintPaper(t);
  aimCamera(S.camera, shotAt(SHOTS, t));
  S.renderer.render(S.scene, S.camera);
  overlays(t);
  labels(t);
}

await document.fonts.ready;
runFilm({ duration: DURATION, render });
