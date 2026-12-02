(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.HSE_SOURCE_52_CUBOID_PAGE49_M3 = api;
  api.install(root);
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceItemId = "5-2-u5-e1-mission-3";
  const generatorKey = "source52CuboidTapeWrapPage49Mission3";
  const definition = Object.freeze({ sourceItemId, generatorKey, sourcePdfPage: 45, sourcePrintedPage: 49 });
  const source = Object.freeze({ widthCm: 30, depthCm: 24, heightCm: 35, wrapsPerLoop: 2, knotCm: 16, loopCount: 3 });

  function verifyModel() {
    const { widthCm: w, depthCm: d, heightCm: h, wrapsPerLoop, knotCm, loopCount } = source;
    const loops = Object.freeze([
      Object.freeze({ directions: "가로·높이", perimeterCm: 2 * (w + h) }),
      Object.freeze({ directions: "세로·높이", perimeterCm: 2 * (d + h) }),
      Object.freeze({ directions: "가로·세로", perimeterCm: 2 * (w + d) })
    ]);
    const oneWrapCm = loops.reduce((sum, loop) => sum + loop.perimeterCm, 0);
    const wrappedTapeCm = wrapsPerLoop * oneWrapCm;
    const knotTapeCm = loopCount * knotCm;
    const totalCm = wrappedTapeCm + knotTapeCm;
    if (loops.map(loop => loop.perimeterCm).join(",") !== "130,118,108" || oneWrapCm !== 356 || wrappedTapeCm !== 712 || knotTapeCm !== 48 || totalCm !== 760) {
      throw new Error("세 방향 고리의 길이·두 번 감기·세 매듭 길이 합이 원문 조건과 일치해야 합니다.");
    }
    return Object.freeze({ loops, oneWrapCm, wrapsPerLoop, wrappedTapeCm, knotCount: loopCount, knotCm, knotTapeCm, totalCm, answerCm: totalCm });
  }

  function knot(x, y, rotate = 0) {
    return `<g class="source52-p49m3-knot" transform="translate(${x} ${y}) rotate(${rotate})"><path d="M0 0C-13 -12 -22 -7 -19 0C-15 7 -7 5 0 0C7 -5 15 -7 19 0C22 7 13 12 0 0M0 0l-4 16m4-16 5 16"/></g>`;
  }

  function diagram({ solution = false } = {}) {
    const model = verifyModel();
    // 교재 그림처럼 높이(35)가 가로(30)보다 긴 상자, 각 면의 가운데를 지나는 가는 테이프 선, 길이는 점선 호로 나타낸다.
    const arc = (x1, y1, x2, y2, bulge) => { const L = Math.hypot(x2 - x1, y2 - y1), nx = (y2 - y1) / L, ny = -(x2 - x1) / L; return `<path d="M${x1} ${y1} Q${(x1 + x2) / 2 + nx * bulge * 2} ${(y1 + y2) / 2 + ny * bulge * 2} ${x2} ${y2}" style="stroke:#222;stroke-width:1;stroke-dasharray:4 3"/>`; };
    const tape = d => `<path d="${d}" style="stroke-width:1.6"/>`;
    return `<svg class="source52-p49m3-diagram" viewBox="20 -5 560 470" style="width:min(100%,420px)" role="img" aria-label="가로 30cm, 세로 24cm, 높이 35cm인 상자에 세 방향으로 각 방향의 테이프와 세 개의 매듭, 각 테이프는 두 번 감음${solution ? "; 각 고리 둘레 130cm, 118cm, 108cm" : ""}" xmlns="http://www.w3.org/2000/svg">
      <g class="source52-p49m3-cuboid">
        <path d="M100 120H340L450 10H210Z M100 120V400H340V120 M340 120 450 10V290L340 400"/>
      </g>
      <g class="source52-p49m3-wraps" data-loop-count="${model.loops.length}" data-wraps-per-loop="${model.wrapsPerLoop}">
        <!-- The source illustrates one line per direction; the text specifies two wraps. -->
        ${tape("M100 260H340L450 150")}
        ${tape("M155 65H395V345")}
        ${tape("M220 400V120L330 10")}
      </g>
      ${knot(275, 65, 0)}${knot(220, 150, 0)}${knot(395, 205, -40)}
      <g class="source52-p49m3-dimensions">
        ${arc(340, 400, 100, 400, 18)}${arc(450, 290, 340, 400, 12)}${arc(450, 10, 450, 290, 16)}
        <text x="150" y="452" text-anchor="middle">30cm</text>
        <text x="470" y="390" text-anchor="middle">24cm</text>
        <text x="520" y="80" text-anchor="middle">35cm</text>
      </g>
    </svg>`;
  }

  // VARIANTS-BEGIN
// 2026-12-02 같은 구조의 변형 문항(pool 1·2). pool 0은 원문 그대로이고 답은 scratchpad 검산 스크립트로 독립 계산했다.
const relabel=(svg,w,d,h,loops)=>svg.replace('가로 30cm, 세로 24cm, 높이 35cm',`가로 ${w}cm, 세로 ${d}cm, 높이 ${h}cm`).replace('>30cm<',`>${w}cm<`).replace('>24cm<',`>${d}cm<`).replace('>35cm<',`>${h}cm<`).replace('각 고리 둘레 130cm, 118cm, 108cm',`각 고리 둘레 ${loops.join('cm, ')}cm`);
const NUMW=['','한','두','세'];
const variantOf=(w,d,h,wraps,knot)=>{const l=[2*(w+h),2*(d+h),2*(w+d)],one=l[0]+l[1]+l[2],wr=wraps*one,kn=3*knot,total=wr+kn;
return {answer:`${total}cm`,prompt:`<p>다음 그림과 같은 상자를 색 테이프로 묶었다. 색 테이프는 ${wraps}번씩 감았고, 매듭을 묶는 데 ${knot}cm씩 사용했다. 사용한 색 테이프는 모두 몇 cm인가요?</p>${relabel(diagram(),w,d,h,l)}`,
solution:`<p>그림에는 세 방향의 고리가 있고, 각 고리 둘레를 ${NUMW[wraps]} 번씩 감습니다. 매듭은 세 고리에 하나씩 있습니다.</p>${relabel(diagram({solution:true}),w,d,h,l)}<ol><li>가로와 높이 방향 고리: 2×(${w}+${h})=${l[0]}cm</li><li>세로와 높이 방향 고리: 2×(${d}+${h})=${l[1]}cm</li><li>가로와 세로 방향 고리: 2×(${w}+${d})=${l[2]}cm</li><li>세 고리를 ${NUMW[wraps]} 번씩 감은 길이: ${wraps}×(${l[0]}+${l[1]}+${l[2]})=${wr}cm</li><li>세 매듭에 쓴 길이: 3×${knot}=${kn}cm</li></ol><p>모두 ${wr}+${kn}=<strong>${total}cm</strong>입니다.</p><p class="source52-p49m3-final-answer">답: ${total}cm</p>`};};
const VARIANTS=Object.freeze([variantOf(36,28,42,2,18),variantOf(25,20,30,3,14)]);
function makeQuestion(pool=0){const q=makeQuestion0();if(!Number.isInteger(pool)||pool<0||pool>2)return null;if(!pool)return Object.freeze({...q,verifiedVariantCount:3,verifiedVariantTarget:3});const v=VARIANTS[pool-1],open=t=>t.slice(0,t.indexOf('>')+1);return Object.freeze({...q,prompt:open(q.prompt).replace('data-pool-index="0"',`data-pool-index="${pool}"`)+v.prompt+'</div>',solution:open(q.solution)+v.solution+'</div>',answer:v.answer,answerVisual:v.answerVisual===undefined?q.answerVisual:v.answerVisual,answerModel:v.answerModel||q.answerModel,variant:pool,variantIndex:pool,poolIndex:pool,verifiedPoolIndex:pool,verifiedVariantId:`${q.sourceItemId}:v${pool}`,verifiedVariantCount:3,verifiedVariantTarget:3});}
// VARIANTS-END
function makeQuestion0() {
    const model = verifyModel();
    const prompt = `<div class="source52-p49m3-question" data-source-item-id="${sourceItemId}" data-pool-index="0"><p>다음 그림과 같은 상자를 색 테이프로 묶었다. 색 테이프는 2번씩 감았고, 매듭을 묶는 데 16cm씩 사용했다. 사용한 색 테이프는 모두 몇 cm인가요?</p>${diagram()}</div>`;
    const solution = `<div class="source52-p49m3-solution" data-source-answer="${sourceItemId}"><p>그림에는 세 방향의 고리가 있고, 각 고리 둘레를 두 번씩 감습니다. 매듭은 세 고리에 하나씩 있습니다.</p>${diagram({ solution: true })}<ol><li>가로와 높이 방향 고리: 2×(30+35)=130cm</li><li>세로와 높이 방향 고리: 2×(24+35)=118cm</li><li>가로와 세로 방향 고리: 2×(30+24)=108cm</li><li>세 고리를 두 번씩 감은 길이: 2×(130+118+108)=712cm</li><li>세 매듭에 쓴 길이: 3×16=48cm</li></ol><p>모두 712+48=<strong>760cm</strong>입니다.</p><p class="source52-p49m3-final-answer">답: 760cm</p></div>`;
    return Object.freeze({ prompt, answer: "760cm", solution, sourceItemId, generator: generatorKey,
      variant: 0, variantIndex: 0, poolIndex: 0, verifiedPoolIndex: 0,
      verifiedVariantId: `${sourceItemId}:fixed-three-double-wraps`, difficultyOffset: 0, difficultyLevel: 2, difficultyRank: 2,
      sourceStructurePreserved: true, answerVisualRequired: false, answerVisualStatus: "not-required",
      publisherKeyVerified: false, publisherAnswerVerified: false, handwrittenAnswerVerified: false,
      answerVerification: "independent-three-loop-double-wrap-and-knots-model", generationMode: "fixed-verified-pool",
      verifiedVariantCount: 1, verifiedVariantTarget: 1, answerModel: model });
  }

  function install(target) {
    const api = target?.HSE_GENERATORS;
    if (!api || typeof api.generatorKey !== "function" || typeof api.generate !== "function") return false;
    if (api.__source52P49M3Installed) return true;
    const previousKey = api.generatorKey.bind(api), previousGenerate = api.generate.bind(api);
    const matches = type => type && (type.id === sourceItemId || type.sourceItemId === sourceItemId || type.generatorKey === generatorKey);
    api.generatorKey = type => matches(type)
      ? type.id === sourceItemId && type.sourceItemId === sourceItemId && type.generatorKey === generatorKey && type.reviewLocked === false && type.sourceVerified === true ? generatorKey : ""
      : previousKey(type);
    api.generate = (type, rank, difficulty, seed, variant = 0) => matches(type)
      ? api.generatorKey(type) && [0,1,2].includes(Number(variant)) ? makeQuestion(Number(variant)) : null
      : previousGenerate(type, rank, difficulty, seed, variant);
    if (Array.isArray(api.names) && !api.names.includes(generatorKey)) api.names.push(generatorKey);
    Object.defineProperty(api, "__source52P49M3Installed", { value: true });
    return true;
  }

  return Object.freeze({ definition, source, verifyModel, diagram, makeQuestion, install });
});
