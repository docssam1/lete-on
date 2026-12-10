(() => {
  'use strict';
  const {C,text,line,rect,dot,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDInk2023;
  const label=(x,y,value)=>text(x,y,value,{size:17,color:C.muted});
  const formula=(x,y,parts,t,size=22)=>write(x,y,parts,t,{size,color:C.teal});
  const segment=(a,b,color=C.line,width=1.5)=>line(...a,...b,{color,width});
  const pen=(a,b,color,t)=>segment(a,a.map((value,i)=>mix(value,b[i],t)),color,3);
  const box=(x,y,w,h,s,active=false)=>rect(x,y,w,h,{fill:active?C.light:C.paper,stroke:C.line})+
    text(x+w/2,y+h/2+5,s,{size:16,color:active?C.teal:C.ink});
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');

  const coordinateLabels=[
    ['수직선 위의 좌표','두 점까지의 거리','높이가 같은 두 위치','삼각형의 넓이'],
    ['Coordinates on the line','Distances to the two points','Two locations at the same height','Area of the triangle'],
    ['数轴上的坐标','到两点的距离','高度相同的两个位置','三角形面积']
  ];
  const coord=(x,y=0)=>[30+2.64*x,147-2.64*y];
  const locationValues=[0,18,26,40,57,73];
  function numberLine(){
    return segment([20,147],[234,147])+locationValues.map((value,i)=>{
      const point=coord(value);
      return dot(...point,2.8)+text(point[0],point[1]+20,'ABCDEF'[i],{size:15})+
        text(point[0],point[1]+38,value,{size:14,color:C.muted});
    }).join('');
  }
  function triangleHeight(step,t,locale){
    const [lineLabel,distances,options,area]=coordinateLabels[locale];
    const b=coord(18),c=coord(26),d=coord(40),e=coord(57),g=coord(58,24),g2=coord(58,-24);
    if(step===1){
      return mark('height-number-line',numberLine()+label(351,58,lineLabel)+
        formula(351,108,['D = 73−33 = 40'],part(t,0,.36),21)+
        formula(351,158,['B = 40−22 = 18'],part(t,.28,.74),21)+
        formula(351,207,['BE = 57−18 = 39'],part(t,.66,1),21));
    }
    if(step===2){
      return mark('height-distance-equations',numberLine()+pen(c,g,C.teal,part(t,0,.55))+
        pen(d,g,C.blue,part(t,.2,.67))+dot(...g,3)+text(g[0]+11,g[1]-9,'G',{size:16})+
        label(356,35,distances)+formula(356,84,['(x−26)²+y² = 1600'],part(t,0,.51),19)+
        formula(356,139,['(x−40)²+y² = 900'],part(t,.27,.73),19)+
        formula(356,208,['14(2x−66) = 700'],part(t,.62,1),19));
    }
    if(step===3){
      return mark('height-two-positions',numberLine()+dot(...g,3)+dot(...g2,3)+
        line(...g,...g2,{color:C.teal,dash:'4 4',width:2})+
        text(g[0]+16,g[1]-4,'G₁',{size:15})+text(g2[0]+16,g2[1]+4,'G₂',{size:15})+
        label(362,49,options)+formula(358,119,['x = 58'],part(t,0,.56),24)+
        formula(358,198,['y² = 576    y = ±24'],part(t,.49,1),22));
    }
    return mark('height-triangle-area',numberLine()+pen(b,g,C.teal,part(t,0,.46))+pen(g,e,C.teal,part(t,.22,.65))+
      segment(g,coord(58),C.blue,1.5)+dot(...g,3)+text(g[0]+11,g[1]-8,'G',{size:16})+
      label(354,48,area)+formula(354,130,[['1','2'],' × 39 × 24'],part(t,0,.64),24)+
      formula(354,212,['= 468'],part(t,.59,1),26));
  }

  const divisorLabels=[
    ['나누는 수를 d로 두기','나누어떨어지는 조건','가능한 n의 합'],
    ['Set the divisor to d','Divisibility condition','Sum of the possible n values'],
    ['把除数记作 d','整除条件','所有可能 n 的和']
  ];
  function divisibility(step,t,locale){
    const [mod,possible,total]=divisorLabels[locale];
    if(step===1){
      return mark('divisor-constant-remainder',label(250,37,mod)+
        formula(250,83,['d = n+2     n ≡ −2'],part(t,0,.43),23)+
        formula(250,144,['3(n+3)(n²+9)'],part(t,.29,.66),23)+
        formula(250,208,['≡ 3 × 1 × 13 = 39 (mod d)'],part(t,.56,1),21));
    }
    if(step===2){
      const row=[['d','1','3','13','39'],['n','−1','1','11','37']];
      return mark('divisor-pairs',label(250,42,possible)+row.map((values,i)=>values.map((value,j)=>
        box(64+j*74,75+i*42,74,42,value,i===1&&j>1)).join('')).join('')+
        formula(250,216,['d ≥ 3'],t,25));
    }
    return mark('divisor-n-sum',label(250,55,total)+formula(250,158,['1 + 11 + 37 = 49'],t,27));
  }

  const colourLabels=[
    ['공유하는 네 변','빨간 변의 위치','나머지 바깥 변','칠하는 방법의 합'],
    ['The four shared edges','Placement of red edges','Remaining boundary edges','Total colourings'],
    ['四条共用的边','红边的位置','外边的选法','涂色总数']
  ];
  const colourPairLabels=[['이웃','마주봄'],['Adjacent','Opposite'],['相邻','相对']];
  const red='#a33231', blue=C.blue;
  const armEnds=[[0,-1],[1,0],[0,1],[-1,0]];
  function crossGrid(x,y,len,arms,edgeLimit){
    const p=(dx,dy)=>[x+dx*len,y+dy*len];
    const outline=[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]];
    const edge=outline.map(([a,b],i)=>segment(p(a,b),p(...outline[(i+1)%8]))).join('');
    const cross=armEnds.map(([a,b],i)=>{
      const hue=arms[i];
      return line(x,y,...p(a,b),{color:hue===1?red:hue===0?blue:C.teal,width:2.9,dash:hue===0?'5 4':undefined});
    }).join('');
    return edge+cross+(edgeLimit?dot(x,y,3,{fill:C.ink}):'');
  }
  function colouring(step,t,locale){
    const [shared,placement,outside,total]=colourLabels[locale];
    if(step===1){
      return mark('colour-shared-cross',label(143,43,shared)+crossGrid(143,137,65,[-1,-1,-1,-1],true)+
        label(369,64,outside)+formula(368,123,['j = 0, 1, 2'],part(t,0,.46),23)+
        formula(368,190,['2−j'],part(t,.42,1),25));
    }
    if(step===2){
      return mark('colour-adjacent-and-opposite',label(250,35,placement)+
        crossGrid(122,111,43,[1,1,0,0])+crossGrid(369,111,43,[1,0,1,0])+
        formula(122,189,['4 × (1×2×1×2)'],part(t,0,.61),19)+
        formula(369,189,['2 × (2×2×2×2)'],part(t,.32,.82),20)+
        formula(122,230,['16'],part(t,.56,1),23)+formula(369,230,['32'],part(t,.64,1),23));
    }
    const counts=[['0','1','2','2','3','4'],['1','16','16','32','16','1']];
    return mark('colour-total',label(250,38,total)+counts.map((row,i)=>row.map((n,j)=>
      box(55+j*65,64+i*43,65,43,n,i===1)).join('')).join('')+
      colourPairLabels[locale].map((value,i)=>text(217.5+i*65,172,value,{size:13,color:C.muted})).join('')+
      formula(250,218,['1 + 16 + 16 + 32 + 16 + 1 = 82'],t,22));
  }

  const telescopingLabels=[
    ['로그의 밑 변환','앞뒤에서 약분','남는 인수 세 개','기약분수'],
    ['Change of logarithm base','Cancel consecutive factors','Three factors remain','Lowest terms'],
    ['对数换底','相邻因数约分','留下三个因数','最简分数']
  ];
  function telescoping(step,t,locale){
    const [base,cancel,factors,reduced]=telescopingLabels[locale];
    if(step===1){
      return mark('logs-change-of-base',label(250,34,base)+
        formula(250,92,[['(k²−1) log 5','log k']],part(t,0,.41),23)+
        formula(250,190,[['k−1','k−2'],' · ',['k+1','k+2'],' · ',['log(k+1)','log k']],part(t,.31,1),23));
    }
    if(step===2){
      const col=[[['3','2'],['4','3'],'⋯',['62','61']],[['5','6'],['6','7'],'⋯',['64','65']],
        [['log 5','log 4'],['log 6','log 5'],'⋯',['log 64','log 63']]];
      return mark('logs-consecutive-cancellation',label(250,30,cancel)+
        col.map((parts,i)=>formula(250,73+i*68,[parts[0],' × ',parts[1],' × ⋯ × ',parts[3]],
          part(t,i*.17,i*.17+.6),20)).join(''));
    }
    return mark('logs-final-product',label(250,36,factors)+
      formula(250,96,['31 × ',['1','13'],' × 3 = ',['93','13']],part(t,0,.58),24)+
      label(250,162,reduced)+formula(250,215,['93 + 13 = 106'],part(t,.53,1),26));
  }

  const arcLabels=[
    ['변의 중점과 수선의 발','현을 보는 원주각','지름이 BC인 원','세 호의 크기'],
    ['Midpoints and altitude feet','Inscribed angles and arcs','Circle with diameter BC','The three arc measures'],
    ['边的中点与垂足','弦所对的圆周角','以 BC 为直径的圆','三条弧的度数']
  ];
  const radians=n=>n*Math.PI/180;
  const aX=Math.tan(radians(36))/(Math.tan(radians(36))+Math.tan(radians(60)));
  const aY=aX*Math.tan(radians(60));
  const nineA=[aX,aY],nineB=[0,0],nineC=[1,0];
  const mid=(p,q)=>p.map((n,i)=>(n+q[i])/2);
  const foot=(q,p1,p2)=>{
    const direction=p2.map((n,i)=>n-p1[i]);
    const scale=direction.reduce((sum,n,i)=>sum+(q[i]-p1[i])*n,0)/direction.reduce((sum,n)=>sum+n*n,0);
    return p1.map((n,i)=>n+scale*direction[i]);
  };
  const [nineD,nineE,nineF]=[mid(nineB,nineC),mid(nineA,nineC),mid(nineA,nineB)];
  const [nineG,nineH,nineJ]=[foot(nineA,nineB,nineC),foot(nineB,nineA,nineC),foot(nineC,nineA,nineB)];
  // The circle centre lies on the perpendicular bisector of DG. Point F fixes its y-coordinate.
  const xCentre=(nineD[0]+nineG[0])/2;
  const yCentre=((nineF[0]-xCentre)**2+nineF[1]**2-(nineD[0]-xCentre)**2)/(2*nineF[1]);
  const origin=[xCentre,yCentre];
  const nineProject=([x,y])=>[35+205*x,188-205*y];
  const nineCentre=nineProject(origin),circleRadius=Math.hypot(origin[0]-nineD[0],origin[1])*205;
  const circle=(p,r,c)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="1.75"/>';
  function nineArc(a,b,progress,color){
    const angle=(p)=>Math.atan2(p[1]-nineCentre[1],p[0]-nineCentre[0]);
    const start=angle(a),end=angle(b);
    const delta=Math.atan2(Math.sin(end-start),Math.cos(end-start));
    const finish=[nineCentre[0]+circleRadius*Math.cos(start+delta*progress),nineCentre[1]+circleRadius*Math.sin(start+delta*progress)];
    return '<path d="M'+a.join(' ')+' A'+circleRadius+' '+circleRadius+' 0 0 '+(delta>0?1:0)+' '+finish.join(' ')+'" fill="none" stroke="'+color+'" stroke-width="3"/>';
  }
  const [nA,nB,nC,nD,nE,nF,nG,nH,nJ]=[nineA,nineB,nineC,nineD,nineE,nineF,nineG,nineH,nineJ].map(nineProject);
  function nineBase(){
    const directions=[[0,-10],[-10,13],[10,13],[4,17],[14,2],[-15,-1],[-15,-7],[14,-12],[-15,-5]];
    return circle(nineCentre,circleRadius,C.line)+segment(nA,nB)+segment(nB,nC)+segment(nC,nA)+
      segment(nD,nE)+segment(nE,nF)+segment(nF,nD)+
      [nA,nB,nC,nD,nE,nF,nG,nH,nJ].map((p,i)=>dot(...p,2.8)+
        text(p[0]+directions[i][0],p[1]+directions[i][1],'ABCDEFGHJ'[i],{size:15})).join('');
  }
  function ninePoints(step,t,locale){
    const [points,inscribed,diameter,total]=arcLabels[locale];
    const art=nineBase();
    if(step===1){
      return mark('ninepoint-altitude-feet',art+pen(nA,nG,C.teal,part(t,0,.44))+
        pen(nB,nH,C.teal,part(t,.2,.64))+pen(nC,nJ,C.teal,part(t,.41,1))+
        label(365,44,points)+text(365,104,'D, E, F',{size:21})+text(365,171,'G, H, J',{size:21}));
    }
    if(step===2){
      return mark('ninepoint-two-72-arcs',art+nineArc(nD,nE,part(t,0,.67),C.teal)+
        nineArc(nF,nG,part(t,.18,.83),C.blue)+pen(nF,nE,C.teal,part(t,0,.44))+
        pen(nF,nD,C.teal,part(t,0,.44))+label(362,48,inscribed)+
        formula(363,109,['⌒DE = 2 × 36° = 72°'],part(t,0,.59),20)+
        formula(363,187,['⌒FG = 2 × 36° = 72°'],part(t,.53,1),20));
    }
    if(step===3){
      const auxiliary='<path d="M'+nB.join(' ')+' A102.5 102.5 0 0 1 '+nC.join(' ')+'" fill="none" stroke="'+C.blue+'" stroke-width="1.65"/>';
      return mark('ninepoint-auxiliary-circle',art+auxiliary+pen(nD,nH,C.teal,part(t,0,.52))+
        pen(nD,nJ,C.teal,part(t,.25,.67))+nineArc(nJ,nH,part(t,.52,.97),C.gold)+label(363,46,diameter)+
        formula(363,105,['∠JDH = 180°−60°−108°'],part(t,0,.53),18)+
        formula(363,158,['= 12°'],part(t,.39,.72),23)+
        formula(363,216,['⌒HJ = 24°'],part(t,.65,1),22));
    }
    return mark('ninepoint-weighted-arcs',art+nineArc(nD,nE,1,C.teal)+nineArc(nF,nG,1,C.blue)+nineArc(nJ,nH,1,C.gold)+
      label(362,52,total)+formula(362,122,['72 + 2×24 + 3×72'],part(t,0,.67),23)+
      formula(362,198,['= 336'],part(t,.62,1),25));
  }


  const rectCircleLabels=[
    ['두 원의 중심과 접점','넓이가 같은 두 삼각형','직사각형의 두 변','직사각형의 넓이'],
    ['Centres and point of tangency','Triangles of equal area','Sides of the rectangle','Area of the rectangle'],
    ['两圆的圆心与切点','面积相等的两个三角形','长方形的两条边','长方形面积']
  ];
  const smallB=6/Math.sqrt(5),smallA=2*smallB;
  const plane=([x,y])=>[121+5.5*x,128-5.5*y];
  const [largeO,smallO,pointB,pointC,pointD,pointE,pointF,pointG,pointH]=
    [[0,0],[9,0],[15,0],[-15,0],[9,12],[9+smallA,-smallB],[9+smallA,smallB],
     [9-smallA,smallB],[9-smallA,-smallB]].map(plane);
  const pointLabel=(p,n,dx,dy)=>dot(...p,2.7)+text(p[0]+dx,p[1]+dy,n,{size:15});
  function rectangleInCircle(step,t,locale){
    const [centres,same,sides,area]=rectCircleLabels[locale];
    const base=circle(largeO,82.5,C.line)+circle(smallO,33,C.teal)+segment(pointB,pointC)+segment(smallO,pointD)+
      pointLabel(largeO,'O',-10,15)+pointLabel(smallO,'A',-9,-7)+pointLabel(pointB,'B',13,4)+
      pointLabel(pointC,'C',-11,5)+pointLabel(pointD,'D',10,-8)+
      rect(pointG[0],pointG[1],pointF[0]-pointG[0],pointH[1]-pointG[1],{stroke:C.ink,fill:'none'})+
      pointLabel(pointF,'F',7,-9)+pointLabel(pointG,'G',-9,-9)+pointLabel(pointH,'H',-9,16)+pointLabel(pointE,'E',8,17);
    if(step===1){
      return mark('circle-rectangle-coordinates',base+label(357,45,centres)+
        text(357,94,'A (9,0)   B (15,0)',{size:19})+
        text(357,133,'C (−15,0)   D (9,12)',{size:17})+
        formula(357,208,['a² + b² = 36'],t,23));
    }
    if(step===2){
      const shade=(points,fill)=>'<polygon points="'+points.map(p=>p.join(',')).join(' ')+'" fill="'+fill+'"/>';
      return mark('circle-rectangle-equal-triangles',shade([pointD,pointF,pointG],C.light)+
        shade([pointC,pointG,pointH],'#dbe8fa')+base+segment(pointD,plane([9,smallB]),C.teal,2.2)+
        segment(pointC,plane([9-smallA,0]),C.blue,2.2)+label(357,42,same)+
        formula(357,104,['a(12−b)'],part(t,0,.5),23)+
        formula(357,178,['= b(24−a)'],part(t,.48,1),23));
    }
    if(step===3){
      return mark('circle-rectangle-side-ratio',base+label(356,43,sides)+formula(356,97,['12a = 24b'],part(t,0,.42),23)+
        formula(356,147,['a = 2b'],part(t,.35,.73),23)+formula(356,213,['5b² = 36'],part(t,.65,1),23));
    }
    return mark('circle-rectangle-area',base+label(357,44,area)+
      formula(357,113,['(2a)(2b) = 8b² = ',['288','5']],part(t,0,.62),19)+
      formula(357,202,['288 + 5 = 293'],part(t,.53,1),24));
  }

  const subsetsLabels=[
    ['2025의 약수','두 지수의 최댓값','빼고 다시 더하기','최소공배수가 2025인 확률'],
    ['Divisors of 2025','Largest exponents','Subtract, then add the overlap','Probability that the LCM is 2025'],
    ['2025 的因数','两个指数的最大值','减去再加回重叠','最小公倍数为 2025 的概率']
  ];
  function divisorTable(mode){
    return Array.from({length:15},(_,i)=>{
      const a=Math.floor(i/3),b=i%3;
      const active=mode===1?a===4||b===2:mode===2?a<4&&b<2:false;
      return box(46+59*b,60+33*a,59,33,String(3**a*5**b),active);
    }).join('');
  }
  function subsets(step,t,locale){
    const [divisors,largest,overlap,probability]=subsetsLabels[locale];
    if(step===1){
      return mark('lcm-divisor-grid',divisorTable(0)+label(134,38,divisors)+
        formula(357,96,['2025 = 3⁴ × 5²'],part(t,0,.57),23)+formula(357,183,['5 × 3 = 15'],part(t,.52,1),24));
    }
    if(step===2){
      return mark('lcm-extreme-exponents',divisorTable(1)+label(359,47,largest)+
        formula(359,110,['3⁴ = 81'],part(t,0,.53),23)+formula(359,177,['5² = 25'],part(t,.49,1),23));
    }
    if(step===3){
      return mark('lcm-inclusion-exclusion',divisorTable(2)+label(358,46,overlap)+
        formula(358,118,['2¹⁵ − 2¹² − 2¹⁰ + 2⁸'],part(t,0,.8),21));
    }
    return mark('lcm-probability',label(250,43,probability)+
      formula(250,111,[['128 − 16 − 4 + 1','128'],' = ',['109','128']],part(t,0,.65),23)+
      formula(250,202,['109 + 128 = 237'],part(t,.57,1),25));
  }

  const coinLabels=[
    ['두 가지 동전 구성','25센트를 더하면','동전 개수가 더 줄어드는 나머지','가장 적게 쓰는 금액의 수'],
    ['Two coin collections','Adding 25 cents','Remainders with fewer coins','Amounts where greedy is optimal'],
    ['两种用硬币的方法','再加 25 分','能够少用硬币的余数','贪心法最优的金额数']
  ];
  function coins(step,t,locale){
    const [groups,adding,remainders,total]=coinLabels[locale];
    if(step===1){
      const rows=[['25¢','10¢','1¢','#'],['1','1','7','9'],['0','4','2','6']];
      return mark('coins-two-methods',label(250,44,groups)+rows.map((row,i)=>row.map((n,j)=>
        box(62+j*94,67+i*45,94,45,n,i===2)).join('')).join('')+
        formula(250,230,['42¢'],t,24));
    }
    if(step===2){
      return mark('coins-remainder-change',label(250,33,adding)+
        box(42,56,201,45,'r mod 10 ≤ 4')+box(258,56,201,45,'r mod 10 ≥ 5',true)+
        formula(142,142,['−1 + 2 + 5 = 6'],part(t,0,.58),22)+
        formula(359,142,['−1 + 3 − 5 = −3'],part(t,.37,1),22));
    }
    if(step===3){
      return mark('coins-failing-remainders',label(250,33,remainders)+
        Array.from({length:25},(_,n)=>box(75+(n%5)*70,58+Math.floor(n/5)*32,70,32,String(n),
          n>=5&&n<=9||n>=15&&n<=19)).join('')+
        formula(250,241,['N ≥ 25'],t,19));
    }
    return mark('coins-success-total',label(250,45,total)+
      formula(250,100,['10 × 40 − 10 = 390'],part(t,0,.57),24)+
      formula(250,190,['1000 − 390 = 610'],part(t,.5,1),26));
  }

  const oscillationLabels=[
    ['다섯 주기에서 만나는 높이','영점의 개수','스쳐 가는 점과 가로지르는 점','영점과 접점의 합'],
    ['Levels crossed in five periods','How many zeros','Touching and crossing the axis','Zeros plus tangencies'],
    ['五个周期经过的高度','零点个数','相切与穿过横轴','零点数与相切点数之和']
  ];
  function sampledCurve(width,sample){
    const samples=Array.from({length:width+1},(_,i)=>sample(i/width));
    return samples.slice(1).map((p,i)=>segment(samples[i],p,C.teal,1.65)).join('');
  }
  function sines(step,t,locale){
    const [levels,zeroes,comparison,answer]=oscillationLabels[locale];
    if(step===1){
      const curve=sampledCurve(260,f=>[37+423*f,133-48*Math.sin(10*Math.PI*f)]);
      return mark('sine-five-periods',label(250,38,levels)+
        [1,0,-1].map(n=>line(35,133-48*n,468,133-48*n,{color:C.line,dash:n?'5 4':undefined})).join('')+
        curve+text(37,199,'0',{size:15})+text(463,199,'10π',{size:15})+
        formula(250,232,['sin(5x) = ',['k','7']],t,20));
    }
    if(step===2){
      const rows=[['k','0','±1, …, ±6','±7'],[zeroes,'9','120','10']];
      return mark('sine-zeros-count',rows.map((row,i)=>row.map((n,j)=>box(38+j*106,74+i*43,106,43,n,i===1&&j>0)).join('')).join('')+
        formula(250,216,['9 + 120 + 10 = 139'],t,25));
    }
    if(step===3){
      const build=(centre,zero,span,yScale)=>segment([centre-90,144],[centre+90,144])+segment([centre,69],[centre,218])+
        sampledCurve(100,f=>[centre-90+180*f,144-yScale*Math.sin(7*Math.PI*Math.sin(5*(zero+span*(2*f-1))))])+
        dot(centre,144,3,{fill:C.blue});
      return mark('sine-touch-or-cross',label(250,34,comparison)+build(133,Math.PI/10,.07,63)+build(369,Math.PI/5,.014,55)+
        text(133,233,'|k| = 7',{size:16})+text(369,233,'|k| < 7',{size:16}));
    }
    return mark('sine-zeros-plus-tangencies',label(250,55,answer)+formula(250,154,['139 + 10 = 149'],t,26));
  }

  const seatLabels=[
    ['한 자리 또는 두 자리','빈 의자 사이의 아홉 칸','묶음 개수별로 세기','1000으로 나눈 나머지'],
    ['Singles or pairs','Nine gaps around empty chairs','Count by number of blocks','Remainder modulo 1000'],
    ['单人块或双人块','空椅周围的九个空档','按连续块数分类','除以 1000 的余数']
  ];
  const seatPattern=[0,1,1,0,1,0,1,1,0,1,1,0,1,0,0,0];
  function chairs(step,t,locale){
    const [blocks,gaps,count,result]=seatLabels[locale];
    const seatRow=seatPattern.map((n,i)=>rect(26+i*28,83,24,36,{fill:n?C.light:C.paper,stroke:C.line})+
      (n?dot(38+i*28,101,5,{fill:C.teal}):'')).join('');
    if(step===1){
      return mark('chairs-occupied-blocks',label(250,42,blocks)+seatRow+
        formula(250,211,['4 ≤ m ≤ 8'],t,25));
    }
    if(step===2){
      return mark('chairs-nine-gaps',label(250,42,gaps)+
        Array.from({length:17},(_,i)=>rect(43+i*24,90,i%2?20:18,36,{fill:i%2?C.paper:C.light,stroke:C.line})).join('')+
        formula(250,209,['C(m,8−m) × C(9,m)'],t,25));
    }
    const rows=[['m','4','5','6','7','8'],['C(m,8−m)','1','10','15','7','1'],['C(9,m)','126','126','84','36','9']];
    if(step===3){
      return mark('chairs-case-table',label(250,34,count)+rows.map((row,i)=>row.map((n,j)=>
        box(43+69*j,56+i*43,69,43,n,i>0&&j>0)).join('')).join('')+
        formula(250,222,['126 + 1260 + 1260 + 252 + 9'],t,21));
    }
    return mark('chairs-final-remainder',label(250,51,result)+formula(250,156,['2907 ≡ 907 (mod 1000)'],t,24));
  }

  const matchingLabels=[
    ['같은 간격의 현','짝수 순환의 두 가지 선택','홀수 순환과 지름','전체 경우의 수'],
    ['Chords with the same step','Two choices on an even cycle','Odd cycle and diameters','Total matchings'],
    ['步长相同的弦','偶数环的两种选法','奇数环与直径','配对总数']
  ];
  const ringPoint=(i,x,y,r)=>[x+r*Math.sin(i*Math.PI/12),y-r*Math.cos(i*Math.PI/12)];
  function orbitRing(x,y,r,k,pairs,t){
    const orbit=Array.from({length:24},(_,i)=>ringPoint(i,x,y,r));
    const outline=orbit.map((p,i)=>segment(p,orbit[(i+1)%24])).join('');
    const chords=pairs.map(([i,j],n)=>pen(orbit[i],orbit[j],n%2?C.blue:C.teal,part(t,n*.05,.65+n*.05))).join('');
    const start=orbit[0],end=orbit[k];
    return outline+chords+orbit.map((p,i)=>dot(...p,i===0||i===k?3:1.8,{fill:i===0||i===k?C.ink:C.muted})).join('')+
      text(start[0],start[1]-9,'0',{size:14})+
      text(end[0]+12,end[1]+7,String(k),{size:14});
  }
  function equalChords(step,t,locale){
    const [same,pair,odd,total]=matchingLabels[locale];
    if(step===1){
      return mark('matching-common-chord-step',label(135,26,same)+orbitRing(134,137,73,3,[[0,3],[6,9],[12,15],[18,21]],t)+
        formula(361,86,['i ↔ i ± k'],part(t,0,.63),23)+formula(361,159,['1 ≤ k ≤ 12'],part(t,.51,1),23));
    }
    if(step===2){
      return mark('matching-alternate-square',label(250,26,pair)+
        orbitRing(119,116,55,6,[[0,6],[12,18]],t)+orbitRing(370,116,55,6,[[0,18],[6,12]],t)+
        formula(250,217,['d = 6     24 ÷ d = 4     2⁶ = 64'],t,21));
    }
    if(step===3){
      return mark('matching-odd-or-diameter',label(250,27,odd)+
        orbitRing(116,118,53,8,[[0,8],[8,16],[16,0]],t)+
        orbitRing(366,118,53,12,Array.from({length:12},(_,i)=>[i,i+12]),t)+
        formula(116,218,['k = 8  ⇒  0'],t,21)+formula(366,218,['k = 12  ⇒  1'],t,21));
    }
    const cases=[['k','1,5,7,11','2,10','3,9','4','6','8','12'],['N','4×2','2×4','2×8','16','64','0','1']];
    const widths=[38,77,55,55,53,53,53,53];
    return mark('matching-sum-of-steps',label(250,37,total)+cases.map((row,i)=>{
      let x=31;
      return row.map((value,j)=>{
        const cell=box(x,65+i*45,widths[j],45,value,i===1);
        x+=widths[j];
        return cell;
      }).join('');
    }).join('')+formula(250,210,['8 + 8 + 16 + 16 + 64 + 1 = 113'],t,22));
  }

  const fanLabels=[
    ['넓이가 같은 아홉 삼각형','번갈아 나오는 두 길이','바깥쪽 아홉 변과 양 끝','구하는 두 변의 길이 합'],
    ['Nine triangles of equal area','Two alternating lengths','Nine edges and the two ends','Sum of the two end lengths'],
    ['九个等面积三角形','交替出现的两种长度','九条外边与首尾两边','首尾两条边的长度和']
  ];
  const fanSum=(9*Math.sqrt(5)-1)/4;
  const fanDelta=Math.sqrt(fanSum*fanSum-104/5);
  const fanLengths=[(fanSum+fanDelta)/2,(fanSum-fanDelta)/2];
  const fanCenter=[124,133],fanAngle=Math.atan2(5,12);
  const fanEnds=Array.from({length:10},(_,i)=>{
    const angle=(i-4.5)*fanAngle,r=fanLengths[i%2]*26;
    return [fanCenter[0]+r*Math.cos(angle),fanCenter[1]-r*Math.sin(angle)];
  });
  function shadedPolygon(points,fill,opacity=.16){
    return '<polygon points="'+points.map(p=>p.join(',')).join(' ')+'" fill="'+fill+'" fill-opacity="'+opacity+'"/>';
  }
  function fanPicture(step,t){
    const fill=step===1?shadedPolygon([fanCenter,fanEnds[0],fanEnds[1]],C.teal,.27):'';
    return fill+fanEnds.map((p,i)=>{
      const boundary=i<9?segment(p,fanEnds[i+1],step===3?C.blue:C.ink,step===3?2.7:1.5):'';
      const key=i===0||i===9;
      const active=step===2||key;
      const ray=active?pen(fanCenter,p,i%2?C.blue:C.teal,part(t,i*.027,.58+i*.027)):segment(fanCenter,p,C.line);
      const name=i===0?'A₂':i===1&&(step===1||step===2)?'A₃':i===9?'A₁₁':'';
      const y=p[1]+(i===0?15:i===1?34:-6);
      return boundary+ray+dot(...p,2.4,{fill:C.ink})+
        (name?text(p[0]+(i===0||i===9?-15:11),y,name,{size:15}):'');
    }).join('')+dot(...fanCenter,3,{fill:C.ink})+text(105,137,'A₁',{size:16});
  }
  function equalAreaFan(step,t,locale){
    const headings=fanLabels[locale], base=fanPicture(step,t), title=label(250,28,headings[step-1]);
    if(step===1)return mark('fan-nine-equal-areas',title+base+
      formula(357,92,['sin θ = ',['5','13']],part(t,0,.55),22)+
      formula(357,167,[['1','2'],' rᵢ rᵢ₊₁ · ',['5','13'],' = 1'],part(t,.47,1),20));
    if(step===2)return mark('fan-alternating-radii',title+base+
      formula(354,100,['a, b, a, b, …'],part(t,0,.55),24)+
      formula(354,183,['ab = ',['26','5']],part(t,.51,1),23));
    if(step===3)return mark('fan-perimeter-equation',title+base+
      formula(355,79,['u = a + b'],part(t,0,.37),23)+
      formula(355,132,['s² = u² − 20'],part(t,.34,.66),23)+
      formula(355,186,['9s + u = 20'],part(t,.58,1),23));
    return mark('fan-exact-root',title+base+
      formula(354,70,['4u² + 2u − 101 = 0'],part(t,0,.39),19)+
      formula(354,136,['u = ',['9√5 − 1','4']],part(t,.34,.75),23)+
      formula(354,206,['9 + 5 + 1 + 4 = 19'],part(t,.63,1),20));
  }

  const recurrenceLabels=[
    ['새 수열로 바꾸기','분모를 제곱하기','기약분수로 되돌리기','지수를 100으로 나눈 나머지','두 나머지를 합치기'],
    ['Change to a new sequence','Square the denominator','Recover the reduced fraction','Reduce the exponent modulo 100','Combine the remainders'],
    ['作代换得到新数列','分母逐项平方','还原成最简分数','求指数除以 100 的余数','合并两个余数']
  ];
  function reducedRecurrence(step,t,locale){
    const title=label(250,32,recurrenceLabels[locale][step-1]);
    if(step===1)return mark('recurrence-rational-substitution',title+
      formula(250,89,['yₖ = ',['2xₖ − 1','xₖ + 1']],part(t,0,.48),24)+
      formula(250,151,['yₖ₊₁ = yₖ(yₖ − 1)'],part(t,.4,.8),23)+
      formula(250,217,['y₁ = ',['13','12']],part(t,.71,1),22));
    if(step===2){
      const rows=[['k','1','2','3','4'],['dₖ','12','12²','12⁴','12⁸']];
      return mark('recurrence-denominator-squares',title+rows.map((row,i)=>row.map((value,j)=>
        box(67+j*73,57+i*42,73,42,value,i===1)).join('')).join('')+
        formula(250,178,['cₖ₊₁ = cₖ(cₖ − dₖ)'],part(t,0,.59),22)+
        formula(250,227,['gcd(cₖ,dₖ) = 1'],part(t,.55,1),21));
    }
    if(step===3)return mark('recurrence-reduced-inverse',title+
      formula(250,86,['xₖ = ',['d + c','2d − c']],part(t,0,.59),25)+
      formula(250,150,['(d + c) + (2d − c) = 3d'],part(t,.35,.74),22)+
      formula(250,211,['2(d + c) − (2d − c) = 3c'],part(t,.66,1),21));
    if(step===4){
      const rows=[['n','4','25','100'],['e mod n','0','16','16']];
      return mark('recurrence-exponent-remainder',title+rows.map((row,i)=>row.map((value,j)=>
        box(71+j*89,53+i*40,89,40,value,i===1)).join('')).join('')+
        formula(250,172,['e = 2²⁰²⁴'],part(t,0,.55),23)+
        formula(250,223,['2²⁰ ≡ 1 (mod 25)'],part(t,.53,1),22));
    }
    return mark('recurrence-final-remainder',title+formula(250,79,['d ≡ 0 (mod 8),  d ≡ 41 (mod 125)'],part(t,0,.40),18)+
      formula(250,139,['d ≡ 416 (mod 1000)'],part(t,.34,.71),22)+
      formula(250,205,['m + n ≡ 3 × 416 ≡ 248'],part(t,.61,1),24));
  }

  const rightLabels=[
    ['세 변이 14인 정삼각형','두 각의 합과 차','네 부분으로 나눈 넓이','남은 사각형의 넓이'],
    ['Equilateral triangle of side 14','Sum and difference of the angles','Four regions in the triangle','Area left for the quadrilateral'],
    ['边长为 14 的等边三角形','两角之和与差','分成四个区域','剩下的四边形面积']
  ];
  const rightAlpha=(Math.PI/6+Math.acos(55*Math.sqrt(3)/98))/2;
  const rightA=[55,225],rightPoint=(x,y)=>[rightA[0]+6.15*x,rightA[1]-6.15*y];
  const rightK=rightPoint(14*Math.cos(rightAlpha),14*Math.sin(rightAlpha));
  const rightL=rightPoint(14*Math.cos(rightAlpha+Math.PI/3),14*Math.sin(rightAlpha+Math.PI/3));
  const rightB=[2*rightK[0]-rightA[0],rightA[1]],rightC=[rightA[0],2*rightL[1]-rightA[1]];
  const rightRegions=[[rightA,rightB,rightK],[rightA,rightL,rightC],[rightA,rightK,rightL],[rightB,rightK,rightL,rightC]];
  function rightPicture(step,t){
    const regions=step===1?[2]:step===3?[0,1,2]:step===4?[3]:[];
    const fills=regions.map(i=>shadedPolygon(rightRegions[i],[C.blue,C.blue,C.gold,C.teal][i],.23)).join('');
    const outline=[rightA,rightB,rightC].map((point,i)=>segment(point,[rightB,rightC,rightA][i],C.ink,1.7)).join('');
    const inner=[[rightA,rightK],[rightK,rightL],[rightL,rightA],[rightB,rightK],[rightL,rightC]];
    return fills+outline+inner.map(([p,q],i)=>i<3&&step===1?pen(p,q,C.teal,t):segment(p,q,C.muted,1.6)).join('')+
      [[rightA,-12,11,'A'],[rightB,12,8,'B'],[rightC,1,-6,'C'],[rightK,0,15,'K'],[rightL,13,1,'L']].map(([p,dx,dy,n])=>
        dot(...p,2.6,{fill:C.ink})+text(p[0]+dx,p[1]+dy,n,{size:16})).join('');
  }
  function rightPartition(step,t,locale){
    const title=label(252,29,rightLabels[locale][step-1]), base=rightPicture(step,t);
    if(step===1)return mark('right-inner-equilateral',title+base+
      formula(354,85,['AK = AL = KL = 14'],part(t,0,.43),19)+
      formula(354,140,['AB = 28 cos α'],part(t,.35,.75),21)+
      formula(354,197,['AC = 28 cos β'],part(t,.64,1),21));
    if(step===2)return mark('right-angle-sum-difference',title+base+
      formula(354,75,['α + β = 30°'],part(t,0,.43),24)+
      formula(354,130,['cos²α + cos²β = ',['361','196']],part(t,.32,.72),19)+
      formula(354,198,['cos(α − β) = ',['55√3','98']],part(t,.61,1),20));
    if(step===3)return mark('right-area-partition',title+base+
      formula(364,77,['[ABC] = 208√3'],part(t,0,.46),20)+
      formula(364,134,['[ABK]+[ACL] = 55√3'],part(t,.30,.75),19)+
      formula(364,194,['[AKL] = 49√3'],part(t,.68,1),20));
    return mark('right-area-remainder',title+base+
      formula(354,109,['(208 − 55 − 49)√3'],part(t,0,.56),20)+
      formula(354,190,['= 104√3'],part(t,.48,1),25));
  }

  const minimumLabels=[
    ['최솟값이 되는 두 점','두 점이 중근인 사차식','세 계수 비교','인수분해와 세 양의 해','가능한 k의 합'],
    ['Two points with the same minimum','Quartic with two double roots','Compare three coefficients','Factor and solve for positive t','Sum of the possible k values'],
    ['在两点取得同一个最小值','有两个二重根的四次式','比较三个系数','因式分解并求正根','所有可能的 k 之和']
  ];
  const exampleRoots=[(55-Math.sqrt(1009))/2,(55+Math.sqrt(1009))/2];
  const minimumX=z=>42+(z-8)*6.65;
  function minimumPlot(t){
    const points=Array.from({length:129},(_,i)=>{
      const z=8+i*42/128;
      const height=8*(z*z-55*z+504)**2/z;
      return [minimumX(z),201-height*.00175];
    });
    const visible=points.slice(0,1+Math.ceil(t*(points.length-1)));
    const curve=visible.map((point,i)=>i>0&&point[1]>44&&visible[i-1][1]>44
      ?segment(visible[i-1],point,C.teal,2.7):'').join('');
    return segment([41,224],[328,224])+segment([42,224],[42,50])+
      line(40,201,325,201,{color:C.blue,width:1.5,dash:'5 4'})+text(28,205,'h',{size:15})+
      text(329,236,'z',{size:15})+text(35,47,'f(2z)',{size:15,anchor:'start'})+curve+
      exampleRoots.map((z,i)=>dot(minimumX(z),201,4,{fill:C.teal})+
        text(minimumX(z),220,i===0?'z₁':'z₂',{size:14})).join('');
  }
  function twoMinima(step,t,locale){
    const title=label(250,29,minimumLabels[locale][step-1]);
    if(step===1)return mark('minimum-two-contact-points',title+minimumPlot(t)+
      formula(403,88,['k = 32'],part(t,0,.44),22)+
      formula(403,137,['x = 2z'],part(t,.38,.69),21)+
      formula(403,186,['k = 2t²'],part(t,.65,1),21));
    if(step===2)return mark('minimum-square-of-quadratic',title+
      formula(250,80,['P(z) = ',['z','8'],' · (f(2z) − h)'],part(t,0,.55),23)+
      formula(250,144,['P(z) ≥ 0    (z > 0)'],part(t,.38,.76),22)+
      formula(250,214,['P(z) = (z² − Sz + Q)²'],part(t,.61,1),23));
    if(step===3)return mark('minimum-coefficient-comparison',title+
      formula(250,79,['2S = a² + b² + c² + t²'],part(t,0,.44),22)+
      formula(250,128,['Q = abct'],part(t,.32,.65),22)+
      formula(250,189,['(a²+t²−b²−c²)² = 4(at−bc)²'],part(t,.54,1),21));
    if(step===4)return mark('minimum-positive-parameter-values',title+
      formula(250,76,['[(t+a)²−(b+c)²]'],part(t,0,.39),23)+
      formula(250,126,['× [(t−a)²−(b−c)²] = 0'],part(t,.28,.68),22)+
      formula(250,201,['a = 3, b = 6, c = 7  ⇒  t = 2, 4, 10'],part(t,.59,1),18));
    return mark('minimum-three-case-sum',title+
      formula(250,96,['k = 2t²  ⇒  8, 32, 200'],part(t,0,.59),23)+
      formula(250,187,['8 + 32 + 200 = 240'],part(t,.49,1),25));
  }

  for(const [scene,stages] of [[triangleHeight,4],[divisibility,3],[colouring,3],[telescoping,3],[ninePoints,4],[rectangleInCircle,4],[subsets,4],[coins,4],[sines,4],[chairs,4],[equalChords,4],[equalAreaFan,4],[reducedRecurrence,5],
    [rightPartition,4],[twoMinima,5]]){
    scene.stepCount=stages;
    scene.viewBox='0 0 500 256';
  }
  triangleHeight.base=numberLine;
  ninePoints.base=nineBase;
  equalAreaFan.base=()=>fanPicture(0,1);
  rightPartition.base=()=>rightPicture(0,1);
  window.GFIELDProcessAIMEII2025=Object.freeze({1:triangleHeight,2:divisibility,3:colouring,4:telescoping,5:ninePoints,6:rectangleInCircle,7:subsets,8:coins,9:sines,10:chairs,
    11:equalChords,12:equalAreaFan,13:reducedRecurrence,14:rightPartition,15:twoMinima});
})();
