(() => {
  "use strict";

  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("6-1 부피 개념탐구 2 생성기를 불러오지 못했습니다.");

  const generatorKey = "sourceGrade6VolumeE2";
  const ids = Object.freeze([
    "6-1-u6-e2-exploration", "6-1-u6-e2-example-1", "6-1-u6-e2-example-2", "6-1-u6-e2-example-3", "6-1-u6-e2-example-4", "6-1-u6-e2-mission-1",
    "6-1-u6-e2-mission-2", "6-1-u6-e2-mission-3", "6-1-u6-e2-mission-4", "6-1-u6-e2-mission-5", "6-1-u6-e2-mission-6"
  ]);
  const idSet = new Set(ids);
  const esc = value => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;");
  const num = value => Number(value).toLocaleString("ko-KR");
  const key = point => Array.isArray(point) ? point.join(",") : String(point);

  const pools = Object.freeze({
    exploration: Object.freeze([
      { width: 30, height: 24, cut: 6 },
      { width: 28, height: 20, cut: 4 },
      { width: 36, height: 26, cut: 5 }
    ]),
    "example-1": Object.freeze([{ cubes: 12 }, { cubes: 24 }, { cubes: 36 }]),
    "example-2": Object.freeze([
      { totalLength: 8, totalDepth: 3, totalHeight: 3, columnHeights: [3, 2, 1], depthRows: 4 },
      { totalLength: 9, totalDepth: 4, totalHeight: 6, columnHeights: [3, 2, 1], depthRows: 4 },
      { totalLength: 12, totalDepth: 6, totalHeight: 3, columnHeights: [3, 2, 1], depthRows: 4 }
    ]),
    "example-3": Object.freeze([
      // 원문(인쇄 56쪽 예제 2-3): 앞에서 본 단면의 밑변 36m, 높은 부분 높이 20m·윗변 16m, 낮은 부분 높이 8m·윗변 16m, 안쪽 길이 40m.
      { width: 36, depth: 40, highHeight: 20, highTop: 16, lowTop: 16, lowHeight: 8 },
      { width: 30, depth: 30, highHeight: 20, highTop: 10, lowTop: 16, lowHeight: 5 },
      { width: 40, depth: 50, highHeight: 20, highTop: 16, lowTop: 16, lowHeight: 6 }
    ]),
    "example-4": Object.freeze([
      { width: 3, depth: 10, height: 4 },
      { width: 5, depth: 9, height: 6 },
      { width: 7, depth: 11, height: 5 }
    ]),
    "mission-1": Object.freeze([{ cubes: 48 }, { cubes: 60 }, { cubes: 72 }]),
    "mission-2": Object.freeze([
      { rope: 110, cubeLeft: 22, cuboidLeft: 14 },
      { rope: 120, cubeLeft: 24, cuboidLeft: 12 },
      { rope: 96, cubeLeft: 16, cuboidLeft: 8 }
    ]),
    "mission-3": Object.freeze([{ unit: 10 }, { unit: 8 }, { unit: 12 }]),
    "mission-4": Object.freeze([
      { boardLength: 25, boardDepth: 11, flatHeight: 1, cuboidLength: 10, cuboidDepth: 6, rightGap: 7 },
      { boardLength: 32, boardDepth: 12, flatHeight: 1, cuboidLength: 8, cuboidDepth: 6, rightGap: 8 },
      { boardLength: 28, boardDepth: 10, flatHeight: 1, cuboidLength: 8, cuboidDepth: 6, rightGap: 6 }
    ]),
    "mission-5": Object.freeze([
      { width: 8, height: 6, depth: 12 },
      { width: 10, height: 7, depth: 9 },
      { width: 12, height: 8, depth: 10 }
    ]),
    "mission-6": Object.freeze([
      { unit: 5 },
      { unit: 4 },
      { unit: 6 }
    ])
  });

  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const factorTriples = cubes => {
    const result = [];
    for (let a = 1; a * a * a <= cubes; a += 1) {
      if (cubes % a) continue;
      for (let b = a; b * b <= cubes / a; b += 1) {
        if (cubes % (a * b)) continue;
        result.push([a, b, cubes / (a * b)]);
      }
    }
    return result;
  };
  const explorationFacts = data => {
    const baseWidth = data.width - 2 * data.cut;
    const baseHeight = data.height - 2 * data.cut;
    return {
      baseWidth,
      baseHeight,
      paperPerimeter: 2 * (data.width + data.height),
      sideDifference: data.width - data.height,
      blockCount: baseWidth * baseHeight * data.cut
    };
  };
  const factorFacts = data => {
    const triples = factorTriples(data.cubes);
    return {
      triples,
      shortestCandidates: [...new Set(triples.map(triple => triple[0]))],
      allDifferent: triples.filter(triple => triple[0] < triple[1] && triple[1] < triple[2])
    };
  };
  const ropeFacts = data => {
    const cubeUsed = data.rope - data.cubeLeft;
    const cuboidUsed = data.rope - data.cuboidLeft;
    const usedDifference = cuboidUsed - cubeUsed;
    const side = cubeUsed / 8;
    const height = (cuboidUsed - 6 * side) / 2;
    return { cubeUsed, cuboidUsed, usedDifference, side, height, volume: side * side * height };
  };
  // 원문(인쇄 57쪽 Mission 3): 바닥 50cm×50cm, 한 칸 10cm. 앞에서 뒤로 가며 칸의 높이 1·3·5·5·5칸,
  // 왼쪽에서 오른쪽으로 가며 높이 5·5·5·4·2칸인 두 방향 계단입니다. 각 칸의 높이는 두 값 중 작은 값입니다.
  const stairRows = Object.freeze([1, 3, 5, 5, 5]);
  const stairColumns = Object.freeze([5, 5, 5, 4, 2]);
  const stairFacts = data => {
    const u = data.unit;
    const heights = stairColumns.map(column => stairRows.map(row => Math.min(column, row)));
    const cellCount = heights.flat().reduce((sum, value) => sum + value, 0);
    // 층별로 보면 t층은 가로 columns≥t칸, 세로 rows≥t칸인 직사각형입니다.
    const layers = [1, 2, 3, 4, 5].map(layer => ({
      layer,
      across: stairColumns.filter(value => value >= layer).length,
      deep: stairRows.filter(value => value >= layer).length
    }));
    const layerVolumes = layers.map(item => item.across * u * item.deep * u * u);
    const occupied = new Set();
    heights.forEach((column, x) => column.forEach((height, y) => { for (let z = 0; z < height; z += 1) occupied.add(`${x},${y},${z}`); }));
    let exposedFaces = 0;
    occupied.forEach(cell => {
      const [x, y, z] = cell.split(",").map(Number);
      [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(([dx, dy, dz]) => { if (!occupied.has(`${x + dx},${y + dy},${z + dz}`)) exposedFaces += 1; });
    });
    const topBottomArea = 2 * 25 * u * u;
    const frontBackArea = 2 * stairColumns.reduce((sum, value) => sum + value, 0) * u * u;
    const sidesArea = 2 * stairRows.reduce((sum, value) => sum + value, 0) * u * u;
    return {
      side: 5 * u,
      heights,
      cellCount,
      layers,
      layerVolumes,
      volume: cellCount * u * u * u,
      surface: topBottomArea + frontBackArea + sidesArea,
      exposedSurface: exposedFaces * u * u,
      topBottomArea,
      frontBackArea,
      sidesArea
    };
  };
  const congruentStairFacts = data => {
    const columnCount = data.columnHeights.length;
    const maxLayers = Math.max(...data.columnHeights);
    const profileCells = data.columnHeights.reduce((sum, value) => sum + value, 0);
    const blockCount = profileCells * data.depthRows;
    const boundingCellCount = columnCount * data.depthRows * maxLayers;
    const blockLength = data.totalLength / columnCount;
    const blockDepth = data.totalDepth / data.depthRows;
    const blockHeight = data.totalHeight / maxLayers;
    const blockVolume = blockLength * blockDepth * blockHeight;
    const volume = blockCount * blockVolume;
    const profileArea = profileCells * blockLength * blockHeight;
    const frontBackArea = 2 * profileArea;
    const topBottomArea = 2 * data.totalLength * data.totalDepth;
    const stepEndArea = 2 * data.totalHeight * data.totalDepth;
    const surface = frontBackArea + topBottomArea + stepEndArea;
    const occupied = new Set();
    data.columnHeights.forEach((height, x) => {
      for (let y = 0; y < data.depthRows; y += 1) for (let z = 0; z < height; z += 1) occupied.add(`${x},${y},${z}`);
    });
    const faces = [
      [1, 0, 0, blockDepth * blockHeight], [-1, 0, 0, blockDepth * blockHeight],
      [0, 1, 0, blockLength * blockHeight], [0, -1, 0, blockLength * blockHeight],
      [0, 0, 1, blockLength * blockDepth], [0, 0, -1, blockLength * blockDepth]
    ];
    let exposedSurface = 0;
    occupied.forEach(cell => {
      const [x, y, z] = cell.split(",").map(Number);
      faces.forEach(([dx, dy, dz, area]) => { if (!occupied.has(`${x + dx},${y + dy},${z + dz}`)) exposedSurface += area; });
    });
    return {
      columnCount, maxLayers, profileCells, blockCount, boundingCellCount,
      blockLength, blockDepth, blockHeight, blockVolume, volume, profileArea,
      frontBackArea, topBottomArea, stepEndArea, surface, exposedSurface
    };
  };
  const earthworkFacts = data => {
    // 앞에서 본 단면: 높은 부분(윗변 highTop, 높이 highHeight) - 비스듬한 부분 - 낮은 부분(윗변 lowTop, 높이 lowHeight), 밑변 width.
    const slopeRun = data.width - data.highTop - data.lowTop;
    const highArea = data.highTop * data.highHeight;
    const slopeArea = slopeRun * (data.highHeight + data.lowHeight) / 2;
    const lowArea = data.lowTop * data.lowHeight;
    const crossSection = highArea + slopeArea + lowArea;
    const totalVolume = crossSection * data.depth;
    const baseArea = data.width * data.depth;
    const finalHeight = crossSection / data.width;
    const drop = data.highHeight - data.lowHeight;
    // 높이 h보다 위에 있는 흙(깎는 쪽)과 h보다 아래의 빈 곳(채우는 쪽)의 단면 넓이를 2×drop배 한 정수로 비교합니다.
    const cutTimes = h => 2 * drop * data.highTop * (data.highHeight - h) + slopeRun * (data.highHeight - h) * (data.highHeight - h);
    const fillTimes = h => 2 * drop * data.lowTop * (h - data.lowHeight) + slopeRun * (h - data.lowHeight) * (h - data.lowHeight);
    const heightCandidates = [];
    for (let candidate = data.lowHeight + 1; candidate < data.highHeight; candidate += 1) if (cutTimes(candidate) === fillTimes(candidate)) heightCandidates.push(candidate);
    const cutCrossSection = cutTimes(finalHeight) / (2 * drop);
    const fillCrossSection = fillTimes(finalHeight) / (2 * drop);
    return {
      slopeRun, highArea, slopeArea, lowArea, crossSection, totalVolume,
      baseArea, finalHeight, cutCrossSection, fillCrossSection, heightCandidates
    };
  };
  const soilSolidsFacts = data => {
    const cubeSide = data.boardDepth - data.cuboidDepth;
    const totalVolume = data.boardLength * data.boardDepth * data.flatHeight;
    const cubeVolume = cubeSide * cubeSide * cubeSide;
    const cuboidBaseArea = data.cuboidLength * data.cuboidDepth;
    const cuboidVolume = totalVolume - cubeVolume;
    // Work with doubled values so every verified half-centimeter height stays exact.
    const doubledHeight = 2 * cuboidVolume / cuboidBaseArea;
    const cubeX = 0;
    const cubeY = data.cuboidDepth;
    const cuboidX = data.boardLength - data.rightGap - data.cuboidLength;
    const cuboidY = 0;
    const fits = Number.isInteger(cubeSide) && cubeSide > 0
      && Number.isInteger(doubledHeight) && doubledHeight > 0
      && cubeX >= 0 && cubeY >= 0 && cubeX + cubeSide <= data.boardLength && cubeY + cubeSide <= data.boardDepth
      && cuboidX >= 0 && cuboidY >= 0 && cuboidX + data.cuboidLength + data.rightGap === data.boardLength
      && cuboidY + data.cuboidDepth <= data.boardDepth
      && (cubeX + cubeSide <= cuboidX || cuboidX + data.cuboidLength <= cubeX || cubeY + cubeSide <= cuboidY || cuboidY + data.cuboidDepth <= cubeY);
    if (!fits || cubeVolume >= totalVolume || cuboidVolume * 2 !== cuboidBaseArea * doubledHeight) throw new Error("흙 부피 보존 풀의 배치 또는 정확한 높이가 성립하지 않습니다.");
    return { cubeSide, totalVolume, cubeVolume, cuboidBaseArea, cuboidVolume, doubledHeight, heightWhole: Math.floor(doubledHeight / 2), cubeX, cubeY, cuboidX, cuboidY };
  };
  const wrappedTriangleFacts = data => {
    const width = 4 * data.unit;
    const depth = 3 * data.unit;
    const height = data.unit;
    const unfoldedHeight = depth + height;
    const paperArea = width * unfoldedHeight / 2;
    const candidates = [];
    for (let candidate = 1; candidate <= 100; candidate += 1) {
      if (4 * candidate * (candidate + 3 * candidate) / 2 === paperArea) candidates.push(candidate);
    }
    if (candidates.length !== 1 || candidates[0] !== data.unit) throw new Error("삼각형 종이의 넓이에서 가장 짧은 모서리가 하나로 정해지지 않습니다.");
    return { width, depth, height, unfoldedHeight, paperArea, squareArea: paperArea / 8, candidates, volume: width * depth * height };
  };
  const threeRopeFacts = data => {
    const ropeA = 2 * (data.depth + data.height);
    const ropeB = 2 * (data.width + data.height);
    const ropeC = 4 * (data.width + data.height + data.depth);
    const sideSum = ropeC / 4;
    const candidates = [];
    for (let width = 1; width < sideSum; width += 1) {
      for (let height = 1; height < sideSum - width; height += 1) {
        const depth = sideSum - width - height;
        if (2 * (depth + height) === ropeA && 2 * (width + height) === ropeB) candidates.push([width, height, depth]);
      }
    }
    return {
      ropeA,
      ropeB,
      ropeC,
      sideSum,
      hardDifference: ropeC - ropeA - ropeB,
      candidates,
      volume: data.width * data.height * data.depth
    };
  };
  const twoLoopRopeFacts = data => {
    const ropeA = 2 * (data.depth + data.height);
    const ropeB = 2 * (data.width + data.height);
    const horizontalRope = 2 * (data.width + data.depth);
    const ropeC = ropeB + horizontalRope;
    const depthHeight = ropeA / 2;
    const widthHeight = ropeB / 2;
    const widthDepth = horizontalRope / 2;
    const candidates = [];
    // Check the visible rope contract by enumerating positive-integer boxes separately.
    for (let width = 1; width < ropeC; width += 1) {
      for (let depth = 1; depth < ropeC; depth += 1) {
        for (let height = 1; height < ropeC; height += 1) {
          if (2 * (depth + height) === ropeA && 2 * (width + height) === ropeB && ropeB + 2 * (width + depth) === ropeC) candidates.push([width, depth, height]);
        }
      }
    }
    return { ropeA, ropeB, horizontalRope, ropeC, depthHeight, widthHeight, widthDepth, candidates, volume: data.width * data.depth * data.height };
  };
  const fractionMarkup = (numerator, denominator) => {
    const divisor = gcd(numerator, denominator);
    const n = numerator / divisor;
    const d = denominator / divisor;
    if (d === 1) return String(n);
    return `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  };
  const row = (label, value) => `<div class="source61-math-row"><span>${esc(label)}</span><b>${value}</b></div>`;
  const board = (title, rows) => `<div class="source61-math-board"><strong>${esc(title)}</strong>${rows.join("")}</div>`;
  const support = (level, message) => level === 0 ? `<p class="question-step" data-step-evidence="guided">먼저 ${message}</p>` : "";
  const challenge = (level, message) => level === 2 ? `<p class="question-step source61-challenge" data-step-evidence="independent-reasoning">${message}</p>` : "";

  const text = (x, y, value, className = "source61-volume-e2-label", anchor = "middle", role = "") => `<text class="${className}" x="${x}" y="${y}" text-anchor="${anchor}" style="text-anchor:${anchor}"${role ? ` data-visual-element="${role}"` : ""}>${esc(value)}</text>`;
  const line = (x1, y1, x2, y2, className = "source61-volume-e2-line", role = "") => `<line class="${className}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${role ? ` data-visual-element="${role}"` : ""}/>`;
  const rect = (x, y, width, height, className = "source61-volume-e2-face", role = "") => `<rect class="${className}" x="${x}" y="${y}" width="${width}" height="${height}"${role ? ` data-visual-element="${role}"` : ""}/>`;
  const circle = (cx, cy, radius, className, role = "") => `<circle class="${className}" cx="${cx}" cy="${cy}" r="${radius}"${role ? ` data-visual-element="${role}"` : ""}/>`;
  // 길이는 교재처럼 가는 점선 호로 나타낸다. sign=1이면 선분 진행 방향의 오른쪽(아래·오른쪽 위), -1이면 반대쪽으로 부푼다.
  const arcDim = (a, b, bulge, role = "", sign = 1) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
    const cx = (a[0] + b[0]) / 2 + (-dy / len) * bulge * 2 * sign, cy = (a[1] + b[1]) / 2 + (dx / len) * bulge * 2 * sign;
    return `<path class="source61-volume-e2-dimension" d="M${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke-dasharray="3 3"${role ? ` data-visual-element="${role}"` : ""}/>`;
  };
  const polygon = (points, className = "source61-volume-e2-face", role = "") => `<polygon class="${className}" points="${points.map(point => point.join(",")).join(" ")}"${role ? ` data-visual-element="${role}"` : ""}/>`;

  const svgStyle = `<style>.source61-volume-e2-diagram .source61-volume-e2-sheet{fill:#f8fbfd;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-face,.source61-volume-e2-diagram .source61-volume-e2-box{fill:#edf6fb;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-box-top{fill:#fff0bd;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-box-side{fill:#dceffd;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-fold{fill:none;stroke:#7891a5;stroke-width:1.5;stroke-dasharray:5 4}.source61-volume-e2-diagram .source61-volume-e2-grid{fill:none;stroke:#8ca7b8;stroke-width:.65}.source61-volume-e2-diagram .source61-volume-e2-unit-cube,.source61-volume-e2-diagram .source61-volume-e2-card{fill:#edf6fb;stroke:#294963;stroke-width:1.4}.source61-volume-e2-diagram .source61-volume-e2-card-solved{fill:#fff0bd;stroke:#b77909;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-rope{fill:none;stroke:#c47b18;stroke-width:4;stroke-linecap:round;stroke-linejoin:round}.source61-volume-e2-diagram .source61-volume-e2-rope.is-solved{stroke:#b33d35}.source61-volume-e2-diagram .source61-volume-e2-rope-hidden{fill:none;stroke:#c47b18;stroke-width:2.4;stroke-dasharray:5 4;stroke-linecap:round;opacity:.72}.source61-volume-e2-diagram .source61-volume-e2-rope-hidden.is-solved{stroke:#b33d35}.source61-volume-e2-diagram .source61-volume-e2-rope-knot{fill:#fff;stroke:#c47b18;stroke-width:3}.source61-volume-e2-diagram .source61-volume-e2-rope-knot.is-solved{stroke:#b33d35}.source61-volume-e2-diagram .source61-volume-e2-stair-cell{fill:#edf6fb;stroke:#294963;stroke-width:1.4}.source61-volume-e2-diagram .source61-volume-e2-stair-cell.is-solved{fill:#fff0bd}.source61-volume-e2-diagram .source61-volume-e2-soil-front{fill:#d9e7d0;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-soil-high{fill:#c9dfb8;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-soil-low{fill:#e3edd9;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-soil-cliff{fill:#b7ceb0;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-soil-cut{fill:#f5b7ae;fill-opacity:.82;stroke:#b33d35;stroke-width:1.5}.source61-volume-e2-diagram .source61-volume-e2-soil-fill{fill:#b7dcf0;fill-opacity:.9;stroke:#2175a6;stroke-width:1.5}.source61-volume-e2-diagram .source61-volume-e2-final-level{fill:none;stroke:#b33d35;stroke-width:3;stroke-dasharray:8 5}.source61-volume-e2-diagram .source61-volume-e2-line,.source61-volume-e2-diagram .source61-volume-e2-outline,.source61-volume-e2-diagram .source61-volume-e2-depth,.source61-volume-e2-diagram .source61-volume-e2-dimension,.source61-volume-e2-diagram .source61-volume-e2-extension{fill:none;stroke:#294963;stroke-width:2}.source61-volume-e2-diagram .source61-volume-e2-dimension{stroke:#6d8394;stroke-width:1.4}.source61-volume-e2-diagram .source61-volume-e2-extension{stroke:#9aacb9;stroke-width:1}.source61-volume-e2-diagram .source61-volume-e2-perimeter{fill:none;stroke:#c53b32;stroke-width:4.5;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 1px #fff)}.source61-volume-e2-diagram .source61-volume-e2-label,.source61-volume-e2-diagram .source61-volume-e2-measure,.source61-volume-e2-diagram .source61-volume-e2-note,.source61-volume-e2-diagram .source61-volume-e2-title,.source61-volume-e2-diagram .source61-volume-e2-answer-label{font-family:Pretendard,"Malgun Gothic",Arial,sans-serif;font-size:11px;font-weight:850;fill:#183b56!important;paint-order:stroke;stroke:#fff;stroke-width:2px;stroke-linejoin:round}.source61-volume-e2-diagram .source61-volume-e2-title{font-size:13px;font-weight:950}.source61-volume-e2-diagram .source61-volume-e2-note{font-size:10px;fill:#526b7d!important}.source61-volume-e2-diagram .source61-volume-e2-answer-label{font-size:11px;font-weight:950;fill:#9a6500!important}.source61-volume-e2-diagram[data-model-key="three-rope-box"] .source61-volume-e2-title{font-size:22px}.source61-volume-e2-diagram[data-model-key="three-rope-box"] .source61-volume-e2-note{font-size:20px}.source61-volume-e2-diagram[data-model-key="three-rope-box"] .source61-volume-e2-answer-label{font-size:20px}.source61-volume-e2-diagram[data-model-key="congruent-block-stair"] .source61-volume-e2-title{font-size:20px}.source61-volume-e2-diagram[data-model-key="congruent-block-stair"] .source61-volume-e2-note{font-size:17px}.source61-volume-e2-diagram[data-model-key="congruent-block-stair"] .source61-volume-e2-measure,.source61-volume-e2-diagram[data-model-key="congruent-block-stair"] .source61-volume-e2-answer-label{font-size:18px}.source61-volume-e2-diagram[data-model-key="earthwork-leveling"] .source61-volume-e2-title{font-size:18px}.source61-volume-e2-diagram[data-model-key="earthwork-leveling"] .source61-volume-e2-note{font-size:15px}.source61-volume-e2-diagram[data-model-key="earthwork-leveling"] .source61-volume-e2-measure,.source61-volume-e2-diagram[data-model-key="earthwork-leveling"] .source61-volume-e2-answer-label{font-size:16px}.source61-volume-e2-diagram[data-model-key="soil-solids-flattened-volume"] .source61-volume-e2-title{font-size:20px}.source61-volume-e2-diagram[data-model-key="soil-solids-flattened-volume"] .source61-volume-e2-measure{font-size:19px}.source61-volume-e2-diagram[data-model-key="soil-solids-flattened-volume"] .source61-volume-e2-answer-label{font-size:17px}</style>`;
  const svg = (kind, data, poolIndex, solved, content, required, width = 640, height = 360) => `<svg class="geometry-diagram source61-volume-e2-diagram" style="display:block;width:min(${Math.min(width, 640)}px,100%);height:auto;margin:12px auto;overflow:visible" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(`${kind} ${solved ? "정답 그림" : "문제 그림"}`)}" data-phase="${solved ? "answer" : "problem"}" data-model-key="${kind}" data-source61-volume-e2-values="${esc(data.values.join(","))}" data-difficulty-level="${data.level}" data-required-elements="${required.join(",")}" data-pool-index="${poolIndex}">${svgStyle}${content}</svg>`;

  const explorationSvg = (data, poolIndex, solved) => {
    const scale = Math.min(9.2, 300 / data.width, 190 / data.height);
    const sheetWidth = data.width * scale;
    const sheetHeight = data.height * scale;
    const left = 40;
    const top = 60;
    const cut = data.cut * scale;
    const right = left + sheetWidth;
    const bottom = top + sheetHeight;
    const outline = [[left + cut, top], [right - cut, top], [right - cut, top + cut], [right, top + cut], [right, bottom - cut], [right - cut, bottom - cut], [right - cut, bottom], [left + cut, bottom], [left + cut, bottom - cut], [left, bottom - cut], [left, top + cut], [left + cut, top + cut]];
    const baseLeft = left + cut;
    const baseTop = top + cut;
    const baseWidth = sheetWidth - 2 * cut;
    const baseHeight = sheetHeight - 2 * cut;
    const grid = [];
    if (solved) {
      const gridStep = Math.max(3, Math.min(baseWidth / (data.width - 2 * data.cut), baseHeight / (data.height - 2 * data.cut)));
      for (let x = 1; x < data.width - 2 * data.cut; x += 1) grid.push(line(baseLeft + x * gridStep, baseTop, baseLeft + x * gridStep, baseTop + baseHeight, "source61-volume-e2-grid", "base-grid"));
      for (let y = 1; y < data.height - 2 * data.cut; y += 1) grid.push(line(baseLeft, baseTop + y * gridStep, baseLeft + baseWidth, baseTop + y * gridStep, "source61-volume-e2-grid", "base-grid"));
    }
    const widthDimensionY = top - 24;
    const heightDimensionX = left - 26;
    const cutDimensionY = top + cut / 2;
    const cutDimensionX = left + cut / 2;
    const showPaperNumbers = solved || data.level !== 2;
    const problemSummary = data.level === 0
      ? `접은 뒤 밑면 ${data.baseWidth}cm × ${data.baseHeight}cm`
      : data.level === 2
        ? `종이 둘레 ${data.paperPerimeter}cm · 가로가 세로보다 ${data.sideDifference}cm 더 김`
        : "네 모서리에서 같은 정사각형을 자름";
    const dimensions = [
      line(left, widthDimensionY, right, widthDimensionY, "source61-volume-e2-dimension", "paper-width-dimension"),
      line(left, top, left, widthDimensionY, "source61-volume-e2-extension", "paper-width-start"),
      line(right, top, right, widthDimensionY, "source61-volume-e2-extension", "paper-width-end"),
      text(left + sheetWidth / 2, widthDimensionY - 6, showPaperNumbers ? (solved ? `전체 가로 ${data.width}cm` : `${data.width}cm`) : "전체 가로: 먼저 구하기", "source61-volume-e2-measure"),
      line(heightDimensionX, top, heightDimensionX, bottom, "source61-volume-e2-dimension", "paper-height-dimension"),
      line(heightDimensionX, top, left, top, "source61-volume-e2-extension", "paper-height-start"),
      line(heightDimensionX, bottom, left, bottom, "source61-volume-e2-extension", "paper-height-end"),
      text(18, top + sheetHeight / 2, showPaperNumbers ? (solved ? `전체 세로 ${data.height}cm` : `${data.height}cm`) : "전체 세로: 먼저 구하기", "source61-volume-e2-measure", "start"),
      line(left, cutDimensionY, left + cut, cutDimensionY, "source61-volume-e2-cut-dimension", "cut-width-dimension"),
      line(left, top, left, cutDimensionY, "source61-volume-e2-extension", "cut-width-start"),
      line(left + cut, top, left + cut, cutDimensionY, "source61-volume-e2-extension", "cut-width-end"),
      text(cutDimensionX, cutDimensionY - 5, `${data.cut}cm`, "source61-volume-e2-note"),
      line(cutDimensionX, top, cutDimensionX, top + cut, "source61-volume-e2-cut-dimension", "cut-height-dimension"),
      line(left, top, cutDimensionX, top, "source61-volume-e2-extension", "cut-height-start"),
      line(left, top + cut, cutDimensionX, top + cut, "source61-volume-e2-extension", "cut-height-end"),
      text(left + cut + 8, top + cut / 2 + 4, `${data.cut}cm`, "source61-volume-e2-note", "start"),
      text(left + sheetWidth / 2, bottom + 22, solved ? `밑면 ${data.baseWidth}cm × ${data.baseHeight}cm` : data.level === 1 ? "" : problemSummary, "source61-volume-e2-note")
    ];
    const solvedLabels = solved ? [
      text(430, 74, `높이 ${data.cut}cm`, "source61-volume-e2-answer-label", "start"),
      text(430, 105, `블록 수 = ${data.baseWidth} × ${data.baseHeight} × ${data.cut}`, "source61-volume-e2-answer-label", "start"),
      text(430, 135, `= ${data.blockCount}개`, "source61-volume-e2-answer-label", "start"),
      text(430, 176, `1cm³ 정육면체 ${data.blockCount}개`, "source61-volume-e2-answer-label", "start"),
      text(430, 220, "밑면 격자 = 1cm 간격", "source61-volume-e2-note", "start")
    ] : [];
    // 2026-11-30 원본 대조: 원본 개념탐구 2 그림은 자르기 전 도화지(회색 직사각형)에 접는 선을 점선으로 긋고 30cm·24cm·6cm만 적는다.
    const sheetOutline = solved ? outline : [[left, top], [right, top], [right, bottom], [left, bottom]];
    const content = `${solved ? polygon(sheetOutline, "source61-volume-e2-sheet is-solved", "paper-net") : `<polygon class="source61-volume-e2-sheet" points="${sheetOutline.map(point => point.join(",")).join(" ")}" style="fill:#cfcfcf;stroke:#222;stroke-width:1.4" data-visual-element="paper-net"/>`}${line(baseLeft, top, baseLeft, bottom, "source61-volume-e2-fold", "fold-line")}${line(right - cut, top, right - cut, bottom, "source61-volume-e2-fold", "fold-line")}${line(left, baseTop, right, baseTop, "source61-volume-e2-fold", "fold-line")}${line(left, bottom - cut, right, bottom - cut, "source61-volume-e2-fold", "fold-line")}${grid.join("")}${dimensions.join("")}${solvedLabels.join("")}`;
    return svg("cut-corners-box", { values: [data.width, data.height, data.cut, data.blockCount], level: data.level }, poolIndex, solved, content, ["paper-net", "fold-line", "paper-width-dimension", "paper-width-start", "paper-width-end", "paper-height-dimension", "paper-height-start", "paper-height-end", "cut-width-dimension", "cut-width-start", "cut-width-end", "cut-height-dimension", "cut-height-start", "cut-height-end", ...(solved ? ["base-grid"] : [])], solved ? 640 : 380, 320);
  };

  const factorSvg = (data, poolIndex, solved) => {
    const triples = data.triples;
    const cells = [];
    const columns = data.cubes <= 12 ? 6 : data.cubes <= 24 ? 8 : 9;
    const cell = data.cubes <= 12 ? 24 : 20;
    const startX = 38;
    const startY = 68;
    const rows = Math.ceil(data.cubes / columns);
    for (let index = 0; index < data.cubes; index += 1) {
      const x = startX + (index % columns) * (cell + 4);
      const y = startY + Math.floor(index / columns) * (cell + 4);
      cells.push(rect(x, y, cell, cell, "source61-volume-e2-unit-cube", "unit-cube"));
    }
    const factorRows = triples.map((triple, index) => {
      const column = index % 3;
      const rowIndex = Math.floor(index / 3);
      const x = 364 + column * 88;
      const y = 62 + rowIndex * 42;
      const fill = solved ? " source61-volume-e2-factor-card-solved is-solved" : "";
      return `<g class="source61-volume-e2-factor-card${fill}" data-visual-element="factor-triple">${rect(x, y, 78, 30, `source61-volume-e2-card${fill}`, "factor-card")}${text(x + 39, y + 16, `${triple[0]} × ${triple[1]} × ${triple[2]}`, "source61-volume-e2-factor-label")}</g>`;
    }).join("");
    const problemNote = data.level === 0
      ? `가장 짧은 변으로 가능한 길이: ${data.shortestCandidates.map(value => `${value}cm`).join(", ")}`
      : data.level === 2
        ? "전체 모양 수와 세 변의 길이가 모두 다른 모양 수"
        : "모양을 바꾸어 붙여 보세요";
    const resultLabels = data.level === 2
      ? `${text(190, 238, `전체 ${triples.length}가지`, "source61-volume-e2-answer-label")}${text(190, 260, `세 변의 길이가 모두 다른 경우 ${data.allDifferent.length}가지`, "source61-volume-e2-answer-label")}`
      : text(190, 252, `${triples.length}가지`, "source61-volume-e2-answer-label");
    const content = `${text(190, 28, solved ? `정육면체 ${data.cubes}개의 세 변 모든 경우 찾기` : `1cm³ 정육면체 ${data.cubes}개`, "source61-volume-e2-title")}${cells.join("")}${solved ? `${text(190, 48, `세 변의 길이를 작은 수부터 차례로 놓고 곱이 ${data.cubes}`, "source61-volume-e2-note")}${factorRows}${resultLabels}` : text(190, 252, problemNote, "source61-volume-e2-note")}`;
    return svg("distinct-cuboids", { values: [data.cubes, triples.length, data.allDifferent.length], level: data.level }, poolIndex, solved, content, solved ? ["unit-cube", "factor-triple", "factor-card"] : ["unit-cube"], 640, 280);
  };

  // 원본: 불투명한 상자(앞면 회색·오른쪽 면 진한 회색·윗면 흰색)에 굵은 검은 끈. 가려진 부분의 끈은 그리지 않는다.
  // band=true(예제 2-4): 앞·윗면은 흰색, 오른쪽 면은 연한 회색이고 끈은 가는 두 줄의 띠로 그린다.
  const opaqueFaces = (markup, band = false) => markup
    .replace(/<polygon class="source61-volume-e2-box-top"/g, '<polygon style="fill:#fff;stroke:#111;stroke-width:1.3" class="source61-volume-e2-box-top"')
    .replace(/<polygon class="source61-volume-e2-box-side"/g, `<polygon style="fill:${band ? "#c9c9c9" : "#8e8e8e"};stroke:#111;stroke-width:1.3" class="source61-volume-e2-box-side"`)
    .replace(/<polygon class="source61-volume-e2-box"/g, `<polygon style="fill:${band ? "#fff" : "#bdbdbd"};stroke:#111;stroke-width:1.3" class="source61-volume-e2-box"`);
  const opaqueRope = (markup, band = false) => markup
    .replace(/<path class="source61-volume-e2-rope-hidden/g, '<path style="fill:none;stroke:none" class="source61-volume-e2-rope-hidden')
    .replace(/<path class="source61-volume-e2-rope( is-solved)?"/g, '<path style="fill:none;stroke:#111;stroke-width:5;stroke-linecap:butt;stroke-linejoin:miter" class="source61-volume-e2-rope$1"')
    .replace(/(<path style="fill:none;stroke:#111;stroke-width:5;[^"]*" class="source61-volume-e2-rope[^"]*" d="([^"]*)"[^>]*\/>)/g, (all, whole, d) => band ? `${whole}<path d="${d}" style="fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:butt;stroke-linejoin:miter"/>` : whole);
  const cuboidBody = (x, y, width, height, depth, solved, role, dimensionText = "") => {
    const dx = depth;
    const dy = -depth * 0.58;
    const front = [[x, y], [x + width, y], [x + width, y + height], [x, y + height]];
    const top = [[x, y], [x + dx, y + dy], [x + width + dx, y + dy], [x + width, y]];
    const side = [[x + width, y], [x + width + dx, y + dy], [x + width + dx, y + height + dy], [x + width, y + height]];
    const joinX = x + width / 2;
    const joinY = y + height / 2;
    const topFront = [joinX, y];
    const topBack = [joinX + dx, y + dy];
    const bottomBack = [joinX + dx, y + height + dy];
    const bottomFront = [joinX, y + height];
    const rightFront = [x + width, joinY];
    const rightBack = [x + width + dx, joinY + dy];
    const leftBack = [x + dx, joinY + dy];
    const leftFront = [x, joinY];
    // 원본 Mission 2: 불투명한 상자(앞면 회색·오른쪽 면 진한 회색·윗면 흰색)에 굵은 검은 끈. 보이는 면에 놓인 끈만 그린다(윗면 앞뒤, 앞면 세로·가로, 오른쪽 면 가로).
    const visibleRope = [[topBack, topFront, bottomFront], [leftFront, rightFront, rightBack]];
    const ropePath = visibleRope.map(run => run.map((point, index) => `${index ? "L" : "M"}${point[0]} ${point[1]}`).join(" ")).join(" ");
    const continuousRope = `<path class="source61-volume-e2-rope${solved ? " is-solved" : ""}" d="${ropePath}" style="fill:none;stroke:#111;stroke-width:5;stroke-linejoin:miter;stroke-linecap:butt" data-visual-element="${role}-continuous-rope" data-rope-join="${joinX},${joinY}" data-rope-style="surface-cross" data-rope-loop-count="2"/>`;
    const knot = solved ? circle(joinX, joinY, 5, `source61-volume-e2-rope-knot is-solved`, `${role}-rope-knot`) : circle(joinX, joinY, 0.1, "source61-volume-e2-rope-knot", `${role}-rope-knot`).replace("<circle ", '<circle style="fill:none;stroke:none" ');
    // 원본 Mission 2 그림에는 "매듭" 글자가 없으므로 답 그림에만 적는다.
    const knotLabel = solved ? text(joinX + 9, joinY - 8, "매듭", "source61-volume-e2-note", "start") : "";
    const dimensions = solved && dimensionText ? text(x + width / 2, y + height + 25, dimensionText, "source61-volume-e2-answer-label") : "";
    const shade = (markup, fill) => markup.replace("<polygon ", `<polygon style="fill:${fill};stroke:#111;stroke-width:1.3" `);
    return `${shade(polygon(front, `source61-volume-e2-box${solved ? " is-solved" : ""}`, `${role}-front`), "#bdbdbd")}${shade(polygon(top, "source61-volume-e2-box-top", `${role}-top`), "#fff")}${shade(polygon(side, "source61-volume-e2-box-side", `${role}-side`), "#8e8e8e")}${continuousRope}${knot}${knotLabel}${dimensions}`;
  };

  const ropeSvg = (data, poolIndex, solved) => {
    // 2026-11-30 원본 대조: 원본 Mission 2의 두 상자는 단 너비의 절반 가까이 되게 크게 그려져 있어 비율을 유지한 채 키운다.
    const boxScale = 118 / Math.max(data.side, data.height);
    const cube = { side: data.side * boxScale, x: 80, y: 62 + (data.height - data.side) * boxScale };
    const cuboid = { s: data.side * boxScale, h: data.height * boxScale, x: 380, y: 62 };
    const cubeMeasure = solved ? `밑면 한 변 ${data.side}cm · 높이 ${data.side}cm` : "";
    const cuboidMeasure = solved ? `밑면 한 변 ${data.side}cm · 높이 ${data.height}cm` : "";
    const cubeBase = solved ? `가로 둘레 4×${data.side}cm=${4 * data.side}cm` : "";
    const cubeVertical = solved ? `위아래 둘레 2×${data.side}cm+2×${data.side}cm=${4 * data.side}cm` : "";
    const cuboidBase = solved ? `가로 둘레 4×${data.side}cm=${4 * data.side}cm` : "";
    const cuboidVertical = solved ? `위아래 둘레 2×${data.side}cm+2×${data.height}cm=${2 * data.side + 2 * data.height}cm` : "";
    const problemLengths = data.level === 0
      ? `${text(170, 226, `가에서 사용한 끈 ${data.cubeUsed}cm`, "source61-volume-e2-note")}${text(470, 226, `나에서 사용한 끈 ${data.cuboidUsed}cm`, "source61-volume-e2-note")}`
      : data.level === 2
        ? `${text(170, 226, `전체 끈 ${data.rope}cm · 가에서 남은 끈 ${data.cubeLeft}cm`, "source61-volume-e2-note")}${text(470, 226, `나는 가보다 사용한 끈이 ${data.usedDifference}cm 더 김`, "source61-volume-e2-note")}`
        : "";
    const answerDetails = `${text(170, 226, cubeMeasure, "source61-volume-e2-answer-label")}${text(170, 248, cubeBase, "source61-volume-e2-answer-label")}${text(170, 270, cubeVertical, "source61-volume-e2-answer-label")}${text(470, 226, cuboidMeasure, "source61-volume-e2-answer-label")}${text(470, 248, cuboidBase, "source61-volume-e2-answer-label")}${text(470, 270, cuboidVertical, "source61-volume-e2-answer-label")}${text(170, 304, `가 전체 끈 길이 8×${data.side}cm=${8 * data.side}cm`, "source61-volume-e2-answer-label")}${text(470, 304, `나 전체 끈 길이 6×${data.side}cm+2×${data.height}cm=${6 * data.side + 2 * data.height}cm`, "source61-volume-e2-answer-label")}`;
    const content = `${text(170, 24, solved ? "가: 정육면체 상자" : "가", "source61-volume-e2-title")}${text(470, 24, solved ? "나: 밑면이 정사각형인 직육면체" : "나", "source61-volume-e2-title")}${cuboidBody(cube.x, cube.y, cube.side, cube.side, 34, solved, "cube", cubeMeasure)}${cuboidBody(cuboid.x, cuboid.y, cuboid.s, cuboid.h, 34, solved, "cuboid", cuboidMeasure)}${solved ? answerDetails : problemLengths}`;
    return svg("rope-wrapped-box", { values: [data.rope, data.cubeLeft, data.cuboidLeft, data.side, data.height, data.volume], level: data.level }, poolIndex, solved, content, ["cube-continuous-rope", "cuboid-continuous-rope", "cube-rope-knot", "cuboid-rope-knot", "cube-front", "cuboid-front"], 640, solved || data.level ? 345 : 225);
  };

  const twoLoopRopeSvg = (data, poolIndex, solved) => {
    const path = (segments, className, role, loop) => `<path class="${className}${solved ? " is-solved" : ""}" d="${segments.map(segment => segment.map((point, index) => `${index ? "L" : "M"}${point[0]} ${point[1]}`).join(" ")).join(" ")}" data-visual-element="${role}" data-rope-loop="${loop}"/>`;
    const midpoint = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const box = (x, y, role, loops) => {
      const width = 92;
      const height = 68;
      const dx = 32;
      const dy = -20;
      const frontTopLeft = [x, y];
      const frontTopRight = [x + width, y];
      const frontBottomRight = [x + width, y + height];
      const frontBottomLeft = [x, y + height];
      const backTopLeft = [x + dx, y + dy];
      const backTopRight = [x + width + dx, y + dy];
      const backBottomRight = [x + width + dx, y + height + dy];
      const backBottomLeft = [x + dx, y + height + dy];
      const faces = `${polygon([frontTopLeft, frontTopRight, frontBottomRight, frontBottomLeft], "source61-volume-e2-box", `${role}-front`)}${polygon([frontTopLeft, backTopLeft, backTopRight, frontTopRight], "source61-volume-e2-box-top", `${role}-top`)}${polygon([frontTopRight, backTopRight, backBottomRight, frontBottomRight], "source61-volume-e2-box-side", `${role}-side`)}`;
      const depthHeight = () => {
        const frontTop = midpoint(frontTopLeft, frontTopRight);
        const backTop = midpoint(backTopLeft, backTopRight);
        const backBottom = midpoint(backBottomLeft, backBottomRight);
        const frontBottom = midpoint(frontBottomLeft, frontBottomRight);
        return `${path([[frontTop, backTop], [frontTop, frontBottom]], "source61-volume-e2-rope", `${role}-depth-height-visible`, "depth-height")}${path([[backTop, backBottom], [backBottom, frontBottom]], "source61-volume-e2-rope-hidden", `${role}-depth-height-hidden`, "depth-height")}`;
      };
      const widthHeight = () => {
        const topLeft = midpoint(frontTopLeft, backTopLeft);
        const topRight = midpoint(frontTopRight, backTopRight);
        const bottomRight = midpoint(frontBottomRight, backBottomRight);
        const bottomLeft = midpoint(frontBottomLeft, backBottomLeft);
        return `${path([[topLeft, topRight], [topRight, bottomRight]], "source61-volume-e2-rope", `${role}-width-height-visible`, "width-height")}${path([[bottomRight, bottomLeft], [bottomLeft, topLeft]], "source61-volume-e2-rope-hidden", `${role}-width-height-hidden`, "width-height")}`;
      };
      const widthDepth = () => {
        const frontLeft = midpoint(frontTopLeft, frontBottomLeft);
        const frontRight = midpoint(frontTopRight, frontBottomRight);
        const backRight = midpoint(backTopRight, backBottomRight);
        const backLeft = midpoint(backTopLeft, backBottomLeft);
        return `${path([[frontLeft, frontRight], [frontRight, backRight]], "source61-volume-e2-rope", `${role}-width-depth-visible`, "width-depth")}${path([[backRight, backLeft], [backLeft, frontLeft]], "source61-volume-e2-rope-hidden", `${role}-width-depth-hidden`, "width-depth")}`;
      };
      const ropeMarkup = `${loops.includes("depth-height") ? depthHeight() : ""}${loops.includes("width-height") ? widthHeight() : ""}${loops.includes("width-depth") ? widthDepth() : ""}`;
      const dimensions = solved && role === "box-c" ? `${line(frontBottomLeft[0], frontBottomLeft[1] + 13, frontBottomRight[0], frontBottomRight[1] + 13, "source61-volume-e2-dimension", "two-loop-width-dimension")}${text(x + width / 2, y + height + 30, `가로 ${data.width}cm`, "source61-volume-e2-answer-label")}${line(x - 13, y, x - 13, y + height, "source61-volume-e2-dimension", "two-loop-height-dimension")}${text(x - 18, y + height / 2 + 4, `높이 ${data.height}cm`, "source61-volume-e2-answer-label", "end")}${path([[frontTopRight, backTopRight]], "source61-volume-e2-dimension", "two-loop-depth-dimension", "dimension")}${text(x + width + dx / 2, y + dy - 8, `깊이 ${data.depth}cm`, "source61-volume-e2-answer-label")}` : "";
      return `${opaqueFaces(faces, true)}${opaqueRope(ropeMarkup, true)}${dimensions}`;
    };
    // 원본 예제 2-4는 세 상자 아래에 끈 길이(28cm 등)만 적고 가·나·다 이름이 없다.
    const caption = (x, title, first = "", second = "") => `${solved ? text(x, 26, title, "source61-volume-e2-title") : ""}${first ? text(x, 202, first, solved ? "source61-volume-e2-answer-label" : "source61-volume-e2-note") : ""}${second ? text(x, 232, second, solved ? "source61-volume-e2-answer-label" : "source61-volume-e2-note") : ""}`;
    const aCaption = solved ? [`깊이+높이 = ${data.depthHeight}cm`, `2배 = ${data.ropeA}cm`] : [`${data.ropeA}cm`];
    const bCaption = solved ? [`가로+높이 = ${data.widthHeight}cm`, `2배 = ${data.ropeB}cm`] : [`${data.ropeB}cm`];
    const cCaption = solved ? [] : [`${data.ropeC}cm`];
    const answerSummary = solved ? `${rect(56, 252, 528, 96, "source61-volume-e2-card-solved", "two-loop-answer-card")}${text(320, 278, `나의 고리 ${data.ropeB}cm + 수평 고리 ${data.horizontalRope}cm = 다의 끈 ${data.ropeC}cm`, "source61-volume-e2-answer-label")}${text(320, 308, `가로 ${data.width}cm · 깊이 ${data.depth}cm · 높이 ${data.height}cm`, "source61-volume-e2-answer-label")}${text(320, 338, `부피 ${data.width}×${data.depth}×${data.height}=${num(data.volume)}cm³`, "source61-volume-e2-answer-label")}` : "";
    const twoLoopType = `<style>.source61-volume-e2-diagram[data-model-key="two-loop-rope-box"] .source61-volume-e2-title{font-size:24px}.source61-volume-e2-diagram[data-model-key="two-loop-rope-box"] .source61-volume-e2-note{font-size:22px}.source61-volume-e2-diagram[data-model-key="two-loop-rope-box"] .source61-volume-e2-answer-label{font-size:22px}</style>`;
    const content = `${twoLoopType}${box(20, 90, "box-a", ["depth-height"])}${box(240, 90, "box-b", ["width-height"])}${box(460, 90, "box-c", ["width-height", "width-depth"])}${caption(100, "가", ...aCaption)}${caption(305, "나", ...bCaption)}${caption(525, "다", ...cCaption)}${answerSummary}`;
    const required = [
      "box-a-front", "box-a-top", "box-a-side", "box-a-depth-height-visible", "box-a-depth-height-hidden",
      "box-b-front", "box-b-top", "box-b-side", "box-b-width-height-visible", "box-b-width-height-hidden",
      "box-c-front", "box-c-top", "box-c-side", "box-c-width-height-visible", "box-c-width-height-hidden", "box-c-width-depth-visible", "box-c-width-depth-hidden"
    ];
    if (solved) required.push("two-loop-width-dimension", "two-loop-height-dimension", "two-loop-depth-dimension", "two-loop-answer-card");
    return svg("two-loop-rope-box", { values: [data.width, data.depth, data.height, data.ropeA, data.ropeB, data.ropeC], level: data.level }, poolIndex, solved, content, required, 640, 352);
  };

  const threeRopeSvg = (data, poolIndex, solved) => {
    const path = (points, className, role) => `<path class="${className}${solved ? " is-solved" : ""}" d="${points.map((point, index) => `${index ? "L" : "M"}${point[0]} ${point[1]}`).join(" ")}" data-visual-element="${role}"/>`;
    const segmentedPath = (segments, className, role) => `<path class="${className}${solved ? " is-solved" : ""}" d="${segments.map(segment => segment.map((point, index) => `${index ? "L" : "M"}${point[0]} ${point[1]}`).join(" ")).join(" ")}" data-visual-element="${role}"/>`;
    const midpoint = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const box = (x, y, role, loops) => {
      const width = 96;
      const height = 72;
      const dx = 34;
      const dy = -22;
      const frontTopLeft = [x, y];
      const frontTopRight = [x + width, y];
      const frontBottomRight = [x + width, y + height];
      const frontBottomLeft = [x, y + height];
      const backTopLeft = [x + dx, y + dy];
      const backTopRight = [x + width + dx, y + dy];
      const backBottomRight = [x + width + dx, y + height + dy];
      const backBottomLeft = [x + dx, y + height + dy];
      const faces = `${polygon([frontTopLeft, frontTopRight, frontBottomRight, frontBottomLeft], "source61-volume-e2-box", `${role}-front`)}${polygon([frontTopLeft, backTopLeft, backTopRight, frontTopRight], "source61-volume-e2-box-top", `${role}-top`)}${polygon([frontTopRight, backTopRight, backBottomRight, frontBottomRight], "source61-volume-e2-box-side", `${role}-side`)}`;
      const depthHeight = () => {
        const frontTop = midpoint(frontTopLeft, frontTopRight);
        const backTop = midpoint(backTopLeft, backTopRight);
        const backBottom = midpoint(backBottomLeft, backBottomRight);
        const frontBottom = midpoint(frontBottomLeft, frontBottomRight);
        return `${segmentedPath([[frontTop, backTop], [frontTop, frontBottom]], "source61-volume-e2-rope", `${role}-depth-height-visible`)}${segmentedPath([[backTop, backBottom], [backBottom, frontBottom]], "source61-volume-e2-rope-hidden", `${role}-depth-height-hidden`)}`;
      };
      const widthHeight = () => {
        const topLeft = midpoint(frontTopLeft, backTopLeft);
        const topRight = midpoint(frontTopRight, backTopRight);
        const bottomRight = midpoint(frontBottomRight, backBottomRight);
        const bottomLeft = midpoint(frontBottomLeft, backBottomLeft);
        return `${segmentedPath([[topLeft, topRight], [topRight, bottomRight]], "source61-volume-e2-rope", `${role}-width-height-visible`)}${segmentedPath([[bottomRight, bottomLeft], [bottomLeft, topLeft]], "source61-volume-e2-rope-hidden", `${role}-width-height-hidden`)}`;
      };
      const widthDepth = () => {
        const frontLeft = midpoint(frontTopLeft, frontBottomLeft);
        const frontRight = midpoint(frontTopRight, frontBottomRight);
        const backRight = midpoint(backTopRight, backBottomRight);
        const backLeft = midpoint(backTopLeft, backBottomLeft);
        return `${segmentedPath([[frontLeft, frontRight], [frontRight, backRight]], "source61-volume-e2-rope", `${role}-width-depth-visible`)}${segmentedPath([[backRight, backLeft], [backLeft, frontLeft]], "source61-volume-e2-rope-hidden", `${role}-width-depth-hidden`)}`;
      };
      const ropeMarkup = `${loops.includes("depth-height") ? depthHeight() : ""}${loops.includes("width-height") ? widthHeight() : ""}${loops.includes("width-depth") ? widthDepth() : ""}`;
      const dimensions = solved && role === "box-c" ? `${line(frontBottomLeft[0], frontBottomLeft[1] + 12, frontBottomRight[0], frontBottomRight[1] + 12, "source61-volume-e2-dimension", "box-width-dimension")}${text(x + width / 2, y + height + 28, `${data.width}cm`, "source61-volume-e2-answer-label")}${line(x - 12, y, x - 12, y + height, "source61-volume-e2-dimension", "box-height-dimension")}${text(x - 18, y + height / 2 + 4, `${data.height}cm`, "source61-volume-e2-answer-label", "end")}${path([frontTopRight, backTopRight], "source61-volume-e2-dimension", "box-depth-dimension")}${text(x + width + dx / 2, y + dy - 8, `${data.depth}cm`, "source61-volume-e2-answer-label")}` : "";
      return `${opaqueFaces(faces)}${opaqueRope(ropeMarkup)}${dimensions}`;
    };
    const easy = data.level === 0;
    const hard = data.level === 2;
    const caption = (x, title, first, second = "") => `${text(x, 30, title, "source61-volume-e2-title")}${text(x, 214, first, solved ? "source61-volume-e2-answer-label" : "source61-volume-e2-note")}${second ? text(x, 244, second, solved ? "source61-volume-e2-answer-label" : "source61-volume-e2-note") : ""}`;
    const aCaption = solved ? [`세로+높이=${data.ropeA / 2}cm`, `2배=${data.ropeA}cm`] : easy ? [`끈 ${data.ropeA}cm`, "세로+높이의 2배"] : [`${data.ropeA}cm`, ""];
    const bCaption = solved ? [`가로+높이=${data.ropeB / 2}cm`, `2배=${data.ropeB}cm`] : easy ? [`끈 ${data.ropeB}cm`, "가로+높이의 2배"] : [`${data.ropeB}cm`, ""];
    const cCaption = solved ? [`세 변의 합=${data.sideSum}cm`, `4배=${data.ropeC}cm`] : hard ? ["가·나의 합보다", `${data.hardDifference}cm 더 김`] : easy ? [`끈 ${data.ropeC}cm`, "세 변의 합의 4배"] : [`${data.ropeC}cm`, ""];
    const answerSummary = solved ? `${text(320, 284, `가로 ${data.width}cm · 세로 ${data.depth}cm · 높이 ${data.height}cm`, "source61-volume-e2-answer-label")}${text(320, 314, `부피 ${data.width}×${data.depth}×${data.height}=${num(data.volume)}cm³`, "source61-volume-e2-answer-label")}` : "";
    const content = `${box(35, 88, "box-a", ["depth-height"])}${box(250, 88, "box-b", ["width-height"])}${box(465, 88, "box-c", ["depth-height", "width-height", "width-depth"])}${caption(100, "가", ...aCaption)}${caption(315, "나", ...bCaption)}${caption(530, "다", ...cCaption)}${answerSummary}`;
    const required = [
      "box-a-front", "box-a-top", "box-a-side", "box-a-depth-height-visible", "box-a-depth-height-hidden",
      "box-b-front", "box-b-top", "box-b-side", "box-b-width-height-visible", "box-b-width-height-hidden",
      "box-c-front", "box-c-top", "box-c-side", "box-c-depth-height-visible", "box-c-depth-height-hidden",
      "box-c-width-height-visible", "box-c-width-height-hidden", "box-c-width-depth-visible", "box-c-width-depth-hidden"
    ];
    if (solved) required.push("box-width-dimension", "box-height-dimension", "box-depth-dimension");
    return svg("three-rope-box", { values: [data.width, data.height, data.depth, data.ropeA, data.ropeB, data.ropeC, data.volume], level: data.level }, poolIndex, solved, content, required, 640, 338);
  };

  const congruentStairSvg = (data, poolIndex, solved) => {
    const heights = data.columnHeights;
    const columns = heights.length;
    const maxLayers = Math.max(...heights);
    const cellWidth = 54;
    const cellHeight = 44;
    const depthX = 96;
    const depthY = -58;
    const canvasWidth = solved ? 420 : 460;
    const canvasHeight = solved ? 610 : 350;
    const baseX = solved ? 82 : 92;
    const baseY = solved ? 250 : 230;
    const solvedClass = solved ? " is-solved" : "";
    const profile = [[baseX, baseY], [baseX + columns * cellWidth, baseY], [baseX + columns * cellWidth, baseY - heights[columns - 1] * cellHeight]];
    for (let column = columns - 1; column >= 0; column -= 1) {
      const x = baseX + column * cellWidth;
      profile.push([x, baseY - heights[column] * cellHeight]);
      if (column > 0 && heights[column - 1] !== heights[column]) profile.push([x, baseY - heights[column - 1] * cellHeight]);
    }
    const backProfile = profile.map(([x, y]) => [x + depthX, y + depthY]);
    const backFace = polygon(backProfile, `source61-volume-e2-box-side${solvedClass}`, "congruent-stair-back-profile");
    const topFaces = heights.map((height, column) => {
      const x1 = baseX + column * cellWidth;
      const x2 = x1 + cellWidth;
      const y = baseY - height * cellHeight;
      return polygon([[x1, y], [x1 + depthX, y + depthY], [x2 + depthX, y + depthY], [x2, y]], `source61-volume-e2-box-top${solvedClass}`, "congruent-stair-top-face");
    }).join("");
    const riserFaces = heights.map((height, column) => {
      const nextHeight = column === columns - 1 ? 0 : heights[column + 1];
      if (height === nextHeight) return "";
      const x = baseX + (column + 1) * cellWidth;
      const top = baseY - height * cellHeight;
      const bottom = baseY - nextHeight * cellHeight;
      return polygon([[x, top], [x + depthX, top + depthY], [x + depthX, bottom + depthY], [x, bottom]], `source61-volume-e2-face${solvedClass}`, "congruent-stair-riser-face");
    }).join("");
    const depthGrid = heights.map((height, column) => {
      const x1 = baseX + column * cellWidth;
      const x2 = x1 + cellWidth;
      const y = baseY - height * cellHeight;
      return Array.from({ length: data.depthRows - 1 }, (_, index) => {
        const ratio = (index + 1) / data.depthRows;
        return line(x1 + depthX * ratio, y + depthY * ratio, x2 + depthX * ratio, y + depthY * ratio, "source61-volume-e2-grid", "congruent-stair-depth-grid");
      }).join("");
    }).join("");
    const riserGrid = heights.map((height, column) => {
      const nextHeight = column === columns - 1 ? 0 : heights[column + 1];
      if (height === nextHeight) return "";
      const x = baseX + (column + 1) * cellWidth;
      const top = baseY - height * cellHeight;
      const bottom = baseY - nextHeight * cellHeight;
      return Array.from({ length: data.depthRows - 1 }, (_, index) => {
        const ratio = (index + 1) / data.depthRows;
        return line(x + depthX * ratio, top + depthY * ratio, x + depthX * ratio, bottom + depthY * ratio, "source61-volume-e2-grid", "congruent-stair-riser-grid");
      }).join("");
    }).join("");
    const frontCells = heights.map((height, column) => Array.from({ length: height }, (_, layer) => rect(
      baseX + column * cellWidth,
      baseY - (layer + 1) * cellHeight,
      cellWidth,
      cellHeight,
      `source61-volume-e2-stair-cell${solvedClass}`,
      "congruent-stair-front-cell"
    )).join("")).join("");
    const profileOutline = `<path class="source61-volume-e2-${solved ? "perimeter is-solved" : "outline"}" d="${profile.map(([x, y], index) => `${index ? "L" : "M"}${x} ${y}`).join(" ")} Z" data-visual-element="congruent-stair-profile-outline" data-cell-count="${data.profileCells}"/>`;
    const lengthDimension = `${line(baseX, baseY + 16, baseX + columns * cellWidth, baseY + 16, "source61-volume-e2-dimension", "congruent-stair-length-dimension")}${line(baseX, baseY, baseX, baseY + 16, "source61-volume-e2-extension", "congruent-stair-length-start")}${line(baseX + columns * cellWidth, baseY, baseX + columns * cellWidth, baseY + 16, "source61-volume-e2-extension", "congruent-stair-length-end")}${text(baseX + columns * cellWidth / 2, baseY + 40, `${data.totalLength}cm`, "source61-volume-e2-measure")}`;
    const heightDimension = `${line(baseX - 18, baseY, baseX - 18, baseY - maxLayers * cellHeight, "source61-volume-e2-dimension", "congruent-stair-height-dimension")}${line(baseX - 18, baseY, baseX, baseY, "source61-volume-e2-extension", "congruent-stair-height-start")}${line(baseX - 18, baseY - maxLayers * cellHeight, baseX, baseY - maxLayers * cellHeight, "source61-volume-e2-extension", "congruent-stair-height-end")}${text(baseX - 8, baseY - maxLayers * cellHeight / 2 + 5, `${data.totalHeight}cm`, "source61-volume-e2-measure", "end")}`;
    const depthDimension = `${line(baseX, baseY - maxLayers * cellHeight, baseX + depthX, baseY - maxLayers * cellHeight + depthY, "source61-volume-e2-dimension", "congruent-stair-depth-dimension")}${text(baseX + depthX / 2, baseY - maxLayers * cellHeight + depthY / 2 - 10, `${data.totalDepth}cm`, "source61-volume-e2-measure")}`;
    const levelLabels = solved ? heights.map((height, column) => text(baseX + (column + 0.5) * cellWidth, baseY - height * cellHeight - 12, `${height}층`, "source61-volume-e2-answer-label")).join("") : "";
    const answerCard = solved ? `${rect(20, 320, 380, 270, "source61-volume-e2-card-solved", "congruent-stair-answer-card")}${text(40, 350, "그림의 칸과 실제 길이로 확인", "source61-volume-e2-title", "start")}${text(40, 380, `앞면 ${heights.join("+")}=${data.profileCells}칸`, "source61-volume-e2-answer-label", "start")}${text(40, 406, `깊이 ${data.depthRows}줄 → 조각 ${data.blockCount}개`, "source61-volume-e2-answer-label", "start")}${text(40, 432, `가득 채우면 ${data.columnCount}×${data.depthRows}×${data.maxLayers}=${data.boundingCellCount}칸`, "source61-volume-e2-note", "start")}${text(40, 458, `한 조각 부피 ${num(data.totalLength * data.totalDepth * data.totalHeight)}÷${data.boundingCellCount}=${num(data.blockVolume)}cm³`, "source61-volume-e2-note", "start")}${text(40, 484, `부피 ${data.blockCount}×${num(data.blockVolume)}=${num(data.volume)}cm³`, "source61-volume-e2-answer-label", "start")}${line(38, 502, 382, 502, "source61-volume-e2-fold", "congruent-stair-answer-rule")}${text(40, 528, `앞·뒤 ${num(data.frontBackArea)}cm² · 위·아래 ${num(data.topBottomArea)}cm²`, "source61-volume-e2-note", "start")}${text(40, 554, `양 끝과 계단 면 ${num(data.stepEndArea)}cm²`, "source61-volume-e2-note", "start")}${text(40, 580, `겉넓이 ${num(data.surface)}cm²`, "source61-volume-e2-answer-label", "start")}` : "";
    const guide = !solved && data.level === 0 ? text(canvasWidth / 2, 324, `앞면 ${heights.join("+")}칸 · 깊이 ${data.depthRows}줄`, "source61-volume-e2-note") : "";
    const content = `${solved ? text(canvasWidth / 2, 24, "같은 직육면체로 쌓은 계단", "source61-volume-e2-title") : ""}${backFace}${topFaces}${riserFaces}${depthGrid}${riserGrid}${frontCells}${profileOutline}${lengthDimension}${heightDimension}${depthDimension}${levelLabels}${answerCard}${guide}`;
    const required = [
      "congruent-stair-back-profile", "congruent-stair-top-face", "congruent-stair-riser-face",
      "congruent-stair-depth-grid", "congruent-stair-riser-grid", "congruent-stair-front-cell",
      "congruent-stair-profile-outline", "congruent-stair-length-dimension", "congruent-stair-height-dimension",
      "congruent-stair-depth-dimension"
    ];
    if (solved) required.push("congruent-stair-answer-card", "congruent-stair-answer-rule");
    return svg("congruent-block-stair", { values: [data.totalLength, data.totalDepth, data.totalHeight, data.depthRows, ...heights, data.blockCount, data.volume, data.surface], level: data.level }, poolIndex, solved, content, required, canvasWidth, canvasHeight);
  };

  const earthworkSvg = (data, poolIndex, solved) => {
    // 원문 그림처럼 앞에서 본 단면(밑변·높이·윗변)을 앞에 두고 안쪽 길이는 왼쪽 위로 그린 입체입니다.
    const facts = earthworkFacts(data);
    const k = Math.min(330 / data.width, 180 / data.highHeight);
    const originX = 232;
    const originY = 300;
    const back = [-128, -100];
    const P = (x, y, z) => [Math.round((originX + x * k + z * back[0]) * 10) / 10, Math.round((originY - y * k + z * back[1]) * 10) / 10];
    const W = data.width, H = data.highHeight, L = data.lowHeight;
    const slopeTopX = data.highTop;
    const slopeBottomX = W - data.lowTop;
    const profile = [[0, 0], [W, 0], [W, L], [slopeBottomX, L], [slopeTopX, H], [0, H]];
    const solvedClass = solved ? " is-solved" : "";
    const faces = [
      polygon([P(slopeBottomX, L, 0), P(W, L, 0), P(W, L, 1), P(slopeBottomX, L, 1)], `source61-volume-e2-soil-low${solvedClass}`, "earthwork-low-top"),
      polygon([P(slopeTopX, H, 0), P(slopeBottomX, L, 0), P(slopeBottomX, L, 1), P(slopeTopX, H, 1)], `source61-volume-e2-soil-cliff${solvedClass}`, "earthwork-slope-face"),
      polygon([P(0, H, 0), P(slopeTopX, H, 0), P(slopeTopX, H, 1), P(0, H, 1)], `source61-volume-e2-soil-high${solvedClass}`, "earthwork-high-top"),
      polygon([P(0, 0, 0), P(0, H, 0), P(0, H, 1), P(0, 0, 1)], `source61-volume-e2-soil-low${solvedClass}`, "earthwork-side-face"),
      polygon(profile.map(([x, y]) => P(x, y, 0)), `source61-volume-e2-soil-front${solvedClass}`, "earthwork-front-profile")
    ].join("");
    const dimension = (from, to, role) => line(from[0], from[1], to[0], to[1], "source61-volume-e2-dimension", role);
    const offset = ([x, y], dx, dy) => [x + dx, y + dy];
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const backLeftBottom = P(0, 0, 1), backLeftTop = P(0, H, 1);
    const heightFrom = offset(backLeftBottom, -18, 0), heightTo = offset(backLeftTop, -18, 0);
    const depthFrom = offset(P(0, 0, 0), -14, 12), depthTo = offset(backLeftBottom, -14, 12);
    const widthFrom = offset(P(0, 0, 0), 0, 22), widthTo = offset(P(W, 0, 0), 0, 22);
    const lowHeightFrom = offset(P(W, 0, 0), 18, 0), lowHeightTo = offset(P(W, L, 0), 18, 0);
    const lowTopFrom = offset(P(slopeBottomX, L, 0), 0, -16), lowTopTo = offset(P(W, L, 0), 0, -16);
    const highTopFrom = offset(P(0, H, 0), 0, 18), highTopTo = offset(P(slopeTopX, H, 0), 0, 18);
    const dimensions = [
      dimension(heightFrom, heightTo, "earthwork-high-height-dimension"),
      text(heightFrom[0] - 8, mid(heightFrom, heightTo)[1] + 5, `${H}m`, "source61-volume-e2-measure", "end"),
      dimension(depthFrom, depthTo, "earthwork-depth-dimension"),
      text(mid(depthFrom, depthTo)[0] - 12, mid(depthFrom, depthTo)[1] + 14, `${data.depth}m`, "source61-volume-e2-measure", "end"),
      dimension(highTopFrom, highTopTo, "earthwork-high-top-dimension"),
      text(mid(highTopFrom, highTopTo)[0], highTopFrom[1] + 18, `${data.highTop}m`, "source61-volume-e2-measure"),
      dimension(lowTopFrom, lowTopTo, "earthwork-low-top-dimension"),
      !solved && data.level === 2 ? "" : text(mid(lowTopFrom, lowTopTo)[0], lowTopFrom[1] - 7, `${data.lowTop}m`, "source61-volume-e2-measure"),
      dimension(lowHeightFrom, lowHeightTo, "earthwork-low-height-dimension"),
      text(lowHeightFrom[0] + 8, mid(lowHeightFrom, lowHeightTo)[1] + 5, `${L}m`, "source61-volume-e2-measure", "start"),
      dimension(widthFrom, widthTo, "earthwork-width-dimension"),
      text(mid(widthFrom, widthTo)[0], widthFrom[1] + 18, `${W}m`, "source61-volume-e2-measure")
    ].join("");
    const highTopCenter = mid(P(0, H, 0), P(slopeTopX, H, 1));
    const lowTopCenter = mid(P(slopeBottomX, L, 0), P(W, L, 1));
    const regionLabels = `${text(highTopCenter[0], highTopCenter[1] + 6, "가", "source61-volume-e2-title")}${text(lowTopCenter[0], lowTopCenter[1] + 6, "나", "source61-volume-e2-title")}`;
    const finalH = facts.finalHeight;
    const slopeX = h => slopeTopX + (slopeBottomX - slopeTopX) * (H - h) / (H - L);
    const solvedOverlay = solved ? `${polygon([P(0, H, 0), P(slopeTopX, H, 0), P(slopeX(finalH), finalH, 0), P(0, finalH, 0)], "source61-volume-e2-soil-cut is-solved", "earthwork-cut-area")}${polygon([P(slopeX(finalH), finalH, 0), P(W, finalH, 0), P(W, L, 0), P(slopeBottomX, L, 0)], "source61-volume-e2-soil-fill is-solved", "earthwork-fill-area")}${line(...P(0, finalH, 0), ...P(W, finalH, 0), "source61-volume-e2-final-level is-solved", "earthwork-final-level")}${text(P(W, finalH, 0)[0] + 30, P(W, finalH, 0)[1] + 5, `${finalH}m`, "source61-volume-e2-answer-label", "start")}` : "";
    const answerCard = solved ? `${rect(38, 374, 564, 204, "source61-volume-e2-card-solved", "earthwork-answer-card")}${text(58, 404, "앞에서 본 단면으로 흙의 양 확인", "source61-volume-e2-title", "start")}${text(58, 438, `비스듬한 부분의 가로: ${W}-${data.highTop}-${data.lowTop}=${facts.slopeRun}m`, "source61-volume-e2-answer-label", "start")}${text(58, 470, `단면: ${data.highTop}×${H}+(${H}+${L})×${facts.slopeRun}÷2+${data.lowTop}×${L}=${num(facts.crossSection)}m²`, "source61-volume-e2-answer-label", "start")}${text(58, 502, `흙의 부피: ${num(facts.crossSection)}×${data.depth}=${num(facts.totalVolume)}m³`, "source61-volume-e2-answer-label", "start")}${text(58, 534, `나중 높이: ${num(facts.totalVolume)}÷(${W}×${data.depth})=${finalH}m`, "source61-volume-e2-answer-label", "start")}${text(58, 562, `깎은 단면 = 채운 단면 = ${num(facts.cutCrossSection)}m²`, "source61-volume-e2-note", "start")}` : "";
    const content = `${faces}${solvedOverlay}${dimensions}${regionLabels}${answerCard}`;
    const required = [
      "earthwork-front-profile", "earthwork-high-top", "earthwork-slope-face", "earthwork-low-top", "earthwork-side-face",
      "earthwork-high-height-dimension", "earthwork-depth-dimension", "earthwork-high-top-dimension",
      "earthwork-low-top-dimension", "earthwork-low-height-dimension", "earthwork-width-dimension"
    ];
    if (solved) required.push("earthwork-cut-area", "earthwork-fill-area", "earthwork-final-level", "earthwork-answer-card");
    return svg("earthwork-leveling", { values: [W, data.depth, H, data.highTop, data.lowTop, L, finalH], level: data.level }, poolIndex, solved, content, required, 640, solved ? 600 : 360);
  };

  const soilSolidsSvg = (data, poolIndex, solved) => {
    const facts = soilSolidsFacts(data);
    const board = (originX, originY, scale, heightScale, flat) => {
      const point = (x, y, z = 0) => [originX + x * scale + y * scale * 0.42, originY - y * scale * 0.42 - z * heightScale];
      const plan = [point(0, 0), point(data.boardLength, 0), point(data.boardLength, data.boardDepth), point(0, data.boardDepth)];
      const solid = (x, y, width, depth, height, role, label) => {
        const front = [point(x, y), point(x + width, y), point(x + width, y, height), point(x, y, height)];
        const side = [point(x + width, y), point(x + width, y + depth), point(x + width, y + depth, height), point(x + width, y, height)];
        const top = [point(x, y, height), point(x + width, y, height), point(x + width, y + depth, height), point(x, y + depth, height)];
        const hidden = `${line(...point(x, y + depth), ...point(x + width, y + depth), "source61-volume-e2-fold", `${role}-hidden-base`)}${line(...point(x, y + depth), ...point(x, y + depth, height), "source61-volume-e2-fold", `${role}-hidden-edge`)}`;
        return `${hidden}${polygon(front, `source61-volume-e2-soil-front${solved ? " is-solved" : ""}`, `${role}-front-face`)}${polygon(side, `source61-volume-e2-soil-cliff${solved ? " is-solved" : ""}`, `${role}-side-face`)}${polygon(top, `source61-volume-e2-soil-high${solved ? " is-solved" : ""}`, `${role}-top-face`)}${text((top[0][0] + top[2][0]) / 2, (top[0][1] + top[2][1]) / 2 + 4, label, solved ? "source61-volume-e2-answer-label" : "source61-volume-e2-title")}`;
      };
      const boardFace = `${polygon(plan, "source61-volume-e2-sheet", flat ? "flattened-board-plan" : "initial-board-plan")}${line(...plan[0], ...plan[1], "source61-volume-e2-outline", flat ? "flattened-board-front" : "initial-board-front")}${line(...plan[2], ...plan[3], "source61-volume-e2-fold", flat ? "flattened-board-hidden" : "initial-board-hidden")}`;
      return { point, boardFace, solid };
    };
    const initialOriginX = 30;
    const initialScale = Math.min(8, 275 / (data.boardLength + data.boardDepth * 0.42));
    const flatOriginX = 350;
    const flatScale = Math.min(6.4, 240 / (data.boardLength + data.boardDepth * 0.42));
    const initial = board(initialOriginX, 272, initialScale, 10, false);
    const flat = board(flatOriginX, 244, flatScale, 11, true);
    const cube = initial.solid(facts.cubeX, facts.cubeY, facts.cubeSide, facts.cubeSide, facts.cubeSide, "soil-cube", "가");
    const cuboid = initial.solid(facts.cuboidX, facts.cuboidY, data.cuboidLength, data.cuboidDepth, facts.doubledHeight / 2, "soil-cuboid", "나");
    const flatSolid = flat.solid(0, 0, data.boardLength, data.boardDepth, data.flatHeight, "flattened-soil", solved ? "고르게 편 흙" : "");
    const initialLengthY = 306;
    const initialDepthStart = initial.point(data.boardLength, 0);
    const initialDepthEnd = initial.point(data.boardLength, data.boardDepth);
    const cuboidStart = initial.point(facts.cuboidX, 0);
    const cuboidEnd = initial.point(facts.cuboidX + data.cuboidLength, 0);
    const cuboidDepthEnd = initial.point(facts.cuboidX, data.cuboidDepth);
    const gapEnd = initial.point(data.boardLength, 0);
    const flatLengthY = 262;
    const flatDepthStart = flat.point(data.boardLength, 0);
    const flatDepthEnd = flat.point(data.boardLength, data.boardDepth);
    const dimensions = [
      arcDim([initial.point(0, 0)[0], initial.point(0, 0)[1] + 20], [initial.point(data.boardLength, 0)[0], initial.point(data.boardLength, 0)[1] + 20], 14, "initial-board-length-dimension"),
      text(initialOriginX + data.boardLength * initialScale / 2, initialLengthY + 22, `${data.boardLength}cm`, "source61-volume-e2-measure", "middle", "initial-board-length-label"),
      arcDim(initialDepthStart, initialDepthEnd, 7, "initial-board-depth-dimension"),
      text(initialDepthEnd[0] + 12, initialDepthEnd[1] - 12, `${data.boardDepth}cm`, "source61-volume-e2-measure", "start", "initial-board-depth-label"),
      arcDim(cuboidStart, cuboidEnd, 8, "cuboid-length-dimension"),
      text((cuboidStart[0] + cuboidEnd[0]) / 2, cuboidStart[1] + 22, `${data.cuboidLength}cm`, "source61-volume-e2-measure", "middle", "cuboid-length-label"),
      arcDim(cuboidStart, cuboidDepthEnd, 6, "cuboid-depth-dimension", -1),
      text((cuboidStart[0] + cuboidDepthEnd[0]) / 2 - 8, (cuboidStart[1] + cuboidDepthEnd[1]) / 2 - 12, `${data.cuboidDepth}cm`, "source61-volume-e2-measure", "end", "cuboid-depth-label"),
      arcDim(cuboidEnd, gapEnd, 6, "right-gap-dimension"),
      text((cuboidEnd[0] + gapEnd[0]) / 2, cuboidEnd[1] - 12, `${data.rightGap}cm`, "source61-volume-e2-measure", "middle", "right-gap-label"),
      arcDim([flat.point(0, 0)[0], flat.point(0, 0)[1] + 14], [flat.point(data.boardLength, 0)[0], flat.point(data.boardLength, 0)[1] + 14], 12, "flattened-length-dimension"),
      text(flatOriginX + data.boardLength * flatScale / 2, flatLengthY + 22, `${data.boardLength}cm`, "source61-volume-e2-measure", "middle", "flattened-length-label"),
      arcDim(flatDepthStart, flatDepthEnd, 7, "flattened-depth-dimension"),
      text(Math.min(flatDepthEnd[0] + 12, 590), flatDepthEnd[1] - 10, `${data.boardDepth}cm`, "source61-volume-e2-measure", "start", "flattened-depth-label"),
      arcDim(flat.point(data.boardLength, 0), flat.point(data.boardLength, 0, data.flatHeight), 5, "flattened-height-dimension"),
      text(flat.point(data.boardLength, 0, data.flatHeight)[0] + 14, flat.point(data.boardLength, 0, data.flatHeight)[1] + 12, `${data.flatHeight}cm`, "source61-volume-e2-measure", "start", "flattened-height-label")
    ].join("");
    const mixedFraction = solved ? `<g data-visual-element="cuboid-height-mixed-fraction" class="is-solved"><text class="source61-volume-e2-answer-label" x="500" y="474" text-anchor="middle" data-visual-element="cuboid-height-whole">${facts.heightWhole}</text><text class="source61-volume-e2-answer-label" x="528" y="455" text-anchor="middle" data-visual-element="cuboid-height-numerator">1</text><line class="source61-volume-e2-line is-solved" x1="518" y1="465" x2="538" y2="465" data-visual-element="cuboid-height-fraction-bar"/><text class="source61-volume-e2-answer-label" x="528" y="487" text-anchor="middle" data-visual-element="cuboid-height-denominator">2</text><text class="source61-volume-e2-answer-label" x="560" y="474" text-anchor="start" data-visual-element="cuboid-height-unit">cm</text></g>` : "";
    const answerCard = solved ? `${rect(26, 350, 588, 150, "source61-volume-e2-card-solved", "soil-volume-answer-card")}${text(48, 377, "흙의 양은 그대로", "source61-volume-e2-title", "start")}${text(48, 404, `전체 흙 ${data.boardLength}×${data.boardDepth}×${data.flatHeight}=${facts.totalVolume}cm³`, "source61-volume-e2-answer-label", "start", "soil-total-volume-calc")}${text(48, 431, `가의 한 변 ${data.boardDepth}-${data.cuboidDepth}=${facts.cubeSide}cm`, "source61-volume-e2-answer-label", "start", "soil-cube-side-calc")}${text(48, 458, `가의 부피 ${facts.cubeSide}×${facts.cubeSide}×${facts.cubeSide}=${facts.cubeVolume}cm³`, "source61-volume-e2-answer-label", "start", "soil-cube-volume-calc")}${text(322, 404, `나의 밑면 ${data.cuboidLength}×${data.cuboidDepth}=${facts.cuboidBaseArea}cm²`, "source61-volume-e2-answer-label", "start", "soil-cuboid-base-area-calc")}${text(322, 431, `나의 부피 ${facts.totalVolume}-${facts.cubeVolume}=${facts.cuboidVolume}cm³`, "source61-volume-e2-answer-label", "start", "soil-cuboid-volume-calc")}${text(322, 474, `나의 높이 ${facts.cuboidVolume}÷${facts.cuboidBaseArea}=`, "source61-volume-e2-answer-label", "start", "soil-cuboid-height-calc")}${mixedFraction}` : "";
    // 원본 Mission 4는 두 그림 아래에 [그림1]·[그림2]만 적는다(제목 글귀 없음).
    const content = `${solved ? `${text(170, 25, "처음 쌓은 흙", "source61-volume-e2-title")}${text(490, 25, "모두 고르게 편 흙", "source61-volume-e2-title")}` : `${text(170, 384, "[그림 1]", "source61-volume-e2-title")}${text(490, 384, "[그림 2]", "source61-volume-e2-title")}`}${initial.boardFace}${cube}${cuboid}${flat.boardFace}${flatSolid}${dimensions}${answerCard}`;
    const required = [
      "initial-board-plan", "initial-board-front", "initial-board-hidden", "soil-cube-front-face", "soil-cube-side-face", "soil-cube-top-face", "soil-cube-hidden-base", "soil-cube-hidden-edge",
      "soil-cuboid-front-face", "soil-cuboid-side-face", "soil-cuboid-top-face", "soil-cuboid-hidden-base", "soil-cuboid-hidden-edge", "initial-board-length-dimension", "initial-board-depth-dimension", "cuboid-length-dimension", "cuboid-depth-dimension", "right-gap-dimension",
      "initial-board-length-label", "initial-board-depth-label", "cuboid-length-label", "cuboid-depth-label", "right-gap-label",
      "flattened-board-plan", "flattened-board-front", "flattened-board-hidden", "flattened-soil-front-face", "flattened-soil-side-face", "flattened-soil-top-face", "flattened-height-dimension", "flattened-length-dimension", "flattened-depth-dimension", "flattened-length-label", "flattened-depth-label", "flattened-height-label"
    ];
    if (solved) required.push("soil-volume-answer-card", "soil-total-volume-calc", "soil-cube-side-calc", "soil-cube-volume-calc", "soil-cuboid-base-area-calc", "soil-cuboid-volume-calc", "soil-cuboid-height-calc", "cuboid-height-mixed-fraction", "cuboid-height-whole", "cuboid-height-numerator", "cuboid-height-fraction-bar", "cuboid-height-denominator", "cuboid-height-unit");
    return svg("soil-solids-flattened-volume", { values: [data.boardLength, data.boardDepth, data.flatHeight, data.cuboidLength, data.cuboidDepth, data.rightGap, facts.cubeSide, facts.doubledHeight], level: data.level }, poolIndex, solved, content, required, 640, solved ? 520 : 395);
  };

  const wrappedTriangleSvg = (data, poolIndex, solved) => {
    const facts = wrappedTriangleFacts(data);
    const frontTopLeft = [118, 132];
    const frontTopRight = [398, 132];
    const frontBottomLeft = [118, 222];
    const frontBottomRight = [398, 222];
    const projection = [88, -66];
    const backTopLeft = [frontTopLeft[0] + projection[0], frontTopLeft[1] + projection[1]];
    const backTopRight = [frontTopRight[0] + projection[0], frontTopRight[1] + projection[1]];
    const backBottomRight = [frontBottomRight[0] + projection[0], frontBottomRight[1] + projection[1]];
    const backBottomLeft = [frontBottomLeft[0] + projection[0], frontBottomLeft[1] + projection[1]];
    const apexShare = 0.5;
    const apex = [backTopLeft[0] + (backTopRight[0] - backTopLeft[0]) * apexShare, backTopLeft[1]];
    // The intersections come from unfolding the top face beside the front face.
    const leftFoldShare = apexShare * facts.height / facts.unfoldedHeight;
    const rightFoldShare = 1 - (1 - apexShare) * facts.height / facts.unfoldedHeight;
    const foldLeft = [frontTopLeft[0] + (frontTopRight[0] - frontTopLeft[0]) * leftFoldShare, frontTopLeft[1]];
    const foldRight = [frontTopLeft[0] + (frontTopRight[0] - frontTopLeft[0]) * rightFoldShare, frontTopLeft[1]];
    const localStyle = `<style>.source61-volume-e2-diagram .wrapped-paper-front{fill:#91d5ea;fill-opacity:.78;stroke:#136d8a;stroke-width:2.4}.source61-volume-e2-diagram .wrapped-paper-top{fill:#b9e9f5;fill-opacity:.86;stroke:#136d8a;stroke-width:2.4}.source61-volume-e2-diagram .wrapped-paper-outline{fill:none;stroke:#136d8a;stroke-width:3;stroke-linejoin:round}.source61-volume-e2-diagram[data-model-key="cuboid-wrapped-triangle-paper-volume"] .source61-volume-e2-label,.source61-volume-e2-diagram[data-model-key="cuboid-wrapped-triangle-paper-volume"] .source61-volume-e2-measure{font-size:17px}.source61-volume-e2-diagram[data-model-key="cuboid-wrapped-triangle-paper-volume"] .source61-volume-e2-title{font-size:20px}.source61-volume-e2-diagram[data-model-key="cuboid-wrapped-triangle-paper-volume"] .source61-volume-e2-note{font-size:15px}.source61-volume-e2-diagram[data-model-key="cuboid-wrapped-triangle-paper-volume"] .source61-volume-e2-answer-label{font-size:17px}</style>`;
    const faces = `${polygon([frontTopLeft, frontTopRight, frontBottomRight, frontBottomLeft], "source61-volume-e2-box", "wrapped-box-front-face")}${polygon([frontTopLeft, backTopLeft, backTopRight, frontTopRight], "source61-volume-e2-box-top", "wrapped-box-top-face")}${polygon([frontTopRight, backTopRight, backBottomRight, frontBottomRight], "source61-volume-e2-box-side", "wrapped-box-right-face")}${line(...backTopLeft, ...backBottomLeft, "source61-volume-e2-fold", "wrapped-box-hidden-left")}${line(...backBottomLeft, ...backBottomRight, "source61-volume-e2-fold", "wrapped-box-hidden-bottom")}`;
    const paper = `${polygon([frontBottomLeft, frontBottomRight, foldRight, foldLeft], "wrapped-paper-front", "wrapped-paper-front-part")}${polygon([foldLeft, foldRight, apex], "wrapped-paper-top", "wrapped-paper-top-part")}${line(...frontBottomLeft, ...foldLeft, "wrapped-paper-outline", "wrapped-paper-left-edge")}${line(...foldLeft, ...apex, "wrapped-paper-outline", "wrapped-paper-left-top-edge")}${line(...apex, ...foldRight, "wrapped-paper-outline", "wrapped-paper-right-top-edge")}${line(...foldRight, ...frontBottomRight, "wrapped-paper-outline", "wrapped-paper-right-edge")}${line(...frontBottomLeft, ...frontBottomRight, "wrapped-paper-outline", "wrapped-paper-base-edge")}`;
    const vertexLabels = [
      [frontTopLeft, "ㄴ", -16, 4, "vertex-n"], [frontTopRight, "ㄷ", 12, -8, "vertex-d"], [frontBottomLeft, "ㅂ", -17, 6, "vertex-b"],
      [frontBottomRight, "ㅅ", 10, 19, "vertex-s"], [backTopLeft, "ㄱ", -15, -5, "vertex-g"], [backTopRight, "ㄹ", 10, -7, "vertex-r"],
      [backBottomRight, "ㅇ", 13, 8, "vertex-o"], [apex, "ㅈ", 0, -12, "vertex-j"]
    ].map(([point, label, dx, dy, role]) => text(point[0] + dx, point[1] + dy, label, "source61-volume-e2-label", "middle", role)).join("");
    // 원본 Mission 6 그림은 꼭짓점 이름(ㄱ~ㅈ, 종이가 모서리 ㄴㄷ과 만나는 점 ㅁ)만 적는다. 길이 관계·종이 넓이는 문제 글에 있으므로 답 그림에만 둔다.
    const pointM = solved ? "" : text(foldLeft[0] + 4, foldLeft[1] + 18, "ㅁ", "source61-volume-e2-label", "middle", "vertex-m");
    const relationLabels = !solved ? "" : `${text(258, 250, "ㄴㄷ = ㄷㅅ의 4배", "source61-volume-e2-measure", "middle", "width-ratio-label")}${text(622, 124, "ㄷㄹ = ㄷㅅ의 3배", "source61-volume-e2-measure", "end", "depth-ratio-label")}${text(258, 184, `종이 넓이 ${facts.paperArea}cm²`, "source61-volume-e2-title", "middle", "paper-area-label")}`;
    let answerPanel = "";
    if (solved) {
      const netBaseLeft = [78, 424];
      const netBaseRight = [326, 424];
      const netApex = [202, 286];
      const foot = [202, 424];
      answerPanel = `${rect(24, 268, 592, 258, "source61-volume-e2-card-solved", "wrapped-answer-card")}${text(44, 298, "종이를 한 평면에 펼쳐 보기", "source61-volume-e2-title", "start")}${polygon([netBaseLeft, netBaseRight, netApex], "wrapped-paper-top is-solved", "unfolded-paper-triangle")}${line(...netApex, ...foot, "source61-volume-e2-fold is-solved", "unfolded-paper-height")}${line(foot[0], foot[1], foot[0] + 15, foot[1], "source61-volume-e2-line is-solved", "unfolded-right-angle-horizontal")}${line(foot[0] + 15, foot[1], foot[0] + 15, foot[1] - 15, "source61-volume-e2-line is-solved", "unfolded-right-angle-vertical")}${text(202, 450, `밑변 ${facts.width}cm`, "source61-volume-e2-answer-label", "middle", "unfolded-base-label")}${text(218, 352, `높이 ${facts.height}+${facts.depth}=${facts.unfoldedHeight}cm`, "source61-volume-e2-answer-label", "start", "unfolded-height-label")}${text(356, 326, `${facts.paperArea}÷8=${facts.squareArea}`, "source61-volume-e2-answer-label", "start", "unit-square-area-calc")}${text(356, 358, `${data.unit}×${data.unit}=${facts.squareArea}`, "source61-volume-e2-answer-label", "start", "unit-length-calc")}${text(356, 398, `가로 ${facts.width}cm · 세로 ${facts.depth}cm`, "source61-volume-e2-answer-label", "start", "box-width-depth-calc")}${text(356, 430, `높이 ${facts.height}cm`, "source61-volume-e2-answer-label", "start", "box-height-calc")}${text(356, 474, `부피 ${facts.width}×${facts.depth}×${facts.height}`, "source61-volume-e2-answer-label", "start", "box-volume-expression")}${text(356, 504, `= ${num(facts.volume)}cm³`, "source61-volume-e2-answer-label", "start", "box-volume-answer")}`;
    }
    const content = `${localStyle}${solved ? text(320, 28, "직육면체와 펼친 종이로 답 확인", "source61-volume-e2-title") : ""}${faces}${paper}${vertexLabels}${pointM}${relationLabels}${answerPanel}`;
    const required = ["wrapped-box-front-face", "wrapped-box-top-face", "wrapped-box-right-face", "wrapped-paper-front-part", "wrapped-paper-top-part", "wrapped-paper-left-edge", "wrapped-paper-left-top-edge", "wrapped-paper-right-top-edge", "wrapped-paper-right-edge", "wrapped-paper-base-edge", "vertex-n", "vertex-d", "vertex-b", "vertex-s", "vertex-g", "vertex-r", "vertex-o", "vertex-j", ...(solved ? ["width-ratio-label", "depth-ratio-label", "paper-area-label"] : [])];
    if (solved) required.push("wrapped-answer-card", "unfolded-paper-triangle", "unfolded-paper-height", "unfolded-right-angle-horizontal", "unfolded-right-angle-vertical", "unfolded-base-label", "unfolded-height-label", "unit-square-area-calc", "unit-length-calc", "box-width-depth-calc", "box-height-calc", "box-volume-expression", "box-volume-answer");
    return svg("cuboid-wrapped-triangle-paper-volume", { values: [data.unit, facts.paperArea, facts.width, facts.depth, facts.height, facts.volume], level: data.level }, poolIndex, solved, content, required, 640, solved ? 548 : 282);
  };

  const stairSvg = (data, poolIndex, solved) => {
    // 원문 그림처럼 앞쪽과 오른쪽으로 10cm씩 내려가는 입체를 층별 직사각형으로 쌓아 그립니다.
    const c = 44;
    const originX = 150;
    const originY = 330;
    const P = (x, y, z) => [Math.round((originX + x * c + y * c * .55) * 10) / 10, Math.round((originY - z * c - y * c * .42) * 10) / 10];
    const layers = data.layers.map(item => ({ t: item.layer, X: item.across, Y: 5 - item.deep }));
    const solvedClass = solved ? " is-solved" : "";
    const groups = key => layers.reduce((list, item) => {
      const last = list[list.length - 1];
      if (last && last[0][key] === item[key]) last.push(item); else list.push([item]);
      return list;
    }, []);
    const fronts = groups("Y").map(group => {
      const Y = group[0].Y;
      const points = [[0, group[0].t - 1]];
      group.forEach(item => { points.push([item.X, item.t - 1], [item.X, item.t]); });
      points.push([0, group[group.length - 1].t]);
      return polygon(points.map(([x, z]) => P(x, Y, z)), `source61-volume-e2-face${solvedClass}`, "stair-front-face");
    }).join("");
    const rights = groups("X").map(group => {
      const X = group[0].X;
      const points = [[group[0].Y, group[0].t - 1], [5, group[0].t - 1], [5, group[group.length - 1].t]];
      [...group].reverse().forEach(item => { points.push([item.Y, item.t], [item.Y, item.t - 1]); });
      return polygon(points.map(([y, z]) => P(X, y, z)), `source61-volume-e2-box-side${solvedClass}`, "stair-right-face");
    }).join("");
    const tops = layers.map((item, index) => {
      const next = layers[index + 1];
      const points = next
        ? [[0, item.Y], [item.X, item.Y], [item.X, 5], [next.X, 5], [next.X, next.Y], [0, next.Y]]
        : [[0, item.Y], [item.X, item.Y], [item.X, 5], [0, 5]];
      return polygon(points.map(([x, y]) => P(x, y, item.t)), `source61-volume-e2-box-top${solvedClass}`, "stair-top-face");
    }).join("");
    const unitText = `${data.unit}cm`;
    const sideText = `${5 * data.unit}cm`;
    const dim = (from, to, label, dx, dy, anchor = "middle", role = "stair-unit-dimension") => {
      const a = P(...from), b = P(...to);
      return `${line(a[0], a[1], b[0], b[1], "source61-volume-e2-dimension", role)}${text((a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2 + dy, label, "source61-volume-e2-measure", anchor)}`;
    };
    const hideUnits = !solved && data.level === 2;
    const dimensions = (hideUnits ? [] : [
      dim([0, 0, 1], [0, 1, 1], unitText, -10, 2, "end"),
      dim([0, 1, 3], [0, 2, 3], unitText, -10, 2, "end"),
      dim([5, 0, 0], [5, 0, 1], unitText, -6, 5, "end"),
      dim([5, 1, 1], [5, 1, 2], unitText, -6, 5, "end"),
      dim([4, 1, 2], [4, 1, 3], unitText, -6, 5, "end"),
      dim([4, 2, 3], [4, 2, 4], unitText, -6, 5, "end"),
      dim([3, 2, 4], [3, 2, 5], unitText, -6, 5, "end"),
      dim([3, 5, 4], [4, 5, 4], unitText, 6, -8, "start"),
      dim([4, 5, 2], [5, 5, 2], unitText, 6, -8, "start")
    ]).concat([
      dim([0, 0, 0], [5, 0, 0], sideText, 0, 22, "middle", "stair-side-dimension"),
      dim([5, 0, 0], [5, 5, 0], sideText, 22, 16, "start", "stair-side-dimension")
    ]).join("");
    const u = data.unit;
    const table = solved ? `${rect(30, 372, 580, 214, `source61-volume-e2-card${solvedClass}`, "answer-table")}${text(48, 396, "층별 부피와 겉넓이 근거", "source61-volume-e2-title", "start")}${data.layers.map((item, index) => text(48, 420 + index * 22, `${item.layer}층: ${item.across * u}×${item.deep * u}×${u}=${num(data.layerVolumes[index])}cm³`, "source61-volume-e2-answer-label", "start")).join("")}${line(44, 528, 596, 528, "source61-volume-e2-fold", "answer-table-rule")}${text(48, 548, `부피 ${num(data.volume)}cm³`, "source61-volume-e2-answer-label", "start")}${text(48, 572, `겉넓이 ${num(data.topBottomArea)}+${num(data.frontBackArea)}+${num(data.sidesArea)}=${num(data.surface)}cm²`, "source61-volume-e2-answer-label", "start")}` : "";
    const content = `${tops}${fronts}${rights}${dimensions}${table}`;
    const required = ["stair-front-face", "stair-right-face", "stair-top-face", ...(hideUnits ? [] : ["stair-unit-dimension"]), "stair-side-dimension"];
    if (solved) required.push("answer-table", "answer-table-rule");
    return svg("two-way-stair-solid", { values: [data.unit, 5 * data.unit, data.volume, data.surface], level: data.level }, poolIndex, solved, content, required, 640, solved ? 600 : 360);
  };

  const build = (kind, data, poolIndex, solved, level) => {
    if (kind === "exploration") {
      const facts = explorationFacts(data);
      const model = { ...data, ...facts, level };
      const firstStep = level === 0
        ? `접은 뒤 밑면 가로 ${facts.baseWidth}cm와 세로 ${facts.baseHeight}cm가 주어졌고, 높이는 잘라 낸 정사각형의 한 변인 ${data.cut}cm입니다.`
        : level === 2
          ? `종이의 가로와 세로의 합은 ${facts.paperPerimeter}÷2=${data.width + data.height}cm입니다. 가로가 세로보다 ${facts.sideDifference}cm 더 기므로 가로는 (${data.width + data.height}+${facts.sideDifference})÷2=${data.width}cm, 세로는 ${data.width + data.height}-${data.width}=${data.height}cm입니다. 접은 뒤 밑면은 가로 ${data.width}-2×${data.cut}=${facts.baseWidth}cm, 세로 ${data.height}-2×${data.cut}=${facts.baseHeight}cm입니다.`
          : `접은 뒤 밑면은 가로 ${data.width}-2×${data.cut}=${facts.baseWidth}cm, 세로 ${data.height}-2×${data.cut}=${facts.baseHeight}cm이고, 높이는 ${data.cut}cm입니다.`;
      return { answer: `${num(facts.blockCount)}개`, visual: explorationSvg(model, poolIndex, solved), solution: `${firstStep} 따라서 1cm³ 정육면체의 개수는 ${facts.baseWidth}×${facts.baseHeight}×${data.cut}=${num(facts.blockCount)}개입니다.` };
    }
    if (kind === "example-1" || kind === "mission-1") {
      const facts = factorFacts(data);
      const model = { ...data, ...facts, level };
      const allCases = facts.triples.map(triple => triple.join("×")).join(", ");
      const differentCases = facts.allDifferent.map(triple => triple.join("×")).join(", ");
      const firstStep = level === 0
        ? `가장 짧은 변으로 가능한 길이가 ${facts.shortestCandidates.map(value => `${value}cm`).join(", ")}로 주어졌으므로, 각 길이부터 시작해 세 변의 길이를 작은 수부터 차례로 놓습니다.`
        : level === 2
          ? "먼저 서로 다른 직육면체의 모든 경우를 빠짐없이 찾고, 그중 세 변의 길이가 모두 다른 경우를 다시 가릅니다."
          : "세 변의 길이를 작은 수부터 차례로 놓고, 가능한 경우를 빠짐없이 찾습니다.";
      const ending = level === 2
        ? `모두 ${facts.triples.length}가지이고, 세 변의 길이가 모두 다른 경우는 ${differentCases}이므로 ${facts.allDifferent.length}가지입니다.`
        : `서로 다른 직육면체는 ${facts.triples.length}가지입니다.`;
      const answer = level === 2 ? `전체 ${facts.triples.length}가지, 세 변의 길이가 모두 다른 경우 ${facts.allDifferent.length}가지` : `${facts.triples.length}가지`;
      return { answer, visual: factorSvg(model, poolIndex, solved), solution: `${firstStep} 세 변의 곱이 ${data.cubes}가 되는 경우는 ${allCases}입니다. ${ending}` };
    }
    if (kind === "example-2") {
      const facts = congruentStairFacts(data);
      const monotone = data.columnHeights.every((height, index) => height > 0 && (!index || data.columnHeights[index - 1] >= height));
      if (!monotone || Math.abs(facts.exposedSurface - facts.surface) > 1e-8 || ![facts.blockCount, facts.blockVolume, facts.volume, facts.surface].every(Number.isInteger)) throw new Error("계단 직육면체의 칸·노출 면 계산이 한 답으로 정해지지 않습니다.");
      const model = { ...data, ...facts, level };
      const countStep = `앞에서 본 계단은 ${data.columnHeights.join("+")}=${facts.profileCells}칸이고 깊이 방향으로 ${data.depthRows}줄이므로 직육면체는 ${facts.profileCells}×${data.depthRows}=${facts.blockCount}개입니다.`;
      const firstStep = level === 0
        ? `앞면 ${data.columnHeights.join("+")}칸과 깊이 ${data.depthRows}줄이 주어졌습니다. ${countStep}`
        : level === 2
          ? `먼저 그림의 칸을 빠짐없이 셉니다. ${countStep}`
          : `그림을 앞면의 계단 칸과 뒤쪽 깊이 줄로 나누어 봅니다. ${countStep}`;
      const fullVolume = data.totalLength * data.totalDepth * data.totalHeight;
      const volumeStep = `전체 ${facts.boundingCellCount}칸을 가득 채운 직육면체의 부피는 ${data.totalLength}×${data.totalDepth}×${data.totalHeight}=${num(fullVolume)}cm³이므로 한 조각의 부피는 ${num(fullVolume)}÷${facts.boundingCellCount}=${num(facts.blockVolume)}cm³입니다. 따라서 부피는 ${facts.blockCount}×${num(facts.blockVolume)}=${num(facts.volume)}cm³입니다.`;
      const surfaceStep = `앞면과 뒷면의 넓이 합은 ${num(facts.frontBackArea)}cm², 위쪽과 아래쪽의 넓이 합은 ${num(facts.topBottomArea)}cm², 양 끝과 계단의 세로 면 넓이 합은 ${num(facts.stepEndArea)}cm²입니다. 따라서 겉넓이는 ${num(facts.frontBackArea)}+${num(facts.topBottomArea)}+${num(facts.stepEndArea)}=${num(facts.surface)}cm²입니다.`;
      const answer = level === 2 ? `직육면체 ${facts.blockCount}개, 겉넓이 ${num(facts.surface)}cm², 부피 ${num(facts.volume)}cm³` : `겉넓이 ${num(facts.surface)}cm², 부피 ${num(facts.volume)}cm³`;
      return { answer, visual: congruentStairSvg(model, poolIndex, solved), solution: `${firstStep} ${volumeStep} ${surfaceStep}` };
    }
    if (kind === "example-3") {
      const facts = earthworkFacts(data);
      if (!Number.isInteger(facts.finalHeight) || facts.slopeRun <= 0 || facts.heightCandidates.length !== 1 || facts.heightCandidates[0] !== facts.finalHeight || facts.cutCrossSection !== facts.fillCrossSection) throw new Error("흙을 옮긴 뒤의 높이가 한 자연수로 정해지지 않습니다.");
      const model = { ...data, ...facts, level };
      const firstStep = level === 0
        ? `비스듬한 부분의 가로 길이는 ${facts.slopeRun}m로 주어졌습니다.`
        : level === 2
          ? `낮은 부분의 윗변은 ${data.highTop}+${data.lowTop - data.highTop}=${data.lowTop}m이므로 비스듬한 부분의 가로 길이는 ${data.width}-${data.highTop}-${data.lowTop}=${facts.slopeRun}m입니다.`
          : `앞에서 본 단면에서 비스듬한 부분의 가로 길이는 ${data.width}-${data.highTop}-${data.lowTop}=${facts.slopeRun}m입니다.`;
      const crossSections = `앞에서 본 단면의 넓이는 높은 부분 ${data.highTop}×${data.highHeight}=${num(facts.highArea)}m², 비스듬한 부분 (${data.highHeight}+${data.lowHeight})×${facts.slopeRun}÷2=${num(facts.slopeArea)}m², 낮은 부분 ${data.lowTop}×${data.lowHeight}=${num(facts.lowArea)}m²를 더한 ${num(facts.crossSection)}m²입니다. 흙의 부피는 ${num(facts.crossSection)}×${data.depth}=${num(facts.totalVolume)}m³입니다.`;
      const leveling = `흙을 옮겨도 전체 부피는 같으므로 나중 높이는 ${num(facts.totalVolume)}÷(${data.width}×${data.depth})=${facts.finalHeight}m입니다. 다시 확인하면 깎은 쪽 단면 넓이와 채운 쪽 단면 넓이는 각각 ${num(facts.cutCrossSection)}m²로 같습니다.`;
      return { answer: `${facts.finalHeight}m`, visual: earthworkSvg(model, poolIndex, solved), solution: `${firstStep} ${crossSections} ${leveling}` };
    }
    if (kind === "example-4") {
      const facts = twoLoopRopeFacts(data);
      const expected = [data.width, data.depth, data.height];
      if (facts.candidates.length !== 1 || facts.candidates[0].some((value, index) => value !== expected[index])) throw new Error("두 고리 끈 조건에서 상자의 세 변이 하나로 정해지지 않습니다.");
      const model = { ...data, ...facts, level };
      const firstStep = level === 0
        ? `가의 끈 길이의 절반은 ${facts.ropeA}÷2=${facts.depthHeight}cm이고, 나의 끈 길이의 절반은 ${facts.ropeB}÷2=${facts.widthHeight}cm입니다. 다에서는 나의 고리 ${facts.ropeB}cm를 빼면 수평 고리는 ${facts.ropeC}-${facts.ropeB}=${facts.horizontalRope}cm입니다.`
        : level === 2
          ? `다의 끈에는 나의 고리 ${facts.ropeB}cm가 함께 들어 있습니다. 따라서 수평 고리는 ${facts.ropeC}-${facts.ropeB}=${facts.horizontalRope}cm입니다.`
          : `가의 끈은 깊이와 높이를, 나의 끈은 가로와 높이를 각각 한 바퀴 돕니다. 다의 끈은 나의 고리와 수평 고리 두 개로 되어 있으므로 수평 고리는 ${facts.ropeC}-${facts.ropeB}=${facts.horizontalRope}cm입니다.`;
      const dimensions = `깊이와 높이의 합은 ${facts.ropeA}÷2=${facts.depthHeight}cm, 가로와 높이의 합은 ${facts.ropeB}÷2=${facts.widthHeight}cm, 가로와 깊이의 합은 ${facts.horizontalRope}÷2=${facts.widthDepth}cm입니다. 가로는 (${facts.widthHeight}+${facts.widthDepth}-${facts.depthHeight})÷2=${data.width}cm, 깊이는 ${facts.widthDepth}-${data.width}=${data.depth}cm, 높이는 ${facts.widthHeight}-${data.width}=${data.height}cm입니다.`;
      return { answer: `${num(facts.volume)}cm³`, visual: twoLoopRopeSvg(model, poolIndex, solved), solution: `${firstStep} ${dimensions} 따라서 상자의 부피는 ${data.width}×${data.depth}×${data.height}=${num(facts.volume)}cm³입니다.` };
    }
    if (kind === "mission-2") {
      const facts = ropeFacts(data);
      if (![facts.side, facts.height, facts.volume].every(Number.isInteger)) throw new Error("끈 고정 풀 계산 결과가 자연수가 아닙니다.");
      const model = { ...data, ...facts, level };
      const firstStep = level === 0
        ? `가에서 사용한 끈은 ${facts.cubeUsed}cm, 나에서 사용한 끈은 ${facts.cuboidUsed}cm로 주어졌습니다.`
        : level === 2
          ? `가에서 사용한 끈은 ${data.rope}-${data.cubeLeft}=${facts.cubeUsed}cm입니다. 나는 가보다 사용한 끈이 ${facts.usedDifference}cm 더 길므로 나에서 사용한 끈은 ${facts.cubeUsed}+${facts.usedDifference}=${facts.cuboidUsed}cm입니다.`
          : `가의 전체 끈에서 남은 끈을 빼면 ${data.rope}-${data.cubeLeft}=${facts.cubeUsed}cm이고, 나도 같은 방법으로 ${data.rope}-${data.cuboidLeft}=${facts.cuboidUsed}cm를 사용했습니다.`;
      const loopSteps = `가의 밑면 한 변은 ${facts.cubeUsed}÷8=${facts.side}cm입니다. 가로 둘레는 4×${facts.side}=${4 * facts.side}cm이고, 위아래 둘레는 2×${facts.side}+2×${facts.side}=${4 * facts.side}cm입니다. 나의 가로 둘레는 4×${facts.side}=${4 * facts.side}cm이고, 위아래 둘레에는 밑면 한 변 두 개와 높이 두 개가 있습니다. 따라서 나의 높이는 (${facts.cuboidUsed}-6×${facts.side})÷2=${facts.height}cm입니다.`;
      return { answer: `${num(facts.volume)}cm³`, visual: ropeSvg(model, poolIndex, solved), solution: `${firstStep} ${loopSteps} 나의 부피는 ${facts.side}×${facts.side}×${facts.height}=${num(facts.volume)}cm³입니다.` };
    }
    if (kind === "mission-4") {
      const facts = soilSolidsFacts(data);
      const model = { ...data, ...facts, level };
      const answer = `${facts.heightWhole} 1/2cm`;
      const firstStep = level === 0
        ? "그림의 깊이 차로 가의 한 변을 먼저 구하고, 고르게 편 흙의 부피부터 계산합니다."
        : level === 2
          ? "그림에 표시된 길이에서 가의 한 변과 나의 밑면 넓이를 직접 찾아야 합니다."
          : "흙을 다시 펴도 전체 양은 같습니다.";
      const steps = `전체 흙의 부피는 ${data.boardLength}×${data.boardDepth}×${data.flatHeight}=${facts.totalVolume}cm³입니다. 가의 한 변은 ${data.boardDepth}-${data.cuboidDepth}=${facts.cubeSide}cm이므로 가의 부피는 ${facts.cubeSide}×${facts.cubeSide}×${facts.cubeSide}=${facts.cubeVolume}cm³입니다. 나의 밑면 넓이는 ${data.cuboidLength}×${data.cuboidDepth}=${facts.cuboidBaseArea}cm²입니다. 나의 남은 부피는 ${facts.totalVolume}-${facts.cubeVolume}=${facts.cuboidVolume}cm³입니다. 따라서 나의 높이는 ${facts.cuboidVolume}÷${facts.cuboidBaseArea}=${answer}입니다.`;
      return { answer, visual: soilSolidsSvg(model, poolIndex, solved), solution: `${firstStep} ${steps}` };
    }
    if (kind === "mission-5") {
      const facts = threeRopeFacts(data);
      const expected = [data.width, data.height, data.depth];
      if (facts.candidates.length !== 1 || facts.candidates[0].some((value, index) => value !== expected[index])) throw new Error("세 끈 길이에서 상자의 세 변이 하나로 정해지지 않습니다.");
      const model = { ...data, ...facts, level };
      const firstStep = level === 0
        ? `가의 끈 길이의 절반은 ${facts.ropeA}÷2=${facts.ropeA / 2}cm, 나의 끈 길이의 절반은 ${facts.ropeB}÷2=${facts.ropeB / 2}cm이고, 다의 끈 길이의 1/4은 ${facts.ropeC}÷4=${facts.sideSum}cm입니다.`
        : level === 2
          ? `다에서 사용한 끈은 ${facts.ropeA}+${facts.ropeB}+${facts.hardDifference}=${facts.ropeC}cm입니다. 세 방향의 끈을 모두 더한 길이는 가로, 세로, 높이의 합의 4배이므로 세 변의 합은 ${facts.ropeC}÷4=${facts.sideSum}cm입니다.`
          : `가의 끈은 세로와 높이를 각각 두 번 지나므로 세로와 높이의 합은 ${facts.ropeA}÷2=${facts.ropeA / 2}cm입니다. 나에서도 같은 방법으로 가로와 높이의 합은 ${facts.ropeB}÷2=${facts.ropeB / 2}cm입니다. 다의 세 방향 끈을 모두 더하면 가로, 세로, 높이가 각각 네 번씩 들어가므로 세 변의 합은 ${facts.ropeC}÷4=${facts.sideSum}cm입니다.`;
      const dimensions = `가로는 ${facts.sideSum}-${facts.ropeA / 2}=${data.width}cm, 세로는 ${facts.sideSum}-${facts.ropeB / 2}=${data.depth}cm이고, 높이는 ${facts.sideSum}-${data.width}-${data.depth}=${data.height}cm입니다.`;
      return { answer: `${num(facts.volume)}cm³`, visual: threeRopeSvg(model, poolIndex, solved), solution: `${firstStep} ${dimensions} 따라서 상자의 부피는 ${data.width}×${data.depth}×${data.height}=${num(facts.volume)}cm³입니다.` };
    }
    if (kind === "mission-6") {
      const facts = wrappedTriangleFacts(data);
      const model = { ...data, ...facts, level };
      const firstStep = level === 0
        ? `종이를 펼친 삼각형의 밑변은 가장 짧은 모서리의 4배이고, 높이는 가장 짧은 모서리의 1배와 3배를 더한 4배입니다.`
        : level === 2
          ? "삼각형 종이 한 장을 앞면과 윗면이 만나는 모서리를 따라 펼쳐, 한 삼각형으로 생각합니다."
          : "앞면과 윗면에 걸쳐 붙인 삼각형 종이 한 장을 펼쳐 봅니다.";
      const steps = `가장 짧은 모서리로 만든 정사각형의 넓이는 ${facts.paperArea}÷8=${facts.squareArea}cm²입니다. ${data.unit}×${data.unit}=${facts.squareArea}이므로 가장 짧은 모서리는 ${data.unit}cm입니다. 가로는 ${data.unit}×4=${facts.width}cm, 세로는 ${data.unit}×3=${facts.depth}cm입니다. 따라서 부피는 ${facts.width}×${facts.depth}×${facts.height}=${num(facts.volume)}cm³입니다.`;
      return { answer: `${num(facts.volume)}cm³`, visual: wrappedTriangleSvg(model, poolIndex, solved), solution: `${firstStep} ${steps}` };
    }
    const facts = stairFacts(data);
    if (facts.exposedSurface !== facts.surface || facts.volume !== facts.layerVolumes.reduce((sum, value) => sum + value, 0)) throw new Error("두 방향 계단 입체의 겉넓이·부피 계산이 한 답으로 정해지지 않습니다.");
    const model = { ...data, ...facts, level };
    const u = data.unit;
    const firstStep = level === 0
      ? `각 층의 높이는 ${u}cm입니다. 층마다 위에서 본 모양은 직사각형입니다.`
      : level === 2
        ? `계단 한 층의 높이와 한 칸의 너비는 ${5 * u}÷5=${u}cm입니다. 높이 ${u}cm씩 다섯 층으로 나누면 층마다 위에서 본 모양은 직사각형입니다.`
      : `그림을 높이 ${u}cm씩 다섯 층으로 나누면 층마다 위에서 본 모양은 직사각형입니다.`;
    const layers = facts.layers.map((item, index) => `${item.layer}층 ${item.across * u}×${item.deep * u}×${u}=${num(facts.layerVolumes[index])}cm³`).join(", ");
    const surfaceStep = `이웃한 두 면이 모두 수직이므로 위와 아래에서 보이는 면의 넓이는 각각 ${5 * u}×${5 * u}=${num(25 * u * u)}cm², 앞과 뒤에서 보이는 면의 넓이는 각각 (${stairColumns.map(value => value * u).join("+")})×${u}=${num(facts.frontBackArea / 2)}cm², 왼쪽과 오른쪽에서 보이는 면의 넓이는 각각 (${stairRows.map(value => value * u).join("+")})×${u}=${num(facts.sidesArea / 2)}cm²입니다. 따라서 겉넓이는 (${num(25 * u * u)}+${num(facts.frontBackArea / 2)}+${num(facts.sidesArea / 2)})×2=${num(facts.surface)}cm²입니다.`;
    return { answer: `겉넓이 ${num(facts.surface)}cm², 부피 ${num(facts.volume)}cm³`, visual: stairSvg(model, poolIndex, solved), solution: `${firstStep} ${surfaceStep} 부피는 ${layers}을 더한 ${num(facts.volume)}cm³입니다.` };
  };

  const promptFor = (kind, data, level) => {
    if (kind === "exploration") {
      if (level === 1) return "다음과 같은 방법으로 만든 상자에 한 모서리의 길이가 1cm인 정육면체 모양의 블록을 빈틈없이 가득 채우면 모두 몇 개 쌓을 수 있습니까? (단, 상자의 두께는 생각하지 않습니다.)";
      const facts = explorationFacts(data);
      const condition = level === 0
        ? `가로 ${data.width}cm, 세로 ${data.height}cm인 종이의 네 모서리에서 한 변 ${data.cut}cm인 정사각형을 잘라 내고 접었습니다. 접은 뒤 상자의 밑면은 가로 ${facts.baseWidth}cm, 세로 ${facts.baseHeight}cm입니다.`
        : level === 2
          ? `둘레가 ${facts.paperPerimeter}cm이고 가로가 세로보다 ${facts.sideDifference}cm 더 긴 종이의 네 모서리에서 한 변 ${data.cut}cm인 정사각형을 잘라 내고 접었습니다. 종이의 가로와 세로를 먼저 구하세요.`
          : `가로 ${data.width}cm, 세로 ${data.height}cm인 종이의 네 모서리에서 한 변 ${data.cut}cm인 정사각형을 잘라 내고 접었습니다.`;
      return `${condition} 열린 상자에 1cm³ 정육면체는 몇 개 들어가는지 구하세요. (상자의 두께는 생각하지 않습니다.)`;
    }
    if ((kind === "example-1" || kind === "mission-1") && level === 1) {
      return kind === "example-1"
        ? `지민이는 한 모서리의 길이가 1cm인 정육면체 모양의 쌓기나무 ${data.cubes}개로 직육면체를 만들려고 합니다. 만들 수 있는 서로 다른 모양의 직육면체는 모두 몇 가지입니까? (단, 돌리거나 뒤집어서 같은 모양이 되는 것은 한 가지로 생각합니다.)`
        : `한 변이 1cm인 정육면체 ${data.cubes}개를 모두 사용하여 직육면체를 만들려고 합니다. 만들 수 있는 모양은 모두 몇 가지입니까? (단, 돌리거나 뒤집어서 같은 모양이 되는 것은 한 가지로 생각합니다.)`;
    }
    if (kind === "example-1" || kind === "mission-1") {
      const facts = factorFacts(data);
      const extra = level === 0
        ? ` 가장 짧은 변으로 가능한 길이는 ${facts.shortestCandidates.map(value => `${value}cm`).join(", ")}입니다. 서로 다른 직육면체는 몇 가지인가요?`
        : level === 2
          ? " 서로 다른 직육면체의 전체 가지 수와 그중 세 변의 길이가 모두 다른 경우의 수도 차례로 구하세요."
          : " 서로 다른 직육면체는 몇 가지인가요?";
      return `한 모서리의 길이가 1cm인 정육면체 ${data.cubes}개를 모두 사용하여 직육면체를 만들려고 합니다. 회전하거나 뒤집어 같은 모양이 되는 것은 한 가지로 셉니다.${extra}`;
    }
    if (kind === "example-2") {
      const facts = congruentStairFacts(data);
      const dimensions = `전체 가로 ${data.totalLength}cm, 깊이 ${data.totalDepth}cm, 높이 ${data.totalHeight}cm`;
      if (level === 0) return `모양과 크기가 같은 직육면체 ${facts.blockCount}개를 그림처럼 계단 모양으로 쌓았습니다. ${dimensions}입니다. 앞에서 본 계단의 칸 수는 높은 쪽부터 ${data.columnHeights.join("칸, ")}칸이고 깊이 방향은 ${data.depthRows}줄입니다. 이 입체도형의 겉넓이와 부피를 구하세요.`;
      if (level === 2) return `모양과 크기가 같은 직육면체를 그림처럼 계단 모양으로 쌓았습니다. ${dimensions}입니다. 사용한 직육면체의 수, 입체도형의 겉넓이와 부피를 모두 구하세요.`;
      return `오른쪽 그림은 모양과 크기가 같은 직육면체 ${facts.blockCount}개를 쌓아서 만든 입체도형입니다. 이 입체도형의 겉넓이와 부피를 구하세요.`;
    }
    if (kind === "example-3") {
      const facts = earthworkFacts(data);
      const lowTopGap = data.lowTop - data.highTop;
      const easy = level === 0 ? ` 비스듬한 부분의 가로 길이는 ${facts.slopeRun}m입니다.` : level === 2 ? ` 낮은 부분의 윗변의 길이는 ${lowTopGap ? `높은 부분의 윗변보다 ${lowTopGap}m 깁니다` : "높은 부분의 윗변의 길이와 같습니다"}.` : "";
      return `오른쪽 그림과 같이 흙이 쌓여 있습니다.${easy} 높은 부분의 흙을 깎아서 낮은 부분에 쌓아 흙의 높이를 같게 만들려고 합니다. 나중에 만드는 흙의 높이는 몇 m입니까?`;
    }
    if (kind === "example-4" && level === 1) return "똑같은 상자를 묶는 데 필요한 끈의 길이가 각각 다음 그림과 같습니다. 이 상자의 부피는 몇 cm³입니까? (단, 매듭의 길이는 생각하지 않습니다.)";
    if (kind === "example-4") {
      const facts = twoLoopRopeFacts(data);
      const condition = level === 0
        ? `가의 끈은 깊이와 높이를 한 바퀴 돌고, 나의 끈은 가로와 높이를 한 바퀴 돕니다. 다의 끈은 나의 고리와 가로·깊이를 도는 수평 고리로 되어 있습니다. 세 끈의 길이는 그림과 같이 ${facts.ropeA}cm, ${facts.ropeB}cm, ${facts.ropeC}cm입니다.`
        : level === 2
          ? `세 끈의 길이는 그림과 같이 ${facts.ropeA}cm, ${facts.ropeB}cm, ${facts.ropeC}cm입니다. 다에는 나의 고리가 함께 들어 있다는 점을 이용하세요.`
          : `세 끈의 길이는 그림과 같이 ${facts.ropeA}cm, ${facts.ropeB}cm, ${facts.ropeC}cm입니다.`;
      return `똑같은 직육면체 모양 상자를 그림처럼 묶었습니다. ${condition} 이 상자의 부피를 구하세요. (단, 매듭의 길이는 생각하지 않습니다.)`;
    }
    if (kind === "mission-2" && level === 1) return `정육면체 모양 가 상자와 직육면체 모양 나 상자의 밑면은 서로 합동인 정사각형 모양입니다. 길이가 ${data.rope}cm인 끈 2개를 각각 한 개씩 사용하여 다음과 같이 둘러 묶었더니 남은 끈의 길이가 가 상자는 ${data.cubeLeft}cm, 나 상자는 ${data.cuboidLeft}cm였습니다. 나 상자의 부피는 몇 cm³인지 구하세요. (단, 매듭의 길이는 생각하지 않습니다.)`;
    if (kind === "mission-2") {
      const facts = ropeFacts(data);
      const condition = level === 0
        ? `가에서 실제 사용한 끈은 ${facts.cubeUsed}cm이고, 나에서 실제 사용한 끈은 ${facts.cuboidUsed}cm입니다.`
        : level === 2
          ? `각 끈의 길이는 ${data.rope}cm이고, 가에서 남은 끈은 ${data.cubeLeft}cm입니다. 나는 가보다 사용한 끈이 ${facts.usedDifference}cm 더 깁니다.`
          : `끈의 길이는 ${data.rope}cm이고, 가에서 남은 끈은 ${data.cubeLeft}cm, 나에서 남은 끈은 ${data.cuboidLeft}cm입니다.`;
      return `정육면체 상자 가와 밑면이 가와 같은 정사각형인 직육면체 상자 나를 같은 길이의 끈으로 각각 그림처럼 묶었습니다. ${condition} 나의 부피를 구하세요. (단, 매듭의 길이는 생각하지 않습니다.)`;
    }
    if (kind === "mission-4") {
      if (level === 0) return `그림과 같이 가로 ${data.boardLength}cm, 세로 ${data.boardDepth}cm인 직사각형 모양 판에 흙으로 정육면체 모양 가와 직육면체 모양 나를 만들었습니다. 나의 밑면은 가로 ${data.cuboidLength}cm, 세로 ${data.cuboidDepth}cm입니다. 흙을 모두 고르게 펴서 가로 ${data.boardLength}cm, 세로 ${data.boardDepth}cm, 높이 ${data.flatHeight}cm인 직육면체로 만들었습니다. 나에 처음 쌓여 있던 흙의 높이를 구하세요.`;
      if (level === 2) return `그림과 같이 판 위의 흙으로 정육면체 모양 가와 직육면체 모양 나를 만들었다가, 모두 고르게 펴서 높이 ${data.flatHeight}cm인 직육면체로 만들었습니다. 가의 한 변이나 나의 밑면 넓이는 직접 알려주지 않았습니다. 표시된 그림의 길이를 이용하여 나에 처음 쌓여 있던 흙의 높이를 구하세요.`;
      return `도현이는 [그림 1]과 같이 가로가 ${data.boardLength}cm, 세로가 ${data.boardDepth}cm인 직사각형 모양의 판에 흙을 쌓아 정육면체 모양 가와 직육면체 모양 나를 만들었습니다. 그리고 이것을 다시 모두 평평하게 만들어 [그림 2]와 같이 높이가 ${data.flatHeight}cm인 직육면체 모양을 만들었습니다. 나의 흙이 쌓여 있던 높이는 몇 cm인지 구하세요.`;
    }
    if (kind === "mission-5" && level === 1) return "같은 크기의 직육면체 모양 상자 3개를 다음 그림과 같이 끈으로 둘러 묶었더니 사용한 끈의 길이가 각각 다음과 같았습니다. 상자의 부피는 몇 cm³입니까? (단, 매듭의 길이는 생각하지 않습니다.)";
    if (kind === "mission-5") {
      const facts = threeRopeFacts(data);
      const condition = level === 0
        ? `가의 끈은 세로와 높이의 합의 2배, 나의 끈은 가로와 높이의 합의 2배, 다의 세 방향 끈은 가로·세로·높이의 합의 4배입니다.`
        : level === 2
          ? `가와 나에서 사용한 끈은 각각 ${facts.ropeA}cm, ${facts.ropeB}cm이고, 다에서 사용한 끈은 가와 나에서 사용한 끈의 합보다 ${facts.hardDifference}cm 더 깁니다.`
          : `가, 나, 다에서 사용한 끈의 길이는 각각 ${facts.ropeA}cm, ${facts.ropeB}cm, ${facts.ropeC}cm입니다.`;
      return `같은 크기의 직육면체 모양 상자 세 개를 그림처럼 서로 다른 방향의 끈으로 둘러 묶었습니다. ${condition} 상자 한 개의 부피를 구하세요. (단, 매듭의 길이는 생각하지 않습니다.)`;
    }
    if (kind === "mission-6") {
      const facts = wrappedTriangleFacts(data);
      const condition = level === 0
        ? "종이를 펼치면 삼각형의 밑변은 가장 짧은 모서리의 4배이고, 높이는 가장 짧은 모서리의 1배와 3배를 더한 길이입니다."
        : level === 2
          ? "그림의 모서리 이름과 종이가 꺾인 자리를 이용하여 삼각형 종이를 한 평면에 펼쳐 생각하세요."
          : "";
      if (level === 1) return `직육면체에서 모서리 ㄴㄷ의 길이는 모서리 ㄷㅅ의 길이의 4배이고 모서리 ㄷㄹ의 길이는 모서리 ㄷㅅ의 길이의 3배입니다. 이 직육면체의 겉면에 다음 그림과 같이 넓이가 ${facts.paperArea}cm²인 삼각형 모양의 종이 ㅈㅂㅅ을 붙였습니다. 이 직육면체의 부피는 몇 cm³입니까?`;
      return `직육면체에서 모서리 ㄴㄷ의 길이는 모서리 ㄷㅅ의 길이의 4배이고, 모서리 ㄷㄹ의 길이는 모서리 ㄷㅅ의 길이의 3배입니다. 이 직육면체의 겉면에 그림과 같이 넓이가 ${facts.paperArea}cm²인 삼각형 모양의 종이 한 장을 붙였습니다. ${condition} 이 직육면체의 부피는 몇 cm³인지 구하세요.`;
    }
    const easy = level === 0 ? ` 각 층의 높이는 모두 ${data.unit}cm입니다.` : level === 2 ? ` 계단의 한 층 높이와 계단 한 칸의 너비는 모두 같고, 바닥의 한 변 ${5 * data.unit}cm는 그 길이의 5배입니다.` : "";
    return `다음은 이웃한 두 면이 모두 수직인 입체도형입니다.${easy} 이 입체도형의 겉넓이와 부피를 각각 구하세요.`;
  };

  const helpFor = (kind, data) => kind === "exploration" ? "주어진 밑면의 두 길이와 상자 높이를 차례로 곱해 보세요."
    : kind === "example-1" || kind === "mission-1" ? "주어진 가장 짧은 변 후보마다 나머지 두 변을 빠짐없이 찾아보세요."
      : kind === "example-2" ? "앞에서 보이는 계단의 칸 수에 깊이 방향의 줄 수를 곱해 조각 수부터 확인해 보세요."
        : kind === "example-3" ? "앞에서 본 단면을 높은 부분, 비스듬한 부분, 낮은 부분으로 나누어 넓이를 구해 보세요."
        : kind === "example-4" ? "다의 끈에서 나의 고리 길이를 빼 수평 고리 길이부터 찾아보세요."
        : kind === "mission-2" ? "주어진 사용 길이에서 가의 밑면 한 변을 먼저 찾아보세요."
          : kind === "mission-4" ? `${data.boardDepth}-${data.cuboidDepth}으로 가의 한 변을 찾고, 고르게 편 흙 전체의 부피를 먼저 구해 보세요.`
          : kind === "mission-5" ? "가와 나의 끈 길이는 2로, 다의 끈 길이는 4로 나누어 세 변의 합을 비교해 보세요."
          : kind === "mission-6" ? "삼각형 종이를 앞면과 윗면이 만나는 모서리에서 펼쳐 밑변과 높이를 살펴보세요."
          : "입체도형을 높이가 같은 층으로 나누어 층마다 직사각형의 넓이를 구해 보세요.";
  const challengeFor = kind => kind === "exploration" ? "종이의 둘레와 두 길이의 차로 가로와 세로를 먼저 구해 보세요."
    : kind === "example-1" || kind === "mission-1" ? "모든 경우를 찾은 뒤 세 변의 길이가 모두 다른 경우만 다시 가려 보세요."
      : kind === "example-2" ? "문제에 조각 수가 없으므로 계단의 각 층과 깊이 줄을 그림에서 직접 세어 보세요."
        : kind === "example-3" ? "안쪽 길이가 어디서나 같다는 점을 이용하여 앞에서 본 단면의 넓이만으로 나중 높이를 구해 보세요."
        : kind === "example-4" ? "세 가지 두 변의 합을 모두 구한 뒤, 두 합을 더하고 남은 한 합을 빼서 가로를 찾아보세요."
        : kind === "mission-2" ? "가에서 사용한 끈을 구한 뒤, 두 상자가 사용한 끈의 차로 나의 사용 길이를 찾아보세요."
          : kind === "mission-4" ? "그림의 치수에서 가의 한 변과 나의 밑면 넓이를 차례로 찾아, 흙의 전체 부피가 그대로임을 이용해 보세요."
          : kind === "mission-5" ? "먼저 다에서 사용한 끈의 길이를 관계로 구하고, 세 변의 합에서 두 변의 합을 각각 빼 보세요."
          : kind === "mission-6" ? "종이 한 장을 펼쳤을 때 생기는 삼각형의 밑변과 높이를 모서리의 배수 관계로 나타내 보세요."
          : "겉넓이는 위·앞·옆에서 본 모양의 넓이를 각각 두 번씩 더해 구할 수 있는지 확인해 보세요.";

  const kindOf = sourceItemId => {
    if (sourceItemId === ids[0]) return "exploration";
    const match = sourceItemId.match(/e2-(example|mission)-(\d+)$/);
    return match ? `${match[1]}-${match[2]}` : "";
  };
  const valuesFor = (kind, data) => {
    if (kind === "exploration") return [data.width, data.height, data.cut];
    if (kind === "example-1" || kind === "mission-1") return [data.cubes];
    if (kind === "example-2") return [data.totalLength, data.totalDepth, data.totalHeight, data.depthRows, ...data.columnHeights];
    if (kind === "example-3") return [data.width, data.depth, data.highHeight, data.highTop, data.lowTop, data.lowHeight];
    if (kind === "example-4") return [data.width, data.depth, data.height];
    if (kind === "mission-2") return [data.rope, data.cubeLeft, data.cuboidLeft];
    if (kind === "mission-4") return [data.boardLength, data.boardDepth, data.flatHeight, data.cuboidLength, data.cuboidDepth, data.rightGap];
    if (kind === "mission-5") return [data.width, data.height, data.depth];
    if (kind === "mission-6") return [data.unit, wrappedTriangleFacts(data).paperArea];
    return [data.unit, 5 * data.unit, ...stairRows, ...stairColumns];
  };
  const markInventory = () => {
    const items = window.HSE_SOURCE_INVENTORY_GRADE6?.items;
    if (Array.isArray(items)) items.filter(item => idSet.has(item.sourceItemId)).forEach(item => {
      Object.assign(item, {
      generatorKey, reviewLocked: false, reviewReason: "", answerVisualStatus: "verified", verifiedVariantCount: 3,
      verifiedVariantProvenance: ["source-values", "source-structure-variant", "source-structure-variant"]
      });
      if (item.sourceItemId === "6-1-u6-e2-mission-4") Object.assign(item, { commonTypeId: "soil-solids-flattened-volume-height", typeLabel: "흙을 평평하게 펴기 전 직육면체의 높이 구하기" });
      if (item.sourceItemId === "6-1-u6-e2-mission-6") Object.assign(item, { commonTypeId: "cuboid-wrapped-triangle-paper-volume", typeLabel: "겉면에 붙인 삼각형 종이의 넓이로 직육면체의 부피 구하기" });
    });
    const semesters = window.HSE_CURRICULUM?.semesters || [];
    semesters.flatMap(semester => semester.units || []).flatMap(unit => unit.subunits || []).flatMap(subunit => subunit.types || []).filter(type => idSet.has(type.sourceItemId)).forEach(type => Object.assign(type, { generatorKey, reviewLocked: false, verifiedVariantCount: 3 }));
  };

  const originalKey = api.generatorKey;
  const originalGenerate = api.generate;
  api.generatorKey = type => idSet.has(type?.sourceItemId) || type?.generatorKey === generatorKey ? generatorKey : originalKey(type);
  api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    if (!idSet.has(type?.sourceItemId) && type?.generatorKey !== generatorKey) return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
    const kind = kindOf(type.sourceItemId);
    if (!kind || !pools[kind]) throw new Error(`지원하지 않는 6-1 부피 E2 유형입니다: ${type.sourceItemId}`);
    const resolvedVariant = Number.isInteger(variant) ? variant : (Number.isInteger(type?.variant) ? type.variant : 0);
    const poolIndex = ((Number(resolvedVariant) || 0) % 3 + 3) % 3;
    const data = { ...pools[kind][poolIndex] };
    data.values = valuesFor(kind, data);
    const level = Math.max(0, Math.min(2, 1 + Number(difficultyOffset || 0)));
    const problem = build(kind, data, poolIndex, false, level);
    const answer = build(kind, data, poolIndex, true, level);
    const problemPrompt = promptFor(kind, data, level);
    const help = helpFor(kind, data);
    const challengeText = challengeFor(kind);
    const evidence = `<span hidden data-source-item="${type.sourceItemId}" data-pool-index="${poolIndex}" data-values="${esc(data.values.join(","))}" data-difficulty="${level}"></span>`;
    return {
      prompt: `${problemPrompt}${support(level, help)}${challenge(level, challengeText)}${kind === "exploration" && level === 1 ? `<div class="source61-volume-e2-makebox" style="border:1px dashed #555;border-radius:8px;padding:6px 14px 10px;margin:10px 0"><div style="font-size:14px;font-weight:700">◉ 상자 만들기</div>${problem.visual}<div style="font-size:14px">도화지의 네 모퉁이를 정사각형 모양으로 오려낸 후 접으면 뚜껑이 없는 직육면체 모양의 상자가 완성됩니다.</div></div>` : problem.visual}${evidence}`,
      answer: answer.answer,
      solution: answer.solution,
      answerVisual: `<div class="verified-answer-diagram source61-volume-e2-answer" data-answer-source="${type.sourceItemId}" data-verified-pool-index="${poolIndex}">${answer.visual}</div>`,
      generationMode: "fixed-verified-pool",
      verifiedPoolIndex: poolIndex,
      verifiedVariantCount: 3,
      sourceItemId: type.sourceItemId,
      generator: generatorKey,
      variantProvenance: poolIndex === 0 ? "source-values" : "source-structure-variant",
      difficultyDesign: ["guided", "source", "independent-reasoning"][level]
    };
  };
  markInventory();
})();
