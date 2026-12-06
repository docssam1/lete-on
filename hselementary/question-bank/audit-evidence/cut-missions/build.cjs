"use strict";
// 6-2 3단원 개념탐구 4(평면으로 자르기) 감사 증거 빌더 — 묶음 cut-missions.
// 만드는 위치: $HSE_EVIDENCE_ROOT/cut-missions/ (예전 Windows 증거 폴더 source-6-2-u3-e4-review-20261014와 같은 구조)
//   mission-4-1-variant-independent/result.json          Mission 1(색칠된 쌓기나무를 네 점으로 자르기) 독립 계산
//   mission-4-1-prototype-presentation-before-bank.json  Mission 1 문항 묶음 전 원형 출력 기준(재구성, 아래 설명)
//   mission-4-2-independent/result.json, variant-result.json  Mission 2(세 점으로 자르기) 독립 계산
//   three-point-cut-catalog-checkpoint.json              Mission 2 잠금 상태 목록 기준(재구성)
//   mission-4-3-independent/variant-result.json          Mission 3(층별 단면) 독립 계산
//   source-pdf-36.png, four-vertex-design/...            예제 4-2(네 꼭짓점으로 자르기) 원본 읽기·독립 계산 2가지
// 앱 생성기·모델·렌더러를 require하지 않는다(예외: 목록·원형 출력 기준 스냅샷은 git 기록의 예전 파일을 그대로 실행해 재구성).
// 원본 PDF 렌더·자른 그림은 증거 폴더(저장소 밖)에만 둔다.
const fs = require("node:fs"), path = require("node:path"), crypto = require("node:crypto"), cp = require("node:child_process"), vm = require("node:vm");

const repoRoot = path.resolve(__dirname, "..", "..", "..", "..");
const qb = path.join(repoRoot, "hselementary", "question-bank");
const envRoot = process.env.HSE_EVIDENCE_ROOT;
if (!envRoot || !path.isAbsolute(envRoot)) throw new Error("Set HSE_EVIDENCE_ROOT to an absolute folder outside the repository");
const ROOT = path.join(path.resolve(envRoot), "cut-missions");
if (!path.relative(repoRoot, ROOT).startsWith("..")) throw new Error("Evidence folder must be outside the repository");
const PDF = process.env.HSE_SOURCE_PDF || process.env.HSE_SOURCE_PDF_6_2 || (() => { throw new Error("Set HSE_SOURCE_PDF_6_2 (or HSE_SOURCE_PDF) to the 6-2 심화 (정답수정).pdf path"); })();
const PDFTOPPM = process.env.HSE_PDFTOPPM || "/private/tmp/claude-501/-Users-docssam--claude-spares-spare-uX2Ezy/0ae6278d-f29d-4bea-b115-c02ee948847e/scratchpad/bin/pdftoppm";
const PYTHON = process.env.HSE_PYTHON || "python3";
const sha = bytes => crypto.createHash("sha256").update(bytes).digest("hex");
const shaFile = file => sha(fs.readFileSync(file));
const writeJson = (file, value) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify(value, null, 2) + "\n"); };
function check(cond, message) { if (!cond) throw new Error("Builder check failed: " + message); }
const sameJson = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---------- 정확한 유리수(BigInt) ----------
const babs = n => n < 0n ? -n : n, bgcd = (a, b) => { a = babs(a); b = babs(b); while (b) [a, b] = [b, a % b]; return a; };
function Q(n, d = 1n) { n = BigInt(n); d = BigInt(d); if (d === 0n) throw new Error("zero denominator"); if (d < 0n) { n = -n; d = -d; } const g = bgcd(n, d) || 1n; return { n: n / g, d: d / g }; }
const qadd = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d), qsub = (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d);
const qmul = (a, b) => Q(a.n * b.n, a.d * b.d), qdiv = (a, b) => Q(a.n * b.d, a.d * b.n);
const qcmp = (a, b) => { const v = a.n * b.d - b.n * a.d; return v < 0n ? -1 : v > 0n ? 1 : 0; };
const qsign = a => a.n < 0n ? -1 : a.n > 0n ? 1 : 0;
const qstr = a => a.d === 1n ? String(a.n) : `${a.n}/${a.d}`;
const qnum = a => Number(a.n) / Number(a.d);
const qabs = a => Q(babs(a.n), a.d);
const vkey = p => p.map(qstr).join(",");

