// 2026-12-14 (Sonnet): 6-2 실력 2단원 잠긴 확인학습 재검수(2차). 원본 필기와 독립 계산이 일치한 59문항을 연다. 나머지 잠긴 문항은 건드리지 않는다.
// 원문 파일(source-6-2-silryeok-originals-sonnet2-u2.js)을 먼저 싣고, 기존 review-batch·originals·review-sonnet 파일보다 뒤에 싣는다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET2_U2 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";
  const originals = root.HSE_SILRYEOK_SONNET2_U2_ORIGINALS;
  if (!originals) throw new Error("6-2 실력 Sonnet2 U2 원문 파일을 먼저 불러와야 합니다.");
  const releasedReason = "원문 PDF의 문장·수·단위·답 형식을 다시 대조하고 독립 계산과 책의 필기 답이 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const items = [
    { sourceItemId: "6-2s-u2-practice-3-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "ordered-set", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-7-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-9-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-10-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-11-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-12-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-17-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-19-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-20-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-21-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-22-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-23-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-24-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-25-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-26-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-27-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-37-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-38-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-39-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-42-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-45-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-46-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-47-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-48-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-49-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-51-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-52-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-53-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-54-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-55-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-57-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-58-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 경시판의 같은 문제에서도 필기가 일치함." },
    { sourceItemId: "6-2s-u2-practice-59-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-60-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-61-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-63-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-64-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-67-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-69-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-70-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-72-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-81-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-83-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-84-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-85-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-86-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-87-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-89-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-90-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-91-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-92-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-93-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-94-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-95-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-96-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-100-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-101-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-103-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." },
    { sourceItemId: "6-2s-u2-practice-104-original", candidateTypeId: null, sourceReadable: true, verified: true, independent: true, handwriting: "match", contract: "single-value", reason: releasedReason + " 같은 문제는 다른 판에서 찾지 못해 실력 원본의 필기로만 확인." }
  ];
  const integrityPatch = {};
  function apply() {
    if (items.length !== 59 || new Set(items.map(item => item.sourceItemId)).size !== 59) throw new Error("Sonnet2 U2 검수 묶음은 59개 문항이어야 합니다.");
    for (const item of items) if (!originals[item.sourceItemId]) throw new Error(`원문 누락: ${item.sourceItemId}`);
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 Sonnet2 U2 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type || !type.reviewLocked || type.copyOfTypeId) throw new Error(`Sonnet2 U2 잠금 상태 오류: ${review.sourceItemId}`);
      root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
        ...originals[review.sourceItemId], sourceItemId: review.sourceItemId, sourceStructurePreserved: true, sourceExact: true,
        independentAnswerCalculated: true, handwrittenAnswerMatches: true, publisherAnswerVerified: false, officialAnswerVerified: false, automaticGrading: false
      };
      type.copyCandidateTypeId = null;
      type.copyOfTypeId = null;
      type.copyRelation = null;
      type.candidateMatchesSource = false;
      type.fixedOriginalRegistered = true;
      type.fixedOriginalVerified = true;
      type.fixedOriginalOnly = true;
      type.sourceVerified = true;
      type.reviewLocked = false;
      type.reviewReason = review.reason;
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
  const api = { items, originals, integrityPatch, apply };
  return api;
});
