(function(root,factory){"use strict";const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.HSE_SOURCE52_P50_E24=api;api.install(root);})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const sourceItemId="5-2-u5-e2-example-2-4",generatorKey="source52CuboidNetPerimeterExtremaPage50Example24";
  const faces=Object.freeze({
    minimum:[[-3,0,0,4,"3×4"],[0,0,6,4,"6×4"],[6,0,9,4,"3×4"],[0,-3,6,0,"6×3"],[0,4,6,7,"6×3"],[0,7,6,11,"6×4"]],
    maximum:[[0,0,6,4,"6×4"],[6,0,9,4,"3×4"],[9,0,15,4,"6×4"],[6,-6,9,0,"3×6"],[6,4,9,10,"3×6"],[6,10,9,14,"3×4"]]
  });
  function measureLayout(layout){
    let seams=0,edges=0;const links=new Map(layout.map((_,i)=>[i,new Set()]));
    for(let i=0;i<layout.length;i++)for(let j=i+1;j<layout.length;j++){
      const [ax,ay,bx,by,label]=layout[i],[cx,cy,dx,dy,other]=layout[j];
      if(Math.min(bx,dx)-Math.max(ax,cx)>1e-8&&Math.min(by,dy)-Math.max(ay,cy)>1e-8)throw new Error("예시 전개도 면이 겹칩니다.");
      const vertical=(Math.abs(bx-cx)<1e-8||Math.abs(dx-ax)<1e-8)?Math.max(0,Math.min(by,dy)-Math.max(ay,cy)):0;
      const horizontal=(Math.abs(by-cy)<1e-8||Math.abs(dy-ay)<1e-8)?Math.max(0,Math.min(bx,dx)-Math.max(ax,cx)):0;
      const shared=vertical||horizontal;
      if(shared>0){edges++;seams+=shared;links.get(i).add(j);links.get(j).add(i);}
    }
    const seen=new Set([0]),queue=[0];while(queue.length){const i=queue.shift();for(const j of links.get(i))if(!seen.has(j)){seen.add(j);queue.push(j);}}
    if(edges!==5||seen.size!==6)throw new Error("예시 전개도는 여섯 면이 접힘 변 다섯 개로 연결되어야 합니다.");
    for(const [x0,y0,x1,y1,label] of layout){const dims=[x1-x0,y1-y0].sort((a,b)=>a-b).join("×");if(dims!==label.split("×").map(Number).sort((a,b)=>a-b).join("×"))throw new Error("전개도 면 치수 표시가 맞지 않습니다.");}
    return seams;
  }
  function verifyModel(){
    const dimensions=[6,4,3],facePerimeterSum=2*(2*(6+4)+2*(6+3)+2*(4+3));
    const minimumSeamSum=measureLayout(faces.minimum),maximumSeamSum=measureLayout(faces.maximum);
    const minimumPerimeter=facePerimeterSum-2*minimumSeamSum,maximumPerimeter=facePerimeterSum-2*maximumSeamSum;
    if(facePerimeterSum!==104||minimumSeamSum!==26||maximumSeamSum!==17||minimumPerimeter!==52||maximumPerimeter!==70)throw new Error("원문 직육면체 전개도의 둘레 극값이 검증되지 않았습니다.");
    return Object.freeze({dimensions,facePerimeterSum,minimumSeamSum,maximumSeamSum,minimumPerimeter,maximumPerimeter});
  }
  function cubeDiagram(){return `<svg class="geometry-diagram source52-p50e24-cuboid" viewBox="0 0 360 250" role="img" aria-label="가로 6cm, 세로 3cm, 높이 4cm인 직육면체"><path d="M64 80 224 80 286 38 126 38Z M224 80 286 38 286 158 224 200Z M64 80 224 80 224 200 64 200Z" class="source52-p50e24-solid"/><path d="M64 200 126 158 M126 38 126 158 286 158" class="source52-p50e24-hidden"/><text x="206" y="26" text-anchor="middle">6cm</text><text x="306" y="104">4cm</text><text x="270" y="204" text-anchor="middle">3cm</text></svg>`;}
  function netSvg(kind){
    const scale=15,area=kind==="minimum"?faces.minimum:faces.maximum,coords=area.map(([x0,y0,x1,y1,label])=>({x:x0,y:y0,w:x1-x0,h:y1-y0,label}));
    const minX=Math.min(...coords.map(f=>f.x)),maxX=Math.max(...coords.map(f=>f.x+f.w)),minY=Math.min(...coords.map(f=>f.y)),maxY=Math.max(...coords.map(f=>f.y+f.h));
    const pad=20,x0=pad-minX*scale,y0=pad-minY*scale,width=(maxX-minX)*scale+2*pad,height=(maxY-minY)*scale+2*pad;
    const rects=coords.map(f=>`<g><rect x="${x0+f.x*scale}" y="${y0+f.y*scale}" width="${f.w*scale}" height="${f.h*scale}"/><text x="${x0+(f.x+f.w/2)*scale}" y="${y0+(f.y+f.h/2)*scale}">${f.label}</text></g>`).join("");
    return `<svg class="source52-p50e24-net" viewBox="0 0 ${width} ${height}" role="img" aria-label="${kind==="minimum"?"둘레가 가장 짧은":"둘레가 가장 긴"} 직육면체 전개도 예"><rect class="source52-p50e24-bg" x="0" y="0" width="${width}" height="${height}"/>${rects}</svg>`;
  }
  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 직육면체 세 길이만 다르다. 전개도 예는 python으로 신장 트리 384가지를 평면에 펼쳐(겹침 없음 확인) 둘레가 가장 짧은/긴 것을 골랐다. 그림 양식(netSvg·cubeDiagram)은 원본과 같다.
