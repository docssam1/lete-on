"use strict";
// 일품 4-1 단원 4 뒤집기 그리기 유사문항 검사.
// 문제 글에서 방향·횟수를 읽어 정답 모양을 따로 계산하고, 정답 그림의 좌표와 같은지 본다.
const fs = require("node:fs");
const path = require("node:path");

global.window = global;
const items = [
  { page: 57, label: "Mission 1" }, { page: 57, label: "Mission 2" }, { page: 57, label: "Mission 5" },
  { page: 142, label: "확인학습 36번" }, { page: 54, label: "예제 1-4" }
];
global.HSE_ILPUM_41_ADDITIONAL = items.slice(0, 3).map(item => ({ ...item }));
global.HSE_ILPUM_41_FIXED = [{ ...items[3] }];
global.HSE_ILPUM_41_SOLVED = [{ ...items[4] }];
// eslint-disable-next-line no-eval
eval(fs.readFileSync(path.join(__dirname, "source-4-1-ilpum-flip-draw-similar.js"), "utf8"));
const api = window.HSE_ILPUM_41_FLIP_DRAW;

const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };
const numerals = { 다섯: 5, 여섯: 6, 일곱: 7, 여덟: 8, 아홉: 9, 열한: 11 };
const axisOf = word => /위|아래/.test(word) ? "V" : "H";
const flipPoint = (axis, [x, y]) => axis === "H" ? [5 - x, y] : [x, 5 - y];
const flipCell = (axis, [row, column]) => axis === "H" ? [row, 4 - column] : [4 - row, column];

function polygon(svg, board) {
  const match = svg.match(new RegExp(`<polygon data-role="outline" data-board="${board}" points="([^"]+)"`));
  if (!match) return null;
  const step = /viewBox="0 0 223 122"/.test(svg) ? 18 : 16;
  return match[1].trim().split(/\s+/).map(pair => pair.split(",").map(value => Number(value) / step));
}
function cells(svg, board) {
  return [...svg.matchAll(new RegExp(`<rect data-role="cell" data-board="${board}" x="(\\d+)" y="(\\d+)"`, "g"))].map(m => [Number(m[2]) / 16, Number(m[1]) / 16]);
}
const sortKey = list => list.map(item => item.join(",")).sort().join("|");
function crosses([a, b], [c, d]) {
  const orient = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
  return orient(a, b, c) !== orient(a, b, d) && orient(c, d, a) !== orient(c, d, b);
}
function simple(points) {
  const edges = points.map((point, i) => [point, points[(i + 1) % points.length]]);
  for (let i = 0; i < edges.length; i += 1) for (let j = i + 2; j < edges.length; j += 1) {
    if (i === 0 && j === edges.length - 1) continue;
    if (crosses(edges[i], edges[j])) return false;
  }
  return true;
}
function frame(name, svg) {
  const [w, h] = svg.match(/viewBox="0 0 (\d+) (\d+)"/).slice(1).map(Number);
  check(!/<svg[^>]*(?:stroke=|fill=)/.test(svg), `${name}: svg 맨 위에 stroke/fill`);
  check(/<g fill="#222" stroke="none" font-weight="400"[^>]*>/.test(svg), `${name}: 글자 그룹(stroke none)이 없음`);
  for (const [, d] of svg.matchAll(/ d="([^"]+)"/g)) for (const [, x, y] of d.matchAll(/(?:^|[A-Za-z])(-?\d+(?:\.\d+)?)[ ,](-?\d+(?:\.\d+)?)/g)) check(Number(x) <= w && Number(y) <= h, `${name}: 점 (${x}, ${y})이 그림 밖`);
}
const svgOf = html => html.match(/<svg[\s\S]*<\/svg>/)[0];

