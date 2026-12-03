// 황소 초등 5-2 점대칭: 겹침, 둘레, 회전.
(function (root) {
  "use strict";
  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const cross = (a,b,c) => (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  const mid = (a,b) => [(a[0]+b[0])/2,(a[1]+b[1])/2];
  const reflect = (shape,o) => shape.map(([x,y])=>[2*o[0]-x,2*o[1]-y]);
  const rect = (a,b,c,d) => [[a,b],[c,b],[c,d],[a,d]];
  const sum = a => a.reduce((total,n)=>total+n,0);
  const area=(poly)=>Math.abs(poly.reduce((s,[x,y],i)=>{
    const [a,b]=poly[(i+1)%poly.length];
    return s+x*b-y*a;
  },0))/2;
  const tidy = value => +value.toFixed(7);
  const coordinateKey = point => point.map(tidy).join(",");
  const degrees = value => ((value*180/Math.PI)%360+360)%360;
  const names=["ㄱ","ㄴ","ㄷ","ㄹ"];
  const hexLetters=["ㄱ","ㅂ","ㅁ","ㄹ","ㄷ","ㄴ"];

  function intersection(poly, clip) {
    let output=poly;
    for(let i=0;i<clip.length;i++) {
      const a=clip[i], b=clip[(i+1)%clip.length];
      const input=output;
      output=[];
      for(let j=0;j<input.length;j++) {
        const p=input[j], q=input[(j+1)%input.length];
        const dp=cross(a,b,p), dq=cross(a,b,q);
        const inside=dp>=-1e-8, next=dq>=-1e-8;
        if(inside) output.push(p);
        if(inside!==next) {
          const t=dp/(dp-dq);
          output.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])]);
        }
      }
    }
    return output.filter((p,i,a)=>i===0 || Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>1e-7)
      .filter((p,i,a)=>i===0 || i!==a.length-1 || Math.hypot(p[0]-a[0][0],p[1]-a[0][1])>1e-7);
  }

  function item(text, diagram, answer, steps, visual) {
    return {prompt:`<div data-four-up-balanced><p>${text}</p>${diagram}</div>`,answer:String(answer),
      solution:`<ol>${steps.map(s=>`<li>${s}</li>`).join("")}</ol>`,
      ...(visual?{answerVisual:visual,answerVisualRequired:true,answerVisualStatus:"verified-reconstruction"}:{})};
  }

  function add(id, build, easy, hard) {
    pools[`5-2-u3-${id}`]={easy:[build(...easy)],hard:[build(...hard)]};
  }

  const body=(p,role,fill="none")=>({p,role,fill});
  const line=(p,role,dash="")=>({p,role,dash,line:true});
  const dot=(p,label,side="D",role="center")=>({p,label,side,role});
  const text=(p,label,side="U")=>({p,label,side,dot:false});

  function draw(box,shapes,marks=[],grid=false,heightLimit=105) {
    const [l,t,r,b]=box;
    const scale=Math.min(22,205/(r-l),heightLimit/(b-t));
    const margin=17;
    const w=Math.ceil((r-l)*scale)+2*margin;
    const h=Math.ceil((b-t)*scale)+2*margin;
    const at=([x,y])=>[(x-l)*scale+margin,(y-t)*scale+margin].map(n=>+n.toFixed(2));
    const list=shapes.map(s=>{
      const tag=s.line?"polyline":"polygon";
      return `<${tag} points="${s.p.map(p=>at(p).join(",")).join(" ")}" data-shape="${s.role}" data-points="${s.p.map(coordinateKey).join(";")}" fill="${s.fill||"none"}" stroke="${s.stroke||"#333"}" stroke-width="${s.thin||1.35}" stroke-linejoin="round"${s.dash?` stroke-dasharray="${s.dash}"`:""}/>`;
    }).join("");
    const gridLines=[];
    if(grid) {
      for(let x=Math.ceil(l);x<=r;x++) gridLines.push(`M${at([x,t]).join(",")}V${at([x,b])[1]}`);
      for(let y=Math.ceil(t);y<=b;y++) gridLines.push(`M${at([l,y]).join(",")}H${at([r,y])[0]}`);
    }
    const captions=marks.map(m=>{
      const [x,y]=at(m.p);
      const [dx,dy,anchor]={U:[0,-9,"middle"],D:[0,10,"middle"],L:[-5,0,"end"],R:[5,0,"start"]}[m.side];
      return (m.dot===false?"":`<circle cx="${x}" cy="${y}" r="2.3" fill="#222" data-mark="${m.role}" data-xy="${coordinateKey(m.p)}"/>`) +
        (m.label?`<text x="${x+dx}" y="${y+dy}" text-anchor="${anchor}" dominant-baseline="middle" font-size="11" fill="#222" stroke="#fff" stroke-width="2" paint-order="stroke">${m.label}</text>`:"");
    }).join("");
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="문제에서 주어진 도형과 점" style="display:block;width:min(100%,${w}px);height:auto;margin:3px auto 0"><path d="${gridLines.join(" ")}" fill="none" stroke="#bbb" stroke-width=".6"/>${list}${captions}</svg>`;
  }

  function cellsFromRows(rows,x0=0,y0=0) {
    return rows.flatMap((row,i)=>[...row].flatMap((n,j)=>n==="1"?[[x0+j,y0+i]]:[]));
  }

  function outline(cells) {
    const edges=new Map();
    for(const [x,y] of cells) {
      const vertices=rect(x,y,x+1,y+1);
      vertices.forEach((p,i)=>{
        const q=vertices[(i+1)%4];
        const code=[p.join(","),q.join(",")].sort().join(";");
        if(edges.has(code)) edges.delete(code); else edges.set(code,[p,q]);
      });
    }
    return [...edges.values()].map((p)=>line(p,"outline"));
  }

  function overlapCells(rows,points,w,h,unit,sides=["L","U","R","D"]) {
    const cells=cellsFromRows(rows,1,1);
    const lookup=new Set(cells.map(p=>p.join(",")));
    const variants=points.map(([x,y])=>cells.filter(([a,b])=>lookup.has([2*x-a-1,2*y-b-1].join(","))));
    const counts=variants.map(row=>row.length);
    const maximum=Math.max(...counts);
    const index=counts.indexOf(maximum);
    const answer=variants[index].map(([x,y])=>({...body(rect(x,y,x+1,y+1),"overlap","#cfcfcf"),thin:.45}));
    const source=outline(cells);
    const marks=points.map((p,i)=>dot(p,names[i],sides[i],`candidate${i}`));
    return item(`모눈 한 칸의 넓이는 ${unit}cm²입니다. ㄱ, ㄴ, ㄷ, ㄹ을 각각 대칭의 중심으로 주어진 도형을 반 바퀴 돌립니다. 원래 도형과 겹치는 넓이가 가장 클 때의 중심과 넓이를 구하세요.`,
      draw([0,0,w,h],source,marks,true),`${names[index]}, ${maximum*unit}cm²`,[
        "대칭의 중심마다 모눈 네 꼭짓점의 대응점을 찍어 옮긴 도형을 그립니다.",
        `모눈이 완전히 겹친 칸의 수는 ${counts.map((n,i)=>`${names[i]}가 ${n}칸`).join(", ")}입니다.`,
        `${names[index]}가 가장 크므로 넓이는 ${maximum} × ${unit} = ${maximum*unit}cm²입니다.`
      ],draw([0,0,w,h],[...answer,...source],marks,true));
  }

  add("t7-3",overlapCells,
    [["1110","0111","0011"],[[2,1],[2,2],[3,2.5],[4,2]],6,5,1,["U","L","U","R"]],
    [["11000","11110","01111","00111"],[[2,2],[3.5,3],[4,2.5],[4,3.5]],7,6,2,["U","L","U","R"]]);
  add("practice-105-original",overlapCells,
    [["0111","1110","1100"],[[2,2.5],[2.5,2.5],[3.5,2],[3.5,3]],6,5,1],
    [["11100","01111","00111","00110"],[[3.5,2.5],[4,2.5],[4.5,3],[4.5,3.5]],7,6,3]);

  function arrowArea(radius,tail,height) {
    const source=[[-tail,-height],[0,-height],[0,-radius],[radius,0],[0,radius],[0,height],[-tail,height]];
    const end=Math.min(radius,tail);
    const straight=radius-height;
    const overlap=[[0,-height],[Math.min(end,straight),-height],...(end>straight?[[end,-radius+end],[end,radius-end]]:[]),
      [Math.min(end,straight),height],[0,height]];
    const one=area(overlap);
    const box=[-radius-1,-radius-1,radius+1,radius+1];
    const marks=[dot([0,0],"ㅇ")];
    return item("모눈 한 칸의 가로와 세로는 각각 1cm입니다. 화살표를 점 ㅇ에 대해 점대칭 이동했을 때, 옮기기 전의 화살표와 겹치는 부분의 넓이를 구하세요.",
      draw(box,[body(source,"source")],marks,true),`${2*one}cm²`,[
        "반 바퀴 돌리면 화살표의 머리와 꼬리가 반대쪽으로 갑니다. ㅇ의 왼쪽과 오른쪽에 생긴 겹침은 서로 합동입니다.",
        `한쪽은 꼬리의 폭 ${2*height}cm와 머리의 사선이 만나는 곳부터 좁아집니다. 정답 그림의 한쪽을 직사각형과 사다리꼴 또는 삼각형으로 나누어 더하면 ${one}cm²입니다.`,
        `양쪽을 더하면 ${one} × 2 = ${2*one}cm²입니다.`
      ],draw(box,[body(overlap,"overlap","#ccc"),body(reflect(overlap,[0,0]),"overlap","#ccc"),
        body(source,"source"),{...body(reflect(source,[0,0]),"turned"),dash:"4 2"}],marks,true));
  }

  add("e7-mission-2",arrowArea,[4,4,1],[6,5,3]);

  function axesOverlap(rows,o,axis,w,h,unit) {
    const cells=cellsFromRows(rows,1,1);
    const reflected=cells.map(([x,y])=>[2*axis-x-1,y]);
    const turned=cells.map(([x,y])=>[2*o[0]-x-1,2*o[1]-y-1]);
    const known=new Set(reflected.map(p=>p.join(",")));
    const common=turned.filter(p=>known.has(p.join(",")));
    const axisLine=line([[axis,0],[axis,h]],"axis","4 2");
    const marks=[dot(o,"ㅇ","R"),text([axis,0],"가")];
    return item(`모눈 한 칸의 넓이는 ${unit}cm²입니다. 굵은 도형을 직선 가에 대하여 선대칭한 도형과 점 ㅇ에 대하여 점대칭한 도형을 각각 그립니다. 새로 그린 두 도형의 겹친 부분의 넓이는 얼마입니까?`,
      draw([0,0,w,h],[...outline(cells),axisLine],marks,true),`${common.length*unit}cm²`,[
        "선을 기준으로 옮길 때는 같은 가로줄에서 반대편 대칭점을 찾습니다. 점을 기준으로 옮길 때는 가로와 세로 방향을 모두 반대로 옮깁니다.",
        `두 도형 모두에 들어가는 모눈이 ${common.length}칸입니다. 따라서 넓이는 ${common.length} × ${unit} = ${common.length*unit}cm²입니다.`
      ],draw([0,0,w,h],[...common.map(([x,y])=>body(rect(x,y,x+1,y+1),"overlap","#ccc")),
        ...outline(reflected).map(s=>({...s,role:"reflected",dash:"4 2"})),...outline(turned).map(s=>({...s,role:"turned"})),axisLine],marks,true));
  }

  add("e8-example-8-3-original",axesOverlap,
    [["010","111","011"],[3,3],3,7,7,1],
    [["0111","0110","1110","0100"],[4.5,3],4,9,7,2]);

  function triangleOverlap(shape,o,axis,w,h) {
    const mirror=shape.map(([x,y])=>[2*axis-x,y]).reverse();
    const turn=reflect(shape,o);
    const raw=intersection(mirror,turn);
    const overlap=raw.filter((p,i,a)=>Math.abs(cross(a[(i+a.length-1)%a.length],p,a[(i+1)%a.length]))>1e-7);
    const axisLine=line([[axis,0],[axis,h]],"axis","4 2");
    const marks=[dot(o,"ㅈ","R"),text([axis,0],"ㅅ"),text([axis,h],"ㅇ","D"),...shape.map((p,i)=>dot(p,names[i],"U","vertex"))];
    const korean={3:"삼각형",4:"사각형",5:"오각형",6:"육각형"};
    return item("삼각형 ㄱㄴㄷ을 직선 ㅅㅇ에 대하여 선대칭한 삼각형과 점 ㅈ에 대하여 점대칭한 삼각형을 각각 그립니다. 두 삼각형의 겹친 부분은 몇 각형입니까?",
      draw([0,0,w,h],[body(shape,"source"),axisLine],marks,true),korean[overlap.length],[
        "각 꼭짓점에서 대칭축까지의 거리만큼 축의 반대쪽에 대응점을 찍어 선대칭 삼각형을 그립니다.",
        "각 꼭짓점에서 ㅈ까지의 거리만큼 ㅈ의 반대쪽에 대응점을 찍어 점대칭 삼각형을 그립니다.",
        `겹친 부분의 테두리를 따라가며 꺾이는 꼭짓점을 세면 ${overlap.length}개이므로 ${korean[overlap.length]}입니다.`
      ],draw([0,0,w,h],[body(overlap,"overlap","#ccc"),{...body(mirror,"reflected"),dash:"4 2"},body(turn,"turned"),axisLine],marks,true));
  }

  add("practice-101-original",triangleOverlap,
    [[[2,2],[5,2],[3,5]],[5,3.5],5,9,7],
    [[[1,1],[6,2],[4,6]],[5.5,3.5],5,11,7]);

  function halfAngles(angle,hard) {
    const a=5;
    const b=a*Math.tan(angle*Math.PI/180);
    const p=[[-b,-a],[-a,b],[-a,a],[b,a],[a,-b],[a,-a]];
    const o=[0,0];
    const marks=[dot(o,"ㅇ","U"),...p.map((point,i)=>dot(point,["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ"][i],i===0||i===5?"U":"D","vertex"))];
    const paths=[body(p,"source"),line([p[0],p[3]],"axis","3 2"),line([p[1],p[4]],"axis","3 2"),line([p[2],p[5]],"axis","3 2")];
    const question=hard?"각 ㅇㄴㄷ, 각 ㅇㄱㅂ, 각 ㅇㅂㄱ의 크기를 모두 더하세요.":`각 ㅇㄴㄷ이 ${90+angle}°일 때, 각 ㅇㄱㅂ의 크기는 얼마입니까?`;
    return item(`그림은 점 ㅇ이 중심인 점대칭도형입니다. 선분 ㄱㅇ과 ㅁㅇ은 서로 수직이고 길이가 같습니다. ㄱㅂ은 가로이고 ㄴㄷ은 세로입니다. ${hard?"ㄷㅂ은 가로선과 45°를 이룹니다. ":""}${question}`,
      draw([-6,-6,6,6],paths,marks,false,hard?83:105),hard?"225°":`${90-angle}°`,[
        "ㄴ과 ㅁ은 서로 대응하므로 ㄱㅇ에 수직인 ㅁㅇ과 ㄴㅇ은 한 직선에 있습니다.",
        "ㄴㅇ이 가로 방향에서 위쪽으로 기운 각과 ㄱㅇ이 세로 방향에서 오른쪽으로 기운 각의 크기는 같습니다. 그 크기를 가라고 하면 각 ㅇㄴㄷ은 90° + 가, 각 ㅇㄱㅂ은 90° − 가입니다.",
        hard?"두 각을 더하면 180°입니다. 여기에 각 ㅇㅂㄱ의 45°를 더하면 225°입니다.":`두 각을 더하면 180°이므로 각 ㅇㄱㅂ은 180° − ${90+angle}° = ${90-angle}°입니다.`
      ]);
  }

  add("practice-100-original",halfAngles,[20,false],[27,true]);

  function joinedPerimeter(a,b,d,rhombus) {
    const sx=0.6*b,sy=0.8*b;
    const p=[[0,0],[a,0],[a+sx,-sy],[sx,-sy]];
    const o=[a-d,0];
    const shared=2*Math.min(a-d,d);
    const perimeter=4*(a+b)-2*shared;
    const marks=[dot(o,"ㅇ","U"),text([a/2+sx,-sy],`${a}cm`),text([sx/2,-sy/2],`${b}cm`,"L"),text([a-d/2,0],`${d}cm`,"D")];
    return item(`점 ㅇ을 중심으로 그림의 ${rhombus?"마름모":"평행사변형"}을 반 바퀴 돌립니다. 처음 도형과 옮긴 도형을 붙인 전체 도형의 둘레는 얼마입니까? ㅇ과 같은 변의 오른쪽 끝 사이의 거리는 ${d}cm입니다.`,
      draw([-1,-sy,a+sx+1,2],[body(p,"source")],marks),`${perimeter}cm`,[
        `대칭으로 옮기면 ㅇ에서 변의 왼쪽 끝까지 ${a-d}cm, 오른쪽 끝까지 ${d}cm인 길이가 서로 바뀝니다.`,
        `겹치는 변은 ㅇ 양옆에 짧은 쪽인 ${Math.min(a-d,d)}cm씩, 모두 ${shared}cm입니다.`,
        `두 도형의 둘레를 더한 ${4*(a+b)}cm에서 공통 부분을 두 번 빼면 ${4*(a+b)} − ${shared} × 2 = ${perimeter}cm입니다.`
      ]);
  }

  add("practice-102-original",joinedPerimeter,[20,13,4,false],[31,18,19,false]);
  add("practice-103-original",joinedPerimeter,[12,12,3,true],[23,23,15,true]);

  function tornRectangle(tilt,scale) {
    const o=[8,4];
    const boxes=[rect(1,2,6,6),rect(10,2,15,6)];
    const lineY=x=>4+tilt*(x-8);
    const pieces=boxes.map(p=>[ [p[0][0],lineY(p[0][0])],[p[1][0],lineY(p[1][0])],p[2],p[3] ]);
    const portions=[6-lineY(6),6-lineY(10)].map(n=>tidy(n*scale));
    const width=5*scale, height=sum(portions), ans=2*(width+height);
    const marks=[dot(o,"ㅇ","U"),text([3.5,6],"가","D"),text([15.15,5.85],"나","R"),
      text(mid(pieces[0][1],pieces[0][2]),`${portions[0]}cm`,"L"),text(mid(pieces[1][0],pieces[1][3]),`${portions[1]}cm`,"R"),text([12.5,6],`${width}cm`,"D")];
    const dotted=line([[0,lineY(0)],[16,lineY(16)]],"tear","3 2");
    return item("점 ㅇ을 중심으로 서로 점대칭인 두 직사각형 가와 나가 그려진 종이가 점선을 따라 찢어졌습니다. 찢어지기 전 직사각형 가의 둘레는 몇 cm입니까?",
      draw([0,1,16,7],[...pieces.map(p=>body(p,"visible","#f0f0f0")),dotted],marks),`${ans}cm`,[
        `두 직사각형은 합동이므로 가로 길이는 나와 같은 ${width}cm입니다.`,
        `가의 오른쪽 변에서 없어진 부분을 반 바퀴 돌리면 나의 왼쪽에 표시된 부분이 됩니다. 따라서 가의 세로 길이는 ${portions[0]} + ${portions[1]} = ${height}cm입니다.`,
        `둘레는 (${width} + ${height}) × 2 = ${ans}cm입니다.`
      ],draw([0,1,16,7],[...boxes.map(p=>({...body(p,"recovered"),dash:"3 2"})),...pieces.map(p=>body(p,"visible","#ededed")),dotted],marks));
  }

  add("practice-104-original",tornRectangle,[0,1],[.25,2]);

  function hexagon(s) {
    return Array.from({length:6},(_,i)=>[s*Math.cos(i*Math.PI/3),s*Math.sin(i*Math.PI/3)]);
  }

  function hexDifference(side,a,b) {
    const outer=hexagon(side);
    const vx=-a, hy=-b;
    const shadings=[intersection(outer,rect(-side-1,-side-1,vx,hy)),intersection(outer,rect(vx,hy,side+1,side+1))];
    const marks=[dot([0,0],"ㅇ","U"),text([vx/2,0],`${a}cm`,"D"),text([vx,hy/2],`${b}cm`,"L")];
    const setup=[...shadings.map(p=>body(p,"shaded","#ddd")),body(outer,"hexagon"),
      line([[vx,-side*Math.sqrt(3)/2],[vx,side*Math.sqrt(3)/2]],"cut"),
      line([[-side,0],[side,0]],"centerline","4 2")];
    return item(`한 변이 ${side}cm인 정육각형입니다. 대칭의 중심 ㅇ에서 왼쪽으로 ${a}cm 떨어진 세로선, 위로 ${b}cm 떨어진 가로선을 긋고 서로 마주 보는 두 부분을 그림처럼 칠했습니다. 색칠한 부분과 색칠하지 않은 부분의 넓이 차는 얼마입니까?`,
      draw([-side-1,-side-1,side+1,side+1],setup,marks),`${4*a*b}cm²`,[
        "세로선을 ㅇ을 지나는 자리까지 옮겨 생각하면 왼쪽과 오른쪽이 서로 선대칭입니다. 색칠한 부분과 색칠하지 않은 부분의 넓이가 같습니다.",
        `세로선을 왼쪽으로 ${a}cm 옮기면 두 세로선 사이에서 색이 서로 바뀝니다. 가로선 위아래에서 서로 짝이 되지 않는 부분은 가로 ${a}cm, 세로 ${2*b}cm인 직사각형 하나입니다.`,
        `그 넓이 ${2*a*b}cm²만큼 한쪽은 늘고 다른 쪽은 줄므로 두 넓이의 차는 ${4*a*b}cm²입니다.`
      ]);
  }

  add("practice-110-original",hexDifference,[8,1,2],[12,3,4]);

  function rotateHex(shift,swap) {
    const raw=Array.from({length:6},(_,i)=>[5*Math.sin(i*Math.PI/3),-5*Math.cos(i*Math.PI/3)]);
    const named=i=>(i+shift)%6;
    const point=i=>raw[named(i)];
    const mark=i=>hexLetters[named(i)];
    const pivot=point(4);
    const first=swap?[5,0]:[3,6];
    const second=swap?[6,2]:[6,5];
    const vertex=i=>i===6?[0,0]:point(i);
    const letter=i=>i===6?"ㅇ":mark(i);
    const source=[pivot,...first.map(vertex)], target=[pivot,...second.map(vertex)];
    const a=Math.atan2(source[1][1]-pivot[1],source[1][0]-pivot[0]);
    const b=Math.atan2(target[1][1]-pivot[1],target[1][0]-pivot[0]);
    const angle=tidy(degrees(b-a-Math.PI));
    const src=mark(4)+first.map(letter).join("");
    const dst=mark(4)+second.map(letter).join("");
    const labels=[...raw.map((p,i)=>dot(p,hexLetters[i],p[1]>0?"D":"U","vertex")),dot([0,0],"ㅇ")];
    return item(`정육각형과 그 중심 ㅇ입니다. 색칠한 삼각형 ${src}을 점 ${mark(4)}을 중심으로 먼저 점대칭 이동합니다. 이동한 뒤 다시 점 ${mark(4)}을 중심으로 시계 방향으로 몇 도 회전하면 삼각형 ${dst}과 겹칩니까?`,
      draw([-6,-6,6,6],[body(raw,"hexagon"),body(source,"source","#ccc"),{...body(target,"target"),dash:"4 2"}],labels),`시계방향 ${angle}°`,[
        "정육각형을 중심에서 꼭짓점까지 이으면 정삼각형 6개가 생깁니다. 각 정삼각형의 각은 60°입니다.",
        `회전의 중심에서 서로 대응하는 두 변을 비교합니다. 점대칭 이동 전의 두 변이 이루는 작은 각은 60°이며, 출발 삼각형을 반 바퀴 돌면 이어 시계 방향으로 ${angle}° 더 돌아야 두 변이 겹칩니다.`,
        "중심에서 나가는 다른 변도 같은 방향으로 옮겨지므로 두 삼각형 전체가 겹칩니다."
      ]);
  }

  add("practice-112-original",rotateHex,[1,false],[3,true]);

  function star(hard,given) {
    const a=[[-4,3],[0,-3.928203230275509],[4,3]];
    const o=[0,(3+3-3.928203230275509)/3];
    const b=reflect(a,o);
    const inside=intersection(a,b);
    const value=hard?given*2:given*2/3;
    const textInfo=hard?`그 삼각형에서 옮긴 도형과 겹치지 않는 부분의 넓이가 ${given}cm²입니다.`:
      `정삼각형의 넓이는 ${given}cm²입니다.`;
    return item(`정삼각형의 세 꼭짓점에서 거리가 같은 점 ㅇ을 대칭의 중심으로 정삼각형을 옮겼습니다. ${textInfo}두 삼각형이 겹치는 넓이는 얼마입니까?`,
      draw([-5,-5,5,6],[body(a,"source")],[dot(o,"ㅇ")]),`${value}cm²`,[
        "중심 ㅇ은 세 중선을 2:1로 나누는 점입니다. 두 삼각형의 대응하는 변은 서로 평행합니다.",
        "겹치지 않는 부분 중 원래 삼각형의 세 꼭짓점에 있는 작은 정삼각형은 높이가 처음 높이의 1/3입니다. 따라서 넓이는 각각 처음 넓이의 1/9입니다.",
        hard?`겹치지 않는 부분 세 곳이 원래 넓이의 1/3이므로, 겹치는 넓이는 그 두 배인 ${given} × 2 = ${value}cm²입니다.`:
          `겹치는 넓이는 전체의 1 − 3/9 = 2/3이므로 ${given} × 2/3 = ${value}cm²입니다.`
      ],draw([-5,-5,5,6],[body(inside,"overlap","#ccc"),body(a,"source"),{...body(b,"turned"),dash:"3 2"}],[dot(o,"ㅇ")]));
  }

  add("practice-115-original",star,[false,54],[true,33]);
})(typeof window !== "undefined" ? window : globalThis);
