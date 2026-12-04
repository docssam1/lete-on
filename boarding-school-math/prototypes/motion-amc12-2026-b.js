(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,group,mix,part}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const common=window.GFIELDProcessAMC10B2026;
  const mark=(id,body)=>group(body,'data-mark="'+id+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const seg=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const progress=(step,n,t)=>step===n?part(t,0,.85):1;
  const draw=(a,b,p,color=C.teal,width=3)=>seg(a,[mix(a[0],b[0],p),mix(a[1],b[1],p)],color,width);
  const points=p=>p.map(q=>q.join(',')).join(' ');
  const poly=(p,c,f='none',w=2)=>'<polygon points="'+points(p)+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>';
  const chain=(p,c,w=2)=>'<polyline points="'+points(p)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const point=(p,n,x,y)=>dot(...p,3)+label(p[0]+x,p[1]+y,n,C.ink,14);
  const polar=(o,r,deg)=>[o[0]+r*Math.cos(deg*Math.PI/180),o[1]-r*Math.sin(deg*Math.PI/180)];
  const arc=(o,r,start,end)=>Array.from({length:31},(_,i)=>polar(o,r,mix(start,end,i/30)));

  function unitFractions(step,t){
    const xs=[35,93,151,209,267,325,405,465],divisors=[5,10,10,15,15,20,95,100];
    let art=mark('unit-fraction-difference',label(246,58,'1 ÷ k − 1 ÷ (k + 5) = 5 ÷ (k(k + 5))',C.blue,20)+
      xs.map((x,i)=>frac(x,123,1,divisors[i],{color:i===0||i===7?C.teal:C.blue,size:16})).join('')+
      [64,122,180,238,296,435].map((x,i)=>label(x,128,i%2===0||i===5?'−':'+',C.muted,15)).join('')+
      label(365,128,'+ … +',C.muted,15));
    if(step>=2)art+=mark('unit-fraction-cancellation',xs.slice(1,6).map(x=>draw([x-11,141],[x+10,101],progress(step,2,t),C.gold,1.65)).join('')+
      label(242,180,'1 ÷ 5 − 1 ÷ 100',C.teal,20));
    if(step===3)art+=mark('unit-fraction-total',frac(191,232,19,500,{color:C.blue,size:20})+label(245,236,'× 100',C.ink,17)+
      label(354,238,'3 < 19 ÷ 5 < 4',C.teal,19));
    return art;
  }
  unitFractions.prompt=['정리한 두 줄에서 같은 크기의 분수가 서로 없어지는 곳을 찾아보자.','Match equal fractions that cancel in the two rows.','在两行中配对相同而抵消的分数。'];

  function octahedron(step,t){
    const o=[153,149],top=[153,39],bottom=[153,259],east=[253,149],south=[177,201],west=[53,149],north=[129,97];
    const square=[east,south,west,north];
    let art=mark('octahedron-equatorial-square',poly(square,C.blue,'#e6edf4',1.8)+
      [top,bottom].map(p=>square.map(q=>seg(p,q,C.line,1.3)).join('')).join('')+
      label(367,75,'A = (√2)² = 2',C.blue,18));
    if(step>=2)art+=mark('octahedron-unit-height',poly([top,o,east],C.gold,'none',2.1)+
      seg(top,bottom,C.muted,1.3,'4 3')+label(142,104,'1',C.gold,15)+label(203,140,'1',C.gold,15)+
      label(388,131,'h² + 1² = (√2)²',C.gold,18));
    if(step===3){
      const cut=square.map(p=>[mix(top[0],p[0],.5),mix(top[1],p[1],.5)]);
      art+=mark('octahedron-half-scale-section',poly(cut,C.teal,C.light,2.3)+label(351,197,'2 × (½)²',C.teal,19)+
        frac(431,213,1,2,{color:C.teal,size:22}));
    }
    return art;
  }
  octahedron.prompt=['정팔면체를 가운데 정사각형에서 나누고 평행한 단면을 그려 보자.','Split the octahedron at its central square and locate the parallel section.','以中间的正方形为界分开正八面体，再标出平行截面。'];

  function circleAltitude(step,t){
    const unit=5.5,at=([x,y])=>[131+unit*x,157-unit*y];
    const a=at([-14,0]),b=at([24,0]),d=at([0,0]),o=at([5,0]),c=at([-8,8*Math.sqrt(3)]),p=at([-8,0]);
    let art=mark('circle-diameter-coordinate-axis',dot(...o,19*unit,{fill:'#f5f7f9',stroke:C.line,width:1.3})+
      draw(a,b,progress(step,1,t),C.blue,1.8)+label(362,70,'AB = 38',C.blue,19)+label(361,99,'OD = 5',C.blue,18));
    if(step>=2)art+=mark('circle-two-distance-equations',seg(c,d,C.gold,1.7)+seg(c,o,C.teal,1.7)+
      label(368,135,'x² + y² = 256',C.gold,17)+label(369,163,'(x − 5)² + y² = 361',C.teal,17));
    if(step>=3)art+=mark('circle-perpendicular-altitude',draw(c,p,progress(step,3,t),C.teal,2.2)+label(p[0]-22,(p[1]+c[1])/2,'8√3',C.teal,15)+
      label(371,203,'x = −8',C.teal,18));
    if(step===4)art+=mark('circle-triangle-area',poly([a,c,b],C.teal,'none',1.8)+write(377,247,['152√3'],t,{size:22}));
    return art+[[a,'A',-11,12],[b,'B',10,12],[d,'D',-7,16],[o,'O',9,17],[c,'C',-10,-9]].map(([p,n,x,y])=>point(p,n,x,y)).join('');
  }
  circleAltitude.prompt=['원과 두 점 사이의 거리를 좌표식으로 나타내고 높이를 찾아보자.','Write the two distance equations to find the altitude.','列出两个距离方程，求三角形的高。'];

  function hexagonDance(step,t){
    const o=[152,150],r=104,p=Array.from({length:6},(_,i)=>polar(o,r,60*i));
    let art=mark('dance-first-clockwise-turn',poly(p,C.line,'#f7f9fa',1.5)+
      chain(arc(p[1],r,-60,-60-120*progress(step,1,t)),C.blue,2.5)+label(364,73,'A → C',C.blue,21));
    if(step>=2)art+=mark('dance-pair-cycle',chain(arc(p[2],r,0,-120*progress(step,2,t)),C.gold,2)+
      label(376,120,'(A, B) → (C, D)',C.teal,17)+label(376,148,'(E, F) → (A, B)',C.teal,17));
    if(step>=3)art+=mark('dance-tenth-pair',draw(p[0],p[2],progress(step,3,t),C.teal,2.6)+label(372,185,'10 = 3 × 3 + 1',C.blue,19));
    if(step===4)art+=mark('dance-displacement',label(366,223,'AC² = 3',C.teal,19)+write(426,254,['√3'],t,{size:22}));
    return art+p.map((q,i)=>point(q,'ABCDEF'[i],14*Math.cos(i*Math.PI/3),-14*Math.sin(i*Math.PI/3)+4)).join('');
  }
  hexagonDance.prompt=['두 사람이 한 번씩 움직인 뒤 정육각형에서 위치가 어떻게 바뀌는지 보자.','Follow their positions on the hexagon after each pair of turns.','观察每人各转一次后，两人在六边形上的位置。'];

  function parabolaMidpoints(step,t){
    const o=[49,232],r=171,a=[o[0]+r,o[1]],b=[a[0],o[1]-r],c=[o[0],b[1]];
    let art=mark('midpoint-height-inequality',label(366,78,'u² + v² > 4',C.blue,21)+label(371,110,'0 ≤ u, v ≤ 2',C.ink,17));
    if(step>=2)art+=mark('midpoint-quarter-disk',poly([o,a,b,c],C.ink,C.light)+
      '<path d="M'+o.join(' ')+' L'+a.join(' ')+' A'+r+' '+r+' 0 0 0 '+c.join(' ')+' Z" fill="#f6f7f9" stroke="#325e93" stroke-width="2"/>'+
      label(134,249,'2',C.ink,15)+label(33,151,'2',C.ink,15)+label(228,239,'u',C.ink,16)+label(48,49,'v',C.ink,16)+label(185,93,'u² + v² > 4',C.teal,13));
    if(step===3)art+=mark('midpoint-probability-interval',label(369,173,'1 − π ÷ 4',C.teal,20)+
      label(372,212,'0.21 < P < 0.22',C.blue,20));
    return art;
  }
  parabolaMidpoints.prompt=['두 x좌표를 좌표평면의 한 점으로 나타내고 조건을 만족하는 영역을 찾아보자.','Represent the two inputs as one point and locate the region that satisfies the height condition.','把两个输入值作为平面上的一个点，找出满足高度条件的区域。'];

  function ribbon(step,t){
    const a=[61,238],b=[181,78],c=[61,78],f=[137.8,135.6];
    const edgeY=x=>a[1]+(x-a[0])*(b[1]-a[1])/(b[0]-a[0]);
    let art=mark('ribbon-unroll-equal-strips',rect(61,35,195,225,{fill:'#f6f7f8',stroke:C.line,width:1.4})+
      '<svg x="61" y="35" width="195" height="225" viewBox="61 35 195 225" overflow="hidden">'+
      [-3,-2,-1,0,1,2,3].map(i=>{
        const y=edgeY(61)+i*80;
        return poly([[61,y],[256,y-260],[256,y-180],[61,y+80]],C.line,i%2===0?'#dfeee9':'#f6f7f8',1.1);
      }).join('')+'</svg>'+label(364,78,'4 + 4 = 8',C.teal,20));
    if(step>=2)art+=mark('ribbon-unrolled-right-triangle',poly([a,b,c],C.blue,'none',2.3)+
      draw(c,f,progress(step,2,t),C.gold,2)+point(a,'A',-12,14)+point(b,'B',11,1)+point(c,'C',-11,-8)+
      label(124,68,'10',C.blue,15)+label(48,155,'h',C.blue,15)+label(111,103,'8',C.gold,15)+
      label(372,143,'10h = 8√(100 + h²)',C.blue,17));
    if(step===3)art+=mark('ribbon-height',label(355,189,'36h² = 6400',C.teal,18)+frac(400,238,40,3,{color:C.teal,size:22}));
    return art;
  }
  ribbon.prompt=['기둥을 펼쳤을 때 띠의 폭과 한 바퀴 올라간 높이를 구분해 보자.','On the unrolled surface, distinguish strip spacing from the rise in one turn.','在展开图上区别带间距与绕一圈的上升高度。'];

  function conicFamilies(step){
    const o=[144,151],u=31,at=([x,y])=>[o[0]+x*u,o[1]-y*u];
    let art=mark('conics-equal-sine',seg(at([-4,0]),at([4,0]),C.line,1)+seg(at([0,-4]),at([0,4]),C.line,1)+
      label(376,72,'sin(x²) = sin(π ÷ 2 − y²)',C.blue,16));
    if(step>=2)art+=mark('conics-concentric-circles',[0,1,2].map(k=>dot(...o,u*Math.sqrt(Math.PI/2+2*k*Math.PI),{fill:'none',stroke:C.blue,width:1.25})).join('')+
      label(370,118,'x² + y² = π ÷ 2 + 2kπ',C.blue,16));
    if(step>=3)art+=mark('conics-hyperbolas',[Math.PI/2,3*Math.PI/2].map((a,i)=>
      [-1,1].map(side=>chain(Array.from({length:25},(_,j)=>{
        const s=-2.3+4.6*j/24,v=side*Math.sqrt(s*s+a);
        return at(i?[s,v]:[v,s]);
      }),C.teal,1.8)).join('')).join('')+label(371,167,'x² − y² = π ÷ 2 + 2kπ',C.teal,16));
    if(step===4)art+=mark('conics-choice',label(372,232,'D',C.teal,25));
    return art;
  }
  conicFamilies.prompt=['두 식에서 나타나는 원과 쌍곡선을 좌표평면에서 비교해 보자.','Compare the circles and hyperbolas that come from the two equations.','在坐标平面上比较两个等式给出的圆与双曲线。'];

  function midpointTangents(step,t){
    const a=[51,203],b=[261,203],m=[156,203],foot=[124,203],o=[124,128];
    let art=mark('incircle-midpoint-right-triangle',seg(a,b,C.ink,2)+dot(...o,75,{fill:'#e5f0ed',stroke:C.teal,width:1.8})+
      seg(o,foot,C.teal,2)+seg(o,m,C.blue,2)+point(o,'I',-12,-9)+point(foot,'T',-9,16)+point(m,'M',8,16)+
      label(377,81,'IM² = t + (x − y)² ÷ 4',C.blue,17));
    if(step>=2)art+=mark('incircle-number-line-differences',seg([61,247],[258,247],C.muted,1.3)+
      [[75,'x'],[127,'y'],[218,'z']].map(([x,n])=>point([x,247],n,0,17)).join('')+
      label(373,116,'√(19 − t)',C.teal,17)+label(373,145,'= √(14 − t) + √(11 − t)',C.teal,16));
    if(step>=3)art+=mark('incircle-squared-radius',label(368,184,'(t − 10)(3t − 58) = 0',C.blue,17));
    if(step>=4)art+=mark('incircle-attained-radii',label(368,217,'u, u + 2, u + 6',C.gold,18));
    if(step===5)art+=mark('incircle-area-total',write(372,264,['10π'],t,{size:23}));
    return art;
  }
  midpointTangents.prompt=['접점에서 중점까지의 길이를 접선 길이의 차로 나타내 보자.','Express the distance from a point of tangency to the midpoint in terms of the tangent lengths.','用两条切线段长的差表示切点到中点的距离。'];

  function towers(step,t){
    let art=mark('tower-separate-exponent',rect(74,64,132,139,{rx:8,fill:'#f3f6f9',stroke:C.line})+
      label(122,157,'2ᵉ',C.blue,34)+label(166,122,'d',C.teal,22)+label(368,80,'ed = m',C.blue,21));
    if(step>=2)art+=mark('tower-divisor-rule',label(364,119,'F(m) = 1 + Σ f(d)',C.teal,20)+label(365,148,'d | m,   d ≥ 2',C.ink,16));
    if(step>=3)art+=mark('tower-thirteen-exponents',label(368,186,'8192 = 2¹³',C.blue,19));
    if(step>=4)art+=mark('tower-small-values',label(252,219,'1, 2, 2, 4, 2, 4, 2, 6, 4, 4, 2, 7, 2',C.ink,17));
    if(step===5)art+=mark('tower-total',write(365,260,['1 + 42 = 43'],t,{size:22}));
    return art;
  }
  towers.prompt=['맨 아래 수와 그 위 탑의 값을 나누고, 무엇이 지수를 결정하는지 살펴보자.','Separate the bottom entry from the upper tower and see how the divisor determines the exponent.','把最底层和上方幂塔的值分开，看看因数如何确定指数。'];

  window.GFIELDProcessAMC12B2026=Object.freeze({
    3:common[5],6:unitFractions,7:common[12],8:octahedron,10:circleAltitude,12:hexagonDance,
    14:parabolaMidpoints,17:common[22],18:ribbon,20:conicFamilies,22:common[25],24:midpointTangents,25:towers
  });
})();
