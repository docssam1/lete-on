"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const dir = __dirname;
const advisorDir = path.resolve(dir, "../advisor");
const sourcePath = path.join(dir, "source-4-1-simhwa-originals-u6f.js");
const cssPath = path.join(dir, "source-4-1-simhwa-originals-u6f.css");
const generatorPath = path.join(dir, "source-4-1-simhwa-u6f-generator.js");
const boardPath = path.join(advisorDir, "boards-o-sim-u6f.js");
const bankIndexPath = path.join(dir, "index.html");
const advisorIndexPath = path.join(advisorDir, "index.html");
const advisorServerPath = path.join(advisorDir, "server.mjs");
const version = "20261209-u6f1";
const suffixes = ["t6", ...Array.from({ length: 10 }, (_, index) => `t6-${index + 2}`)];
const ids = suffixes.map(suffix => `4-1-u6-${suffix}`);
const expected = new Map([
  ["4-1-u6-t6", "9.330"],
  ["4-1-u6-t6-2", "59개"],
  ["4-1-u6-t6-3", "7, 9"],
  ["4-1-u6-t6-4", "167번"],
  ["4-1-u6-t6-5", "4000번"],
  ["4-1-u6-t6-6", "80장"],
  ["4-1-u6-t6-7", "60개"],
  ["4-1-u6-t6-8", "5"],
  ["4-1-u6-t6-9", "14개"],
  ["4-1-u6-t6-10", "0, 189번"],
  ["4-1-u6-t6-11", "176번"]
]);
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(sourcePath, "utf8"), context, { filename: sourcePath });
const originals = context.window.HSE_SIMHWA41_ORIGINALS;
const compact = value => String(value).replace(/[\s,]/gu, "");
assert.deepEqual(Object.keys(originals).sort(), [...ids].sort(), "u6f 파일은 대상 11 ID만 정의해야 합니다.");
assert.deepEqual([...expected.keys()].sort(), [...ids].sort(), "감사 답 목록은 대상 ID와 일치해야 합니다.");

