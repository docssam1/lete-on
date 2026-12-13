// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 7. 남은 잠금 24개를 재대조하고 다음 원문을 확인한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH31 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const releasedReason = "원문 문장·수·단위·답 형식을 대조했고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const holdSuffix = " 2026-12-13 묶음 7 재검수에서도 확인 필요로 잠금을 유지했습니다.";
  const expectedPriorIds = [
    "6-2s-u4-e1-exploration", "6-2s-u4-e1-example-4", "6-2s-u4-e1-mission-6",
    "6-2s-u4-e2-exploration", "6-2s-u4-e2-example-3", "6-2s-u4-e2-example-4", "6-2s-u4-e2-mission-1",
    "6-2s-u4-e3-example-1", "6-2s-u4-e3-example-2", "6-2s-u4-e3-mission-1", "6-2s-u4-e3-mission-3", "6-2s-u4-e3-mission-6",
    "6-2s-u4-e4-exploration", "6-2s-u4-e4-example-1", "6-2s-u4-e4-example-3", "6-2s-u4-e4-example-4", "6-2s-u4-e4-mission-1", "6-2s-u4-e4-mission-2",
    "6-2s-u4-e5-exploration", "6-2s-u4-e5-example-2", "6-2s-u4-e5-example-4", "6-2s-u4-e5-mission-1", "6-2s-u4-e5-mission-2", "6-2s-u4-e5-mission-4"
  ];
  const previousUnresolved = (root.HSE_SILRYEOK_BATCH30?.items || [])
    .filter(item => !item.verified)
    .map(item => ({ ...item, reason: `${item.reason}${holdSuffix}` }));
  const items = [
    ...previousUnresolved,
    {
      sourceItemId: "6-2s-u4-e5-mission-5",
      candidateTypeId: null,
      sourceReadable: true,
      verified: true,
      independent: true,
      handwriting: "match",
      contract: "single-value",
      reason: releasedReason
    }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 261,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 215,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 211,
    fixedOriginalVerifiedItems: 162,
    verifiedCopiedItems: 1,
    lockedItems: 771,
    handwrittenAnswerMismatches: 26,
    handwrittenAnswerUnclear: 67
  };

  function apply() {
    const expectedIds = [...expectedPriorIds, "6-2s-u4-e5-mission-5"];
    if (previousUnresolved.length !== 24 || previousUnresolved.some((item, index) => item.sourceItemId !== expectedPriorIds[index])) {
      throw new Error("31차 검수 묶음의 이전 미해결 항목 순서가 coverage와 다릅니다.");
    }
    if (items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25
      || items.some((item, index) => item.sourceItemId !== expectedIds[index])) {
      throw new Error(`31차 검수 묶음의 항목 수·중복·coverage 순서 오류: ${items.length}`);
    }
    if (items.filter(item => item.verified).length !== 1
      || items.filter(item => item.sourceReadable === false).length !== 13
      || items.some(item => item.candidateTypeId !== null)) {
      throw new Error("31차 검수의 활성화·원문 판독·copy 후보 상태가 달라졌습니다.");
    }

    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 31차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`31차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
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
