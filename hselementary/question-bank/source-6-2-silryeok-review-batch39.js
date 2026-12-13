// 2026-12-13: 6-2 실력 6단원 원문 검수 묶음 3 (현재 coverage 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH39 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const unreadableReason = "확인 필요: 고해상도 원본의 필기 중첩 또는 그림 구조를 인쇄 내용과 분리해 확정하지 못해 원문 등록·독립 답 대조를 보류하고 잠금을 유지합니다.";
  const items = [
    { sourceItemId: "6-2s-u6-e1-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원기둥 표면의 실 경로와 밑면 치수 기준을 그림에서 확정하지 못해 원문 그림 등록과 독립 답 대조를 보류합니다." },
    { sourceItemId: "6-2s-u6-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 문장·여섯 원기둥의 맞닿은 배열·포장 범위를 대조하고 독립 계산했으나 책의 필기 답과 일치하지 않아 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 고깔모자 전개도의 색칠 경계와 도형 치수를 필기와 분리해 확정하지 못해 원문 등록과 넓이 답 대조를 보류합니다." },
    { sourceItemId: "6-2s-u6-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 그림·회전 조건을 대조하고 독립 계산했으나 책의 필기 답과 일치하지 않아 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 원문 원뿔·전개도는 고정 등록했으나 필기 표시와 인쇄된 최단 경로를 분리해 책의 그림 답을 대조하지 못했습니다." },
    { sourceItemId: "6-2s-u6-e2-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원뿔 절단선·점 표식과 필기 표시가 겹쳐 원문 도식 및 응답을 확정하지 못했습니다." },
    { sourceItemId: "6-2s-u6-e3-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 인쇄된 회전 전 도형과 회전 후 그림·필기 응답을 분리하지 못해 원문 그림 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e3-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원뿔대의 반지름·높이 표식과 절단면의 인쇄 경계를 필기와 분리하지 못해 독립 계산과 답 대조를 보류합니다." },
    { sourceItemId: "6-2s-u6-e3-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "ordered-pair", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 회전 전 도형·회전축을 그린 필기 응답이 인쇄 그림과 겹쳐 답을 확정하지 못했습니다." },
    { sourceItemId: "6-2s-u6-e3-mission-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 인쇄된 지름 조건을 독립 계산한 결과와 책의 필기 답이 일치하지 않아 원문 고정 등록 후 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e3-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원기둥과 원뿔의 인쇄 단면 음영·축 기준을 필기와 구분해 원문 도식을 정확히 등록하지 못해 답 대조를 보류합니다." },
    { sourceItemId: "6-2s-u6-e3-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-5", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e3-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e4-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: unreadableReason },
    { sourceItemId: "6-2s-u6-e4-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 전개도의 두 부채꼴 연결·각도 표식과 손글씨가 겹쳐 원문 구조 및 최종 답을 확정하지 못했습니다." },
    { sourceItemId: "6-2s-u6-e4-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원뿔대 전개도의 안쪽·바깥쪽 원호와 밑면 원의 연결 구조를 정확히 분리하지 못해 원문 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e4-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 속이 빈 회전체의 회전축·치수·절단 경계를 원문 그림대로 확정하지 못했습니다." },
    { sourceItemId: "6-2s-u6-e4-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 인쇄 치수는 읽히지만 네 모서리 절단의 3D 경계를 원본 투영과 같은 구조로 재현하지 못해 근사 그림 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e4-mission-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 반으로 자른 원기둥의 절단면·치수 표식에 필기가 겹쳐 원문 도식과 답 대조를 보류합니다." },
    { sourceItemId: "6-2s-u6-e4-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 회전체의 회전축·절단면 치수와 필기 흔적을 분리해 원문 답 형식을 확정하지 못했습니다." },
    { sourceItemId: "6-2s-u6-e4-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 두 직사각형의 회전축·치수 표식과 필기 응답이 겹쳐 원문 구조 및 겉넓이 차를 확정하지 못했습니다." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 339,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 251,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 248,
    fixedOriginalVerifiedItems: 189,
    verifiedCopiedItems: 1,
    lockedItems: 744,
    handwrittenAnswerMismatches: 30,
    handwrittenAnswerUnclear: 112
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 39차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    const expectedIds = [
      "6-2s-u6-e1-example-3", "6-2s-u6-e1-example-4", "6-2s-u6-e2-exploration", "6-2s-u6-e2-example-3", "6-2s-u6-e2-example-4", "6-2s-u6-e2-mission-4",
      "6-2s-u6-e3-exploration", "6-2s-u6-e3-example-1", "6-2s-u6-e3-example-2", "6-2s-u6-e3-example-3", "6-2s-u6-e3-example-4",
      "6-2s-u6-e3-mission-1", "6-2s-u6-e3-mission-2", "6-2s-u6-e3-mission-3", "6-2s-u6-e3-mission-4", "6-2s-u6-e3-mission-5", "6-2s-u6-e3-mission-6",
      "6-2s-u6-e4-exploration", "6-2s-u6-e4-example-1", "6-2s-u6-e4-example-2", "6-2s-u6-e4-example-3", "6-2s-u6-e4-example-4",
      "6-2s-u6-e4-mission-2", "6-2s-u6-e4-mission-3", "6-2s-u6-e4-mission-4"
    ];
    if (items.length !== 25 || items.some((item, index) => item.sourceItemId !== expectedIds[index])
      || items.filter(item => item.verified).length !== 0
      || items.filter(item => item.sourceReadable === false).length !== 21
      || items.filter(item => item.independent).length !== 3
      || items.filter(item => item.handwriting === "mismatch").length !== 3
      || items.some(item => item.candidateTypeId !== null || !item.reason.includes("확인 필요"))) {
      throw new Error("39차 검수 묶음의 현재 coverage 잠금 순서·판독·답 대조·잠금 상태가 다릅니다.");
    }
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId || type.copyCandidateTypeId) {
        throw new Error(`39차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
      }
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable;
      type.fixedOriginalVerified = false;
      type.fixedOriginalOnly = false;
      type.sourceVerified = false;
      type.reviewLocked = true;
      type.reviewReason = review.reason;
      type.generationMode = "review-locked";
      type.verifiedVariantCount = 0;
      type.verifiedVariantTarget = 0;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = review.independent;
      type.handwrittenAnswerMatches = false;
      type.answerVisualRequired = false;
      type.answerVisualStatus = "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});
