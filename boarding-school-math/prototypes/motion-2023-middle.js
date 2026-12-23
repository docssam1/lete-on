/* Original AMC 8 (2023) solution diagrams, questions 10–17. */
(() => {
  'use strict';
  const clamp = n => Math.max(0, Math.min(1,n));
  const part = (t,a,b) => clamp((t-a)/(b-a));
  const mix = (a,b,t) => a+(b-a)*t;
  const T = (l,a,b,c) => [a,b,c][l] || a;
  const ink = '#19364a', green = '#006b65', pale = '#bde7dc', muted = '#536a79', rule = '#bfd0d4', gold = '#a84d12', white = '#fff', blue = '#2e5d91';
  const txt = (x,y,v,size=17,color=ink,anchor='middle') => window.GFIELDProcessInk.text(x,y,String(v),{size,color,anchor,weight:650});
  const frac = (x,y,n,d,size=24) => window.GFIELDProcessInk.frac(x,y,n,d,{size,color:ink});
  const ln = (x,y,X,Y,color=ink,w=2,dash='') => '<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
  const rc = (x,y,w,h,fill,stroke='none',rx=0) => '<rect x="'+x+'" y="'+y+'" width="'+Math.max(0,w)+'" height="'+Math.max(0,h)+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'"/>';
  const circ = (x,y,r,fill,stroke='none',width=1.5) => '<circle cx="'+x+'" cy="'+y+'" r="'+Math.max(0,r)+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
  const path = (d,fill,stroke='none',width=1.5) => '<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-linejoin="round" stroke-width="'+width+'"/>';
  const polar = (x,y,r,f) => [x+r*Math.sin(2*Math.PI*f),y-r*Math.cos(2*Math.PI*f)];
  const sector = (x,y,r,f) => f>=1 ? circ(x,y,r,green) : path('M '+x+' '+y+' L '+x+' '+(y-r)+' A '+r+' '+r+' 0 '+(f>.5?1:0)+' 1 '+polar(x,y,r,f).join(' ')+' Z',green);
  const trace = (pts,p,col,w=4) => pts.slice(1).map((b,i) => {const a=pts[i],u=clamp(p*(pts.length-1)-i);return u?ln(...a,mix(a[0],b[0],u),mix(a[1],b[1],u),col,w):'';}).join('');
  function pie(s,p,l) {
    const before=[1,3/4,1/2][s-1],after=[3/4,1/2,1/3][s-1],f=mix(before,after,p),x=142,y=142,r=91;
    let a=circ(x,y,r,'#eff3f2',rule)+sector(x,y,r,f);
    for(let i=0;i<12;i++)a+=ln(x,y,...polar(x,y,r,i/12),white,1);
    a+=circ(x,y,r,'none',ink,2)+circ(...polar(x,y,r,f),5,gold,white,1);
    const labels=[T(l,'해럴드','Harold','哈罗德'),T(l,'무스','Moose','驼鹿'),T(l,'호저','Porcupine','豪猪')];
    a+=txt(355,67,labels[s-1],20)+txt(355,110,T(l,'먹기 전','Before','吃之前'),15,muted);
    a+=s===1?txt(355,150,'1',28):frac(355,144,s===2?3:1,s===2?4:2);
    a+=txt(355,197,T(l,'남은 양','Pie left','剩余部分'),15,muted);
    if (p===1 || p===0) a+=frac(355,233,Math.round(f*12),12,22);
    if(p===1)a+=txt(400,234,'=',19)+frac(434,233,[3,1,1][s-1],[4,2,3][s-1],22);
    return a;
  }
  function rover(stage, progress, locale) {
    const day = T(locale,'일','days','天'), hour = T(locale,'시간','hours','小时');
    const mph = T(locale,'마일/시','mph','英里/小时');
    if (stage === 1) {
      let drawing = txt(250,46,'6.5 × 30 = 195 '+day,24);
      for (let month = 0; month < 7; month++) {
        const x = 46 + (month % 4) * 106, y = 75 + Math.floor(month / 4) * 66;
        const fill = clamp(7 * progress - month), last = month === 6;
        drawing += rc(x,y,89,50,'#f0f4f4',rule,4) + rc(x,y,89 * fill * (last ? .5 : 1),50,pale,'none',4);
        if (fill > .95) drawing += txt(x+44,y+32,last ? '15' : '30',19);
      }
      if (progress > .84) drawing += txt(250,250,'195 '+day+' ≈ 200 '+day,25,green);
      return drawing;
    }
    if (stage === 2) {
      const start = 62, width = 376, slot = width / 5;
      let drawing = txt(250,58,'200 × 24 = 4,800 '+hour,23);
      for (let block = 0; block < 5; block++) {
        const fill = clamp(progress * 5 - block) * (block === 4 && progress < .88 ? .8 : 1);
        drawing += rc(start + block * slot,113,slot-3,40,'#f0f4f4',rule,3) +
          rc(start + block * slot,113,(slot-3)*fill,40,pale,'none',3);
      }
      drawing += txt(start,178,'0',16)+txt(438,178,'5,000',16);
      if (progress > .48) {
        const x = start + width * .96;
        drawing += ln(x,107,x,161,gold,2,'3 3')+txt(x-18,98,'4,800',16,gold);
      }
      if (progress >= .88) drawing += txt(250,241,'4,800 '+hour+' ≈ 5,000 '+hour,23,green);
      return drawing;
    }
    const distance = T(locale,'마일','miles','英里');
    let drawing = txt(250,51,'292,526,838 ≈ 300,000,000 '+distance,19) +
      txt(250,93,T(locale,'평균 속력 = 거리 ÷ 시간','Average speed = distance ÷ time','平均速度 = 路程 ÷ 时间'),20);
    const width = 320 * part(progress, .08, .65);
    drawing += ln(250-width/2,153,250+width/2,153,ink,2);
    if (progress > .12) drawing += txt(250,140,'300,000,000 '+distance,23,blue);
    if (progress > .42) drawing += txt(250,184,'5,000 '+hour,23,green);
    if (progress > .71) drawing += txt(250,255,'60,000 '+mph,26,green);
    return drawing;
  }
  function disks(stage, progress, locale) {
    const x=151, y=147, unit=32, grid='#9cabb7', shade='#adc4d8';
    const small=[[1.5,-1.5],[2.5,0],[1.5,1.5]].map(([dx,dy])=>[x+dx*unit,y+dy*unit]);
    let base='';
    for (let n=-3; n<=3; n++) {
      base += ln(x+n*unit,y-3*unit,x+n*unit,y+3*unit,grid,.7,'3 4') +
        ln(x-3*unit,y+n*unit,x+3*unit,y+n*unit,grid,.7,'3 4');
    }
    base += circ(x,y,3*unit,'none',ink,1.15);
    base += circ(x-unit,y,2*unit,shade,ink,1.15);
    for (const centre of [x-2*unit,x]) base += circ(centre,y,unit,white,ink,1.15);
    for (const [cx,cy] of small) base += circ(cx,cy,unit/2,shade,ink,1.15);

    const problem = '<g data-ink="problem-geometry">' + base + '</g>';
    if(stage===0)return problem;
    base=problem;

    // Keep the problem drawing fixed and trace marks on the same geometry.
    function penLine(ax,ay,bx,by,amount,color=gold) {
      if(!amount)return '';
      const tx=mix(ax,bx,amount),ty=mix(ay,by,amount);
      return ln(ax,ay,tx,ty,color,3.1)+circ(tx,ty,amount<1?4:2.5,color,white,.9);
    }
    const heading=label=>txt(370,67,label,17,muted);
    function outsideRadius(time) {
      return penLine(x,y,x,y-3*unit,part(time,0,.27)) +
        window.GFIELDHandwriting.write(x+13,y-58,['3'],part(time,.18,.31),{size:19,color:gold});
    }
    function smallRadii(time) {
      return small.map(([cx,cy],i)=>penLine(cx,cy,cx+unit/2,cy,part(time,i*.07,.16+i*.07))).join('');
    }
    const write=(cx,axis,expression,start,end,size=22,color=green)=>
      window.GFIELDHandwriting.write(cx,axis,expression,part(progress,start,end),{size,color});
    let marks=stage>1?'<g data-ink="outer-radius" opacity=".65">'+outsideRadius(1)+'</g>':'';
    if (stage === 1) {
      marks += '<g data-ink="outer-radius">'+outsideRadius(progress)+'</g>';
      marks += heading(T(locale,'바깥 원의 반지름','Outside radius','外圆的半径'));
      marks += write(366,142,['r = 3'],.23,.45,29,gold);
      marks += write(366,201,['π × 3² = 9π'],.46,.86,30);
      return base+marks;
    }
    marks += '<g data-ink="small-radii"'+(stage>2?' opacity=".65"':'')+'>'+smallRadii(stage===2?progress:1)+'</g>';
    if (stage === 2) {
      marks += heading(T(locale,'오른쪽 원 하나','One circle on the right','右侧的一个小圆'));
      marks += write(317,117,['r = ',['1','2']],.12,.39,27,gold);
      marks += write(426,117,['A = ',['π','4']],.36,.67,28);
      if(progress>.65)marks += txt(370,193,T(locale,'세 원의 넓이','Area of three circles','三个小圆的面积'),17,muted);
      marks += write(370,233,[['3π','4']],.65,.93,30);
      return base+marks;
    }
    marks += penLine(x-unit,y,x-unit,y-2*unit,part(progress,0,.15),gold);
    for (const [i,centre] of [x-2*unit,x].entries()) {
      marks += penLine(centre,y,centre,y+unit,part(progress,.05+i*.05,.19+i*.05),blue);
      marks += write(centre+11,y+24,['1'],.11+i*.05,.22+i*.05,17,blue);
    }
    marks += write(x-unit+12,y-43,['2'],.11,.23,20,gold);
    marks += write(370,66,['4π − 2π = 2π'],.16,.45,30);
    marks += write(370,143,['2π + ',['3π','4'],' = ',['11π','4']],.43,.69,31);
    marks += write(370,228,[['11π','4'],' ÷ 9π = ',['11','36']],.68,.97,31);
    return base+marks;
  }
  disks.durations = [3200,4200,5200];
  disks.base=()=>disks(0,0,0);
  disks.prompt=['색칠한 부분은 큰 원 넓이의 얼마인가요?',
    'What fraction of the area of the large circle is shaded?',
    '涂色部分占大圆面积的几分之几？'];

  function race(s,p,l) {
    let a='';const x=i=>45+i*408/24,y=151;
    a+=ln(x(0),y,x(24),y,rule,7)+txt(x(0),210,T(l,'출발','Start','起点'),14)+txt(x(24),210,T(l,'도착','Finish','终点'),14);
    if(s===3){
      for(let i=0;i<24;i++){const t=clamp(p*24-i);a+=rc(x(i)+1,y-9,15*t,18,i%2?green:blue)+ln(x(i),y+11,x(i),y+17,muted,1);}
      return a+txt(250,71,T(l,'한 구간은 2마일','Each interval is 2 miles','每段为2英里'),20)+txt(250,254,Math.floor(p*24+.001)+' × 2 = '+2*Math.floor(p*24+.001)+' '+T(l,'마일','miles','英里'),22,green);
    }
    for(const [i,tick] of [8,16].entries()) {
      const amount=s===1?part(p,i*.32,i*.32+.43):1;
      if(amount>0)a+=circ(x(tick),y+13*amount,5*amount,gold)+ln(x(tick),y,x(tick),y+11*amount,gold);
    }
    if(s===1) {
      return a+txt(250,63,T(l,'정비소 두 곳이 코스를 3등분','Two repair stations divide the course into thirds','两个维修站把全程分成三段'),18)+
        ln(x(0),y+38,x(8*part(p,.35,1)),y+38,gold,4)+frac(x(8),247,1,3,20);
    }
    for(let i=1;i<=7;i++){
      const q=clamp(8*p-i+1);if(q){a+=circ(x(i*3),y-13*q,5*q,i===3?green:blue)+ln(x(i*3),y,x(i*3),y-10*q,blue);}
    }
    if(p>.35){
      for(let i=0;i<=24*part(p,.35,.78);i++)a+=ln(x(i),y-5,x(i),y+5,muted,1);
      a+=frac(x(8)-18,240,8,24,18)+frac(x(9)+20,240,9,24,18);
    }
    if(p>.65){
      a+=ln(x(8),102,x(9),102,gold,4)+ln(x(8),101,x(8),145,gold,1,'3 3')+
        ln(x(9),101,x(9),137,green,1,'3 3')+frac((x(8)+x(9))/2,69,1,24,17);
    }
    return a;
  }
  function stamps(s,p,l) {
    let a='';const stamp=(x,y,v,t=1)=>rc(x-21,y-19,42,38,v===25?'#bfded7':v===10?'#ccdfef':'#f7dec9',v===25?green:v===10?blue:gold,4)+txt(x,y+5,v+'¢',16);
    if(s===1){for(let row=0;row<3;row++){
      const v=[5,10,25][row],y=49+55*row;a+=txt(54,y+9,v+'¢',16);
      for(let k=0;k<20;k++){a+=rc(94+k*16,y-7,12,21,k+row*20<60*p?pale:'#f0f4f4',rule,2);}
    }return a+txt(250,228,'20 × (5 + 10 + 25) = 800¢',20)+txt(250,262,'800 − 710 = 90¢',20,green);}
    if(s===2){
      // Start with the maximum possible for three. Add a fourth quarter, then exchange it for a dime.
      let vals=[25,25,25];if(p>.33)vals.push(p<.71?25:10);
      vals.forEach((v,i)=>{const phase=i===3?(p<.71?part(p,.33,.54):part(p,.71,.95)):1;
        a+=stamp(130+80*i,mix(49,115,phase),v);});
      const total=vals.reduce((n,v)=>n+v,0);a+=txt(250,182,total+'¢ '+(total<90?'<':'>')+' 90¢',26,green);
      return a+txt(250,234,T(l,'3장의 최댓값은 75¢','Three stamps total at most 75¢','三张邮票最多75¢'),16,muted)+txt(250,264,T(l,'4장이면 100¢ 또는 85¢ 이하','Four give 100¢ or at most 85¢','四张总额为100¢或不超过85¢'),16,muted);
    }
    const vals=[25,25,25,10,5];let total=0;
    vals.forEach((v,i)=>{const q=clamp(5*p-i);a+=stamp(90+80*i,mix(64,127,q),v);if(q>=1)total+=v;});
    return a+txt(250,194,total+'¢',25,green)+txt(250,251,'60 − 5 = 55 '+T(l,'장','stamps','张'),23);
  }
  function walk(s,p,l) {
    const x=i=>40+42*i,y=153;
    const unit=T(l,'마일','mi','英里'),mins=T(l,'분','min','分钟');
    let a='';for(let i=0;i<=10;i++)a+=ln(x(i),82,x(i),174,'#e2e9e9',1);
    for(const yy of [y-42,y])a+=ln(x(0),yy,x(10),yy,rule,2);
    let points;
    if(s===1)points=Array.from({length:6},(_,i)=>[x(i),y]);
    else points=[[x(5),y],[x(5),y-42],[x(6),y-42],[x(6),y],...[7,8,9,10].map(i=>[x(i),y])];
    if(s>1)a+=ln(x(0),y,x(5),y,blue,4)+ln(x(5)+5,y,x(6)-5,y,gold,3,'3 4');
    a+=trace(points,p,green,5);const u=p*(points.length-1),i=Math.min(Math.floor(u),points.length-2),t=u-i;
    a+=circ(mix(points[i][0],points[i+1][0],t),mix(points[i][1],points[i+1][1],t),6,green,white,2);
    if(s===1)return a+txt(250,53,'10 × 0.05 '+unit+' = 0.5 '+unit,20)+txt(250,224,'5 '+mins+' + 5 '+mins+' = 10 '+mins,22);
    if(s===2)return a+txt(250,52,T(l,'한 블록을 세 블록으로 우회','A three-block detour replaces one block','原来的一段改走三段'),18)+txt(250,226,'7 × 0.05 = 0.35 '+unit,23);
    a+=txt(250,52,(5*p).toFixed(1)+' '+mins+'  ·  '+(.35*p).toFixed(2)+' '+unit,20);
    const h=T(l,'시간','h','小时');return a+txt(158,219,'5 '+mins+' =',18)+frac(230,218,1,12,18)+txt(281,219,h,18)+txt(250,272,'0.35 × 12 = 4.2 '+T(l,'마일/시','mph','英里/小时'),20,green);
  }
  function letters(stage, progress, locale) {
    const step = 10, left = 36, bottom = 243, alphabet = 'PQR';
    const colors = ['#c2e3dc', '#c4d8eb', '#f8ddc4'], dark = [green,blue,gold], cells = ['','',''];
    for (let row = 0; row < 20; row++) for (let col = 0; col < 20; col++) {
      const i = (row + col) % 3;
      cells[i] += 'M'+(left+col*step)+' '+(bottom-row*step)+'h9v9h-9z';
    }
    let drawing = cells.map((d,i) => path(d,colors[i])).join('');
    const added = 20 * (stage === 2 ? progress : 1);
    const copyX = stage === 1 ? mix(left+2*step,left+20*step,progress) :
      stage === 3 ? mix(left+20*step,left+24*step,progress) : left+20*step;
    for (let row = 0; row < 20; row++) {
      const i = (row + 2) % 3;
      drawing += rc(copyX,bottom-row*step,9,9,colors[i],row<added?dark[i]:'none',0);
    }
    drawing += rc(left+2*step-1,bottom-19*step-1,11,201,'none',ink);
    drawing += txt(left+25,35,'3',17)+txt(copyX+4,35,'21',17,blue);
    if (stage === 1) {
      drawing += txt(370,94,T(locale,'셋째 열 복사','Copy column 3','复制第 3 列'),18);
      if (progress > .63) drawing += txt(370,149,'21 = 7 × 3',25,green);
      if (progress > .84) drawing += txt(370,206,T(locale,'한 행에 7개씩','7 of each per row','每行各有 7 个'),18);
      return drawing;
    }
    drawing += txt(375,72,'20 × 7 = 140',22);
    const counted = [7,6,7];
    const removed = Math.floor(20*progress+1e-6);
    if (stage === 2) {
      // Repeat the extra column at a readable size, in its bottom-to-top order.
      for (let n = 0; n < 20; n++) {
        const i = (n+2)%3, x = 296+(n%10)*17, y = 109+Math.floor(n/10)*21;
        if (n < removed) drawing += rc(x-7,y-13,15,17,colors[i],'none',2);
        drawing += txt(x,y,alphabet[i],15,n<removed?dark[i]:muted);
      }
    }
    for (let i = 0; i < 3; i++) {
      const y = stage === 2 ? 174+40*i : 134+50*i;
      drawing += rc(292,y-18,27,26,colors[i],'none',4) + txt(305,y,alphabet[i],18,dark[i]);
      if (stage === 2) {
        const count = Array.from({length:removed},(_,n)=>(n+2)%3).filter(n=>n===i).length;
        drawing += txt(372,y,count,23,dark[i]);
      } else {
        drawing += txt(390,y,progress >= .38+i*.16 ? '140 − '+counted[i]+' = '+(140-counted[i]) : '140',19,dark[i]);
      }
    }
    return drawing;
  }

  // Rotate each triangle about its physical hinge. With edge length one,
  // the external dihedral angle of a regular octahedron is arccos(1/3).
  const h=Math.sqrt(3)/2, flat={a:[0,0,0],b:[1,0,0],c:[2,0,0],d:[3,0,0],e:[.5,h,0],f:[1.5,h,0],g:[2.5,h,0],h:[3.5,h,0],i:[1,2*h,0],j:[2.5,-h,0]};
  const faces={1:'abe',2:'efi',3:'ebf',4:'bcf',5:'fcg',6:'cdg',7:'cjd',Q:'gdh'};
  const links=[[6,5,'cg'],[5,4,'cf'],[6,7,'cd'],[4,3,'bf'],[3,1,'be'],[3,2,'ef'],[6,'Q','dg']];
  const sub=(a,b)=>a.map((v,i)=>v-b[i]), add=(a,b)=>a.map((v,i)=>v+b[i]), mul=(a,t)=>a.map(v=>v*t);
  const dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const rot=(v,a,b,ang)=>{const axis=sub(b,a),u=mul(axis,1/Math.hypot(...axis)),w=sub(v,a);return add(a,add(mul(w,Math.cos(ang)),add(mul(cross(u,w),Math.sin(ang)),mul(u,dot(u,w)*(1-Math.cos(ang))))));};
  const base={6:()=>1,5:(s,p)=>s===1?p:1,4:(s,p)=>s===1?p:1,7:(s,p)=>s===1?p:1,3:(s,p)=>s===1?0:s===2?p:1,1:(s,p)=>s===1?0:s===2?p:1,2:(s,p)=>s<3?0:p,Q:(s,p)=>s<3?0:p};
  function folded(s,p){
    const tr={6:v=>v};for(const [parent,child,edge] of links){
      const A=flat[edge[0]],B=flat[edge[1]],free=Array.from(faces[child]).find(v=>!edge.includes(v));
      const sign=Math.sign(cross(sub(B,A),sub(flat[free],A))[2]),angle=Math.acos(1/3)*sign*base[child](s,p);
      tr[child]=v=>tr[parent](rot(v,A,B,angle));
    }return tr;
  }
  const marked=[[[4,'bc'],[7,'cj']],[[7,'jd'],[1,'ab']], [['Q','dh'],[1,'ae']]];
  function oct(s,p,l) {
    const tr=folded(s,p); let a='';
    const label = s===1?T(l,'4번 면과 7번 면','Faces 4 and 7','面4和面7'):s===2?T(l,'7번 면과 1번 면','Faces 7 and 1','面7和面1'):T(l,'Q의 오른쪽 면','Right of face Q','面Q右边的面');
    a+=txt(250,35,label,19);
    // First draw the original net. Edge letters stay associated with face-local vertices.
    const net=(v)=>[25+56*v[0],144+56*v[1]];
    const make=(f,func,fill,outline=ink)=>{const vs=Array.from(faces[f],k=>func(flat[k])),center=vs.reduce((a,b)=>add(a,b),Array(vs[0].length).fill(0)).map(n=>n/3);
      return path('M '+vs.map(v=>v.slice(0,2).join(' ')).join(' L ')+' Z',fill,outline,1.5)+txt(center[0],center[1]+5,f,15,ink);};
    for(const f of Object.keys(faces))a+=make(f,net,f==='Q'?'#d5e2f2':marked[s-1].some(([v])=>String(v)===f)?'#d1e9e2':white);
    for(const [f,edge] of marked[s-1])a+=ln(...net(flat[edge[0]]),...net(flat[edge[1]]),gold,3);
    a+=ln(243,70,243,250,rule,1,'3 5');
    // Perspective from D toward the center brings Q and face 1 into view as the final hinge closes.
    const unit=v=>mul(v,1/Math.hypot(...v)),cam=[[0,0,-1],[-.5,-Math.sqrt(3)/2,0],[.5,-Math.sqrt(3)/2,0],[1,.26,.37]],downs=[[0,1,0],[0,0,1],[0,0,1],[0,1/Math.sqrt(3),Math.sqrt(2/3)]];
    const lerpv=(a,b,t)=>a.map((n,i)=>mix(n,b[i],t)),dir=unit(lerpv(cam[s-1],cam[s],p)),rt=unit(cross(dir,lerpv(downs[s-1],downs[s],p))),down=unit(cross(rt,dir));
    const screen=v=>{const a=sub(v,[2,.30,.34]);return [dot(a,rt),dot(a,down),dot(a,dir)];};
    // Use one fixed scale. Recenter the projected silhouette as the three-dimensional solid closes.
    const nodes=Object.keys(faces).map(f=>({f,vs:Array.from(faces[f],k=>screen(tr[f](flat[k])))})),all=nodes.flatMap(n=>n.vs);
    const box=[0,1].map(i=>[Math.min(...all.map(v=>v[i])),Math.max(...all.map(v=>v[i]))]);
    const scale=Math.min(95,207/Math.max(.01,box[0][1]-box[0][0]),181/Math.max(.01,box[1][1]-box[1][0]));
    const map=v=>[371+scale*(v[0]-(box[0][0]+box[0][1])/2),155+scale*(v[1]-(box[1][0]+box[1][1])/2)];
    nodes.sort((a,b)=>a.vs.reduce((n,v)=>n+v[2],0)-b.vs.reduce((n,v)=>n+v[2],0));
    nodes.forEach(({f,vs})=>{
      const pp=vs.map(map),cent=map(vs.reduce((a,b)=>add(a,b),[0,0,0]).map(n=>n/3));
      const sel=marked[s-1].find(([j])=>String(j)===f),fill=f==='Q'?'#9dbbe0':sel?'#90cdbc':'#edf3f1';
      a+=path('M '+pp.map(v=>v.join(' ')).join(' L ')+' Z',fill,muted,1.5);
      if(sel){const v1=map(screen(tr[f](flat[sel[1][0]]))),v2=map(screen(tr[f](flat[sel[1][1]])));a+=ln(...v1,...v2,gold,3);}
      const ar=Math.abs((pp[1][0]-pp[0][0])*(pp[2][1]-pp[0][1])-(pp[1][1]-pp[0][1])*(pp[2][0]-pp[0][0]));
      if(ar>380)a+=txt(cent[0],cent[1]+4,f,13);
    });
    return a+txt(125,276,T(l,'전개도','Net','展开图'),15,muted)+txt(371,276,s===3&&p>.94?'Q  |  1':T(l,'접어 보기','Folding','折叠过程'),15,green);
  }
  // Each pair points to the changing quantity or the next mathematical observation.
  const cues={
    10:[
      [['원을 같은 크기의 12조각으로 보세요.','Think of the circle as 12 equal slices.','把圆看成相等的12块。'],['해럴드가 먹은 3조각을 빼면 몇 조각이 남을까요?','After Harold eats 3 slices, how many remain?','哈罗德吃掉3块，还剩几块？']],
      [['무스가 본 파이는 9조각이에요. 이를 세 묶음으로 나눠 보세요.','The moose finds 9 slices. Split them into three equal groups.','驼鹿看到9块。把它们平均分成三份。'],['한 묶음을 먹으면 6조각, 처음 파이의 절반이 남아요.','Removing one group leaves 6 slices, half the original pie.','吃掉其中一份，还剩6块，是原来的二分之一。']],
      [['이번에는 남은 6조각을 세 묶음으로 나눠 보세요.','Now split the remaining 6 slices into three equal groups.','现在把剩下的6块平均分成三份。'],['호저가 2조각을 먹었어요. 남은 4조각은 처음의 얼마일까요?','The porcupine eats 2 slices. What fraction of the original is left?','豪猪吃掉2块。余下的4块占整个饼的几分之几？']]
    ],
    11:[
      [["한 달을 30일로 어림해 여섯 달과 반 달을 더해요.", "Use 30 days for each of the six months, plus half a month.", "每月按 30 天算，加上六个月和半个月。"], ["약 195일은 200일에 가까워요.", "About 195 days is close to 200 days.", "约 195 天接近 200 天。"]],
      [["하루에는 24시간이 있으므로 약 200일에 24를 곱해요.", "Multiply about 200 days by 24 hours per day.", "约 200 天乘以每天 24 小时。"], ["약 4,800시간을 5,000시간으로 어림해요.", "Round about 4,800 hours to about 5,000.", "约 4,800 小时可取作约 5,000 小时。"]],
      [["이동 거리는 약 3억 마일이에요.", "The total distance is about 300 million miles.", "总路程约为 3 亿英里。"], ["약 3억 마일을 약 5,000시간으로 나누면 한 시간에 간 거리가 나와요.", "Divide about 300 million miles by about 5,000 hours.", "用约 3 亿英里除以约 5,000 小时。"]]
    ],
    12:[
      [["바깥 원의 중심에서 둘레까지 몇 칸인가요?", "How many grid units run from the centre to the outside edge?", "从外圆的圆心到圆周有几格？"], ["반지름이 3이므로 바깥 원의 넓이는 9π예요.", "With radius 3, the outside circle has area 9π.", "半径为 3，所以外圆面积为 9π。"]],
      [["오른쪽 원의 지름이 한 칸이므로 반지름은 1/2이에요.", "The small circles are one unit across, so each radius is 1/2.", "右侧小圆的直径是一格，所以半径是 1/2。"], ["원 하나의 넓이 π/4에 3을 곱해요.", "Multiply the area of one circle, π/4, by 3.", "把一个小圆的面积 π/4 乘以 3。"]],
      [["왼쪽 원에서 반지름이 1인 흰 원 두 개의 넓이를 빼요.", "Subtract the two white circles, each of radius 1, from the left circle.", "从左侧大圆减去两个半径为 1 的白圆。"], ["두 쪽의 색칠한 넓이를 더한 뒤 9π로 나눠요.", "Add both shaded parts and divide by 9π.", "把两边的阴影面积相加，再除以 9π。"]]
    ],
    13:[
      [["출발점과 결승선 사이에 정비소가 두 곳 있어요.", "There are two repair stations between the start and finish.", "起点和终点之间有两个维修站。"], ["첫 정비소까지는 전체 거리의 1/3이에요.", "The first repair station is 1/3 of the way from the start.", "从起点到第一维修站是全程的 1/3。"]],
      [["급수소 일곱 곳은 전체 거리를 여덟 등분해요. 셋째는 3/8 지점이에요.", "Seven water stations make eight equal sections. The third is at 3/8.", "七个饮水站把全程等分成八段，第三站在 3/8 处。"], ["24등분하면 첫 정비소와 셋째 급수소는 한 눈금 차이예요.", "On a scale with 24 intervals the two stops are one interval apart.", "把全程分成 24 等份，两站的位置相差一份。"]],
      [['수리소와 급수소 사이 한 구간은 2마일이에요.','The interval between the two stations is 2 miles.','两站相隔一小段，即2英里。'],['같은 구간 24개의 길이를 더하면 전체 거리를 구해요.','Add 24 intervals of that length to find the full route.','这样的24段加起来，就是全程。']]
    ],
    14:[
      [['세 줄은 각각 5센트, 10센트, 25센트 우표 20장이에요.','Each row is 20 stamps of one value: 5¢, 10¢ or 25¢.','三行分别是20张5分、10分和25分的邮票。'],['전체 800센트에서 우편요금 710센트를 빼 보세요.','Subtract the postage of 710¢ from the total value of 800¢.','用总面值800分减去邮费710分。']],
      [['25센트 우표 세 장을 모두 써도 75센트예요.','Even three quarters total only 75¢.','即使三张都是25分，也只有75分。'],['네 장 모두 25센트이면 100센트이고, 한 장을 바꾸면 85센트 이하예요.','Four quarters give 100¢. Replacing any quarter gives at most 85¢.','四张25分共100分，换掉其中一张后最多只有85分。']],
      [['25센트 세 장을 남기면 더 남겨야 할 금액은 얼마일까요?','Set aside three quarters. How much more must be left out?','留出三张25分的邮票，还要留出多少钱？'],['10센트와 5센트를 더 남기면 총 다섯 장으로 90센트가 돼요.','One dime and one nickel complete the five stamps worth 90¢.','再留出一张10分和一张5分，五张面值正好90分。']]
    ],
    15:[
      [['열 블록의 길이가 0.5마일이면 한 블록은 몇 마일일까요?','Ten blocks span 0.5 mile. How long is one block?','十个街区共0.5英里。一个街区有多长？'],['한 블록에 1분씩 다섯 블록을 걸었으니 남은 시간은 5분이에요.','Five blocks at a minute each leave five minutes for the rest.','每个街区用1分钟。走过五个后还剩5分钟。']],
      [['막힌 한 블록 대신 세 블록을 따라가 보세요.','Follow three blocks around the blocked one.','沿三段绕过原来的一段。'],['남은 길은 다섯 블록에서 두 블록 늘어난 일곱 블록이에요.','The detour adds two blocks to the remaining five.','绕行多走了两段，剩余路程从五段变成七段。']],
      [['남은 5분 안에 0.35마일을 가야 해요.','The remaining 0.35 mile must be covered in five minutes.','必须在5分钟内走完剩下的0.35英里。'],['한 시간에는 5분이 열두 번 들어가요. 한 시간 동안 갈 거리를 구해 보세요.','An hour contains twelve five-minute intervals. Find the distance per hour.','一小时有十二个5分钟。按这个速度一小时走多远？']]
    ],
    16:[
      [["셋째 열이 오른쪽 끝으로 이동하는 모습을 보세요.", "Watch column 3 move to the right end.", "观察第 3 列移到右端。"], ["21칸을 세 칸씩 묶으면 각 글자가 한 행에 일곱 개씩 있어요.", "With 21 spaces split into triples, each letter occurs seven times in the row.", "21 格每三格一组，所以每行三种字母各有七个。"]],
      [["20행에 각각 일곱 개씩 있으므로 P, Q, R은 각각 140개예요.", "Twenty rows with seven of each give 140 of each letter.", "20 行，每行各有七个，所以每种字母各有 140 个。"], ["덧붙인 열은 아래에서부터 R, P, Q 순으로 반복돼요.", "Read the extra column from the bottom as R, P, Q repeated.", "新增的一列从下往上按 R、P、Q 循环。"]],
      [["덧붙인 열에 있는 글자 수를 빼면 원래 표의 개수가 나와요.", "Subtract the letters in the extra column to recover the original totals.", "扣掉新增列里的字母数，就得到原表的数量。"], ["Q는 여섯 개만 빼고 P와 R은 일곱 개씩 빼요.", "Subtract six Qs and seven of each of P and R.", "扣掉六个 Q、七个 P 和七个 R。"]]
    ],
    17:[
      [['4, 5, 6, 7번 면이 함께 만나는 꼭짓점을 찾으세요.','Locate the vertex shared by faces 4, 5, 6 and 7.','找出面4、5、6和7的公共顶点。'],['전개도의 주황색 두 변이 접으면 한 모서리에서 만나요.','The two orange edges meet along one edge after folding.','展开图上的两条橙色边折叠后重合。']],
      [['7번 면의 맨 위 꼭짓점이 접히는 방향을 따라가 보세요.','Follow the top tip of face 7 as the net folds.','沿着面7的最上方顶点观察折叠过程。'],['7번과 1번의 주황색 변이 만나면서 꼭짓점 둘레가 닫혀요.','The orange edges of faces 7 and 1 meet to close the ring.','面7和面1的橙色边相接，围合在同一个顶点周围。']],
      [['Q의 꼭짓점에서 이미 만난 6번 면과 7번 면을 찾으세요.','Find faces 6 and 7 around the top corner of Q.','找出Q的上顶点旁边的面6和面7。'],['Q의 오른쪽 모서리를 함께 쓰는 면의 번호를 읽어 보세요.','Read the label of the face sharing the right edge of Q.','读出与Q共用右边棱的面的编号。']]
    ]
  };
  window.GFIELDProcessCues2023=Object.assign(window.GFIELDProcessCues2023||{},Object.fromEntries(Object.entries(cues).map(([n,stages])=>[n,(s,p,l)=>stages[s-1][p<.52?0:1][l]])));
  disks.prompt=['큰 원과 색칠한 원의 넓이를 차례로 비교해 보세요.','Compare the area of the large circle with the shaded area.','先比较大圆和涂色部分的面积。'];
  window.GFIELDProcess2023=Object.assign(window.GFIELDProcess2023||{},{10:pie,11:rover,12:disks,13:race,14:stamps,15:walk,16:letters,17:oct});
})();
