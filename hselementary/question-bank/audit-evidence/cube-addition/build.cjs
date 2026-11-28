"use strict";
// 2026-11-29: 6-2 3단원 개념탐구 4(쌓기나무 더하기 예제 4-4, Mission 4-4·4-5·4-6) 감사 증거 빌더(Mac·Windows 공통).
// 출력: $HSE_EVIDENCE_ROOT/cube-addition/ (저장소 밖)
//   example-4-4-variant-independent/result.json   ← source-6-2-cube-addition-contracts-audit.js
//   mission-4-4-independent/result.json            ← source-6-2-pentacube-mission4-models-audit.js·contracts-audit.js
//   mission-4-5-6-variant-independent/oracle.json  ← source-6-2-e4-final-missions-questions-audit.js
//   mission-4-4-render-current/render-result.json  ← source-6-2-pentacube-mission4-renderer-compatibility-audit.js (브라우저 렌더 측정)
// 수학 결과(후보 칸, 모양 묶음, 남은 쌓기나무, 오른쪽에서 본 모양)는 앱 생성기·모델을 불러오지 않고 이 파일 안에서 따로 계산한다.
// 하드코딩한 값은 (1) 사람이 원본 쪽 그림에서 읽은 입력과 (2) 원본에 없는 변형 문항의 출제 입력(모양·무늬)뿐이다. 답·개수는 하드코딩하지 않는다.
// 렌더 측정만은 검사 대상이 렌더러 자체이므로 브라우저에서 지금 렌더러와 '검토 전 렌더러'(감사가 되돌리는 세 부분을 되돌린 것)를 함께 돌려 바이트를 비교한다.
// 사용: HSE_EVIDENCE_ROOT=<저장소 밖 폴더> node build.cjs [--skip-render]
//   렌더에는 HSE_PLAYWRIGHT_PATH(또는 playwright 모듈), HSE_CHROMIUM_EXECUTABLE이 필요하다. 저장소 감사용 정적 서버를 스스로 띄웠다 끈다(HSE_RENDER_PORT, 기본 18937).
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const repoRoot = path.resolve(__dirname, "..", "..", "..", "..");
const bankDir = path.join(repoRoot, "hselementary", "question-bank");
const { isEvidencePath } = require(path.join(bankDir, "audit-evidence-path.js"));
const evidenceRoot = process.env.HSE_EVIDENCE_ROOT;
if (!evidenceRoot || !isEvidencePath(evidenceRoot)) throw new Error("Set HSE_EVIDENCE_ROOT to an absolute folder outside the repository");
const OUT = path.join(evidenceRoot, "cube-addition");
const sha = bytes => crypto.createHash("sha256").update(bytes).digest("hex");
const writeJson = (rel, value) => { const file = path.join(OUT, rel); fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify(value, null, 2) + "\n"); return file; };

