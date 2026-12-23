(() => {
  'use strict';
  const {C,text,line,rect,dot,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDInk2023;
  const label=(x,y,s)=>text(x,y,s,{size:17,color:C.muted});
  const formula=(x,y,parts,t,size=23)=>write(x,y,parts,t,{size,color:C.teal});
  const marker=(name,body)=>group(body,'data-mark="'+name+'"');
  const segment=(a,b,color=C.line,width=2)=>line(...a,...b,{color,width});
  const pen=(a,b,t,color=C.teal)=>segment(a,a.map((v,i)=>mix(v,b[i],t)),color,3);
  const table=(rows,{left=50,top=67,w=100,h=40,active=()=>false}={})=>
    rows.map((row,i)=>row.map((v,j)=>{
      const x=left+w*j,y=top+h*i,on=active(i,j);
      const content=Array.isArray(v)?formula(x+w/2,y+h/2,v,1,14):
        text(x+w/2,y+h/2+5,v,{size:16,color:on?C.teal:C.ink});
      return rect(x,y,w,h,{fill:on?C.light:C.paper,stroke:C.line})+content;
    }).join('')).join('');

  const appleLabels=[
    ['사과 수의 공차','여섯 수의 합','사과가 가장 많은 나무'],
    ['Common difference in the counts','Add the six counts','The tree with the most apples'],
    ['苹果数的公差','六个数的和','苹果最多的树']
  ];
  function apples(step,t,locale){
    const title=label(250,31,appleLabels[locale][step-1]);
    if(step===1)return marker('apples-six-counts',title+
      table([['a','a + d','a + 2d','a + 3d','a + 4d','a + 5d']],{left:30,w:73,active:(_,j)=>j===0||j===5})+
      formula(250,153,['a + 5d = 2a'],part(t,0,.55),26)+formula(250,219,['a = 5d'],part(t,.46,1),27));
    if(step===2)return marker('apples-pair-first-last',title+
      table([['5d','6d','7d','8d','9d','10d']],{left:30,w:73})+
      [[66.5,431.5,39],[139.5,358.5,31],[212.5,285.5,23]].map(([a,b,y],i)=>
        pen([a,107],[a,107+y],part(t,0,.44),i===1?C.blue:C.teal)+
        pen([a,107+y],[b,107+y],part(t,.27,.70),i===1?C.blue:C.teal)+
        pen([b,107+y],[b,107],part(t,.58,1),i===1?C.blue:C.teal)).join('')+
      formula(250,204,['3 × 15d = 990'],part(t,.45,.80),22)+formula(250,242,['d = 22'],part(t,.69,1),22));
    return marker('apples-maximum-count',title+
      table([['110','132','154','176','198','220']],{left:30,w:73,active:(_,j)=>j===5})+
      formula(250,192,['10d = 10 × 22 = 220'],t,27));
  }

  const palindromeLabels=[
    ['8진법에서 네 자리 회문수','10진법으로 바꾼 후보','가장 큰 공통 회문수'],
    ['Four-digit octal palindromes','Check the decimal values','The largest common palindrome'],
    ['四位的八进制回文数','换成十进制后逐一检查','最大的共同回文数']
  ];
  function octalPalindrome(step,t,locale){
    const title=label(250,31,palindromeLabels[locale][step-1]);
    if(step===1)return marker('palindrome-octal-place-values',title+
      table([['8³','8²','8¹','8⁰'],['1','b','b','1']],{left:58,w:96,active:(i,j)=>i===1&&(j===0||j===3)})+
      formula(250,206,['1bb1₈ = 513 + 72b'],t,26));
    if(step===2)return marker('palindrome-reject-descending',title+
      table([['b','6','5','4','3','2','1','0'],['N','945','873','801','729','657','585','513']],
        {left:38,w:53,active:(i,j)=>i===1&&j===6})+
      formula(250,208,['513 + 72 × 7 = 1017 > 1000'],t,22));
    return marker('palindrome-largest-match',title+
      table([['5','8','5'],['1','1','1','1']],{left:102,w:74,active:(i,j)=>i===0&&(j===0||j===2)})+
      formula(250,210,['585 = 1×512 + 1×64 + 1×8 + 1'],t,22));
  }

  const equalAngleLabels=[
    ['같은 크기의 각 세 개','두 삼각형의 사인비','삼각형 ABC의 넓이'],
    ['Three equal angles','Sine ratios in the two triangles','Area of triangle ABC'],
    ['三个相等的角','在两个三角形中比较正弦比','三角形 ABC 的面积']
  ];
  function angleTriangle(step,t,locale){
    const title=label(250,31,equalAngleLabels[locale][step-1]);
    const A=[57,218],B=[220,218],C1=[57,55],P=[122.2,185.4];
    const path=(x,y,r,low,high)=>{
      const a=[x+r*Math.cos(low),y+r*Math.sin(low)],b=[x+r*Math.cos(high),y+r*Math.sin(high)];
      return '<path d="M '+a.join(' ')+' A '+r+' '+r+' 0 0 1 '+b.join(' ')+'" fill="none" stroke="'+C.teal+'" stroke-width="2"/>';
    };
    const theta=Math.atan(.5);
    const art=segment(A,B,C.ink)+segment(B,C1,C.ink)+segment(C1,A,C.ink)+
      [A,B,C1].map(p=>pen(p,P,t)).join('')+
      [[A,'A',-13,13],[B,'B',12,12],[C1,'C',-11,-4],[P,'P',10,-8]].map(([p,n,x,y])=>
        dot(...p,2.6,{fill:C.ink})+text(p[0]+x,p[1]+y,n,{size:15})).join('')+
      path(...A,35,-theta,0)+path(...B,43,-3*Math.PI/4-theta,-3*Math.PI/4)+
      path(...C1,35,Math.PI/2-theta,Math.PI/2)+text(102,211,'θ',{size:14,color:C.teal})+
      text(175,195,'θ',{size:14,color:C.teal})+text(73,101,'θ',{size:14,color:C.teal});
    if(step===1)return marker('angles-three-equal',title+art+
      formula(357,82,['AB = AC = L'],part(t,0,.56),22)+
      formula(355,161,['∠APC = 90°'],part(t,.42,1),24));
    if(step===2)return marker('angles-two-sine-relations',title+art+
      formula(352,69,['L = ',['10','sin θ']],part(t,0,.43),22)+
      formula(353,141,[['10','sin(45°−θ)'],' = ',['L','sin 135°']],part(t,.31,.76),19)+
      formula(353,224,['tan θ = ',['1','2']],part(t,.65,1),23));
    return marker('angles-area-from-side',title+art+
      formula(354,78,['L² = 500'],part(t,0,.46),25)+
      formula(355,179,[['L²','2'],' = 250'],part(t,.36,1),25));
  }

  const systemLabels=[
    ['두 식을 빼서 인수분해','y가 4인 경우','x와 z가 같은 경우','서로 다른 x의 제곱합'],
    ['Subtract to factor','Case y equals 4','Case x equals z','Square the distinct values of x'],
    ['两式相减后因式分解','y 等于 4 的情形','x 等于 z 的情形','不同 x 值的平方和']
  ];
  function symmetricSystem(step,t,locale){
    const title=label(250,31,systemLabels[locale][step-1]);
    if(step===1)return marker('system-product-zero',title+
      formula(250,88,['xy + 4z = yz + 4x'],part(t,0,.49),24)+
      formula(250,187,['(y − 4)(x − z) = 0'],part(t,.44,1),27));
    if(step===2)return marker('system-branch-y-four',title+
      formula(250,85,['x + z = 15,   xz = 44'],part(t,0,.42),24)+
      formula(250,142,['(x − 4)(x − 11) = 0'],part(t,.31,.74),23)+
      formula(250,218,['x = 4, 11'],part(t,.60,1),24));
    if(step===3)return marker('system-branch-x-equals-z',title+
      formula(250,78,['y = ',['60','x'],' − 4'],part(t,0,.40),24)+
      formula(250,154,['(x − 4)(x − 6)(x + 10) = 0'],part(t,.29,.75),22)+
      formula(250,222,['x = −10, 4, 6'],part(t,.62,1),24));
    return marker('system-distinct-roots',title+
      table([['−10','4','6','11'],['100','16','36','121']],{left:50,w:100,active:i=>i===1})+
      formula(250,220,['100 + 16 + 36 + 121 = 273'],t,25));
  }

  const rationalLabels=[
    ['기약분수로 약분하기','최대공약수 네 가지','두 분수를 더하기'],
    ['Reduce to lowest terms','Four possible common divisors','Add the two fractions'],
    ['把分数约成最简分数','最大公因数的四种可能','把两个分数相加']
  ];
  function rationalSum(step,t,locale){
    const title=label(250,31,rationalLabels[locale][step-1]);
    if(step===1)return marker('rational-reduce-by-gcd',title+
      formula(250,75,['r = ',['a','b'],'    g = gcd(55,b)'],part(t,0,.47),23)+
      formula(250,145,['55r = ',['55a ÷ g','b ÷ g']],part(t,.33,.77),23)+
      formula(250,221,['(55−g)a = (g−1)b'],part(t,.65,1),24));
    if(step===2)return marker('rational-positive-cases',title+
      table([['g','1','5','11','55'],['','a=0','2b=25a','5b=22a','b=0'],['r','×',[['2','25']],[['5','22']],'×']],
        {left:39,w:84,active:(i,j)=>i>0&&(j===2||j===3)})+
      formula(250,221,['gcd(a,b) = 1'],t,23));
    return marker('rational-sum-final',title+
      formula(250,96,[['2','25'],' + ',['5','22'],' = ',['169','550']],part(t,0,.56),27)+
      formula(250,197,['169 + 550 = 719'],part(t,.43,1),27));
  }

  const midpointLabels=[
    ['빠진 정사각형에 놓이는 중점','서로 다른 두 칸에서 점을 고르기','두 좌표의 조건을 동시에 만족','중점이 영역에 남을 확률'],
    ['A midpoint in the missing square','Choose points from two squares','Both coordinate sums must exceed 2','Probability the midpoint stays inside'],
    ['落在缺角正方形内的中点','从两个不同方格选点','两个坐标同时满足条件','中点留在区域内的概率']
  ];
  function ellGrid(t){
    const side=75,x=54,y=64;
    const A=[x+side*.75,y+side*.35],B=[x+side*1.55,y+side*1.28];
    const M=[(A[0]+B[0])/2,(A[1]+B[1])/2];
    return [[0,0],[0,1],[1,1],[1,0]].map(([j,i])=>
      rect(x+j*side,y+i*side,side,side,{fill:i===0&&j===1?'#f4e6dc':i===j?C.light:C.paper,stroke:C.line})).join('')+
      pen(A,B,t)+dot(...A,4,{fill:C.blue})+dot(...B,4,{fill:C.blue})+dot(...M,4,{fill:C.gold})+
      text(A[0]-11,A[1]-7,'A',{size:15})+text(B[0]+10,B[1]+13,'B',{size:15})+text(M[0]+10,M[1]-9,'M',{size:15,color:C.gold});
  }
  function midpointProbability(step,t,locale){
    const title=label(250,31,midpointLabels[locale][step-1]);
    if(step===1)return marker('midpoint-missing-corner',title+ellGrid(t)+
      formula(351,93,['x(A) + x(B) > 2'],part(t,0,.56),22)+formula(352,188,['y(A) + y(B) > 2'],part(t,.43,1),22));
    if(step===2)return marker('midpoint-opposite-arms',title+ellGrid(1)+
      formula(352,129,['2 × ',['1','3'],' × ',['1','3'],' = ',['2','9']],t,23));
    if(step===3)return marker('midpoint-two-halves',title+
      [100,269].map((x,i)=>{
        const y=66,r=95;
        return rect(x,y,r,r,{fill:C.paper,stroke:C.line})+
          '<polygon points="'+x+','+y+' '+(x+r)+','+y+' '+(x+r)+','+(y+r)+'" fill="'+C.light+'"/>'+
          pen([x,y],[x+r,y+r],t)+text(x+r/2,185,i===0?'x':'y',{size:17});
      }).join('')+formula(250,224,[['2','9'],' × ',['1','2'],' × ',['1','2'],' = ',['1','18']],t,23));
    return marker('midpoint-complement',title+ellGrid(1)+
      formula(353,88,['1 − ',['1','18'],' = ',['17','18']],part(t,0,.56),23)+
      formula(353,187,['17 + 18 = 35'],part(t,.46,1),23));
  }

  const colourLabels=[
    ['직사각형의 두 대각선','마주 보는 꼭짓점 쌍 분류','쌍의 색에 따라 나누어 세기','조건을 만족하는 색칠의 수'],
    ['The two diagonals of a rectangle','Classify the opposite pairs','Count by the colours of the pairs','Colourings that meet the condition'],
    ['长方形的两条对角线','给相对的顶点对分类','按顶点对的颜色分类计数','符合条件的涂色数']
  ];
  function dodecagonPicture(t){
    const vertices=Array.from({length:12},(_,j)=>[128+80*Math.sin(j*Math.PI/6),139-80*Math.cos(j*Math.PI/6)]);
    const outline=vertices.map((p,i)=>segment(p,vertices[(i+1)%12],C.line,1.5)).join('');
    const chosen=[0,2,6,8];
    return outline+chosen.map((n,i)=>segment(vertices[n],vertices[chosen[(i+1)%4]],C.teal,2)).join('')+
      pen(vertices[0],vertices[6],t,C.blue)+pen(vertices[2],vertices[8],t,C.gold)+
      vertices.map((p,i)=>dot(...p,3.5,{fill:chosen.includes(i)?C.teal:C.muted})).join('');
  }
  function dodecagonColour(step,t,locale){
    const title=label(250,31,colourLabels[locale][step-1]);
    if(step===1)return marker('colours-rectangle-diameters',title+dodecagonPicture(t)+
      label(353,89,['지름 6개','Six diameters','六条直径'][locale])+
      formula(353,178,['C(6,2) = 15'],part(t,.47,1),24));
    if(step===2){
      const pairs=[[C.gold,C.gold],[C.blue,C.blue],[C.gold,C.blue],[C.blue,C.gold]];
      return marker('colours-solid-and-mixed',title+pairs.map(([a,b],i)=>{
        const x=70+i*119;
        return segment([x-18,125],[x+18,125],C.line)+dot(x-18,125,9,{fill:a})+dot(x+18,125,9,{fill:b});
      }).join('')+formula(250,211,['RR ≤ 1,    BB ≤ 1'],t,23));
    }
    if(step===3)return marker('colours-count-pair-types',title+
      table([['RR','0','1','0','1'],['BB','0','0','1','1'],['N','64','192','192','480']],
        {left:40,w:84,active:(i,j)=>i===2&&j>0}));
    return marker('colours-count-total',title+formula(250,95,['64 + 192 + 192 + 480'],part(t,0,.6),27)+
      formula(250,203,['= 928'],part(t,.49,1),32));
  }

  const unityLabels=[
    ['일곱 단위근을 한 원에 표시','곱셈의 순서를 바꾸기','β의 일곱제곱 정리','두 다항식 값으로 곱 계산'],
    ['The seven roots on the unit circle','Switch the order of multiplication','Reduce the seventh power of β','Evaluate the product at 1 and −1'],
    ['单位圆上的七个单位根','交换相乘的顺序','化简 β 的七次方','在 1 与 −1 处求出乘积']
  ];
  function unityProduct(step,t,locale){
    const title=label(250,31,unityLabels[locale][step-1]);
    if(step===1){
      const o=[125,138],r=74;
      const points=Array.from({length:7},(_,i)=>[o[0]+r*Math.cos(2*Math.PI*i/7),o[1]-r*Math.sin(2*Math.PI*i/7)]);
      return marker('seventh-roots-circle',title+dot(...o,r,{fill:'none',stroke:C.line})+
        points.map((p,i)=>pen(o,p,part(t,i/9,(i+2)/9))+dot(...p,3.5)+
        text(o[0]+(p[0]-o[0])*1.18,o[1]+(p[1]-o[1])*1.18+4,String(i),{size:13})).join('')+
        formula(353,99,['P(x) = x³ + x + 1'],part(t,0,.61),22)+
        formula(353,192,['P(ω⁰) ··· P(ω⁶)'],part(t,.48,1),23));
    }
    if(step===2)return marker('seventh-roots-reverse-product',title+
      formula(250,92,['P(x) = (x−β₁)(x−β₂)(x−β₃)'],part(t,0,.52),23)+
      formula(250,199,['∏(ωᵏ−β) = 1 − β⁷'],part(t,.44,1),25));
    if(step===3)return marker('seventh-roots-reduce-powers',title+
      formula(250,72,['β³ = −β − 1'],part(t,0,.42),24)+
      formula(250,141,['β⁷ = 2β² − 1'],part(t,.30,.75),25)+
      formula(250,222,['1 − β⁷ = 2(1 − β)(1 + β)'],part(t,.65,1),23));
    return marker('seventh-roots-evaluate-polynomial',title+
      formula(250,100,['2³ P(1) [−P(−1)]'],part(t,0,.55),25)+
      formula(250,193,['8 × 3 × 1 = 24'],part(t,.46,1),28));
  }

  const trapezoidLabels=[
    ['접점에서 현의 가운데로','같은 쪽이면 생기는 모순','점의 멱으로 높이 구하기','사다리꼴의 넓이'],
    ['The tangencies and chord midpoints','Why X and Y cannot lie on one side','Use power of a point to find height','Area of the trapezoid'],
    ['切点与弦的中点','同侧的假设为什么矛盾','用点幂求高','梯形的面积']
  ];
  function tangentArt(step,t){
    const h=Math.sqrt(15),r1=20/h,r2=32/h;
    const at=([x,y])=>[135+7*x,151-7*y];
    const [X,P,Y,A,M,B,Q,ap,bp]=[[-10,0],[0,0],[14,0],[-5,h],[1,h],[7,h],[-1.25,-1.25*h],[-5,0],[7,0]].map(at);
    const circles=dot(...at([-5,h-r1]),r1*7,{fill:'none',stroke:C.line})+
      dot(...at([7,h-r2]),r2*7,{fill:'none',stroke:C.line});
    const base=segment(X,Y,C.ink)+segment(A,B,C.ink);
    const colour=step===3?pen(M,Q,t)+segment(M,at([1,0]),C.blue,1.6):'';
    const area=step===4?'<polygon points="'+[X,A,B,Y].map(p=>p.join(',')).join(' ')+'" fill="'+C.light+'"/>':'';
    return circles+area+base+segment(A,X)+segment(B,Y)+
      line(...A,...ap,{color:C.teal,dash:'4 3',width:1.7})+line(...B,...bp,{color:C.teal,dash:'4 3',width:1.7})+colour+
      [[X,'X',-8,15],[P,'P',-7,15],[Y,'Y',9,14],[A,'A',-11,-8],[M,'M',0,-8],[B,'B',10,-8],[Q,'Q',-10,14]]
        .filter((_,i)=>i!==6||step===3).map(([p,name,x,y])=>dot(...p,3)+text(p[0]+x,p[1]+y,name,{size:14})).join('')+
      (step===1?dot(...ap,2.8)+dot(...bp,2.8)+text(ap[0],ap[1]+15,'A′',{size:14})+text(bp[0],bp[1]+15,'B′',{size:14}):'');
  }
  function commonTangent(step,t,locale){
    const title=label(250,31,trapezoidLabels[locale][step-1]);
    if(step===1)return marker('trapezoid-chord-midpoints',title+tangentArt(step,t)+
      formula(358,82,['PX = 10,  PY = 14'],part(t,0,.46),21)+
      formula(356,144,['PA′ = 5,  PB′ = 7'],part(t,.31,.76),21)+
      formula(356,218,['MA = MB'],part(t,.63,1),23));
    if(step===2)return marker('trapezoid-same-side-impossible',title+
      segment([69,99],[420,99],C.line)+[[69,'P'],[306,'A′'],[354,'M′'],[402,'B′']].map(([x,n])=>
        dot(x,99,3)+text(x,126,n,{size:15})).join('')+
      formula(250,62,['|PA′ − PB′| = 2  ⇒  MA = 1'],part(t,0,.48),21)+
      formula(250,184,['MP ≥ 6'],part(t,.32,.70),24)+
      formula(250,232,['1 = MP(MP + 5) ≥ 6 × 11'],part(t,.57,1),21));
    if(step===3)return marker('trapezoid-power-height',title+tangentArt(step,t)+
      formula(355,72,['36 = MP(MP + 5)'],part(t,0,.44),21)+
      formula(355,131,['MP = 4'],part(t,.31,.74),23)+
      formula(356,203,['h² = 4² − 1² = 15'],part(t,.62,1),22));
    return marker('trapezoid-area-result',title+tangentArt(step,1)+
      formula(357,82,['XY = 24,  AB = 12'],part(t,0,.42),21)+
      formula(356,150,[['24 + 12','2'],' × √15 = 18√15'],part(t,.33,.76),21)+
      formula(357,222,['18 + 15 = 33'],part(t,.64,1),23));
  }

  const gridLabels=[
    ['나머지가 다른 이웃 칸','다음 열의 위아래 정하기','세 종류의 열을 두 번씩','소인수 지수로 약수 세기'],
    ['Adjacent cells have distinct residues','Orient the next column','Two copies of each column type','Count divisors from prime exponents'],
    ['相邻方格的余数不同','确定下一列的上下顺序','每种列型各出现两次','用质因数指数数因数']
  ];
  function residueGrid(step,t,locale){
    const title=label(250,31,gridLabels[locale][step-1]);
    if(step===1)return marker('residues-grid-example',title+
      table([['0','1','2','0','1','2'],['1','2','0','1','2','0']],
        {left:47,w:68,active:(i,j)=>Number((i+j)%3)===0})+
      formula(250,220,['0, 1, 2  ⇒  4, 4, 4'],t,24));
    if(step===2)return marker('residues-orient-next-column',title+
      table([['0'],['1']],{left:54,top:69,w:52,h:43,active:()=>true})+
      formula(150,122,['→'],t,28)+
      [0,1,2].map((n)=>table([[['1','2','1'][n]],[['0','0','2'][n]]],{left:201+n*83,top:69,w:55,h:43})).join('')+
      formula(251,224,['{0,1},   {0,2},   {1,2}'],t,24));
    if(step===3)return marker('residues-order-column-types',title+
      table([['{0,1}','{0,2}','{1,2}'],['2','2','2']],{left:62,w:126,active:i=>i===1})+
      formula(250,217,['K = 2 × ',['6!','2! · 2! · 2!'],' = 180'],t,23));
    return marker('residues-count-divisors',title+
      formula(250,73,['N = 180 × (4!)³'],part(t,0,.41),24)+
      formula(250,141,['N = 2¹¹ · 3⁵ · 5'],part(t,.31,.72),25)+
      formula(250,218,['12 × 6 × 2 = 144'],part(t,.62,1),27));
  }

  const familyLabels=[
    ['서로 여집합인 집합들','한 원소 집합이 있는 경우','두 원소 집합을 간선으로 보기','한 점에서 뻗는 간선 세기','조건을 만족하는 모음의 수'],
    ['Pairs of complementary sets','A family containing a singleton','Represent the two-sets as edges','Count edges with a common vertex','Count the intersecting families'],
    ['互为补集的集合对','包含单元素集合的情形','用一条边表示一个二元集','数出共用一个顶点的边组','相交集合族的总数']
  ];
  function fiveVertices(cx,cy,r,edges,t){
    const v=Array.from({length:5},(_,j)=>[cx+r*Math.sin(j*2*Math.PI/5),cy-r*Math.cos(j*2*Math.PI/5)]);
    return edges.map(([a,b],i)=>pen(v[a],v[b],part(t,i/8,(i+5)/8))).join('')+
      v.map((p,i)=>dot(...p,4)+text(p[0]+(p[0]-cx)*.25,p[1]+(p[1]-cy)*.28+4,String(i+1),{size:15})).join('');
  }
  function intersectingFamilies(step,t,locale){
    const title=label(250,31,familyLabels[locale][step-1]);
    if(step===1)return marker('family-complementary-pairs',title+
      table([['∅','{1}','{1,2}'],['{1,2,3,4,5}','{2,3,4,5}','{3,4,5}']],{left:47,w:135,active:i=>i===0})+
      formula(250,222,[['2⁵','2'],' = 16'],t,26));
    if(step===2)return marker('family-singleton-choice',title+
      table([['{1}','{1,2}','{1,3,4}','{1,2,3,4,5}']],{left:45,w:102,active:(_,j)=>j===0})+
      formula(250,190,['{1}  ⇒  1 ∈ X'],part(t,0,.57),24)+formula(250,235,['5'],part(t,.50,1),25));
    if(step===3)return marker('family-edges-triangle-or-star',title+
      fiveVertices(125,133,66,[[0,1],[0,2],[0,3],[0,4]],t)+
      fiveVertices(375,133,66,[[0,1],[0,4],[1,4]],t)+
      label(125,237,['한 점을 공유','One common vertex','共用一个顶点'][locale])+
      label(375,237,['삼각형','Triangle','三角形'][locale]));
    if(step===4)return marker('family-count-stars',title+fiveVertices(127,141,70,[[0,1],[0,2],[0,3],[0,4]],t)+
      formula(353,81,['C(5,2) = 10'],part(t,0,.43),22)+
      formula(353,146,['5(2⁴ − 1 − 4) = 55'],part(t,.32,.78),21)+
      formula(353,224,['10 + 55 = 65'],part(t,.66,1),24));
    return marker('family-total-count',title+
      formula(250,109,['1 + 10 + 65 = 76'],part(t,0,.55),25)+
      formula(250,207,['76 + 5 = 81'],part(t,.46,1),27));
  }

  const medianLabels=[
    ['좌표에 삼각형과 중점 놓기','할선 정리로 P의 위치 구하기','두 각의 탄젠트를 비교','AQ의 길이와 구하는 합'],
    ['Place the triangle and the midpoint','Use the secants to locate P','Compare the tangents of both angles','Find AQ and the requested sum'],
    ['放置三角形与中点','用割线定理求 P 的位置','比较两个角的正切','求 AQ 的长度及所求的和']
  ];
  function medianArt(step,t){
    const at=([x,y])=>[44+11.8*x,191-11.8*y];
    const [A,B,C1,M,P,S]=[[5,12],[0,0],[14,0],[7,0],[567/74,-147/37],[5+198/148,12-1188/148]].map(at);
    const circle=dot(...at([7,33/8]),65/8*11.8,{fill:'none',stroke:C.line});
    const decorate=(origin,p,q)=>{
      const angle=([x,y])=>Math.atan2(y-origin[1],x-origin[0]);
      const start=angle(p),delta=(angle(q)-start+3*Math.PI)%(2*Math.PI)-Math.PI,rad=27;
      const pos=v=>[origin[0]+rad*Math.cos(v),origin[1]+rad*Math.sin(v)];
      return '<path d="M '+pos(start).join(' ')+' A 27 27 0 0 '+(delta>0?1:0)+' '+pos(start+delta).join(' ')+'" fill="none" stroke="'+C.gold+'" stroke-width="2"/>';
    };
    const aids=step===3?segment(B,P,C.blue)+segment(C1,P,C.blue)+pen(B,S,t)+pen(C1,S,t)+decorate(B,P,S)+decorate(C1,P,S):
      step===4?pen(A,S,t):step===2?pen(A,P,t):'';
    return circle+segment(A,B,C.ink)+segment(B,C1,C.ink)+segment(C1,A,C.ink)+segment(A,M,C.teal)+aids+
      [[A,'A',-8,-8],[B,'B',-10,12],[C1,'C',12,13],[M,'M',-12,12],[P,'P',11,10],[S,'Q',10,-2]]
        .filter((_,i)=>i<4||i===4&&step>=2||i===5&&step>=3)
        .map(([p,n,x,y])=>dot(...p,3)+text(p[0]+x,p[1]+y,n,{size:15})).join('');
  }
  function medianSecants(step,t,locale){
    const title=label(250,31,medianLabels[locale][step-1]),art=medianArt(step,t);
    if(step===1)return marker('median-triangle-coordinates',title+art+
      formula(357,85,['A = (5, 12)'],part(t,0,.42),24)+
      formula(357,148,['M = (7, 0)'],part(t,.31,.76),24)+
      formula(357,218,['AM = 2√37'],part(t,.63,1),23));
    if(step===2)return marker('median-secant-power',title+art+
      formula(355,87,['MA · MP = 49'],part(t,0,.55),23)+
      formula(355,189,['MP = ',['49','2√37']],part(t,.47,1),24));
    if(step===3)return marker('median-equal-angle-tangents',title+art+
      formula(358,72,['Q = A + t(M − A)'],part(t,0,.40),20)+
      formula(355,139,[['394−296t','222t−33'],' = ',['1182−888t','370t+99']],part(t,.30,.76),16)+
      formula(358,221,['t = ',['99','148']],part(t,.63,1),22));
    return marker('median-final-length',title+art+
      formula(355,80,['AQ = ',['99','148'],' × 2√37'],part(t,0,.45),20)+
      formula(355,148,['= ',['99','√148']],part(t,.33,.78),23)+
      formula(355,223,['99 + 148 = 247'],part(t,.65,1),22));
  }

  const digitLabels=[
    ['삼각비 관계식 두 개','정수가 되는 지수','정수 수열의 점화식','일의 자리 세 개가 반복','가능한 지수의 개수'],
    ['Two identities for the trig ratios','Which exponents give integers?','A recurrence with integers','A three-digit cycle in the units','Count the allowed exponents'],
    ['三角比的两个等式','哪些指数对应整数','整数数列的递推式','个位数字每三项循环','符合条件的指数个数']
  ];
  function lastDigits(step,t,locale){
    const title=label(250,31,digitLabels[locale][step-1]);
    if(step===1)return marker('trig-powers-two-identities',title+
      formula(250,86,['s = sec A,   t = tan A'],part(t,0,.41),23)+
      formula(250,148,['st = 2,   s² − t² = 1'],part(t,.31,.74),23)+
      formula(250,224,['s² + t² = √17'],part(t,.62,1),24));
    if(step===2)return marker('trig-powers-integrality',title+
      formula(250,80,['wₘ = s²ᵐ + t²ᵐ'],part(t,0,.39),24)+
      formula(250,145,['wₘ₊₁ = √17 wₘ − 4wₘ₋₁'],part(t,.29,.74),23)+
      formula(250,220,['sⁿ + tⁿ ∈ ℤ  ⇔  4 | n'],part(t,.62,1),23));
    if(step===3)return marker('trig-powers-new-recurrence',title+
      formula(250,80,['xⱼ = s⁴ʲ + t⁴ʲ'],part(t,0,.39),24)+
      formula(250,151,['xⱼ₊₁ = 9xⱼ − 16xⱼ₋₁'],part(t,.30,.74),23)+
      formula(250,225,['x₀ = 2,   x₁ = 9'],part(t,.62,1),23));
    if(step===4)return marker('trig-powers-digit-cycle',title+
      table([['j','0','1','2','3','4','5'],['xⱼ','2','9','9','7','9','9']],
        {left:40,w:60,active:(i,j)=>i===1&&(j===2||j===3||j===5||j===6)})+
      formula(250,220,['9, 9, 7  →  9, 9, 7'],t,24));
    return marker('trig-powers-allowed-count',title+
      formula(250,86,['1 ≤ j ≤ ',['1000','4'],' = 250'],part(t,0,.54),23)+
      formula(250,197,['250 − 83 = 167'],part(t,.43,1),27));
  }

  const waterLabels=[
    ['꼭짓점의 높이로 모서리 구하기','물 위의 부분을 꼭짓점 D에서 보기','잘라내야 하는 작은 사면체','물의 부피'],
    ['Use the heights to find the edge','View the dry region from D','Remove the small outer tetrahedron','Volume of the water'],
    ['由顶点高度求棱长','从顶点 D 看水面以上的部分','去掉外面的小四面体','水的体积']
  ];
  function waterCube(step,t){
    const at=([x,y,z])=>[103+12*x-9*y+11*z,53+6*x+12*y+12*z];
    const vertices=[0,6].flatMap(x=>[0,6].flatMap(y=>[0,6].map(z=>[x,y,z])));
    const mesh=vertices.flatMap((v,i)=>vertices.slice(i+1).filter(w=>v.filter((a,j)=>a!==w[j]).length===1)
      .map(w=>segment(at(v),at(w),C.line,1.6))).join('');
    const D=[0,0,0],A=[6,6,6],B=[0,6,6],C1=[6,0,0],Y=[0,4.5,0],Z=[0,0,4.5],R=[9,0,0],U=[6,1.5,0],V=[6,0,1.5];
    const face=(pts,color)=>'<polygon points="'+pts.map(v=>at(v).join(',')).join(' ')+'" fill="'+color+'" fill-opacity=".25"/>';
    const trace=(pts,color)=>pts.map((v,i)=>pen(at(v),at(pts[(i+1)%pts.length]),t,color)).join('');
    const shape=step===1?trace([D,C1,A,B],C.teal):
      step===2?face([Y,Z,R],C.teal)+trace([Y,Z,R],C.teal):
      face([Y,Z,V,U],C.teal)+trace([Y,Z,V,U],C.teal)+
      (step===3?face([R,U,V],C.gold)+trace([R,U,V],C.gold):'');
    const tags=step===1?[[A,'A',12,11],[B,'B',-10,13],[C1,'C',8,-9],[D,'D',-10,-8]]:[[D,'D',-9,-9]];
    return mesh+shape+tags.map(([p,n,x,y])=>dot(...at(p),3)+text(at(p)[0]+x,at(p)[1]+y,n,{size:15})).join('');
  }
  function slicedCube(step,t,locale){
    const title=label(250,31,waterLabels[locale][step-1]),art=waterCube(step,t);
    if(step===1)return marker('water-cube-edge-by-projections',title+art+
      formula(360,84,['s² = 2² + 4² + 4²'],part(t,0,.43),22)+
      formula(358,143,['s = 6'],part(t,.34,.75),24)+
      formula(360,218,['h = ',['x+2y+2z','3']],part(t,.62,1),22));
    if(step===2)return marker('water-dry-tetrahedron',title+art+
      formula(361,92,['x′ + 2y′ + 2z′ ≤ 9'],part(t,0,.58),21)+
      formula(359,194,['V = ',['9 · 4.5 · 4.5','6'],' = ',['243','8']],part(t,.46,1),20));
    if(step===3)return marker('water-trim-outer-tip',title+art+
      formula(357,90,['x′ = 6'],part(t,0,.40),24)+
      formula(357,151,['(⅓)³ × ',['243','8'],' = ',['9','8']],part(t,.29,.73),20)+
      formula(356,223,[['243','8'],' − ',['9','8'],' = ',['117','4']],part(t,.60,1),22));
    return marker('water-volume-final',title+art+
      formula(358,92,['216 − ',['117','4'],' = ',['747','4']],part(t,0,.58),23)+
      formula(358,191,['747 + 4 = 751'],part(t,.47,1),22));
  }

  const inverseLabels=[
    ['23의 역원을 이진수로 보기','11자리 반복의 출발점','0인 자리 찾기','1부터 1000까지 세기'],
    ['Write the inverse of 23 in binary','Build the blocks of eleven digits','Find the positions with a zero','Count positions from 1 to 1000'],
    ['把 23 的逆元写成二进制','构造每 11 位重复的数','找出数字为 0 的位置','从 1 到 1000 计数']
  ];
  function inverseBits(step,t,locale){
    const title=label(250,31,inverseLabels[locale][step-1]);
    if(step===1)return marker('inverse-binary-lift',title+
      formula(250,83,['aₙ = 23bₙ'],part(t,0,.44),25)+
      formula(250,148,['23bₙ ≡ 1  (mod 2ⁿ)'],part(t,.33,.75),23)+
      formula(250,220,['bₙ₊₁ = bₙ   or   bₙ + 2ⁿ'],part(t,.62,1),23));
    if(step===2)return marker('inverse-eleven-digit-block',title+
      formula(250,82,['23 × 89 = 2¹¹ − 1'],part(t,0,.42),24)+
      formula(250,145,['Tₖ = 1 + 2¹¹ + ··· + 2¹¹⁽ᵏ⁻¹⁾'],part(t,.32,.77),22)+
      formula(250,221,['b₁₁ₖ = 2¹¹ᵏ − 89Tₖ'],part(t,.63,1),24));
    if(step===3){
      const zero=[0,3,4,6],bits=Array.from({length:11},(_,i)=>zero.includes(i)?1:0);
      return marker('inverse-bit-complements',title+
        table([['r',...Array.from({length:11},(_,i)=>String(i))],['89',...bits.map(String)],
          ['b',...bits.map(x=>String(1-x))]],{left:30,w:37,h:37,active:(i,j)=>i===2&&j!==0&&zero.includes(j-1)})+
        formula(250,218,['n mod 11 ∈ {0,3,4,6}'],t,25));
    }
    return marker('inverse-count-valid-indices',title+
      table([['n mod 11','0','3','4','6'],['N','90','91','91','91']],{left:30,w:88,active:i=>i===1})+
      formula(250,219,['90 + 3 × 91 = 363'],t,26));
  }

  const scenes={1:apples,2:octalPalindrome,3:angleTriangle,4:symmetricSystem,5:rationalSum,
    6:midpointProbability,7:dodecagonColour,8:unityProduct,9:commonTangent,10:residueGrid,11:intersectingFamilies,12:medianSecants,
    13:lastDigits,14:slicedCube,15:inverseBits};
  for(const [n,count] of [[1,3],[2,3],[3,3],[4,4],[5,3],[6,4],[7,4],[8,4],[9,4],[10,4],[11,5],[12,4],[13,5],[14,4],[15,4]]){
    scenes[n].stepCount=count;
    scenes[n].viewBox='0 0 500 263';
  }
  window.GFIELDProcessAIMEII2023=Object.freeze(scenes);
})();
