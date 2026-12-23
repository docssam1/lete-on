// 2026-12-13: 6-2 실력 5단원에서 원문·그림·독립 계산·필기 답을 대조한 원문만 등록한다.
(function (root) {
  "use strict";
  const batch = root.HSE_SILRYEOK_BATCH34;
  if (!batch) throw new Error("6-2 실력 원문 34차 등록 전에 검수 묶음을 불러와야 합니다.");
  const byId = new Map(batch.items.map(item => [item.sourceItemId, item]));
  const P = body => `<p>${body}</p>`;
  const defs = `<defs><pattern id="source62u5dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#777"/></pattern></defs>`;
  const wheel = (cx, cy, r, spokes = 6) => `<g fill="#fff" stroke="#222" stroke-width="2"><circle cx="${cx}" cy="${cy}" r="${r}"/><circle cx="${cx}" cy="${cy}" r="${r * .72}" fill="none"/><circle cx="${cx}" cy="${cy}" r="${r * .18}" fill="#222"/>${Array.from({ length: spokes }, (_, i) => { const a = Math.PI * 2 * i / spokes; return `<line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(a) * r * .72}" y2="${cy + Math.sin(a) * r * .72}"/>`; }).join("")}</g>`;
  function beltDiagram(bigRadius, smallRadius) {
    const centerDistance = 210;
    const tangentSin = (bigRadius - smallRadius) / centerDistance;
    const tangentCos = Math.sqrt(1 - tangentSin * tangentSin);
    const upperStart = [100 + bigRadius * tangentSin, 90 - bigRadius * tangentCos];
    const upperEnd = [310 + smallRadius * tangentSin, 90 - smallRadius * tangentCos];
    const lowerStart = [100 - bigRadius * tangentSin, 90 + bigRadius * tangentCos];
    const lowerEnd = [310 - smallRadius * tangentSin, 90 + smallRadius * tangentCos];
    return `<svg viewBox="0 0 420 180" role="img" aria-label="두 크기가 다른 바퀴를 벨트로 연결한 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:420px;height:auto;display:block;margin:8px auto"><path d="M${upperStart[0]} ${upperStart[1]}L${upperEnd[0]} ${upperEnd[1]}M${lowerStart[0]} ${lowerStart[1]}L${lowerEnd[0]} ${lowerEnd[1]}" fill="none" stroke="#222" stroke-width="2.4"/>${wheel(100, 90, bigRadius)}${wheel(310, 90, smallRadius)}</svg>`;
  }
  const beltWheels = beltDiagram(48, 32);
  const ratioBeltWheels = beltDiagram(60, 20);
  const explorationPi = `<svg viewBox="0 0 440 160" role="img" aria-label="원에 내접한 정육각형과 정사각형에 내접한 원" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:8px auto"><circle cx="82" cy="80" r="52" fill="none" stroke="#222" stroke-width="1.8"/><polygon points="82,28 127,54 127,106 82,132 37,106 37,54" fill="none" stroke="#222" stroke-width="1.8"/><g stroke="#222" stroke-width="1.2">${[-90,-30,30,90,150,210].map(a => { const rad = a * Math.PI / 180; return `<line x1="82" y1="80" x2="${82 + 52 * Math.cos(rad)}" y2="${80 + 52 * Math.sin(rad)}"/>`; }).join("")}</g><rect x="245" y="28" width="104" height="104" fill="none" stroke="#222" stroke-width="1.8"/><circle cx="297" cy="80" r="52" fill="none" stroke="#222" stroke-width="1.8"/><path d="M245 80H349M297 28V132" fill="none" stroke="#222" stroke-width="1.2"/></svg>`;
  const threeCanArrangements = `<svg viewBox="0 0 460 170" role="img" aria-label="원기둥 모양의 통 세 개를 한 줄과 삼각형으로 놓은 두 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:460px;height:auto;display:block;margin:8px auto">${defs}<g fill="url(#source62u5dots)" stroke="#222" stroke-width="1.8"><circle cx="72" cy="62" r="28"/><circle cx="128" cy="62" r="28"/><circle cx="184" cy="62" r="28"/><circle cx="310" cy="62" r="28"/><circle cx="282" cy="110" r="28"/><circle cx="338" cy="110" r="28"/></g><text x="122" y="155" text-anchor="middle" font-size="18">(가)</text><text x="310" y="155" text-anchor="middle" font-size="18">(나)</text></svg>`;
  const pondRoller = `<svg viewBox="0 0 300 170" role="img" aria-label="반지름이 표시된 원 모양의 연못과 굴렁쇠" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:300px;height:auto;display:block;margin:8px auto"><circle cx="165" cy="82" r="58" fill="none" stroke="#222" stroke-width="2"/><circle cx="165" cy="82" r="3" fill="#222"/><path d="M165 82H223" stroke="#222" stroke-width="1.4"/><text x="187" y="72" font-size="15">9 m</text><circle cx="48" cy="128" r="16" fill="none" stroke="#222" stroke-width="2"/><circle cx="48" cy="128" r="4" fill="none" stroke="#222" stroke-width="1.2"/></svg>`;
  const track = `<svg viewBox="0 0 560 220" role="img" aria-label="양 끝이 반원인 트랙과 표시된 길이" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:560px;height:auto;display:block;margin:8px auto"><defs><pattern id="source62u5trackdots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".8" fill="#555"/></pattern></defs><path d="M150 34H410A76 76 0 0 1 410 186H150A76 76 0 0 1 150 34Z" fill="url(#source62u5trackdots)" stroke="#222" stroke-width="2"/><path d="M150 34V186M410 34V186" fill="none" stroke="#333" stroke-width="1.4" stroke-dasharray="3 4"/><path d="M150 34h13v13M410 34h-13v13M150 186h13v-13M410 186h-13v-13" fill="none" stroke="#222" stroke-width="1.4"/><path d="M150 205 Q280 219 410 205" fill="none" stroke="#555" stroke-width="1.4" stroke-dasharray="3 4"/><text x="280" y="217" text-anchor="middle" font-size="15">39.25m</text><text x="162" y="115" font-size="15">23m</text></svg>`;
  const fourCircleRadius = 36;
  const fourCircleOffset = fourCircleRadius * Math.SQRT2;
  const fourCircleCenters = [
    { position: "top", cx: 110, cy: 110 - fourCircleOffset, start: 135, end: 45 },
    { position: "right", cx: 110 + fourCircleOffset, cy: 110, start: 225, end: 135 },
    { position: "bottom", cx: 110, cy: 110 + fourCircleOffset, start: 315, end: 225 },
    { position: "left", cx: 110 - fourCircleOffset, cy: 110, start: 45, end: 315 }
  ];
  const fourCircleGeometry = fourCircleCenters.map(circle => {
    const point = angle => {
      const radian = angle * Math.PI / 180;
      return [circle.cx + fourCircleRadius * Math.cos(radian), circle.cy + fourCircleRadius * Math.sin(radian)];
    };
    const [startX, startY] = point(circle.start);
    const [endX, endY] = point(circle.end);
    return {
      circle: `<circle data-circle-position="${circle.position}" cx="${circle.cx}" cy="${circle.cy}" r="${fourCircleRadius}"/>`,
      arc: `<path data-outer-perimeter-arc="${circle.position}" data-arc-degrees="270" d="M${startX} ${startY}A${fourCircleRadius} ${fourCircleRadius} 0 1 1 ${endX} ${endY}"/>`
    };
  });
  const fourCircles = `<svg viewBox="0 0 220 220" role="img" aria-label="서로 붙어 있는 원 네 개의 안쪽 가는 원호와 바깥쪽 굵은 원호" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:220px;height:auto;display:block;margin:8px auto"><g fill="#fff" stroke="#777" stroke-width="1.2">${fourCircleGeometry.map(item => item.circle).join("")}</g><g fill="none" stroke="#111" stroke-width="3" stroke-linecap="round">${fourCircleGeometry.map(item => item.arc).join("")}</g></svg>`;
  const sevenCanCenters = [[85,58],[145,58],[55,110],[115,110],[175,110],[85,162],[145,162]];
  const sevenCanRope = "M85 28H145A30 30 0 0 1 171 43L201 95A30 30 0 0 1 201 125L171 177A30 30 0 0 1 145 192H85A30 30 0 0 1 59 177L29 125A30 30 0 0 1 29 95L59 43A30 30 0 0 1 85 28Z";
  const sevenCircles = `<svg viewBox="0 0 230 220" role="img" aria-label="반지름이 같은 원 일곱 개를 두 개, 세 개, 두 개로 쌓아 끈으로 묶은 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:240px;height:auto;display:block;margin:8px auto"><defs><pattern id="source62u5canfill" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#666"/></pattern></defs><path d="${sevenCanRope}" fill="none" stroke="#222" stroke-width="2.2"/><g fill="url(#source62u5canfill)" stroke="#222" stroke-width="1.7">${sevenCanCenters.map(([cx,cy],index)=>`<circle data-can-circle="${index+1}" cx="${cx}" cy="${cy}" r="30"/>`).join("")}</g></svg>`;
  const incircleSquare = `<svg viewBox="0 0 220 230" role="img" aria-label="한 변의 길이가 20cm인 정사각형 안에 그린 가장 큰 원" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:220px;height:auto;display:block;margin:8px auto"><rect x="38" y="22" width="144" height="144" fill="none" stroke="#222" stroke-width="1.8"/><circle cx="110" cy="94" r="72" fill="url(#source62u5dots)" stroke="#222" stroke-width="1.8"/><path d="M38 179 Q110 198 182 179" fill="none" stroke="#555" stroke-width="1.2" stroke-dasharray="3 4"/><text x="110" y="211" text-anchor="middle" font-size="15">20 cm</text></svg>`;
  const fiveDiameters = `<svg viewBox="0 0 240 240" role="img" aria-label="다섯 개의 지름으로 나누어진 원과 색칠된 다섯 부채꼴" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:240px;height:auto;display:block;margin:8px auto"><defs><pattern id="source62u5fanfill" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#555"/></pattern></defs><circle cx="120" cy="120" r="88" fill="#fff" stroke="#222" stroke-width="1.8"/><g fill="url(#source62u5fanfill)" stroke="none">${Array.from({ length: 10 }, (_, i) => { if (i % 2) return ""; const a1 = (-90 + i * 18) * Math.PI / 180; const a2 = (-90 + (i + 1) * 18) * Math.PI / 180; const x1 = 120 + 88 * Math.cos(a1), y1 = 120 + 88 * Math.sin(a1), x2 = 120 + 88 * Math.cos(a2), y2 = 120 + 88 * Math.sin(a2); return `<path data-shaded-sector="${i / 2 + 1}" d="M120 120L${x1} ${y1}A88 88 0 0 1 ${x2} ${y2}Z"/>`; }).join("")}</g><g stroke="#222" stroke-width="1.4">${[-90,-54,-18,18,54].map(a => { const r = a * Math.PI / 180; const x1 = 120 + 88 * Math.cos(r), y1 = 120 + 88 * Math.sin(r), x2 = 120 - 88 * Math.cos(r), y2 = 120 - 88 * Math.sin(r); return `<line data-diameter="true" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; }).join("")}</g></svg>`;
  const mirrorStickers = `<svg viewBox="0 0 260 260" role="img" aria-label="원 모양의 거울 둘레에 화살표 모양 스티커 스물네 개가 같은 간격으로 붙은 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:260px;height:auto;display:block;margin:8px auto"><circle cx="130" cy="130" r="76" fill="#eee" stroke="#222" stroke-width="2"/><path d="M86 162L164 84M98 176L176 98" stroke="#888" stroke-width="7"/><circle cx="130" cy="130" r="84" fill="none" stroke="#222" stroke-width="1.2"/>${Array.from({ length: 24 }, (_, i) => `<g data-sticker-index="${i + 1}" transform="rotate(${i * 15} 130 130)"><path d="M130 24L122 39L128 37L128 48L132 48L132 37L138 39Z" fill="#222" stroke="#222" stroke-width=".8"/></g>`).join("")}</svg>`;
  const nineCircles = `<svg viewBox="0 0 250 250" role="img" aria-label="정사각형 안에 같은 크기의 원 아홉 개를 세 줄씩 그린 그림" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:250px;height:auto;display:block;margin:8px auto"><rect x="24" y="24" width="198" height="198" fill="none" stroke="#222" stroke-width="1.6"/><g fill="url(#source62u5dots)" stroke="#222" stroke-width="1.2">${[0,1,2].flatMap(row => [0,1,2].map(col => `<circle data-equal-circle="true" cx="${57 + col * 66}" cy="${57 + row * 66}" r="33"/>`)).join("")}</g></svg>`;
  const overlapQuarters = `<svg viewBox="0 0 250 235" role="img" aria-label="한 변이 5cm인 정사각형 안의 서로 마주 보는 두 사분원과 색칠한 공통 부분" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:250px;height:auto;display:block;margin:8px auto"><defs><clipPath id="source62u5quarterClip"><path d="M34 194A160 160 0 0 1 194 34A160 160 0 0 1 34 194Z"/></clipPath></defs><rect x="34" y="34" width="160" height="160" fill="none" stroke="#222" stroke-width="1.8"/><path d="M34 194A160 160 0 0 1 194 34" fill="none" stroke="#222" stroke-width="1.8"/><path d="M34 194A160 160 0 0 0 194 34" fill="none" stroke="#222" stroke-width="1.8"/><path d="M34 194A160 160 0 0 1 194 34A160 160 0 0 0 34 194Z" fill="#ddd" fill-opacity="1" stroke="none"/><path d="M34 207 Q114 225 194 207M207 34Q226 114 207 194" fill="none" stroke="#555" stroke-width="1.2" stroke-dasharray="3 4"/><text x="114" y="231" text-anchor="middle" font-size="15">5 cm</text><text x="216" y="118" font-size="15">5 cm</text></svg>`;

  const originals = {
    "6-2s-u5-e1-exploration": { prompt: P("다음 그림을 보고 원주율의 크기가 3보다 크고 4보다 작은 이유도 설명해 보아라.") + explorationPi, resultContract: "explanation" },
    "6-2s-u5-e1-example-1": { prompt: P("오른쪽과 같이 반지름의 길이가 20cm, 30cm인 두 바퀴가 있다. 두 바퀴는 길이가 4.32m인 벨트로 연결되어 있다. 두 바퀴의 회전수의 합이 60회일 때, 벨트의 회전수는 몇 번인가? (원주율: 3.1)") + beltWheels, resultContract: "single-value" },
    "6-2s-u5-e1-example-3": { prompt: P("반지름이 10cm인 원기둥 모양의 통 3개를 다음과 같이 2가지 방법으로 끈으로 묶으려고 한다. (가), (나) 중 어느 쪽이 몇 cm 더 필요한가? (단, 끈을 묶는 매듭은 생각하지 않는다.) (원주율:3.14)") + threeCanArrangements, resultContract: "ordered-pair" },
    "6-2s-u5-e1-example-4": { prompt: P("11.16m 떨어진 거리에서 효리와 유리가 서로 마주 보고 반지름이 각각 40cm, 30cm인 바퀴를 동시에 굴렸다. 효리가 3바퀴까지 굴린 지점에서 유리와 만났다면 유리는 바퀴를 몇 바퀴 굴렸는가? (원주율: 3.1)"), answer: "2바퀴", solution: P("두 바퀴의 둘레는 각각 40×2×3.1=248cm, 30×2×3.1=186cm이다. 효리가 굴린 거리는 248×3=744cm이다. 두 사람 사이의 거리는 1116cm이므로 유리가 굴린 거리는 1116−744=372cm이고, 372÷186=2바퀴이다."), resultContract: "single-value" },
    "6-2s-u5-e1-mission-1": { prompt: P("큰 바퀴의 원주는 45cm이고, 큰 바퀴의 지름은 작은 바퀴의 지름의 3배이다. 작은 바퀴의 원주를 구하여라. (원주율:3)") + ratioBeltWheels, answer: "15cm", solution: P("두 바퀴의 원주는 지름의 비와 같으므로 작은 바퀴의 원주는 45÷3=15cm이다."), resultContract: "single-value" },
    "6-2s-u5-e1-mission-2": { prompt: P("해림이는 반지름이 9m인 원 모양의 연못 둘레를 지름이 36cm인 굴렁쇠를 굴려가며 돌려고 한다. 굴렁쇠를 몇 바퀴 굴리면 처음의 자리로 돌아오게 되는가? (원주율: 3.14)") + pondRoller, resultContract: "single-value" },
    "6-2s-u5-e1-mission-3": { prompt: P("운동장에 다음과 같은 트랙이 있다. 이 트랙을 따라 자전거를 타고 한 바퀴 돌았을 때, 자전거 앞바퀴가 96번 돌았다면 자전거 앞바퀴의 지름은 몇 cm인가? (원주율:3.14)") + track, answer: "50cm", solution: P("트랙 한 바퀴의 길이는 39.25×2+23×3.14=150.72m이다. 앞바퀴의 둘레는 150.72÷96=1.57m=157cm이므로 지름은 157÷3.14=50cm이다."), resultContract: "single-value" },
    "6-2s-u5-e1-mission-4": { prompt: P("반지름이 15cm인 원 4개가 다음 그림과 같이 서로 붙어 있다. 이 도형에서 굵은 선으로 표시된 바깥 둘레는 몇 cm인가? (원주율:3)") + fourCircles, answer: "270cm", solution: P("각 원에서 안쪽을 향한 1/4 원호를 제외하면 굵은 바깥 원호는 3/4원씩이다. 네 원호의 합은 4×3/4×2×15×3=270cm이다."), resultContract: "single-value" },
    "6-2s-u5-e1-mission-5": { prompt: P("반지름이 2cm인 원 7개를 끈으로 1바퀴 둘러 묶으려고 한다. 매듭의 길이가 13cm라면 필요한 끈의 길이는 총 몇 cm인가? (원주율:3.1)") + sevenCircles, answer: "49.4cm", solution: P("원 일곱 개의 바깥을 두르는 끈의 곧은 부분 길이의 합은 4×6=24cm이고, 둥근 부분은 원 한 개의 둘레 4×3.1=12.4cm이다. 매듭 길이를 더하면 24+12.4+13=49.4cm이다."), resultContract: "single-value" },
    "6-2s-u5-e2-example-3": { prompt: P("오른쪽 정사각형의 넓이는 144cm²이다. 이 정사각형 안에 그림과 같이 크기가 같은 원 9개를 그렸다면 그린 원 9개의 넓이의 합은 모두 몇 cm²인가? (원주율:3)") + nineCircles, resultContract: "single-value" },
    "6-2s-u5-e2-mission-1": { prompt: P("다음 그림에서 한 변의 길이가 20cm인 정사각형 안에 들어갈 수 있는 가장 큰 원의 넓이를 구하여라. (원주율:3.14)") + incircleSquare, answer: "314cm²", solution: P("정사각형 안에 들어가는 가장 큰 원의 지름은 정사각형의 한 변과 같은 20cm이다. 반지름은 10cm이므로 넓이는 10×10×3.14=314cm²이다."), resultContract: "single-value" },
    "6-2s-u5-e2-mission-3": { prompt: P("넓이가 넓은 것부터 차례로 기호를 써라. (원주율:3.14)") + `<div><p>㉠ 반지름이 5cm인 원</p><p>㉡ 지름이 14cm인 원</p><p>㉢ 원주가 50.24cm인 원</p><p>㉣ 넓이가 113.04cm²인 원</p></div>`, answer: "㉢, ㉡, ㉣, ㉠", solution: P("각 원의 넓이를 비교하면 원주가 50.24cm인 원, 지름이 14cm인 원, 넓이가 113.04cm²인 원, 반지름이 5cm인 원의 순서이다."), resultContract: "ordered-list" },
    "6-2s-u5-e2-mission-4": { prompt: P("원에 5개의 지름을 그림과 같이 그었다. 색칠한 5개의 부채꼴의 둘레의 길이의 합이 78.84cm일 때, 다음 물음에 답하여라. (원주율:3.14)<br>(1) 원의 반지름은 몇 cm인가?<br>(2) 5개의 부채꼴의 넓이의 합을 구하여라.") + fiveDiameters, answer: "(1) 6cm, (2) 56.52cm²", solution: P("색칠한 부채꼴의 호 길이의 합은 원 둘레의 절반이고 반지름을 r이라 하면 둘레의 합은 5×2r+3.14r=78.84이다. 따라서 r=6cm이다. 다섯 부채꼴의 중심각 합은 180°이므로 넓이의 합은 원 넓이의 절반인 3.14×6×6÷2=56.52cm²이다."), resultContract: "multi-part" },
    "6-2s-u5-e2-mission-5": { prompt: P("신영이는 원 모양의 거울 둘레에 화살표 모양의 스티커를 9.42cm 간격으로 모두 24개를 붙였다. 이 거울의 넓이는 몇 cm²인가? 단, 거울과 스티커 사이의 간격은 생각하지 않는다. (원주율:3.14)") + mirrorStickers, answer: "4069.44cm²", solution: P("거울의 둘레는 9.42×24=226.08cm이다. 지름은 226.08÷3.14=72cm, 반지름은 36cm이므로 넓이는 36×36×3.14=4069.44cm²이다."), resultContract: "single-value" },
    "6-2s-u5-e3-example-1": { prompt: P("오른쪽 그림은 정사각형 안에 사분원 2개를 그린 것이다. 색칠한 부분의 넓이를 구하여라. (원주율:3.14)") + overlapQuarters, answer: "14.25cm²", solution: P("두 사분원의 넓이의 합에서 정사각형의 넓이를 빼면 겹친 부분의 넓이이다. 2×(3.14×5×5÷4)−5×5=14.25cm²이다."), resultContract: "single-value" }
  };

  root.HSE_TEXTBOOK_ORIGINALS = root.HSE_TEXTBOOK_ORIGINALS || {};
  for (const [sourceItemId, original] of Object.entries(originals)) {
    const review = byId.get(sourceItemId);
    if (!review || !review.sourceReadable) throw new Error(`34차 원문 등록에 대한 판독 상태가 없습니다: ${sourceItemId}`);
    if (review.verified && (!original.answer || !original.solution)) throw new Error(`34차 활성 원문의 정답·풀이가 없습니다: ${sourceItemId}`);
    if (!review.verified && (original.answer || original.solution)) throw new Error(`34차 잠금 원문에 답 또는 풀이가 노출됩니다: ${sourceItemId}`);
    root.HSE_TEXTBOOK_ORIGINALS[sourceItemId] = {
      ...original,
      answer: original.answer || "",
      solution: original.solution || "",
      sourceItemId,
      sourceStructurePreserved: true,
      sourceExact: true,
      independentAnswerCalculated: review.independent,
      handwrittenAnswerMatches: review.handwriting === "match",
      publisherAnswerVerified: false,
      officialAnswerVerified: false,
      automaticGrading: false,
      resultContract: review.contract
    };
  }
  const readableIds = batch.items.filter(item => item.sourceReadable).map(item => item.sourceItemId);
  if (readableIds.length !== Object.keys(originals).length || readableIds.some(id => !originals[id])) {
    throw new Error("34차 원문 등록과 readable 판정 목록이 일치하지 않습니다.");
  }
})(typeof window !== "undefined" ? window : globalThis);
