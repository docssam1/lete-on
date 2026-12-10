// Based on the numbering of the administered paper, including the reordered geometry items.
(() => {
  'use strict';
  const {C,text,line,rect,dot,frac,part,mix,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDHandwriting;
  const words=(i,ko,en,zh)=>[ko,en,zh][i];
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  const point=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
  const segment=(a,b,color=C.ink,width=2)=>line(...a,...b,{color,width});
  const caption=(x,y,value,color=C.teal)=>text(x,y,value,{size:17,color});
  const polygon=(points,color=C.ink,fill='none',width=1.7)=>
    '<polygon points="'+points.map(p=>p.join(',')).join(' ')+'" fill="'+fill+'" stroke="'+color+'" stroke-width="'+width+'" stroke-linejoin="round" />';
  function arrow(a,b,t,color) {
    if(!t)return '';
    const end=point(a,b,t);
    const angle=Math.atan2(end[1]-a[1],end[0]-a[0]);
    const tip=side=>[end[0]-9*Math.cos(angle+side*.48),end[1]-9*Math.sin(angle+side*.48)];
    return segment(a,end,color,3)+segment(end,tip(1),color,3)+segment(end,tip(-1),color,3);
  }

  function vectors(step,t,lang) {
    const a=[62,140], b=[171,249], c=[280,140], m=[171,140], p=[114,140], q=[228,140];
    let picture=polygon([a,b,c])+line(...m,...b,{dash:'5 5',color:C.line,width:1.8});
    for(const [pos,label,dx,dy] of [[a,'A',-10,-10],[b,'B',-12,19],[c,'C',10,-10],[p,'Pᵢ',-1,-13],[m,'M',0,-13],[q,'P₂₀₂₅₋ᵢ',4,-13]]) {
      picture+=dot(...pos,3,{fill:C.ink})+caption(pos[0]+dx,pos[1]+dy,label,C.ink);
    }
    picture+=mark('paired-vectors',arrow(b,p,step===1?part(t,0,.46):1,C.blue)+arrow(b,q,step===1?part(t,.18,.68):1,C.gold));
    const high=[171,31];
    picture+=mark('vector-sum',arrow(p,high,step===1?part(t,.42,.77):1,C.gold)+
      arrow(b,high,step===1?part(t,.7,1):1,C.teal));
    if(step>=2){
      picture+=caption(376,133,'AC = 2',C.blue)+caption(376,169,'BM = 1');
      picture+=caption(375,207,words(lang,'한 쌍의 길이 2','One pair has length 2','每对的和长为 2'));
    }
    if(step>=3)picture+=write(375,248,['2 × 1012 = 2024'],t,{size:19});
    return picture;
  }
  vectors.prompt=['빗변에 일정한 간격으로 놓인 점 2024개를 대칭인 두 점씩 묶어 벡터를 더해 보자.',
    'Pair the 2024 equally spaced points on the hypotenuse to add their vectors.',
    '将斜边上等距排列的2024个点对称配对，再将向量相加。'];

  function array(step,t,lang) {
    const grid=[[12,29,46,63,80],[12,24,36,48,60],[12,19,26,33,40],[12,14,16,18,20],[12,9,6,3,0]];
    const given=new Set(['1,3','2,0','3,2','4,4']);
    const first={'3,0':'6 + 2d','4,0':'4d','4,1':'3d','4,2':'2d','4,3':'d'};
    const keyCells=new Set(['0,0','0,1','0,2','3,0','3,3','4,0','4,1','4,2','4,3']);
    const x=col=>40+col*63, y=row=>35+row*46;
    let picture='';
    for(const [r,row] of grid.entries())for(const [c,value] of row.entries()){
      const id=r+','+c, fixed=given.has(id), target=id==='0,1', known=keyCells.has(id);
      const entry=fixed?value:step>=3&&known?value:target?'?':first[id]||(step>=2&&id==='3,3'?'16 + 2d/3':'');
      const fill=target&&step===3?'#d9eeea':fixed?'#e8f0f8':known&&entry&&step<3?'#f8e8d8':C.paper;
      picture+=group(rect(x(c),y(r),63,46,{fill,stroke:C.line,width:1})+
        text(x(c)+31.5,y(r)+29,entry,{size:typeof entry==='string'&&entry.length>4?13:19,color:fixed?C.blue:target&&step===3?C.teal:C.ink}),
      'data-cell="'+(r+1)+'-'+(c+1)+'"');
    }
    if(step===1)picture+=mark('array-start-at-last-row',caption(407,145,words(lang,'5행에서 시작','Start at row 5','从第5行开始')));
    if(step===2)picture+=mark('row-four',rect(x(0),y(3),252,46,{fill:'none',stroke:C.gold,width:2})+
      caption(407,145,'d = 3',C.gold));
    if(step===3)picture+=mark('target-average',caption(405,101,words(lang,'첫 행의 가운데 수','Midpoint value','中间数'))+
      frac(405,137,'12 + 46','2',{size:18,color:C.teal})+write(404,197,['29'],t,{size:25}));
    return picture;
  }
  array.prompt=['행과 열이 모두 등차수열일 때 첫째 행 둘째 열의 값을 찾아 보자.',
    'Find the second entry in the first row using the row and column progressions.',
    '利用行与列的等差关系，求第1行第2列的数。'];

  function cards(step,t,lang) {
    const cx=173, cy=145, r=112;
    const circle=(degrees)=>{
      const angle=degrees*Math.PI/180;
      return [cx+r*Math.cos(angle),cy-r*Math.sin(angle)];
    };
    const frame=(prior,next,color,fill)=>polygon([circle(prior),circle(next),circle(prior+180),circle(next+180)],color,fill,2);
    let picture=dot(cx,cy,r,{fill:'none',stroke:C.line})+frame(30,0,C.ink,'none');
    picture+=dot(cx,cy,3,{fill:C.ink})+caption(cx-14,cy-8,'O',C.ink);
    for(const [angle,name,dx,dy] of [[0,'A',12,18],[30,'B',8,-12],[180,'C',-14,-10]]){
      const location=circle(angle);
      picture+=dot(...location,4,{fill:C.ink})+caption(location[0]+dx,location[1]+dy,name,C.ink);
    }
    picture+=line(...circle(0),...circle(180),{dash:'5 5',color:C.blue,width:1.8});
    picture+=mark('central-angle',line(cx,cy,...circle(30),{dash:'5 5',color:C.gold,width:1.8})+
      caption(cx+49,cy-11,'30°',C.gold));
    if(step>=2){
      const around=Array.from({length:step===2?2:5},(_,i)=>{
        const opacity=part(t,i*.12,i*.12+.27), angle=-30*i;
        return group(frame(angle,angle-30,i===4?C.teal:C.blue,i===4?'#d9eeea60':'none'),'opacity="'+opacity+'"');
      });
      picture+=mark('rotated-cards',around.join(''));
    }
    picture+=caption(397,96,words(lang,'원의 지름','Circle diameter','圆的直径'),C.ink);
    picture+=caption(398,130,'30°',C.gold);
    if(step>=2)picture+=caption(398,175,step===2?'0°  →  −30°  →  −60°':'30°  ↔  −150°');
    if(step===3)picture+=mark('return-vertex',dot(...circle(30),9,{fill:'none',stroke:C.teal,width:3})+
      caption(396,215,words(lang,'여섯 번째 카드','Sixth card','第六张卡片')));
    return picture;
  }
  cards.prompt=['직사각형 카드를 같은 중심 주위로 돌려 B에 꼭짓점이 처음 겹치는 때를 찾아 보자.',
    'Rotate the rectangles around the common centre and find when a vertex first lands on B.',
    '让长方形卡片绕共同中心旋转，确定顶点第一次落在B上的时刻。'];

  function probability(step,t,lang) {
    const start=46, bottom=245, size=205, at=(x,y)=>[start+x*size,bottom-y*size];
    let picture=rect(start,bottom-size,size,size,{stroke:C.line,width:1.5});
    picture+=arrow(at(0,0),at(1.08,0),1,C.ink)+arrow(at(0,0),at(0,1.07),1,C.ink);
    picture+=caption(277,251,'x',C.ink)+caption(30,34,'y',C.ink)+caption(30,266,'0',C.ink);
    picture+=caption(251,268,'1',C.ink)+caption(30,45,'1',C.ink);
    picture+=frac(149,261,'1','2',{size:12,color:C.ink})+frac(29,142,'1','2',{size:12,color:C.ink});
    const curve=Array.from({length:41},(_,i)=>{
      const x=.5+i/80;
      return at(x,.5/x);
    });
    const boundary=curve.map((p,i)=>(i?'L':'M')+p.join(' ')).join(' ');
    picture+=mark('probability-boundary','<path d="'+boundary+'" fill="none" stroke="'+C.teal+'" stroke-width="3" />'+
      dot(...at(.5,1),4)+dot(...at(1,.5),4));
    picture+=caption(357,94,'xy <',C.ink)+frac(393,92,'1','2',{size:15,color:C.ink});
    if(step>=2){
      const fade=step===2?part(t,.13,.79):1;
      picture+=mark('complement-bounds',group(polygon([at(.5,1),at(1,1),at(1,.5),at(.5,.5)],C.blue,'none',1.6)+
        polygon([at(.5,1),at(1,1),at(1,.5)],C.gold,'#f1d9be70',1.6)+
        polygon([at(1,1),...curve],C.teal,'#d9eeea77',1.4),'opacity="'+fade+'"'));
      picture+=caption(375,133,words(lang,'반대 사건의 넓이','Complementary area','补事件的面积'));
      picture+=frac(313,166,'1','8',{size:16,color:C.gold})+caption(350,170,'<')+
        caption(377,170,'A')+caption(405,170,'<')+frac(446,166,'1','4',{size:16,color:C.blue});
    }
    if(step===3)picture+=mark('probability-interval',write(377,229,[['3','4'],' < P < ',['7','8']],t,{size:19}));
    return picture;
  }
  probability.prompt=['두 길이를 x와 y라고 놓고 넓이 조건을 만족하는 부분을 단위 정사각형에 표시해 보자.',
    'Represent the two random lengths by x and y and mark the area condition on a unit square.',
    '把两个随机长度记为x和y，在单位正方形内表示面积条件。'];

  function toothpicks(step,t,lang) {
    const x=col=>46+col*48, y=row=>79+row*45;
    const grid=(a,b)=>segment([x(a[0]),y(a[1])],[x(b[0]),y(b[1])],C.line,1.2);
    const pick=(a,b,color)=>segment([x(a[0]),y(a[1])],[x(b[0]),y(b[1])],color,4);
    let picture='';
    for(let col=0;col<9;col++)picture+=grid([col,0],[col,3]);
    for(let row=0;row<4;row++)picture+=grid([0,row],[8,row]);
    for(let col=0;col<8;col++)picture+=caption(x(col)+24,y(1)+29,'1',C.ink);
    if(step===1){
      picture+=mark('upper-loop',pick([0,0],[8,0],C.blue)+pick([0,1],[8,1],C.blue)+
        pick([0,0],[0,1],C.blue)+pick([8,0],[8,1],C.blue));
      picture+=caption(238,245,words(lang,'위쪽 고리의 예 · 아래쪽도 가능','Upper loop shown; lower loop also works','示例为上方闭环，下方也可以'));
      return picture;
    }
    picture+=mark('full-height-crossings',pick([1,0],[1,3],C.blue)+
      (step>=3?pick([7,0],[7,3],C.blue):''));
    if(step===2){
      for(const col of [0,1])for(const row of [1,2]){
        const cx=x(col)+24,cy=y(row);
        picture+=segment([cx-5,cy-5],[cx+5,cy+5],C.gold)+segment([cx-5,cy+5],[cx+5,cy-5],C.gold);
      }
      picture+=caption(238,245,words(lang,'숫자 1 옆에서 꺾으면 변을 두 번 세게 돼','A turn here would give a numbered cell two sides','在这里转弯，会使数字格有两条边'));
      return picture;
    }
    for(const col of [0,8])picture+=line(x(col),y(0),x(col),y(3),{color:C.blue,width:2,dash:'5 5'});
    picture+=caption(238,245,step===3
      ?words(lang,'양쪽에서 세로선의 위치를 하나씩 골라','Choose one crossing on each side','左右各选一处穿越位置')
      :words(lang,'이 배치에서는 가운데 6칸의 변을 골라','Choose edges for the six middle cells','这组穿越位置中间有6个格子要选边'));
    if(step===4){
      const top=[1,0,1,1,0,0], bottom=top.map(row=>row+2);
      function path(rows,outer,color){
        let drawing='', previous=outer;
        rows.forEach((row,i)=>{
          const col=i+1;
          drawing+=pick([col,previous],[col,row],color)+pick([col,row],[col+1,row],color);
          previous=row;
        });
        return drawing+pick([7,previous],[7,outer],color);
      }
      picture+=mark('sample-choice-paths',group(path(top,0,C.teal)+path(bottom,3,C.gold),'opacity="'+part(t,.05,.66)+'"'));
      picture+=write(239,277,['2 + 64 + 64 + 16 = 146'],part(t,.56,1),{size:19});
    }
    return picture;
  }
  toothpicks.prompt=['가운데 숫자 줄을 지나거나 피하면서 각 숫자 칸의 변을 하나씩 쓰는 고리를 세어 보자.',
    'Count the loops that use exactly one edge of each numbered cell.',
    '计算每个数字格恰好使用一条边的闭合曲线条数。'];

  const writeMath=(x,y,value,t,size=22)=>window.GFIELDInk2023.write(x,y,[value],t,{size});
  const shareAMC10=(number,steps)=>{
    const render=(step,t,locale)=>window.GFIELDProcessAMC10A2024[number](step,t,locale);
    render.stepCount=steps;
    return render;
  };

  function compareMeansAfterRemovingSixes(step,t){
    let scene=mark('removed-sixes-compare-counts-and-totals',
      caption(136,63,'20 × 45 = 900',C.blue)+caption(372,63,'20 − k',C.teal)+
      rect(76,101,348,48,{fill:'#e8f0f8',stroke:C.line,width:1.2})+
      rect(345,101,79,48,{fill:'#f6e8d5',stroke:C.gold,width:1.2})+
      caption(208,132,'900 − 6k',C.blue)+caption(385,132,'6k',C.gold));
    if(step===2)scene+=mark('removed-sixes-seven-entries',
      caption(250,200,'900 − 6k = 66(20 − k)',C.blue)+writeMath(250,255,'60k = 420, k = 7',t));
    return scene;
  }
  compareMeansAfterRemovingSixes.stepCount=2;

  function testLogarithmicDomain(step,t){
    let scene=mark('trig-logs-positive-factors',
      caption(146,62,'sin(3θ) > 0',C.blue)+caption(354,62,'cos(2θ) > 0',C.teal)+
      caption(250,125,'sin(3θ) cos(2θ) = 1',C.ink));
    if(step>=2)scene+=mark('trig-logs-both-factors-must-equal-one',
      caption(147,178,'sin(3θ) = 1',C.blue)+caption(354,178,'cos(2θ) = 1',C.teal));
    if(step===3)scene+=mark('trig-logs-no-common-input',
      caption(142,234,'θ = 0, π, 2π',C.ink)+caption(348,234,'sin(3θ) = 0',C.gold)+
      writeMath(250,274,'0',t,23));
    return scene;
  }
  testLogarithmicDomain.stepCount=3;

  function relateTheTwoAcuteAngles(step,t){
    let scene=mark('acute-angles-first-triangle',
      polygon([[64,181],[196,181],[64,82]],C.blue,'#e4eef8')+
      caption(131,204,'4',C.blue)+caption(50,137,'3',C.blue)+caption(143,121,'5',C.blue)+
      caption(173,171,'α',C.blue)+caption(127,259,'sin(2α) = 24 ÷ 25',C.blue));
    if(step>=2)scene+=mark('acute-angles-second-triangle',
      polygon([[264,181],[456,181],[264,125]],C.teal,'#e3f1ec')+
      caption(361,204,'24',C.teal)+caption(249,151,'7',C.teal)+caption(348,140,'25',C.teal)+
      caption(415,173,'β',C.teal)+caption(363,232,'cos β = 24 ÷ 25',C.teal));
    if(step===3)scene+=mark('acute-angles-complements',frac(329,266,'π','2',{color:C.teal,size:15})+
      caption(400,270,'− 2α',C.teal)+caption(282,270,'β =',C.ink));
    return scene;
  }
  relateTheTwoAcuteAngles.stepCount=3;

  function locateExponentialAxis(step,t){
    const x0=155,y0=250;
    const path=[...Array(37)].map((_,i)=>{
      const x=(i-18)/8;
      return [x0+x*45,y0-(Math.exp(x+.5)+Math.exp(.5-x)-2)*30];
    }).filter(pos=>pos[1]>=37);
    let scene=mark('exponential-reflection-swap-exponents',
      '<polyline points="'+path.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="'+C.teal+'" stroke-width="2"/> '+
      caption(372,73,'x → −1 − x',C.blue)+caption(373,112,'x + 1 ↔ −x',C.ink));
    if(step>=2)scene+=mark('exponential-reflection-fixed-axis',
      line(x0,53,x0,254,{color:C.blue,width:1.4,dash:'5 4'})+
      caption(320,173,'x =',C.ink)+frac(381,168,'−1','2',{size:17,color:C.blue}));
    if(step===3)scene+=mark('exponential-reflection-image',
      segment([132.5,235],[177.5,235],C.gold,1.5)+
      dot(132.5,235,5,{fill:C.gold})+dot(177.5,235,5,{fill:C.teal})+
      caption(128,259,'−1',C.gold)+caption(183,259,'0',C.teal)+
      caption(340,240,'(0,',C.ink)+frac(382,234,'1','2',{color:C.teal,size:17})+caption(412,240,')',C.ink));
    return scene;
  }
  locateExponentialAxis.stepCount=3;

  function multiplyConjugatePolynomialValues(step,t){
    let scene=mark('polynomial-conjugates-pair-each-root',
      caption(250,72,'(2i − p)(−2i − p) = p² + 4',C.blue)+
      caption(250,129,'f(2i) × f(−2i)',C.teal));
    if(step>=2)scene+=mark('polynomial-conjugates-two-values',
      caption(139,188,'−5 − 10i',C.blue)+caption(369,188,'−5 + 10i',C.teal));
    if(step===3)scene+=mark('polynomial-conjugates-product',writeMath(250,249,'25 + 100 = 125',t,24));
    return scene;
  }
  multiplyConjugatePolynomialValues.stepCount=3;

  function countPositionsForColouredTokens(step,t){
    const groups=[['#f3dfdb','#a04439'],['#f6f6ee','#626464'],['#e2ebf6',C.blue]];
    let scene=mark('token-placements-twelve-slots',groups.map(([fill,color],i)=>{
      const x=43+i*144;
      return rect(x,58,126,58,{fill:C.paper,stroke:color,width:1.3})+
        [0,1,2,3].map(j=>dot(x+21+28*j,87,9,{
          fill:step>=2&&j<3-i?fill:C.paper,stroke:color,width:1.15
        })).join('');
    }).join('')+caption(250,153,'220 × 36 × 7',C.blue));
    if(step>=2)scene+=mark('token-placements-six-role-assignments',caption(250,187,'6 × 4 × 6 × 4',C.teal));
    if(step===3)scene+=mark('token-placements-reduce-probability',
      frac(161,233,'4','385',{size:21,color:C.teal})+writeMath(363,240,'4 + 385 = 389',t,20));
    return scene;
  }
  countPositionsForColouredTokens.stepCount=3;

  function findTheShorterCyclicDiagonal(step,t){
    const at=(x,y)=>[62+30*x,141-30*y];
    const a=at(0,0), c=at(7,0);
    const bx=52/7,dx=65/14;
    const b=at(bx,-Math.sqrt(64-bx*bx)),d=at(dx,Math.sqrt(25-dx*dx));
    let scene=mark('cyclic-diagonal-first-triangle',
      polygon([a,c,d],C.blue,'#e4eef8')+caption(135,94,'5',C.blue)+caption(257,102,'3',C.blue)+
      caption(207,109,'120°',C.gold)+caption(377,75,'AC² = 49',C.blue));
    if(step>=2)scene+=mark('cyclic-diagonal-find-fourth-side',
      polygon([a,b,c],C.teal,'#e5f1ec')+caption(160,202,'8',C.teal)+caption(293,189,'3',C.teal)+
      caption(370,129,'x² − 3x − 40 = 0',C.teal));
    if(step===3)scene+=mark('cyclic-diagonal-ptolemy',
      segment(b,d,C.gold,2.1)+caption(375,184,'7BD = 24 + 15',C.blue)+
      frac(375,230,'39','7',{color:C.teal,size:21}));
    return scene+[[a,'A',-13,3],[b,'B',0,17],[c,'C',16,0],[d,'D',0,-12]].map(([p,n,dx,dy])=>
      dot(...p,3,{fill:C.ink})+caption(p[0]+dx,p[1]+dy,n,C.ink)).join('');
  }
  findTheShorterCyclicDiagonal.stepCount=3;

  function boundSquareSumByTelescoping(step,t){
    if(step===1)return mark('series-square-sum-inductive-form',
      caption(250,61,'aₙ = n +',C.blue)+frac(329,55,'1','n',{color:C.blue,size:19})+
      caption(164,150,'1 +',C.teal)+frac(253,143,'1','n(n − 1)',{color:C.teal,size:17})+
      caption(251,212,'× (n − 1), + 1',C.muted));
    let scene=mark('series-square-sum-separate-integer-part',
      caption(167,71,'aₙ² = n² + 2 +',C.blue)+frac(313,65,'1','n²',{color:C.blue,size:18})+
      caption(250,138,'338350 + 200 + R',C.teal));
    if(step===3)scene+=mark('series-square-sum-two-sided-bound',
      frac(95,192,'1','n²',{color:C.blue,size:16})+caption(145,197,'<',C.muted)+
      frac(231,192,'1','n(n − 1)',{color:C.blue,size:16})+caption(383,199,'1 < R < 2',C.teal)+
      writeMath(250,263,'338551',t,25));
    return scene;
  }
  boundSquareSumByTelescoping.stepCount=3;

  function compareRootsOfTangentPolynomial(step,t){
    let scene=mark('tangent-squares-four-odd-angles',
      [1,3,5,7].map((v,i)=>frac(82+112*i,70,v===1?'π':v+'π','16',{color:C.blue,size:20})).join('')+
      caption(250,127,'cos(8u) = 0',C.teal));
    if(step>=2)scene+=mark('tangent-squares-four-root-polynomial',
      caption(250,174,'1 − 28T + 70T² − 28T³ + T⁴ = 0',C.blue));
    if(step===3)scene+=mark('tangent-squares-drop-complementary-pairs',
      caption(145,221,'π + 7π = 8π',C.gold)+caption(354,221,'3π + 5π = 8π',C.gold)+
      writeMath(250,265,'70 − 1 − 1 = 68',t,24));
    return scene;
  }
  compareRootsOfTangentPolynomial.stepCount=3;

  function minimizeAcuteTetrahedronFaces(step,t){
    if(step<=2){
      const bottom=[130,209],top=[192,55],left=[68,117],right=[254,147];
      let scene=mark('tetrahedron-unfold-the-two-faces',
        polygon([left,top,right,bottom],C.blue,'#e4eef8')+segment(bottom,top,C.teal,2.2)+
        caption(154,132,'c',C.teal)+caption(120,78,'a',C.blue)+caption(225,89,'b',C.blue));
      if(step===2)scene+=mark('tetrahedron-the-second-diagonal',
        segment(left,right,C.gold,1.9)+caption(374,114,'2a² + 2b² − c²',C.blue)+
        caption(374,177,'a² + b² > c²',C.teal));
      return scene;
    }
    if(step===3)return mark('tetrahedron-compare-integer-faces',
      caption(250,67,'a² > 2b + 1',C.blue)+caption(250,140,'(a, b, c) = (4, 5, 6)',C.teal)+
      caption(250,212,'a ≥ 4, b ≥ 6:   A ≥ 6√3',C.blue));
    const at=([u,v,w])=>[141+139*u-57*v,229-109*w-27*u-45*v];
    const vertices=Array.from({length:8},(_,n)=>[n&1,(n>>1)&1,(n>>2)&1]);
    let scene=vertices.map((p,n)=>[1,2,4].filter(bit=>!(n&bit)).map(bit=>
      line(...at(p),...at(vertices[n+bit]),{color:C.line,width:1.2,dash:'4 3'})).join('')).join('');
    const corners=[0,3,5,6].map(n=>at(vertices[n]));
    scene+=corners.map((p,i)=>corners.slice(i+1).map(q=>segment(p,q,C.blue,2)).join('')+dot(...p,4,{fill:C.teal})).join('');
    return mark('tetrahedron-box-face-diagonals',scene+
      [45,27,5].map((n,i)=>frac(320+55*i,66,String(n),'2',{size:16,color:C.blue})).join('')+
      caption(376,119,'4², 5², 6²',C.blue)+frac(376,173,'15√7','4',{size:20,color:C.teal})+
      caption(377,237,'15√7',C.ink));
  }
  minimizeAcuteTetrahedronFaces.stepCount=4;

  function countMirrorSymmetricRationalGraphs(step,t){
    if(step===1)return mark('mirror-rational-lines',
      segment([79,223],[259,43],C.blue,2)+segment([76,51],[242,217],C.teal,2)+
      caption(129,205,'y = x',C.blue)+caption(194,229,'y = −x + k',C.teal)+
      caption(376,109,'a = d, b = 0:  10',C.blue)+caption(376,179,'a = −d:  110',C.teal));
    if(step===2)return mark('mirror-rational-invariance-condition',
      caption(250,60,'cxy + dy − ax − b = 0',C.blue)+
      caption(250,124,'cxy + dx − ay − b = 0',C.teal)+
      caption(250,208,'(a + d)(y − x) = 0  ⇒  d = −a',C.ink));
    if(step===3)return mark('mirror-rational-count-exclusions',
      caption(250,64,'10 × 11 × 11 = 1210',C.blue)+
      caption(250,116,'bc = −a²',C.gold)+
      [10,4,12,4,4,4].map((v,i)=>{
        const x=79+i*68;
        return caption(x,177,String(i),C.muted)+caption(x,216,String(v),C.teal);
      }).join(''));
    return mark('mirror-rational-total-graphs',
      caption(250,116,'120 + 1210 − 10 − 28',C.blue)+writeMath(250,214,'1292',t,33));
  }
  countMirrorSymmetricRationalGraphs.stepCount=4;

  window.GFIELDProcessAMC12A2024=Object.freeze({
    1:shareAMC10(1,2),2:shareAMC10(2,3),3:shareAMC10(4,2),4:shareAMC10(5,2),
    5:compareMeansAfterRemovingSixes,6:shareAMC10(7,3),7:vectors,8:testLogarithmicDomain,
    9:shareAMC10(15,3),10:relateTheTwoAcuteAngles,11:shareAMC10(18,3),12:shareAMC10(19,3),
    13:locateExponentialAxis,14:array,15:multiplyConjugatePolynomialValues,16:countPositionsForColouredTokens,
    17:shareAMC10(23,3),18:cards,19:findTheShorterCyclicDiagonal,20:probability,
    21:boundSquareSumByTelescoping,22:toothpicks,23:compareRootsOfTangentPolynomial,
    24:minimizeAcuteTetrahedronFaces,25:countMirrorSymmetricRationalGraphs
  });
})();
