// 3과정 G4 「넓이분할과 도형의 변환」 개념 꾸러미(DESIGN-COURSE2.md 4절과 같은 꼴). 열쇠 「단원 번호(0부터)/차시(1부터)」.
// 설명·예제는 새로 지은 것이다(교재 문항·수·문장이 아니다). 「따져 보기」는 2과정 그림 논증을 「권/논증」 꼴로 빌려 쓴다.
import { svg, text, line, poly, dot, P, INK, GREEN, SOFT, MARK, YELLOW } from "../course2-concepts/pack-kit.js?v=20261129j";

const LIGHT = "#9aa8a0";
const C3 = (type) => [[type, "concept"], [type, "type"], [type, "advanced"]];
const nm = (p, t, dx = 0, dy = 0) => text(p.x + dx, p.y + dy, t, { size: 14, weight: 700 });
const lerp = (a, b, t) => P(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);

const figShear = () => {
  const B = P(40, 160), C = P(140, 160), A = P(70, 60), A2 = P(170, 60);
  return svg(260, 190, line(P(20, 60), P(240, 60), { color: LIGHT, dash: "5 4", width: 1.4 }) + poly([A, B, C], { fill: SOFT }) + poly([A2, B, C], { fill: "rgba(232,197,88,.35)", color: MARK }) + nm(A, "A", 0, -12) + nm(A2, "A′", 0, -12) + nm(B, "B", -10, 10) + nm(C, "C", 8, 12) + text(130, 182, "밑변이 같고 높이가 같으면 넓이가 같다", { size: 12, color: GREEN }), "등적변형");
};
const figTwoSides = () => {
  const A = P(80, 25), B = P(25, 165), C = P(225, 165), D = lerp(A, C, 0.4), E = lerp(A, B, 0.5);
  return svg(250, 190, poly([A, B, C], { fill: SOFT }) + poly([A, D, E], { fill: YELLOW, color: MARK }) + nm(A, "A", 0, -12) + nm(B, "B", -10, 8) + nm(C, "C", 10, 8) + nm(D, "D", 12, -2) + nm(E, "E", -12, 0) + text(125, 186, "△ADE : △ABC = (AD × AE) : (AC × AB)", { size: 12, color: GREEN }), "각을 함께 쓰는 삼각형");
};
const figLever = () => {
  const A = P(80, 25), B = P(25, 160), C = P(225, 160), D = lerp(B, C, 0.4), E = lerp(A, C, 0.6), O = P(110, 113);
  return svg(250, 190, poly([A, B, C], { fill: SOFT }) + line(A, D, { color: GREEN }) + line(B, E, { color: GREEN }) + dot(O, 3.4, MARK) + nm(A, "A", 0, -12) + nm(B, "B", -10, 8) + nm(C, "C", 10, 8) + nm(D, "D", 0, 16) + nm(E, "E", 12, -4) + nm(O, "O", 10, 12) + text(125, 186, "꼭짓점에 무게를 달아 균형 잡기", { size: 12, color: GREEN }), "지렛대와 선분의 비");
};
const figHourglass = () => {
  const A = P(30, 40), B = P(220, 40), C = P(30, 160), D = P(220, 160), O = P(125, 100);
  return svg(250, 190, line(A, B, { width: 2.2 }) + line(C, D) + line(A, D, { color: GREEN }) + line(B, C, { color: GREEN }) + poly([A, B, O], { fill: "rgba(232,197,88,.35)", color: INK, width: 1.2 }) + poly([C, D, O], { fill: SOFT, color: INK, width: 1.2 }) + text(125, 186, "평행선 사이의 모래시계 — 닮음비 = 두 평행선의 길이의 비", { size: 11, color: GREEN }), "모래시계 닮음");
};
const figReflect = () => {
  const A = P(50, 50), B = P(210, 80), A2 = P(50, 170), X = P(95, 130);
  return svg(260, 195, line(P(15, 130), P(245, 130), { width: 1.6 }) + line(A, X, { color: MARK }) + line(X, B, { color: MARK }) + line(A2, X, { color: LIGHT, dash: "5 4" }) + line(A, A2, { color: LIGHT, dash: "2 4", width: 1.2 }) + dot(A) + dot(B) + dot(X, 3.4, MARK) + nm(A, "A", -12, -4) + nm(B, "B", 12, -4) + nm(A2, "A′", -14, 4) + nm(X, "P", 0, 16) + text(130, 190, "AP + PB = A′P + PB — 곧을 때 가장 짧다", { size: 12, color: GREEN }), "대칭이동과 가장 짧은 길");
};
const figBisector = () => {
  const B = P(30, 160), A = P(30, 40), C = P(210, 160), D = P(30, 100), E = P(80, 129);
  return svg(240, 190, poly([A, B, C], { fill: SOFT }) + line(B, D, { color: GREEN }) + line(D, E, { color: MARK, dash: "4 4" }) + nm(A, "A", -10, -6) + nm(B, "B", -10, 10) + nm(C, "C", 10, 10) + nm(D, "D", -12, 0) + nm(E, "E", 6, 14) + text(120, 186, "이등분선으로 접으면 DA = DE", { size: 12, color: GREEN }), "각의 이등분선과 접기");
};
const figMidline = () => {
  const A = P(90, 25), B = P(25, 160), C = P(225, 160), M = lerp(A, B, 0.5), N = lerp(A, C, 0.5);
  return svg(250, 190, poly([A, B, C], { fill: SOFT }) + line(M, N, { color: MARK, width: 2.6 }) + nm(A, "A", 0, -12) + nm(B, "B", -10, 8) + nm(C, "C", 10, 8) + nm(M, "M", -14, 0) + nm(N, "N", 14, 0) + text(125, 186, "MN ∥ BC, MN = BC ÷ 2", { size: 12, color: GREEN }), "중점연결정리");
};
const figHalfTurn = () => {
  const A = P(80, 30), B = P(30, 150), C = P(190, 150), M = lerp(B, C, 0.5), A2 = P(2 * M.x - A.x, 2 * M.y - A.y);
  return svg(240, 200, poly([A, B, C], { fill: SOFT }) + poly([A2, C, B], { fill: "rgba(232,197,88,.3)", color: MARK, width: 1.4 }) + line(A, A2, { color: GREEN, dash: "5 4" }) + dot(M, 3.4, MARK) + nm(A, "A", 0, -12) + nm(B, "B", -10, 0) + nm(C, "C", 10, 0) + nm(M, "M", 10, -8) + text(120, 196, "M을 중심으로 반 바퀴 — 평행사변형", { size: 12, color: GREEN }), "점대칭");
};
const figFermat = () => {
  const A = P(70, 40), B = P(25, 165), C = P(215, 165), F = P(95, 125);
  return svg(240, 195, poly([A, B, C], { fill: SOFT }) + [A, B, C].map((v) => line(F, v, { color: GREEN })).join("") + dot(F, 3.6, MARK) + nm(A, "A", 0, -12) + nm(B, "B", -10, 8) + nm(C, "C", 10, 8) + nm(F, "F", 12, -6) + text(120, 190, "세 길을 60° 돌려 한 줄로 — 세 각이 120°", { size: 12, color: GREEN }), "페르마 점");
};

