// 2026-12-13: 6-2 실력 6단원 원문 검수 묶음 2 (coverage 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH38 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const verifiedReason = "원문 PDF의 지문·수·단위·그림·답 형식을 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록·활성화했습니다. 공식 출판사 답안지는 미확인.";
  const unreadableReason = "확인 필요: 필기와 인쇄 조건·그림이 겹쳐 정확한 원문 전사 및 답 대조를 완료하지 못했습니다. 원문 등록을 보류하고 잠금을 유지합니다.";
  const items = [
    { sourceItemId: "6-2s-u6-e1-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 독립 계산과 책의 필기 답이 일치하지 않습니다. 원문 그림은 고정 등록했지만 정답 확인 전까지 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문 그림은 등록했으나 회전 조건을 독립적으로 확정하고 책의 필기와 대조하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 원문 그림은 등록했으나 학생의 최종 그림 응답을 확인할 수 없어 독립 대조를 마치지 못했습니다. 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "ordered-pair", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-5", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "ordered-pair", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "ordered-pair", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e4-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e4-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e4-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e4-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e4-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e4-mission-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e4-mission-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원기둥을 반으로 자른 도식의 윗면 절단선과 치수 표시가 필기와 겹쳐 구조를 원문대로 확정하지 못했습니다. 그림 등록과 출제를 보류합니다." },
    { sourceItemId: "6-2s-u6-e4-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 338,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 249,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 247,
    fixedOriginalVerifiedItems: 189,
    verifiedCopiedItems: 1,
    lockedItems: 744,
    handwrittenAnswerMismatches: 28,
    handwrittenAnswerUnclear: 114
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 38차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    const expectedIds = [
      "6-2s-u6-e1-example-3", "6-2s-u6-e1-example-4", "6-2s-u6-e2-exploration", "6-2s-u6-e2-example-3", "6-2s-u6-e2-example-4", "6-2s-u6-e2-mission-4",
      "6-2s-u6-e3-exploration", "6-2s-u6-e3-example-1", "6-2s-u6-e3-example-2", "6-2s-u6-e3-example-3", "6-2s-u6-e3-example-4",
      "6-2s-u6-e3-mission-1", "6-2s-u6-e3-mission-2", "6-2s-u6-e3-mission-3", "6-2s-u6-e3-mission-4", "6-2s-u6-e3-mission-5", "6-2s-u6-e3-mission-6",
      "6-2s-u6-e4-exploration", "6-2s-u6-e4-example-1", "6-2s-u6-e4-example-2", "6-2s-u6-e4-example-3", "6-2s-u6-e4-example-4",
      "6-2s-u6-e4-mission-1", "6-2s-u6-e4-mission-2", "6-2s-u6-e4-mission-3"
    ];
    if (items.length !== 25 || items.some((item, index) => item.sourceItemId !== expectedIds[index])
      || items.filter(item => item.verified).length !== 1
      || items.filter(item => item.sourceReadable === false).length !== 21
      || items.filter(item => item.independent).length !== 2
      || items.filter(item => item.handwriting === "mismatch").length !== 1
      || items.some(item => item.candidateTypeId !== null || (!item.verified && !item.reason.includes("확인 필요")))) {
      throw new Error("38차 검수 묶음의 coverage 순서·판독·답 대조·잠금 상태가 다릅니다.");
    }
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId || type.copyCandidateTypeId) {
        throw new Error(`38차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      }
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
