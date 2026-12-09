"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const dir = __dirname;
const sourcePath = path.join(dir, "source-4-1-simhwa-originals-u6c.js");
const cssPath = path.join(dir, "source-4-1-simhwa-originals-u6c.css");
const bankIndexPath = path.join(dir, "index.html");
const advisorDir = path.resolve(dir, "../advisor");
const boardPath = path.join(advisorDir, "boards-o-sim-u6c.js");
const advisorIndexPath = path.join(advisorDir, "index.html");
const advisorServerPath = path.join(advisorDir, "server.mjs");
const ids = ["t3", ...Array.from({ length: 10 }, (_, index) => `t3-${index + 2}`)].map(suffix => `4-1-u6-${suffix}`);
const boardIds = new Set(["4-1-u6-t3-5", "4-1-u6-t3-8", "4-1-u6-t3-11"]);
const expected = new Map([
  ["4-1-u6-t3", "3728"],
  ["4-1-u6-t3-2", "45"],
  ["4-1-u6-t3-3", "(1) 10002, (2) 22번째"],
  ["4-1-u6-t3-4", "1가지"],
  ["4-1-u6-t3-5", "189"],
  ["4-1-u6-t3-6", "2376"],
  ["4-1-u6-t3-7", "3가지"],
  ["4-1-u6-t3-8", "76"],
  ["4-1-u6-t3-9", "27일"],
  ["4-1-u6-t3-10", "1000"],
  ["4-1-u6-t3-11", "5"]
]);
const compact = value => String(value).replace(/[\s,]/gu, "");
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(sourcePath, "utf8"), context, { filename: sourcePath });
const originals = context.window.HSE_SIMHWA41_ORIGINALS;

function consecutiveRepresentations(total) {
  const out = [];
  for (let length = 2; length <= total; length += 1) {
    const firstNumerator = total - (length * (length - 1)) / 2;
    if (firstNumerator > 0 && firstNumerator % length === 0) {
      const first = firstNumerator / length;
      out.push(Array.from({ length }, (_, index) => first + index));
    }
  }
  return out;
}

assert.deepEqual(Object.keys(originals).sort(), [...ids].sort(), "u6c는 이번 배치 11개 ID만 정의해야 합니다.");
assert.deepEqual([...expected.keys()].sort(), [...ids].sort(), "감사 답 목록과 ID가 일치해야 합니다.");

const seq32 = Array.from({ length: 32 }, (_, index) => 8 + 7 * index);
assert.equal(seq32[31], 225, "개념탐구 32번째 수");
assert.equal(seq32.reduce((sum, value) => sum + value, 0), 3728, "개념탐구 합");
assert.equal(529, 23 * 23, "예제 3-1 합은 홀수 23개의 제곱");
assert.equal(2 * 23 - 1, 45, "예제 3-1 가장 큰 홀수");
assert.equal(100 ** 2 + 2, 10002, "예제 3-2 100번째 수");
assert.equal(22 ** 2 + 2, 486, "예제 3-2 486의 순서");
assert.deepEqual(consecutiveRepresentations(56), [[5, 6, 7, 8, 9, 10, 11]], "예제 3-3 연속합은 1가지");
assert.deepEqual(consecutiveRepresentations(108), [[35, 36, 37], [10, 11, 12, 13, 14, 15, 16, 17], [8, 9, 10, 11, 12, 13, 14, 15, 16]], "Mission 2 연속합은 3가지");

const exampleGrid = Array.from({ length: 8 }, (_, row) => Array.from({ length: 8 }, (_, col) => row * 8 + col + 1));
const exampleBlock = [1, 2, 3].flatMap(row => [1, 2, 3].map(col => exampleGrid[row][col]));
assert.deepEqual(exampleBlock, [10, 11, 12, 18, 19, 20, 26, 27, 28], "예제 3-4의 인쇄된 3×3 칸");
assert.equal(exampleBlock.reduce((sum, value) => sum + value, 0), 171, "예제 3-4의 원문 171 확인");
const targetCenter = 1782 / 9;
assert.equal(targetCenter, 198, "예제 3-4의 목표 3×3 가운데 수");
assert.equal(targetCenter - 8 - 1, 189, "예제 3-4의 가장 작은 수");

