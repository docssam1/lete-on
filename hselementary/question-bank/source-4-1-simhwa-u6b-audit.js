"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const dir = __dirname;
const sourcePath = path.join(dir, "source-4-1-simhwa-originals-u6b.js");
const cssPath = path.join(dir, "source-4-1-simhwa-originals-u6b.css");
const bankIndexPath = path.join(dir, "index.html");
const advisorDir = path.resolve(dir, "../advisor");
const advisorIndexPath = path.join(advisorDir, "index.html");
const advisorServerPath = path.join(advisorDir, "server.mjs");
const ids = ["4-1-u6-t2", ...Array.from({ length: 10 }, (_, index) => `4-1-u6-t2-${index + 2}`)];
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(sourcePath, "utf8"), context, { filename: sourcePath });
const originals = context.window.HSE_SIMHWA41_ORIGINALS;
const compact = value => String(value).replace(/[\s,]/gu, "");
const expected = new Map([
  ["4-1-u6-t2", "91, 10, [6, 13]"],
  ["4-1-u6-t2-2", "74"],
  ["4-1-u6-t2-3", "1997001"],
  ["4-1-u6-t2-4", "871"],
  ["4-1-u6-t2-5", "왼손 4번째 손가락(약지)"],
  ["4-1-u6-t2-6", "34"],
  ["4-1-u6-t2-7", "수요일"],
  ["4-1-u6-t2-8", "154"],
  ["4-1-u6-t2-9", "78"],
  ["4-1-u6-t2-10", "10번째 줄 11번째 위치"],
  ["4-1-u6-t2-11", "라"]
]);

function spiralCell(row, col) {
  const layer = Math.max(row, col);
  return row <= col ? (layer - 1) ** 2 + row : layer ** 2 - col + 1;
}

function pascalThird(row) {
  return (row - 1) * (row - 2) / 2;
}

function diagonalCell(row, col) {
  return (row + col - 2) * (row + col - 1) / 2 + row;
}

function diagonalLocation(value) {
  let diagonal = 1;
  while (diagonal * (diagonal + 1) / 2 < value) diagonal += 1;
  const before = (diagonal - 1) * diagonal / 2;
  const row = value - before;
  return { row, col: diagonal - row + 1, diagonal, before };
}

function triangleRows(count) {
  const rows = [[1, 1], [1, 2, 1]];
  while (rows.length < count) {
    const previous = rows.at(-1), twoBack = rows.at(-2), next = [1];
    for (let index = 1; index < previous.length; index += 1) {
      next.push(previous[index - 1] + previous[index] + twoBack[index - 1]);
    }
    next.push(1);
    rows.push(next);
  }
  return rows;
}

assert.deepEqual(Object.keys(originals).sort(), [...ids].sort(), "u6b 파일은 이번 배치의 ID 11개만 정의해야 합니다.");
assert.deepEqual([...expected.keys()].sort(), [...ids].sort(), "감사 답 목록은 대상 ID와 일치해야 합니다.");

const concept = originals["4-1-u6-t2"];
assert.equal(spiralCell(10, 10), 91, "개념탐구 [10,10]");
assert.equal(spiralCell(4, 9), 68, "개념탐구 [4,9]");
assert.equal(spiralCell(9, 4), 78, "개념탐구 [9,4]");
assert.equal(Math.abs(spiralCell(4, 9) - spiralCell(9, 4)), 10, "개념탐구의 두 값의 차");
let located150 = null;
for (let row = 1; row <= 30 && !located150; row += 1) {
  for (let col = 1; col <= 30; col += 1) if (spiralCell(row, col) === 150) located150 = [row, col];
}
assert.deepEqual(located150, [6,  13], "150의 행·열 위치");
assert.ok(concept.prompt.includes("3행 4열의 수는 12이고, [3, 4]=12"), "개념탐구의 기준 위치 표기");
assert.equal((concept.prompt.match(/data-u6b-cell=/gu) || []).length, 36, "개념탐구 표는 6×6 칸");

