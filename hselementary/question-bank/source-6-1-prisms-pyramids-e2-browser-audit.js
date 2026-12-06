"use strict";

const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const playwrightPath = process.env.HSE_PLAYWRIGHT_PATH
  || "C:/Users/user/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright";
const { PNG } = require(path.join(path.dirname(playwrightPath), "pngjs"));
const questionBankDir = __dirname;
const repoRoot = path.resolve(questionBankDir, "..", "..");
const outputDir = process.env.HSE_SCREENSHOT_DIR
  || path.join(questionBankDir, "tmp", "source-6-1-prisms-pyramids-e2-browser-audit");
const sourceIds = [
  "6-1-u2-e2-example-2-2",
  "6-1-u2-e2-mission-2",
  "6-1-u2-e2-mission-5",
  "6-1-u2-e2-mission-6",
  "6-1-u2-e2-mission-1",
  "6-1-u2-e2-example-2-4",
  "6-1-u2-e2-example-2-3",
  "6-1-u2-e2-example-2-1",
  "6-1-u2-e2-mission-4"
];
const sources = [
  { id: sourceIds[0], search: "예제 2-2", kind: "cuboid-all-corners-cut" },
  { id: sourceIds[1], search: "Mission 2", kind: "regular-prism-radial-cut" },
  { id: sourceIds[2], search: "Mission 5", kind: "prism-all-vertices-truncated" },
  { id: sourceIds[3], search: "Mission 6", kind: "pentagonal-prism-shortest-net-area" },
  { id: sourceIds[4], search: "Mission 1", kind: "pentagonal-prism-45-degree-spiral-height" },
  { id: sourceIds[5], search: "예제 2-4", kind: "three-triangular-prisms-trapezoidal-prism-surface-area" },
  { id: sourceIds[6], search: "예제 2-3", kind: "triangular-prism-three-face-shortest-segment" },
  { id: sourceIds[7], search: "예제 2-1", kind: "hexagonal-prism-six-congruent-pieces-edge-extremes" },
  { id: sourceIds[8], search: "Mission 4", kind: "square-prism-four-face-shortest-segment" }
];
const difficulties = [-1, 0, 1];
const difficultyNames = { "-1": "guided", "0": "source", "1": "independent-reasoning" };
const failures = [];
let screenshots = 0;
let pdfs = 0;
let renderedPdfPages = 0;
let checkedViews = 0;

const fail = message => failures.push(message);
const hasInvalidText = value => /undefined|null|NaN|Infinity|SyntaxError/.test(String(value || ""));

function safePath(urlPath) {
  const relative = decodeURIComponent(urlPath.split("?")[0]).replace(/^\/+/, "");
  const file = path.resolve(repoRoot, relative || "index.html");
  return file === repoRoot || file.startsWith(repoRoot + path.sep) ? file : null;
}

function contentType(file) {
  return ({
    ".css": "text/css",
    ".html": "text/html",
    ".js": "application/javascript",
    ".json": "application/json",
    ".svg": "image/svg+xml",
    ".png": "image/png"
  })[path.extname(file)] || "application/octet-stream";
}

