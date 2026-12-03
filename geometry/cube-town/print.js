import { levels as countLevels } from "../games/count-heights/levels.js";
import { COPY_BUILD_LEVELS } from "../data/copy-build-levels.js";
import { levels as viewLevels } from "../games/three-views/levels.js";
import { countLayers, topPlacesVisible } from "./count-print-model.js";
import { levels as minmaxLevels } from "../games/minmax/levels.js?v=minmax-1";
import { renderMinmaxPages } from "./minmax-print.js?v=minmax-print-20261203b";

const $ = (selector) => document.querySelector(selector);
const GAME_COPY_WOOD = "copy-wood";
const GAME_COPY_COLOR = "copy-color";
// 원목 관찰과 컬러 색칠을 한 권에 섞는 모드. 지오메트리 랩의 "똑같이 쌓기"
// 카드가 난이도 중을 고르면 이 모드로 딥링크한다 — 두 풀은 같은 커리큘럼을
// 앞뒤로 나눈 절반이라(COPY_BUILD_LEVELS의 0~4 / 5~9), 아이에게는 "본 모양을
// 그대로 옮긴다"는 하나의 공부다. 카드를 둘로 갈라 두면 같은 공부를 두 번
// 고르게 된다.
const GAME_COPY_MIXED = "copy-mixed";
const GAME_COUNT = "count-heights";
const GAME_VIEWS = "three-views";
const GAME_MINMAX = "minmax";

// 섞기 모드에서 한 문제를 컬러로 낼지 원목으로 낼지는 문제 자신이 들고 다닌다.
// 인쇄 직전에 다시 정하면 같은 화면에서 인쇄를 두 번 눌렀을 때 색/원목 배치가
// 달라져, 미리 보고 고른 것과 다른 학습지가 나온다.
const COPY_MODE_KEY = "__copyColor";

function isCopyGame(game) {
  return game === GAME_COPY_WOOD || game === GAME_COPY_COLOR || game === GAME_COPY_MIXED;
}

// 섞기 모드에서만 문제별 표시를 따르고, 나머지는 게임이 곧 표시 방식이다.
function copyIsColor(game, problem) {
  if (game === GAME_COPY_MIXED) return Boolean(problem && problem[COPY_MODE_KEY]);
  return game === GAME_COPY_COLOR;
}

let selectedProblems = [];

// 표지 테마 — 지오메트리 랩의 학습지 표지와 같은 개념을 쓴다. "쌓기를 옮겨
// 적는 공부"(copy 2종 · 개수 세기)는 원목 앰버, "보고 알아내는 공부"(여러
// 방향에서 본 모양)는 블루. 색은 포인트로만 쓰므로 흑백 인쇄에서도 표지의
// 짜임(테두리 · 구분선 · 캐릭터 실루엣)은 그대로 성립한다.
//
// 캐릭터는 world-map/assets/geometry-characters.png 한 장을 3x3 스프라이트로
// 잘라 쓴다. 칸 이름은 worksheet/styles.css의 .gw-char-* 와 같은 규칙이다.
const COVER_THEMES = {
  stack: { accent: "#b0741c", chars: ["gw-char-cubie", "gw-char-box"] },
  view: { accent: "#1e6f9e", chars: ["gw-char-protractor", "gw-char-sphere"] }
};

