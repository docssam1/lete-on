(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE54_E4 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const sourceItemId="5-2-u5-e4-exploration-1", generatorKey="source52CuboidRollPage54Exploration4";
  const definition=Object.freeze({sourceItemId,generatorKey,sourcePdfPage:50,sourcePrintedPage:54});
  const net=Object.freeze({"0,0":2,"1,0":5,"1,1":4,"2,1":3,"2,2":1,"3,2":6});
  const moves=Object.freeze(["R","R","R","F","F","R"]);
  const pathCells=Object.freeze([[0,0],[1,0],[2,0],[3,0],[3,1],[3,2],[4,2]]);
  const initial=Object.freeze({"+x":3,"-x":2,"+y":5,"-y":1,"+z":4,"-z":6});
  const rolls=Object.freeze({
    R:{"+x":"-z","+z":"+x","-x":"+z","-z":"-x","+y":"+y","-y":"-y"},
    F:{"-y":"-z","+z":"-y","+y":"+z","-z":"+y","+x":"+x","-x":"-x"},
    L:{"-x":"-z","+z":"-x","+x":"+z","-z":"+x","+y":"+y","-y":"-y"}
  });
  const negate=v=>v.map(n=>-n), key=(x,y)=>`${x},${y}`, vectors={"+x":[1,0,0],"-x":[-1,0,0],"+y":[0,1,0],"-y":[0,-1,0],"+z":[0,0,1],"-z":[0,0,-1]};
  function foldNet(){
    const root="1,1", basis=new Map([[root,[[0,0,1],[1,0,0],[0,1,0]]]]), queue=[root];
    while(queue.length){const p=queue.shift(),[x,y]=p.split(",").map(Number),[n,u,v]=basis.get(p);const transitions=[[[1,0],[u,negate(n),v]],[[-1,0],[negate(u),n,v]],[[0,1],[v,u,negate(n)]],[[0,-1],[negate(v),u,n]]];
      for(const [[dx,dy],state] of transitions){const q=key(x+dx,y+dy);if(net[q]!==undefined&&!basis.has(q)){basis.set(q,state);queue.push(q);}}
    }
    if(basis.size!==6)throw new Error("주사위 전개도 여섯 면이 모두 연결되지 않았습니다.");
    const byNormal=new Map([...basis].map(([p,[n]])=>[n.join(","),net[p]]));
    const pairs=[];for(const v of [[1,0,0],[0,1,0],[0,0,1]]){const a=byNormal.get(v.join(",")),b=byNormal.get(negate(v).join(","));pairs.push([a,b].sort((x,y)=>x-y));}
    return pairs.sort((a,b)=>a[0]-b[0]);
  }
  function simulate(){let state={...initial};const bottoms=[state["-z"]];for(const move of moves){const mapping=rolls[move];state=Object.fromEntries(Object.entries(state).map(([direction,value])=>[mapping[direction],value]));bottoms.push(state["-z"]);}return Object.freeze({oppositePairs:foldNet(),moves,bottoms:Object.freeze(bottoms),sum:bottoms.reduce((a,b)=>a+b,0)});}
  function verifyModel(){const result=simulate();if(JSON.stringify(result.oppositePairs)!==JSON.stringify([[1,5],[2,3],[4,6]]))throw new Error("전개도에서 맞은편 면을 확인하지 못했습니다.");if(JSON.stringify(result.bottoms)!==JSON.stringify([6,3,4,2,1,3,6])||result.sum!==25)throw new Error("원문 이동 경로의 바닥 눈 합이 맞지 않습니다.");if(pathCells.length!==7||moves.length+1!==pathCells.length)throw new Error("원문 바닥 칸 수가 일곱 칸이 아닙니다.");return result;}
  // 2026-11-30 교재 그림처럼: 전개도는 회색 면과 점선 접는 선, 주사위는 비스듬히 본 바닥 칸(평행사변형) 위 출발 칸에 놓고 한 줄 화살표로 경로를 잇는다. 원본에 없는 이름표(전개도·굴리기 시작 전·출발 등)는 쓰지 않는다.
  function netDiagram(){const s=48,ox=20,oy=18,has=new Set(Object.keys(net));let body="",solid="",dash="";for(const [p,n] of Object.entries(net)){const[x,y]=p.split(",").map(Number),cx=ox+x*s,cy=oy+y*s;body+=`<rect x="${cx}" y="${cy}" width="${s}" height="${s}" style="fill:#cfcfcf;stroke:none"/><text x="${cx+s/2}" y="${cy+s/2+2}">${n}</text>`;for(const [dx,dy,d] of [[0,-1,`M${cx} ${cy}h${s}`],[0,1,`M${cx} ${cy+s}h${s}`],[-1,0,`M${cx} ${cy}v${s}`],[1,0,`M${cx+s} ${cy}v${s}`]]){if(has.has(key(x+dx,y+dy))){if(dx>0||dy>0)dash+=d;}else solid+=d;}}return `<svg class="source52-p54e4-net" viewBox="0 0 250 170" role="img" aria-label="정육면체 전개도: 2의 오른쪽에 5, 5의 아래에 4, 4의 오른쪽에 3, 3의 아래에 1, 1의 오른쪽에 6이 있습니다." xmlns="http://www.w3.org/2000/svg">${body}<path d="${solid}" style="fill:none;stroke:#191511;stroke-width:1.6"/><path d="${dash}" style="fill:none;stroke:#191511;stroke-width:1.2;stroke-dasharray:4 3"/></svg>`;}
  let markerSequence=0;
  function pathDiagram({solution=false}={}){const markerId=`source52-p54e4-arrow-${++markerSequence}`;const s=40,k=26,h=24,ox=62,oy=66,Hd=40,P=(x,y)=>[ox+x*s-y*k,oy+y*h],pt=([x,y])=>`${x.toFixed(1)},${y.toFixed(1)}`,C=(x,y)=>P(x+.5,y+.5);
    const cells=pathCells.map(([x,y])=>`<polygon data-cell="${x},${y}" points="${pt(P(x,y))} ${pt(P(x+1,y))} ${pt(P(x+1,y+1))} ${pt(P(x,y+1))}" style="fill:#d6d6d6;stroke:#191511;stroke-width:1.3"/>`).join("");
    const arrows=pathCells.slice(0,-1).map(([x,y],i)=>{const[nx,ny]=pathCells[i+1],[x1,y1]=C(x,y),[x2,y2]=C(nx,ny);return `<path ${i===0?'class="start-arrow" ':''}data-step="${nx-x},${ny-y}" d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}"${i===pathCells.length-2?` marker-end="url(#${markerId})"`:""}/>`;}).join("");
    const up=([x,y])=>[x,y-Hd],a=P(0,0),b=P(1,0),c=P(1,1),d=P(0,1);
    const die=solution?"":`<g class="source52-p54e4-die" style="stroke:#191511;stroke-width:1.4;stroke-linejoin:round"><polygon points="${pt(up(a))} ${pt(up(b))} ${pt(up(c))} ${pt(up(d))}" style="fill:#e4e4e4"/><polygon points="${pt(d)} ${pt(c)} ${pt(up(c))} ${pt(up(d))}" style="fill:#c4c4c4"/><polygon points="${pt(c)} ${pt(b)} ${pt(up(b))} ${pt(up(c))}" style="fill:#8a8a8a"/></g><text x="${((up(a)[0]+up(c)[0])/2).toFixed(1)}" y="${((up(a)[1]+up(c)[1])/2+1).toFixed(1)}" style="font-size:15px">4</text><text x="${((d[0]+c[0])/2).toFixed(1)}" y="${(d[1]-Hd/2).toFixed(1)}" style="font-size:17px">1</text><text x="${((b[0]+c[0])/2).toFixed(1)}" y="${((b[1]+c[1])/2-Hd/2).toFixed(1)}" style="font-size:15px">3</text>`;
    const values=solution?pathCells.map(([x,y],i)=>{const[cx,cy]=C(x,y);return `<text class="bottom" x="${cx.toFixed(1)}" y="${(cy+1).toFixed(1)}" style="font-size:14px">${[6,3,4,2,1,3,6][i]}</text>`;}).join(""):"";
    return `<svg class="source52-p54e4-path" viewBox="0 0 270 150" role="img" aria-label="출발 칸에서 오른쪽으로 세 칸, 앞쪽으로 두 칸, 오른쪽으로 한 칸 굴립니다. 출발 칸을 포함해 모두 일곱 칸입니다.${solution?" 바닥에 닿은 수는 출발 칸부터 6, 3, 4, 2, 1, 3, 6입니다.":""}" xmlns="http://www.w3.org/2000/svg"><defs><marker id="${markerId}" viewBox="0 0 7 7" markerWidth="5" markerHeight="5" refX="6" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z"/></marker></defs>${cells}<g class="arrows" style="stroke-width:1.6">${arrows}</g>${die}${values}</svg>`;}
  function diagrams({solution=false}={}){return `<div class="source52-p54e4-diagrams" style="grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr)"><figure>${netDiagram()}</figure><figure style="grid-column:auto">${pathDiagram({solution})}</figure></div>`;}
  function makeQuestion(){const answerModel=verifyModel();const prompt=`<div class="source52-p54e4-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음 전개도를 접어 만든 정육면체를 화살표 방향으로 굴립니다. 그림에 표시된 일곱 정사각형의 바닥에 닿은 면에 쓰인 수를 모두 더하면 얼마인가요?</p>${diagrams()}</div>`;const solution=`<div class="source52-p54e4-solution" data-source-answer="${sourceItemId}"><p>전개도를 접어 맞은편 면을 확인하고, 시작 방향과 화살표 경로대로 한 칸씩 굴립니다.</p><ol><li>전개도에서 맞은편 면은 1과 5, 2와 3, 4와 6입니다.</li><li>처음에는 윗면 4, 앞면 1, 오른쪽 면 3입니다.</li><li>출발 칸을 포함하고 오른쪽으로 세 번, 앞쪽으로 두 번, 오른쪽으로 한 번 굴리면 바닥에 닿는 수는 6, 3, 4, 2, 1, 3, 6입니다.</li><li>모두 더하면 6+3+4+2+1+3+6=<strong>25</strong>입니다.</li></ol><p class="source52-p54e4-final">답: 25</p></div>`;return Object.freeze({prompt,answer:"25",solution,answerVisual:diagrams({solution:true}),sourceItemId,generator:generatorKey,variant:0,variantIndex:0,poolIndex:0,verifiedPoolIndex:0,verifiedVariantId:`${sourceItemId}:source-dice-roll-path`,difficultyOffset:0,difficultyLevel:2,difficultyRank:2,sourceStructurePreserved:true,answerVisualRequired:true,answerVisualStatus:"verified-reconstruction",publisherKeyVerified:false,publisherAnswerVerified:false,handwrittenAnswerVerified:false,answerVerification:"independent-dice-net-fold-and-roll-simulation",generationMode:"fixed-verified-pool",verifiedVariantCount:1,verifiedVariantTarget:1,answerModel});}
  function install(target){const api=target?.HSE_GENERATORS;if(!api||typeof api.generatorKey!=="function"||typeof api.generate!=="function")return false;if(api.__source52P54E4Installed)return true;const oldKey=api.generatorKey.bind(api),oldGenerate=api.generate.bind(api),matches=t=>t&&(t.id===sourceItemId||t.sourceItemId===sourceItemId||t.generatorKey===generatorKey);api.generatorKey=t=>matches(t)?t.id===sourceItemId&&t.sourceItemId===sourceItemId&&t.generatorKey===generatorKey&&t.reviewLocked===false&&t.sourceVerified===true?generatorKey:"":oldKey(t);api.generate=(t,rank,difficulty,seed,variant=0)=>matches(t)?api.generatorKey(t)&&Number(variant)===0?makeQuestion():null:oldGenerate(t,rank,difficulty,seed,variant);if(Array.isArray(api.names)&&!api.names.includes(generatorKey))api.names.push(generatorKey);Object.defineProperty(api,"__source52P54E4Installed",{value:true});return true;}
  return Object.freeze({definition,net,moves,pathCells,foldNet,simulate,verifyModel,diagrams,makeQuestion,install});
});
