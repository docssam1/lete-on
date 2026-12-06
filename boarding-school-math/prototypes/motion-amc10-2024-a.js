// Each scene depicts the calculation used by the corresponding authored solution.
(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const shared=window.GFIELDProcessAMC12A2024;
  const words=(lang,ko,en,zh)=>[ko,en,zh][lang];
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const caption=(x,y,value,color=C.teal,size=17)=>text(x,y,value,{size,color});
  const pen=(a,b,t,color,width=3)=>t?segment(a,[mix(a[0],b[0],t),mix(a[1],b[1],t)],color,width):'';
  const polygon=(points,stroke,fill='none',width=1.7)=>
    '<polygon points="'+points.map(p=>p.join(',')).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round" />';

  function scores(step,t,lang){
    const changes=[80,-90,-10,60,-40], totals=[1700];
    const x=i=>68+i*73, axis=116;
    const date=i=>words(lang,'8월 '+(i+1)+'일','Aug '+(i+1),'8月'+(i+1)+'日');
    let scene=segment([94,axis],[454,axis],C.ink,1.5);
    scene+=caption(67,86,'1700',C.ink,20);
    scene+=caption(67,109,words(lang,'첫날 점수','Starting score','首日得分'),C.muted,14);
    for(const [i,change] of changes.entries()){
      totals.push(totals[i]+change);
      const drawn=(step===1?part(t,i*.11,i*.11+.4):1)*Math.abs(change)*.76;
      const center=x(i+1), positive=change>0, color=positive?C.blue:C.gold;
      scene+=mark('change-'+(i+2),rect(center-11,positive?axis-drawn:axis,22,drawn,{fill:positive?'#9bc1e0':'#efc18f',stroke:color})+
        caption(center,positive?axis-drawn-10:axis+drawn+17,positive?'+'+change:'−'+Math.abs(change),color,16));
    }
    scene+=totals.map((score,i)=>caption(x(i),219,date(i),C.muted,14)+
      (step===2?group(caption(x(i),248,score,C.ink,20),'opacity="'+part(t,i*.08,i*.08+.27)+'"'):'')).join('');
    if(step===2)scene+=mark('average-score',write(252,279,['10290 ÷ 6 = 1715'],part(t,.55,1),{size:20}));
    return scene;
  }
  scores.prompt=['전날과 비교한 점수 변화로 6일의 점수와 평균을 구해 보자.',
    'Use each day’s change from the previous day to find the six scores and their mean.',
    '根据每天与前一天相比的得分变化，求六天的得分与平均数。'];

  function tangent(step,t,lang){
    const scale=5.3,R=12*scale, altitude=24*scale, side=16*Math.sqrt(3)*scale;
    const v=[216,229], base=[v[0]-side,v[1]], apex=[v[0]-side/2,v[1]-altitude];
    const length=4*Math.sqrt(3)*scale, tPoint=[v[0]+length,v[1]], o=[tPoint[0],v[1]-R];
    const p=[v[0]-length/2,v[1]-12*scale/2];
    let scene=polygon([base,apex,v],C.ink,'#eef3f7')+segment([34,v[1]],[339,v[1]],C.ink,1.5);
    scene+=dot(...o,R,{fill:'none',stroke:C.line,width:2});
    if(step===3){
      const nearArc='M'+v.join(' ')+' L'+tPoint.join(' ')+' A'+R+' '+R+' 0 0 1 '+p.join(' ')+' Z';
      scene+=mark('open-region',group('<path d="'+nearArc+'" fill="#d9eeea" stroke="'+C.teal+'" stroke-width="1.8" />','opacity="'+part(t,0,.65)+'"'));
    }
    scene+=mark('tangent-radii',segment(v,tPoint,C.blue,3)+segment(v,p,C.blue,3)+
      segment(o,tPoint,C.gold,2.7)+segment(o,p,C.gold,2.7));
    for(const [position,label,dx,dy] of [[v,'V',-7,21],[tPoint,'T',4,21],[o,'O',14,-8],[p,'P',-11,-7]]){
      scene+=dot(...position,3.4,{fill:C.ink})+caption(position[0]+dx,position[1]+dy,label,C.ink);
    }
    scene+=rect(tPoint[0]-9,tPoint[1]-9,9,9,{fill:'none',stroke:C.gold,width:1});
    scene+='<path d="M '+(v[0]+18)+' '+v[1]+' A 18 18 0 0 0 '+(v[0]-9)+' '+(v[1]-9*Math.sqrt(3))+
      '" fill="none" stroke="'+C.blue+'" stroke-width="1.7" />';
    scene+=caption(396,111,'∠TVP = 120°',C.blue);
    if(step>=2)scene+=mark('bisect-angle',segment(v,o,C.muted,1.7,'5 5')+
      caption(398,150,'VT = 4√3')+caption(tPoint[0]+17,(o[1]+tPoint[1])/2+5,'12',C.gold));
    if(step===3)scene+='<path d="M '+o[0]+' '+(o[1]+22)+' A 22 22 0 0 1 '+(o[0]-11*Math.sqrt(3))+' '+(o[1]+11)+
      '" fill="none" stroke="'+C.gold+'" stroke-width="1.7" />'+caption(399,189,'∠TOP = 60°',C.gold)+
      caption(398,229,'48√3 − 24π')+caption(397,256,words(lang,'남은 영역','Area of the gap','空隙面积'),C.muted,15);
    return scene;
  }
  tangent.prompt=['접점에 반지름을 그어 정삼각형과 원 사이의 넓이를 구해 보자.',
    'Draw the radii to the tangency points to find the area between the circle and triangle.',
    '连接圆心和切点，求圆与三角形之间的面积。'];

  function rectangles(step,t,lang){
    const pieces=[[0,0,6,12,36],[0,12,8,8,32],[6,0,4,8,16],[6,8,2,4,4],[8,8,2,2,2],[8,10,5,10,25],
      [10,0,4,4,8],[10,4,3,6,9],[13,4,1,2,1],[14,0,6,6,18],[13,6,7,14,49]];
    const x=u=>51+u*13.25, y=v=>44+v*13.25/Math.SQRT2;
    let scene=pieces.map(([a,b,w,h,area])=>{
      const focus=step>=2&&(area===32||area===36);
      const color=area===36?C.gold:C.blue, fill=area===36?'#faecda':'#e8f1f8';
      return rect(x(a),y(b),w*13.25,h*13.25/Math.SQRT2,{fill:focus?fill:C.paper,stroke:focus?color:C.ink,width:focus?2:1.4})+
        caption(x(a+w/2),y(b+h/2)+5,area,focus?color:C.ink,16);
    }).join('');
    scene+=caption(x(0),y(20)+22,'A',C.ink)+caption(x(20),y(20)+22,'B',C.ink)+
      caption(x(10),y(20)+24,'w',C.ink);
    if(step===1)scene+=caption(405,105,words(lang,'전체 넓이','Total area','总面积'),C.muted)+caption(405,142,'wh = 200');
    if(step>=2){
      const height=step===2?part(t,.04,.68):1;
      scene+=mark('left-edge-pieces',pen([x(0)-7,y(0)],[x(0)-7,y(12)],height,C.gold)+
        pen([x(0)-7,y(12)],[x(0)-7,y(20)],height,C.blue)+caption(25,139,'h',C.ink)+
        frac(397,89,'3√2w','10',{color:C.gold})+frac(395,169,'2h','5',{color:C.blue}));
    }
    if(step===3)scene+=mark('outer-width',caption(405,225,'w² = 200√2')+caption(405,254,'w = 10 × ⁴√8'));
    return scene;
  }
  rectangles.prompt=['왼쪽 변을 이루는 넓이 36과 32의 두 직사각형으로 AB의 길이를 찾아 보자.',
    'Use the two rectangles of areas 36 and 32 on the left edge to find AB.',
    '利用左边面积为36和32的两个小长方形求AB的长度。'];

  function kite(step,t,lang){
    const root=Math.sqrt(3), h=root/2, at=(x,y)=>[68+43*x,197-43*y];
    const a=at(0,0), b=at(6,0), c=at(2.5,3*h), m=at(3,0), v=at(1.5,h),
      p=at(1.5,3*h), cap=at(3,4*h), r=at(4.5,3*h), s=at(4.5,h),
      w=at(5.5,h), low=at(4.5,-h), leftLow=at(.5,-h), rightLow=at(2.5,-h);
    let scene=polygon([a,v,p,c,cap,r,s,w,b,low,m,rightLow,leftLow],C.line,'#f7f9fb',1.6);
    scene+=polygon([a,b,c],C.ink,'#e4eef7',2.2);
    scene+=mark('triangle-base',segment(a,m,C.blue,2.8)+segment(m,b,C.blue,2.8)+
      segment(a,leftLow,C.blue,1.5)+segment(leftLow,rightLow,C.blue,1.5)+segment(rightLow,m,C.blue,1.5)+
      segment(m,low,C.blue,1.5)+segment(low,b,C.blue,1.5)+
      caption(132,224,'3',C.blue)+caption(261,224,'3',C.blue));
    for(const [location,name,dx,dy] of [[a,'A',-11,14],[b,'B',12,14],[c,'C',0,-8]]){
      scene+=dot(...location,3,{fill:C.ink})+caption(location[0]+dx,location[1]+dy,name,C.ink);
    }
    if(step>=2){
      const progress=step===2?t:1;
      scene+=mark('outer-rise',pen(a,v,part(progress,0,.38),C.gold)+pen(v,p,part(progress,.32,.67),C.gold)+
        pen(p,c,part(progress,.65,1),C.gold)+caption(104,168,'30°',C.gold)+caption(112,109,'√3',C.gold));
    }
    if(step>=3){
      const foot=at(2.5,0);
      scene+=mark('perpendicular-height',segment(c,foot,C.teal,2.3,'5 4')+
        rect(foot[0],foot[1]-9,9,9,{fill:'none',stroke:C.teal,width:1.3})+
        frac(389,120,'3√3','2',{color:C.teal})+caption(390,85,words(lang,'삼각형의 높이','Triangle height','三角形的高'))+
        caption(389,184,words(lang,'삼각형의 넓이','Triangle area','三角形面积'))+
        frac(389,218,'9√3','2',{color:C.teal}));
    }
    return scene;
  }
  kite.prompt=['연꼴로 이루어진 그림에서 삼각형 ABC의 밑변과 높이를 찾아 보자.',
    'Use the kite edges to find the base and height of triangle ABC.',
    '利用筝形的边求三角形ABC的底和高。'];

  function cube(step,t,lang){
    const project=([a,b,c])=>[142+80*a-65*b,216+22*a+27*b-123*c];
    const all=Array.from({length:8},(_,n)=>[n&1,(n>>1)&1,(n>>2)&1]);
    let scene='';
    for(const [i,origin] of all.entries()){
      for(const delta of [1,2,4]){
        if(!(i&delta))scene+=segment(project(origin),project(all[i+delta]),C.line,1.8);
      }
    }
    const start=[0,0,0];
    scene+=dot(...project(start),5,{fill:C.ink})+caption(107,211,'(0, 0, 0)',C.ink,16);
    if(step===1){
      for(const end of [[1,0,0],[0,1,0],[0,0,1]])scene+=pen(project(start),project(end),t,C.blue);
      scene+=caption(371,135,'6⁴ = 1296',C.ink);
    } else {
      const points=step===2?[[0,0,0],[1,0,0],[1,0,1],[0,0,1],[0,0,0]]
        :[[0,0,0],[1,0,0],[1,0,1],[0,0,1],[0,1,1]];
      const color=step===2?C.blue:C.teal;
      const stroke=points.slice(1).map((end,i)=>{
        const progress=step===4?1:part(t,i*.2,i*.2+.28), from=points[i];
        const a=project(from), b=project(end), center=[(a[0]+b[0])/2+9,(a[1]+b[1])/2-8];
        const label=progress>.7?caption(...center,i+1,color,16):'';
        return pen(a,b,progress,color,4)+label;
      }).join('');
      scene+=mark(step===2?'one-face-path':'three-axis-path',stroke);
      if(step<=3)scene+=caption(371,105,step===2?words(lang,'두 좌표축','Two axes','使用两条轴'):words(lang,'세 좌표축','Three axes','使用三条轴'));
      scene+=caption(371,143,step===2?'3 × 4 × 2 = 24':'3 × 3 × 2 × 8 = 144',color);
      if(step===4)scene+=mark('cube-probability',write(368,206,[['24 + 144','1296'],' = ',['7','54']],t,{size:20}));
    }
    return scene;
  }
  cube.prompt=['같은 단위 정육면체에 있는 서로 다른 모서리 네 개를 지나는 경로를 세어 보자.',
    'Count paths of four distinct edges lying in a single unit cube.',
    '数出仅在同一个单位正方体上经过四条不同棱的路径。'];

  window.GFIELDProcessAMC10A2024=Object.freeze({
    12:scores,14:tangent,16:rectangles,21:shared[14],22:kite,24:cube,25:shared[22]
  });
})();
