(() => {
  "use strict";

  const api = window.HSE_GENERATORS;
  if (!api) throw new Error("6-1 겉넓이 생성기를 불러오지 못했습니다.");

  const ids = [
    "6-1-u6-e1-exploration", "6-1-u6-e1-example-1", "6-1-u6-e1-example-2",
    "6-1-u6-e1-example-3", "6-1-u6-e1-example-4", "6-1-u6-e1-mission-1",
    "6-1-u6-e1-mission-2", "6-1-u6-e1-mission-3", "6-1-u6-e1-mission-4",
    "6-1-u6-e1-mission-5", "6-1-u6-e1-mission-6"
  ];
  const dirs = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  const key = p => Array.isArray(p) ? p.join(",") : String(p);
  const esc = value => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;");
  const num = value => Number(value).toLocaleString("ko-KR");
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const fractionText = (n, d) => {
    const g = gcd(n, d);
    const a = n / g;
    const b = d / g;
    return b === 1 ? String(a) : `${a}/${b}`;
  };
  const fractionMarkup = (n, d) => {
    const g = gcd(n, d);
    const a = n / g;
    const b = d / g;
    if (b === 1) return String(a);
    return `<span class="math-fraction" role="img" aria-label="${b}분의 ${a}"><span>${a}</span><span>${b}</span></span>`;
  };

  const surfaceCells = (size, removed = []) => {
    const gone = new Set(removed.map(key));
    let exposed = 0;
    for (let z = 0; z < size; z += 1) for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
      const p = [x, y, z];
      if (gone.has(key(p))) continue;
      for (const [dx, dy, dz] of dirs) {
        const q = [x + dx, y + dy, z + dz];
        if (q.some(value => value < 0 || value >= size) || gone.has(key(q))) exposed += 1;
      }
    }
    return exposed;
  };
  const surfaceSet = cells => {
    const present = new Set(cells.map(key));
    let exposed = 0;
    for (const [x, y, z] of cells) for (const [dx, dy, dz] of dirs) if (!present.has(key([x + dx, y + dy, z + dz]))) exposed += 1;
    return exposed;
  };
  const hasNeighbor = (p, cells) => dirs.some(([dx, dy, dz]) => cells.has(key([p[0] + dx, p[1] + dy, p[2] + dz])));

  const box = (x, y, z, w, d, h, role = "solid", divisions = null) => ({ x, y, z, w, d, h, role, divisions });
  const contactArea = (a, b) => {
    const overlap = (a0, a1, b0, b1) => Math.max(0, Math.min(a1, b1) - Math.max(a0, b0));
    if (a.x + a.w === b.x || b.x + b.w === a.x) return overlap(a.y, a.y + a.d, b.y, b.y + b.d) * overlap(a.z, a.z + a.h, b.z, b.z + b.h);
    if (a.y + a.d === b.y || b.y + b.d === a.y) return overlap(a.x, a.x + a.w, b.x, b.x + b.w) * overlap(a.z, a.z + a.h, b.z, b.z + b.h);
    if (a.z + a.h === b.z || b.z + b.h === a.z) return overlap(a.x, a.x + a.w, b.x, b.x + b.w) * overlap(a.y, a.y + a.d, b.y, b.y + b.d);
    return 0;
  };
  const boxesSurface = boxes => {
    const isolated = boxes.reduce((sum, item) => sum + 2 * (item.w * item.d + item.w * item.h + item.d * item.h), 0);
    let contacts = 0;
    for (let i = 0; i < boxes.length; i += 1) for (let j = i + 1; j < boxes.length; j += 1) contacts += contactArea(boxes[i], boxes[j]);
    return { isolated, contacts, surface: isolated - 2 * contacts };
  };
  const triangularBoxes = (s, lowerGap, middleGap = lowerGap) => {
    const bottom = [0, s + lowerGap, 2 * (s + lowerGap)].map(x => box(x, 0, 0, s, s, s, "bottom-cube"));
    const middle = [
      (s + lowerGap) / 2,
      (s + lowerGap) / 2 + s + middleGap
    ].map(x => box(x, 0, s, s, s, s, "middle-cube"));
    const top = box(middle[0].x + (s + middleGap) / 2, 0, 2 * s, s, s, s, "top-cube");
    return [...bottom, ...middle, top];
  };

  const explorationBase = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 2, 0], [1, 2, 0], [0, 1, 1], [1, 1, 1], [2, 2, 1], [0, 0, 2], [1, 0, 2], [2, 2, 2]];
  // 2026-11-24: 6학년 변형 추가. pool 0은 원문(3×3×3, 답 16개) 그대로 두고, pool 1·2는 같은 조건을 4×4×4·5×5×5 정육면체로 바꾼 문항이다.
  // 남길 수 있는 가장 적은 개수 k: k개 모두 이웃이 있으면 맞닿은 면이 적어도 올림(k÷2)곳이므로 겉넓이는 6k-2×올림(k÷2) 이하이다.
  const columnCells = columns => columns.flatMap(([x, y, z0, h]) => Array.from({ length: h }, (_, index) => [x, y, z0 + index]));
  const explorationPools = [
    explorationBase,
    // 4×4×4: 바둑판처럼 서로 닿지 않는 8칸에 3층 기둥 4개와 2층 기둥 4개(20개, 맞닿은 면 12곳)
    { size: 4, cells: columnCells([[0, 0, 0, 3], [2, 0, 0, 3], [0, 2, 0, 3], [2, 2, 0, 3], [1, 1, 0, 2], [3, 1, 0, 2], [1, 3, 0, 2], [3, 3, 0, 2]]) },
    // 5×5×5: 서로 닿지 않는 13칸의 아래 2층 막대 13개와 두 모서리 칸의 위 2층 막대 2개(30개, 맞닿은 면 15곳)
    {
      size: 5,
      cells: columnCells([
        ...[[0, 0], [2, 0], [4, 0], [1, 1], [3, 1], [0, 2], [2, 2], [4, 2], [1, 3], [3, 3], [0, 4], [2, 4], [4, 4]].map(([x, y]) => [x, y, 0, 2]),
        [0, 0, 3, 2], [4, 4, 3, 2]
      ])
    }
  ];
  const mission1Base = {
    maxCells: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0], [4, 0, 0], [5, 0, 0], [6, 0, 0], [7, 0, 0]],
    minCells: [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]]
  };
  // 2026-11-24: pool 0은 원문(한 모서리 1cm)이고, pool 1·2는 같은 쌓기나무 8개의 한 모서리를 2cm·3cm로 바꾼 문항이다.
  const mission1Pools = [mission1Base, { ...mission1Base, edge: 2 }, { ...mission1Base, edge: 3 }];
  const mission5Base = [[0, 0, 1], [0, 1, 0], [0, 1, 1], [1, 0, 0], [1, 0, 1], [1, 1, 0], [1, 1, 1], [0, 0, 2]];
  const mission5Pools = [
    mission5Base,
    mission5Base.map(([x, y, z]) => [z, y, x]),
    mission5Base.map(([x, y, z]) => [y, z, x])
  ];

  // 2026-11-30 원본 대조: 원본(인쇄 54·55쪽) 겨냥도처럼 앞면(y가 큰 쪽)을 정면으로 두고 깊이를 오른쪽 위로 비스듬히 그린다(사투영).
  // 예전 등축 투영은 앞면이 비스듬히 돌아가 원본과 달랐다. 보이는 면(앞·오른쪽·위)과 그리는 순서는 그대로다.
  const DX = .45, DY = .33;
  const proj = (ox, oy, s) => (x, y, z) => ({ x: ox + (x - y * DX) * s, y: oy + (y * DY - z) * s });
  // 원본의 회색 음영(예제 1-1·Mission 2·6은 회색, Mission 1은 진한 회색, 예제 1-4는 옅은 회색).
  const SHADE = {
    gray: { "top-face": "#d2d2d2", "front-face": "#a9a9a9", "side-face": "#8c8c8c" },
    dark: { "top-face": "#8f8f8f", "front-face": "#555", "side-face": "#3f3f3f" },
    light: { "top-face": "#efefef", "front-face": "#dedede", "side-face": "#cbcbcb" }
  };
  const shadeAttr = (b, face) => b.shade ? ` style="fill:${SHADE[b.shade][face]};stroke:#222;stroke-width:1.2"` : "";
  // 공용 .geometry-diagram text 규칙(가운데 정렬·11px 굵은 글자)을 글자마다 style로 덮는다.
  const TXT = "font-size:15px;font-weight:400;fill:#222;dominant-baseline:auto";
  const txt = (x, y, value, anchor = "middle", size = 15) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" style="${TXT};font-size:${size}px;text-anchor:${anchor}" data-visual-element="length-label">${esc(value)}</text>`;
  // 점선 호: a→b로 갈 때 side=1이면 왼쪽, -1이면 오른쪽으로 부풀고 길이 글자는 호 바깥에 둔다.
  const arcLabel = (a, b, value, side = 1, bulge = 7) => {
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const nx = (b.y - a.y) / len * side, ny = -(b.x - a.x) / len * side;
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const anchor = nx > .6 ? "start" : nx < -.6 ? "end" : "middle";
    const lift = ny < -.6 ? -1 : ny > .6 ? 12 : 5;
    return `<path d="M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${(mx + nx * bulge * 2).toFixed(1)} ${(my + ny * bulge * 2).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}" style="fill:none;stroke:#444;stroke-width:1;stroke-dasharray:3 3" data-visual-element="dimension-arc"/>${txt(mx + nx * (bulge + 5), my + ny * (bulge + 5) + lift, value, anchor)}`;
  };
  // 문제 그림은 원본처럼 한 단 안에서 알맞은 크기로 줄인다(답 그림은 그대로).
  const sized = (markup, px) => markup.replace('<svg class="geometry-diagram', `<svg style="width:min(${px}px,100%)" class="geometry-diagram`);

  const iso = (b, ox = 50, oy = 190, sx = 10, sy = 7) => {
    const p = proj(ox, oy, sx);
    const gridAttr = b.gridStyle ? ` style="${b.gridStyle}"` : "";
    const c = [p(b.x, b.y, b.z + b.h), p(b.x + b.w, b.y, b.z + b.h), p(b.x + b.w, b.y + b.d, b.z + b.h), p(b.x, b.y + b.d, b.z + b.h)];
    const f = [p(b.x, b.y + b.d, b.z), p(b.x + b.w, b.y + b.d, b.z), c[2], c[3]];
    const s = [p(b.x + b.w, b.y, b.z), p(b.x + b.w, b.y + b.d, b.z), c[2], c[1]];
    const poly = values => values.map(v => `${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(" ");
    const cls = `source61-surface-e1-face ${b.role || ""}`;
    const lines = [];
    const divisions = b.divisions;
    if (divisions) {
      const [nx, ny, nz] = divisions;
      for (let i = 1; i < nx; i += 1) {
        const x = b.x + b.w * i / nx;
        lines.push(`<line class="source61-surface-e1-grid-line"${gridAttr} x1="${p(x, b.y, b.z + b.h).x.toFixed(1)}" y1="${p(x, b.y, b.z + b.h).y.toFixed(1)}" x2="${p(x, b.y + b.d, b.z + b.h).x.toFixed(1)}" y2="${p(x, b.y + b.d, b.z + b.h).y.toFixed(1)}"/>`);
      }
      for (let j = 1; j < ny; j += 1) {
        const y = b.y + b.d * j / ny;
        lines.push(`<line class="source61-surface-e1-grid-line"${gridAttr} x1="${p(b.x, y, b.z + b.h).x.toFixed(1)}" y1="${p(b.x, y, b.z + b.h).y.toFixed(1)}" x2="${p(b.x + b.w, y, b.z + b.h).x.toFixed(1)}" y2="${p(b.x + b.w, y, b.z + b.h).y.toFixed(1)}"/>`);
      }
      for (let i = 1; i < nx; i += 1) {
        const x = b.x + b.w * i / nx;
        lines.push(`<line class="source61-surface-e1-grid-line"${gridAttr} x1="${p(x, b.y + b.d, b.z).x.toFixed(1)}" y1="${p(x, b.y + b.d, b.z).y.toFixed(1)}" x2="${p(x, b.y + b.d, b.z + b.h).x.toFixed(1)}" y2="${p(x, b.y + b.d, b.z + b.h).y.toFixed(1)}"/>`);
      }
      for (let k = 1; k < nz; k += 1) {
        const z = b.z + b.h * k / nz;
        lines.push(`<line class="source61-surface-e1-grid-line"${gridAttr} x1="${p(b.x, b.y + b.d, z).x.toFixed(1)}" y1="${p(b.x, b.y + b.d, z).y.toFixed(1)}" x2="${p(b.x + b.w, b.y + b.d, z).x.toFixed(1)}" y2="${p(b.x + b.w, b.y + b.d, z).y.toFixed(1)}"/>`);
      }
      for (let j = 1; j < ny; j += 1) {
        const y = b.y + b.d * j / ny;
        lines.push(`<line class="source61-surface-e1-grid-line"${gridAttr} x1="${p(b.x + b.w, y, b.z).x.toFixed(1)}" y1="${p(b.x + b.w, y, b.z).y.toFixed(1)}" x2="${p(b.x + b.w, y, b.z + b.h).x.toFixed(1)}" y2="${p(b.x + b.w, y, b.z + b.h).y.toFixed(1)}"/>`);
      }
      for (let k = 1; k < nz; k += 1) {
        const z = b.z + b.h * k / nz;
        lines.push(`<line class="source61-surface-e1-grid-line"${gridAttr} x1="${p(b.x + b.w, b.y, z).x.toFixed(1)}" y1="${p(b.x + b.w, b.y, z).y.toFixed(1)}" x2="${p(b.x + b.w, b.y + b.d, z).x.toFixed(1)}" y2="${p(b.x + b.w, b.y + b.d, z).y.toFixed(1)}"/>`);
      }
    }
    return `<polygon class="${cls}" points="${poly(c)}" data-visual-element="top-face"${shadeAttr(b, "top-face")}/><polygon class="${cls}" points="${poly(f)}" data-visual-element="front-face"${shadeAttr(b, "front-face")}/><polygon class="${cls}" points="${poly(s)}" data-visual-element="side-face"${shadeAttr(b, "side-face")}/>${lines.join("")}`;
  };
  const visibleVoxelFaces = (b, present, ox, oy, sx, sy) => {
    const p = proj(ox, oy, sx);
    const poly = values => values.map(value => `${value.x.toFixed(1)},${value.y.toFixed(1)}`).join(" ");
    const cls = `source61-surface-e1-face ${b.role || "unit-cube"}`;
    const faces = [];
    if (!present.has(key([b.x, b.y, b.z + 1]))) {
      faces.push(`<polygon class="${cls}" points="${poly([p(b.x, b.y, b.z + 1), p(b.x + 1, b.y, b.z + 1), p(b.x + 1, b.y + 1, b.z + 1), p(b.x, b.y + 1, b.z + 1)])}" data-visual-element="top-face"${shadeAttr(b, "top-face")}/>`);
    }
    if (!present.has(key([b.x, b.y + 1, b.z]))) {
      faces.push(`<polygon class="${cls}" points="${poly([p(b.x, b.y + 1, b.z), p(b.x + 1, b.y + 1, b.z), p(b.x + 1, b.y + 1, b.z + 1), p(b.x, b.y + 1, b.z + 1)])}" data-visual-element="front-face"${shadeAttr(b, "front-face")}/>`);
    }
    if (!present.has(key([b.x + 1, b.y, b.z]))) {
      faces.push(`<polygon class="${cls}" points="${poly([p(b.x + 1, b.y, b.z), p(b.x + 1, b.y + 1, b.z), p(b.x + 1, b.y + 1, b.z + 1), p(b.x + 1, b.y, b.z + 1)])}" data-visual-element="side-face"${shadeAttr(b, "side-face")}/>`);
    }
    return faces.join("");
  };
  const fittedProjection = (boxes, width = 640, height = 360, padding = 30) => {
    const ratio = 9 / 14;
    const projected = [];
    for (const b of boxes) {
      for (const x of [b.x, b.x + b.w]) for (const y of [b.y, b.y + b.d]) for (const z of [b.z, b.z + b.h]) {
        projected.push({ x: x - y * DX, y: y * DY - z });
      }
    }
    if (!projected.length) return { sx: 1, sy: ratio, ox: width / 2, oy: height / 2, width, height };
    const minX = Math.min(...projected.map(point => point.x));
    const maxX = Math.max(...projected.map(point => point.x));
    const minY = Math.min(...projected.map(point => point.y));
    const maxY = Math.max(...projected.map(point => point.y));
    const rawWidth = Math.max(1, maxX - minX);
    const rawHeight = Math.max(1, maxY - minY);
    const scale = Math.min((width - padding * 2) / rawWidth, (height - padding * 2) / rawHeight);
    const geometryWidth = rawWidth * scale;
    const geometryHeight = rawHeight * scale;
    return {
      sx: scale,
      sy: scale,
      ox: (width - geometryWidth) / 2 - minX * scale,
      oy: (height - geometryHeight) / 2 - minY * scale,
      width,
      height
    };
  };
  const normalizeBoxes = boxes => {
    const minX = Math.min(...boxes.map(b => b.x));
    const minY = Math.min(...boxes.map(b => b.y));
    const minZ = Math.min(...boxes.map(b => b.z));
    return boxes.map(b => ({ ...b, x: b.x - minX, y: b.y - minY, z: b.z - minZ }));
  };
  const viewDepth = b => (b.x + b.w / 2) + (b.y + b.d / 2) + (b.z + b.h / 2);
  const boxSvg = (boxes, solved, answer, note = "", extra = null) => {
    const normalized = normalizeBoxes(boxes);
    const sorted = [...normalized].sort((a, b) => viewDepth(a) - viewDepth(b));
    const fit = fittedProjection(sorted);
    if (extra?.pad) fit.height += extra.pad;
    const all = sorted.map(b => iso({ ...b, role: `${b.role || "solid"}${solved ? " is-solved" : ""}` }, fit.ox, fit.oy, fit.sx, fit.sy)).join("") + (extra ? extra(proj(fit.ox, fit.oy, fit.sx)) : "");
    return `<svg class="geometry-diagram source61-surface-e1-diagram" viewBox="0 0 ${fit.width.toFixed(1)} ${fit.height.toFixed(1)}" role="img" aria-label="${esc(note || "직육면체 겉넓이 도형")}" data-model="continuous-boxes">${all}</svg>`;
  };
  const voxelSvg = (size, removed, solved, answer, note, options = {}) => {
    const { presentOverride = null, showRemovedShape = true } = options;
    const cells = [];
    const present = presentOverride || [];
    const selected = present.length ? new Set(present.map(key)) : null;
    for (let z = 0; z < size; z += 1) for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
      const cellKey = key([x, y, z]);
      if (selected ? !selected.has(cellKey) : (solved || showRemovedShape) && removed.has(cellKey)) continue;
      const newlyExposed = solved && [...dirs].some(([dx, dy, dz]) => removed.has(key([x + dx, y + dy, z + dz])));
      cells.push(box(x, y, z, 1, 1, 1, `unit-cube${newlyExposed ? " newly-exposed" : ""}`));
    }
    const normalized = cells.sort((a, b) => viewDepth(a) - viewDepth(b));
    const presentCells = new Set(normalized.map(cell => key([cell.x, cell.y, cell.z])));
    const fit = fittedProjection(normalized, 560, 360, 34);
    const all = normalized.map(b => visibleVoxelFaces({ ...b, role: `${b.role}${solved ? " is-solved" : ""}` }, presentCells, fit.ox, fit.oy, fit.sx, fit.sy)).join("");
    return `<svg class="geometry-diagram source61-surface-e1-diagram" viewBox="0 0 ${fit.width.toFixed(1)} ${fit.height.toFixed(1)}" role="img" aria-label="${esc(note)}" data-model="voxel-grid" data-removed="${esc([...removed].join("|"))}">${all}</svg>`;
  };
  // 원본 예제 1-3·Mission 3 〈그림 1〉: 회색 정육면체의 앞·위·오른쪽 면 가운데에 흰 정사각형 구멍이 있고, 구멍 안으로 안쪽 벽이 보인다.
  // 예제 1-3은 원본처럼 모서리 9cm와 구멍 3cm를 점선 호로 적고, Mission 3은 〈그림 2〉(앞에서 본 모양)에 400cm·100cm를 적는다.
  const tunnelBody = (P, side, hole, solved) => {
    const start = (side - hole) / 2, end = start + hole;
    const pts = values => values.map(value => `${value.x.toFixed(1)},${value.y.toFixed(1)}`).join(" ");
    const face = (name, list) => `<polygon class="source61-surface-e1-tunnel-face ${name}" points="${pts(list)}" style="fill:${SHADE.gray[`${name === "side" ? "side" : name}-face`]};stroke:#222;stroke-width:1.3"/>`;
    const outer = `${face("front", [P(0, side, 0), P(side, side, 0), P(side, side, side), P(0, side, side)])}${face("top", [P(0, 0, side), P(side, 0, side), P(side, side, side), P(0, side, side)])}${face("side", [P(side, 0, 0), P(side, side, 0), P(side, side, side), P(side, 0, side)])}`;
    const holeStyle = solved ? "" : ` style="fill:#fff;stroke:#222;stroke-width:1.2"`;
    const holePoly = (name, list) => `<polygon class="source61-surface-e1-hole ${solved ? "is-solved" : ""}" points="${pts(list)}" data-visual-element="${name}-center-hole"${holeStyle}/>`;
    const front = [P(start, side, start), P(end, side, start), P(end, side, end), P(start, side, end)];
    const top = [P(start, start, side), P(end, start, side), P(end, end, side), P(start, end, side)];
    const right = [P(side, start, start), P(side, end, start), P(side, end, end), P(side, start, end)];
    const wall = (list, fill) => solved ? "" : `<polygon points="${pts(list)}" style="fill:${fill};stroke:#222;stroke-width:.8"/>`;
    const exit = P(end, side, start + hole * DY / DX);
    const walls = `${wall([front[0], front[3], front[2], exit], "#c4c4c4")}${wall([top[0], top[3], { x: top[0].x, y: top[3].y }], "#c4c4c4")}${wall([right[1], right[0], { x: right[1].x, y: right[0].y }], "#dcdcdc")}`;
    return { markup: `${outer}${holePoly("front", front)}${holePoly("top", top)}${holePoly("side", right)}${walls}`, start, end };
  };
  const tunnelSvg = (side, hole, solved, answer, note, mode = "example") => {
    if (mode === "mission") {
      const s1 = 96 / side, P = proj(24 + side * DX * s1, 14 + side * s1, s1);
      const body = tunnelBody(P, side, hole, solved);
      const bottom = 14 + side * s1 + side * DY * s1;
      const left2 = 24 + side * s1 + side * DX * s1 + 78, top2 = bottom - side * s1, size = side * s1;
      const q = v => left2 + v * s1, r = v => bottom - v * s1;
      const st = (side - hole) / 2, en = st + hole;
      const view = `<rect x="${left2.toFixed(1)}" y="${top2.toFixed(1)}" width="${size.toFixed(1)}" height="${size.toFixed(1)}" style="fill:#fff;stroke:#222;stroke-width:1.3" data-visual-element="front-view"/><rect x="${q(st).toFixed(1)}" y="${r(en).toFixed(1)}" width="${(hole * s1).toFixed(1)}" height="${(hole * s1).toFixed(1)}" style="fill:#fff;stroke:#222;stroke-width:1.2"/>`
        + `${arcLabel({ x: left2, y: bottom }, { x: left2, y: top2 }, `${side} cm`, 1)}${arcLabel({ x: left2, y: bottom }, { x: q(side), y: bottom }, `${side} cm`, -1)}${arcLabel({ x: q(en), y: r(st) }, { x: q(en), y: r(en) }, `${hole} cm`, -1, 4)}${arcLabel({ x: q(st), y: r(st) }, { x: q(en), y: r(st) }, `${hole} cm`, -1, 4)}`;
      const captions = `${txt(24 + side * s1 * .62, bottom + 48, "〈그림 1〉")}${txt(left2 + size / 2, bottom + 48, "〈그림 2〉")}`;
      return `<svg class="geometry-diagram source61-surface-e1-diagram source61-surface-e1-tunnel" viewBox="0 0 ${(left2 + size + 70).toFixed(1)} ${(bottom + 58).toFixed(1)}" role="img" aria-label="${esc(note)}" data-model="continuous-centered-three-tunnels" data-side="${side}" data-hole="${hole}">${body.markup}${view}${captions}</svg>`;
    }
    const s1 = 150 / side, left = 66, P = proj(left + side * DX * s1, 14 + side * s1, s1);
    const body = tunnelBody(P, side, hole, solved);
    const labels = `${arcLabel(P(0, side, 0), P(0, side, side), `${side}cm`, 1)}${arcLabel(P(0, side, 0), P(side, side, 0), `${side}cm`, -1)}${arcLabel(P(body.start, side, body.start), P(body.start, side, body.end), `${hole}cm`, 1, 4)}${arcLabel(P(body.start, side, body.start), P(body.end, side, body.start), `${hole}cm`, -1, 4)}`;
    const height = 14 + side * s1 + side * DY * s1 + 34;
    return `<svg class="geometry-diagram source61-surface-e1-diagram source61-surface-e1-tunnel" viewBox="0 0 ${(left + side * s1 + side * DX * s1 + 16).toFixed(1)} ${height.toFixed(1)}" role="img" aria-label="${esc(note)}" data-model="continuous-centered-three-tunnels" data-side="${side}" data-hole="${hole}">${body.markup}${labels}</svg>`;
  };
  const layerMapSvg = (cells, note, size = 3) => {
    const present = new Set(cells.map(key));
    if (size !== 3) {
      // 4층·5층 지도: 아래층부터 1층, 2층 … 으로 적습니다. 5층은 한 줄에 3개, 다음 줄에 2개를 놓습니다.
      const cell = size === 4 ? 26 : 28;
      const perRow = size === 4 ? 4 : 3;
      const gap = size === 4 ? 36 : 40;
      const mapSize = cell * size;
      const rowHeight = mapSize + 58;
      const rows = Math.ceil(size / perRow);
      const width = 594;
      const height = 48 + rows * rowHeight - 46;
      const parts = [];
      for (let z = 0; z < size; z += 1) {
        const row = Math.floor(z / perRow);
        const inRow = Math.min(perRow, size - row * perRow);
        const left = (width - (inRow * mapSize + (inRow - 1) * gap)) / 2 + (z % perRow) * (mapSize + gap);
        const top = 48 + row * rowHeight;
        parts.push(`<text class="source61-surface-e1-layer-label" x="${left + mapSize / 2}" y="${top - 18}" text-anchor="middle">${z + 1}층${z === 0 ? "(아래)" : z === size - 1 ? "(위)" : ""}</text>`);
        for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
          parts.push(`<rect class="source61-surface-e1-layer-cell${present.has(key([x, y, z])) ? " is-present" : ""}" x="${left + x * cell}" y="${top + y * cell}" width="${cell}" height="${cell}"/>`);
        }
      }
      return `<svg class="geometry-diagram source61-surface-e1-diagram source61-surface-e1-layer-map" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(note)}" data-model="${size === 4 ? "four" : "five"}-layer-map">${parts.join("")}</svg>`;
    }
    const cell = 34;
    const starts = [42, 246, 450];
    const labels = ["아래층", "가운데층", "위층"];
    const body = [];
    for (let z = 0; z < 3; z += 1) {
      body.push(`<text class="source61-surface-e1-layer-label" x="${starts[z] + cell * 1.5}" y="30" text-anchor="middle">${labels[z]}</text>`);
      for (let y = 0; y < 3; y += 1) for (let x = 0; x < 3; x += 1) {
        body.push(`<rect class="source61-surface-e1-layer-cell${present.has(key([x, y, z])) ? " is-present" : ""}" x="${starts[z] + x * cell}" y="${48 + y * cell}" width="${cell}" height="${cell}"/>`);
      }
    }
    return `<svg class="geometry-diagram source61-surface-e1-diagram source61-surface-e1-layer-map" viewBox="0 0 594 178" role="img" aria-label="${esc(note)}" data-model="three-layer-map">${body.join("")}</svg>`;
  };
  const comparisonVoxelSvg = (groups, solved, answer, note) => {
    const render = (cells, ox, label) => {
      const boxes = cells.map(([x, y, z]) => box(x, y, z, 1, 1, 1, `unit-cube${solved ? " is-solved" : ""}`));
      const sorted = boxes.sort((a, b) => viewDepth(a) - viewDepth(b));
      const present = new Set(sorted.map(cell => key([cell.x, cell.y, cell.z])));
      return `<text class="source61-surface-e1-label" x="${ox}" y="35" text-anchor="middle">${esc(label)}</text>${sorted.map(b => visibleVoxelFaces(b, present, ox - (Math.max(...cells.map(cell => cell[0])) + 1) * 11, 250, 22, 22)).join("")}`;
    };
    const body = render(groups[0].cells, 175, groups[0].label) + render(groups[1].cells, 465, groups[1].label);
    return `<svg class="geometry-diagram source61-surface-e1-diagram" viewBox="0 0 640 320" role="img" aria-label="${esc(note)}" data-model="voxel-comparison">${body}</svg>`;
  };
  const looseCubesSvg = (count, note) => {
    const cubes = Array.from({ length: count }, (_, index) => {
      const column = index % 4;
      const row = Math.floor(index / 4);
      return iso({ ...box(0, 0, 0, 1, 1, 1, "unit-cube"), shade: "dark" }, 95 + column * 140, 112 + row * 112, 58, 58);
    }).join("");
    return `<svg class="geometry-diagram source61-surface-e1-diagram" viewBox="0 0 640 250" role="img" aria-label="${esc(note)}" data-model="loose-cubes">${cubes}</svg>`;
  };
  const separateCubeSizesSvg = (scale, note) => boxSvg([
    box(0, 0, 0, scale, scale, scale, "small"),
    box(3 * scale, 0, 0, 2 * scale, 2 * scale, 2 * scale, "middle"),
    box(8 * scale, 0, 0, 3 * scale, 3 * scale, 3 * scale, "large")
  ].map(item => ({ ...item, shade: "gray" })), false, "", note);
  // 원본 예제 1-2·Mission 2처럼 간격 길이를 적는다: 예제는 간격 바로 위 정육면체 앞면에, Mission은 아래층 간격 아래에 적는다.
  // 그림이 640 너비 좌표계를 한 단 크기로 줄여 보이므로 글자 크기를 그만큼 키운다(size).
  const gapLabels = (p, below, size) => Object.assign(P => {
    const s = p.side, g = p.lowerGap, m = p.middleGap;
    const lower = [s + g / 2, 2 * s + 1.5 * g].map(x => {
      const q = below ? P(x, s, 0) : P(x, s, s * 1.3);
      return txt(q.x, q.y + (below ? size * 1.15 : size * .35), `${g}cm`, "middle", size);
    }).join("");
    const q = P((s + g) / 2 + s + m / 2, s, 2 * s + s * .3);
    return lower + txt(q.x, q.y + size * .35, `${m}cm`, "middle", size);
  }, { pad: below ? size * 1.4 : 0 });
  const result = (prompt, answer, solution, answerVisual, sourceItemId, poolIndex, verifiedVariantCount = 3, meta = {}) => ({ prompt, answer: String(answer), solution, answerVisual, generationMode: "fixed-verified-pool", verifiedPoolIndex: poolIndex, verifiedVariantCount, sourceItemId, ...meta });

  const generateOne = (kind, p, solved, poolIndex) => {
    if (kind === "exploration") {
      const size = Array.isArray(p) ? 3 : p.size;
      const cells = Array.isArray(p) ? p : p.cells;
      const total = size ** 3;
      const kept = cells.length;
      const remaining = new Set(cells.map(key));
      const removed = new Set();
      for (let z = 0; z < size; z += 1) for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) if (!remaining.has(key([x, y, z]))) removed.add(key([x, y, z]));
      // 생성 시 검산: 남은 칸의 겉넓이가 처음과 같고, 모든 칸에 이웃이 있으며, 한 개 적게 남기면 처음 겉넓이에 닿을 수 없어야 한다.
      const contacts = (6 * kept - surfaceSet(cells)) / 2;
      const fewer = kept - 1;
      const fewerContacts = Math.ceil(fewer / 2);
      const fewerMax = 6 * fewer - 2 * fewerContacts;
      if (remaining.size !== kept || cells.some(c => c.some(v => v < 0 || v >= size)) || surfaceSet(cells) !== 6 * size * size
        || cells.some(([x, y, z]) => !dirs.some(([dx, dy, dz]) => remaining.has(key([x + dx, y + dy, z + dz])))) || fewerMax >= 6 * size * size) {
        throw new Error(`6-1 겉넓이 개념탐구 고정 문항 ${poolIndex + 1}의 남은 정육면체 검산이 맞지 않습니다.`);
      }
      const answer = `${total - kept}개`;
      const visual = solved
        ? `<div class="source61-surface-e1-answer">${voxelSvg(size, removed, true, answer, `작은 정육면체 ${kept}개가 남은 한 가지 방법`, { presentOverride: cells })}${layerMapSvg(cells, `남은 작은 정육면체 ${kept}개의 층별 위치`, size)}</div>`
        : sized(voxelSvg(size, new Set(), false, answer, `작은 정육면체 ${total}개로 만든 ${size}×${size}×${size} 정육면체`).replace(/(<svg[^>]*>)/, '$1<style>.source61-surface-e1-face{fill:#fff!important;stroke:#222!important;stroke-width:1!important}</style>'), 230);
      return { answer, visual, prompt: `오른쪽 그림과 같이 크기가 같은 작은 정육면체 ${total}개로 만든 큰 정육면체에서 작은 정육면체 ㉠개를 덜어내어 새로운 도형을 만들었습니다. 새로 만든 도형의 겉넓이가 처음 정육면체의 겉넓이와 같을 때, ㉠은 최대 얼마입니까? (단, 남은 작은 정육면체들은 적어도 한 면이 이웃한 정육면체와 붙어 있습니다.) ${visual}`, solution: `${fewer}개를 남기면 모든 정육면체에 이웃이 있어야 하므로 맞닿은 면이 적어도 ${fewerContacts}곳입니다. 이때 겉넓이는 많아도 6×${fewer}-2×${fewerContacts}=${fewerMax}cm²이고, 더 적게 남기면 ${fewerMax}cm²보다 커질 수 없습니다. 답 그림처럼 ${kept}개를 남기면 맞닿은 면이 ${contacts}곳이고 겉넓이는 6×${kept}-2×${contacts}=${6 * kept - 2 * contacts}cm²입니다. 따라서 최대 ${total}-${kept}=${answer}를 덜어 낼 수 있습니다.` };
    }
    if (kind === "example-1") {
      const s = p.scale;
      const maxBoxes = [box(0, 0, 0, s, s, s, "small"), box(-2 * s, -s, -s, 2 * s, 2 * s, 2 * s, "middle"), box(0, -2 * s, s, 3 * s, 3 * s, 3 * s, "large")];
      const minBoxes = [box(0, 0, 0, s, s, s, "small"), box(-2 * s, -s, -s, 2 * s, 2 * s, 2 * s, "middle"), box(-2 * s, -2 * s, s, 3 * s, 3 * s, 3 * s, "large")];
      const max = boxesSurface(maxBoxes).surface;
      const min = boxesSurface(minBoxes).surface;
      const answer = `최대 ${num(max)}cm², 최소 ${num(min)}cm²`;
      const visual = solved
        ? `<div class="source61-surface-e1-comparison"><div><strong>가장 큰 경우</strong>${boxSvg(maxBoxes, true, `${num(max)}cm²`, "가장 큰 겉넓이가 되는 배치")}</div><div><strong>가장 작은 경우</strong>${boxSvg(minBoxes, true, `${num(min)}cm²`, "가장 작은 겉넓이가 되는 배치")}</div></div>`
        : sized(separateCubeSizesSvg(s, "서로 붙이기 전의 크기가 다른 정육면체 세 개"), 300);
      return { answer, visual, prompt: `오른쪽 그림과 같이 한 모서리의 길이가 ${s}cm, ${2 * s}cm, ${3 * s}cm인 정육면체가 각각 1개씩 있습니다. 3개의 정육면체를 면과 면이 맞닿도록 하여 새로운 입체도형을 만들었을 때, 겉넓이가 가장 큰 경우와 가장 작은 경우를 각각 구하세요. ${visual}`, solution: `겉넓이의 합에서 맞닿은 면을 두 번씩 뺍니다. 가장 큰 경우는 넓이가 ${s * s}cm²인 면 2곳만 맞닿습니다. 가장 작은 경우는 넓이가 ${4 * s * s}cm²인 면 1곳과 넓이가 ${s * s}cm²인 면 2곳이 맞닿습니다. ${answer}입니다.` };
    }
    if (kind === "example-2") {
      const boxes = triangularBoxes(p.side, p.lowerGap, p.middleGap);
      const surface = boxesSurface(boxes).surface;
      const answer = `${num(surface)}cm²`;
      const visual = solved ? boxSvg(boxes, solved, answer, "간격이 있는 정육면체 여섯 개") : sized(boxSvg(boxes, solved, answer, "간격이 있는 정육면체 여섯 개", gapLabels(p, false, 34)), 280);
      return { answer, visual, prompt: `한 변의 길이가 ${p.side}cm인 정육면체 6개를 오른쪽 그림과 같이 쌓았을 때, 겉넓이를 구하세요. ${visual}`, solution: `정육면체 6개를 따로 놓았을 때의 겉넓이에서 서로 맞닿은 부분을 두 번씩 뺍니다. 아래층과 가운데층은 4곳, 가운데층과 위층은 2곳이 맞닿고, 맞닿은 넓이의 합은 ${boxesSurface(boxes).contacts}cm²입니다. 따라서 겉넓이는 ${answer}입니다.` };
    }
    if (kind === "example-3") {
      const unit = p.side / 3;
      const area = 6 * p.side * p.side + 12 * p.side * unit - 18 * unit * unit;
      const answer = `${num(area)}cm²`;
      const visual = tunnelSvg(p.side, unit, solved, answer, `${p.side}cm 정육면체의 각 면 중심을 세 방향으로 관통한 ${unit}cm 정사각형 구멍`);
      if (!solved) return { answer, visual: sized(visual, 280), prompt: `오른쪽 입체도형은 한 모서리의 길이가 ${p.side}cm인 정육면체 모양에서 그림과 같이 한 변이 ${unit}cm인 정사각형 모양의 굴이 각 면의 중앙을 관통하도록 파 놓은 것입니다. 이 입체도형의 겉넓이를 구하세요. ${sized(visual, 280)}` };
      return { answer, visual, prompt: `오른쪽 입체도형은 한 모서리의 길이가 ${p.side}cm인 정육면체 모양에서 그림과 같이 한 변이 ${unit}cm인 정사각형 모양의 굴이 각 면의 중앙을 관통하도록 파 놓은 것입니다. 이 입체도형의 겉넓이를 구하세요. ${visual}`, solution: `바깥쪽 여섯 면에서 구멍 6개의 넓이를 빼고, 세 구멍의 안쪽 벽 넓이를 더합니다. 세 구멍이 가운데에서 겹치는 부분은 한 번만 세어 정리하면 6×${p.side}²+12×${p.side}×${unit}-18×${unit}²=${answer}입니다.` };
    }
    if (kind === "example-4") {
      const ratio = (p.nx + p.ny + p.nz) / 3;
      const answer = `${ratio}배`;
      // 원본 예제 1-4: 옅은 회색 정육면체에 나눈 선을 점선으로 그린다.
      const visual = solved ? boxSvg([box(0, 0, 0, p.side, p.side, p.side, "partitioned-solid", [p.nx, p.ny, p.nz])], solved, answer, `정육면체를 ${p.nx}·${p.ny}·${p.nz}칸으로 나눈 모습`)
        : sized(boxSvg([{ ...box(0, 0, 0, p.side, p.side, p.side, "partitioned-solid", [p.nx, p.ny, p.nz]), shade: "light", gridStyle: "stroke:#333;stroke-width:1;stroke-dasharray:3 3" }], solved, answer, `정육면체를 ${p.nx}·${p.ny}·${p.nz}칸으로 나눈 모습`), 210);
      return { answer, visual, prompt: `오른쪽과 같은 정육면체 모양의 나무토막을 가로로 ${p.nx}등분, 세로로 ${p.ny}등분, 높이로 ${p.nz}등분하여 쪼개서 생기는 작은 직육면체들의 겉넓이의 합은 처음 정육면체의 겉넓이의 몇 배입니까? ${visual}`, solution: `가로·세로·높이 방향으로 생기는 면을 각각 세면, 작은 직육면체들의 겉넓이 합과 처음 겉넓이의 비는 (${p.nx}+${p.ny}+${p.nz})÷3=${ratio}입니다. 따라서 ${answer}입니다.` };
    }
    if (kind === "mission-1") {
      const maxCells = p.maxCells;
      const minCells = p.minCells;
      const edge = p.edge || 1;
      const faceArea = edge * edge;
      const max = surfaceSet(maxCells) * faceArea;
      const min = surfaceSet(minCells) * faceArea;
      const answer = `최대 ${max}, 최소 ${min}`;
      const visual = solved
        ? comparisonVoxelSvg([{ cells: maxCells, label: "가장 큰 경우" }, { cells: minCells, label: "가장 작은 경우" }], true, answer, "정육면체 8개를 붙여 만든 가장 큰 경우와 가장 작은 경우")
        : sized(looseCubesSvg(8, "서로 붙이기 전의 쌓기나무 8개"), 320);
      const solution = edge === 1
        ? `가장 큰 경우는 8개를 한 줄로 붙여 맞닿은 면이 7개라서 48-2×7=34cm²입니다. 가장 작은 경우는 2×2×2 정육면체라서 24cm²입니다. ${answer}cm²입니다.`
        : `쌓기나무 한 면의 넓이는 ${edge}×${edge}=${faceArea}cm²입니다. 가장 큰 경우는 8개를 한 줄로 붙여 맞닿은 면이 7개라서 겉면은 48-2×7=34개이고 겉넓이는 34×${faceArea}=${max}cm²입니다. 가장 작은 경우는 2×2×2 정육면체 모양이라서 겉면은 24개이고 겉넓이는 24×${faceArea}=${min}cm²입니다. ${answer}cm²입니다.`;
      return { answer, visual, prompt: `한 모서리의 길이가 ${edge}cm인 쌓기나무 8개를 모두 사용하여 만든 도형 중에서 겉넓이가 가장 큰 경우와 가장 작은 경우를 각각 구하세요. (단, 면과 면은 맞닿아야 합니다.) ${visual}`, solution };
    }
    if (kind === "mission-2") {
      const boxes = triangularBoxes(p.side, p.lowerGap, p.middleGap);
      const surface = boxesSurface(boxes).surface;
      const answer = `${num(surface)}cm²`;
      const visual = solved ? boxSvg(boxes, solved, answer, "간격과 부분 접촉이 있는 정육면체 여섯 개") : sized(boxSvg(boxes.map(item => ({ ...item, shade: "gray" })), solved, answer, "간격과 부분 접촉이 있는 정육면체 여섯 개", gapLabels(p, true, 32)), 300);
      return { answer, visual, prompt: `한 모서리의 길이가 ${p.side}cm인 정육면체를 다음 그림과 같이 쌓았을 때, 겉넓이는 몇 cm²입니까? ${visual}`, solution: `아래층과 가운데층이 맞닿은 넓이는 4×((${p.side}-${p.lowerGap})÷2×${p.side})cm²이고, 가운데층과 위층이 맞닿은 넓이는 2×(((${p.side}-${p.middleGap})÷2)×${p.side})cm²입니다. 정육면체 6개의 겉넓이에서 이 넓이를 두 번씩 빼면 ${answer}입니다.` };
    }
    if (kind === "mission-3") {
      const hole = p.side / 4;
      const area = 6 * p.side * p.side + 12 * p.side * hole - 18 * hole * hole;
      const answer = `${num(area)}cm²`;
      const visual = solved ? tunnelSvg(p.side, hole, solved, answer, `${p.side}cm 정육면체의 각 면 중심을 세 방향으로 관통한 ${hole}cm 정사각형 구멍`) : sized(tunnelSvg(p.side, hole, solved, answer, `${p.side}cm 정육면체의 각 면 중심을 세 방향으로 관통한 ${hole}cm 정사각형 구멍`, "mission"), 400);
      return { answer, visual, prompt: `〈그림 1〉은 정육면체의 각 면에 수직으로 사각기둥 모양의 구멍을 뚫은 입체도형이고 〈그림 2〉는 구멍 뚫린 정육면체의 여섯 면을 정면에서 보고 나타낸 것입니다. 〈그림 1〉의 입체도형의 겉넓이는 몇 cm²입니까? ${visual}`, solution: `바깥쪽 여섯 면에서 구멍 6개의 넓이를 빼고, 세 구멍의 안쪽 벽 넓이를 더합니다. 세 구멍이 가운데에서 겹치는 부분은 한 번만 세어 정리하면 6×${p.side}²+12×${p.side}×${hole}-18×${hole}²=${answer}입니다.` };
    }
    if (kind === "mission-4") {
      const unitRemoved = [];
      for (let z = 0; z < 3; z += 1) { unitRemoved.push([1, 0, z], [2, 2, z]); }
      const answer = `${num(surfaceCells(3, unitRemoved) * p.unit * p.unit)}cm²`;
      const visual = voxelSvg(3, new Set(unitRemoved.map(key)), solved, answer, `한 변 ${p.unit}cm 단위 3×3×3 정육면체에서 두 기둥을 제거한 모습`);
      return { answer, visual, prompt: `한 모서리의 길이가 ${3 * p.unit}cm인 정육면체에서 가로·세로 ${p.unit}cm, 높이 ${3 * p.unit}cm인 직육면체 모양 기둥 2개를 그림과 같이 잘라 냈습니다. 겉넓이를 구하세요. ${visual}`, solution: `앞면 가운데와 오른쪽 뒤에서 기둥 모양으로 잘라 낸 뒤, 바깥으로 드러난 작은 정사각형을 세면 56개입니다. 작은 정사각형 한 개의 넓이는 ${p.unit}×${p.unit}cm²이므로 56×${p.unit}²=${answer}입니다.` };
    }
    if (kind === "mission-5") {
      const removed = new Set(p.removed.map(key));
      const answer = `${num(surfaceCells(4, [...removed]) * p.unit * p.unit)}cm²`;
      const visual = voxelSvg(4, removed, solved, answer, "색칠한 쌓기나무 8개를 뺀 입체");
      return { answer, visual, prompt: `한 모서리의 길이가 ${p.unit}cm인 정육면체 모양 쌓기나무를 4×4×4로 쌓은 뒤, 그림과 같이 쌓기나무 8개를 빼냈습니다. 남은 입체의 겉넓이를 구하세요. ${visual}`, solution: `그림과 같이 8개를 빼낸 뒤 바깥으로 드러난 작은 정사각형을 모두 세면 ${surfaceCells(4, [...removed])}개입니다. 작은 정사각형 한 개의 넓이는 ${p.unit}×${p.unit}=${p.unit * p.unit}cm²이므로 ${answer}입니다.` };
    }
    const original = 2 * (p.w * p.d + p.d * p.h + p.w * p.h);
    const pieces = 18 * 6 * p.unit * p.unit;
    const answer = fractionText(pieces, original) + "배";
    const cuboid = box(0, 0, 0, p.w, p.d, p.h, "partitioned-cuboid", [p.w / p.unit, p.d / p.unit, p.h / p.unit]);
    const visual = solved ? boxSvg([cuboid], solved, answer, `${p.w}×${p.d}×${p.h} 직육면체를 18개 정육면체로 나눈 모습`) : sized(boxSvg([{ ...cuboid, shade: "gray" }], solved, answer, `${p.w}×${p.d}×${p.h} 직육면체를 18개 정육면체로 나눈 모습`), 190);
    // 원문(인쇄 55쪽 Mission 6)은 작은 정육면체의 한 모서리를 주지 않으므로 풀이에서 그림의 칸 수로 구합니다.
    return { answer, visual, prompt: `다음 그림은 가로, 세로, 높이가 각각 ${p.w}cm, ${p.d}cm, ${p.h}cm인 직육면체를 쪼개어 18개의 작은 정육면체들로 나눈 것입니다. 이때, 정육면체들의 겉넓이의 합은 처음 직육면체의 겉넓이의 몇 배입니까? ${visual}`, solution: `그림에서 가로, 세로, 높이는 각각 ${p.w / p.unit}칸, ${p.d / p.unit}칸, ${p.h / p.unit}칸으로 나누어져 있으므로 작은 정육면체의 한 모서리는 ${p.w}÷${p.w / p.unit}=${p.unit}cm입니다. 작은 정육면체 겉넓이의 합은 18×6×${p.unit}×${p.unit}=${pieces}cm², 처음 직육면체의 겉넓이는 (${p.w}×${p.d}+${p.d}×${p.h}+${p.w}×${p.h})×2=${original}cm²입니다. 따라서 ${pieces}÷${original}=${fractionText(pieces, original)}배입니다.` };
  };

  const pools = {
    exploration: explorationPools,
    "example-1": [{ scale: 1 }, { scale: 2 }, { scale: 3 }],
    "example-2": [{ side: 3, lowerGap: 2, middleGap: 2 }, { side: 4, lowerGap: 2, middleGap: 3 }, { side: 5, lowerGap: 3, middleGap: 3 }],
    "example-3": [{ side: 9 }, { side: 12 }, { side: 15 }],
    "example-4": [{ side: 12, nx: 4, ny: 3, nz: 5 }, { side: 24, nx: 3, ny: 4, nz: 8 }, { side: 42, nx: 5, ny: 6, nz: 7 }],
    "mission-1": mission1Pools,
    "mission-2": [{ side: 8, lowerGap: 5, middleGap: 6 }, { side: 10, lowerGap: 6, middleGap: 7 }, { side: 12, lowerGap: 7, middleGap: 8 }],
    "mission-3": [{ side: 400 }, { side: 500 }, { side: 600 }],
    "mission-4": [{ unit: 4 }, { unit: 5 }, { unit: 6 }],
    "mission-5": mission5Pools.map(removed => ({ removed, unit: 2 })),
    "mission-6": [{ w: 6, d: 4, h: 6, unit: 2 }, { w: 9, d: 6, h: 9, unit: 3 }, { w: 12, d: 8, h: 12, unit: 4 }]
  };

  const originalKey = api.generatorKey;
  const originalGenerate = api.generate;
  api.generatorKey = type => type?.generatorKey === "sourceGrade6SurfaceE1" ? "sourceGrade6SurfaceE1" : originalKey(type);
  api.generate = (type, levelRank, difficultyOffset, seed, variant = 0) => {
    if (type?.generatorKey !== "sourceGrade6SurfaceE1") return originalGenerate(type, levelRank, difficultyOffset, seed, variant);
    const resolvedVariant = Number.isInteger(variant) ? variant : (Number.isInteger(type?.variant) ? type.variant : 0);
    const kind = ids.indexOf(type.sourceItemId) === 0 ? "exploration" : type.sourceItemId.match(/e1-(example|mission)-(\d+)/)?.[1] ? `${type.sourceItemId.match(/e1-(example|mission)-(\d+)/)[1]}-${type.sourceItemId.match(/e1-(example|mission)-(\d+)/)[2]}` : "exploration";
    const poolIndex = Math.max(0, Math.min(2, resolvedVariant % 3));
    const data = pools[kind][poolIndex];
    const problem = generateOne(kind, data, false, poolIndex);
    const answer = generateOne(kind, data, true, poolIndex);
    const meta = kind === "mission-5" ? {
      coordinatePoolMode: "verified-alternative-coordinate-pool",
      reviewEvidence: "원본 그림의 제거 좌표는 확정하지 못했으므로, 원문 유형을 보존한 명시적 대체 좌표 풀이다. 3개 풀 모두 102개 노출면으로 독립 검산했다."
    } : {};
    return { ...result(problem.prompt, answer.answer, answer.solution, answer.visual, type.sourceItemId, poolIndex, 3, meta), generator: "sourceGrade6SurfaceE1" };
  };
})();
