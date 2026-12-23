// 4과정 G4 「원과 비례」 권별 테스트 — 이 권의 유사문제 생성기로 한 번 뽑은 25문항(교재 문항을 옮기지 않음, 원장 2026-12-07 「g까지 완성」).
// 정답은 여기 두지 않는다(비공개 자리에만).
export const perPage = 4;
export const meta = { course: "4과정", book: "G4", title: "원과 비례" };
export const questions = [
  { number: 1, mathPrompt: true, prompt: "원의 일부인 활꼴에서 현의 길이가 40이고 활꼴의 높이(현의 중점에서 호까지의 거리)가 10입니다. 이 원의 반지름을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 2, mathPrompt: true, prompt: "사각형 ABCD가 한 원에 외접하고 AB = 8, BC = 5, CD = 12입니다. DA의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 3, mathPrompt: true, prompt: "반지름이 25인 원의 중심 O에서 현 AB까지의 거리가 24입니다. 현 AB의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 4, mathPrompt: true, prompt: "삼각형 ABC의 내접원이 세 변과 만납니다. AB = 8, BC = 9, CA = 5일 때, 꼭짓점 A에서 접점까지의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 5, mathPrompt: true, prompt: "원의 중심 O에서 길이가 12인 현 AB까지의 거리가 8입니다. 이 원의 반지름을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 6, mathPrompt: true, prompt: "사각형 ABCD가 원에 외접하고 AB + CD = 24입니다. 이 사각형의 둘레를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 7, mathPrompt: true, prompt: "원의 일부인 활꼴에서 현의 길이가 24이고 활꼴의 높이(현의 중점에서 호까지의 거리)가 4입니다. 이 원의 반지름을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 8, mathPrompt: true, prompt: "반지름이 10, 2인 두 원의 공통외접선에서 두 접점 사이의 거리가 6입니다. 두 원의 중심 사이의 거리를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 9, mathPrompt: true, prompt: "원에 내접하는 사각형 ABCD에서 변 AB의 연장선과 변 DC의 연장선이 점 P에서 만납니다. ∠A = 84°, ∠D = 61°일 때 ∠P의 크기를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 10, mathPrompt: true, prompt: "반지름이 15인 원 밖의 점 P에서 원에 그은 접선의 길이가 20입니다. 점 P에서 원의 중심까지의 거리를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 11, mathPrompt: true, prompt: "원 안에서 두 현 AC, BD가 점 P에서 만납니다. 호 AB의 크기가 98°, 호 CD의 크기가 114°일 때 ∠APB의 크기를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 12, mathPrompt: true, prompt: "원 밖의 점 P에서 원에 접선을 그어 접점을 T라 하고, 점 P를 지나는 할선이 원과 만나는 점을 A, B라 합니다. (PA < PB) PA = 9, PB = 16일 때, PT의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 13, mathPrompt: true, prompt: "반지름이 5, 10인 두 원의 중심 사이의 거리가 17입니다. 이 두 원의 공통내접선에서 두 접점 사이의 거리를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 14, mathPrompt: true, prompt: "원 안의 점 P에서 두 현 AB, CD가 만납니다. PA = 12, PB = 7, PC = 3일 때, PD의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 15, mathPrompt: true, prompt: "AD // BC인 등변사다리꼴 ABCD가 원에 내접하고 AB = CD = 7, AD = 2, BC = 10입니다. 대각선 AC의 길이의 제곱을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 16, mathPrompt: true, prompt: "원 위의 호 AB의 중점을 M이라 하고, 점 M을 지나는 직선이 현 AB와 만나는 점을 C, 원과 다시 만나는 점을 D라 합니다. MA = 4, MC = 2일 때, MD의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 17, mathPrompt: true, prompt: "원 안의 점 P에서 두 현 AB, CD가 만납니다. PA = 10, PB = 4, PC = 4일 때, PD의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 18, mathPrompt: true, prompt: "정삼각형 ABC가 원에 내접하고 점 P는 호 BC(점 A를 포함하지 않는 호) 위의 점입니다. PB = 8, PC = 9일 때, PA의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 19, mathPrompt: true, prompt: "원 위의 호 AB의 중점을 M이라 하고, 점 M을 지나는 직선이 현 AB와 만나는 점을 C, 원과 다시 만나는 점을 D라 합니다. MA = 12, MC = 8일 때, MD의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 20, mathPrompt: true, prompt: "수열 4, 6, 12, 22, 36, ⋯ 에서 이웃한 두 항의 차를 차례로 쓰면 등차수열을 이룹니다. 이 수열의 7번째 항을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 21, mathPrompt: true, prompt: "바둑돌을 정육각형 모양으로 한 변에 n개씩의 수를 n = 1, 2, 3, 4일 때 차례로 세면 1, 7, 19, 37입니다. 같은 규칙으로 n = 14일 때의 수를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 22, mathPrompt: true, prompt: "1/(1 × 2) + 1/(2 × 3) + 1/(3 × 4) + ⋯ + 1/(7 × 8)의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 23, mathPrompt: true, prompt: "수열 3, 5, 8, 12, 17, ⋯ 에서 이웃한 두 항의 차를 차례로 쓰면 등차수열을 이룹니다. 이 수열에서 47은 몇 번째 항인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 24, mathPrompt: true, prompt: "성냥개비로 정삼각형을 한 줄로 n개 이어 붙인 모양의 성냥개비의 수를 n = 1, 2, 3, 4일 때 차례로 세면 3, 5, 7, 9입니다. 같은 규칙으로 n = 9일 때의 수를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 25, mathPrompt: true, prompt: "1/(1 × 2) + 1/(2 × 3) + 1/(3 × 4) + ⋯ + 1/(12 × 13)의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } }
];
