(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const words=(i,ko,en,zh)=>[ko,en,zh][i];
  const note=(x,y,locale,ko,en,zh)=>label(x,y,words(locale,ko,en,zh),C.muted,16);
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const interpolate=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
  const draw=(a,b,t,color,width=3)=>segment(a,interpolate(a,b,t),color,width);
  const active=(step,n,t)=>step===n?part(t,0,.8):1;
  const shape=(type,points,stroke,fill,width)=>'<'+type+' points="'+points.map(p=>p.join(',')).join(' ')+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const poly=(points,stroke,fill='none',width=2)=>shape('polygon',points,stroke,fill,width);
  const path=(points,stroke,width=2)=>shape('polyline',points,stroke,'none',width);
  const polar=([x,y],r,deg)=>[x+r*Math.cos(deg*Math.PI/180),y-r*Math.sin(deg*Math.PI/180)];
  const arc=(o,r,a,b)=>Array.from({length:25},(_,i)=>polar(o,r,mix(a,b,i/24)));
  const vertex=(p,name,dx,dy,color=C.ink)=>dot(...p,3.2,{fill:color})+label(p[0]+dx,p[1]+dy,name,color,16);

  function absoluteQuadratic(step,t){
    const at=([x,y])=>[143+36*(x-6),184-17*y];
    let art=segment(at([2.8,0]),at([9.2,0]),C.muted,1.3)+
      segment(at([6,-3]),at([6,7]),C.line,1.3,'4 4')+
      path(Array.from({length:65},(_,i)=>{
        const x=3+i/32*3;
        return at([x,(x-6)**2-2]);
      }),C.blue,2.8);
    art+=mark('quadratic-vertex',vertex(at([6,-2]),'(6, −2)',34,24,C.blue)+label(384,91,'y = (x − 6)² − 2',C.blue,21));
    if(step>=2)art+=mark('quadratic-levels',[2,-2].map(y=>draw(at([3,y]),at([9,y]),active(step,2,t),C.gold,1.7)+label(265,at([9,y])[1]+5,String(y).replace('-','−'),C.gold,15)).join('')+
      [4,6,8].map(x=>{const y=(x-6)**2-2;return dot(...at([x,y]),4,{fill:C.teal})+label(at([x,0])[0],208,String(x),C.teal,16);}).join('')+
      label(384,157,'y = 2  ·  y = −2',C.gold,20));
    if(step===3)art+=mark('quadratic-root-sum',write(384,229,['4 + 6 + 8 = 18'],t,{size:23}));
    return art;
  }
  absoluteQuadratic.prompt=['완전제곱식으로 바꾸고, 포물선과 두 가로선의 교점을 찾아보자.','Complete the square, then find the intersections with the two horizontal lines.','先配方，再找抛物线与两条水平线的交点。'];

  function stackedCubes(step,t){
    const base=258,unit=7.4,mid=144;
    let y=base,art='';
    for(let side=7;side>=1;side--){
      const size=unit*side;
      y-=size;
      art+=rect(mid-size/2,y,size,size,{fill:side%2?'#eaf0f7':'#d9e7f4',stroke:C.blue});
      art+=label(mid,y+size/2+4,String(side),C.blue,Math.min(15,size*.65));
      if(step>=2){
        const next=unit*(side-1);
        const amount=active(step,2,t);
        art+=draw([mid-size/2,y],[mid-next/2,y],amount,C.gold,3)+draw([mid+size/2,y],[mid+next/2,y],amount,C.gold,3);
      }
    }
    const sideSum=mark('cube-side-areas',label(355,94,'4 × (1² + ⋯ + 7²) = 560',C.blue,19));
    const horizontal=step>=2?mark('cube-horizontal-areas',art+segment([mid-7*unit/2,base],[mid+7*unit/2,base],C.teal,3)+
      label(355,149,'(7² − 6²) + ⋯ + 1²',C.gold,18)+label(355,183,'7² + 7² = 98',C.teal,21)):art;
    return sideSum+horizontal+(step===3?mark('cube-surface-total',write(355,243,['560 + 98 = 658'],t,{size:22})):'');
  }
  stackedCubes.prompt=['옆면의 넓이를 먼저 구하고, 위와 아래에서 보이는 부분을 따로 더해 보자.','Count the side faces, then add the exposed areas seen from above and below.','先算侧面面积，再分别加上从顶部和底部看见的面积。'];

  function medianLengths(step,t){
    const [a,m,c,p,d,e,f]=[[145,39],[76,246],[214,246],[145,177],[179.5,142.5],[110.5,142.5],[145,246]];
    let art=poly([a,m,c],C.blue,'#edf3f9')+segment(m,d,C.muted,1.6)+segment(c,e,C.muted,1.6);
    if(step>=2)art+=mark('centroid-right-triangle',poly([m,p,c],C.teal,'#d9eee9')+
      path([[135,187],[145,197],[155,187]],C.teal,1.9)+label(377,153,'8 × 8 ÷ 2 = 32',C.teal,21));
    art+=mark('centroid-two-median-parts',draw(m,p,active(step,1,t),C.gold,3)+draw(c,p,active(step,1,t),C.gold,3)+
      label(377,91,'MP = CP = 8',C.gold,21));
    if(step===3)art+=mark('centroid-height-ratio',draw(a,f,active(step,3,t),C.blue,2.5)+
      label(377,198,'AP : PF = 2 : 1',C.blue,19)+write(377,242,['3 × 32 = 96'],t,{size:22})+vertex(f,'F',0,19));
    return art+vertex(a,'A',0,-12)+vertex(m,'M',-13,19)+vertex(c,'C',14,19)+vertex(p,'P',13,-5,C.teal);
  }
  medianLengths.prompt=['두 중선 위의 무게중심 P를 표시한 뒤 삼각형 MPC와 AMC의 높이를 비교해 보자.','Mark centroid P on the medians, then compare the heights of MPC and AMC.','在两条中线上标出重心 P，再比较三角形 MPC 与 AMC 的高。'];

  function frogJumps(step,t,locale){
    const at=([x,y])=>[47+x*49,250-y*49];
    const start=at([1,2]),points=[[0,2],[2,2],[1,1],[1,3]].map(at);
    let art=rect(47,54,196,196,{fill:'#f6f9fb',stroke:C.blue,width:2});
    for(let i=1;i<4;i++)art+=segment(at([i,0]),at([i,4]),C.line,1)+segment(at([0,i]),at([4,i]),C.line,1);
    art+=mark('frog-square-diagonals',draw(at([0,0]),at([4,4]),active(step,1,t),C.blue,1.9)+
      draw(at([0,4]),at([4,0]),active(step,1,t),C.blue,1.9)+
      label(374,77,['대각선 위에서 출발','Start on a diagonal','从对角线出发'][locale],C.blue,17)+frac(374,120,1,2,{color:C.blue}));
    if(step>=2)art+=mark('frog-four-first-moves',points.map((p,i)=>draw(start,p,active(step,2,t),i?C.teal:C.gold,3)+
      dot(...p,5,{fill:i?C.teal:C.gold})).join('')+label(374,167,['왼쪽은 곧바로 세로변','Left reaches a vertical side','向左立即到达竖边'][locale],C.gold,16));
    if(step===3)art+=mark('frog-weighted-probability',frac(300,233,1,4,{color:C.teal,size:17})+label(327,239,'+',C.teal)+
      frac(354,233,3,4,{color:C.teal,size:17})+label(382,239,'×',C.teal)+
      frac(409,233,1,2,{color:C.teal,size:17})+label(436,239,'=',C.teal)+
      frac(463,233,5,8,{color:C.teal,size:17}));
    return art+vertex(start,'(1, 2)',3,-12,C.ink);
  }
  frogJumps.prompt=['대각선 위에서 출발할 때와 왼쪽으로 바로 세로변에 닿을 때를 나누어 보자.','Compare a start on a diagonal with the first jump directly to a vertical side.','区分从对角线出发的情况和第一跳直接到达竖边的情况。'];

  function quarterCircles(step,t){
    const corners=[[61,66],[225,66],[225,230],[61,230]];
    const r=164*(step===3?mix(.5,1/Math.sqrt(2*Math.PI),active(step,3,t)):.5);
    let art=mark('lattice-unit-cell',rect(61,66,164,164,{fill:'#f2f6fa',stroke:C.blue,width:2})+
      label(143,252,'1',C.blue,16)+label(42,156,'1',C.blue,16)+label(376,91,'1 × 1',C.blue,21));
    if(step>=2)art+=mark('lattice-four-sectors',corners.map((p,i)=>poly([p,...arc(p,r,270-i*90,270-i*90+90)],C.teal,'#d9eee9',1.6)).join('')+
      label(379,157,'4 × ¼πd² = πd²',C.teal,21));
    if(step===3)art+=mark('lattice-half-area',label(379,213,'πd² = ½',C.gold,19)+label(379,250,'d ≈ 0.399',C.gold,21));
    return art+corners.map(p=>dot(...p,4,{fill:C.blue})).join('');
  }
  quarterCircles.prompt=['한 칸에서 네 꼭짓점까지 같은 거리 안에 있는 부분을 찾아보자.','In one cell, mark the regions within the same distance of the four corners.','在一个方格内标出距四个顶点不超过同一距离的区域。'];

  function facesAndRings(step,t,locale){
    const ring=(y)=>Array.from({length:5},(_,i)=>[48+48*i,y]);
    const upper=ring(109),lower=ring(200);
    const cycle=(r,offset)=>path(r,C.blue,2)+path([r[0],[r[0][0],r[0][1]+offset],[r[4][0],r[4][1]+offset],r[4]],C.blue,1.6);
    let art=mark('dodecahedron-five-entry-faces',cycle(upper,-25)+cycle(lower,25)+
      label(144,48,['위쪽 고리','Upper ring','上环'][locale],C.blue,17)+label(144,261,['아래쪽 고리','Lower ring','下环'][locale],C.blue,17)+label(379,83,['첫 면 5가지','5 entry faces','5 个入口面'][locale],C.blue,19));
    if(step>=2)art+=mark('dodecahedron-ring-path',path(upper.slice(0,3),C.teal,4)+
      label(379,133,'1 + 2 × 4 = 9',C.teal,20));
    if(step>=3)art+=mark('dodecahedron-two-downlinks',[1,2].map(i=>draw(upper[2],lower[i],active(step,3,t),C.gold,2.8)).join('')+
      label(379,179,['아래층 진입 2가지','2 downward choices','2 个向下的选择'][locale],C.gold,18));
    if(step===4)art+=mark('dodecahedron-path-count',write(379,237,['5 × 9 × 2 × 9 = 810'],t,{size:19}));
    return art+[...upper,...lower].map(p=>dot(...p,4.8,{fill:C.blue})).join('');
  }
  facesAndRings.prompt=['오각형 면 하나를 점 하나로 나타내고, 고리 안의 이동과 아래층으로 내려가는 이동을 나누어 보자.','Use one point for each face and separate movement around a ring from the move down.','每个点表示一个面，把沿环移动和向下换环分开数。'];

  function rightAngleCircle(step,t){
    const at=([x,y])=>[82+6*x,230-6*y];
    const [a,b,c,d,e,other]=[[0,0],[2,-6],[20,0],[20,30],[5,0],[10,10]].map(at);
    let art=mark('quad-coordinate-model',poly([a,b,c,d],C.blue,'#edf3f9')+segment(a,c,C.muted,1.5)+
      draw(b,d,active(step,1,t),C.gold,2.2)+label(372,80,'BD: y = 2(x − 5)',C.gold,20));
    if(step>=2){
      const along=(vertex)=>interpolate(b,vertex,10/Math.hypot(vertex[0]-b[0],vertex[1]-b[1]));
      const u=along(a),v=along(c);
      art+=mark('quad-right-angle-circle',path(arc(at([10,0]),60,0,180).concat(arc(at([10,0]),60,180,360)),C.teal,1.8)+
        path([u,[u[0]+v[0]-b[0],u[1]+v[1]-b[1]],v],C.teal,1.5)+
        vertex(other,'(10, 10)',34,-7,C.muted)+label(372,134,'(x − 10)² + y² = 100',C.teal,18));
    }
    if(step>=3)art+=mark('quad-valid-intersection',dot(...b,6,{fill:'#d9eeea',stroke:C.teal,width:2})+label(372,177,'B = (2, −6)',C.teal,21));
    if(step===4)art+=mark('quad-two-areas',segment(c,d,C.teal,3)+draw(b,at([2,0]),active(step,4,t),C.teal,2.4)+
      write(372,232,['20 × 36 ÷ 2 = 360'],t,{size:20}));
    return art+vertex(a,'A',-12,-6)+vertex(b,'B',-10,13)+vertex(c,'C',10,5)+vertex(d,'D',10,-5)+vertex(e,'E',0,-11);
  }
  rightAngleCircle.prompt=['직각 ABC가 만드는 원을 그리고, 직선 BD와 만나는 두 점 중 알맞은 점을 고르자.','Draw the circle determined by right angle ABC and choose the valid intersection with BD.','画出由直角 ABC 确定的圆，再从它与 BD 的两个交点中选出符合条件的一点。'];

  function transformations(step,t,locale){
    const o=[142,153],triangle=[o,[238,153],[142,81]];
    const reflected=(p)=>[2*o[0]-p[0],p[1]];
    const halfTurn=(p)=>[2*o[0]-p[0],2*o[1]-p[1]];
    let art=segment([33,o[1]],[255,o[1]],C.muted,1.25)+segment([o[0],30],[o[0],272],C.muted,1.25)+
      mark('transformation-scalene-triangle',poly(triangle,C.blue,'#dfebf6')+vertex(triangle[0],'A',11,12,C.blue)+
      label(381,78,['세 꼭짓점이 제자리로','All three vertices return','三个顶点各自回到原位'][locale],C.blue,18));
    if(step>=2)art+=mark('transformation-three-rotations',poly(triangle.map(halfTurn),C.teal,'#d9eeea')+
      label(381,128,'90° + 90° + 180°',C.teal,20)+label(381,154,'3 × 3 − 3 = 6',C.teal,17));
    if(step>=3)art+=mark('transformation-two-reflections',poly(triangle.map(reflected),C.gold,'#f6e7d7')+dot(...o,4,{fill:C.gold})+
      label(381,194,['두 축의 대칭 → 180°','Two reflections → 180°','两次轴反射 → 180°'][locale],C.gold,18));
    if(step===4)art+=mark('transformation-count',write(381,251,['6 + 2 × 3 = 12'],t,{size:21}));
    return art;
  }
  transformations.prompt=['세 번 모두 회전하는 경우와 두 축에 대하여 한 번씩 대칭이동하는 경우를 비교해 보자.','Compare three rotations with one reflection in each of the two axes.','比较三次旋转与分别沿两条轴各反射一次的情况。'];

  function diceRerolls(step,t,locale){
    const heading=(y,texts)=>label(126,y,texts[locale],C.ink,17);
    const options=[
      ['한 개 다시 굴리기','Roll one again','重掷一颗'],
      ['두 개 다시 굴리기','Roll two again','重掷两颗'],
      ['세 개 다시 굴리기','Roll all three again','重掷三颗']
    ];
    let art=mark('dice-one-versus-two',options.slice(0,2).map((texts,i)=>rect(31,59+i*55,230,48,{fill:'#f2f6fa',stroke:C.line,rx:6})+
      heading(89+i*55,texts)+(i?label(204,143,'≤',C.blue,15)+frac(230,138,5,36,{color:C.blue,size:13}):frac(230,83,1,6,{color:C.blue,size:13}))).join(''));
    if(step>=2)art+=mark('dice-three-reroll-baseline',rect(31,169,230,48,{fill:'#f2f6fa',stroke:C.line,rx:6})+heading(199,options[2])+frac(230,193,15,216,{color:C.blue,size:13})+
      label(377,89,['남기는 눈','Die kept','保留的点数'][locale],C.teal,17)+label(377,122,'u = 1, 2, 3',C.teal,20));
    if(step>=3)art+=mark('dice-initial-roll-counts',label(377,161,'3 + 12 + 27 = 42',C.gold,20));
    if(step===4)art+=mark('dice-reroll-result',frac(343,232,42,216,{color:C.teal})+label(380,238,'=',C.teal,19)+frac(420,232,7,36,{color:C.teal}));
    return art;
  }
  diceRerolls.prompt=['한 개를 다시 굴려 이길 수 있는 경우를 먼저 찾고, 나머지는 두 개와 세 개의 성공 확률을 비교해 보자.','Check when rolling one die again can win, then compare rolling two and three again.','先找出重掷一颗骰子就能获胜的情况，再比较重掷两颗和三颗的成功概率。'];

  function commonDenominatorEquation(step,t,locale){
    let art=mark('fraction-equation-common-denominator',
      frac(83,65,'5','12',{color:C.blue,size:23})+label(146,70,'−',C.muted,21)+
      frac(205,65,'4','12',{color:C.gold,size:23})+label(270,70,'=',C.muted,21)+
      frac(351,65,'1','12',{color:C.teal,size:23}));
    if(step===2)art+=mark('fraction-equation-add-both-sides',
      label(69,170,'x =',C.ink,24)+frac(126,163,'1','12',{color:C.blue,size:21})+
      label(174,169,'+',C.muted,20)+frac(221,163,'9','12',{color:C.gold,size:21})+
      label(273,169,'=',C.muted,20)+frac(320,163,'10','12',{color:C.teal,size:21})+
      label(366,169,'=',C.muted,20)+write(424,163,[['5','6']],t,{size:24}));
    return art;
  }
  commonDenominatorEquation.prompt=['통분하여 우변을 정리하고 양변에 같은 분수를 더하자.',
    'Use a common denominator, then add the same fraction to both sides.',
    '先通分化简右边，再在等式两边加上同一个分数。'];

  function recoverTwoNumberMean(step,t,locale){
    let art=mark('mean-total-of-five',
      ['a','b','3','5','7'].map((n,i)=>rect(65+71*i,65,68,48,{
        fill:i<2?'#d7ede8':'#e4eff7',stroke:i<2?C.teal:C.blue})+
        label(99+71*i,96,n,i<2?C.teal:C.blue,23)).join('')+
      label(240,151,'5 × 15 = 75',C.ink,24));
    if(step===2)art+=mark('mean-subtract-known-values',
      label(240,204,'75 − (3 + 5 + 7) = 60',C.blue,23)+write(240,266,['60 ÷ 2 = 30'],t,{size:24}));
    return art;
  }
  recoverTwoNumberMean.prompt=['전체의 합에서 이미 아는 세 수의 합을 빼 보자.',
    'Subtract the sum of the three known values from the total.',
    '从总和中减去三个已知数之和。'];

  function reverseProductFactors(step,t,locale){
    const top=['c − 5','a − 3','b − 4'],bottom=['5 − c','3 − a','4 − b'];
    let art=mark('negative-factor-pairs',
      top.map((n,i)=>frac(94+i*146,94,n,bottom[i],{color:[C.blue,C.gold,C.teal][i],size:24})).join('')+
      label(168,99,'×',C.muted,21)+label(314,99,'×',C.muted,21));
    if(step===2)art+=mark('negative-factor-product',
      [94,240,386].map((x,i)=>label(x,178,'−1',[C.blue,C.gold,C.teal][i],25)).join('')+
      write(240,253,['(−1)³ = −1'],t,{size:25}));
    return art;
  }
  reverseProductFactors.prompt=['분자와 분모에서 부호만 반대인 인수끼리 묶어 보자.',
    'Pair numerator and denominator factors that differ only by sign.',
    '把分子和分母中仅符号相反的因式配对。'];

  function wageAfterFuel(step,t,locale){
    let art=mark('fuel-versus-hourly-pay',
      note(240,46,locale,'한 시간에 받는 금액','Gross pay in one hour','一小时的总收入')+
      label(240,87,'60 × 0.50 = 30',C.blue,24));
    if(step>=2)art+=mark('fuel-used-per-hour',
      label(117,157,'60 ÷ 30 = 2',C.gold,21)+label(359,157,'2 × 2.00 = 4',C.gold,22)+
      note(118,181,locale,'사용한 연료(갤런)','Fuel used (gallons)','用油量（加仑）')+
      note(359,181,locale,'연료비(달러)','Fuel cost (dollars)','油费（美元）'));
    if(step===3)art+=mark('fuel-net-pay',write(240,262,['30 − 4 = 26'],t,{size:26}));
    return art;
  }
  wageAfterFuel.prompt=['한 시간 동안 번 금액에서 같은 시간에 쓴 기름값을 빼 보자.',
    'Subtract the fuel cost for one hour from the pay for that hour.',
    '用一小时的收入减去这一小时的油费。'];

  function evenDigitsMultipleOfFive(step,t,locale){
    let art=mark('digits-ones-fixed-at-zero',
      [0,1,2,3].map(i=>rect(63+89*i,83,81,60,{fill:i===3?'#e3eee8':'#eef3f8',stroke:i===3?C.teal:C.blue})).join('')+
      label(371,122,'0',C.teal,28));
    if(step>=2)art+=mark('digits-nonzero-leading-choice',
      label(102,115,'4',C.blue,25)+label(192,115,'5',C.blue,25)+label(281,115,'5',C.blue,25)+
      label(102,179,'2, 4, 6, 8',C.gold,19)+label(258,179,'0, 2, 4, 6, 8',C.gold,19));
    if(step===3)art+=mark('digits-multiply-place-choices',write(241,257,['4 × 5 × 5 = 100'],t,{size:25}));
    return art;
  }
  evenDigitsMultipleOfFive.prompt=['일의 자리와 천의 자리에 올 수 있는 숫자부터 정해 보자.',
    'Determine the allowed ones and thousands digits first.',
    '先确定个位和千位可以使用的数字。'];

  function integersAcrossEqualRows(step,t,locale){
    let art=mark('rows-pair-integers-about-centre',
      label(96,57,'−10',C.blue,22)+label(381,57,'14',C.blue,22)+
      segment([123,52],[356,52],C.gold,2.2)+label(240,43,'4',C.gold,20)+
      label(240,108,'25 × 2 = 50',C.teal,23));
    if(step===2)art+=mark('rows-divide-total-into-five',
      Array.from({length:5},(_,i)=>rect(91+60*i,149,55,40,{fill:'#e4eff7',stroke:C.blue})+
        label(118+60*i,175,'10',C.teal,20)).join('')+
      write(240,258,['50 ÷ 5 = 10'],t,{size:24}));
    return art;
  }
  integersAcrossEqualRows.prompt=['정수의 양 끝에서 짝을 만든 뒤 전체 합을 다섯 줄에 나누어 보자.',
    'Pair the integers from the ends, then share the total across five rows.',
    '从数列两端配对，再把总和均分给五行。'];

  function signOfEveryFourthInteger(step,t,locale){
    let art=mark('alternating-block-start-with-total',
      label(240,61,'1 + 2 + ⋯ + 200 = 20100',C.blue,23));
    if(step>=2)art+=mark('alternating-block-subtract-twice',
      label(240,126,'4, 8, 12, …, 200',C.gold,22)+label(240,177,'4(1 + 2 + ⋯ + 50) = 5100',C.gold,21));
    if(step===3)art+=mark('alternating-block-signed-total',
      write(240,255,['20100 − 2 × 5100 = 9900'],t,{size:23}));
    return art;
  }
  signOfEveryFourthInteger.prompt=['모두 더한 다음, 4의 배수를 양수에서 음수로 바꾸면 얼마나 줄어들까?',
    'Start with the full sum and track how much each sign change subtracts.',
    '先求全部为正时的和，再算每次改成负号会减去多少。'];

  function benchSpaceForPair(step,t,locale){
    let art=mark('bench-add-two-fractions',
      note(120,56,locale,'어른 한 명','One adult','一位成人')+note(353,56,locale,'아이 한 명','One child','一个孩子')+
      frac(120,94,'1','7',{color:C.blue,size:22})+label(240,100,'+',C.muted,22)+frac(353,94,'1','11',{color:C.gold,size:22}));
    if(step>=2)art+=mark('bench-space-for-k-pairs',
      label(133,180,'N =',C.ink,24)+frac(228,173,'18k','77',{color:C.teal,size:23})+
      note(361,180,locale,'N은 자연수','N is a positive integer','N 是正整数'));
    if(step===3)art+=mark('bench-minimum-complete-sections',write(240,266,['k = 77 ⇒ N = 18'],t,{size:24}));
    return art;
  }
  benchSpaceForPair.prompt=['어른과 아이 한 명씩 앉을 때 차지하는 자리를 분수로 나타내자.',
    'Find the fraction of a section used by one adult-child pair.',
    '求一位成人和一个孩子共占座位区段的几分之几。'];

  function medianOfIntegersAndSquares(step,t,locale){
    let art=mark('median-integers-and-squares-middle-positions',
      label(240,53,'4040',C.ink,24)+
      note(240,87,locale,'가운데 두 자리','The two middle positions','中间两个位置')+
      label(240,124,'2020, 2021',C.gold,25));
    if(step>=2)art+=mark('median-integers-and-squares-count-small-squares',
      label(123,184,'44² = 1936',C.blue,20)+label(364,184,'45² = 2025',C.blue,20)+
      label(241,223,'1976 + 44 = 2020',C.teal,22));
    if(step===3)art+=mark('median-integers-and-squares-final-average',
      write(240,274,['(1976 + 1977) ÷ 2 = 1976.5'],t,{size:21}));
    return art;
  }
  medianOfIntegersAndSquares.prompt=['작은 수부터 세었을 때 두 가운데 자리에 오는 값을 찾아 보자.',
    'Count from the start of the sorted list to find the two middle entries.',
    '从排好序的数列开头数起，找出中间两项。'];

  function recurrenceForPowerSums(step,t,locale){
    let art=mark('power-sums-use-quadratic',
      label(240,56,'t² = 4t + 2',C.blue,25)+label(240,107,'Sₙ = 4Sₙ₋₁ + 2Sₙ₋₂',C.ink,22));
    if(step>=2)art+=mark('power-sums-build-table',
      [2,4,20,88,392,1744].map((n,i)=>label(61+i*71,168,['S₀','S₁','S₂','S₃','S₄','S₅'][i],C.muted,18)+
        label(61+i*71,203,String(n),i===5?C.teal:C.blue,20)).join(''));
    if(step===3)art+=mark('power-sums-common-denominator',write(240,273,['4 + 1744 ÷ 4 = 440'],t,{size:23}));
    return art;
  }
  recurrenceForPowerSums.prompt=['x와 y가 만족하는 이차식을 이용해 다음 거듭제곱의 합을 구해 보자.',
    'Use the shared quadratic equation to find each successive power sum.',
    '利用 x 和 y 共同满足的二次方程，逐项求出幂之和。'];

  function squareDivisorsOfFactorial(step,t,locale){
    const xs=[107,182,257,332,407];
    const row=(y,items,color)=>items.map((n,i)=>label(xs[i],y,String(n),color,21)).join('');
    let art=mark('factorial-prime-exponents',
      label(240,54,'12! = 2¹⁰ × 3⁵ × 5² × 7 × 11',C.ink,24));
    if(step>=2)art+=mark('factorial-count-all-exponent-choices',
      row(114,[11,6,3,2,2],C.blue)+label(240,151,'11 × 6 × 3 × 2 × 2 = 792',C.blue,20));
    if(step===3)art+=mark('factorial-square-exponent-choices',
      row(205,[6,3,2,1,1],C.gold)+
      frac(97,260,'36','792',{color:C.blue,size:19})+label(151,267,'=',C.muted,19)+
      frac(213,260,'1','22',{color:C.gold,size:19})+write(366,265,['1 + 22 = 23'],t,{size:21}));
    return art;
  }
  squareDivisorsOfFactorial.prompt=['약수의 지수를 고를 때 완전제곱수가 되려면 어떤 지수만 쓸 수 있을까?',
    'Which prime exponents may a divisor use if it must be a perfect square?',
    '完全平方数约数的质因数指数可以取哪些值？'];

  function signBetweenSquaredRoots(step,t,locale){
    const xs=[47,110,173,236,299,361,432],values=['1²','2²','3²','4²','…','99²','100²'];
    let art=mark('squared-roots-sign-flips',
      segment([22,108],[456,108],C.line,2)+xs.map((x,i)=>label(x,137,values[i],C.ink,17)+
        (i===4?'':dot(x,108,3.5,{fill:C.blue}))).join('')+
      label(453,80,'+',C.teal,20));
    if(step>=2)art+=mark('squared-roots-closed-negative-blocks',
      [[0,1],[2,3],[5,6]].map(([i,j])=>segment([xs[i],108],[xs[j],108],C.gold,4)+
        dot(xs[i],108,4.5,{fill:C.gold})+dot(xs[j],108,4.5,{fill:C.gold})).join('')+
      label(240,187,'[k², (k + 1)²] ⇒ 2k + 2',C.gold,21));
    if(step===3)art+=mark('squared-roots-count-inclusive-integers',
      label(240,229,'4, 8, …, 200',C.blue,22)+write(240,275,['4 × 50 × 51 ÷ 2 = 5100'],t,{size:21}));
    return art;
  }
  signBetweenSquaredRoots.prompt=['각 근을 지날 때 부호가 바뀌는 점을 이용해 0 이하인 구간을 표시하자.',
    'Track sign changes at the roots to mark the nonpositive intervals.',
    '跟踪每次经过根时的符号变化，标出非正的区间。'];

  function parityOfProductDifference(step,t,locale){
    let art=mark('odd-difference-opposite-product-parity',
      label(240,55,'ad − bc',C.ink,26)+
      note(240,94,locale,'두 곱의 홀짝이 서로 달라요','The products have opposite parity','两个乘积的奇偶性相反'));
    if(step>=2)art+=mark('odd-difference-four-odd-pairs',
      label(130,146,'2 × 2 = 4',C.blue,24)+label(351,146,'16 − 4 = 12',C.gold,23)+
      note(130,175,locale,'홀수 곱','Odd products','奇数乘积')+
      note(351,175,locale,'짝수 곱','Even products','偶数乘积'));
    if(step===3)art+=mark('odd-difference-either-order',
      write(240,264,['4 × 12 + 12 × 4 = 96'],t,{size:24}));
    return art;
  }
  parityOfProductDifference.prompt=['곱이 홀수가 되는 경우를 먼저 세어 보자.',
    'Count the pairs producing an odd product first.',
    '先数出乘积为奇数的数对。'];

  function alternatingPowersBinaryBlocks(step,t,locale){
    let art=mark('binary-blocks-factor-alternating-pairs',
      label(240,58,'t = 2¹⁷',C.blue,23)+label(240,109,'t¹⁶ − t¹⁵ + t¹⁴ − t¹³ + ⋯ + 1',C.ink,21));
    if(step>=2)art+=mark('binary-blocks-seventeen-ones',
      Array.from({length:8},(_,i)=>rect(33+i*52,166,28,23,{fill:'#e7eef9',stroke:C.blue})).join('')+
      dot(455,177,4.5,{fill:C.gold})+label(240,223,'t − 1 = 2¹⁷ − 1',C.teal,22));
    if(step===3)art+=mark('binary-blocks-count-nonzero-bits',write(240,272,['8 × 17 + 1 = 137'],t,{size:23}));
    return art;
  }
  alternatingPowersBinaryBlocks.prompt=['번갈아 더하고 빼는 항을 두 개씩 묶어 이진수에서 1이 어떻게 나타나는지 보자.',
    'Pair the alternating terms, then follow the runs of ones in binary.',
    '将交替加减的项两两配对，再观察二进制中连续出现的1。'];

  function threeFloorQuotients(step,t,locale){
    const xs=[148,234,319,405];
    let art=mark('floor-sum-divide-thousand',label(240,49,'1000 = qn + r',C.ink,24)+
      ['998','999','1000',words(locale,'합','Sum','和')].map((v,i)=>label(xs[i],93,v,C.muted,17)).join('')+
      label(58,139,'r ≥ 2',C.blue,18)+['q','q','q','3q'].map((v,i)=>label(xs[i],139,v,C.blue,20)).join(''));
    if(step>=2)art+=mark('floor-sum-remainders-zero-and-one',
      label(58,184,'r = 0',C.gold,18)+['q − 1','q − 1','q','3q − 2'].map((v,i)=>label(xs[i],184,v,C.gold,19)).join('')+
      label(58,223,'r = 1',C.gold,18)+['q − 1','q','q','3q − 1'].map((v,i)=>label(xs[i],223,v,C.gold,19)).join(''));
    if(step>=3)art+=mark('floor-sum-divisors-that-count',label(241,274,'1000 = 2³ × 5³     999 = 3³ × 37',C.teal,19));
    if(step===4)art+=mark('floor-sum-exclude-one',write(405,49,['15 + 7 = 22'],t,{size:19}));
    return art;
  }
  threeFloorQuotients.prompt=['1000을 n으로 나눈 나머지가 0, 1, 2 이상일 때를 비교해 보자.',
    'Compare the quotients for remainders zero, one and at least two.',
    '比较余数为0、1和至少为2时的三个商。'];

  function exactGcdCandidates(step,t,locale){
    let art=mark('gcd-congruences-for-candidates',
      label(124,55,'n ≡ 6 (mod 21)',C.blue,20)+label(352,55,'n = 57 + 60k',C.teal,20));
    if(step>=2)art+=mark('gcd-congruences-combine',
      label(240,111,'6k ≡ 4 (mod 7)',C.blue,22)+label(240,148,'n = 237 + 420t',C.teal,22));
    if(step>=3)art+=mark('gcd-test-first-candidates',
      label(102,210,'1077',C.gold,23)+label(241,210,'1497',C.gold,23)+label(380,210,'1917',C.teal,23)+
      segment([73,205],[131,205],C.gold,2.5)+segment([213,205],[270,205],C.gold,2.5));
    if(step===4)art+=mark('gcd-exact-candidate-digit-sum',write(240,270,['1 + 9 + 1 + 7 = 18'],t,{size:24}));
    return art;
  }
  exactGcdCandidates.prompt=['합동식으로 후보를 좁힌 뒤 각 후보에서 실제 최대공약수를 확인하자.',
    'Use congruences to narrow the candidates, then check the exact gcds.',
    '先用同余缩小候选范围，再检查确切的最大公因数。'];

  window.GFIELDProcessAMC10A2020=Object.freeze({
    1:commonDenominatorEquation,2:recoverTwoNumberMean,3:reverseProductFactors,4:wageAfterFuel,
    5:absoluteQuadratic,6:evenDigitsMultipleOfFive,7:integersAcrossEqualRows,8:signOfEveryFourthInteger,
    9:benchSpaceForPair,10:stackedCubes,11:medianOfIntegersAndSquares,12:medianLengths,13:frogJumps,
    14:recurrenceForPowerSums,15:squareDivisorsOfFactorial,16:quarterCircles,17:signBetweenSquaredRoots,
    18:parityOfProductDifference,19:facesAndRings,20:rightAngleCircle,21:alternatingPowersBinaryBlocks,
    22:threeFloorQuotients,23:transformations,24:exactGcdCandidates,25:diceRerolls
  });
})();
