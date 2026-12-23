(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const words=(i,ko,en,zh)=>[ko,en,zh][i];
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const note=(x,y,locale,ko,en,zh)=>label(x,y,words(locale,ko,en,zh),C.muted,16);
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const blend=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
  const draw=(a,b,t,color,width=3)=>segment(a,blend(a,b,t),color,width);
  const polygon=(points,stroke,fill='none',width=2)=>'<polygon points="'+points.map(p=>p.join(',')).join(' ')+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'" stroke-linejoin="round"/>';
  const circle=(p,r,color,fill='none',width=2)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" stroke="'+color+'" fill="'+fill+'" stroke-width="'+width+'"/>';
  const vertex=(p,name,dx,dy,color=C.ink)=>dot(...p,3,{fill:color})+label(p[0]+dx,p[1]+dy,name,color,16);
  const polar=([x,y],r,angle)=>[x+r*Math.cos(angle),y-r*Math.sin(angle)];
  const angle=(o,a)=>Math.atan2(o[1]-a[1],a[0]-o[0]);
  function arc(o,r,from,to,color,width=2){
    const a=polar(o,r,from),b=polar(o,r,to);
    const sweep=(to-from+2*Math.PI)%(2*Math.PI);
    return '<path d="M '+a.join(' ')+' A '+r+' '+r+' 0 '+(sweep>Math.PI?1:0)+' 0 '+b.join(' ')+'" stroke="'+color+'" fill="none" stroke-width="'+width+'" stroke-linecap="round"/>';
  }

  function rhombusHeight(step,t,locale){
    const a=[39,227],p=[117,227],b=[117,123],c=[247,123],d=[169,227];
    let art=polygon([a,b,c,d],C.blue,'#eaf1f8')+vertex(a,'A',-9,22)+vertex(b,'B',-10,-10)+
      vertex(c,'C',11,-10)+vertex(d,'D',10,22)+vertex(p,'P',0,22);
    if(step>=1)art+=mark('rhombus-base',draw(a,d,step===1?part(t,0,.72):1,C.blue)+
      label(79,253,'3',C.blue,17)+label(144,253,'2',C.blue,17)+label(363,117,'AD = AB = 5',C.blue,22));
    if(step>=2)art+=mark('rhombus-height',polygon([a,b,p],C.teal,'#d9ece7')+
      draw(b,p,step===2?part(t,0,.75):1,C.teal)+segment([117,217],[107,217],C.teal,1.5)+
      segment([107,217],[107,227],C.teal,1.5)+label(134,178,'4',C.teal,18)+label(365,167,'√(5² − 3²) = 4',C.teal,21));
    if(step===3)art+=mark('rhombus-area',note(363,209,locale,'밑변 × 높이','Base × height','底 × 高')+write(365,247,['5 × 4 = 20'],t,{size:22}));
    return art;
  }
  rhombusHeight.prompt=['밑변을 먼저 구하고, 수직인 높이를 찾아보자.',
    'Find the base and then the perpendicular height.',
    '先求底边长，再找垂直的高。'];

  function diceComplement(step,t,locale){
    const u=26,x=45,y=54;
    let art='';
    for(let row=1;row<=6;row++)for(let col=1;col<=6;col++){
      const sum=row+col,hit=sum===7;
      art+=rect(x+(col-1)*u,y+(row-1)*u,u,u,{fill:hit?'#d9ece7':'#f6f8fa',stroke:hit?C.teal:C.line,width:1})+
        label(x+(col-.5)*u,y+(row-.5)*u+5,sum,hit?C.teal:C.muted,13);
    }
    art+=mark('dice-sum-seven',note(348,102,locale,'합이 7인 경우','Outcomes summing to 7','点数和为7')+
      frac(349,148,'6','36',{color:C.teal,size:25}));
    if(step>=2)art+=mark('dice-complement',note(347,200,locale,'한 번도 합이 7이 아닐 확률','Chance of no 7 at all','一次也没有和为7的概率')+
      label(321,250,'(',C.blue,25)+frac(348,242,'5','6',{color:C.blue,size:23})+label(377,250,')ⁿ',C.blue,24));
    if(step===3)art+=mark('four-roll-threshold',frac(66,267,'125','216',{color:C.gold,size:18})+
      label(104,275,'>',C.gold,17)+frac(125,267,'1','2',{color:C.ink,size:18})+label(151,275,'>',C.teal,17)+
      frac(185,267,'625','1296',{color:C.teal,size:18})+write(422,249,['n = 4'],t,{size:20}));
    return art;
  }
  diceComplement.prompt=['합이 7인 칸을 찾아 놓고, 한 번도 나오지 않는 경우를 세어 보자.',
    'Mark the sums of 7, then find the chance of missing them every time.',
    '标出点数和为7的格，再求一直没有掷出的概率。'];

  function tiltedSquare(step,t,locale){
    const u=28,at=([x,y])=>[39+u*x,247-u*y];
    const [a,b,c,d,p]=[[4,0],[1,4],[5,7],[8,3],[29/4,4]].map(at);
    const foot=at([1,0]),base=at([0,0]),top=at([0,4]);
    let art=rect(top[0],top[1],8*u,4*u,{fill:'#f5f7f9',stroke:C.ink,width:1.7})+
      polygon([a,b,c,d],C.blue)+vertex(a,'A',0,20)+vertex(b,'B',-10,-6)+vertex(c,'C',3,-12)+vertex(d,'D',14,5)+
      label(218,270,'8',C.muted,16)+label(279,196,'4',C.muted,16);
    art+=mark('tilted-square-legs',draw(b,foot,step===1?part(t,0,.65):1,C.blue)+segment(foot,a,C.blue)+
      label(87,195,'4',C.blue,17)+label(110,238,'3',C.blue,17)+label(331,101,'√(5² − 4²) = 3',C.blue,19));
    if(step>=2)art+=mark('tilted-square-vertices',vertex(base,'O',-12,18,C.muted)+note(366,142,locale,'정사각형의 꼭짓점','Square vertices','正方形顶点')+
      label(365,175,'B(1, 4)   C(5, 7)',C.ink,17)+label(365,203,'A(4, 0)   D(8, 3)',C.ink,17));
    if(step>=3){
      art+=mark('excluded-triangle',group(polygon([b,c,p],C.gold,'#f1dec3')+
        segment(b,p,C.gold,2.7)+vertex(p,'P',0,-10,C.gold),'opacity="'+(step===3?part(t,0,.68):1)+'"')+
        segment(at([5,4]),c,C.gold,1.8,'4 4')+label(194,101,'3',C.gold,16));
      if(step===3)art+=note(365,232,locale,'빠지는 삼각형의 밑변','Base of outer triangle','外部三角形的底')+frac(365,260,'25','4',{color:C.gold,size:19});
    }
    if(step===4)art+=mark('tilted-square-overlap',group(polygon([a,b,p,d],C.teal,'#d9ece7')+
      vertex(a,'A',0,20)+vertex(b,'B',-10,-6)+vertex(d,'D',14,5),'opacity="'+part(t,0,.72)+'"')+
      note(365,235,locale,'겹치는 넓이','Common area','重叠面积')+write(365,267,[['125','8']],t,{size:23}));
    return art;
  }
  tiltedSquare.prompt=['정사각형에서 직사각형 밖에 있는 삼각형의 넓이를 빼 보자.',
    'Subtract the triangle that extends beyond the top of the rectangle.',
    '从正方形中减去伸出长方形上方的三角形。'];

  function gridPatterns(step,t,locale){
    const u=31,x=144,y=58;
    const examples=step===1?[[1,1],[2,2],[3,3]]:step===5?[[1,1],[3,1],[2,2],[2,3]]:[[1,1],[1,3],[3,3]];
    const at=([a,b])=>[x+u*a,y+u*b];
    const has=(a,b)=>examples.some(p=>p[0]===a&&p[1]===b);
    let art='';
    for(let row=0;row<5;row++)for(let col=0;col<5;col++)art+=rect(...at([col,row]),u,u,{
      fill:has(col,row)?'#b4d9d1':row>0&&row<4&&col>0&&col<4?'#fcfdfe':'#f2f4f7',stroke:C.line,width:1});
    art+=mark('inner-grid',rect(...at([1,1]),3*u,3*u,{fill:'none',stroke:C.blue,width:2}));
    if(step===1)art+=note(383,148,locale,'안쪽 3 × 3에만 색칠','Fill only the inner 3 × 3','只在内侧 3 × 3 涂色');
    if(step===2){
      const atCenter=at([2,2]);
      art+=mark('closed-neighbourhood',rect(...atCenter,u,u,{fill:'#f6e9d5',stroke:C.gold,width:2})+
        note(378,136,locale,'중앙에서 보는 세 칸','The three cells it sees','中心能看到的三格')+
        examples.map(p=>draw([atCenter[0]+15.5,atCenter[1]+15.5],blend(at(p),at([p[0]+1,p[1]+1]),.5),part(t,0,.75),C.gold,1.8)).join(''));
    }
    if(step===3)art+=mark('four-sides-reached',rect(...at([1,1]),3*u,3*u,{fill:'none',stroke:C.teal,width:3})+
      note(377,131,locale,'네 경계에 모두 걸쳐요','All four sides reached','同时到达四条边'));
    if(step===4)art+=mark('grid-pattern-count',label(264,259,'84 − 80 + 16 + 2 = 22',C.teal,22)+
      note(383,143,locale,'빠진 경계의 수로 세기','Count via missing sides','按漏掉的边计数'));
    if(step===5)art+=mark('four-cell-rejected',rect(...at([2,1]),u,u,{fill:'#f6e2c2',stroke:C.gold,width:2.6})+
      label(222,110,'+',C.gold,19)+note(385,137,locale,'윗변 가운데도 색칠돼요','Top middle also fills','上边中间格也会涂色')+
      label(385,180,'22',C.teal,25));
    return art;
  }
  gridPatterns.prompt=['처음 세 칸이 네 경계에 모두 걸치면 왜 중앙만 남는지 확인해 보자.',
    'See why reaching all four sides with three cells leaves only the centre.',
    '观察为什么三个格子触及四边时，变换后只有中心格涂色。'];

  function inscribedRhombus(step,t,locale){
    const deg=Math.PI/180,r=84,d=[151,211],a=polar(d,r,0),g=polar(d,r,Math.PI),c=polar(d,r,46*deg);
    const e=blend(d,c,.5),b=[c[0]+r,c[1]],u=[b[0]-g[0],b[1]-g[1]];
    const f=blend(g,b,(a[0]-g[0])*u[0]/(u[0]*u[0]+u[1]*u[1]));
    let art=polygon([a,b,c,d],C.blue,'#edf3f9')+segment(b,e,C.teal)+segment(a,f,C.gold)+
      vertex(a,'A',10,19)+vertex(b,'B',14,0)+vertex(c,'C',0,-13)+vertex(d,'D',3,21)+
      vertex(e,'E',-12,-10)+vertex(f,'F',-5,22);
    art+=mark('extend-rhombus-line',draw(d,g,step===1?part(t,0,.63):1,C.muted)+
      draw(e,g,step===1?part(t,.05,.85):1,C.teal)+vertex(g,'G',-6,20)+
      polygon([g,d,e],C.gold)+polygon([b,c,e],C.gold)+note(386,94,locale,'두 삼각형이 합동','Congruent triangles','两个三角形全等'));
    if(step>=2){
      const onAF=polar(f,10,angle(f,a)),onFG=polar(f,10,angle(f,g));
      const squareCorner=[onAF[0]+onFG[0]-f[0],onAF[1]+onFG[1]-f[1]];
      art+=mark('diameter-circle',segment(onAF,squareCorner,C.gold,1.6)+segment(squareCorner,onFG,C.gold,1.6)+group(circle(d,r,C.muted,'none',1.7),'opacity="'+(step===2?part(t,0,.76):1)+'"')+
        label(383,132,'DG = DC = DA',C.blue,19));
    }
    if(step>=3){
      art+=mark('central-and-inscribed-angles',draw(d,c,1,C.gold)+draw(f,c,step===3?part(t,0,.7):1,C.teal)+
        arc(d,28,46*deg,Math.PI,C.gold)+label(110,174,'134°',C.gold,15)+
        arc(f,26,angle(f,c),angle(f,g),C.teal)+label(174,166,'67°',C.teal,15)+
        label(385,178,'134° ÷ 2 = 67°',C.teal,19));
    }
    if(step===4)art+=mark('rhombus-angle-bfc',arc(f,39,angle(f,b),angle(f,c),C.blue)+label(253,121,'113°',C.blue,17)+
      label(385,229,'180° − 67° = 113°',C.blue,21));
    return art;
  }
  inscribedRhombus.prompt=['BE를 연장해 F와 C가 놓이는 원을 찾아보자.',
    'Extend BE to find a circle through F and C.',
    '延长 BE，找出经过 F 与 C 的圆。'];

  function concentricTangencies(step,t,locale){
    const o=[135,154],u=13,centre=[o[0]+5*u,o[1]];
    let art=circle(o,8*u,C.blue,'#f3f7fb')+circle(o,2*u,C.blue,'#e1ecf5')+
      vertex(o,'O',-11,20,C.blue);
    if(step===1)art+=mark('concentric-centre-distance',note(367,114,locale,'원점과 원의 중심 사이 거리','Distance from O to the centre','原点到所求圆圆心的距离')+
      label(367,159,words(locale,'d = r + 2 또는 |r − 2|','d = r + 2 or |r − 2|','d = r + 2 或 |r − 2|'),C.blue,19)+label(367,200,words(locale,'d = r + 8 또는 |r − 8|','d = r + 8 or |r − 8|','d = r + 8 或 |r − 8|'),C.blue,19));
    if(step===2)art+=mark('two-tangent-radii',circle(centre,3*u,C.teal,'none',2.3)+
      circle([o[0]-3*u,o[1]],5*u,C.gold,'none',2.3)+note(365,124,locale,'가능한 반지름과 거리','Possible radius and distance','可行的半径与距离')+
      label(365,164,'(r, d) = (3, 5)',C.teal,21)+label(365,203,'(r, d) = (5, 3)',C.gold,21));
    if(step>=3){
      art+=mark('third-tangent-circle',circle(centre,Math.sqrt(3)*u,C.gold,'#f2e3cf',1.8)+vertex(centre,'(5, 0)',16,31,C.gold)+
        note(367,113,locale,'세 번째 원의 중심까지 거리','Distance to the third centre','到第三个圆的圆心的距离')+
        label(367,150,words(locale,'r − √3 또는 r + √3','r − √3 or r + √3','r − √3 或 r + √3'),C.gold,21));
    }
    if(step>=4){
      for(const [r,d,color] of [[3,5,C.teal],[5,3,C.gold]]){
        art+=circle(o,d*u,color,'none',1.7);
        for(const distance of [r-Math.sqrt(3),r+Math.sqrt(3)]){
          const px=(d*d+25-distance*distance)/10,py=Math.sqrt(d*d-px*px);
          art+=dot(o[0]+px*u,o[1]+py*u,3.6,{fill:color})+dot(o[0]+px*u,o[1]-py*u,3.6,{fill:color});
        }
      }
      art+=mark('eight-tangent-centres',note(375,193,locale,'반지름마다 중심이 네 개','Four centres for each radius','每种半径有四个圆心'));
    }
    if(step===5)art+=mark('tangent-area-total',write(365,246,['4 × 9π + 4 × 25π = 136π'],t,{size:17}));
    return art;
  }
  concentricTangencies.prompt=['접하는 조건으로 반지름을 먼저 구하고 가능한 중심을 세어 보자.',
    'Use tangency to find the possible radii and then count their centres.',
    '先利用相切条件求可能的半径，再计数圆心。'];

  function antSteps(step,t,locale){
    const o=[85,224],u=120,b=[205,224],c=[85,104],d=[205,104];
    let art='';
    if(step<3){
      art=polygon([o,b,d,c],C.blue,'#eef4fb')+segment(c,b,C.blue,1.9);
      if(step===1){
        art+=mark('time-diagonal',polygon([b,c,d],C.teal,'#d9ece7')+label(216,242,'t₁',C.ink,17)+label(66,101,'t₂',C.ink,17)+
          note(369,130,locale,'두 번째에서 멈추는 영역','Stops after two steps','第二步后停止的区域')+frac(369,182,'1','2',{color:C.teal,size:24}));
      }else{
        art+=mark('two-distance-triangle',polygon([b,c,d],C.teal,'#d9ece7')+label(216,242,'x₁',C.ink,17)+label(68,101,'x₂',C.ink,17)+
          label(363,134,'x₁ + x₂ > 1',C.teal,23)+frac(369,182,'1','2',{color:C.teal,size:24}));
      }
    }else{
      const at=([a,b,c])=>[99+u*(a+.47*b),225-u*(c+.35*b)];
      for(const axis of [0,1,2])for(const j of [0,1])for(const k of [0,1]){
        const base=[0,0,0];base[(axis+1)%3]=j;base[(axis+2)%3]=k;
        const tip=base.slice();tip[axis]=1;
        art+=segment(at(base),at(tip),C.line,1.45);
      }
      const O=at([0,0,0]),A=at([1,0,0]),B=at([0,1,0]),D=at([0,0,1]);
      art+=mark('three-distance-tetrahedron',group(polygon([O,A,D],C.teal,'#d9ece7')+
        polygon([A,B,D],C.teal,'#c6e1d9')+label(A[0]+8,A[1]+20,'x₁',C.ink,16)+
        label(B[0]-9,B[1]-9,'x₂',C.ink,16)+label(D[0]-14,D[1]-6,'x₃',C.ink,16),'opacity="'+(step===3?part(t,.05,.72):1)+'"')+
        label(368,121,'x₁ + x₂ + x₃ ≤ 1',C.teal,20)+frac(369,163,'1','6',{color:C.teal,size:23}));
    }
    if(step===4)art+=mark('combined-ant-probability',write(369,231,[['1','4'],' + ',['5','12'],' = ',['2','3']],t,{size:23}));
    return art;
  }
  antSteps.prompt=['이동 횟수를 먼저 정하고, 거리의 합을 정사각형과 정육면체에서 보자.',
    'Fix the number of steps, then compare distances in the square and cube.',
    '先确定步数，再在正方形和正方体中观察距离之和。'];

  function attainableSlope(step,t,locale){
    const at=([x,y])=>[48+.29*x,242-1.55*y],points=[[0,0],[100,50],[300,50],[400,0],[800,100],[900,50]];
    const pos=points.map(at);
    let art=segment(at([0,0]),at([970,0]),C.line,1.5)+segment(at([0,-8]),at([0,117]),C.line,1.5)+
      label(342,246,'x',C.muted,16)+label(38,57,'y',C.muted,16);
    if(step<=2){
      art+=mark('equal-endpoint-values',segment(pos[2],pos[5],C.muted,1.6,'4 4')+
        vertex(pos[2],'300',0,19,C.blue)+vertex(pos[5],'900',0,19,C.blue)+
        label(377,125,'f(300) = f(900)',C.blue,20)+label(375,171,'|f(800) − f(400)| ≤ 100',C.teal,17));
      if(step===2)art+=mark('composed-bound',note(377,206,locale,'조건을 한 번 더 적용','Apply the bound again','再用一次距离条件')+label(378,244,'100 ÷ 2 = 50',C.teal,21));
    }else{
      for(const [i,p] of pos.entries()){
        if(i>0)art+=draw(pos[i-1],p,step===3?part(t,(i-1)/5,i/5):1,C.blue,2.5);
        art+=dot(...p,3.2,{fill:C.blue});
      }
      art+=segment(at([900,50]),at([960,50]),C.blue,2,'4 4');
      for(const [i,delta] of [20,19,19,20,-12,19].entries())art+=label(pos[i][0],pos[i][1]+delta,points[i][0],C.muted,14);
      art+=mark('piecewise-witness',note(388,135,locale,'각 구간의 기울기','Slopes of the segments','各段斜率')+
        label(383,171,'|m| ≤ ½',C.blue,21));
      if(step===4)art+=mark('slope-bound-attained',segment(pos[0],pos[1],C.teal,3.1)+
        label(381,211,'f(100) − f(0)',C.teal,17)+write(386,247,['50'],t,{size:24}));
    }
    return art;
  }
  attainableSlope.prompt=['상한을 구한 다음, 그 값에 실제로 도달하는 그래프를 그려 보자.',
    'Find the upper bound, then draw a graph that attains it.',
    '先求上限，再画出能达到上限的函数图像。'];

  function absoluteDifferenceOperation(step,t,locale){
    let scene=mark('operation-left-expression',label(240,57,'x ♢ y = |x − y|',C.ink,23)+
      rect(37,86,406,49,{rx:7,fill:'#e8f1fa'})+
      label(240,118,'1 ♢ (2 ♢ 3) = 1 ♢ 1 = 0',C.blue,22));
    if(step>=2)scene+=mark('operation-right-expression',
      rect(37,148,406,49,{rx:7,fill:'#e4f3ed'})+
      label(240,180,'(1 ♢ 2) ♢ 3 = 1 ♢ 3 = 2',C.teal,22));
    if(step===3)scene+=mark('operation-subtract-results',write(240,257,['0 − 2 = −2'],t,{size:25}));
    return scene;
  }
  absoluteDifferenceOperation.prompt=['괄호 안의 절댓값부터 계산하자.',
    'Evaluate the absolute differences inside the parentheses first.',
    '先算括号里的绝对值。'];

  function evenDigitCounts(step,t,locale){
    const rows=[
      [words(locale,'뒤 두 자리의 홀짝이 같음','Same parity in last two places','后两位同奇偶'),words(locale,'짝수','Even','偶数'),'50 × 4'],
      [words(locale,'뒤 두 자리의 홀짝이 다름','Different parities in last two places','后两位奇偶不同'),words(locale,'홀수','Odd','奇数'),'50 × 5']
    ];
    let scene=label(292,59,words(locale,'백의 자리','Hundreds digit','百位'),C.muted,17);
    for(const [i,[description,digit,count]] of rows.slice(0,step===1?1:2).entries()){
      const y=99+55*i;
      scene+=mark('even-digits-case-'+i,rect(23,y-18,434,45,{rx:6,fill:i?'#e1f0e9':'#e9f1fa'})+
        label(139,y+10,description,C.muted,15)+label(291,y+10,digit,C.blue,18)+
        (step===3?label(399,y+10,count,C.teal,20):''));
    }
    if(step===3)scene+=mark('even-digits-total',write(240,253,['200 + 250 = 450'],t,{size:25}));
    return scene;
  }
  evenDigitCounts.prompt=['십의 자리와 일의 자리의 홀짝에 따라 백의 자리를 정하자.',
    'Use the last two digits to determine the parity of the hundreds digit.',
    '根据后两位的奇偶性确定百位的奇偶性。'];

  function numberedHiccupIntervals(step,t,locale){
    let scene=mark('hiccup-count-gaps',segment([45,129],[434,129],C.line,2)+
      [54,130,207,430].map((x,i)=>dot(x,129,5,{fill:i===3?C.teal:C.blue})+
        label(x,163,['1','2','3','700'][i],i===3?C.teal:C.blue,19)).join('')+
      label(308,129,'…',C.muted,22)+label(240,66,words(locale,'딸꾹질 사이 간격은 699개','699 gaps between hiccups','两次打嗝之间的间隔共有699个'),C.muted,20)+
      label(93,106,'5 s',C.blue,16)+label(170,106,'5 s',C.blue,16));
    if(step>=2)scene+=mark('hiccup-seconds-to-minutes',label(241,211,'699 × 5 = 3495 s = 58 min 15 s',C.blue,20));
    if(step===3)scene+=mark('hiccup-clock-time',write(240,265,['4:58:15 p.m.'],t,{size:24}));
    return scene;
  }
  numberedHiccupIntervals.prompt=['첫 번째부터 700번째까지 5초 간격이 몇 번인지 세어 보자.',
    'Count the five-second gaps from the first hiccup to the 700th.',
    '数从第一次到第700次打嗝之间有多少个5秒间隔。'];

  function cancelSquareRootProduct(step,t,locale){
    let scene=mark('square-product-factor-denominator',
      label(240,47,'1 − 1/n² = (1 − 1/n)(1 + 1/n)',C.blue,23)+label(240,82,'n = 3, 5, 7',C.muted,18));
    if(step>=2)scene+=mark('square-product-simplify-quotient',frac(150,134,'1 + 1/n','1 − 1/n',{color:C.blue,size:22})+
      label(240,139,'=',C.muted,22)+frac(330,134,'n + 1','n − 1',{color:C.teal,size:22}));
    if(step===3)scene+=mark('square-product-cancel-neighbours',
      frac(104,217,'4','2',{color:C.blue,size:20})+label(152,222,'×',C.muted)+
      frac(199,217,'6','4',{color:C.blue,size:20})+label(243,222,'×',C.muted)+
      frac(291,217,'8','6',{color:C.blue,size:20})+label(343,222,'= 4',C.teal,20)+
      label(240,273,'√4 = 2',C.teal,23));
    return scene;
  }
  cancelSquareRootProduct.prompt=['제곱한 뒤 분모를 인수분해하고 약분하자.',
    'Square the expression, then factor the denominators and cancel.',
    '先将原式平方，再分解分母并约分。'];

  function overlappingOnes(step,t,locale){
    let scene=mark('ones-single-overlap',['1','1','1'].map((digit,i)=>label(146+32*i,66,digit,C.blue,24)).join('')+
      label(300,66,'= R',C.muted,18)+
      ['1','1','1','0','0'].map((digit,i)=>label(82+32*i,108,digit,C.teal,24)).join('')+
      label(305,108,'= 10ᵏR',C.muted,19)+segment([68,125],[224,125],C.line,2)+
      ['1','1','2','1','1'].map((digit,i)=>label(82+32*i,160,digit,i===2?C.gold:C.blue,24)).join(''));
    if(step>=2)scene+=mark('ones-factorisation',label(240,208,'R + 10ᵏR = R(10ᵏ + 1)',C.blue,23));
    if(step===3)scene+=mark('ones-no-primes',label(240,260,words(locale,'두 인수가 모두 1보다 커요.','Both factors are greater than 1.','两个因数都大于1。'),C.teal,20));
    return scene;
  }
  overlappingOnes.prompt=['1이 늘어선 두 수를 한 자리만 겹치게 더해 보자.',
    'Add two strings of ones so that they overlap in exactly one place.',
    '把两个只含1的数相加，让它们只重叠一位。'];

  function factorPairRoots(step,t,locale){
    let scene=mark('roots-product-thirty-six',label(240,53,'uv = 36',C.ink,24)+
      ['(1, 36)','(2, 18)','(3, 12)','(4, 9)','(6, 6)'].map((v,i)=>
        rect(31+i*86,94,74,48,{rx:6,fill:i===4&&step>=2?'#f2e4dc':'#e7f1f8'})+
        label(68+i*86,124,v,i===4&&step>=2?C.gold:C.blue,16)).join(''));
    if(step>=2)scene+=mark('roots-distinct-signs',label(240,183,
      words(locale,'서로 다른 두 근은 부호가 같아요.','Distinct roots have the same sign.','两个不同的根同号。'),C.muted,19));
    if(step===3)scene+=mark('roots-eight-values',label(240,221,'±37, ±20, ±15, ±13',C.blue,21)+
      label(240,263,words(locale,'k는 8가지','8 values of k','k 有8个取值'),C.teal,22));
    return scene;
  }
  factorPairRoots.prompt=['근의 곱이 36인 약수 쌍을 찾고 같은 근을 빼자.',
    'Find factor pairs of 36 and discard the repeated root.',
    '找出乘积为36的因数对，排除重根。'];

  function multiplesInBlocks(step,t,locale){
    let scene=mark('multiples-one-or-two-per-block',[[1,10,'7'],[11,20,'14'],[21,30,'21, 28']].map(([a,b,m],i)=>{
      const x=93+147*i;
      return rect(x-60,68,120,75,{rx:7,fill:i===2?'#e1f0e9':'#e7eff8'})+
        label(x,96,a+'–'+b,C.muted,18)+label(x,127,m,C.teal,25);
    }).join(''));
    if(step>=2)scene+=mark('multiples-total',label(240,191,'7 × 142 = 994',C.blue,23));
    if(step===3)scene+=mark('multiples-extra-count',write(240,258,['142 − 100 = 42'],t,{size:25}));
    return scene;
  }
  multiplesInBlocks.prompt=['열 개씩 묶은 각 구간에서 7의 배수가 한 개 또는 두 개임을 이용하자.',
    'Use that each block of ten contains one or two multiples of seven.',
    '利用每组十个数中有一个或两个7的倍数。'];

  function telescopingFactorials(step,t,locale){
    let scene=mark('factorial-rewrite-term',frac(107,63,'k','(k + 1)!',{color:C.blue,size:18})+label(175,67,'=',C.muted)+
      frac(236,63,'1','k!',{color:C.blue,size:18})+label(290,67,'−',C.muted)+frac(361,63,'1','(k + 1)!',{color:C.blue,size:18}));
    if(step>=2)scene+=mark('factorial-adjacent-cancellation',
      label(79,150,'(1 −',C.ink,22)+frac(124,145,'1','2!',{color:C.blue,size:17})+
      label(160,150,') + (',C.ink,22)+frac(206,145,'1','2!',{color:C.blue,size:17})+
      label(241,150,'−',C.ink,22)+frac(281,145,'1','3!',{color:C.blue,size:17})+label(329,150,') + …',C.ink,22)+
      segment([110,154],[137,135],C.gold,2)+segment([191,154],[220,135],C.gold,2));
    if(step===3)scene+=mark('factorial-endpoints',label(118,227,'1 −',C.blue,21)+frac(191,221,'1','2022!',{color:C.blue,size:20})+
      label(333,226,'1 + 2022 = 2023',C.teal,20));
    return scene;
  }
  telescopingFactorials.prompt=['각 항을 두 단위분수의 차로 바꾸어 서로 없어지는 항을 확인하자.',
    'Write each term as the difference of two unit fractions and see what cancels.',
    '把各项写成两个单位分数的差，找出相消的项。'];

  function minimumMode(step,t,locale){
    const data=step===4?['1','3','9','11','11']:['a','b','m','m + 2','m + 2'];
    let scene=mark('mode-ordered-values',data.map((v,i)=>{
      const x=54+i*93;
      return rect(x-39,64,78,49,{rx:6,fill:i>=3?'#e3f2eb':'#e8f1f9'})+
        label(x,96,v,i>=3?C.teal:C.blue,21);
    }).join(''));
    if(step>=2)scene+=mark('mode-mean-equation',label(240,154,'a + b = 2m − 14',C.blue,22));
    if(step>=3)scene+=mark('mode-positive-lower-bound',label(240,204,'a + b ≥ 3  ⇒  m ≥ 9',C.blue,22));
    if(step===4)scene+=mark('mode-minimum-attained',label(240,260,words(locale,'가능한 최소 최빈값은 11','The least possible mode is 11','最小可能众数是11'),C.teal,22));
    return scene;
  }
  minimumMode.prompt=['다섯 수를 작은 순서로 놓고 중앙값과 최빈값의 자리를 찾아보자.',
    'Order the five values and locate the median and the mode.',
    '把五个数从小到大排好，再找中位数和众数的位置。'];

  function salesContrapositive(step,t,locale){
    const larger=words(locale,'유클리드고보다 큰 학교','Larger than Euclid HS','规模大于欧几里得高中');
    const less=words(locale,'판매량은 유클리드고 이하','Sales at most Euclid’s','销量不超过欧几里得高中');
    let scene=mark('sales-original-implication',label(125,96,larger,C.blue,17)+label(238,96,'→',C.muted,22)+label(359,96,less,C.blue,17));
    if(step>=2)scene+=mark('sales-contrapositive-implication',
      label(127,171,words(locale,'판매량이 유클리드고보다 많음','Sales exceed Euclid’s','销量超过欧几里得高中'),C.teal,17)+
      label(240,171,'→',C.muted,22)+label(360,171,words(locale,'유클리드고보다 크지 않음','No larger than Euclid','规模不大于欧几里得高中'),C.teal,17));
    if(step===3)scene+=mark('sales-choice-b',label(240,249,'B',C.teal,26));
    return scene;
  }
  salesContrapositive.prompt=['명제의 조건과 결론을 부정하고 순서를 바꿔 대우를 만들자.',
    'Negate both parts of the implication and reverse their order.',
    '把条件和结论分别否定并交换位置，得到逆否命题。'];

  function primeCubes(step,t,locale){
    let scene=mark('prime-cubes-midpoint',label(241,60,'m − 1, m + 1',C.ink,23)+
      label(241,109,'(m + 1)³ − (m − 1)³ = 6m² + 2',C.blue,22));
    if(step>=2)scene+=mark('prime-cubes-midpoint-value',label(240,159,'6m² + 2 = 31106  ⇒  m = 72',C.teal,20));
    if(step===3)scene+=mark('prime-cubes-next-prime',
      label(143,216,'71, 73',C.blue,20)+label(286,216,'74–78',C.muted,20)+label(391,216,'79',C.teal,23)+
      write(240,269,['7 + 9 = 16'],t,{size:23}));
    return scene;
  }
  primeCubes.prompt=['두 소수의 가운데 수로 세제곱의 차를 간단히 나타내자.',
    'Use the midpoint of the two primes to simplify the difference of cubes.',
    '用两个素数的中间数化简立方差。'];

  function sumFreeDifferences(step,t,locale){
    let scene=mark('sum-free-smallest-element',label(240,52,'S = {m, …, s, …}',C.ink,23)+
      label(240,90,'s − m > 0',C.blue,22));
    if(step>=2)scene+=mark('sum-free-disjoint-differences',
      rect(57,123,155,56,{rx:7,fill:'#e8f2fa'})+rect(262,123,167,56,{rx:7,fill:'#e0efe9'})+
      label(133,158,'S',C.blue,23)+label(345,158,'{s − m}',C.teal,23)+
      label(240,157,'∩',C.muted,21)+label(240,202,'S ∩ {s − m} = ∅',C.teal,21));
    if(step>=3)scene+=mark('sum-free-size-bound',label(240,232,'k + (k − 1) ≤ 25  ⇒  k ≤ 13',C.blue,20));
    if(step===4)scene+=mark('sum-free-size-attained',label(240,273,'{13, 14, …, 25}',C.teal,23));
    return scene;
  }
  sumFreeDifferences.prompt=['최솟값과의 차가 원래 집합에 들어갈 수 있는지 생각해 보자.',
    'Check whether any difference from the minimum can belong to the original set.',
    '检查每个数与最小元素的差能否属于原集合。'];

  function constantPartialSumRatio(step,t,locale){
    let scene=mark('partial-sums-arithmetic-form',label(240,48,'Sₙ = n(a + n − 1)',C.ink,23)+
      frac(105,102,'S₃ₙ','Sₙ',{color:C.blue,size:19})+label(155,107,'=',C.muted)+
      frac(276,102,'3(a + 3n − 1)','a + n − 1',{color:C.blue,size:21}));
    if(step>=2)scene+=mark('partial-sums-coefficient-match',label(240,170,'3(a + 3n − 1) = c(a + n − 1)',C.blue,22)+
      label(240,205,'9n = cn  ⇒  c = 9',C.teal,20));
    if(step===3)scene+=mark('partial-sums-first-term',label(143,260,'a = 1',C.blue,20)+
      write(337,260,['S₂₀ = 20² = 400'],t,{size:21}));
    return scene;
  }
  constantPartialSumRatio.prompt=['두 부분합의 비가 일정하므로 n의 계수와 상수항을 각각 비교하자.',
    'Use the constant ratio to compare coefficients of n and constant terms.',
    '利用部分和的比是定值，分别比较 n 的系数与常数项。'];

  function smallPrimeRemainders(step,t,locale){
    let scene=mark('prime-remainders-parity-mod-three',label(240,48,words(locale,'확인할 소수','Primes to test','需要检查的质数'),C.muted,17)+
      label(240,78,'2, 3, 5, 7',C.blue,24)+
      label(240,123,'2⁶⁰⁶ − 1,  2⁶⁰⁷ + 1:  0 (mod 3)',C.blue,20));
    if(step>=2)scene+=mark('prime-remainders-mod-five',label(240,165,'2⁶⁰⁶ + 1,  2⁶⁰⁷ + 3⁶⁰⁷:  0 (mod 5)',C.gold,18));
    if(step>=3)scene+=mark('prime-remainders-survivor',
      [2,3,5,7].map((p,i)=>{
        const x=70+i*113;
        return rect(x-45,189,90,47,{rx:6,fill:'#e6f2eb'})+
          label(x,210,'mod '+p,C.muted,15)+label(x,231,String([1,1,2,1][i]),C.teal,18);
      }).join(''));
    if(step===4)scene+=mark('prime-remainders-result',write(241,279,['2⁶⁰⁷ − 1'],t,{size:25}));
    return scene;
  }
  smallPrimeRemainders.prompt=['작은 소수로 나눈 거듭제곱의 나머지가 어떻게 반복되는지 보자.',
    'Use the repeating remainders of powers to test each small prime.',
    '用幂的余数循环逐一检查这些小质数。'];

  function binaryMatrixRank(step,t,locale){
    let scene=mark('binary-matrices-total',label(127,52,'2⁹ = 512',C.ink,24)+
      label(345,52,words(locale,'전체 행렬','All matrices','所有矩阵'),C.muted,18));
    if(step>=2)scene+=mark('binary-matrices-nonzero-rows',label(127,98,'7 × 6 × 5 = 210',C.blue,21)+
      label(345,98,words(locale,'서로 다른 영이 아닌 행','Distinct nonzero rows','互不相同的非零行'),C.muted,17));
    if(step>=3)scene+=mark('binary-matrices-disjoint-support',label(240,147,'(1, 0, 0) + (0, 1, 1) = (1, 1, 1)',C.teal,20));
    if(step>=4)scene+=mark('binary-matrices-dependent-orders',label(240,188,'(3 + 3) × 6 = 36',C.gold,21));
    if(step===5)scene+=mark('binary-matrices-nonzero-solutions',label(143,244,'210 − 36 = 174',C.blue,20)+
      write(342,245,['512 − 174 = 338'],t,{size:20}));
    return scene;
  }
  binaryMatrixRank.prompt=['세 행이 서로 다른 경우 중 한 행이 나머지 두 행의 합이 되는 경우를 세어 보자.',
    'For distinct rows, count when one row equals the sum of the other two.',
    '在各行不同的情况下，数出一行等于另两行之和的情形。'];

  function combinePolynomialRemainders(step,t,locale){
    let scene=mark('polynomial-first-remainder',label(240,57,'P(x) = x + 2 + (x² + x + 1)(ux + v)',C.ink,22));
    if(step>=2)scene+=mark('polynomial-second-remainder',label(240,113,'x² ≡ −1 (mod x² + 1)',C.blue,21)+
      label(240,149,'P(x) ≡ (v + 1)x + 2 − u',C.teal,22));
    if(step>=3)scene+=mark('polynomial-minimum-degree',label(240,191,'u = v = 1',C.blue,20)+
      label(240,225,'P(x) = x³ + 2x² + 3x + 3',C.teal,22));
    if(step===4)scene+=mark('polynomial-square-coefficients',write(240,278,['1² + 2² + 3² + 3² = 23'],t,{size:21}));
    return scene;
  }
  combinePolynomialRemainders.prompt=['첫 번째 나머지를 식에 넣고 두 번째 나머지로 계수를 정하자.',
    'Build in the first remainder and use the second to find the coefficients.',
    '先把第一个余式写进表达式，再用第二个余式确定系数。'];

  function binaryGroupsOfThree(step,t,locale){
    let scene=mark('binary-groups-use-base-eight',label(240,53,'2³ᵐ = 8ᵐ',C.ink,24)+
      label(240,95,'7S₃ₘ = 1 + 6 × 8ᵐ',C.blue,23));
    if(step>=2)scene+=mark('binary-octal-blocks',
      label(90,148,'…',C.muted,22)+
      ['110','110','111'].map((str,i)=>{
        const x=165+104*i;
        return rect(x-41,126,82,45,{rx:6,fill:i===2?'#e1efe8':'#e7f0f8'})+label(x,155,str,C.blue,25)+
          label(x,191,i===2?'7₈':'6₈',C.teal,18);
      }).join(''));
    if(step===3)scene+=mark('binary-weighted-bits',[0,1,1,0].map((bit,i)=>{
      const x=117+83*i;
      return label(x,219,String(2019+i),C.muted,14)+label(x,243,String(bit),C.blue,20);
    }).join('')+write(240,282,['0 + 2 + 4 + 0 = 6'],t,{size:22}));
    return scene;
  }
  binaryGroupsOfThree.prompt=['이진수 세 자리씩을 팔진수 한 자리와 연결해 보자.',
    'Match each three-bit binary block with one octal digit.',
    '把每三位二进制数与一位八进制数对应起来。'];

  window.GFIELDProcessAMC10B2022=Object.freeze({
    1:absoluteDifferenceOperation,2:rhombusHeight,3:evenDigitCounts,4:numberedHiccupIntervals,
    5:cancelSquareRootProduct,6:overlappingOnes,7:factorPairRoots,8:multiplesInBlocks,
    9:telescopingFactorials,10:minimumMode,11:salesContrapositive,12:diceComplement,13:primeCubes,
    14:sumFreeDifferences,15:constantPartialSumRatio,16:tiltedSquare,17:smallPrimeRemainders,
    18:binaryMatrixRank,19:gridPatterns,20:inscribedRhombus,21:combinePolynomialRemainders,
    22:concentricTangencies,23:antSteps,24:attainableSlope,25:binaryGroupsOfThree
  });
})();
