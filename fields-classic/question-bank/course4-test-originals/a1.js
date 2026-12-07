// 4과정 A1 「일차함수와 연립방정식」 권별 테스트 — 이 권의 유사문제 생성기로 한 번 뽑은 25문항(교재 문항을 옮기지 않음, 원장 2026-12-07 「g까지 완성」).
// 정답은 여기 두지 않는다(비공개 자리에만).
export const perPage = 4;
export const meta = { course: "4과정", book: "A1", title: "일차함수와 연립방정식" };
export const questions = [
  { number: 1, mathPrompt: true, prompt: "방정식 y = |x − 3| − 3의 그래프와 직선 y = −1로 둘러싸인 도형의 넓이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 2, mathPrompt: true, prompt: "방정식 |x + 4| = 5의 두 근의 곱을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 3, mathPrompt: true, prompt: "이차함수 y = −x² − 4의 그래프의 꼭짓점의 좌표를 (p, q)라 할 때, p + q의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 4, mathPrompt: true, prompt: "방정식 y = |x + 0| − 1의 그래프가 x축과 만나는 두 점 사이의 거리를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 5, mathPrompt: true, prompt: "부등식 |x + 1| ≤ 7을 만족하는 정수 x는 모두 몇 개인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 6, mathPrompt: true, prompt: "이차함수 y = x² + 8x + 11의 그래프의 축의 방정식이 x = k일 때, k의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 7, mathPrompt: true, prompt: "방정식 y = |x − 5| + 2의 그래프의 꺾이는 점(굴절점)의 좌표를 (p, q)라 할 때, p + q의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 8, mathPrompt: true, prompt: "일차함수 f(x) = −3x + 3에서 f(x + 3) − f(x)의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 9, mathPrompt: true, prompt: "2 ≤ x ≤ 4일 때, 일차함수 y = 3x + 2의 최댓값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 10, mathPrompt: true, prompt: "x절편이 5, y절편이 4인 일차함수 y = ax + b의 기울기 a를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 11, mathPrompt: true, prompt: "2 ≤ x ≤ 4일 때, 일차함수 y = 2x + 3의 최솟값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 12, mathPrompt: true, prompt: "두 점 (1, −1), (2, −4)를 지나는 직선이 y = ax + b일 때, a + b의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 13, mathPrompt: true, prompt: "0 ≤ x ≤ 3일 때, 일차함수 y = 4x − 6의 최솟값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 14, mathPrompt: true, prompt: "두 직선 y = 3x + 10, y = x + 4의 교점의 좌표를 (p, q)라 할 때, p + q의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 15, mathPrompt: true, prompt: "두 직선 y = −x + 2, y = 2x − 10과 y축으로 둘러싸인 삼각형의 넓이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 16, mathPrompt: true, prompt: "직선 (x − y − 3) + k(−2x − y + 0) = 0은 k의 값에 관계없이 항상 한 점 (x, y)를 지납니다. 이 점의 합 x + y의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 17, mathPrompt: true, prompt: "두 직선 y = −3x + 1, y = −x + 1의 교점의 좌표를 (p, q)라 할 때, p + q의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 18, mathPrompt: true, prompt: "세 점 A(5, −5), B(4, −5), C(10, −1)를 꼭짓점으로 하는 삼각형의 넓이를 꼭짓점 A를 지나는 직선이 이등분합니다. 이 직선이 변 BC와 만나는 점의 좌표를 (p, q)라 할 때, p + q의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 19, mathPrompt: true, prompt: "직선 (−2x + 2y + 0) + k(−x − y + 0) = 0은 k의 값에 관계없이 항상 한 점 (x, y)를 지납니다. 이 점의 곱 xy의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 20, mathPrompt: true, prompt: "연립방정식 x + 4y = 3, kx + 12y = t의 해가 무수히 많을 때, k + t의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 21, mathPrompt: true, prompt: "연립방정식 x − 2y − 3z = −5, 3x + 3y − 3z = −15, 2x + y − 2z = −8의 해를 (x, y, z)라 할 때, x + y + z의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 22, mathPrompt: true, prompt: "연립방정식 x + y = 6, kx − 2y = −8의 해가 없을 때, k의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 23, mathPrompt: true, prompt: "연립방정식 3x + y + z = 15, −2x − 2y + z = −10, x + 3y + 2z = 25의 해를 (x, y, z)라 할 때, x + y + z의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 24, mathPrompt: true, prompt: "연립방정식 x + 2y = 4, kx − 6y = t의 해가 무수히 많을 때, k + t의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 25, mathPrompt: true, prompt: "연립방정식 −x − 3y + 3z = 12, 2x + 3y + 3z = 0, x + 3y + 2z = −2의 해를 (x, y, z)라 할 때, x + y + z의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } }
];
