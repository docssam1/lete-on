// Original explanatory drawings. Each stage follows the corresponding authored solution step.
// Coordinates use a fixed 500 × 300 diagram space. No timers or motion between stages live here.
(() => {
  const count = (n, fn) => Array.from({length:n}, (_, i) => fn(i)).join('');
  const poly = (pts, fill, stroke, width=1.6) =>
    '<polygon points="'+pts.map(p=>p.join(',')).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round"/>';
  const kit = l => {
    const G = window.GFIELDProcessInk, C = G.C;
    const t=(x,y,v,size=18,color=C.ink,anchor='middle')=>G.text(x,y,v,{size,color,anchor,weight:600});
    const line=(x,y,X,Y,color=C.line,width=2,dash='')=>G.line(x,y,X,Y,{color,width,dash});
    const box=(x,y,w,h,fill='none',stroke=C.line,rx=4,width=1.5)=>G.rect(x,y,w,h,{fill,stroke,rx,width});
    const dot=(x,y,r,fill=C.teal,stroke=fill)=>G.dot(x,y,r,{fill,stroke});
    const tr=(ko,en,zh)=>[ko,en,zh][l]||ko;
    const card=(x,y,v,accent=false,w=38)=>box(x-w/2,y-18,w,36,accent?C.light:C.paper,accent?C.teal:C.line,5)+t(x,y+6,v,18,accent?C.teal:C.ink);
    return {G,C,t,line,box,dot,tr,card,m:G.mix,P:G.part};
  };
  // A jump follows an arc and never displays fractional pad numbers.
  function hops(points,p,k,base=164) {
    const {C,dot}=k, s=Math.min(points.length-2,Math.floor(p*(points.length-1))), u=p*(points.length-1)-s;
    let h='';
    for(let i=0;i<=s;i++){
      const a=points[i],b=points[i+1],f=i===s?u:1;
      const X=a+(b-a)*f,Y=base-56*4*f*(1-f);
      // The restricted quadratic has the same tangent as the full jump.
      h+='<path d="M '+a+' '+base+' Q '+(a+(b-a)*f/2)+' '+(base-112*f)+' '+X+' '+Y+'" fill="none" stroke="'+C.teal+'" stroke-width="1.8" stroke-dasharray="4 3"/>';
      if(f===1){const d=Math.sign(b-a);h+='<path d="M '+(b-7*d)+' '+(base-5)+' L '+b+' '+base+' L '+(b+2*d)+' '+(base-9)+'" stroke="'+C.teal+'" fill="none" stroke-width="2"/>';}
    }
    return h+dot(points[s]+(points[s+1]-points[s])*u,base-56*4*u*(1-u),9,C.gold,C.ink);
  }
  function padRow(xs,labels,k,hot=-1,y=174) {
    const {C,box,t,line}=k;
    return line(xs[0],y,xs.at(-1),y,C.line)+xs.map((x,i)=>
      box(x-12,y-4,24,8,i===hot?C.teal:C.light,i===hot?C.teal:C.line,4)+
      (labels[i]!==''?t(x,y+30,labels[i],15,i===hot?C.teal:C.ink):'')).join('');
  }
  function q18(stage, progress, locale) {
    const kitForLocale = kit(locale);
    const {t,C,tr,m,P,dot,line} = kitForLocale;
    if (stage === 1) {
      const xs = Array.from({length:11},(_,i)=>46+i*41);
      const upperMarker = Math.min(1,progress*2);
      const lowerMarker = P(progress,.45,1);
      return t(250,29,tr('점프 순서를 바꿔 보기','Change the order of the jumps','改变跳跃顺序'),18) +
        padRow(xs,xs.map((_,i)=>i===0||i===7?i:''),kitForLocale,-1,105) +
        hops([0,5,2,7].map(i=>xs[i]),upperMarker,kitForLocale,105) + t(250,147,'+5 − 3 + 5 = 7',19) +
        padRow(xs,xs.map((_,i)=>i===0||i===7||i===10?i:''),kitForLocale,-1,214) +
        hops([0,5,10,7].map(i=>xs[i]),lowerMarker,kitForLocale,214) +
        t(250,278,'+5 + 5 − 3 = 7',19,C.teal);
    }
    if (stage === 2) {
      const x = pad=>48+(pad-2023)*33, values=[2025,2030,2035];
      let drawing=t(250,50,tr('2023 다음의 5의 배수','Multiples of 5 after 2023','大于 2023 的 5 的倍数'),20)+
        padRow([2023,...values].map(x),[2023,...values],kitForLocale,0,226);
      for (let i=0;i<values.length;i++) {
        const start=x(2023), end=x(values[i]), y=95+i*43;
        const fill=P(progress,i*.29,i*.29+.38);
        drawing += line(start,y,m(start,end,fill),y,i===2?C.teal:C.muted,3);
        if (fill > .94) {
          drawing += dot(end,y,4,i===2?C.teal:C.muted) +
            t(start+10,y+23,[tr('2  ·  3의 배수 아님','2  ·  not divisible by 3','2  ·  不能被 3 整除'),
              tr('7  ·  3의 배수 아님','7  ·  not divisible by 3','7  ·  不能被 3 整除'),'12 = 3 × 4'][i],16,i===2?C.teal:C.ink,'start');
        }
      }
      return drawing;
    }
    const xs=Array.from({length:5},(_,i)=>66+i*92);
    return t(250,52,'407 × 5 = 2035',24)+padRow(xs,[2023,2026,2029,2032,2035],kitForLocale,0)+
      hops(xs.slice().reverse(),progress,kitForLocale,174)+t(250,254,progress>=.98?'407 + 4 = 411':
        tr('마지막 네 번은 왼쪽으로','Four jumps back to the target','向左跳四次到达目标'),21,C.teal);
  }
  function q19(s,p,l) {
    const {G,C,t,line,box,tr,P,m}=kit(l);
    const outer=[[152,47],[49,225],[255,225]], center=[152,165.67];
    const scale=(v,r)=>v.map((n,i)=>center[i]+(n-center[i])*r);
    const inner=outer.map(v=>scale(v,2/3));
    if(s===1) {
      const moving=outer.map(v=>scale(v,m(2/3,1,p)));
      return poly(outer,'none',C.ink,2)+poly(inner,C.light,C.teal,2)+poly(moving,'none',C.gold,3)+
        t(352,111,tr('변의 길이','Side lengths','边长之比'),16,C.muted)+t(352,145,'2 : 3',27)+
        t(352,194,tr('넓이','Areas','面积之比'),16,C.muted)+t(352,229,'4 : 9',27,C.teal);
    }
    if(s===2) {
      let h=poly(inner,C.light,C.teal,2)+t(152,173,1,22,C.teal);
      for(let i=0;i<3;i++){
        const j=(i+1)%3, mid=outer[i].map((n,k)=>(n+outer[j][k])/2);
        const u=12*p, norm=Math.hypot(mid[0]-center[0],mid[1]-center[1]);
        const pts=[outer[i],outer[j],inner[j],inner[i]].map(([x,y])=>[x+u*(mid[0]-center[0])/norm,y+u*(mid[1]-center[1])/norm]);
        h+=poly(pts,i===1?C.gold:C.paper,C.ink,1.8);
      }
      return h+t(372,104,tr('두 삼각형 사이의 넓이','Area between the triangles','两三角形之间的面积'),16,C.muted)+
        G.frac(312,166,9,4,{size:22})+t(368,172,'− 1 =',24)+G.frac(426,166,5,4,{size:22,color:C.teal});
    }
    const x=72,u=28;
    let h=t(x,62,tr('사다리꼴 한 개','One trapezoid','一个梯形'),17,C.ink,'start')+
      box(x,74,5*u,27,C.gold,C.ink,1)+G.frac(x+5*u+39,92,5,12,{size:17,color:C.ink})+t(x,166,tr('안쪽 삼각형','Inner triangle','里面的三角形'),17,C.ink,'start')+
      box(x,178,12*u,27,C.light,C.teal,1);
    // Divide an area of 1 into 12 equal pieces.
    for(const [row,n] of [[74,5],[178,12]]) {
      for(let i=1;i<n;i++){const q=P(p,(i-1)/n,i/n);h+=line(x+i*u,row,x+i*u,row+27*q,row===74?C.ink:C.teal,1.4);}
      if(row===178)h+=t(x+n*u+15,row+21,'1',20,C.teal,'start');
    }
    return h+G.frac(244,251,5,4,{size:18})+t(272,255,'÷ 3 =',18,'#223849','start')+G.frac(346,251,5,12,{size:18})+t(420,255,'5 : 12',20,C.teal);
  }
  function q20(s,p,l) {
    const {C,t,line,dot,card,m,P,tr}=kit(l);
    if(s===1){
      const start=46, X=n=>start+(n-3)*8.1, end=m(28,53,p);
      let h=t(250,64,tr('범위를 두 배로 늘리기','Double the range','把极差加倍'),20);
      h+=line(X(3),186,X(53),186,C.line)+line(X(3),130,X(28),130,C.ink,4)+line(X(3),168,X(end),168,C.teal,5);
      for(const n of [3,28,53]) h+=line(X(n),181,X(n),193,C.ink)+t(X(n),218,n,17);
      return h+dot(X(end),168,6)+t((X(3)+X(28))/2,115,'25',18)+t(250,262,'25 × 2 = 50',22,C.teal);
    }
    const xs=[76,134,192,250,308,366,424];
    if(s===2) {
      const phase=p<.51?0:1, u=phase?P(p,.51,1):P(p,0,.51);
      // Test x=9, then x=8. The two equal eights exchange no order when x drops to 7.
      const xVal=phase?(u<.75?8:7):(u<.7?9:8);
      const xNew=phase?m(xs[3],xs[2],u):m(xs[3]+18,xs[3],u);
      const xEight=phase?m(xs[2],xs[3],u):xs[2];
      const lift=phase?-43*Math.sin(Math.PI*u):0;
      return t(250,54,tr('가운데 넷째 수','The fourth value is the median','第四个数是中位数'),19)+
        line(xs[3],80,xs[3],191,C.gold,2,'4 4')+
        [0,1,4,5,6].map((i,j)=>card(xs[i],151,[3,3,11,28,53][j],i===6)).join('')+
        card(xEight,151,8)+card(xNew,151+lift,xVal,true)+
        t(250,252,phase?(u>.75?tr('3만 두 번 나와요','Only 3 appears twice','只有 3 出现两次'):tr('8과 3이 모두 두 번','8 and 3 both appear twice','8 和 3 都出现两次')):(xVal===9?tr('넷째 수가 8보다 커요','The fourth value exceeds 8','第四个数大于 8'):tr('8과 3이 모두 두 번','8 and 3 both appear twice','8 和 3 都出现两次')),17,C.teal);
    }
    const vals=[3,3,7,8,11,28,53];
    let h=t(250,50,tr('두 수를 넣고 확인하기','Insert both values','把两个数插入数列'),19);
    vals.forEach((v,i)=>{
      const added=i===2||i===6,u=P(p,i===2?0:.25,i===2?.7:1);
      h+=card(xs[i],added?m(94,164,u):164,v,added);
    });
    return h+t(250,211,tr('중앙값 8 · 최빈값 3','Median 8 · Mode 3','中位数 8 · 众数 3'),16)+t(250,259,'7 + 53 = 60',24,C.teal);
  }
  function q21(stage, progress, locale) {
    const {C,t,card,line,m,P,tr}=kit(locale);
    const xFor=n=>58+(n-1)*48;
    if (stage===1) {
      const odd=[1,3,5,7,9], triples=[[1,5,9],[3,5,7]];
      let drawing=t(250,38,'45 ÷ 3 = 15',24)+count(9,i=>card(xFor(i+1),85,i+1,odd.includes(i+1)));
      for (let row=0; row<triples.length; row++) {
        for (let column=0; column<3; column++) {
          const n=triples[row][column], fraction=P(progress,row*.46+column*.05,.35+row*.46+column*.05);
          if (fraction) drawing += card(m(xFor(n),157+58*column,fraction),m(85,160+row*65,fraction),n,true);
        }
        if (progress > .29+row*.47) drawing += t(340,166+row*65,'= 15',21);
      }
      return drawing+t(250,278,tr('홀수의 개수  3 + 1 + 1','Odd cards  3 + 1 + 1','奇数个数  3 + 1 + 1'),17,C.teal);
    }
    const rows=stage===2?[[1,5,9],[3,4,8],[2,6,7]]:[[3,5,7],[1,6,8],[2,4,9]];
    let drawing=t(250,34,tr('한 묶음의 합은 15','Each group sums to 15','每组的总和是 15'),19);
    rows.forEach((row,r)=>{
      drawing+=line(98,121+54*r,300,121+54*r,C.line,1,'4 5');
      row.forEach((n,c)=>{
        const u=P(progress,.27*r+.045*c,.36+.27*r+.045*c);
        drawing+=card(m(xFor(n),[155,215,275][c],u),m(72,120+r*54,u),n,n%2===1);
      });
      if(progress>.24+.25*r) drawing+=t(350,127+r*54,'= 15',19);
    });
    const pair=stage===2?'15 − 3 = 12 = 4 + 8':'15 − 1 = 14 = 6 + 8';
    return drawing+t(250,280,progress>.96&&stage===3?
      tr('두 가지로 나눌 수 있어요','Two groupings in all','共有两种分法'):pair,18,C.teal);
  }
  function q22(s,p,l) {
    const {C,t,line,box,dot,card,m,P,tr}=kit(l);
    if(s===1) {
      const terms=['a','b','ab','ab²','a²b³','a³b⁵'], xs=terms.map((_,i)=>52+i*79);
      const step=Math.min(3,Math.floor(4*p)), u=4*p-step, target=step+2;
      let h=t(250,63,tr('앞의 두 항을 곱해요','Multiply the previous two terms','把前两项相乘'),20);
      terms.forEach((v,i)=>{
        h+=box(xs[i]-34,153,68,43,i===target?C.light:C.paper,i===target?C.teal:C.line,5);
        if(i<target||i===target&&u>=.8) h+=t(xs[i],181,v,21,i===target?C.teal:C.ink);
        h+=t(xs[i],222,i+1,15,C.muted);
      });
      // Both operands travel along different arcs into the next term.
      for(let j=2;j>0;j--){
        const xx=m(xs[target-j],xs[target],u),yy=147-(j===2?58:34)*4*u*(1-u);
        h+=dot(xx,yy,5,j===2?C.gold:C.teal);
      }
      return h+t(250,268,p>=.98?'a³b⁵ = 4000':terms[target-2]+' × '+terms[target-1]+' = '+terms[target],21,C.teal);
    }
    const fives=[156,250,344],twos=[88,169,250,331,412];
    let h=t(250,43,'4000 = 2⁵ × 5³',24)+t(47,154,'a³',23,C.ink)+t(47,221,'b⁵',23,C.ink);
    function slots(xs,y) {return xs.map(x=>box(x-19,y-19,38,38,C.paper,C.line,5)).join('');}
    h+=slots(fives,148)+slots(twos,215);
    const values=s===2?fives:twos, val=s===2?5:2;
    if(s===3) fives.forEach(x=>{h+=card(x,148,5,true);});
    values.forEach((x,i)=>{
      const u=P(p,i*.10,.55+i*.10), ox=250+(i-(values.length-1)/2)*50;
      h+=card(m(ox,x,u),m(87,s===2?148:215,u),val,true);
    });
    return h+t(250,275,s===2?tr('5는 세 개뿐이에요','Exactly three factors of 5','质因数 5 只有三个'):tr('a = 5, b = 2','a = 5, b = 2','a = 5，b = 2'),19,C.teal);
  }
  const corners=[[0,0],[1,0],[1,1],[0,1]];
  function q23(s,p,l) {
    const {G,C,t,line,dot,box,m,P,tr}=kit(l);
    const x=50,y=52,d=62;
    const grid=(rx=x,ry=y)=>count(4,i=>line(rx,ry+i*d,rx+3*d,ry+i*d,C.ink,1.55)+line(rx+i*d,ry,rx+i*d,ry+3*d,C.ink,1.55));
    // A unit tile turns around its centre. Only the portion inside its own square is visible.
    const tile=(c,r,a,fill)=>{
      const cx=x+c*d,cy=y+r*d;
      return '<svg x="'+cx+'" y="'+cy+'" width="'+d+'" height="'+d+'" overflow="hidden"><g transform="rotate('+a+' '+d/2+' '+d/2+')">'+
        poly([[0,0],[d,0],[0,d]],fill,fill,0)+'</g></svg>';
    };
    if(s===1) {
      const i=Math.min(2,Math.floor(3*p)),u=3*p-i,[a,b]=corners[i],[c,e]=corners[i+1];
      const dx=m(a,c,u)*d,dy=m(b,e,u)*d, done=p===1?4:i+1;
      let h=box(x+dx,y+dy,2*d,2*d,C.light,C.teal,0,3)+grid();
      corners.slice(0,done).forEach(([cx,cy])=>{h+=dot(x+(cx+1)*d,y+(cy+1)*d,5);});
      return h+t(355,82,tr('전체 배치','All tilings','所有铺法'),17,C.muted)+t(355,118,'4⁹',28)+
        t(355,172,tr('가능한 중심','Possible centres','可选中心'),17,C.muted)+t(355,211,done,24,C.teal);
    }
    // (di,dj) identifies the block's upper-left cell. Every tile's right angle points to its common corner.
    const orientedBlock=(di,dj,progress,fixed=false)=>{
      let h='';
      [[0,0,180],[1,0,270],[0,1,90],[1,1,0]].forEach(([c,r,angle],i)=>{
        const u=fixed?1:P(progress,i*.15,.54+i*.15);
        h+=tile(di+c,dj+r,angle+90*(1-u),C.teal);
      });
      return h;
    };
    if(s===2) {
      let h=orientedBlock(0,0,p);
      if(p>.5){
        const freeCells=[[2,0],[2,1],[0,2],[1,2],[2,2]];
        for(const [column,row] of freeCells){
          const angle=90*Math.min(3,Math.floor(P(p,.5,1)*4));
          h+=tile(column,row,angle,C.light);
        }
      }
      h+=grid()+dot(x+d,y+d,4,C.gold,C.ink);
      return h+t(350,90,tr('중심 주위의 네 칸은 고정','Four tiles are fixed','中心周围的四格固定'),16)+
        t(350,163,tr('나머지 다섯 칸은 자유','Five tiles can turn freely','其余五格可任意转动'),16,C.muted)+
        t(350,218,'4 × 4 × 4 × 4 × 4 = 4⁵',18,C.teal);
    }
    const k=Math.min(3,Math.floor(4*p)),u=4*p-k,[bx,by]=corners[k];
    let h=orientedBlock(bx,by,1,true);
    // Replace the shared middle tile with its rotating copy; only one block is complete at a time.
    h+=box(x+d,y+d,d,d,C.paper,'none',0,0)+tile(1,1,k===0?0:90*(k-1)+90*u,C.gold);
    h+=grid()+box(x+d,y+d,d,d,'none',C.gold,0,3);
    // In the first position trace the outline. In each next position the middle tile turns first.
    const centre=[x+(bx+1)*d,y+(by+1)*d];
    const diamond=[[centre[0],centre[1]-d],[centre[0]+d,centre[1]],[centre[0],centre[1]+d],[centre[0]-d,centre[1]],[centre[0],centre[1]-d]];
    if(k===0||u>.98) for(let i=0;i<4;i++){
      const a=diamond[i],b=diamond[i+1],f=k===0?P(u,i/4,(i+1)/4):1;
      h+=line(a[0],a[1],m(a[0],b[0],f),m(a[1],b[1],f),C.ink,2.5);
    }
    return h+t(352,99,tr('겹치는 가운데 칸','The shared middle tile','共用的中心方格'),17)+
      t(352,154,'4 × 4⁵ = 4⁶',22)+
      G.frac(307,215,'4⁶','4⁹',{size:20,color:C.ink})+t(352,220,'=',21)+G.frac(398,215,1,64,{size:22,color:C.teal});
  }
  function q24(s,p,l) {
    const {G,C,t,line,tr,m,P}=kit(l);
    const unit=9,base=209;
    // Half-width and height have a fixed ratio, hence horizontally comparable shaded areas.
    const triangle=(cx,h,topH,topShaded,measure)=>{
      const y=base-unit*h, yCut=y+unit*topH, half=.54*unit*h, mid=.54*unit*topH;
      const all=[[cx,y],[cx+half,base],[cx-half,base]];
      const region=topShaded?[[cx,y],[cx+mid,yCut],[cx-mid,yCut]]:[[cx-mid,yCut],[cx+mid,yCut],[cx+half,base],[cx-half,base]];
      let b=poly(all,C.paper,C.ink,2)+poly(region,C.light,C.teal,1.6)+line(cx-mid,yCut,cx+mid,yCut,C.teal,2);
      if(measure){
        const from=topShaded?yCut:y,to=topShaded?base:yCut,off=topShaded?cx-12:cx;
        b+=line(off,from+2,off,to-2,C.ink,1.3,'4 3')+t(off+9,(from+to)/2+5,topShaded?5:11,16,C.ink,'start');
      }
      return b;
    };
    if(s===1) {
      const h=15,hh=m(3,13,p);
      return triangle(170,h,hh,true,false)+line(170,base-h*unit,170,base-h*unit+hh*unit,C.ink,1.3,'4 3')+
        t(352,119,tr('닮은 삼각형','Similar triangles','相似三角形'),19)+
        t(352,163,tr('높이의 비  k','Height ratio  k','高的比  k'),17,C.muted)+
        t(352,200,tr('넓이의 비  k²','Area ratio  k²','面积的比  k²'),18,C.teal);
    }
    if(s===2) {
      const h=14.6,topL=m(h,11,p),topR=m(h,h-5,p);
      return triangle(136,h,topL,false,p>.98)+triangle(365,h,topR,true,p>.98)+
        t(112,253,'1 −',22,C.teal)+G.frac(157,247,'11²','h²',{size:20,color:C.teal})+
        G.frac(365,247,'(h − 5)²','h²',{size:20,color:C.teal});
    }
    let drawing = t(140,46,'1 −',22)+G.frac(188,39,'11²','h²',{size:19})+
      t(242,46,'=',23)+G.frac(318,39,'(h − 5)²','h²',{size:19});
    if(p>.18) drawing += t(250,99,'h² − 11² = (h − 5)²',25);
    if(p>.37) {
      drawing += t(141,157,'h²',24)+t(206,157,'− 121 =',24)+t(274,157,'h²',24)+t(360,157,'− 10h + 25',24);
      const strike=P(p,.48,.68);
      if(strike>0) for(const x of [126,259]) drawing+=line(x,150,x+30*strike,150,C.gold,3);
    }
    if(p>.68) drawing += t(250,218,'10h = 146',25);
    if(p>.84) drawing += t(181,268,'h =',23)+G.frac(238,261,146,10,{size:20})+t(320,268,'= 14.6',23,C.teal);
    return drawing;
  }
  function q25(s,p,l) {
    const {C,t,line,dot,box,m,P,tr}=kit(l);
    const xs=Array.from({length:15},(_,i)=>46+i*29);
    const path=(through,q)=>{
      let h=line(xs[0],144,xs.at(-1),144,C.line,2);
      xs.forEach((x,i)=>{h+=dot(x,144,3.5,i<=through*q?C.teal:C.muted);});
      const dist=through*q,idx=Math.min(through-1,Math.floor(dist)),u=dist-idx;
      for(let i=0;i<=idx;i++){const f=i===idx?u:1;h+=line(xs[i],144,m(xs[i],xs[i+1],f),144,C.teal,3);}
      return h+dot(m(xs[idx],xs[idx+1],u),144-46*4*u*(1-u),7,C.gold,C.ink);
    };
    if(s===1) {
      return t(250,57,tr('15개 수 사이의 간격','Gaps between 15 numbers','15 个数之间的间隔'),20)+path(14,p)+
        t(xs[0],178,'a₁',16)+t(xs.at(-1),178,'a₁₅',16)+t(250,222,'231 ≤ 14d ≤ 249',24,C.teal)+
        t(250,255,'241 − 10 = 231     ·     250 − 1 = 249',16,C.muted);
    }
    if(s===2) {
      const nX=n=>65+(n-1)*41;
      let h=t(250,48,'231 ≤ 14d ≤ 249',20)+t(250,82,'14 × 17 = 238',20,C.teal);
      h+=line(nX(1),151,nX(10),151,C.line);
      for(let i=1;i<=10;i++){h+=line(nX(i),143,nX(i),159,C.ink)+t(nX(i),184,i,14);}
      const lower=m(1,3,p),upper=m(10,3,p);
      h+=line(nX(lower),119,nX(upper),119,C.teal,4)+dot(nX(lower),119,6)+dot(nX(upper),119,6,C.gold,C.ink);
      return h+t(250,227,'a₁ ≥ 241 − 238 = 3',18)+t(250,257,'a₁ ≤ 20 − 17 = 3',18,C.teal);
    }
    const jumps=P(p,0,.75),split=P(p,.75,1),digits=[2,2,4],positions=[204,250,296];
    let h=t(250,48,'3 + 13 × 17 = 224',23)+path(13,jumps)+t(xs[0],177,'3',16)+t(xs[13],177,'224',16,C.teal)+t(xs[14]+5,177,'241',14,C.muted);
    if(p>=.75){
      digits.forEach((n,i)=>{h+=t(m(234+i*16,positions[i],split),239,n,22,C.ink);});
      if(split>.6)h+=t(227,239,'+',18,C.muted)+t(273,239,'+',18,C.muted);
      if(split>.97)h+=t(342,239,'= 8',24,C.teal);
    } else h+=t(250,239,tr('열넷째 수까지 13번','13 gaps to the 14th term','到第 14 项相隔 13 格'),18,C.muted);
    return h;
  }
  window.GFIELDProcess2023 = Object.assign(window.GFIELDProcess2023||{},{
    18:q18,19:q19,20:q20,21:q21,22:q22,23:q23,24:q24,25:q25
  });
})();

