// 2026-12-13: 6-2 실력 1단원 8차 묶음의 직접 대조 원문.
(function (root) {
  "use strict";
  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const P = body => `<p>${body}</p>`;
  const sourceItemId = "6-2s-u1-practice-36-original";
  const review = root.HSE_SILRYEOK_BATCH8?.items.find(item => item.sourceItemId === sourceItemId);
  if (!review?.verified || review.sourceReadable !== true) {
    throw new Error("6-2 실력 확인학습 36번의 원문·정답 검증 상태가 확인되지 않았습니다.");
  }

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt: P(`단위분수 ${F(1, 3)}, ${F(1, 4)}, ${F(1, 5)}, ${F(1, 9)}을 단위분수 ${F(1, "㉠")}로 나눈 값이 모두 자연수가 되었다. 이때 ㉠의 값이 될 수 있는 가장 작은 수는 얼마인가?`),
    answer: "180",
    solution: P(`각 몫이 자연수가 되려면 ㉠은 각 단위분수의 분모로 나누어떨어져야 한다. 따라서 3, 4, 5, 9의 공배수 중 가장 작은 수를 구한다.`),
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
