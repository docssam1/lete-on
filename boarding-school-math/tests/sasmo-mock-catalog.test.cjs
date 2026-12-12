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

test("SASMO workbook links bind to the exact reviewed form and question", function () {
  const tags = require("../competition/sasmo-study-tags.js");
  const graph = require("../learning/boarding-concept-paths.js");
  const cases = [
    ["sasmo-2020-g6-local-a", 10, "ratios"],
    ["sasmo-2023-g6-local-a", 3, "mean-and-median"],
    ["sasmo-2023-g6-local-a", 12, "overlapping-counts"]
  ];
  for (const [formId, question, nodeId] of cases) {
    const form = catalog.getForm(formId);
    const tag = tags.tagFor(form.formId, form.formVersion, question);
    const lesson = graph.studyForTags([tag]);
    assert.equal(lesson?.node.id, nodeId);
    assert.match(lesson.node.href, /-workbook\.html/);
    assert.equal(tags.tagFor(form.formId, "wrong-version", question), null);
    assert.equal(tags.tagFor(form.formId, form.formVersion, String(question)), null);
    assert.equal(tags.tagFor(form.formId, form.formVersion, question + 25), null);
  }
  assert.equal(tags.tagFor("sasmo-2019-g6-baseline-a", "2019-g6-r1", 10), null);
  assert.equal(tags.tagFor("__proto__", "__proto__", 10), null);
});

test("every 2020 and 2023 question reaches a workbook for its reviewed skill", function () {
  const tags = require("../competition/sasmo-study-tags.js");
  const graph = require("../learning/boarding-concept-paths.js");
  const additions = [
    [2020, 9, "spatial-views"],
    [2020, 13, "grid-boundaries"],
    [2020, 14, "clue-tables"],
    [2020, 17, "grid-boundaries"],
    [2020, 20, "decimal-digits"],
    [2023, 5, "decimal-digits"],
    [2023, 7, "spatial-views"],
    [2023, 14, "fraction-inversion"],
    [2023, 16, "grid-boundaries"],
    [2023, 18, "decimal-digits"],
    [2023, 19, "decimal-digits"],
    [2023, 22, "clock-relative-motion"]
  ];
  function lessonFor(year, question) {
    const form = catalog.getForm(`sasmo-${year}-g6-local-a`);
    return graph.studyForTags([tags.tagFor(form.formId, form.formVersion, question)]);
  }
  for (const year of [2020, 2023]) {
    for (let question = 1; question <= 25; question += 1) {
      assert.ok(lessonFor(year, question)?.node.href, `${year} #${question}`);
    }
  }
  const focus = additions.map(([year, question, cluster]) => {
    const lesson = lessonFor(year, question);
    const url = new URL(lesson.node.href, "https://example.test/");
    assert.equal(url.searchParams.get("cluster"), `contest-${cluster}`);
    return lesson.node.id;
  });
  assert.equal(focus[9], focus[10]);
  assert.equal(new Set(focus).size, 11);
});
