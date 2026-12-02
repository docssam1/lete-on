// 직육면체 두 계산(꼭짓점 부호·분수 다각형)을 칸마다 맞대고, 일부러 틀린 목록(음성 대조)을 잡아내는지 본다.
// 사용: node rectangular-variants-compare.mjs <concept-source-review 폴더>  → rectangular-variants-verification.json
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const dir = path.resolve(process.argv[2] || path.dirname(fileURLToPath(import.meta.url)));
const sha = file => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const read = name => JSON.parse(fs.readFileSync(path.join(dir, name), "utf8"));
const inputFile = path.join(dir, "rectangular-variants-source-reading.json"), inputSha256 = sha(inputFile);
const vertex = read("rectangular-variants-vertex-results.json"), polygon = read("rectangular-variants-polygon-results.json");
const key = p => p.join(",");
const sameSet = (a, b) => a.length === b.length && new Set(a.map(key)).size === a.length && a.map(key).sort().join("/") === b.map(key).sort().join("/");
const problems = [];
const need = (ok, message) => { if (!ok) problems.push(message); };
for (const [r, script] of [[vertex, "rectangular-variants-vertices.mjs"], [polygon, "rectangular-variants-polygons.py"]]) {
  need(r.inputSha256 === inputSha256, `${script}: stale input`);
  need(r.scriptSha256 === sha(path.join(dir, script)), `${script}: stale script`);
}
function compare(a, b) {
  const states = new Map(a.allCells.map(c => [key(c.cell), c.classification]));
  return a.allCells.length === b.allCells.length && b.allCells.every(c => states.get(key(c.cell)) === c.classification) &&
    sameSet(a.cutCells, b.cutCells) && sameSet(a.touchOnlyCells, b.touchOnlyCells) &&
    a.layers.every((l, y) => sameSet(l.cutCells, b.layers[y].cutCells) && sameSet(l.touchOnlyCells, b.layers[y].touchOnlyCells));
}
const clone = v => JSON.parse(JSON.stringify(v));
const controls = [];
const cases = vertex.cases.map((a, index) => {
  const b = polygon.cases[index], ok = a.id === b.id && compare(a, b);
  need(ok, `${a.id}: methods disagree`);
  // 음성 대조: 칸 하나 빼기, 같은 개수로 칸 옮기기, 닿기만 한 칸을 잘린 칸으로 세기
  const dropped = clone(b); dropped.cutCells.pop();
  const moved = clone(b); const outside = b.allCells.find(c => c.classification !== "cut");
  moved.cutCells[0] = outside.cell;
  const touchAsCut = clone(b); if (touchAsCut.touchOnlyCells.length) touchAsCut.cutCells.push(touchAsCut.touchOnlyCells.pop());
  for (const [name, m] of [["dropped-cut-cell", dropped], ["moved-cut-same-count", moved], ["touch-counted-as-cut", touchAsCut]]) {
    if (name === "touch-counted-as-cut" && !b.touchOnlyCells.length) continue;
    const detected = !compare(a, m); controls.push({ case: a.id, name, mismatchDetected: detected }); need(detected, `${a.id}: ${name} not detected`);
  }
  return { id: a.id, dimensionsXYZ: a.dimensionsXYZ, cutCount: b.cutCount, touchOnlyCount: b.touchOnlyCount,
    layerCutCountsBottomToTop: b.layers.map(l => l.cutCells.length), allCellClassificationsEqual: ok };
});
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
const out = { schema: "rectangular-variants-verification/v1", status: "pass-bounded-independent-math", inputSha256,
  scriptSha256: sha(fileURLToPath(import.meta.url)),
  calculationFiles: Object.fromEntries(["rectangular-variants-vertex-results.json", "rectangular-variants-polygon-results.json"].map(f => [f, sha(path.join(dir, f))])),
  cases, negativeControls: { allDetected: controls.every(c => c.mismatchDetected), controls } };
fs.writeFileSync(path.join(dir, "rectangular-variants-verification.json"), JSON.stringify(out, null, 2) + "\n");
console.log(JSON.stringify(cases));
