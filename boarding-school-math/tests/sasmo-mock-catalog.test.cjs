const test = require("node:test");
const assert = require("node:assert/strict");
const catalog = require("../competition/sasmo-mock-catalog.js");
const readiness = require("../assessment/sasmo-mock-readiness.js");

test("the public SASMO mock catalogue exposes a validated score map without contest content", function () {
  const form = catalog.getForm("sasmo-2019-g6-baseline-a");
  assert.ok(form);
  assert.equal(readiness.validateForm(form), true);
  assert.equal(form.items.length, 25);
  const serialized = JSON.stringify(form);
  assert.doesNotMatch(serialized, /answer|option|questionText|sourceLocator|\.pdf/i);
  assert.deepEqual(catalog.availableFor("G6").map(entry => entry.year), [2019, 2020, 2023]);
  const newer = catalog.getForm("sasmo-2023-g6-local-a");
  assert.equal(readiness.validateForm(newer), true);
  assert.doesNotMatch(JSON.stringify(newer), /answerValue|privateScoring|questionText|sourceLocator|\.pdf/i);
});

test("2019 review uses the archived exam page and the SIMCC solution page for the same question", function () {
  const round = catalog.roundInfo(2019);
  assert.equal(round.startingPoints, 0);
  assert.equal(round.questionPages.length, 25);
  assert.equal(round.solutionPages.length, 25);
  const pagePairs = [5, 10, 12, 16, 22, 25].map(number => [
    round.questionPages[number - 1], round.solutionPages[number - 1]
  ]);
  assert.deepEqual(pagePairs, [[4, 37], [7, 38], [8, 39], [10, 40], [13, 43], [14, 45]]);
  assert.equal(new URL(round.solutionUrl).hostname, "simcc.org");
});
