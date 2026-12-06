// 예제 4-2: 두 독립 검산(vertex-results.json, layer-results.json)이 칸마다 같은지 확인하고 verification.json을 쓴다.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const json = file => JSON.parse(fs.readFileSync(path.join(here, file), "utf8"));
const sha = file => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const vertices = json("vertex-results.json"), layers = json("layer-results.json"), reading = json("source-reading.json");
const key = cells => cells.map(c => c.join(",")).sort();
assert.equal(vertices.sourceSha256, layers.sourceSha256); assert.equal(vertices.readingSha256, layers.readingSha256);
assert.equal(vertices.readingSha256, sha(path.join(here, "source-reading.json")));
assert.equal(vertices.allCells.length, reading.dimensionsXYZ.reduce((a, b) => a * b, 1));
const kinds = new Map(layers.allCells.map(c => [c.cell.join(","), c.classification]));
for (const c of vertices.allCells) assert.equal(kinds.get(c.cell.join(",")), c.classification, `cell ${c.cell}`);
assert.deepEqual(key(vertices.cutCells), key(layers.cutCells)); assert.deepEqual(key(vertices.touchOnlyCells), key(layers.touchOnlyCells));
vertices.layers.forEach((row, j) => { assert.deepEqual(key(row.cutCells), key(layers.layers[j].cutCells)); assert.deepEqual(key(row.touchOnlyCells), key(layers.layers[j].touchOnlyCells)); });
const verification = { decision: "two-independent-methods-agree", sourceSha256: vertices.sourceSha256, readingSha256: vertices.readingSha256,
  vertexScriptSha256: vertices.scriptSha256, layerScriptSha256: layers.scriptSha256, plane: vertices.plane,
  cutCells: vertices.cutCells, touchOnlyCells: vertices.touchOnlyCells, cutCount: vertices.cutCount, touchOnlyCount: vertices.touchOnlyCount,
  layers: vertices.layers.map(row => ({ j: row.j, layer: row.layer, cutCells: row.cutCells, touchOnlyCells: row.touchOnlyCells })) };
fs.writeFileSync(path.join(here, "verification.json"), JSON.stringify(verification, null, 2) + "\n");
console.log(`compare-results: agree on ${vertices.allCells.length} cells; cut ${verification.cutCount}, touch ${verification.touchOnlyCount}`);
