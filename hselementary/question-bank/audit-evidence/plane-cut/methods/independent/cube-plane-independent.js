"use strict";
// 미션 3(원본 39쪽): 쌓기나무 n×n×n 정육면체를 꼭짓점 A, B, C를 지나는 평면으로 자를 때 잘린 쌓기나무.
// 두 방법을 따로 계산해 비교한다.
//   방법 1(꼭짓점 부호): 칸의 꼭짓점 8개가 평면 양쪽에 엄밀히 걸치면 잘림, 극값이 정확히 0이면 닿기만 함.
//   방법 2(층별 2D 다각형): 층 j마다 평면이 j<=y<=j+1인 띠를 위에서 본 영역으로 보고, 칸의 정사각형을 그 띠로
//         정확한 유리수(BigInt) 클리핑. 넓이>0이면 잘림, 넓이 0이지만 비지 않으면 닿기만 함.
// 앱 생성기·모델을 읽지 않는다. 입력: mission3-source-reading.json(원본에서 사람이 읽은 꼭짓점 위치).
// 사용: node cube-plane-independent.js <independent 폴더>
const fs = require("node:fs"), path = require("node:path"), crypto = require("node:crypto");
const dir = path.resolve(process.argv[2] || __dirname);
const sha = file => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const input = JSON.parse(fs.readFileSync(path.join(dir, "mission3-source-reading.json"), "utf8"));
if (sha(path.join(dir, "..", input.source.image)) !== input.source.sha256) throw new Error("source image hash");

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
// --- 유리수(BigInt) ---
const bgcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
const Q = (n, d = 1n) => { n = BigInt(n); d = BigInt(d); if (d < 0n) { n = -n; d = -d; } const g = bgcd(n, d) || 1n; return { n: n / g, d: d / g }; };
const add = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d), sub = (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a, b) => Q(a.n * b.n, a.d * b.d), div = (a, b) => Q(a.n * b.d, a.d * b.n);
const sign = a => (a.n > 0n ? 1 : a.n < 0n ? -1 : 0), eq = (a, b) => a.n === b.n && a.d === b.d;
// 반평면 f(p) >= 0 으로 다각형 자르기(경계 포함)
function clip(poly, f) {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const s = poly[i], e = poly[(i + 1) % poly.length], fs_ = f(s), fe = f(e);
    if (sign(fs_) >= 0) out.push(s);
    if (sign(fs_) * sign(fe) < 0) { const t = div(fs_, sub(fs_, fe)); out.push(s.map((v, k) => add(v, mul(t, sub(e[k], v))))); }
  }
  return out.filter((p, i) => !out.slice(0, i).some(q => eq(q[0], p[0]) && eq(q[1], p[1])));
}
function area2(poly) { let s = Q(0); for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length]; s = add(s, sub(mul(a[0], b[1]), mul(b[0], a[1]))); } return s; }

