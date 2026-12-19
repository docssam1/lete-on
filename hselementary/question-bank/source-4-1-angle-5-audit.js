"use strict";

global.window = {};
require("./figure-kit.js");
require("./generators.js");
require("./source-inventory-4-1.js");

const inventory = require("./source-inventory/4-1-source-items.json");
const nativeMappings = require("./source-inventory/4-1-native-generators.json").mappings;
const api = window.HSE_GENERATORS;
const runtimeInventory = window.HSE_SOURCE_INVENTORY_41;
const generatorKey = "source41AngleFive";
const difficulties = [-1, 0, 1];
const seedsPerDifficulty = 500;

const sourceItems = [
  ["4-1-u2-e5-exploration", 0, false, "두 번 접은 직사각형을 펼쳐 접은 선 사이의 각 구하기"],
  ["4-1-u2-e5-example-5-1", 1, true, "겹친 두 직각삼각형에서 한 직각 안의 빈 각 구하기"],
  ["4-1-u2-e5-example-5-2", 2, false, "직각삼각형을 한 꼭짓점에서 돌린 뒤 벌어진 각 구하기"],
  ["4-1-u2-e5-example-5-3", 3, false, "삼각형을 접어 생긴 두 각의 차 구하기"],
  ["4-1-u2-e5-example-5-4", 4, false, "정사각형을 접었을 때 한 꼭짓점의 큰 각 구하기"],
  ["4-1-u2-e5-mission-1", 5, false, "겹친 두 직각삼각형의 바깥각으로 위쪽 각 구하기"],
  ["4-1-u2-e5-mission-2", 6, false, "두 삼각형의 비스듬한 선 사이의 큰 각 구하기"],
  ["4-1-u2-e5-mission-3", 7, false, "직각삼각형의 한 꼭짓점을 고정해 돌린 각 구하기"],
  ["4-1-u2-e5-mission-4", 8, true, "삼각형을 접은 선과 늘인 선에서 두 각의 합 구하기"],
  ["4-1-u2-e5-mission-5", 9, false, "직사각형의 양쪽을 접어 생긴 두 모서리각의 합 구하기"],
  ["4-1-u2-e5-mission-6", 10, false, "직사각형을 두 번 접어 겹친 선 사이의 각 구하기"]
];

const expectedKinds = new Map([
  [0, "two-fold-rectangle-crease-angle"],
  [2, "rotated-right-triangle-opening"],
  [3, "folded-triangle-two-angle-difference"],
  [4, "folded-square-reflex-angle"],
  [5, "overlapping-right-triangles-upper-angle"],
  [6, "two-triangle-slope-exterior-angle"],
  [7, "rotated-right-triangle-turn"],
  [9, "double-side-rectangle-fold-sum"],
  [10, "twice-folded-rectangle-center-angle"]
]);

const safeVariants = [...expectedKinds.keys()];
const lockedVariants = [1, 8];
const failures = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function attribute(tag, name) {
  return String(tag).match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
}

function tags(html, tagName) {
  return String(html).match(new RegExp(`<${tagName}\\b[^>]*>`, "g")) || [];
}

function pointDistance(first, second) {
  return Math.hypot(first[0] - second[0], first[1] - second[1]);
}

