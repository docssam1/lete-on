"use strict";

global.window = {};
require("./generators.js");

const inventory = require("./source-inventory/4-1-source-items.json");
const api = window.HSE_GENERATORS;
const generatorKey = "source41AngleThree";
const difficulties = [-1, 0, 1];
const seedsPerDifficulty = 500;
const expectedSourceIds = [
  "4-1-u2-e3-exploration",
  "4-1-u2-e3-example-3-1",
  "4-1-u2-e3-example-3-2",
  "4-1-u2-e3-example-3-3",
  "4-1-u2-e3-example-3-4",
  "4-1-u2-e3-mission-1",
  "4-1-u2-e3-mission-2",
  "4-1-u2-e3-mission-3",
  "4-1-u2-e3-mission-4",
  "4-1-u2-e3-mission-5",
  "4-1-u2-e3-mission-6"
];

// These names are copied from the source41AngleThree evidence emitted by generators.js.
const expectedKinds = [
  "linked-four-polygons-marked-angle-sum",
  "two-corner-halves-center-angle",
  "altitude-bisector-two-angle-sum",
  "crossed-lines-two-angle-sum",
  "inner-path-polygon-marked-angle-sum",
  "three-corner-halves-center-angle",
  "trisected-base-two-apex-angles",
  "zigzag-between-rays-apex-angle",
  "straight-lines-five-target-angle-sum",
  "two-turn-octagon-final-angle",
  "four-crossed-triangles-eight-angle-sum"
];

const failures = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function attribute(tag, name) {
  return tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
}

function firstTag(html, tagName) {
  return String(html).match(new RegExp(`<${tagName}\\b[^>]*>`))?.[0] || "";
}

function countMatches(text, expression) {
  return String(text).match(expression)?.length || 0;
}

function readEvidence(prompt) {
  const tag = prompt.match(/<span hidden data-source41-kind="[^"]+" data-source41-payload="[^"]+" data-source41-expected="[^"]*"><\/span>/)?.[0];
  assert(tag, "독립 검산 자료가 없습니다.");
  const payloadText = attribute(tag, "data-source41-payload");
  const expectedText = attribute(tag, "data-source41-expected");
  assert(payloadText !== undefined && expectedText !== undefined, "검산 자료의 답 또는 조건이 비어 있습니다.");
  return {
    kind: attribute(tag, "data-source41-kind"),
    payload: JSON.parse(decodeURIComponent(payloadText)),
    declared: decodeURIComponent(expectedText)
  };
}

