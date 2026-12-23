/* 실력 4-1 원문 전용: 원문 SVG와 답 SVG의 좌표계를 검증하고, 답에만 추가된 손글씨를 원래 빈칸에 순서대로 그린다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const K = root.AdvisorMoveKit, kit = root.AdvisorBoardKit;
  if (!K || !kit) return;
  const { st, R } = kit;
  const DRAW = {
    '4-1s-u2-t61': { kind: 'clocks', count: 2 },
    '4-1s-u3-t58': { kind: 'fill' },
    '4-1s-u3-t62': { kind: 'fill' },
    '4-1s-u3-practice-83-original': { kind: 'fill' },
    '4-1s-u3-practice-87-original': { kind: 'fill' },
    '4-1s-u3-practice-90-original': { kind: 'fill' },
    '4-1s-u3-practice-91-original': { kind: 'fill' },
    '4-1s-u3-practice-96-original': { kind: 'fill' },
    '4-1s-u3-practice-97-original': { kind: 'fill' },
    '4-1s-u3-practice-98-original': { kind: 'fill' }
  };
  const SELECT = 'path,line,polyline,polygon,rect,circle,ellipse,text';
  const round = n => Math.round(n * 10) / 10;
  const number = (node, key, fallback = 0) => {
    const value = Number(node.getAttribute(key));
    return Number.isFinite(value) ? value : fallback;
  };
  const styleValue = (node, name) => {
    for (let current = node; current && current.tagName?.toLowerCase() !== 'svg'; current = current.parentElement) {
      const value = current.getAttribute(name) || current.style?.getPropertyValue(name);
      if (value) return String(value).trim();
    }
    return '';
  };
  const transformOf = (node, svg) => {
    const parts = [];
    for (let current = node; current && current !== svg; current = current.parentElement) {
      const value = current.getAttribute('transform');
      if (value) parts.unshift(value.trim());
    }
    return parts.join('/');
  };
  const geometry = node => {
    const tag = node.tagName.toLowerCase();
    if (tag === 'path') return node.getAttribute('d') || '';
    if (tag === 'line') return ['x1', 'y1', 'x2', 'y2'].map(key => node.getAttribute(key) || '').join('|');
    if (tag === 'polyline' || tag === 'polygon') return node.getAttribute('points') || '';
    if (tag === 'rect') return ['x', 'y', 'width', 'height', 'rx', 'ry'].map(key => node.getAttribute(key) || '').join('|');
    if (tag === 'circle') return ['cx', 'cy', 'r'].map(key => node.getAttribute(key) || '').join('|');
    if (tag === 'ellipse') return ['cx', 'cy', 'rx', 'ry'].map(key => node.getAttribute(key) || '').join('|');
    return '';
  };
  const signature = (node, svg) => {
    const tag = node.tagName.toLowerCase(), transform = transformOf(node, svg);
    if (tag === 'text') return `text|${node.textContent.trim()}|${node.getAttribute('x')}|${node.getAttribute('y')}|${node.getAttribute('text-anchor') || ''}|${transform}`;
    const styles = ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-dashoffset', 'fill-opacity', 'stroke-opacity', 'stroke-linecap', 'stroke-linejoin']
      .map(name => styleValue(node, name)).join('|');
    return `${tag}|${geometry(node)}|${styles}|${transform}`;
  };
  const isDigits = text => /^\d+$/u.test(String(text || '').trim());
  const isPlaceholder = text => /^[㉠-㉿□?]$/u.test(String(text || '').trim());
  const samePosition = (a, b) => a.getAttribute('x') === b.getAttribute('x')
    && a.getAttribute('y') === b.getAttribute('y')
    && (a.getAttribute('text-anchor') || '') === (b.getAttribute('text-anchor') || '');

  function compareSvg(source, answer) {
    if ((source.getAttribute('viewBox') || '') !== (answer.getAttribute('viewBox') || '')) return null;
    const sourceNodes = [...source.querySelectorAll(SELECT)], remaining = [...answer.querySelectorAll(SELECT)];
    const replacements = [];
    for (const node of sourceNodes) {
      const key = signature(node, source), index = remaining.findIndex(candidate => signature(candidate, answer) === key);
      if (index >= 0) { remaining.splice(index, 1); continue; }
      if (node.tagName.toLowerCase() !== 'text' || !isPlaceholder(node.textContent)) return null;
      const replacement = remaining.find(candidate => candidate.tagName.toLowerCase() === 'text'
        && samePosition(node, candidate) && isDigits(candidate.textContent));
      if (!replacement) return null;
      replacements.push({ source: node, answer: replacement });
    }
    const additions = remaining;
    if (!additions.length || additions.some(node => transformOf(node, answer))) return null;
    return { source, answer, additions, replacements };
  }

  const xyPath = (x, y, w, h) => `M${round(x)} ${round(y)}H${round(x + w)}V${round(y + h)}H${round(x)}Z`;
  function erasePlaceholder(on, svg, oldText) {
    const x = number(oldText, 'x'), y = number(oldText, 'y'), size = parseFloat(styleValue(oldText, 'font-size')) || number(oldText, 'font-size', 20);
    const cell = [...svg.querySelectorAll('rect')].find(rect => {
      const rx = number(rect, 'x'), ry = number(rect, 'y'), rw = number(rect, 'width'), rh = number(rect, 'height');
      return rw > 12 && rh > 12 && x > rx + 2 && x < rx + rw - 2 && y > ry + 2 && y < ry + rh - 2;
    });
    if (cell) {
      const inset = 1.7, rx = number(cell, 'x') + inset, ry = number(cell, 'y') + inset;
      return K.path(on, xyPath(rx, ry, number(cell, 'width') - inset * 2, number(cell, 'height') - inset * 2), 'white', { fill: 1, w: .5 });
    }
    return K.path(on, xyPath(x - size * .48, y - size * .62, size * .96, size * 1.05), 'white', { fill: 1, w: .5 });
  }
  function pointsPath(raw, close) {
    const values = (String(raw || '').match(/-?(?:\d+\.?\d*|\.\d+)/gu) || []).map(Number);
    if (values.length < 4 || values.length % 2) return '';
    return Array.from({ length: values.length / 2 }, (_, i) => `${i ? 'L' : 'M'}${round(values[i * 2])} ${round(values[i * 2 + 1])}`).join('') + (close ? 'Z' : '');
  }
  function drawNode(on, node) {
    const tag = node.tagName.toLowerCase(), width = parseFloat(styleValue(node, 'stroke-width')) || 1.6;
    if (tag === 'text') {
      const text = node.textContent.trim(), x = number(node, 'x', NaN), y = number(node, 'y', NaN);
      const size = parseFloat(styleValue(node, 'font-size')) || number(node, 'font-size', 18);
      if (!text || !Number.isFinite(x) || !Number.isFinite(y)) return null;
      return K.label(on, [x, y], text, R, size);
    }
    if (tag === 'line') return K.line(on, [number(node, 'x1', NaN), number(node, 'y1', NaN)], [number(node, 'x2', NaN), number(node, 'y2', NaN)], R, width);
    if (tag === 'path') return K.path(on, node.getAttribute('d') || '', R, { w: width, fill: 0 });
    if (tag === 'polyline' || tag === 'polygon') {
      const d = pointsPath(node.getAttribute('points'), tag === 'polygon');
      return d ? K.path(on, d, R, { w: width, fill: tag === 'polygon' && styleValue(node, 'fill') !== 'none' ? .35 : 0 }) : null;
    }
    if (tag === 'rect') {
      const x = number(node, 'x'), y = number(node, 'y'), w = number(node, 'width'), h = number(node, 'height');
      return K.path(on, xyPath(x, y, w, h), R, { w: width, fill: styleValue(node, 'fill') !== 'none' ? .2 : 0 });
    }
    if (tag === 'circle') return K.circle(on, [number(node, 'cx', NaN), number(node, 'cy', NaN)], number(node, 'r', NaN), R,
      { fill: styleValue(node, 'fill') !== 'none' ? .35 : 0, w: width });
    if (tag === 'ellipse') {
      const rx = number(node, 'rx', NaN), ry = number(node, 'ry', NaN);
      if (Math.abs(rx - ry) > .1) return null;
      return K.circle(on, [number(node, 'cx', NaN), number(node, 'cy', NaN)], rx, R,
        { fill: styleValue(node, 'fill') !== 'none' ? .35 : 0, w: width });
    }
    return null;
  }
  const parseSolution = question => {
    const template = document.createElement('template'); template.innerHTML = String(question.solution || '');
    let lines = [...template.content.querySelectorAll('li')].map(node => node.textContent.replace(/\s+/gu, ' ').trim());
    if (!lines.length) lines = [...template.content.querySelectorAll('p')].map(node => node.textContent.replace(/\s+/gu, ' ').trim());
    if (!lines.length) {
      const plain = template.content.textContent.replace(/\s+/gu, ' ').trim();
      lines = plain.split(/(?<=[.!?])\s+/u);
    }
    return lines.filter(line => line && !/^[-–—]+$/u.test(line));
  };
  const solutionStep = line => {
    const forms = String(line).match(/[0-9㉠-㉿□()°.,]+(?:\s*[+−×÷=<>-]\s*[0-9㉠-㉿□()°.,]+)+/gu) || [];
    const written = (forms.length ? forms.slice(0, 4).join(' · ') : line).trim();
    return st(forms.length ? line : '조건을 확인해요.', written && !/^[-–—]+$/u.test(written) ? written : line, [], [], '');
  };
  const clockCenters = svg => {
    const found = [...svg.querySelectorAll('circle')].filter(circle => number(circle, 'r') >= 30)
      .map(circle => [number(circle, 'cx'), number(circle, 'cy')]);
    const unique = [];
    found.forEach(p => { if (!unique.some(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < .1)) unique.push(p); });
    return unique.sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  };
  const anchorOf = node => {
    const tag = node.tagName.toLowerCase();
    if (tag === 'line') return [number(node, 'x1'), number(node, 'y1')];
    if (tag === 'text') return [number(node, 'x'), number(node, 'y')];
    if (tag === 'circle' || tag === 'ellipse') return [number(node, 'cx'), number(node, 'cy')];
    const d = tag === 'path' ? node.getAttribute('d') : node.getAttribute('points');
    const values = (String(d || '').match(/-?(?:\d+\.?\d*|\.\d+)/gu) || []).map(Number);
    return values.length >= 2 ? [values[0], values[1]] : [0, 0];
  };
  function build({ question, prompt }, id, config) {
    if (!question.answerVisual) return null;
    const sourceSvgs = [...prompt.querySelectorAll('svg')];
    const template = document.createElement('template'); template.innerHTML = String(question.answerVisual);
    const answerSvgs = [...template.content.querySelectorAll('svg')];
    if (!sourceSvgs.length || sourceSvgs.length !== answerSvgs.length) return null;
    const rows = sourceSvgs.map((source, index) => compareSvg(source, answerSvgs[index]));
    if (rows.some(row => !row)) return null;
    const allAdded = rows.flatMap(row => row.additions);
    if (config.kind === 'fill' && allAdded.some(node => node.tagName.toLowerCase() !== 'text' || !isDigits(node.textContent))) return null;
    const on = K.targets(prompt, sourceSvgs);
    const rowOps = rows.map(row => {
      const target = on(row.source), ops = [];
      row.replacements.forEach(item => ops.push(erasePlaceholder(target, row.source, item.source)));
      row.additions.forEach(node => ops.push(drawNode(target, node)));
      return { source: row.source, nodes: row.additions, ops: ops.filter(Boolean) };
    });
    if (rowOps.some(row => !row.ops.length)) return null;
    const solution = parseSolution(question);
    const steps = solution.map(solutionStep);
    if (id === '4-1s-u3-t58') steps.forEach((step, index) => { step.t = solution[index]; step.work = [solution[index]]; });
    if (!steps.length) return null;
    if (config.kind === 'clocks') {
      const centers = clockCenters(rowOps[0].source);
      if (centers.length !== config.count) return null;
      const groups = centers.map(() => []);
      rowOps.forEach(row => row.nodes.forEach((node, index) => {
        const p = anchorOf(node), nearest = centers.map((c, i) => ({ i, d: Math.hypot(c[0] - p[0], c[1] - p[1]) })).sort((a, b) => a.d - b.d)[0];
        if (nearest) groups[nearest.i].push(row.ops[index]);
      }));
      if (groups.some(group => !group.length)) return null;
      groups.forEach((ops, index) => steps.push(st(`시계 ${index + 1}에 시침과 분침을 차례로 그려요.`, '시침과 분침', ops, [], '')));
    } else {
      const ops = rowOps.flatMap(row => row.ops);
      steps.push(st('나눗셈식의 빈칸에 알맞은 숫자를 차례로 써 넣어요.', '빈칸에 숫자를 차례로 써 넣어요.', ops, [], ''));
    }
    return {
      ask: config.kind === 'clocks' ? '시계 그림에 시침과 분침 그리기' : '세로셈의 빈칸에 답 쓰기',
      given: config.kind === 'clocks' ? ['시각이 적힌 빈 시계'] : ['문제에 주어진 세로셈', '빈 숫자 칸'],
      steps,
      answerStep: { ops: [], hl: [] },
      boardAnswer: '',
      answerInPrompt: true
    };
  }
  Object.entries(DRAW).forEach(([id, config]) => { ORIG[id] = context => build(context, id, config); });

  const rounded = value => Math.round(value * 1000) / 1000;
  const normalizedPoints = points => {
    const x0 = Math.min(...points.map(point => point[0])), y0 = Math.min(...points.map(point => point[1]));
    return points.map(([x, y]) => [rounded(x - x0), rounded(y - y0)]);
  };
  function drawMovedAnswer({ question, prompt }, id) {
    const svg = prompt.querySelector('svg');
    if (!svg || !question.answerVisual) return null;
    const grids = K.lineGrids(svg).sort((a, b) => a.x0 - b.x0);
    const given = grids.find(grid => grid.polys.length === 1), blank = grids.find(grid => !grid.polys.length);
    if (!given || !blank || given.cols !== blank.cols || given.rows !== blank.rows) return null;
    const moves = K.parseMoves(K.textOf(prompt));
    let code, description;
    if (id === '4-1s-u4-t3') {
      if (moves.length !== 1 || moves[0].kind !== 'turn' || moves[0].cw || moves[0].deg !== 270) return null;
      code = K.inverse(K.codeOf(moves[0]));
      description = '움직인 도형을 시계 반대 방향으로 90° 돌려요.';
    } else if (id === '4-1s-u4-t12') {
      if (moves.length !== 4) return null;
      code = K.compose(moves.slice().reverse().map(move => K.inverse(K.codeOf(move))));
      description = '마지막 움직임부터 거꾸로 적용해 처음 도형을 찾아요.';
    } else if (id === '4-1s-u4-t17') {
      if (moves.length !== 2 || moves[0].kind !== 'turn' || moves[1].kind !== 'flip') return null;
      code = K.compose(moves.map(K.codeOf));
      description = '돌리기와 뒤집기를 간단히 해 빈 모눈에 그려요.';
    } else return null;
    if (!code) return null;
    const expected = K.shapeOf(code, given.polys[0], given.cols, given.rows);
    const answers = K.answerGrids(question).filter(grid => grid.polys.length === 1);
    if (answers.length !== 1 || answers[0].cols !== given.cols || answers[0].rows !== given.rows
      || K.polyKey(normalizedPoints(expected)) !== K.polyKey(normalizedPoints(answers[0].polys[0]))) return null;

    const on = K.targets(prompt, [svg]); blank.on = on(svg);
    const name = id === '4-1s-u4-t3' || id === '4-1s-u4-t12' ? '처음 도형' : '움직인 도형';
    const equation = id === '4-1s-u4-t3' ? '처음 도형 = 움직인 도형을 시계 반대 방향으로 90° 돌리기'
      : id === '4-1s-u4-t17' ? '180°씩 2번 = 360° · 아래로 5번 = 아래로 1번' : '움직임을 마지막부터 거꾸로 적용하기';
    const ops = [K.poly(blank, expected, R, { fill: 0, w: 2.5 })];
    return {
      ask: name, given: ['주어진 도형과 움직임 규칙', '원문 빈 모눈'],
      steps: [
        st(description, equation, [], [], id === '4-1s-u4-t17' ? '한 바퀴는 처음 모양, 같은 뒤집기를 짝수 번 하면 처음 모양' : ''),
        st(`빈 모눈에 ${name}을 꼭짓점부터 그려요.`, `${name}을 빈 모눈에 직접 그리기`, ops, [], '')
      ],
      answerStep: { ops: [], hl: [] }, answerInPrompt: true,
      boardAnswer: `${name}을 빈 모눈에 직접 그리기`
    };
  }

  function dashedGridPanels(svg) {
    const vertical = [], horizontal = [];
    [...svg.querySelectorAll('line')].forEach(line => {
      const style = `${line.getAttribute('style') || ''};${line.getAttribute('stroke-dasharray') || ''}`;
      if (!/stroke-dasharray\s*:\s*3\s+2|^\s*3\s+2\s*$/u.test(style)) return;
      const x1 = +line.getAttribute('x1'), y1 = +line.getAttribute('y1'), x2 = +line.getAttribute('x2'), y2 = +line.getAttribute('y2');
      if (Math.abs(x1 - x2) < .1 && Math.abs(y1 - y2) > 30) vertical.push({ x: x1, y0: Math.min(y1, y2), y1: Math.max(y1, y2) });
      else if (Math.abs(y1 - y2) < .1 && Math.abs(x1 - x2) > 30) horizontal.push({ x0: Math.min(x1, x2), x1: Math.max(x1, x2), y: y1 });
    });
    const xs = [...new Set(vertical.map(line => rounded(line.x)))].sort((a, b) => a - b);
    const ys = [...new Set(vertical.map(line => rounded(line.y0)))].sort((a, b) => a - b);
    const hasV = (x, y) => vertical.some(line => Math.abs(line.x - x) < .1 && Math.abs(line.y0 - y) < .1 && Math.abs(line.y1 - y - 80) < .1);
    const hasH = (x, y) => horizontal.some(line => Math.abs(line.x0 - x) < .1 && Math.abs(line.x1 - x - 80) < .1 && Math.abs(line.y - y) < .1);
    const grids = [];
    ys.forEach(y0 => xs.forEach(x0 => {
      if (![0, 1, 2, 3, 4].every(i => hasV(x0 + i * 20, y0) && hasH(x0, y0 + i * 20))) return;
      const grid = { svg, x0, y0, cw: 20, ch: 20, cols: 4, rows: 4, polys: [] };
      grid.polys = [...svg.querySelectorAll('polygon')].filter(polygon => /stroke\s*:\s*#222/u.test(polygon.getAttribute('style') || '')
        && /fill\s*:\s*none/u.test(polygon.getAttribute('style') || '')).map(polygon => {
        const values = (polygon.getAttribute('points') || '').trim().split(/[\s,]+/).map(Number);
        return values.length >= 6 && values.length % 2 === 0
          ? Array.from({ length: values.length / 2 }, (_, i) => [values[i * 2], values[i * 2 + 1]]) : [];
      }).filter(points => points.length >= 3 && points.every(([x, y]) => x >= x0 - .1 && x <= x0 + 80 + .1 && y >= y0 - .1 && y <= y0 + 80 + .1));
      grids.push(grid);
    }));
    return grids.sort((a, b) => a.y0 - b.y0 || a.x0 - b.x0);
  }

  function drawRepeatedBlank({ question, prompt }, id) {
    const svg = prompt.querySelector('svg[viewBox="0 0 356 192"]');
    if (!svg || !question.answerVisual) return null;
    const grids = dashedGridPanels(svg), blanks = grids.filter(grid => !grid.polys.length);


    const filled = grids.filter(grid => grid.polys.length === 1).sort((a, b) => a.y0 - b.y0 || a.x0 - b.x0);
    const answers = K.answerGrids(question).filter(grid => grid.polys.length === 1);

    if (grids.length !== 6 || blanks.length !== 1 || filled.length !== 5 || answers.length !== 1
      || grids.some(grid => grid.cols !== 4 || grid.rows !== 4) || answers[0].cols !== 4 || answers[0].rows !== 4) return null;
    const key = points => K.polyKey(normalizedPoints(points));
    const answer = answers[0].polys[0], a = filled.map(grid => grid.polys[0]);
    const secondInCells = a[1].map(([x, y]) => [rounded((x - filled[1].x0) / filled[1].cw), rounded((y - filled[1].y0) / filled[1].ch)]);
    if (key(answer) !== key(secondInCells)) return null;
    if (id === '4-1s-u4-t7' && key(a[0]) !== key(a[4])) return null;
    if (id === '4-1s-u4-t20' && (key(a[0]) !== key(a[2]) || key(a[0]) !== key(a[4]) || key(a[1]) !== key(a[3]))) return null;
    const blank = blanks[0], on = K.targets(prompt, [svg]); blank.on = on(svg);
    const points = answer.map(([x, y]) => [blank.x0 + x * blank.cw, blank.y0 + y * blank.ch]);
    const boardAnswer = '마지막 빈 모눈에 반복되는 모양 그리기';
    return {
      ask: '마지막 빈 모눈에 들어갈 도형', given: ['앞에 그려진 모양의 반복 규칙', '마지막 빈 모눈'],
      steps: [
        st('앞에 그려진 모양이 되풀이되는 순서를 살펴봐요.', id === '4-1s-u4-t7' ? '첫째 모양 = 다섯째 모양' : '첫째·셋째·다섯째 모양이 같아요', [], [], '같은 모양이 일정한 순서로 반복돼요'),
        st('마지막 빈 모눈에 반복되는 모양을 손으로 그려 넣어요.', '마지막 빈 모눈에 반복되는 모양을 직접 그리기', [K.poly(blank, points, R, { fill: 0, w: 2.5 })], [], '')
      ],
      answerStep: { ops: [], hl: [] }, answerInPrompt: true, boardAnswer
    };
  }

  ['4-1s-u4-t3', '4-1s-u4-t12', '4-1s-u4-t17'].forEach(id => { ORIG[id] = context => drawMovedAnswer(context, id); });
  ['4-1s-u4-t7', '4-1s-u4-t20'].forEach(id => { ORIG[id] = context => drawRepeatedBlank(context, id); });
  const ANSWER_LINES = {
    '4-1s-u4-t5': '처음 도형과 바르게 움직인 도형을 각각 그리기',
    '4-1i-u4-p142-practice-36': '빈 모눈에 바르게 움직인 도형 그리기',
    '4-1s-u4-t6': '처음 도형을 시계 방향 90° 돌려 빈 모눈에 그리기',
    '4-1s-u4-t8': '바르게 움직인 도형을 빈 모눈에 그리기',
    '4-1s-u4-t13': '처음 도형을 위아래로 뒤집은 모양 그리기',
    '4-1s-u4-t14': '마지막 칸에 올 글자 모양 직접 그리기',
    '4-1s-u4-t19': '처음 모양을 왼쪽 빈 모눈에 그리기',
    '4-1s-u4-t21': '바르게 움직인 도형을 오른쪽 빈 모눈에 그리기'
  };
  Object.entries(ANSWER_LINES).forEach(([id, boardAnswer]) => {
    const original = ORIG[id];
    if (typeof original !== 'function') return;
    ORIG[id] = context => {
      const spec = original(context);
      return spec ? { ...spec, answerInPrompt: true, boardAnswer } : null;
    };
  });

  /* 원문 확인학습의 답 그림은 정답 SVG의 좌표를 원문 빈 칸에 맞춰 옮긴다. */
  const drawRound = value => Math.round(value * 10) / 10;
  const movePath = (raw, map) => {
    const tokens = String(raw || '').match(/[MmLlHhVvZz]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/giu) || [];
    let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0, out = '';
    const n = () => Number(tokens[i++]);
    const pt = (a, b, close = false) => { const p = map([a, b]); return `${drawRound(p[0])} ${drawRound(p[1])}${close ? 'Z' : ''}`; };
    while (i < tokens.length) {
      if (/^[A-Za-z]$/u.test(tokens[i])) cmd = tokens[i++];
      const upper = cmd.toUpperCase(), rel = cmd !== upper;
      if (upper === 'Z') { out += 'Z'; x = sx; y = sy; cmd = ''; continue; }
      if (upper === 'M' || upper === 'L') {
        const first = upper === 'M';
        while (i < tokens.length && !/^[A-Za-z]$/u.test(tokens[i])) {
          const a = n(), b = n(); x = rel ? x + a : a; y = rel ? y + b : b;
          if (first) { sx = x; sy = y; }
          out += `${first ? 'M' : 'L'}${pt(x, y)}`; cmd = rel ? 'l' : 'L';
        }
      } else if (upper === 'H') {
        while (i < tokens.length && !/^[A-Za-z]$/u.test(tokens[i])) { const a = n(); x = rel ? x + a : a; out += `L${pt(x, y)}`; }
      } else if (upper === 'V') {
        while (i < tokens.length && !/^[A-Za-z]$/u.test(tokens[i])) { const b = n(); y = rel ? y + b : b; out += `L${pt(x, y)}`; }
      } else return '';
    }
    return out;
  };
  const mappedPointsPath = (points, map) => points.map((p, i) => {
    const q = map(p); return `${i ? 'L' : 'M'}${drawRound(q[0])} ${drawRound(q[1])}`;
  }).join('') + 'Z';
  const handLine = (on, d, width = 2.4, color = '#222') => K.path(on, d, color, { fill: 0, w: width });
  const grayFill = (on, d, color = '#b8b8b8', opacity = .88) => K.path(on, d, color, { fill: opacity, w: 0 });
  const solutionBoard = (question, ops, ask, boardAnswer, lastSay) => {
    const lines = parseSolution(question).flatMap(line => line.split(/(?<=[다요][.!?])\s+/u)).map(x => x.trim()).filter(Boolean);
    const previous = lines.slice(0, -1).map(line => st(line, /\d/u.test(line) ? line.match(/[\d㉠-㉿□°]+(?:\s*[+−×÷=<>-]\s*[\d㉠-㉿□°]+)+/u)?.[0] || '그림의 규칙 확인' : '그림의 규칙 확인', [], [], ''));
    previous.push(st(lastSay, boardAnswer, ops, [], ''));
    return { ask, given: ['문제의 원문 그림', '원문 빈 곳'], steps: previous, answerStep: { ops: [], hl: [] }, answerInPrompt: true, boardAnswer };
  };
  const targetSvg = prompt => prompt.querySelector('svg');
  const answerArt = question => {
    const template = document.createElement('template'); template.innerHTML = String(question?.answerVisual || '');
    return template.content.querySelector('svg');
  };
  const num = (node, key) => number(node, key);
  const style = node => {
    const out = {};
    String(node?.getAttribute('style') || '').split(';').forEach(part => {
      const at = part.indexOf(':'); if (at > 0) out[part.slice(0, at).trim()] = part.slice(at + 1).trim();
    });
    ['fill', 'stroke', 'stroke-width', 'stroke-dasharray'].forEach(key => { if (!out[key] && node?.hasAttribute(key)) out[key] = node.getAttribute(key); });
    return out;
  };
  const copyAnswerPolygons = (art, on, dx, dy, colorMap = fill => fill || '#b8b8b8') => {
    const ops = [];
    for (const node of art.querySelectorAll('polygon')) {
      const points = K.pointsOf(node); if (points.length < 3) continue;
      const d = mappedPointsPath(points, ([x, y]) => [x + dx, y + dy]);
      const fill = style(node).fill || node.getAttribute('fill') || '#b8b8b8';
      ops.push(grayFill(on, d, colorMap(fill), .9), handLine(on, d, parseFloat(style(node)['stroke-width'] || node.getAttribute('stroke-width') || '1.2')));
    }
    return ops;
  };
  const copyAnswerCells = (art, on, dx, dy) => {
    const outline = [...art.querySelectorAll('path')].find(path => (style(path).stroke || path.getAttribute('stroke')) === '#222');
    if (!outline) return [];
    const d = movePath(outline.getAttribute('d'), ([x, y]) => [x + dx, y + dy]);
    return [handLine(on, d, parseFloat(style(outline)['stroke-width'] || outline.getAttribute('stroke-width') || '2.6'), R)].filter(Boolean);
  };

  ORIG['4-1s-u4-practice-39-original'] = ({ question, prompt }) => {
    const svg = targetSvg(prompt), art = answerArt(question), source = svg?.querySelector('polygon'), answer = art?.querySelector('polygon');
    if (!svg || !art || !source || !answer || svg.getAttribute('viewBox') !== '0 0 376 162' || art.getAttribute('viewBox') !== '0 0 162 162') return null;
    const moves = K.parseMoves(K.textOf(prompt)); if (moves.length !== 2 || moves[0].kind !== 'flip' || moves[1].kind !== 'turn') return null;
    const norm = points => points.map(([x, y]) => [drawRound((x - 6) / 30), drawRound((y - 6) / 30)]);
    const given = norm(K.pointsOf(source)), expected = K.shapeOf(K.compose(moves.map(K.codeOf)), given, 5, 5), stored = norm(K.pointsOf(answer));
    if (K.polyKey(expected) !== K.polyKey(stored)) return null;
    const on = K.targets(prompt, [svg])(svg), mapped = mappedPointsPath(K.pointsOf(answer), ([x, y]) => [x + 214, y]);
    const ops = [handLine(on, mapped, 2.6, R)];
    return solutionBoard(question, ops, '움직인 도형', '도형 그리기', '이 도형을 오른쪽 빈 모눈에 직접 그려요.');
  };

  const drawMoveBlank = (id, prompt, question) => {
    const svg = targetSvg(prompt), art = answerArt(question); if (!svg || !art) return null;
    const expected = id === '4-1s-u4-practice-4-original'
      ? { source: '0 0 358 182', answer: '0 0 162 182', dx: 196, say: '도형 그리기', ask: '바르게 돌린 도형', text: '왼쪽 모양을 180° 돌린 도형을 오른쪽 빈 모눈에 그려요.' }
      : { source: '0 0 358 162', answer: '0 0 162 162', dx: 196, say: '움직인 도형', ask: '움직인 도형', text: '오른쪽 빈 모눈에 움직인 도형을 직접 그려요.' };
    if (svg.getAttribute('viewBox') !== expected.source || art.getAttribute('viewBox') !== expected.answer) return null;
    const on = K.targets(prompt, [svg])(svg), ops = copyAnswerCells(art, on, expected.dx, 0);
    if (ops.length < 1) return null;
    return solutionBoard(question, ops, expected.ask, expected.say, expected.text);
  };
  ORIG['4-1s-u4-practice-4-original'] = context => drawMoveBlank('4-1s-u4-practice-4-original', context.prompt, context.question);
  ORIG['4-1s-u4-practice-7-original'] = context => drawMoveBlank('4-1s-u4-practice-7-original', context.prompt, context.question);

  function gridSegments(raw) {
    const tokens = String(raw || '').match(/[MmLlHhVvZz]|-?(?:\d+\.?\d*|\.\d+)/gu) || [];
    const out = []; let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0;
    const n = () => Number(tokens[i++]);
    const add = (a, b) => out.push([a.map(drawRound), b.map(drawRound)]);
    while (i < tokens.length) {
      if (/^[A-Za-z]$/u.test(tokens[i])) cmd = tokens[i++];
      const upper = cmd.toUpperCase(), relative = cmd !== upper;
      if (upper === 'Z') { add([x, y], [sx, sy]); x = sx; y = sy; cmd = ''; }
      else if (upper === 'M' || upper === 'L') {
        const isMove = upper === 'M';
        while (i < tokens.length && !/^[A-Za-z]$/u.test(tokens[i])) {
          const a = n(), b = n(), nx = relative ? x + a : a, ny = relative ? y + b : b;
          if (isMove) { sx = nx; sy = ny; } else add([x, y], [nx, ny]);
          x = nx; y = ny; cmd = relative ? (isMove ? 'l' : 'l') : 'L';
        }
      } else if (upper === 'H') {
        while (i < tokens.length && !/^[A-Za-z]$/u.test(tokens[i])) { const a = n(), nx = relative ? x + a : a; add([x, y], [nx, y]); x = nx; }
      } else if (upper === 'V') {
        while (i < tokens.length && !/^[A-Za-z]$/u.test(tokens[i])) { const b = n(), ny = relative ? y + b : b; add([x, y], [x, ny]); y = ny; }
      } else return [];
    }
    return out;
  }
  const edgeKey = (a, b) => [a, b].map(p => p.map(drawRound).join(',')).sort().join('|');
  const addCellEdges = (edges, x, y, size) => {
    const p = [[x,y],[x+size,y],[x+size,y+size],[x,y+size]];
    p.forEach((a, i) => { const b = p[(i + 1) % p.length], key = edgeKey(a,b); if (edges.has(key)) edges.delete(key); else edges.add(key); });
  };
  function drawPractice38({ question, prompt }) {
    const svg = targetSvg(prompt), art = answerArt(question);
    if (!svg || !art || svg.getAttribute('viewBox') !== '0 0 358 182' || art.getAttribute('viewBox') !== '0 0 162 182') return null;
    const moves = K.parseMoves(K.textOf(prompt));
    if (moves.length !== 4 || moves[0].kind !== 'flip' || moves[1].kind !== 'turn'
      || moves[2].kind !== 'flip' || moves[3].kind !== 'turn'
      || K.codeOf(moves[0]) !== 'fh' || K.codeOf(moves[1]) !== 'r270'
      || K.codeOf(moves[2]) !== 'fh' || K.codeOf(moves[3]) !== 'r90') return null;
    const correct = K.compose(moves.slice(0, 2).map(K.codeOf)), wrong = K.compose(moves.slice(2).map(K.codeOf));
    if (K.compose([K.inverse(wrong), correct]) !== 'r180') return null;

    const gridPaths = [...svg.querySelectorAll('path')].filter(path => style(path).stroke === '#8f8f8f' && style(path)['stroke-dasharray']);
    const gridLines = gridPaths.flatMap(path => gridSegments(path.getAttribute('d')));
    const xs = [...new Set(gridLines.filter(([a,b]) => Math.abs(a[0]-b[0]) < .1 && Math.abs(a[1]-b[1]) > 100).map(([a]) => a[0]))].sort((a,b) => a-b);
    const ys = [...new Set(gridLines.filter(([a,b]) => Math.abs(a[1]-b[1]) < .1 && Math.abs(a[0]-b[0]) > 100).map(([a]) => a[1]))].sort((a,b) => a-b);
    const hasGrid = x0 => [0,1,2,3,4,5].every(i => xs.some(x => Math.abs(x-(x0+30*i)) < .1))
      && [0,1,2,3,4,5].every(i => gridLines.some(([a,b]) => Math.abs(a[1]-(6+30*i)) < .1 && Math.abs(b[1]-a[1]) < .1 && Math.abs(Math.min(a[0],b[0])-x0) < .1 && Math.abs(Math.max(a[0],b[0])-(x0+150)) < .1));
    const origins = xs.filter(x => hasGrid(x));
    if (origins.length !== 2 || origins[0] !== 6 || origins[1] !== 202 || ys.length !== 6) return null;

    const cellsInAnswer = [...art.querySelectorAll('rect')].filter(rect => {
      const fill = style(rect).fill || rect.getAttribute('fill') || '';
      return fill.toLowerCase() === '#d0d0d0' && Math.abs(number(rect,'width')-30) < .1 && Math.abs(number(rect,'height')-30) < .1;
    });
    const answerOutline = [...art.querySelectorAll('path')].find(path => style(path).stroke === '#222'
      && Math.abs(parseFloat(style(path)['stroke-width'])-2.6) < .1);
    if (!cellsInAnswer.length || !answerOutline) return null;
    const answerBoundary = new Set();
    cellsInAnswer.forEach(cell => addCellEdges(answerBoundary, number(cell,'x'), number(cell,'y'), 30));
    const sourceBoundary = new Set();
    [...svg.querySelectorAll('path')].filter(path => style(path).stroke === '#222').forEach(path => {
      gridSegments(path.getAttribute('d')).forEach(([a,b]) => {
        if ([a,b].every(([x,y]) => x >= 5.9 && x <= 156.1 && y >= 5.9 && y <= 156.1)) sourceBoundary.add(edgeKey(a,b));
      });
    });
    const rotatedBoundary = new Set([...answerBoundary].map(key => {
      const [a,b] = key.split('|').map(p => p.split(',').map(Number));
      return edgeKey([162-a[0],162-a[1]],[162-b[0],162-b[1]]);
    }));
    if (!sourceBoundary.size || sourceBoundary.size !== rotatedBoundary.size
      || [...sourceBoundary].some(edge => !rotatedBoundary.has(edge))) return null;

    const on = K.targets(prompt, [svg])(svg), offsetX = origins[1] - 6;
    const pathData = movePath(answerOutline.getAttribute('d'), ([x,y]) => [x+offsetX,y]);
    if (!pathData) return null;
    const ops = [handLine(on, pathData, parseFloat(style(answerOutline)['stroke-width']) || 2.6, R)];
    const steps = [
      st('왼쪽 도형은 잘못 움직인 결과예요. 어떤 순서로 만든 도형인지 확인해요.', '잘못한 방법: 오른쪽 뒤집기 → 시계 방향 90°', [], [], ''),
      st('마지막에 한 회전을 먼저 거꾸로 돌려요.', '시계 방향 90° 되돌리기 = 시계 반대 방향 90°', [], [], ''),
      st('그 뒤 오른쪽 뒤집기를 되돌리면 처음 도형이에요.', '왼쪽 도형 → 시계 반대 90° → 오른쪽 뒤집기 → 처음 도형', [], [], ''),
      st('바른 회전과 잘못된 회전은 서로 반대 방향이라 두 결과는 반 바퀴 차이예요.', '바른 결과 = 왼쪽 도형을 180° 돌린 모양', [], [], ''),
      st('답지의 테두리 모양을 오른쪽 원래 빈 모눈에 직접 그려요.', '오른쪽 빈 모눈에 도형 그리기', ops, [], '')
    ];
    const work = [
      '잘못한 방법: 오른쪽 뒤집기 → 시계 방향 90°',
      '시계 방향 90° 되돌리기 = 시계 반대 방향 90°',
      '왼쪽 도형 → 시계 반대 90° → 오른쪽 뒤집기 → 처음 도형',
      '바른 결과 = 왼쪽 도형을 180° 돌린 모양',
      '오른쪽 빈 모눈에 도형을 직접 그리기'
    ];
    steps.forEach((step, index) => { step.work = [work[index]]; });
    return {
      ask: '바르게 움직였을 때의 도형', given: ['잘못 움직인 도형', '처음 도형의 이동 순서', '오른쪽 빈 모눈'],
      steps, answerStep: { ops: [], hl: [] }, answerInPrompt: true, keepDrawingVisible: true,
      boardAnswer: '오른쪽 빈 모눈에 도형 그리기'
    };
  }
  ORIG['4-1s-u4-practice-38-original'] = drawPractice38;

  ['4-1s-u2-t45', '4-1s-u2-t57'].forEach(id => {
    const base = root.AdvisorBoardSpecs?.[id];
    if (typeof base !== 'function') return;
    ORIG[id] = ({ question, prompt }) => {
      const spec = base({ question, prompt });
      if (!spec || !spec.steps?.some(step => step.ops?.length)) return null;
      return { ...spec, answerInPrompt: true, keepDrawingVisible: true,
        boardAnswer: id === '4-1s-u2-t45' ? '원문 삼각자 그림에 각을 직접 작도' : '시계 바늘·각 그리기' };
    };
  });

  const repeatPattern = (id, prompt, question) => {
    const svg = targetSvg(prompt), art = answerArt(question); if (!svg || !art) return null;
    const map = id === '4-1s-u4-practice-41-original'
      ? { source: '0 0 310 116', answer: '0 0 220 112', x: 96, y: 8, w: 200, h: 100, dx: 90, dy: 2 }
      : { source: '0 0 270 100', answer: '0 0 180 96', x: 96, y: 8, w: 160, h: 80, dx: 88, dy: 0 };
    if (svg.getAttribute('viewBox') !== map.source || art.getAttribute('viewBox') !== map.answer) return null;
    const frame = [...svg.querySelectorAll('rect')].find(r => Math.abs(num(r, 'x') - map.x) < .1 && Math.abs(num(r, 'y') - map.y) < .1 && Math.abs(num(r, 'width') - map.w) < .1 && Math.abs(num(r, 'height') - map.h) < .1);
    const sourceFrame = [...art.querySelectorAll('rect')].find(r => Math.abs(num(r, 'width') - map.w) < .1 && Math.abs(num(r, 'height') - map.h) < .1 && (style(r).fill || r.getAttribute('fill')) === 'none');
    if (!frame || !sourceFrame) return null;
    const on = K.targets(prompt, [svg])(svg), ops = copyAnswerPolygons(art, on, map.dx, map.dy, fill => fill === '#8a8a8a' ? '#8a8a8a' : '#b8b8b8');
    if (ops.length < 8) return null;
    const boardAnswer = '무늬 채우기';
    return solutionBoard(question, ops, '완성할 무늬', boardAnswer, '답지 모양을 원문 오른쪽 빈 무늬에 차례로 그려요.');
  };
  ['4-1s-u4-practice-41-original', '4-1s-u4-practice-48-original', '4-1s-u4-practice-50-original'].forEach(id => {
    ORIG[id] = context => repeatPattern(id, context.prompt, context.question);
  });

  const stampAnswer = (id, prompt, question) => {
    const svg = targetSvg(prompt), art = answerArt(question), text = art?.querySelector('text');
    if (!svg || !art || !text) return null;
    const group = text.closest('g'), transform = group?.getAttribute('transform') || text.getAttribute('transform') || '';
    if (!/scale\(\s*-1\s+1\s*\)/u.test(transform)) return null;
    let center, radius = 0;
    if (id === '4-1s-u4-practice-57-original') {
      const target = [...svg.querySelectorAll('rect')].find(r => num(r, 'x') < 20 && num(r, 'width') > 100); if (!target) return null;
      center = [num(target, 'x') + num(target, 'width') / 2, num(target, 'y') + num(target, 'height') / 2];
    } else {
      const circles = [...svg.querySelectorAll('circle')], target = circles.find(c => num(c, 'cx') < 100); if (!target) return null;
      center = [num(target, 'cx'), num(target, 'cy')]; radius = num(target, 'r');
      const answerCircle = art.querySelector('circle'); if (!answerCircle || Math.abs(num(answerCircle, 'r') - radius) > .1) return null;
    }
    const on = K.targets(prompt, [svg])(svg), size = parseFloat(style(text)['font-size'] || text.getAttribute('font-size') || '30');
    const op = K.label(on, [0, 0], text.textContent.trim(), R, size); op.transform = `translate(${drawRound(center[0])} ${drawRound(center[1])}) scale(-1 1)`;
    const label = '도장 글자';
    const ask = id === '4-1s-u4-practice-57-original' ? '도장에 새길 글자' : '도장에 새길 글자 모양';
    return solutionBoard(question, [op], ask, label, '빈 도장칸에 거울에 비친 글자 모양을 직접 그려요.');
  };
  ['4-1s-u4-practice-57-original', '4-1s-u4-practice-58-original', '4-1s-u4-practice-60-original'].forEach(id => {
    ORIG[id] = context => stampAnswer(id, context.prompt, context.question);
  });

  const mirrorGrid = (id, prompt, question) => {
    const svg = targetSvg(prompt), art = answerArt(question); if (!svg || !art) return null;
    const target = id === '4-1s-u4-practice-67-original'
      ? [...svg.querySelectorAll('rect')].find(r => num(r, 'x') === 270 && num(r, 'y') === 132 && num(r, 'width') === 44)
      : [...svg.querySelectorAll('rect')].find(r => num(r, 'x') === 256 && num(r, 'y') === 66 && num(r, 'width') === 44);
    const source = art.querySelector('rect'); if (!target || !source || num(source, 'width') !== 44) return null;
    const dx = num(target, 'x') - num(source, 'x'), dy = num(target, 'y') - num(source, 'y'), on = K.targets(prompt, [svg])(svg), ops = [];
    if (id === '4-1s-u4-practice-67-original') {
      const paths = [...art.querySelectorAll('path')]; if (paths.length !== 5) return null;
      paths.slice(1).forEach(path => ops.push(handLine(on, movePath(path.getAttribute('d'), ([x, y]) => [x + dx, y + dy]), parseFloat(style(path)['stroke-width'] || '2.2'), R)));
    } else {
      const groups = [...art.querySelectorAll('g')].filter(group => group.querySelector('text'));
      if (groups.length !== 4) return null;
      groups.forEach(group => {
        const text = group.querySelector('text'), match = (group.getAttribute('transform') || '').match(/translate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)\s*\)/);
        if (!match) return;
        const size = parseFloat(style(text)['font-size'] || text.getAttribute('font-size') || '13.6');
        ops.push(K.label(on, [dx + +match[1], dy + +match[2] + +text.getAttribute('y') - size * .3], text.textContent.trim(), R, size));
      });
      if (ops.length !== 4) return null;
    }
    const boardAnswer = '거울 모양';
    return solutionBoard(question, ops, '거울에 비추기 전 모양', boardAnswer, '원문 빈칸에 거울에 비추기 전 모양을 그려요.');
  };
  ['4-1s-u4-practice-67-original', '4-1s-u4-practice-68-original'].forEach(id => {
    ORIG[id] = context => mirrorGrid(id, context.prompt, context.question);
  });

  ORIG['4-1s-u4-practice-78-original'] = ({ prompt, question }) => {
    const svg = targetSvg(prompt), art = answerArt(question), group = art?.querySelector('g[transform]'), sourcePath = art?.querySelector('path');
    const target = svg && [...svg.querySelectorAll('rect')].find(r => num(r, 'x') === 384 && num(r, 'y') === 38 && num(r, 'width') === 56 && num(r, 'height') === 64);
    if (!svg || !art || !group || !sourcePath || !target || !/rotate\(90\)/u.test(group.getAttribute('transform') || '')) return null;
    const cx = num(target, 'x') + num(target, 'width') / 2, cy = num(target, 'y') + num(target, 'height') / 2;
    const on = K.targets(prompt, [svg])(svg), d = movePath(sourcePath.getAttribute('d'), ([x, y]) => [cx + y, cy + x]);
    const ops = [handLine(on, d, parseFloat(style(sourcePath)['stroke-width'] || '3.4'), R)];
    return solutionBoard(question, ops, '움직인 수 카드 모양', '카드 모양', '빈 수 카드에 돌리고 뒤집은 모양을 직접 그려요.');
  };

  const cellKey = cells => cells.map(([x, y]) => `${x},${y}`).sort().join('|');
  const dashedGridPanels5 = svg => {
    const dashed = [...svg.querySelectorAll('line')].filter(line => /stroke-dasharray\s*:\s*3\s+2/u.test(line.getAttribute('style') || '')
      || /^(?:3\s+2|3,2)$/u.test(line.getAttribute('stroke-dasharray') || ''));
    const vertical = dashed.map(line => ({ x: num(line, 'x1'), y0: Math.min(num(line, 'y1'), num(line, 'y2')), y1: Math.max(num(line, 'y1'), num(line, 'y2')) }))
      .filter(line => Math.abs(num(dashed.find(node => Math.abs(num(node, 'x1') - line.x) < .1), 'x2') - line.x) < .1 && line.y1 > line.y0 + 20);
    const horizontal = dashed.map(line => ({ x0: Math.min(num(line, 'x1'), num(line, 'x2')), x1: Math.max(num(line, 'x1'), num(line, 'x2')), y: num(line, 'y1'), y2: num(line, 'y2') }))
      .filter(line => Math.abs(line.y - line.y2) < .1 && line.x1 > line.x0 + 20);
    const xs = [...new Set(vertical.map(line => drawRound(line.x)))].sort((a, b) => a - b);
    const ys = [...new Set(vertical.map(line => drawRound(line.y0)))].sort((a, b) => a - b);
    const step = xs.length > 1 ? drawRound(xs[1] - xs[0]) : 0, y0 = ys[0];
    if (!step || ys.length !== 1) return [];
    const hasV = (x, end) => vertical.some(line => Math.abs(line.x - x) < .1 && Math.abs(line.y0 - y0) < .1 && Math.abs(line.y1 - end) < .1);
    const hasH = (x, y, end) => horizontal.some(line => Math.abs(line.x0 - x) < .1 && Math.abs(line.x1 - end) < .1 && Math.abs(line.y - y) < .1);
    return xs.filter(x0 => [0, 1, 2, 3, 4, 5].every(i => xs.some(x => Math.abs(x - (x0 + i * step)) < .1)))
      .map(x0 => ({ x0, y0, cw: step, ch: step, cols: 5, rows: 5 }))
      .filter(grid => [0, 1, 2, 3, 4, 5].every(i => hasV(grid.x0 + i * step, y0 + 5 * step) && hasH(grid.x0, y0 + i * step, grid.x0 + 5 * step)));
  };
  const drawOverlapExample = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 408 122"]'), art = answerArt(question);
    if (!svg || !art || art.getAttribute('viewBox') !== '0 0 386 140') return null;
    const panels = dashedGridPanels5(svg).sort((a, b) => a.x0 - b.x0), raw = String(svg.getAttribute('data-cells') || '');
    const source = raw.split(';').filter(Boolean).map(point => point.split(',').map(Number));
    const moves = String(svg.getAttribute('data-moves') || '').split(',');
    if (panels.length !== 3 || source.length < 4 || source.some(([x, y]) => !Number.isInteger(x) || !Number.isInteger(y) || x < 0 || x > 4 || y < 0 || y > 4) || moves.length !== 2) return null;
    const flip = (code, [x, y]) => code === 'UD' ? [x, 4 - y] : ['LR', 'LRL'].includes(code) ? [4 - x, y] : null;
    const rotate = (code, [x, y]) => code === 'CW' ? [4 - y, x] : code === 'CCW' ? [y, 4 - x] : code === 'R180' ? [4 - x, 4 - y] : null;
    const first = source.map(point => flip(moves[0], point)), second = source.map(point => rotate(moves[1], point));
    if (first.some(point => !point) || second.some(point => !point)) return null;
    const filled = [...art.querySelectorAll('rect')].filter(rect => Math.abs(num(rect, 'width') - 22) < .1 && Math.abs(num(rect, 'height') - 22) < .1
      && (style(rect).fill || rect.getAttribute('fill')) === '#9a9a9a');
    const artGroups = [filled.filter(rect => num(rect, 'x') < 120), filled.filter(rect => num(rect, 'x') >= 120)];
    if (artGroups.some(group => !group.length)) return null;
    const artCells = artGroups.map(group => {
      const x0 = Math.min(...group.map(rect => num(rect, 'x'))), y0 = Math.min(...group.map(rect => num(rect, 'y')));
      return { x0, y0, cells: group.map(rect => [Math.round((num(rect, 'x') - x0) / 22), Math.round((num(rect, 'y') - y0) / 22)]) };
    });
    const firstArt = artCells.findIndex(group => cellKey(first) === cellKey(group.cells));
    const secondArt = artCells.findIndex(group => cellKey(second) === cellKey(group.cells));
    if (firstArt < 0 || secondArt < 0 || firstArt === secondArt) return null;
    const secondSet = new Set(second.map(([x, y]) => `${x},${y}`)), overlap = first.filter(([x, y]) => secondSet.has(`${x},${y}`)).length;
    const storedOverlap = Number(art.getAttribute('data-overlap')), answerNumber = Number(String(question.answer || '').match(/\d+/u)?.[0]);
    if (!Number.isInteger(storedOverlap) || overlap !== storedOverlap || overlap !== answerNumber) return null;
    const on = K.targets(prompt, [svg])(svg);
    const paintCells = (grid, group, gridArtX, gridArtY) => group.flatMap(rect => {
      const x = grid.x0 + num(rect, 'x') - gridArtX, y = grid.y0 + num(rect, 'y') - gridArtY;
      return [K.box(on, x + .7, y + .7, grid.cw - 1.4, grid.ch - 1.4, '#9a9a9a', { fill: .95, w: 0 }),
        K.path(on, xyPath(x + .9, y + .9, grid.cw - 1.8, grid.ch - 1.8), R, { fill: 0, w: 1.6 })];
    });
    const firstOps = paintCells(panels[1], artGroups[firstArt], artCells[firstArt].x0, artCells[firstArt].y0);
    const secondOps = paintCells(panels[2], artGroups[secondArt], artCells[secondArt].x0, artCells[secondArt].y0);
    if (!firstOps.length || !secondOps.length) return null;
    const lines = parseSolution(question);
    return {
      ask: '두 방법으로 움직인 도형이 겹치는 칸 수', given: ['왼쪽 원래 도형', '두 빈 모눈'], answerInPrompt: true,
      boardAnswer: String(question.answer || '').trim(), answerStep: { ops: [], hl: [] },
      steps: [
        st(lines[0] || '희선이의 방법으로 도형을 움직여 그려요.', '첫 번째 빈 모눈에 도형 그리기', firstOps, [], ''),
        st(lines[1] || '태양이의 방법으로 도형을 움직여 그려요.', '두 번째 빈 모눈에 도형 그리기', secondOps, [], ''),
        st(lines[2] || '두 도형이 겹치는 칸을 세어요.', '겹치는 칸 수 세기', [], [], '')
      ]
    };
  };
  ORIG['4-1s-u4-t2'] = drawOverlapExample;

  const segmentKey = (a, b) => [a, b].map(([x, y]) => `${Math.round(x * 100) / 100},${Math.round(y * 100) / 100}`).sort().join('|');
  ORIG['4-1s-u4-t24'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[viewBox="0 0 454 140"]'), art = answerArt(question);
    if (!svg || !art || art.getAttribute('viewBox') !== '0 0 156 156') return null;
    const tile = String(svg.getAttribute('data-tile') || '').split('|').map(item => item.split(';').map(point => point.split(',').map(value => {
      const n = Number(value); return Math.abs(n - .67) < .005 ? 2 / 3 : n;
    })));
    if (!tile.length || tile.some(segment => segment.length !== 2 || segment.flat().some(value => !Number.isFinite(value)))) return null;
    const expected = [];
    [0, 1].forEach(c => [0, 1].forEach(r => tile.forEach(([a, b]) => {
      const map = ([x, y]) => [8 + (c ? 2 - x : x) * 70, 8 + (r ? 2 - y : y) * 70];
      expected.push(segmentKey(map(a), map(b)));
    })));
    const artLines = [...art.querySelectorAll('line')];
    const actual = artLines.map(line => segmentKey([num(line, 'x1'), num(line, 'y1')], [num(line, 'x2'), num(line, 'y2')])).sort();
    if (expected.length !== actual.length || expected.slice().sort().join(';') !== actual.join(';')) return null;
    const squares = Number(art.getAttribute('data-squares')), answerNumber = Number(String(question.answer || '').match(/\d+/u)?.[0]);
    if (!Number.isInteger(squares) || squares !== answerNumber) return null;
    const targets = [...svg.querySelectorAll('rect')].filter(rect => num(rect, 'x') >= 330 && Math.abs(num(rect, 'width') - 56) < .1 && Math.abs(num(rect, 'height') - 56) < .1);
    if (targets.length !== 4) return null;
    const x0 = Math.min(...targets.map(rect => num(rect, 'x'))), y0 = Math.min(...targets.map(rect => num(rect, 'y')));
    const on = K.targets(prompt, [svg])(svg), scale = 56 / 70;
    const ops = artLines.map(line => {
      const map = (x, y) => [x0 + (x - 8) * scale, y0 + (y - 8) * scale];
      return K.line(on, map(num(line, 'x1'), num(line, 'y1')), map(num(line, 'x2'), num(line, 'y2')), R, 2.4);
    }).filter(Boolean);
    if (ops.length !== artLines.length || !ops.length) return null;
    const lines = parseSolution(question), countLine = lines[1] || '정사각형을 크기별로 세어요.';
    return {
      ask: '뒤집어 만든 무늬의 정사각형 개수', given: ['주어진 한 칸 모양', '원문 빈 2×2 무늬'],
      steps: [st('보기처럼 모양을 뒤집어 빈 무늬를 완성해요.', '빈 2×2 모눈에 무늬 그리기', ops, [], ''), solutionStep(countLine), st('센 정사각형의 개수를 답해요.', '정사각형 개수 확인', [], [], '')],
      answerStep: { ops: [], hl: [] }, answerInPrompt: true, boardAnswer: String(question.answer || '').trim()
    };
  };
})(window);
