// 2026-12-13: 6-2 실력 5단원 원문 검수 묶음 2. coverage 상위 잠금 25개를 재대조한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH35 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const items = [
    { sourceItemId: "6-2s-u5-e1-exploration", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "explanation", reason: "확인 필요: 설명형 필기 응답을 인쇄 도식과 분리해 원문 의미·답 형식 및 답 대조를 확정하지 못했습니다. 원문 고정 지문·그림은 유지하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e1-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 두 바퀴·벨트 조건으로 독립 계산했으나 책의 최종 답에 수정 흔적이 겹쳐 일치 여부를 확정하지 못했습니다. 원문 고정 지문·그림은 유지하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e1-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 선이 인쇄 원호와 경계를 가려 그림 구조·조건·응답 형식을 원문 그대로 분리하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e1-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "ordered-pair", reason: "확인 필요: 두 끈 배치의 독립 계산은 했으나 필기 계산과 최종 비교 응답이 겹쳐 답 대조를 확정하지 못했습니다. 원문 고정 지문·그림은 유지하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e1-mission-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 연못 둘레 문항의 독립 계산은 했으나 답칸의 수정 흔적 때문에 책의 최종 답을 확정하지 못했습니다. 원문 고정 지문·그림은 유지하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 정사각형 둘레의 원호 연결과 색칠 경계가 필기와 겹쳐 원문 그림·응답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 부채꼴 분할 수와 필기 표시가 겹쳐 그림 구조와 빈칸 응답을 원문 그대로 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e2-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 육각형 도식의 꼭짓점 표식·점 이름과 필기 선이 겹쳐 원문 영역 조건을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e2-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 인쇄된 분수 조건과 원호 일부가 필기와 겹쳐 정확한 전사와 도형 구조를 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 정사각형과 원 배열은 대조하고 독립 계산했으나 책의 최종 필기 답을 판독하지 못했습니다. 원문 고정 지문·그림은 유지하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e2-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 과녁의 동심원 경계와 점수 표식이 필기와 겹쳐 그림·조건을 원문 그대로 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e2-mission-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 색칠 도형 조건 일부가 필기에 가려 정확한 원문 문장을 확정하지 못했습니다. 도식과 계산만으로 문장을 보완하지 않고 원문 등록·출제를 잠급니다." },
    { sourceItemId: "6-2s-u5-e2-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 세 원과 중심 삼각형의 인쇄 음영 경계·연결선이 필기와 겹쳐 원문 도식과 답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 두 색칠 도형의 인쇄 수치와 음영 경계가 필기에 가려 원문 그림·조건을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 큰 원의 반원 지름과 색칠 경계가 필기와 겹쳐 원문 도식을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "mismatch", contract: "single-value", reason: "확인 필요: 원문 트랙의 문장·치수·그림을 고정 등록했습니다. 독립 계산 결과와 책의 필기 답이 일치하지 않아 출제 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u5-e3-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 두 원의 교차 음영 경계와 필기 표시가 겹쳐 원의 배치·점선·색칠 영역을 원문 그대로 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 등분점·점 이름·색칠 경계 위에 필기가 겹쳐 인쇄 도형과 답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-mission-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: true, handwriting: "match", contract: null, reason: "확인 필요: 도형 구조·독립 계산·필기 답은 대조했으나 지문의 사분원 조건 일부가 필기에 가려 정확한 원문 문장을 전사하지 못했습니다. 추정 문장을 등록하지 않고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 원의 등분 표시·점 이름과 필기 음영이 겹쳐 색칠 영역 및 답 형식을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 정사각형과 원호의 접점·음영 경계 및 치수 표식이 필기와 겹쳐 원문 도식을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-mission-5", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 동심원 도식의 필기 답 수정 흔적으로 최종 응답을 확정하지 못했고 원문 배치도 완전히 분리되지 않습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e3-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 원 9개의 접촉 배치와 중심 색칠 경계가 필기와 겹쳐 원문 도형 및 응답을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e4-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 정사각형·반원·원호·점선과 음영 경계에 필기가 겹쳐 원문 도식을 완전히 분리하지 못했습니다. 원문 등록을 보류하고 잠급니다." },
    { sourceItemId: "6-2s-u5-e4-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 회전 중심 점 이름과 사다리꼴의 색칠 경계·표시 일부가 필기와 겹쳐 정확한 원문 도형 및 응답을 확정하지 못했습니다. 원문 등록을 보류하고 잠급니다." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 297,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 231,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 227,
    fixedOriginalVerifiedItems: 172,
    verifiedCopiedItems: 1,
    lockedItems: 761,
    handwrittenAnswerMismatches: 27,
    handwrittenAnswerUnclear: 91
  };

  function apply() {
    const previousHolds = root.HSE_SILRYEOK_BATCH34?.items.filter(item => !item.verified).map(item => item.sourceItemId) || [];
    const addedIds = [
      "6-2s-u5-e3-example-3", "6-2s-u5-e3-example-4", "6-2s-u5-e3-mission-1", "6-2s-u5-e3-mission-2",
      "6-2s-u5-e3-mission-3", "6-2s-u5-e3-mission-4", "6-2s-u5-e3-mission-5", "6-2s-u5-e3-mission-6",
      "6-2s-u5-e4-exploration", "6-2s-u5-e4-example-1"
    ];
    if (items.length !== 25 || items.slice(0, 15).some((item, index) => item.sourceItemId !== previousHolds[index])
      || items.slice(15).some((item, index) => item.sourceItemId !== addedIds[index])
      || items.filter(item => item.verified).length !== 0
      || items.filter(item => item.sourceReadable === false).length !== 19
      || items.filter(item => item.independent).length !== 6
      || items.filter(item => item.handwriting === "mismatch").length !== 1
      || items.some(item => item.candidateTypeId !== null || !item.reason.includes("확인 필요"))) {
      throw new Error("35차 검수 묶음의 순서·판독·잠금·copy 후보 상태가 coverage와 다릅니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 35차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId || type.copyCandidateTypeId) {
        throw new Error(`35차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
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
      type.handwrittenAnswerMatches = review.handwriting === "match";
      type.answerVisualRequired = false;
      type.answerVisualStatus = "locked";
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});
