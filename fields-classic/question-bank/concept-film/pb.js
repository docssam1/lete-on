// 개념 영상: 선분의 수직이등분선 작도(『원론』 1권 명제 1 · 10)
// AB = 8, 반지름 6(반 4보다 김) → 교점 P·Q는 AB의 한가운데 위아래. 실패 장면은 반지름 3(반보다 짧음).
import { CUES } from "./pb-script.js";
import { createStage, createCompass, createRuler, aimCamera, shotAt, pencilLine, pencilDot } from "./film-engine.js?v=20261128u";
import {
  COL, angTo, lerpP, circleMeet, toLocal, makePencil, penAt, rulerAt, compassTrack, C, arcTrace, rightMark, tick, makeFlap,
  makeOverlay, pointLabels, startFilm, seg, ease, easeOut, deg
} from "./film-kit.js?v=20261128u";

const AB = 8, R = 6, BAD = 3;
const A = { x: -AB / 2, z: 1.8 }, B = { x: AB / 2, z: 1.8 }, M = { x: 0, z: 1.8 };
const [P, Q] = circleMeet(A, R, B, R); // P 위(z 작음), Q 아래
const thAP = angTo(A, P), thAQ = angTo(A, Q), thBP = angTo(B, P) + 2 * Math.PI, thBQ = angTo(B, Q);
const ARC = {
  aUp: [thAP - deg(16), thAP + deg(16)], aDn: [thAQ - deg(16), thAQ + deg(16)],
  bUp: [thBP + deg(16), thBP - deg(16)], bDn: [thBQ + deg(16), thBQ - deg(16)],
  aBad: [deg(-80), deg(80)], bBad: [deg(260), deg(100)]
};
const LP = { x: 0, z: P.z - 1.3 }, LQ = { x: 0, z: Q.z + 1.2 }; // 그을 직선 PQ(조금 길게)

const T = {
  ruler: [0.6, 1.6], seg: [1.4, 3.6], rulerOff: [3.8, 4.6], dots: [3.6, 4.4],
  openA: [14.2, 17.0], turnA1: [17.0, 17.6], aUp: [17.6, 19.0], turnA2: [19.0, 19.8], aDn: [19.8, 21.2],
  moveB: [22.2, 24.0], bUp: [24.0, 25.4], turnB: [25.4, 26.2], bDn: [26.2, 27.6], glow: [27.8, 29.2],
  ruler2: [30.0, 31.2], line: [31.0, 33.6], dotM: [33.6, 34.4], ruler2Off: [34.0, 35.0],
  equal: [37.0, 39.0], ticks: [39.0, 39.8], fold: [41.4, 44.6],
  right: [47.2, 48.2], ticksM: [48.2, 49.0],
  clear: [53.4, 54.4], openBad: [54.6, 56.2], aBad: [56.4, 58.0], moveBad: [58.2, 59.2], bBad: [59.4, 61.0], gap: [61.0, 62.6],
  rule: [63.0, 71.4], outro: [71.8, 79.6]
};
const DURATION = 80;

const BOARD = { target: { x: 0, z: 1.4 }, dist: 48, pitch: 66, yaw: 0 };
const SHOTS = [
  [0, 0, { target: { x: 0, z: 1.8 }, dist: 30, pitch: 28, yaw: -22 }],
  [0.4, 4.2, { target: { x: 0, z: 1.8 }, dist: 34, pitch: 40, yaw: -12 }],
  [4.8, 1.4, BOARD],
  [40.0, 1.2, { target: { x: 0, z: 1.8 }, dist: 40, pitch: 34, yaw: -40 }],
  [45.8, 1.2, BOARD],
  [61.0, 1.0, { target: { x: 0, z: 1.8 }, dist: 30, pitch: 68, yaw: 0 }],
  [63.0, 1.0, { target: { x: 3.6, z: 1.8 }, dist: 34, pitch: 68, yaw: 0 }],
  [71.8, 8.0, { target: { x: 0, z: 1.8 }, dist: 44, pitch: 50, yaw: -24 }]
].map(([t, move, shot]) => ({ t, move, shot }));

