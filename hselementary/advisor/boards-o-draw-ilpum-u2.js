/* 원문 전용 판서: 일품 4-1 단원 2의 작도 문항.
   문제 그림과 question.answerVisual의 SVG를 대조하고, 답 그림의 선·각호·표시를 원문 위에 펜으로 그린다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const K = root.AdvisorMoveKit, { st } = root.AdvisorBoardKit || {};
  if (!K || !st) return;

  const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < .2;
  const segments = d => [...String(d || '').matchAll(/M\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s*L\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g)]
    .map(m => [[+m[1], +m[2]], [+m[3], +m[4]]]);
  const direction = (a, b) => Math.atan2(a[1] - b[1], b[0] - a[0]) * 180 / Math.PI;
  const angleDifference = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
  const firstX = d => {
    const m = String(d || '').match(/M\s*(-?\d+(?:\.\d+)?)/);
    return m ? +m[1] : Infinity;
  };

  ORIG['4-1i-u2-p106-practice-2'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[aria-label="주어진 두 선분과 그 끝점에서 그릴 각도 33°, 88°"]');
    if (!svg || !question.answerVisual) return null;
    const sourcePaths = [...svg.querySelectorAll('path')].map(el => el.getAttribute('d') || '');
    if (sourcePaths.length !== 1) return null;
    const sourceSegments = segments(sourcePaths[0]);
    if (sourceSegments.length !== 2) return null;

    const template = document.createElement('template');
    template.innerHTML = String(question.answerVisual);
    const answerSvg = template.content.querySelector('svg');
    if (!answerSvg || answerSvg.getAttribute('aria-label') !== svg.getAttribute('aria-label')) return null;
    const answerPaths = [...answerSvg.querySelectorAll('path')].map(el => el.getAttribute('d') || '');
    if (!sourcePaths.every(d => answerPaths.includes(d))) return null;
    const addedPaths = answerPaths.filter(d => !sourcePaths.includes(d));
    const rays = addedPaths.filter(d => /L/u.test(d) && !/A/iu.test(d)).sort((a, b) => firstX(a) - firstX(b));
    const arcs = addedPaths.filter(d => /A/iu.test(d)).sort((a, b) => firstX(a) - firstX(b));
    if (addedPaths.length !== 4 || rays.length !== 2 || arcs.length !== 2) return null;

    const originalLabels = new Set([...svg.querySelectorAll('text')].map(el => el.textContent.trim()));
    const answerLabels = [...answerSvg.querySelectorAll('text')]
      .filter(el => !originalLabels.has(el.textContent.trim()))
      .sort((a, b) => (+a.getAttribute('x')) - (+b.getAttribute('x')));
    if (answerLabels.length !== 2) return null;
    const raySegments = rays.map(d => segments(d)[0]);
    if (raySegments.some(segment => !segment)) return null;
    const orderedBase = sourceSegments.slice().sort((a, b) => Math.min(a[0][0], a[1][0]) - Math.min(b[0][0], b[1][0]));
    const orderedRay = raySegments.slice().sort((a, b) => a[0][0] - b[0][0]);
    const orderedArc = arcs.slice();
    const verified = orderedRay.every((ray, i) => {
      const base = orderedBase.find(segment => near(segment[0], ray[0]) || near(segment[1], ray[0]));
      if (!base) return false;
      const other = near(base[0], ray[0]) ? base[1] : base[0];
      const stated = Number((answerLabels[i].textContent.match(/[\d.]+/u) || [])[0]);
      return Number.isFinite(stated) && Math.abs(angleDifference(direction(ray[0], other), direction(ray[0], ray[1])) - stated) < .4;
    });
    if (!verified) return null;

    const on = K.targets(prompt, [svg]);
    const ops = [];
    orderedRay.forEach((ray, i) => {
      const label = answerLabels[i];
      ops.push(K.path(on(svg), rays[i], 'rust', { w: 2.6 }));
      ops.push(K.path(on(svg), orderedArc[i], 'rust', { w: 1.8 }));
      const size = 11;
      ops.push(K.label(on(svg), [+label.getAttribute('x'), +label.getAttribute('y') - size * 1.65 * .3], label.textContent.trim(), 'rust', size));
    });

    const result = K.spec('주어진 선분 끝점에서 각 그리기', ['기존 선분의 끝점', '주어진 각의 크기'], [
      st('선분의 끝점을 꼭짓점으로 삼고, 기존 선분을 각의 한 변으로 둬요.', '', [], [], ''),
      st('각도기를 대어 주어진 크기의 점을 찍고, 꼭짓점과 이으면 돼요.', '', [], [], '')
    ]);
    result.steps[0].work = ['선분 끝점을 꼭짓점으로 잡기'];
    result.steps[1].work = ['각도기에 주어진 크기를 맞춰 새 변 그리기'];
    result.answerStep = { ops, hl: [] };
    result.boardAnswer = '선분 끝점에서 각도 작도';
    return result;
  };

  const vectorAngle = (a, b) => {
    const la = Math.hypot(a[0], a[1]), lb = Math.hypot(b[0], b[1]);
    if (!la || !lb) return NaN;
    return Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1]) / (la * lb)))) * 180 / Math.PI;
  };
  ORIG['4-1i-u2-p18-example-1-1'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg'), holder = document.createElement('template');
    if (!svg || !question.answerVisual || !/135°/u.test(String(question.prompt || ''))) return null;
    holder.innerHTML = String(question.answerVisual);
    const answerSvg = holder.content.querySelector('svg'), paths = [...svg.querySelectorAll('path')];
    if (!answerSvg || svg.getAttribute('viewBox') !== '0 0 360 185' || paths.length !== 2) return null;
    const rays = segments(paths[0].getAttribute('d'));
    const sourceBase = String(paths[1].getAttribute('d') || '').match(/M\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s*H\s*(-?\d+(?:\.\d+)?)/u);
    const answerBase = [...answerSvg.querySelectorAll('path')].map(node => String(node.getAttribute('d') || '').match(/M\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s*H\s*(-?\d+(?:\.\d+)?)/u)).find(Boolean);
    const labels = [...answerSvg.querySelectorAll('text')].map(node => node.textContent.trim());
    const measured = Number((labels.find(text => /^\d+(?:\.\d+)?°$/u.test(text)) || '').match(/[\d.]+/u)?.[0]);
    const constructed = Number((labels.find(text => /^135°$/u.test(text)) || '').match(/[\d.]+/u)?.[0]);
    if (rays.length !== 2 || !sourceBase || !answerBase || !Number.isFinite(measured) || constructed !== 135) return null;
    const vertex = rays[0][0], actual = vectorAngle(
      [rays[0][1][0] - vertex[0], rays[0][1][1] - vertex[1]],
      [rays[1][1][0] - vertex[0], rays[1][1][1] - vertex[1]]
    );
    const origin = [+sourceBase[1], +sourceBase[2]], length = +sourceBase[3] - origin[0];
    if (!Number.isFinite(actual) || Math.abs(actual - measured) > 8 || length <= 0) return null;
    const answerGeometry = [...answerSvg.querySelectorAll('path')].flatMap(node => segments(node.getAttribute('d')));
    const answerRay = answerGeometry.find(([a, b]) => a[0] > 150 && b[0] < a[0] && b[1] < a[1]);
    if (!answerRay || !near(answerRay[0], [+answerBase[1], +answerBase[2]]) || Math.abs(vectorAngle([1, 0], [answerRay[1][0] - answerRay[0][0], answerRay[1][1] - answerRay[0][1]]) - constructed) > 1) return null;

    const on = K.targets(prompt, [svg]), radius = 20;
    const upper = rays.map(([, p]) => p).find(p => p[1] < vertex[1]);
    const lower = rays.map(([, p]) => p).find(p => p[1] > vertex[1]);
    if (!upper || !lower) return null;
    const unit = p => { const d = Math.hypot(p[0] - vertex[0], p[1] - vertex[1]); return [(p[0] - vertex[0]) / d, (p[1] - vertex[1]) / d]; };
    const u = unit(upper), l = unit(lower);
    const measuredArc = `M${vertex[0] + u[0] * radius} ${vertex[1] + u[1] * radius}A${radius} ${radius} 0 0 1 ${vertex[0] + l[0] * radius} ${vertex[1] + l[1] * radius}`;
    const turn = -constructed * Math.PI / 180, arcRadius = 24;
    const rayEnd = [origin[0] + Math.cos(turn) * length, origin[1] + Math.sin(turn) * length];
    const constructionArc = `M${origin[0] + arcRadius} ${origin[1]}A${arcRadius} ${arcRadius} 0 0 0 ${origin[0] + Math.cos(turn) * arcRadius} ${origin[1] + Math.sin(turn) * arcRadius}`;
    const constructionOps = [
      K.path(on(svg), `M${origin[0]} ${origin[1]}L${rayEnd[0]} ${rayEnd[1]}`, 'rust', { w: 2.4 }),
      K.path(on(svg), constructionArc, 'rust', { w: 1.8 }),
      K.label(on(svg), [origin[0] + Math.cos(turn / 2) * 45, origin[1] + Math.sin(turn / 2) * 45], `${constructed}°`, 'rust', 12)
    ];
    return {
      ask: '작은 쪽 각의 크기와 주어진 각 그리기', given: ['작은 쪽의 각', '선분 끝점에서 그릴 각'],
      steps: [
        st('첫 그림의 작은 각을 재요.', '', [K.path(on(svg), measuredArc, 'rust', { w: 1.8 }), K.label(on(svg), [vertex[0] + 37, vertex[1] + 2], `약 ${measured}°`, 'rust', 12)], [], ''),
        st('각도기 중심과 눈금을 맞춰요.', '', [], [], ''),
        st('선분 끝점에서 135° 각을 그려요.', '', [], [], '')
      ],
      answerStep: { ops: constructionOps, hl: [] }, boardAnswer: '(2) 그림에 135° 작도'
    };
  };

  ORIG['4-1i-u2-p28-exploration-6'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg'), template = document.createElement('template');
    if (!svg || !question.answerVisual || !/두 각\s*㉠,\s*㉡/u.test(K.textOf(prompt))) return null;
    template.innerHTML = String(question.answerVisual);
    const answerSvg = template.content.querySelector('svg');
    if (!answerSvg) return null;
    const sourceTrianglePath = [...svg.querySelectorAll('path')].find(path => /Z\s*$/u.test(path.getAttribute('d') || ''));
    const answerPaths = [...answerSvg.querySelectorAll('path')];
    const answerTrianglePath = answerPaths.find(path => /Z\s*$/u.test(path.getAttribute('d') || ''));
    if (!sourceTrianglePath || !answerTrianglePath || !svg.textContent.includes('㉠') || !svg.textContent.includes('㉡')) return null;
    const pairs = d => { const a = (String(d || '').match(/-?\d+(?:\.\d+)?/g) || []).map(Number); return Array.from({ length: a.length / 2 }, (_, i) => [a[2 * i], a[2 * i + 1]]); };
    const sourcePoints = pairs(sourceTrianglePath.getAttribute('d')), answerPoints = pairs(answerTrianglePath.getAttribute('d'));
    if (sourcePoints.length !== 3 || answerPoints.length !== 3) return null;
    const dy = sourcePoints[0][1] - answerPoints[0][1];
    if (!sourcePoints.every((p, i) => Math.abs(p[0] - answerPoints[i][0]) < .2 && Math.abs(p[1] - answerPoints[i][1] - dy) < .2)) return null;
    const answerVertex = answerPoints.reduce((a, b) => b[0] > a[0] ? b : a);
    const vertex = [answerVertex[0], answerVertex[1] + dy];
    const segmentsInAnswer = answerPaths.flatMap(path => segments(path.getAttribute('d')));
    const extension = segmentsInAnswer.find(([a, b]) => Math.abs(a[0] - answerVertex[0]) < .2 && Math.abs(a[1] - answerVertex[1]) < .2 && b[0] > a[0] && Math.abs(b[1] - a[1]) < .2);
    const arcPath = answerPaths.map(path => String(path.getAttribute('d') || '')).find(d => {
      const m = d.match(/^M\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)A\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s+([01])\s+([01])\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/u);
      return m && Math.abs(+m[1] - answerVertex[0] - 18) < .3 && Math.abs(+m[2] - answerVertex[1]) < .3 && +m[9] < answerVertex[1];
    });
    const label = [...answerSvg.querySelectorAll('text')].find(node => node.textContent.trim() === '㉠+㉡');
    const total = (String(question.answer || '').match(/\(2\)\s*([^,]+)/u) || [])[1]?.trim();
    if (!extension || !arcPath || !label || !/^\d+°$/u.test(total || '')) return null;
    const arcMatch = arcPath.match(/^M\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)A\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s+([01])\s+([01])\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/u);
    const arc = `M${+arcMatch[1]} ${+arcMatch[2] + dy}A${arcMatch[3]} ${arcMatch[4]} ${arcMatch[5]} ${arcMatch[6]} ${arcMatch[7]} ${arcMatch[8]} ${+arcMatch[9] + dy}`;
    const on = K.targets(prompt, [svg])(svg), extensionEnd = [extension[1][0], extension[1][1] + dy];
    const steps = [
      st('그림 ①에서 삼각형의 밑변을 오른쪽으로 늘여요.', '', [K.path(on, `M${vertex[0]} ${vertex[1]}L${extensionEnd[0]} ${extensionEnd[1]}`, 'rust', { w: 2.2 })], [], ''),
      st('늘인 변과 삼각형의 빗변 사이의 바깥각을 표시해요.', '바깥각 = ㉠ + ㉡', [K.path(on, arc, 'rust', { w: 1.8 }), K.label(on, [+label.getAttribute('x'), +label.getAttribute('y') + dy], '㉠+㉡', 'rust', 14)], ['㉠', '㉡'], '삼각형의 바깥각은 마주 보는 두 내각의 합'),
      st('그림 ②의 세 바깥각은 한 바퀴를 이루어요.', `세 바깥각의 합 = ${total}`, [], [], '한 바퀴는 360°')
    ];
    steps[0].work = ['그림 ①의 밑변을 오른쪽으로 연장'];
    return {
      ask: '그림 ①의 바깥각과 그림 ②의 바깥각의 합',
      given: ['그림 ①의 두 내각', '그림 ②의 세 바깥각'],
      steps,
      answerStep: { ops: [], hl: [] }, boardAnswer: '그림 ①에 바깥각 작도'
    };
  };

  /* 시계 바늘을 직접 그리는 일품 4-1 원문: answerVisual에만 있는 두 바늘을 해당 빈 시계에 차례로 그린다. */
  const clockIds = [
    '4-1i-u2-p34-example-9-2', '4-1i-u2-p34-example-9-3',
    '4-1i-u2-p34-exploration-9', '4-1i-u2-p35-mission-2', '4-1i-u2-p35-mission-3'
  ];
  const pointPairs = d => {
    const match = String(d || '').match(/^\s*M\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)(?:\s*[Ll]\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?))+/u);
    return match ? [[+match[1], +match[2]], [+match[3], +match[4]]] : null;
  };
  function clockBoard({ question, prompt }) {
    if (!question.answerVisual) return null;
    const sourceSvgs = [...prompt.querySelectorAll('svg')], template = document.createElement('template');
    template.innerHTML = String(question.answerVisual);
    const answerSvgs = [...template.content.querySelectorAll('svg')];
    if (!sourceSvgs.length || sourceSvgs.length !== answerSvgs.length) return null;
    const targets = K.targets(prompt, sourceSvgs), steps = []; let clockNumber = 0;
    for (let i = 0; i < sourceSvgs.length; i++) {
      const source = sourceSvgs[i], answer = answerSvgs[i];
      if (source.getAttribute('viewBox') !== answer.getAttribute('viewBox')) return null;
      const sourcePaths = [...source.querySelectorAll('path')].map(node => node.getAttribute('d') || ''),
        answerPaths = [...answer.querySelectorAll('path')].map(node => node.getAttribute('d') || '');
      const unmatched = sourcePaths.slice(), extra = [];
      for (const d of answerPaths) { const at = unmatched.indexOf(d); if (at >= 0) unmatched.splice(at, 1); else extra.push(d); }
      if (unmatched.length) return null;
      const centers = [...source.querySelectorAll('circle')].map(node => [+node.getAttribute('cx'), +node.getAttribute('cy')])
        .filter((center, k, all) => all.findIndex(other => Math.hypot(center[0] - other[0], center[1] - other[1]) < .2) === k);
      if (!centers.length || extra.length !== centers.length * 4) return null;
      const groups = centers.map(() => []);
      for (const d of extra) {
        const segment = pointPairs(d); if (!segment) return null;
        const [x, y] = segment[0], nearest = centers.map((center, k) => ({ k, distance: Math.hypot(center[0] - x, center[1] - y) })).sort((a, b) => a.distance - b.distance)[0];
        groups[nearest.k].push(d);
      }
      if (groups.some(group => group.length !== 4)) return null;
      groups.forEach(group => {
        const ops = group.map(d => K.path(targets(source), d, 'rust', { w: 2.2 }));
        const step = st('시각에 맞게 시침과 분침을 그려요.', '', ops, [], '');
        step.work = [`(${++clockNumber}) 시각에 맞게 시침·분침 그리기`];
        steps.push(step);
      });
    }
    if (!steps.length) return null;
    const rule = st('시침은 시각과 분에 맞게, 분침은 분에 맞게 움직여요.', '', [], [], '시침은 1시간에 30°, 분침은 1분에 6° 움직여요');
    rule.work = ['시침 1시간 30°, 분침 1분 6°'];
    return {
      ask: '시침과 분침이 이루는 작은 각의 크기', given: ['시계에 표시된 시각'],
      steps: [rule, ...steps],
      answerStep: { ops: [], hl: [] }
    };
  }
  clockIds.forEach(id => { ORIG[id] = clockBoard; });
})(window);
