// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 13에서 확인한 고정 원문.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH13;
  if (!batch) throw new Error("6-2 실력 원문 13차 등록 전에 검수 묶음을 불러와야 합니다.");

  const items = [
    {
      sourceItemId: "6-2s-u2-e4-mission-2",
      prompt: `<p>어떤 수를 13.7로 나눈 몫은 1.26이고 나머지가 없다. 어떤 수를 13.7로 나눈 몫을 소수 첫째 자리까지 구할 때, 나머지는 얼마인가?</p>`,
      answer: "0.822",
      solution: `<p>어떤 수는 13.7 × 1.26 = 17.262이다. 몫을 소수 첫째 자리까지 구하면 1.2이므로 나머지는 17.262 − 13.7 × 1.2 = 0.822이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-mission-3",
      prompt: `<p>어떤 수를 2.9로 나누어 몫을 일의 자리까지 구했더니 몫은 5이고 나머지는 2.8이었다. 어떤 수를 4.2로 나눈 몫을 소수 첫째 자리까지 구하였을 때의 나머지를 구하여라.</p>`,
      answer: "0.08",
      solution: `<p>어떤 수는 2.9 × 5 + 2.8 = 17.3이다. 17.3 ÷ 4.2를 소수 첫째 자리까지 구하면 몫은 4.1이고, 나머지는 17.3 − 4.2 × 4.1 = 0.08이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-mission-4",
      prompt: `<p>다음 나눗셈의 몫이 소수 둘째 자리에서 나누어떨어지도록 하려면 나누어지는 수에 얼마를 더해야 하는지 가장 작은 수를 구하여라.</p><p>20.25 ÷ 3.3</p>`,
      answer: "0.012",
      solution: `<p>몫이 소수 둘째 자리에서 나누어떨어지는 수 중 20.25보다 큰 가장 가까운 나누어지는 수는 3.3 × 6.14 = 20.262이다. 20.262 − 20.25 = 0.012이므로 더해야 하는 가장 작은 수는 0.012이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-mission-5",
      prompt: `<p>어떤 수를 9로 나눈 몫을 일의 자리까지 구하였더니 몫은 18이고 나머지는 소수 두 자리 수였다. 어떤 수가 될 수 있는 수 중에서 가장 큰 수는 무엇인가?</p>`,
      answer: "170.99",
      solution: `<p>나머지가 소수 두 자리 수 중 가장 큰 수는 8.99이다. 따라서 어떤 수가 될 수 있는 수 중 가장 큰 수는 9 × 18 + 8.99 = 170.99이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e4-mission-6",
      prompt: `<p>어떤 수를 7.13으로 나누어 몫을 소수 둘째 자리까지 구하면 2.47이다. 몫을 소수 첫째 자리까지 구할 때, 나머지가 될 수 있는 수 중에서 가장 작은 수를 구하여라.</p>`,
      answer: "0.4991",
      solution: `<p>몫을 소수 첫째 자리까지 구하면 2.4이다. 따라서 나머지는 7.13 × (2.47 − 2.4) = 0.4991이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-exploration-1",
      prompt: `<p>어떤 자동차가 276.3km를 달리는 데 4시간 30분이 걸렸다. 이 자동차가 1km를 달리는 데 0.15L의 휘발유가 필요하다. 이 자동차가 27.63L의 휘발유를 사용하였다면, 몇 시간 동안 달린 셈인가?</p>`,
      answer: "3시간",
      solution: `<p>자동차의 빠르기는 276.3 ÷ 4.5 = 61.4km/h이다. 27.63L로 달린 거리는 27.63 ÷ 0.15 = 184.2km이다. 따라서 달린 시간은 184.2 ÷ 61.4 = 3시간이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-example-1",
      prompt: `<p>5분에 0.8mm씩 타는 양초가 있다. 이 양초의 처음 길이가 23.5cm이었을 때 몇 시간 몇 분 후 양초의 길이가 16.06cm가 되는지 구하여라.</p>`,
      answer: "7시간 45분",
      solution: `<p>양초의 길이 차는 23.5 − 16.06 = 7.44cm = 74.4mm이다. 걸리는 시간은 74.4 ÷ 0.8 × 5 = 465분이므로 7시간 45분이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-example-2",
      prompt: `<p>1.2L의 휘발유로 17.4km를 갈 수 있는 자동차가 있다. 휘발유 1L의 가격이 1480원일 때, 이 자동차가 348km를 가는 데 필요한 휘발유의 값은 얼마인가?</p>`,
      answer: "35520원",
      solution: `<p>348km를 가는 데 필요한 휘발유는 348 ÷ 17.4 × 1.2 = 24L이다. 휘발유 값은 24 × 1480 = 35520원이다.</p>`,
      resultContract: "single-value"
    }
  ];

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const item of items) {
    const review = batch.items.find(candidate => candidate.sourceItemId === item.sourceItemId);
    if (!review?.sourceReadable || !review.verified) throw new Error(`13차 검증 고정 원문을 찾지 못했습니다: ${item.sourceItemId}`);
    if (!item.answer || !item.solution) throw new Error(`검증된 원문에 정답·풀이가 없습니다: ${item.sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[item.sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: item.resultContract,
      sourceItemId: item.sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: true,
      handwrittenAnswerMatches: true,
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
