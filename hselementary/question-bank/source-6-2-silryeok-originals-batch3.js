// 2026-12-13: 6-2 실력 1단원 3차 대조 원문. 불일치 copy 후보는 고정 원문만 사용한다.
(function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}와 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;
  const L = body => `<div style="text-align:center">${body}</div>`;
  const numberLine = `<svg viewBox="0 0 560 82" role="img" aria-label="가, 나, 다, 라, 마가 표시된 수평선" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:560px;height:auto;display:block;margin:8px auto"><path d="M24 24H536" fill="none" stroke="#111" stroke-width="1.5"/><path d="M24 15V33M112 15V33M312 15V33M414 15V33M536 15V33" fill="none" stroke="#111" stroke-width="1.5"/><g fill="#111" font-family="inherit" font-size="16" text-anchor="middle"><text x="24" y="62">가</text><text x="112" y="62">나</text><text x="312" y="62">다</text><text x="414" y="62">라</text><text x="536" y="62">마</text></g></svg>`;

  const originals = {
    "6-2s-u1-e4-mission-6": {
      prompt: P(`형진이와 주희네 집은 4km 떨어져 있다. 두 사람이 각자의 집에서 서로의 집을 향해 동시에 출발한 후 형진이가 ${M(1, 3, 5)}km를 걸은 후 주희를 만났다. 주희는 2분 동안 ${F(16, 45)}km를 가는 빠르기로 걸었다면 두 사람이 만나는 데 걸리는 시간은 몇 분 몇 초인가?`),
      answer: "13분 30초",
      solution: P(`주희가 걸은 거리는 4−${M(1, 3, 5)}=${M(2, 2, 5)}km이다. 주희의 빠르기는 분당 ${F(16, 45)}÷2=${F(8, 45)}km이므로 만나는 데 걸린 시간은 ${M(2, 2, 5)}÷${F(8, 45)}=${F(27, 2)}분, 즉 13분 30초이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-exploration": {
      prompt: P(`길이가 다른 3개의 막대 ㉠, ㉡, ㉢을 물이 들어있는 물통에 수직으로 넣었더니 ㉠은 ${F(3, 7)}만큼, ㉡은 ${F(5, 8)}만큼 물에 잠겼다. ㉠과 ㉢의 길이의 합이 127cm이고, 막대 ㉡과 ㉢의 길이의 합이 116cm일 때 물통에 들어있는 물의 높이는 몇 cm인지 구하여라. (단, 막대의 두께는 생각하지 않는다.)`),
      answer: "15cm",
      solution: P(`㉠과 ㉢의 길이의 합과 ㉡과 ㉢의 길이의 차이는 127−116=11cm이다. 물의 높이를 □cm라 하면 ㉠의 길이는 □×${F(7, 3)}, ㉡의 길이는 □×${F(8, 5)}이므로 □×(${F(7, 3)}−${F(8, 5)})=11이다. 따라서 물의 높이는 15cm이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-example-1": {
      prompt: P(`하루를 낮과 밤으로 구분했을 때 어느 동짓날의 낮의 길이가 밤의 길이의 ${F(13, 19)}이라면 이날 밤의 길이는 몇 시간 몇 분인지 구하여라.`),
      answer: "14시간 15분",
      solution: P(`낮과 밤의 길이의 비는 13:19이므로 밤의 길이는 24×${F(19, 32)}=${F(57, 4)}시간이다. ${F(57, 4)}시간은 14시간 15분이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-example-2": {
      prompt: P(`직사각형의 한 변의 길이는 ${F(3, 4)}만큼 늘이고, 다른 한 변의 길이는 ${F(2, 7)}만큼 줄여서 새로운 직사각형을 만들었다. 나중 직사각형의 넓이가 280cm²일 때, 처음 직사각형 넓이는 얼마인가?`),
      answer: "224cm²",
      solution: P(`나중 직사각형의 넓이는 처음 넓이의 ${M(1, 1, 4)}×${F(5, 7)}=${F(5, 4)}배이다. 처음 넓이는 280÷${F(5, 4)}=224cm²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-example-3": {
      prompt: P(`가나네 학교의 작년 학생 수는 316명이었고, 올해 학생 수는 349명이다. 올해 남학생 수는 작년과 같고, 여학생 수는 작년 여학생 수보다 ${F(3, 14)}만큼 늘었다. 올해 가나네 학교의 남학생은 몇 명인지 구하여라.`),
      answer: "162명",
      solution: P(`올해 늘어난 학생 수는 여학생 수가 늘어난 수와 같으므로 349−316=33명이다. 작년 여학생 수의 ${F(3, 14)}가 33명이므로 작년 여학생 수는 154명이고, 작년 남학생 수는 316−154=162명이다. 올해 남학생 수는 작년과 같으므로 162명이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-example-4": {
      prompt: P(`다음 그림에서 나와 다 사이의 거리는 가와 나 사이의 거리의 ${M(2, 1, 3)}배이고, 다와 라 사이의 거리는 가와 나 사이의 거리의 ${M(1, 1, 3)}배이다. 가와 라 사이의 거리는 28m이고 다와 마 사이의 거리는 16m일 때, 가와 마 사이의 거리는 몇 m인가?`) + numberLine,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u1-e5-mission-1": {
      prompt: P(`장훈이가 잡은 붕어를 머리, 몸통, 꼬리로 나누어 비교하였더니 머리 길이는 전체의 ${F(2, 9)}, 꼬리의 길이는 머리 길이의 ${F(3, 4)}이다. 몸통의 길이가 ${M(23, 3, 8)}cm일 때, 장훈이가 잡은 붕어의 길이는 몇 cm인가?`),
      answer: "38 1/4cm",
      solution: P(`꼬리의 길이는 전체 길이의 ${F(2, 9)}×${F(3, 4)}=${F(1, 6)}이다. 따라서 몸통은 전체 길이의 1−${F(2, 9)}−${F(1, 6)}=${F(11, 18)}이다. 전체 길이는 ${M(23, 3, 8)}÷${F(11, 18)}=${M(38, 1, 4)}cm이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-mission-2": {
      prompt: P(`다음은 민아의 국어, 수학, 과학 점수에 대한 설명이다. 세 과목 점수의 평균이 84점이라면 수학 점수는 몇 점인지 구하여라.`) + `<p>• 국어 점수는 수학 점수의 ${F(3, 4)}배이다.</p><p>• 과학 점수는 국어 점수의 ${M(1, 1, 6)}배이다.</p>`,
      answer: "96점",
      solution: P(`수학 점수를 □점이라 하면 국어 점수는 □×${F(3, 4)}점, 과학 점수는 □×${F(3, 4)}×${M(1, 1, 6)}=□×${F(7, 8)}점이다. 세 점수의 합은 84×3=252점이므로 □+□×${F(3, 4)}+□×${F(7, 8)}=252이다. 따라서 수학 점수는 96점이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-mission-3": {
      prompt: P(`어느 꽃집에 있는 장미 수는 카네이션 수의 ${M(1, 2, 3)}배이다. 카네이션의 ${F(1, 3)}은 팔았고 나머지의 ${F(3, 4)}은 시들어서 버렸다. 장미의 ${F(3, 5)}을 팔고 남은 카네이션과 장미의 수를 세어 보았더니 모두 45송이였다. 이 꽃집에 처음 있던 장미와 카네이션은 모두 몇 송이인가?`),
      answer: "144송이",
      solution: P(`처음 카네이션 수를 □송이라 하면 남은 카네이션은 □×${F(2, 3)}×${F(1, 4)}=□×${F(1, 6)}송이다. 장미는 □×${M(1, 2, 3)}이고, 남은 장미는 □×${M(1, 2, 3)}×${F(2, 5)}=□×${F(2, 3)}송이다. 남은 수가 45송이이므로 □×(${F(1, 6)}+${F(2, 3)})=45, 처음 카네이션은 54송이, 장미는 90송이다. 합은 144송이이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-mission-4": {
      prompt: P(`직사각형 모양의 땅이 있다. 이 땅의 가로를 ${F(4, 5)}배로 줄이고, 세로를 ${F(6, 5)}배로 늘이면 넓이가 120m²가 된다. 처음 땅의 가로를 ${F(3, 5)}배로 줄이고, 세로를 ${F(7, 5)}배로 늘이면 넓이는 몇 m²인가?`),
      answer: "105m²",
      solution: P(`첫 번째 변형 뒤 넓이는 처음 넓이의 ${F(4, 5)}×${F(6, 5)}=${F(24, 25)}배이므로 처음 넓이는 120÷${F(24, 25)}=125m²이다. 두 번째 변형 뒤 넓이는 125×${F(3, 5)}×${F(7, 5)}=105m²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-mission-5": {
      prompt: P(`두 개의 공 ㉮, ㉯를 같은 높이에서 수직으로 바닥에 떨어뜨렸다. ㉮는 떨어진 높이의 ${F(1, 2)}만큼 튀어 오르고 ㉯는 떨어진 높이의 ${F(1, 5)}만큼 튀어 오른다. 두 공 ㉮, ㉯가 두 번째로 튀어 오른 높이의 차가 ${M(1, 2, 5)}m일 때, 처음 공을 떨어뜨린 높이는 몇 m인지 기약분수로 나타내어라.`),
      answer: "6 2/3m",
      solution: P(`처음 높이를 □m라 하면 두 번째로 튀어 오른 높이의 차는 □×${F(1, 2)}×${F(1, 2)}−□×${F(1, 5)}×${F(1, 5)}=□×${F(21, 100)}이다. □×${F(21, 100)}=${M(1, 2, 5)}이므로 처음 높이는 ${M(6, 2, 3)}m이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e5-mission-6": {
      prompt: P(`어느 자동차가 1시간 25분 동안 ${M(70, 5, 6)}km를 가는 빠르기로 일정하게 가다가, 중간에 빠르기를 반으로 줄였더니 줄이기 전 빠르기로 갔을 때 도착해야 할 시각보다 30분 늦게 도착하였다. 간 거리가 모두 75km일 때, 중간에 속도를 줄인 빠르기로 간 거리는 몇 km인가?`),
      answer: "25km",
      solution: P(`빠르기를 줄이기 전 속력은 ${M(70, 5, 6)}÷${F(17, 12)}=50km/h이다. 빠르기를 반으로 줄여 간 거리만큼 이동 시간이 늘어난다. 30분 동안 50km/h로 갈 수 있는 거리는 25km이므로, 중간에 속도를 줄인 빠르기로 간 거리는 25km이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e6-exploration": {
      prompt: P(`어느 밀가루 공장에서 밀가루 4포대를 생산하는 데 ${M(6, 2, 3)}시간이 걸린다고 한다. 한 포대에 들어있는 밀가루의 무게는 ${M(9, 2, 5)}kg이다. 어느 제빵 회사에서 빵을 만드는 데 밀가루 1156.2kg이 필요해서 이 공장에 주문하였다. 이 공장에서 제빵 회사에 필요한 밀가루를 생산하는 데 걸리는 시간은 모두 몇 시간인가?`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u1-e6-example-1": {
      prompt: P(`㉠을 ㉡으로 나눈 몫은 3.2이고, ㉠을 ㉢으로 나눈 몫은 ${F(4, 5)}이다. 이때 ㉢을 ㉡으로 나눈 몫을 구하여라.`),
      answer: "4",
      solution: P(`㉠÷㉡=3.2이고 ㉠÷㉢=${F(4, 5)}이다. 따라서 ㉢÷㉡=(㉠÷㉡)÷(㉠÷㉢)=3.2÷${F(4, 5)}=4이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e6-example-2": {
      prompt: P(`물통에 물이 ${F(2, 5)}만큼 들어있다. 이 물통에 나머지의 ${F(3, 4)}만큼 물을 채운 다음, 3.5L의 물을 더 넣었더니 남은 부분이 전체의 ${F(1, 10)}이 되었다. 이 물통의 들이는 몇 L인가?`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u1-e6-example-3": {
      prompt: P(`작년에 민호네 학교의 6학년 남학생 수는 여학생 수의 ${F(3, 4)}이었다. 올해에는 6학년 남학생이 4%, 여학생이 3% 증가하여 전체 6학년 학생 수는 362명이 되었다. 올해 6학년 남학생 수를 구하여라.`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u1-e6-example-4": {
      prompt: P(`㉠, ㉡, ㉢, ㉣은 모두 0보다 큰 수이고, 다음 네 식의 계산 결과는 모두 같다. ㉠, ㉡, ㉢, ㉣을 비교하여 큰 수부터 차례로 기호를 써라.`) + P(`㉠ × ${F(3, 5)} ÷ 1.6,　㉡ ÷ 0.3 × ${M(1, 7, 8)},　㉢ × 0.25 × ${M(2, 2, 3)},　㉣ ÷ ${F(4, 5)} ÷ 1.2`),
      answer: "",
      solution: "",
      resultContract: "ordered-list"
    },
    "6-2s-u1-e6-mission-1": {
      prompt: P(`다음을 계산하여라.`) + `<p>(1) 0.75 ÷ (${F(1, 2)} + 0.125) × ${M(6, 1, 4)} − ${M(3, 1, 2)}</p><p>(2) {1 − (${F(1, 2)} + ${F(1, 3)}) × (0.25 + 0.2)} ÷ ${F(1, 6)}</p><p>(3) 0.64 ÷ [${M(2, 8, 21)} × {${M(4, 1, 3)} ÷ (${M(1, 6, 7)} × ${M(3, 1, 3)}) − 0.6} − ${F(3, 14)}]</p>`,
      answer: "4; 15/4; 672/25",
      solution: P(`(1) 0.75÷0.625×6.25−3.5=4이다. (2) 1−${F(5, 6)}×${F(9, 20)}=${F(5, 8)}이므로 ${F(5, 8)}÷${F(1, 6)}=${F(15, 4)}이다. (3) 괄호 안은 ${F(7, 10)}−${F(3, 5)}=${F(1, 10)}이고, 대괄호 안은 ${F(50, 21)}×${F(1, 10)}−${F(3, 14)}=${F(1, 42)}이다. 따라서 ${F(16, 25)}÷${F(1, 42)}=${F(672, 25)}이다.`),
      resultContract: "multi-part"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH3?.items.find(entry => entry.sourceItemId === sourceItemId);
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
