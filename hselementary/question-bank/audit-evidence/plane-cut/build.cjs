"use strict";
// 6-2 3단원 평면 자르기(plane-cut)·모서리 중점 자르기(midpoint-cut) 감사 증거를 Mac/Windows 어디서나 새로 만든다.
// 1) 원본 PDF 36쪽(인쇄 38쪽)·37쪽(인쇄 39쪽)을 렌더하고 필요한 부분을 자른다(증거 폴더에만 둔다).
// 2) 사람이 원본 그림에서 한 번 읽은 값(아래 READING_* 데이터)을 JSON으로 쓴다.
// 3) methods/ 의 독립 계산 스크립트(꼭짓점 부호·분수 다각형·층별 2D 클리핑)를 증거 폴더로 복사해 실행한다.
//    스크립트는 앱 생성기·모델(source-6-2-*.js)을 읽지 않는다.
// 사용: HSE_EVIDENCE_ROOT=<저장소 밖 폴더> node hselementary/question-bank/audit-evidence/plane-cut/build.cjs
//   (또는 HSE_PLANE_CUT_EVIDENCE_DIR / HSE_MIDPOINT_SOURCE_EVIDENCE_DIR 로 폴더를 직접 지정)
//   선택: HSE_SOURCE_PDF_6_2(원본 PDF), HSE_PDFTOPPM(pdftoppm 실행 파일), HSE_PYTHON(python3)
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync } = require("node:child_process");
const { evidenceDir } = require("../../audit-evidence-path.js");

const planeRoot = evidenceDir("HSE_PLANE_CUT_EVIDENCE_DIR", "plane-cut");
const midpointRoot = evidenceDir("HSE_MIDPOINT_SOURCE_EVIDENCE_DIR", "plane-cut");
const methods = path.join(__dirname, "methods");
const pdf = process.env.HSE_SOURCE_PDF_6_2 || (() => { throw new Error("Set HSE_SOURCE_PDF_6_2 to the 6-2 심화 (정답수정).pdf path (Drive 생각하는 황소 교재)"); })();
const python = process.env.HSE_PYTHON || "python3";
function findPdftoppm() {
  if (process.env.HSE_PDFTOPPM) return process.env.HSE_PDFTOPPM;
  for (const dir of (process.env.PATH || "").split(path.delimiter)) if (dir && fs.existsSync(path.join(dir, "pdftoppm"))) return path.join(dir, "pdftoppm");
  throw new Error("pdftoppm not found; set HSE_PDFTOPPM");
}
const sha = file => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const writeJson = (file, value) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify(value, null, 2) + "\n"); };
const run = (cmd, args) => { const out = execFileSync(cmd, args, { encoding: "utf8" }); process.stdout.write(`  ${path.basename(args[args[0] === "-I" ? 1 : 0])}: ${out.trim()}\n`); };

// ---------- 1. 원본 렌더(150dpi, 증거 폴더 안에만) ----------
if (!fs.existsSync(pdf)) throw new Error(`source PDF not found: ${pdf}`);
const pdftoppm = findPdftoppm();
function renderPage(page, target) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "hse-plane-cut-"));
  execFileSync(pdftoppm, ["-png", "-r", "150", "-f", String(page), "-l", String(page), pdf, path.join(tmp, "p")]);
  const made = fs.readdirSync(tmp).find(f => f.endsWith(".png"));
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(tmp, made), target);
  fs.rmSync(tmp, { recursive: true, force: true });
}
function crop(source, target, box, scale) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  execFileSync(python, ["-c", "import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1])\nb=[int(v) for v in sys.argv[3].split(',')]\ns=int(sys.argv[4])\nc=im.crop(tuple(b))\nc=c.resize((c.width*s,c.height*s),Image.LANCZOS)\nc.save(sys.argv[2])",
    source, target, box.join(","), String(scale)]);
}
const page36 = path.join(planeRoot, "source-pdf-36.png"), page37 = path.join(planeRoot, "source-pdf-37.png");
renderPage(36, page36); renderPage(37, page37);
const midpointPage36 = path.join(midpointRoot, "source-pdf-36.png");
if (path.resolve(midpointPage36) !== path.resolve(page36)) { fs.mkdirSync(midpointRoot, { recursive: true }); fs.copyFileSync(page36, midpointPage36); }
const conceptDir = path.join(planeRoot, "concept-source-review"), independentDir = path.join(planeRoot, "independent"), midpointDir = path.join(midpointRoot, "midpoints-design");
// 150dpi 렌더(1241x1755) 기준 자르기 상자: 개념탐구 4 예시 칸, 예제 4-1 그림
crop(page36, path.join(conceptDir, "printed-example-panel-zoom.png"), [120, 325, 750, 510], 3);
crop(page36, path.join(midpointDir, "source-example-4-1-zoom.png"), [860, 660, 1100, 880], 4);
const page36Sha = sha(page36), page37Sha = sha(page37);

