// 2026-12-13: 6-2 실력 6단원 원문 검수 묶음 4 (고해상도 재렌더 후 잠금 상위 25개 재대조).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH40 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const items = [
    { sourceItemId: "6-2s-u6-e1-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원기둥 표면의 실 경로·끝점·치수 기준이 필기와 겹쳐 원문 그림과 길이 해석을 확정하지 못해 등록·독립 답 대조를 보류합니다." },
    { sourceItemId: "6-2s-u6-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 문장·여섯 원기둥의 맞닿은 배열·포장 경계를 재대조하고 독립 계산했으나 책의 필기 답과 일치하지 않아 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 고깔모자 전개도의 색칠 경계와 치수 표식이 필기와 겹쳐 원문 도식과 넓이 답 대조를 확정하지 못해 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 그림·회전 조건을 재대조하고 독립 계산했으나 책의 필기 답과 일치하지 않아 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 원뿔·옆면 전개도 원문은 등록되어 있으나 필기 중첩으로 시작점·최단 경로와 책의 그림 답을 대조하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e2-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원뿔 절단선·점 표식·치수에 여러 필기가 겹쳐 인쇄 도식과 응답 형식을 확정하지 못해 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e3-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 고해상도 원본에서도 회전축·단면 치수와 필기 중첩을 분리하지 못해 원문 등록·독립 답 대조를 보류합니다." },
    { sourceItemId: "6-2s-u6-e3-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 인쇄 회전 전 도형·회전축과 필기 응답이 겹쳐 원문 그림과 요구 응답 형식을 확정하지 못해 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e3-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 회전체 축 단면·치수 표식이 필기와 겹쳐 정확한 원문 도형과 독립 계산을 확정하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e3-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원뿔대 반지름·높이 표식과 절단면 인쇄 경계가 필기와 겹쳐 독립 계산·답 대조를 보류합니다." },
    { sourceItemId: "6-2s-u6-e3-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "ordered-pair", reason: "확인 필요: 두 회전체의 축 단면 치수와 필기 응답 표시가 겹쳐 원문 구조와 답 형식을 확정하지 못해 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "diagram", reason: "확인 필요: 회전 전 평면도형·회전축 위에 필기 그림이 겹쳐 원문 그림과 최소 도형 응답을 확정하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e3-mission-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 인쇄된 지름 조건과 원문 문장을 재대조하고 독립 계산했으나 책의 필기 답이 일치하지 않아 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e3-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원기둥·원뿔의 인쇄 단면 음영과 축 기준이 필기와 겹쳐 원문 그림·응답을 정확히 등록하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e3-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 회전체 절단 도형·치수와 수정 필기가 겹쳐 원문 구조와 최종 계산을 확정하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e3-mission-5", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 두 회전체의 회전축·단면 치수와 필기 중첩으로 최소 도형 넓이 및 책의 답을 대조하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e3-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 회전축에 수직인 단면의 크기 표식과 필기가 겹쳐 원문 구조·응답을 확정하지 못해 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e4-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 잘라낸 원기둥의 절단면·각도·높이 표식이 필기와 겹쳐 겉넓이 계산에 필요한 원문 구조를 확정하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e4-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 전개도의 두 부채꼴 연결·각도 표식이 필기와 겹쳐 원문 구조 및 답을 확정하지 못해 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e4-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원뿔대 전개도의 안쪽·바깥쪽 원호와 밑면 연결이 필기와 겹쳐 원문 도식 등록을 보류합니다." },
    { sourceItemId: "6-2s-u6-e4-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 속이 빈 회전체의 회전축·치수·절단 경계가 필기와 겹쳐 원문 구조 및 겉넓이를 확정하지 못해 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u6-e4-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 인쇄 치수는 읽히지만 네 모서리 절단의 3D 경계를 원본 투영과 같은 구조로 재현할 수 없어 근사 그림 등록을 보류합니다." },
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
    const previous = root.HSE_SILRYEOK_BATCH39?.items || [];
    if (!semester) throw new Error("6-2 실력 40차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    if (items.length !== 25 || previous.length !== 25
      || items.some((item, index) => item.sourceItemId !== previous[index]?.sourceItemId)
      || items.some(item => item.verified || item.candidateTypeId !== null || !item.reason.includes("확인 필요"))
      || items.filter(item => item.sourceReadable === false).length !== 21
      || items.filter(item => item.independent).length !== 3
      || items.filter(item => item.handwriting === "mismatch").length !== 3) {
      throw new Error("40차 검수 묶음은 현재 coverage 잠금 순서 상위 25개를 모두 잠근 채 재대조해야 합니다.");
    }
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId || type.copyCandidateTypeId) {
        throw new Error(`40차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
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
