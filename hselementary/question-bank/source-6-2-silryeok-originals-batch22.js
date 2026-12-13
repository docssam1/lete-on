// 2026-12-13: 6-2 실력 3단원 묶음 2에서 원문·위쪽 도식·표·독립 계산·필기 답이 일치한 문항만 등록한다.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH22;
  if (!batch) throw new Error("6-2 실력 원문 22차 등록 전에 검수 묶음을 불러와야 합니다.");
  const sourceItemId = "6-2s-u3-e3-example-3";
  const review = batch.items.find(item => item.sourceItemId === sourceItemId);
  if (!review?.sourceReadable || !review.verified || !review.independent || review.handwriting !== "match") {
    throw new Error("6-2 실력 예제 3-3의 원문·답 검증 상태를 찾지 못했습니다.");
  }

  const prompt = `<p>다음 그림은 쌓기나무를 쌓아 만든 모양을 위에서 본 모양으로, 각 칸의 수는 그 칸에 쌓아 올린 쌓기나무의 개수이다. 이 쌓기나무 모양의 바닥면을 포함한 모든 겉면에 페인트를 칠했을 때, 색칠된 면의 수가 같은 쌓기나무들은 각각 몇 개인지 다음 표의 각 칸에 알맞은 수를 써 넣어라.</p>`;
  const diagram = `<svg viewBox="0 0 900 250" role="img" aria-label="위에서 본 쌓기나무 높이 도식과 색칠된 면 수별 응답표" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:900px;height:auto;display:block;margin:10px auto">
    <g fill="none" stroke="#111" stroke-width="2">
      <rect x="140" y="25" width="58" height="58"/><rect x="198" y="25" width="58" height="58"/>
      <rect x="24" y="83" width="58" height="58"/><rect x="82" y="83" width="58" height="58"/><rect x="140" y="83" width="58" height="58"/><rect x="198" y="83" width="58" height="58"/>
      <rect x="24" y="141" width="58" height="58"/><rect x="82" y="141" width="58" height="58"/><rect x="140" y="141" width="58" height="58"/>
    </g>
    <g fill="#111" font-family="inherit" font-size="34" text-anchor="middle" dominant-baseline="central">
      <text x="169" y="54">2</text><text x="227" y="54">2</text>
      <text x="53" y="112">4</text><text x="111" y="112">3</text><text x="169" y="112">2</text><text x="227" y="112">1</text>
      <text x="53" y="170">3</text><text x="111" y="170">2</text><text x="169" y="170">1</text>
    </g>
    <g fill="none" stroke="#111" stroke-width="2">
      <path d="M370 77H844V181H370Z M449 77V181 M528 77V181 M607 77V181 M686 77V181 M765 77V181 M370 129H844"/>
    </g>
    <g fill="#111" font-family="inherit" font-size="31" text-anchor="middle" dominant-baseline="central">
      <text x="409.5" y="103">0</text><text x="488.5" y="103">1</text><text x="567.5" y="103">2</text><text x="646.5" y="103">3</text><text x="725.5" y="103">4</text><text x="804.5" y="103">5</text>
    </g>
  </svg>`;
  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt: prompt + diagram,
    answer: "0, 2, 5, 7, 5, 1",
    solution: "각 칸에 표시된 높이대로 쌓기나무를 놓고, 각 쌓기나무의 위·아래·네 옆면 가운데 다른 쌓기나무와 맞닿지 않은 면을 세어 노출 면 수별로 분류한 뒤 개수를 합산한다.",
    resultContract: review.contract,
    sourceItemId,
    sourceStructurePreserved: true,
    sourceExact: true,
    independentAnswerCalculated: true,
    handwrittenAnswerMatches: true,
    publisherAnswerVerified: false,
    officialAnswerVerified: false,
    automaticGrading: false
  };
})(typeof window !== "undefined" ? window : globalThis);
