// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 4. 읽을 수 있는 원문만 등록하고 미확정 답은 비운다.
(function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const P = body => `<p>${body}</p>`;
  const originals = {
    "6-2s-u4-e5-example-3": {
      prompt: P(`은지는 사과와 배를 합하여 128개를 사고 12840원을 냈다. 산 사과와 배의 개수의 비는 7:9이고 사과와 배 한 개의 값의 비는 5:8이다. 사과 한 개의 값은 얼마인가?`),
      answer: "75원",
      solution: P(`사과와 배의 개수는 각각 128×7÷16=56개, 128×9÷16=72개이다. 사과 한 개와 배 한 개의 값의 비가 5:8이므로 사과 한 개의 값을 5, 배 한 개의 값을 8로 놓으면 전체 금액은 56×5+72×8=856이다. 12840÷856=15이므로 사과 한 개의 값은 5×15=75원이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e5-mission-2": {
      prompt: P(`세 수 가, 나, 다가 있다. 가:나=3:2이고, 나의 ${F(1, 4)}은 다의 ${F(3, 8)}과 같다. 세 수 가, 나, 다의 합이 262.5일 때, 나의 값을 구하여라.`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH28?.items.find(candidate => candidate.sourceItemId === sourceItemId);
    if (!review?.sourceReadable) throw new Error(`28차 원문 등록 전에 정확한 원문 판독을 확인해야 합니다: ${sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      ...item,
      sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review.independent === true,
      handwrittenAnswerMatches: review.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
