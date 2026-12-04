(() => {
  'use strict';
  const {C,text,line,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const words=(i,ko,en,zh)=>[ko,en,zh][i];
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const blend=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
  const draw=(a,b,t,color,width=3)=>segment(a,blend(a,b,t),color,width);
  const circle=(p,r,stroke,fill='none',width=2)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'"/>';
  const polar=([x,y],r,angle)=>[x+r*Math.cos(angle),y-r*Math.sin(angle)];
  function arc(o,r,from,to,color,width=2){
    const a=polar(o,r,from),b=polar(o,r,to);
    return '<path d="M '+a.join(' ')+' A '+r+' '+r+' 0 '+(to-from>Math.PI?1:0)+' 0 '+b.join(' ')+'" stroke="'+color+'" fill="none" stroke-width="'+width+'" stroke-linecap="round"/>';
  }

  function commonChord(step,t,locale){
    const origin=[96,243],u=8.8;
    const at=([x,y])=>[origin[0]+u*x,origin[1]-u*y];
    const red=at([4,0]),blue=at([0,10]),crossing=at([200/29,80/29]);
    let scene=circle(blue,10*u,C.blue,'#edf4fa')+circle(red,4*u,C.gold,'#f3e8d5')+
      segment(at([-10.7,0]),at([17.5,0]),C.line,1.5)+segment(at([0,-5.2]),at([0,22.5]),C.line,1.5)+
      label(252,260,'x',C.muted,15)+label(85,49,'y',C.muted,15)+
      dot(...origin,3.5,{fill:C.ink})+label(86,262,'O',C.ink,16)+
      dot(...red,3,{fill:C.gold})+dot(...blue,3,{fill:C.blue});
    scene+=label(red[0]+5,red[1]+23,'(4, 0)',C.gold,16)+label(124,148,'(0, 10)',C.blue,16);
    if(step===1)scene+=mark('circle-centres',label(360,128,words(locale,'원의 중심과 반지름','Centres and radii','圆心与半径'),C.muted,19)+
      label(360,169,'4, 10',C.teal,23));
    if(step>=2){
      scene+=mark('circle-equations',label(369,96,'x² + y² = 8x',C.gold,22)+label(369,137,'x² + y² = 20y',C.blue,22)+
        dot(...crossing,3.4,{fill:C.teal}));
    }
    if(step===3)scene+=mark('radical-axis',draw(origin,crossing,part(t,0,.9),C.teal)+
      group(segment(at([-7.5,-3]),origin,C.teal,1.6,'4 4')+segment(crossing,at([17,6.8]),C.teal,1.6,'4 4'),'opacity="'+part(t,.55,1)+'"')+
      label(355,184,'8x = 20y',C.ink,22)+label(338,237,'y =',C.teal,22)+frac(373,229,'2','5',{color:C.teal,size:20})+label(400,237,'x',C.teal,22));
    return scene;
  }
  commonChord.prompt=['두 원의 방정식을 빼서 교점을 지나는 직선을 찾아보자.',
    'Subtract the circle equations to find the line through the intersections.',
    '两圆方程相减，求经过两个交点的直线。'];

  function frogLanding(step,t,locale){
    const a=[173,155],o=[69,155],radius=104,delta=2*Math.asin(1/4),upper=polar(a,radius,Math.PI-delta);
    let scene=circle(a,radius,C.blue,'#eef4fa')+segment(o,a,C.blue,2.4)+dot(...a,3.5,{fill:C.blue})+
      dot(...o,3.5,{fill:C.ink})+label(178,177,'A',C.blue,16)+label(54,159,'O',C.ink,16);
    if(step===1)scene+=mark('second-jump-circle',label(365,135,words(locale,'두 번째 도약의 착지점','Second landing positions','第二次跳跃的落点'),C.muted,17)+
      label(370,178,words(locale,'반지름 2','Radius 2','半径为2'),C.blue,22));
    if(step>=2){
      scene+=mark('landing-boundary',circle(o,radius/2,C.gold,'none',1.6)+segment(a,upper,C.teal,2)+
        segment(o,upper,C.gold,2)+dot(...upper,3.5,{fill:C.teal})+label(61,90,'B',C.teal,16)+
        arc(a,36,Math.PI-delta,Math.PI,C.gold)+label(125,143,'θ',C.gold,17));
      if(step===2)scene+=label(376,157,'OB = 4 sin(θ ÷ 2)',C.ink,20)+label(376,200,'OB < 1',C.gold,21);
    }
    if(step===3)scene+=mark('allowable-landing-arc',arc(a,radius,Math.PI-delta,Math.PI-delta+2*delta*part(t,0,.85),C.teal,4)+
      label(371,140,words(locale,'허용되는 원호의 비율','Fraction of the circle','允许圆弧所占的比例'),C.muted,17)+
      frac(370,189,'2 arcsin(¼)','π',{color:C.teal,size:21}));
    return scene;
  }
  frogLanding.prompt=['두 번째 도약에서 출발점과의 거리가 1보다 작은 원호를 찾아보자.',
    'Find the arc of second landing points less than one unit from the start.',
    '找出第二次落点与起点的距离小于1的那段弧。'];

  function lampshade(step,t,locale){
    const o=[154,242],u=10.8,outer=12*u,inner=6*u;
    const bug=polar(o,outer,0),honey=polar(o,inner,Math.PI/2),contact=polar(o,inner,Math.PI/3);
    if(step===1){
      const a=[74,111],b=[174,111],c=[224,198],d=[24,198],foot=[174,198];
      return mark('frustum-cross-section',segment(a,b,C.blue,3)+segment(b,c,C.blue,3)+
        segment(c,d,C.blue,3)+segment(d,a,C.blue,3)+segment(b,foot,C.line,2)+
        dot(...foot,3,{fill:C.gold})+label(196,220,'3',C.gold,18)+label(154,163,'3√3',C.gold,19)+
        label(220,152,'6',C.teal,21)+label(373,135,words(locale,'단면에서 모선의 길이','Slant length in cross-section','由轴截面求母线长'),C.muted,17)+
        label(371,184,'√(3² + (3√3)²) = 6',C.teal,19));
    }
    const outerL=polar(o,outer,Math.PI),innerL=polar(o,inner,Math.PI);
    let scene=mark('frustum-net',arc(o,outer,0,Math.PI,C.blue,2.5)+arc(o,inner,0,Math.PI,C.blue,2.5)+
      segment(outerL,innerL,C.blue,2.5)+segment(polar(o,inner,0),bug,C.blue,2.5)+
      segment(o,bug,C.line,1.5,'4 4')+segment(o,honey,C.line,1.5,'4 4')+
      arc(o,29,0,Math.PI/2,C.gold)+frac(189,205,'π','2',{color:C.gold,size:15})+
      dot(...bug,4,{fill:C.blue})+dot(...honey,4,{fill:C.gold})+
      label(267,265,words(locale,'벌레','Bug','虫'),C.blue,16)+
      label(155,158,words(locale,'꿀','Honey','蜂蜜'),C.gold,16));
    if(step===2)scene+=label(371,134,words(locale,'원뿔대의 옆면','Unfolded lateral surface','圆台侧面展开图'),C.muted,17)+label(371,177,words(locale,'전체 중심각은 π','Sector angle is π','扇形圆心角为 π'),C.blue,20);
    if(step>=3){
      scene+=mark('frustum-inner-tangent',segment(bug,honey,C.muted,1.45,'4 4')+segment(o,contact,C.line,1.5,'3 4')+
        draw(bug,contact,step===3?part(t,0,.8):1,C.teal,3)+dot(...contact,3.5,{fill:C.teal})+
        label(368,139,'√(12² − 6²) = 6√3',C.teal,20));
    }
    if(step>=4){
      scene+=mark('frustum-inner-arc',arc(o,inner,Math.PI/3,Math.PI/3+Math.PI/6*(step===4?part(t,0,.87):1),C.gold,4)+
        label(366,180,words(locale,'안쪽 원호','Inner arc','内圆弧'),C.gold,17)+label(327,216,'6 ×',C.gold,19)+
        frac(366,208,'π','6',{color:C.gold,size:18})+label(403,216,'= π',C.gold,18));
    }
    if(step===5)scene+=mark('frustum-shortest-path',write(369,267,['6√3 + π'],t,{size:21}));
    return scene;
  }
  lampshade.prompt=['원뿔대의 옆면을 펼쳐 벌레에서 꿀까지의 최단 경로를 찾아보자.',
    'Unfold the lampshade and find the shortest route from the bug to the honey.',
    '展开圆台的侧面，找出从虫到蜂蜜的最短路径。'];

  const prior=window.GFIELDProcessAMC10B2023;
  window.GFIELDProcessAMC12B2023=Object.freeze({
    5:prior[10],6:prior[12],9:prior[13],10:commonChord,13:prior[17],
    19:prior[21],20:frogLanding,21:lampshade,25:prior[25]
  });
})();
