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
  const poly=(points,stroke,fill='none',width=2)=>'<polygon points="'+points.map(p=>p.join(',')).join(' ')+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'" stroke-linejoin="round"/>';
  const circle=(p,r,color,fill='none',width=2)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" stroke="'+color+'" fill="'+fill+'" stroke-width="'+width+'"/>';
  const vertex=(p,name,dx,dy,color=C.ink)=>dot(...p,3.25,{fill:color})+label(p[0]+dx,p[1]+dy,name,color,16);
  const path=(points,color,width=2)=>'<polyline points="'+points.map(p=>p.join(',')).join(' ')+'" stroke="'+color+'" fill="none" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const polar=([x,y],r,angle)=>[x+r*Math.cos(angle),y-r*Math.sin(angle)];

  function rotatePoint(step,t,locale){
    const at=([x,y])=>[133+28*x,207-28*y];
    const a=at([-1,-2]),o=at([3,1]),b=at([0,5]),start=Math.atan2(-3,-4),turn=Math.PI/2;
    let art=segment(at([-3,0]),at([5.9,0]),C.line,1.5)+segment(at([0,-2.6]),at([0,6.5]),C.line,1.5)+
      vertex(a,'(−1, −2)',-10,17,C.blue)+vertex(o,'(3, 1)',29,-12,C.ink);
    art+=mark('rotation-displacement',segment(o,a,C.blue,2.6)+note(371,120,locale,'회전 중심에서 출발점까지','Displacement from centre','从中心到起始点的向量')+label(373,155,'(−4, −3)',C.blue,22));
    if(step>=2){
      const p=step===2?part(t,0,.82):1;
      const end=polar(o,140,start-turn*p);
      const trace=Array.from({length:19},(_,i)=>polar(o,140,start-turn*p*i/18));
      art+=mark('clockwise-quarter-turn',segment(o,end,C.gold,2.7)+path(trace,C.gold,1.7)+dot(...end,3.7,{fill:C.gold})+
        note(373,192,locale,'시계 방향 90°','90° clockwise','顺时针90°')+label(373,221,'(−3, 4)',C.gold,21));
    }
    if(step===3)art+=mark('rotated-point-result',vertex(b,'(0, 5)',-29,-12,C.teal)+
      label(371,266,'(3, 1) + (−3, 4) = (0, 5)',C.teal,17));
    return art;
  }
  rotatePoint.prompt=['회전 중심과 점을 이은 선분을 시계 방향으로 90° 돌려 보자.',
    'Rotate the segment from the centre to the point by 90° clockwise.',
    '将从中心到该点的线段顺时针旋转90°。'];

  function implicitCurves(step,t,locale){
    const o=[155,154],u=53,at=([x,y])=>[o[0]+u*x,o[1]-u*y],max=1.9;
    let art=segment(at([-2.2,0]),at([2.2,0]),C.line,1.5)+segment(at([0,-2.25]),at([0,2.25]),C.line,1.5)+
      label(280,174,'x',C.muted,16)+label(140,33,'y',C.muted,16)+dot(...o,2.5,{fill:C.muted});
    if(step===1)art+=mark('equation-completed-square',label(358,143,'(y² − 1)² = (x²)²',C.blue,22));
    if(step>=2){
      const samples=Array.from({length:57},(_,i)=>-max+max*i/28);
      const prog=step===2?part(t,.03,.82):1;
      art+=mark('circle-hyperbola-branches',group(circle(o,u,C.teal,'none',2.5)+
        path(samples.map(x=>at([x,Math.sqrt(1+x*x)])),C.gold,2.5)+path(samples.map(x=>at([x,-Math.sqrt(1+x*x)])),C.gold,2.5),'opacity="'+prog+'"')+
        label(361,111,'y² − x² = 1',C.gold,22)+label(361,156,'x² + y² = 1',C.teal,22));
    }
    if(step===3)art+=mark('curve-union',dot(...at([0,1]),4,{fill:C.ink})+dot(...at([0,-1]),4,{fill:C.ink})+
      note(364,211,locale,'두 그래프의 합집합','Union of both curves','两条曲线的并集'));
    return art;
  }
  implicitCurves.prompt=['제곱을 풀었을 때 나오는 두 식을 각각 그려 보자.',
    'Graph the two equations obtained from the equality of squares.',
    '将平方相等所得的两条方程分别画出来。'];

  function parabolaAngle(step,t,locale){
    const at=([x,y])=>[146+11*x,65-11*y];
    const a=at([-5,0]),b=at([0,-15]),c=at([3,0]),o=at([0,0]);
    let art=segment(at([-8.5,0]),at([9.5,0]),C.line,1.5)+segment(at([0,-19]),at([0,4]),C.line,1.5)+
      path(Array.from({length:71},(_,i)=>{const x=-5.4+8.8*i/70;return at([x,x*x+2*x-15]);}),C.blue,2.2)+
      vertex(a,'A',-12,-13)+vertex(b,'B',12,22)+vertex(c,'C',13,-13)+vertex(o,'O',12,-10,C.muted);
    art+=mark('quadratic-intercepts',label(369,109,'(x + 5)(x − 3)',C.blue,22)+
      label(364,143,'A(−5, 0), C(3, 0)',C.ink,17)+label(364,173,'B(0, −15)',C.ink,17));
    if(step>=2)art+=mark('vertical-angle-split',draw(b,a,step===2?part(t,0,.78):1,C.teal)+draw(b,c,step===2?part(t,0,.78):1,C.gold)+
      segment(o,b,C.muted,1.5,'4 4')+frac(70,156,'1','3',{color:C.teal,size:19})+frac(202,156,'1','5',{color:C.gold,size:19}));
    if(step===3)art+=mark('sum-of-tangents',note(372,221,locale,'탄젠트 덧셈 공식','Tangent addition formula','正切加法公式')+
      write(371,259,[['4','7']],t,{size:24}));
    return art;
  }
  parabolaAngle.prompt=['세 절편을 찍고, y축이 ∠ABC를 나누는 두 각을 비교해 보자.',
    'Mark the intercepts and use the vertical line to split angle ABC.',
    '标出三个坐标轴交点，再用竖直射线把 ∠ABC 分开。'];

  function binaryArray(step,t,locale){
    const x=83,y=49,u=45;
    let art='';
    for(let row=0;row<4;row++)for(let col=0;col<4;col++){
      let value='';
      if(row===3||col===3)value='1';
      else if(step>=2&&(row===0||col===0))value='0';
      else if(step>=3)value=row+col>=3?'1':'0';
      art+=rect(x+col*u,y+row*u,u,u,{fill:value==='1'?'#dbeee9':'#f7f9fb',stroke:C.line,width:1.2})+
        label(x+col*u+u/2,y+row*u+u/2+6,value,value==='1'?C.teal:C.muted,20);
    }
    for(let i=0;i<4;i++)art+=label(x-16,y+(i+.5)*u+6,i+1,C.blue,17)+label(x+(i+.5)*u,y+4*u+23,i+1,C.blue,17);
    art+=mark('full-row-and-column',rect(x+3*u,y,u,4*u,{fill:'none',stroke:C.teal,width:2})+
      rect(x,y+3*u,4*u,u,{fill:'none',stroke:C.teal,width:2}));
    if(step===1)art+=note(373,138,locale,'합이 4인 행과 열','Row and column totalling 4','和为4的行与列');
    if(step===2)art+=mark('zero-row-and-column',rect(x,y,3*u,u,{fill:'none',stroke:C.gold,width:2})+
      rect(x,y,u,3*u,{fill:'none',stroke:C.gold,width:2})+note(373,138,locale,'남은 부분의 합이 0인 행과 열','Remaining row and column: 0s','剩余部分和为0的行与列'));
    if(step===3)art+=mark('forced-binary-grid',rect(x+u,y+u,2*u,2*u,{fill:'none',stroke:C.gold,width:2})+
      note(375,140,locale,'가운데 네 칸도 정해져요','The last four entries are fixed','最后四格也已确定'));
    if(step===4)art+=mark('row-column-permutations',note(379,127,locale,'행과 열을 각각 배열','Permute rows and columns','分别排列行与列')+
      label(377,167,'4! × 4!',C.blue,23)+write(378,220,['576'],t,{size:26}));
    return art;
  }
  binaryArray.prompt=['행과 열을 합의 순서로 놓고, 먼저 정해지는 칸을 찾아보자.',
    'Sort the rows and columns by their totals and look for the entries forced first.',
    '按行和、列和排序，找出最先能确定的格。'];

  function midpointHexagon(step,t,locale){
    const o=[155,153],u=48,h=Math.sqrt(3),at=([x,y])=>[o[0]+u*x,o[1]-u*y];
    const vertices=[[-1,h],[1,h],[2,0],[1,-h],[-1,-h],[-2,0]].map(at);
    const [, ,c, , ,f]=vertices,g=at([0,h]),b=at([0,-h]);
    let art=poly(vertices,C.blue,'#edf4fa')+
      vertices.map((v,i)=>vertex(v,'ABCDEF'[i],(v[0]-o[0])*.13,(v[1]-o[1])*.16+5)).join('');
    art+=mark('hexagon-equilateral-parts',vertices.map(p=>segment(o,p,C.line,1.35,'4 4')).join('')+
      label(178,121,'2',C.blue,16));
    if(step>=2)art+=mark('hexagon-midpoints',vertex(g,'G',0,-13,C.teal)+vertex(b,'H',0,22,C.teal)+
      segment(g,b,C.teal,1.5,'4 4')+segment(f,c,C.teal,1.5,'4 4')+
      label(367,131,'G(0, √3), H(0, −√3)',C.teal,16)+label(368,164,'C(2, 0), F(−2, 0)',C.blue,16));
    if(step===3)art+=mark('inner-quadrilateral-perimeter',group(poly([g,c,b,f],C.teal,'none',3),'opacity="'+part(t,0,.65)+'"')+
      label(369,211,'√(2² + (√3)²) = √7',C.teal,18)+write(370,249,['4√7'],t,{size:24}));
    return art;
  }
  midpointHexagon.prompt=['정육각형을 정삼각형으로 나누고 중점을 찍어 보자.',
    'Split the hexagon into equilateral triangles and locate the midpoints.',
    '把正六边形分成等边三角形，再标出两个中点。'];

  function centroidTriangle(step,t,locale){
    const at=([a,b])=>[143+59*a,234-59*b];
    const h=Math.sqrt(3),A=at([1,0]),E=at([0,0]),C1=at([-1,0]),G=at([.5,h/2]),B=at([1.5,3*h/2]),D=blend(B,C1,.5);
    let art=poly([A,B,C1],C.blue,'#eaf2fa')+segment(A,D,C.line,1.6,'4 4')+
      vertex(A,'A',10,19)+vertex(E,'E',0,19)+vertex(C1,'C',-10,18)+vertex(B,'B',11,-8)+vertex(G,'G',-13,-9);
    art+=mark('equilateral-centroid-triangle',poly([A,G,E],C.teal,'#d9eee9')+
      vertex(G,'G',-13,-9,C.teal)+vertex(E,'E',0,19,C.teal)+note(369,100,locale,'정삼각형 AGE','Equilateral triangle AGE','等边三角形 AGE'));
    if(step>=2)art+=mark('median-two-to-one',draw(G,B,step===2?part(t,0,.83):1,C.teal)+vertex(D,'D',-13,-4)+
      label(373,141,'BG = 2GE',C.teal,23)+label(331,174,'B(',C.teal,18)+frac(355,166,'3','2',{color:C.teal,size:16})+label(375,174,',',C.teal,18)+frac(403,166,'3√3','2',{color:C.teal,size:16})+label(431,174,')',C.teal,18));
    if(step>=3){
      const foot=at([1.5,0]);
      art+=mark('centroid-cosine',segment(B,foot,C.gold,2,'4 4')+draw(C1,foot,step===3?part(t,0,.75):1,C.gold)+
        frac(170,274,'5','2',{color:C.gold,size:18})+
        label(344,221,'cos C =',C.ink,18)+frac(423,214,'5√13','26',{color:C.teal,size:20}));
    }
    if(step===4)art+=mark('centroid-final-sum',write(384,264,['5 + 26 + 13 = 44'],t,{size:18}));
    return art;
  }
  centroidTriangle.prompt=['정삼각형과 중선 위에서 G와 B의 위치를 정해 보자.',
    'Use the equilateral triangle and the median to locate G and B.',
    '利用等边三角形和中线确定 G 与 B 的位置。'];

  function heptagonChords(step,t,locale){
    const o=[148,154],r=101,points=Array.from({length:7},(_,i)=>polar(o,r,i*2*Math.PI/7));
    const [a,b]=points;
    let art=circle(o,r,C.line,'#f6f9fc',1.6)+poly(points,C.blue)+vertex(o,'O',-12,18)+vertex(a,'A',12,8,C.blue);
    art+=mark('heptagon-one-chord',poly([o,a,b],C.gold,'#f5e9d6')+label(169,147,'θ',C.gold,17)+
      label(375,101,'d² = 2 − 2 cos θ',C.gold,20));
    if(step>=2)art+=mark('heptagon-fourth-power',label(374,154,'d⁴ = 4(1 − 2 cos θ + cos² θ)',C.teal,16));
    if(step>=3){
      art+=mark('heptagon-rotational-sum',points.slice(2).map(v=>draw(o,v,step===3?part(t,0,.8):1,C.teal,1.7)).join('')+
        label(359,193,'Σ cos θ = 0',C.teal,18)+label(359,224,'Σ cos 2θ = 0',C.teal,18));
    }
    if(step===4)art+=mark('heptagon-chord-total',write(367,263,['7 × 42 ÷ 2 = 147'],t,{size:19}));
    return art;
  }
  heptagonChords.prompt=['한 꼭짓점에서 뻗는 현부터 계산한 뒤 일곱 꼭짓점으로 넓혀 보자.',
    'Start with the chords from one vertex, then count from all seven vertices.',
    '先计算从一个顶点出发的弦，再扩展到七个顶点。'];

  function hexagonCutouts(step,t,locale){
    const root=Math.sqrt(3),h=root-.5,v=2.5-root,u=79,at=([x,y])=>[151+u*x,151-u*y];
    const base=[[-.5,-.5],[.5,-.5],[1,root/2-.5],[.5,h],[-.5,h],[-1,root/2-.5]];
    const rotate=([x,y],n)=>[[x,y],[-y,x],[-x,-y],[y,-x]][n];
    const quadrant=[[.5,h],[v,v],[h,.5]];
    const outline=[0,3,2,1].flatMap(turn=>quadrant.map(p=>at(rotate(p,turn))));
    const top=at([-h,h]);
    let art=poly(outline,C.blue,'#edf4fa',2.7);
    for(let i=0;i<4;i++)art+=poly(base.map(p=>at(rotate(p,i))),C.line,'none',1.35);
    art+=poly([[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(at),C.blue,'#f7fafa',1.8);
    art+=mark('outer-hexagon-height',segment(at([0,0]),at([0,h]),C.teal,2.1,'4 4')+
      note(369,100,locale,'중심에서 바깥쪽 변까지','Centre to outer edge','中心到外侧边')+label(369,132,'h = √3 − ½',C.teal,20));
    if(step>=2){
      art+=mark('hexagon-notch-intersection',draw(at([.5,h]),at([v,v]),step===2?part(t,0,.8):1,C.gold)+
        draw(at([h,.5]),at([v,v]),step===2?part(t,.12,.93):1,C.gold)+vertex(at([v,v]),'(v, v)',9,-9,C.gold)+
        segment(at([0,0]),at([h,h]),C.gold,1.45,'4 4')+label(326,169,'v =',C.gold,18)+frac(354,162,'5','2',{color:C.gold,size:15})+label(396,169,'− √3',C.gold,18));
    }
    if(step>=3){
      art+=mark('four-corner-cutouts',rect(...top,2*h*u,2*h*u,{fill:'none',stroke:C.muted,width:1.7})+
        [0,1,2,3].map(i=>poly([[.5,h],[h,h],[h,.5],[v,v]].map(p=>at(rotate(p,i))),C.gold,'#f3e3c8',1.8)).join('')+
        segment(at([h,h]),at([v,v]),C.gold,1.65,'4 4')+
        note(370,206,locale,'모서리 네 곳을 빼요','Remove the four corners','减去四个角的缺口'));
    }
    if(step===4)art+=mark('concave-polygon-area',label(369,238,'A = 16√3 − 23',C.teal,20)+
      write(371,268,['16 + 3 − 23 = −4'],t,{size:17}));
    return art;
  }
  hexagonCutouts.prompt=['외곽을 둘러싼 정사각형을 그리고 네 모서리에서 빠지는 넓이를 구해 보자.',
    'Draw the enclosing square and find the four areas to subtract.',
    '画出外接正方形，求四个需要减去的角部面积。'];

  function arithmeticTermMaximumGap(step,t,locale){
    let scene=mark('sequence-log-exponent',label(240,53,'a₇ = 2ᵏ,  k = a₇ − 27',C.blue,23)+
      label(240,103,'2ᵏ − k = 27',C.teal,25));
    if(step>=2)scene+=mark('sequence-unique-term-seven',label(132,161,'k = 5',C.blue,22)+
      label(348,161,'a₇ = 32',C.teal,23));
    if(step===3)scene+=mark('sequence-max-gap-min-term',label(240,204,'32 − 7d ≥ 1  ⇒  d ≤ 4',C.ink,21)+
      write(240,265,['a₂ = 32 − 5 × 4 = 12'],t,{size:23}));
    return scene;
  }
  arithmeticTermMaximumGap.prompt=['일곱 번째 항을 먼저 구하고 가능한 가장 큰 공차를 찾자.',
    'Find the term at index seven, then use the largest possible common difference.',
    '先求下标为7的项，再找最大的公差。'];

  function conjugateCubeRoots(step,t,locale){
    const o=[153,155],r=82,z=polar(o,r,2*Math.PI/3),w=polar(o,r,4*Math.PI/3),one=polar(o,r,0);
    let scene=segment([48,155],[268,155],C.line)+segment([153,53],[153,253],C.line)+
      circle(o,r,C.line,'#f4f8fc',1.4)+
      mark('conjugates-unit-circle',segment(o,z,C.blue,2.2)+segment(o,w,C.gold,2.2)+
        vertex(z,'z',-14,-7,C.blue)+vertex(w,'w',-14,11,C.gold)+vertex(one,'1',13,18,C.teal)+
        label(362,94,'t² + t + 1 = 0',C.blue,22));
    if(step>=2)scene+=mark('conjugates-cube-equals-one',label(355,161,'z³ = w³ = 1',C.teal,22));
    if(step===3)scene+=mark('conjugates-power-sum',write(352,232,['1 + 1 = 2'],t,{size:26}));
    return scene;
  }
  conjugateCubeRoots.prompt=['서로 켤레인 두 복소수를 세제곱하면 어떤 값이 되는지 확인하자.',
    'Find what happens when the two conjugate complex numbers are cubed.',
    '检查两个共轭复数的立方分别是什么。'];

  function fourDiceFailureCases(step,t,locale){
    const die=(x,y,v,fill,color)=>rect(x-27,y-22,54,43,{rx:7,fill,stroke:C.line,width:1.5})+label(x,y+7,v,color,20);
    let scene=mark('four-dice-no-high-roll',
      [84,168,252,336].map(x=>die(x,83,'≤ 4','#e8f0f9',C.blue)).join('')+
      frac(416,80,'16','81',{color:C.blue,size:17}));
    if(step>=2)scene+=mark('four-dice-only-one-qualifies',
      [84,168,252,336].map((x,i)=>die(x,155,i===0?'> 4':'≤ 2',i===0?'#f3e7d4':'#e5f1eb',i===0?C.gold:C.teal)).join('')+
      frac(416,152,'4','81',{color:C.blue,size:17})+
      label(221,197,words(locale,'큰 눈이 나오는 위치는 네 곳','The high roll has four possible positions','较大点数可出现在四个位置'),C.muted,16));
    if(step===3)scene+=mark('four-dice-success-probability',label(90,252,'1 −',C.ink,21)+
      frac(143,245,'16','81',{color:C.blue,size:19})+label(188,251,'−',C.ink,21)+
      frac(230,245,'4','81',{color:C.blue,size:19})+label(275,251,'=',C.muted,21)+
      frac(333,245,'61','81',{color:C.teal,size:22}));
    return scene;
  }
  fourDiceFailureCases.prompt=['두 조건을 만족하지 않는 경우를 서로 겹치지 않게 나누자.',
    'Split the ways to fail into two disjoint cases.',
    '把不满足条件的情形分成两个互不重叠的情况。'];

  function twoExponentialEquations(step,t,locale){
    let scene=mark('exponential-transform-variable',label(126,61,'u = log₂ y',C.ink,22)+
      label(352,61,'y = 2ᵘ',C.blue,22)+label(240,110,'log₂ x = 2⁶ ÷ 2ᵘ',C.teal,23));
    if(step>=2)scene+=mark('exponential-complete-square',label(240,164,'u(6 − u) = 7',C.blue,23)+
      label(240,199,'(u − 3)² = 2',C.teal,23));
    if(step===3)scene+=mark('exponential-select-larger-root',
      label(134,256,'3 − √2',C.blue,22)+write(354,257,['3 + √2'],t,{size:26}));
    return scene;
  }
  twoExponentialEquations.prompt=['밑을 2로 맞추고 log₂ y에 대한 이차방정식을 만들자.',
    'Rewrite with base 2 to get a quadratic in log₂ y.',
    '把式子统一成以2为底，得到关于 log₂ y 的二次方程。'];

  const prior=window.GFIELDProcessAMC10B2022;
  window.GFIELDProcessAMC12B2022=Object.freeze({
    1:prior[1],2:prior[2],3:prior[6],4:prior[7],5:rotatePoint,6:prior[8],7:prior[10],
    8:implicitCurves,9:arithmeticTermMaximumGap,10:midpointHexagon,11:conjugateCubeRoots,
    12:fourDiceFailureCases,13:prior[16],14:parabolaAngle,15:prior[17],16:twoExponentialEquations,
    17:binaryArray,18:prior[19],19:centroidTriangle,20:prior[21],21:prior[22],22:prior[23],
    23:prior[25],24:heptagonChords,25:hexagonCutouts
  });
})();