export const PACKS = {
  "0/1": [{
    id: "equal-area", title: "등적변형 — 평행선을 따라 꼭짓점 옮기기",
    recall: { figure: figShear, text: "삼각형의 넓이는 밑변 × 높이 ÷ 2예요.", ask: "밑변 6cm, 높이 4cm인 삼각형의 넓이는?", options: ["12㎠", "24㎠", "10㎠"], answer: 0, why: "6 × 4 ÷ 2 = 12㎠예요.", hint: "밑변 × 높이 ÷ 2" },
    explore: [["drill", "equal-area", "등적변형 — 평행선을 따라 꼭짓점 옮기기 연습"]],
    proofs: [["g5/equal-area", "밑변과 높이가 같으면 넓이가 같다"]],
    summary: {
      figure: figShear,
      terms: [["등적변형", "넓이는 그대로 두고 모양만 바꾸기"]],
      facts: ["밑변을 그대로 두고 꼭짓점을 <b>밑변과 평행한 직선</b> 위로 옮기면 넓이가 같다", "사각형 ABCD → 삼각형: D를 지나 대각선 AC에 평행한 선을 그어 BC의 연장선과 만나는 점 E — □ABCD = △ABE", "밑변이 같은 삼각형의 넓이의 비 = 높이의 비, 높이가 같으면 밑변의 비", "넓이를 반으로 나누는 선: 한 꼭짓점을 함께 쓰면 두 변의 곱이 전체의 반"]
    },
    pitfall: "평행선은 옮기는 꼭짓점을 지나 반대쪽 대각선에 평행하게 그어요.",
    example: {
      prompt: "넓이가 60㎠인 삼각형 ABC의 BC 위에 BD : DC = 2 : 3인 점 D, AD 위에 AE : ED = 1 : 2인 점 E가 있습니다. △EBC의 넓이는?",
      figure: figShear,
      steps: [
        { ask: "△EBC와 △ABC는 밑변 BC가 같고 높이의 비 = ED : AD = 2 : □, □는?", answer: "3", unit: "", why: "AD = AE + ED = 1 + 2입니다.", hint: "1 + 2" },
        { ask: "△EBC = 60 × 2 ÷ 3 =", answer: "40", unit: "㎠", why: "높이가 2/3이라 넓이도 2/3입니다.", hint: "60 ÷ 3 × 2" }
      ]
    },
    check: C3("c3-equal-area-move")
  }],
  "0/2": [{
    id: "area-split", title: "넓이 분할 — 각을 함께 쓰는 삼각형",
    recall: { figure: figTwoSides, text: "높이가 같은 두 삼각형의 넓이의 비는 밑변의 비예요.", ask: "BD : DC = 1 : 2이면 △ABD : △ADC는?", options: ["1 : 2", "1 : 3", "2 : 1"], answer: 0, why: "높이가 같아 밑변의 비 그대로예요.", hint: "밑변의 비" },
    explore: [["drill", "area-split", "넓이 분할 — 각을 함께 쓰는 삼각형 연습"]],
    proofs: [["g5/ratio-twice", "비를 두 번 쓰면 넓이의 비"]],
    summary: {
      figure: figTwoSides,
      terms: [["중선", "꼭짓점과 마주 보는 변의 가운데 점을 잇는 선분"], ["무게중심", "세 중선이 만나는 점 — 중선을 2 : 1로 나눔"]],
      facts: ["각 A를 함께 쓰는 △ADE : △ABC = <b>(AD × AE) : (AC × AB)</b>", "세 중선은 삼각형을 넓이가 같은 <b>6조각</b>으로 나눈다", "내심과 꼭짓점을 이은 세 삼각형의 넓이의 비 = 세 변의 비", "선분이 만나는 점이 있으면 지렛대(다음 차시)로 비를 구해 넓이로 바꾼다"]
    },
    pitfall: "비를 곱할 때는 같은 꼭짓점에서 잰 비(AD : AC, AE : AB)를 써요.",
    example: {
      prompt: "넓이가 40㎠인 △ABC에서 AD : DC = 3 : 1(D는 AC 위), AE : EB = 1 : 1(E는 AB 위)입니다. △ADE의 넓이는?",
      figure: figTwoSides,
      steps: [
        { ask: "AD : AC = 3 : □, □는?", answer: "4", unit: "", why: "AC = AD + DC = 3 + 1입니다.", hint: "3 + 1" },
        { ask: "AE : AB = 1 : □, □는?", answer: "2", unit: "", why: "E는 AB의 가운데 점입니다.", hint: "1 + 1" },
        { ask: "△ADE = 40 × 3/4 × 1/2 =", answer: "15", unit: "㎠", why: "두 비를 곱합니다.", hint: "40 × 3 ÷ 8" }
      ]
    },
    check: [["c3-cevian-area", "concept"], ["c3-cevian-area", "type"], ["c3-triangle-ratio-area", "advanced"]]
  }],
  "1/1": [{
    id: "hourglass-pyramid", title: "모래시계 닮음과 피라미드 닮음",
    recall: { figure: figHourglass, text: "평행선과 한 각을 함께 쓰면 닮은 삼각형이 생겨요.", ask: "닮음비가 1 : 2이면 넓이의 비는?", options: ["1 : 4", "1 : 2", "2 : 1"], answer: 0, why: "넓이는 닮음비를 두 번 곱해요.", hint: "제곱" },
    explore: [["drill", "hourglass-pyramid", "모래시계 닮음과 피라미드 닮음 연습"]],
    proofs: [["g5/pyramid-hourglass", "피라미드 닮음과 모래시계 닮음"]],
    summary: {
      figure: figHourglass,
      terms: [["모래시계 닮음", "평행선 사이에서 두 선분이 엇갈려 생긴 마주 보는 두 삼각형"], ["피라미드 닮음", "한 꼭짓점에서 뻗은 두 변을 평행선이 자른 큰·작은 삼각형"]],
      facts: ["평행사변형·직사각형 안에서 대각선과 한 선분이 만나면 <b>모래시계</b> — 비는 두 평행한 변의 비", "닮음비 m : n → 넓이의 비 m × m : n × n", "한 대각선 위의 선분의 비를 알면 그 대각선을 밑변으로 하는 삼각형의 넓이의 비", "정사각형의 각 꼭짓점과 이웃 변의 가운데 점을 이으면 안쪽 정사각형은 1/5"]
    },
    pitfall: "모래시계의 두 삼각형에서 대응하는 변을 짝지을 때 꼭짓점 순서를 맞춰요.",
    example: {
      prompt: "평행사변형 ABCD(넓이 60㎠)에서 AD 위에 AF : FD = 1 : 2인 점 F를 잡고 BF와 대각선 AC가 만나는 점을 P라 할 때 AP : PC는?",
      figure: figHourglass,
      steps: [
        { ask: "AF = AD × 1/3이고 BC = AD라 AF : BC = 1 : □, □는?", answer: "3", unit: "", why: "△APF와 △CPB는 AF ∥ BC인 모래시계입니다.", hint: "AD = 3 × AF" },
        { ask: "AP : PC = 1 : □, □는?", answer: "3", unit: "", why: "닮음비가 그대로 선분의 비입니다.", hint: "AF : CB" }
      ]
    },
    check: [["c3-hourglass-ratio", "concept"], ["c3-parallelogram-ratio-area", "type"], ["c3-hourglass-area", "advanced"]]
  }],
  "1/2": [{
    id: "lever", title: "지렛대의 원리로 선분의 비",
    recall: { figure: figLever, text: "시소는 (무게) × (받침까지의 거리)가 양쪽에서 같을 때 균형을 이뤄요.", ask: "무게 2와 3이 균형을 이루면 받침까지의 거리의 비는?", options: ["3 : 2", "2 : 3", "1 : 1"], answer: 0, why: "무거운 쪽이 받침에 더 가까워요 — 거리는 무게의 거꾸로 비.", hint: "거꾸로" },
    explore: [["drill", "lever", "지렛대의 원리로 선분의 비 연습"]],
    proofs: [],
    summary: {
      figure: figLever,
      terms: [["지렛대의 원리", "균형점까지의 거리의 비 = 무게의 거꾸로 비"]],
      facts: ["BD : DC = m : n이면 B에 n, C에 m만큼 무게를 단다", "두 변에서 맞춘 무게를 한 꼭짓점에 모아 맞춘다(공통 꼭짓점의 무게를 같게)", "AO : OD = (B와 C의 무게의 합) : (A의 무게)", "직선이 세 변(연장선)을 지나면 (AE/EB) × (BD/DC) × (CF/FA) = 1"]
    },
    pitfall: "선분의 비와 무게의 비는 거꾸로예요 — BD : DC = 1 : 2이면 B : C = 2 : 1.",
    example: {
      prompt: "△ABC에서 BD : DC = 1 : 1(D는 BC 위), AE : EC = 2 : 1(E는 AC 위)이고 AD와 BE가 O에서 만납니다. AO : OD는?",
      figure: figLever,
      steps: [
        { ask: "D에서 균형: B : C = 1 : 1, E에서 균형: A : C = 1 : □, □는?", answer: "2", unit: "", why: "AE : EC = 2 : 1이면 A : C = 1 : 2입니다.", hint: "거꾸로" },
        { ask: "A : B : C = 1 : 2 : 2이고 D에 모인 무게 =", answer: "4", unit: "", why: "B와 C의 무게 2 + 2입니다.", hint: "2 + 2" },
        { ask: "AO : OD = 4 : □, □는?", answer: "1", unit: "", why: "D의 무게 4, A의 무게 1의 거꾸로 비입니다.", hint: "A의 무게" }
      ]
    },
    check: [["c3-lever-ratio", "concept"], ["c3-lever-ratio", "type"], ["c3-cevian-area", "advanced"]]
  }],
  "2/1": [{
    id: "reflect", title: "선대칭 — 접어 옮겨 가장 짧은 길",
    recall: { figure: figReflect, text: "선분의 수직이등분선 위의 점은 선분의 두 끝에서 거리가 같아요.", ask: "두 점 사이를 가는 가장 짧은 길은?", options: ["곧은 선분", "꺾인 선", "곡선"], answer: 0, why: "두 점을 잇는 선분이 가장 짧아요.", hint: "곧게" },
    explore: [["lab", "c3-reflect", "접어 옮겨 가장 짧은 길"]],
    proofs: [["g3/half-turn-two-flips", "두 번 뒤집으면 반 바퀴"]],
    summary: {
      figure: figReflect,
      terms: [["대칭이동", "직선을 접는 선으로 접어 옮기기 — 거리와 각이 그대로"]],
      facts: ["직선 위의 점 P를 들렀다 가는 길: 한 점을 그 직선에 대칭이동하면 <b>곧은 선분 하나</b>", "두 직선을 차례로 들르면 두 번 대칭이동", "각 안의 점 P에서 두 변을 들르는 삼각형의 둘레가 가장 짧을 때 = P를 두 변에 접어 옮긴 두 점 사이의 거리", "다리처럼 길이가 정해진 부분은 평행이동해 빼고 생각한다"]
    },
    pitfall: "대칭이동한 점은 반대쪽에 있어야 해요 — 같은 쪽 두 점을 바로 잇지 않아요.",
    example: {
      prompt: "A(1, 2), B(4, 2)가 있고 P가 x축 위를 움직일 때 AP + PB가 가장 작은 값은?",
      figure: figReflect,
      steps: [
        { ask: "A를 x축에 대칭이동한 A′(1, −□)에서 □는?", answer: "2", unit: "", why: "x축에 대칭이면 y좌표의 부호만 바뀝니다.", hint: "부호 반대" },
        { ask: "A′B의 가로 = 4 − 1 =", answer: "3", unit: "", why: "x좌표의 차입니다.", hint: "4 − 1" },
        { ask: "A′B의 세로 = 2 + 2 =", answer: "4", unit: "", why: "가장 작은 값은 가로 3, 세로 4인 직각삼각형의 빗변 5입니다.", hint: "2 − (−2)" }
      ]
    },
    check: C3("c3-reflect-path")
  }],
  "2/2": [{
    id: "bisector-fold", title: "각의 이등분선으로 접기 — 이등변삼각형과 직각삼각형",
    recall: { figure: figBisector, text: "각의 이등분선은 각을 똑같이 둘로 나누는 반직선이에요.", ask: "각의 이등분선 위의 점에서 두 변까지의 거리는?", options: ["같다", "다르다", "알 수 없다"], answer: 0, why: "이등분선으로 접으면 두 변이 겹쳐요.", hint: "접어 보기" },
    explore: [["drill", "bisector-fold", "각의 이등분선으로 접기 — 이등변삼각형과 직각삼각형 연습"]],
    proofs: [["g4/construct-angle-bisector", "각의 이등분선 작도"]],
    summary: {
      figure: figBisector,
      terms: [["각의 이등분선", "각을 똑같이 둘로 나누는 선"]],
      facts: ["각의 이등분선으로 접으면 한 변이 다른 변 위에 겹친다 — 이등분선 위의 점에서 <b>두 변까지의 거리가 같다</b>", "∠A = 90°인 삼각형에서 ∠B의 이등분선 BD: DE ⊥ BC이면 DE = DA, BE = BA", "이등변삼각형의 밑변 위의 점에서 두 빗변까지의 거리의 합은 일정(넓이로 셈)", "직각이등변삼각형의 꼭짓점을 지나는 직선과 수선: 90° 돌린 합동"]
    },
    pitfall: "접은 뒤 생긴 길이(BE = BA)를 그림에 먼저 적어 두면 식이 쉬워져요.",
    example: {
      prompt: "∠A = 90°, AB = 6, AC = 8, BC = 10인 △ABC에서 ∠B의 이등분선이 AC와 만나는 점 D에 대해 AD는?",
      figure: figBisector,
      steps: [
        { ask: "접으면 A는 BC 위의 E로: EC = 10 − 6 =", answer: "4", unit: "", why: "BE = BA = 6입니다.", hint: "10 − 6" },
        { ask: "AD = □라 하면 DC = 8 − □, (8 − □)² = □² + 4²에서 □ =", answer: "3", unit: "", why: "64 − 16□ = 16, □ = 3입니다.", hint: "64 − 16 = 16 × □" }
      ]
    },
    check: [["c3-bisector-fold", "concept"], ["c3-bisector-fold", "type"], ["c3-angle-chase", "advanced"]]
  }],
  "2/3": [{
    id: "bisector-midline", title: "각의 이등분선의 성질과 중점연결정리",
    recall: { figure: figMidline, text: "닮음비가 1 : 2인 삼각형은 대응하는 변도 1 : 2예요.", ask: "두 변의 가운데 점을 이은 선분은 남은 변의?", options: ["반", "같은 길이", "2배"], answer: 0, why: "피라미드 닮음(닮음비 1 : 2)이에요.", hint: "1 : 2" },
    explore: [["drill", "bisector-midline", "각의 이등분선의 성질과 중점연결정리 연습"]],
    proofs: [["g5/similar-area", "닮은 도형의 넓이의 비"]],
    summary: {
      figure: figMidline,
      terms: [["중점연결정리", "두 변의 가운데 점을 이은 선분은 남은 변과 평행하고 그 길이의 반"]],
      facts: ["∠A의 이등분선이 BC와 만나는 점 D: <b>BD : DC = AB : AC</b>", "△ABD : △ADC = AB : AC(D에서 두 변까지 거리가 같음)", "세 변의 가운데 점을 이으면 합동인 삼각형 4개", "B에서 ∠A의 이등분선에 내린 수선을 늘이면 AC 위에 AE = AB인 점 — 가운데 점끼리 이어 EC의 반"]
    },
    pitfall: "BD : DC는 마주 보는 변(BC)이 아니라 두 옆변(AB, AC)의 비예요.",
    example: {
      prompt: "△ABC에서 AB = 6, AC = 9, BC = 10이고 ∠A의 이등분선이 BC와 만나는 점이 D입니다. BD는?",
      figure: figMidline,
      steps: [
        { ask: "BD : DC = 6 : 9 = 2 : □, □는?", answer: "3", unit: "", why: "AB : AC를 간단히 합니다.", hint: "÷ 3" },
        { ask: "BD = 10 × 2/5 =", answer: "4", unit: "", why: "BC를 2 : 3으로 나눕니다.", hint: "10 ÷ 5 × 2" }
      ]
    },
    check: C3("c3-bisector-ratio")
  }],
  "3/1": [{
    id: "half-turn", title: "점대칭과 회전변환 — 가운데 점으로 반 바퀴",
    recall: { figure: figHalfTurn, text: "점대칭인 도형은 한 점을 중심으로 180° 돌리면 겹쳐요.", ask: "평행사변형을 두 대각선이 만나는 점으로 반 바퀴 돌리면?", options: ["자기 자신과 겹친다", "뒤집힌다", "모양이 바뀐다"], answer: 0, why: "평행사변형은 점대칭 도형이에요.", hint: "180°" },
    explore: [["drill", "half-turn", "점대칭과 회전변환 — 가운데 점으로 반 바퀴 연습"]],
    proofs: [["g1/two-flips-half-turn", "두 번 뒤집으면 반 바퀴"], ["g4/square-equilateral", "정사각형 위의 정삼각형"]],
    summary: {
      figure: figHalfTurn,
      terms: [["회전변환", "한 점을 중심으로 정한 각만큼 돌리기 — 길이와 각이 그대로"]],
      facts: ["가운데 점 M을 중심으로 반 바퀴 돌리면 <b>중선을 두 배로 늘인 평행사변형</b>이 생긴다", "무게중심 G: AG : GM = 2 : 1, 반 바퀴로 흩어진 길이를 한 삼각형에 모은다", "정사각형은 한 꼭짓점을 중심으로 90° 돌리면 이웃한 변이 겹친다 — 45°가 있으면 EF = BE + DF", "돌린 삼각형은 처음 삼각형과 합동 — 넓이·길이를 옮겨 셈"]
    },
    pitfall: "돌릴 중심과 각을 먼저 정하고, 겹치는 두 변이 같은 길이인지 확인해요.",
    example: {
      prompt: "△ABC에서 AB = 6, AC = 8이고 M은 BC의 가운데 점입니다. AM을 M 너머로 같은 길이만큼 늘인 점 A′에 대해 ABA′C는 어떤 사각형이고 A′C의 길이는?",
      figure: figHalfTurn,
      steps: [
        { ask: "M을 중심으로 반 바퀴 돌리면 B는 C로, A는 A′로 — A′C = AB =", answer: "6", unit: "", why: "돌려도 길이는 그대로입니다.", hint: "AB" },
        { ask: "두 대각선 AA′, BC가 서로를 반으로 나누므로 ABA′C는 평행사변형 — A′B = AC =", answer: "8", unit: "", why: "마주 보는 변의 길이가 같습니다.", hint: "AC" }
      ]
    },
    check: [["c3-midpoint-half-turn", "concept"], ["c3-square-45-turn", "type"], ["c3-rotate-length", "advanced"]]
  }],
  "3/2": [{
    id: "fermat", title: "60° 회전과 페르마 점",
    recall: { figure: figFermat, text: "정삼각형의 한 꼭짓점을 중심으로 60° 돌리면 한 변이 다른 변 위에 와요.", ask: "60°를 낀 두 변이 같은 삼각형은?", options: ["정삼각형", "직각삼각형", "둔각삼각형"], answer: 0, why: "이등변삼각형의 꼭지각이 60°면 세 각이 모두 60°예요.", hint: "180 − 60 = 120, ÷ 2" },
    explore: [["drill", "fermat", "60° 회전과 페르마 점 연습"]],
    proofs: [["g4/square-equilateral", "정사각형 위의 정삼각형"]],
    summary: {
      figure: figFermat,
      terms: [["페르마 점", "세 꼭짓점까지의 거리의 합이 가장 작은 점"]],
      facts: ["한 꼭짓점을 중심으로 60° 돌리면 PB = PP′(정삼각형) — 흩어진 세 길이가 <b>한 꺾은선</b>에", "꺾은선이 곧을 때 가장 짧다 — 페르마 점에서 세 변을 보는 각이 모두 120°", "정삼각형 안의 점: PA, PB, PC가 3 : 4 : 5면 ∠APB = 150°", "정사각형 안의 점은 90° 돌린다(1 : 2 : 3이면 135°)"]
    },
    pitfall: "돌린 뒤 생긴 정삼각형(또는 직각이등변삼각형)의 한 각을 더하는 것을 잊지 않아요.",
    example: {
      prompt: "정삼각형 ABC 안에 PA = 6, PB = 8, PC = 10인 점 P가 있습니다. ∠APB는?",
      figure: figFermat,
      steps: [
        { ask: "B 중심으로 60° 돌려 A → C, P → P′: PP′ =", answer: "8", unit: "", why: "△BPP′는 정삼각형이라 PP′ = BP입니다.", hint: "BP" },
        { ask: "△PP′C의 세 변 8, 6, 10 — ∠PP′C =", answer: "90", unit: "°", why: "6 × 6 + 8 × 8 = 10 × 10입니다.", hint: "피타고라스" },
        { ask: "∠APB = ∠CP′B = 60 + 90 =", answer: "150", unit: "°", why: "돌려도 각은 그대로입니다.", hint: "정삼각형의 한 각 + 직각" }
      ]
    },
    check: [["c3-fermat-rotation", "concept"], ["c3-angle-chase", "type"], ["c3-rotate-equilateral", "advanced"]]
  }]
};