const S = createStage({ paper: { w: 15, h: 23 }, ppcm: 80 });
const compass = createCompass(9.6);
S.scene.add(compass.object);
const ruler = createRuler(13);
S.scene.add(ruler.object);
const pencil = makePencil();
S.scene.add(pencil);
// 접는 판: 직선 PQ의 왼쪽(A 쪽) 절반. 접는 선 = M에서 아래(+z) 방향
const FOLD_O = M, FOLD_PHI = Math.PI / 2;
const flap = makeFlap(S.scene, [{ x: -6.6, z: -4.5 }, { x: 0, z: -4.5 }, { x: 0, z: 8.0 }, { x: -6.6, z: 8.0 }].map((p) => toLocal(FOLD_O, FOLD_PHI, p)), { marks: [toLocal(FOLD_O, FOLD_PHI, A)] });

const PARK = { N: { x: 4.6, z: -3.0 }, r: 2.6, theta: deg(-90), lift: 2.4 };
const compassAt = compassTrack([
  { t: 0, ...PARK },
  { t: T.openA[0], ...PARK },
  ...C.open(T.openA, A, R, 0),
  ...C.turn(T.turnA1, A, R, 0, ARC.aUp[0]),
  ...C.swing(T.aUp, A, R, ...ARC.aUp),
  ...C.turn(T.turnA2, A, R, ARC.aUp[1], ARC.aDn[0]),
  ...C.swing(T.aDn, A, R, ...ARC.aDn),
  ...C.move(T.moveB, A, B, R, ARC.aDn[1], ARC.bUp[0]),
  ...C.swing(T.bUp, B, R, ...ARC.bUp),
  ...C.turn(T.turnB, B, R, ARC.bUp[1], ARC.bDn[0]),
  ...C.swing(T.bDn, B, R, ...ARC.bDn),
  { t: T.bDn[1] + 1.0, ...PARK },
  { t: T.openBad[0], ...PARK },
  ...C.open(T.openBad, A, BAD, ARC.aBad[0]),
  ...C.swing(T.aBad, A, BAD, ...ARC.aBad),
  ...C.move(T.moveBad, A, B, BAD, ARC.aBad[1], ARC.bBad[0]),
  ...C.swing(T.bBad, B, BAD, ...ARC.bBad),
  { t: T.bBad[1] + 1.0, ...PARK },
  { t: DURATION, ...PARK }
]);

