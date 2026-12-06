"use strict";

const assert = require("node:assert/strict");
const api = require("./source-5-2-citrus-sales-mission6.js");
const sourceItemId = "5-2-u1-e3-mission-6-citrus-sales";
const original = { harvest: [4283, 3976, 4015], boxSize: 500, boxPrice: 150000 };
const originalTotal = original.harvest.reduce((a, b) => a + b, 0);
assert.equal(originalTotal, 12274);
assert.equal(Math.floor(originalTotal / original.boxSize), 24);
assert.equal(originalTotal % original.boxSize, 274);
assert.equal(Math.floor(originalTotal / original.boxSize) * original.boxPrice, 3600000);

const tested = [];
for (let variant = 0; variant < api.pools.length; variant++) for (const difficulty of [-1, 0, 1]) {
  const question = api.getQuestion(variant, difficulty);
  assert(question, `missing ${variant}/${difficulty}`);
  assert.equal(question.sourceItemId, sourceItemId);
  assert.equal(question.publisherKeyVerified, false);
  assert.equal(question.publisherAnswerVerified, false);
  assert.equal(question.handwrittenAnswerVerified, false);
  const questionText = question.prompt.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  const solutionText = question.solution.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  assert.match(questionText, /완성된 상자만 모두 판매/);
  assert.match(solutionText, /개가 남습니다/);
  assert(!questionText.includes(question.answer), "answer must not leak into the prompt");
  const { harvest, boxSize, boxPrice } = question.questionModel;
  const total = harvest.reduce((sum, count) => sum + count, 0);
  const fullBoxes = Math.floor(total / boxSize);
  const unpacked = total % boxSize;
  const revenue = fullBoxes * boxPrice;
  assert.equal(question.answerModel.total, total);
  assert.equal(question.answerModel.fullBoxes, fullBoxes);
  assert.equal(question.answerModel.unpacked, unpacked);
  assert.equal(question.answerModel.revenue, revenue);
  assert.equal(question.answer, `${revenue.toLocaleString("en-US")}원`);
  assert(solutionText.includes(`${total.toLocaleString("en-US")}÷${boxSize.toLocaleString("en-US")}=${fullBoxes.toLocaleString("en-US")}…${unpacked.toLocaleString("en-US")}`));
  assert(solutionText.includes(`${fullBoxes.toLocaleString("en-US")}×${boxPrice.toLocaleString("en-US")}=${revenue.toLocaleString("en-US")}원`));
  tested.push({ variant, difficulty, total, boxSize, fullBoxes, unpacked, revenue });
}

for (const pool of api.pools) {
  assert.notEqual(pool.boxSize, original.boxSize);
  assert.notEqual(pool.boxPrice, original.boxPrice);
  assert(pool.harvest.every((count, i) => count !== original.harvest[i]));
}
assert.equal(new Set(tested.map(item => `${item.total}:${item.boxSize}:${item.boxPrice}`)).size, 9);
for (const invalid of [-1, 3, 1.2]) assert.equal(api.getQuestion(invalid, 0), null);
for (const invalid of [-2, 2, 1.2]) assert.equal(api.getQuestion(0, invalid), null);

const sourceQuestion=api.getOriginal(0,0);
assert.equal(sourceQuestion.sourceItemId,"5-2-u1-e3-mission-6-citrus-sales-original");
assert.deepEqual(sourceQuestion.questionModel.harvest,[4283,3976,4015]);
assert.equal(sourceQuestion.answerModel.total,12274);
assert.equal(sourceQuestion.answerModel.fullBoxes,24);
assert.equal(sourceQuestion.answerModel.unpacked,274);
assert.equal(sourceQuestion.answerModel.revenue,3600000);
// 2026-12-02: 원문 유형에 변형 pool 1·2를 더해 3문항이 되었다(pool 0 원문 출력은 그대로).
assert.equal(sourceQuestion.verifiedVariantCount,3); // 1→3: 원문 유형의 고정 문항 수
assert.equal(api.getOriginal(3,0),null); // pool은 0·1·2까지만 있다
assert.deepEqual([1,2].map(v=>api.getOriginal(v,0).answer),["3,380,000원","3,220,000원"]); // 변형 pool 1·2의 답(작업 폴더 독립 Python 검산 값)
assert.ok([1,2].every(v=>api.getOriginal(v,0).verifiedPoolIndex===v&&api.getOriginal(v,0).verifiedVariantCount===3)); // 변형 pool 번호와 문항 수
assert.equal(api.getOriginal(0,-1).answer,sourceQuestion.answer);
console.log(JSON.stringify({ status: "passed", sourceItemId, independentSourceAnswer: "3,600,000원", sourceTotal: originalTotal, fullSourceBoxes: 24, unpackedSourceCount: 274, configurations: tested.length, originalValuesExcludedFromPools: true, publisherKeyVerified: false }));