// ───────────── 1. 사람이 원본에서 읽은 입력 ─────────────
// 원본: 생각하는 황소 6-2 심화(정답수정) PDF. 좌표: x 오른쪽, y 위(바닥 y=0), z 깊이. 렌더 화면에서 x는 오른쪽 아래, z는 오른쪽 위(안쪽)로 보인다.
const SOURCE = {
  // PDF 36쪽(인쇄 38쪽) 예제 4-4: 한 줄로 선 기둥 4개, 왼쪽(위)부터 높이 1, 2, 2, 1(접착된 6개). 학생 메모 "1 2 2 1", 채점 답 "11가지".
  example44: { pdfPage: 36, printedPage: 38, columnHeights: [1, 2, 2, 1], handwrittenAnswer: 11 },
  // PDF 37쪽(인쇄 39쪽) Mission 4: 왼쪽 2층 기둥, 오른쪽 1층 하나, 그 사이 안쪽에 윗면만 보이는 연결 1개(바닥 L자 3개 + 한 끝 위 1개). 채점 답 "10가지".
  mission44: { pdfPage: 37, printedPage: 39, cells: [[0, 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1]], handwrittenAnswer: 10 },
  // PDF 37쪽(인쇄 39쪽) Mission 5: 가로 5(앞면), 높이 4, 세로 6(오른쪽 면). 색칠 칸(테두리 0부터):
  //   윗면 [x,z](z=0 앞줄): z=1 x1·2·3, z=2 x2, z=3 x2, z=4 x1·2·3 (I자) — 600dpi 칸 중심 밝기로 확인
  //   앞면 [x,y](y=0 맨 아래): x1~3 × y1~2 (가로 3·세로 2 직사각형)
  //   오른쪽 면 [z,y](z=0 앞쪽 끝): y1 z1~4, y2 z2·3 (계단 모양)
  //   채점 답 "56".
  mission45: { pdfPage: 37, printedPage: 39, dimensions: [5, 4, 6], faces: {
    top: [[1, 1], [2, 1], [3, 1], [2, 2], [2, 3], [1, 4], [2, 4], [3, 4]],
    front: [[1, 1], [2, 1], [3, 1], [1, 2], [2, 2], [3, 2]],
    right: [[1, 1], [2, 1], [3, 1], [4, 1], [2, 2], [3, 2]] }, handwrittenAnswer: 56 },
  // PDF 37쪽(인쇄 39쪽) Mission 6: 가로 3(B→C), 높이 3, 세로 2(C→D) 유리상자. (가) 위에서 본 모양 A D / B C 두 줄, (나) BEFC 정면 세 줄.
  //   (가) 뒷줄(A-D) [0,1,1], 앞줄(B-C) [1,0,0]; (나) 위부터 [1,0,0], [0,1,1], [0,1,0]. 학생 답 칸(CFGD): 위 왼쪽, 가운데 오른쪽, 아래 오른쪽.
  mission46: { pdfPage: 37, printedPage: 39, dimensions: [3, 3, 2], topRowsBackToFront: [[0, 1, 1], [1, 0, 0]], frontRowsTopToBottom: [[1, 0, 0], [0, 1, 1], [0, 1, 0]],
    handwrittenRightRowsTopToBottom: [[1, 0], [0, 1], [0, 1]] }
};
// 원본에 없는 변형(pool 1·2)의 출제 입력. 원본 읽기가 아니라 출제 명세(모델 정의를 글자로 옮겨 적음)이며, 답은 아래에서 따로 계산한다.
const AUTHORED = {
  example44ColumnHeights: { 1: [3, 2, 1], 2: [2, 1, 1, 2] },
  mission45: {
    1: { dimensions: [6, 4, 5], faces: { top: [[1, 1], [2, 1], [3, 1], [4, 1], [4, 2], [1, 3], [2, 3], [3, 3], [4, 3]], front: [[1, 1], [1, 2], [2, 1], [3, 1], [4, 1], [4, 2]], right: [[1, 1], [2, 1], [3, 1], [2, 2]] } },
    2: { dimensions: [5, 5, 5], faces: { top: [[1, 1], [2, 1], [3, 1], [2, 2], [2, 3]], front: [[2, 1], [1, 2], [2, 2], [3, 2], [2, 3]], right: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]] } }
  },
  mission46: {
    1: { topRowsBackToFront: [[0, 1, 1], [1, 0, 0]], frontRowsTopToBottom: [[0, 1, 1], [1, 0, 0], [0, 0, 1]] },
    2: { topRowsBackToFront: [[1, 0, 1], [1, 1, 0]], frontRowsTopToBottom: [[1, 1, 1], [1, 1, 1], [0, 0, 0]] }
  }
};

