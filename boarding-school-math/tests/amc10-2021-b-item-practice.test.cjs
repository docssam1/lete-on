'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
require('../competition/amc10-2021-a-item-practice.js');
const pack = require('../competition/amc10-2021-b-item-practice.js');
const bank = pack.forPaper('amc10', 2021, 'B');
const locales = ['ko', 'en', 'zh-Hans'];
const expectedAnswers = [
  '16', '-10', '50', '49', '30', '12', '50', '42', '4', '112',
  '255', '200', '8', '8', '7414', '64', '2', '5', '33', '27',
  '25', '22', '36', '7', '127'
];

test('2021 AMC 10B has complete, original trilingual practice for all 25 items', () => {
  assert.deepEqual(Object.keys(bank).map(Number), Array.from({ length: 25 }, (_, i) => i + 1));
  assert.equal(pack.forPaper('amc10', 2021, 'C'), null);
  assert.match(bank[21].version.ko.prompt, /x좌표의 3배/);
  assert.match(bank[22].version.ko.prompt, /p\/q.*p\+q/);
  assert.match(bank[23].version.ko.prompt, /백분율/);
  assert.match(bank[12].version.ko.working, /\(1\+5\+25\)=15×31=465/);
  assert.doesNotMatch(bank[12].version.ko.working, /1\+31/);
  for (let number = 1; number <= 25; number++) {
    const item = bank[number];
    assert.equal(item.number, number);
    assert.equal(item.answer, expectedAnswers[number - 1]);
    assert.deepEqual(Object.keys(item.version).sort(), [...locales].sort());
    for (const locale of locales) {
      const version = item.version[locale];
      assert.ok(version.prompt.trim(), `Q${number} ${locale} prompt`);
      assert.ok(version.hint.trim(), `Q${number} ${locale} hint`);
      assert.ok(version.working.trim(), `Q${number} ${locale} working`);
      assert.ok((version.working.match(/(?:^|\n)\s*\d+\./g) || []).length >= 3, `Q${number} ${locale} has numbered working`);
      assert.doesNotMatch(version.prompt + version.hint + version.working, /÷|\\frac/);
      const text = version.prompt + version.hint + version.working;
      if (locale === 'ko') assert.match(text, /[가-힣]/);
      if (locale === 'en') assert.doesNotMatch(text, /[가-힣一-鿿]/);
      if (locale === 'zh-Hans') {
        assert.match(text, /[一-鿿]/);
        assert.doesNotMatch(text, /[가-힣]/);
      }
    }
    assert.equal(new Set(locales.map(locale => item.version[locale].prompt)).size, 3, `Q${number} prompt translations are distinct`);
  }
  const rows = read('competition/amc-item-concept-source-inventory.csv').trim().split(/\r?\n/).map(line => line.split(','));
  for (let number = 1; number <= 25; number++) {
    const source = rows.find(row => row[0] === 'amc10' && row[1] === '2021' && row[2] === 'B' && Number(row[3]) === number);
    assert.ok(source, `source concept row for item ${number}`);
    assert.deepEqual(bank[number].tags, source[4].split(';'), `source concepts for item ${number}`);
  }
});

