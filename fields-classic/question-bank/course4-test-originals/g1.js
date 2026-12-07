// 4과정 G1 「삼각형의 성질과 닮음」 권별 테스트 — 이 권의 유사문제 생성기로 한 번 뽑은 25문항(교재 문항을 옮기지 않음, 원장 2026-12-07 「g까지 완성」).
// 정답은 여기 두지 않는다(비공개 자리에만).
export const perPage = 4;
export const meta = { course: "4과정", book: "G1", title: "삼각형의 성질과 닮음" };
export const questions = [
  { number: 1, mathPrompt: true, prompt: "점 O는 삼각형 ABC의 외심이고 호 AB : 호 BC : 호 CA = 11 : 9 : 10입니다. ∠BAC의 크기를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 2, mathPrompt: true, prompt: "원 O의 두 현 AB, CD의 연장선이 점 P에서 만납니다. ∠AOC = 84°, ∠BOD = 34°일 때, ∠BPD의 크기를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 3, mathPrompt: true, prompt: "점 G는 삼각형 ABC의 무게중심이고 M은 변 BC의 중점입니다. GM = 4cm일 때, AM의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 4, mathPrompt: true, prompt: "직선 l은 원의 접선이고 점 T는 접점입니다. 현 TA와 접선이 이루는 각이 44°일 때, 호 TA를 제외한 원 위의 점 B에 대하여 ∠TBA의 크기를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 5, mathPrompt: true, prompt: "선분 AB는 원 O의 지름입니다. A에서 그은 현 AC와 B에서 그은 현 BD가 점 P에서 만나고 ∠COD = 32°일 때, ∠APB의 크기를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 6, mathPrompt: true, prompt: "AD ∥ BC인 사다리꼴 ABCD에서 E, F는 각각 변 AB, DC의 중점입니다. AD = 12cm, BC = 22cm일 때, EF의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 7, mathPrompt: true, prompt: "원이 사각형 ABCD의 네 변에 모두 접합니다. BC = 6cm, CD = 6cm, DA = 7cm일 때, AB의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 8, mathPrompt: true, prompt: "삼각형 ABC의 내접원이 변 BC, CA, AB와 만나는 점을 각각 D, E, F라 합니다. AF = 6cm, BD = 2cm, CE = 4cm일 때, 삼각형 ABC의 둘레의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 9, mathPrompt: true, prompt: "삼각형 ABC의 외심을 O, 내심을 I라 합니다. ∠BOC : ∠BIC = 1 : 1일 때, ∠A의 크기를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 10, mathPrompt: true, prompt: "삼각형 ABC에서 AB = 14cm, BC = 15cm, CA = 16cm입니다. 내심 I를 지나 BC에 평행한 직선이 AB, AC와 만나는 점을 각각 P, Q라 할 때, 선분 PQ의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 11, mathPrompt: true, prompt: "점 I는 삼각형 ABC의 내심이고 ∠A = 58°입니다. ∠BIC의 크기를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 12, mathPrompt: true, prompt: "∠B = 90°인 직각삼각형 ABC에 원 I가 내접합니다. BC = 8cm이고 내접원의 반지름이 3cm, 삼각형 ABC의 넓이가 60cm²일 때, 둘레의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 13, mathPrompt: true, prompt: "삼각형 ABC의 내접원이 변 BC, CA, AB와 만나는 점을 각각 D, E, F라 합니다. AF = 3cm, BD = 6cm, CE = 3cm일 때, 삼각형 ABC의 둘레의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 14, mathPrompt: true, prompt: "원 밖의 점 P에서 원에 접선 PT와 할선 PAB를 그었습니다. (T는 접점, A는 P에 가까운 교점) PT = 6cm, PA = 3cm일 때, AB의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 15, mathPrompt: true, prompt: "∠A = 90°인 직각삼각형 ABC에서 꼭짓점 A에서 변 BC에 내린 수선의 발을 H라 합니다. AB = 156cm, AC = 65cm, BC = 169cm일 때, AH의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 16, mathPrompt: true, prompt: "원 밖의 점 P에서 원에 접선 PT와 할선 PAB를 그었습니다. (T는 접점, A는 P에 가까운 교점) PT = 8cm, PA = 4cm일 때, AB의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 17, mathPrompt: true, prompt: "∠A = 90°인 직각삼각형 ABC에서 꼭짓점 A에서 변 BC에 내린 수선의 발을 H라 합니다. BH = 18cm, HC = 32cm일 때, AH의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 18, mathPrompt: true, prompt: "원 밖의 점 P에서 원에 접선 PT와 할선 PAB를 그었습니다. (T는 접점, A는 P에 가까운 교점) PA = 8cm, AB = 10cm일 때, PT의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 19, mathPrompt: true, prompt: "∠A = 90°인 직각삼각형 ABC에서 꼭짓점 A에서 변 BC에 내린 수선의 발을 H라 합니다. BH = 18cm, HC = 32cm일 때, AB의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 20, mathPrompt: true, prompt: "AD ∥ BC인 사다리꼴 ABCD에서 E, F는 각각 변 AB, DC의 중점입니다. AD = 12cm, BC = 18cm일 때, EF의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 21, mathPrompt: true, prompt: "삼각형 ABC의 무게중심이 G(6, 2)이고 B(8, 0), C(8, 6)일 때, 점 A의 x좌표를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 22, mathPrompt: true, prompt: "AD ∥ BC인 사다리꼴 ABCD에서 변 AB, DC의 중점을 지나는 선분 EF가 대각선 AC, BD와 만나는 점을 각각 X, Y라 합니다. AD = 8cm, BC = 20cm일 때, XY의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 23, mathPrompt: true, prompt: "좌표평면 위의 삼각형 ABC의 세 꼭짓점이 A(1, 0), B(9, 1), C(8, 8)일 때, 무게중심 G의 x좌표와 y좌표의 합을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 24, mathPrompt: true, prompt: "AD ∥ BC인 사다리꼴 ABCD에서 ∠B + ∠C = 90°이고 AD = 6cm, BC = 10cm입니다. E, F가 각각 AD, BC의 중점일 때, 선분 EF의 길이를 구하세요.", figure: () => "", answer: { label: "답", unit: "" } },
  { number: 25, mathPrompt: true, prompt: "좌표평면 위의 삼각형 ABC의 세 꼭짓점이 A(3, 0), B(6, 3), C(3, 9)일 때, 무게중심 G의 x좌표와 y좌표의 합을 구하세요.", figure: () => "", answer: { label: "답", unit: "" } }
];
