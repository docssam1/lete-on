// 개념 영상: 각의 이등분선 작도(『원론』 1권 명제 9)
// 각 XOY = 60°. 첫 반지름 5 → A, B(OA = OB = 5, 그래서 AB = 5). 둘째 반지름 4(AB의 반 2.5보다 김) → P.
// 실패 장면은 둘째 반지름 2(반보다 짧음).
import { CUES } from "./ab-script.js";
import { createStage, createCompass, createRuler, aimCamera, shotAt, pencilLine, pencilArc, pencilDot } from "./film-engine.js?v=20261128u";
import {
  COL, angTo, dist, polar, circleMeet, toLocal, makePencil, penAt, rulerAt, compassTrack, C, arcTrace, tick, makeFlap,
  makeOverlay, pointLabels, startFilm, seg, ease, easeOut, deg
} from "./film-kit.js?v=20261128u";

const ANG = 60, R1 = 5, R2 = 4, BAD = 2;
const O = { x: -5, z: 4.2 };
const thX = 0, thY = deg(-ANG), thP = deg(-ANG / 2);
const X = polar(O, 11, thX), Y = polar(O, 11, thY);
const A = polar(O, R1, thX), B = polar(O, R1, thY);
const P = circleMeet(A, R2, B, R2).sort((p, q) => dist(O, q) - dist(O, p))[0]; // O에서 먼 교점
const PE = polar(O, 11, thP); // 그을 반직선 OP의 끝
const thAP = angTo(A, P), thBP = angTo(B, P);
const ARC = {
  o: [deg(12), deg(-ANG - 12)],
  a: [thAP - deg(16), thAP + deg(16)], b: [thBP + deg(16), thBP - deg(16)],
  aBad: [thAP - deg(60), thAP + deg(60)], bBad: [thBP + deg(60), thBP - deg(60)]
};

const T = {
  dotO: [0.6, 1.2], rayX: [0.8, 2.4], rayY: [2.4, 4.0], angle: [4.0, 4.8],
  openO: [14.2, 16.6], arcO: [16.8, 19.4], dotsAB: [19.4, 20.2],
  moveA: [22.0, 24.0], arcA: [24.2, 25.8], moveB: [26.0, 27.2], arcB: [27.4, 29.0], glow: [29.0, 30.2],
  ruler: [30.4, 31.4], line: [31.2, 33.6], rulerOff: [34.0, 35.0],
  sides: [36.8, 38.0], ticks: [38.0, 39.0], fold: [41.0, 44.4],
  halves: [47.0, 48.6],
  clear: [52.4, 53.4], openBad: [53.6, 55.0], arcABad: [55.2, 56.6], moveBad: [56.8, 57.8], arcBBad: [58.0, 59.4], gap: [59.4, 61.0],
  rule: [61.4, 69.6], trisect: [70.0, 77.8], outro: [78.2, 85.6]
};
const DURATION = 86;

const BOARD = { target: { x: 0.2, z: -0.6 }, dist: 48, pitch: 66, yaw: 0 };
const SHOTS = [
  [0, 0, { target: { x: -1, z: 1 }, dist: 30, pitch: 30, yaw: -20 }],
  [0.4, 4.2, { target: { x: -0.6, z: 0.4 }, dist: 34, pitch: 42, yaw: -10 }],
  [4.8, 1.4, BOARD],
  [39.6, 1.2, { target: { x: -0.6, z: 1.4 }, dist: 40, pitch: 34, yaw: -46 }],
  [45.4, 1.2, BOARD],
  [59.4, 1.0, { target: { x: -1.0, z: 1.6 }, dist: 36, pitch: 68, yaw: 0 }],
  [61.4, 1.0, { target: { x: 3.0, z: 0.4 }, dist: 38, pitch: 68, yaw: 0 }],
  [70.0, 1.4, BOARD],
  [78.2, 8.0, { target: { x: 0, z: 0 }, dist: 44, pitch: 50, yaw: -24 }]
].map(([t, move, shot]) => ({ t, move, shot }));

