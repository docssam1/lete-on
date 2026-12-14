// 2026-12-14: 6-2 실력 6단원 확인학습·남은 본책 2차 재검수(Sonnet). 실력 원본의 지문·그림·필기 답을 다시 대조해 열 수 있는 문항만 연다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET2_U6 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const openReason = "실력 원본 PDF를 크게 확대해 지문·수·단위·그림·답 형식을 다시 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록·활성화했습니다. 같은 번호의 경시 답지는 다른 문제라 근거로 쓰지 않았습니다. 공식 출판사 답안지는 미확인.";
  const entries = root.HSE_SILRYEOK_SONNET2_U6_ENTRIES;
  if (!entries) throw new Error("6단원 2차 검수 원문 등록 파일을 먼저 불러와야 합니다.");

  const userConfirmedIds = new Set(["6-2s-u6-practice-13-original", "6-2s-u6-practice-39-original", "6-2s-u6-practice-40-original", "6-2s-u6-practice-42-original", "6-2s-u6-practice-44-original", "6-2s-u6-practice-47-original", "6-2s-u6-practice-52-original", "6-2s-u6-practice-54-original", "6-2s-u6-practice-65-original", "6-2s-u6-practice-67-original", "6-2s-u6-practice-71-original", "6-2s-u6-e1-example-3"]);
  const userConfirmedReason = "사용자 원본 판독 확인: 사용자가 원본 그림과 지문을 직접 보고 읽기를 정했고, 그에 맞춰 원문·그림을 등록해 독립 계산으로 확인했습니다. 공식 출판사 답안지는 미확인.";
  const lockedReasons = {
    "6-2s-u6-practice-4-original": "확인 필요: 입체도형이 원기둥이 아닌 이유를 문장으로 설명하는 서술형 응답이라 응답 형식이 정해지지 않아 잠금을 유지합니다.",
    "6-2s-u6-e3-example-2": "확인 필요: 회전체의 가운데 부분 치수 표시가 그림에서 읽히지 않아 단면 도형을 확정하지 못해 잠금을 유지합니다. 다른 판에 같은 문제가 없습니다.",
    "6-2s-u6-e3-example-3": "확인 필요: 그림 속 길이 표시가 어느 선분을 가리키는지 확정하지 못해 독립 계산을 정할 수 없어 잠금을 유지합니다. 다른 판에는 같은 문제가 없습니다.",
    "6-2s-u6-e3-example-4": "확인 필요: 지문과 치수를 확인하고 독립 계산했으나 책의 필기 답 중 둘째 값이 독립 계산과 달라 잠금을 유지합니다. 다른 판에는 같은 문제가 없습니다.",
    "6-2s-u6-e3-mission-3": "확인 필요: 원뿔 그림의 6cm 표시가 반지름인지 지름인지, 8cm 표시가 높이인지 모선인지 그림만으로 확정하지 못해 잠금을 유지합니다. 다른 판에는 같은 문제가 없습니다.",
    "6-2s-u6-e4-example-1": "확인 필요: 전개도의 길이 표시 대응을 확정하지 못했고 책의 필기 풀이가 독립 계산과 달라 잠금을 유지합니다. 다른 판에는 같은 문제가 없습니다.",
    "6-2s-u6-e3-example-1": "확인 필요: 인쇄 그림의 회전 전 평면도형(겹친 두 삼각형)과 회전 후 겨냥도의 겹침을 필기와 분리해 입체도형의 모양을 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-e3-mission-1": "확인 필요: 인쇄된 입체도형의 안쪽 구조가 필기선에 가려 돌리기 전 평면도형의 모양을 확정하지 못해 잠금을 유지합니다.",
  };

  const items = [
    ...Object.keys(entries).map(sourceItemId => ({ sourceItemId, candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: entries[sourceItemId].contract || "single-value", reason: userConfirmedIds.has(sourceItemId) ? userConfirmedReason : openReason })),
    ...Object.keys(lockedReasons).map(sourceItemId => ({ sourceItemId, candidateTypeId: null, sourceReadable: null, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: lockedReasons[sourceItemId] }))
  ];

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 6단원 2차 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked) throw new Error(`6단원 2차 검수 대상 상태 오류: ${review.sourceItemId}`);
      type.reviewReason = review.reason;
      if (!review.verified) continue;
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = true;
      type.fixedOriginalVerified = true;
      type.fixedOriginalOnly = true;
      type.sourceVerified = true;
      type.reviewLocked = false;
      type.generationMode = "fixed-textbook-original";
      type.verifiedVariantCount = 1;
      type.verifiedVariantTarget = 1;
      type.resultContract = review.contract;
      type.independentAnswerCalculated = true;
      type.handwrittenAnswerMatches = true;
      type.answerVisualRequired = false;
      type.answerVisualStatus = "";
    }
    return api;
  }

  const api = { items, apply };
  return api;
});