function visibleText(html) {
  return String(html)
    .replace(/<span hidden[\s\S]*?<\/span>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function numberAnswer(value) {
  assert(Number.isFinite(value), "독립 계산 결과가 유한한 수가 아닙니다.");
  assert(Number.isInteger(value), `독립 계산 결과가 정수가 아닙니다: ${value}`);
  return String(value);
}

function independentAnswer(kind, payload) {
  if (kind === "linked-four-polygons-marked-angle-sum") {
    // 2026-12-08 원본 대조: 심화 22쪽 개념탐구 3은 선분으로 이어진 네 도형이며 만나는 점의 각은 표시하지 않는다(1800-360=1440°).
    assert(Array.isArray(payload.sideCounts) && payload.sideCounts.length === 4, "네 다각형의 변 수 자료가 없습니다.");
    const sums = payload.sideCounts.map(sideCount => (sideCount - 2) * 180);
    assert(sums.join(",") === payload.interiorSums.join(","), "네 다각형의 개별 내각합이 다릅니다.");
    return numberAnswer(sums.reduce((sum, value) => sum + value, 0) - 360);
  }
  if (kind === "two-corner-halves-center-angle") {
    return numberAnswer(90 + payload.angleA / 2);
  }
  if (kind === "altitude-bisector-two-angle-sum") {
    const firstTarget = 90 - payload.angleC;
    const secondTarget = 90 - payload.angleB / 2;
    assert(firstTarget === payload.firstTarget && secondTarget === payload.secondTarget, "두 목표각을 각각 다시 계산한 값이 다릅니다.");
    assert(firstTarget + secondTarget === payload.angleA + payload.angleB / 2, "높이와 이등분선의 두 목표각 합 공식이 다릅니다.");
    return numberAnswer(payload.angleA + payload.angleB / 2);
  }
  if (kind === "crossed-lines-two-angle-sum") {
    // 2026-12-08 원본 대조: 심화 22쪽 예제 3-3은 두 선분이 엇갈리는 도형(답지 97°). 예전 기대값 263°는 다른 도형이었다.
    assert(payload.knownSum === payload.givens.reduce((sum, value) => sum + value, 0), "주어진 여섯 각의 합이 다릅니다.");
    assert(payload.alpha > 0 && payload.beta > 0 && payload.alpha + payload.beta === 900 - 180 - payload.knownSum, "각 ㄱ, ㄴ의 크기 자료가 다릅니다.");
    return numberAnswer(900 - 180 - payload.knownSum);
  }
  if (kind === "inner-path-polygon-marked-angle-sum") {
    // 2026-12-08 원본 대조: 심화 22쪽 예제 3-4의 표시한 각의 합은 1080°(답지). 예전 기대값 1620°는 다각형 3개를 따로 더한 문제였다.
    return numberAnswer((payload.outerCount - 2) * 180);
  }
  if (kind === "three-corner-halves-center-angle") {
    // 2026-12-08 원본 대조: 심화 23쪽 Mission 1은 각 ㄱㅇㄷ을 묻는다(60°·차 20°이면 115°). 예전 기대값 120°는 각 ㄴㅇㄷ이었다.
    const angleB = (180 - payload.angleA - payload.difference) / 2;
    const angleC = angleB + payload.difference;
    assert(angleB === payload.angleB && angleC === payload.angleC, "각 ㄴ과 각 ㄷ을 다시 계산한 값이 다릅니다.");
    return numberAnswer(180 - payload.angleA / 2 - angleC / 2);
  }
  if (kind === "trisected-base-two-apex-angles") {
    const partSum = payload.leftPart + payload.rightPart;
    const firstTarget = 3 * partSum;
    const secondTarget = 180 - 2 * partSum;
    assert(partSum === payload.partSum, "세 등분선의 한 조각 합이 다릅니다.");
    assert(firstTarget === payload.firstTarget && secondTarget === payload.secondTarget, "세 등분선의 두 목표각을 다시 계산한 값이 다릅니다.");
    assert(payload.lowerAngle === 180 - partSum, "아래쪽 각과 한 조각 합의 관계가 다릅니다.");
    return `㉠ ${firstTarget}°, ㉡ ${secondTarget}°`;
  }
  if (kind === "zigzag-between-rays-apex-angle") {
    // 2026-12-08 원본 대조: 심화 23쪽 Mission 3은 두 반직선 사이의 꺾인 도형(답지 40°). 예전 기대값 50°는 오각형 바깥각이었다.
    return numberAnswer(720 - (180 - payload.exterior) - payload.second - (360 - payload.third) - payload.fourth - 90);
  }
  if (kind === "straight-lines-five-target-angle-sum") {
    const top = 180 - payload.apex;
    const left = 180 - payload.leftGiven - payload.bottomGiven;
    const right = 180 - payload.rightGiven;
    assert(top === payload.topTargets && left === payload.leftTarget && right === payload.rightTargets, "직선 위 세 묶음의 목표각을 다시 계산한 값이 다릅니다.");
    return numberAnswer(top + left + right);
  }
  if (kind === "two-turn-octagon-final-angle") {
    assert(payload.knownSum === payload.knownAngles.reduce((sum, value) => sum + value, 0), "두 번 꺾인 도형의 주어진 각 합이 다릅니다.");
    return numberAnswer(720 - payload.knownSum);
  }
  if (kind === "four-crossed-triangles-eight-angle-sum") {
    // 2026-11-28 손글씨 대조: 책(심화 p.23 Mission 6)은 주어진 각을 낀 작은 삼각형 두 개에서 꼭짓각 넷의 합이 2×(180-주어진 각)이다.
    // 예전 식 720-(360-주어진 각)은 꼭짓각 넷이 한 점에 모인 그림을 가정한 것이라 책 구조와 다르다.
    const expected = 720 - 2 * (180 - payload.givenAngle);
    assert(expected === 360 + 2 * payload.givenAngle && payload.innerTipSum === 2 * (180 - payload.givenAngle), "네 삼각형의 꼭짓각 계산이 다릅니다.");
    return numberAnswer(expected);
  }
  throw new Error(`알 수 없는 검산 구조 ${kind}입니다.`);
}

function cornerAngle(o, p, q) {
  const d = Math.abs(Math.atan2(p[1] - o[1], p[0] - o[0]) - Math.atan2(q[1] - o[1], q[0] - o[0])) * 180 / Math.PI;
  return d > 180 ? 360 - d : d;
}
const readPoints = text => text.trim().split(/\s+/).map(item => item.split(",").map(Number));
const near = (a, b, tolerance = 1.5) => Math.abs(a - b) <= tolerance;

function auditSvg(prompt, variant) {
  const svg = firstTag(prompt, "svg");
  assert(svg.includes("geometry-diagram"), "도형 SVG가 없습니다.");
  const answerFromDrawing = Number(readEvidence(prompt).declared);
  if (variant === 0) {
    assert(svg.includes("source41-polygon-collection") && svg.includes("is-linked"), "선분으로 이어진 네 도형 그림이 없습니다.");
    const groups = [...prompt.matchAll(/data-side-count="(\d+)" data-points="([^"]+)"/g)].map(match => ({ count: Number(match[1]), points: readPoints(match[2]) }));
    assert(groups.length === 4 && groups.every(group => group.points.length === group.count), "네 도형의 꼭짓점 자료가 다릅니다.");
    assert(countMatches(prompt, /class="source41-corner-arc"/g) === groups.reduce((sum, group) => sum + group.count - 1, 0), "표시한 각의 수가 다릅니다.");
    // 각 도형의 첫 점(만나는 점)을 뺀 각을 좌표에서 더한다.
    const drawn = groups.reduce((total, group) => total + group.points.slice(1).reduce((sum, point, index) => sum + cornerAngle(point, group.points[index], group.points[(index + 2) % group.count]), 0), 0);
    assert(near(drawn, answerFromDrawing, 6), `그림에서 잰 표시각의 합 ${drawn.toFixed(1)}°가 답과 다릅니다.`);
    // 이어 그은 선분이 실제로 만나는 점을 지나는지(세 점이 한 직선) 확인한다.
    const straight = (a, b, c) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / Math.hypot(c[0] - a[0], c[1] - a[1]) < 0.5;
    assert(groups.every((group, index) => { const next = groups[(index + 1) % 4]; return straight(group.points[1], group.points[0], next.points[next.count - 1]) && straight(group.points[1], next.points[0], next.points[next.count - 1]); }), "이어 그은 선분이 곧지 않습니다.");
    return;
  }
  if (variant === 3) {
    assert(svg.includes("source41-concave-octagon"), "두 선분이 엇갈리는 도형이 없습니다.");
    assert((attribute(svg, "data-known-angles") || "").split(",").length === 6, "주어진 각 수가 6개가 아닙니다.");
    assert(countMatches(prompt, /class="source41-given-label/g) === 6, "주어진 각 표시 수가 다릅니다.");
    assert(countMatches(prompt, /data-target-index=/g) === 2 && ["ㄱ", "ㄴ"].every(name => prompt.includes(`>${name}</text>`)), "각 ㄱ, ㄴ 표시가 없습니다.");
    const points = readPoints(prompt.match(/<polygon points="([^"]+)"/)[1]);
    const angle = index => cornerAngle(points[index], points[(index + 7) % 8], points[(index + 1) % 8]);
    const givens = attribute(svg, "data-known-angles").split(",").map(Number);
    assert(points.length === 8 && givens.every((value, index) => near(angle(index), value)), "그림의 주어진 각이 지문 수와 다릅니다.");
    assert(near(angle(6) + angle(7), answerFromDrawing), "그림의 각 ㄱ+각 ㄴ이 답과 다릅니다.");
    return;
  }
  if (variant === 4) {
    assert(svg.includes("source41-polygon-collection") && svg.includes("is-inner-path"), "안쪽 선으로 닫은 도형이 없습니다.");
    const points = readPoints(prompt.match(/<polygon points="([^"]+)"/)[1]);
    assert(points.length === Number(attribute(svg, "data-outer-count")) + 4, "꼭짓점 수가 다릅니다.");
    assert(countMatches(prompt, /class="source41-corner-arc"/g) === points.length, "표시한 각의 수가 다릅니다.");
    const drawn = points.reduce((sum, point, index) => sum + cornerAngle(point, points[(index + points.length - 1) % points.length], points[(index + 1) % points.length]), 0);
    assert(near(drawn, answerFromDrawing, 4), `그림에서 잰 표시각의 합 ${drawn.toFixed(1)}°가 답과 다릅니다.`);
    return;
  }
  if (variant === 1 || variant === 5) {
    assert(svg.includes("source41-triangle-bisectors"), "삼각형 각의 이등분선 그림이 없습니다.");
    const expectedCount = variant === 1 ? 2 : 3;
    assert(attribute(svg, "data-bisector-count") === String(expectedCount), "이등분선 수 표시가 다릅니다.");
    assert(countMatches(prompt, /data-bisector="[ABC]"/g) === expectedCount, "그림의 이등분선 수가 다릅니다.");
    assert(countMatches(prompt, /source41-equal-angle-mark/g) >= expectedCount, "이등분 표시가 부족합니다.");
    // 원본 Mission 1(variant 5) 그림에는 ㉠ 표시가 없고 점 이름 ㄱ·ㄴ·ㄷ·ㅇ만 있다.
    assert(countMatches(prompt, /class="source41-target-label/g) === (variant === 1 ? 1 : 0), "목표각 표시 수가 원본과 다릅니다.");
    if (variant === 5) assert(["ㄱ", "ㄴ", "ㄷ", "ㅇ"].every(name => prompt.includes(`>${name}</text>`)), "점 이름 ㄱ·ㄴ·ㄷ·ㅇ이 그림에 없습니다.");
    return;
  }
  if (variant === 2) {
    assert(svg.includes("source41-altitude-bisector"), "높이와 이등분선 그림이 없습니다.");
    assert(countMatches(prompt, /data-altitude="1"/g) === 1, "높이 표시가 없습니다.");
    assert(countMatches(prompt, /data-bisector="B"/g) === 1, "각의 이등분선 표시가 없습니다.");
    assert(countMatches(prompt, /source41-right-angle-mark/g) === 1, "직각 표시가 없습니다.");
    assert(countMatches(prompt, /class="source41-target-label/g) === 2, "두 목표각 표시가 아닙니다.");
    return;
  }
  if (variant === 6) {
    assert(svg.includes("source41-trisected-triangle"), "세 등분선 삼각형 그림이 없습니다.");
    assert(attribute(svg, "data-left-part") && attribute(svg, "data-right-part") && attribute(svg, "data-lower-angle"), "세 등분선 그림의 수 자료가 없습니다.");
    assert(countMatches(prompt, /source41-equal-angle-mark/g) === 6, "왼쪽·오른쪽 세 등분 표시 수가 6개가 아닙니다.");
    assert(countMatches(prompt, /class="source41-target-label/g) === 2, "세 등분선 목표각 표시 수가 2개가 아닙니다.");
    return;
  }
  if (variant === 7) {
    assert(svg.includes("source41-exterior-polygon") && svg.includes("is-zigzag"), "두 반직선 사이의 꺾인 도형이 없습니다.");
    assert(countMatches(prompt, /data-given=/g) === 4 && countMatches(prompt, /data-apex="1"/g) === 1, "각 표시 수가 다릅니다.");
    assert(countMatches(prompt, /source41-right-angle-mark/g) === 1, "직각 표시가 없습니다.");
    const [apex, p1, p2, p3, p4, p5] = readPoints(attribute(svg, "data-zigzag-points"));
    const { payload } = readEvidence(prompt);
    const base = [p1[0] + (p1[0] - apex[0]), p1[1] + (p1[1] - apex[1])];
    assert(near(cornerAngle(apex, p1, p5), answerFromDrawing), "그림의 각 ㉠이 답과 다릅니다.");
    assert(near(cornerAngle(p1, base, p2), payload.exterior) && near(cornerAngle(p2, p1, p3), payload.second) && near(cornerAngle(p3, p2, p4), payload.third) && near(cornerAngle(p4, p3, p5), payload.fourth) && near(cornerAngle(p5, p4, apex), 90), "그림의 각이 지문 수와 다릅니다.");
    return;
  }
  if (variant === 8) {
    assert(svg.includes("source41-five-target"), "다섯 목표각 그림이 없습니다.");
    assert((attribute(svg, "data-givens") || "").split(",").length === 4, "다섯 목표각의 주어진 수가 4개가 아닙니다.");
    assert(countMatches(prompt, /data-target-index=/g) === 5, "다섯 목표각 표시 수가 5개가 아닙니다.");
    return;
  }
  if (variant === 9) {
    assert(svg.includes("source41-two-turn-octagon"), "두 번 꺾인 팔각형 그림이 없습니다.");
    assert((attribute(svg, "data-known-angles") || "").split(",").length === 7, "두 번 꺾인 도형의 주어진 각 수가 7개가 아닙니다.");
    assert(countMatches(prompt, /data-known-index=/g) === 7, "두 번 꺾인 도형의 주어진 각 표시 수가 7개가 아닙니다.");
    assert(countMatches(prompt, /class="source41-target-label/g) === 1, "두 번 꺾인 도형 목표각 표시가 하나가 아닙니다.");
    return;
  }
  assert(variant === 10, `알 수 없는 도형 분기 ${variant}입니다.`);
  assert(svg.includes("source41-four-triangle-cross"), "네 삼각형 교차 그림이 없습니다.");
  assert(attribute(svg, "data-target-count") === "8", "네 삼각형의 목표각 수가 8개가 아닙니다.");
  assert(countMatches(prompt, /data-triangle=/g) === 4, "네 삼각형 수가 4개가 아닙니다.");
  assert(countMatches(prompt, /data-target-index=/g) === 8, "네 삼각형 바깥 목표각 표시 수가 8개가 아닙니다.");
}

function auditSourceAnchors() {
  const fixed = [
    [6, 3, 4, 5].reduce((sum, sideCount) => sum + (sideCount - 2) * 180, 0) - 360,
    90 + 72 / 2,
    87 + 46 / 2,
    900 - 180 - 623,
    (8 - 2) * 180,
    180 - 60 / 2 - ((180 - 60 - 20) / 2 + 20) / 2,
    "㉠ 120°, ㉡ 100°",
    720 - (180 - 60) - 100 - (360 - 70) - 80 - 90,
    (180 - 46) + (180 - 95 - 20) + (180 - 82),
    720 - (110 + 136 + 124 + 95 + 130 + 22 + 55),
    720 - 2 * (180 - 40)
  ];
  // Mission 6 기준값은 책 그림 구조(40°를 낀 작은 삼각형 두 개)로 다시 계산해 400°에서 440°로 바꿨다(2026-11-28).
  // 2026-12-08 본책 22·23쪽 대조로 개념탐구 3(1800→1440), 예제 3-3(263→97), 예제 3-4(1620→1080), Mission 3(50→40)을 원본 값으로 바꿨다.
  const expected = [1440, 126, 110, 97, 1080, 115, "㉠ 120°, ㉡ 100°", 40, 297, 48, 440];
  fixed.forEach((value, index) => check(value === expected[index], `원문 고정 기준 ${index}번이 ${value}로 계산되었습니다.`));

  const example32A = 87;
  const example32B = 46;
  const example32C = 180 - example32A - example32B;
  const firstTarget = 90 - example32C;
  const secondTarget = 90 - example32B / 2;
  check(firstTarget + secondTarget === 110 && example32A + example32B / 2 === 110, "예제 3-2의 개별 목표각 재검산이 110°가 아닙니다.");
  check(3 * (20 + 20) === 120 && 180 - 2 * (20 + 20) === 100, "Mission 2의 두 목표각 재검산이 다릅니다.");
  check(720 - 2 * (180 - 40) === 440 && (180 - 40) * 2 === 280, "Mission 6의 꼭짓각 재검산이 440°가 아닙니다.");
}

auditSourceAnchors();

const sourceItems = inventory.items.filter(item => Number(item.unit) === 2 && Number(item.exploration) === 3);
check(sourceItems.length === 11, `원문 목록 항목 수가 11개가 아닙니다: ${sourceItems.length}`);
check(sourceItems.map(item => item.sourceItemId).join("|") === expectedSourceIds.join("|"), "variant 0..10과 원문 목록 순서가 다릅니다.");
check(new Set(sourceItems.map(item => item.typeLabel)).size === 11, "11개 원문 항목의 유형명이 서로 다르지 않습니다.");
check(api.names.includes(generatorKey), `${generatorKey} 생성기가 등록되지 않았습니다.`);

const promptSets = Array.from({ length: 11 }, () => difficulties.map(() => new Set()));
const complexitySums = Array.from({ length: 11 }, () => difficulties.map(() => 0));
const kindOwners = new Map();
let generatedCount = 0;

for (let variant = 0; variant < 11; variant += 1) {
  const type = { id: expectedSourceIds[variant], name: sourceItems[variant]?.typeLabel || expectedSourceIds[variant], generatorKey, variant };
  for (let difficultyIndex = 0; difficultyIndex < difficulties.length; difficultyIndex += 1) {
    const difficulty = difficulties[difficultyIndex];
    for (let seed = 1; seed <= seedsPerDifficulty; seed += 1) {
      const context = `variant ${variant} / 난이도 ${difficulty} / 시드 ${seed}`;
      try {
        const generated = api.generate(type, 0, difficulty, seed, variant);
        assert(generated?.generator === generatorKey, "다른 생성기가 호출되었습니다.");
        assert(Boolean(generated.prompt && generated.answer !== "" && generated.solution), "문제·정답·풀이가 비었습니다.");
        const visible = visibleText(`${generated.prompt} ${generated.answer} ${generated.solution}`);
        assert(!/undefined|null|NaN|Infinity/.test(visible), "깨진 계산값이 보입니다.");
        for (const term of [/순열/, /조합/, /방정식/, /미지수/, /삼각함수/, /라디안/, /보각/, /맞꼭지각/]) {
          assert(!term.test(visible), `학생용으로 어려운 표현 ${term}이 보입니다.`);
        }

        const evidence = readEvidence(generated.prompt);
        assert(evidence.kind === expectedKinds[variant], `분기 구조가 ${evidence.kind}로 바뀌었습니다.`);
        assert(evidence.payload.variant === variant && evidence.payload.level === difficulty + 1, "variant 또는 난이도 자료가 다릅니다.");
        assert(Number.isFinite(evidence.payload.complexity), "난이도 자료가 없습니다.");
        const owner = kindOwners.get(evidence.kind);
        assert(owner === undefined || owner === variant, `검산 구조 ${evidence.kind}가 둘 이상의 원문 항목에 쓰였습니다.`);
        kindOwners.set(evidence.kind, variant);

        auditSvg(generated.prompt, variant);
        const independent = independentAnswer(evidence.kind, evidence.payload);
        assert(independent === evidence.declared, `생성기 선언 답 ${evidence.declared}과 독립 답 ${independent}이 다릅니다.`);
        assert(independent === String(generated.answer), `표시 답 ${generated.answer}과 독립 답 ${independent}이 다릅니다.`);
        if (variant === 6) {
          assert(generated.solution.includes(`${evidence.payload.firstTarget}°`) && generated.solution.includes(`${evidence.payload.secondTarget}°`), "풀이에 두 목표각의 최종 값이 없습니다.");
        } else {
          assert(generated.solution.includes(String(generated.answer)), "풀이에 최종 답이 없습니다.");
        }
        assert(visibleText(generated.solution).length >= 50, "풀이 단계가 너무 짧습니다.");

        promptSets[variant][difficultyIndex].add(generated.prompt);
        complexitySums[variant][difficultyIndex] += evidence.payload.complexity;
        generatedCount += 1;
      } catch (error) {
        failures.push(`${context}: ${error.message}`);
      }
    }
  }
}

for (let variant = 0; variant < 11; variant += 1) {
  for (let difficultyIndex = 0; difficultyIndex < difficulties.length; difficultyIndex += 1) {
    check(promptSets[variant][difficultyIndex].size >= 10, `variant ${variant} / 난이도 ${difficulties[difficultyIndex]}: 문제 다양성이 ${promptSets[variant][difficultyIndex].size}개뿐입니다.`);
  }
  const averages = complexitySums[variant].map(sum => sum / seedsPerDifficulty);
  check(averages[0] < averages[1] && averages[1] < averages[2], `variant ${variant}: 난이도별 복잡도가 증가하지 않습니다 (${averages.map(value => value.toFixed(1)).join(", ")}).`);
}

check(kindOwners.size === 11, `서로 식별되는 원문 검산 구조가 11개가 아닙니다: ${kindOwners.size}`);
check(generatedCount === 11 * difficulties.length * seedsPerDifficulty, `생성 검산 횟수가 ${generatedCount}회입니다.`);

if (failures.length) {
  console.error(`4-1 각도 개념탐구 3 전용 감사 실패: ${failures.length}건`);
  console.error(failures.slice(0, 120).join("\n"));
  process.exit(1);
}

console.log(`4-1 각도 개념탐구 3 전용 감사 통과: 원문 11항목 · 11구조 · ${generatedCount.toLocaleString()}회 독립 검산 · 정답/풀이/단일 계산/가시성 확인`);
console.log("원문 기준 답: 1440° · 126° · 110° · 97° · 1080° · 115° · ㉠ 120°·㉡ 100° · 40° · 297° · 48° · 440°");
