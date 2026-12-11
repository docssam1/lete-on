(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const amc10=window.GFIELDProcessAMC10A2020;
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const interpolate=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
  const draw=(a,b,t,color,width=3)=>segment(a,interpolate(a,b,t),color,width);
  const active=(step,n,t)=>step===n?part(t,0,.8):1;
  const shape=(type,points,stroke,fill,width)=>'<'+type+' points="'+points.map(p=>p.join(',')).join(' ')+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const poly=(points,stroke,fill='none',width=2)=>shape('polygon',points,stroke,fill,width);
  const path=(points,stroke,width=2)=>shape('polyline',points,stroke,'none',width);
  const polar=([x,y],r,deg)=>[x+r*Math.cos(deg*Math.PI/180),y-r*Math.sin(deg*Math.PI/180)];
  const vertex=(p,name,dx,dy,color=C.ink)=>dot(...p,3.2,{fill:color})+label(p[0]+dx,p[1]+dy,name,color,16);

  function letterSegments(step,t){
    const at=([x,y])=>[64+46*x,207-46*y];
    const letters=[
      {main:[[[0,0],[2,2]],[[2,2],[2,0]],[[1,1],[2,1]]],straight:[1,2],diagonal:[0]},
      {main:[[[3,0],[3,2]],[[3,2],[4,1]],[[4,1],[5,2]],[[5,2],[5,0]]],straight:[0,3],diagonal:[1,2]},
      {main:[[[8,2],[6,2]],[[6,2],[6,0]],[[6,0],[8,0]]],straight:[0,1,2],diagonal:[]}
    ];
    let art='';
    for(let x=0;x<=8;x++)art+=segment(at([x,0]),at([x,2]),C.line,1);
    for(let y=0;y<=2;y++)art+=segment(at([0,y]),at([8,y]),C.line,1);
    art+=letters.flatMap(letter=>letter.main).map(([a,b])=>segment(at(a),at(b),C.muted,1.9)).join('');
    const highlight=i=>letters[i].straight.concat(letters[i].diagonal).map(j=>{
      const [a,b]=letters[i].main[j].map(at);
      return draw(a,b,active(step,i+1,t),letters[i].diagonal.includes(j)?C.gold:C.teal,4.2);
    }).join('');
    art+=mark('amc-letter-a',highlight(0)+label(110,242,'3 + 2√2',C.teal,19));
    if(step>=2)art+=mark('amc-letter-m',highlight(1)+label(248,242,'4 + 2√2',C.teal,19));
    if(step===3)art+=mark('amc-total-letter-lengths',highlight(2)+label(386,242,'6',C.teal,19)+write(249,78,['13 + 4√2'],t,{size:24}));
    return art;
  }
  letterSegments.prompt=['가로·세로 선분과 대각선의 길이를 따로 재어 각 글자의 길이를 구해 보자.','Find each letter’s length by counting the horizontal, vertical and diagonal segments.','分别求横线、竖线和对角线段的长度，再合计每个字母。'];

  function shadedSymmetry(step,t){
    const cell=39;
    const at=([col,row])=>[44+col*cell,70+row*cell];
    const origins=[[1,0],[2,2],[4,3]];
    const paint=([col,row],fill)=>rect(...at([col,row]),cell,cell,{fill,stroke:C.muted,width:1});
    let art=Array.from({length:20},(_,i)=>paint([i%5,Math.floor(i/5)],'#f4f7fa')).join('');
    art+=origins.map(p=>paint(p,'#7995b7')).join('');
    const copies=([col,row])=>[[4-col,row],[col,3-row],[4-col,3-row]];
    if(step>=2)art+=mark('shade-two-four-cell-orbits',[origins[0],origins[2]].flatMap(copies).map(p=>paint(p,'#d9eeea')).join('')+
      label(371,147,'3 + 3',C.teal,21));
    if(step===3)art+=mark('shade-middle-column-pair',paint([2,1],'#f5e8d7')+write(371,217,['3 + 3 + 1 = 7'],t,{size:21}));
    art+=mark('shade-two-axes',draw(at([2.5,-.25]),at([2.5,4.25]),active(step,1,t),C.gold,2.2)+
      draw(at([-.25,2]),at([5.25,2]),active(step,1,t),C.gold,2.2));
    return art;
  }
  shadedSymmetry.prompt=['가로와 세로 대칭축을 그은 뒤, 이미 색칠된 칸마다 더 필요한 칸을 찾아보자.','Mark both lines of symmetry and find the extra cells that each shaded cell requires.','画出横、竖两条对称轴，找出每个已涂色方格所需的对应方格。'];

  function tangentIntersections(step,t,locale){
    const at=([x,y])=>[39+41*x,151-52*y];
    const pi=Math.PI;
    const axes=segment(at([0,0]),at([2*pi,0]),C.muted,1.3)+segment(at([0,-2]),at([0,2]),C.muted,1.3)+
      label(39,270,'0',C.muted,16)+label(at([2*pi,0])[0],270,'2π',C.muted,16);
    const centres=Array.from({length:5},(_,i)=>i*pi/2);
    const limit=Math.atan(1.92)/2;
    const paths=centres.map(x=>{
      const from=Math.max(0,x-limit),to=Math.min(2*pi,x+limit);
      const points=Array.from({length:31},(_,j)=>{
        const q=mix(from,to,j/30);
        return at([q,Math.tan(2*q)]);
      });
      return path(points,C.blue,2.35);
    });
    const root=center=>{
      let lo=Math.max(0,center-limit),hi=Math.min(2*pi,center+limit);
      for(let i=0;i<24;i++){
        const mid=(lo+hi)/2;
        if(Math.tan(2*mid)<Math.cos(mid/2))lo=mid;
        else hi=mid;
      }
      return at([lo,Math.cos(lo/2)]);
    };
    let art=axes+mark('tangent-four-asymptotes',[1,3,5,7].map(n=>segment(at([n*pi/4,-1.95]),at([n*pi/4,1.95]),C.line,1.5,'4 4')).join('')+
      label(403,87,'y = tan(2x)',C.blue,19))+paths.join('');
    if(step>=2)art+=mark('tangent-cosine-comparison',path(Array.from({length:61},(_,i)=>at([i*pi/30,Math.cos(i*pi/60)])),C.teal,2.8)+label(403,129,'y = cos(x ÷ 2)',C.teal,19));
    if(step>=3)art+=mark('tangent-three-middle-roots',centres.slice(1,4).map(c=>dot(...root(c),4.5,{fill:C.gold})).join(''));
    if(step===4)art+=mark('tangent-five-roots',[centres[0],centres[4]].map(c=>dot(...root(c),4.5,{fill:C.gold})).join('')+
      label(403,224,['교점 5개','5 intersections','5 个交点'][locale],C.gold,20));
    return art;
  }
  tangentIntersections.prompt=['점근선 사이마다 증가하는 탄젠트와 감소하는 코사인 그래프의 교점을 찾아보자.','Between the asymptotes, compare the increasing tangent with the decreasing cosine.','在每个渐近线之间的区间内，比较递增的正切函数和递减的余弦函数。'];

  function turnedLine(step,t){
    const at=([x,y])=>[48+6.3*x,237-6.3*y];
    const p=at([20,20]);
    let art=segment(at([0,0]),at([36,0]),C.muted,1.3)+segment(at([0,-3]),at([0,35]),C.muted,1.3)+
      mark('line-pivot',segment(at([0,8]),at([35,29]),C.blue,1.9)+vertex(p,'(20, 20)',42,16,C.blue)+label(383,91,'y − 20 = ⅗(x − 20)',C.blue,19));
    if(step>=2){
      const angle=mix(Math.atan2(3,5),Math.atan2(3,5)+Math.PI/4,active(step,2,t));
      const end=[p[0]+65*Math.cos(angle),p[1]-65*Math.sin(angle)];
      art+=mark('line-rotated-direction',draw(p,end,1,C.teal,3)+
        label(383,149,'(5, 3) ↶ 45°',C.gold,22)+label(383,177,'8 ÷ 2 = 4',C.teal,20));
    }
    if(step===3)art+=mark('line-new-intercept',draw(at([14,-4]),at([23.5,34]),active(step,3,t),C.teal,2.7)+
      vertex(at([15,0]),'(15, 0)',1,20,C.teal)+label(383,231,'y − 20 = 4(x − 20)',C.teal,20));
    return art;
  }
  turnedLine.prompt=['회전 중심을 고정하고, 방향벡터가 45° 회전할 때 새 직선의 기울기와 x절편을 구해 보자.','Keep the centre fixed while the direction turns 45°, then find the new slope and x-intercept.','固定旋转中心，把方向向量旋转45°，再求新直线的斜率和 x 截距。'];

  function octagonArea(step,t){
    const center=[145,150],r=92;
    const points=Array.from({length:8},(_,i)=>polar(center,r,90-i*45));
    const outer=Array.from({length:65},(_,i)=>polar(center,r,i*360/64));
    let art=mark('octagon-common-circle',path(outer,C.line,1.3)+poly(points,C.blue,'#f3f7fb')+
      label(378,94,'OA = OB = OC = R',C.blue,20));
    if(step>=2)art+=mark('octagon-two-central-angles',poly([0,2,4,6].map(i=>points[i]),C.teal,'#d9eeea',2)+
      poly([center,points[0],points[1]],C.gold,'#f6e9db',1.6)+
      points.map(p=>draw(center,p,active(step,2,t),C.muted,1.25)).join('')+
      label(378,143,'8 × 45°  ·  4 × 90°',C.gold,19));
    if(step===3)art+=mark('octagon-area-ratio',frac(359,220,'4 sin 90°','8 sin 45°',{color:C.teal,size:17})+
      label(421,227,'=',C.teal)+frac(453,220,'√2','2',{color:C.teal,size:17}));
    return art+points.map((p,i)=>vertex(p,'ABCDEFGH'[i],(p[0]-center[0])*.16,5+(p[1]-center[1])*.16)).join('')+vertex(center,'O',14,18);
  }
  octagonArea.prompt=['두 도형을 같은 반지름을 가진 삼각형으로 나누고 중심각을 비교해 보자.','Divide both polygons into triangles with the same radius and compare their central angles.','用同一个外接圆的半径把两图形分成三角形，再比较圆心角。'];

  function complexDistances(step,t){
    const at=([x,y])=>[112+20*x,150-20*y];
    const a=[[2,0],[-1,Math.sqrt(3)],[-1,-Math.sqrt(3)]];
    const b=[[8,0],[2*Math.SQRT2,0],[-2*Math.SQRT2,0]];
    const extreme=at(b[0]);
    let art=segment(at([-3.7,0]),at([9,0]),C.muted,1.3)+segment(at([0,-3]),at([0,3]),C.muted,1.3)+
      label(at([9,0])[0],137,'Re',C.muted,14)+label(133,75,'Im',C.muted,14);
    art+=mark('complex-roots',a.map(p=>dot(...at(p),4.8,{fill:C.blue})).join('')+
      b.map(p=>dot(...at(p),4.8,{fill:C.teal})).join('')+label(398,86,'2, −1 ± i√3',C.blue,20)+label(398,114,'8, ±2√2',C.teal,20));
    if(step>=2)art+=mark('complex-modulus-bound',label(398,162,'2 + 2√2 < 9',C.blue,21));
    if(step===3)art+=mark('complex-maximum-pair',a.slice(1).map(p=>draw(extreme,at(p),active(step,3,t),C.gold,2.4)).join('')+
      path([extreme,at([-1,0]),at(a[1])],C.teal,1.3)+label(155,171,'9',C.teal,15)+label(74,128,'√3',C.teal,15)+
      write(398,227,['√(81 + 3) = 2√21'],t,{size:20}));
    return art;
  }
  complexDistances.prompt=['복소평면에 두 집합의 근을 표시하고, 8에서 두 비실근까지의 거리를 비교해 보자.','Plot both sets of roots and compare the distances from 8 to the two nonreal roots.','把两组根画在复平面上，再比较8到两个非实根的距离。'];

  function logarithmChords(step,t,locale){
    const at=x=>[57+70*x,196-640*Math.log((12+x)/12)];
    const p=[0,1,2,3].map(at);
    let art=mark('log-four-successive-points',path(Array.from({length:49},(_,i)=>at(i/16)),C.blue,2)+
      label(374,85,'y = ln x',C.blue,21)+p.map((q,i)=>vertex(q,'h'+'₀₁₂₃'[i],-6,-14,C.blue)).join(''));
    if(step>=2)art+=mark('log-chord-trapezia',poly(p,C.gold,'#f6e7d7',2)+
      p.map((q,i)=>segment(q,[q[0],240],C.muted,1.3,i===1||i===2?'4 4':undefined)).join('')+
      segment([p[0][0],240],[p[3][0],240],C.muted,1.3)+label(375,154,'h₁ + h₂ − h₀ − h₃',C.gold,20)+
      label(161,266,['가로 간격은 모두 1','Each strip is 1 unit wide','相邻横坐标相差1'][locale],C.muted,16));
    if(step===3)art+=mark('log-left-coordinate',label(374,208,'n(n + 3) = 180',C.teal,20)+write(374,250,['n = 12'],t,{size:22}));
    return art;
  }
  logarithmChords.prompt=['네 점을 이은 뒤, 세 사다리꼴의 합에서 큰 사다리꼴을 빼 보자.','Join the four points, then subtract the large trapezium from the three smaller ones.','连起四个点，用三个小梯形面积之和减去大梯形面积。'];

  function equilateralRotation(step,t){
    const at=([x,y])=>[51+73*x,247-73*y];
    const s=Math.sqrt(7),px=5/(2*s),py=Math.sqrt(3/28);
    const [a,b,c,p]=[[0,0],[s,0],[s/2,s*Math.sqrt(3)/2],[px,py]].map(at);
    const pp=polar(a,73,Math.atan2(py,px)*180/Math.PI+60);
    const rotate=polar(a,73,Math.atan2(py,px)*180/Math.PI+60*active(step,1,t));
    let art=poly([a,b,c],C.blue,'#eff4fa')+segment(b,p,C.muted,1.5)+segment(p,c,C.muted,1.5)+
      mark('rotation-point-prime',poly([a,p,rotate],C.gold,'#f6e7d7',1.6)+draw(c,pp,active(step,1,t),C.gold,2.6)+
      label(382,88,'AP = PP′ = AP′ = 1',C.gold,19)+label(382,118,'BP = CP′ = √3',C.gold,19));
    const towards=(u,v)=>interpolate(pp,u,10/Math.hypot(u[0]-pp[0],u[1]-pp[1]));
    if(step>=2){
      const u=towards(c),v=towards(p);
      art+=mark('rotation-right-triangle',poly([p,pp,c],C.teal,'#d9eeea',1.7)+
        path([u,[u[0]+v[0]-pp[0],u[1]+v[1]-pp[1]],v],C.teal,1.8)+label(382,157,'1² + (√3)² = 2²',C.teal,20));
    }
    if(step>=3)art+=mark('rotation-two-possible-angles',label(382,200,'∠AP′C: 30°, 150°',C.blue,19));
    if(step===4)art+=mark('rotation-side-length',write(382,249,['s = √7'],t,{size:23}));
    return art+vertex(a,'A',-12,18)+vertex(b,'B',13,18)+vertex(c,'C',0,-12)+vertex(p,'P',0,17)+vertex(rotate,'P′',-17,-5,C.gold);
  }
  equilateralRotation.prompt=['A를 중심으로 P를 60° 회전시킨 뒤, P′에서 어떤 각이 생기는지 확인해 보자.','Rotate P through 60° about A, then use the lengths to identify the angle at P′.','把 P 绕 A 旋转60°，再根据边长判断 P′ 处的角。'];

  function floorIntervals(step,t,locale){
    const y=168,left=50,right=253;
    let art=mark('floor-positive-interval',segment([left,y],[right,y],C.blue,2.5)+dot(left,y,5,{fill:C.blue})+
      dot(right,y,5,{fill:C.paper,stroke:C.blue,width:2})+label(left,193,'n',C.blue,19)+label(right,193,'n + 1',C.blue,19)+
      label(377,81,'n ≤ x < n + 1',C.blue,20));
    if(step>=2)art+=mark('floor-normalised-interval',label(left,131,'1',C.teal,19)+label(right-15,137,'1 +',C.teal,19)+frac(right+12,132,1,'n',{color:C.teal,size:15})+
      label(377,122,'ay² − y + 1 = 0',C.teal,20));
    const root=step>=4?mix(151,mix(left,right,28/29),active(step,4,t)):151;
    if(step>=3)art+=mark('floor-small-root-condition',draw([root,y+14],[root,y-18],active(step,3,t),C.gold,2.8)+dot(root,y,4.8,{fill:C.gold})+
      label(151,225,['작은 근이 구간에 들 때','When the smaller root fits','较小的根落在区间内时'][locale],C.gold,16)+
      label(377,161,'n < u',C.gold,21));
    if(step>=4)art+=mark('floor-valid-interval-count',label(377,205,'N = 28, u = 29',C.blue,20));
    if(step===5)art+=mark('floor-coprime-sum',frac(318,248,29,900,{color:C.teal,size:17})+label(410,256,'29 + 900 = 929',C.teal,17));
    return art;
  }
  floorIntervals.prompt=['정수 부분을 n으로 고정하고, 작은 근이 해당 구간에 들어가는 조건을 찾아보자.','Fix the integer part at n and find when the smaller root lies in that interval.','固定整数部分为 n，再找出较小的根落在该区间内的条件。'];

  function percentageOfRemainder(step,t,locale){
    const x=42,y=84,u=3.94;
    let art=mark('percent-of-remainder-after-first-share',
      rect(x,y,70*u,51,{fill:'#e4edf8',stroke:C.blue})+
      rect(x+70*u,y,30*u,51,{fill:'#e4f0ea',stroke:C.teal})+
      label(x+35*u,y+33,'70%',C.blue,24)+label(x+85*u,y+33,'30%',C.teal,22));
    if(step===2)art+=mark('percent-of-remainder-two-thirds',
      rect(x+70*u,y+75,10*u,43,{fill:'#f1dfc7',stroke:C.gold})+
      rect(x+80*u,y+75,20*u,43,{fill:'#e4f0ea',stroke:C.teal})+
      label(x+75*u,y+102,'10%',C.gold,15)+label(x+90*u,y+102,'20%',C.teal,19)+
      write(180,252,['30% × 2 ÷ 3 = 20%'],t,{size:23}));
    return art;
  }
  percentageOfRemainder.prompt=['전체의 70%를 덜어 낸 뒤 남은 부분을 셋으로 나누어 보자.',
    'Remove 70% of the whole, then split the remainder into three equal parts.',
    '先去掉整体的70%，再将剩下的部分平均分成三份。'];

  function nestedLogarithmChangeBase(step,t,locale){
    let art=mark('nested-logs-use-common-variable',
      label(238,53,'t = log₂ n > 0',C.blue,23)+
      label(119,106,'log₁₆ n = t ÷ 4',C.blue,21)+label(358,106,'log₄ n = t ÷ 2',C.gold,21));
    if(step>=2)art+=mark('nested-logs-equate-arguments',
      label(240,162,'2 log₂(t ÷ 4) = log₂(t ÷ 2)',C.ink,22)+
      label(241,210,'(t ÷ 4)² = t ÷ 2',C.teal,24));
    if(step===3)art+=mark('nested-logs-digit-sum',
      label(111,266,'t = 8',C.blue,22)+label(235,266,'n = 256',C.teal,22)+write(390,266,['2 + 5 + 6 = 13'],t,{size:19}));
    return art;
  }
  nestedLogarithmChangeBase.prompt=['안쪽과 바깥쪽 로그의 밑을 맞추고 로그 안의 값을 비교하자.',
    'Change bases, then compare the arguments of the logarithms.',
    '统一内外两层的对数底数，再比较真数。'];

  function nestedRadicalExponent(step,t,locale){
    let art=mark('radicals-share-one-base',
      frac(93,63,'1','a',{color:C.blue,size:20})+label(145,70,'+',C.muted,20)+
      frac(201,63,'1','ab',{color:C.blue,size:20})+label(252,70,'+',C.muted,20)+
      frac(311,63,'1','abc',{color:C.blue,size:20})+label(363,70,'=',C.muted,20)+
      frac(415,63,'25','36',{color:C.teal,size:20}));
    if(step>=2)art+=mark('radicals-bound-first-index',
      label(150,152,'b, c ≥ 2',C.ink,22)+label(347,152,'a = 2',C.teal,25));
    if(step===3)art+=mark('radicals-determine-middle-index',
      label(241,219,'c(7b − 18) = 18',C.blue,23)+write(241,272,['7b − 18 = 3 ⇒ b = 3'],t,{size:22}));
    return art;
  }
  nestedRadicalExponent.prompt=['근호를 거듭제곱으로 나타내고 지수만 비교해 보자.',
    'Rewrite the radicals as powers and compare the exponents.',
    '把根式写成幂，再比较指数。'];

  function lcmGcdPrimeChoices(step,t,locale){
    const xs=[127,252,371],row=(y,items,color)=>items.map((v,i)=>label(xs[i],y,v,color,i===2?20:22)).join('');
    let art=mark('gcd-lcm-allowed-primes',
      label(240,50,'n = 2ᵃ × 3ᵇ × 5ᶜ × 7ᵈ',C.ink,24));
    if(step>=2)art+=mark('gcd-lcm-first-two-exponents',
      row(113,['2','3 ≤ a ≤ 8','6'],C.blue)+row(151,['3','1 ≤ b ≤ 4','4'],C.blue));
    if(step>=3)art+=mark('gcd-lcm-last-two-exponents',
      row(189,['5','c = 3','1'],C.gold)+row(227,['7','d = 0, 1','2'],C.gold));
    if(step===4)art+=mark('gcd-lcm-total-integer-options',write(240,276,['6 × 4 × 1 × 2 = 48'],t,{size:23}));
    return art;
  }
  lcmGcdPrimeChoices.prompt=['최대공약수와 최소공배수에서 각 소인수의 지수를 따로 확인하자.',
    'Compare the exponent of each prime in the gcd and lcm separately.',
    '在最大公因数与最小公倍数中逐个比较各质数的指数。'];

  function imaginaryGeometricSeries(step,t,locale){
    let art=mark('complex-series-square-and-imaginary-part',
      label(241,52,'(2 + i)² = 3 + 4i',C.blue,24)+
      label(240,103,'Im((aₙ + bₙi)²) = 2aₙbₙ',C.ink,22));
    if(step>=2)art+=mark('complex-series-ratio-converges',
      label(137,161,'r =',C.ink,21)+frac(207,155,'3 + 4i','7',{color:C.blue,size:21})+
      label(333,163,'|r| = 5 ÷ 7 < 1',C.teal,20));
    if(step===3)art+=mark('complex-series-half-imaginary-sum',
      label(126,239,'S =',C.ink,22)+frac(176,231,'7','8',{color:C.blue,size:19})+
      label(222,239,'+',C.muted,21)+frac(267,231,'7i','8',{color:C.gold,size:19})+
      write(393,242,[['7','16']],t,{size:24}));
    return art;
  }
  imaginaryGeometricSeries.prompt=['복소수를 제곱했을 때의 허수부를 이용해 등비급수로 바꾸자.',
    'Use the imaginary part of the square to obtain a geometric series.',
    '利用复数平方后的虚部，将原式化为等比级数。'];

  window.GFIELDProcessAMC12A2020=Object.freeze({
    1:percentageOfRemainder,2:letterSegments,3:amc10[4],4:amc10[6],5:amc10[7],6:shadedSymmetry,
    7:amc10[10],8:amc10[11],9:tangentIntersections,10:nestedLogarithmChangeBase,11:amc10[13],
    12:turnedLine,13:nestedRadicalExponent,14:octagonArea,15:complexDistances,16:amc10[16],
    17:logarithmChords,18:amc10[20],19:amc10[21],20:amc10[23],21:lcmGcdPrimeChoices,
    22:imaginaryGeometricSeries,23:amc10[25],24:equilateralRotation,25:floorIntervals
  });
})();