function paintPaper(t) {
  const sh = S.sheet;
  sh.begin();
  const back = ease(seg(t, T.outro[0], T.outro[0] + 1.2)), first = 1 - (ease(seg(t, ...T.clear)) - back) * 0.86, badA = 1 - back;
  pencilLine(sh, A, B, ease(seg(t, ...T.seg)), { color: COL.ink, width: 0.08, alpha: 1 });
  pencilDot(sh, A, ease(seg(t, ...T.dots))); pencilDot(sh, B, ease(seg(t, ...T.dots)));
  arcTrace(sh, t, T.aUp, A, R, ...ARC.aUp, COL.g, first);
  arcTrace(sh, t, T.aDn, A, R, ...ARC.aDn, COL.g, first);
  arcTrace(sh, t, T.bUp, B, R, ...ARC.bUp, COL.g, first);
  arcTrace(sh, t, T.bDn, B, R, ...ARC.bDn, COL.g, first);
  const g = ease(seg(t, ...T.glow));
  pencilDot(sh, P, g * first); pencilDot(sh, Q, g * first);
  pencilLine(sh, LP, LQ, ease(seg(t, ...T.line)), { color: COL.r, width: 0.11, alpha: first });
  pencilDot(sh, M, ease(seg(t, ...T.dotM)) * first, COL.r);
  // 같은 거리: PA = PB, QA = QB
  const e = seg(t, ...T.equal);
  for (const [X, Y, j] of [[P, A, 0], [P, B, 1], [Q, A, 2], [Q, B, 3]]) pencilLine(sh, X, Y, ease(seg(e, j * 0.2, j * 0.2 + 0.4)), { color: COL.b, width: 0.045, alpha: 0.85 * first });
  const tk = ease(seg(t, ...T.ticks)) * first;
  tick(sh, P, A, 1, tk, COL.b); tick(sh, P, B, 1, tk, COL.b); tick(sh, Q, A, 2, tk, COL.b); tick(sh, Q, B, 2, tk, COL.b);
  rightMark(sh, M, Math.PI / 2 * -1, 0, 0.55, ease(seg(t, ...T.right)) * first, COL.r);
  const tm = ease(seg(t, ...T.ticksM)) * first;
  tick(sh, A, M, 1, tm, COL.r); tick(sh, M, B, 1, tm, COL.r);
  // 반지름이 짧으면
  arcTrace(sh, t, T.aBad, A, BAD, ...ARC.aBad, COL.g, badA);
  arcTrace(sh, t, T.bBad, B, BAD, ...ARC.bBad, COL.g, badA);
  const gp = ease(seg(t, ...T.gap));
  if (gp > 0) pencilLine(sh, { x: A.x + BAD, z: A.z }, { x: B.x - BAD, z: B.z }, gp, { color: COL.r, width: 0.14, alpha: 0.6 * badA });
  sh.end();
}

function labels(t) {
  const L = S.labels, first = 1 - ease(seg(t, ...T.clear)) + ease(seg(t, T.outro[0], T.outro[0] + 1.2));
  L.beginFrame();
  const d = easeOut(seg(t, ...T.dots)), g = easeOut(seg(t, ...T.glow)) * first;
  pointLabels(L, [["A", "A", A, d, -0.5, 0.6], ["B", "B", B, d, 0.5, 0.6], ["P", "P", P, g, 0.55, -0.45], ["Q", "Q", Q, g, 0.55, 0.5], ["M", "M", M, easeOut(seg(t, ...T.dotM)) * first, 0.55, 0.6]]);
  for (const [id, X] of [["gP", P], ["gQ", Q]]) { const k = seg(t, T.glow[0], T.glow[1] + 1.4); if (k > 0 && k < 1) L.show(id, "", X, { k: Math.sin(k * Math.PI), cls: "glow" }); }
  L.show("gap", "닿지 않아요", { x: 0, y: 0.1, z: A.z - 1.2 }, { k: easeOut(seg(t, ...T.gap)) * (1 - ease(seg(t, T.rule[0], T.rule[0] + 0.6))), cls: "gap" });
  L.endFrame();
}

const overlay = makeOverlay(CUES);
function render(t) {
  const st = compassAt(t);
  compass.set({ ...st, lean: 0.14, visible: !(t > 40 && t < 46) }); // 접어 보는 동안은 컴퍼스를 치운다
  rulerAt(ruler, t, T.ruler, T.rulerOff, A, B, 1);
  if (!ruler.object.visible) rulerAt(ruler, t, T.ruler2, T.ruler2Off, LP, LQ, -1);
  penAt(pencil, t, [{ P: A, Q: B, span: T.seg }, { P: LP, Q: LQ, span: T.line }]);
  const fk = ease(seg(t, ...T.fold));
  flap.set(FOLD_O, FOLD_PHI, fk, t > T.fold[0] - 0.2 && t < T.fold[1] + 1.0);
  paintPaper(t);
  aimCamera(S.camera, shotAt(SHOTS, t));
  S.renderer.render(S.scene, S.camera);
  overlay.update(t);
  labels(t);
}
startFilm({ cues: CUES, duration: DURATION, render });
