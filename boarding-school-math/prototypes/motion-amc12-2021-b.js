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
  const shape=(type,points,stroke,fill='none',width=2)=>'<'+type+' points="'+points.map(p=>p.join(',')).join(' ')+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const poly=(points,stroke,fill,width)=>shape('polygon',points,stroke,fill,width);
  const path=(points,stroke,width)=>shape('polyline',points,stroke,'none',width);
  const circle=(p,r,color,fill='none',width=2)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" stroke="'+color+'" fill="'+fill+'" stroke-width="'+width+'"/>';
  const vertex=(p,name,dx,dy,color=C.ink)=>dot(...p,3,{fill:color})+label(p[0]+dx,p[1]+dy,name,color,16);
  const polar=([x,y],r,deg)=>[x+r*Math.cos(deg*Math.PI/180),y-r*Math.sin(deg*Math.PI/180)];
  const arc=(o,r,a,b,color)=>path(Array.from({length:33},(_,i)=>polar(o,r,mix(a,b,i/32))),color,2.4);
  function continuedFraction(step,t){
    const original=mark('original-expression',
      label(84,61,'2 +',C.ink,18)+
      segment([107,55],[345,55],C.ink,2)+label(226,46,'1',C.ink,18)+
      label(127,91,'1 +',C.ink,18)+
      segment([151,85],[332,85],C.ink,2)+label(242,77,'1',C.ink,18)+
      label(174,121,'2 +',C.ink,18)+
      segment([198,115],[316,115],C.ink,2)+label(257,107,'2',C.ink,18)+
      label(257,138,'3 + x',C.ink,18)+
      label(368,61,'=',C.ink,20)+
      frac(417,55,'144','53',{color:C.ink,size:18}));
    if(step===0)return original;
    const highlight=(layer,a,b)=>mark('highlighted-layer-'+layer,
      draw(a,b,part(t,0,.72),'#f8d995',8));
    const active=step===1
      ? highlight('outer',[107,55],[345,55])+highlight('middle',[151,85],[332,85])
      : step===2?highlight('middle',[151,85],[332,85]):highlight('inner',[198,115],[316,115]);
    const calculations=[
      mark('active-calculation',frac(204,182,'144','53',{color:C.blue,size:18})+
        label(260,187,'− 2 =',C.ink,18)+frac(337,182,'38','53',{color:C.teal,size:18})+
        frac(204,239,'53','38',{color:C.blue,size:18})+label(260,244,'− 1 =',C.ink,18)+
        frac(337,239,'15','38',{color:C.teal,size:18})),
      mark('active-calculation',frac(204,182,'38','15',{color:C.blue,size:18})+
        label(260,187,'− 2 =',C.ink,18)+frac(337,182,'8','15',{color:C.teal,size:18})+
        frac(204,239,'2','3 + x',{color:C.blue,size:18})+label(260,244,'=',C.ink,18)+
        frac(337,239,'8','15',{color:C.teal,size:18})),
      mark('active-calculation',label(204,187,'3 + x =',C.ink,18)+
        frac(337,182,'15','4',{color:C.blue,size:18})+
        label(204,244,'x =',C.ink,18)+frac(337,239,'3','4',{color:C.gold,size:18})+
        '<path d="M 326 269 Q 337 275 348 269" fill="none" stroke="'+C.gold+'" stroke-width="2.5" stroke-linecap="round"/>')
    ];
    return active+original+calculations[step-1];
  }
  continuedFraction.base=()=>continuedFraction(0,1);
  continuedFraction.prompt=['큰 분수의 바깥부터 빼기와 역수를 번갈아 적용하자.',
    'Starting at the outside, alternate subtracting and taking reciprocals.',
    '从最外层开始，交替执行减法与取倒数。'];

  function trapezoidIntersections(step,t,locale){
    const at=([x,y])=>[39+14*x,115-5.55*y];
    const [a,b,c,p,d,e]=[[0,0],[33/5,56/5],[15,0],[5,0],[9/5,-112/5],[21/5,-28/5]].map(at);
    let art=mark('two-trapezoid-similar-pairs',poly([a,b,c],C.blue,'#edf4fa',2)+
      segment(b,d,C.muted,1.7,'4 4')+draw(c,d,step===1?part(t,0,.83):1,C.teal)+draw(a,e,step===1?part(t,.1,.9):1,C.gold)+
      [[a,'A',-7,16],[b,'B',7,-9],[c,'C',11,6],[p,'P',-7,-9],[d,'D',0,18],[e,'E',13,6]].map(([v,n,x,y])=>vertex(v,n,x,y)).join('')+
      label(381,86,'CD ∥ AB,  AE ∥ BC',C.blue,18));
    if(step>=2)art+=mark('two-trapezoid-collinear-distance',draw(e,d,step===2?part(t,0,.86):1,C.gold)+
      label(335,143,'DE =',C.gold,18)+frac(393,136,'3','2',{color:C.gold,size:16})+label(434,143,'PB',C.gold,18));
    if(step>=3)art+=mark('two-trapezoid-coordinates',label(382,184,'B = (6.6, 11.2)',C.blue,19));
    if(step===4)art+=mark('two-trapezoid-distance-total',label(382,225,'PB = 8√2',C.teal,20)+label(382,255,'DE = 12√2',C.gold,21));
    return art;
  }
  trapezoidIntersections.prompt=['B와 P를 잇는 직선 위에 두 사다리꼴의 꼭짓점이 어떻게 정해지는지 살펴보자.',
    'Locate both trapezoid vertices along the line through B and P.',
    '在过 B 和 P 的直线上确定两个梯形的顶点。'];

  function trigonometricSignChanges(step,t,locale){
    const at=([x,y])=>[41+37*x,150-10*y],f=x=>1-3*Math.sin(x)+5*Math.cos(3*x);
    const nodes=Array.from({length:7},(_,i)=>i*Math.PI/3);
    const curve=Array.from({length:160},(_,i)=>{const x=i*Math.PI*2/159;return at([x,f(x)]);});
    let art=segment(at([0,0]),at([2*Math.PI+.2,0]),C.line,1.5)+
      segment(at([0,-8]),at([0,9]),C.line,1.3)+path(curve,C.blue,2.3);
    art+=mark('trig-alternating-sample-signs',nodes.map((x,i)=>{
      const p=at([x,f(x)]);
      return segment(at([x,0]),p,C.line,1,'3 4')+dot(...p,3.8,{fill:i%2?C.gold:C.teal})+
        label(p[0],p[1]+(i%2?16:-10),i%2?'−':'+',i%2?C.gold:C.teal,15);
    }).join('')+label(381,94,'θ = kπ ÷ 3',C.blue,21));
    if(step>=2){
      const roots=nodes.slice(0,-1).map((left,i)=>{
        let lo=left,hi=nodes[i+1];
        for(let k=0;k<24;k++){const mid=(lo+hi)/2;if(f(mid)*f(lo)>0)lo=mid;else hi=mid;}
        return at([(lo+hi)/2,0]);
      });
      art+=mark('trig-six-crossing-intervals',roots.map(p=>dot(...p,4.2,{fill:C.gold})).join('')+
        note(380,139,locale,'구간마다 적어도 해 하나','At least one root per interval','每个区间至少有一个根'));
    }
    if(step>=3)art+=mark('trig-converted-polynomial-degree',note(381,188,locale,'복소수로 바꾸면 6차식','A polynomial of degree six','化为一个六次多项式'));
    if(step===4)art+=mark('trig-six-solutions',label(380,238,words(locale,'해는 정확히 6개','Exactly six roots','恰好六个解'),C.teal,23));
    return art;
  }
  trigonometricSignChanges.prompt=['π/3 간격으로 부호를 살펴보고, 찾은 해가 전부인지 확인하자.',
    'Check the sign at multiples of π/3, then show why the crossings account for every solution.',
    '在 π/3 的倍数处判断符号，再说明这些交点为何给出全部解。'];

  function pyramidHeight(step,t,locale){
    const d=[82,172],a=[49,228],c=[219,172],b=[186,228],m=[82,87];
    let art=mark('pyramid-three-slant-edges',poly([d,a,b,c],C.blue,'#eaf1f8')+
      segment(m,a,C.teal,2)+segment(m,c,C.teal,2)+segment(m,b,C.gold,2)+segment(m,d,C.blue,2,'4 4')+
      [[d,'D',-12,-1],[a,'A',-8,15],[b,'B',2,17],[c,'C',11,3],[m,'M',0,-11]].map(([p,n,x,y])=>vertex(p,n,x,y)).join('')+
      label(380,90,'MA, MC, MB',C.muted,18)+label(380,121,'k, k + 2, k + 4',C.blue,21));
    if(step>=2)art+=mark('pyramid-height-difference',label(380,158,'h² = (k − 2)² − 16',C.blue,20));
    if(step>=3)art+=mark('pyramid-positive-factor-pair',draw(d,m,step===3?part(t,0,.84):1,C.gold,2.8)+
      label(93,130,'3',C.gold,16)+label(380,200,'k = 7,  h = 3',C.gold,21));
    if(step===4)art+=mark('pyramid-volume',label(380,246,'V = 24√5',C.teal,25));
    return art;
  }
  pyramidHeight.prompt=['높이 DM과 밑면의 변·대각선이 만드는 직각삼각형을 찾아보자.',
    'Find the right triangles formed by height DM, the base edges and a base diagonal.',
    '找出高 DM、底边及底面对角线构成的直角三角形。'];

  function trapezoidAreas(step,t,locale){
    const base=2*(2+Math.sqrt(2)),h=2+8/base,at=([x,y])=>[147+37*x,235-37*y];
    const [a,b,c,d,p]=[[-base/2,0],[base/2,0],[1,h],[-1,h],[2/h,8/base]].map(at);
    let art=mark('trapezoid-four-triangle-areas',poly([d,c,p],C.teal,'#dceee8',1.7)+
      poly([c,b,p],C.blue,'#e9f1fa',1.7)+poly([b,a,p],C.gold,'#f6e9d5',1.7)+poly([a,d,p],C.blue,'#e9f1fa',1.7)+
      [[a,'A',-7,17],[b,'B',9,17],[c,'C',9,-9],[d,'D',-9,-9],[p,'P',11,-3]].map(([v,n,x,y])=>vertex(v,n,x,y)).join('')+
      [[149,131,'2'],[208,189,'3'],[132,218,'4'],[88,185,'5']].map(([x,y,n])=>label(x,y,n,C.muted,16)).join('')+
      frac(326,106,'4','b',{color:C.teal,size:17})+label(372,112,'+',C.muted,18)+frac(419,106,'8','a',{color:C.gold,size:17}));
    if(step>=2)art+=mark('trapezoid-total-height',draw([p[0],c[1]],[p[0],a[1]],step===2?part(t,0,.85):1,C.teal,2)+
      note(378,150,locale,'전체 넓이는 14','Total area is 14','总面积为14'));
    if(step>=3)art+=mark('trapezoid-base-ratio-equation',label(376,188,'r² − 4r + 2 = 0',C.blue,20));
    if(step===4)art+=mark('trapezoid-base-ratio',label(376,235,'r = 2 + √2',C.teal,24));
    return art;
  }
  trapezoidAreas.prompt=['내부의 점에서 두 평행한 밑변까지 높이를 내리고, 넓이 2와 4를 사용해 보자.',
    'Drop heights from the interior point to the parallel bases and use areas 2 and 4.',
    '从内部点向两条平行底边作高，用面积2与4列式。'];

  function diceOutcomeGrid(step,t,locale){
    const at=([i,j])=>[43+28*i,266-22*j];
    let art='';
    for(let i=1;i<=8;i++)for(let j=1;j<=9;j++){
      const [x,y]=at([i,j]),sum=i+j;
      const fill=sum===7?C.blue:sum===10&&step>=2?C.teal:sum===12&&step>=3?C.gold:'#d2dce6';
      art+=dot(x,y,fill==='#d2dce6'?2.7:4.7,{fill});
    }
    for(let i=1;i<=8;i++)art+=label(at([i,0])[0],262,i,C.muted,12);
    for(let j=1;j<=9;j++)art+=label(53,at([0,j])[1]+4,j,C.muted,12);
    art+=mark('dice-six-outcomes-sum-seven',note(379,91,locale,'합이 7인 순서쌍','Ordered pairs for sum 7','和为7的有序数对')+
      label(331,126,'6 ÷',C.blue,18)+frac(380,119,'3','4',{color:C.blue,size:16})+label(428,125,'= 8',C.blue,19));
    if(step>=2)art+=mark('dice-sum-ten-lower-bound',label(379,166,'a ≥ 8,  b ≥ 9',C.teal,20));
    if(step>=3)art+=mark('dice-sum-twelve-check',frac(320,209,'6','8 × 9',{color:C.gold,size:16})+
      label(376,216,'=',C.muted,18)+frac(420,209,'1','12',{color:C.gold,size:16}));
    if(step===4)art+=mark('dice-least-total-faces',label(380,261,words(locale,'최소 17면','17 faces in total','最少17个面'),C.teal,21));
    return art;
  }
  diceOutcomeGrid.prompt=['두 눈의 합에 따라 격자의 대각선을 보고, 필요한 면 수를 확인하자.',
    'Follow the diagonals of the outcome grid and check the required face counts.',
    '沿结果网格的对角线数点，确定两个骰子所需的面数。'];

  function logarithmRootRange(step,t,locale){
    const k=2**Math.SQRT2,f=x=>2**(x-1)-k*Math.log2(x),at=([x,y])=>[30+57*(x-1),180-28*y];
    const points=Array.from({length:120},(_,i)=>{const x=1+i*3.5/119;return at([x,f(x)]);});
    const right=(()=>{let lo=2,hi=4;for(let j=0;j<27;j++){const mid=(lo+hi)/2;if(f(mid)<0)lo=mid;else hi=mid;}return (lo+hi)/2;})();
    let art=segment(at([1,0]),at([4.49,0]),C.line,1.5)+path(points,C.blue,2.4);
    art+=mark('log-root-first-exact-value',vertex(at([Math.SQRT2,0]),'√2',0,20,C.teal)+
      label(381,93,'x = √2',C.teal,22));
    if(step>=2)art+=mark('log-root-bracket',vertex(at([2,f(2)]),'2',-9,16,C.gold)+vertex(at([4,f(4)]),'4',3,-10,C.gold)+
      label(378,138,'F(2) < 0 < F(4)',C.gold,20));
    if(step>=3)art+=mark('log-root-convexity',segment(at([Math.SQRT2,0]),at([4,f(4)]),C.gold,1.6,'4 4')+
      dot(...at([right,0]),4.7,{fill:C.teal})+note(381,183,locale,'두 근으로 충분해요','Strict convexity gives two roots','严格凸性判定仅有两根'));
    if(step===4)art+=mark('log-root-sum-range',label(380,234,'2 ≤ S < 6',C.blue,25));
    return art;
  }
  logarithmRootRange.prompt=['로그를 취해 만든 함수에서 한 해의 정확한 값과 다른 해의 범위를 읽어 보자.',
    'Use the logarithmic reformulation to find one exact root and bracket the other.',
    '利用取对数后的函数求出一个准确的解，再夹住另一个解。'];

  function diagonalProjections(step,t,locale){
    const length=Math.sqrt(32+8*Math.sqrt(41)),cy=Math.sqrt((3*length/8)**2-9),at=([x,y])=>[151+23*x,156-23*y];
    const vector=[3,cy],norm=Math.hypot(...vector),r=[4*vector[0]/norm,4*vector[1]/norm];
    const [a,b,c,d,p,q,R,S,o]=[[-3,-cy],[length/2,0],[3,cy],[-length/2,0],[-3,0],[3,0],r,[-r[0],-r[1]],[0,0]].map(at);
    let art=poly([a,b,c,d],C.blue,'#edf3f9')+segment(p,q,C.gold,2.5)+
      segment(S,R,C.teal,2.1,'4 3')+segment(d,b,C.blue,1.5)+segment(a,c,C.teal,1.8)+
      [[a,'A',9,18],[b,'B',12,3],[c,'C',-3,-10],[d,'D',-10,4],[p,'P',-6,-8],[q,'Q',6,18],[R,'R',8,-9],[S,'S',-11,18]].map(([v,n,x,y])=>vertex(v,n,x,y)).join('');
    art+=mark('projections-to-diagonals',[[a,p],[c,q],[b,R],[d,S]].map(([v,w])=>draw(v,w,step===1?part(t,0,.85):1,C.gold,1.8)).join('')+
      label(380,94,'d cos θ = 8',C.gold,21)+label(380,123,'AC cos θ = 6',C.teal,20));
    if(step>=2)art+=mark('diagonal-area-sine',dot(...o,4,{fill:C.blue})+label(380,161,'d² sin θ = 40',C.teal,22));
    if(step>=3)art+=mark('diagonal-square-equation',label(379,202,'u² − 64u − 1600 = 0',C.blue,18));
    if(step===4)art+=mark('diagonal-longer-square',label(381,247,'d² = 32 + 8√41',C.gold,22));
    return art;
  }
  diagonalProjections.prompt=['각 대각선이 다른 대각선에 내리는 수선을 보고, 정사영과 넓이의 식을 세워 보자.',
    'Project each diagonal onto the other and use the resulting lengths with the area formula.',
    '把两条对角线分别投影到另一条上，再结合面积列式。'];

  function logarithmsSameBase(step,t,locale){
    let art=mark('logs-reciprocals-change-base',
      frac(95,67,'1','log₄₀ 2',{color:C.blue,size:19})+label(220,74,'= log₂ 40',C.blue,22)+
      frac(95,134,'1','log₂₀ 2',{color:C.gold,size:19})+label(220,142,'= log₂ 20',C.gold,22)+
      label(366,109,'t = log₂ 5',C.ink,23));
    if(step>=2)art+=mark('logs-match-terms',
      label(240,203,'(4 + t)(3 + t) − (5 + t)(2 + t)',C.ink,22));
    if(step===3)art+=mark('logs-quadratic-terms-cancel',write(240,265,['12 − 10 = 2'],t,{size:25}));
    return art;
  }
  logarithmsSameBase.prompt=['로그의 밑을 2로 맞추고 두 곱에서 공통으로 나오는 항을 찾아보자.',
    'Use base 2 throughout and identify the common terms in the products.',
    '统一用2作底，找出两个乘积展开后的相同项。'];

  function removedNumbersFactor(step,t,locale){
    let art=mark('number-pair-use-original-sum',label(240,61,'1 + 2 + ⋯ + 37 = 703',C.blue,23)+
      label(240,106,'703 − a − b = ab',C.ink,23));
    if(step>=2)art+=mark('number-pair-add-one-and-factor',
      label(240,165,'(a + 1)(b + 1) = 704',C.teal,24)+
      label(240,209,'704 = 2⁶ × 11',C.gold,22));
    if(step===3)art+=mark('number-pair-unique-difference',
      label(126,265,'22 × 32 = 704',C.blue,20)+write(365,265,['31 − 21 = 10'],t,{size:20}));
    return art;
  }
  removedNumbersFactor.prompt=['a와 b를 포함한 식을 두 인수의 곱으로 바꿔 보자.',
    'Rewrite the equation as a product of two factors.',
    '把含 a 和 b 的方程改写成两个因数的乘积。'];

  function reversePolynomialCoefficients(step,t,locale){
    let art=mark('polynomial-reciprocal-root',
      label(125,67,'f(r) = 0',C.blue,24)+label(241,67,'⇒',C.muted,24)+
      label(359,68,'x = 1 ÷ r',C.teal,22));
    if(step>=2)art+=mark('polynomial-reverse-four-coefficients',
      label(240,147,'f(x) = x³ + ax² + bx + c',C.blue,23)+
      label(240,191,'x³f(1 ÷ x) = 1 + ax + bx² + cx³',C.teal,20));
    if(step===3)art+=mark('polynomial-evaluate-at-one',
      label(129,263,'g(1) =',C.ink,22)+frac(297,255,'1 + a + b + c','c',{color:C.teal,size:22}));
    return art;
  }
  reversePolynomialCoefficients.prompt=['근의 역수를 대입한 뒤 분모가 없어지도록 x³을 곱해 보자.',
    'Substitute the reciprocal and multiply by x³ to clear denominators.',
    '代入倒数，再乘以 x³ 消去分母。'];

  function squaredComplexModuli(step,t,locale){
    let art=mark('complex-moduli-real-variables',
      label(119,53,'p = z z̄',C.blue,25)+label(350,53,'s = z + z̄',C.gold,25));
    if(step>=2)art+=mark('complex-moduli-expand-with-conjugates',
      label(240,110,'|z + 2|² = p + 2s + 4',C.blue,22)+
      label(240,150,'|z² + 1|² = p² + s² − 2p + 1',C.gold,21));
    if(step>=3)art+=mark('complex-moduli-complete-squares',
      label(240,204,'(p − 6)² + (s + 2)² = 0',C.teal,23));
    if(step===4)art+=mark('complex-moduli-final-real-sum',
      label(115,263,'6 ÷ z = z̄',C.ink,23)+write(355,264,['s = −2'],t,{size:24}));
    return art;
  }
  squaredComplexModuli.prompt=['복소수와 켤레복소수의 합과 곱을 쓰면 어떤 제곱식이 나올까?',
    'Express the moduli with the sum and product of the conjugate pair.',
    '用共轭复数对的和与积来表示各个模。'];

  function polynomialRemaindersInCycle(step,t,locale){
    let art=mark('remainder-factor-cubic-minus-one',
      label(240,55,'z³ − 1 = (z − 1)(z² + z + 1)',C.ink,22)+
      label(240,96,'z³ ≡ 1',C.blue,25));
    if(step>=2)art+=mark('remainder-exponent-mod-three',
      label(240,155,'2021 = 3 × 673 + 2',C.gold,23)+label(240,194,'z²⁰²¹ + 1 ≡ z² + 1',C.blue,21));
    if(step===3)art+=mark('remainder-degree-less-than-two',
      label(180,258,'z² + 1 = (z² + z + 1) − z',C.ink,18)+write(397,259,['−z'],t,{size:25}));
    return art;
  }
  polynomialRemaindersInCycle.prompt=['z³을 나누었을 때의 나머지를 이용하여 높은 지수를 낮추어 보자.',
    'Use the remainder of z³ to reduce the high power.',
    '利用 z³ 的余式化简高次幂。'];

  function equallySpacedBins(step,t,locale){
    let art=mark('bins-choose-spacing',
      [95,240,385].map((x,i)=>rect(x-40,53,80,53,{fill:'#e2eef7',stroke:C.blue})+
        label(x,86,['a','a + d','a + 2d'][i],C.blue,20)).join('')+
      note(240,137,locale,'세 상자 사이의 간격이 같아요','Three equally spaced bins','三个编号等距的箱子'));
    if(step>=2)art+=mark('bins-orders-and-geometric-factors',
      label(126,182,'3! = 6',C.gold,23)+frac(281,174,'1','8ᵃ',{color:C.blue,size:20})+
      label(327,181,'×',C.muted,19)+frac(375,174,'1','8ᵈ',{color:C.teal,size:20}));
    if(step===3)art+=mark('bins-geometric-series-total',
      label(109,254,'6 ×',C.ink,21)+frac(178,246,'1','7²',{color:C.blue,size:20})+
      label(225,253,'=',C.muted,19)+frac(269,246,'6','49',{color:C.teal,size:21})+
      write(385,255,['6 + 49 = 55'],t,{size:18}));
    return art;
  }
  equallySpacedBins.prompt=['첫 상자 번호와 간격을 정하고 두 값에 대해 각각 더해 보자.',
    'Choose the first bin and the spacing, then sum over those two quantities.',
    '选出第一个箱子的编号和间距，再分别对这两个量求和。'];

  const amc10=window.GFIELDProcessAMC10B2021;
  window.GFIELDProcessAMC12B2021=Object.freeze({
    1:amc10[1],2:amc10[4],3:continuedFraction,4:amc10[6],5:amc10[9],6:amc10[10],
    7:amc10[12],8:amc10[14],9:logarithmsSameBase,10:removedNumbersFactor,11:trapezoidIntersections,
    12:amc10[19],13:trigonometricSignChanges,14:pyramidHeight,15:amc10[20],16:reversePolynomialCoefficients,
    17:trapezoidAreas,18:squaredComplexModuli,19:diceOutcomeGrid,20:polynomialRemaindersInCycle,
    21:logarithmRootRange,22:amc10[24],23:equallySpacedBins,24:diagonalProjections,25:amc10[25]
  });
})();
