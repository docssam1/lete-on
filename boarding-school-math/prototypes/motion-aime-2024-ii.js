(() => {
  'use strict';
  const {C,text,line,rect,dot,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDInk2023;
  const label=(x,y,value)=>text(x,y,value,{size:17,color:C.muted});
  const formula=(x,y,parts,t,size=22)=>write(x,y,parts,t,{size,color:C.teal});
  const segment=(a,b,color=C.line,width=1.5)=>line(...a,...b,{color,width});
  const pointOn=(p,q,t)=>p.map((x,i)=>mix(x,q[i],t));
  const pen=(a,b,color,t)=>segment(a,pointOn(a,b,t),color,3);
  const box=(x,y,w,h,s,active=false)=>rect(x,y,w,h,{fill:active?C.light:C.paper,stroke:C.line})+
    text(x+w/2,y+h/2+5,s,{size:16,color:active?C.teal:C.ink});
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const poly=(points,color,width)=>points.map((p,i)=>segment(p,points[(i+1)%points.length],color,width)).join('');
  const shade=(points,colour)=>'<polygon points="'+points.map(p=>p.join(',')).join(' ')+'" fill="'+colour+'" fill-opacity=".20"/>';

  const ownershipLabels=[
    ['물건별로 센 인원','한 사람을 처음보다 더 센 횟수','네 가지를 모두 가진 사람' ],
    ['Count the owners of each item','Count beyond the first item','Residents with all four items' ],
    ['按物品统计人数','扣除每人的第一件物品','四种物品都有的人数' ]
  ];
  const itemLabels=[
    ['반지','골프채','삽','사탕'],
    ['Ring','Golf clubs','Spade','Candy'],
    ['戒指','高尔夫球杆','铲子','糖果']
  ];
  function extraItems(step,t,locale){
    const title=label(250,31,ownershipLabels[locale][step-1]);
    if(step===1)return mark('ownership-count-items',title+
      [195,367,562,900].map((n,i)=>{
        const y=53+i*37;
        return text(120,y+17,itemLabels[locale][i],{size:16,anchor:'end'})+
          rect(132,y,205*n/900*part(t,i*.13,.6+i*.13),24,{fill:i===3?C.teal:C.line,stroke:'none'})+
          text(363,y+17,String(n),{size:18});
      }).join('')+formula(250,222,['195 + 367 + 562 + 900 = 2024'],t,19));
    if(step===2){
      const data=[['1','2','3','4'],['0','1','2','3'],['?','437','234','n']];
      return mark('ownership-extra-count-table',title+data.map((row,i)=>row.map((n,j)=>
        box(68+j*91,57+i*40,91,40,n,i===1)).join('')).join('')+
        formula(250,218,['2024 − 900 = 1124'],t,23));
    }
    return mark('ownership-all-four',title+
      formula(250,91,['437 + 2×234 + 3n = 1124'],part(t,0,.48),23)+
      formula(250,157,['3n = 219'],part(t,.34,.78),23)+
      formula(250,219,['n = 73'],part(t,.65,1),26));
  }

  const medianLabels=[
    ['가운데 두 수를 살펴보기','9가 세 번 나오는 경우','9가 두 번 나오고 다른 수가 네 개','9가 두 번 나오고 다른 수가 두 개','각 수의 제곱합'],
    ['Look at the two middle entries','Three copies of 9','Two nines and four other entries','Two nines and two other entries','Sum of the squares'],
    ['看中间两个数','9 出现三次','两个 9 和另外四个数','两个 9 和另外两个数','各项的平方和']
  ];
  const tileRow=(items,y,active=[])=>{
    const width=57,left=(500-items.length*width)/2;
    return items.map((v,i)=>box(left+i*width,y,width,43,v,active.includes(i))).join('');
  };
  function listMedian(step,t,locale){
    const title=label(250,35,medianLabels[locale][step-1]);
    if(step===1)return mark('median-even-number-of-entries',title+
      tileRow(['…','a','b','…'],92,[1,2])+formula(250,207,[['a+b','2']],t,26));
    if(step===2)return mark('median-three-nines-rejected',title+
      tileRow(['3','9','9','9'],62,[1,2])+tileRow(['1','1','1','9','9','9'],124,[1,2,3,4])+
      formula(250,220,['30 − 3×9 = 3'],t,23));
    if(step===3)return mark('median-four-distinct-others',title+
      tileRow(['1','2','3','6','9','9'],62,[2,3])+tileRow(['1','2','4','5','9','9'],124,[2,3])+
      formula(250,222,[['3+6','2'],' = ',['4+5','2'],' = ',['9','2']],t,24));
    if(step===4)return mark('median-two-distinct-others',title+
      tileRow(['5','7','9','9'],77,[1,2])+formula(250,166,['a+b=12,    6<b<9'],part(t,0,.55),23)+
      formula(250,226,[['7+9','2'],' = 8'],part(t,.47,1),24));
    return mark('median-sum-of-squares',title+
      formula(250,112,['5² + 7² + 9² + 9²'],part(t,0,.63),26)+formula(250,195,['= 236'],part(t,.51,1),27));
  }

  const gridLabels=[
    ['세 세로줄 모두 합이 9','윗줄 숫자의 합','막대 두 개로 여덟 개 나누기','두 조건을 만족하는 배치 수'],
    ['Each vertical pair adds to 9','Sum of the top digits','Split eight counters with two bars','Number of valid grids'],
    ['每列两数之和都是 9','上排数字的和','用两根隔板划分八个点','符合条件的网格数']
  ];
  function digitGrid(x,y,top,bottom,highlight){
    return [top,bottom].map((row,i)=>row.map((v,j)=>box(x+j*53,y+i*41,53,41,v,highlight.includes(j))).join('')).join('');
  }
  function complementaryGrid(step,t,locale){
    const title=label(250,34,gridLabels[locale][step-1]);
    if(step===1)return mark('digits-no-carry',title+digitGrid(96,78,['0','0','8'],['9','9','1'],[2])+
      formula(359,92,['8 + 1 = 9'],part(t,0,.54),23)+formula(359,166,['008 + 991 = 999'],part(t,.42,1),20));
    if(step===2)return mark('digits-top-row-sum',title+digitGrid(62,79,['a','b','c'],['9−a','9−b','9−c'],[])+
      formula(365,89,['10S+(27−S)=99'],part(t,0,.56),20)+formula(365,174,['S=8'],part(t,.48,1),26));
    if(step===3){
      const dots=Array.from({length:8},(_,i)=>dot(65+i*49+(i>=2?17:0)+(i>=5?17:0),118,6,{fill:C.teal})).join('');
      return mark('digits-eight-counters',title+dots+segment([143,93],[143,144],C.blue,2.5)+segment([307,93],[307,144],C.blue,2.5)+
        formula(250,202,['2 + 3 + 3 = 8'],t,25));
    }
    return mark('digits-stars-bars-count',title+digitGrid(67,79,['2','3','3'],['7','6','6'],[])+
      formula(358,101,['C(10,2)'],part(t,0,.58),26)+formula(358,188,['= 45'],part(t,.50,1),27));
  }

  const logLabels=[
    ['로그 식을 세 일차식으로','세 식을 더하기','세 값을 하나씩 구하기','절댓값과 분자·분모의 합'],
    ['Three linear equations','Add the three equations','Find all three values','Absolute value and final sum'],
    ['把对数式化成三个一次式','把三个等式相加','分别求出三个值','绝对值与分子分母之和']
  ];
  const logRows=[['a−b−c = ',['1','2']],['b−a−c = ',['1','3']],['c−a−b = ',['1','4']]];
  function logSum(step,t,locale){
    const title=label(250,35,logLabels[locale][step-1]);
    if(step===1)return mark('logs-linear-system',title+
      logRows.map((row,i)=>formula(250,80+i*70,row,part(t,i*.20,.54+i*.20),24)).join(''));
    if(step===2)return mark('logs-add-all-three',title+
      formula(250,111,['−(a+b+c) = ',['1','2'],' + ',['1','3'],' + ',['1','4']],part(t,0,.64),23)+
      formula(250,211,['a+b+c = −', ['13','12']],part(t,.48,1),24));
    if(step===3)return mark('logs-solve-values',title+
      formula(250,86,['2a=', ['1','2'],' − ',['13','12']],part(t,0,.48),23)+
      formula(250,197,['a=−',['7','24'],'  b=−',['3','8'],'  c=−',['5','12']],part(t,.44,1),22));
    return mark('logs-weighted-sum',title+
      formula(250,90,['|4a+3b+2c| = ',['25','8']],part(t,0,.66),24)+
      formula(250,193,['25 + 8 = 33'],part(t,.53,1),27));
  }

  const cornerLabels=[
    ['육각형을 둘러싼 삼각형','잘린 모서리의 닮음비','길이가 200인 변의 세 조각','육각형의 한 변'],
    ['The triangle around the hexagon','Scale of a cut-off corner','Three pieces along the 200 side','Side length of the hexagon'],
    ['围在六边形外的三角形','角落三角形的相似比','长度为 200 的边分成三段','六边形的边长']
  ];
  const P=200,Q=240,R=300,sHex=80;
  const xy=([x,y])=>[50+.74*x,233-.74*y];
  const rawU=[0,0],rawV=[P,0],rawW=[181,Math.sqrt(R*R-181*181)];
  const [u,v,w]=[rawU,rawV,rawW].map(xy);
  const [ha,hb,hc,hd,he,hf]=[
    pointOn(rawU,rawV,sHex/Q),pointOn(rawU,rawV,1-sHex/R),
    pointOn(rawV,rawW,sHex/R),pointOn(rawV,rawW,1-sHex/P),
    pointOn(rawW,rawU,sHex/P),pointOn(rawW,rawU,1-sHex/Q)
  ].map(xy);
  function hexDrawing(step,t){
    const sideLabels=[[u,v,0,19,'200'],[v,w,16,-6,'240'],[w,u,-13,3,'300']].map(([x,y,dx,dy,n])=>{
      const p=pointOn(x,y,.53);
      return text(p[0]+dx,p[1]+dy,n,{size:15});
    }).join('');
    const fill=step===2?shade([hb,v,hc],C.teal):step>=4?shade([ha,hb,hc,hd,he,hf],C.teal):'';
    const segments=step===3?pen(u,ha,C.blue,t)+pen(ha,hb,C.teal,t)+pen(hb,v,C.gold,t):'';
    return fill+poly([u,v,w],C.muted,1.6)+sideLabels+poly([ha,hb,hc,hd,he,hf],C.ink,1.7)+segments+
      [[ha,'A',-2,-11],[hb,'B',3,-11],[hc,'C',-12,0],[hd,'D',-10,1],[he,'E',-2,16],[hf,'F',8,17]].map(([p,n,dx,dy])=>
        dot(...p,2.2,{fill:C.ink})+text(p[0]+dx,p[1]+dy,n,{size:14})).join('');
  }
  function parallelHexagon(step,t,locale){
    const title=label(356,29,cornerLabels[locale][step-1]), diagram=hexDrawing(step,t);
    if(step===1)return mark('hexagon-extended-sides',title+diagram+
      formula(359,95,['AB ∥ DE'],part(t,0,.42),23)+formula(359,151,['CD ∥ FA'],part(t,.32,.76),23)+
      formula(359,208,['EF ∥ BC'],part(t,.66,1),23));
    if(step===2)return mark('hexagon-corner-similarity',title+diagram+
      formula(359,91,[['BC','300'],' = ',['s','300']],part(t,0,.56),23)+
      formula(359,179,['200 × ',['s','300']],part(t,.50,1),23));
    if(step===3)return mark('hexagon-three-pieces',title+diagram+
      formula(359,84,['200 = ', ['200s','240'],' + s + ',['200s','300']],part(t,0,.58),19)+
      formula(359,181,[['s','240'],' + ',['s','200'],' + ',['s','300'],' = 1'],part(t,.45,1),21));
    return mark('hexagon-side-length',title+diagram+
      formula(359,95,['s × ',['15','1200'],' = 1'],part(t,0,.58),23)+formula(359,190,['s = 80'],part(t,.50,1),26));
  }

  const binaryLabels=[
    ['최댓값을 먼저 정하기','2024를 2의 거듭제곱으로 나타내기','선택한 지수에서 원소 찾기','집합 A의 원소의 합'],
    ['Choose the maximum first','Write 2024 in binary','Recover the elements of A','Sum of the elements of A'],
    ['先固定最大元素','把 2024 写成二进制','从指数还原 A 的元素','集合 A 的元素之和']
  ];
  const onBits=[10,9,8,7,6,5,3];
  function binaryRow(application){
    const data=Array.from({length:11},(_,i)=>10-i);
    return data.map((n,i)=>box(30+i*40,76,40,38,String(n),false)+
      box(30+i*40,114,40,43,application?(onBits.includes(n)?String(n+1):'–'):(onBits.includes(n)?'1':'0'),onBits.includes(n))).join('');
  }
  function maximumSubsets(step,t,locale){
    const title=label(250,36,binaryLabels[locale][step-1]);
    if(step===1){
      const subsets=['∅','1','2','3','1,2','1,3','2,3','1,2,3'];
      return mark('max-subsets-fixed-maximum',title+subsets.map((s,i)=>
        box(52+i%4*99,57+Math.floor(i/4)*37,99,37,'{'+(s==='∅'?'4':s+',4')+'}',i===0)).join('')+
        formula(250,156,['a = 4:  2³ = 8'],part(t,0,.45),21)+
        formula(250,221,['a:  2ᵃ⁻¹'],part(t,.42,1),25));
    }
    if(step===2)return mark('max-subsets-binary-bits',title+binaryRow(false)+formula(250,225,['2024 = (11111101000)₂'],t,23));
    if(step===3)return mark('max-subsets-from-exponents',title+binaryRow(true)+formula(250,220,['a − 1 = n   ⇒   a = n + 1'],t,23));
    return mark('max-subsets-element-sum',title+
      formula(250,104,['A = {4,6,7,8,9,10,11}'],part(t,0,.57),24)+
      formula(250,196,['4 + 6 + 7 + 8 + 9 + 10 + 11 = 55'],part(t,.52,1),21));
  }

  const replacementsLabels=[
    ['한 자리씩 1로 바꾸기','네 수를 더해 원래 수의 나머지 구하기','각 자리의 가능한 숫자','가장 큰 수의 몫과 나머지'],
    ['Replace one digit at a time','Add the four replacements','Possible digits in each place','Quotient and remainder'],
    ['逐位改成 1','把四个改后的数相加','每个数位可取的数字','最大数的商和余数']
  ];
  function replacedDigits(step,t,locale){
    const title=label(250,35,replacementsLabels[locale][step-1]);
    if(step===1){
      const digits=['a','b','c','d'];
      return mark('digits-four-replacements',title+digits.map((_,i)=>digits.map((n,j)=>
        box(138+j*56,49+i*33,56,33,i===j?'1':n,i===j)).join('')).join('')+
        formula(250,207,['N ≡ 6(a−1) ≡ 2(b−1)'],part(t,0,.6),19)+
        formula(250,240,['≡ 3(c−1) ≡ d−1 (mod 7)'],part(t,.43,1),20));
    }
    if(step===2)return mark('digits-add-four-replacements',title+
      formula(250,105,['3N + 1111 ≡ 0 (mod 7)'],part(t,0,.59),24)+
      formula(250,195,['N ≡ 3 (mod 7)'],part(t,.44,1),25));
    if(step===3){
      const table=[['a','b','c','d'],['5','6','2,9','4'],['5','6','9','4']];
      return mark('digits-choose-largest-residues',title+table.map((r,i)=>r.map((n,j)=>
        box(58+96*j,57+42*i,96,42,n,i===2)).join('')).join('')+
        formula(250,220,['N = 5694'],t,27));
    }
    return mark('digits-verify-all-replacements',title+
      formula(250,84,['1694, 5194, 5614, 5691'],part(t,0,.47),24)+
      formula(250,153,['5694 = 5×1000 + 694'],part(t,.34,.78),23)+
      formula(250,220,['5 + 694 = 699'],part(t,.65,1),26));
  }

  const torusLabels=[
    ['회전축을 지나는 단면','구의 안쪽에서 접할 때','구의 바깥쪽에서 접할 때','두 접촉 원의 반지름 차'],
    ['Cross-section through the axis','Internal tangency','External tangency','Difference of the contact radii'],
    ['通过旋转轴的截面','内切时','外切时','两个接触圆的半径之差']
  ];
  const ringDot=(p,r,color)=>dot(...p,r,{fill:'none',stroke:color,width:1.6});
  function torusSection(outer,t,highlight){
    const d=outer?14:8,h=Math.sqrt(d*d-36);
    const plane=([x,y])=>[135+7*x,209-7*(y+10)];
    const o=plane([0,0]),c=plane([6,h]),c2=plane([-6,h]),p=plane([66/d,11*h/d]);
    const zero=plane([0,11*h/d]);
    const drawing=segment(plane([0,-11]),plane([0,17]),C.muted)+
      ringDot(o,77,C.ink)+ringDot(c,21,C.blue)+ringDot(c2,21,C.blue)+
      dot(...o,3,{fill:C.ink})+dot(...c,3,{fill:C.blue})+dot(...c2,3,{fill:C.blue});
    return drawing+(highlight?
      pen(o,c,C.teal,part(t,0,.55))+pen(zero,p,C.gold,part(t,.40,.94))+dot(...p,3,{fill:C.ink})+
      text(o[0]-12,o[1]+12,'O',{size:15})+text(c[0]+13,c[1]+5,'C',{size:15}):'');
  }
  function contactRadii(step,t,locale){
    const title=label(350,33,torusLabels[locale][step-1]);
    if(step===1)return mark('torus-axial-cross-section',title+torusSection(false,1,false)+
      formula(356,97,['r = 3'],part(t,0,.42),24)+formula(356,154,['R = 11'],part(t,.31,.75),24)+
      formula(356,215,['d = 6'],part(t,.63,1),23));
    if(step===2)return mark('torus-internal-contact',title+torusSection(false,t,true)+
      formula(358,91,['OC=11−3=8'],part(t,0,.55),22)+formula(358,181,['rᵢ = ',['11','8'],'×6 = ',['33','4']],part(t,.48,1),22));
    if(step===3)return mark('torus-external-contact',title+torusSection(true,t,true)+
      formula(358,91,['OC=11+3=14'],part(t,0,.55),22)+formula(358,181,['rₒ = ',['11','14'],'×6 = ',['33','7']],part(t,.48,1),22));
    return mark('torus-difference',label(250,43,torusLabels[locale][3])+
      formula(250,105,[['33','4'],' − ',['33','7'],' = ',['99','28']],part(t,0,.57),25)+
      formula(250,204,['99 + 28 = 127'],part(t,.50,1),27));
  }

  const chipLabels=[
    ['빈 행이나 열이 있으면 더 놓을 수 있어요','행과 열의 색이 같은 칸','두 색을 모두 쓰는 경우','전체 배치 수'],
    ['An empty row allows another chip','Fill cells where row and column agree','When both colours are used','Number of maximal placements'],
    ['若有空行就能再放一枚','行与列颜色相同的格子','两种颜色都出现时','无法再加棋子的铺法数']
  ];
  const rowColours=[1,0,1,0,0],columnColours=[1,1,0,0,1];
  const chip=(x,y,c)=>dot(x,y,8,{fill:c?C.ink:C.paper,stroke:C.ink,width:1.55});
  function chipGrid(empty){
    const x=83,y=65,w=30;
    const rows=rowColours.map((r,i)=>columnColours.map((c,j)=>{
      const xx=x+j*w,yy=y+i*w, candidate=empty&&i===2&&j===1;
      return rect(xx,yy,w,w,{fill:candidate?C.light:C.paper,stroke:C.line})+
        (r===c&&(!empty||i!==2)||candidate?chip(xx+w/2,yy+w/2,c):'');
    }).join('')).join('');
    const tags=rowColours.map((r,i)=>!empty||i!==2?chip(x-14,y+(i+.5)*w,r):'').join('')+
      columnColours.map((c,i)=>chip(x+(i+.5)*w,y-13,c)).join('');
    return rows+tags;
  }
  function maximalChips(step,t,locale){
    const title=label(250,29,chipLabels[locale][step-1]);
    if(step===1)return mark('chips-empty-row-can-be-filled',title+chipGrid(true)+pen([309,140],[146,140],C.teal,t));
    if(step===2)return mark('chips-fill-equal-colours',title+chipGrid(false)+
      formula(369,118,['Rᵢ = Cⱼ'],part(t,0,.57),24)+formula(369,186,['i, j ∈ {1,…,5}'],part(t,.48,1),21));
    if(step===3)return mark('chips-two-colour-configurations',title+chipGrid(false)+
      formula(369,103,['2⁵ − 2 = 30'],part(t,0,.59),23)+formula(369,186,['30 × 30 = 900'],part(t,.49,1),22));
    return mark('chips-count-maximal-placement',title+
      formula(250,109,['1 + 1 + (2⁵−2)²'],part(t,0,.58),27)+formula(250,192,['= 902'],part(t,.49,1),27));
  }

  const incenterLabels=[
    ['내심 I와 외심 O','각 A의 절반과 사인','변 BC와 반둘레','삼각형 넓이를 두 식으로'],
    ['Incentre I and circumcentre O','Half of angle A and its sine','Side BC and semiperimeter','Two expressions for the area'],
    ['内心 I 与外心 O','A 的半角及其正弦','边 BC 与半周长','用两式表示三角形面积']
  ];
  const IA=Math.sqrt(156),OI=Math.sqrt(13),halfSin=Math.sqrt(3/13),halfCos=Math.sqrt(10/13);
  const ia=[0,0],ii=[IA,0],io=[IA,OI],lens=[1,-1].map(sign=>2*(IA*halfCos+sign*OI*halfSin));
  const ib=[lens[0]*halfCos,lens[0]*halfSin],ic=[lens[1]*halfCos,-lens[1]*halfSin];
  const inPlot=([x,y])=>[55+7.2*x,146-7.2*y], tangent=[IA*halfCos*halfCos,IA*halfCos*halfSin];
  function incenterArt(step,t){
    const [a,b,c,i,o,touch]=[ia,ib,ic,ii,io,tangent].map(inPlot);
    const figure=poly([a,b,c],C.ink,1.7)+ringDot(i,43.2,C.teal)+ringDot(o,93.6,C.line);
    const active=step===1?pen(a,i,C.teal,t)+pen(i,o,C.blue,t)+segment(a,o,C.line):
      step===2?pen(i,touch,C.blue,t)+segment(a,i,C.teal)+dot(...touch,2.9,{fill:C.ink}):
      step===3?pen(b,c,C.teal,t):'';
    return figure+active+
      [[a,'A',-12,7],[b,'B',13,-4],[c,'C',9,13],[i,'I',-10,15],[o,'O',11,-6]].map(([q,n,dx,dy])=>
        dot(...q,2.8,{fill:C.ink})+text(q[0]+dx,q[1]+dy,n,{size:15})).join('');
  }
  function productFromCenters(step,t,locale){
    const title=label(369,30,incenterLabels[locale][step-1]),figure=incenterArt(step,t);
    if(step===1)return mark('incenter-perpendicular-centres',title+figure+
      formula(371,91,['OI² = R²−2Rr'],part(t,0,.56),21)+
      formula(371,184,['IA² = 2Rr = 156'],part(t,.46,1),20));
    if(step===2)return mark('incenter-half-angle',title+figure+
      formula(366,85,['sin²(',['A','2'],') = ',['3','13']],part(t,0,.58),20)+
      formula(369,185,['sin A = ',['2√30','13']],part(t,.46,1),22));
    if(step===3)return mark('incenter-opposite-side',title+figure+
      formula(368,91,['a = 4√30'],part(t,0,.4),22)+formula(368,145,['s − a = 2√30'],part(t,.32,.73),21)+
      formula(368,204,['s = 6√30'],part(t,.64,1),22));
    return mark('incenter-product-area',title+figure+
      formula(368,90,['rs = ',['1','2'],' bc sin A'],part(t,0,.52),21)+
      formula(368,184,['bc = ',['2rs','sin A'],' = 468'],part(t,.47,1),22));
  }

  const tripleLabels=[
    ['대칭식의 공통 구조','100을 빼서 인수로 만들기','한 좌표가 100인 세 경우','공통인 점을 한 번만 세기'],
    ['Rewrite the symmetric expression','Factor using 100','Three cases with one coordinate fixed','Count the shared point once'],
    ['改写对称式','用 100 构造因式','一个坐标等于 100 的三类点','公共点只计一次']
  ];
  const triCorners=[[37,214],[228,214],[132.5,48.6]];
  const triMap=(a,b,c)=>[0,1].map(i=>(a*triCorners[0][i]+b*triCorners[1][i]+c*triCorners[2][i])/300);
  const sliceCoordinates=[
    [[100,200,0],[100,0,200]],
    [[200,100,0],[0,100,200]],
    [[200,0,100],[0,200,100]]
  ];
  function triplePicture(t){
    const colors=[C.teal,C.blue,C.gold];
    return poly(triCorners,C.muted,1.55)+sliceCoordinates.map(([p,q],i)=>{
      const from=triMap(...p),to=triMap(...q),progress=part(t,i*.13,.74+i*.13);
      const samples=Array.from({length:9},(_,j)=>j/8).filter(offset=>offset<=progress);
      return pen(from,to,colors[i],progress)+samples.map(offset=>
        dot(...pointOn(from,to,offset),1.85,{fill:colors[i]})).join('');
    }).join('')+
      dot(...triMap(100,100,100),4.2,{fill:C.ink})+
      [[0,'a',-9,14],[1,'b',12,13],[2,'c',10,3]].map(([i,n,dx,dy])=>text(triCorners[i][0]+dx,triCorners[i][1]+dy,n,{size:15})).join('');
  }
  function symmetricTriples(step,t,locale){
    const title=label(250,34,tripleLabels[locale][step-1]);
    if(step===1)return mark('triples-symmetric-products',title+
      formula(250,90,['q = ab+bc+ca,   p = abc'],part(t,0,.42),22)+
      formula(250,147,['300q − 3p = 6000000'],part(t,.32,.74),22)+
      formula(250,215,['100q − p = 2000000'],part(t,.63,1),24));
    if(step===2)return mark('triples-factor-one-hundred',title+
      formula(250,93,['(100−a)(100−b)(100−c)'],part(t,0,.44),24)+
      formula(250,148,['= 100q − p − 2000000'],part(t,.33,.76),23)+
      formula(250,216,['= 0'],part(t,.65,1),27));
    if(step===3)return mark('triples-three-slices',title+triplePicture(t)+
      formula(361,97,['a = 100  ⇒  b+c=200'],part(t,0,.55),20)+
      formula(361,191,['201 + 201 + 201'],part(t,.43,1),23));
    return mark('triples-shared-point',title+triplePicture(1)+
      formula(361,92,['(100,100,100)'],part(t,0,.51),23)+
      formula(361,184,['603 − 2 = 601'],part(t,.47,1),24));
  }

  const unitLabels=[
    ['길이가 1인 축 사이의 선분','산술평균과 기하평균','AB에서만 등호가 성립','원점에서 C까지의 거리의 제곱'],
    ['Unit segments between the axes','Arithmetic and geometric means','Equality only on AB','Squared distance from O to C'],
    ['两轴之间的单位线段','算术平均数与几何平均数','仅在 AB 上取等号','从 O 到 C 的距离平方']
  ];
  const ux=([x,y])=>[36+178*x,229-178*y];
  const unitC=[1/8,3*Math.sqrt(3)/8];
  function envelope(t,highlight){
    const angles=[12,23,34,45,52,60,67,76,86];
    const lines=angles.map(a=>{
      const r=a*Math.PI/180;
      const p=ux([Math.cos(r),0]),q=ux([0,Math.sin(r)]);
      return a===60?pen(p,q,C.teal,t):segment(p,q,C.line);
    }).join('');
    const curve=Array.from({length:40},(_,i)=>{
      const point=k=>ux([Math.cos(k*Math.PI/80)**3,Math.sin(k*Math.PI/80)**3]);
      return segment(point(i),point(i+1),C.blue,1.4);
    }).join('');
    const [o,c]=[[0,0],unitC].map(ux);
    return segment(o,ux([1.10,0]),C.ink)+segment(o,ux([0,1.06]),C.ink)+lines+
      text(o[0]-11,o[1]+16,'O',{size:16})+text(ux([.5,0])[0],242,'A',{size:15})+
      text(ux([0,Math.sqrt(3)/2])[0]-11,ux([0,Math.sqrt(3)/2])[1]-6,'B',{size:15})+
      (highlight?curve+dot(...c,4,{fill:C.ink})+text(c[0]+16,c[1]-7,'C',{size:16})+
        (highlight===2?pen(o,c,C.gold,t):''):'');
  }
  function unitEnvelope(step,t,locale){
    const title=label(250,30,unitLabels[locale][step-1]);
    if(step===1)return mark('envelope-axis-intercepts',title+envelope(t,0)+
      formula(366,94,[['x','cos θ'],' + ',['y','sin θ'],' = 1'],part(t,0,.60),22)+
      formula(366,196,['AB: θ=60°'],part(t,.43,1),23));
    if(step===2)return mark('envelope-amgm',title+
      formula(250,83,[['2x','cos θ'],' + cos²θ ≥ 3∛(x²)'],part(t,0,.43),21)+
      formula(250,150,[['2y','sin θ'],' + sin²θ ≥ 3∛(y²)'],part(t,.30,.76),21)+
      formula(250,221,['x = cos³θ,    y = sin³θ'],part(t,.65,1),23));
    if(step===3)return mark('envelope-unique-contact',title+envelope(1,1)+
      formula(366,89,['C = (',['1','8'],', ',['3√3','8'],')'],part(t,0,.58),22)+
      formula(366,192,[['x','cos θ'],' + ',['y','sin θ'],' ≥ 1'],part(t,.48,1),22));
    return mark('envelope-distance-squared',title+envelope(t,2)+
      formula(367,91,['OC² = ',['1+27','64'],' = ',['7','16']],part(t,0,.58),21)+
      formula(366,186,['7 + 16 = 23'],part(t,.49,1),25));
  }

  const unityLabels=[
    ['단위원 위의 열세 근','두 켤레복소수로 묶기','거듭제곱 계산','켤레복소수의 곱과 나머지'],
    ['Thirteen roots on the unit circle','Regroup at two conjugates','Evaluate the powers','Conjugate product and remainder'],
    ['单位圆上的十三个根','按两个共轭复数整理','计算幂','共轭复数的乘积与余数']
  ];
  function unityArt(t,conjugates){
    const o=[135,141],r=73;
    const axes=segment([26,141],[241,141])+segment([135,39],[135,240]);
    const roots=Array.from({length:13},(_,k)=>{
      const a=2*Math.PI*k/13;
      return dot(o[0]+r*Math.cos(a),o[1]-r*Math.sin(a),3,{fill:k/13<t?C.teal:C.line});
    }).join('');
    const points=conjugates?[[208,68,'1+i'],[208,214,'1−i']].map(([x,y,n])=>
      dot(x,y,3.4,{fill:C.gold})+text(x+12,y+4,n,{size:15,anchor:'start'})).join(''):'';
    return axes+ringDot(o,r,C.muted)+roots+points;
  }
  function unitRoots(step,t,locale){
    const title=label(250,30,unityLabels[locale][step-1]);
    if(step===1)return mark('unity-all-thirteen-roots',title+unityArt(t,false)+
      formula(375,90,['z¹³ − 1'],part(t,0,.5),24)+
      formula(375,166,['= ∏ (z−ωᵏ)'],part(t,.43,1),24));
    if(step===2)return mark('unity-conjugate-factorization',title+unityArt(1,true)+
      formula(376,85,['z²−2z+2'],part(t,0,.36),22)+
      formula(375,137,['=(z−1−i)(z−1+i)'],part(t,.30,.73),18)+
      formula(375,210,['∏ (ωᵏ−α) = 1−α¹³'],part(t,.63,1),18));
    if(step===3)return mark('unity-thirteenth-power',title+
      formula(250,82,['(1+i)² = 2i'],part(t,0,.44),24)+
      formula(250,145,['(1+i)¹³ = (2i)⁶(1+i)'],part(t,.30,.75),23)+
      formula(250,214,['= −64 − 64i'],part(t,.64,1),24));
    return mark('unity-final-conjugate-product',title+
      formula(250,76,['(65+64i)(65−64i)'],part(t,0,.44),24)+
      formula(250,143,['= 65²+64² = 8321'],part(t,.33,.75),24)+
      formula(250,210,['8321 ≡ 321 (mod 1000)'],part(t,.61,1),22));
  }

  const baseSquareLabels=[
    ['두 자리 수를 식으로 나타내기','연속한 두 수에 소인수를 나누기','가능한 자릿수 합의 개수','가장 작은 밑'],
    ['Write a two-digit number algebraically','Assign each prime power','Count the possible digit sums','Smallest possible base'],
    ['用式子表示两位数','分配各个质数幂','数出可能的数字和','最小的进制底数']
  ];
  function basesAndSquares(step,t,locale){
    const title=label(250,33,baseSquareLabels[locale][step-1]);
    if(step===1)return mark('base-square-place-values',title+
      box(157,56,93,44,'x',true)+box(250,56,93,44,'y')+
      formula(250,148,['s = x+y   n = xb+y = s²'],part(t,0,.58),22)+
      formula(250,217,['s(s−1)=x(b−1)'],part(t,.51,1),24));
    if(step===2)return mark('base-square-prime-power-choice',title+
      ['p₁ᵃ','p₂ᵇ','…','pₖᶜ'].map((n,i)=>box(58+i*95,66,95,43,n,true)).join('')+
      formula(250,158,['s ≡ 0, 1'],part(t,0,.60),25)+
      formula(250,225,['2ᵏ'],part(t,.48,1),27));
    if(step===3)return mark('base-square-exclude-one',title+
      formula(250,89,['s ∈ {2, …, b−1}'],part(t,0,.43),24)+
      formula(250,149,['2ᵏ − 1 > 10'],part(t,.30,.75),24)+
      formula(250,219,['k ≥ 4'],part(t,.61,1),27));
    return mark('base-square-least-base',title+
      formula(250,112,['b−1 = 2×3×5×7 = 210'],part(t,0,.59),24)+formula(250,200,['b = 211'],part(t,.46,1),27));
  }

  const twelveLabels=[
    ['정십이각형 안의 직사각형','네 꼭짓점이 대각선 위에 있는 조건','한 방향에 현이 다섯 개일 때','한 방향에 현이 여섯 개일 때','모든 방향의 직사각형 수'],
    ['Rectangles in a dodecagon','Keep all four corners on the chords','Five chords in each direction','Six chords in each direction','Count across all directions'],
    ['正十二边形内的长方形','四个顶点都在线段上的条件','每个方向有五条弦','每个方向有六条弦','计入所有方向的长方形']
  ];
  const polygon12=(centre,r,angle)=>Array.from({length:12},(_,k)=>{
    const a=angle+k*Math.PI/6;return [centre[0]+r*Math.cos(a),centre[1]-r*Math.sin(a)];
  });
  function twelveHatching(cx,cy,r,odd,selection){
    const points=polygon12([cx,cy],r,odd?Math.PI/12:0);
    const values=odd?[15,45,75].map(n=>Math.sin(n*Math.PI/180)):[0,.5,Math.sqrt(3)/2];
    const levels=[...values.slice(1-Number(odd)).map(v=>-v),...values];
    const chord=(d,horizontal)=>{
      const l=r*Math.sqrt(1-d*d),s=d*r;
      return horizontal?segment([cx-l,cy-s],[cx+l,cy-s],C.line):segment([cx+s,cy-l],[cx+s,cy+l],C.line);
    };
    const frame=poly(points,C.ink,1.5);
    const pairs=odd?[-values[0],values[0],-values[1],values[1]]:[-.5,.5,0,Math.sqrt(3)/2];
    const coords=[[pairs[0],pairs[2]],[pairs[1],pairs[2]],[pairs[1],pairs[3]],[pairs[0],pairs[3]]].map(([x,y])=>[cx+r*x,cy-r*y]);
    return levels.map(d=>chord(d,true)+chord(d,false)).join('')+frame+
      (selection?shade(coords,C.teal)+poly(coords,C.teal,2.5):'');
  }
  function dodecagonRectangles(step,t,locale){
    const title=label(250,29,twelveLabels[locale][step-1]);
    if(step===1)return mark('dodecagon-two-direction-families',title+
      twelveHatching(132,130,71,false,1)+twelveHatching(368,130,71,true,1)+
      label(132,227,['각 방향 다섯 현','Five chords each','各有五条弦'][locale])+
      label(368,227,['각 방향 여섯 현','Six chords each','各有六条弦'][locale]));
    if(step===2)return mark('dodecagon-corner-fit',title+twelveHatching(139,141,84,false,1)+
      formula(366,91,['D₁ ≤ √(1−D₂²)'],part(t,0,.58),21)+
      formula(366,184,['D₂ ≤ √(1−D₁²)'],part(t,.47,1),21));
    if(step===3){
      const vals=[['N','7','3'],['7','0','21'],['3','21','9']];
      return mark('dodecagon-even-family-count',title+vals.map((row,i)=>row.map((n,j)=>
        box(45+67*j,60+44*i,67,44,n,i>0&&j>0&&n!=='0')).join('')).join('')+
        formula(368,77,['D = ',['√3','2'],'  ⇒  7'],part(t,0,.44),21)+
        formula(368,142,['D = ',['1','2'],'  ⇒  3'],part(t,.30,.76),21)+
        formula(368,216,['21+21+9 = 51'],part(t,.62,1),21));
    }
    if(step===4){
      const vals=[['N','1','5','9'],['1','1','5','9'],['5','5','25','0'],['9','9','0','0']];
      return mark('dodecagon-odd-family-count',title+vals.map((row,i)=>row.map((n,j)=>
        box(44+58*j,58+39*i,58,39,n,i>0&&j>0&&n!=='0')).join('')).join('')+
        formula(379,79,['sin 15°  ⇒  1'],part(t,0,.40),18)+
        formula(379,120,['sin 45°  ⇒  5'],part(t,.25,.58),18)+
        formula(379,161,['sin 75°  ⇒  9'],part(t,.45,.78),18)+
        formula(379,218,['1+10+18+25 = 54'],part(t,.63,1),19));
    }
    return mark('dodecagon-total-count',title+
      formula(250,108,['3 × (51+54)'],part(t,0,.61),27)+formula(250,197,['= 315'],part(t,.48,1),29));
  }

  const scenes={1:extraItems,2:listMedian,3:complementaryGrid,4:logSum,5:parallelHexagon,6:maximumSubsets,7:replacedDigits,
    8:contactRadii,9:maximalChips,10:productFromCenters,11:symmetricTriples,12:unitEnvelope,
    13:unitRoots,14:basesAndSquares,15:dodecagonRectangles};
  for(const [n,count] of [[1,3],[2,5],[3,4],[4,4],[5,4],[6,4],[7,4],[8,4],[9,4],[10,4],[11,4],[12,4],[13,4],[14,4],[15,5]]){
    scenes[n].stepCount=count;
    scenes[n].viewBox='0 0 500 266';
  }
  complementaryGrid.base=()=>digitGrid(170,68,['0','0','8'],['9','9','1'],[]);
  parallelHexagon.base=()=>hexDrawing(0,1);
  window.GFIELDProcessAIMEII2024=Object.freeze(scenes);
})();
