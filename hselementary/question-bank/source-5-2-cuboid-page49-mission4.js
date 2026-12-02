(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE49_M4 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e1-mission-4";
  const generatorKey = "source52Cuboid27CubesPage49Mission4";
  const dimensions = Object.freeze({ width: 3, height: 3, depth: 3 });
  const pieceCount = dimensions.width * dimensions.height * dimensions.depth;
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 45, sourcePrintedPage: 49 });

  function verifyModel() {
    const { width, height, depth } = dimensions;
    if (width !== 3 || height !== 3 || depth !== 3) throw new Error("원문 격자는 가로 3칸, 높이 3칸, 깊이 3칸이어야 합니다.");
    const frontPieces = width * height;
    if (frontPieces !== 9 || pieceCount !== 27) throw new Error("격자 한 칸씩 나뉜 조각은 27개 격자 조각이어야 합니다.");
    return Object.freeze({ ...dimensions, frontPieces, pieceCount, formula: "3³ + 2³ + 1³", answer: 36,
      interpretation: "모든 격자 경계 정육면체를 세고 전체를 포함한다" });
  }

  function diagram() {
    verifyModel();
    const edge = (x1, y1, x2, y2, cls = "outline") => `<line class="source52-p49m4-${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    const frontLeft = 50, frontTop = 68, cell = 55, depthX = 22, depthY = 17;
    const frontRight = frontLeft + 3 * cell, frontBottom = frontTop + 3 * cell;
    const backLeft = frontLeft + 3 * depthX, backRight = frontRight + 3 * depthX;
    const backTop = frontTop - 3 * depthY, backBottom = frontBottom - 3 * depthY;
    const lines = [];
    // Front: three columns by three rows.
    for (let x = 1; x < 3; x++) lines.push(edge(frontLeft + x * cell, frontTop, frontLeft + x * cell, frontBottom, "grid"));
    for (let y = 1; y < 3; y++) lines.push(edge(frontLeft, frontTop + y * cell, frontRight, frontTop + y * cell, "grid"));
    // Top: three columns by three depth rows.
    for (let x = 1; x < 3; x++) lines.push(edge(frontLeft + x * cell, frontTop, frontLeft + x * cell + 3 * depthX, backTop, "grid"));
    for (let z = 1; z < 3; z++) lines.push(edge(frontLeft + z * depthX, frontTop - z * depthY, frontRight + z * depthX, frontTop - z * depthY, "grid"));
    // Right: three depth columns by three rows.
    for (let z = 1; z < 3; z++) lines.push(edge(frontRight + z * depthX, frontTop - z * depthY, frontRight + z * depthX, frontBottom - z * depthY, "grid"));
    for (let y = 1; y < 3; y++) lines.push(edge(frontRight, frontTop + y * cell, backRight, frontTop + y * cell - 3 * depthY, "grid"));
    const outline = [
      edge(frontLeft, frontTop, frontRight, frontTop), edge(frontRight, frontTop, frontRight, frontBottom),
      edge(frontRight, frontTop, backRight, backTop),
      edge(backRight, backTop, backRight, backBottom), edge(backRight, backBottom, frontRight, frontBottom),
      edge(frontRight, frontBottom, frontLeft, frontBottom), edge(frontLeft, frontBottom, frontLeft, frontTop),
      edge(frontLeft, frontTop, backLeft, backTop), edge(backLeft, backTop, backRight, backTop)
    ].join("");
    // 교재 그림은 바깥 모서리와 격자선 굵기가 같다(바깥선 강조 없음).
    return `<svg class="source52-p49m4-diagram" viewBox="0 0 430 245" role="img" aria-label="그어진 선을 따라 가로 세 칸, 높이 세 칸, 깊이 세 칸으로 나뉜 직육면체" xmlns="http://www.w3.org/2000/svg"><g>${lines.join("")}${outline.replace(/class="source52-p49m4-outline"/g, 'class="source52-p49m4-outline" style="stroke-width:1.7"')}</g></svg>`;
  }

  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: n×n×n 칸으로 나뉜 쌓기나무 정육면체(원본 diagram의 3을 n으로 바꾼 같은 양식, 그림 크기는 비슷하게 줄임).
function diagramV(n){const edge=(x1,y1,x2,y2,cls="outline")=>`<line class="source52-p49m4-${cls}" x1="${+x1.toFixed(1)}" y1="${+y1.toFixed(1)}" x2="${+x2.toFixed(1)}" y2="${+y2.toFixed(1)}"/>`;
const frontLeft=50,frontTop=68,cell=165/n,depthX=66/n,depthY=51/n,frontRight=frontLeft+n*cell,frontBottom=frontTop+n*cell,backLeft=frontLeft+n*depthX,backRight=frontRight+n*depthX,backTop=frontTop-n*depthY,backBottom=frontBottom-n*depthY,lines=[];
for(let x=1;x<n;x++)lines.push(edge(frontLeft+x*cell,frontTop,frontLeft+x*cell,frontBottom,"grid"));for(let y=1;y<n;y++)lines.push(edge(frontLeft,frontTop+y*cell,frontRight,frontTop+y*cell,"grid"));
for(let x=1;x<n;x++)lines.push(edge(frontLeft+x*cell,frontTop,frontLeft+x*cell+n*depthX,backTop,"grid"));for(let z=1;z<n;z++)lines.push(edge(frontLeft+z*depthX,frontTop-z*depthY,frontRight+z*depthX,frontTop-z*depthY,"grid"));
for(let z=1;z<n;z++)lines.push(edge(frontRight+z*depthX,frontTop-z*depthY,frontRight+z*depthX,frontBottom-z*depthY,"grid"));for(let y=1;y<n;y++)lines.push(edge(frontRight,frontTop+y*cell,backRight,frontTop+y*cell-n*depthY,"grid"));
const outline=[edge(frontLeft,frontTop,frontRight,frontTop),edge(frontRight,frontTop,frontRight,frontBottom),edge(frontRight,frontTop,backRight,backTop),edge(backRight,backTop,backRight,backBottom),edge(backRight,backBottom,frontRight,frontBottom),edge(frontRight,frontBottom,frontLeft,frontBottom),edge(frontLeft,frontBottom,frontLeft,frontTop),edge(frontLeft,frontTop,backLeft,backTop),edge(backLeft,backTop,backRight,backTop)].join("");
return `<svg class="source52-p49m4-diagram" viewBox="0 0 430 245" role="img" aria-label="그어진 선을 따라 가로 ${n}칸, 높이 ${n}칸, 깊이 ${n}칸으로 나뉜 직육면체" xmlns="http://www.w3.org/2000/svg"><g>${lines.join("")}${outline.replace(/class="source52-p49m4-outline"/g,'class="source52-p49m4-outline" style="stroke-width:1.7"')}</g></svg>`;}
const KW={1:'한',2:'두',3:'세',4:'네',5:'다섯'};
const variantOf=n=>{const parts=[];let tot=0;for(let k=1;k<=n;k++){const c=(n-k+1)**3;tot+=c;parts.push({k,c});}
return {answer:`${tot}개`,prompt:`<p>다음 그림은 쌓기나무 ${n**3}개로 만든 정육면체입니다. 이 도형에서 선을 따라 잘라서 만들 수 있는 크고 작은 정육면체가 모두 몇 개인가? (단, 그대로 둔 전체 모양도 한 가지로 봅니다.)</p>${diagramV(n)}`,solution:`<p>격자선으로 만들 수 있는 정육면체를 크기별로 빠짐없이 세어 봅시다. 전체 모양도 한 가지로 셉니다.</p><ol>${parts.map(({k,c})=>k===1?`<li>한 칸짜리 정육면체는 ${n}×${n}×${n}=${c}개입니다.</li>`:k===n?`<li>${KW[k]} 칸짜리 정육면체는 전체 모양 1개입니다.${''}</li>`:`<li>${KW[k]} 칸짜리는 시작 칸이 각 방향에 ${n-k+1}개씩이므로 ${n-k+1}×${n-k+1}×${n-k+1}=${c}개입니다.</li>`).join('')}</ol><p>따라서 모두 ${parts.map(p=>p.c).join('+')}=<strong>${tot}</strong>개입니다.</p><p class="source52-p49m4-final-answer">답: ${tot}개</p>`,answerVisual:diagramV(n),answerModel:{width:n,height:n,depth:n,pieceCount:n**3,formula:parts.map(p=>`${n-p.k+1}³`).join(' + '),answer:tot}};};
const VARIANTS=Object.freeze([variantOf(4),variantOf(5)]);
function makeQuestion(pool=0){const q=makeQuestion0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function makeQuestion0() {
    const answerModel = verifyModel();
    const prompt = `<div class="source52-p49m4-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음 그림은 쌓기나무 27개로 만든 정육면체입니다. 이 도형에서 선을 따라 잘라서 만들 수 있는 크고 작은 정육면체가 모두 몇 개인가? (단, 그대로 둔 전체 모양도 한 가지로 봅니다.)</p>${diagram()}</div>`;
    const solution = `<div class="source52-p49m4-solution" data-source-answer="${sourceItemId}"><p>격자선으로 만들 수 있는 정육면체를 크기별로 빠짐없이 세어 봅시다. 전체 모양도 한 가지로 셉니다.</p><ol><li>한 칸짜리 정육면체는 3×3×3=27개입니다.</li><li>두 칸짜리는 시작 칸이 각 방향에 2개씩이므로 2×2×2=8개입니다.</li><li>세 칸짜리 정육면체는 전체 모양 1개입니다. 따라서 모두 27+8+1=<strong>36</strong>개입니다.</li></ol><p class="source52-p49m4-final-answer">답: 36개</p></div>`;
    return Object.freeze({ prompt, answer: "36개", solution, answerVisual: diagram(), sourceItemId, generator: generatorKey, variant: 0, variantIndex: 0,
      poolIndex: 0, verifiedPoolIndex: 0, verifiedVariantId: `${sourceItemId}:all-grid-cubes-including-whole`, difficultyOffset: 0,
      difficultyLevel: 2, difficultyRank: 2, sourceStructurePreserved: true, answerVisualRequired: true,
      answerVisualStatus: "verified-reconstruction", publisherKeyVerified: false, publisherAnswerVerified: false,
      handwrittenAnswerVerified: false, answerVerification: "independent-grid-cube-count-including-whole", generationMode: "fixed-verified-pool",
      verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P49M4Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && [0,1,2].includes(Number(variant)) ? makeQuestion(Number(variant)) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P49M4Installed", { value: true });
    return true;
  }

  return Object.freeze({ definition, dimensions, pieceCount, verifyModel, diagram, makeQuestion, install });
});
