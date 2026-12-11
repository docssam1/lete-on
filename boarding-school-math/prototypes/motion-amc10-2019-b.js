(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const words=(i,ko,en,zh)=>[ko,en,zh][i];
  const note=(x,y,locale,ko,en,zh)=>label(x,y,words(locale,ko,en,zh),C.muted,16);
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

  function waterVolumeIsUnchanged(step,t,locale){
    let art=mark('water-equal-filled-volumes',
      rect(80,62,270,40,{fill:'#f0f5fa',stroke:C.blue})+rect(80,62,225,40,{fill:'#b9d9ef',stroke:C.blue})+
      rect(80,132,300,40,{fill:'#f0f5fa',stroke:C.teal})+rect(80,132,225,40,{fill:'#b9d9ef',stroke:C.blue})+
      label(52,88,'V₁',C.blue,21)+label(52,156,'V₂',C.teal,21)+
      frac(403,77,'5','6',{color:C.blue,size:19})+frac(419,147,'3','4',{color:C.teal,size:19}));
    if(step===2)art+=mark('water-capacity-ratio',
      label(90,237,'V₁ ÷ V₂ =',C.ink,21)+frac(187,232,'3','4',{color:C.blue,size:19})+
      label(234,239,'÷',C.muted,20)+frac(277,232,'5','6',{color:C.teal,size:19})+
      label(329,239,'=',C.muted,20)+write(392,231,[['9','10']],t,{size:23}));
    return art;
  }
  waterVolumeIsUnchanged.prompt=['두 통에 들어간 물의 양이 같다는 조건을 이용하자.',
    'Use the fact that the same volume of water fills both portions.',
    '利用两次装进去的水量相同这一条件。'];

  function primeCounterexample(step,t,locale){
    let art=mark('counterexample-hypothesis-and-conclusion',
      note(123,54,locale,'가정이 참','True hypothesis','假设为真')+note(354,54,locale,'결론이 거짓','False conclusion','结论为假')+
      label(123,106,'n',C.blue,26)+label(354,106,'n − 2',C.gold,24));
    if(step===2)art+=mark('counterexample-two-composites',
      label(123,182,'27 = 3³',C.blue,24)+label(354,182,'25 = 5²',C.gold,24)+
      write(241,264,['n = 27'],t,{size:25}));
    return art;
  }
  primeCounterexample.prompt=['가정은 성립하고 결론은 성립하지 않는 n을 찾아보자.',
    'Find n for which the hypothesis holds and the conclusion fails.',
    '找出使假设成立、结论不成立的 n。'];

  function musicParticipationCounts(step,t,locale){
    let art=mark('music-nonplayers-by-grade',
      label(127,57,'n',C.blue,24)+label(357,57,'500 − n',C.gold,24)+
      label(127,109,'30%',C.blue,25)+label(357,109,'60%',C.gold,25));
    if(step>=2)art+=mark('music-recover-nonsenior-count',
      label(240,177,'0.3n + 0.6(500 − n) = 234',C.ink,21)+label(240,213,'n = 220',C.teal,23));
    if(step===3)art+=mark('music-final-participation',write(240,272,['0.7 × 220 = 154'],t,{size:23}));
    return art;
  }
  musicParticipationCounts.prompt=['악기를 연주하지 않는 학생 수를 두 학년 집단으로 나누어 식을 세우자.',
    'Use the counts of nonplayers in each of the two groups to build the equation.',
    '利用两个组中不演奏乐器的人数列式。'];

  function factorialEquationByCompletingSquare(step,t,locale){
    let art=mark('factorials-reduce-to-product',
      label(240,59,'(n + 1) + (n + 1)(n + 2) = 440',C.ink,22)+
      label(240,113,'(n + 1)(n + 3) = 440',C.blue,24));
    if(step>=2)art+=mark('factorials-complete-square',
      label(240,180,'(n + 2)² = 441',C.gold,24)+label(240,217,'n = 19',C.teal,23));
    if(step===3)art+=mark('factorials-digits-of-n',write(240,269,['1 + 9 = 10'],t,{size:25}));
    return art;
  }
  factorialEquationByCompletingSquare.prompt=['n!으로 나눈 다음 완전제곱식이 되도록 바꿔 보자.',
    'Divide by n!, then turn the remaining expression into a perfect square.',
    '先除以 n!，再把剩下的式子化为完全平方。'];

  function candyPriceCommonMultiple(step,t,locale){
    let art=mark('prices-four-divisibility-conditions',
      [12,14,15,20].map((n,i)=>label(83+i*104,82,String(n),i===3?C.gold:C.blue,25)).join(''));
    if(step>=2)art+=mark('prices-least-common-multiple',
      label(240,154,'2² × 3 × 5 × 7 = 420',C.blue,24));
    if(step===3)art+=mark('prices-purple-piece-count',write(240,253,['420 ÷ 20 = 21'],t,{size:25}));
    return art;
  }
  candyPriceCommonMultiple.prompt=['네 조건을 모두 만족하는 가장 작은 금액을 찾아보자.',
    'Find the least amount meeting all four price conditions.',
    '求出满足四个价格条件的最小总金额。'];

  function floorBeforeOrAfterAbsolute(step,t,locale){
    let art=mark('floor-positive-and-integer-agree',
      label(240,56,'f(x) = ⌊|x|⌋ − |⌊x⌋|',C.ink,23)+
      label(240,105,'x ≥ 0  ⇒  f(x) = 0',C.blue,23));
    if(step>=2)art+=mark('floor-negative-noninteger',
      label(120,170,'x = −1.5',C.gold,24)+label(348,170,'1 − 2 = −1',C.gold,24));
    if(step===3)art+=mark('floor-two-values',write(240,257,['{−1, 0}'],t,{size:27}));
    return art;
  }
  floorBeforeOrAfterAbsolute.prompt=['음수가 정수가 아닐 때 내림과 절댓값의 순서가 결과를 바꾸는지 보자.',
    'Compare the two orders for a negative value that is not an integer.',
    '用一个负的非整数比较向下取整与取绝对值的两种顺序。'];

  function triangleAltitudePerimeterBound(step,t,locale){
    const a=[67,229],b=[157,229],c=[112,49],p=[112,229];
    let art=mark('perimeter-altitude-twenty',
      polygon([a,b,c],C.blue,'#e6eff7')+seg(c,p,C.gold,2,'4 4')+
      point(a,'A',-13,16)+point(b,'B',13,16)+point(c,'C',0,-12)+
      label(112,253,'10',C.blue,18)+label(134,180,'20',C.gold,20)+label(340,88,'100 × 2 ÷ 10 = 20',C.ink,20));
    if(step>=2)art+=mark('perimeter-two-sides-bounded',
      label(339,157,'AC ≥ 20, BC ≥ 20',C.blue,21));
    if(step===3)art+=mark('perimeter-strictly-greater-than-fifty',
      label(338,223,'10 + AC + BC > 50',C.teal,22)+note(337,258,locale,'가능한 점 없음','No possible point','没有符合条件的点'));
    return art;
  }
  triangleAltitudePerimeterBound.prompt=['넓이에서 높이를 구한 뒤 나머지 두 변의 길이와 비교하자.',
    'Find the altitude from the area, then compare it with the other two side lengths.',
    '从面积求出高，再与另外两边的长度比较。'];

  function greenAndBlueMarbleCounts(step,t,locale){
    let art=mark('marbles-equal-jar-totals',
      note(126,54,locale,'첫 번째 통','Jar 1','第一个罐子')+note(354,54,locale,'두 번째 통','Jar 2','第二个罐子')+
      frac(126,94,'N','10',{color:C.blue,size:22})+label(240,101,'+',C.muted,20)+
      frac(354,94,'N','9',{color:C.teal,size:22}));
    if(step>=2)art+=mark('marbles-green-counts',
      label(240,160,'N = 450',C.ink,24)+label(126,207,'45',C.blue,24)+label(354,207,'50',C.teal,24));
    if(step===3)art+=mark('marbles-blue-count-gap',write(240,271,['50 − 45 = 5'],t,{size:25}));
    return art;
  }
  greenAndBlueMarbleCounts.prompt=['두 통의 전체 개수가 같을 때 초록 구슬 수의 차이가 무엇을 뜻하는지 보자.',
    'Compare the green counts when both jars have the same total number of marbles.',
    '比较总数相同的两个罐子里绿色弹珠的数量。'];

  function baseSevenDigitSumMaximum(step,t,locale){
    let art=mark('base-seven-upper-bound',
      label(240,61,'2019 = (5613)₇',C.ink,24));
    if(step>=2)art+=mark('base-seven-two-leading-options',
      label(119,133,'4666',C.blue,24)+label(357,133,'5566',C.gold,24)+
      label(119,176,'4 + 6 + 6 + 6',C.blue,20)+label(357,176,'5 + 5 + 6 + 6',C.gold,20));
    if(step===3)art+=mark('base-seven-prefix-56-below-maximum',
      label(138,244,'5 + 6 + 1 + 6 = 18',C.muted,19)+write(378,246,['22'],t,{size:26}));
    return art;
  }
  baseSevenDigitSumMaximum.prompt=['앞자리부터 5613과 비교해 각 자리 숫자의 합이 가장 커지는 경우를 보자.',
    'Compare with 5613 from the leading digit and maximise the digit sum in each case.',
    '从最高位开始与5613比较，分别求各情况的最大数位和。'];

  function medianDependingOnX(step,t,locale){
    let art=mark('median-case-x-at-most-six',
      label(240,48,'(35 + x) ÷ 5',C.ink,24)+label(116,102,'x ≤ 6',C.blue,21)+
      label(353,102,'6 ⇒ x = −5',C.teal,23));
    if(step>=2)art+=mark('median-case-x-in-middle',
      label(117,161,'6 ≤ x ≤ 8',C.blue,22)+label(353,161,'x = 35 ÷ 4 > 8',C.gold,21));
    if(step===3)art+=mark('median-case-x-at-least-eight',
      label(118,218,'x ≥ 8',C.blue,22)+label(351,218,'x = 5 < 8',C.gold,22)+
      write(240,272,['−5'],t,{size:26}));
    return art;
  }
  medianDependingOnX.prompt=['x의 위치가 바뀔 때 중앙값도 달라지는지 따져 보자.',
    'Find how the median changes as the position of x changes.',
    '判断 x 的位置改变时中位数怎样变化。'];

  function missingFactorialDigits(step,t,locale){
    let art=mark('factorial-three-trailing-zeros',
      label(240,57,'19! = …000',C.blue,25)+label(240,102,'H = 0',C.teal,23));
    if(step>=2)art+=mark('factorial-digit-sum-mod-nine',label(240,154,'T + M ∈ {3, 12}',C.gold,23));
    if(step>=3)art+=mark('factorial-alternating-digit-sum',label(240,201,'T − M ∈ {−4, 7}',C.blue,23));
    if(step===4)art+=mark('factorial-two-digits-and-sum',write(240,265,['4 + 8 + 0 = 12'],t,{size:24}));
    return art;
  }
  missingFactorialDigits.prompt=['끝자리 0의 개수를 구한 뒤 9와 11의 배수 판정법을 이용하자.',
    'Count the trailing zeros, then apply the divisibility rules for 9 and 11.',
    '先数末尾的0，再使用9和11的整除判别法。'];

  function rightTrianglesSharedSides(step,t,locale){
    const a=[62,160],b=[166,160],c=[62,70],d=[275,160],e=[365,160],f=[275,108];
    let art=mark('shared-triangles-leg-and-hypotenuse',
      polygon([a,b,c],C.blue,'#e1edf7')+polygon([d,e,f],C.teal,'#dcefe5')+
      label(110,184,'b',C.blue,19)+label(44,120,'a',C.gold,19)+
      label(331,124,'b',C.blue,19)+label(316,184,'a',C.gold,19));
    if(step>=2)art+=mark('shared-triangles-use-both-areas',
      label(114,212,'ab = 4',C.blue,21)+label(330,210,'a√(b² − a²) = 2',C.teal,20));
    if(step>=3)art+=mark('shared-triangles-fourth-powers',
      label(123,263,'a⁴ = 12',C.blue,21)+label(279,263,'b⁴ = 64 ÷ 3',C.teal,20));
    if(step===4)art+=mark('shared-triangles-product-of-remaining-squares',
      write(419,255,[['28','3']],t,{size:22}));
    return art;
  }
  rightTrianglesSharedSides.prompt=['두 공통 변이 각각 어느 삼각형의 직각변이나 빗변인지 표시해 보자.',
    'Mark which shared sides are legs and which side is a hypotenuse.',
    '标出两条公共边在各三角形中分别是直角边还是斜边。'];

  function rankedBinsBySymmetry(step,t,locale){
    let art=mark('bins-probability-of-tie',
      label(122,64,words(locale,'같은 상자 k','Same bin k','同一个箱子 k'),C.blue,20)+
      frac(325,59,'1','4ᵏ',{color:C.blue,size:22})+
      frac(123,143,'1','4',{color:C.blue,size:20})+label(175,150,'+',C.muted,19)+
      frac(224,143,'1','16',{color:C.blue,size:20})+label(278,150,'+ ⋯ =',C.muted,18)+
      frac(357,143,'1','3',{color:C.gold,size:22}));
    if(step===2)art+=mark('bins-different-split-evenly',
      label(105,243,'1 −',C.ink,22)+frac(159,236,'1','3',{color:C.gold,size:20})+
      label(210,242,'=',C.muted,20)+frac(254,236,'2','3',{color:C.blue,size:20})+
      label(300,242,'⇒',C.muted,20)+write(393,237,[['1','3']],t,{size:25}));
    return art;
  }
  rankedBinsBySymmetry.prompt=['같은 상자에 들어갈 확률을 먼저 구하고, 나머지를 두 색으로 나누어 보자.',
    'Find the probability of a tie first, then split the remaining probability by symmetry.',
    '先求落在同一箱子的概率，再按对称性平分其余概率。'];

  function alternatingWalkLimits(step,t,locale){
    let art=mark('walk-formula-over-two-moves',
      label(116,59,words(locale,'집 쪽으로 걷기','Toward home','朝家走'),C.blue,19)+
      label(355,59,words(locale,'체육관 쪽으로 걷기','Toward the gym','朝健身房走'),C.teal,19)+
      label(116,112,'x',C.blue,23)+label(355,112,'3 ÷ 2 + x ÷ 4',C.teal,22));
    if(step>=2)art+=mark('walk-fixed-point-near-home',
      label(240,167,'x = 3 ÷ 8 + x ÷ 16',C.ink,23)+label(240,206,'x = 2 ÷ 5',C.blue,22));
    if(step===3)art+=mark('walk-compare-limiting-positions',
      frac(110,260,'8','5',{color:C.teal,size:21})+label(168,267,'−',C.muted,20)+
      frac(220,260,'2','5',{color:C.blue,size:21})+label(278,268,'=',C.muted,20)+write(379,260,[['6','5']],t,{size:23}));
    return art;
  }
  alternatingWalkLimits.prompt=['집 쪽과 체육관 쪽으로 한 번씩 걸을 때 위치가 어떻게 바뀌는지 식으로 써 보자.',
    'Write how the position changes after one walk in each direction.',
    '列式表示向两个方向各走一次后，位置怎样变化。'];

  function productsOfDistinctDivisors(step,t,locale){
    const x0=92,y0=55,u=17;
    const entries=(omitCorners)=>Array.from({length:121},(_,i)=>{
      const x=i%11,y=Math.floor(i/11),corner=(x===0||x===10)&&(y===0||y===10);
      return rect(x0+x*u,y0+y*u,14,14,{
        fill:corner&&omitCorners?'#f0dbc8':'#dcebfa',stroke:corner&&omitCorners?C.gold:C.line});
    }).join('');
    let art=mark('products-eleven-summed-exponents',entries(step===3)+
      label(175,38,'a + c: 0 → 10',C.blue,19)+label(42,148,'b + d',C.blue,19));
    if(step>=2)art+=mark('products-can-split-interior-exponents',label(365,98,'100000 = 2⁵ × 5⁵',C.blue,17)+
      note(373,157,locale,'양 끝의 지수를 확인해요','Check the endpoint exponents','检查两端指数'));
    if(step===3)art+=mark('products-exclude-four-corners',write(374,245,['121 − 4 = 117'],t,{size:19}));
    return art;
  }
  productsOfDistinctDivisors.prompt=['두 약수를 곱했을 때 지수의 합이 될 수 있는 값을 표에 표시해 보자.',
    'Make a grid of the possible sums of prime exponents.',
    '用方格表表示质因数指数可能的和。'];

  function alternatingCoinFlipRecords(step,t,locale){
    let art=mark('coin-alternate-until-repeat',
      label(240,64,'T, H, T, H, …',C.ink,24)+
      note(240,102,locale,'같은 면이 연속으로 나오기 전','Before the first repeated face','在首次连续出现相同面之前'));
    if(step>=2)art+=mark('coin-heads-stop-after-earlier-tails',
      label(132,166,'T H T H H',C.blue,23)+label(356,166,'T H T H T H H',C.teal,20));
    if(step===3)art+=mark('coin-geometric-probability',
      frac(115,247,'1','32',{color:C.blue,size:21})+label(177,254,'÷',C.muted,20)+
      frac(233,247,'3','4',{color:C.gold,size:20})+label(288,254,'=',C.muted,20)+write(391,247,[['1','24']],t,{size:23}));
    return art;
  }
  alternatingCoinFlipRecords.prompt=['같은 면이 두 번 연속 나오기 전까지 가능한 순서를 적어 보자.',
    'List the possible flip records until the first pair of equal faces.',
    '列出第一次连续出现相同面之前可能的投掷记录。'];

  function geometricBoundsForRecurrence(step,t,locale){
    let art=mark('bounds-recurrence-positive-gap',
      label(240,55,'yₙ = xₙ − 4',C.blue,23)+label(240,105,'0 < yₙ ≤ 1',C.teal,23));
    if(step>=2)art+=mark('bounds-multiplicative-factor-range',
      frac(97,159,'9','10',{color:C.blue,size:20})+label(152,165,'≤',C.muted,20)+
      frac(241,159,'yₙ + 9','yₙ + 10',{color:C.gold,size:20})+label(329,165,'≤',C.muted,20)+
      frac(386,159,'10','11',{color:C.teal,size:20}));
    if(step>=3)art+=mark('bounds-check-gap-at-two-indices',
      label(123,218,'y₈₀ > 2⁻²⁰',C.blue,22)+label(356,218,'y₂₀₀ < 2⁻²⁰',C.teal,22));
    if(step===4)art+=mark('bounds-select-correct-m-interval',write(240,273,['m ∈ [81, 242]'],t,{size:22}));
    return art;
  }
  geometricBoundsForRecurrence.prompt=['4와의 차가 매번 몇 배가 되는지 범위를 잡아 보자.',
    'Bound the factor by which the gap from 4 changes each time.',
    '给出每一步与4之差的倍率范围。'];

  window.GFIELDProcessAMC10B2019=Object.freeze({
    1:waterVolumeIsUnchanged,2:primeCounterexample,3:musicParticipationCounts,4:progressions,5:reflection,
    6:factorialEquationByCompletingSquare,7:candyPriceCommonMultiple,8:equilateralSquare,
    9:floorBeforeOrAfterAbsolute,10:triangleAltitudePerimeterBound,11:greenAndBlueMarbleCounts,
    12:baseSevenDigitSumMaximum,13:medianDependingOnX,14:missingFactorialDigits,15:rightTrianglesSharedSides,
    16:equalLegs,17:rankedBinsBySymmetry,18:alternatingWalkLimits,19:productsOfDistinctDivisors,
    20:semicircles,21:alternatingCoinFlipRecords,22:moneyRounds,23:tangentCircle,24:geometricBoundsForRecurrence,
    25:binaryBlocks
  });
})();