// 정수 세 점을 지나는 평면: 정수 법선(서로소, 첫 0 아닌 성분 양수)과 우변. 네 번째 점이 있으면 같은 평면인지 확인.
function planeThrough(points) {
  const [p, q, r] = points.map(pt => pt.map(BigInt));
  const u = q.map((v, i) => v - p[i]), w = r.map((v, i) => v - p[i]);
  let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
  const g = n.reduce((a, b) => bgcd(a, b), 0n); check(g > 0n, "non-degenerate plane");
  n = n.map(v => v / g); if (n.find(v => v !== 0n) < 0n) n = n.map(v => -v);
  const rhs = n.reduce((s, v, i) => s + v * p[i], 0n);
  for (const pt of points) check(n.reduce((s, v, i) => s + v * BigInt(pt[i]), 0n) === rhs, "all given points on one plane");
  return { normal: n, rhs };
}
const planeValue = (plane, pt) => qsub(pt.reduce((s, v, i) => qadd(s, qmul(Q(plane.normal[i]), v)), Q(0)), Q(plane.rhs));

// 방법 1: 상자 꼭짓점 8개의 부호(정수 계산).
function signClass(plane, lo, hi) {
  let min = null, max = null;
  for (const x of [lo[0], hi[0]]) for (const y of [lo[1], hi[1]]) for (const z of [lo[2], hi[2]]) {
    const v = plane.normal[0] * BigInt(x) + plane.normal[1] * BigInt(y) + plane.normal[2] * BigInt(z) - plane.rhs;
    if (min === null || v < min) min = v; if (max === null || v > max) max = v;
  }
  return min < 0n && max > 0n ? "cut" : min <= 0n && max >= 0n ? "touch-only" : "outside";
}
// 방법 2: 상자 모서리 12개와 평면의 교점(정확한 유리수)으로 단면 다각형을 만들고, 넓이가 있고 상자 면 위에 있지 않으면 "잘림".
function boxSection(plane, lo, hi) {
  const corners = [];
  for (const x of [lo[0], hi[0]]) for (const y of [lo[1], hi[1]]) for (const z of [lo[2], hi[2]]) corners.push([Q(x), Q(y), Q(z)]);
  const pts = new Map(), add = p => pts.set(vkey(p), p);
  for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) {
    const a = corners[i], b = corners[j]; if (a.filter((v, k) => qcmp(v, b[k]) !== 0).length !== 1) continue;
    const fa = planeValue(plane, a), fb = planeValue(plane, b);
    if (qsign(fa) === 0) add(a); if (qsign(fb) === 0) add(b);
    if (qsign(fa) * qsign(fb) < 0) { const t = qdiv(fa, qsub(fa, fb)); add(a.map((v, k) => qadd(v, qmul(t, qsub(b[k], v))))); }
  }
  return orderPolygon([...pts.values()], plane);
}
function onSingleFace(points, lo, hi) {
  for (let k = 0; k < 3; k++) for (const bound of [lo[k], hi[k]]) if (points.every(p => qcmp(p[k], Q(bound)) === 0)) return true;
  return false;
}
function sectionClass(points, lo, hi) {
  if (!points.length) return "outside";
  if (points.length >= 3 && !onSingleFace(points, lo, hi)) return "cut";
  return "touch-only";
}
// 볼록 다각형 꼭짓점을 법선이 가장 큰 축을 뺀 평면에서 각도 순으로 정렬(정렬에만 실수 사용, 값은 정확한 유리수 그대로).
function orderPolygon(points, plane) {
  if (points.length < 3) return points;
  const drop = [0, 1, 2].reduce((best, k) => babs(plane.normal[k]) > babs(plane.normal[best]) ? k : best, 0), axes = [0, 1, 2].filter(k => k !== drop);
  const c = axes.map(k => points.reduce((s, p) => s + qnum(p[k]), 0) / points.length);
  return points.slice().sort((a, b) => Math.atan2(qnum(a[axes[1]]) - c[1], qnum(a[axes[0]]) - c[0]) - Math.atan2(qnum(b[axes[1]]) - c[1], qnum(b[axes[0]]) - c[0]));
}
function area2D(poly) { // 정렬된 2차원 다각형의 정확한 넓이
  let s = Q(0); for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length]; s = qadd(s, qsub(qmul(p[0], q[1]), qmul(p[1], q[0]))); }
  return qmul(qabs(s), Q(1, 2));
}
function area3DSquared(poly) { // 정렬된 3차원 평면 다각형 넓이의 제곱(정확)
  let N = [Q(0), Q(0), Q(0)];
  for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length];
    N = [qadd(N[0], qsub(qmul(a[1], b[2]), qmul(a[2], b[1]))), qadd(N[1], qsub(qmul(a[2], b[0]), qmul(a[0], b[2]))), qadd(N[2], qsub(qmul(a[0], b[1]), qmul(a[1], b[0])))]; }
  return qmul(N.reduce((s, v) => qadd(s, qmul(v, v)), Q(0)), Q(1, 4));
}
// 모든 칸을 두 방법으로 분류하고 서로 같은지 확인.
function classifyBox(plane, dims) {
  const cells = [];
  for (let x = 0; x < dims[0]; x++) for (let y = 0; y < dims[1]; y++) for (let z = 0; z < dims[2]; z++) {
    const lo = [x, y, z], hi = [x + 1, y + 1, z + 1], polygon = boxSection(plane, lo, hi), a = signClass(plane, lo, hi), b = sectionClass(polygon, lo, hi);
    check(a === b, `two classification methods agree at ${lo}`); cells.push({ cell: lo, classification: a, polygon });
  }
  return cells;
}

