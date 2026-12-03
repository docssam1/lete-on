import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { levels, validateLevels } from "./levels.js";
import { messages, text } from "./i18n.js";

// Exercise the game's real input/feedback functions without loading WebGL.
// Rendering and speech are stubs; this does not replace a browser play review.
const source = readFileSync(new URL("./app.js", import.meta.url), "utf8");
const names = ["enterNumber", "clearInput", "checkAnswer", "giveHint", "selectTotal"];
const functions = names.map((name) => {
  const start = source.indexOf(`function ${name}(`);
  assert.notEqual(start, -1, `missing game function ${name}`);
  const end = source.indexOf("\nfunction ", start + 1);
  return source.slice(start, end === -1 ? source.length : end);
}).join("\n");

function game(problem) {
  const classes = new Set();
  const calls = { completed: 0, guides: [], toasts: [], cells: [] };
  const state = {
    lang: "ko", solved: false, inputTarget: "total", selectedKey: null,
    hintKey: null, totalAnswer: "", wrongAttempts: 0, hintsUsed: 0,
    cellAnswers: new Map(), wrongKeys: new Set()
  };
  const cells = problem.heights.flatMap((row, z) => row.flatMap((height, x) =>
    height ? [{ x, z, height, key: `${x},${z}` }] : []));
  cells.forEach(({ key, height }) => state.cellAnswers.set(key, height));
  const context = vm.createContext({
    state, elements: { totalDisplay: { classList: {
      add: (...values) => values.forEach((value) => classes.add(value)),
      remove: (...values) => values.forEach((value) => classes.delete(value))
    } } },
    occupiedCells: () => cells, currentProblem: () => problem,
    renderTopBoard() {}, renderAnswers() {}, renderNumberPad() {}, renderModel() {}, updatePrompt() {},
    completeProblem() { state.solved = true; calls.completed += 1; },
    text: (_, key) => key, showToast: (message) => calls.toasts.push(message),
    setGuide: (key) => calls.guides.push(key),
    selectCell: (x, z, options) => calls.cells.push({ x, z, options })
  });
  vm.runInContext(functions, context);
  return { state, calls, classes, cells, ...Object.fromEntries(names.map((name) => [name, context[name]])) };
}

validateLevels();
for (const locale of Object.keys(messages)) {
  assert(messages[locale].clearOne, `${locale}: one-digit erase label is required`);
  assert.notEqual(text(locale, "clearOne"), "clearOne");
}
const problems = levels.flatMap((level) => level.pool);
assert.equal(problems.length, 100);
for (const problem of problems) {
  // Independently count individual cubes rather than using the stored total.
  let total = 0;
  for (const row of problem.heights) for (const height of row) {
    assert(Number.isInteger(height) && height >= 0 && height <= 4, problem.id);
    for (let y = 0; y < height; y += 1) total += 1;
  }
  assert.equal(problem.answer.total, total, `${problem.id}: cube count`);
  const run = game(problem);
  const digits = String(total);
  for (let index = 0; index < digits.length; index += 1) {
    run.enterNumber(Number(digits[index]));
    assert.equal(run.state.wrongAttempts, 0, `${problem.id}: unfinished correct total is not wrong`);
    assert.equal(run.calls.completed, index === digits.length - 1 ? 1 : 0, problem.id);
  }
  run.enterNumber(0);
  assert.equal(run.calls.completed, 1, `${problem.id}: reward only once`);
}

const twoDigits = problems.find((problem) => problem.answer.total === 12);
assert(twoDigits, "need a two-digit regression case");
{
  const run = game(twoDigits);
  run.enterNumber(1);
  run.enterNumber(3);
  assert.equal(run.state.wrongAttempts, 1);
  assert(run.classes.has("wrong"));
  const countedColumns = [...run.state.cellAnswers];
  run.clearInput();
  assert.equal(run.state.totalAnswer, "1");
  assert(!run.classes.has("wrong"), "erase stale error when editing");
  assert.deepEqual([...run.state.cellAnswers], countedColumns, "erasing total preserves counted columns");
  run.enterNumber(2);
  assert.equal(run.calls.completed, 1, "wrong total can be corrected");
}
{
  const run = game(twoDigits);
  run.state.totalAnswer = "13";
  const countedColumns = [...run.state.cellAnswers];
  run.clearInput();
  run.clearInput();
  run.clearInput();
  assert.equal(run.state.totalAnswer, "", "repeated erase stops at an empty total");
  assert.deepEqual([...run.state.cellAnswers], countedColumns);
  run.state.inputTarget = "cell";
  run.state.selectedKey = run.cells[0].key;
  run.clearInput();
  assert.equal(run.state.cellAnswers.size, countedColumns.length - 1);
  assert(!run.state.cellAnswers.has(run.cells[0].key), "only the selected column is erased");
}
{
  const run = game(twoDigits);
  const cell = run.cells[0];
  run.state.cellAnswers.set(cell.key, cell.height === 1 ? 2 : 1);
  run.state.totalAnswer = "12";
  run.checkAnswer();
  assert.equal(run.calls.completed, 0, "a correct total cannot hide a wrong height");
  assert(run.state.wrongKeys.has(cell.key));
  run.giveHint();
  assert.equal(run.calls.cells[0].x, cell.x);
  assert.equal(run.calls.cells[0].z, cell.z);
}
{
  const run = game(twoDigits);
  run.state.cellAnswers.delete(run.cells[0].key);
  run.state.totalAnswer = "12";
  run.checkAnswer();
  assert.equal(run.calls.completed, 0, "unfinished column counting remains unfinished");
}
for (const totalAnswer of ["", "13"]) {
  const run = game(twoDigits);
  run.state.inputTarget = "cell";
  run.state.selectedKey = run.cells[0].key;
  run.state.hintKey = run.cells[0].key;
  run.state.totalAnswer = totalAnswer;
  run.giveHint();
  assert.equal(run.state.inputTarget, "total", "completed heights lead to total hint");
  assert.equal(run.state.hintKey, null, "no correct column is marked for rechecking");
  assert.equal(run.calls.cells.length, 0);
  assert.equal(run.state.totalAnswer, totalAnswer, "hint does not reveal or replace the answer");
  assert.equal(run.calls.guides.at(-1), "totalWrong");
  assert.equal(run.state.hintsUsed, 1);
}

console.log(`Count Heights self-test passed: ${problems.length} cube counts and correct input paths; retry, incomplete work, height checks and contextual hints.`);