const S = createStage({ paper: { w: 15, h: 23 }, ppcm: 80 });
const compass = createCompass(9.6);
S.scene.add(compass.object);
const ruler = createRuler(13);
S.scene.add(ruler.object);
const pencil = makePencil();
S.scene.add(pencil);
// 접는 판: 반직선 OP의 OX 쪽(삼각형 OAP를 품은 부채꼴). 접으면 OX가 OY 위에, A가 B 위에
const flap = makeFlap(S.scene, [O, polar(O, 9.5, thX), polar(O, 9.5, thP / 2), polar(O, 9.5, thP)].map((p) => toLocal(O, thP, p)), { marks: [toLocal(O, thP, A)] });

const PARK = { N: { x: 4.8, z: 3.4 }, r: 2.6, theta: deg(-90), lift: 2.4 };
const compassAt = compassTrack([
  { t: 0, ...PARK },
  { t: T.openO[0], ...PARK },
  ...C.open(T.openO, O, R1, ARC.o[0]),
  ...C.swing(T.arcO, O, R1, ...ARC.o),
  ...C.move(T.moveA, O, A, R2, ARC.o[1], ARC.a[0]),
  ...C.swing(T.arcA, A, R2, ...ARC.a),
  ...C.move(T.moveB, A, B, R2, ARC.a[1], ARC.b[0]),
  ...C.swing(T.arcB, B, R2, ...ARC.b),
  { t: T.arcB[1] + 1.0, ...PARK },
  { t: T.openBad[0], ...PARK },
  ...C.open(T.openBad, A, BAD, ARC.aBad[0]),
  ...C.swing(T.arcABad, A, BAD, ...ARC.aBad),
  ...C.move(T.moveBad, A, B, BAD, ARC.aBad[1], ARC.bBad[0]),
  ...C.swing(T.arcBBad, B, BAD, ...ARC.bBad),
  { t: T.arcBBad[1] + 1.0, ...PARK },
  { t: DURATION, ...PARK }
]);

function angleArc(sh, r, a0, a1, k, color) { if (k > 0) pencilArc(sh, O, r, Math.min(a0, a1), Math.min(a0, a1) + Math.abs(a1 - a0) * k, { color, width: 0.05, alpha: 0.95 }); }
function paintPaper(t) {
  const sh = S.sheet;
  sh.begin();
  const back = ease(seg(t, T.outro[0], T.outro[0] + 1.2)), first = 1 - (ease(seg(t, ...T.clear)) - back) * 0.86, badA = 1 - back;
  pencilLine(sh, O, X, ease(seg(t, ...T.rayX)), { color: COL.ink, width: 0.08, alpha: 1 });
  pencilLine(sh, O, Y, ease(seg(t, ...T.rayY)), { color: COL.ink, width: 0.08, alpha: 1 });
  pencilDot(sh, O, ease(seg(t, ...T.dotO)));
  angleArc(sh, 1.3, thY, thX, ease(seg(t, ...T.angle)) * (1 - ease(seg(t, T.halves[0] - 0.6, T.halves[0]))), COL.ink);
  arcTrace(sh, t, T.arcO, O, R1, ...ARC.o, COL.g, first);
  const d = ease(seg(t, ...T.dotsAB)) * first;
  pencilDot(sh, A, d, COL.g); pencilDot(sh, B, d, COL.g);
  arcTrace(sh, t, T.arcA, A, R2, ...ARC.a, COL.b, first);
  arcTrace(sh, t, T.arcB, B, R2, ...ARC.b, COL.b, first);
  pencilDot(sh, P, ease(seg(t, ...T.glow)) * first);
  pencilLine(sh, O, PE, ease(seg(t, ...T.line)), { color: COL.r, width: 0.11, alpha: first });
  // 세 변: OA = OB(초록), AP = BP(파랑), OP 함께
  const sd = seg(t, ...T.sides);
  pencilLine(sh, A, P, ease(seg(sd, 0, 0.6)), { color: COL.b, width: 0.05, alpha: 0.9 * first });
  pencilLine(sh, B, P, ease(seg(sd, 0.4, 1)), { color: COL.b, width: 0.05, alpha: 0.9 * first });
  const tk = ease(seg(t, ...T.ticks)) * first;
  tick(sh, O, A, 1, tk, COL.g); tick(sh, O, B, 1, tk, COL.g); tick(sh, A, P, 2, tk, COL.b); tick(sh, B, P, 2, tk, COL.b);
  // 두 반쪽 각
  const h = ease(seg(t, ...T.halves)) * first;
  angleArc(sh, 1.3, thP, thX, h, COL.r); angleArc(sh, 1.6, thY, thP, h, COL.r);
  // 둘째 반지름이 짧으면
  arcTrace(sh, t, T.arcABad, A, BAD, ...ARC.aBad, COL.b, badA);
  arcTrace(sh, t, T.arcBBad, B, BAD, ...ARC.bBad, COL.b, badA);
  const gp = ease(seg(t, ...T.gap));
  if (gp > 0) { const u = { x: (B.x - A.x) / R1, z: (B.z - A.z) / R1 }; pencilLine(sh, { x: A.x + u.x * BAD, z: A.z + u.z * BAD }, { x: B.x - u.x * BAD, z: B.z - u.z * BAD }, gp, { color: COL.r, width: 0.14, alpha: 0.6 * badA }); }
  sh.end();
}

