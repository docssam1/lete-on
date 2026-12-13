// 2026-12-13: 6-2 실력 6단원 원문 검수 묶음 2에서 확인한 원문만 등록한다.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH38;
  if (!batch) throw new Error("6-2 실력 원문 37차 등록 전에 검수 묶음을 불러와야 합니다.");

  const P = body => `<p>${body}</p>`;
  const svg = (viewBox, label, body, width = 420) => `<svg viewBox="${viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:${width}px;height:auto;display:block;margin:10px auto;font-family:inherit">${body}</svg>`;
  const F = label => `<g fill="none" stroke="#222" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${label}</g>`;

  const twoCylinders = svg("0 0 470 225", "반지름 3cm 높이 10cm인 원기둥 ㄱ과 반지름 5cm 높이 5cm인 원기둥 ㄴ", `
    <g fill="#eee" stroke="#222" stroke-width="2">
      <path d="M83 62a42 14 0 0 1 84 0v100a42 14 0 0 1-84 0z"/>
      <ellipse cx="125" cy="62" rx="42" ry="14" fill="#fff"/>
      <path d="M83 162a42 14 0 0 0 84 0" fill="none" stroke-dasharray="4 4"/>
      <path d="M275 93a58 19 0 0 1 116 0v69a58 19 0 0 1-116 0z"/>
      <ellipse cx="333" cy="93" rx="58" ry="19" fill="#fff"/>
      <path d="M275 162a58 19 0 0 0 116 0" fill="none" stroke-dasharray="4 4"/>
    </g>
    ${F('<path d="M125 62H167M333 93H391M173 62V162M397 93V162" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/>')}
    <text x="170" y="52" font-size="15">3 cm</text><text x="394" y="84" font-size="15">5 cm</text>
    <text x="180" y="119" font-size="15">10 cm</text><text x="405" y="133" font-size="15">5 cm</text>
    <text x="125" y="201" text-anchor="middle" font-size="16">ㄱ</text><text x="333" y="201" text-anchor="middle" font-size="16">ㄴ</text>`);

  const entries = {
    "6-2s-u6-e4-mission-1": {
      prompt: P("다음 원기둥의 겉넓이의 차를 구하여라. (원주율: 3.14)") + twoCylinders,
      answer: "69.08cm²",
      solution: P("원기둥의 겉넓이는 밑면 두 개의 넓이와 옆면의 넓이의 합이다. 두 원기둥의 겉넓이를 각각 구한 뒤 차를 구한다.")
    }
  };

  root.HSE_SILRYEOK_BATCH38_ORIGINALS = entries;
  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const review of batch.items) {
    if (review.sourceReadable === false) continue;
    const item = entries[review.sourceItemId] || root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId];
    if (!item) throw new Error(`37차 원문 지문을 찾지 못했습니다: ${review.sourceItemId}`);
    if (review.verified && (!item.answer || !item.solution)) throw new Error(`검증된 37차 원문에 정답·풀이가 없습니다: ${review.sourceItemId}`);
    if (!review.verified && (item.answer || item.solution)) throw new Error(`잠금 유지 문항에 답 또는 풀이가 노출됩니다: ${review.sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
      prompt: item.prompt,
      answer: item.answer,
      solution: item.solution,
      resultContract: review.contract,
      sourceItemId: review.sourceItemId,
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
