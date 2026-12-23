// 4과정 G3 「무리수와 삼각비」 권별 테스트 — 이 권의 유사문제 생성기로 한 번 뽑은 25문항(교재 문항을 옮기지 않음, 원장 2026-12-07 「g까지 완성」).
// 정답은 여기 두지 않는다(비공개 자리에만).
export const perPage = 4;
export const meta = { course: "4과정", book: "G3", title: "무리수와 삼각비" };
export const questions = [
  { number: 1, mathPrompt: true, prompt: "√(13 + 2√12) − √(13 − 2√12)의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 2, mathPrompt: true, prompt: "x + y = 5, xy = 2일 때, x³ + y³의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 3, mathPrompt: true, prompt: "√(16 + 2√63)를 간단히 하면 √a + √b (a > b)입니다. a − b의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 4, mathPrompt: true, prompt: "x + y = 7, xy = 1일 때, (x − y)²의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 5, mathPrompt: true, prompt: "√(13 + 2√42)를 간단히 하면 √a + √b (a > b)입니다. a − b의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 6, mathPrompt: true, prompt: "x + y = 6, xy = 1일 때, x² + y²의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 7, mathPrompt: true, prompt: "4/(√11 − √10)의 분모를 유리화하면 a√11 + b√10입니다. a + b의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 8, mathPrompt: true, prompt: "직각삼각형 ABC에서 ∠C = 90°, BC = 21, CA = 20, AB = 29입니다. sin A × cos A의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 9, mathPrompt: true, prompt: "0° < θ < 90°이고 sin θ + cos θ = 17/13일 때, tan θ + 1/tan θ의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 10, mathPrompt: true, prompt: "삼각형 ABC에서 AB = 12, AC = 5, ∠A = 45°일 때, 넓이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 11, mathPrompt: true, prompt: "cos 60° × cos 60° − sin 30°의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 12, mathPrompt: true, prompt: "탑에서 6 m 떨어진 곳에서 탑의 꼭대기를 올려다본 각이 30°입니다. (눈높이는 생각하지 않습니다) 탑의 높이는 □√3 m입니다. □에 알맞은 수를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 13, mathPrompt: true, prompt: "직각삼각형 ABC에서 ∠C = 90°, BC = 4, CA = 3, AB = 5입니다. sin A + cos A의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 14, mathPrompt: true, prompt: "삼각형 ABC에서 BC = 15, ∠A = 60°일 때, 외접원의 반지름 R에 대하여 R²의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 15, mathPrompt: true, prompt: "삼각형 ABC의 세 변이 BC = 6, CA = 25, AB = 29입니다. 외접원의 반지름을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 16, mathPrompt: true, prompt: "삼각형 ABC에서 BC = 5, CA = 4, ∠C = 60°일 때, AB²의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 17, mathPrompt: true, prompt: "삼각형 ABC에서 ∠A = 30°, ∠B = 45°, BC = 4일 때, CA²의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 18, mathPrompt: true, prompt: "삼각형 ABC의 세 변이 BC = 13, CA = 14, AB = 15입니다. 길이가 15인 변을 밑변으로 할 때의 높이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 19, mathPrompt: true, prompt: "삼각형 ABC에서 BC = 7, CA = 7, AB = 11일 때, cos C의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 20, mathPrompt: true, prompt: "삼각형 ABC에서 M은 변 BC의 중점이고 BC = 8, CA = 11, AB = 11입니다. AM²의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 21, mathPrompt: true, prompt: "모선의 길이가 12, 밑면의 반지름이 2인 원뿔이 있습니다. 모선 위의 한 점에서 출발해 옆면을 한 바퀴 돌아 처음 점으로 돌아오는 가장 짧은 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 22, mathPrompt: true, prompt: "삼각형 ABC에서 M은 변 BC의 중점이고 BC = 6, CA = 4, AB = 3입니다. AM²의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 23, mathPrompt: true, prompt: "가로 7, 세로 8, 높이 8인 직육면체의 한 꼭짓점 A에서 겉면을 따라 가장 멀리 있는 꼭짓점 B까지 가는 가장 짧은 길이를 d라 할 때, d²의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 24, mathPrompt: true, prompt: "삼각형 ABC에서 M은 변 BC의 중점입니다. AM = 3, BM = 6일 때, AB² + AC²의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 25, mathPrompt: true, prompt: "가로 5, 세로 2, 높이 2인 직육면체의 한 꼭짓점 A에서 겉면을 따라 가장 멀리 있는 꼭짓점 B까지 가는 가장 짧은 길이를 d라 할 때, d²의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } }
];
