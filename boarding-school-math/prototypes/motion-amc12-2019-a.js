(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const amc10=window.GFIELDProcessAMC10A2019;
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const atProgress=(step,n,t)=>step===n?part(t,0,.83):1;
  const draw=(a,b,t,color,width=3)=>segment(a,[mix(a[0],b[0],t),mix(a[1],b[1],t)],color,width);
  const shape=(type,points,stroke,fill,width)=>'<'+type+' points="'+points.map(p=>p.join(',')).join(' ')+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const poly=(points,color,fill='none',width=2)=>shape('polygon',points,color,fill,width);
  const path=(points,color,width=2)=>shape('polyline',points,color,'none',width);
  const polar=([x,y],r,deg)=>[x+r*Math.cos(deg*Math.PI/180),y-r*Math.sin(deg*Math.PI/180)];
  const arc=(o,r,a,b)=>Array.from({length:37},(_,i)=>polar(o,r,mix(a,b,i/36)));
  const vertex=(p,value,dx,dy,color=C.ink)=>dot(...p,3.1,{fill:color})+label(p[0]+dx,p[1]+dy,value,color,15);

  function divisorColours(step,t,locale){
    const colours=['#af5648','#278071','#345f97'];
    const position={2:[128,68],4:[82,128],8:[165,128],6:[227,68],3:[278,125],9:[331,183],5:[93,218],7:[172,218]};
    const edges=[[2,4],[4,8],[2,8],[2,6],[6,3],[3,9]];
    let art=edges.map(([a,b])=>segment(position[a],position[b],C.line,2)).join('');
    const node=(number,color)=>dot(...position[number],16,{fill:color})+
      label(position[number][0],position[number][1]+5,String(number),C.paper,15);
    art+=mark('divisor-colour-triangle',[2,4,8].map((n,i)=>node(n,colours[i])).join('')+label(402,81,'3 × 2 × 1',C.blue,18));
    if(step>=2)art+=mark('divisor-colour-tail',[6,3,9,5,7].map((n,i)=>node(n,colours[[1,0,2,0,1][i]])).join('')+
      label(418,138,'2 × 2 × 2',C.teal,18)+label(416,182,'3 × 3',C.teal,18));
    if(step===3)art+=mark('divisor-colour-count',write(407,236,['432'],t,{size:24}));
    return art+label(171,261,['5와 7은 다른 수와 연결되지 않아요','5 and 7 have no edges','5和7没有连边'][locale],C.muted,15);
  }
  divisorColours.prompt=['약수와 배수를 선으로 연결한 뒤, 색을 어떤 순서로 정하면 세기 쉬운지 살펴보자.','Join each divisor to its multiple, then choose an order that makes the colour choices easy to count.','先连出整除关系，再找出方便计数的染色顺序。'];

  function integerTriangle(step,t){
    const a=[55,212],b=[243,212],c=[55+47*1.375,212-47*Math.sqrt(4-1.375**2)];
    let art=poly([a,b,c],C.blue,'#edf4fa')+vertex(a,'A',-11,14)+vertex(b,'B',12,14)+vertex(c,'C',-1,-12);
    art+=mark('integer-triangle-sines',label(380,94,'sin A : sin B : sin C',C.blue,17)+
      label(380,126,'3√15 : 2√15 : 4√15',C.blue,18));
    if(step>=2)art+=mark('integer-triangle-side-ratio',label(83,170,'2',C.gold,17)+label(191,167,'3',C.gold,17)+
      label(149,238,'4',C.gold,17)+label(380,174,'3 : 2 : 4',C.gold,21));
    if(step===3)art+=mark('integer-triangle-perimeter',write(380,230,['3 + 2 + 4 = 9'],t,{size:21}));
    return art;
  }
  integerTriangle.prompt=['세 각의 사인값을 비교하고, 사인법칙으로 변의 비를 구해 보자.','Compare the sines, then use the sine rule to find the smallest integer side lengths.','先比较角的正弦，再用正弦定理求最小整数边长。'];

  function unitComplexPowers(step,t,locale){
    const o=[140,150],r=83;
    let art=segment([43,150],[239,150],C.line,1.2)+segment([140,53],[140,247],C.line,1.2)+path(arc(o,r,0,360),C.blue,2);
    const [one,z,neg]=[0,45,180].map(a=>polar(o,r,a));
    art+=mark('complex-eighth-root',draw(o,z,atProgress(step,1,t),C.blue,2.6)+vertex(z,'z',11,-7,C.blue)+label(387,90,'z⁸ = 1',C.blue,23));
    if(step>=2)art+=mark('complex-square-remainders',vertex(one,'3',14,5,C.gold)+vertex(neg,'3',-14,5,C.gold)+
      vertex(z,'6',14,13,C.teal)+label(386,155,['제곱의 나머지: 0, 1, 4','Square remainders: 0, 1, 4','平方的余数：0、1、4'][locale],C.gold,17));
    if(step===3)art+=mark('complex-conjugate-product',segment(neg,one,C.gold,2.5)+
      label(386,205,'3 − 3 + 6z = 6z',C.teal,20)+label(386,246,'|6z|² = 36',C.teal,23));
    return art;
  }
  unitComplexPowers.prompt=['제곱한 지수를 8로 나눈 나머지가 같은 항끼리 묶어 보자.','Group the terms by the remainder of each squared exponent modulo eight.','把平方指数除以8余数相同的项合在一起。'];

  function tangentEquilateral(step,t){
    const root=Math.sqrt(3),px=-17/(2*root),height=20*(2*root)/Math.sqrt(13)-17,s=2*height/root;
    const at=([x,y])=>[190+10*x,251-10*y],o=at([0,0]);
    const [a,b,c,p,m,f]=[[px-s/4,17+height],[px-3*s/4,17],[px+s/4,17],[px,17],[px-s/4,17],[0,17]].map(at);
    let art=path(arc(o,200,49,145),C.blue,1.8)+path(arc(o,170,38,146),C.line,1.8)+
      segment(at([-11,17]),at([7,17]),C.gold,1.7)+segment(o,f,C.muted,1.5,'4 4')+
      poly([a,b,c],C.teal,'#d7eee8',2.1);
    art+=mark('annulus-tangent-line',label(387,76,'BC: y = 17',C.gold,20)+vertex(f,'(0, 17)',36,6,C.gold)+vertex(o,'O',10,14));
    if(step>=2){
      const enlarged=[[35,161],[82,161],[105.5,161],[129,161]];
      art+=mark('annulus-quarter-side-offset',draw(a,m,atProgress(step,2,t),C.teal,1.7)+
        dot(...p,3.4,{fill:C.gold})+label(387,122,'BP : CP = 3 : 1',C.teal,18)+
        rect(21,132,116,79,{fill:C.paper,stroke:C.line,rx:6})+
        segment(enlarged[0],enlarged[3],C.blue,1.5)+
        enlarged.map((q,i)=>vertex(q,'BMPC'[i],0,-10,i===2?C.gold:C.ink)).join('')+
        segment([82,172],[105.5,172],C.teal,2)+frac(94,188,'s',4,{color:C.teal,size:13}));
    }
    if(step>=3)art+=mark('annulus-collinear-op',draw(o,a,atProgress(step,3,t),C.blue,2.2)+vertex(o,'O',12,15)+
      label(345,161,'t = −',C.blue,18)+frac(408,155,17,'2√3',{color:C.blue,size:16}));
    if(step>=4)art+=mark('annulus-side-length',frac(343,218,80,'√13',{color:C.teal,size:17})+label(380,224,'−',C.teal)+
      frac(423,218,34,'√3',{color:C.teal,size:17}));
    if(step===5)art+=mark('annulus-integer-sum',label(385,270,'80 + 13 + 34 + 3 = 130',C.teal,17));
    return art+vertex(a,'A',-3,-11)+vertex(b,'B',-9,17)+vertex(c,'C',12,17);
  }
  tangentEquilateral.prompt=['접선 BC를 가로로 놓고 P와 밑변 중점이 떨어진 거리를 나타내 보자.','Place BC horizontally and locate P relative to the midpoint of BC.','把 BC 放在水平线上，找出 P 与 BC 中点之间的距离。'];

  function orthicAngles(step,t,locale){
    const a=[115,51],b=[49,229],c=[242,229];
    const foot=(p,u,v)=>{
      const dx=v[0]-u[0],dy=v[1]-u[1],t=((p[0]-u[0])*dx+(p[1]-u[1])*dy)/(dx*dx+dy*dy);
      return [u[0]+t*dx,u[1]+t*dy];
    };
    const d=foot(a,b,c),e=foot(b,a,c),f=foot(c,a,b);
    const direction=(u,v)=>Math.atan2(u[1]-v[1],v[0]-u[0])*180/Math.PI;
    let art=mark('orthic-altitudes',poly([a,b,c],C.blue,'#ecf3f9')+poly([d,e,f],C.teal,'#d8eee9',2.2)+
      [[a,d],[b,e],[c,f]].map(([x,y])=>draw(x,y,atProgress(step,1,t),C.muted,1.4)).join('')+
      path(arc(a,23,direction(a,b)+360,direction(a,c)+360),C.gold,1.8)+label(a[0]+6,a[1]+40,'α',C.gold,15)+
      path(arc(d,21,direction(d,e),90),C.gold,1.8)+path(arc(d,25,90,direction(d,f)),C.gold,1.8)+
      label(386,82,'α ↦ 180° − 2α',C.blue,20));
    if(step>=2)art+=mark('orthic-deviation-rule',label(387,138,'60° + d ↦ 60° − 2d',C.teal,19));
    if(step>=3)art+=mark('orthic-fourteenth-acute',label(387,188,['14단계 최대: 76.384°','Step 14 max: 76.384°','第14步最大角：76.384°'][locale],C.blue,17));
    if(step===4)art+=mark('orthic-fifteenth-obtuse',label(387,239,['15단계 최대: 92.768°','Step 15 max: 92.768°','第15步最大角：92.768°'][locale],C.gold,18));
    return art+vertex(a,'A',-5,-12)+vertex(b,'B',-11,15)+vertex(c,'C',11,15)+
      vertex(d,'A₁',0,19,C.teal)+vertex(e,'B₁',17,-1,C.teal)+vertex(f,'C₁',-15,-1,C.teal);
  }
  orthicAngles.prompt=['수선의 발을 이은 삼각형에서 60°와의 차가 단계마다 어떻게 바뀌는지 추적해 보자.','Join the feet of the altitudes and track how each angle’s distance from 60° changes.','连接三个垂足，追踪各角与60°的偏差怎样变化。'];

  function compareCircleAreas(step,t,locale){
    let art=mark('circle-area-increase-from-radius',
      dot(112,114,63,{fill:'#e5effa',stroke:C.blue})+dot(112,114,47.25,{fill:'#e3f0ea',stroke:C.teal})+
      label(109,116,'9π',C.teal,24)+label(308,76,'16π − 9π = 7π',C.blue,23));
    if(step===2)art+=mark('circle-area-percent-relative-to-original',
      frac(283,152,'7π','9π',{color:C.blue,size:22})+label(382,161,'× 100%',C.gold,21)+
      write(306,252,['77.78% → 78%'],t,{size:22}));
    return art;
  }
  compareCircleAreas.prompt=['늘어난 넓이를 원래 넓이로 나누어 변화율을 구하자.',
    'Compare the increase in area with the original area.',
    '把增加的面积与原面积比较，求百分比。'];

  function hundredFiftyPercentScale(step,t,locale){
    let art=mark('percentage-convert-to-a-three-halves-b',
      label(126,63,'b',C.blue,23)+rect(145,45,100,31,{fill:'#dcebf8',stroke:C.blue})+
      label(126,126,'a',C.teal,23)+rect(145,108,150,31,{fill:'#deefe7',stroke:C.teal})+
      label(241,183,'a = 1.5b',C.ink,25));
    if(step===2)art+=mark('percentage-three-b-is-twice-a',
      label(126,242,'3b',C.gold,22)+rect(145,224,300,31,{fill:'#ebdfc8',stroke:C.gold})+
      label(295,246,'2a = 200% × a',C.gold,18));
    return art;
  }
  hundredFiftyPercentScale.prompt=['150%를 배수로 고친 뒤 3b가 a의 몇 배인지 구하자.',
    'Rewrite 150% as a multiplier, then express 3b in terms of a.',
    '把150%写成倍数，再求 3b 是 a 的多少倍。'];

  function logarithmSumAndProduct(step,t,locale){
    let art=mark('log-variables-and-product',
      label(115,57,'u = log₂ x',C.blue,24)+label(361,57,'v = log₂ y',C.gold,24)+
      label(241,102,'uv = 4',C.teal,24));
    if(step>=2)art+=mark('log-variables-sum-and-difference',
      label(124,169,'u + v = 6',C.blue,22)+label(358,169,'log₂(x ÷ y) = u − v',C.gold,19));
    if(step===3)art+=mark('log-variables-square-of-difference',write(240,253,['(u − v)² = 36 − 16 = 20'],t,{size:22}));
    return art;
  }
  logarithmSumAndProduct.prompt=['두 로그를 u와 v로 놓고, 합과 곱에서 두 수의 차를 구하자.',
    'Use the sum and product of the two logarithms to find their squared difference.',
    '利用两个对数的和与积，求它们差的平方。'];

  function selectComplexRootPair(step,t,locale){
    const o=[117,153],u=42,p=([x,y])=>[o[0]+u*x,o[1]-u*y];
    const pts=[[1,1],[1,-1],[2,2],[2,-2]].map(p);
    let art=mark('root-pair-four-available-roots',
      segment([31,153],[241,153],C.line,1.4)+segment([117,48],[117,254],C.line,1.4)+
      pts.map((point,i)=>vertex(point,i<2?'1 '+(i===0?'+':'−')+' i':'2 '+(i===2?'+':'−')+' 2i',16,i%2?18:-9,i<2?C.blue:C.gold)).join(''));
    if(step>=2)art+=mark('root-pair-moduli-needed',
      label(361,86,'√2 × 2√2 = 4',C.ink,21));
    if(step===3)art+=mark('root-pair-sum-and-modulus',
      segment(pts[0],pts[3],C.teal,2.3,'4 3')+segment(pts[1],pts[2],C.teal,2.3,'4 3')+
      label(362,169,'3 ± i',C.blue,23)+write(361,237,['|c| = √10'],t,{size:23}));
    return art;
  }
  selectComplexRootPair.prompt=['곱이 4가 되는 두 근의 절댓값과 허수부를 살펴보자.',
    'Find which pair can have product 4 by comparing the moduli and imaginary parts.',
    '比较各根的模与虚部，找出乘积为4的一对根。'];

  function twoOddSquaresForLogarithms(step,t,locale){
    let art=mark('log-odd-square-variable-substitutions',
      label(128,58,'u = √(log a)',C.blue,24)+label(352,58,'v = √(log b)',C.gold,24));
    if(step>=2)art+=mark('log-odd-square-sum',
      label(240,121,'(u + 1)² + (v + 1)² = 202',C.ink,23));
    if(step>=3)art+=mark('log-odd-square-only-81-and-121',
      label(133,180,'81 + 121 = 202',C.teal,21)+label(350,180,'u, v: 8, 10',C.gold,22));
    if(step===4)art+=mark('log-odd-square-product',
      label(142,250,'8² + 10² = 164',C.teal,21)+write(344,251,['ab = 10¹⁶⁴'],t,{size:23}));
    return art;
  }
  twoOddSquaresForLogarithms.prompt=['로그를 새 문자로 놓고 두 홀수의 제곱합으로 바꿔 보자.',
    'Substitute variables for the log expressions and obtain a sum of two odd squares.',
    '用新变量表示对数式，再化成两个奇数的平方和。'];

  function rootPowerSumRecurrence(step,t,locale){
    let art=mark('root-power-sum-cubic-relation',
      label(240,61,'r³ = 5r² − 8r + 13',C.ink,24));
    if(step>=2)art+=mark('root-power-sum-multiply-by-r',
      label(240,135,'rᵏ⁺¹ = 5rᵏ − 8rᵏ⁻¹ + 13rᵏ⁻²',C.blue,23));
    if(step===3)art+=mark('root-power-sum-recursion-coefficients',
      label(240,206,'sₖ₊₁ = 5sₖ − 8sₖ₋₁ + 13sₖ₋₂',C.teal,23)+
      write(240,271,['5 − 8 + 13 = 10'],t,{size:25}));
    return art;
  }
  rootPowerSumRecurrence.prompt=['각 근이 만족하는 식을 한 번씩 쓰고 양변을 모두 더하자.',
    'Apply the equation to each root, then add the three equations.',
    '分别对每个根应用等式，再把三个等式相加。'];

  function telescopingLogarithmRatios(step,t,locale){
    let art=mark('log-telescope-ratio-recurrence',
      label(116,62,'Lₙ = log₇ aₙ',C.blue,23)+label(203,65,'=',C.muted,19)+
      frac(277,58,'log₇ n','log₇(n − 1)',{color:C.gold,size:20})+label(400,65,'× Lₙ₋₁',C.blue,22));
    if(step>=2)art+=mark('log-telescope-cancel-intermediate-terms',
      frac(89,137,'log₇ 3','log₇ 2',{color:C.blue,size:18})+label(158,144,'×',C.muted,19)+
      frac(230,137,'log₇ 4','log₇ 3',{color:C.gold,size:18})+label(317,144,'× ⋯',C.muted,19)+
      label(404,144,'= log₂ n',C.teal,18));
    if(step===3)art+=mark('log-telescope-nearest-integer',label(156,220,'2¹⁰√2 < 2019 < 2¹¹',C.blue,21)+
      write(364,250,['11'],t,{size:26}));
    return art;
  }
  telescopingLogarithmRatios.prompt=['로그를 취해 곱을 펼친 뒤 분자와 분모에서 서로 약분되는 항을 찾아보자.',
    'Take logarithms and find which numerator and denominator terms cancel.',
    '先取对数，再找出分子与分母中相消的项。'];

  window.GFIELDProcessAMC12A2019=Object.freeze({
    1:compareCircleAreas,2:hundredFiftyPercentScale,3:amc10[4],4:amc10[5],5:amc10[7],
    6:amc10[8],7:amc10[12],8:amc10[14],9:amc10[15],10:amc10[16],11:amc10[18],
    12:logarithmSumAndProduct,13:divisorColours,14:selectComplexRootPair,15:twoOddSquaresForLogarithms,
    16:amc10[20],17:rootPowerSumRecurrence,18:amc10[21],19:integerTriangle,20:amc10[22],
    21:unitComplexPowers,22:tangentEquilateral,23:telescopingLogarithmRatios,24:amc10[25],25:orthicAngles
  });
})();
