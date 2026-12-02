(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE48_E12 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e1-example-2";
  const generatorKey = "source52CuboidViewsPage48Example12";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 44, sourcePrintedPage: 48 });
  const dimensions = Object.freeze({ width: 12, depth: 4, height: 10 });
  const answerCm = 4 * (dimensions.width + dimensions.depth + dimensions.height);

  function verifyModel() {
    const { width, depth, height } = dimensions;
    if (width <= 0 || depth <= 0 || height <= 0) throw new Error("모서리 길이는 양수여야 합니다.");
    if (width !== 12 || depth !== 4 || height !== 10) throw new Error("원문 세 방향 치수가 바뀌었습니다.");
    if (answerCm !== 104) throw new Error("모든 모서리 합은 104cm여야 합니다.");
    return Object.freeze({ width, depth, height, edgeCount: 12, answerCm, formula: "4 × (12 + 4 + 10)" });
  }

  function diagram({ mobile = false } = {}) {
    verifyModel();
    const attrs = 'fill="none" stroke="#29251f" stroke-width="2.2"';
    const dim = 'fill="none" stroke="#71695c" stroke-width="1.35"';
    const text = (x, y, value, klass = "dimension") => `<text class="source52-p48e12-${klass}" x="${x}" y="${y}">${value}</text>`;
    // 교재처럼 길이는 변 바깥쪽 점선 호 위에 쓴다(옆 그림 10cm 호는 figure-dimension-arcs.js가 덧그린다).
    const arc = (x1, y1, x2, y2, bulge) => { const L = Math.hypot(x2 - x1, y2 - y1), nx = (y2 - y1) / L, ny = -(x2 - x1) / L; return `<path d="M${x1} ${y1} Q${(x1 + x2) / 2 + nx * bulge * 2} ${(y1 + y2) / 2 + ny * bulge * 2} ${x2} ${y2}" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="4 3"/>`; };
        const top = `<g class="source52-p48e12-view"><rect x="72" y="58" width="216" height="72" ${attrs}/>${arc(288, 130, 72, 130, 16)}${arc(288, 58, 288, 130, 9)}${text(180,152,"12cm").replace("<text ", '<text style="paint-order:stroke;stroke:#fff;stroke-width:6px" ')}${text(328,100,"4cm")}${text(180,214,"위","view-label")}</g>`;
    const side = `<g class="source52-p48e12-view"><rect x="475" y="22" width="72" height="180" ${attrs}/>${text(511,234,"4cm")}${text(594,118,"10cm")}${text(511,272,"옆","view-label")}</g>`;
    if (mobile) {
      return `<div class="source52-p48e12-mobile"><svg viewBox="40 38 330 205" role="img" aria-label="위에서 본 직육면체: 가로 12cm, 세로 4cm" xmlns="http://www.w3.org/2000/svg">${top}</svg><svg viewBox="450 6 190 284" role="img" aria-label="옆에서 본 직육면체: 가로 4cm, 높이 10cm" xmlns="http://www.w3.org/2000/svg">${side}</svg></div>`;
    }
    return `<svg class="source52-p48e12-desktop" viewBox="35 0 620 300" role="img" aria-label="위에서 본 그림은 12cm와 4cm, 옆에서 본 그림은 4cm와 10cm인 직육면체" xmlns="http://www.w3.org/2000/svg">${top}${side}</svg>`;
  }

  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 위에서 본 그림(가로 w, 세로 d)과 옆에서 본 그림(가로 d, 높이 h). 1cm=18px로 비례해 그린다.
