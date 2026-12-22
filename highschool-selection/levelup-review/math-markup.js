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
      const math = /[√⁰¹²³⁴⁵⁶⁷⁸⁹^_]|\\(?:dfrac|tfrac|frac|sqrt|mathrm|text|binom)\b/.test(raw)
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

  globalThis.LETE_STUDY_MATH_MARKUP = Object.freeze({ normalizeSimpleFractions, renderText });
})();
