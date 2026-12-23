// 2026-12-13: 6-2 실력 3단원 원문 검수 묶음 4 (잠금 상위 25개 재검수).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH24 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const previous = root.HSE_SILRYEOK_BATCH23;
  if (!previous) throw new Error("6-2 실력 24차 검수 전에 23차 결과를 불러와야 합니다.");
  const heldSuffix = " 2026-12-13 묶음 4 재검수에서도 확인 필요를 해소하지 못해 잠금을 유지했습니다.";
  const items = previous.items.map(review => ({
    ...review,
    reason: `${review.reason}${heldSuffix}`
  }));

  const integrityPatch = {
    itemsDirectlyCompared: 207,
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
      throw new Error(`24차 검수 묶음의 항목 수 또는 중복 오류: ${items.length}`);
    }
    if (items.some(item => !item.sourceItemId.startsWith("6-2s-u3-")
      || item.sourceReadable !== false
      || item.verified
      || item.candidateTypeId !== null)) {
      throw new Error("24차 재검수 항목에서 Unit 3 범위·원문 판독 보류·copy 후보 없음 상태가 달라졌습니다.");
    }
    const previousIds = previous.items.map(item => item.sourceItemId);
    if (items.some((item, index) => item.sourceItemId !== previousIds[index])) {
      throw new Error("24차 재검수 항목의 coverage 순서가 달라졌습니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 24차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked) throw new Error(`24차 잠금 순서 또는 상태 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = false;
      type.fixedOriginalVerified = false;
      type.fixedOriginalOnly = false;
      type.sourceVerified = false;
      type.reviewLocked = true;
      type.reviewReason = review.reason;
      type.generationMode = "review-locked";
      type.verifiedVariantCount = 0;
      type.verifiedVariantTarget = 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = false;
      type.handwrittenAnswerMatches = false;
      type.answerVisualRequired = false;
      type.answerVisualStatus = "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});
