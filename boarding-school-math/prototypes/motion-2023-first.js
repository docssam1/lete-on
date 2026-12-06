// Process diagrams for the original 2023 AMC 8. Progress is local to one worked step.
(() => {
  'use strict';
  const G = window.GFIELDProcessInk;
  const {C, mix, part} = G;
  const words = (lang, ko, en, zh) => [ko, en, zh][lang];
  const label = (x, y, s, size = 18, color = C.ink, anchor = 'middle') =>
    G.text(x, y, s, {size, color, anchor});
  const line = (x1, y1, x2, y2, color = C.line, width = 1, dash) =>
    G.line(x1, y1, x2, y2, {color, width, dash});
  const box = (x,y,w,h,fill,stroke='none',rx=3) =>
    G.rect(x,y,w,h,{fill,stroke,rx,width:1.4});
  const dot = (x,y,r,fill) => G.dot(x,y,r,{fill,stroke:'none'});
  const polygon = (points, fill, stroke = 'none') =>
    '<polygon points="' + points.map(point => point.join(',')).join(' ') +
    '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6" stroke-linejoin="round"/>';
  function growingLine(x1,y1,x2,y2,t,color,width=3) {
    return line(x1,y1,mix(x1,x2,t),mix(y1,y2,t),color,width);
  }

  function operations(stage, t, lang) {
    const x = n => 48 + n * 11.7;
    const upper = stage === 1 ? 32 * part(t,0,.76) + 2 * part(t,.76,1) : 34;
    const lower = stage === 2 ? 8 + 8 * part(t,0,.47) : 0;
    let h = label(48,36,'(8 × 4 + 2) − (8 + 4 × 2)',23,C.ink,'start');
    h += label(48,77,'8 × 4',17,C.teal,'start') + label(x(32)+10,77,'+2',16,C.gold);
    h += box(48,90,x(34)-48,27,C.light);
    for (let i=0;i<4;i++) {
      const count = Math.max(0, Math.min(8, upper-i*8));
      if (count) h += box(x(i*8),90,count*11.7,27,C.teal,'none',0);
      if (i) h += line(x(i*8),90,x(i*8),117,C.paper,2);
    }
    if (upper>32) h += box(x(32),90,(upper-32)*11.7,27,C.gold,'none',0);
    if (stage===1) {
      for (const v of [0,8,16,24,32,34]) h += label(x(v),143,v,14);
      h += line(x(upper),117,x(upper),154,C.ink,2) + dot(x(upper),154,4,C.ink);
      if(t>=.995) h+=label(250,226,'32 + 2 = 34',28,C.teal);
      return h;
    }
    h += label(48,153,'8 + 4 × 2',17,C.blue,'start') + box(48,166,16*11.7,25,C.light);
    h += box(48,166,8*11.7,25,C.blue,'none',0);
    h += box(x(8),166,(lower-8)*11.7,25,C.blue,'none',0);
    for (const v of [8,12]) h+=line(x(v),166,x(v),191,C.paper,2);
    h += label(48,210,0,14) + label(x(16),210,16,14) + label(x(34),141,34,14);
    // Subtract the second bracket by moving left along the same unit scale.
    const end = 34-16*part(t,.47,1);
    h+=line(x(0),234,x(34),234,C.line,2)+growingLine(x(34),234,x(18),234,part(t,.47,1),C.teal,6);
    h+=dot(x(end),234,6,C.teal);
    if(t>=.995) h+=label(250,274,'34 − 16 = 18',24,C.teal);
    return h;
  }

  function paper(stage,t,lang) {
    const cx=250, cy=147, a=105, cut=a/2;
    const sheet='#e5eef4', flap='#c4dfdf';
    const folded=(sx,sy,notched,fill) => {
      const local = notched ? [[-a,-a],[0,-a],[0,-cut],[-cut,0],[-a,0]] :
        [[-a,-a],[0,-a],[0,0],[-a,0]];
      return polygon(local.map(([x,y])=>[cx+x*sx,cy+y*sy]),fill,C.ink);
    };
    let h = box(cx-a,cy-a,2*a,2*a,C.paper,C.line,0);
    if(stage===1) {
      // A signed scale is the planar projection of a flap turning through 180 degrees.
      const sx=-Math.cos(Math.PI*part(t,0,.50));
      const sy=-Math.cos(Math.PI*part(t,.50,1));
      h+=folded(1,1,false,sheet)+folded(1,sy,false,sheet)+folded(sx,1,false,flap)+folded(sx,sy,false,flap);
      h+=line(cx,cy-a,cx,cy+a,C.muted,1.4,'4 4')+line(cx-a,cy,cx+a,cy,C.muted,1.4,'4 4');
      h+=dot(cx,cy,5,C.gold)+label(cx+12,cy+24,words(lang,'중심','Center','中心'),16,C.ink,'start');
      return h;
    }
    if(stage===2) {
      const slice=part(t,0,.20);
      h+=folded(1,1,slice===1,flap);
      if(slice<1) return h+line(cx-cut,cy,cx,cy-cut,C.muted,1,'3 4')+
        growingLine(cx-cut,cy,cx,cy-cut,slice,C.gold,4);
      const sy=Math.cos(Math.PI*part(t,.2,.6));
      const sx=Math.cos(Math.PI*part(t,.6,1));
      h+=folded(1,sy,true,sheet)+folded(sx,1,true,flap)+folded(sx,sy,true,sheet);
      return h;
    }
    h+=box(cx-a,cy-a,2*a,2*a,sheet,C.ink,0);
    h+=polygon([[cx-cut,cy],[cx,cy-cut],[cx+cut,cy],[cx,cy+cut]],C.paper,C.ink);
    const corners=[[cx-cut,cy],[cx,cy-cut],[cx+cut,cy],[cx,cy+cut],[cx-cut,cy]];
    for(let i=0;i<4;i++) {
      h+=growingLine(...corners[i],...corners[i+1],part(t,i/4,(i+1)/4),C.teal,4);
    }
    const k=Math.min(3,Math.floor(t*4)), u=t===1?1:t*4-k;
    h+=dot(mix(corners[k][0],corners[k+1][0],u),mix(corners[k][1],corners[k+1][1],u),4,C.teal);
    if(t>=.995)h+=label(cx,281,'E',22,C.teal);
    return h;
  }

  function wind(stage,t,lang) {
    if(stage===1) {
      let h=label(116,116,'W  =',26,C.ink)+label(253,116,'−  0.7  ×',26,C.ink);
      for(const [term,val,unit,src,dest,start,end] of [
        ['T','36','°F',109,182,0,.62],['S','18','mph',396,326,.38,1]
      ]) {
        const u=part(t,start,end);
        h+=box(dest-24,84,48,47,C.light)+label(dest,116,term,24,C.muted);
        h+=label(src,242,term+'  ('+unit+')',17,C.muted);
        const x=mix(src,dest,u), y=mix(190,107,u);
        h+=box(x-22,y-23,44,41,C.paper,C.teal,6)+label(x,y+7,val,23,C.teal);
      }
      return h;
    }
    const temp=n=>54+(n-18)*21.5;
    const drop=12.6*part(t,.35,1), reduction=12.6*part(t,0,.35);
    let h=label(250,51,'W = 36 − 0.7 × 18',24);
    h+=label(66,96,'0.7 × 18',17,C.muted,'start')+
      box(163,79,198,20,C.light)+box(163,79,198*reduction/12.6,20,C.blue);
    if(t>=.35)h+=label(396,96,'12.6',19,C.blue);
    h+=line(temp(18),171,temp(36),171,C.line,3);
    for(let n=18;n<=36;n++) {
      h+=line(temp(n),164,temp(n),179,C.muted,n%3===0?2:1);
      if(n%3===0||n===23) h+=label(temp(n),n===23?220:198,n,14,n===23?C.teal:C.ink);
    }
    h+=growingLine(temp(36),149,temp(23.4),149,drop/12.6,C.teal,5)+dot(temp(36-drop),149,6,C.teal);
    if(t>=.995)h+=label(250,267,'23.4 °F ≈ 23 °F',24,C.teal);
    return h;
  }

  // Start at the centre, moving right, up, left, down, increasing the run every two turns.
  const spiralCells=[[3,3]];
  for(let length=1,dir=0;spiralCells.length<49;length++) {
    for(let pair=0;pair<2&&spiralCells.length<49;pair++,dir++) {
      const [dx,dy]=[[1,0],[0,-1],[-1,0],[0,1]][dir%4];
      for(let j=0;j<length&&spiralCells.length<49;j++) {
        const [x,y]=spiralCells[spiralCells.length-1];
        spiralCells.push([x+dx,y+dy]);
      }
    }
  }
  function spiral(stage,t,lang) {
    const targets=[39,19,23,47];
    if(stage===3) {
      const primes=words(lang,'소수','Prime','质数');
      const checks=[[3],[2,3],[2,3],[2,3,5]];
      const rowAt=Math.min(3,Math.floor(t*4)), round=t===1?1:t*4-rowAt;
      const colX=[159,220,281];
      let h=label(56,34,words(lang,'수','Number','数'),16,C.muted)+
        label(219,34,words(lang,'나누어 보기','Try divisors','试除'),16,C.muted);
      for(let i=0;i<4;i++) {
        const y=80+i*57, u=i<rowAt?1:i===rowAt?round:0;
        h+=label(56,y+6,targets[i],23)+line(100,y+19,449,y+19);
        checks[i].forEach((d,k)=>{
          const done=part(u,k/checks[i].length,(k+1)/checks[i].length);
          h+=label(colX[k],y+5,d,18,done?C.teal:C.muted);
          if(done) h+=growingLine(colX[k]-12,y+12,colX[k]+12,y+12,done,C.teal,3);
        });
        if(u>=.999)h+=label(376,y+6,i?primes:'3 × 13',19,i?C.teal:C.gold);
      }
      if(t>=.995)h+=label(250,285,words(lang,'소수 3개','3 primes','3 个质数'),19,C.teal);
      return h;
    }
    const v=stage===1?mix(7,25,t):mix(25,49,t), n=Math.floor(v);
    const cell=33, left=39, top=31;
    const coord=([x,y])=>[left+(x+.5)*cell,top+(y+.5)*cell];
    let h='';
    for(let i=0;i<49;i++) {
      const [x,y]=spiralCells[i], selected=targets.includes(i+1);
      h+=box(left+x*cell,top+y*cell,cell,cell,selected?C.light:C.paper,C.line,0);
      if(i+1<=n) {
        const [px,py]=coord([x,y]);
        h+=label(px,py+6,i+1,16,selected?C.teal:C.ink);
      }
    }
    const [ax,ay]=coord(spiralCells[n-1]), [bx,by]=coord(spiralCells[Math.min(n,48)]);
    const px=mix(ax,bx,v-n),py=mix(ay,by,v-n);
    h+=dot(px,py+10,3.5,C.gold)+label(320,55,words(lang,'색칠한 칸','Shaded cells','阴影方格'),17,C.muted,'start');
    targets.forEach((target,i)=>{
      h+=box(323,72+i*44,107,34,target<=n?C.light:C.paper,C.line);
      h+=label(377,95+i*44,target<=n?target:'·',20,target<=n?C.teal:C.muted);
    });
    return h;
  }

  function sample(stage,t,lang) {
    const left=56, step=65, cell=65, y=116;
    let h=label(left,40,stage===1?words(lang,'표본','Sample','样本'):
      words(lang,'호수 전체','Whole lake','整个湖'),21,C.ink,'start');
    const trout=words(lang,'송어','Trout','鳟鱼');
    h+=label(left,y-27,trout,16,C.teal,'start');
    for(let i=0;i<6;i++) {
      const u=stage===1?part(t,i/6,(i+1)/6):(i===0?1:part(t,(i-1)/5,i/5));
      h+=box(left+i*step,y,cell,51,C.paper,C.line,0);
      if(u)h+=box(left+i*step+1,y+1,(cell-2)*u,49,i?C.light:C.teal,'none',0);
      if(u>=.99)h+=label(left+i*step+cell/2,y+32,stage===1?'30':'250',18,i?C.ink:C.paper);
    }
    const last=stage===1?left+390*t:left+65+325*t;
    h+=line(left,y+69,last,y+69,C.ink,2)+line(left,y+61,left,y+69,C.ink,2)+
      line(last,y+61,last,y+69,C.ink,2);
    if(t>=.995) h+=label(250,234,stage===1?'30 : 180 = 1 : 6':'250 × 6 = 1500',23,C.teal);
    return h;
  }

  function powers(stage,t,lang) {
    if(stage===1) {
      let h=label(250,48,words(lang,'0의 자리','Where does 0 go?','0 放在哪里？'),20);
      const base=[112,162], exp=[157,111];
      h+=box(base[0]-28,base[1]-30,56,52,C.light)+box(exp[0]-20,exp[1]-20,40,37,C.light)+
        label(212,163,'×',30)+label(273,164,'3',36)+label(298,134,'2',21)+label(333,162,'=',28);
      const u=part(t,.08,.94), arc=Math.sin(Math.PI*u)*26;
      // Movable tiles travel with their values between the base and exponent slots.
      const zx=mix(base[0],exp[0],u)-arc,zy=mix(base[1],exp[1],u),tx=mix(exp[0],base[0],u)+arc,ty=mix(exp[1],base[1],u);
      const zw=mix(41,30,u),tw=mix(30,41,u);
      h+=box(zx-zw/2,zy-zw*.77,zw,zw,'#fff5e8',C.gold,5)+box(tx-tw/2,ty-tw*.77,tw,tw,'#e7f4f1',C.teal,5);
      h+=label(mix(base[0],exp[0],u)-arc,mix(base[1],exp[1],u),'0',mix(34,21,u),C.gold);
      h+=label(mix(exp[0],base[0],u)+arc,mix(exp[1],base[1],u),'2',mix(21,34,u),C.teal);
      h+=label(391,164,u===0?'0':u===1?'9':'?',34,u===1?C.teal:C.muted);
      if(u===1)h+=label(250,234,'2⁰ = 1',22,C.teal);
      return h;
    }
    const cases=[['3⁰ × 2²',4],['2⁰ × 2³',8],['2⁰ × 3²',9]];
    let h=label(52,44,words(lang,'거듭제곱의 곱','Products of powers','幂的乘积'),20,C.ink,'start');
    for(let i=0;i<3;i++) {
      const y=80+57*i, [expression,n]=cases[i], w=24*n*t;
      h+=label(52,y+20,expression,20,C.ink,'start')+box(178,y,216,28,C.light);
      h+=box(178,y,w,28,i===2?C.teal:C.blue);
      if(t>=.995)h+=label(412,y+21,n,21,i===2?C.teal:C.ink,'start');
    }
    h+=line(178,233,394,233,C.line,2);
    for(let n=0;n<=9;n++)h+=line(178+24*n,230,178+24*n,237,C.muted,n%3===0?2:1);
    if(t>=.995)h+=label(250,279,words(lang,'최댓값  9','Maximum  9','最大值  9'),23,C.teal);
    return h;
  }

  const records=['111011','101010','010100'];
  const wins=Array.from({length:6},(_,i)=>records.reduce((sum,row)=>sum+Number(row[i]),0));
  function matches(stage,t,lang) {
    if(stage===1) {
      const win=words(lang,'승','Win','胜'), loss=words(lang,'패','Loss','负');
      let h='';
      for(let game=0;game<2;game++) {
        const cx=141+game*216;
        h+=box(cx-86,58,172,125,C.paper,C.line,7)+
          label(cx,85,words(lang,'경기 ','Match ','比赛 ')+(game+1),17,C.muted);
        h+=dot(cx-36,117,14,C.teal)+label(cx-36,122,1,15,C.paper)+label(cx-36,158,win,16,C.teal);
        h+=dot(cx+36,117,14,C.light)+label(cx+36,122,0,15,C.ink)+label(cx+36,158,loss,16,C.muted);
        const x=mix(cx-36,game?269:231,t), y=mix(117,219,t);
        if(t>.001)h+=dot(x,y,9,C.teal);
      }
      h+=label(250,266,t>=.995?'1 + 1 = 2':words(lang,'한 라운드의 승자','Winners per round','每轮的胜者'),20,C.teal);
      return h;
    }
    const firstX=142, dx=57, rowY=[75,111,147,234];
    const names=[words(lang,'롤라','Lola','Lola'),words(lang,'롤로','Lolo','Lolo'),
      words(lang,'티야','Tiya','Tiya'),words(lang,'티요','Tiyo','Tiyo')];
    const col=Math.min(5,Math.floor(t*6)), u=t===1?1:t*6-col;
    let h=box(firstX+dx*col-17,32,34,stage===2?171:217,C.light,'none',5);
    h+=label(38,34,words(lang,'라운드','Round','轮次'),15,C.muted,'start');
    names.forEach((name,i)=>{h+=label(38,rowY[i],name,17,C.ink,'start');});
    h+=label(38,190,words(lang,'승수 합','Wins','胜场合计'),15,C.muted,'start');
    h+=line(32,162,464,162)+line(32,204,464,204);
    for(let c=0;c<6;c++) {
      const x=firstX+c*dx;
      h+=label(x,34,c+1,15,C.muted);
      for(let r=0;r<3;r++) h+=label(x,rowY[r],records[r][c],19,records[r][c]==='1'?C.teal:C.muted);
      if(stage===3||c<col||(c===col&&u>.95))h+=label(x,190,wins[c],18,C.blue);
      let digit='?';
      if(stage===3&&(c<col||(c===col&&u>=.99))) digit=String(2-wins[c]);
      h+=label(x,rowY[3],digit,20,digit==='1'?C.teal:digit==='?'?C.muted:C.ink);
    }
    const x=firstX+col*dx;
    if(stage===2)h+=dot(x+17,mix(49,183,u),3.6,C.gold);
    else if(u<.99)h+=dot(x+17,mix(190,232,u),3.6,C.teal);
    if(stage===3&&t>=.995)h+=label(250,279,'000101',23,C.teal);
    return h;
  }

  // A smooth trace through the four- and seven-metre crossings on the printed graph.
  // Each knot gives time, elevation and slope. Horizontal tangents mark the two turns.
  const skiKnots=[[0,14,-5],[2,7,-2.2],[4,4,-.45],[5,3.8,0],[6,4,.4],
    [8,5.6,.88],[10,7,.36],[11,7.2,0],[12,7,-.48],[14,4,-2.6],[15.25,0,-3.8]];
  function height(time) {
    let i=0;
    while(i<skiKnots.length-2&&time>skiKnots[i+1][0])i++;
    const [a,y,dy]=skiKnots[i], [b,z,dz]=skiKnots[i+1], u=(time-a)/(b-a);
    return (2*u**3-3*u**2+1)*y+(u**3-2*u**2+u)*(b-a)*dy+
      (-2*u**3+3*u**2)*z+(u**3-u**2)*(b-a)*dz;
  }
  const graphX=n=>55+n*24.4, graphY=n=>204-n*10.2;
  function trace(a,b,color,width) {
    const samples=Math.max(1,Math.ceil((b-a)*10));
    const points=Array.from({length:samples+1},(_,i)=>{
      const time=mix(a,b,i/samples);
      return graphX(time)+','+graphY(height(time));
    });
    return '<polyline points="'+points.join(' ')+'" fill="none" stroke="'+color+
      '" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function elevation(stage,t,lang) {
    let h=box(graphX(0),graphY(7),graphX(16)-graphX(0),graphY(4)-graphY(7),C.light,'none',0);
    for(const y of [0,4,7,14])h+=line(graphX(0),graphY(y),graphX(16),graphY(y),C.line)+
      label(44,graphY(y)+5,y,14,C.muted,'end');
    h+=line(graphX(0),40,graphX(0),graphY(0),C.ink,1.5)+line(graphX(0),graphY(0),graphX(16),graphY(0),C.ink,1.5);
    h+=label(53,27,'m',15,C.muted)+label(469,209,'s',15,C.muted);
    for(let n=0;n<=16;n+=2)h+=line(graphX(n),204,graphX(n),209,C.muted)+label(graphX(n),226,n,14,C.muted);
    h+=trace(0,15.25,C.muted,2.3);
    const intervals=[[2,4],[6,10],[12,14]];
    for(let i=0;i<stage;i++) {
      const [a,b]=intervals[i], u=i<stage-1?1:t, current=mix(a,b,u);
      h+=trace(a,current,C.teal,4)+line(graphX(a),graphY(height(a)),graphX(a),204,C.teal,1.4,'3 4');
      h+=growingLine(graphX(a),243,graphX(b),243,u,C.teal,5);
      if(i===stage-1)h+=dot(graphX(current),graphY(height(current)),5,C.gold);
      if(u>.995) h+=line(graphX(b),graphY(height(b)),graphX(b),204,C.teal,1.4,'3 4')+
        label((graphX(a)+graphX(b))/2,267,(b-a)+' s',16,C.teal);
    }
    if(stage===3&&t>=.995)h+=label(250,294,'2 + 4 + 2 = 8 s',19,C.ink);
    return h;
  }

  // Start times match the visual changes above, so the prompt can also be used when scrubbing.
  const cueSteps = {
    1: [
      [[0,'8씩 네 묶음을 따라가 보세요.','Follow four groups of 8.','沿着长条数出四组 8。'],
       [.76,'32에서 2만큼 더 가면 어디에 닿을까요?','Start at 32. Where do 2 more units take you?','从 32 再向右走 2 个单位，会到哪里？']],
      [[0,'8에 4씩 두 묶음을 더합니다.','Start with 8 and add two groups of 4.','从 8 开始，再加两组 4。'],
       [.47,'34에서 왼쪽으로 16만큼 이동합니다.','Move 16 units left from 34.','从 34 向左移动 16 个单位。']]
    ],
    2: [
      [[0,'오른쪽 반을 왼쪽 반 위로 접습니다.','Fold the right half over the left.','把右半边向左对折。'],
       [.5,'아래쪽 반을 올려 접을 때 종이의 중심은 어느 꼭짓점에 남나요?','Fold the bottom half up. Which corner is the center of the original sheet?','把下半边向上折。原来纸张的中心在哪个顶点？']],
      [[0,'접힌 두 변이 만나는 꼭짓점을 비스듬히 자릅니다.','Cut diagonally across the corner shared by the two folds.','沿斜线剪去两条折痕相交的角。'],
       [.2,'한 번 펴면 잘린 자리 두 곳이 맞닿습니다.','Open the first fold. The two cutouts meet along the crease.','展开一折，两个缺口沿折痕相接。'],
       [.6,'한 번 더 펴면 잘린 자리가 중심 둘레에 몇 개 모이나요?','Open the second fold. How many cutouts now meet at the center?','再展开一折，中心周围共有几个三角形缺口？']],
      [[0,'잘린 삼각형의 빗변을 하나씩 따라갑니다.','Trace the hypotenuse of each cut triangle.','依次描出四个直角三角形的斜边。'],
       [.75,'네 번째 변이 닫히면 가운데 구멍은 어떤 모양인가요?','When the fourth side closes, what shape is the hole?','第四条边围合后，中心的孔是什么形状？']]
    ],
    3: [
      [[0,'T 자리에 기온 36을 넣습니다.','Put the air temperature, 36, in the T slot.','把气温 36 代入 T。'],
       [.38,'S 자리에 풍속 18을 넣습니다.','Put the wind speed, 18, in the S slot.','把风速 18 代入 S。']],
      [[0,'풍속 18에 0.7을 곱해 낮아지는 온도를 구합니다.','Multiply 18 by 0.7 to find the temperature drop.','用 18 乘 0.7，求出降低的温度。'],
       [.35,'36 °F에서 왼쪽으로 12.6도 이동하면 어느 눈금에 가장 가까울까요?','Move left 12.6 degrees from 36 °F. Which whole degree is nearest?','从 36 °F 向左移动 12.6 度，最接近哪个整数刻度？']]
    ],
    4: [
      [[0,'7에서 오른쪽으로 8, 9를 쓰고 위쪽으로 방향을 바꿉니다.','From 7, write 8 and 9 to the right, then turn up.','从 7 向右填 8、9，再转向上方。'],
       [.55,'안쪽 나선이 색칠한 칸을 지날 때 어떤 수가 들어가나요?','Which numbers does the inner spiral put in the shaded cells?','内圈螺旋经过阴影格时，填入哪些数？']],
      [[0,'바깥 겹의 오른쪽과 위쪽을 지나 왼쪽 위까지 따라갑니다.','Follow the outer spiral up the right side, then across the top.','沿外圈右侧向上，再沿顶行向左填。'],
       [.5,'37에서 아래로 내려가고, 맨 아랫줄에서는 오른쪽으로 갑니다.','From 37, move down, then turn right along the bottom row.','从 37 向下，到底行后向右填。']],
      [[0,'39는 3으로 나누어떨어집니다.','39 is divisible by 3.','39 能被 3 整除。'],
       [.25,'19는 2와 3 중 어느 수로도 나누어떨어지지 않습니다.','Neither 2 nor 3 divides 19.','19 不能被 2 或 3 整除。'],
       [.5,'23도 2와 3으로 나누어 보세요.','Test 23 with 2 and 3 as well.','也用 2 和 3 试除 23。'],
       [.75,'47은 2, 3, 5로 나누어 봅니다. 다음 소수 7의 제곱은 47보다 큽니다.','Test 47 with 2, 3 and 5. The next prime, 7, has a square greater than 47.','用 2、3、5 试除 47。下一个质数 7 的平方已经大于 47。']]
    ],
    5: [
      [[0,'송어 30마리를 한 묶음으로 잡습니다.','Use the 30 trout as one group.','把 30 条鳟鱼看作一组。'],
       [1/6,'잡은 물고기 180마리는 30마리씩 몇 묶음인가요?','How many groups of 30 fit into the sample of 180 fish?','样本中的 180 条鱼可以分成几组 30 条？']],
      [[0,'호수에서는 한 묶음이 송어 250마리입니다.','In the lake, one group now represents 250 trout.','在湖中，一组对应 250 条鳟鱼。'],
       [.3,'같은 크기의 묶음 여섯 개를 합칩니다.','Combine six groups of 250 fish.','把六组各 250 条鱼合起来。']]
    ],
    6: [
      [[0,'밑이 0이면 이 거듭제곱의 값은 0입니다.','A base of 0 with a positive exponent gives 0.','底数为 0，指数为正数，这个幂等于 0。'],
       [.35,'0을 지수 자리로 옮겨 보세요. 값이 어떻게 바뀌나요?','Move 0 into the exponent. What happens to the value?','把 0 移到指数的位置，这个幂变成多少？']],
      [[0,'지수가 0인 쪽은 1입니다. 다른 쪽의 밑과 지수를 바꿔 봅니다.','The factor with exponent 0 is 1. Rearrange the other base and exponent.','指数为 0 的因数等于 1。再比较另一个幂的底数和指数。'],
       [.55,'2², 2³, 3² 중 어느 막대가 가장 긴가요?','Which is largest: 2², 2³ or 3²?','2²、2³、3² 所对应的长条中，哪一条最长？']]
    ],
    8: [
      [[0,'한 경기에는 승자가 한 명입니다.','Each match has one winner.','每场比赛有一位胜者。'],
       [.45,'두 경기를 합하면 한 라운드에 1이 몇 개 필요한가요?','Across two matches, how many 1s must appear in a round?','一轮有两场比赛，一共需要几个 1？']],
      [[0,'각 열에서 위 세 선수의 1을 셉니다.','Count the 1s among the first three players in each column.','逐列数出前三名选手共有几个 1。'],
       [.5,'4라운드와 6라운드에는 승자가 각각 몇 명 더 필요한가요?','How many more winners are needed in rounds 4 and 6?','第 4 轮和第 6 轮各还缺几位胜者？']],
      [[0,'이미 1이 두 개 있는 열에서 티요의 기록은 0입니다.','When a column already has two 1s, Tiyo must have a 0.','一列已有两个 1 时，Tiyo 在该轮的记录是 0。'],
       [.5,'1이 한 개뿐인 열에 티요의 승리를 채웁니다.','Give Tiyo a win wherever the column has only one 1.','哪一列只有一个 1，就在 Tiyo 那一行补上 1。']]
    ],
    9: [
      [[0,'처음 내려오면서 2초에 높이 7 m를 지납니다.','On the first descent, she passes 7 m at 2 seconds.','第一次下坡时，她在第 2 秒经过 7 米。'],
       [.44,'4 m에 닿는 시각에서 2초를 빼면 이 구간에서 보낸 시간이 됩니다.','Subtract 2 seconds from the time she reaches 4 m.','从到达 4 米的时刻减去 2 秒，就得到这段用时。']],
      [[0,'다시 올라와 6초에 높이 4 m를 지납니다.','She passes 4 m on the way up at 6 seconds.','再次上坡时，她在第 6 秒经过 4 米。'],
       [.45,'10초에 7 m에 닿습니다. 가로축에서 두 시각의 차를 읽으세요.','She reaches 7 m at 10 seconds. Read the time difference on the horizontal axis.','第 10 秒到达 7 米。在横轴上读出两个时刻的差。']],
      [[0,'마지막 내리막에서 12초에 다시 7 m를 지납니다.','On the last descent she passes 7 m again at 12 seconds.','最后一次下坡时，她在第 12 秒再次经过 7 米。'],
       [.5,'14초에 4 m를 지납니다. 세 구간의 시간을 합해 보세요.','She passes 4 m at 14 seconds. Add the durations of all three intervals.','第 14 秒经过 4 米。把三段时间相加。']]
    ]
  };
  const cueFunctions={};
  for(const [number,steps] of Object.entries(cueSteps)) {
    cueFunctions[number]=(stage,t,lang)=>{
      const step=steps[stage-1];
      let current=step[0];
      for(const cue of step) if(t>=cue[0]) current=cue;
      return current[lang+1];
    };
  }
  window.GFIELDProcessCues2023=Object.assign(window.GFIELDProcessCues2023||{},cueFunctions);

  window.GFIELDProcess2023=Object.assign(window.GFIELDProcess2023||{},{
    1:operations, 2:paper, 3:wind, 4:spiral, 5:sample, 6:powers, 8:matches, 9:elevation
  });
})();
