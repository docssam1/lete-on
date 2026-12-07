// 4과정 A4 「이차방정식과 이차함수」 개념 꾸러미(DESIGN-COURSE2.md 4절과 같은 꼴). 열쇠 「단원 번호(0부터)/차시(1부터)」.
// 설명·예제는 새로 지은 것이다(교재 문항·수·문장이 아니다).
import { svg, text, line, poly, circle, dot, P, INK, GREEN, SOFT, MARK } from "../course2-concepts/pack-kit.js?v=20261129j";

const C4 = (type) => [[type, "concept"], [type, "type"], [type, "advanced"]];
const LIGHT = "#9aa8a0";
const nm = (p, t, dx = 0, dy = 0) => text(p.x + dx, p.y + dy, t, { size: 14, weight: 700 });
const note = (t, y = 100) => text(14, y, t, { size: 13, weight: 700, color: GREEN });
const axes = (ox = 125, oy = 150) => line(P(10, oy), P(235, oy), { color: LIGHT, width: 1.4 }) + line(P(ox, 175), P(ox, 10), { color: LIGHT, width: 1.4 });
const parab = (open = 1, y0 = 60, k = 55, x0 = 125) => { let d = `M 30 ${y0 + open * k * 2.4}`; for (let x = 30; x <= 220; x += 8) { const t = (x - x0) / 60; d += ` L ${x} ${y0 + open * k * t * t}`; } return `<path d="${d}" fill="none" stroke="${GREEN}" stroke-width="2.4"/>`; };
const figSolve = () => svg(250, 170, axes(125, 100) + parab(1, 40, 55) .replace("M 30 172", "M 30 172") + dot(P(80, 100), 4.5, MARK) + dot(P(170, 100), 4.5, MARK) + note("해 = x축과 만나는 점", 164), "이차방정식의 해");
const figDisc = () => svg(250, 170, axes(125, 120) + parab(1, 50, 55) + line(P(30, 105), P(220, 105), { color: MARK, dash: "5 3" }) + note("D > 0 · D = 0 · D < 0", 164), "판별식");
const figVieta = () => svg(250, 100, note("ax² + bx + c = 0의 두 근 α, β", 30) + note("α + β = −b/a , αβ = c/a", 60) + note("α² + β² = (α + β)² − 2αβ", 88), "근과 계수의 관계");
const figMake = () => svg(250, 100, note("두 근이 p, q인 방정식", 36) + note("x² − (p + q)x + pq = 0", 70), "근으로 방정식 만들기");
const figWrong = () => svg(250, 100, note("b를 잘못 봄 → c는 맞음", 36) + note("c를 잘못 봄 → b는 맞음", 70), "잘못 본 계수");
const figReal = () => svg(250, 100, note("(x − a)² + (y − b)² = 0", 36) + note("→ x = a , y = b", 70), "실수 조건");
const figLines = () => svg(250, 160, line(P(30, 140), P(210, 40), { color: GREEN, width: 2.4 }) + line(P(40, 40), P(215, 140), { color: MARK, width: 2.4 }) + dot(P(125, 90), 4.5, INK) + note("두 직선 = 두 일차식의 곱", 154), "두 직선");
const figVertex = () => svg(250, 185, axes(125, 160) + parab(1, 50, 55) + dot(P(125, 50), 4, MARK) + nm(P(125, 50), "꼭짓점", 10, -8) + line(P(125, 160), P(125, 20), { color: LIGHT, dash: "4 3" }), "이차함수의 그래프");
const figFlip = () => svg(250, 185, axes(125, 90) + parab(1, 30, 45) + `<g opacity=".55">${parab(-1, 150, 45)}</g>` + note("x축 대칭: y → −y", 178), "대칭이동");
const figRange = () => svg(250, 185, axes(125, 160) + parab(1, 50, 55) + line(P(80, 160), P(80, 20), { color: MARK, dash: "4 3" }) + line(P(190, 160), P(190, 20), { color: MARK, dash: "4 3" }) + note("구간의 양 끝과 꼭짓점 비교", 178), "구간에서의 최대·최소");
const figSq = () => svg(250, 100, note("A(x − u)² + B(y − v)² + k", 36) + note("→ 최솟값 k (x = u, y = v)", 70), "완전제곱식");
const figDiscExt = () => svg(250, 100, note("y를 상수로 놓고 x의 이차방정식으로", 36) + note("D ≥ 0 → y의 범위", 70), "판별식으로 범위");
const figAm = () => svg(250, 100, note("a, b > 0 : a + b ≥ 2√(ab)", 36) + note("등호는 a = b", 70), "산술·기하평균");