const GAME_COPY = {
  [GAME_MINMAX]: { title: "세 방향으로 찾는 최대·최소", cover: "세 방향으로 찾는<br />최대·최소", subtitle: "세 방향 그림을 살펴보고,<br />가능한 쌓기나무 개수를 찾아보세요.", instruction: "세 방향 모양이 같아지도록 기둥 높이를 정해 보세요.", theme: "stack" },
  [GAME_COPY_WOOD]: {
    title: "똑같이 쌓기 · 원목 관찰",
    cover: "똑같이 쌓기<br />원목 관찰",
    subtitle: "입체 모양을 살펴보고,<br />각 자리의 높이를 기록해 보세요.",
    instruction: "문제 모양을 보고, 위에서 본 바닥판의 각 칸에 쌓기나무 높이를 써 보세요.",
    theme: "stack"
  },
  [GAME_COPY_COLOR]: {
    title: "똑같이 쌓기 · 컬러 색칠",
    cover: "똑같이 쌓기<br />컬러 색칠",
    subtitle: "색과 위치를 자세히 살펴보고,<br />같은 모양에 똑같이 색칠해 보세요.",
    instruction: "왼쪽의 색깔 쌓기나무를 보고, 오른쪽의 같은 모양에 위치와 색을 똑같이 칠하세요.",
    theme: "stack"
  },
  [GAME_COPY_MIXED]: {
    title: "똑같이 쌓기",
    cover: "똑같이 쌓기",
    subtitle: "모양과 색을 자세히 살펴보고,<br />본 그대로 옮겨 보세요.",
    instruction: "원목 문제는 위에서 본 칸에 높이를 쓰고, 색깔 문제는 오른쪽 모양에 똑같이 색칠하세요.",
    theme: "stack"
  },
  [GAME_COUNT]: {
    title: "쌓기나무 개수 세기",
    cover: "쌓기나무<br />개수 세기",
    subtitle: "기둥과 층을 나누어 세고,<br />전체 개수를 구해 보세요.",
    instruction: "기둥 위에 수를 쓰거나 층별 그림의 개수를 세어, 전체 쌓기나무 수를 구하세요.",
    theme: "stack"
  },
  [GAME_VIEWS]: {
    title: "여러 방향에서 본 모양",
    cover: "여러 방향에서<br />본 모양",
    subtitle: "쌓기나무를 앞, 옆, 위에서 본 모양을<br />색칠해 보세요.",
    instruction: "쌓기나무를 앞, 옆, 위에서 본 모양을 각각 색칠해 보세요.",
    theme: "view"
  }
};

const CUBE_COLORS = {
  cube: ["#f3d59b", "#d2a55e", "#bd8745"],
  green: ["#a8c989", "#759d60", "#5b7d48"],
  blue: ["#9bbbd4", "#628ba9", "#4c6f8b"],
  yellow: ["#f7d86f", "#d6aa32", "#b88720"],
  rose: ["#efa49a", "#c97067", "#a9514a"],
  blank: ["#ffffff", "#e9eceb", "#d3d8d6"]
};

function shuffled(list) {
  return [...list].sort(() => Math.random() - 0.5);
}

function rotateMatrix(matrix) {
  return matrix[0].map((_, column) => matrix.map((row) => row[column]).reverse());
}

function mirrorMatrix(matrix) {
  return matrix.map((row) => [...row].reverse());
}

function normalizeCopyProblem(problem) {
  return Array.isArray(problem) ? { grid: problem, colorMap: null } : problem;
}

// 섞기 모드의 표시 방식을 문제에 새겨 준다 (원본은 건드리지 않는다 —
// COPY_BUILD_LEVELS는 게임 화면도 함께 읽는 공용 데이터다).
function tagCopyMode(problem, color) {
  return { ...normalizeCopyProblem(problem), [COPY_MODE_KEY]: color };
}

function transformCopyProblem(problem, transform, suffix) {
  const normalized = normalizeCopyProblem(problem);
  return {
    id: `copy-${suffix}-${Math.random().toString(36).slice(2)}`,
    grid: transform(normalized.grid),
    colorMap: normalized.colorMap ? transform(normalized.colorMap) : null,
    // 회전·대칭 변형본도 원본과 같은 표시 방식을 이어받아야 한다 — 안 그러면
    // 섞기 모드에서 색칠 문제의 회전본이 갑자기 원목 문제로 나온다.
    [COPY_MODE_KEY]: Boolean(normalized[COPY_MODE_KEY])
  };
}

function transformCountProblem(problem, transform, suffix) {
  const heights = transform(problem.heights);
  return {
    ...problem,
    id: `${problem.id}-${suffix}`,
    board: [heights[0].length, heights.length],
    heights
  };
}

function expandVariants(pool, isCopy) {
  const transform = isCopy ? transformCopyProblem : transformCountProblem;
  return [
    ...pool,
    ...pool.map((problem) => transform(problem, rotateMatrix, "r90")),
    ...pool.map((problem) => transform(problem, (grid) => rotateMatrix(rotateMatrix(grid)), "r180")),
    ...pool.map((problem) => transform(problem, mirrorMatrix, "mirror")),
    ...pool.map((problem) => transform(problem, (grid) => rotateMatrix(mirrorMatrix(grid)), "mirror-r90"))
  ];
}

