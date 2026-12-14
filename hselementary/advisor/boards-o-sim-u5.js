/* 4-1 심화 5단원 원문 판서(2026-12-08). 막대 위 값과 빈 막대 그리기는 boards-s5.js 의 막대그래프 판서를 쓴다.
   실력과 같은 8문항은 실력 판서를 그대로 연결하고, 표가 있는 문항과 수행평가 문항만 표시를 더한다. 원문 전용. */
(function (root) {
  'use strict';
  const { st, B, G, R } = root.AdvisorBoardKit, ORIG = root.AdvisorOriginalSpecs, SPECS = root.AdvisorBoardSpecs;
  if (!SPECS.fallback) return;
  const graphBoard = id => args => SPECS.fallback(id)(args);

  /* 실력과 같은 문제: 실력 유형 번호의 판서 그대로 */
  [['t1', 't2'], ['t1-6', 't17'], ['t2', 't20'], ['t2-2', 't16'], ['t2-3', 't8'], ['t2-4', 't19'], ['t2-7', 't22'], ['t2-8', 't14']]
    .forEach(([sim, sil]) => { ORIG[`4-1-u5-${sim}`] = graphBoard(`4-1s-u5-${sil}`); });

  /* 표 칸의 가운데: 열 번호(0 = 제목칸), 줄은 값이 있는 둘째 줄 */
  const cellOf = (widths, column) => [2 + widths.slice(0, column).reduce((a, b) => a + b, 0) + widths[column] / 2, 74];
  const write = (widths, column, s, col, on) => ({ k: 't', c: cellOf(widths, column), s, col, size: 11, on });

  /* 색깔 표: 빈칸을 채우고 가장 큰 수에 표시한 뒤 칸 수를 쓴다 */
  ORIG['4-1-u5-t1-2'] = ({ prompt, question }) => {
    const widths = [78, 54, 54, 54, 54, 54, 54], table = prompt.querySelector('svg[data-u5table]'); if (!table) return null;
    const lines = String(question.solution).replace(/<\/?div[^>]*>/g, '').split(/<br\s*\/?>/);
    const [x, y] = cellOf(widths, 3);
    const ring = { k: 'poly', pts: [[x - 22, y - 16], [x + 22, y - 16], [x + 22, y + 16], [x - 22, y + 16]], col: R, fill: .12 };
    return {
      given: ['색깔별 학생 수 표', '합계 150명'], ask: '세로 눈금은 적어도 몇 칸?',
      steps: [st(lines[0], '', [write(widths, 3, '40', B, 0)], [], ''), st(lines[1], '', [ring], [], ''), st(lines[2], '', [{ k: 't', c: [x, y + 34], s: '40 ÷ 5 = 8(칸)', col: R, size: 11, on: 0 }], [], '')],
      answerStep: { ops: [], hl: [] }
    };
  };

  /* 학급 문고: 막대그래프 판서에 표 채우기를 더한다(표가 첫째 그림이라 그래프 표시의 순서를 하나 뒤로) */
  ORIG['4-1-u5-t1-7'] = args => {
    const table = args.prompt.querySelector('svg[data-u5table]'), spec = SPECS.fallback('4-1-u5-t1-7')(args);
    if (!spec || !table) return spec;
    table.setAttribute('data-board-target', '');
    const widths = [70, 50, 50, 50, 50, 50, 50];
    spec.steps.forEach(step => (step.ops || []).forEach(op => { op.on = (op.on || 0) + 1; }));
    spec.steps[0].ops.push(write(widths, 1, '12', B, 0), write(widths, 3, '5', B, 0));
    (spec.steps[1] || spec.steps[0]).ops.push(write(widths, 4, '13', R, 0));
    return spec;
  };

  /* 수행평가: 막대 값에 더해, 점수별로 맞힌 문제 수를 막대에 쓴다(두 문제는 빨간색) */
  ORIG['4-1-u5-t2-5'] = args => {
    const spec = SPECS.fallback('4-1-u5-t0')(args); if (!spec) return null;
    const bar = key => args.prompt.querySelector(`rect[data-bar^="${key}:"]`);
    const note = (key, s, col, down) => { const r = bar(key); return r && { k: 't', c: [+r.getAttribute('x') + +r.getAttribute('width') / 2, +r.getAttribute('y') + (down || -23)], s, col, size: 10, on: 0 }; };
    const add = (index, list) => { const step = spec.steps[Math.min(index, spec.steps.length - 1)]; step.ops.push(...list.filter(Boolean)); };
    add(0, [note('1점', '1문제', G), note('2점', '1문제', G), note('4점', '2문제', R), note('5점', '2문제', R), note('6점', '3문제', G)]);
    add(3, [note('3점', '2문제', R, 30), note('3점', '6명', R, 48)]);
    return spec;
  };

  const graphAnswers = {
    '4-1-u5-t1-3': '막대그래프 다시 그리기',
    '4-1-u5-t1-5': '마을별 막대그래프 완성',
    '4-1-u5-t1-8': '계절별 막대그래프 완성'
  };
  Object.entries(graphAnswers).forEach(([id, boardAnswer]) => {
    ORIG[id] = args => {
      const spec = SPECS.fallback(id)(args);
      return spec ? { ...spec, answerInPrompt: true, boardAnswer } : null;
    };
  });
})(window);
