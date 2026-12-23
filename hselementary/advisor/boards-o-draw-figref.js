/* 원문 답그림 판서: 4-1 실력/심화의 답 그림은 문제 원본 위에 직접 그린다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const K = root.AdvisorMoveKit;
  const { st, B, G, R } = root.AdvisorBoardKit;
  if (!K) return;
  const { spec, path, line, label, box } = K;
  const attr = (el, key, fallback = '') => el?.getAttribute(key) ?? fallback;
  const num = (el, key, fallback = 0) => Number(attr(el, key, fallback));
  const style = el => Object.fromEntries(String(attr(el, 'style')).split(';').map(x => x.trim()).filter(Boolean).map(x => {
    const at = x.indexOf(':'); return at < 0 ? [x, ''] : [x.slice(0, at).trim(), x.slice(at + 1).trim()];
  }));
  const vb = svg => String(attr(svg, 'viewBox', '0 0 100 100')).trim().split(/[ ,]+/u).map(Number);
  function answerSvg(question) {
    if (!question?.answerVisual) return null;
    const host = document.createElement('div'); host.innerHTML = question.answerVisual;
    return host.querySelector('svg');
  }
  function solutionLines(question) {
    const host = document.createElement('div'); host.innerHTML = question?.solution || '';
    const items = [...host.querySelectorAll('li')].map(x => x.textContent.trim()).filter(Boolean);
    if (items.length) return items;
    return host.textContent.split(/[\n\r]+/u).map(x => x.trim()).filter(Boolean);
  }
  function steps(question, answerOps, finalText) {
    const lines = solutionLines(question);
    const prose = lines.length ? lines : ['그림의 규칙을 살펴보고 답 모양을 그려요.'];
    return prose.map((say, i) => st(say, '', i === prose.length - 1 ? answerOps : [], [], ''));
  }
  function asSpec(question, answerOps, boardAnswer, ask, finalText) {
    return { ...spec(ask, ['원문 그림의 빈 곳'], steps(question, answerOps, finalText)), answerInPrompt: true, boardAnswer };
  }
  function mapPoint(p, fn) { return fn(p[0], p[1]); }
  function pointsOf(el) { return String(attr(el, 'points')).trim().split(/\s+/u).map(p => p.split(',').map(Number)).filter(p => p.length === 2 && p.every(Number.isFinite)); }
  function closedPath(points) { return points.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join('') + 'Z'; }
  function vectorOps(source, on, map = (x, y) => [x, y], options = {}) {
    const ops = [];
    source.querySelectorAll('polygon').forEach(el => {
      const pts = pointsOf(el).map(p => mapPoint(p, map)); if (pts.length < 3) return;
      const s = style(el), gray = /#(?:9a9a9a|a8a8a8|888|999|b0b0b0)/iu.test(s.fill || '');
      ops.push(path(on, closedPath(pts), gray ? '#858585' : R, { fill: s.fill === 'none' ? 0 : .28, w: options.strokeWidth ?? 2.4 }));
    });
    source.querySelectorAll('line').forEach(el => {
      const s = style(el), width = parseFloat(s['stroke-width'] || '1');
      if (options.lineFilter && !options.lineFilter(el, s, width)) return;
      const a = map(num(el, 'x1'), num(el, 'y1')), b = map(num(el, 'x2'), num(el, 'y2'));
      if (s['stroke-dasharray']) ops.push(path(on, `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`, R, { w: Math.max(1.2, width), dash: s['stroke-dasharray'] }));
      else ops.push(line(on, a, b, R, Math.max(1.2, width * (options.lineScale || 1))));
    });
    if (options.rects) source.querySelectorAll('rect').forEach(el => {
      const x = num(el, 'x'), y = num(el, 'y'), w = num(el, 'width'), h = num(el, 'height');
      if (!w || !h) return;
      const a = map(x, y), b = map(x + w, y + h), s = style(el);
      ops.push(box(on, a[0], a[1], b[0] - a[0], b[1] - a[1], s.fill?.startsWith('#9') ? '#858585' : R, { fill: s.fill === 'none' ? 0 : .25, w: options.strokeWidth ?? 1.8 }));
    });
    return ops;
  }
  function mirroredGlyph(prompt, question) {
    const svg = prompt.querySelector('svg'), art = answerSvg(question), text = art?.querySelector('text');
    if (!svg || !text) return null;
    const on = K.targets(prompt, [svg]);
    const x = num(text, 'x'), y = num(text, 'y');
    const size = parseFloat(style(text)['font-size'] || '30');
    const op = label(on(svg), [x, y], text.textContent.trim(), R, size);
    op.transform = attr(text, 'transform');
    return { svg, ops: [op] };
  }
  function finalSteps(question, ops, answer, ask) { return asSpec(question, ops, answer, ask); }

  /* 4-1 심화: 기존 원문 작도를 유지하고, 답 그림 카드 대신 짧은 답선을 쓴다. */
  const simhwaLines = {
    '4-1-u4-t1': '가능한 모양 그리기',
    '4-1-u4-t1-2': '움직인 도형 그리기',
    '4-1-u4-t1-3': '규칙 도형 그리기',
    '4-1-u4-t1-4': '민 도형 그리기',
    '4-1-u4-t1-5': '처음과 끝 모양 그리기',
    '4-1-u4-t1-11': '뒤집은 모양 그리기',
    '4-1-u4-t1-7': '규칙 모양 그리기',
    '4-1-u4-t1-8': '옮긴 도형 그리기',
    '4-1-u4-t2': '규칙 도형 그리기',
    '4-1-u4-t2-2': '뒤집은 도형 그리기',
    '4-1-u4-t2-3': '글자 모양 그리기',
    '4-1-u4-t2-4': '움직인 도형 그리기',
    '4-1-u4-t2-11': '움직인 도형 그리기',
    '4-1-u4-t2-6': '뒤집은 도형 그리기',
    '4-1-u4-t2-8': '규칙 도형 그리기',
    '4-1-u4-t2-9': '처음 도형 그리기',
    '4-1-u4-t3-3': '무늬 그리기',
    '4-1-u4-t3-5': '빈칸 무늬 채우기',
    '4-1-u4-t3-10': '두 모양 그리기',
    '4-1-u4-t3-7': '20번째 모양 그리기',
    '4-1-u4-t3-8': '빈칸 무늬 채우기',
    '4-1-u5-t1': '막대그래프 완성',
    '4-1-u5-t1-6': '막대그래프 완성'
  };
  Object.entries(simhwaLines).forEach(([id, answer]) => {
    const base = ORIG[id]; if (!base) return;
    ORIG[id] = context => {
      const value = base(context); if (!value) return null;
      const result = { ...value, answerInPrompt: true, boardAnswer: answer };
      if (id === '4-1-u4-t1') {
        result.steps = value.steps.map((item, index) => ({ ...item }));
        result.steps[0].ops = value.steps[0].ops.slice(0, 1).map(op => ({ ...op, col: '#555555', fill: .42, w: 2 }));
        result.steps[1].ops = value.steps[1].ops.slice(0, 1).map(op => ({ ...op, col: '#555555', fill: .42, w: 2 }));
        result.steps[1].t = '옆으로 뒤집은 모양을 둘째 칸에 예시로 그려요.';
        result.steps[2].ops = [];
        result.steps[2].t = '답지 예시처럼 2칸만 그려요.\n남은 4칸은 빈칸으로 둡니다.';
        result.steps[3].ops = [];
        result.steps[3].t = '가능한 모양을 예시로 나타냈어요.';
        result.boardAnswer = '가능한 모양 (예시)';
      }
      return result;
    };
  });

  /* 4-1 실력: 가장 작은 반복 조각을 원문 아래에 실제 크기로 작도(뒤집은 조각도 허용). */
  ORIG['4-1s-u4-t23'] = ({ prompt, question }) => {
    const art = answerSvg(question); if (!art) return null;
    const pad = K.pad(prompt, 128, 72); pad.style.marginTop = '8px'; pad.style.marginBottom = '14px';
    const on = K.targets(prompt, [pad]), ops = vectorOps(art, on(pad), (x, y) => [x, y], { rects: true });
    if (!ops.length) return null;
    return finalSteps(question, ops, '기본 모양 그리기 (예시)', '반복 무늬의 기본 모양');
  };

  /* 도장 문제: 정답 글자를 답지의 좌우 반전 좌표로 빈 도장칸에 직접 쓴다. */
  for (const [id, answer] of [
    ['4-1s-u4-t26', '도장 글자 그리기'],
    ['4-1s-u4-t32', '도장 글자 그리기']
  ]) ORIG[id] = ({ prompt, question }) => {
    const result = mirroredGlyph(prompt, question); if (!result) return null;
    return finalSteps(question, result.ops, answer, '도장에 새길 모양');
  };

  /* 무늬 반복: 답 SVG와 원문 셀을 위치별로 비교하고, 달라진 셀만 원래 회색/흰색으로 채운다. */
  ORIG['4-1s-u4-t28'] = ({ prompt, question }) => {
    const svg = prompt.querySelector('svg'), art = answerSvg(question); if (!svg || !art || attr(svg, 'viewBox') !== attr(art, 'viewBox')) return null;
    const on = K.targets(prompt, [svg]), source = new Map([...svg.querySelectorAll('rect')].map(r => [`${attr(r,'x')}|${attr(r,'y')}|${attr(r,'width')}|${attr(r,'height')}`, r]));
    const ops = [];
    [...art.querySelectorAll('rect')].forEach(r => {
      const x = num(r,'x'), y = num(r,'y'), w = num(r,'width'), h = num(r,'height'); if (w > 30 || h > 30) return;
      const prev = source.get(`${attr(r,'x')}|${attr(r,'y')}|${attr(r,'width')}|${attr(r,'height')}`), before = style(prev).fill, after = style(r).fill;
      if (before === after) return;
      const fill = after === '#fff' ? '#ffffff' : '#8b8b8b';
      ops.push(box(on(svg), x + 1.2, y + 1.2, w - 2.4, h - 2.4, fill, { fill: .86, w: 0 }));
    });
    if (!ops.length) return null;
    return finalSteps(question, ops, '빈 무늬 채우기', '원문 모눈의 빈 무늬');
  };

  /* 창살 무늬: 기본 4×4 모양을 원문 오른쪽 빈 4×4 모눈에 그린다. */
  ORIG['4-1s-u4-t29'] = ({ prompt, question }) => {
    const svg = prompt.querySelector('svg'), art = answerSvg(question); if (!svg || !art) return null;
    const on = K.targets(prompt, [svg]), target = svg.querySelector('rect[width="88"][height="88"]'); if (!target) return null;
    const tx = num(target,'x'), ty = num(target,'y'), ax = 6, ay = 6, scale = num(target,'width') / 88;
    const ops = vectorOps(art, on(svg), (x, y) => [tx + (x - ax) * scale, ty + (y - ay) * scale], { lineFilter: (_el, s, width) => width > 2.5, lineScale: scale });
    if (!ops.length) return null;
    return finalSteps(question, ops, '창살 무늬 그리기 (예시)', '빈 모눈에 창살 무늬');
  };

  /* 회전 무늬: 답 도형을 원문 왼쪽의 빈 정사각형에 크기 맞춰 작도한다. */
  ORIG['4-1s-u4-t30'] = ({ prompt, question }) => {
    const svg = prompt.querySelector('svg'), art = answerSvg(question), target = svg?.querySelector('rect[width="72"][height="72"]');
    if (!svg || !art || !target) return null;
    const on = K.targets(prompt, [svg]), [vx, vy, vw, vh] = vb(art), tx = num(target,'x'), ty = num(target,'y'), sx = num(target,'width') / vw, sy = num(target,'height') / vh;
    const ops = vectorOps(art, on(svg), (x, y) => [tx + (x - vx) * sx, ty + (y - vy) * sy], { lineScale: Math.min(sx, sy) });
    if (!ops.length) return null;
    return finalSteps(question, ops, '회전 무늬 그리기 (예시)', '빈칸에 회전 무늬 조각');
  };

  /* 도장과 회전: 답 SVG의 두 도형을 원문 아래쪽 두 빈 원에 각각 옮겨 그린다. */
  ORIG['4-1s-u4-t33'] = ({ prompt, question }) => {
    const svg = prompt.querySelector('svg'), art = answerSvg(question), src = [...(art?.querySelectorAll('circle') || [])], dst = [...(svg?.querySelectorAll('circle') || [])];
    if (!svg || src.length < 2 || dst.length < 3) return null;
    const on = K.targets(prompt, [svg]), targets = dst.slice(1, 3), ops = [];
    src.slice(0, 2).forEach((circle, i) => {
      const dx = num(targets[i], 'cx') - num(circle, 'cx'), dy = num(targets[i], 'cy') - num(circle, 'cy');
      art.querySelectorAll('line').forEach(el => {
        const midX = (num(el,'x1') + num(el,'x2')) / 2, midY = (num(el,'y1') + num(el,'y2')) / 2;
        if (Math.hypot(midX - num(circle,'cx'), midY - num(circle,'cy')) > 37) return;
        ops.push(line(on(svg), [num(el,'x1') + dx, num(el,'y1') + dy], [num(el,'x2') + dx, num(el,'y2') + dy], R, Math.min(4.2, parseFloat(style(el)['stroke-width'] || '2'))));
      });
    });
    if (ops.length !== 6) return null;
    return finalSteps(question, ops, '도장과 회전 모양 그리기', '도장 모양과 회전한 모양');
  };

  /* 4-1 실력 5단원 막대그래프: 기존 그래프 작도를 유지하되 답 카드는 숨기고 답선을 설명형으로 쓴다. */
  const graphLines = {
    '4-1s-u5-t2': '빠진 막대 그리기',
    '4-1s-u5-t9': '막대그래프 완성하기',
    '4-1s-u5-t17': '조건 그래프 완성하기',
    '4-1s-u5-t4': '막대그래프 완성',
    '4-1s-u5-t11': '막대그래프 완성'
  };
  Object.entries(graphLines).forEach(([id, answer]) => {
    const original = ORIG[id];
    ORIG[id] = context => {
      const base = original ? original(context) : root.AdvisorBoardSpecs?.fallback?.(id)?.(context);
      if (!base) return null;
      return { ...base, answerInPrompt: true, boardAnswer: answer };
    };
  });
})(typeof window !== 'undefined' ? window : globalThis);
