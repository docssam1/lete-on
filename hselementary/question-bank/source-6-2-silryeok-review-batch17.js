// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 17 (잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH17 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const previous = root.HSE_SILRYEOK_BATCH16;
  if (!previous) throw new Error("6-2 실력 17차 검수는 16차 기록 뒤에 불러와야 합니다.");
  const recheckedIds = [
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
    "6-2s-u2-e6-example-4"
  ];
  const reconfirmed = " 2026-12-13 묶음 17 재검수에서도 확인 필요로 잠금을 유지했습니다.";
  const priorItems = recheckedIds.map(sourceItemId => {
    const prior = previous.items.find(item => item.sourceItemId === sourceItemId);
    if (!prior || prior.verified) throw new Error(`17차 잠금 재검수 대상을 찾지 못했습니다: ${sourceItemId}`);
    return { ...prior, reason: prior.reason + reconfirmed };
  });
  const verifiedReason = "원문 PDF의 지문·수·연산 기호·답 형식을 대조했고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록했습니다. 공식 출판사 답안지는 미확인.";
  const practiceItems = [
    { sourceItemId: "6-2s-u2-practice-2-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-set", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-practice-3-original", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "ordered-set", reason: "확인 필요: 원문 지문·네 식의 독립 계산은 완료했으나 필기 최종 기호 순서를 확정할 수 없어 원문 고정 지문만 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u2-practice-4-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-set", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-practice-5-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "multiple-select", reason: verifiedReason }
  ];
  const items = [...priorItems, ...practiceItems];
  if (items.length !== 25) throw new Error(`17차 검수 묶음 항목 수 오류: ${items.length}`);

  const integrityPatch = {
    itemsDirectlyCompared: 177,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 166,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 167,
    fixedOriginalVerifiedItems: 129,
    verifiedCopiedItems: 1,
    lockedItems: 804,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 28
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 17차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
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