// ---------- 2. 사람이 원본에서 읽은 값 ----------
// 좌표: x 오른쪽, y 위, z 뒤(그림 안쪽), 원점 = 왼쪽 아래 앞 꼭짓점, 단위 = 쌓기나무 한 모서리.
// 위에서 본 모습 격자는 위쪽이 뒤(z 큼)다.
const READING_CONCEPT = {
  schema: "plane-cut-source-reading/v1", sourceItemId: "6-2-u3-e4-exploration",
  source: { pdf: path.basename(pdf), pdfPage: 36, printedPage: 38, renderDpi: 150, image: "source-pdf-36.png", sha256: page36Sha,
    region: "개념탐구 4 여러 가지 문제(쪽 위쪽 상자)" },
  readBy: "human visual reading of the rendered page (printed-example-panel-zoom.png); handwriting and red grading marks ignored",
  coordinateSystem: { x: "right", y: "up", z: "back", origin: "bottom-left-front corner", topViewUp: "back (+z)" },
  figures: [
    { id: "printed-example", dimensionsXYZ: [2, 2, 2],
      // 왼쪽 칸 입체: 윗면 대각선(왼쪽 앞 → 오른쪽 뒤), 앞면 대각선(왼쪽 위 → 오른쪽 아래), 오른쪽 면 대각선(뒤 위 → 앞 아래)
      points: { topLeftFront: [0, 2, 0], topRightBack: [2, 2, 2], bottomRightFront: [2, 0, 0] },
      panelReproduction: { requiredForWholeConceptItem: true, reason: "문제 글이 '이와 같은 방법으로'라며 왼쪽 예시(2층·1층 단면과 위에서 본 모습)를 그대로 가리킨다" },
      printedCountEvidence: { count: 4, basis: "동그라미 숫자 ①②③④ (2층 ①②③, 1층 ④)" },
      printedLayers: [
        { j: 1, printedTitle: "2층 단면 → 위에서 본 모습",
          // 2층 위에서 본 모습: ① 앞 왼쪽 칸, ② 앞 오른쪽 칸(두 선 사이), ③ 뒤 오른쪽 칸(대각선 아래)
          circledCells: [{ printedNumber: 1, cell: [0, 1, 0] }, { printedNumber: 2, cell: [1, 1, 0] }, { printedNumber: 3, cell: [1, 1, 1] }],
          // 긴 선: 왼쪽 앞 모서리 → 오른쪽 뒤 모서리(층 윗면 y=2), 짧은 선: 앞 가운데 → 오른쪽 가운데(층 아랫면 y=1)
          projectedPrintedLinesXZ: [[[0, 0], [2, 2]], [[1, 0], [2, 1]]], lineOriginsY: [2, 1],
          // 2층 단면 입체 그림의 잘린 면 경계(사각형)
          layer3DSectionBoundary: [[0, 2, 0], [1, 1, 0], [2, 1, 1], [2, 2, 2]] },
        { j: 0, printedTitle: "1층 단면 → 위에서 본 모습",
          circledCells: [{ printedNumber: 4, cell: [1, 0, 0] }],
          projectedPrintedLinesXZ: [[[1, 0], [2, 1]]], lineOriginsY: [1],
          // 1층 단면 입체 그림: 오른쪽 앞 칸의 삼각형, 아래 꼭짓점은 바닥 오른쪽 앞 모서리 한 점
          layer3DSectionBoundary: [[1, 1, 0], [2, 1, 1], [2, 0, 0]], layerBottomSectionAtY0: [[2, 0, 0]] }
      ] },
    { id: "actual-question-ABC", dimensionsXYZ: [3, 2, 2],
      // 오른쪽 그림: 가로 3칸·높이 2칸·깊이 2칸, A 위 오른쪽 뒤, B 위 왼쪽 앞, C 아래 오른쪽 앞
      points: { A: [3, 2, 2], B: [0, 2, 0], C: [3, 0, 0] } }
  ]
};
const READING_MISSION3 = {
  schema: "mission3-source-reading/v1",
  source: { pdf: path.basename(pdf), pdfPage: 37, printedPage: 39, renderDpi: 150, image: "source-pdf-37.png", sha256: page37Sha, region: "Mission 3" },
  readBy: "human visual reading; 쌓기나무 64개 정육면체(4x4x4), A 위 오른쪽 뒤, B 위 왼쪽 앞, C 아래 오른쪽 앞",
  coordinateInterpretation: { referenceN: 4, mission3: { A: [4, 4, 4], B: [0, 4, 0], C: [4, 0, 0] } },
  // 문제은행 변형 크기(원본 4와 함께 3·2)
  sizes: [4, 3, 2]
};
const READING_MIDPOINT = {
  schema: "midpoint-source-observation/v1", sourceItemId: "6-2-u3-e4-example-1",
  source: { n: 3, pdf: path.basename(pdf), pdfPage: 36, printedPage: 38, renderDpi: 150, image: "source-pdf-36.png", sha256: page36Sha,
    region: "예제 4-1", printedText: "쌓기나무 27개를 붙여서 3×3×3의 정육면체 … 여섯 개의 모서리의 중점" },
  readBy: "human visual reading of source-example-4-1-zoom.png; handwriting ignored",
  // 단위 정육면체에서 각 점이 놓인 모서리의 양 끝(점 = 중점)
  edgeEndpointsUnit: {
    A: [[0, 1, 0], [0, 1, 1]], // 윗면 왼쪽 모서리
    B: [[0, 0, 0], [0, 1, 0]], // 왼쪽 앞 세로 모서리
    C: [[0, 0, 0], [1, 0, 0]], // 아랫면 앞 모서리
    D: [[1, 0, 0], [1, 0, 1]], // 아랫면 오른쪽 모서리
    E: [[1, 0, 1], [1, 1, 1]], // 오른쪽 뒤 세로 모서리
    F: [[0, 1, 1], [1, 1, 1]]  // 윗면 뒤 모서리
  },
  // 그림의 단면 선: 점선(가려진 면) / 실선(보이는 면)
  sourceSectionEdges: [
    { ends: ["A", "B"], style: "dotted-hidden", face: "left x=0" },
    { ends: ["B", "C"], style: "solid-visible", face: "front z=0" },
    { ends: ["C", "D"], style: "dotted-hidden", face: "bottom y=0" },
    { ends: ["D", "E"], style: "solid-visible", face: "right x=n" },
    { ends: ["E", "F"], style: "dotted-hidden", face: "back z=n" },
    { ends: ["F", "A"], style: "solid-visible", face: "top y=n" }
  ],
  sectionCycle: ["A", "B", "C", "D", "E", "F"],
  // 문제은행 변형 크기(원본 3과 함께 2·4)
  verifySizes: [2, 3, 4]
};
const READING_RECT = {
  schema: "rectangular-variants-source-reading/v1",
  sourceReading: {
    baseReadingSha256: null, sourceImageSha256: page36Sha,
    studentExamplePanel: { dimensionsXYZ: [2, 2, 2], parameterizeWithTarget: false, note: "원본 예시 칸은 고정 2x2x2로 그대로 보여 주고 문제 크기에 맞춰 바꾸지 않는다" },
    // 실제 문제 그림의 꼭짓점 위치를 크기 변수로 일반화
    pointTemplate: { A: ["width", "height", "depth"], B: [0, "height", 0], C: ["width", 0, 0] },
    supersededScope: "개념탐구 4의 실제 문제는 3x2x2 직육면체(A, B, C 꼭짓점)이다. 예전의 정육면체(n×n×n) 대응은 Mission 3에만 쓰고 개념탐구에는 쓰지 않는다."
  },
  finiteCases: [
    { id: "rect-3x2x2-source", dimensionsXYZ: [3, 2, 2], role: "original" },
    { id: "rect-4x3x3-variant", dimensionsXYZ: [4, 3, 3], role: "bank-variant" },
    { id: "rect-5x4x4-variant", dimensionsXYZ: [5, 4, 4], role: "bank-variant" }
  ]
};