// ---------- 원본 PDF 렌더·자르기 ----------
function renderSource() {
  const work = path.join(ROOT, "_render"); fs.mkdirSync(work, { recursive: true });
  check(fs.existsSync(PDF), "source PDF reachable: " + PDF);
  const out = {};
  for (const page of [36, 37]) {
    cp.execFileSync(PDFTOPPM, ["-png", "-r", "150", "-f", String(page), "-l", String(page), PDF, path.join(work, "p")]);
    out[page] = path.join(work, `p-0${page}.png`); check(fs.existsSync(out[page]), "rendered page " + page);
  }
  const target = path.join(ROOT, "source-pdf-36.png"); fs.copyFileSync(out[36], target);
  fs.copyFileSync(out[37], path.join(ROOT, "source-pdf-37.png"));
  return { page36: target, page37: path.join(ROOT, "source-pdf-37.png") };
}
function crop(src, box, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  cp.execFileSync(PYTHON, ["-c", "import sys\nfrom PIL import Image\nb=[int(v) for v in sys.argv[2].split(',')]\nImage.open(sys.argv[1]).crop(tuple(b)).save(sys.argv[3])", src, box.join(","), dest]);
  return dest;
}

// ---------- 원본에서 사람이 읽은 값(2026-11-29, 150·300dpi 렌더를 직접 보고 기록) ----------
// 좌표: x 오른쪽, y 위, z 뒤(앞면 z=0). 단위 쌓기나무 칸 [x,y,z]는 [x,x+1]×[y,y+1]×[z,z+1].
const READ = {
  mission1: { // PDF 37쪽(인쇄 39쪽) Mission 1 그림: 앞면 가로 5·높이 4, 옆면 깊이 5.
    dims: [5, 4, 5],
    frontMaskTopToBottom: ["00010", "11010", "01010", "01110"], // 앞면(점 나·다가 있는 면) 어두운 칸, 위에서 아래로
    topFaceDarkColumns: [3], // 윗면 어두운 띠: 왼쪽에서 넷째 줄(x=3)이 앞에서 뒤까지
    rightFaceDark: [], // 오른쪽 옆면에는 어두운 칸 없음
    points: { "가": [0, 4, 5], "나": [0, 4, 0], "다": [5, 0, 0], "라": [5, 0, 5] }, // 가: 윗면 왼쪽 뒤, 나: 윗면 왼쪽 앞, 다: 아래 오른쪽 앞, 라: 아래 오른쪽 뒤
    gradedHandwrittenAnswer: 15 // 채점본 손글씨 "15개"(동그라미 채점)
  },
  mission2: { // PDF 37쪽 Mission 2 그림: 앞면 가로 3·높이 2, 옆면 깊이 4, 세 점 모두 꼭짓점, 세 변 점선.
    dims: [3, 2, 4],
    points: { "ㄱ": [0, 2, 0], "ㄴ": [3, 0, 0], "ㄷ": [3, 2, 4] }, // ㄱ: 앞면 왼쪽 위, ㄴ: 앞면 오른쪽 아래, ㄷ: 오른쪽 뒤 위
    visibleFaces: ["front z=0", "top y=1", "right x=2"],
    gradedHandwrittenAnswer: 12 // 채점본 손글씨 "12개"
  },
  mission3: { // PDF 37쪽 Mission 3 그림: 쌓기나무 64개 정육면체(사투상), B 앞면 왼쪽 위, C 앞면 오른쪽 아래, A 뒷면 오른쪽 위.
    n: 4, points: { A: [4, 4, 4], B: [0, 4, 0], C: [4, 0, 0] },
    layerGridOrder: [4, 3, 2, 1], // 답 칸: 4층·3층·2층·1층, 각 칸에 윗면 자취 끝점 두 개가 찍혀 있음
    handwrittenLayerCounts: { 4: 7, 3: 5, 2: 4, 1: 1 }, handwrittenTotal: 16 // 학생 손글씨(2층 4는 계산값 3과 다름, 합계 16은 계산값과 같음)
  },
  example42: { // PDF 36쪽(인쇄 38쪽) 예제 4-2 그림: 4×4×4, 가·나는 윗면 뒤 모서리에서 한 칸 앞, 네 단면 변 모두 검은 점선.
    dims: [4, 4, 4], points: { ga: [0, 4, 3], na: [4, 4, 3], da: [0, 0, 0], ra: [4, 0, 0] },
    gradedHandwrittenAnswer: 24,
    itemCrop150: [75, 850, 1200, 1125], figureCrop150: [915, 910, 1125, 1115]
  }
};
// 감사 대상 문항의 작성 변형(원본이 아닌 설계 입력). 원본 값에서 바뀐 곳만 적는다.
const DESIGN = {
  mission1VariantEdits: [{}, { 2: "01110" }, { 1: "11110", 3: "00110" }], // 앞면 줄 번호(위에서 0부터) → 바꾼 줄
  mission2Dimensions: [[3, 2, 4], [4, 2, 5], [3, 3, 5]], // variant 0 = 원본 크기
  mission3Sizes: [4, 3, 2], // variant 0 = 원본 64개
  levels: [0, 1, 2]
};
const keySort = cells => cells.map(c => c.join(",")).sort();

