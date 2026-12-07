// 4과정 A3 「제곱근·전개공식·인수분해·이차함수」 개념 꾸러미(DESIGN-COURSE2.md 4절과 같은 꼴). 열쇠 「단원 번호(0부터)/차시(1부터)」.
// 설명·예제는 새로 지은 것이다(교재 문항·수·문장이 아니다).
import { svg, text, line, poly, circle, dot, P, INK, GREEN, SOFT, MARK } from "../course2-concepts/pack-kit.js?v=20261129j";

const C4 = (type) => [[type, "concept"], [type, "type"], [type, "advanced"]];
const LIGHT = "#9aa8a0";
const nm = (p, t, dx = 0, dy = 0) => text(p.x + dx, p.y + dy, t, { size: 14, weight: 700 });
const note = (t, y = 100) => text(14, y, t, { size: 13, weight: 700, color: GREEN });
const axes = (ox = 125, oy = 150) => line(P(10, oy), P(235, oy), { color: LIGHT, width: 1.4 }) + line(P(ox, 175), P(ox, 10), { color: LIGHT, width: 1.4 });
const rect = (x, y, w, h, fill = SOFT) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${GREEN}" stroke-width="1.8"/>`;
const figRoot = () => svg(250, 100, line(P(15, 60), P(235, 60), { color: INK, width: 1.8 }) + dot(P(70, 60), 4, MARK) + dot(P(180, 60), 4, MARK) + nm(P(70, 60), "−a", -8, 22) + nm(P(180, 60), "a", -3, 22) + note("x² = a² 의 해는 ±a", 28), "거듭제곱근");
const figInv = () => svg(250, 100, note("(x + 1/x)² = x² + 2 + 1/x²", 40) + note("→ x² + 1/x² = (x + 1/x)² − 2", 72), "x와 1/x");
const figTable = () => svg(250, 100, note("소수점 두 칸 ↔ 근호 값 한 칸", 40) + note("√(100a) = 10√a", 72), "제곱근표");
const figInt = () => svg(250, 100, line(P(15, 60), P(235, 60), { color: INK, width: 1.8 }) + dot(P(80, 60), 4, MARK) + dot(P(125, 60), 4, GREEN) + dot(P(170, 60), 4, MARK) + nm(P(80, 60), "2", -3, 22) + nm(P(170, 60), "3", -3, 22) + nm(P(125, 60), "√5", -10, -12), "정수부분과 소수부분");
const figDen = () => svg(250, 100, note("1/(√a + √b) = (√a − √b)/(a − b)", 40) + note("분자·분모에 켤레를 곱해요", 72), "분모의 유리화");
const figDouble = () => svg(250, 100, note("√(a + b + 2√(ab)) = √a + √b", 40) + note("합 a + b, 곱 ab인 두 수", 72), "이중근호");
const figTiles = () => svg(250, 140, rect(30, 20, 100, 70) + rect(130, 20, 50, 70, "#fff") + rect(30, 90, 100, 35, "#fff") + rect(130, 90, 50, 35, SOFT) + nm(P(80, 55), "a²", -8) + nm(P(155, 55), "ab", -8) + nm(P(80, 110), "ab", -8) + nm(P(155, 110), "b²", -8), "넓이로 보는 전개");
const figSumSq = () => svg(250, 100, note("(a + b + c)² = a² + b² + c² + 2(ab + bc + ca)", 40) + note("세 문자의 합과 제곱의 합", 72), "세 문자의 합");
const figCube = () => svg(250, 100, note("a³ + b³ = (a + b)³ − 3ab(a + b)", 40) + note("합과 곱만 알면 돼요", 72), "세제곱의 합");
const figReduce = () => svg(250, 100, note("x = m + √n → x² − 2mx + (m² − n) = 0", 40) + note("차수가 높은 식을 이 식으로 나눠요", 72), "차수 낮추기");
const figFactor = () => svg(250, 140, rect(30, 20, 100, 60) + rect(130, 20, 70, 60, "#fff") + rect(30, 80, 100, 40, "#fff") + rect(130, 80, 70, 40, SOFT) + nm(P(80, 50), "x²", -8) + nm(P(165, 50), "qx", -8) + nm(P(80, 105), "px", -8) + nm(P(165, 105), "pq", -8), "인수분해는 넓이를 직사각형으로");
const figSubst = () => svg(250, 100, note("같은 덩어리를 A로 놓기", 40) + note("A² + sA + t = (A + p)(A + q)", 72), "치환");
const figBiq = () => svg(250, 100, note("x⁴ + bx² + c² = (x² + c)² − (kx)²", 40) + note("= (x² + kx + c)(x² − kx + c)", 72), "복이차식");
const figThm = () => svg(250, 100, note("f(x) ÷ (x − r)의 나머지 = f(r)", 40) + note("나머지가 0이면 (x − r)은 인수", 72), "인수정리");
const figDist = () => svg(250, 170, axes(40, 140) + line(P(30, 150), P(220, 40), { color: GREEN, width: 2.4 }) + dot(P(100, 50), 4.5, MARK) + line(P(100, 50), P(137, 101), { color: LIGHT, dash: "4 3" }) + nm(P(100, 50), "(x₀, y₀)", 8, -6) + nm(P(137, 101), "d", 6, 8), "점과 직선 사이의 거리");
const figDisc = () => { let d = "M 30 40"; for (let x = 30; x <= 220; x += 8) { const t = (x - 125) / 60; d += ` L ${x} ${60 + 55 * t * t}`; } return svg(250, 170, axes(125, 150) + `<path d="${d}" fill="none" stroke="${GREEN}" stroke-width="2.4"/>` + line(P(30, 112), P(220, 112), { color: MARK, dash: "5 3" }) + dot(P(90, 112), 4, MARK) + dot(P(160, 112), 4, MARK) + note("D > 0 : 두 점에서 만남", 164), "판별식"); };
const figPara = () => { let d = "M 40 30"; for (let x = 40; x <= 210; x += 8) { const t = (x - 125) / 60; d += ` L ${x} ${50 + 70 * t * t}`; } return svg(250, 185, axes(125, 160) + `<path d="${d}" fill="none" stroke="${GREEN}" stroke-width="2.4"/>` + dot(P(125, 50), 4, MARK) + nm(P(125, 50), "꼭짓점 (p, q)", 10, -8), "포물선과 꼭짓점"); };

