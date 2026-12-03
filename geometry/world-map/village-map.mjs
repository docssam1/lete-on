import { createVillageRoad } from "./village-road.mjs?v=1";

export const mapWidth = 1881;
export const mapHeight = 836;
export const walkingSpeed = 120;
export const mapPoint = ([x, y]) => ({ x: x * 100 / mapWidth, y: y * 100 / mapHeight });
export const spawn = mapPoint([609, 420]);
export const patrols = [
  { from: [471, 417], to: [164, 381], speed: 46, pause: 1150 },
  { from: [753, 395], to: [997, 402], speed: 53, pause: 1600 },
  { from: [1389, 435], to: [1518, 380], speed: 43, pause: 1300 }
];

// Bounds cover the illustrated building; arrival coordinates are on the path.
export const destinations = [
  { id: "cubeCastle", bounds: [78, 118, 241, 259], arrival: [157, 365], nameKey: "cubeTown", href: "../cube-town/" },
  { id: "origamiStudio", bounds: [350, 118, 230, 260], arrival: [470, 370], nameKey: "origamiStudio", href: "../origami-studio/" },
  { id: "mirrorManor", bounds: [627, 162, 251, 217], arrival: [759, 371], nameKey: "mirrorManor", href: "../mirror-manor/" },
  { id: "geoboardYard", bounds: [928, 129, 224, 255], arrival: [1009, 379], nameKey: "geoboardYard", href: "../geoboard/" },
  { id: "crystalPlaza", bounds: [85, 444, 311, 247], arrival: [247, 688], nameKey: "geometryLab", href: "../lab/index.html" },
  { id: "shapeGarden", bounds: [743, 507, 312, 180], arrival: [873, 505], nameKey: "shapeGarden", href: "../shape-garden/" },
  { id: "pathWalk", bounds: [420, 502, 243, 188], arrival: [575, 519], nameKey: "pathWalk", href: "../games/path-walk/" },
  { id: "spatialDistrict", bounds: [1341, 52, 359, 329], arrival: [1518, 380], nameKey: "spatialDistrict", href: "../solid-vista/" },
  { id: "coordinateDistrict", bounds: [1455, 385, 344, 350], arrival: [1475, 528], nameKey: "coordinateDistrict", roadmap: true }
];

const sidewalks = [
  [[107, 439], [154, 422], [206, 411], [342, 417], [471, 417], [609, 420],
    [740, 411], [806, 415], [977, 417], [1049, 412], [1119, 433], [1190, 435],
    [1254, 438], [1389, 435], [1464, 430], [1500, 416], [1518, 380]],
  [[206, 411], [181, 400], [164, 381], [157, 365]],
  [[471, 417], [467, 393], [470, 370]],
  [[740, 411], [753, 395], [759, 371]],
  [[977, 417], [997, 402], [1009, 379]],
  [[806, 415], [831, 425], [851, 446], [873, 505]],
  [[609, 420], [609, 467], [605, 494], [593, 512], [575, 519], [517, 521],
    [515, 562], [626, 563], [634, 650], [561, 651], [548, 613], [446, 613],
    [446, 677], [427, 706], [384, 722], [320, 730], [270, 716], [247, 688]],
  [[1389, 435], [1397, 487], [1414, 512], [1440, 524], [1475, 528]]
];

export const villageRoad = createVillageRoad(
  sidewalks.map((road) => road.map(([x, y]) => [x * 100 / mapWidth, y * 100 / mapHeight])),
  mapWidth / mapHeight
);

export function villageWalk(from, to) {
  const origin = { ...from };
  const route = villageRoad.route(origin, to);
  let length = 0;
  const segments = [];
  for (let i = 1; i < route.length; i += 1) {
    const a = route[i - 1];
    const b = route[i];
    const size = villageRoad.distance(a, b) * mapHeight / 100;
    if (!size) continue;
    segments.push({ a, b, size, start: length });
    length += size;
  }
  function sample(distance) {
    if (!segments.length) return { x: origin.x, y: origin.y, dx: 0 };
    const position = Math.max(0, Math.min(length, distance));
    const { a, b, size, start } = segments.find((edge) => position < edge.start + edge.size) ?? segments.at(-1);
    const t = (position - start) / size;
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, dx: b.x - a.x };
  }
  return { length, sample };
}
