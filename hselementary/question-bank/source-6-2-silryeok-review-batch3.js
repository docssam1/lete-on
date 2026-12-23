// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 3 (coverage 잠금 순서 앞 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH3 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const items = [
    { sourceItemId: "6-2s-u1-e1-exploration", candidateTypeId: "6-2-u1-e1-exploration", verified: false, independent: true, handwriting: "unclear", contract: "multi-part-open-response", reason: "확인 필요: 자유응답 소문항은 필기만으로 응답 형식과 답을 확정하기 어렵습니다." },
    { sourceItemId: "6-2s-u1-e1-example-2", candidateTypeId: "6-2-u1-e1-example-2", verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 최종 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e1-mission-5", candidateTypeId: "6-2-u1-e1-mission-5", verified: false, independent: false, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 인쇄 조건과 필기 풀이가 서로 맞지 않아 유효한 답을 확정할 수 없습니다." },
    { sourceItemId: "6-2s-u1-e2-exploration", candidateTypeId: "6-2-u1-e2-exploration", verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 최종 답을 판독할 수 없어 대조를 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-e2-example-2", candidateTypeId: "6-2-u1-e2-example-2", verified: false, independent: true, handwriting: "conflict", contract: "ordered-pair", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e2-example-4", candidateTypeId: "6-2-u1-e2-example-4", verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e3-example-3", candidateTypeId: "6-2-u1-e3-example-3", verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 답과 풀이를 판독할 수 없어 대조를 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-e4-mission-6", candidateTypeId: "6-2-u1-e4-mission-6", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e5-exploration", candidateTypeId: "6-2-u1-e5-exploration", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e5-example-1", candidateTypeId: "6-2-u1-e5-example-1", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e5-example-2", candidateTypeId: "6-2-u1-e5-example-2", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e5-example-3", candidateTypeId: "6-2-u1-e5-example-3", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e5-example-4", candidateTypeId: "6-2-u1-e5-example-4", verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산 결과와 대조할 수 없습니다." },
    { sourceItemId: "6-2s-u1-e5-mission-1", candidateTypeId: "6-2-u1-e5-mission-1", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e5-mission-2", candidateTypeId: "6-2-u1-e5-mission-2", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e5-mission-3", candidateTypeId: "6-2-u1-e5-mission-3", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e5-mission-4", candidateTypeId: "6-2-u1-e5-mission-4", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e5-mission-5", candidateTypeId: "6-2-u1-e5-mission-5", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e5-mission-6", candidateTypeId: "6-2-u1-e5-mission-6", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e6-exploration", candidateTypeId: "6-2-u1-e6-exploration", verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e6-example-1", candidateTypeId: "6-2-u1-e6-example-1", verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-e6-example-2", candidateTypeId: "6-2-u1-e6-example-2", verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e6-example-3", candidateTypeId: "6-2-u1-e6-example-3", verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 필기 최종 답이 없어 독립 계산 결과와 대조할 수 없습니다." },
    { sourceItemId: "6-2s-u1-e6-example-4", candidateTypeId: "6-2-u1-e6-example-4", verified: false, independent: true, handwriting: "unclear", contract: "ordered-list", reason: "확인 필요: 책에 필기 최종 답이 없어 독립 계산 결과와 대조할 수 없습니다." },
    { sourceItemId: "6-2s-u1-e6-mission-1", candidateTypeId: "6-2-u1-e6-mission-1", verified: true, independent: true, handwriting: "match", contract: "multi-part", reason: "" }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 61,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 60,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 6,
    copyCandidateMismatches: 60,
    fixedOriginalItems: 60,
    fixedOriginalVerifiedItems: 48,
    verifiedCopiedItems: 1,
    lockedItems: 885,
    handwrittenAnswerMismatches: 6,
    handwrittenAnswerUnclear: 6
  };

  function apply() {
    const data = (root.HSE_SILRYEOK_DATA || []).find(entry => entry.semesterId === "6-2" && entry.book === "silryeok");
    if (!data) throw new Error("6-2 실력 3차 원문 검수는 교재 유형 데이터 뒤에 불러와야 합니다.");
    const types = data.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 원문 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      const candidateTypeId = type.copyOfTypeId || type.copyCandidateTypeId;
      if (candidateTypeId !== review.candidateTypeId) throw new Error(`6-2 실력 copy 후보 연결이 달라졌습니다: ${review.sourceItemId}`);
      type.copyCandidateTypeId = candidateTypeId;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.fixedOriginalRegistered = true;
      type.fixedOriginalVerified = review.verified;
      type.candidateMatchesSource = false;
      type.resultContract = review.contract;
      type.reviewReason = review.reason;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = review.handwriting === "match";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});
