// Fixed paper views cannot be orbited like the game. Keep every existing
// heightmap and provide countable layer diagrams when a top writing spot is
// hidden by another column. No student answer values are generated here.
export function countLayers(heights) {
  const max = Math.max(...heights.flat());
  return Array.from({ length: max }, (_, layer) =>
    heights.map((row) => row.map((height) => height > layer)));
}

export function topPlacesVisible(heights) {
  const depth = .48;
  const cubeHeight = .72;
  return heights.every((row, z) => row.every((height, x) => {
    if (!height) return true;
    // A slightly wider envelope than the actual input ellipse, including
    // its border. Test rays from the top plane toward the fixed camera.
    return Array.from({ length: 9 }, (_, index) => index === 0 ? [0, 0] : [
      .24 * Math.cos(index * Math.PI / 4),
      .18 * Math.sin(index * Math.PI / 4)
    ]).every(([px, py]) => {
      const startX = x + .5 + py / depth + px;
      const startZ = z + .5 + py / depth - px;
      return heights.every((otherRow, otherZ) => otherRow.every((otherHeight, otherX) => {
        if (!otherHeight || (otherX === x && otherZ === z)) return true;
        const enter = Math.max(0, otherX - startX, otherZ - startZ);
        const exit = Math.min(otherX + 1 - startX, otherZ + 1 - startZ);
        return exit <= enter || height + enter * depth / cubeHeight >= otherHeight - 1e-8;
      }));
    });
  }));
}
