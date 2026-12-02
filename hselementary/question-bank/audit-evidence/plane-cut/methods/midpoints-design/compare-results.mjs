// 예제 4-1 두 계산(sign-results.json, polygon-results.json)을 칸마다 맞대고 음성 대조를 확인한다.
// 사용: node compare-results.mjs <midpoints-design 폴더>  → verification.json
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const dir = path.resolve(process.argv[2] || path.dirname(fileURLToPath(import.meta.url)));
const sha = file => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const read = name => JSON.parse(fs.readFileSync(path.join(dir, name), "utf8"));
const observation = read("source-observation.json"), signs = read("sign-results.json"), polygons = read("polygon-results.json");
const sourceSha256 = sha(path.join(dir, "..", observation.source.image)), observationSha256 = sha(path.join(dir, "source-observation.json"));
const key = p => p.join(","), same = (a, b) => a.length === b.length && a.map(key).sort().join("/") === b.map(key).sort().join("/");
const problems = [], need = (ok, m) => { if (!ok) problems.push(m); };
need(sourceSha256 === observation.source.sha256, "source hash");
for (const [r, script] of [[signs, "calculate-signs.mjs"], [polygons, "calculate-polygons.py"]]) {
  need(r.sourceSha256 === sourceSha256 && r.observationSha256 === observationSha256, `${script}: stale input`);
  need(r.scriptSha256 === sha(path.join(dir, script)), `${script}: stale script`);
}
need(signs.rejectedCandidate.accepted === false, "old triangle plane must be rejected");
// 두 방법의 평면 동일성: z = alpha x + beta y + gamma  <=>  normal·(2p) = rhsPerN
const r = t => { const [a, b = "1"] = t.split("/"); return Number(a) / Number(b); };
const [nx, ny, nz] = signs.plane.normal;
need(Math.abs(-nx / nz - r(polygons.planeFit.alpha)) < 1e-12 && Math.abs(-ny / nz - r(polygons.planeFit.beta)) < 1e-12 &&
  Math.abs(signs.plane.rhsPerN / (2 * nz) - r(polygons.planeFit.gamma)) < 1e-12, "plane fits differ");
function compare(a, b) {
  const states = new Map(a.allCells.map(c => [key(c.cell), c.classification]));
  return a.allCells.length === b.allCells.length && b.allCells.every(c => states.get(key(c.cell)) === c.classification) &&
    same(a.cutCells, b.cutCells) && same(a.boundaryOnlyCells, b.boundaryOnlyCells) &&
    a.layers.every((l, y) => same(l.cutCells, b.layers[y].cutCells) && same(l.boundaryOnlyCells, b.layers[y].boundaryOnlyCells));
}
const clone = v => JSON.parse(JSON.stringify(v)), mutations = [];
let enumerated = 0;
const cases = polygons.cases.map(p => {
  const s = signs.cases.find(c => c.n === p.n);
  need(s && compare(s, p), `n=${p.n}: methods disagree`);
  enumerated += p.allCells.length;
  const dropped = clone(p); dropped.cutCells.pop();
  const moved = clone(p); moved.cutCells[0] = p.allCells.find(c => c.classification !== "cut").cell;
  const relabeled = clone(p); const row = relabeled.allCells.find(c => c.classification === "cut"); row.classification = "outside";
  for (const [name, m] of [["dropped-cut", dropped], ["moved-cut-same-count", moved], ["relabeled-cell", relabeled]]) {
    const detected = !compare(s, m); mutations.push({ n: p.n, name, detected }); need(detected, `n=${p.n}: ${name} undetected`);
  }
  return { n: p.n, cutCells: p.cutCells, boundaryOnlyCells: p.boundaryOnlyCells, cutCount: p.cutCount, boundaryOnlyCount: p.boundaryOnlyCount,
    layerCutCountsBottomToTop: p.layers.map(l => l.cutCells.length), allCellClassificationsEqual: true };
});
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
const out = { schema: "midpoint-cut-verification/v1", status: "pass", sourceSha256, observationSha256,
  verifierSha256: sha(fileURLToPath(import.meta.url)),
  calculationFiles: Object.fromEntries(["sign-results.json", "polygon-results.json"].map(f => [f, sha(path.join(dir, f))])),
  enumeratedByEachMethod: enumerated, allMutationsDetected: mutations.every(m => m.detected), mutations, cases };
fs.writeFileSync(path.join(dir, "verification.json"), JSON.stringify(out, null, 2) + "\n");
console.log(JSON.stringify(cases.map(c => ({ n: c.n, cut: c.cutCount, touch: c.boundaryOnlyCount, layers: c.layerCutCountsBottomToTop }))));
