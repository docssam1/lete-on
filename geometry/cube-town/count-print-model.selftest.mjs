import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { levels } from "../games/count-heights/levels.js";
import { countLayers, topPlacesVisible } from "./count-print-model.js";

// Audit the ray-based decision independently against the renderer's actual
// painter order and polygons, rather than copying its ray-intersection math.
const source = readFileSync(new URL("./print.js", import.meta.url), "utf8");
const start = source.indexOf("function cubeFaces(");
const end = source.indexOf("\nfunction ", start + 1);
const { cubeFaces } = vm.runInNewContext(`${source.slice(start, end)}; ({cubeFaces});`);
function inside([px, py], polygon) {
  let hit = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [x, y] = polygon[i], [otherX, otherY] = polygon[j];
    if ((y > py) !== (otherY > py) && px < (otherX - x) * (py - y) / (otherY - y) + x) hit = !hit;
  }
  return hit;
}

let direct = 0, layered = 0;
for (const problem of levels.flatMap((level) => level.pool)) {
  const before = JSON.stringify(problem);
  const layers = countLayers(problem.heights);
  assert.equal(layers.length, problem.maxHeight);
  let total = 0;
  for (let z = 0; z < problem.board[1]; z += 1) for (let x = 0; x < problem.board[0]; x += 1) {
    let column = 0;
    layers.forEach((layer, floor) => {
      assert.equal(layer[z][x], problem.heights[z][x] >= floor + 1, problem.id);
      if (layer[z][x]) { column += 1; total += 1; }
    });
    assert.equal(column, problem.heights[z][x], problem.id);
  }
  assert.equal(total, problem.answer.total, `${problem.id}: layer counts preserve total`);
  if (topPlacesVisible(problem.heights)) {
    direct += 1;
    const cubes = problem.heights.flatMap((row, z) => row.flatMap((height, x) =>
      Array.from({ length: height }, (_, y) => ({ x, z, y }))));
    cubes.sort((a, b) => (a.x + a.z + a.y * .01) - (b.x + b.z + b.y * .01));
    const faces = cubes.flatMap((cube) => {
      const polygons = cubeFaces(cube.x, cube.z, cube.y, 0, 0, 1);
      return ["left", "right", "top"].map((name) => ({ ...cube, name, polygon: polygons[name] }));
    });
    for (let z = 0; z < problem.board[1]; z += 1) for (let x = 0; x < problem.board[0]; x += 1) {
      const height = problem.heights[z][x];
      if (!height) continue;
      const top = cubeFaces(x, z, height - 1, 0, 0, 1).top;
      const cx = top.reduce((sum, point) => sum + point[0] / 4, 0);
      const cy = top.reduce((sum, point) => sum + point[1] / 4, 0);
      for (let i = 0; i < 9; i += 1) {
        const point = i === 0 ? [cx, cy] : [cx + .24 * Math.cos(i * Math.PI / 4), cy + .18 * Math.sin(i * Math.PI / 4)];
        const visible = faces.findLast((face) => inside(point, face.polygon));
        assert(visible && visible.name === "top" && visible.x === x && visible.z === z && visible.y === height - 1,
          `${problem.id}: writing spot is obscured at ${x},${z}`);
      }
    }
  } else layered += 1;
  assert.equal(JSON.stringify(problem), before, `${problem.id}: source data must stay unchanged`);
}
assert(direct > 0 && layered > 0, "cover both printed counting methods");
assert.equal(topPlacesVisible([[1, 1], [0, 2]]), false, "a foreground tower hides a rear writing spot");
console.log(`Count print model passed: 100 unchanged problems; ${direct} direct, ${layered} layered; layer totals and independent painted-face visibility.`);
