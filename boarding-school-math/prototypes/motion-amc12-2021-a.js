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
  function parityPeriod(step,t,locale){
    const bit=[0,0,1,1,1,0,1,0,0,1],x=i=>54+i*43;
    let art=mark('parity-recurrence',label(251,71,'Dₙ = Dₙ₋₁ + Dₙ₋₃',C.blue,22)+
      bit.map((v,i)=>rect(x(i)-17,109,34,41,{fill:v?'#dfeaf7':'#f3f6f8',stroke:C.line,rx:4})+
       label(x(i),99,i,C.muted,13)+label(x(i),137,v?'O':'E',v?C.blue:C.muted,18)).join(''));
    if(step>=2)art+=mark('parity-repeated-triple',draw([x(0)-14,165],[x(2)+14,165],step===2?part(t,0,.8):1,C.gold)+
      draw([x(7)-14,165],[x(9)+14,165],step===2?part(t,.12,.92):1,C.gold)+
      note(249,201,locale,'같은 세 항이 일곱 칸 뒤에 돌아와요','The same triple returns after seven places','相同的三项在七项后出现'));
    if(step===3)art+=mark('parity-target-triple',label(135,246,'2021, 2022, 2023',C.blue,17)+
      label(255,246,'→ 5, 6, 0',C.muted,17)+label(392,246,'(E, O, E)',C.teal,22));
    return art;
  }
  parityPeriod.prompt=['각 항의 짝홀만 적고 처음 세 항이 언제 다시 나오는지 보자.',
    'Write only the parity of each term and look for the starting triple.',
    '只记录每项的奇偶性，找出起始三项何时再次出现。'];

  function unfoldedBeam(step,t,locale){
    const at=([x,y])=>[149+15*x,153-16*y],s=at([3,5]),target=at([7,5]),mirror=at([7,-5]),
      twice=at([-7,-5]),yHit=at([0,2]),xHit=at([2,0]),foldedX=at([-2,0]);
    let art=segment(at([-8,0]),at([8,0]),C.muted,1.3)+segment(at([0,-6]),at([0,6]),C.muted,1.3)+
      vertex(s,'(3, 5)',-7,-12,C.blue)+vertex(target,'(7, 5)',13,-12,C.blue);
    art+=mark('beam-reflect-target',segment(target,mirror,C.gold,1.5,'4 4')+
      draw(mirror,twice,step===1?part(t,0,.85):1,C.gold,1.8)+
      vertex(mirror,'(7, −5)',7,18,C.gold)+vertex(twice,'(−7, −5)',4,18,C.gold)+
      label(384,111,'(7, 5) → (7, −5)',C.blue,17)+label(384,140,'→ (−7, −5)',C.gold,18));
    if(step>=2)art+=mark('beam-unfolded-segment',draw(s,twice,step===2?part(t,0,.88):1,C.teal,2.8)+
      dot(...yHit,4,{fill:C.gold})+dot(...foldedX,4,{fill:C.gold})+
      note(384,177,locale,'펴면 직선 경로','The unfolded path is straight','展开后是一条直线'));
    if(step===3)art+=mark('beam-route-length',path([yHit,xHit,target],C.blue,2.6)+dot(...xHit,4,{fill:C.blue})+
      label(384,233,'√(10² + 10²) = 10√2',C.teal,19));
    return art;
  }
  unfoldedBeam.prompt=['도착점을 x축에, 그다음 y축에 대칭이동하여 반사 경로를 한 직선으로 펴 보자.',
    'Reflect the target across the x-axis and then the y-axis to unfold the path.',
    '把终点先关于 x 轴对称，再关于 y 轴对称，将路径展开成一条直线。'];

  function fifthPowerAngles(step,t,locale){
    const o=[145,150],r=87,angles=[180,150,135,120,90],final=[180,30,-45,-120,90],names=['A','B','C','D','E'];
    const col=[C.muted,C.gold,C.blue,C.teal,'#655481'];
    let art=circle(o,r,C.line,'#f6f9fb',1.4)+segment([43,150],[263,150],C.line,1.4)+segment([145,47],[145,253],C.line,1.4);
    art+=mark('original-complex-arguments',note(380,80,locale,'처음 절댓값은 모두 2','All original moduli are 2','原来的模长都是2')+
      label(380,113,'180°, 150°, 135°, 120°, 90°',C.muted,16));
    const phase=step===1?0:step===2?part(t,0,.82):1;
    art+=angles.map((angle,i)=>{
      const p=polar(o,r,mix(angle,final[i],phase)),outline=polar(o,r+13,mix(angle,final[i],phase));
      return segment(o,p,col[i],1.5)+dot(...p,3.8,{fill:col[i]})+label(outline[0],outline[1]+5,names[i],col[i],14);
    }).join('');
    if(step>=2)art+=mark('fifth-power-arguments',note(380,159,locale,'다섯 제곱 후 절댓값은 32','Fifth-power modulus: 32','五次方的模长都是32')+
      label(380,194,'180°, 30°, −45°, −120°, 90°',C.blue,16));
    if(step===3){const p=polar(o,r,30);art+=mark('greatest-real-part',segment(p,[p[0],o[1]],C.gold,2.3,'4 3')+
      dot(p[0],o[1],4,{fill:C.gold})+label(382,243,'z = −√3 + i',C.gold,22));}
    return art;
  }
  fifthPowerAngles.prompt=['각 복소수의 편각을 다섯 배한 뒤 실수축으로 내려 비교해 보자. 두 원의 반지름은 각각 따로 축척을 잡았어.',
    'Multiply each argument by five and project onto the real axis. Each circle uses its own scale.',
    '把各辐角乘以五后投影到实轴。两个圆各自按比例绘制。'];

  function trigonometricIntersections(step,t,locale){
    const at=([x,y])=>[55+68*x,154-86*y];
    const lhs=x=>Math.sin(Math.PI/2*Math.cos(x)),rhs=x=>Math.cos(Math.PI/2*Math.sin(x));
    const curve=(f,max,col)=>path(Array.from({length:74},(_,i)=>{const x=max*i/73;return at([x,f(x)]);}),col,2.5);
    let art=segment(at([0,0]),at([Math.PI+.12,0]),C.line,1.4)+segment(at([0,-1.12]),at([0,1.12]),C.line,1.4)+
      [[0,'0'],[Math.PI/2,'π/2'],[Math.PI,'π']].map(([x,n])=>label(at([x,0])[0],172,n,C.muted,14)).join('');
    art+=mark('sine-and-cosine-graphs',curve(rhs,Math.PI,C.teal)+curve(lhs,Math.PI,C.blue)+
      note(381,80,locale,'오른쪽 값이 0 이상','Right side is nonnegative','右边非负')+
      label(382,115,'0 ≤ x ≤ π/2',C.teal,20));
    if(step>=2)art+=mark('sine-inputs-equal',segment(at([Math.PI/2,0]),at([Math.PI/2,1]),C.teal,1.4,'4 4')+
      label(382,156,'cos x = 1 − sin x',C.teal,19));
    if(step>=3)art+=mark('sine-two-candidates',label(380,195,'sin x(1 − sin x) = 0',C.gold,18));
    if(step===4)art+=mark('verified-trig-intersections',[at([0,1]),at([Math.PI/2,0])].map(p=>dot(...p,5,{fill:C.gold})).join('')+
      label(382,241,'x = 0, π/2',C.blue,22));
    return art;
  }
  trigonometricIntersections.prompt=['오른쪽 식의 부호로 x의 범위를 줄이고 두 그래프가 만나는 점을 확인하자.',
    'Use the sign of the right side to restrict x, then check where the graphs meet.',
    '用右边的符号缩小 x 的范围，再检验两个图象的交点。'];

  function parabolaFocus(step,t,locale){
    const d=(20+Math.sqrt(277))/3,h=20-d,root=Math.sqrt(4*d*h),at=([x,y])=>[145+4.4*x,193-4.4*y];
    const [v,f,a,l]=[[0,0],[0,d],[root,h],[root,-d]].map(at);
    let art=path(Array.from({length:61},(_,i)=>{const x=-24+.8*i;return at([x,x*x/(4*d)]);}),C.blue,2.4)+
      segment(at([-26,-d]),at([26,-d]),C.muted,1.4,'5 5')+
      [[v,'V',-11,17],[f,'F',-11,-5],[a,'A',11,-6]].map(([p,n,x,y])=>vertex(p,n,x,y)).join('');
    art+=mark('parabola-focus-directrix',label(379,97,'x² = 4dy',C.blue,23)+
      note(378,127,locale,'초점과 준선','Focus and directrix','焦点与准线'));
    if(step>=2)art+=mark('parabola-equal-focus-distance',draw(a,f,step===2?part(t,0,.8):1,C.gold)+
      draw(a,l,step===2?part(t,.07,.89):1,C.gold)+draw(a,v,step===2?part(t,.12,.94):1,C.teal)+
      label(181,134,'20',C.gold,15)+label(244,205,'20',C.gold,15)+label(179,191,'21',C.teal,15)+
      label(379,164,'y = 20 − d',C.teal,20));
    if(step>=3)art+=mark('parabola-focus-quadratic',label(379,203,'3d² − 40d + 41 = 0',C.blue,19));
    if(step===4)art+=mark('parabola-focus-sum',label(361,253,'d₁ + d₂ =',C.teal,18)+frac(430,247,'40','3',{color:C.teal,size:21}));
    return art;
  }
  parabolaFocus.prompt=['꼭짓점을 원점에 두고 점 A에서 초점과 준선까지의 거리를 표시해 보자.',
    'Put the vertex at the origin and mark the distances from A to the focus and directrix.',
    '把顶点放在原点，标出 A 到焦点及准线的距离。'];

  function conjugateEllipse(step,t,locale){
    const at=([x,y])=>[195+49*x,150-49*y],center=at([-.9,0]),a=1.9,b=Math.sqrt(361/120);
    const roots=[[1,0],[-1,Math.sqrt(3)],[-1,-Math.sqrt(3)],[-2,Math.sqrt(2)],[-2,-Math.sqrt(2)]];
    let art=segment(at([-3,0]),at([1.5,0]),C.muted,1.2)+segment(at([0,-2.2]),at([0,2.2]),C.muted,1.2);
    art+=mark('ellipse-conjugate-root-points',roots.map(p=>dot(...at(p),4,{fill:C.blue})).join('')+
      note(382,81,locale,'켤레근은 x축에 대칭','Symmetric across the x-axis','共轭根关于 x 轴对称'));
    if(step>=2)art+=mark('ellipse-symmetric-equation',segment(at([-1,-Math.sqrt(3)]),at([-1,Math.sqrt(3)]),C.gold,1.4,'4 4')+
      segment(at([-2,-Math.sqrt(2)]),at([-2,Math.sqrt(2)]),C.gold,1.4,'4 4')+
      label(385,123,'x² + ux + vy² + w = 0',C.blue,18));
    if(step>=3)art+=mark('ellipse-axis-ratio','<ellipse cx="'+center[0]+'" cy="'+center[1]+'" rx="'+49*a+'" ry="'+49*b+'" fill="none" stroke="'+C.teal+'" stroke-width="2"/>'+
      draw(center,at([1,0]),step===3?part(t,0,.8):1,C.blue,2.5)+
      draw(center,at([-.9,b]),step===3?part(t,.12,.9):1,C.gold,2.5)+
      frac(340,171,'b²','a²',{color:C.blue,size:18})+label(380,177,'=',C.blue,18)+frac(419,171,'5','6',{color:C.blue,size:18}));
    if(step===4)art+=mark('ellipse-eccentricity',[-1,1].map(s=>dot(...at([-.9+s*a/Math.sqrt(6),0]),4,{fill:C.gold})).join('')+
      label(333,234,'e² = 1 −',C.teal,19)+frac(395,228,'5','6',{color:C.teal,size:18})+
      label(423,233,'=',C.teal,18)+frac(450,228,'1','6',{color:C.teal,size:18}));
    return art;
  }
  conjugateEllipse.prompt=['켤레근을 복소평면에 찍고 타원의 대칭축과 두 반축을 찾자.',
    'Plot the conjugate roots and identify the ellipse’s symmetry axis and its two semiaxes.',
    '在复平面上标出共轭根，找出椭圆的对称轴和两条半轴。'];

  function commonChordArea(step,t,locale){
    const o1=[0,0],o2=[-4,3],p=[-4,0],m=[-5.2,3.9],half=3*Math.sqrt(3)/2;
    const q=[m[0]-.6*half,m[1]-.8*half],r=[m[0]+.6*half,m[1]+.8*half],h=[p[0]-.8*3.3,p[1]+.6*3.3];
    const at=([x,y])=>[155+16.5*x,225-16.5*y];
    const [O1,O2,P,M,Q,R,H]=[o1,o2,p,m,q,r,h].map(at);
    let art=arc(O1,7*16.5,0,180,C.blue)+segment(at([-7,0]),at([7,0]),C.blue,2)+
      circle(O2,3*16.5,C.teal,'none',1.8)+poly([Q,P,R],C.gold,'#f4e9db',1.6)+
      [[P,'P',0,19],[Q,'Q',-11,0],[R,'R',-7,-9],[O1,'O₁',0,19],[O2,'O₂',15,-3]].map(([v,n,x,y])=>vertex(v,n,x,y)).join('');
    art+=mark('common-chord-central-angle',draw(O2,Q,step===1?part(t,0,.8):1,C.teal,1.9)+
      draw(O2,R,step===1?part(t,.12,.9):1,C.teal,1.9)+
      label(386,96,'QR = 3√3, ∠QO₂R = 120°',C.teal,16));
    if(step>=2)art+=mark('common-chord-midpoint-centres',draw(O1,M,step===2?part(t,0,.9):1,C.blue,2.1)+
      vertex(M,'M',-7,-12,C.blue)+label(382,135,'O₁O₂ = 5, O₁P = 4',C.blue,18));
    if(step>=3)art+=mark('common-chord-perpendicular-height',draw(P,H,step===3?part(t,0,.85):1,C.gold,2.8)+
      dot(...H,4,{fill:C.gold})+note(382,177,locale,'P에서 공통현까지의 높이','Height from P to the chord','P 到公共弦的高')+
      frac(333,213,'13','2',{color:C.blue,size:15})+label(369,219,'−',C.muted,16)+
      frac(402,213,'16','5',{color:C.teal,size:15})+label(438,219,'=',C.muted,16)+frac(469,213,'33','10',{color:C.gold,size:15}));
    if(step===4)art+=mark('common-chord-area',label(371,267,'[PQR] =',C.teal,20)+frac(444,260,'99√3','20',{color:C.teal,size:20}));
    return art;
  }
  commonChordArea.prompt=['공통현의 중점과 두 원의 중심을 잇고, 점 P에서 현에 내린 높이를 찾아보자.',
    'Join the centres through the chord midpoint and find the perpendicular height from P.',
    '连接两个圆心与弦的中点，再找出从 P 到弦的垂直高度。'];

  function divisorPrimeExponents(step,t,locale){
    const primes=[2,3,5,7],exponents=[3,2,1,1],x=i=>95+99*i;
    let art=mark('divisor-function-prime-factor',label(250,67,words(locale,'소수별 인수','Factor for each prime','各质数的因子'),C.muted,16)+
      frac(249,105,'a + 1','∛(pᵃ)',{color:C.blue,size:20}));
    if(step>=2)art+=mark('divisor-exponent-increase-rule',label(250,160,'((a + 2) ÷ (a + 1))³ > p',C.blue,20));
    if(step>=3)art+=mark('maximising-prime-exponents',primes.map((p,i)=>
      rect(x(i)-35,184,70,51,{fill:'#ebf5f2',rx:5})+label(x(i),214,p+['','¹','²','³'][exponents[i]],C.teal,21)).join(''));
    if(step===4)art+=mark('divisor-n-maximiser',label(183,274,'N =',C.teal,21)+write(256,273,['2520'],t,{size:23}));
    return art;
  }
  divisorPrimeExponents.prompt=['소수마다 지수를 한 번 더 올렸을 때 값이 커지는지 비교해 보자.',
    'For each prime, check whether increasing its exponent raises the factor.',
    '对每个质数，判断增加一次指数后因子是否变大。'];

  function powerVersusSum(step,t,locale){
    let art=mark('powers-sum-the-exponents',
      label(240,73,'2¹⁺²⁺³ = 2⁶ = 64',C.blue,26)+
      note(240,111,locale,'지수끼리 먼저 더해요','Add the exponents first','先将指数相加'));
    if(step===2)art+=mark('powers-subtract-the-three-terms',
      label(240,176,'2¹ + 2² + 2³ = 14',C.gold,24)+write(240,259,['64 − 14 = 50'],t,{size:25}));
    return art;
  }
  powerVersusSum.prompt=['지수를 더하는 부분과 거듭제곱끼리 더하는 부분을 각각 계산하자.',
    'Evaluate the sum of exponents and sum of powers separately.',
    '分别算出指数之和与各幂之和。'];

  function squareRootEquality(step,t,locale){
    const o=[121,158],x=[231,158],y=[121,43];
    let art=mark('root-equality-requires-nonnegative-sum',
      label(243,57,'√(a² + b²) = a + b',C.ink,24)+label(355,114,'a + b ≥ 0',C.gold,24));
    if(step>=2)art+=mark('root-equality-axis-condition',
      segment([34,o[1]],x,C.line,2)+segment([o[0],254],y,C.line,2)+
      dot(...o,4,{fill:C.ink})+label(228,144,'a',C.blue,19)+label(105,51,'b',C.blue,19)+
      label(357,166,'2ab = 0',C.blue,22));
    if(step===3)art+=mark('root-equality-positive-rays',
      draw(o,x,part(t,0,.86),C.teal)+draw(o,y,part(t,0,.86),C.teal)+
      label(357,218,'ab = 0',C.teal,24)+label(352,265,'a + b ≥ 0',C.teal,23));
    return art;
  }
  squareRootEquality.prompt=['양변의 부호를 확인한 뒤 제곱해서 두 조건을 찾아보자.',
    'Check the signs before squaring to find both conditions.',
    '先检查等式两边的符号，再平方找出两个条件。'];

  function unchangedRedCards(step,t,locale){
    let art=mark('cards-red-count-stays-fixed',
      rect(52,77,302,48,{fill:'#edf2f8',stroke:C.blue})+
      rect(52,77,101,48,{fill:'#f0dad1',stroke:C.gold})+
      label(103,108,words(locale,'빨간 카드','Red cards','红牌'),C.gold,17)+
      label(207,66,'n',C.blue,22)+
      rect(354,77,76,48,{fill:'#dce3ea',stroke:C.ink})+label(392,108,'+4',C.ink,22));
    if(step>=2)art+=mark('cards-probabilities-same-red-count',
      frac(120,186,'n','3',{color:C.gold,size:23})+label(236,193,'=',C.muted,22)+
      frac(344,186,'n + 4','4',{color:C.gold,size:23}));
    if(step===3)art+=mark('cards-solve-original-count',
      label(144,261,'4n = 3n + 12',C.blue,21)+write(357,262,['n = 12'],t,{size:23}));
    return art;
  }
  unchangedRedCards.prompt=['검은 카드를 넣기 전과 후에 그대로인 양이 무엇인지 생각해 보자.',
    'Identify the count that stays the same after adding the black cards.',
    '找出加入黑牌后保持不变的数量。'];

  function productsOfLogarithmicSums(step,t,locale){
    let art=mark('logs-first-sum-change-base',
      frac(137,71,'k² log 3','k log 5',{color:C.blue,size:22})+
      label(241,77,'=',C.muted,22)+label(349,77,'k log₅3',C.blue,24));
    if(step>=2)art+=mark('logs-second-sum-cancels-k',
      frac(137,145,'k log 25','k log 9',{color:C.gold,size:22})+
      label(241,152,'=',C.muted,22)+label(349,152,'log₃5',C.gold,24));
    if(step===3)art+=mark('logs-reciprocal-sums-product',
      label(241,213,'(210 log₅3)(100 log₃5)',C.ink,23)+write(240,273,['210 × 100 = 21000'],t,{size:24}));
    return art;
  }
  productsOfLogarithmicSums.prompt=['밑을 바꾸어 두 로그 합에서 어떤 항이 반복되는지 살펴보자.',
    'Change bases to see what each logarithmic sum contributes.',
    '通过换底看清两个对数和各自贡献的因子。'];

  function singersRecordedByComplement(step,t,locale){
    let art=mark('choir-record-tenors-and-bass-complement',
      note(126,50,locale,'노래하는 테너','Tenors who sing','演唱的男高音')+
      note(354,50,locale,'노래하지 않는 베이스','Basses who do not sing','不演唱的男低音')+
      label(126,100,'t',C.blue,28)+label(354,100,'8 − b',C.gold,26));
    if(step>=2)art+=mark('choir-subsets-of-multiple-of-four',
      label(241,153,'t + 8 − b ∈ {0, 4, 8, 12}',C.blue,22));
    if(step>=3)art+=mark('choir-exclude-nobody-singing',
      label(241,216,'1 + 1001 + 3003 + 91 − 1 = 4095',C.ink,19));
    if(step===4)art+=mark('choir-remainder-ninety-five',write(241,269,['4095 = 40 × 100 + 95'],t,{size:22}));
    return art;
  }
  singersRecordedByComplement.prompt=['베이스는 노래하지 않는 사람을 세면 조건이 어떻게 바뀌는지 보자.',
    'Record the basses who do not sing and see how the condition changes.',
    '改记不演唱的男低音，看看条件如何变化。'];

  function seventhRootsCosinePolynomial(step,t,locale){
    const o=[117,143],r=79,pk=k=>polar(o,r,360*k/7),points=Array.from({length:7},(_,k)=>pk(k));
    let art=mark('roots-unity-circle-and-sum',
      circle(o,r,C.line,'#f1f6fa',1.6)+poly(points,C.line,'none',1.35)+
      points.map((p,k)=>vertex(p,k?'ζ'+['','¹','²','³','⁴','⁵','⁶'][k]:'1',k?0:14,p[1]>143?17:-7,C.blue)).join('')+
      label(340,62,'ζ⁷ = 1',C.blue,24)+label(342,107,'1 + ζ + ⋯ + ζ⁶ = 0',C.ink,21));
    if(step>=2)art+=mark('roots-unity-conjugate-pairs',
      [1,2,3].map(k=>segment(pk(k),pk(7-k),[C.gold,C.teal,C.blue][k-1],2.25)).join('')+
      label(341,152,'t = ζ + ζ⁻¹ = 2 cos θ',C.teal,19));
    if(step>=3)art+=mark('roots-unity-cubic-for-t',label(341,198,'t³ + t² − 2t − 1 = 0',C.blue,20));
    if(step===4)art+=mark('roots-unity-coefficient-product',
      label(291,258,'abc =',C.ink,22)+write(398,250,[['1','32']],t,{size:23}));
    return art;
  }
  seventhRootsCosinePolynomial.prompt=['켤레인 일곱제곱근끼리 묶어 코사인만 포함된 식으로 바꿔 보자.',
    'Pair conjugate seventh roots of unity to obtain an equation in cosine.',
    '将互为共轭的七次单位根配对，得到只含余弦的方程。'];

  const amc10=window.GFIELDProcessAMC10A2021;
  window.GFIELDProcessAMC12A2021=Object.freeze({
    1:powerVersusSum,2:squareRootEquality,3:amc10[3],4:amc10[7],5:amc10[8],6:unchangedRedCards,
    7:amc10[9],8:parityPeriod,9:amc10[10],10:amc10[12],11:unfoldedBeam,12:amc10[14],
    13:fifthPowerAngles,14:productsOfLogarithmicSums,15:singersRecordedByComplement,16:amc10[16],
    17:amc10[17],18:amc10[18],19:trigonometricIntersections,20:parabolaFocus,21:conjugateEllipse,
    22:seventhRootsCosinePolynomial,23:amc10[23],24:commonChordArea,25:divisorPrimeExponents
  });
})();
