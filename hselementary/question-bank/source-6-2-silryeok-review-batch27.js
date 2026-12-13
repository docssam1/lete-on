// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 3. 미확정 항목은 답을 공개하지 않고 잠근다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH27 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const releasedReason = "원문 문장·수·단위·그림·응답 형식을 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const items = [
    { sourceItemId: "6-2s-u4-e1-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기와 선 표시가 지문 및 비례식 일부 기호·수를 가려 정확한 원문 전사와 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 지문·도형을 재대조하고 독립 계산했으나 책의 필기 비율이 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 이어 붙인 도형의 분할선·넓이 표시와 필기가 겹쳐 원문 도식과 응답 형식을 확정하지 못했습니다. 그림 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 흔적이 여러 비례식의 인쇄 기호와 수를 가려 정확한 원문 전사 및 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책의 필기 최종 응답을 판독할 수 없어 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책에서 필기 답을 확인할 수 없어 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 표시가 비례식의 인쇄 기호와 빈칸 일부를 가려 정확한 원문 전사 및 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e2-mission-6", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문과 독립 계산을 재대조했으나 책의 필기 답이 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책에서 필기 최종 답을 확인할 수 없어 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-example-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문과 독립 계산은 재확인했으나 책에서 빈칸의 최종 응답을 확인할 수 없어 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기와 교차된 지문의 참가 문장 끝부분을 정확히 판독하지 못해 원문 문장 전사를 보류합니다. 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-mission-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 문장·수·단위와 독립 계산을 대조했으나 책의 필기 답이 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e3-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: "single-value", reason: "확인 필요: 지문 수치와 독립 계산·필기 답은 대조했으나 인쇄 직육면체의 치수 표식·점선과 필기를 분리하지 못해 원문 그림 전사를 보류합니다. 그림 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기가 비례식의 일부 분수·기호와 조건 수를 덮어 정확한 원문 전사 및 응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기가 비례식의 분수·기호·변수 표기를 가려 인쇄 조건을 정확히 전사할 수 없습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기가 세 물병의 수치·비율 표기를 덮어 그림·조건·응답 형식을 정확히 확정하지 못했습니다. 원문 등록을 보류하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 비율과 독립 계산을 재대조했으나 책의 필기 결과가 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-mission-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 연비 조건을 독립 계산했으나 책의 필기 결과가 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-mission-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-list", reason: "확인 필요: 원문 도형·비율과 독립 계산은 대조했으나 책의 필기 결과가 일치하지 않아 원문 고정만 등록하고 잠금을 유지했습니다. 2026-12-13 묶음 3 재검수에서도 확인 필요로 잠금을 유지했습니다." },
    { sourceItemId: "6-2s-u4-e4-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e4-mission-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-list", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e4-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e4-mission-6", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason },
    { sourceItemId: "6-2s-u4-e5-exploration", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "ordered-pair", reason: "확인 필요: 두 소문항의 독립 계산은 했으나 필기된 첫 응답이 계산과 일치하지 않아 잠금을 유지했습니다. 원문 고정 등록. 공식 출판사 답안지는 미확인." },
    { sourceItemId: "6-2s-u4-e5-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 253,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 209,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 207,
    fixedOriginalVerifiedItems: 158,
    verifiedCopiedItems: 1,
    lockedItems: 775,
    handwrittenAnswerMismatches: 26,
    handwrittenAnswerUnclear: 64
  };

  function apply() {
    const expectedIds = [
      "6-2s-u4-e1-exploration", "6-2s-u4-e1-example-4", "6-2s-u4-e1-mission-6",
      "6-2s-u4-e2-exploration", "6-2s-u4-e2-example-3", "6-2s-u4-e2-example-4", "6-2s-u4-e2-mission-1", "6-2s-u4-e2-mission-6",
      "6-2s-u4-e3-example-1", "6-2s-u4-e3-example-2", "6-2s-u4-e3-mission-1", "6-2s-u4-e3-mission-3", "6-2s-u4-e3-mission-6",
      "6-2s-u4-e4-exploration", "6-2s-u4-e4-example-1", "6-2s-u4-e4-example-3", "6-2s-u4-e4-example-4",
      "6-2s-u4-e4-mission-1", "6-2s-u4-e4-mission-2", "6-2s-u4-e4-mission-3", "6-2s-u4-e4-mission-4", "6-2s-u4-e4-mission-5", "6-2s-u4-e4-mission-6",
      "6-2s-u4-e5-exploration", "6-2s-u4-e5-example-1"
    ];
    if (items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25
      || items.some((item, index) => item.sourceItemId !== expectedIds[index])) {
      throw new Error(`27차 검수 묶음의 항목 수·중복·coverage 순서 오류: ${items.length}`);
    }
    if (items.filter(item => item.verified).length !== 5
      || items.filter(item => item.sourceReadable === false).length !== 9
      || items.some(item => item.candidateTypeId !== null)) {
      throw new Error("27차 검수의 활성화·원문 판독·copy 후보 상태가 달라졌습니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 27차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`27차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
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
