// 3과정 G1 「합동과 닮음」 개념 꾸러미(DESIGN-COURSE2.md 4절과 같은 꼴). 열쇠 「단원 번호(0부터)/차시(1부터)」.
// 설명·예제는 새로 지은 것이다(교재 문항·수·문장이 아니다). 예제 단계 답은 이 파일에 둔다.
// 「따져 보기」는 2과정에서 만든 그림 논증 가운데 같은 생각을 따지는 것을 「권/논증」 꼴로 빌려 쓴다(course2-deck.js).
import { svg, text, line, poly, circle, dot, at, P, angleMark, dirOf, tick, clock, INK, GREEN, SOFT, MARK, YELLOW } from "../course2-concepts/pack-kit.js?v=20261129j";
import { dimOut } from "../length-dim.js?v=20261124h";

const dim = (a, b, c, t, o = {}) => dimOut(a, b, c, t, { off: 12, size: 13, ...o });
const nm = (p, t, dx = 0, dy = 0) => text(p.x + dx, p.y + dy, t, { size: 14, weight: 700 });
const mark = (v, a, b, r, label, o = {}) => {   // 꼭짓점 v에서 a·b 쪽 사이(작은 쪽)
  let a1 = dirOf(v, a), a2 = dirOf(v, b); let span = a2 - a1; while (span <= 0) span += 360;
  return span > 180 ? angleMark(v, a2, a1, r, label, o) : angleMark(v, a1, a2, r, label, o);
};
const lerp = (a, b, t) => P(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
const meet = (p1, p2, p3, p4) => { const d = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x), a = p1.x * p2.y - p1.y * p2.x, b = p3.x * p4.y - p3.y * p4.x; return P((a * (p3.x - p4.x) - (p1.x - p2.x) * b) / d, (a * (p3.y - p4.y) - (p1.y - p2.y) * b) / d); };
const rot = (p, c, deg) => { const r = deg * Math.PI / 180, dx = p.x - c.x, dy = p.y - c.y; return P(c.x + dx * Math.cos(r) + dy * Math.sin(r), c.y - dx * Math.sin(r) + dy * Math.cos(r)); };   // 그림 좌표, 반시계
const C3 = (type) => [[type, "concept"], [type, "type"], [type, "advanced"]];

