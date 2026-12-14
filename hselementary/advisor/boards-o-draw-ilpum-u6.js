/* 원문 전용 판서: 일품 4-1 규칙 찾기 그림 답.
   같은 SVG의 answerVisual은 원문과 기하를 대조해 추가·색칠 변경분만 원래 빈칸에 그린다.
   별도 answerVisual은 원문에 있는 빈 목표를 확인한 문항만 좌표를 맞춰 덧그린다. */
(function (root) {
  'use strict';
  const K = root.AdvisorMoveKit;
  const kit = root.AdvisorBoardKit;
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  if (!K || !kit?.st) return;
  const { st } = kit;
  const LEAVES = 'path,polygon,line,rect,circle,ellipse';
  const ROUND = n => Math.round(n * 100) / 100;
  const ATTRS = {
    path: ['d'], polygon: ['points'], line: ['x1', 'y1', 'x2', 'y2'],
    rect: ['x', 'y', 'width', 'height', 'rx', 'ry'], circle: ['cx', 'cy', 'r'], ellipse: ['cx', 'cy', 'rx', 'ry']
  };
  const STYLES = ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'fill-opacity', 'opacity'];
  const num = (node, key) => Number(node.getAttribute(key) || 0);
  const noTransforms = (node, svg) => {
    for (let el = node; el && el !== svg; el = el.parentElement) if (el.hasAttribute('transform')) return false;
    return true;
  };
  const geometryKey = node => {
    const tag = node.tagName.toLowerCase();
    return `${tag}|${(ATTRS[tag] || []).map(key => `${key}=${node.getAttribute(key) || ''}`).join('|')}`;
  };
  const nodeStyle = node => Object.fromEntries(STYLES.map(key => [key, node.getAttribute(key) || '']));
  const styleDiffers = (a, b) => STYLES.some(key => (a.getAttribute(key) || '') !== (b.getAttribute(key) || ''));

  function pathFor(node, map = [1, 1, 0, 0]) {
    const [sx, sy, tx, ty] = map, xy = (x, y) => [ROUND(x * sx + tx), ROUND(y * sy + ty)];
    const tag = node.tagName.toLowerCase();
    if (tag === 'path') return node.getAttribute('d') || '';
    if (tag === 'polygon') {
      const values = (node.getAttribute('points') || '').trim().split(/[\s,]+/u).map(Number);
      if (values.length < 6 || values.length % 2) return '';
      return Array.from({ length: values.length / 2 }, (_, i) => `${i ? 'L' : 'M'}${xy(values[i * 2], values[i * 2 + 1]).join(' ')}`).join('') + 'Z';
    }
    if (tag === 'line') return `M${xy(num(node, 'x1'), num(node, 'y1')).join(' ')}L${xy(num(node, 'x2'), num(node, 'y2')).join(' ')}`;
    if (tag === 'rect') {
      if (num(node, 'rx') || num(node, 'ry')) return '';
      const x = num(node, 'x'), y = num(node, 'y'), w = num(node, 'width'), h = num(node, 'height');
      return [xy(x, y), xy(x + w, y), xy(x + w, y + h), xy(x, y + h)].map((p, i) => `${i ? 'L' : 'M'}${p.join(' ')}`).join('') + 'Z';
    }
    if (tag === 'circle' || tag === 'ellipse') {
      const cx = num(node, 'cx'), cy = num(node, 'cy'), rx = num(node, tag === 'circle' ? 'r' : 'rx'), ry = num(node, tag === 'circle' ? 'r' : 'ry');
      const [x0, y] = xy(cx - rx, cy), [x1] = xy(cx + rx, cy), ax = ROUND(rx * sx), ay = ROUND(ry * sy);
      return `M${x0} ${y}A${ax} ${ay} 0 1 0 ${x1} ${y}A${ax} ${ay} 0 1 0 ${x0} ${y}Z`;
    }
    return '';
  }
  function inkOps(node, on, map = [1, 1, 0, 0], fillOverride = null) {
    const d = pathFor(node, map), style = nodeStyle(node), fill = fillOverride || style.fill || 'none';
    if (!d) return [];
    const out = [];
    if (fill !== 'none' && fill !== 'transparent') out.push(K.path(on, d, fill, { fill: 1, w: 0 }));
    if (style.stroke !== 'none' || !['line'].includes(node.tagName.toLowerCase())) out.push(K.path(on, d, 'rust', { w: 2.4, dash: style['stroke-dasharray'] && style['stroke-dasharray'] !== 'none' ? style['stroke-dasharray'] : undefined }));
    return out;
  }
  function drawingSteps(ops, lead = '빈칸에 답 모양을 하나씩 그려요.') {
    return ops.map((items, i) => st(i ? '다음 모양을 이어 그려요.' : lead, `그림 ${i + 1}`, items, [], ''));
  }
  function answerSpec(ask, given, ops, lead, boardAnswer) {
    return { ask, given, steps: [st('반복되는 모양의 규칙을 살펴봐요.', '모양과 색의 순서를 찾아요', [], [], ''), ...drawingSteps(ops, lead)], answerStep: { ops: [], hl: [] }, boardAnswer: boardAnswer || '', answerInPrompt: true };
  }

  const EXPECT = {
    '4-1i-u6-p161-practice-12': { changed: 4, added: 0 },
    '4-1i-u6-p161-practice-13': { changed: 0, added: 2 },
    '4-1i-u6-p161-practice-14': { changed: 0, added: 2 },
    '4-1i-u6-p162-practice-15': { changed: 3, added: 0 },
    '4-1i-u6-p162-practice-16': { changed: 0, added: 2 },
    '4-1i-u6-p162-practice-18': { changed: 0, added: 2 }
  };
  function drawAnswerDelta({ question, prompt }, id) {
    const want = EXPECT[id];
    if (!want || !question.answerVisual) return null;
    const template = document.createElement('template'); template.innerHTML = String(question.answerVisual);
    const sources = [...prompt.querySelectorAll('svg')], answers = [...template.content.querySelectorAll('svg')];
    if (sources.length !== 1 || answers.length !== 1 || sources[0].getAttribute('viewBox') !== answers[0].getAttribute('viewBox')) return null;
    const source = sources[0], answer = answers[0];
    const src = [...source.querySelectorAll(LEAVES)], ans = [...answer.querySelectorAll(LEAVES)];
    if ([...src, ...ans].some(node => !noTransforms(node, node.closest('svg')))) return null;
    const pools = new Map();
    src.forEach(node => { const key = geometryKey(node); pools.set(key, [...(pools.get(key) || []), node]); });
    const changed = [], added = [];
    ans.forEach(node => {
      const key = geometryKey(node), pool = pools.get(key) || [], existing = pool.shift();
      if (!existing) added.push(node);
      else if (styleDiffers(existing, node)) changed.push(node);
    });
    const removed = [...pools.values()].reduce((n, list) => n + list.length, 0);
    if (changed.length !== want.changed || added.length !== want.added || removed !== 0) return null;
    const on = K.targets(prompt, [source])(source);
    const shapes = [...changed, ...added];
    const ops = shapes.map(node => inkOps(node, on));
    if (ops.some(list => !list.length)) return null;
    return answerSpec('문제 그림의 빈칸 완성하기', ['반복되는 무늬', '원문 빈칸'], ops, '빈칸에 규칙에 맞는 모양을 그려요.');
  }

  function answerSvg(question) {
    const holder = document.createElement('template'); holder.innerHTML = String(question.answerVisual || '');
    return holder.content.querySelector('svg');
  }
  function drawMapped({ question, prompt }, cfg) {
    const svg = prompt.querySelector('svg'), art = answerSvg(question);
    if (!svg || !art) return null;
    const on = K.targets(prompt, [svg])(svg), ops = [];
    if (cfg.mask) ops.push([K.circle(on, cfg.mask.center, cfg.mask.r, '#fff', { fill: 1, w: 0 })]);
    for (const rule of cfg.rules) {
      const nodes = [...art.querySelectorAll(rule.selector)];
      const picked = nodes.filter(rule.test || (() => true));
      if (picked.length !== rule.count) return null;
      const groupOps = picked.flatMap(node => inkOps(node, on, rule.map, rule.fillOverride));
      if (!groupOps.length) return null;
      if (rule.separate) picked.forEach(node => ops.push(inkOps(node, on, rule.map, rule.fillOverride)));
      else ops.push(groupOps);
    }
    return answerSpec(cfg.ask, cfg.given, ops, cfg.lead, cfg.answerLine);
  }

  function drawClockHands({ question, prompt }) {
    const svg = prompt.querySelector('svg'), art = answerSvg(question);
    if (!svg || !art) return null;
    const target = [...svg.querySelectorAll('circle')].filter(node => num(node, 'r') > 30).sort((a, b) => num(a, 'cx') - num(b, 'cx')).at(-1);
    const clock = [...art.querySelectorAll('circle')].filter(node => num(node, 'r') > 30).sort((a, b) => num(b, 'r') - num(a, 'r'))[0];
    if (!target || !clock) return null;
    const sx = num(target, 'r') / num(clock, 'r'), sy = sx, tx = num(target, 'cx') - num(clock, 'cx') * sx, ty = num(target, 'cy') - num(clock, 'cy') * sy;
    const map = [sx, sy, tx, ty], cx = num(clock, 'cx'), cy = num(clock, 'cy');
    const hands = [...art.querySelectorAll('line')].filter(line => Math.hypot(num(line, 'x1') - cx, num(line, 'y1') - cy) < .05);
    const tips = [...art.querySelectorAll('polygon')];
    if (hands.length !== 2 || tips.length !== 2) return null;
    const paired = hands.map(line => {
      const end = [num(line, 'x2'), num(line, 'y2')];
      const tip = tips.slice().sort((a, b) => {
        const center = node => { const p = (node.getAttribute('points') || '').trim().split(/[\s,]+/u).map(Number); const x = [], y = []; for (let i = 0; i < p.length; i += 2) { x.push(p[i]); y.push(p[i + 1]); } return [x.reduce((a, b) => a + b, 0) / x.length, y.reduce((a, b) => a + b, 0) / y.length]; };
        const pa = center(a), pb = center(b); return Math.hypot(pa[0] - end[0], pa[1] - end[1]) - Math.hypot(pb[0] - end[0], pb[1] - end[1]);
      })[0];
      return { line, tip, length: Math.hypot(end[0] - cx, end[1] - cy) };
    }).sort((a, b) => a.length - b.length);
    if (paired[0].tip === paired[1].tip) return null;
    const on = K.targets(prompt, [svg])(svg);
    const ops = paired.map(({ line, tip }) => {
      const linePath = pathFor(line, map), tipOps = inkOps(tip, on, map, 'rust');
      return [K.path(on, linePath, 'rust', { w: 2.6 }), ...tipOps];
    });
    const spec = answerSpec('마지막 시계에 넣을 두 바늘', ['앞 시계들의 시곗바늘 변화', '마지막 빈 시계'], ops, '마지막 시계에 짧은바늘과 긴바늘을 차례로 그려요.');
    spec.boardAnswer = '마지막 시계에 두 바늘 그리기';
    spec.steps[1].t = '짧은바늘을 마지막 시계에 그려요.\n짧은바늘';
    spec.steps[2].t = '긴바늘을 마지막 시계에 그려요.\n긴바늘';
    return spec;
  }

  const points = node => {
    const values = (node.getAttribute('points') || '').trim().split(/[\s,]+/u).map(Number), out = [];
    for (let i = 0; i + 1 < values.length; i += 2) out.push([values[i], values[i + 1]]);
    return out;
  };
  const bounds = list => ({
    x0: Math.min(...list.map(p => p[0])), x1: Math.max(...list.map(p => p[0])),
    y0: Math.min(...list.map(p => p[1])), y1: Math.max(...list.map(p => p[1]))
  });
  const fit = (from, to) => {
    const a = bounds(from), b = bounds(to), sx = (b.x1 - b.x0) / (a.x1 - a.x0), sy = (b.y1 - b.y0) / (a.y1 - a.y0);
    if (!Number.isFinite(sx) || !Number.isFinite(sy) || Math.abs(sx - sy) > .025) return null;
    return [sx, sy, b.x0 - a.x0 * sx, b.y0 - a.y0 * sy];
  };
  const move = (p, map) => [ROUND(p[0] * map[0] + map[2]), ROUND(p[1] * map[1] + map[3])];
  const visualBoard = (ask, given, steps) => ({
    ask, given, steps, answerStep: { ops: steps.flatMap(step => step.ops || []), hl: [] }, boardAnswer: '', answerInPrompt: true
  });

  function drawPentagonMarks({ question, prompt }) {
    const svg = prompt.querySelector('svg'), art = answerSvg(question);
    if (!svg || svg.getAttribute('viewBox') !== '0 0 332 160' || !art || art.getAttribute('viewBox') !== '0 0 120 112') return null;
    const target = [...svg.querySelectorAll('polygon')].map(node => ({ node, pts: points(node) }))
      .filter(item => item.pts.length === 5).sort((a, b) => (bounds(b.pts).x1 - bounds(b.pts).x0) - (bounds(a.pts).x1 - bounds(a.pts).x0))[0];
    const base = [...art.querySelectorAll('polygon')].map(points).filter(pts => pts.length === 5)
      .sort((a, b) => (bounds(b).x1 - bounds(b).x0) - (bounds(a).x1 - bounds(a).x0))[0];
    const line = art.querySelector('line'), circles = [...art.querySelectorAll('circle')];
    if (!target || !base || !line || circles.length !== 2 || !target.pts.every(p =>
      p[0] >= 100 && p[0] <= 225 && p[1] >= 55 && p[1] <= 160)) return null;
    const map = fit(base, target.pts); if (!map) return null;
    const on = K.targets(prompt, [svg])(svg);
    const black = circles.find(node => node.getAttribute('fill') === '#222');
    const white = circles.find(node => node !== black);
    if (!black || !white) return null;
    const lineOp = K.path(on, pathFor(line, map), 'rust', { w: 2.5 });
    const dotOp = K.circle(on, move([num(black, 'cx'), num(black, 'cy')], map), num(black, 'r') * map[0], '#222', { fill: 1, w: .7 });
    const ringOp = K.circle(on, move([num(white, 'cx'), num(white, 'cy')], map), num(white, 'r') * map[0], 'rust', { fill: 0, w: 2.1 });
    return visualBoard('빈 오각형의 선분과 동그라미', ['앞 오각형의 움직임 규칙', '오른쪽 아래의 빈 오각형'], [
      st('선분과 동그라미가 옮겨 가는 규칙을 각각 살펴봐요.', '선분: 꼭짓점 한 칸씩 이동', [], [], '두 표시의 움직임을 따로 살펴봐요'),
      st('빈 오각형에 선분을 그려요.', '선분 1개', [lineOp], [], ''),
      st('선분의 시작점에 검은 점을 그려요.', '검은 점 1개', [dotOp], [], ''),
      st('옮겨 간 꼭짓점에 흰 동그라미를 그려요.', '흰 동그라미 1개', [ringOp], [], '')
    ]);
  }

  function drawShadedSectors({ question, prompt }) {
    const svg = prompt.querySelector('svg'), art = answerSvg(question);
    if (!svg || svg.getAttribute('viewBox') !== '0 0 318 140' || !art || art.getAttribute('viewBox') !== '0 0 100 100') return null;
    const target = [...svg.querySelectorAll('circle')].find(node => num(node, 'cx') === 125 && num(node, 'cy') === 106 && num(node, 'r') === 27);
    const base = [...art.querySelectorAll('circle')].find(node => num(node, 'r') === 45);
    const sectors = [...art.querySelectorAll('polygon')];
    if (!target || !base || sectors.length !== 2 || sectors.some(node => node.getAttribute('fill') !== '#999')) return null;
    const scale = num(target, 'r') / num(base, 'r'), map = [scale, scale, num(target, 'cx') - num(base, 'cx') * scale, num(target, 'cy') - num(base, 'cy') * scale];
    const on = K.targets(prompt, [svg])(svg), mapped = sectors.map(node => inkOps(node, on, map));
    if (mapped.some(group => group.length < 2)) return null;
    return visualBoard('빈 원 안에 색칠할 두 칸', ['앞 원들의 색칠 규칙', '둘째 줄의 빈 원'], [
      st('두 색칠 부분이 각각 몇 칸씩 옮겨 가는지 살펴봐요.', '첫 부분 1칸 · 다른 부분 2칸', [], [], '두 부분의 이동 규칙을 따로 봐요'),
      st('첫 번째 색칠 부분을 빈 원에 그려요.', '색칠 부분 1개', mapped[0], [], ''),
      st('두 번째 색칠 부분도 이어서 그려요.', '색칠 부분 1개', mapped[1], [], '')
    ]);
  }

  function drawBlackDots({ question, prompt }) {
    const svg = prompt.querySelector('svg'), art = answerSvg(question);
    if (!svg || svg.getAttribute('viewBox') !== '0 0 318 50' || !art || art.getAttribute('viewBox') !== '0 0 66 66') return null;
    const frame = [...svg.querySelectorAll('rect')].find(node => node.hasAttribute('stroke-dasharray'));
    const targetDots = [...svg.querySelectorAll('circle')].filter(node => {
      const x = num(node, 'cx'), y = num(node, 'cy');
      return x >= 165 && x <= 207 && y >= 4 && y <= 46;
    });
    const answerDots = [...art.querySelectorAll('circle')];
    if (!frame || targetDots.length !== 8 || answerDots.length !== 8) return null;
    const xs = list => [...new Set(list.map(node => num(node, 'cx')))].sort((a, b) => a - b);
    const ys = list => [...new Set(list.map(node => num(node, 'cy')))].sort((a, b) => a - b);
    const ax = xs(answerDots), ay = ys(answerDots), tx = xs(targetDots), ty = ys(targetDots);
    if (ax.length !== 3 || ay.length !== 3 || tx.length !== 3 || ty.length !== 3) return null;
    const sx = (tx[2] - tx[0]) / (ax[2] - ax[0]), sy = (ty[2] - ty[0]) / (ay[2] - ay[0]);
    if (Math.abs(sx - sy) > .01 || Math.abs(sx - .7) > .01) return null;
    const ox = tx[0] - ax[0] * sx, oy = ty[0] - ay[0] * sy, on = K.targets(prompt, [svg])(svg);
    const dark = answerDots.filter(node => node.getAttribute('fill') === '#222').sort((a, b) => num(a, 'cy') - num(b, 'cy') || num(a, 'cx') - num(b, 'cx'));
    if (dark.length !== 4 || targetDots.some(node => num(node, 'r') !== 5.4)) return null;
    const ops = dark.map(node => {
      const center = [ROUND(num(node, 'cx') * sx + ox), ROUND(num(node, 'cy') * sy + oy)];
      if (!targetDots.some(dot => Math.hypot(num(dot, 'cx') - center[0], num(dot, 'cy') - center[1]) < .1)) return null;
      return K.circle(on, center, 5.4, 'rust', { fill: 1, w: 1.7 });
    });
    if (ops.some(op => !op)) return null;
    return visualBoard('빈 점 모양에 검게 칠할 점', ['점 줄의 양 끝이 바뀌는 규칙', '점선 네모 안의 여덟 점'], [
      st('검은 점은 둘레를 따라 이어져요. 다음 점부터 하나씩 칠해요.', '검은 점 1개씩', [], [], '검은 줄의 시작과 끝을 확인해요'),
      ...ops.map((op, i) => st(`검은 점 ${i + 1}개를 그려요.`, `검은 점 1개`, [op], [], ''))
    ]);
  }

  const mapped = {
    '4-1i-u6-p74-example-1-2': ({ question, prompt }) => drawMapped({ question, prompt }, {
      ask: '넷째 칸에 올 그림', given: ['앞의 세 그림', '바뀌는 바깥·안쪽 도형'], lead: '넷째 칸의 바깥 도형과 안쪽 도형을 그려요.',
      answerLine: '넷째 칸 그림 그리기',
      rules: [{ selector: 'polygon', count: 2, map: [.55, .55, 258.5, 14.35], separate: true }]
    }),
    '4-1i-u6-p74-example-1-3': drawClockHands,
    '4-1i-u6-p74-example-1-4': ({ question, prompt }) => {
      const svg = prompt.querySelector('svg'), art = answerSvg(question);
      if (!svg || !art || art.getAttribute('viewBox') !== '0 0 142 142') return null;
      const frames = [...svg.querySelectorAll('rect')].filter(rect => Math.abs(num(rect, 'width') - 138) < .1 && Math.abs(num(rect, 'height') - 138) < .1).sort((a, b) => num(a, 'x') - num(b, 'x'));
      const marker = [...svg.querySelectorAll('circle')].find(circle => Math.abs(num(circle, 'r') - 12) < .1 && num(circle, 'cx') > 500);
      if (frames.length !== 4 || !marker) return null;
      const last = frames[3], ax = [...art.querySelectorAll('rect')].find(rect => Math.abs(num(rect, 'width') - 138) < .1 && Math.abs(num(rect, 'height') - 138) < .1);
      if (!ax) return null;
      const on = K.targets(prompt, [svg])(svg), map = [1, 1, num(last, 'x') - num(ax, 'x'), num(last, 'y') - num(ax, 'y')];
      const erase = K.circle(on, [num(marker, 'cx'), num(marker, 'cy')], num(marker, 'r'), '#fff', { fill: 1, w: 0 });
      const pieces = [...art.querySelectorAll('ellipse,polygon')];
      if (pieces.length !== 2) return null;
      return answerSpec('㉮ 칸에 들어갈 두 도형', ['앞 칸의 도형 배열', '㉮가 표시된 마지막 3×3 판'], [[erase], ...pieces.map(node => inkOps(node, on, map))], '㉮가 있는 칸의 두 도형을 그려요.', '㉮ 칸에 두 도형 그리기');
    },
    '4-1i-u6-p74-exploration-1': ({ question, prompt }) => {
      const svg = prompt.querySelector('svg'), art = answerSvg(question);
      if (!svg || !art || art.getAttribute('viewBox') !== '0 0 240 84') return null;
      const circles = [...svg.querySelectorAll('circle')].filter(circle => num(circle, 'r') > 15).sort((a, b) => num(a, 'cx') - num(b, 'cx'));
      const squares = [...svg.querySelectorAll('rect')].filter(rect => rect.getAttribute('fill') === '#fff' && num(rect, 'y') > 90 && num(rect, 'width') >= 39 && num(rect, 'width') <= 43 && Math.abs(num(rect, 'width') - num(rect, 'height')) < .1).sort((a, b) => num(a, 'x') - num(b, 'x'));
      const answerCircle = [...art.querySelectorAll('circle')].filter(circle => num(circle, 'r') > 20)[0];
      const answerSquare = [...art.querySelectorAll('rect')].find(rect => Math.abs(num(rect, 'width') - 54) < .1 && Math.abs(num(rect, 'height') - 54) < .1);
      if (circles.length !== 6 || squares.length !== 6 || !answerCircle || !answerSquare) return null;
      const on = K.targets(prompt, [svg])(svg);
      const circleScale = num(circles[5], 'r') / num(answerCircle, 'r');
      const circleMap = [circleScale, circleScale, num(circles[5], 'cx') - num(answerCircle, 'cx') * circleScale, num(circles[5], 'cy') - num(answerCircle, 'cy') * circleScale];
      const circlePieces = [...art.querySelectorAll('polygon')].filter(node => { const p=(node.getAttribute('points')||'').trim().split(/[\s,]+/u).map(Number); return p.length>=6 && p.every((v,i)=>i%2 ? v<84 : v<110); });
      const dot = [...art.querySelectorAll('circle')].find(node => num(node, 'r') < 5);
      if (circlePieces.length !== 1 || !dot) return null;
      const squareScale = num(squares[5], 'width') / num(answerSquare, 'width');
      const squareMap = [squareScale, squareScale, num(squares[5], 'x') - num(answerSquare, 'x') * squareScale, num(squares[5], 'y') - num(answerSquare, 'y') * squareScale];
      const squarePieces = [...art.querySelectorAll('polygon')].filter(node => { const p=(node.getAttribute('points')||'').trim().split(/[\s,]+/u).map(Number); return p.length>=6 && p.every((v,i)=>i%2 ? v>=20 : v>=120); });
      if (squarePieces.length !== 2) return null;
      return answerSpec('두 무늬의 빈칸', ['원 무늬의 색칠·점 규칙', '정사각형 무늬의 색칠 규칙'], [
        [...inkOps(circlePieces[0], on, circleMap), ...inkOps(dot, on, circleMap)],
        ...squarePieces.map(node => inkOps(node, on, squareMap))
      ], '첫 번째 빈 무늬를 그려요.', '규칙에 맞는 무늬 완성 (예시)');
    },
    '4-1i-u6-p75-mission-1': ({ question, prompt }) => drawMapped({ question, prompt }, {
      ask: '네 번째 그림', given: ['앞의 세 그림', '바깥·안쪽 도형의 반복 규칙'], lead: '네 번째 그림의 두 도형을 그려요.',
      rules: [{ selector: 'polygon', count: 2, map: [.68, .68, 260, 14.76], separate: true }]
    }),
    '4-1i-u6-p75-mission-2': drawClockHands,
    '4-1i-u6-p75-mission-3': ({ question, prompt }) => drawMapped({ question, prompt }, {
      ask: '오른쪽 아래 빈 곳의 도형 묶음', given: ['도형이 놓인 규칙', '마지막 빈 곳'], lead: '빈 곳에 도형 세 개를 위에서부터 그려요.',
      rules: [{ selector: 'rect,polygon,ellipse', count: 3, map: [1, 1, 205, 162], separate: true }]
    }),
    '4-1i-u6-p75-mission-4': ({ question, prompt }) => {
      const svg = prompt.querySelector('svg'), art = answerSvg(question);
      if (!svg || !art) return null;
      const grid = [...svg.querySelectorAll('rect')].find(rect => rect.getAttribute('fill') === '#fff' && Math.abs(num(rect, 'width') - 100) < .1 && Math.abs(num(rect, 'height') - 100) < .1 && num(rect, 'y') > 50);
      const source = [...art.querySelectorAll('rect')].find(rect => Math.abs(num(rect, 'width') - 110) < .1 && Math.abs(num(rect, 'height') - 110) < .1);
      const dot = [...art.querySelectorAll('circle')].find(circle => num(circle, 'r') > 5);
      if (!grid || !source || !dot) return null;
      const scale = num(grid, 'width') / num(source, 'width'), map = [scale, scale, num(grid, 'x') - num(source, 'x') * scale, num(grid, 'y') - num(source, 'y') * scale];
      const on = K.targets(prompt, [svg])(svg);
      return answerSpec('물음표에 올 모양', ['별·동그라미의 이동 규칙', '오른쪽 아래 빈 모눈'], [[...inkOps(dot, on, map, '#fff')]], '빈 모눈에 옮겨 간 동그라미를 그려요.');
    },
    '4-1i-u6-p75-mission-6': drawPentagonMarks,
    '4-1i-u6-p75-mission-7': drawShadedSectors,
    '4-1i-u6-p75-mission-8': drawBlackDots
  };
  Object.keys(EXPECT).forEach(id => { ORIG[id] = params => drawAnswerDelta(params, id); });
  Object.entries(mapped).forEach(([id, fn]) => { ORIG[id] = fn; });
})(window);
