/* 4-1 일품 5단원: 답지의 완성 막대그래프를 원문 빈 그래프에 손으로 옮겨 그린다. */
(function (root) {
  'use strict';
  const K = root.AdvisorMoveKit, kit = root.AdvisorBoardKit;
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  if (!K || !kit) return;
  const { st } = kit;
  const SPECS = root.AdvisorBoardSpecs;
  const graphAnswers = {
    '4-1i-u5-p68-example-1-1': '표와 막대그래프 완성',
    '4-1i-u5-p68-example-1-2': '원문 좌표축에 막대그래프 다시 그리기',
    '4-1i-u5-p68-exploration-1': '원문 좌표축에 막대그래프 그리기',
    '4-1i-u5-p153-practice-13': '원문 빈 좌표축에 막대그래프 그리기',
    '4-1i-u5-p153-practice-15': '원문 좌표축에 그래프 그리기',
    '4-1i-u5-p154-practice-18': '막대그래프를 원문 좌표축에 그리기',
    '4-1i-u5-p154-practice-19': '그래프를 원문 좌표축에 표시하기',
    '4-1i-u5-p155-practice-21': '원문 좌표축에 막대그래프 그리기',
    '4-1i-u5-p156-practice-26': '원문 그래프에 막대 그리기',
    '4-1i-u5-p156-practice-29': '원문 좌표축에 조사 결과 그리기'
  };
  if (SPECS?.fallback) {
    const fallback = SPECS.fallback;
    SPECS.fallback = id => {
      const build = fallback(id);
      if (!graphAnswers[id] || typeof build !== 'function') return build;
      return args => {
        const spec = build(args);
        if (!spec) return null;
        if (id === '4-1i-u5-p153-practice-13') args.prompt.style.overflowX = 'clip';
        const steps = spec.steps.slice();
        if (steps.length) steps[0] = { ...steps[0], t: `${steps[0].t}\n주어진 표와 그래프를 먼저 살펴보기` };
        if (id === '4-1i-u5-p68-example-1-1' || id === '4-1i-u5-p68-example-1-2') {
          const drawingAt = steps.findLastIndex(step => step.ops && step.ops.length);
          if (drawingAt < 0) return null;
          const ops = steps[drawingAt].ops;
          steps[drawingAt] = { ...steps[drawingAt], ops: [] };
          steps.push({ t: '답 그림을 원문 그래프에 그려요.', work: ['원문 그래프에 답 그림 그리기'], ops, hl: [], note: '' });
        }
        return { ...spec, steps, boardAnswer: graphAnswers[id], alignWorkBlocks: true };
      };
    };
  }
  const round = n => Math.round(n * 1000) / 1000;
  const pathSegments = svg => [...svg.querySelectorAll('path')].flatMap(path => {
    const out = [];
    for (const m of String(path.getAttribute('d') || '').matchAll(/M\s*(-?[\d.]+)[ ,]+(-?[\d.]+)\s*L\s*(-?[\d.]+)[ ,]+(-?[\d.]+)/g)) {
      out.push([+m[1], +m[2], +m[3], +m[4]]);
    }
    return out;
  });
  const plainText = html => {
    const t = document.createElement('template');
    t.innerHTML = String(html || '').replace(/<br\s*\/?\s*>/giu, '\n').replace(/<\/(?:li|p|div|h\d)\s*>/giu, '$&\n');
    t.content.querySelectorAll('svg,table,style,script,[hidden]').forEach(node => node.remove());
    return t.content.textContent.replace(/\u00a0/gu, ' ').split(/\n|(?<=[다요])\.\s*/u).map(s => s.replace(/\s+/gu, ' ').trim()).filter(Boolean);
  };

  ORIG['4-1i-u5-p68-exploration-1'] = ({ question, prompt }) => {
    const source = [...prompt.querySelectorAll('svg')].find(svg => svg.getAttribute('viewBox') === '0 0 324 223');
    const template = document.createElement('template'); template.innerHTML = String(question.answerVisual || '');
    const answer = template.content.querySelector('svg[viewBox="0 0 300 225"]');
    if (!source || !answer) return null;

    const horizontals = svg => pathSegments(svg).filter(([x1, y1, x2, y2]) => Math.abs(y1 - y2) < .1 && Math.abs(x2 - x1) > 150);
    const sourceGrid = horizontals(source).filter(([x1]) => x1 > 20);
    const answerGrid = horizontals(answer).filter(([x1]) => x1 > 20);
    const sourceBase = horizontals(source).find(([x1, y1, x2, y2]) => x1 < 10 && Math.abs(y1 - y2) < .1 && x2 > 250);
    const answerBase = horizontals(answer).find(([x1, y1, x2, y2]) => x1 < 10 && Math.abs(y1 - y2) < .1 && x2 > 250);
    if (sourceGrid.length < 10 || answerGrid.length < 10 || !sourceBase || !answerBase) return null;
    const gap = list => {
      const ys = [...new Set(list.map(([, y]) => y))].sort((a, b) => a - b), diffs = ys.slice(1).map((y, i) => y - ys[i]).filter(x => x > 2);
      return diffs.sort((a, b) => diffs.filter(x => x === a).length - diffs.filter(x => x === b).length || a - b)[0] || 0;
    };
    const sourceGap = gap(sourceGrid), answerGap = gap(answerGrid);
    const sx0 = Math.min(...sourceGrid.map(p => p[0])), sx1 = Math.max(...sourceGrid.map(p => p[2]));
    const ax0 = Math.min(...answerGrid.map(p => p[0])), ax1 = Math.max(...answerGrid.map(p => p[2]));
    const sy = sourceGap / answerGap, sx = (sx1 - sx0) / (ax1 - ax0);
    const sourceY = sourceBase[1], answerY = answerBase[1];
    if (![sx, sy, sourceY, answerY].every(Number.isFinite) || sx <= 0 || sy <= 0) return null;

    const bars = [...answer.querySelectorAll('rect')].filter(rect => {
      const fill = rect.getAttribute('fill') || '', stroke = rect.getAttribute('stroke') || '';
      return /^#b4b4b4$/iu.test(fill) && stroke !== 'none' && +rect.getAttribute('width') > 8 && +rect.getAttribute('width') < 60 && +rect.getAttribute('height') > 30;
    });
    const labels = [...answer.querySelectorAll('text')].filter(node => !/^좋아하는 운동별 학생 수$/u.test(node.textContent.trim()));
    if (bars.length !== 4 || labels.length < 8 || Math.abs(sourceGap - 10) > .2 || Math.abs(answerGap - 11) > .2) return null;
    const x = v => sx0 + (v - ax0) * sx;
    const y = v => sourceY - (answerY - v) * sy;
    const on = K.targets(prompt, [source])(source), ops = [];
    const labelOps = labels.map(node => {
      const text = node.textContent.trim(), font = +node.getAttribute('font-size') || 11, size = font / 1.65;
      const rawX = +node.getAttribute('x'), rawY = +node.getAttribute('y'), title = rawY < 25 && node.getAttribute('text-anchor') === 'middle';
      const tx = title ? 162 : rawX < ax0 ? rawX * (324 / 300) : x(rawX), ty = title ? 13 : y(rawY);
      const cx = node.getAttribute('text-anchor') === 'end' ? tx - [...text].length * font * .3 : tx;
      return K.label(on, [round(cx), round(ty - font * .3)], text, 'rust', size);
    });
    const barOps = bars.flatMap(rect => {
      const bx = x(+rect.getAttribute('x')), by = y(+rect.getAttribute('y'));
      const bw = +rect.getAttribute('width') * sx, bh = +rect.getAttribute('height') * sy;
      const d = `M${round(bx)} ${round(by)}L${round(bx + bw)} ${round(by)}L${round(bx + bw)} ${round(by + bh)}L${round(bx)} ${round(by + bh)}Z`;
      return [K.path(on, d, '#b4b4b4', { fill: .9, w: 0 }), K.path(on, d, 'rust', { w: 1.8 })];
    });
    const lines = plainText(question.solution);
    const steps = (lines.length ? lines : ['표에서 운동별 학생 수를 구하고 막대그래프를 완성해요.']).map(line => st(line, '', [], [], ''));
    steps.push(st('답 그림의 눈금과 막대를 원문 빈 그래프에 그려요.', '', [...labelOps, ...barOps], [], ''));
    return {
      ask: '운동별 전체 학생 수를 나타내는 막대그래프', given: ['반별 조사표', '원문 빈 그래프'], steps,
      answerStep: { ops: [], hl: [] }, boardAnswer: graphAnswers['4-1i-u5-p68-exploration-1'], answerInPrompt: true
    };
  };
})(window);
