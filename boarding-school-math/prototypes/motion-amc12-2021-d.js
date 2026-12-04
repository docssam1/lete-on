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

  function obtuseVertex(step,t,locale){
    const a=[144,120],s=116,b=polar(a,s,195),c=polar(a,s,345),f=blend(b,c,.5);
    let art=poly([a,b,c],C.blue,'#edf4fa')+draw(a,f,step===1?part(t,0,.85):1,C.teal)+
      label(80,128,'s',C.blue,18)+label(205,128,'s',C.blue,18)+label(153,147,'h',C.teal,16)+label(144,175,'b',C.blue,18);
    art+=mark('isosceles-product-condition',label(375,105,'s² = 2bh',C.blue,22));
    if(step>=2)art+=mark('two-triangle-area-formulas',
      frac(324,153,'bh','2',{color:C.teal,size:18})+label(354,159,'=',C.ink,20)+
      frac(385,153,'s² sin θ','2',{color:C.teal,size:18})+label(420,159,'=',C.ink,20)+
      frac(453,153,'s²','4',{color:C.teal,size:18}));
    if(step===3)art+=mark('obtuse-vertex-angle',arc(a,42,195,345,C.gold)+label(145,205,'150°',C.gold,20)+
      note(376,204,locale,'둔각인 꼭짓각','The obtuse vertex angle','钝角顶角')+label(375,245,'θ = 150°',C.gold,24));
    return art;
  }
  obtuseVertex.prompt=['같은 삼각형 넓이를 두 식으로 나타내 꼭짓각을 찾아보자.',
    'Find the vertex angle by expressing the same area in two ways.',
    '用两个面积公式表示同一个三角形，求出顶角。'];

  function equilateralIncentre(step,t,locale){
    const root=Math.sqrt(3),at=([x,y])=>[150+26*x,170-26*y];
    const A=at([-3,0]),C1=at([3,0]),B=at([0,3*root]),O=at([0,root]),centre=at([0,-root]);
    let art='';
    if(step>=2)art+=mark('circumcircle-through-incentre',group(circle(centre,52*root,C.teal,'#e6f2ef',2.5),
      'opacity="'+(step===2?part(t,0,.86):1)+'"'));
    art+=poly([A,B,C1],C.blue,'none',2)+segment(A,O,C.gold,2.4)+segment(C1,O,C.gold,2.4)+
      vertex(A,'A',-12,10)+vertex(C1,'C',12,10)+vertex(B,'B',0,-11)+vertex(O,'O',0,-11)+label(150,192,'6',C.blue,17);
    art+=mark('incentre-angle-120',arc(O,28,210,330,C.gold)+label(151,159,'120°',C.gold,16)+
      note(376,98,locale,'각의 이등분선이 만나는 점','Meeting point of the bisectors','角平分线的交点'));
    if(step>=2)art+=label(375,145,'6 = 2R sin 120°',C.blue,22);
    if(step===3)art+=mark('incentre-circle-area',label(374,190,'R = 2√3',C.teal,22)+write(373,239,['12π'],t,{size:25}));
    return art;
  }
  equilateralIncentre.prompt=['A와 C를 잇는 현이 O에서 만드는 각을 이용해 반지름을 구하자.',
    'Use the angle at O opposite chord AC to find the radius.',
    '利用弦 AC 在 O 处所对的角求半径。'];

  function equalChords(step,t,locale){
    const o=[149,153],radius=106;
    const pos=deg=>polar(o,radius,deg),a=pos(40),b=pos(60),m=pos(50),opp=pos(230),p=pos(20),q=pos(80);
    let art=circle(o,radius,C.line,'#f4f8fc',1.8)+vertex(o,'O',-12,21)+segment(o,a,C.line,1.7,'4 4')+
      segment(o,b,C.line,1.7,'4 4')+vertex(a,'A',16,-3,C.blue)+vertex(b,'B',9,-14,C.blue);
    art+=mark('chord-twenty-degree-arc',draw(a,b,step===1?part(t,0,.88):1,C.blue)+arc(o,45,40,60,C.gold)+
      label(193,118,'20°',C.gold,16)+label(375,104,'60° − 40° = 20°',C.blue,21));
    if(step>=2)art+=mark('equal-chord-bisector',draw(opp,m,step===2?part(t,0,.85):1,C.teal)+
      dot(...m,5,{fill:C.teal})+vertex(opp,'230°',-18,16,C.teal)+label(370,151,'AT = BT',C.teal,21)+
      label(370,178,'50°, 230°',C.teal,17));
    if(step>=3)art+=mark('matching-base-chords',segment(a,p,C.gold,2.6)+segment(b,q,C.gold,2.6)+
      vertex(p,'20°',15,13,C.gold)+vertex(q,'80°',-7,-11,C.gold)+label(374,213,'20°, 80°',C.gold,19));
    if(step===4)art+=mark('equal-chord-sum',write(367,258,['20 + 50 + 80 + 230 = 380'],t,{size:17}));
    return art;
  }
  equalChords.prompt=['길이가 같은 현이 어떤 각을 이루는지 단위원에서 확인해 보자.',
    'Find the angles of the equal chords on the unit circle.',
    '在单位圆上找出等长弦对应的角。'];

  function hexagonalWalk(step,t,locale){
    const o=[147,151],radius=80,p=Array.from({length:6},(_,i)=>polar(o,radius,60*i));
    let art=circle(o,radius,C.muted,'#f5f8fb',1.4)+poly(p,C.blue,'none',1.9)+
      p.map(v=>segment(o,v,C.line,1.4)).join('')+dot(...o,5,{fill:C.teal})+
      p.map(v=>dot(...v,4.5,{fill:C.blue})).join('');
    art+=mark('seven-unit-disk-vertices',[p[5],o,p[1]].map(v=>draw(p[0],v,step===1?part(t,0,.89):1,C.gold,2.6)).join('')+
      note(373,94,locale,'둘레 점에서 가능한 세 이동','Three moves from a ring point','外圈点有三个允许方向'));
    if(step>=2)art+=mark('walk-centre-ring-recurrence',label(371,136,'Aₖ₊₁ = Bₖ',C.teal,20)+label(373,168,'Bₖ₊₁ = 6Aₖ + 2Bₖ',C.blue,19));
    if(step>=3)art+=mark('walk-fifth-count',label(371,207,'(A₅, B₅) = (192, 744)',C.gold,20));
    if(step===4)art+=mark('hexagonal-walk-probability',frac(323,256,'936','7776',{color:C.blue,size:19})+label(374,264,'=',C.muted,18)+
      frac(421,256,'13','108',{color:C.teal,size:21}));
    return art;
  }
  hexagonalWalk.prompt=['중앙에서 이동하는 경우와 둘레에서 이동하는 경우를 나누어 세어 보자.',
    'Count the moves from the centre separately from the moves from the ring.',
    '分别数出从中心和从外圈出发的移法。'];

  function twoCircleCentres(step,t,locale){
    const at=([x,y])=>[68+13*x,259-13*y];
    const [a,b,c,o,p]=[[8,0],[0,6],[0,0],[25/4,6],[8,25/3]].map(at);
    let art=segment(b,c,C.blue,2.6)+segment(c,a,C.blue,2.6)+
      path([[c[0],c[1]-12],[c[0]+12,c[1]-12],[c[0]+12,c[1]]],C.blue,1.5)+
      vertex(a,'A',10,15)+vertex(b,'B',-12,-7)+vertex(c,'C',-10,17);
    art+=mark('perpendicular-tangent-radii',
      draw(b,o,step===1?part(t,0,.8):1,C.gold)+draw(a,p,step===1?part(t,.15,.85):1,C.teal)+
      vertex(o,'O',-8,16,C.gold)+vertex(p,'P',14,-7,C.teal)+
      note(399,91,locale,'접선과 반지름은 수직','Radii meet tangents at 90°','切线与半径垂直'));
    if(step>=2)art+=mark('centres-from-equal-radii',
      circle(o,13*25/4,C.gold,'none',1.6)+circle(p,13*25/3,C.teal,'none',1.6)+
      segment(a,b,C.muted,1.4,'4 4')+
      label(351,146,'O = (',C.gold,19)+frac(390,141,'25','4',{color:C.gold,size:16})+label(421,146,', 6)',C.gold,19)+
      label(361,188,'P = (8,',C.teal,19)+frac(409,183,'25','3',{color:C.teal,size:16})+label(428,188,')',C.teal,19));
    if(step===3)art+=mark('circle-centre-distance',
      draw(o,p,part(t,0,.8),C.blue,3.1)+label(371,247,'OP =',C.blue,20)+
      frac(424,242,'35','12',{color:C.blue,size:23}));
    return art;
  }
  twoCircleCentres.prompt=['두 접점에서 수직선을 긋고 반지름의 길이를 이용해 중심을 찾자.',
    'Draw perpendiculars at the tangency points and use the radii to locate the centres.',
    '过两个切点作垂线，再利用半径确定圆心。'];

  function intersectingCircles(step,t,locale){
    const cx=-2.5,cy=Math.sqrt(400-cx*cx),dx=(220+11*cx)/31,dy=11*cy/31;
    const scaleE=220/(dx*dx+dy*dy);
    const firstY=(400-11*cx)/(2*cy);
    const secondY=(dx*dx+dy*dy-31*dx+220)/(2*dy);
    const at=([x,y])=>[92+8.3*x,235-8.3*y];
    const [a,b,c,d,e,f,o,p]=[[0,0],[11,0],[cx,cy],[dx,dy],[scaleE*dx,scaleE*dy],
      [20,0],[5.5,firstY],[15.5,secondY]].map(at);
    let art=circle(o,8.3*Math.hypot(5.5,firstY),C.blue,'none',1.6)+
      poly([a,b,c],C.blue,'none',2)+vertex(a,'A',-11,7)+vertex(b,'B',0,17)+vertex(c,'C',-10,-9);
    art+=mark('angle-bisector-equal-products',
      draw(a,e,step===1?part(t,0,.85):1,C.gold,2.8)+
      vertex(d,'D',14,-2,C.gold)+vertex(e,'E',11,-6,C.gold)+
      label(402,98,'AB × AC = AD × AE',C.gold,18));
    if(step>=2)art+=mark('second-circle-power',
      circle(p,8.3*Math.hypot(4.5,secondY),C.teal,'none',1.8)+draw(b,f,step===2?part(t,0,.8):1,C.teal)+
      vertex(f,'F',0,18,C.teal)+label(401,146,'AD × AE = AB × AF',C.teal,18)+label(402,181,'AF = AC = 20',C.teal,18));
    if(step>=3)art+=mark('triangle-cosine',
      note(397,211,locale,'삼각형 ABC에서','In triangle ABC','在三角形 ABC 中')+
      label(372,245,'cos A =',C.blue,18)+frac(431,240,'−1','8',{color:C.blue,size:16}));
    if(step===4)art+=mark('circle-chord-distance',draw(c,f,part(t,0,.8),C.blue,3.1)+
      label(369,277,'CF =',C.blue,20)+write(428,280,['30'],t,{size:23}));
    return art;
  }
  intersectingCircles.prompt=['두 원에서 점 A를 지나는 직선과 각의 이등분선을 따라가 보자.',
    'Trace the secant and the angle bisector through A in the two circles.',
    '沿着过 A 点的割线和角平分线观察两个圆。'];

  function remainderResets(step,t,locale){
    const divisors=[2,3,4,5,6,7,8,9,10];
    const col=i=>127+42*i;
    let art=note(290,72,locale,'n을 1 늘렸을 때 각 나머지','Remainders when n increases by 1','n 增加 1 时的各个余数');
    art+=label(68,109,'d',C.muted)+label(68,144,'n = 13',C.ink,15)+label(68,176,'n = 14',C.ink,15);
    art+=segment([102,119],[493,119],C.line,1.6);
    art+=mark('consecutive-remainders',divisors.map((d,i)=>{
      const reset=14%d===0;
      return (step>=2&&reset?rect(col(i)-16,122,32,65,{fill:'#e9f6f4',rx:6}):'')+
        label(col(i),109,String(d),C.muted,16)+label(col(i),144,String(13%d),C.ink,17)+
        label(col(i),176,String(14%d),step>=2&&reset?C.teal:C.ink,17);
    }).join(''));
    if(step>=2)art+=mark('remainder-reset-sum',label(289,211,'S(n+1) − S(n) = 9 − ∑ d',C.teal,21));
    if(step>=3)art+=mark('possible-reset-divisors',label(289,245,'∑ d = 9  →  {9}, {2, 7}, {4, 5}, {3, 6}, {2, 3, 4}',C.gold,17));
    if(step===4)art+=mark('two-remainder-solutions',label(249,276,'n =',C.teal,20)+write(308,278,['13, 97'],t,{size:23}));
    return art;
  }
  remainderResets.prompt=['나머지가 0이 되는 경우를 찾아 합이 얼마나 바뀌는지 알아보자.',
    'Look for remainders that reset to zero and track the change in the sum.',
    '找出归零的余数，并计算余数和的变化。'];

  const amc10=window.GFIELDProcessAMC10D2021;
  window.GFIELDProcessAMC12D2021=Object.freeze({
    2:amc10[2],8:obtuseVertex,9:equilateralIncentre,10:equalChords,
    15:amc10[18],17:hexagonalWalk,19:amc10[21],
    22:twoCircleCentres,24:intersectingCircles,25:remainderResets
  });
})();
