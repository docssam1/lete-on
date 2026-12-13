// 2026-12-13: 6-2 실력 4단원 검수 묶음 6의 원문 고정 문항.
(function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const P = body => `<p>${body}</p>`;
  const sourceItemId = "6-2s-u4-e2-mission-6";
  const review = root.HSE_SILRYEOK_BATCH30?.items.find(item => item.sourceItemId === sourceItemId);
  if (!review?.sourceReadable || !review.verified || !review.independent || review.handwriting !== "match") {
    throw new Error(`30차 원문 등록 전에 원문·독립 계산·필기 답 일치를 확인해야 합니다: ${sourceItemId}`);
  }

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt: P(`신영이는 가지고 있던 돈의 ${F(3, 4)}을 쓰고, 지현이는 가지고 있던 돈의 ${F(2, 5)}를 썼더니 신영이와 지현이에게 남은 돈의 비가 7:3이었다. 신영이와 지현이가 처음에 가지고 있던 돈의 비를 간단한 자연수의 비로 나타내어라.`),
    answer: "28:5",
    solution: P(`처음에 가진 돈을 각각 □원, △원이라 하면 쓰고 남은 돈의 비는 (□×${F(1, 4)}):(△×${F(3, 5)})=7:3이다. 이를 정리하면 처음에 가진 돈의 비 □:△는 28:5이다.`),
    resultContract: "single-value",
    sourceItemId,
    sourceStructurePreserved: true,
    sourceExact: true,
    independentAnswerCalculated: true,
    handwrittenAnswerMatches: true,
    publisherAnswerVerified: false,
    officialAnswerVerified: false,
    automaticGrading: false
  };
})(typeof window !== "undefined" ? window : globalThis);