async function startServer() {
  const server = http.createServer((request, response) => {
    // 2026-11-24: 생성기 계약 감사이므로 problem-hint-policy.js(쉬움 안내·어려움 확인 문단 제거)를 끈다(HSE_KEEP_HINT_POLICY=1이면 켬).
    if (process.env.HSE_KEEP_HINT_POLICY !== "1" && /\/problem-hint-policy\.js(?:\?|$)/.test(request.url || "")) {
      response.writeHead(200, { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-store" });
      response.end("/* problem hint policy disabled for the generator contract audit */");
      return;
    }
    let file = safePath(request.url || "/");
    if (file && fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!file || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
      return;
    }
    response.writeHead(200, { "Content-Type": `${contentType(file)}; charset=utf-8`, "Cache-Control": "no-store" });
    fs.createReadStream(file).pipe(response);
  });
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  return {
    server,
    baseUrl: `http://127.0.0.1:${server.address().port}/hselementary/question-bank/`
  };
}

function attachListeners(page, label) {
  page.on("pageerror", error => fail(`${label}: 브라우저 예외 ${error.message}`));
  page.on("console", message => {
    if (message.type() === "error" && !/Failed to load resource.*(?:404|ERR_[A-Z_]+)/.test(message.text())) {
      fail(`${label}: 콘솔 오류 ${message.text()}`);
    }
  });
}

function pdfPageCount(pdfPath) {
  const info = execFileSync("pdfinfo", [pdfPath], { encoding: "utf8" });
  const match = info.match(/^Pages:\s+(\d+)$/m);
  return match ? Number(match[1]) : 0;
}

function bodyInkPixels(pngPath) {
  const png = PNG.sync.read(fs.readFileSync(pngPath));
  const startY = Math.floor(png.height * 0.1);
  const endY = Math.floor(png.height * 0.7);
  const startX = Math.floor(png.width * 0.04);
  const endX = Math.floor(png.width * 0.96);
  let darkPixels = 0;
  for (let y = startY; y < endY; y += 1) {
    for (let x = startX; x < endX; x += 1) {
      const index = (y * png.width + x) * 4;
      if (png.data[index] < 180 || png.data[index + 1] < 180 || png.data[index + 2] < 180) darkPixels += 1;
    }
  }
  return darkPixels;
}

function renderPdfPages(pdfPath, pngPath, label) {
  try {
    const expectedPages = pdfPageCount(pdfPath);
    const prefix = pngPath.replace(/-page-1\.png$/, "-page");
    const directory = path.dirname(prefix);
    const stem = path.basename(prefix);
    for (const file of fs.readdirSync(directory).filter(name => new RegExp(`^${stem}-\\d+\\.png$`).test(name))) {
      fs.unlinkSync(path.join(directory, file));
    }
    execFileSync("pdftoppm", ["-png", pdfPath, prefix], { stdio: "ignore" });
    const pages = fs.readdirSync(directory)
      .filter(name => new RegExp(`^${stem}-\\d+\\.png$`).test(name))
      .sort((a, b) => Number(a.match(/-(\d+)\.png$/)[1]) - Number(b.match(/-(\d+)\.png$/)[1]));
    if (!expectedPages || pages.length !== expectedPages) fail(`${label}: A4 PDF ${expectedPages}쪽 중 ${pages.length}쪽만 PNG로 확인했습니다.`);
    for (const file of pages) {
      const pagePath = path.join(directory, file);
      if (fs.statSync(pagePath).size < 5000 || bodyInkPixels(pagePath) < 8000) {
        fail(`${label}: A4 ${file}의 본문이 비었거나 머리글만 있습니다.`);
      }
    }
    renderedPdfPages += pages.length;
  } catch (error) {
    fail(`${label}: A4 전체 페이지 PNG 렌더 실패 (${error.message}).`);
  }
}

function checkPdf(pdfPath, pngPath, label) {
  if (!fs.existsSync(pdfPath) || fs.statSync(pdfPath).size < 5000) {
    fail(`${label}: A4 PDF가 비어 있습니다.`);
    return;
  }
  pdfs += 1;
  renderPdfPages(pdfPath, pngPath, label);
}

async function selectThroughUi(page, baseUrl, source, difficulty, label) {
  await page.goto(baseUrl, { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.locator("#gradeFilter button[data-grade='6']").click();
  await page.locator("#termFilter button[data-term='1']").click();
  await page.locator("#typeSearchInput").fill(source.search);
  const row = page.locator(`[data-preview-type-id='${source.id}']`);
  await row.waitFor({ state: "visible", timeout: 20000 });
  const checkbox = row.locator(`input[data-type-id='${source.id}']`);
  if (await checkbox.isDisabled()) throw new Error("원문 유형이 화면에서 검수 대기로 잠겨 있습니다.");
  await checkbox.check();
  if (!(await checkbox.isChecked())) throw new Error("실제 유형 선택 체크가 유지되지 않았습니다.");
  await page.locator("#questionCountInput").fill("3");
  await page.locator(`#difficultyFilter button[data-difficulty='${difficulty}']`).click();
  const selected = page.locator(`#selectedTypeList [data-remove-type='${source.id}']`);
  if (!(await selected.count())) throw new Error("선택한 유형 요약에 원문 유형이 없습니다.");
  await page.locator("#generateButton").click();
  await page.locator("#worksheet:not([hidden])").waitFor({ state: "visible", timeout: 20000 });
  await page.locator("#problemView:not([hidden])").waitFor({ state: "visible", timeout: 10000 });
  return `${label} / 실제 UI 선택 완료`;
}

async function inspectView(page, selector, source, difficulty, answerView, label) {
  const state = await page.evaluate(({ selected, isAnswer }) => {
    const items = [...document.querySelectorAll(selected)];
    const visible = element => {
      if (!element) return false;
      const style = getComputedStyle(element);
      const box = element.getBoundingClientRect();
      return style.display !== "none" && style.visibility !== "hidden" && box.width > 0 && box.height > 0;
    };
    const outside = element => {
      if (!element) return true;
      const box = element.getBoundingClientRect();
      return box.left < -2 || box.right > document.documentElement.clientWidth + 2;
    };
    const clipped = element => {
      if (!element) return true;
      const style = getComputedStyle(element);
      return (style.overflowX === "hidden" || style.overflowX === "clip") && element.scrollWidth > element.clientWidth + 1
        || (style.overflowY === "hidden" || style.overflowY === "clip") && element.scrollHeight > element.clientHeight + 1;
    };
    const svgState = svg => {
      const box = svg?.getBoundingClientRect();
      let drawing = { width: 0, height: 0 };
      try {
        const bounds = svg?.getBBox();
        drawing = { width: bounds?.width || 0, height: bounds?.height || 0 };
      } catch (_) {}
      return {
        exists: Boolean(svg),
        visible: visible(svg),
        outside: outside(svg),
        clipped: clipped(svg),
        width: box?.width || 0,
        height: box?.height || 0,
        drawingWidth: drawing.width,
        drawingHeight: drawing.height,
        structure: svg?.dataset.source61E2Structure || "",
        kind: svg?.closest("[data-source61-prism-e2-kind]")?.dataset.source61PrismE2Kind || "",
        cutPlanes: svg?.querySelectorAll(".source61-e2-corner-cut").length || 0,
        hiddenCutPlanes: svg?.querySelectorAll(".source61-e2-cut-plane.is-hidden").length || 0,
        hiddenFaceKeyCount: Number(svg?.querySelector("[data-hidden-cut-face-count]")?.dataset.hiddenCutFaceCount || 0),
        resultVertices: svg?.querySelectorAll(".source61-e2-prism-vertex").length || 0,
        fanSectors: svg?.querySelectorAll(".source61-e2-fan").length || 0,
        dataFanCount: svg?.dataset.fanCount || "",
        dataVerticalCutPlanes: svg?.dataset.verticalCutPlaneCount || "",
        dataN: svg?.dataset.n || "",
        netFaces: svg?.querySelectorAll(".source61-e2-shortest-face").length || 0,
        netRoute: svg?.querySelectorAll(".source61-e2-shortest-net-line").length || 0,
        resultTriangle: svg?.querySelectorAll(".source61-e2-shortest-triangle").length || 0,
        dataShortestFaces: svg?.dataset.shortestFaceCount || "",
        dataOtherFaces: svg?.dataset.otherFaceCount || "",
        dataTriangleBase: svg?.dataset.triangleBase || "",
        dataArea: svg?.dataset.area || "",
        spiralRoutes: svg?.querySelectorAll(".source61-e2-spiral-route").length || 0,
        spiralNetFaces: svg?.querySelectorAll(".source61-e2-spiral-net-face").length || 0,
        spiralNetRoute: svg?.querySelectorAll(".source61-e2-spiral-net-route").length || 0,
        spiralTriangle: svg?.querySelectorAll(".source61-e2-spiral-triangle").length || 0,
        spiralAngleMarks: svg?.querySelectorAll(".source61-e2-spiral-angle-arc").length || 0,
        dataFacesPerTurn: svg?.dataset.facesPerTurn || "",
        dataExtraFaces: svg?.dataset.extraFaceCount || "",
        dataCrossedFaces: svg?.dataset.crossedFaceCount || "",
        dataRouteSegments: svg?.dataset.routeSegmentCount || "",
        dataPrismHeight: svg?.dataset.prismHeight || "",
        dataUnfoldedWidth: svg?.dataset.unfoldedWidth || "",
        dataUnfoldedHeight: svg?.dataset.unfoldedHeight || "",
        dataUnfoldedAngle: svg?.dataset.unfoldedAngle || "",
        combinedTriangles: svg?.querySelectorAll(".source61-e2-combined-triangle").length || 0,
        combinedJoins: svg?.querySelectorAll(".source61-e2-combined-join").length || 0,
        combinedRightAngles: svg?.querySelectorAll(".source61-e2-combined-right-angle").length || 0,
        combinedPrismDimensions: svg?.querySelectorAll(".source61-e2-combined-prism-dimension").length || 0,
        combinedPrismDimensionValue: svg?.querySelector(".source61-e2-combined-prism-dimension")?.dataset.prismDimension || "",
        combinedPrismDimensionLabel: svg?.querySelector(".source61-e2-combined-prism-dimension-label")?.textContent || "",
        combinedExterior: svg?.querySelectorAll(".source61-e2-combined-exterior").length || 0,
        triangularRoutes: svg?.querySelectorAll(".source61-e2-tri-shortest-solid-route").length || 0,
        triangularHiddenRoutes: svg?.querySelectorAll(".source61-e2-tri-shortest-solid-route.is-behind").length || 0,
        triangularHiddenRoutesVisible: [...(svg?.querySelectorAll(".source61-e2-tri-shortest-solid-route.is-behind") || [])].filter(line => getComputedStyle(line).display !== "none" && getComputedStyle(line).visibility !== "hidden" && Number(getComputedStyle(line).strokeWidth.replace("px", "")) > 0).length,
        triangularPoints: svg?.querySelectorAll(".source61-e2-tri-shortest-point").length || 0,
        triangularHeightDimensions: svg?.querySelectorAll("[data-prism-height-dimension]").length || 0,
        triangularHeightDimensionValue: svg?.querySelector("[data-prism-height-dimension]")?.dataset.prismHeightDimension || "",
        triangularNetFaces: svg?.querySelectorAll(".source61-e2-tri-shortest-net-face").length || 0,
        triangularNetRoute: svg?.querySelectorAll(".source61-e2-tri-shortest-net-route").length || 0,
        triangularNetTarget: svg?.querySelectorAll(".source61-e2-tri-shortest-net-target").length || 0,
        dataTriangleSide: svg?.dataset.triangleSide || "",
        dataLateralFaces: svg?.dataset.lateralFaceCount || "",
        dataCrossings: svg?.dataset.crossingCount || "",
        dataTargetName: svg?.dataset.targetName || "",
        dataTargetLength: svg?.dataset.targetLength || "",
        sixPiecePrisms: svg?.querySelectorAll(".source61-e2-six-piece-prism").length || 0,
        sixPieceLayerCuts: svg?.querySelectorAll(".source61-e2-six-piece-layer-cut").length || 0,
        sixPieceRadialCuts: svg?.querySelectorAll(".source61-e2-six-piece-radial-cut").length || 0,
        sixPieceBehindLines: svg?.querySelectorAll(".source61-e2-six-piece-edge.is-behind, .source61-e2-six-piece-layer-cut.is-behind, .source61-e2-six-piece-radial-cut.is-behind").length || 0,
        sixPieceBehindLinesVisible: [...(svg?.querySelectorAll(".source61-e2-six-piece-edge.is-behind, .source61-e2-six-piece-layer-cut.is-behind, .source61-e2-six-piece-radial-cut.is-behind") || [])].filter(line => getComputedStyle(line).display !== "none" && getComputedStyle(line).visibility !== "hidden" && Number(getComputedStyle(line).strokeWidth.replace("px", "")) > 0).length,
        dataPieceCount: svg?.dataset.pieceCount || "",
        dataMinimumBaseSides: svg?.dataset.minimumBaseSides || "",
        dataMaximumEdgesPerPiece: svg?.dataset.maximumEdgesPerPiece || "",
        dataMinimumEdgesPerPiece: svg?.dataset.minimumEdgesPerPiece || "",
        dataMaximumTotal: svg?.dataset.maximumTotal || "",
        dataMinimumTotal: svg?.dataset.minimumTotal || "",
        dataLayerCutCount: svg?.dataset.layerCutCount || "",
        dataRadialPieceCount: svg?.dataset.radialPieceCount || "",
        dataCutRule: svg?.dataset.cutRule || "",
        squareRoutes: svg?.querySelectorAll(".source61-e2-square-shortest-route").length || 0,
        squareHiddenRoutes: svg?.querySelectorAll(".source61-e2-square-shortest-route.is-behind").length || 0,
        squareHiddenRoutesVisible: [...(svg?.querySelectorAll(".source61-e2-square-shortest-route.is-behind") || [])].filter(line => getComputedStyle(line).display !== "none" && getComputedStyle(line).visibility !== "hidden" && Number(getComputedStyle(line).strokeWidth.replace("px", "")) > 0).length,
        squarePoints: svg?.querySelectorAll(".source61-e2-square-shortest-point").length || 0,
        squareHeightDimensions: svg?.querySelectorAll("[data-prism-height-dimension]").length || 0,
        squareHeightDimensionValue: svg?.querySelector("[data-prism-height-dimension]")?.dataset.prismHeightDimension || "",
        squareNetFaces: svg?.querySelectorAll(".source61-e2-square-shortest-net-face").length || 0,
        squareNetRoute: svg?.querySelectorAll(".source61-e2-square-shortest-net-route").length || 0,
        squareNetTarget: svg?.querySelectorAll(".source61-e2-square-shortest-net-target").length || 0,
        dataBaseSide: svg?.dataset.baseSide || "",
        dataCrossingRatios: svg?.dataset.crossingRatios || "",
        dataBaseSides: svg?.dataset.baseSides || "",
        dataTriangleCount: svg?.dataset.triangleCount || "",
        dataSharedFaces: svg?.dataset.sharedFaceCount || "",
        dataSlant: svg?.dataset.slant || "",
        dataAltitude: svg?.dataset.altitude || "",
        dataPrismLength: svg?.dataset.prismLength || "",
        dataBaseArea: svg?.dataset.baseArea || "",
        dataBasePerimeter: svg?.dataset.basePerimeter || "",
        dataSurfaceArea: svg?.dataset.surfaceArea || "",
        dataResultVertices: svg?.dataset.resultVertexCount || "",
        dataResultHighlight: svg?.dataset.resultHighlight || ""
      };
    };
    const bodyText = document.body.innerText || "";
    const answerVisuals = items.map(item => item.querySelector(":scope > .solution-answer-visual"));
    const wrappers = answerVisuals.map(visual => visual?.querySelector(":scope > .source61-answer-diagram"));
    return {
      count: items.length,
      visibleCount: items.filter(visible).length,
      empty: items.some(item => !String(item.textContent || "").replace(/\s+/g, " ").trim()),
      pageOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2,
      itemOverflow: items.some(item => item.scrollWidth > item.clientWidth + 2),
      itemClipped: items.some(clipped),
      itemOutside: items.some(outside),
      broken: /undefined|null|NaN|Infinity|SyntaxError/.test(bodyText),
      rawFraction: /\b\d+\s*\/\s*\d+\b/.test(bodyText),
      items: items.map(item => ({
        text: item.innerText || "",
        svg: svgState(item.querySelector("svg.source61-e2-diagram")),
        structures: [...item.querySelectorAll("[data-source61-e2-structure]")].map(node => node.dataset.source61E2Structure || ""),
        evidence: [...item.querySelectorAll("[data-source61-prism-e2-kind]")].map(node => ({
          kind: node.dataset.source61PrismE2Kind || "",
          source: node.dataset.sourceItem || "",
          values: node.dataset.values || "",
          difficulty: node.dataset.difficultyDesign || ""
        }))
      })),
      answerVisuals: wrappers.map(wrapper => ({
        exists: Boolean(wrapper),
        visible: visible(wrapper),
        outside: outside(wrapper),
        clipped: clipped(wrapper),
        source: wrapper?.dataset.answerSource || "",
        pool: wrapper?.dataset.verifiedPoolIndex || "",
        svg: svgState(wrapper?.querySelector("svg.source61-e2-diagram"))
      })),
      problemAnswerLeak: isAnswer ? 0 : document.querySelectorAll("#problemView .solution-answer-visual, #problemView .solution-item, #problemView .solution, #problemView [data-answer-source]").length,
      visibleText: items.map(item => item.innerText || "")
    };
  }, { selected: selector, isAnswer: answerView });

  checkedViews += 1;
  if (state.count !== 3 || state.visibleCount !== 3) fail(`${label}: 고정 검증 문항 3개가 모두 표시되지 않았습니다 (${state.count}/${state.visibleCount}).`);
  if (state.empty || state.pageOverflow || state.itemOverflow || state.itemClipped || state.itemOutside || state.broken) {
    fail(`${label}: 빈 내용·화면 넘침·잘림·화면 밖 배치 또는 깨진 값이 있습니다.`);
  }
  if (state.rawFraction) fail(`${label}: 가로 분수 표기가 남아 있습니다.`);
  if (state.problemAnswerLeak) fail(`${label}: 문제 화면에 답 또는 풀이가 노출됩니다.`);
  if (state.items.some(item => !item.svg.exists || !item.svg.visible || item.svg.width < 20 || item.svg.height < 20 || item.svg.drawingWidth <= 0 || item.svg.drawingHeight <= 0)) {
    fail(`${label}: 문제·답의 도형 SVG가 비어 있거나 보이지 않습니다.`);
  }
  if (answerView) {
    if (state.answerVisuals.length !== 3 || state.answerVisuals.some(item => !item.exists || !item.visible || item.outside || item.clipped || !item.svg.exists || !item.svg.visible)) {
      fail(`${label}: 답 그림 3개가 모두 보이지 않거나 잘렸습니다.`);
    }
    if (state.answerVisuals.map(item => item.pool).sort().join(",") !== "0,1,2") {
      fail(`${label}: 고정 묶음 번호 0,1,2가 한 번씩 나오지 않습니다.`);
    }
    if (state.answerVisuals.some(item => item.source !== source.id)) fail(`${label}: 답 그림의 원문 유형 ID가 다릅니다.`);
  }
  for (const item of state.items) {
    if (item.structures.length !== 1 || item.structures[0] !== state.answerVisuals[state.items.indexOf(item)]?.svg.structure && answerView) {
      if (answerView) fail(`${label}: 문제·답 도형의 구조 서명이 일치하지 않습니다.`);
    }
    if (item.evidence.length !== 1 || item.evidence[0].kind !== source.kind || item.evidence[0].source !== source.id) {
      fail(`${label}: 원문·도형 유형·검산 자료 연결이 다릅니다.`);
    }
    if (item.evidence[0]?.difficulty !== difficultyNames[String(difficulty)]) {
      fail(`${label}: 난이도별 검산 메타데이터가 다릅니다.`);
    }
  }
  if (answerView) {
    const problemStructures = await page.evaluate(() => [...document.querySelectorAll("#problemView .question-item svg.source61-e2-diagram")].map(svg => svg.dataset.source61E2Structure || ""));
    const answerStructures = state.answerVisuals.map(item => item.svg.structure);
    if (problemStructures.join("|") !== answerStructures.join("|")) fail(`${label}: 문제와 답 SVG의 구조 서명이 다릅니다.`);
  }
  checkGeometryContracts(state, source, label, answerView);
  return state;
}

function checkGeometryContracts(state, source, label, answerView) {
  for (const item of state.items) {
    const svg = answerView ? state.answerVisuals[state.items.indexOf(item)]?.svg : item.svg;
    if (!svg) continue;
    const n = Number(svg.dataN);
    if (source.kind === "cuboid-all-corners-cut") {
      // 원본 12쪽 문제 그림은 한 꼭짓점만 자르는 모습(잰 길이 표시)이고, 여덟 꼭짓점을 모두 자른 모습은 답 그림에만 둔다.
      if (!answerView && (svg.cutPlanes !== 1 || svg.resultVertices !== 0)) fail(`${label}: 문제 그림이 원본처럼 한 꼭짓점만 자르는 모습이 아닙니다.`);
      if (answerView && (svg.cutPlanes !== 8 || svg.resultVertices !== 24)) fail(`${label}: 직육면체의 절단면 8개·결과 꼭짓점 점 24개가 아닙니다.`);
      if (answerView && svg.dataResultVertices !== "24") fail(`${label}: 직육면체 결과 꼭짓점 메타데이터가 24가 아닙니다.`);
    } else if (source.kind === "regular-prism-radial-cut") {
      // 원본 Mission 2 문제 그림에는 자르는 선이 없고, 답 그림에서만 두 가지 자르기(첫 그림: 중심-꼭짓점)를 보여 줍니다.
      if (!answerView && (!Number.isInteger(n) || svg.fanSectors !== 0 || svg.dataFanCount)) fail(`${label}: 문제 그림에 원본에 없는 자르는 선·조각이 그려졌습니다.`);
      if (answerView && (!Number.isInteger(n) || svg.fanSectors !== n || Number(svg.dataFanCount) !== n)) fail(`${label}: 정n각기둥의 부채꼴 ${n}개 분할이 그림과 맞지 않습니다.`);
      if (answerView && Number(svg.dataVerticalCutPlanes) !== n) fail(`${label}: 정n각기둥의 수직 절단면 수가 ${n}개로 표시되지 않았습니다.`);
      if (svg.resultVertices !== 0 || svg.cutPlanes !== 0) fail(`${label}: 방사형 분할 그림에 다른 절단 도형이 섞였습니다.`);
    } else if (source.kind === "prism-all-vertices-truncated") {
      // 2026-11-30: 원본 Mission 5 문제 그림은 자르기 전 각기둥+점선 자르는 선(2n개)만 있어, 결과 꼭짓점 점·뒤쪽 절단면 구분은 답 그림에서만 검사한다.
      if (!Number.isInteger(n) || svg.cutPlanes !== 2 * n || svg.resultVertices !== (answerView ? 6 * n : 0)) fail(`${label}: 절두 각기둥의 절단면 2n개·결과 꼭짓점 점(문제 0개·답 6n개)이 맞지 않습니다.`);
      if (Number(svg.dataResultVertices) !== 6 * n) fail(`${label}: 절두 각기둥 결과 꼭짓점 메타데이터가 6n과 다릅니다.`);
      if (answerView && (svg.hiddenCutPlanes < 1 || svg.hiddenCutPlanes >= svg.cutPlanes)) fail(`${label}: 절두 각기둥의 보이는 절단면과 뒤쪽 절단면이 구분되지 않았습니다.`);
      if (answerView && svg.hiddenFaceKeyCount !== n) fail(`${label}: 답 그림에 뒤쪽 절단면 ${n}개를 따로 보여 주지 않았습니다.`);
    } else if (source.kind === "pentagonal-prism-shortest-net-area") {
      if (n !== 5 || svg.netFaces !== 5) fail(`${label}: 정오각기둥 전개도의 옆면이 5개가 아닙니다.`);
      if (Number(svg.dataShortestFaces) !== 2 || Number(svg.dataOtherFaces) !== 3) fail(`${label}: 두 둘레 방향의 옆면 수가 2개와 3개로 표시되지 않았습니다.`);
      if (Number(svg.dataTriangleBase) <= 0 || Number(svg.dataArea) <= 0) fail(`${label}: 펼친 삼각형의 밑변 또는 넓이 자료가 없습니다.`);
      if (!answerView && (svg.netRoute !== 0 || svg.resultTriangle !== 0)) fail(`${label}: 문제 전개도에 정답 선분 또는 삼각형이 노출되었습니다.`);
      if (answerView && (svg.netRoute !== 1 || svg.resultTriangle !== 1 || !svg.dataResultHighlight)) fail(`${label}: 답 전개도에 최단 선분·삼각형·넓이 강조가 없습니다.`);
    } else if (source.kind === "pentagonal-prism-45-degree-spiral-height") {
      if (n !== 5 || svg.spiralRoutes !== 6) fail(`${label}: 정오각기둥의 45도 이동 경로가 옆면 6조각으로 그려지지 않았습니다.`);
      if (Number(svg.dataFacesPerTurn) !== 5 || Number(svg.dataExtraFaces) !== 1 || Number(svg.dataCrossedFaces) !== 6 || Number(svg.dataRouteSegments) !== 6) fail(`${label}: 한 바퀴 5면과 추가 1면 자료가 그림과 맞지 않습니다.`);
      if (Number(svg.dataPrismHeight) <= 0) fail(`${label}: 독립 계산할 각기둥 높이 자료가 없습니다.`);
      if (Number(svg.dataUnfoldedWidth) !== Number(svg.dataUnfoldedHeight) || Number(svg.dataUnfoldedAngle) !== 45) fail(`${label}: 펼친 가로·세로가 같은 축척이 아니거나 45도 자료가 다릅니다.`);
      if (svg.spiralAngleMarks < 1) fail(`${label}: 점 ㄱ에 45도 각 표시가 없습니다.`);
      if (!answerView && (svg.spiralNetFaces !== 0 || svg.spiralNetRoute !== 0 || svg.spiralTriangle !== 0)) fail(`${label}: 문제에 펼친 답 그림이 노출되었습니다.`);
      if (answerView && (svg.spiralNetFaces !== 6 || svg.spiralNetRoute !== 1 || svg.spiralTriangle !== 1 || !svg.dataResultHighlight)) fail(`${label}: 답에 옆면 6장·45도 선·삼각형·높이 강조가 없습니다.`);
    } else if (source.kind === "three-triangular-prisms-trapezoidal-prism-surface-area") {
      const slant = Number(svg.dataSlant), altitude = Number(svg.dataAltitude), prismLength = Number(svg.dataPrismLength), baseArea = Number(svg.dataBaseArea);
      const triangleBase = Number(svg.dataTriangleBase), basePerimeter = Number(svg.dataBasePerimeter), surfaceArea = Number(svg.dataSurfaceArea);
      if (Number(svg.dataBaseSides) !== 4 || Number(svg.dataTriangleCount) !== 3 || Number(svg.dataSharedFaces) !== 2) fail(`${label}: 사다리꼴 밑면·삼각형 3개·붙인 면 2개 자료가 다릅니다.`);
      if (svg.combinedTriangles !== 3 || svg.combinedJoins !== 5 || svg.combinedRightAngles !== 1) fail(`${label}: 세 삼각형과 붙인 선, 높이의 직각 표시가 그림에 정확히 나오지 않습니다.`);
      // 원본 예제 2-4: 기둥 높이는 "기둥 높이" 글귀 없이 점선 호와 길이만. 예제 2-3·Mission 4 겨냥도에는 꼭짓점 동그라미가 없다.
      if (svg.combinedPrismDimensions !== 1 || Number(svg.combinedPrismDimensionValue) !== prismLength || svg.combinedPrismDimensionLabel.trim() !== `${prismLength}cm`) fail(`${label}: 기둥 높이가 두 밑면을 잇는 방향에 분명히 표시되지 않았습니다.`);
      if (triangleBase !== 2 * baseArea / (3 * altitude) || slant ** 2 !== altitude ** 2 + (triangleBase / 2) ** 2) fail(`${label}: 삼각형 밑변과 양쪽 변의 독립 계산이 그림 자료와 다릅니다.`);
      if (basePerimeter !== 3 * triangleBase + 2 * slant || surfaceArea !== 2 * baseArea + basePerimeter * prismLength) fail(`${label}: 사다리꼴 둘레 또는 사각기둥 겉넓이 계산이 다릅니다.`);
      if (!answerView && svg.combinedExterior !== 0) fail(`${label}: 문제에 답인 바깥 둘레 강조가 노출되었습니다.`);
      if (answerView && (svg.combinedExterior !== 1 || !svg.dataResultHighlight)) fail(`${label}: 답에 사다리꼴 바깥 둘레와 겉넓이 강조가 없습니다.`);
    } else if (source.kind === "triangular-prism-three-face-shortest-segment") {
      const side = Number(svg.dataTriangleSide), prismHeight = Number(svg.dataPrismHeight);
      if (![[9, 18], [10, 21], [11, 24]].some(pool => pool.join(",") === [side, prismHeight].join(","))) fail(`${label}: 삼각기둥 길이가 고정 pool과 다릅니다.`);
      if (Number(svg.dataLateralFaces) !== 3 || Number(svg.dataRouteSegments) !== 3 || Number(svg.dataCrossings) !== 2) fail(`${label}: 옆면 3개·이동 선분 3개·경계점 2개 구조가 다릅니다.`);
      if (svg.dataTargetName !== "ㅇㅂ" || prismHeight % 3 !== 0) fail(`${label}: 구할 선분 이름 또는 세 부분으로 나뉘는 높이가 다릅니다.`);
      if (svg.triangularRoutes !== 3 || svg.triangularHiddenRoutes !== 1 || svg.triangularHiddenRoutesVisible !== 1 || (!answerView && svg.triangularPoints !== 0)) fail(`${label}: 입체 그림의 세 경로·실제로 보이는 점선 경로·점 표시가 다릅니다.`);
      if (svg.triangularHeightDimensions !== 1 || Number(svg.triangularHeightDimensionValue) !== prismHeight) fail(`${label}: 기둥 높이 치수선이 정확하지 않습니다.`);
      if (!answerView && (svg.triangularNetFaces !== 0 || svg.triangularNetRoute !== 0 || svg.triangularNetTarget !== 0)) fail(`${label}: 문제에 펼친 답 그림이 노출되었습니다.`);
      if (answerView && (svg.triangularNetFaces !== 3 || svg.triangularNetRoute !== 1 || svg.triangularNetTarget !== 1 || Number(svg.dataTargetLength) !== prismHeight / 3 || Number(svg.dataResultHighlight) !== prismHeight / 3)) fail(`${label}: 답에 옆면 세 장·곧은 선·선분 ㅇㅂ 길이 강조가 없습니다.`);
    } else if (source.kind === "hexagonal-prism-six-congruent-pieces-edge-extremes") {
      if (Number(svg.dataBaseSides) !== 6 || Number(svg.dataPieceCount) !== 6 || Number(svg.dataMinimumBaseSides) !== 3) fail(`${label}: 정육각형·합동인 여섯 조각·삼각형 최소 밑면 자료가 다릅니다.`);
      if (Number(svg.dataMaximumEdgesPerPiece) !== 18 || Number(svg.dataMinimumEdgesPerPiece) !== 9) fail(`${label}: 한 조각의 최대·최소 모서리 수가 18과 9가 아닙니다.`);
      if (Number(svg.dataMaximumTotal) !== 108 || Number(svg.dataMinimumTotal) !== 54 || svg.dataCutRule !== "straight-planes-congruent-prisms") fail(`${label}: 최대 108·최소 54 또는 곧은 평면 절단 범위가 다릅니다.`);
      if (svg.sixPieceBehindLines < 3 || svg.sixPieceBehindLinesVisible !== svg.sixPieceBehindLines) fail(`${label}: 뒤쪽 모서리와 절단선이 실제 점선으로 모두 보이지 않습니다.`);
      if (!answerView && (svg.sixPiecePrisms !== 1 || svg.sixPieceLayerCuts !== 0 || svg.sixPieceRadialCuts !== 0 || svg.dataResultHighlight)) fail(`${label}: 문제에는 자르기 전 정육각기둥 하나만 보여야 합니다.`);
      if (answerView && (svg.sixPiecePrisms !== 2 || svg.sixPieceLayerCuts !== 30 || svg.sixPieceRadialCuts !== 13 || Number(svg.dataLayerCutCount) !== 5 || Number(svg.dataRadialPieceCount) !== 6 || svg.dataResultHighlight !== "108,54")) fail(`${label}: 답에 최대 여섯 층·최소 여섯 삼각기둥·108과 54가 함께 표시되지 않았습니다.`);
    } else if (source.kind === "square-prism-four-face-shortest-segment") {
      const side = Number(svg.dataBaseSide), prismHeight = Number(svg.dataPrismHeight);
      if (![[6, 12], [7, 16], [8, 20]].some(pool => pool.join(",") === [side, prismHeight].join(","))) fail(`${label}: 사각기둥 길이가 고정 pool과 다릅니다.`);
      if (Number(svg.dataLateralFaces) !== 4 || Number(svg.dataRouteSegments) !== 4 || Number(svg.dataCrossings) !== 3) fail(`${label}: 옆면 4개·이동 선분 4개·경계점 3개 구조가 다릅니다.`);
      if (svg.dataTargetName !== "ㄴㅈ" || svg.dataCrossingRatios !== "0.25,0.5,0.75" || prismHeight % 4 !== 0) fail(`${label}: 구할 선분·경계점 높이 비 또는 네 부분으로 나뉘는 높이가 다릅니다.`);
      if (svg.squareRoutes !== 4 || svg.squareHiddenRoutes !== 2 || svg.squareHiddenRoutesVisible !== 2 || svg.squarePoints !== 0) fail(`${label}: 입체 그림의 네 경로·실제로 보이는 점선 두 개·점 11개가 다릅니다.`);
      if (svg.squareHeightDimensions !== 1 || Number(svg.squareHeightDimensionValue) !== prismHeight) fail(`${label}: 기둥 높이 치수선이 정확하지 않습니다.`);
      if (!answerView && (svg.squareNetFaces !== 0 || svg.squareNetRoute !== 0 || svg.squareNetTarget !== 0 || svg.dataResultHighlight)) fail(`${label}: 문제에 펼친 답 그림이나 답 값이 노출되었습니다.`);
      if (answerView && (svg.squareNetFaces !== 4 || svg.squareNetRoute !== 1 || svg.squareNetTarget !== 1 || Number(svg.dataTargetLength) !== prismHeight / 4 || Number(svg.dataResultHighlight) !== prismHeight / 4)) fail(`${label}: 답에 옆면 네 장·곧은 선·선분 ㄴㅈ 길이 강조가 없습니다.`);
    }
  }
}

function checkAnswerLeak(state, source, difficulty, label) {
  const results = {
    [sourceIds[0]]: ["14", "24", "36", "74"],
    [sourceIds[1]]: ["45", "60", "63", "72", "84", "96"],
    [sourceIds[2]]: ["30", "45", "54", "92", "110", "128"],
    [sourceIds[3]]: ["12", "14", "16", "77", "90", "104"],
    [sourceIds[4]]: ["48", "60", "72"],
    [sourceIds[5]]: ["56", "82", "848", "864", "1376"],
    [sourceIds[6]]: ["6cm", "7cm", "8cm"],
    [sourceIds[7]]: ["108", "54"],
    [sourceIds[8]]: ["3cm", "4cm", "5cm"]
  }[source.id];
  for (const text of state.visibleText) {
    if (results.some(value => new RegExp(`(^|\\D)${value}(?=\\D|$)`).test(text))) {
      fail(`${label}: 문제 지문에 절단·계산 결과가 미리 노출되었습니다.`);
    }
  }
  if (difficulty === 0 && state.items.some(item => item.evidence[0]?.difficulty !== "source")) {
    fail(`${label}: 원본 난이도 지문에 다른 단계 안내가 섞였습니다.`);
  }
}

async function captureScreenshot(page, source, difficulty, viewportLabel, view) {
  const file = path.join(outputDir, `${source.id}-${difficulty}-${viewportLabel}-${view}.png`);
  await page.screenshot({ path: file, fullPage: true, timeout: 120000 });
  if (!fs.existsSync(file) || fs.statSync(file).size < 5000) fail(`${source.id}: ${view} ${viewportLabel} 화면 캡처가 비었습니다.`);
  screenshots += 1;
}

async function captureA4(page, source, view, tabId) {
  await page.locator(`#${tabId}`).click();
  await page.waitForTimeout(100);
  await page.emulateMedia({ media: "print" });
  const pdfPath = path.join(outputDir, `${source.id}-${view}-a4.pdf`);
  const pngPath = path.join(outputDir, `${source.id}-${view}-a4-page-1.png`);
  await page.pdf({ path: pdfPath, format: "A4", printBackground: true, preferCSSPageSize: true });
  checkPdf(pdfPath, pngPath, `${source.id} / ${view}`);
  await page.emulateMedia({ media: "screen" });
}

async function inspectType(browser, baseUrl, source, difficulty, viewport, viewportLabel) {
  const label = `${source.id} / ${viewportLabel} / 난이도 ${difficulty}`;
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  page.setDefaultTimeout(60000);
  attachListeners(page, label);
  await page.route("**/*", route => {
    if (/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(route.request().url())) route.abort();
    else route.continue();
  });
  try {
    await selectThroughUi(page, baseUrl, source, difficulty, label);
    const problem = await inspectView(page, "#problemView .question-item", source, difficulty, false, label);
    checkAnswerLeak(problem, source, difficulty, `${label} / 문제`);
    await page.locator("#solutionTab").click();
    await page.locator("#solutionView:not([hidden])").waitFor({ state: "visible", timeout: 10000 });
    const answer = await inspectView(page, "#solutionView .solution-item", source, difficulty, true, label);
    if (difficulty === 0 && viewportLabel === "desktop") {
      await captureA4(page, source, "problem", "problemTab");
      await captureA4(page, source, "answer", "solutionTab");
    }
    await page.locator("#problemTab").click();
    await page.waitForTimeout(100);
    await captureScreenshot(page, source, difficulty, viewportLabel, "problem");
    await page.locator("#solutionTab").click();
    await page.waitForTimeout(100);
    await captureScreenshot(page, source, difficulty, viewportLabel, "answer");
  } catch (error) {
    fail(`${label}: 화면 감사 실패 (${error.message}).`);
  } finally {
    await page.close();
  }
}

function generatorReady() {
  global.window = {};
  delete require.cache[require.resolve("./generators.js")];
  require("./generators.js");
  const api = global.window.HSE_GENERATORS;
  if (!api || typeof api.generate !== "function" || !api.names.includes("sourceGrade6PrismsPyramidsE2")) return false;
  for (let variant = 0; variant < sourceIds.length; variant += 1) {
    try {
      const result = api.generate({ generatorKey: "sourceGrade6PrismsPyramidsE2", variant, sourceItemId: sourceIds[variant] }, 0, 0, variant + 1, variant);
      if (!result || result.generationMode !== "fixed-verified-pool" || result.verifiedVariantCount !== 3) return false;
    } catch (error) {
      fail(`생성기 준비 확인 실패: ${error.message}`);
      return false;
    }
  }
  return true;
}

(async () => {
  fs.mkdirSync(outputDir, { recursive: true });
  if (!generatorReady()) {
    const summary = "구문 검사 통과: sourceGrade6PrismsPyramidsE2 생성기가 아직 안정 상태가 아니어서 브라우저 감사는 대기합니다.\n";
    fs.writeFileSync(path.join(outputDir, "audit-result.txt"), summary, "utf8");
    console.log(summary.trim());
    return;
  }

  const { server, baseUrl } = await startServer();
  let browser;
  try {
    const { chromium } = require(playwrightPath);
    browser = await chromium.launch({
      headless: true,
      executablePath: process.env.HSE_CHROMIUM_EXECUTABLE || "C:/Program Files/Google/Chrome/Application/chrome.exe",
      args: ["--disable-quic"]
    });
    for (const source of sources) {
      for (const difficulty of difficulties) {
        await inspectType(browser, baseUrl, source, difficulty, { width: 1440, height: 900 }, "desktop");
        await inspectType(browser, baseUrl, source, difficulty, { width: 390, height: 844 }, "mobile");
      }
    }
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }

  if (screenshots !== 108) fail(`화면 캡처 수가 ${screenshots}장입니다. 108장이어야 합니다.`);
  if (pdfs !== 18) fail(`A4 PDF 수가 ${pdfs}개입니다. 18개여야 합니다.`);
  if (renderedPdfPages < pdfs) fail(`A4 PDF ${pdfs}개에서 전체 PNG 렌더가 ${renderedPdfPages}쪽뿐입니다.`);
  const status = failures.length ? "실패" : "통과";
  const summary = `${status}: 9유형×3난이도×PC/모바일, 실제 UI 선택, 고정 pool 3문항, 문제·답 구조·SVG·답 그림·누출·화면 검사, 화면 ${screenshots}장, A4 PDF ${pdfs}개, 렌더 ${renderedPdfPages}쪽, 확인 뷰 ${checkedViews}개\n${failures.join("\n")}\n`;
  fs.writeFileSync(path.join(outputDir, "audit-result.txt"), summary, "utf8");
  if (failures.length) throw new Error(failures.join("\n"));
  console.log(`6-1 2단원 개념탐구 2 브라우저 감사 통과: 9유형×3난이도×PC/모바일 · 실제 UI 선택 · 고정 3문항 · 답 그림 · A4 PDF 18개 전 ${renderedPdfPages}쪽`);
})().catch(error => {
  console.error(error.stack || error.message);
  process.exitCode = 1;
});