const mk = (id, title, recall, explore, proofs, summary, pitfall, example, type) => ({ id, title, recall, explore, proofs, summary, pitfall, example, check: C4(type) });
const step = (ask, answer, why, hint) => ({ ask, answer, unit: "", why, hint });
const dr = (id, label) => [["drill", id, label]];

export const PACKS = {
  "0/1": [
    mk("quad-solve", "이차방정식 풀기 — 인수분해와 근의 공식",
      { figure: figSolve, text: "(x − p)(x − q) = 0이면 x = p 또는 x = q예요.", ask: "(x − 2)(x − 5) = 0의 해는?", options: ["2, 5", "−2, −5", "7, 10"], answer: 0, why: "각 인수를 0으로 놓아요.", hint: "인수 = 0" },
      dr("quad-solve", "이차방정식 연습"), [],
      { figure: figSolve, terms: [["근", "방정식을 참으로 만드는 값"]], facts: ["인수분해: 곱이 0이면 한 인수가 0", "<b>근의 공식: x = (−b ± √(b² − 4ac)) ÷ 2a</b>", "일차항 계수가 짝수면 b = 2b′으로 간단히"] },
      "근의 공식에서 부호와 ÷ 2a를 빠뜨리기 쉬워요.",
      { prompt: "x² − 7x + 12 = 0의 큰 근은?", figure: figSolve, steps: [step("합 7, 곱 12인 두 수 중 큰 수 =", "4", "3과 4예요.", "3 + 4")] }, "c4-a4-quad-solve")
  ],
  "0/2": [
    mk("disc-condition", "판별식으로 문자의 값 찾기",
      { figure: figDisc, text: "D = b² − 4ac의 부호가 근의 종류를 정해요.", ask: "x² − 4x + 4 = 0의 판별식 D는?", options: ["0", "4", "−4"], answer: 0, why: "16 − 16이에요.", hint: "b² − 4ac" },
      dr("disc-condition", "판별식 문자 조건 연습"), [],
      { figure: figDisc, terms: [["판별식", "D = b² − 4ac"]], facts: ["<b>D > 0</b> 서로 다른 두 실근, <b>D = 0</b> 중근, <b>D < 0</b> 실근 없음", "문자가 있으면 D에 관한 방정식·부등식을 풀어요", "x의 계수가 2k꼴이면 D/4 = k² − ac"] },
      "서로 다른 두 실근은 D > 0이에요 — 등호를 넣지 않아요.",
      { prompt: "x² − 2kx + 3k + 4 = 0이 중근을 갖도록 하는 모든 k의 합은?", figure: figDisc, steps: [step("D/4 = k² − 3k − 4 = 0에서 두 근의 합 =", "3", "k² − 3k − 4 = (k − 4)(k + 1)이므로 4 + (−1)이에요.", "4 + (−1)")] }, "c4-disc-condition")
  ],
  "1/1": [
    mk("vieta-basic", "근과 계수의 관계 — 합과 곱으로 값 구하기",
      { figure: figVieta, text: "두 근을 구하지 않아도 합과 곱을 계수에서 바로 읽어요.", ask: "x² − 5x + 6 = 0의 두 근의 합은?", options: ["5", "−5", "6"], answer: 0, why: "−b/a = 5예요.", hint: "−b/a" },
      dr("vieta-basic", "근과 계수 연습"), [],
      { figure: figVieta, terms: [["근과 계수의 관계", "근의 합·곱을 계수로 쓰는 공식"]], facts: ["<b>α + β = −b/a, αβ = c/a</b>", "<b>α² + β² = (α + β)² − 2αβ</b>", "<b>(α − β)² = (α + β)² − 4αβ</b>"] },
      "b 앞의 부호를 반대로 해요.",
      { prompt: "x² − 4x + 1 = 0의 두 근을 α, β라 할 때 α² + β²는?", figure: figVieta, steps: [step("α + β =", "4", "−b/a예요.", "−(−4)"), step("α² + β² = 4² − 2 × 1 =", "14", "합의 제곱에서 2αβ를 빼요.", "16 − 2")] }, "c4-vieta-basic"),
    mk("vieta-make", "주어진 근으로 이차방정식 만들기",
      { figure: figMake, text: "새 두 근의 합과 곱을 구해 x² − (합)x + (곱) = 0에 넣어요.", ask: "두 근이 2, 3인 x²의 계수가 1인 방정식은?", options: ["x² − 5x + 6 = 0", "x² + 5x + 6 = 0", "x² − 6x + 5 = 0"], answer: 0, why: "합 5, 곱 6이에요.", hint: "합, 곱" },
      dr("vieta-make", "방정식 만들기 연습"), [],
      { figure: figMake, terms: [["새 두 근", "원래 두 근을 변형한 값"]], facts: ["두 근이 p, q이면 <b>x² − (p + q)x + pq = 0</b>", "α + k, β + k의 합 = (α + β) + 2k, 곱 = αβ + k(α + β) + k²", "2α, 2β의 합 = 2(α + β), 곱 = 4αβ"] },
      "합의 부호를 바꾸는 걸 잊기 쉬워요.",
      { prompt: "x² − 3x + 1 = 0의 두 근 α, β에 대해 α + 1, β + 1을 두 근으로 하는 이차방정식의 상수항은?", figure: figMake, steps: [step("αβ = 1, α + β = 3이므로 (α + 1)(β + 1) = 1 + 3 + 1 =", "5", "전개하면 αβ + (α + β) + 1이에요.", "1 + 3 + 1")] }, "c4-vieta-make")
  ],
  "1/2": [
    mk("vieta-wrong", "잘못 보고 푼 이차방정식",
      { figure: figWrong, text: "b를 잘못 봐도 c는 맞고, c를 잘못 봐도 b는 맞아요.", ask: "b를 잘못 보고 푼 두 근의 곱은 무엇과 같을까요?", options: ["바른 c", "바른 b", "바른 a"], answer: 0, why: "곱이 c예요.", hint: "곱 = c" },
      dr("vieta-wrong", "잘못 본 계수 연습"), [],
      { figure: figWrong, terms: [["잘못 본 계수", "문제에서 틀리게 읽은 계수"]], facts: ["b를 잘못 봄 → 두 근의 곱으로 c를 얻어요", "c를 잘못 봄 → 두 근의 합으로 b를 얻어요", "바른 b, c로 방정식을 다시 풀어요"] },
      "두 근 가운데 어느 쪽 합·곱을 쓰는지 헷갈리지 않게 표로 정리해요.",
      { prompt: "x² + bx + c = 0에서 갑은 b를 잘못 보아 두 근 1, 12를, 을은 c를 잘못 보아 두 근 −2, 7을 얻었다. 바른 방정식의 c는?", figure: figWrong, steps: [step("c는 갑의 두 근의 곱이므로 c =", "12", "b를 잘못 봐도 c는 맞아요.", "1 × 12")] }, "c4-vieta-wrong")
  ],
  "1/3": [
    mk("real-cond", "실수 조건 — 제곱의 합이 0",
      { figure: figReal, text: "실수의 제곱은 0 이상이라, 합이 0이면 각각 0이에요.", ask: "(x − 1)² + (y + 2)² = 0이면 x, y는?", options: ["x = 1, y = −2", "x = −1, y = 2", "x = 1, y = 2"], answer: 0, why: "두 제곱이 모두 0이에요.", hint: "각각 0" },
      dr("real-cond", "실수 조건 연습"), [],
      { figure: figReal, terms: [["실수 조건", "x, y가 실수이므로 쓸 수 있는 부등식"]], facts: ["<b>A² + B² = 0 (A, B 실수) ⟹ A = B = 0</b>", "완전제곱식 두 개로 묶어요", "x, y가 실수인 해가 존재하는 조건은 우변이 0 이상"] },
      "복소수까지 허용되면 성립하지 않아요 — 실수 조건을 꼭 확인해요.",
      { prompt: "x² + y² − 2x + 4y + 5 = 0을 만족하는 실수 x, y에서 x + y는?", figure: figReal, steps: [step("(x − 1)² + (y + 2)² = 0이므로 x =", "1", "첫 제곱이 0이에요.", "x − 1 = 0"), step("y = −2이므로 x + y =", "-1", "1 + (−2)예요.", "1 − 2")] }, "c4-real-cond"),
    mk("two-lines", "이차식이 두 직선을 나타낼 조건",
      { figure: figLines, text: "x, y에 관한 이차식이 (일차식)(일차식)으로 인수분해되면 두 직선이에요.", ask: "(x + y)(x − y) = 0이 나타내는 도형은?", options: ["두 직선", "원", "한 점"], answer: 0, why: "x + y = 0 또는 x − y = 0이에요.", hint: "곱 = 0" },
      dr("two-lines", "두 직선 연습"), [],
      { figure: figLines, terms: [["두 직선", "두 일차식의 곱 = 0"]], facts: ["x에 관한 이차식으로 보고 <b>D가 y의 완전제곱식</b>이어야 해요", "또는 직접 (x + m₁y + n₁)(x + m₂y + n₂)로 놓고 계수를 비교해요", "상수항 k = n₁ × n₂"] },
      "상수항뿐 아니라 xy, y², x, y 계수가 모두 맞는지 확인해요.",
      { prompt: "x² + 3xy + 2y² + 3x + 3y + k = (x + y + a)(x + 2y + b)이면 k는? (a = 1, b = 2)", figure: figLines, steps: [step("k = a × b =", "2", "상수항끼리 곱해요.", "1 × 2")] }, "c4-two-lines")
  ],
  "2/1": [
    mk("parabola-features", "포물선의 절편과 꼭짓점",
      { figure: figVertex, text: "y = a(x − p)(x − q)이면 x절편은 p, q이고 축은 그 한가운데예요.", ask: "y = (x − 1)(x − 5)의 축의 방정식은?", options: ["x = 3", "x = 1", "x = 5"], answer: 0, why: "1과 5의 가운데예요.", hint: "가운데" },
      dr("parabola-features", "포물선 구조 연습"), [],
      { figure: figVertex, terms: [["절편", "그래프가 축과 만나는 점"]], facts: ["x절편 = y = 0의 해, y절편 = x = 0일 때 y", "축 x = −b/2a, 꼭짓점은 축 위의 점", "x절편 사이 거리 = |p − q|"] },
      "y절편은 상수항이고 x절편은 두 개일 수 있어요.",
      { prompt: "y = x² − 6x + 5의 x절편 사이의 거리는?", figure: figVertex, steps: [step("x² − 6x + 5 = (x − 1)(x − 5)이므로 x절편은 1, 5 → 거리 =", "4", "5 − 1이에요.", "5 − 1")] }, "c4-parabola-features")
  ],
  "2/2": [
    mk("parabola-transform", "이차함수의 대칭이동",
      { figure: figFlip, text: "x축 대칭은 y를 −y로 바꿔요.", ask: "y = x²을 x축 대칭하면?", options: ["y = −x²", "y = x²", "y = −x² + 1"], answer: 0, why: "y 부호만 바뀌어요.", hint: "y → −y" },
      dr("parabola-transform", "대칭이동 연습"), [],
      { figure: figFlip, terms: [["대칭이동", "거울에 비친 모양으로 옮기는 것"]], facts: ["x축 대칭: y → −y, y축 대칭: x → −x, 원점 대칭: 둘 다", "x축 대칭하면 a, b, c의 부호가 모두 바뀌어요", "평행이동은 x → x − m, y → y − n"] },
      "y축 대칭은 x²항이 그대로예요.",
      { prompt: "y = x² + 2x − 3을 x축 대칭하면 y = ax² + bx + c. a + b + c는?", figure: figFlip, steps: [step("a = −1, b = −2, c = 3이므로 a + b + c =", "0", "부호를 모두 바꿔요.", "−1 − 2 + 3")] }, "c4-parabola-transform")
  ],
  "3/1": [
    mk("quad-extreme", "이차함수의 구간에서의 최대·최소",
      { figure: figRange, text: "구간에 축이 들어 있으면 꼭짓점과 양 끝 값을 비교해요.", ask: "−1 ≤ x ≤ 3에서 y = x²의 최솟값은?", options: ["0", "1", "9"], answer: 0, why: "축 x = 0이 구간 안이에요.", hint: "꼭짓점" },
      dr("quad-extreme", "구간 최대·최소 연습"), [],
      { figure: figRange, terms: [["구간", "x의 범위"]], facts: ["축이 구간 안이면 <b>꼭짓점과 두 끝 값</b>을 비교", "축이 구간 밖이면 두 끝 값만 비교", "a > 0이면 꼭짓점이 최솟값, a < 0이면 최댓값"] },
      "구간의 끝 값을 직접 대입해 비교해요.",
      { prompt: "1 ≤ x ≤ 4에서 y = (x − 2)² + 1의 최댓값은?", figure: figRange, steps: [step("x = 1일 때 2, x = 4일 때 5이고 꼭짓점 값은 1이므로 최댓값 =", "5", "가장 큰 값이에요.", "비교")] }, "c4-quad-extreme"),
    mk("multi-var-min", "두 문자 이차식의 최솟값",
      { figure: figSq, text: "각 문자를 완전제곱식으로 만들면 제곱이 0일 때 최솟값이에요.", ask: "x² − 4x + y² + 6y + 20의 x, y를 묶으면 (x − □)² + (y + 3)² + 7에서 □는?", options: ["2", "4", "−2"], answer: 0, why: "−4x의 반 = −2예요.", hint: "−4 ÷ 2" },
      dr("multi-var-min", "두 문자 최솟값 연습"), [],
      { figure: figSq, terms: [["완전제곱식", "(A)² 꼴"]], facts: ["x² − 2ux = (x − u)² − u²", "각 문자를 따로 정리해 합치기", "최솟값은 남는 상수"] },
      "빼 주는 u²을 상수항에서 꼭 빼요.",
      { prompt: "x² + y² − 2x + 4y + 7의 최솟값은?", figure: figSq, steps: [step("(x − 1)² + (y + 2)² + 7 − 1 − 4이므로 최솟값 =", "2", "7 − 5예요.", "7 − 1 − 4")] }, "c4-multi-var-min")
  ],
  "3/2": [
    mk("disc-extreme", "판별식으로 구하는 최댓값과 최솟값",
      { figure: figDiscExt, text: "y를 상수로 보고 x의 이차방정식으로 만들어 D ≥ 0을 써요.", ask: "x가 실수이려면 판별식 D는?", options: ["D ≥ 0", "D < 0", "D = 1"], answer: 0, why: "실근이 있어야 해요.", hint: "실근" },
      dr("disc-extreme", "판별식 최대·최소 연습"), [],
      { figure: figDiscExt, terms: [["실근 조건", "D ≥ 0"]], facts: ["분수식 y = f(x)는 y(x² + 1) = … 로 정리해 x에 관한 이차방정식", "D ≥ 0에서 y의 부등식을 풀어 최댓값·최솟값", "x² 계수가 0이 되는 경우는 따로 확인"] },
      "x² 계수에 y가 있어 0이 될 때도 살펴요.",
      { prompt: "실수 x, y가 x² + y² = 4를 만족할 때 x가 실수이려면 y의 범위는 −2 ≤ y ≤ 2예요. y의 최댓값은?", figure: figDiscExt, steps: [step("x² = 4 − y² ≥ 0이므로 y² ≤ 4이고 y의 최댓값 =", "2", "실수 x가 존재해야 해요.", "y² ≤ 4")] }, "c4-disc-extreme")
  ],
  "3/3": [
    mk("abs-ineq", "절대부등식 — 늘 성립하는 부등식",
      { figure: figAm, text: "a² ≥ 0처럼 문자에 관계없이 성립하는 부등식이 절대부등식이에요.", ask: "실수 a에 대해 항상 성립하는 것은?", options: ["a² ≥ 0", "a > 0", "a² > 0"], answer: 0, why: "제곱은 0 이상이에요.", hint: "제곱" },
      dr("abs-ineq", "절대부등식 연습"), [],
      { figure: figAm, terms: [["절대부등식", "문자에 관계없이 늘 성립하는 부등식"]], facts: ["a² + b² ≥ 2ab (등호는 a = b)", "a, b > 0이면 a + b ≥ 2√(ab)", "곱이 일정하면 합이 최소, 합이 일정하면 곱이 최대"] },
      "등호가 성립하는 조건이 가능한지 확인해요.",
      { prompt: "양수 x, y가 x + y = 10일 때 xy의 최댓값은?", figure: figAm, steps: [step("x = y = 5일 때 xy =", "25", "합이 일정하면 같을 때 최대예요.", "5 × 5")] }, "c4-amgm")
  ],
  "3/4": [
    mk("amgm", "산술평균과 기하평균으로 최소·최대",
      { figure: figAm, text: "a + b ≥ 2√(ab) — 곱이 일정한 두 양수의 합은 같을 때 가장 작아요.", ask: "x > 0일 때 x + 9/x의 최솟값은?", options: ["6", "9", "3"], answer: 0, why: "2√9 = 6이에요.", hint: "2√(x × 9/x)" },
      dr("amgm", "산술·기하평균 연습"), [],
      { figure: figAm, terms: [["기하평균", "√(ab)"]], facts: ["<b>a + b ≥ 2√(ab)</b>", "등호는 a = b일 때", "곱셈 꼴로 바꾸어 곱이 상수가 되게 해요"] },
      "등호 조건 x가 양수인지 확인해요.",
      { prompt: "둘레가 24인 직사각형의 넓이의 최댓값은?", figure: figAm, steps: [step("가로 + 세로 = 12이므로 같을 때 6 × 6 =", "36", "합이 일정하면 곱이 최대예요.", "6 × 6")] }, "c4-amgm")
  ]
};
