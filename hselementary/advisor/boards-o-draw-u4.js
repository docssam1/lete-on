/* 원문 전용 판서: 실력 4-1 평면도형의 이동 개념탐구 1.
   문제의 삼각형·빗금을 읽어 빈 모눈에 차례로 그린 뒤, 문제은행 answerVisual과 모양을 대조한다.
   도형 수가 맞지 않거나 답 그림과 다르면 판서를 만들지 않는다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const K = root.AdvisorMoveKit, { st } = root.AdvisorBoardKit || {};
  if (!K || !st) return;

  const ROUND = n => Math.round(n * 10) / 10;
  const points = el => {
    const n = (el.getAttribute('points') || '').trim().split(/[\s,]+/).map(Number), out = [];
    for (let i = 0; i + 1 < n.length; i += 2) out.push([n[i], n[i + 1]]);
    return out;
  };
  const bounds = pts => ({
    x: Math.min(...pts.map(p => p[0])), y: Math.min(...pts.map(p => p[1])),
    right: Math.max(...pts.map(p => p[0])), bottom: Math.max(...pts.map(p => p[1]))
  });
  const segmentKey = ([a, b]) => [a, b].map(p => p.map(ROUND).join(',')).sort().join('|');
  const pathData = (pts, close = false) => pts.map((p, i) => `${i ? 'L' : 'M'}${ROUND(p[0])} ${ROUND(p[1])}`).join('') + (close ? 'Z' : '');
  const cellRects = svg => [...svg.querySelectorAll('rect')]
    .filter(r => Math.abs((+r.getAttribute('width') || 0) - 46) < .1 && Math.abs((+r.getAttribute('height') || 0) - 46) < .1)
    .sort((a, b) => (+a.getAttribute('x')) - (+b.getAttribute('x')));

  ORIG['4-1s-u4-t1'] = ({ question, prompt }) => {
    const svg = prompt.querySelector('svg[aria-label="처음 도형과 빈 칸 7개"]');
    if (!svg || !question.answerVisual) return null;
    const rects = cellRects(svg);
    if (rects.length !== 8) return null;
    const source = {
      x: +rects[0].getAttribute('x'), y: +rects[0].getAttribute('y'),
      w: +rects[0].getAttribute('width'), h: +rects[0].getAttribute('height')
    };
    const inSource = p => p[0] >= source.x - .5 && p[0] <= source.x + source.w + .5
      && p[1] >= source.y - .5 && p[1] <= source.y + source.h + .5;
    const sourcePolys = [...svg.querySelectorAll('polygon')].map(el => points(el)).filter(pts => pts.length >= 3 && pts.every(inSource));
    const sourceLines = [...svg.querySelectorAll('line')].map(el => [
      [+el.getAttribute('x1'), +el.getAttribute('y1')], [+el.getAttribute('x2'), +el.getAttribute('y2')]
    ]).filter(line => line.every(inSource));
    if (sourcePolys.length !== 1 || sourceLines.length !== 1) return null;

    const template = document.createElement('template');
    template.innerHTML = String(question.answerVisual);
    const answerSvg = template.content.querySelector('svg');
    if (!answerSvg) return null;
    const answerPolys = [...answerSvg.querySelectorAll('polygon')].map(points).filter(p => p.length >= 3).sort((a, b) => bounds(a).x - bounds(b).x);
    const answerLines = [...answerSvg.querySelectorAll('line')].map(el => [
      [+el.getAttribute('x1'), +el.getAttribute('y1')], [+el.getAttribute('x2'), +el.getAttribute('y2')]
    ]).sort((a, b) => Math.min(a[0][0], a[1][0]) - Math.min(b[0][0], b[1][0]));
    if (answerPolys.length !== 4 || answerLines.length !== 4) return null;

    const codes = ['id', 'r90', 'r180', 'r270'];
    const sourcePoly = sourcePolys[0].map(p => [p[0] - source.x, p[1] - source.y]);
    const sourceLine = sourceLines[0].map(p => [p[0] - source.x, p[1] - source.y]);
    const moved = code => ({
      poly: sourcePoly.map(p => K.movePoint(code, p, source.w, source.h)),
      line: sourceLine.map(p => K.movePoint(code, p, source.w, source.h))
    });
    const normalize = (pts, box) => pts.map(p => [ROUND(p[0] - box.x), ROUND(p[1] - box.y)]);
    const matches = codes.every((code, i) => {
      const got = moved(code), gb = bounds(got.poly), wantPoly = answerPolys[i], wb = bounds(wantPoly);
      const wantLine = answerLines[i];
      return K.polyKey(normalize(got.poly, gb)) === K.polyKey(normalize(wantPoly, wb))
        && segmentKey(normalize(got.line, gb)) === segmentKey(normalize(wantLine, wb));
    });
    if (!matches) return null;

    const on = K.targets(prompt, [svg])(svg);
    const drawIn = (code, slot) => {
      const g = moved(code), bx = bounds(g.poly),
        poly = normalize(g.poly, bx).map(p => [source.x + p[0] + (+slot.getAttribute('x')) - source.x, source.y + p[1] + (+slot.getAttribute('y')) - source.y]),
        line = normalize(g.line, bx).map(p => [p[0] + (+slot.getAttribute('x')), p[1] + (+slot.getAttribute('y'))]);
      return [
        K.path(on, pathData(poly, true), '#9a9a9a', { fill: 1, w: 0 }),
        K.path(on, pathData(poly, true), 'rust', { w: 2.6 }),
        K.path(on, pathData(line), 'rust', { w: 2.1 })
      ];
    };
    const sayings = [
      '밀기는 모양과 방향을 그대로 두어요. 처음 모양을 첫 빈칸에 그려요.',
      '시계 방향으로 직각만큼 돌린 모양을 다음 빈칸에 그려요.',
      '반 바퀴 돌린 모양을 그 옆 빈칸에 이어 그려요.'
    ];
    const work = ['밀기: 모양과 방향은 그대로', '90° 돌린 모양', '180° 돌린 모양', '270° 돌린 모양'];
    const steps = codes.slice(0, 3).map((code, i) => st(sayings[i], work[i], drawIn(code, rects[i + 1]), [], ''));
    steps.push(st('마지막 모양을 네 번째 빈칸에 그려요. 남는 칸은 비워 둬요.', work[3], drawIn(codes[3], rects[4]), [], ''));
    const result = K.spec('밀기·뒤집기·돌리기로 얻는 모양', ['처음 도형'], steps);
    result.answerStep = { ops: [], hl: [] };
    result.boardAnswer = '빈칸에 움직인 도형을 그리기';
    result.answerInPrompt = true;
    return result;
  };
})(window);
