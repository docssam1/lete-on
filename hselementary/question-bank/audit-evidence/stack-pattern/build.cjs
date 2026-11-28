"use strict";
// 2026-11-29: 6-2 3단원 쌓기나무 규칙(예제 2-2 T자, Mission 1 계단, Mission 3 테두리) 감사 증거를 Mac에서 다시 만든다.
// 예전 Windows 증거(E:)는 저장소·Drive에 없어서, 원본 PDF에서 쪽 그림을 렌더·잘라내고
// 문제의 수학을 앱 생성기·모델과 따로(쌓기나무 칸을 직접 만들어 세기) 계산해 보고서를 쓴다.
// 앱 코드(source-6-2-*.js, generators.js)는 require하지 않는다. 공용 경로 도우미만 쓴다.
//
// 실행:
//   HSE_EVIDENCE_ROOT=/절대/증거/폴더 HSE_STACK_PATTERN_SOURCE_PDF="/절대/6-2 심화 (정답수정).pdf" \
//   [HSE_PDFTOPPM=/경로/pdftoppm] node build.cjs
// 결과: $HSE_EVIDENCE_ROOT/stack-pattern/ (또는 HSE_STACK_PATTERN_EVIDENCE_DIR)
//   independent-pattern-review.md, example2-2-original.png, mission1-original.png, mission3-original.png,
//   pdf-32-printed-34-source.png, pdf-33-printed-35-source.png, independent-results.json, evidence-manifest.json
const fs = require("node:fs"), path = require("node:path"), crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");
const assert = require("node:assert/strict");
const { evidenceDir, isEvidencePath } = require("../../audit-evidence-path.js");

const sha = bytes => crypto.createHash("sha256").update(bytes).digest("hex").toUpperCase();
const sum = values => values.reduce((a, b) => a + b, 0);

// ---------------------------------------------------------------------------
// 1. 원본에서 사람이 직접 읽은 값(채점본 PDF를 216dpi로 렌더해 눈으로 읽음, 2026-11-29).
//    계산 결과가 아니라 "원본 그림 읽기"이므로 여기만 손으로 적는다. 손글씨(채점·풀이)는 근거로 쓰지 않는다.
// ---------------------------------------------------------------------------
const SOURCE_READING = {
  // PDF 32쪽(인쇄 34쪽) 예제 2-2 그림 "첫 번째·두 번째·세 번째". 위에서 본 높이표, 행은 뒤→앞, 열은 왼→오.
  // 첫 번째: 세 개 한 줄 + 가운데 앞 한 개(T자 4칸). 세 번째: 가운데 칸 기둥이 3층, 왼쪽·오른쪽·앞쪽으로 한 층씩 낮아짐.
  example2: [
    [[1, 1, 1], [0, 1, 0]],
    [[1, 2, 2, 2, 1], [0, 0, 2, 0, 0], [0, 0, 1, 0, 0]],
    [[1, 2, 3, 3, 3, 2, 1], [0, 0, 0, 3, 0, 0, 0], [0, 0, 0, 2, 0, 0, 0], [0, 0, 0, 1, 0, 0, 0]]
  ],
  // PDF 33쪽(인쇄 35쪽) Mission 1 그림 "첫째·둘째·셋째". 가장 낮은 앞 모서리를 [0][0]으로, 두 바닥 변을 따라 1부터 번호.
  // 첫째 1개, 둘째 2×2 바닥에 앞 모서리만 1층, 셋째 3×3 바닥에 뒤쪽 두 변 3층·안쪽 계단 2층·앞 모서리 1층.
  mission1: [
    [[1]],
    [[1, 2], [2, 2]],
    [[1, 2, 3], [2, 2, 3], [3, 3, 3]]
  ],
  // PDF 33쪽(인쇄 35쪽) Mission 3 그림 (1)(2)(3): 인쇄된 0·1 높이표를 그대로 옮김(손글씨 원·선은 무시).
  mission3: [
    ["111", "101", "111"],
    ["11111", "10101", "11011", "10101", "11111"],
    ["1111111", "1010101", "1101011", "1010101", "1101011", "1010101", "1111111"]
  ]
};
// 쪽 그림에서 잘라낼 칸(216dpi 쪽 그림 기준 [x,y,w,h]). 원본 문항 영역을 눈으로 확인해 정한 값이며,
// 예전 Windows 증거의 잘라낸 크기(826×745, 780×670, 1450×430)와 같다.
const CROPS = [
  { file: "example2-2-original.png", pdfPage: 32, xywh: [200, 1370, 1450, 430] },
  { file: "mission1-original.png", pdfPage: 33, xywh: [166, 270, 780, 670] },
  { file: "mission3-original.png", pdfPage: 33, xywh: [115, 1650, 826, 745] }
];
const RENDER_DPI = 216;
const pageFile = page => `pdf-${page}-printed-${page + 2}-source.png`;

