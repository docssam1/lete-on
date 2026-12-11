(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const words=(locale,ko,en,zh)=>[ko,en,zh][locale];
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const show=(name,body,t)=>mark(name,group(body,'opacity="'+t+'"'));
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const draw=(a,b,t,color,width=3)=>segment(a,[mix(a[0],b[0],t),mix(a[1],b[1],t)],color,width);
  const polygon=(points,color=C.ink,fill='none',width=2)=>'<polygon points="'+points.map(p=>p.join(',')).join(' ')+'" stroke="'+color+'" fill="'+fill+'" stroke-width="'+width+'" stroke-linejoin="round"/>';
  const vertex=(p,name,dx,dy,color=C.ink)=>dot(...p,3.4,{fill:color})+label(p[0]+dx,p[1]+dy,name,color);

  function tiledSquare(step,t,locale){
    const origin=[41,57],u=23;
    const tiles=[[0,0,7,2,'D'],[7,0,1,6,'A'],[5,6,3,2,'E'],[0,2,5,6,'C'],[5,2,2,4,'B']];
    let scene=tiles.map(([x,y,w,h,name])=>rect(origin[0]+x*u,origin[1]+y*u,w*u,h*u,{
      fill:name==='B'?'#d9eeea':'#f4f8fc',stroke:C.ink,width:1.5
    })+(step===3?label(origin[0]+(x+w/2)*u,origin[1]+(y+h/2)*u+6,name,name==='B'?C.teal:C.ink,19):'')).join('');
    scene+=segment([41,44],[225,44],C.blue,2)+label(133,36,'8',C.blue,19);
    if(step===1)scene+=mark('tile-area',label(360,105,words(locale,'다섯 넓이의 합','Sum of tile areas','五块面积之和'),C.muted,17)+
      label(360,144,'6 + 8 + 30 + 14 + 6 = 64',C.ink,15)+label(360,194,'√64 = 8',C.blue,22));
    if(step>=2)scene+=mark('two-border-edges',draw([41,57],[202,57],step===2?part(t,0,.51):1,C.blue,3.5)+
      draw([202,57],[225,57],step===2?part(t,.49,1):1,C.gold,3.5));
    if(step>=2)scene+=label(362,104,words(locale,'B가 바깥에 있다면','If B is on the outside','若 B 位于外侧'),C.muted,17)+
      rect(283,125,80,29,{fill:'#dcecf8',stroke:C.blue})+rect(363,125,80,29,{fill:'#f8e6d6',stroke:C.gold})+
      label(323,146,'4',C.blue)+label(402,146,step===2?'?':'4',C.gold);
    if(step===3)scene+=mark('central-tile',rect(156,103,46,92,{fill:'none',stroke:C.teal,width:3})+
      label(365,198,words(locale,'다른 변에 길이 4가 없어','No other tile has a side of 4','其他长方形没有长为4的边'),C.ink,16)+
      label(365,229,words(locale,'가운데는 B','B goes in the middle','B 在中间'),C.teal,20));
    return scene;
  }
  tiledSquare.prompt=['바깥 정사각형의 한 변을 이루는 직사각형 두 개를 보자.',
    'Look at the two rectangles that meet along each outside edge.',
    '观察拼成正方形外边的两个长方形。'];

  function latticeLayers(step,t,locale){
    const k=step>=2?4:3, origin=[146,148],u=22;
    const at=(x,y)=>[origin[0]+x*u,origin[1]-y*u];
    let scene=polygon([at(k,0),at(0,k),at(-k,0),at(0,-k)],C.blue,'#edf3fa');
    scene+=segment(at(-5,0),at(5,0),C.line,1.4)+segment(at(0,-5),at(0,5),C.line,1.4);
    if(step===2)scene+=mark('lattice-edge',draw(at(k,0),at(0,k),part(t,0,.85),C.gold,3.5));
    let points='';
    for(let x=-k;x<=k;x++)for(let y=-k;y<=k;y++){
      const d=Math.abs(x)+Math.abs(y);
      if(d>k||(step<3&&d!==k))continue;
      points+=dot(...at(x,y),d===0?4.4:3.4,{fill:d===k?C.blue:d%2===0?C.gold:C.teal});
    }
    scene+=mark(step===3?'lattice-filled':'lattice-shell',points);
    if(step===1)scene+=label(373,132,'|x| + |y| = k',C.blue,22)+label(374,171,'k = 3',C.ink,20);
    if(step===2)scene+=label(371,102,words(locale,'한 변에 k + 1개','k + 1 points per edge','每边 k + 1 个点'),C.gold,17)+
      label(371,147,'4(k + 1) − 4 = 4k',C.ink,18)+label(371,190,'k = 4 → 16',C.teal,21);
    if(step===3)scene+=mark('layer-sum',label(369,108,words(locale,'원점과 스무 층','Origin and 20 layers','原点和二十层'),C.muted,17)+
      label(373,152,'1 + 4(1 + 2 + … + 20)',C.ink,15)+write(373,202,['1 + 4 × 210 = 841'],t,{size:19}));
    return scene;
  }
  latticeLayers.prompt=['원점으로부터 택시 거리가 같은 격자점을 한 층씩 세어 보자.',
    'Count the lattice points in layers of equal taxicab distance.',
    '逐层统计到原点的出租车距离相同的格点。'];

  function pairTable(step,t,locale){
    const limits=[14,12,10,8,8,8,8], choices=[1,2,3,4,3,2,1];
    let scene=label(260,32,words(locale,'작은 수가 7인 경우부터 짝짓기','Match the most restricted entries first','先配对限制最多的数'),C.muted,18);
    const heading=[words(locale,'작은 수','Smaller','较小数'),words(locale,'짝의 범위','Range','配对范围'),words(locale,'선택 수','Choices','选择数')];
    for(let j=0;j<3;j++)scene+=label([123,269,412][j],66,heading[j],C.muted,16);
    const n=[0,4,7][step-1];
    for(const [i,a] of [7,6,5,4,3,2,1].entries()){
      const y=84+i*24, filled=i<n;
      const color=i===0?C.gold:C.blue;
      let row=rect(58,y,407,24,{fill:filled?'#eef5f8':C.paper,stroke:C.line,width:1})+
        label(123,y+17,a,C.ink,16);
      if(filled)row+=label(268,y+17,limits[i]===14?'14':limits[i]+'–14',color,15)+
        label(412,y+17,choices[i],C.teal,17);
      scene+=mark('pair-row-'+a,row);
    }
    if(step===1)scene+=mark('pair-halves',label(262,275,'1–7 ↔ 8–14',C.teal,22));
    if(step===2)scene+=mark('restricted-pairs',label(263,275,'7 ↔ 14      6 ↔ 12, 13',C.teal,20));
    if(step===3)scene+=mark('pair-total',write(260,277,['1 × 2 × 3 × 4 × 3 × 2 × 1 = 144'],t,{size:20}));
    return scene;
  }
  pairTable.prompt=['1부터 14까지를 짝지을 때 가장 선택지가 적은 수부터 보자.',
    'Pair the numbers from 1 to 14, beginning with the most restricted number.',
    '将1到14两两配对，先处理选择最少的数。'];

  function tetrahedron(step,t,locale){
    const a=[48,232],b=[253,232],c=[70,115],d=[143,54],m=[150.5,232];
    let scene=polygon([a,c,b],C.ink,'#eaf1f7')+polygon([a,d,b],C.ink,'#dbe9f5')+
      polygon([a,d,c],C.ink,'#f5f8fc')+segment(c,b,C.muted,1.6,'5 4');
    scene+=vertex(a,'A',-14,11)+vertex(b,'B',11,16)+vertex(c,'C',-14,-3)+vertex(d,'D',2,-13)+vertex(m,'M',0,21,C.teal);
    scene+=mark('face-altitudes',draw(c,m,step===1?part(t,0,.75):1,C.blue)+
      draw(d,m,step===1?part(t,.18,.88):1,C.teal)+segment(c,d,C.gold,2.4));
    if(step===1)scene+=label(369,153,words(locale,'M은 AB의 중점','M is the midpoint of AB','M 为 AB 的中点'),C.muted,17);
    if(step>=2){
      const p=[373,165],q=[317,85.8],s=[429,85.8];
      scene+=show('cross-section',polygon([p,q,s],C.blue,'#d9eeea')+
        vertex(p,'M',0,19)+vertex(q,'C',-13,-8)+vertex(s,'D',13,-8)+
        label(373,74,'s',C.gold,17)+label(313,142,'s√3 ÷ 2',C.blue,14)+label(432,142,'s√3 ÷ 2',C.teal,14),
        step===2?part(t,0,.8):1);
    }
    if(step===3)scene+=mark('tetrahedron-cosine',label(358,217,'cos ∠CMD',C.muted,17)+
      frac(343,253,'s² ÷ 2','3s² ÷ 2',{color:C.ink,size:16})+label(392,257,'=',C.teal,20)+
      frac(429,253,'1','3',{color:C.teal,size:21}));
    return scene;
  }
  tetrahedron.prompt=['정사면체에서 두 면의 높이를 이으면 어떤 삼각형이 생길까?',
    'Connect the two face altitudes to identify the triangle inside the tetrahedron.',
    '连接两个面的高，找出正四面体内部的三角形。'];

  function diskSweep(step,t,locale){
    const a=[229,223],b=[112,67],unit=Math.hypot(b[0]-a[0],b[1]-a[1])/5;
    const length=5*unit,angle=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
    const local=(x,y)=>[a[0]+x*Math.cos(angle*Math.PI/180)-y*Math.sin(angle*Math.PI/180),
      a[1]+x*Math.sin(angle*Math.PI/180)+y*Math.cos(angle*Math.PI/180)];
    let scene=segment([48,223],[297,223],C.line,1.5)+segment([112,255],[112,28],C.line,1.5);
    if(step===1){
      const centre=local(length*part(t,0,1),0);
      scene+=mark('moving-unit-disk',dot(...centre,unit,{fill:'#d9eeea',stroke:C.teal})+dot(...centre,3,{fill:C.teal})+
        segment(centre,[centre[0]+unit,centre[1]],C.teal)+label(centre[0]+unit/2,centre[1]-8,'1',C.teal,15));
    }
    if(step>=2){
      const shape=rect(0,-unit,length,unit*2,{fill:'#e2eef8',stroke:C.blue})+
        '<path d="M 0 '+(-unit)+' A '+unit+' '+unit+' 0 0 0 0 '+unit+' Z" fill="#f8e7d6" stroke="'+C.gold+'"/>'+
        '<path d="M '+length+' '+unit+' A '+unit+' '+unit+' 0 0 0 '+length+' '+(-unit)+' Z" fill="#f8e7d6" stroke="'+C.gold+'"/>';
      scene+=show('swept-region','<g transform="translate('+a.join(' ')+') rotate('+angle+')">'+shape+'</g>',
        step===2?part(t,0,.75):1);
    }
    scene+=segment(a,b,C.blue,2,'4 4')+vertex(a,'3',4,19)+vertex(b,'4i',-12,-8);
    if(step===1)scene+=label(372,141,words(locale,'반지름 1인 원판','Unit disk','单位圆盘'),C.teal,20);
    if(step>=2)scene+=label(374,108,words(locale,'가운데 직사각형','Middle rectangle','中间的长方形'),C.muted,17)+
      label(374,141,'5 × 2 = 10',C.blue,20)+label(374,187,words(locale,'반원 두 개','Two semicircles','两个半圆'),C.gold,17)+
      label(374,218,'π × 1² = π',C.gold,19);
    if(step===3)scene+=show('sweep-area',label(373,258,'10 + π ≈ 13',C.teal,21),part(t,0,.7));
    return scene;
  }
  diskSweep.prompt=['복소평면에서 반지름 1인 원판의 중심을 두 점 사이로 움직여 보자.',
    'Move the centre of the unit disk along the segment in the complex plane.',
    '在复平面上沿线段移动单位圆盘的圆心。'];

  function reciprocalTrapezium(step,t,locale){
    const origin=[146,144],u=Math.sqrt(5),v=u,unit=40;
    const at=(x,y)=>[origin[0]+unit*x,origin[1]-unit*y];
    const p=at(u,v),q=at(u,-v),s=at(u/10,-v/10),w=at(u/10,v/10);
    let scene=segment(at(-3,0),at(3.2,0),C.line,1.5)+segment(at(0,-3),at(0,3),C.line,1.5);
    if(step>=2)scene+=show('reciprocal-trapezium',polygon([p,q,s,w],C.blue,'#dcecf8')+
      vertex(w,'z₂⁻¹',-29,-14,C.teal)+vertex(s,'z₁⁻¹',-29,23,C.teal),
      step===2?part(t,0,.84):1);
    if(step===4){
      const reflect=([x,y])=>[2*origin[0]-x,y];
      scene+=show('negative-maximizer',polygon([p,q,s,w].map(reflect),C.gold,'#f8e7d6')+
        label(65,36,'c < 0',C.gold,16)+label(224,36,'c > 0',C.blue,16),part(t,0,.65));
    }
    scene+=vertex(p,'z₁',18,-8,C.blue)+vertex(q,'z₂',17,18,C.blue);
    if(step===1)scene+=mark('conjugate-roots',segment(p,q,C.blue,2.4)+label(370,124,'z₁, z₂ = u ± vi',C.blue,21)+
      label(370,163,'u² + v² = 10',C.ink,20)+label(370,199,'c = 2u',C.teal,20));
    if(step===2)scene+=label(372,105,words(locale,'두 평행한 변','Parallel sides','两条平行边'),C.muted,16)+
      label(372,139,'2v, 2v ÷ 10',C.blue,20)+
      label(372,182,words(locale,'두 변의 거리','Distance between sides','两边之间的距离'),C.muted,16)+
      label(372,216,'9|u| ÷ 10',C.teal,20);
    if(step>=3)scene+=mark('trapezium-maximum',label(372,105,words(locale,'사다리꼴 넓이가 최대일 때','Maximum trapezoid area','梯形面积最大时'),C.muted,16)+
      label(372,140,'2|u|v ≤ u² + v²',C.ink,20)+label(372,175,'|u| = v = √5',C.teal,21));
    if(step===4)scene+=mark('both-maximizers',label(373,221,'c = ±2√5',C.teal,21)+
      label(374,253,words(locale,'가장 가까운 보기 4.5','Closest choice: 4.5','最接近的选项：4.5'),C.ink,16));
    return scene;
  }
  reciprocalTrapezium.prompt=['켤레복소수와 그 역수의 위치를 찍어 사다리꼴의 넓이를 구해 보자.',
    'Plot the conjugate roots and their reciprocals to find the trapezoid area.',
    '标出共轭根和它们的倒数，求梯形的面积。'];

  function tangentSegments(step,t,locale){
    const u=11,origin=[31,260],at=(x,y)=>[origin[0]+u*x,origin[1]-u*y],centre=at(6,6);
    const examples=[
      {a:20,b:21,c:29,color:C.blue},{a:4,b:3,c:5,color:C.gold}
    ];
    let scene=segment(at(0,0),at(23,0),C.muted,1.5)+segment(at(0,0),at(0,22),C.muted,1.5)+
      dot(...centre,6*u,{fill:'#edf5f8',stroke:C.blue,width:2})+
      vertex(centre,'(r, r)',22,20,C.blue)+label(18,281,'O',C.ink,16);
    for(const [i,{a,b,c,color}] of examples.entries()){
      const f=at(6+(i===0?1:-1)*6*a/c,6+(i===0?1:-1)*6*b/c);
      const drawProgress=step===i+2?part(t,0,.72):1;
      const active=i===0?step<=2:step===1||step>=3;
      scene+=mark(i===0?'outer-line':'inner-line',draw(at(0,a),at(b,0),drawProgress,active?color:C.line,active?3:2)+
        (active?segment(centre,f,color,1.7,'3 3')+dot(...f,3,{fill:color}):''));
    }
    if(step>=2)scene+=label(17,48,'20',C.blue,14)+label(261,279,'21',C.blue,14);
    if(step>=3)scene+=label(21,213,'4',C.gold,14)+label(65,280,'3',C.gold,14);
    if(step===1)scene+=mark('tangent-distance',label(372,117,'ax + by = ab',C.ink,20)+
      label(376,159,'|r(a + b) − ab| = rc',C.teal,18));
    if(step===2)scene+=mark('large-intercepts',label(375,114,'a + b − c = 2r',C.blue,20)+
      label(375,156,'a = 2r + d, b = 2r + e',C.ink,16)+label(376,195,'d × e = 2r²',C.teal,20));
    if(step===3)scene+=mark('small-intercepts',label(375,114,'a + b + c = 2r',C.gold,20)+
      label(375,156,'a = 2r − d, b = 2r − e',C.ink,16)+label(376,195,'d, e < 2r',C.gold,20));
    if(step>=4){
      scene+=show('count-factor-pairs',label(371,55,words(locale,'인수쌍 7개가 필요해','Seven pairs are needed','需要七对因数'),C.muted,17)+
        label(368,92,'(a, b)  ↔  (b, a)',C.teal,20),step===4?part(t,0,.8):1);
    }
    if(step>=5){
      const radii=[1,2,3,4,5,6],counts=[1,2,3,3,3,7];
      scene+=mark('minimum-radius',label(286,137,'r',C.muted,17)+label(280,164,words(locale,'쌍','Pairs','对数'),C.muted,15)+
        radii.map((r,i)=>{
          const x=309+i*27,fill=r===6?'#d9eeea':C.paper;
          return rect(x-11,113,26,55,{fill,stroke:C.line})+label(x+2,136,r,C.ink,15)+label(x+2,158,counts[i],C.teal,16);
        }).join(''));
    }
    if(step===6)scene+=mark('length-ratio',label(328,218,'cₘᵢₙ = 5',C.gold,18)+label(435,218,'cₘₐₓ = 85',C.blue,18)+
      write(371,257,['85 ÷ 5 = 17'],t,{size:22}));
    return scene;
  }
  tangentSegments.prompt=['좌표축과 원에 접하는 두 종류의 선분을 비교해 보자.',
    'Compare the two ways the tangent segment can meet the coordinate axes.',
    '比较与圆相切且两端落在坐标轴上的两类线段。'];

  function nestedCubeRootExponents(step,t,locale){
    let scene=mark('cube-roots-multiply-exponents',
      ['1','1','1'].map((n,i)=>{
        const x=99+142*i,d=[3,9,27][i];
        return rect(x-56,68,112,72,{rx:7,fill:'#e7f0f9'})+
          label(x-14,120,'10',C.blue,24)+frac(x+22,95,n,String(d),{color:C.teal,size:16});
      }).join('')+label(240,44,words(locale,'10의 지수를 차례로 확인','Read the successive exponents of 10','依次读出10的指数'),C.muted,17));
    if(step>=2)scene+=mark('cube-roots-geometric-sum',
      label(76,191,'S =',C.muted,20)+frac(122,184,'1','3',{color:C.blue,size:18})+
      label(187,191,'÷ (1 −',C.muted,20)+frac(246,184,'1','3',{color:C.blue,size:18})+
      label(280,191,') =',C.muted,20)+frac(332,184,'1','2',{color:C.teal,size:20}));
    if(step===3)scene+=mark('cube-roots-product-value',write(240,260,['√10'],t,{size:26}));
    return scene;
  }
  nestedCubeRootExponents.prompt=['세제곱근을 한 번 씌울 때마다 지수가 어떻게 바뀌는지 확인하자.',
    'Track how the exponent changes at each cube root.',
    '跟踪每取一次立方根时指数怎样变化。'];

  function distanceBetweenLogarithms(step,t,locale){
    let scene=mark('log-distance-positive',label(240,50,'d = 2(log₆ 10 − 1) > 0',C.ink,23));
    if(step>=2)scene+=mark('log-distance-two-symmetric-points',
      segment([45,134],[435,134],C.line,2)+
      [89,240,391].map((x,i)=>dot(x,134,5,{fill:i===1?C.muted:C.teal})+
        label(x,167,['log₆ 9 − d','log₆ 9','log₆ 9 + d'][i],i===1?C.ink:C.blue,17)).join('')+
      label(162,117,'d',C.teal,17)+label(318,117,'d',C.teal,17));
    if(step===3)scene+=mark('log-distance-product',label(240,219,'2 log₆ 9 = log₆ 81',C.blue,22)+
      write(240,270,['x₁x₂ = 81'],t,{size:25}));
    return scene;
  }
  distanceBetweenLogarithms.prompt=['로그값의 수직선에서 기준점과 같은 거리에 있는 두 점을 찾자.',
    'Find the two points at the given distance on the logarithmic number line.',
    '在对数数轴上找出与基准点距离相同的两个点。'];

  function commonLogCubicIdentity(step,t,locale){
    let scene=mark('log-cubes-sum',label(240,49,'a + b = log 100 = 2',C.blue,23)+
      label(240,87,'a³ + b³ = 8 − 6ab',C.ink,22));
    if(step>=2)scene+=mark('log-cubes-product',
      label(128,134,'log 8 = 3(1 − a)',C.blue,19)+label(354,134,'log 0.25 = −2(1 − a)',C.blue,17)+
      label(240,178,'−6(1 − a)²',C.teal,23));
    if(step===3)scene+=mark('log-cubes-final-combine',
      label(240,222,'ab + (1 − a)² = 1',C.blue,20)+write(240,270,['8 − 6 = 2'],t,{size:25}));
    return scene;
  }
  commonLogCubicIdentity.prompt=['두 로그의 합이 2라는 것을 대입해 세제곱의 합을 정리하자.',
    'Use the sum of the logarithms to simplify the sum of their cubes.',
    '利用两个对数的和来化简它们的立方和。'];

  function squareTriangularDescent(step,t,locale){
    let scene=mark('square-triangular-to-pell',
      label(240,45,'n(n + 1) ÷ 2 = m²',C.ink,23)+label(240,86,'x² − 8y² = 1',C.blue,24));
    if(step>=2)scene+=mark('square-triangular-descent',
      label(240,130,'(x, y) → (3x − 8y, 3y − x)',C.blue,20)+
      label(240,157,words(locale,'새 y는 0 이상이고 더 작아요.','The new y is smaller and nonnegative.','新 y 非负且更小。'),C.muted,17));
    if(step>=3)scene+=mark('square-triangular-reverse',
      label(240,199,'(x, y) → (3x + 8y, x + 3y)',C.teal,21));
    if(step===4)scene+=mark('square-triangular-fourth',
      label(240,237,'(3, 1) → (17, 6) → (99, 35) → (577, 204)',C.blue,17)+
      write(241,280,['204² = 41616'],t,{size:21}));
    return scene;
  }
  squareTriangularDescent.prompt=['더 작은 해로 내려간 뒤 변환을 거꾸로 써서 네 번째 해를 구하자.',
    'Descend to the smallest solution, then reverse the step to reach the fourth.',
    '先递降至最小解，再反向变换得到第四个解。'];

  function twoCosineSolutions(step,t,locale){
    let scene=mark('cosine-sine-positive',label(240,49,'0 < x < π  ⇒  sin x > 0',C.blue,23)+label(240,84,'u = cos x',C.muted,20));
    if(step>=2)scene+=mark('cosine-factor-equation',
      label(240,134,'(1 + 2u)(2u − 1 − a) = 0',C.ink,23)+
      label(95,175,'u = −',C.blue,20)+frac(146,169,'1','2',{color:C.blue,size:18})+label(356,175,'u = (a + 1) ÷ 2',C.teal,20));
    if(step>=3)scene+=mark('cosine-parameter-interval',
      segment([81,220],[399,220],C.teal,2)+
      [81,160,399].map((p,i)=>dot(p,220,5,{fill:'#fff',stroke:C.teal,width:2})+
        label(p,249,['−3','−2','1'][i],C.teal,17)).join(''));
    if(step===4)scene+=mark('cosine-endpoint-sum',write(240,284,['−3 − 2 + 1 = −4'],t,{size:22}));
    return scene;
  }
  twoCosineSolutions.prompt=['공통인 인수를 남겨 해가 두 개가 되는 a의 범위를 찾자.',
    'Keep the common factor and find when the equation has two distinct solutions.',
    '保留公因式，找出方程有两个不同解时 a 的范围。'];

  function factorNinthPowers(step,t,locale){
    let scene=mark('polynomial-factor-ninth-power',label(240,61,'(x³ − 1)(x⁶ + x³ + 1) = x⁹ − 1',C.blue,24));
    if(step>=2)scene+=mark('polynomial-exponents-mod-nine',
      label(143,130,'1011 = 9 × 112 + 3',C.blue,19)+label(354,130,'2022 = 9 × 224 + 6',C.blue,19)+
      label(139,169,'x¹⁰¹¹ → x³',C.teal,22)+label(351,169,'x²⁰²² → x⁶',C.teal,22));
    if(step===3)scene+=mark('polynomial-factor-ninth-remainder',write(240,245,['x⁶ + x³ + 1'],t,{size:26}));
    return scene;
  }
  factorNinthPowers.prompt=['x⁹이 1로 줄어드는 것을 이용해 높은 지수 두 개를 정리하자.',
    'Use x⁹ having remainder 1 to reduce the two large exponents.',
    '利用 x⁹ 的余式为1，把两个高次幂化简。'];

  function harmonicDenominators(step,t,locale){
    let scene=mark('harmonic-common-and-reduced-denominators',frac(115,67,'Nₙ','Lₙ',{color:C.blue,size:23})+
      label(233,72,'→',C.muted,24)+frac(348,67,'Lₙ','gcd(Nₙ, Lₙ)',{color:C.teal,size:21}));
    if(step>=2)scene+=mark('harmonic-recurrence',label(240,126,'Lₙ = lcm(Lₙ₋₁, n)',C.blue,20)+
      label(240,158,'Nₙ = Nₙ₋₁(Lₙ ÷ Lₙ₋₁) + Lₙ ÷ n',C.blue,18));
    if(step>=3)scene+=mark('harmonic-denominator-example',
      frac(126,202,'137','60',{color:C.blue,size:17})+label(168,207,'→',C.muted,20)+
      frac(211,202,'147','60',{color:C.blue,size:17})+label(256,207,'=',C.muted)+
      frac(313,202,'49','20',{color:C.teal,size:19}));
    if(step===4)scene+=mark('harmonic-denominator-index-count',
      label(240,254,'6, 7, 8, 18, 19, 20, 21, 22',C.blue,19)+label(240,283,words(locale,'8개','8 indices','8 个下标'),C.teal,17));
    return scene;
  }
  harmonicDenominators.prompt=['공통분모와 분자를 차례로 계산해 약분되는 곳을 찾아보자.',
    'Update the common denominator and numerator, and check which fractions reduce.',
    '逐次更新公分母和分子，检查哪些分数可以约分。'];

  const shared=window.GFIELDProcessAMC10A2022;
  window.GFIELDProcessAMC12A2022=Object.freeze({
    1:shared?.[1],2:shared?.[3],3:tiledSquare,4:shared?.[7],5:latticeLayers,
    6:shared?.[8],7:shared?.[9],8:nestedCubeRootExponents,9:shared?.[12],10:pairTable,
    11:distanceBetweenLogarithms,12:tetrahedron,13:diskSweep,14:commonLogCubicIdentity,
    15:shared?.[16],16:squareTriangularDescent,17:twoCosineSolutions,18:shared?.[18],
    19:shared?.[22],20:shared?.[23],21:factorNinthPowers,22:reciprocalTrapezium,
    23:harmonicDenominators,24:shared?.[24],25:tangentSegments
  });
})();
