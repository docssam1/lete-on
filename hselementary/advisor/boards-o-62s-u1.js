/* 원문 전용 판서: 6-2 실력 1단원 앞 20개 중 그림 문항.
   각 그림·계산 결과를 원문 구조에서 읽고 저장된 정답과 다를 때는 판서를 만들지 않는다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const kit = root.AdvisorBoardKit;
  if (!kit) return;
  const { st, B, G, R } = kit;
  const abs = value => value < 0n ? -value : value;
  const gcd = (a, b) => { a = abs(a); b = abs(b); while (b) [a, b] = [b, a % b]; return a || 1n; };
  const q = (n, d = 1n) => {
    n = BigInt(n); d = BigInt(d);
    if (!d) return null;
    if (d < 0n) { n = -n; d = -d; }
    const g = gcd(n, d);
    return { n: n / g, d: d / g };
  };
  const add = (a, b) => q(a.n * b.d + b.n * a.d, a.d * b.d);
  const sub = (a, b) => q(a.n * b.d - b.n * a.d, a.d * b.d);
  const mul = (a, b) => q(a.n * b.n, a.d * b.d);
  const div = (a, b) => b && b.n ? q(a.n * b.d, a.d * b.n) : null;
  const same = (a, b) => Boolean(a && b && a.n === b.n && a.d === b.d);
  function mixed(whole, part) { return add(q(whole), part); }
  function readMath(node) {
    if (!node) return null;
    const mixedNode = node.matches?.('.math-mixed-number') ? node : node.querySelector?.('.math-mixed-number');
    if (mixedNode) {
      const whole = mixedNode.firstElementChild?.textContent.trim();
      const fraction = mixedNode.querySelector('.math-fraction');
      const n = fraction?.children[0]?.textContent.trim(), d = fraction?.children[1]?.textContent.trim();
      return /^\d+$/u.test(whole || '') && /^\d+$/u.test(n || '') && /^\d+$/u.test(d || '') ? mixed(whole, q(n, d)) : null;
    }
    const fraction = node.matches?.('.math-fraction') ? node : node.querySelector?.('.math-fraction');
    if (fraction) {
      const n = fraction.children[0]?.textContent.trim(), d = fraction.children[1]?.textContent.trim();
      return /^\d+$/u.test(n || '') && /^\d+$/u.test(d || '') ? q(n, d) : null;
    }
    const integer = String(node.textContent || '').replace(/[^\d-]/gu, '');
    return /^-?\d+$/u.test(integer) ? q(integer) : null;
  }
  function answerFraction(value) {
    const text = String(value ?? '').replace(/<[^>]*>/gu, '').replace(/,/gu, '').trim();
    const mixedMatch = text.match(/(-?\d+)\s+(\d+)\s*\/\s*(\d+)/u);
    if (mixedMatch) return mixed(BigInt(mixedMatch[1]), q(mixedMatch[2], mixedMatch[3]));
    const fractionMatch = text.match(/(-?\d+)\s*\/\s*(\d+)/u);
    if (fractionMatch) return q(fractionMatch[1], fractionMatch[2]);
    const decimalMatch = text.match(/-?\d+(?:\.\d+)?/u);
    if (!decimalMatch) return null;
    const [whole, decimal = ''] = decimalMatch[0].split('.');
    return decimal ? q(BigInt(whole) * 10n ** BigInt(decimal.length) + BigInt(decimal), 10n ** BigInt(decimal.length)) : q(whole);
  }
  function show(value) {
    if (!value) return '';
    const whole = value.n / value.d, rest = abs(value.n % value.d);
    if (!rest) return String(whole);
    return whole ? `${whole} ${rest}/${value.d}` : `${value.n}/${value.d}`;
  }
  const point = (c, col, r = 7) => ({ k: 'c', c, r, col, w: 2.4 });
  const linePath = (p, col, w = 1.6, dash = '') => ({ k: 'p', d: p, col, w, dash });
  const bracket = (x1, x2, y, col) => linePath(`M${x1} ${y - 3}L${x1} ${y}L${x2} ${y}L${x2} ${y - 3}`, col, 1.5, '2 2');
  const arcAt = (x1, x2, y, col) => linePath(`M${x1} ${y}Q${(x1 + x2) / 2} ${y - 12} ${x2} ${y}`, col, 1.5, '2 2');
  const pointX = (svg, index) => {
    const tick = [...svg.querySelectorAll('[data-tick-index]')].find(el => Number(el.getAttribute('data-tick-index')) === index);
    return tick ? Number(tick.getAttribute('x1')) : NaN;
  };

  /* 예제 1-1: 알려진 두 눈금으로 한 칸의 값을 구한 뒤 ㉮, ㉯를 읽는다. */
  ORIG['6-2s-u1-t2'] = ({ question, prompt }) => {
    const frame = prompt.querySelector('.source62-number-line[data-source62-e1-structure="fraction-division-number-line"]');
    const svg = frame?.querySelector('svg.source62-number-line__axis');
    const labels = [...(frame?.querySelectorAll('.source62-number-line__label') || [])];
    const known = labels.filter(el => el.dataset.labelKind === 'known').sort((a, b) => Number(a.dataset.labelIndex) - Number(b.dataset.labelIndex));
    const targets = labels.filter(el => el.dataset.labelKind === 'target');
    if (!svg || frame.dataset.tickCount !== '11' || known.length !== 2 || targets.length !== 2 || frame.dataset.source62E1Geometry !== '40:48:1:3:7:10') return null;
    const [left, right] = known, aLabel = targets.find(el => el.textContent.trim() === '㉮'), bLabel = targets.find(el => el.textContent.trim() === '㉯');
    const i0 = Number(left.dataset.labelIndex), i1 = Number(right.dataset.labelIndex), ia = Number(aLabel?.dataset.labelIndex), ib = Number(bLabel?.dataset.labelIndex);
    const v0 = readMath(left), v1 = readMath(right), distance = i1 - i0;
    if (!v0 || !v1 || distance !== 6 || ia !== 3 || ib !== 10) return null;
    const unit = div(sub(v1, v0), q(distance));
    const va = add(v0, mul(unit, q(ia - i0))), vb = add(v0, mul(unit, q(ib - i0))), result = div(va, vb);
    if (!unit || !same(result, answerFraction(question.answer))) return null;
    const x0 = pointX(svg, i0), x1 = pointX(svg, i1), xa = pointX(svg, ia), xb = pointX(svg, ib);
    if (![x0, x1, xa, xb].every(Number.isFinite)) return null;
    return {
      given: [show(v0), show(v1)], ask: '㉮ ÷ ㉯의 값',
      steps: [
        st('두 알려진 눈금 사이의 칸 수로 한 칸의 값을 구해요.', `눈금 한 칸 = (${show(v1)} − ${show(v0)}) ÷ ${distance} = ${show(unit)}`,
          [bracket(x0, x1, 54, B), point([x0, 32], B, 4), point([x1, 32], B, 4),
            { k: 't', c: [x0 + (x1 - x0) / distance / 2, 14], s: show(unit), col: G, size: 13 }], [], ''),
        st('㉮와 ㉯가 있는 눈금까지 같은 간격으로 옮겨요.', `㉮ = ${show(v0)} + ${ia - i0} × ${show(unit)} = ${show(va)}\n㉯ = ${show(v0)} + ${ib - i0} × ${show(unit)} = ${show(vb)}`,
          [arcAt(x0, xa, 20, G), arcAt(x0, xb, 12, R), point([xa, 32], G), point([xb, 32], R)], ['㉮', '㉯'], ''),
        st('두 분수의 나눗셈을 계산해요.', `㉮ ÷ ㉯ = ${show(va)} ÷ ${show(vb)} = ${show(result)}`, [point([xa, 32], G), point([xb, 32], R)], ['㉮ ÷ ㉯'], '')
      ], answerStep: { ops: [], hl: ['㉮', '㉯'] }
    };
  };

  /* Mission 1: 수직선의 끝값과 같은 간격을 읽어 ①의 값과 나눗셈을 잇는다. */
  ORIG['6-2s-u1-t6'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('.source6-original svg[viewBox="0 0 440 70"]');
    const labels = svg?.nextElementSibling;
    const ticks = [...(svg?.querySelectorAll('line') || [])].filter(el => el.getAttribute('x1') === el.getAttribute('x2'));
    const marks = [...(labels?.children || [])];
    if (!svg || !labels || ticks.length !== 8 || marks.length !== 3 || marks[1].textContent.trim() !== '①') return null;
    const left = readMath(marks[0]), right = readMath(marks[2]);
    const divisor = readMath(prompt.querySelector('p .math-fraction'));
    const percent = Number((marks[1].getAttribute('style') || '').match(/left:\s*([\d.]+)%/u)?.[1]);
    const targetPosition = percent / 100 * (ticks.length - 1), targetIndex = Math.round(targetPosition);
    if (!left || !right || !divisor || Math.abs(targetPosition - targetIndex) > .01 || targetIndex !== 3) return null;
    const unit = div(sub(right, left), q(ticks.length - 1)), value = add(left, mul(unit, q(targetIndex))), result = div(value, divisor);
    if (!same(result, answerFraction(question.answer))) return null;
    const x = Number(ticks[targetIndex].getAttribute('x1')), x0 = Number(ticks[0].getAttribute('x1'));
    const x1 = Number(ticks[ticks.length - 1].getAttribute('x1'));
    if (![x, x0, x1].every(Number.isFinite)) return null;
    return {
      given: [marks[0].textContent.trim(), marks[2].textContent.trim(), show(divisor)], ask: '① ÷ 7/8의 값',
      steps: [
        st('양 끝값의 차를 일곱 칸으로 나누어 한 칸의 값을 구해요.', `한 칸 = (${show(right)} − ${show(left)}) ÷ 7 = ${show(unit)}`,
          [bracket(x0, x1, 52, B), arcAt(x0, x, 18, G)], [], ''),
        st('왼쪽 끝에서 ①까지 세 칸 옮겨요.', `① = ${show(left)} + 3 × ${show(unit)} = ${show(value)}`,
          [point([x, 32], R, 9), bracket(x0, x, 56, G)], ['①'], ''),
        st('분수의 나눗셈을 역수의 곱셈으로 바꾸어요.', `① ÷ ${show(divisor)} = ${show(value)} × ${show(div(q(1), divisor))} = ${show(result)}`,
          [point([x, 32], R, 9)], ['① ÷'], '')
      ], answerStep: { ops: [], hl: ['①'] }
    };
  };

  /* 예제 2-3: 두 도형의 겹친 색칠 부분을 기준으로 각 넓이를 구한다. */
  ORIG['6-2s-u1-t15'] = ({ question, prompt }) => {
    const p = prompt.querySelector('.source6-original p'), svg = prompt.querySelector('svg[viewBox="0 0 180 145"]');
    const ratios = [...(p?.querySelectorAll('.math-fraction') || [])].filter(el => !el.closest('.math-mixed-number'));
    const shaded = readMath(p?.querySelector('.math-mixed-number'));
    const paths = [...(svg?.querySelectorAll('path') || [])];
    if (!p || !svg || paths.length !== 3 || ratios.length !== 2) return null;
    const rectRatio = readMath(ratios[0]), triangleRatio = readMath(ratios[1]);
    const rectArea = div(shaded, rectRatio), triangleArea = div(shaded, triangleRatio), total = add(rectArea, triangleArea);
    if (!rectArea || !triangleArea || !same(total, answerFraction(question.answer))) return null;
    const overlap = paths.find(path => path.getAttribute('fill') !== 'none');
    const outlines = paths.filter(path => path.getAttribute('fill') === 'none');
    if (!overlap || outlines.length !== 2 || !/M89 59L117 51L106 93Z/u.test(overlap.getAttribute('d') || '')) return null;
    const trace = (path, col) => ({ k: 'p', d: path.getAttribute('d'), col, w: 2.8 });
    return {
      given: [`색칠한 부분 ${show(shaded)}cm²`, `직사각형 넓이의 ${show(rectRatio)}`, `삼각형 넓이의 ${show(triangleRatio)}`],
      ask: '직사각형과 삼각형의 넓이의 합',
      steps: [
        st('색칠된 부분은 두 도형이 겹친 곳이에요.', `겹친 부분의 넓이 = ${show(shaded)}cm²`, [trace(overlap, R)], ['색칠한 부분'], ''),
        st('겹친 넓이가 직사각형 넓이의 1/4예요.', `직사각형 넓이 = ${show(shaded)} ÷ ${show(rectRatio)} = ${show(rectArea)}cm²`, [trace(outlines[0], B)], ['직사각형 넓이'], ''),
        st('겹친 넓이가 삼각형 넓이의 4/9예요.', `삼각형 넓이 = ${show(shaded)} ÷ ${show(triangleRatio)} = ${show(triangleArea)}cm²`, [trace(outlines[1], G)], ['삼각형 넓이'], ''),
        st('두 넓이를 더해요.', `두 넓이의 합 = ${show(rectArea)} + ${show(triangleArea)} = ${show(total)}cm²`, [trace(overlap, R)], ['넓이의 합'], '')
      ], answerStep: { ops: [], hl: [] }
    };
  };

  /* Mission 3: 밑변의 4등분과 빗금 친 삼각형의 밑변·높이를 연결한다. */
  ORIG['6-2s-u1-t19'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 360 205"]');
    const wrapper = svg?.parentElement, rect = svg?.querySelector('rect'), triangle = svg?.querySelector('polygon');
    const p = prompt.querySelector('.source6-original p'), width = readMath(wrapper?.querySelector('.math-mixed-number'));
    const area = readMath(p?.querySelector('.math-mixed-number'));
    const splitMarks = [...(svg?.querySelectorAll('line') || [])].filter(el => el.getAttribute('y1') === '160' && el.getAttribute('y2') === '171');
    const points = (triangle?.getAttribute('points') || '').trim().split(/[ ,]+/u).map(Number);
    const originalText = (p?.textContent || '').replace(/\s+/gu, '');
    if (!svg || !rect || !triangle || splitMarks.length !== 3 || points.length !== 6 ||
        !originalText.includes('선분ㄴㄷ의길이는선분ㅁㄷ의길이의4배') || !originalText.includes('삼각형ㄹㅁㄷ의넓이는') ||
        +rect.getAttribute('width') !== 288 || points.join(',') !== '251,166,323,166,323,38') return null;
    const base = div(width, q(4)), height = div(mul(area, q(2)), base);
    if (!base || !same(height, answerFraction(question.answer))) return null;
    const left = Number(rect.getAttribute('x')), right = left + Number(rect.getAttribute('width')), top = Number(rect.getAttribute('y')),
      bottom = top + Number(rect.getAttribute('height')), m = points[0], d = points[2];
    const baseArc = arcAt(m, d, bottom + 14, G);
    const wholeArc = arcAt(left, right, bottom + 25, B);
    const triangleOutline = { k: 'p', d: `M${points[0]} ${points[1]}L${points[2]} ${points[3]}L${points[4]} ${points[5]}Z`, col: R, w: 2.6 };
    const vertical = linePath(`M${right + 5} ${top}L${right + 5} ${bottom}`, R, 1.5, '2 2');
    return {
      given: [`ㄴㄷ = ${show(width)}cm`, 'ㄴㄷ = 4 × ㅁㄷ', `삼각형 ㄹㅁㄷ의 넓이 = ${show(area)}cm²`],
      ask: '직사각형 ㄱㄴㄷㄹ의 세로',
      steps: [
        st('밑변 ㄴㄷ는 네 칸으로 나뉘고, ㅁㄷ는 한 칸이에요.', `ㅁㄷ = ${show(width)} ÷ 4 = ${show(base)}cm`, [wholeArc, baseArc, ...splitMarks.map(mark => point([Number(mark.getAttribute('x1')), bottom], B, 3))], ['ㄴㄷ', 'ㅁㄷ'], ''),
        st('빗금 친 삼각형의 밑변은 ㅁㄷ이고 높이는 직사각형의 세로예요.', `삼각형 넓이 = 1/2 × ㅁㄷ × 세로 = ${show(area)}cm²`, [triangleOutline, vertical, baseArc], ['삼각형 ㄹㅁㄷ'], ''),
        st('삼각형의 넓이에서 세로를 구해요.', `세로 = ${show(area)} × 2 ÷ ${show(base)} = ${show(height)}cm`, [vertical], ['세로'], '')
      ], answerStep: { ops: [], hl: ['세로'] }
    };
  };

  /* 예제 3-2: 세 분수의 몫이 모두 자연수가 되는 가장 큰 공통 나눗셈 수.
     workLines가 풀이 문장에서 식을 찾지 못하므로 검산된 식을 손글씨 줄로 쓴다. */
  const largestCommonFraction = ({ question, prompt }) => {
    const p = prompt.querySelector('.source6-original p');
    if (!p) return null;
    const mixedNodes = [...p.querySelectorAll('.math-mixed-number')];
    const simpleFractions = [...p.querySelectorAll('.math-fraction')].filter(el => !el.closest('.math-mixed-number'));
    const nodes = [...mixedNodes, ...simpleFractions].sort((a, b) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    const values = nodes.map(readMath);
    if (values.length !== 3 || values.some(v => !v || v.n <= 0n)) return null;
    const commonDenominator = values.reduce((acc, value) => acc / gcd(acc, value.d) * value.d, 1n);
    const numerators = values.map(value => value.n * (commonDenominator / value.d));
    const commonNumerator = numerators.reduce((acc, value) => gcd(acc, value), 0n);
    const largest = q(commonNumerator, commonDenominator);
    const quotients = values.map(value => div(value, largest));
    if (quotients.some(value => !value || value.d !== 1n) || !same(largest, answerFraction(question.answer))) return null;
    const commonValues = values.map((value, index) => `통분한 분수 = ${show(value)} = ${numerators[index]}/${commonDenominator}`);
    return {
      textOnly: true,
      given: values.map(show),
      ask: '세 분수를 나누어 몫이 모두 자연수가 되는 가장 큰 분수',
      steps: [
        st('세 분수의 분모를 같은 수로 맞춰요.', commonValues.join('\n'), [], [], ''),
        st('모두 나누어떨어지는 가장 큰 분수는 통분한 분자들의 최대공약수로 찾아요.',
          `최대공약수 = ${numerators.join(', ')}의 최대공약수 = ${commonNumerator}\n가장 큰 분수 = ${commonNumerator}/${commonDenominator}`,
          [], [], ''),
        st('각 분수를 나누어 몫이 자연수인지 확인해요.', values.map((value, index) => `나눈 몫 = ${show(value)} ÷ ${show(largest)} = ${show(quotients[index])}`).join('\n'), [], [], '')
      ],
      answerStep: { ops: [], hl: [] }
    };
  };
  largestCommonFraction.textOnly = true;
  ORIG['6-2s-u1-t25'] = largestCommonFraction;

  /* Mission 1: 원문 사다리꼴과 치수 표시를 확인하고, 칠해진 넓이와 남은 넓이를 그림 위에 쓴다. */
  ORIG['6-2s-u1-t39'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 340 245"]');
    const polygon = svg?.querySelector('polygon');
    const source = svg?.closest('[data-source-item-id]')?.dataset.sourceItemId;
    const labels = [...(svg?.querySelectorAll('text') || [])].map(node => node.textContent.replace(/\s/gu, ''));
    const points = (polygon?.getAttribute('points') || '').trim().split(/[ ,]+/u).map(Number);
    const plain = prompt.textContent.replace(/\s/gu, '');
    if (!svg || source !== '6-2s-u1-e4-mission-1' || !polygon ||
        points.join(',') !== '75,55,220,55,265,175,75,175' ||
        labels.join('|') !== '2⅓m|2m|3⅙m' || !plain.includes('12L') || !plain.includes('90m')) return null;

    const upper = q(7n, 3n), lower = q(19n, 6n), height = q(2n), usedPaint = q(3n, 2n);
    const wallArea = div(mul(add(upper, lower), height), q(2n));
    const paintedArea = div(mul(wallArea, q(12n)), usedPaint);
    const remaining = sub(q(90n), paintedArea);
    if (!same(wallArea, q(11n, 2n)) || !same(paintedArea, q(44n)) ||
        !same(remaining, answerFraction(question.answer))) return null;

    const outline = `M${points[0]} ${points[1]}L${points[2]} ${points[3]}L${points[4]} ${points[5]}L${points[6]} ${points[7]}Z`;
    const trace = { k: 'p', d: outline, col: B, w: 2.3 };
    const dimensions = [
      { k: 'p', d: 'M75 42Q147 12 220 42', col: B, w: 1.2, dash: '2 3' },
      { k: 'p', d: 'M61 55Q31 115 61 175', col: G, w: 1.2, dash: '2 3' },
      { k: 'p', d: 'M75 189Q170 220 265 189', col: R, w: 1.2, dash: '2 3' }
    ];
    const noteOnFigure = (value, y, col) => ({ k: 't', c: [170, y], s: value, col, size: 14 });
    return {
      given: ['윗변 2⅓m', '왼쪽 높이 2m', '아랫변 3⅙m', '페인트 1½L', '전체 벽 90m²', '페인트 12L'],
      ask: '페인트가 칠해지지 않은 부분의 넓이',
      steps: [
        st('그림의 벽 넓이를 계산해요.', `벽 넓이 = (2 1/3 + 3 1/6) × 2 ÷ 2 = ${show(wallArea)}m²`,
          [trace, ...dimensions, noteOnFigure(`${show(wallArea)}m²`, 87, B)], [], ''),
        st('같은 비율로 12L의 페인트로 칠할 수 있는 넓이를 구해요.', `칠한 넓이 = ${show(wallArea)} × 12 ÷ 1 1/2 = ${show(paintedArea)}m²`,
          [trace, noteOnFigure(`${show(paintedArea)}m²`, 121, G)], ['12L'], ''),
        st('전체 벽에서 칠한 넓이를 빼요.', `남은 벽의 넓이 = 90 − ${show(paintedArea)} = ${show(remaining)}m²`,
          [trace, noteOnFigure(`${show(remaining)}m²`, 155, R)], ['칠해지지 않은 부분'], '')
      ],
      answerStep: { ops: [], hl: ['칠해지지 않은 부분'] }
    };
  };

  /* 확인학습 4번: 수직선의 일곱 칸 값과 ㉠ 위치를 원문 그림에 표시한다. */
  ORIG['6-2s-u1-practice-4-original'] = ({ question, prompt }) => {
    const item = prompt.querySelector('.source6-original[data-source-item-id="6-2s-u1-practice-4-original"]');
    const svg = item?.querySelector('svg[viewBox="0 0 700 140"]');
    if (!svg) return null;
    const ticks = [...svg.querySelectorAll('path')].map(path => {
      const match = (path.getAttribute('d') || '').match(/^M([\d.]+)\s+45V64$/u);
      return match ? Number(match[1]) : null;
    }).filter(Number.isFinite).sort((a, b) => a - b);
    const byX = x => [...svg.querySelectorAll('text')]
      .filter(node => Math.abs(Number(node.getAttribute('x')) - x) < 0.1)
      .map(node => ({ y: Number(node.getAttribute('y')), text: node.textContent.trim() }));
    const fractionAt = x => {
      const labels = byX(x), numerator = labels.find(node => node.y === 107)?.text;
      const denominator = labels.find(node => node.y === 128)?.text;
      return /^\d+$/u.test(numerator || '') && /^\d+$/u.test(denominator || '')
        ? q(numerator, denominator) : null;
    };
    const target = [...svg.querySelectorAll('text')].find(node => node.textContent.trim() === '㉠');
    const targetX = Number(target?.getAttribute('x'));
    const targetIndex = ticks.findIndex(x => Math.abs(x - targetX) < 0.1);
    const left = fractionAt(42), right = fractionAt(588);
    const divisorNode = item.querySelector('.math-fraction');
    const divisor = readMath(divisorNode);
    if (ticks.length !== 8 || ticks[0] !== 42 || ticks[7] !== 588 ||
        ticks.some((x, i) => i && Math.abs((x - ticks[i - 1]) - 78) > 0.1) ||
        targetIndex !== 5 || !left || !right || !divisor || !target ||
        !byX(targetX).some(node => node.text === '㉠')) return null;

    const unit = div(sub(right, left), q(ticks.length - 1));
    const value = add(left, mul(unit, q(targetIndex)));
    const result = div(value, divisor);
    if (!same(unit, q(1, 25)) || !same(value, q(13, 25)) ||
        !same(result, answerFraction(question.answer))) return null;

    const stacked = (x, y, numerator, denominator, col) => [
      { k: 't', c: [x, y], s: String(numerator), col, size: 8 },
      { k: 'l', p: [x - 7, y + 7], q: [x + 7, y + 7], col, w: 1 },
      { k: 't', c: [x, y + 12], s: String(denominator), col, size: 8 }
    ];
    return {
      given: ['8/25', '3/5', show(divisor)],
      ask: '㉠ ÷ 12/25의 값',
      steps: [
        st('두 끝값 사이를 일곱 칸으로 나눴어요.',
          `눈금 한 칸 = (${show(right)} − ${show(left)}) ÷ 7 = ${show(unit)}`,
          [bracket(ticks[0], ticks[1], 72, B), point([ticks[0], 54], B, 4), point([ticks[1], 54], B, 4),
            ...stacked((ticks[0] + ticks[1]) / 2, 76, unit.n, unit.d, G)], ['8/25', '3/5'], ''),
        st('㉠은 왼쪽에서 다섯 칸 떨어진 눈금이에요.',
          `㉠ = ${show(left)} + 5 × ${show(unit)} = ${show(value)}`,
          [bracket(ticks[0], ticks[targetIndex], 100, G), point([ticks[0], 54], B, 4), point([ticks[targetIndex], 54], R, 7)], ['㉠'], ''),
        st('㉠을 12/25로 나눠요.',
          `㉠ ÷ ${show(divisor)} = ${show(value)} ÷ ${show(divisor)} = ${show(result)}`,
          [{ k: 'c', c: [ticks[targetIndex], 54], r: 11, col: R, w: 2.2 }], ['㉠ ÷'], '')
      ],
      answerStep: { ops: [], hl: ['㉠'] }
    };
  };

  const compactAnswer = value => String(value ?? '').replace(/\s/gu, '');
  const textBoard = (question, answer, given, ask, steps, answerStep = { ops: [], hl: [] }) => {
    if (compactAnswer(question.answer) !== answer) return null;
    return { textOnly: true, given, ask, steps, answerStep };
  };

  /* 확인학습 12: 가와 나의 비, 차, 합. */
  ORIG['6-2s-u1-practice-12-original'] = ({ question }) => textBoard(question, '51',
    ['가의 1/3배 = 나의 4/5배', '가와 나의 차 21'], '가와 나의 합', [
      st('비례식에서 가와 나의 비를 구해요.', '비례식 = 5×가 = 12×나\n가:나 = 12:5', [], [], ''),
      st('비의 차 7칸이 21이에요.', '한 칸의 값 = 21 ÷ (12−5) = 3', [], [], ''),
      st('두 수의 합은 17칸이에요.', '두 수의 합 = (12+5) × 3 = 51', [], [], '')
    ]);

  /* 확인학습 14: 두 흰 부분의 길이는 전체의 5/12. */
  ORIG['6-2s-u1-practice-14-original'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 620 150"]');
    const rects = [...(svg?.querySelectorAll('rect') || [])];
    if (!svg || rects.length !== 3 ||
        rects.map(rect => [Number(rect.getAttribute('x')), Number(rect.getAttribute('width'))]).flat().join(',') !== '55,90,145,354,499,66') return null;
    const unpainted = add(q(22), q(12)), unpaintedRatio = sub(q(1), q(7, 12));
    const total = div(unpainted, unpaintedRatio);
    if (!same(unpainted, q(34)) || !same(unpaintedRatio, q(5, 12)) ||
        !same(total, answerFraction(question.answer))) return null;
    const totalText = Number(total.n) / Number(total.d);
    return {
      given: ['색칠한 부분은 전체의 7/12', '색칠하지 않은 길이 22cm, 12cm'],
      ask: '색 테이프 전체 길이',
      steps: [
        st('색칠하지 않은 부분은 전체의 5/12예요.', '색칠하지 않은 부분의 길이 = 22 + 12 = 34cm', [
          bracket(55, 145, 144, G), bracket(499, 565, 144, G),
          { k: 't', c: [310, 132], s: '5/12', col: G, size: 10 }
        ], [], ''),
        st('34cm는 전체 길이의 5/12예요.', '전체 길이 = 34 ÷ 5/12 = 81.6cm', [], [], '')
      ],
      answerStep: { ops: [{ k: 't', c: [310, 85], s: `${totalText}cm`, col: R, size: 11 }], hl: [] }
    };
  };

  /* 확인학습 15: 같은 전체 길이의 테이프를 3·5·7등분한 그림. */
  ORIG['6-2s-u1-practice-15-original'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 600 170"]');
    const rects = [...(svg?.querySelectorAll('rect') || [])];
    if (!svg || rects.length !== 3 || rects.some((rect, i) =>
      Number(rect.getAttribute('x')) !== 46 || Number(rect.getAttribute('width')) !== 500 ||
      Number(rect.getAttribute('y')) !== 22 + i * 52)) return null;
    const thirds = div(q(14), sub(q(1, 3), q(1, 5)));
    const difference = mul(thirds, sub(q(1, 5), q(1, 7)));
    if (!same(thirds, q(105)) || !same(difference, answerFraction(question.answer))) return null;
    return {
      given: ['1/3과 1/5의 길이 차 14cm'], ask: '1/5과 1/7의 길이 차',
      steps: [
        st('3등분한 한 조각과 5등분한 한 조각의 차가 14cm예요.', '전체 길이 = 14 ÷ (1/3−1/5) = 105cm', [
          arcAt(46, 212.67, 21, B), arcAt(46, 146, 73, G),
          { k: 't', c: [129, 40], s: '1/3', col: B, size: 9 },
          { k: 't', c: [96, 92], s: '1/5', col: G, size: 9 },
          { k: 't', c: [500, 68], s: '14cm', col: R, size: 9 }
        ], [], ''),
        st('전체 길이 105cm에서 5등분과 7등분의 한 조각을 비교해요.', '두 조각의 차 = 105 × (1/5−1/7) = 6cm', [
          bracket(46, 146, 118, G), bracket(46, 117.43, 168, R),
          { k: 't', c: [96, 146], s: '1/7', col: R, size: 9 }
        ], [], '')
      ],
      answerStep: { ops: [
        { k: 't', c: [235, 145], s: '전체 105cm', col: B, size: 9 },
        { k: 't', c: [390, 145], s: '차 6cm', col: R, size: 9 }
      ], hl: [] }
    };
  };

  ORIG['6-2s-u1-practice-16-original'] = ({ question }) => textBoard(question, '142.2km/h',
    ['열차 62m', '터널 570m', '40초 동안 통과', '줄인 빠르기는 처음의 2/5'], '줄이기 전 시속', [
      st('열차가 터널을 완전히 빠져나올 때까지 간 거리를 구해요.', '터널을 지난 거리 = 62 + 570 = 632m', [], [], ''),
      st('줄인 뒤와 줄이기 전의 빠르기를 구해요.', '줄인 뒤 빠르기 = 632 ÷ 40 = 15.8m/s\n줄이기 전 빠르기 = 15.8 ÷ 2/5 = 39.5m/s', [], [], ''),
      st('초속을 시속으로 바꾸어요.', '시속 = 39.5 × 3.6 = 142.2km/h', [], [], '')
    ]);

  ORIG['6-2s-u1-practice-17-original'] = ({ question }) => textBoard(question, '6번',
    ['4번에 5L', '수조 7 2/9L'], '물을 붓는 횟수', [
      st('그릇으로 한 번에 붓는 물의 양을 구해요.', '한 번에 붓는 물의 양 = 5 ÷ 4 = 1 1/4L', [], [], ''),
      st('수조를 채우는 데 필요한 횟수를 구해요.', '필요한 횟수 = 7 2/9 ÷ 1 1/4 = 5 7/9회', [], [], ''),
      st('가득 붓는 횟수는 한 번 더 필요해요.', '필요한 횟수 = 6번', [], [], '')
    ]);

  ORIG['6-2s-u1-practice-18-original'] = ({ question }) => textBoard(question, '64000원',
    ['상자 6개, 한 상자 5kg', '한 봉지 1 4/5kg', '한 봉지 4000원'], '봉지에 담은 굴을 판 금액', [
      st('굴의 전체 무게를 구해요.', '굴의 전체 무게 = 5 × 6 = 30kg', [], [], ''),
      st('1 4/5kg씩 담아 팔 수 있는 봉지는 16개예요.', '봉지 수 = 30 ÷ 1 4/5 = 16 2/3\n꽉 채운 봉지 16개', [], [], ''),
      st('봉지에 담은 굴의 판매 금액을 구해요.', '판매 금액 = 16 × 4000 = 64000원', [], [], '')
    ]);

  ORIG['6-2s-u1-practice-19-original'] = ({ question }) => textBoard(question, '120',
    ['가로 2 1/3m', '심은 부분은 전체 넓이의 2/5', '심은 넓이 1 3/4m²'], '㉠×㉡', [
      st('심은 넓이에서 꽃밭 전체 넓이를 구해요.', '꽃밭 전체 넓이 = 1 3/4 ÷ 2/5 = 35/8m²', [], [], ''),
      st('전체 넓이를 가로로 나누어 세로를 구해요.', '꽃밭의 세로 = 35/8 ÷ 2 1/3 = 15/8m\n㉠×㉡ = 15×8 = 120', [], ['㉠', '㉡'], '')
    ], { ops: [], hl: ['㉠', '㉡'] });

  ORIG['6-2s-u1-practice-20-original'] = ({ question }) => textBoard(question, '4월16일낮12시',
    ['수빈이 시계는 하루에 1/3분 빨라짐', '동주 시계는 하루에 1/5분 느려짐', '3월 2일 낮 12시에 맞춤', '차이가 2/5시간'], '두 시계의 차이가 2/5시간이 되는 때', [
      st('하루 동안 두 시계의 차이가 커지는 양을 구해요.', '하루에 커지는 차이 = 1/3 + 1/5 = 8/15분', [], [], ''),
      st('2/5시간을 분으로 바꾸고 걸리는 날을 구해요.', '분으로 바꾼 시간 = 2/5 × 60 = 24분\n걸리는 날 = 24 ÷ 8/15 = 45일', [], [], ''),
      st('3월 2일 낮 12시에서 45일 뒤예요.', '4월 16일 낮 12시', [], [], '')
    ]);

  ORIG['6-2s-u1-practice-21-original'] = ({ question }) => textBoard(question, '108개',
    ['한 사람이 장난감 한 개를 만드는 데 7/9시간', '3명, 하루 4 2/3시간씩, 6일'], '만들 수 있는 장난감 수', [
      st('세 사람이 일한 전체 시간을 구해요.', '전체 일한 시간 = 3 × 4 2/3 × 6 = 84시간', [], [], ''),
      st('전체 시간을 장난감 한 개를 만드는 시간으로 나누어요.', '만든 장난감 수 = 84 ÷ 7/9 = 108개', [], [], '')
    ]);

  ORIG['6-2s-u1-practice-22-original'] = ({ question }) => textBoard(question, '21분',
    ['14분 동안 욕조의 1/4가 참', '수도에서 나오는 물의 양은 일정', '채울 부분 3/8'], '물을 채우는 시간', [
      st('전체 욕조를 채우는 시간을 구해요.', '전체 채우는 시간 = 14 ÷ 1/4 = 56분', [], [], ''),
      st('전체 시간의 3/8을 계산해요.', '전체 시간의 3/8 = 56 × 3/8 = 21분', [], [], '')
    ]);

  /* 확인학습 23: 마름모의 넓이에서 아직 표시되지 않은 대각선을 구한다. */
  ORIG['6-2s-u1-practice-23-original'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 360 220"]');
    const polygon = svg?.querySelector('polygon');
    const area = readMath(prompt.querySelector('.math-mixed-number'));
    const diagonal = q(35, 4);
    const points = polygon?.getAttribute('points')?.replace(/\s/gu, '');
    const other = area && div(mul(area, q(2)), diagonal);
    if (!svg || points !== '38,110180,30322,110180,190' ||
        !same(area, q(49, 2)) || !same(diagonal, q(35, 4)) ||
        !same(other, answerFraction(question.answer))) return null;
    const topDimension = { k: 'p', d: 'M38 20Q180 0 322 20', col: B, w: 1.2, dash: '2 3' };
    const sideDimension = { k: 'p', d: 'M327 30Q342 110 327 190', col: R, w: 1.2, dash: '2 3' };
    return {
      given: ['마름모의 넓이 24 1/2cm²', '한 대각선 8 3/4cm'],
      ask: '다른 대각선의 길이',
      steps: [
        st('마름모의 넓이는 두 대각선의 곱의 절반이에요.', '다른 대각선 = 24 1/2 × 2 ÷ 8 3/4', [
          { k: 'p', d: 'M38 110H322', col: B, w: 2.4 }, topDimension
        ], [], ''),
        st('그림의 세로 대각선에 길이를 표시해요.', '세로 대각선 = 24 1/2 × 2 ÷ 8 3/4 = 5 3/5cm', [
          { k: 'p', d: 'M180 30V190', col: R, w: 2.4 }, sideDimension
        ], [], '')
      ],
      answerStep: { ops: [
        sideDimension,
        { k: 't', c: [285, 112], s: `${show(other)}cm`, col: R, size: 10 }
      ], hl: [] }
    };
  };

  /* 확인학습 24: 두 도형의 넓이가 같으므로 사다리꼴 높이를 구한다. */
  ORIG['6-2s-u1-practice-24-original'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 600 270"]');
    const paths = [...(svg?.querySelectorAll('path') || [])];
    const labels = [...(svg?.querySelectorAll('text') || [])].map(node => node.textContent.trim());
    if (!svg || paths.length < 8 || !['가', '나'].every(label => labels.includes(label)) ||
        ![5, 12, 3, 8, 7].every(value => labels.includes(String(value)))) return null;
    const paraArea = mul(q(5, 12), q(3, 5));
    const bases = add(q(3, 8), q(7, 8));
    const height = div(mul(paraArea, q(2)), bases);
    if (!same(paraArea, q(1, 4)) || !same(bases, q(5, 4)) ||
        !same(height, answerFraction(question.answer))) return null;
    const traceParallelogram = { k: 'p', d: 'M35 175L105 45H225L155 175Z', col: B, w: 2.2 };
    const traceTrapezoid = { k: 'p', d: 'M380 175L430 78H500L550 175Z', col: G, w: 2.2 };
    return {
      given: ['평행사변형 가의 밑변 5/12m, 높이 3/5m', '사다리꼴 나의 윗변 3/8m, 아랫변 7/8m'],
      ask: '사다리꼴 나의 높이',
      steps: [
        st('넓이가 같은 평행사변형 가의 넓이를 구해요.', '평행사변형 가의 넓이 = 5/12 × 3/5 = 1/4m²', [
          traceParallelogram,
          { k: 't', c: [130, 126], s: '1/4m²', col: B, size: 10 }
        ], [], ''),
        st('사다리꼴 나의 두 밑변의 합을 구해요.', '두 밑변의 합 = 3/8 + 7/8 = 5/4m\n사다리꼴 나의 넓이 = 5/4 × 높이 ÷ 2 = 1/4m²', [
          traceTrapezoid,
          { k: 'p', d: 'M465 78V175', col: R, w: 2.2, dash: '2 3' },
          { k: 't', c: [515, 126], s: '높이', col: R, size: 9 }
        ], [], '')
      ],
      answerStep: { ops: [
        traceTrapezoid,
        { k: 'p', d: 'M465 78V175', col: R, w: 2.2, dash: '2 3' },
        { k: 't', c: [520, 128], s: `${show(height)}m`, col: R, size: 10 }
      ], hl: [] }
    };
  };

  /* 확인학습 25: 두 정사각형의 넓이 비와 겹친 부분. */
  ORIG['6-2s-u1-practice-25-original'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 430 300"]');
    const rects = [...(svg?.querySelectorAll('rect') || [])];
    const labels = [...(svg?.querySelectorAll('text') || [])].map(node => node.textContent.trim());
    if (!svg || rects.length !== 2 || !['㉠', '㉡', '㉢'].every(label => labels.includes(label))) return null;
    const side = q(9, 2), square1 = mul(side, side), overlap = mul(square1, q(2, 7));
    const square2 = div(overlap, q(18, 151));
    if (!same(square1, q(81, 4)) || !same(overlap, q(81, 14)) ||
        !same(square2, answerFraction(question.answer))) return null;
    const square1Points = [[33.3, 112.7], [192.3, 28.3], [276.7, 187.3], [117.7, 271.7]];
    const square2Points = [[192.2, 36.6], [363.4, 92.2], [307.8, 263.4], [136.6, 207.8]];
    const cross = (a, b, p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
    const intersection = (p, q0, a, b) => {
      const rx = q0[0] - p[0], ry = q0[1] - p[1], sx = b[0] - a[0], sy = b[1] - a[1];
      const den = rx * sy - ry * sx;
      const t = ((a[0] - p[0]) * sy - (a[1] - p[1]) * sx) / den;
      return [p[0] + t * rx, p[1] + t * ry];
    };
    let overlapPoints = square1Points;
    for (let i = 0; i < square2Points.length; i += 1) {
      const a = square2Points[i], b = square2Points[(i + 1) % square2Points.length], input = overlapPoints;
      overlapPoints = [];
      for (let j = 0; j < input.length; j += 1) {
        const current = input[j], previous = input[(j + input.length - 1) % input.length];
        const currentIn = cross(a, b, current) >= -0.01, previousIn = cross(a, b, previous) >= -0.01;
        if (currentIn) {
          if (!previousIn) overlapPoints.push(intersection(previous, current, a, b));
          overlapPoints.push(current);
        } else if (previousIn) overlapPoints.push(intersection(previous, current, a, b));
      }
    }
    if (overlapPoints.length < 3) return null;
    const pathOf = points => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
    const sideDimension = { k: 'p', d: 'M28 104Q108 35 187 19', col: B, w: 1.2, dash: '2 3' };
    return {
      given: ['정사각형 ㉠의 한 변 4 1/2cm', '㉢의 넓이는 ㉠의 2/7', '㉢의 넓이는 ㉡의 18/151'],
      ask: '정사각형 ㉡의 넓이',
      steps: [
        st('정사각형 ㉠의 넓이를 구해요.', '정사각형 ㉠의 넓이 = 4 1/2 × 4 1/2 = 81/4cm²', [
          { k: 'p', d: pathOf(square1Points), col: B, w: 2.2 }, sideDimension,
          { k: 't', c: [104, 58], s: '4 1/2cm', col: B, size: 9 }
        ], [], ''),
        st('겹친 부분 ㉢의 넓이를 구해요.', '겹친 부분 ㉢의 넓이 = 81/4 × 2/7 = 81/14cm²', [
          { k: 'p', d: pathOf(overlapPoints), col: R, w: 2, dash: '3 3' },
          { k: 't', c: [218, 185], s: '81/14cm²', col: R, size: 9 }
        ], ['㉢'], ''),
        st('㉢의 넓이에서 정사각형 ㉡의 넓이를 구해요.', '정사각형 ㉡의 넓이 = 81/14 ÷ 18/151 = 48 15/28cm²', [
          { k: 'p', d: pathOf(square2Points), col: G, w: 2.2 }
        ], ['㉡'], '')
      ],
      answerStep: { ops: [
        { k: 'p', d: pathOf(square2Points), col: G, w: 2.2 },
        { k: 't', c: [269, 225], s: `${show(square2)}cm²`, col: R, size: 9 }
      ], hl: ['㉡'] }
    };
  };

  ORIG['6-2s-u1-practice-26-original'] = ({ question }) => textBoard(question, '395g',
    ['처음 잰 무게 925g', '물을 덜어 낸 뒤 766g', '덜어 낸 물은 처음 물의 3/10'], '빈 수조의 무게', [
      st('두 번 잰 무게의 차는 덜어 낸 물의 무게예요.', '덜어 낸 물의 무게 = 925 − 766 = 159g', [], [], ''),
      st('처음 물의 무게를 구해요.', '처음 물의 무게 = 159 × 10 ÷ 3 = 530g', [], [], ''),
      st('빈 수조의 무게를 구해요.', '빈 수조의 무게 = 925 − 530 = 395g', [], [], '')
    ]);

  ORIG['6-2s-u1-practice-27-original'] = ({ question }) => textBoard(question, '82그루',
    ['단지 둘레 1080m', '나무 간격 5 1/7m', '새 도로 324m, 양쪽에 심음'], '옮겨 심고 남는 나무 수', [
      st('간격을 분수로 나타내고 단지 둘레의 나무 수를 구해요.', '간격 = 5 1/7 = 36/7m\n단지 둘레의 나무 수 = 1080 ÷ 36/7 = 210그루', [], [], ''),
      st('새 도로 한쪽의 나무 수는 구간 수보다 하나 많아요.', '한쪽 구간 수 = 324 ÷ 36/7 = 63\n새 도로의 나무 수 = (63+1) × 2 = 128그루', [], [], ''),
      st('남는 나무 수를 구해요.', '남는 나무 수 = 210 − 128 = 82그루', [], [], '')
    ]);

  ORIG['6-2s-u1-practice-28-original'] = ({ question }) => textBoard(question, '396명',
    ['작년 전체 876명', '올해 전체 900명', '남학생 수는 같음', '여학생 수 증가는 작년 여학생 수의 1/20'], '올해 남학생 수', [
      st('전체 학생 수의 차가 여학생 수의 증가량이에요.', '여학생 수의 증가량 = 900 − 876 = 24명', [], [], ''),
      st('작년 여학생 수를 구해요.', '작년 여학생 수 = 24 × 20 = 480명', [], [], ''),
      st('작년 전체에서 남학생 수를 구해요.', '작년 남학생 수 = 876 − 480 = 396명', [], [], '')
    ]);

  ORIG['6-2s-u1-practice-35-original'] = ({ question }) => textBoard(question, '12/3',
    ['□ ÷ (4 + 1 ÷ (4 + 1/4)) = 85/216'], '□ 안에 알맞은 수', [
      st('분모 안쪽부터 계산해요.', '안쪽 계산 = 4 + 1/4 = 17/4\n바깥 계산 = 4 + 1 ÷ 17/4 = 72/17', [], [], ''),
      st('□를 구해요.', '□의 값 = 85/216 × 72/17 = 5/3 = 1 2/3', [], [], '')
    ]);

  ORIG['6-2s-u1-practice-36-original'] = ({ question }) => {
    const least = [3n, 4n, 5n, 9n].reduce((value, n) => value / gcd(value, n) * n, 1n);
    if (!same(q(least), answerFraction(question.answer))) return null;
    return {
      textOnly: true,
      given: ['단위분수 1/3, 1/4, 1/5, 1/9'],
      ask: '㉠이 될 수 있는 가장 작은 수',
      steps: [
        st('각 몫이 자연수가 되려면 ㉠은 네 분모의 공배수예요.', '㉠은 3, 4, 5, 9의 공배수', [], ['㉠'], ''),
        st('공배수 중 가장 작은 수를 구해요.', '3, 4, 5, 9의 최소공배수 = 180', [], ['가장 작은 수'], '')
      ],
      answerStep: { ops: [], hl: ['㉠'] }
    };
  };
  ['12', '16', '17', '18', '19', '20', '21', '22', '26', '27', '28', '35', '36']
    .forEach(number => { ORIG[`6-2s-u1-practice-${number}-original`].textOnly = true; });
})(window);
