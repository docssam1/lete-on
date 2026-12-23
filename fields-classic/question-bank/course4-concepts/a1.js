// 4과정 A1 「일차함수와 연립방정식」 개념 꾸러미(DESIGN-COURSE2.md 4절과 같은 꼴). 열쇠 「단원 번호(0부터)/차시(1부터)」 — 차시 = 교재 활동 묶음.
// 설명·예제는 새로 지은 것이다(교재 문항·수·문장이 아니다). 대수 권은 좌표평면 그림을 곁들인다.
import { svg, text, line, poly, circle, dot, P, INK, GREEN, SOFT, MARK, YELLOW } from "../course2-concepts/pack-kit.js?v=20261129j";

const C4 = (type) => [[type, "concept"], [type, "type"], [type, "advanced"]];
const LIGHT = "#9aa8a0";
const nm = (p, t, dx = 0, dy = 0) => text(p.x + dx, p.y + dy, t, { size: 14, weight: 700 });
const axes = (ox = 40, oy = 140) => line(P(10, oy), P(235, oy), { color: LIGHT, width: 1.4 }) + line(P(ox, 175), P(ox, 10), { color: LIGHT, width: 1.4 }) + text(228, oy + 16, "x", { size: 13, color: LIGHT }) + text(ox + 6, 18, "y", { size: 13, color: LIGHT });
const figAbs = () => svg(250, 185, axes(125, 150) + line(P(45, 40), P(125, 120), { color: GREEN, width: 2.4 }) + line(P(125, 120), P(205, 40), { color: GREEN, width: 2.4 }) + dot(P(125, 120), 4, MARK) + nm(P(125, 120), "굴절점 (a, b)", 8, 16), "절댓값 그래프");
const figParabola = () => { let d = "M 40 30"; for (let x = 40; x <= 210; x += 8) { const t = (x - 125) / 60; d += ` L ${x} ${50 + 70 * t * t}`; } return svg(250, 185, axes(125, 150) + `<path d="${d}" fill="none" stroke="${GREEN}" stroke-width="2.4"/>` + dot(P(125, 50), 4, MARK) + nm(P(125, 50), "꼭짓점 (p, q)", 10, -8), "포물선과 꼭짓점"); };
const figAbsSum = () => svg(250, 120, line(P(20, 70), P(230, 70), { color: INK, width: 1.8 }) + dot(P(70, 70), 4, MARK) + dot(P(180, 70), 4, MARK) + nm(P(70, 70), "a", -4, 22) + nm(P(180, 70), "b", -4, 22) + line(P(70, 50), P(180, 50), { color: GREEN, width: 2.2 }) + text(100, 44, "최솟값 = b − a", { size: 14, weight: 700, color: GREEN }), "수직선 위의 거리");
const figLinear = () => svg(250, 185, axes(60, 150) + line(P(60, 130), P(200, 40), { color: GREEN, width: 2.4 }) + dot(P(60, 130), 3.6, MARK) + dot(P(200, 40), 3.6, MARK) + nm(P(130, 85), "기울기 = y의 증가량 ÷ x의 증가량", -44, 70), "일차함수의 그래프");
const figRange = () => svg(250, 185, axes(60, 150) + line(P(60, 120), P(210, 35), { color: GREEN, width: 2.4 }) + line(P(100, 150), P(100, 94), { color: LIGHT, dash: "4 3" }) + line(P(180, 150), P(180, 48), { color: LIGHT, dash: "4 3" }) + nm(P(100, 150), "p", -2, 16) + nm(P(180, 150), "q", -2, 16), "구간에서의 최댓값·최솟값");
const figLines = () => svg(250, 185, axes(125, 150) + line(P(40, 140), P(210, 50), { color: GREEN, width: 2.2 }) + line(P(40, 95), P(210, 5), { color: MARK, width: 2.2 }) + text(30, 170, "평행: 기울기 같고 y절편 다름", { size: 13, weight: 700 }), "두 직선의 위치 관계");
const figFixed = () => svg(250, 185, axes(125, 150) + line(P(60, 150), P(190, 40), { color: GREEN, width: 1.8 }) + line(P(50, 100), P(200, 90), { color: MARK, width: 1.8 }) + line(P(70, 40), P(180, 160), { color: INK, width: 1.6 }) + dot(P(125, 93), 4.5, MARK) + nm(P(125, 93), "정점", 8, -8), "k가 변해도 지나는 점");
const figTri = () => svg(250, 185, axes(60, 150) + poly([P(60, 150), P(200, 150), P(60, 50)], { fill: SOFT }) + nm(P(200, 150), "x절편", -10, 16) + nm(P(60, 50), "y절편", 6, -4), "축과 직선으로 둘러싸인 삼각형");
const figSystem = () => svg(250, 185, axes(125, 150) + line(P(40, 140), P(210, 60), { color: GREEN, width: 2.2 }) + line(P(40, 60), P(210, 130), { color: MARK, width: 2.2 }) + dot(P(125, 100), 4.5, INK) + nm(P(125, 100), "해 (x, y)", 8, -8), "연립방정식의 해 = 교점");
const mk = (id, title, recall, explore, proofs, summary, pitfall, example, type) => ({ id, title, recall, explore, proofs, summary, pitfall, example, check: C4(type) });

