// 2026-12-13: 6-2 실력 2단원 원문 검수 묶음 15 (현재 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH15 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const verifiedReason = "원문 PDF의 문장·수·단위·답 형식을 대조했고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 등록했습니다. 심화 생성 후보는 원문과 달라 원문 고정으로 등록했습니다. 공식 출판사 답안지는 미확인.";
  const reconfirmed = " 2026-12-13 묶음 5 재검수에서도 확인 필요로 잠금을 유지했습니다.";
  const items = [
    { sourceItemId: "6-2s-u2-e1-example-2", candidateTypeId: "6-2-u2-e1-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 반올림 조건의 인쇄 숫자 일부를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-1", candidateTypeId: "6-2-u2-e1-mission-1", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "ordered-set", reason: "확인 필요: 보기 선택의 필기 흔적을 하나로 확정할 수 없어 책의 답과 대조하지 못했습니다. 원문 고정 지문과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 핵심 수치와 연산 기호를 덮어 원문을 정확히 전사할 수 없습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-4", candidateTypeId: "6-2-u2-e1-mission-4", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-5", candidateTypeId: "6-2-u2-e1-mission-5", sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산이 일치하지 않습니다. 원문 고정 지문과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 나눗셈의 인쇄 숫자를 덮어 정확한 원문 전사와 독립 계산을 완료하지 못했습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e2-mission-6", candidateTypeId: "6-2-u2-e2-mission-6", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책의 필기에 서로 다른 수정 흔적이 남아 최종 답을 확정할 수 없습니다. 원문 고정 지문과 심화 생성 후보 불일치를 재확인했습니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 필기 답의 단위·표현이 인쇄된 요구 형식 및 독립 계산과 맞지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-2", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 독립 계산은 완료했으나 책에서 최종 답을 확인하지 못해 대조를 마치지 못했습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-example-4", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 책에 최종 필기 답이 없어 독립 계산과 대조할 수 없습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 필기 표시가 규칙 정의와 계산식 일부를 덮어 원문을 정확히 전사할 수 없습니다. 원문 전사 보류·출제 잠금." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-mission-5", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 가능한 수의 개수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e3-mission-6", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 상자 채우기 수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e4-example-1", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "multi-part", reason: "확인 필요: 계산표 가운데 필기 답이 독립 계산한 나머지와 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e4-example-3", candidateTypeId: null, sourceReadable: true, verified: false, independent: true, handwriting: "conflict", contract: "single-value", reason: "확인 필요: 책의 필기 답과 독립 계산한 가장 큰 수가 일치하지 않습니다. 원문 고정 지문을 등록하고 잠금을 유지합니다." + reconfirmed },
    { sourceItemId: "6-2s-u2-e6-exploration-1", candidateTypeId: "6-2-u2-e6-exploration-1", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e6-example-1", candidateTypeId: "6-2-u2-e6-example-1", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문 전사와 독립 계산은 완료했으나 책에서 최종 필기 답을 확인하지 못했습니다. 고정 원문은 등록하고 잠금을 유지합니다. 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e6-example-2", candidateTypeId: "6-2-u2-e6-example-2", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문 전사와 독립 계산은 완료했으나 책에서 최종 필기 답을 확인하지 못했습니다. 고정 원문은 등록하고 잠금을 유지합니다. 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e6-example-3", candidateTypeId: "6-2-u2-e6-example-3", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문 전사와 독립 계산은 완료했으나 책에서 최종 필기 답을 확인하지 못했습니다. 고정 원문은 등록하고 잠금을 유지합니다. 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e6-example-4", candidateTypeId: "6-2-u2-e6-example-4", sourceReadable: true, verified: false, independent: true, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 원문 전사·그림과 독립 계산은 완료했으나 책에서 최종 필기 답을 확인하지 못했습니다. 고정 원문은 등록하고 잠금을 유지합니다. 심화 생성 후보는 원문과 다릅니다." },
    { sourceItemId: "6-2s-u2-e6-mission-1", candidateTypeId: "6-2-u2-e6-mission-1", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e6-mission-2", candidateTypeId: "6-2-u2-e6-mission-2", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason },
    { sourceItemId: "6-2s-u2-e6-mission-3", candidateTypeId: "6-2-u2-e6-mission-3", sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: verifiedReason }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 169,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 158,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 159,
    fixedOriginalVerifiedItems: 122,
    verifiedCopiedItems: 1,
    lockedItems: 811,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 27
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 15차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`6-2 실력 검수 유형을 찾지 못했습니다: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = review.sourceReadable !== false;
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
