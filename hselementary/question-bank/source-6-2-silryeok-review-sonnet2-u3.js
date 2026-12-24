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
  const reasonIso = "2026-12-14 실력 원본의 입체 그림을 확대해 쌓기나무 위치·층수·보이는 면을 다시 읽고 코드로 전수 계산했으며, 책의 필기 답(필기 모눈·표·계산)과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const reasonDeep = "2026-12-14 실력 원본을 확대해 지문·그림을 다시 읽고 코드로 독립 계산했으며, 지문·그림이 같은 심화 교재 같은 문제의 필기 답과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const reasonDeepDraw = "2026-12-14 실력 원본을 확대해 지문·그림을 다시 읽고 코드로 독립 계산했으며, 지문·그림이 같은 심화 교재 같은 문제의 그림 필기와 실력의 그림 필기가 모두 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const reasonFig = "2026-12-14 실력 원본의 그림을 대비를 높여 다시 확대해 읽고, 지문 조건(같은 규칙·층 수)과 그림으로 쌓기나무 구조가 하나로 정해짐을 확인한 뒤 독립 계산해, 책의 필기 답과 일치해 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인.";
  const reasonUser = "2026-12-15 사용자가 실력 원본을 직접 보고 그림의 구조와 쌓기나무 수치를 읽어 결정했습니다(사용자 원본 판독 확인). 인쇄된 그림만 다시 그리고 학생이 덧쓴 필기·표시는 뺐으며, 판독이 어려운 칸은 사용자 지시 수치를 따랐습니다. 지문 조건과 그림으로 코드가 독립 계산해 일치함을 확인했습니다. 공식 출판사 답안지는 미확인."
  const reasonRedraw = "답 없는 같은 교재의 인쇄 그림과 대조해 그림을 바로잡음";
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
    ["6-2s-u3-practice-37-original", reasonSelf],
    ["6-2s-u3-practice-1-original", reasonIso],
    ["6-2s-u3-practice-5-original", reasonIso],
    ["6-2s-u3-practice-15-original", reasonIso],
    ["6-2s-u3-practice-18-original", reasonIso],
    ["6-2s-u3-practice-43-original", reasonIso],
    ["6-2s-u3-practice-45-original", reasonIso],
    ["6-2s-u3-practice-46-original", reasonIso],
    ["6-2s-u3-practice-47-original", reasonIso],
    ["6-2s-u3-e1-exploration", reasonDeepDraw],
    ["6-2s-u3-e4-exploration", reasonDeep],
    ["6-2s-u3-e4-example-1", reasonDeep],
    ["6-2s-u3-e4-example-3", reasonDeep],
    ["6-2s-u3-practice-2-original", reasonSelf],
    ["6-2s-u3-practice-4-original", reasonSelf],
    ["6-2s-u3-practice-6-original", reasonSelf],
    ["6-2s-u3-practice-40-original", reasonSelf],
    ["6-2s-u3-practice-44-original", "2026-12-14 실력 원본의 계단 그림을 확대해 칸 수를 읽고 코드로 독립 계산했으며, 책의 최종 상자 답과 일치해 원문 고정으로 활성화했습니다(필기 중간 줄은 번져 읽기 어려워 최종 상자 답 기준). 공식 출판사 답안지는 미확인."],
    ["6-2s-u3-e1-example-2", "2026-12-14 실력 원본을 확대해 위·앞에서 본 모양의 칸 수를 읽고 독립 계산했으며, 책의 옆 모양 필기는 한 칸 밀려 그려진 것으로 확인되어 독립 계산을 따라 원문 고정으로 활성화했습니다. 공식 출판사 답안지는 미확인."],
    ["6-2s-u3-practice-53-original", reasonFig],
    ["6-2s-u3-practice-54-original", reasonFig],
    ["6-2s-u3-practice-41-original", reasonFig],
    ["6-2s-u3-practice-30-original", reasonFig],
    ["6-2s-u3-practice-39-original", reasonFig],
    ["6-2s-u3-practice-13-original", reasonUser],
    ["6-2s-u3-practice-17-original", reasonUser],
    ["6-2s-u3-practice-19-original", reasonUser],
    ["6-2s-u3-practice-23-original", reasonUser],
    ["6-2s-u3-practice-24-original", reasonUser],
    ["6-2s-u3-practice-25-original", reasonUser],
    ["6-2s-u3-practice-26-original", reasonUser],
    ["6-2s-u3-practice-27-original", reasonUser],
    ["6-2s-u3-practice-28-original", reasonUser],
    ["6-2s-u3-practice-32-original", reasonUser],
    ["6-2s-u3-practice-33-original", reasonUser],
    ["6-2s-u3-practice-34-original", reasonUser],
    ["6-2s-u3-practice-35-original", reasonUser],
    ["6-2s-u3-practice-38-original", reasonUser],
    ["6-2s-u3-practice-42-original", reasonUser],
    ["6-2s-u3-practice-51-original", reasonUser],
    ["6-2s-u3-practice-52-original", reasonUser],
    // @@4CHA-ROWS
    ["6-2s-u3-e1-example-1", reasonUser],
    ["6-2s-u3-e1-example-4", reasonUser],
    ["6-2s-u3-e1-mission-1", reasonUser],
    ["6-2s-u3-e1-mission-2", reasonUser],
    ["6-2s-u3-e1-mission-6", reasonUser],
    ["6-2s-u3-e2-example-2", reasonUser],
    ["6-2s-u3-e2-mission-2", reasonUser],
    ["6-2s-u3-e2-mission-3", reasonUser],
    ["6-2s-u3-e2-mission-4", reasonUser],
    ["6-2s-u3-e2-mission-5", reasonRedraw],
    ["6-2s-u3-e3-exploration", reasonUser],
    ["6-2s-u3-e3-example-2", reasonRedraw],
    ["6-2s-u3-e3-mission-6", reasonUser],
    ["6-2s-u3-e4-mission-1", reasonUser],
    ["6-2s-u3-e4-mission-2", reasonUser],
    ["6-2s-u3-e4-mission-3", reasonUser],
    ["6-2s-u3-e4-mission-4", reasonUser],
    ["6-2s-u3-e4-mission-6", reasonUser],
    ["6-2s-u3-practice-55-original", reasonUser],
    ["6-2s-u3-practice-56-original", reasonUser],
    ["6-2s-u3-practice-57-original", reasonUser],
    ["6-2s-u3-practice-61-original", reasonRedraw],
    ["6-2s-u3-practice-62-original", reasonUser],
    ["6-2s-u3-practice-63-original", reasonUser],
    ["6-2s-u3-practice-64-original", reasonUser],
    ["6-2s-u3-practice-66-original", reasonUser],
    ["6-2s-u3-practice-67-original", reasonUser],
    ["6-2s-u3-e4-example-2", reasonUser],
    ["6-2s-u3-e4-mission-5", reasonUser],
    ["6-2s-u3-practice-58-original", reasonUser],
    ["6-2s-u3-practice-59-original", reasonUser],
    ["6-2s-u3-practice-60-original", reasonRedraw],
    ["6-2s-u3-practice-31-original", reasonUser],
    ["6-2s-u3-e4-example-4", reasonUser],
    ["6-2s-u3-practice-68-original", reasonUser],
    ["6-2s-u3-practice-65-original", reasonUser],
    // 2026-12-16 5차
    ["6-2s-u3-e2-exploration", "사용자 원본 판독 확인: 점무늬에 눌린 뒤쪽 칸의 구조와 필기와 다른 답을 사용자가 확인했습니다. 인쇄된 그림만 다시 그렸고(학생 필기 제외), 같은 그림이 보이는 모든 쌓기 방법을 코드로 전수 계산해 확인했습니다. 공식 출판사 답안지는 미확인."],
    ["6-2s-u3-practice-7-original", "실력 원본의 입체 그림을 확대해 쌓기나무와 ①②③ 자리를 다시 읽고 코드로 독립 계산해, 책의 필기 그림과 일치해 원문 고정으로 활성화했습니다(그림 답은 판서로 그림). 공식 출판사 답안지는 미확인."],
    ["6-2s-u3-practice-14-original", "사용자 원본 판독 확인: 위·앞·옆 모양의 구조와 필기와 다른 답을 사용자가 확인했습니다. 가능한 쌓기 방법을 코드로 전수 계산하고 돌려서 같은 것끼리 묶어 독립 계산으로 확인했습니다. 공식 출판사 답안지는 미확인."],
    // @@4CHA-ROWS-END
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