export const PACKS = {
  "0/1": [
    mk("abs-graph", "절댓값 그래프 — y = |x|를 평행이동",
      { figure: figAbs, text: "|x|는 0이 되는 곳에서 꺾이는 V자 모양이에요.", ask: "y = |x|의 그래프가 꺾이는 점은?", options: ["(0, 0)", "(1, 1)", "(0, 1)"], answer: 0, why: "x = 0일 때 y = 0이에요.", hint: "x = 0" },
      [["drill", "abs-graph", "절댓값 그래프 연습"]], [],
      { figure: figAbs, terms: [["굴절점", "그래프가 꺾이는 점"]], facts: ["<b>y = |x − a| + b</b>의 그래프는 y = |x|를 x축으로 a, y축으로 b만큼 평행이동", "굴절점 (a, b), 대칭축 x = a", "y = −|x − a| + b는 위로 볼록, 최댓값 b"] },
      "x − a에서 부호가 반대예요 — |x + 2|의 굴절점은 x = −2예요.",
      { prompt: "y = |x − 3| + 2의 굴절점을 (p, q)라 할 때 p, q는?", figure: figAbs, steps: [{ ask: "|x − 3| = 0이 되는 x, 즉 p =", answer: "3", unit: "", why: "x − 3 = 0이에요.", hint: "x − 3 = 0" }, { ask: "그때의 y = 0 + 2, 즉 q =", answer: "2", unit: "", why: "굴절점의 y는 +2예요.", hint: "0 + 2" }] }, "c4-abs-graph")
  ],
  "0/2": [
    mk("parabola-shift", "이차함수의 평행이동 — 완전제곱식으로 꼭짓점을",
      { figure: figParabola, text: "y = a(x − p)² + q는 y = ax²을 평행이동한 거예요.", ask: "y = (x − 2)² + 3의 꼭짓점은?", options: ["(2, 3)", "(−2, 3)", "(2, −3)"], answer: 0, why: "x − 2 = 0일 때 y = 3이에요.", hint: "부호 반대" },
      [["drill", "parabola-shift", "이차함수 평행이동 연습"]], [],
      { figure: figParabola, terms: [["꼭짓점", "포물선이 가장 낮거나 높은 점"]], facts: ["<b>y = a(x − p)² + q</b> — 꼭짓점 (p, q), 축 x = p", "y = ax²을 x축 방향으로 m, y축 방향으로 n 이동: y = a(x − m)² + n", "a > 0이면 최솟값 q, a < 0이면 최댓값 q"] },
      "일반형에서는 완전제곱식으로 고쳐야 꼭짓점이 보여요.",
      { prompt: "y = x² − 4x + 7의 꼭짓점을 (p, q)라 할 때 p, q는?", figure: figParabola, steps: [{ ask: "x² − 4x + 7 = (x − p)² + q에서 p =", answer: "2", unit: "", why: "일차항 계수의 반의 부호를 바꿔요.", hint: "−4 ÷ 2" }, { ask: "q = 7 − 2² =", answer: "3", unit: "", why: "(x − 2)² = x² − 4x + 4이니까 7 − 4예요.", hint: "7 − 4" }] }, "c4-parabola-shift")
  ],
  "0/3": [
    mk("abs-equation", "절댓값이 있는 방정식과 부등식 — 수직선 위의 거리",
      { figure: figAbsSum, text: "|x − a|는 수직선에서 x와 a 사이의 거리예요.", ask: "|x − 2| = 3인 x는 2에서 얼마만큼 떨어져 있을까요?", options: ["3", "2", "5"], answer: 0, why: "거리가 3이에요.", hint: "거리" },
      [["drill", "abs-equation", "절댓값 방정식 연습"]], [],
      { figure: figAbsSum, terms: [["절댓값", "수직선에서 0까지의 거리"]], facts: ["|x − a| = k → x = a ± k", "|x − a| ≤ k → a − k ≤ x ≤ a + k", "<b>|x − a| + |x − b|의 최솟값은 |a − b|</b> (두 점 사이일 때)"] },
      "k가 음수이면 해가 없어요.",
      { prompt: "|x − 1| ≤ 3을 만족하는 정수 x는 모두 몇 개일까요?", figure: figAbsSum, steps: [{ ask: "−3 ≤ x − 1 ≤ 3에서 x의 가장 큰 값 =", answer: "4", unit: "", why: "1 + 3이에요.", hint: "1 + 3" }, { ask: "x의 가장 작은 값은 −2이므로 정수의 개수 =", answer: "7", unit: "", why: "−2부터 4까지예요.", hint: "4 − (−2) + 1" }] }, "c4-abs-equation")
  ],
  "1/1": [
    mk("linear-basic", "일차함수 — 기울기는 변화량의 비",
      { figure: figLinear, text: "일차함수의 그래프는 직선이에요.", ask: "x가 1 늘 때 y가 2 늘면 기울기는?", options: ["2", "1/2", "3"], answer: 0, why: "기울기 = 2 ÷ 1이에요.", hint: "증가량의 비" },
      [["drill", "linear-basic", "일차함수의 값·기울기·절편 연습"]], [],
      { figure: figLinear, terms: [["기울기", "x가 1 늘 때 y가 변하는 양"], ["절편", "그래프가 축과 만나는 점"]], facts: ["기울기 <b>a = (y의 증가량) ÷ (x의 증가량)</b>", "두 점을 알면 기울기를 먼저 구하고 한 점을 대입해 y절편", "x절편 p, y절편 q이면 기울기는 <b>−q ÷ p</b>"] },
      "x와 y의 순서를 바꾸면 기울기가 거꾸로 돼요.",
      { prompt: "두 점 (1, 3), (3, 9)를 지나는 직선 y = ax + b의 a, b는?", figure: figLinear, steps: [{ ask: "a = (9 − 3) ÷ (3 − 1) =", answer: "3", unit: "", why: "y의 증가량 ÷ x의 증가량이에요.", hint: "6 ÷ 2" }, { ask: "(1, 3)을 넣어 3 = 3 × 1 + b, b =", answer: "0", unit: "", why: "3 − 3이에요.", hint: "3 − 3" }] }, "c4-linear-basic")
  ],
  "1/2": [
    mk("linear-eq", "일차함수의 식 — 평행과 수직",
      { figure: figLines, text: "평행한 직선은 기울기가 같아요.", ask: "수직인 두 직선의 기울기의 곱은?", options: ["−1", "1", "0"], answer: 0, why: "수직이면 곱이 −1이에요.", hint: "수직" },
      [["drill", "linear-eq", "일차함수의 식 연습"]], [],
      { figure: figLines, terms: [["수직", "두 직선이 직각으로 만나는 것"]], facts: ["평행 → <b>기울기 같다</b>", "수직 → <b>기울기의 곱 = −1</b>", "기울기와 한 점 (x₁, y₁) → b = y₁ − a x₁"] },
      "수직인 직선의 기울기는 역수에 부호를 바꾼 값이에요.",
      { prompt: "직선 y = 2x + 1에 수직이고 점 (4, 0)을 지나는 직선의 y절편은?", figure: figLines, steps: [{ ask: "수직인 직선의 기울기 = −1/2. y = −1/2 × x + b에 (4, 0)을 넣으면 0 = −2 + b이므로 b =", answer: "2", unit: "", why: "−1/2 × 4 = −2예요.", hint: "0 + 2" }, { ask: "이 직선의 x절편 =", answer: "4", unit: "", why: "(4, 0)을 지나요.", hint: "점의 x" }] }, "c4-linear-eq")
  ],
  "1/3": [
    mk("linear-range", "일차함수의 최댓값·최솟값 — 구간의 양 끝",
      { figure: figRange, text: "일차함수는 한 방향으로만 변해요.", ask: "a > 0인 일차함수가 구간 p ≤ x ≤ q에서 가장 큰 값을 갖는 곳은?", options: ["x = q", "x = p", "가운데"], answer: 0, why: "증가하므로 오른쪽 끝이에요.", hint: "증가" },
      [["drill", "linear-range", "일차함수의 최댓값과 최솟값 연습"]], [],
      { figure: figRange, terms: [["정의역", "x의 값의 범위"]], facts: ["구간의 <b>양 끝의 함숫값</b>을 구해 크고 작음을 비교한다", "a > 0: x = p에서 최소, x = q에서 최대", "a < 0: x = p에서 최대, x = q에서 최소"] },
      "a의 부호에 따라 최대·최소가 바뀌어요.",
      { prompt: "1 ≤ x ≤ 4에서 y = −2x + 3의 최댓값은?", figure: figRange, steps: [{ ask: "x = 1일 때 y = −2 + 3 =", answer: "1", unit: "", why: "a < 0이라 x가 작을 때 커요.", hint: "−2 + 3" }, { ask: "x = 4일 때 y = −8 + 3 =", answer: "-5", unit: "", why: "더 작은 값이에요. 최댓값은 1이에요.", hint: "−8 + 3" }] }, "c4-linear-range")
  ],
  "2/1": [
    mk("line-position", "두 직선의 위치 관계 — 기울기와 절편으로",
      { figure: figLines, text: "두 직선은 평행, 일치, 한 점에서 만남 중 하나예요.", ask: "기울기가 같고 y절편이 다른 두 직선은?", options: ["평행", "일치", "수직"], answer: 0, why: "만나지 않아요.", hint: "만나지 않는다" },
      [["drill", "line-position", "두 직선의 위치 관계 연습"]], [],
      { figure: figLines, terms: [["교점", "두 직선이 만나는 점"]], facts: ["평행 — 기울기 같고 y절편 다름 (해 없음)", "일치 — 기울기와 y절편 모두 같음 (해 무수히 많음)", "수직 — 기울기의 곱 −1", "교점 — 두 식을 연립해 푼다"] },
      "평행과 일치는 y절편으로 구별해요.",
      { prompt: "y = (k + 1)x + 3과 y = 4x − 2가 평행할 때 k는?", figure: figLines, steps: [{ ask: "기울기가 같아야 하므로 k + 1 = 4에서 k =", answer: "3", unit: "", why: "기울기를 같게 놓아요.", hint: "4 − 1" }, { ask: "y절편 3과 −2는 달라요. 두 y절편의 차 =", answer: "5", unit: "", why: "3 − (−2)예요.", hint: "3 + 2" }] }, "c4-line-position")
  ],
  "2/2": [
    mk("fixed-point", "정점 — k가 변해도 지나는 점",
      { figure: figFixed, text: "k의 값이 달라져도 항상 지나는 점이 있어요.", ask: "k에 대한 항등식이 되려면 k의 계수는?", options: ["0이어야 한다", "1이어야 한다", "상관없다"], answer: 0, why: "k의 값에 관계없이 성립해야 해요.", hint: "항등식" },
      [["drill", "fixed-point", "정점 연습"]], [],
      { figure: figFixed, terms: [["정점", "k의 값에 관계없이 항상 지나는 점"]], facts: ["(A) + k(B) = 0 꼴로 정리한다", "<b>A = 0, B = 0을 연립</b>해 푼다", "연립한 해가 정점 (x, y)"] },
      "k가 들어 있는 항끼리 묶어 정리해요.",
      { prompt: "(x + y − 3) + k(x − y − 1) = 0이 항상 지나는 점의 x, y는?", figure: figFixed, steps: [{ ask: "x + y = 3, x − y = 1을 더하면 2x = 4이므로 x =", answer: "2", unit: "", why: "두 식을 더해요.", hint: "4 ÷ 2" }, { ask: "y = 3 − 2 =", answer: "1", unit: "", why: "x + y = 3에 넣어요.", hint: "3 − 2" }] }, "c4-fixed-point")
  ],
  "2/3": [
    mk("line-area", "도형의 넓이와 내분점 — 좌표로 구해요",
      { figure: figTri, text: "축과 직선으로 둘러싸인 삼각형은 절편이 밑변과 높이예요.", ask: "x절편 4, y절편 3인 직선과 축으로 둘러싸인 삼각형의 넓이는?", options: ["6", "12", "7"], answer: 0, why: "4 × 3 ÷ 2 = 6이에요.", hint: "밑변 × 높이 ÷ 2" },
      [["drill", "line-area", "도형의 넓이와 내분점 연습"]], [],
      { figure: figTri, terms: [["내분점", "선분 위에서 정한 비로 나누는 점"]], facts: ["x절편·y절편이 있는 삼각형 넓이 = (1/2) × |x절편| × |y절편|", "<b>내분점 ((mx₂ + nx₁) ÷ (m + n), (my₂ + ny₁) ÷ (m + n))</b>", "꼭짓점을 지나 넓이를 이등분하는 직선은 마주 보는 변의 <b>중점</b>을 지난다"] },
      "내분점에서 m과 n의 자리를 바꾸지 않아요 — 가까운 쪽 비가 작아요.",
      { prompt: "A(1, 2), B(7, 8)을 잇는 선분 AB를 1 : 2로 내분하는 점 P의 x좌표는?", figure: figTri, steps: [{ ask: "(1 × 7 + 2 × 1) ÷ 3의 분자 =", answer: "9", unit: "", why: "mx₂ + nx₁이에요.", hint: "7 + 2" }, { ask: "x = 9 ÷ 3 =", answer: "3", unit: "", why: "m + n = 3으로 나눠요.", hint: "9 ÷ 3" }] }, "c4-line-area")
  ],
  "3/1": [
    mk("system-position", "연립방정식의 해와 직선 — 평행이면 해가 없다",
      { figure: figSystem, text: "연립방정식의 해는 두 직선의 교점이에요.", ask: "두 직선이 평행하면 연립방정식의 해는?", options: ["없다", "하나", "무수히 많다"], answer: 0, why: "만나지 않아요.", hint: "만나지 않음" },
      [["drill", "system-position", "연립방정식의 해와 직선 연습"]], [],
      { figure: figSystem, terms: [["해가 없다", "두 직선이 평행"], ["해가 무수히 많다", "두 직선이 일치"]], facts: ["ax + by = c, a'x + b'y = c'에서 <b>a/a' = b/b' ≠ c/c'</b>이면 해 없음", "<b>a/a' = b/b' = c/c'</b>이면 해가 무수히 많음", "a/a' ≠ b/b'이면 해가 하나"] },
      "세 비 모두 같으면 일치이고, 앞의 두 비만 같으면 평행이에요.",
      { prompt: "x + 2y = 3, kx + 4y = t의 해가 무수히 많을 때 k는?", figure: figSystem, steps: [{ ask: "첫째 식에 2를 곱하면 2x + 4y = 6이므로 k =", answer: "2", unit: "", why: "같은 직선이 되려면 x의 계수도 2예요.", hint: "×2" }, { ask: "t =", answer: "6", unit: "", why: "3의 2배예요.", hint: "3 × 2" }] }, "c4-system-position")
  ],
  "3/2": [
    mk("system-solve", "연립방정식의 풀이 — 가감법, 대입법, 치환",
      { figure: figSystem, text: "미지수를 하나씩 없애면 풀 수 있어요.", ask: "x + y = 5, x − y = 1을 더하면?", options: ["2x = 6", "2y = 4", "x = 5"], answer: 0, why: "y가 사라져요.", hint: "y 소거" },
      [["drill", "system-solve", "연립방정식의 풀이 연습"]], [],
      { figure: figSystem, terms: [["소거", "미지수를 하나 없애는 것"], ["치환", "복잡한 식을 다른 문자로 바꾸는 것"]], facts: ["가감법 — 같은 계수가 되게 곱한 뒤 더하거나 뺀다", "대입법 — 한 식을 풀어 다른 식에 넣는다", "분모에 문자가 있으면 <b>1/x = A, 1/y = B</b>로 치환", "x : y = m : n이면 x = mt, y = nt"] },
      "구한 값을 원래 식에 넣어 확인해요.",
      { prompt: "x + y = 5, x − y = 1의 해 x, y는?", figure: figSystem, steps: [{ ask: "두 식을 더하면 2x = 6이므로 x =", answer: "3", unit: "", why: "y가 소거돼요.", hint: "6 ÷ 2" }, { ask: "y = 5 − 3 =", answer: "2", unit: "", why: "x + y = 5에 넣어요.", hint: "5 − 3" }] }, "c4-system-solve")
  ],
  "3/3": [
    mk("three-var", "삼원일차연립방정식 — 문자를 하나씩 줄여요",
      { figure: figSystem, text: "미지수가 셋이면 식도 셋이 필요해요.", ask: "미지수 x, y, z를 구하려면 식은 몇 개 필요할까요?", options: ["3개", "2개", "1개"], answer: 0, why: "미지수 개수만큼 필요해요.", hint: "미지수만큼" },
      [["drill", "three-var", "삼원일차연립방정식 연습"]], [],
      { figure: figSystem, terms: [["삼원일차연립방정식", "미지수가 3개인 일차방정식 3개의 연립"]], facts: ["두 식씩 짝지어 <b>같은 문자를 소거</b>해 이원일차연립방정식 두 개로 만든다", "한 문자를 구하면 차례로 되짚어 나머지를 구한다", "이차함수의 세 점 조건도 삼원일차연립방정식이 된다"] },
      "소거할 문자를 하나로 정해 두 번 모두 같은 문자를 없애요.",
      { prompt: "x + y + z = 6, x + y = 3, y + z = 5의 z는?", figure: figSystem, steps: [{ ask: "첫째 식 − 둘째 식 = z =", answer: "3", unit: "", why: "x + y를 한 번에 없애요.", hint: "6 − 3" }, { ask: "y + z = 5에서 y =", answer: "2", unit: "", why: "z = 3을 넣어요.", hint: "5 − 3" }] }, "c4-three-var"),
    mk("parabola-coef", "이차함수의 식 구하기 — 조건에 맞는 꼴을 골라요",
      { figure: figParabola, text: "조건이 세 개 있으면 계수 a, b, c를 정할 수 있어요.", ask: "꼭짓점 (p, q)를 알 때 쓰는 식은?", options: ["y = a(x − p)² + q", "y = ax² + bx + c", "y = a(x − p)(x − q)"], answer: 0, why: "꼭짓점 꼴이 가장 편해요.", hint: "꼭짓점" },
      [["drill", "parabola-coef", "이차함수의 식 구하기 연습"]], [],
      { figure: figParabola, terms: [["계수", "문자 앞의 수"]], facts: ["세 점 — <b>y = ax² + bx + c</b>에 넣어 삼원일차연립방정식", "x축과 두 점 p, q에서 만남 — <b>y = a(x − p)(x − q)</b>", "꼭짓점 (p, q) — <b>y = a(x − p)² + q</b>"] },
      "x축과 만나는 점은 y좌표가 0이에요.",
      { prompt: "x축과 (1, 0), (3, 0)에서 만나고 점 (0, 6)을 지나는 y = ax² + bx + c의 a는?", figure: figParabola, steps: [{ ask: "y = a(x − 1)(x − 3)에 (0, 6)을 넣으면 6 = a × 3이므로 a =", answer: "2", unit: "", why: "(−1)(−3) = 3이에요.", hint: "6 ÷ 3" }, { ask: "전개하면 b = −a(1 + 3) =", answer: "-8", unit: "", why: "근의 합에 −a를 곱해요.", hint: "−2 × 4" }] }, "c4-parabola-coef")
  ]
};
