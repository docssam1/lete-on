(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const seg=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const progress=(step,n,t)=>step===n?part(t,0,.85):1;
  const draw=(a,b,p,color=C.teal,width=3)=>seg(a,[mix(a[0],b[0],p),mix(a[1],b[1],p)],color,width);
  const polygon=(points,color,fill='none')=>'<polygon points="'+points.map(p=>p.join(',')).join(' ')+'" fill="'+fill+'" stroke="'+color+'" stroke-width="2" stroke-linejoin="round"/>';
  const point=(p,name,dx,dy,color=C.ink)=>dot(...p,3.2,{fill:color})+label(p[0]+dx,p[1]+dy,name,color,15);

  function progressions(step,t){
    const at=([x,y])=>[119+35*x,200-35*y];
    let art=seg(at([-2.6,0]),at([3.5,0]),C.line)+seg(at([0,-1.5]),at([0,5]),C.line);
    art+=mark('progression-common-point',seg(at([-2.5,.5]),at([2,5]),C.blue,1.5)+seg(at([-2.5,3.5]),at([2,-1]),C.blue,1.5)+
      point(at([-1,2]),'(−1, 2)',-22,-13,C.teal)+label(369,101,'c = −a + 2b',C.blue,21));
    if(step===2)art+=mark('progression-two-fixed-lines',draw(at([-1,-1.4]),at([-1,5]),progress(step,2,t))+
      draw(at([-2.6,2]),at([3.5,2]),progress(step,2,t),C.gold)+label(366,155,'x = −1',C.teal,20)+label(367,192,'y = 2',C.gold,20));
    return art;
  }
  progressions.prompt=['등차수열의 관계식이 직선 위의 좌표를 어떻게 정하는지 보자.','Use the arithmetic progression to locate a point on every line.','用等差数列的关系确定所有直线经过的点。'];

  function reflection(step,t){
    const at=([x,y])=>[46+49*x,248-49*y];
    const [a,b,c,ap,bp,cp]=[[1,2],[2,3],[3,1],[2,1],[3,2],[1,3]].map(at);
    let art=seg(at([0,0]),at([4.2,0]),C.line)+seg(at([0,0]),at([0,4.2]),C.line);
    art+=mark('reflection-mirror',draw(at([0,0]),at([4,4]),progress(step,1,t),C.muted,1.6)+label(255,46,'y = x',C.muted,16)+
      label(371,103,'(u, v) → (v, u)',C.blue,20));
    if(step>=2)art+=mark('reflection-counterexample',polygon([a,b,c],C.blue)+polygon([ap,bp,cp],C.gold)+
      point(a,'A',-12,-7,C.blue)+point(b,'B',-5,-13,C.blue)+point(c,'C',13,13,C.blue)+
      point(ap,'A′',-12,16,C.gold)+point(bp,'B′',15,-5,C.gold)+point(cp,'C′',-12,-7,C.gold));
    if(step===3)art+=mark('reflection-parallel-lines',draw(a,b,progress(step,3,t),C.teal,5)+draw(ap,bp,progress(step,3,t),C.teal,5)+
      label(372,166,'AB ∥ A′B′',C.teal,26));
    return art;
  }
  reflection.prompt=['두 점의 좌표를 바꾸어 찍고, 대응하는 두 변의 기울기를 비교해 보자.','Swap the coordinates of each point and compare the slopes of the corresponding sides.','交换各点的坐标，再比较对应边的斜率。'];

  function equilateralSquare(step,t){
    const o=[137,151],u=57,a=u*Math.sqrt(3);
    const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>[o[0]+a*x,o[1]+a*y]);
    const bases=[[[o[0]-u,o[1]-a],[o[0]+u,o[1]-a]],[[o[0]+a,o[1]-u],[o[0]+a,o[1]+u]],
      [[o[0]-u,o[1]+a],[o[0]+u,o[1]+a]],[[o[0]-a,o[1]-u],[o[0]-a,o[1]+u]]];
    let art=polygon(corners,C.blue,step===3?'#d9eeea':'#f5f8fa');
    art+=(step===1?bases.slice(0,1):bases).map(([p,q])=>polygon([p,q,o],C.blue,C.paper)).join('');
    art+=mark('square-triangle-height',draw(o,[o[0],o[1]-a],progress(step,1,t),C.gold,2)+label(o[0]+16,102,'√3',C.gold,15)+label(o[0],42,'2',C.blue,15));
    if(step>=2)art+=mark('square-four-equilateral-triangles',label(366,91,'2√3 × 2√3 = 12',C.blue,19)+label(370,135,'4 × √3',C.gold,20));
    if(step===3)art+=mark('square-shaded-corners',write(368,211,['12 − 4√3'],t,{size:25}));
    return art;
  }
  equilateralSquare.prompt=['위쪽 정삼각형의 높이를 그어 정사각형의 한 변과 비교해 보자.','Draw the top triangle’s altitude and compare it with the side of the square.','作上方等边三角形的高，再与正方形边长比较。'];

  function equalLegs(step,t){
    const at=([x,y])=>[62+29*x,265-29*y];
    const [a,b,c,d,e]=[[4,0],[0,8],[0,0],[2.4,3.2],[0,5]].map(at);
    let art=polygon([a,b,c],C.blue,'#f6f8fa')+seg(d,c,C.blue)+seg(d,e,C.blue)+
      point(a,'A',10,13)+point(b,'B',-11,-6)+point(c,'C',-13,13)+point(d,'D',15,4)+point(e,'E',-13,4);
    const rightAt=([x,y],u,v)=>{
      const near=([a,b])=>[x+(a-x)*13/Math.hypot(a-x,b-y),y+(b-y)*13/Math.hypot(a-x,b-y)];
      const p=near(u),q=near(v);
      return seg(p,[p[0]+q[0]-x,p[1]+q[1]-y],C.teal)+seg(q,[p[0]+q[0]-x,p[1]+q[1]-y],C.teal);
    };
    art+=mark('isosceles-right-angle',rightAt(d,c,e)+label(374,72,'∠CDE = 90°',C.teal,22));
    if(step>=2)art+=mark('isosceles-three-four-five',label(92,214,'4',C.blue)+label(101,145,'3',C.blue)+label(40,194,'5',C.blue)+label(374,124,'3² + 4² = 5²',C.blue,19));
    if(step>=3)art+=mark('isosceles-coordinate-parameter',label(371,172,'D = (4(1 − t), 8t)',C.gold,20));
    if(step===4)art+=mark('isosceles-segment-ratio',frac(332,217,2,5,{color:C.teal})+write(408,225,['2 : 3'],t,{size:24}));
    return art;
  }
  equalLegs.prompt=['두 이등변삼각형의 밑각을 비교하고, 점 D에서 만들어지는 직각을 찾아보자.','Compare the two pairs of base angles and locate the right angle at D.','比较两个等腰三角形的底角，找出 D 点处的直角。'];

  function semicircles(step,t){
    const u=46,x=159,y=178,r=2*u,c=[x,y-u],top=x-r,right=x+r;
    const p=x-u*Math.sqrt(3),q=x+u*Math.sqrt(3);
    const semicircle=delta=>'M '+(x+(delta-1)*u)+' '+y+' a '+u+' '+u+' 0 0 1 '+(2*u)+' 0';
    let art='<defs><clipPath id="semicircle-strip"><circle cx="'+x+'" cy="'+c[1]+'" r="'+r+'"/></clipPath>'+
      '<mask id="semicircle-erasures"><rect x="0" y="0" width="500" height="300" fill="white"/>'+
      [-2,0,2].map(d=>'<path d="'+semicircle(d)+' Z" fill="black"/>').join('')+'</mask></defs>';
    art+=mark('semicircle-upper-half','<path d="M '+top+' '+c[1]+' A '+r+' '+r+' 0 0 1 '+right+' '+c[1]+' Z" fill="#d8e7f4"/>'+
      label(391,67,'2π',C.blue,22));
    if(step>=2)art+=mark('semicircle-middle-strip','<g clip-path="url(#semicircle-strip)" mask="url(#semicircle-erasures)">'+
      rect(top,c[1],2*r,u,{fill:'#f1ddc6'})+'</g>'+
      (step===2?polygon([[top,c[1]],[top,y],[top+u,y]],C.gold)+polygon([[right,c[1]],[right,y],[right-u,y]],C.gold):'')+
      label(391,112,'4 − π',C.gold,22));
    if(step>=3)art+=mark('semicircle-chord-sector','<path d="M '+p+' '+y+' A '+r+' '+r+' 0 0 0 '+q+' '+y+' Z" fill="#cce8e1"/>'+
      draw(c,[p,y],progress(step,3,t),C.teal,1.8)+draw(c,[q,y],progress(step,3,t),C.teal,1.8)+
      label(x,y-14,'120°',C.teal,16)+frac(363,161,'4π',3,{color:C.teal,size:17})+label(415,167,'− √3',C.teal,21));
    if(step===4)art+=mark('semicircle-area-coefficients',frac(351,219,'7π',3,{size:17})+label(418,225,'− √3 + 4',C.ink,20)+
      write(395,270,['7 + 3 + 3 + 4 = 17'],t,{size:18}));
    art+=dot(...c,r,{fill:'none',stroke:C.blue,width:2})+seg([x-3*u,y],[x+3*u,y],C.ink,1.6)+
      seg([x-2.6*u,c[1]],[x+2.6*u,c[1]],C.muted,1.5,'4 4');
    art+=[-2,0,2].map(d=>'<path d="'+semicircle(d)+'" fill="none" stroke="'+C.ink+'" stroke-width="1.6"/>').join('');
    return art+[-3,-1,1,3].map((d,i)=>point([x+d*u,y],'ABCD'[i],0,18)).join('')+
      [-2,0,2].map((d,i)=>point([x+d*u,c[1]],'EFG'[i],i===1?12:-8,-8)).join('');
  }
  semicircles.prompt=['두 평행선을 기준으로 영역을 세 부분으로 나눈 뒤 각 부분의 넓이를 더해 보자.','Split the region at the two parallel lines and add the three areas.','沿两条平行线把区域分成三部分，再把面积相加。'];

  function moneyRounds(step,t,locale){
    const p=[[74,144],[155,76],[236,144]],q=[[74,240],[155,220],[236,240]];
    const node=(p,n,c=C.blue)=>dot(...p,18,{fill:c})+label(p[0],p[1]+5,n,C.paper,15);
    const arrow=(a,b,c)=>{
      const length=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/length,dy=(b[1]-a[1])/length;
      const from=[a[0]+20*dx,a[1]+20*dy],to=[b[0]-21*dx,b[1]-21*dy];
      return seg(from,to,c,2.5)+seg(to,[to[0]-8*dx+4*dy,to[1]-8*dy-4*dx],c)+seg(to,[to[0]-8*dx-4*dy,to[1]-8*dy+4*dx],c);
    };
    let art=mark('money-valid-holdings',p.map(a=>node(a,1)).join('')+q.map((a,i)=>node(a,2-i)).join('')+
      label(374,71,'(1, 1, 1)  ·  (2, 1, 0)',C.blue,20));
    if(step>=2)art+=mark('money-three-person-cycle',p.map((a,i)=>arrow(a,p[(i+1)%3],C.gold)).join('')+
      frac(364,121,2,8,{size:17,color:C.gold}));
    if(step>=3)art+=mark('money-two-person-chain',arrow(q[0],q[1],C.teal)+arrow(q[1],q[2],C.teal)+
      frac(364,187,1,4,{size:17,color:C.teal}));
    if(step===4)art+=mark('money-invariant-probability',label(361,250,['두 경우의 확률이 같아요','Both cases give the same probability','两种情况的概率相同'][locale],C.teal,16));
    return art;
  }
  moneyRounds.prompt=['세 사람이 모두 돈이 있을 때와 두 사람만 있을 때, 1달러씩 남는 방향을 화살표로 확인해 보자.','Draw the gifts that leave everyone with one dollar in each starting case.','画出两种初始情形下使每人都剩一元的赠送方向。'];

  function tangentCircle(step,t){
    const at=([x,y])=>[29+14*x,267-14*y];
    const [a,b,m,o,z]=[[6,13],[12,11],[9,12],[37/4,51/4],[5,0]].map(at);
    let art=seg(at([0,0]),at([18,0]),C.line)+dot(...o,14*Math.sqrt(85/8),{fill:'#f3f7fa',stroke:C.blue})+seg(a,b,C.blue,2.4);
    art+=mark('tangent-chord-bisector',draw(at([5,0]),at([10.25,15.75]),progress(step,1,t),C.teal,1.7)+point(m,'M',-11,17,C.teal));
    if(step>=2)art+=mark('tangent-x-axis-meeting-point',seg(z,a,C.gold)+seg(z,b,C.gold)+point(z,'T (5, 0)',37,16,C.gold)+
      label(373,83,'y − 12 = 3(x − 9)',C.gold,19));
    if(step>=3)art+=mark('tangent-perpendicular-radius',draw(a,o,progress(step,3,t),C.teal)+point(o,'O',10,-12,C.teal)+
      frac(359,144,37,4,{color:C.teal,size:17})+label(385,147,',',C.teal)+frac(411,144,51,4,{color:C.teal,size:17}));
    if(step===4)art+=mark('tangent-circle-area',frac(384,218,'85π',8,{color:C.teal,size:23}));
    return art+point(a,'A',-13,-6)+point(b,'B',12,7);
  }
  tangentCircle.prompt=['공통 접점 T와 원의 중심 O는 모두 현 AB의 수직이등분선 위에 있어요.','Both the tangent intersection T and the centre O lie on the perpendicular bisector of AB.','两条切线的交点 T 和圆心 O 都在弦 AB 的垂直平分线上。'];

  function binaryBlocks(step,t){
    const block=(x,y,digits,color)=>[...digits].map((digit,i)=>rect(x+i*34,y,32,34,{fill:C.paper,stroke:color,rx:3})+
      label(x+16+i*34,y+23,digit,color,18)).join('');
    let art=mark('binary-short-and-long-blocks',block(60,51,'0',C.ink)+block(111,51,'10',C.blue)+
      block(195,51,'110',C.gold)+block(312,51,'10',C.blue)+label(406,75,'…',C.ink,25));
    if(step>=2)art+=mark('binary-length-equation',label(250,132,'2k + j = 18',C.teal,24)+
      [[6,6],[7,4],[8,2],[9,0]].map(([k,j],i)=>label(88+i*108,172,'('+k+', '+j+')',C.blue,18)).join(''));
    if(step===3)art+=mark('binary-count-block-arrangements',[1,35,28,1].map((v,i)=>label(88+i*108,206,v,C.gold,20)).join('')+
      write(250,259,['1 + 35 + 28 + 1 = 65'],t,{size:24}));
    return art;
  }
  binaryBlocks.prompt=['처음의 0을 따로 놓고, 다음 0까지를 길이 2 또는 3의 묶음으로 보자.','Set the initial zero aside and cut the rest into blocks ending in zero.','把开头的 0 单独放置，再将余下数列切成以 0 结尾的块。'];

  window.GFIELDProcessAMC10B2019=Object.freeze({
    4:progressions,5:reflection,8:equilateralSquare,16:equalLegs,20:semicircles,22:moneyRounds,23:tangentCircle,25:binaryBlocks
  });
})();
