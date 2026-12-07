// 4과정 G3 「무리수와 삼각비」 개념 꾸러미(DESIGN-COURSE2.md 4절과 같은 꼴). 열쇠 「단원 번호(0부터)/차시(1부터)」 — 차시 = 교재 활동 묶음.
// 설명·예제는 새로 지은 것이다(교재 문항·수·문장이 아니다).
import { svg, text, line, poly, circle, dot, P, INK, GREEN, SOFT, MARK, YELLOW } from "../course2-concepts/pack-kit.js?v=20261129j";

const C4 = (type) => [[type, "concept"], [type, "type"], [type, "advanced"]];
const nm = (p, t, dx = 0, dy = 0) => text(p.x + dx, p.y + dy, t, { size: 14, weight: 700 });
const lerp = (a, b, t) => P(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);

const figRight = () => { const A = P(30, 150), B = P(30, 40), C = P(210, 150); return svg(240, 185, poly([A, B, C], { fill: SOFT }) + `<path d="M 30 130 L 50 130 L 50 150" fill="none" stroke="${INK}" stroke-width="1.5"/>` + nm(C, "B", 10, 14) + nm(B, "A", -2, -10) + nm(A, "C", -14, 16) + nm(P(120, 150), "밑변 b", 0, 18) + nm(P(30, 95), "높이 a", -34, 4) + nm(P(125, 90), "빗변 c", 14, -6), "직각삼각형과 삼각비"); };
const figTower = () => { const O = P(40, 150), T = P(190, 150), U = P(190, 40); return svg(250, 185, line(O, T, { color: INK, width: 1.8 }) + line(T, U, { color: GREEN, width: 3 }) + line(O, U, { color: MARK, width: 1.6, dash: "5 4" }) + nm(O, "관측점", -6, 22) + nm(U, "꼭대기", -22, -8) + nm(P(100, 150), "거리 d", 0, 18) + nm(P(196, 95), "높이 h", 6, 0), "올려다본각과 높이"); };
const figTri = () => { const A = P(30, 150), B = P(220, 150), C = P(120, 30); return svg(250, 185, poly([A, B, C], { fill: SOFT }) + nm(A, "A", -12, 14) + nm(B, "B", 12, 14) + nm(C, "C", 0, -10) + nm(lerp(B, C, 0.5), "a", 12, -4) + nm(lerp(A, C, 0.5), "b", -14, -4) + nm(lerp(A, B, 0.5), "c", 0, 18), "삼각형의 변과 각"); };
const figMedian = () => { const A = P(120, 28), B = P(30, 150), C = P(210, 150), M = lerp(B, C, 0.5); return svg(240, 185, poly([A, B, C], { fill: SOFT }) + line(A, M, { color: GREEN, width: 1.8 }) + dot(M, 3.4, MARK) + nm(A, "A", 0, -10) + nm(B, "B", -12, 14) + nm(C, "C", 12, 14) + nm(M, "M", 0, 16), "중선"); };
const figBox = () => { const f = P(40, 80), b = P(70, 50); return svg(250, 185, poly([P(40, 80), P(160, 80), P(160, 150), P(40, 150)], { fill: SOFT }) + poly([P(40, 80), P(70, 55), P(190, 55), P(160, 80)], { fill: "#e8efe0" }) + poly([P(160, 80), P(190, 55), P(190, 125), P(160, 150)], { fill: "#dfe6d6" }) + line(P(40, 150), P(190, 55), { color: MARK, width: 1.8, dash: "5 4" }) + nm(P(40, 150), "A", -14, 14) + nm(P(190, 55), "B", 10, -4), "직육면체의 대각선"); };
const figQuad = () => svg(240, 175, text(20, 60, "x² + bx + c = 0", { size: 24, weight: 700 }) + text(20, 110, "(x − p)(x − q) = 0", { size: 22, weight: 700 }) + text(20, 150, "x = p 또는 x = q", { size: 20, weight: 700, color: GREEN }), "이차방정식과 인수분해");
const mk = (id, title, recall, explore, proofs, summary, pitfall, example, type) => ({ id, title, recall, explore, proofs, summary, pitfall, example, check: C4(type) });

