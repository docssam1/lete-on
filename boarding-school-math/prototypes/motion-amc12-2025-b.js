(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const common=window.GFIELDProcessAMC10B2025;
  const mark=(id,body)=>group(body,'data-mark="'+id+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const seg=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const progress=(step,n,t)=>step===n?part(t,0,.85):1;
  const draw=(a,b,p,color=C.teal,width=3)=>seg(a,[mix(a[0],b[0],p),mix(a[1],b[1],p)],color,width);
  const shape=(tag,points,color,fill,width)=>'<'+tag+' points="'+points.map(p=>p.join(',')).join(' ')+'" fill="'+fill+'" stroke="'+color+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const poly=(p,c,f='none',w=2)=>shape('polygon',p,c,f,w);
  const path=(p,c,w=2)=>shape('polyline',p,c,'none',w);
  const point=(p,name,dx,dy,color=C.ink)=>dot(...p,3.1,{fill:color})+label(p[0]+dx,p[1]+dy,name,color,15);
  const rad=a=>a*Math.PI/180;
  const polar=([x,y],r,a)=>[x+r*Math.cos(rad(a)),y-r*Math.sin(rad(a))];
  const arc=(o,r,a,b)=>Array.from({length:41},(_,i)=>polar(o,r,mix(a,b,i/40)));

  function telescope(step,t){
    let art=mark('logarithm-difference',label(250,64,'log₂(n + 1) − log₂ n = aₙ₊₁ − aₙ',C.blue,22));
    if(step>=2){
      const f=(x,q,col=C.blue)=>frac(x,134,1,q,{color:col,size:18});
      art+=mark('logarithm-cancelling-pairs',f(61,'a₂',C.teal)+label(99,140,'−',C.ink)+
        f(137,'a₃')+label(173,140,'+',C.ink)+f(210,'a₃')+label(245,140,'−',C.ink)+
        label(291,140,'⋯',C.ink,24)+label(362,140,'−',C.ink)+f(410,'a₂₅₆',C.gold)+
        draw([126,153],[147,114],progress(step,2,t),C.gold,2.2)+draw([199,153],[221,114],progress(step,2,t),C.gold,2.2));
    }
    if(step===3)art+=mark('logarithm-telescope-result',label(165,232,'1 −',C.teal,23)+frac(228,224,1,8,{color:C.teal,size:23})+
      label(271,232,'=',C.teal,22)+frac(326,224,7,8,{color:C.teal,size:23}));
    return art;
  }
  telescope.prompt=['한 항에서 뺀 역수가 다음 항에서 다시 더해지는 모습을 따라가 보자.','Follow the reciprocal that is subtracted in one term and added in the next.','追踪一个倒数如何在前一项减去、在后一项加回。'];

  function wiperSweep(step,t,locale){
    const a=[150,263],unit=45,radius=3*unit,h=3.5*unit;
    const motion=angle=>polar(a,radius,90-angle),ends=[motion(-30),motion(30)];
    const blade=(p,c,width=2)=>seg([p[0],p[1]-h/2],[p[0],p[1]+h/2],c,width);
    let art=seg(a,[a[0],79],C.line,1.5,'4 4')+path(arc(a,radius,60,120),C.line,1.8)+point(a,'A',-10,12);
    art+=mark('wiper-horizontal-range',ends.map((p,i)=>seg(a,p,C.blue,1.8)+
      seg(p,[p[0],231],C.line,1.5,'4 4')+point(p,i===0?'B₁':'B₂',i===0?-16:16,3,C.blue)).join('')+
      seg([ends[0][0],231],[ends[1][0],231],C.blue,2)+label(150,225,'3 ft',C.blue,16)+label(379,83,'2 × 3 sin 30° = 3',C.blue,18));
    if(step>=2){
      const p=motion(step===2?mix(-30,30,progress(step,2,t)):5),lineTop=[p[0],p[1]-h/2],lineBottom=[p[0],p[1]+h/2];
      const sweep=Array.from({length:31},(_,i)=>motion(mix(-30,30,i/30)));
      const area=[...sweep.map(p=>[p[0],p[1]-h/2]),...sweep.slice().reverse().map(p=>[p[0],p[1]+h/2])];
      art+=mark('wiper-constant-vertical-slice',poly(area,C.line,'#d9eeea',1.1)+
        seg(a,p,C.teal,2.1)+blade(p,C.teal,3.4)+point(p,'B',11,6,C.teal)+
        point(lineTop,'C',10,-2,C.teal)+point(lineBottom,'D',10,10,C.teal)+label(379,128,['세로 길이 3.5 ft','Vertical length 3.5 ft','竖直长度 3.5 英尺'][locale],C.teal,16));
    }
    if(step===3)art+=mark('wiper-equal-area-rectangle',rect(320,159,104,97,{fill:'#edf5f3',stroke:C.teal,width:1.65})+
      label(372,189,'3 × 3.5',C.teal,22)+write(372,227,['10.50'],t,{size:25})+label(372,245,'ft²',C.teal,14));
    return art;
  }
  wiperSweep.prompt=['막대가 돌아갈 때 날의 세로 길이는 유지되고 가로 위치만 달라지는 것을 살펴보자.','Watch the vertical blade keep its length as its horizontal position changes.','观察刮片保持竖直长度不变，而横向位置如何变化。'];

  function clockAngle(step,t){
    const o=[144,151],r=100;
    let art=dot(...o,r,{fill:'#f7f9fb',stroke:C.line,width:2});
    for(let hour=1;hour<=12;hour++){
      const angle=90-hour*30,p=polar(o,81,angle);
      art+=seg(polar(o,92,angle),polar(o,98,angle),C.line,1.5)+label(p[0],p[1]+5,hour,C.ink,15);
    }
    art+=mark('clock-nine-forty-five',label(382,72,'33 h 45 min',C.blue,22)+label(381,104,'9:45',C.blue,23));
    if(step>=2)art+=mark('clock-two-hand-positions',draw(o,polar(o,70,180),progress(step,2,t),C.blue,2.6)+
      draw(o,polar(o,59,157.5),progress(step,2,t),C.gold,3.1)+dot(...o,3.6,{fill:C.ink})+
      path(arc(o,32,157.5,180),C.teal,2.3)+label(380,157,'292.5° − 270° = 22.5°',C.teal,17));
    if(step===3)art+=mark('clock-half-angle-tangent',label(380,209,'tan 22.5°',C.teal,23)+write(380,249,['√2 − 1'],t,{size:24}));
    return art;
  }
  clockAngle.prompt=['9시 45분에서 분침과 시침이 각각 12시로부터 얼마나 돌았는지 표시해 보자.','At 9:45, mark how far each hand has moved clockwise from twelve.','在 9:45 标出两根指针分别从 12 点方向顺时针转过的角度。'];

  function gameWait(step,t,locale){
    const o=[95,145],a=[224,95],b=[224,195];
    let art=mark('game-wait-renewal',frac(369,76,1,'p',{color:C.blue,size:17})+
      label(212,62,'E = 1 + (1 − p)E',C.blue,19)+label(o[0],o[1]-20,['첫 경기','First game','首局'][locale],C.blue,18)+dot(...o,5,{fill:C.blue}));
    if(step>=2)art+=mark('game-wait-two-first-outcomes',draw(o,a,progress(step,2,t),C.teal,2)+draw(o,b,progress(step,2,t),C.gold,2)+
      point(a,['승리','Win','胜'][locale],0,-16,C.teal)+point(b,['패배','Loss','负'][locale],0,25,C.gold)+
      frac(155,100,1,3,{color:C.teal,size:15})+frac(155,197,2,3,{color:C.gold,size:15})+
      frac(367,117,3,2,{color:C.teal,size:17})+label(367,195,'3',C.gold,21));
    if(step===3)art+=mark('game-wait-weighted-expectation',label(198,253,'1 + 0.5 + 2 =',C.teal,22)+frac(325,246,7,2,{color:C.teal,size:23}));
    return art;
  }
  gameWait.prompt=['첫 경기가 승리일 때와 패배일 때, 다음에 기다리는 결과가 어떻게 달라지는지 보자.','Look at which outcome remains to be seen after a win and after a loss.','分别观察首局获胜与失败后，还需要等到哪种结果。'];

  function equalAreaTriangles(step,t){
    const a=[130,212],b=[130+120,212],angle=Math.acos(1/6)*180/Math.PI;
    const c=polar(a,135,angle),d=polar(a,135,180-angle);
    let art=poly([a,b,c],C.blue,'#e3edf6')+poly([a,b,d],C.gold,'none')+label(193,231,'8',C.ink,16)+label(104,147,'9',C.ink,16);
    art+=mark('equal-triangles-supplementary-included-angles',path(arc(a,31,0,angle),C.blue,2)+
      path(arc(a,45,0,180-angle),C.gold,2)+label(386,77,'36 sin θ',C.blue,21));
    if(step>=2)art+=mark('equal-triangles-cosines-cancel',draw(c,b,progress(step,2,t),C.blue,2.6)+draw(d,b,progress(step,2,t),C.gold,2.6)+
      label(391,134,'t₁² + t₂² = 290',C.gold,20));
    if(step>=3)art+=mark('equal-triangles-two-odd-sides',label(202,125,'11',C.blue,16)+label(144,112,'13',C.gold,16)+
      label(389,185,'11² + 13² = 290',C.teal,20));
    if(step===4)art+=mark('equal-triangles-length-sum',write(389,240,['11 + 13 = 24'],t,{size:21}));
    return art;
  }
  equalAreaTriangles.prompt=['끼인각이 서로 보각이면 두 삼각형의 넓이와 세 번째 변이 어떻게 달라지는지 보자.','Compare the areas and third sides when the included angles are supplementary.','比较夹角互补的两个三角形的面积和第三边。'];

  function complexArea(step,t){
    const o=[53,144],at=([x,y])=>[o[0]+68*x,o[1]-68*y];
    const fixed=[[2,0],[1,1],[1,-1]],p=fixed.map(at);
    let art=seg(at([0,0]),at([3,0]),C.line)+seg(at([0,-1.4]),at([0,1.4]),C.line);
    art+=mark('complex-area-unit-triangle',poly(p,C.blue,'#e5eef6')+point(p[0],'2',12,0,C.blue)+
      point(p[1],'1 + i',-14,-10,C.blue)+point(p[2],'1 − i',-14,18,C.blue)+label(383,72,'2 × 1 ÷ 2 = 1',C.blue,19));
    if(step>=2){
      const center=[373,143],right=[419,143];
      art+=mark('complex-area-modulus-circle',dot(...center,46,{fill:'#f6f9fb',stroke:C.teal,width:1.6})+
        seg([281,143],[448,143],C.line)+point([281,143],'O',0,17,C.ink)+point(center,'½',0,17,C.ink)+point(right,'¾',4,17,C.gold)+label(380,202,'|z − ½| = ¼',C.teal,20));
    }
    if(step===3)art+=mark('complex-area-maximum',poly(fixed.map(([x,y])=>at([.75*x,.75*y])),C.teal,'none',2.5)+
      frac(387,245,9,16,{color:C.teal,size:22}));
    return art;
  }
  complexArea.prompt=['기준 삼각형의 넓이를 구한 뒤, 원 위에서 원점으로부터 가장 먼 점을 찾아보자.','Find the reference triangle’s area, then locate the point of the circle farthest from the origin.','先求基准三角形的面积，再找圆上离原点最远的点。'];

  function sineAndLog(step,t,locale){
    const f=x=>Math.sin(20*Math.PI*x),g=x=>Math.log(x)/Math.log(20);
    const at=([x,y])=>[37+(x-.945)*2260,133-66*y];
    const sample=(a,b,fn)=>Array.from({length:73},(_,i)=>{const x=mix(a,b,i/72);return at([x,fn(x)]);});
    const zeros=(a,b)=>{
      let sign=Math.sign(f(a)-g(a));
      for(let i=0;i<27;i++){
        const m=(a+b)/2;
        if(Math.sign(f(m)-g(m))===sign)a=m;
        else b=m;
      }
      return (a+b)/2;
    };
    let art=seg(at([.945,0]),at([1.059,0]),C.line,1.4)+path(sample(.945,1.055,f),C.line,1.9)+path(sample(.945,1.055,g),C.gold,1.65);
    art+=mark('sine-log-solution-range',label(390,55,['가능한 범위','Possible x-range','x 的取值范围'][locale],C.ink,16)+
      frac(341,78,1,20,{color:C.blue,size:15})+label(399,83,'≤ x ≤ 20',C.blue,17));
    if(step>=2)art+=mark('sine-log-ten-negative-waves',path(sample(.95,1,f),C.blue,2.8)+dot(...at([zeros(.95,.975),g(zeros(.95,.975))]),4,{fill:C.blue})+
      label(389,125,['음의 반 주기 10개','10 negative half-waves','10 个负半波'][locale],C.blue,16)+label(389,150,'10 × 2 = 20',C.blue,20));
    if(step>=3)art+=mark('sine-log-positive-waves',path(sample(1,1.05,f),C.teal,2.8)+point(at([1,0]),'1',-6,20,C.teal)+
      dot(...at([zeros(1.025,1.05),g(zeros(1.025,1.05))]),4,{fill:C.teal})+
      label(389,187,['양의 반 주기 190개','190 positive half-waves','190 个正半波'][locale],C.teal,16));
    if(step>=4)art+=mark('sine-log-chord-on-increase',draw(at([1,0]),at([1.025,1]),progress(step,4,t),C.gold,2.2)+
      point(at([1.025,1]),'m',0,-12,C.gold)+label(160,219,['증가 구간의 현','Chord on the rising part','上升段上的弦'][locale],C.gold,16));
    if(step>=5)art+=mark('sine-log-chord-outruns-log',label(151,251,'40a ln(20 ÷ a) > 1',C.gold,17)+
      label(386,219,'190 × 2 − 1 = 379',C.teal,18));
    if(step===6)art+=mark('sine-log-total-intersections',write(387,271,['20 + 379 = 399'],t,{size:19}));
    return art;
  }
  function rotateConcentric(step,t){
    const aMath=[.5,Math.sqrt(3)/2], bMath=[1,-Math.sqrt(3)], cMath=[3,0], centre=[0,0], image=[1,0];
    const u=38,at=([x,y])=>[133+u*x,151-u*y],o=at(centre),a=at(aMath),b=at(bMath),c=at(cMath),op=at(image);
    let art=[1,2,3].map(k=>dot(...o,k*u,{fill:'none',stroke:C.line,width:1.3})).join('')+
      poly([a,b,c],C.blue,'none',2.15);
    art+=mark('concentric-sixty-degree-rotation',path(arc(a,u,-120,-120+60*progress(step,1,t)),C.gold,2)+
      label(389,86,'60°',C.gold,22)+label(389,114,'B → C, O → O′',C.blue,17));
    if(step>=2)art+=mark('concentric-collinear-image',draw(o,c,progress(step,2,t),C.teal,2.2)+
      poly([a,o,op],C.teal,'none',1.8)+point(op,'O′',0,17,C.teal)+
      label(388,168,'OO′ + O′C = OC',C.teal,18));
    if(step===3)art+=mark('concentric-cosine-side-square',path(arc(op,16,0,120),C.gold,2.3)+
      label(194,132,'120°',C.gold,14)+label(389,213,'s² = 1 + 4 + 2',C.teal,22)+write(387,251,['7'],t,{size:25}));
    return art+[[a,'A',-8,-10],[b,'B',4,16],[c,'C',12,4],[o,'O',-11,12]].map(([p,n,x,y])=>point(p,n,x,y)).join('');
  }
  rotateConcentric.prompt=['A를 중심으로 B를 C로 옮길 때 원의 중심 O가 어디로 가는지 살펴보자.','Rotate B to C about A and follow the image of the common centre O.','以 A 为中心将 B 旋转到 C，观察共同圆心 O 的像。'];

  const writeMath=(x,y,value,t,size=22)=>window.GFIELDInk2023.write(x,y,[value],t,{size});

  function multiplyImaginaryPairs(step,t){
    let art=mark('imaginary-pairs-multiply-in-twos',
      label(132,75,'i(i − 1)',C.blue,21)+label(367,75,'(i − 2)(i − 3)',C.teal,21)+
      label(132,131,'−1 − i',C.blue,22)+label(367,131,'5 − 5i',C.teal,22)+
      label(250,170,'i² = −1',C.muted,18));
    if(step===2)art+=mark('imaginary-pairs-difference-of-squares',
      label(164,226,'−5(1 − i²)',C.blue,21)+writeMath(349,228,'= −10',t,26));
    return art;
  }
  multiplyImaginaryPairs.stepCount=2;

  function useRemainderToFindPositivePair(step,t){
    let art=mark('positive-integer-equation-bound-and-reduce',label(250,48,'57x + 22y = 400',C.ink,22)+
      label(138,99,'1 ≤ x ≤ 7',C.blue,18)+label(364,99,'13x ≡ 4 (mod 22)',C.teal,18));
    if(step>=2)art+=mark('positive-integer-equation-single-residue',
      [1,2,3,4,5,6,7].map(n=>{
        const x=61+63*(n-1);
        return rect(x-20,135,40,39,{fill:n===2?C.light:C.paper,stroke:n===2?C.teal:C.line,width:1.2})+
          label(x,161,String(n),n===2?C.teal:C.muted,17);
      }).join('')+label(250,202,'x ≡ 2 (mod 22)',C.teal,18));
    if(step===3)art+=mark('positive-integer-equation-two-and-thirteen',label(109,248,'y = 13',C.blue,19)+
      writeMath(347,249,'2 + 13 = 15',t,24));
    return art;
  }
  useRemainderToFindPositivePair.stepCount=3;

  function recoverConjugateRoots(step,t){
    let art=mark('radical-roots-conjugate-pair',label(136,67,'4 + √5',C.blue,22)+
      label(363,67,'4 − √5',C.teal,22)+label(250,75,'↔',C.muted,21)+
      label(250,121,'u + v√5 = 0  ⇒  u = v = 0',C.ink,18));
    if(step>=2)art+=mark('radical-roots-quadratic-and-third-root',label(146,171,'x² − 8x + 11',C.blue,19)+
      label(369,172,'5 − 8 = −3',C.teal,19));
    if(step===3)art+=mark('radical-roots-coefficients-sum',label(250,220,'x³ − 5x² − 13x + 33',C.blue,18)+
      writeMath(250,266,'−13 + 33 = 20',t,23));
    return art;
  }
  recoverConjugateRoots.stepCount=3;

  function findTensDigitInPowerCycle(step,t){
    const number=[36,16,96,76,56];
    let art=mark('power-cycle-five-endings',number.map((v,i)=>{
      const x=75+88*i;
      return rect(x-28,73,56,48,{fill:step>=2&&i===4?C.light:C.paper,stroke:step>=2&&i===4?C.teal:C.line,width:1.2})+
        label(x,102,String(v),C.ink,18)+label(x,148,'6'+['²','³','⁴','⁵','⁶'][i],C.muted,15)+
        (i<4?label(x+44,105,'→',C.blue,15):'');
    }).join(''));
    if(step===1)art+=label(250,205,'56 × 6 = 336',C.blue,21);
    if(step>=2)art+=mark('power-cycle-locate-index',label(250,199,'6⁶ ≡ 1 ≡ 6 (mod 5)',C.teal,21));
    if(step===3)art+=mark('power-cycle-tens-five',label(145,249,'…56',C.blue,20)+writeMath(361,254,'5',t,27));
    return art;
  }
  findTensDigitInPowerCycle.stepCount=3;

  function sumDivisorsFromStrictRemainders(step,t){
    let art=mark('strict-remainders-must-be-in-order',label(250,61,'0 ≤ R(0) < R(1) < ··· < R(z − 1) < z',C.blue,20)+
      label(250,111,'0, 1, 2, …, z − 1',C.teal,21));
    if(step>=2)art+=mark('strict-remainders-divisors',label(132,164,'2025 ≡ 1 (mod z)',C.blue,17)+
      label(370,164,'z | 2024',C.teal,20));
    if(step===3)art+=mark('strict-remainders-divisor-sum-minus-one',label(250,209,'2024 = 2³ × 11 × 23',C.blue,19)+
      writeMath(250,261,'15 × 12 × 24 − 1 = 4319',t,21));
    return art;
  }
  sumDivisorsFromStrictRemainders.stepCount=3;

  window.GFIELDProcessAMC12B2025=Object.freeze({
    1:common[1],2:common[2],3:multiplyImaginaryPairs,4:common[4],5:useRemainderToFindPositivePair,6:common[8],
    7:telescope,8:recoverConjugateRoots,9:findTensDigitInPowerCycle,10:common[13],11:common[14],12:wiperSweep,
    13:common[16],14:common[17],15:common[19],16:clockAngle,17:common[21],18:gameWait,
    19:common[23],20:common[24],21:equalAreaTriangles,22:complexArea,23:sumDivisorsFromStrictRemainders,24:sineAndLog,25:rotateConcentric
  });
})();
