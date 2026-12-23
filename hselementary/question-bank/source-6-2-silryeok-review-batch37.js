// 2026-12-13: 6-2 실력 6단원 원문 검수 묶음 1 (coverage 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH37 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const verifiedReason = "원문 PDF의 지문·수·단위·그림·답 형식을 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록·활성화했습니다. 공식 출판사 답안지는 미확인.";
  const items = [
    { sourceItemId: "6-2s-u6-e1-exploration", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e1-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-pair", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e1-example-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e1-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원기둥 표면의 실 감김 경로와 8cm 표식이 필기와 겹쳐 그림 구조·치수 해석 및 독립 계산을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u6-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 여섯 원기둥의 맞닿은 배치와 포장 범위를 원문 그림에 맞춰 독립 계산하고 필기 답과 대조하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e1-mission-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e1-mission-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e1-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e1-mission-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e1-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e1-mission-6", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 고깔모자 전개도의 색칠 경계와 도형 치수가 필기와 겹쳐 원문 그림 및 넓이 계산을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u6-e2-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e2-example-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원뿔이 점 O를 중심으로 회전하는 조건과 모선 길이의 관계를 원문에 따라 독립적으로 확정하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 책에 확인 가능한 필기 답이 없어 최단 곡선의 독립 풀이와 대조를 완료하지 못했습니다. 원문 그림은 등록하고 출제 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-mission-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e2-mission-2", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e2-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e2-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원뿔의 절단선·점 표식과 여러 필기 답이 겹쳐 원문 도형 및 응답을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u6-e2-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e2-mission-6", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u6-e3-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 회전축·평면도형과 필기 표시가 겹쳐 원문 단면 그림과 응답을 정확히 분리하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u6-e3-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 회전축 주위 도형과 출력 형식이 겹쳐 요구된 입체도형 표현을 원문대로 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u6-e3-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 회전체의 정확한 옆면 연결과 치수 표식이 필기와 겹쳐 최소 생성 도형 및 넓이를 독립적으로 확정하지 못했습니다. 원문 등록 보류·출제 잠금." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 322,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 247,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 246,
    fixedOriginalVerifiedItems: 188,
    verifiedCopiedItems: 1,
    lockedItems: 745,
    handwrittenAnswerMismatches: 27,
    handwrittenAnswerUnclear: 100
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 37차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    const expectedIds = [
      "6-2s-u6-e1-exploration", "6-2s-u6-e1-example-1", "6-2s-u6-e1-example-2", "6-2s-u6-e1-example-3", "6-2s-u6-e1-example-4",
      "6-2s-u6-e1-mission-1", "6-2s-u6-e1-mission-2", "6-2s-u6-e1-mission-3", "6-2s-u6-e1-mission-4", "6-2s-u6-e1-mission-5", "6-2s-u6-e1-mission-6",
      "6-2s-u6-e2-exploration", "6-2s-u6-e2-example-1", "6-2s-u6-e2-example-2", "6-2s-u6-e2-example-3", "6-2s-u6-e2-example-4",
      "6-2s-u6-e2-mission-1", "6-2s-u6-e2-mission-2", "6-2s-u6-e2-mission-3", "6-2s-u6-e2-mission-4", "6-2s-u6-e2-mission-5", "6-2s-u6-e2-mission-6",
      "6-2s-u6-e3-exploration", "6-2s-u6-e3-example-1", "6-2s-u6-e3-example-2"
    ];
    if (items.length !== 25 || items.some((item, index) => item.sourceItemId !== expectedIds[index])
      || items.filter(item => item.verified).length !== 16
      || items.filter(item => item.sourceReadable === false).length !== 6
      || items.filter(item => item.independent).length !== 16
      || items.filter(item => item.handwriting === "mismatch").length !== 0
      || items.some(item => item.candidateTypeId !== null || (!item.verified && !item.reason.includes("확인 필요")))) {
      throw new Error("37차 검수 묶음의 coverage 순서·판독·답 대조·잠금 상태가 다릅니다.");
    }
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId || type.copyCandidateTypeId) {
        throw new Error(`37차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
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
