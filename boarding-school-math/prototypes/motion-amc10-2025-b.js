(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const mark=(id,body)=>group(body,'data-mark="'+id+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const seg=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const progress=(step,n,t)=>step===n?part(t,0,.85):1;
  const draw=(a,b,p,color=C.teal,width=3)=>seg(a,[mix(a[0],b[0],p),mix(a[1],b[1],p)],color,width);
  const shape=(tag,points,color,fill,width)=>'<'+tag+' points="'+points.map(p=>p.join(',')).join(' ')+'" fill="'+fill+'" stroke="'+color+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const poly=(p,c,f='none',w=2)=>shape('polygon',p,c,f,w);
  const path=(p,c,w=2)=>shape('polyline',p,c,'none',w);
  const point=(p,name,dx,dy,color=C.ink)=>dot(...p,3.1,{fill:color})+label(p[0]+dx,p[1]+dy,name,color,15);
  const rad=a=>a*Math.PI/180;
  const polar=([x,y],r,a)=>[x+r*Math.cos(rad(a)),y-r*Math.sin(rad(a))];
  const arc=(o,r,a,b)=>Array.from({length:65},(_,i)=>polar(o,r,mix(a,b,i/64)));
  const outline=(p,r,color,fill='none')=>dot(...p,r,{fill,stroke:color,width:1.7});

  function circumcentre(step,t){
    const o=[147,146],r=100,angleB=140-2*Math.asin(10/18*Math.sin(rad(50)))*180/Math.PI;
    const [a,b,c]=[140,angleB,40].map(angle=>polar(o,r,angle));
    let art=outline(o,r,C.line,'#f5f8fa')+poly([a,b,c],C.ink)+point(a,'A',-12,-5)+point(b,'B',0,-11)+point(c,'C',13,-5);
    art+=mark('obtuse-inscribed-major-arc',path(arc(o,r,140,140+260*progress(step,1,t)),C.blue,2.8)+
      label(376,89,'∠ABC = 130°',C.blue,20)+label(376,123,'360° − 260° = 100°',C.blue,20));
    if(step===2)art+=mark('obtuse-isosceles-radius-angle',poly([a,o,c],C.teal,'#d9eeea')+point(o,'O',0,19,C.teal)+
      path(arc(o,20,40,140),C.teal,2.2)+label(376,196,'∠CAO',C.teal,21)+write(376,237,['40°'],t,{size:23}));
    return art;
  }
  circumcentre.prompt=['큰 호 AC의 각도에서 작은 중심각을 구하고, 두 반지름으로 만든 삼각형을 보자.','Use the major arc AC to find the smaller central angle and mark the triangle formed by the radii.','用优弧 AC 的弧度数求较小的圆心角，再看由两条半径形成的三角形。'];

  function squareTrapezium(step,t){
    const at=([x,y])=>[52+96*x,247-96*y],a=Math.sqrt(17)-3,h=1+a/3;
    let art=poly([[0,0],[2,0],[2,2],[0,2]].map(at),C.line,'#f6f9fb');
    art+=mark('trapezium-lower-region',poly([[0,0],[2,0],[2,5/3],[0,1]].map(at),C.blue,'#e1ecf6')+
      frac(386,70,8,3,{color:C.blue,size:18})+label(155,67,'y = x ÷ 3 + 1',C.blue,15));
    if(step>=2)art+=mark('trapezium-left-half',poly([[0,0],[a,0],[a,h],[0,1]].map(at),C.teal,'#d9eeea')+
      draw(at([a,0]),at([a,2]),progress(step,2,t),C.gold,2)+label(at([a,0])[0],266,'a',C.gold,16)+
      label(369,138,'a +',C.teal,19)+frac(411,132,'a²',6,{color:C.teal,size:16})+label(443,139,'=',C.teal)+frac(468,132,4,3,{color:C.teal,size:16}));
    if(step===3)art+=mark('trapezium-positive-split',label(383,196,'a = √17 − 3',C.gold,19)+write(381,245,['17 + 3 = 20'],t,{size:24}));
    return art;
  }
  squareTrapezium.prompt=['직선 아래 사다리꼴 전체와 x = a 왼쪽 부분의 넓이를 비교해 보자.','Compare the whole trapezium below the line with the part to the left of x = a.','比较直线下方整个梯形与 x = a 左侧的面积。'];

  function fenceRoutes(step,t){
    const at=([x,y])=>[153+9*x,93-9*y],p=at([0,-15]),west=at([-8,0]),locked=at([0,0]),box=at([25/7,0]),east=at([25/7+9,0]);
    let art=seg(at([-12,0]),at([15.6,0]),C.line,2.5)+point(locked,'0',-7,-13)+point(p,'F',-12,12)+
      label(west[0],68,'−8',C.blue,16)+label(box[0],69,'x',C.gold,16)+label(east[0],68,'x + 9',C.teal,16);
    art+=mark('fence-west-distance',draw(p,west,progress(step,1,t),C.blue,2.8)+seg(west,box,C.blue,2.8)+
      seg(locked,p,C.line,1.5,'4 3')+label(107,164,'17',C.blue,17)+label(145,117,'x + 8',C.blue,15));
    if(step>=2)art+=mark('fence-east-distance',draw(p,east,progress(step,2,t),C.teal,2.8)+seg(box,east,C.teal,2.8)+
      label(230,117,'9',C.teal,16)+label(393,142,'√((x + 9)² + 225)',C.teal,15)+label(393,169,'= x + 16',C.teal,19));
    if(step===3)art+=mark('fence-equal-distance',label(347,223,'x =',C.gold,18)+frac(403,216,25,7,{color:C.gold,size:22}));
    return art;
  }
  fenceRoutes.prompt=['서쪽 문으로 가는 길과 동쪽 문으로 가는 길을 각각 그려 보자.','Trace the route through the west gate and the route through the east gate.','分别画出经过西门和东门的路线。'];

  function diskRatios(step,t){
    const r=20,v=Math.sqrt(3),circle=p=>outline(p,r,C.teal,'#deeee9');
    const at=(o,[x,y])=>[o[0]+r*x,o[1]-r*y];
    const triangle=[100,175],rhombus=[250,146],hex=[402,146];
    const side=2*(1+v);
    const verticesT=[[-side/2,0],[side/2,0],[0,side*v/2]].map(p=>at(triangle,p));
    const verticesR=[[0,3],[v,0],[0,-3],[-v,0]].map(p=>at(rhombus,p));
    const verticesH=Array.from({length:6},(_,i)=>polar(hex,2*v*r,60*i));
    const tCentres=[[-1,1],[1,1],[0,1+v]].map(p=>at(triangle,p));
    const rCentres=[[0,-1],[0,1]].map(p=>at(rhombus,p));
    const hCentres=Array.from({length:6},(_,i)=>polar(hex,2*r,30+60*i));
    let art=poly(verticesT,C.line)+poly(verticesR,C.line)+poly(verticesH,C.line)+
      [...tCentres,...rCentres,...hCentres].map(circle).join('');
    art+=mark('disk-triangle-side',seg(...tCentres.slice(0,2),C.blue,2)+
      label(100,199,'2r(1 + √3)',C.blue,17)+label(100,226,'T',C.ink,20));
    if(step>=2)art+=mark('disk-rhombus-long-diagonal',draw(verticesR[0],verticesR[2],progress(step,2,t),C.gold,2)+
      label(265,152,'6r',C.gold,16)+label(250,226,'R',C.ink,20));
    if(step>=3)art+=mark('disk-hexagon-apothem',draw(hex,[hex[0],hex[1]-3*r],progress(step,3,t),C.gold,2)+
      label(417,114,'3r',C.gold,16)+label(402,226,'H',C.ink,20)+label(323,247,'H = R',C.teal,18));
    if(step===4)art+=mark('disk-area-comparison',write(250,280,['H = R < T'],t,{size:22}));
    return art;
  }
  diskRatios.prompt=['원 중심 사이의 거리와 다각형의 변 길이를 연결해 세 가지 넓이 비를 비교해 보자.','Relate disk-centre distances to the polygon sides, then compare the three area fractions.','把相邻圆心的距离与多边形边长联系起来，再比较三个面积比。'];

  function altitudeMedian(step,t){
    const at=([x,y])=>[66+122*x,257-122*y];
    const [a,b,c,h,p,m]=[[0,Math.sqrt(3)],[1,0],[0,0],[.75,Math.sqrt(3)/4],[3/7,Math.sqrt(3)/7],[.5,0]].map(at);
    let art=poly([a,b,c],C.blue,'#f4f7fa')+point(a,'A',-11,-7)+point(b,'B',10,14)+point(c,'C',-11,14);
    art+=mark('altitude-median-perpendicular',draw(c,h,progress(step,1,t),C.teal,2.7)+point(h,'H',14,-6,C.teal)+
      label(371,78,'CH',C.teal,22));
    if(step>=2)art+=mark('altitude-median-intersection',draw(a,m,progress(step,2,t),C.gold,2.7)+point(p,'P',13,12,C.gold)+
      point(m,'M',0,17,C.gold)+label(343,144,'xₚ =',C.gold,19)+frac(402,138,3,7,{color:C.gold,size:17}));
    if(step===3)art+=mark('altitude-median-shorter-ratio',seg(p,h,C.teal,4.2)+
      seg([p[0],p[1]+24],[h[0],p[1]+24],C.teal,1.6)+seg([h[0],h[1]],[h[0],p[1]+24],C.line,1.3,'4 4')+
      frac(338,211,'PH','CH',{size:17,color:C.teal})+label(385,217,'=',C.teal,18)+frac(428,211,3,7,{color:C.teal,size:21}));
    return art;
  }
  altitudeMedian.prompt=['빗변에 내린 높이와 짧은 변의 중선을 그어 높이가 나뉘는 위치를 찾아보자.','Draw the altitude to the hypotenuse and the median to the short side to locate the split.','画出斜边上的高与短直角边上的中线，找出分点。'];

  function oppositeSectors(step,t,locale){
    const o=[134,143],r=98,angles=[100,44,-8,-68,-127,-194];
    const centres=angles.map((a,i)=>polar(o,76,(a+(angles[i+1]??angles[0]-360))/2));
    let art=outline(o,r,C.line,'#f8fafb')+angles.map(a=>seg(o,polar(o,r,a),C.line,1.6)).join('');
    art+=mark('sector-parity-groups',centres.map((q,i)=>point(q,i+1,0,-10,i%2===0?C.blue:C.gold)).join(''));
    if(step>=2){
      const pair=(i,j,c,w=2)=>seg(centres[i],centres[j],c,w);
      art+=mark('sector-one-or-three-opposites',pair(0,3,C.teal,3)+pair(2,4,C.blue)+pair(1,5,C.gold)+
        label(374,100,['마주 보는 한 쌍 고르기','Choose one opposite pair','选一对正对扇形'][locale],C.teal,15)+
        label(378,134,['세 쌍 모두 마주 보기','Or use all three opposite pairs','或三对都正对'][locale],C.blue,14)+label(379,167,'3 + 1',C.ink,24));
    }
    if(step===3)art+=mark('sector-number-of-colourings',write(378,232,['4 × 6 = 24'],t,{size:22}));
    return art;
  }
  oppositeSectors.prompt=['같은 색이 들어갈 두 자리가 서로 이웃하지 않는지 번호를 따라 확인해 보자.','Follow the numbered positions and check which pairs of sectors can share a colour.','按编号检查哪些互不相邻的扇形可以涂同色。'];

  function pyramidWater(step,t,locale){
    const at=([x,y,z])=>[144+60*x+29*y,266+11*x-13*y-68*z];
    const layer=z=>[[-z/2,-z/2],[z/2,-z/2],[z/2,z/2],[-z/2,z/2]].map(([x,y])=>at([x,y,z]));
    const o=at([0,0,0]),[lower,middle,upper]=[1,2,3].map(layer);
    let art=upper.map((p,i)=>seg(lower[i],p,C.blue,1.7)).join('')+poly(upper,C.blue)+poly(lower,C.blue)+poly(middle,C.line);
    art+=mark('water-similar-pyramid-line',lower.map(p=>seg(o,p,C.muted,1.6,'5 4')).join('')+
      label(370,78,'1 : 2 : 3',C.blue,22));
    if(step>=2)art+=mark('water-three-volume-scales',poly([lower[0],lower[1],middle[1],middle[0]],C.teal,'#d9eeea')+
      poly([middle[0],middle[1],upper[1],upper[0]],C.gold,'#f2dfc8')+
      label(374,127,'1³ : 2³ : 3³',C.gold,20)+label(374,160,'7 : 19',C.teal,22));
    if(step===3)art+=mark('water-remaining-time',write(373,237,['95'],t,{size:26})+
      label(373,259,['분','minutes','分钟'][locale],C.teal,15));
    return art;
  }
  pyramidWater.prompt=['용기 아래로 모서리를 연장해, 같은 꼭짓점에서 시작하는 세 각뿔을 찾아보자.','Extend the side edges to find three similar pyramids with a common apex.','向下延长侧棱，找出同顶点的三个相似四棱锥。'];

  function fourSemicircles(step,t){
    const r=(Math.sqrt(3)-1)/2,at=([x,y])=>[47+208*x,251-208*y];
    const centres=[[r,0],[1,r],[1-r,1],[0,1-r]],angles=[0,90,180,270],o=at([.5,.5]),c=centres.map(at);
    let art=poly([[0,0],[1,0],[1,1],[0,1]].map(at),C.blue,'#f6f9fb')+
      outline(o,(Math.SQRT2-1)*r*208,C.teal,'#d9eeea');
    art+=c.map((p,i)=>path(arc(p,208*r,angles[i],angles[i]+180),C.blue,1.8)).join('');
    art+=mark('semicircle-four-adjacent-centres',draw(c[0],c[1],progress(step,1,t),C.gold,2.3)+
      point(c[0],'C₁',-3,19,C.blue)+point(c[1],'(1, r)',20,10,C.blue)+
      label(389,78,'(1 − r)² + r² = 4r²',C.blue,16));
    if(step>=2)art+=mark('semicircle-four-radius-root',label(339,132,'r =',C.gold,17)+frac(413,127,'√3 − 1',2,{color:C.gold,size:17}));
    if(step>=3)art+=mark('semicircle-four-central-distance',draw(o,c[0],progress(step,3,t),C.teal,2.6)+point(o,'O',11,-9,C.teal)+
      label(389,179,'OC₁ = √2r',C.teal,19));
    if(step===4)art+=mark('semicircle-four-inner-diameter',label(386,225,'(√3 − 1)(√2 − 1)',C.teal,16)+write(389,270,['3'],t,{size:21}));
    return art;
  }
  fourSemicircles.prompt=['이웃한 반원의 중심을 먼저 잇고, 정사각형 중심에서 반원 중심까지의 거리를 구해 보자.','First join adjacent semicircle centres, then measure from the square centre to one of them.','先连接相邻半圆圆心，再求正方形中心到其中一个半圆圆心的距离。'];

  function frogLine(step,t,locale){
    const pts=Array.from({length:5},(_,i)=>[60+i*94,145]);
    let art=seg(pts[0],pts[4],C.line,1.8)+pts.map((p,i)=>point(p,i,0,25,i===4?C.teal:C.ink)).join('');
    art+=mark('frog-line-first-jump',draw(pts[0],[pts[1][0]-6,145],progress(step,1,t),C.gold,2.8)+
      frac(108,117,1,2,{size:15,color:C.gold})+label(435,107,'p₄ = 1',C.teal,17));
    if(step>=2)art+=mark('frog-line-neighbour-equations',pts.slice(1,4).map(([x,y])=>path([[x-31,y-14],[x,y-27],[x+31,y-14]],C.blue,1.8)).join('')+
      label(248,70,'4pₙ = pₙ₋₁ + pₙ₊₁',C.blue,22));
    if(step===3)art+=mark('frog-line-scaled-probabilities',['p₀','2p₀','7p₀','26p₀','97p₀'].map((n,i)=>label(pts[i][0],201,n,C.teal,17)).join('')+
      label(220,252,['출발점의 확률','From the starting point','起点的到达概率'][locale],C.ink,17)+frac(353,244,1,97,{size:20,color:C.teal}));
    return art;
  }
  frogLine.prompt=['각 지점에서 한 번 뛰어 옮겨 갈 이웃과 사라질 가능성을 따로 생각해 보자.','For each position, account for the possible jumps to its neighbours and for disappearance.','分别考虑每个位置向相邻位置跳动或消失的情况。'];

  function foldedPath(step,t){
    const o=[50,244],u=11.1,at=([x,y])=>[o[0]+x*u,o[1]-y*u],p=[0,8/5],q=[10/3,4],hit=[20,16];
    const first=step===1, grid=[];
    for(let i=0;i<=(first?1:5);i++)for(let j=0;j<=(first?1:4);j++){
      if(i===(first?1:5)||j===(first?1:4))continue;
      const [x,y]=at([4*i,4*(j+1)]);
      grid.push(rect(x,y,4*u,4*u,{fill:(i+j)%2?'#f1f5fa':'#fff',stroke:i===0&&j===0?C.blue:C.line,width:1.3}));
    }
    let art=grid.join('');
    art+=mark('billiard-initial-direction',draw(at(p),at(q),progress(step,1,t),C.blue,2.8)+
      point(at(p),'P',-12,2,C.blue)+(first?point(at(q),'Q',5,-8,C.blue):'')+
      label(384,83,'(25, 18)',C.blue,23));
    if(step>=2)art+=mark('billiard-unfolded-grid',draw(at(q),at(hit),progress(step,2,t),C.teal,2.6)+
      label(384,138,'10 + 18a = 25b',C.teal,20));
    if(step>=3)art+=mark('billiard-first-corner',point(at(hit),'(20, 16)',-11,-11,C.gold)+
      label(385,184,'a = 5, b = 4',C.gold,19));
    if(step===4)art+=mark('billiard-folded-final-vertex',point(at([4,0]),'B',13,17,C.teal)+
      write(385,237,['(4, 0)'],t,{size:24}));
    return art;
  }
  foldedPath.prompt=['경로가 변에서 꺾이는 대신 정사각형을 뒤집어 같은 직선을 이어 보자.','Reflect the square across each edge so the path can continue in a straight line.','遇到边时翻转正方形，让路线沿同一条直线继续。'];

  const writeMath=(x,y,value,t,size=22)=>window.GFIELDInk2023.write(x,y,[value],t,{size});

  function countMugsOfCoffee(step,t){
    const x=56,w=388,unit=w/360,limit=x+350*unit,used=step===1?340:360;
    let art=mark('coffee-mug-twenty-gram-portions',rect(x,101,w,42,{fill:C.paper,stroke:C.line,width:1.3})+
      Array.from({length:used/20},(_,i)=>rect(x+i*20*unit,101,20*unit,42,{
        fill:i>=17?'#f4e6d0':C.light,stroke:i>=17?C.gold:C.teal,width:1.05
      })).join('')+seg([limit,81],[limit,164],C.ink,1.35,'4 3')+label(limit-6,68,'350 g',C.ink,18)+
      label(250,191,step===1?'17 × 20 = 340 g':'18 × 20 = 360 g',C.blue,22));
    if(step===2)art+=mark('coffee-mug-largest-count',label(146,239,'340 ≤ 350 < 360',C.ink,18)+
      writeMath(387,243,'17',t,25));
    return art;
  }
  countMugsOfCoffee.stepCount=2;

  function sumPeriodicSquareDigits(step,t){
    const values=[1,4,9,6,5,6,9,4,1,0];
    let art=mark('square-digits-one-period',values.map((value,i)=>{
      const x=54+43.5*i,extra=step===2&&i<5;
      return rect(x-18,75,36,44,{fill:extra?C.light:C.paper,stroke:extra?C.teal:C.line,width:1.2})+
        label(x,103,String(value),C.ink,17);
    }).join('')+label(250,42,'(n + 10)² ≡ n² (mod 10)',C.blue,20));
    if(step===1)art+=label(250,177,'1 + 4 + ··· + 0 = 45',C.teal,20);
    if(step>=2)art+=mark('square-digits-full-and-partial-blocks',label(250,164,'2025 = 202 × 10 + 5',C.blue,20)+
      label(250,198,'1 + 4 + 9 + 6 + 5 = 25',C.teal,17));
    if(step===3)art+=mark('square-digits-total-sum',writeMath(250,259,'202 × 45 + 25 = 9115',t,24));
    return art;
  }
  sumPeriodicSquareDigits.stepCount=3;

  function doubleBoundaryRowTotals(step,t){
    const row=(numbers,y,color)=>numbers.map((v,i)=>label(250+84*(i-(numbers.length-1)/2),y,v,color,18)).join('');
    let art=mark('boundary-sums-entries-used-twice',row(['10','11','1'],66,C.blue)+
      row(['10','21','12','1'],142,C.teal)+
      [[166,124],[166,208],[250,208],[250,292],[334,292],[334,376]].map(([x1,x2])=>
        seg([x1,75],[x2,119],C.line,1.3)).join(''));
    if(step>=2)art+=mark('boundary-sums-double-the-row',label(250,179,'10 + 21 + 12 + 1 = 2 × 22',C.blue,20));
    if(step===3)art+=mark('boundary-sums-eleventh-row-digits',label(250,218,'11 × 2⁹ = 5632',C.teal,19)+
      writeMath(250,265,'5 + 6 + 3 + 2 = 16',t,23));
    return art;
  }
  doubleBoundaryRowTotals.stepCount=3;

  function compareBaseSevenAndNine(step,t){
    let art=mark('numeral-bases-expand-both',label(133,58,'(ab)₇',C.blue,23)+label(362,58,'(ba)₉',C.teal,23)+
      label(133,99,'7a + b',C.blue,21)+label(247,99,'=',C.muted,19)+label(362,99,'9b + a',C.teal,21));
    if(step>=2)art+=mark('numeral-bases-bound-two-digits',label(127,154,'3a = 4b',C.ink,20)+
      label(350,154,'a = 4t,  b = 3t',C.teal,19)+label(350,195,'1 ≤ a, b ≤ 6',C.muted,18));
    if(step===3)art+=mark('numeral-bases-digit-sum',label(103,246,'t = 1',C.blue,19)+writeMath(314,246,'4 + 3 = 7',t,24));
    return art;
  }
  compareBaseSevenAndNine.stepCount=3;

  function matchPriceDigits(step,t){
    let art=mark('price-digits-place-value-in-cents',label(250,46,'A B B B A',C.ink,24)+
      label(250,89,'10001A + 1110B',C.blue,21)+label(250,126,'≡ 0 (mod 36)',C.muted,17));
    if(step>=2)art+=mark('price-digits-first-digit-six',label(158,174,'5A ≡ 0 (mod 6)',C.blue,18)+
      label(367,174,'A = 6',C.teal,20));
    if(step===3)art+=mark('price-digits-modulo-thirty-six',label(170,214,'30(1 + B) ≡ 0 (mod 36)',C.blue,16)+
      label(368,215,'B = 5',C.teal,18)+writeMath(250,265,'6 + 5 = 11',t,24));
    return art;
  }
  matchPriceDigits.stepCount=3;

  function countParityTriples(step,t){
    let art=mark('parity-triples-bound-the-sum',label(250,50,'u, v, w ≥ 0',C.ink,22)+
      label(250,86,'u + v + w ≤ 4',C.blue,21));
    if(step>=2)art+=mark('parity-triples-pairwise-even',label(102,134,'x = 2 −',C.ink,18)+
      frac(172,128,'v + w','2',{size:17,color:C.blue})+
      label(365,135,'u ≡ v ≡ w (mod 2)',C.teal,18));
    if(step>=3)art+=mark('parity-triples-count-evens-and-odds',label(145,183,'0, 1, 2  →  1, 3, 6',C.blue,18)+
      label(381,183,'(1, 1, 1)  →  1',C.teal,18));
    if(step===4)art+=mark('parity-triples-total-eleven',writeMath(250,251,'1 + 3 + 6 + 1 = 11',t,24));
    return art;
  }
  countParityTriples.stepCount=4;

  function simplifyRationalIntegerValues(step,t){
    let art=mark('rational-values-keep-exclusions',frac(250,70,'(n + 1)(n − 2)(n − 4)','(n + 1)(n − 3)(n − 4)',{size:17,color:C.blue})+
      label(250,123,'n ≠ −1, 3, 4',C.gold,19));
    if(step>=2)art+=mark('rational-values-unit-reciprocal',label(164,182,'1 +',C.ink,19)+
      frac(219,174,'1','n − 3',{color:C.teal,size:19})+label(353,181,'n − 3 = ±1',C.ink,18));
    if(step===3)art+=mark('rational-values-discard-four',label(120,243,'n = 4',C.muted,19)+
      seg([87,236],[152,236],C.gold,2)+writeMath(355,247,'n = 2',t,24));
    return art;
  }
  simplifyRationalIntegerValues.stepCount=3;

  function countTwoUnchangedAssignments(step,t){
    const ring=(sequence,origin,color)=>{
      const radius=37;
      const points=sequence.map((_,i)=>polar(origin,radius,90-i*360/sequence.length));
      return points.map((p,i)=>seg(p,points[(i+1)%points.length],color,1.3)+
        point(p,sequence[i],0,-9,color)).join('');
    };
    let art=mark('assignments-choose-two-fixed',Array.from({length:6},(_,i)=>{
      const x=88+65*i;
      return rect(x-22,59,44,42,{fill:i<2?C.light:C.paper,stroke:i<2?C.teal:C.line,width:1.15})+
        label(x,86,String(i+1),i<2?C.teal:C.muted,17);
    }).join('')+label(250,132,'6 × 5 ÷ 2 = 15',C.blue,17));
    if(step===2)art+=mark('assignments-remaining-four-permuted',
      ring(['3','4'],[101,209],C.blue)+ring(['5','6'],[186,209],C.blue)+
      ring(['3','4','5','6'],[377,209],C.teal)+label(142,275,'3',C.blue,17)+label(377,275,'6',C.teal,17));
    if(step===3)art+=mark('assignments-probability-three-sixteenths',frac(195,206,'15 × (3 + 6)','720',{color:C.blue,size:20})+
      label(308,213,'=',C.muted,19)+frac(365,206,'3','16',{color:C.teal,size:22}));
    return art;
  }
  countTwoUnchangedAssignments.stepCount=3;

  function assignTallestAthletes(step,t){
    const groups=[['#e4edf6',C.blue],['#f3dfdb','#a44437'],['#e3f1ec',C.teal]];
    let art=mark('captains-three-distinct-groups',groups.map(([fill,color],i)=>{
      const x=113+137*i;
      return rect(x-56,61,112,56,{fill,stroke:color,width:1.25})+
        [0,1,2].map(j=>dot(x+29*(j-1),89,7,{fill:step>=2&&j===1?color:C.paper,stroke:color,width:1.15})).join('');
    }).join(''));
    if(step>=2)art+=mark('captains-successive-colours',frac(285,175,'6','8',{size:18,color:C.blue})+
      label(327,182,'×',C.muted,17)+frac(373,175,'3','7',{size:18,color:C.teal}));
    if(step===3)art+=mark('captains-probability-nine-twenty-eighths',label(316,241,'=',C.muted,18)+
      frac(375,235,'9','28',{size:23,color:C.teal}));
    return art;
  }
  assignTallestAthletes.stepCount=3;

  function telescopeTwoApart(step,t){
    const pair=(left,right,y)=>frac(154,y,'1',left,{size:16,color:C.blue})+
      label(249,y+5,'−',C.muted,18)+frac(345,y,'1',right,{size:16,color:C.teal});
    let art=mark('series-two-place-partial-fractions',pair('4k(k + 2)','4(k + 2)(k + 4)',57));
    if(step===2)art+=mark('series-two-place-cancellations',
      ['1','2','3','4'].map((v,i)=>label(84+107*i,120,v,C.muted,16)).join('')+
      ['12','32','60','96'].map((d,i)=>frac(84+107*i,158,'1',d,{size:16,color:C.blue})).join('')+
      ['60','96'].map((d,i)=>frac(298+107*i,218,'−1',d,{size:16,color:C.teal})).join('')+
      [298,405].map(x=>draw([x-25,238],[x+25,139],progress(step,2,t),C.gold,2)).join(''));
    if(step===3)art+=mark('series-two-place-sum',frac(104,147,'1','12',{size:20,color:C.blue})+
      label(151,153,'+',C.ink,18)+frac(200,147,'1','32',{size:20,color:C.blue})+
      label(249,153,'=',C.muted,18)+frac(308,147,'11','96',{size:23,color:C.teal})+
      writeMath(250,237,'11 + 96 = 107',t,24));
    return art;
  }
  telescopeTwoApart.stepCount=3;

  function boundNumberOfPositiveTerms(step,t){
    let art=mark('decreasing-terms-first-k-sum',label(250,50,'Aₖ = 2028 − k',C.blue,20)+
      label(250,88,'Sₖ = k(2028 − k)',C.teal,21));
    if(step>=2)art+=mark('decreasing-terms-last-positive',label(250,129,'xₖ = Sₖ − Sₖ₋₁ = 2029 − 2k',C.ink,19)+
      label(128,180,'x₁₀₁₄ = 1',C.teal,18)+label(368,180,'x₁₀₁₅ = −1',C.gold,18));
    if(step===3)art+=mark('decreasing-terms-three-starting-values',label(250,215,'2030 > 2023 > 2022 > 2021',C.blue,18)+
      writeMath(250,261,'n = 1014',t,24));
    return art;
  }
  boundNumberOfPositiveTerms.stepCount=3;

  function groupFloorSquareRootTerms(step,t){
    let art=mark('floor-roots-between-square-numbers',seg([73,96],[422,96],C.line,2)+
      draw([96,96],[385,96],progress(step,1,t),C.teal,3)+
      dot(96,96,4.5,{fill:C.teal})+dot(385,96,4.5,{fill:C.paper,stroke:C.teal,width:1.5})+
      label(96,128,'m²',C.blue,18)+label(385,128,'(m + 1)²',C.blue,18)+
      label(250,69,'(m + 1)² − m² = 2m + 1',C.teal,19));
    if(step>=2)art+=mark('floor-roots-combine-block-sums',label(250,177,'Σ m(2m + 1)   (m = 1, …, 44)',C.blue,18)+
      label(250,208,'44 × 15 × 89 + 22 × 45',C.ink,18));
    if(step===3)art+=mark('floor-roots-last-digit-five',label(175,256,'0 + 45 ≡ 5 (mod 10)',C.teal,19)+
      writeMath(405,257,'5',t,25));
    return art;
  }
  groupFloorSquareRootTerms.stepCount=3;

  const cycleColors={R:['#f3dfdb','#a44437'],B:['#e1eaf6','#28568e'],Y:['#f8edcc','#80601f']};
  function countNeighborColorings(step,t,locale){
    const names=[['빨','파','노'],['R','B','Y'],['红','蓝','黄']][locale];
    const grid=(x,y,cell,values)=>{
      return values.split('').map((value,i)=>{
        const left=x+(i%3)*cell,top=y+Math.floor(i/3)*cell,[fill,color]=cycleColors[value]||[C.paper,C.line];
        return rect(left,top,cell,cell,{fill,stroke:C.line,width:1.15})+
          (value==='.'?'':label(left+cell/2,top+cell*.66,names['RBY'.indexOf(value)],color,cell*.42));
      }).join('');
    };
    if(step<=2)return mark(step===1?'neighbor-colors-start-from-center':'neighbor-colors-three-edge-sequence',
      grid(69,47,69,step===1?'.BY.R....':'.BY.RR.YB')+
      ['RB','BY','YR'].map((pair,i)=>{
        const y=91+i*57;
        return [...pair].map((color,j)=>{
          const x=345+j*74,[fill,stroke]=cycleColors[color];
          return dot(x,y,12,{fill,stroke,width:1.15})+label(x,y+4,names['RBY'.indexOf(color)],stroke,11);
        }).join('')+label(382,y+6,'→',C.muted,17);
      }).join(''));
    if(step<=4){
      const patterns=step===3?['RBYRRRBYB','YBYRRRBYB']:['RBYYRRBYB','BBYYRRBYB'];
      return mark(step===3?'neighbor-colors-fourth-edge-red':'neighbor-colors-fourth-edge-yellow',
        patterns.map((v,i)=>grid(49+i*226,54,58,v)).join('')+label(250,270,'2',C.teal,21));
    }
    return mark('neighbor-colors-twelve-up-to-symmetry',
      ['RBYRRRBYB','YBYRRRBYB','RBYYRRBYB','BBYYRRBYB'].map((v,i)=>grid(25+i*118,76,32,v)).join('')+
      writeMath(250,237,'4 × 3 = 12',t,24));
  }
  countNeighborColorings.stepCount=5;

  function countDeficitsByPosition(step,t){
    const slot=i=>57+64.3*i;
    let art=mark('deficit-seven-nines',Array.from({length:7},(_,i)=>{
      const x=slot(i),even=i%2===1;
      return rect(x-23,72,46,44,{fill:step>=2?(even?C.light:'#e1eaf5'):C.paper,stroke:step>=2?(even?C.teal:C.blue):C.line,width:1.15})+
        label(x,100,'9',C.ink,19);
    }).join(''));
    if(step===1)art+=label(250,173,'63 − 61 = 2',C.blue,21)+writeMath(250,236,'7 + 21 = 28',t,24);
    if(step>=2)art+=mark('deficit-alternating-digit-sum',label(250,160,'9 − h + (2 − h) = 11 − 2h',C.blue,19)+
      label(250,197,'h = 0',C.teal,20));
    if(step===3)art+=mark('deficit-divisible-by-eleven-probability',frac(188,250,'3 + 3','28',{size:17,color:C.blue})+
      label(257,256,'=',C.muted,17)+frac(320,250,'3','14',{size:21,color:C.teal}));
    return art;
  }
  countDeficitsByPosition.stepCount=3;

  function locateMatchingTableEntries(step,t){
    const start=[73,55],end=[250,219];
    let art=mark('table-entries-row-and-column-order',rect(start[0],start[1],177,164,{fill:'#f1f5f8',stroke:C.line,width:1.3})+
      label(161,251,'j',C.muted,18)+label(50,140,'i',C.muted,18)+
      label(60,67,'1',C.muted,14)+label(49,215,'141',C.muted,14)+
      label(81,240,'1',C.muted,14)+label(244,240,'91',C.muted,14)+
      label(373,88,'91(i − 1) + j',C.blue,18)+label(373,123,'141(j − 1) + i',C.teal,18));
    if(step>=2)art+=mark('table-entries-column-congruence',label(372,167,'9i − 14j = −5',C.ink,18)+
      label(372,198,'j ≡ 1 (mod 9)',C.blue,18));
    if(step===3)art+=mark('table-entries-eleven-coincidences',Array.from({length:11},(_,i)=>dot(
      mix(start[0]+8,end[0]-8,i/10),mix(start[1]+8,end[1]-8,i/10),3.6,{fill:C.teal}
    )).join('')+writeMath(372,250,'11',t,25));
    return art;
  }
  locateMatchingTableEntries.stepCount=3;

  window.GFIELDProcessAMC10B2025=Object.freeze({
    1:countMugsOfCoffee,2:sumPeriodicSquareDigits,3:doubleBoundaryRowTotals,4:compareBaseSevenAndNine,
    5:circumcentre,6:squareTrapezium,7:fenceRoutes,8:matchPriceDigits,9:countParityTriples,10:simplifyRationalIntegerValues,
    11:countTwoUnchangedAssignments,12:diskRatios,13:altitudeMedian,14:assignTallestAthletes,15:telescopeTwoApart,
    16:oppositeSectors,17:boundNumberOfPositiveTerms,18:groupFloorSquareRootTerms,19:pyramidWater,
    20:fourSemicircles,21:countNeighborColorings,22:countDeficitsByPosition,23:locateMatchingTableEntries,
    24:frogLine,25:foldedPath
  });
})();
