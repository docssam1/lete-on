(() => {
  'use strict';
  const { C, text, line, rect, dot, mix, part, group } = window.GFIELDProcessInk;
  const { write } = window.GFIELDInk2023;
  const label = (x,y,value) => text(x,y,value,{size:17,color:C.muted});
  const equation = (x,y,input,t,size=22) => write(x,y,input,t,{size,color:C.teal});
  const mark = (name,body) => group(body,'data-mark="'+name+'"');
  const segment = (a,b,color=C.line,width=1.5) => line(...a,...b,{color,width});
  const pointOn = (a,b,t) => [mix(a[0],b[0],t),mix(a[1],b[1],t)];
  const drawLine = (a,b,color,t) => segment(a,pointOn(a,b,t),color,3);
  const cell = (x,y,w,h,value,active=false) =>
    rect(x,y,w,h,{stroke:C.line,fill:active?C.light:C.paper})+
    text(x+w/2,y+h/2+5,value,{size:16,color:active?C.teal:C.ink});

  const travelLabels = [
    ['패트릭','타냐','호세','속력','이동 시간','같은 거리','시간'],
    ['Patrick','Tanya','José','Speed','Travel time','Same distance','Time'],
    ['帕特里克','塔尼娅','何塞','速度','用时','相同的路程','时间']
  ];
  const rateColors=[C.teal,C.blue,C.gold];
  function travel(step,t,locale){
    const [patrick,tanya,jose,speed,time,distance,timeAxis]=travelLabels[locale];
    if(step===1){
      return mark('travel-rates-times',[[speed,time],['v','T'],['v + 2','T − 1'],['v + 9','T − 2']].map((row,i)=>{
        const y=48+i*38;
        return cell(55,y,130,38,[distance,patrick,tanya,jose][i],i>0)+
          row.map((value,j)=>cell(185+j*130,y,130,38,value)).join('');
      }).join('')+equation(250,228,['vT = (v+2)(T−1) = (v+9)(T−2)'],t,20));
    }
    if(step===2){
      return mark('travel-linear-system',equation(250,60,['v = 2T − 2'],part(t,0,.35),24)+
        equation(250,106,['2v = 9T − 18'],part(t,.25,.58),24)+
        equation(250,156,['4T − 4 = 9T − 18'],part(t,.49,.82),24)+
        equation(250,214,['T = ',['14','5'],'     v = ',['18','5']],part(t,.72,1),22));
    }
    const finish=[256,44],starts=[[32,192],[112,192],[192,192]];
    const chart=segment([32,192],[277,192])+segment([32,192],[32,33])+
      label(246,220,timeAxis)+label(102,32,distance)+
      starts.map((p,i)=>drawLine(p,finish,rateColors[i],part(t,0,.6))+
        dot(...p,3,{fill:rateColors[i]})+text(p[0],212,String(i),{size:15})).join('')+
      dot(...finish,3,{fill:C.ink});
    return mark('travel-common-finish',chart+
      equation(382,87,['D = ',['18','5'],' × ',['14','5']],part(t,.18,.68),23)+
      equation(382,145,['D = ',['252','25']],part(t,.54,.87),22)+
      equation(382,208,['252 + 25 = 277'],part(t,.75,1),22));
  }

  const digitLabels = [
    ['가운데 자리','왼쪽 자릿수의 합','자릿수를 나누는 경계','경우의 수'],
    ['Middle digit','Left-half digit sum','Breaks between digits','Number of cases'],
    ['中间数字','左半边数字之和','划分数位','情况数']
  ];
  function palindrome(step,t,locale){
    const [centre,left,breaks,count]=digitLabels[locale];
    if(step===1){
      const digits=[2,1,7,1,2];
      const boxes=digits.map((d,i)=>cell(80+i*68,85,68,50,String(d),i===2)).join('');
      const mirror=(a,b,y,color)=>segment([a,83],[a,y],color)+segment([a,y],[b,y],color)+segment([b,y],[b,83],color);
      return mark('palindrome-mirrored-pairs',boxes+mirror(114,386,39,C.blue)+mirror(182,318,61,C.teal)+
        label(250,165,centre)+equation(250,221,['13 = 2 × (2 + 1) + 7'],t,24));
    }
    if(step===2){
      const blocks=[4,3,2,1].map((n,i)=>cell(122+i*64,68,64,45,'1')).join('');
      const gaps=[186,250,314].map(x=>line(x,59,x,123,{color:C.blue,width:2,dash:'4 4'})).join('');
      return mark('palindrome-split-units',label(250,33,breaks)+blocks+gaps+
        equation(250,153,['s = ',['13 − m','2']],part(t,0,.58),23)+
        equation(250,218,['s = 4  ⇒  2³ = 8'],part(t,.53,1),23));
    }
    const data=[[centre,left,count],['1','6','32'],['3','5','16'],['5','4','8'],['7','3','4'],['9','2','2']];
    return mark('palindrome-composition-total',data.map((row,i)=>row.map((value,j)=>
      cell(39+141*j,34+28*i,141,28,value,i>0&&j===2)).join('')).join('')+
      equation(250,232,['32 + 16 + 8 + 4 + 2 = 62'],t,24));
  }

  const hemisphereLabels = [
    ['반구의 단면','중심까지의 거리','위에서 본 원판','넓이의 비'],
    ['Vertical cross section','Distance between centres','Disk seen from above','Ratio of areas'],
    ['竖直截面','两球心的距离','俯视圆盘','面积之比']
  ];
  const sphereScale=.55, sectionO=[127,197], sectionP=[127+sphereScale*Math.sqrt(23200),197];
  const sectionS=[sectionP[0],197-42*sphereScale];
  const outlineRadius=200*sphereScale;
  const circle=(centre,r,edge=C.line,fill='none')=>'<circle cx="'+centre[0]+'" cy="'+centre[1]+'" r="'+r+'" stroke="'+edge+'" stroke-width="1.8" fill="'+fill+'"/>';
  function section(){
    const a=[sectionO[0]-outlineRadius,sectionO[1]], b=[sectionO[0]+outlineRadius,sectionO[1]];
    return '<path d="M'+a.join(' ')+' A'+outlineRadius+' '+outlineRadius+' 0 0 1 '+b.join(' ')+'" fill="none" stroke="'+C.line+'" stroke-width="2"/>'+
      segment(a,b)+circle(sectionS,42*sphereScale,C.teal)+
      dot(...sectionS,3)+dot(...sectionP,3)+dot(...sectionO,3)+
      text(sectionS[0]+9,sectionS[1]-8,'S',{size:15})+text(sectionO[0],219,'O',{size:15})+
      text(sectionP[0],219,'P',{size:15});
  }
  function hemisphere(step,t,locale){
    const [sectionLabel,distance,top,ratio]=hemisphereLabels[locale];
    if(step===1){
      return mark('hemisphere-section',section()+drawLine(sectionO,sectionS,C.teal,part(t,0,.55))+
        drawLine(sectionS,sectionP,C.blue,part(t,.3,.72))+label(366,41,sectionLabel)+
        label(366,78,distance)+equation(363,122,['OS ≤ 200 − 42'],part(t,.47,.78),21)+
        equation(363,175,['OS ≤ 158'],part(t,.72,1),23));
    }
    if(step===2){
      return mark('hemisphere-radius-bound',section()+segment(sectionO,sectionS,C.teal,3)+
        segment(sectionS,sectionP,C.blue,3)+text(170,188,'d',{size:17})+
        equation(362,65,['d² + 42² ≤ 158²'],part(t,0,.44),21)+
        equation(362,123,['d² ≤ (158−42)(158+42)'],part(t,.33,.8),17)+
        equation(362,186,['d² ≤ 23 200'],part(t,.68,1),22));
    }
    const topCentre=[135,134];
    return mark('hemisphere-area-ratio',label(135,27,top)+circle(topCentre,86)+
      circle(topCentre,86*Math.sqrt(29/50),C.teal,C.light)+dot(...topCentre,3)+
      label(356,48,ratio)+equation(356,100,[['23 200','40 000'],' = ',['29','50']],part(t,.1,.64),23)+
      equation(356,181,['29 + 50 = 79'],part(t,.6,1),23));
  }

  const factorLabels=[
    ['1을 더해 인수분해','서로 다른 두 인수','소수','소수의 제곱','조건을 만족하는 수'],
    ['Add one and factor','Two unequal factors','Primes','Prime squares','Numbers that work'],
    ['加一后因式分解','两个不同的因数','质数','质数的平方','满足条件的数']
  ];
  const isPrime=n=>n>=2&&Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).every(d=>n%d);
  function factorPairs(step,t,locale){
    const [factor,distinct,prime,square,works]=factorLabels[locale];
    if(step===1){
      return mark('factors-add-one',label(250,42,factor)+equation(250,105,['n = a+b+ab'],part(t,0,.53),23)+
        equation(250,181,['n+1 = (a+1)(b+1)'],part(t,.43,1),25));
    }
    if(step===2){
      return mark('factors-distinct-pairs',label(250,33,distinct)+
        [11,9,12].map((n,i)=>cell(53+132*i,58,132,38,String(n))+
          cell(53+132*i,96,132,42,['1 × 11','3 × 3','3 × 4'][i],i===2)).join('')+
        equation(250,210,['M = p × (M ÷ p)     M ÷ p > p'],t,21));
    }
    const grid=Array.from({length:100},(_,i)=>{
      const n=i+2,x=30+24*(i%10),y=23+21*Math.floor(i/10);
      const color=isPrime(n)?'#dbe8fa':Number.isInteger(Math.sqrt(n))&&isPrime(Math.sqrt(n))?C.light:C.paper;
      return rect(x,y,24,21,{stroke:C.line,fill:color})+text(x+12,y+15,n,{size:12.5});
    }).join('');
    return mark('factors-sieve-count',grid+rect(297,45,17,15,{fill:'#dbe8fa',stroke:C.line})+
      text(323,58,prime+' · 26',{anchor:'start',size:16})+
      rect(297,79,17,15,{fill:C.light,stroke:C.line})+text(323,92,square+' · 4',{anchor:'start',size:16})+
      label(380,145,works)+equation(380,192,['100−26−4 = 70'],t,21));
  }

  const rotationLabels=[
    ['B를 중심으로 반시계 방향','A′를 중심으로 시계 방향','두 점 사이의 거리','코사인의 값'],
    ['Counterclockwise about B','Clockwise about A′','Distance between points','Value of the cosine'],
    ['绕 B 逆时针旋转','绕 A′ 顺时针旋转','两点之间的距离','余弦的值']
  ];
  const turnTheta=Math.acos(29/36), radius=95, turnB=[73,185], turnA=[73+radius,185];
  const polar=(point,theta)=>[point[0]+radius*Math.cos(theta),point[1]-radius*Math.sin(theta)];
  const turnedA=polar(turnB,turnTheta), turnedB=polar(turnedA,Math.PI);
  function rotation(step,t,locale){
    const [first,second,distance,cosine]=rotationLabels[locale];
    const name=(p,s,dx,dy)=>dot(...p,3)+text(p[0]+dx,p[1]+dy,s,{size:17});
    let platform=segment(turnB,turnA)+name(turnB,'B',-9,17)+name(turnA,'A',9,17);
    if(step===1){
      const rotating=polar(turnB,turnTheta*t);
      return mark('rotate-about-b',platform+segment(turnB,rotating,C.teal,2.8)+name(rotating,'A′',12,-9)+
        label(355,62,first)+equation(355,153,['A′ = (cos θ, sin θ)'],t,23));
    }
    platform+=segment(turnB,turnedA,C.teal)+name(turnedA,'A′',13,-9);
    if(step===2){
      const rotating=polar(turnedA,Math.PI+turnTheta*(1-t));
      return mark('rotate-about-a-prime',platform+segment(turnedA,rotating,C.blue,2.8)+name(rotating,'B′',-14,-9)+
        label(355,62,second)+equation(355,153,['B′ = (cos θ−1, sin θ)'],t,22));
    }
    platform+=segment(turnedA,turnedB,C.blue)+name(turnedB,'B′',-14,-9)+drawLine(turnA,turnedB,C.teal,part(t,0,.65));
    if(step===3){
      return mark('rotate-distance-squared',platform+label(355,51,distance)+
        equation(355,105,['AB′² = (cos θ−2)² + sin²θ'],part(t,.1,.58),20)+
        equation(355,178,['AB′² = 5 − 4 cos θ'],part(t,.55,1),23));
    }
    return mark('rotate-cosine',platform+label(355,51,cosine)+
      equation(355,99,['5 − 4 cos θ = ',['16','9']],part(t,0,.54),21)+
      equation(355,156,['cos θ = ',['29','36']],part(t,.42,.76),21)+
      equation(355,220,['29 + 36 = 65'],part(t,.67,1),23));
  }

  const powerLabels=[
    ['밑을 2026으로 하는 로그','대칭축과 두 근','약수를 만드는 지수'],
    ['Logarithm to base 2026','Two roots and the axis','Exponents of a divisor'],
    ['以 2026 为底的对数','对称轴与两个根','因数的指数']
  ];
  function solutionProduct(step,t,locale){
    const [logName,axisName,exponents]=powerLabels[locale];
    const factor='20 log₂₀₂₆ 26';
    if(step===1){
      return mark('power-log-quadratic',label(250,34,logName)+
        equation(250,77,['t = log₂₀₂₆ x'],part(t,0,.36),24)+
        equation(250,138,[['t²','20'],' = log₂₀₂₆ 26 + t'],part(t,.31,.73),23)+
        equation(250,214,['t² − 20t − '+factor+' = 0'],part(t,.66,1),22));
    }
    if(step===2){
      const map=(u,v)=>[48+13*(u+2),126-0.65*v];
      const constant=20*Math.log(26)/Math.log(2026);
      const rootDistance=Math.sqrt(100+constant);
      const model=u=>map(u,u*u-20*u-constant);
      const points=Array.from({length:97},(_,i)=>model(-2+i/4));
      const trace=points.slice(1).map((p,i)=>segment(points[i],p,C.teal,1.8)).join('');
      return mark('power-root-sum',label(201,32,axisName)+segment([35,126],[380,126])+trace+
        line(...map(10,139),...map(10,-135),{color:C.blue,dash:'4 4'})+
        [-1,1].map((sign,i)=>{
          const pos=map(10+sign*rootDistance,0);
          return dot(...pos,4,{fill:C.teal})+text(pos[0],pos[1]+19,i?'t₂':'t₁',{size:16});
        }).join('')+equation(250,229,['t₁ + t₂ = 20     P = 2026²⁰'],t,23));
    }
    return mark('power-divisor-exponents',label(250,43,exponents)+
      equation(250,88,['2026 = 2 × 1013'],part(t,0,.45),24)+
      cell(87,109,163,43,'2⁰, …, 2²⁰',true)+cell(250,109,163,43,'1013⁰, …, 1013²⁰',true)+
      equation(250,216,['21 × 21 = 441'],part(t,.54,1),25));
  }

  const cycleLabels=[
    ['한 번씩 대응시키기','6번 적용한 뒤 제자리','제외하는 순환','가능한 순열'],
    ['A bijection','Back after six applications','Cycles to exclude','Valid permutations'],
    ['一一对应','应用六次后回到原处','排除的循环','符合条件的排列']
  ];
  function cycle(x,y,count,active=false){
    const color=active?C.teal:C.line;
    const positions=Array.from({length:count},(_,i)=>{
      const angle=-Math.PI/2+i*2*Math.PI/count;
      return [x+32*Math.cos(angle),y+32*Math.sin(angle)];
    });
    return positions.map((p,i)=>{
      const q=positions[(i+1)%count];
      return segment(p,q,color,1.8);
    }).join('')+positions.map((p,i)=>dot(...p,9,{fill:active?C.light:C.paper,stroke:color})+
      text(p[0],p[1]+4,i+1,{size:12})).join('');
  }
  function permutations(step,t,locale){
    const [bijection,returned,exclude,valid]=cycleLabels[locale];
    if(step===1){
      return mark('permutation-bijection',label(250,42,bijection)+
        [1,2,3,4,5,6].map((n,i)=>cell(55+65*i,65,65,44,String(n))+
          cell(55+65*i,109,65,44,String([2,3,1,5,6,4][i]),true)).join('')+
        equation(250,214,['π⁶(a) = a'],t,25));
    }
    if(step===2){
      return mark('permutation-cycle-lengths',label(250,34,returned)+cycle(145,106,3,true)+cycle(355,106,4)+
        equation(145,175,['6 ÷ 3 = 2'],part(t,0,.54),22)+
        equation(355,175,['6 ≡ 2 (mod 4)'],part(t,.29,.8),20)+
        equation(250,229,['1, 2, 3, 6'],part(t,.71,1),23));
    }
    if(step===3){
      const types=['4+1+1','4+2','5+1'], values=[['720','4 × 2!'],['720','4 × 2'],['720','5']];
      return mark('permutation-excluded-types',label(250,36,exclude)+types.map((type,i)=>
        cell(70+i*120,63,120,41,type)+equation(130+i*120,139,[values[i]],part(t,i*.13,.66+i*.13),22)+
        text(130+i*120,197,['90','90','144'][i],{size:22})).join(''));
    }
    return mark('permutation-valid-total',label(250,61,valid)+equation(250,152,['720 − (90 + 90 + 144) = 396'],t,24));
  }

  const residuesLabels=[
    ['소인수와 나머지','지수의 홀짝','나머지가 5인 경우','끝 세 자리'],
    ['Prime factors and residues','Exponent parities','Remainder 5','Last three digits'],
    ['质因数与余数','指数的奇偶性','余数为 5 的情况','末三位']
  ];
  const residuePatterns=Array.from({length:8},(_,i)=>{
    const a=i>>2,b=(i>>1)&1,d=i&1;
    return [a,b,d,((7**a)*(11**b)*(5**d))%12];
  });
  function divisorRemainders(step,t,locale){
    const [prime,parities,valid,last]=residuesLabels[locale];
    if(step===1){
      return mark('residue-factorization',label(250,35,prime)+
        equation(250,81,['17017 = 7 × 11 × 13 × 17'],part(t,0,.59),23)+
        [[7,11,13,17],[7,11,1,5]].map((row,i)=>row.map((n,j)=>
          cell(54+j*98,108+i*40,98,40,String(n),i===1)).join('')).join('')+
        equation(250,224,['7² ≡ 11² ≡ 5² ≡ 1 (mod 12)'],part(t,.51,1),20));
    }
    if(step===2){
      return mark('residue-parity-table',label(250,27,parities)+
        ['a','b','d','mod 12'].map((name,i)=>cell(106+i*72,43,72,22,name)).join('')+
        residuePatterns.map((row,i)=>row.map((n,j)=>cell(106+j*72,65+i*20,72,20,String(n),row[3]===5)).join('')).join(''));
    }
    if(step===3){
      return mark('residue-exponent-choices',label(250,49,valid)+
        equation(250,109,['2 × 9 × 9 × 9 × 18'],part(t,0,.59),24)+
        equation(250,199,['N = 26 244'],part(t,.57,1),26));
    }
    return mark('residue-last-digits',label(250,52,last)+equation(250,154,['26 244 ≡ 244 (mod 1000)'],t,24));
  }

  const stickerLabels=[
    ['가려지면 안 되는 스티커','가능한 주사위 결과','같은 면이 나오는 두 번','조건부확률'],
    ['Stickers that must stay visible','Possible roll sequences','Two rolls of the same face','Conditional probability'],
    ['必须留在最上面的贴纸','可能的掷骰序列','掷出同一面的两次','条件概率']
  ];
  function stickers(step,t,locale){
    const [visible,sequences,repeats,probability]=stickerLabels[locale];
    if(step===1){
      return mark('stickers-visible-even',label(250,39,visible)+
        Array.from({length:6},(_,i)=>cell(52+i*66,73,66,45,String(i+1),(i+1)%2===0)).join('')+
        equation(250,160,['f₂ ≠ f₃,f₄,f₅,f₆'],part(t,0,.58),22)+
        equation(250,219,['f₄ ≠ f₅,f₆'],part(t,.51,1),22));
    }
    if(step===2){
      return mark('stickers-conditioning',label(250,43,sequences)+
        ['6','6','5','5','4','4'].map((value,i)=>cell(52+i*66,84,66,46,value,i>=2)).join('')+
        equation(250,208,['6 × 6 × 5 × 5 × 4 × 4 = 14 400'],t,21));
    }
    if(step===3){
      let grid=label(155,32,repeats);
      for(let j=1;j<=6;j++){
        grid+=cell(37+j*33,51,33,23,String(j));
        grid+=cell(37,51+j*23,33,23,String(j));
        for(let i=1;i<=6;i++){
          if(i>=j)continue;
          const valid=i%2===1;
          grid+=cell(37+j*33,51+i*23,33,23,valid?'✓':'×',valid);
        }
      }
      return mark('stickers-repeat-pairs',grid+equation(366,100,['9 × 720'],part(t,0,.55),23)+
        equation(366,170,['= 6480'],part(t,.48,1),25));
    }
    return mark('stickers-conditional-probability',label(250,48,probability)+
      equation(250,120,['p = ',['6480','14 400'],' = ',['9','20']],part(t,0,.67),24)+
      equation(250,207,['9 + 20 = 29'],part(t,.58,1),26));
  }

  const orbitLabels=[
    ['삼각형과 외심','두 가지 회전','서로 다른 쪽','꼭짓점의 순서','육각형의 넓이'],
    ['Triangle and circumcentre','Two possible rotations','Opposite sides','Vertex order','Area of the hexagon'],
    ['三角形和外心','两种旋转','直线的两侧','顶点顺序','六边形的面积']
  ];
  const orbitCentre=[7,33/8], orbitSource=[[5,12],[0,0],[14,0]], orbitAngle=-Math.acos(4/5);
  const orbitScreen=([x,y])=>[35+11*x,179-11*y];
  const orbitRotation=(point,angle)=>{
    const [dx,dy]=point.map((n,i)=>n-orbitCentre[i]), c=Math.cos(angle),s=Math.sin(angle);
    return [orbitCentre[0]+c*dx-s*dy,orbitCentre[1]+s*dx+c*dy];
  };
  const orbitA=orbitSource.map(orbitScreen);
  const orbitB=orbitSource.map(p=>orbitScreen(orbitRotation(p,orbitAngle)));
  const orbitOrder=[orbitA[0],orbitB[0],orbitA[2],orbitB[2],orbitA[1],orbitB[1]];
  const orbitShape=(points,color,t=1)=>points.map((p,i)=>
    drawLine(p,points[(i+1)%points.length],color,part(t,i/points.length,(i+1)/points.length))).join('');
  const orbitNames=(points,names,color)=>points.map(([x,y],i)=>dot(x,y,3,{fill:color})+
    text(x+(i===1?-11:9),y+(i===2?15:-9),names[i],{size:16,color})).join('');
  function orbit(step,t,locale){
    const [triangle,rotations,sides,order,area]=orbitLabels[locale];
    let panel=circle(orbitScreen(orbitCentre),11*65/8)+orbitShape(orbitA,C.ink)+orbitNames(orbitA,['A','B','C'],C.ink)+
      dot(...orbitScreen(orbitCentre),3)+text(orbitScreen(orbitCentre)[0]+10,orbitScreen(orbitCentre)[1]-9,'O',{size:16});
    if(step===1){
      return mark('orbit-original-triangle',panel+label(354,42,triangle)+
        text(354,78,'A (5,12)   B (0,0)   C (14,0)',{size:16})+
        equation(354,137,['O = (7, ',['33','8'],')'],part(t,0,.65),20)+
        equation(354,210,['AC → (3, −4)'],part(t,.6,1),23));
    }
    const moving=step===2?orbitSource.map(p=>orbitScreen(orbitRotation(p,orbitAngle*t))):orbitB;
    panel+=orbitShape(moving,C.teal)+orbitNames(moving,['A′','B′','C′'],C.teal);
    if(step===2){
      return mark('orbit-vertical-rotation',panel+label(353,43,rotations)+
        equation(353,100,['(3,−4) → (0,±5)'],part(t,0,.58),23)+
        equation(353,182,['±(',['4','5'],', ',['−3','5'],')'],part(t,.53,1),22));
    }
    if(step===3){
      return mark('orbit-opposite-sides',panel+drawLine(orbitB[1],orbitB[2],C.blue,part(t,0,.63))+
        label(353,46,sides)+text(353,90,'A′   168',{size:18,color:C.teal})+
        equation(353,148,['B   ',['−189','4']],part(t,.15,.66),20)+
        equation(353,217,['168 × (−189÷4) < 0'],part(t,.63,1),20));
    }
    if(step===4){
      return mark('orbit-hexagon-order',panel+orbitShape(orbitOrder,C.teal,t)+
        label(349,54,order)+text(349,109,'A → A′ → C → C′ → B → B′',{size:17})+
        equation(349,188,[['−81','40'],'   ',['2475','8']],part(t,.56,1),23));
    }
    return mark('orbit-hexagon-area',panel+orbitShape(orbitOrder,C.teal)+label(353,49,area)+
      equation(353,111,[['1557','10'],' = 155.7'],part(t,0,.63),24)+
      equation(353,201,['155.7 → 156'],part(t,.57,1),26));
  }


  const gridLabels=[
    ['이웃한 칸의 차','칸마다 이웃 수','중앙값에서 먼 수부터','큰 수와 작은 수 교대로'],
    ['Differences across edges','Neighbours per cell','Largest deviations first','Alternate large and small'],
    ['相邻格的差','每格的邻格数','先放离中点最远的数','大小交错摆放']
  ];
  const cornerDegree=(r,c)=>4-Number(r===0||r===7)-Number(c===0||c===7);
  const optimalValues={2:[31,33],3:[19,35],4:[1,47]};
  const optimum=Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>optimalValues[cornerDegree(r,c)][(r+c)%2]++));
  function cellDegreeSums(step,t,locale){
    const [edges,neighbors,deviations,alternating]=gridLabels[locale];
    const outline=Array.from({length:64},(_,i)=>{
      const r=i>>3,c=i%8,degree=cornerDegree(r,c),first=r===3&&c===3,second=r===3&&c===4;
      const shaded=step>=4?(r+c)%2===0:step>=2?degree===4:first||second;
      const value=step>=4?String(optimum[r][c]):step>=2?String(degree):first?'8':second?'3':'';
      return cell(32+c*24,39+r*24,24,24,value,shaded);
    }).join('');
    if(step===1){
      return mark('grid-edge-signs',outline+label(353,48,edges)+
        equation(353,103,['|8−3| = (+8) + (−3)'],part(t,0,.57),21)+
        equation(353,186,['M = Σ cᵥ aᵥ     Σ cᵥ = 0'],part(t,.52,1),20));
    }
    if(step===2){
      return mark('grid-degrees-bound',outline+label(354,52,neighbors)+
        equation(354,111,['|cᵥ| ≤ deg(v)'],part(t,0,.56),22)+
        equation(354,186,['M ≤ Σ deg(v)|aᵥ−32.5|'],part(t,.46,1),19));
    }
    if(step===3){
      const groupRows=[['4','828'],['3','192'],['2','4']];
      return mark('grid-extreme-allocation',outline+label(354,36,deviations)+
        groupRows.map(([d,total],i)=>cell(274,58+i*41,80,41,d)+cell(354,58+i*41,80,41,total,true)).join('')+
        equation(353,224,['4×828 + 3×192 + 2×4'],t,18));
    }
    return mark('grid-checkerboard-optimum',outline+label(355,51,alternating)+
      equation(355,104,['M = 3896'],part(t,0,.63),24)+equation(355,186,['3896 → 896'],part(t,.55,1),25));
  }

  const planesLabels=[
    ['두 평면에 접하는 구','반지름을 정하는 식','무게중심을 대칭이동','네 번째 구의 반지름'],
    ['A sphere tangent to two planes','Radius as a function of position','Reflect the centroid','Radius of the fourth sphere'],
    ['同时与两平面相切的球','由位置确定半径','把重心作镜像','第四个球的半径']
  ];
  const planPoint=(x,y)=>[51+26*x,213-26*y];
  const tangentA=planPoint(0,0),tangentB=planPoint(6,0),tangentC=planPoint(0,4);
  const centroid=planPoint(2,4/3), reflected=planPoint(42/13,124/39);
  function planeSpheres(step,t,locale){
    const [twoPlanes,functionLabel,reflection,radiusLabel]=planesLabels[locale];
    if(step===1){
      const origin=[65,218], sectionPoint=(u,z)=>[origin[0]+16*u,origin[1]-16*z];
      const upper=u=>(6*Math.sqrt(10)*u+36)/13;
      const first=sectionPoint(0,1), third=sectionPoint(12/Math.sqrt(10),3);
      const frame=segment(sectionPoint(-1,0),sectionPoint(6,0),C.line)+
        segment(sectionPoint(-1,upper(-1)),sectionPoint(6,upper(6)),C.blue)+circle(first,16,C.teal)+circle(third,48,C.teal)+
        dot(...first,3)+dot(...third,3)+text(38,230,'P',{size:16})+text(182,44,'T',{size:16,color:C.blue});
      return mark('planes-two-tangencies',frame+label(356,56,twoPlanes)+
        equation(356,120,['S = P + ρk'],part(t,0,.58),24)+
        equation(356,193,['n · S − c = ρ'],part(t,.47,1),23));
    }
    if(step===2){
      const points=[['A','1'],['B','2'],['C','3']];
      return mark('planes-radius-affine',label(250,38,functionLabel)+
        points.map(([p,r],i)=>cell(85+110*i,63,110,40,p)+cell(85+110*i,103,110,42,r,true)).join('')+
        equation(250,208,['g(x,y) = 1 + ',['x','6'],' + ',['y','2']],t,23));
    }
    const plane=segment(tangentA,tangentB)+segment(tangentB,tangentC,C.ink)+segment(tangentC,tangentA)+
      [tangentA,tangentB,tangentC].map(([x,y],i)=>dot(x,y,3)+text(x+(i===1?10:-10),y+(i===2?-9:15),'ABC'[i],{size:16})).join('')+
      segment(centroid,reflected,C.blue,2)+dot(...centroid,3)+dot(...reflected,3)+
      text(centroid[0]+13,centroid[1]+13,'G',{size:16})+text(reflected[0]+13,reflected[1]-7,'D',{size:16});
    if(step===3){
      return mark('planes-centroid-reflection',plane+label(353,43,reflection)+
        equation(353,94,['BC: 2x + 3y = 12'],part(t,0,.42),22)+
        equation(353,152,['G = (2, ',['4','3'],')'],part(t,.33,.72),21)+
        equation(353,215,['D = (', ['42','13'],', ',['124','39'],')'],part(t,.65,1),20));
    }
    return mark('planes-fourth-radius',plane+label(353,43,radiusLabel)+
      equation(353,105,['g(D) = 1 + ',['21','39'],' + ',['62','39']],part(t,0,.53),19)+
      equation(353,167,['r = ',['122','39']],part(t,.37,.75),23)+
      equation(353,221,['122 + 39 = 161'],part(t,.68,1),22));
  }

  const binomialLabels=[
    ['지수를 502로 나눈 나머지','503제곱을 간단히','462보다 큰 지수','503의 배수인 계수'],
    ['Exponents modulo 502','Reduce the 503rd power','Exponents above 462','Coefficients divisible by 503'],
    ['指数除以 502 的余数','化简 503 次幂','大于 462 的指数','能被 503 整除的系数']
  ];
  function binomialRemainders(step,t,locale){
    const [indices,power,degree,zero]=binomialLabels[locale];
    if(step===1){
      return mark('binomial-wrap-exponents',label(250,36,indices)+
        [['0','1','2','⋯','501'],['502','503','504','⋯','1003']].map((row,i)=>row.map((value,j)=>
          cell(65+j*74,67+i*45,74,45,value,i===1)).join('')).join('')+
        equation(250,217,['x⁵⁰² = 1     x⁵⁰³ = x'],t,23));
    }
    if(step===2){
      return mark('binomial-reduce-power',label(250,36,power)+
        equation(250,87,['(1+x)⁵⁰³ ≡ 1+x⁵⁰³ ≡ 1+x'],part(t,0,.53),23)+
        equation(250,159,['10000 = 19 × 503 + 443'],part(t,.36,.78),22)+
        equation(250,221,['(1+x)¹⁰⁰⁰⁰ ≡ (1+x)⁴⁶²'],part(t,.66,1),22));
    }
    if(step===3){
      return mark('binomial-coefficients-threshold',label(250,45,degree)+
        cell(58,72,192,53,'0 … 462')+cell(250,72,192,53,'463 … 501',true)+
        cell(58,125,192,51,'C(462,r)')+cell(250,125,192,51,'0',true)+
        equation(250,224,['462 < 503'],t,24));
    }
    return mark('binomial-zero-count',label(250,52,zero)+
      equation(250,126,['r = 463, 464, …, 501'],part(t,0,.59),25)+
      equation(250,203,['501 − 463 + 1 = 39'],part(t,.54,1),25));
  }

  const pentagonLabels=[
    ['이웃한 변과 대각선','대각선 길이 제곱의 합','변을 이어 닫기','둘레의 제곱'],
    ['Adjacent sides and diagonal','Sum of squared diagonals','The sides close the polygon','Perimeter squared'],
    ['相邻边与对角线','各对角线长度的平方和','各边首尾相接','周长的平方']
  ];
  const meanSide=Math.sqrt(676*Math.sqrt(5))/5;
  const sideWave=Math.sqrt((308-5*meanSide**2)*2/5);
  const pentagonPoints=[ [85,71] ];
  for(let j=0;j<4;j++){
    const turn=j*2*Math.PI/5, side=meanSide+sideWave*Math.cos(2*turn);
    const [x,y]=pentagonPoints.at(-1);
    pentagonPoints.push([x+9*side*Math.cos(turn),y+9*side*Math.sin(turn)]);
  }
  function equiangular(step,t,locale){
    const [adjacent,diagonals,closure,perimeter]=pentagonLabels[locale];
    const figure=orbitShape(pentagonPoints,C.line);
    if(step===1){
      return mark('pentagon-side-vectors',figure+drawLine(pentagonPoints[0],pentagonPoints[1],C.teal,part(t,0,.46))+
        drawLine(pentagonPoints[1],pentagonPoints[2],C.blue,part(t,.29,.67))+
        drawLine(pentagonPoints[0],pentagonPoints[2],C.gold,part(t,.54,1))+label(355,52,adjacent)+
        equation(355,124,['Q = Σ sₖ² = 308'],part(t,0,.58),22)+
        equation(355,201,['P₁ = Σ sₖsₖ₊₁'],part(t,.47,1),23));
    }
    if(step===2){
      return mark('pentagon-diagonal-squares',figure+pentagonPoints.map((p,i)=>
        segment(p,pentagonPoints[(i+2)%5],C.teal,1.55)).join('')+label(353,43,diagonals)+
        equation(353,99,['800 = 2Q + 2 cos 72° · P₁'],part(t,0,.59),19)+
        equation(353,186,['2 cos 72° · P₁ = 184'],part(t,.46,1),22));
    }
    if(step===3){
      return mark('pentagon-vector-closure',orbitShape(pentagonPoints,C.teal,part(t,0,.6))+label(353,42,closure)+
        equation(353,95,['Σ sₖuₖ = 0'],part(t,0,.35),23)+
        equation(353,153,['2 cos 36° · P₂ = 492'],part(t,.33,.76),22)+
        equation(353,211,['P₂ = Σ sₖsₖ₊₂'],part(t,.69,1),22));
    }
    return mark('pentagon-perimeter-squared',figure+label(352,34,perimeter)+
      equation(352,77,['cos 72° = ',['√5−1','4']],part(t,0,.37),18)+
      equation(352,121,['cos 36° = ',['√5+1','4']],part(t,.22,.57),18)+
      equation(352,176,['Q + 2P₁ + 2P₂ = 676√5'],part(t,.46,.83),20)+
      equation(352,223,['676 + 5 = 681'],part(t,.75,1),22));
  }

  const loopLabels=[
    ['한 개의 바깥 테두리','평행하게 놓이는 띠','첫 띠의 안쪽과 남은 부분','길쭉한 직사각형','정사각형의 경우'],
    ['One outer loop','Parallel strips','Inside the first strip and the rest','Elongated rectangle','Square fillings'],
    ['最外面的一圈','平行长条','第一条的内部与其余部分','长方形排法','正方形排法']
  ];
  function loopGrid(left,top,w,h,cellSize,colorAt){
    return Array.from({length:w*h},(_,i)=>{
      const r=Math.floor(i/w),c=i%w;
      return rect(left+c*cellSize,top+r*cellSize,cellSize,cellSize,{stroke:C.line,fill:colorAt(r,c)});
    }).join('');
  }
  const stripTints=['#ddedfa','#ddecdd','#f4ecdb','#e9e0f4','#f4e1db'];
  function cellLoops(step,t,locale){
    const [outer,strips,first,long,square]=loopLabels[locale];
    if(step===1){
      return mark('loops-outer-boundary',label(125,33,outer)+loopGrid(47,55,10,10,16,(r,c)=>
        [r,c,9-r,9-c].includes(0)?C.light:C.paper)+
        equation(355,105,['10 × 10 → 8 × 8'],part(t,0,.55),23)+
        equation(355,178,['1 + ',['8','2'],' = 5'],part(t,.48,1),24));
    }
    if(step===2){
      const stripes=(horizontal,x)=>loopGrid(x,58,10,10,16,(r,c)=>stripTints[Math.floor((horizontal?r:c)/2)]);
      return mark('loops-parallel-strips',label(250,39,strips)+stripes(true,55)+stripes(false,285));
    }
    if(step===3){
      const strip=loopGrid(44,63,10,12,13,(r,c)=>{
        if(c>=4)return '#dbe8fa';
        return [r,c,11-r,3-c].includes(0)?C.light:C.paper;
      });
      return mark('loops-first-strip-decomposition',strip+label(342,43,first)+
        text(342,93,'2i       2(j−i)',{size:21})+
        equation(343,153,['F(i−1) × F(j−i)'],part(t,.1,.69),24)+
        equation(343,215,['F(j) = Σ F(i−1)F(j−i)'],part(t,.59,1),21));
    }
    if(step===4){
      return mark('loops-catalan-counts',label(250,38,long)+
        [['j','0','1','2','3','4','5'],['F(j)','1','1','2','5','14','42']].map((row,i)=>row.map((value,j)=>
          cell(43+59*j,68+i*50,59,50,value,i===1&&j>0)).join('')).join('')+
        equation(250,220,['14 + 5 + 4 + 5 + 14 = 42'],t,21));
    }
    return mark('loops-square-count',label(250,39,square)+
      equation(250,91,['S(j) = S(j−1) + 2(F(j)−F(j−1))'],part(t,0,.58),22)+
      equation(250,190,['S(5) = 1 + 2(42 − 1) = 83'],part(t,.52,1),24));
  }

  for(const [render,steps] of [[travel,3],[palindrome,3],[hemisphere,3],[factorPairs,3],[rotation,4],[solutionProduct,3],[permutations,4],[divisorRemainders,4],[stickers,4],[orbit,5],[cellDegreeSums,4],[planeSpheres,4],[binomialRemainders,4],[equiangular,4],[cellLoops,5]]){
    render.viewBox='0 0 500 256';
    render.stepCount=steps;
  }
  window.GFIELDProcessAIMEI2026=Object.freeze({1:travel,2:palindrome,3:hemisphere,4:factorPairs,5:rotation,6:solutionProduct,7:permutations,8:divisorRemainders,9:stickers,10:orbit,11:cellDegreeSums,12:planeSpheres,13:binomialRemainders,14:equiangular,15:cellLoops});
})();
