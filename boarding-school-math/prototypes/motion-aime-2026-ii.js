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
  window.GFIELDProcessAIMEII2026=Object.freeze({2:paths,3:coordinates,4:numerals,5:selections,6:tangency,7:probability,9:series});
})();
