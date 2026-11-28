// 예제 4-1(원본 38쪽): 정육면체의 여섯 모서리 중점 A~F를 지나는 평면. 방법 1(꼭짓점 부호).
// 중점은 source-observation.json(사람이 원본 그림에서 읽은 "어느 모서리의 중점인가")에서 만든다.
// 좌표는 두 배 좌표(단위 정육면체 모서리 양 끝 합)로 정수 계산한다. 앱 생성기·모델을 읽지 않는다.
// 사용: node calculate-signs.mjs <midpoints-design 폴더>
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const dir = path.resolve(process.argv[2] || path.dirname(fileURLToPath(import.meta.url)));
const sha = file => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const observationFile = path.join(dir, "source-observation.json");
const observation = JSON.parse(fs.readFileSync(observationFile, "utf8"));
const sourceSha256 = sha(path.join(dir, "..", observation.source.image));
if (sourceSha256 !== observation.source.sha256) throw new Error("source image hash");
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
function planeThrough([a, b, c]) {
  const u = b.map((v, i) => v - a[i]), w = c.map((v, i) => v - a[i]);
  let normal = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
  const g = normal.reduce((s, v) => gcd(s, v), 0);
  if (!g) throw new Error("collinear");
  normal = normal.map(v => v / g);
  if (normal.find(v => v !== 0) < 0) normal = normal.map(v => -v);
  return { normal: normal.map(v => v + 0), rhs: dot(normal, a) };
}
// 단위 정육면체에서 두 배 좌표 중점 = 모서리 양 끝의 합
const points2Unit = Object.fromEntries(Object.entries(observation.edgeEndpointsUnit).map(([name, [a, b]]) => [name, a.map((v, i) => v + b[i])]));
const names = observation.sectionCycle;
const plane = planeThrough(names.slice(0, 3).map(n => points2Unit[n]));
const pointResiduals = Object.fromEntries(names.map(n => [n, dot(plane.normal, points2Unit[n]) - plane.rhs]));
if (Object.values(pointResiduals).some(v => v !== 0)) throw new Error("six midpoints are not coplanar");
// 비교용 후보: 세 꼭짓점(위 왼쪽 앞, 위 오른쪽 뒤, 아래 오른쪽 앞)을 지나는 개념탐구 평면. 여섯 중점을 지나지 않으면 기각.
const candidate = planeThrough([[0, 2, 0], [2, 2, 2], [2, 0, 0]]);
const candidateResiduals = Object.fromEntries(names.map(n => [n, dot(candidate.normal, points2Unit[n]) - candidate.rhs]));
const rejectedCandidate = { description: "plane through cube vertices top-left-front, top-right-back, bottom-right-front (exploration triangle)",
  normal: candidate.normal, rhsPerN: candidate.rhs, residuals: candidateResiduals, accepted: Object.values(candidateResiduals).every(v => v === 0) };
const cases = observation.verifySizes.map(n => {
  // 크기 n에서 두 배 좌표 평면: normal·(2p) = rhs * n
  const allCells = [];
  for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) for (let z = 0; z < n; z++) {
    const values = [];
    for (const dx of [0, 1]) for (const dy of [0, 1]) for (const dz of [0, 1]) values.push(dot(plane.normal, [2 * (x + dx), 2 * (y + dy), 2 * (z + dz)]) - plane.rhs * n);
    const min = Math.min(...values), max = Math.max(...values);
    allCells.push({ cell: [x, y, z], classification: min < 0 && max > 0 ? "cut" : min <= 0 && max >= 0 ? "boundary-only" : "outside" });
  }
  const pick = (kind, y) => allCells.filter(c => c.classification === kind && (y === undefined || c.cell[1] === y)).map(c => c.cell);
  const cutCells = pick("cut"), boundaryOnlyCells = pick("boundary-only");
  return { n, enumeratedCellCount: allCells.length, allCells, cutCells, boundaryOnlyCells, cutCount: cutCells.length, boundaryOnlyCount: boundaryOnlyCells.length,
    layers: Array.from({ length: n }, (_, y) => ({ j: y, cutCells: pick("cut", y), boundaryOnlyCells: pick("boundary-only", y) })) };
});
const out = { schema: "midpoint-cut-sign-results/v1", method: "vertex-sign in doubled integer coordinates",
  sourceSha256, observationSha256: sha(observationFile), scriptSha256: sha(fileURLToPath(import.meta.url)),
  points2Unit, plane: { normal: plane.normal, rhsPerN: plane.rhs, coordinates: "doubled coordinates; plane is normal·(2p) = rhsPerN·n", pointResiduals },
  rejectedCandidate, cases };
fs.writeFileSync(path.join(dir, "sign-results.json"), JSON.stringify(out, null, 2) + "\n");
console.log(JSON.stringify(cases.map(c => ({ n: c.n, cut: c.cutCount, touch: c.boundaryOnlyCount, layers: c.layers.map(l => l.cutCells.length) }))));
