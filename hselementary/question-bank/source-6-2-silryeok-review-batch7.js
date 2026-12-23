// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 7 (현재 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH7 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const priorLocked = (root.HSE_SILRYEOK_BATCH6?.items || [])
    .filter(item => !item.verified)
    .map(item => ({ ...item }));
  if (priorLocked.length !== 24) throw new Error("6-2 실력 7차 묶음의 앞선 확인 필요 항목 24개를 찾지 못했습니다.");

  const newItems = [
    { sourceItemId: "6-2s-u1-practice-35-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" }
  ];

  const items = [...priorLocked, ...newItems];
  const integrityPatch = {
    itemsDirectlyCompared: 101,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 95,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 65,
    fixedOriginalItems: 96,
    fixedOriginalVerifiedItems: 76,
    verifiedCopiedItems: 1,
    lockedItems: 857,
    handwrittenAnswerMismatches: 11,
    handwrittenAnswerUnclear: 13
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 7차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      if (review.candidateTypeId) {
        const candidate = types.find(item => item.id === review.candidateTypeId);
        if (!candidate) throw new Error(`6-2 실력 copy 후보를 찾지 못했습니다: ${review.candidateTypeId}`);
        type.copyCandidateTypeId = review.candidateTypeId;
      } else {
        type.copyCandidateTypeId = null;
      }
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
