// 2026-12-13: 6-2 실력 3단원 원문 검수 묶음 2 (현재 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH22 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const previous = root.HSE_SILRYEOK_BATCH21;
  if (!previous) throw new Error("6-2 실력 22차 검수 전에 21차 결과를 불러와야 합니다.");
  const heldSuffix = " 이번 원문 재검수에서도 확인 필요를 해소하지 못해 잠금을 유지했습니다.";
  const items = previous.items.filter(review => !review.verified).map(review => ({
    ...review,
    reason: `${review.reason}${heldSuffix}`
  }));
  items.push({
    sourceItemId: "6-2s-u3-e3-example-3",
    candidateTypeId: null,
    sourceReadable: true,
    verified: true,
    independent: true,
    handwriting: "match",
    contract: "table",
    reason: "원문 지문·위에서 본 높이 도식·응답표 형식을 대조하고 각 쌓기나무의 노출 면 수를 독립 계산했습니다. 책의 필기 답과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."
  });

  const integrityPatch = {
    itemsDirectlyCompared: 206,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 170,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 170,
    fixedOriginalVerifiedItems: 132,
    verifiedCopiedItems: 1,
    lockedItems: 801,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 53
  };

  function apply() {
    if (items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25) {
      throw new Error(`22차 검수 묶음의 항목 수 또는 중복 오류: ${items.length}`);
    }
    if (items.slice(0, -1).some(item => item.sourceReadable !== false || item.verified)) {
      throw new Error("22차 재검수에서 이전에 판독 보류한 항목의 잠금 상태가 바뀌었습니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 22차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked) throw new Error(`22차 잠금 순서 또는 상태 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = review.verified;
      type.fixedOriginalOnly = review.verified;
      type.sourceVerified = review.verified;
      type.reviewLocked = !review.verified;
      type.reviewReason = review.reason;
      type.generationMode = review.verified ? "fixed-textbook-original" : "review-locked";
      type.verifiedVariantCount = review.verified ? 1 : 0;
      type.verifiedVariantTarget = review.verified ? 1 : 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = review.verified ? "" : "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});
