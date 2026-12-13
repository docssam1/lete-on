// 2026-12-13: 6-2 실력 18차 검수에서 원문과 독립 계산·필기 답이 일치한 확인학습만 등록한다.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH18;
  if (!batch) throw new Error("6-2 실력 원문 18차 등록 전에 검수 묶음을 불러와야 합니다.");

  const sourceItemId = "6-2s-u2-practice-6-original";
  const review = batch.items.find(item => item.sourceItemId === sourceItemId);
  if (!review?.sourceReadable || !review.verified || !review.independent || review.handwriting !== "match") {
    throw new Error(`18차 원문 등록 전 확인 상태가 올바르지 않습니다: ${sourceItemId}`);
  }

  const P = body => `<p>${body}</p>`;
  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt: P("다음에서 ㉠+㉡+㉢의 값을 구하여라.")
      + `<div style="display:block;width:max-content;max-width:100%;margin:.3em auto;padding:.25em .6em;border:1px solid #222;text-align:left;line-height:1.9">㉠ = 1.88 ÷ 0.47<br>㉡ = 18.8 ÷ 0.47<br>㉢ = 188 ÷ 0.47</div>`,
    answer: "444",
    solution: P("㉠=1.88÷0.47=4, ㉡=18.8÷0.47=40, ㉢=188÷0.47=400이다. 따라서 ㉠+㉡+㉢=4+40+400=444이다."),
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