const m1 = Array.from({ length: 27 }, (_, index) => 23 + 5 * index);
assert.equal(m1.at(-1), 153, "Mission 1 마지막 수");
assert.equal(m1.reduce((sum, value) => sum + value, 0), 2376, "Mission 1 합");
assert.equal(6 * 67 + 27, 429, "Mission 3 직사각형 합");
assert.deepEqual([67, 68, 69, 74, 75, 76].reduce((sum, value) => sum + value, 0), 429, "Mission 3 여섯 수");
assert.equal(76, Math.max(67, 68, 69, 74, 75, 76), "Mission 3 가장 큰 수");
assert.equal(7 + 8 + 9 + 10 + 11, 45, "Mission 4 화요일부터 토요일 합");
assert.equal((7 - 1) + 3 * 7, 27, "Mission 4 월요일부터 3주 후");
const tenthGroup = Array.from({ length: 10 }, (_, index) => 91 + 2 * index);
assert.equal(tenthGroup[0], 91, "Mission 5 열째 묶음 첫 홀수");
assert.equal(tenthGroup.at(-1), 109, "Mission 5 열째 묶음 끝 홀수");
assert.equal(tenthGroup.reduce((sum, value) => sum + value, 0), 1000, "Mission 5 합");
const vertical = [3, 10, 8, 3, 10, 8, 3, 10, 8, 3, 10, 8];
const horizontal = [5, 5, 10, 5, 5, 10, 5, 5, 10, 5, 5, 10];
assert.ok(Array.from({ length: 10 }, (_, index) => vertical.slice(index, index + 3).reduce((a, b) => a + b, 0)).every(sum => sum === 21), "Mission 6 세로의 모든 인접한 세 수 합");
assert.ok(Array.from({ length: 10 }, (_, index) => horizontal.slice(index, index + 3).reduce((a, b) => a + b, 0)).every(sum => sum === 20), "Mission 6 가로의 모든 인접한 세 수 합");
assert.equal(horizontal[7], 5, "Mission 6 회색 칸은 가로 8번째");

