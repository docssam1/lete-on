// 2026-12-13: 6-2 실력 5단원 원문 검수 묶음 1. coverage 상위 잠금 25개를 대조한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH34 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const activeReason = "원문 PDF의 문장·수·단위·그림·답 형식을 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const items = [
    { sourceItemId: "6-2s-u5-e1-exploration", candidateTypeId: null, sourceReadable: true, verified: false, independent: false, handwriting: "unclear", contract: "explanation", reason: "확인 필요: 개념 설명형 문항의 책 필기 응답을 원문 그림과 분리해 확정하지 못했습니다. 원문 고정 지문·그림은 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u5-e1-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 두 바퀴와 벨트 문항의 필기 최종 응답이 수정 흔적과 겹쳐 독립 계산과 책의 답 일치 여부를 확정하지 못했습니다. 원문 고정 지문·그림은 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u5-e1-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 필기 선이 인쇄된 원호와 경계를 가려 도형 구조·응답 형식을 원문 그대로 분리하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e1-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "ordered-pair", reason: "확인 필요: 두 끈 배치의 필기 계산과 최종 비교 응답을 분리해 독립 계산과 대조하지 못했습니다. 원문 고정 지문·그림은 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u5-e1-example-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: activeReason },
    { sourceItemId: "6-2s-u5-e1-mission-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: activeReason },
    { sourceItemId: "6-2s-u5-e1-mission-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 연못 둘레 문항의 상자 속 답에 수정 흔적이 겹쳐 최종 필기 값을 확정하지 못했습니다. 원문 고정 지문·그림은 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u5-e1-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: activeReason },
    { sourceItemId: "6-2s-u5-e1-mission-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: activeReason },
    { sourceItemId: "6-2s-u5-e1-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: activeReason },
    { sourceItemId: "6-2s-u5-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 정사각형 둘레의 원호 연결과 색칠 경계가 필기와 겹쳐 원문 그림·응답 형식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 원을 자른 부채꼴의 인쇄 분할 수와 필기 표시가 겹쳐 그림 구조와 빈칸 응답을 원문 그대로 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e2-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 육각형 도식의 꼭짓점 표식과 필기 선이 겹쳐 원문 점 이름·영역 조건을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e2-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 인쇄된 분수 조건과 원호 일부가 필기와 겹쳐 정확한 전사·도형 구조를 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e2-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 정사각형과 원 9개의 인쇄 배치는 대조했으나 책의 최종 필기 답을 확인하지 못했습니다. 원문 고정 지문·그림은 등록하고 잠금을 유지합니다." },
    { sourceItemId: "6-2s-u5-e2-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 과녁 그림의 동심원 경계와 점수 표식 일부가 필기와 겹쳐 정확한 그림·조건 전사를 완료하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e2-mission-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: activeReason },
    { sourceItemId: "6-2s-u5-e2-mission-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 색칠 도형의 인쇄 길이·각도와 필기 선이 중첩되어 원문 구조를 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e2-mission-3", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-list", reason: activeReason },
    { sourceItemId: "6-2s-u5-e2-mission-4", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "multi-part", reason: activeReason },
    { sourceItemId: "6-2s-u5-e2-mission-5", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: activeReason },
    { sourceItemId: "6-2s-u5-e2-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 세 원·중심 삼각형의 인쇄 음영 경계가 필기와 겹쳐 원문 그림과 답 형식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e3-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 두 색칠 도형의 인쇄 수치와 음영 표식이 필기에 가려 원문 그림·조건을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u5-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: activeReason },
    { sourceItemId: "6-2s-u5-e3-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: null, reason: "확인 필요: 큰 원의 반원 지름과 색칠 경계가 필기와 겹쳐 정확한 원문 도식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 287,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 229,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 226,
    fixedOriginalVerifiedItems: 172,
    verifiedCopiedItems: 1,
    lockedItems: 761,
    handwrittenAnswerMismatches: 26,
    handwrittenAnswerUnclear: 83
  };

  function apply() {
    const expectedIds = [
      "6-2s-u5-e1-exploration", "6-2s-u5-e1-example-1", "6-2s-u5-e1-example-2", "6-2s-u5-e1-example-3", "6-2s-u5-e1-example-4",
      "6-2s-u5-e1-mission-1", "6-2s-u5-e1-mission-2", "6-2s-u5-e1-mission-3", "6-2s-u5-e1-mission-4", "6-2s-u5-e1-mission-5", "6-2s-u5-e1-mission-6",
      "6-2s-u5-e2-exploration", "6-2s-u5-e2-example-1", "6-2s-u5-e2-example-2", "6-2s-u5-e2-example-3", "6-2s-u5-e2-example-4",
      "6-2s-u5-e2-mission-1", "6-2s-u5-e2-mission-2", "6-2s-u5-e2-mission-3", "6-2s-u5-e2-mission-4", "6-2s-u5-e2-mission-5", "6-2s-u5-e2-mission-6",
      "6-2s-u5-e3-exploration", "6-2s-u5-e3-example-1", "6-2s-u5-e3-example-2"
    ];
    if (items.length !== 25 || items.some((item, index) => item.sourceItemId !== expectedIds[index])
      || new Set(items.map(item => item.sourceItemId)).size !== 25
      || items.filter(item => item.verified).length !== 10
      || items.filter(item => item.sourceReadable === false).length !== 10
      || items.filter(item => item.independent).length !== 14
      || items.some(item => item.candidateTypeId !== null)) {
      throw new Error("34차 검수 묶음의 순서·판독·활성화·copy 후보 상태가 coverage와 다릅니다.");
    }
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 34차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId || type.copyCandidateTypeId) {
        throw new Error(`34차 잠금 순서·상태·copy 후보 오류: ${review.sourceItemId}`);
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
