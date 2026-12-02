"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
global.window = {};
require("./source-inventory-4-1.js");
require("./source-inventory-4-2-quadrilateral.js");
require("./source-inventory-grade6.js");
require("./curriculum.js");
require("./generators.js");
for (const filename of [
  "source-5-2-range-e1.js", "source-5-2-range-missions.js", "source-5-2-rounding-e2.js",
  "source-5-2-rounding-missions.js", "source-5-2-rounding-application-e3.js", "source-5-2-packing-mission1.js",
  "source-5-2-perimeter-mission2.js", "source-5-2-cube-box-mission3.js", "source-5-2-supply-cost-mission4.js",
  "source-5-2-population-bar-length.js", "source-5-2-citrus-sales-mission6.js", "source-5-2-rounded-range-e4.js", "source-5-2-rounded-range-e42.js", "source-5-2-rounded-range-e43.js", "source-5-2-rounded-range-e44.js"
]) require(`./${filename}`);

const ids = ["5-2-u1-e4-exploration-rounded-range", "5-2-u1-e4-example-1"];
const readiness = JSON.parse(fs.readFileSync(path.join(__dirname, "source-inventory/5-2-u1-readiness-review.json"), "utf8"));
const records = Object.fromEntries(readiness.items.filter(item => ids.includes(item.sourceItemId)).map(item => [item.sourceItemId, item]));
const pageImage = process.env.HSE_PAGE8_IMAGE || "/Users/docssam/Documents/Codex/GFIELD-Hermes/state/mac-continuation-20261017/checks/grade52-e6-source-20261023/source/source-page-008.png";
const ocrFile = process.env.HSE_PAGE8_OCR || "/Users/docssam/Documents/Codex/GFIELD-Hermes/state/mac-continuation-20261017/checks/grade52-e6-source-20261023/source/source-page-008-apple-vision.txt";
assert(fs.existsSync(pageImage), "Original page-8 image should remain in the local review archive");
assert(fs.existsSync(ocrFile), "Apple Vision OCR transcription should remain in the local review archive");
const ocr = fs.readFileSync(ocrFile, "utf8");
for (const required of ["개념탐구 4", "4500", "4400", "예제 4-1", "7000"]) assert(ocr.includes(required), `OCR misses ${required}`);
assert.equal(records[ids[0]].sourcePdfPage, 8);
assert.equal(records[ids[0]].sourcePrintedPage, 10);
assert.equal(records[ids[1]].sourcePdfPage, 8);
assert.equal(records[ids[1]].sourcePrintedPage, 10);
const generator = window.HSE_SOURCE_52_ROUNDED_RANGE_E4;
assert(generator && generator.install(window));
const observations = [];
for (let sourceIndex = 0; sourceIndex < ids.length; sourceIndex++) {
  const id = ids[sourceIndex];
  const type = window.HSE_CURRICULUM.semesters.find(s => s.id === "5-2").units[0].subunits[10].types[sourceIndex];
  assert.equal(type.sourceItemId, id);
  assert.equal(type.reviewLocked, false);
  assert.equal(type.answerVisualRequired, false);
  assert.equal(type.publisherKeyVerified, false);
  assert.equal(window.HSE_GENERATORS.generatorKey(type), type.generatorKey);
  for (let variant = 0; variant < 3; variant++) for (const difficulty of [-1, 0, 1]) {
    const q = window.HSE_GENERATORS.generate(type, 1, difficulty, 1, variant);
    assert(q && q.sourceItemId === id);
    assert.equal(q.verifiedPoolIndex, variant);
    assert.equal(q.verifiedVariantCount, 3);
    assert.equal(q.answerVisualRequired, false);
    assert.equal(q.publisherKeyVerified, false);
    assert.equal(q.handwrittenAnswerVerified, false);
    assert(!/\b4,500\b|\b4,400\b|\b7,000\b/.test(q.prompt), "Source numbers must not be reused in synthetic prompts");
    if (sourceIndex === 0) {
      const { ceil, floor, round, intersectionStart, intersectionEnd, count } = q.answerModel;
      const ranges = [[ceil - 99, ceil], [floor, floor + 99], [round - 50, round + 49]];
      const expectedStart = Math.max(...ranges.map(r => r[0]));
      const expectedEnd = Math.min(...ranges.map(r => r[1]));
      assert.equal(intersectionStart, expectedStart);
      assert.equal(intersectionEnd, expectedEnd);
      assert.equal(count, expectedEnd - expectedStart + 1);
      assert.equal(count, 50);
      assert.equal(q.answer, "50개");
      assert.match(q.solution, /50개/);
    } else {
      const { target, minimum, maximum, hundredFloor, hundredRound, tenCeil, tenRound } = q.answerModel;
      assert.equal(minimum, target - 500);
      assert.equal(maximum, target + 499);
      assert.equal(hundredFloor, hundredRound);
      assert.equal(tenCeil, tenRound);
      assert.equal(Number(q.answer.replaceAll(",", "")), minimum);
      assert.match(q.solution, new RegExp(minimum.toLocaleString("en-US")));
    }
    observations.push({ sourceItemId: id, variant, difficulty, answer: q.answer });
  }
}
assert.equal(ids.filter(id => window.HSE_CURRICULUM.semesters.flatMap(s => s.units.flatMap(u => u.subunits.flatMap(g => g.types))).some(type => type.id === id)).length, ids.length);
const originalIds = ["5-2-u1-e4-exploration-rounded-range-original", "5-2-u1-e4-example-1-original"];
const types = window.HSE_CURRICULUM.semesters.flatMap(s=>s.units.flatMap(u=>u.subunits.flatMap(g=>g.types)));
const ceil = (n, unit) => Math.ceil(n/unit)*unit;
const floor = (n, unit) => Math.floor(n/unit)*unit;
const round = (n, unit) => Math.floor(n/unit+0.5)*unit;
const candidates = Array.from({length:1001},(_,i)=>4000+i).filter(n=>ceil(n,100)===4500 && floor(n,100)===4400 && round(n,100)===4500);
assert.equal(candidates.length,50);
assert.deepEqual([candidates[0],candidates.at(-1)],[4450,4499]);
const minima = Array.from({length:2001},(_,i)=>6000+i).filter(n=>round(n,1000)===7000 && floor(n,100)===round(n,100) && ceil(n,10)===round(n,10));
assert.equal(minima[0],6500);
for (const [index,id] of originalIds.entries()) {
  const type=types.find(t=>t.id===id);
  assert(type && type.sourceVerified && !type.reviewLocked);
  assert.equal(type.publisherKeyVerified,false);
  for (const difficulty of [-1,0,1]) {
    const q=window.HSE_GENERATORS.generate(type,1,difficulty,1,0);
    assert.equal(q.answer,index===0?"50개":"6,500");
    assert.equal(q.verifiedVariantCount,3); // 2026-12-02: 원문 유형에 변형 pool 1·2를 더해 3문항(pool 0 원문은 그대로)
    assert.equal(q.difficultyOffset,0);
  }
  // 2026-12-02: pool 1·2 변형의 답(작업 폴더 독립 Python 검산 값), pool 3은 없다.
  assert.deepEqual([1,2].map(v=>generator.getQuestion(id,v,0).answer),index===0?["50개","50개"]:["3,500","24,500"]);
  assert.equal(generator.getQuestion(id,3,0),null);
}
console.log(JSON.stringify({ status: "passed", sourceItemIds: ids, sourcePdfPage: 8, sourcePrintedPage: 10, sourceNumbersReused: false, sourceIllustrationRequired: false, checkedConfigurations: observations.length, answers: observations }, null, 2));
