(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const words=(locale,ko,en,zh)=>[ko,en,zh][locale];
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const reveal=(name,body,t)=>mark(name,group(body,'opacity="'+t+'"'));
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const at=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
  const draw=(a,b,t,color=C.teal,width=3)=>segment(a,at(a,b,t),color,width);
  const path=(points,color=C.ink,width=2,fill='none')=>'<path d="M '+points.map(p=>p.join(' ')).join(' L ')+'" fill="'+fill+'" stroke="'+color+'" stroke-width="'+width+'" stroke-linejoin="round"/>';
  const polar=([x,y],r,angle)=>[x+r*Math.cos(angle),y-r*Math.sin(angle)];
  const vertex=(p,name,dx,dy,color=C.ink)=>dot(...p,3.2,{fill:color})+label(p[0]+dx,p[1]+dy,name,color,17);
  function arc(o,r,a,b,color){
    const start=polar(o,r,a),end=polar(o,r,b);
    return '<path d="M '+start.join(' ')+' A '+r+' '+r+' 0 0 0 '+end.join(' ')+'" fill="none" stroke="'+color+'" stroke-width="2.5"/>';
  }
  function arrow(a,b,color=C.ink){
    const angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
    const tip=sign=>[b[0]-8*Math.cos(angle+sign*.48),b[1]-8*Math.sin(angle+sign*.48)];
    return segment(a,b,color,2)+segment(b,tip(1),color,2)+segment(b,tip(-1),color,2);
  }

  function slopeAngle(step,t,locale){
    const o=[95,222],alpha=Math.atan(2),beta=Math.atan(1/3);
    let scene=segment([30,222],[281,222],C.line,1.5)+segment([95,271],[95,37],C.line,1.5);
    for(let i=1;i<=5;i++){
      const x=o[0]+i*27,y=o[1]-i*27;
      scene+=segment([x,217],[x,227],C.line,1)+segment([90,y],[100,y],C.line,1);
    }
    scene+=mark('slope-rays',draw(o,polar(o,190,alpha),step===1?part(t,0,.7):1,C.blue)+
      draw(o,polar(o,176,beta),step===1?part(t,.17,.86):1,C.gold)+
      label(174,45,'m = 2',C.blue)+label(254,134,'m =',C.gold)+frac(294,129,'1','3',{color:C.gold,size:17}));
    if(step===1)scene+=arc(o,29,0,alpha,C.blue)+arc(o,59,0,beta,C.gold)+
      label(123,185,'α',C.blue)+label(158,214,'β',C.gold)+
      label(377,118,words(locale,'가로 방향에서 잰 각','Angles from the x-axis','从 x 轴量起的角'),C.muted,17)+
      label(375,162,'tan α = 2',C.blue,21)+label(355,207,'tan β =',C.gold,20)+frac(422,203,'1','3',{color:C.gold,size:18});
    if(step===2)scene+=mark('slope-difference',arc(o,66,beta,alpha,C.teal)+label(163,180,'45°',C.teal,24)+
      label(381,108,'tan(α − β)',C.teal,21)+frac(365,153,'6 − 1','3 + 2',{color:C.ink,size:19})+
      label(447,158,'= 1',C.teal,21)+label(381,220,'α − β = 45°',C.teal,23));
    return scene;
  }
  slopeAngle.prompt=['두 기울기를 x축에서 잰 각의 탄젠트로 나타내 보자.',
    'Represent the slopes as tangents of the angles from the x-axis.',
    '把两条直线的斜率表示为它们与 x 轴所成角的正切。'];

  function unityRoots(step,t,locale){
    const o=[151,148],radius=91;
    let scene=segment([35,148],[267,148],C.line,1.5)+segment([151,35],[151,262],C.line,1.5)+
      vertex(o,'0',-13,18,C.gold);
    if(step===1)scene+=mark('zero-solution',dot(...o,10,{fill:'none',stroke:C.gold,width:2.3})+
      label(366,118,words(locale,'원점은 해 하나','The origin is one solution','原点是一个解'),C.muted,17)+label(365,177,'z⁶ = |z|²',C.teal,23));
    if(step>=2){
      scene+=reveal('unit-circle',dot(...o,radius,{fill:'none',stroke:C.blue,width:2.2}),step===2?part(t,0,.82):1)+
        label(369,109,'|z| = 1',C.blue,23)+label(369,151,'z⁶ = 1',C.teal,23);
    }
    if(step===3){
      const rays=Array.from({length:6},(_,i)=>{
        const angle=i*Math.PI/3,end=polar(o,radius,angle);
        return group(segment(o,end,C.line,1.4,'4 4')+dot(...end,5,{fill:C.teal}),'opacity="'+part(t,i*.1,i*.1+.25)+'"');
      });
      scene+=mark('six-roots',rays.join('')+arc(o,39,0,Math.PI/3,C.teal)+label(201,126,'60°',C.teal,16));
      scene+=mark('total-solutions',write(368,222,['6 + 1 = 7'],t,{size:23}));
    }
    return scene;
  }
  unityRoots.prompt=['복소평면에서 원점과 단위원 위의 해를 표시해 보자.',
    'Plot the solutions at the origin and on the unit circle.',
    '在复平面上标出原点及单位圆上的解。'];

  function zigzagProjection(step,t,locale){
    const x=38,y=192,scale=3.65,h=30*scale,slope=Math.sqrt(11)/5;
    const a=[x,y],b=[x+100*scale,y],c=[b[0],y-h],d=[x,c[1]];
    const p=[x+(30/slope)*scale,c[1]],q=[x+(60/slope)*scale,y],s=[b[0],y-(100-60/slope)*slope*scale];
    const route=[a,p,q,s];
    let scene=rect(x,c[1],100*scale,h,{fill:'#eef5f8',stroke:C.blue,width:2})+
      vertex(a,'A',-13,18)+vertex(b,'B',13,15)+vertex(c,'C',14,-7)+vertex(d,'D',-13,-7);
    scene+=mark('zigzag-route',route.slice(1).map((point,i)=>draw(route[i],point,step===1?part(t,.21*i,.21*i+.48):1,C.teal,3.8)).join('')+
      vertex(p,'P',0,-12,C.teal)+vertex(q,'Q',0,24,C.teal)+vertex(s,'S',16,2,C.teal));
    scene+=arc(a,30,0,Math.atan(slope),C.gold)+label(x+41,y-8,'θ',C.gold,17);
    if(step===1)scene+=label(229,44,words(locale,'각 선분의 가로 길이','Horizontal length of each leg','每一段的水平长度'),C.muted,19)+
      label(229,67,'ℓ cos θ',C.teal,18);
    if(step>=2){
      const baseline=239;
      scene+=reveal('path-projections',route.slice(1).map((point,i)=>{
        const left=[route[i][0],baseline],right=[point[0],baseline];
        return segment(point,[point[0],baseline],C.line,1.2,'4 3')+arrow(left,right,i%2?C.gold:C.blue);
      }).join('')+label(224,215,'100 m',C.ink),step===2?part(t,0,.8):1);
      if(step===2)scene+=label(246,279,'120 cos θ = 100',C.teal,23);
      if(step===3)scene+=label(206,270,'cos θ =',C.teal,23)+frac(285,265,'5','6',{color:C.teal,size:20});
    }
    if(step===3)scene+=mark('zigzag-angle',label(214,51,'θ = arccos(',C.teal,26)+
      frac(293,46,'5','6',{color:C.teal,size:21})+label(315,51,')',C.teal,26));
    return scene;
  }
  zigzagProjection.prompt=['걸은 길을 밑변에 내려 가로로 이동한 거리만 더해 보자.',
    'Project each leg onto the horizontal edge and add the horizontal distances.',
    '把每一段折线投影到底边，再把水平距离相加。'];

  function imaginaryMaximum(step,t,locale){
    const o=[139,151],unit=46,to=([x,y])=>[o[0]+x*unit,o[1]-y*unit];
    const upper=Array.from({length:81},(_,i)=>{
      const angle=i*Math.PI/40,re=4*Math.cos(angle)-.75,abs=Math.hypot(re,4*Math.sin(angle));
      return [Math.sign(Math.PI-angle)*Math.sqrt(Math.max(0,(abs+re)/2)),Math.sqrt(Math.max(0,(abs-re)/2))];
    });
    const shape=[...upper,...upper.slice().reverse().map(([x,y])=>[x,-y]),upper[0]].map(to);
    let scene=path(shape,C.blue,2)+segment(to([-2.35,0]),to([2.35,0]),C.muted,1.2)+
      segment(to([0,-2.5]),to([0,2.5]),C.muted,1.2)+label(249,172,'u',C.muted)+label(152,38,'v',C.muted);
    if(step===1)scene+=mark('complex-translation',label(360,118,'w = z +',C.blue,23)+
      frac(429,111,'1','2',{color:C.blue,size:19})+label(380,173,'|w² + 0.75| = 4',C.teal,23));
    if(step===2){
      const y=1.2,point=to([1,y]),zero=to([0,y]);
      scene+=mark('fixed-imaginary-part',segment(to([-2.15,y]),to([2.15,y]),C.gold,1.8,'4 4')+
        dot(...at(point,zero,part(t,0,.82)),4.6,{fill:C.gold})+label(365,124,words(locale,'v를 고정해 u를 바꾸기','Fix v and vary u','固定 v，改变 u'),C.muted,17)+
        label(374,171,'u²(u² + 2v² + 1.5) ≥ 0',C.ink,15)+
        label(374,211,words(locale,'u = 0에서 두 번째 항은 0','The extra term is zero at u = 0','u = 0 时附加项为0'),C.teal,16));
    }
    if(step>=3){
      const max=Math.sqrt(19)/2,p=to([0,max]);
      scene+=reveal('imaginary-upper-tangent',segment(to([-2.15,max]),to([2.15,max]),C.teal,2.3,'5 4')+
        dot(...p,5,{fill:C.teal})+label(371,109,'|v² − 0.75| ≤ 4',C.ink,20)+
        label(331,155,'v ≤',C.teal,20)+frac(391,151,'√19','2',{color:C.teal,size:22}),
        step===3?part(t,0,.8):1);
    }
    if(step===4)scene+=mark('imaginary-maximum-reached',label(369,202,words(locale,'u = 0에서 도달','Attained at u = 0','在 u = 0 时取到'),C.muted,17)+
      write(371,246,['19 + 2 = 21'],t,{size:21}));
    return scene;
  }
  imaginaryMaximum.prompt=['같은 높이에서 실수부분을 바꾸어 최대 높이에 닿는 점을 찾아 보자.',
    'Vary the real part at a fixed height, then locate the highest point.',
    '固定虚部、改变实部，找出能达到的最高点。'];

  function frogJumps(step,t,locale){
    const x=55,u=38,y=141,p=n=>[x+u*n,y];
    let scene=segment(p(0),p(10),C.muted,1.65);
    for(let n=0;n<=10;n++)scene+=dot(...p(n),n===0||n===10?4:2.5,{fill:C.muted})+label(x+u*n,y+22,n,C.muted,15);
    scene+=vertex(p(0),'',0,0,C.blue)+vertex(p(10),'',0,0,C.teal);
    const route=[[0,3],[3,5],[5,10]];
    const jumps=route.map(([a,b],i)=>{
      const start=p(a),end=p(b),height=(b-a)*21,color=i===1?C.gold:C.teal;
      return '<path d="M '+start.join(' ')+' Q '+((start[0]+end[0])/2)+' '+(y-height)+' '+end.join(' ')+'" stroke="'+color+'" stroke-width="2.4" fill="none"/>'+
        label((start[0]+end[0])/2,y-height/2-11,b-a,color,19);
    });
    scene+=mark('frog-jump-lengths',jumps.map((jump,i)=>group(jump,'opacity="'+(step===1?part(t,i*.19,i*.19+.35):1)+'"')).join(''));
    if(step===1)scene+=label(243,219,'3 + 2 + 5 = 10',C.teal,24);
    if(step===2)scene+=mark('frog-path-probability',frac(134,211,'1','2³',{color:C.blue})+
      label(174,218,'×',C.muted)+frac(214,211,'1','2²',{color:C.gold})+
      label(254,218,'×',C.muted)+frac(295,211,'1','2⁵',{color:C.blue})+
      label(337,218,'=',C.muted)+frac(390,211,'1','1024',{color:C.teal}));
    if(step>=3){
      let boundaries='';
      for(let i=1;i<=10;i++){
        const left=x+u*(i-1),chosen=i===3||i===5;
        boundaries+=rect(left,191,u,27,{fill:i<=3?'#dcecf9':i<=5?'#f6e6d4':'#e1efeb',stroke:C.line,width:1});
        if(i<10)boundaries+=segment([left+u,184],[left+u,225],chosen?C.teal:C.line,chosen?2.7:1.25,'3 3');
      }
      scene+=reveal('nine-gaps',boundaries,step===3?part(t,0,.8):1);
      scene+=label(247,249,step===3?words(locale,'아홉 경계에서 각각 선택','Choose at each of the nine gaps','在九个间隔处分别选择'):'2⁹ = 512',C.muted,17);
    }
    if(step===4)scene+=mark('frog-total',frac(201,272,'512','1024',{color:C.blue,size:18})+
      label(248,278,'=',C.muted)+frac(296,272,'1','2',{color:C.teal,size:20}));
    return scene;
  }
  frogJumps.prompt=['10에 도착하는 경로를 한 칸씩 끊는 방법으로 세어 보자.',
    'Count paths that hit 10 by choosing where to divide the unit lengths.',
    '选择在哪些单位间隔处停下，数出到达10的路线。'];

  function rowSum(step,t,locale){
    const rows=[[1],[1,1],[1,3,1],[1,5,5,1],[1,7,11,7,1]];
    const x=(r,c)=>147+(c-(r-1)/2)*43,y=r=>37+r*38;
    let scene='';
    for(const [i,row] of rows.entries())for(const [j,n] of row.entries()){
      const r=i+1,emphasized=step>=2&&r===5,origin=[x(r,j),y(r)];
      scene+=rect(origin[0]-17,origin[1]-23,34,31,{rx:5,fill:emphasized?'#ddf0ec':'#f3f6f9',stroke:C.line,width:1})+
        label(...origin,n,emphasized?C.teal:C.ink,17);
    }
    if(step===1)scene+=mark('row-contributors',arrow([x(4,1),y(4)+9],[x(5,2)-3,y(5)-25],C.blue)+
      arrow([x(4,2),y(4)+9],[x(5,2)+3,y(5)-25],C.gold)+
      label(383,113,words(locale,'위의 두 수와 1','Two above, then add one','上方两数相加再加1'),C.muted,17)+
      label(374,158,'5 + 5 + 1 = 11',C.teal,23));
    if(step>=2)scene+=reveal('row-sum-rule',label(374,105,words(locale,'행의 합','Sum of the row','每行的和'),C.muted,18)+
      label(376,143,'Sₙ = 2Sₙ₋₁ + n − 2',C.ink,18),step===2?part(t,0,.75):1);
    if(step>=3)scene+=mark('shifted-row-sum',label(374,180,'Tₙ = Sₙ + n',C.gold,19)+
      label(374,211,'Tₙ = 2Tₙ₋₁',C.ink,18)+label(375,241,'Sₙ = 2ⁿ − n',C.teal,20));
    if(step===4)scene+=mark('row-units-digit',label(112,277,'2 → 4 → 8 → 6',C.muted,18)+
      write(372,280,['8 − 3 = 5'],t,{size:21}));
    return scene;
  }
  rowSum.prompt=['한 행의 합을 구할 때 바로 위 행의 수가 몇 번 들어가는지 보자.',
    'Track how many times the previous entries contribute to the next row sum.',
    '观察上一行每个数对下一行的和有几次贡献。'];

  function subsetStarts(step,t,locale){
    let scene='';
    if(step<=2){
      const first=[0,2,3,null],labels=['A₁','A₂','A₃','A₄'];
      const x=139,y=76,s=53;
      for(const [i,name] of labels.entries())scene+=label(x+(i+.5)*s,y-13,name,C.muted,19);
      for(const [i,start] of first.entries()){
        scene+=label(102,y+(i+.66)*35,i+1,C.ink,17);
        for(let j=0;j<4;j++){
          const present=start!==null&&j>=start;
          const startNow=j===start;
          scene+=rect(x+j*s,y+i*35,s,35,{fill:startNow?'#bbdfd6':present?'#e4f1ee':'#f5f7fa',stroke:C.line,width:1})+
            (present?dot(x+(j+.5)*s,y+(i+.5)*35,startNow?5.8:4,{fill:C.teal}):'');
        }
      }
      scene+=label(246,238,words(locale,'첫 등장 이후 모든 집합에 포함','Membership continues after entry','首次出现后便留在后面的集合中'),C.muted,17);
      scene+=mark(step===1?'element-entry':'independent-entry-choices',label(245,276,step===1?
        words(locale,'4가지는 집합을 고르고, 1가지는 들어가지 않기','4 start positions and 1 never-entry choice','4种进入位置，再加1种不出现'):
        '(n + 1)¹⁰',C.teal,step===1?16:24));
    }else{
      const residues=[0,1,4,9,6,5,6,9,4,1];
      const start=79,cell=39,y=111;
      scene+=label(257,53,'K = 2¹⁰ + 3¹⁰ + … + 11¹⁰',C.ink,23)+
        label(51,101,'a',C.muted,17)+label(51,148,'a¹⁰',C.muted,17);
      for(let i=0;i<10;i++){
        const x=start+i*cell, color=i>0&&i<5?C.blue:i>5?C.gold:C.muted;
        scene+=rect(x,y-33,cell,86,{fill:i%2?'#f4f8fa':'#fff',stroke:C.line,width:1})+
          label(x+cell/2,102,i,C.ink,18)+label(x+cell/2,146,residues[i],color,18);
      }
      scene+=mark('last-digit-pairs',label(255,195,words(locale,'짝을 이룬 밑은 끝자리가 같아','Paired bases have the same last digit','成对的底数有相同个位'),C.muted,17));
      if(step===4)scene+=mark('subset-remainder',label(257,233,'2 × (1 + 4 + 9 + 6) + 5 = 45',C.ink,19)+
        label(256,272,words(locale,'10으로 나눈 나머지 5','Remainder on division by 10: 5','除以10的余数为5'),C.teal,21));
    }
    return scene;
  }
  subsetStarts.prompt=['각 원소가 처음 나타나는 집합만 표시해 수열을 세어 보자.',
    'Count the sequences by marking the first set in which each element appears.',
    '只标出每个元素首次出现的集合，据此数出序列。'];

  function tangentPolynomial(step,t,locale){
    const o=[139,186],angle=Math.PI/5;
    let scene='';
    if(step<=2){
      const unit=77,p=polar(o,unit/Math.cos(angle),angle),base=[p[0],o[1]];
      scene+=segment([42,186],[263,186],C.line,1.6)+segment([139,235],[139,61],C.line,1.6)+
        segment(base,p,C.blue,2,'4 4')+draw(o,p,step===1?part(t,0,.8):1,C.teal,3.2)+
        vertex(p,'1 + it',18,-13,C.teal)+arc(o,34,0,angle,C.gold)+
        label(188,174,'x',C.gold)+label(base[0],211,'1',C.ink)+label(p[0]+18,(p[1]+base[1])/2,'t',C.blue);
      if(step===1)scene+=mark('tangent-substitution',label(379,135,'t = tan x',C.teal,24)+
        label(380,183,words(locale,'실수부 1, 허수부 t','Real part 1, imaginary part t','实部1，虚部 t'),C.muted,17));
      if(step===2)scene+=mark('complex-power-ratio',label(376,103,'(1 + it)²⁰²³',C.teal,24)+
        frac(377,156,'sin 2023x','cos 2023x',{color:C.ink,size:20})+label(376,218,'= tan 2023x',C.teal,23));
    }
    if(step>=3){
      const terms=['1','it','−t²','−it³','t⁴','it⁵','…','−it²⁰²³'];
      scene+=label(250,52,'(1 + it)²⁰²³',C.teal,24)+
        label(248,86,words(locale,'각 항에서 이항계수에 곱하는 부분','Factors multiplying the binomial coefficients','各项中与二项式系数相乘的部分'),C.muted,17);
      for(const [i,term] of terms.entries()){
        const x=52+i*55,imaginary=[1,3,5,7].includes(i),color=imaginary?C.teal:C.blue;
        const y=imaginary?169:129;
        scene+=rect(x-25,y-25,50,34,{rx:4,fill:imaginary?'#ddf0ec':'#e7eff8',stroke:step===4&&i===7?C.teal:C.line,width:step===4&&i===7?2.2:1})+
          label(x,y-2,term,color,i===7?14:18);
      }
      scene+=mark('polynomial-parity',label(150,219,words(locale,'짝수 차수 → 실수부','Even degrees → real part','偶次项 → 实部'),C.blue,16)+
        label(365,219,words(locale,'홀수 차수 → 허수부','Odd degrees → imaginary part','奇次项 → 虚部'),C.teal,16));
    }
    if(step===4)scene+=mark('top-tangent-coefficient',label(149,270,'i²⁰²³ = i³ = −i',C.ink,22)+label(364,270,'a₂₀₂₃ = −1',C.teal,25));
    return scene;
  }
  tangentPolynomial.prompt=['복소수의 거듭제곱에서 홀수 차수 항의 계수를 찾아 보자.',
    'Find the highest odd-degree coefficient in the complex power.',
    '从复数的幂中找出最高奇次项的系数。'];

  function logarithmicMidpoint(step,t,locale){
    const of=(x,y)=>[44+18*x,249-42*y];
    const a=6-2*Math.sqrt(5),b=6+2*Math.sqrt(5),p=of(a,Math.log2(a)),q=of(b,Math.log2(b)),m=of(6,2);
    const curve=Array.from({length:37},(_,i)=>.55+i*.3).map(x=>of(x,Math.log2(x)));
    let scene=segment(of(0,0),of(11.8,0),C.line)+segment(of(0,-.6),of(0,3.7),C.line)+
      path(curve,C.blue,1.7)+label(207,86,'y = log₂ x',C.blue,16)+
      mark('log-midpoint-chord',segment(p,q,C.teal,2.3)+vertex(p,'A',-11,18,C.blue)+vertex(q,'B',13,-1,C.blue)+
      vertex(m,'(6, 2)',-2,24,C.teal)+label(361,67,'a + b = 12',C.blue,20)+label(361,105,'log₂ a + log₂ b = 4',C.blue,17));
    if(step>=2)scene+=mark('log-midpoint-product',label(361,152,'ab = 16',C.teal,22)+
      label(360,193,'(a − b)² = 144 − 64',C.blue,17));
    if(step===3)scene+=mark('log-midpoint-distance',write(358,248,['√80 = 4√5'],t,{size:22}));
    return scene;
  }
  logarithmicMidpoint.prompt=['중점의 좌표를 이용해 두 가로 좌표의 합과 곱을 구하자.',
    'Use the midpoint coordinates to find the sum and product of the two x-coordinates.',
    '利用中点坐标求两个横坐标的和与积。'];

  function positiveRatio(step,t,locale){
    let scene=mark('positive-ratio-branches',label(240,54,'(y − x)² = 4y²',C.ink,23)+
      rect(47,86,165,48,{rx:6,fill:'#f5e8dc'})+rect(267,86,165,48,{rx:6,fill:'#e7f3ef'})+
      label(130,116,'x = −y',C.gold,23)+label(350,116,'x = 3y',C.teal,23)+
      label(130,156,words(locale,'양수 조건에 맞지 않음','Fails positivity','不满足正数条件'),C.muted,17));
    if(step>=2)scene+=mark('positive-ratio-substitute',label(155,202,'y³ = 9y²',C.blue,22)+label(343,202,'y = 9',C.teal,23));
    if(step===3)scene+=mark('positive-ratio-total',write(240,262,['x + y = 27 + 9 = 36'],t,{size:22}));
    return scene;
  }
  positiveRatio.prompt=['제곱을 풀어 두 식을 만든 뒤 양수 조건을 확인하자.',
    'Take the two square-root branches and apply the positivity condition.',
    '开平方得到两种情况，再检查正数条件。'];

  function adjacentCubes(step,t,locale){
    let scene=mark('cubes-pair-neighbours',label(240,54,'(2³ − 1³) + (4³ − 3³) + … + (18³ − 17³)',C.ink,21)+
      rect(61,84,358,74,{rx:6,fill:'#e9f2f8'})+label(240,114,'(2k)³ − (2k − 1)³',C.blue,23)+
      label(240,144,'= 12k² − 6k + 1',C.teal,23));
    if(step===2)scene+=mark('cubes-sum-terms',label(123,197,'∑k² = 285',C.blue,20)+label(347,197,'∑k = 45',C.blue,20)+
      write(240,259,['12 × 285 − 6 × 45 + 9 = 3159'],t,{size:22}));
    return scene;
  }
  adjacentCubes.prompt=['이웃한 세제곱끼리 짝지어 합을 구하자.',
    'Pair each even cube with the preceding odd cube.',
    '把每个偶数的立方与前一个奇数的立方配对。'];

  function productOfLogRoots(step,t,locale){
    let scene=mark('log-roots-normalize-base',label(240,41,'t = log₂₀₂₃ x',C.blue,23)+
      label(240,75,'a = log₂₀₂₃ 7,  b = log₂₀₂₃ 289',C.blue,18)+label(240,105,'a + b = 1',C.teal,21));
    if(step>=2)scene+=mark('log-roots-clear-denominators',frac(111,144,'1','t + a',{color:C.blue,size:17})+
      label(166,148,'+',C.muted)+frac(220,144,'1','t + b',{color:C.blue,size:17})+label(279,148,'=',C.muted)+
      frac(337,144,'1','t + 1',{color:C.teal,size:18})+label(240,188,'t² = 1 − ab',C.teal,23));
    if(step>=3)scene+=mark('log-roots-opposite-values',
      segment([68,226],[406,226],C.line,2)+[124,238,352].map((x,i)=>dot(x,226,i===1?3:5,{fill:i===1?C.muted:C.blue})).join('')+
      label(124,252,'−√(1 − ab)',C.blue,16)+label(238,252,'0',C.muted,16)+label(352,252,'√(1 − ab)',C.blue,16));
    if(step===4)scene+=mark('log-roots-product',label(240,285,'x₁x₂ = 2023⁰ = 1',C.teal,20));
    return scene;
  }
  productOfLogRoots.prompt=['밑을 2023으로 통일하면 두 해가 어떻게 연결되는지 보자.',
    'Use a common logarithm base to see how the two solutions are related.',
    '把对数统一换成以2023为底，再看两个解之间的关系。'];

  function divisorFunction(step,t,locale){
    let scene=mark('divisor-function-unique',label(240,38,'f(1) = 1',C.blue,22)+
      label(240,74,words(locale,'d > 1이면 n ÷ d < n','d > 1 means n ÷ d < n','d > 1 时，n ÷ d < n'),C.muted,20));
    if(step>=2)scene+=mark('divisor-function-prime-powers',rect(45,102,390,65,{rx:8,fill:'#e9f2f9'})+
      label(240,127,'g(pᵉ) = 1 − p',C.blue,21)+label(240,153,'pᵉ + (1 − p)(1 + p + … + pᵉ⁻¹) = 1',C.blue,17));
    if(step>=3)scene+=mark('divisor-function-multiply-sums',label(240,204,
      words(locale,'소인수별 약수의 합을 각각 계산','Multiply the separate prime-power sums','将各素数幂对应的和相乘'),C.muted,17)+
      label(240,232,'1 × 1 × … × 1 = 1',C.teal,20));
    if(step===4)scene+=mark('divisor-function-value',write(240,274,['f(2023) = (1 − 7)(1 − 17) = 96'],t,{size:20}));
    return scene;
  }
  divisorFunction.prompt=['소수의 거듭제곱부터 계산해 약수의 합을 소인수별로 나누자.',
    'Evaluate the prime powers first, then factor the divisor sum.',
    '先处理素数的幂，再按素因子拆开约数和。'];

  function threeEqualityConditions(step,t,locale){
    let scene=mark('three-equality-lower-bounds',
      ['1 + 2a ≥ 2√(2a)','2 + 2b ≥ 4√b','2a + b ≥ 2√(2ab)'].map((f,i)=>
        rect(57,43+i*46,366,38,{rx:5,fill:i%2?'#eaf5ef':'#eaf1f8'})+
        label(240,69+i*46,f,i%2?C.teal:C.blue,22)).join(''));
    if(step>=2)scene+=mark('three-equality-product',label(240,206,'2√(2a) · 4√b · 2√(2ab) = 32ab',C.blue,20));
    if(step===3)scene+=mark('three-equality-pair',label(171,260,'1 = 2a,  2 = 2b,  2a = b',C.ink,18)+
      label(329,260,'(',C.teal,21)+frac(346,255,'1','2',{color:C.teal,size:19})+label(376,260,', 1)',C.teal,20));
    return scene;
  }
  threeEqualityConditions.prompt=['세 부등식에서 등호가 동시에 성립하는 값을 찾아보자.',
    'Find the values that give equality in all three inequalities.',
    '找出能让三个不等式同时取等号的数值。'];

  const shared=window.GFIELDProcessAMC10A2023;
  window.GFIELDProcessAMC12A2023=Object.freeze({
    1:shared?.[1],2:shared?.[2],3:shared?.[3],4:shared?.[5],5:shared?.[7],
    6:logarithmicMidpoint,7:shared?.[9],8:shared?.[10],9:shared?.[11],10:positiveRatio,
    11:slopeAngle,12:adjacentCubes,13:shared?.[16],14:unityRoots,15:zigzagProjection,
    16:imaginaryMaximum,17:frogJumps,18:shared?.[22],19:productOfLogRoots,20:rowSum,
    21:shared?.[25],22:divisorFunction,23:threeEqualityConditions,24:subsetStarts,25:tangentPolynomial
  });
})();