// ---------- Mission 1: 색칠된 쌓기나무 ----------
function mission1() {
  const r = READ.mission1, [W, H, D] = r.dims;
  const plane = planeThrough([r.points["가"], r.points["나"], r.points["다"], r.points["라"]]);
  const patterns = DESIGN.mission1VariantEdits.map((edit, variant) => ({ variant, frontMaskTopToBottom: r.frontMaskTopToBottom.map((row, i) => edit[i] ?? row) }));
  const darkFromRods = mask => { // 앞면 어두운 칸 → 앞뒤 끝까지 이어진 막대
    const s = new Set(); mask.forEach((row, i) => [...row].forEach((v, x) => { if (v === "1") for (let z = 0; z < D; z++) s.add([x, H - 1 - i, z].join(",")); })); return s;
  };
  const classes = classifyBox(plane, r.dims), byKey = new Map(classes.map(c => [c.cell.join(","), c.classification]));
  // 원본: 윗면·옆면에 보이는 어두운 칸에서 시작한 막대를 더해도 앞면 막대 집합과 같아야 한다(보이는 면 사이의 일관성).
  const source = darkFromRods(r.frontMaskTopToBottom), union = new Set(source);
  for (const x of r.topFaceDarkColumns) for (let z = 0; z < D; z++) for (let y = 0; y < H; y++) union.add([x, y, z].join(","));
  check(union.size === source.size, "mission1 source top-face rods add no hidden dark cubes");
  for (let z = 0; z < D; z++) for (let y = 0; y < H; y++) check(!source.has([W - 1, y, z].join(",")) || r.rightFaceDark.length, "right face shows no dark cube");
  const cases = [];
  for (const { variant, frontMaskTopToBottom } of patterns) {
    const dark = darkFromRods(frontMaskTopToBottom), all = [];
    for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) for (let z = 0; z < D; z++) all.push([x, y, z]);
    const cls = c => byKey.get(c.join(",")), isDark = c => dark.has(c.join(","));
    const darkCut = all.filter(c => isDark(c) && cls(c) === "cut"), darkUncut = all.filter(c => isDark(c) && cls(c) !== "cut");
    const frontDarkCut = darkCut.filter(c => c[2] === 0).length;
    for (const level of DESIGN.levels) cases.push({ variant, level,
      fullRodDarkCells: all.filter(isDark), allColorsCutCells: all.filter(c => cls(c) === "cut"), allColorsContactOnlyCells: all.filter(c => cls(c) === "touch-only"),
      darkCutCells: darkCut, darkUncutCells: darkUncut,
      expectedAnswer: level === 0 ? frontDarkCut : level === 1 ? darkCut.length : [darkCut.length, darkUncut.length],
      answerOrder: level === 2 ? ["dark-cut", "dark-uncut"] : ["dark-cut"],
      all100Cells: all.map(c => ({ cell: c, darkByRodSet: isDark(c), cut: cls(c) === "cut", touchOnly: cls(c) === "touch-only" })) });
  }
  const sourceCase = cases.find(c => c.variant === 0 && c.level === 1);
  check(sourceCase.expectedAnswer === r.gradedHandwrittenAnswer, `mission1 source answer ${sourceCase.expectedAnswer} equals graded handwritten ${r.gradedHandwrittenAnswer}`);
  writeJson(path.join(ROOT, "mission-4-1-variant-independent", "result.json"), {
    decision: "pass-bounded-independent-variant-oracle", builder: "hselementary/question-bank/audit-evidence/cut-missions/build.cjs",
    method: "BigInt plane through 가·나·다(라 coplanar check); each of 100 unit cubes classified by eight-corner signs and by exact edge-intersection section polygon (must agree); dark set = rods from shown dark faces",
    source: { pdfPage: 37, printedPage: 39, mission: 1, reading: r }, plane: { normal: plane.normal.map(Number), rhs: Number(plane.rhs) },
    patterns, authoredVariantEdits: DESIGN.mission1VariantEdits, cases });
  return cases.map(c => ({ variant: c.variant, level: c.level, answer: c.expectedAnswer }));
}

