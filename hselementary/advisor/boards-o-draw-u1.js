/* 원문 전용 판서: 실력 4-1 확인학습 4번의 빈 수직 흐름도.
   문제와 저장된 풀이 그림의 상자 위치를 대조해 빈 칸을 채우고, 어긋난 기존 표시도 가린다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const K = root.AdvisorMoveKit, kit = root.AdvisorBoardKit;
  if (!K || !kit?.st) return;
  const { st } = kit;
  const number = (node, key) => Number(node.getAttribute(key) || 0);
  const boxes = svg => [...svg.querySelectorAll('rect')]
    .filter(node => number(node, 'width') === 112 && number(node, 'height') === 35)
    .sort((a, b) => number(a, 'y') - number(b, 'y') || number(a, 'x') - number(b, 'x'));
  const labelIn = (svg, box) => {
    const x = number(box, 'x') + 56, y = number(box, 'y') + 23;
    return [...svg.querySelectorAll('text')].find(node => Math.abs(number(node, 'x') - x) < .1 && Math.abs(number(node, 'y') - y) < .1);
  };

  ORIG['4-1s-u1-practice-4-original'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 450 205"]');
    if (!svg) return null;
    const solution = document.createElement('template');
    solution.innerHTML = String(question.solution || '');
    const solved = solution.content.querySelector('svg[viewBox="0 0 450 205"]');
    if (!solved) return null;
    const sourceBoxes = boxes(svg), solvedBoxes = boxes(solved);
    if (sourceBoxes.length !== 7 || solvedBoxes.length !== 7) return null;
    if (sourceBoxes.some((box, i) => number(box, 'x') !== number(solvedBoxes[i], 'x')
      || number(box, 'y') !== number(solvedBoxes[i], 'y'))) return null;
    const slots = sourceBoxes.map((box, i) => ({ box, i, before: labelIn(svg, box), after: labelIn(solved, solvedBoxes[i]) }))
      .filter(item => item.before && item.after);
    const blanks = slots.filter(item => !item.before.textContent.trim());
    const clean = text => String(text || '').replace(/\D/gu, '');
    const solvedValues = slots.map(item => item.after.textContent.trim());
    const answerValues = String(question.answer || '').split(/,\s*/u).map(clean).sort();
    const expectedAnswers = solvedValues.filter((_, index) => index !== 0 && index !== 4).map(clean).sort();
    const displaced = slots.filter(({ i, before, after }) => i !== 0 && i !== 4
      && before.textContent.trim() && clean(before.textContent) !== clean(after.textContent));
    if (blanks.length !== 5 || blanks.some(item => !item.after.textContent.trim())
      || answerValues.join(',') !== expectedAnswers.join(',')
      || slots[4]?.before.textContent.trim() || displaced.length !== 1
      || clean(displaced[0].before.textContent) !== clean(solvedValues[4])) return null;

    const on = K.targets(prompt, [svg])(svg);
    const steps = [st('화살표의 곱하기 규칙을 따라 빈 상자를 채워요.', '100 × 10 = 1000', [], [], '오른쪽·아래쪽·왼쪽의 규칙을 각각 적용해요')];
    const writeAt = index => {
      const slot = slots.find(item => item.i === index), value = solvedValues[index];
      if (!slot || !value) return null;
      const x = number(slot.box, 'x'), y = number(slot.box, 'y'), size = Math.min(13, 96 / Math.max(1, value.length * .58));
      return K.label(on, [x + 56, y + 23], value, 'rust', size);
    };
    const rowGroups = [
      { indices: [1, 2], say: '위쪽 두 빈 상자에 수를 써요.', line: '위쪽 상자 2개' },
      { indices: [3, 4], say: '가운데 두 상자를 채워요.', line: '가운데 상자 2개' }
    ];
    const finalOps = [];
    rowGroups.forEach(group => {
      const ops = group.indices.map(writeAt);
      if (ops.some(op => !op)) return;
      finalOps.push(...ops);
      steps.push(st(group.say, group.line, ops, [], ''));
    });
    const wrong = displaced[0], wrongBox = wrong.box, corrected = solvedValues[wrong.i];
    const x = number(wrongBox, 'x'), y = number(wrongBox, 'y'), size = Math.min(13, 96 / Math.max(1, corrected.length * .58));
    const mask = K.box(on, x, y, 112, 35, '#fff', { fill: 1, w: 0 });
    const border = K.box(on, x, y, 112, 35, '#222', { fill: 0, w: 1.4 });
    const bottom = [writeAt(5), mask, border, K.label(on, [x + 56, y + 23], corrected, 'rust', size)];
    if (bottom.some(op => !op)) return null;
    finalOps.push(...bottom);
    steps.push(st('아래쪽 두 상자를 답지 흐름도와 맞춰요.', '아래쪽 상자 2개', bottom, [], ''));
    return {
      ask: '화살표 규칙에 맞는 수', given: ['오른쪽·아래쪽·왼쪽의 곱하기 규칙', '빈 상자 5개'],
      steps, answerStep: { ops: finalOps, hl: [] }, boardAnswer: '', answerInPrompt: true
    };
  };
})(window);
