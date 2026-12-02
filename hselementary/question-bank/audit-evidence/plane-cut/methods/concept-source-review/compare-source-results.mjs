// 원본 읽기(source-reading.json)와 두 계산(vertex-results.json, layer-results.json)을 맞대어 본다.
// 하나라도 어긋나면 source-verification.json을 쓰지 않고 실패한다.
// 사용: node compare-source-results.mjs <concept-source-review 폴더>
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";

const dir = path.resolve(process.argv[2] || path.dirname(fileURLToPath(import.meta.url)));
const sha = file => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const read = name => JSON.parse(fs.readFileSync(path.join(dir, name), "utf8"));
const key = p => p.join(",");
const sameSet = (a, b, label) => assert.deepEqual(a.map(key).sort(), b.map(key).sort(), label);
const reading = read("source-reading.json"), vertex = read("vertex-results.json"), polygon = read("layer-results.json");
const readingSha256 = sha(path.join(dir, "source-reading.json")), sourceSha256 = sha(path.join(dir, "..", reading.source.image));
assert.equal(sourceSha256, reading.source.sha256, "source image hash");
for (const [r, script] of [[vertex, "source-vertex-check.mjs"], [polygon, "source-layer-check.py"]]) {
  assert.equal(r.readingSha256, readingSha256, `${script}: stale reading`);
  assert.equal(r.sourceSha256, sourceSha256, `${script}: source hash`);
  assert.equal(r.scriptSha256, sha(path.join(dir, script)), `${script}: stale script`);
}
const rational = t => { const [n, d = "1"] = t.split("/"); return Number(n) / Number(d); };
const results = reading.figures.map(figure => {
  const a = vertex.figures.find(f => f.id === figure.id), b = polygon.figures.find(f => f.id === figure.id);
  const total = figure.dimensionsXYZ.reduce((s, n) => s * n, 1);
  assert.equal(a.allCells.length, total); assert.equal(b.allCells.length, total);
  const states = new Map(a.allCells.map(c => [key(c.cell), c.classification]));
  const allEqual = b.allCells.every(c => states.get(key(c.cell)) === c.classification);
  assert(allEqual, `${figure.id}: every-cell classification`);
  sameSet(a.interiorCutCells, b.interiorCutCells, `${figure.id}: cut lists`);
  sameSet(a.touchOnlyCells, b.touchOnlyCells, `${figure.id}: touch lists`);
  a.layers.forEach((layer, y) => { sameSet(layer.interiorCutCells, b.layers[y].interiorCutCells); sameSet(layer.touchOnlyCells, b.layers[y].touchOnlyCells); });
  // 두 방법의 평면이 같은지: y = alpha x + beta z + gamma 와 normal·p = rhs
  const [alpha, beta, gamma] = ["alpha", "beta", "gamma"].map(n => rational(b.planeFit[n]));
  assert(Math.abs(-a.plane.normal[0] / a.plane.normal[1] - alpha) < 1e-12 && Math.abs(-a.plane.normal[2] / a.plane.normal[1] - beta) < 1e-12 &&
    Math.abs(a.plane.rhs / a.plane.normal[1] - gamma) < 1e-12, `${figure.id}: plane fit`);
  const row = { id: figure.id, dimensionsXYZ: figure.dimensionsXYZ, enumeratedByEachMethod: total,
    interiorCutCells: b.interiorCutCells, touchOnlyCells: b.touchOnlyCells, cutCount: b.interiorCutCells.length, touchOnlyCount: b.touchOnlyCells.length,
    layerCutCountsBottomToTop: b.layers.map(l => l.interiorCutCells.length),
    allCellClassificationsEqual: allEqual, allLayerCellSetsEqual: true };
  if (figure.printedLayers) {
    // 원본에 인쇄된 동그라미 번호 칸 = 계산한 내부 절단 칸, 인쇄된 선·단면 = 계산 평면
    const residual = p => a.plane.normal.reduce((s, v, i) => s + v * p[i], 0) - a.plane.rhs;
    for (const p of Object.values(figure.points)) assert.equal(residual(p), 0, "printed vertex on plane");
    for (const layer of figure.printedLayers) {
      sameSet(layer.circledCells.map(c => c.cell), b.layers[layer.j].interiorCutCells, `printed circles layer ${layer.j + 1}`);
      layer.projectedPrintedLinesXZ.forEach((trace, i) => trace.forEach(([x, z]) => assert.equal(residual([x, layer.lineOriginsY[i], z]), 0, "printed trace on plane")));
      for (const p of layer.layer3DSectionBoundary) assert.equal(residual(p), 0, "printed section on plane");
      sameSet(layer.layer3DSectionBoundary.map(([x, , z]) => [x, z]), b.layers[layer.j].footprintXZExact.map(p => p.map(rational)), `printed slab section layer ${layer.j + 1}`);
      if (layer.layerBottomSectionAtY0) for (const p of layer.layerBottomSectionAtY0) assert.equal(residual(p), 0);
    }
    const circled = figure.printedLayers.flatMap(l => l.circledCells);
    assert.equal(circled.length, figure.printedCountEvidence.count, "printed count");
    assert.equal(circled.length, b.interiorCutCells.length, "printed count equals calculated cut count");
    row.printedCirclesMatchCalculated = true;
  }
  return row;
});
const example = reading.figures.find(f => f.id === "printed-example");
const out = { schema: "plane-cut-source-verification/v1", status: "pass-for-bounded-source-reading-and-math",
  sourceSha256, readingSha256, scriptSha256: sha(fileURLToPath(import.meta.url)),
  calculationFileSha256: Object.fromEntries(["vertex-results.json", "layer-results.json"].map(f => [f, sha(path.join(dir, f))])),
  results,
  printedPositiveEvidence: { fullConceptRequiresOriginalExamplePanel: example.panelReproduction.requiredForWholeConceptItem,
    reason: example.panelReproduction.reason, printedCircledCount: example.printedCountEvidence.count },
  boundary: "Bounded to the two figures read from PDF page 36 (printed 38); the student's handwritten answer is not used" };
fs.writeFileSync(path.join(dir, "source-verification.json"), JSON.stringify(out, null, 2) + "\n");
console.log(JSON.stringify(results.map(r => ({ id: r.id, cut: r.cutCount, touch: r.touchOnlyCount, layers: r.layerCutCountsBottomToTop }))));
