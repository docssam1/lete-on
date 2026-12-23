// 4과정 A2 「부등식과 해석기하·농도·속력」 권별 테스트 — 이 권의 유사문제 생성기로 한 번 뽑은 25문항(교재 문항을 옮기지 않음, 원장 2026-12-07 「g까지 완성」).
// 정답은 여기 두지 않는다(비공개 자리에만).
export const perPage = 4;
export const meta = { course: "4과정", book: "A2", title: "부등식과 해석기하·농도·속력" };
export const questions = [
  { number: 1, mathPrompt: true, prompt: "부등식 |3x + 3| < 21의 해가 m < x < n일 때, n − m의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 2, mathPrompt: true, prompt: "x에 대한 부등식 (a − 5)x > 8의 해가 x < −4일 때, a의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 3, mathPrompt: true, prompt: "2 ≤ x ≤ 6, 2 ≤ y ≤ 4일 때, −2x + 2y의 최댓값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 4, mathPrompt: true, prompt: "부등식 |x − p| < q의 해가 1 < x < 7일 때, p + q의 값을 구하세요. (q > 0)", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 5, mathPrompt: true, prompt: "x에 대한 부등식 (a − 3)x > 6의 해가 x < −3일 때, a의 값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 6, mathPrompt: true, prompt: "0 ≤ x ≤ 2, −3 ≤ y ≤ 0일 때, 3x − y의 최댓값을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 7, mathPrompt: true, prompt: "부등식 |x − p| < q의 해가 0 < x < 6일 때, p + q의 값을 구하세요. (q > 0)", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 8, mathPrompt: true, prompt: "10%의 소금물 300 g에서 물을 증발시켜 25%의 소금물을 만들려고 합니다. 증발시켜야 하는 물은 몇 g인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 9, mathPrompt: true, prompt: "학생들이 긴 의자에 앉는데, 5명씩 앉으면 8명이 앉지 못하고, 7명씩 앉으면 마지막 의자에는 3명이 앉고 다른 의자는 모두 가득 찹니다. 학생은 모두 몇 명인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 10, mathPrompt: true, prompt: "6%의 소금물 400 g에서 물을 증발시켜 8%의 소금물을 만들려고 합니다. 증발시켜야 하는 물은 몇 g인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 11, mathPrompt: true, prompt: "학생들이 긴 의자에 앉는데, 5명씩 앉으면 10명이 앉지 못하고, 7명씩 앉으면 마지막 의자에는 1명이 앉고 다른 의자는 모두 가득 찹니다. 학생은 모두 몇 명인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 12, mathPrompt: true, prompt: "10%의 소금물 200 g에서 물을 증발시켜 20%의 소금물을 만들려고 합니다. 증발시켜야 하는 물은 몇 g인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 13, mathPrompt: true, prompt: "학생들이 긴 의자에 앉는데, 3명씩 앉으면 9명이 앉지 못하고, 5명씩 앉으면 마지막 의자에는 4명이 앉고 다른 의자는 모두 가득 찹니다. 학생은 모두 몇 명인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 14, mathPrompt: true, prompt: "금과 은으로 만든 합금의 무게가 공기 중에서 154 g입니다. 물속에서 금은 무게의 1/19이, 은은 무게의 1/10이 가벼워지고, 이 합금은 물속에서 10 g이 가벼워졌습니다. 합금 속 금의 무게는 몇 g인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 15, mathPrompt: true, prompt: "11%의 소금물 30 g이 든 그릇 A와 22%의 소금물 45 g이 든 그릇 B가 있습니다. 두 그릇에서 같은 양의 소금물을 퍼내어 서로 바꾸어 넣었더니 두 그릇의 농도가 같아졌습니다. 퍼낸 소금물의 양은 몇 g인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 16, mathPrompt: true, prompt: "A반 20명의 수학 평균이 59점이고 B반 12명의 수학 평균이 53점입니다. 두 반 전체 학생의 평균은 몇 점인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 17, mathPrompt: true, prompt: "금과 은으로 만든 합금의 무게가 공기 중에서 155 g입니다. 물속에서 금은 무게의 1/19이, 은은 무게의 1/10이 가벼워지고, 이 합금은 물속에서 11 g이 가벼워졌습니다. 합금 속 금의 무게는 몇 g인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 18, mathPrompt: true, prompt: "10%의 소금물 20 g이 든 그릇 A와 20%의 소금물 5 g이 든 그릇 B가 있습니다. 두 그릇에서 같은 양의 소금물을 퍼내어 서로 바꾸어 넣었더니 두 그릇의 농도가 같아졌습니다. 퍼낸 소금물의 양은 몇 g인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 19, mathPrompt: true, prompt: "A반 17명의 수학 평균이 61점이고 B반 19명의 수학 평균이 59점입니다. 두 반 전체 학생의 평균은 몇 점인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 20, mathPrompt: true, prompt: "집에서 학교까지 갈 때는 시속 12 km로, 올 때는 같은 길을 시속 3 km로 왔습니다. 왕복의 평균 속력은 시속 몇 km인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 21, mathPrompt: true, prompt: "둘레가 432 m인 호수의 한 지점에서 두 사람이 같은 방향으로 동시에 출발했습니다. 분속 88 m, 분속 40 m로 걸을 때 빠른 사람이 느린 사람을 처음 따라잡는 것은 몇 분 뒤인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 22, mathPrompt: true, prompt: "집에서 학교까지 갈 때는 시속 10 km로, 올 때는 같은 길을 시속 6 km로 왔더니 왕복에 모두 4시간이 걸렸습니다. 집에서 학교까지의 거리는 몇 km인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 23, mathPrompt: true, prompt: "둘레가 440 m인 호수의 한 지점에서 두 사람이 같은 방향으로 동시에 출발했습니다. 분속 77 m, 분속 37 m로 걸을 때 빠른 사람이 느린 사람을 처음 따라잡는 것은 몇 분 뒤인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 24, mathPrompt: true, prompt: "집에서 학교까지 갈 때는 시속 3 km로, 올 때는 같은 길을 시속 11 km로 왔습니다. 왕복의 평균 속력은 시속 몇 km인가요?", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 25, mathPrompt: true, prompt: "둘레가 630 m인 호수의 한 지점에서 두 사람이 서로 반대 방향으로 동시에 출발했습니다. 분속 43 m, 분속 27 m로 걸을 때 처음 만나는 것은 출발한 지 몇 분 뒤인가요?", figure: () => "", answer: { label: "답", unit: "" } }
];
