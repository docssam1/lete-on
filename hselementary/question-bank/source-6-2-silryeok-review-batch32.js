// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 8. 남은 잠금 상위 25개를 재대조한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH32 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const holdSuffix = " 2026-12-13 묶음 8 재검수에서도 확인 필요를 해소하지 못해 잠금을 유지했습니다.";
  const expectedPriorIds = [
    "6-2s-u4-e1-exploration", "6-2s-u4-e1-example-4", "6-2s-u4-e1-mission-6",
    "6-2s-u4-e2-exploration", "6-2s-u4-e2-example-3", "6-2s-u4-e2-example-4", "6-2s-u4-e2-mission-1",
    "6-2s-u4-e3-example-1", "6-2s-u4-e3-example-2", "6-2s-u4-e3-mission-1", "6-2s-u4-e3-mission-3", "6-2s-u4-e3-mission-6",
    "6-2s-u4-e4-exploration", "6-2s-u4-e4-example-1", "6-2s-u4-e4-example-3", "6-2s-u4-e4-example-4", "6-2s-u4-e4-mission-1", "6-2s-u4-e4-mission-2",
    "6-2s-u4-e5-exploration", "6-2s-u4-e5-example-2", "6-2s-u4-e5-example-4", "6-2s-u4-e5-mission-1", "6-2s-u4-e5-mission-2", "6-2s-u4-e5-mission-4"
  ];
  const previousUnresolved = (root.HSE_SILRYEOK_BATCH31?.items || [])
    .filter(item => !item.verified)
    .map(item => ({ ...item, reason: `${item.reason}${holdSuffix}` }));
  const items = [
    ...previousUnresolved,
    {
      sourceItemId: "6-2s-u4-e5-mission-6",
      candidateTypeId: null,
      sourceReadable: false,
      verified: false,
      independent: false,
      handwriting: "unclear",
      contract: null,
      reason: "확인 필요: PDF 47쪽 Mission 6의 비례 수치와 도형 점·선 표시가 필기와 겹쳐 원문 조건 및 그림을 확정하지 못했습니다. 고해상도 원본 재렌더에서도 분리되지 않아 원문 등록과 독립 계산·필기 답 대조를 보류하고 출제 잠금을 유지합니다." + holdSuffix
    }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 262,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 215,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 211,
    fixedOriginalVerifiedItems: 162,
    verifiedCopiedItems: 1,
    lockedItems: 771,
    handwrittenAnswerMismatches: 26,
    handwrittenAnswerUnclear: 68
  };

  function apply() {
    const expectedIds = [...expectedPriorIds, "6-2s-u4-e5-mission-6"];
    if (previousUnresolved.length !== 24 || previousUnresolved.some((item, index) => item.sourceItemId !== expectedPriorIds[index])) {
      throw new Error("32차 검수 묶음의 이전 미해결 항목 순서가 coverage와 다릅니다.");
    }
    if (items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25
      || items.some((item, index) => item.sourceItemId !== expectedIds[index])) {
      throw new Error(`32차 검수 묶음의 항목 수·중복·coverage 순서 오류: ${items.length}`);
    }
    if (items.some(item => item.verified) || items.filter(item => item.sourceReadable === false).length !== 14
      || items.some(item => item.candidateTypeId !== null)) {
      throw new Error("32차 검수는 잠금 유지·원문 판독·copy 후보 상태를 확인해야 합니다.");
    }

    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 32차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`32차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = false;
      type.fixedOriginalOnly = false;
      type.sourceVerified = false;
      type.reviewLocked = true;
      type.reviewReason = review.reason;
      type.generationMode = "review-locked";
      type.verifiedVariantCount = 0;
      type.verifiedVariantTarget = 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});