// 2026-12-13: 6-2 실력 6단원 원문 검수 묶음 3의 판독 가능한 원문만 등록한다.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH39;
  if (!batch) throw new Error("6-2 실력 원문 39차 등록 전에 검수 묶음을 불러와야 합니다.");

  const P = body => `<p>${body}</p>`;
  const svg = (viewBox, label, body, width = 430) => `<svg viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${width}px;height:auto;display:block;margin:10px auto;font-family:inherit">${body}</svg>`;
  const entries = {
    "6-2s-u6-e3-mission-2": {
      prompt: P("축구공은 구 모양의 회전체이다. 축구공의 지름이 15cm일 때, 회전시킨 가장 작은 평면도형의 넓이를 구하여라. (원주율: 3.14)"),
      answer: "",
      solution: ""
    }
  };

  root.HSE_SILRYEOK_BATCH39_ORIGINALS = entries;
  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const review of batch.items) {
    if (review.sourceReadable === false) continue;
    const item = entries[review.sourceItemId] || root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
    if (!item) throw new Error(`39차 원문 지문을 찾지 못했습니다: ${review.sourceItemId}`);
    if (review.verified && (!item.answer || !item.solution)) throw new Error(`검증된 39차 원문에 정답·풀이가 없습니다: ${review.sourceItemId}`);
    if (!review.verified && (item.answer || item.solution)) throw new Error(`잠금 유지 문항에 답 또는 풀이가 노출됩니다: ${review.sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: review.contract,
      sourceItemId: review.sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review.independent,
      handwrittenAnswerMatches: review.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
