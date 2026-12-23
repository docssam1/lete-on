// 4과정 A3 「제곱근·전개공식·인수분해·이차함수」 권별 테스트 — 이 권의 유사문제 생성기로 한 번 뽑은 25문항(교재 문항을 옮기지 않음, 원장 2026-12-07 「g까지 완성」).
// 정답은 여기 두지 않는다(비공개 자리에만).
export const perPage = 4;
export const meta = { course: "4과정", book: "A3", title: "제곱근·전개공식·인수분해·이차함수" };
export const questions = [
  { number: 1, mathPrompt: true, prompt: "16의 실수인 네제곱근을 a, 25의 제곱근 중 양수인 것을 b라 할 때, a × b의 값을 구하세요. (a는 양수)", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 2, mathPrompt: true, prompt: "√9.61 = 3.1일 때, √96100의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 3, mathPrompt: true, prompt: "1/(√1 + √2) + 1/(√2 + √3) + … + 1/(√8 + √9)의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 4, mathPrompt: true, prompt: "16의 실수인 네제곱근을 a, 64의 세제곱근 중 양수인 것을 b라 할 때, a + b의 값을 구하세요. (a는 양수)", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 5, mathPrompt: true, prompt: "√5.76 = 2.4일 때, √576 + √57600의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 6, mathPrompt: true, prompt: "1/(√3 + 1) + 1/(√3 − 1) = p√3/q (기약분수 꼴)일 때, p + q의 값을 구하세요. (q > 0)", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 7, mathPrompt: true, prompt: "81의 실수인 네제곱근을 a, 243의 다섯제곱근 중 양수인 것을 b라 할 때, a × b의 값을 구하세요. (a는 양수)", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 8, mathPrompt: true, prompt: "(4 − 1)(4 + 1)(4² + 1)(4⁴ + 1) + 1 = 4ⁿ일 때, n의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 9, mathPrompt: true, prompt: "a + b = 10, ab = 24일 때, a³ + b³의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 10, mathPrompt: true, prompt: "(3 − 1)(3 + 1)(3² + 1)(3⁴ + 1)(3⁸ + 1)(3¹⁶ + 1) + 1 = 3ⁿ일 때, n의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 11, mathPrompt: true, prompt: "a + b + c = 0, a² + b² + c² = 14, ab + bc + ca = −7일 때, a³ + b³ + c³ − 3abc의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 12, mathPrompt: true, prompt: "a + b + c = −2, ab + bc + ca = −3일 때, a² + b² + c²의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 13, mathPrompt: true, prompt: "x = 4 + √2일 때, x⁴ − 9x³ + 19x² + 10x − 43의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 14, mathPrompt: true, prompt: "x = 10, y = 3일 때, x² − y²의 값을 인수분해를 이용해 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 15, mathPrompt: true, prompt: "x⁴ − 4x² + 36을 (x² + ax + 6)(x² − ax + 6) (a > 0)로 인수분해할 때, x = 3에서 두 인수 가운데 큰 값은?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 16, mathPrompt: true, prompt: "x² − 5x + 4를 (x + p)(x + q)로 인수분해할 때, p² + q²의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 17, mathPrompt: true, prompt: "x⁴ − 2x² + 1을 (x² + ax + 1)(x² − ax + 1)으로 인수분해할 때, 양수 a의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 18, mathPrompt: true, prompt: "x² − 10x + 21을 (x + p)(x + q)로 인수분해할 때, p² + q²의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 19, mathPrompt: true, prompt: "x⁴ − 19x² + 9를 (x² + ax + 3)(x² − ax + 3)으로 인수분해할 때, 양수 a의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 20, mathPrompt: true, prompt: "평행한 두 직선 3x + 4y − 10 = 0과 3x + 4y − 20 = 0 사이의 거리를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 21, mathPrompt: true, prompt: "이차함수 y = 3x² − 18x + 23의 그래프가 y축과 만나는 점의 y좌표를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 22, mathPrompt: true, prompt: "이차방정식 x² + 2x + k = 0이 중근을 가질 때, 상수 k의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 23, mathPrompt: true, prompt: "점 (3, 1)에서 직선 3x + 4y − 28 = 0까지의 거리를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 24, mathPrompt: true, prompt: "이차함수 y = −2x² + 12x − 21의 그래프가 y축과 만나는 점의 y좌표를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 25, mathPrompt: true, prompt: "이차방정식 x² − 4x + k = 0이 서로 다른 두 실근을 갖도록 하는 자연수 k는 모두 몇 개인가요?", figure: () => "", answer: { label: "답", unit: "" } }
];
