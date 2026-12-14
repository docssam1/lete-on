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

  const lockedReasons = {
    "6-2s-u6-practice-13-original": "확인 필요: 그림의 6cm 표시가 정육면체의 한 변인지 원기둥의 반지름인지 인쇄 그림만으로 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-practice-14-original": "확인 필요: 책의 필기 답 첫 숫자가 1인지 7인지 확대해도 가려지고 계산 줄의 값과 일치하는지 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-practice-22-original": "확인 필요: 그림의 8cm 표시가 어느 길이를 가리키는지 그림이 어두워 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-practice-29-original": "확인 필요: 책의 필기 답이 한 소문항에서 두 가지로 적혀 있고 독립 계산과 다른 필기가 있어 잠금을 유지합니다.",
    "6-2s-u6-practice-31-original": "확인 필요: 원뿔을 굴리는 중심이 되는 점의 위치가 그림만으로 정해지지 않고 필기 답의 근거를 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-practice-40-original": "확인 필요: 구 그림에 지름이 아닌 길이 표시가 함께 있어 구하는 둘레의 기준을 그림에서 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-practice-42-original": "확인 필요: 책에 필기 답 상자가 서로 다른 두 개 적혀 있어 독립 계산과 다른 필기가 남아 있어 잠금을 유지합니다."
  };

  const items = [
    ...Object.keys(entries).map(sourceItemId => ({ sourceItemId, candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: entries[sourceItemId].contract || "single-value", reason: openReason })),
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
