// 예제 4-2 독립 검산 1: 원본 읽기(source-reading.json)의 네 점으로 BigInt 평면을 만들고, 64칸 각각의 꼭짓점 8개 부호로 분류한다.
// 실행 위치: 증거 폴더 four-vertex-design/ (빌더가 복사·실행). 앱 코드를 읽지 않는다.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const sha = file => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const readingFile = path.join(here, "source-reading.json"), reading = JSON.parse(fs.readFileSync(readingFile, "utf8"));
const sourceFile = path.resolve(here, reading.source.file);
if (sha(sourceFile) !== reading.source.sha256) throw new Error("source image changed since reading");
const [nx, ny, nz] = reading.dimensionsXYZ, P = reading.points;
const big = p => p.map(BigInt), sub = (a, b) => a.map((v, i) => v - b[i]);
const babs = v => v < 0n ? -v : v, gcd = (a, b) => { a = babs(a); b = babs(b); while (b) [a, b] = [b, a % b]; return a; };
const a = big(P.da), u = sub(big(P.ra), a), w = sub(big(P.ga), a);
let normal = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
const g = normal.reduce(gcd, 0n); if (!g) throw new Error("degenerate plane");
normal = normal.map(v => v / g); if (normal.find(v => v !== 0n) < 0n) normal = normal.map(v => -v);
const rhs = normal.reduce((s, v, i) => s + v * a[i], 0n);
for (const name of Object.keys(P)) if (normal.reduce((s, v, i) => s + v * BigInt(P[name][i]), 0n) !== rhs) throw new Error(`${name} not on plane`);
const allCells = [];
for (let x = 0; x < nx; x++) for (let y = 0; y < ny; y++) for (let z = 0; z < nz; z++) {
  let min = null, max = null;
  for (const X of [x, x + 1]) for (const Y of [y, y + 1]) for (const Z of [z, z + 1]) {
    const v = normal[0] * BigInt(X) + normal[1] * BigInt(Y) + normal[2] * BigInt(Z) - rhs;
    if (min === null || v < min) min = v; if (max === null || v > max) max = v;
  }
  allCells.push({ cell: [x, y, z], classification: min < 0n && max > 0n ? "cut" : min <= 0n && max >= 0n ? "touch-only" : "outside" });
}
const pick = kind => allCells.filter(c => c.classification === kind).map(c => c.cell);
const cutCells = pick("cut"), touchOnlyCells = pick("touch-only");
const layers = Array.from({ length: ny }, (_, j) => ({ j, layer: j + 1, cutCells: cutCells.filter(c => c[1] === j), touchOnlyCells: touchOnlyCells.filter(c => c[1] === j) }));
const result = { method: "BigInt plane from source points and eight-corner signs", sourceSha256: sha(sourceFile), readingSha256: sha(readingFile), scriptSha256: sha(fileURLToPath(import.meta.url)),
  plane: { normal: normal.map(Number), rhs: Number(rhs) }, cutCells, touchOnlyCells, cutCount: cutCells.length, touchOnlyCount: touchOnlyCells.length, layers, allCells };
fs.writeFileSync(path.join(here, "vertex-results.json"), JSON.stringify(result, null, 2) + "\n");
console.log(`check-vertices: cut ${cutCells.length}, touch ${touchOnlyCells.length}, plane ${result.plane.normal}·p=${result.plane.rhs}`);
