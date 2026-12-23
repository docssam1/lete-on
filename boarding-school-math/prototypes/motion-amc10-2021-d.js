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

  function gridTriangles(step,t,locale){
    const at=([x,y])=>[54+36*x,250-36*y],a=at([1,0]),b=at([5,0]),c=at([3,5]),d=at([3,2]);
    let art='';
    for(let i=0;i<=6;i++){
      art+=segment(at([i,0]),at([i,5]),C.line,1,'3 4')+label(at([i,0])[0],271,i,C.muted,14);
      if(i<=5)art+=segment(at([0,i]),at([6,i]),C.line,1,'3 4')+label(38,at([0,i])[1]+5,i,C.muted,14);
    }
    art+=poly([a,c,b],C.blue,'#e6eff8')+segment(at([0,0]),at([6.3,0]),C.ink,1.8)+
      segment(at([0,0]),at([0,5.35]),C.ink,1.8);
    art+=mark('shared-four-unit-base',draw(a,b,step===1?part(t,0,.8):1,C.blue)+
      note(379,108,locale,'두 삼각형의 공통 밑변','Base shared by both triangles','两个三角形的公共底边')+
      label(378,145,'5 − 1 = 4',C.blue,22));
    if(step>=2)art+=mark('triangle-heights-five-and-two',poly([a,d,b],C.gold,'#f4e6d0')+
      segment(at([3,0]),c,C.blue,1.7,'4 4')+label(178,112,'5',C.blue,16)+label(178,212,'2',C.gold,16)+
      note(377,178,locale,'큰 삼각형과 작은 삼각형','Outer and inner triangles','外三角形和内三角形'));
    if(step===3)art+=mark('subtracted-grid-area',poly([a,c,b,d],C.teal,'#dbeee8',2.2)+
      write(379,243,['10 − 4 = 6'],t,{size:24}));
    return art;
  }
  gridTriangles.prompt=['같은 밑변을 가진 두 삼각형의 넓이를 비교해 보자.',
    'Compare the areas of the two triangles with the same base.',
    '比较两个同底三角形的面积。'];

  function reflectedHexagon(step,t,locale){
    const o=[155,151],radius=105,p=Array.from({length:6},(_,i)=>polar(o,radius,60*i));
    const samples=i=>Array.from({length:23},(_,j)=>{
      const n=polar([0,0],1,i*60+30),v=polar([0,0],radius,i*60+60*j/22);
      const gap=2*(radius*Math.sqrt(3)/2-v[0]*n[0]-v[1]*n[1]);
      return [o[0]+v[0]+gap*n[0],o[1]+v[1]+gap*n[1]];
    });
    let art=circle(o,radius,C.blue,'#f0f6fb',1.7)+poly(p,C.blue,'#e8f0f9');
    art+=mark('six-equilateral-pieces',p.map(end=>segment(o,end,C.line,1.3,'4 4')).join('')+
      label(375,103,'r = 1',C.blue,22)+note(375,138,locale,'정육각형을 이루는 정삼각형','Six equilateral triangles','组成正六边形的等边三角形'));
    if(step>=2)art+=mark('reflected-inward-arcs',p.map((_,i)=>group(poly(samples(i),C.gold,'#f4e4cd'),
      'opacity="'+(step===2?part(t,.07*i,.33+.11*i):1)+'"')).join('')+
      note(372,180,locale,'각 변을 기준으로 반사','Reflect over each side','以各边为轴翻折'));
    if(step===3){
      const [a,b]=p,tip=blend(o,blend(a,b,.5),2/3);
      art+=mark('reflected-arc-tangent-wedge',poly([a,b,tip],C.gold,'none',2.2)+
        label(207,144,'30°',C.gold,15)+note(375,216,locale,'세 선이 만드는 삼각형 안에 있어요','Each arc stays in its triangle','每个弓形留在对应三角形内'));
    }
    if(step===4)art+=mark('reflected-hexagon-area',poly(p.flatMap((_,i)=>samples(i)),C.teal,'#d9eee8',2.4)+
      write(377,241,['3√3 − π'],t,{size:24}));
    return art;
  }
  reflectedHexagon.prompt=['정육각형의 변마다 바깥 호를 안쪽으로 반사해 보자.',
    'Reflect each outer arc inward across a side of the hexagon.',
    '以正六边形的各边为轴，把外侧圆弧向内翻折。'];

  function stackedSquares(step,t,locale){
    const at=([x,y])=>[150+24*x,262-24*y],apex=at([0,9]),left=at([-2.25,0]),right=at([2.25,0]);
    const points=(side,height)=>[[-side/2,height],[side/2,height],[side/2,height+side],[-side/2,height+side]].map(at);
    let art=poly([left,right,apex],C.blue,'#edf4fa')+poly(points(3,0),C.teal,'#dceeea')+
      poly(points(2,3),C.gold,'#f5e6d0');
    art+=mark('stacked-widths-three-and-two',draw(at([-1.5,3]),at([1.5,3]),step===1?part(t,0,.8):1,C.teal)+
      draw(at([-1,5]),at([1,5]),step===1?part(t,.12,.93):1,C.gold)+
      label(150,217,'3',C.teal,18)+label(150,168,'2',C.gold,18)+
      note(375,102,locale,'두 높이에서의 가로 길이','Widths at two heights','两个高度处的宽度')+
      label(378,143,'w(3) = 3, w(5) = 2',C.blue,19));
    if(step>=2)art+=mark('triangle-width-change',segment(at([0,0]),apex,C.muted,1.7,'4 4')+
      label(178,114,'9',C.blue,19)+label(382,187,'w(9) = 0',C.gold,21));
    if(step===3)art+=mark('stacked-triangle-area',frac(150,277,'9','2',{color:C.blue,size:17})+
      write(379,241,[['81','4']],t,{size:24}));
    return art;
  }
  stackedSquares.prompt=['두 정사각형의 윗변으로 삼각형의 가로 길이 변화를 읽어 보자.',
    'Read the triangle’s change in width from the tops of the two squares.',
    '利用两个正方形的上边，读出三角形宽度的变化。'];

  function perpendicularSquare(step,t,locale){
    const s=3*Math.sqrt(13),p=2*Math.sqrt(13),at=([x,y])=>[68+17*x,253-17*y];
    const A=at([0,0]),B=at([s,0]),C1=at([s,s]),D=at([0,s]),P=at([0,p]),Q=at([s-p,0]),R=blend(B,P,6/13);
    const rToB=blend(R,B,10/(17*6)),rToC=blend(R,C1,10/(17*9));
    const rightCorner=[rToB[0]+rToC[0]-R[0],rToB[1]+rToC[1]-R[1]];
    let art=poly([A,B,C1,D],C.blue,'#edf4fa')+
      segment(P,B,C.gold,2.3)+segment(Q,C1,C.teal,2.3);
    if(step>=2)art+=poly([A,B,P],C.gold,'#f3e4cc',1.6)+poly([R,B,C1],C.teal,'#d9eee8',1.6);
    art+=[[A,'A',-10,19],[B,'B',11,19],[C1,'C',11,-8],[D,'D',-10,-8],[P,'P',-13,2],[Q,'Q',0,20],[R,'R',6,-10]].map(([x,n,dx,dy])=>vertex(x,n,dx,dy)).join('');
    art+=mark('perpendicular-square-hypotenuse',path([rToB,rightCorner,rToC],C.teal,1.5)+label(173,206,'6',C.gold,16)+label(105,155,'7',C.gold,16)+
      label(369,117,'s² + p² = 13²',C.blue,22));
    if(step>=2)art+=mark('perpendicular-square-similar-triangles',note(370,155,locale,'두 직각삼각형의 닮음','Two similar right triangles','两个相似直角三角形')+
      label(370,183,'sp = 78',C.teal,22));
    if(step>=3)art+=mark('perpendicular-square-side',label(370,221,'s = 3√13',C.blue,22));
    if(step===4)art+=mark('perpendicular-square-area',write(369,258,['117'],t,{size:25}));
    return art;
  }
  perpendicularSquare.prompt=['교점 R에서 만든 직각과 점 A의 직각을 비교해 보자.',
    'Compare the right angle at R with the right angle at A.',
    '比较 R 处的直角和 A 处的直角。'];

  function twoMirrors(step,t,locale){
    const at=([x,y])=>[96+39*x,230-39*y];
    const p=at([-1,4]),mid=at([19/26,95/26]),p1=at([32/13,43/13]),p2=at([4,1]),mid2=blend(p1,p2,.5);
    let art=segment(at([-1.7,0]),at([4.9,0]),C.line,1.35)+segment(at([0,-1.1]),at([0,5.1]),C.line,1.35)+
      vertex(p,'P',-12,-9)+label(150,41,'ℓ',C.blue,19);
    art+=mark('first-mirror-projection',segment(at([-.23,-1.15]),at([1.04,5.2]),C.blue,2)+
      draw(p,mid,step===1?part(t,0,.8):1,C.gold)+dot(...mid,3.8,{fill:C.gold})+
      note(376,104,locale,'첫 대칭축에 내린 수선','Perpendicular to the first mirror','到第一条对称轴的垂线'));
    if(step>=2)art+=mark('first-reflected-point',draw(mid,p1,step===2?part(t,0,.85):1,C.gold)+vertex(p1,'P′',14,-8,C.gold)+
      label(313,149,'P′(',C.ink,17)+frac(348,144,'32','13',{color:C.gold,size:16})+
      label(374,149,',',C.ink,17)+frac(404,144,'43','13',{color:C.gold,size:16})+label(432,149,')',C.ink,17));
    if(step===3)art+=mark('second-mirror-line',segment(p1,p2,C.muted,1.6,'4 4')+dot(...mid2,3.8,{fill:C.teal})+
      vertex(p2,'P″',14,10,C.teal)+draw(at([0,0]),at([5,10/3]),part(t,0,.85),C.teal)+
      label(300,112,'m',C.teal,18)+label(372,216,'2x − 3y = 0',C.teal,23));
    return art;
  }
  twoMirrors.prompt=['첫 대칭축에 수선을 내려 P′를 찾고, 두 번째 대칭축을 그어 보자.',
    'Find the first image using the perpendicular, then draw the second mirror line.',
    '先作垂线找出第一次反射像，再画第二条对称轴。'];

  function rotatedSquareUnion(step,t,locale){
    const o=[155,152],scale=28,peak=3*Math.SQRT2*scale,inner=2*Math.sqrt(3)*scale;
    const outline=Array.from({length:24},(_,i)=>polar(o,i%2?inner:peak,45+15*i));
    let art=poly(outline,C.blue,'#edf4fa');
    for(let i=0;i<3;i++){
      const spin=step===1?-30*i*part(t,.12*i,.57+.16*i):-30*i;
      const square=Array.from({length:4},(_,j)=>polar(o,peak,45+j*90+spin));
      art+=poly(square,[C.blue,C.muted,C.teal][i],step===1?'#dcebf6':'none',1.6);
    }
    art+=mark('square-union-symmetry',dot(...o,3.8,{fill:C.ink})+
      note(380,101,locale,'꼭짓점 방향이 30°씩 달라요','Vertex directions are 30° apart','顶点方向每次相差30°'));
    const peak0=outline[0],first=outline[23],second=outline[1];
    if(step>=2)art+=mark('square-union-two-radii',poly([o,first,peak0,second],C.gold,'#f5e6d0',2)+
      draw(o,peak0,step===2?part(t,0,.85):1,C.teal)+label(372,143,'3√2, 2√3',C.blue,22));
    if(step>=3)art+=mark('square-union-fifteen-degree-pieces',segment(o,peak0,C.teal,2.3)+
      arc(o,41,30,45,C.gold)+arc(o,51,45,60,C.teal)+label(198,121,'15°',C.gold,14)+label(184,104,'15°',C.teal,14)+
      label(374,184,'A = 9 − 3√3',C.gold,21));
    if(step===4)art+=mark('square-union-total',note(374,221,locale,'합동인 조각 열두 개','Twelve congruent pieces','十二个全等部分')+
      label(375,253,'108 − 36√3',C.teal,22)+write(444,275,['147'],t,{size:16}));
    return art;
  }
  rotatedSquareUnion.prompt=['세 정사각형의 바깥 경계를 중심에서 30°씩 나누어 보자.',
    'Divide the outer boundary of the three squares into 30° pieces.',
    '以中心为顶点，每隔30°划分三个正方形的外轮廓。'];

  function crossingPolygons(step,t,locale){
    const o=[151,153],radius=101;
    const five=Array.from({length:5},(_,i)=>polar(o,radius,72*i));
    const eight=Array.from({length:8},(_,i)=>polar(o,radius,12+45*i));
    const [a,b]=five,unit=(x,y)=>[y[0]-x[0],y[1]-x[1]];
    const cross=(v,w)=>v[0]*w[1]-v[1]*w[0];
    const meet=(c,d)=>blend(a,b,cross(unit(a,c),unit(c,d))/cross(unit(a,b),unit(c,d)));
    let art=circle(o,radius,C.line,'#f7f9fb',1.7)+poly(five,C.blue,'none',1.8)+poly(eight,C.teal,'none',1.5);
    art+=mark('crossing-short-arc',draw(a,b,step===1?part(t,0,.9):1,C.blue)+arc(o,radius,0,72,C.gold)+
      note(374,110,locale,'변 하나가 잘라 내는 짧은 호','Short arc cut off by one side','一条边截出的劣弧'));
    if(step>=2)art+=mark('crossing-arc-vertices',dot(...eight[0],4.3,{fill:C.gold})+dot(...eight[1],4.3,{fill:C.gold})+
      note(373,151,locale,'이 호 안에 있는 팔각형 꼭짓점','Octagon vertices on this arc','这段弧上的八边形顶点'));
    if(step>=3)art+=mark('two-chord-crossings',draw(eight[7],eight[0],step===3?part(t,0,.85):1,C.teal)+
      draw(eight[1],eight[2],step===3?part(t,.08,.91):1,C.teal)+
      dot(...meet(eight[7],eight[0]),4.2,{fill:C.gold})+dot(...meet(eight[1],eight[2]),4.2,{fill:C.gold})+
      note(374,190,locale,'들어오는 변과 나가는 변','One edge enters and one leaves','一条边进入，另一条离开'));
    if(step===4)art+=mark('polygon-crossing-total',write(376,252,['2(15 + 12 + 7) = 68'],t,{size:18}));
    return art;
  }
  crossingPolygons.prompt=['한 변을 기준으로 호에 들어오고 나가는 두 변을 찾아보자.',
    'Find the two edges that enter and leave the chosen arc.',
    '找出进入和离开所选圆弧的两条边。'];

  function inscribedRectangles(step,t,locale){
    const at=([x,y])=>[55+20*x,255-20*y],inSquare=p=>p.map(at);
    const fixed=[[0,3],[1,6],[10,3],[9,0]],small=[[1,6],[0,9],[3,10],[4,7]];
    function rectangle(shift){
      return [[4,7],[10-shift,10],[10,8-shift/3],[4+shift,5-shift/3]];
    }
    let art=poly(inSquare([[0,0],[10,0],[10,10],[0,10]]),C.blue,'#f6f9fc')+
      poly(inSquare(fixed),C.blue,'#e6eef9')+poly(inSquare(small),C.teal,'#dbeee8');
    if(step===1)art+=mark('outer-square-projections',label(70,162,'1',C.teal,18)+label(154,226,'3',C.blue,18)+
      note(380,107,locale,'길이 1인 변의 가로·세로 이동','Components of a unit side','长为1的边的两个分量')+
      label(381,145,'x² + y² = 1',C.blue,22));
    if(step>=2)art+=mark('outer-square-equal-width-height',label(154,276,'10x',C.muted,16)+
      label(35,160,'10x',C.muted,16)+label(381,103,'x + 3y = 4x + 2y',C.blue,20)+
      label(380,139,'y = 3x',C.teal,22));
    if(step>=3){
      const shift=step===3?mix(2,3,part(t,0,.85)):2;
      art+=mark('unknown-rectangle-components',poly(inSquare(rectangle(shift)),C.gold,'#f4e7d1',2.4)+
        vertex(at([4,7]),'',0,0,C.gold)+label(203,132,'R',C.gold,16)+
        label(379,178,'(t, −2x − t ÷ 3)',C.gold,18)+label(379,210,'(6x − t, 3x)',C.teal,18));
    }
    if(step>=4)art+=mark('two-inscribed-rectangles',poly(inSquare(rectangle(3)),C.teal,'none',2.8)+
      label(379,244,'t = 2x, 3x',C.teal,20));
    if(step===5)art+=mark('inscribed-rectangles-area-total',frac(319,276,'52','15',{color:C.gold,size:15})+
      write(424,272,['52 + 15 = 67'],t,{size:17}));
    return art;
  }
  inscribedRectangles.prompt=['직사각형 R의 두 변이 수직인 배치를 모두 찾아보자.',
    'Find both placements where the sides of rectangle R are perpendicular.',
    '找出使长方形 R 的两条邻边垂直的两种位置。'];

  function sumByPlace(step,t,locale){
    const numbers=['1234','2341','3412','4123'];
    let scene=mark('places-add-digit-columns',
      numbers.map((number,i)=>[...number].map((digit,j)=>label(91+86*j,62+34*i,digit,j===0?C.teal:C.blue,22)).join('')).join('')+
      segment([55,184],[404,184],C.line,2)+
      [0,1,2,3].map(i=>label(91+86*i,216,'10',C.teal,23)).join(''));
    if(step===2)scene+=mark('places-weight-sums',write(241,272,['10 × 1111 = 11110'],t,{size:24}));
    return scene;
  }
  sumByPlace.prompt=['각 자릿수 아래에 있는 숫자를 따로 더해 보자.',
    'Add the digits in each place separately.',
    '分别把每一位上的数字相加。'];

  function differenceOfFractions(step,t,locale){
    let scene=mark('fractions-difference-of-squares',
      frac(97,63,'2021','2020',{color:C.blue,size:18})+label(159,68,'−',C.muted)+
      frac(216,63,'2020','2021',{color:C.blue,size:18})+label(282,68,'=',C.muted)+
      frac(376,63,'2021² − 2020²','2020 × 2021',{color:C.teal,size:18})+
      label(240,133,'2021² − 2020² = 4041',C.blue,22));
    if(step>=2)scene+=mark('fractions-numerator-coprime',label(240,185,'4041 = 2 × 2020 + 1 = 2 × 2021 − 1',C.blue,18));
    if(step===3)scene+=mark('fractions-reduced-numerator',write(240,254,['p = 4041'],t,{size:25}));
    return scene;
  }
  differenceOfFractions.prompt=['통분한 뒤 분자의 제곱 차를 정리하고 약분 여부를 확인하자.',
    'Find a common denominator, factor the numerator and check for cancellation.',
    '先通分并分解分子，再检查能否约分。'];

  function temperatureDifference(step,t,locale){
    let scene=mark('temperature-noon-to-afternoon',
      label(103,64,words(locale,'정오','Noon','中午'),C.muted,19)+label(346,64,words(locale,'오후 4시','4 p.m.','下午4点'),C.muted,19)+
      label(105,121,'N',C.blue,24)+label(237,121,'→',C.muted,23)+label(348,121,'N − 5 − 3',C.teal,23));
    if(step>=2)scene+=mark('temperature-two-directions',label(128,184,'|N − 8| = 2',C.blue,23)+
      label(354,184,'N = 6, 10',C.teal,24));
    if(step===3)scene+=mark('temperature-product',write(240,258,['6 × 10 = 60'],t,{size:24}));
    return scene;
  }
  temperatureDifference.prompt=['오후의 기온 차를 부호가 있는 식으로 나타낸 뒤 절댓값 조건을 쓰자.',
    'Write the signed afternoon difference, then use its absolute value.',
    '先写出带符号的下午温差，再使用它的绝对值。'];

  function convertPowerBase(step,t,locale){
    let scene=mark('exponents-eight-to-two',label(240,78,'8²⁰²² = (2³)²⁰²² = 2⁶⁰⁶⁶',C.blue,24)+
      label(240,124,'4 = 2²',C.teal,23));
    if(step===2)scene+=mark('exponents-convert-to-four',
      frac(109,212,'2⁶⁰⁶⁶','2²',{color:C.blue,size:22})+label(185,217,'=',C.muted,21)+
      label(260,217,'2⁶⁰⁶⁴',C.blue,25)+label(320,217,'=',C.muted,21)+label(390,217,'4³⁰³²',C.teal,26));
    return scene;
  }
  convertPowerBase.prompt=['8과 4를 모두 2의 거듭제곱으로 나타내자.',
    'Write both 8 and 4 as powers of 2.',
    '把8和4都写成2的幂。'];

  function leastFromDivisorCount(step,t,locale){
    let scene=mark('divisors-factor-target',label(240,62,'2021 = 43 × 47',C.blue,23)+
      label(121,115,'e = 2020',C.ink,20)+label(356,115,'e₁ = 42, e₂ = 46',C.ink,19));
    if(step>=2)scene+=mark('divisors-match-small-prime',label(132,177,'2²⁰²⁰',C.gold,24)+
      label(349,177,'2⁴⁶ × 3⁴²',C.teal,23));
    if(step===3)scene+=mark('divisors-extract-six-powers',label(150,246,'16 × 6⁴²',C.teal,23)+
      write(357,247,['16 + 42 = 58'],t,{size:21}));
    return scene;
  }
  leastFromDivisorCount.prompt=['약수 개수를 인수분해해 소인수의 지수를 정하자.',
    'Factor the divisor count to determine the prime exponents.',
    '分解约数个数，从而确定素因数的指数。'];

  function specialFractionDenominators(step,t,locale){
    let scene=mark('special-fractions-denominator-pair',
      frac(134,74,'15 − b','b',{color:C.blue,size:23})+label(289,78,'b = 1, 2, …, 14',C.muted,19));
    if(step>=2)scene+=mark('special-fractions-denominator-one',
      label(109,133,words(locale,'분모 1','Denominator 1','分母为1'),C.muted,17)+label(327,133,'4, 6, 8, 16, 18, 28',C.blue,17));
    if(step>=3)scene+=mark('special-fractions-denominator-two',
      label(109,180,words(locale,'분모 2','Denominator 2','分母为2'),C.muted,17)+label(327,180,'1, 2, 3, 7, 8, 13',C.teal,17));
    if(step===4)scene+=mark('special-fractions-distinct-sums',write(240,254,['6 + 6 − 1 = 11'],t,{size:24}));
    return scene;
  }
  specialFractionDenominators.prompt=['합이 정수가 되는 두 분수를 기약분수의 분모에 따라 묶어 보자.',
    'Group pairs that add to integers by their reduced denominators.',
    '按最简分数的分母分类，找出和为整数的分数组合。'];

  function powerTwoMinusOne(step,t,locale){
    let scene=mark('largest-prime-difference-of-squares',
      label(240,58,'16383 = 128² − 1',C.ink,24)+label(240,105,'127 × 129 = 127 × 3 × 43',C.blue,22));
    if(step>=2)scene+=mark('largest-prime-test-divisors',
      label(240,158,'√127 < 12',C.blue,21)+label(240,191,'2, 3, 5, 7, 11',C.muted,21));
    if(step===3)scene+=mark('largest-prime-digit-sum',write(240,260,['1 + 2 + 7 = 10'],t,{size:23}));
    return scene;
  }
  powerTwoMinusOne.prompt=['제곱의 차로 인수분해하고 가장 큰 인수가 소수인지 확인하자.',
    'Factor the difference of squares and check that the largest factor is prime.',
    '用平方差分解，再判断最大的因数是不是质数。'];

  function magicalWeightedGroups(step,t,locale){
    let scene=mark('magical-knight-shares',
      rect(55,77,106,55,{rx:6,fill:'#f4e1d5'})+rect(161,77,264,55,{rx:6,fill:'#e1edf8'})+
      frac(108,101,'2','7',{color:C.gold,size:19})+frac(289,101,'5','7',{color:C.blue,size:19})+
      label(108,155,'2p',C.gold,21)+label(289,155,'p',C.blue,21));
    if(step>=2)scene+=mark('magical-knights-weighted-sum',
      frac(103,210,'9p','7',{color:C.blue,size:20})+label(157,216,'=',C.muted)+
      frac(203,210,'1','6',{color:C.blue,size:20})+label(263,216,'→',C.muted,20)+
      label(312,216,'p =',C.blue,20)+frac(374,210,'7','54',{color:C.blue,size:20}));
    if(step===3)scene+=mark('magical-knights-red-fraction',label(186,266,'2p =',C.gold,20)+
      frac(269,260,'7','27',{color:C.teal,size:23}));
    return scene;
  }
  magicalWeightedGroups.prompt=['빨간 기사와 파란 기사의 비율로 가중 평균을 구하자.',
    'Weight each group’s magical fraction by its share of all knights.',
    '按红蓝两组骑士所占的比例计算加权平均。'];

  function logicNumbers(step,t,locale){
    let scene=mark('numbers-remove-endpoints',label(240,62,'1, 2, …, 39, 40',C.ink,23)+
      label(240,105,'2 ≤ A ≤ 39',C.blue,21));
    if(step>=2)scene+=mark('numbers-bob-prime',label(154,155,'B: 1, 2, 39, 40',C.blue,21)+label(360,155,'B = 2',C.teal,22));
    if(step>=3)scene+=mark('numbers-alice-square',label(144,204,'203 ≤ A + 200 ≤ 239',C.blue,18)+label(357,204,'225 = 15²',C.teal,21));
    if(step===4)scene+=mark('numbers-sum-determined',write(240,268,['2 + 25 = 27'],t,{size:25}));
    return scene;
  }
  logicNumbers.prompt=['앨리스와 밥의 말을 순서대로 적용해 가능한 수를 좁혀 보자.',
    'Use Alice’s and Bob’s statements in order to narrow the possible numbers.',
    '依次利用爱丽丝和鲍勃的陈述缩小可能数值。'];

  function threeSquaredDifferences(step,t,locale){
    let scene=mark('squares-rewrite-expression',
      label(240,62,'x² + y² + z² − xy − yz − zx',C.ink,23)+
      frac(240,113,'(x − y)² + (y − z)² + (z − x)²','2',{color:C.blue,size:21}));
    if(step>=2)scene+=mark('squares-integer-possibilities',label(240,181,'1 + 1 + 0 = 2',C.teal,24));
    if(step===3)scene+=mark('squares-choice-d',label(240,251,'x = z,  y − 1 = x',C.teal,25));
    return scene;
  }
  threeSquaredDifferences.prompt=['식을 두 수의 차를 제곱한 항 세 개의 합으로 바꾸자.',
    'Rewrite the expression using the three squared differences.',
    '把原式化为三个差的平方和。'];

  function productDivisibleByFour(step,t,locale){
    let scene=mark('dice-no-factor-two',
      label(145,68,words(locale,'2가 한 번도 안 나오는 경우','No factor of 2','没有因数2'),C.muted,17)+
      label(150,110,'1, 3, 5',C.blue,23)+frac(345,104,'1','64',{color:C.blue,size:22}));
    if(step>=2)scene+=mark('dice-exactly-one-factor-two',
      label(145,166,words(locale,'2가 한 번만 곱해지는 경우','Exactly one factor of 2','恰有一个因数2'),C.muted,17)+
      label(148,207,'2, 6',C.gold,23)+frac(344,200,'4','64',{color:C.blue,size:22}));
    if(step===3)scene+=mark('dice-product-divisibility-complement',
      label(124,263,'1 −',C.ink,22)+frac(185,256,'5','64',{color:C.blue,size:20})+
      label(238,263,'=',C.muted,20)+frac(309,256,'59','64',{color:C.teal,size:23}));
    return scene;
  }
  productDivisibleByFour.prompt=['곱에 인수 2가 두 개 미만인 경우를 빼자.',
    'Subtract products that contain fewer than two factors of 2.',
    '减去质因数2的个数不足两个的情况。'];

  function adjacentSwapsExpectation(step,t,locale){
    const o=[140,152],pts=Array.from({length:5},(_,i)=>polar(o,85,90-i*72));
    let scene=poly(pts,C.line,'none',1.5)+pts.map((p,i)=>vertex(p,String(i+1),
      (p[0]-o[0])*.16,(p[1]-o[1])*.16+5,C.blue)).join('');
    scene+=mark('swaps-fixed-first-pair',segment(pts[0],pts[1],C.blue,4)+
      note(357,65,locale,'첫 교환은 하나로 고정','Fix the first swap','固定第一次交换'));
    if(step>=2)scene+=mark('swaps-repeat-or-overlap',segment(pts[4],pts[0],C.teal,3)+segment(pts[1],pts[2],C.teal,3)+
      label(357,115,'1 × 5 + 2 × 2',C.teal,20));
    if(step===3)scene+=mark('swaps-disjoint-and-average',
      segment(pts[2],pts[3],C.gold,3)+segment(pts[3],pts[4],C.gold,3)+
      frac(357,187,'5 + 2 × 2 + 2 × 1','5',{color:C.blue,size:18})+
      label(357,247,'= 2.2',C.teal,25));
    return scene;
  }
  adjacentSwapsExpectation.prompt=['두 번째 교환이 첫 교환과 몇 자리를 공유하는지 나누어 보자.',
    'Group the second swaps by how many positions they share with the first.',
    '按第二次交换与第一次共享几个位置来分类。'];

  function leadingDigitsFromRoots(step,t,locale){
    let scene=mark('roots-bound-by-place-value',label(240,53,'7 × 10³¹² < N < 8 × 10³¹²',C.ink,23));
    if(step>=2)scene+=mark('roots-exact-place-exponents',
      label(121,110,words(locale,'제곱근','Square root','平方根'),C.muted,17)+label(352,110,'2',C.teal,22)+
      label(134,148,words(locale,'세제곱근, 네제곱근, 여섯제곱근','Third, fourth and sixth roots','三次、四次和六次方根'),C.muted,15)+
      label(352,148,'1, 1, 1',C.teal,21));
    if(step>=3)scene+=mark('roots-fifth-digit',
      label(126,198,'312 = 5 × 62 + 2',C.blue,19)+label(365,198,'3⁵ < 700 < 800 < 4⁵',C.blue,17));
    if(step===4)scene+=mark('roots-leading-digit-sum',write(240,261,['2 + 1 + 1 + 3 + 1 = 8'],t,{size:22}));
    return scene;
  }
  leadingDigitsFromRoots.prompt=['10의 거듭제곱을 떼어 낸 뒤 앞자리 숫자가 들어갈 구간을 찾자.',
    'Separate the power of ten, then bound the leading digit.',
    '先分离10的幂，再确定首位数字的范围。'];

  function conditionalDieWinner(step,t,locale){
    let scene=mark('dice-winner-symmetry',label(158,48,words(locale,'휴고가 이길 확률','Hugo’s chance of winning','Hugo 获胜的概率'),C.muted,18)+
      frac(347,45,'1','4',{color:C.blue,size:20}));
    if(step>=2)scene+=mark('dice-first-five-tie-counts',
      [64,48,12,1].map((n,i)=>{
        const x=80+105*i;
        return rect(x-42,95,84,73,{rx:7,fill:'#e7f1f9'})+
          label(x,115,'k = '+i,C.muted,14)+label(x,142,String(n),C.blue,22)+
          (step>=3?label(x,162,['× 1','× ½','× ⅓','× ¼'][i],C.teal,15):'');
      }).join(''));
    if(step>=3)scene+=mark('dice-winner-joint-probability',frac(240,210,'41','576',{color:C.blue,size:21}));
    if(step===4)scene+=mark('dice-winner-conditional-probability',frac(134,264,'41','576',{color:C.blue,size:15})+
      label(183,268,'÷',C.muted)+frac(229,264,'1','4',{color:C.blue,size:15})+
      label(279,268,'=',C.muted)+frac(337,264,'41','144',{color:C.teal,size:18}));
    return scene;
  }
  conditionalDieWinner.prompt=['첫 눈이 5일 때, 최고 점수에서 동점인 사람 수에 따라 나누자.',
    'When the first roll is 5, classify outcomes by the number tied for first.',
    '首次掷出5时，按并列第一的人数分类。'];

  function productsModuloThree(step,t,locale){
    let scene=mark('product-residue-classes',
      rect(55,49,162,53,{rx:6,fill:'#e8f1f9'})+rect(263,49,162,53,{rx:6,fill:'#e2f0ea'})+
      label(136,82,'1: A',C.blue,22)+label(343,82,'2: B',C.teal,22));
    if(step>=2)scene+=mark('product-residue-binomial',label(240,137,'2Sₙ ≡ (A − B)² − A − B',C.blue,22));
    if(step>=3)scene+=mark('product-residue-substitute',label(127,188,'n = 3q + r',C.ink,20)+
      label(341,188,'n ≡ 0, 1, 8 (mod 9)',C.teal,20));
    if(step===4)scene+=mark('product-residue-ten-values',
      label(240,234,'8, 9, 10, 17, 18, 19, 26, 27, 28, 35',C.blue,18)+
      write(240,278,['197'],t,{size:24}));
    return scene;
  }
  productsModuloThree.prompt=['3으로 나눈 나머지가 1과 2인 수를 각각 세어 보자.',
    'Count the numbers in the two nonzero residue classes modulo 3.',
    '分别统计除以3余1和余2的数。'];

  function twoColouredFiveCycles(step,t,locale){
    const o=[126,146],pts=Array.from({length:5},(_,i)=>polar(o,88,90-i*72));
    let scene='';
    if(step===1)scene+=mark('colour-star-three-edges',
      [1,2,3].map(i=>segment(pts[0],pts[i],'#b64b3d',3)).join('')+poly([pts[1],pts[2],pts[3]],C.blue,'none',2)+
      note(346,124,locale,'세 변이 같은 색이면','Three same-colour edges','三条边同色时')+
      note(346,157,locale,'한 색 삼각형이 생겨요.','force a one-colour triangle.','必出现单色三角形。'));
    if(step>=2)scene+=mark('colour-red-five-cycle',poly(pts,'#b64b3d','none',3));
    if(step>=3)scene+=mark('colour-blue-five-cycle',poly([0,2,4,1,3].map(i=>pts[i]),C.blue,'none',2.6)+
      label(347,142,'4! ÷ 2 = 12',C.blue,23));
    if(step===4)scene+=mark('colour-triangle-probability',
      label(281,229,'1 −',C.ink,21)+frac(323,223,'12','1024',{color:C.blue,size:17})+
      label(370,229,'=',C.muted,21)+frac(419,223,'253','256',{color:C.teal,size:19}));
    return scene+pts.map((p,i)=>vertex(p,String(i+1),(p[0]-o[0])*.16,(p[1]-o[1])*.16+4,C.ink)).join('');
  }
  twoColouredFiveCycles.prompt=['단색 삼각형이 생기지 않으려면 각 꼭짓점에 어떤 변이 모여야 할까?',
    'Find which edges must meet at each vertex to avoid a one-colour triangle.',
    '为避免单色三角形，看看每个顶点应连接哪些颜色的边。'];

  function cubeColouringRotationClasses(step,t,locale){
    const rows=[
      [words(locale,'그대로 두기','Identity','恒等旋转'),1,70],
      [words(locale,'면 중심축 90°','Face-axis quarter turns','面心轴四分之一转'),6,2],
      [words(locale,'180° 회전','Half turns','半转'),9,6],
      [words(locale,'꼭짓점축 회전','Vertex-axis turns','顶点轴旋转'),8,4]
    ];
    let scene=mark('rotations-average-fixed',
      label(113,49,words(locale,'회전 종류','Rotation type','旋转类型'),C.muted,17)+
      label(277,49,words(locale,'개수','Number','次数'),C.muted,17)+
      label(390,49,words(locale,'그대로인 색칠','Fixed colourings','固定涂色数'),C.muted,16));
    for(const [i,[name,n,fixed]] of rows.slice(0,step===1?0:step===2?2:step===3?3:4).entries()){
      const y=88+42*i;
      scene+=mark('rotation-class-'+i,rect(30,y-23,419,37,{rx:5,fill:i%2?'#e2f0e9':'#e8f0f8'})+
        label(113,y,name,C.blue,16)+label(277,y,String(n),C.blue,19)+label(390,y,String(fixed),C.teal,20));
    }
    if(step===5)scene+=mark('rotation-class-count-result',frac(191,260,'70 + 6 × 2 + 9 × 6 + 8 × 4','24',{color:C.blue,size:17})+
      label(390,267,'= 7',C.teal,23));
    return scene;
  }
  cubeColouringRotationClasses.prompt=['회전해도 바뀌지 않는 색칠 수를 회전의 종류별로 세자.',
    'Count the colourings fixed by each type of cube rotation.',
    '按正方体旋转的类型，数出旋转后不变的涂色。'];

  window.GFIELDProcessAMC10D2021=Object.freeze({
    1:sumByPlace,2:gridTriangles,3:differenceOfFractions,4:temperatureDifference,
    5:convertPowerBase,6:leastFromDivisorCount,7:specialFractionDenominators,8:powerTwoMinusOne,
    9:magicalWeightedGroups,10:logicNumbers,11:reflectedHexagon,12:threeSquaredDifferences,
    13:stackedSquares,14:productDivisibleByFour,15:perpendicularSquare,16:adjacentSwapsExpectation,
    17:twoMirrors,18:rotatedSquareUnion,19:leadingDigitsFromRoots,20:conditionalDieWinner,
    21:crossingPolygons,22:productsModuloThree,23:twoColouredFiveCycles,
    24:cubeColouringRotationClasses,25:inscribedRectangles
  });
})();
