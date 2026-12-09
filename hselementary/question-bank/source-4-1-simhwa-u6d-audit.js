"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const dir = __dirname;
const advisorDir = path.resolve(dir, "../advisor");
const ids = ["4-1-u6-t4", ...Array.from({ length: 10 }, (_, index) => `4-1-u6-t4-${index + 2}`)];
const originalPath = path.join(dir, "source-4-1-simhwa-originals-u6d.js");
const sourceSilryeokPath = path.join(dir, "source-4-1-silryeok-originals-u6.js");
const cssPath = path.join(dir, "source-4-1-simhwa-originals-u6d.css");
const boardPath = path.join(advisorDir, "boards-o-sim-u6d.js");
const bankIndexPath = path.join(dir, "index.html");
const advisorIndexPath = path.join(advisorDir, "index.html");
const advisorServerPath = path.join(advisorDir, "server.mjs");
const version = "20261209-u6d1";
const compact = value => String(value).replace(/[\s,]/gu, "");
const context = { window: {} };

vm.runInNewContext(fs.readFileSync(sourceSilryeokPath, "utf8"), context, { filename: sourceSilryeokPath });
vm.runInNewContext(fs.readFileSync(originalPath, "utf8"), context, { filename: originalPath });
const originals = context.window.HSE_SIMHWA41_ORIGINALS;
const silryeok = context.window.HSE_TEXTBOOK_ORIGINALS;
const expected = new Map([
  ["4-1-u6-t4", "100"],
  ["4-1-u6-t4-2", "15 또는 21 또는 27"],
  ["4-1-u6-t4-3", "110"],
  ["4-1-u6-t4-4", "437"],
  ["4-1-u6-t4-5", "16"],
  ["4-1-u6-t4-6", "12"],
  ["4-1-u6-t4-7", "5"],
  ["4-1-u6-t4-8", "3"],
  ["4-1-u6-t4-9", "43"],
  ["4-1-u6-t4-10", "28"],
  ["4-1-u6-t4-11", "72"]
]);
const boardIds = new Set(["4-1-u6-t4", "4-1-u6-t4-4", "4-1-u6-t4-5", "4-1-u6-t4-9", "4-1-u6-t4-11"]);

assert.deepEqual(Object.keys(originals).sort(), [...ids].sort(), "u6d 파일은 대상 11 ID만 정의해야 합니다.");
assert.deepEqual([...expected.keys()].sort(), [...ids].sort(), "감사 답 목록은 대상 ID와 일치해야 합니다.");

