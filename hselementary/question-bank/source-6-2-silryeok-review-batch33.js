// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 9. 고해상도 원본과 구조 비교를 재검수한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH33 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const holdSuffix = " 2026-12-13 묶음 9 고해상도 원본·구조 비교 재검수에서도 확인 필요가 해소되지 않아 잠금을 유지했습니다.";
  const expectedIds = [
    "6-2s-u4-e1-exploration", "6-2s-u4-e1-example-4", "6-2s-u4-e1-mission-6",
    "6-2s-u4-e2-exploration", "6-2s-u4-e2-example-3", "6-2s-u4-e2-example-4", "6-2s-u4-e2-mission-1",
    "6-2s-u4-e3-example-1", "6-2s-u4-e3-example-2", "6-2s-u4-e3-mission-1", "6-2s-u4-e3-mission-3", "6-2s-u4-e3-mission-6",
    "6-2s-u4-e4-exploration", "6-2s-u4-e4-example-1", "6-2s-u4-e4-example-3", "6-2s-u4-e4-example-4", "6-2s-u4-e4-mission-1", "6-2s-u4-e4-mission-2",
    "6-2s-u4-e5-exploration", "6-2s-u4-e5-example-2", "6-2s-u4-e5-example-4", "6-2s-u4-e5-mission-1", "6-2s-u4-e5-mission-2", "6-2s-u4-e5-mission-4", "6-2s-u4-e5-mission-6"
  ];
  const priorItems = root.HSE_SILRYEOK_BATCH32?.items || [];
  const items = priorItems.map(item => ({ ...item, reason: `${item.reason}${holdSuffix}` }));
  const integrityPatch = root.HSE_SILRYEOK_BATCH32?.integrityPatch;

  function apply() {
    if (!integrityPatch || items.length !== 25 || items.some((item, index) => item.sourceItemId !== expectedIds[index])
      || items.some(item => item.verified || item.candidateTypeId !== null)
      || items.filter(item => item.sourceReadable === false).length !== 14) {
      throw new Error("33차 고해상도 재검수의 coverage 순서·잠금·원문 판독 상태가 다릅니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 33차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId || type.copyCandidateTypeId) {
        throw new Error(`33차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      }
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
