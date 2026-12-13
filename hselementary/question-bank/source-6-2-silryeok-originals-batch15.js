// 2026-12-13: 6-2 실력 2단원 검수 묶음 17의 원문 확인학습.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH17;
  if (!batch) throw new Error("6-2 실력 원문 17차 등록 전에 검수 묶음을 불러와야 합니다.");

  const P = body => `<p>${body}</p>`;
  const items = [
    {
      sourceItemId: "6-2s-u2-practice-2-original",
      prompt: P("다음 계산의 몫이 큰 것부터 차례로 기호를 써라.") + P("㉠ 1.86 ÷ 1.24　㉡ 5.52 ÷ 2.4<br>㉢ 7.8 ÷ 3.9　㉣ 8.64 ÷ 7.2"),
      answer: "㉡ → ㉢ → ㉠ → ㉣",
      solution: P("네 나눗셈의 몫을 각각 계산해 크기를 비교하면 ㉡, ㉢, ㉠, ㉣ 순이다."),
      resultContract: "ordered-set"
    },
    {
      sourceItemId: "6-2s-u2-practice-3-original",
      prompt: P("다음 식의 계산 결과가 모두 같을 때, ㉠, ㉡, ㉢, ㉣을 큰 것부터 차례로 나열하여라.") + P("㉠ × 40 ÷ 1.6　㉡ × 42 ÷ 1.75<br>㉢ × 52 ÷ 3.25　㉣ × 16 ÷ 0.8"),
      answer: "",
      solution: "",
      resultContract: "ordered-set"
    },
    {
      sourceItemId: "6-2s-u2-practice-4-original",
      prompt: P("□ 안에 알맞은 수를 작은 것부터 차례로 기호를 써라.") + P("㉠ 1.955 ÷ □ = 0.85<br>㉡ 1.25 × □ = 3.5<br>㉢ 6.048 ÷ 1.12 = □"),
      answer: "㉠ → ㉡ → ㉢",
      solution: P("각 식의 빈칸을 계산하면 ㉠의 값은 2.3, ㉡의 값은 2.8, ㉢의 값은 5.4이다. 따라서 작은 것부터의 순서는 ㉠, ㉡, ㉢이다."),
      resultContract: "ordered-set"
    },
    {
      sourceItemId: "6-2s-u2-practice-5-original",
      prompt: P("2.862 ÷ 1.08과 몫이 같은 나눗셈을 모두 찾아라.") + P("① 28.62 ÷ 10.8　② 28.62 ÷ 1.08　③ 2.862 ÷ 108<br>④ 286.2 ÷ 10.8　⑤ 286.2 ÷ 108"),
      answer: "①, ⑤",
      solution: P("나눗셈에서 나누어지는 수와 나누는 수를 같은 수만큼 곱하면 몫은 같다. 이에 해당하는 보기는 ①과 ⑤이다."),
      resultContract: "multiple-select"
    }
  ];

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const item of items) {
    const review = batch.items.find(candidate => candidate.sourceItemId === item.sourceItemId);
    if (!review?.sourceReadable) throw new Error(`17차 원문 전사 검수 기록을 찾지 못했습니다: ${item.sourceItemId}`);
    if (review.verified && (!item.answer || !item.solution)) throw new Error(`활성화 원문에 정답·풀이가 없습니다: ${item.sourceItemId}`);
    if (!review.verified && (item.answer || item.solution)) throw new Error(`잠금 원문에 공개 정답·풀이가 있습니다: ${item.sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[item.sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: item.resultContract,
      sourceItemId: item.sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review.independent,
      handwrittenAnswerMatches: review.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
