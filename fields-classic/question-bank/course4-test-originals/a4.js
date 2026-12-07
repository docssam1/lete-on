// 4과정 A4 「이차방정식과 이차함수」 권별 테스트 — 이 권의 유사문제 생성기로 한 번 뽑은 25문항(교재 문항을 옮기지 않음, 원장 2026-12-07 「g까지 완성」).
// 정답은 여기 두지 않는다(비공개 자리에만).
export const perPage = 4;
export const meta = { course: "4과정", book: "A4", title: "이차방정식과 이차함수" };
export const questions = [
  { number: 1, mathPrompt: true, prompt: "이차방정식 x² + 7x + 12 = 0의 두 근의 차(큰 근 − 작은 근)를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 2, mathPrompt: true, prompt: "이차방정식 x² − 3x + 2 = 0의 두 근 중 작은 근을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 3, mathPrompt: true, prompt: "이차방정식 3x² − 3x − 6 = 0의 두 근 중 큰 근을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 4, mathPrompt: true, prompt: "이차방정식 x² − 3x − 4 = 0의 두 근 중 큰 근을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 5, mathPrompt: true, prompt: "이차방정식 3x² + 6x − 9 = 0의 두 근의 차(큰 근 − 작은 근)를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 6, mathPrompt: true, prompt: "이차방정식 2x² − 16x + 24 = 0의 두 근 중 큰 근을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 7, mathPrompt: true, prompt: "이차방정식 x² + 9x + 20 = 0의 두 근 중 작은 근을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 8, mathPrompt: true, prompt: "이차방정식 x² − 4x − 5 = 0의 두 근을 α, β라 할 때, α² + β²의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 9, mathPrompt: true, prompt: "이차방정식 x² + bx + c = 0을 푸는데, 갑은 b를 잘못 보고 풀어서 두 근 −3, 2를 얻었고, 을은 c를 잘못 보고 풀어서 두 근 −4, −1을 얻었습니다. 이 이차방정식의 바른 두 근 가운데 큰 근을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 10, mathPrompt: true, prompt: "x, y에 관한 이차식 x² − xy − 2y² + 9y + k가 두 직선을 나타내도록 하는 상수 k의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 11, mathPrompt: true, prompt: "x² − 2x − 15 = 0의 두 근을 α, β라 하자. 2α, 2β를 두 근으로 하고 x²의 계수가 1인 이차방정식을 x² + px + q = 0이라 할 때, p + q의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 12, mathPrompt: true, prompt: "실수 x, y가 x² + y² − 2x − 10y + 26 = 0을 만족할 때, xy의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 13, mathPrompt: true, prompt: "이차방정식 x² − 8x + 15 = 0의 두 근을 α, β라 할 때, (α − 1)(β − 1)의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 14, mathPrompt: true, prompt: "이차함수 y = −2x² − 6x + 8의 그래프가 y축과 만나는 점의 y좌표를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 15, mathPrompt: true, prompt: "이차함수 y = −x² − 5x − 4의 그래프가 y축과 만나는 점의 y좌표를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 16, mathPrompt: true, prompt: "이차함수 y = −x² + 1의 그래프의 꼭짓점의 y좌표를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 17, mathPrompt: true, prompt: "이차함수 y = x² − 6x + 8의 그래프가 x축과 만나는 두 점 사이의 거리를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 18, mathPrompt: true, prompt: "이차함수 y = 2x² − 2x − 12의 그래프가 y축과 만나는 점의 y좌표를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 19, mathPrompt: true, prompt: "이차함수 y = x² − 16의 그래프의 꼭짓점의 y좌표를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 20, mathPrompt: true, prompt: "−1 ≤ x ≤ 3에서 이차함수 y = −x² + 4x의 최솟값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 21, mathPrompt: true, prompt: "실수 x에 대하여 y = (8x² + 12x + 3) ÷ (x² + 1)의 최댓값을 구하세요. (힌트: (y − 8)x² − 12x + (y − 3) = 0이 실근을 가져요)", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 22, mathPrompt: true, prompt: "2 ≤ x ≤ 5에서 이차함수 y = −2x² + 12x − 23의 최댓값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 23, mathPrompt: true, prompt: "실수 x에 대하여 y = (2x² + 12x − 3) ÷ (x² + 1)의 최댓값을 구하세요. (힌트: (y − 2)x² − 12x + (y + 3) = 0이 실근을 가져요)", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 24, mathPrompt: true, prompt: "1 ≤ x ≤ 6에서 이차함수 y = 2x² − 8x + 7의 최댓값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 25, mathPrompt: true, prompt: "실수 x에 대하여 y = (x² + 12x − 4) ÷ (x² + 1)의 최댓값을 구하세요. (힌트: (y − 1)x² − 12x + (y + 4) = 0이 실근을 가져요)", figure: () => "", answer: { label: "답", unit: "" } }
];
