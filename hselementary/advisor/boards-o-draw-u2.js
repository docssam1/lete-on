/* 원문 전용 판서: 일품 4-1 단원 2의 작도 문항.
   문제 그림과 question.answerVisual의 SVG가 같은 좌표계를 쓰는지 확인한 뒤,
   답 그림에만 추가된 선·각호·표시를 빈 그림 위에 펜으로 그린다. */
(function (root) {
  'use strict';
  const ORIG = root.AdvisorOriginalSpecs = root.AdvisorOriginalSpecs || {};
  const K = root.AdvisorMoveKit;
  const kit = root.AdvisorBoardKit;
  if (!K || !kit) return;
  const { st, R } = kit;
  const DRAW_IDS = [
    '4-1i-u2-p106-practice-4',
    '4-1i-u2-p106-practice-8'
  ];
  const SHAPES = 'path,line,polyline,polygon,rect,circle,ellipse';
  const round = n => Math.round(n * 10) / 10;
  const nums = s => (String(s || '').match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
  const signature = node => {
    const tag = node.tagName.toLowerCase();
    if (tag === 'text') return `text|${node.textContent.trim()}|${node.getAttribute('x')}|${node.getAttribute('y')}`;
    if (tag === 'path') return `path|${node.getAttribute('d') || ''}`;
    if (tag === 'line') return `line|${['x1','y1','x2','y2'].map(k => node.getAttribute(k)).join('|')}`;
    if (tag === 'polyline' || tag === 'polygon') return `${tag}|${node.getAttribute('points') || ''}`;
    return `${tag}|${['x','y','cx','cy','r','rx','ry','width','height'].map(k => node.getAttribute(k) || '').join('|')}`;
  };
  const pathFor = node => {
    const tag = node.tagName.toLowerCase();
    if (tag === 'path') return node.getAttribute('d') || '';
    if (tag === 'line') return `M${node.getAttribute('x1')} ${node.getAttribute('y1')}L${node.getAttribute('x2')} ${node.getAttribute('y2')}`;
    if (tag === 'polyline' || tag === 'polygon') {
      const p = nums(node.getAttribute('points'));
      if (p.length < 4 || p.length % 2) return '';
      return Array.from({ length: p.length / 2 }, (_, i) => `${i ? 'L' : 'M'}${round(p[2 * i])} ${round(p[2 * i + 1])}`).join('') + (tag === 'polygon' ? 'Z' : '');
    }
    if (tag === 'rect') {
      const x = +node.getAttribute('x') || 0, y = +node.getAttribute('y') || 0;
      const w = +node.getAttribute('width') || 0, h = +node.getAttribute('height') || 0;
      return `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
    }
    return '';
  };
  const inherited = (node, key, fallback) => node.getAttribute(key) || node.parentElement?.closest(`[${key}]`)?.getAttribute(key) || node.ownerSVGElement?.getAttribute(key) || fallback;

  function build({ question, prompt }) {
    if (!question.answerVisual) return null;
    const source = prompt.querySelector('svg');
    if (!source) return null;
    const template = document.createElement('template');
    template.innerHTML = String(question.answerVisual);
    const answer = template.content.querySelector('svg');
    if (!answer) return null;
    const sourceBox = (source.getAttribute('viewBox') || '').split(/[ ,]+/).map(Number);
    const answerBox = (answer.getAttribute('viewBox') || '').split(/[ ,]+/).map(Number);
    if (sourceBox.length !== 4 || answerBox.length !== 4 || sourceBox.slice(0, 3).some((v, i) => v !== answerBox[i]) || answerBox[3] < sourceBox[3]) return null;

    const sourceNodes = [...source.querySelectorAll(`${SHAPES},text`)].filter(n => !n.closest('.ad-layer'));
    const answerNodes = [...answer.querySelectorAll(`${SHAPES},text`)];
    const sourceGeometry = sourceNodes.filter(n => n.tagName.toLowerCase() !== 'text');
    const sourceKeys = new Set(sourceGeometry.map(signature));
    const answerKeys = new Set(answerNodes.map(signature));
    if (!sourceGeometry.length || sourceGeometry.some(n => !answerKeys.has(signature(n)))) return null;
    const extra = answerNodes.filter(n => !sourceKeys.has(signature(n)));
    const on = K.targets(prompt, [source])(source);
    const ops = [];
    extra.forEach(node => {
      const tag = node.tagName.toLowerCase();
      if (tag === 'text') {
        const text = node.textContent.trim();
        if (!text || sourceNodes.some(n => n.tagName.toLowerCase() === 'text' && n.textContent.trim() === text)) return;
        const x = +node.getAttribute('x'), y = +node.getAttribute('y');
        const size = +node.getAttribute('font-size') || 14;
        if (Number.isFinite(x) && Number.isFinite(y)) ops.push(K.label(on, [x, y], text, R, size));
        return;
      }
      if (tag === 'circle' || tag === 'ellipse') {
        const cx = +node.getAttribute('cx'), cy = +node.getAttribute('cy');
        const rx = +(node.getAttribute('rx') || node.getAttribute('r')), ry = +(node.getAttribute('ry') || node.getAttribute('r'));
        if (![cx, cy, rx, ry].every(Number.isFinite) || Math.abs(rx - ry) > .1) return;
        ops.push(K.circle(on, [cx, cy], rx, R, { fill: node.getAttribute('fill') && node.getAttribute('fill') !== 'none' ? 1 : 0, w: +inherited(node, 'stroke-width', 1.4) }));
        return;
      }
      const d = pathFor(node);
      if (!d) return;
      const fill = inherited(node, 'fill', 'none');
      const fillOpacity = +(node.getAttribute('fill-opacity') || node.parentElement?.getAttribute('fill-opacity') || 0);
      const stroke = inherited(node, 'stroke', '#222');
      const strokeWidth = +inherited(node, 'stroke-width', 1.4);
      const dash = inherited(node, 'stroke-dasharray', '');
      ops.push(K.path(on, d, R, {
        fill: fill !== 'none' && fill !== 'transparent' ? (fillOpacity || .16) : undefined,
        w: stroke === 'none' ? 0 : strokeWidth,
        dash: dash && dash !== 'none' ? dash : undefined
      }));
    });
    if (ops.length < 2 || !ops.some(op => op.k === 'p' || op.k === 'l')) return null;
    return {
      ask: '그릴 각의 모양',
      given: ['주어진 선분과 각의 크기'],
      steps: [
        st('각의 꼭짓점과 기준 선분을 확인해요.', '', [], [], ''),
        st('기준 선분에서 필요한 각을 차례로 그려요.', '', [], [], '')
      ],
      answerStep: { ops, hl: [] }
    };
  }
  DRAW_IDS.forEach(id => { ORIG[id] = build; });
})(window);
