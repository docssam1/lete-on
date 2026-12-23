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
  const cube = (i, j, k, originX, originY, size, stage, column, level) => {
    const h = Math.sqrt(3) * size / 2;
    const d = size / 2;
    const vertex = (x, y, z) => `${originX + (x + y) * h},${originY + (x - y) * d - z * size}`;
    const face = points => points.map(([x, y, z]) => vertex(x, y, z)).join(" ");
    const top = face([[i, j, k + 1], [i + 1, j, k + 1], [i + 1, j + 1, k + 1], [i, j + 1, k + 1]]);
    const left = face([[i, j, k], [i + 1, j, k], [i + 1, j, k + 1], [i, j, k + 1]]);
    const right = face([[i + 1, j, k], [i + 1, j + 1, k], [i + 1, j + 1, k + 1], [i + 1, j, k + 1]]);
    return `<g data-stack-step="${stage}" data-cube-column="${column}" data-cube-level="${level}" data-cube="true" stroke="#111" stroke-width="1.2" stroke-linejoin="round">
      <polygon points="${top}" fill="#fff" fill-opacity="1"/>
      <polygon points="${left}" fill="#ddd" fill-opacity="1"/>
      <polygon points="${right}" fill="#f4f4f4" fill-opacity="1"/>
    </g>`;
  };
  function stack(index, startX) {
    const size = 18;
    const depth = size / 2;
    const originY = index <= 3 ? 146 : 146 - (index - 1) * depth;
    const cubes = [];
    if (index <= 3) {
      for (let j = 0; j < index; j += 1) {
        for (let k = 0; k <= j; k += 1) cubes.push({ i: 0, j, k, column: j, level: k, stage: index });
      }
    } else {
      for (let i = 0; i < index; i += 1) {
        for (let k = 0; k < index - i; k += 1) cubes.push({ i, j: 0, k, column: i, level: k, stage: index });
      }
    }
    cubes.sort((a, b) => b.j - a.j || a.i - b.i || a.k - b.k);
    return cubes.map(({ i, j, k, stage, column, level }) => cube(i, j, k, startX, originY, size, stage, column, level)).join("");
  }
  const names = ["첫째", "둘째", "셋째", "넷째", "다섯째"];
  const steps = `<svg viewBox="0 0 820 220" role="img" aria-label="첫째부터 다섯째까지 쌓기나무 모양" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:820px;height:auto;display:block;margin:10px auto">
    ${names.map((name, index) => `<g transform="translate(${index * 156},0)">${stack(index + 1, 18)}<text x="${(18 + Math.sqrt(3) * 18 / 2 + index * Math.sqrt(3) * 18 / 4).toFixed(3)}" y="202" transform="translate(${(index * Math.sqrt(3) * 18 / 8).toFixed(3)},0)" text-anchor="middle" fill="#111" font-family="inherit" font-size="14">${name}</text></g>`).join("")}
    <text x="788" y="150" text-anchor="middle" fill="#111" font-family="inherit" font-size="18">…</text>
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
