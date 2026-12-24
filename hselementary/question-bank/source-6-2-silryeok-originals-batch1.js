// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 1. 미확인 항목은 정답/풀이를 싣지 않는다.
(function (root) {
  "use strict";
  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}과 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;
  const L = body => `<div style="text-align:center">${body}</div>`;
  const C = (numerator, denominator, label) => `<span class="math-fraction" role="img" aria-label="${label || "복합분수"}"><span>${numerator}</span><span>${denominator}</span></span>`;
  const circle = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="white" stroke="#222" stroke-width="1.4"/>`;
  const tick = (x, y1, y2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#222" stroke-width="1.4"/>`;
  const numberLine = `<svg viewBox="0 0 440 70" role="img" aria-label="같은 간격의 눈금이 있는 수직선" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:8px auto;font-family:inherit"><line x1="24" y1="32" x2="416" y2="32" stroke="#222" stroke-width="1.4"/>${Array.from({ length: 8 }, (_, i) => tick(24 + i * 56, 24, 40)).join("")}${Array.from({ length: 7 }, (_, i) => `<path d="M${24 + i * 56} 29 Q${52 + i * 56} 2 ${80 + i * 56} 29" fill="none" stroke="#555" stroke-width="1.1" stroke-dasharray="2 3"/>`).join("")}</svg><div style="position:relative;width:calc(100% - 48px);max-width:392px;height:28px;margin:-2px auto 0;font-size:15px"><span style="position:absolute;left:0">${F(9, 20)}</span><span style="position:absolute;left:42.857%;transform:translateX(-50%)">①</span><span style="position:absolute;right:0">${F(4, 5)}</span></div>`;
  const areaDiagram = `<svg viewBox="0 0 180 145" role="img" aria-label="직사각형과 삼각형이 겹치고 겹친 부분을 색칠한 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:180px;height:auto;display:block;margin:8px auto;font-family:inherit"><path d="M18 94L72 32L142 83L88 132Z" fill="none" stroke="#222" stroke-width="1.4"/><path d="M38 113L147 16L113 128Z" fill="none" stroke="#222" stroke-width="1.4"/><path d="M89 59L117 51L106 93Z" fill="#bbb" stroke="#222" stroke-width="1.1"/></svg>`;
  const rectangleDiagram = `<div style="position:relative;width:360px;max-width:100%;margin:8px auto;text-align:center"><div>${M(8, 4, 5)} cm</div><svg viewBox="0 0 360 205" role="img" aria-label="가로가 8과 5분의 4 센티미터인 직사각형, 밑변을 네 등분하고 오른쪽 끝에 색칠한 삼각형이 있는 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;margin:0 auto"><path d="M35 32 Q179 1 323 32" fill="none" stroke="#555" stroke-width="1" stroke-dasharray="3 3"/><rect x="35" y="38" width="288" height="128" fill="white" stroke="#222" stroke-width="1.4"/><polygon points="251,166 323,166 323,38" fill="#ddd" stroke="#222" stroke-width="1.2"/><line x1="323" y1="38" x2="251" y2="166" stroke="#222" stroke-width="1.2"/><path d="M263 164L320 107 M278 164L320 122 M294 164L320 138 M309 164L320 153" fill="none" stroke="#444" stroke-width="0.8"/><line x1="107" y1="160" x2="103" y2="171" stroke="#222"/><line x1="179" y1="160" x2="175" y2="171" stroke="#222"/><line x1="251" y1="160" x2="247" y2="171" stroke="#222"/></svg><span style="position:absolute;left:17px;top:24px">ㄱ</span><span style="position:absolute;right:15px;top:24px">ㄹ</span><span style="position:absolute;left:17px;top:150px">ㄴ</span><span style="position:absolute;left:68%;top:150px">ㅁ</span><span style="position:absolute;right:14px;top:150px">ㄷ</span></div>`;
  const cards = values => `<span style="white-space:nowrap">${values.map(value => `<span style="display:inline-block;min-width:1.3em;border:1px solid #222;text-align:center;margin:0 .08em">${value}</span>`).join(" ")}</span>`;
  const originals = {
    "6-2s-u1-e1-exploration": {
      prompt: `<ol><li>${F(5, 8)} ÷ 4는 얼마인가?</li><li>㉮=${F("㉡", "㉠")} ÷ 3, ㉯=${F("㉡", "㉠")} ÷ ${F(3, 2)}, ㉰=${F("㉡", "㉠")} ÷ ${F(3, 4)}일 때, ㉯는 ㉮의 몇 배인가? 또, ㉰는 ㉮의 몇 배인가?</li><li>위의 (1), (2)를 이용하여 ${F(5, 8)} ÷ ${F(4, 7)}은 어떻게 계산하면 될지 생각해 보자.</li><li>${F(5, 8)} ÷ ${F(4, 7)} = ${F(35, 32)}를 이용하여 짧은 글짓기를 해 보아라.</li></ol>`,
      answer: "", solution: "", sourceExact: true, resultContract: "multi-part-open-response"
    },
    "6-2s-u1-e1-example-2": {
      prompt: P(`다음 두 식의 계산 결과가 같을 때, □ 안에 알맞은 수를 구하여라.`) + L(`(가) ${M(2, 2, 5)} ÷ □ × ${F(1, 4)}　　(나) ${F(5, 6)} ÷ ${M(1, 2, 3)} × ${F(4, 5)}`),
      answer: "", solution: "", sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e1-example-3": {
      prompt: P(`${M(3, 3, 8)}을 어떤 분수로 나누어야 할 것을 잘못하여 ${F(3, 8)}을 어떤 분수로 나누었더니 ${F(5, 6)}가 되었다. 바르게 계산하면 얼마인지 기약분수로 나타내어라.`),
      answer: "7 1/2", solution: P(`잘못 계산한 식에서 나누는 분수는 ${F(3, 8)} ÷ ${F(5, 6)} = ${F(9, 20)}이다. 따라서 바른 계산은 ${M(3, 3, 8)} ÷ ${F(9, 20)} = ${M(7, 1, 2)}이다.`), sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e1-example-4": {
      prompt: P(`다음과 같은 규칙으로 식이 나열되어 있다. 6번째 식을 계산한 값을 8번째 식을 계산한 값으로 나눈 몫을 구하여라.`) + L(`1 ÷ ${F(1, 2)},　${F(1, 2)} ÷ ${F(2, 3)},　${F(1, 3)} ÷ ${F(3, 4)},　${F(1, 4)} ÷ ${F(4, 5)},　……,　${F(1, 5)} ÷ ${F(5, 6)},　${F(1, 6)} ÷ ${F(6, 7)},　${F(1, 7)} ÷ ${F(7, 8)},　${F(1, 8)} ÷ ${F(8, 9)}`),
      answer: "112/81", solution: P(`${F(1, 6)} ÷ ${F(6, 7)} = ${F(7, 36)}, ${F(1, 8)} ÷ ${F(8, 9)} = ${F(9, 64)}이므로 ${F(7, 36)} ÷ ${F(9, 64)} = ${F(112, 81)}이다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e1-mission-1": {
      prompt: P(`다음 수직선에서 ① ÷ ${F(7, 8)}의 값을 구하여라.`) + numberLine,
      answer: "24/35", solution: P(`수직선에서 ①은 ${F(3, 5)}이므로 ${F(3, 5)} ÷ ${F(7, 8)} = ${F(3, 5)} × ${F(8, 7)} = ${F(24, 35)}이다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e1-mission-2": {
      prompt: P(`${F(15, 26)}을 어떤 수로 나누어야 할 것을 잘못하여 ${F(15, 26)}에 어떤 수를 곱하였더니 ${F(3, 8)}이 되었다. 바르게 계산한 값을 구하여라.`),
      answer: "150/169", solution: P(`잘못 계산한 식에서 어떤 수는 ${F(3, 8)} ÷ ${F(15, 26)} = ${F(13, 20)}이다. 바르게 계산하면 ${F(15, 26)} ÷ ${F(13, 20)} = ${F(150, 169)}이다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e1-mission-3": {
      prompt: P(`다음 식의 □에 알맞은 수를 구하여라.`) + L(`52 × (1 + ${F(2, 7)} − ${F(47, 91)}) ÷ □ ÷ (1 − ${F(2, 9)} − ${F(1, 7)}) = 21`),
      answer: "3", solution: P(`첫 괄호는 ${F(10, 13)}, 뒤 괄호는 ${F(40, 63)}이므로 ${F(52, 1)} × ${F(10, 13)} ÷ □ ÷ ${F(40, 63)} = 21이다. 이를 계산하면 63 ÷ □ = 21이므로 □=3이다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e1-mission-4": {
      prompt: P(`다음을 계산한 결과는 모두 같다. A, B, C, D를 작은 것부터 차례로 나열하여라.`) + L(`A × ${F(5, 6)}　　B × ${M(1, 1, 4)}　　C ÷ ${M(1, 1, 4)}　　D ÷ ${F(2, 3)}`),
      answer: "D, B, A, C", solution: P(`같은 값을 k라 하면 A=${F(6, 5)}k, B=${F(4, 5)}k, C=${F(5, 4)}k, D=${F(2, 3)}k이므로 D, B, A, C 순이다.`),
      sourceExact: true, resultContract: "ordered-list"
    },
    "6-2s-u1-e1-mission-5": {
      prompt: P(`${F(11, 19)}의 분모와 분자에 각각 같은 수를 더한 후 ${M(1, 5, 8)}를 곱하였더니 ${M(1, 1, 8)}이 되었다. ${F(11, 19)}의 분모와 분자에 더한 수는 얼마인가?`),
      answer: "", solution: "", sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e1-mission-6": {
      prompt: P(`다음과 같은 규칙으로 식이 놓여 있다. 5번째 식의 계산 결과를 7번째 식의 계산 결과로 나눈 몫을 구하여라.`) + L(`${F(3, 2)} ÷ ${F(3, 4)},　${F(4, 3)} ÷ ${F(4, 5)},　${F(5, 4)} ÷ ${F(5, 6)},　……`),
      answer: "1 1/15", solution: P(`5번째 식은 ${F(7, 6)} ÷ ${F(7, 8)} = ${F(4, 3)}이고, 7번째 식은 ${F(9, 8)} ÷ ${F(9, 10)} = ${F(5, 4)}이다. 따라서 ${F(4, 3)} ÷ ${F(5, 4)} = ${M(1, 1, 15)}이다.`), sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-exploration": {
      prompt: P(`빈 물병에 전체 들이의 ${F(3, 8)}만큼 물을 넣고 그 무게를 재어 보니 424g이었고, 넣은 물의 ${F(5, 6)}만큼을 마신 후 다시 무게를 재어 보니 304g이었다. 빈 물병의 무게는 몇 g인지 구하여라.`),
      answer: "", solution: "", sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-example-1": {
      prompt: P(`${M(33, 9, 10)} L들이 물통에 12L의 물이 들어 있다. 들이가 각각 ${M(1, 2, 5)} L, ${M(2, 1, 4)} L인 두 그릇을 사용하여 이 물통에 물을 가득 채우려고 한다. 두 그릇을 같은 횟수만큼 사용한다면 물을 적어도 몇 번씩 부어야 하는가?`),
      answer: "6번씩", solution: P(`더 넣을 물은 ${M(33, 9, 10)}−12=${M(21, 9, 10)}L이다. 두 그릇을 한 번씩 사용하면 ${M(1, 2, 5)}+${M(2, 1, 4)}=${F(73, 20)}L이므로 두 그릇을 각각 6번씩 사용한다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-example-2": {
      prompt: P(`한 자루에 15kg씩 들어 있는 설탕 두 자루를 한 봉지에 ${M(2, 1, 5)}kg씩 나누어 담아 한 봉지에 12,500원씩 받고 판매한다면 설탕의 최대 판매 금액은 얼마인가? 또, 팔고 남은 설탕은 몇 kg인가?`),
      answer: "", solution: "", sourceExact: true, resultContract: "ordered-pair"
    },
    "6-2s-u1-e2-example-3": {
      prompt: P(`오른쪽 그림에서 색칠한 부분의 넓이는 직사각형 넓이의 ${F(1, 4)}, 삼각형 넓이의 ${F(4, 9)}이다. 색칠한 부분의 넓이가 ${M(3, 1, 5)}cm²라면 직사각형과 삼각형의 넓이의 합은 몇 cm²인가?`) + areaDiagram,
      answer: "20cm²", solution: P(`직사각형의 넓이는 ${M(3, 1, 5)} ÷ ${F(1, 4)}이고, 삼각형의 넓이는 ${M(3, 1, 5)} ÷ ${F(4, 9)}이다. 두 넓이를 더한다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-example-4": {
      prompt: P(`일정하게 물이 나오는 수도로 물을 가득 채우는 데 6시간 걸리는 물탱크가 있다. 이 물탱크에 가득 찬 물을 배수구로 모두 내보내는 데는 15시간이 걸린다. ${F(1, 4)}만큼 물이 들어 있는 이 물탱크에 수도를 틀고 동시에 배수구도 열어 놓는다면 몇 시간 만에 물탱크에 물이 가득 차겠는가?`),
      answer: "", solution: "", sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-mission-1": {
      prompt: P(`정희는 사과 5kg짜리 4상자를 사서 한 바구니에 ${F(6, 7)}kg씩 담아 한 바구니에 4,000원에 팔려고 한다. 바구니에 담은 사과를 모두 팔았을 때 받을 수 있는 금액은 얼마인지 구하여라.`),
      answer: "92,000원", solution: P(`사과는 모두 20kg이다. ${F(20, 1)} ÷ ${F(6, 7)}에서 온전한 바구니는 23개이므로 23 × 4,000원이다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-mission-2": {
      prompt: P(`형규와 세민이네 집은 4km 떨어져 있다. 형규와 세민이가 서로 상대방의 집으로 가다가 형규네 집에서 ${M(1, 3, 5)}km 떨어진 지점에서 만났다. 세민이가 1분에 ${F(18, 175)}km를 가는 빠르기로 갔다면 세민이가 가는 데 걸린 시간은 몇 분 몇 초인가?`),
      answer: "23분 20초", solution: P(`세민이가 간 거리는 4−${M(1, 3, 5)}km이다. 걸린 시간은 이 거리를 1분에 ${F(18, 175)}km씩 가는 빠르기로 나누어 구한다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-mission-3": {
      prompt: P(`직사각형에서 선분 ㄴㄷ의 길이는 선분 ㅁㄷ의 길이의 4배이고, 삼각형 ㄹㅁㄷ의 넓이는 ${M(5, 1, 2)}cm²이다. 직사각형 ㄱㄴㄷㄹ의 세로는 몇 cm인가?`) + rectangleDiagram,
      answer: "5cm", solution: P(`선분 ㅁㄷ의 길이는 직사각형 가로의 1/4이다. 삼각형 ㄹㅁㄷ의 넓이에서 세로를 구한다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-mission-4": {
      prompt: P(`정현이의 시계는 하루에 ${F(1, 6)}분씩 빨라지고, 장훈이의 시계는 하루에 ${F(1, 10)}분씩 늦어진다. 두 사람의 시계가 5월 2일 낮 12시 정각에 정확한 시각을 가리키고 있었다면 두 사람의 시계가 처음으로 ${F(4, 15)}시간만큼 차이가 나는 때는 몇 월 며칠 몇 시인가?`),
      answer: "", solution: "", sourceExact: true, resultContract: "date-time"
    },
    "6-2s-u1-e2-mission-5": {
      prompt: P(`${M(61, 1, 5)}kg의 설탕을 한 사람에게 ${M(1, 4, 5)}kg씩 나누어 주고 있다. 15명에게 주고 나니 설탕이 모자랄 것 같아 나머지를 한 사람에게 ${M(1, 7, 20)}kg씩 나누어 주었더니 ${F(9, 20)}kg이 남았다. 설탕을 ${M(1, 7, 20)}kg 받은 사람은 몇 명인가?`),
      answer: "25명", solution: P(`먼저 나누어 준 설탕과 남은 설탕을 빼고, 남은 양에서 ${F(9, 20)}kg을 뺀 값을 한 사람에게 나누어 준 양으로 나눈다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e2-mission-6": {
      prompt: P(`60km 떨어진 가 마을과 나 마을 사이를 두 사람이 자전거를 타고 일정한 빠르기로 서로 마주 보며 동시에 출발했다. 가 마을에서 출발하여 나 마을까지 가는 데 ${M(7, 1, 5)}시간, 나 마을에서 출발하여 가 마을까지 가는 데 ${M(6, 2, 3)}시간이 걸렸다면 두 사람이 서로 만나는 곳은 나 마을로부터 몇 km 떨어진 지점인가?`),
      answer: "31 2/13km", solution: P(`두 사람의 빠르기와 함께 이동한 시간의 비에 따라 전체 거리 60km를 나누어 만나는 지점을 구한다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e3-exploration": {
      prompt: `<ol><li>${C(`2 − ${C(`6`, `3 + ${F(4, 5)}`)}`, `2 + ${C(`6`, `3 − ${F(4, 5)}`)}`)}을 계산하여 기약분수로 나타내어라.</li><li>수 카드 ${cards([2, 3, 4, 5, 7])}를 한 번씩 모두 사용하여 (대분수)÷(진분수)를 만들려고 한다. 나눗셈의 몫이 가장 작을 때의 몫을 구하여라.</li></ol>`,
      answer: `(1) 22/247　(2) 3 1/28`, solution: P(`(1) 복합분수의 분자와 분모를 각각 계산한다. (2) 몫이 가장 작으려면 대분수는 작게, 진분수는 크게 만든다. ${M(2, 3, 7)} ÷ ${F(4, 5)} = ${F(17, 7)} × ${F(5, 4)} = ${F(85, 28)} = ${M(3, 1, 28)}이다.`),
      sourceExact: true, resultContract: "multi-part"
    },
    "6-2s-u1-e3-example-1": {
      prompt: P(`■와 ▲가 서로 다른 자연수일 때, 6 ÷ ${F("■", 16)} = ▲이 성립하도록 하는 (■, ▲)는 모두 몇 쌍인가? (단, ${F("■", 16)}은 진분수이다.)`),
      answer: "7쌍", solution: P(`■은 1부터 15까지의 자연수이며, 96/■이 자연수이고 ▲와 ■이 서로 다르도록 하는 경우를 센다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e3-example-2": {
      prompt: P(`세 분수 ${M(1, 1, 8)}, ${F(27, 32)}, ${F(9, 20)}를 똑같은 분수로 나누려고 한다. 될 수 있는 대로 큰 분수로 나누어 몫이 모두 자연수가 되게 하려면 어떤 분수로 나누면 되겠는가?`),
      answer: "9/160", solution: P(`세 분수의 분자와 분모를 통분해 공통으로 나누어 몫이 자연수가 되게 하는 가장 큰 분수를 찾는다.`),
      sourceExact: true, resultContract: "single-value"
    },
    "6-2s-u1-e3-example-3": {
      prompt: P(`준우와 민경이는 각자 가진 4장의 수 카드 중 3장을 골라 대분수를 만들었다. 두 사람이 만들 수 있는 대분수로 몫이 가장 큰 나눗셈식을 만들고, 그때의 몫을 구하여라.`) + L(`준우: ${cards([3, 4, 5, 8])}　　민경: ${cards([4, 5, 6, 7])}`),
      answer: "", solution: "", sourceExact: true, resultContract: "single-value"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      ...item,
      sourceItemId,
      sourceStructurePreserved: true,
      independentAnswerCalculated: root.HSE_SILRYEOK_BATCH1?.items.find(review => review.sourceItemId === sourceItemId)?.independent ?? Boolean(item.answer),
      handwrittenAnswerMatches: root.HSE_SILRYEOK_BATCH1?.items.find(review => review.sourceItemId === sourceItemId)?.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