// ---------------------------------------------------------------------------
// 2. 독립 계산: 쌓기나무를 [x,y,z] 칸으로 직접 만들고(y=0이 바닥) 이웃을 보며 센다.
// ---------------------------------------------------------------------------
const key = c => c.join(",");
function faceCount(cubes) {
  const occupied = new Set(cubes.map(key));
  assert.equal(occupied.size, cubes.length, "같은 자리에 두 개를 놓지 않는다");
  const dirs = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  let exposed = 0, bottom = 0, contacts = 0;
  for (const c of cubes) {
    if (c[1] > 0) assert(occupied.has(key([c[0], c[1] - 1, c[2]])), "기둥은 바닥부터 빈틈없이");
    for (const d of dirs) {
      const n = [c[0] + d[0], c[1] + d[1], c[2] + d[2]];
      if (occupied.has(key(n))) contacts++;
      else { exposed++; if (d[1] === -1 && c[1] === 0) bottom++; }
    }
  }
  return { cubes: cubes.length, exposedAll: exposed, groundBottom: bottom, exposedNoBottom: exposed - bottom, sharedPairs: contacts / 2 };
}
function layerCounts(cubes) {
  const layers = [];
  for (const [, y] of cubes) layers[y] = (layers[y] || 0) + 1;
  return layers; // 층 번호 = y+1 (바닥부터)
}
function heightTable(cubes, xs, zs) {
  // 행 z(뒤→앞), 열 x(왼→오)
  return zs.map(z => xs.map(x => cubes.filter(c => c[0] === x && c[2] === z).length));
}
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

// 예제 2-2: n번째 모양은 n층. 맨 위층(바닥에서 n층)은 세 개 한 줄 + 가운데 앞 한 개.
// 한 층 내려갈 때마다 윗층 자리를 모두 채우고 왼쪽·오른쪽·앞쪽 세 갈래 끝에 한 개씩 붙인다.
function buildT(n) {
  // 맨 위층부터 아래로 층을 실제로 늘려 가며 칸을 만든다(공식 없이).
  let layer = new Set(["-1,0", "0,0", "1,0", "0,1"]); // "x,z": z=0 뒤쪽 줄, z가 클수록 앞
  const cubes = [];
  for (let y = n - 1; y >= 0; y--) {
    for (const cell of layer) { const [x, z] = cell.split(",").map(Number); cubes.push([x, y, z]); }
    const cells = [...layer].map(cell => cell.split(",").map(Number));
    const left = Math.min(...cells.filter(([, z]) => z === 0).map(([x]) => x));
    const right = Math.max(...cells.filter(([, z]) => z === 0).map(([x]) => x));
    const front = Math.max(...cells.filter(([x]) => x === 0).map(([, z]) => z));
    layer = new Set([...layer, `${left - 1},0`, `${right + 1},0`, `0,${front + 1}`]);
  }
  return cubes;
}
// Mission 1: 첫째는 한 개. 다음 모양은 앞쪽 계단을 그대로 두고 뒤쪽 두 변에 한 줄씩 기둥을 붙여 정사각형 바닥을 만든다.
// 새 기둥 높이는 그 모양의 차례. 좌표: 가장 낮은 앞 모서리를 (i,j)=(0,0), 뒤로 갈수록 i·j가 커진다.
function buildStair(n) {
  const columns = new Map([["0,0", 1]]);
  for (let m = 2; m <= n; m++) {
    for (let a = 0; a < m; a++) { columns.set(`${m - 1},${a}`, m); columns.set(`${a},${m - 1}`, m); }
  }
  const cubes = [];
  for (const [cell, h] of columns) { const [i, j] = cell.split(",").map(Number); for (let y = 0; y < h; y++) cubes.push([j, y, i]); }
  return { cubes, table: range(0, n - 1).map(i => range(0, n - 1).map(j => columns.get(`${i},${j}`))) };
}
// Mission 3: 한 변 (2n+1)칸 정사각형. 테두리는 모두 한 개, 안쪽은 왼쪽 위 칸을 빈칸으로 시작해 가로·세로로 빈칸과 한 개가 번갈아.
// 단계마다 새로 다시 배치한다(이전 도형에 테두리를 덧붙이지 않는다).
function buildBorder(n, filled = false) {
  const side = 2 * n + 1, rows = [];
  for (let z = 0; z < side; z++) {
    let row = "";
    for (let x = 0; x < side; x++) {
      const border = z === 0 || x === 0 || z === side - 1 || x === side - 1;
      // 안쪽 칸 (x-1, z-1)의 홀짝: 왼쪽 위 안쪽 칸이 빈칸(0)이고 옆·위아래로 바뀐다.
      row += border || filled ? "1" : ((x - 1) + (z - 1)) % 2 === 0 ? "0" : "1";
    }
    rows.push(row);
  }
  const cubes = [];
  rows.forEach((row, z) => [...row].forEach((v, x) => { if (v === "1") cubes.push([x, 0, z]); }));
  // 구멍(안쪽 빈칸)과 구멍 벽, 바깥 옆면을 칸 단위로 직접 센다.
  const occupied = new Set(cubes.map(key));
  let holes = 0, holeWalls = 0, outerSides = 0;
  for (let z = 1; z < side - 1; z++) for (let x = 1; x < side - 1; x++) if (rows[z][x] === "0") {
    holes++;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (occupied.has(key([x + dx, 0, z + dz]))) holeWalls++;
  }
  for (const [x, , z] of cubes) for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nx = x + dx, nz = z + dz;
    if (nx < 0 || nz < 0 || nx >= side || nz >= side) outerSides++;
  }
  return { side, rows, cubes, holes, holeWalls, outerSides };
}