const mk = (id, title, recall, explore, proofs, summary, pitfall, example, type) => ({ id, title, recall, explore, proofs, summary, pitfall, example, check: C4(type) });
const step = (ask, answer, why, hint) => ({ ask, answer, unit: "", why, hint });
const dr = (id, label) => [["drill", id, label]];

export const PACKS = {
  "0/1": [
    mk("root-value", "거듭제곱근 — n번 곱해 그 수가 되는 수",
      { figure: figRoot, text: "x² = a의 해를 a의 제곱근이라 하고, x³ = a의 해를 세제곱근이라 해요.", ask: "8의 세제곱근 중 실수는?", options: ["2", "±2", "4"], answer: 0, why: "2³ = 8이고 홀수 제곱근은 하나예요.", hint: "2 × 2 × 2" },
      dr("root-value", "거듭제곱근 연습"), [],
      { figure: figRoot, terms: [["n제곱근", "n번 곱해서 a가 되는 수"]], facts: ["n이 짝수: a > 0이면 n제곱근은 ± 두 개, 양수 하나를 기호로 ⁿ√a", "n이 홀수: 실수인 n제곱근은 하나, a의 부호를 따라가요", "(ⁿ√a)ⁿ = a"] },
      "짝수 제곱근은 ± 둘이에요 — 문제에서 양수만 묻는지 살펴요.",
      { prompt: "16의 네제곱근 중 양수인 것을 a라 할 때 a³의 값은?", figure: figRoot, steps: [step("a⁴ = 16에서 양수 a =", "2", "2⁴ = 16이에요.", "2를 네 번 곱해요"), step("a³ =", "8", "2 × 2 × 2예요.", "2의 세제곱")] }, "c4-root-value"),
    mk("inverse-sum", "x + 1/x 꼴 — 제곱하고 3제곱해서 값 구하기",
      { figure: figInv, text: "x + 1/x의 값을 알면 제곱으로 x² + 1/x²을 얻어요.", ask: "(x + 1/x)²을 전개하면 가운데 항은?", options: ["2", "x", "1"], answer: 0, why: "2 × x × (1/x) = 2예요.", hint: "곱 x·(1/x) = 1" },
      dr("inverse-sum", "x + 1/x 연습"), [],
      { figure: figInv, terms: [["역수", "곱해서 1이 되는 수"]], facts: ["<b>x² + 1/x² = (x + 1/x)² − 2</b>", "<b>x³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x)</b>", "(x − 1/x)² = (x + 1/x)² − 4"] },
      "−2를 빼는 걸 잊기 쉬워요.",
      { prompt: "x + 1/x = 4일 때 x² + 1/x²의 값은?", figure: figInv, steps: [step("(x + 1/x)² =", "16", "4의 제곱이에요.", "4 × 4"), step("x² + 1/x² = 16 − 2 =", "14", "가운데 항 2를 빼요.", "16 − 2")] }, "c4-inverse-sum")
  ],
  "0/2": [
    mk("sqrt-table", "제곱근표 활용 — 소수점 두 칸이 근호 한 칸",
      { figure: figTable, text: "√3.14 ≒ 1.772를 알면 √314는 10배인 17.72예요.", ask: "√31400은 √314의 몇 배?", options: ["10배", "100배", "1배"], answer: 0, why: "100배 수의 근호는 10배예요.", hint: "100 = 10²" },
      dr("sqrt-table", "제곱근표 연습"), [],
      { figure: figTable, terms: [["제곱근표", "√에 가까운 값을 모아 놓은 표"]], facts: ["<b>√(100a) = 10√a</b>", "<b>√(a/100) = √a ÷ 10</b>", "10000배는 100배, 1/10000배는 1/100배"] },
      "100배면 근호 값도 100배가 아니라 10배예요.",
      { prompt: "√2 ≒ 1.414일 때 √200의 값은?", figure: figTable, steps: [step("√200 = √(2 × 100) = 10 × √2이므로 값 =", "14.14", "1.414의 10배예요.", "1.414 × 10")] }, "c4-sqrt-table"),
    mk("int-frac", "정수부분과 소수부분 — 무리수를 쪼개기",
      { figure: figInt, text: "√5는 2와 3 사이이므로 정수부분은 2, 소수부분은 √5 − 2예요.", ask: "√5의 소수부분은?", options: ["√5 − 2", "√5 − 3", "√5"], answer: 0, why: "정수부분 2를 빼요.", hint: "수 − 정수부분" },
      dr("int-frac", "정수·소수부분 연습"), [],
      { figure: figInt, terms: [["소수부분", "그 수 − 정수부분"]], facts: ["√n은 √(k²)보다 크고 √((k+1)²)보다 작은 수 사이로 정수부분 k", "소수부분 = √n − k", "b = √n − k이면 b + k = √n"] },
      "m − √n의 정수부분은 m − (올림한 값)이에요.",
      { prompt: "√7의 정수부분을 a, 소수부분을 b라 할 때 b² + 2ab의 값은?", figure: figInt, steps: [step("a = 2이고 b = √7 − 2이므로 b + a =", "√7", "b + a = √7이에요.", "더하면"), step("b² + 2ab = (a + b)² − a² = 7 − 4 =", "3", "a² = 4예요.", "7 − 4")] }, "c4-int-frac")
  ],
  "0/3": [
    mk("denominate", "분모의 유리화 — 켤레를 곱해 근호 없애기",
      { figure: figDen, text: "분모가 √a + √b이면 √a − √b를 곱하면 a − b가 돼요.", ask: "(√3 + 1)(√3 − 1)의 값은?", options: ["2", "4", "3"], answer: 0, why: "3 − 1이에요.", hint: "합차 공식" },
      dr("denominate", "분모 유리화 연습"), [],
      { figure: figDen, terms: [["켤레", "둘 사이 부호만 바뀐 식"]], facts: ["<b>(√a + √b)(√a − √b) = a − b</b>", "연속한 항 1/(√k + √(k+1))은 √(k+1) − √k", "합하면 앞뒤가 지워져요"] },
      "분모에만 곱하면 안 돼요 — 분자에도 같이.",
      { prompt: "1/(√3 + 1) + 1/(√3 − 1)의 값은?", figure: figDen, steps: [step("통분: (√3 − 1 + √3 + 1) ÷ (3 − 1) = 2√3 ÷ 2 = √3. √3의 제곱은?", "3", "(√3)² = 3이에요.", "3")] }, "c4-denominate"),
    mk("double-radical", "이중근호 — 합과 곱으로 풀기",
      { figure: figDouble, text: "√(a + b + 2√(ab))는 √a + √b로 풀려요.", ask: "√(3 + 2√2)에서 합이 3, 곱이 2인 두 수는?", options: ["2와 1", "3과 1", "1과 2√2"], answer: 0, why: "2 + 1 = 3, 2 × 1 = 2예요.", hint: "합 3, 곱 2" },
      dr("double-radical", "이중근호 연습"), [],
      { figure: figDouble, terms: [["이중근호", "근호 속에 또 근호가 있는 꼴"]], facts: ["<b>√(a + b + 2√(ab)) = √a + √b</b>", "<b>√(a + b − 2√(ab)) = √a − √b (a > b)</b>", "√ 안의 2√x에서 2가 있도록 만들어요"] },
      "2가 없으면 먼저 2로 묶어요 — √(a ± √b) = √(a ± 2√(b/4)).",
      { prompt: "√(5 + 2√6) = √m + √n (m > n)일 때 m − n은?", figure: figDouble, steps: [step("합 5, 곱 6인 두 수 m =", "3", "3 + 2 = 5, 3 × 2 = 6이에요.", "더해 5, 곱해 6"), step("n = 2이므로 m − n =", "1", "3 − 2예요.", "3 − 2")] }, "c4-double-radical")
  ],
  "1/1": [
    mk("expand-tele", "곱셈공식의 되풀이 — 지워지게 곱하기",
      { figure: figTiles, text: "(a − b)(a + b) = a² − b²을 계속 쓰면 곱이 한 번에 줄어요.", ask: "(2 − 1)(2 + 1)은?", options: ["3", "4", "1"], answer: 0, why: "2² − 1이에요.", hint: "합차" },
      dr("expand-tele", "곱셈공식 되풀이 연습"), [],
      { figure: figTiles, terms: [["합차 공식", "(a + b)(a − b) = a² − b²"]], facts: ["<b>(a − 1)(a + 1) = a² − 1</b>, 이어서 (a² − 1)(a² + 1) = a⁴ − 1", "지수가 두 배씩 늘어요", "마지막에 1을 더하면 a의 거듭제곱"] },
      "지수가 더해지는 게 아니라 두 배가 돼요.",
      { prompt: "(3 − 1)(3 + 1)(3² + 1) + 1 = 3ⁿ일 때 n은?", figure: figTiles, steps: [step("(3 − 1)(3 + 1)(3² + 1) = 3² − 1에 (3² + 1)을 곱한 것이니 3ˣ − 1꼴이에요. x =", "4", "(3² − 1)(3² + 1) = 3⁴ − 1이에요.", "지수가 두 배"), step("3⁴ − 1 + 1 = 3ⁿ이므로 n =", "4", "−1과 +1이 지워져요.", "3⁴")] }, "c4-expand-tele"),
    mk("sum-squares", "세 문자의 합과 제곱의 합",
      { figure: figSumSq, text: "a + b + c와 ab + bc + ca로 a² + b² + c²를 구할 수 있어요.", ask: "(a + b + c)² 전개에서 교차항은?", options: ["2(ab + bc + ca)", "ab + bc + ca", "abc"], answer: 0, why: "각 쌍이 두 번씩 나와요.", hint: "쌍이 두 번" },
      dr("sum-squares", "세 문자 연습"), [],
      { figure: figSumSq, terms: [["교차항", "서로 다른 두 문자의 곱"]], facts: ["<b>(a + b + c)² = a² + b² + c² + 2(ab + bc + ca)</b>", "<b>(a − b)² + (b − c)² + (c − a)² = 2(a² + b² + c²) − 2(ab + bc + ca)</b>", "1/a + 1/b + 1/c = (ab + bc + ca)/abc"] },
      "교차항 앞에 2를 빠뜨리기 쉬워요.",
      { prompt: "a + b + c = 5, ab + bc + ca = 4일 때 a² + b² + c²의 값은?", figure: figSumSq, steps: [step("(a + b + c)² =", "25", "5의 제곱이에요.", "5 × 5"), step("a² + b² + c² = 25 − 2 × 4 =", "17", "교차항 8을 빼요.", "25 − 8")] }, "c4-sum-squares")
  ],
  "1/2": [
    mk("cube-sum", "세제곱의 합과 곱셈공식의 변형",
      { figure: figCube, text: "합과 곱만 알면 세제곱의 합도 구할 수 있어요.", ask: "(a + b)³ = a³ + b³ + □ × ab(a + b)에서 □는?", options: ["3", "2", "1"], answer: 0, why: "전개하면 3a²b + 3ab²이에요.", hint: "전개" },
      dr("cube-sum", "세제곱의 합 연습"), [],
      { figure: figCube, terms: [["변형공식", "전개공식을 거꾸로 이용하는 것"]], facts: ["<b>a³ + b³ = (a + b)³ − 3ab(a + b)</b>", "<b>a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca)</b>", "합과 곱, 제곱의 합 중 필요한 것만 구해요"] },
      "3ab(a + b)에서 곱해야 할 3을 빠뜨리지 마세요.",
      { prompt: "a + b = 4, ab = 3일 때 a³ + b³의 값은?", figure: figCube, steps: [step("(a + b)³ =", "64", "4의 세제곱이에요.", "4³"), step("3ab(a + b) = 3 × 3 × 4 = 36이므로 a³ + b³ =", "28", "64 − 36이에요.", "64 − 36")] }, "c4-cube-sum")
  ],
  "1/3": [
    mk("reduce-degree", "항등변형 — 높은 차수를 낮추어 값 구하기",
      { figure: figReduce, text: "x = m + √n에서 x − m = √n의 양변을 제곱하면 이차식이 나와요.", ask: "x = 1 + √2이면 (x − 1)²은?", options: ["2", "1", "4"], answer: 0, why: "(√2)² = 2예요.", hint: "x − 1 = √2" },
      dr("reduce-degree", "차수 낮추기 연습"), [],
      { figure: figReduce, terms: [["항등변형", "조건을 이용해 식을 다른 꼴로 바꾸는 일"]], facts: ["x = m + √n이면 <b>x² − 2mx + (m² − n) = 0</b>", "주어진 식을 이 이차식으로 나누어 나머지만 보면 값이 나와요", "무리수가 모두 사라져요"] },
      "x 값을 직접 대입하면 계산이 너무 커져요 — 이차식을 이용해요.",
      { prompt: "x = 1 + √2일 때 x² − 2x + 5의 값은?", figure: figReduce, steps: [step("x² − 2x − 1 = 0이므로 x² − 2x =", "1", "이항하면 x² − 2x = 1이에요.", "x² − 2x − 1 = 0"), step("x² − 2x + 5 = 1 + 5 =", "6", "대입해요.", "1 + 5")] }, "c4-reduce-degree")
  ],
  "2/1": [
    mk("factor-basic", "인수분해의 기본 — 합과 곱으로 두 수 찾기",
      { figure: figFactor, text: "x² + sx + t = (x + p)(x + q)에서 p + q = s, pq = t예요.", ask: "x² + 5x + 6의 두 수 p, q는?", options: ["2와 3", "1과 6", "5와 1"], answer: 0, why: "합 5, 곱 6이에요.", hint: "합 5, 곱 6" },
      dr("factor-basic", "인수분해 기본 연습"), [],
      { figure: figFactor, terms: [["인수분해", "다항식을 곱의 꼴로 나타내는 일"]], facts: ["<b>x² + (p + q)x + pq = (x + p)(x + q)</b>", "<b>a² − b² = (a + b)(a − b)</b>", "계수가 1이 아니면 십자 곱셈으로"] },
      "곱이 음수이면 두 수의 부호가 달라요.",
      { prompt: "x² + 7x + 12 = (x + p)(x + q)일 때 p² + q²는?", figure: figFactor, steps: [step("합 7, 곱 12인 두 수 중 작은 것 =", "3", "3과 4예요.", "3 + 4"), step("p² + q² = 9 + 16 =", "25", "제곱해서 더해요.", "9 + 16")] }, "c4-factor-basic")
  ],
  "2/2": [
    mk("factor-subst", "치환하여 인수분해 — 같은 덩어리를 A로",
      { figure: figSubst, text: "같은 덩어리가 반복되면 문자 하나로 바꾸어 풀어요.", ask: "(x² + x)² + 3(x² + x) + 2에서 x² + x = A로 놓으면?", options: ["A² + 3A + 2", "A + 3A + 2", "A² + 3 + 2"], answer: 0, why: "덩어리를 모두 A로 바꿔요.", hint: "치환" },
      dr("factor-subst", "치환 인수분해 연습"), [],
      { figure: figSubst, terms: [["치환", "복잡한 식을 문자 하나로 바꾸는 것"]], facts: ["덩어리를 A로 놓고 A에 관한 이차식으로 인수분해", "<b>A² + sA + t = (A + p)(A + q)</b> (p + q = s, pq = t)", "마지막에 A를 원래 식으로 되돌려요"] },
      "되돌린 뒤에도 더 인수분해되는지 확인해요.",
      { prompt: "A² + 5A + 6 = (A + p)(A + q) (p > q)일 때 p − q는?", figure: figSubst, steps: [step("합 5, 곱 6인 두 수 중 큰 수 p =", "3", "3과 2예요.", "3 + 2"), step("p − q = 3 − 2 =", "1", "큰 수 − 작은 수예요.", "3 − 2")] }, "c4-factor-subst"),
    mk("biquadratic", "복이차식 — 제곱의 차로 만들어 인수분해",
      { figure: figBiq, text: "x⁴ + bx² + c²에서 완전제곱식을 만든 뒤 제곱의 차로 인수분해해요.", ask: "x⁴ + 4x² + 4에서 완전제곱식은?", options: ["(x² + 2)²", "(x + 2)²", "(x² + 4)²"], answer: 0, why: "(x² + 2)² = x⁴ + 4x² + 4예요.", hint: "(x² + 2)²" },
      dr("biquadratic", "복이차식 연습"), [],
      { figure: figBiq, terms: [["복이차식", "x⁴과 x²의 항으로 이루어진 식"]], facts: ["<b>x⁴ + bx² + c² = (x² + c)² − (kx)²</b>이면 (x² + kx + c)(x² − kx + c)", "<b>x⁴ + x²y² + y⁴ = (x² + xy + y²)(x² − xy + y²)</b>", "이차식으로 치환할 수 있으면 먼저 치환"] },
      "완전제곱식을 만들 때 더한 항을 반드시 빼요.",
      { prompt: "x⁴ + 7x² + 16 = (x² + 4)² − (kx)² (k > 0)일 때 k는?", figure: figBiq, steps: [step("(x² + 4)² = x⁴ + 8x² + 16이므로 (kx)² = 8x² − 7x² = x²이고 k =", "1", "차는 x²이에요.", "8 − 7")] }, "c4-biquadratic")
  ],
  "2/3": [
    mk("factor-theorem", "인수정리와 조립제법 — 나머지로 인수 찾기",
      { figure: figThm, text: "f(x)를 x − r로 나눈 나머지는 f(r)이에요.", ask: "f(x) = x² − 4를 x − 2로 나눈 나머지는?", options: ["0", "2", "−4"], answer: 0, why: "f(2) = 0이에요.", hint: "f(2)" },
      dr("factor-theorem", "인수정리 연습"), [],
      { figure: figThm, terms: [["인수정리", "f(r) = 0이면 x − r은 f(x)의 인수"]], facts: ["<b>나머지정리: f(x) ÷ (x − r)의 나머지 = f(r)</b>", "<b>인수정리: f(r) = 0 ⟺ (x − r)이 인수</b>", "조립제법으로 몫과 나머지를 한 번에 구해요"] },
      "x + 2로 나누면 r = −2예요 — 부호를 바꿔요.",
      { prompt: "x³ + 2x² − x − 2를 x − 1로 나눈 나머지는?", figure: figThm, steps: [step("f(1) = 1 + 2 − 1 − 2 =", "0", "x = 1을 넣어요.", "대입")] }, "c4-factor-theorem")
  ],
  "3/1": [
    mk("point-line", "점과 직선 사이의 거리",
      { figure: figDist, text: "점 (x₀, y₀)에서 직선 ax + by + c = 0까지의 거리는 |ax₀ + by₀ + c| ÷ √(a² + b²)예요.", ask: "직선 3x + 4y = 0과 원점의 거리는?", options: ["0", "3", "5"], answer: 0, why: "원점이 직선 위에 있어요.", hint: "원점 대입" },
      dr("point-line", "점과 직선 거리 연습"), [],
      { figure: figDist, terms: [["거리", "점에서 직선까지 가장 짧은 길이"]], facts: ["<b>d = |ax₀ + by₀ + c| ÷ √(a² + b²)</b>", "평행한 두 직선 사이의 거리는 한 직선 위의 점에서 다른 직선까지의 거리", "분모 √(a² + b²) 계산을 잊지 마세요"] },
      "절댓값을 씌워요 — 거리는 음수가 아니에요.",
      { prompt: "점 (1, 2)에서 직선 3x + 4y − 3 = 0까지의 거리는?", figure: figDist, steps: [step("|3 × 1 + 4 × 2 − 3| =", "8", "3 + 8 − 3이에요.", "계산"), step("√(3² + 4²) = 5이므로 거리 = 8 ÷ 5 = (소수로)", "1.6", "8 ÷ 5예요.", "8 ÷ 5")] }, "c4-point-line")
  ],
  "3/2": [
    mk("discriminant", "판별식 — 근의 개수 가리기",
      { figure: figDisc, text: "D = b² − 4ac가 0보다 크면 서로 다른 두 실근, 0이면 중근이에요.", ask: "D = 0이면 이차방정식의 해는?", options: ["중근", "서로 다른 두 실근", "실근 없음"], answer: 0, why: "그래프가 x축에 접해요.", hint: "접함" },
      dr("discriminant", "판별식 연습"), [],
      { figure: figDisc, terms: [["판별식", "D = b² − 4ac"]], facts: ["<b>D > 0</b> 서로 다른 두 실근", "<b>D = 0</b> 중근 (x축에 접함)", "<b>D < 0</b> 실근 없음"] },
      "x의 계수가 짝수이면 D/4 = (b/2)² − ac를 써요.",
      { prompt: "x² + 6x + k = 0이 중근을 가질 때 k는?", figure: figDisc, steps: [step("D = 36 − 4k = 0이므로 k =", "9", "36 ÷ 4예요.", "36 ÷ 4")] }, "c4-discriminant")
  ],
  "3/3": [
    mk("vertex-translate", "이차함수와 평행이동 — 꼭짓점으로 읽기",
      { figure: figPara, text: "y = a(x − p)² + q의 꼭짓점은 (p, q)예요.", ask: "y = (x − 3)² + 1의 꼭짓점은?", options: ["(3, 1)", "(−3, 1)", "(3, −1)"], answer: 0, why: "부호는 x에서만 반대예요.", hint: "x − 3 = 0" },
      dr("vertex-translate", "평행이동 연습"), [],
      { figure: figPara, terms: [["꼭짓점", "포물선이 꺾이는 점"]], facts: ["<b>y = a(x − p)² + q</b> — 꼭짓점 (p, q), 축 x = p", "x축으로 m, y축으로 n 평행이동하면 꼭짓점도 (p + m, q + n)", "일반형은 완전제곱식으로 고쳐요"] },
      "x 방향 이동 m은 식에서 x를 x − m으로 바꿔요.",
      { prompt: "y = x² − 4x + 7의 꼭짓점을 (p, q)라 할 때 p + q는?", figure: figPara, steps: [step("y = (x − 2)² + 3이므로 p =", "2", "일차항 계수의 반이에요.", "−4 ÷ 2"), step("q = 3이므로 p + q =", "5", "2 + 3이에요.", "2 + 3")] }, "c4-vertex-translate")
  ]
};
