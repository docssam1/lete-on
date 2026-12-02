(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE52_P51_M2=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const sourceItemId="5-2-u5-e2-mission-2",generatorKey="source52CuboidNetPaperEdgeSumPage51Mission2";
  const sourceFaces=Object.freeze([
    {x:0,y:6,w:6,h:18,kind:"side",label:"18×6"},
    {x:6,y:6,w:9,h:18,kind:"side",label:"18×9"},
    {x:15,y:6,w:6,h:18,kind:"side",label:"18×6"},
    {x:21,y:6,w:9,h:18,kind:"side",label:"18×9"},
    {x:6,y:0,w:9,h:6,kind:"cap",label:"9×6"},
    {x:21,y:24,w:9,h:6,kind:"cap",label:"9×6"}
  ]);
  function verifyModel(){
    const overlaps=[];
    for(let i=0;i<sourceFaces.length;i++)for(let j=i+1;j<sourceFaces.length;j++){
      const a=sourceFaces[i],b=sourceFaces[j];
      const overlapW=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x);
      const overlapH=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);
      if(overlapW>0&&overlapH>0)overlaps.push([i,j]);
    }
    if(overlaps.length)throw new Error("p.51 Mission 2의 여섯 면 배치가 겹칩니다.");
    const seams=[];
    for(let i=0;i<sourceFaces.length;i++)for(let j=i+1;j<sourceFaces.length;j++){
      const a=sourceFaces[i],b=sourceFaces[j];
      const vertical=(a.x+a.w===b.x||b.x+b.w===a.x)?Math.max(0,Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)):0;
      const horizontal=(a.y+a.h===b.y||b.y+b.h===a.y)?Math.max(0,Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)):0;
      if(vertical||horizontal)seams.push(vertical||horizontal);
    }
    const sorted=seams.slice().sort((a,b)=>a-b);
    const cuboidEdges=[18,9,6],edgeSum=4*cuboidEdges.reduce((a,b)=>a+b,0);
    const paperArea=30*30,netArea=sourceFaces.reduce((s,f)=>s+f.w*f.h,0);
    if(sourceFaces.length!==6||sorted.join(",")!=="9,9,18,18,18"||edgeSum!==132||netArea!==648||paperArea!==900)throw new Error("p.51 Mission 2의 원문 전개도·직육면체 모서리 합 검증에 실패했습니다.");
    return Object.freeze({paperCm:[30,30],stripHeightCm:18,marginTopCm:6,marginBottomCm:6,sideWidthsCm:Object.freeze([6,9,6,9]),cuboidDimensionsCm:Object.freeze(cuboidEdges),faceCount:sourceFaces.length,netAreaCm2:netArea,paperAreaCm2:paperArea,edgeSumCm:edgeSum,seamsCm:Object.freeze(sorted)});
  }
  function netSvg(showDimensions=true){
    const ox=56,oy=25,s=9,px=x=>ox+x*s,py=y=>oy+y*s;
    const lines=[
      [0,0,30,0,"paper-edge"],[30,0,30,30,"paper-edge"],[30,30,0,30,"paper-edge"],[0,30,0,0,"paper-edge"],
      [0,6,6,6,"cut"],[15,6,30,6,"cut"],[0,24,21,24,"cut"],
      [6,0,6,6,"cut"],[15,0,15,6,"cut"],[21,24,21,30,"cut"],
      ...(showDimensions?[[6,6,6,24,"fold"],[15,6,15,24,"fold"],[21,6,21,24,"fold"],
      [6,6,15,6,"fold"],[21,24,30,24,"fold"]]:[])
    ];
    // 교재처럼 종이 전체를 옅은 회색으로 칠하고, 종이 테두리도 다른 선과 같은 굵기로 그린다.
    const lineMarkup=`<rect x="${px(0)}" y="${py(0)}" width="${30*s}" height="${30*s}" style="fill:#d6d6d6;stroke:none"/>`+lines.map(([x1,y1,x2,y2,kind])=>`<line class="${kind}"${kind==="paper-edge"?' style="stroke-width:1.75"':''} x1="${px(x1)}" y1="${py(y1)}" x2="${px(x2)}" y2="${py(y2)}"/>`).join("");
    const labels=`<text x="${px(-4.1)}" y="${py(15)}">18cm</text>${showDimensions?`<text x="${px(3)}" y="${py(15)}">6</text><text x="${px(10.5)}" y="${py(15)}">9</text><text x="${px(18)}" y="${py(15)}">6</text><text x="${px(25.5)}" y="${py(15)}">9</text><text x="${px(10.5)}" y="${py(3)}">9×6</text><text x="${px(25.5)}" y="${py(27)}">9×6</text><text class="paper-label" x="${px(15)}" y="${py(31.7)}">30cm</text>`:""}`;
    const bracket=`<path class="measurement" d="M ${px(-.5)} ${py(6)} Q ${px(-2)} ${py(15)} ${px(-.5)} ${py(24)}"/>`;
    return `<svg class="source52-p51m2-net" viewBox="0 0 356 335" role="img" aria-label="한 변이 30cm인 정사각형 종이 안에 그린 직육면체 전개도. 가운데 띠 높이는 18cm입니다.">${lineMarkup}${bracket}${labels}</svg>`;
  }
  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 한 변 S인 정사각형 종이에 그린 전개도(가운데 띠 높이 H=S-2a, 옆면 폭 a·b·a·b, a+b=S/2). 길이에 비례해 가로 270px로 그린다.