function pointsAttribute(tag) {
  return (attribute(tag, "points") || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(pair => pair.split(",").map(Number));
}

function polygonArea(points) {
  if (points.length < 3 || points.some(point => point.length !== 2 || point.some(value => !Number.isFinite(value)))) return 0;
  return Math.abs(points.reduce((sum, point, index) => {
    const next = points[(index + 1) % points.length];
    return sum + point[0] * next[1] - next[0] * point[1];
  }, 0)) / 2;
}

function rectanglePoints(tag) {
  const x = Number(attribute(tag, "x"));
  const y = Number(attribute(tag, "y"));
  const width = Number(attribute(tag, "width"));
  const height = Number(attribute(tag, "height"));
  if (![x, y, width, height].every(Number.isFinite) || width <= 0 || height <= 0) return [];
  return [[x, y], [x + width, y], [x + width, y + height], [x, y + height]];
}

function shapePolygons(fullSvg) {
  return [
    ...tags(fullSvg, "polygon").map(tag => ({ tag, points: pointsAttribute(tag) })),
    ...tags(fullSvg, "rect").map(tag => ({ tag, points: rectanglePoints(tag) }))
  ].filter(shape => shape.points.length >= 3);
}

function shapeSegments(fullSvg) {
  const segments = [];
  for (const tag of tags(fullSvg, "line")) {
    const points = [[Number(attribute(tag, "x1")), Number(attribute(tag, "y1"))], [Number(attribute(tag, "x2")), Number(attribute(tag, "y2"))]];
    if (points.every(point => point.every(Number.isFinite))) segments.push(points);
  }
  for (const shape of shapePolygons(fullSvg)) {
    for (let index = 0; index < shape.points.length; index += 1) segments.push([shape.points[index], shape.points[(index + 1) % shape.points.length]]);
  }
  return segments;
}

function pointOnSegment(point, segment, tolerance = 1.2) {
  const [start, end] = segment;
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const lengthSquared = dx * dx + dy * dy;
  if (lengthSquared === 0) return false;
  const position = Math.max(0, Math.min(1, ((point[0] - start[0]) * dx + (point[1] - start[1]) * dy) / lengthSquared));
  return pointDistance(point, [start[0] + position * dx, start[1] + position * dy]) <= tolerance;
}

function segmentAngle(segment) {
  const [start, end] = segment;
  return normalizeAngle(Math.atan2(-(end[1] - start[1]), end[0] - start[0]) * 180 / Math.PI);
}

function lineAngleDistance(first, second) {
  const difference = angleDistance(first, second);
  return Math.min(difference, Math.abs(180 - difference));
}

function pointInPolygon(point, polygon) {
  let inside = false;
  for (let first = 0, second = polygon.length - 1; first < polygon.length; second = first, first += 1) {
    const [firstX, firstY] = polygon[first];
    const [secondX, secondY] = polygon[second];
    if (pointOnSegment(point, [[firstX, firstY], [secondX, secondY]], 0.8)) return true;
    const crosses = (firstY > point[1]) !== (secondY > point[1])
      && point[0] < (secondX - firstX) * (point[1] - firstY) / (secondY - firstY) + firstX;
    if (crosses) inside = !inside;
  }
  return inside;
}

function rightMarkGeometry(tag) {
  const values = (attribute(tag, "d") || "").match(/-?\d+(?:\.\d+)?/g)?.map(Number) || [];
  assert(values.length === 6, "직각 표시의 좌표를 읽을 수 없습니다.");
  const first = [values[0], values[1]];
  const corner = [values[2], values[3]];
  const second = [values[4], values[5]];
  const firstAngle = Number(attribute(tag, "data-ray-a"));
  const secondAngle = Number(attribute(tag, "data-ray-b"));
  const size = pointDistance(first, corner);
  const radians = firstAngle * Math.PI / 180;
  const origin = [first[0] - size * Math.cos(radians), first[1] + size * Math.sin(radians)];
  return { firstAngle, secondAngle, origin, corner };
}

function visibleText(html) {
  return String(html)
    .replace(/<span hidden[\s\S]*?<\/span>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function readEvidence(prompt) {
  const tag = String(prompt).match(/<span hidden data-source41-kind="[^"]+" data-source41-payload="[^"]+" data-source41-expected="[^"]*"><\/span>/)?.[0];
  assert(tag, "독립 검산 자료가 없습니다.");
  return {
    kind: attribute(tag, "data-source41-kind"),
    payload: JSON.parse(decodeURIComponent(attribute(tag, "data-source41-payload"))),
    declared: decodeURIComponent(attribute(tag, "data-source41-expected"))
  };
}

function numberAnswer(value) {
  assert(Number.isFinite(value), `계산 결과가 유한한 수가 아닙니다: ${value}`);
  assert(Number.isInteger(value), `계산 결과가 정수가 아닙니다: ${value}`);
  assert(value > 0 && value < 360, `계산 결과 ${value}°가 학생용 각 범위를 벗어났습니다.`);
  return String(value);
}

function independentAnswer(variant, payload) {
  let value;
  let accepts;
  if (variant === 0) {
    /* 완전히 눌러 접은 한 꼭짓점: 마주 보는(하나 건너) 두 각의 합은 180°. 네 각의 합 360°와도 맞아야 한다 */
    assert(payload.a > 90 && payload.a < 180 && payload.b > 0 && payload.b < 90, "접은 선 사이의 두 각 자료가 알맞지 않습니다.");
    assert(payload.rightAngle === 180 - payload.a, "오른쪽 아래 각 자료가 180°에서 왼쪽 위 각을 뺀 값과 다릅니다.");
    assert(payload.a + payload.b + payload.rightAngle + (180 - payload.b) === 360, "한 점 둘레의 네 각의 합이 360°가 아닙니다.");
    value = 180 - payload.b;
    accepts = candidate => candidate + payload.b === 180;
  } else if (variant === 2) {
    assert(payload.pivotAngle === 90 - payload.a, "직각삼각형의 나머지 예각이 다릅니다.");
    value = 90 - payload.a + payload.rotation;
    accepts = candidate => candidate - payload.rotation + payload.a === 90;
  } else if (variant === 3) {
    const first = 180 - payload.c + payload.p;
    const second = 2 * first - 180;
    assert(payload.first === first && payload.second === second, "접은 삼각형의 두 중간각 자료가 다릅니다.");
    value = first - second;
    accepts = candidate => candidate === (180 - payload.c + payload.p) - (2 * (180 - payload.c + payload.p) - 180);
  } else if (variant === 4) {
    assert(payload.theta >= 50 && payload.theta <= 72, "접는 선과 변이 이루는 각이 범위를 벗어났습니다.");
    value = 180 - (90 - (180 - 2 * payload.theta));
    accepts = candidate => candidate === 270 - 2 * payload.theta;
  } else if (variant === 5) {
    assert(payload.intermediate === 180 - payload.e - payload.a, "겹친 직각삼각형의 중간각 자료가 다릅니다.");
    value = payload.e + payload.a - payload.b;
    accepts = candidate => candidate + payload.b === payload.e + payload.a;
  } else if (variant === 6) {
    assert(payload.gap === payload.inner - payload.outer, "두 비스듬한 선 사이의 작은 각 자료가 다릅니다.");
    value = 180 - payload.gap;
    accepts = candidate => candidate + payload.inner - payload.outer === 180;
  } else if (variant === 7) {
    value = 90 - payload.shown;
    accepts = candidate => candidate + payload.shown === 90;
  } else if (variant === 9) {
    assert(payload.gap % 2 === 0 && payload.halfGap === payload.gap / 2, "가운데 각을 양쪽에 똑같이 나눈 값이 다릅니다.");
    if (payload.alpha !== undefined) assert(payload.alpha + payload.beta === 90 - payload.gap / 2, "두 접은 각의 합이 (180-가운데 각)÷2와 다릅니다.");
    value = 90 + payload.gap / 2;
    accepts = candidate => 2 * (candidate - 90) === payload.gap;
  } else if (variant === 10) {
    value = 180 - 4 * payload.a;
    accepts = candidate => candidate + 4 * payload.a === 180;
  } else {
    throw new Error(`공개하면 안 되는 variant ${variant}입니다.`);
  }
  assert(payload.answerNumber === value, `payload 답 ${payload.answerNumber}과 독립 계산 ${value}가 다릅니다.`);
  const candidates = Array.from({ length: 359 }, (_, index) => index + 1).filter(accepts);
  assert(candidates.length === 1 && candidates[0] === value, `정답 후보가 ${candidates.join(", ") || "없음"}입니다.`);
  return numberAnswer(value);
}

function normalizeAngle(value) {
  return (value % 360 + 360) % 360;
}

function angleDistance(first, second) {
  const difference = Math.abs(normalizeAngle(first) - normalizeAngle(second));
  return Math.min(difference, 360 - difference);
}

function auditRayCoordinates(svgRoot, fullSvg) {
  const declaredRoot = (attribute(svgRoot, "data-ray-angles") || "").split(",").filter(Boolean).map(Number);
  assert(declaredRoot.length >= 2 && declaredRoot.every(Number.isFinite), "SVG root의 광선 각도 자료가 두 개 이상 필요합니다.");
  const rayTags = tags(fullSvg, "line").filter(tag => attribute(tag, "data-ray-angle") !== undefined);
  assert(rayTags.length >= declaredRoot.length, `좌표로 검산할 광선이 ${rayTags.length}개뿐입니다.`);
  const actualDeclarations = [];
  for (const tag of rayTags) {
    const x1 = Number(attribute(tag, "x1"));
    const y1 = Number(attribute(tag, "y1"));
    const x2 = Number(attribute(tag, "x2"));
    const y2 = Number(attribute(tag, "y2"));
    const declared = Number(attribute(tag, "data-ray-angle"));
    assert([x1, y1, x2, y2, declared].every(Number.isFinite), "광선 좌표 또는 선언 각도가 깨졌습니다.");
    assert(Math.hypot(x2 - x1, y2 - y1) >= 26, "광선 길이가 너무 짧아 방향을 읽기 어렵습니다.");
    const actual = normalizeAngle(Math.atan2(-(y2 - y1), x2 - x1) * 180 / Math.PI);
    assert(angleDistance(actual, declared) <= 0.5, `광선 좌표 ${actual.toFixed(2)}°와 선언 ${declared}°가 다릅니다.`);
    actualDeclarations.push(declared);
  }
  for (const declared of declaredRoot) {
    assert(actualDeclarations.some(actual => angleDistance(actual, declared) <= 0.01), `root 광선 ${declared}°와 같은 실제 선이 없습니다.`);
  }
  for (const tag of tags(fullSvg, "path").filter(tag => attribute(tag, "data-right-angle") === "true")) {
    const first = Number(attribute(tag, "data-ray-a"));
    const second = Number(attribute(tag, "data-ray-b"));
    assert(Number.isFinite(first) && Number.isFinite(second), "직각 표시에 두 광선의 방향 자료가 없습니다.");
    assert(Math.abs(angleDistance(first, second) - 90) <= 0.01, `직각 표시의 두 선이 ${angleDistance(first, second)}°를 이룹니다.`);
  }
}

function auditRightAnglePlacement(fullSvg) {
  const segments = shapeSegments(fullSvg);
  const shapes = shapePolygons(fullSvg).filter(shape => polygonArea(shape.points) >= 60);
  for (const tag of tags(fullSvg, "path").filter(pathTag => attribute(pathTag, "data-right-angle") === "true")) {
    const geometry = rightMarkGeometry(tag);
    for (const angle of [geometry.firstAngle, geometry.secondAngle]) {
      assert(segments.some(segment => pointOnSegment(geometry.origin, segment) && lineAngleDistance(segmentAngle(segment), angle) <= 0.8), `직각 표시 ${angle}° 방향에 실제 도형의 변이 없습니다.`);
    }
    const interiorPoint = [
      geometry.origin[0] + (geometry.corner[0] - geometry.origin[0]) * 0.72,
      geometry.origin[1] + (geometry.corner[1] - geometry.origin[1]) * 0.72
    ];
    assert(shapes.some(shape => pointInPolygon(interiorPoint, shape.points)), "직각 표시가 실제 도형의 안쪽에 놓이지 않았습니다.");
  }
}

function auditReflectionPairs(fullSvg, variant) {
  const pairs = new Map();
  for (const tag of tags(fullSvg, "line")) {
    const pair = attribute(tag, "data-reflection-pair");
    const role = attribute(tag, "data-reflection-role");
    if (!pair || !role) continue;
    if (!pairs.has(pair)) pairs.set(pair, {});
    pairs.get(pair)[role] = Number(attribute(tag, "data-ray-angle"));
  }
  if (variant === 3 || variant === 9) assert(pairs.size >= (variant === 9 ? 2 : 1), "접기 전 선·접는 선·접힌 뒤 선의 반사쌍 자료가 부족합니다.");
  for (const [pair, roles] of pairs) {
    assert([roles.original, roles.crease, roles.reflected].every(Number.isFinite), `반사쌍 ${pair}에 원래선·접는 선·접힌 뒤 선 방향이 모두 없습니다.`);
    const expected = normalizeAngle(2 * roles.crease - roles.original);
    assert(angleDistance(expected, roles.reflected) <= 0.5, `반사쌍 ${pair}의 접힌 뒤 선 ${roles.reflected}°가 접는 선 기준 반사각 ${expected}°와 다릅니다.`);
  }
}

function auditSourceGeometry(fullSvg, variant) {
  const polygons = tags(fullSvg, "polygon");
  for (const tag of polygons) {
    const area = polygonArea(pointsAttribute(tag));
    assert(area >= 60, `넓이가 ${area.toFixed(2)}인 찌그러진 다각형이 있습니다.`);
  }
  auditRightAnglePlacement(fullSvg);
  auditReflectionPairs(fullSvg, variant);

  if (variant === 3) {
    assert(polygons.length >= 2, "삼각형 접기에는 접기 전과 접은 뒤의 실제 삼각형이 모두 필요합니다.");
    const labelOrigins = tags(fullSvg, "text").map(tag => attribute(tag, "data-label-origin")).filter(Boolean);
    assert(new Set(labelOrigins).size >= 2, "서로 다른 위치의 두 주어진 각이 한 꼭짓점으로 합쳐졌습니다.");
  } else if (variant === 4) {
    const square = tags(fullSvg, "rect").find(tag => attribute(tag, "data-source-shape") === "square");
    assert(square, "접은 정사각형의 실제 정사각형 바깥선이 없습니다.");
    assert(Math.abs(Number(attribute(square, "width")) - Number(attribute(square, "height"))) <= 0.1, "정사각형 바깥선의 가로와 세로가 다릅니다.");
    assert(fullSvg.includes('data-source-shape="distractor-folded-corner"'), "원문에 함께 제시된 다른 꼭짓점의 접힌 모서리가 없습니다.");
  } else if (variant === 5) {
    assert(polygons.filter(tag => /right-triangle/.test(attribute(tag, "data-source-shape") || "")).length === 2, "겹친 두 직각삼각형이 각각 그려지지 않았습니다.");
  } else if (variant === 6) {
    assert(polygons.length >= 2, "서로 다른 위치의 두 삼각형이 그려지지 않았습니다.");
    const vertexGroups = [...tags(fullSvg, "line"), ...polygons].map(tag => attribute(tag, "data-vertex-group")).filter(Boolean);
    assert(new Set(vertexGroups).size >= 2, "두 삼각형의 서로 다른 꼭짓점 구조를 확인할 수 없습니다.");
  } else if (variant === 9) {
    assert(fullSvg.includes('data-gap-role="reflected-edge-gap"'), "가운데 각이 접힌 뒤 생긴 두 선 사이의 각으로 표시되지 않았습니다.");
  } else if (variant === 10) {
    assert(fullSvg.includes('data-source-shape="rectangle"'), "두 번 접는 원래 직사각형이 없습니다.");
    assert(fullSvg.includes('data-source-shape="folded-piece"'), "두 번 접은 뒤의 종이 조각이 없습니다.");
    assert((fullSvg.match(/data-fold-role="crease"/g) || []).length >= 2, "두 번 접은 접는 선이 각각 표시되지 않았습니다.");
  }
}

function sourceShapeSignature(fullSvg) {
  const foldPoints = String(fullSvg).match(/data-fold-points='([^']*)'/)?.[1];
  if (foldPoints) return foldPoints;
  const shapeTags = [...tags(fullSvg, "polygon"), ...tags(fullSvg, "rect")]
    .filter(tag => attribute(tag, "data-source-shape"));
  return shapeTags.map(tag => [
    attribute(tag, "data-source-shape"),
    attribute(tag, "points"),
    attribute(tag, "x"),
    attribute(tag, "y"),
    attribute(tag, "width"),
    attribute(tag, "height")
  ].join(":" )).sort().join("|");
}

function auditLabelSpacing(fullSvg) {
  const textTags = tags(fullSvg, "text").filter(tag => /source41-(?:given|target)-label/.test(attribute(tag, "class") || ""));
  const points = textTags.map(tag => [Number(attribute(tag, "x")), Number(attribute(tag, "y"))]);
  assert(points.length >= 2 && points.every(point => point.every(Number.isFinite)), "각도 숫자 또는 목표 표시 위치가 없습니다.");
  for (let first = 0; first < points.length; first += 1) {
    for (let second = first + 1; second < points.length; second += 1) {
      assert(Math.hypot(points[first][0] - points[second][0], points[first][1] - points[second][1]) >= 14, "각도 숫자와 목표 표시 위치가 너무 가깝습니다.");
    }
  }
}

function auditViewBoxBounds(fullSvg) {
  const root = fullSvg.match(/<svg\b[^>]*>/)?.[0] || "";
  const viewBox = (attribute(root, "viewBox") || "").split(/\s+/).map(Number);
  assert(viewBox.length === 4 && viewBox.every(Number.isFinite), "SVG의 화면 범위를 읽을 수 없습니다.");
  const [minimumX, minimumY, width, height] = viewBox;
  const maximumX = minimumX + width;
  const maximumY = minimumY + height;
  const inside = (value, minimum, maximum) => Number.isFinite(value) && value >= minimum - 0.2 && value <= maximum + 0.2;
  const checkPoint = (point, role) => {
    assert(inside(point[0], minimumX, maximumX) && inside(point[1], minimumY, maximumY), `${role} 좌표 (${point.map(value => value.toFixed(1)).join(", ")})가 그림 범위를 벗어났습니다.`);
  };

  for (const tag of tags(fullSvg, "line")) {
    checkPoint([Number(attribute(tag, "x1")), Number(attribute(tag, "y1"))], "선의 시작점");
    checkPoint([Number(attribute(tag, "x2")), Number(attribute(tag, "y2"))], "선의 끝점");
  }
  for (const tag of tags(fullSvg, "polygon")) {
    for (const point of pointsAttribute(tag)) checkPoint(point, "다각형 꼭짓점");
  }
  for (const tag of tags(fullSvg, "rect")) {
    const points = rectanglePoints(tag);
    assert(points.length === 4, "사각형 좌표를 읽을 수 없습니다.");
    for (const point of points) checkPoint(point, "사각형 꼭짓점");
  }
  for (const tag of tags(fullSvg, "circle")) {
    const centerX = Number(attribute(tag, "cx"));
    const centerY = Number(attribute(tag, "cy"));
    const radius = Number(attribute(tag, "r"));
    assert([centerX, centerY, radius].every(Number.isFinite) && radius >= 0, "원 표시 좌표를 읽을 수 없습니다.");
    checkPoint([centerX - radius, centerY - radius], "원 표시의 왼쪽 위");
    checkPoint([centerX + radius, centerY + radius], "원 표시의 오른쪽 아래");
  }
  for (const tag of tags(fullSvg, "text")) {
    const x = Number(attribute(tag, "x"));
    const y = Number(attribute(tag, "y"));
    assert(inside(x, minimumX + 10, maximumX - 10) && inside(y, minimumY + 13, maximumY - 8), `글자 위치 (${x.toFixed(1)}, ${y.toFixed(1)})가 잘리기 쉬운 그림 가장자리에 있습니다.`);
  }
}

function auditSvg(prompt, variant, payload) {
  const fullSvg = String(prompt).match(/<svg[\s\S]*?<\/svg>/)?.[0] || "";
  const root = fullSvg.match(/<svg\b[^>]*>/)?.[0] || "";
  assert(root.includes("geometry-diagram") && root.includes("source41-angle-five"), "각도 개념탐구 5 전용 SVG가 없습니다.");
  assert(Number(attribute(root, "data-source41-angle-five-variant")) === variant, "SVG variant가 원문 문항과 다릅니다.");
  assert(!/NaN|undefined|null|Infinity/.test(fullSvg), "SVG에 깨진 계산값이 있습니다.");
  if ([0, 4, 9, 10].includes(variant)) {
    auditFoldFigure(fullSvg, root, variant, payload);
    return fullSvg;
  }
  assert(tags(fullSvg, "text").some(tag => /source41-target-label/.test(attribute(tag, "class") || "")), "그림에 목표각 표시가 없습니다.");
  auditRayCoordinates(root, fullSvg);
  auditLabelSpacing(fullSvg);
  auditViewBoxBounds(fullSvg);
  auditSourceGeometry(fullSvg, variant);

  const rightMarks = tags(fullSvg, "path").filter(tag => attribute(tag, "data-right-angle") === "true").length;
  const equalMarks = (fullSvg.match(/data-equal-sector=/g) || []).length;
  const rotationArrows = (fullSvg.match(/data-rotation-arrow=/g) || []).length;
  if (variant === 0) {
    assert(rightMarks >= 1 && (fullSvg.match(/data-fold-ray=|data-ray-role="crease-/g) || []).length === 4, "두 번 접은 직사각형의 직각·접기 표시가 부족합니다.");
    assert(equalMarks === 0, "서로 다른 두 각에 같은 각 표시를 사용했습니다.");
    assert(!tags(fullSvg, "text").some(tag => attribute(tag, "data-label-role") === "right-complement"), "원문에 없는 보충각 숫자를 미리 보여 주고 있습니다.");
    assert(Number(attribute(root, "data-target-angle")) === payload.answerNumber, "두 번 접은 직사각형의 목표각 자료가 다릅니다.");
  } else if (variant === 2) {
    assert(rightMarks >= 1 && rotationArrows >= 1 && tags(fullSvg, "polygon").length === 2, "돌린 직각삼각형의 직각·회전 전후 표시가 부족합니다.");
  } else if (variant === 3) {
    assert((fullSvg.match(/class="[^"]*source41-fold-line/g) || []).length >= 1 && (fullSvg.match(/class="[^"]*source41-reflected-line/g) || []).length >= 1 && equalMarks >= 2, "접은 삼각형의 접은 선·포개진 선 표시가 부족합니다.");
  } else if (variant === 4) {
    assert(rightMarks >= 1 && equalMarks >= 2 && (fullSvg.match(/class="[^"]*source41-fold-line/g) || []).length >= 2, "접은 정사각형의 직각·같은 각 표시가 부족합니다.");
    assert(Number(attribute(root, "data-distractor-angle")) === payload.distractor, "다른 꼭짓점의 제시각 자료가 원문 구조와 다릅니다.");
    assert(tags(fullSvg, "text").some(tag => attribute(tag, "data-label-role") === "distractor"), "다른 꼭짓점의 제시각이 그림에 보이지 않습니다.");
    assert(tags(fullSvg, "text").filter(tag => /^fold-/.test(attribute(tag, "data-label-role") || "")).length === 1, "같은 표시로 알아내야 할 각의 숫자를 두 번 보여 주고 있습니다.");
  } else if (variant === 5) {
    assert(rightMarks >= 2 && (fullSvg.match(/data-triangle=/g) || []).length === 2, "겹친 두 직각삼각형의 삼각형·직각 표시가 부족합니다.");
  } else if (variant === 6) {
    assert(tags(fullSvg, "line").length >= 3 && fullSvg.includes("data-small-gap"), "두 비스듬한 선의 작은 각 근거가 없습니다.");
  } else if (variant === 7) {
    assert(rightMarks >= 1 && rotationArrows >= 1 && tags(fullSvg, "polygon").length === 1 && (fullSvg.match(/class="[^"]*source41-reflected-line/g) || []).length >= 1, "돌린 직각삼각형의 직각·회전 표시가 부족합니다.");
  } else if (variant === 9) {
    assert((fullSvg.match(/data-fold-side=/g) || []).length === 2 && (fullSvg.match(/data-reflection=/g) || []).length === 2 && equalMarks >= 4 && (fullSvg.match(/data-fold-correspondence=/g) || []).length === 2, "양쪽 접기의 접는 선·포개지는 선 표시가 부족합니다.");
  } else if (variant === 10) {
    assert((fullSvg.match(/data-ray-role="fold-/g) || []).length >= 5 && equalMarks >= 4, "두 번 접기의 네 접는 선·같은 각 표시가 부족합니다.");
  }
  return fullSvg;
}

function auditSourceAnchors() {
  const anchors = [
    [0, { a: 128, b: 44, rightAngle: 52, answerNumber: 136 }],
    [2, { a: 30, rotation: 50, pivotAngle: 60, answerNumber: 110 }],
    [3, { p: 24, c: 100, first: 104, second: 28, answerNumber: 76 }],
    [4, { theta: 62, answerNumber: 146 }],
    [5, { a: 45, b: 30, e: 110, intermediate: 25, answerNumber: 125 }],
    [6, { outer: 30, inner: 45, gap: 15, answerNumber: 165 }],
    [7, { shown: 58, answerNumber: 32 }],
    [9, { gap: 30, halfGap: 15, alpha: 40, beta: 35, answerNumber: 105 }],
    [10, { a: 25, answerNumber: 80 }]
  ];
  for (const [variant, payload] of anchors) {
    try {
      assert(independentAnswer(variant, payload) === String(payload.answerNumber), `원문 기준 variant ${variant}의 답이 다릅니다.`);
    } catch (error) {
      failures.push(`원문 기준 variant ${variant}: ${error.message}`);
    }
  }
  check(180 - 100 + 24 === 104 && 2 * 104 - 180 === 28 && 104 - 28 === 76, "예제 5-3의 104°·28°·76° 계산이 다릅니다.");
}

auditSourceAnchors();

const inventoryItems = inventory.items.filter(item => Number(item.unit) === 2 && Number(item.exploration) === 5);
const runtimeItems = runtimeInventory.items.filter(item => Number(item.unit) === 2 && Number(item.exploration) === 5);
check(inventoryItems.length === 11, `원문 목록 항목 수가 11개가 아닙니다: ${inventoryItems.length}`);
check(runtimeItems.length === 11, `브라우저용 원문 목록 항목 수가 11개가 아닙니다: ${runtimeItems.length}`);
check(inventoryItems.map(item => item.sourceItemId).join("|") === sourceItems.map(item => item[0]).join("|"), "원문 목록 순서와 source ID가 다릅니다.");
check(inventoryItems.map(item => item.typeLabel).join("|") === sourceItems.map(item => item[3]).join("|"), "원문 11문항의 쉬운 한글 유형명이 다릅니다.");
check(new Set(inventoryItems.map(item => item.typeLabel)).size === 11, "원문 11문항의 유형명이 서로 다르지 않습니다.");
check(api.names.includes(generatorKey), `${generatorKey} 생성기가 등록되지 않았습니다.`);

for (const [sourceId, variant, locked] of sourceItems) {
  const item = runtimeItems.find(entry => entry.sourceItemId === sourceId);
  const mapping = nativeMappings.find(entry => entry.sourceItemId === sourceId);
  if (locked) {
    check(item?.reviewLocked === true && !item?.generatorKey, `${sourceId}가 검수 대기로 잠겨 있지 않습니다.`);
    check(!mapping, `${sourceId}가 공개 생성기 목록에 들어갔습니다.`);
    try {
      api.generate({ id: sourceId, name: item?.typeLabel || sourceId, generatorKey, variant }, 0, 0, 1, variant);
      failures.push(`${sourceId} 직접 생성이 차단되지 않았습니다.`);
    } catch (error) {
      check(/검수 대기|답이 하나/.test(error.message), `${sourceId} 잠금 오류 문구가 분명하지 않습니다: ${error.message}`);
    }
  } else {
    check(item?.reviewLocked === false && item?.generatorKey === generatorKey && item?.variant === variant, `${sourceId} 공개 연결이 다릅니다.`);
    check(mapping?.generatorKey === generatorKey && mapping?.variant === variant, `${sourceId} 전용 생성기 목록 연결이 다릅니다.`);
  }
}

const promptSets = new Map(safeVariants.map(variant => [variant, difficulties.map(() => new Set())]));
const shapeSets = new Map(safeVariants.map(variant => [variant, difficulties.map(() => new Set())]));
const complexitySums = new Map(safeVariants.map(variant => [variant, difficulties.map(() => 0)]));
let generatedCount = 0;

for (const variant of safeVariants) {
  const sourceId = sourceItems.find(item => item[1] === variant)?.[0];
  const sourceItem = runtimeItems.find(item => item.sourceItemId === sourceId && item.generatorKey === generatorKey);
  const type = { id: sourceItem.sourceItemId, name: sourceItem.typeLabel, generatorKey, variant };
  for (let difficultyIndex = 0; difficultyIndex < difficulties.length; difficultyIndex += 1) {
    const difficulty = difficulties[difficultyIndex];
    for (let seed = 1; seed <= seedsPerDifficulty; seed += 1) {
      const context = `variant ${variant} / 난이도 ${difficulty} / 시드 ${seed}`;
      try {
        const generated = api.generate(type, 0, difficulty, seed, variant);
        assert(generated?.generator === generatorKey, "다른 생성기가 호출되었습니다.");
        assert(generated.prompt && generated.answer !== "" && generated.solution, "문제·정답·풀이가 비었습니다.");
        const visible = visibleText(`${generated.prompt} ${generated.answer} ${generated.solution}`);
        assert(/[가-힣]/.test(visible), "학생용 한글 문장이 없습니다.");
        assert(!/undefined|null|NaN|Infinity/.test(visible), "깨진 계산값이 보입니다.");
        assert(!/[\u3400-\u4DBF\u4E00-\u9FFF]/.test(visible), "학생용 문장에 어려운 한자가 보입니다.");
        assert(!/[A-Za-z]/.test(visible), "학생용 문장에 불필요한 영문이 보입니다.");
        for (const term of [/순열/, /조합/, /방정식/, /미지수/, /삼각함수/, /라디안/, /보각/, /맞꼭지각/]) assert(!term.test(visible), `초등학생에게 어려운 표현 ${term}이 보입니다.`);
        assert(/^\d+$/.test(String(generated.answer)), `답이 한 개의 각도가 아닙니다: ${generated.answer}`);

        const evidence = readEvidence(generated.prompt);
        assert(evidence.kind === expectedKinds.get(variant), `검산 구조가 ${evidence.kind}로 바뀌었습니다.`);
        assert(evidence.payload.variant === variant && evidence.payload.level === difficulty + 1, "variant 또는 난이도 자료가 다릅니다.");
        assert(Number.isFinite(evidence.payload.complexity), "난이도 복잡도 자료가 없습니다.");
        const independent = independentAnswer(variant, evidence.payload);
        assert(independent === evidence.declared && independent === String(generated.answer), `독립 답 ${independent}과 표시 답 ${generated.answer}이 다릅니다.`);
        assert(visibleText(generated.solution).length >= 40 && generated.solution.includes(independent), "풀이 단계 또는 최종 답이 부족합니다.");
        const fullSvg = auditSvg(generated.prompt, variant, evidence.payload);

        promptSets.get(variant)[difficultyIndex].add(generated.prompt);
        shapeSets.get(variant)[difficultyIndex].add(sourceShapeSignature(fullSvg));
        complexitySums.get(variant)[difficultyIndex] += evidence.payload.complexity;
        generatedCount += 1;
      } catch (error) {
        failures.push(`${context}: ${error.message}`);
      }
    }
  }
}

for (const variant of safeVariants) {
  for (let difficultyIndex = 0; difficultyIndex < difficulties.length; difficultyIndex += 1) {
    check(promptSets.get(variant)[difficultyIndex].size >= 10, `variant ${variant} / 난이도 ${difficulties[difficultyIndex]}: 문제 다양성이 ${promptSets.get(variant)[difficultyIndex].size}개뿐입니다.`);
    if ([0, 3, 4, 5, 6, 9, 10].includes(variant)) check(shapeSets.get(variant)[difficultyIndex].size >= 10, `variant ${variant} / 난이도 ${difficulties[difficultyIndex]}: 원문 구조 도형 좌표 다양성이 ${shapeSets.get(variant)[difficultyIndex].size}개뿐입니다.`);
  }
  const averages = complexitySums.get(variant).map(sum => sum / seedsPerDifficulty);
  check(averages[0] < averages[1] && averages[1] < averages[2], `variant ${variant}: 난이도별 복잡도 평균이 증가하지 않습니다 (${averages.map(value => value.toFixed(1)).join(", ")}).`);
}

check(generatedCount === safeVariants.length * difficulties.length * seedsPerDifficulty, `생성 검산 횟수가 ${generatedCount}회입니다.`);

if (failures.length) {
  console.error(`4-1 각도 개념탐구 5 전용 감사 실패: ${failures.length}건`);
  const grouped = new Map();
  for (const failure of failures) {
    const reason = failure.replace(/^variant \d+ \/ 난이도 -?\d+ \/ 시드 \d+: /, "");
    grouped.set(reason, (grouped.get(reason) || 0) + 1);
  }
  console.error([...grouped.entries()].sort((a, b) => b[1] - a[1]).slice(0, 30).map(([reason, count]) => `${count}건: ${reason}`).join("\n"));
  console.error(failures.slice(0, 160).join("\n"));
  process.exit(1);
}

console.log(`4-1 각도 개념탐구 5 전용 감사 통과: 원문 11항목 · 공개 9 · 검수 대기 2 · ${generatedCount.toLocaleString()}회 독립 검산 · SVG 광선 좌표/직각/답/풀이/한글/다양성 확인`);
console.log("원문 기준 답: 136° · 잠금 · 110° · 76° · 146° · 125° · 165° · 32° · 잠금 · 105° · 80°");

/* ---------- 접기 그림 4유형(variant 0·4·9·10): SVG 좌표만 읽어 각·길이·반사를 다시 잰다 ---------- */
function foldVec(a, b) { return [b[0] - a[0], b[1] - a[1]]; }
function foldLength(vector) { return Math.hypot(vector[0], vector[1]); }
function foldAngleBetween(u, w) {
  const cosine = (u[0] * w[0] + u[1] * w[1]) / (foldLength(u) * foldLength(w));
  return Math.acos(Math.max(-1, Math.min(1, cosine))) * 180 / Math.PI;
}
function foldMathAngle(vector) { return normalizeAngle(Math.atan2(-vector[1], vector[0]) * 180 / Math.PI); }
function foldInsideStrict(point, polygon, margin = 0.3) {
  const area = polygonArea(polygon);
  const sign = polygonSignedArea(polygon) >= 0 ? 1 : -1;
  assert(area > 0, "접힌 조각의 넓이가 0입니다.");
  return polygon.every((start, index) => {
    const end = polygon[(index + 1) % polygon.length];
    const edge = foldVec(start, end);
    return sign * (edge[0] * (point[1] - start[1]) - edge[1] * (point[0] - start[0])) > margin * foldLength(edge);
  });
}
function polygonSignedArea(points) {
  return points.reduce((sum, point, index) => { const next = points[(index + 1) % points.length]; return sum + point[0] * next[1] - next[0] * point[1]; }, 0) / 2;
}
/* 점선(가려짐)·실선(보임) 판정이 위 조각과 맞는가. 조각 테두리 바로 위(±1px)는 어느 쪽이든 허용한다 */
function foldCoverConsistent(hidden, mid, polygons) {
  if (hidden) return polygons.some(polygon => foldInsideStrict(mid, polygon, -1.0));
  return !polygons.some(polygon => foldInsideStrict(mid, polygon, 1.0));
}
function foldReflect(point, a, b) {
  const direction = foldVec(a, b);
  const unit = [direction[0] / foldLength(direction), direction[1] / foldLength(direction)];
  const along = (point[0] - a[0]) * unit[0] + (point[1] - a[1]) * unit[1];
  const foot = [a[0] + unit[0] * along, a[1] + unit[1] * along];
  return [2 * foot[0] - point[0], 2 * foot[1] - point[1]];
}
function foldClose(first, second, tolerance, message) {
  assert(Math.abs(first - second) <= tolerance, `${message}: ${first.toFixed(2)} ≠ ${second.toFixed(2)}`);
}
function foldReadLines(fullSvg) {
  return tags(fullSvg, "line").filter(tag => attribute(tag, "data-seg")).map(tag => ({
    name: attribute(tag, "data-seg"),
    hidden: attribute(tag, "data-hidden") === "1",
    a: [Number(attribute(tag, "x1")), Number(attribute(tag, "y1"))],
    b: [Number(attribute(tag, "x2")), Number(attribute(tag, "y2"))]
  }));
}
/* 같은 이름의 선 조각들(보이는 부분·가려진 부분)을 하나의 선분(가장 먼 두 끝)으로 */
function foldExtent(lines, name) {
  const parts = lines.filter(line => line.name === name);
  assert(parts.length, `이름이 ${name}인 선이 없습니다.`);
  const ends = parts.flatMap(part => [part.a, part.b]);
  let best = [ends[0], ends[0]], distance = -1;
  for (const first of ends) for (const second of ends) {
    const d = pointDistance(first, second);
    if (d > distance) { distance = d; best = [first, second]; }
  }
  return { a: best[0], b: best[1], parts, length: distance };
}
/* 꼭짓점 v 에서 이름 first·second 선이 이루는 각(°). 두 선 모두 v 에서 시작해야 한다 */
function foldAngleAt(lines, vertex, first, second) {
  const direction = name => {
    const extent = foldExtent(lines, name);
    const near = pointDistance(extent.a, vertex) <= pointDistance(extent.b, vertex) ? extent.a : extent.b;
    const far = near === extent.a ? extent.b : extent.a;
    assert(pointDistance(near, vertex) <= 0.8, `선 ${name}이 꼭짓점 (${vertex.map(value => value.toFixed(1)).join(", ")})에서 시작하지 않습니다.`);
    return foldVec(vertex, far);
  };
  return foldAngleBetween(direction(first), direction(second));
}
function foldSegmentBoxHit(a, b, box) {
  let t0 = 0, t1 = 1;
  const d = foldVec(a, b);
  for (const [p, q] of [[-d[0], a[0] - box[0]], [d[0], box[2] - a[0]], [-d[1], a[1] - box[1]], [d[1], box[3] - a[1]]]) {
    if (Math.abs(p) < 1e-12) { if (q < 0) return false; continue; }
    const r = q / p;
    if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; }
  }
  return t0 <= t1;
}
function auditFoldMarks(fullSvg, lines, expectedByLabel) {
  const K = window.HSE_FIGURE_KIT;
  const texts = tags(fullSvg, "text").map(tag => {
    const content = String(fullSvg.slice(fullSvg.indexOf(tag) + tag.length).match(/^[^<]*/)?.[0] || "");
    return { tag, content, x: Number(attribute(tag, "x")), y: Number(attribute(tag, "y")), font: Number(attribute(tag, "font-size")), id: attribute(tag, "data-angle-label") };
  });
  assert(texts.every(text => attribute(text.tag, "stroke") === "none" && attribute(text.tag, "font-weight") === "400"), "각 글자는 stroke 없음·굵기 400이어야 합니다.");
  const arcs = tags(fullSvg, "path").filter(tag => /data-angle='/.test(tag));
  const seen = new Set();
  for (const arc of arcs) {
    const spec = JSON.parse(arc.match(/data-angle='([^']*)'/)[1]);
    const vertex = [spec.vx, spec.vy];
    const numbers = (attribute(arc, "d").match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
    assert(numbers.length === 9 && numbers[5] === 0, "각호 경로를 읽을 수 없거나 반시계 한 방향이 아닙니다.");
    const start = [numbers[0], numbers[1]], end = [numbers[7], numbers[8]], radius = numbers[2];
    foldClose(pointDistance(start, vertex), radius, 0.3, "각호 시작점이 꼭짓점 중심 원 위에 있지 않습니다");
    foldClose(pointDistance(end, vertex), radius, 0.3, "각호 끝점이 꼭짓점 중심 원 위에 있지 않습니다");
    const drawnSpan = normalizeAngle(foldMathAngle(foldVec(vertex, end)) - foldMathAngle(foldVec(vertex, start)));
    /* 각호의 두 끝은 그 꼭짓점에서 나가는 실제 선 위에 있다 */
    for (const point of [start, end]) {
      const onLine = lines.some(line => pointOnSegment(vertex, [line.a, line.b], 0.8)
        && lineAngleDistance(segmentAngle([vertex, point]), segmentAngle([line.a, line.b])) <= 1.2
        && pointOnSegment(point, [line.a, line.b], 1.2));
      assert(onLine, "각호의 끝이 꼭짓점에서 나가는 변 위에 놓이지 않았습니다.");
    }
    const text = texts.find(item => item.id === spec.id);
    assert(text, "각호에 붙은 글자가 없습니다.");
    const expected = expectedByLabel(text.content, vertex);
    foldClose(drawnSpan, expected, 1.0, `각호 ${text.content}가 그린 각의 크기와 다릅니다`);
    seen.add(text.content);
    /* 글자는 호 바깥쪽: 꼭짓점에서 호 반지름보다 멀거나(이음선), 호 안쪽 칸에 있다 */
    assert(pointDistance([text.x, text.y], vertex) > 6, "글자가 꼭짓점에 겹쳤습니다.");
  }
  /* 글자 상자는 서로, 그리고 어떤 선과도 닿지 않는다 */
  const boxes = texts.map(text => {
    const size = K.textSize(text.content, text.font);
    const cy = text.y - text.font * 0.36;
    return [text.x - size.w / 2 - 0.5, cy - size.h / 2 - 0.5, text.x + size.w / 2 + 0.5, cy + size.h / 2 + 0.5];
  });
  boxes.forEach((box, index) => {
    for (const line of lines) assert(!foldSegmentBoxHit(line.a, line.b, box), `글자 ${texts[index].content}가 선 ${line.name}에 닿았습니다.`);
    boxes.forEach((other, second) => { if (second > index) assert(box[2] < other[0] || other[2] < box[0] || box[3] < other[1] || other[3] < box[1], "글자 상자끼리 겹쳤습니다."); });
  });
  return { texts, seen };
}
function auditFoldBounds(fullSvg, root) {
  const viewBox = (attribute(root, "viewBox") || "").split(/\s+/).map(Number);
  assert(viewBox.length === 4 && viewBox.every(Number.isFinite), "접기 그림의 viewBox를 읽을 수 없습니다.");
  const numbersIn = text => (text.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  for (const tag of [...tags(fullSvg, "line")]) {
    for (const [x, y] of [[Number(attribute(tag, "x1")), Number(attribute(tag, "y1"))], [Number(attribute(tag, "x2")), Number(attribute(tag, "y2"))]]) {
      assert(x >= 1 && y >= 1 && x <= viewBox[2] - 1 && y <= viewBox[3] - 1, `선 끝 (${x}, ${y})가 그림 범위를 벗어났습니다.`);
    }
  }
  for (const tag of tags(fullSvg, "text")) {
    const x = Number(attribute(tag, "x")), y = Number(attribute(tag, "y"));
    assert(x >= 10 && x <= viewBox[2] - 10 && y >= 13 && y <= viewBox[3] - 8, `글자 (${x}, ${y})가 잘리기 쉬운 가장자리에 있습니다.`);
  }
  for (const tag of tags(fullSvg, "polygon")) {
    const values = numbersIn(attribute(tag, "points") || "");
    for (let index = 0; index < values.length; index += 2) assert(values[index] >= 0 && values[index] <= viewBox[2] && values[index + 1] >= 0 && values[index + 1] <= viewBox[3], "칠한 도형이 그림 범위를 벗어났습니다.");
  }
}

function auditFoldFigure(fullSvg, root, variant, payload) {
  const points = JSON.parse((fullSvg.match(/data-fold-points='([^']*)'/) || [])[1] || "null");
  assert(points && attribute(root, "data-fold-figure") === "1", "접기 그림의 점 좌표 자료가 없습니다.");
  const lines = foldReadLines(fullSvg);
  assert(lines.length >= 8, "접기 그림의 선이 부족합니다.");
  assert(!/data-right-angle|<rect|<circle|data-equal-sector/.test(fullSvg), "원본에 없는 직각 표시·점·눈금·네모가 들어 있습니다.");
  assert(!/#[0-9a-f]{6}/i.test(fullSvg.replace(/#(?:222222|333333|e4e4e4|222)\b/gi, "")), "검정·회색 밖의 색이 쓰였습니다.");
  assert(!/(blue|red|orange|green)/i.test(fullSvg), "색 이름이 쓰였습니다.");
  auditFoldBounds(fullSvg, root);
  const answer = payload.answerNumber;
  const tol = 1.0;
  for (const [name, point] of Object.entries(points)) assert(Array.isArray(point) && point.every(Number.isFinite), `점 ${name} 좌표가 깨졌습니다.`);
  const endpointOf = point => lines.some(line => pointDistance(line.a, point) <= 0.8 || pointDistance(line.b, point) <= 0.8);

  if (variant === 9) {
    for (const name of ["TL", "TR", "BL", "BR", "P", "R", "A", "B"]) assert(endpointOf(points[name]), `기록된 점 ${name}이 그려진 선의 끝이 아닙니다.`);
    const alpha = foldAngleAt(lines, points.P, "bottom-left", "crease-left");
    const beta = foldAngleAt(lines, points.P, "bottom-right", "crease-right");
    const gap = foldAngleAt(lines, points.P, "flap-left-2", "flap-right-1");
    const first = foldAngleAt(lines, points.TL, "left-side", "crease-left");
    const second = foldAngleAt(lines, points.R, "right-lower", "crease-right");
    foldClose(2 * alpha + gap + 2 * beta, 180, tol, "P에서 한 직선 2α+g+2β가 180°가 아닙니다");
    foldClose(gap, payload.gap, tol, "그림의 가운데 각이 표시한 값과 다릅니다");
    foldClose(first, 90 - alpha, tol, "그림의 ㉠이 90−α와 다릅니다");
    foldClose(second, 90 - beta, tol, "그림의 ㉡이 90−β와 다릅니다");
    foldClose(first + second, answer, tol, "그림에서 잰 ㉠+㉡이 답과 다릅니다");
    for (const [folded, original, message] of [["flap-left-1", "left-side", "왼쪽 접힌 윗변"], ["flap-left-2", "bottom-left", "왼쪽 접힌 아랫변"], ["flap-right-1", "bottom-right", "오른쪽 접힌 아랫변"], ["flap-right-2", "right-lower", "오른쪽 접힌 오른변"]]) {
      foldClose(foldExtent(lines, folded).length, foldExtent(lines, original).length, 0.8, `${message}이 접기 전 변과 길이가 다릅니다`);
    }
    /* 반사 검산: 접힌 꼭짓점은 접는 선에 대한 반사점 */
    const reflectedA = foldReflect(points.BL, points.TL, points.P), reflectedB = foldReflect(points.BR, points.P, points.R);
    assert(pointDistance(reflectedA, points.A) <= 1 && pointDistance(reflectedB, points.B) <= 1, "접힌 꼭짓점이 접는 선에 대한 반사점이 아닙니다.");
    for (const name of ["crease-left", "crease-right", "right-upper", "flap-left-1", "flap-left-2", "flap-right-1", "flap-right-2"]) assert(foldExtent(lines, name).parts.every(part => !part.hidden), `${name}은 실선이어야 합니다.`);
    for (const name of ["left-side", "bottom-left", "bottom-right", "right-lower"]) assert(foldExtent(lines, name).parts.every(part => part.hidden), `접기 전 위치 ${name}은 점선이어야 합니다.`);
    const flaps = [[points.TL, points.A, points.P], [points.P, points.B, points.R]];
    for (const part of foldExtent(lines, "top").parts) {
      const mid = [(part.a[0] + part.b[0]) / 2, (part.a[1] + part.b[1]) / 2];
      assert(foldCoverConsistent(part.hidden, mid, flaps), "윗변이 접힌 조각에 가려진 구간만 점선이어야 합니다.");
    }
    assert((fullSvg.match(/data-fold-arrow=/g) || []).length === 2, "접는 방향 화살표가 두 개 있어야 합니다.");
    auditFoldMarks(fullSvg, lines, (label, vertex) => {
      if (label === "㉠") return first;
      if (label === "㉡") return second;
      return Number(label.replace("°", ""));
    });
    assert(auditCountMarks(fullSvg) === 3, "각호가 세 개(㉠·㉡·가운데 각)여야 합니다.");
  } else if (variant === 10) {
    for (const name of ["TL", "BL", "T1", "B1", "X", "F1", "F2", "G1", "G2"]) assert(endpointOf(points[name]), `기록된 점 ${name}이 그려진 선의 끝이 아닙니다.`);
    const fold = foldExtent(lines, "fold-line"), folded = foldExtent(lines, "folded-edge"), top = foldExtent(lines, "strip-top");
    const below = vector => foldMathAngle(vector);
    const topDirection = foldVec(points.T1, points.TL);
    const aMeasured = foldAngleBetween(foldVec(points.T1, points.X), [-topDirection[0], -topDirection[1]]);
    foldClose(aMeasured, payload.a, tol, "접는 선과 윗변이 이루는 각이 a°가 아닙니다");
    foldClose(foldAngleAt(lines, points.T1, "folded-edge", "fold-line"), payload.a, tol, "그림의 a° 표시 각이 다릅니다");
    foldClose(foldAngleBetween(foldVec(points.T1, points.B1), [-topDirection[0], -topDirection[1]]), 2 * payload.a, tol, "접힌 윗변이 윗변과 2a°를 이루지 않습니다");
    foldClose(foldAngleAt(lines, points.B1, "folded-edge", "flap-left"), answer, tol, "그림에서 잰 ㉠이 답과 다릅니다");
    foldClose(foldAngleBetween(foldVec(points.B1, points.T1), foldVec(points.B1, points.BL)), 2 * payload.a, tol, "엇각이 2a°가 아닙니다");
    const height = foldExtent(lines, "strip-left").length;
    foldClose(Math.abs(points.BL[1] - points.TL[1]), height, 0.5, "띠의 왼쪽 변이 수직이 아닙니다");
    const bottomY = points.BL[1];
    foldClose(points.B1[1], bottomY, 0.6, "B1이 아랫변 위에 없습니다");
    foldClose(points.X[1], bottomY, 0.6, "X가 아랫변 위에 없습니다");
    foldClose(points.T1[1], points.TL[1], 0.6, "T1이 윗변 위에 없습니다");
    /* 반사 검산: 접히기 전(아랫변 아래)과 접은 뒤(위)는 아랫변 직선에 대한 대칭 */
    for (const [below1, above] of [["F1", "G1"], ["F2", "G2"]]) {
      foldClose(points[below1][0], points[above][0], 0.8, "접기 전·후 조각의 가로 위치가 다릅니다");
      foldClose(points[below1][1] - bottomY, bottomY - points[above][1], 0.8, "접기 전·후 조각이 아랫변에 대칭이 아닙니다");
    }
    /* 첫째 접기: 윗변(오른쪽으로 뻗는 선)을 접는 선 T1–X에 반사하면 T1–B1 방향 */
    const reflectedTop = foldReflect([points.T1[0] - topDirection[0], points.T1[1] - topDirection[1]], points.T1, points.X);
    foldClose(foldAngleBetween(foldVec(points.T1, reflectedTop), foldVec(points.T1, points.B1)), 0, 1.0, "윗변의 반사 방향이 접힌 선과 다릅니다");
    /* 띠는 직사각형: 폭은 처음 띠의 높이와 같고 끝은 띠에 수직 */
    foldClose(foldAngleAt(lines, points.G1, "flap-left", "flap-end"), 90, tol, "접힌 조각의 모서리가 직각이 아닙니다");
    foldClose(foldAngleAt(lines, points.G2, "flap-right", "flap-end"), 90, tol, "접힌 조각의 모서리가 직각이 아닙니다");
    const stripDirection = foldVec(points.B1, points.G1);
    const stripWidth = Math.abs(stripDirection[0] * (points.X[1] - points.B1[1]) - stripDirection[1] * (points.X[0] - points.B1[0])) / foldLength(stripDirection);
    foldClose(stripWidth, height, 1.0, "접힌 띠의 폭이 처음 띠의 높이와 다릅니다");
    const flap = [points.B1, points.X, points.G2, points.G1];
    for (const part of fold.parts) {
      const mid = [(part.a[0] + part.b[0]) / 2, (part.a[1] + part.b[1]) / 2];
      assert(foldCoverConsistent(part.hidden, mid, [flap]), "접는 선은 위로 접힌 조각에 가려진 구간만 점선이어야 합니다.");
    }
    for (const name of ["before-left", "before-end", "before-right"]) assert(foldExtent(lines, name).parts.every(part => part.hidden), "접기 전 위치(아랫변 아래)는 점선이어야 합니다.");
    for (const name of ["strip-top", "strip-left", "strip-bottom", "folded-edge", "flap-left", "flap-end", "flap-right"]) assert(foldExtent(lines, name).parts.every(part => !part.hidden), `${name}은 실선이어야 합니다.`);
    assert(top.length > 0 && folded.length > 0, "선이 비었습니다.");
    auditFoldMarks(fullSvg, lines, label => label === "㉠" ? foldAngleAt(lines, points.B1, "folded-edge", "flap-left") : Number(label.replace("°", "")));
    assert(auditCountMarks(fullSvg) === 2, "각호가 두 개(a°·㉠)여야 합니다.");
  } else if (variant === 4) {
    for (const name of ["BL", "BR", "R", "L", "TLf", "TRf"]) assert(endpointOf(points[name]), `기록된 점 ${name}이 그려진 선의 끝이 아닙니다.`);
    const side = foldExtent(lines, "right-side"), bottom = foldExtent(lines, "bottom");
    const s = bottom.length;
    foldClose(pointDistance(points.BL, points.BR), s, 0.5, "정사각형 아랫변 길이가 다릅니다");
    foldClose(points.R[0], points.BR[0], 0.5, "R이 오른쪽 변 위에 없습니다");
    foldClose(points.L[0], points.BL[0], 0.5, "L이 왼쪽 변 위에 없습니다");
    const center = [points.BL[0] + s / 2, points.BL[1] - s / 2];
    const lineOffset = Math.abs((points.R[0] - points.L[0]) * (center[1] - points.L[1]) - (points.R[1] - points.L[1]) * (center[0] - points.L[0])) / pointDistance(points.L, points.R);
    assert(lineOffset <= 0.8, "접는 선이 정사각형의 중심을 지나지 않습니다.");
    const theta = foldAngleAt(lines, points.R, "right-side", "fold-line");
    foldClose(theta, payload.theta, tol, "그림의 접는 선과 오른쪽 변의 각이 표시한 값과 다릅니다");
    const topLeft = [points.BL[0], points.BL[1] - s], topRight = [points.BR[0], points.BR[1] - s];
    assert(pointDistance(foldReflect(topLeft, points.L, points.R), points.TLf) <= 1 && pointDistance(foldReflect(topRight, points.L, points.R), points.TRf) <= 1, "접힌 꼭짓점이 접는 선에 대한 반사점이 아닙니다.");
    foldClose(foldAngleAt(lines, points.TRf, "folded-top", "folded-right"), 90, tol, "접힌 꼭짓점의 각이 직각이 아닙니다");
    foldClose(foldAngleAt(lines, points.L, "left-side", "folded-left"), 180 - 2 * payload.theta, tol, "그림의 L 각이 180−2θ와 다릅니다");
    const foldedTop = foldExtent(lines, "folded-top");
    const verticalX = points.BR[0];
    const crossing = (verticalX - points.TLf[0]) / (points.TRf[0] - points.TLf[0]);
    const Q = [verticalX, points.TLf[1] + crossing * (points.TRf[1] - points.TLf[1])];
    assert(pointDistance(Q, points.Q) <= 1.0, "기록된 Q가 접힌 윗변과 오른쪽 변의 교점이 아닙니다.");
    const measured = foldAngleBetween([0, -1], foldVec(Q, points.TLf));
    foldClose(measured, answer, tol, "그림에서 잰 ㉠이 답과 다릅니다");
    foldClose(foldAngleBetween([0, -1], foldVec(Q, points.TRf)) + measured, 180, tol, "Q를 지나는 접힌 윗변이 곧은 선이 아닙니다");
    assert(foldedTop.length > 0, "접힌 윗변이 없습니다.");
    const piece = [points.L, points.TLf, points.TRf, points.R];
    for (const name of ["bottom", "right-side"]) {
      for (const part of foldExtent(lines, name).parts) {
        const mid = [(part.a[0] + part.b[0]) / 2, (part.a[1] + part.b[1]) / 2];
        assert(foldCoverConsistent(part.hidden, mid, [piece]), `${name}은 접힌 조각에 가려진 구간만 점선이어야 합니다.`);
      }
    }
    for (const name of ["left-side", "fold-line", "folded-left", "folded-top", "folded-right"]) assert(foldExtent(lines, name).parts.every(part => !part.hidden), `${name}은 실선이어야 합니다.`);
    const shade = tags(fullSvg, "polygon").filter(tag => attribute(tag, "data-fold-shade"));
    assert(shade.length === 1, "조각에 가려지지 않은 오른쪽 아래 삼각형 칠이 하나 있어야 합니다.");
    const shadePoints = pointsAttribute(shade[0]);
    assert([points.Q, points.BR, points.S].every(point => shadePoints.some(shadePoint => pointDistance(shadePoint, point) <= 0.6)), "칠한 삼각형이 Q·오른쪽 아래 꼭짓점·접힌 윗변과 아랫변의 교점이 아닙니다.");
    assert(!/fill:#(?!e4e4e4)/.test(fullSvg), "허용하지 않은 칠이 있습니다.");
    auditFoldMarks(fullSvg, lines, label => label === "㉠" ? answer : Number(label.replace("°", "")));
    assert(auditCountMarks(fullSvg) === 3, "각호가 세 개(θ°·180−2θ°·㉠)여야 합니다.");
  } else {
    const rectangle = ["unfold-top", "unfold-right", "unfold-bottom", "unfold-left"].map(name => foldExtent(lines, name));
    const V = points.V;
    const ends = [1, 2, 3, 4].map(index => { const extent = foldExtent(lines, `unfold-crease-${index}`); return pointDistance(extent.a, V) <= 0.8 ? extent.b : extent.a; });
    const left = Math.min(rectangle[3].a[0], rectangle[3].b[0]), right = Math.max(rectangle[1].a[0], rectangle[1].b[0]);
    const topY = Math.min(rectangle[0].a[1], rectangle[0].b[1]), bottomY = Math.max(rectangle[2].a[1], rectangle[2].b[1]);
    foldClose(ends[0][0], left, 0.8, "왼쪽 접은 선이 왼쪽 변에 닿지 않았습니다");
    foldClose(ends[1][1], topY, 0.8, "위쪽 접은 선이 윗변에 닿지 않았습니다");
    foldClose(ends[2][0], right, 0.8, "오른쪽 접은 선이 오른쪽 변에 닿지 않았습니다");
    foldClose(ends[3][1], bottomY, 0.8, "아래쪽 접은 선이 아랫변에 닿지 않았습니다");
    const sector = [1, 2, 3, 4].map(index => foldAngleAt(lines, V, `unfold-crease-${index}`, `unfold-crease-${index % 4 + 1}`));
    foldClose(sector[0], payload.a, tol, "그림의 왼쪽 위 각이 표시한 값과 다릅니다");
    foldClose(sector[1], payload.b, tol, "그림의 위 오른쪽 각이 표시한 값과 다릅니다");
    foldClose(sector.reduce((sum, value) => sum + value, 0), 360, tol, "한 점 둘레의 네 각의 합이 360°가 아닙니다");
    foldClose(sector[0] + sector[2], 180, tol, "마주 보는 두 각 ㉡과 왼쪽 위 각의 합이 180°가 아닙니다");
    foldClose(sector[1] + sector[3], 180, tol, "마주 보는 두 각 b와 ㉠의 합이 180°가 아닙니다");
    foldClose(sector[3], answer, tol, "그림에서 잰 ㉠이 답과 다릅니다");
    /* 접은 모양: 같은 접은 선(길이 그대로)·한 점 V′에서 만나고 각 조각의 끝 각이 펼친 조각의 각과 같다 */
    const foldedV = points.foldedV;
    for (let index = 1; index <= 4; index += 1) {
      const creased = foldExtent(lines, `fold-crease-${index}`);
      const near = pointDistance(creased.a, foldedV) <= pointDistance(creased.b, foldedV) ? creased.a : creased.b;
      assert(pointDistance(near, foldedV) <= 0.8, "접은 모양의 접은 선이 한 점에서 만나지 않습니다.");
      foldClose(creased.length, foldExtent(lines, `unfold-crease-${index}`).length, 0.8, `접은 선 ${index}의 길이가 펼친 그림과 다릅니다`);
    }
    for (let index = 1; index <= 4; index += 1) {
      foldClose(foldAngleAt(lines, foldedV, `fold-crease-${index}`, `fold-crease-${index % 4 + 1}`), sector[index - 1], tol, `접은 모양에서 조각 ${index}의 꼭지각이 펼친 그림과 다릅니다`);
    }
    const rectCorners = [[left, topY], [right, topY], [right, bottomY], [left, bottomY]];
    const edgesOf = index => {
      const first = ends[index], second = ends[(index + 1) % 4];
      const corner = rectCorners[index];
      return [pointDistance(first, corner), pointDistance(corner, second)];
    };
    const farEnd = (name, near) => { const extent = foldExtent(lines, name); return pointDistance(extent.a, near) <= pointDistance(extent.b, near) ? extent.b : extent.a; };
    const folded = [];
    for (let index = 0; index < 4; index += 1) {
      const edges = [1, 2].map(edge => foldExtent(lines, `fold-edge-${index + 1}-${edge}`));
      const expected = edgesOf(index);
      foldClose(edges[0].length, expected[0], 0.9, `접은 모양 조각 ${index + 1}의 첫째 바깥 변 길이가 펼친 조각과 다릅니다`);
      foldClose(edges[1].length, expected[1], 0.9, `접은 모양 조각 ${index + 1}의 둘째 바깥 변 길이가 펼친 조각과 다릅니다`);
      const creaseEnd = farEnd(`fold-crease-${index + 1}`, foldedV);
      const chain = [creaseEnd];
      let at = creaseEnd;
      for (const edge of edges) {
        assert(pointDistance(edge.a, at) <= 0.9 || pointDistance(edge.b, at) <= 0.9, `접은 모양 조각 ${index + 1}의 바깥 변이 이어지지 않습니다.`);
        at = pointDistance(edge.a, at) <= pointDistance(edge.b, at) ? edge.b : edge.a;
        chain.push(at);
      }
      folded.push([foldedV, ...chain]);
    }
    /* 이웃한 두 조각은 접은 선 하나를 같은 끝점으로 공유한다 */
    for (let index = 0; index < 4; index += 1) {
      const next = (index + 1) % 4;
      assert(pointDistance(folded[index][folded[index].length - 1], folded[next][1]) <= 1.0, `조각 ${index + 1}과 ${next + 1}이 접은 선 끝점을 공유하지 않습니다.`);
    }
    const orderText = attribute(root, "data-fold-order") || "";
    assert(/^[0-3]{4}$/.test(orderText) && new Set(orderText).size === 4, "겹침 순서 자료가 없습니다.");
    const rank = piece => orderText.indexOf(String(piece));
    for (const line of lines.filter(item => /^fold-/.test(item.name))) {
      const mid = [(line.a[0] + line.b[0]) / 2, (line.a[1] + line.b[1]) / 2];
      const crease = /^fold-crease-(\d)$/.exec(line.name);
      const owner = crease ? null : Number(/^fold-edge-(\d)-/.exec(line.name)[1]) - 1;
      const owners = crease ? [(Number(crease[1]) + 2) % 4, Number(crease[1]) - 1] : [owner];
      const topRank = Math.max(...owners.map(rank));
      const higher = folded.filter((polygon, piece) => !owners.includes(piece) && rank(piece) > topRank);
      assert(foldCoverConsistent(line.hidden, mid, higher), `${line.name}의 점선/실선이 위에 포개진 조각과 맞지 않습니다.`);
    }
    /* 겹침 순서가 실제 접기에서 가능한가: 접은 선을 사이에 둔 두 조각 사이에 다른 조각이 끼지 않는다 */
    for (let index = 0; index < 4; index += 1) {
      const creaseEnd = folded[index][1];
      const directionVector = foldVec(foldedV, creaseEnd);
      const probe = [foldedV[0] + directionVector[0] / foldLength(directionVector) * 5, foldedV[1] + directionVector[1] / foldLength(directionVector) * 5];
      const pair = [(index + 3) % 4, index];
      for (let other = 0; other < 4; other += 1) {
        if (pair.includes(other) || !foldInsideStrict(probe, folded[other], 0.2)) continue;
        assert(!(rank(other) > Math.min(...pair.map(rank)) && rank(other) < Math.max(...pair.map(rank))), "겹침 순서가 실제 접기에서는 불가능합니다.");
      }
    }
    const labels = auditFoldMarks(fullSvg, lines, (label, vertex) => {
      if (label === `${payload.a}°`) return payload.a;
      if (label === `${payload.b}°`) return payload.b;
      throw new Error(`예상하지 못한 각호 글자 ${label}`);
    });
    for (const [mark, from, to] of [["㉠", 4, 1], ["㉡", 3, 4]]) {
      const text = labels.texts.find(item => item.content === mark);
      assert(text, `${mark} 표시가 없습니다.`);
      const vector = foldVec(V, [text.x, text.y - text.font * 0.36]);
      const toward = index => foldVec(V, ends[index - 1]);
      const total = foldAngleBetween(toward(from), toward(to));
      foldClose(foldAngleBetween(vector, toward(from)) + foldAngleBetween(vector, toward(to)), total, 0.8, `${mark}가 해당 각의 영역 안에 있지 않습니다`);
    }
    assert(auditCountMarks(fullSvg) === 2, "각호는 a°·b° 두 개뿐이어야 합니다(㉠·㉡은 호 없이 영역 안에 글자만).");
    assert(fullSvg.includes("㉠") && fullSvg.includes("㉡"), "㉠·㉡ 표시가 없습니다.");
  }
}
function auditCountMarks(fullSvg) {
  return tags(fullSvg, "path").filter(tag => /data-angle='/.test(tag)).length;
}