function problemPool() {
  const game = $("#gameSelect").value;
  const level = $("#levelSelect").value;
  if (game === GAME_MINMAX) {
    return level === "all" ? minmaxLevels.flatMap((entry) => entry.pool) : minmaxLevels[Number(level) - 1].pool;
  }
  if (game === GAME_VIEWS) {
    if (level === "all") return viewLevels.flatMap((entry) => entry.pool);
    return viewLevels[Number(level) - 1].pool;
  }
  if (game === GAME_COUNT) {
    // WHY .pool (not .problems): .problems is the 5-problem session slice the
    // game deals out per visit; paper sheets use the full 20-problem curated
    // pool so a 20-question book has no repeats.
    if (level === "all") return countLevels.flatMap((entry) => entry.pool);
    return countLevels[Number(level) - 1].pool;
  }
  const entries = level === "all"
    ? COPY_BUILD_LEVELS
    : [COPY_BUILD_LEVELS[Number(level) - 1]];
  // 각 레벨의 problems는 앞 5개가 원목, 뒤 5개가 컬러다.
  const wood = () => entries.flatMap((entry) => entry.problems.slice(0, 5));
  const color = () => entries.flatMap((entry) => entry.problems.slice(5, 10));
  if (game === GAME_COPY_MIXED) {
    return wood().map((problem) => tagCopyMode(problem, false))
      .concat(color().map((problem) => tagCopyMode(problem, true)));
  }
  return game === GAME_COPY_COLOR ? color() : wood();
}

// three-views problems already carry a hand-authored 20-problem pool per level
// and their views are pre-derived from a fixed heightmap convention (see
// games/three-views/levels.js), so — unlike copy — they are used as-is
// with no rotate/mirror expansion: transforming the map would leave the
// pre-baked front/side/top views describing the wrong shape.
//
// Count problems retain the exact game heightmaps. Some need layer diagrams:
// a fixed paper view cannot expose hidden tops by orbiting like the game.
function pickProblems() {
  const game = $("#gameSelect").value;
  const requested = Number($("#countSelect").value);
  const pool = problemPool();
  const useAsIs = game === GAME_VIEWS || game === GAME_COUNT || game === GAME_MINMAX;
  const expanded = useAsIs ? shuffled(pool) : shuffled(expandVariants(pool, true));
  if (game === GAME_MINMAX) expanded.sort((a, b) => a.level - b.level
    || (requested >= pool.length ? a.id.localeCompare(b.id) : 0));
  selectedProblems = Array.from({ length: requested }, (_, index) => expanded[index % expanded.length]);
}

function polygon(context, points, fill, stroke) {
  context.beginPath();
  context.moveTo(points[0][0], points[0][1]);
  points.slice(1).forEach(([x, y]) => context.lineTo(x, y));
  context.closePath();
  context.fillStyle = fill;
  context.fill();
  context.strokeStyle = stroke;
  context.lineWidth = 1;
  context.stroke();
}

function drawCube(context, x, z, y, originX, originY, size, colorName = "cube") {
  const { top, left, right } = cubeFaces(x, z, y, originX, originY, size);
  const [topFill, leftFill, rightFill] = CUBE_COLORS[colorName] || CUBE_COLORS.cube;
  polygon(context, left, leftFill, "#735b3e");
  polygon(context, right, rightFill, "#735b3e");
  polygon(context, top, topFill, "#735b3e");
}

function cubeFaces(x, z, y, originX, originY, size) {
  const half = size / 2;
  const depth = size * 0.48;
  const height = size * 0.72;
  const sx = originX + (x - z) * half;
  const sy = originY + (x + z) * depth / 2 - (y + 1) * height;
  const top = [[sx, sy - depth / 2], [sx + half, sy], [sx, sy + depth / 2], [sx - half, sy]];
  const left = [top[3], top[2], [top[2][0], top[2][1] + height], [top[3][0], top[3][1] + height]];
  const right = [top[2], top[1], [top[1][0], top[1][1] + height], [top[2][0], top[2][1] + height]];
  return { top, left, right };
}

