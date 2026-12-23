// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 5. 직접 대조한 원문만 등록한다.
(function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}와 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;

  function rhombus() {
    return `<svg viewBox="0 0 360 220" role="img" aria-label="대각선이 그려진 점무늬 마름모" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:360px;height:auto;display:block;margin:10px auto"><defs><pattern id="source62-u1-p23-dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".7" fill="#222"/></pattern></defs><polygon points="38,110 180,30 322,110 180,190" fill="url(#source62-u1-p23-dots)" stroke="#222" stroke-width="1.5"/><path d="M38 110H322M180 30V190" fill="none" stroke="#222" stroke-width="1.1"/><text x="180" y="216" text-anchor="middle" font-size="17" font-family="inherit">8¾ cm</text></svg>`;
  }

  function parallelogramAndTrapezoid() {
    const fraction = (x, y, numerator, denominator) => `<g fill="#111" font-family="inherit" font-size="17" text-anchor="middle"><text x="${x}" y="${y}">${numerator}</text><path d="M${x - 10} ${y + 4}H${x + 10}" stroke="#111" stroke-width="1"/><text x="${x}" y="${y + 22}">${denominator}</text><text x="${x + 23}" y="${y + 17}">m</text></g>`;
    return `<svg viewBox="0 0 600 270" role="img" aria-label="밑변과 높이가 표시된 평행사변형 가와 사다리꼴 나" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:600px;height:auto;display:block;margin:10px auto"><g fill="none" stroke="#222" stroke-width="1.5"><path d="M35 175L105 45H225L155 175Z"/><path d="M210 175V45M201 175H210V166" stroke-dasharray="2 3"/><path d="M380 175L430 78H500L550 175Z"/><path d="M465 78V175M455 175H465V165" stroke-dasharray="2 3"/></g>${fraction(130, 207, 5, 12)}${fraction(237, 102, 3, 5)}${fraction(465, 52, 3, 8)}${fraction(465, 207, 7, 8)}<g fill="#111" font-family="inherit" font-size="18" text-anchor="middle"><text x="130" y="28">가</text><text x="465" y="28">나</text></g></svg>`;
  }

  function overlappingSquares() {
    return `<svg viewBox="0 0 430 300" role="img" aria-label="점무늬 ㉡ 정사각형과 ㉠ 정사각형이 겹쳐 있고 교집합에 ㉢이 표시된 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:430px;height:auto;display:block;margin:10px auto"><defs><pattern id="source62-u1-p25-dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".7" fill="#333"/></pattern></defs><g transform="rotate(-28 155 150)"><rect x="65" y="60" width="180" height="180" fill="#fff" stroke="#222" stroke-width="1.5"/></g><g transform="rotate(18 250 150)"><rect x="160" y="60" width="180" height="180" fill="url(#source62-u1-p25-dots)" stroke="#222" stroke-width="1.5"/></g><g fill="#fff" stroke="#222" stroke-width="1"><circle cx="103" cy="152" r="14"/><circle cx="218" cy="147" r="14"/><circle cx="324" cy="155" r="14"/></g><g fill="#111" font-family="inherit" font-size="14" text-anchor="middle" dominant-baseline="central"><text x="103" y="152">㉠</text><text x="218" y="147">㉢</text><text x="324" y="155">㉡</text></g></svg>`;
  }

  const originals = {
    "6-2s-u1-practice-21-original": {
      prompt: P(`어느 장난감 공장에서 한 사람이 장난감 한 개를 만드는 데 ${F(7, 9)}시간이 걸린다고 한다. 3명이 하루에 ${M(4, 2, 3)}시간씩 6일 동안 만든다면 몇 개의 장난감을 만들 수 있겠는가? (단, 3명이 일을 하는 빠르기는 같다.)`),
      answer: "108개",
      solution: P(`한 사람이 장난감 한 개를 만드는 데 ${F(7, 9)}시간이 걸리므로, 3명이 6일 동안 일한 시간으로 만들 수 있는 장난감 수를 계산한다. 3×${M(4, 2, 3)}×6÷${F(7, 9)}이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-practice-22-original": {
      prompt: P(`빈 욕조에 수도를 틀어 놓고 14분 후에 보았더니 전체의 ${F(1, 4)}만큼 물이 찼다. 같은 크기의 욕조에 전체의 ${F(3, 8)}만큼 물을 채우려면 몇 분 동안 수도를 틀어야 하는가? (단, 수도에서 나오는 물의 양은 일정하다.)`),
      answer: "21분",
      solution: P(`14분 동안 전체의 ${F(1, 4)}가 채워지므로 전체를 채우는 데 걸리는 시간에 대한 비례식으로 ${F(3, 8)}를 채우는 시간을 구한다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-practice-23-original": {
      prompt: P(`다음 그림에서 마름모의 넓이는 ${M(24, 1, 2)}cm²이다. 한 대각선의 길이가 ${M(8, 3, 4)}cm일 때 다른 대각선의 길이는 몇 cm인지 기약분수로 나타내어라.`) + rhombus(),
      answer: "5 3/5cm",
      solution: P(`마름모의 넓이는 두 대각선의 곱의 절반이다. 다른 대각선의 길이는 2×${M(24, 1, 2)}÷${M(8, 3, 4)}로 구한다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-practice-24-original": {
      prompt: P(`평행사변형 가와 사다리꼴 나의 넓이는 같다. 사다리꼴 나의 높이는 몇 m인지 기약분수로 나타내어라.`) + parallelogramAndTrapezoid(),
      answer: "2/5m",
      solution: P(`평행사변형 가의 넓이는 ${F(5, 12)}×${F(3, 5)}m²이다. 사다리꼴 나의 넓이는 (${F(3, 8)}+${F(7, 8)})×높이÷2이므로 두 넓이를 같게 놓아 높이를 구한다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-practice-25-original": {
      prompt: P(`두 정사각형을 다음 그림과 같이 겹쳐 놓았다. ㉢의 넓이는 정사각형 ㉠의 넓이의 ${F(2, 7)}이고, 정사각형 ㉡의 넓이의 ${F(18, 151)}이다. 정사각형 ㉠의 한 변의 길이가 ${M(4, 1, 2)}cm일 때, 정사각형 ㉡의 넓이는 몇 cm²인가?`) + overlappingSquares(),
      answer: "48 15/28cm²",
      solution: P(`정사각형 ㉠의 넓이를 구한 뒤 ㉢의 넓이를 ${F(2, 7)}배로 구한다. ㉢의 넓이는 정사각형 ㉡의 넓이의 ${F(18, 151)}이므로, ㉢의 넓이를 ${F(18, 151)}로 나누어 정사각형 ㉡의 넓이를 구한다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-practice-26-original": {
      prompt: P(`빈 수조에 전체 들이의 ${F(1, 8)}만큼 물을 넣고 그 무게를 재어 보니 925g이었고, 넣은 물의 ${F(3, 10)}만큼 물을 덜어 낸 후 다시 무게를 재어 보니 766g이었다. 빈 수조의 무게는 몇 g인지 구하여라.`),
      answer: "395g",
      solution: P(`두 번 잰 무게의 차는 물에서 덜어 낸 양이며, 이는 전체 들이의 ${F(1, 8)}×${F(3, 10)}에 해당한다. 처음 넣은 물의 무게를 이용해 빈 수조의 무게를 구한다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-practice-27-original": {
      prompt: P(`둘레가 1080m인 어떤 아파트 단지 둘레에 ${M(5, 1, 7)}m 간격으로 나무가 심어 있다. 아파트 단지를 재건축할 때, 이 나무들을 뽑아 새로 만든 324m 도로 양쪽에 처음과 같은 간격으로 옮겨 심는다고 한다. 도로의 처음과 끝에 나무를 심는다고 할 때, 옮겨 심고 몇 그루의 나무가 남겠는가?`),
      answer: "82그루",
      solution: P(`아파트 단지 둘레의 나무 수를 먼저 구한다. 새 도로 한쪽에 심는 나무 수는 양 끝을 포함하여 324m를 처음과 같은 간격으로 나눈 구간 수에 1을 더한 값이며, 도로 양쪽에 심을 수를 빼서 남는 나무 수를 구한다.`),
      resultContract: "single-value"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH5?.items.find(entry => entry.sourceItemId === sourceItemId);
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
