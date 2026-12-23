/* 문제 그림 위에 판서(각 표시·선·글씨)를 얹고, 지문 글을 형광펜으로 표시한다.
   문제 DOM은 고치지 않는다: 그림 SVG 맨 끝에 <g class="ad-layer"> 하나만 붙였다 뗀다.
   좌표는 그림(viewBox) 좌표, 각도는 수학 각도(오른쪽 0°, 반시계 방향). */
(function (root) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const COL = { blue: '#2f6fb0', green: '#2f7a4d', rust: '#c0522d', ink: '#35483b', amber: '#b9770e' };
  const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
  const pt = (c, r, a) => [c[0] + r * Math.cos(rad(a)), c[1] - r * Math.sin(rad(a))];
  const ang = (from, to) => ((deg(Math.atan2(-(to[1] - from[1]), to[0] - from[0])) % 360) + 360) % 360;
  const r1 = n => Math.round(n * 10) / 10;
  const UNK = /^[㉠-㉿]$/u;

  function mk(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs || {}) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  function isect(p1, p2, p3, p4) {
    const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
    const a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0];
    return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d];
  }

  /* 그림 안의 각도 호(A 명령)와 글자를 읽어, 호마다 중심·반지름·시작각·크기·이름표를 만든다 */
  function parse(svg) {
    const texts = [...svg.querySelectorAll('text')].map(el => ({ el, s: el.textContent.trim(), x: +el.getAttribute('x'), y: +el.getAttribute('y') }));
    const arcs = [];
    svg.querySelectorAll('path').forEach(p => {
      const m = (p.getAttribute('d') || '').trim().match(/^M\s*(-?[\d.]+)[ ,]\s*(-?[\d.]+)\s*A\s*([\d.]+)[ ,]\s*([\d.]+)\s+0\s+(\d)[ ,]\s*(\d)\s+(-?[\d.]+)[ ,]\s*(-?[\d.]+)\s*$/);
      if (!m) return;
      const [x0, y0, rr, , fa, fs, x1, y1] = m.slice(1).map(Number);
      const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy);
      if (!L) return;
      const r = Math.max(rr, L / 2), ux = dx / L, uy = dy / L, nx = -uy, ny = ux, h = Math.sqrt(Math.max(0, r * r - L * L / 4));
      const sg = fa === fs ? -1 : 1;
      const c = [(x0 + x1) / 2 + sg * h * nx, (y0 + y1) / 2 + sg * h * ny];
      const a0 = ang(c, [x0, y0]), a1 = ang(c, [x1, y1]);
      const start = fs === 0 ? a0 : a1, span = fs === 0 ? (a1 - a0 + 360) % 360 : (a0 - a1 + 360) % 360;
      const arc = { c, r, start, span, end: start + span, label: '', text: null };
      const mid = pt(c, r, start + span / 2);
      let best = 1e9;
      texts.forEach(t => { if (!t.s) return; const d = Math.hypot(t.x - mid[0], t.y - mid[1]); if (d < best && d < 80) { best = d; arc.label = t.s; arc.text = t; } });
      arcs.push(arc);
    });
    const paths = [...svg.querySelectorAll('path')];
    return {
      arcs, texts,
      num: () => arcs.filter(a => /^\d+°$/.test(a.label)),
      unk: ch => arcs.find(a => a.label === ch),
      poly: i => { const d = paths[i] ? paths[i].getAttribute('d') : ''; const n = (d.match(/-?\d+(?:\.\d+)?/g) || []).map(Number); const out = []; for (let k = 0; k + 1 < n.length; k += 2) out.push([n[k], n[k + 1]]); return out; },
      val: a => parseInt(a.label, 10)
    };
  }

  /* ---- 그림 위 판서 ---- */
  function wedge(g, o) {
    const { c, r, col, lab, fresh, i } = o;
    let { start, end } = o; if (end < start) end += 360;
    const span = end - start, p0 = pt(c, r, start), p1 = pt(c, r, end), large = span > 180 ? 1 : 0;
    const delay = fresh ? `${(i * GAP).toFixed(2)}s` : '0s';
    const cls = fresh ? '' : ' is-static';
    const fill = mk('path', { d: `M${r1(c[0])} ${r1(c[1])}L${r1(p0[0])} ${r1(p0[1])}A${r} ${r} 0 ${large} 0 ${r1(p1[0])} ${r1(p1[1])}Z`, fill: col, 'fill-opacity': o.fill ?? .2, stroke: 'none', class: 'ad-fade' + cls }, g);
    const arc = mk('path', { d: `M${r1(p0[0])} ${r1(p0[1])}A${r} ${r} 0 ${large} 0 ${r1(p1[0])} ${r1(p1[1])}`, fill: 'none', stroke: col, 'stroke-width': 3, 'stroke-linecap': 'round', pathLength: 1, class: 'ad-pen' + cls }, g);
    fill.style.animationDelay = arc.style.animationDelay = delay;
    if (lab) text(g, { c: pt(c, o.lr || r + 13, o.la ?? (start + span / 2)), s: lab, col, size: o.size || 22, fresh, i: i + .5 });
  }
  /* 손글씨 글꼴(LV Hand)은 같은 크기에서 폭이 1.4~1.6배 좁다. 판서 파일들의 size 값은 그대로 두고 여기서 키워 같은 자리를 차지하게 한다. */
  const HAND_SCALE = 1.65;
  function text(g, o) {
    const size = Math.round((o.size || 22) * HAND_SCALE * 10) / 10;
    const t = mk('text', { x: r1(o.c[0]), y: r1(o.c[1] + size * .3), 'text-anchor': 'middle', 'font-size': size, fill: o.col || COL.ink, stroke: '#fffdf6', 'stroke-width': 3.2, 'paint-order': 'stroke', class: 'ad-hand' + (o.fresh ? ' ad-fade' : ' is-static'), 'font-weight': 700 }, g);
    t.textContent = o.s;
    if (o.transform) t.setAttribute('transform', o.transform);
    else {
      const flip = (g.ownerSVGElement?.style.transform || '').match(/scale\(\s*(-?1)\s*,\s*(-?1)\s*\)/);   // 뒤집거나 돌린 그림에서도 글자는 바로
      if (flip) t.setAttribute('transform', `translate(${r1(o.c[0])} ${r1(o.c[1])}) scale(${flip[1]} ${flip[2]}) translate(${-r1(o.c[0])} ${-r1(o.c[1])})`);
    }
    if (o.fresh) t.style.animationDelay = `${((o.i || 0) * GAP).toFixed(2)}s`;
    return t;
  }

  /* 표시를 하나씩 긋는 간격(초). 한 단계에 표시가 많으면 좁혀 다 그려지기까지 4초를 넘기지 않는다. */
  let GAP = .45;
  function drawOps(g, fig, ops, fresh) {
    GAP = Math.min(.45, 3.6 / Math.max(1, ops.length));
    ops.forEach((op, i) => {
      const col = COL[op.col] || op.col || COL.blue, cls = fresh ? '' : ' is-static';
      const arcOf = () => (typeof op.of === 'object' ? op.of : fig.arcs.find(a => a.label === op.of));
      if (op.k === 'by' || op.k === 'opp' || op.k === 'comp') {
        const a = arcOf(); if (!a) return;
        const s = op.k === 'by' ? a.start : op.k === 'opp' ? a.start + 180 : a.end, e = op.k === 'comp' ? a.start + 360 : s + a.span;
        let lr = op.lr;
        if (op.lab && a.text && UNK.test(a.label)) lr = Math.hypot(a.text.x - a.c[0], a.text.y - a.c[1]) + 22;   // 원래 ㉠ 글자와 겹치지 않게 한 칸 밖에 쓴다
        wedge(g, { c: a.c, r: a.r + (op.dr ?? 9), start: s, end: e, col, lab: op.lab, la: op.la, lr, size: op.size, fill: op.fill, fresh, i });
      } else if (op.k === 'w') {
        const c = op.c || arcOf().c;
        wedge(g, { c, r: op.r || 46, start: op.a0, end: op.a1, col, lab: op.lab, la: op.la, lr: op.lr, size: op.size, fill: op.fill, fresh, i });
      } else if (op.k === 'poly') {
        const d = op.pts.map((p, k) => `${k ? 'L' : 'M'}${r1(p[0])} ${r1(p[1])}`).join('') + 'Z';
        const f = mk('path', { d, fill: col, 'fill-opacity': op.fill ?? .1, stroke: 'none', class: 'ad-fade' + cls }, g);
        const l = mk('path', { d, fill: 'none', stroke: col, 'stroke-width': 2.2, 'stroke-linejoin': 'round', pathLength: 1, class: 'ad-pen' + cls }, g);
        f.style.animationDelay = l.style.animationDelay = fresh ? `${(i * GAP).toFixed(2)}s` : '0s';
      } else if (op.k === 'ring') {
        const t = fig.texts.filter(x => x.s === op.text)[op.nth || 0]; if (!t) return;
        const b = t.el.getBBox();
        const e = mk('ellipse', { cx: r1(b.x + b.width / 2), cy: r1(b.y + b.height / 2), rx: r1(b.width / 2 + 6), ry: r1(b.height / 2 + 3.5), fill: 'none', stroke: col, 'stroke-width': 2.2, pathLength: 1, class: 'ad-pen' + cls }, g);
        e.style.animationDelay = fresh ? `${(i * GAP).toFixed(2)}s` : '0s';
      } else if (op.k === 'p') {   // 임의 모양: d(필수), fill(투명도), w(선 굵기), dash
        if (op.fill) { const f = mk('path', { d: op.d, fill: col, 'fill-opacity': op.fill, stroke: 'none', class: 'ad-fade' + cls }, g); f.style.animationDelay = fresh ? `${(i * GAP).toFixed(2)}s` : '0s'; }
        if (op.w !== 0) { const l = mk('path', { d: op.d, fill: 'none', stroke: col, 'stroke-width': op.w || 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: (op.dash ? 'ad-fade' : 'ad-pen') + cls }, g); if (op.dash) l.setAttribute('stroke-dasharray', op.dash); else l.setAttribute('pathLength', 1); l.style.animationDelay = fresh ? `${(i * GAP).toFixed(2)}s` : '0s'; }
      } else if (op.k === 'c') {   // 동그라미·점: c(중심), r, fill(투명도), w
        const e = mk('circle', { cx: r1(op.c[0]), cy: r1(op.c[1]), r: op.r || 12, fill: op.fill ? col : 'none', 'fill-opacity': op.fill || 0, stroke: op.w === 0 ? 'none' : col, 'stroke-width': op.w || 2.4, pathLength: 1, class: 'ad-pen' + cls }, g);
        e.style.animationDelay = fresh ? `${(i * GAP).toFixed(2)}s` : '0s';
      } else if (op.k === 't') {
        text(g, { c: op.c, s: op.s, col, size: op.size, transform: op.transform, fresh, i });
      } else if (op.k === 'l') {
        const l = mk('path', { d: `M${r1(op.p[0])} ${r1(op.p[1])}L${r1(op.q[0])} ${r1(op.q[1])}`, stroke: col, 'stroke-width': op.w || 2.4, 'stroke-linecap': 'round', fill: 'none', pathLength: 1, class: 'ad-pen' + cls }, g);
        l.style.animationDelay = fresh ? `${(i * GAP).toFixed(2)}s` : '0s';
      }
    });
  }

  function clearLayer(prompt) { prompt.querySelectorAll('.ad-layer').forEach(n => n.remove()); }

  /* 단계 0..index 까지의 판서를 그림에 얹는다. 지난 단계는 흐리게, 이번 단계는 펜으로 그리듯 */
  function paintFigure(prompt, steps, index, fig, finished = false) {
    clearLayer(prompt);
    const marked = [...prompt.querySelectorAll('svg[data-board-target]')];
    const targets = marked.length ? marked : [prompt.querySelector('svg')].filter(Boolean);
    targets.forEach((svg, n) => {
      const g = mk('g', { class: 'ad-layer', 'pointer-events': 'none' }, svg);
      const f = fig && !n ? fig : parse(svg);
      // solo 단계: 그 뒤에 그림 표시가 있는 단계가 나오면 지운다(개수 세기처럼 단계마다 그 단계 표시만 보이게).
      const lastShown = steps.reduce((m, s, i) => (i <= index && s && s.ops && s.ops.length ? i : m), -1);
      steps.forEach((st, k) => {
        if (k > index || !st || !st.ops) return;
        if (st.solo && k < lastShown) return;
        const ops = st.ops.filter(op => (op.on || 0) === n); if (!ops.length) return;
        const cls = k < index ? 'is-old is-static' : (finished ? 'is-static' : 'is-now');
        const grp = mk('g', { class: cls }, g);
        drawOps(grp, f, ops, k === index && !finished);
      });
    });
  }

  /* ---- 지문 형광펜 ---- */
  function highlight(prompt, overlay, tokens, fresh) {
    if (!tokens || !tokens.length) return;
    const base = prompt.getBoundingClientRect();
    const walker = document.createTreeWalker(prompt, NodeFilter.SHOW_TEXT, { acceptNode(n) { return n.parentElement && !n.parentElement.closest('.ad-question-marks,script,style,svg') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; } });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    let k = 0;
    [...new Set(tokens)].forEach(token => {
      const re = new RegExp(`(?<![0-9.])${token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![0-9.])`, 'gu');
      nodes.forEach(node => {
        re.lastIndex = 0; let m;
        while ((m = re.exec(node.nodeValue))) {
          const range = document.createRange(); range.setStart(node, m.index); range.setEnd(node, m.index + token.length);
          [...range.getClientRects()].forEach(rc => {
            const y = rc.bottom - base.top - 2, x0 = rc.left - base.left - 1, x1 = rc.right - base.left + 1;
            const rect = mk('path', { d: `M${r1(x0)} ${r1(y)}Q${r1((x0 + x1) / 2)} ${r1(y + 3)} ${r1(x1)} ${r1(y - .5)}`, pathLength: 1, class: 'ad-ul' + (fresh ? '' : ' is-static') }, overlay);
            if (fresh) rect.style.animationDelay = `${(k * .12).toFixed(2)}s`; k++;
          });
        }
      });
    });
  }

  /* ---- 글로 적힌 보기(㉠, ㉡, ① …)에 ○·× 표시 ---- */
  /* marks = [[보기 기호, 'o'|'x', 이번 단계에 새로 긋는가]]. 보기 줄(글이 그 기호로 시작)을 먼저 찾고, 없으면 처음 나온 곳. 그림(svg) 안의 기호는 ops로 그린다. */
  function markOptions(prompt, overlay, marks) {
    if (!marks || !marks.length) return;
    const base = prompt.getBoundingClientRect();
    const walker = document.createTreeWalker(prompt, NodeFilter.SHOW_TEXT, { acceptNode(n) { return n.parentElement && !n.parentElement.closest('.ad-question-marks,script,style,svg') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; } });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    let k = 0;
    marks.forEach(([key, kind, fresh]) => {
      const node = nodes.find(n => n.nodeValue.trimStart().startsWith(key)) || nodes.find(n => n.nodeValue.includes(key));
      if (!node) return;
      const at = node.nodeValue.indexOf(key), range = document.createRange();
      range.setStart(node, at); range.setEnd(node, at + key.length);
      const rc = range.getClientRects()[0]; if (!rc) return;
      const r = r1(Math.max(rc.width, 14) / 2 + 3), x = r1(Math.max(r + 1.5, (rc.left + rc.right) / 2 - base.left)), y = r1((rc.top + rc.bottom) / 2 - base.top);   // 왼쪽 끝 기호도 잘리지 않게
      const d = kind === 'o' ? `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0` : `M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`;
      const path = mk('path', { d, pathLength: 1, class: `ad-opt ad-opt-${kind === 'o' ? 'o' : 'x'}` + (fresh ? '' : ' is-static') }, overlay);
      if (fresh) path.style.animationDelay = `${(k++ * .35).toFixed(2)}s`;
    });
  }

  /* ---- 문제의 표 빈칸에 손글씨로 쓰기 ---- */
  /* items = [[빈칸 차례(0부터), 값, 이번 단계에 새로 쓰는가]]. 표의 글은 고치지 않고 그 칸 위에 얹는다. */
  const blankCells = prompt => [...prompt.querySelectorAll('table td')].filter(td => !td.textContent.trim() && !td.querySelector('svg,img'));
  function writeCells(prompt, overlay, items) {
    if (!items || !items.length) return;
    const base = prompt.getBoundingClientRect(), blanks = blankCells(prompt);
    let k = 0;
    items.forEach(([n, value, fresh]) => {
      const td = blanks[n]; if (!td) return;
      const rc = td.getBoundingClientRect(), size = Math.min(27, rc.height * .92);
      const t = mk('text', { x: r1((rc.left + rc.right) / 2 - base.left), y: r1((rc.top + rc.bottom) / 2 - base.top + size * .32), 'text-anchor': 'middle', 'font-size': r1(size), class: 'ad-cell' + (fresh ? '' : ' is-static') }, overlay);
      t.textContent = String(value);
      if (fresh) t.style.animationDelay = `${(.5 + k++ * .18).toFixed(2)}s`;
    });
  }

  /* ---- 지문 아래 글 표시 ---- */
  /* 분수 마크업은 자식 분자·분모를 나누어 읽는다. 문제은행에는 .math-fraction 외에
     .source62-deep-fraction처럼 top/bottom 이름을 쓰는 HTML 분수도 있다. */
  function plainOf(root) {
    const c = root.cloneNode(true);
    c.querySelectorAll('.math-unit sup').forEach(u => { u.textContent = u.textContent === '3' ? '³' : u.textContent === '2' ? '²' : u.textContent; });
    const className = node => node.getAttribute('class') || '';
    const isMixed = node => /(?:^|[-_])mixed[-_]?number(?:$|[-_])/iu.test(className(node));
    const isFraction = node => /fraction|frac/iu.test(className(node));
    const fractionParts = node => {
      const children = [...node.children];
      const top = children.find(child => /(?:^|[-_])(?:numerator|numer|top)(?:$|[-_])/iu.test(className(child)));
      const bottom = children.find(child => /(?:^|[-_])(?:denominator|denom|bottom)(?:$|[-_])/iu.test(className(child)));
      if (top && bottom) return [top, bottom];
      if (isFraction(node) && !/(?:__|[-_])(?:top|bottom|numerator|numer|denominator|denom)(?:$|[-_])/iu.test(className(node)) && children.length >= 2) return [children[0], children[1]];
      return null;
    };
    const read = node => {
      if (node.nodeType === Node.TEXT_NODE) return node.nodeValue;
      if (node.nodeType !== Node.ELEMENT_NODE) return '';
      const children = [...node.children];
      if (isMixed(node)) {
        const fraction = children.find(child => fractionParts(child) || isFraction(child));
        const whole = children.find(child => child !== fraction);
        if (fraction) return `${whole ? read(whole) : ''} ${read(fraction)}`.trim();
      }
      const parts = fractionParts(node);
      if (parts) {
        const top = read(parts[0]), bottom = read(parts[1]);
        const group = text => /[+\\-×÷]/u.test(text) || text.includes('/') ? `(${text})` : text;
        return `${group(top)}/${group(bottom)}`;
      }
      return [...node.childNodes].map(read).join('');
    };
    return read(c);
  }
  function promptText(prompt) {
    const c = prompt.cloneNode(true);
    c.querySelectorAll('svg,.ad-question-marks').forEach(n => n.remove());
    return plainOf(c).replace(/\s+/g, ' ').trim();
  }
  function autoNote(prompt) {
    const noTable = prompt.cloneNode(true); noTable.querySelectorAll('table').forEach(n => n.remove());
    const text = promptText(noTable), svg = prompt.querySelector('svg');
    let ask = '';
    const sentence = text.split(/(?<=[.?!])\s+/u).find(s => /구하/u.test(s));
    if (sentence) {
      let head = sentence.replace(/\s*(?:을|를)?\s*구하(?:세요|시오|여라|시오)?[^]*$/u, '');
      if (/에서\s/u.test(head)) head = head.slice(head.lastIndexOf('에서 ') + 3);
      else if (/,\s/u.test(head) && !/[㉠-㉿]\s*,\s*$/u.test(head.slice(0, head.lastIndexOf(', ') + 2))) head = head.slice(head.lastIndexOf(', ') + 2);
      ask = head.trim();
    }
    const given = [];
    const add = s => { if (s && !given.includes(s)) given.push(s); };
    if (svg) svg.querySelectorAll('text').forEach(t => { const s = t.textContent.trim(); if (/^\d+(?:\.\d+)?\s*[°a-zA-Z가-힣%]*$/u.test(s)) add(s); });
    const fractionRe = /\d+ \d+\/\d+|\d+\/\d+/gu;
    (text.match(fractionRe) || []).forEach(f => add(f));
    (text.replace(fractionRe, ' ').match(/\d+(?:\.\d+)?\s*(?:°|cm|m|km|g|kg|L|mL|%|개|명|원|장|번|시간|분|초)?/gu) || []).slice(0, 8).forEach(s => add(s.trim()));
    return { ask, given: given.slice(0, 8) };
  }

  root.FigureMarks = { plainOf, parse, paintFigure, highlight, markOptions, writeCells, blankCells, autoNote, clearLayer, isect, ang, pt, COL };
})(window);