for (const [key, pool] of Object.entries(api.variants)) {
  check(pool.length >= 3, `${key}: 유사문항 ${pool.length}개`);
  const seen = new Set();
  pool.forEach((variant, index) => {
    const name = `${key} #${index + 1}`;
    check(variant.prompt && variant.answer && variant.solution && variant.answerVisual, `${name}: 필드 빠짐`);
    check(!seen.has(variant.prompt), `${name}: 같은 사례 중복`); seen.add(variant.prompt);
    const promptSvg = svgOf(variant.prompt), answerSvg = svgOf(variant.answerVisual);
    frame(`${name} 문제`, promptSvg); frame(`${name} 정답`, answerSvg);
    check(!/data-role="outline" data-board="answer"|data-role="cell" data-board="answer"|data-stamp-answer|data-role="stamp"/.test(promptSvg), `${name}: 문제 그림에 정답이 들어 있음`);

    if (key === "57:Mission 1" || key === "57:Mission 5") {
      let axis, count;
      if (key === "57:Mission 1") { const m = variant.prompt.match(/왼쪽 도형을 (\S+)으로 (\S+) 번/); axis = axisOf(m[1]); count = numerals[m[2]]; }
      else { const m = variant.prompt.match(/도형을 (\S+) (\d+)번 뒤집은 뒤 (\S+) (\d+)번/); axis = axisOf(m[1]); check(axisOf(m[1]) === axisOf(m[3]), `${name}: 두 방향의 축이 다름`); count = Number(m[2]) + Number(m[4]); }
      const given = polygon(promptSvg, "given"), answer = polygon(answerSvg, "answer");
      check(given && answer, `${name}: 도형 없음`); if (!given || !answer) return;
      check(given.every(([x, y]) => x >= 0 && x <= 5 && y >= 0 && y <= 5) && simple(given), `${name}: 도형이 모눈 밖이거나 꼬임`);
      const expected = count % 2 ? given.map(point => flipPoint(axis, point)) : given;
      check(sortKey(answer) === sortKey(expected), `${name}: 정답 그림 ${sortKey(answer)} ≠ 기대 ${sortKey(expected)}`);
      if (count % 2) check(sortKey(expected) !== sortKey(given), `${name}: 뒤집어도 같은 모양`);
      check(polygon(answerSvg, "given") && sortKey(polygon(answerSvg, "given")) === sortKey(given), `${name}: 정답 그림의 처음 모양이 문제와 다름`);
    }
    if (key === "57:Mission 2") {
      const m = variant.prompt.match(/어떤 도형을 (\S+)으로 (\S+) 번/), axis = axisOf(m[1]), count = numerals[m[2]];
      const given = cells(promptSvg, "given"), answer = cells(answerSvg, "answer");
      check(given.length > 0 && answer.length === given.length, `${name}: 칠한 칸 수가 다름`);
      check(given.every(([r, c]) => r >= 0 && r < 5 && c >= 0 && c < 5), `${name}: 칸이 모눈 밖`);
      const expected = count % 2 ? given.map(cell => flipCell(axis, cell)) : given;
      check(sortKey(answer) === sortKey(expected), `${name}: 정답 칸 ${sortKey(answer)} ≠ 기대 ${sortKey(expected)}`);
      if (count % 2) check(sortKey(expected) !== sortKey(given), `${name}: 뒤집어도 같은 모양`);
      check(sortKey(cells(answerSvg, "given")) === sortKey(given), `${name}: 정답 그림의 움직인 모양이 문제와 다름`);
    }
    if (key === "142:확인학습 36번") {
      const m = variant.prompt.match(/어떤 도형을 (\S+)으로 뒤집어야 하는데 잘못하여 (\S+)으로 뒤집었습니다/);
      check(m && axisOf(m[1]) !== axisOf(m[2]), `${name}: 바른 방향과 잘못한 방향의 축이 같음`);
      const given = polygon(promptSvg, "given"), answer = polygon(answerSvg, "answer");
      check(given && simple(given) && given.every(([x, y]) => x >= 0 && x <= 5 && y >= 0 && y <= 5), `${name}: 도형 오류`);
      const expected = given.map(([x, y]) => [5 - x, 5 - y]);
      check(answer && sortKey(answer) === sortKey(expected), `${name}: 정답이 180° 회전과 다름`);
      check(sortKey(expected) !== sortKey(given), `${name}: 회전해도 같은 모양`);
    }
    if (key === "54:예제 1-4") {
      const printedRight = /오른쪽과 같은 글자/.test(variant.prompt);
      check(printedRight === /왼쪽에 그리세요/.test(variant.prompt), `${name}: 찍힌 쪽과 그릴 쪽이 어긋남`);
      const shift = Number((answerSvg.match(/data-stamp-answer transform="translate\((\d+) 6\) scale\(-1 1\)"/) || [])[1]);
      check(shift === (printedRight ? 93 : 204), `${name}: 도장 반사 위치 ${shift}`);
      const printed = answerSvg.match(/<g transform="translate\((\d+) 6\)"><g data-role="print">/);
      check(printed && Number(printed[1]) === (printedRight ? 117 : 6), `${name}: 찍힌 글자 위치`);
      check(/data-stamp-answer/.test(answerSvg) && (answerSvg.match(/data-role="print"/g) || []).length === 2, `${name}: 정답 그림에 찍은 글자와 새긴 글자가 둘 다 없음`);
    }
  });
}
// 원문과 같은 값이 없다
const orig = { m1: "1,1|4,0|5,5|1,3", m5: "1,0|4,3|1,4" };
api.cases.mission1Cases.forEach(c => check(sortKey(c.outline) !== sortKey(orig.m1.split("|").map(p => p.split(",").map(Number))), "Mission 1: 원문 도형과 같음"));
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
console.log(`뒤집기 그리기 유사문항 검사 통과: ${Object.entries(api.variants).map(([k, v]) => `${k} ${v.length}개`).join(", ")}`);
