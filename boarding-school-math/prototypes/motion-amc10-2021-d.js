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
        label(207,144,'30°',C.gold,15)+note(375,216,locale,'세 선이 만드는 삼각형 안에 있어요','Each segment stays in its triangle','每个弓形留在对应三角形内'));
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

  window.GFIELDProcessAMC10D2021=Object.freeze({
    2:gridTriangles,11:reflectedHexagon,13:stackedSquares,15:perpendicularSquare,17:twoMirrors,
    18:rotatedSquareUnion,21:crossingPolygons,25:inscribedRectangles
  });
})();
