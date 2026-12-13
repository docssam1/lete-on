// 2026-12-13: 6-2 실력 3단원 첫 묶음에서 원문·규칙 그림·계산·필기 답이 일치한 문항만 등록한다.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH21;
  if (!batch) throw new Error("6-2 실력 원문 21차 등록 전에 검수 묶음을 불러와야 합니다.");
  const review = batch.items.find(item => item.sourceItemId === "6-2s-u3-e2-example-1");
  if (!review?.sourceReadable || !review.verified || !review.independent || review.handwriting !== "match") {
    throw new Error("6-2 실력 예제 2-1의 원문·답 검증 상태를 찾지 못했습니다.");
  }

  const P = body => `<p>${body}</p>`;
  const cube = (x, y, size) => {
    const half = size / 2;
    const depth = size / 4;
    return `<g stroke="#111" stroke-width="1.2" stroke-linejoin="round">
      <polygon points="${x},${y} ${x + half},${y - depth} ${x + size},${y} ${x + half},${y + depth}" fill="#fff"/>
      <polygon points="${x},${y} ${x + half},${y + depth} ${x + half},${y + depth + size} ${x},${y + size}" fill="#ddd"/>
      <polygon points="${x + half},${y + depth} ${x + size},${y} ${x + size},${y + size} ${x + half},${y + depth + size}" fill="#f4f4f4"/>
    </g>`;
  };
  function stack(index, startX) {
    const size = 22;
    let markup = "";
    for (let column = 0; column < index; column += 1) {
      const height = index - column;
      for (let level = 0; level < height; level += 1) {
        const x = startX + column * 28;
        const y = 145 - column * 11 - level * 27;
        markup += cube(x, y, size);
      }
    }
    return markup;
  }
  const names = ["첫째", "둘째", "셋째", "넷째", "다섯째"];
  const steps = `<svg viewBox="0 0 820 190" role="img" aria-label="첫째부터 다섯째까지 쌓기나무 모양" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:820px;height:auto;display:block;margin:10px auto">
    ${names.map((name, index) => `<g transform="translate(${index * 162},0)">${stack(index + 1, 18)}<text x="68" y="174" text-anchor="middle" fill="#111" font-family="inherit" font-size="14">${name}</text></g>`).join("")}
  </svg>`;
  const sourceItemId = review.sourceItemId;
  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt: P("오른쪽 그림과 같은 규칙으로 쌓기나무를 쌓으려고 한다. 규칙을 찾아 여섯 번째 모양을 쌓는 데 필요한 쌓기나무는 모두 몇 개인지 구하여라.") + steps,
    answer: "21개",
    solution: P("각 모양의 쌓기나무 수는 1, 3, 6, 10, 15개이고, 늘어나는 수는 차례로 2개, 3개, 4개, 5개이다. 다음에는 6개 늘어나므로 여섯 번째 모양에는 15+6=21개가 필요하다."),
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
