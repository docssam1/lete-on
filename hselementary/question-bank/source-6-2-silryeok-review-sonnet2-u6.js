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
    "6-2s-u6-e3-example-2": "확인 필요: 회전체 가운데 부분의 치수 표시가 인쇄 그림에서 가려져 읽히지 않아 단면 도형을 확정하지 못해 잠금을 유지합니다. 읽지 못한 부분을 잘라 사용자 확인 목록에 올렸습니다. 다른 판에 같은 문제가 없습니다.",
    "6-2s-u6-e3-mission-1": "확인 필요: 인쇄된 입체도형의 안쪽 구조가 필기선에 가려 돌리기 전 평면도형의 모양을 확정하지 못해 잠금을 유지합니다. 사용자 확인 목록에 올렸습니다. 다른 판에 같은 문제가 없습니다.",
    "6-2s-u6-e3-mission-4": "확인 필요: 그림의 길이 표시(12cm·10cm·24cm)가 어느 선분을 가리키는지 확정하지 못했고 책에 네모 친 필기 답이 여러 개 남아 있어 잠금을 유지합니다. 사용자 확인 목록에 올렸습니다. 다른 판에 같은 문제가 없습니다.",
    "6-2s-u6-e3-mission-5": "확인 필요: 가의 안쪽 치수 표시가 인쇄 그림에서 가려져 읽히지 않아 평면도형을 확정하지 못해 잠금을 유지합니다. 사용자 확인 목록에 올렸습니다. 다른 판에 같은 문제가 없습니다.",
    "6-2s-u6-e4-mission-6": "확인 필요: 두 번째 직사각형의 회전축 위치와 길이 표시 대응을 필기선에 가려 확정하지 못했고 네모 친 필기 답이 여러 개 남아 있어 잠금을 유지합니다. 사용자 확인 목록에 올렸습니다. 다른 판에 같은 문제가 없습니다."
  };
  const reasonById = {
    "6-2s-u6-e3-exploration": "실력 원본의 인쇄 그림·지문을 다시 읽고, 같은 문제가 있는 심화 판의 필기 답, 독립 계산(두 가지 방법)이 모두 일치해 원문 고정으로 등록·활성화했습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e3-example-1": "그림 답(회전체의 겨냥도): 인쇄된 색칠 평면도형을 평행사변형으로 읽어 회전체의 모양을 정했고 책의 필기 그림과 일치해 그림 응답으로 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e3-example-3": "책의 필기 답이 독립 계산과 달라 원문에 맞는 다른 읽기가 있는지 확인했으나 없었고, 필기 줄의 계산 실수(홈을 빼지 않고 한쪽 면만 계산)를 짚었습니다. 독립 계산을 두 가지 방법으로 확인해 원문 고정으로 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e3-example-4": "책의 필기 답 중 둘째 값이 독립 계산과 달라 원문에 맞는 다른 읽기가 있는지 확인했으나 없었고, 필기 마지막 줄의 계산 실수(반지름을 잘못 씀)를 짚었습니다. 독립 계산을 두 가지 방법으로 확인해 원문 고정으로 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e3-mission-3": "그림 읽기를 다시 확인했습니다(6cm는 밑면의 반지름, 8cm는 원뿔의 높이: 그림의 가로세로 비율과도 맞음). 이 읽기로 독립 계산이 책의 필기 답과 일치해 원문·그림을 고쳐 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e4-exploration": "책의 필기가 도중에 끝나 답이 없어 지문·그림을 원본과 대조한 뒤 독립 계산을 두 가지 방법으로 확인해 원문 고정으로 등록·활성화했습니다(필기 첫 줄의 밑면 계산은 독립 계산과 일치). 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e4-example-1": "책의 필기 답이 독립 계산과 달라 원문에 맞는 다른 읽기가 있는지 확인했으나 없었고, 필기 첫 줄 부채꼴 넓이의 계산 실수를 짚었습니다. 독립 계산을 두 가지 방법으로 확인해 원문 고정으로 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e4-example-2": "책에 필기 답이 없어 지문·그림을 원본과 대조한 뒤 독립 계산을 두 가지 방법으로 확인해 원문 고정으로 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e4-example-3": "책에 필기 답이 없어 지문·그림을 원본과 대조한 뒤 독립 계산을 두 가지 방법으로 확인해 원문 고정으로 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인.",
    "6-2s-u6-e4-example-4": "책에 필기 답이 없어 지문·그림을 원본과 대조한 뒤 독립 계산을 두 가지 방법으로 확인해 원문 고정으로 등록·활성화했습니다. 다른 판에 같은 문제가 없습니다. 공식 출판사 답안지는 미확인."
  };

  const items = [
    ...Object.keys(entries).map(sourceItemId => ({ sourceItemId, candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: entries[sourceItemId].contract || "single-value", reason: reasonById[sourceItemId] || (userConfirmedIds.has(sourceItemId) ? userConfirmedReason : openReason) })),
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
