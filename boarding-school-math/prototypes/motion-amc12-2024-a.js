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
    if(step===1)picture+=caption(407,145,words(lang,'5행에서 시작','Start at row 5','从第5行开始'));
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

  window.GFIELDProcessAMC12A2024=Object.freeze({7:vectors,14:array,18:cards,20:probability,22:toothpicks});
})();
