// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 2. 직접 대조한 교재 원문만 등록한다.
(function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}와 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;
  const L = body => `<div style="text-align:center">${body}</div>`;
  const complexFraction = (numerator, denominator) => `<span role="img" style="display:inline-flex;flex-direction:column;align-items:stretch;vertical-align:middle;text-align:center;line-height:1.05;white-space:nowrap;margin:0 .08em"><span style="padding:0 .14em .06em;border-bottom:1px solid #222">${numerator}</span><span style="display:flex;align-items:center;justify-content:center;padding:.06em .12em 0">${denominator}</span></span>`;
  const cards = values => `<span style="white-space:nowrap">${values.map(value => `<span style="display:inline-block;min-width:1.25em;border:1px solid #222;text-align:center;margin:0 .08em">${value}</span>`).join(" ")}</span>`;
  const trapezoid = `<svg viewBox="0 0 340 245" role="img" aria-label="윗변 2와 3분의 1미터, 왼쪽 높이 2미터, 아랫변 3과 6분의 1미터인 음영 사다리꼴 벽" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:340px;height:auto;display:block;margin:10px auto;font-family:inherit"><defs><pattern id="source62-wall-dots" width="2" height="2" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".95" fill="#111"/></pattern></defs><polygon points="75,55 220,55 265,175 75,175" fill="url(#source62-wall-dots)" stroke="#222" stroke-width="1.5"/><path d="M75 42 Q147 12 220 42" fill="none" stroke="#555" stroke-width="1" stroke-dasharray="2 4"/><text x="147" y="31" text-anchor="middle" font-size="15">2⅓ m</text><path d="M61 55 Q31 115 61 175" fill="none" stroke="#555" stroke-width="1" stroke-dasharray="2 4"/><text x="36" y="119" text-anchor="middle" font-size="15">2 m</text><path d="M75 189 Q170 220 265 189" fill="none" stroke="#555" stroke-width="1" stroke-dasharray="2 4"/><text x="170" y="216" text-anchor="middle" font-size="15">3⅙ m</text></svg>`;

  const originals = {
    "6-2s-u1-e2-mission-4": {
      prompt: P(`정현이의 시계는 하루에 ${F(1, 6)}분씩 빨라지고, 장훈이의 시계는 하루에 ${F(1, 10)}분씩 늦어진다. 두 사람의 시계가 5월 2일 낮 12시 정각에 정확한 시각을 가리키고 있었다면 두 사람의 시계가 처음으로 ${F(4, 15)}시간만큼 차이가 나는 때는 몇 월 며칠 몇 시인가?`),
      answer: "7월 1일 낮 12시",
      solution: P(`두 시계의 차이는 하루에 ${F(1, 6)}+${F(1, 10)}=${F(4, 15)}분씩 커진다. ${F(4, 15)}시간은 16분이므로 60일 뒤이며, 5월 2일 낮 12시에서 60일 뒤는 7월 1일 낮 12시이다.`),
      resultContract: "date-time"
    },
    "6-2s-u1-e3-example-4": {
      prompt: P(`다음을 계산하여라.`) + L(`2 − ${complexFraction("1", [1, 3, 5, 7, 9, 11, 13, 15].map(n => complexFraction(String(n), "17")).join(`<span style="padding:0 .08em">+</span>`))}`),
      answer: "111/64",
      solution: P(`${complexFraction("1", [1, 3, 5, 7, 9, 11, 13, 15].map(n => complexFraction(String(n), "17")).join(`<span style="padding:0 .08em">+</span>`))}=${complexFraction("64", "17")}이므로, ${complexFraction("1", complexFraction("64", "17"))}=${F(17, 64)}이다. 따라서 2−${F(17, 64)}=${F(111, 64)}이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e3-mission-1": {
      prompt: P(`가△나=${F("가+나", "가−나")}라고 할 때, 다음을 계산하여라.`) + L(`(${F(1, 3)}△${F(1, 4)})△${F(1, 5)}`),
      answer: "18/17",
      solution: P(`${F(1, 3)}△${F(1, 4)}=7이고, 7△${F(1, 5)}=${F(18, 17)}이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e3-mission-2": {
      prompt: P(`다음을 계산하여라.`) + L(`5+${complexFraction("1", `4+${complexFraction("1", `3+${complexFraction("1", "2")}`)}`)}`),
      answer: "5 7/30",
      solution: P(`3+${F(1, 2)}=${F(7, 2)}, 4+${F(2, 7)}=${F(30, 7)}이므로, 5+${F(7, 30)}=${M(5, 7, 30)}이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e3-mission-3": {
      prompt: P(`다음 식이 성립하도록 하는 자연수 ㉮와 ㉯를 정할 때, ㉮+㉯가 될 수 있는 수 중 가장 작은 수를 구하여라.`) + L(`21÷${F("㉮", 3)}=㉯`),
      answer: "16",
      solution: P(`㉮가 63의 약수일 때 ㉯=${F(63, "㉮")}이다. 자연수 순서쌍은 (1,63), (3,21), (7,9), (9,7), (21,3), (63,1)이고, ㉮+㉯의 가장 작은 값은 16이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e3-mission-4": {
      prompt: P(`수 카드 ${cards([2, 3, 5, 7])}을 한 번씩 모두 사용하여 (가분수)÷(진분수)를 만들려고 한다. 나눗셈의 몫이 가장 클 때의 몫을 구하여라.`),
      answer: "5 5/6",
      solution: P(`가장 큰 몫은 ${F(7, 2)}÷${F(3, 5)}=${F(35, 6)}=${M(5, 5, 6)}이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e3-mission-5": {
      prompt: P(`${M(1, 13, 14)}으로 나누어도 결과가 자연수가 되고, ${M(2, 4, 7)}로 나누어도 결과가 자연수가 되는 분수 중 가장 작은 분수를 구하여라.`),
      answer: "7 5/7",
      solution: P(`${M(1, 13, 14)}=${F(27, 14)}, ${M(2, 4, 7)}=${F(18, 7)}이다. 분자의 최소공배수는 27과 18의 최소공배수인 54이고, 분모의 최대공약수는 14와 7의 최대공약수인 7이다. 따라서 가장 작은 분수는 ${F(54, 7)}=${M(7, 5, 7)}이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e3-mission-6": {
      prompt: P(`㉠, ㉡, ㉢은 1부터 9까지의 서로 다른 자연수이고, ${F(4, "㉠")}, ${F(3, "㉡")}, ${F(2, "㉢")}는 모두 진분수이다. ${F(4, "㉠")}×${F(3, "㉡")}÷${F(2, "㉢")}=1일 때, 세 자리 수 ㉠㉡㉢은 얼마인가?`),
      answer: "946",
      solution: P(`㉠㉡=6×㉢을 만족하고 세 분수가 모두 진분수이며 세 수가 서로 다르도록 하는 수는 ㉠=9, ㉡=4, ㉢=6이다. 따라서 세 자리 수는 946이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-exploration": {
      prompt: P(`가로가 4m, 세로가 ${M(3, 5, 8)}m인 직사각형 모양의 벽을 칠하는 데 페인트를 ${M(2, 1, 6)}L 사용했다. 같은 방법으로 칠할 때, 26L의 페인트로 칠할 수 있는 벽의 넓이는 몇 m²인가?`),
      answer: "174m²",
      solution: P(`처음 벽의 넓이는 4×${M(3, 5, 8)}=${F(29, 2)}m²이다. 같은 비율로 26L의 페인트를 사용하면 ${F(29, 2)}×26÷${M(2, 1, 6)}=174m²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-example-1": {
      prompt: P(`1분 20초 동안 ${M(4, 2, 3)}L의 물이 나오는 수도가 있다. 이 수도에서 1분에 몇 L의 물이 나오는가? 또, 이 수도꼭지로 물 1L를 받으려면 몇 분이 걸리겠는가?`),
      answer: "3 1/2L/분, 2/7분",
      solution: P(`1분 20초는 ${F(4, 3)}분이므로 1분에 나오는 물은 ${M(4, 2, 3)}÷${F(4, 3)}=${F(7, 2)}L이다. 물 1L를 받는 데 걸리는 시간은 1÷${F(7, 2)}=${F(2, 7)}분이다.`),
      resultContract: "ordered-pair"
    },
    "6-2s-u1-e4-example-2": {
      prompt: P(`길이가 13cm인 양초에 불을 붙이고 ${M(1, 3, 5)}시간이 지난 후 남은 길이를 재어 보니 ${M(7, 2, 3)}cm였다. 남은 양초가 다 타는 데 걸리는 시간은 몇 시간 몇 분인가? (단, 양초가 타는 데 걸리는 시간은 일정하다.)`),
      answer: "2시간 18분",
      solution: P(`${M(1, 3, 5)}시간 동안 탄 길이는 13−${M(7, 2, 3)}=${F(16, 3)}cm이다. 남은 길이 ${M(7, 2, 3)}cm가 타는 데 걸리는 시간은 ${M(7, 2, 3)}÷(${F(16, 3)}÷${M(1, 3, 5)})=${F(23, 10)}시간, 즉 2시간 18분이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-example-3": {
      prompt: P(`${F(3, 5)}L의 휘발유로 ${M(9, 7, 10)}km를 달리는 자동차가 있다. 휘발유 32L를 넣은 후 291km를 달렸다면 자동차에 남은 휘발유는 몇 L인가?`),
      answer: "14L",
      solution: P(`291km는 ${M(9, 7, 10)}km의 30배이므로 사용한 휘발유는 ${F(3, 5)}×30=18L이다. 남은 휘발유는 32−18=14L이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-example-4": {
      prompt: P(`일정한 빠르기로 지선이는 ${M(1, 1, 7)}km를 가는 데 ${F(2, 5)}시간이 걸리고, 지나는 ${M(4, 1, 5)}km를 가는 데 ${M(3, 1, 2)}시간이 걸린다. 같은 빠르기로 두 사람이 같은 곳에서 동시에 출발하여 10km 떨어진 장소에 간다면 누가 몇 시간 몇 분 더 먼저 도착하겠는가?`),
      answer: "지선이가 4시간 50분 먼저",
      solution: P(`지선이가 10km를 가는 데는 3시간 30분, 지나는 8시간 20분이 걸린다. 따라서 지선이가 4시간 50분 먼저 도착한다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-mission-1": {
      prompt: P(`다음 그림과 같은 벽을 칠하는 데 페인트를 ${M(1, 1, 2)}L 사용하였다. 페인트 12L로 넓이가 90m²인 벽을 같은 방법으로 칠한다면 페인트가 칠해지지 않은 부분의 넓이는 몇 m²인가?`) + trapezoid,
      answer: "46m²",
      solution: P(`그림의 벽 넓이는 ( ${M(2, 1, 3)}+${M(3, 1, 6)} )×2÷2=5${F(1, 2)}m²이다. 페인트 12L로 칠할 수 있는 넓이는 5${F(1, 2)}×12÷${M(1, 1, 2)}=44m²이므로 칠해지지 않은 넓이는 90−44=46m²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-mission-2": {
      prompt: P(`길이가 ${F(9, 20)}km인 고속열차가 일정한 빠르기로 길이가 ${M(8, 1, 12)}km인 어떤 다리를 완전히 통과하는 데 ${M(2, 3, 5)}분이 걸렸다. 같은 빠르기로 이 열차가 1시간 30분 동안 달린 거리는 몇 km인지 기약분수로 나타내어라.`),
      answer: "295 5/13km",
      solution: P(`다리를 완전히 통과할 때 간 거리는 열차와 다리 길이의 합 ${F(128, 15)}km이다. 속력은 분당 ${F(128, 39)}km이고, 90분 동안 달린 거리는 ${F(3840, 13)}=${M(295, 5, 13)}km이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-mission-3": {
      prompt: P(`길이가 30cm인 양초가 있다. 이 양초에 불을 붙이고 ${M(1, 2, 3)}시간이 지난 후 남은 양초의 길이를 쟀더니 ${M(22, 1, 2)}cm였다. 몇 시간 몇 분이 더 지나면 남은 양초의 길이가 15cm로 되겠는가? (양초는 일정한 빠르기로 탄다.)`),
      answer: "1시간 40분",
      solution: P(`${M(1, 2, 3)}시간 동안 탄 길이는 30−${M(22, 1, 2)}=7${F(1, 2)}cm이다. 남은 길이가 15cm가 되려면 다시 7${F(1, 2)}cm가 타야 하므로 1시간 40분이 걸린다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-mission-4": {
      prompt: P(`${F(17, 20)}m²의 화단을 만드는 데 ${M(2, 4, 5)}kg의 거름이 필요하다. 거름 1.2kg의 가격이 1440원일 때, 17m²의 화단을 만드는 데 필요한 거름의 값은 얼마인가?`),
      answer: "67,200원",
      solution: P(`1m²에 필요한 거름은 ${M(2, 4, 5)}÷${F(17, 20)}kg이다. 17m²에는 56kg이 필요하고, 거름 1kg의 가격은 1440÷1.2=1200원이므로 56×1200=67,200원이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e4-mission-5": {
      prompt: P(`어떤 일을 하는 데 영명이는 9일 동안 전체의 ${F(3, 4)}을 하고, 민구는 15일 동안 전체의 ${F(5, 12)}을 한다. 이 빠르기로 영명이가 4일 동안 일을 한 후 민구가 일을 마치려고 한다. 민구는 며칠 동안 일을 해야 하는지 구하여라.`),
      answer: "24일",
      solution: P(`영명이는 하루에 전체 일의 ${F(1, 12)}을 하고 4일 동안 ${F(1, 3)}을 한다. 남은 일은 ${F(2, 3)}이고, 민구는 하루에 ${F(1, 36)}씩 하므로 24일이 걸린다.`),
      resultContract: "single-value"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH2?.items.find(entry => entry.sourceItemId === sourceItemId);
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