function diagramV(w,d,h,mobile=false){const k=18,W=w*k,D=d*k,Dp=d*k,H=h*k,attrs='fill="none" stroke="#29251f" stroke-width="2.2"';
const text=(x,y,value,klass="dimension")=>`<text class="source52-p48e12-${klass}" x="${x}" y="${y}">${value}</text>`;
const arc=(x1,y1,x2,y2,bulge)=>{const L=Math.hypot(x2-x1,y2-y1),nx=(y2-y1)/L,ny=-(x2-x1)/L;return `<path d="M${x1} ${y1} Q${(x1+x2)/2+nx*bulge*2} ${(y1+y2)/2+ny*bulge*2} ${x2} ${y2}" fill="none" stroke="#222" stroke-width="1" stroke-dasharray="4 3"/>`;};
const top=`<g class="source52-p48e12-view"><rect x="72" y="58" width="${W}" height="${D}" ${attrs}/>${arc(72+W,58+D,72,58+D,16)}${arc(72+W,58,72+W,58+D,9)}${text(72+W/2,58+D+22,w+"cm").replace("<text ",'<text style="paint-order:stroke;stroke:#fff;stroke-width:6px" ')}${text(72+W+40,58+D/2+6,d+"cm")}${text(72+W/2,Math.max(214,58+D+44),"위","view-label")}</g>`;
const side=`<g class="source52-p48e12-view"><rect x="475" y="22" width="${Dp}" height="${H}" ${attrs}/>${text(475+Dp/2,22+H+32,d+"cm")}${text(475+Dp+47,22+H/2+6,h+"cm")}${text(475+Dp/2,272,"옆","view-label")}</g>`;
if(mobile)return `<div class="source52-p48e12-mobile"><svg viewBox="40 38 330 205" role="img" aria-label="위에서 본 직육면체: 가로 ${w}cm, 세로 ${d}cm" xmlns="http://www.w3.org/2000/svg">${top}</svg><svg viewBox="450 6 190 284" role="img" aria-label="옆에서 본 직육면체: 가로 ${d}cm, 높이 ${h}cm" xmlns="http://www.w3.org/2000/svg">${side}</svg></div>`;
return `<svg class="source52-p48e12-desktop" viewBox="35 0 620 300" role="img" aria-label="위에서 본 그림은 ${w}cm와 ${d}cm, 옆에서 본 그림은 ${d}cm와 ${h}cm인 직육면체" xmlns="http://www.w3.org/2000/svg">${top}${side}</svg>`;}
const variantOf=(w,d,h)=>{const t=4*(w+d+h);return {answer:`${t}cm`,prompt:`<p>어떤 직육면체를 위와 옆에서 본 그림이 다음과 같다. 이 직육면체의 모든 모서리의 합은 몇 cm인가?</p>${diagramV(w,d,h)}${diagramV(w,d,h,true)}`,solution:`<p>모든 모서리의 길이를 더해 봅시다.</p><ol><li>위에서 본 그림에서 가로는 ${w}cm, 세로는 ${d}cm입니다.</li><li>옆에서 본 그림에서 세로는 ${d}cm, 높이는 ${h}cm입니다.</li><li>직육면체에는 각 방향의 모서리가 4개씩 있으므로 <strong>4 × (${w} + ${d} + ${h}) = ${t}</strong>입니다.</li></ol><p class="source52-p48e12-final-answer">답: ${t}cm</p>${diagramV(w,d,h)}${diagramV(w,d,h,true)}`};};
const VARIANTS=Object.freeze([variantOf(11,6,8),variantOf(9,5,10)]);
function makeQuestion(pool=0){const q=makeQuestion0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function makeQuestion0() {
    const answerModel = verifyModel();
    const prompt = `<div class="source52-p48e12-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>어떤 직육면체를 위와 옆에서 본 그림이 다음과 같다. 이 직육면체의 모든 모서리의 합은 몇 cm인가?</p>${diagram()}${diagram({ mobile: true })}</div>`;
    const solution = `<div class="source52-p48e12-solution" data-source-answer="${sourceItemId}"><p>모든 모서리의 길이를 더해 봅시다.</p><ol><li>위에서 본 그림에서 가로는 12cm, 세로는 4cm입니다.</li><li>옆에서 본 그림에서 세로는 4cm, 높이는 10cm입니다.</li><li>직육면체에는 각 방향의 모서리가 4개씩 있으므로 <strong>4 × (12 + 4 + 10) = 104</strong>입니다.</li></ol><p class="source52-p48e12-final-answer">답: 104cm</p>${diagram()}${diagram({ mobile: true })}</div>`;
    return Object.freeze({ prompt, answer: "104cm", solution, sourceItemId, generator: generatorKey, variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0,
      verifiedVariantId: `${sourceItemId}:source-orthographic-views`, difficultyOffset: 0, difficultyLevel: 2, difficultyRank: 2,
      sourceStructurePreserved: true, answerVisualRequired: false, answerVisualStatus: "not-required", publisherKeyVerified: false,
      publisherAnswerVerified: false, handwrittenAnswerVerified: false, answerVerification: "independent-three-dimension-edge-sum",
      generationMode: "fixed-verified-pool", verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P48E12Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && [0,1,2].includes(Number(variant)) ? makeQuestion(Number(variant)) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P48E12Installed", { value: true });
    return true;
  }

  return Object.freeze({ definition, dimensions, answerCm, verifyModel, diagram, makeQuestion, install });
});