writeJson(path.join(conceptDir, "source-reading.json"), READING_CONCEPT);
READING_RECT.sourceReading.baseReadingSha256 = sha(path.join(conceptDir, "source-reading.json"));
writeJson(path.join(conceptDir, "rectangular-variants-source-reading.json"), READING_RECT);
writeJson(path.join(independentDir, "mission3-source-reading.json"), READING_MISSION3);
writeJson(path.join(midpointDir, "source-observation.json"), READING_MIDPOINT);

// ---------- 3. 독립 계산 스크립트 복사·실행 ----------
function install(sub, files, targetDir) {
  for (const f of files) fs.copyFileSync(path.join(methods, sub, f), path.join(targetDir, f));
}
install("concept-source-review", ["source-vertex-check.mjs", "source-layer-check.py", "compare-source-results.mjs",
  "rectangular-variants-vertices.mjs", "rectangular-variants-polygons.py", "rectangular-variants-compare.mjs"], conceptDir);
install("independent", ["cube-plane-independent.js"], independentDir);
install("midpoints-design", ["calculate-signs.mjs", "calculate-polygons.py", "compare-results.mjs"], midpointDir);
const node = process.execPath;
console.log("개념탐구 4 예시·실제 문제");
run(node, [path.join(conceptDir, "source-vertex-check.mjs"), conceptDir]);
run(python, ["-I", path.join(conceptDir, "source-layer-check.py"), conceptDir]);
run(node, [path.join(conceptDir, "compare-source-results.mjs"), conceptDir]);
console.log("개념탐구 4 직육면체 3종");
run(node, [path.join(conceptDir, "rectangular-variants-vertices.mjs"), conceptDir]);
run(python, ["-I", path.join(conceptDir, "rectangular-variants-polygons.py"), conceptDir]);
run(node, [path.join(conceptDir, "rectangular-variants-compare.mjs"), conceptDir]);
console.log("Mission 3 정육면체");
run(node, [path.join(independentDir, "cube-plane-independent.js"), independentDir]);
console.log("예제 4-1 모서리 중점");
run(node, [path.join(midpointDir, "calculate-signs.mjs"), midpointDir]);
run(python, ["-I", path.join(midpointDir, "calculate-polygons.py"), midpointDir]);
run(node, [path.join(midpointDir, "compare-results.mjs"), midpointDir]);

