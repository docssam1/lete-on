// Diagrams follow the same three steps as the corresponding solution articles.
(() => {
  'use strict';
  const {C, text, line, rect, dot, frac, group, part, mix} = window.GFIELDProcessInk;
  const {write} = window.GFIELDHandwriting;
  const note = (x, y, value, color = C.teal) => text(x, y, value, {color,size:17});
  const pen = (x, y, expression, progress, color = C.teal) =>
    write(x,y,expression,progress,{size:25,color});

  function segment(a, b, progress, color = C.teal, width = 3) {
    if (!progress) return '';
    return line(a[0],a[1],mix(a[0],b[0],progress),mix(a[1],b[1],progress),{color,width});
  }

  function boundary(points, color = C.ink) {
    return points.map((point,i) => segment(point,points[(i+1)%points.length],1,color,1.6)).join('');
  }

  function hexagon(step, t) {
    const x=52, y=39, width=215, s=width*(2-Math.SQRT2);
    const a=[x,y], b=[x+width,y], c=[x+width,y+width], d=[x,y+width];
    const p=[x+s,y], q=[x+width,y+width-s], r=[x+width-s,y+width], lower=[x,y+s];
    let picture=rect(x,y,width,width,{stroke:C.line,width:2});
    picture+=boundary([a,p,q,c,r,lower]);
    for (const [pos,name,dx,dy] of [[a,'A',-15,-8],[b,'B',13,-8],[c,'C',13,15],[d,'D',-14,15],[p,'P',0,-9],[q,'Q',14,5],[r,'R',0,19],[lower,'S',-15,5]]) {
      picture+=dot(pos[0],pos[1],3,{fill:C.ink})+note(pos[0]+dx,pos[1]+dy,name,C.ink);
    }
    picture+=group(segment(p,b,step===1?part(t,.04,.45):1,C.gold)+
      segment(b,q,step===1?part(t,.4,.75):1,C.gold)+
      note((p[0]+b[0])/2,y+22,'1 − s',C.gold)+note(b[0]-25,(b[1]+q[1])/2,'1 − s',C.gold),
    'data-mark="equal-legs"');
    picture+=note((a[0]+p[0])/2,y+21,'s',C.ink)+note(c[0]-14,(q[1]+c[1])/2,'s',C.ink);
    if (step>=2) {
      const elapsed=step===2?t:1;
      picture+=group(segment(p,q,part(elapsed,0,.52))+
        line(b[0]-11,b[1],b[0]-11,b[1]+11,{width:1.5,color:C.gold})+
        line(b[0]-11,b[1]+11,b[0],b[1]+11,{width:1.5,color:C.gold})+
        note((p[0]+q[0])/2-13,(p[1]+q[1])/2+22,'s',C.teal),'data-mark="hypotenuse"');
      picture+=pen(385,102,['s = √2(1 − s)'],part(elapsed,.5,1));
    }
    if (step>=3) picture+=pen(387,176,['s = 2 − √2'],t);
    return picture;
  }
  hexagon.prompt=[
    '정사각형 안에 그린 육각형의 여섯 변은 모두 길이가 같아. 그 길이 s를 구해 보자.',
    'All six sides of the hexagon inside the unit square have length s. Find s.',
    '单位正方形内的六边形六条边都长s，求s。'
  ];

  function card(step, t) {
    const scale=28, x=56, y=48;
    const w=(5+Math.sqrt(7))*scale, h=(5-Math.sqrt(7))*scale;
    const outer1=[x,y], outer2=[x+w,y+h], inner1=[x+scale,y+scale], inner2=[x+w-scale,y+h-scale];
    let picture=rect(x,y,w,h,{stroke:C.ink,width:1.7});
    picture+=rect(x,y,scale,scale,{fill:C.light,stroke:C.blue})+
      rect(x+w-scale,y+h-scale,scale,scale,{fill:C.light,stroke:C.blue});
    picture+=note(x+w/2,y-12,'x',C.ink)+note(x-16,y+h/2,'y',C.ink);
    picture+=group(segment(outer1,outer2,step===1?part(t,.05,.38):1,C.blue,2)+
      segment(inner1,inner2,step===1?part(t,.38,.8):1,C.gold,4)+
      note(346,64,'8',C.blue)+note(346,96,'4√2',C.gold),'data-mark="two-diagonals"');
    picture+=line(291,59,323,59,{color:C.blue,width:2})+line(291,91,323,91,{color:C.gold,width:4});
    if (step===1) {
      picture+=text(60,157,'x² + y² = 64',{anchor:'start',color:C.blue});
      picture+=text(60,190,'(x − 2)² + (y − 2)² = 32',{anchor:'start',color:C.gold});
    } else {
      picture+=pen(184,159,['64 − 4(x + y) + 8 = 32'],step===2?t:1,C.gold);
      picture+=pen(183,211,step===2?['x + y = 10']:['xy = ',['100 − 64','2'],' = 18'],part(t,.3,1));
    }
    return picture;
  }
  card.prompt=[
    '두 대각선 8cm와 4√2cm를 이용해 처음 직사각형의 넓이를 구해 보자.',
    'Use the diagonals of 8 cm and 4√2 cm to find the area of the original rectangle.',
    '根据8厘米和4√2厘米两条对角线，求原来长方形的面积。'
  ];

  function trapezium(step,t) {
    const origin=[203,235], scale=73;
    const at=(x,y)=>[origin[0]+x*scale,origin[1]-y*scale];
    const p=-15/8, q=Math.sqrt(1-(p+2)**2);
    const h=q+Math.sqrt(4-(p+2/3)**2);
    const a=at(-2,0), b=at(-2/3,h), c=at(2/3,h), d=at(2,0), point=at(p,q);
    let picture=boundary([a,b,c,d])+line(origin[0],16,origin[0],250,{color:C.line,dash:'5 5',width:1.7});
    for (const [position,name,dx,dy] of [[a,'A',-3,20],[b,'B',-4,-10],[c,'C',4,-10],[d,'D',4,20],[point,'P',-16,4]]) {
      picture+=dot(position[0],position[1],3,{fill:C.ink})+note(position[0]+dx,position[1]+dy,name,C.ink);
    }
    if (step===1) {
      picture+=mark('trapezium-centred-coordinates',
        note(at(-1,0)[0],226,'a',C.ink)+note(at(-1/3,h)[0],64,'b',C.ink)+
        note(426,103,'A(−a, 0)',C.blue)+note(426,129,'D(a, 0)',C.blue)+
        note(426,172,'B(−b, h)',C.gold)+note(426,198,'C(b, h)',C.gold));
      return picture;
    }
    picture+=group(segment(point,a,step===2?t:1,C.blue)+segment(point,d,step===2?t:1,C.blue)+
      note(49,206,'1',C.blue)+note(114,190,'4',C.blue),'data-mark="bottom-distances"');
    picture+=note(424,118,'4pa = −15',C.blue);
    if (step===3) {
      picture+=group(segment(point,b,t,C.gold)+segment(point,c,t,C.gold)+note(95,106,'2',C.gold)+
        note(156,123,'3',C.gold),'data-mark="top-distances"');
      picture+=note(424,164,'4pb = −5',C.gold)+pen(424,225,[['b','a'],' = ',['1','3']],part(t,.48,1));
    }
    return picture;
  }
  trapezium.prompt=[
    '등변사다리꼴과 점 P 사이의 네 거리를 이용해 두 밑변 BC와 AD의 비를 구해 보자.',
    'Use the four distances from P to the vertices of the isosceles trapezoid to find BC divided by AD.',
    '利用P到等腰梯形四个顶点的距离，求BC与AD的比。'
  ];

  const words=(lang,ko,en,zh)=>[ko,en,zh][lang];
  const mark=(id,body)=>group(body,'data-mark="'+id+'"');
  const label=(x,y,value,color=C.ink,size=18)=>text(x,y,value,{color,size});
  const edge=(a,b,color=C.ink,width=2,dash)=>line(...a,...b,{color,width,dash});
  const polygon=(points,stroke=C.ink,fill='none',width=2)=>
    '<polygon points="'+points.map(point=>point.join(',')).join(' ')+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+width+'" stroke-linejoin="round"/>';
  const vertex=(point,name,dx,dy,color=C.ink)=>dot(...point,3.1,{fill:color})+
    label(point[0]+dx,point[1]+dy,name,color,16);

  function nestedFraction(step,t,lang){
    let scene=mark('nested-fraction-start',label(84,87,'3 +',C.ink,22)+frac(139,81,'1','3',{color:C.blue,size:21})+
      label(186,87,'=',C.muted,20)+frac(233,81,'10','3',{color:C.blue,size:22})+
      label(283,87,'→',C.muted,20)+frac(334,81,'3','10',{color:C.teal,size:23})+
      label(84,141,'3 +',C.ink,22)+frac(139,135,'3','10',{color:C.teal,size:20})+
      label(186,141,'=',C.muted,20)+frac(233,135,'33','10',{color:C.blue,size:22}));
    if(step===2)scene+=mark('nested-fraction-finish',label(84,220,'3 +',C.ink,22)+
      frac(139,214,'10','33',{color:C.teal,size:20})+label(186,220,'=',C.muted,20)+frac(253,213,'109','33',{color:C.teal,size:25}));
    return scene;
  }
  nestedFraction.prompt=['가장 안쪽 분모부터 역수를 취하고 3을 더하자.',
    'Start with the innermost denominator, then take reciprocals and add 3.',
    '从最内层的分母开始，逐层取倒数再加3。'];

  function cyclingRate(step,t,lang){
    let scene=mark('cycling-unit-rate',label(240,57,words(lang,'일정한 속력으로 달린 거리','Laps at a constant speed','匀速骑行的圈数'),C.muted,19)+
      frac(183,113,'15','57',{color:C.blue,size:25})+
      label(296,118,words(lang,'분당 바퀴','laps per minute','每分钟圈数'),C.blue,18));
    if(step===2)scene+=mark('cycling-rounded-laps',label(111,203,'27 ×',C.ink,22)+frac(191,197,'15','57',{color:C.blue,size:22})+
      label(244,203,'=',C.muted,21)+frac(302,197,'135','19',{color:C.blue,size:22})+
      label(387,203,'≈ 7',C.teal,23));
    return scene;
  }
  cyclingRate.prompt=['1분에 도는 바퀴 수를 먼저 구하고 시간에 맞춰 계산하자.',
    'Find the laps per minute, then use the shorter time.',
    '先算每分钟骑多少圈，再按新的时间计算。'];

  function threeNumbers(step,t,lang){
    let scene=mark('numbers-one-variable',
      ['6x','x + 40','x'].map((value,i)=>{
        const x=102+139*i;
        const names=[words(lang,'첫째 수','First','第一个数'),words(lang,'둘째 수','Second','第二个数'),words(lang,'셋째 수','Third','第三个数')];
        return rect(x-60,61,120,74,{rx:7,fill:'#e9f2fa'})+label(x,89,names[i],C.muted,17)+label(x,118,value,C.blue,23);
      }).join(''));
    if(step===2)scene+=mark('numbers-solve-and-compare',label(142,179,'8x + 40 = 96',C.blue,21)+label(345,179,'x = 7',C.teal,22)+
      pen(242,246,['|42 − 47| = 5'],t));
    return scene;
  }
  threeNumbers.prompt=['셋째 수를 x로 놓고 세 수를 모두 x로 나타내자.',
    'Use x for the third number and express all three numbers in terms of x.',
    '设第三个数为 x，再用 x 表示三个数。'];

  function fuelConversions(step,t,lang){
    let scene=mark('fuel-distance-to-gallons',label(142,54,'100 km',C.ink,22)+label(239,54,'→',C.muted,20)+
      label(344,54,'100m mi',C.blue,22)+
      label(140,124,words(lang,'연비','Mileage','燃油效率'),C.muted,18)+label(346,124,'x mi/gal',C.blue,22)+
      frac(240,174,'100m','x',{color:C.blue,size:21})+label(291,179,'gal',C.blue,18));
    if(step===2)scene+=mark('fuel-gallons-to-litres',frac(139,246,'100m','x',{color:C.blue,size:19})+
      label(202,250,'× ℓ =',C.muted,20)+frac(295,246,'100ℓm','x',{color:C.teal,size:23})+label(360,250,'L',C.teal,20));
    return scene;
  }
  fuelConversions.prompt=['거리를 마일로 바꾼 뒤 갤런에서 리터로 바꾸자.',
    'Convert the distance to miles, then convert the fuel from gallons to litres.',
    '先把距离换成英里，再把燃油量从加仑换成升。'];

  function nestedAbsoluteValues(step,t,lang){
    let scene=mark('absolute-value-square-root',label(240,65,'a < 0',C.muted,19)+
      label(240,119,'√((a − 1)²) = |a − 1| = 1 − a',C.blue,23));
    if(step===2)scene+=mark('absolute-value-negative-inside',label(240,184,'a − 2 − (1 − a) = 2a − 3 < 0',C.gold,21)+
      pen(240,252,['|2a − 3| = 3 − 2a'],t));
    return scene;
  }
  nestedAbsoluteValues.prompt=['절댓값 안에 있는 식의 부호를 먼저 확인하자.',
    'Check the sign inside each absolute value before simplifying.',
    '先判断绝对值内的式子的符号，再化简。'];

  function exponentFromLcmGcd(step,t,lang){
    let scene=mark('lcm-prime-powers',label(130,58,'18 = 2 × 3²',C.blue,22)+
      label(342,58,'180 = 2² × 3² × 5',C.blue,22)+label(240,111,'n = 2² × 3ᵏ × 5',C.teal,24));
    if(step>=2)scene+=mark('gcd-prime-power-three',label(137,168,'45 = 3² × 5',C.blue,21)+
      label(346,168,'15 = 3 × 5',C.blue,21)+label(240,204,'k = 1',C.teal,22));
    if(step===3)scene+=mark('gcd-lcm-digit-sum',label(158,260,'n = 60',C.teal,21)+pen(339,261,['6 + 0 = 6'],t));
    return scene;
  }
  exponentFromLcmGcd.prompt=['최소공배수와 최대공약수가 알려 주는 소인수의 지수를 비교하자.',
    'Compare what the LCM and GCD tell you about the prime exponents.',
    '比较最小公倍数和最大公因数给出的素因数指数。'];

  function meanIsDataValue(step,t,lang){
    let scene=mark('mean-known-sum',label(240,53,'1 + 7 + 5 + 2 + 5 = 20',C.ink,22)+
      label(240,100,'20 + X = 6X  ⇒  X = 4',C.blue,21));
    if(step>=2)scene+=mark('mean-candidate-values',label(240,156,words(lang,'평균은 적어도 3.5','The mean is at least 3.5','平均数至少为3.5'),C.muted,18)+
      label(240,186,'5, 7',C.teal,23));
    if(step===3)scene+=mark('mean-sum-possible-values',label(146,228,'30 − 20 = 10',C.blue,19)+label(339,228,'42 − 20 = 22',C.blue,19)+
      pen(240,278,['4 + 10 + 22 = 36'],t));
    return scene;
  }
  meanIsDataValue.prompt=['평균이 X인 경우와 이미 주어진 수인 경우를 나누자.',
    'Check when the mean equals X and when it equals a given value.',
    '分别考虑平均数等于 X 和等于已知数据的情况。'];

  function colouringFiveRegions(step,t,lang){
    const tiles=[[65,146,98,56,5,'#dbeae7'],[30,146,35,56,4,'#f2e0c6'],[30,90,90,56,3,'#deebf4'],
      [120,90,90,56,3,'#e9e2f4'],[163,146,47,56,3,'#f4e2e2']];
    let scene=mark('colours-first-two-regions',tiles.map(([x,y,w,h,n,fill],i)=>{
      const active=i<2||step>1;
      return rect(x,y,w,h,{fill:active?fill:'#f8fafc',stroke:C.blue,width:1.5})+
        (active?label(x+w/2,y+h/2+7,String(n),C.blue,24):'');
    }).join(''));
    if(step===1)scene+=label(345,133,words(lang,'먼저 아래 가운데와 왼쪽','Start at bottom centre and left','先涂下方中间与左边'),C.muted,16);
    if(step===2)scene+=mark('colours-three-adjacent-choices',
      label(345,133,words(lang,'이미 색칠된 이웃이 두 곳','Two coloured neighbours','相邻两块已涂色'),C.muted,17));
    if(step===3)scene+=mark('colours-multiply',write(346,177,['5 × 4 × 3 × 3 × 3','= 540'],t,{size:19,gap:31}));
    return scene;
  }
  colouringFiveRegions.prompt=['붙어 있는 구역을 차례로 칠하면서 남은 색을 세어 보자.',
    'Colour the touching regions in order and count the choices each time.',
    '按顺序给相邻区域涂色，每一步数剩下的颜色。'];

  function commonExponentialBase(step,t,lang){
    let scene=mark('exponents-common-base',label(240,64,'4096 = 2¹²',C.blue,23)+
      label(122,133,'m − 6',C.blue,24)+label(240,133,'=',C.muted,22)+
      label(328,133,'1 −',C.blue,24)+frac(388,127,'12','m',{color:C.blue,size:20}));
    if(step>=2)scene+=mark('exponents-clear-denominator',label(240,191,'m² − 7m + 12 = 0',C.teal,23));
    if(step===3)scene+=mark('exponents-two-roots',label(158,254,'(m − 3)(m − 4) = 0',C.blue,19)+
      pen(365,255,['3 + 4 = 7'],t));
    return scene;
  }
  commonExponentialBase.prompt=['두 식의 밑을 2로 통일한 뒤 지수를 비교하자.',
    'Rewrite both sides with base 2 and compare the exponents.',
    '把两边化成以2为底，再比较指数。'];

  function surveyAnswerTypes(step,t,lang){
    const yes=words(lang,'예','Yes','是'),no=words(lang,'아니요','No','否');
    const rows=[
      [words(lang,'항상 참','Truth-tellers','总说真话'),yes,no],
      [words(lang,'항상 거짓','Liars','总说假话'),yes,yes],
      [words(lang,'번갈아 대답','Alternators','交替回答'),yes+' / '+no,yes+' / '+no]
    ];
    let scene=label(239,45,words(lang,'첫째 질문','Question 1','问题一'),C.muted,17)+label(387,45,words(lang,'둘째 질문','Question 2','问题二'),C.muted,17);
    for(const [i,row] of rows.entries()){
      if(i===2&&step<2)continue;
      const y=68+49*i;
      scene+=mark('survey-type-'+i,rect(37,y-5,406,43,{rx:6,fill:i===0?'#e0efea':'#edf3fa'})+
        row.map((v,j)=>label([104,239,387][j],y+23,v,j===0?C.ink:C.blue,16)).join(''));
    }
    if(step===3)scene+=mark('survey-difference',label(240,222,'22 − 15 = 7',C.teal,24)+
      label(240,260,words(lang,'항상 참인 답을 하는 학생 7명','7 truth-tellers','7名总说真话的学生'),C.muted,18));
    return scene;
  }
  surveyAnswerTypes.prompt=['두 질문에 서로 다르게 대답하는 학생이 누구인지 표로 확인하자.',
    'Use a table to see which students give different answers to the two questions.',
    '列表检查哪类学生对两个问题的回答不同。'];

  function bisectorAndParallel(step,t,lang){
    const of=(x,y)=>[31+22*x,231-22*y];
    const a=of(0,0),b=of(4,6),c=of(9,6),d=of(10,0),p=of(6,6),q=of(6,4);
    let scene=polygon([a,b,c,d],C.ink,'#f3f7fb')+edge(a,c,C.blue)+edge(b,d,C.gold)+
      vertex(a,'A',-12,18)+vertex(b,'B',-12,-9)+vertex(c,'C',11,-9)+vertex(d,'D',12,17)+
      vertex(p,'P',-2,-10)+vertex(q,'Q',18,1,C.teal);
    scene+=mark('bisector-perpendicular-triangles',edge(a,p,C.teal,2.2)+edge(of(4.7,5.3),of(5,5.6),C.gold,1.8)+
      edge(of(5,5.6),of(5.3,5.3),C.gold,1.8)+label(359,99,'AB = AQ',C.teal,23));
    if(step>=2)scene+=mark('bisector-segment-ratio',frac(315,145,'AC','AB',{color:C.blue,size:19})+
      label(349,150,'=',C.muted)+frac(384,145,'3','2',{color:C.blue,size:19}));
    if(step===3)scene+=mark('bisector-similar-triangles',polygon([a,q,d],C.teal,'none',3)+
      polygon([c,q,b],C.teal,'none',3)+label(356,226,'AD = 2 × 5 = 10',C.teal,22));
    return scene;
  }
  bisectorAndParallel.prompt=['각의 이등분선과 평행한 두 변을 이용해 닮은 삼각형을 찾아보자.',
    'Use the angle bisector and parallel sides to find the similar triangles.',
    '利用角平分线与平行边找出相似三角形。'];

  function twiceLargePairs(step,t,lang){
    const left=[7,6,5,4,3,2,1];
    let scene=mark('pairs-smaller-group',label(240,47,words(lang,'작은 수는 1부터 7까지','Smaller members are 1 through 7','每对较小的数是1到7'),C.muted,20)+
      left.map((n,i)=>label(57+61*i,103,String(n),C.blue,22)).join(''));
    if(step>=2)scene+=mark('pairs-most-constrained-first',
      ['14','12, 13','≥ 10'].map((v,i)=>label(57+61*i,150,v,C.teal,14)).join('')+
      label(323,148,words(lang,'큰 수부터 짝짓기','Match in descending order','从较大的数开始配对'),C.muted,17));
    if(step===3)scene+=mark('pairs-choice-product',label(240,214,'1 × 2 × 3 × 4 × 3 × 2 × 1',C.blue,24)+
      pen(240,264,['144'],t));
    return scene;
  }
  twiceLargePairs.prompt=['상대가 가장 적은 수부터 짝을 지으면 선택지가 몇 남는지 세어 보자.',
    'Match the most restricted numbers first and count the choices that remain.',
    '先给可选搭档最少的数配对，再数剩下的选项。'];

  function cyclicDiameter(step,t,lang){
    const of=(x,y)=>[33+9*x,155-9*y];
    const a=of(0,0),b=of(49/25,168/25),c=of(25,0),d=of(9,-12),centre=of(12.5,0);
    let scene=mark('cyclic-diagonal',
      dot(...centre,112.5,{fill:'#f1f6fa',stroke:C.blue,width:1.5})+
      polygon([a,b,c,d],C.teal,'#e1efeb',2)+edge(a,c,C.gold,2.4)+
      vertex(a,'A',-15,12)+vertex(b,'B',-7,-11)+vertex(c,'C',14,5)+vertex(d,'D',0,19)+
      label(175,75,'24',C.teal,17)+label(36,104,'7',C.teal,17)+label(77,221,'15',C.teal,17)+label(206,223,'20',C.teal,17));
    scene+=label(364,79,'7² + 24² = 25²',C.blue,20)+label(364,115,'15² + 20² = 25²',C.blue,20);
    if(step>=2)scene+=mark('cyclic-diameter-twenty-five',label(147,147,'25',C.gold,20)+
      label(364,161,words(lang,'마주 보는 두 각은 90°','Both opposite angles are 90°','两个对角都是90°'),C.muted,16));
    if(step===3)scene+=mark('cyclic-area',frac(364,207,'625π − 936','4',{color:C.teal,size:21})+
      label(364,260,'625 + 936 + 4 = 1565',C.teal,20));
    return scene;
  }
  cyclicDiameter.prompt=['원에 내접하는 사각형의 마주 보는 두 각으로 지름을 찾자.',
    'Find the diameter by comparing the opposite angles of the cyclic quadrilateral.',
    '通过圆内接四边形的对角确定直径。'];

  function polynomialVolume(step,t,lang){
    let scene=mark('volume-factor-polynomial',label(240,59,'f(x) = 10(x − a)(x − b)(x − c)',C.ink,24)+
      label(240,101,words(lang,'원래 모서리 길이 a, b, c','Original edge lengths a, b, c','原来的棱长 a、b、c'),C.muted,18));
    if(step>=2)scene+=mark('volume-edge-increments',label(240,161,'V = (a + 2)(b + 2)(c + 2)',C.blue,23)+
      label(240,203,'f(−2) = −10V',C.teal,22));
    if(step===3)scene+=mark('volume-final-value',label(138,257,'f(−2) = −300',C.blue,20)+pen(349,258,['V = 30'],t));
    return scene;
  }
  polynomialVolume.prompt=['모서리마다 2를 더한 뒤의 부피를 다항식의 값과 연결하자.',
    'Relate the new volume to the value of the factored polynomial.',
    '把三条棱各加2后的体积与多项式的值联系起来。'];

  function recurringDecimalDigits(step,t,lang){
    let scene=mark('recurring-decimals-fractions',
      frac(120,68,'100a + 10b + c','999',{color:C.blue,size:18})+label(235,72,'=',C.muted,22)+
      frac(336,68,'a + b + c','27',{color:C.blue,size:18})+label(240,128,'7a = 3b + 4c',C.teal,24));
    if(step>=2)scene+=mark('recurring-decimals-divisibility',
      label(240,178,'7(a − c) = 3(b − c)',C.blue,22)+label(240,213,'b − c:  −7, 0, 7',C.gold,20));
    if(step===3)scene+=mark('recurring-decimals-count',pen(240,269,['2 + 9 + 2 = 13'],t));
    return scene;
  }
  recurringDecimalDigits.prompt=['순환소수를 분수로 바꾸고 가능한 숫자의 차를 구하자.',
    'Convert the recurring decimals to fractions and find the possible digit differences.',
    '把循环小数化成分数，再求数字之差的可能取值。'];

  function rotateThenReflect(step,t,lang){
    const o=[145,151],r=94,at=degrees=>[o[0]+r*Math.cos(degrees*Math.PI/180),o[1]-r*Math.sin(degrees*Math.PI/180)];
    const angle=step===1?42:53;
    let scene=dot(...o,r,{fill:'#f3f7fb',stroke:C.line,width:1.4})+
      edge([27,151],[264,151],C.line)+edge([145,38],[145,262],C.line,1.4,'4 3')+
      mark('rotate-reflect-angle',edge(o,at(180-angle),C.teal,2.2)+vertex(at(180-angle),'',0,0,C.teal)+
        edge(o,at(angle),C.blue,2.2)+vertex(at(angle),'',0,0,C.blue)+
        label(358,87,'180° − (θ + j°)',C.blue,21));
    if(step>=2)scene+=mark('rotate-reflect-pair',label(358,140,'θ → θ − 1°',C.teal,21)+
      label(358,180,'−m°,  179° − m°',C.muted,19));
    if(step===3)scene+=mark('rotate-reflect-return',label(358,224,'m = 179',C.blue,20)+
      label(358,265,'2 × 179 + 1 = 359',C.teal,20));
    return scene;
  }
  rotateThenReflect.prompt=['회전과 대칭이동을 두 번씩 묶어 각도가 얼마나 바뀌는지 보자.',
    'Group the rotations and reflections in pairs and track the change in angle.',
    '把旋转与反射两次一组，观察角度如何变化。'];

  function commonDenominatorRemainder(step,t,lang){
    let scene=mark('unit-fractions-denominator',frac(104,68,'m','L₁₆',{color:C.blue,size:21})+
      label(155,73,'+',C.muted,21)+frac(200,68,'1','17',{color:C.blue,size:21})+
      label(248,73,'=',C.muted,21)+frac(348,68,'17m + L₁₆','17L₁₆',{color:C.teal,size:21}));
    if(step>=2)scene+=mark('unit-fractions-factor-lcm',label(240,135,'h ≡ L₁₆ (mod 17)',C.blue,21)+
      label(240,172,'L₁₆ = 16 × 9 × 5 × 7 × 11 × 13',C.ink,20));
    if(step===3)scene+=mark('unit-fractions-remainder',label(240,233,'(−1) × 1 × (−3) × (−4) = −12',C.blue,19)+
      label(240,271,'−12 ≡ 5 (mod 17)',C.teal,21));
    return scene;
  }
  commonDenominatorRemainder.prompt=['공통분모로 통분한 뒤 17로 나눈 나머지만 남기자.',
    'Use a common denominator, then keep only the remainder modulo 17.',
    '先通分，再只计算除以17的余数。'];

  function combinedSequences(step,t,lang){
    let scene=mark('sequences-second-difference',label(240,55,'57, 60, 91, …',C.ink,23)+
      label(240,100,'(91 − 60) − (60 − 57) = 28',C.blue,23)+label(240,138,'c(r − 1)² = 28',C.teal,22));
    if(step>=2)scene+=mark('sequences-ratio-divisibility',label(141,179,'r = p/q',C.blue,20)+
      label(336,179,'(p − q)² ∣ 28',C.blue,20));
    if(step>=3)scene+=mark('sequences-valid-ratio',label(141,215,'r = 2:  91 − 112 < 0',C.gold,17)+
      label(339,215,'r = 3:  c = 7',C.teal,19));
    if(step===4)scene+=mark('sequences-fourth-term',pen(240,274,['17 + 189 = 206'],t));
    return scene;
  }
  combinedSequences.prompt=['이웃한 항의 차를 두 번 구해 등차수열 부분을 없애 보자.',
    'Take differences twice to eliminate the arithmetic sequence.',
    '连续作两次差，消去等差数列的部分。'];

  function bowlRim(step,t,lang){
    const project=([x,y,z])=>[179+36*x-29*y,194+14*x+18*y-69*z];
    const base=[[0,0,0],[1,0,0],[1,1,0],[0,1,0]];
    const h=Math.sqrt(2)/2,H=2*h;
    const bottom=[[0,0,0],[1,0,0],[1.5,-.5,h],[1,-1,H],[0,-1,H],[-.5,-.5,h]];
    const right=[[1,0,0],[1,1,0],[1.5,1.5,h],[2,1,H],[2,0,H],[1.5,-.5,h]];
    const top=[[1,1,0],[0,1,0],[-.5,1.5,h],[0,2,H],[1,2,H],[1.5,1.5,h]];
    const left=[[0,1,0],[0,0,0],[-.5,-.5,h],[-1,0,H],[-1,1,H],[-.5,1.5,h]];
    const faces=[top,left,bottom,right];
    let scene='';
    if(step<=2){
      scene=mark('bowl-attached-hexagons',polygon(base.map(project),C.blue,'#dce8ef')+
        faces.map((f,i)=>polygon(f.map(project),C.blue,i<2?'#eaf3f9':'#e2ecf6',1.6)).join('')+
        edge(project([1,0,0]),project([1.5,-.5,h]),C.gold,3));
      if(step===2)scene+=mark('bowl-rim-offsets',
        edge(project([1,-1,H]),project([2,0,H]),C.teal,4)+
        vertex(project([1,-1,H]),'',0,0,C.teal)+vertex(project([2,0,H]),'',0,0,C.teal)+
        label(356,158,words(lang,'위에서 보면 가로·세로 1씩','Top view: offsets of 1','俯视时横纵各偏移1'),C.muted,17));
    }
    if(step===3){
      const at=(x,y)=>[96+61*x,60+61*y];
      const corners=[[1,0],[2,0],[3,1],[3,2],[2,3],[1,3],[0,2],[0,1]];
      scene=mark('bowl-rim-top-view',
        rect(...at(0,0),183,183,{fill:'#faf0e3',stroke:C.gold,width:1.4})+
        polygon(corners.map(p=>at(...p)),C.teal,'#dcece7',2.7)+
        label(187,46,'3',C.blue,18)+label(76,154,'3',C.blue,18)+
        label(366,139,'9 − 4 × ½',C.blue,22)+label(366,192,'= 7',C.teal,25));
    }
    return scene;
  }
  bowlRim.prompt=['그릇을 위에서 내려다보며 테두리의 팔각형을 찾아보자.',
    'Look down on the bowl to see the octagon around the rim.',
    '俯视这个碗，找出碗口的八边形。'];

  function twoPassCards(step,t,lang){
    let scene=mark('cards-two-increasing-groups',
      rect(47,77,176,57,{rx:7,fill:'#e7f0f9'})+rect(257,77,176,57,{rx:7,fill:'#e1f0e9'})+
      label(135,111,'1, 2, …, m',C.blue,23)+label(346,111,'m + 1, …, 13',C.teal,23));
    if(step>=2)scene+=mark('cards-choose-first-group',label(240,176,
      words(lang,'첫 묶음의 위치를 고르면 전체 순서가 정해져요.','The first group’s positions fix the order.','选定第一组的位置就确定了整副牌的顺序。'),C.blue,17));
    if(step===3)scene+=mark('cards-exclude-one-pass',label(240,221,'2¹³ − 2 − 12',C.blue,24)+pen(240,270,['8178'],t));
    return scene;
  }
  twoPassCards.prompt=['두 번에 나누어 주울 순서가 각각 오름차순인지 확인하자.',
    'Check why each of the two groups must already be in increasing order.',
    '检查为什么两组牌各自都必须按递增顺序排列。'];

  function constrainedDigitStrings(step,t,lang){
    let scene=mark('digit-strings-sorted-bounds',label(240,44,'d₁ ≤ d₂ ≤ d₃ ≤ d₄ ≤ d₅',C.ink,21)+
      label(240,79,words(lang,'각 자리의 최댓값: 0, 1, 2, 3, 4','Position limits: 0, 1, 2, 3, 4','各位上限：0、1、2、3、4'),C.blue,18));
    if(step>=2){
      const patterns=['5','4+1','3+2','3+1+1','2+2+1','2+1+1+1','1+1+1+1+1'];
      const counts=[1,5,5,10,10,10,1],ways=[1,5,10,20,30,60,120];
      scene+=mark('digit-strings-count-patterns',patterns.map((pattern,i)=>{
        const x=49+i*64;
        return rect(x-29,107,58,77,{rx:5,fill:'#eaf2f8'})+label(x,128,pattern,C.muted,i>=5?9:12)+
          label(x,152,String(counts[i]),C.blue,18)+(step>=3?label(x,174,'× '+ways[i],C.teal,14):'');
      }).join(''));
    }
    if(step===4)scene+=mark('digit-strings-count-all',label(240,218,'1 + 25 + 50 + 200 + 300 + 600 + 120',C.blue,20)+
      pen(240,265,['= 1296'],t));
    return scene;
  }
  constrainedDigitStrings.prompt=['숫자를 작은 순서로 놓고, 같은 숫자가 몇 번 나오는지에 따라 세어 보자.',
    'Sort the digits and group the possibilities by repetition pattern.',
    '把数字从小到大排列，再按每个数字的重复次数分类。'];

  function latticeSquares(step,t,lang){
    const centre=154,base=226,u=.84;
    let scene=mark('lattice-squares-overlap',
      edge([44,base],[294,base],C.line)+edge([centre,73],[centre,254],C.line)+
      rect(centre-99*u,base-99*u,99*u,99*u,{fill:'#e3edf7',stroke:C.blue,width:1.5})+
      rect(centre,base-149*u,149*u,149*u,{fill:'#e9f4ef',stroke:C.teal,width:1.5})+
      rect(centre-83*u,base-89*u,89*u,89*u,{fill:'#b7d6d3',stroke:C.teal,width:1.5})+
      edge([centre,base],[centre,base-89*u],C.gold,2.5,'3 3')+
      label(120,194,'T',C.ink,20)+label(226,191,'R',C.teal,20)+label(72,135,'S',C.blue,20)+
      label(369,74,'4c² = k(13k − 2)',C.blue,20));
    if(step>=2)scene+=mark('lattice-squares-parity',label(368,120,'c² = u(13u − 1)',C.blue,18)+
      label(368,150,'k ≡ 2 (mod 4)',C.teal,19));
    if(step>=3)scene+=mark('lattice-squares-column-ratio',label(367,187,'84 : 7 = 12 : 1',C.gold,18)+
      label(367,216,'c ≡ −1 (mod 13)',C.teal,17));
    if(step===4)scene+=mark('lattice-squares-minimum',label(368,249,'k = 50,  c = 90',C.blue,17)+
      label(264,286,'149 + 99 + 89 = 337',C.teal,22));
    return scene;
  }
  latticeSquares.prompt=['정사각형이 겹치는 열을 세어 격자점 수와 변 길이의 조건을 연결하자.',
    'Count the shared columns to connect lattice-point totals with side lengths.',
    '数重叠的列数，把格点总数和边长的条件联系起来。'];

  window.GFIELDProcessAMC10A2022=Object.freeze({
    1:nestedFraction,2:cyclingRate,3:threeNumbers,4:fuelConversions,5:hexagon,6:nestedAbsoluteValues,
    7:exponentFromLcmGcd,8:meanIsDataValue,9:colouringFiveRegions,10:card,11:commonExponentialBase,
    12:surveyAnswerTypes,13:bisectorAndParallel,14:twiceLargePairs,15:cyclicDiameter,16:polynomialVolume,
    17:recurringDecimalDigits,18:rotateThenReflect,19:commonDenominatorRemainder,20:combinedSequences,
    21:bowlRim,22:twoPassCards,23:trapezium,24:constrainedDigitStrings,25:latticeSquares
  });
})();