// ───────────── 2. 독립 기하 ─────────────
const key = p => p.join(",");
const byXYZ = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
const sortCells = cells => cells.map(c => [...c]).sort(byXYZ);
const DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const det3 = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
// 정육면체의 회전: 각 행·열에 ±1이 하나씩 있는 3×3 행렬(48개) 중 행렬식 +1인 것.
const ROTATIONS = (() => {
  const out = [];
  for (const perm of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]) for (let s = 0; s < 8; s++) {
    const m = [0, 1, 2].map(r => [0, 1, 2].map(c => (c === perm[r] ? ((s >> r) & 1 ? -1 : 1) : 0)));
    if (det3(m) === 1) out.push(m);
  }
  if (out.length !== 24 || new Set(out.map(m => JSON.stringify(m))).size !== 24) throw new Error("rotation group");
  return out;
})();
const FLOOR_ROTATIONS = ROTATIONS.filter(m => m[1][0] === 0 && m[1][1] === 1 && m[1][2] === 0);
if (FLOOR_ROTATIONS.length !== 4) throw new Error("floor rotations");
const apply = (m, c) => m.map(row => row[0] * c[0] + row[1] * c[1] + row[2] * c[2]);
const normalizedKey = cells => { const mn = [0, 1, 2].map(i => Math.min(...cells.map(c => c[i]))); return cells.map(c => c.map((n, i) => n - mn[i]).join(",")).sort().join(";"); };
const canonicalWith = group => cells => group.map(m => normalizedKey(cells.map(c => apply(m, c)))).sort()[0];
const canonical24 = canonicalWith(ROTATIONS), canonicalFloor = canonicalWith(FLOOR_ROTATIONS);
// 정규형 문자열을 쓰지 않는 직접 비교: 한쪽을 돌려 평행이동했을 때 점 집합이 같은가.
const sameSet = (a, b) => { if (a.length !== b.length) return false; const s = new Set(b.map(key)); return a.every(c => s.has(key(c))); };
const shift = cells => { const mn = [0, 1, 2].map(i => Math.min(...cells.map(c => c[i]))); return cells.map(c => c.map((n, i) => n - mn[i])); };
const congruentDirect = (a, b, group) => { const nb = shift(b); return group.some(m => sameSet(shift(a.map(c => apply(m, c))), nb)); };
function frontier(base) {
  const occ = new Set(base.map(key)), out = new Map();
  for (const c of base) for (const d of DIRS) { const p = c.map((n, i) => n + d[i]); if (!occ.has(key(p))) out.set(key(p), p); }
  return sortCells([...out.values()]);
}
const faceContacts = (base, p) => base.filter(c => Math.abs(c[0] - p[0]) + Math.abs(c[1] - p[1]) + Math.abs(c[2] - p[2]) === 1).length;
// 후보 위치를 직접 비교로 묶는다(합집합-찾기). 모든 쌍 i≤j를 비교하고 비교 수를 센다.
function partitionDirect(base, candidates, group) {
  const parent = candidates.map((_, i) => i), find = i => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  let pairs = 0;
  for (let i = 0; i < candidates.length; i++) for (let j = i; j < candidates.length; j++) {
    pairs++;
    const same = congruentDirect([...base, candidates[i]], [...base, candidates[j]], group);
    if (i === j && !same) throw new Error("self comparison failed");
    if (same) parent[find(j)] = find(i);
  }
  const groups = new Map();
  candidates.forEach((p, i) => { const r = find(i); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(p); });
  return { pairs, groups: [...groups.values()].map(sortCells) };
}
const parseKey = s => s.split(";").map(t => t.split(",").map(Number));

