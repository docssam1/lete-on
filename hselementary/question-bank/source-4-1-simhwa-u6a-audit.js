"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ids = ["4-1-u6-t1", ...Array.from({ length: 10 }, (_, index) => `4-1-u6-t1-${index + 2}`)];
const sourcePath = path.join(__dirname, "source-4-1-simhwa-originals-u6a.js");
const printCssPath = path.join(__dirname, "source-4-1-simhwa-originals-u6a.css");
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(sourcePath, "utf8"), context, { filename: sourcePath });
const originals = context.window.HSE_SIMHWA41_ORIGINALS;
const printCss = fs.readFileSync(printCssPath, "utf8");
const compact = value => String(value).replace(/\s/gu, "");

function pairAt(position) {
  let seen = 0;
  for (let sum = 2; ; sum += 1) {
    for (let first = 1; first < sum; first += 1) {
      seen += 1;
      if (seen === position) return [first, sum - first];
    }
  }
}

function pairPosition([first, second]) {
  let seen = 0;
  for (let sum = 2; sum <= first + second; sum += 1) {
    for (let left = 1; left < sum; left += 1) {
      seen += 1;
      if (sum === first + second && left === first) return seen;
    }
  }
}

const positionsOf180 = [];
for (let position = 1; position <= 200; position += 1) {
  const value = position % 2
    ? 12 + 7 * ((position - 1) / 2)
    : 28 + 8 * (position / 2 - 1);
  if (value === 180) positionsOf180.push(position);
}

let counted = 0;
let mission3Group = 0;
let mission3Offset = 0;
for (let group = 1; counted < 311; group += 1) {
  const size = 2 ** (group - 1);
  if (counted + size >= 311) {
    mission3Group = group;
    mission3Offset = 311 - counted;
  }
  counted += size;
}

let fractionCount = 0;
let mission6Numerator = 0;
let mission6Denominator = 0;
for (let sum = 2; !mission6Numerator; sum += 1) {
  for (let numerator = sum - 1; numerator >= 1; numerator -= 1) {
    fractionCount += 1;
    if (fractionCount === 101) {
      mission6Numerator = numerator;
      mission6Denominator = sum - numerator;
      break;
    }
  }
}

let firstEqualFraction = 0;
for (let term = 1; term <= 100; term += 1) {
  if (3 + 4 * (term - 1) === 50 + 3 * (term - 1)) {
    firstEqualFraction = term;
    break;
  }
}

let row5Value = 3;
for (let increment = 2; increment <= 10; increment += 2) row5Value += increment;
const mission1Answers = [15 + 4, 27 * 3, 5 + 8, [1, 3, 6, 9][7 % 4], row5Value];
const mission4Step = (16 - 7) / (5 - 2);
const mission4First = 7 - mission4Step;
const mission4Answer = mission4First + mission4Step * 24;

const expected = new Map([
  ["4-1-u6-t1", `${2 + 3 * 34}/${5 + 4 * 34}`],
  ["4-1-u6-t1-2", `${positionsOf180[0]}번째와 ${positionsOf180[1]}번째`],
  ["4-1-u6-t1-3", `100번째: (${pairAt(100).join(", ")}), (8, 3)은 ${pairPosition([8, 3])}번째`],
  ["4-1-u6-t1-4", `${20 * 21 / 2 + 17}번째`],
  ["4-1-u6-t1-5", `${firstEqualFraction}번째`],
  ["4-1-u6-t1-6", `(1) ${mission1Answers[0]}, (2) ${mission1Answers[1]}, (3) ${mission1Answers[2]}, (4) ${mission1Answers[3]}, (5) ${mission1Answers[4]}`],
  ["4-1-u6-t1-7", String(3 + 5 * 49)],
  ["4-1-u6-t1-8", `${mission3Group}번째 괄호 안에 ${mission3Offset}번째 수`],
  ["4-1-u6-t1-9", String(mission4Answer)],
  ["4-1-u6-t1-10", `${1 + 4 * 99}/${1000 - 3 * 99}`],
  ["4-1-u6-t1-11", `${mission6Numerator}/${mission6Denominator}`]
]);

