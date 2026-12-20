const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const papers = require(path.join(root, "competition/kmo-papers.js"));
const context = vm.createContext({ window: {} });
for (const file of ["competition/kmo-question-map.js", "competition/kmo-skill-lessons.js", "competition/kmo-practice.js", "competition/kmo-concepts.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
}
const questionMap = context.window.GFIELDKMOQuestionMap;
const concepts = context.window.GFIELDKMOConcepts;
const practice = context.window.GFIELDKMOPractice;

test("every publicly archived 2019–2026 KMO junior question has a localized concept lesson", () => {
  let total = 0;
  for (const exam of papers.exams.filter((item) => item.forms.length)) {
    for (const form of exam.forms) {
      const mapped = questionMap.questions[`${exam.year}:${exam.round}:${form.id}`];
      assert.ok(mapped, `${exam.year} round ${exam.round} ${form.id}`);
      assert.equal(mapped.length, exam.count, `${exam.year} round ${exam.round} item count`);
      mapped.forEach((item, index) => {
        assert.ok(["algebra", "number", "geometry", "counting"].includes(item.area), `${exam.year} Q${index + 1} area`);
        const lesson = concepts.lessons[item.skill];
        assert.ok(lesson, `${exam.year} Q${index + 1} lesson ${item.skill}`);
        assert.equal(lesson.area, item.area, `${exam.year} Q${index + 1} diagnostic domain`);
        assert.equal(lesson.title.length, 3, `${item.skill} title locales`);
        assert.equal(lesson.principle.length, 3, `${item.skill} principle locales`);
        assert.equal(lesson.tasks.length, 3, `${item.skill} problem locales`);
        assert.equal(lesson.reasons.length, 3, `${item.skill} solution locales`);
        if (!Array.isArray(lesson.ink)) {
          for (const locale of ["ko", "en", "zh-Hans"]) {
            assert.equal(lesson.ink[locale].length, 3, `${item.skill} ${locale} handwriting lines`);
          }
          assert.doesNotMatch(lesson.ink.en.join(" "), /[가-힣]/, `${item.skill} English board`);
          assert.doesNotMatch(lesson.ink["zh-Hans"].join(" "), /[가-힣]/, `${item.skill} Chinese board`);
        }
        const sample = concepts.examples[item.skill] || practice[item.skill]?.ko;
        assert.ok(sample && sample.length >= 3, `${item.skill} worked solution steps`);
        total += 1;
      });
    }
  }
  assert.equal(total, 237);
  assert.equal(papers.exams.find((item) => item.year === 2026 && item.round === 2).forms.length, 0);
});

test("2021 KMO written paper uses its published six questions, 42 points and 120 minutes", () => {
  const exam = papers.exams.find((item) => item.year === 2021 && item.round === 2);
  assert.equal(exam.count, 6);
  assert.equal(exam.max, 42);
  assert.deepEqual(exam.periods, [120]);
  assert.deepEqual(exam.weights, [7, 7, 7, 7, 7, 7]);
});