// ---------- Mission 2: 세 점으로 자르기 ----------
function threePointVariant(variant, dims) {
  const [W, H, D] = dims, points = [[0, H, 0], [W, 0, 0], [W, H, D]], plane = planeThrough(points), cells = classifyBox(plane, dims);
  const records = cells.map(c => {
    const rec = { cell: c.cell, cut: c.classification === "cut", touchOnly: c.classification === "touch-only" };
    if (rec.cut) { rec.polygonXYZ = c.polygon.map(p => p.map(qstr)); rec.projectedAreaXZ = qstr(area2D(c.polygon.map(p => [p[0], p[2]]))); rec.actualPlanarAreaSquared = qstr(area3DSquared(c.polygon)); }
    return rec;
  });
  const full = boxSection(plane, [0, 0, 0], dims);
  // 조각 넓이의 합 = 전체 단면 넓이(정확한 제곱근 비교 대신 실수 합으로 확인)
  const sum = records.filter(r => r.cut).reduce((s, r) => s + Math.sqrt(qnum(Q(...r.actualPlanarAreaSquared.split("/").map(BigInt)))), 0);
  check(Math.abs(sum - Math.sqrt(qnum(area3DSquared(full)))) < 1e-9, "three-point mosaic tiles cover the full section");
  const cut = records.filter(r => r.cut), touch = records.filter(r => r.touchOnly), top = cut.filter(r => r.cell[1] === H - 1);
  return { variant, dimensionsXYZ: dims, points, plane: { normal: plane.normal.map(Number), rhs: Number(plane.rhs) },
    totalFilledCells: cells.length, cutCount: cut.length, touchCount: touch.length, topLayerCutCount: top.length,
    resultingPieces: (cells.length - cut.length) + 2 * cut.length, allCellRecords: records,
    sectionMosaic: { vertices: full.map(p => p.map(qstr)), actualAreaSquared: qstr(area3DSquared(full)), tiles: cut.length } };
}
function mission2() {
  const r = READ.mission2;
  check(sameJson(DESIGN.mission2Dimensions[0], r.dims), "variant 0 keeps the source box");
  check(sameJson(Object.values(r.points), [[0, r.dims[1], 0], [r.dims[0], 0, 0], r.dims]), "source points are the three read corners");
  const variants = DESIGN.mission2Dimensions.map((d, v) => threePointVariant(v, d)), source = variants[0];
  // 원본 개수: 보이는 면(앞·위·오른쪽)에 드러난 칸은 반드시 있고, 안 보이는 칸은 있을 수도 없을 수도 있다 → 모든 경우의 잘린 개수.
  const [W, H, D] = r.dims, visible = c => c[2] === 0 || c[1] === H - 1 || c[0] === W - 1;
  const hidden = source.allCellRecords.filter(c => !visible(c.cell)), forced = source.allCellRecords.filter(c => visible(c.cell));
  const answers = new Set();
  for (let mask = 0; mask < 1 << hidden.length; mask++) answers.add(forced.filter(c => c.cut).length + hidden.filter((c, i) => (mask >> i) & 1 && c.cut).length);
  const everyCutForced = source.allCellRecords.filter(c => c.cut).every(c => visible(c.cell));
  check(everyCutForced && answers.size === 1 && [...answers][0] === r.gradedHandwrittenAnswer, `mission2 source count ${[...answers]} equals graded ${r.gradedHandwrittenAnswer}`);
  writeJson(path.join(ROOT, "mission-4-2-independent", "result.json"), {
    decision: "pass-independent-original-cut-count", source: { pdfPage: 37, printedPage: 39, mission: 2, reading: r },
    method: "exact BigInt/rational classification of every unit cube (corner signs and edge-intersection polygon agree); hidden-cell occupancy enumeration",
    cutCount: source.cutCount, touchCount: source.touchCount,
    occupancyAudit: { hiddenCells: hidden.map(c => c.cell), visibleBoxSubsets: 1 << hidden.length, everyCutCellForcedByVisibleFaces: everyCutForced, distinctCutAnswers: [...answers].sort((a, b) => a - b) } });
  const answerName = ["highest-layer-interior-cut", "all-interior-cut", "all-retained-resulting-pieces"], cases = [];
  for (const v of variants) for (const level of DESIGN.levels) cases.push({ variant: v.variant, level,
    allCutCells: v.allCellRecords.filter(c => c.cut).map(c => c.cell), allTouchCells: v.allCellRecords.filter(c => c.touchOnly).map(c => c.cell),
    expectedAnswer: level === 0 ? v.topLayerCutCount : level === 1 ? v.cutCount : [v.cutCount, v.resultingPieces],
    answerOrder: level === 0 ? [answerName[0]] : level === 1 ? [answerName[1]] : [answerName[1], answerName[2]] });
  writeJson(path.join(ROOT, "mission-4-2-independent", "variant-result.json"), {
    decision: "pass-independent-authored-variant-oracle", authoredDimensions: DESIGN.mission2Dimensions,
    pieceRule: "resulting pieces = uncut cubes + 2 × cut cubes (a plane splits a convex cube into two pieces)", variants, cases });
  return cases.map(c => ({ variant: c.variant, level: c.level, answer: c.expectedAnswer }));
}

