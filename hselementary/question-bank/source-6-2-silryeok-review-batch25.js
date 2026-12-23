// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 1. 미확정 항목은 답을 공개하지 않고 잠근다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH25 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";
  const releasedReason = "원문 문장·수·단위·응답 형식을 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const items = [
    { sourceItemId: "6-2s-u4-e1-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 학생 필기와 선 표시가 지문 및 비례식의 일부 기호·수를 가려 정확한 전사와 응답 형식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u4-e1-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e1-example-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e1-example-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 지문·도형을 대조하고 독립 계산했으나 책의 필기 비율이 일치하지 않아 원문만 고정 등록하고 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e1-mission-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e1-mission-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e1-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e1-mission-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e1-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 이어 붙인 도형의 분할선·넓이 표시와 필기가 겹쳐 두 영역의 도식 및 응답을 정확히 분리하지 못했습니다. 원문 그림 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u4-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 흔적이 비례식의 인쇄 기호와 수를 가려 여러 소문항의 원문을 정확히 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u4-e2-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e2-example-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 확인했으나 책에서 최종 응답을 확정할 수 없어 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 확인했으나 책에서 필기 답을 확인할 수 없어 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 표시가 비례식의 인쇄 기호와 빈칸 일부를 가려 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u4-e2-mission-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e2-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e2-mission-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e2-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e2-mission-6", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 확인했으나 책의 필기 답과 일치하지 않아 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-exploration", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 확인했으나 책에서 필기 최종 답을 확인할 수 없어 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-example-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 확인했으나 책에서 빈칸의 최종 응답을 확인할 수 없어 잠금을 유지했습니다." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 232,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 191,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 191,
    fixedOriginalVerifiedItems: 147,
    verifiedCopiedItems: 1,
    lockedItems: 786,
    handwrittenAnswerMismatches: 21,
    handwrittenAnswerUnclear: 61
  };

  function apply() {
    const expectedIds = [
      "6-2s-u4-e1-exploration", "6-2s-u4-e1-example-1", "6-2s-u4-e1-example-2", "6-2s-u4-e1-example-3", "6-2s-u4-e1-example-4",
      "6-2s-u4-e1-mission-1", "6-2s-u4-e1-mission-2", "6-2s-u4-e1-mission-3", "6-2s-u4-e1-mission-4", "6-2s-u4-e1-mission-5", "6-2s-u4-e1-mission-6",
      "6-2s-u4-e2-exploration", "6-2s-u4-e2-example-1", "6-2s-u4-e2-example-2", "6-2s-u4-e2-example-3", "6-2s-u4-e2-example-4",
      "6-2s-u4-e2-mission-1", "6-2s-u4-e2-mission-2", "6-2s-u4-e2-mission-3", "6-2s-u4-e2-mission-4", "6-2s-u4-e2-mission-5", "6-2s-u4-e2-mission-6",
      "6-2s-u4-e3-exploration", "6-2s-u4-e3-example-1", "6-2s-u4-e3-example-2"
    ];
    if (items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25
      || items.some((item, index) => item.sourceItemId !== expectedIds[index])) {
      throw new Error(`25차 검수 묶음의 항목 수·중복·coverage 순서 오류: ${items.length}`);
    }
    if (items.filter(item => item.verified).length !== 15
      || items.filter(item => item.sourceReadable === false).length !== 4
      || items.some(item => item.candidateTypeId !== null)) {
      throw new Error("25차 검수의 활성화·원문 판독·copy 후보 상태가 달라졌습니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 25차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`25차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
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
