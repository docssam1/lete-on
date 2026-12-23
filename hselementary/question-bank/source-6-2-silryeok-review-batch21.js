// 2026-12-13: 6-2 실력 3단원 원문 검수 묶음 1 (coverage 잠금 순서 상위 25개).
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH21 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const held = "확인 필요: 답 기입 스캔의 필기와 입체 도식이 겹쳐 원문 그림의 배치·응답 형식을 정확히 재구성하고 독립 계산을 마치지 못했습니다. 원문 등록 보류·출제 잠금.";
  const items = [
    { sourceItemId: "6-2s-u3-e1-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "multi-view-drawing", reason: held },
    { sourceItemId: "6-2s-u3-e1-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "grid-count-entry", reason: "확인 필요: 위에서 본 그림의 칸별 수와 필기 표시를 분리해 원문 입력 형식 및 독립 계산을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "side-view-drawing", reason: "확인 필요: 주어진 두 투영도와 겹친 필기에서 원문 조건과 옆면 응답을 정확히 분리하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "multi-view-drawing", reason: "확인 필요: 높이 수가 적힌 위쪽 도식과 필기 투영도가 겹쳐 원문 그림·응답 형식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "multi-view-drawing", reason: "확인 필요: 제거 조건의 원문 그림과 필기 투영도를 분리해 정확한 도식을 재구성하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 두 입체의 칸별 쌓기 수와 필기 수를 독립적으로 대조하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-mission-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "multi-view-drawing", reason: "확인 필요: 입체 그림과 필기 투영도가 겹쳐 세 방향의 정확한 원문 그림·응답 형식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "multi-view-drawing", reason: "확인 필요: 층별 그림과 필기 투영도의 경계가 불명확해 원문 도식 및 응답을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "multi-view-drawing", reason: "확인 필요: 수가 적힌 위쪽 도식 및 필기 음영이 겹쳐 원문 투영도를 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-mission-5", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "front-view-drawing", reason: "확인 필요: 주어진 위·옆 도식과 필기 음영이 겹쳐 앞에서 본 원문 응답을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e1-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "ordered-set", reason: "확인 필요: 제거 가능한 자리 표시와 필기 표시가 겹쳐 선택 위치와 답 형식을 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "finite-set", reason: "확인 필요: 뒤쪽에 가려진 쌓기나무의 범위와 필기한 수 목록을 독립적으로 대조하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-example-1", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: "원문 규칙 그림과 문항 형식을 확인하고 독립 계산 및 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인." },
    { sourceItemId: "6-2s-u3-e2-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 두 입체의 둘째 층 도식과 필기 계수를 분리해 독립 계산과 대조하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-example-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 서로 다른 필기 답 표시가 남아 가능한 쌓기 방법 수를 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-example-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 최대·최소 필기와 최종 차의 기록이 일치하는지 판독할 수 없어 대조를 완료하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-mission-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 세 방향의 보기 도식과 필기 답을 독립적으로 대조하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-mission-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 규칙 도형의 수와 필기 계산이 겹쳐 다음 도형의 필요 수를 대조하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-mission-3", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 층별 개수 도식과 필기 수가 겹쳐 두 입체의 해당 층 개수 차를 확정하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-mission-4", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 제거 후 입체의 깊이와 남은 쌓기나무 배치를 원문 그림만으로 확정하지 못해 독립 계산을 보류했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-mission-5", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 보이지 않는 뒤쪽의 배치와 필기 최대·최소 기록을 확정할 수 없어 계산을 보류했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e2-mission-6", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 규칙 도형의 칸별 수와 필기 표시가 겹쳐 다음 도형의 총수를 독립 대조하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e3-exploration", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "table", reason: "확인 필요: 색칠된 면 수별 표에 적힌 필기 수를 판독·독립 대조하지 못해 활성화할 수 없습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e3-example-1", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "table", reason: "확인 필요: 정육면체의 정확한 변 길이와 표에 겹친 필기 답을 확정하지 못해 독립 대조를 완료하지 못했습니다. 원문 등록 보류·출제 잠금." },
    { sourceItemId: "6-2s-u3-e3-example-2", candidateTypeId: null, sourceReadable: false, verified: false, independent: false, handwriting: "unclear", contract: "single-value", reason: "확인 필요: 면 색칠 조건은 읽히지만 책의 최종 필기 답을 확인하지 못해 독립 계산과 대조할 수 없습니다. 원문 등록 보류·출제 잠금." }
  ];

  const integrityPatch = {
    itemsDirectlyCompared: 205,
    itemsWithSourceMismatch: 0,
    independentlyCalculatedItems: 169,
    publisherAnswerVerifiedItems: 0,
    copyCandidates: 1,
    copyCandidateMismatches: 90,
    fixedOriginalItems: 169,
    fixedOriginalVerifiedItems: 131,
    verifiedCopiedItems: 1,
    lockedItems: 802,
    handwrittenAnswerMismatches: 19,
    handwrittenAnswerUnclear: 53
  };

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 21차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    if (items.length !== 25 || new Set(items.map(item => item.sourceItemId)).size !== 25) {
      throw new Error(`21차 검수 묶음의 항목 수 또는 중복 오류: ${items.length}`);
    }
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked) throw new Error(`21차 잠금 순서 또는 상태 오류: ${review.sourceItemId}`);
      type.copyCandidateTypeId = review.candidateTypeId;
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