// ---------- Mission 3: 층별 단면 ----------
function squareTrace(plane, y, n) { // 평면과 y=층 윗면(0≤x,z≤n)의 교선 끝점
  const pts = new Map(), [a, b, c] = plane.normal.map(v => Q(v)), bound = qsub(Q(plane.rhs), qmul(b, Q(y)));
  const add = (x, z) => { if (qcmp(x, Q(0)) >= 0 && qcmp(x, Q(n)) <= 0 && qcmp(z, Q(0)) >= 0 && qcmp(z, Q(n)) <= 0) pts.set(vkey([x, z]), [x, z]); };
  for (const x of [0, n]) if (qsign(c)) add(Q(x), qdiv(qsub(bound, qmul(a, Q(x))), c));
  for (const z of [0, n]) if (qsign(a)) add(qdiv(qsub(bound, qmul(c, Q(z))), a), Q(z));
  return [...pts.values()];
}
function mission3() {
  const r = READ.mission3, geometryByVariant = [], cases = [];
  check(DESIGN.mission3Sizes[0] === r.n, "variant 0 keeps the source cube");
  for (const [variant, n] of DESIGN.mission3Sizes.entries()) {
    const points = { A: [n, n, n], B: [0, n, 0], C: [n, 0, 0] }, plane = planeThrough([points.A, points.B, points.C]), cells = classifyBox(plane, [n, n, n]);
    const cut = cells.filter(c => c.classification === "cut").map(c => c.cell), touch = cells.filter(c => c.classification === "touch-only").map(c => c.cell);
    const layers = [];
    for (let y = 0; y < n; y++) {
      const band = boxSection(plane, [0, y, 0], [n, y + 1, n]), xz = [...new Map(band.map(p => [vkey([p[0], p[2]]), [p[0], p[2]]])).values()];
      const ordered = orderPolygon(xz.map(p => [p[0], Q(0), p[1]]), { normal: [0n, 1n, 0n] }).map(p => [p[0], p[2]]);
      const layerCut = cut.filter(c => c[1] === y).length, bandArea = area2D(ordered);
      check(qnum(bandArea) < layerCut, "projected band area is smaller than the cut-cell count (full-cell substitution must fail)");
      layers.push({ layer: y + 1, bandPolygonXZ: ordered.map(p => p.map(qnum)), bandPolygonXZExact: ordered.map(p => p.map(qstr)), bandAreaXZ: qstr(bandArea),
        upperTraceXZ: squareTrace(plane, y + 1, n).map(p => p.map(qnum)), cutCount: layerCut });
    }
    geometryByVariant.push({ variant, dimensions: [n, n, n], points, plane: { normal: plane.normal.map(Number), rhs: Number(plane.rhs) },
      cutCount: cut.length, touchOnlyCount: touch.length, retainedUnitCubeFragmentCount: (n ** 3 - cut.length) + 2 * cut.length, cutCells: cut, touchOnlyCells: touch, layersBottomToTop: layers });
    for (const level of DESIGN.levels) {
      const order = level === 0 ? [n] : Array.from({ length: n }, (_, i) => n - i), selected = layers.filter(l => order.includes(l.layer)).reduce((s, l) => s + l.cutCount, 0);
      cases.push({ variant, level, responseLayerOrder: order, expectedOrderedAnswers: level === 2 ? [selected, (n ** 3 - cut.length) + 2 * cut.length] : [selected] });
    }
  }
  const src = geometryByVariant[0], layerCounts = Object.fromEntries(src.layersBottomToTop.map(l => [l.layer, l.cutCount]));
  check(src.cutCount === r.handwrittenTotal, `mission3 source total ${src.cutCount} equals handwritten total ${r.handwrittenTotal}`);
  writeJson(path.join(ROOT, "mission-4-3-independent", "variant-result.json"), {
    decision: "pass-independent-layer-band-oracle", source: { pdfPage: 37, printedPage: 39, mission: 3, reading: r },
    method: "exact rational slab sections (plane ∩ [0,n]×[y,y+1]×[0,n]) projected to xz; unit cubes classified by corner signs and edge-intersection polygons",
    sourceLayerCountsComputed: layerCounts, handwrittenDisagreement: Object.keys(r.handwrittenLayerCounts).filter(k => r.handwrittenLayerCounts[k] !== layerCounts[k]).map(k => ({ layer: Number(k), handwritten: r.handwrittenLayerCounts[k], computed: layerCounts[k] })),
    geometryByVariant, cases });
  return cases.map(c => ({ variant: c.variant, level: c.level, answer: c.expectedOrderedAnswers }));
}

