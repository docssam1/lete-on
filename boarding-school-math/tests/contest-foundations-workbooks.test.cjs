"use strict";
const assert = require("node:assert/strict");
const test = require("node:test");
const workbooks = require("../learning/contest-foundations-workbooks.js");

function checkAnswers(name, expected) {
  const source = workbooks[name];
  assert.equal(source.validatePack(), true);
  const items = source.pack.workbookItems.concat(source.pack.recheckItems);
  assert.equal(source.pack.workbookItems.length, 8);
  assert.equal(source.pack.recheckItems.length, 4);
  assert.deepEqual(items.map(source.formatResult), expected.map(String));
  items.forEach((item, index) => {
    assert.equal(source.evaluateResponse(item, String(expected[index])), true);
    assert.equal(source.evaluateResponse(item, String(expected[index] + 1)), false);
    for (const invalid of ["", "1/2", "Infinity", "-1", "1e2"]) assert.equal(source.evaluateResponse(item, invalid), false);
    for (const locale of ["ko", "en", "zh-Hans"]) assert.ok(source.solutionFor(item, locale));
  });
}

test("remainder practice and recheck match direct integer arithmetic", () => {
  const mod = (n, m) => (n % m + m) % m;
  const next = Array.from({ length: 11 }, (_, index) => index + 212).find(n => n % 11 === 3);
  checkAnswers("contest-remainders", [
    197 % 12, mod(-29, 8), (3 * 31 - 5) % 9, next, 7n ** 43n % 10n, 3n ** 74n % 7n,
    (2n ** 39n + 5n ** 39n) % 7n, 4n ** 58n % 9n, mod(-42, 12), (56 * 37) % 9, 9n ** 68n % 10n, 3n ** 41n % 5n
  ].map(Number));
});

function arrangements(values, count) {
  if (!count) return [[]];
  return values.flatMap(first => arrangements(values.filter(value => value !== first), count - 1).map(rest => [first, ...rest]));
}
function selections(size, count) {
  const values = Array.from({ length: size }, (_, index) => index);
  const subsets = values.reduce((current, value) => [...current, ...current.map(set => [...set, value])], [[]]);
  return subsets.filter(set => set.length === count);
}
test("counting practice and recheck match direct enumeration", () => {
  const digits = [0, 1, 2, 3, 4];
  const adjacent = arrangements(["A", "B", "C", "D", "E"], 5).filter(order => Math.abs(order.indexOf("A") - order.indexOf("E")) === 1);
  checkAnswers("contest-counting", [
    3 * 5 * 2, arrangements(digits, 3).filter(d => d[0]).length, adjacent.length,
    arrangements([0, 1, 2, 3, 4, 5], 2).length, selections(7, 3).length,
    selections(5, 2).length * selections(4, 2).length, selections(7, 3).length,
    selections(8, 3).filter(set => !(set.includes(0) && set.includes(1))).length,
    5 * 4 * 2, arrangements(digits.slice(0, 4), 3).filter(d => d[0]).length, selections(6, 3).length,
    selections(4, 2).length * selections(5, 2).length
  ]);
});