// ── 그림 ──
const figTwoCongruent = () => {
  const A = P(30, 150), B = P(130, 150), C = P(70, 60), s = P(160, 0), mv = (p) => P(p.x + s.x, p.y + s.y);
  return svg(330, 180, poly([A, B, C], { fill: SOFT }) + poly([mv(A), mv(B), mv(C)], { fill: YELLOW }) + tick(A, B) + tick(mv(A), mv(B)) + tick(B, C, 2) + tick(mv(B), mv(C), 2) + tick(C, A, 3) + tick(mv(C), mv(A), 3)
    + nm(A, "A", -10, 10) + nm(B, "B", 10, 10) + nm(C, "C", 0, -12) + nm(mv(A), "D", -10, 10) + nm(mv(B), "E", 10, 10) + nm(mv(C), "F", 0, -12) + text(165, 110, "≡", { size: 24, color: GREEN }), "합동인 두 삼각형");
};
const figThreeConditions = () => {
  const tri = (o, kind) => {
    const A = P(o.x + 30, o.y - 70), B = P(o.x, o.y), C = P(o.x + 80, o.y);
    let m = poly([A, B, C], { fill: "#fff" });
    if (kind === "SSS") m += tick(A, B) + tick(B, C, 2) + tick(C, A, 3);
    if (kind === "SAS") m += tick(A, B) + tick(B, C, 2) + mark(B, C, A, 16, "", { color: GREEN });
    if (kind === "ASA") m += tick(B, C, 2) + mark(B, C, A, 16, "", { color: GREEN }) + mark(C, A, B, 16, "", { color: GREEN });
    return m + text(o.x + 40, o.y + 22, kind, { size: 14, color: GREEN, weight: 800 });
  };
  return svg(330, 130, tri(P(15, 88), "SSS") + tri(P(125, 88), "SAS") + tri(P(235, 88), "ASA"), "세 가지 합동 조건");
};
const figTwoTriangles = () => {   // 끼인각이 아닌 각 — 반지름 같은 원이 반직선과 두 번 만남
  const B = P(30, 150), A = at(B, 150, 40), ray = at(B, 290, 0), r = 105;
  const d = 150 * Math.cos(40 * Math.PI / 180), h = Math.sqrt(r * r - (150 * Math.sin(40 * Math.PI / 180)) ** 2);
  const C1 = P(B.x + d - h, B.y), C2 = P(B.x + d + h, B.y);
  return svg(320, 180, line(B, ray) + line(B, A) + circle(A, r, { color: "#9aa8a0", width: 1.3, dash: "5 4" }) + line(A, C1, { color: GREEN }) + line(A, C2, { color: MARK })
    + dot(C1) + dot(C2) + mark(B, ray, A, 26, "", { color: INK }) + nm(B, "B", -10, 8) + nm(A, "A", 0, -12) + nm(C1, "C₁", 0, 16) + nm(C2, "C₂", 0, 16), "끼인각이 아닌 각으로는 삼각형이 두 개");
};
const figEquilateral = () => { const A = P(110, 30), B = P(40, 150), C = P(180, 150); return svg(220, 175, poly([A, B, C], { fill: SOFT }) + tick(A, B) + tick(B, C) + tick(C, A) + mark(B, C, A, 20, "60°", { color: INK, size: 13 }) + nm(A, "A", 0, -12) + nm(B, "B", -10, 8) + nm(C, "C", 10, 8), "정삼각형"); };
const figRotateEq = (ask = "?") => () => {
  const B = P(30, 170), C = P(150, 170), A = at(B, 120, 60), D = at(C, 95, 15), E = rot(D, C, 60);
  return svg(300, 200, poly([A, B, C], { fill: SOFT }) + poly([D, C, E], { fill: SOFT }) + poly([A, C, D], { fill: "rgba(255,241,191,.8)" }) + poly([B, C, E], { fill: "rgba(255,241,191,.5)", color: GREEN })
    + mark(A, C, D, 22, "25°", { color: INK, size: 12 }) + mark(E, B, C, 22, ask, { size: 13 }) + nm(A, "A", -4, -12) + nm(B, "B", -10, 8) + nm(C, "C", 4, 16) + nm(D, "D", 12, 4) + nm(E, "E", 0, -12), "꼭짓점 C를 함께 쓰는 두 정삼각형");
};
const figSegmentMid = () => { const A = P(30, 70), B = P(230, 70), M = P(130, 70); return svg(260, 110, line(A, B) + dot(A) + dot(B) + dot(M, 4, MARK) + tick(A, M) + tick(M, B) + nm(A, "A", 0, 18) + nm(B, "B", 0, 18) + nm(M, "M", 0, 18) + `<path d="M 60 45 Q 130 0 200 45" fill="none" stroke="${GREEN}" stroke-width="2" stroke-dasharray="5 4"/>` + text(130, 22, "반 바퀴", { size: 13, color: GREEN }), "가운데 점과 반 바퀴"); };
const figHalfTurnTrap = () => {
  const A = P(70, 40), D = P(170, 40), B = P(30, 160), C = P(240, 160), M = lerp(A, B, 0.5), D2 = P(2 * M.x - D.x, 2 * M.y - D.y);
  return svg(290, 190, poly([A, B, C, D], { fill: "#fff" }) + poly([M, C, D], { fill: YELLOW }) + poly([M, B, D2], { fill: "rgba(230,239,232,.9)", color: GREEN, dash: "5 4" }) + line(D, D2, { color: GREEN, dash: "5 4" }) + tick(A, M) + tick(M, B)
    + nm(A, "A", -8, -10) + nm(B, "B", -10, 10) + nm(C, "C", 10, 10) + nm(D, "D", 8, -10) + nm(M, "M", -14, 0), "사다리꼴의 한 다리 가운데 점");
};
const figSquare45 = () => {
  const A = P(30, 30), B = P(30, 190), C = P(190, 190), D = P(190, 30), E = P(110, 190), F = P(190, 132), F2 = P(30 - 58 * 0 - 0, 190);
  void F2;
  const Fp = rot(F, A, 90);
  return svg(240, 225, poly([A, B, C, D], { fill: "#fff" }) + poly([A, E, F], { fill: SOFT }) + poly([A, B, Fp], { fill: "rgba(255,241,191,.8)", color: GREEN, dash: "5 4" }) + line(B, Fp, { color: GREEN, dash: "5 4" })
    + mark(A, E, F, 30, "45°", { color: INK, size: 12 }) + nm(A, "A", -10, -8) + nm(B, "B", 0, 16) + nm(C, "C", 10, 10) + nm(D, "D", 10, -8) + nm(E, "E", 0, 16) + nm(F, "F", 12, 0) + nm(Fp, "F′", 0, 16), "정사각형 안의 45°와 돌려 붙인 삼각형");
};
const figCircleRadii = () => { const o = P(110, 100), A = at(o, 75, 200), B = at(o, 75, 330); return svg(220, 195, circle(o, 75, { fill: "#fff" }) + poly([o, A, B], { fill: SOFT }) + tick(o, A) + tick(o, B) + dot(o) + nm(o, "O", 0, -12) + nm(A, "A", -10, 8) + nm(B, "B", 10, 8), "반지름 둘로 만든 삼각형"); };
const figThales = (x = "24°") => () => {
  const o = P(150, 140), A = at(o, 100, 180), B = at(o, 100, 0), Pp = at(o, 100, 48);
  return svg(300, 170, `<path d="M ${A.x} ${A.y} A 100 100 0 0 1 ${B.x} ${B.y} Z" fill="#fff" stroke="${INK}" stroke-width="2.2"/>` + line(A, Pp) + line(Pp, B) + line(o, Pp, { dash: "5 4", color: GREEN })
    + mark(A, B, Pp, 34, x, { color: INK, size: 12 }) + mark(Pp, A, B, 16, "90°", { color: MARK, size: 12 }) + dot(o) + nm(o, "O", 0, 16) + nm(A, "A", -12, 4) + nm(B, "B", 12, 4) + nm(Pp, "P", 6, -12), "지름 위의 원주각");
};
const figInscribed = () => { const o = P(120, 115), A = at(o, 85, 220), B = at(o, 85, 320), Pp = at(o, 85, 95); return svg(240, 215, circle(o, 85, { fill: "#fff" }) + line(o, A, { color: GREEN }) + line(o, B, { color: GREEN }) + line(Pp, A) + line(Pp, B) + mark(o, A, B, 20, "140°", { color: GREEN, size: 12 }) + mark(Pp, A, B, 26, "?", { size: 13 }) + dot(o) + nm(A, "A", -10, 8) + nm(B, "B", 10, 8) + nm(Pp, "P", 0, -12), "중심각과 원주각"); };
const figCyclic = () => { const o = P(120, 115), pts = [215, 290, 20, 120].map((a) => at(o, 85, a)); return svg(240, 215, circle(o, 85, { fill: "#fff" }) + poly(pts, { fill: SOFT }) + mark(pts[0], pts[3], pts[1], 20, "●", { color: GREEN, size: 10 }) + mark(pts[2], pts[1], pts[3], 20, "○", { color: GREEN, size: 10 }) + ["A", "B", "C", "D"].map((t, i) => nm(at(o, 100, [215, 290, 20, 120][i]), t)).join("") + text(120, 210, "● + ○ = 180°", { size: 13, color: GREEN }), "원에 내접하는 사각형"); };
const figTwelve = () => {
  const o = P(120, 112), at12 = (k) => at(o, 85, 90 - 30 * k), [a, b, c, d] = [1, 3, 6, 10];
  const E = meet(at12(a), at12(c), at12(b), at12(d));
  return svg(240, 225, circle(o, 85, { fill: "#fff", color: "#9aa8a0" }) + Array.from({ length: 12 }, (_, k) => dot(at12(k), 3, "#7d8a83")).join("") + line(at12(a), at12(c), { color: GREEN }) + line(at12(b), at12(d), { color: GREEN })
    + mark(E, at12(a), at12(b), 14, "?", { size: 13 }) + text(120, 215, "한 칸의 원주각 = 15°", { size: 13, color: GREEN }), "12등분한 원");
};
const figClock = () => svg(200, 200, clock(P(100, 100), 82, 4, 0), "4시 정각의 시계");
const figParallelTri = () => {
  const l1 = 40, l2 = 150, B = P(30, l2), C = P(150, l2), A1 = P(70, l1), A2 = P(190, l1);
  return svg(260, 180, line(P(10, l1), P(250, l1), { color: "#9aa8a0" }) + line(P(10, l2), P(250, l2), { color: "#9aa8a0" }) + poly([A1, B, C], { fill: SOFT }) + poly([A2, B, C], { fill: "rgba(255,241,191,.7)", color: GREEN }) + nm(B, "B", -8, 16) + nm(C, "C", 8, 16), "평행선 사이의 두 삼각형");
};
const figPointPara = (vals = ["11㎠", "9㎠", "17㎠", "?"]) => () => {
  const A = P(70, 30), B = P(30, 160), C = P(230, 160), D = P(270, 30), Pp = P(140, 92), cen = (p, q) => P((p.x + q.x + Pp.x) / 3, (p.y + q.y + Pp.y) / 3);
  const lab = (p, q, t) => { const m = cen(p, q); return text(m.x, m.y, t, { size: 13, color: t === "?" ? MARK : INK, weight: t === "?" ? 800 : 600 }); };
  return svg(300, 190, poly([A, B, C, D], { fill: "#fff" }) + [A, B, C, D].map((v) => line(v, Pp, { width: 1.6 })).join("") + lab(A, D, vals[0]) + lab(A, B, vals[1]) + lab(C, D, vals[2]) + lab(B, C, vals[3])
    + nm(A, "A", -8, -10) + nm(B, "B", -10, 10) + nm(C, "C", 10, 10) + nm(D, "D", 8, -10) + nm(Pp, "P", 12, -8), "평행사변형 안의 점");
};
const figTrapSplit = () => {
  const A = P(70, 40), D = P(150, 40), B = P(30, 160), C = P(270, 160), E = P(222, 160);
  return svg(300, 200, poly([A, B, C, D], { fill: "#fff" }) + poly([A, B, E], { fill: YELLOW }) + line(A, E) + dim(A, D, P(150, 120), "6cm") + dim(B, C, P(150, 60), "14cm", { off: 26 }) + dim(E, C, P(240, 60), "?")
    + nm(A, "A", -8, -10) + nm(B, "B", -10, 10) + nm(C, "C", 10, 10) + nm(D, "D", 8, -10) + nm(E, "E", 0, -12), "사다리꼴을 나눈 선분");
};
const figTrapFour = () => { const A = P(90, 40), D = P(170, 40), B = P(30, 160), C = P(270, 160), O = meet(A, C, B, D); return svg(300, 185, poly([A, B, C, D], { fill: "#fff" }) + poly([A, O, D], { fill: YELLOW }) + poly([B, O, C], { fill: SOFT }) + line(A, C) + line(B, D) + text(O.x, O.y - 30, "a × a", { size: 12 }) + text(O.x, O.y + 40, "b × b", { size: 12 }) + text(O.x - 70, O.y + 4, "a × b", { size: 12 }) + text(O.x + 70, O.y + 4, "a × b", { size: 12 }) + nm(A, "A", -8, -10) + nm(B, "B", -10, 10) + nm(C, "C", 10, 10) + nm(D, "D", 8, -10), "두 대각선으로 나뉜 사다리꼴"); };
const figLinked = () => {
  const A = P(30, 30), B = P(30, 150), C = P(270, 150), D = P(270, 30), E = lerp(A, D, 1 / 3), F = lerp(B, C, 3 / 4);
  const marks = (p, q, n) => Array.from({ length: n - 1 }, (_, k) => { const m = lerp(p, q, (k + 1) / n); return line(P(m.x, m.y - 5), P(m.x, m.y + 5), { width: 1.2, color: "#9aa8a0" }); }).join("");
  return svg(300, 185, poly([A, B, C, D], { fill: "#fff" }) + poly([A, B, F, E], { fill: YELLOW }) + line(E, F) + marks(A, D, 12) + marks(B, C, 12) + text(95, 95, "㉮", { size: 16 }) + text(215, 95, "㉯", { size: 16 })
    + nm(A, "A", -8, -10) + nm(B, "B", -10, 10) + nm(C, "C", 10, 10) + nm(D, "D", 8, -10) + nm(E, "E", 0, -12) + nm(F, "F", 0, 16) + text(150, 175, "두 변을 12칸으로 맞추기", { size: 12, color: GREEN }), "연비로 맞춘 두 변");
};
const figPyramid = () => { const A = P(150, 25), B = P(40, 170), C = P(260, 170), D = lerp(A, B, 0.6), E = lerp(A, C, 0.6); return svg(300, 195, poly([A, B, C], { fill: "#fff" }) + poly([A, D, E], { fill: SOFT }) + line(D, E, { color: GREEN }) + dim(A, D, P(200, 100), "6cm") + dim(D, B, P(200, 100), "4cm") + dim(D, E, P(150, 40), "9cm") + dim(B, C, P(150, 40), "?") + nm(A, "A", 0, -12) + nm(B, "B", -10, 10) + nm(C, "C", 10, 10) + nm(D, "D", -12, 0) + nm(E, "E", 12, 0), "평행선과 피라미드 닮음"); };
const figHourglass = () => { const A = P(40, 30), D = P(140, 30), B = P(60, 150), C = P(260, 150), O = meet(A, C, B, D); return svg(300, 175, poly([A, B, C, D], { fill: "#fff" }) + poly([A, O, D], { fill: YELLOW }) + poly([B, O, C], { fill: SOFT }) + line(A, C) + line(B, D) + nm(A, "A", -8, -10) + nm(B, "B", -10, 10) + nm(C, "C", 10, 10) + nm(D, "D", 8, -10) + nm(O, "O", 0, 16), "모래시계 닮음"); };
const figParaDiag = () => { const A = P(80, 30), B = P(30, 160), C = P(230, 160), D = P(280, 30), E = lerp(B, C, 0.4), F = meet(A, E, B, D); return svg(300, 190, poly([A, B, C, D], { fill: "#fff" }) + line(A, E, { color: GREEN }) + line(B, D) + poly([F, B, E], { fill: YELLOW }) + poly([F, D, A], { fill: SOFT }) + nm(A, "A", -8, -10) + nm(B, "B", -10, 10) + nm(C, "C", 10, 10) + nm(D, "D", 8, -10) + nm(E, "E", 0, 16) + nm(F, "F", 0, -12), "평행사변형과 대각선"); };
const figCongruentWhy = figTwoTriangles;

