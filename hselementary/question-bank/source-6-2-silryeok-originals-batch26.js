// 2026-12-13: 6-2 실력 4단원 검수 묶음 2. 확인된 원문만 기록하고 미확정 답은 비워 둔다.
(function (root) {
  "use strict";
  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}와 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;
  const L = body => `<div style="text-align:center">${body}</div>`;
  const trapezoidDiagram = `<svg viewBox="0 0 330 190" role="img" aria-label="직사각형 ㄱㄴㄷㄹ을 위쪽의 ㅁ과 아래쪽의 ㅂ을 잇는 선분으로 나눈 그림. 왼쪽 사다리꼴은 가, 오른쪽 사다리꼴은 나" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:330px;height:auto;display:block;margin:8px auto;font-family:inherit"><path d="M28 24H302V164H28Z" fill="white" stroke="#222" stroke-width="1.5"/><line x1="135" y1="24" x2="211" y2="164" stroke="#222" stroke-width="1.5"/><text x="18" y="18" font-size="15">ㄱ</text><text x="306" y="18" font-size="15">ㄴ</text><text x="18" y="181" font-size="15">ㄹ</text><text x="306" y="181" font-size="15">ㄷ</text><text x="130" y="17" font-size="15">ㅁ</text><text x="207" y="181" font-size="15">ㅂ</text><text x="57" y="104" font-size="18">(가)</text><text x="232" y="104" font-size="18">(나)</text></svg>`;
  const originals = {
    "6-2s-u4-e3-example-3": {
      prompt: P(`지후이는 마당에 묘목 두 그루를 심었다. 처음에는 묘목의 길이의 비가 13:9였고, 한 달 후에는 똑같이 20cm씩 자라서 길이의 비가 9:7이 되었다. 두 묘목의 처음 길이는 각각 몇 cm인가?`),
      answer: "52cm, 36cm",
      solution: P(`처음 길이를 각각 13xcm, 9xcm라 하면 (13x+20):(9x+20)=9:7이다. 이를 풀면 x=4이므로 처음 길이는 각각 52cm, 36cm이다.`),
      resultContract: "ordered-pair"
    },
    "6-2s-u4-e3-example-4": {
      prompt: P(`예나, 준우, 민경이는 우표를 모으고 있다. 예나와 민경이가 모은 우표의 장수는 153장이고, 준우와 민경이가 모은 우표의 장수는 189장이다. 예나와 준우가 모은 우표 장수의 비가 4:7일 때, 예나, 준우, 민경이가 모은 우표의 장수를 각각 구하여라.`),
      answer: "48장, 84장, 105장",
      solution: P(`예나와 준우의 우표 수를 4x장, 7x장이라 하면 민경이는 153−4x장이다. 7x+(153−4x)=189에서 x=12이므로 세 사람의 우표 수는 각각 48장, 84장, 105장이다.`),
      resultContract: "ordered-list"
    },

    "6-2s-u4-e3-mission-2": {
      prompt: P(`규석이는 100원짜리 동전과 50원짜리 동전을 합하여 40개 가지고 있다. 규석이가 가진 100원짜리 동전과 50원짜리 동전의 금액의 비가 6:7일 때, 50원짜리 동전은 몇 개인가?`),
      answer: "28개",
      solution: P(`100원짜리와 50원짜리 동전 수를 각각 x개, y개라 하면 x+y=40이고 100x:50y=6:7이다. 이를 풀면 y=28이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e3-mission-3": {
      prompt: P(`어제까지 언니와 동생의 통장에 예금된 금액의 비는 5:3이었으나 오늘 언니가 75000원을 찾고 동생은 10000원을 저금하여 통장에 예금된 금액의 비가 3:4가 되었다. 현재 언니의 통장에는 얼마가 남아 있는가?`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u4-e3-mission-4": {
      prompt: P(`형규와 세민이가 가진 우표 수의 비는 7:3이다. 형규가 우표 6장을 세민이에게 주었더니 형규와 세민이가 가진 우표 수의 비는 3:2가 되었다. 처음에 형규가 가진 우표는 몇 장인가?`),
      answer: "42장",
      solution: P(`처음 우표 수를 각각 7x장, 3x장이라 하면 (7x−6):(3x+6)=3:2이다. 이를 풀면 x=6이므로 처음에 형규가 가진 우표는 42장이다.`),
      resultContract: "single-value"
    },
    "6-2s-u4-e3-mission-5": {
      prompt: P(`1시간에 6분씩 늦게 가는 시계가 있다. 오늘 오후 10시에 시계를 정확히 맞추었다면 다음 날 이 시계가 오후 1시를 가리킬 때, 정확한 시계로는 오후 몇 시 몇 분이겠는가?`),
      answer: "오후 2시 40분",
      solution: P(`시계가 표시한 15시간 동안 실제로는 15×60/54=16시간 40분이 지난다. 오늘 오후 10시에서 16시간 40분 뒤는 다음 날 오후 2시 40분이다.`),
      resultContract: "date-time"
    },
    "6-2s-u4-e4-example-2": {
      prompt: P(`다음을 보고 가, 나, 다를 간단한 자연수의 연비로 나타내어라.`) + L(`가×2 = 나×3 = 다×5`),
      answer: "15:10:6",
      solution: P(`가×2=나×3=다×5의 공통값을 k라 하면 가:나:다는 1/2:1/3:1/5이다. 이를 자연수의 연비로 나타내면 15:10:6이다.`),
      resultContract: "ordered-list"
    },
    "6-2s-u4-e4-example-4": {
      prompt: P(`가, 나, 다 세 개의 원 모양의 바퀴가 맞닿아 돌고 있다. 가와 나의 둘레의 길이의 비는 15:16이고 나와 다의 둘레의 길이의 비는 25:18이다. 가, 나, 다 세 개의 바퀴의 회전수를 간단한 자연수의 연비로 나타내어라.`),
      answer: "",
      solution: "",
      resultContract: "ordered-list"
    },
    "6-2s-u4-e4-mission-1": {
      prompt: P(`다음을 보고 가:나:다를 간단한 자연수의 연비로 나타내어라.`) + L(`가 ÷ ${F(3, 4)} = 나 ÷ ${M(2, 1, 4)},　가 ÷ 6 = 다 ÷ 2.5`),
      answer: "",
      solution: "",
      resultContract: "ordered-list"
    },
    "6-2s-u4-e4-mission-2": {
      prompt: P(`다음 그림은 직사각형 ㄱㄴㄷㄹ을 (가), (나) 두 개의 사다리꼴로 나눈 것이다. 선분 ㄱㅁ과 선분 ㄴㅁ의 비는 2:5이고, 선분 ㄹㅂ과 선분 ㅂㄷ의 비는 2:1일 때, 사다리꼴 (가)와 (나)의 넓이의 비를 간단한 자연수의 비로 나타내어라.`) + trapezoidDiagram,
      answer: "",
      solution: "",
      resultContract: "ordered-list"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH26?.items.find(candidate => candidate.sourceItemId === sourceItemId);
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