// ───────────── 3. 예제 4-4(쌓기나무 6개 + 1개) ─────────────
function example44() {
  const heights = { 0: SOURCE.example44.columnHeights, ...AUTHORED.example44ColumnHeights };
  const cases = []; let pairsTotal = 0, canonicalAgreement = true;
  for (let variant = 0; variant < 3; variant++) for (let level = 0; level < 3; level++) {
    const base = sortCells(heights[variant].flatMap((h, x) => Array.from({ length: h }, (_, y) => [x, y, 0])));
    const all = frontier(base);
    // level 0(납작한 모양): 더한 뒤 7개가 처음 모양과 같은 한 평면에 있어야 한다.
    const planeAxis = [0, 1, 2].find(i => new Set(base.map(c => c[i])).size === 1);
    const candidates = level === 0 ? all.filter(p => p[planeAxis] === base[0][planeAxis]) : all;
    const { pairs, groups } = partitionDirect(base, candidates, ROTATIONS);
    pairsTotal += pairs;
    const classes = groups.map(members => ({ canonical: canonical24([...base, members[0]]), memberAdditionCells: members, faceContacts: members.map(p => faceContacts(base, p)) }))
      .sort((a, b) => (a.canonical < b.canonical ? -1 : a.canonical > b.canonical ? 1 : 0));
    // 교차 확인: 정규형 문자열로 묶은 것과 같은가
    const byCanon = new Map(); for (const p of candidates) { const k = canonical24([...base, p]); byCanon.set(k, (byCanon.get(k) || 0) + 1); }
    if (byCanon.size !== classes.length || classes.some(g => byCanon.get(g.canonical) !== g.memberAdditionCells.length)) canonicalAgreement = false;
    const shapes = classes.length, placements = candidates.length;
    cases.push({ variant, level, baseCells: base, candidateScope: level === 0 ? "same-plane-as-base" : "every-face-neighbor", candidateCells: candidates, classes,
      distinctShapeCount: shapes, fixedBaseAttachmentPositionCount: placements, answer: level === 2 ? [shapes, placements] : shapes });
  }
  const v0 = cases.find(c => c.variant === 0 && c.level === 1);
  return {
    schema: "cube-addition-example-4-4-independent/v1", builder: "hselementary/question-bank/audit-evidence/cube-addition/build.cjs",
    decision: canonicalAgreement ? "pass-bounded-independent-coordinate-oracle" : "fail-direct-and-canonical-partitions-disagree",
    parentModelRead: false, authoredVariantInputsTranscribed: true,
    method: "frontier face-neighbors of the base; pairwise direct point-set congruence under the 24 proper rotations (all pairs i<=j per case); cross-checked by canonical keys",
    source: { ...SOURCE.example44, handwrittenAnswerMatchesVariant0Level1: v0.answer === SOURCE.example44.handwrittenAnswer },
    checks: { directPointSetPairsChecked: pairsTotal, rotationCount: ROTATIONS.length, canonicalPartitionAgreement: canonicalAgreement, cases: cases.length },
    cases
  };
}

// ───────────── 4. Mission 4-4(쌓기나무 4개 + 1개) ─────────────
function mission44() {
  const base = sortCells(SOURCE.mission44.cells), occ = new Set(base.map(key));
  const rigid = frontier(base);
  // 자연스럽게 쌓기: 바닥(y=0)에 놓거나 처음 쌓기나무 바로 위에 얹는다. 바닥 아래(y<0)나 떠 있는 자리는 안 된다.
  const natural = rigid.filter(p => p[1] === 0 || (p[1] > 0 && occ.has(key([p[0], p[1] - 1, p[2]]))));
  const rigidPart = partitionDirect(base, rigid, ROTATIONS), naturalFloor = partitionDirect(base, natural, FLOOR_ROTATIONS);
  const classes24 = rigidPart.groups.map(members => { const canon = canonical24([...base, members[0]]); return { canonicalNormalizedFiveCells: parseKey(canon), canonicalKey: canon, memberCandidates: members.map(p => ({ addedPositionXYZ: p, faceContacts: faceContacts(base, p), onFloor: p[1] === 0, naturallySupported: natural.some(q => key(q) === key(p)) })) }; })
    .sort((a, b) => (a.canonicalKey < b.canonicalKey ? -1 : 1));
  for (const g of classes24) if (g.memberCandidates.some(m => canonical24([...base, m.addedPositionXYZ]) !== g.canonicalKey)) throw new Error("direct and canonical partitions disagree");
  const naturalClasses = naturalFloor.groups.map(members => ({ canonicalFloorKey: canonicalFloor([...base, members[0]]), addedPositions: members })).sort((a, b) => (a.canonicalFloorKey < b.canonicalFloorKey ? -1 : 1));
  const mirrored = base.map(([x, y, z]) => [-x, y, z]);
  const groundOnly = rigid.filter(p => p[1] === 0), groundShapes = new Set(groundOnly.map(p => canonical24([...base, p]))).size;
  const counts = { rigid24Shapes: classes24.length, rigidPlacements: rigid.length, naturalFloorShapes: naturalClasses.length, naturalPlacements: natural.length, groundOnly24Shapes: groundShapes, groundOnlyPlacements: groundOnly.length };
  return {
    schema: "pentacube-mission-4-4-independent/v1", builder: "hselementary/question-bank/audit-evidence/cube-addition/build.cjs",
    // 원문 문장(돌렸을 때 같은 모양은 한 가지)만으로는 손에 들고 돌리는지(24가지 회전)·바닥 위에서만 돌리는지 갈리고, 두 해석의 답이 다르면 조건 확인이 필요하다.
    decision: counts.rigid24Shapes !== counts.naturalFloorShapes ? "source-condition-clarification-required" : "source-conditions-agree",
    parentModelRead: false,
    source: { ...SOURCE.mission44, handwrittenAnswerMatches: { naturalFloorShapes: counts.naturalFloorShapes === SOURCE.mission44.handwrittenAnswer, rigid24Shapes: counts.rigid24Shapes === SOURCE.mission44.handwrittenAnswer } },
    sourceCellsXYZ: base,
    sourceShapeChiral: canonical24(base) !== canonical24(mirrored),
    counts,
    scenarios: [
      { name: "rigid-whole-face-attachment", rule: "any empty face-neighbor of the glued four-cube shape", addedPositions: rigid, shapeCount24: counts.rigid24Shapes },
      { name: "natural-fixed-floor-stacking", rule: "on the floor (y=0) or directly on top of an original cube", addedPositions: natural, floorRotationShapeCount: counts.naturalFloorShapes, floorClasses: naturalClasses }
    ],
    classes24,
    checks: { directPointSetPairsChecked: rigidPart.pairs + naturalFloor.pairs, rotationCount: ROTATIONS.length, floorRotationCount: FLOOR_ROTATIONS.length }
  };
}

