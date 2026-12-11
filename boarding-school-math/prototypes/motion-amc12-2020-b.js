(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const amc10=window.GFIELDProcessAMC10B2020;
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const note=(x,y,locale,ko,en,zh)=>label(x,y,[ko,en,zh][locale],C.muted,16);
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const blend=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
  const draw=(a,b,t,color,width=3)=>segment(a,blend(a,b,t),color,width);
  const active=(step,n,t)=>step===n?part(t,0,.85):1;
  const shape=(type,points,stroke,fill,width)=>'<'+type+' points="'+points.map(p=>p.join(',')).join(' ')+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const poly=(points,stroke,fill='none',width=2)=>shape('polygon',points,stroke,fill,width);
  const path=(points,stroke,width=2)=>shape('polyline',points,stroke,'none',width);
  const circle=(p,r,color,fill='none',width=2)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" stroke="'+color+'" fill="'+fill+'" stroke-width="'+width+'"/>';
  const polar=([x,y],r,deg)=>[x+r*Math.cos(deg*Math.PI/180),y-r*Math.sin(deg*Math.PI/180)];
  const arc=(o,r,a,b)=>Array.from({length:25},(_,i)=>polar(o,r,mix(a,b,i/24)));
  const vertex=(p,name,dx,dy,color=C.ink)=>dot(...p,3.2,{fill:color})+label(p[0]+dx,p[1]+dy,name,color,16);

  function slopeAngle(step,t){
    const o=[150,156],at=([x,y])=>[o[0]+x,o[1]-y];
    let art=segment(at([-115,0]),at([115,0]),C.line,1.4)+segment(at([0,-100]),at([0,100]),C.line,1.4)+
      segment(at([-100,-50]),at([100,50]),C.blue,2.6)+segment(at([-35,-105]),at([35,105]),C.teal,2.6);
    art+=mark('slopes-forty-five',path(arc(o,46,Math.atan(.5)*180/Math.PI,Math.atan(3)*180/Math.PI),C.gold,2.6)+
      label(194,107,'45°',C.gold,17)+label(372,90,'5|m| = 1 + 6m²',C.gold,21));
    if(step>=2)art+=mark('slopes-factor-quadratic',label(372,153,'(3u − 1)(2u − 1) = 0',C.blue,18));
    if(step===3)art+=mark('slopes-largest-product',frac(375,223,3,2,{color:C.teal,size:23})+label(374,198,'6u²',C.teal,17));
    return art;
  }
  slopeAngle.prompt=['두 기울기와 직선 사이 각의 관계를 식으로 쓰고 더 큰 기울기 곱을 구해 보자.','Use the angle between the two lines to find the larger possible product of slopes.','用两条直线的夹角列式，再比较斜率积的两个可能值。'];

  function squareIncircle(step,t){
    const at=([x,y])=>[48+186*x,245-186*y];
    const [a,b,c,d,m,o,p,k]=[[0,0],[1,0],[1,1],[0,1],[.5,1],[.5,.5],[.1,.2],[0,.5]].map(at);
    let art=poly([a,b,c,d],C.blue,'#f4f8fb')+circle(o,93,C.blue,'#eef5fa',1.6);
    art+=mark('incircle-midpoint-secant',draw(a,m,active(step,1,t),C.blue,2.4)+
      vertex(m,'M',0,-12,C.blue)+label(371,96,'AM = √5 ÷ 2',C.blue,20));
    if(step>=2)art+=mark('incircle-tangent-power',draw(a,k,active(step,2,t),C.gold,3.7)+dot(...k,4.2,{fill:C.gold})+
      vertex(p,'P',18,3,C.teal)+label(371,151,'AP × AM = ¼',C.gold,20));
    if(step===3)art+=mark('incircle-ap-length',segment(a,p,C.teal,3.3)+label(342,226,'AP =',C.teal,21)+frac(402,219,'√5','10',{color:C.teal,size:19}));
    return art+vertex(a,'A',-13,15)+vertex(b,'B',13,15)+vertex(c,'C',13,-10)+vertex(d,'D',-13,-10);
  }
  squareIncircle.prompt=['A에서 내접원에 그은 접선과 할선을 표시하고 세 길이의 관계를 써 보자.','Mark the tangent and secant from A and relate their lengths.','标出从 A 引出的切线和割线，再写出三段长度的关系。'];

  function chordMidpoint(step,t){
    const R=5*Math.SQRT2,ex=R-2*Math.sqrt(5),h=[ex/2,ex/2];
    const u=Math.SQRT1_2,half=Math.sqrt(R**2-h[0]**2-h[1]**2);
    const at=([x,y])=>[144+14*x,147-14*y];
    const [a,b,e,o,mid,c,d]=[[-R,0],[R,0],[ex,0],[0,0],h,[h[0]-u*half,h[1]+u*half],[h[0]+u*half,h[1]-u*half]].map(at);
    let art=circle(o,14*R,C.blue,'#eff5f9')+segment(a,b,C.blue,1.7)+segment(c,d,C.gold,2.2);
    art+=mark('chord-midpoint-perpendicular',draw(o,mid,active(step,1,t),C.teal,2.6)+
      label(379,93,'OH ⟂ CD',C.teal,20)+vertex(mid,'H',-12,-6,C.teal));
    if(step>=2)art+=mark('chord-midpoint-equal-legs',poly([o,e,mid],C.gold,'#f5e5d3',1.7)+
      label(379,147,'EH = OH',C.gold,21)+label(194,126,'45°',C.gold,15)+vertex(mid,'H',-12,-6,C.teal));
    if(step===3)art+=mark('chord-squared-length-total',segment(o,c,C.teal,2.1)+
      label(379,199,'2(CH² + OH²)',C.teal,19)+write(379,245,['2OC² = 100'],t,{size:22}));
    return art+[[a,'A',-13,4],[b,'B',12,4],[e,'E',9,19],[o,'O',-7,19],[c,'C',-10,-10],[d,'D',10,12]].map(([p,n,x,y])=>vertex(p,n,x,y)).join('');
  }
  chordMidpoint.prompt=['현의 중점 H와 원의 중심 O를 잇고, EH와 OH의 길이를 비교해 보자.','Join the chord midpoint H to centre O and compare EH with OH.','连接弦的中点 H 和圆心 O，再比较 EH 和 OH。'];

  function rootOrbit(step,t,locale){
    const o=[137,145],r=82;
    const roots=[180,300,420].map(angle=>polar(o,r,angle));
    let art=segment([30,145],[244,145],C.muted,1.4)+segment([137,36],[137,255],C.muted,1.4)+
      mark('three-cube-root-orbit',poly(roots,C.blue,'#e6eef7')+
      path(arc(o,28,180,180+120*active(step,1,t)),C.gold,2.5)+
      label(380,84,'r → ωr → ω²r',C.blue,22));
    if(step>=2)art+=mark('one-real-root-orbit',segment(roots[1],roots[2],C.gold,2,'4 3')+
      label(378,125,['켤레인 두 근','Two conjugate roots','两个共轭根'][locale],C.gold,17));
    if(step>=3)art+=mark('root-multiplicity-patterns',label(379,174,'(3, 1, 1)  ·  (1, 2, 2)',C.teal,20));
    if(step===4)art+=mark('root-constant-term',label(378,219,'−r⁵ = 2020',C.teal,21)+
      label(379,259,['다항식 2개','2 polynomials','两个多项式'][locale],C.teal,18));
    return art+vertex(roots[0],'r',-13,6)+vertex(roots[1],'ωr',12,14)+vertex(roots[2],'ω²r',16,-9);
  }
  rootOrbit.prompt=['복소평면에서 한 번에 120°씩 돌아가는 세 근을 그리고, 켤레인 두 근의 중복도를 비교해 보자.','Plot the three roots a 120° turn apart and compare the multiplicities of the conjugates.','在复平面上画出相差120°的三个根，再比较两个共轭根的重数。'];

  function cubeColourings(step,t,locale){
    const faces=[['U',1,0],['L',0,1],['F',1,1],['R',2,1],['B',3,1],['D',1,2]];
    function net(x,y,dark){
      return faces.map(([face,i,j])=>rect(x+i*24,y+j*24,24,24,{fill:dark.includes(face)?C.ink:'#eff4f8',stroke:C.muted,width:1.1})).join('');
    }
    let art=mark('cube-six-independent-faces',label(250,42,'2⁶ = 64',C.blue,20));
    if(step>=2)art+=mark('cube-two-black-face-classes',net(77,57,['F','U'])+net(321,57,['F','B'])+
      label(125,153,['이웃한 두 면 12가지','Adjacent pair: 12','相邻的两面：12'][locale],C.blue,17)+
      label(369,153,['마주 보는 두 면 3가지','Opposite pair: 3','相对的两面：3'][locale],C.blue,17));
    else art+=net(202,111,[]);
    if(step>=3)art+=mark('cube-three-black-face-classes',net(77,173,['F','U','R'])+net(321,173,['F','B','U'])+
      label(125,264,['한 꼭짓점에서 만남: 8','Meet at a vertex: 8','交于同一顶点：8'][locale],C.teal,17)+
      label(369,264,['마주 보는 한 쌍 포함: 12','Contain opposite pair: 12','含一组相对面：12'][locale],C.teal,17));
    if(step===4)art+=mark('cube-matching-probability',frac(247,222,'147','1024',{color:C.teal,size:18}));
    return art;
  }
  cubeColourings.prompt=['같은 수의 검은 면이라도 이웃한 면과 마주 보는 면의 배치를 나누어 세어 보자.','With the same number of black faces, distinguish adjacent arrangements from those with an opposite pair.','黑面数量相同时，区分相邻和相对的配置，再分别计数。'];

  function equallySpacedRoots(step,t,locale){
    const centers=[[78,122],[239,122],[399,122]],r=57;
    const points=(i,angles)=>angles.map(a=>polar(centers[i],r,a));
    let art=mark('unit-circle-two-opposite',circle(centers[0],r,C.blue,'#f0f5fa',1.7)+
      segment(...points(0,[0,180]),C.blue,2)+points(0,[0,180]).map(p=>dot(...p,4.5,{fill:C.blue})).join('')+
      label(centers[0][0],206,'n = 2',C.blue,19));
    if(step>=2){
      const three=points(1,[90,210,330]);
      art+=mark('unit-circle-three-equal',circle(centers[1],r,C.blue,'#f0f5fa',1.7)+
        three.map(p=>draw(centers[1],p,active(step,2,t),C.teal,2.2)+dot(...p,4.5,{fill:C.teal})).join('')+
        label(centers[1][0],206,'n = 3  ·  120°',C.teal,18));
    }
    if(step>=3){
      const duplicate=points(2,[0])[0];
      art+=mark('unit-circle-repeated-point-counterexample',circle(centers[2],r,C.gold,'#faf3ea',1.7)+
        points(2,[0,120,180,240]).map(p=>dot(...p,4.5,{fill:C.gold})).join('')+
        circle(duplicate,9,C.gold,'none',1.6)+label(centers[2][0],206,'n = 5',C.gold,19)+
        label(centers[2][0],232,['1에서 점이 겹침','Repeated at 1','在1处重合'][locale],C.gold,16));
    }
    if(step===4)art+=mark('unit-circle-qualifying-count',label(239,261,['가능한 정수 2개','2 qualifying integers','符合条件的整数有两个'][locale],C.teal,20));
    return art;
  }
  equallySpacedRoots.prompt=['서로 마주 보는 두 점과 정삼각형의 세 점을 먼저 표시한 뒤, 점이 겹치는 예를 만들어 보자.','Draw the opposite pair and equilateral triple first, then construct a counterexample with a repeated point.','先画出相对的两点和等边三角形的三个顶点，再构造有重合点的反例。'];

  function sineAreaProbability(step,t,locale){
    const at=([x,y])=>[49+219*x,239-163*y];
    const triangle=[[0,0],[.5,1],[1,0]];
    const a=step===2?.38:step===3?.8:mix(.8,Math.SQRT1_2,active(step,4,t));
    let art=mark('sine-height-profile',segment(at([0,0]),at([1.06,0]),C.muted,1.5)+segment(at([0,0]),at([0,1.1]),C.muted,1.5)+
      poly(triangle.map(at),C.blue,'#e9f1f8')+label(45,258,'0',C.muted,14)+label(268,258,'1',C.muted,14)+
      frac(158,259,1,2,{color:C.muted,size:14})+label(77,133,'2x',C.blue,16)+label(233,133,'2(1 − x)',C.blue,16)+
      label(366,75,['가능한 y 구간의 길이','Length of allowed y interval','y 的允许区间长度'][locale],C.blue,17));
    if(step===2)art+=mark('sine-left-triangle',poly([[0,0],[a,2*a],[a,0]].map(at),C.teal,'#d9eee9',2)+
      label(366,141,'P(a) = a',C.teal,20));
    if(step>=3)art+=mark('sine-right-triangle',poly([[a,0],[a,2*(1-a)],[1,0]].map(at),C.gold,'#f3e4d3',1.6)+
      label(at([a,0])[0],258,'a',C.gold,16)+label(328,154,'P(a) = 2 − a −',C.gold,16)+
      frac(406,149,'1','2a',{color:C.gold,size:17}));
    if(step===4)art+=mark('sine-probability-maximum',label(365,207,'a = 1 ÷ √2',C.teal,19)+
      write(370,250,['2 − √2'],t,{size:24}));
    return art;
  }
  sineAreaProbability.prompt=['x마다 가능한 y 구간의 길이를 그려, a에 따라 남거나 잘리는 삼각형의 넓이를 비교해 보자.','Graph the permitted length of y for each x and compare the triangles as a changes.','画出每个 x 对应的 y 区间长度，再比较随 a 改变的三角形面积。'];

  function squareRootsOfOddSums(step,t,locale){
    const columns=[1,2,3,4];
    let art=mark('odd-sums-build-square-numbers',
      columns.map((n,i)=>{
        const x=64+113*i;
        return Array.from({length:n*n},(_,j)=>rect(x-(n*11)/2+11*(j%n),111-11*Math.floor(j/n),10,10,{
          fill:(Math.floor(j/n)===n-1||j%n===n-1)?'#ecd9ac':'#d9e9f7',stroke:'none'})).join('')+
          label(x,149,String(n*n),C.blue,24);
      }).join(''));
    if(step===2)art+=mark('odd-sums-add-square-roots',
      columns.map((n,i)=>label(64+113*i,200,'√'+(n*n)+' = '+n,C.teal,20)).join('')+
      write(240,267,['1 + 2 + 3 + 4 = 10'],t,{size:25}));
    return art;
  }
  squareRootsOfOddSums.prompt=['각 근호 안의 홀수 합을 먼저 계산해 보자.',
    'Add the odd numbers inside each radical first.',
    '先求每个根号内的奇数之和。'];

  function reciprocalDifferenceFactors(step,t,locale){
    let art=mark('reciprocal-pair-factor-differences',
      label(240,62,'100² − 7² = (100 − 7)(100 + 7)',C.blue,22)+
      label(240,115,'70² − 11² = (70 − 11)(70 + 11)',C.gold,22));
    if(step===2)art+=mark('reciprocal-pair-cancels',
      frac(147,189,'100² − 7²','70² − 11²',{color:C.blue,size:19})+
      label(241,196,'×',C.muted,20)+frac(333,189,'70² − 11²','100² − 7²',{color:C.gold,size:19})+
      write(241,263,['= 1'],t,{size:26}));
    return art;
  }
  reciprocalDifferenceFactors.prompt=['제곱의 차를 인수분해해 두 분수가 어떤 관계인지 살펴보자.',
    'Factor the differences of squares and compare the two fractions.',
    '分解两个平方差，观察两分数之间的关系。'];

  function compareBaseballRecords(step,t,locale){
    let art=mark('win-records-add-games',
      label(122,64,'A: n',C.blue,24)+label(351,64,'B: n + 14',C.teal,24)+
      note(351,104,locale,'7승과 7패가 더 많아요','Seven more wins and losses','多胜7场，也多负7场'));
    if(step>=2)art+=mark('win-records-seven-more-wins',
      frac(96,164,'5(n + 14)','8',{color:C.teal,size:21})+label(203,170,'−',C.muted,20)+
      frac(285,164,'2n','3',{color:C.blue,size:21})+label(393,170,'= 7',C.gold,24));
    if(step===3)art+=mark('win-records-forty-two-games',
      label(154,252,'15(n + 14) − 16n = 168',C.blue,18)+write(374,253,['n = 42'],t,{size:22}));
    return art;
  }
  compareBaseballRecords.prompt=['승수와 패수의 차이로 전체 경기 수의 차이를 구해 보자.',
    'Use the differences in wins and losses to find the gap in total games.',
    '利用胜场和负场的差，找出总比赛场数之差。'];

  function factorialPerfectSquare(step,t,locale){
    let art=mark('factorials-take-out-common-factor',
      label(240,73,'(n + 2)! − (n + 1)!',C.ink,23)+
      label(240,130,'= (n + 1)! × (n + 1)',C.blue,23));
    if(step===2)art+=mark('factorials-cancel-to-square',
      frac(150,210,'(n + 1) × n! × (n + 1)','n!',{color:C.blue,size:19})+
      label(283,218,'=',C.muted,22)+write(382,216,['(n + 1)²'],t,{size:24}));
    return art;
  }
  factorialPerfectSquare.prompt=['분자에서 공통인 계승을 묶은 뒤 분모와 약분해 보자.',
    'Factor the common factorial in the numerator, then cancel with the denominator.',
    '先提取分子的公因式阶乘，再与分母约分。'];

  function squareRootOfReciprocalLogs(step,t,locale){
    let art=mark('reciprocal-logs-product-one',
      label(131,59,'u = log₂ 3',C.blue,24)+label(348,59,'v = log₃ 2',C.gold,24)+label(242,104,'uv = 1',C.teal,23));
    if(step>=2)art+=mark('reciprocal-logs-sum-under-radical',
      label(240,161,'log₂ 6 + log₃ 6 = u + v + 2',C.ink,22));
    if(step===3)art+=mark('reciprocal-logs-perfect-square',
      label(240,214,'(√u + √v)² = u + v + 2√(uv)',C.blue,21)+write(240,269,['√u + √v'],t,{size:25}));
    return art;
  }
  squareRootOfReciprocalLogs.prompt=['서로 역수인 로그에 주목해 근호 안의 식을 완전제곱식으로 바꾸자.',
    'Use the reciprocal logarithms to write the radicand as a perfect square.',
    '利用互为倒数的对数，把根号内的式子写成完全平方。'];

  function attainQuadraticMaximum(step,t,locale){
    let art=mark('maximum-substitute-u',
      frac(136,66,'t','2ᵗ',{color:C.blue,size:21})+label(67,73,'u =',C.ink,22)+
      label(325,73,'u − 3u²',C.blue,24));
    if(step>=2)art+=mark('maximum-complete-square',
      frac(126,144,'1','12',{color:C.teal,size:21})+label(226,151,'− 3(u −',C.ink,22)+
      frac(306,144,'1','6',{color:C.gold,size:21})+label(349,151,')²',C.ink,22));
    if(step===3)art+=mark('maximum-continuity-reaches-one-sixth',
      segment([75,222],[397,222],C.line,2.4)+dot(75,222,4,{fill:C.blue})+
      dot(182,222,5,{fill:C.gold})+dot(397,222,4,{fill:C.blue})+
      label(75,253,'0',C.blue,19)+frac(182,257,'1','6',{color:C.gold,size:17})+
      frac(397,257,'1','2',{color:C.blue,size:17}));
    return art;
  }
  attainQuadraticMaximum.prompt=['완전제곱식에서 최댓값을 찾고 실제로 그 값에 도달하는지 확인하자.',
    'Complete the square, then check that the maximum is attained.',
    '先配方求上界，再验证这个最大值能够取到。'];

  window.GFIELDProcessAMC12B2020=Object.freeze({
    1:squareRootsOfOddSums,2:reciprocalDifferenceFactors,3:amc10[3],4:amc10[4],5:compareBaseballRecords,
    6:factorialPerfectSquare,7:slopeAngle,8:amc10[9],9:amc10[10],10:squareIncircle,11:amc10[14],12:chordMidpoint,
    13:squareRootOfReciprocalLogs,14:amc10[16],15:amc10[17],16:amc10[18],17:rootOrbit,18:amc10[21],
    19:amc10[23],20:cubeColourings,21:amc10[24],22:attainQuadraticMaximum,23:equallySpacedRoots,
    24:amc10[25],25:sineAreaProbability
  });
})();