function problemGrid(problem) {
  return problem.heights || normalizeCopyProblem(problem).grid;
}

function problemColor(problem, x, z, y, blank) {
  if (blank) return "blank";
  return normalizeCopyProblem(problem).colorMap?.[z]?.[x]?.[y] || "cube";
}

function drawProblem(canvas, problem, { blank = false, writeOnTop = false, answers = false } = {}) {
  const canvasWidth = 300;
  const canvasHeight = 160;
  const ratio = 2;
  canvas.width = canvasWidth * ratio;
  canvas.height = canvasHeight * ratio;
  const context = canvas.getContext("2d");
  context.scale(ratio, ratio);
  context.clearRect(0, 0, canvasWidth, canvasHeight);
  const grid = problemGrid(problem);
  const cubes = [];
  grid.forEach((row, z) => row.forEach((height, x) => {
    for (let y = 0; y < height; y += 1) cubes.push({ x, z, y });
  }));
  const unitPoints = cubes.flatMap((cube) => {
    const faces = cubeFaces(cube.x, cube.z, cube.y, 0, 0, 1);
    return [...faces.top, ...faces.left, ...faces.right];
  });
  const xs = unitPoints.map(([x]) => x);
  const ys = unitPoints.map(([, y]) => y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const contentWidth = Math.max(1, maxX - minX);
  const contentHeight = Math.max(1, maxY - minY);
  const size = Math.min(64, 276 / contentWidth, 142 / contentHeight);
  const originX = (canvasWidth - contentWidth * size) / 2 - minX * size;
  const originY = (canvasHeight - contentHeight * size) / 2 - minY * size;
  cubes.sort((a, b) => (a.x + a.z + a.y * 0.01) - (b.x + b.z + b.y * 0.01));
  cubes.forEach((cube) => drawCube(
    context,
    cube.x,
    cube.z,
    cube.y,
    originX,
    originY,
    size,
    problemColor(problem, cube.x, cube.z, cube.y, blank)
  ));
  if (writeOnTop) drawTopNumberPlaces(context, grid, originX, originY, size, answers);
}

function drawTopNumberPlaces(context, grid, originX, originY, size, answers) {
  const radius = Math.max(7, Math.min(12, size * 0.18));
  grid.forEach((row, z) => row.forEach((height, x) => {
    if (!height) return;
    const faces = cubeFaces(x, z, height - 1, originX, originY, size);
    const centerX = faces.top.reduce((sum, point) => sum + point[0], 0) / faces.top.length;
    const centerY = faces.top.reduce((sum, point) => sum + point[1], 0) / faces.top.length;
    context.save();
    context.beginPath();
    context.ellipse(centerX, centerY, radius * 1.08, radius * 0.82, 0, 0, Math.PI * 2);
    context.fillStyle = answers ? "#e6f4ea" : "#ffffff";
    context.strokeStyle = answers ? "#278958" : "#173457";
    context.lineWidth = 1.2;
    context.fill();
    context.stroke();
    if (answers) {
      context.fillStyle = "#173457";
      context.font = `900 ${Math.max(10, radius * 1.15)}px sans-serif`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(String(height), centerX, centerY + 0.3);
    }
    context.restore();
  }));
}

function topViewMarkup(problem, answers = false) {
  const grid = problemGrid(problem);
  const size = Math.max(grid.length, ...grid.map((row) => row.length));
  const cells = Array.from({ length: size * size }, (_, index) => {
    const z = Math.floor(index / size);
    const x = index % size;
    const height = grid[z]?.[x] || 0;
    return `<span class="${height ? "used" : ""}">${answers && height ? height : ""}</span>`;
  }).join("");
  return `<div class="top-view-grid" style="--grid-size:${size}">${cells}</div>`;
}

function renderCountQuestion(problem, index, target) {
  const article = document.createElement("article");
  const workedExample = index === 0;
  const exampleEquation = problem.heights.flat().filter(Boolean).join(" + ");
  const needsLayers = !topPlacesVisible(problem.heights);
  const layers = needsLayers ? countLayers(problem.heights) : [];
  const equation = needsLayers
    ? layers.map((layer) => layer.flat().filter(Boolean).length).join(" + ")
    : exampleEquation;
  article.className = `question count-question${needsLayers ? " count-layer-question" : ""}${workedExample ? " worked-example" : ""}`;
  article.innerHTML = `
    <span class="question-number">${index + 1}</span>
    ${workedExample ? '<span class="example-badge">풀이 예시</span>' : ""}
    <canvas class="cube-canvas"></canvas>
    ${needsLayers ? `<div class="count-layers" aria-label="같은 모양을 층별로 나눈 그림">${layers.map((layer, floor) => {
      const count = layer.flat().filter(Boolean).length;
      return `<figure><figcaption>${floor + 1}층</figcaption><div class="count-layer-grid" style="--cols:${layer[0].length}">${layer.flat().map((filled) => `<span class="${filled ? "filled" : ""}"></span>`).join("")}</div><div class="layer-count"><i>${workedExample ? count : ""}</i>개</div></figure>`;
    }).join("")}</div>` : ""}
    <div class="answer-line"><span>전체</span><i>${workedExample ? problem.answer.total : ""}</i><span>개</span></div>
    ${workedExample ? `<p class="example-note">${equation} = <strong>${problem.answer.total}</strong>개</p>` : ""}
  `;
  target.append(article);
  drawProblem(article.querySelector("canvas"), problem, { writeOnTop: !needsLayers, answers: workedExample });
}

function renderCopyQuestion(problem, index, target, colorMode) {
  const article = document.createElement("article");
  const workedExample = index === 0;
  article.className = `question copy-question ${colorMode ? "color-copy-question" : "wood-copy-question"}${workedExample ? " worked-example" : ""}`;
  article.innerHTML = colorMode
    ? `
      <span class="question-number">${index + 1}</span>
      ${workedExample ? '<span class="example-badge">풀이 예시</span>' : ""}
      <div class="copy-pair">
        <figure><figcaption>문제 모양</figcaption><canvas class="cube-canvas target-copy"></canvas></figure>
        <figure><figcaption>${workedExample ? "색칠한 정답" : "똑같이 색칠"}</figcaption><canvas class="cube-canvas blank-copy"></canvas></figure>
      </div>
      <div class="color-key"><span class="green">○ 초록</span><span class="blue">△ 파랑</span><span class="yellow">★ 노랑</span><span class="rose">□ 빨강</span></div>
    `
    : `
      <span class="question-number">${index + 1}</span>
      ${workedExample ? '<span class="example-badge">풀이 예시</span>' : ""}
      <div class="wood-observe">
        <figure><figcaption>문제 모양</figcaption><canvas class="cube-canvas target-copy"></canvas></figure>
        <figure><figcaption>${workedExample ? "각 칸의 높이 정답" : "위에서 본 칸에 높이 쓰기"}</figcaption>${topViewMarkup(problem, workedExample)}</figure>
      </div>
    `;
  target.append(article);
  drawProblem(article.querySelector(".target-copy"), problem);
  const blankCanvas = article.querySelector(".blank-copy");
  if (blankCanvas) drawProblem(blankCanvas, problem, { blank: !workedExample });
}

// three-views questions carry a 3D picture plus three view grids, so they need
// far more room than the copy/count questions — one column of two per page
// instead of the usual 2x2 grid.
function createQuestionSheet(pageIndex, pageCount) {
  const game = $("#gameSelect").value;
  const config = GAME_COPY[game];
  const section = document.createElement("section");
  section.className = "sheet question-sheet";
  section.innerHTML = `
    <header class="sheet-header">
      <div><span>GFIELD CUBE TOWN</span><h1>${config.title}</h1></div>
      <div class="student-lines"><span>이름</span><i></i><span>날짜</span><i></i></div>
    </header>
    <div class="sheet-kicker"><p>${config.instruction}</p><b>${pageIndex + 1} / ${pageCount}</b></div>
    <div class="question-grid${game === GAME_VIEWS ? " views-question-grid" : ""}"></div>
  `;
  $("#questionSheets").append(section);
  return section.querySelector(".question-grid");
}

// Renders an empty dotted grid (question side) or a filled-in grid (answer
// side) straight from a views.{front,side,top} array — the data already
// encodes the correct front/side/top orientation, so it is never recomputed.
function viewGridMarkup(view, answers = false) {
  const rows = view.length;
  const cols = view[0].length;
  const cells = view
    .flatMap((row) => row.map((filled) => `<span class="${answers && filled ? "filled" : ""}"></span>`))
    .join("");
  return `<div class="view-answer-grid" style="--v-rows:${rows};--v-cols:${cols}">${cells}</div>`;
}

function viewsFigureMarkup(problem, answers) {
  return `
    <figure><figcaption>앞에서 본 모양</figcaption>${viewGridMarkup(problem.views.front, answers)}</figure>
    <figure><figcaption>옆에서 본 모양</figcaption>${viewGridMarkup(problem.views.side, answers)}</figure>
    <figure><figcaption>위에서 본 모양</figcaption>${viewGridMarkup(problem.views.top, answers)}</figure>
  `;
}

function renderViewsQuestion(problem, index, target) {
  const article = document.createElement("article");
  article.className = "question views-question";
  article.innerHTML = `
    <span class="question-number">${index + 1}</span>
    <div class="views-layout">
      <figure class="views-cube"><figcaption>쌓기나무 모양</figcaption><canvas class="cube-canvas"></canvas></figure>
      <div class="views-grids">${viewsFigureMarkup(problem, false)}</div>
    </div>
  `;
  target.append(article);
  drawProblem(article.querySelector(".cube-canvas"), { heights: problem.map });
}

function renderAnswer(problem, index, target = $("#answers")) {
  const game = $("#gameSelect").value;
  const article = document.createElement("article");
  if (game === GAME_VIEWS) {
    article.className = "answer-item views-answer-item";
    article.innerHTML = `
      <h2>${index + 1}번</h2>
      <div class="views-layout">
        <figure class="views-cube"><canvas class="answer-canvas"></canvas></figure>
        <div class="views-grids">${viewsFigureMarkup(problem, true)}</div>
      </div>
    `;
    target.append(article);
    drawProblem(article.querySelector(".answer-canvas"), { heights: problem.map });
    return;
  }
  article.className = `answer-item ${game !== GAME_COUNT ? "copy-answer-item" : ""}`;
  if (game === GAME_COUNT) {
    const heights = problem.heights.flat().filter(Boolean);
    const layers = topPlacesVisible(problem.heights) ? "" : `<p class="answer-layers">${countLayers(problem.heights).map((layer, floor) => `${floor + 1}층: ${layer.flat().filter(Boolean).length}개`).join(" · ")}</p>`;
    article.innerHTML = `<h2>${index + 1}번</h2><div class="answer-heights">${heights.map((height) => `<span>${height}</span>`).join("")}</div>${layers}<p class="answer-total">전체 <b>${problem.answer.total}</b>개</p>`;
  } else {
    const grid = problemGrid(problem);
    const total = grid.flat().reduce((sum, height) => sum + height, 0);
    article.innerHTML = `
      <h2>${index + 1}번</h2>
      <canvas class="answer-canvas"></canvas>
      ${!copyIsColor(game, problem) ? topViewMarkup(problem, true) : ""}
      <p class="answer-total">사용한 쌓기나무 <b>${total}</b>개</p>
    `;
  }
  target.append(article);
  const canvas = article.querySelector(".answer-canvas");
  if (canvas) drawProblem(canvas, problem);
}

function updateLevelOptions() {
  // Only the copy games (똑같이 쌓기) are limited to levels 1-3; count-heights
  // and three-views both ship five full levels.
  const limitedLevels = isCopyGame($("#gameSelect").value);
  $("#levelSelect").querySelectorAll("option").forEach((option) => {
    const value = Number(option.value);
    option.hidden = limitedLevels && value > 3;
    option.disabled = limitedLevels && value > 3;
  });
  if (limitedLevels && Number($("#levelSelect").value) > 3) $("#levelSelect").value = "all";
}

// 표지 = 제목 + 부제 + 테마(포인트 색 · 캐릭터). data-theme 하나만 바꾸면
// print.css가 색을 갈아 주고, 캐릭터는 테마가 지명한 스프라이트 칸으로 다시
// 그린다.
function renderCover(config) {
  const theme = COVER_THEMES[config.theme] ? config.theme : "stack";
  $("#coverTitle").innerHTML = config.cover;
  $("#coverSubtitle").innerHTML = config.subtitle;
  const cover = $("#coverSheet");
  cover.dataset.theme = theme;
  const slot = $("#coverMascots");
  slot.replaceChildren(...COVER_THEMES[theme].chars.map((cls) => {
    const el = document.createElement("i");
    el.className = `gw-char ${cls}`;
    return el;
  }));
}

function generate() {
  updateLevelOptions();
  const minmax = $("#gameSelect").value === GAME_MINMAX;
  document.body.classList.toggle("minmax-print", minmax);
  $("#minmaxScopeField").hidden = !minmax;
  $("#answerToggle").parentElement.hidden = minmax;
  const capacity = minmax ? problemPool().length : 20;
  $("#countSelect").querySelectorAll("option").forEach((option) => {
    option.disabled = minmax ? Number(option.value) > capacity : Number(option.value) === 50;
    option.hidden = !minmax && Number(option.value) === 50;
  });
  if ($("#countSelect").selectedOptions[0]?.disabled) $("#countSelect").value = String(minmax ? capacity : 20);
  $("#poolNotice").hidden = !minmax;
  $("#poolNotice").textContent = minmax ? `같은 게임 문제 ${capacity}가지 · 중복 없이 출력해요.` : "";
  pickProblems();
  $("#questionSheets").replaceChildren();
  if (!$("#answerSheet")) $("#answerSheets").innerHTML = '<section id="answerSheet" class="sheet answer-sheet"><header class="sheet-header"><div><span>GFIELD CUBE TOWN</span><h1>정답지</h1></div></header><div id="answers" class="answer-grid"></div></section>';
  $("#answers").replaceChildren();
  $("#answerSheets").querySelectorAll(".answer-continuation").forEach((sheet) => sheet.remove());
  const game = $("#gameSelect").value;
  $("#duplexBlank").hidden = true;
  $("#questionSheets").hidden = false;
  if (game === GAME_MINMAX) {
    const scope = $("#minmaxScope").value;
    const questions = scope === "all" || scope === "questions";
    const answers = scope === "all" || scope === "answers";
    const quick = scope === "quick";
    renderMinmaxPages(selectedProblems, $("#questionSheets"));
    renderMinmaxPages(selectedProblems, $("#answerSheets"), { answers: true, quick });
    $("#questionSheets").hidden = !questions;
    $("#answerSheets").hidden = !(answers || quick);
    renderCover(GAME_COPY[game]);
    $("#coverLevel").textContent = $("#levelSelect").value === "all" ? "전체 혼합" : `레벨 ${$("#levelSelect").value}`;
    $("#coverCount").textContent = `${selectedProblems.length} QUESTIONS`;
    $("#coverSheet").hidden = !questions || !$("#coverToggle").checked;
    $("#duplexBlank").hidden = scope !== "all" || (Math.ceil(selectedProblems.length / 2) + Number(!$("#coverSheet").hidden)) % 2 === 0;
    return;
  }
  $("#answers").className = `answer-grid${game === GAME_VIEWS ? " views-answer-grid" : ""}`;
  const perPage = game === GAME_VIEWS ? 2 : 4;
  const pageCount = Math.ceil(selectedProblems.length / perPage);
  for (let page = 0; page < pageCount; page += 1) {
    const target = createQuestionSheet(page, pageCount);
    selectedProblems.slice(page * perPage, page * perPage + perPage).forEach((problem, offset) => {
      const index = page * perPage + offset;
      if (game === GAME_COUNT) renderCountQuestion(problem, index, target);
      else if (game === GAME_VIEWS) renderViewsQuestion(problem, index, target);
      else renderCopyQuestion(problem, index, target, copyIsColor(game, problem));
    });
  }
  // A single overflowing section loses its top padding/header on page two.
  // Keep counting answers on explicit A4 sheets, including the longest grids.
  const answersPerPage = game === GAME_COUNT ? 8 : selectedProblems.length;
  const answerPageCount = Math.ceil(selectedProblems.length / answersPerPage);
  $("#answerSheet h1").textContent = answerPageCount > 1 ? `정답지 · 1 / ${answerPageCount}` : "정답지";
  let answerTarget = $("#answers");
  selectedProblems.forEach((problem, index) => {
    if (index > 0 && index % answersPerPage === 0) {
      const sheet = document.createElement("section");
      sheet.className = "sheet answer-sheet answer-continuation";
      sheet.innerHTML = `<header class="sheet-header"><div><span>GFIELD CUBE TOWN</span><h1>정답지 · ${index / answersPerPage + 1} / ${answerPageCount}</h1></div></header><div class="answer-grid"></div>`;
      $("#answerSheets").append(sheet);
      answerTarget = sheet.querySelector(".answer-grid");
    }
    renderAnswer(problem, index, answerTarget);
  });
  const config = GAME_COPY[game];
  renderCover(config);
  const selectedLevel = $("#levelSelect").value;
  $("#coverLevel").textContent = selectedLevel === "all" ? "전체 혼합" : `레벨 ${selectedLevel}`;
  $("#coverCount").textContent = `${selectedProblems.length} QUESTIONS`;
  $("#coverSheet").hidden = !$("#coverToggle").checked;
  $("#answerSheets").hidden = !$("#answerToggle").checked;
}

function renderMinmaxVisibility() {
  const scope = $("#minmaxScope").value;
  const questions = scope === "all" || scope === "questions";
  $("#questionSheets").hidden = !questions;
  $("#coverSheet").hidden = !questions || !$("#coverToggle").checked;
  renderMinmaxPages(selectedProblems, $("#answerSheets"), { answers: true, quick: scope === "quick" });
  $("#answerSheets").hidden = scope === "questions";
  $("#duplexBlank").hidden = scope !== "all" || (Math.ceil(selectedProblems.length / 2) + Number(!$("#coverSheet").hidden)) % 2 === 0;
}
$("#minmaxScope").addEventListener("change", renderMinmaxVisibility);
$("#gameSelect").addEventListener("change", generate);
$("#levelSelect").addEventListener("change", generate);
$("#countSelect").addEventListener("change", generate);
$("#coverToggle").addEventListener("change", () => { if ($("#gameSelect").value === GAME_MINMAX) renderMinmaxVisibility(); else $("#coverSheet").hidden = !$("#coverToggle").checked; });
$("#answerToggle").addEventListener("change", () => { $("#answerSheets").hidden = !$("#answerToggle").checked; });
$("#generate").addEventListener("click", generate);
$("#printButton").addEventListener("click", () => window.print());

// 지오메트리 랩의 연습책 카드가 이 주소로 딥링크한다:
//   print.html?game=<...>&level=<all|1..5>&count=<n>&cover=1
// 랩은 "무엇을 몇 문제, 표지를 넣어" 까지만 정하고 실제 문제 고르기와 인쇄는
// 여기가 한다. 넘어온 값은 모두 select의 실제 option으로만 좁혀 받는다 —
// 주소창에서 손으로 고친 값이 화면에 없는 상태를 만들면, 보이는 설정과 뽑히는
// 문제가 어긋난다.
function applyInitialParams() {
  const params = new URLSearchParams(window.location.search);
  const initialGame = params.get("game");
  if (initialGame && GAME_COPY[initialGame]) {
    $("#gameSelect").value = initialGame;
  }
  updateLevelOptions();
  const initialLevel = params.get("level");
  if (initialLevel) {
    const option = $("#levelSelect").querySelector(`option[value="${initialLevel}"]`);
    if (option && !option.disabled) $("#levelSelect").value = initialLevel;
  }
  // 문제 수는 이 페이지의 선택지(5/10/20)와 랩의 선택지가 다를 수 있으므로,
  // 없는 값이 오면 가장 가까운 선택지로 붙인다. 무시하고 기본값으로 되돌리면
  // 20문제를 시킨 사람이 조용히 10문제를 받는다.
  const initialCount = Number(params.get("count"));
  if (initialCount > 0) {
    const options = Array.from($("#countSelect").options).map((o) => Number(o.value));
    const nearest = options.reduce((best, value) => (
      Math.abs(value - initialCount) < Math.abs(best - initialCount) ? value : best
    ), options[0]);
    $("#countSelect").value = String(nearest);
  }
  const initialCover = params.get("cover");
  if (initialCover !== null) $("#coverToggle").checked = initialCover !== "0";
}

applyInitialParams();
generate();
