(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE52_P50_E22 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId = "5-2-u5-e2-example-2-2";
  const generatorKey = "source52CuboidSquarePaperNetEdgeSumPage50Example22";
  function verifyModel() {
    const side = 20, flapHeight = 4, bottomOpening = side - 14;
    const topOpening = bottomOpening;
    const otherWidth = (side - 2 * bottomOpening) / 2;
    const sideWidths = [otherWidth, bottomOpening, otherWidth, bottomOpening];
    const height = side - 2 * flapHeight;
    const dimensions = [height, sideWidths[0], sideWidths[1]];
    if(side!==20||flapHeight!==4||topOpening!==6||bottomOpening!==6||sideWidths.join(",")!=="4,6,4,6"||height!==12||dimensions.join(",")!=="12,4,6") throw new Error("원문 절단 그림에서 직육면체 전개도가 하나로 정해지지 않습니다.");
    return Object.freeze({ side, flapHeight, topOpening, bottomOpening, sideWidths, height, dimensions, edgeSum: 4 * dimensions.reduce((a,b)=>a+b,0) });
  }
  // 문제 그림은 교재처럼 정사각형 종이와 잘라 낼 세 부분만 그린다(면 경계선은 풀이 그림에만). 길이는 점선 호로 표시한다.
  const arc=(x1,y1,x2,y2,b)=>{const L=Math.hypot(x2-x1,y2-y1),nx=(y2-y1)/L,ny=-(x2-x1)/L;return `<path d="M${x1} ${y1} Q${(x1+x2)/2+nx*b*2} ${(y1+y2)/2+ny*b*2} ${x2} ${y2}" style="fill:none;stroke:#222;stroke-width:1;stroke-dasharray:4 3"/>`;};
  function diagram({ showFolds = false } = {}) {
    const m=verifyModel(), s=14, x=50, y=38, w=m.side*s, h=m.side*s;
    const cut = `<rect class="source52-p50e22-cut" style="fill:#aaa !important" x="${x}" y="${y}" width="${4*s}" height="${4*s}"/><rect class="source52-p50e22-cut" style="fill:#aaa !important" x="${x+10*s}" y="${y}" width="${10*s}" height="${4*s}"/><rect class="source52-p50e22-cut" style="fill:#aaa !important" x="${x}" y="${y+16*s}" width="${14*s}" height="${4*s}"/>`;
    const faceStrip = `<rect class="source52-p50e22-net" x="${x}" y="${y+4*s}" width="${w}" height="${12*s}"/>${showFolds ? `<line class="source52-p50e22-fold" x1="${x+4*s}" y1="${y+4*s}" x2="${x+4*s}" y2="${y+16*s}"/><line class="source52-p50e22-fold" x1="${x+10*s}" y1="${y+4*s}" x2="${x+10*s}" y2="${y+16*s}"/><line class="source52-p50e22-fold" x1="${x+14*s}" y1="${y+4*s}" x2="${x+14*s}" y2="${y+16*s}"/>` : ""}`;
    const flaps = `<rect class="source52-p50e22-flap" x="${x+4*s}" y="${y}" width="${6*s}" height="${4*s}"/><rect class="source52-p50e22-flap" x="${x+14*s}" y="${y+16*s}" width="${6*s}" height="${4*s}"/>`;
    return `<svg class="geometry-diagram source52-p50e22-diagram" viewBox="-38 0 418 400" role="img" aria-label="20cm 정사각형 종이에서 색칠한 부분 세 곳을 자른 직육면체 전개도"><rect class="source52-p50e22-outline" style="stroke-width:1.8" x="${x}" y="${y}" width="${w}" height="${h}"/>${showFolds ? faceStrip + flaps : ""}${cut.replace(/fill:#aaa !important"/g, 'fill:#c8c8c8 !important;stroke-width:1.8"')}${arc(x,y+4*s,x,y,9)}<text class="source52-p50e22-label" x="${x-11}" y="${y+2*s}" text-anchor="end" style="text-anchor:end" dominant-baseline="middle">4cm</text>${arc(x+14*s,y+h,x,y+h,14)}<rect x="${x+7*s-26}" y="${y+h+4}" width="52" height="20" style="fill:#fff;stroke:none"/><text class="source52-p50e22-label" x="${x+7*s}" y="${y+h+20}" text-anchor="middle">14cm</text></svg>`;
  }
  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 정사각형 종이 한 변 S, 위·아래로 접는 높이 f, 옆면 폭 w1·bo(S=2w1+2bo). 길이에 비례해 가로 280px로 그린다(원본 diagram과 같은 양식).
function diagramV(S,f,w1,bo,showFolds=false){const s=280/S,x=50,y=38,w=S*s,h=S*s,F=v=>+v.toFixed(1);
const cut=`<rect class="source52-p50e22-cut" style="fill:#c8c8c8 !important;stroke-width:1.8" x="${x}" y="${y}" width="${F(w1*s)}" height="${F(f*s)}"/><rect class="source52-p50e22-cut" style="fill:#c8c8c8 !important;stroke-width:1.8" x="${F(x+(w1+bo)*s)}" y="${y}" width="${F((S-w1-bo)*s)}" height="${F(f*s)}"/><rect class="source52-p50e22-cut" style="fill:#c8c8c8 !important;stroke-width:1.8" x="${x}" y="${F(y+(S-f)*s)}" width="${F((S-bo)*s)}" height="${F(f*s)}"/>`;
const ln=xx=>`<line class="source52-p50e22-fold" x1="${F(x+xx*s)}" y1="${F(y+f*s)}" x2="${F(x+xx*s)}" y2="${F(y+(S-f)*s)}"/>`;
const faceStrip=`<rect class="source52-p50e22-net" x="${x}" y="${F(y+f*s)}" width="${w}" height="${F((S-2*f)*s)}"/>${showFolds?ln(w1)+ln(w1+bo)+ln(2*w1+bo):''}`;
const flaps=`<rect class="source52-p50e22-flap" x="${F(x+w1*s)}" y="${y}" width="${F(bo*s)}" height="${F(f*s)}"/><rect class="source52-p50e22-flap" x="${F(x+(S-bo)*s)}" y="${F(y+(S-f)*s)}" width="${F(bo*s)}" height="${F(f*s)}"/>`;
const arc=(x1,y1,x2,y2,b)=>{const L=Math.hypot(x2-x1,y2-y1),nx=(y2-y1)/L,ny=-(x2-x1)/L;return `<path d="M${F(x1)} ${F(y1)} Q${F((x1+x2)/2+nx*b*2)} ${F((y1+y2)/2+ny*b*2)} ${F(x2)} ${F(y2)}" style="fill:none;stroke:#222;stroke-width:1;stroke-dasharray:4 3"/>`;};
return `<svg class="geometry-diagram source52-p50e22-diagram" viewBox="-38 0 418 400" role="img" aria-label="${S}cm 정사각형 종이에서 색칠한 부분 세 곳을 자른 직육면체 전개도"><rect class="source52-p50e22-outline" style="stroke-width:1.8" x="${x}" y="${y}" width="${w}" height="${h}"/>${showFolds?faceStrip+flaps:''}${cut}${arc(x,y+f*s,x,y,9)}<text class="source52-p50e22-label" x="${x-11}" y="${F(y+f*s/2)}" text-anchor="end" style="text-anchor:end" dominant-baseline="middle">${f}cm</text>${arc(x+(S-bo)*s,y+h,x,y+h,14)}<rect x="${F(x+(S-bo)*s/2-26)}" y="${F(y+h+4)}" width="52" height="20" style="fill:#fff;stroke:none"/><text class="source52-p50e22-label" x="${F(x+(S-bo)*s/2)}" y="${F(y+h+20)}" text-anchor="middle">${S-bo}cm</text></svg>`;}
const variantOf=(S,f,bo)=>{const w1=(S-2*bo)/2,H=S-2*f,t=4*(H+w1+bo);return {answer:`${t}cm`,prompt:`<p>한 변의 길이가 ${S}cm인 정사각형 모양의 종이에서 색칠한 부분을 잘라 낸 다음, 남은 종이를 접어 직육면체를 만들었습니다. 직육면체의 모든 모서리 길이의 합을 구하세요.</p>${diagramV(S,f,w1,bo)}`,solution:`<ol><li>아래쪽에서 ${S-bo}cm를 잘라 내고 남은 면의 가로는 ${S}−${S-bo}=<strong>${bo}cm</strong>입니다.</li><li>서로 마주 보는 윗면과 밑면은 같은 크기이므로, 위와 아래에 남은 면의 세로는 그림에 표시된 ${f}cm로 같습니다. 따라서 옆면 띠의 높이는 ${S}−${f}−${f}=<strong>${H}cm</strong>입니다.</li><li>옆면 네 장의 폭은 ${w1}cm와 ${bo}cm가 번갈아 나타납니다. 실제로 ${w1}+${bo}+${w1}+${bo}=${S}cm이므로 직육면체의 세 변은 ${w1}cm, ${bo}cm, ${H}cm입니다.</li><li>모든 모서리 길이의 합은 같은 길이의 모서리 네 개씩이므로 4×(${w1}+${bo}+${H})=<strong>${t}cm</strong>입니다.</li></ol><p class="source52-p50e22-answer">답: ${t}cm</p>`,answerVisual:diagramV(S,f,w1,bo,true),answerModel:{dimensions:[H,w1,bo],sideWidths:[w1,bo,w1,bo],edgeSum:t}};};
const VARIANTS=Object.freeze([variantOf(26,5,8),variantOf(22,3,6)]);
function build(pool=0){const q=build0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function build0() {
    const m=verifyModel();
    const prompt=`<div class="source52-p50e22-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>한 변의 길이가 20cm인 정사각형 모양의 종이에서 색칠한 부분을 잘라 낸 다음, 남은 종이를 접어 직육면체를 만들었습니다. 직육면체의 모든 모서리 길이의 합을 구하세요.</p>${diagram()}</div>`;
    const solution=`<div class="source52-p50e22-solution" data-source-answer="${sourceItemId}"><ol><li>아래쪽에서 14cm를 잘라 내고 남은 면의 가로는 20−14=<strong>6cm</strong>입니다.</li><li>서로 마주 보는 윗면과 밑면은 같은 크기이므로, 위와 아래에 남은 면의 세로는 그림에 표시된 4cm로 같습니다. 따라서 옆면 띠의 높이는 20−4−4=<strong>12cm</strong>입니다.</li><li>옆면 네 장의 폭은 4cm와 6cm가 번갈아 나타납니다. 실제로 4+6+4+6=20cm이므로 직육면체의 세 변은 4cm, 6cm, 12cm입니다.</li><li>모든 모서리 길이의 합은 같은 길이의 모서리 네 개씩이므로 4×(4+6+12)=<strong>88cm</strong>입니다.</li></ol><p class="source52-p50e22-answer">답: 88cm</p></div>`;
    return Object.freeze({prompt,answer:"88cm",solution,answerVisual:diagram({ showFolds: true }),sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:square-paper-cuboid-net`,generationMode:"fixed-verified-pool",verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:"verified-reconstruction",sourcePdfPage:46,sourcePrintedPage:50,publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-cut-net-dimensions-and-edge-count",questionModel:{paperSide:20,cutHeight:4,bottomCutWidth:14},answerModel:{dimensions:m.dimensions,sideWidths:m.sideWidths,edgeSum:m.edgeSum}});
  }
  function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
  function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type)||![0,1,2].includes(Number(variant)))return null;return build(Number(variant));}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52U5P50E22Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,"__source52U5P50E22Installed",{value:true});return true;}
  return Object.freeze({sourceItemId,generatorKey,verifyModel,diagram,build,generate,belongs,resolves,install});
});
