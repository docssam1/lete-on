const {test} = require('node:test');
const assert = require('node:assert/strict');
const data = require('../competition/paper-solutions/amc8-2022.json');
const keys = require('../competition/amc-original-answer-key-reference');
const layout = require('../shared/paper-edition-layout');
const catalog = require('../competition/paper-edition-catalog');
const result = (number, value) => assert.equal(data.items[number - 1].result, String(value), 'Q' + number);

test('2022 AMC 8 loads all 25 correct source rows in the three study languages', () => {
  assert.deepEqual(layout.validateSolutions(data, data.paper, keys).languages, ['en', 'ko', 'zh-Hans']);
  assert.equal(catalog.solutionEntryFor('amc8', 2022, '').url, './competition/paper-solutions/amc8-2022.json');
  assert.equal(catalog.entryFor('amc8', 2022, ''), null);
  for (const question of data.items) {
    assert.equal(new Set(Object.values(question.versions).map(version => version.steps.length)).size, 1);
  }
});

test('independently count the factor choices, median changes, grid configurations and return paths', () => {
  let triples = 0;
  for (let a = 1; a < 100; a++) for (let b = a + 1; b < 100; b++) {
    const c = 100 / (a * b);
    if (Number.isInteger(c) && c > b) triples++;
  }
  result(3, triples);

  const scores = [2,2,4,5,2,3,1,1].flatMap((count,i) => Array(count).fill(65 + 5 * i));
  let minimum = scores.length;
  for (let mask = 1; mask < (1 << scores.length); mask++) {
    const adjusted = scores.map((score,i) => score + (mask & (1 << i) ? 5 : 0)).sort((a,b) => a-b);
    if (adjusted[9] + adjusted[10] !== 170) continue;
    const raised = mask.toString(2).replaceAll('0','').length;
    minimum = Math.min(minimum, raised);
  }
  result(19, minimum);

  const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  let mixed = 0;
  for (let mask = 0; mask < 512; mask++) {
    const uniform = value => lines.some(line => line.every(i => ((mask >> i) & 1) === value));
    if (uniform(0) && uniform(1)) mixed++;
  }
  result(23, mixed);

  let counts = [1,0,0,0];
  for (let hop = 0; hop < 4; hop++) {
    const total = counts.reduce((a,b)=>a+b,0);
    counts = counts.map(n=>total-n);
  }
  result(25, counts[0] / 3 + '/' + 3 ** 3);
});
