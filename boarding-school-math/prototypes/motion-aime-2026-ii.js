(() => {
  'use strict';
  const {C,text,line,rect,dot,mix,part,group}=window.GFIELDProcessInk;
  const {write}=window.GFIELDInk2023;
  const labels=[
    ['아래쪽 변','위쪽 변','대각선','세로 변을 따라 이어요'],
    ['Bottom edge','Top edge','Diagonal','Join along a vertical edge'],
    ['底边','顶边','对角线','沿竖边连接']
  ];
  const segment=(from,to,color=C.line,width=1.5)=>line(...from,...to,{color,width});
  const stroke=(from,to,color,t)=>segment(from,[mix(from[0],to[0],t),mix(from[1],to[1],t)],color,3.2);
  const mark=(name,body)=>group(body,'data-mark="'+name+'"');
  function grid(){
    let svg=rect(40,34,420,42,{stroke:C.line});
    for(let i=0;i<10;i++){
      const x=40+i*42;
      svg+=segment([x,34],[x,76])+segment([x,76],[x+42,34])+text(x+21,99,i+1,{size:14,color:C.muted});
    }
    return svg+dot(40,76,3)+dot(460,34,3)+text(27,82,'A',{size:17})+text(473,39,'B',{size:17});
  }
  function tile(x,label,route,t){
    const y=135,size=47;
    const corners=[[x,y+size],[x+size,y+size],[x,y],[x+size,y]];
    const [a,b]=route.map(i=>corners[i]);
    return rect(x,y,size,size,{stroke:C.line})+segment(corners[0],corners[3])+
      stroke(a,b,C.teal,t)+text(x+size/2,207,label,{size:16});
  }
  function paths(step,t,locale){
    const [bottom,top,diagonal,join]=labels[locale];
    const phase=step===1?t:1;
    // One complete GFIELD example: top, bottom, diagonal, then seven bottom edges.
    // Its first and last choices both need the outer vertical sides.
    const sample=[
      [[40,76],[40,34]],[[40,34],[82,34]],[[82,34],[82,76]],[[82,76],[124,76]],
      [[124,76],[166,34]],[[166,34],[166,76]],
      ...Array.from({length:7},(_,i)=>[[166+42*i,76],[208+42*i,76]]),
      [[460,76],[460,34]]
    ];
    let art=grid();
    const examples=sample.map(([a,b],i)=>stroke(a,b,a[0]===b[0]?C.gold:C.teal,
      part(phase,.48*i/sample.length,.48*(i+1)/sample.length)));
    art+=mark('rightward-choices',examples.slice(1,-1).join(''));
    art+=mark('endpoint-connectors',examples[0]+examples.at(-1));
    art+=mark('vertical-connector',segment([83,111],[124,111],C.gold)+text(134,117,join,{anchor:'start',size:16,color:C.gold}));
    art+=mark('three-routes',tile(100,bottom,[0,1],part(phase,.42,.64))+
      tile(225,top,[2,3],part(phase,.53,.78))+tile(350,diagonal,[0,3],part(phase,.64,.91)));
    if(step===2){
      art+=mark('grid-count',write(143,239,['N = 3¹⁰'],part(t,0,.55),{size:25,color:C.teal}));
      art+=mark('square-root',write(329,239,['√N = 3⁵ = 243'],part(t,.42,1),{size:25,color:C.teal}));
    }
    return art;
  }
  paths.viewBox='0 0 500 288';
  paths.stepCount=2;
  paths.base=grid;
  window.GFIELDProcessAIMEII2026=Object.freeze({2:paths});
})();