export const PACKS = {
  "0/1": [
    mk("double-root", "이중근호 — 합과 곱이 되는 두 수를 찾아요",
      { text: "(√a + √b)²을 전개하면 a + b + 2√ab가 돼요.", ask: "(√3 + √2)²을 전개했을 때 √6 앞의 수는?", options: ["2", "1", "5"], answer: 0, why: "(√3 + √2)² = 3 + 2 + 2√6 이에요.", hint: "곱의 2배" },
      [["drill", "double-root", "이중근호 연습"]], [],
      { terms: [["이중근호", "√ 안에 √가 또 있는 꼴"]], facts: ["<b>√(p + 2√q) = √a + √b</b> — a + b = p, ab = q인 두 수 (a > b)", "<b>√(p − 2√q) = √a − √b</b> (a > b — 빼는 쪽이 작아야 양수)", "√ 안의 √ 앞 수는 2가 되도록 먼저 만든다"] },
      "빼는 꼴에서는 큰 수의 제곱근에서 작은 수의 제곱근을 빼요 — 거꾸로 쓰면 음수가 돼요.",
      { prompt: "√(7 + 2√10)을 간단히 하면 √a + √b (a > b)일 때 a, b는?", steps: [{ ask: "합이 7, 곱이 10인 두 수 중 큰 수 a =", answer: "5", unit: "", why: "5 + 2 = 7, 5 × 2 = 10이에요.", hint: "합 7, 곱 10" }, { ask: "작은 수 b =", answer: "2", unit: "", why: "√(7 + 2√10) = √5 + √2예요.", hint: "5와 짝" }] }, "c4-double-root"),
    mk("rationalize", "분모의 유리화 — 켤레를 곱해요",
      { text: "(√a − √b)(√a + √b) = a − b로 √가 사라져요.", ask: "(√5 − √2)(√5 + √2)의 값은?", options: ["3", "7", "√10"], answer: 0, why: "5 − 2 = 3이에요.", hint: "합차공식" },
      [["drill", "rationalize", "분모의 유리화 연습"]], [],
      { terms: [["켤레", "(√a − √b)와 (√a + √b)처럼 부호만 다른 짝"]], facts: ["분모가 √a − √b면 분자·분모에 <b>(√a + √b)</b>를 곱한다", "c/(√a − √b) = c(√a + √b) ÷ (a − b)", "1/(√k + √(k+1)) = √(k+1) − √k — 더하면 이웃한 항이 지워진다"] },
      "분자에도 똑같이 곱해요 — 분모에만 곱하면 값이 바뀌어요.",
      { prompt: "6/(√5 − √2)을 유리화하면 a√5 + a√2일 때 a는?", steps: [{ ask: "(√5 − √2)(√5 + √2) =", answer: "3", unit: "", why: "5 − 2예요.", hint: "5 − 2" }, { ask: "a = 6 ÷ 3 =", answer: "2", unit: "", why: "분자 6에 (√5 + √2)를 곱해 3으로 나눠요.", hint: "6 ÷ 3" }] }, "c4-rationalize")
  ],
  "0/2": [
    mk("product-formula", "곱셈공식의 변형 — 합과 곱으로 식의 값을",
      { text: "x와 y를 따로 구하지 않아도 합과 곱만으로 식의 값을 구할 수 있어요.", ask: "(x + y)² = x² + y² + □. □는?", options: ["2xy", "xy", "4xy"], answer: 0, why: "전개하면 가운데 항이 2xy예요.", hint: "곱셈공식" },
      [["drill", "product-formula", "곱셈공식의 변형 연습"]], [["a5/telescoping", "이웃한 항이 서로 지워지는 합"]],
      { terms: [["변형공식", "합과 곱으로 다른 식의 값을 구하는 식"]], facts: ["<b>x² + y² = (x + y)² − 2xy</b>", "<b>(x − y)² = (x + y)² − 4xy</b>", "<b>x³ + y³ = (x + y)³ − 3xy(x + y)</b>", "x + 1/x = k이면 x² + 1/x² = k² − 2"] },
      "합과 곱이 정해지는 순서대로 — 먼저 x² + y²를 구하고 나서 높은 차수로 가요.",
      { prompt: "x + y = 5, xy = 3일 때 x² + y²의 값은?", steps: [{ ask: "(x + y)² = 5² =", answer: "25", unit: "", why: "합을 제곱해요.", hint: "5 × 5" }, { ask: "x² + y² = 25 − 2 × 3 =", answer: "19", unit: "", why: "2xy를 빼요.", hint: "25 − 6" }] }, "c4-product-formula")
  ],
  "0/3": [
    mk("quad-solve", "이차방정식 — 인수분해와 근의 공식",
      { figure: figQuad, text: "곱이 0이면 둘 중 하나는 0이에요.", ask: "(x − 2)(x − 3) = 0의 해는?", options: ["x = 2 또는 3", "x = −2 또는 −3", "x = 6"], answer: 0, why: "x − 2 = 0 또는 x − 3 = 0이에요.", hint: "각각 0" },
      [["drill", "quad-solve", "이차방정식 연습"]], [],
      { figure: figQuad, terms: [["판별식", "b² − 4ac — 근의 개수를 알려 준다"], ["중근", "같은 두 근 — 완전제곱식"]], facts: ["인수분해: x² + bx + c = (x + m)(x + n), m + n = b, mn = c", "근의 공식: <b>x = (−b ± √(b² − 4ac)) ÷ 2a</b>", "일차항의 계수가 2b'이면 <b>x = −b' ± √(b'² − ac)</b>"] },
      "부호를 조심해요 — (x − 2)(x − 3) = 0의 근은 2와 3이에요.",
      { prompt: "x² − 5x + 6 = 0의 두 근 중 큰 근은?", steps: [{ ask: "곱이 6, 합이 5인 두 수 중 작은 수 =", answer: "2", unit: "", why: "2 × 3 = 6, 2 + 3 = 5예요.", hint: "곱 6, 합 5" }, { ask: "큰 근 =", answer: "3", unit: "", why: "(x − 2)(x − 3) = 0의 근은 2, 3이에요.", hint: "큰 쪽" }] }, "c4-quad-solve")
  ],
  "1/1": [
    mk("trig-ratio", "삼각비의 정의 — 맞은편·이웃한 변·빗변",
      { figure: figRight, text: "직각삼각형에서 한 예각의 크기가 정해지면 변의 비도 정해져요.", ask: "sin A는 어느 두 변의 비일까요?", options: ["맞은편 ÷ 빗변", "이웃한 변 ÷ 빗변", "맞은편 ÷ 이웃한 변"], answer: 0, why: "sin은 맞은편 변을 빗변으로 나눈 값이에요.", hint: "s는 맞은편" },
      [["drill", "trig-ratio", "삼각비의 정의 연습"]], [],
      { figure: figRight, terms: [["삼각비", "직각삼각형의 두 변의 비 — sin, cos, tan"]], facts: ["<b>sin A = 맞은편 ÷ 빗변</b>", "<b>cos A = 이웃한 변 ÷ 빗변</b>", "<b>tan A = 맞은편 ÷ 이웃한 변</b>", "모르는 변은 피타고라스의 정리로 먼저 구한다"] },
      "어느 각을 기준으로 하느냐에 따라 맞은편 변이 달라져요.",
      { prompt: "∠C = 90°인 직각삼각형 ABC에서 CA = 3, BC = 4일 때 sin A = □/AB. AB와 □는?", figure: figRight, steps: [{ ask: "AB = √(3² + 4²) =", answer: "5", unit: "", why: "빗변은 피타고라스의 정리로 구해요.", hint: "9 + 16" }, { ask: "sin A의 분자 (A의 맞은편 BC) =", answer: "4", unit: "", why: "sin A = 4/5예요.", hint: "BC" }] }, "c4-trig-ratio"),
    mk("trig-special", "특수각의 삼각비 — 30°, 45°, 60°",
      { text: "30°·60°·90°와 45°·45°·90° 삼각형의 변의 비를 기억해요.", ask: "sin 30°의 값은?", options: ["1/2", "√3/2", "1"], answer: 0, why: "짧은 변 1, 빗변 2이므로 1/2이에요.", hint: "1 : √3 : 2" },
      [["drill", "trig-special", "특수각의 삼각비 연습"]], [["c4g/special-triangle", "30°·60°·90° 삼각형의 변의 비 1 : √3 : 2"]],
      { terms: [["특수각", "삼각비의 값을 정확히 알 수 있는 각 30°, 45°, 60°"]], facts: ["sin 30° = 1/2, cos 30° = √3/2, tan 30° = √3/3", "sin 45° = cos 45° = √2/2, tan 45° = 1", "sin 60° = √3/2, cos 60° = 1/2, tan 60° = √3"] },
      "sin과 cos은 30°와 60°에서 서로 바뀌어요 — sin 30° = cos 60°.",
      { prompt: "sin 30° × cos 60° + tan 45°의 값은?", steps: [{ ask: "1/2 × 1/2 = 1/□에서 □ =", answer: "4", unit: "", why: "분모끼리 곱해요.", hint: "2 × 2" }, { ask: "1/4 + 1 = □/4에서 □ =", answer: "5", unit: "", why: "1 = 4/4예요.", hint: "1 + 4" }] }, "c4-trig-special")
  ],
  "1/2": [
    mk("trig-identity", "삼각비 사이의 관계 — sin²θ + cos²θ = 1",
      { text: "직각삼각형에서 sin과 cos의 제곱을 더하면 항상 1이에요.", ask: "sin θ = 3/5일 때 cos θ(0° < θ < 90°)는?", options: ["4/5", "3/5", "5/4"], answer: 0, why: "(3/5)² + cos²θ = 1이라 cos θ = 4/5예요.", hint: "3-4-5 삼각형" },
      [["drill", "trig-identity", "삼각비 사이의 관계 연습"]], [],
      { terms: [["항등식", "θ의 값과 상관없이 성립하는 식"]], facts: ["<b>sin²θ + cos²θ = 1</b>", "<b>tan θ = sin θ ÷ cos θ</b>", "(sin θ ± cos θ)² = 1 ± 2 sin θ cos θ", "tan θ + 1/tan θ = 1 ÷ (sin θ cos θ)"] },
      "(sin θ + cos θ)²을 전개하면 가운데 항이 2 sin θ cos θ예요.",
      { prompt: "sin θ + cos θ = 7/5일 때 sin θ cos θ는?", steps: [{ ask: "(7/5)² − 1 = □/25에서 □ =", answer: "24", unit: "", why: "49/25 − 25/25예요.", hint: "49 − 25" }, { ask: "2 sin θ cos θ = 24/25이므로 sin θ cos θ = □/25에서 □ =", answer: "12", unit: "", why: "반으로 나눠요.", hint: "24 ÷ 2" }] }, "c4-trig-identity")
  ],
  "1/3": [
    mk("trig-height", "삼각비의 활용 — 높이와 거리 구하기",
      { figure: figTower, text: "올려다본각이 정해지면 거리와 높이가 tan으로 이어져요.", ask: "거리 d에서 올려다본각이 45°면 높이는?", options: ["d", "2d", "d/2"], answer: 0, why: "tan 45° = 1이라 높이 = d예요.", hint: "tan 45°" },
      [["drill", "trig-height", "삼각비의 활용 연습"]], [],
      { figure: figTower, terms: [["올려다본각", "수평선과 시선이 이루는 각"]], facts: ["높이 = 거리 × <b>tan(올려다본각)</b>", "비탈길: 올라간 높이 = 길이 × sin(경사각)", "두 지점에서 잴 때는 높이를 h로 두고 두 거리를 h로 나타낸다"] },
      "눈높이를 더해야 하는 문제인지 확인해요.",
      { prompt: "탑에서 7 m 떨어진 곳에서 올려다본각이 60°일 때 높이는 □√3 m. □는?", figure: figTower, steps: [{ ask: "tan 60° = □√3에서 □ =", answer: "1", unit: "", why: "tan 60° = √3이에요.", hint: "√3" }, { ask: "높이 = 7 × √3 에서 □ =", answer: "7", unit: "", why: "거리 7에 √3을 곱해요.", hint: "7 × 1" }] }, "c4-trig-height"),
    mk("triangle-area-sin", "삼각형의 넓이 — 두 변과 끼인각",
      { figure: figTri, text: "높이를 모르면 sin으로 만들어 낼 수 있어요.", ask: "두 변 a, b와 끼인각 C일 때 넓이는?", options: ["½ab sin C", "½ab cos C", "ab sin C"], answer: 0, why: "높이 = b sin C라서 ½ × a × b sin C예요.", hint: "밑변 × 높이 ÷ 2" },
      [["drill", "triangle-area-sin", "두 변과 끼인각으로 넓이 연습"]], [],
      { figure: figTri, terms: [["끼인각", "두 변 사이의 각"]], facts: ["넓이 = <b>½ × a × b × sin C</b>", "둔각 C는 sin C = sin(180° − C)", "∠C = 90°이면 sin C = 1이라 두 변의 곱의 반"] },
      "끼인각이 아닌 각의 sin을 쓰면 안 돼요.",
      { prompt: "AB = 6, AC = 8, ∠A = 30°인 삼각형의 넓이는?", figure: figTri, steps: [{ ask: "6 × 8 ÷ 2 =", answer: "24", unit: "", why: "두 변의 곱의 반이에요.", hint: "48 ÷ 2" }, { ask: "sin 30° = 1/2를 곱해 24 × 1/2 =", answer: "12", unit: "", why: "넓이는 12예요.", hint: "24 ÷ 2" }] }, "c4-triangle-area-sin")
  ],
  "2/1": [
    mk("sine-law", "사인법칙 — 변과 맞은편 각의 sin은 비례",
      { figure: figTri, text: "삼각형에서 큰 각의 맞은편 변이 길어요.", ask: "a/sin A = b/sin B = c/sin C = 2R. R은 무엇일까요?", options: ["외접원의 반지름", "내접원의 반지름", "높이"], answer: 0, why: "사인법칙의 공통 비는 외접원의 지름이에요.", hint: "외접원" },
      [["drill", "sine-law", "사인법칙 연습"]], [],
      { figure: figTri, terms: [["외접원", "삼각형의 세 꼭짓점을 지나는 원"]], facts: ["<b>a/sin A = b/sin B = c/sin C = 2R</b>", "한 변과 두 각을 알면 나머지 변을 구한다", "한 변과 맞은편 각을 알면 외접원의 반지름 R = a ÷ (2 sin A)"] },
      "각과 변을 서로 맞은편끼리 짝지어요.",
      { prompt: "∠A = 30°, ∠B = 45°, BC = 8일 때 CA = □√2. □는?", figure: figTri, steps: [{ ask: "sin 45° ÷ sin 30° = (√2/2) ÷ (1/2) = □√2에서 □ =", answer: "1", unit: "", why: "√2/2 ÷ 1/2 = √2예요.", hint: "나눗셈" }, { ask: "CA = 8 × √2에서 □ =", answer: "8", unit: "", why: "BC에 비를 곱해요.", hint: "8 × 1" }] }, "c4-sine-law")
  ],
  "2/2": [
    mk("cosine-law", "코사인법칙 — 두 변과 끼인각으로 나머지 변",
      { figure: figTri, text: "끼인각이 90°면 피타고라스의 정리가 돼요.", ask: "∠C = 90°이면 c² = a² + b² − 2ab cos 90°에서 cos 90° =", options: ["0", "1", "−1"], answer: 0, why: "cos 90° = 0이라 c² = a² + b²예요.", hint: "직각" },
      [["drill", "cosine-law", "코사인법칙 연습"]], [],
      { figure: figTri, terms: [["코사인법칙", "삼각형의 세 변과 한 각 사이의 식"]], facts: ["<b>c² = a² + b² − 2ab cos C</b>", "세 변을 알면 <b>cos C = (a² + b² − c²) ÷ 2ab</b>", "cos 60° = 1/2, cos 120° = −1/2", "cos C가 음수이면 둔각"] },
      "뺄셈 앞의 부호에 조심해요 — cos 120°는 음수라 결국 더하게 돼요.",
      { prompt: "BC = 3, CA = 5, ∠C = 60°일 때 AB²의 값은?", figure: figTri, steps: [{ ask: "3² + 5² =", answer: "34", unit: "", why: "두 변의 제곱의 합이에요.", hint: "9 + 25" }, { ask: "AB² = 34 − 2 × 3 × 5 × 1/2 =", answer: "19", unit: "", why: "cos 60° = 1/2이에요.", hint: "34 − 15" }] }, "c4-cosine-law")
  ],
  "2/3": [
    mk("heron", "헤론의 공식 — 세 변만으로 넓이를",
      { figure: figTri, text: "세 변의 길이만 알아도 넓이를 구할 수 있어요.", ask: "세 변이 3, 4, 5인 삼각형의 s = (a + b + c) ÷ 2는?", options: ["6", "12", "5"], answer: 0, why: "(3 + 4 + 5) ÷ 2 = 6이에요.", hint: "둘레의 반" },
      [["drill", "heron", "헤론의 공식 연습"]], [],
      { figure: figTri, terms: [["헤론의 공식", "넓이 = √(s(s − a)(s − b)(s − c))"]], facts: ["s = (a + b + c) ÷ 2, <b>넓이 S = √(s(s − a)(s − b)(s − c))</b>", "내접원의 반지름 r = 2S ÷ (a + b + c)", "외접원의 반지름 R = abc ÷ 4S", "높이 = 2S ÷ 밑변"] },
      "s는 둘레의 반이에요 — 둘레 그대로 넣으면 틀려요.",
      { prompt: "세 변이 13, 14, 15인 삼각형의 넓이는?", figure: figTri, steps: [{ ask: "s = (13 + 14 + 15) ÷ 2 =", answer: "21", unit: "", why: "둘레의 반이에요.", hint: "42 ÷ 2" }, { ask: "넓이 = √(21 × 8 × 7 × 6) =", answer: "84", unit: "", why: "21 × 8 × 7 × 6 = 7056 = 84²이에요.", hint: "84 × 84" }] }, "c4-heron")
  ],
  "3/1": [
    mk("median", "파푸스의 중선정리 — 중선과 두 변",
      { figure: figMedian, text: "중선은 꼭짓점과 마주 보는 변의 중점을 이은 선분이에요.", ask: "M이 BC의 중점이면 BM과 BC의 관계는?", options: ["BC = 2BM", "BC = BM", "BM = 2BC"], answer: 0, why: "중점은 변을 반으로 나눠요.", hint: "반" },
      [["drill", "median", "파푸스의 중선정리 연습"]], [],
      { figure: figMedian, terms: [["중선", "꼭짓점과 마주 보는 변의 중점을 이은 선분"]], facts: ["<b>AB² + AC² = 2(AM² + BM²)</b>", "BM = BC ÷ 2", "AM²은 AB² + AC²에서 거꾸로 구한다"] },
      "BM은 BC가 아니라 BC의 반이에요.",
      { prompt: "삼각형 ABC에서 M은 BC의 중점, AM = 4, BM = 3일 때 AB² + AC²은?", figure: figMedian, steps: [{ ask: "AM² + BM² = 16 + 9 =", answer: "25", unit: "", why: "두 제곱의 합이에요.", hint: "16 + 9" }, { ask: "AB² + AC² = 2 × 25 =", answer: "50", unit: "", why: "2배예요.", hint: "25 × 2" }] }, "c4-median"),
    mk("stewart", "스튜어트의 정리 — 변 위의 점과 꼭짓점 사이",
      { figure: figMedian, text: "중선은 변을 1 : 1로 나눈 특별한 경우예요.", ask: "BP = PC일 때 스튜어트의 정리는 무엇이 될까요?", options: ["중선정리", "피타고라스의 정리", "사인법칙"], answer: 0, why: "P가 중점이 되기 때문이에요.", hint: "BP = PC" },
      [["drill", "stewart", "스튜어트의 정리 연습"]], [],
      { figure: figMedian, terms: [["내분", "선분 위에서 정한 비로 나누는 것"]], facts: ["BC 위의 점 P에서 BP = m, PC = n이면 <b>AB² × n + AC² × m = BC × (AP² + mn)</b>", "BC = m + n"] },
      "AB²에는 PC(n)를, AC²에는 BP(m)를 곱해요 — 엇갈려요.",
      { prompt: "BP = 2, PC = 1, AB = 4, AC = 5일 때 AP²은?", figure: figMedian, steps: [{ ask: "AC² × BP + AB² × PC = 25 × 2 + 16 × 1 =", answer: "66", unit: "", why: "엇갈려 곱해 더해요.", hint: "50 + 16" }, { ask: "AP² = 66 ÷ 3 − 2 × 1 =", answer: "20", unit: "", why: "BC = 3으로 나누고 mn을 빼요.", hint: "22 − 2" }] }, "c4-stewart")
  ],
  "3/2": [
    mk("shortest-path", "입체도형 겉면의 최단 거리 — 펼쳐서 곧게",
      { figure: figBox, text: "겉면을 따라 가는 길은 펼치면 직선이 가장 짧아요.", ask: "직육면체에서 두 면을 펼쳐 이을 때 두 점 사이의 거리를 구하려면?", options: ["피타고라스의 정리", "사인법칙", "중선정리"], answer: 0, why: "펼치면 직각삼각형이 생겨요.", hint: "직각삼각형" },
      [["drill", "shortest-path", "입체도형 최단 거리 연습"]], [],
      { figure: figBox, terms: [["전개도", "입체도형의 겉면을 펼친 그림"]], facts: ["직육면체: <b>d² = (두 모서리의 합)² + (나머지 모서리)²</b> — 세 경우 중 가장 작은 값", "원뿔: 옆면 부채꼴의 중심각 = 360° × 반지름 ÷ 모선", "한 바퀴 돌아 오는 최단 거리 = 부채꼴 양 끝을 잇는 선분"] },
      "한 가지만 구하지 말고 펼치는 방법 세 가지를 모두 비교해요.",
      { prompt: "가로 3, 세로 4, 높이 5인 직육면체에서 꼭짓점 A에서 가장 먼 꼭짓점 B까지 겉면을 따라 가는 가장 짧은 길이의 제곱은?", figure: figBox, steps: [{ ask: "(3 + 4)² + 5² =", answer: "74", unit: "", why: "가로와 세로를 이어 펼친 경우예요.", hint: "49 + 25" }, { ask: "(3 + 5)² + 4² =", answer: "80", unit: "", why: "가로와 높이를 이어 펼친 경우예요.", hint: "64 + 16" }, { ask: "(4 + 5)² + 3² =", answer: "90", unit: "", why: "세로와 높이를 이어 펼친 경우예요. 가장 작은 값은 74예요.", hint: "81 + 9" }] }, "c4-shortest-path")
  ],
  "3/3": [
    mk("solid-diagonal", "피타고라스의 정리와 입체도형 — 대각선·높이",
      { figure: figBox, text: "입체의 대각선은 바닥의 대각선 위에 직각삼각형을 한 번 더 세워 구해요.", ask: "정육면체의 한 모서리가 1이면 바닥 대각선의 길이는?", options: ["√2", "2", "√3"], answer: 0, why: "√(1² + 1²) = √2예요.", hint: "피타고라스" },
      [["drill", "solid-diagonal", "피타고라스의 정리와 입체도형 연습"]], [["c3/pythagoras-rearrange", "정사각형 둘을 하나로"]],
      { figure: figBox, terms: [["입체대각선", "한 꼭짓점에서 가장 먼 꼭짓점까지의 선분"]], facts: ["직육면체의 대각선 = <b>√(가로² + 세로² + 높이²)</b>", "정육면체: 한 모서리 × √3", "정사면체의 높이 = <b>한 모서리 × √6 ÷ 3</b>"] },
      "제곱을 모두 더한 뒤 마지막에 한 번만 제곱근을 씌워요.",
      { prompt: "가로, 세로, 높이가 2, 3, 6인 직육면체의 대각선은?", figure: figBox, steps: [{ ask: "2² + 3² + 6² =", answer: "49", unit: "", why: "세 제곱의 합이에요.", hint: "4 + 9 + 36" }, { ask: "대각선 = √49 =", answer: "7", unit: "", why: "7 × 7 = 49예요.", hint: "7 × 7" }] }, "c4-solid-diagonal")
  ]
};