// Time the prompts to what is currently being drawn. Reading them is optional.
(() => {
  const cues={
    18:[
      [0.46, ["오른쪽 두 번과 왼쪽 한 번을 서로 다른 순서로 놓아 보세요.", "Try two right jumps and one left jump in different orders.", "试着以不同顺序向右跳两次、向左跳一次。"], ["두 순서가 모두 7에 도착해요. 오른쪽 점프를 먼저 계산해도 돼요.", "Both orders end on 7. We can count the right jumps first.", "两种顺序都到达 7，因此可以先计算向右的跳跃。"]],
      [0.5, ["2025와 2030에서 목표까지 얼마나 돌아와야 하나요?", "What are the gaps back from 2025 and 2030?", "从 2025 和 2030 分别要退几格？"], ["2035에서 12칸을 되돌아오면 돼요. 12는 3의 배수예요.", "From 2035 the gap is 12, a multiple of 3.", "从 2035 退 12 格，12 是 3 的倍数。"]],
      [0.65, ["2035에 닿으려면 오른쪽으로 407번 뛰어요.", "Reaching 2035 takes 407 right jumps.", "到达 2035 需要向右跳 407 次。"], ["네 번 되돌아오므로 모두 411번이에요.", "Four jumps back make the total 411.", "再向左跳四次，总共 411 次。"]]
    ],
    19:[
      [0.46, ["작은 삼각형을 중심에서 바깥쪽으로 확대해 보세요.", "Watch the inner triangle enlarge from its centre.", "观察小三角形从中心向外放大。"], ["길이 비 2 : 3을 제곱하면 넓이 비 4 : 9가 돼요.", "The squared side-length ratio 2 : 3 gives area ratio 4 : 9.", "边长比 2 : 3 的平方给出面积比 4 : 9。"]],
      [0.5, ["안쪽 삼각형의 넓이를 1로 두면 바깥쪽 넓이는 9/4예요.", "An inner area of 1 gives an outer area of 9/4.", "内三角形的面积取 1，外三角形的面积就是 9/4。"], ["안쪽 넓이를 빼면 세 사다리꼴을 합한 넓이가 5/4예요.", "Subtract the inner area. The three trapezoids total 5/4.", "减去内三角形的面积，三个梯形的总面积就是 5/4。"]],
      [0.65, ["합동인 사다리꼴 세 개가 5/4를 똑같이 나눠요.", "The three congruent trapezoids share 5/4 equally.", "三个全等梯形平分 5/4。"], ["사다리꼴 5/12과 안쪽 삼각형 1을 같은 크기의 칸으로 비교해요.", "Compare the trapezoid’s 5/12 with the inner triangle’s 1 using equal parts.", "用同样大小的小格比较梯形的 5/12 和内三角形的 1。"]]
    ],
    20:[
      [.55,['원래 자료의 최댓값과 최솟값의 차는 25예요.','The original largest and smallest values differ by 25.','原来最大值与最小值的差是 25。'],['3이 자료에 남으므로 범위가 50이면 최댓값은 53을 넘지 못해요.','Since 3 remains in the list, a range of 50 caps the maximum at 53.','数列中仍有 3。若极差为 50，最大值就不会超过 53。']],
      [.74,['두 수가 모두 8보다 크면 넷째 수는 어떻게 될까요?','What happens to the fourth value if both additions exceed 8?','若加入的两个数都比 8 大，第四个数会怎样？'],['8을 더 넣으면 8도 두 번 나와요. 넣을 수 있는 가장 큰 정수는 얼마인가요?','Another 8 would tie the mode. What is the greatest smaller integer we can insert?','再放入一个 8，8 也会出现两次。可以放入的整数最大是多少？']],
      [.57,['7과 53을 크기순으로 끼워 넣으세요.','Place 7 and 53 in ascending order among the original values.','把 7 和 53 按从小到大的顺序插入。'],['넷째 수와 가장 자주 나온 수를 확인해 보세요.','Check the fourth value and the value that appears most often.','找出第四个数，以及出现次数最多的数。']]
    ],
    21:[
      [0.46, ["합이 15인 묶음에는 홀수가 1개 또는 3개 있어요.", "A group summing to 15 holds one or three odd cards.", "总和为 15 的一组含一个或三个奇数。"], ["홀수가 다섯 개이므로 한 묶음에 홀수 셋을 넣어요. 합이 15가 되는 홀수 셋을 찾아요.", "With five odd cards, one group needs three of them. Find the odd triples that sum to 15.", "五个奇数中有三个要放在同一组。找出和为 15 的三个奇数。"]],
      [0.5, ["1, 5, 9를 먼저 묶어요.", "Group 1, 5 and 9 first.", "先把 1、5、9 分在一组。"], ["홀수 3과 합쳐 15가 되는 짝수 두 장은 4와 8이에요.", "The two even cards completing 15 with 3 are 4 and 8.", "与奇数 3 凑成 15 的两个偶数是 4 和 8。"]],
      [0.65, ["이번에는 3, 5, 7을 먼저 묶어요.", "This time group 3, 5 and 7 first.", "这次先把 3、5、7 分在一组。"], ["홀수 1과 합쳐 15가 되는 짝수 두 장은 6과 8이에요.", "The two even cards completing 15 with 1 are 6 and 8.", "与奇数 1 凑成 15 的两个偶数是 6 和 8。"]]
    ],
    22:[
      [.52,['두 점이 만나는 칸에 앞 두 항의 곱을 써요.','Enter the product where the two moving dots meet.','在两点相遇的位置写下前两项的乘积。'],['여섯째 항에서 a와 b가 각각 몇 번 곱해졌나요?','How many factors of a and b occur in the sixth term?','第六项含有几个因数 a 和几个因数 b？']],
      [.48,['4000을 소인수분해하면 5가 세 개 나와요.','The prime factorisation of 4000 contains three factors of 5.','把 4000 分解质因数，得到三个 5。'],['b가 5의 배수라면 5가 다섯 개나 필요해요. 세 개는 어디에 들어갈까요?','If 5 divided b, five copies would be needed. Where can the three copies go?','若 b 是 5 的倍数，就要用五个 5。现有的三个 5 应放在哪里？']],
      [.6,['2가 다섯 개라서 a 세 칸에만 똑같이 나눌 수 없어요.','Five factors of 2 cannot be shared equally among just the three copies of a.','五个 2 不能只平均分配给三个 a。'],['b 다섯 칸에 2를 하나씩 놓으면 a에는 어떤 수가 남나요?','Give each b one factor of 2. What is left in each a?','每个 b 分到一个 2 后，每个 a 中还剩什么？']]
    ],
    23:[
      [0.46, ["아홉 칸이 각각 네 방향 중 하나를 고르므로 전체 배치는 4⁹가지예요.", "Nine tiles with four orientations each give 4⁹ tilings.", "九格各有四种方向，所以共有 4⁹ 种铺法。"], ["가운데 타일의 꼭짓점 네 곳이 마름모 중심 후보예요.", "The four corners of the middle tile give the four possible centres.", "中间一格的四个顶点就是四种可能的中心。"]],
      [0.5, ["중심을 정하면 주위 네 칸의 직각이 그곳을 향해야 해요.", "Fix the centre and point the four nearby right angles toward it.", "选定中心后，周围四块砖的直角都要朝向该点。"], ["남은 다섯 칸은 각각 네 방향이 가능해 4⁵가지예요.", "The other five tiles still have four choices each, giving 4⁵ tilings.", "其余五格各有四种选择，得到 4⁵ 种铺法。"]],
      [0.65, ["가운데 타일의 직각 하나로 마름모를 두 곳에 동시에 만들 수 없어요.", "The middle tile’s single shaded right angle cannot make two diamonds at once.", "中间一格只有一个阴影直角，不能同时形成两个菱形。"], ["중심 네 곳의 배치를 더한 4⁶을 전체 배치 4⁹로 나눠요.", "Divide the 4⁶ successful arrangements across all four centres by the total 4⁹.", "把四种中心对应的 4⁶ 种铺法除以总铺法 4⁹。"]]
    ],
    24:[
      [.5,['밑변과 평행하게 선을 옮길 때 위쪽 삼각형의 모양을 보세요.','Watch the top triangle as its base slides parallel to the original base.','让线段平行于底边移动，观察上方三角形的形状。'],['두 삼각형이 닮았으므로 높이의 비를 제곱하면 넓이의 비가 돼요.','For similar triangles, square the height ratio to obtain the area ratio.','相似三角形的面积比等于高的比的平方。']],
      [.55,['왼쪽에서는 전체에서 높이 11인 삼각형을 빼요.','On the left, subtract the top triangle of height 11.','左图从整个三角形中减去高为 11 的小三角形。'],['오른쪽에서는 아래 높이 5를 빼면 색칠한 삼각형의 높이가 남아요.','On the right, remove 5 from the full height to get the shaded triangle’s height.','右图从总高度减去下方的 5，剩下的就是阴影三角形的高。']],
      [0.65, ["두 색칠한 부분이 전체에서 차지하는 비율을 같게 놓고 양변에 h²을 곱해요.", "Set the shaded fractions equal and multiply both sides by h².", "令两块阴影占整体的比例相等，再把等式两边乘以 h²。"], ["오른쪽을 전개하면 양쪽의 h²이 없어져요. 남은 식에서 h를 구해요.", "After expansion, cancel h² on both sides and solve for h.", "展开后两边消去 h²，再解出 h。"]]
    ],
    25:[
      [.55,['점 열다섯 개를 이으려면 간격이 몇 개 필요한가요?','How many gaps connect fifteen points?','连接十五个点，中间有多少个间隔？'],['마지막 수와 첫 수의 차는 14d이고 231 이상 249 이하예요.','The last term minus the first is 14d, between 231 and 249 inclusive.','末项减首项等于 14d，范围是 231 至 249。']],
      [.45,['231과 249 사이에 있는 14의 배수는 238뿐이에요.','The only multiple of 14 in this interval is 238.','在这个范围内，14 的倍数只有 238。'],['마지막 수로 얻은 하한과 둘째 수로 얻은 상한이 어디에서 만나나요?','Where do the lower bound from the last term and the upper bound from the second term meet?','由末项得到的下限和由第二项得到的上限在哪个数相遇？']],
      [.75,['첫 수 3부터 17씩 열세 번 건너가 보세요.','Starting at 3, take thirteen steps of 17.','从 3 开始，每步加 17，走十三步。'],['224를 백의 자리, 십의 자리, 일의 자리로 나눠 각 숫자를 더해요.','Separate the hundreds, tens and units digits of 224 and add them.','把 224 的百位、十位和个位数字相加。']]
    ]
  };
  const byNumber=Object.fromEntries(Object.entries(cues).map(([n,steps])=>[n,(stage,p,i)=>{
    const [at,before,after]=steps[stage-1];
    return (p<at?before:after)[i];
  }]));
  window.GFIELDProcessCues2023=Object.assign(window.GFIELDProcessCues2023||{},byNumber);
})();
