// 4과정 G2 「경우의 수와 확률」 권별 테스트 — 이 권의 유사문제 생성기로 한 번 뽑은 25문항(교재 문항을 옮기지 않음, 원장 2026-12-07 「g까지 완성」).
// 정답은 여기 두지 않는다(비공개 자리에만).
export const perPage = 4;
export const meta = { course: "4과정", book: "G2", title: "경우의 수와 확률" };
export const questions = [
  { number: 1, mathPrompt: true, prompt: "한 변이 9 cm인 정사각형 ABCD의 대각선 AC의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 2, mathPrompt: true, prompt: "사각형 ABCD의 두 대각선 AC, BD가 점 O에서 수직으로 만납니다. AB = 15, BC = 13, CD = 13일 때, DA²의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 3, mathPrompt: true, prompt: "좌표평면 위의 삼각형 ABC의 꼭짓점이 A(5, 3), B(8, 2), C(5, 6)일 때, 넓이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 4, mathPrompt: true, prompt: "한 변이 12 cm인 정삼각형의 넓이는 □√3 cm²입니다. □에 알맞은 수를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 5, mathPrompt: true, prompt: "넓이가 50 cm²인 삼각형 ABC의 변 BC 위의 점 D가 BD : DC = 1 : 4이고, 선분 AD 위의 점 E가 AE : ED = 3 : 2입니다. △BDE의 넓이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 6, mathPrompt: true, prompt: "한 변이 10 cm인 정삼각형의 높이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 7, mathPrompt: true, prompt: "사각형 ABCD의 두 대각선 AC, BD가 점 O에서 수직으로 만납니다. AB = 15, BC = 15, CD = 13일 때, DA²의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 8, mathPrompt: true, prompt: "5개의 지점 A, B, C, D, E를 잇는 도로망이 그림과 같습니다. 같은 지점을 두 번 이상 지나지 않고 A에서 E까지 가는 방법은 모두 몇 가지인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 9, mathPrompt: true, prompt: "한가운데 구역과 그것을 둘러싼 네 구역이 있고, 그림에서 선으로 이어진 두 구역은 서로 이웃합니다. 서로 다른 4가지 색 중에서 골라 칠하는데 이웃한 구역은 다른 색으로 칠합니다. (같은 색을 여러 번 써도 됩니다) 칠하는 방법은 모두 몇 가지인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 10, mathPrompt: true, prompt: "6명이 원탁에 둘러앉는 방법은 모두 몇 가지인가요? (돌려서 같아지는 것은 같은 방법입니다)", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 11, mathPrompt: true, prompt: "100원짜리 1개, 50원짜리 3개, 10원짜리 4개가 있습니다. 이 동전을 적당히 섞어서 지불할 수 있는 금액은 모두 몇 가지인가요? (0원은 뺍니다)", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 12, mathPrompt: true, prompt: "숫자 1, 2, 3, 5 중에서 서로 다른 3개를 골라 3자리 수를 만들어 작은 수부터 차례로 늘어놓습니다. 513은 몇 번째 수인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 13, mathPrompt: true, prompt: "숫자 6, 7을 여러 번 써서 만들 수 있는 세 자리 수를 모두 더하면 얼마인가요? (같은 숫자를 여러 번 써도 됩니다)", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 14, mathPrompt: true, prompt: "A, A, B, C, D, D를 모두 한 번씩 써서 일렬로 나열하는 방법은 모두 몇 가지인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 15, mathPrompt: true, prompt: "9명의 학생 중에서 반장 1명과 부반장 1명을 뽑는 방법의 수와 대표 2명을 뽑는 방법의 수의 차를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 16, mathPrompt: true, prompt: "x + y + z = 9를 만족하는 양의 정수 x, y, z의 순서쌍 (x, y, z)는 모두 몇 개인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 17, mathPrompt: true, prompt: "가로 5칸, 세로 4칸의 바둑판 모양 길에서 점 Q(A에서 오른쪽으로 1칸, 위로 3칸 간 곳)는 공사 중이라 지날 수 없습니다. A에서 B까지 오른쪽이나 위쪽으로만 가는 최단 경로는 모두 몇 가지인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 18, mathPrompt: true, prompt: "파스칼의 삼각형에서 위에서 7번째 줄(6행)의 왼쪽에서 3번째 수(2열)를 구하세요. (위에서 첫째 줄이 0행, 맨 왼쪽이 0열입니다)", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 19, mathPrompt: true, prompt: "A, A, B, B, C를 모두 한 번씩 써서 일렬로 나열할 때, A가 모두 B보다 앞에 오는 방법은 모두 몇 가지인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 20, mathPrompt: true, prompt: "주머니에 흰 공 3개, 검은 공 4개가 들어 있습니다. 공 1개를 꺼낼 때 흰 공일 확률을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 21, mathPrompt: true, prompt: "동전 3개를 동시에 던져 모두 앞면이 나오면 600원을 받고, 그렇지 않으면 아무것도 받지 못합니다. 받을 상금의 기대값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 22, mathPrompt: true, prompt: "주머니에 흰 공 6개, 검은 공 2개가 들어 있습니다. 공 1개를 꺼낼 때 흰 공일 확률을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 23, mathPrompt: true, prompt: "동전 3개를 동시에 던져 모두 앞면이 나오면 300원을 받고, 그렇지 않으면 아무것도 받지 못합니다. 받을 상금의 기대값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 24, mathPrompt: true, prompt: "주머니에 빨간 공 5개, 파란 공 2개가 들어 있습니다. 한꺼번에 2개를 꺼낼 때 두 공의 색이 같을 확률을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 25, mathPrompt: true, prompt: "제비 100개 중에 1000원짜리 1개, 200원짜리 6개가 들어 있고 나머지는 상금이 없습니다. 제비 1개를 뽑을 때 받을 상금의 기대값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } }
];
