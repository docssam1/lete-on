// 2026-12-14: 6-2 실력 3단원 확인학습 2차 재검수(Sonnet). 원문 PDF를 확대해 읽고 쌓기나무 개수·보이는 모양은 코드로 독립 계산했다.
// 지문·그림이 실력과 완전히 같은 문항만 심화·경시 답지를 근거로 썼다(확인학습 8번). 나머지 확인학습은 이 파일에서 다루지 않고 잠금을 유지한다.
(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SILRYEOK_SONNET2_U3 = api;
  api.apply();
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";
  const originalsApi = root.HSE_SILRYEOK_SONNET2_U3_ORIGINALS || (typeof require === "function" ? require("./source-6-2-silryeok-originals-sonnet2-u3.js") : null);
  if (!originalsApi) throw new Error("3단원 확인학습 2차 원문 파일을 먼저 불러와야 합니다.");
  const entries = originalsApi.entries;
  const reasonSelf = "2026-12-14 실력 원본을 확대해 지문·도식을 다시 읽고 독립 계산해, 책의 필기 답과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const reasonKey = "2026-12-14 실력 원본을 확대해 읽고 독립 계산했으며, 지문·그림이 완전히 같은 경시판 필기와 책의 필기 모양이 모두 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const rows = [
    ["6-2s-u3-practice-3-original", reasonSelf],
    ["6-2s-u3-practice-8-original", reasonKey],
    ["6-2s-u3-practice-29-original", reasonSelf],
    ["6-2s-u3-practice-9-original", reasonSelf],
    ["6-2s-u3-practice-10-original", reasonSelf],
    ["6-2s-u3-practice-11-original", reasonSelf],
    ["6-2s-u3-practice-12-original", reasonSelf],
    ["6-2s-u3-practice-16-original", reasonSelf],
    ["6-2s-u3-practice-20-original", reasonSelf],
    ["6-2s-u3-practice-21-original", reasonSelf],
    ["6-2s-u3-practice-22-original", reasonSelf],
    ["6-2s-u3-practice-48-original", reasonSelf],
    ["6-2s-u3-practice-49-original", reasonSelf],
    ["6-2s-u3-practice-50-original", reasonSelf],
    ["6-2s-u3-practice-36-original", reasonSelf],
    ["6-2s-u3-practice-37-original", reasonSelf]
  ];
  const items = rows.map(([sourceItemId, reason]) => ({
    typeId: sourceItemId, sourceItemId, candidateTypeId: null, sourceReadable: true, verified: true, independent: true,
    handwriting: "match", contract: entries[sourceItemId].contract, reason
  }));
  const integrityPatch = {};

  function apply() {
    const semester = root.HSE_CURRICULUM?.semesters.find(item => item.id === "6-2");
    if (!semester) throw new Error("6-2 실력 3단원 확인학습 2차 검수는 6-2 교육과정 뒤에 불러와야 합니다.");
    const types = semester.units.flatMap(unit => unit.subunits || []).flatMap(group => group.types || []);
    root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
    for (const review of items) {
      const type = types.find(candidate => candidate.sourceItemId === review.sourceItemId);
      if (!type) throw new Error(`3단원 확인학습 2차 검수 유형 없음: ${review.sourceItemId}`);
      if (!type.reviewLocked) throw new Error(`3단원 확인학습 2차 검수 잠금 상태 오류: ${review.sourceItemId}`);
      const entry = entries[review.sourceItemId];
      root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
        prompt: entry.prompt, answer: entry.answer, solution: entry.solution,
        ...(entry.answerVisual ? { answerVisual: entry.answerVisual } : {}),
        resultContract: review.contract, sourceItemId: review.sourceItemId,
        sourceStructurePreserved: true, sourceExact: true,
        independentAnswerCalculated: true, handwrittenAnswerMatches: true,
        publisherAnswerVerified: false, officialAnswerVerified: false, automaticGrading: false
      };
      Object.assign(type, {
        copyCandidateTypeId: null, copyOfTypeId: null, copyRelation: null, candidateMatchesSource: false,
        fixedOriginalRegistered: true, fixedOriginalVerified: true, fixedOriginalOnly: true, sourceVerified: true,
        reviewLocked: false, reviewReason: review.reason, generationMode: "fixed-textbook-original",
        verifiedVariantCount: 1, verifiedVariantTarget: 1, resultContract: review.contract,
        independentAnswerCalculated: true, handwrittenAnswerMatches: true, answerVisualRequired: false, answerVisualStatus: ""
      });
    }
    return api;
  }
  const api = { items, integrityPatch, apply };
  return api;
});
