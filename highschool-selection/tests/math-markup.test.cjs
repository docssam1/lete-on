'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
require('../levelup-review/math-markup.js');

const { normalizeSimpleFractions, renderText } = globalThis.LETE_STUDY_MATH_MARKUP;

test('formats spaced and unspaced scalar fractions for MathML rendering', () => {
  assert.equal(normalizeSimpleFractions('1 / x'), '\\frac{1}{x}');
  assert.equal(normalizeSimpleFractions('x+1 / x'), 'x+\\frac{1}{x}');
  assert.equal(normalizeSimpleFractions('3/5 + a / b'), '\\frac{3}{5} + \\frac{a}{b}');
  assert.equal(normalizeSimpleFractions('−2 / 7'), '\\frac{−2}{7}');
});

test('does not rewrite slash-delimited URLs, paths, or dates', () => {
  assert.equal(normalizeSimpleFractions('https://example.com/a/b'), 'https://example.com/a/b');
  assert.equal(normalizeSimpleFractions('/api/v1/items'), '/api/v1/items');
  assert.equal(normalizeSimpleFractions('2026/12/22'), '2026/12/22');
  for (const plain of ['O/X', 'X / O', '2026 / 12 / 22', 'https://a.b/c', '/a/b/c']) {
    assert.equal(normalizeSimpleFractions(plain), plain);
    assert.equal(renderText(plain, () => assert.fail('prose should not enter MathML'), String), plain);
  }
});

test('the whole powered or grouped term becomes the denominator', () => {
  assert.equal(normalizeSimpleFractions('1/x²'), '\\frac{1}{x^{2}}');
  assert.equal(normalizeSimpleFractions('x⁴+1/x⁴'), 'x^{4}+\\frac{1}{x^{4}}');
  assert.equal(normalizeSimpleFractions('2/x^4'), '\\frac{2}{x^4}');
  assert.equal(normalizeSimpleFractions('1/x^{12}'), '\\frac{1}{x^{12}}');
  assert.equal(normalizeSimpleFractions('9/(√(n+9)+√n)'), '\\frac{9}{√(n+9)+√n}');
  assert.equal(normalizeSimpleFractions('9/(\\sqrt{n+9}+\\sqrt{n})'), '\\frac{9}{\\sqrt{n+9}+\\sqrt{n}}');
  assert.equal(normalizeSimpleFractions('(x+1) / (x−2)'), '\\frac{x+1}{x−2}');
  assert.equal(normalizeSimpleFractions('a/(1+1/b)'), '\\frac{a}{1+\\frac{1}{b}}');
  assert.equal(normalizeSimpleFractions('y=−32/x'), 'y=−\\frac{32}{x}');
});

test('breaks a mixed Korean solution between formulas, keeping each radical, exponent and fraction intact', () => {
  const format = text => renderText(text, value => '[' + normalizeSimpleFractions(value) + ']', String);
  assert.equal(format('x=√3+√2일 때, x⁴+1/x⁴의 값을 구하시오.'),
    '[x]<wbr>[=√3+√2]일 때, [x^{4}+\\frac{1}{x^{4}}]의 값을 구하시오.');
  assert.equal(format('√(n+9)−√n=9/(√(n+9)+√n)'), '[√(n+9)−√n]<wbr>[=\\frac{9}{√(n+9)+√n}]');
  assert.equal(format('$\\frac{\\text{맞은 수}}{50}$입니다.'), '[\\frac{\\text{맞은 수}}{50}]입니다.');
  assert.match(format('x²+1/x²=(x+1/x)²−2=12−2=10이다.'), /<wbr>\[=12−2\]<wbr>\[=10\]이다\./);
  assert.match(format('123456789−2/x'), /−\\frac\{2\}\{x\}/);
});

test('the study renderer routes slash fractions through the exact fraction helper', () => {
  const source = require('node:fs').readFileSync(require('node:path').join(__dirname, '../levelup-review/app.js'), 'utf8');
  const markup = require('node:fs').readFileSync(require('node:path').join(__dirname, '../levelup-review/math-markup.js'), 'utf8');
  assert.match(markup, /normalizeSimpleFractions\(normalizeUnicodeRoots\(expression\)\)/);
  assert.ok(source.includes('normalizeSimpleFractions(String(value))'));
  assert.ok(markup.includes('renderText(segment, inlineMath, esc, mathSymbols)'));
  assert.match(globalThis.LETE_STUDY_MATH_MARKUP.mathText('1/x'), /<mfrac>/);
  assert.equal(renderText('1 / x', normalizeSimpleFractions, String), '\\frac{1}{x}');
});

test('answer cards handle short TeX fractions and two systems on one line', () => {
  const { mathText } = globalThis.LETE_STUDY_MATH_MARKUP;
  assert.match(mathText(String.raw`\frac23`), /<mfrac>.*2.*3.*<\/mfrac>/);
  assert.match(mathText(String.raw`21\frac9{11}분`), /<mfrac>.*9.*11.*<\/mfrac>/);
  const equations = mathText(String.raw`$\begin{cases}x+y=1\2x-y=3\end{cases}\qquad\begin{cases}x+y=3\\x-y=1\end{cases}$`);
  assert.equal(equations.match(/class="math-cases"/g).length, 2);
  assert.doesNotMatch(equations, /\\begin|\\end|\$/);
});
