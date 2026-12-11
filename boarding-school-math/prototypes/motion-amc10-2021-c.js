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

  function squareExterior(step,t,locale){
    const d=[190,122],a=[52,122],b=[52,260],c=[190,260],f=[108,122],e=polar(d,82,20);
    let art=poly([a,b,c,d],C.blue,'#edf4fb')+vertex(a,'A',-9,-10)+vertex(b,'B',-12,19)+
      vertex(c,'C',12,19)+vertex(d,'D',8,19)+vertex(f,'F',-1,-12)+vertex(e,'E',12,-8);
    art+=mark('angle-around-d',draw(d,e,step===1?part(t,0,.86):1,C.gold)+
      arc(d,33,-90,20,C.gold)+label(223,149,'110°',C.gold,16)+
      arc(d,29,20,180,C.teal)+label(181,86,'160°',C.teal,17)+
      label(373,124,'360° − 90° − 110° = 160°',C.teal,17));
    if(step>=2)art+=mark('isosceles-base-angle',draw(f,e,step===2?part(t,0,.85):1,C.teal)+
      arc(f,43,0,10,C.gold)+label(145,106,'10°',C.gold,16)+label(368,171,'DE = DF',C.blue,19)+
      label(369,207,'(180° − 160°) ÷ 2 = 10°',C.gold,17));
    if(step===3)art+=mark('square-exterior-angle',arc(f,26,10,180,C.blue)+label(102,78,'170°',C.blue,17)+
      note(371,242,locale,'한 직선 위의 두 각','Angles on a straight line','同一直线上的两个角')+
      label(370,269,'180° − 10° = 170°',C.blue,20));
    return art;
  }
  squareExterior.prompt=['점 D 주위의 각을 채우고, 이등변삼각형의 밑각을 찾아보자.',
    'Find the angle at D and use the isosceles triangle’s base angle.',
    '先求 D 处的角，再求等腰三角形的底角。'];

  function absoluteBoundaries(step,t,locale){
    const at=([x,y])=>[153+22*x,145-22*y];
    const diamond=r=>[[r,0],[0,r],[-r,0],[0,-r]].map(at);
    const sample=Array.from({length:101},(_,i)=>{const x=-4.65+.093*i;return at([x,3-x*x/3]);});
    let art=segment(at([-5.5,0]),at([5.5,0]),C.line,1.35)+segment(at([0,-5.6]),at([0,5.5]),C.line,1.35)+
      path(sample,C.blue,2.5)+poly(diamond(3),C.teal)+poly(diamond(5),C.gold)+
      label(369,104,'y = 3 − x² ÷ 3',C.blue,19)+label(369,138,'|x| + |y| = 3',C.teal,19)+
      label(369,171,'|x| + |y| = 5',C.gold,19);
    if(step===1)art+=mark('absolute-two-boundaries',note(369,227,locale,'먼저 x ≥ 0을 보아요','Start with x ≥ 0','先看 x ≥ 0'));
    if(step>=2)art+=mark('inner-absolute-crossings',dot(...at([0,3]),4.5,{fill:C.teal})+dot(...at([3,0]),4.5,{fill:C.teal}));
    const x=(Math.sqrt(105)-3)/2,y=3-x*x/3;
    if(step>=3)art+=mark('outer-absolute-crossing',dot(...at([x,y]),4.5,{fill:C.gold}));
    if(step===4)art+=mark('five-parabola-crossings',dot(...at([-3,0]),4.5,{fill:C.teal})+dot(...at([-x,y]),4.5,{fill:C.gold})+
      write(370,236,['1 + 2 + 2 = 5'],t,{size:23}));
    return art;
  }
  absoluteBoundaries.prompt=['포물선과 두 경계가 만나는 점을 오른쪽부터 찾아보자.',
    'Find the intersections with the two boundaries, starting on the right.',
    '从右半平面开始，找出抛物线与两条边界的交点。'];

  function panelHeight(step,t,locale){
    const o=[152,145],p=Array.from({length:6},(_,i)=>polar(o,100,60-i*60));
    const [a,b,c,d,e,f]=p,m=blend(a,c,.5);
    let art=poly(p,C.blue,'#edf4fb')+
      [[a,'A',9,-15],[b,'B',21,6],[c,'C',11,20],[d,'D',-8,21],[e,'E',-19,5],[f,'F',-8,-14]].map(([v,n,x,y])=>vertex(v,n,x,y)).join('');
    art+=mark('panel-height-midpoint',segment(a,c,C.muted,2,'4 4')+vertex(m,'M',-10,22,C.teal)+
      label(a[0]-17,a[1]+20,'12',C.blue,16)+label(c[0]-20,c[1]-9,'10',C.blue,16)+
      note(377,108,locale,'A와 C의 중점 높이','Height halfway from A to C','A 与 C 中点的高度')+
      label(376,141,'(12 + 10) ÷ 2 = 11',C.teal,19));
    if(step>=2)art+=mark('panel-fourfold-distance',draw(b,e,step===2?part(t,0,.88):1,C.gold)+vertex(m,'M',-9,22,C.teal)+
      label(377,187,'BE = 4 × BM',C.gold,22));
    if(step===3)art+=mark('panel-height-e',label(b[0]-5,b[1]-15,'9',C.blue,16)+label(e[0]+8,e[1]-17,'17',C.teal,18)+
      write(377,243,['9 + 4 × 2 = 17'],t,{size:21}));
    return art;
  }
  panelHeight.prompt=['A와 C 사이의 중점 높이를 구해 E까지의 변화를 따라가 보자.',
    'Find the height at the midpoint of AC and extend the change to E.',
    '先求 AC 中点处的高度，再沿直线求 E 处的高度。'];

  function rollingDisks(step,t,locale){
    const side=145,unit=side/6,x=76,y=79;
    const base=rect(x,y,side,side,{fill:'none',stroke:C.ink,width:1.8});
    let art;
    if(step===1){
      art=mark('disk-inside-band',rect(x,y,side,side,{rx:unit,fill:'#dbeee9',stroke:C.teal,width:2})+
        rect(x+2*unit,y+2*unit,side-4*unit,side-4*unit,{fill:'#ffffff',stroke:C.teal,width:1.6})+base+
        circle([x+unit+part(t,0,.87)*(side-2*unit),y+unit],unit,C.gold,'#f5e6d1',1.7)+
        note(373,135,locale,'정사각형 안쪽에서 지나간 부분','Region swept inside the square','正方形内扫过的区域')+
        label(374,176,'A = 8s − 20 + π',C.teal,22));
    }else{
      art=mark('disk-outside-band',rect(x-2*unit,y-2*unit,side+4*unit,side+4*unit,{rx:2*unit,fill:'#f4e5cd',stroke:C.gold,width:2})+
        rect(x,y,side,side,{fill:'#ffffff',stroke:C.ink,width:1.5})+
        circle([x+part(t,0,.85)*side,y-unit],unit,C.gold,'#f5e6d1',1.7)+
        note(374,127,locale,'정사각형 바깥에서 지나간 부분','Region swept outside the square','正方形外扫过的区域')+
        label(374,164,'2A = 8s + 4π',C.gold,22));
    }
    if(step===3)art+=mark('rolling-disk-equation',label(377,206,'8s + 4π = 2(8s − 20 + π)',C.blue,17)+
      label(346,255,'s = 5 +',C.teal,20)+frac(406,247,'π','4',{color:C.teal,size:18}));
    return art;
  }
  rollingDisks.prompt=['원판이 직선 변을 따라갈 때와 꼭짓점을 돌아갈 때의 넓이를 비교해 보자.',
    'Compare the swept areas beside straight sides and around corners.',
    '比较沿直边和转过顶点时圆盘扫过的区域。'];

  function discriminantPairs(step,t,locale){
    const at=([b,c])=>[55+46*b,260-46*c];
    const sample=Array.from({length:61},(_,i)=>5*i/60);
    let art=segment(at([0,0]),at([5.25,0]),C.line,1.5)+segment(at([0,0]),at([0,5.14]),C.line,1.5)+
      label(302,264,'b',C.muted,16)+label(48,18,'c',C.muted,16);
    for(let i=1;i<=4;i++){
      art+=segment(at([i,0]),at([i,4.8]),C.line,1,'3 5')+segment(at([0,i]),at([4.8,i]),C.line,1,'3 5')+
        label(at([i,0])[0],280,i,C.muted,14)+label(38,at([0,i])[1]+4,i,C.muted,14);
    }
    art+=mark('discriminant-curves',path(sample.map(i=>at([i,i*i/4])).filter(p=>p[1]>16),C.teal,2.5)+
      path(sample.map(i=>at([i*i/4,i])).filter(p=>p[0]<300),C.gold,2.5)+
      label(385,109,'b² ≤ 4c',C.teal,23)+label(386,146,'c² ≤ 4b',C.gold,23));
    if(step>=2)art+=mark('four-by-four-bound',rect(...at([0,4]),184,184,{fill:'none',stroke:C.blue,width:1.5})+
      label(382,190,'b ≤ 4, c ≤ 4',C.blue,22));
    if(step===3){
      art+=mark('six-integer-pairs',[[1,1],[1,2],[2,1],[2,2],[3,3],[4,4]].map(([x,y],i)=>
        group(dot(...at([x,y]),4.8,{fill:C.blue}),'opacity="'+part(t,.05*i,.3+.1*i)+'"')).join('')+
        note(388,226,locale,'두 조건을 만족하는 정수쌍','Valid lattice points','满足两个条件的整数对')+
        write(384,259,['6'],t,{size:24}));
    }
    return art;
  }
  discriminantPairs.prompt=['두 부등식을 모두 만족하는 격자점을 찍어 보자.',
    'Mark the lattice points that satisfy both inequalities.',
    '标出同时满足两个不等式的整点。'];

  function tangentSpheres(step,t,locale){
    const r=60/(18+8*Math.sqrt(3)),radius=2*r/Math.sqrt(3);
    if(step===1){
      const o=[156,152],scale=28,p=[90,210,330].map(deg=>polar(o,radius*scale,deg));
      return mark('cone-centres-triangle',circle(o,5*scale,C.line,'#f4f8fb',1.8)+
        p.map(a=>circle(a,r*scale,C.blue,'#e4eef8',1.7)).join('')+
        poly(p,C.gold,'none',2)+segment(o,p[0],C.teal,2)+vertex(o,'O',12,15,C.teal)+
        label(377,103,'2r',C.gold,24)+note(375,145,locale,'세 중심에서 축까지','Each centre to the axis','球心到轴的距离')+
        frac(374,191,'2r','√3',{color:C.teal,size:22}));
    }
    // Use equal scale for the contact radius and the drop to the sloping side.
    const cross=([u,z])=>[88+18*u,262-18*z],B=cross([0,0]),D=cross([5,0]),V=cross([0,12]);
    const centre=cross([radius,r]),delta=r/13,contact=cross([radius+12*delta,r+5*delta]);
    let art=mark('cone-axis-section',poly([B,D,V],C.blue,'#edf4fb')+
      circle(centre,r*18,C.teal,'#d9eee9',1.8)+dot(...centre,3.75,{fill:C.teal})+
      label(76,281,'O',C.muted,15)+label(80,154,'12',C.blue,17)+label(132,282,'5',C.blue,17)+
      label(240,95,words(locale,'축을 지나는 단면','Axial cross-section','轴截面'),C.muted,15)+
      label(367,124,'12u + 5z = 60',C.blue,20));
    if(step>=3)art+=mark('cone-contact-distance',draw(centre,contact,step===3?part(t,0,.84):1,C.gold)+
      label(142,213,'r',C.gold,17)+label(363,176,'60 − (8√3 + 5)r = 13r',C.gold,17));
    if(step===4)art+=mark('three-sphere-radius',label(307,244,'r =',C.teal,22)+frac(387,237,'90 − 40√3','11',{color:C.teal,size:20}));
    return art;
  }
  tangentSpheres.prompt=['위에서 본 세 중심과 원뿔의 축을 지나는 단면을 연결해 보자.',
    'Connect the three centres in plan view with a section through the cone’s axis.',
    '联系三个球心的俯视图与圆锥的轴截面。'];

  function quadraticComposition(step,t,locale){
    const at=([x,y])=>[150+71*x,183-64*y];
    const curve=Array.from({length:81},(_,i)=>{const x=-1.02+.0315*i;return at([x,(x-.25)**2-.25]);});
    const vertexPoint=at([.25,-.25]),level=at([0,.75])[1];
    let art=segment(at([-1.55,0]),at([1.9,0]),C.line,1.5)+segment(at([0,-1.5]),at([0,2.25]),C.line,1.5)+
      path(curve,C.blue,2.6)+dot(...at([-.25,0]),3.5,{fill:C.ink})+dot(...at([.75,0]),3.5,{fill:C.ink});
    art+=mark('quadratic-two-preimage-levels',segment([54,vertexPoint[1]],[269,vertexPoint[1]],C.teal,1.6,'4 4')+
      segment([54,level],[269,level],C.gold,1.6,'4 4')+
      dot(...vertexPoint,4.1,{fill:C.teal})+dot(...at([-.75,.75]),4.1,{fill:C.gold})+dot(...at([1.25,.75]),4.1,{fill:C.gold})+
      note(369,110,locale,'한 점과 두 점에서 만나요','One and two preimages','分别有一个和两个原像'));
    if(step>=2)art+=mark('quadratic-vertex-bound',label(300,156,'h ≤',C.teal,18)+frac(333,150,'1','4',{color:C.teal,size:16})+label(374,156,'− (u −',C.teal,18)+frac(418,150,'1','2',{color:C.teal,size:16})+label(446,156,')²',C.teal,18));
    if(step>=3)art+=mark('quadratic-extremal-roots',note(370,198,locale,'최댓값을 주는 두 근','Roots at the maximum','达到最大值时的两根')+
      frac(339,224,'−1','4',{color:C.teal,size:18})+frac(403,224,'3','4',{color:C.gold,size:18}));
    if(step===4)art+=mark('quadratic-p-one',label(339,269,'p(1) =',C.ink,20)+write(417,261,[['5','16']],t,{size:22}));
    return art;
  }
  quadraticComposition.prompt=['포물선의 최솟값을 기준으로 두 높이의 교점을 세어 보자.',
    'Count the points on the parabola at the two root levels.',
    '数出抛物线在两个根所对应高度上的交点。'];

  function squareBeforeDivision(step,t,locale){
    let scene=mark('square-difference-and-denominator',label(143,84,'2112 − 2021 = 91',C.blue,23)+
      label(358,84,'169 = 13²',C.blue,23));
    if(step===2)scene+=mark('square-divide-before-squaring',frac(102,186,'91²','13²',{color:C.blue,size:23})+
      label(165,191,'=',C.muted,21)+label(245,191,'(91 ÷ 13)²',C.blue,22)+label(380,191,'= 7² = 49',C.teal,24));
    return scene;
  }
  squareBeforeDivision.prompt=['분자와 분모가 모두 제곱이므로 나눗셈을 먼저 해 보자.',
    'Recognise the squares and divide before squaring.',
    '找出分子和分母中的平方，先做除法再平方。'];

  function trimRectangle(step,t,locale){
    const x=42,y=71,u=32;
    let scene=rect(x,y,6*u,4*u,{fill:'#e8f2fa',stroke:C.blue,width:2})+
      label(x+3*u,y-13,'6',C.blue,20)+label(x-14,y+2*u,'4',C.blue,20);
    if(step===1)scene+=mark('rectangle-lost-strip',rect(x,y+3*u,6*u,u,{fill:'#f4dfc3',stroke:C.gold})+
      label(352,116,'24 − 18 = 6',C.gold,21)+label(x+3*u,y+3.7*u,'1 × 6',C.gold,18));
    if(step===2)scene+=mark('rectangle-trim-other-side',rect(x+5*u,y,u,4*u,{fill:'#f4dfc3',stroke:C.gold})+
      label(351,142,'4 × 5 = 20',C.teal,24)+label(x+2.5*u,y+4*u+26,'5',C.blue,20));
    return scene;
  }
  trimRectangle.prompt=['한 변을 1만큼 줄일 때 사라지는 직사각형을 표시하자.',
    'Mark the strip removed when one side becomes one unit shorter.',
    '标出一条边缩短1时去掉的长方形。'];

  function clayVolume(step,t,locale){
    const a=[268,93],b=[369,93],c=[369,196],d=[268,196],back=[302,59];
    let scene=mark('clay-compare-volumes',circle([111,137],55,C.blue,'#e7f1fa',2)+
      segment([111,137],[166,137],C.blue,2)+label(138,127,'2',C.blue,17)+
      poly([a,b,c,d],C.teal,'#e4f2ed',2)+poly([a,back,[403,59],b],C.teal,'#edf5f0',2)+
      poly([b,[403,59],[403,162],c],C.teal,'#d3e9e0',2)+label(316,217,'6',C.teal,17)+
      frac(111,222,'32π','3',{color:C.blue,size:21})+label(332,246,'216',C.teal,23));
    if(step>=2)scene+=mark('clay-ratio-between-six-seven',label(240,273,'6 < 81 ÷ (4π) < 7',C.teal,22));
    if(step===3)scene+=mark('clay-six-complete-slices',label(111,63,words(locale,'최대 6개','At most six','最多6个'),C.teal,19));
    return scene;
  }
  clayVolume.prompt=['찰흙의 모양을 바꾸어도 부피가 같다는 점을 이용하자.',
    'Use that reshaping the clay preserves its volume.',
    '利用黏土改变形状时体积不变。'];

  function twoSpeedZones(step,t,locale){
    let scene=mark('travel-route-a',label(61,71,'A',C.ink,23)+segment([98,65],[330,65],C.blue,4)+
      label(212,52,'6 mi, 30 mph',C.blue,18)+frac(407,65,'1','5',{color:C.blue,size:20}));
    if(step>=2)scene+=mark('travel-route-b-zones',label(61,150,'B',C.ink,23)+
      segment([98,144],[282,144],C.teal,4)+segment([282,144],[330,144],C.gold,4)+
      label(178,129,'4.5 mi, 40 mph',C.teal,17)+label(313,172,'0.5 mi',C.gold,16)+label(313,192,'20 mph',C.gold,15)+
      frac(402,148,'11','80',{color:C.teal,size:22}));
    if(step===3)scene+=mark('travel-time-saved',frac(150,249,'1','16',{color:C.blue,size:20})+
      label(186,253,'h =',C.muted,18)+frac(258,249,'15','4',{color:C.teal,size:23})+label(315,253,'min',C.teal,18));
    return scene;
  }
  twoSpeedZones.prompt=['속력이 다른 구간의 시간을 각각 구해 더하자.',
    'Work out the travel time in each speed zone separately.',
    '分别计算每个限速路段所用时间。'];

  function unitsDigitPrime(step,t,locale){
    let scene=mark('prime-units-candidates',
      [1,3,7,9].map((n,i)=>{
        const x=84+104*i;
        return rect(x-36,67,72,48,{rx:7,fill:step>=2&&i<3?'#f4e5da':'#e8f2fa'})+
          label(x,97,String(n),step>=2&&i<3?C.gold:C.blue,25);
      }).join(''));
    if(step>=2)scene+=mark('prime-units-divisibility',label(138,161,'3 ∣ 202101, 202107',C.gold,19)+
      label(351,161,'11 ∣ 202103',C.gold,19));
    if(step===3)scene+=mark('prime-units-nine',label(239,238,'202109',C.teal,28)+
      label(240,269,words(locale,'남는 일의 자리 9','The remaining units digit is 9','剩下的个位数字是9'),C.muted,17));
    return scene;
  }
  unitsDigitPrime.prompt=['일의 자리 후보를 적고 3과 11의 배수인지 확인하자.',
    'List the candidate units digits and test divisibility by 3 and by 11.',
    '列出个位数字的候选值，再用3和11的整除规则筛选。'];

  function poleStrideDistances(step,t,locale){
    let scene=mark('poles-number-of-gaps',segment([58,104],[423,104],C.line,2)+
      [58,112,167,423].map((x,i)=>dot(x,104,4.5,{fill:C.blue})+
        label(x,135,['1','2','3','41'][i],C.blue,19)).join('')+label(298,104,'…',C.muted,21)+
      label(239,57,'5280 ÷ 40 = 132 ft',C.blue,21));
    if(step>=2)scene+=mark('poles-stride-and-leap',label(132,192,'132 ÷ 44 = 3 ft',C.blue,20)+
      label(349,192,'132 ÷ 12 = 11 ft',C.teal,20));
    if(step===3)scene+=mark('poles-distance-difference',write(240,259,['11 − 3 = 8 ft'],t,{size:25}));
    return scene;
  }
  poleStrideDistances.prompt=['기둥 사이의 간격부터 구해 한 걸음과 한 번 뛰는 거리를 비교하자.',
    'Find the gap between posts, then compare the stride and the leap.',
    '先求相邻两根杆的距离，再比较一步与一次跳跃的距离。'];

  function digitEquation(step,t,locale){
    let scene=mark('digit-equation-rearrange',label(240,58,'10a + b = a + b²',C.ink,24)+
      label(240,105,'9a = b(b − 1)',C.blue,23));
    if(step>=2)scene+=mark('digit-equation-multiple-of-nine',label(240,171,
      words(locale,'b와 b − 1 중 하나는 9의 배수','One of b and b − 1 is divisible by 9','b 或 b − 1 中有一个是9的倍数'),C.muted,18));
    if(step===3)scene+=mark('digit-equation-single-value',label(134,235,'b: 0, 1, 9',C.blue,20)+
      label(351,235,'(a, b) = (8, 9)',C.teal,22));
    return scene;
  }
  digitEquation.prompt=['십의 자리와 일의 자리를 문자로 놓고 9의 배수 조건을 이용하자.',
    'Use variables for the two digits and apply divisibility by 9.',
    '用字母表示十位与个位，再利用9的整除条件。'];

  function biasedParity(step,t,locale){
    let scene=mark('parity-odd-even-probabilities',label(133,66,words(locale,'홀수','Odd','奇数'),C.blue,19)+
      label(348,66,words(locale,'짝수','Even','偶数'),C.teal,19)+
      frac(133,103,'1','4',{color:C.blue,size:21})+frac(348,103,'3','4',{color:C.teal,size:21}));
    if(step>=2)scene+=mark('parity-match-both-rolls',frac(133,176,'1','16',{color:C.blue,size:23})+
      label(241,181,'+',C.muted,21)+frac(348,176,'9','16',{color:C.teal,size:23}));
    if(step===3)scene+=mark('parity-even-sum-probability',frac(240,253,'5','8',{color:C.teal,size:26}));
    return scene;
  }
  biasedParity.prompt=['두 눈이 모두 홀수이거나 모두 짝수인 경우를 구하자.',
    'Count the cases where both rolls are odd or both are even.',
    '分别计算两次都为奇数和两次都为偶数的概率。'];

  function classSelectionWeights(step,t,locale){
    let scene=mark('classes-equal-teacher-selection',
      [50,20,20,5,5].map((n,i)=>{
        const x=64+88*i;
        return rect(x-35,65,70,46,{rx:6,fill:'#e7f0fa'})+label(x,94,String(n),C.blue,22);
      }).join('')+label(240,140,'t = 100 ÷ 5 = 20',C.blue,22));
    if(step>=2)scene+=mark('classes-student-selection-weight',
      label(168,188,'k ×',C.ink,20)+frac(228,181,'k','100',{color:C.blue,size:18})+
      label(280,188,'=',C.muted)+frac(331,181,'k²','100',{color:C.teal,size:20}));
    if(step===3)scene+=mark('classes-weighted-difference',label(127,252,'s = 33.5',C.teal,22)+
      write(338,253,['20 − 33.5 = −13.5'],t,{size:23}));
    return scene;
  }
  classSelectionWeights.prompt=['교사를 고를 때와 학생을 고를 때 학급이 뽑히는 확률을 비교하자.',
    'Compare the chance of selecting each class through a teacher or through a student.',
    '比较抽到老师与抽到学生时，各班被选中的概率。'];

  function shipRelativeSpeed(step,t,locale){
    const motion=(y,color,labelText)=>{
      return rect(54,y-18,374,38,{rx:7,fill:'#e8f2f8'})+segment([84,y],[392,y],C.line,2)+
        draw([84,y],[392,y],part(t,0,.8),color,3)+label(240,y-31,labelText,color,20);
    };
    let scene=mark('ship-walk-same-direction',motion(87,C.blue,'210(1 − r)'));
    if(step>=2)scene+=mark('ship-walk-opposite-direction',motion(172,C.teal,'42(1 + r)'));
    if(step===3)scene+=mark('ship-length-from-equal-distances',
      frac(144,238,'2','3',{color:C.blue,size:21})+label(99,243,'r =',C.muted,19)+
      label(251,244,'210 ×',C.ink,20)+frac(307,238,'1','3',{color:C.blue,size:19})+label(383,244,'= 70',C.teal,23));
    return scene;
  }
  shipRelativeSpeed.prompt=['배가 움직이는 방향에 따라 배 위에서 한 걸음마다 움직인 거리를 구하자.',
    'Compare the distance covered on the ship for the two walking directions.',
    '比较向两个方向走时，相对于船走过的距离。'];

  function baseNineAlternatingSum(step,t,locale){
    let scene=mark('base-nine-minus-one',label(240,65,'9 ≡ −1 (mod 5)',C.blue,25)+
      label(240,104,words(locale,'일의 자리부터 부호가 번갈아요.','Signs alternate from the units place.','从个位开始正负号交替。'),C.muted,18));
    if(step>=2)scene+=mark('base-nine-signed-digits',label(240,163,'2 − 5 + 6 − 7 + 2 = −2',C.blue,24));
    if(step===3)scene+=mark('base-nine-remainder',write(240,241,['−2 + 5 = 3'],t,{size:25}));
    return scene;
  }
  baseNineAlternatingSum.prompt=['9를 5로 나눈 나머지를 이용해 각 자리의 부호를 정하자.',
    'Use the remainder of 9 modulo 5 to assign the sign of each digit.',
    '利用9除以5的余数确定每位数字前的符号。'];

  function opposingColours(step,t,locale){
    let scene=mark('balls-require-three-opposite',label(240,52,words(locale,'다른 다섯 개 중 과반수는 최소 세 개','More than half of five means at least three','其余五个中的过半数至少是三个'),C.muted,19));
    if(step>=2){
      scene+=mark('balls-three-of-each',
        [84,147,210,270,333,396].map((x,i)=>circle([x,129],20,i<3?C.ink:C.teal,i<3?C.ink:'#eef6f2',1.6)).join('')+
        label(147,172,words(locale,'검은 공 3개','3 black balls','3 个黑球'),C.ink,18)+
        label(332,172,words(locale,'흰 공 3개','3 white balls','3 个白球'),C.teal,18));
    }
    if(step===3)scene+=mark('balls-equal-colours-probability',
      frac(149,236,'20','64',{color:C.blue,size:21})+label(226,241,'=',C.muted,23)+frac(312,236,'5','16',{color:C.teal,size:23}));
    return scene;
  }
  opposingColours.prompt=['각 공을 기준으로 반대 색인 공이 몇 개여야 하는지 따져 보자.',
    'For each ball, check how many of the others must have the opposite colour.',
    '以每个球为基准，检查其余球中至少有几个颜色相反。'];

  function tangentTriangleDiameter(step,t,locale){
    const a=[35,145],o=[203,145],x=35+168*54/104,y=168*Math.sqrt(54*50)/104;
    const b=[x,145-y],c=[x,145+y];
    let scene=circle(o,168*Math.sqrt(50/104),C.line,'none',1.5)+
      mark('tangent-radii-right-angles',poly([a,b,o,c],C.blue,'none',2)+
        vertex(a,'A',-13,17)+vertex(o,'O',13,15)+vertex(b,'B',-9,-12)+vertex(c,'C',-9,22)+
        label(386,86,'∠ABO = ∠ACO = 90°',C.blue,18));
    if(step>=2)scene+=mark('tangent-diameter-circumcircle',circle([119,145],84,C.teal,'none',2.2)+segment(a,o,C.gold,2.5)+
      note(392,138,locale,'AO가 지름','AO is the diameter','AO 是直径'));
    if(step===3)scene+=mark('tangent-circumcircle-area',label(388,182,'AO² = 54 + 50 = 104',C.blue,17)+
      label(388,228,'104 ÷ 4 = 26',C.teal,20)+label(388,268,'26π',C.teal,24));
    return scene;
  }
  tangentTriangleDiameter.prompt=['접점에서 생기는 직각으로 삼각형 ABC의 외접원의 지름을 찾자.',
    'Use the right angles at the tangent points to find the diameter of the circumcircle.',
    '利用切点处的直角求三角形 ABC 外接圆的直径。'];

  function floorDifferenceSymmetry(step,t,locale){
    const of=(x,y)=>[118+48*x,144-53*y];
    let scene=segment(of(-1.7,0),of(3.35,0),C.line)+segment(of(0,-1.6),of(0,1.6),C.line)+
      mark('floor-swap-terms',label(362,88,'f(1 − x) = −f(x)',C.blue,21));
    for(let k=-1;k<=3;k++){
      scene+=circle(of(k,0),4,C.blue,'#fff',1.5)+dot(...of(k,k>=1?1:-1),4.3,{fill:C.blue})+
        label(of(k,0)[0],of(k,0)[1]+20,String(k),C.muted,14);
    }
    if(step>=2)scene+=mark('floor-paired-points',segment(of(-1,-1),of(2,1),C.teal,2,'4 3')+
      dot(...of(-1,-1),5,{fill:C.teal})+dot(...of(2,1),5,{fill:C.teal})+
      label(363,139,'(x, f(x))',C.blue,18)+label(363,174,'(1 − x, −f(x))',C.teal,18));
    if(step===3)scene+=mark('floor-midpoint-of-symmetry',dot(...of(.5,0),6,{fill:C.gold})+
      label(333,235,'(',C.teal,20)+frac(354,229,'1','2',{color:C.teal,size:18})+label(384,235,', 0)',C.teal,20));
    return scene;
  }
  floorDifferenceSymmetry.prompt=['x를 1 − x로 바꾸면 대응하는 두 그래프 점의 중점이 어디인지 찾자.',
    'Replace x by 1 − x and find the midpoint of the two corresponding graph points.',
    '用 1 − x 代替 x，求图像上两个对应点的中点。'];

  function diagonalCropChoices(step,t,locale){
    const spots=[[75,65],[151,65],[75,141],[151,141]];
    let scene=mark('crops-diagonal-independent',
      spots.map(([x,y],i)=>rect(x,y,76,76,{fill:i===0||i===3?'#e0efe8':'#e9f1f8',stroke:C.line,width:1.7})+
        label(x+38,y+48,i===0?'A':i===3?(step===2?'A':step>=3?'B':'?'):'?',i===0||i===3?C.teal:C.blue,25)).join(''));
    if(step===1)scene+=mark('crops-incompatible-pairs',
      label(363,120,words(locale,'옥수수와 밀','Corn and wheat','玉米与小麦'),C.blue,17)+
      label(363,159,words(locale,'콩과 감자','Soybeans and potatoes','大豆与马铃薯'),C.blue,17));
    if(step>=2)scene+=mark('crops-diagonal-same',label(361,106,'4 × 3² = 36',C.blue,21));
    if(step>=3)scene+=mark('crops-diagonal-different',label(361,160,'4 × 3 × 2² = 48',C.gold,20));
    if(step===4)scene+=mark('crops-total-plantings',write(358,235,['36 + 48 = 84'],t,{size:21}));
    return scene;
  }
  diagonalCropChoices.prompt=['대각선의 두 구역부터 정하고 나머지 구역에 심을 작물을 세어 보자.',
    'Choose the two diagonal plots first, then count the choices for the other plots.',
    '先确定对角两块地的作物，再数其余两块地的选法。'];

  function binPlacementRatio(step,t,locale){
    const bins=(y,counts)=>counts.map((n,i)=>{
      const x=58+90*i;
      return rect(x-30,y-19,60,45,{rx:6,fill:n===4?'#e9f1f9':'#e1f0e9'})+label(x,y+11,String(n),C.blue,22);
    }).join('');
    let scene=mark('bins-equal-count-case',bins(65,[4,4,4,4,4])+frac(240,119,'20!','(4!)⁵',{color:C.blue,size:19}));
    if(step>=2)scene+=mark('bins-three-and-five-case',bins(165,[3,5,4,4,4])+
      frac(240,214,'20 × 20!','3! × 5! × (4!)³',{color:C.teal,size:16}));
    if(step===3)scene+=mark('bins-cancel-assignment-counts',write(240,276,['20 × 4 ÷ 5 = 16'],t,{size:22}));
    return scene;
  }
  binPlacementRatio.prompt=['각 상자에 들어갈 공의 수를 정하고 두 배치 수의 비를 구하자.',
    'Fix the bin sizes, then compare the numbers of assignments.',
    '先确定各箱球数，再比较两种分配方法的数量之比。'];

  function iteratedDivisorCounts(step,t,locale){
    let scene=mark('divisor-count-first-step',label(240,45,'f₁(n) = 2d(n)',C.ink,24)+
      label(240,83,'d(n): 1, 2, 3, 4, 5, 6, 8, 9, 10',C.blue,20));
    if(step>=2)scene+=mark('divisor-count-reaches-twelve',
      label(240,132,'12 → 12',C.teal,20)+label(240,166,'18 → 12     20 → 12',C.teal,21));
    if(step>=3)scene+=mark('divisor-count-six-solutions',label(240,210,'12, 18, 20, 28, 32, 44, 45, 50',C.blue,18));
    if(step===4)scene+=mark('divisor-count-nine-ten-solutions',label(132,259,'36, 48',C.blue,21)+
      write(337,263,['8 + 1 + 1 = 10'],t,{size:21}));
    return scene;
  }
  iteratedDivisorCounts.prompt=['약수의 개수를 거듭 적용할 때 12로 이어지는 수를 찾아보자.',
    'Track which divisor counts lead to 12 after repeated applications.',
    '反复使用约数个数，找出哪些数最终会到达12。'];

  function labelledCubeEdges(step,t,locale){
    const a=[62,197],b=[188,197],c=[244,156],d=[118,156],lift=p=>[p[0],p[1]-91];
    const base=[a,b,c,d],top=base.map(lift);
    let scene=mark('cube-horizontal-and-vertical-sums',poly(base,C.blue,'none',2)+poly(top,C.blue,'none',2)+
      base.map((p,i)=>segment(p,top[i],C.gold,2.3)).join('')+
      note(363,100,locale,'가로 2개, 세로 2개','Two ones in each set','横边各有2个1，竖边也有2个1'));
    if(step>=2)scene+=mark('cube-face-determines-top',label(366,146,'b + v₁ + v₂ + t = 2',C.blue,19));
    if(step>=3)scene+=mark('cube-alternating-bottom',label(365,188,'1, 0, 1, 0  →  2 × 2',C.teal,18));
    if(step>=4)scene+=mark('cube-adjacent-bottom',label(365,223,'1, 1, 0, 0  →  4 × 4',C.gold,18));
    if(step===5)scene+=mark('cube-total-labellings',write(338,271,['4 + 16 = 20'],t,{size:22}));
    return scene;
  }
  labelledCubeEdges.prompt=['아래 변과 세로 변의 숫자로 위쪽 변의 숫자가 정해지는지 확인하자.',
    'Use the bottom and vertical edges to determine the labels on the top.',
    '用底边与竖边的数字确定顶边的数字。'];

  window.GFIELDProcessAMC10C2021=Object.freeze({
    1:squareBeforeDivision,2:trimRectangle,3:clayVolume,4:twoSpeedZones,5:unitsDigitPrime,
    6:poleStrideDistances,7:squareExterior,8:digitEquation,9:biasedParity,10:classSelectionWeights,
    11:shipRelativeSpeed,12:baseNineAlternatingSum,13:opposingColours,14:absoluteBoundaries,
    15:tangentTriangleDiameter,16:floorDifferenceSymmetry,17:panelHeight,18:diagonalCropChoices,
    19:rollingDisks,20:discriminantPairs,21:binPlacementRatio,22:tangentSpheres,
    23:iteratedDivisorCounts,24:labelledCubeEdges,25:quadraticComposition
  });
})();
