
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS ||= {};
  const numbers = ["①","②","③","④","⑤"];
  const register = (id, build) => { pools[`5-2-u5-${id}`] = {easy:[build(false)],hard:[build(true)]}; };

  function item(prompt, sketch, answer, steps, answerVisual = "") {
    return {
      prompt:`<div data-four-up-balanced><p>${prompt}</p>${sketch}</div>`,
      answer,
      solution:`<ol>${steps.map(step=>`<li>${step}</li>`).join("")}</ol>`,
      ...(answerVisual ? {answerVisual,answerVisualStatus:"verified-reconstruction"} : {})
    };
  }

  const sum=(a,b)=>a.map((v,i)=>v+b[i]), scale=(a,n)=>a.map(v=>v*n);
  const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), same=(a,b)=>a.every((v,i)=>v===b[i]);
  const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
  const fmt=n=>Number(n.toFixed(3)), point=p=>p.map(fmt).join(",");
  const top=[0,0,1], front=[0,-1,0], right=[1,0,0];
  const directions=[top,front,right,scale(top,-1),scale(front,-1),scale(right,-1)];
  const viewBases=[[right,scale(front,-1),top],[right,scale(top,-1),front],[scale(front,-1),scale(top,-1),right]];
  const topPaperBasis=[right,front,top];
  const rotations=directions.flatMap(x=>directions.filter(y=>!dot(x,y)).map(y=>[x,y,cross(x,y)]));
  const rotate=(vector,matrix)=>sum(sum(scale(matrix[0],vector[0]),scale(matrix[1],vector[1])),scale(matrix[2],vector[2]));
  const plane=([u,v,n],x,y)=>sum(sum(scale(u,x),scale(v,y)),n);
  const corners=basis=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>plane(basis,x,y));

  const figure=(w,h,label,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="display:block;width:min(100%,410px);height:auto;margin:.25em auto"><g stroke="#222" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const rect=({x,y,w,h},fill="#fff")=>`<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" fill="${fill}"/>`;
  const polygon=(pts,fill="#fff")=>`<polygon points="${pts.map(point).join(" ")}" fill="${fill}"/>`;
  const text=(p,label,size=10)=>`<text x="${fmt(p[0])}" y="${fmt(p[1])}" text-anchor="middle" dominant-baseline="central" font-size="${size}" fill="#222" stroke="none">${label}</text>`;
  const line=(a,b,weight=1.45,dashed=false)=>`<path d="M${point(a)}L${point(b)}" stroke-width="${weight}"${dashed?' stroke-dasharray="3 2" stroke="#666"':""} fill="none"/>`;
  const circle=(p,r,fill="#fff")=>`<circle cx="${fmt(p[0])}" cy="${fmt(p[1])}" r="${r}" fill="${fill}"/>`;

  const shapes=[
    [[1,1],[1,0],[0,1],[2,1],[3,1],[1,2]],
    [[1,1],[1,0],[0,1],[2,1],[3,1],[2,2]],
    [[0,1],[0,0],[1,1],[2,1],[3,1],[2,2]],
    [[1,1],[0,0],[1,0],[2,1],[2,2],[3,2]],
    [[1,1],[0,0],[0,1],[2,1],[2,2],[3,2]],
    [[1,1],[2,0],[3,0],[2,1],[0,1],[0,2]]
  ];
  const folds=[
    [1,0,(u,v,n)=>[scale(n,-1),v,u]],[-1,0,(u,v,n)=>[n,v,scale(u,-1)]],
    [0,1,(u,v,n)=>[u,scale(n,-1),v]],[0,-1,(u,v,n)=>[u,n,scale(v,-1)]]
  ];

  function net(cells,anchor=viewBases[1],dims=[1,1,1]) {
    const length=axis=>dot(axis.map(Math.abs),dims);
    const faces=[{index:0,basis:anchor,x:0,y:0,w:length(anchor[0]),h:length(anchor[1])}];
    for(const face of faces) for(const [dx,dy,fold] of folds) {
      const index=cells.findIndex(cell=>same(cell,sum(cells[face.index],[dx,dy])));
      if(index===-1 || faces.some(one=>one.index===index)) continue;
      const basis=fold(...face.basis), w=length(basis[0]), h=length(basis[1]);
      faces.push({index,basis,w,h,x:face.x+(dx===1?face.w:dx===-1?-w:0),y:face.y+(dy===1?face.h:dy===-1?-h:0)});
    }
    if(faces.length!==6 || new Set(faces.map(f=>point(f.basis[2]))).size!==6) throw Error("Invalid solid net");
    return faces.sort((a,b)=>a.index-b.index);
  }

  function arrange(faces,x0,y0,width,height) {
    const xmin=Math.min(...faces.map(f=>f.x)), ymin=Math.min(...faces.map(f=>f.y));
    const spanX=Math.max(...faces.map(f=>f.x+f.w))-xmin, spanY=Math.max(...faces.map(f=>f.y+f.h))-ymin;
    const size=Math.min(width/spanX,height/spanY);
    return faces.map(f=>({...f,x:x0+(width-spanX*size)/2+(f.x-xmin)*size,y:y0+(height-spanY*size)/2+(f.y-ymin)*size,w:f.w*size,h:f.h*size}));
  }

  const flat=(f,p)=>[f.x+(dot(p,f.basis[0])+1)*f.w/2,f.y+(dot(p,f.basis[1])+1)*f.h/2];
  const project=([a,b,c],[x,y,z])=>[a*.72*x+b*.34*y,-b*.24*y-c*.69*z];
  function projectAt(x,y,w,h,dims) {
    const [u,v]=project([1,1,1],dims), s=Math.min(w/(2*u),h/(-2*v));
    return p=>sum([x+w/2,y+h/2],scale(project(p,dims),s));
  }

  function solid(plot, paint=()=>"", outside="") {
    return viewBases.map((basis,i)=>polygon(corners(basis).map(plot),["#fff","#fafafa","#eee"][i])).join("")
      +viewBases.map((basis,i)=>paint(plot,basis,i)).join("")+outside;
  }

  function hiddenEdges(plot) {
    const inside=[-1,1,-1], near=[[-1,1,1],[-1,-1,-1],[1,1,-1]];
    return near.map(p=>line(plot(inside),plot(p),.8,true)).join("");
  }

  function mark(plot,basis,label,segments) {
    if (!label) return "";
    const positions=[[-.55,-.61],[.55,-.61],[-.55,.61],[.55,.61]].map(([x,y])=>plot(plane(basis,x,y)));
    const distance=(p,a,b)=>{
      const axis=sum(b,scale(a,-1)), delta=sum(p,scale(a,-1));
      const t=Math.max(0,Math.min(1,dot(delta,axis)/dot(axis,axis)));
      return Math.hypot(...sum(delta,scale(axis,-t)));
    };
    const p=positions.find(p=>segments.every(([a,b])=>distance(p,plot(a),plot(b))>5)) || positions[0];
    return circle(p,4.3)+text(p,label,7);
  }

  const faceSegments=(lines,n)=>lines.filter(([axis])=>same(axis,n)).map(([,a,b])=>[a,b]);
  function faceContent(plot,basis,lines,anchors) {
    const segments=faceSegments(lines,basis[2]), label=anchors.find(([n])=>same(n,basis[2]))?.[1];
    return segments.map(([a,b])=>line(plot(a),plot(b))).join("")+mark(plot,basis,label,segments);
  }

  const visibleAnchors=[[front,"가"],[top,"나"]];
  function pair(faces,dims,netLines,solidLines,{hidden=false,wireframe=false,reverse=false,anchors=visibleAnchors}={}) {
    const layout=arrange(faces,reverse?7:108,9,reverse?190:201,96);
    const plot=projectAt(reverse?211:11,12,85,87,dims);
    const paper=layout.map(f=>rect(f)+faceContent(p=>flat(f,p),f.basis,netLines,anchors)).join("");
    const projected=solid(plot,(plot,basis)=>faceContent(plot,basis,solidLines,anchors),wireframe?hiddenEdges(plot):"");
    const back=hidden?solidLines.filter(([n])=>!viewBases.some(b=>same(n,b[2]))).map(([,a,b])=>line(plot(a),plot(b),1.1,true)).join(""):"";
    return figure(317,115,reverse?"전개도와 직육면체의 겨냥도":"직육면체의 겨냥도와 전개도",paper+projected+back);
  }

  function triangleAt(signs) {
    return signs.map((sign,axis)=>{
      const n=signs.map((v,i)=>i===axis?v:0);
      const [a,b]=[0,1,2].filter(i=>i!==axis).map(index=>signs.map((v,i)=>i===index?0:v));
      return [n,a,b];
    });
  }

  function boxTransfer(hard) {
    const dims=hard?[5,2,3]:[3,2,2.5], faces=net(hard?shapes[2]:shapes[0],viewBases[1],dims);
    const x=hard?-.42:0, y=hard?.38:0;
    const lines=[
      [top,[-1,y,1],[1,y,1]],[top,[x,-1,1],[x,1,1]],
      [scale(top,-1),[-1,y,-1],[1,y,-1]],[scale(top,-1),[x,-1,-1],[x,1,-1]],
      [front,[x,-1,-1],[x,-1,1]],[scale(front,-1),[x,1,-1],[x,1,1]],
      [right,[1,y,-1],[1,y,1]],[scale(right,-1),[-1,y,-1],[-1,y,1]]
    ];
    const given=lines.filter(([n])=>same(n,scale(top,-1)) || same(n,front));
    return item("왼쪽 직육면체의 선을 오른쪽 전개도에 옮기세요. 이미 있는 선을 포함하여 빠진 자리를 알맞게 그리세요.",
      pair(faces,dims,given,lines),"윗면과 밑면에 십자선, 네 옆면에 각각 세로선",[
        "가 면의 세로선을 윗면과 밑면의 모서리까지 이어 봅니다. 접었을 때 두 선의 끝이 같은 모서리의 같은 점에서 만나야 합니다.",
        hard?"십자선의 교점이 한가운데가 아니므로, 선 끝에서 꼭짓점까지의 거리가 같도록 윗면과 나머지 옆면의 위치를 맞춥니다.":"네 옆면에 세로선을 한 줄씩 그립니다. 윗면과 밑면에서는 두 방향의 선이 만나 십자 모양이 됩니다."
      ],pair(faces,dims,lines,lines));
  }
  register("practice-45-original",boxTransfer);

  function drawPattern(plot,basis,style) {
    const points=local=>local.map(([x,y])=>plot(plane(basis,x,y)));
    const loop=(coords,fill="none")=>polygon(points(coords),fill);
    const segment=coords=>line(...points(coords));
    const vertical=[[0,-.83],[0,.83]], horizontal=[[-.83,0],[.83,0]];
    if(style==="원") return loop(Array.from({length:24},(_,i)=>[.4*Math.cos(i*Math.PI/12),.4*Math.sin(i*Math.PI/12)]));
    if(style==="마름모") return loop([[0,-.51],[.55,0],[0,.51],[-.55,0]],"#bdbdbd");
    if(style==="삼각형") return loop([[0,-.55],[.54,.42],[-.54,.42]]);
    if(style==="별") return loop(Array.from({length:10},(_,i)=>{const r=i%2?.23:.54,t=i*Math.PI/5-Math.PI/2;return [r*Math.cos(t),r*Math.sin(t)];}));
    if(style==="정사각형") return loop([[-.38,-.38],[.38,-.38],[.38,.38],[-.38,.38]]);
    if(style==="십자") return segment(vertical)+segment(horizontal);
    if(style==="X") return segment([[-.75,-.75],[.75,.75]])+segment([[-.75,.75],[.75,-.75]]);
    if(style==="│") return segment(vertical);
    if(style==="─") return segment(horizontal);
    if(style==="세로띠") return loop([[-.16,-1],[.16,-1],[.16,1],[-.16,1]],"#777");
    if(style==="가로띠") return loop([[-1,-.16],[1,-.16],[1,.16],[-1,.16]],"#777");
    return "";
  }

  const patternNet=(faces,labels)=>faces.map((f,i)=>rect(f)+drawPattern(p=>flat(f,p),f.basis,labels[i])).join("");

  function patternFront(hard) {
    const faces=net(hard?shapes[4]:shapes[0]);
    const patterns=hard?["별","삼각형","마름모","정사각형","원","십자"]:["별","마름모","십자","원","정사각형","삼각형"];
    const rightPattern=hard?"십자":"원", topPattern="마름모";
    const matching=rotations.filter(r=>same(rotate(faces[patterns.indexOf(topPattern)].basis[2],r),top)
      && same(rotate(faces[patterns.indexOf(rightPattern)].basis[2],r),right));
    if(matching.length!==1) throw Error("Ambiguous face orientation");
    const rotation=matching[0], rotated=faces.map(({basis})=>basis.map(v=>rotate(v,rotation)));
    const description=rotated.findIndex(b=>same(b[2],front)), answer=patterns[description];
    const arranged=arrange(faces,15,9,170,95), projection=projectAt(208,14,80,83,[1,1,1]);
    const render=show=>figure(302,112,"무늬가 있는 정육면체의 전개도와 접은 정육면체",
      patternNet(arranged,patterns)+solid(projection,(plot,basis,i)=>{
        const index=rotated.findIndex(b=>same(b[2],basis[2]));
        return i===1&&!show?text(plot(front),"?",14):i===2&&hard&&!show?"":drawPattern(plot,rotated[index],patterns[index]);
      }));
    const condition=hard?"오른쪽 면은 별과 마주 보는 면입니다.":"오른쪽 면은 원입니다.";
    return item(`전개도를 접었을 때 윗면은 마름모입니다. ${condition} 앞면의 무늬는 무엇인가요?`,
      render(false),answer,[
        hard?`별과 마주 보는 무늬가 ${rightPattern}이므로 오른쪽 면에 ${rightPattern}이 오도록 합니다.`:"마름모가 위로 오도록 접고, 원이 오른쪽에 오게 돌립니다.",
        `윗면과 오른쪽 면의 위치를 모두 맞추면 앞면은 ${answer}입니다.`
      ],render(true));
  }
  register("practice-44-clarified-similar",patternFront);


  function diagonalAt(n,p) {
    return [n,p,p.map((value,i)=>n[i]?value:-value)];
  }

  function foldTriangle(hard) {
    const faces=net(hard?shapes[5]:shapes[2],hard?viewBases[2]:viewBases[1]);
    const positions=hard?[.44,-.6,.4]:[0,0,0];
    const lines=triangleAt([1,-1,1]).map(([n,a,b])=>[n,a.map((v,i)=>v===0?positions[i]:v),b.map((v,i)=>v===0?positions[i]:v)]);
    return item("왼쪽 정육면체에 그려진 세 선분을 오른쪽 전개도에 그리세요.",
      pair(faces,[1,1,1],[],lines),"전개도 세 면에 삼각형의 선을 잇는다",[
        "가와 나는 서로 다른 두 그림에서 각각 같은 면입니다. 세 선분이 있는 윗면, 앞면, 오른쪽 면을 전개도에서 찾습니다.",
        "각 선분의 두 끝을 같은 모서리에 옮겨 잇습니다. 전개도의 서로 떨어진 위치라도 접었을 때 모서리를 공유하면 선분의 끝이 연결됩니다."
      ],pair(faces,[1,1,1],lines,lines));
  }
  register("practice-35-original",foldTriangle);

  function cornerDiagonals(hard) {
    const anchor=hard?top:right;
    const faces=net(hard?shapes[4]:shapes[0],hard?topPaperBasis:viewBases[2]);
    const lines=[top,front,right].map(n=>diagonalAt(n,[1,-1,1]));
    const given=lines.filter(([n])=>same(n,anchor));
    const anchors=[[anchor,"가"],[hard?front:top,"나"]];
    return item("왼쪽 정육면체에서 세 면의 대각선이 한 꼭짓점에서 만납니다. 오른쪽 전개도의 나머지 두 면에 선분을 그리세요.",
      pair(faces,[1,1,1],given,lines,{anchors}),"전개도에 두 대각선을 추가",[
        "두 그림에서 가 면과 나 면을 각각 맞춥니다. 가 면에 이미 그린 대각선에서 세 선이 만나는 꼭짓점을 확인합니다.",
        "이 꼭짓점에서 만나는 나머지 두 면에 같은 꼭짓점을 끝으로 하는 대각선을 각각 그립니다."
      ],pair(faces,[1,1,1],lines,lines,{anchors}));
  }
  register("practice-37-original",cornerDiagonals);

  const parityLines=parity=>directions.map(n=>{
    const endpoint=[-1,-1,-1].map((v,i)=>n[i]||v);
    if(endpoint.reduce((a,b)=>a*b)!==parity) endpoint[n.findIndex(v=>!v)]*=-1;
    return diagonalAt(n,endpoint);
  });

  function unfoldedTape(hard) {
    const faces=net(hard?shapes[3]:shapes[1]);
    const lines=parityLines(hard?-1:1), given=lines.filter(([n])=>same(n,top)||(!hard&&same(n,front)));
    return item("전개도의 선은 정육면체에 붙인 테이프 자리입니다. 접었을 때 남은 테이프 자리를 겨냥도에 그리세요. 숨은 면의 선은 점선으로 그리세요.",
      pair(faces,[1,1,1],lines,given,{reverse:true,wireframe:true}),"보이는 세 면의 선과 숨은 세 면의 선을 잇는다",[
        "전개도를 접어 가 면과 나 면을 겨냥도의 가 면과 나 면에 각각 맞춥니다.",
        "한 면씩 대각선의 두 끝이 닿는 꼭짓점을 옮겨 연결합니다. 위·앞·오른쪽 면에서는 실선, 가려진 면에서는 점선으로 표시합니다."
      ],pair(faces,[1,1,1],lines,lines,{reverse:true,hidden:true,wireframe:true}));
  }
  register("practice-38-original",unfoldedTape);

  const cornerNames=["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅅ","ㅇ"];
  const namedCorners=[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1]];
  const cornerName=p=>cornerNames[namedCorners.findIndex(c=>same(c,p))];

  function namedSolidVertices(plot,includeHidden=false) {
    const offsets=[[-9,-6],[includeHidden?7:-7,-4],[8,-8],[0,-9],[-8,6],[2,8],[9,5],[8,-8]];
    return namedCorners.slice(0,includeHidden?8:7).map((p,i)=>text(sum(plot(p),offsets[i]),cornerNames[i],10)).join("");
  }

  function fourFaceLine(hard) {
    const dims=hard?[4,2,3]:[4,2,2.4];
    const faces=net(hard?shapes[1]:shapes[2],viewBases[1],dims);
    const around=hard?[0,2,7,5]:[1,3,4,6];
    const lines=around.map((index,i)=>{
      const a=namedCorners[index], b=namedCorners[around[(i+1)%4]], n=a.map((v,j)=>v===b[j]?v:0);
      return [n,a,b];
    });
    const given=lines.slice(0,1);
    const remaining=lines.slice(1).map(([,a,b])=>cornerName(a)+cornerName(b));
    const render=(complete)=>{
      const netLines=complete?lines:given;
      const laid=arrange(faces,116,10,188,89), plot=projectAt(19,14,82,81,dims);
      const shown=solid(plot,(p,basis)=>faceContent(p,basis,lines,visibleAnchors),hiddenEdges(plot));
      const dashed=lines.filter(([n])=>!viewBases.some(b=>same(b[2],n))).map(([,a,b])=>line(plot(a),plot(b),1.4,true)).join("");
      const paper=laid.map(f=>rect(f)+faceContent(p=>flat(f,p),f.basis,netLines,visibleAnchors)).join("");
      return figure(317,110,"직육면체 겨냥도의 선을 옮길 전개도",paper+shown+dashed+namedSolidVertices(plot,true));
    };
    return item("직육면체에 그어진 선을 오른쪽 전개도로 옮기세요. 점선은 보이지 않는 면에 그어진 선입니다.",
      render(false),`${remaining.join(", ")} 추가`,[
        "전개도를 접었을 때 선분의 두 끝이 어느 면의 어느 꼭짓점에 놓이는지 겨냥도와 비교합니다.",
        "이미 그려진 한 선분에 이어, 접었을 때 그 끝이 같은 꼭짓점에서 만나도록 나머지 세 면에 대각선을 하나씩 그립니다."
      ],render(true));
  }
  register("practice-39-original",fourFaceLine);

  function midpointTransfer(hard) {
    const faces=net(hard?shapes[5]:shapes[2],hard?viewBases[2]:viewBases[1]);
    const visit=[front,top,right,scale(front,-1),scale(top,-1),scale(right,-1)];
    const lines=hard?visit.map((n,i)=>[n,sum(n,visit[(i+5)%6]),sum(n,visit[(i+1)%6])]):triangleAt([1,-1,1]);
    return item("전개도에서 선분의 끝은 모두 변의 한가운데에 있습니다. 접었을 때 보이는 세 면에 알맞은 선을 그려 보세요.",
      pair(faces,[1,1,1],lines,[],{reverse:true}),"풀이 그림 참고",[
        "가 면과 나 면을 맞추어 앞면과 윗면을 확인한 뒤 오른쪽 면을 찾습니다.",
        hard?"전개도를 접으며 세 면의 선분이 지나가는 모서리를 하나씩 확인합니다. 같은 모서리에 닿는 두 선분은 그 모서리의 한가운데에서 만납니다.":
          "전개도에서 접힌 모서리를 기준으로 선의 양 끝을 옮깁니다. 보이는 세 선분은 모서리의 한가운데를 지나 이어집니다."
      ],pair(faces,[1,1,1],lines,lines,{reverse:true}));
  }
  register("practice-40-midpoint-practice",midpointTransfer);


  function joinedNets(hard) {
    const cells=hard?[
      [[0,0],[-1,-1],[0,-1],[-2,-1],[-2,-2],[-3,-2]],
      [[1,0],[2,1],[1,1],[3,1],[3,2],[4,2]]
    ]:[
      [[0,0],[-1,0],[-2,0],[-1,1],[-1,-1],[-1,-2]],
      [[1,0],[2,-1],[3,-1],[2,-2],[2,0],[2,1]]
    ];
    const labels=hard?[["나","라","다","마","가","바"],["사","카","차","아","자","타"]]:
      [["가","나","바","다","라","마"],["자","사","아","차","카","타"]];
    const folded=cells.map(set=>net(set,topPaperBasis));
    const touching=[right,scale(right,-1)].map((n,i)=>folded[i].findIndex(f=>same(f.basis[2],n)));
    const answer=touching.map((index,i)=>labels[i][index]);
    const laid=arrange(cells.flatMap(set=>set.map(([x,y])=>({x,y,w:1,h:1}))),12,8,286,114);
    const drawing=(show)=>figure(310,130,"두 정육면체의 전개도를 바닥면 변 하나로 이어 붙인 그림",laid.map((r,i)=>{
      const set=Math.floor(i/6), index=i%6;
      return rect(r,show&&touching[set]===index?"#bbb":set?"#eee":"#fff")+text([r.x+r.w/2,r.y+r.h/2],labels[set][index],12);
    }).join(""));
    return item(`흰색과 회색은 각각 정육면체 전개도입니다. ${labels[0][0]}와 ${labels[1][0]}에 해당하는 면이 바닥에 놓이게 접을 때 서로 맞닿는 두 면의 이름을 쓰세요.`,
      drawing(false),answer.join("와 "),[
        "두 바닥면이 공유하는 변은 접고 난 뒤에도 같은 위치에 남습니다. 그 변에서 수직으로 올라가는 두 옆면끼리 맞닿습니다.",
        hard?"바닥면에 직접 붙은 면부터 하나씩 접어, 공유한 변 위에 놓이는 면까지 따라갑니다.":"공유한 변의 반대쪽에 서는 옆면과 마주 보는 면을 각각 찾습니다.",
        `두 정육면체에서 맞닿는 면은 ${answer.join("와 ")}입니다.`
      ],drawing(true));
  }
  register("e2-mission-4",joinedNets);

  function vertexMatch(hard) {
    const faces=net(hard?shapes[4]:shapes[0],hard?viewBases[2]:viewBases[1]);
    const laid=arrange(faces,117,18,181,80), projection=projectAt(19,18,61,78,[1,1,1]);
    const eligible=laid.flatMap(face=>corners(face.basis).map((vertex,i)=>{
      const p=flat(face,vertex), u=i===0||i===3?-1:1, v=i<2?-1:1;
      return {p,vertex,label:[p[0]+u*8,p[1]+v*8]};
    }));
    const exposed=eligible.filter(f=>eligible.filter(g=>Math.hypot(...sum(f.p,scale(g.p,-1)))<.003).length===1
      && !same(f.vertex,[-1,1,-1]) && !laid.some(r=>f.label[0]>r.x-3&&f.label[0]<r.x+r.w+3&&f.label[1]>r.y-3&&f.label[1]<r.y+r.h+3))
      .sort((a,b)=>a.p[0]-b.p[0]||a.p[1]-b.p[1]);
    const blanks=(hard?[0,1,3,6]:[0,2,3,4]).map(i=>exposed[i]);
    const answers=blanks.map(({vertex})=>cornerName(vertex));
    const draw=show=>figure(317,117,"꼭짓점 기호를 붙인 정육면체와 빈칸 네 개가 있는 전개도",
      solid(projection,(p,basis)=>faceContent(p,basis,[],visibleAnchors))+
      namedSolidVertices(projection)+
      laid.map(f=>rect(f)+faceContent(p=>flat(f,p),f.basis,[],visibleAnchors)).join("")+
      blanks.map(({p,label},i)=>line(p,label,.75)+circle(label,5.4)+text(label,show?answers[i]:numbers[i],9)).join(""));
    return item("겨냥도를 보고 전개도에 표시한 ①부터 ④까지의 꼭짓점 기호를 차례로 쓰세요.",
      draw(false),answers.map((v,i)=>`${numbers[i]} ${v}`).join(", "),[
        "두 그림에서 가 면끼리, 나 면끼리 맞춘 다음 이어진 모서리를 기준으로 전개도를 접습니다.",
        `${numbers.slice(0,4).map((label,i)=>`${label}은 ${answers[i]}`).join(", ")}입니다.`
      ],draw(true));
  }
  register("practice-33-original",vertexMatch);

  function looseEdges(faces) {
    const all=faces.flatMap(f=>corners(f.basis).map((a,i,vertices)=>{
      const b=vertices[(i+1)%4], p=flat(f,a), q=flat(f,b);
      return {a,b,p,q,f,i, key:[point(p),point(q)].sort().join("/")};
    }));
    return all.filter(edge=>all.filter(other=>other.key===edge.key).length===1);
  }

  function matchingEdge(hard) {
    const dims=hard?[5,2,4]:[4,2,3], faces=net(hard?shapes[1]:shapes[2],viewBases[1],dims);
    const laid=arrange(faces,25,18,264,85);
    const edges=looseEdges(laid);
    const target=edges.find(e=>same(e.f.basis[2],hard?scale(right,-1):top)&&e.i===(hard?3:0));
    const match=edges.find(e=>e!==target&&[e.a,e.b].some(v=>same(v,target.a))&&[e.a,e.b].some(v=>same(v,target.b)));
    const disjoint=(a,b)=>[a.p,a.q].every(p=>[b.p,b.q].every(q=>Math.hypot(...sum(p,scale(q,-1)))>.003));
    const outward=[[0,-1],[1,0],[0,1],[-1,0]];
    const positions=[];
    const used=[];
    function labelEdge(e) {
      if (used.some(other=>!disjoint(e,other))) return false;
      const normal=outward[e.i], axis=[-normal[1],normal[0]];
      const reserved=positions.flat();
      const labelAt=(p,q)=>{
        const sign=Math.sign(dot(sum(p,scale(q,-1)),axis));
        return [0,3,6,9,12].flatMap(side=>[8,12,16].map(away=>sum(sum(p,scale(normal,away)),scale(axis,sign*side))))
          .find(([x,y])=>x>7&&x<309&&y>7&&y<118
            && !laid.some(r=>x>r.x-4&&x<r.x+r.w+4&&y>r.y-4&&y<r.y+r.h+4)
            && reserved.every(r=>Math.hypot(...sum([x,y],scale(r,-1)))>=12));
      };
      const a=labelAt(e.p,e.q), b=labelAt(e.q,e.p);
      if(!a||!b||Math.hypot(...sum(a,scale(b,-1)))<11) return false;
      used.push(e);positions.push([a,b]);
      return true;
    }
    labelEdge(target);
    labelEdge(match);
    for (const edge of edges) {
      if(used.length<4) labelEdge(edge);
    }
    if (used.length!==4||used[0]!==target||used[1]!==match) throw Error("Unable to label edge choices");
    const labels=hard?["ㄴㅁ","ㄱㅂ","ㄷㅅ","ㄹㅇ"]:["ㄱㄹ","ㄷㅎ","ㄴㅂ","ㅁㅅ"];
    const answer=labels[1], order=hard?[2,3,1]:[3,1,2];
    function rendering(highlight) {
      return figure(316,125,"맞닿는 선분을 찾기 위한 직육면체 전개도",laid.map(f=>rect(f)).join("")
        +used.map((e,i)=>{
          const [t,u]=positions[i];
          const pointer=(corner,label)=>line(corner,sum(corner,scale(sum(label,scale(corner,-1)),.52)),.75);
          return line(e.p,e.q,highlight&&i<2?2.6:1.2)+pointer(e.p,t)+pointer(e.q,u)+text(t,labels[i][0],10)+text(u,labels[i][1],10);
        }).join(""));
    }
    const choices=`<div style="display:flex;flex-wrap:wrap;gap:.2em .9em">${order.map((i,j)=>`<span>${numbers[j]} 선분 ${labels[i]}</span>`).join("")}</div>`;
    return item(`전개도를 접어 직육면체를 만들 때 선분 ${labels[0]}과 맞닿는 선분을 고르세요.`,
      rendering(false)+choices,`선분 ${answer}`,[
        "직육면체의 옆면을 차례로 둘러 세운 다음 윗면을 덮습니다.",
        hard?`네 옆면이 상자를 한 바퀴 둘러싸면 옆면 띠의 양 끝이 만납니다. 왼쪽 끝의 선분 ${labels[0]}과 오른쪽 끝의 선분 ${answer}의 양 끝점이 각각 일치합니다.`:
          `윗면의 선분 ${labels[0]}을 모서리까지 접어 내리면 정답인 선분 ${answer}와 양 끝이 각각 맞닿습니다.`
      ],rendering(true));
  }
  register("practice-34-original",matchingEdge);


  function arrow(plot,basis,dir) {
    const p=plot(plane(basis,dir[0]*-.53,dir[1]*-.53)), q=plot(plane(basis,dir[0]*.53,dir[1]*.53));
    const delta=sum(q,scale(p,-1)), length=Math.hypot(...delta);
    const middle=sum(q,scale(delta,-4.5/length)), wing=scale([-delta[1],delta[0]],2.5/length);
    return line(p,q,1.55)+line(sum(middle,wing),q,1.35)+line(q,sum(middle,scale(wing,-1)),1.35);
  }

  function arrowOnSolid(hard) {
    const faces=net(hard?shapes[3]:shapes[1]);
    const options=[[-1,-1],[1,-1],[1,1],[-1,1],[1,0],[0,-1],[-1,0],[0,1]];
    const aligned=(rot,marks)=>viewBases.map(basis=>{
      const face=faces.find(f=>same(rotate(f.basis[2],rot),basis[2]));
      const [x,y]=marks[face.index];
      const dir=rotate(sum(scale(face.basis[0],x),scale(face.basis[1],y)),rot);
      return {index:face.index,local:[dot(dir,basis[0]),dot(dir,basis[1])]};
    });
    let selected, marks;
    let seed=hard?471:438;
    for (let attempt=0;attempt<200&&!selected;attempt++) {
      marks=faces.map((_,i)=>{
        seed=(seed*1664525+1013904223)>>>0;
        return options[(((seed>>>16)%4)+(!hard&&i===4?4:0))];
      });
      const views=rotations.map(r=>aligned(r,marks));
      selected=views.find(view=>view[2].local.every(Boolean)
        &&(hard?!same(view[2].local,[1,1]):view[0].index===4&&!same(view[2].local,[-1,-1]))
        &&views.filter(other=>same(view[0].local,other[0].local)&&same(view[1].local,other[1].local)).length===1);
    }
    if(!selected) throw Error("Ambiguous arrow placement");
    const [x,y]=selected[2].local;
    const to=point([x,y]), order=["-1,-1","1,-1","1,1","-1,1"], labels=["ㄱ","ㄴ","ㄷ","ㄹ"];
    const end=order.indexOf(to), start=(end+2)%4;
    const answer=`${labels[start]} 쪽에서 ${labels[end]} 쪽으로 향하는 화살표`;
    const laid=arrange(faces,9,7,171,90), projection=projectAt(202,12,83,79,[1,1,1]);
    const rendering=show=>figure(313,111,"화살표 여섯 개를 그린 전개도와 오른쪽 면을 채울 정육면체",
      laid.map((f,i)=>rect(f,show&&i===selected[2].index?"#ddd":"#fff")+arrow(p=>flat(f,p),f.basis,marks[i])).join("")
      +solid(projection,(plot,basis,i)=>i!==2||show?arrow(plot,basis,selected[i].local):"")
      +corners(viewBases[2]).map((vertex,i)=>text(sum(projection(vertex),[[-7,6],[7,-6],[8,4],[1,9]][i]),labels[i],9)).join(""));
    return item("왼쪽 전개도를 화살표가 바깥쪽에 오도록 접었습니다. 오른쪽 그림에서 ㄱㄴㄷㄹ 면의 화살표를 그리세요.",
      rendering(false),answer,[
        "접을 때 화살표가 오른쪽 그림의 윗면과 앞면에 보이는 방향을 비교합니다. 두 화살표가 동시에 같은 방향이 되는 위치에 전개도를 놓습니다.",
        `이 위치에서 오른쪽 면의 화살표는 ${labels[start]}에서 ${labels[end]}로 향합니다.`
      ],rendering(true));
  }
  register("practice-43-original",arrowOnSolid);

  function patternAt(face, globalAxis, verticalStyle, horizontalStyle) {
    return Math.abs(dot(face.basis[1],globalAxis))===1?verticalStyle:horizontalStyle;
  }

  function stripeChoices(hard) {
    const correct=hard?3:1;
    const variants=n=>n===correct?[0,0]:hard?[[1,0],[0,1],[1,1],[0,0],[1,0]][n]:n===4?[1,1]:[1,n%2];
    const patterns=Array.from({length:5},(_,i)=>{
      const faces=net(shapes[(i+(hard?2:0))%shapes.length]);
      const [a,b]=variants(i);
      const stripeNormals=hard?[front,i%2?right:scale(right,-1)]:
        i===0?[front,scale(front,-1)]:i===2?[front,scale(top,-1)]:[front,right];
      const labels=faces.map(f=>{
        const normal=f.basis[2], index=stripeNormals.findIndex(n=>same(n,normal));
        if(same(normal,top)) return "마름모";
        if(index===-1) return "";
        const stripeAxis=[a,b][index]?(Math.abs(normal[2])?right:cross(top,normal)):top;
        return patternAt(f,stripeAxis,"세로띠","가로띠");
      });
      const valid=rotations.some(rotation=>{
        const mapped=faces.map((f,index)=>({rotation:f.basis.map(v=>rotate(v,rotation)),label:labels[index]}));
        const views=viewBases.map(basis=>mapped.find(m=>same(m.rotation[2],basis[2])));
        return views[0].label==="마름모" && views.slice(1).every(({rotation,label})=>
          (label==="세로띠"&&Math.abs(rotation[1][2])===1)||(label==="가로띠"&&Math.abs(rotation[0][2])===1));
      });
      if(valid!==(i===correct)) throw Error("Stripe distractor is valid");
      return {faces,labels};
    });
    const folded=solid(projectAt(125,3,64,46,[1,1,1]),(plot,basis,i)=>drawPattern(plot,basis,i===0?"마름모":"세로띠"));
    const rendering=show=>figure(317,157,"마름모와 띠가 있는 정육면체 및 다섯 가지 전개도 보기",
      folded+patterns.map(({faces,labels},i)=>{
        const col=i%3, row=Math.floor(i/3), x=9+col*103, y=58+row*48;
        const laid=arrange(faces,x+13,y,83,39);
        const mark=text([x+6,y+19],numbers[i],13);
        return (show&&i===correct?rect({x,y:y-2,w:97,h:44},"#eee"):"")+patternNet(laid,labels)+mark;
      }).join(""));
    return item("윗면에 마름모가 있고, 보이는 두 옆면에 세로띠가 있는 상자의 전개도를 고르세요.",
      rendering(false),numbers[correct],[
        "마름모가 있는 면을 위로 놓고 접으면 세로띠는 윗면과 밑면을 잇는 방향으로 놓여야 합니다.",
        hard?"띠 두 개가 같은 방향으로 서는지, 그 두 면이 윗면의 모서리를 사이에 두고 서로 이웃하는지도 확인합니다.":"띠가 있는 두 면은 서로 마주 보는 면이 아니라 모서리를 함께 쓰는 면이어야 합니다.",
        `두 조건을 만족하는 전개도는 ${numbers[correct]}입니다.`
      ],rendering(true));
  }
  register("practice-47-original",stripeChoices);

  function cubeChoices(hard) {
    const faces=net(hard?shapes[5]:shapes[2]);
    const labels=hard?["│","원","─","X","십자",""]:["X","원","─","│","십자",""];
    const valid=rotations.map(rotation=>viewBases.map(view=>{
      const face=faces.find(f=>same(rotate(f.basis[2],rotation),view[2]));
      const kind=labels[face.index];
      if(kind!=="│"&&kind!=="─") return kind;
      const axis=rotate(face.basis[kind==="│"?1:0],rotation);
      return Math.abs(dot(axis,view[1]))===1?"│":"─";
    }));
    const answer=hard?3:1;
    const expected=valid.find(row=>hard?row[0]==="원"&&row.includes("십자")&&row.includes("│"):
      row[0]==="원"&&row.includes("X")&&(row.includes("│")||row.includes("─")));
    if(!expected) throw Error("Cannot build cube option");
    const flip=label=>label==="│"?"─":label==="─"?"│":label;
    const single=expected.findIndex(label=>label==="│"||label==="─");
    const other=expected.findIndex((label,i)=>i!==single&&(label==="│"||label==="─"));
    const candidates=[
      expected.map((v,i)=>i===single?flip(v):v),
      expected.map((v,i)=>i===0?"십자":v),
      expected.map((v,i)=>i===other?flip(v):i===0&&other===-1?"":v),
      [expected[0],expected[2],expected[1]]
    ];
    const incorrect=candidates.filter((v,i)=>!valid.some(row=>same(v,row))&&!candidates.slice(0,i).some(row=>same(v,row)));
    for (const v of [["원","십자","X"],["X","원","X"],["─","─","원"],["십자","X","원"]]) {
      if(incorrect.length<4&&!valid.some(row=>same(v,row))&&!incorrect.some(row=>same(v,row))) incorrect.push(v);
    }
    const options=[...incorrect.slice(0,4)];options.splice(answer,0,expected);
    if(options.length!==5 || options.filter(option=>valid.some(v=>same(option,v))).length!==1) throw Error("Invalid patterned cube options");
    const rendered=show=>figure(317,128,"여섯 가지 무늬가 있는 전개도와 접힌 정육면체 다섯 개",
      patternNet(arrange(faces,83,2,150,56),labels)+options.map((option,i)=>{
        const x=7+i*62;
        return (show&&i===answer?rect({x:x-2,y:64,w:59,h:61},"#eee"):"")
          +solid(projectAt(x+6,67,44,45,[1,1,1]),(plot,basis,j)=>drawPattern(plot,basis,option[j]))
          +text([x+28,119],numbers[i],12);
      }).join(""));
    return item("전개도를 접을 때 나올 수 있는 정육면체를 고르세요. 무늬의 방향도 비교하세요.",
      rendered(false),numbers[answer],[
        "서로 마주 보는 두 면의 무늬는 한 그림에서 이웃한 두 면에 동시에 나타날 수 없습니다.",
        `나머지 보기에서는 윗면과 앞면의 무늬를 기준으로 돌려 보고, 세로선과 가로선의 방향까지 비교하면 ${numbers[answer]}만 가능합니다.`
      ],rendered(true));
  }
  register("practice-48-original",cubeChoices);
})(typeof window !== "undefined" ? window : globalThis);
