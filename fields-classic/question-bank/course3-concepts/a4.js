// 3과정 A4 「하노이탑과 직선의 방정식」 개념 꾸러미(DESIGN-COURSE2.md 4절과 같은 꼴). 열쇠 「단원 번호(0부터)/차시(1부터)」.
// 설명·예제는 새로 지은 것이다(교재 문항·수·문장이 아니다). 대수 권이라 「따져 보기」 그림 논증은 두지 않는다.
import { svg, text, line, dot, P, INK, GREEN, SOFT, MARK, YELLOW } from "../course2-concepts/pack-kit.js?v=20261123b";

const C3 = (type) => [[type, "concept"], [type, "type"], [type, "advanced"]];
const box = (x, y, w, h, label, fill = SOFT, color = INK, size = 13) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` + text(x + w / 2, y + h / 2, label, { size, weight: 700, color });
const note = (y, t, color = GREEN, size = 12) => text(150, y, t, { size, color });

// 계단: 칸마다 오는 방법의 수
const figStairs = () => { let out = ""; [1, 2, 3, 5, 8, 13].forEach((v, i) => { out += `<rect x="${20 + i * 44}" y="${100 - i * 14}" width="44" height="${14 + i * 14}" fill="${i === 5 ? YELLOW : SOFT}" stroke="${INK}" stroke-width="1.4"/>` + text(42 + i * 44, 90 - i * 14, String(v), { size: 13, weight: 700, color: i === 5 ? MARK : INK }); });
  return svg(300, 140, out + note(132, "칸마다: 바로 아래 두 칸의 수를 더한다"), "계단 오르기"); };
const figHanoi = () => { let out = ""; [0, 1, 2].forEach((p) => { out += line(P(55 + p * 95, 30), P(55 + p * 95, 100), { width: 3 }); }); out += line(P(10, 100), P(290, 100), { width: 3 });
  [[70, 0], [54, 1], [38, 2]].forEach(([w, k]) => { out += `<rect x="${55 - w / 2}" y="${88 - k * 12}" width="${w}" height="11" rx="3" fill="${k === 0 ? YELLOW : SOFT}" stroke="${INK}" stroke-width="1.4"/>`; });
  return svg(300, 140, out + note(126, "n개 = (n − 1)개 옮김 × 2 + 1번 → 1, 3, 7, 15, …"), "하노이 탑"); };
const figUnit = () => svg(300, 120, text(150, 34, "1/4 − 1/5 = 1/20", { size: 16, weight: 700 }) + text(150, 66, "1/4 = 1/5 + 1/20", { size: 15 }) + note(100, "1/n − 1/(n + 1) = 1/(n × (n + 1))"), "단위분수");
const figPower = () => svg(300, 120, box(20, 20, 120, 34, "2³ × 2⁴") + text(150, 37, "=", { size: 18 }) + box(160, 20, 120, 34, "2⁷ = 128", YELLOW) + note(84, "같은 밑끼리 곱하면 지수를 더한다") + note(106, "(2³)² = 2⁶ — 거듭제곱의 거듭제곱은 곱한다", INK), "지수의 법칙");
const figFactor = () => svg(300, 120, box(20, 20, 120, 34, "x² + 7x + 12") + text(150, 37, "=", { size: 18 }) + box(160, 20, 120, 34, "(x + 3)(x + 4)", YELLOW) + note(84, "곱 12, 합 7인 두 수: 3과 4"), "인수분해");
const figValue = () => svg(300, 120, text(150, 32, "x : y = 2 : 3", { size: 16, weight: 700 }) + text(150, 62, "x = 2k,  y = 3k", { size: 15 }) + note(96, "k로 두고 넣으면 k가 약분되어 사라진다"), "식의 값");
const figEqualRatio = () => svg(300, 120, text(150, 32, "8/2 = 12/3 = 20/5 = 4", { size: 15, weight: 700 }) + text(150, 62, "(8 + 12 + 20) ÷ (2 + 3 + 5) = 4", { size: 14 }) + note(96, "분자끼리, 분모끼리 더해도 같은 값 — 가비의 리"), "가비의 리");
const figSection = () => { const A = P(40, 110), B = P(260, 20), Pp = P(40 + (260 - 40) / 3, 110 - 90 / 3); return svg(300, 140, line(A, B, { width: 2 }) + line(A, P(260, 110), { color: "#c9d6d0", dash: "4 3" }) + line(B, P(260, 110), { color: "#c9d6d0", dash: "4 3" }) + line(Pp, P(Pp.x, 110), { color: "#c9d6d0", dash: "4 3" })
  + dot(A, 4, INK) + dot(B, 4, INK) + dot(Pp, 4.4, MARK) + text(A.x - 12, A.y, "A", { size: 12, weight: 700 }) + text(B.x + 12, B.y, "B", { size: 12, weight: 700 }) + text(Pp.x - 6, Pp.y - 14, "P", { size: 12, weight: 700, color: MARK }) + note(132, "AP : PB = 1 : 2 → x, y 모두 1/3만큼 간 자리"), "내분점"); };
const figBisect = () => { const O = P(40, 110), A = P(190, 110), B = P(90, 30), M = P((A.x + B.x) / 2, (A.y + B.y) / 2); return svg(300, 140, `<polygon points="${O.x},${O.y} ${A.x},${A.y} ${B.x},${B.y}" fill="${SOFT}" stroke="${INK}" stroke-width="2"/>` + line(O, P(O.x + (M.x - O.x) * 1.3, O.y + (M.y - O.y) * 1.3), { color: MARK, width: 2 }) + dot(M, 4, MARK)
  + text(O.x - 10, O.y + 10, "O", { size: 12, weight: 700 }) + text(A.x + 10, A.y + 6, "A", { size: 12, weight: 700 }) + text(B.x - 4, B.y - 10, "B", { size: 12, weight: 700 }) + text(240, 50, "AB의 한가운데", { size: 11, color: MARK }) + note(132, "꼭짓점과 마주 보는 변의 한가운데를 잇는다"), "넓이 이등분"); };
const figRect = () => { const r = [P(70, 30), P(230, 30), P(230, 110), P(70, 110)], C = P(150, 70); return svg(300, 140, `<polygon points="${r.map((p) => `${p.x},${p.y}`).join(" ")}" fill="${SOFT}" stroke="${INK}" stroke-width="2"/>` + line(r[0], r[2], { color: "#c9d6d0", dash: "4 3" }) + line(r[1], r[3], { color: "#c9d6d0", dash: "4 3" }) + line(P(20, 120), P(280, 20), { color: MARK, width: 2 }) + dot(C, 4.4, MARK)
  + note(134, "가운데 점(대각선이 만나는 점)을 지나면 반으로 나뉜다"), "직사각형 이등분"); };

export const PACKS = {
  "0/1": [{
    id: "fibonacci", title: "계단 오르기와 피보나치 수열",
    recall: { figure: figStairs, text: "한 칸 또는 두 칸씩 오르면 셋째 칸까지는 (1, 1, 1), (1, 2), (2, 1) — 3가지예요.", ask: "둘째 칸까지 오르는 방법은?", options: ["2가지", "1가지", "3가지"], answer: 0, why: "(1, 1)과 (2)예요.", hint: "한 칸 두 번, 두 칸 한 번" },
    explore: [["drill", "fibonacci", "계단 오르기와 피보나치 수열 연습"]], proofs: [["c3a/fib-stairs", "계단 오르기와 앞의 두 수의 합"]],
    summary: {
      figure: figStairs,
      terms: [["피보나치 수열", "앞의 두 수를 더해 다음 수를 만드는 수열 1, 1, 2, 3, 5, 8, …"]],
      facts: ["n째 칸에는 (n − 1)째에서 한 칸, (n − 2)째에서 두 칸 올라 온다 → <b>방법의 수 = 앞의 두 수의 합</b>", "한 번에 세 칸까지 오를 수 있으면 앞의 세 수의 합", "밟을 수 없는 칸은 0으로 두고 이어 더한다", "n을 1과 2의 합으로 나타내는 방법(차례 다르면 다름)도 같은 수"]
    },
    pitfall: "모든 경우를 다 적으려 하지 마세요 — 칸마다 수를 적고 아래 두 칸을 더하면 빠짐없이 셉니다.",
    example: {
      prompt: "한 칸 또는 두 칸씩 오를 때 여섯째 칸까지 오르는 방법은 몇 가지인가요? (첫째 칸 1, 둘째 칸 2, 셋째 칸 3가지)",
      figure: figStairs,
      steps: [
        { ask: "넷째 칸까지 오르는 방법은?", answer: "5", unit: "가지", why: "2 + 3 = 5입니다.", hint: "둘째 + 셋째" },
        { ask: "다섯째 칸까지는?", answer: "8", unit: "가지", why: "3 + 5 = 8입니다.", hint: "셋째 + 넷째" },
        { ask: "여섯째 칸까지는?", answer: "13", unit: "가지", why: "5 + 8 = 13입니다.", hint: "넷째 + 다섯째" }
      ]
    },
    check: C3("c3-fibonacci-count")
  }],
  "0/2": [{
    id: "hanoi", title: "하노이 탑과 2배씩 느는 수의 합",
    recall: { figure: figHanoi, text: "원판 1개는 1번, 2개는 3번 옮기면 다른 기둥으로 옮길 수 있어요.", ask: "1 + 2 + 4의 값은?", options: ["7", "8", "6"], answer: 0, why: "1 + 2 + 4 = 7이에요.", hint: "차례로 더하기" },
    explore: [["drill", "hanoi", "하노이 탑과 2배씩 느는 수의 합 연습"]], proofs: [["c3a/doubling-sum", "2배씩 느는 수의 합"]],
    summary: {
      figure: figHanoi,
      terms: [["하노이 탑", "큰 원판을 작은 원판 위에 놓지 않고 한 번에 하나씩 옮기는 놀이"]],
      facts: ["n개를 옮기려면 (n − 1)개를 두 번 옮기고 맨 아래를 한 번 → <b>횟수 = 2의 n제곱 − 1</b>", "1 + 2 + 4 + ⋯ + 2의 n제곱 = 2의 (n + 1)제곱 − 1 — 합을 S로 두고 2S − S", "파스칼 삼각형 한 줄의 합도 1, 2, 4, 8, …로 2배씩", "반씩 색칠하면 남은 조각이 마지막 조각과 같아 합 = 1 − (마지막 조각)"]
    },
    pitfall: "2S − S를 할 때 지워지지 않고 남는 처음과 끝을 잘 보세요.",
    example: {
      prompt: "원판 다섯 개를 옮기는 데 적어도 몇 번 옮겨야 하나요? (원판 두 개는 3번)",
      figure: figHanoi,
      steps: [
        { ask: "원판 세 개는? (두 개 × 2 + 1)", answer: "7", unit: "번", why: "3 × 2 + 1 = 7입니다.", hint: "3 × 2 + 1" },
        { ask: "원판 네 개는?", answer: "15", unit: "번", why: "7 × 2 + 1 = 15입니다.", hint: "7 × 2 + 1" },
        { ask: "원판 다섯 개는?", answer: "31", unit: "번", why: "15 × 2 + 1 = 31 = 32 − 1입니다.", hint: "15 × 2 + 1" }
      ]
    },
    check: C3("c3-geometric-sum")
  }],
  "0/3": [{
    id: "unit-fraction", title: "단위분수와 부분분수",
    recall: { figure: figUnit, text: "분자가 1인 분수를 단위분수라고 해요.", ask: "1/2 − 1/3은?", options: ["1/6", "1/5", "1/1"], answer: 0, why: "3/6 − 2/6 = 1/6이에요.", hint: "통분" },
    explore: [["drill", "unit-fraction", "단위분수와 부분분수 연습"]], proofs: [["a5/telescoping", "부분분수로 나누면 가운데가 지워진다"]],
    summary: {
      figure: figUnit,
      terms: [["단위분수", "분자가 1인 분수"], ["부분분수", "1/(n(n + 1))을 1/n − 1/(n + 1)처럼 두 분수의 차로 나누기"]],
      facts: ["<b>1/n − 1/(n + 1) = 1/(n × (n + 1))</b> — 그래서 1/n = 1/(n + 1) + 1/(n(n + 1))", "1/(1×2) + 1/(2×3) + ⋯ 는 차로 바꾸면 가운데가 지워지고 처음과 끝만 남는다", "1/n = 1/a + 1/b(a ≤ b)이면 a는 n보다 크고 2n 이하"]
    },
    pitfall: "부분분수로 바꾼 뒤 지워지는 짝을 맞출 때 처음과 마지막 항을 빠뜨리지 마세요.",
    example: {
      prompt: "1/2 + 1/6 + 1/12 + 1/20을 부분분수로 바꾸어 계산하세요.",
      figure: figUnit,
      steps: [
        { ask: "1/20 = 1/(4 × 5) = 1/4 − 1/□에서 □는?", answer: "5", unit: "", why: "1/4 − 1/5 = 1/20입니다.", hint: "n과 n + 1" },
        { ask: "(1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + (1/4 − 1/5) = 1 − 1/□", answer: "5", unit: "", why: "가운데가 모두 지워집니다.", hint: "처음과 끝" },
        { ask: "값을 분수로 쓰면 □/5에서 □는?", answer: "4", unit: "", why: "1 − 1/5 = 4/5입니다.", hint: "5/5 − 1/5" }
      ]
    },
    check: C3("c3-unit-fraction")
  }],
  "1/1": [{
    id: "exponent-1", title: "지수의 법칙 1 — 곱셈과 나눗셈",
    recall: { figure: figPower, text: "2 × 2 × 2 = 2³(2의 세제곱)처럼 같은 수를 거듭 곱한 것을 거듭제곱이라고 해요.", ask: "2⁴의 값은?", options: ["16", "8", "6"], answer: 0, why: "2 × 2 × 2 × 2 = 16이에요.", hint: "2를 네 번 곱하기" },
    explore: [["drill", "exponent-1", "지수의 법칙 1 — 곱셈과 나눗셈 연습"]], proofs: [],
    summary: {
      figure: figPower,
      terms: [["지수", "거듭 곱한 횟수(2³의 3)"], ["밑", "거듭 곱하는 수(2³의 2)"]],
      facts: ["<b>같은 밑의 곱은 지수를 더한다</b>: 2³ × 2⁴ = 2⁷", "같은 밑의 나눗셈은 지수를 뺀다: 2⁷ ÷ 2³ = 2⁴", "2와 5를 짝지으면 10 — 2의 a제곱 × 5의 b제곱의 자릿수는 짝지은 10의 개수로", "거듭제곱의 일의 자리는 몇 개씩 되풀이된다(2: 2, 4, 8, 6)"]
    },
    pitfall: "2³ × 2⁴를 2¹²로 쓰지 마세요 — 지수는 곱하는 것이 아니라 더해요.",
    example: {
      prompt: "2³ × 2⁴를 계산하고, 2¹⁰ × 5⁸이 몇 자리 수인지 구하세요.",
      figure: figPower,
      steps: [
        { ask: "2³ × 2⁴ = 2의 몇 제곱?", answer: "7", unit: "", why: "3 + 4 = 7입니다.", hint: "지수 더하기" },
        { ask: "2⁷의 값은?", answer: "128", unit: "", why: "2를 일곱 번 곱하면 128입니다.", hint: "64 × 2" },
        { ask: "2¹⁰ × 5⁸ = 2² × 10⁸은 몇 자리 수?", answer: "9", unit: "자리", why: "4 뒤에 0이 8개 — 9자리입니다.", hint: "4 다음에 0이 몇 개?" }
      ]
    },
    check: C3("c3-exponent-law")
  }],
  "1/2": [{
    id: "exponent-2", title: "지수의 법칙 2 — 거듭제곱의 거듭제곱과 방정식",
    recall: { figure: figPower, text: "4 = 2², 8 = 2³, 9 = 3², 27 = 3³처럼 밑을 바꿀 수 있어요.", ask: "8을 2의 거듭제곱으로 나타내면?", options: ["2³", "2⁴", "2²"], answer: 0, why: "2 × 2 × 2 = 8이에요.", hint: "2를 몇 번 곱하면 8?" },
    explore: [["drill", "exponent-2", "지수의 법칙 2 — 거듭제곱의 거듭제곱과 방정식 연습"]], proofs: [],
    summary: {
      figure: figPower,
      terms: [["거듭제곱의 거듭제곱", "(2³)²처럼 거듭제곱을 다시 거듭제곱한 것"]],
      facts: ["<b>(2³)² = 2⁶</b> — 지수끼리 곱한다", "4의 c제곱 = (2²)의 c제곱 = 2의 2c제곱처럼 밑을 맞춘 뒤 지수를 비교", "3의 (x + 1)제곱 + 3의 x제곱은 3의 x제곱으로 묶어 3의 x제곱 × 4", "곱이 주어지면 소인수분해로 밑마다 지수를 맞춘다"]
    },
    pitfall: "2의 x제곱 + 2의 x제곱은 2의 2x제곱이 아니라 2 × 2의 x제곱 = 2의 (x + 1)제곱이에요.",
    example: {
      prompt: "3의 (x + 1)제곱 + 3의 x제곱 = 108을 만족하는 자연수 x를 구하세요.",
      figure: figPower,
      steps: [
        { ask: "3의 x제곱으로 묶으면 3의 x제곱 × □ = 108에서 □는?", answer: "4", unit: "", why: "3 + 1 = 4입니다.", hint: "3¹ + 1" },
        { ask: "3의 x제곱은?", answer: "27", unit: "", why: "108 ÷ 4 = 27입니다.", hint: "108 ÷ 4" },
        { ask: "x는?", answer: "3", unit: "", why: "27 = 3³입니다.", hint: "3을 몇 번 곱하면 27?" }
      ]
    },
    check: C3("c3-exponent-law")
  }],
  "2/1": [{
    id: "expand-factor", title: "식의 전개와 인수분해",
    recall: { figure: figFactor, text: "분배법칙: a(b + c) = ab + ac예요.", ask: "3(x + 4)를 전개하면?", options: ["3x + 12", "3x + 4", "x + 12"], answer: 0, why: "3 × x + 3 × 4예요.", hint: "괄호 안 모두에 곱하기" },
    explore: [["lab", "c3-area", "넓이로 보는 전개"]], proofs: [],
    summary: {
      figure: figFactor,
      terms: [["전개", "곱의 꼴을 합의 꼴로 풀기"], ["인수분해", "합의 꼴을 곱의 꼴로 묶기"]],
      facts: ["<b>(x + a)(x + b) = x² + (a + b)x + ab</b>", "인수분해: 곱이 ab, 합이 a + b인 두 수를 찾는다", "(a + b)(a − b) = a² − b² — 95 × 85 = 90² − 5²처럼 셈을 빠르게", "xy − ax − by = c는 양변에 ab를 더해 (x − b)(y − a) = c + ab로 묶어 자연수 해를 찾는다"]
    },
    pitfall: "부호를 조심하세요 — 곱이 양수이고 합이 음수면 두 수가 모두 음수예요.",
    example: {
      prompt: "x² + 7x + 12를 인수분해하세요.",
      figure: figFactor,
      steps: [
        { ask: "곱이 12, 합이 7인 두 수 중 작은 수는?", answer: "3", unit: "", why: "3 × 4 = 12, 3 + 4 = 7입니다.", hint: "12의 약수 짝" },
        { ask: "큰 수는?", answer: "4", unit: "", why: "(x + 3)(x + 4)입니다.", hint: "12 ÷ 3" },
        { ask: "확인: x = 1을 넣으면 (1 + 3)(1 + 4) = ?", answer: "20", unit: "", why: "1 + 7 + 12 = 20과 같습니다.", hint: "4 × 5" }
      ]
    },
    check: C3("c3-expand-factor")
  }],
  "2/2": [{
    id: "expression-value", title: "등식의 변형과 식의 값",
    recall: { figure: figValue, text: "x : y = 2 : 3이면 x = 2, y = 3이 아니어도 x = 2k, y = 3k로 둘 수 있어요.", ask: "x : y = 2 : 3이고 x = 8이면 y는?", options: ["12", "9", "11"], answer: 0, why: "k = 4라 y = 12예요.", hint: "8 = 2 × 4" },
    explore: [["drill", "expression-value", "등식의 변형과 식의 값 연습"]], proofs: [],
    summary: {
      figure: figValue,
      terms: [["등식의 변형", "한 문자에 관하여 푼 꼴로 바꾸기(y = …)"]],
      facts: ["비가 주어지면 <b>x = pk, y = rk</b>로 두고 넣으면 k가 약분된다", "ab = 1이면 b = 1/a — 1/(1 + b)의 분자·분모에 a를 곱해 같은 분모로", "x + 1/x = k이면 x² + 1/x² = k² − 2(곱셈 공식)", "한 문자에 관하여 풀 때는 그 문자만 남기고 나머지를 옮긴다"]
    },
    pitfall: "k를 약분하기 전에 분자·분모가 모두 k를 갖는지 확인하세요.",
    example: {
      prompt: "x : y = 2 : 3일 때 (x + y) ÷ (y − x)의 값을 구하세요.",
      figure: figValue,
      steps: [
        { ask: "x = 2k, y = 3k를 넣으면 분자 x + y = □k에서 □는?", answer: "5", unit: "", why: "2k + 3k = 5k입니다.", hint: "2 + 3" },
        { ask: "분모 y − x = □k에서 □는?", answer: "1", unit: "", why: "3k − 2k = k입니다.", hint: "3 − 2" },
        { ask: "값은?", answer: "5", unit: "", why: "5k ÷ k = 5입니다.", hint: "k 약분" }
      ]
    },
    check: C3("c3-expression-value")
  }],
  "2/3": [{
    id: "equal-ratio", title: "비례식과 가비의 리",
    recall: { figure: figEqualRatio, text: "2/4 = 3/6처럼 값이 같은 분수가 있어요.", ask: "2/4 = 3/6일 때 (2 + 3) ÷ (4 + 6)은?", options: ["1/2", "5/6", "2"], answer: 0, why: "5/10 = 1/2 — 같은 값이에요.", hint: "분자끼리, 분모끼리" },
    explore: [["drill", "equal-ratio", "비례식과 가비의 리 연습"]], proofs: [],
    summary: {
      figure: figEqualRatio,
      terms: [["가비의 리", "a/b = c/d = k이면 (a + c)/(b + d) = k"]],
      facts: ["분자 = 분모 × k이므로 <b>분자끼리 더한 것 = 분모끼리 더한 것 × k</b>", "같은 수를 곱해 더해도 그대로: (ma + nc)/(mb + nd) = k", "x/(y + z) = y/(z + x) = z/(x + y)이면 더해서 k = 1/2 — 단 x + y + z = 0이면 k = −1", "(x + y) : (y + z) : (z + x)가 주어지면 세 식을 더해 x + y + z부터"]
    },
    pitfall: "분모끼리 더한 것이 0이면 나눌 수 없어요 — 그때는 따로 따져야 해요.",
    example: {
      prompt: "a/2 = b/3 = c/5 = 4일 때 (a + b + c) ÷ 10의 값을 구하세요.",
      figure: figEqualRatio,
      steps: [
        { ask: "a는?", answer: "8", unit: "", why: "a = 2 × 4 = 8입니다.", hint: "분모 × 4" },
        { ask: "a + b + c는?", answer: "40", unit: "", why: "8 + 12 + 20 = 40입니다.", hint: "b = 12, c = 20" },
        { ask: "(a + b + c) ÷ (2 + 3 + 5)는?", answer: "4", unit: "", why: "40 ÷ 10 = 4 — 처음 값과 같습니다.", hint: "가비의 리" }
      ]
    },
    check: C3("c3-equal-ratio")
  }],
  "3/1": [{
    id: "section-point", title: "닮음과 내분점",
    recall: { figure: figSection, text: "선분을 1 : 2로 나누는 점은 전체의 1/3만큼 간 자리예요.", ask: "0과 9 사이를 1 : 2로 나누는 수는?", options: ["3", "6", "4.5"], answer: 0, why: "9 × 1/3 = 3이에요.", hint: "1/(1 + 2)" },
    explore: [["lab", "c3-section", "선분을 나누는 점"]], proofs: [],
    summary: {
      figure: figSection,
      terms: [["내분점", "선분 위에서 길이를 m : n으로 나누는 점"]],
      facts: ["x축·y축에 수선을 그으면 닮은 직각삼각형 — <b>x, y 모두 m/(m + n)만큼 간다</b>", "한가운데 점 = 두 좌표의 평균", "무게중심 = 세 꼭짓점 좌표의 평균(중선을 2 : 1로 나누는 점)", "원점을 지나는 선분 위의 점은 y : x가 늘 같다"]
    },
    pitfall: "x좌표와 y좌표를 따로 나누되, 같은 비율 m/(m + n)을 써야 해요.",
    example: {
      prompt: "A(1, 2), B(7, 8)을 이은 선분을 1 : 2로 나누는 점 P의 좌표를 구하세요.",
      figure: figSection,
      steps: [
        { ask: "A에서 B까지 x는 얼마나 변하나요?", answer: "6", unit: "", why: "7 − 1 = 6입니다.", hint: "x좌표의 차" },
        { ask: "P의 x좌표는?", answer: "3", unit: "", why: "1 + 6 × 1/3 = 3입니다.", hint: "1/3만큼" },
        { ask: "P의 y좌표는?", answer: "4", unit: "", why: "2 + 6 × 1/3 = 4 — P(3, 4)입니다.", hint: "y도 같은 비율" }
      ]
    },
    check: C3("c3-section-point")
  }],
  "3/2": [{
    id: "bisect-triangle", title: "직선의 방정식과 넓이 이등분",
    recall: { figure: figBisect, text: "밑변이 같고 높이가 같은 두 삼각형은 넓이가 같아요.", ask: "삼각형에서 꼭짓점과 마주 보는 변의 한가운데를 이으면 넓이는?", options: ["반으로 나뉜다", "1 : 2로 나뉜다", "알 수 없다"], answer: 0, why: "밑변이 반씩이고 높이가 같아요.", hint: "밑변 × 높이 ÷ 2" },
    explore: [["drill", "bisect-triangle", "직선의 방정식과 넓이 이등분 연습"]], proofs: [],
    summary: {
      figure: figBisect,
      terms: [["중선", "꼭짓점과 마주 보는 변의 한가운데를 잇는 선분"]],
      facts: ["<b>꼭짓점을 지나 넓이를 이등분하는 직선은 마주 보는 변의 한가운데를 지난다</b>", "원점을 지나는 직선 y = mx이면 m = (한가운데 점의 y) ÷ (x)", "기울기·한 점·두 점이 주어지면 A3에서 익힌 대로 직선의 방정식", "사다리꼴·사각형의 넓이는 좌표로 밑변·높이를 읽어 구한다"]
    },
    pitfall: "넓이를 이등분하는 직선이 꼭짓점을 지나지 않으면 이 방법을 그대로 쓸 수 없어요.",
    example: {
      prompt: "O(0, 0), A(6, 0), B(2, 8)인 삼각형 OAB의 넓이를 직선 y = mx가 이등분합니다. m은?",
      figure: figBisect,
      steps: [
        { ask: "변 AB의 한가운데 점의 x좌표는?", answer: "4", unit: "", why: "(6 + 2) ÷ 2 = 4입니다.", hint: "두 x의 평균" },
        { ask: "y좌표는?", answer: "4", unit: "", why: "(0 + 8) ÷ 2 = 4입니다.", hint: "두 y의 평균" },
        { ask: "m은?", answer: "1", unit: "", why: "4 ÷ 4 = 1입니다.", hint: "y ÷ x" }
      ]
    },
    check: C3("c3-area-bisect-line")
  }],
  "3/3": [{
    id: "bisect-rectangle", title: "직사각형의 넓이를 이등분하는 직선",
    recall: { figure: figRect, text: "직사각형의 두 대각선은 서로를 이등분해요.", ask: "꼭짓점 (0, 0), (4, 0), (4, 2), (0, 2)인 직사각형의 가운데 점은?", options: ["(2, 1)", "(4, 2)", "(1, 2)"], answer: 0, why: "대각선의 한가운데예요.", hint: "가로·세로의 반" },
    explore: [["drill", "bisect-rectangle", "직사각형의 넓이를 이등분하는 직선 연습"]], proofs: [["c3a/rect-center", "가운데 점을 지나는 직선"]],
    summary: {
      figure: figRect,
      terms: [["가운데 점", "두 대각선이 만나는 점"]],
      facts: ["<b>직사각형(평행사변형)의 넓이를 이등분하는 직선은 모두 가운데 점을 지난다</b>", "그래서 지나는 다른 한 점만 알면 직선이 정해진다", "두 직사각형을 함께 이등분하려면 두 가운데 점을 잇는다"]
    },
    pitfall: "가운데 점은 가로의 반, 세로의 반 — 꼭짓점의 좌표를 더해 2로 나누세요.",
    example: {
      prompt: "꼭짓점이 (0, 2), (4, 2), (4, 6), (0, 6)인 직사각형의 넓이를 원점을 지나는 직선 y = mx가 이등분합니다. m은?",
      figure: figRect,
      steps: [
        { ask: "가운데 점의 x좌표는?", answer: "2", unit: "", why: "(0 + 4) ÷ 2 = 2입니다.", hint: "가로의 반" },
        { ask: "y좌표는?", answer: "4", unit: "", why: "(2 + 6) ÷ 2 = 4입니다.", hint: "세로의 가운데" },
        { ask: "m은?", answer: "2", unit: "", why: "4 ÷ 2 = 2입니다.", hint: "y ÷ x" }
      ]
    },
    check: C3("c3-area-bisect-line")
  }]
};
