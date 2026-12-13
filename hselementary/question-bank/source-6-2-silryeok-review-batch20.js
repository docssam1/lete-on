// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 20 (잠금 순서 상위 25개 재검수).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH20 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const previous = root.HSE_SILRYEOK_BATCH19;
  if (!previous) throw new Error("6-2 실력 20차 검수는 19차 기록 뒤에 불러와야 합니다.");
  const expectedIds = [
    "6-2s-u2-e1-example-2",
    "6-2s-u2-e1-example-4",
    "6-2s-u2-e1-mission-1",
    "6-2s-u2-e1-mission-3",
    "6-2s-u2-e1-mission-4",
    "6-2s-u2-e1-mission-5",
    "6-2s-u2-e1-mission-6",
    "6-2s-u2-e2-mission-6",
    "6-2s-u2-e3-example-1",
    "6-2s-u2-e3-example-2",
    "6-2s-u2-e3-example-3",
    "6-2s-u2-e3-example-4",
    "6-2s-u2-e3-mission-1",
    "6-2s-u2-e3-mission-5",
    "6-2s-u2-e3-mission-6",
    "6-2s-u2-e4-example-1",
    "6-2s-u2-e4-example-3",
    "6-2s-u2-e6-example-1",
    "6-2s-u2-e6-example-2",
    "6-2s-u2-e6-example-3",
    "6-2s-u2-e6-example-4",
    "6-2s-u2-practice-3-original",
    "6-2s-u2-practice-7-original",
    "6-2s-u2-practice-8-original",
    "6-2s-u2-practice-9-original"
  ];
  const reconfirmed = " 2026-12-13 묶음 20 재검수에서도 확인 필요로 잠금을 유지했습니다.";
  const items = expectedIds.map((sourceItemId, index) => {
    const prior = previous.items[index];
    if (!prior || prior.sourceItemId !== sourceItemId || prior.verified) {
      throw new Error(`20차 잠금 재검수 순서 또는 확인 상태 오류: ${sourceItemId}`);
    }
    return { ...prior, reason: `${prior.reason}${reconfirmed}` };
  });
  if (previous.items.length !== 25 || items.length !== 25) {
    throw new Error(`20차 검수 묶음 항목 수 오류: ${items.length}`);
  }

  const integrityPatch = {
    itemsDirectlyCompared: 180,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 168,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 168,
    fixedOriginalVerifiedItems: 130,
    verifiedCopiedItems: 1,
    lockedItems: 803,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 29
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 20차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
