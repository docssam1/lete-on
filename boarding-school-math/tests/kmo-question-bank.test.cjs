const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const root = `${__dirname}/..`;
const context = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(`${root}/competition/kmo-question-bank.js`, "utf8"), context);
const bank = context.window.GFIELDKMOBank;

test("all 36 KMO skills produce deterministic, localized practice with a checkable answer", () => {
  assert.equal(bank.skillIds.length, 36);
  for (const skillId of bank.skillIds) for (const locale of ["ko", "en", "zh-Hans"]) {
    const first = bank.generate(skillId, 4, locale);
    assert.deepEqual(first, bank.generate(skillId, 4, locale));
    assert.ok(first.stem.length > 12 && first.steps.length === 3 && Number.isFinite(Number(String(first.answer).includes("/") ? String(first.answer).split("/")[0] / String(first.answer).split("/")[1] : first.answer)));
    assert.equal(first.skillId, skillId);
  }
});

test("seed creates alternate exercises without handwriting dependencies", () => {
  for (const skillId of bank.skillIds) {
    const variants = [0, 1, 2, 3, 4, 5].map((seed) => bank.generate(skillId, seed, "en").stem);
    assert.ok(new Set(variants).size > 1, `${skillId} should generate more than one form`);
    assert.notEqual(bank.generate(skillId, 1, "en").stem, bank.generate(skillId, 0, "en").stem);
  }
});

test("seed sequences remain valid across a large sample of all skills", () => {
  for (const skillId of bank.skillIds) for (let seed = 0; seed < 120; seed += 1) {
    const item = bank.generate(skillId, seed, "ko");
    assert.ok(Number.isFinite(Number(String(item.answer).includes("/") ? String(item.answer).split("/")[0] / String(item.answer).split("/")[1] : item.answer)), `${skillId} seed ${seed}`);
    assert.ok(!/undefined|NaN/.test(item.stem + item.steps.join(" ")), `${skillId} seed ${seed} text`);
  }
});

test("representative generated answers match their worked steps", () => {
  assert.equal(bank.generate("algebra", 0, "ko").answer, 36);
  assert.equal(bank.generate("algebra.floor-ceiling", 0, "ko").answer, 17);
  assert.equal(bank.generate("geometry.trapezoid-midsegments", 0, "ko").answer % 1, 0);
  assert.equal(bank.generate("tangent", 0, "ko").answer, 4);
  assert.ok(bank.generate("geometry.coordinate", 0, "ko").answer < 0);
  assert.ok(bank.generate("counting.pigeonhole", 0, "ko").answer >= 1);
  const reciprocal = bank.generate("algebra.reciprocal-sum-lower-bound", 1, "ko");
  assert.ok(Math.abs(Number(reciprocal.answer.split("/")[0]) / Number(reciprocal.answer.split("/")[1]) - 0.25) < 1e-10 && reciprocal.steps.join(" ").includes("1/4"));
  const altitude = bank.generate("geometry.orthocenter-altitude", 2, "ko");
  assert.ok(altitude.steps.join(" ").includes("16/3"));
  assert.ok(bank.generate("number.digits", 0, "ko").answer > 0);
  assert.equal(bank.generate("counting.invariant", 0, "ko").answer, 0);
  assert.equal(bank.generate("counting.invariant", 1, "ko").answer, 1);
  assert.equal(bank.generate("counting.colorings", 0, "ko").answer, 0);
  assert.equal(bank.generate("counting.colorings", 3, "ko").answer, 2);
  assert.throws(() => bank.generate("unknown-skill", 0, "ko"), /Unknown KMO skill/);
  assert.throws(() => bank.generate("algebra", 0, "zh"), /Unsupported KMO locale/);
});
