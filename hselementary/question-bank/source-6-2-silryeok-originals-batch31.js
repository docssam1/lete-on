// 2026-12-13: 6-2 실력 4단원 Mission 5의 인쇄 원문을 고정 등록한다.
(function (root) {
  "use strict";
  const sourceItemId = "6-2s-u4-e5-mission-5";
  const prompt = "<p>사탕과 초콜릿을 합하여 63개를 사고 13500원을 지불했다. 산 사탕 수와 초콜릿 수의 비는 5:2이고 사탕 5개의 가격과 초콜릿 4개의 가격이 같았다. 사탕 한 개의 가격은 얼마인지 구하여라.</p>";
  const solution = "<p>사탕과 초콜릿의 수의 비는 5:2이고 합이 63개이므로 사탕은 45개, 초콜릿은 18개이다. 사탕 한 개와 초콜릿 한 개의 가격의 비는 4:5이다. 두 종류의 값의 비는 45×4:18×5=2:1이다. 사탕 값은 13500×2÷3=9000원이고, 사탕 한 개의 가격은 9000÷45=200원이다.</p>";

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt,
    answer: "200원",
    solution,
    sourceItemId,
    sourceStructurePreserved: true,
    sourceExact: true,
    independentAnswerCalculated: true,
    handwrittenAnswerMatches: true,
    publisherAnswerVerified: false,
    officialAnswerVerified: false,
    automaticGrading: false,
    resultContract: "single-value"
  };
})(typeof window !== "undefined" ? window : globalThis);
