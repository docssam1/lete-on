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
    if(step===1)scene+=mark('rectangle-tiles-total-area',
      caption(405,105,words(lang,'전체 넓이','Total area','总面积'),C.muted)+caption(405,142,'wh = 200'));
    if(step>=2){
      const height=step===2?part(t,.04,.68):1;
      scene+=mark('left-edge-pieces',pen([x(0)-7,y(0)],[x(0)-7,y(12)],height,C.gold)+
        pen([x(0)-7,y(12)],[x(0)-7,y(20)],height,C.blue)+caption(25,139,'h',C.ink)+
        frac(397,89,'3√2w','10',{color:C.gold})+frac(395,169,'2h','5',{color:C.blue}));
    }
    if(step===3)scene+=mark('outer-width',caption(405,225,'w² = 200√2')+caption(405,254,'w = 10 × ⁴√8'));
    return scene;
  }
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
      scene+=mark('cube-start-and-four-moves',[[1,0,0],[0,1,0],[0,0,1]].map(end=>
        pen(project(start),project(end),t,C.blue)
      ).join('')+caption(371,135,'6⁴ = 1296',C.ink));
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
  const writeMath=(x,y,value,t,size=22)=>window.GFIELDInk2023.write(x,y,[value],t,{size});

  function subtractPairedCubes(step,t){
    let art=mark('paired-cubes-express-four-factors',
      caption(129,73,'101 = x + 1',C.blue,19)+caption(369,73,'9901 = x² − x + 1',C.blue,19)+
      caption(129,121,'99 = x − 1',C.teal,19)+caption(369,121,'10101 = x² + x + 1',C.teal,19)+
      caption(250,166,'x = 100',C.muted,18));
    if(step===2)art+=mark('paired-cubes-cancel-common-cube',caption(250,209,'(x³ + 1) − (x³ − 1)',C.blue,21)+
      writeMath(250,257,'1 + 1 = 2',t,24));
    return art;
  }
  subtractPairedCubes.stepCount=2;

  function compareHikingRecords(step,t){
    let art=mark('hiking-records-same-total-time',
      caption(250,74,'1.5a + 800b = 69',C.blue,21)+caption(250,119,'1.2a + 1100b = 69',C.teal,21));
    if(step>=2)art+=mark('hiking-records-eliminate-one-coefficient',
      caption(130,168,'0.3a = 300b',C.blue,19)+caption(371,168,'2300b = 69',C.teal,19)+
      caption(130,200,'a = 1000b',C.blue,18)+caption(371,200,'b = 0.03, a = 30',C.teal,18));
    if(step===3)art+=mark('hiking-records-predict-minutes',writeMath(250,258,'30 × 4.2 + 0.03 × 4000 = 246',t,20));
    return art;
  }
  compareHikingRecords.stepCount=3;

  function findSmallestPrimeSum(step,t){
    if(step===1)return mark('prime-sum-exclude-two',caption(250,87,'2 + 3 + 5 + 7 + 11 = 28',C.blue,21)+
      caption(250,173,'28 = 2 × 14',C.ink,25));
    let art=mark('prime-sum-first-odd-primes',
      [3,5,7,11,step===3?17:13].map((v,i)=>{
        const x=88+i*81,focus=i===4;
        return rect(x-27,81,54,49,{fill:focus?C.light:C.paper,stroke:focus?C.teal:C.line,width:1.25})+
          caption(x,113,String(v),focus?C.teal:C.ink,20);
      }).join(''));
    if(step===2)art+=caption(250,198,'39 = 3 × 13',C.blue,22);
    if(step===3)art+=mark('prime-sum-next-prime-and-digit-sum',caption(250,183,'39 − 13 + 17 = 43',C.blue,22)+
      writeMath(250,249,'4 + 3 = 7',t,23));
    return art;
  }
  findSmallestPrimeSum.stepCount=3;

  function buildSumFromTwoDigitNumbers(step,t){
    let art=mark('two-digit-sum-twenty-ninety-nines',
      Array.from({length:20},(_,i)=>{
        const x=50+i%10*44.5,y=69+Math.floor(i/10)*44;
        return rect(x-18,y-18,36,34,{fill:'#e3eef8',stroke:C.blue,width:1.1})+caption(x,y+4,'99',C.blue,15);
      }).join('')+caption(250,164,'20 × 99 = 1980',C.blue,20));
    if(step===1)art+=caption(250,222,'1980 < 2024',C.ink,22);
    if(step===2)art+=mark('two-digit-sum-use-remainder-forty-four',
      rect(324,201,60,42,{fill:C.light,stroke:C.teal,width:1.2})+
      caption(354,227,'44',C.teal,19)+caption(174,227,'2024 − 1980 =',C.ink,19)+
      writeMath(250,277,'20 + 1 = 21',t,22));
    return art;
  }
  buildSumFromTwoDigitNumbers.stepCount=2;

  function findFirstSufficientFactorial(step,t){
    let art=mark('factorial-prime-factors-required',caption(250,53,'2024 = 2³ × 11 × 23',C.blue,22)+
      caption(250,118,'22!',C.ink,18)+caption(250,155,'11, 22',C.muted,17)+
      rect(341,123,90,53,{fill:C.paper,stroke:C.line,width:1.1})+
      caption(386,156,'23',C.gold,22));
    if(step===1)art+=segment([370,153],[400,153],C.gold,2);
    if(step===2)art+=mark('factorial-first-includes-twenty-three',caption(184,219,'23! = 22! × 23',C.teal,20)+
      caption(185,259,'2 × 4 = 2³',C.blue,18)+writeMath(387,254,'n = 23',t,23));
    return art;
  }
  findFirstSufficientFactorial.stepCount=2;

  function countAdjacentReversals(step,t){
    const row=(letters,y,color)=>[...letters].map((l,i)=>{
      const x=87+65*i;
      return rect(x-22,y-22,44,35,{fill:C.paper,stroke:color,width:1.1})+caption(x,y+1,l,color,17);
    }).join('');
    let art=mark('adjacent-reversals-fifteen-pairs',row('ABCDEF',62,C.blue)+row('FEDCBA',127,C.teal)+
      caption(250,175,'6 × 5 ÷ 2 = 15',C.blue,20));
    if(step===2)art+=mark('adjacent-reversals-one-pair-per-swap',
      pen([339,50],[412,51],part(t,0,.75),C.gold,2.3)+caption(250,234,'≥ 15',C.ink,24));
    if(step===3)art+=mark('adjacent-reversals-move-one-letter-at-a-time',
      caption(250,218,'F: 5    E: 4    D: 3    C: 2    B: 1',C.blue,19)+writeMath(250,266,'5 + 4 + 3 + 2 + 1 = 15',t,22));
    return art;
  }
  countAdjacentReversals.stepCount=3;

  function choosePositiveFactorSum(step,t){
    let art=mark('signed-factors-positive-product',caption(129,66,'(+)(+)(+) = 60',C.blue,19)+
      caption(372,66,'p(−u)(−v) = 60',C.teal,19)+caption(129,105,'≥ 3',C.blue,21)+
      frac(365,105,'60','p',{size:17,color:C.teal})+caption(310,109,'uv =',C.teal,17));
    if(step===2)art+=mark('signed-factors-low-positive-factor',
      caption(250,166,'p < 10  ⇒  p ≤ 6',C.blue,21)+caption(250,219,'u + v ≥ 2√10 > 6',C.gold,21));
    if(step===3)art+=mark('signed-factors-minimum-three',caption(250,159,'p ≥ 10  ⇒  uv ≤ 6',C.blue,20)+
      caption(250,197,'u + v ≤ uv + 1 ≤ 7',C.teal,20)+writeMath(250,249,'10 − 1 − 6 = 3',t,24));
    return art;
  }
  choosePositiveFactorSum.stepCount=3;

  function recoverStartTimeFromPackageTotal(step,t){
    let art=mark('packing-time-first-three-people',
      caption(250,47,'4 + 3 + 3 = 10',C.blue,21)+caption(250,86,'10 × 35 = 350',C.teal,20));
    if(step>=2)art+=mark('packing-time-last-one-hundred',
      caption(250,136,'450 − 350 = 100',C.blue,20)+caption(250,172,'100 ÷ 5 × 4 = 80',C.teal,20));
    if(step===3)art+=mark('packing-time-work-back-eighty-minutes',
      pen([401,214],[107,214],part(t,0,.9),C.gold,2.3)+
      caption(402,249,'2:45 p.m.',C.ink,19)+caption(100,250,'1:25 p.m.',C.teal,21));
    return art;
  }
  recoverStartTimeFromPackageTotal.stepCount=3;

  function matchPairsInTwoYearGroups(step,t){
    const pairRow=(y,color)=>[1,2,3,4,5,6].map((v,i)=>{
      const x=80+68*i;
      return dot(x,y,13,{fill:C.paper,stroke:color,width:1.2})+caption(x,y+5,String(v),color,14)+
        (i%2===0?segment([x+15,y],[x+53,y],color,1.25):'');
    }).join('');
    let art=mark('teams-junior-pairings',pairRow(66,C.blue)+caption(250,108,'5 × 3 × 1 = 15',C.blue,19));
    if(step>=2)art+=mark('teams-senior-pairings-and-matching',pairRow(155,C.teal)+
      caption(153,202,'15',C.teal,19)+caption(365,202,'3 × 2 × 1 = 6',C.gold,18));
    if(step===3)art+=mark('teams-product-of-pairing-counts',writeMath(250,255,'15 × 15 × 6 = 1350',t,24));
    return art;
  }
  matchPairsInTwoYearGroups.stepCount=3;

  function followShortOperationCycle(step,t){
    if(step===1)return mark('operations-first-six-values',[100,110,120,40,50,60,20].map((v,i)=>{
      const x=59+64*i;
      return caption(x,118,String(v),i===6?C.teal:C.blue,18)+(i<6?caption(x+31,118,'→',C.muted,14):'');
    }).join('')+caption(250,193,'6',C.teal,25));
    let art=mark('operations-three-step-cycle',
      caption(115,108,'20',C.blue,25)+caption(250,108,'30',C.teal,25)+caption(385,108,'10',C.blue,25)+
      caption(180,109,'→',C.muted,21)+caption(315,109,'→',C.muted,21)+
      segment([385,130],[385,165],C.line,1.4)+segment([385,165],[115,165],C.line,1.4)+segment([115,165],[115,130],C.line,1.4)+
      caption(115,140,'↑',C.muted,15));
    if(step===3)art+=mark('operations-one-extra-step',caption(250,209,'100 − 6 = 94 = 31 × 3 + 1',C.blue,20)+
      writeMath(250,260,'30',t,28));
    return art;
  }
  followShortOperationCycle.stepCount=3;

  function countDifferenceOfSquarePairs(step,t){
    let art=mark('difference-square-pairs-factor-forty-nine',
      caption(250,49,'k = |n|',C.blue,20)+caption(250,91,'(k − m)(k + m) = 49',C.teal,21));
    if(step>=2)art+=mark('difference-square-pairs-average-and-half-difference',
      caption(136,144,'(1, 49)',C.blue,20)+caption(366,144,'(7, 7)',C.blue,20)+
      caption(136,180,'(m, k) = (24, 25)',C.teal,18)+caption(366,180,'(m, k) = (0, 7)',C.teal,18));
    if(step===3)art+=mark('difference-square-pairs-signs-of-n',caption(163,226,'(24, ±25)',C.blue,19)+
      caption(339,226,'(0, ±7)',C.blue,19)+writeMath(250,269,'2 + 2 = 4',t,23));
    return art;
  }
  countDifferenceOfSquarePairs.stepCount=3;

  function compareTransformationOrders(step,t){
    let art=mark('transformations-four-coordinate-rules',
      caption(132,62,'T(x, y) = (x + 2, y)',C.blue,17)+caption(367,62,'R(x, y) = (−y, x)',C.teal,17)+
      caption(132,100,'F(x, y) = (x, −y)',C.blue,17)+caption(367,100,'D(x, y) = (2x, 2y)',C.teal,17));
    if(step===2)art+=mark('transformations-three-commuting-pairs',
      caption(113,177,'DR = RD',C.blue,19)+caption(249,177,'DF = FD',C.teal,19)+
      caption(387,177,'TF = FT',C.blue,19));
    if(step===3)art+=mark('transformations-counterexamples',
      [['TR, RT','(2, 0) ≠ (0, 2)'],['TD, DT','(2, 0) ≠ (4, 0)'],['RF, FR','(0, 1) ≠ (0, −1)']].map(([pair,values],i)=>{
        const y=141+i*36;
        return caption(119,y,pair,C.muted,15)+caption(303,y,values,C.blue,17);
      }).join('')+writeMath(396,265,'3',t,26));
    return art;
  }
  compareTransformationOrders.stepCount=3;

  function maximiseLargerSquare(step,t){
    let art=mark('larger-square-factor-fixed-difference',caption(250,53,'k² − j² = 2560',C.blue,21)+
      caption(250,91,'(k − j)(k + j) = 2560',C.teal,21));
    if(step>=2)art+=mark('larger-square-minimal-even-factor',caption(144,144,'(u − 2)(v − 2) ≥ 0',C.blue,17)+
      caption(367,145,'u + v ≤ 1282',C.teal,18)+caption(142,190,'(u, v) = (2, 1280)',C.blue,18)+
      caption(366,190,'k = 641',C.teal,20));
    if(step===3)art+=mark('larger-square-units-digit',caption(155,248,'641² ≡ 1 (mod 10)',C.blue,17)+
      writeMath(371,250,'M ≡ 8',t,23));
    return art;
  }
  maximiseLargerSquare.stepCount=3;

  function conditionOnHomeGame(step,t){
    let art=mark('playoff-probability-first-game',dot(90,139,5,{fill:C.ink})+
      segment([95,138],[197,79],C.blue,1.7)+segment([95,141],[197,201],C.teal,1.7)+
      frac(144,87,'2','3',{color:C.blue,size:17})+frac(144,199,'1','3',{color:C.teal,size:17})+
      caption(306,86,'1 − (1 − p)²',C.blue,19)+caption(305,208,'p²',C.teal,19));
    if(step>=2)art+=mark('playoff-probability-quadratic',caption(310,141,'2p² − 8p + 3 = 0',C.ink,19));
    if(step===3)art+=mark('playoff-probability-valid-root',frac(245,256,'4 − √10','2',{size:18,color:C.teal})+
      writeMath(394,261,'4 + 10 = 14',t,18));
    return art;
  }
  conditionOnHomeGame.stepCount=3;

  function countDivisibleBaseNumerals(step,t){
    let art=mark('base-divisibility-factor-by-two',caption(250,45,'2b³ + 2b + 4',C.blue,21)+
      caption(250,82,'2(b + 1)(b² − b + 2)',C.teal,21));
    if(step>=2)art+=mark('base-divisibility-three-residues',[2,4,4,0,6,4,0,0].map((v,i)=>{
      const x=60+54*i, color=v===0?C.teal:C.muted;
      return rect(x-19,121,38,70,{fill:v===0?C.light:C.paper,stroke:v===0?C.teal:C.line,width:1.2})+
        caption(x,143,String(i),C.blue,17)+caption(x,174,String(v),color,17);
    }).join(''));
    if(step===3)art+=mark('base-divisibility-count-and-digit-sum',caption(150,241,'253 × 3 − 1 = 758',C.blue,18)+
      writeMath(376,243,'7 + 5 + 8 = 20',t,19));
    return art;
  }
  countDivisibleBaseNumerals.stepCount=3;

  function boundReducedRatio(step,t){
    let art=mark('reduced-ratio-both-divide-middle-term',
      frac(147,70,'m','n',{size:21,color:C.blue})+caption(246,76,'m | 720, n | 720',C.ink,18)+
      caption(370,119,'720 = 2⁴ × 3² × 5',C.teal,18));
    if(step>=2)art+=mark('reduced-ratio-first-integer-triple',
      frac(107,159,'16','15',{size:19,color:C.blue})+caption(313,166,'675, 720, 768',C.teal,21));
    if(step===3)art+=mark('reduced-ratio-exclude-two-large-coprime-divisors',
      caption(139,214,'m, n > 17',C.ink,18)+caption(139,247,'2 + 2 > 3',C.gold,18)+
      writeMath(374,238,'7 + 6 + 8 = 21',t,20));
    return art;
  }
  boundReducedRatio.stepCount=3;

  function countSelectionsInBlocksOfTen(step,t){
    const row=(y,go)=>Array.from({length:10},(_,i)=>{
      const x=57+43*i,pick=go.includes(i+1);
      return rect(x-17,y-20,34,40,{fill:pick?C.light:C.paper,stroke:pick?C.teal:C.line,width:1.15})+
        caption(x,y+5,String(i+1),pick?C.teal:C.muted,15);
    }).join('');
    let art=mark('ten-block-four-positions',row(88,[1,4,7,10]));
    if(step>=2)art+=mark('ten-block-odd-positions-too-close',
      segment([57,126],[315,126],C.gold,2)+caption(186,152,'7 − 1 = 6',C.gold,17)+
      caption(250,190,'202 × 3 + 2 = 608',C.blue,20));
    if(step===3)art=mark('ten-block-achieve-three-per-block',row(90,[1,4,8])+
      caption(250,167,'1, 4, 8, 11, 14, 18, …, 2021, 2024',C.blue,18)+writeMath(250,241,'608',t,27));
    return art;
  }
  countSelectionsInBlocksOfTen.stepCount=3;

  function exploitPrimeDifference(step,t){
    let art=mark('prime-difference-four-options',caption(250,54,'(b − 1)(a − c) = 13',C.blue,22)+
      caption(250,98,'b ∈ {0, 2, 14, −12}',C.teal,20));
    if(step===2)art+=mark('prime-difference-rule-out-three-values',
      caption(121,151,'b = 0',C.muted,18)+caption(250,151,'b = 2',C.muted,18)+caption(380,151,'b = 14',C.muted,18)+
      caption(121,198,'(87, 100) ×',C.gold,17)+caption(250,198,'ac = 58 ×',C.gold,17)+caption(380,198,'ac = 46 ×',C.gold,17));
    if(step===3)art+=mark('prime-difference-only-valid-triple',
      caption(250,152,'b = −12, a = −9, c = −8',C.teal,19)+
      writeMath(250,239,'108 + 96 + 72 = 276',t,24));
    return art;
  }
  exploitPrimeDifference.stepCount=3;

  function traceRowAndColumnProgressions(step,t,locale){
    return mark('row-column-progressions',shared[14](step,t,locale));
  }
  traceRowAndColumnProgressions.stepCount=3;

  function traceNumberedRowLoops(step,t,locale){
    return shared[22](step,t,locale);
  }
  traceNumberedRowLoops.stepCount=4;

  window.GFIELDProcessAMC10A2024=Object.freeze({
    1:subtractPairedCubes,2:compareHikingRecords,3:findSmallestPrimeSum,4:buildSumFromTwoDigitNumbers,
    5:findFirstSufficientFactorial,6:countAdjacentReversals,7:choosePositiveFactorSum,8:recoverStartTimeFromPackageTotal,
    9:matchPairsInTwoYearGroups,10:followShortOperationCycle,11:countDifferenceOfSquarePairs,12:scores,
    13:compareTransformationOrders,14:tangent,15:maximiseLargerSquare,16:rectangles,17:conditionOnHomeGame,
    18:countDivisibleBaseNumerals,19:boundReducedRatio,20:countSelectionsInBlocksOfTen,21:traceRowAndColumnProgressions,22:kite,
    23:exploitPrimeDifference,24:cube,25:traceNumberedRowLoops
  });
})();
