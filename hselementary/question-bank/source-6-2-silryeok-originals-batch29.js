// 2026-12-13: 6-2 실력 4단원 검수 묶음 5의 원문 고정 문항.
(function (root) {
  "use strict";

  const P = body => `<p>${body}</p>`;
  const diagram = `<svg viewBox="0 0 270 190" role="img" aria-label="삼각형 ㄱㄴㄷ의 밑변 ㄴㄷ 위에 점 ㄹ과 점 ㅁ이 있고, 꼭짓점 ㄱ에서 두 점까지 선분을 그어 삼각형 ㄱㄹㅁ 내부를 점무늬로 채운 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:300px;height:auto;display:block;margin:8px auto;font-family:inherit"><defs><pattern id="source62-u4-e5m3-stipple" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="#333"/></pattern></defs><polygon points="27,143 128,20 231,143" fill="none" stroke="#222" stroke-width="2"/><polygon points="128,20 64.1,143 120.1,143" fill="url(#source62-u4-e5m3-stipple)" stroke="none"/><path d="M27 143 L64.1 143 L120.1 143 L231 143 M128 20 L64.1 143 M128 20 L120.1 143" fill="none" stroke="#222" stroke-width="2" stroke-linejoin="round"/><text x="128" y="15" text-anchor="middle" font-size="17">ㄱ</text><text x="20" y="158" text-anchor="middle" font-size="17">ㄴ</text><text x="64" y="161" text-anchor="middle" font-size="17">ㄹ</text><text x="121" y="161" text-anchor="middle" font-size="17">ㅁ</text><text x="239" y="158" text-anchor="middle" font-size="17">ㄷ</text></svg>`;
  const sourceItemId = "6-2s-u4-e5-mission-3";

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  const review = root.HSE_SILRYEOK_BATCH29?.items.find(item => item.sourceItemId === sourceItemId);
  if (!review?.sourceReadable || !review.verified || !review.independent || review.handwriting !== "match") {
    throw new Error(`29차 원문 등록 전에 원문·독립 계산·필기 답 일치를 확인해야 합니다: ${sourceItemId}`);
  }
  root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
    prompt: P(`다음 삼각형 ㄱㄴㄷ에서 선분 ㄴㄹ과 선분 ㄹㄷ의 길이의 비는 2:9이고, 선분 ㄴㅁ과 선분 ㅁㄷ의 길이의 비는 5:6이다. 삼각형 ㄱㄴㄷ의 넓이가 176cm²일 때, 삼각형 ㄱㄹㅁ의 넓이는 몇 cm²인가?`) + diagram,
    answer: "48cm²",
    solution: P(`선분 ㄴㄷ을 11부분으로 보면 ㄴㄹ은 2부분, ㄴㅁ은 5부분이므로 ㄹㅁ은 3부분이다. 삼각형 ㄱㄹㅁ의 넓이는 삼각형 ㄱㄴㄷ의 넓이의 3/11이다. 176×3÷11=48이므로 삼각형 ㄱㄹㅁ의 넓이는 48cm²이다.`),
    resultContract: "single-value",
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