// ───────────── 5. Mission 4-5(색칠한 칸 빼내기)·4-6(투명 상자 오른쪽 모습) ─────────────
function mission45Case(variant, level, spec) {
  const [w, h, d] = spec.dimensions, active = level === 0 ? ["top", "right"] : ["top", "front", "right"];
  const inside = [], remaining = [], overlap = [];
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) for (let z = 0; z < d; z++) {
    // 칸이 빠지는 조건: 그 칸을 지나는 수직 줄의 바깥 끝 칸이 색칠되어 있다.
    let hits = 0;
    if (active.includes("top") && spec.faces.top.some(([a, b]) => a === x && b === z)) hits++;
    if (active.includes("front") && spec.faces.front.some(([a, b]) => a === x && b === y)) hits++;
    if (active.includes("right") && spec.faces.right.some(([a, b]) => a === z && b === y)) hits++;
    inside.push([x, y, z]); if (!hits) remaining.push([x, y, z]); if (hits >= 2) overlap.push([x, y, z]);
  }
  return { variant, level, dimensions: spec.dimensions, activeFaces: active, totalCount: inside.length, remainingCount: remaining.length, removedCount: inside.length - remaining.length, overlapCount: overlap.length,
    remainingCellsXYZ: sortCells(remaining), overlapAtLeastTwoCellsXYZ: sortCells(overlap) };
}
function mission46Case(variant, level, spec) {
  const [w, h, d] = SOURCE.mission46.dimensions, cells = [];
  for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) for (let z = 0; z < d; z++) cells.push([x, y, z]);
  // 18칸의 모든 부분집합(2^18)을 직접 만들어, 위·앞에서 본 모양이 주어진 것과 같은 배치를 모두 찾는다.
  // 위: 뒷줄(z=d-1)이 첫 줄, 칸 x. 앞(BEFC): 위층(y=h-1)이 첫 줄, 칸 x. 오른쪽(CFGD): 위층이 첫 줄, 왼쪽 칸이 앞(C·F 쪽, z=0).
  const topTarget = JSON.stringify(spec.topRowsBackToFront), frontTarget = JSON.stringify(spec.frontRowsTopToBottom), views = new Map();
  let consistent = 0, minBlack = Infinity, maxBlack = -Infinity;
  for (let mask = 0; mask < 1 << cells.length; mask++) {
    const top = Array.from({ length: d }, () => Array(w).fill(0)), front = Array.from({ length: h }, () => Array(w).fill(0)), right = Array.from({ length: h }, () => Array(d).fill(0));
    let black = 0;
    for (let i = 0; i < cells.length; i++) if (mask & (1 << i)) { const [x, y, z] = cells[i]; black++; top[d - 1 - z][x] = 1; front[h - 1 - y][x] = 1; right[h - 1 - y][z] = 1; }
    if (JSON.stringify(top) !== topTarget || JSON.stringify(front) !== frontTarget) continue;
    consistent++; minBlack = Math.min(minBlack, black); maxBlack = Math.max(maxBlack, black);
    const r = JSON.stringify(right); views.set(r, (views.get(r) || 0) + 1);
  }
  const unique = views.size === 1, rightRows = unique ? JSON.parse([...views.keys()][0]) : null;
  return { variant, level, topRowsBackToFront: spec.topRowsBackToFront, frontRowsTopToBottom: spec.frontRowsTopToBottom, testedSubsets: 1 << cells.length, consistentArrangementCount: consistent,
    distinctRightViews: views.size, rightViewDetermined: unique, rightRowsTopToBottom: rightRows, expectedResponseRows: unique ? (level === 0 ? [rightRows[0]] : rightRows) : null,
    minBlackCount: consistent ? minBlack : null, maxBlackCount: consistent ? maxBlack : null };
}
function missions456() {
  const m5 = [], m6 = [];
  for (let variant = 0; variant < 3; variant++) for (let level = 0; level < 3; level++) {
    m5.push(mission45Case(variant, level, variant === 0 ? SOURCE.mission45 : AUTHORED.mission45[variant]));
    m6.push(mission46Case(variant, level, variant === 0 ? SOURCE.mission46 : AUTHORED.mission46[variant]));
  }
  const m5Source = m5.find(c => c.variant === 0 && c.level === 1), m6Source = m6.find(c => c.variant === 0 && c.level === 1);
  return {
    schema: "e4-mission-4-5-6-independent/v1", builder: "hselementary/question-bank/audit-evidence/cube-addition/build.cjs", parentModelRead: false, authoredVariantInputsTranscribed: true,
    decision: m6.every(c => c.rightViewDetermined) ? "pass-independent-enumeration" : "fail-right-view-not-determined",
    mission5: { source: { ...SOURCE.mission45, handwrittenAnswerMatches: m5Source.remainingCount === SOURCE.mission45.handwrittenAnswer },
      method: "every unit cube of the filled box; removed when a painted cell on an active face lies on its perpendicular row", cases: m5 },
    mission6: { source: { ...SOURCE.mission46, handwrittenAnswerMatches: JSON.stringify(m6Source.rightRowsTopToBottom) === JSON.stringify(SOURCE.mission46.handwrittenRightRowsTopToBottom) },
      method: "all 2^18 black/glass assignments; keep those whose top and BEFC views match; collect CFGD views", cases: m6 }
  };
}

