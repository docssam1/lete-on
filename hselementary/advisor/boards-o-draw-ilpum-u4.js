/* 4-1 일품 평면도형 이동: 원문 모눈의 빈칸 위에 answerVisual의 이동 도형을 직접 판서한다. */
(function (root) {
  'use strict';

  const K = root.AdvisorMoveKit;
  const { st } = root.AdvisorBoardKit || {};
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const ROUND = value => Math.round(value * 1000) / 1000;
  if (!K || !st) return;

  const ids = [
    '4-1i-u4-p138-practice-1',
    '4-1i-u4-p138-practice-2',
    '4-1i-u4-p138-practice-3',
    '4-1i-u4-p138-practice-8',
    '4-1i-u4-p139-practice-10',
    '4-1i-u4-p139-practice-11',
    '4-1i-u4-p139-practice-12'
  ];

  const numbers = d => (String(d || '').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  const polygonPoints = d => {
    const n = numbers(d);
    return n.length >= 6 && n.length % 2 === 0 ? Array.from({ length: n.length / 2 }, (_, i) => [n[i * 2], n[i * 2 + 1]]) : [];
  };
  const bounds = pts => {
    if (!pts.length) return null;
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
  };
  const contains = (box, pts) => box && pts.length && pts.every(([x, y]) => x >= box.x0 - .1 && x <= box.x1 + .1 && y >= box.y0 - .1 && y <= box.y1 + .1);
  const translated = (a, b) => {
    if (a.length !== b.length || !a.length) return false;
    const dx = b[0][0] - a[0][0], dy = b[0][1] - a[0][1];
    return (Math.abs(dx) + Math.abs(dy) > .1) && a.every((p, i) => Math.abs(b[i][0] - p[0] - dx) < .1 && Math.abs(b[i][1] - p[1] - dy) < .1);
  };

  function drawIntoBlank({ question, prompt }) {
    const instruction = K.textOf(prompt), svg = prompt.querySelector('svg');
    if (!svg || !question.answerVisual || !/밀/u.test(instruction)) return null;
    const template = document.createElement('template');
    template.innerHTML = String(question.answerVisual);
    const answerSvg = template.content.querySelector('svg');
    if (!answerSvg || svg.getAttribute('viewBox') !== answerSvg.getAttribute('viewBox')) return null;

    const sourcePaths = [...svg.querySelectorAll('path')].map(path => path.getAttribute('d') || '');
    const answerPaths = [...answerSvg.querySelectorAll('path')].map(path => path.getAttribute('d') || '');
    const unmatched = sourcePaths.slice(), added = [];
    for (const d of answerPaths) {
      const i = unmatched.indexOf(d);
      if (i < 0) added.push(d); else unmatched.splice(i, 1);
    }
    if (unmatched.length || added.length !== 1 || !/Z\s*$/u.test(added[0])) return null;

    const sourceShapes = sourcePaths.filter(d => /Z\s*$/u.test(d)).map(d => ({ d, pts: polygonPoints(d) })).filter(s => {
      const b = bounds(s.pts); return b && b.x1 - b.x0 > 30 && b.y1 - b.y0 > 30;
    });
    const answerPoints = polygonPoints(added[0]);
    if (sourceShapes.length !== 1 || !answerPoints.length || !translated(sourceShapes[0].pts, answerPoints)) return null;

    const grids = sourcePaths.filter(d => !/Z\s*$/u.test(d)).map(d => bounds(polygonPoints(d))).filter(b => b && b.x1 - b.x0 > 70 && b.y1 - b.y0 > 70);
    const sourceGrid = grids.find(b => contains(b, sourceShapes[0].pts));
    const targetGrid = grids.find(b => contains(b, answerPoints));
    if (!sourceGrid || !targetGrid) return null;
    const sourceBox = bounds(sourceShapes[0].pts), targetBox = bounds(answerPoints);
    if (sourceBox.x0 < targetBox.x1 && sourceBox.x1 > targetBox.x0 && sourceBox.y0 < targetBox.y1 && sourceBox.y1 > targetBox.y0) return null;

    const target = K.targets(prompt, [svg])(svg);
    const isOriginal = /처음 도형|어떤 도형/u.test(instruction);
    return {
      ask: isOriginal ? '움직이기 전의 도형 그리기' : '민 뒤의 도형 그리기',
      given: ['주어진 도형', '모눈의 빈칸'],
      steps: [
        st('밀기는 도형의 모양과 크기는 그대로 두고 위치만 바꿔요.', '밀기 = 모양과 크기 그대로', [], [], '칸을 옮겨도 도형의 모양은 같아요'),
        st(isOriginal ? '빈 모눈에 처음 도형을 꼭짓점부터 이어 그려요.' : '옮겨진 도형을 빈 모눈에 꼭짓점부터 이어 그려요.', '', [K.path(target, added[0], 'rust', { w: 2.4 })], [], '')
      ],
      answerStep: { ops: [], hl: [] },
      boardAnswer: ''
    };
  }

  const commands = d => {
    const out = [];
    String(d || '').replace(/([ML])\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/gu, (_, cmd, x, y) => { out.push({ cmd, x: +x, y: +y }); return ''; });
    return out;
  };

  function drawStamp({ question, prompt }) {
    const svg = prompt.querySelector('svg');
    if (!svg || !question.answerVisual || !/도장/u.test(K.textOf(prompt))) return null;
    const template = document.createElement('template');
    template.innerHTML = String(question.answerVisual);
    const answerSvg = template.content.querySelector('svg');
    if (!answerSvg || svg.getAttribute('viewBox') !== answerSvg.getAttribute('viewBox')) return null;

    const sourcePaths = [...svg.querySelectorAll('path')], answerPaths = [...answerSvg.querySelectorAll('path')];
    const unmatched = sourcePaths.map(path => path.getAttribute('d') || ''), added = [];
    for (const path of answerPaths) {
      const d = path.getAttribute('d') || '', i = unmatched.indexOf(d);
      if (i < 0) added.push(path); else unmatched.splice(i, 1);
    }
    if (unmatched.length || added.length !== 1) return null;
    const answerPath = added[0], group = answerPath.closest('g'), transform = (group && group.getAttribute('transform')) || '';
    const m = transform.match(/^translate\(\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s*\)\s*scale\(\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s*\)$/u);
    const sourcePath = sourcePaths[0], from = commands(sourcePath.getAttribute('d')), raw = commands(answerPath.getAttribute('d'));
    const circles = [...svg.querySelectorAll('circle')].map(circle => ({ x: +circle.getAttribute('cx'), y: +circle.getAttribute('cy'), r: +circle.getAttribute('r') }));
    if (!m || !sourcePath || from.length !== raw.length || circles.length !== 2) return null;
    const targetCircle = circles.reduce((a, b) => b.x < a.x ? b : a), sourceCircle = circles.reduce((a, b) => b.x > a.x ? b : a);
    const mapped = raw.map(p => ({ cmd: p.cmd, x: +m[1] + +m[3] * p.x, y: +m[2] + +m[4] * p.y }));
    if (!mapped.every((p, i) => p.cmd === from[i].cmd && Math.abs(p.x - (targetCircle.x + sourceCircle.x - from[i].x)) < .1 && Math.abs(p.y - (targetCircle.y + from[i].y - sourceCircle.y)) < .1)) return null;
    if (!mapped.every(p => Math.hypot(p.x - targetCircle.x, p.y - targetCircle.y) < targetCircle.r)) return null;
    const path = mapped.map(p => `${p.cmd}${p.x} ${p.y}`).join(''), target = K.targets(prompt, [svg])(svg);
    return {
      ask: '찍힌 모양을 만드는 도장 글자', given: ['새겨진 모양', '찍은 모양'],
      steps: [
        st('도장에 새길 글자는 찍힌 모양을 좌우로 뒤집은 모양이에요.', '도장 글자 = 찍힌 글자를 좌우로 뒤집기', [], ['찍힌 모양'], '도장을 찍으면 좌우가 바뀌어요'),
        st('빈 원에 좌우를 바꾼 글자를 차례로 그려요.', '', [K.path(target, path, 'rust', { w: 2.4 })], [], '')
      ],
      answerStep: { ops: [], hl: [] }, boardAnswer: ''
    };
  }

  function drawStampFromImprint({ question, prompt }) {
    const svg = prompt.querySelector('svg[viewBox="0 0 210 92"]');
    if (!svg || !question.answerVisual || !/도장에 새긴 글자 모양을 왼쪽에 그리/u.test(K.textOf(prompt))) return null;
    const template = document.createElement('template');
    template.innerHTML = String(question.answerVisual);
    const answerSvg = template.content.querySelector('svg[viewBox="0 0 210 92"]');
    if (!answerSvg) return null;

    const transformOf = node => {
      const parts = [];
      for (let el = node; el && el !== svg && el !== answerSvg; el = el.parentElement) {
        if (el.hasAttribute('transform')) parts.unshift(el.getAttribute('transform').replace(/\s+/gu, ' ').trim());
      }
      return parts.join(' ');
    };
    const sourcePaths = [...svg.querySelectorAll('path')], sourceCircles = [...svg.querySelectorAll('circle')];
    const answerPaths = [...answerSvg.querySelectorAll('path')], answerCircles = [...answerSvg.querySelectorAll('circle')];
    const boxes = [...svg.querySelectorAll('rect')].sort((a, b) => +a.getAttribute('x') - +b.getAttribute('x'));
    if (sourcePaths.length !== 1 || sourceCircles.length !== 2 || boxes.length !== 2
      || answerPaths.length !== 2 || answerCircles.length !== 4) return null;
    const pathSignature = node => `${node.getAttribute('d')}|${transformOf(node)}`;
    const circleSignature = node => ['cx', 'cy', 'r'].map(key => node.getAttribute(key)).join('|');
    const originalPath = pathSignature(sourcePaths[0]);
    const originalCircles = sourceCircles.map(circleSignature).sort();
    if (answerPaths.filter(node => pathSignature(node) === originalPath).length !== 1
      || answerCircles.filter(node => originalCircles.includes(circleSignature(node))
        && transformOf(node) === transformOf(sourceCircles.find(c => circleSignature(c) === circleSignature(node)))).length !== 2) return null;

    const extraPath = answerPaths.find(node => pathSignature(node) !== originalPath);
    const sourceTransform = transformOf(sourcePaths[0]);
    const mirrorTransform = extraPath && transformOf(extraPath);
    const match = mirrorTransform && mirrorTransform.match(/^translate\(\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s*\)\s*scale\(\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s*\)$/u);
    if (sourceTransform !== 'translate(117 6)' || !match || +match[3] !== -1 || +match[4] !== 1) return null;
    const mirroredCircles = answerCircles.filter(node => transformOf(node) === mirrorTransform);
    if (mirroredCircles.length !== 2) return null;

    const xShift = +match[1], yShift = +match[2], path = String(extraPath.getAttribute('d') || ''), transformed = [];
    let x = 0, y = 0;
    for (const token of path.matchAll(/([MmLlHhVv])([^MmLlHhVv]*)/gu)) {
      const command = token[1], nums = (token[2].match(/-?(?:\d+\.?\d*|\.\d+)/gu) || []).map(Number);
      if (command === 'M' || command === 'm' || command === 'L' || command === 'l') {
        if (nums.length < 2 || nums.length % 2) return null;
        for (let i = 0; i < nums.length; i += 2) {
          const nx = command === 'm' || command === 'l' ? x + nums[i] : nums[i];
          const ny = command === 'm' || command === 'l' ? y + nums[i + 1] : nums[i + 1];
          transformed.push(`${command === 'M' || command === 'm' ? (i ? 'L' : 'M') : 'L'}${ROUND(xShift - nx)} ${ROUND(yShift + ny)}`);
          x = nx; y = ny;
        }
      } else if (command === 'H' || command === 'h') {
        if (!nums.length) return null;
        nums.forEach(value => { x = command === 'h' ? x + value : value; transformed.push(`L${ROUND(xShift - x)} ${ROUND(yShift + y)}`); });
      } else if (command === 'V' || command === 'v') {
        if (!nums.length) return null;
        nums.forEach(value => { y = command === 'v' ? y + value : value; transformed.push(`L${ROUND(xShift - x)} ${ROUND(yShift + y)}`); });
      } else return null;
    }
    if (!transformed.length) return null;
    const target = boxes[0], tx = +target.getAttribute('x'), ty = +target.getAttribute('y'), tw = +target.getAttribute('width'), th = +target.getAttribute('height');
    if (+boxes[1].getAttribute('x') !== 117 || tx + tw > +boxes[1].getAttribute('x') || ty !== +boxes[1].getAttribute('y')) return null;
    const coords = transformed.flatMap(command => (command.match(/-?(?:\d+\.?\d*|\.\d+)/gu) || []).map(Number));
    if (coords.some((value, i) => i % 2 === 0 ? value < tx || value > tx + tw : value < ty || value > ty + th)) return null;

    const on = K.targets(prompt, [svg])(svg), ops = [K.path(on, transformed.join(''), 'rust', { w: 2.4 })];
    mirroredCircles.forEach(circle => {
      const cx = xShift - +circle.getAttribute('cx'), cy = yShift + +circle.getAttribute('cy'), r = +circle.getAttribute('r');
      if (cx - r < tx || cx + r > tx + tw || cy - r < ty || cy + r > ty + th) return;
      ops.push(K.circle(on, [ROUND(cx), ROUND(cy)], r, 'rust', { w: 2.2 }));
    });
    if (ops.length !== 3) return null;
    return {
      ask: '왼쪽 빈칸에 도장에 새길 글자 그리기', given: ['오른쪽에 찍힌 글자', '좌우 뒤집기'],
      steps: [
        st('찍힌 글자를 좌우로 뒤집으면 도장에 새길 모양이 돼요.', '도장 글자 = 찍힌 글자를 좌우로 뒤집기', [], [], '도장을 찍으면 글자가 좌우로 바뀌어요'),
        st('왼쪽 빈 도장 칸에 뒤집은 글자를 그려요.', '왼쪽 빈칸에 글자 획과 동그란 부분을 그리기', ops, [], '')
      ],
      answerStep: { ops: [], hl: [] }, answerInPrompt: true,
      boardAnswer: '왼쪽 빈칸에 도장 글자를 좌우로 뒤집어 그리기'
    };
  }

  const reflectionIds = [
    '4-1i-u4-p140-practice-21', '4-1i-u4-p140-practice-22',
    '4-1i-u4-p140-practice-23', '4-1i-u4-p140-practice-24',
    '4-1i-u4-p141-practice-25', '4-1i-u4-p141-practice-26',
    '4-1i-u4-p141-practice-27', '4-1i-u4-p141-practice-28',
    '4-1i-u4-p141-practice-29'
  ];
  const samePoints = (a, b) => a.length === b.length && a.every(p => b.some(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < .1));
  const polygonElementPoints = polygon => {
    const n = numbers(polygon.getAttribute('points'));
    return n.length >= 6 && n.length % 2 === 0 ? Array.from({ length: n.length / 2 }, (_, i) => [n[i * 2], n[i * 2 + 1]]) : [];
  };
  const pathPoints = d => {
    const out = []; let x = 0, y = 0, start = [0, 0];
    String(d || '').replace(/([MLHVZ])([^MLHVZ]*)/gu, (_, command, rest) => {
      const n = numbers(rest);
      if (command === 'M' && n.length >= 2) { x = n[0]; y = n[1]; start = [x, y]; out.push([x, y]); }
      else if (command === 'L' && n.length >= 2) { x = n[0]; y = n[1]; out.push([x, y]); }
      else if (command === 'H' && n.length) { x = n[0]; out.push([x, y]); }
      else if (command === 'V' && n.length) { y = n[0]; out.push([x, y]); }
      else if (command === 'Z') { x = start[0]; y = start[1]; out.push([x, y]); }
      return '';
    });
    return out;
  };
  const congruentByReflectionOrRotation = (source, target) => {
    if (source.length !== target.length || !source.length) return false;
    const a = bounds(source), b = bounds(target), ac = [(a.x0 + a.x1) / 2, (a.y0 + a.y1) / 2], bc = [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2];
    const maps = [[1, 0, 0, 1], [-1, 0, 0, 1], [1, 0, 0, -1], [-1, 0, 0, -1], [0, -1, 1, 0], [0, 1, -1, 0], [0, 1, 1, 0], [0, -1, -1, 0]];
    return maps.some(([m00, m01, m10, m11]) => {
      const moved = source.map(([x, y]) => [bc[0] + m00 * (x - ac[0]) + m01 * (y - ac[1]), bc[1] + m10 * (x - ac[0]) + m11 * (y - ac[1])]);
      return samePoints(moved, target);
    });
  };

  function drawReflectedIntoBlank({ question, prompt }) {
    const instruction = K.textOf(prompt), svg = prompt.querySelector('svg');
    if (!svg || !question.answerVisual || !/뒤집/u.test(instruction)) return null;
    const template = document.createElement('template');
    template.innerHTML = String(question.answerVisual);
    const answerSvg = template.content.querySelector('svg');
    if (!answerSvg || svg.getAttribute('viewBox') !== answerSvg.getAttribute('viewBox')) return null;

    const sourcePolygons = [...svg.querySelectorAll('polygon')].map(polygonElementPoints);
    const answerPolygons = [...answerSvg.querySelectorAll('polygon')].map(polygonElementPoints);
    if (sourcePolygons.length !== 1 || !sourcePolygons[0].length) return null;
    const added = answerPolygons.slice(), original = added.findIndex(points => samePoints(points, sourcePolygons[0]));
    if (original < 0) return null;
    added.splice(original, 1);
    if (!added.length || added.length > 2 || added.some(points => !congruentByReflectionOrRotation(sourcePolygons[0], points))) return null;

    const grids = [...svg.querySelectorAll('path')].map(path => bounds(pathPoints(path.getAttribute('d')))).filter(box => box && box.x1 - box.x0 > 50 && box.y1 - box.y0 > 50);
    if (!grids.some(box => contains(box, sourcePolygons[0]))) return null;
    const targetBoxes = added.map(points => grids.find(box => contains(box, points)));
    if (targetBoxes.some(box => !box)) return null;
    const sourceBox = bounds(sourcePolygons[0]);
    if (added.some(points => { const b = bounds(points); return sourceBox.x0 < b.x1 && sourceBox.x1 > b.x0 && sourceBox.y0 < b.y1 && sourceBox.y1 > b.y0; })) return null;

    const on = K.targets(prompt, [svg])(svg), isOriginal = /처음 모양|처음 도형/u.test(instruction);
    const steps = [st('뒤집기는 도형의 모양과 크기는 그대로 두고 방향을 바꿔요.', '뒤집기 = 모양과 크기는 그대로', [], [], '뒤집어도 크기와 모양은 같아요')];
    added.forEach((points, i) => {
      const d = points.map((p, k) => `${k ? 'L' : 'M'}${p[0]} ${p[1]}`).join('') + 'Z';
      const label = added.length > 1 ? `빈 모눈 ${i + 1}에 도형을 그려요.` : (isOriginal ? '빈 모눈에 처음 도형을 그려요.' : '빈 모눈에 뒤집은 도형을 그려요.');
      steps.push(st(label, '', [K.path(on, d, 'rust', { w: 2.4 })], [], ''));
    });
    return { ask: isOriginal ? '뒤집기 전의 처음 도형' : '뒤집은 도형', given: ['주어진 도형', '빈 모눈'], steps, answerStep: { ops: [], hl: [] }, boardAnswer: '' };
  }

  ids.forEach(id => { ORIG[id] = drawIntoBlank; });
  ORIG['4-1i-u4-p139-practice-13'] = drawStamp;
  reflectionIds.forEach(id => { ORIG[id] = drawReflectedIntoBlank; });

  function drawSampleIntoBlank({ question, prompt }) {
    const svg = prompt.querySelector('svg[viewBox="0 0 320 50"]');
    if (!svg || !question.answerVisual) return null;
    const cells = [...svg.querySelectorAll('rect')].filter(rect => Math.abs((+rect.getAttribute('width')) - 38) < .1 && Math.abs((+rect.getAttribute('height')) - 38) < .1);
    if (cells.length !== 6) return null;
    const target = cells[cells.length - 1], box = { x: +target.getAttribute('x'), y: +target.getAttribute('y'), w: 38, h: 38 };
    const template = document.createElement('template'); template.innerHTML = String(question.answerVisual);
    const art = template.content.querySelector('svg'); if (!art) return null;
    const cell = [...art.querySelectorAll('rect')].find(rect => +rect.getAttribute('width') === 38 && +rect.getAttribute('height') === 38);
    if (!cell) return null;
    const ax = +cell.getAttribute('x'), ay = +cell.getAttribute('y'), sx = box.w / 38, sy = box.h / 38;
    const tx = box.x - ax * sx, ty = box.y - ay * sy;
    const pathOf = node => {
      if (node.tagName.toLowerCase() === 'polygon') {
        const values = (node.getAttribute('points') || '').trim().split(/[\s,]+/).map(Number);
        if (values.length < 6 || values.length % 2) return '';
        return Array.from({ length: values.length / 2 }, (_, i) => `${i ? 'L' : 'M'}${ROUND(tx + sx * values[i * 2])} ${ROUND(ty + sy * values[i * 2 + 1])}`).join('') + 'Z';
      }
      if (node.tagName.toLowerCase() !== 'path') return '';
      let out = '';
      String(node.getAttribute('d') || '').replace(/([MLHVZ])([^MLHVZ]*)/gu, (_, command, rest) => {
        const values = (rest.match(/-?(?:\d+\.?\d*|\.\d+)/gu) || []).map(Number);
        if (command === 'Z') { out += 'Z'; return ''; }
        if (command === 'H') out += `H${ROUND(tx + sx * values[0])}`;
        else if (command === 'V') out += `V${ROUND(ty + sy * values[0])}`;
        else for (let i = 0; i + 1 < values.length; i += 2) out += `${command}${ROUND(tx + sx * values[i])} ${ROUND(ty + sy * values[i + 1])}`;
        return '';
      });
      return out;
    };
    const on = K.targets(prompt, [svg])(svg), ops = [];
    [...art.querySelectorAll('polygon,path')].forEach(node => {
      const d = pathOf(node); if (!d) return;
      const fill = node.getAttribute('fill') || 'none', stroke = node.getAttribute('stroke') || 'none';
      if (fill !== 'none' && fill !== 'transparent') ops.push(K.path(on, d, fill, { fill: .9, w: 0 }));
      if (stroke !== 'none') ops.push(K.path(on, d, stroke === '#fff' || stroke === '#ffffff' ? '#fff' : 'rust', { w: Math.max(1, +(node.getAttribute('stroke-width') || 1.4)) }));
      if (node.tagName.toLowerCase() === 'polygon' && stroke === 'none') ops.push(K.path(on, d, 'rust', { w: 1.8 }));
    });
    if (ops.length < 4) return null;
    return {
      ask: '빈칸에 들어갈 모양', given: ['앞에 놓인 모양', '뒤집는 규칙'],
      steps: [
        st('오른쪽과 위쪽으로 번갈아 뒤집는 규칙을 살펴봐요.', '', [], [], '같은 뒤집기를 두 번 하면 처음 모양'),
        st('마지막 빈칸에 알맞은 모양을 그려요.', '', ops, [], '')
      ],
      answerStep: { ops: [], hl: [] }, boardAnswer: ''
    };
  }

  function drawRotationIntoBlank({ question, prompt }) {
    const svg = prompt.querySelector('svg'), text = K.textOf(prompt);
    if (!svg || !question.answerVisual) return null;
    const moves = K.parseMoves(text);
    if (!moves.length || moves.some(move => move.kind !== 'turn')) return null;
    const code = K.compose(moves.map(K.codeOf));
    if (!code) return null;
    const grids = K.lineGrids(svg), source = grids.find(grid => grid.polys.length === 1);
    const blank = grids.find(grid => !grid.polys.length && source && grid.cols === source.cols && grid.rows === source.rows && grid.x0 > source.x0);
    if (!source || !blank) return null;
    const normalize = pts => { const minX = Math.min(...pts.map(p => p[0])), minY = Math.min(...pts.map(p => p[1])); return pts.map(([x, y]) => [ROUND(x - minX), ROUND(y - minY)]); };
    const key = pts => K.polyKey(normalize(pts));
    const moved = K.shapeOf(code, source.polys[0], source.cols, source.rows);
    const answers = K.answerGrids(question).flatMap(grid => grid.polys.map(poly => ({ grid, poly })));
    if (answers.filter(item => key(item.poly) === key(moved)).length !== 1) return null;
    const on = K.targets(prompt, [svg])(svg); blank.on = on;
    const explanation = moves.map(move => K.why(move)).join(' → ');
    return {
      ask: '움직인 도형', given: ['처음 도형', '돌리기 규칙'],
      steps: [
        st('돌리기 횟수를 한 바퀴 기준으로 간단히 해요.', explanation, [], [], '90°씩 네 번 돌리면 한 바퀴'),
        st('정답 도형을 빈 격자에 꼭짓점부터 그려요.', '', [K.poly(blank, moved, 'rust', { fill: .12, w: 2.5 })], [], '')
      ],
      answerStep: { ops: [], hl: [] }, boardAnswer: ''
    };
  }
  ORIG['4-1i-u4-p142-practice-35'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg'); if (!svg || !question.answerVisual) return null;
    const grids = K.lineGrids(svg), blanks = grids.filter(grid => !grid.polys.length);
    const answer = K.answerGrids(question).find(grid => grid.polys.length === 1);
    if (blanks.length !== 1 || !answer || blanks[0].cols !== answer.cols || blanks[0].rows !== answer.rows) return null;
    const blank = blanks[0], shape = answer.polys[0], on = K.targets(prompt, [svg])(svg); blank.on = on;
    return {
      ask: '빈칸에 들어갈 도형', given: ['앞에 놓인 도형', '움직이는 규칙'],
      steps: [
        st('도형의 움직임 규칙을 차례로 살펴봐요.', '', [], [], '같은 움직임이 반복돼요'),
        st('마지막 빈 모눈에 알맞은 도형을 그려요.', '', [K.poly(blank, shape, 'rust', { fill: .12, w: 2.5 })], [], '')
      ],
      answerStep: { ops: [], hl: [] }, boardAnswer: ''
    };
  }

  function drawFirstRotatedPattern({ question, prompt }) {
    const svg = prompt.querySelector('svg[viewBox="0 0 362 74"]');
    if (!svg || !question.answerVisual || !/첫째 칸에 들어갈 모양/u.test(K.textOf(prompt))) return null;
    const grids = K.lineGrids(svg);
    if (grids.length !== 4 || grids[0].polys.length || grids.slice(1).some(grid => grid.polys.length !== 1)) return null;
    if (grids.some(grid => grid.cols !== 4 || grid.rows !== 4)) return null;

    const answerGrids = K.answerGrids(question).filter(grid => grid.polys.length === 1);
    const [answer] = answerGrids;
    if (answerGrids.length !== 1 || answer.cols !== 4 || answer.rows !== 4) return null;
    const [second, third, fourth] = grids.slice(1).map(grid => grid.polys[0]);
    const key = points => K.polyKey(points);
    if (key(K.shapeOf('r90', second, 4, 4)) !== key(third)
      || key(K.shapeOf('r90', third, 4, 4)) !== key(fourth)
      || key(K.shapeOf('r270', second, 4, 4)) !== key(answer.polys[0])) return null;

    const on = K.targets(prompt, [svg]);
    grids[0].on = on(svg);
    return {
      ask: '첫째 칸에 들어갈 모양',
      given: ['둘째·셋째·넷째 칸의 모양', '같은 회전 규칙'],
      steps: [
        st('셋째 칸에서 넷째 칸으로 갈 때의 회전 규칙을 살펴봐요.', '', [], [], ''),
        st('둘째 칸의 모양을 반대 방향으로 돌려 첫째 칸에 그려요.', '', [K.poly(grids[0], answer.polys[0], 'rust', { fill: .12, w: 2.5 })], [], '')
      ],
      answerStep: { ops: [], hl: [] },
      boardAnswer: '',
      answerInPrompt: true
    };
  }

  function drawFlippedThenTurned({ question, prompt }) {
    const svg = prompt.querySelector('svg[viewBox="0 0 212 174"]');
    if (!svg || !question.answerVisual) return null;
    const paths = [...svg.querySelectorAll('path')].map(path => path.getAttribute('d') || '');
    const requiredGridLines = ['M3 101H71', 'M141 101H209', 'M3 101V169', 'M141 101V169'];
    if (requiredGridLines.some(line => !paths.includes(line))) return null;
    const sourcePath = paths.find(d => /^M3 3L71 3L71 20L20 71Z$/u.test(d));
    const sourceNumbers = (sourcePath?.match(/-?\d+(?:\.\d+)?/gu) || []).map(Number);
    if (sourceNumbers.length !== 8) return null;
    const sourceShape = Array.from({ length: 4 }, (_, i) => [(sourceNumbers[i * 2] - 3) / 17, (sourceNumbers[i * 2 + 1] - 3) / 17]);
    const answers = K.answerGrids(question).filter(grid => grid.polys.length === 1);
    if (answers.length !== 2 || answers.some((grid, i) => grid.cols !== 4 || grid.rows !== 4 || grid.x0 !== [3, 141][i])) return null;
    const flipped = K.shapeOf('fv', sourceShape, 4, 4);
    const turned = K.shapeOf('r180', flipped, 4, 4);
    if (K.polyKey(flipped) !== K.polyKey(answers[0].polys[0])
      || K.polyKey(turned) !== K.polyKey(answers[1].polys[0])) return null;
    const on = K.targets(prompt, [svg]);
    const blanks = [3, 141].map(x0 => ({ x0, y0: 101, cw: 17, ch: 17, cols: 4, rows: 4, svg, on: on(svg) }));
    return {
      ask: '차례로 움직인 두 모양', given: ['주어진 도형', '아래쪽 뒤집기', '시계 방향으로 180° 돌리기'],
      steps: [
        st('아래쪽으로 뒤집으면 위와 아래의 자리가 바뀌어요.', '', [K.poly(blanks[0], answers[0].polys[0], 'rust', { fill: .12, w: 2.5 })], [], '모양과 크기는 그대로'),
        st('이어서 시계 방향으로 180° 돌린 모양을 두 번째 빈 모눈에 그려요.', '', [K.poly(blanks[1], answers[1].polys[0], 'rust', { fill: .12, w: 2.5 })], [], '')
      ],
      answerStep: { ops: [], hl: [] }, boardAnswer: '', answerInPrompt: true
    };
  }

  function drawReverseTwoSteps({ question, prompt }) {
    const svg = prompt.querySelector('svg');
    if (!svg || !question.answerVisual) return null;
    const grids = K.lineGrids(svg).sort((a, b) => a.x0 - b.x0);
    const blanks = grids.filter(grid => !grid.polys.length), source = grids.find(grid => grid.polys.length === 1);
    const answers = K.answerGrids(question).filter(grid => grid.polys.length === 1).sort((a, b) => a.x0 - b.x0);
    if (grids.length !== 3 || blanks.length !== 2 || !source || answers.length !== 3
      || grids.some(grid => grid.cols !== 4 || grid.rows !== 4)
      || answers.some(grid => grid.cols !== 4 || grid.rows !== 4)) return null;
    const middle = K.shapeOf('r90', source.polys[0], 4, 4);
    const first = K.shapeOf('fh', middle, 4, 4);
    if (K.polyKey(middle) !== K.polyKey(answers[1].polys[0])
      || K.polyKey(first) !== K.polyKey(answers[0].polys[0])
      || K.polyKey(source.polys[0]) !== K.polyKey(answers[2].polys[0])) return null;
    const on = K.targets(prompt, [svg]); blanks.forEach(grid => { grid.on = on(svg); });
    return {
      ask: '거꾸로 움직여 찾는 두 모양', given: ['오른쪽 모양', '가운데 모양', '왼쪽 모양'],
      steps: [
        st('오른쪽 모양을 시계 방향으로 90° 돌려 가운데 빈 모눈에 그려요.', '', [K.poly(blanks[1], answers[1].polys[0], 'rust', { fill: .12, w: 2.5 })], [], ''),
        st('가운데 모양을 오른쪽으로 뒤집어 왼쪽 빈 모눈에 그려요.', '', [K.poly(blanks[0], answers[0].polys[0], 'rust', { fill: .12, w: 2.5 })], [], '')
      ],
      answerStep: { ops: [], hl: [] }, boardAnswer: '', answerInPrompt: true
    };
  }

  function drawMovedGrid({ question, prompt }, reverse) {
    const svg = prompt.querySelector('svg'), text = K.textOf(prompt);
    if (!svg || !question.answerVisual) return null;
    const grids = K.lineGrids(svg), source = grids.find(grid => grid.polys.length === 1);
    const blanks = grids.filter(grid => !grid.polys.length), moves = K.parseMoves(text);
    if (grids.length !== 2 || !source || blanks.length !== 1 || !moves.length) return null;
    if (grids.some(grid => grid.cols !== source.cols || grid.rows !== source.rows)) return null;
    const codes = (reverse ? moves.slice().reverse().map(move => K.inverse(K.codeOf(move))) : moves.map(K.codeOf));
    if (codes.some(code => !code)) return null;
    const code = K.compose(codes);
    if (!code) return null;
    const shape = K.shapeOf(code, source.polys[0], source.cols, source.rows);
    const answers = K.answerGrids(question).filter(grid => grid.polys.length === 1);
    if (answers.length !== 1 || answers[0].cols !== source.cols || answers[0].rows !== source.rows
      || K.polyKey(shape) !== K.polyKey(answers[0].polys[0])) return null;
    const blank = blanks[0], on = K.targets(prompt, [svg]); blank.on = on(svg);
    const rule = codes.map(K.name).join(' → ');
    return {
      ask: reverse ? '처음 도형' : '움직인 도형',
      given: [reverse ? '움직인 도형' : '처음 도형', '뒤집기·돌리기 규칙'],
      steps: [
        st(reverse ? '마지막 움직임부터 거꾸로 생각해요.' : '지시된 순서대로 움직여요.', rule, [], [], '모양과 크기는 그대로'),
        st(reverse ? '계산한 처음 모양을 빈 모눈에 그려요.' : '움직인 모양을 빈 모눈에 그려요.', '', [K.poly(blank, answers[0].polys[0], 'rust', { fill: .12, w: 2.5 })], [], '')
      ],
      answerStep: { ops: [], hl: [] }, boardAnswer: '', answerInPrompt: true
    };
  }

  const answerPathSpecs = {
    '4-1i-u4-p146-practice-69': { added: 20, removed: 0, first: '주어진 모양이 반복되는 규칙을 살펴봐요.', last: '빈 곳에 반복되는 모양을 차례로 그려 넣어요.' },
    '4-1i-u4-p147-practice-73': { added: 12, removed: 4, first: '기본 도형을 움직여 반복하는 규칙을 정해요.', last: '정한 규칙에 따라 빈 곳에 무늬를 그려요.' },
    '4-1i-u4-p147-practice-75': { added: 4, removed: 0, first: '두 가지 모양이 반복되는 순서를 살펴봐요.', last: '빈 곳에 반복되는 두 모양을 차례로 그려요.' },
    '4-1i-u4-p147-practice-77': { added: 1, removed: 0, fill: .58, first: '반복되는 조각을 찾아 모양을 확인해요.', last: '오른쪽 빈 칸에 기본 무늬를 그려요.' },
    '4-1i-u4-p147-practice-80': { added: 4, removed: 0, first: '주어진 모양이 반복되는 규칙을 살펴봐요.', last: '빈 곳에 규칙에 맞는 무늬를 그려 넣어요.' },
    '4-1i-u4-p148-practice-82': { added: 8, removed: 0, first: '기본 모양을 돌린 뒤 규칙적으로 밀어 무늬를 만들어요.', last: '빈 곳에 규칙에 맞는 모양을 차례로 그려요.' },
    '4-1i-u4-p150-practice-98': { added: 20, removed: 0, first: '두 조각을 골라 빈 직사각형을 채워요.', last: '선택한 조각을 움직여 빈 곳을 완성해요.' }
  };

  function drawAddedAnswerPaths({ question, prompt }, id) {
    const spec = answerPathSpecs[id];
    if (!spec || !question.answerVisual) return null;
    const template = document.createElement('template');
    template.innerHTML = String(question.answerVisual);
    const answerSvg = template.content.querySelector('svg');
    const svg = answerSvg && [...prompt.querySelectorAll('svg')].find(node => node.getAttribute('viewBox') === answerSvg.getAttribute('viewBox'));
    if (!svg) return null;

    const sourcePaths = [...svg.querySelectorAll('path')].map(path => path.getAttribute('d') || '');
    const remaining = sourcePaths.slice(), added = [];
    for (const path of answerSvg.querySelectorAll('path')) {
      let parent = path;
      while (parent && parent !== answerSvg) {
        if (parent.getAttribute('transform')) return null;
        parent = parent.parentElement;
      }
      const d = path.getAttribute('d') || '', index = remaining.indexOf(d);
      if (index < 0) added.push(d); else remaining.splice(index, 1);
    }
    if (added.length !== spec.added || remaining.length !== spec.removed) return null;

    const on = K.targets(prompt, [svg])(svg);
    const ops = added.map(d => K.path(on, d, 'rust', { fill: /Z\s*$/iu.test(d) ? (spec.fill ?? .14) : 0, w: 2.4 }));
    return {
      ask: '원문 빈 곳에 답 무늬 그리기', given: ['주어진 기본 모양', '반복되는 무늬'],
      steps: [
        st(spec.first, '', [], [], '반복되는 순서를 먼저 찾아요'),
        st(spec.last, '', ops, [], '')
      ],
      answerStep: { ops: [], hl: [] }, boardAnswer: '', answerInPrompt: true
    };
  }

  function drawCompletedMotifIntoBlank({ question, prompt }) {
    const svg = prompt.querySelector('svg[viewBox="0 0 330 188"]');
    if (!svg || !question.answerVisual) return null;
    const template = document.createElement('template');
    template.innerHTML = String(question.answerVisual);
    const answerSvg = template.content.querySelector('svg[viewBox="0 0 330 66"]');
    if (!answerSvg) return null;

    const vertical = [], horizontal = [];
    [...svg.querySelectorAll('path')].forEach(path => {
      const points = commands(path.getAttribute('d'));
      if (points.length !== 2) return;
      const [a, b] = points;
      if (Math.abs(a.x - b.x) < .1 && Math.abs(a.y - b.y) > 100) vertical.push(a.x);
      if (Math.abs(a.y - b.y) < .1 && Math.abs(a.x - b.x) > 100) horizontal.push(a.y);
    });
    const gridX = [...new Set(vertical)].sort((a, b) => a - b), gridY = [...new Set(horizontal)].sort((a, b) => a - b);
    if (gridX.length !== 5 || gridY.length !== 5) return null;
    const targetFrame = [...svg.querySelectorAll('path')].map(path => ({ path, points: commands(path.getAttribute('d')) }))
      .filter(item => /Z\s*$/iu.test(item.path.getAttribute('d') || '') && item.points.length === 4)
      .map(item => {
        const xs = item.points.map(point => point.x), ys = item.points.map(point => point.y);
        return { ...item, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
      })
      .find(item => item.x0 > gridX[gridX.length - 1] && Math.abs((item.x1 - item.x0) - (gridX[1] - gridX[0])) < 1 && Math.abs((item.y1 - item.y0) - (gridY[1] - gridY[0])) < 1);
    if (!targetFrame) return null;

    const answerPaths = [...answerSvg.querySelectorAll('path')];
    const frame = answerPaths.find(path => /Z\s*$/iu.test(path.getAttribute('d') || ''));
    const lines = answerPaths.filter(path => !/Z\s*$/iu.test(path.getAttribute('d') || ''));
    const framePoints = frame && commands(frame.getAttribute('d'));
    if (!framePoints || framePoints.length !== 4 || lines.length !== 2) return null;
    const fx = framePoints.map(p => p.x), fy = framePoints.map(p => p.y);
    const fx0 = Math.min(...fx), fx1 = Math.max(...fx), fy0 = Math.min(...fy), fy1 = Math.max(...fy);
    const sx = (targetFrame.x1 - targetFrame.x0) / (fx1 - fx0), sy = (targetFrame.y1 - targetFrame.y0) / (fy1 - fy0);
    const on = K.targets(prompt, [svg])(svg);
    const ops = [];
    lines.forEach(path => {
      const d = commands(path.getAttribute('d')).map(point => ` ${point.cmd}${ROUND(targetFrame.x0 + (point.x - fx0) * sx)} ${ROUND(targetFrame.y0 + (point.y - fy0) * sy)}`).join('').trim();
      ops.push(K.path(on, d, 'rust', { w: 2.4 }));
    });
    return {
      ask: '오른쪽 빈 답 칸에 기본 모양 그리기', given: ['움직임 규칙', '오른쪽의 답 칸'],
      steps: [
        st('그림의 조각이 움직이는 순서를 살펴봐요.', '', [], [], '같은 움직임을 차례로 적용해요'),
        st('오른쪽 빈 답 칸에 모양을 그려 넣어요.', '', [], [], '')
      ],
      answerStep: { ops, hl: [] }, boardAnswer: '', answerInPrompt: true
    };
  }

  function drawTransformedLetters({ question, prompt }) {
    const svg = prompt.querySelector('svg[viewBox="0 0 348 82"]');
    if (!svg || !question.answerVisual) return null;
    const template = document.createElement('template');
    template.innerHTML = String(question.answerVisual);
    const answerSvg = template.content.querySelector('svg[viewBox="0 0 348 82"]');
    if (!answerSvg) return null;

    const signature = node => [node.textContent.trim(), node.getAttribute('x'), node.getAttribute('y'), (node.getAttribute('transform') || '').trim()].join('|');
    const available = new Map();
    [...svg.querySelectorAll('text')].forEach(node => available.set(signature(node), (available.get(signature(node)) || 0) + 1));
    const added = [];
    [...answerSvg.querySelectorAll('text')].forEach(node => {
      const key = signature(node), count = available.get(key) || 0;
      if (count) available.set(key, count - 1); else added.push(node);
    });
    const slots = [...svg.querySelectorAll('rect')].filter(rect => +rect.getAttribute('width') === 40 && +rect.getAttribute('height') === 40);
    if (added.length !== 2 || slots.length !== 6) return null;

    const on = K.targets(prompt, [svg])(svg);
    const ops = [];
    added.forEach(node => {
      const x = +node.getAttribute('x'), y = +node.getAttribute('y'), cell = slots.find(rect => Math.abs(+rect.getAttribute('x') + 20 - x) < .1);
      const transform = (node.getAttribute('transform') || '').trim();
      if (!cell || !transform) return;
      const size = Math.min(18, (+node.getAttribute('font-size') || 27) / 1.65);
      const baseline = Math.round(size * 1.65 * .3 * 10) / 10;
      ops.push({ ...K.label(on, [x, y - baseline], node.textContent.trim(), 'rust', size), transform });
    });
    if (ops.length !== 2) return null;
    return {
      ask: '두 빈칸에 들어갈 글자 모양', given: ['보기의 글자 움직임 규칙', '오른쪽 글자'],
      steps: [
        st('보기의 글자가 움직이는 차례를 살펴봐요.', '', [], [], '같은 움직임을 차례로 적용해요'),
        st('두 빈칸에 규칙대로 움직인 글자를 하나씩 그려요.', '', ops, [], '')
      ],
      answerStep: { ops: [], hl: [] }, boardAnswer: '', answerInPrompt: true
    };
  }

  /* 원문 SVG와 answerVisual의 원소를 정확히 대조해 추가된 선·면만 원문 빈칸에 판서한다.
     원문 원소가 빠지거나 바뀌면 안전한 위치를 증명할 수 없으므로 만들지 않는다. */
  const DELTA_LEAVES = 'path,polygon,line,rect,circle,ellipse';
  const signature = (node, rootSvg) => {
    const transform = [];
    for (let el = node; el; el = el.parentElement) { if (el.hasAttribute?.('transform')) transform.push(el.getAttribute('transform')); if (el === rootSvg) break; }
    return `${node.tagName.toLowerCase()}|${[...node.attributes]
      .map(a => [a.name, a.value]).sort((a, b) => a[0].localeCompare(b[0])).map(a => a.join('=')).join('|')}|transform:${transform.reverse().join(' ')}`;
  };
  const identityMatrix = m => Math.abs(m.a - 1) < .001 && Math.abs(m.b) < .001
    && Math.abs(m.c) < .001 && Math.abs(m.d - 1) < .001 && Math.abs(m.e) < .001 && Math.abs(m.f) < .001;
  function matrixFromTransform(text) {
    let result = new DOMMatrix(), matched = '';
    const tokens = [...String(text || '').matchAll(/([a-zA-Z]+)\s*\(([^)]*)\)/gu)];
    for (const token of tokens) {
      matched += token[0];
      const v = (token[2].match(/-?(?:\d+\.?\d*|\.\d+)/gu) || []).map(Number), kind = token[1];
      let next;
      if (kind === 'matrix' && v.length === 6) next = new DOMMatrix(v);
      else if (kind === 'translate' && v.length) next = new DOMMatrix([1, 0, 0, 1, v[0], v[1] || 0]);
      else if (kind === 'scale' && v.length) next = new DOMMatrix([v[0], 0, 0, v[1] ?? v[0], 0, 0]);
      else if (kind === 'rotate' && v.length) {
        const angle = v[0] * Math.PI / 180, c = Math.cos(angle), s = Math.sin(angle), cx = v[1] || 0, cy = v[2] || 0;
        next = new DOMMatrix([1, 0, 0, 1, cx, cy]).multiply(new DOMMatrix([c, s, -s, c, 0, 0])).multiply(new DOMMatrix([1, 0, 0, 1, -cx, -cy]));
      } else if (kind === 'skewX' && v.length === 1) next = new DOMMatrix([1, 0, Math.tan(v[0] * Math.PI / 180), 1, 0, 0]);
      else if (kind === 'skewY' && v.length === 1) next = new DOMMatrix([1, Math.tan(v[0] * Math.PI / 180), 0, 1, 0, 0]);
      else return null;
      result = result.multiply(next);
    }
    return tokens.length && String(text || '').replace(/\s+/gu, '').length === matched.replace(/\s+/gu, '').length ? result : null;
  }
  function matrixTo(svg, node) {
    const chain = [];
    for (let el = node; el; el = el.parentElement) {
      if (el.hasAttribute('transform')) chain.push(el.getAttribute('transform'));
      if (el === svg) break;
    }
    return chain.reverse().reduce((m, t) => { const next = matrixFromTransform(t); if (!next) throw new Error('unsupported SVG transform'); return m.multiply(next); }, new DOMMatrix());
  }
  const pointBy = (m, x, y) => { const p = m.transformPoint(new DOMPoint(x, y)); return [ROUND(p.x), ROUND(p.y)]; };
  function styleOf(node, svg) {
    const keys = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-dasharray', 'opacity'];
    const values = {}, chain = [];
    for (let el = node; el; el = el.parentElement) { chain.push(el); if (el === svg) break; }
    chain.reverse().forEach(el => {
      keys.forEach(key => { if (el.hasAttribute(key)) values[key] = el.getAttribute(key); });
      const css = el.getAttribute('style') || '';
      css.split(';').forEach(pair => {
        const at = pair.indexOf(':'); if (at < 0) return;
        const key = pair.slice(0, at).trim().toLowerCase(), value = pair.slice(at + 1).trim();
        if (keys.includes(key)) values[key] = value;
      });
    });
    return {
      fill: values.fill || '#000', stroke: values.stroke || 'none',
      width: Math.max(1, parseFloat(values['stroke-width'] || '1.5') || 1.5),
      dash: values['stroke-dasharray'] && values['stroke-dasharray'] !== 'none' ? values['stroke-dasharray'] : '' ,
      opacity: Math.min(1, Math.max(.12, (parseFloat(values['fill-opacity'] || '1') || 1) * (parseFloat(values.opacity || '1') || 1)))
    };
  }
  function geometryOf(node, svg, options = {}) {
    const tag = node.tagName.toLowerCase(), m = matrixTo(svg, node), points = [];
    let d = '';
    if (tag === 'path') {
      if (!identityMatrix(m)) return null;
      d = node.getAttribute('d') || '';
      const nums = (d.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
      for (let i = 0; i + 1 < nums.length; i += 2) points.push([nums[i], nums[i + 1]]);
    } else if (tag === 'polygon') {
      const nums = (node.getAttribute('points') || '').trim().split(/[\s,]+/).map(Number);
      for (let i = 0; i + 1 < nums.length; i += 2) points.push(pointBy(m, nums[i], nums[i + 1]));
      d = points.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join('') + 'Z';
    } else if (tag === 'line') {
      points.push(pointBy(m, +node.getAttribute('x1'), +node.getAttribute('y1')), pointBy(m, +node.getAttribute('x2'), +node.getAttribute('y2')));
      d = `M${points[0][0]} ${points[0][1]}L${points[1][0]} ${points[1][1]}`;
    } else if (tag === 'rect') {
      if (+node.getAttribute('rx') || +node.getAttribute('ry')) return null;
      const x = +node.getAttribute('x'), y = +node.getAttribute('y'), w = +node.getAttribute('width'), h = +node.getAttribute('height');
      points.push(pointBy(m, x, y), pointBy(m, x + w, y), pointBy(m, x + w, y + h), pointBy(m, x, y + h));
      d = points.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join('') + 'Z';
    } else if (tag === 'circle' || tag === 'ellipse') {
      const cx = +node.getAttribute('cx'), cy = +node.getAttribute('cy'), rx = +(node.getAttribute(tag === 'circle' ? 'r' : 'rx') || 0), ry = +(node.getAttribute(tag === 'circle' ? 'r' : 'ry') || 0);
      const sx = Math.hypot(m.a, m.b), sy = Math.hypot(m.c, m.d), dot = m.a * m.c + m.b * m.d;
      if (Math.abs(dot) > .01 || (tag === 'circle' && Math.abs(sx - sy) > .01)) return null;
      const c = pointBy(m, cx, cy), a = Math.max(.1, rx * sx), b = Math.max(.1, ry * sy);
      d = `M${ROUND(c[0] - a)} ${c[1]}A${ROUND(a)} ${ROUND(b)} 0 1 0 ${ROUND(c[0] + a)} ${c[1]}A${ROUND(a)} ${ROUND(b)} 0 1 0 ${ROUND(c[0] - a)} ${c[1]}Z`;
      points.push([c[0] - a, c[1] - b], [c[0] + a, c[1] + b]);
    } else return null;
    if (!d || !points.length) return null;
    const xs = points.map(p => p[0]), ys = points.map(p => p[1]), style = styleOf(node, svg), ops = [];
    const fill = options.redCells && tag === 'rect' ? 'rust' : style.fill;
    const opacity = options.redCells && tag === 'rect' ? 1 : Math.min(.75, style.opacity);
    if (fill !== 'none' && fill !== 'transparent' && !/^#?fff(?:fff)?$/iu.test(fill.replace('#', ''))) ops.push(K.path(0, d, fill, { fill: opacity, w: 0 }));
    if (style.stroke !== 'none') ops.push(K.path(0, d, 'rust', { w: style.width, dash: style.dash }));
    if (!ops.length && tag !== 'rect') return null;
    return { d, tag, points, style, bounds: { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) }, ops };
  }
  function connectedClusters(items) {
    const groups = [];
    items.forEach(item => {
      let group = groups.find(g => g.some(other => {
        const a = item.bounds, b = other.bounds, pad = 2;
        return a.x0 <= b.x1 + pad && a.x1 + pad >= b.x0 && a.y0 <= b.y1 + pad && a.y1 + pad >= b.y0;
      }));
      if (!group) groups.push(group = []);
      group.push(item);
    });
    for (let i = 0; i < groups.length; i += 1) for (let j = i + 1; j < groups.length;) {
      if (groups[i].some(a => groups[j].some(b => a.bounds.x0 <= b.bounds.x1 + 2 && a.bounds.x1 + 2 >= b.bounds.x0 && a.bounds.y0 <= b.bounds.y1 + 2 && a.bounds.y1 + 2 >= b.bounds.y0))) groups[i].push(...groups.splice(j, 1)[0]);
      else j += 1;
    }
    return groups.sort((a, b) => Math.min(...a.map(x => x.bounds.x0)) - Math.min(...b.map(x => x.bounds.x0))
      || Math.min(...a.map(x => x.bounds.y0)) - Math.min(...b.map(x => x.bounds.y0)));
  }
  function drawExactAnswerDelta({ question, prompt }) {
    if (!question.answerVisual) return null;
    const template = document.createElement('template'); template.innerHTML = String(question.answerVisual);
    const answers = [...template.content.querySelectorAll('svg')], sources = [...prompt.querySelectorAll('svg')];
    if (!sources.length || answers.length !== sources.length) return null;
    const targets = K.targets(prompt, sources), steps = [], redCells = question.typeId === '4-1i-u4-p57-mission-2';
    for (let i = 0; i < sources.length; i += 1) {
      const source = sources[i], answer = answers[i];
      if (source.getAttribute('viewBox') !== answer.getAttribute('viewBox')) return null;
      const src = [...source.querySelectorAll(DELTA_LEAVES)], ans = [...answer.querySelectorAll(DELTA_LEAVES)], counts = new Map();
      ans.forEach(node => { const key = signature(node, answer); counts.set(key, (counts.get(key) || 0) + 1); });
      for (const node of src) {
        const key = signature(node, source), n = counts.get(key) || 0;
        if (!n) return null;
        counts.set(key, n - 1);
      }
      const remaining = new Map(counts), additions = [];
      for (const node of ans) {
        const key = signature(node, answer), n = remaining.get(key) || 0;
        if (!n) continue;
        remaining.set(key, n - 1);
        const geometry = geometryOf(node, answer, { redCells }); if (!geometry) return null;
        geometry.ops.forEach(op => { op.on = targets(source); });
        additions.push(geometry);
      }
      if (!additions.length) continue;
      connectedClusters(additions).forEach((group, j) => {
        const ops = group.flatMap(item => item.ops);
        if (group.every(item => item.tag === 'rect' && item.points.length === 4 && item.style.stroke === 'none')) {
          const edges = new Map();
          group.forEach(item => item.points.forEach((p, k) => {
            const q = item.points[(k + 1) % item.points.length], key = [p.join(','), q.join(',')].sort().join('|');
            if (edges.has(key)) edges.delete(key); else edges.set(key, [p, q]);
          }));
          const on = ops[0]?.on ?? 0;
          edges.forEach(([p, q]) => ops.push(K.path(on, `M${p[0]} ${p[1]}L${q[0]} ${q[1]}`, 'rust', { w: 2.4 })));
        }
        if (!ops.length) return;
        const n = steps.length + 1;
        steps.push(st(`빈 모눈 ${n}에 답 도형을 손으로 그려 넣어요.`, '', ops, [], ''));
      });
    }
    if (!steps.length) return null;
    const drawingText = K.textOf(prompt);
    const drawingLabel = /처음 (?:도형|모양)/u.test(drawingText) ? '처음 도형 그리기'
      : /직사각형/u.test(drawingText) ? '직사각형 그리기'
        : /무늬/u.test(drawingText) ? '빈칸에 규칙 무늬 그리기'
          : /빈칸|빈 모눈/u.test(drawingText) ? '빈칸에 도형 그리기' : '옮긴 도형 그리기';
    const example = /만들어 보세요|만들려고 합니다/u.test(drawingText);
    return {
      ask: '문제의 빈칸에 답 그림 그리기', given: ['문제의 도형과 이동 규칙', '원문 빈칸'],
      steps: [st('문제의 도형을 차례대로 움직여 빈칸에 그려요.', ['4-1i-u4-p57-mission-1', '4-1i-u4-p57-mission-2', '4-1i-u4-p57-mission-5'].includes(question.typeId) ? '도형을 규칙에 따라 빈 모눈에 그리기' : '', [], [], ''), ...steps],
      answerStep: { ops: [], hl: [] }, boardAnswer: `${drawingLabel}${example ? ' (예시)' : ''}`, answerInPrompt: true
    };
  }

  function drawAnswerDeltaPairs({ question, prompt }, pairIndexes, label) {
    if (!question.answerVisual) return null;
    const template = document.createElement('template'); template.innerHTML = String(question.answerVisual);
    const answers = [...template.content.querySelectorAll('svg')], sources = [...prompt.querySelectorAll('svg')];
    const pairs = pairIndexes.map(([sourceIndex, answerIndex]) => ({ source: sources[sourceIndex], answer: answers[answerIndex] }));
    if (pairs.some(({ source, answer }) => !source || !answer || source.getAttribute('viewBox') !== answer.getAttribute('viewBox'))) return null;
    const targets = K.targets(prompt, pairs.map(pair => pair.source)), steps = [];
    for (const { source, answer } of pairs) {
      const src = [...source.querySelectorAll(DELTA_LEAVES)], ans = [...answer.querySelectorAll(DELTA_LEAVES)], counts = new Map();
      ans.forEach(node => { const key = signature(node, answer); counts.set(key, (counts.get(key) || 0) + 1); });
      for (const node of src) {
        const key = signature(node, source), n = counts.get(key) || 0;
        if (!n) return null;
        counts.set(key, n - 1);
      }
      const remaining = new Map(counts), additions = [];
      for (const node of ans) {
        const key = signature(node, answer), n = remaining.get(key) || 0;
        if (!n) continue;
        remaining.set(key, n - 1);
        const geometry = geometryOf(node, answer); if (!geometry) return null;
        geometry.ops.forEach(op => { op.on = targets(source); });
        additions.push(geometry);
      }
      if (!additions.length) return null;
      connectedClusters(additions).forEach((group, i) => {
        const ops = group.flatMap(item => item.ops);
        if (group.every(item => item.tag === 'rect' && item.points.length === 4 && item.style.stroke === 'none')) {
          const edges = new Map();
          group.forEach(item => item.points.forEach((p, k) => {
            const q = item.points[(k + 1) % item.points.length], key = [p.join(','), q.join(',')].sort().join('|');
            if (edges.has(key)) edges.delete(key); else edges.set(key, [p, q]);
          }));
          const on = ops[0]?.on ?? 0;
          edges.forEach(([p, q]) => ops.push(K.path(on, `M${p[0]} ${p[1]}L${q[0]} ${q[1]}`, 'rust', { w: 2.4 })));
        }
        if (ops.length) steps.push(st(`${label} 빈칸 ${steps.length + 1}에 답 모양을 그려 넣어요.`, '', ops, [], ''));
      });
    }
    if (!steps.length) return null;
    const drawingText = K.textOf(prompt);
    const answerLine = /무늬/u.test(drawingText) ? '규칙 무늬 그리기' : `${label} 빈칸에 답 도형 그리기`;
    const example = label === '무늬' || /만들어 보세요|만들려고 합니다/u.test(drawingText);
    return {
      ask: '문제의 빈 그림 칸에 답 모양 그리기', given: ['주어진 모양과 움직임 규칙', '원문 빈칸'],
      steps: [st('주어진 모양을 규칙대로 움직여 빈칸에 그려요.', '', [], [], ''), ...steps],
      answerStep: { ops: [], hl: [] }, boardAnswer: `${answerLine}${example ? ' (예시)' : ''}`, answerInPrompt: true
    };
  }

  ORIG['4-1i-u4-p61-mission-2'] = params => drawAnswerDeltaPairs(params, [[1, 0]], '첫째');
  ORIG['4-1i-u4-p62-exploration-5'] = params => drawAnswerDeltaPairs(params, [[1, 0], [2, 1]], '무늬');

  [
    '4-1i-u4-p54-example-1-1', '4-1i-u4-p54-exploration-1',
    '4-1i-u4-p55-mission-1', '4-1i-u4-p55-mission-2', '4-1i-u4-p55-mission-4', '4-1i-u4-p55-mission-7',
    '4-1i-u4-p56-example-2-1', '4-1i-u4-p56-example-2-2', '4-1i-u4-p56-example-2-3', '4-1i-u4-p56-example-2-4', '4-1i-u4-p56-exploration-2',
    '4-1i-u4-p57-mission-1', '4-1i-u4-p57-mission-2', '4-1i-u4-p57-mission-5', '4-1i-u4-p57-mission-8',
    '4-1i-u4-p59-mission-4', '4-1i-u4-p60-example-4-1', '4-1i-u4-p60-example-4-3',
    '4-1i-u4-p61-mission-1', '4-1i-u4-p61-mission-4', '4-1i-u4-p61-mission-8',
    '4-1i-u4-p62-example-5-1', '4-1i-u4-p62-example-5-2', '4-1i-u4-p63-mission-1', '4-1i-u4-p63-mission-6',
    '4-1i-u4-p64-example-6-2', '4-1i-u4-p65-mission-5',
    '4-1i-u4-p58-example-3-1', '4-1i-u4-p58-example-3-2', '4-1i-u4-p58-exploration-3',
    '4-1i-u4-p59-mission-1', '4-1i-u4-p59-mission-2'
  ].forEach(id => { ORIG[id] = drawExactAnswerDelta; });

  ORIG['4-1i-u4-p146-practice-68'] = drawTransformedLetters;
  ORIG['4-1i-u4-p146-practice-72'] = drawCompletedMotifIntoBlank;
  ORIG['4-1i-u4-p54-example-1-4'] = drawStampFromImprint;
  Object.keys(answerPathSpecs).forEach(id => { ORIG[id] = params => drawAddedAnswerPaths(params, id); });
  const ANSWER_LINES = {
    '4-1i-u4-p57-mission-1': '오른쪽 빈 모눈에 대칭 도형 그리기',
    '4-1i-u4-p57-mission-2': '왼쪽 빈 모눈에 색칠한 도형 그리기',
    '4-1i-u4-p57-mission-5': '오른쪽 빈 모눈에 움직인 도형 그리기'
  };
  Object.entries(ANSWER_LINES).forEach(([id, boardAnswer]) => {
    const original = ORIG[id];
    ORIG[id] = context => {
      const spec = original(context);
      return spec ? { ...spec, boardAnswer, answerInPrompt: true } : null;
    };
  });
  ORIG['4-1i-u4-p142-practice-33'] = drawSampleIntoBlank;
  ORIG['4-1i-u4-p142-practice-37'] = ORIG['4-1i-u4-p142-practice-39'] = ORIG['4-1i-u4-p142-practice-40'] = ORIG['4-1i-u4-p143-practice-41'] = drawRotationIntoBlank;
  ORIG['4-1i-u4-p144-practice-52'] = drawFirstRotatedPattern;
  ORIG['4-1i-u4-p144-practice-53'] = drawFlippedThenTurned;
  ORIG['4-1i-u4-p144-practice-55'] = drawReverseTwoSteps;
  ORIG['4-1i-u4-p144-practice-56'] = ({ question, prompt }) => drawMovedGrid({ question, prompt }, false);
  ORIG['4-1i-u4-p145-practice-57'] = ({ question, prompt }) => drawMovedGrid({ question, prompt }, true);
  ORIG['4-1i-u4-p145-practice-58'] = ({ question, prompt }) => drawMovedGrid({ question, prompt }, true);
  ORIG['4-1i-u4-p145-practice-64'] = ({ question, prompt }) => drawMovedGrid({ question, prompt }, true);
  ORIG['4-1i-u4-p143-practice-46'] = ORIG['4-1i-u4-p142-practice-35'];
})(window);
