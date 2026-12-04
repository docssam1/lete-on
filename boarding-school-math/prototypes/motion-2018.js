// Original geometry stays fixed as the written solution separates or compares areas.
(() => {
  'use strict';
  const {C,text,line,rect,dot,part,mix,group} = window.GFIELDProcessInk;
  const caption=(locale,ko,en,zh)=>[ko,en,zh][locale];
  const draw=(x,y,formula,t)=>window.GFIELDHandwriting.write(x,y,formula,t,{size:23,color:C.teal});
  const point=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
  const trace=(a,b,t,color=C.teal)=>t?line(...a,...point(a,b,t),{color,width:3}):'';
  const region=(corners,fill,opacity=1,stroke='none')=>'<polygon points="'+
    corners.map(corner=>corner.join(',')).join(' ')+'" fill="'+fill+'" fill-opacity="'+opacity+'" stroke="'+stroke+'" stroke-width="1.5" />';
  const letter=(p,name,x,y)=>dot(...p,3.6,{fill:C.ink})+text(p[0]+x,p[1]+y,name,{size:15});

  function gridArea(step,t,locale){
    const x=c=>45+33*c,y=r=>35+33*r;
    const grid=points=>points.map(([c,r])=>[x(c),y(r)]);
    const original=grid([[2,2],[3,1],[4,2],[5,2],[6,3],[5,4],[5,5],[4,6],[3,5],[2,5],[1,4],[2,3]]);
    let svg=region(original,'#eff3f7',1,C.ink);
    for(let i=0;i<=7;i++){
      svg+=line(x(i),y(0),x(i),y(7),{width:.9,color:C.line})+line(x(0),y(i),x(7),y(i),{width:.9,color:C.line});
    }
    svg+=group(region(grid([[2,2],[5,2],[5,5],[2,5]]),'#b6ded6',step===1?part(t,0,.53)*.68:.68,C.teal),'data-mark="square"');
    svg+=text(380,91,caption(locale,'가운데 정사각형','Central square','中央正方形'),{size:17});
    svg+=draw(379,126,['3 × 3 = 9'],step===1?part(t,.48,1):1);
    if(step===1)return svg;
    const triangles=[[[2,2],[3,1],[4,2]],[[5,2],[6,3],[5,4]],[[3,5],[4,6],[5,5]],[[2,3],[1,4],[2,5]]];
    svg+=triangles.map((triangle,i)=>group(region(grid(triangle),'#e1b269',
      part(t,i*.11,i*.11+.28)*.72,C.gold),'data-mark="outer-triangle"')).join('');
    svg+=draw(379,183,['2 × 1 ÷ 2 = 1'],part(t,.38,.76));
    return svg+draw(379,240,['9 + 4 × 1 = 13'],part(t,.64,1));
  }
  gridArea.prompt=[
    '한 칸의 한 변이 1cm인 격자에 그린 열두 변 도형의 넓이를 구해 보자.',
    'Find the area of the twelve-sided figure on a grid of one-centimetre squares.',
    '网格中每格边长为1厘米，求这个十二边形的面积。'
  ];

  function circleArea(step,t,locale){
    const x=153,y=148,r=51;
    let svg=dot(x,y,2*r,{fill:step===1?'#edf2f6':'#b8dbd4',stroke:C.ink,width:1.8})+
      dot(x-r,y,r,{fill:C.paper,stroke:C.ink})+dot(x+r,y,r,{fill:C.paper,stroke:C.ink});
    svg+=group(trace([x-r,y],[x,y],step===1?part(t,0,.48):1,C.blue)+
      trace([x,y],[x+2*r,y],step===1?part(t,.35,.83):1,C.gold)+text(x-r/2,y-10,'r',{size:16,color:C.blue})+
      text(x+r,y-10,'2r',{size:17,color:C.gold}),'data-mark="radii"');
    svg+=text(375,81,caption(locale,'반지름은 2배','Double the radius','半径是2倍'),{size:19,color:C.blue});
    svg+=text(375,116,caption(locale,'큰 원의 넓이는 4배','Four times one small area','大圆面积是4倍'),{size:16,color:C.blue});
    if(step===1)return svg;
    svg+=text(375,173,caption(locale,'작은 원 두 개의 넓이 합은 1','The two small areas total 1','两个小圆的面积和为1'),
      {size:15,color:C.ink});
    svg+=group(draw(375,227,['2 − 1 = 1'],part(t,.24,1)),'data-mark="shaded-area"');
    return svg;
  }
  circleArea.prompt=[
    '두 작은 원의 지름은 큰 원의 반지름과 같다. 작은 원 두 개의 넓이 합이 1일 때 색칠한 넓이는?',
    'Each small diameter is one large radius. Find the shaded area when the two small disks together have area one.',
    '每个小圆的直径等于大圆的半径。两个小圆的面积和为1，求阴影面积。'
  ];

  function similarAreas(step,t,locale){
    const a=[46,222],b=[293,222],c=[84,52];
    const d=point(a,c,1/3),e=point(a,b,1/3),f=point(b,c,2/3);
    let svg=region([a,b,c],'#f5f8fb',1,C.ink);
    svg+=group(region([a,e,d],'#b9d5ed',step===1?part(t,0,.36):1)+
      region([e,b,f],'#e7c790',step===1?part(t,.31,.68):1),'data-mark="similar-triangles"');
    if(step===2)svg+=group(region([c,d,e,f],'#a9dacc',part(t,0,.39)),'data-mark="target-area"');
    svg+=line(...d,...e,{color:C.blue,width:2})+line(...e,...f,{color:C.gold,width:2});
    for(const [p,name,x,y] of [[a,'A',-9,20],[b,'B',9,20],[c,'C',-9,-10],[d,'D',-13,-4],[e,'E',0,20],[f,'F',8,-9]]) {
      svg+=letter(p,name,x,y);
    }
    svg+=text((a[0]+e[0])/2,245,'1',{size:16,color:C.blue})+text((e[0]+b[0])/2,245,'2',{size:16,color:C.gold});
    svg+=text(389,87,caption(locale,'대응하는 변의 길이 비','Corresponding side ratios','对应边长之比'),{size:17});
    svg+=text(389,124,'1 : 2 : 3',{size:24,color:C.blue});
    if(step===1)return svg;
    svg+=text(389,171,caption(locale,'넓이의 비','Area ratios','面积之比'),{size:16});
    svg+=text(389,199,'1 : 4 : 9',{size:22,color:C.teal});
    return svg+draw(388,250,[['4','9']],part(t,.53,1));
  }
  similarAreas.prompt=[
    'AE = 1, EB = 2이고 DE ∥ BC, EF ∥ AC이다. CDEF는 삼각형 ABC 넓이의 얼마일까?',
    'AE = 1 and EB = 2, with DE parallel to BC and EF parallel to AC. What fraction of ABC’s area belongs to CDEF?',
    'AE = 1，EB = 2，且DE ∥ BC、EF ∥ AC。CDEF的面积占三角形ABC的几分之几？'
  ];

  function squareArea(step,t,locale){
    const a=[57,47],b=[257,47],c=[257,247],d=[57,247];
    const e=point(d,c,1/2),f=point(a,c,2/3),p=[f[0],a[1]],q=[f[0],d[1]];
    let svg=region([a,b,c,d],'#f5f8fb',1,C.ink);
    if(step===1){
      svg+=region([a,b,f],'#b8d6ec',part(t,0,.45))+
        region([c,e,f],'#f0cdb0',part(t,.28,.73));
    }else{
      svg+=region([a,d,c],'#e2eaf4')+region([c,e,f],'#f0cdb0',part(t,0,.72));
      svg+=group(region([a,f,e,d],'#b6ded5',step===2?part(t,.2,.78):1),'data-mark="target-area"');
    }
    svg+=line(...a,...c,{width:1.7})+line(...b,...e,{width:1.7});
    svg+=group(trace(p,f,step===1?part(t,.27,.62):1,C.blue)+trace(f,q,step===1?part(t,.53,.95):1,C.gold),'data-mark="altitudes"');
    for(const [point,name,dx,dy] of [[a,'A',-10,-10],[b,'B',10,-10],[c,'C',10,19],[d,'D',-10,19],
      [e,'E',0,20],[f,'F',14,4]])svg+=letter(point,name,dx,dy);
    svg+=text(373,83,caption(locale,'높이의 비는 2 : 1','Altitude ratio 2 : 1','高的比为2 : 1'),{size:18,color:C.blue});
    if(step===1)return svg;
    svg+=draw(379,151,[['1','2'],' − ',['1','12'],' = ',['5','12']],step===2?part(t,.42,1):1);
    if(step===2)return svg;
    return svg+draw(379,222,['45 ÷ ',['5','12'],' = 108'],part(t,.05,1));
  }
  squareArea.prompt=[
    '정사각형에서 E는 CD의 중점이고 BE와 AC는 F에서 만난다. AFED의 넓이가 45일 때 정사각형의 넓이는?',
    'In the square, E is the midpoint of CD, and BE meets AC at F. Find the square’s area when AFED has area 45.',
    '在正方形中，E是CD的中点，BE与AC交于F。若AFED的面积为45，求正方形的面积。'
  ];

  window.GFIELDProcess2018=Object.freeze({4:gridArea,15:circleArea,20:similarAreas,22:squareArea});
})();
