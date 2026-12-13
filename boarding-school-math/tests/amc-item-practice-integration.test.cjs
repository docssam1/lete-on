'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const locales = ['ko', 'en', 'zh-Hans'];
const papers = [
  ...[2019, 2020, 2021].flatMap(year => ['A', 'B'].map(form => ({ program:'amc12', year, form }))),
  ...['amc10', 'amc12'].flatMap(program => ['C', 'D'].map(form => ({ program, year:2021, form })))
];
const paperId = (program, year, form) => [program, year, form].join(':');
const expectedTags = new Map(
  read('competition/amc-item-concept-source-inventory.csv').split(/\r?\n/)
    .map(line => line.split(',', 5))
    .filter(([program, year, form]) =>
      papers.some(paper => paperId(program, year, form) === paperId(paper.program, paper.year, paper.form)))
    .map(([program, year, form, number, tags]) => [paperId(program, year, form) + ':' + number, tags.split(';')])
);
const baseScripts = [
  'amc-original-paper-library.js',
  'amc-original-answer-key-reference.js',
  'amc-original-item-concept-reference.js',
  'amc-study-paper-manifest.js',
  'amc8-2023-review-practice.js',
  'amc8-review-practice.js',
  'paper-review-concept-practice.js'
];

function registeredPracticeScripts(html) {
  return [...html.matchAll(/src="\.\.?(?:\/competition\/)([^"?]+-item-practice\.js)(?:\?[^"]+)?"/g)]
    .map(match => match[1]);
}

test('AMC 10 and AMC 12 practice is complete, localized, and identical on both study screens', () => {
  const reader = registeredPracticeScripts(read('competition-paper-review.html'));
  const desk = registeredPracticeScripts(read('prototypes/study-desk.html'));
  assert.deepEqual(desk, reader);
  const context = vm.createContext({ document: { currentScript: null } });
  context.window = context;
  for (const script of [...baseScripts, ...reader, 'paper-review-study.js']) {
    const file = 'competition/' + script;
    vm.runInContext(read(file), context, {filename: file});
  }
  const studyIndex = 'prototypes/study-paper-index.js';
  vm.runInContext(read(studyIndex), context, {filename: studyIndex});

  for (const paper of papers) {
    const {program, year, form} = paper;
    const bank = context.GFIELDPaperReviewStudy.paperFor(paper).itemSpecific;
    assert.deepEqual(Object.keys(bank).map(Number), Array.from({length: 25}, (_, index) => index + 1));
    for (let number = 1; number <= 25; number++) {
      const item = bank[number];
      const label = paperId(program, year, form) + ':' + number;
      assert.equal(item.number, number, label);
      assert.deepEqual(Array.from(item.tags), expectedTags.get(label), label);
      assert.match(item.answer, /^-?\d+(?:\/[1-9]\d*)?$/, label);
      assert.equal(context.GFIELDPaperReviewStudy.accepts(item.answer, item.answer), true, label);
      const exercise = context.GFIELDStudyPaperIndex.practice(paper, number);
      assert.equal(exercise.direct, true, label);
      assert.equal(exercise.answer, item.answer, label);
      assert.equal(exercise.version, item.version, label);
      for (const locale of locales) {
        const {prompt, hint, working} = exercise.version[locale];
        for (const text of [prompt, hint, working]) {
          assert.ok(text.trim(), label + ' ' + locale);
          if (locale === 'ko') assert.match(text, /[가-힣]/);
          if (locale === 'en') assert.doesNotMatch(text, /[가-힣\u3400-\u9fff]/);
          if (locale === 'zh-Hans') {
            assert.match(text, /[\u3400-\u9fff]/);
            assert.doesNotMatch(text, /[가-힣]/);
          }
        }
        const steps = working.split('\n');
        assert.ok(steps.length >= 3 && steps.length <= 5, label + ' ' + locale);
        assert.ok(steps.every((step, index) => step.startsWith((index + 1) + '. ')), label);
      }
    }
  }

  const library = context.GFIELDAMCOriginalPaperLibrary;
  const populations = {amc8: 200, amc10: 450, amc12: 450, aime: 240};
  for (const [program, expected] of Object.entries(populations)) {
    let matched = 0;
    for (const year of library.studyYearsFor(program)) {
      for (const form of library.formsFor(program, year)) {
        const paper = {program, year, form};
        const rows = program === 'amc8'
          ? context.GFIELDAMC8ReviewPractice.forPaper(program, year, form)
          : context.GFIELDPaperReviewStudy.paperFor(paper).itemSpecific;
        for (const [number, item] of Object.entries(rows)) {
          const label = [program, year, form, number].join(':');
          const exercise = context.GFIELDStudyPaperIndex.practice(paper, number);
          assert.equal(exercise.direct, true, label);
          assert.equal(context.GFIELDAMCStudyPapers.practiceVersionFor(program, year, form, Number(number)), item.practiceVersion, label);
          assert.equal(exercise.practiceVersion, item.practiceVersion, label);
          assert.equal(exercise.answer, item.answer, label);
          assert.equal(context.GFIELDPaperReviewStudy.accepts(item.answer, item.answer), true, label);
          for (const locale of locales) {
            assert.equal(exercise.version[locale].prompt, item.version[locale].prompt, label);
            assert.equal(exercise.version[locale].hint, item.version[locale].hint, label);
            assert.equal(exercise.version[locale].working, item.version[locale].working, label);
          }
          matched++;
        }
      }
    }
    assert.equal(matched, expected, program);
  }
});
