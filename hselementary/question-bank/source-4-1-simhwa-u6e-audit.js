"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const dir = __dirname;
const advisorDir = path.resolve(dir, "../advisor");
const sourcePath = path.join(dir, "source-4-1-simhwa-originals-u6e.js");
const cssPath = path.join(dir, "source-4-1-simhwa-originals-u6e.css");
const boardPath = path.join(advisorDir, "boards-o-sim-u6e.js");
const bankIndexPath = path.join(dir, "index.html");
const advisorIndexPath = path.join(advisorDir, "index.html");
const advisorServerPath = path.join(advisorDir, "server.mjs");
const version = "20261209-u6e1";
const suffixes = ["t5", ...Array.from({ length: 10 }, (_, index) => `t5-${index + 2}`)];
const ids = suffixes.map(suffix => `4-1-u6-${suffix}`);
const boardIds = new Set(ids);
const expected = new Map([
  ["4-1-u6-t5", "229개"],
  ["4-1-u6-t5-2", "55cm"],
  ["4-1-u6-t5-3", "92개"],
  ["4-1-u6-t5-4", "91개"],
  ["4-1-u6-t5-5", "검은색 480개, 흰색 544개"],
  ["4-1-u6-t5-6", "176개"],
  ["4-1-u6-t5-7", "76개"],
  ["4-1-u6-t5-8", "336개"],
  ["4-1-u6-t5-9", "610개"],
  ["4-1-u6-t5-10", "66개"],
  ["4-1-u6-t5-11", "127개"]
]);
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(sourcePath, "utf8"), context, { filename: sourcePath });
const originals = context.window.HSE_SIMHWA41_ORIGINALS;
const compact = value => String(value).replace(/[\s,]/gu, "");
assert.deepEqual(Object.keys(originals).sort(), [...ids].sort(), "u6e 파일은 대상 11 ID만 정의해야 합니다.");
assert.deepEqual([...expected.keys()].sort(), [...ids].sort(), "감사 답 목록은 대상 ID와 일치해야 합니다.");