function solve(n) {
  const points = Object.fromEntries(Object.entries(input.coordinateInterpretation.mission3).map(([k, p]) => [k, p.map(v => v * n / input.coordinateInterpretation.referenceN)]));
  const plane = planeThrough(Object.values(points));
  for (const p of Object.values(points)) if (dot(plane.normal, p) !== plane.rhs) throw new Error("point off plane");
  const [a, b, c] = plane.normal; if (!b) throw new Error("2D layer method needs a y-term");
  // 위에서 본 점 (x,z)에서 평면의 높이 y = (rhs - a x - c z) / b
  const height = (x, z) => div(sub(sub(Q(plane.rhs), mul(Q(a), x)), mul(Q(c), z)), Q(b));
  const vertex = [], twoD = [], twoDTouch = [], vertexTouch = [], cells = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (let z = 0; z < n; z++) {
    const cell = [x, y, z]; cells.push(cell);
    const values = [];
    for (const dx of [0, 1]) for (const dy of [0, 1]) for (const dz of [0, 1]) values.push(dot(plane.normal, [x + dx, y + dy, z + dz]) - plane.rhs);
    const min = Math.min(...values), max = Math.max(...values);
    if (min < 0 && max > 0) vertex.push(cell); else if (min <= 0 && max >= 0) vertexTouch.push(cell);
    let poly = [[Q(x), Q(z)], [Q(x + 1), Q(z)], [Q(x + 1), Q(z + 1)], [Q(x), Q(z + 1)]];
    poly = clip(poly, ([px, pz]) => sub(height(px, pz), Q(y)));
    poly = clip(poly, ([px, pz]) => sub(Q(y + 1), height(px, pz)));
    if (poly.length && sign(area2(poly)) !== 0) twoD.push(cell); else if (poly.length) twoDTouch.push(cell);
  }
  const key = p => p.join(","), same = (p, q) => p.length === q.length && p.map(key).sort().join("/") === q.map(key).sort().join("/");
  const layers = Array.from({ length: n }, (_, y) => {
    const twoDVoxels = twoD.filter(cell => cell[1] === y), vertexSignVoxels = vertex.filter(cell => cell[1] === y);
    return { y: [y, y + 1], twoDVoxels, vertexSignVoxels, twoDCount: twoDVoxels.length, vertexSignCount: vertexSignVoxels.length,
      coordinateSetsEqual: same(twoDVoxels, vertexSignVoxels),
      touchTwoD: twoDTouch.filter(cell => cell[1] === y).length, touchVertexSign: vertexTouch.filter(cell => cell[1] === y).length };
  });
  const compare = (cuts, touches) => same(cuts, vertex) && same(touches, vertexTouch);
  const negativeControls = {
    droppedCutVoxel: { mismatchDetected: !compare(twoD.slice(0, -1), twoDTouch) },
    movedCutSameCount: { mismatchDetected: !compare([cells.find(cell => !twoD.some(t => key(t) === key(cell)))].concat(twoD.slice(1)), twoDTouch) },
    shiftedPlaneVertexSign: { mismatchDetected: !same(twoD, cells.filter(([x, y, z]) => {
      const values = []; for (const dx of [0, 1]) for (const dy of [0, 1]) for (const dz of [0, 1]) values.push(dot(plane.normal, [x + dx, y + dy, z + dz]) - plane.rhs - 1);
      return Math.min(...values) < 0 && Math.max(...values) > 0; })) }
  };
  // 닿기만 한 칸이 있을 때만 그 칸을 잘린 칸으로 센 대조를 넣는다.
  if (twoDTouch.length) negativeControls.touchCountedAsCut = { mismatchDetected: !compare(twoD.concat([twoDTouch[0]]), twoDTouch.slice(1)) };
  return { n, points, plane, totalCubes: cells.length, twoDCubesEvaluated: cells.length, vertexSignCubesEvaluated: cells.length,
    byVertexSignVoxelList: vertex, by2dVoxelList: twoD, cutCountByVertexSigns: vertex.length, cutCountByLayer2dPolygons: twoD.length,
    boundaryTouchesExcluded: twoDTouch.map(voxel => ({ voxel })), boundaryTouchesByVertexSigns: vertexTouch.length,
    methodsAgree: compare(twoD, twoDTouch), allCoordinatesEqual: same(vertex, twoD), allLayerCoordinatesEqual: layers.every(l => l.coordinateSetsEqual),
    layers, negativeControls };
}
const results = input.sizes.map(solve);
const out = { schema: "independent-cube-plane-review/v1", source: input.source, coordinateInterpretation: input.coordinateInterpretation,
  methods: ["vertex-sign over 8 corners", "per-layer 2D strip clipping with exact BigInt rationals"],
  scriptSha256: sha(__filename), inputSha256: sha(path.join(dir, "mission3-source-reading.json")),
  verificationIntegrity: { firstMethodSelectionIndependent: true, secondMethodSelectionIndependent: true,
    appGeneratorUsed: false, originalSourceLocked: true, sourceWritePerformed: false,
    allMethodsAgree: results.every(r => r.methodsAgree && r.allLayerCoordinatesEqual) },
  results };
if (!out.verificationIntegrity.allMethodsAgree || results.some(r => Object.values(r.negativeControls).some(c => !c.mismatchDetected))) {
  console.error("methods disagree or a negative control was not detected"); process.exit(1);
}
fs.writeFileSync(path.join(dir, "results.json"), JSON.stringify(out, null, 2) + "\n");
console.log(JSON.stringify(results.map(r => ({ n: r.n, cut: r.by2dVoxelList.length, touch: r.boundaryTouchesExcluded.length, layers: r.layers.map(l => l.twoDCount) }))));
