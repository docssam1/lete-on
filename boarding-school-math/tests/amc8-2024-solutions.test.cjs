const {test} = require('node:test');
const assert = require('node:assert/strict');
const data = require('../competition/paper-solutions/amc8-2024.json');
const keys = require('../competition/amc-original-answer-key-reference');
const layout = require('../shared/paper-edition-layout');
const catalog = require('../competition/paper-edition-catalog');

const result = (number, value) => assert.equal(data.items[number - 1].result, String(value), 'Q' + number);
const range = length => Array.from({length}, (_, index) => index);

test('the 2024 notes match the complete original paper and have three languages', () => {
  assert.deepEqual(layout.validateSolutions(data, data.paper, keys).languages, ['en', 'ko', 'zh-Hans']);
  assert.equal(catalog.solutionEntryFor('amc8', 2024, '').url, './competition/paper-solutions/amc8-2024.json');
  assert.equal(catalog.entryFor('amc8', 2024, ''), null);
  for (const question of data.items) {
    const lengths = Object.values(question.versions).map(version => version.steps.length);
    assert.equal(new Set(lengths).size, 1);
  }
});

test('verify the counting and optimization steps independently', () => {
  let dollars = new Set([2]);
  for (let day = 1; day <= 3; day++) dollars = new Set([...dollars].flatMap(amount => [amount * 2, amount + 3]));
  result(8, dollars.size);

  let hops = 0;
  for (let mask = 0; mask < 64; mask++) {
    let height = 0;
    let aboveGround = true;
    for (let bit = 0; bit < 6; bit++) {
      height += mask & (1 << bit) ? 1 : -1;
      aboveGround &&= height >= 0;
    }
    hops += Number(aboveGround && height === 0);
  }
  result(13, hops);

  const routes = {A:{X:5,M:8},X:{Y:10,M:2},M:{Y:6,C:14,Z:25},Y:{C:5,Z:17},C:{Z:10}};
  const shortest = city => city === 'Z' ? 0 :
    Math.min(...Object.entries(routes[city]).map(([next,distance]) => distance + shortest(next)));
  result(14, shortest('A'));

  const greatest = range(125).reverse().find(n => new Set(String(n) + String(8 * n)).size === 6);
  result(15, greatest + 8 * greatest);

  const occupied = range(9).flatMap(r => range(9).map(c => [r + 1,c + 1]));
  result(16, Math.min(...occupied.filter(([r,c]) => r * c >= 27).map(([r,c]) => r + c)));

  const square = range(9).map(i => [i % 3,Math.floor(i / 3)]);
  result(17, square.flatMap(([r,c]) => square.filter(([i,j]) => Math.max(Math.abs(i-r),Math.abs(j-c)) > 1)).length);

  const cube = range(8).map(i => [i & 1, (i >> 1) & 1, (i >> 2) & 1]);
  const sqDist = (a,b) => a.reduce((sum,x,j) => sum + (x-b[j]) ** 2, 0);
  let triangles = 0;
  for (let a = 1; a < 8; a++) for (let b = a + 1; b < 8; b++) {
    if (sqDist(cube[0],cube[a]) === sqDist(cube[0],cube[b]) &&
        sqDist(cube[0],cube[a]) === sqDist(cube[a],cube[b])) triangles++;
  }
  result(20, triangles);

  let patterns = 0;
  let adjacent = 0;
  for (let mask = 0; mask < 1 << 12; mask++) {
    const empty = range(12).filter(i => mask & (1 << i));
    if (empty.length !== 4) continue;
    patterns++;
    if (empty.some(i => i % 3 < 2 && empty.includes(i + 1))) adjacent++;
  }
  assert.equal(patterns, 495);
  assert.equal(adjacent, 300);
  result(25, adjacent / 15 + '/' + patterns / 15);
});