// ---------- 예제 4-2: 네 꼭짓점 원본 읽기와 독립 검산 스크립트 ----------
function example42(images) {
  const design = path.join(ROOT, "four-vertex-design"), r = READ.example42; fs.mkdirSync(design, { recursive: true });
  const item = crop(images.page36, r.itemCrop150, path.join(design, "example-4-2-item-zoom.png")), figure = crop(images.page36, r.figureCrop150, path.join(design, "example-4-2-figure-zoom.png"));
  const reading = { sourceItemId: "6-2-u3-e4-example-2",
    source: { pdf: path.basename(PDF), pdfPage: 36, printedPage: 38, example: "4-2", render: "pdftoppm -png -r 150", file: "../source-pdf-36.png", sha256: shaFile(images.page36) },
    dimensionsXYZ: r.dims, axes: { x: "right (가→나 along the top)", y: "up", z: "back" }, pointLabels: { ga: "가", na: "나", da: "다", ra: "라" }, points: r.points,
    sectionCycle: ["ga", "na", "ra", "da"],
    sourceSectionEdges: [["ga", "na"], ["na", "ra"], ["ra", "da"], ["da", "ga"]].map(([from, to]) => ({ from, to, sourceStyle: "black-dashed-line-in-printed-figure" })),
    observations: ["가·나는 윗면에서 뒤 모서리보다 한 칸 앞(z=3)", "다·라는 앞면 아래 모서리의 양 끝", "네 변 모두 검은 점선", "채점본 손글씨 답 24"],
    gradedHandwrittenAnswer: r.gradedHandwrittenAnswer, readBy: "Claude (Opus 5.5) 2026-11-29, 150/300dpi 렌더 직접 확인" };
  writeJson(path.join(design, "source-reading.json"), reading);
  for (const f of ["check-vertices.mjs", "check-layers.py", "compare-results.mjs"]) fs.copyFileSync(path.join(__dirname, "four-vertex", f), path.join(design, f));
  cp.execFileSync(process.execPath, [path.join(design, "check-vertices.mjs")], { cwd: design, stdio: "inherit" });
  cp.execFileSync(PYTHON, [path.join(design, "check-layers.py")], { cwd: design, stdio: "inherit" });
  cp.execFileSync(process.execPath, [path.join(design, "compare-results.mjs")], { cwd: design, stdio: "inherit" });
  const verification = JSON.parse(fs.readFileSync(path.join(design, "verification.json"), "utf8"));
  check(verification.cutCount === r.gradedHandwrittenAnswer, `example 4-2 cut count ${verification.cutCount} equals graded handwritten ${r.gradedHandwrittenAnswer}`);
  writeJson(path.join(design, "image-evidence.json"), { page: 36, printedPage: 38, images: [images.page36, item, figure].map(file => ({ file: path.relative(design, file), sha256: shaFile(file), bytes: fs.statSync(file).size })),
    crops150dpi: { item: r.itemCrop150, figure: r.figureCrop150 }, note: "원본 채점본 렌더(학생 손글씨 포함). 저장소·외부로 복사하지 않는다." });
  fs.writeFileSync(path.join(design, "REVIEW.md"), [
    "# 예제 4-2 네 꼭짓점 자르기 — 증거 검토(Mac 재작성 2026-11-29)", "",
    "- 원본: 6-2 심화 채점본 PDF 36쪽(인쇄 38쪽) 예제 4-2. `source-pdf-36.png`(150dpi) 전체와 확대 2장을 직접 보고 읽음.",
    "- 읽은 값: 4×4×4, 가(0,4,3)·나(4,4,3)·다(0,0,0)·라(4,0,0), 단면 변 가-나-라-다 네 개 모두 검은 점선, 채점본 답 24.",
    `- 독립 계산 1: check-vertices.mjs(BigInt 평면·꼭짓점 8개 부호). 독립 계산 2: check-layers.py(Fraction으로 모서리 교점 다각형). compare-results.mjs가 두 결과가 같은지 확인해 verification.json 작성.`,
    `- 결과: 잘린 ${verification.cutCount}개, 경계에만 닿음 ${verification.touchOnlyCount}개, 층별(아래부터) ${verification.layers.map(l => l.cutCells.length).join("·")}.`,
    "- 범위: 수학·원본 읽기 증거일 뿐 사람 승인·출판사 정답 확인이 아니다.", ""].join("\n"));
  return verification;
}

