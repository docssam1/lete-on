(() => {
  'use strict';
  const {C,text,line,rect,dot,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDInk2023;
  const label=(x,y,value)=>text(x,y,value,{size:17,color:C.muted});
  const formula=(x,y,parts,t,size=22)=>write(x,y,parts,t,{size,color:C.teal});
  const segment=(a,b,color=C.line,width=1.5)=>line(...a,...b,{color,width});
  const pen=(a,b,color,t)=>segment(a,a.map((value,i)=>mix(value,b[i],t)),color,3);
  const box=(x,y,w,h,s,active=false)=>rect(x,y,w,h,{fill:active?C.light:C.paper,stroke:C.line})+
    text(x+w/2,y+h/2+5,s,{size:16,color:active?C.teal:C.ink});
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const outline=(points,color=C.ink,width=1.6)=>points.map((p,i)=>segment(p,points[(i+1)%points.length],color,width)).join('');
  const fill=(points,color=C.teal)=>'<polygon points="'+points.map(p=>p.join(',')).join(' ')+'" fill="'+color+'" fill-opacity=".20"/>';

  const baseLabels=[
    ['두 자리의 자릿값','남는 56','16보다 큰 약수','두 밑의 합'],
    ['Place values in base b','Difference of 56','Divisors greater than 16','Sum of the two bases'],
    ['两位数的数位值','相差 56','大于 16 的因数','两个底数之和']
  ];
  function baseDivisors(step,t,locale){
    const title=label(250,37,baseLabels[locale][step-1]);
    if(step===1)return mark('base-digit-place-values',title+
      [['17','1','7'],['97','9','7']].map((row,i)=>row.map((n,j)=>box(73+j*80,61+i*48,80,48,n,j>0)).join('')).join('')+
      formula(387,89,['b + 7'],part(t,0,.56),24)+formula(387,139,['9b + 7'],part(t,.45,1),24)+
      formula(250,218,['d = b + 7'],t,24));
    if(step===2)return mark('base-difference-divisibility',title+
      formula(250,108,['9d − (9b + 7) = 56'],part(t,0,.57),25)+
      formula(250,194,['d | (9b + 7)   ⇔   d | 56'],part(t,.47,1),25));
    if(step===3){
      const factors=[1,2,4,7,8,14,28,56];
      return mark('base-admissible-divisors',title+factors.map((k,i)=>
        box(42+i*52,88,52,48,String(k),k>16)).join('')+
        formula(250,200,['d > 16   ⇒   d = 28, 56'],t,24));
    }
    return mark('base-two-values',title+formula(250,108,['b₁ = 28 − 7    b₂ = 56 − 7'],part(t,0,.56),23)+
      formula(250,188,['21 + 49 = 70'],part(t,.51,1),27));
  }

  const areaLabels=[
    ['같은 비율로 나눈 두 변','사각형과 큰 삼각형','두 점을 점대칭으로 옮기기','서로 없어지는 넓이 항','칠각형의 넓이'],
    ['Divide both sides in the same ratios','Quadrilateral and large triangle','Reflect through the two points','Area terms cancel in pairs','Area of the heptagon'],
    ['按相同比例分两边','四边形与大三角形','把两点作中心对称','面积项两两抵消','七边形面积']
  ];
  const A=[144,50],AB=[-20,69],AC=[113,195];
  const affine=(b,c)=>A.map((x,i)=>x+b*AB[i]+c*AC[i]);
  const [B,Cp,D,E,F,G,M,N]=[[1,0],[0,1],[1/7,0],[5/7,0],[0,1/7],[0,5/7],[-1/7,2/7],[10/7,-5/7]].map(q=>affine(...q));
  const areaBase=()=>outline([A,B,Cp])+segment(D,F)+segment(E,G);
  const areaNames=(full)=>[
    [A,'A',0,-8],[B,'B',-10,13],[Cp,'C',12,7],[D,'D',-10,3],[E,'E',-10,4],[F,'F',12,2],[G,'G',12,1],
    ...(full?[[M,'M',11,-3],[N,'N',-13,13]]:[])
  ].map(([p,n,x,y])=>dot(...p,2.7,{fill:C.ink})+text(p[0]+x,p[1]+y,n,{size:15})).join('');
  function shiftedArea(step,t,locale){
    const title=label(260,26,areaLabels[locale][step-1]);
    if(step===1)return mark('reflections-side-division',title+areaBase()+areaNames(false)+
      formula(370,102,['AD : AB = 1 : 7'],part(t,0,.55),19)+formula(370,176,['AE : AB = 5 : 7'],part(t,.47,1),19));
    if(step===2)return mark('reflections-area-ratio',title+fill([D,E,G,F])+areaBase()+areaNames(false)+
      formula(369,85,[['25','49'],' − ',['1','49'],' = ',['24','49']],part(t,0,.53),22)+
      formula(369,165,[['24','49'],' [ABC] = 288'],part(t,.31,.82),19)+
      formula(369,219,['[ABC] = 588'],part(t,.71,1),23));
    const heptagon=[A,F,N,B,Cp,E,M];
    if(step===3)return mark('reflections-midpoints',title+areaBase()+
      pen(D,M,C.teal,part(t,0,.53))+pen(G,N,C.blue,part(t,.34,1))+areaNames(true)+
      formula(371,100,['M = ',['2v − u','7']],part(t,0,.57),22)+
      formula(371,181,['N = ',['10u − 5v','7']],part(t,.45,1),22));
    if(step===4)return mark('reflections-signed-area-pairs',title+areaBase()+outline(heptagon,C.blue,2)+areaNames(true)+
      formula(370,71,['F×N + E×M = 0'],part(t,0,.46),18)+
      formula(370,132,['N×B + C×E = 0'],part(t,.36,.75),18)+
      formula(370,201,['B×C = u×v'],part(t,.66,1),21));
    return mark('reflections-heptagon-area',title+fill(heptagon)+areaBase()+outline(heptagon,C.teal,2.5)+areaNames(true)+
      formula(367,121,['[AFNBCEM] = [ABC]'],part(t,0,.59),19)+formula(367,194,['= 588'],part(t,.48,1),26));
  }

  const flavourLabels=[
    ['맛별 인원수','선수를 고르는 방법','모든 경우의 수'],
    ['Counts for each flavour','Assign flavours to the players','Add all cases'],
    ['各口味的人数','为队员分配口味','合计所有情况']
  ];
  const flavourColors=['#895632','#3c7998','#a64155'];
  const patterns=[[6,2,1],[5,3,1],[4,3,2]],ways=[252,504,1260];
  function flavours(step,t,locale){
    const title=label(250,35,flavourLabels[locale][step-1]);
    if(step===1)return mark('flavours-strict-counts',title+patterns.map((row,i)=>{
      const y=78+i*48;
      let x=98;
      return row.map((n,j)=>{
        const dots=Array.from({length:n},(_,k)=>dot(x+k*28,y,7,{fill:flavourColors[j]})).join('');
        x+=n*28+10;
        return dots;
      }).join('')+text(424,y+5,'('+row.join(', ')+')',{size:20});
    }).join('')+formula(250,225,['c > v > s ≥ 1   c + v + s = 9'],t,20));
    if(step===2)return mark('flavours-count-distinct-players',title+patterns.map((row,i)=>
      formula(250,81+i*70,[['9!',row.map(n=>n+'!').join(' × ')],' = '+ways[i]],part(t,i*.20,.57+i*.20),22)
    ).join(''));
    return mark('flavours-total-remainder',title+formula(250,108,['252 + 504 + 1260 = 2016'],part(t,0,.61),24)+
      formula(250,194,['2016 ≡ 16 (mod 1000)'],part(t,.49,1),24));
  }

  const latticeLabels=[
    ['두 일차식의 곱','각 직선 위의 정수 좌표','좌표 범위와 교점'],
    ['Product of two linear factors','Integer points on both lines','Coordinate bounds and the intersection'],
    ['两个一次式的乘积','两条直线上的整点','坐标范围与交点']
  ];
  const latticePoint=(x,y)=>[136+.80*x,133-.80*y];
  const latticeWindow=()=>rect(56,53,160,160,{stroke:C.line,fill:'none'})+
    segment(latticePoint(-112,0),latticePoint(112,0))+segment(latticePoint(0,-111),latticePoint(0,111))+
    text(218,151,'x',{size:14})+text(146,47,'y',{size:14});
  function latticeSolutions(step,t,locale){
    const title=label(250,27,latticeLabels[locale][step-1]);
    const axis=latticeWindow(), a=latticePoint(-75,-100),b=latticePoint(75,100),
      c=latticePoint(-200/3,100),d=latticePoint(200/3,-100);
    if(step===1)return mark('integer-lines-factorisation',title+axis+pen(a,b,C.teal,part(t,0,.64))+pen(c,d,C.blue,part(t,.33,1))+
      formula(365,82,['12x² − xy − 6y²'],part(t,0,.46),20)+
      formula(365,149,['= (3x+2y)(4x−3y)'],part(t,.32,.79),18)+
      formula(365,206,['= 0'],part(t,.66,1),24));
    const points=Array.from({length:67},(_,i)=>i-33).map(k=>
      (Math.abs(k)<=25?dot(...latticePoint(3*k,4*k),1.35,{fill:C.teal}):'')+
      dot(...latticePoint(2*k,-3*k),1.35,{fill:C.blue})).join('');
    const art=axis+segment(a,b,C.teal)+segment(c,d,C.blue)+points;
    if(step===2)return mark('integer-lines-lattice-steps',title+art+
      formula(365,96,['(3t, 4t)'],part(t,0,.54),25)+formula(365,178,['(2t, −3t)'],part(t,.42,1),25));
    return mark('integer-lines-deduplicate-origin',title+art+dot(...latticePoint(0,0),5,{fill:C.gold})+
      formula(365,79,['−25 ≤ t ≤ 25'],part(t,0,.43),20)+formula(365,133,['−33 ≤ t ≤ 33'],part(t,.31,.72),20)+
      formula(365,205,['51 + 67 − 1 = 117'],part(t,.61,1),22));
  }

  const elevenLabels=[
    ['홀수 자리와 짝수 자리','각 자리 묶음의 합은 18','일의 자리는 짝수','조건을 만족하는 수'],
    ['Odd and even positions','Each position group sums to 18','The units digit is even','Numbers that satisfy both tests'],
    ['奇数位和偶数位','每组数字之和是 18','个位必须是偶数','满足两个条件的数']
  ];
  const evenSets=['1,2,7,8','1,3,6,8','1,4,5,8','1,4,6,7'];
  const evenComplements=['3,4,5,6','2,4,5,7','2,3,6,7','2,3,5,8'];
  function divisibleBy22(step,t,locale){
    const title=label(250,34,elevenLabels[locale][step-1]);
    if(step===1){
      const places=Array.from({length:8},(_,i)=>box(58+i*48,66,48,44,String(i+1),i%2===1)).join('');
      return mark('eleven-alternating-positions',title+places+
        formula(250,157,['2a − 36 ≡ 0 (mod 11)'],part(t,0,.58),23)+
        formula(250,221,['10 ≤ a ≤ 26   ⇒   a = 18'],part(t,.50,1),23));
    }
    const groups=evenSets.map((s,i)=>[s,evenComplements[i]].map((v,j)=>box(68+j*182,53+i*36,182,36,v,j===1)).join('')).join('');
    if(step===2)return mark('eleven-complementary-groups',title+groups+formula(250,228,['4 × 2 = 8'],t,23));
    if(step===3)return mark('eleven-even-units-digit',title+groups+
      formula(250,229,['(k₁ + k₂) · 4 = 4 × 4 = 16'],t,20));
    return mark('eleven-count-and-difference',title+
      formula(250,111,['N = 3! × 4! × 16 = 2304'],part(t,0,.56),24)+
      formula(250,193,['2304 − 2025 = 279'],part(t,.51,1),26));
  }

  const trapezoidLabels=[
    ['평행한 두 변 사이의 높이','접선의 길이','밑변의 차','두 밑변의 제곱합'],
    ['Height between parallel bases','Equal tangent lengths','Difference of the bases','Sum of the squares of the bases'],
    ['两条平行边之间的高','切线段的长度','两底边之差','两底边的平方和']
  ];
  const longBase=12+6*Math.sqrt(3),shortBase=12-6*Math.sqrt(3);
  const trapPoint=(x,y)=>[135+9*x,180-9*y], trapCentre=trapPoint(0,3);
  const trapVertices=[[-longBase/2,0],[longBase/2,0],[shortBase/2,6],[-shortBase/2,6]].map(p=>trapPoint(...p));
  const circle=(x,y,r,color=C.line)=>dot(x,y,r,{fill:'none',stroke:color,width:1.65});
  function trapezoid(step,t,locale){
    const title=label(250,31,trapezoidLabels[locale][step-1]),[b1,b2,s2,s1]=trapVertices;
    const trap=outline(trapVertices)+circle(...trapCentre,27,C.blue)+
      text(135,b1[1]+24,'r',{size:16})+text(135,s1[1]-12,'s',{size:16});
    if(step===1)return mark('trapezoid-circle-diameter',title+trap+
      pen(trapPoint(0,0),trapPoint(0,6),C.teal,t)+
      formula(363,88,['h = 2 × 3 = 6'],part(t,0,.45),22)+
      formula(363,148,[['r+s','2'],' × 6 = 72'],part(t,.34,.79),21)+
      formula(363,210,['r + s = 24'],part(t,.67,1),23));
    if(step===2){
      const tangencies=[[b1,b2],[b2,s2],[s2,s1],[s1,b1]].map(([p,q])=>{
        const d=q.map((x,i)=>x-p[i]);
        const v=d.reduce((sum,x,i)=>sum+x*(trapCentre[i]-p[i]),0)/(d[0]*d[0]+d[1]*d[1]);
        return p.map((x,i)=>x+v*d[i]);
      });
      return mark('trapezoid-tangent-sums',title+trap+tangencies.map(p=>dot(...p,3,{fill:C.teal})).join('')+
        pen(b2,tangencies[0],C.teal,t)+pen(b2,tangencies[1],C.teal,t)+
        formula(365,103,['2ℓ = r + s'],part(t,0,.62),24)+formula(365,186,['ℓ = 12'],part(t,.52,1),25));
    }
    if(step===3){
      const foot=[s2[0],b2[1]];
      return mark('trapezoid-altitude-triangle',title+fill([b2,s2,foot])+trap+pen(s2,foot,C.teal,t)+segment(foot,b2,C.blue,2.5)+
        formula(364,103,[['(r − s)²','4'],' = 12² − 6²'],part(t,0,.62),21)+
        formula(364,188,['(r − s)² = 432'],part(t,.51,1),23));
    }
    return mark('trapezoid-quadratic-sum',title+trap+
      formula(363,93,['r² + s² = ',['(r+s)² + (r−s)²','2']],part(t,0,.55),18)+
      formula(363,167,[['576 + 432','2'],' = 504'],part(t,.45,1),23));
  }

  const letterLabels=[
    ['각 쌍을 첫 글자로 비교','G가 마지막 단어의 첫 글자','G가 마지막 단어의 둘째 글자','두 경우를 합한 확률'],
    ['Compare the first letter in each pair','G starts the last word','G ends the last word','Combine the two cases'],
    ['比较每对字母中的首字母','G 是最后一个词的首字母','G 是最后一个词的第二个字母','合并两种情况求概率']
  ];
  function pairRows(top,bottom,pairs,t){
    const spaces=([x0,len])=>Array.from({length:len},(_,i)=>x0+i*72);
    const x1=spaces([70,top.length]),x2=spaces([70,bottom.length]);
    const arrows=pairs.map(([i,j],k)=>pen([x1[i],79],[x2[j],158],k===0?C.teal:C.blue,part(t,k*.08,.54+k*.08))).join('');
    const cells=(row,x,y)=>row.map((s,i)=>box(x[i]-19,y-17,38,34,s,s==='G')).join('');
    return arrows+cells(top,x1,62)+cells(bottom,x2,175);
  }
  function letters(step,t,locale){
    const title=label(250,30,letterLabels[locale][step-1]);
    if(step===1){
      const words=['AB','CJ','DG','EK','FL','HI'];
      return mark('letters-compare-first',title+words.map((n,i)=>box(58+i*64,73,64,53,n,i===5)).join('')+
        formula(250,201,['11 × 9 × 7 × 5 × 3 = 10395'],t,22));
    }
    if(step===2)return mark('letters-g-first',title+pairRows(['G','A','B','C','D','EF'],['H','I','J','K','L'],[[0,0],[1,2],[2,1],[3,4],[4,3]],t)+
      formula(250,230,['5 × (6 × 5 × 4 × 3) = 1800'],t,21));
    if(step===3)return mark('letters-g-second',title+pairRows(['F','A','B','C','D','E'],['G','H','I','J','K','L'],[[0,0],[1,2],[2,1],[3,4],[4,3],[5,5]],t)+
      formula(250,230,['5! = 120'],t,23));
    return mark('letters-total-probability',title+
      formula(250,105,[['1800 + 120','10395'],' = ',['128','693']],part(t,0,.63),25)+
      formula(250,198,['128 + 693 = 821'],part(t,.54,1),26));
  }

  const complexLabels=[
    ['같은 거리에 있는 점','원이 접하는 두 직선','중심에서 직선까지의 거리','두 값의 합'],
    ['Points at equal distances','Two tangent lines','Distance from centre to line','Sum of the two values'],
    ['到两点距离相等的点','与圆相切的两条直线','圆心到直线的距离','两个值的和']
  ];
  const cxy=(x,y)=>[34+6.6*x,225-6.6*y];
  const complexCentre=cxy(25,20), normalFeet=[cxy(21,23),cxy(29,17)];
  function complexPicture(step,t){
    const axes=segment(cxy(0,0),cxy(37,0))+segment(cxy(0,0),cxy(0,29));
    const tangent=(q,color)=>pen(cxy(q/8,0),cxy((q+6*25)/8,25),color,t);
    const base=axes+circle(...complexCentre,33,C.ink)+dot(...complexCentre,3,{fill:C.ink});
    const points=[cxy(6.875,0),cxy(2.875,3)];
    if(step===1)return base+tangent(30,C.teal)+segment(...points,C.blue)+points.map((p,i)=>
      dot(...p,3,{fill:C.blue})+text(p[0]+(i===0?13:-12),p[1]+(i===0?14:-7),i===0?'P':'Q',{size:15})).join('');
    return base+tangent(30,C.teal)+tangent(130,C.blue)+normalFeet.map(p=>segment(complexCentre,p,C.muted,1.7)+dot(...p,3,{fill:C.ink})).join('');
  }
  function complexTangents(step,t,locale){
    const title=label(250,30,complexLabels[locale][step-1]);
    if(step===1)return mark('complex-equidistant-locus',title+complexPicture(step,t)+
      formula(381,93,['(25,20),  r = 5'],part(t,0,.5),20)+formula(381,177,['8x − 6y = 8k + 7'],part(t,.42,1),18));
    if(step===2)return mark('complex-two-tangencies',title+complexPicture(step,t)+
      formula(381,92,['8×25 − 6×20 = 80'],part(t,0,.59),18)+formula(381,173,['√(8² + 6²) = 10'],part(t,.49,1),19));
    if(step===3)return mark('complex-tangent-distance',title+complexPicture(step,t)+
      formula(381,86,[['|73 − 8k|','10'],' = 5'],part(t,0,.58),21)+formula(381,176,['k = ',['23','8'],', ',['123','8']],part(t,.46,1),22));
    return mark('complex-sum-of-parameters',title+complexPicture(step,1)+
      formula(381,99,[['23 + 123','8'],' = ',['73','4']],part(t,0,.6),20)+
      formula(381,185,['73 + 4 = 77'],part(t,.49,1),22));
  }

  const rotatedLabels=[
    ['회전과 y축 대칭','두 점의 y좌표가 같기 위한 조건','제4사분면의 교점','교점의 y좌표'],
    ['Rotation and reflection in the y-axis','Equal vertical coordinates','Intersection in the fourth quadrant','The y-coordinate of the intersection'],
    ['旋转与关于 y 轴的对称','两个点的纵坐标相等','第四象限的交点','交点的纵坐标']
  ];
  const parabolaX=(Math.sqrt(19)-Math.sqrt(3))/2,parabolaY=(3-Math.sqrt(57))/2;
  const parPoint=(x,y)=>[135+22*x,131-22*y];
  const rotation=([x,y])=>[x/2-Math.sqrt(3)*y/2,Math.sqrt(3)*x/2+y/2];
  const parSamples=Array.from({length:181},(_,i)=>{
    const x=-5+i/18;
    return [x,x*x-4];
  });
  function parTrace(points,color){
    const visible=p=>Math.abs(p[0])<4.8&&Math.abs(p[1])<4.6;
    return points.map((p,i)=>i&&visible(points[i-1])&&visible(p)?
      segment(parPoint(...points[i-1]),parPoint(...p),color,1.65):'').join('');
  }
  function rotationPicture(step,t){
    const p=parPoint(parabolaX,parabolaY),q=parPoint(-parabolaX,parabolaY),o=parPoint(0,0);
    const axes=segment(parPoint(-4.9,0),parPoint(4.9,0))+segment(parPoint(0,-4.9),parPoint(0,4.9));
    const graph=axes+parTrace(parSamples,C.teal)+parTrace(parSamples.map(rotation),C.blue);
    const points=dot(...p,4,{fill:C.teal})+dot(...q,4,{fill:C.blue})+
      text(p[0]+10,p[1]+17,'P',{size:16})+text(q[0]-10,q[1]+17,'Q',{size:16});
    if(step===1)return graph+pen(o,q,C.blue,t)+pen(o,p,C.teal,t)+points;
    return graph+line(...p,...q,{color:C.muted,width:1.4,dash:'5 4'})+segment(o,p,C.teal,2)+points;
  }
  function rotatedParabola(step,t,locale){
    const title=label(250,27,rotatedLabels[locale][step-1]),graph=rotationPicture(step,t);
    if(step===1)return mark('parabola-mirror-and-rotate',title+graph+
      formula(369,80,['P = (x,y)'],part(t,0,.52),23)+formula(369,160,['Q = (−x,y)'],part(t,.49,1),23));
    if(step===2)return mark('parabola-equal-height',title+graph+
      formula(370,84,[['y − √3x','2'],' = y'],part(t,0,.53),23)+formula(370,180,['y = −√3x'],part(t,.49,1),24));
    if(step===3)return mark('parabola-positive-root',title+graph+
      formula(370,83,['x² + √3x − 4 = 0'],part(t,0,.62),20)+
      formula(370,175,['x = ',['−√3 + √19','2']],part(t,.49,1),22));
    return mark('parabola-fourth-quadrant-result',title+graph+
      formula(370,83,['y = ',['3 − √57','2']],part(t,0,.62),23)+formula(370,180,['3 + 57 + 2 = 62'],part(t,.48,1),22));
  }

  const numberGridLabels=[
    ['첫째 행의 세 묶음','둘째 행에서 숫자가 가는 곳','각 블록에 남은 세 숫자','소인수와 지수'],
    ['Three groups in the first row','How digits move to the second row','Three unused digits in each block','Prime factors and exponents'],
    ['第一行的三组数字','第二行数字的分配','每块还剩三个数字','质因数及其指数']
  ];
  const gridRows=['123456789','478129356','569378124'];
  function gridDisplay(numRows){
    return gridRows.map((row,i)=>Array.from(row,(n,j)=>{
      const x=75+37*j+9*Math.floor(j/3), y=56+35*i;
      return rect(x,y,37,35,{fill:i>=numRows?C.paper:['#deeef2','#eff0f5','#ece9ed'][Math.floor((Number(n)-1)/3)],stroke:C.line})+
        (i<numRows?text(x+18.5,y+23,n,{size:17}):'');
    }).join('')).join('');
  }
  function numberBlocks(step,t,locale){
    const title=label(250,32,numberGridLabels[locale][step-1]);
    if(step===1)return mark('grid-first-row-groups',title+gridDisplay(1)+formula(250,210,['9!'],t,30));
    if(step===2){
      const tRows=[['','B₁','B₂','B₃'],['G₁','0','k','3−k'],['G₂','3−k','0','k'],['G₃','k','3−k','0']];
      return mark('grid-second-row-flows',title+tRows.map((row,i)=>row.map((txt,j)=>
        box(102+74*j,54+36*i,74,36,txt,i>0&&j>0&&txt!=='0')).join('')).join('')+
        formula(250,228,['1 + 27 + 27 + 1 = 56'],t,24));
    }
    if(step===3)return mark('grid-last-row-unused-digits',title+gridDisplay(3)+
      formula(250,209,['(3!)³ × (3!)³ = (3!)⁶'],t,24));
    return mark('grid-prime-exponent-sum',title+
      formula(250,105,['9! × 56 × (3!)⁶ = 2¹⁶ × 3¹⁰ × 5 × 7²'],part(t,0,.62),19)+
      formula(250,198,['2×16 + 3×10 + 5 + 7×2 = 81'],part(t,.51,1),22));
  }

  const waveLabels=[
    ['톱니 모양 그래프와 포물선','증가하는 구간의 두 근','감소하는 마지막 구간','교점의 y좌표 합'],
    ['Sawtooth and parabola','Two roots on rising pieces','The final falling piece','Sum of the vertical coordinates'],
    ['锯齿图像与抛物线','上升时的两个根','最后一段下降区间','交点纵坐标之和']
  ];
  const risingWave=Array.from({length:9},(_,k)=>[1, -1].map(sign=>(1+sign*Math.sqrt(1+544*k))/68));
  const fallingWave=Array.from({length:9},(_,k)=>[1, -1].map(sign=>(-1+sign*Math.sqrt(273+544*k))/68));
  function waveDiagram(x0,x1,y0,y1,t,points=[],extension=false){
    const plot=(x,y)=>[26+240*(x-x0)/(x1-x0),214-155*(y-y0)/(y1-y0)];
    const bounds=rect(26,59,240,155,{fill:'none',stroke:C.line});
    const zero=(y0<0&&y1>0)?segment(plot(x0,0),plot(x1,0),C.muted):'';
    const guide=[-1,1].map(y=>line(...plot(x0,y),...plot(x1,y),{color:C.line,dash:'4 4',width:1.4})+
      text(15,plot(x0,y)[1]+4,String(y),{size:13})).join('');
    const pieces=Array.from({length:19},(_,i)=>{
      const a=-1+2*i,b=a+2,start=Math.max(x0,a),end=Math.min(x1,b);
      if(end<=start)return '';
      const value=x=>i%2===0?x-a-1:1-x+a;
      return segment(plot(start,value(start)),plot(end,value(end)),i%2===0?C.blue:C.gold,2);
    }).join('');
    const curve=Array.from({length:160},(_,i)=>{
      const a=mix(y0,y1,i/160),b=mix(y0,y1,(i+1)/160),xa=34*a*a,xb=34*b*b;
      return xa>=x0&&xa<=x1&&xb>=x0&&xb<=x1&&i/160<=t?segment(plot(xa,a),plot(xb,b),C.teal,2.3):'';
    }).join('');
    const ends=text(29,235,String(x0),{size:14})+text(264,235,String(x1),{size:14});
    const end=Math.min(x1,34-y0);
    const extra=extension?line(...plot(35,-1),...plot(end,34-end),
      {color:C.gold,dash:'3 3',width:1.8}):'';
    return bounds+zero+guide+pieces+curve+ends+extra+points.map(([y,valid])=>{
      const xy=plot(34*y*y,y);
      if(valid)return dot(...xy,2.9,{fill:C.ink});
      return line(xy[0]-4,xy[1]-4,xy[0]+4,xy[1]+4,{color:'#a6383e',width:2})+
        line(xy[0]-4,xy[1]+4,xy[0]+4,xy[1]-4,{color:'#a6383e',width:2});
    }).join('');
  }
  function waveIntersections(step,t,locale){
    const title=label(250,29,waveLabels[locale][step-1]);
    if(step===1)return mark('wave-two-original-graphs',title+waveDiagram(0,34,-1.14,1.14,t)+
      formula(378,87,['x = 34y²'],part(t,0,.45),22)+
      formula(378,139,['−1 ≤ y ≤ 1'],part(t,.34,.77),22)+
      formula(378,198,['0 ≤ x ≤ 34'],part(t,.65,1),23));
    if(step===2)return mark('wave-rising-pairs',title+
      waveDiagram(0,34,-1.14,1.14,1,risingWave.flat().map(y=>[y,true]))+
      formula(378,76,['34y²−y−4k=0'],part(t,0,.37),20)+
      formula(378,130,['k = 0, 1, …, 8'],part(t,.24,.67),21)+
      formula(378,204,['9 × ',['1','34']],part(t,.59,1),23));
    if(step===3)return mark('wave-last-falling-root',title+
      waveDiagram(29,36,-1.16,1.14,1,fallingWave[8].map((y,i)=>[y,i===0]),true)+
      formula(378,76,['34y²+y−(4k+2)=0'],part(t,0,.35),18)+
      formula(378,126,['k = 0, …, 7:  −', ['8','34']],part(t,.26,.70),20)+
      formula(379,200,['k = 8:  ',['−1 + 5√185','68']],part(t,.56,1),19));
    return mark('wave-all-intersections-sum',title+
      formula(250,89,[['9','34'],' − ',['8','34'],' + ',['−1+5√185','68']],part(t,0,.41),23)+
      formula(250,155,['= ',['1+5√185','68']],part(t,.36,.78),24)+
      formula(250,224,['1 + 5 + 185 + 68 = 259'],part(t,.65,1),22));
  }

  const chamberLabels=[
    ['부등식을 인수분해','넓이가 유한한 경우','합이 78인 점들의 영역','여섯 조각 중 하나의 넓이'],
    ['Factor the two inequalities','The bounded case','Positive coordinates total 78','Area of one of six regions'],
    ['分解两个不等式','面积有限的情况','坐标为正且和为 78 的区域','六块之一的面积']
  ];
  const simplex=[[25,218],[251,218],[138,218-113*Math.sqrt(3)]];
  const blend=(p,q)=>p.map((x,i)=>(x+q[i])/2);
  const middle=simplex[0].map((_,i)=>simplex.reduce((acc,p)=>acc+p[i],0)/3);
  const medians=simplex.map((p,i)=>blend(simplex[(i+1)%3],simplex[(i+2)%3]));
  function simplexFigure(selected){
    const triangle=outline(simplex);
    const shaded=selected?fill([simplex[2],medians[0],middle]):'';
    return shaded+triangle+simplex.map((p,i)=>segment(p,medians[i],C.muted,1.35)).join('')+
      [[simplex[0],0,18,'u'],[simplex[1],0,18,'v'],[simplex[2],12,4,'w']].map(([p,dx,dy,n])=>
        dot(...p,3,{fill:C.ink})+text(p[0]+dx,p[1]+dy,n,{size:16})).join('');
  }
  function boundedChamber(step,t,locale){
    const title=label(370,34,chamberLabels[locale][step-1]);
    if(step===1)return mark('chamber-factored-signs',label(250,37,chamberLabels[locale][0])+
      formula(250,110,['(x − y)(z + 1) < 0'],part(t,0,.58),24)+
      formula(250,203,['(y − z)(x + 1) < 0'],part(t,.46,1),24));
    if(step===2)return mark('chamber-four-sign-cases',label(250,32,chamberLabels[locale][1])+
      ['z > −1','z < −1','x > −1','x < −1'].map((p,i)=>box(i<2?151+i*101:50,55+(i<2?0:i-1)*45,101,44,p)).join('')+
      [['x < y < z','x > y < z'],['x < y > z','x > y > z']].map((row,i)=>row.map((p,j)=>
        box(151+j*101,100+i*45,101,44,p,i===0&&j===0)).join('')).join('')+
      formula(250,226,['−1 < x < y < z'],t,23));
    if(step===3)return mark('chamber-shifted-simplex',title+simplexFigure(false)+
      formula(372,104,['u+v+w=78'],part(t,0,.56),23)+
      formula(372,184,['u,v,w > 0'],part(t,.49,1),23));
    return mark('chamber-one-sixth-area',title+simplexFigure(true)+
      formula(372,92,['u < v < w'],part(t,0,.40),22)+
      formula(372,153,[['1','6'],' × ',['√3','4'],' (78√2)²'],part(t,.32,.79),20)+
      formula(372,221,['507√3  ⇒  510'],part(t,.67,1),23));
  }

  const diskLabels=[
    ['현을 하나 더 그으면','지름을 가르는 사분면 쌍','원 위 네 점의 순서','두 현이 만날 확률','전체 영역 수의 기댓값'],
    ['Add one chord at a time','Quadrant pairs across a diameter','Order of the four endpoints','Probability that two chords cross','Expected number of regions'],
    ['逐条添加弦','跨越直径的象限对','圆上四点的次序','两条弦相交的概率','区域数的期望值']
  ];
  const diskPoint=(x,y,r,a)=>[x+r*Math.cos(a),y-r*Math.sin(a)];
  function sampleDisk(x,y,r,pairs,t){
    return circle(x,y,r,C.ink)+segment([x-r,y],[x+r,y],C.line)+segment([x,y-r],[x,y+r],C.line)+
      pairs.map(([a,b],i)=>{
        const p=diskPoint(x,y,r,a),q=diskPoint(x,y,r,b),color=i%2===0?C.blue:C.teal;
        return pen(p,q,color,i===pairs.length-1?t:1)+dot(...p,2.6,{fill:color})+dot(...q,2.6,{fill:color});
      }).join('');
  }
  const acrossPairs=[[0,1],[0,2],[1,3],[2,3]];
  const endpointAngles=[.72,2.38,3.91,5.48];
  function crossings(step,t,locale){
    const title=label(250,30,diskLabels[locale][step-1]);
    if(step===1)return mark('disk-add-chord-and-regions',title+
      sampleDisk(131,139,74,[[.48,4.13],[2.23,5.81]],t)+
      formula(365,103,['1 + 27'],part(t,0,.59),26)+formula(365,168,['+ E'],part(t,.51,1),24));
    if(step===2){
      const pairs=acrossPairs.map(([u,v])=>[endpointAngles[u],endpointAngles[v]]);
      const coords=[[81,98],[209,98],[81,193],[209,193]];
      return mark('disk-four-quadrant-pairs',title+coords.map(([x,y],i)=>sampleDisk(x,y,38,[pairs[i]],t)).join('')+
        formula(359,112,[['4','6'],' = ',['2','3']],part(t,0,.56),25)+
        formula(359,195,['25 × 2 × ',['2','3'],' = ',['100','3']],part(t,.44,1),19));
    }
    if(step===3){
      const a=endpointAngles;
      return mark('disk-alternating-endpoints',title+
        sampleDisk(65,135,45,[[a[0],a[2]],[a[1],a[3]]],t)+
        sampleDisk(185,135,45,[[a[0],a[1]],[a[2],a[3]]],t)+
        sampleDisk(313,135,45,[[.42,a[2]],[1.13,a[1]]],t)+
        sampleDisk(434,135,45,[[1.13,a[2]],[.42,a[1]]],t)+
        segment([273,194],[474,194],C.muted)+
        formula(65,228,['1'],t,23)+formula(185,228,['0'],t,23)+formula(373,225,[['1','2']],t,22));
    }
    if(step===4){
      const pairNames=['12','13','14','23','24','34'];
      const state=(i,j)=>{
        const key=[pairNames[i],pairNames[j]].sort().join('');
        return key==='1324'?'1':key==='1234'||key==='1423'?'0':'½';
      };
      return mark('disk-crossing-probability-table',title+
        pairNames.map((a,i)=>box(62+36*i,48,36,24,a)+box(25,73+25*i,36,25,a)+
          pairNames.map((_,j)=>box(62+36*j,73+25*i,36,25,state(i,j),state(i,j)==='1')).join('')).join('')+
        formula(376,100,[['2 + 30·½','36'],' = ',['17','36']],part(t,0,.60),21)+
        formula(376,197,['300 × ',['17','36'],' = ',['425','3']],part(t,.46,1),19));
    }
    return mark('disk-expected-total',title+
      formula(250,95,['E = 1 + ',['100','3'],' + ',['425','3'],' = 176'],part(t,0,.6),24)+
      formula(250,191,['1 + 27 + 176 = 204'],part(t,.46,1),26));
  }

  const fermatLabels=[
    ['오각형 안의 두 삼각형','두 거리의 합은 BE 이상','삼각형의 거리를 한 선분으로','두 조건을 함께 만족하는 점','거리 합의 최솟값'],
    ['Two triangles inside the pentagon','Two distances add to at least BE','Turn the three distances into a path','One point meets both bounds','Least sum of distances'],
    ['五边形内的两个三角形','两段距离之和至少为 BE','把三段距离连成路径','同一点使两个下界成立','距离总和的最小值']
  ];
  const sqrt3=Math.sqrt(3), fa=[0,0],fb=[7*sqrt3,-7],fc=[7*sqrt3,0],
    fd=[13*sqrt3/7,156/7],fe=[-39*sqrt3/7,169/7],
    fp=[7*sqrt3/2,-21/2],ff=fb.map((x,i)=>mix(x,fe[i],241/722));
  const rotateF=([x,y])=>[x/2+sqrt3*y/2,-sqrt3*x/2+y/2];
  const ferPlot=([x,y])=>[141+4.62*x,161-4.62*y];
  const areaTone=(points,colour)=>fill(points.map(ferPlot),colour);
  function fermatPicture(step,t){
    const [a,b,c,d,e,p,f,f2]=[fa,fb,fc,fd,fe,fp,ff,rotateF(ff)].map(ferPlot);
    const main=outline([a,b,c,d,e]);
    const regions=step===1?areaTone([fa,fb,fc],C.blue)+areaTone([fa,fd,fe],C.teal):'';
    const path=step===3?outline([a,c,p],C.line)+pen(d,f,C.teal,part(t,0,.49))+
      pen(f,f2,C.teal,part(t,.24,.77))+pen(f2,p,C.teal,part(t,.58,1)):'';
    const auxiliary=step===4?[b,e].map((u,i)=>{
      const m=blend(a,u),r=Math.hypot(u[0]-a[0],u[1]-a[1])/2;
      return circle(...m,r,i?C.teal:C.blue);
    }).join('')+segment(a,f,C.muted):'';
    const bounds=step===2||step>=4?pen(b,e,C.teal,t):'';
    const shouldShowF=step>=3;
    const named=[[a,'A',-11,-7],[b,'B',6,18],[c,'C',12,5],[d,'D',12,-2],[e,'E',-11,-9],
      ...(shouldShowF?[[f,'F',-9,-9]]:[]),...(step===3?[[p,'P',8,14],[f2,'F′',12,10]]:[])];
    return regions+auxiliary+main+segment(a,c)+segment(a,d)+bounds+path+
      named.map(([q,n,x,y])=>dot(...q,2.7,{fill:C.ink})+text(q[0]+x,q[1]+y,n,{size:15})).join('');
  }
  function fermatMinimum(step,t,locale){
    const title=label(350,29,fermatLabels[locale][step-1]),diagram=fermatPicture(step,t);
    if(step===1)return mark('fermat-inscribed-triangles',title+diagram+
      formula(367,85,['AC = 7√3'],part(t,0,.45),23)+
      formula(367,143,['AD = 13√3'],part(t,.35,.79),23)+
      formula(367,209,['∠B = ∠E = 60°'],part(t,.63,1),22));
    if(step===2)return mark('fermat-bound-along-be',title+diagram+
      formula(367,84,['cos ∠CAD = ',['1','7']],part(t,0,.48),21)+
      formula(367,150,['BE = 38'],part(t,.35,.79),23)+
      formula(367,216,['BX + EX ≥ 38'],part(t,.62,1),22));
    if(step===3)return mark('fermat-rotate-to-straight-path',title+diagram+
      formula(367,88,['DF + FF′ + F′P'],part(t,0,.49),21)+
      formula(367,144,['= DP'],part(t,.36,.72),23)+formula(367,205,['= 19√3'],part(t,.65,1),25));
    if(step===4)return mark('fermat-two-circumcircles',title+diagram+
      formula(367,91,['∠AFC = ∠AFD = 120°'],part(t,0,.48),18)+
      formula(367,146,['BF ⟂ AF,   EF ⟂ AF'],part(t,.34,.77),20)+
      formula(367,215,['BF + EF = 38'],part(t,.66,1),23));
    return mark('fermat-minimum-sum',title+diagram+
      formula(368,100,['38 + 19√3'],part(t,0,.56),25)+
      formula(368,188,['38 + 19 + 3 = 60'],part(t,.49,1),22));
  }

  const cubeLabels=[
    ['세제곱의 나머지','세제곱이 같은 두 수','두 수만 3의 배수가 아닐 때','세 수 모두 3의 배수일 때','작은 범위에서 세기','두 경우를 더하기','1000으로 나눈 나머지'],
    ['Remainders of cubes','When two cubes agree','Exactly two numbers are units','All three are multiples of 3','Count on the smaller range','Combine the two cases','Remainder modulo 1000'],
    ['立方后的余数','两个立方同余时','恰有两数不是 3 的倍数','三个数都是 3 的倍数','在较小范围内计数','合并两种情况','除以 1000 的余数']
  ];
  function cubeClasses(step,t,locale){
    const title=label(250,34,cubeLabels[locale][step-1]);
    if(step===1){
      const numbers=['0','1','2','3','4','5','6','7','8'], cubes=['0','1','−1','0','1','−1','0','1','−1'];
      return mark('cubes-ninth-residues',title+[numbers,cubes].map((row,i)=>row.map((n,j)=>
        box(43+j*46,68+i*44,46,44,n,i===1&&n!=='0')).join('')).join('')+
        formula(250,208,['a³ ≡ 0, 1, −1 (mod 9)'],t,23));
    }
    if(step===2)return mark('cubes-unique-unit-class',title+
      formula(250,79,['q³−1 = (q−1)(q²+q+1)'],part(t,0,.42),22)+
      formula(250,139,['q ≡ 1 (mod 3) ⇒ q²+q+1 ≡ 3 (mod 9)'],part(t,.32,.77),18)+
      formula(250,214,['q³ ≡ 1 (mod 3ᵏ) ⇒ q ≡ 1 (mod 3ᵏ⁻¹)'],part(t,.67,1),18));
    if(step===3)return mark('cubes-exactly-two-units',title+
      formula(250,88,['3 × 2·3⁵ × 3⁵ × 1'],part(t,0,.57),25)+
      formula(250,192,['= 2·3¹¹'],part(t,.46,1),29));
    if(step===4)return mark('cubes-divide-all-by-three',title+
      formula(250,87,['a³+b³+c³ = 27(A³+B³+C³)'],part(t,0,.39),21)+
      formula(250,154,['3⁷ ÷ 27 = 3⁴'],part(t,.33,.73),24)+
      formula(250,217,['3⁵ ÷ 3³ = 9'],part(t,.64,1),24));
    if(step===5)return mark('cubes-count-smaller-range',title+
      formula(250,79,['3 × 18 × 9 = 486'],part(t,0,.41),22)+
      formula(250,144,[['9³','3'],' = 243'],part(t,.32,.76),23)+
      formula(250,217,['(486 + 243) × 9³ = 3¹²'],part(t,.62,1),22));
    if(step===6)return mark('cubes-total-count',title+
      formula(250,109,['2·3¹¹ + 3¹² = 5·3¹¹'],part(t,0,.57),26)+
      formula(250,196,['= 885735'],part(t,.48,1),27));
    return mark('cubes-final-remainder',title+formula(250,154,['885735 ≡ 735 (mod 1000)'],t,27));
  }

  const scenes={1:baseDivisors,2:shiftedArea,3:flavours,4:latticeSolutions,5:divisibleBy22,6:trapezoid,7:letters,8:complexTangents,9:rotatedParabola,10:numberBlocks,
    11:waveIntersections,12:boundedChamber,13:crossings,14:fermatMinimum,15:cubeClasses};
  for(const [number,steps] of [[1,4],[2,5],[3,3],[4,3],[5,4],[6,4],[7,4],[8,4],[9,4],[10,4],[11,4],[12,4],[13,5],[14,5],[15,7]]){
    scenes[number].stepCount=steps;
    scenes[number].viewBox='0 0 500 262';
  }
  shiftedArea.base=()=>areaBase()+areaNames(false);
  waveIntersections.base=()=>waveDiagram(0,34,-1.14,1.14,0);
  fermatMinimum.base=()=>fermatPicture(0,1);
  window.GFIELDProcessAIMEI2025=Object.freeze(scenes);
})();
