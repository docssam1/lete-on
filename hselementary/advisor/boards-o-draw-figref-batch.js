/* Original-answer drawing batch: 4-2 and 5-2 figure-reference questions. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const K = root.AdvisorMoveKit, kit = root.AdvisorBoardKit;
  if (!K || !kit) return;
  const { st, R } = kit;
  const SHAPES = 'path,line,polyline,polygon,rect,circle,ellipse,text';
  const ROUND = n => Math.round(n * 10) / 10;
  const n = (el, key, fallback = 0) => {
    const value = Number(el?.getAttribute(key));
    return Number.isFinite(value) ? value : fallback;
  };
  const answerSvg = question => {
    const t = document.createElement('template'); t.innerHTML = String(question?.answerVisual || '');
    return [...t.content.querySelectorAll('svg')];
  };
  const handLines = value => {
    const out = []; let line = '';
    for (const word of String(value || '').trim().split(/\s+/u).filter(Boolean)) {
      if (line && line.length + word.length + 1 > 38) { out.push(line); line = ''; }
      if (word.length > 38) {
        if (line) { out.push(line); line = ''; }
        const chars = [...word]; while (chars.length > 38) out.push(chars.splice(0, 38).join(''));
        line = chars.join('');
      } else line += `${line ? ' ' : ''}${word}`;
    }
    if (line) out.push(line);
    return out.filter(x => x && !/^[-–—]+$/u.test(x));
  };
  const writtenStep = (say, write, ops = []) => {
    const step = st(say, write, ops, [], ''); step.work = handLines(write); return step;
  };
  const solutionLines = question => {
    const t = document.createElement('template'); t.innerHTML = String(question?.solution || '');
    const items = [...t.content.querySelectorAll('li')].map(x => x.textContent.replace(/\s+/gu, ' ').trim()).filter(Boolean);
    const raw = items.length ? items : t.content.textContent.replace(/\s+/gu, ' ').split(/(?<=[.!?])\s+/u);
    return raw.map(x => String(x).trim()).filter(x => x && !/^[-–—]+$/u.test(x));
  };
  const equationOf = line => (String(line).match(/[0-9㉠-㉿□()°.,]+(?:\s*[+−×÷=<>-]\s*[0-9㉠-㉿□()°.,]+)+/gu) || [])[0] || String(line).slice(0, 52);
  const solutionSteps = question => solutionLines(question).map(line => {
    const step = st(line, '', [], [], ''); step.work = handLines(line); return step;
  });
  const answerSpec = (question, ask, given, steps, boardAnswer) => ({
    ask, given, steps, answerStep: { ops: [], hl: [] }, answerInPrompt: true, keepDrawingVisible: true, boardAnswer
  });
  const textStyle = (el, key) => {
    for (let p = el; p && p.tagName?.toLowerCase() !== 'svg'; p = p.parentElement) {
      const value = p.getAttribute(key) || p.style?.getPropertyValue(key);
      if (value) return String(value).trim();
    }
    return '';
  };
  const transformList = (el, svg) => {
    const list = [];
    for (let p = el; p && p !== svg; p = p.parentElement) {
      const raw = p.getAttribute('transform'); if (raw) list.unshift(raw);
    }
    return list;
  };
  const mul = (a, b) => [
    a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1],
    a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3],
    a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]
  ];
  function matrixOf(el, svg) {
    let out = [1, 0, 0, 1, 0, 0];
    for (const raw of transformList(el, svg)) {
      for (const m of raw.matchAll(/(translate|scale|rotate)\(([^)]+)\)/gu)) {
        const v = m[2].trim().split(/[ ,]+/u).map(Number); let next = [1, 0, 0, 1, 0, 0];
        if (m[1] === 'translate') { next[4] = v[0] || 0; next[5] = v[1] || 0; }
        else if (m[1] === 'scale') { next[0] = v[0]; next[3] = v[1] ?? v[0]; }
        else {
          const a = (v[0] || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), x = v[1] || 0, y = v[2] || 0;
          next = [c, s, -s, c, x - c * x + s * y, y - s * x - c * y];
        }
        out = mul(out, next);
      }
    }
    return out;
  }
  const point = (m, x, y) => [ROUND(m[0] * x + m[2] * y + m[4]), ROUND(m[1] * x + m[3] * y + m[5])];
  function mapPath(raw, map) {
    const tokens = String(raw || '').match(/[MmLlHhVvZz]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/giu) || [];
    let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0, out = '';
    const number = () => Number(tokens[i++]);
    while (i < tokens.length) {
      if (/^[A-Za-z]$/u.test(tokens[i])) cmd = tokens[i++];
      const upper = cmd.toUpperCase(), rel = cmd !== upper;
      if (upper === 'Z') { out += 'Z'; x = sx; y = sy; cmd = ''; continue; }
      if (upper === 'M' || upper === 'L') {
        const move = upper === 'M';
        while (i < tokens.length && !/^[A-Za-z]$/u.test(tokens[i])) {
          const a = number(), b = number(); x = rel ? x + a : a; y = rel ? y + b : b;
          if (move) { sx = x; sy = y; }
          const q = map(x, y); out += `${move ? 'M' : 'L'}${q[0]} ${q[1]}`; cmd = rel ? 'l' : 'L';
        }
      } else if (upper === 'H') {
        while (i < tokens.length && !/^[A-Za-z]$/u.test(tokens[i])) { const a = number(); x = rel ? x + a : a; const q = map(x, y); out += `L${q[0]} ${q[1]}`; }
      } else if (upper === 'V') {
        while (i < tokens.length && !/^[A-Za-z]$/u.test(tokens[i])) { const b = number(); y = rel ? y + b : b; const q = map(x, y); out += `L${q[0]} ${q[1]}`; }
      } else return '';
    }
    return out;
  }
  const pointsOf = raw => {
    const values = (String(raw || '').match(/[-+]?(?:\d+\.?\d*|\.\d+)/gu) || []).map(Number), out = [];
    for (let i = 0; i + 1 < values.length; i += 2) out.push([values[i], values[i + 1]]);
    return out;
  };
  const boxPath = (x, y, w, h) => `M${ROUND(x)} ${ROUND(y)}H${ROUND(x + w)}V${ROUND(y + h)}H${ROUND(x)}Z`;
  function drawNode(node, svg, on, map = (x, y) => [x, y]) {
    const tag = node.tagName.toLowerCase(), matrix = matrixOf(node, svg), p = (x, y) => map(...point(matrix, x, y));
    const width = Math.max(1.2, parseFloat(textStyle(node, 'stroke-width')) || 1.6);
    const dash = textStyle(node, 'stroke-dasharray') || '';
    const fill = textStyle(node, 'fill') || 'none';
    const shade = /#(?:[89ab][0-9a-f]{2,5}|gray|grey)/iu.test(fill) ? '#a8a8a8' : fill;
    const ops = [];
    const pathOp = (d, filled = false) => {
      if (filled && shade !== 'none') {
        const color = shade === '#222' || shade === '#222222' ? '#777777' : shade;
        ops.push(K.path(on, d, color, { fill: .68, w: 0 }));
      }
      ops.push(K.path(on, d, R, { fill: 0, w: width, dash }));
    };
    if (tag === 'path') { const d = mapPath(node.getAttribute('d'), p); if (d) pathOp(d, fill !== 'none'); }
    else if (tag === 'line') {
      const a = p(n(node, 'x1'), n(node, 'y1')), b = p(n(node, 'x2'), n(node, 'y2'));
      ops.push(dash ? K.dashed(on, a, b, R, width) : K.line(on, a, b, R, width));
    } else if (tag === 'polyline' || tag === 'polygon') {
      const pts = pointsOf(node.getAttribute('points')).map(q => p(q[0], q[1]));
      if (pts.length >= 2) pathOp(pts.map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join('') + (tag === 'polygon' ? 'Z' : ''), tag === 'polygon' && fill !== 'none');
    } else if (tag === 'rect') {
      const a = p(n(node, 'x'), n(node, 'y')), b = p(n(node, 'x') + n(node, 'width'), n(node, 'y') + n(node, 'height'));
      pathOp(boxPath(a[0], a[1], b[0] - a[0], b[1] - a[1]), fill !== 'none');
    } else if (tag === 'circle') {
      const c = p(n(node, 'cx'), n(node, 'cy')), scale = Math.max(Math.hypot(matrix[0], matrix[1]), Math.hypot(matrix[2], matrix[3]));
      ops.push(K.circle(on, c, n(node, 'r') * scale, R, { fill: fill === 'none' ? 0 : .4, w: width }));
    } else if (tag === 'ellipse') {
      const c = p(n(node, 'cx'), n(node, 'cy')), rx = n(node, 'rx'), ry = n(node, 'ry');
      if (Math.abs(rx - ry) < .2) ops.push(K.circle(on, c, rx, R, { fill: fill === 'none' ? 0 : .4, w: width }));
      else pathOp(`M${ROUND(c[0] - rx)} ${ROUND(c[1])}A${rx} ${ry} 0 1 0 ${ROUND(c[0] + rx)} ${ROUND(c[1])}A${rx} ${ry} 0 1 0 ${ROUND(c[0] - rx)} ${ROUND(c[1])}`);
    } else if (tag === 'text') {
      const c = p(n(node, 'x'), n(node, 'y')), size = parseFloat(textStyle(node, 'font-size')) || n(node, 'font-size', 14);
      if (node.textContent.trim()) ops.push(K.label(on, c, node.textContent.trim(), R, size));
    }
    return ops;
  }
  function signature(node, svg) {
    const tag = node.tagName.toLowerCase(), geom = tag === 'path' ? node.getAttribute('d') || ''
      : tag === 'line' ? ['x1','y1','x2','y2'].map(k => node.getAttribute(k) || '').join('|')
      : tag === 'polyline' || tag === 'polygon' ? node.getAttribute('points') || ''
      : tag === 'rect' ? ['x','y','width','height','rx','ry'].map(k => node.getAttribute(k) || '').join('|')
      : tag === 'circle' ? ['cx','cy','r'].map(k => node.getAttribute(k) || '').join('|')
      : tag === 'ellipse' ? ['cx','cy','rx','ry'].map(k => node.getAttribute(k) || '').join('|')
      : `${node.textContent.trim()}|${node.getAttribute('x')}|${node.getAttribute('y')}|${node.getAttribute('text-anchor') || ''}`;
    const style = ['fill','stroke','stroke-width','stroke-dasharray','fill-opacity','stroke-opacity','stroke-linecap','stroke-linejoin'].map(k => textStyle(node,k)).join('|');
    return `${tag}|${geom}|${style}|${transformList(node,svg).join('/')}`;
  }
  function diffSvg(source, answer) {
    if ((source.getAttribute('viewBox') || '') !== (answer.getAttribute('viewBox') || '')) return null;
    const a = [...source.querySelectorAll(SHAPES)], b = [...answer.querySelectorAll(SHAPES)], remaining = b.slice();
    for (const node of a) { const key = signature(node, source), i = remaining.findIndex(q => signature(q, answer) === key); if (i >= 0) remaining.splice(i,1); }
    if (!remaining.length) return null;
    return remaining;
  }
  function geometryOnly(node) {
    const tag = node.tagName.toLowerCase();
    const shape = tag === 'path' ? node.getAttribute('d') || ''
      : tag === 'line' ? ['x1','y1','x2','y2'].map(k => node.getAttribute(k) || '').join('|')
      : tag === 'polyline' || tag === 'polygon' ? node.getAttribute('points') || ''
      : tag === 'rect' ? ['x','y','width','height','rx','ry'].map(k => node.getAttribute(k) || '').join('|')
      : tag === 'circle' ? ['cx','cy','r'].map(k => node.getAttribute(k) || '').join('|')
      : tag === 'ellipse' ? ['cx','cy','rx','ry'].map(k => node.getAttribute(k) || '').join('|')
      : `${node.textContent.trim()}|${node.getAttribute('x')}|${node.getAttribute('y')}`;
    return `${tag}|${shape}`;
  }
  function exactOverlay({ question, prompt }, config) {
    if (!question.answerVisual) return null;
    const sources = [...prompt.querySelectorAll('svg')], answers = answerSvg(question);
    if (!sources.length || sources.length !== answers.length) return null;
    const nodes = sources.map((source, i) => diffSvg(source, answers[i]));
    if (nodes.some(row => !row)) return null;
    const on = K.targets(prompt, sources), rows = nodes.map((row,i) => row.flatMap(node => drawNode(node, answers[i], on(sources[i]))));
    if (rows.some(row => !row.length)) return null;
    const steps = solutionSteps(question);
    (config.actions || sources.map(() => config.action)).forEach((action, i) => {
      if (!rows[i]?.length) return;
      steps.push(writtenStep(action.say, action.write, rows[i]));
    });
    if (!steps.length) return null;
    return answerSpec(question, config.ask, config.given, steps, config.boardAnswer);
  }
  function padAnswer({ question, prompt }, config) {
    const art = answerSvg(question)[0]; if (!art) return null;
    const vb = (art.getAttribute('viewBox') || '0 0 300 180').split(/[ ,]+/u).map(Number), [vx,vy,vw,vh] = vb;
    if (!(vw > 0 && vh > 0)) return null;
    const pad = K.pad(prompt, vw, vh); pad.style.marginTop = '8px'; pad.style.marginBottom = '16px';
    const on = K.targets(prompt, [pad]), map = (x,y) => [x-vx,y-vy], ops=[];
    [...art.querySelectorAll(SHAPES)].forEach(node => ops.push(...drawNode(node, art, on(pad), map)));
    if (!ops.length) return null;
    const steps = solutionSteps(question);
    steps.push(writtenStep(config.say, config.write, ops));
    return answerSpec(question, config.ask, config.given, steps, config.boardAnswer);
  }
  function cutLineOnSource({ question, prompt }, config) {
    const source = prompt.querySelector('svg'), art = answerSvg(question)[0]; if (!source || !art) return null;
    const first = [...art.querySelectorAll('g')].find(g => /translate\(\s*0(?:[, ]+0)?\s*\)/u.test(g.getAttribute('transform') || ''));
    if (!first) return null;
    const old = new Set([...source.querySelectorAll(SHAPES)].map(geometryOnly));
    const candidates = [...first.querySelectorAll(SHAPES)].filter(node => !old.has(geometryOnly(node)));
    const paths = candidates.filter(node => ['path','line','polyline'].includes(node.tagName.toLowerCase()));
    if (!paths.length) return null;
    const on = K.targets(prompt, [source]), ops = paths.flatMap(node => drawNode(node, art, on(source)));
    if (!ops.length) return null;
    const steps = solutionSteps(question); steps.push(writtenStep(config.say, config.write, ops));
    return answerSpec(question, config.ask, config.given, steps, config.boardAnswer);
  }
  function triangleDivision({ question, prompt }) {
    const source = prompt.querySelector('svg'), art = answerSvg(question)[0]; if (!source || !art) return null;
    const sourceVB = (source.getAttribute('viewBox') || '').split(/[ ,]+/u).map(Number), answerVB = (art.getAttribute('viewBox') || '').split(/[ ,]+/u).map(Number);
    if (sourceVB.length !== 4 || answerVB.length !== 4 || sourceVB[2] !== 394 || answerVB[2] !== 298) return null;
    const cuts = [...art.querySelectorAll('path')][1]; if (!cuts) return null;
    const d = mapPath(cuts.getAttribute('d'), (x,y) => [x + 96, y]); if (!d) return null;
    const on = K.targets(prompt, [source]), steps = solutionSteps(question);
    steps.push(writtenStep('세 빈 삼각형에 선을 그려 조건에 맞게 나눠요.', '빈 삼각형에 나누는 선 그리기 (예시)', [K.path(on(source), d, R, { w: 2.4 })]));
    return answerSpec(question, '조건에 맞게 나눈 세 삼각형', ['정삼각형 보기와 세 빈 삼각형'], steps, '나누는 선 그리기 (예시)');
  }
  function insertPadFor(id, cfg) { ORIG[id] = context => padAnswer(context, cfg); }
  function addExact(id, cfg) { ORIG[id] = context => exactOverlay(context, cfg); }

  addExact('4-2s-u5-t1', { ask:'막대그래프와 꺾은선그래프', given:['표의 값','원문 빈 그래프 2개'], actions:[
    {say:'첫 번째 빈 그래프에는 막대를 하나씩 그려요.',write:'표의 각 값에 맞춰 막대그래프 그리기'},
    {say:'두 번째 빈 그래프에는 점을 찍어 선분으로 이어요.',write:'꺾은선그래프 그리기'}
  ], boardAnswer:'막대그래프와 꺾은선그래프 완성'});
  addExact('4-2s-u5-t6', { ask:'누적 적설량 꺾은선그래프', given:['시간대별 적설량 표','원문 그래프의 빈 점'], action:{say:'빠진 시간대의 누적값을 점으로 표시하고 선분으로 이어요.',write:'원문 그래프에 누적 적설량 꺾은선 그리기'}, boardAnswer:'누적 적설량 그래프 완성'});
  addExact('5-2s-u1-t35', { ask:'세 수의 범위를 수직선에 나타내기', given:['각 수를 어림한 자리','원문 수직선 3개'], actions:[
    {say:'첫 번째 수직선에 첫 범위를 표시해요.',write:'첫 번째 수직선에 범위 표시'},
    {say:'두 번째 수직선에도 끝점의 포함 여부를 표시해요.',write:'두 번째 수직선에 범위 표시'},
    {say:'세 번째 수직선에 마지막 범위를 표시해요.',write:'세 번째 수직선에 범위 표시'}
  ], boardAnswer:'세 수직선에 범위를 각각 표시'});
  addExact('5-2s-u3-t46', { ask:'선대칭도형의 빈 부분', given:['원문 모눈의 도형 일부','대칭축'], action:{say:'대칭축의 반대쪽에 대응하는 꼭짓점과 변을 그려요.',write:'선대칭도형의 나머지 부분 그리기'}, boardAnswer:'선대칭도형 완성'});
  addExact('5-2s-u3-t50', { ask:'선대칭도형이 되게 더 찍을 점', given:['원문 모눈의 점 7개'], action:{say:'대칭이 되도록 점 하나와 대칭축을 표시해요.',write:'알맞은 점과 대칭축 그리기'}, boardAnswer:'점 하나와 대칭축 표시 (예시)'});
  addExact('5-2s-u3-t52', { ask:'대칭축 ㄱㄴ에 대한 도형의 나머지 반쪽', given:['대각선 대칭축','원문 모눈의 도형 일부'], action:{say:'대칭축 반대쪽에 대응점을 찍고 변을 이어요.',write:'대칭축 반대쪽에 대응 도형 그리기'}, boardAnswer:'선대칭도형 완성'});
  addExact('5-2s-u3-t67', { ask:'넓이가 조건에 맞는 점대칭도형', given:['대칭의 중심 ㅇ','원문 모눈의 점'], action:{say:'대칭의 중심을 기준으로 짝이 되는 점을 골라 이어요.',write:'점대칭도형 그리기 (예시)'}, boardAnswer:'점대칭도형 완성 (예시)'});
  addExact('5-2s-u3-t68', { ask:'점대칭도형의 대칭의 중심', given:['점대칭도형','원문 모눈'], action:{say:'서로 대응하는 점끼리 이은 선분이 만나는 점을 표시해요.',write:'대칭의 중심 표시'}, boardAnswer:'대칭의 중심 표시'});
  addExact('5-2s-u3-t69', { ask:'두 점을 중심으로 차례로 옮긴 도형', given:['원래 사각형','두 대칭의 중심'], action:{say:'첫 번째 중심으로 옮긴 뒤 두 번째 중심으로 다시 옮겨요.',write:'첫 번째와 두 번째 위치에 도형 그리기'}, boardAnswer:'두 번 점대칭한 도형 그리기'});
  addExact('5-2s-u3-t73', { ask:'두 도형의 대칭의 중심', given:['점대칭의 위치에 있는 두 도형','원문 모눈'], action:{say:'대응점끼리 이은 선분이 만나는 점을 찾아요.',write:'대칭의 중심 점 ㅇ 표시'}, boardAnswer:'대칭의 중심 표시'});

  ORIG['4-2s-u2-t15'] = ORIG['4-2-u2-t2-8'] = triangleDivision;
  insertPadFor('4-2s-u6-t23', {ask:'정다각형 세 종류로 덮은 모양',given:['정다각형의 종류와 한 변의 길이'],say:'조건을 만족하는 한 가지 타일 무늬를 예시로 그려요.',write:'정삼각형·정사각형·정육각형으로 덮기 (예시)',boardAnswer:'정다각형 타일 무늬 (예시)'});
  insertPadFor('4-2s-u6-t36', {ask:'칠교 조각으로 만든 정사각형',given:['도형판의 일곱 조각'],say:'정답 그림의 다섯 조각을 빈 곳에 모양과 방향을 맞춰 그려요.',write:'칠교 조각으로 정사각형 그리기 (예시)',boardAnswer:'칠교 정사각형 (예시)'});
  insertPadFor('4-2-u6-t4-3', {ask:'칠교 조각으로 만든 정사각형',given:['도형판의 조각'],say:'정답 그림의 다섯 조각을 빈 곳에 모양과 방향을 맞춰 그려요.',write:'칠교 조각으로 정사각형 그리기 (예시)',boardAnswer:'칠교 정사각형 (예시)'});
  insertPadFor('4-2s-u6-t40', {ask:'칠교 조각 다섯 개로 만든 직사각형',given:['도형판 7조각'],say:'정답 예시의 조각 다섯 개를 이어 빈 곳에 그려요.',write:'칠교 직사각형 그리기 (예시)',boardAnswer:'칠교 직사각형 (예시)'});
  insertPadFor('4-2s-u6-t43', {ask:'칠교 조각 3개와 4개로 만든 정사각형',given:['도형판의 일곱 조각'],say:'두 정사각형을 답 그림처럼 각각 예시로 그려요.',write:'3조각·4조각 정사각형 그리기 (예시)',boardAnswer:'두 정사각형 그리기 (예시)'});
  insertPadFor('4-2-u6-t4-8', {ask:'칠교 조각 3개와 4개로 만든 정사각형',given:['도형판의 일곱 조각'],say:'두 정사각형을 답 그림처럼 각각 예시로 그려요.',write:'3조각·4조각 정사각형 그리기 (예시)',boardAnswer:'두 정사각형 그리기 (예시)'});
  insertPadFor('5-2s-u3-t59', {ask:'자른 뒤 펼친 종이 모양',given:['접은 정사각형 종이','잘라 낸 부분'],say:'남은 종이를 펼친 모양을 새 그림판에 그대로 그려요.',write:'남은 종이 모양 그리기',boardAnswer:'남은 종이 모양 그리기'});
  const CUT = {ask:'원래 도형을 잘라 정사각형으로 만드는 선',given:['문제의 원문 모눈 도형'],say:'정답 예시에서 자르는 선을 원래 모눈 도형에 그대로 옮겨 그려요.',write:'원문 모눈에 자르는 선 그리기 (예시)',boardAnswer:'원문 모눈에 자르는 선 표시 (예시)'};
  ['4-2s-u6-t34','4-2s-u6-t44','4-2-u6-t4','4-2-u6-t4-11','4-2-u6-t4-10','4-2-u6-t4-4'].forEach(id => { ORIG[id] = context => cutLineOnSource(context, CUT); });
})(window);