for (const id of ids) {
  const item = originals[id];
  assert.ok(item && typeof item.prompt === "string" && item.prompt.length, `${id}: prompt 누락`);
  assert.ok(item.prompt.startsWith('<div class="simhwa-u6e-original"><style>'), `${id}: 원문 wrapper/Advisor 배치 CSS 누락`);
  assert.ok(item.answer && item.solution, `${id}: answer/solution 누락`);
  assert.equal(compact(item.answer), compact(expected.get(id)), `${id}: 답이 독립 계산과 다릅니다.`);
  assert.ok(item.prompt.includes('data-u6e-kind="'), `${id}: 원문 그림이 없습니다.`);
  assert.ok(!/(?:\bblue\b|#(?:00f|0000ff|2f6fb0))/iu.test(item.prompt), `${id}: 원문 문제 그림에 파란색이 들어갔습니다.`);
}

function wireEdges(cells) {
  const edges = new Set();
  const add = (axis, a, b) => edges.add(`${axis}:${[a.join(","), b.join(",")].sort().join("|")}`);
  for (const [x, y, z] of cells) {
    for (const dy of [0, 1]) for (const dz of [0, 1]) add("x", [x, y + dy, z + dz], [x + 1, y + dy, z + dz]);
    for (const dx of [0, 1]) for (const dz of [0, 1]) add("y", [x + dx, y, z + dz], [x + dx, y + 1, z + dz]);
    for (const dx of [0, 1]) for (const dy of [0, 1]) add("z", [x + dx, y + dy, z], [x + dx, y + dy, z + 1]);
  }
  return edges.size;
}

// 개념탐구 5는 8열까지의 삼각형 바닥 배열, Mission 3은 같은 계단 배열을 세워 쌓은 모양이다.
const conceptCells = Array.from({ length: 8 }, (_, row) => row).flatMap(row => Array.from({ length: 8 - row }, (_, col) => [col, row, 0]));
const mission3Cells = Array.from({ length: 10 }, (_, col) => Array.from({ length: col + 1 }, (_, level) => [col, 0, level])).flat();
assert.equal(wireEdges(conceptCells), 229, "개념탐구 5의 서로 다른 성냥개비 선분 수");
assert.equal(wireEdges(mission3Cells), 336, "Mission 3의 서로 다른 성냥개비 선분 수");

let fibonacci = [1, 1];
while (fibonacci.length < 10) fibonacci.push(fibonacci.at(-1) + fibonacci.at(-2));
assert.deepEqual(fibonacci, [1, 1, 2, 3, 5, 8, 13, 21, 34, 55], "예제 5-1 정사각형의 변 길이 수열");
let pentagonal = [5];
for (let stage = 2; stage <= 10; stage += 1) pentagonal.push(pentagonal.at(-1) + 3 * stage + 1);
assert.equal(pentagonal[6], 92, "예제 5-2 일곱째 오각형 배열");
assert.equal(pentagonal[9], 176, "Mission 1 열째 오각수");
let centeredHex = [1];
for (let ring = 1; ring <= 6; ring += 1) centeredHex.push(centeredHex.at(-1) + 6 * ring);
assert.deepEqual(centeredHex, [1, 7, 19, 37, 61, 91, 127], "가운데 육각수 수열");
const m2 = [4];
for (let add = 4; add <= 12; add += 1) m2.push(m2.at(-1) + add);
assert.equal(m2[9], 76, "Mission 2 열째 배열의 돌 수");
const m4 = [2];
for (let stage = 2; stage <= 20; stage += 1) m4.push(m4.at(-1) + 3 * stage - 1);
assert.equal(m4[1], 7);
assert.equal(m4[2], 15);
assert.equal(m4[19], 610, "Mission 4 20번째 성냥 수");
assert.equal(11 * 12 / 2, 66, "Mission 5 검은 바둑돌 수");
assert.equal(121 - 66, 55, "Mission 5 흰 바둑돌 수");
const blackRings = 4 + Array.from({ length: 7 }, (_, i) => 8 * (3 + 2 * i) - 4).reduce((a, b) => a + b, 0);
const whiteRings = Array.from({ length: 8 }, (_, i) => 8 * (2 + 2 * i) - 4).reduce((a, b) => a + b, 0);
assert.deepEqual([blackRings, whiteRings], [480, 544], "예제 5-4 16번째 타일 색별 수");
assert.equal(1 + 6 * (1 + 2 + 3 + 4 + 5 + 6), 127, "Mission 6 일곱째 정육각형 수");

const svgOf = id => originals[id].prompt.match(/<svg\b[^>]*data-u6e-kind="[^"]+"[\s\S]*?<\/svg>/u)?.[0] || "";
const concept = svgOf("4-1-u6-t5");
assert.equal((concept.match(/data-u6e-edge=/gu) || []).length, 49, "개념탐구 그림은 3열 삼각 배열의 고유 선분 49개");
assert.equal((concept.match(/data-u6e-label=/gu) || []).length, 3, "개념탐구 1열·2열·3열 표기");
assert.ok(concept.includes("1열") && concept.includes("2열") && concept.includes("3열"), "개념탐구 원문 열 레이블");
const e51 = svgOf("4-1-u6-t5-2");
assert.equal((e51.match(/data-u6e-outline=/gu) || []).length, 5, "예제 5-1 다섯 개 연속 그림");
assert.equal((e51.match(/data-u6e-square=/gu) || []).length, 15, "예제 5-1 각 그림의 누적 정사각형 경계");
const e52 = svgOf("4-1-u6-t5-3");
for (const [stage, count] of [["1-1", 5], ["2-1", 5], ["2-2", 7], ["3-1", 5], ["3-2", 7], ["3-3", 10]]) {
  assert.equal((e52.match(new RegExp(`data-u6e-dot="${stage}"`, "gu")) || []).length, count, `예제 5-2 ring ${stage} 점 수`);
}
const e53 = svgOf("4-1-u6-t5-4");
assert.equal((e53.match(/data-u6e-dot=/gu) || []).length, 64, "예제 5-3 네 도형의 점 합 64");
const e54 = svgOf("4-1-u6-t5-5");
assert.equal((e54.match(/data-u6e-tile=/gu) || []).length, 116, "예제 5-4 4×4·6×6·8×8 그림 칸 수");
const mission1 = svgOf("4-1-u6-t5-6");
assert.equal((mission1.match(/data-u6e-dot=/gu) || []).length, 39, "Mission 1 세 그림의 오각형 점 합");
const mission2 = svgOf("4-1-u6-t5-7");
assert.equal((mission2.match(/data-u6e-stone=/gu) || []).length, 44, "Mission 2 첫 네 단계 바둑돌 수");
const mission3 = svgOf("4-1-u6-t5-8");
assert.equal((mission3.match(/data-u6e-edge=/gu) || []).length, 49, "Mission 3 그림은 3층 계단 배열의 고유 선분 49개");
const mission4 = svgOf("4-1-u6-t5-9");
for (const [stage, count] of [[1, 2], [2, 7], [3, 15]]) assert.equal((mission4.match(new RegExp(`data-u6e-matchstick="${stage}"`, "gu")) || []).length, count, `Mission 4 ${stage}번째 그림 성냥개비 수`);
const mission5 = svgOf("4-1-u6-t5-10");
assert.equal((mission5.match(/data-u6e-stone=/gu) || []).length, 25, "Mission 5 5×5 표본의 바둑돌 수");
assert.equal((mission5.match(/data-u6e-tone="black"/gu) || []).length, 15, "Mission 5 표본 검은돌 15개");
const mission6 = svgOf("4-1-u6-t5-11");
assert.equal((mission6.match(/data-u6e-hex=/gu) || []).length, 27, "Mission 6 세 그림의 정육각형 수 합");

const promptFragments = new Map([
  ["4-1-u6-t5", "8열까지 만들려면 필요한 성냥개비는 모두 몇 개인가?"],
  ["4-1-u6-t5-2", "처음 그리는 정사각형의 한 변의 길이가 1cm라면, 10번째 그리는 정사각형의 한 변의 길이는 몇 cm인가?"],
  ["4-1-u6-t5-3", "7번째 모양에서 사용된 바둑돌의 개수"],
  ["4-1-u6-t5-4", "6번째에는 바둑돌을 몇 개 놓아야 하는가?"],
  ["4-1-u6-t5-5", "16번째에 놓이는 모양에서 검은색 타일과 흰색 타일은 각각 몇 개인가?"],
  ["4-1-u6-t5-6", "10단계에서 늘어놓은 점의 개수는 모두 몇 개인가?"],
  ["4-1-u6-t5-7", "10번째에 사용한 바둑돌은 모두 몇 개인가?"],
  ["4-1-u6-t5-8", "10층까지 만들려면 필요한 성냥개비는 모두 몇 개인가?"],
  ["4-1-u6-t5-9", "20번째 모양은 몇 개의 성냥개비로 만들어지는가?"],
  ["4-1-u6-t5-10", "바둑돌이 모두 121개일 때, 검은 바둑돌은 몇 개인가?"],
  ["4-1-u6-t5-11", "7번째에 모양에 들어있는 정육각형은 모두 몇 개인가?"]
]);
for (const [id, fragment] of promptFragments) assert.ok(originals[id].prompt.includes(fragment), `${id}: 원문 문장·숫자 조각`);

const css = fs.readFileSync(cssPath, "utf8");
assert.ok(css.includes("@media print") && css.includes('"Noto Serif KR"'), "인쇄 글꼴은 명조");
assert.ok(css.includes(".u6e-concept-head") && css.includes(".u6e-grid-cell"), "개념 상자와 타일 격자 스타일");
assert.ok(!/background\s*:\s*(?:blue|#(?:00f|0000ff))/iu.test(css), "파란 문제 상자 금지");
const bankIndex = fs.readFileSync(bankIndexPath, "utf8");
const advisorIndex = fs.readFileSync(advisorIndexPath, "utf8");
const advisorServer = fs.readFileSync(advisorServerPath, "utf8");
assert.ok(bankIndex.includes(`./source-4-1-simhwa-originals-u6e.css?v=${version}`), "문제은행 CSS 등록 및 버전");
const previousData = bankIndex.indexOf("./source-4-1-simhwa-originals-u6d.js");
const dataIndex = bankIndex.indexOf(`./source-4-1-simhwa-originals-u6e.js?v=${version}`);
const appIndex = bankIndex.indexOf("./app.js?v=");
assert.ok(previousData >= 0 && dataIndex > previousData && appIndex > dataIndex, "u6e 데이터는 u6d 뒤, app.js 앞");
const previousBoard = advisorIndex.indexOf("./boards-o-sim-u6d.js");
const boardIndex = advisorIndex.indexOf(`./boards-o-sim-u6e.js?v=${version}`);
const coreBoard = advisorIndex.indexOf("./board.js?v=");
assert.ok(previousBoard >= 0 && boardIndex > previousBoard && coreBoard > boardIndex, "u6e 판서는 u6d 뒤, board.js 앞");
assert.ok(advisorServer.includes('"/boards-o-sim-u6e.js"'), "어드바이저 정적 허용 목록에 u6e 판서 등록");

const boardContext = { window: { AdvisorBoardKit: { st: (...args) => ({ args }), B: "#35483b" } } };
vm.runInNewContext(fs.readFileSync(boardPath, "utf8"), boardContext, { filename: boardPath });
const boardSpecs = boardContext.window.AdvisorOriginalSpecs;
assert.deepEqual(Object.keys(boardSpecs).sort(), [...ids].sort(), "각 원문 ID마다 판서 등록");
for (const id of ids) assert.equal(typeof boardSpecs[id], "function", `${id}: 판서 spec 누락`);

console.log(`심화 4-1 6단원 u6e 감사 통과: ${ids.length}/${ids.length} ID·독립 계산·원문 그림 구조·판서/등록 확인; answers=${[...expected.values()].join(" | ")}.`);
