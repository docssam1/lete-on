(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,group,mix,part}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const common=window.GFIELDProcessAMC10A2026;
  const mark=(id,body)=>group(body,'data-mark="'+id+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const seg=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const progress=(step,n,t)=>step===n?part(t,0,.85):1;
  const draw=(a,b,p,color=C.teal,width=3)=>seg(a,[mix(a[0],b[0],p),mix(a[1],b[1],p)],color,width);
  const poly=(p,c,f='none',w=2)=>'<polygon points="'+p.map(q=>q.join(',')).join(' ')+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>';
  const point=(p,n,x,y,color=C.ink)=>dot(...p,3,{fill:color})+label(p[0]+x,p[1]+y,n,color,14);
  const hex=(o,r)=>Array.from({length:6},(_,i)=>[o[0]+r*Math.cos(i*Math.PI/3),o[1]+r*Math.sin(i*Math.PI/3)]);

  function joinedBoxes(step,t){
    const x=60,y=54,w=180,h=175,wall=14;
    const timber='#e8d8bc';
    const block=(x,y,w,h)=>rect(x,y,w,h,{fill:timber,stroke:C.gold,width:1.25});
    let art=mark('box-cavity-section',rect(x,y,w,h,{stroke:C.ink})+
      [block(x,y,wall,h),block(x+w-wall,y,wall,h),block(x+wall,y,w-2*wall,wall),block(x+wall,y+h-wall,w-2*wall,wall)].join('')+
      seg([x,y+h/2],[x+wall,y+h/2],C.ink,2)+seg([x+w-wall,y+h/2],[x+w,y+h/2],C.ink,2)+
      seg([x+wall,y+h/2],[x+w-wall,y+h/2],C.muted,1,'5 4')+
      label(152,252,'b − 2',C.gold,17)+label(255,148,'2a − 2',C.gold,15)+
      label(371,84,'(2a − 2, b − 2, c − 2)',C.blue,17));
    if(step>=2)art+=mark('box-longest-dimension',label(374,128,'2a − 2 = c',C.teal,20)+
      draw([150,y+wall+3],[150,y+h-wall-3],progress(step,2,t),C.teal,2));
    if(step>=3)art+=mark('box-match-remaining',label(373,173,'b − 2 = a',C.teal,19)+label(373,202,'c − 2 = b',C.teal,19));
    if(step===4)art+=mark('box-dimensions-result',write(374,254,['6 + 8 + 10 = 24'],t,{size:20}));
    return art;
  }
  joinedBoxes.prompt=['두 상자를 맞댄 단면에서 나무판의 두께를 어느 방향에서 빼야 할까?','Use a cross-section to see which wall thicknesses reduce the cavity.','观察对接的截面，找出各方向需要扣除的板厚。'];

  function sphereSections(step,t){
    const u=13.1;
    const at=([x,y,z])=>[133+u*(x-y*.59),223-u*(z+x*.23+y*.25)];
    const origin=at([0,0,0]),centre=at([Math.sqrt(32),Math.sqrt(65),Math.sqrt(72)]);
    const project=[
      at([0,Math.sqrt(65),Math.sqrt(72)]),at([Math.sqrt(32),0,Math.sqrt(72)]),at([Math.sqrt(32),Math.sqrt(65),0])
    ];
    const axes=[[13,0,0],[0,11,0],[0,0,14]],grad=[C.blue,C.teal,C.gold];
    let art=mark('sphere-perpendicular-planes',[
      poly([origin,at(axes[0]),at([13,11,0]),at(axes[1])],C.line,'#edf3f9',.9),
      poly([origin,at(axes[1]),at([0,11,14]),at(axes[2])],C.line,'#f9f7eb',.9),
      poly([origin,at(axes[0]),at([13,0,14]),at(axes[2])],C.line,'#eaf4f2',.9)
    ].join('')+point(origin,'P',-13,17)+point(centre,'O',13,-7)+label(382,73,'d² + r² = 9²',C.blue,20));
    if(step>=2)art+=mark('sphere-three-perpendicular-lengths',project.map((p,i)=>draw(centre,p,progress(step,2,t),grad[i],2.5)+
      dot(...p,3,{fill:grad[i]})).join('')+
      ['9² − 7² = 32','9² − 4² = 65','9² − 3² = 72'].map((l,i)=>label(376,116+27*i,l,grad[i],17)).join(''));
    if(step===3)art+=mark('sphere-centre-distance',seg(origin,centre,C.ink,2.1,'4 3')+
      label(375,219,'OP² = 32 + 65 + 72',C.teal,18)+write(374,252,['13'],t,{size:24}));
    return art;
  }
  sphereSections.prompt=['교점 P를 원점으로 두고 구의 중심 O에서 세 평면에 수선을 내려 보자.','Put P at the origin and draw a perpendicular from O to each plane.','以 P 为原点，从 O 向三个平面分别作垂线。'];

  function trigRoots(step,t){
    const o=[134,154],r=94;
    const polar=a=>[o[0]+r*Math.cos(a),o[1]-r*Math.sin(a)];
    let art=mark('trig-unit-circle',dot(...o,r,{fill:'#f6f8fa',stroke:C.line,width:1.3})+
      seg([25,o[1]],[243,o[1]],C.line,1)+seg([o[0],45],[o[0],263],C.line,1)+
      label(358,76,'sin(2x)(2cos x + 1)',C.blue,18)+label(356,116,'cos x(2cos x + 1)',C.teal,18));
    if(step>=2)art+=mark('trig-three-factors',label(358,194,'(2cos x + 1) cos x (2sin x − 1) = 0',C.ink,14));
    if(step===3){
      const families=[[[2*Math.PI/3,4*Math.PI/3],C.blue],[[Math.PI/2,3*Math.PI/2],C.teal],[[Math.PI/6,5*Math.PI/6],C.gold]];
      art+=mark('trig-six-distinct-roots',families.map(([values,color])=>values.map(a=>{
        const p=polar(a);
        return draw(o,p,progress(step,3,t),color,1.6)+dot(...p,5,{fill:color});
      }).join('')).join('')+write(357,244,['2 + 2 + 2 = 6'],t,{size:20}));
    }
    return art;
  }
  trigRoots.prompt=['각 인수가 0이 되는 각을 단위원 위에서 확인해 보자.','Locate the angles where each factor is zero on the unit circle.','在单位圆上标出使各因式为零的角。'];

  function cookieRegion(step,t){
    const o=[145,147],radius=112,p=hex(o,radius);
    const midpoint=[(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2];
    const candidate=[178,159];
    let art=mark('cookie-triangle-areas',poly(p,C.ink,'#f6f5ef')+poly([candidate,p[0],p[1]],C.blue,'#e1edf5')+
      p.map(q=>seg(candidate,q,C.line,1.3)).join('')+
      point(candidate,'P',-8,15)+seg(o,midpoint,C.muted,1.25,'5 4')+
      label(177,171,'h',C.muted,14)+label(366,78,'A = 3sh',C.blue,20));
    const normal=[Math.sqrt(3)/2,.5],distance=(midpoint[0]-candidate[0])*normal[0]+(midpoint[1]-candidate[1])*normal[1];
    const foot=[candidate[0]+distance*normal[0],candidate[1]+distance*normal[1]];
    if(step>=2)art+=mark('cookie-minimum-height',draw(candidate,foot,progress(step,2,t),C.blue,1.5)+label(209,166,'t',C.blue,15)+
      label(371,126,'st ÷ 2 ≥ 3sh ÷ 10',C.blue,18)+
      label(368,156,'t ≥ 3h ÷ 5',C.teal,19));
    if(step>=3)art+=mark('cookie-inner-hexagon',poly(hex(o,radius*mix(1,.4,progress(step,3,t))),C.teal,C.light)+
      point(o,'',0,0,C.teal)+label(373,205,'2h ÷ 5',C.teal,20));
    if(step===4)art+=mark('cookie-area-probability',label(342,249,'(2 ÷ 5)² =',C.teal,20)+frac(416,243,'4','25',{color:C.teal,size:20}));
    return art;
  }
  cookieRegion.prompt=['조각이 충분히 크려면 점 P는 각 변에서 얼마나 떨어져 있어야 할까?','Find the distance P must keep from every side so all slices are large enough.','要让每一块都足够大，点 P 至少要离各边多远？'];

  function birdTree(step,t){
    const p=[[151,52],[99,107],[203,107],[74,162],[124,162],[179,162],[228,162],[74,217]];
    let art=mark('bird-left-right-subflocks',[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[3,7]].map(([a,b])=>seg(p[a],p[b],b<3?C.teal:C.line,2)).join('')+
      p.map((q,i)=>dot(...q,i===0?8:6,{fill:i===0?C.gold:[1,3,4,7].includes(i)?C.blue:C.teal})).join('')+
      label(98,245,'4',C.blue,18)+label(204,245,'3',C.teal,18)+label(371,65,'T(1) = 1',C.blue,19));
    if(step>=2)art+=mark('bird-recurrence',label(373,111,'T(n − 1)',C.blue,18)+label(373,140,'T(i) × T(n − 1 − i)',C.teal,17));
    if(step>=3)art+=mark('bird-subflock-counts',label(373,182,'1, 1, 2, 4, 9, 21',C.blue,19));
    if(step===4)art+=mark('bird-total-formations',label(373,223,'21 + 9 + 8 + 8 + 9 + 21',C.ink,17)+write(373,264,['76'],t,{size:24}));
    return art;
  }
  birdTree.prompt=['대열 맨 앞의 새를 기준으로 왼쪽 무리와 오른쪽 무리를 따로 세어 보자.','Count the left and right subflocks separately at the head of the formation.','从队伍最前面的鸟开始，分别数出左右小群的队形。'];

  function trapezoidCircles(step,t){
    const r=14-4*Math.sqrt(10),s=26-8*Math.sqrt(10),h=3*r,u=51;
    const at=([x,y])=>[44+u*x,259-u*y];
    const [a,b,c,d]=[[0,0],[4,0],[4,h-3],[0,h]].map(at);
    const o=at([r,r]),q=at([4-s,s]);
    const ob=at([r,0]),qb=at([4-s,0]),od=at([1.6*r,h-1.2*r]),qc=at([4-.4*s,h-3+.3*s]);
    let art=mark('trapezoid-two-tangent-circles',poly([a,b,c,d],C.ink,'#f6f8fa')+
      dot(...o,u*r,{fill:'#dbe8f5',stroke:C.blue,width:1.7})+
      dot(...q,u*s,{fill:C.light,stroke:C.teal,width:1.7})+
      [[a,'A',-11,16],[b,'B',9,16],[c,'C',12,-1],[d,'D',-11,-5],[o,'O₁',-12,-5],[q,'O₂',11,11]].map(([p,n,x,y])=>point(p,n,x,y)).join('')+
      label(348,56,'tan(D ÷ 2) = ½',C.blue,17)+label(348,83,'tan(C ÷ 2) = 2',C.teal,17));
    if(step>=2)art+=mark('trapezoid-vertex-tangents',[ob,qb,od,qc].map(p=>dot(...p,3.3,{fill:C.gold})).join('')+
      label(359,119,'2r, s ÷ 2',C.gold,18));
    if(step>=3)art+=mark('trapezoid-equal-common-tangents',seg(o,q,C.muted,1.35,'5 3')+
      draw(ob,qb,progress(step,3,t),C.gold,3)+draw(od,qc,progress(step,3,t),C.gold,3)+label(365,152,'2√(rs)',C.gold,19));
    if(step>=4)art+=mark('trapezoid-equations',label(363,186,'s = 2r − 2',C.blue,18)+label(365,216,'√r + √s = 2',C.blue,18));
    if(step===5)art+=mark('trapezoid-centre-distance',label(351,261,'40 − 12√10',C.teal,20)+write(446,266,['62'],t,{size:22}));
    return art;
  }
  trapezoidCircles.prompt=['AB와 DC에서 두 접점 사이의 길이가 왜 같은지 비교해 보자.','Compare the contact-point separations along AB and DC.','比较 AB 和 DC 上两切点间的距离。'];

  const writeMath=(x,y,value,t,size=22)=>window.GFIELDInk2023.write(x,y,[value],t,{size});

  function conjugatePowers(step,t){
    const bases=['1 + i','1 − i'];
    let art=mark('conjugate-powers-square-twice',bases.map((base,i)=>{
      const x=137+i*226;
      return rect(x-99,43,198,130,{fill:i?C.light:'#edf3f9',stroke:i?C.teal:C.blue,width:1.3})+
        label(x,78,'('+base+')² = '+(i?'−2i':'2i'),i?C.teal:C.blue,19)+
        label(x,112,'↓',C.muted,18)+label(x,148,'('+base+')⁴ = −4',C.ink,19);
    }).join(''));
    if(step===1)art+=label(250,214,'i² = −1',C.muted,18);
    if(step===2)art+=mark('conjugate-powers-sum',label(250,203,'20 = 4 × 5',C.muted,18)+
      rect(150,222,200,40,{fill:C.light,stroke:C.teal,width:1.2})+
      writeMath(250,247,'(−4)⁵ + (−4)⁵ = −2048',t,19));
    return art;
  }
  conjugatePowers.stepCount=2;

  const attendanceHeadings=[['등록 인원','응시 인원'],['Registered','Took the test'],['报名人数','实考人数']];
  function compareAttendanceRates(step,t,locale){
    const row=(y,name,total,attended,color)=>label(108,y,name,color,16)+
      label(250,y,total,C.ink,19)+label(389,y,attended,color,19)+seg([44,y+14],[454,y+14],C.line,1);
    let art=mark('attendance-rates-table',label(250,43,attendanceHeadings[locale][0],C.muted,15)+
      label(389,43,attendanceHeadings[locale][1],C.muted,15)+
      row(77,'AMC 10','25',step===3?'25':'x',C.blue)+row(114,'AMC 12','75',step===3?'15':'y',C.teal));
    if(step===1)art+=mark('attendance-rates-add',frac(120,202,'x','25',{color:C.blue,size:21})+
      label(175,208,'+',C.muted,20)+frac(230,202,'y','75',{color:C.teal,size:21})+
      label(284,208,'=',C.muted,20)+frac(343,202,'6','5',{color:C.ink,size:21}));
    if(step===2)art+=mark('attendance-rates-minimise-total',label(250,174,'3x + y = 90',C.blue,20)+
      writeMath(250,226,'x + y = 90 − 2x',t));
    if(step===3)art+=mark('attendance-rates-minimum-forty',label(250,172,'x ≤ 25',C.blue,20)+
      label(250,206,'y = 90 − 3 × 25 = 15',C.teal,18)+writeMath(250,255,'25 + 15 = 40',t,24));
    return art;
  }
  compareAttendanceRates.stepCount=3;

  function countOrderedPairs(step,t){
    const active=(x,y,w,h,on,color)=>rect(x,y,w,h,{fill:on?color:C.paper,stroke:on?C.teal:C.line,width:1.3});
    let art=mark('ordered-pairs-factor',label(250,45,'x(y² − 16) = 0',C.ink,22)+
      seg([250,58],[150,89],C.line,1.4)+seg([250,58],[350,89],C.line,1.4)+
      active(42,89,214,103,step===2||step===4,'#edf3f9')+
      active(267,89,190,103,step>=3,C.light)+
      label(149,117,'x = 0',C.blue,19)+label(360,117,'y = ±4',C.teal,19));
    if(step>=2)art+=mark('ordered-pairs-on-axis',label(149,149,'y² = 4',C.blue,17)+
      label(149,176,'(0, 2), (0, −2)',C.blue,16));
    if(step>=3)art+=mark('ordered-pairs-off-axis',label(360,148,'x² ∈ {12, 20}',C.teal,17)+
      label(360,177,'x = ±√12, ±√20',C.teal,16));
    if(step===4)art+=mark('ordered-pairs-ten',writeMath(250,246,'2 + 2 × 4 = 10',t,24));
    return art;
  }
  countOrderedPairs.stepCount=4;

  const remainderLabels=['12로 나눈 나머지','Remainders modulo 12','除以 12 的余数'];
  function coverTwelveRemainders(step,t,locale){
    const colors=[C.blue,C.teal,C.gold,C.blue,C.teal];
    const groups=[[0,2,4,6,8,10],[3,9],[1,5],[11],[7]];
    const displayed=step===1?0:step===2?2:5;
    let art=mark('remainders-twelve-classes',label(250,38,remainderLabels[locale],C.muted,17)+
      Array.from({length:12},(_,n)=>{
        const x=68+73*(n%6),y=91+54*Math.floor(n/6),g=groups.findIndex(values=>values.includes(n));
        const color=g<displayed?colors[g]:C.line;
        return rect(x-23,y-22,46,43,{fill:g<displayed?C.light:C.paper,stroke:color,width:1.5})+
          label(x,y+6,String(n),g<displayed?color:C.muted,18);
      }).join(''));
    if(step>=2)art+=mark('remainders-even-and-multiples-of-three',label(250,194,'{0, 2, 4, 6, 8, 10} ∪ {3, 9}',C.blue,17));
    if(step===3)art+=mark('remainders-all-classes',label(250,222,'{1, 5} ∪ {11} ∪ {7}',C.teal,17)+
      writeMath(250,261,'2026',t,24));
    return art;
  }
  coverTwelveRemainders.stepCount=3;

  const dieLabels=[['각 칸에 독립적으로 주사위 눈 기록','서로 다른 네 수를 오름차순으로 배열'],['Record an independent roll in each slot','Put four distinct values in increasing order'],['每个格子记录一次独立掷骰的点数','将四个不同的数按从小到大排列']];
  function countIncreasingRolls(step,t,locale){
    const values=step===1?['1–8','1–8','1–8','1–8']:['2','3','6','8'];
    const slots=values.map((v,i)=>{
      const x=98+101*i;
      return rect(x-36,74,72,58,{fill:step===1?'#edf3f9':C.light,stroke:step===1?C.blue:C.teal,width:1.4})+
        label(x,109,v,C.ink,20)+(i<3&&step>=2?label(x+51,108,'<',C.teal,18):'');
    }).join('');
    let art=mark('increasing-rolls-four-slots',label(250,38,dieLabels[locale][step===1?0:1],C.muted,16)+slots);
    if(step===1)art+=mark('increasing-rolls-equally-likely',writeMath(250,213,'8⁴ = 4096',t,24));
    if(step===2)art+=mark('increasing-rolls-one-order',label(251,200,'{2, 3, 6, 8}  →  (2, 3, 6, 8)',C.teal,20));
    if(step===3)art+=mark('increasing-rolls-probability',frac(179,194,'8 × 7 × 6 × 5','4 × 3 × 2 × 1',{size:18,color:C.blue})+
      label(289,200,'= 70',C.blue,19)+frac(333,237,'70','4096',{size:18,color:C.ink})+
      label(379,244,'=',C.muted,18)+frac(427,237,'35','2048',{size:20,color:C.teal}));
    return art;
  }
  countIncreasingRolls.stepCount=3;

  function floorOfLogarithm(step,t){
    let art=mark('log-floor-square-difference',label(257,43,'(u + v)(u − v) = u² − v²',C.muted,18)+
      label(250,81,'u = sin a cos b,   v = cos a sin b',C.ink,18)+
      label(250,121,'sin² a − sin² b',C.blue,20));
    if(step>=2)art+=mark('log-floor-product-value',frac(120,160,'1','16',{size:18,color:C.blue})+
      label(165,166,'−',C.ink,18)+frac(208,160,'1','64',{size:18,color:C.blue})+
      label(252,166,'=',C.ink,18)+frac(296,160,'3','64',{size:20,color:C.teal}));
    if(step===3)art+=mark('log-floor-between-powers',seg([103,219],[386,219],C.line,2)+
      [123,247,369].map((x,i)=>dot(x,219,4,{fill:i===1?C.teal:C.blue})).join('')+
      label(123,247,'2⁻⁵',C.blue,18)+frac(247,250,'3','64',{size:15,color:C.teal})+
      label(369,247,'2⁻⁴',C.blue,18)+writeMath(434,224,'−5',t,24));
    return art;
  }
  floorOfLogarithm.stepCount=3;

  function telescopeProduct(step,t){
    const power=(x,y,color,size)=>label(x,y,'x',color,size)+
      label(x+size*.6,y-size*.54,'2',color,size*.66)+
      label(x+size*.91,y-size*.79,'n',color,size*.46);
    let art=mark('telescope-factor-pairs',label(250,42,'(1 − x)(1 + x) = 1 − x²',C.blue,18)+
      label(250,78,'(1 − x²)(1 + x²) = 1 − x⁴',C.teal,18));
    if(step===1)art+=mark('telescope-finite-product',writeMath(229,154,'1 −',t,26)+power(263,154,C.ink,26)+
      label(250,190,'2, 4, 8, …, 2ⁿ',C.muted,17));
    if(step===2)art+=mark('telescope-limit',label(197,126,'0 < x < 1   ⇒',C.muted,18)+power(270,126,C.muted,18)+
      label(318,126,'→ 0',C.muted,18)+
      frac(250,193,'1','1 − x',{size:25,color:C.teal}));
    if(step===3)art+=mark('telescope-expand-rational-expression',frac(85,147,'1','1 − x',{size:20,color:C.blue})+
      label(151,152,'=',C.muted,18)+frac(232,147,'1 + x + x²','x²',{size:19,color:C.teal})+
      label(250,209,'= (1 + x + x²)(1 + x)',C.ink,20));
    if(step===4)art+=mark('telescope-polynomial-coefficients',label(250,134,'x³ = 1 − x²',C.muted,18)+
      label(250,176,'x² + 2x + 2',C.teal,22)+writeMath(250,231,'1 + 2 + 2 = 5',t,23));
    return art;
  }
  telescopeProduct.stepCount=4;

  function minimiseModulus(step,t){
    const chips=(values,y)=>values.map((v,i)=>{
      const x=250+48*(i-(values.length-1)/2);
      return rect(x-20,y-23,40,34,{fill:C.light,stroke:C.teal,width:1.2})+label(x,y,v,C.teal,16);
    }).join('');
    if(step===1)return mark('modulus-odd-prime-factors',label(250,64,'(x − 1)(x + 1) ≡ 0',C.blue,24)+
      label(250,112,'(x + 1) − (x − 1) = 2',C.ink,21)+chips(['1','−1'],194)+label(250,233,'mod pᵏ',C.muted,17));
    if(step===2)return mark('modulus-four-roots-modulo-eight',label(101,67,'mod 2',C.muted,17)+
      label(250,67,'mod 4',C.muted,17)+label(399,67,'mod 8',C.muted,17)+
      label(101,101,'1',C.blue,21)+label(250,101,'2',C.blue,21)+label(399,101,'4',C.teal,21)+
      chips(['1','3','5','7'],176)+label(250,231,'k ≥ 3  ⇒  4',C.teal,21));
    if(step===3)return mark('modulus-count-at-least-sixty-four',label(250,103,'32 < 50 ≤ 64',C.ink,26)+
      writeMath(250,198,'64 = 2⁶',t,26));
    if(step===4)return mark('modulus-compare-three-minima',[
      ['8 × 3 × 5 × 7 × 11','9240'],['4 × 3 × 5 × 7 × 11 × 13','60060'],['3 × 5 × 7 × 11 × 13 × 17','255255']
    ].map(([f,value],i)=>{
      const y=76+i*63;
      return rect(40,y-30,420,48,{fill:i?C.paper:C.light,stroke:i?C.line:C.teal,width:1.2})+
        label(201,y,f,i?C.ink:C.teal,17)+label(390,y,value,i?C.muted:C.teal,18);
    }).join(''));
    return mark('modulus-least-digit-sum',label(250,110,'m = 9240',C.blue,24)+
      rect(122,144,256,56,{fill:C.light,stroke:C.teal,width:1.4})+
      writeMath(250,182,'9 + 2 + 4 + 0 = 15',t,23));
  }
  minimiseModulus.stepCount=5;

  window.GFIELDProcessAMC12A2026=Object.freeze({
    1:common[2],2:common[3],3:common[4],4:common[5],5:common[7],6:common[10],
    7:conjugatePowers,8:compareAttendanceRates,9:countOrderedPairs,10:common[15],11:common[16],
    12:coverTwelveRemainders,13:countIncreasingRolls,14:joinedBoxes,15:floorOfLogarithm,
    16:common[21],17:common[22],18:sphereSections,19:trigRoots,20:common[24],21:cookieRegion,
    22:birdTree,23:telescopeProduct,24:trapezoidCircles,25:minimiseModulus
  });
})();
