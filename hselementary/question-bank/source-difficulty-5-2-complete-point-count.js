// 황소 초등 5-2 점대칭: 그림으로 확인하는 자르기와 경우의 수.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const key = p => p.join(",");
  const sum = list => list.reduce((a,b)=>a+b,0);

  function row(problem,svg,answer,steps,visual) {
    return {
      prompt:`<div data-four-up-balanced><p>${problem}</p>${svg}</div>`,answer,
      solution:`<ol>${steps.map(text=>`<li>${text}</li>`).join("")}</ol>`,
      ...(visual?{answerVisual:visual,answerVisualRequired:true,answerVisualStatus:"verified-reconstruction"}:{})
    };
  }

  function add(id,build,easy,hard) {
    pools[`5-2-u3-${id}`]={easy:[build(...easy)],hard:[build(...hard)]};
  }

  function fit(w,h,description,markup,meta="") {
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${description}" ${meta} style="display:block;width:min(100%,${w}px);height:auto;margin:3px auto">${markup}</svg>`;
  }

  function label(x,y,s,size=11) {
    return `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" dominant-baseline="middle" fill="#222" stroke="#fff" stroke-width="1.6" paint-order="stroke">${s}</text>`;
  }

  const bounds=(w,h)=>[[0,0],[w,0],[w,h],[0,h],[0,0]];

  function grid(w,h,kind,details={}) {
    const sq=details.small?Math.min(15,72/w,61/h):Math.min(28,180/w,99/h);
    const pad=details.small?4:16;
    const width=Math.ceil(w*sq)+2*pad;
    const height=Math.ceil(h*sq)+2*pad;
    const map=([x,y])=>[pad + x*sq,pad + y*sq];
    const element=(tag,p,stroke,color,weight,dash="",role="")=>
      `<${tag} points="${p.map(q=>map(q).join(",")).join(" ")}" fill="${color}" stroke="${stroke}" stroke-width="${weight}" stroke-linejoin="round"${dash?` stroke-dasharray="${dash}"`:""} data-role="${role}" data-points="${p.map(key).join(";")}"/>`;
    const ln=(p,stroke,weight,dash,role)=>element("polyline",p,stroke,"none",weight,dash,role);
    const layers=[];
    if(kind==="dots") {
      for(let x=0;x<=w;x++) for(let y=0;y<=h;y++) {
        const [a,b]=map([x,y]);
        layers.push(`<circle cx="${a}" cy="${b}" r="${details.small?1:2}" fill="#333"/>`);
      }
    } else if(kind==="square"||kind==="diagonal") {
      for(let x=1;x<w;x++) layers.push(ln([[x,0],[x,h]],"#888",.7,"2 1","grid"));
      for(let y=1;y<h;y++) layers.push(ln([[0,y],[w,y]],"#888",.7,"2 1","grid"));
      if(kind==="diagonal") for(let x=0;x<w;x++) for(let y=0;y<h;y++) {
        const line=(x+y)%2?[[x+1,y],[x,y+1]]:[[x,y],[x+1,y+1]];
        layers.push(ln(line,"#777",.7,"2 1","diagonal"));
      }
    }
    if(details.pieces) {
      const plateAt=new Map();
      const colors=["#f4f4f4","#d8d8d8","#eee","#c2c2c2"];
      for(const [i,plate] of details.pieces.entries()) {
        for(const cell of plate) {
          const [x,y]=cell;
          plateAt.set(key(cell),i);
          layers.push(element("polygon",[[x,y],[x+1,y],[x+1,y+1],[x,y+1]],"#999",colors[i],.45,"",`piece-${i}`));
        }
      }
      for(const [[x,y],i] of [...plateAt.entries()].map(([p,index])=>[p.split(",").map(Number),index])) {
        if(x+1<w && plateAt.get(key([x+1,y]))!==i) layers.push(ln([[x+1,y],[x+1,y+1]],"#222",1.5,"","cut"));
        if(y+1<h && plateAt.get(key([x,y+1]))!==i) layers.push(ln([[x,y+1],[x+1,y+1]],"#222",1.5,"","cut"));
      }
    }
    for(const p of details.roads||[]) layers.push(ln(p,"#555",.9,"","road"));
    if(details.loop) layers.push(element("polygon",details.loop,"#222","#ddd",1.3,"","answer-shape"));
    if(details.cut) layers.push(ln(details.cut,"#222",1.6,"","cut"));
    if(details.required) layers.push(ln(details.required,"#222",2.7,"","required"));
    layers.push(ln(bounds(w,h),"#222",1.35,"","boundary"));
    for(const [p,text,side] of details.marks||[]) {
      const [x,y]=map(p);
      layers.push(`<circle cx="${x}" cy="${y}" r="2.4" fill="#222" data-point="${key(p)}"/>`);
      layers.push(label(x,y+(side==="D"?8:-8),text,10));
    }
    return fit(width,height,`가로 ${w}칸, 세로 ${h}칸 그림`,layers.join(""),`data-board="${w},${h}" data-board-kind="${kind}"`);
  }

  function gallery(images) {
    return `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 6px">${images.map(img=>`<div>${img}</div>`).join("")}</div>`;
  }

  function countQuads(w,h,roads,choices) {
    const rectangles=choices.filter(([a,b,c])=>Math.abs((a[0]-b[0])*(c[0]-b[0])+(a[1]-b[1])*(c[1]-b[1]))<1e-7).length;
    return row(`가로 ${w}cm, 세로 ${h}cm인 직사각형에 선을 그었습니다. 선만을 따라 그릴 수 있는 사각형 중 점대칭인 모양은 몇 가지입니까? 내부에 남는 선은 무시하고 돌리거나 뒤집어 겹치는 모양은 한 번만 셉니다.`,
      grid(w,h,"web",{roads}),`${choices.length}가지`,[
        "점대칭인 사각형은 두 대각선의 가운데 점이 같은 평행사변형입니다. 선이 만나는 점끼리 이어 만든 사각형의 대각선 가운데를 확인합니다.",
        `모양과 크기가 같은 것은 한 번만 세면 직사각형이 ${rectangles}가지, 나머지 평행사변형이 ${choices.length-rectangles}가지입니다.`
      ],gallery(choices.map(loop=>grid(w,h,"web",{roads,loop,small:true}))));
  }

  function triangleCuts(n,required,cuts) {
    const marks=[[[0,0],"ㄱ","U"],...(required?[[required,"ㅇ","D"]]:[])];
    return row(`정사각형을 크기가 같은 직각이등변삼각형 ${2*n*n}개로 나누었습니다. ㄱ에서 시작하여 점선을 따라 자릅니다. ${required?"반드시 점 ㅇ을 지나야 합니다. ":""}합동인 두 조각으로 자르는 방법은 몇 가지입니까? 자른 조각을 돌리거나 뒤집어서 같은 모양이면 한 가지로 셉니다.`,
      grid(n,n,"diagonal",{marks}),`${cuts.length}가지`,[
        `두 조각에 작은 삼각형이 ${n*n}개씩 들어가야 합니다. ㄱ에서 선을 이어 가며 다시 테두리에 닿는 위치를 찾습니다.`,
        `${required?"ㅇ을 지나고 ":""}삼각형의 개수가 같아진 선 중에서, 잘라낸 조각의 모양을 움직여 나머지 조각에 완전히 포갤 수 있는 것만 남깁니다.`,
        `같은 모양이 나오는 선을 한 번씩 표시하면 그림과 같이 ${cuts.length}가지입니다.`
      ],gallery(cuts.map(cut=>grid(n,n,"diagonal",{cut,small:true}))));
  }

  function pointCuts(w,h,bends,example,choices) {
    return row(`보기처럼 점판의 테두리 위 한 점에서 시작하여 점들을 잇는 선분으로 자릅니다. 안쪽 점에서 ${bends}번까지만 꺾을 수 있으며, 다시 테두리에 닿으면 자르기를 끝냅니다. 합동인 두 조각이 되는 방법 중 보기를 빼면 몇 가지입니까? 돌리거나 뒤집어 겹치는 조각 모양은 한 가지로 셉니다.`,
      grid(w,h,"dots",{cut:example}),`${choices.length}가지`,[
        `각 조각의 넓이는 전체의 절반인 ${w*h/2}모눈 칸이어야 합니다.`,
        "자르기 시작하는 점을 테두리에서 고르고 안쪽 점을 한 개씩 더 지나게 하면서, 같은 넓이가 되며 두 조각을 그대로 포갤 수 있는 선을 찾습니다.",
        `보기와 같은 조각 모양을 빼고 나면 정답 그림의 ${choices.length}가지입니다.`
      ],gallery(choices.map(cut=>grid(w,h,"dots",{cut,small:true}))));
  }

  function mandatoryBetween(positions) {
    if(!positions)return null;
    const [[x,y],[a,b]]=positions;
    return x===a?[[x,Math.max(y,b)],[x+1,Math.max(y,b)]]:[[Math.max(x,a),y],[Math.max(x,a),y+1]];
  }

  function gridTiling(n,pieces,requirement,witnesses,drawAll) {
    const required=mandatoryBetween(requirement);
    const all=drawAll?"가능한 서로 다른 자르기 방법을 모두 그려 보세요.":"서로 다른 자르기 방법은 몇 가지입니까?";
    return row(`한 변이 ${n}cm인 정사각형에 1cm 간격으로 점선을 그었습니다. ${required?"굵은 한 칸은 반드시 자르는 선에 포함해야 합니다. ":""}선에 따라 잘라 ${pieces}개의 합동인 조각을 만듭니다. ${all} 조각을 돌리거나 뒤집어서 같은 모양이면 한 가지로 셉니다.`,
      grid(n,n,"square",{required}),`${witnesses.length}가지`,[
        `한 조각에는 작은 정사각형이 ${n*n} ÷ ${pieces} = ${n*n/pieces}개씩 있어야 합니다.`,
        `그 수만큼 변으로 이어 붙인 모양을 만들어 같은 모양 ${pieces}개로 큰 정사각형을 빈틈없이 채울 수 있는지 확인합니다.`,
        `${required?"굵은 선 양쪽이 서로 다른 조각이어야 합니다. ":""}같은 모양의 조각을 한 번만 세면 정답 그림의 ${witnesses.length}가지입니다.`
      ],gallery(witnesses.map(variant=>grid(n,n,"square",{pieces:variant,small:true}))));
  }

  function arrow([x,y],[dx,dy],scale=7) {
    const [u,v]=[x-dx*scale,y-dy*scale], [a,b]=[x+dx*scale,y+dy*scale];
    return `<path d="M${u},${v}L${a},${b}l${-dx*3-dy*2},${-dy*3+dx*2}M${a},${b}l${-dx*3+dy*2},${-dy*3-dx*2}" fill="none" stroke="#222" stroke-width="1.1" stroke-linecap="round"/>`;
  }

  function arrowPlacements(cells,moves,counts) {
    const w=24*(Math.max(...cells.map(p=>p[0]))+1)+18;
    const yMin=Math.min(...cells.map(p=>p[1]));
    const height=24*(Math.max(...cells.map(p=>p[1]))-yMin+1)+51;
    const markers=moves.map((m,i)=>arrow([17+i*21,height-13],m,5)).join("");
    const tiles=cells.map(([x,y])=>`<rect x="${9+x*24}" y="${8+(y-yMin)*24}" width="24" height="24" fill="#fff" stroke="#555" stroke-width=".9" data-cell="${x},${y}"/>`).join("");
    const diagram=fit(Math.max(w,25*moves.length),height,"화살표를 넣는 정사각형 배열과 사용할 화살표",tiles+markers,`data-moves="${moves.map(key).join(";")}"`);
    const positionPairs=cells.length/2, directionPairs=moves.length/2;
    const detail=counts.map((x,i)=>{
      const options=i===0?positionPairs:i===1?positionPairs*(positionPairs-1)/2:positionPairs;
      const headings=Array.from({length:i+1},(_,j)=>(directionPairs-j)*2);
      return `${i+1}쌍을 채울 때 ${options} × ${headings.join(" × ")} = ${x}가지`;
    }).join(", ");
    return row(`정사각형 ${cells.length}개를 붙인 그림에 아래 화살표를 넣습니다. 한 칸에 화살표를 하나씩만 넣고, 같은 화살표를 두 번 쓸 수 없습니다. 적어도 한 칸을 채워 점대칭이 되게 하는 서로 다른 방법은 몇 가지입니까? 돌리거나 뒤집어 같은 모양은 한 가지로 셉니다.`,
      diagram,`${sum(counts)}가지`,[
        `마주 보는 칸이 ${positionPairs}쌍입니다. 점대칭인 배치에서는 한쪽을 채울 때 반대쪽 칸에 방향이 반대인 화살표를 넣어야 합니다.`,
        "그림의 바깥 모양을 그대로 두는 움직임은 반 바퀴 돌리기뿐입니다. 그 움직임을 해도 이미 같은 배치가 되므로 경우의 수를 더 줄이지 않습니다.",
        `${detail}입니다. 모두 더하면 ${sum(counts)}가지입니다.`
      ]);
  }

  function shadePanel(size,triangles,colored=[],small=false) {
    const step=small?12:20;
    const width=4+size*2*step;
    const d=triangles.map((p,i)=>`<polygon points="${p.map(([x,y])=>[2+x*step,2+y*step].join(",")).join(" ")}" fill="${colored.includes(i)?"#888":"#fff"}" stroke="#333" stroke-width=".85" data-triangle="${p.map(key).join(";")}"/>`).join("");
    return fit(width,width,"합동인 직각이등변삼각형으로 나눈 정사각형",d,`data-color-tiles="${triangles.length}"`);
  }

  function symmetricShade(size,connected,count,triangles,answers,raw) {
    return row(`그림의 합동인 삼각형 ${triangles.length}개 중 ${count}개를 칠해 선대칭이면서 점대칭이 되게 합니다. 큰 정사각형의 중심과 대칭축 하나를 사용합니다. ${connected?"색칠한 삼각형은 변끼리 한 덩어리로 이어져야 합니다. ":""}돌리거나 뒤집어 같은 것은 한 가지로 셀 때, 몇 가지입니까?`,
      shadePanel(size,triangles),`${answers.length}가지`,[
        `정사각형의 중심을 기준으로 서로 마주 보는 삼각형 ${triangles.length/2}쌍 중에서 ${count/2}쌍을 고릅니다.`,
        "가로선, 세로선, 두 대각선 중 한 선을 따라 접었을 때 색칠한 삼각형이 서로 포개지는 것만 남깁니다.",
        `${connected?`위 조건을 만족하는 ${raw}개의 배치 중에서, 색칠한 삼각형끼리 변을 따라 이어지는 것만 확인합니다. `:""}돌리거나 뒤집어서 같은 것을 하나로 세면 ${answers.length}가지입니다. ${gallery(answers.map(chosen=>shadePanel(size,triangles,chosen,true)))}`
      ]);
  }

  function triangularTiles(cells,chosen=[]) {
    const pts=cells.flat();
    const step=24;
    const raw=([x,y])=>[step*(x+y/2),step*y*Math.sqrt(3)/2];
    const projected=pts.map(raw);
    const [x0,y0]=[0,1].map(i=>Math.min(...projected.map(p=>p[i])));
    const at=(p)=>[raw(p)[0]-x0+7,raw(p)[1]-y0+7];
    const width=Math.ceil(Math.max(...projected.map(p=>p[0]))-x0)+14;
    const height=Math.ceil(Math.max(...projected.map(p=>p[1]))-y0)+14;
    const selected=chosen.map(key).join(";");
    return fit(width,height,"정삼각형을 변끼리 이어 붙인 모양",cells.map(p=>
      `<polygon points="${p.map(q=>at(q).join(",")).join(" ")}" fill="${selected&&p.map(key).join(";")===selected?"#aaa":"#fff"}" stroke="#444" stroke-width="1" data-triangle="${p.map(key).join(";")}"/>`
    ).join(""));
  }

  function initialTriangle([x,y,kind]) {
    const parts=[[x,y],[x+1,y],[x,y+1],[x+1,y+1]];
    return (kind?[parts[1],parts[2],parts[3]]:parts.slice(0,3)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  }

  function moveTile(source,choices) {
    return row(`정삼각형 ${source.length}개를 그림처럼 붙였습니다. 정삼각형 하나를 떼어 원래 있던 칸이 아닌 곳에 변끼리 이어 붙여 점대칭도형을 만듭니다. 모든 삼각형은 변을 따라 한 덩어리로 이어져야 합니다. 돌리거나 뒤집어 같은 모양을 한 가지로 셀 때 몇 가지입니까?`,
      triangularTiles(source.map(initialTriangle)),`${choices.length}가지`,[
        "삼각형을 하나씩 떼어 보고, 남은 도형의 바깥 변마다 새로 이어 붙일 수 있는 자리를 확인합니다.",
        "완성된 그림에서 모든 삼각형이 변으로 이어지고, 한가운데를 기준으로 반 바퀴 돌려도 그대로 겹치는 모양만 고릅니다.",
        `같은 모양을 한 번만 세면 다음 ${choices.length}가지입니다. 옮겨 붙인 삼각형을 회색으로 표시했습니다. ${gallery(choices.map(([,next,tiles])=>triangularTiles(tiles,next)))}`
      ]);
  }

  const digitSegments=["abcdef","h","abged","abgcd","fgbc","afgcd","afgecd","abc","abcdefg","abfgcd"];
  function digitCards(count) {
    const strokes={a:[[1,1],[9,1]],b:[[9,1],[9,7]],c:[[9,7],[9,13]],d:[[1,13],[9,13]],
      e:[[1,7],[1,13]],f:[[1,1],[1,7]],g:[[1,7],[9,7]],h:[[5,1],[5,13]]};
    const cards=digitSegments.map((segments,i)=>{
      const x=12+i*18;
      const paths=[...segments].map(s=>{
        const [[a,b],[c,d]]=strokes[s];
        return `<path d="M${x+a} ${8+b}L${x+c} ${8+d}" stroke="#222" stroke-width="1.3" fill="none" stroke-linecap="square"/>`;
      }).join("");
      return `<g data-digit="${i}" data-segments="${segments}"><rect x="${x-2}" y="6" width="14" height="18" fill="#fff" stroke="#666" stroke-width=".75"/>${paths}</g>`;
    }).join("");
    const start=103-11*count;
    const blank=Array.from({length:count},(_,i)=>
      `<path d="M${start+i*22} 30h22v36h-22z M${start+i*22} 48h22" fill="none" stroke="#555" stroke-width=".8"/>`).join("");
    return fit(206,80,"0부터 9까지의 수 카드와 위아래 점대칭 배열의 빈칸",cards+blank+`<circle cx="103" cy="48" r="2.4" fill="#222"/>`+label(103,75,"ㅇ"),
      `data-card-count="${count}"`);
  }

  function digitCount(count,limit) {
    const answer=limit?1800:210;
    return row(`0부터 9까지의 카드 중 서로 다른 ${count}장을 골라 빈칸의 아랫줄에 놓습니다. 점 ㅇ을 중심으로 각 카드를 반 바퀴 돌려 윗줄을 완성합니다. ${limit?"위·아래 두 줄 모두 맨 왼쪽 칸에는 0이 올 수 없습니다. ":""}윗줄에서도 모든 카드가 숫자로 읽히는 경우는 몇 가지입니까?`,
      digitCards(count),`${answer}가지`,[
        "반 바퀴 돌려도 숫자로 읽히는 카드는 0, 1, 2, 5, 6, 8, 9입니다. 이 중 6과 9는 서로 바뀌고 나머지는 그대로입니다.",
        limit?"아랫줄의 맨 왼쪽과 맨 오른쪽은 각각 아랫줄과 윗줄의 맨 왼쪽이 되는 자리입니다. 양끝에는 0을 쓸 수 없으므로 6 × 5가지입니다. 가운데 세 자리에는 나머지 다섯 장에서 3장을 골라 놓아 5 × 4 × 3가지입니다.":
          "아랫줄의 세 자리에는 각각 7장, 6장, 5장 중 하나를 고릅니다.",
        limit?"6 × 5 × 5 × 4 × 3 = 1800가지입니다.":"7 × 6 × 5 = 210가지입니다."
      ]);
  }

  add("practice-111-clarified-similar", countQuads,
    [
      6,
      4,
      [[[0,0],[6,0]],[[6,0],[6,4]],[[6,4],[0,4]],[[0,4],[0,0]],[[3,0],[3,4]],[[0,2],[6,2]],[[0,0],[6,4]]],
      [[[0.0,0.0],[0.0,2.0],[3.0,2.0],[3.0,0.0]],[[0.0,0.0],[0.0,4.0],[3.0,4.0],[3.0,0.0]],[[0.0,0.0],[0.0,2.0],[6.0,2.0],[6.0,0.0]],[[0.0,0.0],[0.0,4.0],[6.0,4.0],[6.0,0.0]]]
    ],
    [
      8,
      6,
      [[[0,0],[8,0]],[[8,0],[8,6]],[[8,6],[0,6]],[[0,6],[0,0]],[[4,0],[4,6]],[[0,3],[8,3]],[[0,0],[8,6]],[[0,6],[8,0]],[[0,3],[4,0]],[[4,6],[8,3]]],
      [[[0.0,0.0],[0.0,3.0],[4.0,3.0],[4.0,0.0]],[[0.0,0.0],[0.0,6.0],[4.0,6.0],[4.0,0.0]],[[0.0,3.0],[0.0,6.0],[4.0,3.0],[4.0,0.0]],[[0.0,0.0],[0.0,3.0],[8.0,3.0],[8.0,0.0]],[[0.0,3.0],[4.0,0.0],[8.0,0.0],[4.0,3.0]],[[0.0,0.0],[0.0,6.0],[8.0,6.0],[8.0,0.0]]]
    ]);

  add("e8-mission-4-original", triangleCuts,
    [
      2,
      null,
      [[[0,0],[1,1],[2,2]]]
    ],
    [
      4,
      [1,2],
      [[[0,0],[1,1],[1,2],[1,3],[2,2],[3,1],[3,2],[3,3],[4,4]],[[0,0],[1,1],[1,2],[1,3],[2,3],[2,2],[2,1],[3,1],[3,2],[3,3],[4,4]],[[0,0],[1,1],[1,2],[2,2],[3,2],[3,3],[4,4]]]
    ]);

  add("e8-mission-3-original", pointCuts,
    [
      4,
      2,
      1,
      [[2,0],[2,2]],
      [[[0,0],[4,2]],[[1,0],[3,2]],[[4,1],[0,1]]]
    ],
    [
      3,
      2,
      2,
      [[0,0],[3,2]],
      [[[0,0],[1,1],[2,1],[3,2]],[[0,0],[2,1],[1,1],[3,2]],[[1,0],[2,2]],[[1,0],[1,1],[2,1],[2,2]],[[1,0],[2,1],[1,1],[2,2]],[[3,1],[0,1]]]
    ]);

  add("e8-example-8-2-original", gridTiling,
    [
      2,
      2,
      null,
      [[[[0,0],[0,1]],[[1,0],[1,1]]]],
      false
    ],
    [
      4,
      2,
      [[0,1],[0,2]],
      [[[[0,0],[0,1],[1,0],[1,1],[2,0],[2,1],[3,0],[3,1]],[[0,2],[0,3],[1,2],[1,3],[2,2],[2,3],[3,2],[3,3]]],[[[0,0],[0,1],[1,0],[1,1],[1,2],[2,0],[3,0],[3,1]],[[0,2],[0,3],[1,3],[2,1],[2,2],[2,3],[3,2],[3,3]]]],
      false
    ]);

  add("practice-106-original", gridTiling,
    [
      4,
      2,
      [[0,0],[1,0]],
      [[[[0,0],[0,1],[0,2],[0,3],[1,1],[1,2],[1,3],[2,3]],[[1,0],[2,0],[2,1],[2,2],[3,0],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[0,3],[1,2],[1,3],[2,2],[2,3]],[[1,0],[1,1],[2,0],[2,1],[3,0],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[0,3],[1,1],[1,3],[2,1],[2,3]],[[1,0],[1,2],[2,0],[2,2],[3,0],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[0,3],[1,3],[2,1],[2,2],[2,3]],[[1,0],[1,1],[1,2],[2,0],[3,0],[3,1],[3,2],[3,3]]]],
      true
    ],
    [
      4,
      2,
      [[1,1],[1,2]],
      [[[[0,0],[0,1],[1,0],[1,1],[2,0],[2,1],[3,0],[3,1]],[[0,2],[0,3],[1,2],[1,3],[2,2],[2,3],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[1,0],[1,1],[2,0],[2,1],[3,0]],[[0,3],[1,2],[1,3],[2,2],[2,3],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[0,3],[1,0],[1,1],[1,3],[2,1]],[[1,2],[2,0],[2,2],[2,3],[3,0],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[0,3],[1,0],[1,1],[2,0],[2,1]],[[1,2],[1,3],[2,2],[2,3],[3,0],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[0,3],[1,0],[1,2],[2,0],[2,2]],[[1,1],[1,3],[2,1],[2,3],[3,0],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[1,0],[1,2],[2,0],[2,2],[3,0]],[[0,3],[1,1],[1,3],[2,1],[2,3],[3,1],[3,2],[3,3]]]],
      true
    ]);

  add("practice-107-original", gridTiling,
    [
      4,
      4,
      [[0,0],[1,0]],
      [[[[0,0],[0,1],[0,2],[0,3]],[[1,0],[1,1],[1,2],[1,3]],[[2,0],[2,1],[2,2],[2,3]],[[3,0],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[1,2]],[[0,3],[1,3],[2,2],[2,3]],[[1,0],[1,1],[2,0],[3,0]],[[2,1],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[1,1]],[[0,3],[1,2],[1,3],[2,3]],[[1,0],[2,0],[2,1],[3,0]],[[2,2],[3,1],[3,2],[3,3]]]],
      true
    ],
    [
      4,
      4,
      [[1,1],[1,2]],
      [[[[0,0],[1,0],[2,0],[3,0]],[[0,1],[1,1],[2,1],[3,1]],[[0,2],[1,2],[2,2],[3,2]],[[0,3],[1,3],[2,3],[3,3]]],[[[0,0],[0,1],[0,2],[1,2]],[[0,3],[1,3],[2,2],[2,3]],[[1,0],[1,1],[2,0],[3,0]],[[2,1],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[0,2],[1,1]],[[0,3],[1,2],[1,3],[2,3]],[[1,0],[2,0],[2,1],[3,0]],[[2,2],[3,1],[3,2],[3,3]]],[[[0,0],[0,1],[1,0],[1,1]],[[0,2],[0,3],[1,2],[1,3]],[[2,0],[2,1],[3,0],[3,1]],[[2,2],[2,3],[3,2],[3,3]]]],
      true
    ]);

  add("practice-116-original", arrowPlacements,
    [
      [[0,0],[1,0],[1,1],[2,1]],
      [[1,1],[-1,-1],[-1,1],[1,-1]],
      [8,8]
    ],
    [
      [[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[0,2],[5,0]],
      [[1,1],[-1,-1],[-1,1],[1,-1],[1,0],[-1,0]],
      [24,144,192]
    ]);

  add("practice-113-original", symmetricShade,
    [
      2,
      false,
      4,
      [[[0,0],[2,0],[2,2]],[[0,0],[0,2],[2,2]],[[0,2],[0,4],[2,2]],[[0,4],[2,2],[2,4]],[[2,0],[2,2],[4,0]],[[2,2],[4,0],[4,2]],[[2,2],[4,2],[4,4]],[[2,2],[2,4],[4,4]]],
      [[0,1,6,7],[0,3,4,7]],
      4
    ],
    [
      2,
      true,
      8,
      [[[0,0],[1,1],[2,0]],[[1,1],[2,0],[2,2]],[[0,2],[1,1],[2,2]],[[0,0],[0,2],[1,1]],[[0,2],[1,3],[2,2]],[[1,3],[2,2],[2,4]],[[0,4],[1,3],[2,4]],[[0,2],[0,4],[1,3]],[[2,0],[3,1],[4,0]],[[3,1],[4,0],[4,2]],[[2,2],[3,1],[4,2]],[[2,0],[2,2],[3,1]],[[2,2],[3,3],[4,2]],[[3,3],[4,2],[4,4]],[[2,4],[3,3],[4,4]],[[2,2],[2,4],[3,3]]],
      [[1,2,4,5,10,11,12,15]],
      10
    ]);

  add("practice-114-original", moveTile,
    [
      [[0,0,0],[0,0,1],[1,0,0],[0,1,0]],
      [[[[1,0],[1,1],[2,0]],[[0,0],[1,-1],[1,0]],[[[0,0],[0,1],[1,0]],[[0,0],[1,-1],[1,0]],[[0,1],[0,2],[1,1]],[[0,1],[1,0],[1,1]]]]]
    ],
    [
      [[0,0,1],[1,0,0],[1,0,1],[2,0,0],[1,1,0],[0,1,0]],
      [[[[2,0],[2,1],[3,0]],[[0,2],[1,1],[1,2]],[[[0,1],[0,2],[1,1]],[[0,1],[1,0],[1,1]],[[0,2],[1,1],[1,2]],[[1,0],[1,1],[2,0]],[[1,1],[1,2],[2,1]],[[1,1],[2,0],[2,1]]]],[[[0,1],[0,2],[1,1]],[[1,0],[2,-1],[2,0]],[[[0,1],[1,0],[1,1]],[[1,0],[1,1],[2,0]],[[1,0],[2,-1],[2,0]],[[1,1],[1,2],[2,1]],[[1,1],[2,0],[2,1]],[[2,0],[2,1],[3,0]]]],[[[1,1],[1,2],[2,1]],[[2,0],[3,-1],[3,0]],[[[0,1],[0,2],[1,1]],[[0,1],[1,0],[1,1]],[[1,0],[1,1],[2,0]],[[1,1],[2,0],[2,1]],[[2,0],[2,1],[3,0]],[[2,0],[3,-1],[3,0]]]]]
    ]);

  add("practice-117-original", digitCount,
    [
      3,
      false
    ],
    [
      5,
      true
    ]);
})(typeof window !== "undefined" ? window : globalThis);
