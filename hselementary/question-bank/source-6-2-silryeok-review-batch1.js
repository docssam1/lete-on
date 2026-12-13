// 2026-12-13: unit 1 source-review addendum, batch 1 (first 25 locked items).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH1 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const items = [
    { sourceItemId: "6-2s-u1-e1-exploration", candidateTypeId: "6-2-u1-e1-exploration", verified: false, independent: true, handwriting: "unclear", contract: "multi-part-open-response", reason: "확인 필요: 여러 소문항 중 자유응답 필기와 최종 답 형식을 원문에서 확정하지 못했습니다." },
    { sourceItemId: "6-2s-u1-e1-example-2", candidateTypeId: "6-2-u1-e1-example-2", verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e1-example-3", candidateTypeId: "6-2-u1-e1-example-3", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e1-example-4", candidateTypeId: "6-2-u1-e1-example-4", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e1-mission-1", candidateTypeId: "6-2-u1-e1-mission-1", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e1-mission-2", candidateTypeId: "6-2-u1-e1-mission-2", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e1-mission-3", candidateTypeId: "6-2-u1-e1-mission-3", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e1-mission-4", candidateTypeId: "6-2-u1-e1-mission-4", verified: true, independent: true, handwriting: "match", contract: "ordered-list", reason: "" },
    { sourceItemId: "6-2s-u1-e1-mission-5", candidateTypeId: "6-2-u1-e1-mission-5", verified: false, independent: false, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 인쇄된 조건과 필기 풀이가 서로 맞지 않아 답을 확정할 수 없습니다." },
    { sourceItemId: "6-2s-u1-e1-mission-6", candidateTypeId: "6-2-u1-e1-mission-6", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e2-exploration", candidateTypeId: "6-2-u1-e2-exploration", verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 풀이에서 최종 답을 판독할 수 없습니다." },
    { sourceItemId: "6-2s-u1-e2-example-1", candidateTypeId: "6-2-u1-e2-example-1", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e2-example-2", candidateTypeId: "6-2-u1-e2-example-2", verified: false, independent: true, handwriting: "conflict", contract: "ordered-pair", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e2-example-3", candidateTypeId: "6-2-u1-e2-example-3", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e2-example-4", candidateTypeId: "6-2-u1-e2-example-4", verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e2-mission-1", candidateTypeId: "6-2-u1-e2-mission-1", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e2-mission-2", candidateTypeId: "6-2-u1-e2-mission-2", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e2-mission-3", candidateTypeId: "6-2-u1-e2-mission-3", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e2-mission-4", candidateTypeId: "6-2-u1-e2-mission-4", verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책에 서로 다른 필기 답이 있어 최종 답을 확정하지 못했습니다." },
    { sourceItemId: "6-2s-u1-e2-mission-5", candidateTypeId: "6-2-u1-e2-mission-5", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e2-mission-6", candidateTypeId: "6-2-u1-e2-mission-6", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e3-exploration", candidateTypeId: "6-2-u1-e3-exploration", verified: true, independent: true, handwriting: "match", contract: "multi-part", reason: "" },
    { sourceItemId: "6-2s-u1-e3-example-1", candidateTypeId: "6-2-u1-e3-example-1", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e3-example-2", candidateTypeId: "6-2-u1-e3-example-2", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e3-example-3", candidateTypeId: "6-2-u1-e3-example-3", verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 답과 풀이가 판독되지 않아 독립 계산과 대조할 수 없습니다." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 26,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 25,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 41,
    copyCandidateMismatches: 25,
    fixedOriginalItems: 25,
    fixedOriginalVerifiedItems: 17,
    verifiedCopiedItems: 1,
    lockedItems: 916,
    handwrittenAnswerMismatches: 5,
    handwrittenAnswerUnclear: 3
  };

  function apply() {
    const data = (root.HSE_SILRYEOK_DATA || []).find(entry => entry.semesterId === "6-2" && entry.book === "silryeok");
    if (!data) throw new Error("6-2 실력 원문 검수 addendum은 원문 유형 데이터 뒤에 불러와야 합니다.");
    const types = data.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 원문 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      if (type.copyOfTypeId !== review.candidateTypeId) throw new Error(`6-2 실력 copy 후보 연결이 달라졌습니다: ${review.sourceItemId}`);
      type.copyCandidateTypeId = type.copyOfTypeId;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.fixedOriginalRegistered = true;
      type.fixedOriginalVerified = review.verified;
      type.candidateMatchesSource = false;
      type.resultContract = review.contract;
      type.reviewReason = review.reason;
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});
