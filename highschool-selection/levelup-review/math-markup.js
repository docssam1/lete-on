(() => {
  'use strict';

  const superscripts = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻';
  const digit = symbol => '0123456789+−'[superscripts.indexOf(symbol)];

  // Consume a complete operand before moving the division bar. Splitting a
  // fraction with a single-character regexp leaves powers outside the divisor.
  function groupEnd(text, start) {
    const open = text[start];
    const close = open === '(' ? ')' : '}';
    let depth = 1;
    for (let i = start + 1; i < text.length; i++) {
      if (text[i] === open) depth++;
      if (text[i] === close && --depth === 0) return i + 1;
    }
    return -1;
  }

  function operandEnd(text, start) {
    let pos = start;
    if (text.startsWith('\\sqrt{', pos)) {
      pos = groupEnd(text, pos + 5);
    } else {
      if (text[pos] === '√') pos++;
      if (text[pos] === '(') pos = groupEnd(text, pos);
      else {
        const scalar = text.slice(pos).match(/^(?:\d+(?:\.\d+)?|[A-Za-zα-ω])/u);
        if (!scalar) return -1;
        pos += scalar[0].length;
      }
    }
    if (pos < 0) return -1;
    while (text[pos] === '^' || text[pos] === '_') {
      pos++;
      if (text[pos] === '{') {
        pos = groupEnd(text, pos);
        if (pos < 0) return -1;
      } else {
        const power = text.slice(pos).match(/^(?:\d+|[A-Za-z])/);
        if (!power) return -1;
        pos += power[0].length;
      }
    }
    return pos;
  }

  function ungroup(value) {
    return value[0] === '(' && groupEnd(value, 0) === value.length
      ? value.slice(1, -1) : value;
  }

  function normalizeSimpleFractions(value) {
    const text = String(value).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/gu, power => '^{' + [...power].map(digit).join('') + '}');
    if (!text.includes('/') || text.includes('://')) return text;
    let result = '', copied = 0;
    for (let i = 0; i < text.length; i++) {
      // A path component, a date, an exponent and a multi-letter word are
      // not independent scalars. Do not change their grouping.
      if (i && /[\w.\/\\^)}]/.test(text[i - 1])) continue;
      if (i && /[ \t]/.test(text[i - 1]) && /\/[ \t]+$/.test(text.slice(0, i))) continue;
      const start = i === 0 && /[−-]/.test(text[i]) ? i + 1 : i;
      const mid = operandEnd(text, start);
      if (mid < 0) continue;
      const slash = text.slice(mid).match(/^[ \t]*\/[ \t]*/);
      if (!slash) continue;
      const right = mid + slash[0].length;
      const end = operandEnd(text, right + Number(/[−-]/.test(text[right])));
      if (end < 0 || /^(?:[\w(]|[ \t]*\/|\.\w)/.test(text.slice(end))) continue;
      const numerator = text.slice(i, mid);
      const denominator = text.slice(right, end);
      if (/^(?:OX|XO)$/.test(numerator + denominator)) continue;
      const top = normalizeSimpleFractions(ungroup(numerator));
      const bottom = normalizeSimpleFractions(ungroup(denominator));
      result += text.slice(copied, i) + '\\frac{' + top + '}{' + bottom + '}';
      copied = end;
      i = end - 1;
    }
    return result + text.slice(copied);
  }

  // Native MathML is an indivisible inline box in mobile browsers. Keep
  // equations breakable at top-level operators, never inside a radical,
  // denominator, TeX argument, or grouped sum.
  function formula(value, inlineMath) {
    const parts = [];
    let start = 0, depth = 0;
    for (let i = 0; i < value.length; i++) {
      const c = value[i];
      if ('({['.includes(c)) depth++;
      else if (')}]'.includes(c)) depth = Math.max(0, depth - 1);
      else if (!depth && i > start &&
        ((/[=≠≤≥<>⇒→]/.test(c) && !/[<>]/.test(value[i - 1])) ||
          (i - start > 7 && /[+−-]/.test(c) && !/[=^_/]/.test(value[i - 1])))) {
        parts.push(value.slice(start, i));
        start = i;
      }
    }
    parts.push(value.slice(start));
    return parts.map((part, i) => {
      // A minus at a line break is a subtraction, not a signed numerator.
      const expression = part.trim();
      return inlineMath(i && /^[−-]/.test(expression) ? ' ' + expression : expression);
    }).join('<wbr>');
  }

  function renderText(segment, inlineMath, esc, mathSymbols = {}) {
    function unmarked(value) {
      const raw = value.trim();
      if (!raw) return esc(value);
      const math = /[√⁰¹²³⁴⁵⁶⁷⁸⁹^_]|\\(?:dfrac|tfrac|frac|sqrt|mathrm|text|binom|overline|widehat|overleftrightarrow|overset)(?![a-zA-Z])/.test(raw)
        || (raw.includes('/') && normalizeSimpleFractions(raw) !== raw);
      if (!math) {
        return esc(value.replace(/\\bar\s*(?:\{([a-z])\}|([a-z]))/gi, (_, a, b) => (a || b) + '\u0304')
          .replace(/\\([a-zA-Z]+)/g, (command, name) => Object.hasOwn(mathSymbols, name) ? mathSymbols[name] : command));
      }
      const prefix = value.indexOf(raw);
      return esc(value.slice(0, prefix)) + formula(raw, inlineMath) + esc(value.slice(prefix + raw.length));
    }
    return String(segment).split(/\$([^$\n]+)\$/).map((part, group) => {
      if (group % 2) return formula(part, inlineMath);
      // Keep Korean text and punctuation as HTML text (with its spaces),
      // except for explicit TeX group contents such as \text{중심각}.
      let text = '', start = 0, braces = 0;
      for (let i = 0; i < part.length; i++) {
        const c = part[i];
        if (part.startsWith('https://', i) || part.startsWith('http://', i)) {
          const url = part.slice(i).match(/^\S+/)[0];
          text += unmarked(part.slice(start, i)) + esc(url);
          start = i + url.length;
          i = start - 1;
          continue;
        }
        if (c === '{') braces++;
        else if (c === '}') braces = Math.max(0, braces - 1);
        if (braces || !(/[가-힣ㄱ-ㅎㅏ-ㅣ\n,，;!?]/u.test(c) || (c === '.' && !/\d/.test(part[i + 1])))) continue;
        text += unmarked(part.slice(start, i)) + esc(c);
        start = i + 1;
      }
      return text + unmarked(part.slice(start));
    }).join('');
  }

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
    left: '', right: '', displaystyle: '', quad: '  ', qquad: '    ',
    phi: 'φ', gamma: 'γ', approx: '≈', subset: '⊂', frown: '⌢',
  };

  function inlineMath(expression) {
    if (expression.length > 500) return esc(expression);
    const inline = globalThis.LETE_STUDY_MATH_MARKUP.normalizeSimpleFractions(normalizeUnicodeRoots(expression)).replace(/\\{2,}(?=[a-zA-Z])/g, '\\')
      .replace(/\\(dfrac|tfrac|frac)(\d|\\[a-zA-Z]+)(?=\d|\{)/g, '\\$1{$2}')
      .replace(/\\(dfrac|tfrac|frac)(\{[^{}]+\})(\d)(?!\d)/g, '\\$1$2{$3}')
      .replace(/\\(qquad|quad)(?=[a-zA-Z])/g, '\\$1 ');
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
      if (token === '\\overset') {
        const accent = argument();
        return '<mover>' + argument() + accent + '</mover>';
      }
      if (token === '\\widehat' || token === '\\overleftrightarrow') {
        const accent = token === '\\widehat' ? '⌢' : '↔';
        return '<mover accent="true">' + argument() + '<mo>' + accent + '</mo></mover>';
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
      .split(/\\\\(?:\[[\d.]+em\])?|\\(?=\d|\(|mx\b)/).map(row => row.replace(/&/g, ' ').trim());
    if (rows.length < 2 || rows.length > 4 || rows.some(row => !row)) return esc(segment);
    return `<span class="math-cases" role="group" aria-label="연립방정식">
      <span class="math-cases-brace" aria-hidden="true">{</span>
      <span class="math-cases-rows">${rows.map(inlineMath).join('')}</span>
    </span>`;
  }

  function mathText(value) {
    const block = /(\$\s*\\begin\{cases\}[\s\S]+?\\end\{cases\}\s*\$|\\begin\{pmatrix\}[\s\S]+?\\end\{pmatrix\}|\\begin\{aligned\}[\s\S]+?\\end\{aligned\}|\[\s*\[[^\[\]\n]+\](?:\s*,\s*\[[^\[\]\n]+\])+\s*\])/;
    const text = String(value)
      .replace(/\\n(?![a-z])/g, '\n')
      .replace(/\\end\{cases\}\\qquad\\begin\{cases\}/g, '\\end{cases}$  $\\begin{cases}')
      .replace(/\\qquad(?=[a-zA-Z])/g, '\\qquad ')
      .replace(/\\(?=[A-Z]\b)/g, '∖');
    return text.split(block).map((segment, index) => {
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
  globalThis.LETE_STUDY_MATH_MARKUP = Object.freeze({ normalizeSimpleFractions, renderText, esc, inlineMath, mathText });
})();
