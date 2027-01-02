(() => {
  'use strict';

  const root = document.querySelector('#app');
  const printRoot = document.querySelector('#study-print');
  const figureDialog = document.querySelector('#study-figure-dialog');
  const dialogImage = figureDialog.querySelector('.figure-dialog-image');
  const dialogZoom = figureDialog.querySelector('[data-figure-zoom]');
  const questionKinds = ['original', 'twin', 'transfer'];
  const tabNames = ['원문', '유사문제', '응용문제'];
  const progress = new Map();
  const titles = ['원래 문제 다시 풀기', '같은 방법으로 풀기', '조건을 바꾼 유사문제'];
  const selected = { family: null, kind: 0, hints: 0, frame: 0, playing: false, answer: false, tipOpen: false };
  const printSelection = new Set();
  let printPreparing = false;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let pack;
  let academy = '';
  const route = new URLSearchParams(location.hash.slice(1));
  const attempt = route.get('attempt');
  const wrongMode = Boolean(attempt);
  const focusedExam = wrongMode ? '' : route.get('exam') || '';
  const preview = !globalThis.LETE_STUDY_SOURCE;
  const backLink = preview ? '/' : wrongMode ? '../login.html#result=' + encodeURIComponent(attempt) : '../login.html#library';
  let itemRequest = 0;
  const academies = { DP: '돌파', SH: '생각하는 황소', WM: '원수학', ED: '이든', DG: '깊은생각', SM: '생각하는수학' };
  let timer;

  const esc = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
  const mathSymbols = {
    le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', times: '×', div: '÷',
    cdot: '·', angle: '∠', circ: '°', cdots: '⋯', ldots: '…', star: '⋆', parallel: '∥',
    perp: '⊥', pm: '±', in: '∈', pi: 'π', theta: 'θ', alpha: 'α', beta: 'β', omega: 'ω', ell: 'ℓ',
    triangle: '△', square: '□', cong: '≅', equiv: '≡', sim: '∼', to: '→', mid: '∣', prime: '′',
    cap: '∩', vee: '∨', wedge: '∧', gcd: 'gcd ', langle: '⟨', rangle: '⟩',
    cos: 'cos ', sin: 'sin ', tan: 'tan ', det: 'det ', deg: 'deg ', max: 'max ', min: 'min ',
    left: '', right: '', displaystyle: '', quad: '  ',
  };

  function inlineMath(expression) {
    if (expression.length > 500) return esc(expression);
    const inline = globalThis.LETE_STUDY_MATH_MARKUP.normalizeSimpleFractions(normalizeUnicodeRoots(expression)).replace(/\\{2,}(?=[a-zA-Z])/g, '\\')
      .replace(/\\(dfrac|tfrac|frac)(\d)(\d)(?!\d)/g, (_, command, n, d) => '\\' + command + '{' + n + '}{' + d + '}');
    const tokens = inline.match(/\\[a-zA-Z]+|\d+(?:\.\d+)?|[a-zA-Z]|[가-힣]+|[\s\S]/gu) || [];
    let position = 0;
    const row = content => '<mrow>' + content + '</mrow>';
    const leaf = (tag, value) => '<' + tag + '>' + esc(value) + '</' + tag + '>';
    function argument() {
      while (tokens[position] === ' ') position += 1;
      return atom() || row('');
    }
    function atom() {
      const token = tokens[position++];
      if (!token) return '';
      if (token === '\\' && [' ', ',', ';', '!'].includes(tokens[position])) {
        const space = tokens[position++];
        return space === '!' ? '' : '<mspace width="0.17em"></mspace>';
      }
      if (token === '\\' && ['{', '}', '%', '_', '#', '&'].includes(tokens[position])) {
        return leaf('mo', tokens[position++]);
      }
      if (token === '{') {
        const content = sequence('}');
        if (tokens[position] === '}') position += 1;
        return row(content);
      }
      if (['\\frac', '\\dfrac', '\\tfrac'].includes(token)) {
        return '<mfrac>' + argument() + argument() + '</mfrac>';
      }
      if (token === '\\binom') return row('<msub><mrow></mrow>' + argument() + '</msub><msub><mi>C</mi>' + argument() + '</msub>');
      if (token === '\\pmod') return row('<mo>(</mo><mtext>mod </mtext>' + argument() + '<mo>)</mo>');
      if (token === '\\sqrt') {
        if (tokens[position] !== '[') return '<msqrt>' + argument() + '</msqrt>';
        position += 1;
        const degree = sequence(']');
        if (tokens[position] === ']') position += 1;
        return '<mroot>' + argument() + row(degree) + '</mroot>';
      }
      if (token === '\\bar' || token === '\\overline') return '<mover accent="true">' + argument() + '<mo>¯</mo></mover>';
      if (token === '\\mathrm' || token === '\\text') {
        if (tokens[position] !== '{') return argument();
        position += 1;
        const text = [];
        while (position < tokens.length && tokens[position] !== '}') text.push(tokens[position++]);
        if (tokens[position] === '}') position += 1;
        const value = text.join('');
        const exponent = value.match(/^([A-Za-z]+)\^(\d+)$/);
        return exponent
          ? '<msup>' + leaf('mtext', exponent[1]) + leaf('mn', exponent[2]) + '</msup>'
          : leaf('mtext', value);
      }
      const name = token.slice(1);
      if (token.startsWith('\\') && Object.hasOwn(mathSymbols, name)) {
        const symbol = mathSymbols[name];
        return symbol ? leaf(/^[a-zA-Zα-ωℓ]/u.test(symbol) ? 'mi' : 'mo', symbol) : '';
      }
      if (/^\s+$/u.test(token)) return '';
      if (/^\d/u.test(token)) return leaf('mn', token);
      if (/^[a-zA-Zα-ω]$/u.test(token)) return leaf('mi', token);
      if (/^[가-힣]/u.test(token) || token.startsWith('\\')) return leaf('mtext', token);
      return leaf('mo', token === '-' ? '−' : token);
    }
    function sequence(end) {
      const atoms = [];
      while (position < tokens.length && tokens[position] !== end) {
        if (['^', '_'].includes(tokens[position]) && atoms.length) {
          const base = atoms.pop();
          const tag = tokens[position++] === '^' ? 'msup' : 'msub';
          atoms.push('<' + tag + '>' + base + argument() + '</' + tag + '>');
        } else {
          const next = atom();
          if (next) atoms.push(next);
        }
      }
      return atoms.join('');
    }
    return '<math class="mm math-inline">' + row(sequence()) + '</math>';
  }

  // A Unicode radical is only a glyph. Convert its radicand to MathML so the
  // overbar stretches across the whole expression on every supported font.
  function normalizeUnicodeRoots(value) {
    const text = String(value);
    let output = '';
    for (let index = 0; index < text.length; index += 1) {
      if (text[index] !== '√') {
        output += text[index];
        continue;
      }
      let start = index + 1;
      while (/\s/.test(text[start] || '')) start += 1;
      if (text[start] === '(') {
        let depth = 1;
        let end = start + 1;
        for (; end < text.length && depth; end += 1) {
          if (text[end] === '(') depth += 1;
          else if (text[end] === ')') depth -= 1;
        }
        if (depth === 0) {
          output += '\\sqrt{' + text.slice(start + 1, end - 1) + '}';
          index = end - 1;
          continue;
        }
      }
      const operand = text.slice(start).match(/^(?:[A-Za-z]\w*|\d+(?:\.\d+)?)/u)?.[0];
      if (operand) {
        output += '\\sqrt{' + operand + '}';
        index = start + operand.length - 1;
      } else {
        output += text[index];
      }
    }
    return output;
  }

  function formatMatrix(segment) {
    const rawRows = segment.startsWith('[')
      ? [...segment.matchAll(/\[([^\[\]]+)\]/g)].map(match => match[1].split(','))
      : segment.slice('\\begin{pmatrix}'.length, -'\\end{pmatrix}'.length)
        .split('\\\\').map(row => row.split('&'));
    const rows = rawRows.map(row => row.map(cell => cell.trim()));
    if (!rows.length || rows.length > 5 || rows[0].length > 5 ||
        rows.some(row => row.length !== rows[0].length || row.some(cell => !cell))) return esc(segment);
    return `<span class="math-matrix" role="group" aria-label="행렬">
      ${rows.map(row => `<span class="matrix-row">${row.map(cell => inlineMath(cell)).join('')}</span>`).join('')}
    </span>`;
  }

  function formatCases(segment) {
    const body = segment.trim().replace(/^\$|\$$/g, '').trim();
    const rows = body.slice('\\begin{cases}'.length, -'\\end{cases}'.length)
      .split(/\\\\(?:\[[\d.]+em\])?/).map(row => row.replace(/&/g, ' ').trim());
    if (rows.length < 2 || rows.length > 4 || rows.some(row => !row)) return esc(segment);
    return `<span class="math-cases" role="group" aria-label="연립방정식">
      <span class="math-cases-brace" aria-hidden="true">{</span>
      <span class="math-cases-rows">${rows.map(inlineMath).join('')}</span>
    </span>`;
  }

  function mathText(value) {
    const block = /(\$\s*\\begin\{cases\}[\s\S]+?\\end\{cases\}\s*\$|\\begin\{pmatrix\}[\s\S]+?\\end\{pmatrix\}|\\begin\{aligned\}[\s\S]+?\\end\{aligned\}|\[\s*\[[^\[\]\n]+\](?:\s*,\s*\[[^\[\]\n]+\])+\s*\])/;
    return String(value).replace(/\\n(?![a-z])/gi, '\n').split(block).map((segment, index) => {
      if (index % 2) {
        if (/^\$\s*\\begin\{cases\}/.test(segment)) return formatCases(segment);
        if (segment.startsWith('\\begin{aligned}')) {
          const rows = segment.slice('\\begin{aligned}'.length, -'\\end{aligned}'.length)
            .split(/\\\\(?:\[[\d.]+em\])?/).map(row => row.replace(/^\s*&/, '').trim());
          return `<span class="math-display">${rows.map(inlineMath).join('')}</span>`;
        }
        return formatMatrix(segment);
      }
      return globalThis.LETE_STUDY_MATH_MARKUP.renderText(segment, inlineMath, esc, mathSymbols);
    }).join('');
  }
  const button = (label, action, style = '', attributes = '') =>
    `<button type="button" class="button ${style}" data-action="${action}" ${attributes}>${label}</button>`;

  const markKey = family => JSON.stringify([pack.sessionKey || 'preview', family.id, family.version]);

  function readMarks(family) {
    try { return JSON.parse(sessionStorage.getItem(`lete-review:${markKey(family)}`) || '{}') || {}; }
    catch { return {}; }
  }

  function saveMark(family, kind, mark) {
    try {
      const saved = readMarks(family);
      sessionStorage.setItem(`lete-review:${markKey(family)}`, JSON.stringify({ ...saved, [kind]: mark }));
    } catch {
      return false;
    }
    return true;
  }
  const printKey = (family, kind) => `${family.id}\u0000${kind}`;
  function initializeWrongPrintSelection() {
    printSelection.clear();
    if (!wrongMode || !pack) return;
    for (const family of pack.exams) {
      printSelection.add(printKey(family, 'original'));
      printSelection.add(printKey(family, 'twin'));
    }
  }
  function wrongPrintPanel(expanded = false) {
    if (!wrongMode || !pack.exams.length) return '';
    const quantities = Array.from({ length: pack.exams.length + 1 }, (_, i) =>
      `<option value="${i}">${i}개</option>`).join('');
    const families = pack.exams.map(family => `<fieldset class="wrong-print-family">
      <legend>${esc(family.original.number)}번 · ${esc(family.original.unit)}</legend>
      ${questionKinds.map((kind, i) => `<label><input type="checkbox" data-print-family="${esc(family.id)}" data-print-kind="${kind}"${printSelection.has(printKey(family, kind)) ? ' checked' : ''}>${tabNames[i]}</label>`).join('')}
    </fieldset>`).join('');
    return `<details class="print-fold"${expanded ? ' open' : ''}>
      <summary>오답·유사문제 인쇄 <span data-fold-count>${printSelection.size}문항</span></summary>
      <section class="wrong-print" aria-labelledby="wrong-print-title">
        <div class="wrong-print-heading"><h2 id="wrong-print-title">인쇄할 문제 종류</h2>
          <strong aria-live="polite"><span data-print-count>${printSelection.size}</span>문항 선택</strong></div>
        <fieldset class="print-kinds" aria-labelledby="wrong-print-title">
          ${questionKinds.map((kind,i) => `<div>
            <label><input type="checkbox" data-batch-kind="${kind}">${i ? tabNames[i] : '오답 원문'}</label>
            <select data-kind-count="${kind}" aria-label="${tabNames[i]} 수량">${quantities}</select>
          </div>`).join('')}
        </fieldset>
        <p class="quantity-note">수량을 바꾸면 앞 번호부터 담습니다.</p>
        <div class="wrong-print-controls">
          ${button('전체 선택', 'print-select-all', 'ghost')}
          ${button('선택 해제', 'print-clear', 'ghost')}
        </div>
        <details class="print-picks"><summary>번호별로 고르기</summary><div class="wrong-print-list">${families}</div></details>
        <div class="wrong-print-controls print-now">
          ${button('문제지만 인쇄', 'print-selected', 'secondary', 'data-print-answers="false"')}
          ${button('정답만 인쇄', 'print-selected', 'secondary', 'data-print-answers="key"')}
          ${button('정답·풀이까지 인쇄', 'print-selected', '', 'data-print-answers="true"')}
        </div>
        <p class="wrong-print-status" data-print-status role="status"></p>
      </section>
    </details>`;
  }
  function syncWrongPrintControls() {
    const panel = root.querySelector('.print-fold');
    if (!panel) return;
    panel.querySelector('[data-fold-count]').textContent = printSelection.size + '문항';
    panel.querySelector('[data-print-count]').textContent = String(printSelection.size);
    for (const input of panel.querySelectorAll('[data-print-kind]')) {
      input.checked = printSelection.has(printKey({id: input.dataset.printFamily}, input.dataset.printKind));
    }
    for (const kind of questionKinds) {
      const count = pack.exams.filter(f => printSelection.has(printKey(f, kind))).length;
      const box = panel.querySelector(`[data-batch-kind="${kind}"]`);
      box.indeterminate = count > 0 && count < pack.exams.length;
      box.checked = count === pack.exams.length;
      panel.querySelector(`[data-kind-count="${kind}"]`).value = String(count);
    }
    for (const control of panel.querySelectorAll('input, select, button')) {
      control.disabled = printPreparing || (control.dataset.action === 'print-selected' && !printSelection.size);
    }
  }
  function rectangleGrowthHtml(meta, marks) {
    const captions = [meta.width, meta.addWidth, meta.height, meta.addHeight];
    if (!captions.every(value => typeof value === 'string' && /^[1-9]\d? cm$|^x cm$/.test(value))) return '';
    const [width, addWidth, height, addHeight] = captions.map(esc);
    const overlays = {
      original: '<path d="M44 173V92H174V173Z"/>',
      expanded: '<path d="M44 173V44H247V173Z"/>',
    };
    const traces = Object.keys(overlays).filter(key => marks.has(key)).map(key =>
      `<g class="board-traces ${key}">${overlays[key]}</g>`).join('');
    return `<figure class="review-figure growth-figure">
      <svg viewBox="0 0 326 224" role="img" aria-label="가로 ${width}, 세로 ${height}인 직사각형의 가로를 ${addWidth}, 세로를 ${addHeight} 늘린 그림">
        <path class="rectangle" d="M44 173V44H247V173Z"/>
        <path class="original-area" d="M44 173V92H174V173Z"/>
        <path class="project dimensions" d="M44 173Q109 213 174 173 M174 173Q211 213 247 173 M247 173Q281 133 247 92 M247 92Q281 68 247 44"/>
        <text x="109" y="211">${width}</text><text x="211" y="211">${addWidth}</text>
        <text x="287" y="138">${height}</text><text x="287" y="74">${addHeight}</text>
        ${traces}
      </svg><figcaption>참고 그림 · 비율 아님</figcaption>
    </figure>`;
  }

  function rowStackHtml(meta, marks) {
    const { rows } = meta;
    if (!Array.isArray(rows) || rows.length < 2 || rows.length > 9 ||
      rows.some((n, i) => !Number.isInteger(n) || n < 1 || n > 10 || (i > 0 && rows[i - 1] < n))) return '';
    const cell = 26, left = 16, bottom = rows.length * cell + 14;
    const hasAddition = meta.addedTop && marks.has('added');
    const drawnRows = meta.addedTop && !hasAddition ? rows.slice(0, -1) : rows;
    const squares = drawnRows.map((n, row) => Array.from({ length: n }, (_, column) =>
      `<rect class="${hasAddition && row === rows.length - 1 ? 'extra-cell' : 'stack-cell'}" x="${left + column * cell}" y="${bottom - (row + 1) * cell}" width="${cell}" height="${cell}"/>`
    ).join('')).join('');
    const labels = marks.has('rows') ? drawnRows.map((n, row) =>
      `<text x="${left + n * cell + 32}" y="${bottom - row * cell - 8}">${n}칸</text>`
    ).join('') : '';
    const stairs = drawnRows.map((n, i) =>
      `H${left + n * cell}V${bottom - (i + 1) * cell}`
    ).join('');
    const outline = marks.has('outline') ? `<path class="board-traces" d="M${left} ${bottom}${stairs}H${left}Z"/>` : '';
    return `<figure class="review-figure stack-figure">
      <svg viewBox="0 0 ${left + rows[0] * cell + 64} ${bottom + 16}" role="img" aria-label="아래에서부터 ${drawnRows.join(', ')}칸을 왼쪽에 맞추어 쌓은 도형">
        ${squares}${labels}${outline}
      </svg><figcaption>정사각형 한 칸의 변은 1cm</figcaption>
    </figure>`;
  }

  function expressionStackHtml(meta, marks) {
    const { top, left, right, total, given } = meta;
    if (!Array.isArray(top) || top.length !== 3 ||
      ![...top, left, right, total].every(value => typeof value === 'string' && /^[\dx+− -]{1,12}$/.test(value)) ||
      !Number.isInteger(given)) return '';
    const cell = (x, y, label, highlighted = false) => `<g>
      <rect class="expression-cell${highlighted ? ' revealed-cell' : ''}" x="${x}" y="${y}" width="86" height="36" rx="2"/>
      <text x="${x + 43}" y="${y + 23}">${esc(label)}</text>
    </g>`;
    const middleLeft = marks.has('middle-left') ? left : '';
    const middleRight = marks.has('middle-right') ? right : '';
    const bottom = marks.has('bottom') ? `${total} = ${given}` : String(given);
    return `<figure class="review-figure expression-stack"><svg viewBox="0 0 306 148" role="img"
      aria-label="윗줄 ${top.map(esc).join(', ')}, 가운데 ${esc(middleLeft || '빈칸')}, ${esc(middleRight || '빈칸')}, 맨 아래 ${esc(bottom)}">
      ${top.map((label, column) => cell(12 + column * 98, 10, label)).join('')}
      ${cell(61, 56, middleLeft, Boolean(middleLeft))}${cell(159, 56, middleRight, Boolean(middleRight))}
      ${cell(110, 102, bottom, marks.has('bottom'))}
    </svg></figure>`;
  }

  function rectangleTrackHtml(meta, marks) {
    const { width, height, distance, edge } = meta;
    if (![width, height, distance].every(value => Number.isInteger(value) && value > 0 && value <= 100) ||
      !['AB', 'DA'].includes(edge) || distance >= (edge === 'AB' ? width : height)) return '';
    const left = 65, right = 248, top = 37;
    const bottom = top + Math.min(124, Math.max(74, Math.round((right - left) * height / width)));
    const middleX = (left + right) / 2, middleY = (top + bottom) / 2;
    const meetX = edge === 'AB' ? left + (right - left) * distance / width : left;
    const meetY = edge === 'DA' ? top + (bottom - top) * distance / height : top;
    const path = marks.has('first-gap') ? `<path class="track-route" d="M${left} ${top}H${right}V${bottom}"/>` : '';
    const meeting = marks.has('meeting') ? `<path class="track-meeting" d="M${left} ${top}L${meetX} ${meetY}"/>
      <circle class="track-meeting-point" cx="${meetX}" cy="${meetY}" r="4"/>
      <text class="measure" x="${edge === 'AB' ? (left + meetX) / 2 : left + 27}" y="${edge === 'AB' ? top + 23 : (top + meetY) / 2 + 4}">${distance} m</text>` : '';
    const description = `직사각형 트랙, 가로 ${width} m, 세로 ${height} m. P는 A에서 B 쪽, Q는 C에서 B 쪽으로 출발${meeting ? `. 두 번째 만남은 ${edge} 위, A에서 ${distance} m` : ''}`;
    return `<figure class="review-figure track-figure"><svg viewBox="0 0 290 ${bottom + 46}" role="img" aria-label="${description}">
      <path class="track-outline" d="M${left} ${top}H${right}V${bottom}H${left}Z"/>
      <path class="project dimensions" d="M${left} ${bottom + 6}Q${middleX} ${bottom + 39} ${right} ${bottom + 6} M${left - 5} ${top}Q${left - 36} ${middleY} ${left - 5} ${bottom}"/>
      ${path}<path class="track-outline" d="M${middleX - 7} ${top - 6}l6 6-6 6 M${right - 6} ${middleY + 7}l6-6 6 6"/>
      <text x="${middleX - 22}" y="${top - 11}">P</text><text x="${right - 15}" y="${middleY + 20}">Q</text>
      <text x="${left - 10}" y="${top - 7}">A</text><text x="${right + 11}" y="${top - 7}">B</text>
      <text x="${right + 11}" y="${bottom + 13}">C</text><text x="${left - 10}" y="${bottom + 13}">D</text>
      <text class="measure" x="${middleX}" y="${bottom + 29}">${width} m</text>
      <text class="measure" x="${left - 24}" y="${middleY + 5}">${height} m</text>${meeting}
    </svg></figure>`;
  }

  function tripGraphHtml(meta, marks) {
    const { times, distance } = meta;
    if (!Array.isArray(times) || times.length !== 3 ||
        times.some((time, i) => !Number.isInteger(time) || time < (i ? times[i - 1] + 5 : 5) || time > 120) ||
        !Number.isInteger(distance) || distance < 1 || distance > 10) return '';
    const left = 47, baseline = 147, height = 108, graphWidth = 214;
    const tick = times.every(time => time % 10 === 0) ? 10 : 5;
    const step = times[2] > 60 ? tick * 2 : tick;
    const span = Math.ceil(times[2] / step) * step;
    const x = time => left + time * graphWidth / span;
    const y = d => baseline - d * height / distance;
    const distances = Array.from({ length: distance }, (_, i) => i + 1)
      .filter(d => distance < 7 || d % 2 === 0 || d === distance);
    const ticks = Array.from({length: span / step + 1}, (_, i) => i * step);
    const timeTicks = [...new Set([...ticks.filter(t => !times.some(value => value !== t && Math.abs(value-t) < step * 0.7)), ...times])]
      .sort((a,b) => a-b);
    const point = (time,d) => `${x(time)} ${y(d)}`;
    const labelsX = timeTicks.map(time => `<path class="axis" d="M${x(time)} ${baseline - 3}v6"/>
      <text x="${x(time)}" y="${baseline + 18}">${time}</text>`).join('');
    const labelsY = distances.map(d => `<path class="axis" d="M${left - 3} ${y(d)}h6"/>
      <text x="${left - 13}" y="${y(d) + 4}">${d}</text>`).join('');
    const segments = [[0,0,times[0],distance,'going'], [times[0],distance,times[1],distance,'stopped'],
      [times[1],distance,times[2],0,'returning']];
    return `<figure class="review-figure study-graph"><svg viewBox="0 0 302 191" role="img"
      aria-label="시간과 거리 그래프. 0분에 0 km, ${times[0]}분과 ${times[1]}분에 ${distance} km, ${times[2]}분에 0 km">
      <path class="axis" d="M${left} ${baseline}H285m-6-4 6 4-6 4M${left} ${baseline}V20m-4 6 4-6 4 6"/>
      <text x="${left + 8}" y="13">거리 (km)</text><text x="260" y="184">시간 (분)</text>
      ${labelsX}${labelsY}<path class="project" d="M${left} ${y(distance)}H${x(times[0])}
        M${x(times[0])} ${baseline}V${y(distance)} M${x(times[1])} ${baseline}V${y(distance)}"/>
      ${segments.map(([a,b,c,d,key]) => `<path class="graph-line${marks.has(key) ? ' graph-highlight' : ''}${key === 'stopped' ? ' trip-stop' : ''}" d="M${point(a,b)}L${point(c,d)}"/>`).join('')}
      ${[[0,0],[times[0],distance],[times[1],distance],[times[2],0]].map(([time,d]) =>
        `<circle class="point" cx="${x(time)}" cy="${y(d)}" r="2.8"/>`).join('')}
    </svg></figure>`;
  }

  function proportionGraphHtml(meta, marks) {
    const { slopes, labels, positions } = meta;
    if (!Array.isArray(slopes) || slopes.length !== 2 || slopes.some(slope =>
      !Number.isFinite(slope) || slope <= 0 || slope > 4) || slopes[0] <= slopes[1] ||
      !Array.isArray(labels) || labels.length !== 2 || labels.some(label => typeof label !== 'string' || !/^[()x=y0-9/+ ]{3,16}$/.test(label)) ||
      !Array.isArray(positions) || positions.length !== 3 || positions[0] !== 'k' ||
      positions.slice(1).some(position => typeof position !== 'string' || !/^k\+[1-9]\d?$/.test(position))) return '';
    const left = 37, baseline = 160, unitsX = [85, 120, 155];
    const scaleY = 112 / (slopes[0] * 180);
    const y = (slope,x) => baseline - slope * x * scaleY;
    const ray = (slope,i) => {
      const end = i ? 205 : 180;
      return `<path class="graph-line ${i ? 'direct' : 'inverse'}" d="M${left} ${baseline}L${left + end} ${y(slope,end)}"/>`;
    };
    const columns = unitsX.map((offset,i) => {
      const x = left + offset;
      const upper = y(slopes[0],offset), lower = y(slopes[1],offset);
      return `<path class="project" d="M${x} ${baseline}V${lower}"/>
        <path class="graph-line graph-column${marks.has('difference') ? ' graph-highlight' : ''}${i === 1 && marks.has('middle') ? ' graph-highlight-middle' : ''}" d="M${x} ${lower}V${upper}"/>
        <circle class="point" cx="${x}" cy="${lower}" r="2.5"/><circle class="point" cx="${x}" cy="${upper}" r="2.5"/>
        <text x="${x}" y="${baseline + 19}">${esc(positions[i])}</text>`;
    }).join('');
    return `<figure class="review-figure study-graph"><svg viewBox="0 0 350 193" role="img"
      aria-label="${labels.map(esc).join(', ')}와 x가 ${positions.map(esc).join(', ')}인 세 직선의 교점">
      <path class="axis" d="M${left} ${baseline}H329m-6-4 6 4-6 4M${left} ${baseline}V22m-4 6 4-6 4 6"/>
      ${slopes.map(ray).join('')}${columns}
      <text x="${left - 8}" y="${baseline + 16}">O</text><text x="335" y="${baseline + 16}">x</text><text x="${left - 10}" y="24">y</text>
    </svg><figcaption class="coordinate-formulas"><span>${graphFormulaHtml(labels[0])}</span><span>${graphFormulaHtml(labels[1])}</span></figcaption></figure>`;
  }

  function squareOverlapHtml(meta, marks) {
    const { side, overlapWidth, overlapHeight } = meta;
    if (![side, overlapWidth, overlapHeight].every(value => Number.isInteger(value) && value > 0 && value <= 80) ||
        overlapWidth >= side || overlapHeight >= side) return '';
    const size = 110, left = 35, top = 35, scale = size / side;
    const right = left + size, bottom = top + size;
    const overlapX = right - overlapWidth * scale, overlapY = bottom - overlapHeight * scale;
    const midX = (overlapX + right) / 2, midY = (overlapY + bottom) / 2;
    const secondRight = overlapX + size, secondBottom = overlapY + size;
    const widthLabel = meta.unknownWidth && !marks.has('width') ? '?' : `${overlapWidth} cm`;
    return `<figure class="review-figure square-overlap"><svg viewBox="0 0 290 ${secondBottom + 15}" role="img"
      aria-label="한 변이 ${side} cm인 정사각형 두 개. 겹치는 부분은 가로 ${widthLabel}, 세로 ${overlapHeight} cm">
      <rect class="overlap-fill${marks.has('overlap') ? ' overlap-highlight' : ''}" x="${overlapX}" y="${overlapY}" width="${right-overlapX}" height="${bottom-overlapY}"/>
      <path class="overlap-outline" d="M${left} ${top}h${size}v${size}h-${size}Z M${overlapX} ${overlapY}h${size}v${size}h-${size}Z"/>
      <path class="project dimensions" d="M${left} ${top-4}Q${left+size/2} ${top-35} ${right} ${top-4}
        M${overlapX} ${bottom+4}Q${midX} ${bottom+30} ${right} ${bottom+4}
        M${right+5} ${overlapY}Q${right+25} ${midY} ${right+5} ${bottom}
        M${secondRight+4} ${overlapY}Q${secondRight+31} ${overlapY+size/2} ${secondRight+4} ${secondBottom}"/>
      <text class="measure" x="${left+size/2}" y="${top-14}">${side} cm</text>
      <text class="measure" x="${midX}" y="${bottom+25}">${widthLabel}</text>
      <text class="measure" x="${right+38}" y="${midY+4}">${overlapHeight} cm</text>
      <text class="measure" x="${secondRight+21}" y="${overlapY+size/2+12}">${side} cm</text>
    </svg></figure>`;
  }

  function sourceFigureHtml(meta, marks, interactive) {
    const { png, alt, width, height } = meta;
    if (typeof png !== 'string' || png.length > 500000 || !/^iVBORw0KGgo[A-Za-z0-9+/]+={0,2}$/.test(png) ||
        typeof alt !== 'string' || !alt.trim() || alt.length > 450 ||
        ![width,height].every(value => Number.isInteger(value) && value > 0 && value <= 1600)) return '';
    const image = `<img src="data:image/png;base64,${png}" width="${width}" height="${height}" alt="${esc(alt)}">`;
    const isPoint = point => Array.isArray(point) && point.length === 2 &&
      point.every((n, i) => Number.isFinite(n) && n >= 0 && n <= (i === 0 ? width : height));
    const highlights = Array.isArray(meta.highlights) ? meta.highlights.slice(0, 32).flatMap(trace => {
      if (!trace || !marks.has(trace.mark)) return [];
      const tone = ['green', 'clay', 'ink'].includes(trace.tone) ? trace.tone : 'clay';
      if (typeof trace.text === 'string') {
        if (!trace.text.trim() || trace.text.length > 50 || !isPoint(trace.at)) return [];
        const [x, y] = trace.at;
        return `<text class="tone-${tone}" x="${x}" y="${y}">${esc(trace.text)}</text>`;
      }
      if (!Array.isArray(trace.points) || trace.points.length < 2 || trace.points.length > 20 ||
          !trace.points.every(isPoint)) return [];
      const stroke = ['dashed', 'area'].includes(trace.stroke) ? trace.stroke : 'solid';
      const path = trace.points.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
      return `<path class="tone-${tone} stroke-${stroke}" d="${path}${trace.closed === true ? 'Z' : ''}" vector-effect="non-scaling-stroke"/>`;
    }).join('') : '';
    const art = `<div class="source-figure-art" style="--figure-ratio:${width / height}">${image}
      ${highlights ? `<svg class="source-figure-overlay" viewBox="0 0 ${width} ${height}" aria-hidden="true">${highlights}</svg>` : ''}
    </div>`;
    return `<figure class="review-figure source-figure">
      ${art}
      ${interactive ? button('그림 크게 보기', 'view-figure', 'ghost', 'aria-haspopup="dialog"') : ''}
    </figure>`;
  }

  function cellGridHtml(meta, marks) {
    const { columns, rows } = meta;
    if (![columns, rows].every(n => Number.isInteger(n) && n >= 1 && n <= 12)) return '';
    const size = 26, left = 37, top = 32;
    const w = columns * size, h = rows * size;
    const grid = [
      ...Array.from({ length: columns + 1 }, (_, x) => `M${left + x * size} ${top}v${h}`),
      ...Array.from({ length: rows + 1 }, (_, y) => `M${left} ${top + y * size}h${w}`),
    ].join(' ');
    const blocks = (rects, style) => Array.isArray(rects) ? rects.slice(0, 8).map(rect => {
      if (!Array.isArray(rect) || rect.length !== 4 || !rect.every(Number.isInteger)) return '';
      const [x, y, width, height] = rect;
      if (x < 0 || y < 0 || width < 1 || height < 1 || x + width > columns || y + height > rows) return '';
      return `<rect class="${style}" x="${left + x * size}" y="${top + y * size}" width="${width * size}" height="${height * size}"/>`;
    }).join('') : '';
    const stages = Array.isArray(meta.stages) ? meta.stages : [];
    const current = [...marks].reverse().find(mark => stages.some(stage => stage?.mark === mark));
    const stage = current === undefined ? null : stages.find(item => item?.mark === current);
    const label = [`가로 ${columns}칸, 세로 ${rows}칸 모눈`, meta.givenLabel, stage?.label]
      .filter(value => typeof value === 'string' && value.trim()).map(value => value.slice(0, 180)).join('. ');
    return `<figure class="review-figure cell-grid"><svg viewBox="0 0 ${left + w + 12} ${top + h + 12}" role="img" aria-label="${esc(label)}">
      <text x="${left + w / 2}" y="21">${columns}칸</text>
      <text x="18" y="${top + h / 2 + 4}">${rows}칸</text>
      <path class="cell-grid-lines" d="${grid}"/>
      ${blocks(meta.given, 'cell-grid-given')}
      ${blocks(stage?.rectangles, 'cell-grid-step')}
    </svg></figure>`;
  }

  function geometryHtml(meta, marks) {
    const validPoint = p => Array.isArray(p) && p.length === 2 &&
      p.every((value, index) => Number.isFinite(value) && value >= 0 && value <= [360, 230][index]);
    const visible = item => item && (item.mark === undefined || marks.has(item.mark));
    const list = values => Array.isArray(values) ? values.slice(0, 60).filter(visible) : [];
    const paths = list(meta.paths).map(({ points, closed, shaded, dashed, mark }) => {
      if (!Array.isArray(points) || points.length < 2 || points.length > 20 || !points.every(validPoint)) return '';
      const path = points.map((point, i) => `${i === 0 ? 'M' : 'L'}${point.join(' ')}`).join(' ');
      const fill = closed === true && shaded === true && points.length >= 3 ? ' is-shaded' : '';
      return `<path class="geometry-line${fill}${dashed ? ' is-dashed' : ''}${mark ? ' is-trace' : ''}" d="${path}${closed ? 'Z' : ''}"/>`;
    }).join('');
    const circles = list(meta.circles).map(({ at, r, mark }) => {
      if (!validPoint(at) || !Number.isFinite(r) || r <= 0 || r > 120) return '';
      return `<circle class="geometry-line${mark ? ' is-trace' : ''}" cx="${at[0]}" cy="${at[1]}" r="${r}"/>`;
    }).join('');
    const labels = list(meta.labels).map(({ at, text }) => validPoint(at) && typeof text === 'string' && text.length <= 30
      ? `<text x="${at[0]}" y="${at[1]}">${esc(text)}</text>` : '').join('');
    const description = [meta.label, meta.alt].find(value => typeof value === 'string' && value.trim());
    const label = description ? esc(description.slice(0, 350)) : '도형';
    return paths || circles ? `<figure class="review-figure geometry-figure">
      <svg viewBox="0 0 360 230" role="img" aria-label="${label}">${paths}${circles}${labels}</svg>
    </figure>` : '';
  }

  function figureHtml(meta, marks = new Set(), interactive = true) {
    if (meta?.kind === 'rectangle_growth') return rectangleGrowthHtml(meta, marks);
    if (meta?.kind === 'row_stack') return rowStackHtml(meta, marks);
    if (meta?.kind === 'expression_stack') return expressionStackHtml(meta, marks);
    if (meta?.kind === 'rectangle_track') return rectangleTrackHtml(meta, marks);
    if (meta?.kind === 'trip_graph') return tripGraphHtml(meta, marks);
    if (meta?.kind === 'proportion_graph') return proportionGraphHtml(meta, marks);
    if (meta?.kind === 'square_overlap') return squareOverlapHtml(meta, marks);
    if (meta?.kind === 'source_image') return sourceFigureHtml(meta, marks, interactive);
    if (meta?.kind === 'cell_grid') return cellGridHtml(meta, marks);
    if (meta?.kind === 'geometry') return geometryHtml(meta, marks);
    if (meta?.kind !== 'axes_rectangle') return '';
    if ([meta.y1, meta.y2].every(Number.isFinite)) return axesRectangleHtml(meta, marks);
    const allowed=['−4','−3','3','4']; if(!allowed.includes(meta.x1)||!allowed.includes(meta.x2)) return '';
    const nx=value=>Number(value.replace('−','-'));
    const left=190+nx(meta.x1)*16,right=190+nx(meta.x2)*16,top=70,bottom=132,axis=187;
    const overlays = {
      A: `<circle cx="${left}" cy="${top}" r="10"/>`,
      C: `<circle cx="${right}" cy="${bottom}" r="10"/>`,
      width: `<path d="M${left} ${top - 12}H${right}"/>`,
      height: `<path d="M${right + 12} ${top}V${bottom}"/>`,
    };
    const traces = Object.keys(overlays).filter(key => marks.has(key)).map(key => overlays[key]).join('');
    return `<figure class="review-figure"><svg viewBox="0 0 380 220" role="img" aria-label="좌표축과 직사각형, 점 A와 C의 x좌표"><path class="axis" d="M32 ${axis}H344m-8-5 8 5-8 5M190 202V18m-5 8 5-8 5 8"/><path class="curve" d="M58 145 C82 127 101 91 ${left} ${top}"/><path class="curve" d="M190 ${axis}L${190+(right-190)*1.5} ${axis+(bottom-axis)*1.5}"/><path class="rectangle" d="M${left} ${top}H${right}V${bottom}H${left}Z"/><path class="project" d="M${left} ${top}V${axis}M${right} ${bottom}V${axis}"/><circle class="point" cx="${left}" cy="${top}" r="3.4"/><circle class="point" cx="${right}" cy="${bottom}" r="3.4"/><circle class="point" cx="${right}" cy="${top}" r="3.4"/><circle class="point" cx="${left}" cy="${bottom}" r="3.4"/><text x="${left-13}" y="${top-9}">A</text><text x="${right+13}" y="${top-9}">B</text><text x="${right+13}" y="${bottom+15}">C</text><text x="${left-13}" y="${bottom+15}">D</text><text x="${left}" y="${axis+19}">${esc(meta.x1)}</text><text x="${right}" y="${axis+19}">${esc(meta.x2)}</text><text x="190" y="${axis+19}">O</text><text x="350" y="${axis+3}">x</text><text x="196" y="17">y</text><text x="50" y="95">${esc(meta.inverseFormula)}</text><text x="264" y="110">${esc(meta.directFormula)}</text><g class="board-traces">${traces}</g></svg><figcaption>참고 그림 · 비율 아님</figcaption></figure>`;
  }

  function graphFormulaHtml(value) {
    return inlineMath(globalThis.LETE_STUDY_MATH_MARKUP.normalizeSimpleFractions(String(value)));
  }

  function axesRectangleHtml(meta, marks) {
    const { x1, x2, y1, y2, inverseFormula, directFormula } = meta;
    const a = Number(String(x1).replace('−', '-'));
    const c = Number(x2);
    if (!Number.isInteger(a) || a < -8 || a > -1 || !Number.isInteger(c) || c < 1 || c > 8 ||
        !(y1 > y2 && y2 > 0 && y1 <= 12)) return '';
    const limit = Math.max(9, Math.ceil(y1) + 1);
    const leftBound = -9, rightBound = 9, bottomBound = -2;
    const unit = 17;
    const x = value => 180 + value * unit;
    const y = value => 18 + (limit - value) * unit;
    const height = y(bottomBound) + 18;
    const top = y(limit), bottom = y(bottomBound);
    const left = x(a), right = x(c), upper = y(y1), lower = y(y2);
    const slope = y2 / c;
    const inverse = a * y1;
    const inverseEnd = inverse / limit;
    const inversePath = Array.from({ length: 33 }, (_, index) => {
      const value = leftBound + (inverseEnd - leftBound) * index / 32;
      return (index ? 'L' : 'M') + x(value).toFixed(2) + ' ' + y(inverse / value).toFixed(2);
    }).join(' ');
    const directStart = Math.max(leftBound, bottomBound / slope);
    const directEnd = Math.min(rightBound, limit / slope);
    const grid = Array.from({ length: rightBound - leftBound + 1 }, (_, i) => {
      const line = x(leftBound + i);
      return `M${line} ${top}V${bottom}`;
    }).concat(Array.from({ length: limit - bottomBound + 1 }, (_, i) => {
      const line = y(bottomBound + i);
      return `M${x(leftBound)} ${line}H${x(rightBound)}`;
    })).join(' ');
    const point = (label, xx, yy, xValue, yValue, fx, fy) => {
      const show = marks.has(label);
      return `${show ? `<path class="project" d="M${xx} ${y(0)}V${yy}H${x(0)}"/>
        <text class="coordinate-value" x="${xx + fx}" y="${yy + fy + (fy < 0 ? -15 : 16)}">(${xValue}, ${yValue})</text>` : ''}
        <circle class="point${show ? ' graph-highlight' : ''}" cx="${xx}" cy="${yy}" r="3.4"/>
        <text x="${xx + fx}" y="${yy + fy}">${label}</text>`;
    };
    return `<figure class="review-figure study-graph coordinate-plane"><svg viewBox="0 0 360 ${height}" role="img"
      aria-label="한 칸을 1로 그린 좌표평면. 직사각형의 A와 C가 각각 반비례 그래프와 정비례 그래프 위에 있다.">
      <path class="coordinate-grid" d="${grid}"/>
      <path class="axis" d="M${x(leftBound)} ${y(0)}H343m-7-4 7 4-7 4 M${x(0)} ${bottom}V10m-4 7 4-7 4 7"/>
      <text x="352" y="${y(0) + 4}">x</text><text x="${x(0) + 12}" y="14">y</text>
      <text x="${x(0) - 9}" y="${y(0) + 16}">O</text>
      <path class="graph-line inverse" d="${inversePath}"/>
      <path class="graph-line direct" d="M${x(directStart)} ${y(directStart * slope)}L${x(directEnd)} ${y(directEnd * slope)}"/>
      <rect class="coordinate-rectangle" x="${left}" y="${upper}" width="${right - left}" height="${lower - upper}"/>
      ${marks.has('width') ? `<path class="graph-highlight graph-line" d="M${left} ${lower}H${right}"/>` : ''}
      ${marks.has('height') ? `<path class="graph-highlight graph-line" d="M${right} ${upper}V${lower}"/>` : ''}
      ${point('A', left, upper, x1, y1, -13, -5)}
      ${point('C', right, lower, x2, y2, 13, 11)}
      <text x="${left + 12}" y="${lower - 7}">D</text><text x="${right - 13}" y="${upper + 15}">B</text>
      <text x="${left}" y="${y(0) + 16}">${esc(x1)}</text><text x="${right}" y="${y(0) + 16}">${esc(x2)}</text>
    </svg><figcaption class="coordinate-formulas"><span>${graphFormulaHtml(inverseFormula)}</span><span>${graphFormulaHtml(directFormula)}</span></figcaption></figure>`;
  }

  function renderHome(printOpen = false) {
    rememberProgress();
    delete root.dataset.type;
    stopPlayback();
    itemRequest += 1;
    selected.family = null;
    const groups = new Map();
    for (const family of pack.exams) {
      const examId = family.examId || family.id;
      if (!groups.has(examId)) groups.set(examId, []);
      groups.get(examId).push(family);
    }
    const listed = pack.catalog || [...groups.values()].map(([family]) => ({
      id: family.examId || family.id, title: family.title, scope: family.scope,
    }));
    const exams = listed.filter(exam => focusedExam ? exam.id === focusedExam : !academy || exam.programId === academy);
    const options = Object.entries(academies).map(([code, name]) =>
      `<option value="${code}"${academy === code ? ' selected' : ''}>${name}</option>`
    ).join('');
    const cards = exams.map(exam => {
      const families = (groups.get(exam.id) || []).sort((a, b) => a.original.number - b.original.number);
      const choices = families.map(family =>
        button(`${esc(family.original.number)}번 · ${esc(family.original.unit)}`, `open:${esc(family.id)}`, 'secondary')
      ).join('');
      const academyName = academies[exam.programId] || '';
      return `<article class="exam-row">
        <div class="exam-row-count" aria-hidden="true"><strong>${families.length || '—'}</strong><span>문항</span></div>
        <div class="exam-row-main"><div class="exam-row-heading">
          <div>${academyName ? `<p class="exam-academy">${esc(academyName)}</p>` : ''}<h2>${esc(exam.title)}</h2></div>
          ${families.length ? `<span class="exam-row-total">${families.length}문항</span>` : ''}
        </div>
        ${exam.scope ? `<p class="exam-scope">${esc(exam.scope)}</p>` : ''}
        ${families.some(family => family.candidate) ? '<span class="draft-label">검수용 판서</span>' : ''}
        ${families.length > 1 && !wrongMode ? `<details class="study-round" name="study-round"${focusedExam ? ' open' : ''}><summary>문항 선택</summary><div class="actions question-picks">${choices}</div></details>`
          : choices ? `<div class="actions question-picks">${choices}</div>` : '<span class="draft-label">판서 준비 중</span>'}
        </div>
      </article>`;
    }).join('');
    const filters = pack.catalog ? `<div class="catalog-filter"><label for="academy-filter">학원</label>
      <select id="academy-filter"><option value="">전체 학원</option>${options}</select></div>` : '';
    const review = pack.review;
    const entries = preview ? `<nav class="study-modes" aria-label="학습 방법">
      <a href="/" ${!wrongMode ? 'aria-current="page"' : ''}>바로 학습</a>
      <a href="/#attempt=sample" ${wrongMode ? 'aria-current="page"' : ''}>오답 복습 예시</a>
    </nav>` : `<nav class="study-modes" aria-label="학습 이동"><a href="${esc(backLink)}">${wrongMode ? '응시 결과로' : '내 모의고사로'}</a>${wrongMode ? '<a href="./">바로 학습</a>' : focusedExam ? '<a href="./">모든 학습 회차 보기</a>' : ''}</nav>`;
    const summary = review ? `<section class="study-summary" aria-label="오답 목록">
      <h2>${esc(review.title)}</h2>
      <p>${review.count ? `오답 ${esc(review.count)}문항 · 판서 ${pack.exams.length}문항` : '오답이 없습니다. 바로 학습에서 다른 문항을 풀어 보세요.'}</p>
      ${review.unavailable.length ? `<p>판서 준비 중 · ${review.unavailable.map(number => esc(number) + '번').join(', ')}</p>` : ''}
    </section>` : '';
    const markedProblems = pack.exams.filter(family => !focusedExam || family.examId === focusedExam).flatMap(family => {
      const marks = readMarks(family);
      return questionKinds.flatMap((kind,index) => marks[kind] === 'review'
        ? [{ family, index }]
        : []);
    });
    const queue = markedProblems.length ? `<details class="study-queue">
      <summary>다시 풀 문제 ${markedProblems.length}개</summary>
      <ul>${markedProblems.map(({family,index}) => `<li>
        <span>${esc(family.title)} · ${esc(family.original.number)}번</span>
        ${button(['원문', '같은 방법 문제', '조건을 바꾼 문제'][index], `open:${esc(family.id)}`, 'secondary',
          `data-kind="${index}"`)}
      </li>`).join('')}</ul>
    </details>` : '';
    root.innerHTML = `<h1 class="page-title" tabindex="-1">${wrongMode ? '오답 복습' : '바로 학습'}</h1>
      ${entries}
      ${wrongMode ? summary : '<p class="sub">회차와 문항을 골라 판서로 공부하세요.</p>'}
      ${wrongPrintPanel(printOpen)}
      ${queue}
      ${wrongMode || focusedExam ? '' : filters}
      <p data-study-status role="status" hidden></p>
      ${cards ? `<div class="exam-list">${cards}</div>` : wrongMode ? '' : focusedExam
        ? '<p class="empty">이 회차에서 열 수 있는 학습 자료가 아직 없습니다.</p>'
        : '<p class="empty">열 수 있는 학습 자료가 아직 없습니다.</p>'}`;
    syncWrongPrintControls();
  }

  function frameNoteMarkup(frame) {
    if (typeof frame.note !== 'string' || !frame.note.trim()) return '';
    const normalize = value => value.normalize('NFKC').replace(/\s+/g, ' ').trim();
    const note = normalize(frame.note);
    return frame.write.some(line => normalize(line) === note) ? '' : `<p>${mathText(frame.note)}</p>`;
  }

  function boardMarkup(frames, item) {
    const steps = frames.slice(0, selected.frame);
    const traces = new Set(steps.flatMap(frame => frame.mark || []));
    const drawing = figureHtml(item.figure, traces);
    const lines = steps.map((frame, index) => `
      <li class="ink-frame${index === steps.length - 1 ? ' latest' : ''}">
        ${frame.write.map((line, row) => `<div class="ink-line" style="--row:${row}">${mathText(line)}</div>`).join('')}
        ${frameNoteMarkup(frame)}
      </li>`).join('');
    const complete = selected.frame === frames.length;
    return `<section class="lesson-board" aria-labelledby="board-title">
      <div class="board-heading">
        <h2 id="board-title">손글씨 풀이</h2>
        <span class="board-count" aria-live="polite">${selected.frame} / ${frames.length} 단계</span>
      </div>
      <div class="board-sheet${drawing ? ' with-figure' : ''}">
        ${drawing}<ol class="ink-trail">${lines}</ol>
      </div>
      <div class="board-actions">
        ${button('이전 단계', 'board-back', 'ghost', selected.frame <= 1 ? 'disabled' : '')}
        ${button('다음 단계', 'board-next', 'secondary', complete ? 'disabled' : '')}
        ${button(selected.playing ? '멈추기' : '이어서 보기', 'board-play', 'ghost',
          `aria-pressed="${selected.playing}"${complete ? ' disabled' : ''}`)}
        ${button('처음부터', 'board-reset', 'ghost')}
        ${complete && !selected.answer ? button('정답 확인', 'answer', 'secondary') : ''}
      </div>
      ${selected.answer ? `<p class="board-answer" role="status"><strong>정답</strong> ${mathText(item.answer)}</p>` : ''}
    </section>`;
  }

  function printAnswerList(entries, title) {
    printRoot.innerHTML = `<header class="printed-heading"><b>LETE-ON</b><h1>정답표</h1><p>${esc(title)}</p></header><ol class="answer-key">${entries.map(({family,kind,item})=>`<li><b>${esc(family.original.number)}번 · ${tabNames[questionKinds.indexOf(kind)]}</b><span>${mathText(item.answer)}</span></li>`).join('')}</ol>`;
    printRoot.hidden = false;
    window.addEventListener('afterprint', () => { printRoot.hidden = true; printRoot.replaceChildren(); }, {once:true});
    window.print();
  }

  function printPractice(family, withAnswers) {
    if (withAnswers === 'key') return printAnswerList(['twin','transfer'].map(kind=>({family,kind,item:family[kind]})), family.title);
    const sheetTitle = withAnswers ? '유사문제 정답·해설' : '유사문제 연습지';
    const practice = [family.twin, family.transfer];
    const columns = practice.some(item => item.figure || item.prompt.length > 220) ? ' wide' : '';
    const sections = practice.map((item, index) => {
      const frames = item.board?.frames || [];
      const marks = new Set(withAnswers ? frames.flatMap(frame => frame.mark || []) : []);
      const notes = withAnswers ? `<ol class="printed-steps">${frames.map(frame =>
        `<li><b>${frame.write.map(mathText).join('<br>')}</b>${frameNoteMarkup(frame)}</li>`
      ).join('')}</ol><p class="printed-answer"><strong>정답</strong> ${mathText(item.answer)}</p>` : '<div class="work-area"></div>';
      const diagram = figureHtml(item.figure, marks, false);
      return `<article class="print-question">
        <h2>${index + 1} · ${index === 0 ? '같은 방법으로 풀기' : '조건을 바꾼 문제'}</h2>
        <p class="printed-prompt">${mathText(item.prompt)}</p>
        ${withAnswers && diagram ? `<div class="printed-solution">${diagram}<div>${notes}</div></div>` : diagram + notes}
      </article>`;
    }).join('');
    const clear = () => {
      printRoot.hidden = true;
      printRoot.replaceChildren();
    };
    printRoot.innerHTML = `<header class="printed-heading">
      <b>LETE-ON${family.candidate ? ' · 검수판' : ''}</b>
      <h1>${sheetTitle}</h1>
      <p>${esc(family.title)} · ${esc(family.original.number)}번 · ${esc(family.original.unit)}</p>
    </header><div class="print-questions${columns}${withAnswers ? ' solutions' : ''}">${sections}</div>`;
    printRoot.hidden = false;
    window.addEventListener('afterprint', clear, { once: true });
    window.print();
  }

  function printWrongCollection(withAnswers, families) {
    const entries = families.flatMap(family => questionKinds
      .filter(kind => printSelection.has(printKey(family, kind)) && family[kind]?.prompt)
      .map(kind => ({ family, kind, item: family[kind] })));
    if (!entries.length) return;
    if (withAnswers === 'key') return printAnswerList(entries, pack.review?.title || entries[0].family.title);
    const wide = entries.some(({ item }) => item.figure || item.prompt.length > 220);
    const sections = entries.map(({ family, kind, item }, index) => {
      const frames = item.board?.frames || [];
      const marks = new Set(withAnswers ? frames.flatMap(frame => frame.mark || []) : []);
      const label = kind === 'original' ? '오답 원문' : kind === 'twin' ? '유사문제' : '응용문제';
      const notes = withAnswers ? `<ol class="printed-steps">${frames.map(frame =>
        `<li><b>${frame.write.map(mathText).join('<br>')}</b>${frameNoteMarkup(frame)}</li>`
      ).join('')}</ol><p class="printed-answer"><strong>정답</strong> ${mathText(item.answer)}</p>` : '<div class="work-area"></div>';
      const diagram = figureHtml(item.figure, marks, false);
      return `<article class="print-question">
        <h2>${index + 1}. ${esc(family.original.number)}번 · ${label}</h2>
        <p class="printed-prompt">${mathText(item.prompt)}</p>
        ${withAnswers && diagram ? `<div class="printed-solution">${diagram}<div>${notes}</div></div>` : diagram + notes}
      </article>`;
    }).join('');
    const clear = () => {
      printRoot.hidden = true;
      printRoot.replaceChildren();
    };
    const originalCount = entries.filter(entry => entry.kind === 'original').length;
    printRoot.innerHTML = `<header class="printed-heading">
      <b>LETE-ON · 오답 복습</b>
      <h1>${withAnswers ? '오답·유사문제 정답과 풀이' : '오답·유사문제 연습지'}</h1>
      <p>${esc(pack.review?.title || entries[0].family.title)} · 오답 원문 ${originalCount}문항 · 전체 ${entries.length}문항</p>
    </header><div class="print-questions${wide ? ' wide' : ''}${withAnswers ? ' solutions' : ''}">${sections}</div>`;
    printRoot.hidden = false;
    window.addEventListener('afterprint', clear, { once: true });
    window.print();
  }

  async function prepareWrongCollection(withAnswers) {
    if (printPreparing) return;
    stopPlayback();
    const request = itemRequest;
    const selectedFamilies = pack.exams.filter(family =>
      questionKinds.some(kind => printSelection.has(printKey(family, kind))));
    if (!selectedFamilies.length) return;
    printPreparing = true;
    const play = root.querySelector('[data-action="board-play"]');
    if (play) { play.setAttribute('aria-pressed', 'false'); play.textContent = '이어서 보기'; }
    const status = root.querySelector('[data-print-status]');
    if (status) status.textContent = '선택한 문제와 풀이를 불러오고 있습니다.';
    syncWrongPrintControls();
    try {
      const loaded = [];
      for (let start = 0; start < selectedFamilies.length; start += 4) {
        const batch = selectedFamilies.slice(start, start + 4);
        const results = await Promise.all(batch.map(async entry => {
          const response = await loadStudy(entry);
          const family = response?.family;
          if (!family || family.id !== entry.id || family.version !== entry.version ||
              family.original?.number !== entry.original.number ||
              questionKinds.some(kind => printSelection.has(printKey(entry, kind)) && !family[kind]?.prompt)) throw new Error('invalid study item');
          return family;
        }));
        if (request !== itemRequest) return;
        loaded.push(...results);
      }
      if (status) status.textContent = '인쇄할 문항을 준비했습니다.';
      printWrongCollection(withAnswers, loaded);
    } catch {
      if (status) status.textContent = '인쇄 자료를 불러오지 못했습니다. 연결을 확인하고 다시 눌러 주세요.';
    } finally {
      printPreparing = false;
      syncWrongPrintControls();
    }
  }

  function renderItem(focusAction) {
    const panel = root.querySelector('.print-fold');
    const oldRail = root.querySelector('.question-rail-grid');
    const railOffset = oldRail?.scrollTop || 0;
    const family = selected.family;
    const kind = questionKinds[selected.kind];
    const item = family[kind];
    const siblings = pack.exams.filter(entry => (entry.examId || entry.id) === (family.examId || family.id))
      .sort((a, b) => a.original.number - b.original.number);
    const currentIndex = siblings.findIndex(entry => entry.id === family.id);
    const stepLink = (offset, label) => {
      const entry = siblings[currentIndex + offset];
      return button(label, entry ? 'open:' + esc(entry.id) : 'end', 'ghost',
        entry ? `data-kind="${selected.kind}"` : 'disabled');
    };
    const hints = item.hints || (item.hint ? [item.hint] : []);
    const frames = item.board?.frames || [];
    const tip = selected.kind === 0 && selected.frame > 0 ? globalThis.LETE_PROBLEM_TIPS?.forItem(item) : null;
    const mark = readMarks(family)[kind];
    const markers = `<div class="status-row" aria-label="복습 표시">
      ${button(mark === 'understood' ? '이해했어요 ✓' : '이해했어요', 'understood', 'secondary', `aria-pressed="${mark === 'understood'}"`)}
      ${button(mark === 'review' ? '다시 볼래요 ✓' : '다시 볼래요', 'review', 'ghost', `aria-pressed="${mark === 'review'}"`)}
    </div>`;

    root.innerHTML = `<nav class="crumb" aria-label="학습 이동">
        ${button(wrongMode ? '오답 목록' : '학습 목록', 'home', 'ghost')}
        <a href="${esc(backLink)}">${wrongMode ? '응시 결과로' : '내 모의고사로'}</a>
        ${focusedExam ? '<a href="./">모든 학습 회차 보기</a>' : ''}
      </nav>
      <p class="study-loading" data-study-status role="status" hidden></p>
      <div class="desk">
        <div class="desk-header"><h2 class="side-title">${esc(family.title)}</h2>
          <span class="side-kicker">${wrongMode ? '오답 복습' : '바로 학습'}</span>
        </div>
        <div class="print-slot"></div>
        <div class="review-layout">
        <aside class="side">
          ${family.candidate ? '<p class="muted">검수용 판서</p>' : ''}
          <nav class="question-rail" aria-label="문항 번호">
            <p>${wrongMode ? '틀린 문제' : '문항 선택'} <span>${wrongMode ? `오답 ${esc(pack.review?.count ?? siblings.length)}문항 · 판서 ${siblings.length}문항` : siblings.length+'문항'}</span></p>
            <div class="question-rail-grid" tabindex="0" aria-label="문항 번호 목록">${siblings.map(entry => {
              const current = entry.id === family.id;
              const marks = readMarks(entry);
              const hasWrong = questionKinds.some(questionKind => marks[questionKind] === 'review');
              return button(String(entry.original.number), `open:${esc(entry.id)}`, (current ? 'current' : 'number') + (hasWrong ? ' marked-wrong' : ''),
                `data-kind="${selected.kind}" aria-label="문항 ${esc(entry.original.number)}번${hasWrong ? ', 다시 볼 문항' : ''}"${current ? ' aria-current="step"' : ''}`);
            }).join('')}</div>
          </nav>
          ${wrongMode && pack.review?.unavailable?.length ? `<p class="unavailable">판서 준비 중 · ${pack.review.unavailable.map(number => esc(number)+'번').join(', ')}</p>` : ''}
        </aside>
        <section class="content">
          <div class="kind-tabs" role="group" aria-label="문제 종류">${tabNames.map((label, i) =>
            button(label, 'kind:' + i, 'ghost', `aria-pressed="${selected.kind === i}"`)).join('')}</div>
          <div class="step-head">
            <h1 tabindex="-1">${!wrongMode && selected.kind === 0 ? '문제 풀기' : titles[selected.kind]}</h1>
            <strong class="q-number">${esc(family.original.number)}<span>번</span></strong>
            <span class="q-meta">${esc(family.original.unit)}</span>
          </div>
          <div class="problem"><div class="problem-content"><p>${mathText(item.prompt)}</p>
            ${selected.frame ? '' : figureHtml(item.figure)}
          </div></div>
          <div class="actions hints">
            ${selected.hints < hints.length ? button(selected.hints ? '힌트 하나 더' : '힌트 보기', 'hint', 'ghost') : ''}
          </div>
          ${selected.hints ? `<ol class="revealed">${hints.slice(0, selected.hints).map(hint => `<li>${mathText(hint)}</li>`).join('')}</ol>` : ''}
          ${selected.frame ? boardMarkup(frames, item) : `<div class="board-empty">${selected.answer ? '정답 ' + mathText(item.answer) : item.answer != null ? button('정답 확인', 'answer', 'secondary') : '판서 준비 중'}</div>`}
          ${tip ? `<div class="study-tip">
            ${button('풀이 팁 · ' + esc(tip.title), 'tip', 'ghost', `aria-expanded="${selected.tipOpen}" aria-controls="study-tip-content"`)}
            <div class="study-tip-body" id="study-tip-content"${selected.tipOpen ? '' : ' hidden'}>
              <p>${mathText(tip.text)}</p>
              ${tip.formula ? `<p>${mathText(tip.formula)}</p>` : ''}
            </div>
          </div>` : ''}
          ${markers}
          <div class="footer-actions">
            ${selected.kind ? button('이전 문제', 'prev', 'ghost') : '<span></span>'}
            ${selected.kind < 2 ? button(selected.kind === 0 ? '같은 방법으로 풀기' : '조건을 바꾼 유사문제', 'next') : button(wrongMode ? '복습 마치기' : '학습 마치기', 'home')}
          </div>
          <div class="actions study-print-actions" aria-label="학습 자료 인쇄">
            ${button('유사문제 인쇄', 'print-practice', 'ghost')}
            ${button('정답만 인쇄', 'print-key', 'ghost')}
            ${button('정답·풀이 인쇄', 'print-answers', 'ghost')}
          </div>
          <p class="notice" data-review-message role="status"></p>
        </section>
        </div>
        ${siblings.length > 1 ? `<nav class="sequence" aria-label="문항 이동">
          ${stepLink(-1, wrongMode ? '이전 오답' : '이전 문항')}
          ${button(esc(family.original.number) + '번 · 번호 선택', 'pick-number', 'secondary')}
          ${stepLink(1, wrongMode ? '다음 오답' : '다음 문항')}
        </nav>` : ''}
      </div>`;
    if (wrongMode) {
      if (panel) root.querySelector('.print-slot').append(panel);
      else {
        root.querySelector('.print-slot').innerHTML = wrongPrintPanel();
        syncWrongPrintControls();
      }
    }
    const rail = root.querySelector('.question-rail-grid');
    rail.scrollTop = railOffset;
    const target = rail.querySelector('[aria-current]');
    if (target) {
      const delta = target.getBoundingClientRect().top - rail.getBoundingClientRect().top;
      if (delta < 0 || delta + target.offsetHeight > rail.clientHeight) {
        rail.scrollTop += delta - (rail.clientHeight - target.offsetHeight) / 2;
      }
    }
    root.dataset.type = kind;
    const drawing = root.querySelector('.board-sheet .review-figure, .problem-content .review-figure');
    if (drawing) inkTools.mount(drawing, markKey(family)+':'+selected.kind, '.source-figure-art, svg:not(.source-figure-art svg)');
    if (focusAction) {
      const nextFocus = [...root.querySelectorAll('button[data-action]')].find(target =>
        target.dataset.action === focusAction && !target.disabled);
      (nextFocus || root.querySelector('.content h1')).focus({ preventScroll: true });
    }
  }

  function stopPlayback() {
    clearTimeout(timer);
    selected.playing = false;
  }

  function revealInk() {
    const last = root.querySelector('.board-answer') || root.querySelector('.ink-frame.latest');
    if (!last) return;
    const rect = last.getBoundingClientRect();
    const bottom = innerHeight - (root.querySelector('.sequence')?.offsetHeight || 0) - 12;
    if (rect.bottom > bottom || rect.top < 62) {
      window.scrollBy(0, Math.min(rect.top - 72, rect.bottom - bottom));
    }
  }

  function queueStep() {
    const item = selected.family[questionKinds[selected.kind]];
    timer = setTimeout(() => {
      const focusAction = root.contains(document.activeElement) ? document.activeElement.dataset.action : null;
      selected.frame += 1;
      if (selected.frame === item.board.frames.length) {
        stopPlayback();
        renderItem(focusAction === 'board-play' ? 'answer' : focusAction);
      } else {
        renderItem(focusAction);
        queueStep();
      }
      revealInk();
    }, reducedMotion.matches ? 1350 : 2150);
  }

  function rememberProgress() {
    if (!selected.family) return;
    const { frame, hints, answer, tipOpen } = selected;
    progress.set(markKey(selected.family) + selected.kind, { frame, hints, answer, tipOpen, scroll: window.scrollY });
  }

  function showQuestion(kind, fromTab = false) {
    stopPlayback();
    const item = selected.family?.[questionKinds[kind]];
    const frame = item?.board?.frames?.length ? 1 : 0;
    const saved = progress.get(markKey(selected.family) + kind);
    Object.assign(selected, { kind, hints: 0, frame, answer: false, tipOpen: false }, saved && {
      frame: Math.min(saved.frame, item.board?.frames?.length || 0),
      hints: saved.hints, answer: saved.answer, tipOpen: saved.tipOpen,
    });
    const fold = root.querySelector('.print-fold');
    if (fold) fold.open = false;
    renderItem(fromTab ? 'kind:' + kind : 'question');
    const tabs = root.querySelector('.kind-tabs');
    const compact = matchMedia('(max-height: 650px) and (max-width: 900px)').matches;
    const tabOffset = Math.max(0, window.scrollY + tabs.getBoundingClientRect().top - 60);
    window.scrollTo(0, saved?.scroll ?? (compact ? tabOffset : 0));
  }

  function showStudyStatus(message) {
    const status = root.querySelector('[data-study-status]');
    if (!status) return;
    status.hidden = false;
    status.textContent = message;
  }

  async function openStudyItem(entry, kind = 0, control) {
    if (printPreparing) return;
    stopPlayback();
    const request = ++itemRequest;
    showStudyStatus('문항을 여는 중이에요.');
    if (control) control.disabled = true;
    try {
      const { family } = await loadStudy(entry);
      if (request !== itemRequest) return;
      if (!family || family.id !== entry.id || family.version !== entry.version ||
          family.original?.number !== entry.original.number || !family[questionKinds[kind]]?.prompt) throw new Error('invalid study item');
      rememberProgress();
      selected.family = family;
      showQuestion(questionKinds[kind] ? kind : 0);
    } catch {
      if (request !== itemRequest) return;
      if (!selected.family && !root.querySelector('.exam-list')) renderHome();
      showStudyStatus('문항을 열지 못했어요. 다시 선택해 주세요.');
      if (control) {
        control.disabled = false;
        control.focus();
      }
    } finally {
      if (control) control.disabled = false;
    }
  }

  root.addEventListener('change', event => {
    if (event.target.matches('[data-batch-kind], [data-kind-count]')) {
      const kind = event.target.dataset.batchKind || event.target.dataset.kindCount;
      const quantity = event.target.dataset.kindCount ? Number(event.target.value) :
        (event.target.checked ? pack.exams.length : 0);
      for (const [index, family] of pack.exams.entries()) {
        const key = printKey(family, kind);
        if (index < quantity) printSelection.add(key);
        else printSelection.delete(key);
      }
      syncWrongPrintControls();
      return;
    }
    if (event.target.matches('[data-print-family][data-print-kind]')) {
      const family = pack.exams.find(item => item.id === event.target.dataset.printFamily);
      if (!family) return;
      const key = printKey(family, event.target.dataset.printKind);
      if (event.target.checked) printSelection.add(key);
      else printSelection.delete(key);
      syncWrongPrintControls();
      return;
    }
    if (event.target.id !== 'academy-filter') return;
    academy = event.target.value;
    renderHome();
    root.querySelector('#academy-filter').focus();
  });

  root.addEventListener('click', async event => {
    const control = event.target.closest('button[data-action]');
    if (!control) return;
    const action = control.dataset.action;
    if (printPreparing) return;
    if (action === 'home') {
      renderHome();
      root.querySelector('h1').focus();
      return;
    }
    if (action.startsWith('open:')) {
      const entry = pack.exams.find(family => family.id === action.slice(5));
      if (entry) await openStudyItem(entry, Number(control.dataset.kind || 0), control);
      return;
    }
    if (action === 'print-select-all' || action === 'print-clear') {
      printSelection.clear();
      if (action === 'print-select-all') {
        for (const family of pack.exams) {
          for (const kind of questionKinds) printSelection.add(printKey(family, kind));
        }
      }
      syncWrongPrintControls();
      return;
    }
    if (action === 'print-selected') {
      await prepareWrongCollection(control.dataset.printAnswers === 'key' ? 'key' : control.dataset.printAnswers === 'true');
      return;
    }
    if (!selected.family) return;
    if (action === 'pick-number') {
      const current = root.querySelector('.question-rail-grid [aria-current]');
      current?.focus({ preventScroll: true });
      current?.scrollIntoView({ block: 'center' });
      return;
    }
    if (action.startsWith('kind:') || action === 'next' || action === 'prev') {
      const kind = action.startsWith('kind:') ? Number(action.slice(5)) : selected.kind + (action === 'next' ? 1 : -1);
      if (!questionKinds[kind] || kind === selected.kind) return;
      itemRequest += 1;
      rememberProgress();
      showQuestion(kind, action.startsWith('kind:'));
      return;
    }
    if (action === 'view-figure') {
      const figure = control.closest('figure').querySelector('.source-figure-art').cloneNode(true);
      if (selected.playing) {
        stopPlayback();
        renderItem(action);
      }
      dialogImage.replaceChildren(figure);
      figureDialog.showModal();
      dialogImage.scrollTo(0, 0);
      return;
    }
    if (action === 'print-practice' || action === 'print-answers' || action === 'print-key') {
      stopPlayback();
      renderItem(action);
      printPractice(selected.family, action === 'print-key' ? 'key' : action === 'print-answers');
      return;
    }
    if (action === 'board-play') {
      if (selected.playing) stopPlayback();
      else {
        selected.playing = true;
        queueStep();
      }
      renderItem(action);
      return;
    }
    if (action.startsWith('board-')) {
      stopPlayback();
      const item = selected.family[questionKinds[selected.kind]];
      if (!item.board?.frames.length) return;
      const next = action === 'board-reset' ? 1 : selected.frame + (action === 'board-next' ? 1 : -1);
      selected.frame = Math.max(1, Math.min(next, item.board.frames.length));
      selected.answer = false;
    } else if (action === 'answer') {
      selected.answer = true;
    } else if (action === 'hint') {
      selected.hints += 1;
    } else if (action === 'tip') {
      stopPlayback();
      selected.tipOpen = !selected.tipOpen;
    } else if (action === 'understood' || action === 'review') {
      const saved = saveMark(selected.family, questionKinds[selected.kind], action);
      renderItem(action);
      const status = root.querySelector('[data-review-message]');
      if (!saved) status.textContent = '복습 표시를 저장하지 못했어요.';
      else if (action === 'review') status.textContent = '다시 풀 목록에 담았어요.';
      return;
    }
    renderItem(action === 'board-next' && !selected.playing ? 'board-next' : action);
    if (action === 'board-next' || action === 'answer') revealInk();
  });

  dialogZoom.addEventListener('click', () => {
    const zoomed = figureDialog.classList.toggle('zoomed-figure');
    dialogZoom.setAttribute('aria-pressed', String(zoomed));
    dialogZoom.textContent = zoomed ? '화면에 맞추기' : '2배 확대';
  });
  figureDialog.addEventListener('close', () => {
    figureDialog.classList.remove('zoomed-figure');
    dialogZoom.setAttribute('aria-pressed', 'false');
    dialogZoom.textContent = '2배 확대';
    dialogImage.replaceChildren();
  });

  document.querySelector('.brand').addEventListener('click', event => {
    if (!pack) return;
    event.preventDefault();
    if (wrongMode) {
      location.href = location.pathname;
      return;
    }
    renderHome();
  });

  // Preview anchors change the hash on this page. Reload the data for the other entry.
  window.addEventListener('hashchange', () => location.reload());
  async function loadStudy(entry) {
    if (!preview) return globalThis.LETE_STUDY_SOURCE(attempt, entry);
    const query = new URLSearchParams();
    if (wrongMode) query.set('attempt', attempt);
    if (entry) {
      query.set('exam', entry.examId);
      query.set('number', entry.original.number);
    }
    const response = await fetch('/private-pack?' + query);
    if (!response.ok) throw new Error('review pack unavailable');
    return response.json();
  }
  loadStudy()
    .then(data => {
      pack = data;
      if (wrongMode) pack.exams.sort((a,b) => a.original.number - b.original.number);
      initializeWrongPrintSelection();
      const printOpen = wrongMode && route.get('print') === '1';
      if ((wrongMode || focusedExam) && !printOpen) {
        const number = route.has('number') ? Number(route.get('number')) : null;
        const entry = pack.exams.filter(family => wrongMode || family.examId === focusedExam)
          .sort((a,b) => a.original.number - b.original.number)
          .find(family => number === null || family.original.number === number);
        if (entry) {
          root.innerHTML = '<p class="study-loading" data-study-status role="status"></p>';
          return openStudyItem(entry, Math.max(0, questionKinds.indexOf(route.get('kind'))));
        }
      }
      renderHome(printOpen);
      if (wrongMode && route.has('number') && !printOpen) {
        showStudyStatus('이 번호는 이번 오답 복습에 포함되지 않았거나 판서가 준비 중입니다.');
      }
    })
    .catch(error => {
      root.innerHTML = `<div class="empty"><strong>${error.code === 'login_required' ? '입장 시간이 지났어요.' : '학습 자료를 열지 못했어요.'}</strong>
        <p><a href="${esc(backLink)}">${preview ? '바로 학습으로' : error.code === 'login_required' ? '다시 로그인' : wrongMode ? '응시 결과로' : '내 모의고사로'}</a></p></div>`;
    });
})();
