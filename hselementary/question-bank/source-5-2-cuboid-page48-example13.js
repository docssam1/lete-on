(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE48_E13 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e1-example-3";
  const generatorKey = "source52CuboidFourPiecesPage48Example13";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 44, sourcePrintedPage: 48 });
  const source = Object.freeze({ width: 7, depth: 5, height: 3, xCutRatio: 1 / 3, depthCutRatio: 0.43 });

  function verifyModel() {
    const { width, depth, height } = source;
    for (const [xCutRatio, depthCutRatio] of [[source.xCutRatio, source.depthCutRatio], [0.19, 0.28], [0.67, 0.81]]) {
      if (xCutRatio <= 0 || xCutRatio >= 1 || depthCutRatio <= 0 || depthCutRatio >= 1) throw new Error("두 절단은 각각 직육면체 안쪽에 있어야 합니다.");
      const cutWidths = [width * xCutRatio, width * (1 - xCutRatio)];
      const cutDepths = [depth * depthCutRatio, depth * (1 - depthCutRatio)];
      const cutPieces = cutWidths.flatMap(pieceWidth => cutDepths.map(pieceDepth => ({ width: pieceWidth, depth: pieceDepth, height })));
      const cutTotals = [
        cutPieces.reduce((sum, piece) => sum + piece.width, 0),
        cutPieces.reduce((sum, piece) => sum + piece.depth, 0),
        cutPieces.reduce((sum, piece) => sum + piece.height, 0)
      ];
      const cutEdgeTotal = cutPieces.reduce((sum, piece) => sum + 4 * (piece.width + piece.depth + piece.height), 0);
      if (cutPieces.length !== 4 || Math.abs(cutTotals[0] - 14) > 1e-9 || Math.abs(cutTotals[1] - 10) > 1e-9 || cutTotals[2] !== 12 || Math.abs(cutEdgeTotal - 144) > 1e-9) {
        throw new Error("절단 위치와 관계없이 네 조각의 모서리 합은 144cm여야 합니다.");
      }
    }
    const widths = [width * source.xCutRatio, width * (1 - source.xCutRatio)];
    const depths = [depth * source.depthCutRatio, depth * (1 - source.depthCutRatio)];
    const pieces = widths.flatMap(pieceWidth => depths.map(pieceDepth => Object.freeze({ width: pieceWidth, depth: pieceDepth, height })));
    if (pieces.length !== 4 || pieces.some(piece => piece.width <= 0 || piece.depth <= 0 || piece.height !== 3)) throw new Error("원문처럼 네 개의 양의 크기 직육면체가 만들어져야 합니다.");
    const sumWidth = pieces.reduce((sum, piece) => sum + piece.width, 0);
    const sumDepth = pieces.reduce((sum, piece) => sum + piece.depth, 0);
    const sumHeight = pieces.reduce((sum, piece) => sum + piece.height, 0);
    const sumPieceEdgeLengths = pieces.reduce((sum, piece) => sum + 4 * (piece.width + piece.depth + piece.height), 0);
    if (Math.abs(sumWidth - 14) > 1e-9 || Math.abs(sumDepth - 10) > 1e-9 || sumHeight !== 12 || Math.abs(sumPieceEdgeLengths - 144) > 1e-9) {
      throw new Error("네 조각의 전체 모서리 길이 합은 144cm여야 합니다.");
    }
    return Object.freeze({ width, depth, height, pieces: pieces.map(piece => Object.freeze({ ...piece })), sumWidth, sumDepth, sumHeight,
      edgeCount: 12, answerCm: 144, formula: "4 × (2 × 7 + 2 × 5 + 4 × 3)" });
  }

  function diagram() {
    verifyModel();
    const edge = (x1, y1, x2, y2, cls = "edge") => `<line class="source52-p48e13-${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    const label = (x, y, value, cls = "dimension") => `<text class="source52-p48e13-${cls}" x="${x}" y="${y}">${value}</text>`;
    const A = [110, 270], B = [460, 270], C = [560, 170], D = [210, 170];
    const At = [110, 120], Bt = [460, 120], Ct = [560, 20], Dt = [210, 20];
    const xRatio = source.xCutRatio, dRatio = source.depthCutRatio;
    const xf = A[0] + (B[0] - A[0]) * xRatio;
    const xb = D[0] + (C[0] - D[0]) * xRatio;
    const yf = At[1] + (Dt[1] - At[1]) * dRatio;
    const yr = Bt[1] + (Ct[1] - Bt[1]) * dRatio;
    const yFrontSide = B[1] + (C[1] - B[1]) * dRatio;

    const outer = [
      edge(...At, ...Bt), edge(...Bt, ...Ct), edge(...Ct, ...Dt), edge(...Dt, ...At),
      edge(...At, ...A), edge(...A, ...B), edge(...B, ...Bt), edge(...B, ...C), edge(...C, ...Ct),
    ].join("");
    const cuts = [
      edge(xf, At[1], xf, A[1], "cut-edge"), edge(xf, At[1], xb, Dt[1], "cut-edge"),
      edge(At[0] + (Dt[0] - At[0]) * dRatio, yf, Bt[0] + (Ct[0] - Bt[0]) * dRatio, yf, "cut-edge"), edge(Bt[0] + (Ct[0] - Bt[0]) * dRatio, yr, B[0] + (C[0] - B[0]) * dRatio, yFrontSide, "cut-edge")
    ].join("");
    // 교재처럼 길이는 모서리 바깥쪽 점선 호로 나타낸다(가로 7cm 호 가운데에 글자).
    const arc = (x1, y1, x2, y2, bulge) => { const L = Math.hypot(x2 - x1, y2 - y1), nx = (y2 - y1) / L, ny = -(x2 - x1) / L; return `<path class="source52-p48e13-dimension-line" style="stroke:#222;stroke-width:1;stroke-dasharray:4 3" d="M${x1} ${y1} Q${(x1 + x2) / 2 + nx * bulge * 2} ${(y1 + y2) / 2 + ny * bulge * 2} ${x2} ${y2}"/>`; };
    const dimensionLines = [
      arc(B[0], B[1], A[0], A[1], 22), `<rect x="250" y="279" width="70" height="28" fill="#fff" stroke="none"/>`,
      arc(C[0], C[1], B[0], B[1], 14), arc(Ct[0], Ct[1], C[0], C[1], 12)
    ].join("");
    const arrows = "";
    return `<svg class="source52-p48e13-diagram" viewBox="65 -2 600 350" role="img" aria-label="가로 7cm, 세로 5cm, 높이 3cm인 직육면체를 밑면의 두 방향으로 잘라 네 개의 직육면체로 나눈 그림" xmlns="http://www.w3.org/2000/svg"><g class="source52-p48e13-solid">${outer}${cuts}</g><g class="source52-p48e13-dimensions">${dimensionLines}${arrows}${label(285,302,"7cm")}${label(548,250,"5cm")}${label(612,100,"3cm")}</g></svg>`;
  }

  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
const relabel=(svg,w,d,h)=>svg.replace('가로 7cm, 세로 5cm, 높이 3cm',`가로 ${w}cm, 세로 ${d}cm, 높이 ${h}cm`).replace('>7cm<',`>${w}cm<`).replace('>5cm<',`>${d}cm<`).replace('>3cm<',`>${h}cm<`);
const variantOf=(w,d,h)=>{const sw=2*w,sd=2*d,sh=4*h,t=4*(sw+sd+sh);return {answer:`${t}cm`,prompt:`<p>가로, 세로, 높이가 각각 ${w}cm, ${d}cm, ${h}cm인 직육면체를 그림과 같이 네 개의 작은 직육면체로 잘랐다. 네 개의 직육면체에 있는 모서리의 길이를 모두 더하면 몇 cm인가?</p>${relabel(diagram(),w,d,h)}`,solution:`<p>절단 위치가 달라도 네 조각의 가로 길이 합은 원래 가로의 두 배, 세로 길이 합은 원래 세로의 두 배입니다.</p><ol><li>네 조각에서 가로 길이의 합은 2×${w}=${sw}cm입니다.</li><li>세로 길이의 합은 2×${d}=${sd}cm이고, 높이 길이의 합은 4×${h}=${sh}cm입니다.</li><li>직육면체 한 개의 모서리 길이 합은 가로·세로·높이 합의 4배입니다. 따라서 네 조각의 모서리 길이 합은 <strong>4×(${sw}+${sd}+${sh})=${t}cm</strong>입니다.</li></ol><p class="source52-p48e13-final-answer">답: ${t}cm</p>`};};
const VARIANTS=Object.freeze([variantOf(14,10,6),variantOf(9,6,4)]);
function makeQuestion(pool=0){const q=makeQuestion0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function makeQuestion0() {
    const answerModel = verifyModel();
    const prompt = `<div class="source52-p48e13-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>가로, 세로, 높이가 각각 7cm, 5cm, 3cm인 직육면체를 그림과 같이 네 개의 작은 직육면체로 잘랐다. 네 개의 직육면체에 있는 모서리의 길이를 모두 더하면 몇 cm인가?</p>${diagram()}</div>`;
    const solution = `<div class="source52-p48e13-solution" data-source-answer="${sourceItemId}"><p>절단 위치가 달라도 네 조각의 가로 길이 합은 원래 가로의 두 배, 세로 길이 합은 원래 세로의 두 배입니다.</p><ol><li>네 조각에서 가로 길이의 합은 2×7=14cm입니다.</li><li>세로 길이의 합은 2×5=10cm이고, 높이 길이의 합은 4×3=12cm입니다.</li><li>직육면체 한 개의 모서리 길이 합은 가로·세로·높이 합의 4배입니다. 따라서 네 조각의 모서리 길이 합은 <strong>4×(14+10+12)=144cm</strong>입니다.</li></ol><p class="source52-p48e13-final-answer">답: 144cm</p></div>`;
    return Object.freeze({ prompt, answer: "144cm", solution, sourceItemId, generator: generatorKey, variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0,
      verifiedVariantId: `${sourceItemId}:source-two-direction-four-piece-cut`, difficultyOffset: 0, difficultyLevel: 2, difficultyRank: 2,
      sourceStructurePreserved: true, answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-four-piece-edge-sum-partition-model", generationMode: "fixed-verified-pool", verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P48E13Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? (type.id === sourceItemId || type.id === "5-2-u5-t1-3") && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && [0,1,2].includes(Number(variant)) ? makeQuestion(Number(variant)) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P48E13Installed", { value: true });
    return true;
  }

  return Object.freeze({ definition, source, verifyModel, diagram, makeQuestion, install });
});
