(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const words=(i,ko,en,zh)=>[ko,en,zh][i];
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const blend=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
  const draw=(a,b,t,color,width=3)=>segment(a,blend(a,b,t),color,width);
  const circle=(p,r,stroke,fill='none',width=2)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'"/>';
  const polar=([x,y],r,angle)=>[x+r*Math.cos(angle),y-r*Math.sin(angle)];
  function arc(o,r,from,to,color,width=2){
    const a=polar(o,r,from),b=polar(o,r,to);
    return '<path d="M '+a.join(' ')+' A '+r+' '+r+' 0 '+(to-from>Math.PI?1:0)+' 0 '+b.join(' ')+'" stroke="'+color+'" fill="none" stroke-width="'+width+'" stroke-linecap="round"/>';
  }

  function commonChord(step,t,locale){
    const origin=[96,243],u=8.8;
    const at=([x,y])=>[origin[0]+u*x,origin[1]-u*y];
    const red=at([4,0]),blue=at([0,10]),crossing=at([200/29,80/29]);
    let scene=circle(blue,10*u,C.blue,'#edf4fa')+circle(red,4*u,C.gold,'#f3e8d5')+
      segment(at([-10.7,0]),at([17.5,0]),C.line,1.5)+segment(at([0,-5.2]),at([0,22.5]),C.line,1.5)+
      label(252,260,'x',C.muted,15)+label(85,49,'y',C.muted,15)+
      dot(...origin,3.5,{fill:C.ink})+label(86,262,'O',C.ink,16)+
      dot(...red,3,{fill:C.gold})+dot(...blue,3,{fill:C.blue});
    scene+=label(red[0]+5,red[1]+23,'(4, 0)',C.gold,16)+label(124,148,'(0, 10)',C.blue,16);
    if(step===1)scene+=mark('circle-centres',label(360,128,words(locale,'원의 중심과 반지름','Centres and radii','圆心与半径'),C.muted,19)+
      label(360,169,'4, 10',C.teal,23));
    if(step>=2){
      scene+=mark('circle-equations',label(369,96,'x² + y² = 8x',C.gold,22)+label(369,137,'x² + y² = 20y',C.blue,22)+
        dot(...crossing,3.4,{fill:C.teal}));
    }
    if(step===3)scene+=mark('radical-axis',draw(origin,crossing,part(t,0,.9),C.teal)+
      group(segment(at([-7.5,-3]),origin,C.teal,1.6,'4 4')+segment(crossing,at([17,6.8]),C.teal,1.6,'4 4'),'opacity="'+part(t,.55,1)+'"')+
      label(355,184,'8x = 20y',C.ink,22)+label(338,237,'y =',C.teal,22)+frac(373,229,'2','5',{color:C.teal,size:20})+label(400,237,'x',C.teal,22));
    return scene;
  }
  commonChord.prompt=['두 원의 방정식을 빼서 교점을 지나는 직선을 찾아보자.',
    'Subtract the circle equations to find the line through the intersections.',
    '两圆方程相减，求经过两个交点的直线。'];

  function frogLanding(step,t,locale){
    const a=[173,155],o=[69,155],radius=104,delta=2*Math.asin(1/4),upper=polar(a,radius,Math.PI-delta);
    let scene=circle(a,radius,C.blue,'#eef4fa')+segment(o,a,C.blue,2.4)+dot(...a,3.5,{fill:C.blue})+
      dot(...o,3.5,{fill:C.ink})+label(178,177,'A',C.blue,16)+label(54,159,'O',C.ink,16);
    if(step===1)scene+=mark('second-jump-circle',label(365,135,words(locale,'두 번째 도약의 착지점','Second landing positions','第二次跳跃的落点'),C.muted,17)+
      label(370,178,words(locale,'반지름 2','Radius 2','半径为2'),C.blue,22));
    if(step>=2){
      scene+=mark('landing-boundary',circle(o,radius/2,C.gold,'none',1.6)+segment(a,upper,C.teal,2)+
        segment(o,upper,C.gold,2)+dot(...upper,3.5,{fill:C.teal})+label(61,90,'B',C.teal,16)+
        arc(a,36,Math.PI-delta,Math.PI,C.gold)+label(125,143,'θ',C.gold,17));
      if(step===2)scene+=label(376,157,'OB = 4 sin(θ ÷ 2)',C.ink,20)+label(376,200,'OB < 1',C.gold,21);
    }
    if(step===3)scene+=mark('allowable-landing-arc',arc(a,radius,Math.PI-delta,Math.PI-delta+2*delta*part(t,0,.85),C.teal,4)+
      label(371,140,words(locale,'허용되는 원호의 비율','Fraction of the circle','允许圆弧所占的比例'),C.muted,17)+
      frac(370,189,'2 arcsin(¼)','π',{color:C.teal,size:21}));
    return scene;
  }
  frogLanding.prompt=['두 번째 도약에서 출발점과의 거리가 1보다 작은 원호를 찾아보자.',
    'Find the arc of second landing points less than one unit from the start.',
    '找出第二次落点与起点的距离小于1的那段弧。'];

  function lampshade(step,t,locale){
    const o=[154,242],u=10.8,outer=12*u,inner=6*u;
    const bug=polar(o,outer,0),honey=polar(o,inner,Math.PI/2),contact=polar(o,inner,Math.PI/3);
    if(step===1){
      const a=[74,111],b=[174,111],c=[224,198],d=[24,198],foot=[174,198];
      return mark('frustum-cross-section',segment(a,b,C.blue,3)+segment(b,c,C.blue,3)+
        segment(c,d,C.blue,3)+segment(d,a,C.blue,3)+segment(b,foot,C.line,2)+
        dot(...foot,3,{fill:C.gold})+label(196,220,'3',C.gold,18)+label(154,163,'3√3',C.gold,19)+
        label(220,152,'6',C.teal,21)+label(373,135,words(locale,'단면에서 모선의 길이','Slant length in cross-section','由轴截面求母线长'),C.muted,17)+
        label(371,184,'√(3² + (3√3)²) = 6',C.teal,19));
    }
    const outerL=polar(o,outer,Math.PI),innerL=polar(o,inner,Math.PI);
    let scene=mark('frustum-net',arc(o,outer,0,Math.PI,C.blue,2.5)+arc(o,inner,0,Math.PI,C.blue,2.5)+
      segment(outerL,innerL,C.blue,2.5)+segment(polar(o,inner,0),bug,C.blue,2.5)+
      segment(o,bug,C.line,1.5,'4 4')+segment(o,honey,C.line,1.5,'4 4')+
      arc(o,29,0,Math.PI/2,C.gold)+frac(189,205,'π','2',{color:C.gold,size:15})+
      dot(...bug,4,{fill:C.blue})+dot(...honey,4,{fill:C.gold})+
      label(267,265,words(locale,'벌레','Bug','虫'),C.blue,16)+
      label(155,158,words(locale,'꿀','Honey','蜂蜜'),C.gold,16));
    if(step===2)scene+=label(371,134,words(locale,'원뿔대의 옆면','Unfolded lateral surface','圆台侧面展开图'),C.muted,17)+label(371,177,words(locale,'전체 중심각은 π','Sector angle is π','扇形圆心角为 π'),C.blue,20);
    if(step>=3){
      scene+=mark('frustum-inner-tangent',segment(bug,honey,C.muted,1.45,'4 4')+segment(o,contact,C.line,1.5,'3 4')+
        draw(bug,contact,step===3?part(t,0,.8):1,C.teal,3)+dot(...contact,3.5,{fill:C.teal})+
        label(368,139,'√(12² − 6²) = 6√3',C.teal,20));
    }
    if(step>=4){
      scene+=mark('frustum-inner-arc',arc(o,inner,Math.PI/3,Math.PI/3+Math.PI/6*(step===4?part(t,0,.87):1),C.gold,4)+
        label(366,180,words(locale,'안쪽 원호','Inner arc','内圆弧'),C.gold,17)+label(327,216,'6 ×',C.gold,19)+
        frac(366,208,'π','6',{color:C.gold,size:18})+label(403,216,'= π',C.gold,18));
    }
    if(step===5)scene+=mark('frustum-shortest-path',write(369,267,['6√3 + π'],t,{size:21}));
    return scene;
  }
  lampshade.prompt=['원뿔대의 옆면을 펼쳐 벌레에서 꿀까지의 최단 경로를 찾아보자.',
    'Unfold the lampshade and find the shortest route from the bug to the honey.',
    '展开圆台的侧面，找出从虫到蜂蜜的最短路径。'];

  function logarithmRadicand(step,t,locale){
    let scene=mark('radicand-change-variable',label(128,64,'t = log n ≥ 0',C.blue,24)+
      frac(350,59,'t(2 − t)','t − 3',{color:C.blue,size:23}));
    if(step>=2){
      const axis=y=>segment([65,y],[426,y],C.line,2);
      scene+=mark('radicand-sign-chart',axis(155)+label(441,160,'t',C.muted,18)+
        [65,238,325].map((x,i)=>dot(x,155,5,{fill:i===2?'#fff':C.teal,stroke:C.teal,width:2})+
          label(x,180,['0','2','3'][i],C.blue,19)).join('')+
        segment([238,155],[319,155],C.teal,4)+
        label(154,136,'−',C.gold,20)+label(281,136,'+',C.teal,20)+label(381,136,'−',C.gold,20)+
        label(325,209,words(locale,'분모 0','Zero denominator','分母为0'),C.muted,16));
    }
    if(step===3)scene+=mark('radicand-integer-count',label(161,245,'n = 1, 100, …, 999',C.blue,21)+
      write(360,247,['1 + 900 = 901'],t,{size:21}));
    return scene;
  }
  logarithmRadicand.prompt=['로그를 문자로 바꾸고 분수식의 부호를 수직선에 표시하자.',
    'Replace the logarithm with a variable and track the sign on a number line.',
    '用一个变量代替对数，再在数轴上标出分式的符号。'];

  function subsetsByMinimum(step,t,locale){
    let scene=mark('subsets-fix-least-element',label(240,52,words(locale,'최솟값 k를 먼저 고르기','Fix the minimum k','先确定最小元素 k'),C.muted,21)+
      label(240,91,words(locale,'k보다 큰 12 − k개 중 k − 1개 선택','Choose k − 1 from the 12 − k larger elements','从比 k 大的12 − k个元素中选k − 1个'),C.blue,17));
    if(step>=2)scene+=mark('subsets-minimum-range',label(130,134,'k − 1 ≤ 12 − k',C.blue,21)+
      label(358,134,'1 ≤ k ≤ 6',C.teal,22));
    if(step===3)scene+=mark('subsets-six-counts',
      [1,10,36,56,35,6].map((n,i)=>{
        const x=56+73*i;
        return rect(x-30,170,60,53,{rx:6,fill:'#e8f1f8'})+label(x,190,'k = '+(i+1),C.muted,13)+label(x,213,String(n),C.blue,20);
      }).join('')+write(240,267,['1 + 10 + 36 + 56 + 35 + 6 = 144'],t,{size:20}));
    return scene;
  }
  subsetsByMinimum.prompt=['집합의 최솟값을 정한 뒤 나머지 원소를 고르는 방법을 세어 보자.',
    'Fix the least element of the set and count the choices for the others.',
    '先确定集合的最小元素，再数其余元素的选法。'];

  function trapezoidMaximum(step,t,locale){
    const a=[28,213],b=[288,213],c=[223,step===3?148:118],d=[93,c[1]],e=[d[0],213],f=[c[0],213];
    let scene=mark('trapezoid-drop-altitudes',
      '<polygon points="'+[a,b,c,d].map(p=>p.join(',')).join(' ')+'" fill="#edf4fa" stroke="'+C.blue+'" stroke-width="2"/>'+
      segment(d,e,C.gold,2,'4 3')+segment(c,f,C.gold,2,'4 3')+
      label(63,234,'x',C.gold,18)+label(256,234,'x',C.gold,18)+
      label(106,176,'h',C.gold,19)+label(56,167,'1',C.blue,18));
    if(step>=2)scene+=mark('trapezoid-base-lengths',label(156,c[1]-12,'2x',C.blue,19)+label(156,234,'4x',C.blue,19)+
      label(383,106,'A = 3xh',C.teal,23)+label(383,143,'x² + h² = 1',C.blue,19));
    if(step===3)scene+=mark('trapezoid-area-equality',label(391,182,'2xh ≤ 1',C.blue,20)+
      label(352,225,'A ≤',C.teal,22)+frac(408,219,'3','2',{color:C.teal,size:24})+label(383,260,'x = h',C.muted,18));
    return scene;
  }
  trapezoidMaximum.prompt=['사다리꼴 양쪽의 직각삼각형으로 넓이가 가장 클 때를 찾아보자.',
    'Use the two right triangles to find when the trapezoid has maximum area.',
    '利用两侧的直角三角形确定梯形面积何时最大。'];

  function compareComplexParts(step,t,locale){
    let scene=mark('complex-parts-write-equation',label(240,47,'z = a + bi',C.ink,24)+
      label(107,103,'a² + b²i',C.blue,22)+label(182,103,'=',C.muted,22)+
      label(326,103,'(a² − b² + 40) + 2abi',C.blue,20));
    if(step>=2)scene+=mark('complex-parts-match',
      rect(44,140,176,65,{rx:6,fill:'#e6f1fa'})+rect(260,140,176,65,{rx:6,fill:'#e4f1ec'})+
      label(132,165,words(locale,'실수 부분','Real parts','实部'),C.muted,16)+label(132,192,'b² = 40',C.blue,22)+
      label(348,165,words(locale,'허수 부분','Imaginary parts','虚部'),C.muted,16)+label(348,192,'b² = 2ab',C.teal,22));
    if(step===3)scene+=mark('complex-parts-modulus',label(163,247,'a² = 10',C.blue,20)+
      write(340,248,['|z| = √50 = 5√2'],t,{size:22}));
    return scene;
  }
  compareComplexParts.prompt=['복소수 식에서 실수 부분과 허수 부분을 각각 비교하자.',
    'Compare the real parts and imaginary parts of the complex equation separately.',
    '分别比较复数等式两边的实部与虚部。'];

  function cubicRootSets(step,t,locale){
    let scene=mark('cubic-roots-absolute-values',label(240,45,'uvw = −6',C.ink,24)+
      label(123,89,'(|u|, |v|, |w|)',C.muted,18)+label(344,89,words(locale,'서로 다른 세 근','Distinct roots','三个不同的根'),C.muted,18)+
      segment([39,104],[441,104],C.line)+label(124,138,'(1, 1, 6)',C.blue,20)+label(124,189,'(1, 2, 3)',C.blue,20));
    if(step>=2)scene+=mark('cubic-roots-first-set',label(342,138,'{−1, 1, 6}',C.teal,22)+segment([39,153],[441,153],C.line));
    if(step>=3)scene+=mark('cubic-roots-other-sets',
      label(333,185,'{−1, 2, 3}, {1, −2, 3}',C.teal,18)+label(335,215,'{1, 2, −3}, {−1, −2, −3}',C.teal,18));
    if(step===4)scene+=mark('cubic-roots-count',write(240,266,['1 + 4 = 5'],t,{size:24}));
    return scene;
  }
  cubicRootSets.prompt=['근의 곱을 이용해 절댓값을 정한 다음 부호를 나누어 보자.',
    'Use the product to find possible absolute values, then assign signs.',
    '用根的乘积找出绝对值，再分类确定符号。'];

  function changeCoinAmounts(step,t,locale){
    let scene=mark('coins-29-not-attainable',label(240,46,'29 − 15 = 14',C.gold,24)+
      label(240,81,words(locale,'6과 10으로 14를 만들 수 없음','6 and 10 cannot make 14','只用6和10无法凑成14'),C.muted,18));
    if(step>=2){
      const forms=['5 × 6','15 + 10 + 6','2 × 10 + 2 × 6','15 + 3 × 6','10 + 4 × 6','15 + 2 × 10'];
      scene+=mark('coins-six-consecutive-amounts',forms.map((f,i)=>{
        const x=94+(i%3)*146,y=112+Math.floor(i/3)*51;
        return rect(x-64,y-5,128,45,{rx:6,fill:'#e7f1f9'})+
          label(x,y+12,String(30+i),C.teal,17)+label(x,y+31,f,C.muted,14);
      }).join(''));
    }
    if(step>=3)scene+=mark('coins-add-six',label(240,235,words(locale,'각 금액에 6씩 더하면 30 이상을 모두 만들 수 있어요.','Add multiples of 6 to reach every amount from 30.','各加若干个6，便能凑出所有不小于30的金额。'),C.blue,16));
    if(step===4)scene+=mark('coins-largest-digit-sum',write(240,282,['2 + 9 = 11'],t,{size:23}));
    return scene;
  }
  changeCoinAmounts.prompt=['연속한 여섯 금액을 만든 뒤 6씩 더해 갈 수 있는지 살펴보자.',
    'Find six consecutive amounts and see what adding more sixes produces.',
    '先凑出六个连续金额，再看不断加6能得到什么。'];

  function cosineProgressionTriangle(step,t,locale){
    const a=[68,218],b=[202,218],c=[a[0]-80*Math.cos(Math.PI/3),a[1]-80*Math.sin(Math.PI/3)];
    let scene=mark('cosine-progression-sides',
      '<polygon points="'+[a,b,c].map(p=>p.join(',')).join(' ')+'" fill="#edf4fa" stroke="'+C.blue+'" stroke-width="2"/>'+
      arc(a,26,0,2*Math.PI/3,C.gold)+label(112,194,'120°',C.gold,18)+
      label(117,241,step>=3?'10':'6 + d',C.blue,19)+label(30,186,'6',C.blue,18)+
      label(133,159,step>=3?'14':'6 + 2d',C.blue,18));
    if(step>=2)scene+=mark('cosine-progression-equation',
      label(347,83,'(6 + 2d)²',C.blue,22)+label(345,114,'= 6² + (6 + d)² + 6(6 + d)',C.blue,17));
    if(step>=3)scene+=mark('cosine-progression-difference',
      label(344,156,'(d − 4)(d + 6) = 0',C.muted,18)+label(342,186,'d = 4',C.teal,23));
    if(step===4)scene+=mark('cosine-progression-area',write(343,250,['A = 15√3'],t,{size:24}));
    return scene;
  }
  cosineProgressionTriangle.prompt=['변의 길이를 공차로 나타내고 코사인 법칙으로 공차를 구하자.',
    'Use the common difference to write the sides, then apply the cosine rule.',
    '用公差表示三边，再用余弦定理求公差。'];

  function weightedSemesterMeans(step,t,locale){
    let scene=mark('semester-means-grid',
      label(243,51,words(locale,'1학기','Semester 1','第一学期'),C.muted,18)+label(370,51,words(locale,'2학기','Semester 2','第二学期'),C.muted,18)+
      label(103,89,'Zelda',C.blue,18)+label(103,124,'Yolanda',C.teal,18)+
      label(243,89,'z',C.blue,20)+label(370,89,'z + 18',C.blue,20)+label(243,124,'z + 3',C.teal,20)+label(370,124,'z + 21',C.teal,20));
    if(step>=2)scene+=mark('semester-weighted-means',
      label(131,164,'z + 18v',C.blue,20)+label(349,164,'z + 3 + 18u',C.teal,20));
    if(step>=3)scene+=mark('semester-difference-bounds',
      label(240,210,'−15 < 3 + 18(u − v) < 21',C.blue,22));
    if(step===4)scene+=mark('semester-feasible-examples',
      label(240,264,words(locale,'욜란다가 높거나, 같거나, 젤다가 높을 수 있어요.','Yolanda can lead, tie or trail.','Yolanda 可以较高、相同或较低。'),C.teal,19));
    return scene;
  }
  weightedSemesterMeans.prompt=['학기별 평균을 퀴즈 수에 따라 가중 평균으로 합쳐 보자.',
    'Combine the semester means using the share of quizzes in each semester.',
    '按每学期测验次数所占的比例，求全年加权平均。'];

  function functionalEquationValue(step,t,locale){
    let scene=mark('function-substitute-zero',label(240,58,'b = 0',C.muted,19)+
      label(240,97,'2f(a) = 2f(a)f(0)',C.blue,24)+
      label(240,132,words(locale,'f가 항상 0이거나 f(0) = 1','Either f is identically zero or f(0) = 1','f 恒为0，或 f(0) = 1'),C.teal,19));
    if(step>=2)scene+=mark('function-substitute-half',label(240,184,'f(1) + 1 = 2 f(½)² ≥ 0',C.blue,23)+
      label(240,220,'f(1) ≥ −1',C.teal,23));
    if(step===3)scene+=mark('function-possible-values',label(240,269,
      words(locale,'가능한 값: −1, 0, 1, 2','Possible choices: −1, 0, 1, 2','可取的选项：−1、0、1、2'),C.teal,21));
    return scene;
  }
  functionalEquationValue.prompt=['0과 1/2을 차례로 대입해 f(1)이 가질 수 있는 값을 좁혀 보자.',
    'Substitute zero and one half to constrain the value of f(1).',
    '依次代入0和二分之一，缩小 f(1) 的取值范围。'];

  function diceProductExponents(step,t,locale){
    let scene=mark('dice-products-prime-powers',label(240,43,'2ᵃ · 3ᵇ · 5ⁿ⁻ᵐ',C.ink,25)+
      label(240,78,words(locale,'m은 5가 나오지 않은 주사위 수','m counts dice not showing 5','m 是没掷出5的骰子个数'),C.muted,18));
    if(step>=2)scene+=mark('dice-products-exponent-intervals',
      rect(45,109,175,63,{rx:6,fill:'#e5eff8'})+rect(260,109,175,63,{rx:6,fill:'#e1f0e9'})+
      label(132,132,'3, 6',C.blue,19)+label(133,157,'0 … b',C.blue,19)+
      label(350,132,'1, 2, 4',C.teal,19)+label(352,157,'0 … 2(m − b)',C.teal,19));
    if(step>=3)scene+=mark('dice-products-fixed-five',label(240,205,'0 ≤ a ≤ 2m − b',C.blue,21));
    if(step>=4)scene+=mark('dice-products-telescope',frac(175,254,'(n + 1)²(n + 2)','2',{color:C.blue,size:19})+
      label(322,257,step===5?'= 936  ⇒  n = 11':'',C.teal,18));
    if(step===5)scene+=mark('dice-products-result',label(376,286,'12² × 13 ÷ 2',C.muted,16));
    return scene;
  }
  diceProductExponents.prompt=['5의 지수를 먼저 정하고 2와 3의 지수가 될 수 있는 값을 세자.',
    'Fix the exponent of 5, then count the possible exponents of 2 and 3.',
    '先固定5的指数，再数2和3的指数有哪些可能。'];

  function lcmExponentOrder(step,t,locale){
    let scene=mark('lcm-pairwise-maximum',label(240,44,'x₁ ≤ x₂ ≤ x₃ ≤ x₄',C.ink,24)+
      label(240,79,words(locale,'최소공배수는 큰 지수','An LCM uses the greater exponent','最小公倍数取较大的指数'),C.muted,17));
    if(step>=2)scene+=mark('lcm-sorted-maxima',label(240,120,'x₂, x₃, x₃, x₄, x₄, x₄',C.blue,23));
    if(step>=3)scene+=mark('lcm-prime-two-row',label(79,168,'2',C.blue,20)+
      label(223,168,'1, 2, 2, 3, 3, 3',C.muted,19)+label(373,168,'6 − 6 = 0',C.teal,20));
    if(step>=4)scene+=mark('lcm-prime-three-five-rows',label(79,203,'3',C.blue,20)+
      label(223,203,'2, 3, 3, 3, 3, 3',C.muted,19)+label(373,203,'9 − 8 = 1',C.teal,20)+
      label(79,237,'5',C.blue,20)+label(223,237,'2, 2, 2, 3, 3, 3',C.muted,19)+label(373,237,'7 − 7 = 0',C.teal,20));
    if(step===5)scene+=mark('lcm-gcd-from-minima',write(241,280,['2⁰ × 3¹ × 5⁰ = 3'],t,{size:22}));
    return scene;
  }
  lcmExponentOrder.prompt=['각 소수의 지수를 작은 순서로 놓고 최대공약수에 들어갈 지수를 찾아보자.',
    'Sort the exponents for each prime to find the exponents of the gcd.',
    '把每个素数的指数从小到大排列，求最大公因数中的指数。'];

  const prior=window.GFIELDProcessAMC10B2023;
  window.GFIELDProcessAMC12B2023=Object.freeze({
    1:prior[1],2:prior[2],3:prior[3],4:prior[4],5:prior[10],6:prior[12],
    7:logarithmRadicand,8:subsetsByMinimum,9:prior[13],10:commonChord,11:trapezoidMaximum,
    12:compareComplexParts,13:prior[17],14:cubicRootSets,15:prior[18],16:changeCoinAmounts,
    17:cosineProgressionTriangle,18:weightedSemesterMeans,19:prior[21],20:frogLanding,
    21:lampshade,22:functionalEquationValue,23:diceProductExponents,24:lcmExponentOrder,25:prior[25]
  });
})();