test('all 25 answers pass independent arithmetic, exhaustive, or geometric checks', () => {
  assert.equal(Array.from({ length: 201 }, (_, i) => i - 100).filter(n => Math.abs(n - 3) + Math.abs(n + 4) < 17).length, 16);
  assert.equal((15 - 5 * Math.sqrt(5)) + (7 - 3 * Math.sqrt(5)) - (2 * Math.sqrt(5) - 4), 26 - 10 * Math.sqrt(5));
  assert.equal((2500 - 90 * 20) / (34 - 20), 50);
  let pairCount = 0;
  for (let a = 1; a <= 30; a++) for (let b = a + 1; b <= 30; b++) if ((a + b) % 5 === 0 && (a * b) % 3 === 0) pairCount++;
  assert.equal(pairCount, 49);
  assert.deepEqual(Array.from({ length: 60 }, (_, i) => i + 1).filter(y => Number.isInteger((360 / y)) && 360 % y === 0 && 360 / y > y && 360 / y + 6 === 2 * (y + 6)).map(y => 360 / y), [30]);
  assert.equal((15 * 4 - 24) / (2 + 3 + 4) * 3, 12);
  assert.equal((5 ** 2 + 5 ** 2), 50); // r+s=10 is minimized at r=s=5.
  const term40 = 40 ** 2 + 40 - 1;
  assert.equal(41 ** 2 - term40, 42);
  const untranslatedQ = [12 - 4, 1 - (-3)]; // after undoing the translation, this is (y,x).
  const sourceP = [untranslatedQ[1], untranslatedQ[0]];
  assert.deepEqual(sourceP, [4, 8]);
  assert.equal(4 ** 2 * 9 - (4 ** 2 * 6) / 3, 112);
  assert.equal(15 * 15 + 15 + 15, 255);

  const divisorSum = (a, b) => Array.from({ length: a + 1 }, (_, i) => 2 ** i).reduce((s, x) => s + x, 0)
    * Array.from({ length: b + 1 }, (_, i) => 3 ** i).reduce((s, x) => s + x, 0) * 31;
  assert.equal(divisorSum(3, 0), 465);
  const candidates = [];
  for (let a = 0; a <= 8; a++) for (let b = 0; b <= 8; b++) {
    const n = 25 * 2 ** a * 3 ** b;
    if (n > 100 && divisorSum(a, b) % 2 === 1) candidates.push(n);
  }
  assert.equal(Math.min(...candidates), 200);

  const baseSolutions = [];
  for (let b = 3; b <= 100; b++) for (let m = 1; m < b; m++) for (let n = 1; n < b; n++) {
    if (m * b + n === 28 && n * b + m === 35) baseSolutions.push(b);
  }
  assert.deepEqual(baseSolutions, [8]);
  assert.equal(2 * Math.sqrt(25 ** 2 - 7 ** 2) - 2 * Math.sqrt(25 ** 2 - 15 ** 2), 8);
  let s0 = 2, s1 = 6;
  for (let k = 2; k <= 6; k++) { const next = 6 * s1 - 7 * s0; s0 = s1; s1 = next; }
  assert.equal(s1, 7414);
  let subsetCount = 0;
  for (let mask = 0; mask < 256; mask++) {
    let sum = 0;
    for (let n = 1; n <= 8; n++) if (mask & (1 << (n - 1))) sum += n;
    if (sum % 4 === 0) subsetCount++;
  }
  assert.equal(subsetCount, 64);
  const trueCounts = [1, 2, 3, 4].map(token => Number(token === 2 || token === 3) + Number(token === 1 || token === 4) + Number(token !== 3) + Number(!(token === 2 || token === 3)));
  assert.deepEqual(trueCounts, [3, 2, 1, 3]);
  assert.equal(Array.from({ length: 6 }, (_, i) => i + 1).flatMap(a => Array.from({ length: 6 }, (_, j) => j + 1).map(b => [a, b])).filter(([a, b]) => (a + b) % 2 === 0 && (a === 5 || b === 5)).length, 5);
  assert.equal((156 - 144 + 54) / 2, 33); // p+q=54 and q-p=12.
  assert.ok(Math.abs((9 * 6 * Math.sqrt(3)) / 2 / Math.sqrt(3) - 27) < 1e-12);

  const foldX = 25 / 3;
  assert.ok(Math.abs(foldX ** 2 - ((foldX - 6) ** 2 + 8 ** 2)) < 1e-12);
  assert.equal(3 * foldX, 25);
  let assignments = 0, favorable = 0;
  function visit(prefix, remaining) {
    if (!remaining.length) { assignments++; if (prefix.slice(0, 3).some((envelope, i) => envelope === i)) favorable++; return; }
    for (let i = 0; i < remaining.length; i++) visit([...prefix, remaining[i]], remaining.filter((_, j) => j !== i));
  }
  visit([], [0, 1, 2, 3, 4]);
  assert.equal(assignments, 120);
  assert.equal(favorable, 56);
  assert.equal(7 + 15, 22);
  assert.equal((100 - 2 * (8 * 8 / 2)), 36); // 36% favorable area.
  const heaps = [7, 12, 18];
  const xor = heaps.reduce((a, b) => a ^ b, 0);
  assert.equal(xor, 25);
  assert.equal(18 - (18 ^ xor), 7);
  const lattice = Array.from({ length: 100 }, (_, i) => i + 1).reduce((sum, x) => sum + Array.from({ length: 100 }, (_, j) => j + 1).filter(y => 5 * y > 2 * x && 7 * y < 3 * x).length, 0);
  assert.equal(lattice, 127);
  const residuesWithOne = Array.from({ length: 35 }, (_, i) => i + 1).filter(r => Math.ceil(3 * r / 7) - Math.floor(2 * r / 5) - 1 === 1);
  assert.deepEqual(residuesWithOne, [12, 17, 19, 22, 24, 26, 27, 29, 31, 32, 33, 34]);
  assert.equal(12 + 47 + (2 * 30 + residuesWithOne.filter(r => r <= 30).length), lattice);
});

test('all 25 2021 AMC 10B items route directly to their practice entries', () => {
  const context = { console };
  context.window = context;
  vm.createContext(context);
  const files = [
    'competition/amc-original-paper-library.js',
    'competition/amc-original-answer-key-reference.js',
    'competition/amc-original-item-concept-reference.js',
    'competition/amc-study-paper-manifest.js',
    'competition/paper-review-concept-practice.js',
    'competition/amc10-2021-a-item-practice.js',
    'competition/amc10-2021-b-item-practice.js',
    'competition/paper-review-study.js'
  ];
  for (const file of files) vm.runInContext(read(file), context, { filename: file });
  const study = context.GFIELDPaperReviewStudy.paperFor({ program: 'amc10', year: 2021, form: 'B' });
  assert.ok(study);
  assert.equal(study.items.length, 25);
  for (let number = 1; number <= 25; number++) {
    assert.equal(study.itemSpecific[number].answer, bank[number].answer, `direct answer route Q${number}`);
    for (const locale of locales) assert.equal(study.itemSpecific[number].version[locale].prompt, bank[number].version[locale].prompt, `direct locale route Q${number} ${locale}`);
  }
  assert.match(read('competition-paper-review.html'), /amc10-2021-b-item-practice\.js/);
});
