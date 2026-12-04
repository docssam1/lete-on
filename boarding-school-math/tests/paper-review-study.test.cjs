const {test} = require('node:test');
const assert = require('node:assert/strict');

const library = require('../competition/amc-original-paper-library');
const keys = require('../competition/amc-original-answer-key-reference');
const concepts = require('../competition/amc-original-item-concept-reference');
require('../competition/amc-study-paper-manifest');
require('../competition/aime-chinese-solutions');
global.GFIELDPaperReviewConceptPractice = require('../competition/paper-review-concept-practice');
const authoredAMC8 = require('../competition/amc8-review-practice');
const study = require('../competition/paper-review-study');
const layout = require('../shared/paper-edition-layout');

test('every recent paper and form has concept-matched practice without mixing forms', () => {
  let papers = 0, questions = 0, aimeSolutions = 0;
  for (const program of Object.keys(library.archives)) {
    for (const year of library.studyYearsFor(program)) {
      for (const form of library.formsFor(program, year)) {
        const paper = study.paperFor({ program, year, form });
        assert.ok(paper, [program, year, form].join(' '));
        papers++;
        for (const item of paper.items) {
          questions++;
          const question = item.number;
          const practice = paper.bank[question];
          const direct = authoredAMC8.forPaper(program,year,form)?.[question];
          assert.ok(practice||direct, [program, year, form, question].join(' '));
          if (!direct) {
            const tags = concepts.referenceFor(program, year, form, question).sourceConcepts;
            assert.ok(practice.tags.includes(item.concept) && tags.includes(item.concept));
          }
          for (const lang of ['ko','en','zh-Hans']) {
            const text = (direct||practice).version[lang];
            assert.ok(text.prompt && text.hint && text.working);
          }
          assert.equal(item.sourceUrl, library.problemRoute(program, year, form, question));
          if (program==='aime') {
            aimeSolutions++;
            assert.ok(keys.accepts(keys.answerFor(program,year,form,question),item.answer));
            for (const lang of ['en','ko','zh-Hans']) assert.ok(item.versions[lang].steps.length);
          } else assert.equal(item.versions,undefined);
        }
      }
    }
  }
  assert.deepEqual({papers,questions,aimeSolutions},{papers:60,questions:1340,aimeSolutions:240});
  assert.equal(study.paperFor({program:'aime',year:2018,form:'I'}),null);
  assert.equal(study.paperFor({program:'amc12',year:2026,form:'C'}),null);
});

test('grade fraction and decimal equivalents exactly, in all three input locales', () => {
  for (const response of ['3/10',' 6 / 20 ','.30','0.3','３／１０','3⁄10']) assert.ok(study.accepts(response,'3/10'),response);
  for (const response of ['1/0','3/100','3.00000001/10','0.30000000000000000001','3e-1','']) assert.equal(study.accepts(response,'3/10'),false,response);
  assert.ok(study.accepts('012',12));
});

test('each recent AIME form has a complete printable set in all three languages', () => {
  let count = 0;
  for (const year of library.studyYearsFor('aime')) {
    for (const form of library.formsFor('aime', year)) {
      const paper = { program: 'aime', year, form };
      const pack = study.solutionPackFor(paper);
      assert.deepEqual(layout.validateSolutions(pack, paper, keys).languages, ['en', 'ko', 'zh-Hans']);
      assert.equal(pack.items.length, 15);
      count += pack.items.length;
    }
  }
  assert.equal(count, 240);
  assert.equal(study.solutionPackFor({ program: 'aime', year: 2018, form: 'I' }), null);
});
