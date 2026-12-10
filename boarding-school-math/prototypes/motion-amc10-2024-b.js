// Native drawings follow the order of the steps in the AMC 10 B solution pack.
(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group} = window.GFIELDProcessInk;
  const {write} = window.GFIELDHandwriting;
  const words = (locale, ko, en, zh) => [ko,en,zh][locale];
  const mark = (name, body) => group(body,'data-mark="'+name+'"');
  const caption = (x,y,value,color=C.teal,size=17) => text(x,y,value,{color,size});
  const segment = (a,b,color=C.ink,width=1.7,dash) => line(...a,...b,{color,width,dash});
  const pen = (a,b,ratio,color,width=3) => ratio
    ? segment(a,[mix(a[0],b[0],ratio),mix(a[1],b[1],ratio)],color,width)
    : '';
  const polygon = (vertices,stroke=C.ink,fill='none',width=1.7) =>
    '<polygon points="'+vertices.map(point=>point.join(',')).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round" />';
  function labels(points) {
    return points.map(([pos,name,dx,dy])=>dot(...pos,3.2,{fill:C.ink})+
      caption(pos[0]+dx,pos[1]+dy,name,C.ink)).join('');
  }

  function parallelogram(step,t,locale){
    const a=[92,229], b=[294,229], c=[246,62], d=[44,62], e=[68,145.5], f=[(2*a[0]+c[0])/3,(2*a[1]+c[1])/3];
    let scene=polygon([a,b,c,d],C.ink,'#f9fbfc');
    scene+=mark('similar-triangles',group(
      polygon([a,f,e],C.blue,'#dcecf8')+polygon([c,f,b],C.blue,'#dcecf8')+
      caption(98,179,'1',C.blue)+caption(230,184,'4',C.blue),
      'opacity="'+(step===1?part(t,0,.76):1)+'"'));
    if(step>=2)scene+=mark('equal-height',group(polygon([a,f,b],C.gold,'#f5e5d1')+caption(163,213,'2',C.gold),
      'opacity="'+(step===2?part(t,.03,.74):1)+'"'));
    if(step>=3)scene+=mark('whole-area',caption(390,137,words(locale,'전체 넓이','Whole area','整体面积'),C.muted)+
      write(395,173,['4 × 3 = 12'],step===3?t:1,{size:21}));
    if(step===4)scene+=mark('remainder-area',group(polygon([c,d,e,f],C.teal,'#d9eeea')+caption(151,114,'5'),
      'opacity="'+part(t,0,.6)+'"')+caption(395,230,'5 : 4'));
    scene+=segment(a,c)+segment(e,b);
    scene+=labels([[a,'A',-5,22],[b,'B',11,20],[c,'C',10,-9],[d,'D',-12,-7],[e,'E',-14,8],[f,'F',1,18]]);
    if(step<=2)scene+=caption(389,153,step===1?'AE : BC = 1 : 2':'FE : FB = 1 : 2',C.blue);
    return scene;
  }
  parallelogram.prompt=['평행사변형에서 닮은 삼각형을 찾고, 색칠한 두 영역의 넓이 비를 구해 보자.',
    'Find the similar triangles and compare the two shaded areas in the parallelogram.',
    '找出平行四边形中的相似三角形，再求两块阴影的面积比。'];

  function rightTriangle(step,t,locale){
    const w=[50,61], x=[50,201], y=[330,201], z=[330,61], m=[120,201], a=[330,96];
    let scene=rect(50,61,280,140,{stroke:C.ink,width:1.7});
    if(step<=3){
      scene+=mark('equal-corner-areas',polygon([w,x,m],C.blue,'#dbeaf6')+polygon([w,a,z],C.blue,'#dbeaf6'));
    }else{
      scene+=mark('target-triangle',group(polygon([w,m,a],C.teal,'#d9eeea'),
        'opacity="'+part(t,0,.66)+'"')+
        caption(76,159,'4',C.blue)+caption(255,73,'4',C.blue)+caption(276,174,'9',C.gold));
    }
    scene+=segment(w,m)+segment(m,a)+segment(w,a);
    scene+='<path d="M 114.6 190.3 L 125.4 184.9 L 130.7 195.6" fill="none" stroke="'+C.gold+'" stroke-width="1.6" />';
    scene+=labels([[w,'W',-9,-10],[x,'X',-10,18],[y,'Y',14,18],[z,'Z',13,-9],[m,'M',0,21],[a,'A',15,5]]);
    scene+=caption(190,47,'8',C.muted)+caption(33,134,'4',C.muted);
    scene+=caption(84,224,step>=3?'2':'a',C.blue)+caption(350,78,step>=3?'1':'b',C.blue);
    if(step===1)scene+=write(407,172,['a = 2b'],t,{size:24});
    if(step>=2)scene+=mark('pythagoras',caption(410,123,'WM² + MA²',C.gold)+caption(410,144,'= WA²',C.gold));
    if(step===3)scene+=mark('valid-root',caption(414,185,'b = 1')+caption(414,217,'a = 2'));
    if(step===4)scene+=caption(404,183,words(locale,'삼각형 WMA','Triangle WMA','三角形 WMA'))+
      write(399,222,['32 − 4 − 4 − 9'],part(t,.22,1),{size:16})+write(404,249,['15'],part(t,.68,1),{size:24});
    return scene;
  }
  rightTriangle.prompt=['직각과 같은 넓이 조건을 이용해 직사각형 안의 삼각형 넓이를 찾아 보자.',
    'Use the right angle and the equal areas to find the area of the triangle inside the rectangle.',
    '利用直角和面积相等的条件，求长方形内的三角形面积。'];

  function dartboard(step,t,locale) {
    const cx=177,cy=152,scale=12, position=(x,y)=>[cx+x*scale,cy-y*scale];
    const vertices=[[0,8],[8,0],[0,-8],[-8,0]].map(point=>position(...point));
    let scene=mark('square-board',polygon(vertices,C.ink,'#edf2f6',2));
    if(step>=2){
      const opacity=step===2?part(t,0,.79):1;
      scene+=mark('annulus',group(
        dot(cx,cy,Math.sqrt(32)*scale,{fill:'#a8d4cf',stroke:C.teal,width:1.8})+
        dot(cx,cy,Math.sqrt(18)*scale,{fill:'#edf2f6',stroke:C.teal,width:1.5}),
      'opacity="'+opacity+'"'));
    }
    scene+=segment(position(-8.8,0),position(8.9,0),C.muted,1.1,'4 4')+
      segment(position(0,-8.8),position(0,8.9),C.muted,1.1,'4 4')+dot(cx,cy,2.4,{fill:C.ink});
    scene+=caption(292,154,'x',C.muted,14)+caption(179,40,'y',C.muted,14);
    scene+=caption(57,158,'−8',C.muted,14)+caption(275,176,'8',C.muted,14);
    if(step===1)scene+=caption(386,117,words(locale,'표적판의 넓이','Board area','靶盘面积'),C.muted)+
      write(388,151,['16 × 16 ÷ 2'],part(t,.05,.65),{size:19})+write(388,190,['128'],part(t,.65,1),{size:24});
    if(step>=2){
      scene+=mark('tangent-points',[[4,4],[-4,4],[4,-4],[-4,-4]].map(point=>dot(...position(...point),4,{fill:C.gold})).join(''));
      scene+=caption(390,94,'18 ≤ x² + y² ≤ 32',C.muted);
      scene+=caption(389,135,'32π − 18π = 14π');
    }
    if(step===3)scene+=mark('area-ratio',caption(389,176,words(locale,'넓이의 비','Area ratio','面积比'))+
      frac(339,205,'14π','128',{color:C.teal})+caption(392,210,'=')+
      frac(444,205,'7π','64',{color:C.teal})+write(390,255,['7 + 64 = 71'],t,{size:22}));
    return scene;
  }
  dartboard.prompt=['표적판과 원환의 넓이를 각각 구해 확률을 비교해 보자.',
    'Find the areas of the board and the ring to calculate the probability.',
    '求靶盘与圆环面积，算出击中目标的概率。'];

  function lattice(step,t,locale){
    const cells=[[true,false,false,true],[true,false,false,true],[true,true,false,false]];
    const rowNames=[words(locale,'기울기 0','Slope zero','斜率为0'),words(locale,'0이 아닌 유리수','Nonzero rational','非零有理数'),words(locale,'무리수','Irrational','无理数')];
    const header=[words(locale,'0개','0','0个'),words(locale,'1개','1','1个'),words(locale,'2개','2','2个'),words(locale,'2개 초과','More than 2','多于2个')];
    const left=169, colWidth=76, rowHeight=43, top=76;
    let scene='';
    for(const [c,name] of header.entries())scene+=caption(left+(c+.5)*colWidth,58,name,C.muted,15);
    for(const [r,row] of cells.entries()){
      scene+=caption(87,top+r*rowHeight+27,rowNames[r],C.ink,15);
      for(const [c,possible] of row.entries()){
        const shown=step>r,x=left+colWidth*c,y=top+rowHeight*r;
        scene+=rect(x,y,colWidth,rowHeight,{fill:shown&&possible?'#d9eeea':C.paper,stroke:C.line,width:1});
        const value=shown?words(locale,possible?'가능':'불가능',possible?'Yes':'No',possible?'可能':'不可能'):'';
        scene+=group(caption(x+colWidth/2,y+28,value,possible?C.teal:C.muted,17),
          'data-cell="'+(r+1)+'-'+(c+1)+'" opacity="'+(step===r+1?part(t,c*.1,c*.1+.4):1)+'"');
      }
    }
    if(step===4)scene+=mark('possible-total',caption(250,250,words(locale,'가능한 칸','Possible entries','可能的格子'))+
      write(249,276,['2 + 2 + 2 = 6'],t,{size:21}));
    return mark('line-slope-lattice-point-cases',scene);
  }

  function circles(step,t,locale){
    const f=225,s=70,left=107,at=(a,b)=>[left+s*a,f-s*b];
    const r1=1,r2=1/4,c1=at(0,r1),c2=at(1,r2);
    const angleTriangle=[c1,at(0,r2),c2];
    let scene=segment([15,f],[348,f],C.ink,1.7)+dot(...c1,r1*s,{fill:'#eef4f8',stroke:C.blue,width:2})+
      dot(...c2,r2*s,{fill:'#f6e8d4',stroke:C.gold,width:2});
    scene+=mark('pipe-centres',dot(...c1,4,{fill:C.blue})+dot(...c2,4,{fill:C.gold}));
    if(step===1)scene+=mark('centre-triangle',polygon(angleTriangle,C.muted,'none',1.6)+
      frac(85,174,'3','4',{color:C.muted,size:13})+frac(153,173,'5','4',{color:C.muted,size:13}));
    scene+=caption(91,278,'R = 1',C.blue,16)+caption(201,275,'R =',C.gold,16)+frac(233,271,'1','4',{color:C.gold,size:14});
    const gap=at(2/3,1/9), outside=at(2,1);
    if(step>=2)scene+=mark('distance-of-one',segment(at(0,-.28),at(1,-.28),C.muted,1.5)+
      caption(142,259,'1',C.muted));
    if(step>=3){
      const a=step===3?part(t,.03,.45):1,b=step===3?part(t,.45,.84):1;
      scene+=mark('two-radii',group(dot(...gap,s/9,{fill:'#74bfb5',stroke:C.teal,width:2.4})+
        dot(...gap,2.5,{fill:C.teal}),'opacity="'+a+'"')+
        group(dot(...outside,s,{fill:'#d9eeea66',stroke:C.teal,width:2})+
          dot(...outside,3,{fill:C.teal}),'opacity="'+b+'"'));
      scene+=caption(378,106,words(locale,'사이의 원','Between','中间的圆'),C.muted)+frac(378,134,'1','9',{color:C.teal,size:16});
      scene+=caption(378,183,words(locale,'바깥쪽 원','Outside','外侧的圆'),C.muted)+caption(378,212,'1');
    }else{
      scene+=caption(390,129,words(locale,'중심 사이 가로 거리','Horizontal gap','圆心水平距离'),C.muted,15)+
        caption(390,167,step===1?'2√(Rr)':'1',C.teal,20);
    }
    if(step===4)scene+=mark('radii-sum',write(397,263,['1 + ',['1','9'],' = ',['10','9']],t,{size:20}));
    return scene;
  }
  circles.prompt=['공통 접선 위에서 반지름이 1과 1/4인 두 원에 모두 접하는 원의 반지름을 구해 보자.',
    'Find both possible radii of a circle tangent to the common line and to the circles of radii 1 and 1/4.',
    '求同时与公共切线及半径为1和1/4的两个圆相切的圆的两种可能半径。'];

  function brickBlock(step,t,locale){
    const left=[112,162],right=[368,162], width=[60,-28],depth=[-71,-34],height=[0,84];
    const point=(origin,u,v,z)=>[origin[0]+u*width[0]+v*depth[0]+z*height[0],
      origin[1]+u*width[1]+v*depth[1]+z*height[1]];
    function block(origin,counts){
      const at=(u,v,z)=>point(origin,u,v,z);
      let figure=polygon([at(0,0,0),at(1,0,0),at(1,1,0),at(0,1,0)],C.blue,'#e5eef6')+
        polygon([at(0,0,0),at(0,1,0),at(0,1,1),at(0,0,1)],C.blue,'#dce8f4')+
        polygon([at(0,0,0),at(1,0,0),at(1,0,1),at(0,0,1)],C.blue,'#f0f5fa');
      for(let u=1;u<counts[0];u++){
        figure+=segment(at(u/counts[0],1,0),at(u/counts[0],0,0),C.blue,1.1)+
          segment(at(u/counts[0],0,0),at(u/counts[0],0,1),C.blue,1.1);
      }
      for(let v=1;v<counts[1];v++){
        figure+=segment(at(1,v/counts[1],0),at(0,v/counts[1],0),C.blue,1.1)+
          segment(at(0,v/counts[1],0),at(0,v/counts[1],1),C.blue,1.1);
      }
      for(let z=1;z<counts[2];z++){
        figure+=segment(at(0,1,z/counts[2]),at(0,0,z/counts[2]),C.blue,1.1)+
          segment(at(0,0,z/counts[2]),at(1,0,z/counts[2]),C.blue,1.1);
      }
      return figure;
    }
    let scene=mark('brick-original-and-rearranged-blocks',block(left,[3,3,3])+block(right,[2,7,2]));
    scene+=caption(104,68,words(locale,'처음 배열','Before','原排列'),C.muted)+
      caption(363,68,words(locale,'다시 배열','After','重排后'),C.muted);
    scene+=caption(143,253,'3a',C.ink)+caption(68,246,'3c',C.ink)+caption(185,184,'3b',C.ink);
    if(step>=2)scene+=mark('rotated-dimensions',caption(400,253,'2b')+caption(323,246,'7a')+caption(444,184,'2c'));
    if(step>=3){
      scene+=mark('dimensional-matches',caption(250,114,'3a + 1 = 2b')+
        caption(251,151,'3b + 1 = 2c')+caption(250,188,'3c + 1 = 7a'));
    }
    if(step===4)scene+=mark('brick-sum',write(244,282,['19 + 29 + 44 = 92'],t,{size:20}));
    return scene;
  }
  const writeMath=(x,y,value,t,size=22)=>window.GFIELDInk2023.write(x,y,[value],t,{size});

  function countLineFromBothEnds(step,t){
    let art=mark('line-count-blocks-and-one-person',
      rect(47,91,186,43,{fill:'#e5eef8',stroke:C.blue,width:1.1})+
      rect(267,91,186,43,{fill:C.light,stroke:C.teal,width:1.1})+
      dot(250,112,10,{fill:C.gold})+caption(139,119,'1012',C.blue,19)+caption(360,119,'1009',C.teal,19));
    if(step===2)art+=mark('line-count-add-one-once',caption(250,151,'1',C.gold,18)+
      writeMath(250,222,'1012 + 1 + 1009 = 2022',t,23));
    return art;
  }
  countLineFromBothEnds.stepCount=2;

  function subtractMatchingFactorials(step,t){
    let art=mark('factorials-factor-out-seven',caption(250,70,'10! − 7! × 6!',C.blue,23)+
      caption(250,139,'7! × (8 × 9 × 10 − 6!)',C.teal,22));
    if(step===2)art+=mark('factorials-same-seven-hundred-twenty',caption(250,192,'7! × (720 − 720)',C.blue,21)+
      writeMath(250,251,'0',t,28));
    return art;
  }
  subtractMatchingFactorials.stepCount=2;

  function countIntegersInPiInterval(step,t){
    let art=mark('pi-interval-even-bound',caption(250,58,'21 < 7π < 22',C.blue,24)+
      caption(250,107,'|2x| ≤ 20',C.teal,22));
    if(step===2)art+=mark('pi-interval-inclusive-integer-count',segment([69,177],[431,177],C.muted,1.6)+
      Array.from({length:21},(_,i)=>dot(70+18*i,177,i%10===0?4:2,{fill:i===10?C.gold:C.blue})).join('')+
      caption(70,201,'−10',C.blue,16)+caption(250,201,'0',C.gold,16)+caption(430,201,'10',C.blue,16)+
      writeMath(250,260,'10 + 1 + 10 = 21',t,23));
    return art;
  }
  countIntegersInPiInterval.stepCount=2;

  function findBatchAndBin(step,t){
    let art=mark('bins-bound-the-batch',caption(173,59,'Tₙ =',C.ink,23)+
      frac(282,52,'n(n + 1)','2',{size:21,color:C.blue})+
      caption(250,116,'T₆₃ = 2016 < 2024 ≤ 2080 = T₆₄',C.blue,18));
    if(step===2)art+=mark('bins-fourth-of-five', ['A','B','C','D','E'].map((v,i)=>{
      const x=75+87.5*i;
      return rect(x-30,158,60,46,{fill:i===3?C.light:C.paper,stroke:i===3?C.teal:C.line,width:1.2})+
        caption(x,187,v,i===3?C.teal:C.muted,19);
    }).join('')+writeMath(250,252,'64 = 5 × 12 + 4',t,23));
    return art;
  }
  findBatchAndBin.stepCount=2;

  function balanceSignsOfOddNumbers(step,t){
    let art=mark('odd-signs-positive-original-sum',
      caption(250,59,'1 + 3 + 5 + ⋯ + 99 = 50²',C.blue,21)+caption(250,111,'50² = 2500',C.teal,20));
    if(step>=2)art+=mark('odd-signs-positive-and-negative-blocks',
      rect(55,140,160,44,{fill:'#e4eef8',stroke:C.blue,width:1.1})+
      rect(285,140,160,44,{fill:C.light,stroke:C.teal,width:1.1})+
      caption(136,167,'k²',C.blue,20)+caption(250,169,'−',C.ink,20)+caption(365,167,'2500 − k²',C.teal,20));
    if(step===3)art+=mark('odd-signs-lower-bound-fifteen',caption(250,214,'35² < 1250 < 36²',C.blue,20)+
      writeMath(250,262,'50 − 35 = 15',t,24));
    return art;
  }
  balanceSignsOfOddNumbers.stepCount=3;

  function bringRectangleSidesTogether(step,t){
    let art=mark('minimum-perimeter-area-and-nearby-sides',
      rect(81,67,143,149,{fill:'#e4eef8',stroke:C.blue,width:1.5})+
      caption(153,134,'2024',C.blue,20)+caption(154,240,'44',C.teal,19)+caption(56,147,'46',C.teal,19)+
      caption(364,97,'a ≤ √2024 < 45',C.ink,18));
    if(step>=2)art+=mark('minimum-perimeter-side-difference',
      caption(362,149,'(a + b)²',C.blue,20)+caption(361,181,'= (b − a)² + 4 × 2024',C.teal,15));
    if(step===3)art+=mark('minimum-perimeter-one-eighty',writeMath(366,249,'2(44 + 46) = 180',t,16));
    return art;
  }
  bringRectangleSidesTogether.stepCount=3;

  function factorIntegerPowerSum(step,t){
    let art=mark('power-sum-common-factor',caption(250,73,'7²⁰²⁴ + 7²⁰²⁵ + 7²⁰²⁶',C.blue,22)+
      caption(250,142,'7²⁰²⁴(1 + 7 + 7²)',C.teal,22));
    if(step===2)art+=mark('power-sum-multiple-of-nineteen',caption(250,197,'1 + 7 + 49 = 57 = 3 × 19',C.blue,20)+
      writeMath(250,261,'0',t,28));
    return art;
  }
  factorIntegerPowerSum.stepCount=2;

  function matchDivisorPairs(step,t){
    const parts=[1,2,3,6,7,14,21,42];
    let art=mark('divisor-pairs-eight-factors',parts.map((v,i)=>{
      const x=63+53*i;
      return rect(x-20,56,40,37,{fill:C.paper,stroke:C.line,width:1.2})+caption(x,80,String(v),C.blue,16);
    }).join(''));
    if(step>=2)art+=mark('divisor-pairs-four-equal-products',parts.slice(0,4).map((v,i)=>{
      const x=84+111*i;
      return caption(x,147,v+' × '+parts[7-i],C.blue,17)+caption(x,181,'= 42',C.teal,17);
    }).join(''));
    if(step===3)art+=mark('divisor-pairs-units-digit',caption(141,237,'42⁴ ≡ 2⁴ (mod 10)',C.blue,17)+
      writeMath(365,240,'16 → 6',t,23));
    return art;
  }
  matchDivisorPairs.stepCount=3;

  function expandSumForPairProductMean(step,t){
    let art=mark('pair-product-mean-two-given-sums',caption(250,68,'a + b + c = 0',C.blue,23)+
      caption(250,128,'a² + b² + c² = 30',C.teal,21));
    if(step===2)art+=mark('pair-product-mean-negative-five',
      caption(250,178,'0 = 30 + 2(ab + ac + bc)',C.blue,20)+
      frac(192,238,'−15','3',{size:22,color:C.teal})+writeMath(306,245,'= −5',t,25));
    return art;
  }
  expandSumForPairProductMean.stepCount=2;

  function chooseDistinctLanguageSets(step,t){
    let art=mark('language-sets-samples-of-equal-size',
      caption(250,66,'{A, B, D, F}',C.blue,21)+caption(250,112,'{A, C, D, G}',C.teal,21));
    if(step>=2)art+=mark('language-sets-largest-in-middle',
      frac(205,156,'n − r','r + 1',{color:C.blue,size:21})+caption(332,161,'r ≈ n ÷ 2',C.teal,18));
    if(step===3)art+=mark('language-sets-eight-versus-nine',
      caption(127,225,'C(8, 4) = 70',C.muted,19)+caption(367,225,'C(9, 4) = 126',C.teal,19)+
      writeMath(250,271,'9',t,25));
    return art;
  }
  chooseDistinctLanguageSets.stepCount=3;

  function minimizeTwoSquareParts(step,t){
    let art=mark('radicals-square-the-sum',
      caption(250,57,'x + y + 2√(xy) = 1183',C.blue,22)+
      caption(250,105,'√(xy) ∈ ℚ',C.teal,21));
    if(step>=2)art+=mark('radicals-common-square-free-part',
      caption(250,151,'1183 = 7 × 13²',C.blue,20)+caption(250,186,'x = 7a², y = 7b², a + b = 13',C.teal,19));
    if(step===3)art+=mark('radicals-closest-two-integers',
      caption(128,239,'a = 6, b = 7',C.blue,19)+writeMath(355,242,'7(36 + 49) = 595',t,19));
    return art;
  }
  minimizeTwoSquareParts.stepCount=3;

  function compareMeansMediansAndRange(step,t){
    if(step===1)return mark('three-entries-median-and-range',
      caption(250,92,'0 ≤ x ≤ y ≤ z ≤ 8',C.ink,23)+
      [3,4,5,6].map((v,i)=>caption(118+88*i,177,String(v),C.blue,24)).join(''));
    if(step===2)return mark('three-entries-integer-mean',
      caption(250,70,'24.8 + x + y + z',C.blue,22)+
      caption(250,132,'36, 45',C.teal,23)+caption(250,217,'x + y + z = 11.2, 20.2',C.blue,21));
    if(step===3)return mark('three-entries-rule-out-median-three',
      caption(250,91,'z = 3  ⇒  x + y + z ≤ 9',C.gold,21)+
      caption(250,196,'y = 4, 5  ⇒  x + y + z = 11.2',C.teal,20));
    const row=(y,values,color)=>values.map((v,i)=>caption(156+i*94,y,v,color,21)).join('');
    let art=mark('three-entries-median-four-and-five',
      row(82,['0.1','4','7.1'],C.blue)+row(137,['0','5','6.2'],C.teal));
    if(step===5)art+=mark('three-entries-three-valid-triples',
      row(192,['6','6.2','8'],C.blue)+writeMath(250,263,'3',t,26));
    return art;
  }
  compareMeansMediansAndRange.stepCount=5;

  const parityNames=[['짝수','홀수'],['Even','Odd'],['偶数','奇数']];
  function removeEvenEntriesInGroups(step,t,locale){
    const [even,odd]=parityNames[locale],chips=(values,y)=>values.map((v,i)=>{
      const x=101+95*i,isEven=v===even,color=isEven?C.blue:C.teal;
      return rect(x-37,y-24,74,39,{fill:isEven?'#e5eef8':C.light,stroke:color,width:1.1})+
        caption(x,y+1,v,color,16);
    }).join('');
    if(step===1)return mark('parity-groups-lose-at-most-three-evens',
      chips([even,even,even,even],98)+caption(250,177,'4 → 1',C.blue,23)+caption(250,229,'4 − 1 = 3',C.teal,20));
    if(step===2)return mark('parity-groups-minimum-operation-count',
      caption(250,94,'1012 = 3 × 337 + 1',C.blue,23)+
      caption(250,190,'2024 − 3 × 338 = 1010',C.teal,23));
    return mark('parity-groups-construct-all-odd',
      chips([even,even,even,odd],74)+caption(250,113,'× 337',C.muted,17)+
      chips([even,odd,odd,odd],186)+writeMath(250,256,'1010',t,26));
  }
  removeEvenEntriesInGroups.stepCount=3;

  function orderFinishersWithOneTie(step,t){
    let art=mark('snail-finish-orders-no-ties',caption(250,56,'5! = 120',C.blue,24));
    if(step===2)art+=mark('snail-finish-orders-one-tie-block',
      rect(104,113,119,61,{fill:C.light,stroke:C.teal,width:1.2})+
      caption(163,151,'{A, B}',C.teal,20)+caption(342,150,'C, D, E',C.blue,21)+
      caption(250,231,'C(5, k) × (6 − k)!',C.ink,21));
    if(step===3)art+=mark('snail-finish-orders-sum-over-tie-sizes',
      ['240','60','10','1'].map((v,i)=>{
        const x=92+105*i;
        return caption(x,120,'k = '+(i+2),C.muted,16)+caption(x,163,v,C.teal,22);
      }).join('')+writeMath(250,247,'120 + 240 + 60 + 10 + 1 = 431',t,19));
    return art;
  }
  orderFinishersWithOneTie.stepCount=3;

  function countResiduesModuloOneTwentyFive(step,t){
    let art=mark('power-mod-125-split-by-five',
      caption(130,68,'5 | n',C.blue,19)+caption(366,68,'5 ∤ n',C.teal,20)+
      caption(130,129,'n¹⁰⁰ ≡ 0',C.blue,18)+caption(366,129,'n² = 5k ± 1',C.teal,21));
    if(step>=2)art+=mark('power-mod-125-binomial-terms',
      caption(130,182,'50 × 5',C.blue,18)+caption(250,182,'1225 × 25',C.blue,18)+
      caption(393,182,'5³ | (5k)ʲ, j ≥ 3',C.teal,16));
    if(step===3)art+=mark('power-mod-125-possible-residues',
      caption(166,248,'{0, 1}',C.teal,21)+writeMath(353,248,'2',t,26));
    return art;
  }
  countResiduesModuloOneTwentyFive.stepCount=3;

  function countMatchedShoeArrangements(step,t){
    if(step===1)return mark('shoe-arrangements-forbidden-alternation',caption(156,124,'L R L',C.gold,29)+
      caption(346,124,'R L R',C.gold,29)+segment([111,115],[198,115],C.gold,2)+
      segment([301,115],[391,115],C.gold,2));
    let art=mark('shoe-arrangements-four-starting-patterns',
      ['L L L R R R','L R R R L L','L L R R R L','L R R L L R'].map((v,i)=>{
        const y=61+46*i;
        return caption(155,y,v,C.blue,19)+caption(346,y,String([1,2,2,3][i]),C.muted,18);
      }).join(''));
    if(step===3)art+=mark('shoe-arrangements-weight-by-change-count',
      caption(420,61,'12',C.teal,19)+[0,1,2].map(i=>caption(420,107+46*i,'6',C.teal,19)).join(''));
    if(step===4)art+=mark('shoe-arrangements-count-both-starts',writeMath(250,266,'2 × 12 + 4 × 6 + 2 × 6 = 60',t,18));
    return art;
  }
  countMatchedShoeArrangements.stepCount=4;

  function countThreesInCommitteeAssignments(step,t){
    let art=mark('committee-count-divide-orderings',frac(250,76,'16!','(4!)⁵',{color:C.blue,size:24}));
    if(step>=2)art+=mark('committee-add-chair-and-secretary',
      frac(250,143,'16! × 4⁴ × 3⁴','(4!)⁵',{color:C.teal,size:20}));
    if(step===3)art+=mark('committee-factor-three-valuation',
      caption(144,221,'(5 + 1 + 4) − 5',C.blue,20)+writeMath(378,224,'= 5',t,24));
    return art;
  }
  countThreesInCommitteeAssignments.stepCount=3;

  function sumFibonacciQuotients(step,t){
    const slot=i=>42+45.5*i;
    const numerators=['1','3','8','21','55','144','377','987','2584','6765'];
    const denominators=['1','1','2','3','5','8','13','21','34','55'];
    const quotients=['1','3','4','7','11','18','29','47','76','123'];
    let art=mark('fibonacci-quotients-build-the-sequence',
      caption(246,49,'1, 1, 2, 3, 5, 8, …',C.blue,20)+caption(246,84,'Fₙ₊₂ = Fₙ₊₁ + Fₙ',C.teal,18));
    if(step>=2)art+=mark('fibonacci-quotients-ten-fractions',
      numerators.map((v,i)=>frac(slot(i),145,v,denominators[i],{size:11,color:C.blue})).join(''));
    if(step===3)art+=mark('fibonacci-quotients-sum',
      quotients.map((v,i)=>caption(slot(i),197,v,C.teal,15)).join('')+writeMath(250,254,'319',t,26));
    return art;
  }
  sumFibonacciQuotients.stepCount=3;

  const oddOrEvenNames=[['m이 짝수일 때','m이 홀수일 때'],['Even m','Odd m'],['m 为偶数','m 为奇数']];
  function checkPolynomialValuesForIntegerResults(step,t,locale){
    const headings=oddOrEvenNames[locale];
    let art=mark('polynomial-integrality-clear-denominator',caption(250,57,'8P(m) = 4m + 2m² + m⁴ + m⁸',C.blue,21)+
      caption(250,115,'8 | 8P(m)',C.teal,23));
    if(step>=2)art+=mark('polynomial-integrality-two-parities',caption(126,158,headings[0],C.muted,16)+
      caption(376,158,headings[1],C.muted,16)+
      caption(126,195,'0 + 0 + 0 + 0',C.blue,18)+caption(376,195,'4 + 2 + 1 + 1',C.teal,18));
    if(step===3)art+=mark('polynomial-integrality-four-values',caption(143,253,'8 ≡ 0 (mod 8)',C.blue,20)+
      writeMath(383,252,'4',t,25));
    return art;
  }
  checkPolynomialValuesForIntegerResults.stepCount=3;

  window.GFIELDProcessAMC10B2024=Object.freeze({
    1:countLineFromBothEnds,2:subtractMatchingFactorials,3:countIntegersInPiInterval,4:findBatchAndBin,
    5:balanceSignsOfOddNumbers,6:bringRectangleSidesTogether,7:factorIntegerPowerSum,8:matchDivisorPairs,
    9:expandSumForPairProductMean,10:parallelogram,11:rightTriangle,12:chooseDistinctLanguageSets,
    13:minimizeTwoSquareParts,14:dartboard,15:compareMeansMediansAndRange,16:removeEvenEntriesInGroups,
    17:orderFinishersWithOneTie,18:countResiduesModuloOneTwentyFive,19:lattice,20:countMatchedShoeArrangements,
    21:circles,22:countThreesInCommitteeAssignments,23:sumFibonacciQuotients,
    24:checkPolynomialValuesForIntegerResults,25:brickBlock
  });
})();
