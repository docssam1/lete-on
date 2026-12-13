// 2026-12-13: 6-2 실력 5단원 원문 검수 묶음 3. 상위 미확정 25개를 다시 대조한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_BATCH36 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const previous = root.HSE_SILRYEOK_BATCH35;
  if (!previous) throw new Error("6-2 실력 원문 36차 검수 전에 35차 검수를 불러와야 합니다.");
  const holdSuffix = " 2026-12-13 묶음 3 재검수에서도 확인 필요가 해소되지 않아 잠금을 유지했습니다.";
  const items = previous.items.map(item => ({ ...item, reason: `${item.reason}${holdSuffix}` }));
  const integrityPatch = previous.integrityPatch;

  function apply() {
    if (items.length !== 25
      || items.some((item, index) => item.sourceItemId !== previous.items[index].sourceItemId)
      || items.filter(item => item.verified).length !== 0
      || items.filter(item => item.sourceReadable === false).length !== 19
      || items.filter(item => item.independent).length !== 6
      || items.filter(item => item.handwriting === "mismatch").length !== 1
      || items.some(item => item.candidateTypeId !== null || !item.reason.includes("확인 필요"))) {
      throw new Error("36차 재검수의 순서·판독·답 대조·잠금 상태가 coverage와 다릅니다.");
    }

    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 36차 원문 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.sourceVerified || type.copyOfTypeId || type.copyCandidateTypeId) {
        throw new Error(`36차 재검수에서 잠금이 풀렸거나 copy 후보가 남아 있습니다: ${review.sourceItemId}`);
      }
      type.reviewReason = review.reason;
    }
    return api;
  }

  const api = { items, integrityPatch, apply };
  return api;
});