// ───────────── 6. 렌더 측정(Mission 4-4 렌더러 확장이 예전 그림 37장을 바꾸지 않았는가) ─────────────
// 감사가 되돌리는 세 부분(개수·보이는 정도 검사)과 같은 것. 되돌린 결과의 해시가 예전 manifest의 렌더러 해시와 같아야 '검토 전 렌더러'로 인정한다.
const GUARD_HUNKS = [
  [` const baseCount={"6-2-u3-e4-example-4":6,"6-2-u3-e4-mission-4":4}[model?.sourceItemId];\n if(!baseCount||model.baseCubeCount!==baseCount||model.cells?.length!==baseCount||!models?.rotations||!["given","class"].includes(kind))throw new RangeError("Unsupported addition figure");`, ` if(model?.sourceItemId!=="6-2-u3-e4-example-4"||model.baseCubeCount!==6||model.cells?.length!==6||!models?.rotations||!["given","class"].includes(kind))throw new RangeError("Unsupported addition figure");`],
  [`  const partial=model.cells.filter((cell,index)=>visibility.completeFaces[index]===0);\n  // Mission 4 supplies four cubes; its rear connector has a visible top wedge.\n  const sourceWedge=model.sourceItemId==="6-2-u3-e4-mission-4"&&partial.length===1&&key(partial[0])==="0,0,1"&&visibility.readableCubeCount===3;\n  if(visibility.visibleCubeCount!==baseCount||visibility.readableCubeCount!==baseCount&&!sourceWedge)throw new Error("Source cube visibility does not match its declared source profile");`, `  if(visibility.visibleCubeCount!==6||visibility.readableCubeCount!==6)throw new Error("The six source cubes must have readable faces");`],
  [` if(best.visibility.visibleCubeCount!==baseCount+1||best.visibility.readableCubeCount!==baseCount+1||best.visibility.addedSamples<9)throw new Error("A second view is required to show every cube and the added position");`, ` if(best.visibility.visibleCubeCount!==7||best.visibility.readableCubeCount!==7||best.visibility.addedSamples<9)throw new Error("A second view is required to show every cube and the added position");`]
];
async function renderMeasurement() {
  const rendererFile = "source-6-2-cube-addition-renderer.mjs", stackFile = "source-6-2-stack-renderer.mjs";
  const lf = file => fs.readFileSync(path.join(bankDir, file), "utf8").replace(/\r\n/g, "\n");
  const current = lf(rendererFile), manifest = JSON.parse(fs.readFileSync(path.join(bankDir, "assets/source-6-2-cube-addition/manifest.json"), "utf8"));
  let original = current;
  for (const [now, before] of GUARD_HUNKS) { if (!original.includes(now)) throw new Error("reviewed guard hunk not found"); original = original.replace(now, before); }
  if (sha(original) !== manifest.geometryHashes[rendererFile]) throw new Error("the reverted renderer is not the legacy renderer");
  // manifest의 해시는 Windows(CRLF로 받은 파일)에서 잰 것일 수 있어 LF·CRLF 둘 다 받는다(감사의 렌더러 해시 비교와 같은 방식).
  const stackText = lf(stackFile), stackSha = sha(stackText), stackMatches = [stackSha, sha(stackText.replace(/\n/g, "\r\n"))].includes(manifest.geometryHashes[stackFile]);
  const port = Number(process.env.HSE_RENDER_PORT || 18937), { spawn } = require("node:child_process");
  const server = spawn(process.execPath, [path.join(bankDir, "audit-static-server.cjs"), String(port), repoRoot], { stdio: "ignore" });
  const { chromium } = require(process.env.HSE_PLAYWRIGHT_PATH || "playwright");
  const browser = await chromium.launch({ headless: true, executablePath: process.env.HSE_CHROMIUM_EXECUTABLE });
  const checks = [];
  let gpu = null;
  try {
    await new Promise(r => setTimeout(r, 800));
    const base = `http://127.0.0.1:${port}/hselementary/question-bank/`;
    const page = await browser.newPage(), errors = [];
    page.on("pageerror", e => errors.push(e.message));
    // '검토 전 렌더러'는 저장소에 파일을 만들지 않고 브라우저 요청을 가로채 같은 폴더 주소로 준다(상대 import가 같게 풀리도록).
    await page.route(`${base}source-6-2-cube-addition-renderer.legacy-review.mjs`, route => route.fulfill({ status: 200, contentType: "text/javascript; charset=utf-8", body: original }));
    await page.goto(`${base}audit-evidence/cube-addition/render-harness.html`);
    await page.waitForFunction(() => window.harnessReady === true, null, { timeout: 30000 });
    gpu = await page.evaluate(() => { try { const g = document.createElement("canvas").getContext("webgl"), e = g.getExtension("WEBGL_debug_renderer_info"); return e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : null; } catch { return null; } });
    for (const asset of manifest.assets) {
      const r = await page.evaluate(a => window.renderLegacyAssetBoth(a), asset);
      const cur = Buffer.from(r.current.url.split(",")[1], "base64"), old = Buffer.from(r.legacy.url.split(",")[1], "base64");
      const repoBytes = fs.readFileSync(path.join(bankDir, "assets/source-6-2-cube-addition", asset.file));
      checks.push({ file: asset.file, sha256: sha(cur), manifestSha256: asset.sha256, repoFileSha256: sha(repoBytes), legacyRendererSha256: sha(old),
        byteEqualToCommittedAsset: sha(cur) === asset.sha256, currentEqualsLegacyRendererSameBrowser: sha(cur) === sha(old),
        width: r.current.width, height: r.current.height, cubeCount: r.current.cubeCount, readableCubeCount: r.current.readableCubeCount,
        geometryMatchesManifest: r.current.width === asset.width && r.current.height === asset.height && r.current.cubeCount === asset.cubeCount && r.current.readableCubeCount === asset.readableCubeCount });
    }
    if (errors.length) throw new Error(`page errors: ${errors.join("; ")}`);
  } finally { await browser.close(); server.kill(); }
  const allBytes = checks.every(c => c.byteEqualToCommittedAsset), allDiff = checks.every(c => c.currentEqualsLegacyRendererSameBrowser && c.geometryMatchesManifest && c.repoFileSha256 === c.manifestSha256);
  // 예전 Windows 렌더는 커밋된 PNG와 바이트가 같았다(status passed-prototype-candidate). 다른 GPU·OS에서는 바이트가 같을 수 없으므로,
  // 같은 브라우저에서 지금 렌더러와 검토 전 렌더러의 출력이 바이트까지 같고 기하(칸 수·읽히는 칸 수·크기)가 manifest와 같으면 별도 상태로 기록한다.
  const status = allBytes && allDiff ? "passed-prototype-candidate" : allDiff && stackMatches ? "passed-same-browser-differential" : "failed";
  return { schema: "cube-addition-render-current/v2", builder: "hselementary/question-bank/audit-evidence/cube-addition/build.cjs", status,
    platform: `${process.platform}-${process.arch}`, webglRenderer: gpu, runtimeHashes: { [rendererFile]: sha(current), [stackFile]: stackSha },
    legacyRendererSha256: sha(original), legacyRendererMatchesManifest: true, stackRendererMatchesManifest: stackMatches,
    committedAssetByteMatches: checks.filter(c => c.byteEqualToCommittedAsset).length, sameBrowserDifferentialMatches: checks.filter(c => c.currentEqualsLegacyRendererSameBrowser).length,
    legacyByteChecks: checks };
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const written = [];
  const ex = example44(); written.push(writeJson("example-4-4-variant-independent/result.json", ex));
  const m4 = mission44(); written.push(writeJson("mission-4-4-independent/result.json", m4));
  const m56 = missions456(); written.push(writeJson("mission-4-5-6-variant-independent/oracle.json", m56));
  const summary = {
    example44: { decision: ex.decision, pairs: ex.checks.directPointSetPairsChecked, answers: ex.cases.map(c => `v${c.variant}L${c.level}:${JSON.stringify(c.answer)}`), handwritten: ex.source.handwrittenAnswerMatchesVariant0Level1 },
    mission44: { decision: m4.decision, chiral: m4.sourceShapeChiral, counts: m4.counts, handwritten: m4.source.handwrittenAnswerMatches },
    mission5: m56.mission5.cases.map(c => `v${c.variant}L${c.level}:${c.remainingCount}/${c.overlapCount}`), mission5Handwritten: m56.mission5.source.handwrittenAnswerMatches,
    mission6: m56.mission6.cases.map(c => `v${c.variant}L${c.level}:${JSON.stringify(c.expectedResponseRows)}[${c.consistentArrangementCount}]`), mission6Handwritten: m56.mission6.source.handwrittenAnswerMatches
  };
  if (!process.argv.includes("--skip-render")) {
    const render = await renderMeasurement(); written.push(writeJson("mission-4-4-render-current/render-result.json", render));
    summary.render = { status: render.status, webgl: render.webglRenderer, committedAssetByteMatches: render.committedAssetByteMatches, sameBrowserDifferentialMatches: render.sameBrowserDifferentialMatches, total: render.legacyByteChecks.length };
  }
  summary.files = written.map(f => ({ file: path.relative(OUT, f), sha256: sha(fs.readFileSync(f)) }));
  console.log(JSON.stringify(summary, null, 1));
})().catch(error => { console.error(error); process.exitCode = 1; });
