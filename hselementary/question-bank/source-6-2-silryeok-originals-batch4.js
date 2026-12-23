// 2026-12-13: 6-2 실력 1단원 원문 검수 묶음 4. 확인된 원문만 고정 문항으로 제공한다.
(function (root) {
  "use strict";

  const F = (n, d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => `<span class="math-mixed-number" role="img" aria-label="${w}와 ${d}분의 ${n}"><span>${w}</span>${F(n, d)}</span>`;
  const P = body => `<p>${body}</p>`;
  const fractionText = (n, d) => `${n}/${d}`;
  const sourceId = n => `6-2s-u1-practice-${n}-original`;
  const svgFraction = (x, y, n, d) => `<g fill="#111" font-family="inherit" font-size="16" text-anchor="middle"><text x="${x}" y="${y}">${n}</text><path d="M${x - 11} ${y + 4}H${x + 11}" stroke="#111" stroke-width="1.2"/><text x="${x}" y="${y + 21}">${d}</text></g>`;
  const svgMixed = (x, y, w, n, d) => `<g fill="#111" font-family="inherit" font-size="16" text-anchor="middle"><text x="${x - 14}" y="${y + 6}">${w}</text><text x="${x + 8}" y="${y - 3}">${n}</text><path d="M${x + 1} ${y + 1}H${x + 16}" stroke="#111" stroke-width="1.2"/><text x="${x + 8}" y="${y + 17}">${d}</text></g>`;

  function numberLine4() {
    const x0 = 42, step = 78, y = 54;
    const ticks = Array.from({ length: 8 }, (_, i) => {
      const x = x0 + step * i;
      return `<path d="M${x} ${y - 9}V${y + 10}"/>`;
    }).join("");
    const arcs = Array.from({ length: 7 }, (_, i) => {
      const x = x0 + step * i;
      return `<path d="M${x} ${y - 2} Q${x + step / 2} ${y - 35} ${x + step} ${y - 2}"/>`;
    }).join("");
    const pointX = x0 + step * 5;
    return `<svg viewBox="0 0 700 140" role="img" aria-label="8/25부터 3/5까지 같은 간격으로 나눈 수직선과 표시점" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:700px;height:auto;display:block;margin:10px auto"><g fill="none" stroke="#111" stroke-width="1.6"><path d="M${x0} ${y}H${x0 + step * 7}"/>${ticks}${arcs}<path d="M${pointX} ${y + 11}V${y + 30}"/></g>${svgFraction(x0, y + 53, 8, 25)}<text x="${pointX}" y="${y + 55}" fill="#111" font-family="inherit" font-size="18" text-anchor="middle">㉠</text>${svgFraction(x0 + step * 7, y + 53, 3, 5)}</svg>`;
  }

  function numberLine5() {
    const x0 = 45, step = 58, y = 44;
    const ticks = Array.from({ length: 11 }, (_, i) => {
      const x = x0 + step * i;
      return `<path d="M${x} ${y - 9}V${y + 9}"/>`;
    }).join("");
    const arcs = Array.from({ length: 10 }, (_, i) => {
      const x = x0 + step * i;
      return `<path d="M${x} ${y - 2} Q${x + step / 2} ${y - 22} ${x + step} ${y - 2}"/>`;
    }).join("");
    const xOf = i => x0 + step * i;
    return `<svg viewBox="0 0 720 145" role="img" aria-label="양쪽에 화살표가 있고 같은 간격의 눈금과 기호 및 수가 표시된 수직선" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:720px;height:auto;display:block;margin:10px auto"><g fill="none" stroke="#111" stroke-width="1.6"><path d="M20 ${y}H680M20 ${y}l10 -5v10zM680 ${y}l-10 -5v10z"/>${ticks}${arcs}</g>${svgMixed(xOf(1), y + 58, 3, 7, 40)}<text x="${xOf(3)}" y="${y + 88}" fill="#111" font-family="inherit" font-size="17" text-anchor="middle">㉠</text><text x="${xOf(6)}" y="${y + 88}" fill="#111" font-family="inherit" font-size="17" text-anchor="middle">㉡</text>${svgMixed(xOf(7), y + 58, 3, 1, 4)}<text x="${xOf(9)}" y="${y + 88}" fill="#111" font-family="inherit" font-size="17" text-anchor="middle">㉢</text></svg>`;
  }

  function tape14() {
    return `<svg viewBox="0 0 620 150" role="img" aria-label="양쪽의 흰 부분과 가운데 색칠한 부분으로 이루어진 색 테이프" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:620px;height:auto;display:block;margin:10px auto"><path d="M55 46 Q310 0 565 46" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="2 4"/><text x="310" y="34" text-anchor="middle" font-size="17" font-family="inherit">전체 길이</text><rect x="55" y="54" width="90" height="44" fill="#fff" stroke="#111" stroke-width="1.4"/><rect x="145" y="54" width="354" height="44" fill="#111" stroke="#111" stroke-width="1.4"/><rect x="499" y="54" width="66" height="44" fill="#fff" stroke="#111" stroke-width="1.4"/><text x="100" y="126" text-anchor="middle" font-size="17" font-family="inherit">22 cm</text><text x="532" y="126" text-anchor="middle" font-size="17" font-family="inherit">12 cm</text></svg>`;
  }

  function tape15() {
    const startX = 46, width = 500, topY = 22, rowHeight = 36;
    const divisions = (count, y) => Array.from({ length: count + 1 }, (_, i) => `<path d="M${startX + i * width / count} ${y}V${y + rowHeight}"/>`).join("");
    return `<svg viewBox="0 0 600 170" role="img" aria-label="같은 길이의 색 테이프를 세 부분, 다섯 부분, 일곱 부분으로 나눈 세 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:600px;height:auto;display:block;margin:10px auto"><g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="${startX}" y="${topY}" width="${width}" height="${rowHeight}"/><rect x="${startX}" y="${topY + 52}" width="${width}" height="${rowHeight}"/><rect x="${startX}" y="${topY + 104}" width="${width}" height="${rowHeight}"/></g><g fill="none" stroke="#111" stroke-width="1.2">${divisions(3, topY)}${divisions(5, topY + 52)}${divisions(7, topY + 104)}</g></svg>`;
  }

  const originals = {
    "6-2s-u1-e6-mission-2": {
      prompt: P(`${M(50, 2, 5)}kg의 콩을 한 봉지에 2.1kg씩 나누어 담아 9봉지를 만들고, 나머지는 한 봉지에 ${M(3, 1, 2)}kg씩 담아 몇 봉지를 만들었더니 남은 콩이 없었다. ${M(3, 1, 2)}kg씩 들어있는 콩은 몇 봉지인지 구하여라.`),
      answer: "9봉지",
      solution: P(`처음 콩의 양에서 2.1kg씩 담은 9봉지의 양을 빼면 ${M(31, 1, 2)}kg이다. ${M(31, 1, 2)}÷${M(3, 1, 2)}=9이므로 ${M(3, 1, 2)}kg씩 담은 봉지는 9봉지이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e6-mission-3": {
      prompt: P(`꽃밭 전체의 0.375에는 국화를 심고, 나머지의 ${F(1, 3)}에는 장미를 심고, 그 나머지의 40%에는 튤립을 심었습니다. 아무것도 심지 않은 꽃밭의 넓이가 12.5m²라면 전체 꽃밭의 넓이는 얼마인가?`),
      answer: "50m²",
      solution: P(`국화를 심고 남은 부분은 ${F(5, 8)}이고, 장미를 심고 남은 부분은 ${F(5, 8)}×${F(2, 3)}=${F(5, 12)}이다. 이 부분의 40%인 ${F(1, 6)}에 튤립을 심었으므로 아무것도 심지 않은 부분은 ${F(1, 4)}이다. 전체 넓이는 12.5÷${F(1, 4)}=50m²이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e6-mission-4": {
      prompt: P(`2분 20초 동안 3.5km를 달리는 자동차가 있다. 이 자동차가 ${M(47, 1, 4)}km를 달리는 데 5.4L의 휘발유를 사용했다면 같은 빠르기로 ${F(2, 3)}시간 동안 달리는 데 필요한 휘발유는 몇 L인가?`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    "6-2s-u1-e6-mission-5": {
      prompt: P(`어느 마름모의 두 대각선의 길이를 각각 0.8배, ${M(1, 1, 5)}배 하였더니 넓이가 처음보다 5.3cm² 줄었다. 처음 마름모의 한 대각선의 길이가 ${M(10, 3, 5)}cm일 때, 다른 대각선의 길이를 구하여라.`),
      answer: "25cm",
      solution: P(`두 대각선의 곱은 처음의 0.8×${M(1, 1, 5)}=0.96배가 된다. 넓이 감소량은 처음 넓이의 0.04이므로 처음 넓이는 5.3÷0.04=132.5cm²이다. 마름모의 넓이는 두 대각선의 곱의 절반이므로 다른 대각선의 길이는 2×132.5÷${M(10, 3, 5)}=25cm이다.`),
      resultContract: "single-value"
    },
    "6-2s-u1-e6-mission-6": {
      prompt: P(`어느 높이에서 공 ㉠, ㉡은 각각 떨어진 높이의 0.3, ${F(2, 5)}만큼 다시 튀어 오른다고 한다. 두 개의 공을 같은 높이에서 떨어뜨려 두 번째에 튀어 오른 높이의 차가 3.64cm이면, 처음 공을 떨어뜨린 높이는 몇 cm인가?`),
      answer: "52cm",
      solution: P(`처음 높이를 □cm라 하면 두 번째로 튀어 오른 높이의 차는 □×(0.4²−0.3²)=□×0.07이다. 따라서 □=3.64÷0.07=52이므로 처음 높이는 52cm이다.`),
      resultContract: "single-value"
    },
    [sourceId(1)]: {
      prompt: P("다음을 계산하여라.") + `<div>(1) ${M(7, 1, 4)}×2÷6</div><div>(2) ${F(4, 9)}÷4×18</div><div>(3) ${F(3, 8)}÷${F(5, 7)}÷${F(6, 11)}</div><div>(4) ${F(8, 9)}÷(${F(3, 7)}÷${M(1, 2, 5)})</div><div>(5) ${F(2, 3)}÷(${F(5, 6)}÷${F(3, 8)})+${F(3, 4)}÷(${F(5, 16)}÷${F(7, 12)})</div><div>(6) ${M(4, 2, 11)}÷${M(2, 7, 8)}×${F(11, 20)}÷(${M(5, 5, 8)}÷${M(4, 1, 2)})</div><div>(7) (${F(3, 4)}−${F(3, 8)})÷(${F(1, 63)}÷${F(3, 7)}÷${F(4, 81)})</div>`,
      answer: "",
      solution: "",
      resultContract: "multi-part"
    },
    [sourceId(2)]: {
      prompt: P("다음에서 계산 결과가 큰 순서대로 기호를 써라.") + `<div>㉠ 4÷${F(1, 8)}　 ㉡ 10÷${F(15, 16)}　 ㉢ ${F(3, 8)}÷${F(7, 8)}</div><div>㉣ ${F(3, 4)}÷${F(1, 2)}　 ㉤ ${F(5, 9)}÷${F(3, 5)}　 ㉥ ${F(7, 12)}÷${F(5, 6)}</div>`,
      answer: "㉠, ㉡, ㉣, ㉤, ㉥, ㉢",
      solution: P(`각 계산 결과는 ㉠ 32, ㉡ ${fractionText(32, 3)}, ㉢ ${fractionText(3, 7)}, ㉣ ${fractionText(3, 2)}, ㉤ ${fractionText(25, 27)}, ㉥ ${fractionText(7, 10)}이다. 큰 순서대로 쓰면 ㉠, ㉡, ㉣, ㉤, ㉥, ㉢이다.`),
      resultContract: "ordered-list"
    },
    [sourceId(3)]: {
      prompt: P("다음을 계산한 결과가 모두 같다고 할 때, A, B, C, D를 큰 것부터 차례로 나열하여라.") + `<div>A÷${M(1, 4, 5)}　 B×${F(4, 7)}　 C÷${M(1, 2, 3)}　 D×${F(5, 8)}</div>`,
      answer: "A, B, C, D",
      solution: P(`공통 계산 결과를 □라 하면 A=□×${M(1, 4, 5)}, B=□÷${F(4, 7)}, C=□×${M(1, 2, 3)}, D=□÷${F(5, 8)}이다. 각각의 계수는 ${F(9, 5)}, ${F(7, 4)}, ${F(5, 3)}, ${F(8, 5)}이므로 A>B>C>D이다.`),
      resultContract: "ordered-list"
    },
    [sourceId(4)]: {
      prompt: P(`다음 수직선에서 ㉠÷${F(12, 25)}의 값을 기약분수로 나타내어라.`) + numberLine4(),
      answer: "13/12",
      solution: P(`8/25부터 3/5까지는 7/25 차이이고, 수직선은 이를 7등분하였다. 표시된 점은 8/25에서 다섯 칸 오른쪽이므로 ㉠=8/25+5/25=13/25이다. 따라서 ㉠÷12/25=13/12이다.`),
      resultContract: "single-value"
    },
    [sourceId(5)]: {
      prompt: P("다음 수직선에서 ㉠×㉡÷㉢의 값을 구하여라.") + numberLine5(),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    [sourceId(6)]: {
      prompt: P(`㉮★㉯=(㉮−㉯)÷㉯라고 할 때 다음을 계산하여라.`) + `<div style="text-align:center">${F(14, 9)}★${F(1, 3)}</div>`,
      answer: "3 2/3",
      solution: P(`(${F(14, 9)}−${F(1, 3)})÷${F(1, 3)}=${F(11, 9)}÷${F(1, 3)}=${F(11, 3)}=3 2/3이다.`),
      resultContract: "single-value"
    },
    [sourceId(7)]: {
      prompt: P(`㉠=${M(2, 1, 3)}, ㉡=${M(3, 1, 5)}, ㉢=${F(8, 5)}일 때, 다음을 계산하여라.`) + `<div style="text-align:center">(㉠÷㉡)÷(㉢÷㉠)</div>`,
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    [sourceId(8)]: {
      prompt: P(`${F(13, 6)}의 분모와 분자에 각각 어떤 수를 더한 후 ${F(4, 5)}를 곱하였더니 ${F(16, 15)}이 되었다. 어떤 수를 더했는지 구하여라.`),
      answer: "15",
      solution: P(`어떤 수를 □라 하면 (${F(13, 1)}+□)/(${F(6, 1)}+□)×${F(4, 5)}=${F(16, 15)}이다. 양변을 정리하면 3(13+□)=4(6+□)이므로 □=15이다.`),
      resultContract: "single-value"
    },
    [sourceId(9)]: {
      prompt: P(`${F(12, 35)}를 어떤 수로 나누어야 할 것을 잘못하여 어떤 수로 곱하였더니 ${F(6, 7)}이 되었다. 바르게 계산하면 얼마인지 기약분수로 나타내어라.`),
      answer: "",
      solution: "",
      resultContract: "single-value"
    },
    [sourceId(10)]: {
      prompt: P("㉡에 알맞은 기약분수를 구하여라.") + `<div style="text-align:center">12÷${F(8, 11)}=㉠　　${F(9, 8)}÷㉠=㉡</div>`,
      answer: "3/44",
      solution: P(`㉠=12÷${F(8, 11)}=${F(33, 2)}이다. 따라서 ㉡=${F(9, 8)}÷${F(33, 2)}=${F(3, 44)}이다.`),
      resultContract: "single-value"
    },
    [sourceId(11)]: {
      prompt: P("□ 안에 들어갈 수 있는 자연수를 모두 더한 값을 구하여라.") + `<div style="text-align:center">${F(9, 20)}÷${F(1, 5)} &lt; ${M(2, 1, 4)}÷${F("□", 4)}</div>`,
      answer: "6",
      solution: P(`왼쪽은 9/4이고 오른쪽은 9/□이다. 부등식이 성립하는 자연수는 1, 2, 3이므로 그 합은 6이다.`),
      resultContract: "single-value"
    },
    [sourceId(12)]: {
      prompt: P(`서로 다른 두 수 가, 나가 있다. 가의 ${F(1, 3)}배는 나의 ${F(4, 5)}배와 같고 가와 나의 차는 21일 때, 가와 나의 합을 구하여라.`),
      answer: "51",
      solution: P(`가/3=4나/5이므로 가:나는 12:5이다. 두 수의 차 7칸이 21이므로 한 칸은 3이다. 합은 17×3=51이다.`),
      resultContract: "single-value"
    },
    [sourceId(13)]: {
      prompt: P("다음에 □는 어떤 분수를 나타낸다. 계산 결과가 큰 순서대로 기호를 써라.") + `<div>㉠=□×${F(5, 12)}÷${M(1, 5, 6)}　 ㉡=□÷${M(3, 2, 5)}÷${F(9, 34)}</div><div>㉢=□÷${F(5, 9)}×${F(5, 6)}　 ㉣=□÷${M(2, 2, 7)}×${F(8, 21)}</div>`,
      answer: "",
      solution: "",
      resultContract: "ordered-list"
    },
    [sourceId(14)]: {
      prompt: P(`색칠한 부분은 색 테이프 전체 길이의 ${F(7, 12)}이다. 이 색 테이프의 전체 길이는 몇 cm인가?`) + tape14(),
      answer: "81.6cm",
      solution: P(`색칠하지 않은 부분은 전체의 5/12이고 길이는 22+12=34cm이다. 전체 길이는 34÷${F(5, 12)}=81.6cm이다.`),
      resultContract: "single-value"
    },
    [sourceId(15)]: {
      prompt: P("세빈이가 가진 색 테이프를 5등분한 것 중 한 개와 3등분한 것 중 한 개의 길이는 14cm 차이가 난다. 이 색 테이프를 7등분한 것 중 한 개와 5등분한 것 중 한 개의 차이는 몇 cm인가?") + tape15(),
      answer: "6cm",
      solution: P(`전체 길이를 □cm라 하면 □/3−□/5=14이다. 따라서 전체 길이는 105cm이고, 구하는 차는 105×(1/5−1/7)=6cm이다.`),
      resultContract: "single-value"
    },
    [sourceId(16)]: {
      prompt: P(`길이가 62m인 열차가 길이가 570m인 터널을 통과하는 데 터널에 들어가는 순간부터 달리던 빠르기의 ${F(2, 5)}로 줄여서 달렸더니 터널을 완전히 빠져나오는 데 40초가 걸렸다. 이 열차가 빠르기를 줄이기 전에는 1시간에 몇 km를 달렸겠는가?`),
      answer: "142.2km/h",
      solution: P(`열차가 터널을 완전히 빠져나올 때까지 간 거리는 62+570=632m이다. 줄인 뒤 속력은 632÷40=15.8m/s이고, 줄이기 전 속력은 15.8÷${F(2, 5)}=39.5m/s이다. 이를 시속으로 바꾸면 39.5×3.6=142.2km/h이다.`),
      resultContract: "single-value"
    },
    [sourceId(17)]: {
      prompt: P(`어떤 그릇에 물을 가득 채워 4번 부었더니 5L가 되었다. 이 그릇을 사용하여 들이가 ${M(7, 2, 9)}L인 빈 수조에 물을 가득 채우려면 적어도 몇 번 부어야 하는지 구하여라.`),
      answer: "6번",
      solution: P(`그릇 한 번의 양은 5÷4=5/4L이다. 필요한 횟수는 ${M(7, 2, 9)}÷${F(5, 4)}=52/9회이므로 적어도 6번 부어야 한다.`),
      resultContract: "single-value"
    },
    [sourceId(18)]: {
      prompt: P(`한 상자에 5kg씩 굴이 들어있는 상자가 6개 있다. 굴을 한 봉지에 ${M(1, 4, 5)}kg씩 담아서 4000원씩 받고 팔려고 한다. 봉지에 담은 굴을 모두 판다면 받을 수 있는 금액은 얼마인가?`),
      answer: "64000원",
      solution: P(`굴은 모두 5×6=30kg이다. ${M(1, 4, 5)}kg씩 담으면 16봉지를 만들 수 있으므로 받을 금액은 16×4000=64000원이다.`),
      resultContract: "single-value"
    },
    [sourceId(19)]: {
      prompt: P(`가로가 ${M(2, 1, 3)}m인 직사각형 모양의 꽃밭의 ${F(2, 5)}에 무궁화를 심었는데, 그 넓이는 ${M(1, 3, 4)}m²이다. 꽃밭의 세로가 ㉠/㉡m일 때, ㉠×㉡의 값은 얼마인가? 단, ㉠/㉡은 기약분수이다.`),
      answer: "120",
      solution: P(`꽃밭 전체 넓이는 ${M(1, 3, 4)}÷${F(2, 5)}=35/8m²이다. 세로는 35/8÷7/3=15/8m이므로 ㉠×㉡=15×8=120이다.`),
      resultContract: "single-value"
    },
    [sourceId(20)]: {
      prompt: P(`수빈이의 시계는 하루에 ${F(1, 3)}분씩 빨라지고, 동주의 시계는 하루에 ${F(1, 5)}분씩 느려진다고 한다. 3월 2일 낮 12시에 두 사람의 시계를 정확히 맞추었다면 두 사람의 시계가 ${F(2, 5)}시간만큼 차이가 나게 될 때는 몇 월 며칠 몇 시인가?`),
      answer: "4월 16일 낮 12시",
      solution: P(`하루에 두 시계의 차이는 1/3+1/5=8/15분씩 커진다. 2/5시간은 24분이므로 24÷8/15=45일 뒤이다. 3월 2일 낮 12시에서 45일 뒤는 4월 16일 낮 12시이다.`),
      resultContract: "single-value"
    }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, item] of Object.entries(originals)) {
    const review = root.HSE_SILRYEOK_BATCH4?.items.find(entry => entry.sourceItemId === sourceItemId);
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
