// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 18 (현재 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH18 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const previous = root.HSE_SILRYEOK_BATCH17;
  if (!previous) throw new Error("6-2 실력 18차 검수는 17차 기록 뒤에 불러와야 합니다.");
  const priorItems = previous.items
    .filter(item => !item.verified)
    .map(item => ({
      ...item,
      reason: `${item.reason} 2026-12-13 묶음 18 재검수에서도 확인 필요로 잠금을 유지했습니다.`
    }));
  if (priorItems.length !== 22) throw new Error(`18차 앞선 확인 필요 항목 수 오류: ${priorItems.length}`);

  const newItems = [
    {
      sourceItemId: "6-2s-u2-practice-6-original",
      candidateTypeId: null,
      sourceReadable: true,
      verified: true,
      independent: true,
      handwriting: "match",
      contract: "single-value",
      reason: "원문 PDF의 문장·수·세 나눗셈식·답 형식을 대조했고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록했습니다. 공식 출판사 답안지는 미확인."
    },
    {
      sourceItemId: "6-2s-u2-practice-7-original",
      candidateTypeId: null,
      sourceReadable: false,
      verified: false,
      independent: false,
      handwriting: "unclear",
      contract: "single-value",
      reason: "확인 필요: 필기 표시가 첫 식의 인쇄 수 일부를 덮어 정확한 원문 수치를 확정할 수 없고 독립 계산·필기 답 대조를 완료하지 못했습니다. 원문 전사 보류·출제 잠금."
    },
    {
      sourceItemId: "6-2s-u2-practice-8-original",
      candidateTypeId: null,
      sourceReadable: false,
      verified: false,
      independent: true,
      handwriting: "match",
      contract: "single-value",
      reason: "확인 필요: 필기 표시가 문장 속 삼각형 밑변 수치 일부를 덮었고 그림 치수와 문장 수치의 일치 여부를 원문 그대로 확정하지 못해 잠금을 유지합니다."
    }
  ];

  const items = [...priorItems, ...newItems];
  if (items.length !== 25) throw new Error(`18차 검수 묶음 항목 수 오류: ${items.length}`);

  const integrityPatch = {
    itemsDirectlyCompared: 180,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 168,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 168,
    fixedOriginalVerifiedItems: 130,
    verifiedCopiedItems: 1,
    lockedItems: 803,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 29
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 18차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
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
