(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const amc10=window.GFIELDProcessAMC10A2019;
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const segment=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const atProgress=(step,n,t)=>step===n?part(t,0,.83):1;
  const draw=(a,b,t,color,width=3)=>segment(a,[mix(a[0],b[0],t),mix(a[1],b[1],t)],color,width);
  const shape=(type,points,stroke,fill,width)=>'<'+type+' points="'+points.map(p=>p.join(',')).join(' ')+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const poly=(points,color,fill='none',width=2)=>shape('polygon',points,color,fill,width);
  const path=(points,color,width=2)=>shape('polyline',points,color,'none',width);
  const polar=([x,y],r,deg)=>[x+r*Math.cos(deg*Math.PI/180),y-r*Math.sin(deg*Math.PI/180)];
  const arc=(o,r,a,b)=>Array.from({length:37},(_,i)=>polar(o,r,mix(a,b,i/36)));
  const vertex=(p,value,dx,dy,color=C.ink)=>dot(...p,3.1,{fill:color})+label(p[0]+dx,p[1]+dy,value,color,15);

  function divisorColours(step,t,locale){
    const colours=['#af5648','#278071','#345f97'];
    const position={2:[128,68],4:[82,128],8:[165,128],6:[227,68],3:[278,125],9:[331,183],5:[93,218],7:[172,218]};
    const edges=[[2,4],[4,8],[2,8],[2,6],[6,3],[3,9]];
    let art=edges.map(([a,b])=>segment(position[a],position[b],C.line,2)).join('');
    const node=(number,color)=>dot(...position[number],16,{fill:color})+
      label(position[number][0],position[number][1]+5,String(number),C.paper,15);
    art+=mark('divisor-colour-triangle',[2,4,8].map((n,i)=>node(n,colours[i])).join('')+label(402,81,'3 × 2 × 1',C.blue,18));
    if(step>=2)art+=mark('divisor-colour-tail',[6,3,9,5,7].map((n,i)=>node(n,colours[[1,0,2,0,1][i]])).join('')+
      label(418,138,'2 × 2 × 2',C.teal,18)+label(416,182,'3 × 3',C.teal,18));
    if(step===3)art+=mark('divisor-colour-count',write(407,236,['432'],t,{size:24}));
    return art+label(171,261,['5와 7은 다른 수와 연결되지 않아요','5 and 7 have no edges','5和7没有连边'][locale],C.muted,15);
  }
  divisorColours.prompt=['약수와 배수를 선으로 연결한 뒤, 색을 어떤 순서로 정하면 세기 쉬운지 살펴보자.','Join each divisor to its multiple, then choose an order that makes the colour choices easy to count.','先连出整除关系，再找出方便计数的染色顺序。'];

  function integerTriangle(step,t){
    const a=[55,212],b=[243,212],c=[55+47*1.375,212-47*Math.sqrt(4-1.375**2)];
    let art=poly([a,b,c],C.blue,'#edf4fa')+vertex(a,'A',-11,14)+vertex(b,'B',12,14)+vertex(c,'C',-1,-12);
    art+=mark('integer-triangle-sines',label(380,94,'sin A : sin B : sin C',C.blue,17)+
      label(380,126,'3√15 : 2√15 : 4√15',C.blue,18));
    if(step>=2)art+=mark('integer-triangle-side-ratio',label(83,170,'2',C.gold,17)+label(191,167,'3',C.gold,17)+
      label(149,238,'4',C.gold,17)+label(380,174,'3 : 2 : 4',C.gold,21));
    if(step===3)art+=mark('integer-triangle-perimeter',write(380,230,['3 + 2 + 4 = 9'],t,{size:21}));
    return art;
  }
  integerTriangle.prompt=['세 각의 사인값을 비교하고, 사인법칙으로 변의 비를 구해 보자.','Compare the sines, then use the sine rule to find the smallest integer side lengths.','先比较角的正弦，再用正弦定理求最小整数边长。'];

  function unitComplexPowers(step,t,locale){
    const o=[140,150],r=83;
    let art=segment([43,150],[239,150],C.line,1.2)+segment([140,53],[140,247],C.line,1.2)+path(arc(o,r,0,360),C.blue,2);
    const [one,z,neg]=[0,45,180].map(a=>polar(o,r,a));
    art+=mark('complex-eighth-root',draw(o,z,atProgress(step,1,t),C.blue,2.6)+vertex(z,'z',11,-7,C.blue)+label(387,90,'z⁸ = 1',C.blue,23));
    if(step>=2)art+=mark('complex-square-remainders',vertex(one,'3',14,5,C.gold)+vertex(neg,'3',-14,5,C.gold)+
      vertex(z,'6',14,13,C.teal)+label(386,155,['제곱의 나머지: 0, 1, 4','Square remainders: 0, 1, 4','平方的余数：0、1、4'][locale],C.gold,17));
    if(step===3)art+=mark('complex-conjugate-product',segment(neg,one,C.gold,2.5)+
      label(386,205,'3 − 3 + 6z = 6z',C.teal,20)+label(386,246,'|6z|² = 36',C.teal,23));
    return art;
  }
  unitComplexPowers.prompt=['제곱한 지수를 8로 나눈 나머지가 같은 항끼리 묶어 보자.','Group the terms by the remainder of each squared exponent modulo eight.','把平方指数除以8余数相同的项合在一起。'];

  function tangentEquilateral(step,t){
    const root=Math.sqrt(3),px=-17/(2*root),height=20*(2*root)/Math.sqrt(13)-17,s=2*height/root;
    const at=([x,y])=>[190+10*x,251-10*y],o=at([0,0]);
    const [a,b,c,p,m,f]=[[px-s/4,17+height],[px-3*s/4,17],[px+s/4,17],[px,17],[px-s/4,17],[0,17]].map(at);
    let art=path(arc(o,200,49,145),C.blue,1.8)+path(arc(o,170,38,146),C.line,1.8)+
      segment(at([-11,17]),at([7,17]),C.gold,1.7)+segment(o,f,C.muted,1.5,'4 4')+
      poly([a,b,c],C.teal,'#d7eee8',2.1);
    art+=mark('annulus-tangent-line',label(387,76,'BC: y = 17',C.gold,20)+vertex(f,'(0, 17)',36,6,C.gold)+vertex(o,'O',10,14));
    if(step>=2){
      const enlarged=[[35,161],[82,161],[105.5,161],[129,161]];
      art+=mark('annulus-quarter-side-offset',draw(a,m,atProgress(step,2,t),C.teal,1.7)+
        dot(...p,3.4,{fill:C.gold})+label(387,122,'BP : CP = 3 : 1',C.teal,18)+
        rect(21,132,116,79,{fill:C.paper,stroke:C.line,rx:6})+
        segment(enlarged[0],enlarged[3],C.blue,1.5)+
        enlarged.map((q,i)=>vertex(q,'BMPC'[i],0,-10,i===2?C.gold:C.ink)).join('')+
        segment([82,172],[105.5,172],C.teal,2)+frac(94,188,'s',4,{color:C.teal,size:13}));
    }
    if(step>=3)art+=mark('annulus-collinear-op',draw(o,a,atProgress(step,3,t),C.blue,2.2)+vertex(o,'O',12,15)+
      label(345,161,'t = −',C.blue,18)+frac(408,155,17,'2√3',{color:C.blue,size:16}));
    if(step>=4)art+=mark('annulus-side-length',frac(343,218,80,'√13',{color:C.teal,size:17})+label(380,224,'−',C.teal)+
      frac(423,218,34,'√3',{color:C.teal,size:17}));
    if(step===5)art+=mark('annulus-integer-sum',label(385,270,'80 + 13 + 34 + 3 = 130',C.teal,17));
    return art+vertex(a,'A',-3,-11)+vertex(b,'B',-9,17)+vertex(c,'C',12,17);
  }
  tangentEquilateral.prompt=['접선 BC를 가로로 놓고 P와 밑변 중점이 떨어진 거리를 나타내 보자.','Place BC horizontally and locate P relative to the midpoint of BC.','把 BC 放在水平线上，找出 P 与 BC 中点之间的距离。'];

  function orthicAngles(step,t,locale){
    const a=[115,51],b=[49,229],c=[242,229];
    const foot=(p,u,v)=>{
      const dx=v[0]-u[0],dy=v[1]-u[1],t=((p[0]-u[0])*dx+(p[1]-u[1])*dy)/(dx*dx+dy*dy);
      return [u[0]+t*dx,u[1]+t*dy];
    };
    const d=foot(a,b,c),e=foot(b,a,c),f=foot(c,a,b);
    const direction=(u,v)=>Math.atan2(u[1]-v[1],v[0]-u[0])*180/Math.PI;
    let art=mark('orthic-altitudes',poly([a,b,c],C.blue,'#ecf3f9')+poly([d,e,f],C.teal,'#d8eee9',2.2)+
      [[a,d],[b,e],[c,f]].map(([x,y])=>draw(x,y,atProgress(step,1,t),C.muted,1.4)).join('')+
      path(arc(a,23,direction(a,b)+360,direction(a,c)+360),C.gold,1.8)+label(a[0]+6,a[1]+40,'α',C.gold,15)+
      path(arc(d,21,direction(d,e),90),C.gold,1.8)+path(arc(d,25,90,direction(d,f)),C.gold,1.8)+
      label(386,82,'α ↦ 180° − 2α',C.blue,20));
    if(step>=2)art+=mark('orthic-deviation-rule',label(387,138,'60° + d ↦ 60° − 2d',C.teal,19));
    if(step>=3)art+=mark('orthic-fourteenth-acute',label(387,188,['14단계 최대: 76.384°','Step 14 max: 76.384°','第14步最大角：76.384°'][locale],C.blue,17));
    if(step===4)art+=mark('orthic-fifteenth-obtuse',label(387,239,['15단계 최대: 92.768°','Step 15 max: 92.768°','第15步最大角：92.768°'][locale],C.gold,18));
    return art+vertex(a,'A',-5,-12)+vertex(b,'B',-11,15)+vertex(c,'C',11,15)+
      vertex(d,'A₁',0,19,C.teal)+vertex(e,'B₁',17,-1,C.teal)+vertex(f,'C₁',-15,-1,C.teal);
  }
  orthicAngles.prompt=['수선의 발을 이은 삼각형에서 60°와의 차가 단계마다 어떻게 바뀌는지 추적해 보자.','Join the feet of the altitudes and track how each angle’s distance from 60° changes.','连接三个垂足，追踪各角与60°的偏差怎样变化。'];

  window.GFIELDProcessAMC12A2019=Object.freeze({
    5:amc10[7],6:amc10[8],8:amc10[14],10:amc10[16],13:divisorColours,16:amc10[20],
    19:integerTriangle,20:amc10[22],21:unitComplexPowers,22:tangentEquilateral,25:orthicAngles
  });
})();
