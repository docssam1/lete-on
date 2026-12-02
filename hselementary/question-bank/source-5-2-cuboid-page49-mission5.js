(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE49_M5 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e1-mission-5";
  const generatorKey = "source52CuboidEightBlocksPage49Mission5";
  const block = Object.freeze({ length: 5, width: 3, height: 1, count: 8 });
  const allocations = Object.freeze([
    [8, 1, 1], [1, 8, 1], [1, 1, 8],
    [4, 2, 1], [4, 1, 2], [2, 4, 1], [2, 1, 4], [1, 4, 2], [1, 2, 4],
    [2, 2, 2]
  ].map(row => Object.freeze(row)));
  const dimensions = allocation => Object.freeze([block.length * allocation[0], block.width * allocation[1], block.height * allocation[2]]);
  const canonical = dims => [...dims].sort((a, b) => b - a).join("×");
  const arrangements = Object.freeze(allocations.map((allocation, index) => Object.freeze({
    index: index + 1,
    blocks: allocation,
    dims: dimensions(allocation),
    canonicalDimensions: canonical(dimensions(allocation))
  })));
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 45, sourcePrintedPage: 49 });

  function verifyModel() {
    if (block.length !== 5 || block.width !== 3 || block.height !== 1 || block.count !== 8) throw new Error("원문 블록은 5×3×1cm 8개여야 합니다.");
    if (allocations.length !== 10 || allocations.some(([a, b, c]) => a * b * c !== block.count)) throw new Error("블록 수가 8개인 축별 배열을 빠짐없이 열거해야 합니다.");
    const uniqueDims = new Set(arrangements.map(row => row.canonicalDimensions));
    if (uniqueDims.size !== arrangements.length) throw new Error("회전·뒤집기 동치로 합친 뒤 결과 크기가 중복됩니다.");
    const groups = [allocations.filter(row => row.slice().sort((a, b) => b - a).join(",") === "8,1,1").length,
      allocations.filter(row => row.slice().sort((a, b) => b - a).join(",") === "4,2,1").length,
      allocations.filter(row => row[0] === 2 && row[1] === 2 && row[2] === 2).length];
    if (groups.join(",") !== "3,6,1") throw new Error("8개 블록 분배는 3+6+1가지여야 합니다.");
    return Object.freeze({ block, allocations, arrangements, groups: Object.freeze(groups), answer: 10 });
  }

  function diagram() {
    const line = (x1, y1, x2, y2, cls = "outline") => `<line class="source52-p49m5-${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    const left = 75, top = 116, frontW = 210, frontH = 48, depthX = 105, depthY = -70;
    const right = left + frontW, bottom = top + frontH, backLeft = left + depthX, backRight = right + depthX, backTop = top + depthY, backBottom = bottom + depthY;
    const outline = [line(left, top, right, top), line(right, top, right, bottom), line(right, top, backRight, backTop), line(backRight, backTop, backRight, backBottom),
      line(backRight, backBottom, right, bottom), line(right, bottom, left, bottom), line(left, bottom, left, top),
      line(left, top, backLeft, backTop), line(backLeft, backTop, backRight, backTop)].join("");
    // 교재처럼 5cm는 앞 밑변, 3cm는 오른쪽 아래 뒤로 가는 모서리, 1cm는 뒤 오른쪽 세로 모서리 바깥 점선 호로 나타낸다.
    const arc = (x1, y1, x2, y2, bulge) => { const L = Math.hypot(x2 - x1, y2 - y1), nx = (y2 - y1) / L, ny = -(x2 - x1) / L; return `<path d="M${x1} ${y1} Q${(x1 + x2) / 2 + nx * bulge * 2} ${(y1 + y2) / 2 + ny * bulge * 2} ${x2} ${y2}" style="fill:none;stroke:#222;stroke-width:1;stroke-dasharray:4 3"/>`; };
    const dimensions = `<g class="source52-p49m5-dimensions">
      ${arc(right, bottom, left, bottom, 13)}<rect x="${left + frontW / 2 - 24}" y="${bottom + 4}" width="48" height="22" style="fill:#fff;stroke:none"/><text x="${left + frontW / 2}" y="${bottom + 22}" text-anchor="middle">5cm</text>
      ${arc(backRight, backBottom, right, bottom, 10)}<text x="${(right + backRight) / 2 + 34}" y="${(bottom + backBottom) / 2 + 22}" text-anchor="middle">3cm</text>
      ${arc(backRight, backTop, backRight, backBottom, 8)}<text x="${backRight + 20}" y="${(backTop + backBottom) / 2 + 6}">1cm</text>
    </g>`;
    return `<svg class="source52-p49m5-diagram" viewBox="0 0 452 235" role="img" aria-label="5cm, 3cm, 1cm 변의 길이를 가진 직육면체 한 개" xmlns="http://www.w3.org/2000/svg"><g>${outline}</g>${dimensions}</svg>`;
  }

  function arrangementTable() {
    return `<div class="source52-p49m5-table-wrap"><table class="source52-p49m5-table"><caption>축별 블록 수와 완성한 직육면체의 크기</caption><thead><tr><th scope="col">가로·세로·높이 방향 블록 수</th><th scope="col">완성한 직육면체 크기(회전·뒤집기 동치)</th></tr></thead><tbody>${arrangements.map(row => `<tr><td>${row.blocks.join("×")}개</td><td>${row.canonicalDimensions}cm</td></tr>`).join("")}</tbody></table></div>`;
  }

  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
// 변형: 블록의 세 길이와 개수만 다르다. 축별 블록 수(x,y,z), x·y·z=개수를 모두 열거하고 회전·뒤집기 동치(큰 순 정렬)로 합쳐 센다.
const allocFor=N=>{const r=[];for(let x=1;x<=N;x++)for(let y=1;y<=N;y++)for(let z=1;z<=N;z++)if(x*y*z===N)r.push([x,y,z]);return r;};
const diagramV=(a,b,c)=>diagram().replace('가로, 세로, 높이',"가로, 세로, 높이").replace(/>([531])cm</g,(m,n)=>`>${{5:a,3:b,1:c}[n]}cm<`).replace('5cm, 3cm, 1cm 변의 길이를',`${a}cm, ${b}cm, ${c}cm 변의 길이를`);
const variantOf=(a,b,c,N)=>{const rows=allocFor(N).map(al=>({blocks:al,dims:[a*al[0],b*al[1],c*al[2]].sort((p,q)=>q-p)})),seen=new Set(),uniq=[];for(const r of rows){const k=r.dims.join('×');if(!seen.has(k)){seen.add(k);uniq.push({blocks:r.blocks,canonicalDimensions:k});}}
const pat=new Map();for(const r of rows){const k=r.blocks.slice().sort((p,q)=>q-p).join(',');pat.set(k,(pat.get(k)||0)+1);}
const groups=[...pat].map(([k,n])=>`(${k})의 순서 바꾸기 ${n}가지`).join(', '),sum=[...pat.values()].join('+'),tot=rows.length;
if(uniq.length!==tot)throw new Error('회전·뒤집기 동치로 합친 크기가 겹칩니다.');
const table=`<div class="source52-p49m5-table-wrap"><table class="source52-p49m5-table"><caption>축별 블록 수와 완성한 직육면체의 크기</caption><thead><tr><th scope="col">가로·세로·높이 방향 블록 수</th><th scope="col">완성한 직육면체 크기(회전·뒤집기 동치)</th></tr></thead><tbody>${uniq.map(row=>`<tr><td>${row.blocks.join("×")}개</td><td>${row.canonicalDimensions}cm</td></tr>`).join("")}</tbody></table></div>`;
return {answer:`${tot}가지`,prompt:`<p>가로, 세로, 높이가 각각 ${a}cm, ${b}cm, ${c}cm인 직육면체 ${N}개를 차곡차곡 쌓아 한 개의 직육면체를 만들려고 합니다. 같은 크기의 면끼리 닿게 하여 만들고, 돌리거나 뒤집어서 겹치는 모양은 같은 것으로 볼 때 서로 다른 직육면체는 모두 몇 개인가요?</p>${diagramV(a,b,c)}`,solution:`<p>각 조각은 ${a}cm, ${b}cm, ${c}cm의 서로 다른 변을 가집니다. 같은 크기의 면끼리 맞닿으면 같은 길이 방향끼리 이어지므로, 큰 직육면체의 세 방향에 놓인 조각 수를 각각 a, b, c라고 할 수 있습니다.</p><ol><li>조각이 모두 ${N}개이므로 <strong>a×b×c=${N}</strong>입니다.</li><li>${N}을 세 방향으로 나누는 방법은 ${groups}입니다. 모두 ${sum}=${tot}가지입니다.</li><li>완성한 크기를 회전·뒤집기 동치로 한 번 더 합쳐 확인해도 ${tot}가지 크기는 서로 겹치지 않습니다.</li></ol>${table}<p class="source52-p49m5-final-answer">답: ${tot}가지</p>`,answerVisual:diagramV(a,b,c),answerModel:{block:{length:a,width:b,height:c,count:N},answer:tot}};};
const VARIANTS=Object.freeze([variantOf(7,3,2,6),variantOf(5,2,1,9)]);
function makeQuestion(pool=0){const q=makeQuestion0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function makeQuestion0() {
    const answerModel = verifyModel();
    const prompt = `<div class="source52-p49m5-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>가로, 세로, 높이가 각각 5cm, 3cm, 1cm인 직육면체 8개를 차곡차곡 쌓아 한 개의 직육면체를 만들려고 합니다. 같은 크기의 면끼리 닿게 하여 만들고, 돌리거나 뒤집어서 겹치는 모양은 같은 것으로 볼 때 서로 다른 직육면체는 모두 몇 개인가요?</p>${diagram()}</div>`;
    const solution = `<div class="source52-p49m5-solution" data-source-answer="${sourceItemId}"><p>각 조각은 5cm, 3cm, 1cm의 서로 다른 변을 가집니다. 같은 크기의 면끼리 맞닿으면 같은 길이 방향끼리 이어지므로, 큰 직육면체의 세 방향에 놓인 조각 수를 각각 a, b, c라고 할 수 있습니다.</p><ol><li>조각이 모두 8개이므로 <strong>a×b×c=8</strong>입니다.</li><li>8을 세 방향으로 나누는 방법은 (8,1,1)의 순서 바꾸기 3가지, (4,2,1)의 순서 바꾸기 6가지, (2,2,2) 1가지입니다. 모두 3+6+1=10가지입니다.</li><li>완성한 크기를 회전·뒤집기 동치로 한 번 더 합쳐 확인해도 열 가지 크기는 서로 겹치지 않습니다.</li></ol>${arrangementTable()}<p class="source52-p49m5-final-answer">답: 10가지</p></div>`;
    return Object.freeze({ prompt, answer: "10가지", solution, answerVisual: diagram(), sourceItemId, generator: generatorKey, variant: 0, variantIndex: 0,
      poolIndex: 0, verifiedPoolIndex: 0, verifiedVariantId: `${sourceItemId}:ten-distinct-prism-arrangements`, difficultyOffset: 0,
      difficultyLevel: 2, difficultyRank: 2, sourceStructurePreserved: true, answerVisualRequired: true,
      answerVisualStatus: "verified-reconstruction", publisherKeyVerified: false, publisherAnswerVerified: false,
      handwrittenAnswerVerified: false, answerVerification: "independent-distinct-dimensions-factor-triples", generationMode: "fixed-verified-pool",
      verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P49M5Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? (type.id === sourceItemId || type.id === "5-2-u5-t1-5") && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && [0,1,2].includes(Number(variant)) ? makeQuestion(Number(variant)) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P49M5Installed", { value: true });
    return true;
  }

  return Object.freeze({ definition, block, allocations, arrangements, verifyModel, diagram, makeQuestion, install });
});