for (const id of ids) {
  const item = originals[id];
  assert.ok(item && typeof item.prompt === "string" && item.prompt.length, `${id}: prompt 누락`);
  assert.ok(item.prompt.startsWith('<div class="simhwa-u6c-original">'), `${id}: 원문 wrapper 누락`);
  assert.ok(item.answer && item.solution, `${id}: answer/solution 누락`);
  assert.equal(compact(item.answer), compact(expected.get(id)), `${id}: 저장 답과 독립 계산이 다릅니다.`);
  if (id === "4-1-u6-t3-3") {
    assert.ok(item.solution.includes("100×100+2=10002") && item.solution.includes("486−2=484=22×22"), `${id}: 두 물음의 계산 답이 풀이에 있어야 합니다.`);
  } else {
    assert.ok(compact(item.solution).includes(compact(item.answer).replace(/[()]/gu, "")), `${id}: 풀이에 답이 드러나야 합니다.`);
  }
  assert.ok(!/blue|#(?:00f|0000ff|2f6fb0)/iu.test(item.prompt), `${id}: 문제 그림은 흑백이어야 합니다.`);
}

assert.ok(originals["4-1-u6-t3"].prompt.includes("32번째 수까지 합을 구하여라"), "개념탐구 지시문");
assert.ok(originals["4-1-u6-t3-3"].prompt.includes("100번째 수는 무엇인가? 또, 486은 몇 번째 수인지 구하여라."), "예제 3-2 두 물음의 순서");
const promptFragments = new Map([
  ["4-1-u6-t3-2", "이들의 합이 529일 때 가장 큰 홀수는 무엇인가?"],
  ["4-1-u6-t3-4", "56을 2개 이상의 연속된 자연수의 합으로 나타내는 방법은 모두 몇 가지인가?"],
  ["4-1-u6-t3-5", "합이 1782일 때 더한 9개의 수 중 가장 작은 수는 얼마인가?"],
  ["4-1-u6-t3-6", "23부터 153까지 규칙적으로 나열한 수들이 있다."],
  ["4-1-u6-t3-7", "108을 2개 이상의 연속된 자연수의 합으로 나타내는 방법은 모두 몇 가지인가?"],
  ["4-1-u6-t3-8", "합이 429라면 6개의 수 중에서 가장 큰 수는 무엇인가?"],
  ["4-1-u6-t3-9", "이 주의 월요일부터 3주 후의 날짜는 며칠인가?"],
  ["4-1-u6-t3-10", "10번째 묶음 속에 들어있는 수를 모두 더하면 그 합은 얼마인가?"],
  ["4-1-u6-t3-11", "가로선 상에서 서로 인접한 임의의 세 수의 합이 20이고, 세로선 상에서 서로 인접한 세 수의 합은 21이다."]
]);
for (const [id, fragment] of promptFragments) assert.ok(originals[id].prompt.includes(fragment), `${id}: 교재 원문 지문/기호열`);
assert.equal((originals["4-1-u6-t3-5"].prompt.match(/data-u6c-e34-cell=/gu) || []).length, 64, "예제 3-4 표는 8×8 표시 칸");
assert.ok(originals["4-1-u6-t3-5"].prompt.includes('data-u6c-e34-box=""'), "예제 3-4 3×3 굵은 상자");
for (const [coordinate, value] of [["2,2", "10"], ["2,4", "12"], ["3,2", "18"], ["3,4", "20"], ["4,2", "26"], ["4,4", "28"]]) {
  assert.ok(originals["4-1-u6-t3-5"].prompt.includes(`data-u6c-e34-value="${coordinate}">${value}</text>`), `예제 3-4 표의 ${coordinate} 칸`);
}
assert.equal((originals["4-1-u6-t3-8"].prompt.match(/data-u6c-m3-example-box=/gu) || []).length, 1, "Mission 3 원문 점선 직사각형");
for (const [coordinate, value] of [["5,6", "…"], ["6,4", "⋮"], ["7,2", "…"], ["7,4", "95"], ["7,7", "98"]]) {
  assert.ok(originals["4-1-u6-t3-8"].prompt.includes(`data-u6c-m3-value="${coordinate}">${value}</text>`), `Mission 3 표의 ${coordinate} 표시`);
}
assert.equal((originals["4-1-u6-t3-11"].prompt.match(/data-u6c-hcell=/gu) || []).length, 12, "Mission 6 가로 12칸");
assert.equal((originals["4-1-u6-t3-11"].prompt.match(/data-u6c-vcell=/gu) || []).length, 12, "Mission 6 세로 12칸");
assert.equal((originals["4-1-u6-t3-11"].prompt.match(/fill="#c8c8c8"/gu) || []).length, 1, "Mission 6 회색 칸은 하나");
assert.ok(originals["4-1-u6-t3-11"].prompt.includes('data-u6c-hcell="9" data-u6c-vcell="8" data-u6c-cross=""'), "Mission 6 가로 9번째와 세로 8번째 칸의 교차 위치");

const boardContext = { window: { AdvisorBoardKit: { st: (...args) => ({ args }), B: "#35483b" } } };
vm.runInNewContext(fs.readFileSync(boardPath, "utf8"), boardContext, { filename: boardPath });
const boardSpecs = boardContext.window.AdvisorOriginalSpecs;
assert.deepEqual(Object.keys(boardSpecs).sort(), [...ids].sort(), "판서는 11개 대상 ID를 모두 지정해야 합니다.");
for (const id of ids) {
  assert.equal(typeof boardSpecs[id], "function", `${id}: 원문 판서/fallback 차단 spec 누락`);
  if (!boardIds.has(id)) assert.equal(boardSpecs[id](), null, `${id}: 글·계산 문제에는 규칙형 판서를 붙이지 않습니다.`);
}

const css = fs.readFileSync(cssPath, "utf8");
assert.ok(css.includes("@media print") && css.includes('"Noto Serif KR"'), "인쇄 본문은 명조");
assert.ok(css.includes(".simhwa-u6c-original svg text"), "SVG 표 글자에도 인쇄 명조");
const bankIndex = fs.readFileSync(bankIndexPath, "utf8");
const advisorIndex = fs.readFileSync(advisorIndexPath, "utf8");
const advisorServer = fs.readFileSync(advisorServerPath, "utf8");
const version = "20261209-u6c1";
assert.ok(bankIndex.includes(`./source-4-1-simhwa-originals-u6c.css?v=${version}`), "문제은행 인쇄 CSS와 버전 등록");
const previousData = bankIndex.indexOf("./source-4-1-simhwa-originals-u6b.js");
const newData = bankIndex.indexOf(`./source-4-1-simhwa-originals-u6c.js?v=${version}`);
const appData = bankIndex.indexOf("./app.js?v=");
assert.ok(previousData >= 0 && newData > previousData && appData > newData, "u6c 데이터는 u6b 뒤, app.js 앞에 등록");
const previousBoard = advisorIndex.indexOf("./boards-o-sim-u6b.js");
const newBoard = advisorIndex.indexOf(`./boards-o-sim-u6c.js?v=${version}`);
const coreBoard = advisorIndex.indexOf("./board.js?v=");
assert.ok(previousBoard >= 0 && newBoard > previousBoard && coreBoard > newBoard, "u6c 판서는 u6b 뒤, board.js 앞에 등록");
assert.ok(advisorServer.includes('"/boards-o-sim-u6c.js"'), "어드바이저 서버 허용 목록에 판서 파일");

console.log(`심화 4-1 6단원 u6c 감사 통과: ${ids.length}/${ids.length} 원문·독립 계산, 표/십자 구조·판서 등록. 답: 3728; 45; 10002/22번째; 1가지; 189; 2376; 3가지; 76; 27일; 1000; 5.`);