function cubeDiagramV(w,d,h){return cubeDiagram().replace('>6cm<',`>${w}cm<`).replace('>4cm<',`>${h}cm<`).replace('>3cm<',`>${d}cm<`).replace('가로 6cm, 세로 3cm, 높이 4cm',`가로 ${w}cm, 세로 ${d}cm, 높이 ${h}cm`);}
function netSvgV(layout,kind){const scale=15,coords=layout.map(([x0,y0,x1,y1,label])=>({x:x0,y:y0,w:x1-x0,h:y1-y0,label}));const minX=Math.min(...coords.map(f=>f.x)),maxX=Math.max(...coords.map(f=>f.x+f.w)),minY=Math.min(...coords.map(f=>f.y)),maxY=Math.max(...coords.map(f=>f.y+f.h));const pad=20,x0=pad-minX*scale,y0=pad-minY*scale,width=(maxX-minX)*scale+2*pad,height=(maxY-minY)*scale+2*pad;const rects=coords.map(f=>`<g><rect x="${x0+f.x*scale}" y="${y0+f.y*scale}" width="${f.w*scale}" height="${f.h*scale}"/><text x="${x0+(f.x+f.w/2)*scale}" y="${y0+(f.y+f.h/2)*scale}">${f.label}</text></g>`).join("");return `<svg class="source52-p50e24-net" viewBox="0 0 ${width} ${height}" role="img" aria-label="${kind==="minimum"?"둘레가 가장 짧은":"둘레가 가장 긴"} 직육면체 전개도 예"><rect class="source52-p50e24-bg" x="0" y="0" width="${width}" height="${height}"/>${rects}</svg>`;}
const variantOf=(w,d,h,sMin,sMax,layMin,layMax)=>{const s=[w,d,h].sort((a,b)=>a-b),tot=8*(w+d+h),pMax=tot-2*sMin,pMin=tot-2*sMax;return {answer:`가장 길 때 ${pMax}cm, 가장 짧을 때 ${pMin}cm`,prompt:`<p>다음 직육면체의 전개도를 그렸을 때, 전개도의 둘레의 길이가 가장 길 때와 가장 짧을 때의 길이를 각각 구하세요.</p>${cubeDiagramV(w,d,h)}`,solution:`<p>직육면체의 여섯 면은 ${Math.max(w,h)}×${Math.min(w,h)}cm 두 장, ${Math.max(w,d)}×${Math.min(w,d)}cm 두 장, ${Math.max(h,d)}×${Math.min(h,d)}cm 두 장입니다. 여섯 면을 따로 놓았을 때 둘레의 합은 2×[2(${w}+${h})+2(${w}+${d})+2(${h}+${d})]=${tot}cm입니다.</p><p>전개도에서 서로 붙인 변은 안쪽에 놓여 바깥 둘레에 포함되지 않습니다. 붙인 변 길이의 합을 Σ라 하면 전개도 둘레는 ${tot}−2Σ입니다. 직육면체에서 같은 방향의 모서리 4개는 네 옆면을 한 바퀴 연결합니다. 전개도에서 이 4개를 모두 붙여 두면 옆면이 고리처럼 닫혀 평평하게 펼칠 수 없으므로, 같은 방향의 연결 변은 최대 3개입니다. 따라서 Σ는 적어도 3×${s[0]}+2×${s[1]}=${sMin}cm이고, 많아도 3×${s[2]}+2×${s[1]}=${sMax}cm입니다.</p><p>제시한 두 전개도는 각각 극값을 만드는 예입니다. 가장 짧은 둘레는 ${tot}−2×${sMax}=<strong>${pMin}cm</strong>, 가장 긴 둘레는 ${tot}−2×${sMin}=<strong>${pMax}cm</strong>입니다.</p><p class="source52-p50e24-answer">답: 가장 길 때 ${pMax}cm, 가장 짧을 때 ${pMin}cm</p>`,answerVisual:`<div class="source52-p50e24-witness"><figure><figcaption>가장 짧은 둘레 · Σ=${sMax}cm · 면 치수 cm</figcaption>${netSvgV(layMax,"minimum")}</figure><figure><figcaption>가장 긴 둘레 · Σ=${sMin}cm · 면 치수 cm</figcaption>${netSvgV(layMin,"maximum")}</figure></div>`,answerModel:{facePerimeterSum:tot,seamLengthSumExtrema:[sMin,sMax],perimeterExtrema:[pMax,pMin]}};};
const VARIANTS=Object.freeze([variantOf(8,4,5,22,34,[[8, 13, 12, 18, "4×5"], [0, 13, 8, 18, "8×5"], [12, 13, 20, 18, "8×5"], [8, 5, 12, 13, "4×8"], [8, 18, 12, 26, "4×8"], [8, 0, 12, 5, "4×5"]],[[12, 9, 16, 14, "4×5"], [4, 9, 12, 14, "8×5"], [0, 9, 4, 14, "4×5"], [4, 5, 12, 9, "8×4"], [4, 14, 12, 18, "8×4"], [4, 0, 12, 5, "8×5"]]),
variantOf(9,5,6,27,39,[[9, 15, 14, 21, "5×6"], [0, 15, 9, 21, "9×6"], [14, 15, 23, 21, "9×6"], [9, 6, 14, 15, "5×9"], [9, 21, 14, 30, "5×9"], [9, 0, 14, 6, "5×6"]],[[14, 11, 19, 17, "5×6"], [5, 11, 14, 17, "9×6"], [0, 11, 5, 17, "5×6"], [5, 6, 14, 11, "9×5"], [5, 17, 14, 22, "9×5"], [5, 0, 14, 6, "9×6"]])]);
function build(pool=0){const q=build0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function build0() {
    const m=verifyModel();
    const prompt=`<div class="source52-p50e24-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음 직육면체의 전개도를 그렸을 때, 전개도의 둘레의 길이가 가장 길 때와 가장 짧을 때의 길이를 각각 구하세요.</p>${cubeDiagram()}</div>`;
    const solution=`<div class="source52-p50e24-solution" data-source-answer="${sourceItemId}"><p>직육면체의 여섯 면은 6×4cm 두 장, 6×3cm 두 장, 4×3cm 두 장입니다. 여섯 면을 따로 놓았을 때 둘레의 합은 2×[2(6+4)+2(6+3)+2(4+3)]=104cm입니다.</p><p>전개도에서 서로 붙인 변은 안쪽에 놓여 바깥 둘레에 포함되지 않습니다. 붙인 변 길이의 합을 Σ라 하면 전개도 둘레는 104−2Σ입니다. 직육면체에서 같은 방향의 모서리 4개는 네 옆면을 한 바퀴 연결합니다. 전개도에서 이 4개를 모두 붙여 두면 옆면이 고리처럼 닫혀 평평하게 펼칠 수 없으므로, 같은 방향의 연결 변은 최대 3개입니다. 따라서 Σ는 적어도 3×3+2×4=17cm이고, 많아도 3×6+2×4=26cm입니다.</p><p>제시한 두 전개도는 각각 극값을 만드는 예입니다. 가장 짧은 둘레는 104−2×26=<strong>52cm</strong>, 가장 긴 둘레는 104−2×17=<strong>70cm</strong>입니다.</p><p class="source52-p50e24-answer">답: 가장 길 때 70cm, 가장 짧을 때 52cm</p></div>`;
    return Object.freeze({prompt,answer:"가장 길 때 70cm, 가장 짧을 때 52cm",solution,answerVisual:`<div class="source52-p50e24-witness"><figure><figcaption>가장 짧은 둘레 · Σ=26cm · 면 치수 cm</figcaption>${netSvg("minimum")}</figure><figure><figcaption>가장 긴 둘레 · Σ=17cm · 면 치수 cm</figcaption>${netSvg("maximum")}</figure></div>`,sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:all-net-perimeter-extrema`,generationMode:"fixed-verified-pool",verifiedVariantCount:1,verifiedVariantTarget:1,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:"verified-reconstruction",sourcePdfPage:46,sourcePrintedPage:50,publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"spanning-tree-edge-bounds-and-net-witnesses",questionModel:{dimensions:m.dimensions},answerModel:{facePerimeterSum:m.facePerimeterSum,seamLengthSumExtrema:[m.maximumSeamSum,m.minimumSeamSum],perimeterExtrema:[m.maximumPerimeter,m.minimumPerimeter]}});
  }
  function belongs(type){return Boolean(type&&(type.id===sourceItemId||type.sourceItemId===sourceItemId||type.generatorKey===generatorKey));}
  function resolves(type){return Boolean(type&&type.id===sourceItemId&&type.sourceItemId===sourceItemId&&type.generatorKey===generatorKey&&type.sourceVerified===true&&type.reviewLocked===false);}
  function generate(type,user,difficulty,seed,variant=0){if(!belongs(type)||!resolves(type)||![0,1,2].includes(Number(variant)))return null;return build(Number(variant));}
  function install(target){const bank=target?.HSE_GENERATORS;if(!bank||typeof bank.generatorKey!=="function"||typeof bank.generate!=="function")return false;if(bank.__source52U5P50E24Installed)return true;const oldKey=bank.generatorKey.bind(bank),oldGenerate=bank.generate.bind(bank);bank.generatorKey=type=>belongs(type)?(resolves(type)?generatorKey:""):oldKey(type);bank.generate=(type,user,difficulty,seed,variant=0)=>belongs(type)?generate(type,user,difficulty,seed,variant):oldGenerate(type,user,difficulty,seed,variant);if(Array.isArray(bank.names)&&!bank.names.includes(generatorKey))bank.names.push(generatorKey);Object.defineProperty(bank,"__source52U5P50E24Installed",{value:true});return true;}
  return Object.freeze({sourceItemId,generatorKey,faces,verifyModel,cubeDiagram,netSvg,build,generate,belongs,resolves,install});
});
