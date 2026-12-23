// 2026-12-13: 6-2 실력 3단원 원문 검수 묶음 3 (현재 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH23 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const previous = root.HSE_SILRYEOK_BATCH22;
  if (!previous) throw new Error("6-2 실력 23차 검수 전에 22차 결과를 불러와야 합니다.");
  const heldSuffix = " 이번 재검수에서도 확인 필요를 해소하지 못해 잠금을 유지했습니다.";
  const items = previous.items.filter(review => !review.verified).map(review => ({
    ...review,
    reason: `${review.reason}${heldSuffix}`
  }));
  items.push({
    sourceItemId: "6-2s-u3-e3-mission-1",
    candidateTypeId: null,
    sourceReadable: false,
    verified: false,
    independent: false,
    handwriting: "unclear",
    contract: "table",
    reason: "확인 필요: 새 Mission의 위에서 본 쌓기나무 높이 도식에 필기 표시가 겹쳐 인쇄된 칸별 수와 면 수별 응답표를 확정하지 못했습니다. 독립 계산·답 대조를 완료할 수 없어 원문 등록을 보류하고 출제 잠금을 유지합니다. 이번 재검수에서도 확인 필요를 해소하지 못해 잠금을 유지했습니다."
  });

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
    if (previous.items.filter(review => !review.verified).length !== 24
      || items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25) {
      throw new Error(`23차 검수 묶음의 항목 수 또는 중복 오류: ${items.length}`);
    }
    if (items.slice(0, -1).some(item => item.sourceReadable !== false || item.verified)) {
      throw new Error("23차 재검수에서 이전에 판독 보류한 항목의 잠금 상태가 바뀌었습니다.");
    }
    if (items.at(-1).sourceItemId !== "6-2s-u3-e3-mission-1" || items.at(-1).sourceReadable !== false) {
      throw new Error("23차 검수 묶음의 마지막 원문 위치 또는 판독 보류 상태가 다릅니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 23차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked) throw new Error(`23차 잠금 순서 또는 상태 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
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