// ---------- 4. 예제 4-1 검토 메모(감사가 지문으로 읽음) ----------
const verification = JSON.parse(fs.readFileSync(path.join(midpointDir, "verification.json"), "utf8"));
fs.writeFileSync(path.join(midpointDir, "REVIEW.md"), [
  "# 예제 4-1 모서리 중점 평면 독립 검토", "",
  `- 원본: PDF ${READING_MIDPOINT.source.pdfPage}쪽(인쇄 ${READING_MIDPOINT.source.printedPage}쪽) 예제 4-1, 렌더 sha256 ${page36Sha}`,
  "- 사람이 읽은 값: 여섯 점이 놓인 모서리(source-observation.json), 단면 선 점선/실선",
  "- 방법 1: 두 배 정수 좌표 꼭짓점 부호(calculate-signs.mjs). 방법 2: 분수 평면-상자 다각형(calculate-polygons.py)",
  ...verification.cases.map(c => `- n=${c.n}: 잘린 ${c.cutCount}개, 닿기만 ${c.boundaryOnlyCount}개, 층별(아래→위) ${c.layerCutCountsBottomToTop.join(", ")}`),
  `- 두 방법 칸별 일치, 음성 대조 ${verification.mutations.length}개 모두 검출`,
  "- 학생 손글씨 답(채점본)은 근거로 쓰지 않았다.", ""].join("\n"));
console.log(JSON.stringify({ planeRoot, midpointRoot, page36: page36Sha, page37: page37Sha }));
