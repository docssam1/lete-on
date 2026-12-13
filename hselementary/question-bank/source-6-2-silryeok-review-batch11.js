// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 11 (잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH11 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const verifiedReason = "원문 문장·수·단위·답 형식을 대조했고 독립 계산과 필기 답이 일치합니다. 원문 고정으로 등록했습니다. 공식 출판사 답안지는 미확인.";
  const verifiedCandidateMismatchReason = "원문 문장·수·단위·답 형식을 대조했고 독립 계산과 필기 답이 일치합니다. 심화 생성 후보가 원문과 달라 원문 고정으로 등록했습니다. 공식 출판사 답안지는 미확인.";
  const items = [
    { sourceItemId: "6-2s-u2-e1-exploration", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "multi-part", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e1-example-1", candidateTypeId: "6-2-u2-e1-example-1", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-choice", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e1-example-2", candidateTypeId: "6-2-u2-e1-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e1-example-3", candidateTypeId: "6-2-u2-e1-example-3", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e1-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 반올림 조건의 인쇄 숫자 일부를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." },
    { sourceItemId: "6-2s-u2-e1-mission-1", candidateTypeId: "6-2-u2-e1-mission-1", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "ordered-set", reason: "확인 필요: 보기 선택을 확정할 수 없어 독립 계산과 책의 필기 답을 대조하지 못했습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e1-mission-2", candidateTypeId: "6-2-u2-e1-mission-2", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e1-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 핵심 수치와 연산 기호를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." },
    { sourceItemId: "6-2s-u2-e1-mission-4", candidateTypeId: "6-2-u2-e1-mission-4", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e1-mission-5", candidateTypeId: "6-2-u2-e1-mission-5", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 나눗셈의 인쇄 숫자를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." },
    { sourceItemId: "6-2s-u2-e2-exploration", candidateTypeId: "6-2-u2-e2-exploration", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-example-1", candidateTypeId: "6-2-u2-e2-example-1", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-example-2", candidateTypeId: "6-2-u2-e2-example-2", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-example-3", candidateTypeId: "6-2-u2-e2-example-3", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e2-mission-1", candidateTypeId: "6-2-u2-e2-mission-1", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-mission-2", candidateTypeId: "6-2-u2-e2-mission-2", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-mission-3", candidateTypeId: "6-2-u2-e2-mission-3", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-mission-4", candidateTypeId: "6-2-u2-e2-mission-4", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-mission-5", candidateTypeId: "6-2-u2-e2-mission-5", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedCandidateMismatchReason },
    { sourceItemId: "6-2s-u2-e2-mission-6", candidateTypeId: "6-2-u2-e2-mission-6", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기 답에 서로 다른 수정 흔적이 있어 최종 답을 판독할 수 없습니다. 원문 고정 지문을 등록했고 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e3-exploration-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e3-exploration-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e3-exploration-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 128,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 118,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 82,
    fixedOriginalItems: 119,
    fixedOriginalVerifiedItems: 94,
    verifiedCopiedItems: 1,
    lockedItems: 839,
    handwrittenAnswerMismatches: 14,
    handwrittenAnswerUnclear: 19
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 11차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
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