assert.deepEqual(Object.keys(originals).sort(), [...ids].sort(), "데이터 파일에는 이번 배치 11개 ID만 있어야 합니다.");
assert.deepEqual(positionsOf180, [40, 49], "180이 두 위치에 모두 나오는지 확인합니다.");
assert.deepEqual(pairAt(100), [9, 6], "100번째 순서쌍을 원문 순서로 셉니다.");
assert.equal(pairPosition([8, 3]), 53, "(8, 3)의 위치를 순서쌍 나열 방식으로 셉니다.");
assert.deepEqual([mission3Group, mission3Offset], [9, 56], "311이 들어 있는 두 배 묶음과 위치를 셉니다.");
assert.equal(firstEqualFraction, 48, "처음 1과 같은 분수의 순서를 계산합니다.");
assert.deepEqual([mission6Numerator, mission6Denominator], [5, 10], "101번째 분수를 줄이지 않은 채 셉니다.");

for (const id of ids) {
  const item = originals[id];
  assert.ok(item && typeof item.prompt === "string" && item.prompt.length, `${id}: prompt 누락`);
  assert.ok(item.prompt.startsWith('<div class="simhwa-u6a-original">'), `${id}: 인쇄 글꼴 wrapper 누락`);
  assert.ok(item.answer && item.solution, `${id}: answer/solution 누락`);
  assert.equal(compact(item.answer), compact(expected.get(id)), `${id}: 저장 답과 독립 계산이 다릅니다.`);
  assert.ok(!/blue|#(?:00f|0000ff|2f6fb0)/iu.test(item.prompt), `${id}: 문제 그림은 흑백이어야 합니다.`);
}
assert.ok(printCss.includes("@media print") && printCss.includes('"Noto Serif KR"'), "인쇄용 명조 CSS가 있어야 합니다.");

assert.equal((originals["4-1-u6-t1-6"].prompt.match(/data-u6a-row=/gu) || []).length, 5, "Mission 1의 다섯 수열을 보존합니다.");
assert.equal((originals["4-1-u6-t1-6"].prompt.match(/data-u6a-slot=/gu) || []).length, 5, "Mission 1의 빈칸 다섯 개를 보존합니다.");
assert.equal((originals["4-1-u6-t1-9"].prompt.match(/data-u6a-slot=/gu) || []).length, 3, "Mission 4의 빈칸 세 개를 보존합니다.");
assert.ok(originals["4-1-u6-t1-9"].prompt.includes("data-u6a-mark-circle"), "Mission 4의 동그라미 ㉠을 보존합니다.");
assert.equal(originals["4-1-u6-t1-11"].prompt.split('class="math-fraction"').length - 1, 12, "Mission 6의 분수 열 12개를 보존합니다.");
assert.ok(originals["4-1-u6-t1-11"].prompt.includes("border:1px solid #333"), "Mission 6의 얇은 테두리를 보존합니다.");
for (const [id, marker] of [["4-1-u6-t1-6", 1], ["4-1-u6-t1-7", 2], ["4-1-u6-t1-8", 3], ["4-1-u6-t1-9", 4], ["4-1-u6-t1-10", 5], ["4-1-u6-t1-11", 6]]) {
  assert.ok(originals[id].prompt.includes(`data-u6a-badge="${marker}"`), `${id}: 원문 동그라미 번호 ${marker} 누락`);
}
assert.ok(originals["4-1-u6-t1-8"].prompt.includes("(4, 5, 6, 7), (8, 9, 10, 11, 12, 13, 14, 15)"), "Mission 3의 괄호 묶음 크기와 숫자 순서를 확인합니다.");

console.log(`심화 4-1 6단원 u6a: ${ids.length}/${ids.length} IDs, 독립 계산 11/11 통과; 180=${positionsOf180.join(",")}; (8,3)=53; 311=${mission3Group}번째/안 ${mission3Offset}번째; 101번째 분수=${mission6Numerator}/${mission6Denominator}.`);