for (const id of ids) {
  const item = originals[id];
  assert.ok(item && typeof item.prompt === "string" && item.prompt.length, `${id}: 원문 prompt 누락`);
  assert.ok(item.prompt.startsWith('<div class="simhwa-u6d-original">'), `${id}: 원문/인쇄 wrapper 누락`);
  assert.ok(item.answer && item.solution, `${id}: 답 또는 풀이 누락`);
  assert.equal(compact(item.answer), compact(expected.get(id)), `${id}: 답이 독립 계산과 다릅니다.`);
  assert.ok(!/(?:#(?:00f|0000ff|2f6fb0)|blue)/iu.test(item.prompt), `${id}: 원문 문제에 파란색이 들어갔습니다.`);
}

// 개념탐구 4: 원문 네 ㄴ자 배열의 숫자·순서를 세고 독립 계산한다.
const concept = originals["4-1-u6-t4"];
const conceptFigure = concept.prompt.match(/<svg[^>]*data-u6d-kind="concept-l-shapes"[\s\S]*?<\/svg>/u)?.[0] || "";
assert.equal((conceptFigure.match(/data-u6d-cell=/gu) || []).length, 12, "개념탐구 ㄴ자 4개는 칸 12개");
for (const value of ["6", "9", "2", "24", "8", "15", "5", "30", "10"]) assert.ok(conceptFigure.includes(`>${value}</text>`), `개념탐구 그림에 ${value} 누락`);
assert.equal(9 * 2 / 3, 6, "첫 보기의 ㄴ자 계산");
assert.equal(8 * 9 / 3, 24, "둘째 보기의 ㄴ자 계산");
assert.equal(5 * 9 / 3, 15, "셋째 보기의 ㄴ자 계산");
assert.equal(30 * 10 / 3, 100, "목표 ㄴ자 계산");

// 예제 4-1: 같은 실력 원문 자료의 표·답·풀이를 가져오고 지문 문장만 심화 원문으로 유지한다.
const borrowedEx41 = silryeok["4-1s-u6-e4-mission-5"];
const ex41 = originals["4-1-u6-t4-2"];
const originalEx41Intro = '<p style="margin:0 0 8px">다음은 두 기호 ◎, ◇의 규칙을 사용하여 계산한 것이다. 각 기호가 나타내는 규칙을 찾아 다음 식을 계산하여라.</p>';
const simhwaEx41Intro = '<p style="margin:0 0 8px">오른쪽은 두 기호 ◎, ◇의 규칙을 사용하여 계산한 것이다. 각 기호가 나타내는 규칙을 찾아 다음을 계산하여라.</p>';
assert.equal(ex41.answer, borrowedEx41.answer, "예제 4-1 동일 실력 원문 답을 재사용");
assert.equal(ex41.solution, borrowedEx41.solution, "예제 4-1 동일 실력 원문 풀이를 재사용");
assert.equal(ex41.prompt.replace(/^<div class="simhwa-u6d-original"><style>[^<]*<\/style>/u, "").replace(/<\/div>$/u, ""), borrowedEx41.prompt.replace(originalEx41Intro, simhwaEx41Intro), "예제 4-1은 심화 지문을 쓰고 실력 원문의 표·표현은 유지");
for (const row of ["1◎1=1", "3◎1=5", "6◎9=3", "7◎8=6", "2◇1=5", "5◇2=11", "8◇3=17", "9◇1=12"]) assert.ok(ex41.prompt.includes(row), `예제 4-1 보기 ${row}`);
const circle = (a, b) => a * 2 - b;
assert.deepEqual([[1, 1, 1], [3, 1, 5], [6, 9, 3], [7, 8, 6]].map(([a, b]) => circle(a, b)), [1, 5, 3, 6], "◎ 규칙을 모든 보기로 확인");
assert.equal(circle(4, 5), 3, "예제 4-1 안쪽 계산");
assert.deepEqual([3 + 6 * 3, Math.min(3, 6) * 3 + Math.max(3, 6), Math.abs(3 - 6) + 6 * 4], [21, 15, 27], "◇ 보기로 모두 성립하는 세 답");

// 예제 4-2: 두 기호·보기 순서와 산술식을 전수 확인한다.
const ex42 = originals["4-1-u6-t4-3"];
for (const row of ["3▣4=20", "2▣7=24", "5▣5=36", "6▣2=21", "3◎4=6", "2◎7=6", "5◎5=16", "6◎2=5"]) assert.ok(ex42.prompt.includes(row), `예제 4-2 보기 ${row}`);
const square = (a, b) => (a + 1) * (b + 1);
const circleReduction = (a, b) => (a - 1) * (b - 1);
assert.deepEqual([[3, 4, 20], [2, 7, 24], [5, 5, 36], [6, 2, 21]].map(([a, b]) => square(a, b)), [20, 24, 36, 21], "▣ 보기");
assert.deepEqual([[3, 4, 6], [2, 7, 6], [5, 5, 16], [6, 2, 5]].map(([a, b]) => circleReduction(a, b)), [6, 6, 16, 5], "◎ 보기");
assert.equal(square(circleReduction(3, 3), circleReduction(8, 4)), 110, "예제 4-2 답");

// 예제 4-3: (위 왼쪽+위 오른쪽)×(아래 왼쪽+아래 오른쪽).
const ex43 = originals["4-1-u6-t4-4"];
const ex43Figure = ex43.prompt.match(/<svg[^>]*data-u6d-kind="example-corner-boards"[\s\S]*?<\/svg>/u)?.[0] || "";
assert.equal(ex43.answer, "437", "예제 4-3 독립 계산 답");
assert.equal((ex43Figure.match(/data-u6d-corner=/gu) || []).length, 12, "예제 4-3의 원 네 개씩 세 그림");
assert.equal((ex43Figure.match(/data-u6d-center-value=/gu) || []).length, 3, "예제 4-3의 가운데 수 세 개");
for (const value of ["21", "165", "(가)"]) assert.ok(ex43Figure.includes(`>${value}</text>`), `예제 4-3 가운데 값 ${value}`);
assert.equal((1 + 2) * (3 + 4), 21, "예제 4-3 첫 기준값 21");
assert.equal((5 + 6) * (7 + 8), 165, "예제 4-3 둘째 기준값");
assert.equal((9 + 10) * (11 + 12), 437, "예제 4-3 목표값");

// 예제 4-4: 가지마다 연결된 두 수의 자리 숫자를 더한다.
const digitSum = value => [...String(value)].reduce((sum, digit) => sum + Number(digit), 0);
assert.equal(digitSum(17) + digitSum(23), 13, "예제 4-4 첫째 연결");
assert.equal(digitSum(47) + digitSum(13), 15, "예제 4-4 왼쪽 둘째 연결");
assert.equal(digitSum(13) + digitSum(69), 19, "예제 4-4 오른쪽 둘째 연결");
assert.equal(digitSum(15) + digitSum(19), 16, "예제 4-4 최종값");

// Mission 1~6 독립 계산.
const mission1 = originals["4-1-u6-t4-6"];
for (const row of ["2◆2=0", "3◆2=1", "5◆4=1", "4◆4=0", "1◇1=3", "3◇2=7", "4◇2=8", "3◇5=13", "(6◆3)◇6"]) assert.ok(mission1.prompt.includes(row), `Mission 1 원문 기호열 ${row}`);
const remainder = (a, b) => a % b;
const diamond = (a, b) => a + 2 * b;
assert.equal(diamond(remainder(6, 3), 6), 12, "Mission 1 답");
const starPower = (a, b) => a ** b + b;
assert.equal(starPower(starPower(5, 2), 2), 731, "Mission 2 답 검산");
const mission3Op = (a, b) => a * a - b;
assert.equal(mission3Op(mission3Op(3, 3), 8), 28, "Mission 3 답 검산");
assert.equal(11 * 4 - 1, 43, "Mission 4 답");
assert.deepEqual([12 - 1 * 2, 34 - 3 * 4, 58 - 5 * 8, 77 - 7 * 7], [10, 22, 18, 28], "Mission 5 예시와 답");
assert.equal(6 * (2 + 10), 72, "Mission 6 답");

// 핵심 원문 숫자·기호와 SVG 도형 개수.
assert.ok(ex42.prompt.includes("(3◎3)▣(8◎4)"), "예제 4-2 표적 식 순서");
assert.ok(ex43.prompt.includes("(가)"), "예제 4-3 물음 기호");
const reusedMission3 = originals["4-1-u6-t4-8"];
const reusedMission3Source = silryeok["4-1s-u6-e4-mission-4"];
assert.equal(reusedMission3.answer, reusedMission3Source.answer, "Mission 3은 동일 실력 원문 답을 재사용");
assert.equal(reusedMission3.solution, reusedMission3Source.solution, "Mission 3은 동일 실력 원문 풀이를 재사용");
assert.equal(reusedMission3.prompt.replace(/^<div class="simhwa-u6d-original"><style>[^<]*<\/style>/u, "").replace(/<\/div>$/u, ""), reusedMission3Source.prompt, "Mission 3은 동일 실력 원문 표·식·문장을 재사용");
const tree = originals["4-1-u6-t4-5"].prompt;
assert.equal((tree.match(/data-u6d-branch=/gu) || []).length, 8, "예제 4-4 가지 선은 8개");
assert.ok(tree.includes("17") && tree.includes("23") && tree.includes("47") && tree.includes("69") && tree.includes("15") && tree.includes("19"), "예제 4-4 원문 수");
const shapeFlow = originals["4-1-u6-t4-9"].prompt;
assert.equal((shapeFlow.match(/data-u6d-arrow-line=/gu) || []).length, 6, "Mission 4 화살표 선 여섯 개");
assert.equal((shapeFlow.match(/data-u6d-arrow-head=/gu) || []).length, 6, "Mission 4 화살촉 여섯 개");
assert.ok(shapeFlow.includes('data-u6d-shape="bottom-6"') && !shapeFlow.includes('data-u6d-shape-value="bottom-6"'), "Mission 4 마지막 빈 삼각형");
const triangles = originals["4-1-u6-t4-11"].prompt;
assert.equal((triangles.match(/data-u6d-triangle-node=/gu) || []).length, 9, "Mission 6 원형 꼭짓점 아홉 개");
assert.equal((triangles.match(/data-u6d-triangle-line=/gu) || []).length, 9, "Mission 6 삼각형 변 아홉 개");

const css = fs.readFileSync(cssPath, "utf8");
assert.ok(css.includes("@media print") && css.includes('"Noto Serif KR"'), "인쇄는 명조");
assert.ok(css.includes(".u6d-op-grid") && css.includes("text-align: center"), "표 글자는 가운데 정렬");
assert.ok(css.includes('.question-item[data-type-id^="4-1-u6-t4"]') && css.includes(".source-shape-flow span"), "이 단원의 유사문제 그림도 흑백으로 출력");
assert.ok(!/background\s*:\s*(?:blue|#(?:00f|0000ff))/iu.test(css), "인쇄 문제에 파란 상자 금지");

const bankIndex = fs.readFileSync(bankIndexPath, "utf8");
const advisorIndex = fs.readFileSync(advisorIndexPath, "utf8");
const advisorServer = fs.readFileSync(advisorServerPath, "utf8");
assert.ok(bankIndex.includes(`./source-4-1-simhwa-originals-u6d.css?v=${version}`), "문제은행 CSS 등록/버전");
const previousDataIndex = bankIndex.indexOf("./source-4-1-simhwa-originals-u6c.js");
const dataIndex = bankIndex.indexOf(`./source-4-1-simhwa-originals-u6d.js?v=${version}`);
const appDataIndex = bankIndex.indexOf("./app.js?v=");
assert.ok(previousDataIndex >= 0 && dataIndex > previousDataIndex && appDataIndex > dataIndex, "u6d 데이터는 u6c 뒤, app.js 앞");
const previousBoardIndex = advisorIndex.indexOf("./boards-o-sim-u6c.js");
const boardIndex = advisorIndex.indexOf(`./boards-o-sim-u6d.js?v=${version}`);
const coreBoardIndex = advisorIndex.indexOf("./board.js?v=");
assert.ok(previousBoardIndex >= 0 && boardIndex > previousBoardIndex && coreBoardIndex > boardIndex, "u6d 판서는 u6c 뒤, board.js 앞");
assert.ok(advisorServer.includes('"/boards-o-sim-u6d.js"'), "어드바이저 서버 정적 허용 목록 등록");

const boardContext = { window: { AdvisorBoardKit: { st: (...args) => ({ args }), B: "#2f6b4a" } } };
vm.runInNewContext(fs.readFileSync(boardPath, "utf8"), boardContext, { filename: boardPath });
const boardSpecs = boardContext.window.AdvisorOriginalSpecs;
assert.deepEqual(Object.keys(boardSpecs).sort(), [...ids].sort(), "11개 원문 ID에 판서 또는 fallback 차단 spec이 있어야 합니다.");
for (const id of ids) {
  assert.equal(typeof boardSpecs[id], "function", `${id}: 원문 판서/fallback 차단 spec 누락`);
  if (!boardIds.has(id)) assert.equal(boardSpecs[id](), null, `${id}: 순수 글·계산 문제에는 fallback 판서를 붙이지 않습니다.`);
}

console.log(`심화 4-1 6단원 u6d 감사 통과: ${ids.length}/${ids.length} ID·독립 계산·원문 기호/그림·동일 실력 자료 재사용·등록 확인; answers=${[...expected.values()].join(" | ")}; boards=${boardIds.size}, no-board=${ids.length - boardIds.size}.`);