function compute() {
  const out = {};
  // 예제 2-2
  const tStates = [1, 2, 3].map(n => {
    const cubes = buildT(n), xs = range(-n, n), zs = range(0, n);
    return { n, H: heightTable(cubes, xs, zs), total: cubes.length };
  });
  tStates.forEach((s, i) => assert.deepEqual(s.H, SOURCE_READING.example2[i], `예제 2-2 ${i + 1}번째 모양이 원본 읽기와 다름`));
  const t = n => { const cubes = buildT(n), layers = layerCounts(cubes); return { n, total: cubes.length, layers, ground: layers[0], top: layers[layers.length - 1], faces: faceCount(cubes) }; };
  const t25 = t(25);
  // 짝지어 더하기(맨 아래층 + 맨 위층)로 따로 확인
  assert.equal((t25.ground + t25.top) * 25 / 2, t25.total);
  out.example2 = { firstThreeTotals: tStates.map(s => s.total), firstThreeHeights: tStates.map(s => s.H),
    stages: [25, 20, 30].map(t).map(r => ({ n: r.n, total: r.total, groundLayer: r.ground, topLayer: r.top, layerDifference: r.ground - r.top })),
    stage25: { total: t25.total, groundLayer: t25.ground, topLayer: t25.top, layerDifference: t25.ground - t25.top } };
  // Mission 1
  const sStates = [1, 2, 3].map(n => buildStair(n));
  sStates.forEach((s, i) => assert.deepEqual(s.table, SOURCE_READING.mission1[i], `Mission 1 ${i + 1}째 모양이 원본 읽기와 다름`));
  const stair = n => { const s = buildStair(n), layers = layerCounts(s.cubes); return { n, total: s.cubes.length, layers, faces: faceCount(s.cubes) }; };
  const s5 = stair(5);
  // 다른 방법: 각 칸 높이 = 두 번호 중 큰 값 → 높이 h인 칸은 2h-1개
  assert.equal(sum(range(1, 5).map(h => h * (2 * h - 1))), s5.total);
  out.mission1 = { firstThreeTotals: sStates.map(s => s.cubes.length), firstThreeHeights: sStates.map(s => s.table),
    stages: [5, 4, 6].map(stair).map(r => ({ n: r.n, total: r.total, layers: r.layers })), stage5: { total: s5.total, layers: s5.layers } };
  // Mission 3
  const bStates = [1, 2, 3].map(n => buildBorder(n));
  bStates.forEach((b, i) => assert.deepEqual(b.rows, SOURCE_READING.mission3[i], `Mission 3 (${i + 1})이 원본 읽기와 다름`));
  const border = n => {
    const b = buildBorder(n), f = faceCount(b.cubes), filled = buildBorder(n, true), ff = faceCount(filled.cubes);
    assert.equal(b.holeWalls, 4 * b.holes, "구멍 하나당 벽 4면(구멍끼리 붙지 않음)");
    assert.equal(f.exposedNoBottom, b.cubes.length + b.outerSides + b.holeWalls, "윗면 + 바깥 옆면 + 구멍 벽");
    return { n, side: b.side, cubes: b.cubes.length, holes: b.holes, outerSides: b.outerSides, holeWalls: b.holeWalls,
      areaNoBottom: f.exposedNoBottom, difference: f.exposedNoBottom - b.cubes.length,
      filledCubes: filled.cubes.length, filledAreaNoBottom: ff.exposedNoBottom, filledDifference: ff.exposedNoBottom - filled.cubes.length };
  };
  // 덧붙이기(이전 도형 바깥에 테두리만 두름)와 다시 배치가 다른지 확인
  const appended = buildBorder(3).rows.map(r => [...r]);
  buildBorder(2).rows.forEach((row, z) => [...row].forEach((v, x) => { appended[z + 1][x + 1] = v; }));
  const appendDiffers = appended.map(r => r.join("")).join("|") !== buildBorder(3).rows.join("|");
  out.mission3 = { firstThreeTotals: bStates.map(b => b.cubes.length), firstThreeHoles: bStates.map(b => b.holes),
    firstThreeAreas: [1, 2, 3].map(n => border(n).areaNoBottom), firstThreeRows: bStates.map(b => b.rows),
    stages: [10, 8, 12].map(border), appendOnlyDiffersFromRebuild: appendDiffers };
  return out;
}

