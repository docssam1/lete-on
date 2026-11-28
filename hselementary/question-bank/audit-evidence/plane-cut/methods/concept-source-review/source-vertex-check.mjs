// 방법 1(꼭짓점 부호): 원본 38쪽 개념탐구 4의 2x2x2 예시와 실제 문제(3x2x2)를 따로 계산한다.
// 앱 생성기·모델을 읽지 않는다. 입력은 사람이 원본에서 읽은 source-reading.json뿐이다.
// 사용: node source-vertex-check.mjs <concept-source-review 폴더>
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const dir = path.resolve(process.argv[2] || path.dirname(fileURLToPath(import.meta.url)));
const sha = file => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const readingFile = path.join(dir, "source-reading.json");
const reading = JSON.parse(fs.readFileSync(readingFile, "utf8"));
const imageFile = path.join(dir, "..", reading.source.image);
if (sha(imageFile) !== reading.source.sha256) throw new Error("source image hash differs from the reading");

const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
// 세 점을 지나는 평면: 정수 법선(최대공약수로 나누고 첫 0 아닌 성분을 양수로), rhs = 법선·점.
function planeThrough([a, b, c]) {
  const u = b.map((v, i) => v - a[i]), w = c.map((v, i) => v - a[i]);
  let normal = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
  const g = normal.reduce((s, v) => gcd(s, v), 0);
  if (!g) throw new Error("collinear points");
  normal = normal.map(v => v / g);
  if (normal.find(v => v !== 0) < 0) normal = normal.map(v => -v);
  normal = normal.map(v => v + 0);
  return { normal, rhs: dot(normal, a) };
}
// 쌓기나무 한 칸의 꼭짓점 8개에서 (법선·점 - rhs)의 부호를 본다.
function classify(cell, plane) {
  const values = [];
  for (const dx of [0, 1]) for (const dy of [0, 1]) for (const dz of [0, 1]) values.push(dot(plane.normal, [cell[0] + dx, cell[1] + dy, cell[2] + dz]) - plane.rhs);
  const min = Math.min(...values), max = Math.max(...values);
  return { min, max, classification: min < 0 && max > 0 ? "interior-cut" : min <= 0 && max >= 0 ? "touch-only" : "outside" };
}

const figures = reading.figures.map(figure => {
  const [w, h, d] = figure.dimensionsXYZ, plane = planeThrough(Object.values(figure.points));
  for (const [name, p] of Object.entries(figure.points)) if (dot(plane.normal, p) !== plane.rhs) throw new Error(`point ${name} off plane`);
  const allCells = [];
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) for (let z = 0; z < d; z++) {
    const r = classify([x, y, z], plane);
    allCells.push({ cell: [x, y, z], minValue: r.min, maxValue: r.max, classification: r.classification });
  }
  const pick = (kind, y) => allCells.filter(c => c.classification === kind && (y === undefined || c.cell[1] === y)).map(c => c.cell);
  return { id: figure.id, dimensionsXYZ: figure.dimensionsXYZ, points: figure.points, plane,
    enumeratedCellCount: allCells.length, allCells, interiorCutCells: pick("interior-cut"), touchOnlyCells: pick("touch-only"),
    layers: Array.from({ length: h }, (_, y) => ({ j: y, interiorCutCells: pick("interior-cut", y), touchOnlyCells: pick("touch-only", y) })) };
});

const out = { schema: "plane-cut-source-vertex-check/v1", method: "vertex-sign: a cell is cut when its 8 corners lie strictly on both sides of the plane; touch-only when the extreme value is exactly 0",
  readingSha256: sha(readingFile), sourceSha256: reading.source.sha256, scriptSha256: sha(fileURLToPath(import.meta.url)), figures };
fs.writeFileSync(path.join(dir, "vertex-results.json"), JSON.stringify(out, null, 2) + "\n");
console.log(JSON.stringify(figures.map(f => ({ id: f.id, cut: f.interiorCutCells.length, touch: f.touchOnlyCells.length }))));
