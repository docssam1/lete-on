(function (root) {
  "use strict";
  const pools=root.HSE_DIFFICULTY_POOLS ||= {};
  const source=root.HSE_SOURCE52_U3_P87_PRACTICE;
  const mark=[..."①②③④"];
  const add=(a,b)=>a.map((v,i)=>v+b[i]);
  const sub=(a,b)=>a.map((v,i)=>v-b[i]);
  const mul=(v,k)=>v.map(x=>x*k);
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
  const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
  const length=v=>Math.hypot(...v);
  const area=poly=>Math.abs(poly.reduce((s,p,i)=>s+cross(p,poly[(i+1)%poly.length]),0))/2;
  const mix=(a,b,t)=>add(a,mul(sub(b,a),t));
  const round=n=>Number(n.toFixed(4));
  const key=p=>p.map(round).join(",");
  const path=(points,closed)=>points.map((v,i)=>`${i?"L":"M"}${key(v)}`).join(" ")+(closed?" Z":"");
  const poly=(ps,shade="#fff")=>`<path d="${path(ps,true)}" fill="${shade}" stroke="#252525"/>`;
  const line=(a,b,dash=false)=>`<path d="${path([a,b])}" fill="none" stroke="#505050"${dash?' stroke-dasharray="3 2"':""}/>`;
  const label=([x,y],value,size=11)=>`<text x="${round(x)}" y="${round(y)}" text-anchor="middle" font-size="${size}">${value}</text>`;
  const dotAt=([x,y],r=2)=>`<circle cx="${round(x)}" cy="${round(y)}" r="${r}" fill="#292929"/>`;
  const circle=([x,y],r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#252525"/>`;
  function svg(w,h,title,body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}" style="display:block;max-width:100%;height:auto;margin:4px auto"><g fill="#252525" stroke-width="1.15" font-family="inherit">${body}</g></svg>`;
  }
  const square=n=>[[0,0],[n,0],[n,n],[0,n]];
  const parts=(points,fit)=>points.map(fit);
  const translate=(start,sc)=>q=>add(start,mul(q,sc));
  const ray=(p,r,deg)=>add(p,[r*Math.cos(deg*Math.PI/180),r*Math.sin(deg*Math.PI/180)]);
  function item(text,figure,answer,steps,answerVisual="") {
    return {prompt:`<div data-four-up-balanced><p>${text}</p>${figure}</div>`,answer,
      solution:steps.map(s=>`<p>${s}</p>`).join(""),
      ...(answerVisual?{answerVisual,answerVisualStatus:"verified-reconstruction"}:{})};
  }
  const register=(name,builder,easy,hard)=>{
    pools[`5-2-u3-${name}`]={easy:[builder(easy,false)],hard:[builder(hard,true)]};
  };

  function fRect(q1,q2,center) {
    const a=q1[0],b=q2[0],w=q1[1],h=q2[1];
    const bounds=[[0,0],[w,0],[w,h],[0,h]];
    const fit=translate(center,1);
    return poly(parts(bounds,fit),"#f3f3f3")+(a?line(fit([a,0]),fit([a,h]),true):"")+(b?line(fit([0,b]),fit([w,b]),true):"");
  }
  function halfSequence(drawing, chosenX=72) {
    return fRect([23,46],[23,46],[12,18])+label([68,45],"→",15)+
      fRect([23,46],[0,23],[83,29.5])+label([138,45],"→",15)+
      fRect([0,46],[0,46],[chosenX+88,17])+drawing;
  }
  function grid(size, origin, display) {
    const fit=translate(origin,display/size);
    return Array.from({length:size+1},(_,i)=>line(fit([i,0]),fit([i,size]))+
      line(fit([0,i]),fit([size,i]))).join("");
  }
  const gcd=(a,b)=>b===0?a:gcd(b,a%b);
  function remainder([size,hs,ws],hard) {
    const [left,right]=ws, [top,bottom]=hs;
    const axis=left, mid=(top+bottom)/2;
    const cuts=[[0,mid],[axis,top],[axis+right,mid],[axis,bottom]];
    const cutArea=(left+right)*(bottom-top)/2;
    const q=translate([158,15],46/size);
    const first=fRect([23,46],[23,46],[12,15])+label([69,43],"→",16)+
      fRect([23,46],[0,23],[83,26.5])+label([139,43],"→",16);
    const sketch=first+grid(size,[158,15],46)+poly(parts(cuts,q),"#9b9b9b");
    const total=size*size, reduced=gcd(cutArea,total);
    const answer=`${(total-cutArea)/reduced}/${total/reduced}`;
    return item("정사각형 종이를 가로와 세로로 한 번씩 반으로 접고, 접힌 종이에서 색칠한 부분을 잘라 냈습니다. 펼쳤을 때 남은 넓이는 처음 넓이의 몇 분의 몇인가요?",
      svg(220,78,"정사각형을 두 번 접고 모눈에 나타낸 잘라 낼 부분",sketch),answer,[
        `접힌 종이는 ${size}×${size}=${total}칸입니다. 색칠한 도형을 위아래 꼭짓점을 잇는 선으로 나누면 밑변이 ${bottom-top}칸이고 높이가 각각 ${left}칸, ${right}칸인 두 삼각형이 생깁니다.`,
        `잘라 낸 넓이는 (${left}+${right})×${bottom-top}÷2=${cutArea}칸입니다. 네 겹이 같은 비율로 잘리므로 펼쳐도 남는 비율은 (${total}−${cutArea})/${total}=<strong>${answer}</strong>입니다.`
      ]);
  }
  register("t6-2",remainder,[4,[0,2],[2,2]],[6,[0,4],[2,3]]);
  register("practice-82-original",remainder,[3,[0,2],[1,2]],[5,[0,4],[3,2]]);

  function crossCut([horizontal,vertical]) {
    const fit=translate([160,17],46/4);
    const cuts=horizontal.map(v=>line(fit([0,v]),fit([4,v]),true)).join("")+vertical.map(v=>line(fit([v,0]),fit([v,4]),true)).join("");
    const sketch=halfSequence(cuts);
    const rows=2*horizontal.length+1, cols=2*vertical.length+1;
    return item(`정사각형 종이를 그림처럼 가로와 세로로 한 번씩 반으로 접었습니다. 점선을 따라 가로 ${horizontal.length}번, 세로 ${vertical.length}번 끝에서 끝까지 자른 뒤 펼치면 모두 몇 조각인가요?`,
      svg(223,83,"종이를 두 번 접은 뒤 점선대로 가로와 세로로 자르는 순서",sketch),`${rows*cols}조각`,[
        `펼치면 가로 자른 선은 ${2*horizontal.length}개, 세로 자른 선은 ${2*vertical.length}개입니다. 모두 서로 떨어진 선입니다.`,
        `가로로 ${rows}구간, 세로로 ${cols}구간이므로 ${rows}×${cols}=<strong>${rows*cols}조각</strong>입니다.`
      ]);
  }
  register("practice-85-original",crossCut,[[1],[2.5]],[[1,3],[2]]);

  function trimTriangles([extra],hard) {
    const fit=translate([160,17],46/4);
    const d=line(fit([0,0]),fit([4,4]),true);
    const second=extra?line(fit([0,2]),fit([4,2]),true):"";
    const count=extra?6:4;
    return item("그림처럼 정사각형 종이를 두 번 반으로 접고, 접힌 종이를 점선을 따라 자릅니다. 펼쳤을 때 삼각형 모양의 조각은 몇 장인가요?",
      svg(223,83,"두 번 접은 종이의 대각선과 추가 절단선",halfSequence(d+second)),`${count}장`,[
        "접힌 종이의 대각선은 펼치면 처음 정사각형의 두 대각선이 됩니다.",
        extra?"가로 절단선은 위와 아래에 하나씩 나타납니다. 위쪽 띠의 양 끝에서 두 장, 아래쪽 띠의 양 끝에서 두 장, 가운데 띠의 위아래에서 두 장의 삼각형이 생깁니다.":"두 대각선이 가운데서 만나 처음 정사각형이 네 개의 삼각형으로 나뉩니다.",
        `따라서 삼각형은 <strong>${count}장</strong>입니다.`
      ]);
  }
  register("practice-79-original",trimTriangles,[false],[true]);

  function distanceSign(q,[a,b]) { return cross(sub(b,a),sub(q,a)); }
  function reflect(q,[a,b]) {
    const u=sub(b,a), v=sub(q,a);
    return add(a,sub(mul(u,2*dot(u,v)/dot(u,u)),v));
  }
  function unique(points) { return [...new Map(points.map(q=>[key(q),q])).values()]; }
  function clip(points,axis,sign) {
    const out=[];
    for (const [i,a] of points.entries()) {
      const b=points[(i+1)%points.length];
      const da=sign*distanceSign(a,axis),db=sign*distanceSign(b,axis);
      if(da>=-1e-8)out.push(a);
      if(da*db < -1e-8)out.push(mix(a,b,da/(da-db)));
    }
    return unique(out);
  }
  function fold(layers,axis) {
    return layers.flatMap(layer=>{
      const fixed=clip(layer.poly,axis,-1), moving=clip(layer.poly,axis,1);
      const next=[];
      if(area(fixed)>1e-8)next.push({poly:fixed,undo:layer.undo});
      if(area(moving)>1e-8)next.push({poly:moving.map(q=>reflect(q,axis)),undo:q=>layer.undo(reflect(q,axis))});
      return next;
    });
  }
  function inside(q,region) {
    const signs=region.map((p,i)=>distanceSign(q,[p,region[(i+1)%region.length]]));
    return signs.every(v=>v>=-1e-8)||signs.every(v=>v<=1e-8);
  }
  function sequence(original,axes) {
    const snapshots=[[{poly:original,undo:q=>q}]];
    for(const axis of axes) snapshots.push(fold(snapshots.at(-1),axis));
    return snapshots;
  }
  function depict(layers,fit) {
    return layers.map((l,i)=>`<path d="${path(parts(l.poly,fit),true)}" fill="${i?"none":"#f2f2f2"}" stroke="#292929"/>`).join("");
  }
  function arrow(a,b) {
    const u=mul(sub(b,a),1/length(sub(b,a))), v=[-u[1],u[0]], c=sub(b,mul(u,5));
    return line(a,b)+poly([b,add(c,mul(v,2.2)),sub(c,mul(v,2.2))],"#292929");
  }
  function foldArt(snapshots, axes, punchPoints, rowY=15) {
    return snapshots.map((layers,i)=>{
      const fit=translate([13+i*73,rowY],5.3);
      const lines=depict(layers,fit);
      if(i>=axes.length) return lines+punchPoints.map(q=>dotAt(fit(q),2)).join("");
      const axis=axes[i], mid=mul(add(...axis),0.5), orient=sub(axis[1],axis[0]), side=[-orient[1],orient[0]];
      const off=mul(side,13/length(side)), c=fit(mid);
      return lines+line(...parts(axis,fit),true)+arrow(add(c,off),sub(c,off))+label([65+i*73,rowY+31],"→",15);
    }).join("");
  }
  const diagonal1=[[0,0],[8,8]], diagonal2=[[0,8],[8,0]];
  const perpendicular=[[4,8],[4,0]];
  const squareAxes=[diagonal1,diagonal2,perpendicular];
  const triangularFold=[[[5,8],[5,0]],[[8,2],[0,2]]];
  const triangle=[[0,0],[8,0],[8,8]];
  function punch([isSquare, pressed, position],hard) {
    const outer=isSquare?square(8):triangle, axes=isSquare?squareAxes:triangularFold;
    const states=sequence(outer,axes);
    const opened=unique(pressed.flatMap(q=>states.at(-1).filter(layer=>inside(q,layer.poly)).map(layer=>layer.undo(q))));
    const candidate=[...opened];
    const available=[];
    for(let x=1;x<8;x++)for(let y=1;y<8;y++)if(inside([x,y],outer)&&!opened.some(v=>length(sub(v,[x,y]))<0.7))available.push([x,y]);
    const alternatives=[
      candidate.slice(1).concat([available[2]]),
      candidate.slice(0,-1).concat([available[4]]),
      candidate.slice(1).concat([available[7]])
    ];
    alternatives.splice(position,0,candidate);
    const options=alternatives.map((points,i)=>{
      const fit=translate([34+i*63,79],5.4);
      return poly(parts(outer,fit),"#f7f7f7")+points.map(v=>dotAt(fit(v),1.6)).join("")+label([55+i*63,138],mark[i]);
    }).join("");
    const fit=translate([66,15],8);
    const proof=poly(parts(outer,fit),"#f7f7f7")+opened.map(v=>dotAt(fit(v),2)).join("");
    return item("종이를 화살표 방향으로 접고, 검은 점에 펀치로 구멍을 뚫습니다. 원래대로 펼친 그림을 고르세요.",
      svg(309,145,"접는 과정과 펼친 모양의 네 가지 보기",foldArt(states,axes,pressed)+options),mark[position],[
        "마지막에 접은 선부터 거꾸로 펼칩니다. 구멍이 접혀 있던 층에 있으면 그 위치를 접는 선의 반대편에 옮깁니다.",
        `겹쳐 있던 종이를 모두 펴면 구멍은 ${opened.length}개이고, 위치가 일치하는 그림은 <strong>${mark[position]}</strong>입니다.`
      ],svg(194,94,"종이를 펼쳐 나타난 모든 구멍",proof));
  }
  register("practice-76-original",punch,[true,[[2.6,1]],0],[true,[[2.9,1.9],[1.65,0.65]],3]);
  register("practice-84-original",punch,[false,[[3.7,3.1]],2],[false,[[4.35,3.4],[3.15,2.8]],1]);

  function inverseCut([numbers],hard) {
    const outer=square(8), axes=[diagonal1,diagonal2], states=sequence(outer,axes);
    const tagged=[[4,4],[2,2],[0,0],[4,0],[8,0],[6,2]];
    const chosen=numbers.map(i=>tagged[i-1]);
    const reflectLine=(segment,axis)=>segment.map(q=>reflect(q,axis));
    const cutLines=axes.slice().reverse().reduce((segments,axis)=>[...segments,...segments.map(l=>reflectLine(l,axis))],[chosen]);
    const stageArt=foldArt(states,axes,[]);
    const taggedFit=translate([159,15],5.3);
    const tags=tagged.map((q,i)=>dotAt(taggedFit(q),1.6)+
      label(add(taggedFit(q),[[0,12],[-7,8],[-5,-6],[0,-6],[4,-6],[7,8]][i]),i+1)).join("");
    const resultFit=translate([248,14],5.5);
    const drawn=poly(parts(outer,resultFit),"#f0f0f0")+cutLines.map(l=>line(...parts(l,resultFit),true)).join("")+
      label([272,76],"펼친 모습");
    const answer=`${numbers[0]}${numbers[0]===1?"과":"와"} ${numbers[1]}`;
    return item("정사각형 종이를 그림처럼 두 번 접고 번호가 붙은 두 점을 잇는 선을 따라 잘랐습니다. 펼친 결과를 보고 자른 두 점의 번호를 쓰세요.",
      svg(309,82,"두 번 접은 삼각형의 번호와 펼쳤을 때 나타난 자른 선",stageArt+tags+drawn),answer,[
        "펼친 모습에서 접힌 삼각형이 놓이는 자리 안의 절단선을 찾습니다. 그 선의 양 끝을 번호가 붙은 삼각형에 옮깁니다.",
        `번호가 ${answer}인 두 점을 이은 선을 접은 순서의 반대로 대칭 이동하면 펼친 모습의 절단선과 일치합니다. 답은 <strong>${answer}</strong>입니다.`
      ],svg(309,82,"번호가 붙은 삼각형 위에 절단선을 표시한 풀이",stageArt+tags+line(...parts(chosen,taggedFit),true)+drawn));
  }
  register("practice-74-original",inverseCut,[[2,4]],[[1,4]]);

  function foldedDisk([sides],hard) {
    const wedge=180/sides;
    const center=[145,68], radius=45;
    const sideA=ray(center,radius,0), sideB=ray(center,radius,-wedge);
    const foot=ray(center,radius*Math.cos(wedge*Math.PI/180),-wedge);
    const sector=`<path d="M${key(center)} L${key(sideA)} A45,45 0 0,0 ${key(sideB)} Z" fill="#f5f5f5" stroke="#292929"/>`;
    const c0=[45,59],c1=[239,59];
    const wedgeArt=sector+poly([center,sideA,foot],"#d3d3d3")+line(sideA,foot,true)+dotAt(foot,1.8)+
      label(add(sideA,[4,15]),"ㄱ")+label(add(foot,[-8,-5]),"ㄷ")+label(add(sideB,[4,-7]),"ㄴ")+
      label(add(center,[-9,9]),"ㅇ")+label(add(center,[14,-7]),`${wedge}°`);
    const first=circle(c0,34)+line(ray(c0,34,0),ray(c0,34,180),true);
    const vertices=Array.from({length:sides},(_,i)=>ray(c1,34,i*360/sides));
    const last=circle(c1,34);
    const answer=sides===3?"원에 내접하는 정삼각형":"원에 내접하는 정사각형";
    return item(`원 종이를 반으로 접은 뒤 ${wedge}°인 부채꼴이 되도록 접었습니다. ${hard?"ㄱ에서 반지름 ㅇㄴ에 내린 수선의 발이 ㄷ입니다.":"ㄷ은 반지름 ㅇㄴ의 가운데점입니다."} ㄷ과 ㄱ을 잇는 점선을 따라 잘랐을 때, 색칠한 부분이 펼쳐진 모양을 그리세요.`,
      svg(282,108,"처음 원, 절단선을 표시한 접힌 부채꼴, 펼쳐 그릴 빈 원",first+label([95,64],"→",15)+wedgeArt+label([205,64],"→",15)+last),answer,[
        `절단선을 접는 반지름에 대칭으로 옮기면 바깥 원 위 꼭짓점이 ${2*wedge}° 간격으로 생깁니다.`,
        `360°÷${2*wedge}°=${sides}이고, 이웃한 꼭짓점을 잇는 변의 길이가 모두 같습니다. 따라서 <strong>${answer}</strong>으로 펼쳐집니다.`
      ],svg(282,108,"접었던 부분을 펼쳐 원에 내접하게 완성한 도형",first+wedgeArt+last+poly(vertices,"#cecece")));
  }
  register("practice-78-original",foldedDisk,[3],[4]);

  function neutral(source) {
    return source.replace(/#[0-9a-f]{6}\b/gi,color=>{
      const rgb=color.slice(1).match(/../g).map(s=>parseInt(s,16));
      return "#"+Math.round(rgb.reduce((s,v)=>s+v)/3).toString(16).padStart(2,"0").repeat(3);
    });
  }
  function scaled86([factor],hard) {
    const base=source.build(86);
    const q=neutral(base.prompt.match(/<svg\b[\s\S]*?<\/svg>/)[0]).replace('<text x="97" y="-13">3cm','<text x="97" y="-33">3cm');
    const fix=svg=>svg.replace(/(3|5|8|11)cm/g,(_,v)=>`${Number(v)*factor}cm`);
    const prompt=hard?fix(q).replaceAll(`${3*factor}cm`,"?"):fix(q);
    const proof=fix(neutral(base.answerVisual).replace('>3</text>','>3cm</text>'));
    const answer=43.5*factor*factor, a=3*factor,b=5*factor,h=8*factor,w=11*factor;
    return item(`직사각형 종이를 그림과 같이 접은 뒤 ㄷ을 지나고 ㄱㅁ과 평행한 점선을 따라 자릅니다. ${hard?`오른쪽에 표시한 길이는 위쪽에 표시한 길이보다 ${b-a}cm 깁니다. `:""}펼쳤을 때 꼭짓점 ㄱ이 포함된 부분의 넓이를 구하세요.`,
      prompt.replace(/<svg class="[^"]+"/,'<svg xmlns="http://www.w3.org/2000/svg" style="display:block;width:min(100%,240px);height:auto;margin:4px auto"'),`${answer}cm²`,[
        ...(hard?[`위쪽에 표시한 길이는 ${b}−${b-a}=${a}cm입니다.`]:[]),
        `접힌 직각이등변삼각형의 두 직각변은 같습니다. 종이의 세로는 ${b}+${a}=${h}cm, 가로는 ${h}+${a}=${w}cm입니다.`,
        `펼친 그림에서 ㄱ을 포함한 부분은 직사각형에서 직각변이 각각 ${h}cm, ${b}cm인 두 직각이등변삼각형을 뺀 부분입니다.`,
        `넓이는 ${w}×${h}−${h}×${h}÷2−${b}×${b}÷2=<strong>${answer}cm²</strong>입니다.`
      ],proof.replace(/<svg class="[^"]+"/,'<svg xmlns="http://www.w3.org/2000/svg" style="display:block;width:min(100%,242px);height:auto;margin:4px auto"'));
  }
  register("practice-86-original",scaled86,[2],[3]);

  function creaseParallelograms([all],hard) {
    const q=source.build(87);
    const figure=neutral(q.prompt.match(/<svg\b[\s\S]*?<\/svg>/)[0])
      .replace(/<svg class="[^"]+"/,'<svg xmlns="http://www.w3.org/2000/svg" style="display:block;width:min(100%,235px);height:auto;margin:4px auto"');
    const solved=neutral(q.answerVisual).match(/<g transform="translate\([^>]+>[\s\S]*?<\/g>/g);
    const valid=all?solved:solved.slice(0,4);
    const proof=svg(440,all?220:112,"조건에 맞는 평행사변형",valid.join(""));
    return item(hard?"그림처럼 정사각형 종이를 네 번 접었다 폅니다. 종이의 테두리와 접은 선으로 만들 수 있는 직사각형이 아닌 평행사변형 중, 한 변이 테두리와 겹치는 것은 모두 몇 개인가요?":
      "그림처럼 정사각형 종이를 네 번 접었다 폅니다. 종이의 변과 접은 선으로 만들 수 있는 직사각형이 아닌 평행사변형 중, 가로 방향의 변이 있는 것은 모두 몇 개인가요?",
      figure,`${valid.length}개`,[
        "직사각형을 제외하면 가로 또는 세로 방향의 선과, 기울어진 방향의 선을 한 쌍씩 골라야 합니다. 각 기울기에 가로 방향과 만나는 경우가 두 개씩입니다.",
        hard?"세로 방향과 만나는 경우도 기울기별로 두 개씩입니다. 여덟 도형은 모두 바깥쪽 가로변이나 세로변 한 곳을 공유합니다.":"두 기울기가 있으므로 가로 방향의 변이 있는 것은 2×2=4개입니다.",
        `따라서 조건에 맞는 것은 <strong>${valid.length}개</strong>입니다.`
      ],proof);
  }
  register("practice-87-original",creaseParallelograms,[false],[true]);
})(typeof window !== "undefined" ? window : globalThis);
