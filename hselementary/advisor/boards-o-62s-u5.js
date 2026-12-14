/* 원문 전용 판서: 6-2 실력 5단원 pending 10문항.
   저장 정답·원문 구조를 확인하고, 그림 표시는 원문 SVG 위에만 얹는다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const kit = root.AdvisorBoardKit;
  if (!kit) return;
  const { st, B, G, R } = kit;
  const compact = value => String(value ?? '').normalize('NFKC').replace(/[\s,]/gu, '');
  const plain = prompt => compact(prompt?.textContent);
  const path = (d, col = B, w = 2.2, dash = '') => ({ k: 'p', d, col, w, ...(dash ? { dash } : {}) });
  const hand = (x, y, s, col = B, size = 9) => ({ k: 't', c: [x, y], s, col, size });
  const line = (node, col = B, w = 2.2) => path(`M${node.getAttribute('x1')} ${node.getAttribute('y1')}L${node.getAttribute('x2')} ${node.getAttribute('y2')}`, col, w);
  const step = (say, equation, ops = [], hl = [], note = '') => st(say, equation, ops, hl, note);
  const hasText = (prompt, ...needles) => needles.every(needle => plain(prompt).includes(compact(needle)));
  const answerIs = (question, expected) => compact(question?.answer) === compact(expected);

  /* 예제 1-4: 두 바퀴의 원주와 각자 이동한 거리를 구한다. */
  const beltMeeting = ({ question, prompt }) => {
    if (!answerIs(question, '2바퀴') || !hasText(prompt, '11.16m', '반지름이 각각 40cm, 30cm', '3바퀴')) return null;
    return {
      textOnly: true,
      given: ['효리와 유리 사이 11.16m', '두 바퀴의 반지름 40cm, 30cm', '효리 3바퀴'],
      ask: '유리가 바퀴를 굴린 횟수',
      steps: [
        step('효리 바퀴의 원주를 구해요.', '효리 바퀴의 원주 = 40×2×3.1 = 248cm', [], ['40cm'], ''),
        step('유리 바퀴의 원주를 구해요.', '유리 바퀴의 원주 = 30×2×3.1 = 186cm', [], ['30cm'], ''),
        step('효리가 간 거리를 구해요.', '효리가 간 거리 = 248×3 = 744cm', [], ['3바퀴'], ''),
        step('두 사람 사이의 거리를 cm로 바꾸고 유리가 간 거리를 구해요.', '유리가 간 거리 = 11.16m = 1116cm, 1116−744 = 372cm', [], ['11.16m'], ''),
        step('유리가 간 거리를 바퀴 원주로 나누어요.', '유리 바퀴 회전 수 = 372÷186 = 2바퀴', [], ['몇 바퀴'], '')
      ],
      answerStep: { ops: [], hl: ['몇 바퀴'] }
    };
  };
  beltMeeting.textOnly = true;
  ORIG['6-2s-u5-t5'] = beltMeeting;

  /* Mission 1: 지름의 비와 원주의 비를 연결한다. */
  ORIG['6-2s-u5-t6'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 420 180"]');
    const wheels = [...(svg?.querySelectorAll('circle') || [])].filter(circle => circle.hasAttribute('cx') && circle.hasAttribute('r'));
    if (!answerIs(question, '15cm') || !hasText(prompt, '큰 바퀴의 원주는 45cm', '지름은 작은 바퀴의 지름의 3배') || !svg || wheels.length < 6) return null;
    return {
      given: ['큰 바퀴의 원주 45cm', '큰 바퀴 지름은 작은 바퀴 지름의 3배'],
      ask: '작은 바퀴의 원주',
      steps: [
        step('두 바퀴의 지름을 그림에서 비교해요.', '큰 지름 : 작은 지름 = 3 : 1', [
          path('M40 90H160', B, 2.1, '2 3'), path('M290 90H330', G, 2.1, '2 3'),
          hand(100, 77, '3', B, 10), hand(310, 77, '1', G, 10)
        ], ['3배'], ''),
        step('원주는 지름에 비례해요.', '큰 원주 : 작은 원주 = 3 : 1', [
          path('M40 90H160', B, 2.1, '2 3'), path('M290 90H330', G, 2.1, '2 3')
        ], [], '원주는 지름에 비례해요'),
        step('작은 바퀴의 원주를 구해요.', '작은 바퀴의 원주 = 45÷3 = 15cm', [
          path('M290 90H330', R, 2.5, '2 3'), hand(310, 151, '15cm', R, 10)
        ], ['45cm'], '')
      ],
      answerStep: { ops: [path('M290 90H330', R, 2.5, '2 3'), hand(310, 151, '15cm', R, 10)], hl: ['작은 바퀴의 원주'] }
    };
  };

  /* Mission 3: 트랙 한 바퀴의 길이에서 앞바퀴 지름을 구한다. */
  ORIG['6-2s-u5-t8'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 560 220"]');
    if (!answerIs(question, '50cm') || !hasText(prompt, '96번', '39.25m', '23m') || !svg || !svg.querySelector('path')) return null;
    const trackArcs = [
      path('M410 34A76 76 0 0 1 410 186', B, 2.4),
      path('M150 186A76 76 0 0 1 150 34', B, 2.4)
    ];
    return {
      given: ['직선 구간 39.25m', '트랙의 반원 지름 23m', '앞바퀴 96바퀴', '원주율 3.14'],
      ask: '자전거 앞바퀴의 지름',
      steps: [
        step('두 직선 구간과 양 끝 반원을 더해 트랙 한 바퀴를 구해요.', '트랙 한 바퀴 = 39.25×2 + 23×3.14 = 150.72m', [
          path('M150 25Q280 10 410 25', B, 1.2, '2 3'),
          path('M150 194Q280 208 410 194', G, 1.2, '2 3'),
          ...trackArcs,
          path('M150 34V186', R, 1.2, '2 3')
        ], ['39.25m', '23m'], ''),
        step('트랙 길이를 96바퀴로 나누어 앞바퀴의 원주를 구해요.', '앞바퀴의 원주 = 150.72÷96 = 1.57m = 157cm', [
          path('M150 205Q280 219 410 205', G, 2.2, '2 3'), hand(280, 103, '150.72m', B, 10)
        ], ['96번'], ''),
        step('원주를 원주율로 나누어 지름을 구해요.', '앞바퀴의 지름 = 157÷3.14 = 50cm', [...trackArcs, path('M150 34V186', R, 1.5, '2 3')], ['지름'], '')
      ],
      answerStep: { ops: [...trackArcs, path('M150 34V186', R, 1.5, '2 3')], hl: ['지름'] }
    };
  };

  /* Mission 4: 네 원의 바깥쪽 3/4 원호 길이를 더한다. */
  ORIG['6-2s-u5-t9'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 220 220"]');
    const arcs = [...(svg?.querySelectorAll('[data-outer-perimeter-arc]') || [])];
    const circles = [...(svg?.querySelectorAll('circle[data-circle-position]') || [])];
    if (!answerIs(question, '270cm') || !hasText(prompt, '반지름이 15cm', '굵은 선') || arcs.length !== 4 || circles.length !== 4) return null;
    const trace = (nodes, col, w = 2.5) => nodes.map(node => path(node.getAttribute('d'), col, w));
    const top = arcs.find(node => node.dataset.outerPerimeterArc === 'top');
    const topCircle = circles.find(node => node.dataset.circlePosition === 'top');
    const cx = Number(topCircle?.getAttribute('cx')), cy = Number(topCircle?.getAttribute('cy')), radius = Number(topCircle?.getAttribute('r'));
    if (!top || ![cx, cy, radius].every(Number.isFinite)) return null;
    return {
      given: ['원 4개의 반지름 15cm', '원주율 3', '바깥 둘레는 굵은 선'],
      ask: '굵은 선으로 표시된 바깥 둘레',
      steps: [
        step('한 원의 지름과 원주를 구해요.', '한 원의 지름·원주 = 15×2 = 30cm, 30×3 = 90cm', [
          ...trace(arcs, B), path(`M${cx} ${cy}L${cx} ${cy - radius}`, R, 1.5, '2 3'), hand(cx + 7, cy - radius / 2, '15cm', R, 8)
        ], ['15cm'], ''),
        step('굵은 바깥 원호는 한 원의 3/4이에요.', '한 원의 바깥 원호 = 90×3/4 = 67.5cm', trace([top], G), ['굵은 선'], ''),
        step('네 원의 바깥 원호를 더해요.', '네 원의 바깥 원호 = 67.5×4 = 270cm', trace(arcs, R, 2.8), ['바깥 둘레'], '')
      ],
      answerStep: { ops: trace(arcs, R, 2.8), hl: ['바깥 둘레'] }
    };
  };

  /* Mission 5: 곧은 부분·둥근 부분·매듭 길이를 더한다. */
  ORIG['6-2s-u5-t10'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 230 220"]');
    const circles = [...(svg?.querySelectorAll('[data-can-circle]') || [])];
    if (!answerIs(question, '49.4cm') || !hasText(prompt, '반지름이 2cm', '매듭의 길이가 13cm') || circles.length !== 7) return null;
    const straight = [
      'M85 28H145', 'M171 43L201 95', 'M201 125L171 177',
      'M145 192H85', 'M59 177L29 125', 'M29 95L59 43'
    ].map(d => path(d, B, 2.4));
    const curved = [
      'M145 28A30 30 0 0 1 171 43', 'M201 95A30 30 0 0 1 201 125',
      'M171 177A30 30 0 0 1 145 192', 'M85 192A30 30 0 0 1 59 177',
      'M29 125A30 30 0 0 1 29 95', 'M59 43A30 30 0 0 1 85 28'
    ].map(d => path(d, G, 2.4));
    return {
      given: ['원 7개의 반지름 2cm', '매듭 13cm', '원주율 3.1'],
      ask: '필요한 끈의 전체 길이',
      steps: [
        step('곧은 부분은 지름 4cm인 선분 6개예요.', '곧은 부분 = 4×6 = 24cm', [...straight, hand(115, 20, '4cm', B, 9)], ['곧은 부분'], ''),
        step('둥근 부분은 지름 4cm인 원 한 바퀴예요.', '둥근 부분 = 4×3.1 = 12.4cm', curved, ['둥근 부분'], ''),
        step('곧은 부분, 둥근 부분, 매듭 길이를 더해요.', '전체 길이 = 24 + 12.4 + 13 = 49.4cm', [...straight, ...curved], ['13cm'], '')
      ],
      answerStep: { ops: [...straight, ...curved], hl: ['전체 길이'] }
    };
  };

  /* Mission 1: 정사각형 한 변을 원의 지름으로 보고 넓이를 구한다. */
  ORIG['6-2s-u5-t17'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 220 230"]');
    const square = svg?.querySelector('rect'), circle = svg?.querySelector('circle');
    const dimension = svg?.querySelector('path');
    if (!answerIs(question, '314cm²') || !hasText(prompt, '한 변의 길이가 20cm', '가장 큰 원') || !square || !circle || !dimension) return null;
    return {
      given: ['정사각형 한 변 20cm', '원주율 3.14'],
      ask: '가장 큰 원의 넓이',
      steps: [
        step('정사각형 안에 들어가는 가장 큰 원의 지름은 한 변과 같아요.', '지름 = 20cm', [
          path(dimension.getAttribute('d'), B, 2), path('M38 22H182', G, 2.2)
        ], ['20cm'], ''),
        step('지름을 2로 나누어 반지름을 구해요.', '반지름 = 20÷2 = 10cm', [
          path('M38 94H182', G, 1.5, '2 3'), path('M110 94V22', R, 1.7, '2 3'), hand(116, 59, '10cm', R, 9)
        ], ['반지름'], ''),
        step('원의 넓이를 계산해요.', '원의 넓이 = 10×10×3.14 = 314cm²', [
          { k: 'c', c: [Number(circle.getAttribute('cx')), Number(circle.getAttribute('cy'))], r: Number(circle.getAttribute('r')), col: R, w: 2.2 },
          hand(110, 106, '314cm²', R, 9)
        ], ['넓이'], '')
      ],
      answerStep: { ops: [hand(110, 106, '314cm²', R, 9)], hl: ['넓이'] }
    };
  };

  /* Mission 3: 네 원의 넓이를 계산해 큰 것부터 쓴다. */
  const rankCircleAreas = ({ question, prompt }) => {
    if (!answerIs(question, '㉢, ㉡, ㉣, ㉠') || !hasText(prompt, '반지름이 5cm인 원', '지름이 14cm인 원', '원주가 50.24cm인 원', '넓이가 113.04cm²인 원')) return null;
    return {
      textOnly: true,
      given: ['㉠ 반지름 5cm', '㉡ 지름 14cm', '㉢ 원주 50.24cm', '㉣ 넓이 113.04cm²', '원주율 3.14'],
      ask: '넓이가 넓은 것부터 기호를 쓰기',
      steps: [
        step('㉠의 넓이를 구해요.', '㉠ = 5×5×3.14 = 78.5cm²', [], ['㉠'], ''),
        step('㉡의 반지름은 7cm예요.', '㉡ = 7×7×3.14 = 153.86cm²', [], ['㉡'], ''),
        step('㉢의 지름과 반지름을 구해 넓이를 계산해요.', '㉢의 지름·반지름 = 50.24÷3.14 = 16cm, 16÷2 = 8cm', [], ['㉢'], ''),
        step('㉢의 넓이를 구해요.', '㉢ = 8×8×3.14 = 200.96cm²', [], ['㉢'], ''),
        step('계산한 넓이와 주어진 넓이를 큰 것부터 비교해요.', '넓이 비교 = 200.96 > 153.86 > 113.04 > 78.5', [], ['㉣'], ''),
        step('넓이가 큰 것부터 기호를 써요.', '큰 것부터 기호 = ㉢, ㉡, ㉣, ㉠', [], ['넓이가 넓은 것부터'], '')
      ],
      answerStep: { ops: [], hl: ['넓이가 넓은 것부터'] }
    };
  };
  rankCircleAreas.textOnly = true;
  ORIG['6-2s-u5-t19'] = rankCircleAreas;

  /* Mission 4: 반지름을 구한 뒤 다섯 부채꼴의 넓이를 합한다. */
  ORIG['6-2s-u5-t20'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 240 240"]');
    const diameters = [...(svg?.querySelectorAll('[data-diameter]') || [])];
    const sectors = [...(svg?.querySelectorAll('[data-shaded-sector]') || [])];
    if (!answerIs(question, '(1) 6cm, (2) 56.52cm²') || !hasText(prompt, '78.84cm', '원의 반지름은 몇 cm', '부채꼴의 넓이의 합') || diameters.length !== 5 || sectors.length !== 5) return null;
    const sectorOps = sectors.map(node => path(node.getAttribute('d'), G, 1.8));
    const diameterOps = diameters.map(node => line(node, B, 1.8));
    return {
      given: ['색칠한 5개 부채꼴의 둘레 합 78.84cm', '원주율 3.14'],
      ask: '(1) 원의 반지름 (2) 색칠한 부채꼴 넓이의 합',
      steps: [
        step('곧은 변은 반지름 10개이고, 호의 합은 원 둘레의 절반이에요.', '도형의 둘레 = 5×2r + 3.14r = 78.84cm', [...diameterOps, ...sectorOps], ['78.84cm'], ''),
        step('둘레 식을 풀어 반지름을 구해요.', '반지름 = 13.14r = 78.84, r = 6cm', [
          path('M120 120V32', R, 1.7, '2 3'), hand(132, 76, '6cm', R, 9)
        ], ['반지름'], ''),
        step('색칠한 부분은 원의 절반이므로 넓이를 구해요.', '색칠한 부분의 넓이 = 3.14×6×6÷2 = 56.52cm²', [...sectorOps.map(op => ({ ...op, col: R, w: 2.1 })), hand(157, 220, '56.52cm²', R, 9)], ['넓이의 합'], '')
      ],
      answerStep: { ops: [...sectorOps.map(op => ({ ...op, col: R, w: 2.1 })), hand(157, 220, '56.52cm²', R, 9)], hl: ['넓이의 합'] }
    };
  };

  /* Mission 5: 스티커 간격으로 거울의 둘레·지름·반지름을 잇는다. */
  ORIG['6-2s-u5-t21'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 260 260"]');
    const stickers = [...(svg?.querySelectorAll('[data-sticker-index]') || [])];
    const mirror = svg?.querySelector('circle[fill="#eee"]');
    const rim = svg?.querySelector('circle[fill="none"]');
    if (!answerIs(question, '4069.44cm²') || !hasText(prompt, '9.42cm 간격', '모두 24개', '거울의 넓이') || stickers.length !== 24 || !mirror || !rim) return null;
    const cx = Number(mirror.getAttribute('cx')), cy = Number(mirror.getAttribute('cy')), radius = Number(rim.getAttribute('r'));
    if (![cx, cy, radius].every(Number.isFinite)) return null;
    return {
      given: ['스티커 24개', '스티커 사이 간격 9.42cm', '원주율 3.14'],
      ask: '원 모양 거울의 넓이',
      steps: [
        step('24개의 같은 간격을 모두 더해 거울의 둘레를 구해요.', '거울의 둘레 = 9.42×24 = 226.08cm', [
          { k: 'c', c: [cx, cy], r: radius, col: B, w: 2.2 },
          path('M130 37A93 93 0 0 1 154.06 40.16', R, 1.5, '2 3'), hand(189, 51, '9.42cm', R, 8)
        ], ['9.42cm', '24개'], ''),
        step('둘레를 원주율로 나누어 지름을 구해요.', '거울의 지름 = 226.08÷3.14 = 72cm', [
          path('M46 130H214', G, 1.5, '2 3'), hand(130, 225, '72cm', G, 9)
        ], ['지름'], ''),
        step('지름을 2로 나누어 반지름을 구해요.', '거울의 반지름 = 72÷2 = 36cm', [
          path('M130 130H214', R, 1.8, '2 3'), hand(177, 124, '36cm', R, 8)
        ], ['반지름'], ''),
        step('원의 넓이를 계산해요.', '거울의 넓이 = 36×36×3.14 = 4069.44cm²', [
          { k: 'c', c: [cx, cy], r: radius, col: R, w: 2.2 }
        ], ['넓이'], '')
      ],
      answerStep: { ops: [{ k: 'c', c: [cx, cy], r: radius, col: R, w: 2.2 }], hl: ['넓이'] }
    };
  };

  /* 예제 3-1: 두 사분원의 넓이에서 정사각형 넓이를 빼 겹친 부분을 구한다. */
  ORIG['6-2s-u5-t24'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 250 235"]');
    const arcs = [...(svg?.querySelectorAll('path') || [])].filter(node => node.getAttribute('fill') === 'none' && (node.getAttribute('d') || '').includes('A160 160'));
    const overlap = [...(svg?.querySelectorAll('path') || [])].find(node => node.getAttribute('fill') === '#ddd');
    const dimensions = [...(svg?.querySelectorAll('path') || [])].find(node => (node.getAttribute('d') || '').includes('M34 207'));
    if (!answerIs(question, '14.25cm²') || !hasText(prompt, '정사각형 안에 사분원 2개', '색칠한 부분') || !svg || arcs.length !== 2 || !overlap || !dimensions) return null;
    const arcPoints = node => {
      const length = node.getTotalLength();
      return Array.from({ length: 25 }, (_, index) => {
        const point = node.getPointAtLength(length * index / 24);
        return [point.x, point.y];
      });
    };
    const lens = arcPoints(arcs[0]).concat(arcPoints(arcs[1]).reverse());
    if (lens.length !== 50 || lens.some(point => !point.every(Number.isFinite))) return null;
    const overlapMarks = [
      { k: 'poly', pts: lens, col: R, fill: .18 },
      ...arcs.map(node => path(node.getAttribute('d'), R, 2.5)),
      hand(114, 118, '14.25cm²', R, 9)
    ];
    return {
      given: ['정사각형 한 변 5cm', '서로 마주 보는 두 사분원', '원주율 3.14'],
      ask: '색칠한 겹친 부분의 넓이',
      steps: [
        step('정사각형의 한 변은 두 사분원의 반지름과 같아요.', '반지름 = 5cm', [
          path(dimensions.getAttribute('d'), B, 1.8),
          path('M34 34H194', G, 1.5, '2 3'), path('M34 194V34', G, 1.5, '2 3'),
          ...arcs.map(node => path(node.getAttribute('d'), R, 2))
        ], ['5cm'], ''),
        step('두 사분원의 넓이의 합을 구해요.', '두 사분원의 넓이 = 3.14×5×5÷4×2 = 39.25cm²', arcs.map(node => path(node.getAttribute('d'), G, 2.4)), ['사분원 2개'], ''),
        step('두 사분원의 합에서 정사각형 넓이를 빼요.', '색칠한 부분의 넓이 = 39.25−5×5 = 14.25cm²', [
          ...overlapMarks
        ], ['색칠한 부분'], '')
      ],
      answerStep: { ops: overlapMarks, hl: ['색칠한 부분'] }
    };
  };
})(window);
