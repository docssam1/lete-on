(() => {
  'use strict';
  const {C,text,line,rect,dot,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDInk2023;
  const labels=[
    ['아래쪽 변','위쪽 변','대각선','세로 변을 따라 이어요'],
    ['Bottom edge','Top edge','Diagonal','Join along a vertical edge'],
    ['底边','顶边','对角线','沿竖边连接']
  ];
  const segment=(from,to,color=C.line,width=1.5)=>line(...from,...to,{color,width});
  const stroke=(from,to,color,t)=>segment(from,[mix(from[0],to[0],t),mix(from[1],to[1],t)],color,3.2);
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  function grid(){
    let svg=rect(40,34,420,42,{stroke:C.line});
    for(let i=0;i<10;i++){
      const x=40+i*42;
      svg+=segment([x,34],[x,76])+segment([x,76],[x+42,34])+text(x+21,99,i+1,{size:14,color:C.muted});
    }
    return svg+dot(40,76,3)+dot(460,34,3)+text(27,82,'A',{size:17})+text(473,39,'B',{size:17});
  }
  function tile(x,label,route,t){
    const y=135,size=47;
    const corners=[[x,y+size],[x+size,y+size],[x,y],[x+size,y]];
    const [a,b]=route.map(i=>corners[i]);
    return rect(x,y,size,size,{stroke:C.line})+segment(corners[0],corners[3])+
      stroke(a,b,C.teal,t)+text(x+size/2,207,label,{size:16});
  }
  function paths(step,t,locale){
    const [bottom,top,diagonal,join]=labels[locale];
    const phase=step===1?t:1;
    // One complete GFIELD example: top, bottom, diagonal, then seven bottom edges.
    // Its first and last choices both need the outer vertical sides.
    const sample=[
      [[40,76],[40,34]],[[40,34],[82,34]],[[82,34],[82,76]],[[82,76],[124,76]],
      [[124,76],[166,34]],[[166,34],[166,76]],
      ...Array.from({length:7},(_,i)=>[[166+42*i,76],[208+42*i,76]]),
      [[460,76],[460,34]]
    ];
    let art=grid();
    const examples=sample.map(([a,b],i)=>stroke(a,b,a[0]===b[0]?C.gold:C.teal,
      part(phase,.48*i/sample.length,.48*(i+1)/sample.length)));
    art+=mark('rightward-choices',examples.slice(1,-1).join(''));
    art+=mark('endpoint-connectors',examples[0]+examples.at(-1));
    art+=mark('vertical-connector',segment([83,111],[124,111],C.gold)+text(134,117,join,{anchor:'start',size:16,color:C.gold}));
    art+=mark('three-routes',tile(100,bottom,[0,1],part(phase,.42,.64))+
      tile(225,top,[2,3],part(phase,.53,.78))+tile(350,diagonal,[0,3],part(phase,.64,.91)));
    if(step===2){
      art+=mark('grid-count',write(143,239,['N = 3¹⁰'],part(t,0,.55),{size:25,color:C.teal}));
      art+=mark('square-root',write(329,239,['√N = 3⁵ = 243'],part(t,.42,1),{size:25,color:C.teal}));
    }
    return art;
  }
  paths.viewBox='0 0 500 288';
  paths.stepCount=2;
  paths.base=grid;
  const note=(x,y,label)=>text(x,y,label,{size:17,color:C.muted});
  const formula=(center,y,parts,progress,size=21)=>write(center,y,parts,progress,{size,color:C.teal});
  const stageInk=(step,at,t)=>step===at?t:1;

  // Problem 3 is stated in words. This schematic uses equal axis scales and a sample height.
  // Only the relative positions and labeled coordinates are part of the working.
  const axisPoint=(x,y)=>[120+5.3*x,218-5.3*y];
  const A=axisPoint(0,0), B=axisPoint(0,28), E=axisPoint(20,0), D=axisPoint(20,20);
  const rightC=axisPoint(14,14), leftC=axisPoint(-14,14), footC=axisPoint(14,0);
  const coordsLabels=[
    ['가능한 C','왼쪽 후보 제외','꼭짓점 순서대로','4씩 증가'],
    ['Possible locations of C','Reject the left candidate','Vertices in order','Step of 4'],
    ['C 的两个可能位置','排除左侧候选点','按顶点顺序','每次加 4']
  ];
  function axesABED(){
    return segment([20,218],[260,218],C.line)+segment([120,232],[120,42],C.line)+
      segment(A,B,C.ink)+segment(E,D,C.ink)+segment(A,E,C.ink)+
      dot(...A,2.8)+dot(...B,2.8)+dot(...D,2.8)+dot(...E,2.8)+
      text(113,241,'A (0, 0)',{size:15})+text(226,241,'E (20, 0)',{size:15})+
      text(120,60,'B (0, h)',{size:15})+text(235,103,'D (20, k)',{size:15});
  }
  function coordinates(step,t,locale){
    const [candidates,reject,cycle,stride]=coordsLabels[locale];
    let art=axesABED();
    if(step===1){
      const baseY=rightC[1];
      const dashed=target=>line(...B,...target,{color:C.blue,width:2,dash:'5 5'});
      art+=mark('coordinate-candidates',dashed(leftC)+dashed(rightC)+
        line(leftC[0],baseY,rightC[0],baseY,{color:C.line,width:1.25,dash:'3 4'})+
        dot(...leftC,3)+dot(...rightC,3)+
        text(leftC[0],baseY+24,'−14',{size:15})+text(rightC[0],baseY+24,'14',{size:15})+
        note(371,84,candidates)+formula(371,121,['(−14, h−14)'],part(t,0,.57))+
        formula(371,160,['(14, h−14)'],part(t,.42,1)));
    }else{
      const outline=[A,B,rightC,D,E];
      if(step>=3){
        art+=mark('pentagon-area','<polygon points="'+outline.map(point=>point.join(',')).join(' ')+'" fill="'+C.light+'"/>');
        art+=segment(rightC,footC,C.muted,1);
      }
      art+=mark('right-location',outline.map((point,i)=>stroke(point,outline[(i+1)%outline.length],C.teal,
        part(stageInk(step,2,t),i/8,(i+2)/8))).join('')+dot(...rightC,3)+text(184,158,'C',{size:16}));
      if(step===2){
        art+=mark('candidate-elimination',note(370,77,reject)+
          formula(370,109,['k = h + 20 > h'],part(t,0,.52))+
          formula(370,153,['C (14, h−14)'],part(t,.42,.79))+
          formula(370,190,['k = h−8'],part(t,.7,1)));
      }
      if(step===3){
        art+=mark('coordinate-area',note(373,75,cycle)+text(373,102,'A → B → C → D → E',{size:15})+
          formula(372,143,[['|−40h + 328|','2']],part(t,0,.62),22)+
          formula(372,193,['= 20h−164'],part(t,.57,1),23));
      }
      if(step===4){
        art+=mark('allowed-heights',formula(370,67,['h ≡ 1 (mod 4)'],part(t,0,.36))+
          formula(370,103,['14 < h < 2026'],part(t,.22,.55))+
          note(370,140,stride)+formula(370,165,['17, 21, …, 2025'],part(t,.42,.72),19)+
          formula(370,220,[['2025−17','4'],' + 1 = 503'],part(t,.66,1),19));
      }
    }
    return art;
  }

  const placeLabels=[
    ['한 자리','두 자리','세 자리','자리값','진법 b','값','9가 없는 경우','합계'],
    ['One digit','Two digits','Three digits','Place value','Base b','Value','Without a 9','Total'],
    ['一位数','两位数','三位数','数位','进制 b','数值','不含 9','总数']
  ];
  const cell=(x,y,w,h,label,active=false)=>rect(x,y,w,h,{stroke:C.line,fill:active?C.light:C.paper})+
    text(x+w/2,y+h/2+6,label,{size:17,color:active?C.teal:C.ink});
  function numerals(step,t,locale){
    const [one,two,three,place,base,value,without,total]=placeLabels[locale];
    if(step===1){
      const pieces=Array.from({length:9},(_,i)=>cell(33+i*48,81,48,50,String(i+1),true)).join('');
      return mark('single-digits',note(250,53,one)+pieces+formula(250,174,['f(n) = n'],part(t,0,.68),25)+
        formula(250,217,['9'],part(t,.62,1),26));
    }
    if(step===2){
      const rows=[['35','3×6','5×1','6','23'],['39','3×10','9×1','10','39']];
      const header=cell(45,38,82,40,place)+cell(127,38,82,40,'b¹')+cell(209,38,82,40,'b⁰')+
        cell(291,38,82,40,base)+cell(373,38,82,40,value);
      const comparison=rows.map((row,i)=>row.map((item,j)=>cell(45+j*82,78+i*40,82,40,item,j>=3&&i===1)).join('')).join('');
      return mark('base-and-place-value',header+comparison+
        formula(250,216,['35 → 23     39 → 39'],t,24));
    }
    if(step===3){
      return mark('two-digit-cases',note(250,42,two)+
        cell(70,65,64,44,'9',true)+cell(134,65,64,44,'0–9')+
        cell(302,65,64,44,'1–8')+cell(366,65,64,44,'9',true)+
        formula(134,143,['10'],part(t,0,.5),24)+formula(366,143,['8'],part(t,.2,.58),24)+
        formula(250,215,['10 + 8 = 18'],part(t,.55,1),26));
    }
    if(step===4){
      return mark('three-digit-complement',note(250,42,three)+note(250,76,without)+
        cell(151,92,66,45,'1–8')+cell(217,92,66,45,'0–8')+cell(283,92,66,45,'0–8')+
        formula(250,164,['8 × 9 × 9'],part(t,0,.6),22)+
        formula(250,220,['900 − 8 × 9 × 9 = 252'],part(t,.54,1),23));
    }
    return mark('digit-count-total',[one,two,three,total].map((label,i)=>cell(40+i*105,66,105,42,label,i===3)+
      cell(40+i*105,108,105,47,['9','18','252','279'][i],i===3)).join('')+
      formula(250,216,['9 + 18 + 252 = 279'],t,26));
  }

  const drawLabels=[
    ['빨간 공 r','파란 공 b','전체 n','작은 값부터','공통 분모'],
    ['Red r','Blue b','Total n','Smallest totals first','Common denominator'],
    ['红珠 r','蓝珠 b','总数 n','从最小的总数开始','相同的分母']
  ];
  const marbleRow=(y,red)=>Array.from({length:7},(_,i)=>{
    const x=63+51*i, isRed=i<red, color=isRed?'#a13a36':C.blue;
    return dot(x,y,18,{fill:C.paper,stroke:color,width:2})+text(x,y+5,isRed?'R':'B',{size:14,color});
  }).join('');
  function selections(step,t,locale){
    const [red,blue,total,smallest,denominator]=drawLabels[locale];
    if(step===1){
      return mark('equal-draw-patterns',note(250,42,red+'  ·  '+blue)+marbleRow(77,4)+marbleRow(125,5)+
        note(250,163,denominator)+text(250,189,'C(r + b, 7)',{size:18})+
        formula(250,231,['C(r,4)C(b,3) = C(r,5)C(b,2)'],t,20));
    }
    if(step===2){
      return mark('combination-ratios',formula(250,76,[['b−2','3'],'  =  ',['r−4','5']],part(t,0,.5),24)+
        formula(250,140,['5(b−2) = 3(r−4)'],part(t,.38,.8),24)+
        formula(250,205,['b = ',['3r−2','5'],'    r ≡ 4 (mod 5)'],part(t,.68,1),21));
    }
    const xs=[100,200,300], top=48, width=100, height=24;
    const redValues=[14,19,24,29,34], blues=[8,11,14,17,20];
    const ends=redValues.map((r,i)=>r+blues[i]);
    let table=note(250,30,smallest)+[red,blue,total].map((label,i)=>cell(xs[i],top,width,30,label,step===4&&i===2)).join('');
    redValues.forEach((r,i)=>{
      const y=top+30+i*height;
      table+=[r,blues[i],ends[i]].map((n,j)=>cell(xs[j],y,width,height,String(n),step===4&&j===2)).join('');
    });
    return step===3?mark('first-five-totals',table+
      formula(250,229,['b ≥ 7,  r ≡ 4 (mod 5)'],t,20)):
      mark('sum-of-totals',table+formula(250,230,['22 + 30 + 38 + 46 + 54 = 190'],t,21));
  }

  const tangencyLabels=[
    ['원의 중심','두 접점','꼭짓점에서 접함','큰 원의 아래쪽 호'],
    ['Centre of the circles','Two points of tangency','Tangency at the vertex','Lower arc of larger circle'],
    ['圆心','两个切点','在顶点相切','大圆的下方圆弧']
  ];
  const parabolaPoint=(u,y)=>[125+4*u,221-4*y];
  const centre=parabolaPoint(0,39), vertex=parabolaPoint(0,-2);
  const curveOrdinate=u=>u*u/2-2;
  const symmetricContacts=[-Math.sqrt(80),Math.sqrt(80)].map(u=>parabolaPoint(u,curveOrdinate(u)));
  function tangentBase(locale){
    const [centerLabel]=tangencyLabels[locale], edge=10.5, curveY=curveOrdinate(edge);
    const start=parabolaPoint(-edge,curveY), end=parabolaPoint(edge,curveY);
    const control=parabolaPoint(0,-edge*edge/2-2);
    return segment([24,221],[230,221],C.line)+segment([125,13],[125,244],C.line)+
      '<path d="M '+start.join(' ')+' Q '+control.join(' ')+' '+end.join(' ')+'" fill="none" stroke="'+C.ink+'" stroke-width="2.2"/>'+
      dot(...centre,3)+note(125,34,centerLabel)+text(182,72,'(4, 39)',{size:14,anchor:'start'})+
      text(122,253,'(4, −2)',{size:15});
  }
  function tangency(step,t,locale){
    const [,two,vertexLabel,lowerArc]=tangencyLabels[locale];
    let art=tangentBase(locale);
    if(step===1){
      const u=7, onCurve=parabolaPoint(u,curveOrdinate(u));
      art+=mark('parabola-point',stroke(centre,onCurve,C.teal,t)+dot(...onCurve,3)+
        formula(370,92,['u = x−4'],part(t,0,.55),25)+
        formula(370,153,['(4+u,  ',['u²','2'],' −2)'],part(t,.45,1),23));
    }else if(step===2){
      art+=mark('circle-distance',formula(370,85,['D =  ',['(u²−80)²','4'],' + 81'],part(t,0,.66),21)+
        formula(370,150,['D = r²'],part(t,.55,1),25));
    }else{
      art+=mark('symmetric-contact',dot(...centre,36,{fill:'none',stroke:C.teal,width:2})+
        symmetricContacts.map(point=>dot(...point,4,{fill:C.teal})).join('')+
        segment(centre,symmetricContacts[1],C.teal,1.5));
      if(step===3){
        art+=mark('radius-nine',note(365,60,two)+formula(365,108,['u = ±√80'],part(t,0,.62),25)+
          formula(365,174,['r = 9'],part(t,.52,1),26));
      }else{
        const arcU=24, arcY=39-Math.sqrt(41**2-arcU**2);
        const left=parabolaPoint(-arcU,arcY), right=parabolaPoint(arcU,arcY);
        art+=mark('vertex-contact',segment(centre,vertex,C.gold,1.7)+dot(...vertex,4,{fill:C.gold})+
          '<path d="M '+left.join(' ')+' A 164 164 0 0 0 '+right.join(' ')+'" fill="none" stroke="'+C.gold+'" stroke-width="2"/>'+
          note(367,47,vertexLabel)+formula(367,82,['u = 0,  r = 41'],part(t,0,.53),23)+
          note(367,137,lowerArc)+formula(367,197,['9 + 41 = 50'],part(t,.47,1),25));
      }
    }
    return art;
  }

  const coinLabels=[
    ['앨리스','밥','캐럴','필요한 동전 수','실패'],
    ['Alice','Bob','Carol','Coins still needed','Failure'],
    ['爱丽丝','鲍勃','卡罗尔','还缺的硬币数','失败']
  ];
  function probability(step,t,locale){
    const [alice,bob,carol,needs,fail]=coinLabels[locale];
    if(step===1){
      return mark('coin-boundaries',[alice,bob,carol].map((label,i)=>cell(58+128*i,56,128,42,label)+
        formula(122+128*i,121,[['1','3']],1,17)).join('')+
        formula(250,189,['P(0,b) = 2⁻ᵇ     P(a,0) = 2⁻ᵃ'],t,23));
    }
    if(step===2){
      const boxes=[['(a−1,b)',74,alice],['(a,b−1)',250,bob],[fail,426,carol]];
      let diagram=cell(195,41,110,42,'(a,b)',true);
      boxes.forEach(([target,x,label])=>{
        diagram+=stroke([250,83],[x,123],C.teal,part(t,0,.5))+
          cell(x-58,123,116,42,target)+note(x,187,label);
      });
      return mark('next-coin-outcomes',diagram+formula(250,229,
        ['P(a,b) = ',['P(a−1,b) + P(a,b−1)','3']],part(t,.43,1),18));
    }
    const cells=[
      [['1','1'],['1','2'],['1','4']],
      [['1','2'],['1','3'],['7','36']],
      [['1','4'],['7','36'],['7','54']]
    ];
    let table=note(250,28,needs)+cell(96,44,60,35,'a, b');
    for(let n=0;n<3;n++){
      table+=cell(156+n*82,44,82,35,String(n))+cell(96,79+n*39,60,39,String(n));
    }
    cells.forEach((row,a)=>row.forEach((parts,b)=>{
      const x=156+b*82,y=79+a*39,last=a===2&&b===2;
      table+=rect(x,y,82,39,{stroke:C.line,fill:last?C.light:C.paper});
      const printed=last&&step===3?['?']:a===0&&b===0?['1']:[parts];
      table+=formula(x+41,y+19,printed,last&&step===4?part(t,0,.57):1,15);
    }));
    return step===3?mark('coin-state-table',table):
      mark('required-probability',table+formula(250,226,['100 × 7 + 54 = 754'],part(t,.48,1),23));
  }

  const seriesLabels=[
    ['8의 약수','소수 부분 T','백의 자리','십의 자리','일의 자리'],
    ['Divisors of 8','Fractional tail T','Hundreds','Tens','Units'],
    ['8 的因数','小数部分 T','百位','十位','个位']
  ];
  function series(step,t,locale){
    const [divisors,tail,hundreds,tens,units]=seriesLabels[locale];
    if(step===1){
      const ks=[1,2,3,4,8], exponents=[1,2,3,4,5,6,7,8];
      let table=cell(47,64,54,24,'k, n');
      exponents.forEach((n,i)=>{table+=cell(101+i*44,64,44,24,String(n),n===8);});
      ks.forEach((k,row)=>{
        const y=88+row*23;
        table+=cell(47,y,54,23,String(k),8%k===0);
        exponents.forEach((n,i)=>{table+=cell(101+i*44,y,44,23,n%k===0?'•':'',n===8&&n%k===0);});
      });
      return mark('divisor-exponents',formula(250,34,[['1','10ᵏ−1'],' = 10⁻ᵏ + 10⁻²ᵏ + ⋯'],t,18)+
        table+note(250,232,divisors+'  ·  1, 2, 4, 8'));
    }
    if(step===2){
      return mark('tail-less-than-one',note(250,41,tail)+
        formula(250,83,['d(101) = 2'],part(t,0,.37),23)+
        formula(250,142,['d(100+m) ≤ 22 · 2ᵐ⁻²   (m ≥ 2)'],part(t,.28,.73),22)+
        formula(250,208,['0 < T ≤ ',['2','10'],' + ',['11','40'],' < 1'],part(t,.64,1),24));
    }
    const factored=['2 × 7²','3² × 11','2² × 5²'], places=[hundreds,tens,units];
    let visual='';
    for(const [j,power] of ['10²','10¹','10⁰'].entries()){
      const x=52+j*132;
      visual+=cell(x,43,132,32,places[j],step===4)+cell(x,75,132,32,String(98+j))+cell(x,107,132,32,factored[j])+
        cell(x,139,132,32,['6','6','9'][j],true)+text(x+66,195,power,{size:17});
    }
    return step===3?mark('last-three-coefficients',visual):
      mark('last-three-digits',visual+formula(250,227,['600 + 60 + 9 = 669'],t,25));
  }

  const incenterLabels=[
    ['내접원과 접점','둘레의 비','서로소','가능한 p','정수 길이'],
    ['Incircle and point of contact','Ratio of perimeters','Coprime','Possible values of p','Integer lengths'],
    ['内切圆和切点','周长之比','互质','p 的可能值','整数边长']
  ];
  const insideA=[30,202],insideB=[120,36],insideC=[210,202],midpoint=[120,202];
  const inradius=90*166/(90+Math.hypot(90,166));
  const insideI=[120,202-inradius];
  function isoscelesBase(){
    return segment(insideA,insideB)+segment(insideB,insideC)+segment(insideC,insideA)+
      '<circle cx="120" cy="'+insideI[1]+'" r="'+inradius+'" fill="none" stroke="'+C.line+'" stroke-width="1.5"/>'+
      text(21,216,'A')+text(120,26,'B')+text(219,216,'C')+
      text(63,110,'a',{size:16})+text(177,110,'a',{size:16});
  }
  function incircle(step,t,locale){
    const [contact,ratio,coprime,values,integers]=incenterLabels[locale];
    if(step<=2){
      const drawing=isoscelesBase()+stroke(insideI,midpoint,C.blue,stageInk(step,1,t))+
        stroke(insideA,insideI,C.teal,stageInk(step,1,t))+stroke(insideI,insideC,C.teal,stageInk(step,1,t))+
        dot(...insideI,3)+dot(...midpoint,3)+text(109,insideI[1]-9,'I',{size:15})+
        text(120,224,'M',{size:15})+text(131,181,'r',{size:15,color:C.blue})+formula(79,221,[['b','2']],1,14);
      if(step===1){
        return mark('incenter-contact',drawing+note(359,44,contact)+
          formula(359,90,['AI² = r² + ',['b²','4']],part(t,0,.5))+
          formula(359,148,['r² = ',['b²','4'],' · ',['2a−b','2a+b']],part(t,.36,.78),19)+
          formula(359,215,['AI² = ',['ab²','2a+b']],part(t,.68,1),21));
      }
      return mark('incenter-perimeter',drawing+note(359,42,ratio)+
        formula(359,78,[['2a+b','2AI+b'],' = ',['125','6']],part(t,0,.4))+
        formula(359,133,[['AI','b'],' = ',['p','q']],part(t,.29,.63),19)+
        formula(359,182,['a = mp²'],part(t,.57,.83),19)+
        formula(359,220,['b = m(q²−2p²)'],part(t,.77,1),19));
    }
    if(step===3){
      return mark('incenter-divisibility',formula(250,52,['125(q²−2p²)(q+2p) = 6q³'],part(t,0,.33),22)+
        formula(250,106,['q = 10w'],part(t,.27,.53),24)+
        formula(250,157,['(50w²−p²)(p+5w) = 12w³'],part(t,.45,.77),23)+
        note(147,214,coprime+' · p, w')+formula(349,220,['w = 1'],part(t,.7,1),24));
    }
    if(step===4){
      return mark('incenter-parameter',note(250,36,values)+
        formula(250,75,['(50−p²)(p+5) = 12'],part(t,0,.37),24)+
        formula(250,131,['1 ≤ p ≤ 6  ⇒  (50−p²)(p+5) ≥ 84'],part(t,.28,.72),20)+
        formula(250,207,['p = 7  ⇒  1 × 12 = 12'],part(t,.64,1),23));
    }
    return mark('incenter-minimum',note(250,42,integers)+
      formula(250,91,['a = 49m    b = 2m    AI = ',['7m','5']],part(t,0,.43),21)+
      formula(250,152,['m = 5    b = 10    AI = 7'],part(t,.33,.75),23)+
      formula(250,213,['AB = 49 × 5 = 245'],part(t,.65,1),27));
  }

  const bisectorLabels=[
    ['각의 이등분선','접선과 할선','양의 정수 조건','가능한 최댓값'],
    ['Angle bisector','Tangent and secants','Positive integers','Greatest possible length'],
    ['角平分线','切线和割线','正整数条件','最大可能长度']
  ];
  // Equal axis scales at the maximizing configuration. The earlier panels label only general quantities.
  const bisectorScale=.68, bisectorX=(200**2-225**2+340**2)/(2*340);
  const bisectorY=Math.sqrt(200**2-bisectorX**2);
  const bisectorPoint=(x,y)=>[19+bisectorScale*x,215-bisectorScale*y];
  const cornerA=bisectorPoint(bisectorX,bisectorY),cornerB=bisectorPoint(0,0);
  const cornerC=bisectorPoint(340,0),cornerD=bisectorPoint(160,0);
  const bisectorRadius=((bisectorX-160)**2+bisectorY**2)/(2*bisectorY)*bisectorScale;
  const secantPoint=(end,fraction)=>cornerA.map((coordinate,i)=>mix(coordinate,end[i],fraction));
  const cornerE=secantPoint(cornerB,72/200),cornerF=secantPoint(cornerC,81/225);
  function bisectorBase(){
    return segment(cornerB,cornerA)+segment(cornerA,cornerC)+segment(cornerB,cornerC)+
      '<circle cx="'+cornerD[0]+'" cy="'+(cornerD[1]-bisectorRadius)+'" r="'+bisectorRadius+
      '" fill="none" stroke="'+C.line+'" stroke-width="1.5"/>'+
      text(cornerA[0],cornerA[1]-10,'A')+text(19,235,'B')+text(cornerC[0],235,'C')+
      text(cornerD[0],235,'D')+dot(...cornerD,3)+dot(...cornerE,3)+dot(...cornerF,3)+
      text(cornerE[0]-13,cornerE[1]+1,'E',{size:15})+text(cornerF[0]+12,cornerF[1]-3,'F',{size:15});
  }
  function tangentSecants(step,t,locale){
    const [bisector,secants,integers,maximum]=bisectorLabels[locale];
    let art=bisectorBase();
    if(step===1){
      art+=mark('tangent-bisector',stroke(cornerA,cornerD,C.blue,part(t,0,.63))+
        text(71,197,'8t',{size:18,color:C.teal})+text(188,197,'9t',{size:18,color:C.blue})+
        note(368,55,bisector)+formula(368,112,[['BD','DC'],' = ',['200','225'],' = ',['8','9']],part(t,.27,.76),21)+
        formula(368,172,['t = DC − BD'],part(t,.68,1),24));
      return art;
    }
    if(step===2){
      art+=mark('tangent-secant-power',stroke(cornerB,cornerD,C.teal,part(t,0,.43))+
        stroke(cornerC,cornerD,C.blue,part(t,.18,.6))+stroke(cornerB,cornerA,C.teal,part(t,0,.43))+
        stroke(cornerC,cornerA,C.blue,part(t,.18,.6))+note(370,42,secants)+
        formula(370,83,['BD² = BE · BA'],part(t,0,.42),20)+
        formula(370,119,['DC² = CF · CA'],part(t,.19,.55),20)+
        formula(370,166,['AE = 200 − ',['8t²','25']],part(t,.43,.8),20)+
        formula(370,220,['AF = 225 − ',['9t²','25']],part(t,.68,1),20));
      return art;
    }
    if(step===3){
      return art+mark('tangent-integer-bound',note(370,51,integers)+
        formula(370,101,['t = 5s'],part(t,0,.43),24)+
        formula(370,156,['AE = 200 − 8s² > 0'],part(t,.32,.74),22)+
        formula(370,211,['1 ≤ s ≤ 4'],part(t,.66,1),24));
    }
    return art+mark('tangent-maximum',stroke(cornerB,cornerC,C.teal,part(t,0,.46))+
      note(370,48,maximum)+formula(370,93,['BC = 85s ≤ 340'],part(t,0,.53),24)+
      formula(370,145,['BD = 160   DC = 180'],part(t,.42,.76),20)+
      formula(370,193,['AE = 72     AF = 81'],part(t,.66,1),20));
  }

  const cousinLabels=[
    ['연속한 세 수','가운데 수는 옮길 곳이 없어요','한 칸을 두고 이어진 수','고를 수 있는 짝 집합','합성수를 두 인수로 나누기','각 사슬의 원소 수'],
    ['Three consecutive integers','No destination for the middle integer','One gap connects the integers','Possible sets of partners','Split a composite factor','Elements in each chain'],
    ['三个连续整数','中间的数没有可配对的位置','相隔一个数连成一链','可能的配对集合','把合数拆成两个因数','各链的元素个数']
  ];
  const blockedColor='#a13a36';
  function chainRow(y,omit,progress){
    let art='';
    for(let i=0;i<7;i++){
      const x=100+50*i;
      const taken=i%2===1, matched=!taken&&i!==omit;
      art+=rect(x-17,y-13,34,26,{fill:taken?C.light:matched?C.paper:'none',stroke:matched?C.teal:C.line})+
        text(x,y+5,i+1,{size:15,color:taken?C.ink:matched?C.teal:C.muted});
      if(taken){
        const direction=i<omit?-1:1;
        const from=[x+direction*18,y],to=[x+direction*31,y];
        art+=stroke(from,to,C.teal,progress);
        if(progress>.7)art+=segment(to,[to[0]-direction*5,y+3],C.teal,2)+
          segment(to,[to[0]-direction*5,y-3],C.teal,2);
      }
    }
    return art;
  }
  function cousins(step,t,locale){
    const [three,stuck,gaps,sets,split,sizes]=cousinLabels[locale];
    if(step===1){
      const diagram=[1,2,3,4,5].map((n,i)=>cell(90+64*i,78,64,53,String(n),n>1&&n<5)).join('');
      const reject=(x)=>stroke([x-9,150],[x+9,168],blockedColor,t)+stroke([x+9,150],[x-9,168],blockedColor,t);
      return mark('cousin-triple-block',note(250,42,three)+diagram+reject(185)+reject(315)+
        formula(250,165,['2 ← 3 → 4'],t,23)+note(250,220,stuck));
    }
    if(step===2){
      const rows=[0,2,4,6].map((omit,i)=>chainRow(65+42*i,omit,part(t,i*.18,i*.18+.38))).join('');
      return mark('cousin-chain-options',note(250,27,gaps)+rows+note(179,235,sets)+
        formula(378,241,['3 + 1 = 4'],part(t,.76,1),23));
    }
    if(step===3){
      return mark('cousin-factors',note(250,42,split)+
        formula(250,90,['∏(kᵢ + 1) = 4040'],part(t,0,.43),25)+
        formula(250,148,['(g−1) + (h−1) < gh−1'],part(t,.3,.76),25)+
        formula(250,215,['4040 = 2³ × 5 × 101'],part(t,.66,1),24));
    }
    const factors=['2','2','2','5','101'], lengths=['1','1','1','4','100'];
    return mark('cousin-minimum',note(250,39,sizes)+factors.map((factor,i)=>
      cell(63+75*i,61,75,42,factor)+cell(63+75*i,103,75,42,lengths[i],true)).join('')+
      formula(250,214,['1 + 1 + 1 + 4 + 100 = 107'],t,25));
  }

  const sequenceLabels=[
    ['첫째항에서의 거리','가능한 공차 d','제10항','제10항의 합'],
    ['Distances from the first term','Possible common differences d','Tenth term','Sum of the tenth terms'],
    ['与首项的距离','可能的公差 d','第 10 项','各数列第 10 项的和']
  ];
  function arithmeticSequence(step,t,locale){
    const [distance,differences,tenth,sum]=sequenceLabels[locale];
    if(step===1){
      const location=n=>60+12*(n-4);
      const ticks=[4,14,24,34].map(n=>segment([location(n),123],[location(n),138])+text(location(n),163,n,{size:20})).join('');
      return mark('sequence-distances',note(250,28,distance)+segment([40,130],[450,130])+ticks+
        stroke([60,67],[420,67],C.blue,part(t,0,.58))+text(240,58,'30',{size:19,color:C.blue})+
        stroke([60,103],[300,103],C.teal,part(t,.28,.85))+text(180,95,'20',{size:19,color:C.teal})+
        formula(250,219,['d | 20     d | 30'],part(t,.69,1),23));
    }
    if(step===2){
      return mark('sequence-divisors',note(250,42,differences)+
        formula(250,92,['gcd(20, 30) = 10'],part(t,0,.6),24)+
        [1,2,5,10].map((d,i)=>cell(70+90*i,128,90,42,String(d),true)).join('')+
        formula(250,218,['20 = 2 × 10     30 = 3 × 10'],part(t,.56,1),21));
    }
    const rows=note(250,38,tenth)+[['d','1','2','5','10'],['a₁₀','13','22','49','94']].map((row,i)=>
      row.map((value,j)=>cell(65+74*j,60+42*i,74,42,value,i===1&&j>0)).join('')).join('');
    return step===3?mark('sequence-tenth-terms',rows+formula(250,213,['a₁₀ = 4 + 9d'],t,26)):
      mark('sequence-final-sum',rows+note(250,181,sum)+formula(250,222,['13 + 22 + 49 + 94 = 178'],t,25));
  }

  const rootLabels=[
    ['부호가 반대인 두 합','대표합 네 개의 곱','비에타 정리','근의 제곱근','서로 다른 일곱 합','실수축','허수축'],
    ['Opposite signed sums','Product of four representative sums','Vieta’s formulas','Square roots of the roots','Seven distinct sums','Real','Imaginary'],
    ['互为相反数的和','四个代表式相乘','韦达定理','各根的平方根','七个不同的和','实轴','虚轴']
  ];
  function signedRoots(step,t,locale){
    const [opposites,product,vieta,roots,values,real,imaginary]=rootLabels[locale];
    if(step===1){
      const pairs=[['+ + +','− − −'],['− + +','+ − −'],['+ − +','− + −'],['+ + −','− − +']];
      const grid=pairs.map(([left,right],i)=>cell(150,53+i*36,100,36,left)+cell(250,53+i*36,100,36,right)).join('');
      return mark('roots-opposite-pairs',note(250,32,opposites)+grid+formula(250,224,['7 ⇒ 0'],t,26));
    }
    if(step===2){
      return mark('roots-representative-product',note(250,35,product)+
        formula(250,78,['(s₁+s₂+s₃)(−s₁+s₂+s₃)'],part(t,0,.34),22)+
        formula(250,123,['× (s₁−s₂+s₃)(s₁+s₂−s₃)'],part(t,.27,.65),22)+
        formula(250,205,['= 4e₂ − e₁² = 0'],part(t,.64,1),25));
    }
    if(step===3){
      return mark('roots-vieta-candidates',note(250,33,vieta)+
        formula(250,75,['e₁ = ',['n','6'],'     e₂ = n−11'],part(t,0,.42),23)+
        formula(250,146,['n² − 144n + 1584 = 0'],part(t,.32,.71),23)+
        formula(250,216,['(n−12)(n−132) = 0'],part(t,.64,1),25));
    }
    if(step===4){
      const entries=[['16','4'],['3 + 4i','2 + i'],['3 − 4i','2 − i']];
      return mark('roots-square-roots',note(250,30,roots)+
        formula(250,66,['(x−16)(x²−6x+25)'],part(t,0,.42),22)+
        entries.map(([root,square],i)=>cell(67+i*122,93,122,41,root)+cell(67+i*122,134,122,41,square,true)).join('')+
        formula(250,221,['4 − (2+i) − (2−i) = 0'],part(t,.5,1),23));
    }
    const origin=[250,130], location=(x,y)=>[origin[0]+20*x,origin[1]-25*y];
    const points=[[-8,0,'−8',0,20],[8,0,'8',0,20],[0,0,'0',10,20],
      [-4,2,'−4+2i',0,-9],[4,2,'4+2i',0,-9],[-4,-2,'−4−2i',0,19],[4,-2,'4−2i',0,19]];
    return mark('roots-complex-plane',note(250,30,values)+segment([64,130],[437,130])+segment([250,47],[250,219])+
      text(449,120,real,{size:14})+text(281,55,imaginary,{size:14})+
      points.map(([x,y,label,dx,dy],i)=>{
        const [px,py]=location(x,y);
        return part(t,i*.09,i*.09+.27)>.25?dot(px,py,4,{fill:C.teal})+text(px+dx,py+dy,label,{size:16}):'';
      }).join('')+formula(250,240,['n = 132'],part(t,.7,1),23));
  }

  const sphereLabels=[
    ['마주 보는 두 모서리','꼭짓점의 좌표','꼭짓점까지 같은 거리','두 면까지 같은 거리','두 구의 중심 거리'],
    ['Opposite edges','Vertex coordinates','Equal distances to vertices','Equal distances to two faces','Distance between the centres'],
    ['两条对棱','顶点坐标','到顶点的距离相等','到两面的距离相等','两球心之间的距离']
  ];
  const solidPoint=(x,y,z)=>[142+7*x+5*y,207+2*x-2.7*y-10*z];
  const solidVertices=[[-5,0,12],[5,0,12],[0,-9,0],[0,9,0]].map(point=>solidPoint(...point));
  const [solidA,solidB,solidC,solidD]=solidVertices;
  const circumcentre=solidPoint(0,0,11/3), insphere=solidPoint(0,0,117/16);
  const faceU=solidPoint(0,-9/4,9), faceV=solidPoint(-135/52,0,81/13);
  const faceFill=(points,fill)=>'<polygon points="'+points.map(point=>point.join(',')).join(' ')+'" fill="'+fill+'"/>';
  function tetrahedron(){
    return [[solidA,solidB],[solidA,solidC],[solidA,solidD],[solidB,solidC],[solidB,solidD],[solidC,solidD]].map(([a,b])=>segment(a,b)).join('')+
      solidVertices.map(([x,y],i)=>dot(x,y,2.5)+text(x+(i%2?11:-11),y+(i<2?-9:13),'ABCD'[i],{size:16})).join('');
  }
  function spheres(step,t,locale){
    const [opposite,coordinates,vertices,faces,distance]=sphereLabels[locale];
    const axis=line(...solidPoint(0,0,-1),...solidPoint(0,0,15),{color:C.blue,width:1.6,dash:'5 4'});
    if(step===1){
      return mark('sphere-opposite-edges',tetrahedron()+stroke(solidA,solidB,C.teal,part(t,0,.55))+
        stroke(solidC,solidD,C.blue,part(t,.35,.9))+note(351,58,opposite)+formula(351,113,['AB = 10'],part(t,0,.57),24)+
        formula(351,163,['CD = 18'],part(t,.44,1),24));
    }
    if(step===2){
      const points=['A (−5,0,12)','B (5,0,12)','C (0,−9,0)','D (0,9,0)'];
      return mark('sphere-symmetric-coordinates',axis+tetrahedron()+note(351,42,coordinates)+
        points.map((label,i)=>text(351,75+29*i,label,{size:18})).join('')+
        formula(351,214,['AC² = 25 + 81 + 144'],t,19));
    }
    const markedCentre=(point,label,color,side)=>dot(...point,3.4,{fill:color})+
      text(point[0]+side,point[1]+5,label,{size:16,color});
    if(step===3){
      return mark('sphere-vertex-distances',axis+tetrahedron()+markedCentre(circumcentre,'S',C.teal,10)+
        stroke(circumcentre,solidA,C.teal,part(t,0,.56))+stroke(circumcentre,solidC,C.teal,part(t,0,.56))+
        note(350,53,vertices)+formula(350,110,['25 + (12−s)² = 81 + s²'],part(t,.2,.69),19)+
        formula(350,189,['s = ',['11','3']],part(t,.63,1),25));
    }
    if(step===4){
      return mark('sphere-face-distances',faceFill([solidA,solidB,solidC],C.light)+faceFill([solidA,solidC,solidD],'#dbe8fa')+axis+tetrahedron()+
        stroke(insphere,faceU,C.teal,part(t,0,.58))+stroke(insphere,faceV,C.blue,part(t,0,.58))+
        markedCentre(insphere,'R',C.ink,11)+dot(...faceU,3,{fill:C.teal})+dot(...faceV,3,{fill:C.blue})+
        note(352,40,faces)+text(354,72,'ABC: 4y−3z+36 = 0',{size:16,color:C.teal})+
        text(354,101,'ACD: 12x+5z = 0',{size:16,color:C.blue})+
        formula(353,149,[['36−3t','5'],' = ',['5t','13']],part(t,.31,.78),21)+
        formula(353,210,['t = ',['117','16']],part(t,.68,1),24));
    }
    return mark('sphere-centre-distance',axis+tetrahedron()+markedCentre(circumcentre,'S',C.blue,11)+
      markedCentre(insphere,'R',C.teal,11)+stroke(circumcentre,insphere,C.teal,part(t,0,.58))+
      note(355,52,distance)+formula(355,111,['RS = ',['117','16'],' − ',['11','3'],' = ',['175','48']],part(t,.2,.69),20)+
      formula(355,195,['175 + 48 = 223'],part(t,.66,1),24));
  }

  const orderedLabels=[
    ['빼는 짝수 항','앞부분 합이 홀수','앞부분 합이 짝수','절반으로 나눠 배치하기','홀수 항'],
    ['Even term subtracted','Odd prefix sum','Even prefix sum','Halve the even terms','Odd terms'],
    ['被减去的偶数项','前缀和为奇数','前缀和为偶数','偶数项减半后分配','奇数项']
  ];
  function orderedCompositions(step,t,locale){
    const [subtracted,odd,even,halve,choices]=orderedLabels[locale];
    if(step===1){
      const terms=['+1','−6','+5'];
      return mark('composition-subtraction',note(250,42,subtracted)+
        terms.map((value,i)=>cell(109+i*94,70,94,43,value,i===1)).join('')+
        formula(250,157,['1 − 6 + 5 = 0'],part(t,0,.57),24)+
        formula(250,218,['12 − 2 × 6 = 0'],part(t,.49,1),24));
    }
    if(step===2){
      const parity=[even,odd,even,odd,even];
      const table=parity.map((_,i)=>cell(35+i*86,86,86,46,i%2?'−E':' + E',i%2===1)).join('');
      return mark('composition-parity-gaps',note(145,40,odd)+note(365,40,even)+
        text(145,61,'−E',{color:C.teal,size:16})+text(365,61,'+E',{size:16})+
        table+[1,2,3,4].map((n,i)=>text(121+i*86,164,'a'+['₁','₂','₃','₄'][n-1],{size:18})).join('')+
        formula(141,218,['Σ E = 6'],part(t,0,.61),23)+formula(359,218,['Σ E = 6 − A'],part(t,.4,1),23));
    }
    if(step===3){
      const kinds=['3','2 + 1','1 + 1 + 1'], contributions=['3 × 4','6 × 2','1'];
      return mark('composition-fill-counts',note(250,32,halve)+kinds.map((kind,i)=>
        cell(67+i*122,52,122,36,kind)+cell(67+i*122,88,122,37,contributions[i],true)).join('')+
        formula(250,168,['f₃(3) = 12 + 12 + 1 = 25'],part(t,0,.61),22)+
        formula(250,216,['f₁(3) = 4     f₂(3) = 12'],part(t,.53,1),21));
    }
    const rows=[['m','A',choices,'fₘ(3)','fₘ₊₁(t)','N'],['1','2','1','4','5','20'],
      ['1','4','2','4','2','16'],['1','6','3','4','1','12'],['2','4','1','12','3','36'],
      ['2','6','4','12','1','48'],['3','6','1','25','1','25']];
    const widths=[38,38,117,63,134,58];
    let grid='';
    rows.forEach((row,i)=>{
      let x=26;
      row.forEach((value,j)=>{
        const w=widths[j];
        grid+=cell(x,14+i*27,w,27,value,step===5&&j===5&&i>0);
        x+=w;
      });
    });
    return step===4?mark('composition-six-cases',grid+
      formula(127,230,['t = ',['6−A','2']],part(t,0,.55),18)+
      formula(350,233,['f₂(2) = 2 + 1 + 2 = 5'],part(t,.47,1),19)):
      mark('composition-total',grid+formula(250,233,['20 + 16 + 12 + 36 + 48 + 25 = 157'],t,20));
  }

  const fanoLabels=[
    ['곱에 들어가는 세 위치','0의 개수','가능한 배치','0인 세 위치가 한 줄','두 줄의 교점','세 변으로 이어진 경로','음수인 곱'],
    ['Positions in each product','Number of zeros','Valid arrangements','Three zeros on one line','Intersection of the two lines','Path of three edges','Negative products'],
    ['每个乘积中的三个位置','零的个数','符合条件的排法','三个零在同一条线上','两条线的交点','三条边组成的路径','负乘积']
  ];
  const fanoTriples=Array.from({length:7},(_,i)=>[i,(i+1)%7,(i+3)%7]);
  const fanoBase=29+88*Math.sqrt(3);
  const fa=[120,29],fb=[32,fanoBase],fc=[208,fanoBase], midpointOf=(a,b)=>a.map((n,i)=>(n+b[i])/2);
  const fm=[120,(fa[1]+2*fb[1])/3], fanoPositions=[fa,fb,fc,midpointOf(fa,fb),midpointOf(fb,fc),fm,midpointOf(fa,fc)];
  const fanoEnds=[[0,1],[1,2],[2,3],null,[0,4],[1,6],[0,2]];
  function fanoFigure(zeros,active,negative=[]){
    const circleRadius=Math.hypot(fm[0]-fanoPositions[3][0],fm[1]-fanoPositions[3][1]);
    const activeColor=(i)=>active.includes(i)?C.teal:C.line;
    const outline=fanoEnds.map((edge,i)=>edge?segment(...edge.map(j=>fanoPositions[j]),activeColor(i),active.includes(i)?2.5:1.25):
      '<circle cx="'+fm[0]+'" cy="'+fm[1]+'" r="'+circleRadius+'" fill="none" stroke="'+activeColor(i)+
      '" stroke-width="'+(active.includes(i)?2.5:1.25)+'"/>').join('');
    return outline+fanoPositions.map(([x,y],i)=>{
      const blocked=zeros.includes(i), minus=negative.includes(i);
      return dot(x,y,10,{fill:blocked?C.blue:minus?C.light:C.paper,stroke:blocked?C.blue:C.ink,width:1.2})+
        text(x,y+5,blocked?'0':String(i+1),{size:14,color:blocked?C.paper:C.ink})+
        (minus?text(x+13,y-9,'−',{size:15,color:C.teal}):'');
    }).join('');
  }
  function fanoCounts(zeroLabel,validLabel,counts){
    const side=105,w=92;
    return counts.map(([k,n],i)=>cell(side,41+26*i,w,26,String(k))+cell(side+w,41+26*i,w,26,String(n),true)).join('')+
      text(side+w/2,31,zeroLabel,{size:14})+text(side+1.5*w,31,validLabel,{size:14});
  }
  function fanoCounting(step,t,locale){
    const [triples,zeros,valid,same,intersection,path,negative]=fanoLabels[locale];
    if(step===1){
      return mark('fano-product-triples',fanoFigure([], [0])+note(355,58,triples)+
        formula(355,117,['a₁ · a₂ · a₄'],part(t,0,.57),25)+
        formula(355,183,['1 → 1   2 → −1   3 → 0'],part(t,.46,1),20));
    }
    if(step===2){
      return mark('fano-sparse-cases',fanoCounts(zeros,valid,[[7,1],[6,0],[5,42],[4,56]])+
        formula(376,108,['21 × 2 = 42'],part(t,0,.57),20)+
        formula(373,172,['(35−7) × 2 = 56'],part(t,.46,1),20));
    }
    if(step===3){
      return mark('fano-aligned-zeros',fanoFigure([0,1,3],[0])+note(358,61,same)+
        formula(358,114,['k = 3'],part(t,0,.53),25)+
        formula(358,178,['7 × 6 = 42'],part(t,.36,1),24));
    }
    if(step===4){
      return mark('fano-two-lines',fanoFigure([0,1],[2,3],[5])+note(354,57,intersection)+
        formula(354,109,['k = 2    (+1) + (−1) = 0'],part(t,0,.57),20)+
        formula(354,176,['21 × 4 × 2 = 168'],part(t,.46,1),23));
    }
    if(step===5){
      const graph=[[300,61],[417,61],[417,164],[300,164]],pairs=[[0,1],[1,2],[2,3],[0,2],[0,3],[1,3]];
      const edges=pairs.map(([a,b],i)=>i<3?stroke(graph[a],graph[b],C.teal,part(t,0,.67)):
        segment(graph[a],graph[b])).join('');
      const selectedPositions=[[3,359,61],[4,417,112],[7,359,164]];
      const positionTags=selectedPositions.map(([n,x,y])=>rect(x-9,y-9,18,18,{fill:C.light,stroke:C.teal,rx:2})+
        text(x,y+5,n,{size:13,color:C.teal})).join('');
      const degree=[1,2,2,1].map((n,i)=>dot(...graph[i],12,{fill:C.paper,stroke:C.ink})+
        text(graph[i][0],graph[i][1]+5,n,{size:16})).join('');
      return mark('fano-intersection-path',fanoFigure([0],[1,2,3,5],[2,3,6])+note(359,28,path)+edges+positionTags+degree+
        formula(355,203,['−1 + 1 + 1 − 1 = 0'],part(t,.44,.79),19)+
        formula(355,236,['7 × 12 = 84'],part(t,.7,1),21));
    }
    if(step===6){
      const minus=[0,1],active=fanoTriples.map((indices,i)=>indices.filter(n=>minus.includes(n)).length===1?i:-1).filter(i=>i>=0);
      return mark('fano-no-zero-case',fanoFigure([],active,minus)+note(355,56,negative)+
        formula(355,103,['3 + 3 − 2 = 4'],part(t,0,.46),22)+
        formula(355,153,['7 − 4 = 3'],part(t,.37,.75),22)+
        formula(355,208,['7 − 2r ≢ 0 (mod 3)'],part(t,.67,1),19));
    }
    const values=[1,0,42,56,42,168,84,0];
    return mark('fano-total',note(250,36,valid)+Array.from({length:8},(_,i)=>
      cell(38+i*53,60,53,35,String(7-i))+cell(38+i*53,95,53,39,String(values[i]),true)).join('')+
      formula(250,198,['1 + 42 + 56 + 42 + 168 + 84 = 393'],t,20));
  }

  for(const [renderer,steps] of [[arithmeticSequence,4],[signedRoots,5],[spheres,5],[orderedCompositions,5],[fanoCounting,7]]){
    renderer.viewBox='0 0 500 256';
    renderer.stepCount=steps;
  }
  spheres.base=tetrahedron;

  coordinates.viewBox=numerals.viewBox=selections.viewBox='0 0 500 256';
  coordinates.stepCount=4;
  coordinates.base=axesABED;
  numerals.stepCount=5;
  tangency.stepCount=4;
  tangency.viewBox='0 0 500 268';
  tangency.base=tangentBase;
  probability.stepCount=4;
  series.stepCount=4;
  probability.viewBox=series.viewBox='0 0 500 257';
  selections.stepCount=4;
  incircle.viewBox=tangentSecants.viewBox='0 0 500 256';
  incircle.stepCount=5;
  incircle.base=isoscelesBase;
  tangentSecants.stepCount=4;
  tangentSecants.base=bisectorBase;
  cousins.viewBox='0 0 500 256';
  cousins.stepCount=4;
  window.GFIELDProcessAIMEII2026=Object.freeze({1:arithmeticSequence,2:paths,3:coordinates,4:numerals,5:selections,6:tangency,7:probability,8:incircle,9:series,10:tangentSecants,11:signedRoots,12:spheres,13:cousins,14:orderedCompositions,15:fanoCounting});
})();