for (const id of ids) {
  const item = originals[id];
  assert.ok(item && typeof item.prompt === "string" && item.prompt.length, `${id}: prompt 누락`);
  assert.ok(item.prompt.startsWith('<div class="simhwa-u6f-original"><style>'), `${id}: 원문 wrapper/Advisor 배치 CSS 누락`);
  assert.ok(item.answer && item.solution, `${id}: answer/solution 누락`);
  assert.equal(compact(item.answer), compact(expected.get(id)), `${id}: 답이 독립 계산과 다릅니다.`);
  assert.ok(item.solution.length > 20, `${id}: 풀이가 비어 있습니다.`);
  assert.ok(!/(?:\bblue\b|#(?:00f|0000ff|2f6fb0)|#1f4fbf)/iu.test(item.prompt), `${id}: 문제 그림에 파란색이 들어갔습니다.`);
}

function permute(values) {
  const result = [];
  const walk = (prefix, remaining) => {
    if (!remaining.length) { result.push(prefix); return; }
    for (let index = 0; index < remaining.length; index += 1) {
      walk([...prefix, remaining[index]], [...remaining.slice(0, index), ...remaining.slice(index + 1)]);
    }
  };
  walk([], values);
  return result;
}

// 개념탐구 6: decimal point card is fixed between the first digit and the last three.
const conceptValues = [...new Set(permute([0, 1, 3, 4]).map(d => 1000 * d[0] + 100 * d[1] + 10 * d[2] + d[3]))]
  .filter(value => Math.floor(value / 1000) < 3);
assert.equal(conceptValues.length, 12, "개념탐구 6의 조건을 만족하는 소수 세 자리 수 개수");
assert.equal(conceptValues.reduce((sum, value) => sum + value, 0), 9330, "개념탐구 6 합은 천분의 자리 단위로 9.330");
assert.ok(originals["4-1-u6-t6"].prompt.includes("수 카드 0, 1, 3, 4와 소수점 카드"), "개념탐구 카드 순서·소수점 카드");

// 예제 6-1: multiset permutations, keeping only distinct three-digit natural numbers.
const ex61 = new Set();
for (const p of permute([0, 1, 1, 2, 3, 4])) {
  if (p[0] !== 0) ex61.add(p.slice(0, 3).join(""));
}
assert.equal(ex61.size, 59, "예제 6-1의 서로 다른 세 자리 자연수");
assert.equal((originals["4-1-u6-t6-2"].prompt.match(/data-u6f-card-box=/gu) || []).length, 6, "예제 6-1 여섯 카드");
assert.deepEqual((originals["4-1-u6-t6-2"].prompt.match(/data-u6f-card-value="[^"]+"/gu) || []).map(value => value.match(/"([^"]+)"/u)[1]), ["0", "1", "1", "2", "3", "4"], "예제 6-1 카드 중복과 순서");
assert.ok(originals["4-1-u6-t6-2"].prompt.includes("u6f-inline-cards"), "예제 6-1 카드는 원문처럼 문장 안에 배치");
assert.equal((originals["4-1-u6-t6-2"].prompt.match(/data-board-target/gu) || []).length, 6, "예제 6-1 inline 카드마다 판서 대상");

// 예제 6-2: enumerate every ★ digit and compare the two smallest distinct thousandths values.
const stars = [];
const starPairs = new Map();
for (let star = 0; star <= 9; star += 1) {
  const values = [...new Set(permute([3, 6, 8, star]).map(p => 1000 * p[0] + 100 * p[1] + 10 * p[2] + p[3]))].sort((a, b) => a - b);
  if (values[1] - values[0] === 9) {
    stars.push(star);
    starPairs.set(star, [values[0], values[1]]);
  }
}
assert.deepEqual(stars, [7, 9], "예제 6-2의 ★ 후보");
assert.deepEqual(starPairs.get(7), [3678, 3687], "★=7일 때 가장 작은 두 수");
assert.deepEqual(starPairs.get(9), [3689, 3698], "★=9일 때 가장 작은 두 수");
assert.ok(originals["4-1-u6-t6-3"].prompt.includes("0.009") && originals["4-1-u6-t6-3"].prompt.includes("★"), "예제 6-2 조건 기호");

function textDigitCounts(start, end) {
  const counts = new Map(Array.from("0123456789", digit => [digit, 0]));
  for (let value = start; value <= end; value += 1) {
    for (const digit of String(value)) counts.set(digit, counts.get(digit) + 1);
  }
  return counts;
}

// 예제 6-3: direct digit frequencies over the inclusive three-digit interval.
const frequencies = textDigitCounts(465, 776);
assert.equal(frequencies.get("6"), 167, "예제 6-3 숫자 6 횟수");
assert.equal(Math.max(...frequencies.values()), 167, "예제 6-3 최대 빈도");
assert.deepEqual([...frequencies].filter(([, count]) => count === 167).map(([digit]) => digit), ["6"], "예제 6-3 최다 숫자");

// 예제 6-4: count 7 directly in the written natural numbers.
let sevens = 0;
for (let value = 1; value <= 9999; value += 1) sevens += [...String(value)].filter(digit => digit === "7").length;
assert.equal(sevens, 4000, "예제 6-4 1~9999에서 숫자 7의 횟수");

// Mission 1: count each 5 by its place in the actual multiple-of-five sequence.
const multiples = Array.from({ length: 111 }, (_, index) => 5 * (index + 1));
const m1Places = [0, 0, 0]; // 일의 자리, 십의 자리, 백의 자리
for (const value of multiples) {
  const digits = String(value).padStart(3, " ");
  [...digits].forEach((digit, index) => { if (digit === "5") m1Places[2 - index] += 1; });
}
assert.deepEqual(m1Places, [56, 12, 12], "Mission 1 일·십·백의 자리에서 5의 횟수");
assert.equal(m1Places.reduce((sum, count) => sum + count, 0), 80, "Mission 1 전체 5의 횟수");
assert.equal((originals["4-1-u6-t6-6"].prompt.match(/data-u6f-seq-digit=/gu) || []).length, 13, "Mission 1 boxed sequence의 숫자 칸 수");

// Mission 2: each card used once; leading zero is not a five-digit natural number.
const evenNumbers = new Set();
for (const p of permute([0, 3, 4, 5, 8])) {
  if (p[0] !== 0 && p[4] % 2 === 0) evenNumbers.add(p.join(""));
}
assert.equal(evenNumbers.size, 60, "Mission 2 다섯 카드를 써 만든 짝수 개수");
assert.equal([...evenNumbers].filter(value => value.endsWith("0")).length, 24, "Mission 2 끝자리 0");
assert.equal([...evenNumbers].filter(value => value.endsWith("4")).length, 18, "Mission 2 끝자리 4");
assert.equal([...evenNumbers].filter(value => value.endsWith("8")).length, 18, "Mission 2 끝자리 8");

// Mission 3: the five number-card values are distinct, as stated in the source.
const m3Answers = [];
for (let missing = 0; missing <= 9; missing += 1) {
  const cards = [3, 6, 4, missing, 7];
  if (new Set(cards).size !== 5) continue;
  const ordered = [...cards].sort((a, b) => a - b);
  const smallest = Number(ordered.join(""));
  const largest = Number([...ordered].reverse().join(""));
  if (largest - smallest === 41976) m3Answers.push({ missing, largest, smallest });
}
assert.deepEqual(m3Answers, [{ missing: 5, largest: 76543, smallest: 34567 }], "Mission 3 서로 다른 카드 값과 양 끝 수");

// Mission 4: cards may be used at most once; count all natural numbers strictly between 40 and 400.
const m4Numbers = new Set();
for (let length = 1; length <= 4; length += 1) {
  for (const p of permute([0, 1, 3, 4])) {
    const selected = p.slice(0, length);
    if (length > 1 && selected[0] === 0) continue;
    const number = Number(selected.join(""));
    if (number > 40 && number < 400) m4Numbers.add(number);
  }
}
assert.equal(m4Numbers.size, 14, "Mission 4의 자연수 개수");
assert.ok(!m4Numbers.has(40) && !m4Numbers.has(400), "Mission 4의 경계는 엄격한 부등호");

// Mission 5: count all written digits from 1 through 999.
const m5Frequencies = textDigitCounts(1, 999);
assert.equal(m5Frequencies.get("0"), 189, "Mission 5 숫자 0 횟수");
assert.deepEqual([...m5Frequencies].filter(([, count]) => count === 189).map(([digit]) => digit), ["0"], "Mission 5 최솟값 숫자");
for (const digit of "123456789") assert.equal(m5Frequencies.get(digit), 300, `Mission 5 숫자 ${digit}의 횟수`);

// Mission 6: count digits over the inclusive interval; 6 and 7 tie for the maximum.
const m6Frequencies = textDigitCounts(521, 879);
assert.equal(m6Frequencies.get("6"), 176, "Mission 6 숫자 6 횟수");
assert.equal(m6Frequencies.get("7"), 176, "Mission 6 숫자 7 횟수");
assert.deepEqual([...m6Frequencies].filter(([, count]) => count === 176).map(([digit]) => digit), ["6", "7"], "Mission 6 최다 숫자 동률");

const fragments = new Map([
  ["4-1-u6-t6", "3보다 작은 모든 수들의 합을 구하여라."],
  ["4-1-u6-t6-2", "여섯 장의 수 카드"],
  ["4-1-u6-t6-3", "0.009이었다. 0부터 9까지 수 중 ★"],
  ["4-1-u6-t6-4", "465부터 776까지"],
  ["4-1-u6-t6-5", "9998, 9999"],
  ["4-1-u6-t6-6", "5, 10, 15, 20"],
  ["4-1-u6-t6-7", "0, 3, 4, 5, 8"],
  ["4-1-u6-t6-8", "41976이었다."],
  ["4-1-u6-t6-9", "40보다 크고 400보다 작은"],
  ["4-1-u6-t6-10", "998, 999"],
  ["4-1-u6-t6-11", "521부터 879까지"]
]);
for (const [id, fragment] of fragments) assert.ok(originals[id].prompt.includes(fragment), `${id}: 원문 문장·숫자 조각`);
assert.ok(originals["4-1-u6-t6-9"].prompt.includes("수 카드를 ") && originals["4-1-u6-t6-9"].prompt.includes("u6f-inline-cards"), "Mission 4 카드는 원문처럼 문장 안에 배치");
assert.equal((originals["4-1-u6-t6-9"].prompt.match(/data-board-target/gu) || []).length, 4, "Mission 4 inline 카드마다 판서 대상");

const css = fs.readFileSync(cssPath, "utf8");
assert.ok(css.includes("@media print") && css.includes('"Noto Serif KR"'), "인쇄 글꼴은 명조");
assert.ok(css.includes(".u6f-card-inner") && css.includes("stroke-dasharray"), "수 카드의 안쪽 점선 테두리");
assert.ok(css.includes("height: 1.28em !important") && css.includes("max-width: none !important"), "인쇄에서만 inline SVG 카드 크기 고정");
assert.ok(!/border[^;]*blue|background\s*:\s*(?:blue|#(?:00f|0000ff))/iu.test(css), "파란 문제 테두리/상자 금지");
const bankIndex = fs.readFileSync(bankIndexPath, "utf8");
const advisorIndex = fs.readFileSync(advisorIndexPath, "utf8");
const advisorServer = fs.readFileSync(advisorServerPath, "utf8");
assert.ok(bankIndex.includes(`./source-4-1-simhwa-originals-u6f.css?v=${version}`), "문제은행 CSS 등록 및 버전");
const prevDataIndex = bankIndex.indexOf("./source-4-1-simhwa-originals-u6e.js");
const dataIndex = bankIndex.indexOf(`./source-4-1-simhwa-originals-u6f.js?v=${version}`);
const generatorIndex = bankIndex.indexOf(`./source-4-1-simhwa-u6f-generator.js?v=${version}`);
const appIndex = bankIndex.indexOf("./app.js?v=");
assert.ok(prevDataIndex >= 0 && dataIndex > prevDataIndex && generatorIndex > dataIndex && appIndex > generatorIndex, "u6f 데이터·생성기 조정은 u6e 뒤, app.js 앞");
const prevBoardIndex = advisorIndex.indexOf("./boards-o-sim-u6e.js");
const boardIndex = advisorIndex.indexOf(`./boards-o-sim-u6f.js?v=${version}`);
const coreBoardIndex = advisorIndex.indexOf("./board.js?v=");
assert.ok(prevBoardIndex >= 0 && boardIndex > prevBoardIndex && coreBoardIndex > boardIndex, "u6f 판서는 u6e 뒤, board.js 앞");
assert.ok(advisorServer.includes('"/boards-o-sim-u6f.js"'), "어드바이저 서버의 정적 허용 목록 등록");

const generatedApi = { generate(type) { return type.sample; } };
const generatorContext = { window: { HSE_GENERATORS: generatedApi } };
vm.runInNewContext(fs.readFileSync(generatorPath, "utf8"), generatorContext, { filename: generatorPath });
const example666 = { prompt: "5의 배수를 5, 10, 15, …, 666까지 작은 수부터 수 카드로 놓았습니다.", answer: "101", solution: "5부터 666까지 5씩 커지는 수를 모두 씁니다." };
const fixed666 = generatedApi.generate({ id: "4-1-u6-t6-6", sample: example666 });
assert.match(fixed666.prompt, /…[, ]+665까지/u, "5 배수 수열의 표시 끝값은 실제 항이어야 합니다.");
assert.match(fixed666.solution, /5부터 665까지/u, "생성 풀이의 끝값도 마지막 실제 배수로 맞춥니다.");
assert.equal(fixed666.answer, "101", "표시 끝값 수정은 계산 결과를 바꾸지 않습니다.");
const example777 = { prompt: "5의 배수를 5, 10, 15, …, 777까지 작은 수부터 수 카드로 놓았습니다.", answer: "91", solution: "5부터 777까지 5씩 커지는 수를 모두 씁니다." };
const fixed777 = generatedApi.generate({ id: "4-1-u6-t6-6", sample: example777 });
assert.match(fixed777.prompt, /…[, ]+775까지/u, "두 번째 비배수 끝값도 실제 항으로 정규화");
assert.match(fixed777.solution, /5부터 775까지/u, "두 번째 생성 풀이의 끝값");
assert.equal(fixed777.answer, "91", "두 번째 값도 계산 결과 유지");
const otherType = { id: "4-1-u6-t6-5", sample: example666 };
assert.equal(generatedApi.generate(otherType), example666, "생성기 정리는 이 ID에만 적용");

const boardContext = { window: { AdvisorBoardKit: { st: (...args) => ({ args }), B: "blue", G: "green" } } };
vm.runInNewContext(fs.readFileSync(boardPath, "utf8"), boardContext, { filename: boardPath });
const boardSpecs = boardContext.window.AdvisorOriginalSpecs;
assert.deepEqual(Object.keys(boardSpecs).sort(), [...ids].sort(), "대상 ID마다 원문 판서 또는 fallback 차단 등록");
const expectedBoardIds = new Set(["4-1-u6-t6", "4-1-u6-t6-2", "4-1-u6-t6-3", "4-1-u6-t6-6", "4-1-u6-t6-7", "4-1-u6-t6-8", "4-1-u6-t6-9"]);
assert.deepEqual([...Object.keys(boardSpecs).filter(id => expectedBoardIds.has(id))].sort(), [...expectedBoardIds].sort(), "그림·카드가 있는 7개 유형만 판서");
for (const id of ids) assert.equal(typeof boardSpecs[id], "function", `${id}: board spec 또는 null spec 누락`);
const inlinePrompt = values => {
  const group = { querySelectorAll: () => values.map(value => ({ getAttribute: name => name === "data-u6f-card-value" ? value : null })) };
  return { querySelector: selector => selector.includes("example61-cards") && values.length === 6 ? group : selector.includes("mission4-range-cards") && values.length === 4 ? group : null };
};
const ex61Board = boardSpecs["4-1-u6-t6-2"]({ prompt: inlinePrompt(["0", "1", "1", "2", "3", "4"]), question: { answer: "59개" } });
assert.ok(ex61Board && ex61Board.steps[0].args[2][0].on === 0 && ex61Board.steps[1].args[2].length === 2, "예제 6-1의 0 제외·두 장의 1 카드 판서 표시");
const mission4Board = boardSpecs["4-1-u6-t6-9"]({ prompt: inlinePrompt(["0", "1", "3", "4"]), question: { answer: "14개" } });
assert.ok(mission4Board && mission4Board.steps[0].args[2][0].on === 3 && mission4Board.steps[1].args[2].length === 2, "Mission 4의 두 자리/세 자리 카드 표시");

console.log(`심화 4-1 6단원 u6f 감사 통과: ${ids.length}/${ids.length} ID, 독립 계산·카드·문장·CSS·등록·판서 확인.`);