function report(r, pdfSha) {
  const e = r.example2, m1 = r.mission1, m3 = r.mission3;
  const s10 = m3.stages[0];
  const L = [];
  L.push("# 6-2 3단원 쌓기나무 규칙 문항 독립 검토(Mac 재구성)", "");
  L.push("이 보고서는 build.cjs가 원본 PDF 렌더와 독립 계산으로 다시 만든 증거다. 앱 생성기·모델 코드는 쓰지 않았다.", "");
  L.push("## 1. 원본과 범위", "");
  L.push(`- 원본 PDF sha256: ${pdfSha}`);
  L.push("- 예제 2-2: PDF 32쪽(인쇄 34쪽). Mission 1·3: PDF 33쪽(인쇄 35쪽). 216dpi 렌더 후 문항 영역만 잘라냄.");
  L.push("- 세 문항 모두 원본은 처음 세 상태만 제공한다. 처음 세 상태가 뒤 단계를 하나로 정하지는 않으므로, 아래 계산은 적어 둔 쌓는 규칙을 따를 때의 조건부 답이다.");
  L.push("- 채점본의 손글씨 숫자는 답의 근거로 쓰지 않았다.", "");
  L.push("## 2. 좌표와 세는 방법", "");
  L.push("- 쌓기나무 하나를 [x,y,z] 칸으로 놓고 y=0이 바닥, z가 클수록 앞이다. 높이표는 행이 뒤→앞, 열이 왼→오.");
  L.push("- 면 세기: 각 쌓기나무의 여섯 면마다 이웃 칸이 차 있는지 직접 확인한다. 바닥에 닿은 밑면은 따로 센다.", "");
  L.push("## 3. 원본에서 사람이 읽은 값", "");
  L.push("- 예제 2-2 첫 번째·두 번째·세 번째 높이표, Mission 1 첫째·둘째·셋째 높이표, Mission 3 (1)(2)(3) 0·1 표를 그림에서 옮겼다.");
  L.push("- 각 독립 구성의 1·2·3단계가 이 읽기와 칸마다 같음을 확인했다.", "");
  L.push("## 4. 예제 2-2: T자 세 갈래 계단", "");
  L.push("- 쌓는 규칙: n번째 모양은 n층이다. 맨 위층은 T자 4칸(세 개 한 줄 + 가운데 칸 앞 한 개)이고, 한 층 내려갈 때마다 왼쪽·오른쪽·앞쪽 세 갈래 끝에 한 개씩 붙인다.");
  L.push("- 가운데 칸 기둥의 높이가 차례 n과 같고, 세 갈래로 한 층씩 낮아진다.");
  L.push(`- 처음 세 모양의 개수(칸을 직접 셈): ${e.firstThreeTotals.join(",")}`);
  L.push(`- V(25) = ${e.stage25.total} (층별로 맨 아래층 ${e.stage25.groundLayer}개부터 맨 위층 ${e.stage25.topLayer}개까지, 짝지어 더해도 (${e.stage25.groundLayer}+${e.stage25.topLayer})×25÷2=${e.stage25.total})`);
  L.push(`- 1층과 25층의 차: ${e.stage25.groundLayer}-${e.stage25.topLayer}=${e.stage25.layerDifference}`);
  L.push(`- 다른 단계: ${e.stages.map(s => `V(${s.n})=${s.total}, 차 ${s.layerDifference}`).join("; ")}`, "");
  L.push("## 5. Mission 1: 두 방향으로 올라가는 안쪽 계단", "");
  L.push("- 쌓는 규칙: 가장 낮은 앞 모서리에서 두 바닥 변을 따라 1부터 번호를 붙이면, 각 자리의 기둥 높이는 두 번호 중 큰 수다. 다음 모양은 앞쪽 계단을 그대로 두고 뒤쪽 두 변에 그 차례 높이의 기둥을 한 줄씩 붙인다.");
  L.push("- 기둥은 바닥부터 쌓으므로 보이지 않는 아래는 모두 채운다(가려진 빈 곳을 두지 않는다).");
  L.push(`- 처음 세 모양의 개수: ${m1.firstThreeTotals.join(",")}`);
  L.push(`- V(5) = ${m1.stage5.total}, 바닥부터 층별 개수 ${m1.stage5.layers.join(",")}`);
  L.push(`- 다른 단계: ${m1.stages.map(s => `V(${s.n})=${s.total}`).join("; ")}`, "");
  L.push("## 6. Mission 3: 테두리와 내부 0·1 격자", "");
  L.push("원본의 위에서 본 높이표(인쇄된 숫자, 손글씨 제외):", "");
  L.push("```text");
  m3.firstThreeRows.forEach((rows, i) => { L.push(`(${i + 1})`); rows.forEach(row => L.push(row)); });
  L.push("```", "");
  L.push("- 쌓는 규칙: 한 변이 2n+1칸인 정사각형 테두리에 한 개씩, 안쪽은 왼쪽 위를 빈칸으로 시작해 빈칸과 한 개가 번갈아 놓인다. 단계마다 새로 다시 배치한다(앞 도형 바깥에 테두리만 덧붙이면 안쪽 무늬가 달라진다: " + (m3.appendOnlyDiffersFromRebuild ? "확인함" : "다르지 않음") + ").");
  L.push(`- 처음 세 도형의 쌓기나무 수 ${m3.firstThreeTotals.join(",")}, 안쪽 빈칸 수 ${m3.firstThreeHoles.join(",")}, 바닥을 뺀 겉넓이 ${m3.firstThreeAreas.join(",")}`);
  L.push("- 넓이는 고정 카메라 한 방향에서 보이는 면이 아니라 쌓기나무끼리 맞닿지 않은 모든 면이다. 구멍을 향한 옆면도 넣고 바닥을 뺀 넓이로 센다.");
  L.push("- 구멍 하나당 둘레 네 면이 모두 쌓기나무 옆면이다(빈칸끼리 붙지 않음).");
  L.push(`- 도형 (10): 한 변 ${s10.side}칸, 쌓기나무 ${s10.cubes}개, 빈칸 ${s10.holes}칸, 윗면 ${s10.cubes} + 바깥 옆면 ${s10.outerSides} + 구멍 벽 ${s10.holeWalls} = ${s10.areaNoBottom}, 차 ${s10.areaNoBottom}-${s10.cubes}=${s10.difference}`);
  L.push(`- 다른 단계: ${m3.stages.slice(1).map(s => `(${s.n}) 개수 ${s.cubes}, 넓이 ${s.areaNoBottom}, 차 ${s.difference}`).join("; ")}`);
  L.push(`- 빈칸을 모두 채운 한 층(비교용): ${m3.stages.map(s => `(${s.n}) 차 ${s.filledDifference}`).join("; ")}`, "");
  L.push("## 7. 남은 판단", "");
  L.push("- 처음 세 상태 밖의 규칙 채택, 학습자 문구, 공식 답 확인은 사람 검토가 남아 있다. 이 보고서는 계산 근거일 뿐 승인 기록이 아니다.", "");
  return L.join("\n");
}

