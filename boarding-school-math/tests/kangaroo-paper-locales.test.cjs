"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const practice = require("../competition/kangaroo-paper-practice.js");

const bands = ["3-4", "5-6", "7-8", "9-10", "11-12"];
const locales = ["ko", "en", "zh-Hans"];

test("Math Kangaroo 2019–2026 paper learning data has complete three-language item text and explanations", function () {
  let total = 0;
  for (let year = 2019; year <= 2026; year += 1) {
    for (const band of bands) {
      const expected = band === "3-4" ? 24 : 30;
      for (let number = 1; number <= expected; number += 1) {
        const item = practice.referenceFor(year, band, number);
        assert.ok(item, `${year} ${band} question ${number} is missing`);
        assert.ok(Number.isFinite(Number(item.answer)), `${year} ${band} question ${number} has no answer`);
        for (const field of ["title", "hint", "prompt", "solution"]) {
          for (const locale of locales) {
            assert.equal(typeof item[field]?.[locale], "string", `${year} ${band} question ${number} ${field}.${locale} is missing`);
            assert.ok(item[field][locale].trim(), `${year} ${band} question ${number} ${field}.${locale} is blank`);
          }
        }
        total += 1;
      }
    }
  }
  assert.equal(total, 1152);
});

test("2026 Grades 3–4 similar-problem titles and hints use the prompt's own context in all three languages", function () {
  const reviewed = [1, 2, 4, 5, 6, 7, 9, 11, 12, 15, 16, 18, 19, 20, 21, 22, 23];
  for (const number of reviewed) {
    const item = practice.referenceFor(2026, "3-4", number);
    assert.ok(item.similarTitle, `question ${number} needs its own practice title`);
    assert.ok(item.similarHint, `question ${number} needs its own practice hint`);
    for (const locale of locales) {
      assert.ok(item.similarTitle[locale]?.trim(), `question ${number} has no ${locale} practice title`);
      assert.ok(item.similarHint[locale]?.trim(), `question ${number} has no ${locale} practice hint`);
    }
  }
  const fish = practice.referenceFor(2026, "3-4", 18);
  assert.match(fish.prompt.ko, /각각 3, 5, 7마리/u);
  assert.match(fish.prompt.en, /number of fish in each person/u);
  assert.match(fish.prompt["zh-Hans"], /每个人的桶里有几条鱼/u);
  const subtraction = practice.referenceFor(2026, "3-4", 20);
  assert.match(subtraction.similarTitle.ko, /한 자리 수가 되는 뺄셈/u);
  assert.match(subtraction.similarTitle.en, /one-digit number/iu);
  assert.match(subtraction.similarTitle["zh-Hans"], /一位数/u);
});

test("2026 Grades 5–6 similar-problem titles and hints are complete and use consistent US school terms", function () {
  for (let number = 1; number <= 30; number += 1) {
    const item = practice.referenceFor(2026, "5-6", number);
    assert.ok(item.similarTitle, `question ${number} needs its own practice title`);
    assert.ok(item.similarHint, `question ${number} needs its own practice hint`);
    for (const locale of locales) {
      assert.ok(item.similarTitle[locale]?.trim(), `question ${number} has no ${locale} practice title`);
      assert.ok(item.similarHint[locale]?.trim(), `question ${number} has no ${locale} practice hint`);
    }
  }
  for (let number = 1; number <= 30; number += 1) {
    const item = practice.referenceFor(2026, "5-6", number);
    for (const field of ["title", "hint", "prompt", "solution", "similarTitle", "similarHint"]) {
      assert.doesNotMatch(item[field].en, /\bpupils?\b/iu, `question ${number} ${field} should use US classroom wording`);
      assert.doesNotMatch(item[field].en, /\bcentimetres?\b/iu, `question ${number} ${field} should use US spelling`);
      assert.doesNotMatch(item[field].en, /\btrapezium\b/iu, `question ${number} ${field} should use the US geometry term`);
    }
  }
});
