// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 14에서 확인한 고정 원문.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH14;
  if (!batch) throw new Error("6-2 실력 원문 14차 등록 전에 검수 묶음을 불러와야 합니다.");

  const items = [
    {
      sourceItemId: "6-2s-u2-e5-example-3",
      prompt: `<p>벽 1.5m²를 칠하는 데 페인트 3.15L가 필요하다. 같은 방법으로 73.5m²의 벽을 칠하기 위해서는 한 통에 2.7L가 들어있는 페인트를 적어도 몇 통 사야 하는지 구하여라.</p>`,
      answer: "58통",
      solution: `<p>1m²의 벽을 칠하는 데 페인트는 3.15 ÷ 1.5 = 2.1L 필요하다. 73.5m²의 벽에는 2.1 × 73.5 = 154.35L 필요하다. 154.35 ÷ 2.7 = 57.166…이므로 적어도 58통 사야 한다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-example-4",
      prompt: `<p>3분 15초 동안 54.6L의 물이 나오는 ㉮ 수도와 2분 30초 동안 38.1L의 물이 나오는 ㉯ 수도가 있다. ㉮ 수도와 ㉯ 수도에서 1분 동안 나오는 물의 양이 각각 일정할 때, 두 수도를 동시에 틀어서 280.35L의 물을 받으려면 몇 분 몇 초가 걸리는가?</p>`,
      answer: "8분 45초",
      solution: `<p>㉮ 수도는 1분에 54.6 ÷ 3.25 = 16.8L, ㉯ 수도는 1분에 38.1 ÷ 2.5 = 15.24L 나온다. 두 수도를 동시에 틀면 1분에 32.04L 나오므로 280.35 ÷ 32.04 = 8.75분, 즉 8분 45초이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-mission-1",
      prompt: `<p>민수는 걸어서 1시간 6분 동안 4.18km를 간다. 같은 빠르기로 45.29km를 가려면 약 몇 시간이 걸리는지 반올림하여 소수 첫째 자리까지 구하여라.</p>`,
      answer: "11.9시간",
      solution: `<p>1시간 6분은 1.1시간이다. 같은 빠르기로 45.29km를 가는 데 걸리는 시간은 45.29 ÷ (4.18 ÷ 1.1) = 11.918…시간이다. 반올림하여 소수 첫째 자리까지 나타내면 11.9시간이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-mission-2",
      prompt: `<p>달달 가게와 상큼 가게에서 똑같은 감귤음료를 팔고 있다. 감귤음료가 달달 가게에서는 0.8L당 920원이고, 상큼 가게에서는 0.75L당 870원이다. 2L의 감귤음료가 필요할 때 어느 가게에서 사는 것이 얼마나 더 싼지 구하여라.</p>`,
      answer: "달달 가게에서 20원 더 싸다.",
      solution: `<p>달달 가게의 1L 값은 920 ÷ 0.8 = 1150원이고, 상큼 가게의 1L 값은 870 ÷ 0.75 = 1160원이다. 2L를 살 때 값의 차이는 (1160 − 1150) × 2 = 20원이다. 따라서 달달 가게에서 사는 것이 20원 더 싸다.</p>`,
      resultContract: "multi-part"
    },
    {
      sourceItemId: "6-2s-u2-e5-mission-3",
      prompt: `<p>길이가 일정한 철근 1.24m의 무게는 32.24kg이다. 철근 1m의 값이 15000원이라면, 이 철근 66.04kg의 값을 구하여라.</p>`,
      answer: "38100원",
      solution: `<p>철근 1m의 무게는 32.24 ÷ 1.24 = 26kg이다. 66.04kg인 철근의 길이는 66.04 ÷ 26 = 2.54m이다. 값은 2.54 × 15000 = 38100원이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-mission-4",
      prompt: `<p>굵기가 일정한 전선 4.8m를 담은 상자의 무게를 재어 보니 9.76kg이었다. 전선은 1.3m 사용하고 남은 전선과 상자의 무게를 재어 보니 7.55kg이었다. 빈 상자의 무게는 몇 kg인가?</p>`,
      answer: "1.6kg",
      solution: `<p>사용한 전선 1.3m의 무게는 9.76 − 7.55 = 2.21kg이므로 전선 1m의 무게는 2.21 ÷ 1.3 = 1.7kg이다. 빈 상자의 무게는 9.76 − 1.7 × 4.8 = 1.6kg이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-mission-5",
      prompt: `<p>길이가 102m인 기차가 1971.9m인 터널을 완전히 통과하는 데 93초가 걸렸다. 이 기차가 같은 빠르기로 길이가 3500m인 터널을 완전히 통과하는 데 걸리는 시간은 몇 초인지 반올림하여 소수 둘째 자리까지 나타내어라.</p>`,
      answer: "161.52초",
      solution: `<p>기차가 93초 동안 간 거리는 1971.9 + 102 = 2073.9m이므로 빠르기는 2073.9 ÷ 93 = 22.3m/s이다. 길이가 3500m인 터널을 통과할 때 기차가 가는 거리는 3500 + 102 = 3602m이다. 걸리는 시간은 3602 ÷ 22.3 = 161.524…초이므로 반올림하여 소수 둘째 자리까지 나타내면 161.52초이다.</p>`,
      resultContract: "single-value"
    },
    {
      sourceItemId: "6-2s-u2-e5-mission-6",
      prompt: `<p>132.3L 들이 수조의 바닥에 구멍이 나서 3분에 2.4L의 물이 샌다고 한다. 비어 있는 이 수조에 6분 동안 19.2L의 물이 나오는 수도꼭지 ㉮와 3분 12초 동안 12.48L의 물이 나오는 수도꼭지 ㉯를 동시에 틀어서 물을 받으려고 한다. 수조를 가득 채우는 데 몇 분이 걸리겠는가?</p>`,
      answer: "21분",
      solution: `<p>㉮ 수도꼭지는 1분에 19.2 ÷ 6 = 3.2L, ㉯ 수도꼭지는 1분에 12.48 ÷ 3.2 = 3.9L의 물을 낸다. 1분 동안 채워지는 물은 3.2 + 3.9 − 2.4 ÷ 3 = 6.3L이다. 132.3 ÷ 6.3 = 21이므로 21분 걸린다.</p>`,
      resultContract: "single-value"
    }
  ];

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const item of items) {
    const review = batch.items.find(candidate => candidate.sourceItemId === item.sourceItemId);
    if (!review?.sourceReadable || !review.verified) throw new Error(`14차 검증 고정 원문을 찾지 못했습니다: ${item.sourceItemId}`);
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