function main() {
  const outDir = evidenceDir("HSE_STACK_PATTERN_EVIDENCE_DIR", "stack-pattern");
  const pdf = process.env.HSE_STACK_PATTERN_SOURCE_PDF;
  assert(pdf && isEvidencePath(pdf) && fs.existsSync(pdf), "Set HSE_STACK_PATTERN_SOURCE_PDF to the absolute 6-2 source PDF");
  const pdfBytes = fs.readFileSync(pdf);
  assert.equal(pdfBytes.subarray(0, 5).toString("ascii"), "%PDF-");
  const pdfSha = sha(pdfBytes);
  fs.mkdirSync(outDir, { recursive: true });
  const pdftoppm = process.env.HSE_PDFTOPPM || "pdftoppm";
  // 쪽 그림 렌더(임시 이름으로 받은 뒤 고정 이름으로 옮김)
  for (const page of [32, 33]) {
    const prefix = path.join(outDir, `.render-${page}`);
    const run = spawnSync(pdftoppm, ["-png", "-r", String(RENDER_DPI), "-f", String(page), "-l", String(page), pdf, prefix], { encoding: "utf8" });
    assert.equal(run.status, 0, `pdftoppm failed: ${run.stderr || run.error}`);
    const made = fs.readdirSync(outDir).find(name => name.startsWith(`.render-${page}-`) && name.endsWith(".png"));
    assert(made, "rendered page missing");
    fs.renameSync(path.join(outDir, made), path.join(outDir, pageFile(page)));
  }
  // 잘라내기(Pillow, RGB PNG). -E: PYTHON* 환경변수 무시, 작업 폴더는 이 빌더 폴더(증거 폴더의 .py를 읽지 않게). 사용자 site-packages의 Pillow는 씀
  const py = "import sys\nfrom PIL import Image\nsrc,dst,x,y,w,h=sys.argv[1],sys.argv[2],*map(int,sys.argv[3:7])\nim=Image.open(src).convert('RGB')\nassert x+w<=im.width and y+h<=im.height\nim.crop((x,y,x+w,y+h)).save(dst,format='PNG')\n";
  for (const crop of CROPS) {
    const run = spawnSync("python3", ["-E", "-c", py, path.join(outDir, pageFile(crop.pdfPage)), path.join(outDir, crop.file), ...crop.xywh.map(String)], { encoding: "utf8", cwd: __dirname });
    assert.equal(run.status, 0, `crop failed: ${run.stderr}`);
  }
  const results = compute();
  fs.writeFileSync(path.join(outDir, "independent-pattern-review.md"), report(results, pdfSha));
  fs.writeFileSync(path.join(outDir, "independent-results.json"), JSON.stringify({ pdfSha256: pdfSha, renderDpi: RENDER_DPI, crops: CROPS, sourceReading: SOURCE_READING, results }, null, 2) + "\n");
  const files = ["independent-pattern-review.md", ...CROPS.map(c => c.file), pageFile(32), pageFile(33), "independent-results.json"];
  const manifest = { evidenceSet: "mac-rebuild-20261129", builder: "hselementary/question-bank/audit-evidence/stack-pattern/build.cjs",
    pdfSha256: pdfSha, renderDpi: RENDER_DPI, files: Object.fromEntries(files.map(f => [f, sha(fs.readFileSync(path.join(outDir, f)))])) };
  fs.writeFileSync(path.join(outDir, "evidence-manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
  // 감사가 확인하는 기록 해시(expected-hashes.json)와 비교만 한다. 이 파일은 빌더가 쓰지 않는다.
  const expectedPath = path.join(__dirname, "expected-hashes.json");
  let mismatches = [];
  if (fs.existsSync(expectedPath)) {
    const expected = JSON.parse(fs.readFileSync(expectedPath, "utf8")).files;
    mismatches = Object.entries(expected).filter(([f, h]) => manifest.files[f] !== h).map(([f]) => f);
  }
  console.log(JSON.stringify({ status: mismatches.length ? "built-with-hash-mismatch" : "built", outDir, files: manifest.files, mismatches,
    answers: { example2: results.example2.stage25, mission1: results.mission1.stage5,
      mission3: { cubes: results.mission3.stages[0].cubes, area: results.mission3.stages[0].areaNoBottom, difference: results.mission3.stages[0].difference } } }, null, 2));
  if (mismatches.length) process.exitCode = 1;
}
if (require.main === module) main();
module.exports = { compute, SOURCE_READING };
