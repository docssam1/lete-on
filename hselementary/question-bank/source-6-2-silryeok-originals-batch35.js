// 2026-12-13: 6-2 실력 예제 3-3의 읽을 수 있는 원문 도식만 잠금 상태로 등록한다.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH35;
  if (!batch) throw new Error("6-2 실력 원문 35차 등록 전에 검수 묶음을 불러와야 합니다.");
  const review = batch.items.find(item => item.sourceItemId === "6-2s-u5-e3-example-3");
  if (!review || !review.sourceReadable || review.verified) throw new Error("예제 3-3의 읽을 수 있는 잠금 검수 상태가 없습니다.");

  const prompt = `<p>오른쪽 트랙 모양의 도형에서 색칠한 부분의 넓이는 몇 cm²인가? (원주율:3.14)</p><svg viewBox="0 0 440 190" role="img" aria-label="안쪽 지름 30cm, 위아래 폭 10cm인 트랙 모양 도형. 직선 구간은 100cm이며 트랙 부분이 점무늬로 색칠되어 있다." xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:8px auto"><defs><pattern id="source62u5e3e3-track-dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".75" fill="#666"/></pattern></defs><path d="M112 24H312A50 50 0 0 1 312 124H112A50 50 0 0 1 112 24Z M112 44H312A30 30 0 0 1 312 104H112A30 30 0 0 1 112 44Z" fill="url(#source62u5e3e3-track-dots)" fill-rule="evenodd" stroke="#222" stroke-width="2"/><path d="M112 44V104M312 44V104" fill="none" stroke="#222" stroke-width="1.5" stroke-dasharray="2 4"/><path d="M120 44Q137 59 137 74Q137 89 120 104" fill="none" stroke="#222" stroke-width="1.2" stroke-dasharray="2 4"/><circle cx="112" cy="74" r="2.5" fill="#222"/><circle cx="312" cy="74" r="2.5" fill="#222"/><text x="143" y="79" font-size="14">30 cm</text><text x="124" y="40" font-size="13">10 cm</text><text x="124" y="120" font-size="13">10 cm</text><path d="M112 140 Q212 160 312 140" fill="none" stroke="#222" stroke-width="1.4" stroke-dasharray="2 4"/><text x="212" y="166" text-anchor="middle" font-size="14">100 cm</text></svg>`;
  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  root.HSE_TEXTBOOK_ORIGINALS[review.sourceItemId] = {
    prompt,
    answer: "",
    solution: "",
    sourceItemId: review.sourceItemId,
    sourceStructurePreserved: true,
    sourceExact: true,
    independentAnswerCalculated: true,
    handwrittenAnswerMatches: false,
    publisherAnswerVerified: false,
    officialAnswerVerified: false,
    automaticGrading: false,
    resultContract: "single-value"
  };
})(typeof window !== "undefined" ? window : globalThis);
