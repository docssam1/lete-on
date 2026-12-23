// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 5 (남은 잠금 순서 앞 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH5 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const items = [
    { sourceItemId: "6-2s-u1-e1-exploration", candidateTypeId: "6-2-u1-e1-exploration", verified: false, independent: true, handwriting: "unclear", contract: "multi-part-open-response", reason: "확인 필요: 자유응답 소문항의 답 형식을 책 필기만으로 확정할 수 없습니다." },
    { sourceItemId: "6-2s-u1-e1-example-2", candidateTypeId: "6-2-u1-e1-example-2", verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e1-mission-5", candidateTypeId: "6-2-u1-e1-mission-5", verified: false, independent: false, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 인쇄 조건과 책의 필기 풀이가 서로 맞지 않습니다." },
    { sourceItemId: "6-2s-u1-e2-exploration", candidateTypeId: "6-2-u1-e2-exploration", verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 최종 답을 판독할 수 없어 대조를 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-e2-example-2", candidateTypeId: "6-2-u1-e2-example-2", verified: false, independent: true, handwriting: "conflict", contract: "ordered-pair", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e2-example-4", candidateTypeId: "6-2-u1-e2-example-4", verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e3-example-3", candidateTypeId: "6-2-u1-e3-example-3", verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 답과 풀이를 판독할 수 없어 대조를 완료하지 못했습니다." },
    { sourceItemId: "6-2s-u1-e5-example-4", candidateTypeId: "6-2-u1-e5-example-4", verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산과 대조할 수 없습니다." },
    { sourceItemId: "6-2s-u1-e6-exploration", candidateTypeId: "6-2-u1-e6-exploration", verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e6-example-2", candidateTypeId: "6-2-u1-e6-example-2", verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-e6-example-3", candidateTypeId: "6-2-u1-e6-example-3", verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 필기 최종 답이 없어 독립 계산과 대조할 수 없습니다." },
    { sourceItemId: "6-2s-u1-e6-example-4", candidateTypeId: "6-2-u1-e6-example-4", verified: false, independent: true, handwriting: "unclear", contract: "ordered-list", reason: "확인 필요: 책에 필기 최종 답이 없어 독립 계산과 대조할 수 없습니다." },
    { sourceItemId: "6-2s-u1-e6-mission-4", candidateTypeId: "6-2-u1-e6-mission-4", verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 최종 답을 판독할 수 없어 독립 계산과 대조하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-1-original", candidateTypeId: null, verified: false, independent: true, handwriting: "conflict", contract: "multi-part", reason: "확인 필요: 여러 소문항의 책 필기 답 중 독립 계산과 일치하지 않는 항목이 있습니다." },
    { sourceItemId: "6-2s-u1-practice-5-original", candidateTypeId: null, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 수직선의 기호 위치를 확정할 수 없어 독립 계산과 필기 답을 대조하지 못했습니다." },
    { sourceItemId: "6-2s-u1-practice-7-original", candidateTypeId: null, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-9-original", candidateTypeId: null, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답이 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-13-original", candidateTypeId: null, verified: false, independent: true, handwriting: "conflict", contract: "ordered-list", reason: "확인 필요: 책의 필기 기호 순서가 독립 계산과 일치하지 않습니다." },
    { sourceItemId: "6-2s-u1-practice-21-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-22-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-23-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-24-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-25-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-26-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" },
    { sourceItemId: "6-2s-u1-practice-27-original", candidateTypeId: null, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "" }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 93,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 91,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 65,
    fixedOriginalItems: 92,
    fixedOriginalVerifiedItems: 74,
    verifiedCopiedItems: 1,
    lockedItems: 859,
    handwrittenAnswerMismatches: 10,
    handwrittenAnswerUnclear: 8
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 5차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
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
      type.fixedOriginalRegistered = true;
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
