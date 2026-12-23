"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const course = require("../curriculum/algebra-1-course.js");
const advanced = require("../curriculum/algebra-1-advanced.js");
const html = fs.readFileSync(path.join(__dirname, "../algebra1-workbook.html"), "utf8");
const workbook = fs.readFileSync(path.join(__dirname, "../algebra1-workbook.js"), "utf8");

test("each Algebra 1 lesson has a localized, original challenge and worked solution", function () {
  assert.equal(advanced.length, 32);
  assert.deepEqual(advanced.map(function (entry) { return entry.unitId + ":" + entry.lesson; }),
    course.units.flatMap(function (unit) { return unit.lessons.map(function (_lesson, index) { return unit.id + ":" + (index + 1); }); }));
  for (const entry of advanced) {
    for (const locale of ["ko", "en", "zhHans"]) {
      const content = entry.locales[locale];
      assert.ok(content, entry.unitId + ":" + entry.lesson + " missing " + locale);
      for (const field of ["prompt", "answer", "solution", "skill"]) {
        assert.equal(typeof content[field], "string", field + " type " + locale);
        assert.ok(content[field].trim(), field + " empty " + locale);
      }
    }
    assert.match(entry.locales.ko.prompt, /[가-힣]/);
    assert.doesNotMatch(entry.locales.en.prompt, /[가-힣]/);
    assert.doesNotMatch(entry.locales.zhHans.prompt, /[가-힣]/);
  }
});

test("the printable course loads challenge content and renders student and teacher challenge pages", function () {
  assert.ok(html.indexOf("algebra-1-advanced.js") < html.indexOf("algebra1-workbook.js"));
  assert.match(workbook, /addChallengePage\(unit, unitIndex, lesson, lessonIndex\)/);
  assert.match(workbook, /addChallengeAnswerPage\(unit, unitIndex, lesson, lessonIndex\)/);
  assert.match(workbook, /contentLocale\(\)/);
  assert.match(workbook, /locale === "en" \|\| locale === "en-SG"/);
  assert.match(workbook, /Challenge problem/);
  assert.match(workbook, /进阶题/);
  assert.match(workbook, /challengeTargetId/);
});

test("selected generated challenge solutions match their algebra", function () {
  const get = (unit, lesson) => advanced.find(function (item) { return item.unitId === unit && item.lesson === lesson; }).locales.ko;
  assert.match(get("expressions-equations", 6).answer, /x = 4/);
  assert.match(get("linear-functions", 4).answer, /y = 3x \+ 4/);
  assert.match(get("systems-inequalities", 6).answer, /y의 최댓값은 6/);
  assert.match(get("exponents-polynomials", 4).answer, /6x\(2x² − 3x \+ 1\)/);
  assert.match(get("systems-inequalities", 3).solution, /첫째 식 − 차 식/);
  assert.match(get("exponents-polynomials", 4).prompt, /최대 공통인수/);
  assert.match(get("quadratic-models", 4).answer, /3 \+ √7/);
});