assert.equal(diagonalCell(8, 5), 74, "예제 2-1의 8번째 줄 5번째 수");
assert.equal(pascalThird(2000), 1997001, "예제 2-2의 2000번째 줄 세 번째 수");
assert.equal(spiralCell(30, 30), 871, "예제 2-3의 30×30 마지막 칸");
assert.equal((originals["4-1-u6-t2-5"].prompt.match(/data-u6b-finger=/gu) || []).length, 36, "예제 2-4 그림에는 손가락 수 1~36이 모두 있어야 합니다.");
const handNums = [...originals["4-1-u6-t2-5"].prompt.matchAll(/data-u6b-finger="[^"]*-(\d+)"/gu)].map(match => Number(match[1]));
assert.deepEqual([...new Set(handNums)].sort((a, b) => a - b), Array.from({ length: 36 }, (_, index) => index + 1), "손가락 그림은 1~36을 한 번씩 포함해야 합니다.");
assert.equal(((103 - 1) % 18) + 1, 13, "103번째 손가락 위치 주기");
assert.ok(originals["4-1-u6-t2-5"].prompt.includes('data-u6b-finger="left-약지-13"'), "103의 손/손가락 위치가 그림에 표시되어야 합니다.");

const rows = triangleRows(6);
assert.deepEqual(rows[3], [1, 6, 10, 6, 1], "미션 1 네째 줄");
assert.deepEqual(rows[4], [1, 8, 20, 20, 8, 1], "미션 1 다섯째 줄");
assert.deepEqual(rows[5], [1, 10, 34, 50, 34, 10, 1], "미션 1 여섯째 줄");
assert.equal(rows[5][4], 34, "미션 1 ㉠");
assert.equal((originals["4-1-u6-t2-6"].prompt.match(/data-u6b-triangle-slot=/gu) || []).length, 6, "미션 1의 빈칸 네모 5개와 ㉠칸을 보존합니다.");

const weekday = ["일", "화", "목", "토", "금", "수", "월"][(300 - 1) % 7];
assert.equal(weekday, "수", "미션 2 300의 요일");
assert.equal(spiralCell(10, 13), 154, "미션 3의 10행 13열");
assert.equal(12 * 13 / 2, 78, "미션 4의 열두째 줄 오른쪽 끝");
assert.deepEqual(diagonalLocation(200), { row: 10, col: 11, diagonal: 20, before: 190 }, "미션 5의 200 위치");
const xylophone = ["도", "레", "미", "파", "솔", "라", "시", "도", "시", "라", "솔", "파", "미", "레"];
assert.equal(((500 - 1) % xylophone.length), 9, "미션 6의 500번째 건반 위치");
assert.equal(xylophone[(500 - 1) % xylophone.length], "라", "미션 6의 500번째 계명");

const expectedKinds = [
  ["4-1-u6-t2", "concept-table"], ["4-1-u6-t2-2", "diagonal-array"],
  ["4-1-u6-t2-3", "pascal-triangle"], ["4-1-u6-t2-4", "spiral-thirty"],
  ["4-1-u6-t2-5", "hands"], ["4-1-u6-t2-6", "mission1-triangle"],
  ["4-1-u6-t2-7", "weekdays"], ["4-1-u6-t2-8", "square-spiral"],
  ["4-1-u6-t2-9", "triangular-rows"], ["4-1-u6-t2-10", "diagonal-natural-array"],
  ["4-1-u6-t2-11", "xylophone"]
];
for (const [id, kind] of expectedKinds) {
  const item = originals[id];
  assert.ok(item && typeof item.prompt === "string" && item.prompt.length, `${id}: prompt 누락`);
  assert.ok(item.prompt.startsWith('<div class="simhwa-u6b-original">'), `${id}: 인쇄 스타일 wrapper 누락`);
  assert.ok(item.prompt.includes(`data-u6b-kind="${kind}"`), `${id}: ${kind} 그림이 빠졌습니다.`);
  assert.ok(item.answer && item.solution, `${id}: answer/solution 누락`);
  assert.equal(compact(item.answer), compact(expected.get(id)), `${id}: 저장 답과 독립 계산이 다릅니다.`);
  if (id === "4-1-u6-t2") {
    for (const value of ["91", "10", "[6, 13]"]) assert.ok(compact(item.solution).includes(compact(value)), `${id}: 풀이에 ${value}이/가 드러나지 않습니다.`);
  } else if (!["4-1-u6-t2-5", "4-1-u6-t2-10"].includes(id)) {
    assert.ok(compact(item.solution).includes(compact(item.answer).replace(/[\[\]()]/gu, "")), `${id}: 풀이에 답이 드러나지 않습니다.`);
  }
  assert.ok(!/blue|#(?:00f|0000ff|2f6fb0)/iu.test(item.prompt), `${id}: 문제 그림에는 유색/파란색을 쓰지 않습니다.`);
}
assert.ok(originals["4-1-u6-t2-6"].prompt.includes("data-u6b-mission=\"1\""), "Mission 1 표기");
assert.ok(originals["4-1-u6-t2-7"].prompt.includes("data-u6b-mission=\"2\""), "Mission 2 표기");
assert.ok(originals["4-1-u6-t2-11"].prompt.includes("data-u6b-key=\"8\""), "실로폰 건반이 8개여야 합니다.");

const printCss = fs.readFileSync(cssPath, "utf8");
assert.ok(printCss.includes("@media print") && printCss.includes('"Noto Serif KR"'), "인쇄는 명조를 사용해야 합니다.");
assert.ok(printCss.includes(".simhwa-u6b-original svg text"), "원문 SVG 글자에 인쇄 명조가 적용되어야 합니다.");
assert.ok((originals["4-1-u6-t2"].prompt.match(/text-anchor="middle"/gu) || []).length >= 36, "표 글자가 가운데 정렬되어야 합니다.");

const bankIndex = fs.readFileSync(bankIndexPath, "utf8");
const advisorIndex = fs.readFileSync(advisorIndexPath, "utf8");
const advisorServer = fs.readFileSync(advisorServerPath, "utf8");
assert.ok(bankIndex.includes('./source-4-1-simhwa-originals-u6b.css?v=20261209-u6b1'), "문제은행 u6b 인쇄 CSS 등록/버전");
const oldDataIndex = bankIndex.indexOf("./source-4-1-simhwa-originals-u6a.js");
const newDataIndex = bankIndex.indexOf("./source-4-1-simhwa-originals-u6b.js?v=20261209-u6b1");
const appDataIndex = bankIndex.indexOf("./app.js?v=");
assert.ok(oldDataIndex >= 0 && newDataIndex > oldDataIndex && appDataIndex > newDataIndex, "문제은행 데이터는 u6a 뒤, app.js 앞에 등록해야 합니다.");
const oldBoardIndex = advisorIndex.indexOf("./boards-o-sim-u6a.js");
const newBoardIndex = advisorIndex.indexOf("./boards-o-sim-u6b.js?v=20261209-u6b1");
const coreBoardIndex = advisorIndex.indexOf("./board.js?v=");
assert.ok(oldBoardIndex >= 0 && newBoardIndex > oldBoardIndex && coreBoardIndex > newBoardIndex, "어드바이저 u6b 판서는 u6a 뒤, board.js 앞에 등록해야 합니다.");
assert.ok(advisorServer.includes('"/boards-o-sim-u6b.js"'), "어드바이저 서버 허용 목록에 u6b 판서 등록");

console.log(`심화 4-1 6단원 u6b 감사 통과: ${ids.length}/${ids.length} ID·원문 그림·독립 계산·등록 확인; concept=[91,10,[6,13]], ex2-1=74, ex2-2=1,997,001, ex2-3=871, ex2-4=왼손 약지, M1=34, M2=수요일, M3=154, M4=78, M5=10행 11열, M6=라.`);
