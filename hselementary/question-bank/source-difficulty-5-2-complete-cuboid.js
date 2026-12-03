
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
  const project=([a,b,c],[x,y,z],depth)=>[a*.72*x+b*.34*y,-b*depth*y-c*.69*z];
  function projectAt(x,y,w,h,dims,depth=.24) {
    const [u,v]=project([1,1,1],dims,depth), s=Math.min(w/(2*u),h/(-2*v));
    return p=>sum([x+w/2,y+h/2],scale(project(p,dims,depth),s));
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


  const back=scale(front,-1),left=scale(right,-1),bottom=scale(top,-1);
  const faceBasis=[...viewBases, [left,back,bottom], [left,bottom,back], [front,bottom,left]];
  const faceName=axis=>["윗면","앞면","오른쪽 면","밑면","뒤쪽 면","왼쪽 면"][directions.findIndex(n=>same(n,axis))];
  const cubeVertices=[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1]];
  const cubeEdges=cubeVertices.flatMap((a,i)=>cubeVertices.slice(i+1).filter(b=>a.filter((x,j)=>x!==b[j]).length===1).map(b=>[a,b]));
  const diagonalPath=vertices=>vertices.map((a,i)=>{
    const b=vertices[(i+1)%vertices.length];
    return [a.map((x,j)=>x===b[j]?x:0),a,b];
  });

  function section(value) {
    return faceBasis.flatMap(basis=>{
      const ring=corners(basis);
      const found=[];
      for (const [i,a] of ring.entries()) {
        const b=ring[(i+1)%4], u=value(a),v=value(b);
        const endpoint=u===0?a:u*v<0?sum(a,scale(sum(b,scale(a,-1)),u/(u-v))):null;
        if(endpoint&&!found.some(p=>same(p,endpoint))) found.push(endpoint);
      }
      if(found.length===0) return [];
      if(found.length!==2) throw Error("Section must meet two points on each crossed face");
      return [[basis[2],...found]];
    });
  }

  function topology(hard) {
    const dims=hard?[3,2.8,1.6]:[4,2.4,3.5], marking=hard?["ㅁ","ㄷ","ㄱ","ㅂ","ㄴ","ㅅ","ㅇ","ㄹ"]:["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅅ","ㅇ"];
    const vertex=p=>marking[cubeVertices.findIndex(v=>same(v,p))];
    const sideLabel=n=>`면 ${corners(faceBasis.find(b=>same(b[2],n))).map(vertex).join("")}`;
    const selected=hard?front:top, selected2=hard?top:right;
    const hidden=[bottom,back,left].map(sideLabel).join(", ");
    const hiddenCorner=[-1,1,-1];
    const edgeAnswers=cubeEdges.filter(e=>e.some(p=>same(p,hiddenCorner))).map(e=>e.map(vertex).join("")).join(", ");
    const opposite=sideLabel(scale(selected,-1));
    const sideDirections=directions.filter(n=>dot(n,selected2)===0).map(sideLabel).join(", ");
    const projection=projectAt(101,15,108,64,dims);
    const offsets=[[-8,-3],[6,-4],[8,-4],[-1,-7],[-8,6],[3,7],[9,3],[7,-7]];
    const drawing=figure(310,94,"꼭짓점의 기호와 보이지 않는 모서리를 표시한 직육면체",
      solid(projection,()=>"",hiddenEdges(projection))+cubeVertices.map((p,i)=>text(sum(projection(p),offsets[i]),marking[i],10)).join("")).replace("height:auto;","height:auto;max-height:80px;");
    const q=[hard?"점선 셋이 만나는 점을 포함한 면은?":"보이지 않는 면은?","보이지 않는 모서리는?",
      `${sideLabel(selected)}의 맞은편 면은?`,`${sideLabel(selected2)}가 밑면일 때 옆면은?`,
      "꼭짓점·모서리·면은 각각 몇 개인가요?",hard?"전개도를 만들 때 2개를 잘랐다면 몇 개를 더 자를까요?":"전개도를 만들 때 자를 모서리는 몇 개인가요?"];
    return item("직육면체를 보고 물음에 답하세요.",drawing+
      `<ol style="margin:.2em 0;padding-left:1.4em;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.05em 1.2em;line-height:1.25;font-size:.93em">${q.map(v=>`<li>${v}</li>`).join("")}</ol>`,
      "각 물음의 답은 풀이 참고",[
        hard?`점선 세 개가 만나는 ${vertex(hiddenCorner)}을 포함한 면은 ${hidden}입니다.`:`보이지 않는 세 면은 ${hidden}입니다.`,
        `점선 모서리는 ${edgeAnswers}입니다.`,`${sideLabel(selected)}와 마주 보는 면은 ${opposite}입니다.`,
        `두 밑면에 나란하지 않은 네 면은 ${sideDirections}입니다.`,"꼭짓점 8개, 모서리 12개, 면 6개입니다.",
        hard?"여섯 면을 전개도로 잇는 모서리는 5개이므로 모두 12−5=7개를 자릅니다. 이미 2개를 잘랐으므로 7−2=5개를 더 자릅니다.":
          "여섯 면을 전개도로 잇는 모서리는 5개입니다. 따라서 나머지 12−5=7개를 자릅니다."
      ]);
  }
  register("e1-exploration",topology);

  function packing(hard) {
    const dims=hard?[5,5,5]:[5,3,3], result=hard?42:10;
    const sizes=[1,2,3];
    const sample=sizes.map((size,i)=>solid(projectAt(19+i*43,62-size*14,size*13,size*14,[1,1,1]))
      +text([19+i*43+size*6.5,70],`${size} cm`,10)).join("");
    const target=dims.join(" × ");
    const picture=figure(313,80,"한 모서리가 1, 2, 3 cm인 정육면체와 채울 상자",
      sample+solid(projectAt(184,5,113,58,dims))+text([240,70],`${target} cm`,10));
    const last=hard?"(5×5×5)−(3×3×3)−7×(2×2×2)=42(개)입니다.":"(5×3×3)−(3×3×3)−(2×2×2)=10(개)입니다.";
    return item(`모서리가 1 cm, 2 cm, 3 cm인 정육면체로 가로 ${dims[0]} cm, 세로 ${dims[1]} cm, 높이 ${dims[2]} cm인 상자를 채웁니다. 세 종류를 모두 사용하고 면은 상자 벽과 나란히 놓습니다. 1 cm 정육면체는 적어도 몇 개 필요한가요?`,
      picture,`${result}개`,[
        "한 방향으로 상자의 한쪽 벽부터 맞닿는 작은 정육면체를 차례로 따라갑니다. 각각의 모서리가 정수이므로 각 면은 1 cm 격자에 놓입니다.",
        "3 cm 정육면체 두 개가 겹치지 않으려면 어느 한 방향으로 적어도 6 cm가 필요하므로, 3 cm 정육면체는 한 개만 넣을 수 있습니다.",
        hard?"가로·세로·높이 모두 둘째와 넷째 칸에 해당하는 여덟 개의 1 cm 칸을 표시합니다. 2 cm 정육면체에는 표시된 칸이 정확히 하나씩 들어갑니다. 3 cm 정육면체가 표시를 적어도 하나 덮으므로 2 cm 정육면체는 최대 7개입니다.":
          "2 cm 정육면체는 3 cm 정육면체와 가로 방향으로만 떨어져 놓일 수 있습니다. 남은 2 cm 폭의 공간의 단면은 3 cm×3 cm이므로 2 cm 정육면체가 한 개만 들어갑니다.",
        hard?"상자를 2 cm 정육면체 8개가 들어가는 4 cm 정육면체 부분으로 나눕니다. 이 중 뒤쪽 위 모서리 칸 하나를 빼고 나머지 7개를 놓습니다. 빈 모서리에 3 cm 정육면체를 상자 벽 3개에 붙여 놓으면 어느 2 cm 정육면체와도 겹치지 않습니다.":
          "3 cm 정육면체와 2 cm 정육면체를 가로로 나란히 놓고 빈 곳을 1 cm 정육면체로 채우면 이 배치가 가능합니다.",
        last
      ]);
  }
  register("practice-13-aligned-practice",packing);

  function oneLoop(hard) {
    const faces=net(hard?shapes[4]:shapes[1]);
    const lines=section(hard?([x,y,z])=>z-.55*x-.25*y:([x,y,z])=>y);
    const given=lines.filter(([n])=>same(n,hard?front:top));
    return item("왼쪽 정육면체를 한 바퀴 도는 선을 오른쪽 전개도에 그리세요. 점선은 보이지 않는 면의 선입니다.",
      pair(faces,[1,1,1],given,lines,{hidden:true,wireframe:true}),"전개도에 그린 선은 풀이 그림 참고",[
        "가 면과 나 면을 기준으로, 겨냥도와 전개도에서 같은 면을 찾아 맞춥니다.",
        hard?"이어지는 두 면에서 같은 모서리의 같은 점을 찍어 선분을 연결합니다. 높이가 달라지는 두 선분을 가로 중간선으로 바꾸지 않습니다.":
          "겨냥도에서 한 줄이 네 면에 이어집니다. 접을 때 맞닿는 모서리의 가운데점끼리 이어 그립니다."
      ],pair(faces,[1,1,1],lines,lines,{hidden:true,wireframe:true}));
  }
  register("e3-mission-1",oneLoop);

  const visibleTriangle=[cubeVertices[0],cubeVertices[5],cubeVertices[2]];
  const rearTriangle=[cubeVertices[0],cubeVertices[2],cubeVertices[7]];

  function triangleTransfer(hard, unfold) {
    const faces=net(hard?shapes[5]:unfold?shapes[2]:shapes[1]);
    const lines=diagonalPath(hard?rearTriangle:visibleTriangle);
    const opts={reverse:!unfold,hidden:hard,wireframe:hard};
    const show=(finish)=>pair(faces,[1,1,1],finish||!unfold?lines:[],finish||unfold?lines:[],
      {...opts,hidden:hard&&(finish||unfold)});
    const request=unfold?"겨냥도의 세 선분을 오른쪽 전개도에 그리세요.":"왼쪽 전개도를 접었을 때 나오는 선을 오른쪽 겨냥도에 그리세요.";
    return item(request+(hard?(unfold?" 점선은 보이지 않는 면의 선입니다.":" 보이지 않는 면에 놓이는 선은 점선으로 그리세요."):""),
      show(false),unfold?"전개도에 그린 선은 풀이 그림 참고":"정육면체에 그린 선은 풀이 그림 참고",[
        "가 면과 나 면을 서로 각각 맞춘 뒤 다른 면의 위치를 확인합니다.",
        `세 선분은 ${lines.map(([n])=>faceName(n)).join(", ")}을 지납니다. 접었을 때 같은 꼭짓점에서 만나는 끝끼리 연결하면 한 바퀴 돌아 처음으로 이어집니다.`
      ],show(true));
  }
  register("e3-mission-4",hard=>triangleTransfer(hard,false));
  register("e3-example-3-1",hard=>triangleTransfer(hard,true));

  function midpointLoop(hard) {
    const faces=net(hard?shapes[4]:shapes[0]);
    const directionsAround=hard?[front,top,left,back,right,bottom]:[top,right,back,bottom,left,front];
    const lines=directionsAround.map((n,i)=>[n,sum(n,directionsAround[(i+5)%6]),sum(n,directionsAround[(i+1)%6])]);
    const opts={hidden:true,wireframe:true};
    return item("겨냥도의 선은 모서리 여섯 곳의 가운데점을 지나 이어집니다. 전개도에 같은 선을 그리세요. 점선은 보이지 않는 면의 선입니다.",
      pair(faces,[1,1,1],[],lines,opts),"전개도에 그린 선은 풀이 그림 참고",[
        "가와 나는 두 그림에서 각각 같은 면입니다. 겨냥도의 선이 지나는 면과 모서리를 전개도에서 찾습니다.",
        "각 면에서 표시된 두 모서리의 가운데점을 잇습니다. 잘려 있는 모서리는 접으면 포개지므로 두 곳에 같은 가운데점을 표시합니다."
      ],pair(faces,[1,1,1],lines,lines,opts));
  }
  register("e3-example-3-3",midpointLoop);

  function bands(hard) {
    const faces=net(hard?shapes[5]:shapes[2]);
    const frontBand=section(hard?([x,y,z])=>x+y+z:([x,y,z])=>x),
          otherBand=section(hard?([x,y,z])=>x+y-z:([x,y,z])=>z);
    const lines=[...frontBand,...otherBand], opts={hidden:true,wireframe:true};
    const given=lines.filter(([n])=>same(n,front));
    return item("정육면체에 건 고무줄 두 개는 모서리의 가운데점을 지납니다. 전개도에 두 고무줄이 지나간 자리를 그리세요.",
      pair(faces,[1,1,1],given,lines,opts),"전개도에 그린 선은 풀이 그림 참고",[
        "가 면에 그려진 두 선분에서 시작해 다음 면에서 이어지는 모서리의 가운데점을 찾습니다.",
        hard?"한 면에 선분이 두 개 놓인 곳과 두 고무줄이 같은 가운데점을 지나는 곳을 확인합니다. 각 고무줄을 따로 한 바퀴 따라가며 표시합니다.":
          "한 고무줄은 네 옆면을 둘러갑니다. 다른 고무줄은 윗면, 앞면, 밑면, 뒤쪽 면을 차례로 지납니다.",
        "접었을 때 둘 다 끊김 없이 한 바퀴 이어지면 됩니다."
      ],pair(faces,[1,1,1],lines,lines,opts));
  }
  register("e3-mission-6",bands);

  function crossing(a,b,u,v) {
    return sum(a,scale(sum(b,scale(a,-1)),u/(u-v)));
  }

  function wetPolygon(cornerPoints,value) {
    const result=[];
    for(const [i,a] of cornerPoints.entries()) {
      const b=cornerPoints[(i+1)%cornerPoints.length], u=value(a), v=value(b);
      if(u<=0) result.push(a);
      if(u*v<0) result.push(crossing(a,b,u,v));
    }
    return result.length>=3?result:[];
  }

  function cutSurface(value) {
    const corners=cubeVertices.filter(p=>Math.abs(value(p))<1e-9);
    const crosses=cubeEdges.flatMap(([a,b])=>value(a)*value(b)<0?[crossing(a,b,value(a),value(b))]:[]);
    const points=[...corners,...crosses];
    const mean=scale(points.reduce(sum),1/points.length);
    return points.sort((a,b)=>Math.atan2(a[1]-mean[1],a[0]-mean[0])-Math.atan2(b[1]-mean[1],b[0]-mean[0]));
  }

  function openWater(hard, practice) {
    const dims=practice?(hard?[5,3,2]:[5,4,2]):(hard?[4,3,2.3]:[4,2.5,1.9]);
    const settings=practice?(hard?[.75,-.5,-1.3]:[.5,-.5,-1]):(hard?[-.65,.85,-1.45]:[-.60,-.60,-1]);
    const value=([x,y,z])=>z-settings[0]*x-settings[1]*y-settings[2];
    const faces=net(shapes[0],[right,back,bottom],dims).filter(f=>!same(f.basis[2],top));
    const arranged=arrange(faces,145,7,162,100);
    const anchors=[[front,"가"],[right,"나"]];
    const p=projectAt(14,10,108,83,dims,.48);
    const surface=cutSurface(value);
    const wetFaces=faces.filter(({basis})=>wetPolygon(corners(basis),value).length>0);
    const draw=show=>figure(314,114,"뚜껑 없는 투명한 직육면체 속 물 표면과 펼친 그릇",
      polygon(surface.map(p),"#bbb")
      +cubeEdges.map(([a,b])=>line(p(a),p(b),1.1,[a,b].some(v=>same(v,[-1,1,-1])))).join("")
      +viewBases.slice(1).map(basis=>mark(p,basis,anchors.find(([n])=>same(n,basis[2]))?.[1],[])).join("")
      +arranged.map(f=>{
        const patch=show?wetPolygon(corners(f.basis),value):[];
        return rect(f)+ (patch.length?polygon(patch.map(point=>flat(f,point)),"#bbb"):"")
          +mark(point=>flat(f,point),f.basis,anchors.find(([n])=>same(n,f.basis[2]))?.[1],[]);
      }).join(""));
    const namedSides=wetFaces.filter(({basis})=>!same(basis[2],bottom)).map(({basis})=>faceName(basis[2]));
    return item("뚜껑이 없는 투명한 직육면체 그릇을 기울였습니다. 회색은 물의 표면입니다. 오른쪽 전개도에서 물이 닿은 곳을 색칠하세요.",
      draw(false),practice?`바닥과 ${namedSides.join("·")}의 삼각형`:"물이 닿는 세 삼각형은 풀이 그림 참고",[
        "물 표면이 그릇의 벽과 만나는 선부터 찾습니다. 각 면에서 그 선 아래쪽이 물에 닿습니다.",
        `바닥의 한 꼭짓점과 이웃한 두 모서리의 물 닿는 점을 이으면 바닥의 삼각형이 정해집니다. ${namedSides.join("과 ")}에도 물에 닿는 삼각형이 하나씩 있습니다.`,
        "각 모서리에서 물 표면이 만나는 위치를 전개도의 같은 모서리에 옮겨 색칠합니다."
      ],draw(true));
  }
  register("practice-36-original",hard=>openWater(hard,true));
  register("e3-example-3-2",hard=>openWater(hard,false));

  function shadedCube(hard) {
    const value=hard?([x,y,z])=>z-(x-y)/2:([x,y,z])=>z-(x+1)/2;
    const faces=net(hard?shapes[4]:shapes[0]);
    const arranged=arrange(faces,154,9,148,91);
    const anchors=[[front,"가"],[top,"나"],[left,"다"],[back,"라"]];
    const frame1=projectAt(7,21,63,55,[1,1,1]),frame2=projectAt(79,21,63,55,[1,1,1]);
    function shade(project,turn) {
      const orientation=axis=>turn?turn(axis):axis;
      return solid(project,(p,basis)=>{
        const physical=faceBasis.find(face=>same(orientation(face[2]),basis[2]));
        const patch=wetPolygon(corners(physical),value);
        const boundary=corners(physical).flatMap((a,i)=>{
          const b=corners(physical)[(i+1)%4];
          if(value(a)*value(b)>=0) return [];
          const hit=crossing(a,b,value(a),value(b));
          return Math.abs(hit[2])<1e-9?[hit]:[];
        });
        return (patch.length?polygon(patch.map(v=>p(orientation(v))),"#a7a7a7"):"")
          +mark(p,basis,anchors.find(([axis])=>same(orientation(axis),basis[2]))?.[1],[])
          +boundary.map(point=>circle(p(orientation(point)),1.6,"#222")).join("");
      });
    }
    const opposite=rotations.find(r=>directions.slice(3).every(n=>viewBases.some(b=>same(b[2],rotate(n,r)))));
    if(!opposite) throw Error("Opposite view unavailable");
    const render=show=>figure(314,111,"같은 정육면체를 서로 반대 방향에서 본 그림 두 개와 전개도",
      shade(frame1,null)+shade(frame2,v=>rotate(v,opposite))+text([38,86],"첫째 모습",9)+text([110,86],"반대쪽 모습",9)
      +arranged.map(f=>{
        const patch=show?wetPolygon(corners(f.basis),value):[];
        const project=p=>flat(f,p);
        return rect(f)+(patch.length?polygon(patch.map(project),"#a7a7a7"):"")
          +mark(project,f.basis,anchors.find(([axis])=>same(axis,f.basis[2]))?.[1],[]);
      }).join(""));
    return item("같은 정육면체의 색칠한 부분을 반대쪽에서도 보았습니다. 검은 점은 모서리의 가운데점입니다. 오른쪽 전개도에 색칠한 부분을 옮기세요.",
      render(false),"전개도의 색칠은 풀이 그림 참고",[
        "가 면과 나 면부터 맞추고, 두 번째 겨냥도에서 첫 번째 겨냥도에 보이지 않는 면의 색칠을 확인합니다.",
        hard?"윗면은 색칠하지 않고 밑면은 전부 색칠합니다. 옆면에서는 색의 경계가 같은 모서리의 같은 꼭짓점이나 가운데점을 지나게 연결합니다.":
          "윗면은 색칠하지 않고 밑면과 오른쪽 면은 전부 색칠합니다. 나머지 면에서는 같은 모서리의 가운데점과 꼭짓점을 연결한 경계 아래쪽을 색칠합니다."
      ],render(true));
  }
  register("e3-mission-2",shadedCube);

  function shortestPaths(hard) {
    const dims=hard?[9,4,3]:[6,3,2], [a,b,c]=dims;
    const start=cubeVertices[0], end=cubeVertices[6];
    const near=[-1+2*c/(b+c),-1,-1], far=[-1+2*b/(b+c),1,1];
    const lines=[[front,start,near],[bottom,near,end],[top,start,far],[back,far,end]];
    const panels=(hard?[shapes[1],shapes[2]]:[shapes[0],shapes[2]]).map(model=>net(model,viewBases[1],dims));
    const arranged=panels.map((faces,i)=>arrange(faces,9+i*154,77,135,64));
    const frame=projectAt(111,4,91,58,dims);
    const marks=[[front,"가"],[top,"나"]];
    const points=[[start,"ㄱ"],[end,"ㅅ"],[near,"ㅈ"],[far,"ㅊ"]];
    const labels=points.map(([world,letter],i)=>text(sum(frame(world),[[-8,-4],[8,4],[-7,8],[3,-8]][i]),letter,9)).join("");
    const mapLabels=(faces,show)=>{
      const taken=[];
      const routeLabels=points.slice(0,show?4:2).flatMap(([p,label])=>faces.filter(f=>dot(p,f.basis[2])===1)
        .map(f=>({p:flat(f,p),center:[f.x+f.w/2,f.y+f.h/2],label})));
      return routeLabels.map(({p,center,label})=>{
        if(taken.some(v=>Math.hypot(...sum(p,scale(v,-1)))<.01)) return "";
        taken.push(p);
        const vec=sum(p,scale(center,-1));
        const k=Math.hypot(...vec);
        return circle(p,1.3,"#222")+text(sum(p,scale(vec,6.1/k)),label,7.4);
      }).join("");
    };
    const render=show=>figure(315,163,"직육면체 위 두 최단 경로와 두 전개도",
      solid(frame,(p,basis)=>faceContent(p,basis,lines,marks),hiddenEdges(frame))
      +lines.filter(([n])=>!viewBases.some(view=>same(view[2],n))).map(([,u,v])=>line(frame(u),frame(v),1.55,true)).join("")+labels
      +arranged.map((faces,i)=>faces.map(f=>rect(f)+faceContent(p=>flat(f,p),f.basis,show?lines:[],marks)).join("")
        +mapLabels(faces,show)+text([78+i*154,155],i?"(나)":"(가)",10)).join(""));
    const answer=`ㄱ→ㅈ→ㅅ은 앞면과 밑면, ㄱ→ㅊ→ㅅ은 윗면과 뒤쪽 면을 지납니다. 그림은 풀이 참고.`;
    return item(`가로 ${a} cm, 세로 ${b} cm, 높이 ${c} cm인 직육면체에서 ㄱ과 ㅅ을 잇는 두 최단 경로입니다. 두 전개도에 선을 그리고 ㅈ과 ㅊ을 표시하세요.`,
      render(false),answer,[
        `앞면과 밑면을 이어 펼치면 가로가 ${a} cm, 다른 변이 ${c}+${b}=${b+c} cm가 됩니다. ㄱ과 ㅅ을 잇는 대각선이 공유 모서리와 만나는 점이 ㅈ입니다.`,
        `윗면과 뒤쪽 면을 이어 펼쳐도 두 변의 길이는 ${a} cm와 ${b+c} cm입니다. 대각선과 공유 모서리의 교점은 ㅊ입니다.`,
        `가로 방향으로 왼쪽부터 잰 길이는 ㅈ이 전체의 ${c}/${b+c}, ㅊ이 ${b}/${b+c}입니다. 공유 모서리가 잘려 떨어져 있으면 두 면에 같은 점을 표시합니다.`
      ],render(true));
  }
  register("e3-exploration-original",shortestPaths);

  function letterInk(plot,normal,up,value,weight) {
    const [x,y]=plot(normal);
    const vector=dir=>sum(plot(sum(normal,dir)),scale([x,y],-1));
    const h=vector(cross(up,normal)), d=vector(scale(up,-1));
    const size=Math.max(Math.hypot(...h),Math.hypot(...d));
    const transform=[...scale(h,1/size),...scale(d,1/size),x,y].map(fmt).join(" ");
    return `<text transform="matrix(${transform})" x="0" y="0" text-anchor="middle" dominant-baseline="central" font-size="${weight}" fill="#222" stroke="none">${value}</text>`;
  }

  function orientedLetters(hard) {
    const glyphNames=hard?["마","다","가","바","나","라"]:["가","다","나","마","라","바"];
    const glyphs=directions.map((n,i)=>{
      const dirs=directions.filter(v=>!dot(v,n));
      return {n,up:dirs[(i+(hard?2:0))%4],letter:glyphNames[i]};
    });
    function entry(n,matrix) {
      return glyphs.find(({n:physical})=>same(rotate(physical,matrix),n));
    }
    const frames=rotations.map(m=>{
      const seen=viewBases.map(b=>entry(b[2],m).letter);
      return {m,seen};
    });
    const first=frames[hard?11:0];
    const second=frames.find(f=>f.seen.filter(l=>first.seen.includes(l)).length===1);
    const collected=new Set([...first.seen,...second.seen]);
    const third=frames.find(f=>f.seen.some(l=>!collected.has(l)));
    const cameras=[first,second,third];
    const shown=cameras.map(({m},i)=>solid(projectAt(26+i*101,5,62,55,[1,1,1],.47),(p,basis)=>{
      const glyph=entry(basis[2],m);
      return letterInk(p,basis[2],rotate(glyph.up,m),glyph.letter,13);
    })).join("");
    const sheets=(hard?[shapes[4],shapes[5]]:[shapes[0],shapes[2]]).map(cells=>net(cells));
    const anchored=hard?[3,2]:[0,1], targets=hard?[[1,5],[3,4]]:[[3],[4]];
    function layout(show) {
      return figure(317,148,"여러 방향에서 본 같은 글자 정육면체와 두 개의 전개도",
        shown+sheets.map((faces,i)=>{
          const arranged=arrange(faces,9+i*155,64,144,67);
          return arranged.map((f,j)=>{
            const glyph=glyphs.find(({n})=>same(f.basis[2],n));
            const colored=targets[i].includes(j);
            return rect(f,colored?"#ddd":"#fff")+(j===anchored[i]||show&&colored?
              letterInk(p=>flat(f,p),glyph.n,glyph.up,glyph.letter,15):"");
          }).join("")+text([81+i*155,140],i?"(나)":"(가)",10);
        }).join(""));
    }
    const hint=sheets.map((faces,i)=>targets[i].map(j=>{
      const {basis}=faces[j], glyph=glyphs.find(({n})=>same(n,basis[2]));
      const dx=dot(glyph.up,basis[0]), dy=dot(glyph.up,basis[1]);
      const arrow=dx===1?"오른쪽":dx===-1?"왼쪽":dy===1?"아래":"위";
      return `${glyph.letter}(글자의 위쪽은 ${arrow})`;
    }).join(", "));
    return item("같은 정육면체를 서로 다른 방향에서 본 그림입니다. 두 전개도의 회색 칸에 글자를 보고 방향까지 맞추어 쓰세요.",
      layout(false),"문자와 방향은 풀이 그림 참고",[
        "두 번 이상 보이는 글자를 기준으로 첫째, 둘째, 셋째 그림의 면을 이어서 맞춥니다. 면을 돌리면 글자의 방향도 함께 돌아갑니다.",
        "각 전개도에서 먼저 쓰여 있는 글자의 면과 그 글자의 위쪽을 맞춘 뒤, 회색 칸에 올 면을 찾아 빈칸에 옮깁니다.",
        `그림 (가)는 ${hint[0]}, 그림 (나)는 ${hint[1]}입니다. 위치는 풀이 그림을 참고하세요.`
      ],layout(true));
  }
  register("e3-mission-5",orientedLetters);

  const creasePatterns={
    falling:[[-1,-1],[1,1]],rising:[[-1,1],[1,-1]],vertical:[[0,-1],[0,1]],horizontal:[[-1,0],[1,0]]
  };
  const isDiagonal=type=>type==="falling"||type==="rising";
  const crease=(plot,basis,type)=>line(...creasePatterns[type].map(([u,v])=>plot(plane(basis,u,v))));
  function diagonalEndpoints(view) {
    return view.flatMap((type,i)=>isDiagonal(type)?creasePatterns[type].map(([u,v])=>plane(viewBases[i],u,v)):[]);
  }
  const touching=view=>{
    const points=diagonalEndpoints(view);
    return points.some((p,i)=>points.slice(i+1).some(q=>same(p,q)));
  };
  function readCrease(basis,axis) {
    const x=dot(basis[0],axis),y=dot(basis[1],axis);
    return !x?"vertical":!y?"horizontal":x*y>0?"falling":"rising";
  }

  function impossibleFold(hard) {
    const faces=net(hard?shapes[5]:shapes[3]), catalog=Object.keys(creasePatterns);
    let valid, invalid, state=hard?260:155;
    let styles=[];
    for(let pass=0;pass<220&&!invalid;pass++) {
      styles=faces.map(()=>{
        state=(state*1664525+1013904223)>>>0;
        return catalog[(state>>>16)%4];
      });
      if(styles.filter(isDiagonal).length!==3) continue;
      const endpoints=faces.flatMap((f,i)=>isDiagonal(styles[i])?creasePatterns[styles[i]].map(([u,v])=>plane(f.basis,u,v)):[]);
      if(endpoints.some((p,i)=>endpoints.slice(i+1).some(q=>same(p,q)))) continue;
      const seen=rotations.map(m=>viewBases.map(basis=>{
        const index=faces.findIndex(f=>same(rotate(f.basis[2],m),basis[2]));
        const [u,v]=creasePatterns[styles[index]][1];
        const direction=sum(scale(faces[index].basis[0],u),scale(faces[index].basis[1],v));
        return readCrease(basis,rotate(direction,m));
      }));
      valid=seen.filter((a,i)=>!seen.slice(0,i).some(b=>same(a,b)));
      if(valid.length<4) continue;
      for(const datum of valid) {
        if(datum.filter(isDiagonal).length!==(hard?1:2)) continue;
        for(const [i,style] of datum.entries()) {
          const opposite={falling:"rising",rising:"falling",vertical:"horizontal",horizontal:"vertical"}[style];
          const altered=datum.map((t,j)=>i===j?opposite:t);
          if(touching(altered)!==!hard||valid.some(v=>same(v,altered))) continue;
          invalid=altered;
          break;
        }
        if(invalid) break;
      }
    }
    if(!invalid) throw Error("No impossible-fold distractor found");
    const answerIndex=hard?4:1;
    const candidates=[valid[0],valid[1],valid[2],valid[3]];
    candidates.splice(answerIndex,0,invalid);
    const laid=arrange(faces,103,4,113,55);
    const rendering=show=>figure(315,121,"선이 있는 전개도와 접은 정육면체의 선택지 다섯 개",
      laid.map((f,i)=>rect(f)+crease(p=>flat(f,p),f.basis,styles[i])).join("")
      +candidates.map((result,i)=>{
        const x=4+i*62;
        return (show&&i===answerIndex?rect({x,y:64,w:57,h:54},"#eee"):"")
          +solid(projectAt(x+5,66,45,39,[1,1,1]),(p,basis,j)=>crease(p,basis,result[j]))
          +text([x+28,113],numbers[i],11);
      }).join(""));
    return item("전개도를 접었을 때 나올 수 없는 정육면체를 고르세요.",
      rendering(false),numbers[answerIndex],[
        "각 면의 가운데를 지나는 선과 꼭짓점을 잇는 대각선을 구별합니다. 접었을 때 이웃하는 면에서는 선의 두 끝 위치가 함께 정해집니다.",
        hard?`${numbers[answerIndex]}의 대각선 방향을 맞춘 다음 두 중간선의 방향을 비교하면, 두 중간선을 모두 보기와 같은 방향에 둘 수 없습니다.`:
          `${numbers[answerIndex]}에서는 대각선 두 개가 같은 꼭짓점에서 만납니다. 전개도에서는 대각선 끝이 서로 다른 꼭짓점에 놓이므로 이 모양은 만들 수 없습니다.`,
        "나머지 보기는 전개도를 접은 정육면체를 돌려 얻을 수 있습니다."
      ],rendering(true));
  }
  register("e3-example-3-4",impossibleFold);
})(typeof window !== "undefined" ? window : globalThis);