function labels(t) {
  const L = S.labels, first = 1 - ease(seg(t, ...T.clear)) + ease(seg(t, T.outro[0], T.outro[0] + 1.2));
  L.beginFrame();
  const o = easeOut(seg(t, ...T.dotO)), ab = easeOut(seg(t, ...T.dotsAB)) * first, g = easeOut(seg(t, ...T.glow)) * first;
  pointLabels(L, [["O", "O", O, o, -0.6, 0.4], ["X", "X", X, easeOut(seg(t, ...T.rayX)), 0.1, 0.65], ["Y", "Y", Y, easeOut(seg(t, ...T.rayY)), 0.55, -0.2],
    ["A", "A", A, ab, 0.1, 0.7], ["B", "B", B, ab, -0.65, -0.1], ["P", "P", P, g, 0.4, -0.55]]);
  const k60 = easeOut(seg(t, ...T.angle)) * (1 - ease(seg(t, T.halves[0] - 0.6, T.halves[0])));
  L.show("a60", "60°", polar(O, 2.3, thY / 2), { k: k60, cls: "pt" });
  const kh = easeOut(seg(t, ...T.halves)) * first;
  L.show("a30a", "30°", polar(O, 2.4, thP / 2), { k: kh, cls: "pt" });
  L.show("a30b", "30°", polar(O, 2.7, (thY + thP) / 2), { k: kh, cls: "pt" });
  const pk = seg(t, T.glow[0], T.glow[1] + 1.4);
  if (pk > 0 && pk < 1) L.show("gP", "", P, { k: Math.sin(pk * Math.PI), cls: "glow" });
  const mid = { x: (A.x + B.x) / 2, z: (A.z + B.z) / 2 };
  L.show("gap", "닿지 않아요", { x: mid.x + 1.6, y: 0.1, z: mid.z + 0.4 }, { k: easeOut(seg(t, ...T.gap)) * (1 - ease(seg(t, T.rule[0], T.rule[0] + 0.6))), cls: "gap" });
  L.endFrame();
}

const overlay = makeOverlay(CUES);
function render(t) {
  compass.set({ ...compassAt(t), lean: 0.14, visible: !(t > 39.6 && t < 45.6) });
  rulerAt(ruler, t, T.ruler, T.rulerOff, O, PE, -1);
  penAt(pencil, t, [{ P: O, Q: X, span: T.rayX }, { P: O, Q: Y, span: T.rayY }, { P: O, Q: PE, span: T.line }]);
  flap.set(O, thP, ease(seg(t, ...T.fold)), t > T.fold[0] - 0.2 && t < T.fold[1] + 1.0);
  paintPaper(t);
  aimCamera(S.camera, shotAt(SHOTS, t));
  S.renderer.render(S.scene, S.camera);
  overlay.update(t);
  labels(t);
}
startFilm({ cues: CUES, duration: DURATION, render });
