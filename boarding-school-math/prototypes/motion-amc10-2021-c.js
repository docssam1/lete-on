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
        note(388,226,locale,'두 조건을 만족하는 정수쌍','Integer pairs satisfying both bounds','满足两个条件的整数对')+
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

  window.GFIELDProcessAMC10C2021=Object.freeze({
    7:squareExterior,14:absoluteBoundaries,17:panelHeight,19:rollingDisks,
    20:discriminantPairs,22:tangentSpheres,25:quadraticComposition
  });
})();
