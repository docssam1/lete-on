// 2026-12-13: 6-2 실력 1단원 6차 묶음. 읽을 수 있고 직접 대조한 원문만 등록한다.
(function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}와 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;
  const nestedFraction = (numerator, denominator, label) => `<span class="math-fraction" role="img" aria-label="${label}"><span>${numerator}</span><span>${denominator}</span></span>`;
  const f = (n, d, label = `${d}분의 ${n}`) => nestedFraction(n, d, label);
  const sourceId = n => `6-2s-u1-practice-${n}-original`;

  const originals = {
    [sourceId(28)]: {
      prompt: P(`나영이네 학교의 학생 수는 작년에 876명이었는데 올해는 900명이 되었다. 작년과 올해의 남학생 수는 같고, 올해 여학생 수는 작년 여학생 수의 ${F(1, 20)}만큼 늘었다고 한다. 올해 남학생 수는 몇 명인가?`),
      answer: "396명",
      solution: P(`학생 수의 차는 여학생 수가 늘어난 양이다. 작년 여학생 수의 ${F(1, 20)}가 24명이므로 작년 여학생 수를 구한 뒤 전체 학생 수에서 빼어 남학생 수를 구한다.`),
      resultContract: "single-value"
    },
    [sourceId(30)]: {
      prompt: P(`A⊙B=${F(1, "A×B")}라고 약속할 때 다음을 계산하여라.`) + `<div style="text-align:center">(${F(1, 2)}⊙${F(1, 3)})⊙${F(1, 14)}</div>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },

    [sourceId(33)]: {
      prompt: P("다음을 계산하여라.") + `<div style="text-align:center">${f(1, `1+${F(3, 4)}`, "1과 4분의 3의 합분의 1")}+${f(1, `1−${F(3, 4)}`, "1에서 4분의 3을 뺀 수분의 1")}</div>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },

  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH6?.items.find(entry => entry.sourceItemId === sourceItemId);
    if (!review || review.sourceReadable === false) throw new Error(`6-2 실력 6차 원문 대조 상태를 찾지 못했습니다: ${sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      ...item,
      sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review.independent === true,
      handwrittenAnswerMatches: review.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
