// 방법 1(꼭짓점 부호): 개념탐구 4 직육면체(원본 3x2x2와 변형 4x3x3, 5x4x4)를 꼭짓점 A, B, C를 지나는 평면으로 자를 때.
// 점은 rectangular-variants-source-reading.json의 pointTemplate(원본 그림에서 읽은 꼭짓점 위치)에서 만든다.
// 앱 생성기·모델을 읽지 않는다. 사용: node rectangular-variants-vertices.mjs <concept-source-review 폴더>
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const dir = path.resolve(process.argv[2] || path.dirname(fileURLToPath(import.meta.url)));
const sha = file => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const inputFile = path.join(dir, "rectangular-variants-source-reading.json");
const input = JSON.parse(fs.readFileSync(inputFile, "utf8"));
if (sha(path.join(dir, "..", "source-pdf-36.png")) !== input.sourceReading.sourceImageSha256) throw new Error("source image hash");

const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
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
const cases = input.finiteCases.map(item => {
  const [width, height, depth] = item.dimensionsXYZ, parameters = { width, height, depth };
  const points = Object.fromEntries(Object.entries(input.sourceReading.pointTemplate).map(([n, p]) => [n, p.map(v => typeof v === "string" ? parameters[v] : v)]));
  const plane = planeThrough(Object.values(points));
  const allCells = [];
  for (let x = 0; x < width; x++) for (let y = 0; y < height; y++) for (let z = 0; z < depth; z++) {
    const values = [];
    for (const dx of [0, 1]) for (const dy of [0, 1]) for (const dz of [0, 1]) values.push(dot(plane.normal, [x + dx, y + dy, z + dz]) - plane.rhs);
    const min = Math.min(...values), max = Math.max(...values);
    allCells.push({ cell: [x, y, z], minValue: min, maxValue: max,
      classification: min < 0 && max > 0 ? "cut" : min <= 0 && max >= 0 ? "touch-only" : "outside" });
  }
  const pick = (kind, y) => allCells.filter(c => c.classification === kind && (y === undefined || c.cell[1] === y)).map(c => c.cell);
  const cutCells = pick("cut"), touchOnlyCells = pick("touch-only");
  return { id: item.id, dimensionsXYZ: item.dimensionsXYZ, points, plane, enumeratedCellCount: allCells.length, allCells,
    cutCells, touchOnlyCells, cutCount: cutCells.length, touchOnlyCount: touchOnlyCells.length,
    layers: Array.from({ length: height }, (_, y) => ({ j: y, cutCells: pick("cut", y), touchOnlyCells: pick("touch-only", y) })) };
});
const out = { schema: "rectangular-variants-vertex-results/v1", method: "vertex-sign over all 8 corners of every unit cell",
  inputSha256: sha(inputFile), sourceSha256: input.sourceReading.sourceImageSha256, scriptSha256: sha(fileURLToPath(import.meta.url)), cases };
fs.writeFileSync(path.join(dir, "rectangular-variants-vertex-results.json"), JSON.stringify(out, null, 2) + "\n");
console.log(JSON.stringify(cases.map(c => ({ id: c.id, cut: c.cutCount, touch: c.touchOnlyCount, layers: c.layers.map(l => l.cutCells.length) }))));