export const PACKS = {
  "0/1": [{
    id: "congruence", title: "삼각형이 하나로 정해지는 조건",
    recall: { figure: figTwoCongruent, text: "모양과 크기가 같아 완전히 포개어지는 두 도형을 합동이라고 하고, 기호 ≡로 써요.", ask: "합동인 두 삼각형에서 대응하는 각의 크기는?", options: ["같다", "다를 수 있다"], answer: 0, why: "포개어지면 변도 각도 모두 겹치니까 같아요.", hint: "겹쳐 보면" },
    explore: [["lab", "c3-triangle", "삼각형이 하나로 정해질까"], ["lab", "compass", "컴퍼스로 그리기"]],
    proofs: [["g4/construct-sss", "세 변의 길이로 삼각형 작도하기"]],
    summary: {
      figure: figThreeConditions,
      terms: [["합동(≡)", "모양과 크기가 같아 완전히 포개어지는 관계"], ["끼인각", "두 변 사이에 끼어 있는 각"]],
      facts: ["세 변의 길이가 같으면 <b>SSS 합동</b>", "두 변의 길이와 그 끼인각이 같으면 <b>SAS 합동</b>", "한 변의 길이와 양 끝각이 같으면 <b>ASA 합동</b>", "끼인각이 아닌 각이나 세 각만으로는 삼각형이 하나로 정해지지 않는다"]
    },
    pitfall: "두 변과 한 각을 알아도 그 각이 두 변 사이에 끼어 있지 않으면 삼각형이 두 개 생길 수 있어요.",
    example: {
      prompt: "변 AB = 7cm, 변 AC = 5cm, ∠B = 40°인 삼각형 ABC를 그리려고 합니다. 이 삼각형은 몇 개 그릴 수 있나요?",
      figure: figCongruentWhy,
      steps: [
        { ask: "A를 중심으로 반지름 5cm인 원을 그리면 B에서 그은 반직선과 몇 점에서 만나나요?", answer: "2", unit: "점", why: "∠B가 두 변 AB, AC 사이에 끼인 각이 아니라서 원이 반직선을 두 번 지납니다.", hint: "그림의 C₁, C₂" },
        { ask: "그래서 그릴 수 있는 삼각형은 몇 개?", answer: "2", unit: "개", why: "C₁을 잡은 삼각형과 C₂를 잡은 삼각형 — 하나로 정해지지 않습니다.", hint: "만나는 점마다 하나" }
      ]
    },
    check: C3("c3-congruence-condition")
  }, {
    id: "rotate-equilateral", title: "60° 돌리면 겹치는 두 삼각형",
    recall: { figure: figEquilateral, text: "정삼각형은 세 변의 길이가 같고 세 각이 모두 60°예요.", ask: "정삼각형 ABC를 꼭짓점 B를 중심으로 몇 도 돌리면 변 BC가 변 BA 위에 포개어질까요?", options: ["60°", "90°", "120°"], answer: 0, why: "∠ABC가 60°이니 60°만큼 돌리면 BC가 BA에 겹쳐요.", hint: "한 각의 크기" },
    explore: [["drill", "rotate-equilateral", "60° 돌리면 겹치는 두 삼각형 연습"]],
    proofs: [],
    summary: {
      figure: figRotateEq("?"),
      terms: [["회전변환(돌리기)", "한 점을 중심으로 도형을 일정한 각만큼 돌리는 것 — 길이와 각은 그대로"]],
      facts: ["꼭짓점 C를 함께 쓰는 정삼각형 ABC, DCE → <b>CA = CB, CD = CE</b>", "∠ACD = ∠BCE(60°에 같은 각을 더하거나 뺀 각) → <b>△ACD ≡ △BCE(SAS)</b>", "△ACD를 C를 중심으로 60° 돌리면 △BCE — 그래서 선분 AD와 BE는 60°를 이룬다", "정사각형 둘이면 90°, 정오각형이면 108°만큼 돌린다"]
    },
    pitfall: "같은 길이의 두 변을 짝지을 때 꼭짓점 차례를 맞추지 않으면 다른 각끼리 같다고 놓게 돼요.",
    example: {
      prompt: "정삼각형 ABC와 정삼각형 DCE가 꼭짓점 C를 함께 씁니다. ∠CAD = 25°, ∠ACD = 100°일 때 ∠BEC는 몇 도인가요?",
      figure: figRotateEq("?"),
      steps: [
        { ask: "△ACD ≡ △BCE이므로 ∠BEC와 같은 각은 ∠ADC — ∠ADC = 180 − 25 − 100 =", answer: "55", unit: "°", why: "삼각형 ACD의 세 각의 합은 180°입니다.", hint: "180 − 125" },
        { ask: "그래서 ∠BEC =", answer: "55", unit: "°", why: "합동인 삼각형에서 대응하는 각은 같습니다.", hint: "∠ADC와 같다" }
      ]
    },
    check: [["c3-rotate-equilateral", "concept"], ["c3-rotate-square", "type"], ["c3-rotate-isosceles", "advanced"]]
  }],
  "0/2": [{
    id: "half-turn", title: "가운데 점 — 반 바퀴 돌리기",
    recall: { figure: figSegmentMid, text: "선분의 가운데 점은 양 끝에서 같은 거리에 있어요.", ask: "점 M을 중심으로 반 바퀴(180°) 돌리면 점 A는 어디로 가나요?", options: ["점 B", "점 M", "제자리"], answer: 0, why: "MA = MB이고 반 바퀴 돌리면 반대쪽 같은 거리로 가니 점 B예요.", hint: "반대쪽으로 같은 거리" },
    explore: [["drill", "half-turn", "가운데 점 — 반 바퀴 돌리기 연습"]],
    proofs: [["g3/half-turn-two-flips", "반 바퀴 돌리기는 왜 뒤집기 두 번과 같을까"]],
    summary: {
      figure: figHalfTurnTrap,
      terms: [["점대칭", "한 점을 중심으로 반 바퀴 돌리면 겹치는 것"]],
      facts: ["가운데 점 M을 중심으로 반 바퀴 돌리면 <b>MA → MB</b>(길이 그대로)", "돌린 선분은 처음 선분과 <b>평행</b> → 엇각이 같다", "사다리꼴의 한 다리의 가운데 점과 다른 다리의 양 끝으로 만든 삼각형 = 사다리꼴의 <b>반</b>"]
    },
    pitfall: "반 바퀴 돌린 삼각형이 실제로 다른 선분 위에 꼭 맞게(한 직선 위에) 놓이는지 확인해요.",
    example: {
      prompt: "넓이가 64㎠인 사다리꼴 ABCD(AD ∥ BC)에서 점 M이 변 AB의 가운데 점일 때, 삼각형 MCD의 넓이는 몇 ㎠인가요?",
      figure: figHalfTurnTrap,
      steps: [
        { ask: "삼각형 MAD를 M을 중심으로 반 바퀴 돌려 붙이면 사다리꼴과 넓이가 같은 큰 삼각형 — 그 넓이는?", answer: "64", unit: "㎠", why: "잘라 옮겼을 뿐이라 넓이는 그대로입니다.", hint: "사다리꼴 넓이" },
        { ask: "M은 큰 삼각형의 한 변의 가운데 점 — 삼각형 MCD = 64 ÷ 2 =", answer: "32", unit: "㎠", why: "가운데 점과 마주 보는 꼭짓점을 이은 선분은 삼각형을 넓이가 같은 둘로 나눕니다.", hint: "반으로" }
      ]
    },
    check: C3("c3-midpoint-half-turn")
  }, {
    id: "square-45", title: "정사각형 안의 45° — 돌려 붙이기",
    recall: { figure: figSquare45, text: "정사각형의 한 각은 90°예요.", ask: "90°에서 45°를 빼면?", options: ["45°", "35°", "55°"], answer: 0, why: "90 − 45 = 45°예요.", hint: "반" },
    explore: [["drill", "square-45", "정사각형 안의 45° — 돌려 붙이기 연습"]],
    proofs: [],
    summary: {
      figure: figSquare45,
      terms: [["돌려 붙이기", "삼각형 하나를 꼭짓점을 중심으로 돌려 다른 자리에 옮기는 것"]],
      facts: ["정사각형 ABCD에서 ∠EAF = 45°(E는 BC, F는 CD 위)", "△ADF를 A를 중심으로 90° 돌려 AB에 붙이면 ∠EAF′ = 45° → <b>△AEF ≡ △AEF′(SAS)</b>", "그래서 <b>EF = BE + DF</b>, ∠AEB = ∠AEF", "삼각형 ECF의 둘레 = 정사각형 두 변의 합"]
    },
    pitfall: "돌려 붙인 점 F′가 변 CB를 늘인 선 위에 오는지(∠ABF′ = 90°) 확인해야 SAS를 쓸 수 있어요.",
    example: {
      prompt: "정사각형 ABCD의 변 BC 위의 점 E, 변 CD 위의 점 F에 대해 ∠EAF = 45°입니다. BE = 8cm, DF = 3cm일 때 EF는 몇 cm인가요?",
      figure: figSquare45,
      steps: [
        { ask: "△ADF를 돌려 붙인 자리에서 BF′ = DF =", answer: "3", unit: "cm", why: "돌려도 길이는 그대로입니다.", hint: "DF" },
        { ask: "EF = EF′ = BE + BF′ =", answer: "11", unit: "cm", why: "△AEF ≡ △AEF′라 EF = EF′입니다.", hint: "8 + 3" }
      ]
    },
    check: [["c3-square-45-turn", "concept"], ["c3-square-45-turn", "type"], ["c3-rotate-length", "advanced"]]
  }],
  "1/1": [{
    id: "thales", title: "탈레스의 반원 — 원주각과 호",
    recall: { figure: figCircleRadii, text: "원의 중심에서 원 위의 점까지는 모두 반지름이라 길이가 같아요.", ask: "중심 O와 원 위의 두 점 A, B로 만든 삼각형 OAB는 어떤 삼각형인가요?", options: ["이등변삼각형", "직각삼각형", "정삼각형"], answer: 0, why: "OA와 OB가 모두 반지름이라 두 변이 같아요.", hint: "반지름 둘" },
    explore: [["drill", "thales", "탈레스의 반원 — 원주각과 호 연습"]],
    proofs: [["g5/inscribed-angle", "원주각은 왜 중심각의 반일까"], ["c3/thales-semicircle", "지름을 바라보는 원주각은 왜 90°일까"]],
    summary: {
      figure: figThales("x"),
      terms: [["원주각", "원 위의 한 점에서 두 점을 바라본 각"], ["중심각", "원의 중심에서 두 점을 바라본 각"]],
      facts: ["OP를 그으면 이등변삼각형 둘 → 지름 위의 원주각은 <b>90°</b>(탈레스의 반원)", "원주각 = 같은 호에 대한 중심각의 <b>반</b>", "호의 길이는 중심각에 <b>정비례</b>"]
    },
    pitfall: "원주각과 중심각이 같은 호를 보는지 확인해요. 반대쪽 호를 보면 360°에서 뺀 뒤 반으로 나눠요.",
    example: {
      prompt: "선분 AB가 원 O의 지름이고 점 C가 원 위에 있습니다. ∠CAB = 24°이고 호 BC가 6cm일 때 원의 둘레는 몇 cm인가요?",
      figure: figThales("24°"),
      steps: [
        { ask: "호 BC에 대한 중심각 ∠COB = 24 × 2 =", answer: "48", unit: "°", why: "원주각은 중심각의 반이라 중심각은 원주각의 2배입니다.", hint: "두 배" },
        { ask: "둘레 = 6 × 360 ÷ 48 =", answer: "45", unit: "cm", why: "호의 길이는 중심각에 정비례합니다.", hint: "360 ÷ 48 = 7.5" }
      ]
    },
    check: [["c3-inscribed-angle", "concept"], ["c3-arc-central-angle", "type"], ["c3-arc-central-angle", "advanced"]]
  }],
  "1/2": [{
    id: "cyclic", title: "원에 내접하는 다각형",
    recall: { figure: figInscribed, text: "원주각은 같은 호에 대한 중심각의 반이에요.", ask: "중심각이 140°인 호에 대한 원주각 ?는?", options: ["70°", "140°", "280°"], answer: 0, why: "140 ÷ 2 = 70°예요.", hint: "반" },
    explore: [["drill", "cyclic", "원에 내접하는 다각형 연습"]],
    proofs: [["c3/cyclic-quadrilateral", "원에 내접하는 사각형의 마주 보는 두 각은 왜 합이 180°일까"]],
    summary: {
      figure: figCyclic,
      terms: [["내접", "다각형의 모든 꼭짓점이 원 위에 있는 것"]],
      facts: ["원에 내접하는 사각형: 마주 보는 두 각의 합 = <b>180°</b>", "한 바깥각 = 마주 보는 안쪽 각", "원주를 12등분한 한 칸의 원주각 = <b>15°</b>", "두 현이 원 안에서 만나 생기는 각 = 마주 보는 두 호의 원주각의 합"]
    },
    pitfall: "12등분 점에서 호의 칸 수를 셀 때 각의 꼭짓점을 지나지 않는 쪽 호를 세요.",
    example: {
      prompt: "원주를 12등분한 점 가운데 네 점으로 내접사각형을 만들었더니, 두 대각선 사이의 작은 각과 마주 보는 두 호가 2칸, 4칸이었습니다. 그 각은 몇 도인가요?",
      figure: figTwelve,
      steps: [
        { ask: "2칸짜리 호에 대한 원주각 = 2 × 15 =", answer: "30", unit: "°", why: "한 칸의 원주각은 15°입니다.", hint: "2 × 15" },
        { ask: "4칸짜리 호에 대한 원주각 =", answer: "60", unit: "°", why: "4 × 15 = 60°입니다.", hint: "4 × 15" },
        { ask: "두 대각선이 이루는 각(삼각형의 바깥각) = 30 + 60 =", answer: "90", unit: "°", why: "삼각형의 바깥각은 이웃하지 않은 두 안쪽 각의 합입니다.", hint: "더하기" }
      ]
    },
    check: [["c3-cyclic-quad", "concept"], ["c3-circle-12-points", "type"], ["c3-arc-ratio-triangle", "advanced"]]
  }],
  "1/3": [{
    id: "clock-relative", title: "시계 두 바늘 — 1분에 5.5°씩 따라잡기",
    recall: { figure: figClock, text: "시계 한 바퀴는 360°이고 분침은 60분에 한 바퀴를 돌아요.", ask: "분침은 1분에 몇 도 움직일까요?", options: ["6°", "0.5°", "30°"], answer: 0, why: "360 ÷ 60 = 6°예요.", hint: "360 ÷ 60" },
    explore: [["drill", "clock-relative", "시계 두 바늘 — 1분에 5.5°씩 따라잡기 연습"], ["lab", "clock", "시계 바늘 각"]],
    proofs: [["g1/clock-angle", "시계 두 바늘 사이의 각은 어떻게 구할까"]],
    summary: {
      figure: figClock,
      terms: [["따라잡기", "빠른 쪽이 느린 쪽과의 거리를 줄여 가는 것 — 두 빠르기의 차만큼씩 줄어든다"]],
      facts: ["분침 1분에 6°, 시침 1분에 0.5° → 분침이 1분에 <b>5.5°</b>씩 따라잡는다", "h시 m분의 각 = |30 × h − 5.5 × m| (180보다 크면 360에서 뺀다)", "한 바퀴 따라잡기 = 360 ÷ 5.5 = <b>65 5/11분</b> — 12시간에 11번 겹친다", "h시와 h+1시 사이에 θ°가 되는 때: 5.5 × m = 30 × h ± θ"]
    },
    pitfall: "시침도 움직인다는 것을 잊고 30 × h에서 6 × m만 빼면 틀려요.",
    example: {
      prompt: "4시와 5시 사이에서 두 바늘이 처음으로 직각(90°)을 이루는 때는 4시 몇 분인가요?",
      figure: figClock,
      steps: [
        { ask: "4시 정각에 두 바늘 사이의 각 = 30 × 4 =", answer: "120", unit: "°", why: "숫자 한 칸이 30°입니다.", hint: "30 × 4" },
        { ask: "처음 직각이 되려면 분침이 따라잡아야 하는 각 = 120 − 90 =", answer: "30", unit: "°", why: "사이가 120°에서 90°로 줄어야 합니다.", hint: "빼기" },
        { ask: "걸리는 시간 30 ÷ 5.5 = 5와 11분의 □분 — □는?", answer: "5", unit: "", why: "30 ÷ 5.5 = 60 ÷ 11 = 5 5/11분입니다.", hint: "60 ÷ 11" }
      ]
    },
    check: [["c3-clock-angle-at", "concept"], ["c3-clock-time-from-angle", "type"], ["c3-clock-meet-times", "advanced"]]
  }],
  "2/1": [{
    id: "equal-area", title: "등적변형 — 넓이는 그대로, 모양만 바꾸기",
    recall: { figure: figParallelTri, text: "삼각형의 넓이는 밑변 × 높이 ÷ 2예요.", ask: "두 평행선 사이에서 밑변 BC가 같은 두 삼각형의 넓이는?", options: ["같다", "다르다"], answer: 0, why: "밑변이 같고 높이가 평행선 사이의 거리로 같으니 넓이가 같아요.", hint: "밑변과 높이" },
    explore: [["drill", "equal-area", "등적변형 — 넓이는 그대로, 모양만 바꾸기 연습"]],
    proofs: [["g5/equal-area", "꼭짓점을 평행선 따라 옮기면 왜 넓이가 그대로일까"]],
    summary: {
      figure: figPointPara(["□", "□", "□", "□"]),
      terms: [["등적변형", "넓이를 바꾸지 않고 모양만 바꾸어 옮기는 것"]],
      facts: ["평행선 사이에서 꼭짓점을 옮겨도 삼각형의 넓이는 그대로", "평행사변형 안의 점 P: 마주 보는 두 삼각형의 넓이의 합 = 전체의 <b>반</b>", "한 변 위의 점과 마주 보는 변으로 만든 삼각형 = 평행사변형의 반"]
    },
    pitfall: "마주 보는 두 삼각형끼리 더해야 반이 돼요. 이웃한 두 삼각형을 더하면 아니에요.",
    example: {
      prompt: "평행사변형 ABCD 안의 점 P와 네 꼭짓점을 이었더니 위 삼각형이 11㎠, 왼쪽이 9㎠, 오른쪽이 17㎠였습니다. 아래 삼각형의 넓이는 몇 ㎠인가요?",
      figure: figPointPara(),
      steps: [
        { ask: "왼쪽 + 오른쪽 = 9 + 17 =", answer: "26", unit: "㎠", why: "마주 보는 두 삼각형의 합은 평행사변형의 반입니다.", hint: "더하기" },
        { ask: "위 + 아래도 26 — 아래 = 26 − 11 =", answer: "15", unit: "㎠", why: "위와 아래도 마주 보는 두 삼각형이라 합이 같은 반입니다.", hint: "빼기" }
      ]
    },
    check: [["c3-parallelogram-point-area", "concept"], ["c3-parallelogram-point-area", "type"], ["c3-midpoint-rect-area", "advanced"]]
  }],
  "2/2": [{
    id: "trapezoid-ratio", title: "사다리꼴 — 높이가 같으면 밑변으로 넓이를 나눈다",
    recall: { figure: figTrapFour, text: "높이가 같은 두 삼각형의 넓이는 밑변에 비례해요.", ask: "높이가 같고 밑변이 3cm, 5cm인 두 삼각형의 넓이의 비는?", options: ["3 : 5", "5 : 3", "9 : 25"], answer: 0, why: "넓이 = 밑변 × 높이 ÷ 2에서 높이가 같으니 밑변의 비예요.", hint: "밑변의 비" },
    explore: [["drill", "trapezoid-ratio", "사다리꼴 — 높이가 같으면 밑변으로 넓이를 나눈다 연습"]],
    proofs: [["g4/trapezoid-area", "사다리꼴의 넓이는 왜 (윗변 + 아랫변) × 높이 ÷ 2일까"], ["c3/trapezoid-diagonals", "사다리꼴의 대각선이 만드는 양옆 두 삼각형은 왜 넓이가 같을까"]],
    summary: {
      figure: figTrapFour,
      terms: [["높이가 같은 도형", "두 평행선 사이에 함께 있는 도형"]],
      facts: ["대각선으로 나뉜 두 삼각형의 넓이의 비 = <b>윗변 : 아랫변</b>", "높이가 같은 사다리꼴·삼각형끼리는 (윗변 + 아랫변)의 비", "두 대각선이 나눈 네 삼각형 = a × a : a × b : a × b : b × b"]
    },
    pitfall: "삼각형 ABE와 사다리꼴 AECD를 견줄 때 사다리꼴 쪽은 (EC + AD)를 함께 세어야 해요.",
    example: {
      prompt: "윗변 AD가 6cm, 아랫변 BC가 14cm인 사다리꼴 ABCD를 아랫변 위의 점 E로 삼각형 ABE와 사다리꼴 AECD로 나누었더니 넓이의 비가 3 : 2였습니다. 선분 EC는 몇 cm인가요?",
      figure: figTrapSplit,
      steps: [
        { ask: "높이가 같으니 BE : (EC + AD) = 3 : 2 — 전체 BC + AD = 14 + 6 =", answer: "20", unit: "cm", why: "두 부분의 (윗변 + 아랫변)을 모두 더한 길이입니다.", hint: "더하기" },
        { ask: "BE = 20 × 3 ÷ 5 =", answer: "12", unit: "cm", why: "20을 3 : 2로 나눈 앞쪽입니다.", hint: "20 ÷ 5 × 3" },
        { ask: "EC = 14 − 12 =", answer: "2", unit: "cm", why: "아랫변에서 BE를 뺍니다.", hint: "빼기" }
      ]
    },
    check: [["c3-trapezoid-diagonal-area", "concept"], ["c3-trapezoid-split-length", "type"], ["c3-trapezoid-bisect", "advanced"]]
  }],
  "2/3": [{
    id: "linked-ratio", title: "연비 — 두 변의 비를 같은 칸으로 맞추기",
    recall: { figure: figLinked, text: "비는 두 수를 같은 수로 곱하거나 나누어도 같아요.", ask: "AE : ED = 1 : 2와 BF : FC = 3 : 1을 같은 길이로 맞추려면 몇 칸으로 나누면 될까요?", options: ["12칸", "6칸", "4칸"], answer: 0, why: "두 비의 합 3과 4의 최소공배수가 12라 12칸이면 둘 다 칸으로 셀 수 있어요.", hint: "3과 4" },
    explore: [["drill", "linked-ratio", "연비 — 두 변의 비를 같은 칸으로 맞추기 연습"]],
    proofs: [["g5/ratio-twice", "변의 비로 넓이를 어떻게 구할까"]],
    summary: {
      figure: figLinked,
      terms: [["연비", "여러 비를 같은 기준 길이로 맞추어 한꺼번에 쓴 비"]],
      facts: ["마주 보는 두 변의 비는 합을 <b>최소공배수</b>로 맞춘다", "선분 EF로 나눈 두 부분 = (AE + BF) : (ED + FC)", "한 각을 함께 쓰는 삼각형의 넓이는 그 각을 낀 두 변의 곱에 비례"]
    },
    pitfall: "AD와 BC는 같은 길이예요. 비만 보고 서로 다른 길이로 놓으면 틀려요.",
    example: {
      prompt: "직사각형 ABCD에서 AE : ED = 1 : 2, BF : FC = 3 : 1입니다. 선분 EF로 나눈 ㉮(ABFE)와 ㉯(EFCD)의 넓이의 비는?",
      figure: figLinked,
      steps: [
        { ask: "AD와 BC를 같은 칸으로: 3과 4의 최소공배수 =", answer: "12", unit: "칸", why: "AE : ED는 3칸, BF : FC는 4칸으로 나뉘어야 합니다.", hint: "12" },
        { ask: "AE + BF = 4 + 9 =", answer: "13", unit: "칸", why: "AE = 12 × 1/3 = 4칸, BF = 12 × 3/4 = 9칸입니다.", hint: "더하기" },
        { ask: "ED + FC = 8 + 3 =", answer: "11", unit: "칸", why: "높이가 같으니 넓이의 비는 13 : 11입니다.", hint: "더하기" }
      ]
    },
    check: [["c3-parallelogram-ratio-area", "concept"], ["c3-parallelogram-ratio-area", "type"], ["c3-triangle-ratio-area", "advanced"]]
  }],
  "3/1": [{
    id: "similar", title: "닮음 — 평행선과 한 각을 함께 쓰는 삼각형",
    recall: { figure: figPyramid, text: "모양은 같고 크기만 다른 두 도형은 한쪽을 똑같이 늘이거나 줄이면 포개어져요.", ask: "모양은 같고 크기만 다른 두 도형의 관계는?", options: ["닮음", "합동"], answer: 0, why: "크기까지 같으면 합동, 모양만 같으면 닮음(∽)이에요.", hint: "모양만 같다" },
    explore: [["drill", "similar", "닮음 — 평행선과 한 각을 함께 쓰는 삼각형 연습"]],
    proofs: [["g5/pyramid-hourglass", "평행선 하나는 왜 길이의 비를 정할까"]],
    summary: {
      figure: figPyramid,
      terms: [["닮음(∽)", "한 도형을 똑같이 늘이거나 줄여 포갤 수 있는 관계"], ["닮음비", "대응하는 변의 길이의 비"]],
      facts: ["두 각이 같으면 <b>AA 닮음</b>", "평행선 → <b>피라미드 닮음</b>(동위각) · <b>모래시계 닮음</b>(엇각)", "한 각을 함께 쓰는 닮음은 작은 삼각형을 뒤집어 겹쳐 대응변을 맞춘다", "직각삼각형의 빗변에 내린 수선: AD × AD = BD × DC"]
    },
    pitfall: "AD : DB가 아니라 AD : AB가 닮음비예요. 작은 삼각형의 변과 큰 삼각형의 변을 짝지어요.",
    example: {
      prompt: "삼각형 ABC에서 DE ∥ BC이고 AD = 6cm, DB = 4cm, DE = 9cm입니다. 선분 BC는 몇 cm인가요?",
      figure: figPyramid,
      steps: [
        { ask: "큰 삼각형의 변 AB = 6 + 4 =", answer: "10", unit: "cm", why: "닮음비는 작은 삼각형 ADE와 큰 삼각형 ABC의 대응변으로 셉니다.", hint: "더하기" },
        { ask: "AD : AB = 6 : 10 = DE : BC — BC = 9 × 10 ÷ 6 =", answer: "15", unit: "cm", why: "△ADE ∽ △ABC(피라미드 닮음)입니다.", hint: "90 ÷ 6" }
      ]
    },
    check: [["c3-similar-parallel", "concept"], ["c3-similar-common-angle", "type"], ["c3-trapezoid-parallel-segment", "advanced"]]
  }],
  "3/2": [{
    id: "hourglass-ratio", title: "늘인 선으로 모래시계 닮음 만들기",
    recall: { figure: figHourglass, text: "평행한 두 선분 사이에서 두 선분이 엇갈려 만나면 모래시계 모양이 생겨요.", ask: "AD ∥ BC인 사다리꼴에서 두 대각선이 만드는 위·아래 두 삼각형은 어떤 닮음인가요?", options: ["모래시계 닮음", "피라미드 닮음"], answer: 0, why: "엇각 둘이 같고 꼭짓점이 마주 보니 모래시계 닮음이에요.", hint: "엇갈려 만남" },
    explore: [["drill", "hourglass-ratio", "늘인 선으로 모래시계 닮음 만들기 연습"]],
    proofs: [["g2/square-fifth", "안쪽 정사각형은 왜 전체를 5로 나눈 하나일까"]],
    summary: {
      figure: figParaDiag,
      terms: [["보조선", "문제를 풀려고 새로 긋는 선 — 늘인 선, 평행선"]],
      facts: ["선분을 늘여 평행한 변과 만나게 하면 <b>모래시계 닮음</b>이 생긴다", "같은 선분 위의 두 비(BP : PD, BQ : QD)는 합을 최소공배수로 맞춰 BP : PQ : QD로", "정사각형의 꼭짓점과 다음 변의 가운데 점을 이으면 안쪽 정사각형 = 전체의 1/5"]
    },
    pitfall: "모래시계의 닮음비는 평행한 두 변의 길이의 비예요. 평행하지 않은 변으로 비를 잡으면 틀려요.",
    example: {
      prompt: "평행사변형 ABCD의 변 BC 위의 점 E가 BE : EC = 2 : 3입니다. 선분 AE와 대각선 BD의 교점을 F라 할 때 BF : FD는?",
      figure: figParaDiag,
      steps: [
        { ask: "BC = 2 + 3 = 5칸이면 AD는 몇 칸?", answer: "5", unit: "칸", why: "평행사변형의 마주 보는 변은 길이가 같습니다.", hint: "AD = BC" },
        { ask: "△FBE ∽ △FDA — BF : FD = BE : DA = 2 : □, □는?", answer: "5", unit: "", why: "BE ∥ AD라 모래시계 닮음이고 닮음비는 BE : DA입니다.", hint: "DA의 칸 수" }
      ]
    },
    check: [["c3-hourglass-ratio", "concept"], ["c3-hourglass-area", "type"], ["c3-midpoint-square-area", "advanced"]]
  }]
};