function netSvgV(S,a,showDimensions=true){const b=S/2-a,H=S-2*a,M=a,ox=56,oy=25,s=270/S,px=x=>ox+x*s,py=y=>oy+y*s,f=v=>+v.toFixed(1);
const lines=[[0,0,S,0,"paper-edge"],[S,0,S,S,"paper-edge"],[S,S,0,S,"paper-edge"],[0,S,0,0,"paper-edge"],[0,M,a,M,"cut"],[a+b,M,S,M,"cut"],[0,S-M,2*a+b,S-M,"cut"],[a,0,a,M,"cut"],[a+b,0,a+b,M,"cut"],[2*a+b,S-M,2*a+b,S,"cut"],
...(showDimensions?[[a,M,a,S-M,"fold"],[a+b,M,a+b,S-M,"fold"],[2*a+b,M,2*a+b,S-M,"fold"],[a,M,a+b,M,"fold"],[2*a+b,S-M,S,S-M,"fold"]]:[])];
const lineMarkup=`<rect x="${px(0)}" y="${py(0)}" width="${S*s}" height="${S*s}" style="fill:#d6d6d6;stroke:none"/>`+lines.map(([x1,y1,x2,y2,kind])=>`<line class="${kind}"${kind==="paper-edge"?' style="stroke-width:1.75"':''} x1="${f(px(x1))}" y1="${f(py(y1))}" x2="${f(px(x2))}" y2="${f(py(y2))}"/>`).join("");
const labels=`<text x="${f(px(-4.1*30/S))}" y="${f(py(S/2))}">${H}cm</text>${showDimensions?`<text x="${f(px(a/2))}" y="${f(py(S/2))}">${a}</text><text x="${f(px(a+b/2))}" y="${f(py(S/2))}">${b}</text><text x="${f(px(a+b+a/2))}" y="${f(py(S/2))}">${a}</text><text x="${f(px(2*a+b+b/2))}" y="${f(py(S/2))}">${b}</text><text x="${f(px(a+b/2))}" y="${f(py(M/2))}">${b}×${a}</text><text x="${f(px(2*a+b+b/2))}" y="${f(py(S-M/2))}">${b}×${a}</text><text class="paper-label" x="${f(px(S/2))}" y="${f(py(S+1.7))}">${S}cm</text>`:""}`;
const bracket=`<path class="measurement" d="M ${f(px(-.5))} ${f(py(M))} Q ${f(px(-2))} ${f(py(S/2))} ${f(px(-.5))} ${f(py(S-M))}"/>`;
return `<svg class="source52-p51m2-net" viewBox="0 0 356 335" role="img" aria-label="한 변이 ${S}cm인 정사각형 종이 안에 그린 직육면체 전개도. 가운데 띠 높이는 ${H}cm입니다.">${lineMarkup}${bracket}${labels}</svg>`;}
const variantOf=(S,a)=>{const b=S/2-a,H=S-2*a,t=4*(H+a+b);return {answer:`${t}cm`,prompt:`<p>한 변이 ${S}cm인 정사각형 모양의 종이에 다음과 같이 직육면체의 전개도를 그렸다. 그린 직육면체의 전개도를 접어 직육면체를 만들었을 때, 만든 직육면체의 모든 모서리의 길이의 합을 구하여라.</p><div class="source52-p51m2-figure">${netSvgV(S,a,false)}</div>`,solution:`<p>정사각형 종이의 한 변은 ${S}cm이고, 가운데 옆면 띠의 높이는 ${H}cm입니다. 남는 길이 ${S}−${H}=${S-H}cm가 위와 아래에 똑같이 나뉘므로, 전개도에서 위·아래 면의 한 변은 각각 ${a}cm입니다.</p><p>네 옆면의 폭은 짧은 것과 긴 것이 번갈아 두 번씩 나타나고, 종이 한 변의 길이가 ${S}cm이므로 두 폭의 합은 ${S}÷2=${S/2}cm입니다. 한 폭이 ${a}cm이므로 다른 폭은 ${S/2}−${a}=${b}cm입니다. 따라서 직육면체의 세 변은 ${H}cm, ${a}cm, ${b}cm입니다.</p><p>직육면체에는 길이 ${H}cm, ${a}cm, ${b}cm인 모서리가 각각 4개씩 있습니다.</p><p>4×(${H}+${a}+${b})=4×${H+a+b}=<strong>${t}(cm)</strong></p><p class="source52-p51m2-answer">답: ${t}cm</p>`,answerVisual:`<div class="source52-p51m2-solution-net">${netSvgV(S,a,true)}</div>`,answerModel:{paperCm:[S,S],stripHeightCm:H,cuboidDimensionsCm:[H,a,b],edgeSumCm:t}};};
const VARIANTS=Object.freeze([variantOf(36,8),variantOf(28,5)]);
function build(pool=0){const q=build0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function build0() {
    const model=verifyModel();
    const prompt=`<div class="source52-p51m2-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>한 변이 30cm인 정사각형 모양의 종이에 다음과 같이 직육면체의 전개도를 그렸다. 그린 직육면체의 전개도를 접어 직육면체를 만들었을 때, 만든 직육면체의 모든 모서리의 길이의 합을 구하여라.</p><div class="source52-p51m2-figure">${netSvg(false)}</div></div>`;
    const solution=`<div class="source52-p51m2-solution" data-source-answer="${sourceItemId}"><p>정사각형 종이의 한 변은 30cm이고, 가운데 옆면 띠의 높이는 18cm입니다. 남는 길이 30−18=12cm가 위와 아래에 똑같이 나뉘므로, 전개도에서 위·아래 면의 한 변은 각각 6cm입니다.</p><p>네 옆면의 폭은 짧은 것과 긴 것이 번갈아 두 번씩 나타나고, 종이 한 변의 길이가 30cm이므로 두 폭의 합은 30÷2=15cm입니다. 한 폭이 6cm이므로 다른 폭은 15−6=9cm입니다. 따라서 직육면체의 세 변은 18cm, 6cm, 9cm입니다.</p><p>직육면체에는 길이 18cm, 6cm, 9cm인 모서리가 각각 4개씩 있습니다.</p><p>4×(18+6+9)=4×33=<strong>132(cm)</strong></p><p class="source52-p51m2-answer">답: 132cm</p></div>`;
    return Object.freeze({prompt,answer:"132cm",solution,answerVisualRequired:true,answerVisual:`<div class="source52-p51m2-solution-net">${netSvg(true)}</div>`,sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:30cm-square-net-edge-sum-132cm`,generationMode:"fixed-verified-pool",verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,answerVisualStatus:"verified-reconstruction",sourcePdfPage:47,sourcePrintedPage:51,publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"30cm-paper-square-18cm-side-strip-and-six-source-net-faces",questionModel:model,answerModel:model});
  }
  function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
  function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type)||![0,1,2].includes(Number(variant)))return null;return build(Number(variant));}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52P51M2Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,"__source52P51M2Installed",{value:true});return true;}
  return Object.freeze({sourceItemId,generatorKey,sourceFaces,verifyModel,netSvg,build,generate,belongs,resolves,install});
});
