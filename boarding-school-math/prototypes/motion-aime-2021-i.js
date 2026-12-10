(() => {
  'use strict';
  const {C,text,line,rect,dot,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDInk2023;
  const title=s=>text(250,29,s,{size:17,color:C.muted});
  const formula=(x,y,parts,t,size=23)=>write(x,y,parts,t,{size,color:C.teal});
  const marker=(name,body)=>group(body,'data-mark="'+name+'"');
  const segment=(a,b,color=C.line,width=2)=>line(...a,...b,{color,width});
  const pen=(a,b,t,color=C.teal)=>segment(a,a.map((v,i)=>mix(v,b[i],t)),color,3);
  const node=(x,y,s,dx=0,dy=-10)=>dot(x,y,3)+text(x+dx,y+dy,s,{size:15});
  const table=(rows,x,y,w,h,highlight=()=>false)=>rows.map((row,i)=>row.map((v,j)=>
    rect(x+j*w,y+i*h,w,h,{fill:highlight(i,j)?C.light:C.paper,stroke:C.line})+
    text(x+(j+.5)*w,y+(i+.5)*h+5,v,{size:16})
  ).join('')).join('');

  const raceLabels=[
    ['남은 다섯 경주에 한 번의 패배','마지막 경주에서 패배','중간 경주에서 패배','두 종류의 확률 더하기'],
    ['One loss in the remaining five races','Lose the last race','Lose a middle race','Add the two types of probability'],
    ['余下五场中输一场','最后一场输','中间输一场','把两类概率相加']
  ];
  function singleRaceLoss(step,t,locale){
    const h=title(raceLabels[locale][step-1]);
    const results=lost=>table([['1','2','3','4','5','6'],Array.from({length:6},(_,i)=>i===lost?'L':'W')],
      61,53,63,36,(i,j)=>i===1&&(lost===undefined?j>0:j===lost));
    if(step===1)return marker('race-repeat-or-switch',h+
      table([['1','2','3','4','5','6'],['W','?','?','?','?','?']],61,53,63,36,(i,j)=>i===1&&j===0)+
      formula(250,201,['W → W: ',['2','3'],', W → L: ',['1','3']],t,24));
    if(step===2)return marker('race-one-switch-at-last-race',h+results(5)+
      formula(250,201,['(',['2','3'],')⁴ · ',['1','3'],' = ',['16','243']],t,24));
    if(step===3)return marker('race-two-switches-around-middle-loss',h+results(2)+
      formula(250,201,['(',['2','3'],')³ (',['1','3'],')² = ',['8','243']],t,24));
    return marker('race-add-one-and-four-cases',h+
      formula(250,93,[['16','243'],' + 4·',['8','243'],' = ',['16','81']],part(t,0,.58),27)+
      formula(250,201,['16 + 81 = 97'],part(t,.44,1),28));
  }

  const rectangleLabels=[
    ['두 직사각형에 좌표 놓기','대각선으로 새 꼭짓점 구하기','평행한 두 변 사이 가로 거리','공통 부분의 넓이'],
    ['Put both rectangles on a coordinate grid','Use the diagonals to find the other vertex','Find the width between parallel sides','Find the overlap area'],
    ['给两个矩形建立坐标','利用对角线找另一顶点','求两条平行边之间的水平距离','求重叠部分的面积']
  ];
  function rectangleOverlap(step,t,locale){
    const h=title(rectangleLabels[locale][step-1]);
    const coords=[[0,3],[0,0],[11,0],[11,3],[27/5,-21/5],[28/5,36/5]];
    const pos=([x,y])=>[46+16*x,166-16*y];
    const [A,B,D,E,F,G]=coords.map(pos);
    const shape=(nodes,color)=>nodes.map((p,i)=>segment(p,nodes[(i+1)%nodes.length],color)).join('');
    const overlap=[A,pos([9/4,0]),D,pos([35/4,3])];
    const shade='<polygon points="'+overlap.map(p=>p.join(',')).join(' ')+'" fill="'+C.light+'"/>';
    const figure=h+(step===4?shade:'')+shape([A,B,D,E],C.ink)+shape([A,F,D,G],C.muted)+
      [[A,'A',-10,-5],[B,'B',-9,15],[D,'C',10,15],[E,'D',11,-6],[F,'E',0,15],[G,'F',0,-10]]
        .map(([p,n,x,y])=>node(...p,n,x,y)).join('');
    if(step===1)return marker('rectangle-overlap-set-coordinates',figure+pen(A,G,t)+pen(D,G,t,C.gold)+
      formula(365,93,['AF² = 49'],part(t,0,.57),23)+formula(365,184,['CF² = 81'],part(t,.42,1),23));
    if(step===2)return marker('rectangle-overlap-diagonal-bisection',figure+pen(A,D,t)+pen(G,F,t,C.gold)+
      formula(368,91,['F = (', ['28','5'],', ',['36','5'],')'],part(t,0,.57),21)+
      formula(368,193,['E = A+C−F'],part(t,.41,1),22));
    if(step===3)return marker('rectangle-overlap-parallel-width',figure+pen(A,F,t)+pen(G,D,t,C.gold)+
      formula(367,79,['4x+3y = 9'],part(t,0,.37),20)+formula(367,144,['4x+3y = 44'],part(t,.28,.70),20)+
      formula(367,217,[['44−9','4'],' = ',['35','4']],part(t,.57,1),24));
    return marker('rectangle-overlap-find-area',figure+pen(A,pos([35/4,3]),t)+
      formula(367,96,[['35','4'],' · 3 = ',['105','4']],part(t,0,.56),24)+
      formula(367,195,['105 + 4 = 109'],part(t,.43,1),21));
  }

  const differenceLabels=[
    ['작은 거듭제곱을 인수로 빼기','홀수 부분으로 두 지수 찾기','1000 미만의 값 세기'],
    ['Factor out the smaller power','Recover both powers from the odd part','Count products below 1000'],
    ['提出较小的 2 的幂','用奇数部分找回两个指数','数小于 1000 的乘积']
  ];
  function powersOfTwo(step,t,locale){
    const h=title(differenceLabels[locale][step-1]);
    if(step===1)return marker('powers-two-factor-the-smaller-power',h+
      formula(250,90,['2ᵃ−2ᵇ = 2ᵇ(2ᶜ−1)'],part(t,0,.57),26)+
      formula(250,184,['c = a−b ≥ 1,   b ≥ 0'],part(t,.41,1),22));
    if(step===2)return marker('powers-two-uniqueness-of-odd-part',h+
      formula(250,87,['2ᵇ · (2ᶜ−1)'],part(t,0,.52),28)+
      table([['2ᵇ','2ᶜ−1'],['b','c']],95,129,155,46,(i)=>i===0));
    return marker('powers-two-count-nine-odd-factors',h+
      table([['c','1','2','3','4','5','6','7','8','9'],['2ᶜ−1','1','3','7','15','31','63','127','255','511'],
             ['#b','10','9','8','7','6','4','3','2','1']],32,54,43.5,44,(i)=>i===2)+
      formula(250,226,['10+9+8+7+6+4+3+2+1 = 50'],t,22));
  }

  const coinLabels=[
    ['동전 사이 두 칸에서 나누기','같은 크기의 배치 빼기','여섯 순서에서 증가하는 순서 하나'],
    ['Choose two gaps between coins','Remove ties in pile sizes','Keep one of the six orders'],
    ['在两个空隙处分堆','去掉大小相同的分法','六种顺序只留递增的一种']
  ];
  function orderedCoinPiles(step,t,locale){
    const h=title(coinLabels[locale][step-1]);
    if(step===1){
      const coins=Array.from({length:16},(_,i)=>dot(49+i*26,105,9,{fill:C.paper,stroke:C.line})).join('');
      return marker('coins-choose-two-gaps',h+coins+pen([166,84],[166,126],t)+pen([296,84],[296,126],t)+
        formula(250,207,['C(65,2)=2080'],t,27));
    }
    if(step===2)return marker('coins-remove-equal-piles',h+
      formula(250,81,['(22,22,22)'],part(t,0,.42),24)+
      formula(250,151,['(a,a,66−2a)'],part(t,.29,.72),23)+
      formula(250,224,['31 · 3 = 93'],part(t,.62,1),25));
    return marker('coins-divide-by-six-orders',h+
      formula(250,87,['2080−1−93 = 1986'],part(t,0,.55),24)+
      formula(250,192,[['1986','6'],' = 331'],part(t,.42,1),27));
  }

  const specialLabels=[
    ['세 항의 제곱을 더해 정리','12의 약수로 후보 제한','완전제곱수인 경우 찾기'],
    ['Sum the squares of the three terms','Restrict the candidates to divisors of 12','Find which cases give square values'],
    ['把三项的平方相加','把候选限制为 12 的因数','找出完全平方数的情形']
  ];
  function specialProgressions(step,t,locale){
    const h=title(specialLabels[locale][step-1]);
    if(step===1)return marker('special-terms-sum-of-squares',h+
      formula(250,78,['(a−d)²+a²+(a+d)² = ad²'],part(t,0,.53),23)+
      formula(250,185,['d²(a−2)=3a²'],part(t,.43,1),26));
    if(step===2)return marker('special-divisors-of-twelve',h+
      formula(250,92,['t=a−2   ⇒   d²=3t+12+', ['12','t']],part(t,0,.55),23)+
      formula(250,198,['t | 12'],part(t,.44,1),28));
    return marker('special-find-square-candidates',h+
      table([['t','1','2','3','4','6','12'],['d²','27','24','25','27','32','49']],40,57,60,48,(i,j)=>j===3||j===6)+
      formula(250,220,['(5+5)+(14+7) = 31'],t,25));
  }

  const vertexLabels=[
    ['모서리 세 개를 좌표축으로','제곱에서 같은 항 지우기','거리 값을 넣어 AP 구하기'],
    ['Use the three edges as coordinate axes','Cancel the common squared terms','Substitute to find AP'],
    ['把三条棱作为坐标轴','消去平方展开后的相同项','代入求 AP']
  ];
  function cubeDistances(step,t,locale){
    const h=title(vertexLabels[locale][step-1]);
    const coord=([x,y,z])=>[133+x*98-y*58,217-x*27-y*25-z*113];
    const A=[0,0,0],B=[1,0,0],D=[0,1,0],E=[0,0,1],G=[1,1,1];
    const section=[A,B,D,E,[1,1,0],[1,0,1],[0,1,1],G];
    const outline=section.map((p,i)=>section.slice(i+1).filter(q=>p.reduce((sum,v,k)=>sum+Math.abs(v-q[k]),0)===1)
      .map(q=>segment(coord(p),coord(q),C.line)).join('')).join('');
    const axes=[B,D,E].map(p=>pen(coord(A),coord(p),t)).join('');
    const labels=[[A,'A',2,17],[B,'B',10,13],[D,'C',-11,7],[E,'D',0,-11],[G,'G',8,-10]]
      .map(([p,n,x,y])=>node(...coord(p),n,x,y)).join('');
    if(step===1)return marker('cube-distance-coordinate-axes',h+outline+axes+labels+
      formula(367,83,['A=(0,0,0)'],part(t,0,.45),22)+formula(367,179,['G=(s,s,s)'],part(t,.39,1),22));
    if(step===2)return marker('cube-distance-cancel-edge-terms',h+outline+axes+labels+
      formula(367,82,['BP²+CP²+DP²'],part(t,0,.42),20)+formula(367,141,['− GP²'],part(t,.28,.71),22)+
      formula(367,215,['= 2AP²'],part(t,.57,1),24));
    return marker('cube-distance-scale-by-twelve',h+
      formula(250,80,['2(AP/12)² = 250+125+200−63'],part(t,0,.43),20)+
      formula(250,146,['= 512'],part(t,.30,.73),25)+
      formula(250,224,['AP = 12·16 = 192'],part(t,.63,1),24));
  }

  const sineLabels=[
    ['두 사인의 값이 모두 1','x를 없애 정수 조건 구하기','최대공약수로 약분해 분류','나머지가 같은 홀수 쌍 세기'],
    ['Both sine values must be 1','Eliminate x for an integer condition','Reduce by the greatest common divisor','Count matching odd residues'],
    ['两个正弦值都必须等于 1','消去 x，得到整数条件','约去最大公因数再分类','数余数相同的奇数对']
  ];
  function simultaneousSines(step,t,locale){
    const h=title(sineLabels[locale][step-1]);
    if(step===1)return marker('sines-both-values-reach-one',h+
      formula(250,90,['mx = ',['π','2'],' + 2πu'],part(t,0,.56),25)+
      formula(250,189,['nx = ',['π','2'],' + 2πv'],part(t,.41,1),25));
    if(step===2)return marker('sines-eliminate-the-common-x',h+
      formula(250,87,['4(nu−mv)=m−n'],part(t,0,.55),27)+
      formula(250,187,['4g | n−m'],part(t,.42,1),25));
    if(step===3)return marker('sines-coprime-residue-pairs',h+
      formula(250,80,['m=gr, n=gs'],part(t,0,.42),25)+
      formula(250,148,['gcd(r,s)=1'],part(t,.30,.75),25)+
      formula(250,226,['r ≡ s (mod 4)'],part(t,.60,1),24));
    return marker('sines-count-by-gcd',h+
      table([['g','1','2','3','4','5','6'],['#','44','11','4','2','1','1']],40,57,60,48,(i)=>i===1)+
      formula(250,226,['44+11+4+2+1+1=63'],t,24));
  }

  const rootHeightLabels=[
    ['두 가로선과의 교점으로 바꾸기','양의 쪽 그래프의 세 부분','교점이 여섯 개 생기는 높이','두 높이가 모두 범위에 있도록'],
    ['Use two horizontal target heights','Read the three positive branches','Find when a height gives six intersections','Keep both heights in the range'],
    ['改看两条水平线的交点','观察正半轴上的三段','找出产生六个交点的高度','让两个高度都落在区间内']
  ];
  function nestedAbsoluteRoots(step,t,locale){
    const h=title(rootHeightLabels[locale][step-1]);
    const at=(x,y)=>[41+9.4*x,215-1.37*y];
    const axis=segment(at(0,0),at(25,0),C.muted)+segment(at(0,0),at(0,116),C.muted);
    const parabola=(a,b,fn,color)=>{
      const n=24;
      const points=Array.from({length:n+1},(_,i)=>{
        const x=a+(b-a)*i/n;return at(x,fn(x));
      });
      return points.slice(1).map((p,i)=>segment(points[i],p,color,2)).join('');
    };
    const curve=parabola(0,10,x=>20*x-x*x,C.teal)+parabola(10,20,x=>20*x-x*x,C.teal)+
      parabola(20,24.3,x=>x*x-20*x,C.gold);
    const heights=(...ys)=>ys.map(y=>segment(at(0,y),at(24.7,y),C.gold)).join('');
    const graph=h+axis+curve+[[0,0,'0'],[10,100,'100'],[20,0,'20']]
      .map(([x,y,n])=>node(...at(x,y),n,0,y? -11:16)).join('');
    if(step===1)return marker('absolute-parabola-two-target-levels',graph+heights(30,72)+
      formula(371,87,['f(x)=c−21'],part(t,0,.56),21)+formula(371,180,['f(x)=c+21'],part(t,.42,1),21));
    if(step===2)return marker('absolute-parabola-three-positive-branches',graph+
      formula(371,83,['0 → 100 → 0'],part(t,0,.48),21)+
      formula(371,181,['x ≥ 0'],part(t,.4,1),24));
    if(step===3)return marker('absolute-parabola-three-intersections-per-side',graph+heights(50)+
      [10-Math.sqrt(50),10+Math.sqrt(50),10+Math.sqrt(150)]
       .map(x=>dot(...at(x,50),4,{fill:C.paper,stroke:C.teal})).join('')+
      formula(371,87,['0 < k < 100'],part(t,0,.54),21)+formula(371,182,['2·3=6'],part(t,.42,1),24));
    return marker('absolute-parabola-intersect-two-height-bounds',graph+heights(30,72)+
      formula(371,85,['0<c−21<c+21<100'],part(t,0,.47),16)+
      formula(371,151,['22 ≤ c ≤ 78'],part(t,.33,.74),21)+
      formula(371,223,['78−22+1=57'],part(t,.60,1),21));
  }

  const heightLabels=[
    ['등변사다리꼴을 좌표로 나타내기','두 직선까지의 수선 그리기','제곱식의 차로 윗변 길이 구하기','두 밑변과 높이로 넓이 구하기'],
    ['Place the trapezoid on a coordinate grid','Draw the two perpendicular distances','Subtract the squared expressions','Use both bases and the height'],
    ['把等腰梯形放在坐标系中','画出到两条直线的垂线','用平方式之差求上底','由两底和高求面积']
  ];
  function trapezoidLineDistances(step,t,locale){
    const h=title(heightLabels[locale][step-1]);
    const u=Math.sqrt(2025/8),a=2*u/5;
    const at=([x,y])=>[55+6*x,210-6*y];
    const A=[a,18],B=[a+u,18],D=[0,0],E=[u+2*a,0];
    const foot=(p,b,e)=>{
      const v=e.map((n,i)=>n-b[i]),z=v.reduce((sum,n,i)=>sum+n*(p[i]-b[i]),0)/v.reduce((sum,n)=>sum+n*n,0);
      return b.map((n,i)=>n+z*v[i]);
    };
    const F=foot(A,B,E),G=foot(A,B,D);
    const shape=[A,B,E,D].map((p,i)=>segment(at(p),at([A,B,E,D][(i+1)%4]),C.ink)).join('');
    const labels=[[A,'A',-7,-10],[B,'B',7,-10],[E,'C',4,15],[D,'D',-5,15]]
      .map(([p,n,x,y])=>node(...at(p),n,x,y)).join('');
    const fig=h+shape+labels;
    if(step===1)return marker('trapezoid-distance-coordinate-baseline',fig+pen(at([a,0]),at(A),t)+
      formula(370,82,['AB = u'],part(t,0,.40),22)+formula(370,149,['CD = u+2a'],part(t,.28,.71),22)+
      formula(370,223,['h = 18'],part(t,.60,1),23));
    if(step===2)return marker('trapezoid-distance-two-perpendicular-feet',fig+segment(at(B),at(F),C.muted)+
      segment(at(B),at(D),C.line)+pen(at(A),at(F),t)+pen(at(A),at(G),t,C.gold)+
      node(...at(F),'15',0,-9)+node(...at(G),'10',0,16)+
      formula(370,86,[['18u','√(324+a²)'],'=15'],part(t,0,.54),20)+
      formula(373,181,[['18u','√(324+(u+a)²)'],'=10'],part(t,.42,1),17));
    if(step===3)return marker('trapezoid-distance-square-and-subtract',h+
      formula(250,81,['u²+2ua = ',['9','5'],'u²'],part(t,0,.41),24)+
      formula(250,153,['a = ',['2u','5']],part(t,.29,.70),24)+
      formula(250,226,['u² = ',['2025','8']],part(t,.58,1),25));
    const shade='<polygon points="'+[A,B,E,D].map(p=>at(p).join(',')).join(' ')+'" fill="'+C.light+'"/>';
    return marker('trapezoid-distance-find-the-area',shade+fig+pen(at([a,0]),at(A),t)+
      formula(371,89,['K = ',['567√2','2']],part(t,0,.60),24)+formula(371,195,['√2 K = 567'],part(t,.48,1),22));
  }

  const repeatedLabels=[
    ['분자·분모 차를 기록','약분할 공약수 찾아내기','차가 1로 돌아오는 항 번호','해당 항의 번호 합하기'],
    ['Track the denominator–numerator gap','Find the common reduction factor','Locate the terms where the gap resets','Sum the resulting term numbers'],
    ['记录分母与分子的差','找出约分的公因数','找出差回到 1 的项','把这些项号相加']
  ];
  function fractionShift(step,t,locale){
    const h=title(repeatedLabels[locale][step-1]);
    if(step===1)return marker('shifted-fraction-track-gap',h+
      formula(250,85,[['m','n'],' → ',['m+18','n+19']],part(t,0,.56),26)+
      formula(250,189,['d=n−m  ⇒  d+1'],part(t,.42,1),26));
    if(step===2)return marker('shifted-fraction-invariant-and-common-divisor',h+
      formula(250,77,['I=19m−18n'],part(t,0,.39),25)+
      formula(250,149,['g=gcd(d+1,I)'],part(t,.29,.72),23)+
      formula(250,223,['d → ',['d+1','g'],', I → ',['I','g']],part(t,.58,1),25));
    if(step===3)return marker('shifted-fraction-gaps-return-to-one',h+
      table([['j','1','2','8','18','30'],['g','—','2','7','11','13'],['I','2002','1001','143','13','1']],
        43,56,69,43,(i,j)=>i===0&&j>1)+formula(250,226,['d = 1'],t,23));
    return marker('shifted-fraction-add-the-five-term-numbers',h+
      formula(250,129,['1+2+8+18+30 = 59'],t,30));
  }

  const cyclicLabels=[
    ['대칭과 닮음으로 수선의 발 찾기','두 대각선 길이의 곱','넓이와 끼인각의 관계','줄어든 둘레 계산'],
    ['Reflect and scale to reach the perpendicular feet','Use Ptolemy to find the diagonal product','Get the angle from the area','Scale the perimeter'],
    ['用反射和缩放得到垂足','用托勒密定理求对角线之积','由面积求夹角','缩放原四边形的周长']
  ];
  function reflectedFeet(step,t,locale){
    const h=title(cyclicLabels[locale][step-1]);
    const p=Math.sqrt(1711/31),bx=(p*p-9)/(2*p),dx=(p*p+13)/(2*p),sy=Math.sqrt(16-bx*bx),dy=-Math.sqrt(49-dx*dx);
    const A=[0,0],B=[bx,sy],D=[p,0],E=[dx,dy];
    const at=([x,y])=>[55+21*x,131-21*y];
    const vertices=[A,B,D,E],edge=(a,b,c)=>segment(at(a),at(b),c);
    const project=(P,Q,R)=>{
      const v=R.map((x,i)=>x-Q[i]),factor=v.reduce((sum,x,i)=>sum+x*(P[i]-Q[i]),0)/v.reduce((sum,x)=>sum+x*x,0);
      return Q.map((x,i)=>x+factor*v[i]);
    };
    const feet=[project(A,B,E),[bx,0],project(D,B,E),[dx,0]];
    const fig=h+vertices.map((v,i)=>edge(v,vertices[(i+1)%4],C.ink)).join('')+
      edge(A,D,C.muted)+edge(B,E,C.muted)+
      [[A,'A',-10,5],[B,'B',0,-10],[D,'C',10,4],[E,'D',1,16]]
        .map(([v,n,x,y])=>node(...at(v),n,x,y)).join('');
    if(step===1)return marker('cyclic-feet-reflect-and-scale',fig+
      vertices.map((v,i)=>pen(at(v),at(feet[i]),t,C.gold)).join('')+
      feet.map((v,i)=>edge(v,feet[(i+1)%4],C.teal)).join('')+
      formula(367,100,['cos θ'],part(t,0,.58),27)+formula(367,193,['22 cos θ'],part(t,.45,1),25));
    if(step===2)return marker('cyclic-feet-ptolemy-diagonal-product',fig+pen(at(A),at(D),t)+pen(at(B),at(E),t,C.gold)+
      formula(369,88,['AC·BD = 4·6+5·7'],part(t,0,.59),18)+formula(369,181,['= 59'],part(t,.44,1),25));
    if(step===3)return marker('cyclic-feet-area-finds-cosine',fig+
      formula(372,76,['K = 2√210'],part(t,0,.40),22)+
      formula(372,148,['sin θ = ',['4√210','59']],part(t,.27,.72),20)+
      formula(372,226,['cos θ = ',['11','59']],part(t,.60,1),21));
    return marker('cyclic-feet-compute-perimeter',fig+feet.map((v,i)=>pen(at(v),at(feet[(i+1)%4]),t)).join('')+
      formula(372,88,['22·', ['11','59'],' = ',['242','59']],part(t,0,.54),19)+
      formula(372,189,['242+59=301'],part(t,.43,1),20));
  }

  const frogLabels=[
    ['개구리 사이 간격을 세기','세 상태와 만나는 경우','각 상태의 남은 시간 기댓값','처음 상태의 시간 구하기'],
    ['Track the cyclic gaps','Count the state changes and collisions','Write the expected times','Find the starting expected time'],
    ['记录三个圆周间隔','数状态变化与相遇','列出三个期望时间','求初始状态的期望时间']
  ];
  function frogGapStates(step,t,locale){
    const h=title(frogLabels[locale][step-1]);
    if(step===1){
      const points=Array.from({length:12},(_,i)=>[145+67*Math.sin(i*Math.PI/6),136-67*Math.cos(i*Math.PI/6)]);
      const frame=points.map((p,i)=>segment(p,points[(i+1)%12],C.line)).join('')+
        points.map((p,i)=>dot(...p,i%4===3?8:3,i%4===3?{fill:C.teal}:{fill:C.muted})).join('');
      return marker('frog-gaps-track-even-cyclic-gaps',h+frame+
        formula(358,81,['(4,4,4)'],part(t,0,.41),22)+formula(358,146,['(2,4,6)'],part(t,.29,.74),22)+
        formula(358,220,['(2,2,8)'],part(t,.60,1),22));
    }
    if(step===2)return marker('frog-gaps-count-eight-transitions',h+
      table([['','S₁','S₂','S₃','×'],['S₁','2','6','0','0'],['S₂','1','4','1','2'],['S₃','0','2','2','4']],
        51,46,80,43,(i,j)=>i===0||j===0)+formula(250,235,['2³ = 8'],t,21));
    if(step===3)return marker('frog-gaps-expectation-equations',h+
      formula(250,77,['E₁=1+', ['2E₁+6E₂','8']],part(t,0,.39),23)+
      formula(250,145,['E₂=1+', ['E₁+4E₂+E₃','8']],part(t,.27,.71),23)+
      formula(250,221,['E₃=1+', ['2E₂+2E₃','8']],part(t,.59,1),23));
    return marker('frog-gaps-solve-for-initial-time',h+
      formula(250,91,['E₁=', ['16','3'],', E₂=4, E₃=', ['8','3']],part(t,0,.62),25)+
      formula(250,203,['16+3=19'],part(t,.47,1),27));
  }

  const powerLabels=[
    ['외접하는 원들의 중심 거리','두 원에 대한 점의 멱 차','공통현에서 떨어진 거리','작은 원의 현으로 거리 찾기'],
    ['Use the center distances from tangency','Subtract the two powers at O','Measure from the common chord','Use the chord of the smaller circle'],
    ['利用外切得到圆心距离','求 O 对两圆的幂差','用到公共弦的距离表示','利用小圆的弦求圆心距离']
  ];
  function radicalAxis(step,t,locale){
    const h=title(powerLabels[locale][step-1]),r=200,d=672,xline=732.5;
    const at=([x,y])=>[112+.085*x,150-.085*y];
    const A=[0,0],B=[d,0],O=[xline+r/2,Math.sqrt((961+r)**2-(xline+r/2)**2)];
    const foot=[xline,O[1]],P=[xline,O[1]+r*Math.sqrt(3)/2],Q=[xline,O[1]-r*Math.sqrt(3)/2];
    const fig=h+dot(...at(A),.085*961,{fill:'none',stroke:C.line})+
      dot(...at(B),.085*625,{fill:'none',stroke:C.gold})+dot(...at(O),.085*r,{fill:'none',stroke:C.teal})+
      segment(at([xline,-930]),at([xline,1090]),C.muted)+
      [[A,'O₁',-10,16],[B,'O₂',8,17],[O,'O',11,-10]]
        .map(([p,n,x,y])=>node(...at(p),n,x,y)).join('');
    if(step===1)return marker('radical-axis-tangent-center-distances',fig+pen(at(A),at(O),t)+pen(at(B),at(O),t,C.gold)+
      formula(371,91,['OO₁=961+r'],part(t,0,.57),22)+formula(371,191,['OO₂=625+r'],part(t,.43,1),22));
    if(step===2)return marker('radical-axis-power-difference-at-center',fig+pen(at(A),at(O),t)+pen(at(B),at(O),t,C.gold)+
      formula(371,85,['(961+r)²−961²'],part(t,0,.41),20)+formula(371,150,['−((625+r)²−625²)'],part(t,.30,.73),19)+
      formula(371,220,['= 672r'],part(t,.6,1),24));
    if(step===3)return marker('radical-axis-distance-to-common-chord',fig+pen(at(foot),at(O),t)+pen(at(A),at(B),t,C.gold)+
      formula(371,87,['OO₁²−OO₂²'],part(t,0,.56),20)+
      formula(371,181,['Δ = 2dh'],part(t,.42,1),24));
    return marker('radical-axis-chord-finds-center-separation',fig+pen(at(P),at(Q),t)+pen(at(foot),at(O),t,C.gold)+
      formula(371,83,['h = r cos60° = ',['r','2']],part(t,0,.42),18)+
      formula(371,150,['2dh = dr = 672r'],part(t,.32,.75),20)+
      formula(371,223,['d = 672'],part(t,.60,1),23));
  }

  const divisorsLabels=[
    ['소인수의 거듭제곱마다 확인','1과 합동인 소수 사용','거듭제곱의 주기로 조건 얻기','조건이 충분한지 확인','가장 작은 지수와 소인수 합'],
    ['Check each prime-power factor','Use primes congruent to 1','Use multiplicative orders','Check the conditions are sufficient','Find the least exponent and add its prime factors'],
    ['分别检查各个质数幂','用同余于 1 的质数','由乘法阶得到条件','检查条件是否充分','求最小指数并把质因数相加']
  ];
  function divisorSumExponent(step,t,locale){
    const h=title(divisorsLabels[locale][step-1]);
    if(step===1)return marker('divisor-sum-check-prime-powers',h+
      formula(250,84,['2021 = 43·47'],part(t,0,.51),26)+
      formula(250,190,['1+p+⋯+pᵉⁿ ≡ 1 (mod q)'],part(t,.42,1),24));
    if(step===2)return marker('divisor-sum-primes-congruent-to-one',h+
      table([['q','43','47'],['p','173','283'],['p mod q','1','1']],65,53,124,43,(i)=>i===2)+
      formula(250,224,['43 | n, 47 | n'],t,25));
    if(step===3)return marker('divisor-sum-prime-orders',h+
      table([['q','43','47'],['p','3','5'],['ord','42','46']],65,49,124,34,(i)=>i===2)+
      formula(145,175,['3⁶,3¹⁴,3²¹ ≠ 1'],part(t,0,.61),18)+
      formula(356,175,['5²,5²³ ≠ 1'],part(t,.40,1),18)+
      formula(250,224,['42 | n, 46 | n'],t,25));
    if(step===4)return marker('divisor-sum-check-three-residue-cases',h+
      table([['p mod q','0','1','≠0,1'],['Σ','1','1+en','1 (mod q)']],40,63,105,49,(i)=>i===1)+
      formula(250,208,['q | n,   q−1 | n'],t,26));
    return marker('divisor-sum-least-exponent-factorization',h+
      formula(250,77,['lcm(43·42,47·46)'],part(t,0,.39),25)+
      formula(250,150,['= 2·3·7·23·43·47'],part(t,.27,.75),25)+
      formula(250,227,['2+3+7+23+43+47 = 125'],part(t,.59,1),24));
  }

  const parabolaLabels=[
    ['두 식을 더해 원의 식 구하기','반지름 조건과 교점 식','k가 6 이상일 때 부호 변화','k가 5일 때 인수분해','k가 4 이하인 경우 제외'],
    ['Combine the equations to find a circle','Use the radius bound and intersection equation','Show the four sign changes for k≥6','Factor the quartic at k=5','Exclude k≤4 and add the endpoints'],
    ['把两式相加得到圆方程','利用半径限制和交点方程','检查 k≥6 时的四次换号','对 k=5 的四次式因式分解','排除 k≤4 并把端点相加']
  ];
  function intersectingParabolas(step,t,locale){
    const h=title(parabolaLabels[locale][step-1]);
    if(step===1){
      const at=([x,y])=>[125+6.1*x,219-6.1*y],k=6,center=at([.25,20.5]),rad=Math.sqrt(325/16+1.5*k);
      const curve=(a,b,map,color)=>{
        const values=Array.from({length:49},(_,i)=>at(map(a+(b-a)*i/48)));
        return values.slice(1).map((p,i)=>segment(values[i],p,color,1.8)).join('');
      };
      const art=curve(-5.55,5.55,x=>[x,x*x-k],C.teal)+
        curve(16.9,23.1,y=>[2*(y-20)**2-k,y],C.gold)+
        dot(...center,6.1*rad,{fill:'none',stroke:C.line});
      return marker('parabolas-add-to-get-a-circle',h+art+
        formula(361,85,['(x−¼)²+(y−20.5)²'],part(t,0,.57),19)+
        formula(361,186,['= ',['325','16'],' + ',['3k','2']],part(t,.40,1),22));
    }
    if(step===2)return marker('parabolas-radius-bound-and-quartic',h+
      formula(250,83,[['325','16'],' + ',['3k','2'],' ≤ 21²  ⇒  k≤280'],part(t,0,.58),23)+
      formula(250,188,['f(x)=2(x²−k−20)²−x−k'],part(t,.43,1),24));
    if(step===3)return marker('parabolas-four-real-roots-by-sign-changes',h+
      table([['x','−k','−√(k+20)','0','√(k+20)','→∞'],['f(x)','+','−','+','−','+']],37,65,71,48,(i)=>i===1)+
      formula(250,222,['k≥6'],t,27));
    if(step===4)return marker('parabolas-factor-at-threshold',h+
      formula(250,79,['f=(x+5)[2(x+5)(x−5)²−1]'],part(t,0,.66),22)+
      table([['x','−5','0','5','6'],['[ ]','−','+','−','+']],53,122,79,46,(i)=>i===1));
    return marker('parabolas-exclude-small-k-and-add-endpoints',h+
      formula(250,66,['x=−u, u≥k  ⇒  f(x)>0'],part(t,0,.37),22)+
      formula(250,125,['0≤u<k≤4  ⇒  k+20−u²>8'],part(t,.29,.63),20)+
      formula(250,179,['f(x)>0 (x≤0),   ∑ xᵢ=0'],part(t,.49,.79),21)+
      formula(250,231,['5 + 280 = 285'],part(t,.69,1),24));
  }

  const scenes={1:singleRaceLoss,2:rectangleOverlap,3:powersOfTwo,4:orderedCoinPiles,
    5:specialProgressions,6:cubeDistances,7:simultaneousSines,8:nestedAbsoluteRoots,9:trapezoidLineDistances,
    10:fractionShift,11:reflectedFeet,12:frogGapStates,13:radicalAxis,14:divisorSumExponent,15:intersectingParabolas};
  for(const [n,count] of [[1,4],[2,4],[3,3],[4,3],[5,3],[6,3],[7,4],[8,4],[9,4],[10,4],[11,4],[12,4],[13,4],[14,5],[15,5]]){
    scenes[n].stepCount=count;
    scenes[n].viewBox='0 0 500 263';
  }
  window.GFIELDProcessAIMEI2021=Object.freeze(scenes);
})();
