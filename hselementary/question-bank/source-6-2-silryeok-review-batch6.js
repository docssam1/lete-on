// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 6 (coverage 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH6 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const priorLocked = (root.HSE_SILRYEOK_BATCH5?.items || [])
    .filter(item => !item.verified)
    .map(item => ({ ...item }));
  if (priorLocked.length !== 18) throw new Error("6-2 실력 6차 묶음의 앞선 확인 필요 항목 18개를 찾지 못했습니다.");

  const newItems = [
    { sourceItemId: "6-2s-u1-practice-28-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-29-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: ㉡ 수도의 채움 시간이 필기 표시와 겹쳐 판독되지 않아 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-30-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-31-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "ordered-pair", reason: "확인 필요: 필기 표시와 겹친 첫 계산식의 인쇄 분수 구조를 판독할 수 없어 원문 대조와 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-32-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시와 겹친 인쇄식 일부를 판독할 수 없어 독립 계산을 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-33-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 최종 답을 판독할 수 없어 독립 계산과 대조를 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-34-original", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시와 겹친 분모의 첫 수를 판독할 수 없어 원문 대조와 독립 계산을 완료하지 못했습니다." }
  ];

  const items = [...priorLocked, ...newItems];
  const integrityPatch = {
    itemsDirectlyCompared: 100,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 94,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 65,
    fixedOriginalItems: 95,
    fixedOriginalVerifiedItems: 75,
    verifiedCopiedItems: 1,
    lockedItems: 858,
    handwrittenAnswerMismatches: 11,
    handwrittenAnswerUnclear: 13
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 6차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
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