// ---------- 목록·원형 출력 기준 스냅샷(재구성) ----------
// 예전 Windows 기준 파일은 감사의 --checkpoint 모드가 "문항 묶음 등록 전(잠금 상태)" 앱 출력을 저장한 것이다.
// 그 시점은 git 기록에만 남아 있으므로, 목록은 등록 직전 커밋(6bd5ef98a~1, 세 문항 reviewLocked=true),
// 원형 출력은 Mission 1 파일이 처음 들어온 커밋(6bd5ef98a)의 예전 파일을 증거 폴더에 꺼내 실행해 재구성한다.
// 재구성 확인: variant 0·보통 난이도 해시가 Windows 기준값(감사에 적힌 before d90a4b…)과 같아야 한다.
const BANK_COMMIT = "6bd5ef98a", LOCKED_COMMIT = "6bd5ef98a~1";
function gitShow(rev, rel) { return cp.execFileSync("git", ["-C", repoRoot, "show", `${rev}:hselementary/question-bank/${rel}`], { maxBuffer: 64 * 1024 * 1024 }); }
function lockedCatalog() {
  const ctx = { window: {} }; vm.runInNewContext(gitShow(LOCKED_COMMIT, "source-inventory-grade6.js").toString("utf8"), ctx);
  const catalog = JSON.parse(JSON.stringify(ctx.window.HSE_SOURCE_INVENTORY_GRADE6)), raw = JSON.parse(gitShow(LOCKED_COMMIT, "source-inventory/6-2-source-items.json").toString("utf8"));
  for (const id of ["6-2-u3-e4-mission-1", "6-2-u3-e4-mission-2"]) check(catalog.items.find(t => t.sourceItemId === id).reviewLocked === true, id + " locked at " + LOCKED_COMMIT);
  return { catalog, raw };
}
function checkpoints() {
  const { catalog, raw } = lockedCatalog();
  writeJson(path.join(ROOT, "three-point-cut-catalog-checkpoint.json"), { normalized: catalog.items, raw: raw.items, totals: catalog.totals });
  const work = path.join(ROOT, "_work", `colored-cut-${BANK_COMMIT}`); fs.mkdirSync(work, { recursive: true });
  for (const f of ["source-6-2-plane-cut-models.js", "source-6-2-colored-cut-mission1-models.js", "source-6-2-colored-cut-mission1-contracts.js", "source-6-2-colored-cut-mission1-assets.js", "source-6-2-colored-cut-mission1-presentation.js"])
    fs.writeFileSync(path.join(work, f), gitShow(BANK_COMMIT, f));
  const presentation = require(path.join(work, "source-6-2-colored-cut-mission1-presentation.js")), id = "6-2-u3-e4-mission-1";
  const prototypeHashes = Array.from({ length: 9 }, (_, i) => { const variant = Math.floor(i / 3), level = i % 3; return { variant, level, sha256: sha(JSON.stringify(presentation.render(id, variant, level))) }; });
  const windowsBefore = "d90a4bb1d1b3f81036c996ed4ae9d0ee21a244a4babef523c745c4f423174cef";
  check(prototypeHashes[1].sha256 === windowsBefore, `reconstructed v0/l1 prototype hash ${prototypeHashes[1].sha256} equals the Windows checkpoint value`);
  writeJson(path.join(ROOT, "mission-4-1-prototype-presentation-before-bank.json"), { prototypeHashes, normalized: catalog.items, raw: raw.items, totals: catalog.totals,
    reconstruction: { prototypeCommit: BANK_COMMIT, catalogCommit: LOCKED_COMMIT, windowsVariant0Level1Match: true } });
}

function main() {
  fs.mkdirSync(ROOT, { recursive: true });
  const images = renderSource();
  const summary = { root: ROOT, mission1: mission1(), mission2: mission2(), mission3: mission3() };
  const v = example42(images); summary.example42 = { cut: v.cutCount, touch: v.touchOnlyCount, layers: v.layers.map(l => l.cutCells.length) };
  checkpoints();
  fs.rmSync(path.join(ROOT, "_render"), { recursive: true, force: true });
  writeJson(path.join(ROOT, "build-summary.json"), { builtAt: new Date().toISOString(), ...summary });
  console.log(JSON.stringify(summary));
}
main();
