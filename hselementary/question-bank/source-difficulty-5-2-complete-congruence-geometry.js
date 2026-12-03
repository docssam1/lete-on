// 원문 한 문항 유형의 쉬움·어려움. 5-2 심화 합동과 대칭의 검산 가능한 도형 모델.
(function (root) {
  "use strict";

  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const P = ([x,y]) => `${Number(x.toFixed(3))},${Number(y.toFixed(3))}`;
  const sub = (a,b) => a.map((x,i)=>x-b[i]);
  const cross = ([x,y],[u,v]) => x*v-y*u;
  const dot = ([x,y],[u,v]) => x*u+y*v;
  const dist = (a,b) => Math.hypot(...sub(a,b));
  const radians = x=>x*Math.PI/180;
  const mix = (a,b,t) => a.map((x,i)=>x+(b[i]-x)*t);
  const ray = ([x,y],s,d) => [x+s*Math.cos(radians(d)),y+s*Math.sin(radians(d))];
  const angle = (a,b,c) => Math.acos(Math.max(-1,Math.min(1,dot(sub(a,b),sub(c,b))/(dist(a,b)*dist(c,b)))))*180/Math.PI;
  const intersect = (a,b,c,d) => mix(a,b,cross(sub(c,a),sub(d,c))/cross(sub(b,a),sub(d,c)));
  const reflect = (p,a,b) => mix(p,mix(a,b,dot(sub(p,a),sub(b,a))/dot(sub(b,a),sub(b,a))),2);
  const line = (a,b,dash=false) => `<path d="M${P(a)} L${P(b)}" fill="none" stroke="#262626" stroke-width="${dash?.9:1.4}"${dash?' stroke-dasharray="4 3"':""}/>`;
  const polygon = (pts,paint="none") => `<polygon points="${pts.map(P).join(" ")}" fill="${paint}" stroke="#262626" stroke-width="1.4"/>`;
  const label = ([x,y],s) => `<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" text-anchor="middle">${s}</text>`;
  const dotMark = ([x,y]) => `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="2"/>`;
  const right = ([x,y],sx,sy) => line([x+7*sx,y],[x+7*sx,y+7*sy])+line([x+7*sx,y+7*sy],[x,y+7*sy]);
  const colors=["#b8b8b8","#d5d5d5","#eee","#a9a9a9","#c8c8c8","#e3e3e3"];

  function arc(vertex,first,second,r) {
    const dir=p=>Math.atan2(p[1]-vertex[1],p[0]-vertex[0])*180/Math.PI;
    const a=dir(first),b=dir(second),sweep=(b-a+360)%360<180?1:0;
    return `<path d="M${P(ray(vertex,r,a))} A${r} ${r} 0 0 ${sweep} ${P(ray(vertex,r,b))}" fill="none" stroke="#494949" stroke-width="1"/>`;
  }

  function svg(key,title,w,h,body,shown=220) {
    const width=Math.min(shown,Math.floor(w*182/h));
    return `<svg xmlns="http://www.w3.org/2000/svg" data-complete-figure="${key}" width="${width}" height="${Math.ceil(h*width/w)}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}" style="display:block;margin:3px auto;max-width:100%;height:auto"><g fill="#262626" font-size="13" font-family="inherit">${body}</g></svg>`;
  }

  const names=(points,offsets)=>Object.entries(points).map(([k,[x,y]])=>label([x+offsets[k][0],y+offsets[k][1]],k)).join("");
  function item(prompt,figure,answer,steps,proof="") {
    return {
      prompt:`<div data-four-up-balanced><p>${prompt}</p>${figure}</div>`,
      solution:`<ol>${steps.map(step=>`<li>${step}</li>`).join("")}</ol>`,
      answer,
      ...(proof?{answerVisual:proof,answerVisualStatus:"verified-reconstruction"}:{})
    };
  }
  function add(id,easy,hard) {
    pools[`5-2-u3-${id}`]={easy:[easy],hard:[hard]};
  }

  function dodecagon(radius,hard) {
    const o=[119,82], corners=Array.from({length:12},(_,i)=>ray(o,63,-73+i*30));
    const [a,b]=corners;
    const u=sub(a,o);
    const foot=mix(o,a,dot(sub(b,o),u)/dot(u,u));
    const draw=proof=>svg(proof?"dodecagon-proof":"dodecagon","정십이각형에서 중심 O와 이웃한 꼭짓점 A, B",238,163,
      (proof?polygon([o,a,b],"#d4d4d4")+line(b,foot,true)+label([foot[0]-8,foot[1]+4],"H"): "")+polygon(corners)+
      line(o,a)+line(o,b)+dotMark(o)+label([o[0]-9,o[1]+10],"O")+label([a[0]+7,a[1]-6],"A")+label([b[0]+9,b[1]-3],"B"));
    const area=3*radius*radius;
    const given=hard?`직선 OA에서 꼭짓점 B까지의 거리는 ${radius/2} cm`:`OA는 ${radius} cm`;
    return item(`정십이각형의 중심은 O이고 A, B는 이웃한 꼭짓점입니다. ${given}입니다. 정십이각형의 넓이를 구하세요.`,
      draw(false),`${area}cm²`,[
        "중심에서 각 꼭짓점을 이으면 합동인 삼각형이 12개 생깁니다. ∠AOB는 360°÷12=30°입니다.",
        hard?`B에서 OA에 내린 수선의 길이는 30°의 맞은편에 있고 빗변 OB의 절반입니다. 따라서 OB=OA=${radius/2}×2=${radius} (cm)입니다.`
          :`B에서 OA에 내린 수선은 30° 맞은편이므로 빗변 OB의 절반인 ${radius}÷2=${radius/2} (cm)입니다.`,
        `정십이각형의 넓이는 ${radius}×${radius/2}÷2×12=${area} (cm²)입니다.`
      ],draw(true));
  }
  add("practice-53-clarified-similar",dodecagon(10,false),dodecagon(14,true));

  function equilateralLength(first,gap,hard) {
    const scale=169/(first+gap), n=[37,105],l=[37+first*scale,105],d=[206,105];
    const g=ray(n,first*scale,-60);
    // ㄱ을 중심으로 같은 방향으로 60° 돌리면 ㄴ은 ㄹ로, ㅁ은 ㄷ으로 옮겨진다.
    const actual=ray(g,dist(g,d),Math.atan2(d[1]-g[1],d[0]-g[0])*180/Math.PI+60);
    const points={"ㄱ":g,"ㄴ":n,"ㄹ":l,"ㄷ":d,"ㅁ":actual};
    const draw=proof=>svg(proof?"equilateral-length-proof":"equilateral-length","정삼각형 두 개와 일직선 위의 점 ㄴ, ㄹ, ㄷ",253,222,
      polygon([g,n,l])+polygon([g,actual,d])+line(n,actual)+line(l,d)+
      (proof?arc(g,n,l,12)+arc(g,actual,d,18):"")+
      names(points,{"ㄱ":[-11,-4],"ㄴ":[-10,11],"ㄹ":[0,15],"ㄷ":[10,10],"ㅁ":[7,-6]}));
    const answer=first+gap;
    return item(`△ㄱㄴㄹ과 △ㄱㅁㄷ은 정삼각형입니다. ㄴ, ㄹ, ㄷ은 차례로 한 직선 위에 있습니다. ${hard?`△ㄱㄴㄹ의 둘레는 ${3*first} cm`:`ㄱㄹ은 ${first} cm`}이고 ㄴㅁ은 ${gap} cm입니다. ㄴㄷ의 길이를 구하세요.`,
      draw(false),`${answer}cm`,[
        ...(hard?[`정삼각형의 한 변은 ${3*first}÷3=${first} (cm)입니다.`]:[]),
        `ㄱ을 중심으로 60° 돌리면 ㄴ은 ㄹ로, ㅁ은 ㄷ으로 옮겨지므로 ㄹㄷ=ㄴㅁ=${gap} cm입니다.`,
        `ㄴㄹ=ㄱㄹ=${first} cm이므로 ㄴㄷ=${first}+${gap}=${answer} (cm)입니다.`
      ],draw(true));
  }
  add("practice-54-clarified-similar",equilateralLength(5,8,false),equilateralLength(7,10,true));

  function trapezoid(total,top,bottom,height,hard) {
    const scale=205/total,x=30,y=37,h=height*scale;
    const a=[x,y],b=[x+205,y],c=[x+205,y+h],d=[x,y+h];
    const r=[x+top*scale,y],s=[x+bottom*scale,y+h],u=[b[0]-bottom*scale,y],v=[b[0]-top*scale,y+h];
    const segment=Math.hypot(bottom-top,height), overlap=top+bottom-total, answer=2*(overlap+segment);
    const draw=proof=>svg(proof?"trapezoid-overlap-proof":"trapezoid-overlap","합동 사다리꼴의 회색 겹침",265,Math.max(154,Math.ceil(y+h+28)),
      polygon([u,r,s,v],"#ccc")+polygon([a,b,c,d])+line(r,s)+line(u,v)+
      label([131,20],`${total} cm`)+(proof?label([131,y+h+18],`겹친 밑변 ${overlap} cm`):""));
    return item(`합동인 두 사다리꼴 중 하나를 180° 돌려 겹쳐 가로 ${total} cm인 직사각형을 만들었습니다. 왼쪽 사다리꼴의 윗변은 ${top} cm, ${hard?`아랫변은 윗변보다 ${bottom-top} cm 깁니다`:`아랫변은 ${bottom} cm입니다`}. 기울어진 변은 ${segment} cm입니다. 회색 부분의 둘레를 구하세요.`,
      draw(false),`${answer}cm`,[
        ...(hard?[`왼쪽 사다리꼴의 아랫변은 ${top}+${bottom-top}=${bottom} (cm)입니다.`]:[]),
        `오른쪽 사다리꼴의 윗변과 아랫변 길이는 왼쪽 것의 아랫변과 윗변 길이와 각각 같습니다. 겹친 위와 아래는 각각 ${top}+${bottom}−${total}=${overlap} (cm)입니다.`,
        `색칠한 부분의 기울어진 두 변은 각각 ${segment} cm이므로 둘레는 ${overlap}×2+${segment}×2=${answer} (cm)입니다.`
      ],draw(true));
  }
  add("practice-39-clarified-similar",trapezoid(16,9,12,4,false),trapezoid(22,12,17,12,true));

  const tilings=[
    [["ABCD","ABCD","ABCD"],["AABB","CADB","CCDD"]],
    [["ABCDEF","ABCDEF","ABCDEF","ABCDEF"],["AABBCC","AABBCC","DDEEFF","DDEEFF"],["AAABBB","CCABDD","CEEEFD","CEFFFD"]]
  ];
  function cutGrid(w,h,rows=[]) {
    const s=22,ox=(244-s*w)/2,oy=11;
    let body="";
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const px=ox+x*s,py=oy+y*s,current=rows[y]?.[x], paint=current?colors[current.charCodeAt(0)-65]:"#fff";
      if(current)body+=`<rect x="${px}" y="${py}" width="${s}" height="${s}" fill="${paint}"/>`;
      if(x<w-1)body+=line([px+s,py],[px+s,py+s],!current||current===rows[y][x+1]);
      if(y<h-1)body+=line([px,py+s],[px+s,py+s],!current||current===rows[y+1][x]);
    }
    body+=polygon([[ox,oy],[ox+w*s,oy],[ox+w*s,oy+h*s],[ox,oy+h*s]]);
    return svg(rows.length?"grid-cut-proof":"grid-cut",`${w}칸 곱하기 ${h}칸 모눈${rows.length?", 합동 조각끼리 구분":""}`,244,h*s+22,body,208);
  }

  function cut(hard) {
    const [w,h,count,examples]=hard?[6,4,6,tilings[1]]:[4,3,4,tilings[0]];
    return item(`모눈선을 따라 직사각형을 ${count}조각으로 나누되 조각들이 모두 합동이 되게 하세요. 조각의 모양이 서로 다른 나누기 방법을 ${examples.length}가지 그리세요.`,
      cutGrid(w,h),`${examples.length}가지`,[
        `모눈은 ${w*h}칸이고 조각은 ${count}개이므로 한 조각은 ${w*h/count}칸으로 이루어집니다.`,
        hard?"예를 들어 각 조각이 막대 모양, 정사각형 모양, ㄴ자 모양이 되게 나눕니다. 한 그림 안의 조각들은 돌리거나 뒤집어 포갤 수 있습니다."
          :"예를 들어 세 칸을 한 줄로 이은 모양과, 세 칸을 ㄴ자로 이은 모양으로 각각 나눌 수 있습니다."
      ],`<div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:center">${examples.map(row=>cutGrid(w,h,row)).join("")}</div>`);
  }
  add("t2-3",cut(false),cut(true));

  function squareFold(which) {
    const g=[40,28], n=[40,168], d=[180,168], r=[180,28], p=[180-70*Math.sqrt(3),98];
    const u=intersect(g,n,r,mix(g,p,.5)), v=intersect(g,n,d,mix(n,p,.5));
    const namesText=names({"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"P":p,"U":u,"V":v},{"ㄱ":[-10,-3],"ㄴ":[-8,11],"ㄷ":[10,10],"ㄹ":[10,-3],"P":[8,12],"U":[-10,0],"V":[-10,5]});
    const marks=[[r,g,u,15],[u,g,r,15],[p,r,d,13],[u,v,p,13]][which];
    const picture=svg("square-fold","두 왼쪽 꼭짓점을 같은 점 P에 놓도록 접은 정사각형",225,190,
      line(g,r,true)+line(g,n,true)+line(n,d,true)+line(r,d)+polygon([u,r,p],"#dedede")+polygon([v,d,p],"#dedede")+arc(...marks)+namesText);
    const targets=["ㄱㄹU","ㄱUㄹ","ㄹPㄷ","VUP"], values=[15,75,60,30];
    return item(`정사각형 ㄱㄴㄷㄹ을 두 번 접어 ㄱ과 ㄴ을 같은 점 P로 옮겼습니다. 접는 선은 ㄹU와 ㄷV입니다. ∠${targets[which]}의 크기를 구하세요.`,picture,`${values[which]}°`,[
      "접어도 길이가 같으므로 ㄹP=ㄹㄱ, ㄷP=ㄷㄴ입니다. 모두 정사각형 한 변과 같아서 삼각형 ㄹPㄷ은 정삼각형입니다.",
      ...(
       which===2?["따라서 ∠ㄹPㄷ=60°입니다."]:
       which===0?["∠ㄱㄹP는 직각에서 60°를 뺀 30°입니다. 접는 선 ㄹU가 그 각을 반으로 나누므로 ∠ㄱㄹU=15°입니다."]:
       which===1?["∠ㄱㄹP=90°−60°=30°이고 접는 선 ㄹU는 이를 반으로 나눕니다. 따라서 직각삼각형 ㄱㄹU에서 ∠ㄱUㄹ=90°−15°=75°입니다."]:
       ["접은 뒤의 ㄹUP는 원래 ㄹUㄱ과 같아 75°입니다. 점 U에서 일직선인 ㄱUV 사이가 180°이므로 ∠VUP=180°−75°−75°=30°입니다."]
      )
    ]);
  }
  add("t3",squareFold(0),squareFold(3));
  add("practice-46-original",squareFold(1),squareFold(2));

  function overlapSquare(small,big,turn,hard) {
    const center=[126,98], sides=big/small;
    const scale=Math.min(104,108/sides);
    const a=[center[0]-scale/2,center[1]-scale/2],b=[center[0]+scale/2,a[1]],c=[b[0],center[1]+scale/2],d=[a[0],c[1]];
    const e=ray(center,scale*sides,turn),f=ray(center,scale*sides,turn+90),g=[e[0]+f[0]-center[0],e[1]+f[1]-center[1]];
    const inner=[a,b,c,d],outer=[center,e,g,f];
    const signed=(p,q,v)=>cross(sub(q,p),sub(v,p));
    const clipped=outer.reduce((pts,start,i)=>{
      const end=outer[(i+1)%4];
      return pts.flatMap((now,j)=>{
        const prev=pts[(j+pts.length-1)%pts.length];
        const n=signed(start,end,now)>=0,p=signed(start,end,prev)>=0;
        return [...(p!==n?[intersect(prev,now,start,end)]:[]),...(n?[now]:[])];
      });
    },inner);
    const draw=proof=>svg(proof?"centered-overlap-proof":"centered-overlap","정사각형의 중심과 다른 정사각형의 한 꼭짓점이 일치함",276,258,
      (proof?polygon(clipped,"#c6c6c6"):"")+
      polygon(inner)+polygon(outer)+dotMark(center)+label([center[0]+7,center[1]+11],"O"));
    const area=small*small/4;
    return item(`한 정사각형의 한 꼭짓점 O는 다른 정사각형의 중심입니다. ${hard ? `중심이 O인 정사각형에서 겹치지 않은 부분의 넓이는 ${area*3} cm²` : `중심이 O인 정사각형의 한 변은 ${small} cm`}입니다. ${big===small ? "두 정사각형은 합동입니다." : "꼭짓점이 O인 정사각형이 더 큽니다."} 겹친 넓이를 구하세요.`,
      draw(false),`${area}cm²`,[
        "O에서 겹치는 두 변은 서로 수직입니다. O를 중심으로 직각 모양을 90°씩 돌리면 중심이 O인 정사각형을 넓이가 같은 네 부분으로 나눕니다.",
        "꼭짓점이 O인 정사각형의 한 변은 중심에서 작은 정사각형의 가장 먼 점까지의 길이보다 깁니다. 그래서 네 부분 중 하나가 온전히 겹칩니다.",
        hard?`겹치지 않은 부분은 같은 넓이 세 개입니다. 따라서 겹친 넓이는 ${area*3}÷3=${area} (cm²)입니다.`
          :`겹친 넓이는 ${small}×${small}÷4=${area} (cm²)입니다.`
      ],draw(true));
  }
  add("e3-mission-2-original",overlapSquare(8,12,77,false),overlapSquare(14,20,64,true));
  add("e3-example-1-original",overlapSquare(10,10,74,false),overlapSquare(12,12,70,true));

  function sideSquares(side, hard) {
    const o=[38,139],a=[120,139],b=[120,57],c=[38,57];
    const d=ray(o,82,-60),e=ray(o,82,30),f=[d[0]+e[0]-o[0],d[1]+e[1]-o[1]];
    const options={"ㄷ":o,"ㄴ":a,"ㄱ":d};
    const picture=proof=>svg(proof?"two-square-segment-proof":"two-square-segment","공통 꼭짓점 ㄷ을 가진 두 합동 정사각형",178,203,
      polygon([o,a,b,c])+polygon([o,d,f,e])+line(d,a, !proof)+arc(o,d,a,17)+names(options,{"ㄷ":[-12,4],"ㄴ":[-1,17],"ㄱ":[-6,-9]}));
    return item(`두 합동 정사각형이 꼭짓점 ㄷ을 공유합니다. 그림에서 ∠ㄱㄷㄴ은 60°이고, ${hard?`한 정사각형의 둘레는 ${4*side} cm`:`각 정사각형의 한 변은 ${side} cm`}입니다. ㄱㄴ의 길이를 구하세요.`,
      picture(false),`${side}cm`,[
        ...(hard?[`한 변은 둘레를 4로 나눈 ${4*side}÷4=${side} (cm)입니다.`]:[]),
        `ㄷㄱ과 ㄷㄴ은 각각 두 정사각형의 한 변이므로 모두 ${side} cm입니다. ∠ㄱㄷㄴ이 60°라서 다른 두 각도 (180°−60°)÷2=60°입니다.`,
        `삼각형 ㄱㄷㄴ은 정삼각형이므로 ㄱㄴ=${side} cm입니다.`
      ],picture(true));
  }
  add("e3-example-2-original",sideSquares(7,false),sideSquares(11,true));

  function rotatedRight(short,hard) {
    const tall=60*Math.sqrt(3);
    const n=[131,136],g=[131,136-tall],d=[191,136],r=ray(n,tall,-150),m=ray(n,60,-60);
    const points={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m};
    const picture=svg("rotated-right-triangle","점 ㄴ을 중심으로 돌린 직각삼각형과 서로 평행한 ㄴㄷ, ㄹㅁ",249,165,
      polygon([n,r,m])+line(n,g,true)+line(g,d,true)+line(n,d,true)+right(n,1,-1)+
      arc(n,g,r,18)+names(points,{"ㄱ":[0,-7],"ㄴ":[-9,15],"ㄷ":[10,9],"ㄹ":[-9,-5],"ㅁ":[8,-9]}));
    const answer=short*2;
    return item(`△ㄱㄴㄷ을 ㄴ을 중심으로 돌려 ㄱ은 ㄹ, ㄷ은 ㅁ으로 옮겼습니다. ∠ㄱㄴㄷ=90°, ∠ㄱㄴㄹ=60°, ㄹㅁ∥ㄴㄷ입니다. ${hard?`ㄴㄷ과 ㄹㅁ의 길이의 합은 ${short*3} cm입니다`:`ㄴㄷ=${short} cm입니다`}. ㄹㅁ의 길이를 구하세요.`,
      picture,`${answer}cm`,[
        "회전으로 ∠ㄹㄴㅁ=90°이고 ㄴㅁ=ㄴㄷ입니다. ㄹㅁ이 ㄴㄷ과 평행하므로 ㄱㄴ과 수직이고, ∠ㄴㄹㅁ=90°−60°=30°입니다.",
        "30°의 맞은편 변 ㄴㅁ은 빗변 ㄹㅁ의 절반이므로 ㄹㅁ=2×ㄴㄷ입니다.",
        hard?`두 선분 길이의 합이 ${short*3} cm이므로 ㄴㄷ=${short*3}÷3=${short} (cm), ㄹㅁ=${answer} cm입니다.`
          :`ㄹㅁ=${short}×2=${answer} (cm)입니다.`
      ]);
  }
  add("practice-33-original",rotatedRight(6,false),rotatedRight(11,true));

  function foldedApex(apex,departure,hard) {
    const baseAngle=(180-apex)/2, direction=baseAngle-180+departure;
    const height=100*Math.tan(radians(baseAngle)), n=[38,190],d=[238,190],g=[138,190-height];
    const t=-Math.sin(radians(direction))/(Math.sin(radians(baseAngle))-Math.sin(radians(direction)));
    const r=mix(n,g,t),m=ray(r,dist(r,g),-direction);
    const mid=mix(g,m,.5), turn=ray(mid,1,Math.atan2(m[1]-g[1],m[0]-g[0])*180/Math.PI+90);
    const b=intersect(g,d,mid,turn);
    const points={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":b};
    const picture=svg("folded-apex","이등변삼각형에서 꼭짓점 ㄱ을 밑변의 ㅁ으로 접은 그림",273,214,
      polygon([r,m,b],"#dedede")+line(n,d)+line(n,r)+line(b,d)+line(r,g,true)+line(g,b,true)+arc(r,n,m,14)+
      names(points,{"ㄱ":[0,11],"ㄴ":[-10,12],"ㄷ":[10,12],"ㄹ":[-10,-4],"ㅁ":[0,16],"ㅂ":[10,-4]}));
    const target=baseAngle+departure-apex;
    return item(`이등변삼각형 ㄱㄴㄷ에서 ㄱㄴ=ㄱㄷ입니다. ㄹㅂ을 따라 접으면 ㄱ이 밑변 위의 ㅁ으로 옮겨집니다. ${hard?`각 ㄱㄴㄷ의 바깥각은 ${180-baseAngle}°`:`∠ㄴㄱㄷ=${apex}°`}이고 ∠ㄴㄹㅁ=${departure}°일 때 ∠ㅂㅁㄷ을 구하세요.`,
      picture,`${target}°`,[
        hard?`안쪽 밑각은 180°−${180-baseAngle}°=${baseAngle}°입니다. 따라서 꼭짓각은 180°−2×${baseAngle}°=${apex}°입니다.`
          :`두 밑각은 각각 (180°−${apex}°)÷2=${baseAngle}°입니다.`,
        `삼각형 ㄴㄹㅁ에서 ∠ㄴㅁㄹ=180°−${baseAngle}°−${departure}°이므로 ∠ㄹㅁㄷ=${baseAngle+departure}°입니다.`,
        `접기 전후의 각이 같아서 ∠ㄹㅁㅂ=${apex}°입니다. 따라서 ∠ㅂㅁㄷ=${baseAngle+departure}°−${apex}°=${target}°입니다.`
      ]);
  }
  add("practice-37-original",foldedApex(60,32,false),foldedApex(56,28,true));

  function crossedRight(turn,hard) {
    const long=107,short=long/Math.tan(radians(turn));
    const d=[213,152],g=[213,152-long],n=[213-short,152],r=[213-long,152],b=[213,152-short];
    const m=intersect(g,n,r,b);
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅂ":b,"ㅁ":m};
    const picture=svg("crossed-right","공통 꼭짓점 ㄷ을 가진 두 합동 직각삼각형",252,176,
      polygon([g,n,d])+polygon([r,b,d])+right(d,-1,-1)+arc(n,d,g,14)+
      names(pts,{"ㄱ":[5,-8],"ㄴ":[-3,15],"ㄷ":[11,12],"ㄹ":[-10,11],"ㅂ":[12,-3],"ㅁ":[-12,-1]}));
    const acute=90-turn,answer=2*turn-90;
    return item(`△ㄱㄴㄷ과 △ㄹㅂㄷ은 합동이고 직각은 모두 ㄷ에 있습니다. 대응점은 ㄱ과 ㄹ, ㄴ과 ㅂ입니다. ${hard?`∠ㄴㄱㄷ=${acute}°`:`∠ㄱㄴㄷ=${turn}°`}일 때 ∠ㄹㅁㄴ을 구하세요.`,picture,`${answer}°`,[
      `직각삼각형 ㄱㄴㄷ의 두 예각은 ${acute}°, ${turn}°입니다. 합동이므로 ∠ㅁㄹㄴ=${acute}°입니다.`,
      `ㄹ, ㄴ, ㄷ은 일직선 위에 있으므로 ∠ㄹㄴㅁ=180°−${turn}°=${180-turn}°입니다.`,
      `따라서 ∠ㄹㅁㄴ=180°−${acute}°−${180-turn}°=${answer}°입니다.`
    ]);
  }
  add("practice-38-original",crossedRight(56,false),crossedRight(66,true));

  function overlapIsosceles(base,hard) {
    const turn=4*base-180, apex=180-2*base, n=[30,151],d=[154,151],g=[92,151-62*Math.tan(radians(base))];
    const r=ray(g,dist(g,d),base+turn),m=ray(g,124,turn),b=intersect(g,r,n,d);
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":b};
    const picture=svg("overlap-isosceles","두 합동 이등변삼각형과 겹치는 부분",253,202,
      polygon([g,n,d])+polygon([r,m,g])+arc(g,r,d,16)+
      names(pts,{"ㄱ":[0,-7],"ㄴ":[-10,10],"ㄷ":[3,17],"ㄹ":[5,14],"ㅁ":[12,3],"ㅂ":[-7,-6]}));
    const target=base-turn;
    return item(`△ㄱㄴㄷ과 △ㄹㅁㄱ은 서로 합동인 이등변삼각형이고 꼭짓각은 각각 ㄱ과 ㄹ에 있습니다. ${hard?`꼭짓각 ㄴㄱㄷ은 ${apex}°`:`밑각 ㄱㄴㄷ은 ${base}°`}이고 ∠ㅂㄱㄷ=${turn}°일 때 ∠ㄹㄷㅂ을 구하세요.`,
      picture,`${target}°`,[
        ...(hard?[`삼각형 ㄱㄴㄷ의 각 밑각은 (180°−${apex}°)÷2=${base}°입니다.`]:[]),
        `합동이므로 ∠ㄱㅁㄷ=${base}°, ∠ㄹㄱㅁ=${base}°입니다. 따라서 ∠ㄷㄱㅁ=${base}°−${turn}°=${target}°입니다.`,
        `삼각형 ㄱㄷㅁ에서 ∠ㄱㄷㅁ=180°−${base}°−${target}°입니다. ㄹ, ㄷ, ㅁ은 일직선이고 ∠ㄱㄷㅂ=${base}°이므로 ∠ㄹㄷㅂ은 ${target}°입니다.`
      ]);
  }
  add("practice-34-original",overlapIsosceles(49,false),overlapIsosceles(54,true));

  function foldDiagonal(height,hard) {
    const n=[37,153],d=[182,153],r=[182,153-145/Math.sqrt(3)],g=[37,r[1]],m=reflect(d,n,r);
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m};
    const picture=svg("rectangle-diagonal","직사각형의 한 꼭짓점을 대각선에 대하여 접은 그림",227,178,
      polygon([n,r,m],"#dedede")+line(g,n,true)+line(g,r,true)+line(r,d,true)+line(d,n,true)+
      (hard?arc(r,n,m,13):arc(n,r,m,16))+names(pts,{"ㄱ":[-10,-4],"ㄴ":[-10,10],"ㄷ":[11,10],"ㄹ":[8,-5],"ㅁ":[-1,-7]}));
    return item(`직사각형 ㄱㄴㄷㄹ을 대각선 ㄴㄹ을 따라 접어 ㄷ을 ㅁ으로 옮깁니다. ${hard?`ㄷㄹ은 ${height} cm이고 ㄴㄹ은 ㄷㄹ의 두 배`:`ㄷㄹ은 ${height} cm, ㄴㄹ은 ${2*height} cm`}입니다. ∠${hard?"ㄴㄹㅁ":"ㄹㄴㅁ"}을 구하세요.`,picture,`${hard?60:30}°`,[
      `직각삼각형 ㄴㄷㄹ에서 ㄷㄹ은 빗변 ㄴㄹ의 절반입니다. 따라서 ㄷㄹ의 맞은편 ∠ㄹㄴㄷ은 30°입니다.`,
      hard?"나머지 예각 ㄴㄹㄷ은 60°입니다. 접으면 ㄹㄷ이 ㄹㅁ과 겹치므로 ∠ㄴㄹㅁ=60°입니다."
        :"접는 선 ㄴㄹ을 기준으로 ㄴㄷ과 ㄴㅁ이 겹치므로 ∠ㄹㄴㅁ=30°입니다."
    ]);
  }
  add("practice-40-original",foldDiagonal(5,false),foldDiagonal(7,true));

  function foldedRectangleArea(k,hard) {
    const g=[28,30],n=[28,83],d=[187,83],r=[187,30],m=[28+159*4/9,83],b=reflect(r,g,d);
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":b};
    const picture=svg("folded-rectangle-area","직사각형의 대각선 ㄱㄷ을 접는 선으로 사용한 그림",235,157,
      polygon([g,d,b],"#dedede")+polygon([g,n,d,r])+line(g,d)+line(g,b)+
      names(pts,{"ㄱ":[-10,-6],"ㄴ":[-9,13],"ㄷ":[11,6],"ㄹ":[10,-6],"ㅁ":[-5,17],"ㅂ":[4,13]}));
    const answer=27*k*k;
    return item(`직사각형 ㄱㄴㄷㄹ을 대각선 ㄱㄷ을 따라 접어 ㄹ을 ㅂ으로 옮겼습니다. ㅁ은 ㄱㅂ과 ㄴㄷ의 교점입니다. ${hard?`△ㅁㅂㄷ의 둘레는 ${12*k} cm이고 ㅂㄷ=${3*k} cm, ㅁㄷ=${5*k} cm`:`ㅁㅂ=${4*k} cm, ㅂㄷ=${3*k} cm, ㅁㄷ=${5*k} cm`}입니다. 직사각형의 넓이는 얼마인가요?`,
      picture,`${answer}cm²`,[
        ...(hard?[`ㅁㅂ=${12*k}−${3*k}−${5*k}=${4*k} (cm)입니다.`]:[]),
        "접어서 대응하는 ㅂㄷ과 ㄹㄷ은 같고, 직사각형에서 ㄹㄷ=ㄱㄴ입니다. 삼각형 ㄱㄴㅁ과 ㄷㅂㅁ은 직각, 맞꼭지각 및 대응하는 변을 이용해 합동입니다.",
        `따라서 ㄴㅁ=ㅂㅁ=${4*k} cm이고 ㄴㄷ=${4*k}+${5*k}=${9*k} (cm)입니다. 넓이는 ${9*k}×${3*k}=${answer} (cm²)입니다.`
      ]);
  }
  add("practice-41-original",foldedRectangleArea(2,false),foldedRectangleArea(3,true));

  function rotatedSquares(turn,hard) {
    const o=[139,136],l=65;
    const a=ray(o,l,180),b=ray(o,l,180+turn),c=ray(o,l,270),d=ray(o,l,270+turn);
    const corner=(u,v)=>[u[0]+v[0]-o[0],u[1]+v[1]-o[1]];
    const pts={"ㄱ":a,"ㄴ":b,"ㄷ":c,"ㄹ":d,"O":o};
    const figure=svg("rotated-squares","공통 꼭짓점 O를 중심으로 포갠 두 합동 정사각형",235,159,
      polygon([o,a,corner(a,c),c])+polygon([o,b,corner(b,d),d])+arc(o,a,b,14)+arc(o,b,c,20)+arc(o,c,d,14)+
      names(pts,{"ㄱ":[-8,12],"ㄴ":[-6,-5],"ㄷ":[-4,-8],"ㄹ":[7,-4],"O":[8,12]}));
    return item(`두 정사각형의 한 꼭짓점이 O에서 만납니다. ㄱOㄷ과 ㄴOㄹ은 직각입니다. ${hard?`∠ㄱOㄴ이 ∠ㄴOㄷ보다 ${2*turn-90}° 클`:"∠ㄱOㄴ이 ∠ㄴOㄷ의 3배일"} 때 ∠ㄷOㄹ을 구하세요.`,
      figure,`${turn}°`,[
        "∠ㄱOㄴ과 ∠ㄴOㄷ의 합은 직각입니다. ∠ㄴOㄷ과 ∠ㄷOㄹ의 합도 직각이므로 ∠ㄱOㄴ=∠ㄷOㄹ입니다.",
        hard?`두 각의 합이 90°, 차가 ${2*turn-90}°이므로 큰 각 ∠ㄱOㄴ=(90°+${2*turn-90}°)÷2=${turn}°입니다.`
          :`작은 각을 1로 보면 합은 4입니다. ∠ㄴOㄷ=90°÷4=22.5°이므로 ∠ㄱOㄴ=${turn}°입니다.`,
        `따라서 ∠ㄷOㄹ은 ${turn}°입니다.`
      ]);
  }
  add("practice-45-original",rotatedSquares(67.5,false),rotatedSquares(54,true));

  function verticalFold(left,rightAngle,hard) {
    const n=[28,145],d=[218,145],g=intersect(n,ray(n,1,-left),d,ray(d,1,180+rightAngle));
    const r=mix(n,g,.52),m=[r[0],145],b=reflect(n,r,m);
    const points={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":b};
    const figure=svg("vertical-fold","밑변에 수직인 ㄹㅁ으로 점 ㄴ을 점 ㅂ에 접은 삼각형",248,174,
      polygon([g,n,d])+line(r,m,true)+line(r,b)+right(m,1,-1)+
      names(points,{"ㄱ":[0,-7],"ㄴ":[-10,12],"ㄷ":[10,12],"ㄹ":[-12,-5],"ㅁ":[0,17],"ㅂ":[0,17]}));
    const top=180-left-rightAngle, gt=180-2*left;
    return item(`△ㄱㄴㄷ에서 ㄹㅁ은 ㄴㄷ에 수직이고 ㄹ은 변 ㄱㄴ 위에 있습니다. ㄹㅁ을 따라 접으면 ㄴ이 ㅂ으로 옮겨집니다. ${hard?`각 ㄱ의 바깥각은 ${180-top}°`:`각 ㄱ은 ${top}°`}이고 각 ㄷ은 ${rightAngle}°입니다. ∠ㄴㅂㄹ, ∠ㄴㄹㅂ을 차례대로 구하세요.`,figure,`(각 ㄴㅂㄹ) ${left}°, (각 ㄴㄹㅂ) ${gt}°`,[
      ...(hard?[`각 ㄱ은 180°−${180-top}°=${top}°입니다.`]:[]),
      `삼각형의 각 ㄴ은 180°−${top}°−${rightAngle}°=${left}°입니다.`,
      `접어서 ㄹㄴ=ㄹㅂ이므로 두 밑각은 각각 ${left}°이고, ∠ㄴㄹㅂ=180°−2×${left}°=${gt}°입니다.`
    ]);
  }
  add("practice-48-original",verticalFold(32,43,false),verticalFold(36,48,true));

  function equalTriangleOverlap(base,height,hard) {
    const g=[110,22],u=150, turn=height/base>.42?40:30;
    const n=ray(g,u,114),r=ray(g,u,114-turn);
    const geometry=start=>{
      const side=u*Math.cos(radians(114-start-1.5*turn))/Math.cos(radians(turn/2));
      const m=ray(g,side,start),d=ray(g,side,start+turn),b=intersect(n,d,g,r);
      const measured=Math.abs(cross(sub(n,g),sub(b,g)))/u;
      return {d,m,b,measured};
    };
    let lo=0,hi=40;
    for(let i=0;i<35;i++){
      const mid=(lo+hi)/2;
      if(geometry(mid).measured/u<height/base)lo=mid;
      else hi=mid;
    }
    const {d,m,b}=geometry((lo+hi)/2), projection=mix(g,n,dot(sub(b,g),sub(n,g))/(u*u));
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":b};
    const figure=svg("equal-triangle-overlap","합동인 두 삼각형의 공통부분과 회색 두 부분",279,195,
      polygon([g,m,d],"#ccc")+polygon([b,d,r],"#ccc")+polygon([g,n,d])+polygon([g,r,m])+line(projection,b,true)+
      names(pts,{"ㄱ":[0,-6],"ㄴ":[-10,10],"ㄷ":[9,-1],"ㄹ":[7,14],"ㅁ":[11,0],"ㅂ":[-6,15]}));
    const answer=base*height/2;
    return item(`△ㄱㄴㄷ과 △ㄱㄹㅁ은 합동입니다. ㄱㄴ=${base} cm이고, ㅂ에서 ㄱㄴ까지의 수직 거리는 ${hard?`ㄱㄴ의 ${height}/${base}입니다`:`${height} cm입니다`}. 회색인 두 부분의 넓이의 합을 구하세요.`,
      figure,`${answer}cm²`,[
        "넓이가 같은 두 합동삼각형에서 공통으로 겹친 부분을 각각 빼도 남는 넓이는 같습니다. 따라서 회색인 두 부분의 넓이 합은 삼각형 ㄱㄴㅂ의 넓이와 같습니다.",
        ...(hard?[`밑변 ㄱㄴ에 대한 높이는 ${base}×(${height}/${base})=${height} (cm)입니다.`]:[]),
        `따라서 구하는 넓이는 ${base}×${height}÷2=${answer} (cm²)입니다.`
      ]);
  }
  add("practice-47-original",equalTriangleOverlap(18,6,false),equalTriangleOverlap(24,12,true));
  add("t4",equalTriangleOverlap(16,6,false),equalTriangleOverlap(24,10,true));

  function sixTriangles(base,height,hard) {
    const o=[123,142], short=base, long=height/Math.sin(radians(25));
    const scale=106/Math.max(short,long);
    const xs=Array.from({length:7},(_,i)=>ray(o,(i%2?short:long)*scale,-165+25*i));
    const [n,d,r]=xs;
    const foot=mix(o,d,dot(sub(n,o),sub(d,o))/(dist(o,d)**2));
    const pts={"ㄱ":o,"ㄴ":n,"ㄷ":d,"ㄹ":r};
    const draw=proof=>svg(proof?"six-congruent-triangles-proof":"six-congruent-triangles","한 꼭짓점에서 여섯 합동 삼각형이 이어진 부채꼴",246,170,
      polygon([o,...xs])+xs.slice(1,-1).map(p=>line(o,p)).join("")+
      (proof?line(n,r,true)+line(d,foot,true):"")+
      names(pts,{"ㄱ":[0,14],"ㄴ":[-6,12],"ㄷ":[-10,-3],"ㄹ":[-4,-7]}));
    const total=3*base*height;
    return item(`여섯 합동삼각형을 ㄱ을 중심으로 이어 붙였습니다. 그림에서 ㄴ과 ㄹ은 직선 ㄱㄷ을 기준으로 대칭입니다. ㄱㄷ=${base} cm이고 ${hard?`전체 넓이의 절반이 ${total/2} cm²`:`전체 넓이는 ${total} cm²`}입니다. ㄴㄹ의 길이를 구하세요.`,
      draw(false),`${2*height}cm`,[
        ...(hard?[`전체 넓이는 ${total/2}×2=${total} (cm²)입니다.`]:[]),
        `한 삼각형의 넓이는 ${total}÷6=${total/6} (cm²)입니다. 삼각형 ㄱㄴㄷ에서 ㄱㄷ을 밑변으로 보면 높이는 ${total/6}×2÷${base}=${height} (cm)입니다.`,
        `ㄴ과 ㄹ은 ㄱㄷ을 기준으로 대칭이므로 ㄴㄹ=${height}×2=${2*height} (cm)입니다.`
      ],draw(true));
  }
  add("practice-55-original",sixTriangles(10,7,false),sixTriangles(12,8,true));

  function innerSquare(a,b,hard) {
    const s=a+b,k=129/s,o=[62,20],g=o,n=[o[0],o[1]+129],d=[o[0]+129,n[1]],r=[d[0],o[1]];
    const m=[r[0]-a*k,r[1]],p=[g[0],g[1]+a*k],u=[n[0]+a*k,n[1]],v=[r[0],r[1]+b*k];
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,"ㅂ":p,"ㅅ":u,"ㅇ":v};
    const figure=svg("tilted-inner-square","한 변의 길이가 다른 두 구간으로 나뉜 정사각형에 기울어진 정사각형",252,177,
      polygon([g,n,d,r])+polygon([m,p,u,v],"#dedede")+
      names(pts,{"ㄱ":[-9,-3],"ㄴ":[-9,12],"ㄷ":[10,12],"ㄹ":[10,-3],"ㅁ":[0,-6],"ㅂ":[-10,4],"ㅅ":[0,15],"ㅇ":[11,1]}));
    const answer=a*a+b*b;
    return item(`정사각형 ㄱㄴㄷㄹ의 네 변 위에 꼭짓점이 있는 정사각형 ㅁㅂㅅㅇ을 그렸습니다. ${hard?`바깥 정사각형의 둘레는 ${4*s} cm이고 ㅁㄹ=${a} cm`:`ㅁㄹ=${a} cm이고 ㄹㅇ=${b} cm`}입니다. 안쪽 정사각형의 넓이를 구하세요.`,figure,`${answer}cm²`,[
      hard?`바깥 정사각형의 한 변은 ${4*s}÷4=${s} (cm)입니다. 꼭짓점마다 모서리 삼각형이 같은 모양으로 돌아가므로, ㄹㅇ=${s}−${a}=${b} (cm)입니다.`
        :`네 모서리의 직각삼각형은 안쪽 정사각형 한 변에 대응하는 빗변이 같고, 서로 접한 두 예각은 90°를 이룹니다. 따라서 한 모서리의 두 변 ${a} cm와 ${b} cm가 다른 모서리에도 반복되고 바깥 정사각형 한 변은 ${s} cm입니다.`,
      `바깥 정사각형에서 직각삼각형 네 개를 빼면 안쪽 넓이는 ${s}×${s}−4×(${a}×${b}÷2)=${answer} (cm²)입니다.`
    ]);
  }
  add("practice-49-original",innerSquare(6,3,false),innerSquare(8,5,true));

  function crossedEquilateral(given,hard) {
    const n=[37,153],g=ray(n,155,-60),d=ray(n,155,0);
    const cut=ratio=>[ray(n,155*ratio,-24),ray(n,155*ratio,36)];
    let lo=.36,hi=.7;
    for(let i=0;i<34;i++){
      const mid=(lo+hi)/2, [r,m]=cut(mid);
      if(angle(r,d,m)<given)lo=mid;else hi=mid;
    }
    const [r,m]=cut((lo+hi)/2), x=mix(r,d,1.34);
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅁ":m,...(hard?{"X":x}:{})};
    const picture=svg("crossed-equilateral","한 꼭짓점을 공유한 두 정삼각형과 연결선",269,235,
      polygon([g,n,d])+polygon([n,r,m])+line(g,r)+line(r,d)+line(d,m)+(hard?line(d,x):"")+
      (hard?arc(d,x,m,15):arc(d,r,m,15))+
      names(pts,{"ㄱ":[0,-7],"ㄴ":[-10,10],"ㄷ":[10,-7],"ㄹ":[-10,-5],"ㅁ":[0,15],"X":[11,4]}));
    const answer=given+60;
    return item(`△ㄱㄴㄷ과 △ㄴㄹㅁ은 정삼각형입니다. ${hard?`ㄹㄷ을 ㄷ 너머 X까지 늘였을 때 ∠Xㄷㅁ은 ${180-given}°`:`∠ㄹㄷㅁ은 ${given}°`}입니다. ∠ㄱㄹㄷ을 구하세요.`,picture,`${answer}°`,[
      ...(hard?[`∠ㄹㄷㅁ=180°−${180-given}°=${given}°입니다.`]:[]),
      "ㄴ을 중심으로 60° 돌리면 ㄱ은 ㄷ으로, ㄹ은 ㅁ으로 옮겨집니다. 따라서 ∠ㄴㄱㄹ=∠ㄴㄷㅁ입니다.",
      `∠ㄴㄷㄹ을 x°라 하면 ∠ㄴㄷㅁ=${given}°−x°입니다. 삼각형 ㄱㄹㄷ에서 ∠ㄹㄱㄷ=60°−(${given}°−x°), ∠ㄱㄷㄹ=60°−x°입니다.`,
      `두 각의 합은 120°−${given}°이므로 ∠ㄱㄹㄷ=180°−(120°−${given}°)=${answer}°입니다.`
    ]);
  }
  add("practice-50-original",crossedEquilateral(43,false),crossedEquilateral(62,true));

  function threeSquares(big,small,hard) {
    const size=105,s=size*small/big;
    const g=[28,25],n=[28,130],d=[133,130],r=[133,25],b=[133+s,130],m=[133+s,25],a=[238+s,130],o=[238+s,25],j=[133,130-s],c=[133+s,130-s];
    const pts={"ㄱ":g,"ㄴ":n,"ㄷ":d,"ㄹ":r,"ㅂ":b,"ㅁ":m,"ㅅ":a,"ㅇ":o,"ㅈ":j,"ㅊ":c};
    const picture=svg("three-square-diagonals","큰 정사각형 두 개 사이에 작은 정사각형을 놓은 그림",354,155,
      polygon([g,n,d,r],"#ddd")+polygon([m,b,a,o],"#ddd")+polygon([j,d,b,c])+line(d,m)+line(c,a)+
      names(pts,{"ㄱ":[-8,-5],"ㄴ":[-8,12],"ㄷ":[-3,15],"ㄹ":[3,-5],"ㅂ":[2,15],"ㅁ":[0,-5],"ㅅ":[9,12],"ㅇ":[8,-5],"ㅈ":[-10,1],"ㅊ":[10,-4]}));
    const length=Math.hypot(big,small),perimeter=big+small+length;
    return item(`합동인 큰 정사각형 ㄱㄴㄷㄹ과 ㅁㅂㅅㅇ 사이에 작은 정사각형 ㅈㄷㅂㅊ을 놓았습니다. ${hard?`큰 정사각형 하나의 둘레는 ${4*big} cm, 작은 정사각형 넓이는 ${small*small} cm²`:`큰 정사각형의 한 변은 ${big} cm, 작은 정사각형의 한 변은 ${small} cm`}입니다. 삼각형 ㅅㅊㅂ의 둘레가 ${perimeter} cm일 때 ㄷㅁ의 길이를 구하세요.`,picture,`${length}cm`,[
      ...(hard?[`큰 정사각형의 한 변은 ${4*big}÷4=${big} (cm)입니다. ${small}×${small}=${small*small}이므로 작은 정사각형의 한 변은 ${small} cm입니다.`]:[]),
      `ㅅㅊ의 길이는 삼각형 ㅅㅊㅂ의 둘레에서 나머지 두 변의 길이를 빼서 ${perimeter}−${big}−${small}=${length} (cm)입니다.`,
      `직각삼각형 ㄷㅂㅁ과 ㅊㅂㅅ은 직각을 이루는 두 변이 각각 같으므로 합동입니다. 따라서 ㄷㅁ=ㅅㅊ=${length} cm입니다.`
    ]);
  }
  add("practice-51-original",threeSquares(8,6,false),threeSquares(15,8,true));
})(typeof window !== "undefined" ? window : globalThis);
