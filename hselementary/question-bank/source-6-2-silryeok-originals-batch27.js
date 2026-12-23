// 2026-12-13: 6-2 실력 4단원 원문 검수 묶음 3. 확인된 원문만 기록하고 미확정 답은 비워 둔다.
(function (root) {
  "use strict";
  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const P = body => `<p>${body}</p>`;
  const threeCircleDiagram = `<svg viewBox="0 0 340 260" role="img" aria-label="세 개의 원이 겹쳐 있고 가운데 세 원의 공통 부분이 진한 점무늬로 색칠된 그림. 위쪽 원은 ㉠, 왼쪽 원은 ㉡, 오른쪽 원은 ㉢" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:340px;height:auto;display:block;margin:8px auto;font-family:inherit"><defs><pattern id="source62-u4-e4m4-dots" width="2" height="2" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".95" fill="#222"/></pattern><clipPath id="source62-u4-e4m4-left"><circle cx="120" cy="157" r="82"/></clipPath><clipPath id="source62-u4-e4m4-right"><circle cx="220" cy="157" r="82"/></clipPath><clipPath id="source62-u4-e4m4-top"><circle cx="170" cy="105" r="76"/></clipPath></defs><g clip-path="url(#source62-u4-e4m4-left)"><g clip-path="url(#source62-u4-e4m4-right)"><g clip-path="url(#source62-u4-e4m4-top)"><rect x="30" y="20" width="280" height="220" fill="url(#source62-u4-e4m4-dots)"/></g></g></g><circle cx="120" cy="157" r="82" fill="none" stroke="#222" stroke-width="2"/><circle cx="220" cy="157" r="82" fill="none" stroke="#222" stroke-width="2"/><circle cx="170" cy="105" r="76" fill="none" stroke="#222" stroke-width="2"/><text x="170" y="20" text-anchor="middle" font-size="19">㉠</text><text x="35" y="165" text-anchor="middle" font-size="19">㉡</text><text x="305" y="165" text-anchor="middle" font-size="19">㉢</text></svg>`;
  const originals = {
    "6-2s-u4-e4-mission-3": {
      prompt: P(`재용이와 태원이 가진 사탕 수의 비는 3:5이고, 태원이와 지연이가 가진 사탕 수의 비는 2:1이다. 재용이가 지연이보다 사탕을 6개 더 많이 가지고 있을 때, 세 사람이 가지고 있는 사탕은 모두 몇 개인가?`),
      answer: "126개",
      solution: P(`재용이:태원:지연의 비는 6:10:5이다. 재용이와 지연이의 차이는 1이고, 이 차가 6개이므로 전체 사탕 수는 21×6=126개이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e4-mission-4": {
      prompt: P(`다음 그림과 같이 세 개의 원이 겹쳐진 곳에 색칠하였다. 색칠한 부분은 원 ㉠의 ${F(2, 3)}, 원 ㉡의 ${F(1, 5)}, 원 ㉢의 ${F(3, 20)}이다. 원 ㉠, ㉡, ㉢의 넓이를 간단한 자연수의 연비로 나타내어라.`) + threeCircleDiagram,
      answer: "9:30:40",
      solution: P(`색칠한 부분을 S라 하면 원 ㉠, ㉡, ㉢의 넓이의 비는 S÷${F(2, 3)}:S÷${F(1, 5)}:S÷${F(3, 20)}=${F(3, 2)}:5:${F(20, 3)}=9:30:40이다.`),
      resultContract: "ordered-list"
    },
    "6-2s-u4-e4-mission-5": {
      prompt: P(`정인이네 과수원에는 사과나무, 배나무, 감나무가 있다. 배나무는 사과나무의 50%이고, 감나무는 배나무의 4${F(1, 2)}배이다. 사과나무가 감나무보다 35그루 더 적을 때, 배나무의 수를 구하여라.`),
      answer: "14그루",
      solution: P(`사과나무, 배나무, 감나무 수의 비는 1:${F(1, 2)}:${F(9, 4)}=4:2:9이다. 감나무와 사과나무의 차이는 5부분이고, 35그루가 5부분이므로 배나무는 2×7=14그루이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e4-mission-6": {
      prompt: P(`50원짜리, 100원짜리, 500원짜리 동전이 있다. 50원짜리와 100원짜리 동전 수의 비는 2:3이고, 100원짜리와 500원짜리 동전 수의 비는 5:4이다. 50원짜리, 100원짜리, 500원짜리 동전의 금액의 합이 56000원일 때, 동전은 모두 몇 개인가?`),
      answer: "259개",
      solution: P(`세 종류 동전 수의 비는 10:15:12이다. 이 비율 한 묶음의 금액은 500+1500+6000=8000원이고, 56000원은 7묶음이다. 동전 수는 (10+15+12)×7=259개이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e5-exploration": {
      prompt: P(`(1) 갑과 을이 합하여 1200만 원을 투자하여 150만 원의 이익금을 얻었다. 이익금을 투자한 금액의 비로 비례배분할 때, 갑이 받은 이익금이 90만 원이라면, 을이 투자한 금액은 얼마인가?`) + P(`(2) 언니와 나, 동생이 ${F(3, 4)}:${F(1, 2)}:${F(3, 8)}의 연비로 돈을 내서 아버지 선물을 사기로 하였다. 언니가 낸 돈이 15000원일 때, 세 사람이 낸 돈의 합은 얼마인가?`),
      answer: "",
      solution: "",
      resultContract: "ordered-pair"
    },
    "6-2s-u4-e5-example-1": {
      prompt: P(`구슬 88개를 민우, 호준, 승주 세 명이 나누어 가졌다. 민우와 호준이가 가진 구슬의 비는 2:3이고, 승주가 가진 구슬은 호준이가 가진 구슬의 2배이다. 승주가 가진 구슬은 몇 개인가?`),
      answer: "48개",
      solution: P(`민우:호준:승주의 구슬 수의 비는 2:3:6이다. 전체 11부분이 88개이므로 승주가 가진 구슬은 88×6÷11=48개이다.`),
      resultContract: "single-value"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH27?.items.find(candidate => candidate.sourceItemId === sourceItemId);
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      ...item,
      sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review?.independent === true,
      handwrittenAnswerMatches: review?.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
