"use strict";
// 일품 4-1 각 그리기 유사문항 검사: 그림 좌표에서 각도를 다시 재어 글에 적힌 각도와 맞는지,
// 그림이 viewBox 안에 있는지, 글자에 테두리가 생기지 않는지, 원문과 같은 문제·답이 없는지 본다.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

global.window = global;
global.HSE_ILPUM_41_ADDITIONAL = [
  { page: 106, label: "확인학습 2번" }, { page: 106, label: "확인학습 4번" }, { page: 106, label: "확인학습 8번" },
  { page: 19, label: "Mission 2" }, { page: 18, label: "예제 1-1" }
];
// eslint-disable-next-line no-eval
eval(fs.readFileSync(path.join(__dirname, "source-4-1-ilpum-angle-draw-similar.js"), "utf8"));
const api = window.HSE_ILPUM_41_ANGLE_DRAW;
assert.ok(api, "HSE_ILPUM_41_ANGLE_DRAW 없음");

const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };

function segments(svg, role) {
  return [...svg.matchAll(new RegExp(`<path data-role="${role}" d="M([-\\d.]+) ([-\\d.]+)L([-\\d.]+) ([-\\d.]+)"`, "g"))]
    .map(match => ({ a: [Number(match[1]), Number(match[2])], b: [Number(match[3]), Number(match[4])] }));
}
const direction = (from, to) => Math.atan2(from[1] - to[1], to[0] - from[0]) * 180 / Math.PI;
function between(a, b) { const d = Math.abs(((a - b) % 360 + 360) % 360); return d > 180 ? 360 - d : d; }
const near = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.6;
function viewBoxOf(svg) { const m = svg.match(/viewBox="0 0 (\d+) (\d+)"/); return [Number(m[1]), Number(m[2])]; }
function allPoints(svg) {
  // 직선(M·L)의 좌표와 호(A)의 끝점만 읽는다(호의 반지름·플래그는 좌표가 아니다)
  const points = [];
  for (const [, d] of svg.matchAll(/ d="([^"]+)"/g)) {
    for (const [, command, body] of d.matchAll(/([MLA])([^MLA]*)/g)) {
      const n = (body.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
      if (command === "A") points.push([n[5], n[6]]); else points.push([n[0], n[1]]);
    }
  }
  return points;
}
function checkFrame(name, svg) {
  const [w, h] = viewBoxOf(svg);
  allPoints(svg).forEach(([x, y]) => check(x >= 3 && x <= w - 3 && y >= 3 && y <= h - 3, `${name}: 점 (${x}, ${y})이 그림 밖`));
  check(/<g fill="none" stroke="#222"[^>]*>/.test(svg) && /<g fill="#222" stroke="none" font-weight="400">/.test(svg), `${name}: 선·글자 그룹이 나뉘지 않음`);
  check(!/<svg[^>]*(?:stroke=|fill=)/.test(svg), `${name}: svg 맨 위에 stroke/fill`);
}
const sizeOf = text => Number((text.match(/(\d+)°/) || [])[1]);
// 글에 적힌 「그릴 각」: 확인학습 2번·예제 1-1은 문제 그림의 제목 글자, 4번·Mission 2는 답/풀이, 점판은 예각 45°·둔각 135°
function expectedSize(key, variant, index) {
  if (key.endsWith("확인학습 8번")) return index === 0 ? 45 : 135;
  if (key.endsWith("확인학습 2번")) return Number((variant.prompt.match(new RegExp(`\\(${index + 1}\\) (\\d+)°`)) || [])[1]);
  if (key.endsWith("예제 1-1")) return Number((variant.prompt.match(/\(2\) (\d+)°/) || [])[1]);
  return sizeOf(/\d+°/.test(variant.answer) ? variant.answer : variant.solution);
}

for (const [key, pool] of Object.entries(api.variants)) {
  check(pool.length >= 3, `${key}: 유사문항 ${pool.length}개(3개 이상)`);
  const seen = new Set();
  pool.forEach((variant, index) => {
    const name = `${key} #${index + 1}`;
    check(variant.prompt && variant.answer && variant.solution && variant.answerVisual, `${name}: 필드 빠짐`);
    const signature = `${variant.prompt}|${variant.answer}`;
    check(!seen.has(signature), `${name}: 같은 사례 중복`);
    seen.add(signature);
    const promptSvg = variant.prompt.match(/<svg[\s\S]*<\/svg>/)[0];
    checkFrame(`${name} 문제`, promptSvg);
    checkFrame(`${name} 정답`, variant.answerVisual);
    check(!/data-role="ray"/.test(promptSvg), `${name}: 문제 그림에 정답 반직선이 들어 있음`);
    check(/data-role="ray"/.test(variant.answerVisual), `${name}: 정답 그림에 반직선 없음`);
    const segsA = segments(variant.answerVisual, "seg"), raysA = segments(variant.answerVisual, "ray");
    check(segsA.length === raysA.length && segsA.length > 0, `${name}: 선분·반직선 개수가 다름`);
    segsA.forEach((seg, i) => {
      const ray = raysA[i]; if (!ray) return;
      const vertexIsA = near(seg.a, ray.a), vertexIsB = near(seg.b, ray.a);
      check(vertexIsA || vertexIsB, `${name}: 반직선이 선분 끝점에서 시작하지 않음`);
      const vertex = ray.a, far = vertexIsA ? seg.b : seg.a;
      const measured = between(direction(vertex, far), direction(vertex, ray.b));
      const expected = expectedSize(key, variant, i);
      check(Math.abs(measured - expected) < 0.8, `${name}: 정답 그림에서 잰 각 ${measured.toFixed(1)}° ≠ 글의 ${expected}°`);
    });
    if (!key.endsWith("확인학습 8번") && !key.endsWith("확인학습 2번")) {
      const [a, b] = [segments(promptSvg, "src-a")[0], segments(promptSvg, "src-b")[0]];
      check(a && b && near(a.a, b.a), `${name}: 보기 각의 꼭짓점이 어긋남`);
      if (a && b) {
        const measured = between(direction(a.a, a.b), direction(b.a, b.b));
        const stated = key.endsWith("예제 1-1") ? Number((variant.answer.match(/약 (\d+)°/) || [])[1]) : sizeOf(variant.answer.match(/\d+°/) ? variant.answer : variant.solution);
        check(Math.abs(measured - stated) < 0.8, `${name}: 보기 각을 잰 값 ${measured.toFixed(1)}° ≠ 답의 ${stated}°`);
      }
    }
  });
}
// 같은 구조의 두 사례가 같은 각도·같은 위치로 겹치지 않는다(원문 값 포함)
const originalAngles = { "106:확인학습 4번": 80, "19:Mission 2": 100 };
for (const [key, angle] of Object.entries(originalAngles)) {
  api.variants[key].forEach((variant, index) => check(sizeOf(variant.answer.match(/\d+°/) ? variant.answer : variant.solution) !== angle, `${key} #${index + 1}: 원문과 같은 각 ${angle}°`));
}
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
console.log(`각 그리기 유사문항 검사 통과: ${Object.entries(api.variants).map(([k, v]) => `${k} ${v.length}개`).join(", ")}`);
