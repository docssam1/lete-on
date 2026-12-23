// 2026-12-13: 6-2 실력 1단원 7차 묶음. 직접 대조한 원문만 등록한다.
(function (root) {
  "use strict";

  const F = (n, d, label = `${d}분의 ${n}`) => `<span class="math-fraction" role="img" aria-label="${label}"><span>${n}</span><span>${d}</span></span>`;
  const P = body => `<p>${body}</p>`;
  const inner = F(1, 4);
  const nested = F(1, `4+${inner}`, "4와 4분의 1의 합분의 1");
  const denominator = `4+${nested}`;
  const blankFraction = F("□", denominator, "4 더하기, 4 더하기 4분의 1의 역수를 분모로 하는 분수");
  const sourceItemId = "6-2s-u1-practice-35-original";
  const review = root.HSE_SILRYEOK_BATCH7?.items.find(entry => entry.sourceItemId === sourceItemId);
  if (!review || review.sourceReadable === false) throw new Error(`6-2 실력 7차 원문 대조 상태를 찾지 못했습니다: ${sourceItemId}`);

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt: P("다음 □ 안에 알맞은 수를 구하여라.") + `<div style="text-align:center">${blankFraction}=${F(85, 216)}</div>`,
    answer: "1 2/3",
    solution: P(`분모는 4+1÷(4+1/4)=72/17이다. 따라서 □÷(72/17)=85/216이고, □=85/216×72/17=5/3이다.`),
    resultContract: "single-value",
    sourceItemId,
    sourceStructurePreserved: true,
    sourceExact: true,
    independentAnswerCalculated: review.independent === true,
    handwrittenAnswerMatches: review.handwriting === "match",
    publisherAnswerVerified: false,
    officialAnswerVerified: false,
    automaticGrading: false
  };
})(typeof window !== "undefined" ? window : globalThis);
