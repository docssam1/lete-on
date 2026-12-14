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
    "6-2s-u6-practice-2-original": "확인 필요: 그림에 두 가지 높이 표시가 함께 있어 어느 것이 구하는 높이인지 인쇄 그림만으로 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-practice-4-original": "확인 필요: 입체도형이 원기둥이 아닌 이유를 문장으로 설명하는 서술형 응답이라 응답 형식이 정해지지 않아 잠금을 유지합니다.",
    "6-2s-u6-practice-20-original": "확인 필요: 구하는 삼각형의 세 점이 그림에서 어느 점인지 글자를 읽을 수 없고 책의 필기 계산은 다른 삼각형의 둘레여서 독립 계산과 다르므로 잠금을 유지합니다.",
    "6-2s-u6-practice-28-original": "확인 필요: 책의 필기 답 앞자리가 동그라미 표시에 가려 읽을 수 없고 실이 지나는 자리의 그림도 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-practice-30-original": "확인 필요: 그림 1과 그림 2의 부분이 어떻게 대응하는지 그림만으로 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-practice-36-original": "확인 필요: 회전체에 적힌 1cm가 반지름인지 지름인지 인쇄 그림만으로 확정하지 못해 회전축을 정할 수 없어 잠금을 유지합니다.",
    "6-2s-u6-practice-39-original": "확인 필요: 구하는 ㉠이 그림의 어느 길이를 가리키는지 표시를 읽을 수 없어 잠금을 유지합니다.",
    "6-2s-u6-e1-example-3": "확인 필요: 지문은 확인했으나 책의 필기 풀이가 지문의 길이 표시를 어떻게 읽어도 독립 계산과 맞지 않고, 경시 답지·심화 PDF에는 같은 문제가 없어 다른 근거로 확인하지 못해 잠금을 유지합니다.",
    "6-2s-u6-e1-example-4": "확인 필요: 지문과 원기둥 배열을 확인했으나 책의 필기 답이 독립 계산과 달라 잠금을 유지합니다. 경시 답지·심화 PDF의 비슷한 문제는 수치가 달라 근거로 쓰지 않았습니다.",
    "6-2s-u6-e2-example-3": "확인 필요: 지문의 회전 횟수를 다시 확대해 확인했고 책의 필기 풀이는 다른 횟수로 계산해 독립 계산과 달라 잠금을 유지합니다. 경시 답지·심화 PDF에는 같은 문제가 없습니다.",
    "6-2s-u6-e3-example-2": "확인 필요: 회전체의 가운데 부분 치수 표시가 그림에서 읽히지 않아 단면 도형을 확정하지 못해 잠금을 유지합니다. 다른 판에 같은 문제가 없습니다.",
    "6-2s-u6-e3-example-3": "확인 필요: 그림 속 길이 표시가 어느 선분을 가리키는지 확정하지 못해 독립 계산을 정할 수 없어 잠금을 유지합니다. 다른 판에는 같은 문제가 없습니다.",
    "6-2s-u6-e3-example-4": "확인 필요: 지문과 치수를 확인하고 독립 계산했으나 책의 필기 답 중 둘째 값이 독립 계산과 달라 잠금을 유지합니다. 다른 판에는 같은 문제가 없습니다.",
    "6-2s-u6-e3-mission-3": "확인 필요: 원뿔 그림의 6cm 표시가 반지름인지 지름인지, 8cm 표시가 높이인지 모선인지 그림만으로 확정하지 못해 잠금을 유지합니다. 다른 판에는 같은 문제가 없습니다.",
    "6-2s-u6-e4-example-1": "확인 필요: 전개도의 길이 표시 대응을 확정하지 못했고 책의 필기 풀이가 독립 계산과 달라 잠금을 유지합니다. 다른 판에는 같은 문제가 없습니다.",
    "6-2s-u6-e3-example-1": "확인 필요: 인쇄 그림의 회전 전 평면도형(겹친 두 삼각형)과 회전 후 겨냥도의 겹침을 필기와 분리해 입체도형의 모양을 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-e3-mission-1": "확인 필요: 인쇄된 입체도형의 안쪽 구조가 필기선에 가려 돌리기 전 평면도형의 모양을 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-practice-44-original": "확인 필요: 그릇 모양 회전체의 윗면 가운데 구멍이 아래까지 뚫려 있는지 인쇄 그림에서 확정하지 못해 구하는 단면의 모양을 정할 수 없어 잠금을 유지합니다.",
    "6-2s-u6-practice-46-original": "확인 필요: 평면도형에 적힌 길이가 어느 부분을 가리키는지 그림에서 확정하지 못하고 필기 계산과 맞는 해석을 정할 수 없어 잠금을 유지합니다.",
    "6-2s-u6-practice-47-original": "확인 필요: 아래 회전체의 한 부분 높이 표시가 그림의 그늘에 가려 읽을 수 없고 필기 답과 필기 계산이 서로 달라 잠금을 유지합니다.",
    "6-2s-u6-practice-50-original": "확인 필요: 그림이 흐려 다섯 개의 길이 표시가 각각 어느 선분을 가리키는지 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-practice-52-original": "확인 필요: 그림의 길이 표시와 점 이름이 흐리고 책의 필기 풀이가 지워지고 다시 쓰여 마지막 식을 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-practice-53-original": "확인 필요: 책에 필기 답이 서로 다르게 두 가지 적혀 있고 길이 표시가 반지름인지 지름인지 필기 계산과 맞는 해석을 정할 수 없어 잠금을 유지합니다.",
    "6-2s-u6-practice-54-original": "확인 필요: 그림의 두 15cm 표시와 8cm 표시가 각각 높이·모선·반지름 중 무엇을 가리키는지 그림만으로 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-practice-65-original": "확인 필요: 원주율의 값이 필기 동그라미에 가려 읽을 수 없고 책의 필기 답이 두 가지로 적혀 있어 잠금을 유지합니다.",
    "6-2s-u6-practice-66-original": "확인 필요: 그림에서 잘라낸 원기둥 부분의 크기를 확정하지 못하고 책의 필기 답 일부를 읽을 수 없어 잠금을 유지합니다.",
    "6-2s-u6-practice-67-original": "확인 필요: 그림의 15cm 표시가 높이인지 모선인지 확정하지 못하고 원본에 지워진 표시가 있어 잠금을 유지합니다.",
    "6-2s-u6-practice-69-original": "확인 필요: 그림의 세 길이 표시가 각각 반지름·높이·모선 중 무엇을 가리키는지 확정하지 못해 잠금을 유지합니다.",
    "6-2s-u6-practice-71-original": "확인 필요: 책의 필기 답이 두 가지로 적혀 있고 필기 계산이 끝까지 이어지지 않아 독립 계산과 맞는 필기를 확정하지 못해 잠금을 유지합니다.",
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
