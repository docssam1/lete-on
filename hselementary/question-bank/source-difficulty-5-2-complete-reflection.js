(function (root) {
  "use strict";
  const pools = root.HSE_DIFFICULTY_POOLS ||= {};
  const pi = Math.PI / 180;
  const marks = [..."①②③④⑤"];
  const p = (x, y) => [x, y];
  const add = (a, b) => p(a[0] + b[0], a[1] + b[1]);
  const sub = (a, b) => p(a[0] - b[0], a[1] - b[1]);
  const mul = (a, k) => p(a[0] * k, a[1] * k);
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
  const ray = (c, r, deg) => add(c, [r * Math.cos(deg*pi), r * Math.sin(deg*pi)]);
  const reflect = (a, b, u) => {
    const v = sub(a, b);
    return add(b, sub(mul(u, 2 * dot(u, v) / dot(u, u)), v));
  };
  const n = x => Number(x.toFixed(3));
  const coord = q => q.map(n).join(",");
  const path = (points, close = false) => points.map((q, i) => `${i ? "L" : "M"}${coord(q)}`).join(" ") + (close ? " Z" : "");
  const line = (a,b,style = "") => `<path d="${path([a,b])}" stroke="#292929" fill="none" ${style}/>`;
  const axis = (a,b) => line(a,b,'stroke-dasharray="4 3" stroke-width="0.8"');
  const outline = (qs, shade="none", style="") => `<path d="${path(qs,true)}" fill="${shade}" stroke="#292929" ${style}/>`;
  const text = ([x,y], value, align = "middle", size = 12) => `<text x="${n(x)}" y="${n(y)}" font-size="${size}" text-anchor="${align}">${value}</text>`;
  const point = ([x,y]) => `<circle cx="${n(x)}" cy="${n(y)}" r="2" fill="#303030"/>`;
  const rect = ([x,y], w, h, fill="none", stroke="#292929") => `<rect x="${n(x)}" y="${n(y)}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}"/>`;
  function svg(w,h,description,content,maxHeight=h) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${description}" style="display:block;max-width:100%;max-height:${maxHeight}px;height:auto;margin:4px auto"><g fill="#292929" stroke-width="1.2" font-family="inherit">${content}</g></svg>`;
  }
  function item(prompt, figure, answer, solution, answerVisual = "") {
    return {prompt:`<div data-four-up-balanced><p>${prompt}</p>${figure}</div>`,answer,
      solution:solution.map(s=>`<p>${s}</p>`).join(""),
      ...(answerVisual ? {answerVisual,answerVisualStatus:"verified-reconstruction"} : {})};
  }
  function register(id, build, easy, hard) {
    pools[`5-2-u3-${id}`] = {easy:[build(easy,false)],hard:[build(hard,true)]};
  }
  const choices = labels => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(7em,100%),1fr));gap:1px 10px;font-size:.89em;line-height:1.32">${labels.map((label,i)=>`<span>${marks[i]} ${label}</span>`).join("")}</div>`;
  function scaleFit(qs, w, h, pad=21) {
    const min = [Math.min(...qs.map(q=>q[0])),Math.min(...qs.map(q=>q[1]))];
    const max = [Math.max(...qs.map(q=>q[0])),Math.max(...qs.map(q=>q[1]))];
    const uu = sub(max,min);
    const k = Math.min((w-2*pad)/(uu[0]||1),(h-2*pad)/(uu[1]||1));
    const start = [(w-uu[0]*k)/2,(h-uu[1]*k)/2];
    return q=>add(start,mul(sub(q,min),k));
  }
  const arc = (c,r,a,b) => {
    const finish = ((b-a)%360+360)%360;
    return `<path d="M${coord(ray(c,r,a))} A${r},${r} 0 ${finish>180?1:0},1 ${coord(ray(c,r,b))}" stroke="#555" fill="none" stroke-width="0.9"/>`;
  };

  function twoAxes([gap, offset, practice],hard) {
    const c=[116,75], angle1=91, angle2=angle1-gap;
    const angles=[angle1+gap-offset,angle2+offset,angle2-offset];
    const center=practice?"ㄹ":"ㅇ", axes=practice?["㉮","㉯"]:["가","나"];
    const axesSketch = axis(ray(c,52,angle1+180),ray(c,56,angle1)) + axis(ray(c,52,angle2+180),ray(c,56,angle2))
      + text(ray(c,63,angle1+180),axes[0]) + text(ray(c,66,angle2+180),axes[1]);
    const base = axesSketch + angles.map((a,i)=>line(c,ray(c,54,a))+text(ray(c,69,a),"ㄱㄴㄷ"[i])).join("")
      + point(c) + text([109,70],center,"end");
    const shown = hard ? [angle1,angle2+180] : [angle2+180,angle1+180];
    const mid=(shown[0]+shown[1])/2;
    const label=hard?180-gap:gap;
    const marks = arc(c,hard?33:26,...shown)+text(add(ray(c,hard?44:40,mid),[0,4]),`${label}°`);
    const answer=2*gap;
    const proof=base+arc(c,18,angles[2],angles[0])+text(add(ray(c,30,(angles[0]+angles[2])/2),[0,4]),`${answer}°`);
    return item(`점 ㄱ을 직선 ${axes[0]}에 대하여 대칭 이동한 점이 ㄴ이고, ㄴ을 직선 ${axes[1]}에 대하여 대칭 이동한 점이 ㄷ입니다. 두 축은 점 ${center}에서 만납니다. 각 ㄱ${center}ㄷ의 크기를 구하세요.`,
      svg(222,154,"서로 만나는 두 대칭축과 점 ㄱ, ㄴ, ㄷ",base+marks),`${answer}°`,[
        ...(hard?[`두 대칭축의 작은 각은 180°−${label}°=${gap}°입니다.`]:[]),
        `선대칭 한 번마다 대응하는 두 선분은 축과 같은 각을 이룹니다. 두 축에 차례로 대칭 이동하면 첫 방향에서 두 축 사이 각의 두 배인 ${gap}°×2=${answer}°만큼 돌아갑니다.`,
        `따라서 각 ㄱ${center}ㄷ은 <strong>${answer}°</strong>입니다.`
      ],svg(222,154,"대칭 이동 전후 두 선분 사이의 각",proof));
  }
  register("t5-2",twoAxes,[35,12,false],[44,16,false]);
  register("practice-65-original",twoAxes,[42,8,true],[54,18,true]);

  const cellTransforms = [
    ([x,y])=>[x,y],([x,y])=>[2-y,x],([x,y])=>[2-x,2-y],([x,y])=>[y,2-x],
    ([x,y])=>[2-x,y],([x,y])=>[x,2-y],([x,y])=>[y,x],([x,y])=>[2-y,2-x]
  ];
  const transformedMask = (mask, transform) => {
    let result = 0;
    for (let i=0;i<9;i++) if (mask & (1<<i)) {
      const [x,y] = transform([i%3,Math.floor(i/3)]);
      result |= 1<<(x+3*y);
    }
    return result;
  };
  const bitCount = mask => mask.toString(2).replaceAll("0","").length;
  function shadeGrid(mask,start,s) {
    return Array.from({length:9},(_,i)=>rect(add(start,[(i%3)*s,Math.floor(i/3)*s]),s,s,mask&(1<<i)?"#292929":"#ffffff")).join("");
  }
  function oneAxis([size,centerDark]) {
    const unique = new Set();
    let matches = 0;
    for (let mask=0;mask<512;mask++) {
      if (bitCount(mask)!==size || centerDark && !(mask&16)) continue;
      const images = cellTransforms.map(t=>transformedMask(mask,t));
      if (images.slice(4).filter(v=>v===mask).length!==1) continue;
      matches++;
      unique.add(Math.min(...images));
    }
    const arrangements=[...unique];
    const proof=arrangements.map((mask,i)=>shadeGrid(mask,[15+53*(i%4),11+48*Math.floor(i/4)],12)).join("");
    return item(`같은 크기의 정사각형 9개로 3×3 정사각형을 만듭니다. ${size}칸은 검게, 나머지는 희게 칠합니다.${centerDark?" 가운데 칸은 반드시 검게 칠합니다.":""} 대칭축이 하나뿐인 모양은 몇 가지인가요? 돌리거나 뒤집어 겹치면 한 가지로 셉니다.`,
      svg(154,94,"대칭축이 하나인 배열의 한 예",shadeGrid(arrangements[0],[50,17],20)),`${arrangements.length}가지`,[
        `검은 칸을 놓을 때${centerDark?" 가운데 칸을 먼저 고정하고":""} 가로·세로와 두 대각선을 각각 대칭축으로 살핍니다. 어느 축에서도 대칭이 아니거나 두 개 이상에서 대칭인 배열을 빼면 ${matches}개입니다.`,
        `대칭축이 하나뿐이면 90°씩 돌린 네 배열은 서로 다르고, 뒤집은 배열은 이 가운데 하나와 겹칩니다. 따라서 ${matches}÷4=<strong>${arrangements.length}가지</strong>입니다.`
      ],svg(222,20+48*Math.ceil(arrangements.length/4),"서로 겹치지 않는 각 배열의 대표 모양",proof));
  }
  register("e5-exploration",oneAxis,[2,false],[5,true]);

  function traceMirror([vertices,a,b,closed],hard) {
    const f = q=>[23+q[0]*15,18+q[1]*15];
    const u=sub(b,a), mirrored=vertices.map(q=>reflect(q,a,u));
    const grid=Array.from({length:11},(_,i)=>line(f([i,0]),f([i,10]),'style="stroke:#bdbdbd;stroke-width:0.55"')+
      line(f([0,i]),f([10,i]),'style="stroke:#bdbdbd;stroke-width:0.55"')).join("");
    const stroke=(qs,dash)=>`<path d="${path(qs.map(f),closed)}" fill="none" stroke="#292929" stroke-width="${dash?1.5:1.4}"${dash?' stroke-dasharray="4 2"':""}/>`;
    const drawing=grid+axis(f(a),f(b))+stroke(vertices,false);
    const alt=closed?"기울어진 축과 모눈 위 사각형":"대각선을 축으로 하는 모눈 위 꺾은 선";
    const answer=closed?"풀이 그림의 점선 사각형":"선대칭 완성 그림";
    return item(closed?"주어진 직선을 대칭축으로 하여 사각형의 선대칭 위치에 있는 도형을 그리세요.":
      "주어진 직선을 대칭축으로 하여 꺾은 선을 선대칭도형으로 완성하세요.",
      svg(196,182,alt,drawing),answer,[
        "각 꼭짓점에서 축에 수직인 방향으로 축까지의 거리를 잽니다. 축 반대쪽에 같은 거리만큼 떨어진 대응점을 찍습니다.",
        "축 위에 있는 점은 그대로 두고, 대응점을 원래 순서대로 이으면 풀이 그림과 같습니다."
      ],svg(196,182,"각 꼭짓점의 대응점을 이어 완성한 선대칭도형",drawing+stroke(mirrored,true)));
  }
  register("e5-example-1-original",traceMirror,
    [[[2,1],[6,1],[7,3],[4,4]],[0,0],[10,10],true],
    [[[1,5],[2,2],[6,0],[8,4]],[0,8],[10,3],true]);
  register("practice-57-original",traceMirror,
    [[[1,1],[4,1],[5,3],[7,3],[8,8]],[0,0],[10,10],false],
    [[[1,9],[3,4],[4,3],[5,4],[8,1],[9,1]],[0,10],[10,0],false]);

  function kiteAngle([alpha,beta],hard) {
    const delta=90-alpha, r=[0,0], m=[5,0], g=ray(r,5,-beta);
    const d=[g[0] + g[1]/Math.tan(delta*pi),0];
    const v=sub(g,d), ne=reflect(r,d,v);
    const q=scaleFit([g,ne,d,r,m],223,145,29);
    const [G,N,D,R,M]=[g,ne,d,r,m].map(q);
    const sketch=outline([G,N,D,R])+outline([G,R,M])+axis(G,D)+line(N,R)+
      text(add(G,[0,-8]),"ㄱ")+text(add(N,[-9,2]),"ㄴ")+text(add(D,[-9,13]),"ㄷ")+
      text(add(R,[0,14]),"ㄹ")+text(add(M,[10,8]),"ㅁ");
    const label1=text(add(N,[12,12]),`${alpha}°`, "start");
    const label2=hard?text(add(R,[-10,-8]),`${180-beta}°`,"end"):text(add(R,[12,-4]),`${beta}°`,"start");
    const answer=alpha+beta/2;
    return item(`사각형 ㄱㄴㄷㄹ은 ㄱㄷ을 대칭축으로 하는 선대칭도형입니다. ㄷ, ㄹ, ㅁ은 한 직선 위에 있고 ㄹㄱ=ㄹㅁ입니다. 각 ㄷㄱㅁ의 크기를 구하세요.`,
      svg(223,145,"선대칭 사각형과 이등변삼각형",sketch+label1+label2),`${answer}°`,[
        `ㄷㄴ=ㄷㄹ이므로 각 ㄴㄷㄹ은 180°−${alpha}°×2=${180-2*alpha}°입니다. 축 ㄱㄷ이 이 각을 반으로 나누어 각 ㄱㄷㄹ은 ${delta}°입니다.`,
        ...(hard?[`각 ㄱㄹㅁ은 180°−${180-beta}°=${beta}°입니다.`]:[]),
        `각 ㄷㄱㄹ은 ${beta}°−${delta}°=${beta-delta}°이고, 이등변삼각형 ㄱㄹㅁ의 밑각은 (180°−${beta}°)÷2=${(180-beta)/2}°입니다.`,
        `따라서 각 ㄷㄱㅁ은 ${beta-delta}°+${(180-beta)/2}°=<strong>${answer}°</strong>입니다.`
      ],svg(223,145,"두 각을 합해 구한 각 ㄷㄱㅁ",sketch+text(add(G,[17,17]),`${answer}°`,"start")));
  }
  register("e5-example-2-original",kiteAngle,[56,72],[42,76]);

  function reflectedFacts([tilt,wrong],hard) {
    const c=[108,70], turn=q=>ray(c,Math.hypot(...q),Math.atan2(q[1],q[0])/pi+tilt);
    const a=[[-59,-33],[-32,-19],[-28,29],[-66,38]], b=a.map(([x,y])=>[-x,y]);
    const aDots=a.map(turn), bDots=b.map(turn);
    const sketch=outline(aDots)+outline(bDots)+axis(turn([0,-49]),turn([0,59]))+
      aDots.map((v,i)=>text(add(v,[-9,i<2?-4:12]),"ㄱㄴㄷㄹ"[i])).join("")+
      bDots.map((v,i)=>text(add(v,[9,i<2?-4:12]),"ㅁㅂㅅㅇ"[i])).join("")+
      text(add(turn([0,-49]),[5,1]),"ㅈ")+text(add(turn([0,59]),[4,11]),"ㅊ");
    const options=["두 도형은 합동이다.","ㅈㅊ은 대칭축이다.",
      "ㅈㅊ은 ㄷㅅ을 수직이등분한다.","ㄴ의 대응점은 ㅂ이다.","ㄹ과 ㅇ은 축에서 같은 거리에 있다."];
    options[wrong]=hard?"ㅈㅊ은 ㄱㅂ을 수직이등분한다.":"ㄴ의 대응점은 ㅇ이다.";
    return item("그림의 두 도형을 선대칭에 관해 설명한 것 중 옳지 않은 것을 고르세요.",
      svg(216,149,"축 양쪽에 놓인 합동인 두 사각형",sketch,118)+choices(options),marks[wrong],[
        hard?"ㄱ에 대응하는 점은 ㅁ입니다. 대칭축이 수직이등분하는 선분은 ㄱㅁ입니다.":"ㄴ에 대응하는 점은 ㅂ입니다. 두 점을 이은 선분이 대칭축에 수직이고 두 점은 축에서 같은 거리에 있습니다.",
        `따라서 옳지 않은 것은 <strong>${marks[wrong]}</strong>입니다.`
      ]);
  }
  register("practice-58-original",reflectedFacts,[0,3],[17,2]);

  function hexagonAxes([shade,axes],hard) {
    const c=[109,72], nodes=Array.from({length:6},(_,i)=>ray(c,56,-120+i*60));
    const names=[..."ㄱㄴㄷㄹㅁㅂ"];
    const sector=i=>`삼각형 ${names[i]}${names[(i+1)%6]}ㅇ`;
    const options=[0,1,2,3,4,5].filter(i=>i!==shade);
    const shadows=axes.map(k=>(2*k-shade-1+12)%6);
    const answer=options.map((i,j)=>shadows.includes(i)?marks[j]:"").filter(Boolean).join(", ");
    const diagram=outline([nodes[shade],nodes[(shade+1)%6],c],"#c7c7c7")+outline(nodes)+
      nodes.map((q,i)=>line(c,q)+text(add(ray(c,68,-120+i*60),[0,4]),names[i])).join("")+text([115,79],"ㅇ","start");
    const namesOfAxes=axes.map(k=>names[k]+names[k+3]).join(", ");
    return item(hard?"정육각형에서 마주 보는 꼭짓점을 이은 세 대각선을 각각 대칭축으로 삼습니다. 색칠한 삼각형과 선대칭인 삼각형을 모두 고르세요.":
      `정육각형에서 ${namesOfAxes}을 각각 대칭축으로 삼습니다. 색칠한 삼각형과 선대칭인 삼각형을 모두 고르세요.`,
      svg(219,149,"중심과 여섯 꼭짓점을 연결한 정육각형의 한 색칠 영역",diagram,129)+choices(options.map(sector)),answer,[
        `대칭축을 사이에 두고 같은 각만큼 떨어진 영역을 찾으면, ${namesOfAxes}에 대해 차례대로 ${shadows.map(sector).join(", ")}입니다.`,
        `따라서 답은 <strong>${answer}</strong>입니다.`
      ]);
  }
  register("practice-59-original",hexagonAxes,[2,[0,1]],[4,[0,1,2]]);

  function completedArea([w,h,t,b,c],hard) {
    const q=scaleFit([[-w-b,0],[1,h+t]],221,148,29);
    const shape=[[-w,0],[0,0],[0,h+t],[-w,h],[-w-b,h-c],[-w,h-c],[-w,0]].map(q);
    const [a,d,e,f,g,j]=shape;
    const sketch=outline(shape,"#ececec")+axis(add(d,[0,-10]),add(e,[0,8]))+text(add(e,[8,7]),"ㄱ","start")+
      text(add(d,[8,4]),"ㄴ","start")+text(add(mul(add(a,d),0.5),[0,-6]),`${w}cm`)+
      text(add(mul(add(a,f),0.5),[6,4]),`${h}cm`,"start")+
      text(add(mul(add(g,j),0.5),[-2,14]),`${b}cm`)+axis(add(f,[7,0]),[f[0]+7,j[1]])+text([f[0]+10,(f[1]+j[1])/2+3],`${c}cm`,"start")+
      (hard?"":text(add(e,[-8,10]),`${t}cm`,"end"));
    const half=w*h+w*t/2+b*c/2;
    return item(`직선 ㄱㄴ을 대칭축으로 오른쪽 도형을 완성합니다. ${hard?`선분 ㄱㄴ의 길이는 ${h+t}cm입니다. `:""}완성된 도형의 넓이를 구하세요.`,
      svg(221,148,"축의 한쪽에 놓인 직사각형과 두 삼각형 모양의 도형",sketch),`${2*half}cm²`,[
        ...(hard?[`직사각형을 넘어선 축의 길이는 ${h+t}−${h}=${t}cm입니다.`]:[]),
        `한쪽 도형은 직사각형과 삼각형 두 개로 나뉩니다. 넓이는 ${w}×${h}+${w}×${t}÷2+${b}×${c}÷2=${half}cm²입니다.`,
        `양쪽의 넓이가 같으므로 ${half}×2=<strong>${2*half}cm²</strong>입니다.`
      ]);
  }
  register("practice-60-original",completedArea,[12,14,4,5,8],[16,15,5,8,6]);

  function glyphRoute([moves],hard) {
    let x=0,y=0;const route=[[0,0]];
    const directions={R:[1,0],D:[0,1],L:[-1,0],U:[0,-1]};
    const parity=[0,0];let solutionIndex=-1;
    const rows=[];
    for (const [i,key] of moves.entries()) {
      const [dx,dy]=directions[key];x+=dx;y+=dy;route.push([x,y]);
      parity[0]^=Number(dx!==0);parity[1]^=Number(dy!==0);
      if(!parity[0]&&!parity[1])solutionIndex=i;
      rows.push(`${marks[i]} ${parity[0]?"홀수":"짝수"}·${parity[1]?"홀수":"짝수"}`);
    }
    const width=185,height=158, fit=scaleFit(route,width,height,24);
    const nodes=route.map(fit);
    const links=nodes.slice(1).map((v,i)=>{
      const u=nodes[i],delta=sub(v,u);const length=Math.hypot(...delta);
      const dir=mul(delta,1/length);const start=add(u,mul(dir,13)),end=add(v,mul(dir,-13));
      const base=add(end,mul(dir,-5)),normal=[-dir[1],dir[0]];
      return line(start,end)+outline([end,add(base,mul(normal,2.5)),add(base,mul(normal,-2.5))],"#292929");
    }).join("");
    const cards=nodes.map((v,i)=>rect(sub(v,[11,11]),22,22,"#fff")+text(add(v,[0,4]),i?marks[i-1]:"9")).join("");
    return item("숫자 카드를 화살표 방향으로 옮길 때마다 두 칸 사이의 변을 대칭축으로 뒤집습니다. 처음 카드와 모양이 같은 것은 어느 것인가요?",
      svg(width,height,"처음 숫자 9와 이동 순서를 표시한 다섯 칸",links+cards),marks[solutionIndex],[
        "왼쪽이나 오른쪽으로 옮기면 좌우가, 위나 아래로 옮기면 위아래가 바뀝니다. 처음과 같으려면 두 방향의 뒤집기 횟수가 각각 짝수여야 합니다.",
        `좌우·위아래 차례로 보면 ${rows.join(", ")}입니다. 따라서 답은 <strong>${marks[solutionIndex]}</strong>입니다.`
      ]);
  }
  register("practice-61-original",glyphRoute,[["D","D","R","D","R"]],[["R","D","D","L","D"]]);

  function parallelSquares([w,a,b],hard) {
    const dist=3*w+2*a+2*b, q=scaleFit([[0,0],[dist,w]],236,118,23);
    const scale=q([1,0])[0]-q([0,0])[0];
    const x1=w+a, x2=w+2*a+w+b;
    const start=[0,w+2*a,2*w+2*a+2*b];
    const three=start.map((x,i)=>rect(q([x,0]),w*scale,w*scale,"#f7f7f7")+text(add(q([x+w/2,w/2]),[0,4]),["가","나","다"][i])).join("");
    const marksForAxis=(x,i)=>axis(add(q([x,0]),[0,-9]),add(q([x,w]),[0,10]))+
      text(add(q([x,0]),[0,-12]),["ㄱ","ㄷ"][i])+text(add(q([x,w]),[0,23]),["ㄴ","ㄹ"][i]);
    const sketch=three+marksForAxis(x1,0)+marksForAxis(x2,1)+text(add(q([w/2,w]),[0,16]),`${w}cm`)+
      text(add(q([x1+a/2,0]),[0,12]),`${a}cm`)+
      (hard?"":text(add(q([x2-b/2,w]),[0,3]),`${b}cm`));
    const answer=a+b+w/2;
    return item(`정사각형 가와 나, 나와 다는 그림의 두 직선에 대해 각각 선대칭입니다. ${hard?`나의 중심에서 직선 ㄷㄹ까지 ${b+w/2}cm입니다. `:""}가와 다의 대칭축에서 가의 가장 가까운 변까지 거리를 구하세요.`,
      svg(236,118,"세 정사각형과 서로 평행한 두 대칭축",sketch),`${answer}cm`,[
        ...(hard?[`나의 중심에서 가까운 변까지 ${w/2}cm이므로 그 변에서 직선 ㄷㄹ까지 ${b+w/2}−${w/2}=${b}cm입니다.`]:[]),
        `두 축 사이의 거리는 ${a}+${w}+${b}=${a+w+b}cm입니다. 가와 다의 대칭축은 두 축의 한가운데에 있으므로 가의 중심에서 새 축까지도 ${a+w+b}cm입니다.`,
        `가의 가까운 변까지는 반 변을 빼서 ${a+w+b}−${w/2}=<strong>${answer}cm</strong>입니다.`
      ]);
  }
  register("practice-63-original",parallelSquares,[8,7,9],[14,8,10]);

  function light([gap,kick],hard) {
    const o=[21,101], d=[211,101], r=ray(d,54,180+kick);
    const upper=ray(o,206,-gap);
    const label1=text(add(ray(o,53,-gap/2),[1,-3]),`${gap}°`);
    const label2=text(add(ray(d,42,180+kick/2),[-5,20]),`${kick}°`);
    const head=ray(r,7,kick+20),tail=ray(r,7,kick-20);
    const sketch=line(o,d)+line(o,upper)+line(d,r)+outline([r,head,tail],"#292929")+
      text(add(o,[-6,11]),"ㅇ")+text(add(d,[8,12]),"ㄷ")+text(add(upper,[-3,-7]),"ㄴ")+text(add(r,[0,-8]),"ㄹ")+label1+label2;
    const n=(90-kick)/gap;
    const angles=Array.from({length:n},(_,i)=>kick+(i+1)*gap);
    return item(`두 반직선 사이의 각은 ${gap}°입니다. 한쪽 반직선 위의 점 ㄷ에서 각 ㅇㄷㄹ이 ${kick}°가 되게 쏜 빛이 두 반직선에 번갈아 반사되어 ㄷ으로 돌아왔습니다. 출발점에 돌아오는 순간을 빼면 몇 번 반사했나요?`,
      svg(238,126,"두 반직선 사이로 처음 쏘아 보낸 빛",sketch),`${2*n-1}번`,[
        `반사 전후에 반직선과 이루는 각은 같고, 다음 반직선에 닿을 때마다 두 반직선 사이의 ${gap}°만큼 커집니다. 첫 반사부터 ${angles.map(a=>a+"°").join(", ")}입니다.`,
        `${n}번째에 수직으로 닿아 온 길을 되돌아갑니다. 앞의 ${n-1}곳에서 한 번씩 더 반사하므로 총 ${n}+${n-1}=<strong>${2*n-1}번</strong>입니다.`
      ]);
  }
  register("t6-3",light,[20,10],[8,18]);
  register("practice-88-original",light,[15,30],[12,18]);

  function isoscelesAxes([gap,offset],hard) {
    const o=[110,32], axis1=95, axis2=axis1-gap;
    const n=ray(o,63,axis1+offset), d=ray(o,63,axis1-offset), r=ray(o,63,2*axis2-axis1-offset);
    const shown=hard?[axis1+180,axis2+360]:[axis2,axis1];
    const given=hard?180-gap:gap, midpoint=(shown[0]+shown[1])/2;
    const labels=[n,d,r].map((v,i)=>text(add(v,[[0,13],[8,8],[12,-2]][i]),"ㄴㄷㄹ"[i])).join("");
    const sketch=outline([o,n,d])+outline([o,n,r])+axis(o,ray(o,83,axis1))+axis(o,ray(o,83,axis2))+
      (hard?axis(o,ray(o,19,axis1+180)):"")+arc(o,25,...shown)+text(add(ray(o,42,midpoint),[0,4]),`${given}°`)+
      text(add(o,[0,-7]),"ㄱ")+text(add(ray(o,83,axis1),[-8,3]),"가")+text(add(ray(o,83,axis2),[15,0]),"나")+labels;
    const answer=90-gap;
    return item("삼각형 ㄱㄴㄷ은 직선 가, 삼각형 ㄱㄴㄹ은 직선 나를 대칭축으로 하는 선대칭도형입니다. 각 ㄱㄹㄷ의 크기를 구하세요.",
      svg(218,132,"공통변 ㄱㄴ을 가진 두 선대칭 삼각형",sketch),`${answer}°`,[
        ...(hard?[`두 축의 작은 각은 180°−${given}°=${gap}°입니다.`]:[]),
        `두 축에 차례로 대칭 이동하면 ㄱㄷ이 ㄱㄹ에 대응하므로 각 ㄷㄱㄹ은 ${gap}°×2=${2*gap}°입니다.`,
        `ㄱㄷ=ㄱㄴ=ㄱㄹ이므로 삼각형 ㄱㄷㄹ의 밑각은 (180°−${2*gap}°)÷2=<strong>${answer}°</strong>입니다.`
      ]);
  }
  register("practice-66-original",isoscelesAxes,[25,19],[32,24]);

  function twoSideArea([length],hard) {
    const a=[0,0],d=[length,0],g=ray(a,length,-30),foot=[g[0],0];
    const gm=[g[0],-g[1]],dm=ray(a,length,-60);
    const fit=scaleFit([a,d,g,gm,dm],211,149,25);
    const [A,D,G,R,M,footDraw]=[a,d,g,gm,dm,foot].map(fit);
    const figure=outline([G,A,D])+axis(G,footDraw)+text(add(G,[0,-8]),"ㄱ")+text(add(A,[-8,7]),"ㄴ")+
      text(add(D,[9,7]),"ㄷ")+text(add(footDraw,[0,13]),"ㄹ")+text(add(A,[16,-9]),"30°")+
      text(add(mul(add(G,footDraw),0.5),[10,2]),`${length/2}cm`,"start");
    const areaValue=length*length/4;
    const solutionFigure=outline([G,M,R,D],"#dedede")+figure+axis(A,M)+axis(footDraw,R)+
      text(add(M,[-5,-6]),"ㄷ′")+text(add(R,[1,13]),"ㄱ′");
    return item(`ㄱㄴ=ㄴㄷ인 이등변삼각형입니다. ${hard?`두 변의 길이 합은 ${2*length}cm입니다.`:`두 변은 각각 ${length}cm입니다.`} ㄴㄷ을 축으로 옮긴 ㄱ의 대응점은 ㄱ′, ㄱㄴ을 축으로 옮긴 ㄷ의 대응점은 ㄷ′입니다. 사각형 ㄱㄷ′ㄱ′ㄷ의 넓이를 구하세요.`,
      svg(211,149,"두 변이 같은 삼각형과 한 수선",figure),`${areaValue}cm²`,[
        ...(hard?[`두 변은 각각 ${2*length}÷2=${length}cm입니다.`]:[]),
        `ㄱㄱ′은 ㄴㄷ에 수직이고 길이가 ${length/2}×2=${length}cm입니다. ㄷ′ㄴㄷ은 30°의 두 배인 60°입니다.`,
        `ㄷ′에서 ㄴㄷ에 수선을 내리면 ㄴ에서 수선의 발까지의 거리는 ${length}÷2=${length/2}cm입니다. 따라서 △ㄱㄷ′ㄱ′과 △ㄱㄱ′ㄷ의 높이 합은 ${length/2}cm입니다.`,
        `두 삼각형의 넓이 합은 ${length}×${length/2}÷2=<strong>${areaValue}cm²</strong>입니다.`
      ],svg(211,149,"두 대칭점으로 완성하고 색칠한 사각형",solutionFigure));
  }
  register("practice-70-original",twoSideArea,[8],[14]);

  function shadedPair([l,h],hard) {
    const g=[0,l],r=[h,0],d=[0,0], m=[0,l-(l*l+h*h)/(2*l)];
    const middle=mul(add(g,r),0.5), axisDir=[l,h], ne=reflect(d,middle,axisDir);
    const angle=-Math.atan2(r[1]-g[1],r[0]-g[0])/pi;
    const rotate=q=>ray([0,0],Math.hypot(...q),Math.atan2(q[1],q[0])/pi+angle);
    const cc=[g,ne,d,r,m,middle].map(rotate);
    const fit=scaleFit(cc,245,140,26);
    const [G,N,D,R,M,U]=cc.map(fit);
    const geometry=outline([G,M,R],"#d6d6d6")+outline([G,N,D])+outline([R,D,N])+line(G,R)+axis(add(U,[0,-13]),add(M,[0,25]))+
      text(add(G,[-8,-7]),"ㄱ")+text(add(N,[-13,7]),"ㄴ")+text(add(D,[13,7]),"ㄷ")+text(add(R,[9,-7]),"ㄹ")+
      text(add(M,[8,7]),"ㅁ")+text(add(U,[10,-6]),"가")+text(add(M,[9,25]),"나");
    const gm=l-m[1], md=m[1], value=gm*h/2;
    const given=hard?`ㄱㄷ은 ${l}cm, ㅁㄷ은 ${md}cm, ㄷㄹ은 ${h}cm입니다.`:`ㄱㅁ은 ${gm}cm이고 ㄷㄹ은 ${h}cm입니다.`;
    return item(`삼각형 ㄱㄴㄷ과 ㄹㄷㄴ은 직선 가나에 대해 선대칭입니다. ㅁ은 두 대각선의 교점이고, 각 ㄱㄷㄹ은 직각입니다. ${given} 색칠한 삼각형의 넓이를 구하세요.`,
      svg(245,140,"선대칭 삼각형 두 개 위에 표시한 색칠 영역",geometry),`${value}cm²`,[
        ...(hard?[`ㄱㅁ은 ㄱㄷ에서 ㅁㄷ을 빼서 ${l}−${md}=${gm}cm입니다.`]:[]),
        `색칠한 삼각형의 밑변을 ㄱㅁ으로 보면 ㄷㄹ은 그 직선에 수직이므로 높이가 됩니다. 넓이는 ${gm}×${h}÷2=<strong>${value}cm²</strong>입니다.`
      ]);
  }
  register("practice-71-original",shadedPair,[20,10],[18,12]);

  function outerAngle([offset],hard) {
    const base=(180+offset)/3, apex=base-offset, g=[0,-Math.tan(base*pi)*40], nP=[-40,0], d=[40,0];
    const u=sub(d,g), v=ray([0,0],1,-offset), t=cross(sub(nP,g),v)/cross(u,v), b=add(g,mul(u,t));
    const m=mul(add(g,nP),0.5), r=[0,0];
    const fit=scaleFit([g,nP,d],193,154,22);
    const [G,N,D,B,M,R]=[g,nP,d,b,m,r].map(fit);
    const sketch=outline([G,N,D])+axis(G,R)+line(N,B)+axis(B,M)+
      text(add(G,[0,-7]),"ㄱ")+text(add(N,[-10,10]),"ㄴ")+text(add(D,[10,10]),"ㄷ")+
      text(add(R,[0,15]),"ㄹ")+text(add(M,[-9,1]),"ㅁ")+text(add(B,[9,3]),"ㅂ");
    const label=hard?`∠ㄱㄴㄷ은 ∠ㄱㄴㅂ보다 ${offset}° 큽니다.`:`∠ㅂㄴㄷ은 ${offset}°입니다.`;
    return item(`큰 삼각형 ㄱㄴㄷ과 작은 삼각형 ㅂㄱㄴ은 각각 ㄱㄹ, ㅂㅁ을 대칭축으로 하는 선대칭도형입니다. ${label} 각 ㄴㅂㄷ의 크기를 구하세요.`,
      svg(193,154,"대칭축을 표시한 큰 삼각형과 내부의 작은 삼각형",sketch),`${2*apex}°`,[
        `큰 삼각형의 밑각은 서로 같습니다. 작은 삼각형의 두 밑각도 같으므로, 큰 꼭짓각은 큰 밑각보다 ${offset}° 작습니다.`,
        `180°+${offset}°는 큰 밑각의 세 배입니다. 큰 밑각은 ${base}°, 큰 꼭짓각은 ${base}°−${offset}°=${apex}°입니다.`,
        `각 ㄴㅂㄷ은 작은 삼각형의 외각이므로 마주 보는 두 내각의 합입니다. ${apex}°×2=<strong>${2*apex}°</strong>입니다.`
      ],svg(193,154,"두 내각의 합과 같은 작은 삼각형의 외각",sketch+text(add(B,[22,12]),`${2*apex}°`,"start")));
  }
  register("practice-72-original",outerAngle,[15],[27]);
})(typeof window !== "undefined" ? window : globalThis);
