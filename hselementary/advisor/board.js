/* Step by step handwritten lesson board. The question's own DOM is never rewritten. */
(function (root) {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const GREEN = '#416448';
  const RUST = '#a85f48';
  const INK = '#35483b';
  const glyphs = {
    '0': ['M.5 .06 C.05 .06 .08 .95 .5 .95 C.94 .95 .94 .06 .5 .06'],
    '1': ['M.25 .28 L.52 .05 L.52 .95', 'M.27 .95 L.79 .95'],
    '2': ['M.2 .25 C.2 .04 .81 .02 .82 .25 C.83 .39 .69 .5 .53 .64 L.2 .94 L.86 .94'],
    '3': ['M.18 .16 C.42 .02 .8 .08 .81 .29 C.82 .43 .66 .5 .5 .5', 'M.5 .5 C.72 .49 .88 .59 .83 .78 C.78 1 .39 1 .18 .84'],
    '4': ['M.69 .96 L.69 .05 L.15 .65 L.88 .65'],
    '5': ['M.81 .08 L.27 .08 L.23 .45 C.42 .34 .78 .38 .84 .62 C.97 1 .38 1 .17 .82'],
    '6': ['M.79 .1 C.48 .05 .17 .34 .18 .67 C.18 .99 .81 1 .84 .69 C.86 .43 .49 .36 .2 .61'],
    '7': ['M.14 .1 L.87 .1 L.43 .96'],
    '8': ['M.5 .49 C.19 .39 .25 .06 .51 .06 C.78 .06 .81 .39 .5 .49 C.13 .6 .2 .96 .51 .96 C.83 .96 .87 .6 .5 .49 Z'],
    '9': ['M.8 .42 C.55 .62 .18 .56 .18 .31 C.18 .02 .81 .01 .83 .31 L.8 .89'],
    '+': ['M.5 .2 L.5 .8', 'M.2 .5 L.8 .5'],
    '−': ['M.2 .5 L.8 .5'], '-': ['M.2 .5 L.8 .5'],
    '=': ['M.22 .38 L.78 .38', 'M.22 .63 L.78 .63'],
    '<': ['M.75 .12 L.22 .5 L.75 .88'],
    '>': ['M.25 .12 L.78 .5 L.25 .88'],
    '×': ['M.22 .22 L.78 .78', 'M.78 .22 L.22 .78'],
    '÷': ['M.22 .5 L.78 .5', 'M.5 .2 L.5 .21', 'M.5 .79 L.5 .8'],
    '(': ['M.62 .08 C.25 .28 .25 .72 .62 .92'],
    ')': ['M.38 .08 C.75 .28 .75 .72 .38 .92'],
    '%': ['M.22 .78 L.78 .22', 'M.25 .19 L.26 .2', 'M.74 .8 L.75 .81'],
    '°': ['M.5 .11 C.23 .11 .23 .43 .5 .43 C.77 .43 .77 .11 .5 .11 Z'],
    '.': ['M.5 .82 L.51 .83'],
    ':': ['M.5 .3 L.51 .31', 'M.5 .72 L.51 .73'],
    '/': ['M.72 .08 L.28 .92']
  };

  function el(tag, attrs, parent) {
    const node = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(k => node.setAttribute(k, attrs[k]));
    if (parent) parent.appendChild(node);
    return node;
  }
  function html(tag, cls, parent, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    if (parent) parent.appendChild(node);
    return node;
  }
  function escRE(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  /* 풀이 한 단계에서 「문제 위에 손으로 적을 것」을 고른다: 판서 자료의 식 줄 → 문장 속 식 → 문장 끝의 결과 값 */
  const UNIT = '(?:\\s?(?:cm²|m²|cm³|m³|cm|mm|km|mL|kg|m|g|L|%|°|개|원|명|번|배|장|쪽|살|점|가지|시간|분|일|군데|칸|마리|그루|송이|권|자루|대|그룹|묶음|줄|바퀴))?';
  /* 분수(3/4, 2 1/3, {㉠}/5)는 한 덩어리로 본다. 잘라 읽으면 틀린 식이 적힌다 */
  const PART = '(?:\\{[^{}\\n]{1,40}\\}|[\\d□]+)';
  const FRAC = '\\(*(?:\\d+\\s)?' + PART + '\\/' + PART + '\\)*';
  /* 「2억 5000만」의 억·만·조도 한 수다. 잘라 읽으면 「5=10」 같은 틀린 식이 된다 */
  const NUM = '[\\d㉠-㉿□(][\\d,.°㉠-㉿□()]*(?:(?:조(?!각)|억|만(?!큼|\\s?(?:맞|식|곱)))\\)*(?:\\s?\\(*[\\d,]+[조억만]\\)*)*(?:\\s?[\\d,]+(?![\\d,]|\\s?[개명원장번]))?)?';
  const TERM = '(?:' + FRAC + '|' + NUM + ')' + UNIT;
  const EXPR = new RegExp('(?:' + TERM + '\\s*(?:[+−×÷=<>]|-(?=\\s*[\\d(㉠-㉿□])|…)\\s*)+' + TERM, 'gu');
  const TAIL = new RegExp('([\\d㉠-㉿□{][\\d,.\\s°\\/{}]*' + UNIT + ')\\s*(?:입니다|이다|이 됩니다|가 됩니다|이에요|예요)?[.]?$', 'u');
  function workLines(t) {
    const parts = String(t).split('\n');
    if (parts[0].trim().startsWith('※')) return [];   // 답지 기준 표시는 문제 위에 적지 않는다
    if (parts.length > 1) return parts.slice(1).map(x => x.trim()).filter(Boolean);
    const text = parts[0].replace(/\s+/gu, ' ').trim();
    /* 괄호 안에 우리말이 있으면 식이 「27×」처럼 잘린다. 잘린 식은 버리고 아래의 메모로 적는다 */
    const whole = x => x && !/[=+\-−×÷]$/u.test(x) && x.split('(').length === x.split(')').length;
    /* 앞뒤에 연산 기호나 붙은 글자가 남는 것은 잘린 식이므로 적지 않는다 */
    const OPS = '[+−×÷=<>\\/∗•⊤⊥↑↓▷◁∘⊚♥♡★☆△▲▽▼◎○●◇◆⊙∨∧※*◉◈♣♠■▣◐⊗⊕-]';
    const before = new RegExp(`(?:${OPS}\\s*|[조억만천{}²³.,\\d]|\\d\\s?(?:시간|km|kg|cm|분|m|L|일|원|억|만|조)\\s*|\\d[과와]\\s*|[\\d조억만]의\\s*|[\\d)]\\s*:\\s*|[A-Za-z]\\(?|[×÷+−=]\\s*[가-힣]+\\s*)$`, 'u');
    const after = new RegExp(`^(?:\\s*${OPS}|(?:조|억|천|²|³)|\\s?\\d|…|\\s*나머지|[과와]\\s?\\d|\\s*:\\s*[\\d(])`, 'u');
    const cut = m => before.test(text.slice(0, m.index)) || after.test(text.slice(m.index + m[0].length));
    const found = text.match(EXPR) || [];
    const runs = [...text.matchAll(EXPR)].filter(m => !cut(m)).map(m => m[0]).map(x => x.replace(/\([^()\d]*$/u, '').replace(/[,.]$/u, '').trim()).filter(whole);
    if (runs.length) return runs.slice(0, 3);
    const tail = !found.length && text.match(TAIL);   // 잘린 식이 있던 문장은 끝 수만 떼어 적지 않는다
    /* 값만 떼어 「→ 4명」으로 적으면 무엇의 값인지 알 수 없다. 식이 없으면 수가 든 마지막 마디를
       그대로 메모처럼 적는다(이음말과 맺는 서술어만 뺀다). 앞을 잘라 「…」로 시작하게 하지 않는다. */
    const clause = text.split(/므로\s|(?<=[고서면]),\s|(?<=[다요])\.\s/u).filter(x => /\d/u.test(x) || (tail && /[㉠-㉿□]/u.test(x))).pop();
    if (!clause) return [];
    const memo = clause.replace(/^(?:따라서|그러므로|그래서|즉)[,\s]+/u, '').replace(/[.]$/u, '')
      .replace(/(?:(?:이|가) 됩니다|입니다|이다|이에요|예요)$/u, '')
      .replace(/\s*[^\s\d]*니다$/u, '').trim();   // 수가 든 마지막 말은 남긴다
    return memo ? [memo] : [];
  }

  const Board = {
    _host: null, _state: null, _resize: null,
    reset() {
      this._state = null;
      if (this._resize) { window.removeEventListener('resize', this._resize); this._resize = null; }
      if (this._host) this._host.replaceChildren();
      clearPromptMarks();
    },
    show({ steps = [], answer = '', onFinish = function () {}, spec = null } = {}) {
      this.reset();
      this._host = document.getElementById('boardSurface');
      if (!this._host) return;
      this._state = { steps: Array.isArray(steps) ? steps.map(x => (x && typeof x === 'object') ? { ...x, t: String(x.t) } : { t: String(x) }) : [], answer: String(answer), onFinish, spec, index: -1, done: false };
      const shell = html('div', 'ad-board', this._host);
      const paper = html('div', 'ad-board-paper', shell);
      const svg = html('div', 'ad-board-ink', paper); svg.setAttribute('role', 'group'); svg.setAttribute('aria-label', '손글씨 풀이 판서');
      const caption = html('p', 'ad-board-caption', paper, '풀이 시작을 누르면 한 단계씩 써 내려갑니다.');
      const nav = html('div', 'ad-board-nav', shell);
      const prev = html('button', 'ad-board-button ad-board-prev', nav, '← 이전');
      prev.type = 'button'; prev.disabled = true;
      const counter = html('span', 'ad-board-count', nav, '준비'); counter.setAttribute('aria-live', 'polite');
      const next = html('button', 'ad-board-button ad-board-next', nav, '풀이 시작 →'); next.type = 'button';
      prev.addEventListener('click', () => this._move(-1));
      next.addEventListener('click', () => this._move(1));
      this._state.ui = { shell, paper, svg, caption, prev, next, counter };
      this._resize = () => { if (this._state && this._state.index >= 0) { this._fresh = false; this._draw(); this._fresh = true; } };
      window.addEventListener('resize', this._resize, { passive: true });
      this._move(1);
    },
    _move(delta) {
      const s = this._state; if (!s) return;
      const max = s.steps.length; // answer is deliberately its own last page
      if (delta > 0 && s.index === max) { s.index = -1; s.done = false; this._move(1); return; }
      if (delta > 0 && s.index < max) s.index++;
      else if (delta < 0 && s.index > 0) s.index--;
      this._draw();
      if (s.index === max && !s.done) { s.done = true; s.onFinish(); }
    },
    _draw() {
      const s = this._state, u = s.ui, index = s.index;
      if (index < 0) return;
      const fresh = this._fresh !== false;
      const isAnswer = index === s.steps.length;
      const relationAnswer = s.answer.match(/^\(1\)\s*[><=],\s*\(2\)\s*[><=],\s*\(3\)\s*[><=],\s*\(4\)\s*[><=]$/u);
      const answerText = relationAnswer ? `답: ${s.answer.replace(/\(\d\)\s*/gu, '').replace(/,\s*/gu, ' ')}` : `답: ${s.answer}`;
      const cur = isAnswer ? null : s.steps[index];
      u.svg.replaceChildren();
      this._markQuestion();
      document.getElementById('answerWrap').hidden = !isAnswer || Boolean(s.spec && s.spec.answerInPrompt);
      let delay = 0;
      /* 레벨업 판서와 같은 글씨: 설명 문장은 고딕, 식과 정답은 손글씨(나눔 펜) */
      /* 글자 하나씩 쓰되 분수(3/4)는 문제은행처럼 쌓은 분수로, 제곱 단위는 위첨자로 쓴다 */
      const notation = window.HSE_MATH_NOTATION;
      const putChars = (parent, text, animate, step) => {
        [...text].forEach(ch => {
          const c = html('span', animate && fresh ? 'ad-ch' : 'ad-ch is-static', parent, ch);
          if (animate && fresh) { c.style.animationDelay = `${delay}ms`; delay += /\s/u.test(ch) ? 0 : step; }
        });
      };
      const putTokens = (parent, tokens, animate, step) => tokens.forEach(token => {
        if (token.type === 'text') putChars(parent, token.value, animate, step);
        else if (token.type === 'fraction') {
          const frac = html('span', 'math-fraction', parent);
          putTokens(html('span', '', frac), token.numerator, animate, step);
          putTokens(html('span', '', frac), token.denominator, animate, step);
        } else if (token.type === 'mixed') {
          const mixed = html('span', 'math-mixed-number', parent);
          putChars(html('span', '', mixed), String(token.whole), animate, step);
          putTokens(mixed, [token.fraction], animate, step);
        } else {
          const unit = html('span', 'math-unit', parent);
          putChars(unit, token.base, animate, step);
          putChars(html('sup', '', unit), token.power, animate, step);
        }
      });
      const putText = (parent, text, animate, step) => putTokens(parent, notation ? notation.tokenize(text) : [{ type: 'text', value: text }], animate, step);
      /* 레벨업 학습 도우미 방식(원장 2026-12-07): 손글씨는 문제 위(아래 여백)에 적어 가고, 오른쪽에는 번호 붙은 설명이 차곡차곡 쌓인다 */
      const upto = isAnswer ? s.steps.length : index + 1;
      s.steps.slice(0, upto).forEach((st, k) => {
        const item = html('div', 'ad-item' + (!isAnswer && k === index ? ' is-now' : ''), u.svg);
        html('b', 'ad-item-no', item, `${k + 1}.`);
        putText(html('p', '', item), st.t.split('\n').join(' · '), false, 0);
      });
      if (isAnswer) putText(html('div', 'ad-item-answer', u.svg), s.answer ? answerText : '풀이를 마쳤어요.', false, 0);
      const scroller = document.querySelector('.question-scroll');
      let current = null;
      if (scroller) {
        const work = html('div', 'ad-work ad-hand'); work.setAttribute('aria-hidden', 'true');
        const promptEl = document.getElementById('questionPrompt'); promptEl.after(work);
        s.steps.slice(0, upto).forEach((st, k) => {
          const lines = Array.isArray(st.work) ? st.work.map(String).map(x => x.trim()).filter(Boolean) : workLines(st.t); if (!lines.length) return;
          const now = !isAnswer && k === index;
          const block = html('div', 'ad-work-block' + (now ? ' is-now' : ''), work);
          html('i', 'ad-work-no', block, String(k + 1));
          const body = html('div', 'ad-work-body', block);
          lines.forEach(line => putText(html('div', 'ad-work-line', body), line, now, 34));
          if (now || (isAnswer && s.spec && s.spec.answerInPrompt && !s.answer)) current = block;
        });
        if (isAnswer && s.answer) {
          const block = html('div', 'ad-work-block is-answer is-now', work);
          putText(html('span', 'ad-work-circle', block), answerText, true, 60);
          current = block;
        }
        if (current) {
          const drawingSteps = s.steps.some(step => step && ((step.ops && step.ops.length) || (step.hl && step.hl.length) || (step.opts && step.opts.length)));
          const hasDrawing = s.spec && (s.spec.keepDrawingVisible || drawingSteps || (s.spec.answerStep?.ops && s.spec.answerStep.ops.length));
          if (isAnswer && hasDrawing) {
            const targets = [...document.querySelectorAll('#questionPrompt svg[data-board-target]')];
            const box = scroller.getBoundingClientRect();
            const fallbackTarget = !targets.length && s.spec.keepDrawingVisible ? document.querySelector('#questionPrompt svg') : null;
            const top = targets.length ? Math.min(...targets.map(target => target.getBoundingClientRect().top))
              : fallbackTarget ? fallbackTarget.getBoundingClientRect().top : NaN;
            if (Number.isFinite(top)) scroller.scrollTop = Math.max(0, scroller.scrollTop + top - box.top - 4);
            else {
              const rect = current.getBoundingClientRect();
              if (rect.bottom > box.bottom) scroller.scrollTop += rect.bottom - box.bottom + 8;
            }
          }
          else {
            const box = scroller.getBoundingClientRect(), r = current.getBoundingClientRect();
            if (r.bottom > box.bottom) scroller.scrollTop += r.bottom - box.bottom + 8;
            if (s.spec && s.spec.alignWorkBlocks) {
              const start = scroller.getBoundingClientRect().top + 6;
              const partial = [...work.querySelectorAll('.ad-work-block')].find(block => {
                const rect = block.getBoundingClientRect();
                return rect.top < start && rect.bottom > start;
              });
              if (partial) scroller.scrollTop += partial.getBoundingClientRect().bottom - start + 6;
            }
          }
          if (!isAnswer && current === work.firstElementChild) this._arrow(scroller, current);
        }
      }
      u.svg.setAttribute('aria-label', isAnswer ? answerText : cur.t.replace(/\n/g, ' '));
      u.caption.textContent = isAnswer ? '마지막 단계 · 정답' : `풀이 ${index + 1}단계`;
      u.counter.textContent = `${index + 1} / ${s.steps.length + 1}`;
      u.prev.disabled = index <= 0;
      u.next.textContent = isAnswer ? '처음부터 다시 ↻' : (index === s.steps.length - 1 ? '정답 확인 →' : '다음 단계 →');
      u.shell.classList.toggle('is-answer', isAnswer);
      u.paper.scrollTop = u.paper.scrollHeight;   // 새로 쓴 설명이 늘 보이게
    },
    /* 문제에서 밑줄 친 곳 → 방금 적은 손글씨로 가는 화살표(가까울 때만) */
    _arrow(scroller, block) {
      const marks = [...scroller.querySelectorAll('.ad-question-marks .ad-mark-underline, .ad-question-marks .ad-ul')];
      if (!marks.length) return;
      const base = scroller.getBoundingClientRect(), to = block.getBoundingClientRect();
      const x1 = to.left - base.left + 40, y1 = to.top - base.top + scroller.scrollTop - 2;
      let best = null;
      marks.forEach(m => { const r = m.getBoundingClientRect(); if (!r.width) return; const x = r.left + r.width / 2 - base.left, y = r.bottom - base.top + scroller.scrollTop + 3; const d = y1 - y; if (d > 14 && d < 150 && (!best || d < best.d)) best = { x, y, d }; });
      if (!best) return;
      const svg = el('svg', { class: 'ad-question-marks ad-arrow-layer', 'aria-hidden': 'true', width: scroller.scrollWidth, height: scroller.scrollHeight }, scroller);
      const mx = (best.x + x1) / 2 - 22, my = (best.y + y1) / 2;
      el('path', { class: 'ad-arrow', pathLength: 1, d: `M${best.x} ${best.y} Q${mx} ${my} ${x1} ${y1}` }, svg);
      const ang = Math.atan2(y1 - my, x1 - mx), head = k => `${x1 - 9 * Math.cos(ang + k)} ${y1 - 9 * Math.sin(ang + k)}`;
      el('path', { class: 'ad-arrow-head', d: `M${head(.5)} L${x1} ${y1} L${head(-.5)}` }, svg);
    },
    _drawHint() {
      const s = this._state, u = s.ui;
      u.svg.replaceChildren(); u.svg.style.height = '';
      u.caption.textContent = '풀이 시작을 누르면 한 단계씩 써 내려갑니다.';
      u.counter.textContent = '준비'; u.prev.disabled = true; u.next.textContent = '풀이 시작 →';
      u.shell.classList.remove('is-answer');
    },
    _markQuestion() {
      clearPromptMarks();
      const prompt = document.getElementById('questionPrompt'), s = this._state;
      if (!prompt || !s) return;
      const cur = s.index >= s.steps.length ? (s.spec && s.spec.answerStep) : s.steps[s.index];
      const steps = s.steps.concat(s.spec && s.spec.answerStep ? [s.spec.answerStep] : []);
      const upto = s.index >= s.steps.length ? steps.length : s.index + 1;
      const hasMarks = steps.slice(0, upto).some(step => step && ((step.ops && step.ops.length) || (step.hl && step.hl.length) || (step.opts && step.opts.length) || (step.cells && step.cells.length)));
      if (cur && hasMarks && root.FigureMarks) {
        const fresh = this._fresh !== false;
        root.FigureMarks.paintFigure(prompt, steps, s.index, null, s.index >= s.steps.length);
        const overlay = el('svg', { class: 'ad-question-marks', 'aria-hidden': 'true' }, prompt);
        overlay.style.width = `${prompt.scrollWidth}px`; overlay.style.height = `${prompt.scrollHeight}px`;
        overlay.setAttribute('viewBox', `0 0 ${prompt.scrollWidth} ${prompt.scrollHeight}`);
        root.FigureMarks.highlight(prompt, overlay, (cur.hl || []).concat(s.index === 0 && s.spec && s.spec.ask ? [s.spec.ask] : []), fresh);
        /* 글로 적힌 보기의 ○·×는 한 번 그으면 다음 단계에도 남는다 */
        root.FigureMarks.markOptions(prompt, overlay, steps.slice(0, s.index + 1).flatMap((x, k) => (x.opts || []).map(([key, kind]) => [key, kind, fresh && k === s.index])));
        /* 문제의 표 빈칸에 쓴 수(cells: [[빈칸 차례, 값]])도 다음 단계까지 남는다 */
        root.FigureMarks.writeCells(prompt, overlay, steps.slice(0, upto).flatMap((x, k) => ((x && x.cells) || []).map(([n, v]) => [n, v, fresh && k === s.index])));
        if (!overlay.childElementCount) overlay.remove();
        const noteEl = document.getElementById('promptNoteStep');
        if (noteEl) { noteEl.textContent = cur.note || ''; noteEl.parentElement.hidden = !cur.note; }
        return;
      }
      const noteEl0 = document.getElementById('promptNoteStep'); if (noteEl0) noteEl0.parentElement.hidden = true;
      const refs = (typeof cur === 'object' && cur ? cur.t : cur) || s.answer;
      const tokens = [...new Set(refs.match(/(?<![0-9.])\d+(?:\.\d+)?/gu) || [])]
        .filter(v => /\d/.test(v)).sort((a, b) => b.length - a.length);
      if (!tokens.length) return;
      const base = prompt.getBoundingClientRect();
      const overlay = el('svg', { class: 'ad-question-marks', 'aria-hidden': 'true' }, prompt);
      overlay.style.width = `${prompt.scrollWidth}px`; overlay.style.height = `${prompt.scrollHeight}px`;
      overlay.setAttribute('viewBox', `0 0 ${prompt.scrollWidth} ${prompt.scrollHeight}`);
      const walker = document.createTreeWalker(prompt, NodeFilter.SHOW_TEXT, {
        acceptNode(node) { return node.parentElement && !node.parentElement.closest('.ad-question-marks,script,style') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; }
      });
      const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
      tokens.forEach((token, ti) => {
        const re = new RegExp(`(?<![0-9.])${escRE(token)}(?![0-9.])`, 'gu');
        let marked = 0;
        for (const node of nodes) {
          re.lastIndex = 0; let m;
          while ((m = re.exec(node.nodeValue)) && marked < 3) {
            /* (1)·(2) 같은 작은 문제 번호는 수가 아니므로 표시하지 않는다 */
            if (token.length === 1 && node.nodeValue[m.index - 1] === '(' && node.nodeValue[m.index + 1] === ')') continue;
            const range = document.createRange(); range.setStart(node, m.index); range.setEnd(node, m.index + token.length);
            [...range.getClientRects()].forEach(rect => {
              const x = rect.left - base.left, y = rect.bottom - base.top - 3;
              const isAnswerToken = s.done && token === s.answer;
              if (isAnswerToken) el('ellipse', { cx: x + rect.width / 2, cy: y - rect.height * .48, rx: rect.width / 2 + 5, ry: rect.height * .68, class: 'ad-mark-ring' }, overlay);
              else el('path', { d: `M${x} ${y} Q${x + rect.width * .48} ${y + 3 + (ti % 2)} ${x + rect.width} ${y}`, class: 'ad-mark-underline' }, overlay);
            });
            marked++;
          }
          if (marked >= 3) break;
        }
      });
      if (!overlay.childElementCount) overlay.remove();
    }
  };

  function clearPromptMarks() {
    const prompt = document.getElementById('questionPrompt');
    document.querySelectorAll('.ad-work, .ad-arrow-layer').forEach(n => n.remove());
    if (prompt) { prompt.querySelectorAll('.ad-question-marks').forEach(n => n.remove()); if (root.FigureMarks) root.FigureMarks.clearLayer(prompt); }
    const noteStep = document.getElementById('promptNoteStep'); if (noteStep) { noteStep.textContent = ''; noteStep.parentElement.hidden = true; }
  }
  root.AdvisorBoard = Board;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { Board._host = document.getElementById('boardSurface'); });
  else Board._host = document.getElementById('boardSurface');
})(window);
